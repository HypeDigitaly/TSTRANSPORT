"""TS Transport – background images for website sections.

Approach "D": a frame from the approved hero-video clips is sent as a STYLE reference,
google/gemini-nano-banana-3 renders a new, sharp 4K photograph.

Usage:  python BackgroundImages/generate_backgrounds.py            (all)
        python BackgroundImages/generate_backgrounds.py S2 K2      (selected ids)
"""
import base64
import io
import json
import subprocess
import sys
import time
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
CLIPS = ROOT / "HeroVideo" / "clips"
API = "https://openrouter.ai/api/v1"
MODEL = "google/gemini-nano-banana-3"

STYLE = (
    "Photorealistic editorial photograph, shot on a full-frame camera with a 35mm lens, natural daylight, "
    "soft cinematic contrast, muted teal-navy colour grade with clean whites, crystal sharp focus and fine detail, "
    "no motion blur, no noise. No text, no letters, no numbers, no logos, no brand names, no watermarks; "
    "unmarked white or grey vehicles; plain navy workwear (hi-vis vests only on industrial sites). "
    "Real people with natural anatomy, natural relaxed faces, correct hands, nothing distorted."
)
COMP = {
    "16:9": ("Wide 16:9 full-screen website background. Main subject in the central third; calm, uncluttered "
             "upper third (sky, wall or soft background) for a large headline; calm lower area for buttons."),
    "3:4": ("Vertical 3:4 card image. Main subject in the upper two thirds; calm, slightly darker lower third "
            "for card text."),
}
LEAD = ("The attached image is a frame from our brand video. Use it ONLY as a style reference (colour grade, light, "
        "realism, workwear, mood). Do NOT copy its composition: create a NEW high-resolution photograph.\n\n")

# id: (section, slug, aspect, ref "clip@sec" or None, scene)
IMAGES = {
    # --- hlavní služby (full-screen) ---
    "S1": ("sluzby", "preprava-doruceni", "16:9", "d14@2",
           "A white unmarked delivery van drives along a winding country road through green rolling hills in morning "
           "light, low wide angle from the roadside, open sky above."),
    "S2": ("sluzby", "stehovani-domacnosti", "16:9", "e11@2",
           "Two professional movers in navy uniforms carry a grey sofa wrapped in a moving blanket into a bright, "
           "modern, nearly empty apartment with large windows; a few neat cardboard boxes on the floor."),
    "S3": ("sluzby", "firemni-stehovani", "16:9", "e12@2",
           "Office relocation: movers in navy uniforms wheel stacked plastic moving crates and a wrapped office chair "
           "through a bright modern open-plan office with glass walls; desks already cleared."),
    "S4": ("sluzby", "skladovani-logistika", "16:9", "e03@2",
           "A vast, clean, modern warehouse with tall pallet racks in long perspective, soft daylight from skylights; "
           "a worker in a hi-vis vest scans a parcel at a packing station in the foreground, forklift in the distance."),
    "S5": ("sluzby", "import-export-vozidel", "16:9", "d09@2",
           "New cars driving up the ramp of a roll-on/roll-off car carrier ship in a sea port at golden hour, a "
           "loaded car transporter truck nearby, a worker in a hi-vis vest guiding them."),
    # --- karty typů přepravy ---
    "K1": ("karty-preprava", "letecky", "3:4", "d05@2",
           "Cargo pallets being loaded into the open side door of a large white cargo plane on the airport apron at "
           "dusk, ground crew in hi-vis vests."),
    "K2": ("karty-preprava", "po-mori", "3:4", "e08@2",
           "Aerial top-down view of a large container ship with colourful containers sailing on deep teal sea, long "
           "white wake."),
    "K3": ("karty-preprava", "kamionem", "3:4", "d08@2",
           "Aerial view of a white unmarked semi-truck on an empty highway curving through a green forest."),
    "K4": ("karty-preprava", "vlakem", "3:4", "d07@2",
           "A long freight train with containers crossing a tall stone viaduct over a misty valley at sunrise, aerial."),
    "K5": ("karty-preprava", "expres-baliky", "3:4", "e14@2",
           "A smiling courier in a navy jacket hands a parcel to a happy customer at the front door of a modern house."),
    "K6": ("karty-preprava", "baleni", "3:4", "d04@2",
           "Close-up of careful hands in work gloves wrapping fragile glassware in bubble wrap and placing it into a "
           "cardboard box."),
    # --- proč my ---
    "B1": ("karty-proc-my", "vozovy-park", "3:4", "e06@2",
           "A neat row of clean white unmarked trucks and vans parked side by side at a modern logistics yard in "
           "soft morning light."),
    "B2": ("karty-proc-my", "sledovani-zasilek", "3:4", "d03@2",
           "A warehouse worker scans a parcel barcode with a handheld scanner on a conveyor belt, red scanner light, "
           "sharp detail."),
    "B3": ("karty-proc-my", "pojisteni-pece", "3:4", "d04@2",
           "A mover carefully secures a framed painting wrapped in protective blankets and corner protectors inside "
           "a clean van, calm and careful."),
    "B4": ("karty-proc-my", "ekologie", "3:4", "d14@2",
           "A white unmarked electric delivery van charging at a modern charging station next to green trees, "
           "charging cable plugged in, fresh daylight."),
    # --- jak pracujeme ---
    "P1": ("jak-pracujeme", "1-kontakt", "16:9", "e02@2",
           "A friendly dispatcher with a headset smiles while talking to a customer in a bright modern logistics "
           "office, screens softly blurred in the background."),
    "P2": ("jak-pracujeme", "2-rezervace", "16:9", "d02@2",
           "A logistics coordinator in a hi-vis vest checks a booking on a tablet next to a truck at a loading dock, "
           "pallets and forklift behind."),
    "P3": ("jak-pracujeme", "3-zabaleni", "16:9", "d04@2",
           "Two packers in navy uniforms tape and stack cardboard boxes and wrap furniture in a bright living room."),
    "P4": ("jak-pracujeme", "4-doruceni", "16:9", "d12@2",
           "A mover hands the last box to a happy young family at the door of their new house, moving van parked "
           "behind."),
    # --- recenze + CTA ---
    "R1": ("recenze-cta", "recenze-rozbalovani", "16:9", "d11@2",
           "A happy couple unpacking cardboard boxes in their new sunny apartment, laughing, natural candid moment."),
    "C1": ("recenze-cta", "cta-24-7", "16:9", "e06@2",
           "A white unmarked EUROPEAN cab-over semi-truck (flat-front cab, no long hood) on a European motorway at blue hour with soft light trails, calm deep blue sky with lots of "
           "empty space above."),
    # --- sekce navíc ---
    "X1": ("navic", "pro-firmy", "3:4", "e12@2",
           "A logistics manager and a business client shake hands in front of a modern warehouse loading dock with "
           "wrapped pallets."),
    "X2": ("navic", "pro-domacnosti", "3:4", "11@2",
           "A smiling family carries the first boxes into their new home while movers bring a sofa behind them."),
    "X3": ("navic", "mapa-sveta", "16:9", "Se01@2",
           "Planet Earth seen from orbit at night, city lights of Europe glowing, thin elegant light arcs connecting "
           "cities like transport routes, deep dark space above."),
    "X4": ("navic", "poptavka", "3:4", "e02@2",
           "A friendly female logistics advisor (no headset) at a desk with a laptop and a notepad, smiling at the "
           "camera, bright office with plants and soft window light."),
    "X5": ("navic", "specialni-piano", "16:9", "11@2",
           "Three movers carefully move a black grand piano wrapped in protective blankets on a piano dolly through "
           "an elegant bright interior."),
    "X6": ("navic", "specialni-nadrozmer", "16:9", "e06@2",
           "A EUROPEAN cab-over heavy-haul truck (flat-front cab, no long hood) with a low-loader trailer carrying large industrial machinery on a highway at dawn, "
           "escort vehicle ahead."),
    "X7": ("navic", "kariera-ridic", "16:9", "e14@2",
           "A smiling professional truck driver sits in the cab of a modern truck, hands on the steering wheel, "
           "morning light through the windscreen."),
    "X8": ("navic", "rady-stehovani", "16:9", None,
           "Top-down flat lay of moving supplies on a light wooden floor: folded cardboard boxes, packing tape, "
           "bubble wrap, a marker, a notepad with an unreadable checklist, a cup of coffee."),
}


def load_key() -> str:
    for line in (ROOT / ".env").read_text(encoding="utf-8").splitlines():
        if line.strip().startswith("OPENROUTER_APIKEY"):
            return line.split("=", 1)[1].strip().strip('"').strip("'")
    raise SystemExit("OPENROUTER_APIKEY not found in .env")


def ref_frame(ref: str) -> str:
    cid, sec = ref.split("@")
    folder = "seedance" if cid.startswith("S") else "muse"
    clip = next((CLIPS / folder).glob(f"{cid.lstrip('S')}_*.mp4"))
    raw = subprocess.run(["ffmpeg", "-v", "error", "-ss", sec, "-i", str(clip), "-frames:v", "1",
                          "-f", "image2pipe", "-vcodec", "mjpeg", "-q:v", "3", "-"],
                         capture_output=True, check=True).stdout
    return "data:image/jpeg;base64," + base64.b64encode(raw).decode()


def post(payload: dict, key: str) -> dict:
    req = urllib.request.Request(
        f"{API}/chat/completions", data=json.dumps(payload).encode(),
        headers={"Authorization": f"Bearer {key}", "Content-Type": "application/json",
                 "X-Title": "Background generator"})
    with urllib.request.urlopen(req, timeout=600) as r:
        return json.loads(r.read())


def generate(iid: str, key: str) -> dict:
    section, slug, aspect, ref, scene = IMAGES[iid]
    prompt = f"Scene: {scene}\n\nComposition: {COMP[aspect]}\n\nStyle: {STYLE}"
    content = [{"type": "text", "text": (LEAD if ref else "") + prompt}]
    if ref:
        content.append({"type": "image_url", "image_url": {"url": ref_frame(ref)}})
    rec = {"id": iid, "section": section, "slug": slug, "aspect": aspect, "ref": ref, "prompt": prompt}
    for attempt in range(3):
        try:
            d = post({"model": MODEL, "modalities": ["image", "text"],
                      "image_config": {"aspect_ratio": aspect, "image_size": "4K"},
                      "messages": [{"role": "user", "content": content}]}, key)
            raw = base64.b64decode(d["choices"][0]["message"]["images"][0]["image_url"]["url"].split(",", 1)[1])
            im = Image.open(io.BytesIO(raw)).convert("RGB")
            out = HERE / "original" / section
            out.mkdir(parents=True, exist_ok=True)
            png = out / f"{iid}_{slug}.png"
            im.save(png)
            # web export: 2560 wide for 16:9, 1440 wide for 3:4
            w = 2560 if aspect == "16:9" else 1440
            web = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS) if im.width > w else im
            wdir = HERE / "web" / section
            wdir.mkdir(parents=True, exist_ok=True)
            web.save(wdir / f"{iid}_{slug}.webp", "WEBP", quality=84, method=6)
            cost = d.get("usage", {}).get("cost")
            print(f"OK   {iid} {slug} {im.width}x{im.height} ${cost}", flush=True)
            return {**rec, "size": f"{im.width}x{im.height}", "file": str(png.relative_to(HERE)), "cost": cost}
        except (urllib.error.HTTPError, urllib.error.URLError, KeyError, IndexError, OSError) as e:
            detail = e.read().decode()[:300] if isinstance(e, urllib.error.HTTPError) else repr(e)
            print(f"FAIL {iid} attempt {attempt + 1}: {detail}", flush=True)
            time.sleep(10 * (attempt + 1))
    return {**rec, "file": None, "cost": None}


def main():
    key = load_key()
    todo = sys.argv[1:] or list(IMAGES)
    with ThreadPoolExecutor(max_workers=4) as ex:
        results = list(ex.map(lambda i: generate(i, key), todo))
    mp = HERE / "manifest.json"
    log = json.loads(mp.read_text("utf-8")) if mp.exists() else []
    mp.write_text(json.dumps(log + results, indent=2, ensure_ascii=False), "utf-8")
    print(f"\nDone: {sum(1 for r in results if r['file'])}/{len(results)}, "
          f"cost ${sum(r['cost'] or 0 for r in results):.3f}")


if __name__ == "__main__":
    main()
