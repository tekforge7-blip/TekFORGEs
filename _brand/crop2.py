from PIL import Image
import os

SRC = r"C:\Users\FRANKLIN TECH\.pawwork\dsh\attachments\v1\objects\49\498c5478b9bcab90f35093aee0d11fcb39bca8d2ba481e709cd2607f7a70bc86"
OUT = r"C:\Users\FRANKLIN TECH\Desktop\Tek FORGE\_brand"
im = Image.open(SRC).convert("RGB")

regions = {
    "01_colors":   (1980, 2260, 2.6),
    "02_type":     (2380, 2870, 2.2),
    "03_logo":     (1180, 1900, 1.9),
    "04_programs": (3300, 3940, 2.0),
    "05_tone":     (2960, 3340, 2.2),
    "06_footer":   (4260, 4712, 2.0),
}
for name, (y0, y1, f) in regions.items():
    piece = im.crop((0, y0, im.width, min(y1, im.height)))
    piece = piece.resize((int(piece.width * f), int(piece.height * f)), Image.LANCZOS)
    path = os.path.join(OUT, name + ".png")
    piece.save(path, "PNG")
    print(f"{name}: {piece.width}x{piece.height}")

# Exact swatch fill colours: scan rows in the palette band for wide uniform runs
px = im.load()
print("\n=== palette band colour runs (y 2000-2240) ===")
seen = {}
for y in range(2000, 2245, 6):
    run_start = 0
    prev = px[0, y]
    for x in range(1, im.width):
        c = px[x, y]
        if c != prev:
            if x - run_start > 55 and y != 2000:
                seen.setdefault((prev, y), (run_start, x))
            run_start, prev = x, c
    if im.width - run_start > 55:
        seen.setdefault((prev, y), (run_start, im.width))

by_colour = {}
for (c, y), (x0, x1) in seen.items():
    by_colour.setdefault(c, []).append((y, x0, x1))
for c, hits in sorted(by_colour.items(), key=lambda kv: -len(kv[1]))[:10]:
    ys = [h[0] for h in hits]
    print(f"  #{c[0]:02X}{c[1]:02X}{c[2]:02X}  rows {min(ys)}-{max(ys)}  n={len(hits)}  x~{hits[0][1]}-{hits[0][2]}")
