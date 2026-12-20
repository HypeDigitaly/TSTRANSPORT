"""TS Transport logo - round 2: 20 unique combinations of the round-1 favourites.

Favourites (Logo/round1): A10 double-line TS ligature (core), A08 rocket, A02 open circle,
B03 line truck, B08 orbit globe, B06 parcel box.

10 -> google/gemini-nano-banana-3 (chat/completions, gets favourites as reference images)
10 -> meta/muse-image-2          (images endpoint, text only - it ignores reference images)
Each model: 5 x M (minimal, Arc system) + 5 x X (expressive / futuristic / colour).

Usage:  python Logo/round2/generate_round2.py          (all 20)
        python Logo/round2/generate_round2.py A2-03    (selected ids)
"""
import base64
import io
import json
import sys
import time
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
REF_DIR = HERE.parent / "round1"
API = "https://openrouter.ai/api/v1"
GEMINI = "google/gemini-nano-banana-3"
MUSE = "meta/muse-image-2"

REF_FILES = {
    "A10": "A10_continuous-ts-ligature.png",
    "A08": "A08_minimal-rocket.png",
    "A02": "A02_horizon-and-road-monogram.png",
    "B03": "B03_line-truck.png",
    "B08": "B08_orbit-globe.png",
    "B06": "B06_parcel-arrow.png",
}

# --- element vocabulary (text descriptions so Muse can reproduce them without images) ---
TS = ("the 'TS' monogram drawn with TWO PARALLEL lines like a two-lane road or rail track: the T has a doubled "
      "horizontal top bar and a doubled vertical stem; the doubled top bar continues smoothly to the right and "
      "turns down with rounded corners into the S, whose top is two long parallel horizontal lines and whose lower "
      "bowl is a rounded double-line loop ending in two parallel horizontal lines pointing left; squared-off "
      "geometry with rounded turns")
ROCKET = ("a slim minimal rocket outline tilted 45 degrees up-right with a pointed nose, two small fins and two short "
          "exhaust lines trailing behind")
CIRCLE = "a thin open circle (about 300 degrees, with a gap at the upper right)"
TRUCK = ("a reduced side-view truck drawn as one continuous outline (cab plus long box trailer, two small circles as "
         "wheels) with three short horizontal speed lines trailing behind it")
ORBIT = ("a globe circle with one tilted elliptical orbit ring around it and a small solid dot travelling on the "
         "orbit")
PARCEL = "an isometric shipping box (cube) drawn in outline lines with a forward arrow on its front face"

STYLE_M = (
    "Professional flat vector logo for 'TS Transport', a premium Czech transport and logistics company (road, sea, "
    "air freight, express delivery). Style: quiet, engineering-precise industrial minimalism like a premium electric "
    "vehicle brand. All lines are thin, uniform monoline strokes; pure geometry. Typography: geometric grotesk sans "
    "in LIGHT weight with wide proportions; secondary labels uppercase with very wide letter spacing. Strictly one "
    "flat color, no gradients, no shadows, no glow, no 3D, no texture, no mockup. Centered on a plain flat background "
    "with generous empty margin (at least 30% of the canvas)."
)
STYLE_X = (
    "Professional vector logo for 'TS Transport', a Czech transport and logistics company (road, sea, air freight, "
    "express delivery). Style: modern, futuristic, energetic tech-logistics brand, bolder and more expressive than "
    "minimalism but still clean, iconic and scalable. Geometric construction, confident medium-weight strokes, "
    "color gradients allowed, subtle glow allowed only on dark backgrounds. Typography: modern geometric sans in "
    "regular or medium weight. No photorealism, no 3D render, no mascot, no mockup, no clutter. Centered on a plain "
    "background with generous empty margin (at least 30% of the canvas)."
)
TEXT_RULE = "Spell the text exactly as given; the ONLY text in the image is: {text}. No other words, no tagline."

CONCEPTS = [
    # ===================== Gemini Nano Banana 3 =====================
    # --- M (minimal) ---
    dict(id="A2-01", model=GEMINI, branch="M", refs=["A10", "A02"], name="Ligature in circle",
         text="'TS TRANSPORT'",
         brief=f"Stacked lockup. Symbol: {TS}, placed inside {CIRCLE}; the double lines of the T top bar pass through "
               "the gap of the circle and extend out to the right. Below: 'TS TRANSPORT' small uppercase, very wide "
               "letter spacing.",
         color="Near-black #0a0a0a on pure white #ffffff."),
    dict(id="A2-02", model=GEMINI, branch="M", refs=["A10", "B03"], name="Ligature becomes truck",
         text="'ts transport'",
         brief=f"Horizontal lockup. Symbol on the left: {TS}; the two parallel lines exiting the bottom of the S keep "
               "running and morph into the outline of a minimal side-view truck (cab and trailer, two small wheel "
               "circles), so monogram and truck are one continuous double-line drawing. To the right: wordmark "
               "'ts transport' lowercase, thin.",
         color="Near-black #0a0a0a on pure white #ffffff."),
    dict(id="A2-03", model=GEMINI, branch="M", refs=["A10", "B08"], name="Ligature with orbit",
         text="'TS TRANSPORT'",
         brief=f"Stacked lockup. Symbol: {TS}, with one thin tilted elliptical orbit ring passing around the monogram "
               "(in front of it at the bottom, behind it at the top) and a small solid dot on the ring. Below: "
               "'TS TRANSPORT' small uppercase, very wide letter spacing.",
         color="White #ffffff on very dark teal-navy #031e25."),
    dict(id="A2-04", model=GEMINI, branch="M", refs=["A10", "A08"], name="Rocket S-trail",
         text="'ts transport'",
         brief=f"Horizontal lockup. Symbol on the left: {ROCKET}; its exhaust trail is drawn as two parallel lines "
               "that curve below it in the shape of the double-line letter S from the TS monogram, and a doubled T "
               "bar sits at the start of the trail, so the trail spells TS. To the right: wordmark 'ts transport' "
               "lowercase, thin.",
         color="Near-black #0a0a0a on pure white #ffffff."),
    dict(id="A2-05", model=GEMINI, branch="M", refs=["A10", "B06"], name="Parcel with TS face",
         text="'ts transport'",
         brief=f"Horizontal lockup. Symbol on the left: an isometric shipping box drawn in thin outline lines; on its "
               f"front face, following the isometric perspective, is {TS}. To the right: wordmark 'ts transport' "
               "lowercase, thin.",
         color="Deep teal-navy #031e25 on light warm gray #e5e7eb."),
    # --- X (expressive) ---
    dict(id="A2-06", model=GEMINI, branch="X", refs=["A10", "A02", "A08"], name="Orbiting rocket badge",
         text="'TS TRANSPORT'",
         brief=f"Stacked lockup. Symbol: {TS} in the center of a circle; a small rocket flies around the circle leaving "
               "a curved gradient trail that forms the circle itself (the trail fades from solid to transparent). "
               "Below: 'TS TRANSPORT' uppercase, medium weight, wide spacing.",
         color="Original brand blue gradient from #1884E4 to #8CC0F0 on pure white; text in deep navy #0B2545."),
    dict(id="A2-07", model=GEMINI, branch="X", refs=["A10"], name="Neon double-lane TS",
         text="'TS TRANSPORT'",
         brief=f"Stacked lockup. Symbol: {TS}, drawn with bolder parallel lines like illuminated highway lanes, "
               "futuristic, with three thin speed lines streaming off the left side of the T. Below: 'TS TRANSPORT' "
               "uppercase, medium weight, wide spacing.",
         color="Electric blue #1884E4 to cyan #00C2D1 gradient with a subtle soft glow, on very dark navy #031e25; "
               "text white."),
    dict(id="A2-08", model=GEMINI, branch="X", refs=["B03", "A02"], name="Truck bursting circle",
         text="'ts transport'",
         brief=f"Horizontal lockup. Symbol on the left: {TRUCK}, driving forward out of {CIRCLE} - the front of the "
               "truck breaks through the circle's gap, the speed lines stay inside. To the right: wordmark "
               "'ts transport' lowercase, medium weight.",
         color="Deep navy #0B2545 for truck and text, circle in brand blue #1884E4, speed lines in signal orange "
               "#FF6B1A accent, on pure white."),
    dict(id="A2-09", model=GEMINI, branch="X", refs=["B08", "A08"], name="Rocket on orbit",
         text="'ts transport'",
         brief=f"Horizontal lockup. Symbol on the left: {ORBIT}, but the orbit ring is a sweeping gradient ribbon and "
               "instead of the dot a tiny minimal rocket rides at the front of the ribbon. To the right: wordmark "
               "'ts transport' lowercase, medium weight.",
         color="Gradient from brand blue #1884E4 to violet #6A5AE0 on near-black #1d1d1e; wordmark white."),
    dict(id="A2-10", model=GEMINI, branch="X", refs=["B06", "A08", "A10"], name="Rocket parcel",
         text="'TS TRANSPORT'",
         brief=f"Stacked lockup. Symbol: {PARCEL} with the double-line TS monogram on its side, launched like a "
               "rocket: a short stylized flame and two exhaust lines under it, flying up-right (express delivery). "
               "Below: 'TS TRANSPORT' uppercase, medium weight, wide spacing.",
         color="Box in brand blue gradient #1884E4 to #8CC0F0, flame in signal orange #FF6B1A, on pure white; text "
               "deep navy #0B2545."),
    # ===================== Meta Muse Image 2 =====================
    # --- M (minimal) ---
    dict(id="B2-01", model=MUSE, branch="M", refs=[], name="Rocket through circle",
         text="'TS TRANSPORT'",
         brief=f"Stacked lockup. Symbol: {CIRCLE}, with {ROCKET} launching diagonally out through the gap of the "
               "circle; the exhaust lines stay inside the circle. Below: 'TS TRANSPORT' small uppercase, very wide "
               "letter spacing.",
         color="Near-black #0a0a0a on pure white #ffffff."),
    dict(id="B2-02", model=MUSE, branch="M", refs=[], name="Parcel truck",
         text="'ts transport'",
         brief=f"Horizontal lockup. Symbol on the left: {TRUCK}, where the trailer is drawn as an isometric shipping "
               "box outline with a small forward arrow on its side. To the right: wordmark 'ts transport' lowercase, "
               "thin.",
         color="Near-black #0a0a0a on pure white #ffffff."),
    dict(id="B2-03", model=MUSE, branch="M", refs=[], name="Double-lane orbit rocket",
         text="'ts transport'",
         brief="Horizontal lockup. Symbol on the left: a globe circle with a tilted elliptical orbit drawn as two "
               "parallel thin lines (like a two-lane track), and a tiny minimal rocket travelling on the orbit "
               "instead of a dot. To the right: wordmark 'ts transport' lowercase, thin.",
         color="White #ffffff on very dark teal-navy #031e25."),
    dict(id="B2-04", model=MUSE, branch="M", refs=[], name="Ligature speed lines",
         text="'TS' and 'TRANSPORT'",
         brief=f"Horizontal lockup. Symbol on the left: {TS}; on the left side of the T three thin horizontal speed "
               "lines of decreasing length trail behind it. To the right, separated by a thin vertical hairline: "
               "'TRANSPORT' in small uppercase with very wide letter spacing.",
         color="Near-black #0a0a0a on pure white #ffffff."),
    dict(id="B2-05", model=MUSE, branch="M", refs=[], name="Orbiting parcel",
         text="'TS TRANSPORT'",
         brief=f"Stacked lockup. Symbol: {PARCEL}, with one thin tilted elliptical orbit ring around the box and a "
               "small solid dot on the ring (global delivery). Below: 'TS TRANSPORT' small uppercase, very wide "
               "letter spacing.",
         color="Deep teal-navy #031e25 on light warm gray #e5e7eb."),
    # --- X (expressive) ---
    dict(id="B2-06", model=MUSE, branch="X", refs=[], name="Rocket S-launch",
         text="'TS TRANSPORT'",
         brief=f"Stacked lockup. Symbol: {CIRCLE} in bold, with a rocket shooting up-right out of it; its exhaust "
               "trail curves through the circle in the shape of a letter S. Below: 'TS TRANSPORT' uppercase, medium "
               "weight, wide spacing.",
         color="Brand blue gradient from #1884E4 to #8CC0F0 on pure white; text deep navy #0B2545."),
    dict(id="B2-07", model=MUSE, branch="X", refs=[], name="Highway TS with truck",
         text="'TS TRANSPORT'",
         brief=f"Stacked lockup. Symbol: {TS}, read as a highway seen from above, with a tiny minimal truck "
               "silhouette driving along the lanes of the S. Below: 'TS TRANSPORT' uppercase, medium weight, wide "
               "spacing.",
         color="Two-tone: monogram lanes in light blue #8CC0F0, truck and text in deep navy #0B2545, on pure white."),
    dict(id="B2-08", model=MUSE, branch="X", refs=[], name="Parcel satellite",
         text="'ts transport'",
         brief="Horizontal lockup. Symbol on the left: a globe with a sweeping tilted orbit ribbon; a small isometric "
               "parcel box travels on the orbit as the satellite. To the right: wordmark 'ts transport' lowercase, "
               "medium weight.",
         color="Gradient from brand blue #1884E4 to violet #6A5AE0 with subtle glow, on near-black #1d1d1e; "
               "wordmark white."),
    dict(id="B2-09", model=MUSE, branch="X", refs=[], name="Rocket-boost truck",
         text="'ts transport'",
         brief="Horizontal lockup. Symbol on the left: a sleek futuristic side-view truck in clean lines, with a small "
               "rocket booster flame at the back and long speed streaks behind it (lightning-fast delivery). To the "
               "right: wordmark 'ts transport' lowercase, medium weight.",
         color="Electric blue #1884E4 and cyan #00C2D1 with subtle glow on very dark navy #031e25; wordmark white."),
    dict(id="B2-10", model=MUSE, branch="X", refs=[], name="Orbit emblem",
         text="'TS TRANSPORT'",
         brief=f"Stacked emblem. Symbol: a circle containing {TS}, encircled by a tilted orbit ring on which a tiny "
               "rocket travels. Below: 'TS TRANSPORT' uppercase, medium weight, wide spacing.",
         color="Deep navy #0B2545 circle, monogram and orbit in brand blue gradient #1884E4 to #8CC0F0, rocket "
               "white, on pure white background."),
]


def load_key() -> str:
    for line in (ROOT / ".env").read_text(encoding="utf-8").splitlines():
        if line.strip().startswith("OPENROUTER_APIKEY"):
            return line.split("=", 1)[1].strip().strip('"').strip("'")
    raise SystemExit("OPENROUTER_APIKEY not found in .env")


def prompt_for(c: dict) -> str:
    style = STYLE_M if c["branch"] == "M" else STYLE_X
    return f"{style}\n\nConcept: {c['brief']}\n\nColors: {c['color']}\n\n{TEXT_RULE.format(text=c['text'])}"


def ref_data_url(ref_id: str) -> str:
    im = Image.open(REF_DIR / REF_FILES[ref_id]).convert("RGB").resize((512, 512))
    buf = io.BytesIO()
    im.save(buf, "JPEG", quality=88)
    return "data:image/jpeg;base64," + base64.b64encode(buf.getvalue()).decode()


def post(path: str, payload: dict, key: str) -> dict:
    req = urllib.request.Request(
        f"{API}/{path}", data=json.dumps(payload).encode(),
        headers={"Authorization": f"Bearer {key}", "Content-Type": "application/json", "X-Title": "Logo generator"})
    with urllib.request.urlopen(req, timeout=300) as r:
        return json.loads(r.read())


def generate(c: dict, key: str) -> dict:
    prompt = prompt_for(c)
    for attempt in range(3):
        try:
            if c["model"] == GEMINI:
                lead = ("The attached reference images are earlier logo sketches. Combine their highlighted elements "
                        "into ONE new, unified logo as described below; do not copy any reference literally and do "
                        "not reuse their text layout.\n\n")
                content = [{"type": "text", "text": lead + prompt}] + [
                    {"type": "image_url", "image_url": {"url": ref_data_url(r)}} for r in c["refs"]]
                d = post("chat/completions", {
                    "model": GEMINI, "modalities": ["image", "text"],
                    "image_config": {"aspect_ratio": "1:1"},
                    "messages": [{"role": "user", "content": content}]}, key)
                raw = base64.b64decode(d["choices"][0]["message"]["images"][0]["image_url"]["url"].split(",", 1)[1])
                sub = "nano-banana-3"
            else:
                d = post("images", {"model": MUSE, "prompt": prompt, "size": "1024x1024", "n": 1}, key)
                raw = base64.b64decode(d["data"][0]["b64_json"])
                sub = "muse-image-2"
            slug = c["name"].lower().replace(" ", "-")
            path = HERE / sub / f"{c['id']}_{c['branch']}_{slug}.png"
            path.parent.mkdir(parents=True, exist_ok=True)
            Image.open(io.BytesIO(raw)).convert("RGB").save(path)
            cost = d.get("usage", {}).get("cost")
            print(f"OK   {c['id']} [{c['branch']}] {c['name']}  ${cost}", flush=True)
            return {**c, "prompt": prompt, "file": f"{sub}/{path.name}", "cost": cost}
        except (urllib.error.HTTPError, urllib.error.URLError, KeyError, IndexError, OSError) as e:
            detail = e.read().decode()[:300] if isinstance(e, urllib.error.HTTPError) else repr(e)
            print(f"FAIL {c['id']} attempt {attempt + 1}: {detail}", flush=True)
            time.sleep(5 * (attempt + 1))
    return {**c, "prompt": prompt, "file": None, "cost": None}


def main():
    key = load_key()
    wanted = set(sys.argv[1:])
    todo = [c for c in CONCEPTS if not wanted or c["id"] in wanted]
    with ThreadPoolExecutor(max_workers=5) as ex:
        results = list(ex.map(lambda c: generate(c, key), todo))
    mp = HERE / "manifest.json"
    manifest = {r["id"]: r for r in json.loads(mp.read_text("utf-8"))} if mp.exists() else {}
    for r in results:
        if r["file"] or r["id"] not in manifest:
            manifest[r["id"]] = r
    mp.write_text(json.dumps([manifest[k] for k in sorted(manifest)], indent=2, ensure_ascii=False), "utf-8")
    print(f"\nDone: {sum(1 for r in results if r['file'])}/{len(results)}, "
          f"cost ${sum(r['cost'] or 0 for r in results):.3f}")


if __name__ == "__main__":
    main()
