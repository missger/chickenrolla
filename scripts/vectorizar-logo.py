"""Vectoriza el logo de ChickenRolla (raster de su web en Justo) en dos capas: gallina dorada y wordmark blanco.
Uso: python scripts/vectorizar-logo.py <logo-1280.webp> <salida.svg>
Limpia el desgaste del wordmark con un cierre morfológico antes de trazar (el desgaste no es parte de la marca vectorial)."""
import sys
import numpy as np
from PIL import Image, ImageFilter
import potrace

src, out = sys.argv[1], sys.argv[2]
ESCALA = 2  # trazar a 2560 px para curvas suaves
im = Image.open(src).convert('RGB')
im = im.resize((im.width * ESCALA, im.height * ESCALA), Image.LANCZOS)
a = np.asarray(im).astype(int)
r, g, b = a[..., 0], a[..., 1], a[..., 2]
lum = (r * 299 + g * 587 + b * 114) // 1000
sat = a.max(-1) - a.min(-1)

oro = (sat > 70) & (r > 90)
blanco = (lum > 120) & (sat < 60)


def limpiar(m, cierre):
    img = Image.fromarray((m * 255).astype('uint8'))
    img = img.filter(ImageFilter.MaxFilter(cierre)).filter(ImageFilter.MinFilter(cierre))  # cierre: tapa el desgaste
    img = img.filter(ImageFilter.MedianFilter(5))
    return np.asarray(img) > 127


def trazar(m):
    bm = potrace.Bitmap(~m)  # potracer traza los False como figura
    plist = bm.trace(turdsize=40, alphamax=1.0, opticurve=True, opttolerance=0.4)
    partes = []
    for curva in plist:
        s = curva.start_point
        d = [f'M{s.x / ESCALA:.1f} {s.y / ESCALA:.1f}']
        for seg in curva.segments:
            e = seg.end_point
            if seg.is_corner:
                c = seg.c
                d.append(f'L{c.x / ESCALA:.1f} {c.y / ESCALA:.1f}L{e.x / ESCALA:.1f} {e.y / ESCALA:.1f}')
            else:
                c1, c2 = seg.c1, seg.c2
                d.append(f'C{c1.x / ESCALA:.1f} {c1.y / ESCALA:.1f} {c2.x / ESCALA:.1f} {c2.y / ESCALA:.1f} {e.x / ESCALA:.1f} {e.y / ESCALA:.1f}')
        d.append('Z')
        partes.append(''.join(d))
    return ''.join(partes)


d_oro = trazar(limpiar(oro, 5))
d_blanco = trazar(limpiar(blanco, 9))
w, h = im.width // ESCALA, im.height // ESCALA
svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}">'
       f'<path fill="#E5A230" fill-rule="evenodd" d="{d_oro}"/>'
       f'<path fill="#F5F1ED" fill-rule="evenodd" d="{d_blanco}"/></svg>')
open(out, 'w', encoding='utf-8').write(svg)
print(out, len(svg), 'bytes')
