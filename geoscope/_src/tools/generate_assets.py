"""Generate dummy placeholder images + a short looping video for the Geptral
landing page mock. Run with the venv at tools/pyvenv (has pillow/numpy/imageio+ffmpeg).
"""
import math
import random
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "src" / "assets"
PUBLIC = ROOT / "public"
GEN = PUBLIC / "gen"
ASSETS.mkdir(parents=True, exist_ok=True)
GEN.mkdir(parents=True, exist_ok=True)

random.seed(7)

def font(size):
    try:
        return ImageFont.truetype(
            "/usr/share/fonts/dejavu/DejaVuSans-Bold.ttf", size
        )
    except Exception:
        try:
            return ImageFont.truetype(
                "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", size
            )
        except Exception:
            return ImageFont.load_default()


def lerp(a, b, t):
    return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))


def gradient(w, h, c1, c2, direction="v"):
    img = Image.new("RGB", (w, h))
    px = img.load()
    for y in range(h):
        for x in range(w):
            t = (y / h) if direction == "v" else (x / w)
            px[x, y] = lerp(c1, c2, t)
    return img


def add_label(img, text, size=None, color=(255, 255, 255), sub=None):
    draw = ImageDraw.Draw(img)
    w, h = img.size
    fsize = size or max(18, w // 12)
    f = font(fsize)
    bbox = draw.textbbox((0, 0), text, font=f)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    draw.text(((w - tw) / 2 - bbox[0], (h - th) / 2 - bbox[1]), text, font=f, fill=color)
    if sub:
        f2 = font(max(12, fsize // 3))
        bbox2 = draw.textbbox((0, 0), sub, font=f2)
        tw2, th2 = bbox2[2] - bbox2[0], bbox2[3] - bbox2[1]
        draw.text(((w - tw2) / 2 - bbox2[0], (h + th) / 2 + 10), sub, font=f2, fill=(255, 255, 255, 180))
    return img


NATURE_PALETTES = [
    ((20, 60, 40), (90, 160, 110)),   # forest green
    ((25, 45, 70), (70, 120, 170)),   # water blue
    ((60, 45, 25), (150, 110, 60)),   # earth brown
    ((35, 55, 35), (130, 150, 90)),   # moss
    ((30, 30, 30), (110, 90, 70)),    # stone grey-brown
    ((15, 50, 55), (60, 140, 140)),   # teal water
]


def placeholder(path, w, h, label, palette=None, direction="v"):
    c1, c2 = palette or random.choice(NATURE_PALETTES)
    img = gradient(w, h, c1, c2, direction)
    # subtle noise texture for organic feel
    noise = (np.random.rand(h, w, 1) * 18).astype(np.uint8)
    arr = np.array(img).astype(np.int16)
    arr = np.clip(arr + noise - 9, 0, 255).astype(np.uint8)
    img = Image.fromarray(arr)
    img = img.filter(ImageFilter.GaussianBlur(0.6))
    add_label(img, label, sub=f"{w}x{h} placeholder")
    img.save(path)
    print("wrote", path)


# ---- Named PNG assets used via @/assets/*.png.asset.json stubs ----
placeholder(ASSETS / "imageTower.png", 800, 1000, "TOWER", NATURE_PALETTES[2])
placeholder(ASSETS / "Flower.png", 800, 1000, "FLOWER", NATURE_PALETTES[3])
placeholder(ASSETS / "SolarPaner.png", 800, 1000, "SOLAR", NATURE_PALETTES[1])
placeholder(ASSETS / "Stone.png", 800, 1000, "STONE", NATURE_PALETTES[4])
placeholder(ASSETS / "Card.png", 680, 1200, "CARD", NATURE_PALETTES[1])
placeholder(ASSETS / "BGCard.png", 1200, 1400, "BG CARD", NATURE_PALETTES[4])
placeholder(ASSETS / "FirstCard.png", 1060, 1400, "FIRST CARD", NATURE_PALETTES[0])
placeholder(ASSETS / "Side-Image-Container.png", 984, 1400, "SIDE SHADOW", NATURE_PALETTES[2])

# Noise.png -> real tileable grain texture, used as an overlay (mix-blend-overlay)
noise_arr = (np.random.rand(256, 256) * 255).astype(np.uint8)
noise_img = Image.fromarray(noise_arr, mode="L").convert("RGB")
noise_img.save(ASSETS / "Noise.png")
noise_img.save(GEN / "Noise.png")
print("wrote noise.png x2")

# Side-Image-Container.png duplicate into public/gen for Section5 CDN-style path
placeholder(GEN / "Side-Image-Container.png", 984, 1400, "SIDE SHADOW", NATURE_PALETTES[2])

# ---- Numbered gallery images (public/gen/image-N.png), used by Section5 ----
SPECIAL = {9: "image9.png", 14: "image14.png", 19: "image19.png", 20: "image20.png"}
for n in range(1, 40):
    name = SPECIAL.get(n, f"image-{n}.png")
    palette = NATURE_PALETTES[n % len(NATURE_PALETTES)]
    placeholder(GEN / name, 320, 400, str(n), palette)


# ================= SVGs =================
def write_svg(path, content):
    path.write_text(content)
    print("wrote", path)


def svg_wrap(w, h, body):
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}">{body}</svg>'


# Small directional / UI icons (src/assets) --------------------------------
write_svg(
    ASSETS / "logo.svg",
    svg_wrap(
        36,
        36,
        '<circle cx="18" cy="18" r="17" fill="none" stroke="white" stroke-width="2"/>'
        '<path d="M18 6 L18 30 M6 18 L30 18" stroke="white" stroke-width="2"/>'
        '<circle cx="18" cy="18" r="6" fill="white"/>',
    ),
)
write_svg(
    ASSETS / "ArrowDown.svg",
    svg_wrap(12, 12, '<path d="M2 4 L6 8 L10 4" stroke="white" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'),
)
write_svg(
    ASSETS / "ArrowRight.svg",
    svg_wrap(12, 12, '<path d="M3 2 L9 6 L3 10" stroke="white" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'),
)
ARROW45 = svg_wrap(
    40,
    40,
    '<path d="M10 30 L30 10 M14 10 H30 V26" stroke="white" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
)
write_svg(ASSETS / "Arrow45.svg", ARROW45)
write_svg(PUBLIC / "Arrow45.svg", ARROW45)
write_svg(
    ASSETS / "Line.svg",
    svg_wrap(200, 2, '<rect width="200" height="2" fill="white" opacity="0.3"/>'),
)
write_svg(
    ASSETS / "LeftDot.svg",
    svg_wrap(10, 10, '<circle cx="5" cy="5" r="4" fill="white"/>'),
)
write_svg(
    ASSETS / "RightDot.svg",
    svg_wrap(10, 10, '<circle cx="5" cy="5" r="4" fill="white" opacity="0.4"/>'),
)

# Social + misc icons (public root, absolute paths) -------------------------
def letter_icon(letter, bg="#ffffff"):
    return svg_wrap(
        24,
        24,
        f'<rect width="24" height="24" rx="4" fill="{bg}"/>'
        f'<text x="12" y="17" font-family="Arial, sans-serif" font-size="13" font-weight="700" '
        f'fill="#1b1b1b" text-anchor="middle">{letter}</text>',
    )


write_svg(PUBLIC / "In.svg", letter_icon("in"))
write_svg(PUBLIC / "inst.svg", letter_icon("IG"))
write_svg(PUBLIC / "clutch.svg", letter_icon("C"))
write_svg(PUBLIC / "X.svg", letter_icon("X"))
write_svg(
    PUBLIC / "RedArrow.svg",
    svg_wrap(
        20,
        20,
        '<rect width="20" height="20" rx="3" fill="#DE7D4D"/>'
        '<path d="M6 14 L14 6 M9 6 H14 V11" stroke="white" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    ),
)

# Partner "logos" — simple wordmarks, grayscale-friendly ---------------------
def wordmark(text, w=120, h=28):
    return svg_wrap(
        w,
        h,
        f'<text x="{w/2}" y="{h*0.72}" font-family="Arial, sans-serif" font-size="{h*0.6:.0f}" '
        f'font-weight="700" fill="#cccccc" text-anchor="middle">{text}</text>',
    )


write_svg(PUBLIC / "intel.svg", wordmark("intel"))
write_svg(PUBLIC / "gofound.svg", wordmark("gofound"))
write_svg(PUBLIC / "oracle.svg", wordmark("ORACLE"))
write_svg(PUBLIC / "nutanix.svg", wordmark("nutanix"))
write_svg(PUBLIC / "Mstar-logo.svg", wordmark("Mstar", w=130, h=32))

print("All image/SVG placeholders generated.")
