"""Mide qué tanto se parece un render a la imagen de referencia y dibuja dónde falla.
Uso: comparar.py render.png referencia.png diferencia.png
Ambas deben ser la misma vista y pose. Fondo transparente, o liso (se recorta por color de esquina)."""
import json, sys
import cv2
import numpy as np

H, W = 512, 512


def cargar(ruta):
    i = cv2.imread(ruta, cv2.IMREAD_UNCHANGED)
    if i is None:
        sys.exit('No se pudo leer ' + ruta)
    if i.ndim == 2:
        i = cv2.cvtColor(i, cv2.COLOR_GRAY2BGR)
    if i.shape[2] == 4 and i[..., 3].min() < 250:
        m = (i[..., 3] > 127).astype('uint8')
    else:
        b = i[..., :3].astype(int)
        esq = np.array([b[0, 0], b[0, -1], b[-1, 0], b[-1, -1]])
        if np.ptp(esq, axis=0).max() > 40:
            sys.exit(ruta + ': el fondo no es liso; recórtala primero')
        m = (np.abs(b - np.median(esq, axis=0)).max(2) > 28).astype('uint8')
        m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((3, 3), 'uint8'))
    if not m.any():
        sys.exit(ruta + ': no se encontró la figura')
    # misma altura y centrado, para comparar forma y no encuadre
    y, x = np.where(m)
    i, m = i[y.min():y.max() + 1, x.min():x.max() + 1, :3], m[y.min():y.max() + 1, x.min():x.max() + 1]
    e = min((H - 20) / m.shape[0], (W - 20) / m.shape[1])
    t = (max(1, round(m.shape[1] * e)), max(1, round(m.shape[0] * e)))
    i, m = cv2.resize(i, t, interpolation=cv2.INTER_AREA), cv2.resize(m, t, interpolation=cv2.INTER_NEAREST)
    I, M = np.zeros((H, W, 3), 'uint8'), np.zeros((H, W), 'uint8')
    oy, ox = (H - t[1]) // 2, (W - t[0]) // 2
    I[oy:oy + t[1], ox:ox + t[0]] = i; M[oy:oy + t[1], ox:ox + t[0]] = m
    return I, M


a, ma = cargar(sys.argv[1]); b, mb = cargar(sys.argv[2])
los2 = (ma & mb).astype(bool)
silueta = los2.sum() / (ma | mb).sum()
la, lb = (cv2.cvtColor(cv2.GaussianBlur(i, (0, 0), 4).astype('float32') / 255, cv2.COLOR_BGR2LAB) for i in (a, b))
dif = np.linalg.norm(la - lb, axis=2)
color = max(0., 1 - float(dif[los2].mean()) / 50) if los2.any() else 0.
bandas = {}
for n, (p, q) in {'cabeza': (0, .2), 'torso': (.2, .5), 'piernas': (.5, .85), 'pies': (.85, 1)}.items():
    s = slice(int(10 + p * (H - 20)), int(10 + q * (H - 20)))
    u = (ma[s] | mb[s]).sum()
    bandas[n] = round(float((ma[s] & mb[s]).sum() / u), 3) if u else None
v = (b * .35).astype('uint8')
v[(ma == 1) & (mb == 0)] = (60, 60, 255)    # rojo: le sobra
v[(ma == 0) & (mb == 1)] = (255, 160, 40)   # azul: le falta
cv2.imwrite(sys.argv[3], np.hstack([a, b, v]))
print(json.dumps({'total': round(float(.6 * silueta + .4 * color), 3), 'silueta': round(float(silueta), 3),
                  'color': round(color, 3), 'silueta_por_zona': bandas}, ensure_ascii=False))
