"""Generate an apple-touch-icon.png with the H icon enlarged inside the dark blue rounded square.
Steps:
1. Extract H icon from logo.png (left portion before wordmark).
2. Crop its tight bbox.
3. Scale it up to fill ~75% of a new 1024x1024 dark-blue rounded square canvas.
4. Save as public/apple-touch-icon.png.
"""
from PIL import Image, ImageDraw

SRC_LOGO = "public/logo.png"
DST = "public/apple-touch-icon.png"

CANVAS = 1024
BG_COLOR = (8, 23, 50, 255)  # azul escuro (match original apple-touch-icon)
RADIUS = 200  # cantos arredondados no estilo iOS (~20%)
ICON_SCALE = 0.78  # icon fills 78% of canvas
WORDMARK_Y_START = 430  # wordmark starts at this y (see logo.png structure)

# 1. Load logo, isolate H icon (crop to top region, above wordmark)
logo = Image.open(SRC_LOGO).convert("RGBA")
w_logo, h_logo = logo.size
icon_crop = logo.crop((0, 0, w_logo, WORDMARK_Y_START))

# 2. Tight bbox around non-transparent pixels
bbox = icon_crop.getbbox()
if bbox is None:
    raise RuntimeError("H icon has no visible pixels")
icon_tight = icon_crop.crop(bbox)
iw, ih = icon_tight.size
print(f"H icon cropped to {iw}x{ih}")

# 3. Scale to fit ICON_SCALE of the canvas
target = int(CANVAS * ICON_SCALE)
scale = target / max(iw, ih)
new_w = int(iw * scale)
new_h = int(ih * scale)
icon_scaled = icon_tight.resize((new_w, new_h), Image.LANCZOS)

# 4. Create the rounded-square dark-blue canvas
canvas = Image.new("RGBA", (CANVAS, CANVAS), (0, 0, 0, 0))
mask = Image.new("L", (CANVAS, CANVAS), 0)
ImageDraw.Draw(mask).rounded_rectangle((0, 0, CANVAS - 1, CANVAS - 1), RADIUS, fill=255)
bg = Image.new("RGBA", (CANVAS, CANVAS), BG_COLOR)
canvas.paste(bg, (0, 0), mask)

# 5. Paste H centered
offset_x = (CANVAS - new_w) // 2
offset_y = (CANVAS - new_h) // 2
canvas.paste(icon_scaled, (offset_x, offset_y), icon_scaled)

canvas.save(DST, "PNG")
print(f"{DST}: {CANVAS}x{CANVAS}, H covers {new_w}x{new_h} ({int(ICON_SCALE*100)}%)")
