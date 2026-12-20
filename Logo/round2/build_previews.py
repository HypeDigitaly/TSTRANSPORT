"""Build contact sheets + gallery.html from manifest.json."""
import html, json
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
HERE = Path(__file__).resolve().parent
m = json.loads((HERE / "manifest.json").read_text("utf-8"))
f = ImageFont.truetype("arial.ttf", 22)
for prefix, model in (("A", "nano-banana-3"), ("B", "muse-image-2")):
    items = [r for r in m if r["id"].startswith(prefix)]
    W = 512; sheet = Image.new("RGB", (W * 5, (W + 40) * 2), "white"); d = ImageDraw.Draw(sheet)
    for i, r in enumerate(items):
        x, y = (i % 5) * W, (i // 5) * (W + 40)
        sheet.paste(Image.open(HERE / r["file"]).convert("RGB").resize((W, W)), (x, y + 40))
        d.text((x + 8, y + 8), f'{r["id"]} [{r["branch"]}] {r["name"]}', fill="black", font=f)
    sheet.save(HERE / f"sheet_{model}.png")
def card(r):
    refs = ", ".join(r["refs"]) or "jen text"
    return (f'<figure><img src="{r["file"]}" loading="lazy"><figcaption><b>{r["id"]}</b> '
            f'<span class="tag">{"Minimal" if r["branch"]=="M" else "Expressive"}</span> {html.escape(r["name"])}'
            f'<small>{html.escape(r["brief"][:260])}…</small><small>Předlohy: {refs}</small></figcaption></figure>')
secs = "".join(f'<section><h2>{t}</h2><div class="grid">{"".join(card(r) for r in m if r["id"].startswith(p))}</div></section>'
               for p, t in (("A", "google/gemini-nano-banana-3"), ("B", "meta/muse-image-2")))
(HERE / "gallery.html").write_text(f'''<!DOCTYPE html><html lang="cs"><head><meta charset="utf-8"><title>TS Transport – logo kolo 2</title>
<style>body{{margin:0;padding:48px;background:#e5e7eb;color:#0a0a0a;font:400 16px/1.44 Inter,system-ui,sans-serif}}
h1{{font-weight:300;font-size:48px;letter-spacing:-.021em;margin:0 0 8px}}h2{{font:500 12px/1 Inter,system-ui;letter-spacing:.15em;text-transform:uppercase;margin:48px 0 18px}}
.grid{{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:20px}}figure{{margin:0;background:#fff}}img{{width:100%;display:block}}
figcaption{{padding:14px 20px 20px;font-size:14px}}small{{display:block;color:#555;margin-top:6px;font-size:12px}}
.tag{{font:500 10px/1 Inter,system-ui;letter-spacing:.15em;text-transform:uppercase;border:1px solid #0a0a0a;border-radius:5px;padding:3px 6px;margin:0 6px}}</style></head>
<body><h1>TS Transport — logo, kolo 2</h1><p>Kombinace favoritů z kola 1 (A10, A08, A02, B03, B08, B06). Minimal = Arc systém, Expressive = futuristický směr s původní modrou.</p>{secs}</body></html>''', "utf-8")
print("ok")
