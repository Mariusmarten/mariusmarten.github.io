"""Curate real assets from the memorbis paper results into the project page's
public/paper/ folder: pipeline stage frames, geo-reference/rollout comparison,
depth/uncertainty samples, a downsized rollout gif, coverage-analysis plots,
and a top-down point-cloud render.
"""
import struct
from pathlib import Path

import numpy as np
from PIL import Image

PAPER = Path("/e/project1/nxtaim-1/kaestingschaefer1/code/memorbis/paper")
SITE = Path("/e/project1/nxtaim-1/kaestingschaefer1/code/georbis_project_page")
OUT = SITE / "public" / "paper"
OUT.mkdir(parents=True, exist_ok=True)

SCENE = PAPER / "visualizations" / "pipeline_overview" / "2021.08.09.17.55.59_veh-28_00320_00544"

FRAME_W = 480


def save_resized(src: Path, dst: Path, width=FRAME_W, quality=82):
    img = Image.open(src).convert("RGB")
    w, h = img.size
    new_h = int(h * width / w)
    img = img.resize((width, new_h), Image.LANCZOS)
    dst.parent.mkdir(parents=True, exist_ok=True)
    img.save(dst, quality=quality)
    print("wrote", dst, img.size)


# ---- 1. Pipeline strip: rgb / rendered / rollout at a few timesteps ----
PIPE_OUT = OUT / "pipeline"
indices = [0, 25, 50, 75, 99]
for idx in indices:
    save_resized(SCENE / "rgb" / f"frame_{idx:05d}.png", PIPE_OUT / f"rgb_{idx:05d}.jpg")
    save_resized(SCENE / "rendered" / f"rendered_{idx:05d}.png", PIPE_OUT / f"rendered_{idx:05d}.jpg")
    save_resized(SCENE / "rollout" / f"rollout_{idx:05d}.png", PIPE_OUT / f"rollout_{idx:05d}.jpg")

# ---- 2. A couple of depth / uncertainty keyframes ----
depth_files = sorted((SCENE / "depth").glob("*.png"))
unc_files = sorted((SCENE / "uncertainty").glob("*.png"))
for i, f in enumerate(depth_files[:1] + depth_files[len(depth_files) // 2 : len(depth_files) // 2 + 1]):
    save_resized(f, PIPE_OUT / f"depth_{i}.jpg")
for i, f in enumerate(unc_files[:1] + unc_files[len(unc_files) // 2 : len(unc_files) // 2 + 1]):
    save_resized(f, PIPE_OUT / f"uncertainty_{i}.jpg")


# ---- 3. Downsized rollout comparison GIF (real qualitative result) ----
GIF_SRC = PAPER / "results" / "gifs" / "main" / "nuPlan_val_turns" / "rollout_seq0020.gif"
gif = Image.open(GIF_SRC)
n_frames = gif.n_frames
frames = []
target_w = 480
for i in range(0, n_frames, 3):  # every third frame to shrink size
    gif.seek(i)
    frame = gif.convert("RGB").convert("P", palette=Image.ADAPTIVE, colors=128)
    w, h = frame.size
    new_h = int(h * target_w / w)
    frame = frame.resize((target_w, new_h), Image.LANCZOS)
    frames.append(frame)
frames[0].save(
    OUT / "rollout_comparison_seq0020.gif",
    save_all=True,
    append_images=frames[1:],
    duration=140,
    loop=0,
    optimize=True,
)
print("wrote", OUT / "rollout_comparison_seq0020.gif", "frames:", len(frames))


# ---- 4. Coverage-analysis plots (baseline vs anchor-style ablation) ----
for variant in ["results_baseline_turns", "results_mvd0p02_turns"]:
    for plot in ["psnr_scatter.png", "coverage_pct_per_frame.png"]:
        src = PAPER / "results" / "coverage_analysis" / variant / plot
        if src.exists():
            dst = OUT / "coverage" / variant / plot
            dst.parent.mkdir(parents=True, exist_ok=True)
            Image.open(src).save(dst)
            print("copied", dst)


# ---- 5. Top-down point-cloud render from the raw SLAM reconstruction ----
PLY = SCENE / "pointcloud" / "chunk_0_filtered.ply"


def read_ply_xyzrgb(path: Path, stride: int = 40):
    with open(path, "rb") as f:
        header = b""
        while True:
            line = f.readline()
            header += line
            if line.strip() == b"end_header":
                break
        n_vertex = None
        for line in header.split(b"\n"):
            if line.startswith(b"element vertex"):
                n_vertex = int(line.split()[-1])
        dtype = np.dtype([
            ("x", "<f8"), ("y", "<f8"), ("z", "<f8"),
            ("r", "u1"), ("g", "u1"), ("b", "u1"),
        ])
        data = np.fromfile(f, dtype=dtype, count=n_vertex)
    return data[::stride]


try:
    import matplotlib
    matplotlib.use("Agg")
    import matplotlib.pyplot as plt

    pts = read_ply_xyzrgb(PLY, stride=25)
    colors = np.stack([pts["r"], pts["g"], pts["b"]], axis=1) / 255.0

    fig, ax = plt.subplots(figsize=(6, 6), facecolor="#1b1b1b")
    ax.set_facecolor("#1b1b1b")
    ax.scatter(pts["x"], pts["y"], c=colors, s=0.3, linewidths=0)
    ax.set_aspect("equal")
    ax.axis("off")
    fig.tight_layout(pad=0)
    fig.savefig(OUT / "pipeline" / "pointcloud_topdown.jpg", dpi=160, facecolor="#1b1b1b")
    plt.close(fig)
    print("wrote pointcloud_topdown.jpg with", len(pts), "points")
except Exception as e:
    print("pointcloud render skipped:", e)

print("Done curating real paper assets.")
