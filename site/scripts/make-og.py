"""Náhledové obrázky pro sdílení (Open Graph, 1200×630) – WhatsApp, Facebook, LinkedIn, X, Messenger…

Použití (ze složky site/):  python scripts/make-og.py

Logo je uprostřed: WhatsApp a iMessage z obrázku dělají ČTVEREC ořezem ze středu
(viditelný je pás x = 285–915 px). Proto logo i hlavní text drží v prostředních ~600 px.
Texty níže drž v souladu s meta popisky v src/i18n/*.ts.
Po změně obrázků změň i OG_VERSION v src/components/BaseHead.astro (WhatsApp/Facebook si náhledy drží v cache podle URL).
"""
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'public/og'
FONT = (ROOT / 'src/assets/fonts/inter-latin-ext-wght-normal.woff2').as_uri()
FONT_LATIN = (ROOT / 'src/assets/fonts/inter-latin-wght-normal.woff2').as_uri()
LOGO = (ROOT / 'src/assets/logo.png').as_uri()
BG = (ROOT / 'src/assets/hero-poster.jpg').as_uri()

PAGES = {
    ('home', 'cs'): ('Stěhování a přeprava', 'Teplice · Česko ↔ Evropa · Nonstop 24/7'),
    ('services', 'cs'): ('Přeprava, stěhování, skladování', 'Balení · Sklad · Import / export vozidel'),
    ('home', 'de'): ('Umzug & Spedition', 'Tschechien ↔ Deutschland · 24/7 · Wir sprechen Deutsch'),
    ('services', 'de'): ('Spedition, Umzug, Lagerung', 'Verpackung · Lager · Fahrzeugimport & -export'),
    ('home', 'en'): ('Removals & Freight', 'Czech Republic ↔ Europe · 24/7 · We speak English'),
    ('services', 'en'): ('Freight, Removals, Storage', 'Packing · Storage · Vehicle import & export'),
}
PHONE = '+420 608 764 854'

HTML = """<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:Inter;src:url('{font_latin}') format('woff2');font-weight:100 900;unicode-range:U+0000-00FF,U+2000-206F,U+2190-21FF}}
@font-face{{font-family:Inter;src:url('{font}') format('woff2');font-weight:100 900}}
*{{margin:0;box-sizing:border-box}}
html,body{{width:1200px;height:630px;overflow:hidden}}
body{{font-family:Inter,sans-serif;color:#fff;background:#031e25 url('{bg}') center/cover;position:relative;font-feature-settings:'ss01'}}
.ovl{{position:absolute;inset:0;background:radial-gradient(ellipse 60% 75% at 50% 42%,rgba(3,30,37,.72) 0%,rgba(3,30,37,.9) 100%)}}
.wrap{{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;text-align:center;padding-top:46px}}
.logo{{width:330px;height:auto;filter:drop-shadow(0 6px 30px rgba(0,0,0,.45))}}
h1{{margin-top:26px;font-size:52px;font-weight:600;letter-spacing:-.025em;line-height:1.05}}
.sub{{margin-top:16px;font-size:22px;font-weight:500;color:rgba(255,255,255,.82)}}
.bar{{position:absolute;left:0;right:0;bottom:0;height:8px;background:linear-gradient(90deg,#1e6fd9,#8cc8ff,#1e6fd9)}}
.tel{{position:absolute;left:44px;bottom:34px;font-size:18px;font-weight:600;letter-spacing:.14em;color:rgba(255,255,255,.75)}}
.web{{position:absolute;right:44px;bottom:34px;font-size:18px;font-weight:600;letter-spacing:.14em;color:rgba(255,255,255,.75)}}
</style></head><body><div class="ovl"></div>
<div class="wrap"><img class="logo" src="{logo}" alt=""><h1>{title}</h1><div class="sub">{sub}</div></div>
<div class="tel">{phone}</div><div class="web">TSTRANSPORT.CZ</div><div class="bar"></div>
</body></html>"""


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    tmp = OUT / '_tmp.png'
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page(viewport={'width': 1200, 'height': 630}, device_scale_factor=1)
        for (page, loc), (title, sub) in PAGES.items():
            html = HTML.format(font=FONT, font_latin=FONT_LATIN, logo=LOGO, bg=BG, title=title, sub=sub, phone=PHONE)
            src = OUT / '_tmp.html'
            src.write_text(html, encoding='utf-8')
            pg.goto(src.as_uri(), wait_until='load')
            pg.evaluate('document.fonts.ready')
            pg.screenshot(path=str(tmp))
            Image.open(tmp).convert('RGB').save(OUT / f'{page}-{loc}.jpg', quality=86, optimize=True, progressive=True)
            print(page, loc)
        b.close()
    tmp.unlink(missing_ok=True)
    (OUT / '_tmp.html').unlink(missing_ok=True)


if __name__ == '__main__':
    main()
