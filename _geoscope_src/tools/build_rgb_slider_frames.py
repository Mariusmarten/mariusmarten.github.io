"""Downsample RGB frames matching the depth/uncertainty keyframe indices for the
web time-slider viewer, since raw rgb/ frames are full-res 1920x1080 PNGs (~1.2MB
each x 100 = way too heavy to ship). Produces small JPEGs at the depth/unc width.
"""
import re
from pathlib import Path
from PIL import Image

SCENE_DIR = Path(__file__).parent.parent / "public/paper/droidw/2021.08.09.17.55.59_veh-28_00320_00544"
RGB_DIR = SCENE_DIR / "rgb"
DEPTH_DIR = SCENE_DIR / "depth"
OUT_DIR = SCENE_DIR / "rgb_web"
OUT_DIR.mkdir(exist_ok=True)

TARGET_WIDTH = 768
JPEG_QUALITY = 78

depth_files = sorted(DEPTH_DIR.glob("depth_kf*.png"))
kf_count = len(depth_files)
rgb_files = sorted(RGB_DIR.glob("frame_*.png"))
rgb_count = len(rgb_files)

print(f"{kf_count} keyframes (depth/uncertainty), {rgb_count} rgb frames available")

for kf_idx in range(kf_count):
    # Proportionally map keyframe index -> rgb frame index across the full clip.
    rgb_idx = round(kf_idx * (rgb_count - 1) / (kf_count - 1))
    src = RGB_DIR / f"frame_{rgb_idx:05d}.png"
    dst = OUT_DIR / f"rgb_kf{kf_idx:05d}.jpg"

    img = Image.open(src).convert("RGB")
    w, h = img.size
    new_h = round(h * TARGET_WIDTH / w)
    img = img.resize((TARGET_WIDTH, new_h), Image.LANCZOS)
    img.save(dst, "JPEG", quality=JPEG_QUALITY)

print(f"Wrote {kf_count} compressed rgb frames to {OUT_DIR}")
