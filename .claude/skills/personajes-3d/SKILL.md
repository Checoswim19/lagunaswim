---
name: personajes-3d
description: Crea personajes y objetos 3D con Blender sin interfaz (bpy) - modelo, colores, esqueleto, animaciones y GLB para three.js - y mide con OpenCV qué tanto se parecen a una imagen de referencia. Úsala cuando pidan un personaje, mascota, nadador, waterpolista, trofeo u objeto 3D nuevo o mejorar los de los juegos, "como esta imagen pero en 3D", un .glb, rigging, o mencionen Blender, Trellis, UniRig o GarmentCode.
---

# Personajes 3D

Todo corre en CPU dentro del contenedor; no necesita la computadora del usuario.

```bash
PY=$(.claude/skills/personajes-3d/scripts/preparar.sh)   # instala bpy + OpenCV (~1.2 GB) en ~/.cache, fuera del repo
$PY .claude/skills/personajes-3d/scripts/ejemplo_waterpolista.py <scratchpad>/wp
```

## Flujo
1. **Mirar la referencia** y anotar antes de modelar: proporción en cabezas, silueta, paleta en hex, accesorios separados.
   Sin referencia, acordar estilo y altura en una línea y seguir.
2. **Copiar `ejemplo_waterpolista.py`** al scratchpad y adaptarlo; las funciones están documentadas en `estudio.py`.
   - Piel: `bola` y `tramo` → `fundir`. Ropa pegada: `cortar` + `pintar`. Gorros, lentes, orejeras, balón: `unir`, malla aparte.
   - Pose base en A (brazos a ~45°) y huesos por el centro del volumen, o fallan los pesos.
3. **Ver la hoja de vistas** (`hoja.png`) con Read. Siempre, tras cada cambio; no confiar solo en que no hubo errores.
4. **Comparar** si hay referencia: `$PY .../comparar.py render.png referencia.png dif.png`, y ver `dif.png`
   (rojo = sobra, azul = falta). Corregir primero la zona con peor silueta, luego el color. Repetir hasta ~0.85 de
   silueta o hasta que dos rondas seguidas no mejoren. Solo sirve con la misma vista y pose; la cifra guía, el ojo decide.
5. **Animar** (`animar`): ejes locales del hueso; renderizar el cuadro más extremo y revisar hombros e ingles.
6. **Exportar** (`exportar`) y probar el GLB en three.js con Playwright antes de darlo por bueno.

## Usarlo en el sitio
- Los juegos actuales (`waterpolo-laguna.html`, `aguas-abiertas.html`) generan sus cuerpos por código con su propia
  lista `HUESOS`. Para reemplazar uno, usar esos mismos nombres y posiciones de huesos; leerla antes de modelar.
- Cargar un GLB requiere `GLTFLoader`: agregar al importmap
  `"three/addons/": "https://cdn.jsdelivr.net/npm/three@<la misma versión>/examples/jsm/"`.
- Clonar personajes con piel: `SkeletonUtils.clone`, no `.clone()`.
- Meta para celular: menos de 15 mil triángulos y 600 KB por personaje principal; multitudes, mucho menos
  (bajar `triangulos` en `fundir`, y los segmentos de `bola`). Este bpy no trae Draco ni Meshopt: exportar sin compresión.
- En el GLB el personaje mira hacia +Z y mide metros reales.
- Personas reales (alumnos, rivales): personaje genérico, sin copiar la cara, salvo que el usuario lo pida con permiso.

## Herramientas que no corren aquí
| Herramienta | Para qué | Qué necesita |
|---|---|---|
| [TRELLIS](https://github.com/microsoft/TRELLIS) / [TRELLIS.2](https://github.com/microsoft/TRELLIS.2) | foto → modelo 3D detallado | GPU NVIDIA de 16 GB / 24 GB |
| [UniRig](https://github.com/VAST-AI-Research/UniRig) | esqueleto automático | GPU NVIDIA de 8 GB. Aquí: `esqueleto` + `vestir` |
| [GarmentCode](https://github.com/maria-korosteleva/GarmentCode) | patrones y tela simulada | no probado aquí; la natación casi no lleva tela suelta |
| [mcp-for-blender](https://github.com/ahujasid/mcp-for-blender) | manejar un Blender abierto | Blender en la computadora del usuario: `uvx mcp-for-blender setup` |

Si el usuario trae un GLB hecho con alguna de ellas, importarlo con `bpy.ops.import_scene.gltf(filepath=...)`,
aligerarlo, y seguir desde el paso 3. No decir que se usó una herramienta de esta tabla si no corrió.
