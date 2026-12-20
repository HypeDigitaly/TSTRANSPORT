"""Builds BackgroundImages/gallery.html from web/*.webp (grouped by website section)."""
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
SECTIONS = [
    ("sluzby", "Hlavní služby – full-screen sekce (16:9)"),
    ("karty-preprava", "Karty – typy přepravy (3:4)"),
    ("karty-proc-my", "Karty – Proč TS Transport (3:4)"),
    ("jak-pracujeme", "Jak pracujeme – 4 kroky (16:9)"),
    ("recenze-cta", "Recenze + CTA 24/7 (16:9)"),
    ("navic", "Sekce navíc"),
]

latest = {}
for r in json.loads((HERE / "manifest.json").read_text("utf-8")):
    if r.get("file"):
        latest[r["id"]] = r

parts = []
for sec, title in SECTIONS:
    items = sorted((r for r in latest.values() if r["section"] == sec), key=lambda r: r["id"])
    if not items:
        continue
    cards = []
    for r in items:
        src = f"web/{sec}/{r['id']}_{r['slug']}.webp"
        cls = "wide" if r["aspect"] == "16:9" else "tall"
        cards.append(
            f'<figure class="{cls}"><a href="{r["file"]}" target="_blank"><img src="{src}" loading="lazy"></a>'
            f'<figcaption><b>{r["id"]}</b> {r["slug"]} <span>{r.get("size","")}</span></figcaption></figure>')
    parts.append(f'<section><h2>{title}</h2><div class="grid">{"".join(cards)}</div></section>')

html = f"""<!DOCTYPE html><html lang="cs"><head><meta charset="utf-8">
<title>TS Transport – background images</title>
<style>
body{{margin:0;background:#e5e7eb;color:#0a0a0a;font:16px/1.44 Inter,system-ui,sans-serif}}
header{{background:#031e25;color:#fff;padding:48px 40px}}
header h1{{font-weight:300;font-size:48px;letter-spacing:-.021em;margin:0}}
header p{{opacity:.7;margin:8px 0 0}}
section{{max-width:1400px;margin:0 auto;padding:48px 40px 8px}}
h2{{font-weight:300;font-size:32px;letter-spacing:-.016em;margin:0 0 20px}}
.grid{{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:20px}}
figure{{margin:0}} figure.wide{{grid-column:1/-1}}
img{{width:100%;display:block;border-radius:32px}}
figcaption{{font-size:12px;text-transform:uppercase;letter-spacing:.15em;padding:10px 4px}}
figcaption span{{opacity:.5;margin-left:8px}}
</style></head><body>
<header><h1>Background images</h1><p>Klik na obrázek = originál v plném rozlišení. Náhledy = web/*.webp</p></header>
{''.join(parts)}
</body></html>"""
(HERE / "gallery.html").write_text(html, "utf-8")
print("gallery.html:", sum(1 for _ in latest), "images")
