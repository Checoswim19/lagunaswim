---
name: video-premium
description: Estándar premium de video de Laguna Swim International. Úsalo SIEMPRE que se pida hacer, editar, mejorar o exportar un video, reel, TikTok, story, intro, resumen de evento o video para el sitio. Define formato, marca, tipografía, ritmo, subtítulos, audio y entrega, y dice qué herramienta usar (hyperframes, ffmpeg-skill, video-use) en cada paso.
---

# Video premium — Laguna Swim International

Todos los videos del equipo salen con **el mismo formato**. Este skill es el estándar; las
herramientas hacen el trabajo:

| Paso | Herramienta | Para qué |
|---|---|---|
| Cortar, unir, reencuadrar, velocidad, estabilizar, color, subtítulos sobre material real | skill **ffmpeg-skill** (`.claude/skills/ffmpeg-skill/scripts/*.py`, local, sin nube) | Edición de footage |
| Quitar "umm", pausas y tomas malas de alguien hablando | skill **video-use** (necesita `ELEVENLABS_API_KEY`, ver abajo) | Talking heads, entrevistas |
| Títulos, lower thirds, intros, tarjetas de resultados, animaciones, datos | skill **hyperframes** + **hyperframes-cli** (HTML → MP4) | Motion graphics |
| Efecto sobre el clip del usuario con panel (llamada entrante, título detrás de la persona…) | conector **HyperFrames by HeyGen** | Efectos listos |
| Export final: formato, look, marca de agua, cierre, audio a norma | `scripts/master.sh` (este skill) | **Siempre al final** |

Lee el SKILL.md de la herramienta antes de usarla por primera vez en la sesión.

## 1. Formatos (elegir uno, no inventar otros)

| Nombre | Tamaño | Uso |
|---|---|---|
| `reel` (predeterminado) | 1080×1920, 9:16 | Instagram Reels, TikTok, Stories, WhatsApp |
| `cuadrado` | 1080×1350, 4:5 | Feed de Instagram/Facebook |
| `horizontal` | 1920×1080, 16:9 | YouTube, sitio, pantallas en eventos |

- 30 fps; 60 fps solo si la fuente es de 50/60 (tomas de nado en cámara lenta: conservar 60).
- Si piden "para redes" sin más, entregar `reel`. Si es para el sitio, también `--web`.
- **Zona segura en 9:16:** nada importante en los 250 px de arriba ni en los 400 px de abajo
  (ahí van la interfaz de Instagram/TikTok y el texto del post), ni en los 120 px del lado derecho.

## 2. Marca

Colores (los mismos del sitio, `index.html` `:root`):

| Token | Hex | Uso |
|---|---|---|
| Azul profundo | `#050f1c` | Fondos, cierre |
| Azul marino | `#071e38` / `#0a2956` | Fondos de tarjeta, degradados |
| Azul equipo | `#1e5a9e` | Bloques secundarios |
| Celeste acento | `#38bdf8` | Palabra destacada, líneas, barras de progreso |
| Oro | `#ffd700` | **Solo** medallas, récords, 1.er lugar |
| Blanco | `#ffffff` | Texto principal |

- Logo: `assets/logo-blanco.png` (sobre fondos oscuros o video) y `assets/logo-color.png`
  (sobre fondos claros). Ambos con fondo transparente. No deformar, no recolorear, no ponerles sombra pesada.
- Marca de agua: logo blanco al 85 % de opacidad, 16 % del ancho; arriba a la derecha en reels
  y abajo a la derecha en los demás formatos (lo pone `master.sh`).
- Cierre: 2 s con degradado azul y logo blanco al centro (lo pone `master.sh`). El video no lleva
  otro "outro" aparte.

Tipografía (ya instalada aquí: Inter; en HyperFrames cargarla igual):
- Títulos: **Inter Black/ExtraBold**, MAYÚSCULAS, interletrado -1 %, máximo 2 líneas.
- Texto de apoyo: Inter SemiBold, frase normal (no todo en mayúsculas).
- Datos (tiempos, distancias): Inter con `font-variant-numeric: tabular-nums`. Tiempos como `1:02.45`.
- Nunca más de 2 pesos de letra por pantalla. Nada de fuentes decorativas ni de "script".

## 3. Ritmo y estructura (reel de 15–45 s)

1. **Gancho, 0–2 s:** la mejor toma primero (llegada, salto, cara de emoción) + título corto
   (≤ 5 palabras). Nunca arrancar con el logo ni con pantalla negra.
2. **Desarrollo:** cortes cada 1–3 s siguiendo el ritmo de la música; las tomas de nado se
   pueden ralentizar al 50 % solo si la fuente es de 60 fps.
3. **Dato o mensaje:** una tarjeta HyperFrames con el resultado/fecha/lugar (lower third o
   tarjeta completa), 2–3 s.
4. **Llamado a la acción** (si aplica): "Inscríbete en lagunaswim.net", "Clase muestra gratis".
5. **Cierre de marca** (automático con `master.sh`).

Transiciones: corte directo por defecto; a lo más un barrido o desvanecimiento corto (≤ 0.3 s).
Sin transiciones 3D, estrellas, ni efectos de plantilla.

## 4. Subtítulos

- Siempre que alguien hable. Español de México, revisados a mano (nombres de nadadores,
  "Laguna Swim", lugares).
- Estilo: Inter ExtraBold blanco, contorno/sombra suave negra, 2–4 palabras por bloque, palabra
  clave en celeste `#38bdf8`. Centrados en el tercio inferior pero **dentro de la zona segura**
  (en reel: centro a ~62 % de la altura).
- Con ffmpeg-skill: `caption.py`; con video-use: su estilo de 2 palabras en mayúsculas,
  cambiando fuente y colores a los de arriba.

## 5. Color y audio

- Look: contraste y saturación sutiles (`master.sh` aplica eq + viñeta ligera). El agua debe verse
  azul-turquesa limpia, no verde. Corregir balance de blancos antes con `color.py` si la toma de alberca
  techada sale amarilla.
- Audio final: −14 LUFS integrado, pico real −1 dBTP (lo hace `master.sh`). La música queda bajo la
  voz (−18 a −20 dB en las partes habladas). Música solo con licencia libre o la que dé el usuario;
  en TikTok/Instagram es mejor que el usuario agregue el audio de tendencia en la app.

## 6. Flujo de trabajo

1. Probar las fuentes (`ffmpeg-skill/scripts/probe.py`) y proponer en 3–5 líneas: formato,
   duración, gancho, tarjetas, música. Esperar el OK si el pedido es abierto.
2. Editar en carpeta de trabajo fuera del repo (scratchpad), nunca dentro de `lagunaswim/`.
3. Gráficos con HyperFrames usando los colores y tipografía de arriba; renderizar con fondo
   transparente o directamente sobre el clip.
4. Export final **siempre** con:
   ```bash
   .claude/skills/video-premium/scripts/master.sh entrada.mp4 salida.mp4 reel   # o cuadrado | horizontal
   # opciones: --web (versión ligera 720p para el sitio)  --sin-cierre  --sin-marca
   ```
   Si el video ya trae su propio cierre/logo hecho en HyperFrames, usar `--sin-cierre`.
5. Control de calidad antes de entregar: sacar 4–6 cuadros (`ffmpeg-skill/scripts/look.py` o
   `ffmpeg -ss T -frames:v 1`) y **mirarlos**: texto dentro de zona segura, sin faltas, logo
   nítido, sin barras negras. Revisar que el resumen de `master.sh` diga ≈ −14 LUFS.
6. Entregar con SendUserFile (display `render`) y decir formato, duración y para qué red es.

## 7. Video para el sitio

- Usar el `-web.mp4` (720p, CRF 26). Subirlo a Cloudinary o como enlace a TikTok/YouTube;
  **no** subir videos pesados al repo (GitHub Pages). Si va en una página, `<video muted playsinline
  loop preload="metadata" poster="...">` con póster `.webp`.

## 8. video-use: transcripción

video-use transcribe con ElevenLabs Scribe (`api.elevenlabs.io`). Si no hay clave en el entorno,
pedirla con la herramienta de credenciales (nunca en el chat). Instalar dependencias con
`pip install -e .claude/skills/video-use` en un entorno virtual del scratchpad. Si no hay clave,
cortar pausas con `ffmpeg-skill/scripts/silence.py` y subtitular a mano.

## 9. Mejorar calidad (upscale / interpolar)

video2x, Real-ESRGAN y REAL-Video-Enhancer necesitan GPU: no corren bien en la nube de esta
sesión. Para material muy viejo o de baja resolución, indicar al usuario que lo pase por esas
herramientas en su computadora y luego seguir aquí con el paso 4.
