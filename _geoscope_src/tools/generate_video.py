"""Generate a short looping placeholder hero video (drifting water/fish gradient)."""
import math
from pathlib import Path

import numpy as np
import imageio.v2 as imageio

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "src" / "assets" / "hero-video.mp4"

W, H, FPS, DURATION = 960, 540, 24, 6
N = FPS * DURATION

writer = imageio.get_writer(str(OUT), fps=FPS, codec="libx264", quality=6, macro_block_size=1)

yy, xx = np.mgrid[0:H, 0:W]
xx_n = xx / W
yy_n = yy / H

for f in range(N):
    t = f / FPS
    # deep water gradient base
    top = np.array([10, 35, 45])
    bottom = np.array([2, 12, 18])
    base = (top[None, None, :] * (1 - yy_n[..., None]) + bottom[None, None, :] * yy_n[..., None])

    # drifting caustic-like waves
    wave = (
        np.sin((xx_n * 10) + t * 1.3) * 0.5
        + np.sin((yy_n * 14) - t * 0.9) * 0.5
        + np.sin((xx_n + yy_n) * 8 + t * 0.6) * 0.3
    )
    wave = (wave - wave.min()) / (wave.max() - wave.min())
    light = np.array([40, 90, 100])
    frame = base + wave[..., None] * light[None, None, :] * 0.5

    # a few drifting "fish" as small moving ellipses of lighter color
    frame_img = frame.copy()
    rng = np.random.default_rng(42)
    for i in range(14):
        phase = i * 0.7
        fx = (0.1 + 0.8 * ((t * (0.05 + 0.01 * i) + phase) % 1.0)) * W
        fy = (H * (0.2 + 0.6 * ((i * 0.13) % 1.0))) + math.sin(t * 2 + i) * 8
        rad = 6 + (i % 4) * 2
        dist = (xx - fx) ** 2 / (rad * 2.2) ** 2 + (yy - fy) ** 2 / rad ** 2
        mask = dist < 1.0
        frame_img[mask] = frame_img[mask] * 0.3 + np.array([180, 190, 170]) * 0.7

    out = np.clip(frame_img, 0, 255).astype(np.uint8)
    writer.append_data(out)

writer.close()
print("wrote", OUT)
