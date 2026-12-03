from PIL import Image
import sys, os

SRC = r"C:\Users\FRANKLIN TECH\.pawwork\dsh\attachments\v1\objects\49\498c5478b9bcab90f35093aee0d11fcb39bca8d2ba481e709cd2607f7a70bc86"
OUT = r"C:\Users\FRANKLIN TECH\Desktop\Tek FORGE\_brand"

os.makedirs(OUT, exist_ok=True)
im = Image.open(SRC).convert("RGB")
W, H = im.size
print(f"source size: {W} x {H}")

# The preview we were shown was 889x4712; scale factors map preview coords -> source
sx = W / 889.0
sy = H / 4712.0
print(f"scale: {sx:.3f} x {sy:.3f}")

def crop(name, x0, y0, x1, y1, factor=3):
    box = (int(x0 * sx), int(y0 * sy), int(x1 * sx), int(y1 * sy))
    piece = im.crop(box)
    if factor != 1:
        piece = piece.resize((piece.width * factor, piece.height * factor), Image.LANCZOS)
    path = os.path.join(OUT, name)
    piece.save(path, "PNG")
    print(f"{name}: box={box} -> {piece.width}x{piece.height}")

# Section 04 chromatic architecture (color palette swatches)
crop("colors.png", 8, 962, 881, 1095, 3)
# Section 05 typographic scale
crop("type.png", 8, 1100, 881, 1265, 3)
# Section 07 programs / telemetry
crop("programs.png", 8, 1700, 881, 1890, 3)
# Section 06 tone + coherence matrix
crop("tone.png", 8, 1395, 881, 1585, 3)
# Section 03 logo system + clearance
crop("logo.png", 8, 800, 881, 1000, 3)

# Sample dominant colour of each colour swatch by scanning a row through the swatch cards
print("\n--- pixel sampling across colour card row ---")
y = int(1055 * sy)
prev = None
runs = []
for x in range(0, W, 2):
    px = im.getpixel((x, y))
    if px != prev:
        runs.append((x, px))
        prev = px
# collapse: report only long uniform runs
merged = []
for i, (x, px) in enumerate(runs):
    end = runs[i + 1][0] if i + 1 < len(runs) else W
    if end - x > 40:
        merged.append((x, end, px))
for x0, x1, px in merged:
    print(f"  x {x0:4d}-{x1:4d}  rgb{px}  #{px[0]:02X}{px[1]:02X}{px[2]:02X}")
