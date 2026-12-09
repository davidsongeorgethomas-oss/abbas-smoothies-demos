"""Cut the Abbas badge logo out of a poster image (used before the owner sent the real logo PNG).

    python scripts/media/cut-logo.py <logo_crop.png> <out_dir>

<logo_crop.png> is the badge area cropped from the crepe poster the owner posted on Instagram
(crop box (330, 40, 590, 265) of that image). Output:
  logo-badge.png  the full badge: dark fill inside the frame, white artwork on top, transparent outside
  logo-white.png  only the white artwork (for dark backgrounds)

How it works: the crop is upscaled 3x. The frame's outline is found from bright pixels and filled with
its convex hull (a plain flood fill leaked through the gaps beside the cup). The cup interior above the
frame is filled separately. White artwork alpha comes from brightness. Since 2026-12-08 the sites use
the owner's own logo (public/media/cut/logo.png) wherever possible; this cut-out is kept as a fallback.
"""
import sys
from collections import deque
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter

src = Image.open(sys.argv[1]).convert("RGB")
out = Path(sys.argv[2])
src = src.resize((src.width * 3, src.height * 3), Image.LANCZOS)
W, H = src.size
L = src.convert("L")
wa = L.point(lambda v: max(0, min(255, int((v - 70) * 255 / 110))))  # white-art alpha
bright = L.point(lambda v: 255 if v > 150 else 0)
px = bright.load()
pts = [(x, y) for y in range(0, H, 2) for x in range(0, W, 2) if px[x, y]]
side = [p for p in pts if abs(p[0] - W / 2) > 0.17 * W]
ytop = min(p[1] for p in side)
frame = [p for p in pts if p[1] >= ytop and abs(p[0] - W / 2) > 0.17 * W] + [p for p in pts if p[1] > H * 0.5]


def hull(P):
    P = sorted(set(P))
    cr = lambda o, a, b: (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
    lo, up = [], []
    for p in P:
        while len(lo) >= 2 and cr(lo[-2], lo[-1], p) <= 0:
            lo.pop()
        lo.append(p)
    for p in reversed(P):
        while len(up) >= 2 and cr(up[-2], up[-1], p) <= 0:
            up.pop()
        up.append(p)
    return lo[:-1] + up[:-1]


inside = Image.new("L", (W, H), 0)
ImageDraw.Draw(inside).polygon(hull(frame), fill=255)
inside = inside.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.8))

# Cup interior: dark pixels enclosed by the cup's white outline (flood from outside, cup zone only)
zone = Image.new("L", (W, H), 0)
ImageDraw.Draw(zone).rectangle((int(W * 0.38), 0, int(W * 0.62), ytop + 40), fill=255)
bg = Image.new("L", (W, H), 0)
b, z = bg.load(), zone.load()
q = deque([(int(W * 0.38), 0), (int(W * 0.62) - 1, 0)])
for x, y in q:
    b[x, y] = 255
while q:
    x, y = q.popleft()
    for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        nx, ny = x + dx, y + dy
        if 0 <= nx < W and 0 <= ny < H and z[nx, ny] and not b[nx, ny] and px[nx, ny] == 0:
            b[nx, ny] = 255
            q.append((nx, ny))
cup = ImageChops.subtract(zone, bg)

alpha = ImageChops.lighter(ImageChops.lighter(inside, wa), cup)
rgb = Image.composite(Image.new("RGB", (W, H), (255, 255, 255)), Image.new("RGB", (W, H), (22, 18, 14)), wa)
badge = rgb.copy()
badge.putalpha(alpha)
box = alpha.point(lambda a: 255 if a > 20 else 0).getbbox()
badge.crop(box).save(out / "logo-badge.png")

white = Image.new("RGBA", (W, H), (255, 255, 255, 0))
white.putalpha(ImageChops.multiply(wa, inside.point(lambda v: 255 if v > 0 else 0)))
white.crop(box).save(out / "logo-white.png")
print("logo-badge.png / logo-white.png", badge.crop(box).size)
