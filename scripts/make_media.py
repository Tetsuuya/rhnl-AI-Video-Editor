"""Make the web copies of the finished videos for this portfolio.

Reads the final renders in Video-Maker/projects/*/out (never changes them) and writes into public/videos/:
  <slug>.mp4   720p H.264 + AAC, faststart (plays while it downloads)
  <slug>.jpg   poster frame
  showreel.mp4 muted 540x960 loop of short cuts, used in the hero

Run:  python scripts/make_media.py            (skips files that already exist)
      python scripts/make_media.py --force    (redo everything)
"""
import subprocess
import sys
from pathlib import Path

import imageio_ffmpeg

FF = imageio_ffmpeg.get_ffmpeg_exe()
SRC = Path(r"C:/Users/Ryzen/Documents/Video-Maker/projects")
OUT = Path(__file__).resolve().parent.parent / "public" / "videos"

# slug: (source file, poster time in seconds OR relative poster image path, landscape?)
VIDEOS = {
    "alexander-part-1": ("alexander-1/out/alexander-part-1.mp4", 90.7, False),
    "alexander-part-2": ("alexander-2/out/alexander-part-2.mp4", 5.4, False),
    "jesus-part-1": ("jesus-1/out/jesus-part-1-v2.mp4", 5.5, False),
    "jesus-part-2": ("jesus-2/out/jesus-part-2.mp4", 20.3, False),
    "the-odyssey": ("the-odyssey/out/the-odyssey-krish.mp4", 30.4, False),
    "project-hail-mary": ("project-hail-mary/out/project-hail-mary.mp4", 86.2, False),
    "leper-king": ("leper-king/out/leper-king.mp4", 88.6, False),
    "alice": ("Alice/out/alice-youtube.mp4", 2.0, False),
    "vital-signs": ("Vital-Sign/out/vital-signs.mp4", 1.6, False),
    "handover-process": ("handover-process/out/handover-process-v2.mp4", 138.7, True),
    "napoleon-part-1": ("napoleon-1/out/napoleon-part-1.mp4", 5.0, False),
    "napoleon-part-2": ("napoleon-2/out/napoleon-part-2.mp4", 25.0, False),
    "santa": ("santa/out/santa.mp4", "santa/out/santa-thumb.jpg", False),
    "pretend-poor": ("pretend-poor/out/pretend-poor.mp4", 3.0, False),
    "style-reel": ("style-picker/out/style-reel.mp4", 2.0, False),
    "rhenel-intro": ("rhenel-intro/out/rhenel-intro.mp4", 14.0, True),
}

# showreel cuts: (slug, start, length)
REEL = [
    ("jesus-part-1", 4.6, 2.2),
    ("leper-king", 0.8, 2.4),
    ("the-odyssey", 15.8, 2.2),
    ("santa", 1.0, 2.2),
    ("alice", 43.2, 2.4),
    ("alexander-part-1", 89.9, 2.2),
    ("napoleon-part-1", 4.5, 2.2),
    ("project-hail-mary", 85.4, 2.2),
    ("vital-signs", 0.8, 2.4),
    ("jesus-part-2", 19.5, 2.2),
]


def run(args):
    subprocess.run([FF, "-hide_banner", "-v", "error", "-y", *args], check=True)


def main():
    force = "--force" in sys.argv
    OUT.mkdir(parents=True, exist_ok=True)
    for slug, (rel, poster_t, wide) in VIDEOS.items():
        src = SRC / rel
        scale = "scale=1280:-2" if wide else "scale=720:-2"
        mp4, jpg = OUT / f"{slug}.mp4", OUT / f"{slug}.jpg"
        if force or not jpg.exists():
            if isinstance(poster_t, str):
                run(["-i", str(SRC / poster_t), "-vf", scale, "-q:v", "4", str(jpg)])
            else:
                run(["-ss", str(poster_t), "-i", str(src), "-frames:v", "1", "-vf", scale, "-q:v", "4", str(jpg)])
        if force or not mp4.exists():
            print("encoding", slug, flush=True)
            run(["-i", str(src), "-vf", scale, "-r", "30", "-c:v", "libx264", "-preset", "slow", "-crf", "25",
                 "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", str(mp4)])
        print(f"{slug}: {mp4.stat().st_size / 1e6:.1f} MB", flush=True)

    reel = OUT / "showreel.mp4"
    if force or not reel.exists():
        args, parts = [], []
        for i, (slug, start, length) in enumerate(REEL):
            args += ["-ss", str(start), "-t", str(length), "-i", str(SRC / VIDEOS[slug][0])]
            parts.append(f"[{i}:v]scale=540:960,setsar=1,fps=30[v{i}]")
        chain = "".join(f"[v{i}]" for i in range(len(REEL)))
        graph = ";".join(parts) + f";{chain}concat=n={len(REEL)}:v=1:a=0[out]"
        run([*args, "-filter_complex", graph, "-map", "[out]", "-an", "-c:v", "libx264", "-preset", "slow",
             "-crf", "27", "-pix_fmt", "yuv420p", "-movflags", "+faststart", str(reel)])
    print(f"showreel: {reel.stat().st_size / 1e6:.1f} MB")


if __name__ == "__main__":
    main()
