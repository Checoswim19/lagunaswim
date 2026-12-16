#!/usr/bin/env bash
# Master final Laguna Swim: formato, color base, audio a norma, marca de agua y cierre con logo.
# Uso: master.sh ENTRADA.mp4 SALIDA.mp4 [reel|cuadrado|horizontal] [--sin-cierre] [--sin-marca] [--web]
#   reel        1080x1920 (9:16)  Instagram Reels / TikTok / Stories   (predeterminado)
#   cuadrado    1080x1350 (4:5)   Feed de Instagram / Facebook
#   horizontal  1920x1080 (16:9)  YouTube / sitio
#   --web       además escribe SALIDA-web.mp4 (720p ligero, sin audio si se pide en el sitio con muted)
set -euo pipefail

DIR="$(cd "$(dirname "$0")/.." && pwd)"
IN="${1:?falta ENTRADA}"; OUT="${2:?falta SALIDA}"; FMT="${3:-reel}"
CIERRE=1; MARCA=1; WEB=0
for a in "${@:4}"; do case "$a" in --sin-cierre) CIERRE=0;; --sin-marca) MARCA=0;; --web) WEB=1;; *) echo "opción desconocida: $a" >&2; exit 2;; esac; done

case "$FMT" in
  reel)       W=1080; H=1920;;
  cuadrado)   W=1080; H=1350;;
  horizontal) W=1920; H=1080;;
  *) echo "formato desconocido: $FMT" >&2; exit 2;;
esac

FPS=30
SRC_FPS=$(ffprobe -v error -select_streams v:0 -show_entries stream=avg_frame_rate -of csv=p=0 "$IN" | awk -F/ '{ if ($2>0) printf "%.0f", $1/$2; else print 30 }')
[ "$SRC_FPS" -ge 50 ] && FPS=60
HAS_AUDIO=$(ffprobe -v error -select_streams a -show_entries stream=index -of csv=p=0 "$IN" | head -1)

TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
LOGO_W=$(( W * 16 / 100 ))   # marca de agua: 16 % del ancho
MARGEN=$(( W * 45 / 1000 ))
# En reel la marca va arriba a la derecha (abajo la tapa la interfaz de Instagram/TikTok).
if [ "$FMT" = reel ]; then POS="W-w-$MARGEN:$(( H * 7 / 100 ))"; else POS="W-w-$MARGEN:H-h-$MARGEN"; fi

# 1) Cuerpo: encuadre sin barras (recorte centrado), contraste/saturación sutil, viñeta ligera.
LOOK="eq=contrast=1.06:saturation=1.10:gamma=0.98,vignette=angle=PI/5:eval=init"
VF="scale=$W:$H:force_original_aspect_ratio=increase:flags=lanczos,crop=$W:$H,setsar=1,fps=$FPS,$LOOK,format=yuv420p"
if [ "$MARCA" = 1 ]; then
  FC="[0:v]$VF[base];[1:v]scale=$LOGO_W:-1,format=rgba,colorchannelmixer=aa=0.85[lg];[base][lg]overlay=$POS:format=auto,format=yuv420p[v]"
  ffmpeg -loglevel error -y -i "$IN" -i "$DIR/assets/logo-blanco.png" -filter_complex "$FC" -map "[v]" ${HAS_AUDIO:+-map 0:a:0} \
    -c:v libx264 -preset slow -crf 16 -profile:v high -pix_fmt yuv420p -c:a pcm_s16le -ar 48000 -ac 2 "$TMP/cuerpo.mov"
else
  ffmpeg -loglevel error -y -i "$IN" -vf "$VF" ${HAS_AUDIO:+-map 0:v:0 -map 0:a:0} \
    -c:v libx264 -preset slow -crf 16 -profile:v high -pix_fmt yuv420p -c:a pcm_s16le -ar 48000 -ac 2 "$TMP/cuerpo.mov"
fi
if [ -z "$HAS_AUDIO" ]; then
  # Sin audio: pista silenciosa para que la unión y las plataformas no fallen.
  ffmpeg -loglevel error -y -i "$TMP/cuerpo.mov" -f lavfi -i anullsrc=r=48000:cl=stereo -shortest -c:v copy -c:a pcm_s16le "$TMP/c2.mov"
  mv "$TMP/c2.mov" "$TMP/cuerpo.mov"
fi

# 2) Cierre de marca: 2 s, degradado azul del sitio, logo blanco que aparece y sale a negro.
PARTES=("$TMP/cuerpo.mov")
if [ "$CIERRE" = 1 ]; then
  LW=$(( W * 55 / 100 ))
  ffmpeg -loglevel error -y \
    -f lavfi -i "gradients=s=${W}x${H}:c0=0x0a2956:c1=0x050f1c:x0=0:y0=0:x1=0:y1=$H:d=2:r=$FPS" \
    -loop 1 -t 2 -i "$DIR/assets/logo-blanco.png" -f lavfi -t 2 -i anullsrc=r=48000:cl=stereo \
    -filter_complex "[1:v]scale=$LW:-1,format=rgba,fade=in:st=0.15:d=0.5:alpha=1[lg];[0:v][lg]overlay=(W-w)/2:(H-h)/2-H/30:shortest=1,fade=out:st=1.6:d=0.4,format=yuv420p,setsar=1[v]" \
    -map "[v]" -map 2:a -t 2 -c:v libx264 -preset slow -crf 16 -pix_fmt yuv420p -c:a pcm_s16le -ar 48000 "$TMP/cierre.mov"
  PARTES+=("$TMP/cierre.mov")
fi
: > "$TMP/lista.txt"; for p in "${PARTES[@]}"; do echo "file '$p'" >> "$TMP/lista.txt"; done
ffmpeg -loglevel error -y -f concat -safe 0 -i "$TMP/lista.txt" -c copy "$TMP/unido.mov"

# 3) Audio a norma de redes: -14 LUFS integrado, pico real -1 dBTP (dos pasadas).
M=$(ffmpeg -hide_banner -i "$TMP/unido.mov" -af loudnorm=I=-14:TP=-1:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
g(){ echo "$M" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
LN="loudnorm=I=-14:TP=-1:LRA=11:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true"

# 4) Entrega: H.264 High, CRF 17, AAC 320k, faststart (arranca rápido en redes y en el sitio).
ffmpeg -loglevel error -y -i "$TMP/unido.mov" -af "$LN,aresample=48000" \
  -c:v libx264 -preset slow -crf 17 -profile:v high -level 4.2 -pix_fmt yuv420p -g $(( FPS * 2 )) \
  -c:a aac -b:a 320k -ar 48000 -movflags +faststart "$OUT"

if [ "$WEB" = 1 ]; then
  WEBOUT="${OUT%.*}-web.mp4"
  if [ "$W" -gt "$H" ]; then S="1280:-2"; else S="-2:1280"; fi
  ffmpeg -loglevel error -y -i "$OUT" -vf "scale=$S:flags=lanczos" -c:v libx264 -preset slow -crf 26 -profile:v high \
    -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart "$WEBOUT"
  echo "web: $WEBOUT ($(du -h "$WEBOUT" | cut -f1))"
fi

# 5) Verificación rápida.
ffprobe -v error -show_entries stream=codec_name,width,height,avg_frame_rate -show_entries format=duration,size -of compact "$OUT"
ffmpeg -hide_banner -i "$OUT" -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I|Peak):" | tr -s ' '
echo "listo: $OUT"
