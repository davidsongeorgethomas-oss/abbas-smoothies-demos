"""Build the three layers behind the cinematic hero's scroll-driven jar fill (JarFillStage.tsx).

    python scripts/media/make-fill-layers.py sites/cinematic/public/media/cut

Input:  jar-abbas-mix.webp (the owner's studio photo of a full Abbas Mix, 717x1352)
Output: fill-lid.webp    the black lid only (it rests beside the jar, then lands at the end)
        fill-full.webp   the filled jar body without the lid (revealed bottom-up by a clip-path wave)
        fill-empty.webp  a clear, empty plastic jar made from the same photo: edges and ribs become
                         pale translucent plastic, and the printed black/white badge is kept, so the
                         empty and full layers line up exactly.

All three share the 717x1352 canvas. JarFillStage uses TOP=190/1352 and BOTTOM=1345/1352 as the fill
range and the measured layer boundaries (STOPS) so the chapter labels match the liquid level.
"""
import sys
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter

d = Path(sys.argv[1])
im = Image.open(d / "jar-abbas-mix.webp").convert("RGBA")
W, H = im.size
LID = 178  # first row below the lid
A = im.getchannel("A")
px = im.load()

# Lid and full body
lid = Image.new("RGBA", (W, H), (0, 0, 0, 0))
lid.paste(im.crop((0, 0, W, LID + 4)), (0, 0))
lid.save(d / "fill-lid.webp", "WEBP", quality=88)

body = Image.new("L", (W, H), 0)
ImageDraw.Draw(body).rectangle((0, LID, W, H), fill=255)
bm = ImageChops.multiply(A, body)
full = Image.new("RGBA", (W, H), (0, 0, 0, 0))
full.paste(im, (0, 0), bm)
full.save(d / "fill-full.webp", "WEBP", quality=88)

# Find the printed badge: dark pixels in the central band of the body
xs, ys = [], []
for y in range(400, H - 60, 2):
    for x in range(int(W * 0.25), int(W * 0.8), 2):
        R, G, B, a = px[x, y]
        if a > 200 and (R + G + B) / 3 < 60:
            xs.append(x)
            ys.append(y)
bx0, bx1, by0, by1 = min(xs), max(xs), min(ys), max(ys)

# Empty clear plastic: alpha from the silhouette edge and the ribs, badge print kept
edge = ImageChops.subtract(bm, bm.filter(ImageFilter.MinFilter(21))).filter(ImageFilter.GaussianBlur(3))
L = im.convert("L")
rib = ImageChops.subtract(L.filter(ImageFilter.GaussianBlur(7)), L).point(lambda v: min(255, v * 6))
out = Image.new("RGBA", (W, H), (0, 0, 0, 0))
o, e, r, m = out.load(), edge.load(), rib.load(), bm.load()
pad = 6
for y in range(LID, H):
    for x in range(W):
        if m[x, y] < 20:
            continue
        R, G, B, _ = px[x, y]
        if bx0 - pad <= x <= bx1 + pad and by0 - pad <= y <= by1 + pad:
            lum = (R + G + B) / 3
            if lum < 70:
                o[x, y] = (24, 20, 18, int(m[x, y] * 0.95))
                continue
            if lum > 185 and max(R, G, B) - min(R, G, B) < 60:
                o[x, y] = (250, 248, 244, int(m[x, y] * 0.95))
                continue
        a = 0.08 + 0.5 * (e[x, y] / 255) + 0.22 * (r[x, y] / 255)
        g = int(228 + 16 * (1 - e[x, y] / 255))
        o[x, y] = (g, g, min(255, g + 4), int(min(1, a) * m[x, y]))

# Soft vertical highlight, like real plastic
hl = Image.new("L", (W, H), 0)
ImageDraw.Draw(hl).rounded_rectangle((int(W * 0.15), LID + 40, int(W * 0.21), H - 90), radius=20, fill=110)
hl = ImageChops.multiply(hl.filter(ImageFilter.GaussianBlur(10)), bm)
white = Image.new("RGBA", (W, H), (255, 255, 255, 0))
white.putalpha(hl)
Image.alpha_composite(out, white).save(d / "fill-empty.webp", "WEBP", quality=88)
print("badge", (bx0, by0, bx1, by1), "-> fill-lid / fill-full / fill-empty written")
