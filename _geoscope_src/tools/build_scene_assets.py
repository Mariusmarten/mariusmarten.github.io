"""Build public web assets for the multi-scene time-slice + point-cloud viewer.

For each scene listed in SCENES, this copies the pre-rendered depth/uncertainty
PNGs (already at 768px web width) from the memorbis pipeline_overview export,
downsamples the raw rgb/ frames into small JPEGs, downsamples the raw (double
precision, Open3D-exported) point cloud .ply into a small float32 binary .ply,
and finally writes a TypeScript manifest (src/data/scenes.ts) describing every
scene so the React components don't need any hardcoded per-scene constants.

Run with the project's own venv:
    tools/pyvenv/bin/python tools/build_scene_assets.py
"""
import re
import struct
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).parent.parent
SOURCE_ROOT = ROOT.parent / "memorbis/paper/visualizations/pipeline_overview"
PUBLIC_ROOT = ROOT / "public/paper/droidw"
MANIFEST_PATH = ROOT / "src/data/scenes.ts"

TARGET_RGB_WIDTH = 768
JPEG_QUALITY = 78
TARGET_POINT_COUNT = 150_000
RANDOM_SEED = 42
# Raw SLAM point clouds are in real-world (meter-scale, uncentered) coordinates.
# Re-center on the centroid and scale so the cloud fits a unit bounding sphere,
# matching the camera/OrbitControls distances tuned in PointCloudViewer.tsx.
TARGET_RADIUS = 1.0
RADIUS_PERCENTILE = 95

# (scene id / folder name, short display label)
SCENES = [
    ("2021.08.09.17.55.59_veh-28_00320_00544", "Scene 01"),
    ("2021.08.24.15.09.18_veh-45_00216_00862", "Scene 02"),
    ("2021.08.31.12.54.56_veh-40_00921_01014", "Scene 03"),
    ("2021.09.14.18.43.41_veh-45_00965_01195", "Scene 04"),
    ("2021.10.05.06.24.06_veh-50_01311_01409", "Scene 05"),
]

DEPTH_RE = re.compile(r"depth_kf(\d+)_(l\d+)\.png")


def build_rgb_web(src_dir: Path, depth_dir: Path, out_dir: Path) -> int:
    out_dir.mkdir(parents=True, exist_ok=True)
    depth_files = sorted(depth_dir.glob("depth_kf*.png"))
    kf_count = len(depth_files)
    rgb_files = sorted(src_dir.glob("frame_*.png"))
    rgb_count = len(rgb_files)

    for kf_idx in range(kf_count):
        rgb_idx = round(kf_idx * (rgb_count - 1) / (kf_count - 1))
        src = src_dir / f"frame_{rgb_idx:05d}.png"
        dst = out_dir / f"rgb_kf{kf_idx:05d}.jpg"
        img = Image.open(src).convert("RGB")
        w, h = img.size
        new_h = round(h * TARGET_RGB_WIDTH / w)
        img = img.resize((TARGET_RGB_WIDTH, new_h), Image.LANCZOS)
        img.save(dst, "JPEG", quality=JPEG_QUALITY)
    return kf_count


def extract_l_suffixes(depth_dir: Path) -> list[str]:
    entries = []
    for f in depth_dir.glob("depth_kf*.png"):
        m = DEPTH_RE.match(f.name)
        if not m:
            raise ValueError(f"Unexpected depth filename: {f.name}")
        entries.append((int(m.group(1)), m.group(2)))
    entries.sort(key=lambda e: e[0])
    return [suffix for _, suffix in entries]


SOURCE_PLY_DTYPE = np.dtype(
    [("x", "<f8"), ("y", "<f8"), ("z", "<f8"), ("r", "u1"), ("g", "u1"), ("b", "u1")]
)


def downsample_ply(src_path: Path, dst_path: Path) -> int:
    with open(src_path, "rb") as f:
        header_lines = []
        while True:
            line = f.readline()
            header_lines.append(line)
            if line.strip() == b"end_header":
                break
        header = b"".join(header_lines).decode("ascii", errors="ignore")
        vertex_count = int(re.search(r"element vertex (\d+)", header).group(1))
        data = np.fromfile(f, dtype=SOURCE_PLY_DTYPE, count=vertex_count)

    n_out = min(TARGET_POINT_COUNT, vertex_count)
    rng = np.random.default_rng(RANDOM_SEED)
    idx = rng.choice(vertex_count, size=n_out, replace=False)
    idx.sort()
    sample = data[idx]

    xyz = np.stack([sample["x"], sample["y"], sample["z"]], axis=1)
    centroid = xyz.mean(axis=0)
    centered = xyz - centroid
    dists = np.linalg.norm(centered, axis=1)
    radius = np.percentile(dists, RADIUS_PERCENTILE)
    scale = TARGET_RADIUS / radius if radius > 0 else 1.0
    normalized = (centered * scale).astype("<f4")

    out_dtype = np.dtype(
        [("x", "<f4"), ("y", "<f4"), ("z", "<f4"), ("r", "u1"), ("g", "u1"), ("b", "u1")]
    )
    out = np.empty(n_out, dtype=out_dtype)
    out["x"], out["y"], out["z"] = normalized[:, 0], normalized[:, 1], normalized[:, 2]
    out["r"], out["g"], out["b"] = sample["r"], sample["g"], sample["b"]

    header_out = (
        "ply\nformat binary_little_endian 1.0\n"
        f"element vertex {n_out}\n"
        "property float x\nproperty float y\nproperty float z\n"
        "property uchar red\nproperty uchar green\nproperty uchar blue\n"
        "end_header\n"
    ).encode("ascii")
    dst_path.parent.mkdir(parents=True, exist_ok=True)
    with open(dst_path, "wb") as f:
        f.write(header_out)
        out.tofile(f)
    return n_out


def main():
    manifest_entries = []
    for scene_id, label in SCENES:
        src_scene_dir = SOURCE_ROOT / scene_id
        out_scene_dir = PUBLIC_ROOT / scene_id
        print(f"\n=== {scene_id} ===")

        # depth / uncertainty: already web-resolution, copy as-is if not present.
        for sub in ("depth", "uncertainty"):
            out_sub = out_scene_dir / sub
            if out_sub.exists():
                print(f"  {sub}/ already present, skipping copy")
                continue
            out_sub.mkdir(parents=True, exist_ok=True)
            for f in (src_scene_dir / sub).glob("*.png"):
                (out_sub / f.name).write_bytes(f.read_bytes())
            print(f"  copied {sub}/ ({len(list(out_sub.glob('*.png')))} files)")

        rgb_web_dir = out_scene_dir / "rgb_web"
        if rgb_web_dir.exists() and any(rgb_web_dir.iterdir()):
            frame_count = len(list(rgb_web_dir.glob("*.jpg")))
            print(f"  rgb_web/ already present ({frame_count} files), skipping")
        else:
            frame_count = build_rgb_web(
                src_scene_dir / "rgb", src_scene_dir / "depth", rgb_web_dir
            )
            print(f"  wrote rgb_web/ ({frame_count} files)")

        l_suffixes = extract_l_suffixes(out_scene_dir / "depth")

        ply_out = out_scene_dir / "pointcloud_web.ply"
        if ply_out.exists():
            print(f"  pointcloud_web.ply already present, skipping")
        else:
            ply_src = next((src_scene_dir / "pointcloud").glob("*_filtered.ply"))
            n_out = downsample_ply(ply_src, ply_out)
            print(f"  wrote pointcloud_web.ply ({n_out} points, from {ply_src.name})")

        manifest_entries.append(
            {
                "id": scene_id,
                "label": label,
                "frameCount": frame_count,
                "lSuffixes": l_suffixes,
                "plyPath": f"paper/droidw/{scene_id}/pointcloud_web.ply",
                "dir": f"paper/droidw/{scene_id}",
            }
        )

    lines = [
        "// AUTO-GENERATED by tools/build_scene_assets.py — do not edit by hand.",
        "export interface Scene {",
        "  id: string;",
        "  label: string;",
        "  dir: string;",
        "  frameCount: number;",
        "  lSuffixes: string[];",
        "  plyPath: string;",
        "}",
        "",
        "export const SCENES: Scene[] = [",
    ]
    for e in manifest_entries:
        lines.append("  {")
        lines.append(f'    id: "{e["id"]}",')
        lines.append(f'    label: "{e["label"]}",')
        lines.append(f'    dir: "{e["dir"]}",')
        lines.append(f'    frameCount: {e["frameCount"]},')
        lines.append(f'    lSuffixes: {e["lSuffixes"]!r},'.replace("'", '"'))
        lines.append(f'    plyPath: "{e["plyPath"]}",')
        lines.append("  },")
    lines.append("];")

    MANIFEST_PATH.parent.mkdir(parents=True, exist_ok=True)
    MANIFEST_PATH.write_text("\n".join(lines) + "\n")
    print(f"\nWrote manifest: {MANIFEST_PATH}")


if __name__ == "__main__":
    main()
