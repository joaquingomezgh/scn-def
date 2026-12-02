# Recorta fotos de platos (por ejemplo, vistos desde arriba sobre fondo liso): saca el fondo, recorta al borde
# y exporta PNG transparente para animarlos en los reels. Deja una copia sobre fondo verde para revisar bordes.
# Se instala una vez en un entorno aparte (no es parte del sitio):
#   python -m venv <carpeta-temporal>/venv
#   <carpeta-temporal>/venv/Scripts/python -m pip install "rembg[cpu]" pillow scipy
# Uso (desde la raíz del proyecto):
#   <venv>/Scripts/python -I marketing/instagram/plantillas/recortar-platos.py <carpeta-fotos> <carpeta-salida> top-lechon.jpg top-vitel.jpg ...
# El PNG sale con el nombre sin «top-» (top-lechon.jpg → lechon.png).
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter
from rembg import new_session, remove
from scipy import ndimage

src, dst = Path(sys.argv[1]), Path(sys.argv[2])
archivos = sys.argv[3:]
dst.mkdir(parents=True, exist_ok=True)
rev = dst / "revision"
rev.mkdir(exist_ok=True)
session = new_session("isnet-general-use")

for archivo in archivos:
    nombre = Path(archivo).stem.removeprefix("top-")
    im = Image.open(src / archivo).convert("RGB")
    cut = remove(im, session=session, post_process_mask=True)
    a = np.array(cut.getchannel("A"))
    # Quedarse con las piezas grandes (la fuente y lo que tiene encima) y rellenar agujeros
    lab, n = ndimage.label(a > 128)
    if n > 1:
        tam = ndimage.sum(np.ones_like(a), lab, range(1, n + 1))
        keep = np.isin(lab, [i + 1 for i, t in enumerate(tam) if t > tam.max() * 0.08])
        a = np.where(keep | (ndimage.binary_dilation(keep, iterations=3) & (a > 0)), a, 0)
    solid = ndimage.binary_fill_holes(a > 128)
    a = np.maximum(a, (solid * 255).astype(np.uint8))
    alpha = Image.fromarray(a.astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.8))
    cut.putalpha(alpha)
    cut = cut.crop(alpha.point(lambda v: 255 if v > 10 else 0).getbbox())
    cut.thumbnail((1100, 1100), Image.LANCZOS)
    cut.save(dst / f"{nombre}.png", optimize=True)
    fondo = Image.new("RGB", cut.size, (30, 80, 50))
    fondo.paste(cut, mask=cut.getchannel("A"))
    fondo.save(rev / f"{nombre}.jpg", quality=85)
    print(nombre, cut.size)
