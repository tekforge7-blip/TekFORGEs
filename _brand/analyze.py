from PIL import Image
from collections import Counter
import os

SRC = r"C:\Users\FRANKLIN TECH\.pawwork\dsh\attachments\v1\objects\49\498c5478b9bcab90f35093aee0d11fcb39bca8d2ba481e709cd2607f7a70bc86"
im = Image.open(SRC).convert("RGB")
W, H = im.size
px = im.load()

# ---- 1. dominant colours with bounding boxes ----
counts = Counter()
first = {}
for y in range(0, H, 2):
    for x in range(0, W, 2):
        c = px[x, y]
        counts[c] += 1
        if c not in first:
            first[c] = (x, y)

print("=== top 14 colours (sampled every 2px) ===")
for c, n in counts.most_common(14):
    # bounding box of this colour
    x0 = y0 = 10**9
    x1 = y1 = -1
    for y in range(0, H, 2):
        for x in range(0, W, 2):
            if px[x, y] == c:
                x0 = min(x0, x); y0 = min(y0, y); x1 = max(x1, x); y1 = max(y1, y)
    print(f"  #{c[0]:02X}{c[1]:02X}{c[2]:02X}  count={n:6d}  bbox=({x0},{y0})-({x1},{y1})")

# ---- 2. brightness profile: find dark/light section bands ----
print("\n=== horizontal bands (mean luminance, 40px rows) ===")
step = 40
bands = []
for y in range(0, H, step):
    tot = 0
    n = 0
    for x in range(0, W, 12):
        for yy in range(y, min(y + step, H), 8):
            r, g, b = px[x, yy]
            tot += (r * 299 + g * 587 + b * 114) // 1000
            n += 1
    mean = tot / max(n, 1)
    bands.append((y, mean))
prev_dark = None
for y, m in bands:
    dark = m < 90
    if prev_dark is None or dark != prev_dark:
        print(f"  y={y:5d}  mean={m:6.1f}  {'DARK' if dark else 'light'}")
        prev_dark = dark
