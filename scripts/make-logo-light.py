"""Generate the light variant for dark backgrounds.
The H icon is on top (y < 430), the wordmark "Hertwave" is on the bottom.
Separate by Y: bottom pixels → white (keeps alpha for antialiasing), top icon stays as is.
"""
from PIL import Image

SRC = "public/logo.png"
DST = "public/logo-light.png"

WORDMARK_Y_START = 430  # y >= this = wordmark area

img = Image.open(SRC).convert("RGBA")
pixels = img.load()
w, h = img.size

converted = 0
for y in range(WORDMARK_Y_START, h):
    for x in range(w):
        r, g, b, a = pixels[x, y]
        if a == 0:
            continue
        pixels[x, y] = (255, 255, 255, a)
        converted += 1

img.save(DST, "PNG")
print(f"{DST}: {converted:,} wordmark pixels converted to white (y >= {WORDMARK_Y_START})")
