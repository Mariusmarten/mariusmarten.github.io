"""Downsample the real memorbis SLAM point cloud into a small, web-friendly
binary PLY (float32 xyz + uchar rgb) for an interactive three.js viewer,
centered and normalized so a single fixed camera/orbit setup works.
"""
import struct
from pathlib import Path

import numpy as np

PAPER = Path("/e/project1/nxtaim-1/kaestingschaefer1/code/memorbis/paper")
SITE = Path("/e/project1/nxtaim-1/kaestingschaefer1/code/georbis_project_page")
OUT = SITE / "public" / "paper"
OUT.mkdir(parents=True, exist_ok=True)

SCENE = PAPER / "visualizations" / "pipeline_overview" / "2021.08.09.17.55.59_veh-28_00320_00544"
PLY = SCENE / "pointcloud" / "chunk_0_filtered.ply"

TARGET_POINTS = 150_000


def read_ply_xyzrgb(path: Path):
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
    return data


pts = read_ply_xyzrgb(PLY)
print("read", len(pts), "points from", PLY)

# Random subsample down to TARGET_POINTS
rng = np.random.default_rng(0)
if len(pts) > TARGET_POINTS:
    idx = rng.choice(len(pts), size=TARGET_POINTS, replace=False)
    pts = pts[idx]

xyz = np.stack([pts["x"], pts["y"], pts["z"]], axis=1).astype(np.float64)
rgb = np.stack([pts["r"], pts["g"], pts["b"]], axis=1).astype(np.uint8)

# Clip extreme outliers (e.g. stray sky/reflection points) using percentiles
lo = np.percentile(xyz, 0.5, axis=0)
hi = np.percentile(xyz, 99.5, axis=0)
mask = np.all((xyz >= lo) & (xyz <= hi), axis=1)
xyz = xyz[mask]
rgb = rgb[mask]

# Center at the median and normalize so the cloud spans roughly [-1, 1]
center = np.median(xyz, axis=0)
xyz = xyz - center
extent = np.percentile(np.abs(xyz), 99.5)
xyz = (xyz / extent).astype(np.float32)

print("normalized", len(xyz), "points, extent was", extent)

out_path = OUT / "pointcloud_web.ply"
n = len(xyz)
header = (
    "ply\n"
    "format binary_little_endian 1.0\n"
    f"element vertex {n}\n"
    "property float x\n"
    "property float y\n"
    "property float z\n"
    "property uchar red\n"
    "property uchar green\n"
    "property uchar blue\n"
    "end_header\n"
).encode("ascii")

with open(out_path, "wb") as f:
    f.write(header)
    buf = bytearray()
    for i in range(n):
        buf += struct.pack("<fffBBB", xyz[i, 0], xyz[i, 1], xyz[i, 2], rgb[i, 0], rgb[i, 1], rgb[i, 2])
    f.write(buf)

print("wrote", out_path, out_path.stat().st_size / 1e6, "MB")
