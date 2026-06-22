"""Aggressive background removal for JPEG-artifact-heavy PNGs.
Pixels with low chroma (grayscale) AND high luminance become transparent.
Colored pixels (the H icon) are preserved regardless of luminance.
"""
from PIL import Image

PUBLIC = "public"
FILES = ["logo.png"]

LUM_MAX = 180       # pixels com lum >= 180 e cinza viram transparentes
CHROMA_MAX = 35     # pixels com chroma > 35 são "coloridos" → preservar

def clean(path):
    img = Image.open(path).convert("RGBA")
    pixels = img.load()
    w, h = img.size
    removed = 0
    for y in range(h):
        for x in range(w):
            r, g, b, a = pixels[x, y]
            if a == 0:
                continue
            chroma = max(r, g, b) - min(r, g, b)
            lum = (r + g + b) // 3
            if chroma <= CHROMA_MAX and lum >= LUM_MAX:
                pixels[x, y] = (r, g, b, 0)
                removed += 1
    img.save(path, "PNG")
    print(f"{path}: {removed:,} grayscale background pixels removed")

for f in FILES:
    clean(f"{PUBLIC}/{f}")
