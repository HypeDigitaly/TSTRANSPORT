"""TS Transport - hero background video shots via OpenRouter /api/v1/videos.

Usage:
    python HeroVideo/generate_shots.py <muse|seedance> <shot ids...>
    e.g. python HeroVideo/generate_shots.py muse 08 09 d02

Each shot is generated as a 4 s 720p 16:9 clip without audio and saved to
HeroVideo/clips/<model>/<id>_<slug>.mp4. Job info + cost goes to clips/manifest.json.

Shot sets:
  01-07   round 1 (night): transport modes, used in variants A/B/C
  08-12   variant C+ (night): people in the logistics process
  d01-d12 variant D (dawn / early morning): full process, unique shots
  e01-e12 variant E (cool daylight): full process, unique shots
"""
import json
import sys
import time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from threading import Lock

import requests

ROOT = Path(__file__).resolve().parents[1]
OUT = Path(__file__).resolve().parent / "clips"
API = "https://openrouter.ai/api/v1/videos"

MODELS = {"muse": "meta/muse-video-2", "seedance": "bytedance/seedance-2.6"}

BASE = (
    " Single continuous shot, no cuts, no transitions. Photorealistic cinematic footage, "
    "shot on a high-end cinema camera, natural motion blur, subtle film grain. "
    "Calm, uncluttered centre of frame. Absolutely no text, no letters, no numbers, no logos, "
    "no brand markings, no watermarks anywhere; all vehicles, containers, boxes and clothing are "
    "plain and unmarked."
)
LIGHT = {
    "night": " Night or blue-hour lighting; colour grade with deep dark teal-navy shadows, cool neutral "
             "whites and a few saturated electric-blue light accents; restrained, elegant, premium.",
    "dawn": " Early-morning blue hour turning into first sunrise: cool blue-teal ambient light with soft "
            "low warm sunlight and light mist; restrained, elegant, premium colour grade.",
    "day": " Crisp cool daylight under a bright overcast sky; clean, desaturated colour grade with "
           "cool blue-teal undertones, neutral whites and deep navy shadows; restrained, elegant, premium.",
}
NO_PEOPLE = " No people's faces."
PEOPLE = (" Real professional logistics workers; natural, realistic anatomy, hands and movements; "
          "faces natural and calm, never distorted; plain unbranded workwear without any text.")

# id: (slug, light, has_people, description)
SHOTS = {
    # ---- round 1 (night) ----
    "01": ("space-rocket", "night", False,
           "A sleek white rocket flying through outer space above the night side of planet Earth, "
           "glowing city lights and thin atmosphere line curving below, its engines emitting a bright "
           "blue-white plume. The camera tracks alongside the rocket and slowly pushes in, conveying "
           "immense speed and power. Stars in a deep black-teal sky."),
    "02": ("air-cargo-jet", "night", False,
           "A large white unmarked cargo jet airplane climbing steeply through the night sky just after "
           "take-off, landing lights and blinking wing lights glowing, heat shimmer behind the engines. "
           "Low-angle camera tracking upward with the aircraft as it roars past overhead."),
    "03": ("sea-container-ship", "night", False,
           "Aerial drone shot flying fast and low forward over a huge container ship sailing on dark "
           "open sea at blue hour, long rows of plain stacked shipping containers in muted colours, "
           "white wake trailing behind on the water, deck lights glowing."),
    "04": ("rail-freight-train", "night", False,
           "A long freight train loaded with plain shipping containers speeding through the countryside "
           "at night, side tracking shot moving with the train, strong motion blur on the wheels and "
           "background, cold blue signal lights streaking past."),
    "05": ("road-truck", "night", False,
           "Top-down drone shot following a white unmarked semi-truck with a white trailer driving fast "
           "along an empty multi-lane highway at night, long red and white light trails from traffic "
           "streaking along the road, the camera racing forward with the truck."),
    "06": ("vehicle-car-carrier", "night", False,
           "A car transporter truck carrying several new cars on its two-level trailer driving along a "
           "highway at dusk, smooth side tracking shot moving alongside it at speed, cars on the trailer "
           "gleaming, cool twilight sky."),
    "07": ("van-moving-delivery", "night", False,
           "A white unmarked delivery van parked in front of a modern house at night, its rear doors open "
           "revealing neatly stacked cardboard moving boxes and blanket-wrapped furniture lit by warm "
           "interior light. The camera starts at the van and then tilts smoothly upward into the starry "
           "night sky."),

    # ---- variant C+ : people in the process (night) ----
    "08": ("conveyor-pickup", "night", True,
           "Inside a large modern logistics hall at night, a warehouse worker wearing a white hard hat and "
           "a hi-vis safety vest lifts cardboard parcels off a moving conveyor belt and stacks them onto a "
           "trolley. Medium shot, the camera tracks smoothly along the moving belt, warm work lights over "
           "cool blue hall lighting."),
    "09": ("packing-boxes", "night", True,
           "Two warehouse workers in plain navy work uniforms carefully pack items into a cardboard box "
           "with bubble wrap, fold the flaps and seal it with brown tape in one swift motion at a packing "
           "table. Medium close-up on their hands and torsos, warm task lamp, cool blue background."),
    "10": ("loading-van", "night", True,
           "At a lit loading dock at night, two workers wearing white hard hats and hi-vis vests pass "
           "cardboard parcels hand to hand and stack them neatly inside the open rear of a white unmarked "
           "delivery van. The camera slowly dollies in from behind the van."),
    "11": ("movers-sofa", "night", True,
           "Two professional movers in plain dark navy work uniforms carefully carry a large light-grey "
           "sofa through the doorway into a bright, modern, minimal living room in the evening and set it "
           "down. Smooth steadicam shot following them into the room, warm interior lights, blue dusk "
           "outside the large windows."),
    "12": ("doorstep-handover", "night", True,
           "In the evening at the front door of a modern house, a courier in a plain dark navy uniform "
           "hands a cardboard parcel to a smiling customer; they exchange a friendly nod. Medium side "
           "shot showing both people, warm light from the doorway, cool blue dusk around them, a white "
           "unmarked van softly out of focus in the background."),

    # ---- extra shots inspired by Inspirace/landingPage_HeroSection_VideoInspiration.mp4 ----
    "13": ("astronaut-visor", "night", True,
           "Extreme close-up of an astronaut's helmet visor in space: the curved glass reflects the glowing "
           "blue planet Earth and a distant bright rocket plume, behind the glass the astronaut's calm eye "
           "slowly looks up. Very slow push-in, deep black-teal darkness, blue rim light."),
    "14": ("phone-order-office", "night", True,
           "In a small warehouse office at night, a friendly logistics coordinator in a plain grey cap and "
           "work vest takes a customer's order on the phone while writing on a clipboard at a desk, stacks of "
           "plain cardboard boxes around him, warm desk lamp light against a cool blue warehouse behind. "
           "Medium shot, slow push-in."),
    "d13": ("courier-clipboard-van", "dawn", True,
            "Inside the cargo area of a white delivery van in the early morning, a courier in a plain navy "
            "cap and work gloves checks parcels off on a clipboard, shelves of plain cardboard boxes around "
            "him. Low-angle shot from the van floor, the camera slowly rises, soft morning light through the "
            "open doors."),
    "d14": ("van-topdown-street", "dawn", False,
            "Top-down drone shot of a white unmarked delivery van turning into a quiet residential street "
            "with houses, trees and gardens at sunrise, long soft morning shadows, the camera slowly follows."),
    "e13": ("rocket-launch-pad", "day", False,
            "A large white rocket lifts off from its launch pad in bright daylight, huge white clouds of steam "
            "and smoke billowing sideways, brilliant engine flame, blue sky with a few clouds. Wide shot from "
            "a distance, the camera slowly tilts up following the rocket."),
    "e14": ("courier-portrait-van", "day", True,
            "A friendly courier in a plain navy jacket and beanie stands in front of a white unmarked delivery "
            "van holding two cardboard parcels and smiles warmly at the camera. Medium shot, slow push-in, "
            "crisp daylight on a city street, background softly out of focus."),

    # ---- variant D : dawn / early morning ----
    "d01": ("rocket-ascent-sunrise", "dawn", False,
            "A white rocket climbs out of the upper atmosphere into space at sunrise, the curved horizon "
            "of Earth below glowing with a thin band of orange and blue light, the sun flaring behind it, "
            "bright exhaust plume. The camera follows from below and behind as the rocket accelerates "
            "away into the dark sky."),
    "d02": ("dock-forklift-unloading", "dawn", True,
            "At a warehouse loading dock at dawn, a forklift operator wearing a white hard hat and hi-vis "
            "vest drives a forklift out of a white truck trailer carrying a wrapped pallet of boxes, "
            "another worker guides him with a hand signal. Wide shot, the camera slowly tracks sideways, "
            "morning mist and cool light."),
    "d03": ("sorting-scanning", "dawn", True,
            "In a large parcel sorting centre in the early morning, workers in hi-vis vests scan cardboard "
            "parcels with handheld scanners and place them onto diverging conveyor belts. The camera "
            "glides along the line at waist height, soft daylight from high windows mixing with cool "
            "blue hall light."),
    "d04": ("wrapping-furniture", "dawn", True,
            "Inside a bright apartment in the morning, two movers in plain navy uniforms wrap a wooden "
            "dining table and chairs in thick protective moving blankets and stretch film, working "
            "carefully and efficiently. Medium shot, the camera slowly orbits around them, soft window "
            "light."),
    "d05": ("air-cargo-loading", "dawn", True,
            "On an airport apron at dawn, ground crew in hi-vis vests and ear defenders push a large "
            "cargo container on a roller loader into the open side cargo door of a white unmarked cargo "
            "jet. Low-angle wide shot, the camera slowly pushes in, runway lights and soft sunrise glow."),
    "d06": ("port-crane-worker", "dawn", True,
            "At a container port at sunrise, a port worker in a white hard hat and hi-vis vest stands on "
            "the quay with a radio while a huge gantry crane lifts a plain shipping container onto a "
            "container ship behind him. Low-angle shot, the camera rises slowly, misty golden-blue light."),
    "d07": ("train-bridge-aerial", "dawn", False,
            "Aerial drone shot of a long freight train loaded with plain containers crossing a tall "
            "railway bridge over a misty river valley at sunrise, the drone flies alongside the train "
            "at speed."),
    "d08": ("truck-misty-hills", "dawn", False,
            "Aerial drone shot following a white unmarked semi-truck driving along a winding road through "
            "misty green hills at sunrise, low sun rays across the landscape, the camera chasing the truck "
            "from behind and above."),
    "d09": ("car-onto-carrier", "dawn", True,
            "At a vehicle logistics yard in the early morning, a worker in a hi-vis vest slowly drives a "
            "new silver car up the ramp onto the upper deck of a car transporter trailer while a colleague "
            "guides him with hand signals. Side tracking shot, cool morning light."),
    "d10": ("courier-loading-van", "dawn", True,
            "In the early morning outside a depot, a courier in a plain navy uniform loads the last "
            "cardboard parcels into a white unmarked delivery van and slides the side door shut with a "
            "confident motion. Medium shot, the camera dollies past the van, low warm sunlight."),
    "d11": ("movers-stairs-boxes", "dawn", True,
            "Two movers in plain navy uniforms carry stacked cardboard moving boxes up a bright modern "
            "staircase into a new apartment, steady and careful. The camera follows them up the stairs "
            "from behind, soft morning light from a window."),
    "d12": ("handover-to-sky", "dawn", True,
            "A courier in a plain navy uniform hands a cardboard parcel to a smiling young woman at the "
            "entrance of a modern apartment building in morning sunlight; then the camera cranes smoothly "
            "upward past the building facade into the clear blue-orange sunrise sky."),

    # ---- variant E : cool daylight ----
    "e01": ("orbit-sunrise-ignition", "day", False,
            "In Earth orbit, a white spacecraft upper stage glides past the camera as the sun rises over "
            "the curved blue horizon of Earth, a sharp sunburst appears and the engine ignites with a "
            "bright blue-white flame, pushing the craft forward. Deep black space, cinematic and "
            "majestic, the camera slowly turns to follow."),
    "e02": ("dispatcher-24-7", "day", True,
            "In a modern, minimal logistics control room, a dispatcher wearing a headset speaks calmly "
            "and points at large wall screens showing abstract glowing route maps without any text. "
            "Medium shot over the shoulder, the camera slowly pushes in, cool daylight and blue screen glow."),
    "e03": ("picker-high-racks", "day", True,
            "In a tall modern warehouse, a worker in a white hard hat and hi-vis vest takes a cardboard "
            "parcel from high pallet racking and walks down the aisle with it. Low wide shot, the camera "
            "tracks backward in front of him, rows of racks receding, cool daylight from skylights."),
    "e04": ("pallet-stretch-wrap", "day", True,
            "A warehouse worker in a hi-vis vest walks around a pallet of stacked boxes, wrapping it "
            "tightly in clear stretch film from a hand roll. The camera orbits in the opposite direction, "
            "film glinting in cool daylight."),
    "e05": ("truck-doors-thumbsup", "day", True,
            "At a loading dock in daylight, a worker in a hi-vis vest swings shut and locks the rear doors "
            "of a white unmarked truck trailer, then gives a thumbs-up toward the driver's cab. Medium "
            "shot from behind the truck, cool overcast light."),
    "e06": ("truck-highway-front", "day", False,
            "Low-angle front tracking shot of a white unmarked semi-truck driving fast along a modern "
            "highway under a bright overcast sky, the camera racing backward just ahead of the truck's "
            "grille, road markings rushing past."),
    "e07": ("intermodal-rail", "day", True,
            "At an intermodal rail terminal in daylight, a large reach-stacker lifts a plain shipping "
            "container and sets it onto a freight train wagon while a worker in a hi-vis vest and hard hat "
            "watches and signals. Wide shot, the camera slowly cranes upward."),
    "e08": ("port-topdown", "day", False,
            "Top-down drone shot moving slowly over a busy container port in daylight: neat grids of plain "
            "colourful containers, gantry cranes and a large container ship at the quay, graphic and "
            "geometric composition."),
    "e09": ("cargo-plane-landing", "day", False,
            "A large white unmarked cargo jet touches down on a runway under an overcast sky, a puff of "
            "tyre smoke at touchdown. Low-angle side tracking shot along the runway."),
    "e10": ("car-off-carrier", "day", True,
            "At a destination car dealership yard in daylight, a worker in a hi-vis vest carefully drives "
            "a new dark blue car down the ramp of a car transporter truck. The camera tracks alongside the "
            "car at ground level."),
    "e11": ("movers-armchair-ramp", "day", True,
            "Two movers in plain navy uniforms carry a blanket-wrapped armchair down the ramp of a white "
            "unmarked moving truck and toward the entrance of a modern family house. The camera follows "
            "them smoothly at shoulder height, cool daylight."),
    "e12": ("office-handover-sky", "day", True,
            "A courier in a plain navy uniform hands a cardboard parcel to a smiling man at the glass "
            "entrance of a modern office building; they shake hands. Then the camera tilts smoothly upward "
            "along the glass facade into the bright sky."),
}

lock = Lock()


def api_key():
    for line in (ROOT / ".env").read_text(encoding="utf-8").splitlines():
        if line.strip().startswith("OPENROUTER_APIKEY"):
            return line.split("=", 1)[1].strip().strip('"').strip("'")
    raise SystemExit("OPENROUTER_APIKEY missing in .env")


KEY = api_key()
H = {"Authorization": f"Bearer {KEY}", "Content-Type": "application/json"}


def safe_url(u):
    if not u or not u.startswith(API):
        raise RuntimeError(f"unexpected URL: {u}")
    return u


def build_prompt(sid):
    slug, light, people, desc = SHOTS[sid]
    return desc + BASE + LIGHT[light] + (PEOPLE if people else NO_PEOPLE)


def submit(model, prompt):
    body = {"model": model, "prompt": prompt, "duration": 4, "resolution": "720p",
            "aspect_ratio": "16:9", "generate_audio": False}
    r = requests.post(API, headers=H, json=body, timeout=120)
    if r.status_code == 400 and "audio" in r.text.lower():
        body.pop("generate_audio")
        r = requests.post(API, headers=H, json=body, timeout=120)
    if not r.ok:
        raise RuntimeError(f"submit {r.status_code}: {r.text[:500]}")
    return r.json()


def run(key, sid):
    model = MODELS[key]
    slug = SHOTS[sid][0]
    prompt = build_prompt(sid)
    t0 = time.time()
    job = submit(model, prompt)
    print(f"[{key} {sid}] submitted {job.get('id')}", flush=True)
    status = job
    poll = safe_url(job.get("polling_url") or f"{API}/{job['id']}")
    for _ in range(120):
        st = status.get("status")
        if st == "completed":
            break
        if st in ("failed", "cancelled", "expired"):
            raise RuntimeError(f"[{key} {sid}] {st}: {status.get('error')}")
        time.sleep(15)
        status = requests.get(poll, headers=H, timeout=60).json()
    else:
        raise RuntimeError(f"[{key} {sid}] timeout")
    url = safe_url((status.get("unsigned_urls") or [None])[0])
    vid = requests.get(url, headers={"Authorization": f"Bearer {KEY}"}, timeout=300)
    vid.raise_for_status()
    d = OUT / key
    d.mkdir(parents=True, exist_ok=True)
    f = d / f"{sid}_{slug}.mp4"
    f.write_bytes(vid.content)
    meta = {k: v for k, v in status.items() if k not in ("unsigned_urls", "urls")}
    rec = {"shot": sid, "slug": slug, "model": model, "file": f"{key}/{f.name}",
           "seconds_taken": round(time.time() - t0), "prompt": prompt,
           "cost": (status.get("usage") or {}).get("cost"), "job": meta}
    with lock:
        mf = OUT / "manifest.json"
        data = json.loads(mf.read_text(encoding="utf-8")) if mf.exists() else []
        # append-only: regenerations stay in the log so the total cost is complete
        data = data + [rec]
        mf.write_text(json.dumps(data, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"[{key} {sid}] done in {rec['seconds_taken']}s cost={rec['cost']} -> {f.name}", flush=True)
    return rec


if __name__ == "__main__":
    key, ids = sys.argv[1], sys.argv[2:] or list(SHOTS)
    with ThreadPoolExecutor(max_workers=8) as ex:
        futs = [ex.submit(run, key, i) for i in ids]
        for fu in futs:
            try:
                fu.result()
            except Exception as e:  # noqa: BLE001
                print("ERROR", e, flush=True)
