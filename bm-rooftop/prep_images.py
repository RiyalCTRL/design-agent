from PIL import Image, ImageEnhance, ImageFilter, ImageDraw
import os

SRC = "unz/word/media"
OUT = "img"
os.makedirs(OUT, exist_ok=True)

def cover(im, w, h):
    """center-crop to aspect then resize"""
    tr = w / h
    iw, ih = im.size
    ir = iw / ih
    if ir > tr:
        nw = int(ih * tr); x = (iw - nw) // 2
        im = im.crop((x, 0, x + nw, ih))
    else:
        nh = int(iw / tr); y = int((ih - nh) * 0.40)
        im = im.crop((0, y, iw, y + nh))
    return im.resize((w, h), Image.LANCZOS)

def grade(im, warmth=1.0, darken=1.0, contrast=1.08, sat=1.0):
    im = im.convert("RGB")
    if sat != 1.0:
        im = ImageEnhance.Color(im).enhance(sat)
    im = ImageEnhance.Contrast(im).enhance(contrast)
    if warmth != 1.0:
        r, g, b = im.split()
        r = r.point(lambda v: min(255, int(v * warmth)))
        b = b.point(lambda v: int(v * (2 - warmth) ** 0.55))
        im = Image.merge("RGB", (r, g, b))
    if darken != 1.0:
        im = ImageEnhance.Brightness(im).enhance(darken)
    return im

def scrim(im, side="bottom", strength=0.88, extent=0.62):
    """gradient darkening so text stays legible"""
    w, h = im.size
    mask = Image.new("L", (w, h), 0)
    d = ImageDraw.Draw(mask)
    if side in ("bottom", "top"):
        n = int(h * extent)
        for i in range(n):
            t = i / max(1, n - 1)
            v = int(255 * strength * (t ** 1.6))
            y = h - 1 - i if side == "bottom" else i
            d.line([(0, y), (w, y)], fill=v)
    else:
        n = int(w * extent)
        for i in range(n):
            t = i / max(1, n - 1)
            v = int(255 * strength * (t ** 1.6))
            x = i if side == "left" else w - 1 - i
            d.line([(x, 0), (x, h)], fill=v)
    mask = mask.filter(ImageFilter.GaussianBlur(w * 0.012))
    black = Image.new("RGB", (w, h), (6, 6, 8))
    return Image.composite(black, im, mask)

def veil(im, strength=0.45, rgb=(6, 6, 8)):
    return Image.blend(im, Image.new("RGB", im.size, rgb), strength)

W, H = 2400, 1350   # 16:9 @ high res

jobs = {
    # cover: rooftop sunset silhouettes (the format reference)
    "cover":      ("image5.jpg", dict(warmth=1.10, darken=0.80, contrast=1.12, sat=1.05)),
    "gathering":  ("image1.jpg", dict(warmth=1.12, darken=0.92, contrast=1.10, sat=1.02)),
    "session":    ("image9.jpg", dict(warmth=1.10, darken=0.95, contrast=1.14, sat=1.00)),
    "rooftopcity":("image3.jpg", dict(warmth=1.08, darken=0.88, contrast=1.10, sat=1.05)),
    "skyline":    ("image6.jpg", dict(warmth=1.06, darken=0.85, contrast=1.12, sat=0.95)),
    "night":      ("image8.jpg", dict(warmth=1.06, darken=0.82, contrast=1.16, sat=0.92)),
}

for name, (src, g) in jobs.items():
    im = Image.open(os.path.join(SRC, src))
    im = cover(im, W, H)
    im = grade(im, **g)
    im.save(f"{OUT}/{name}.jpg", quality=92)
    # scrimmed variants for text overlay
    scrim(im, "bottom", 0.90, 0.70).save(f"{OUT}/{name}_b.jpg", quality=92)
    scrim(im, "left",   0.92, 0.72).save(f"{OUT}/{name}_l.jpg", quality=92)
    veil(im, 0.58).save(f"{OUT}/{name}_v.jpg", quality=92)

# portrait-orientation crops for side panels
for name, src in [("gathering_p","image1.jpg"), ("session_p","image9.jpg"), ("sunset_p","image5.jpg")]:
    im = Image.open(os.path.join(SRC, src))
    im = cover(im, 1000, 1500)
    im = grade(im, warmth=1.10, darken=0.90, contrast=1.10)
    im.save(f"{OUT}/{name}.jpg", quality=92)

print("done:", sorted(os.listdir(OUT)))
