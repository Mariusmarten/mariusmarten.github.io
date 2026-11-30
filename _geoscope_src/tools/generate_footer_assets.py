"""Generate footer wordmark/icon SVGs themed for the memorbis paper project page."""
from pathlib import Path

PUBLIC = Path("/e/project1/nxtaim-1/kaestingschaefer1/code/georbis_project_page/public")


def svg_wrap(w, h, body):
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}">{body}</svg>'


def write_svg(path, content):
    path.write_text(content)
    print("wrote", path)


def wordmark(text, w=120, h=28, size_ratio=0.55):
    return svg_wrap(
        w,
        h,
        f'<text x="{w/2}" y="{h*0.72}" font-family="Arial, sans-serif" font-size="{h*size_ratio:.0f}" '
        f'font-weight="700" fill="#cccccc" text-anchor="middle">{text}</text>',
    )


def letter_icon(letter, bg="#ffffff", fs=11):
    return svg_wrap(
        24,
        24,
        f'<rect width="24" height="24" rx="4" fill="{bg}"/>'
        f'<text x="12" y="16" font-family="Arial, sans-serif" font-size="{fs}" font-weight="700" '
        f'fill="#1b1b1b" text-anchor="middle">{letter}</text>',
    )


# Dataset / method wordmarks (footer top row)
write_svg(PUBLIC / "nuplan.svg", wordmark("nuPlan"))
write_svg(PUBLIC / "waymo.svg", wordmark("Waymo"))
write_svg(PUBLIC / "droidw.svg", wordmark("DROID-W", size_ratio=0.42))
write_svg(PUBLIC / "orbis.svg", wordmark("Orbis"))
write_svg(PUBLIC / "iclr.svg", wordmark("ICLR 2025", w=130, h=32, size_ratio=0.32))

# Paper link icons (footer social row)
write_svg(PUBLIC / "arxiv.svg", letter_icon("ar", fs=10))
write_svg(PUBLIC / "github.svg", letter_icon("GH"))
write_svg(PUBLIC / "scholar.svg", letter_icon("GS"))
write_svg(PUBLIC / "bibtex.svg", letter_icon("{}", fs=10))

print("Footer branding SVGs generated.")
