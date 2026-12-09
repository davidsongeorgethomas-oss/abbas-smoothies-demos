"""Turn the owner's studio cut-outs into web-sized WebP files in public/media/cut.

    python scripts/media/prep-cutouts.py "<folder with the owner's PNGs>" sites/cinematic/public/media/cut

Each PNG is trimmed to its visible pixels, scaled down to a maximum width, and saved as WebP.
The same files were then copied to sites/bw-retro and sites/classic-3d.
The logo PNG becomes logo.png and the owner's pattern background becomes pattern.webp (B&W hero).
"""
import sys
from pathlib import Path

from PIL import Image

src, out = Path(sys.argv[1]), Path(sys.argv[2])
out.mkdir(parents=True, exist_ok=True)

JOBS = [
    ("Abas Mix.png", "jar-abbas-mix", 820),
    ("Biscoff.png", "jar-biscoff", 820),
    ("Bistachio.png", "jar-bistachio", 820),
    ("Strawberry Vanilla.png", "jar-strawberry-vanilla", 820),
    ("Smoothies-DragonfruitPineappleTornado.png", "jar-tornado", 820),
    ("Karak 2.png", "karak", 820),
    ("Crepe-LargeMix-Strawberries.png", "crepe-large-mix", 1000),
    ("Crepe-NutellaWhiteChocolate.png", "crepe-nutella", 1000),
]


def trim(im: Image.Image) -> Image.Image:
    return im.crop(im.getchannel("A").point(lambda a: 255 if a > 8 else 0).getbbox())


for name, slug, width in JOBS:
    im = trim(Image.open(src / name).convert("RGBA"))
    if im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    im.save(out / f"{slug}.webp", "WEBP", quality=86, method=6)
    print(slug, im.size)

logo = trim(Image.open(src / "AbbasLogo.png").convert("RGBA"))
logo.thumbnail((900, 900), Image.LANCZOS)
logo.save(out / "logo.png", optimize=True)

bg = Image.open(src / "LocalyserFeedback-Background.png").convert("RGBA")
bg.thumbnail((1800, 1800), Image.LANCZOS)
flat = Image.new("RGB", bg.size, (255, 255, 255))
flat.paste(bg, (0, 0), bg)
flat.save(out / "pattern.webp", "WEBP", quality=80)
print("logo", logo.size, "pattern", bg.size)
