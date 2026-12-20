"""Cut the generated 4 s clips into looping hero background variants.

Usage:
    python HeroVideo/build_variants.py            # build all variants
    python HeroVideo/build_variants.py D_ranni-smena

Each variant is a list of (clip, start, end) segments + a transition length T:
  T == 0  -> hard cuts (round 1: A, B, C)
  T  > 0  -> cross-dissolves of T seconds like the approved inspiration video
             (Inspirace/landingPage_HeroSection_VideoInspiration.mp4), and the loop
             point also dissolves from the last shot back into the first one, so the
             infinite loop has no visible seam.
Output in HeroVideo/final/: hero_<name>.mp4 (H.264), .webm (VP9), _poster.jpg; 1280x720,
24 fps, no audio.
"""
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
CLIPS = HERE / "clips"
OUT = HERE / "final"


def clip(cid):
    model = "seedance" if cid.startswith("S") else "muse"
    sid = cid[1:] if cid.startswith("S") else cid
    hits = sorted((CLIPS / model).glob(f"{sid}_*.mp4"))
    if not hits:
        raise SystemExit(f"missing clip {cid}")
    return hits[0]


# name: (transition seconds, [(clip, start, end), ...]); "S" prefix = Seedance clip
VARIANTS = {
    # ---- round 1: hard cuts, transport only ----
    "A_vesmir-ke-dverim": (0, [
        ("01", 0.0, 2.0), ("02", 1.0, 2.5), ("03", 2.0, 3.5), ("04", 0.0, 1.5),
        ("05", 0.0, 1.5), ("06", 0.0, 1.5), ("07", 0.75, 2.75)]),
    "B_rychly-sled": (0, [
        ("01", 2.0, 4.0), ("05", 2.5, 4.0), ("04", 2.5, 4.0), ("06", 2.5, 4.0),
        ("03", 2.5, 4.0), ("02", 2.5, 4.0), ("07", 0.75, 2.75)]),
    "C_premium-mix": (0, [
        ("S01", 0.0, 2.0), ("02", 1.25, 2.75), ("03", 2.25, 3.75), ("04", 1.0, 2.5),
        ("S05", 1.0, 2.5), ("06", 1.0, 2.5), ("07", 0.75, 2.75)]),

    # ---- round 2: people in the whole process, dissolves (inspiration video) ----
    # C2: variant C extended - night, order -> warehouse -> packing -> loading ->
    #     air/sea/rail/road/vehicles -> moving -> handover -> van to the stars
    "C2_noc-s-lidmi": (0.5, [
        ("S01", 0.0, 2.3), ("13", 1.0, 3.0), ("14", 0.5, 2.5), ("08", 1.0, 3.2),
        ("09", 2.0, 4.0), ("10", 0.5, 2.7), ("02", 1.25, 3.0), ("03", 2.2, 4.0),
        ("04", 1.0, 2.9), ("S05", 1.0, 2.9), ("06", 1.0, 2.9), ("11", 1.5, 3.7),
        ("12", 0.8, 3.0), ("07", 0.75, 2.9)]),
    # D: dawn / early morning - all new shots
    "D_ranni-smena": (0.5, [
        ("Sd01", 1.8, 4.0), ("d02", 1.0, 3.2), ("d03", 1.5, 3.5), ("d04", 1.0, 3.0),
        ("d13", 1.5, 3.5), ("d05", 0.5, 2.5), ("d06", 1.0, 3.0), ("d07", 0.5, 2.5),
        ("d08", 1.5, 3.5), ("d09", 1.0, 3.0), ("d10", 0.3, 2.5), ("d14", 1.0, 3.0),
        ("d11", 0.5, 2.5), ("d12", 0.5, 4.0)]),
    # E: cool daylight - all new shots, closest to the approved inspiration
    "E_denni-provoz": (0.5, [
        ("e13", 0.3, 2.5), ("Se01", 1.8, 4.0), ("e02", 0.5, 2.7), ("e03", 1.5, 3.7),
        ("e04", 0.5, 2.5), ("e05", 1.8, 4.0), ("e06", 1.5, 3.5), ("e07", 0.5, 2.5),
        ("e08", 1.0, 3.0), ("e09", 0.5, 2.5), ("e10", 1.0, 3.0), ("e11", 1.0, 3.2),
        ("e14", 1.0, 3.2), ("e12", 0.3, 4.0)]),
}


def run(cmd):
    subprocess.run(cmd, check=True)


def build(name, T, shots):
    OUT.mkdir(exist_ok=True)
    segs = list(shots)
    if T > 0:
        # seamless loop: start slightly into shot 1 and dissolve the last shot into
        # the skipped head of shot 1, so last frame == frame before first frame
        c0, a0, b0 = segs[0]
        segs = [(c0, a0 + T, b0)] + segs[1:] + [(c0, a0, a0 + T)]
    inputs, parts = [], []
    for i, (cid, a, b) in enumerate(segs):
        inputs += ["-i", str(clip(cid))]
        parts.append(
            f"[{i}:v]trim=start={a}:end={b},setpts=PTS-STARTPTS,"
            f"scale=1280:720:flags=lanczos,fps=24,format=yuv420p,setsar=1,settb=AVTB[v{i}]"
        )
    n = len(segs)
    if T > 0:
        chain, prev, acc = [], "v0", 0.0
        for i in range(1, n):
            acc += segs[i - 1][2] - segs[i - 1][1]
            offset = acc - i * T
            lab = "out" if i == n - 1 else f"x{i}"
            chain.append(f"[{prev}][v{i}]xfade=transition=fade:duration={T}:offset={offset:.3f}[{lab}]")
            prev = lab
        fc = ";".join(parts + chain)
        dur = sum(b - a for _, a, b in segs) - (n - 1) * T
    else:
        fc = ";".join(parts) + ";" + "".join(f"[v{i}]" for i in range(n)) \
            + f"concat=n={n}:v=1:a=0[out]"
        dur = sum(b - a for _, a, b in segs)
    mp4 = OUT / f"hero_{name}.mp4"
    run(["ffmpeg", "-v", "error", "-y", *inputs, "-filter_complex", fc, "-map", "[out]",
         "-an", "-c:v", "libx264", "-preset", "slow", "-crf", "24", "-profile:v", "high",
         "-pix_fmt", "yuv420p", "-movflags", "+faststart", str(mp4)])
    run(["ffmpeg", "-v", "error", "-y", "-i", str(mp4), "-an", "-c:v", "libvpx-vp9",
         "-b:v", "0", "-crf", "36", "-row-mt", "1", "-deadline", "good", "-cpu-used", "2",
         str(OUT / f"hero_{name}.webm")])
    run(["ffmpeg", "-v", "error", "-y", "-i", str(mp4), "-frames:v", "1", "-q:v", "3",
         str(OUT / f"hero_{name}_poster.jpg")])
    print(f"{name}: {len(shots)} shots, {dur:.2f}s, mp4 {mp4.stat().st_size/1e6:.2f} MB, "
          f"webm {(OUT / f'hero_{name}.webm').stat().st_size/1e6:.2f} MB")


if __name__ == "__main__":
    names = sys.argv[1:] or list(VARIANTS)
    for nm in names:
        build(nm, *VARIANTS[nm])
