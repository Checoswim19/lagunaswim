#!/usr/bin/env bash
# Instala Blender (módulo bpy) y OpenCV fuera del repo. Imprime la ruta del Python a usar.
set -euo pipefail
V="${PERSONAJES3D_VENV:-$HOME/.cache/personajes-3d}"
if ! "$V/bin/python" -c 'import bpy, cv2' >/dev/null 2>&1; then
  rm -rf "$V/bin/python"; uv venv -q --allow-existing --python 3.13 "$V" >&2
  uv pip install -q --python "$V/bin/python" bpy==5.3.1 "opencv-python-headless==5.1.0.*" >&2
fi
echo "$V/bin/python"
