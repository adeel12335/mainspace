"""Builds public/assets/og-share.png, the 1200x630 card every platform shows
when the site is shared.

Run from the project root:   python tools/og-share.py

It needs fonttools, Pillow and the project's node_modules (for sharp, which
rasterises the logo). Everything it draws comes from the site's own assets, so
changing the logo or the brand colours and running this again keeps the card in
step.

Why the font dance: the site ships woff2, which Pillow cannot read. fontTools
converts to ttf, and pins Source Serif's weight axis so Pillow gets a plain
static face instead of the variable default.
"""

import pathlib
import subprocess
import sys

from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = pathlib.Path(__file__).resolve().parent.parent
ASSETS = ROOT / "public" / "assets"
WORK = ROOT / ".ogbuild"

W, H = 1200, 630
MARGIN = 76
INK = (7, 24, 42)
BLUE = (11, 80, 229)
BRASS = (216, 171, 77)
MUTED = (157, 176, 198)

HEADLINE = "Wikipedia consulting that follows Wikipedia's rules"
DOMAIN = "mainspaceadvisory.com"


def build_fonts() -> tuple[pathlib.Path, pathlib.Path]:
    WORK.mkdir(exist_ok=True)
    serif_out, sans_out = WORK / "serif.ttf", WORK / "inter.ttf"

    face = TTFont(ASSETS / "SourceSerif4-Variable.woff2")
    axes = {a.axisTag: (a.minValue, a.defaultValue, a.maxValue) for a in face["fvar"].axes}
    location = {}
    if "wght" in axes:
        location["wght"] = 400
    if "opsz" in axes:
        location["opsz"] = min(32, axes["opsz"][2])
    static = instancer.instantiateVariableFont(face, location, inplace=False)
    static.flavor = None
    static.save(serif_out)

    sans = TTFont(ASSETS / "Inter-Regular.woff2")
    sans.flavor = None
    sans.save(sans_out)
    return serif_out, sans_out


def build_logo() -> pathlib.Path:
    out = WORK / "logo.png"
    script = (
        "const sharp=require('sharp');"
        f"sharp({str(ASSETS / 'logo-reverse.svg')!r}).resize({{width:460}})"
        f".png().toFile({str(out)!r}).then(()=>{{}});"
    )
    subprocess.run([
        "node", "-e", script.replace("\\", "/"),
    ], cwd=ROOT, check=True)
    return out


def wrap(draw: ImageDraw.ImageDraw, text: str, font: ImageFont.FreeTypeFont, width: int):
    """Wrap by measuring, so a longer headline cannot silently overflow."""
    lines, current = [], ""
    for word in text.split():
        candidate = f"{current} {word}".strip()
        if draw.textlength(candidate, font=font) <= width:
            current = candidate
        else:
            lines.append(current)
            current = word
    lines.append(current)
    return lines


def main() -> int:
    serif_path, sans_path = build_fonts()
    logo_path = build_logo()

    card = Image.new("RGB", (W, H), INK)

    # the blue wash the site's dark bands carry, thrown from the top right
    glow = Image.new("L", (W, H), 0)
    ImageDraw.Draw(glow).ellipse([W * 0.42, -H * 0.55, W * 1.35, H * 0.95], fill=150)
    glow = glow.filter(ImageFilter.GaussianBlur(150))
    card = Image.composite(Image.new("RGB", (W, H), BLUE), card, glow.point(lambda v: v // 3))

    draw = ImageDraw.Draw(card, "RGBA")
    for x in range(0, W, 96):
        draw.line([(x, 0), (x, H)], fill=(255, 255, 255, 10), width=1)

    logo = Image.open(logo_path).convert("RGBA")
    card.paste(logo, (MARGIN, MARGIN), logo)

    serif = ImageFont.truetype(str(serif_path), 66)
    sans = ImageFont.truetype(str(sans_path), 25)

    lines = wrap(draw, HEADLINE, serif, W - 2 * MARGIN)
    lead, rule_gap, domain_gap = 84, 34, 30
    block = len(lines) * lead + rule_gap + 3 + domain_gap + 26

    y = H - MARGIN - block  # so the space beneath the block matches the margin
    for line in lines:
        draw.text((MARGIN, y), line, font=serif, fill=(255, 255, 255))
        y += lead
    y += rule_gap
    draw.line([(MARGIN, y), (MARGIN + 96, y)], fill=BRASS, width=3)
    y += domain_gap
    draw.text((MARGIN, y), DOMAIN, font=sans, fill=MUTED)

    out = ASSETS / "og-share.png"
    card.save(out, optimize=True)
    print(f"wrote {out.relative_to(ROOT)} ({W}x{H}, {out.stat().st_size // 1024} KB)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
