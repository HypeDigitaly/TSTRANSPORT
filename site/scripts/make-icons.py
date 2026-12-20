"""Favicony a ikony aplikace z loga webu (src/assets/logo.png).

Použití (ze složky site/):  python scripts/make-icons.py

Z loga se vyřízne jen kruh s monogramem T (text po obvodu je v 16–48 px nečitelný),
tahy se zesílí a dají do tmavého kruhu v barvě webu (#031e25). Čitelné na světlém i tmavém panelu.
"""
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
PUB = ROOT / 'public'
NAVY = (3, 30, 37, 255)
GRAD = ((140, 200, 255), (60, 150, 245))  # světle modrá nahoře → modrá dole

# Střed a poloměr kruhu s monogramem v logo.png (změřeno z průhlednosti, text začíná až na r ≈ 212)
CX, CY, R = 247, 250.5, 179


def monogram() -> Image.Image:
    src = Image.open(ROOT / 'src/assets/logo.png').convert('RGBA')
    m = src.crop((int(CX - R), int(CY - R), int(CX + R), int(CY + R)))
    s = m.size[0]
    mask = Image.new('L', (s, s), 0)
    ImageDraw.Draw(mask).ellipse((0, 0, s - 1, s - 1), fill=255)
    m.putalpha(Image.fromarray(np.minimum(np.array(m.getchannel('A')), np.array(mask))))
    return m


def mark(mono: Image.Image, px: int, thick: int) -> Image.Image:
    """Monogram px×px: zesílené tahy, plná krytí, svislý přechod barvy."""
    mm = mono.resize((px, px), Image.LANCZOS)
    a = mm.getchannel('A')
    if thick:
        a = a.filter(ImageFilter.MaxFilter(thick))
    a = a.point(lambda v: 255 if v > 70 else int(v * 255 / 70))
    t = np.linspace(0, 1, px)[:, None]
    arr = np.zeros((px, px, 4), np.uint8)
    for i in range(3):
        arr[:, :, i] = (GRAD[0][i] * (1 - t) + GRAD[1][i] * t).astype(np.uint8)
    arr[:, :, 3] = np.array(a)
    return Image.fromarray(arr)


def icon(mono, size: int, shape: str, scale: float, thick: int = 13) -> Image.Image:
    big = 1024
    c = Image.new('RGBA', (big, big), (0, 0, 0, 0))
    d = ImageDraw.Draw(c)
    if shape == 'circle':
        d.ellipse((0, 0, big - 1, big - 1), fill=NAVY)
    else:  # square – iOS / maskable si roh zaoblí samy
        d.rectangle((0, 0, big, big), fill=NAVY)
    mk = mark(mono, int(big * scale), thick)
    o = (big - mk.size[0]) // 2
    c.alpha_composite(mk, (o, o))
    return c.resize((size, size), Image.LANCZOS)


def main():
    mono = monogram()
    # Malé velikosti: kruh, monogram 80 %, silné tahy
    small = {s: icon(mono, s, 'circle', 0.80) for s in (16, 32, 48)}
    small[48].save(PUB / 'favicon.ico', sizes=[(16, 16), (32, 32), (48, 48)], append_images=[small[16], small[32]])
    small[32].save(PUB / 'favicon-32x32.png', optimize=True)
    small[16].save(PUB / 'favicon-16x16.png', optimize=True)
    icon(mono, 96, 'circle', 0.80, 9).save(PUB / 'favicon-96x96.png', optimize=True)  # Google: násobek 48 px
    # Velké velikosti: plný čtverec, monogram s okrajem
    icon(mono, 180, 'square', 0.70, 7).convert('RGB').save(PUB / 'apple-touch-icon.png', optimize=True)
    icon(mono, 192, 'circle', 0.80, 7).save(PUB / 'icon-192.png', optimize=True)
    icon(mono, 512, 'circle', 0.80, 5).save(PUB / 'icon-512.png', optimize=True)
    # maskable: obsah v bezpečné zóně (kruh 80 % plochy) → monogram 60 %
    icon(mono, 512, 'square', 0.60, 5).convert('RGB').save(PUB / 'icon-maskable-512.png', optimize=True)
    print('OK – ikony v', PUB)


if __name__ == '__main__':
    main()
