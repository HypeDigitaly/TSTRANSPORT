"""Generate 20 TS Transport logo variants via OpenRouter.

10 concepts -> google/gemini-nano-banana-3 (chat/completions)
10 concepts -> meta/muse-image-2          (images endpoint)

Usage:  python Logo/generate_logos.py            (all 20)
        python Logo/generate_logos.py A03 B07    (only selected ids)
"""
import base64
import io
import json
import sys
import time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import urllib.request
import urllib.error
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
OUT = Path(__file__).resolve().parent / "regenerated"
API = "https://openrouter.ai/api/v1"

GEMINI = "google/gemini-nano-banana-3"
MUSE = "meta/muse-image-2"


def load_key() -> str:
    for line in (ROOT / ".env").read_text(encoding="utf-8").splitlines():
        if line.strip().startswith("OPENROUTER_APIKEY"):
            return line.split("=", 1)[1].strip().strip('"').strip("'")
    raise SystemExit("OPENROUTER_APIKEY not found in .env")


# Shared style block distilled from Logo/LOGO_DESIGN_GUIDELINES.md
STYLE = (
    "Professional flat vector logo design for 'TS Transport', a premium Czech transport and logistics company "
    "(road, sea and air freight, express delivery, relocation, vehicle import/export). "
    "Visual language: quiet, engineering-precise, industrial minimalism, like the identity of a premium electric "
    "vehicle maker. Typography: geometric grotesk sans-serif in LIGHT weight (thin monoline strokes, like Inter Light "
    "or Soehne Leicht), wide/extended proportions, open round forms, tight letter spacing on the main wordmark; any "
    "secondary small label in uppercase with very wide letter spacing. Any symbol uses exactly the same thin uniform "
    "stroke weight as the letters and is built from pure geometry (circles, arcs, straight lines). Speed is expressed "
    "only through geometry: forward slant, tapering lines, open curves, trajectories. "
    "Strictly monochrome, single flat color, no gradients, no shadows, no glow, no 3D, no textures, no bevels, "
    "no mockup, no extra text, no slogan unless specified. Logo centered on a plain flat background with generous "
    "empty margin around it (at least 30% of the canvas). Spell the text exactly as given."
)

COLOR = {
    "light": "Logo color near-black #0a0a0a on a pure white #ffffff background.",
    "bone": "Logo color deep teal-navy #031e25 on a light warm gray #e5e7eb background.",
    "dark": "Logo color pure white #ffffff on a very dark teal-navy #031e25 background.",
    "slate": "Logo color pure white #ffffff on a near-black charcoal #1d1d1e background.",
}

CONCEPTS = [
    # ---------------- google/gemini-nano-banana-3 ----------------
    dict(id="A01", model=GEMINI, color="light", name="Speedline wordmark",
         brief="Pure wordmark, no separate symbol. Text: 'ts transport' all lowercase in a thin extended geometric sans. "
               "The crossbar of the first letter 't' extends far to the right as one long hairline that runs above the "
               "rest of the word like a speed line / horizon, ending in a sharp cut."),
    dict(id="A02", model=GEMINI, color="light", name="Horizon & road monogram",
         brief="Symbol above, text below. Symbol: a thin open circle (about 300 degrees, gap at top right) containing a "
               "monogram: the letter T drawn as a straight horizon line with a vertical stem, and the letter S drawn as "
               "a road curving from the foreground toward the horizon. Below the symbol: 'TS TRANSPORT' in small "
               "uppercase with very wide letter spacing."),
    dict(id="A03", model=GEMINI, color="dark", name="Forward chevron",
         brief="Horizontal lockup. Symbol on the left: three thin parallel lines of decreasing length that taper and "
               "converge into a forward-pointing chevron arrow (>), like motion lines merging into direction. To the "
               "right: wordmark 'ts transport' lowercase, thin extended sans."),
    dict(id="A04", model=GEMINI, color="light", name="Contrail trajectory",
         brief="Horizontal lockup. Symbol on the left: a single thin rising arc trajectory (like an aircraft contrail "
               "seen from below) that ends in a tiny minimal delta-wing aircraft silhouette pointing up-right. "
               "To the right: wordmark 'TS TRANSPORT' uppercase, thin extended sans."),
    dict(id="A05", model=GEMINI, color="dark", name="Aerial wake",
         brief="Horizontal lockup. Symbol on the left: an abstract V-shaped wake trail of a fast vessel seen directly "
               "from above, moving to the RIGHT: the small pointed tip is on the right side of the symbol (closest to "
               "the text) and the two thin lines diverge backwards to the LEFT, like a '<' shape opening left, with two "
               "even thinner shorter lines inside the V. The symbol must read as forward motion toward the text. To the right: wordmark 'ts transport' lowercase, thin extended sans."),
    dict(id="A06", model=GEMINI, color="light", name="TS lightning",
         brief="Stacked lockup. Symbol on top: a monoline lightning bolt constructed only from straight thin segments "
               "where the top horizontal segment reads as the letter T and the zigzag body reads as an angular letter S. "
               "Below: 'TS TRANSPORT' in uppercase with very wide letter spacing, thin weight. "
               "The ONLY text in the image is 'TS TRANSPORT' - no country name, no tagline, no second line."),
    dict(id="A07", model=GEMINI, color="bone", name="Borderless globe",
         brief="Horizontal lockup. Symbol on the left: a minimal globe made of one thin circle and two meridian ellipses, "
               "crossed by a single straight diagonal line that extends beyond the circle on both sides like a flight "
               "route (transport without borders). To the right, two lines of text: large 'ts transport' lowercase, "
               "and under it a tiny uppercase widely spaced label 'DOPRAVA BEZ HRANIC'."),
    dict(id="A08", model=GEMINI, color="light", name="Minimal rocket",
         brief="Horizontal lockup. Symbol on the left: an ultra-minimal rocket drawn as a slim elongated outline tilted "
               "45 degrees up-right with a pointed nose, two tiny fins, and two short hairline exhaust lines trailing "
               "behind. To the right: wordmark 'ts transport' lowercase, thin extended sans."),
    dict(id="A09", model=GEMINI, color="light", name="Road-S wordmark",
         brief="Wordmark logo: large letters 'TS' where the S is drawn as a road made of two parallel thin lines with "
               "a dashed center line, curving in an S shape; the T is a clean thin letter. To the right of 'TS', "
               "separated by a thin vertical hairline divider: 'TRANSPORT' in small uppercase with wide letter spacing."),
    dict(id="A10", model=GEMINI, color="bone", name="Continuous TS ligature",
         brief="Stacked lockup. Symbol on top: a 'TS' ligature drawn as ONE continuous thin line: the crossbar of the T "
               "flows directly into the top stroke of the S, and the S ends in a long horizontal stroke pointing forward. "
               "Below: 'TS TRANSPORT' in uppercase with very wide letter spacing, thin weight."),
    # ---------------- meta/muse-image-2 ----------------
    dict(id="B01", model=MUSE, color="light", name="Horizon-o wordmark",
         brief="Pure wordmark, no separate symbol. Text: 'ts transport' all lowercase in a thin extended geometric sans. "
               "The letter 'o' is a perfect circle with one thin horizontal line passing through its middle and "
               "extending slightly beyond it on the right side, like a horizon or a wheel in motion."),
    dict(id="B02", model=MUSE, color="light", name="Orbit T badge",
         brief="Stacked lockup. Symbol on top: a thin open circular arc of about 270 degrees that ends in a small sharp "
               "arrowhead (continuous motion), with a single thin letter T centered inside whose stem leans slightly "
               "forward. Below: 'TS TRANSPORT' in small uppercase with very wide letter spacing."),
    dict(id="B03", model=MUSE, color="slate", name="Line truck",
         brief="Horizontal lockup. Symbol on the left: an extremely reduced side-view truck made of one thin continuous "
               "outline (a cab and a long box trailer, two small circles as wheels), with three short horizontal speed "
               "lines trailing behind it. To the right: wordmark 'ts transport' lowercase, thin extended sans."),
    dict(id="B04", model=MUSE, color="light", name="Paper plane",
         brief="Stacked lockup. Symbol on top: a geometric paper plane folded from thin straight lines (outline only), "
               "flying up and to the right, with a single thin dashed curved flight path behind it. Below: "
               "'TS TRANSPORT' in uppercase with very wide letter spacing, thin weight."),
    dict(id="B05", model=MUSE, color="dark", name="Vanishing highway",
         brief="Stacked lockup. Symbol on top: a highway in one-point perspective: two thin lines converging toward a "
               "horizontal horizon line, and the horizon line plus the dashed center line together form a letter T. "
               "Below: 'TS TRANSPORT' in uppercase with very wide letter spacing, thin weight."),
    dict(id="B06", model=MUSE, color="light", name="Parcel arrow",
         brief="Horizontal lockup. Symbol on the left: an isometric cube (parcel / shipping box) drawn in thin outline "
               "lines, with a thin forward arrow cut into its front face. To the right: wordmark 'ts transport' "
               "lowercase, thin extended sans. The ONLY text in the image is 'ts transport' - no 'logistics', "
               "no tagline, no second line of text."),
    dict(id="B07", model=MUSE, color="light", name="Slipstream TS",
         brief="Monogram-led lockup. Large thin letters 'TS' slanted forward by about 12 degrees, with three fine "
               "horizontal speed lines slicing through the left half of the letters (gaps in the strokes). To the right "
               "of the monogram: 'TRANSPORT' in small uppercase with very wide letter spacing."),
    dict(id="B08", model=MUSE, color="dark", name="Orbit globe",
         brief="Horizontal lockup. Symbol on the left: a thin circle (globe) with one tilted elliptical orbit ring around "
               "it and a small solid dot on the orbit, like a satellite or aircraft circling the world. To the right: "
               "wordmark 'ts transport' lowercase, thin extended sans."),
    dict(id="B09", model=MUSE, color="light", name="Engineering label",
         brief="Typographic logo only. The text 'TS TRANSPORT' in uppercase with very wide letter spacing, thin weight, "
               "placed between two thin horizontal hairline rules (one above, one below). The lower rule extends to the "
               "right beyond the text and ends in a small sharp arrowhead, like a technical drawing dimension line."),
    dict(id="B10", model=MUSE, color="bone", name="Container monogram",
         brief="Horizontal lockup. Symbol on the left: a square app-icon-like monogram where the letters T and S are "
               "drawn with one continuous thin line inside a thin square outline with tiny rounded corners, the S line "
               "exiting through the right side of the square as a forward stroke. To the right: wordmark "
               "'ts transport' lowercase, thin extended sans."),
]


def prompt_for(c: dict) -> str:
    return f"{STYLE}\n\nConcept: {c['brief']}\n\n{COLOR[c['color']]}"


def post(path: str, payload: dict, key: str) -> dict:
    req = urllib.request.Request(
        f"{API}/{path}",
        data=json.dumps(payload).encode(),
        headers={"Authorization": f"Bearer {key}", "Content-Type": "application/json",
                 "X-Title": "Logo generator"},
    )
    with urllib.request.urlopen(req, timeout=300) as r:
        return json.loads(r.read())


def generate(c: dict, key: str) -> dict:
    prompt = prompt_for(c)
    for attempt in range(3):
        try:
            if c["model"] == GEMINI:
                d = post("chat/completions", {
                    "model": GEMINI,
                    "modalities": ["image", "text"],
                    "image_config": {"aspect_ratio": "1:1"},
                    "messages": [{"role": "user", "content": prompt}],
                }, key)
                url = d["choices"][0]["message"]["images"][0]["image_url"]["url"]
                raw = base64.b64decode(url.split(",", 1)[1])
            else:
                d = post("images", {"model": MUSE, "prompt": prompt, "size": "1024x1024", "n": 1}, key)
                raw = base64.b64decode(d["data"][0]["b64_json"])
            sub = "nano-banana-3" if c["model"] == GEMINI else "muse-image-2"
            slug = c["name"].lower().replace(" ", "-").replace("&", "and")
            path = OUT / sub / f"{c['id']}_{slug}.png"
            path.parent.mkdir(parents=True, exist_ok=True)
            Image.open(io.BytesIO(raw)).convert("RGB").save(path)
            cost = d.get("usage", {}).get("cost")
            print(f"OK   {c['id']} {c['name']}  ${cost}", flush=True)
            return {**c, "prompt": prompt, "file": str(path.relative_to(OUT)).replace("\\", "/"), "cost": cost}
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

    manifest_path = OUT / "manifest.json"
    manifest = {r["id"]: r for r in json.loads(manifest_path.read_text("utf-8"))} if manifest_path.exists() else {}
    for r in results:
        if r["file"] or r["id"] not in manifest:
            manifest[r["id"]] = r
    ordered = [manifest[k] for k in sorted(manifest)]
    manifest_path.write_text(json.dumps(ordered, indent=2, ensure_ascii=False), "utf-8")
    total = sum(r["cost"] or 0 for r in results)
    print(f"\nDone: {sum(1 for r in results if r['file'])}/{len(results)} images, cost this run ${total:.3f}")


if __name__ == "__main__":
    main()
