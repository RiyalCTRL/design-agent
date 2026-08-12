"""
BM Energy Drink — brand lockup reconstruction.

NOT an official asset. Rebuilt from the pack shot supplied by the client because
no BM file exists in Drive, Gmail, the brief, or anywhere reachable from this
environment. Geometry is a deliberate heraldic simplification of the roaring
lion on the 250ml can — it is meant to read as a designed mark, not as a traced
copy. Replace `bm-lockup.png` / `bm-can.png` with the real files when they land.

Pack reference: black can, red "BM", white "ENERGY DRINK", "KING OF POWER".
"""
import math
from PIL import Image, ImageDraw, ImageFont

S = 4                                    # supersample factor
RED, DEEP, WHITE, INK = (214, 26, 33), (150, 12, 18), (255, 255, 255), (10, 10, 12)
SANS = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
SERIF = "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"


def poly(d, pts, fill):
    d.polygon([(x * S, y * S) for x, y in pts], fill=fill)


def lion(size=900):
    """Front-facing heraldic lion head — face dominant, mane a tight collar."""
    img = Image.new("RGBA", (size * S, size * S), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    cx, cy = size / 2, size / 2 * 1.03

    # ── mane: 16 chunky wedges, alternating reach ────────────────────────────
    n = 16
    for i in range(n):
        a0 = (i / n) * 2 * math.pi - math.pi / 2
        a1 = ((i + 1) / n) * 2 * math.pi - math.pi / 2
        am = (a0 + a1) / 2
        long_ray = i % 2 == 0
        r_out = size * (0.480 if long_ray else 0.430)
        r_in = size * 0.315
        poly(d, [
            (cx + r_in * math.cos(a0), cy + r_in * math.sin(a0)),
            (cx + r_out * math.cos(am) * 0.99, cy + r_out * math.sin(am) * 0.99),
            (cx + r_in * math.cos(a1), cy + r_in * math.sin(a1)),
        ], WHITE if long_ray else (232, 234, 238))

    # red accents on the lower mane only
    for i in range(n):
        a0 = (i / n) * 2 * math.pi - math.pi / 2
        a1 = ((i + 1) / n) * 2 * math.pi - math.pi / 2
        am = (a0 + a1) / 2
        if math.sin(am) < 0.30 or i % 2:
            continue
        r_out, r_in = size * 0.452, size * 0.330
        poly(d, [
            (cx + r_in * math.cos(a0), cy + r_in * math.sin(a0)),
            (cx + r_out * math.cos(am), cy + r_out * math.sin(am)),
            (cx + r_in * math.cos(a1), cy + r_in * math.sin(a1)),
        ], RED)

    # ── head mass — large, squared jaw ───────────────────────────────────────
    hw, ht = size * 0.300, size * 0.315
    poly(d, [
        (cx - hw * 1.00, cy - ht * 0.62), (cx - hw * 0.78, cy - ht * 0.98),
        (cx - hw * 0.26, cy - ht * 0.80), (cx + hw * 0.26, cy - ht * 0.80),
        (cx + hw * 0.78, cy - ht * 0.98), (cx + hw * 1.00, cy - ht * 0.62),
        (cx + hw * 0.94, cy + ht * 0.22), (cx + hw * 0.58, cy + ht * 0.82),
        (cx, cy + ht * 1.00), (cx - hw * 0.58, cy + ht * 0.82),
        (cx - hw * 0.94, cy + ht * 0.22),
    ], WHITE)

    # ── ears ─────────────────────────────────────────────────────────────────
    for sgn in (-1, 1):
        poly(d, [
            (cx + sgn * hw * 0.66, cy - ht * 0.90),
            (cx + sgn * hw * 0.98, cy - ht * 1.26),
            (cx + sgn * hw * 0.99, cy - ht * 0.68),
        ], WHITE)
        poly(d, [
            (cx + sgn * hw * 0.74, cy - ht * 0.88),
            (cx + sgn * hw * 0.91, cy - ht * 1.10),
            (cx + sgn * hw * 0.92, cy - ht * 0.76),
        ], RED)

    # ── brow bar + angled eyes ───────────────────────────────────────────────
    for sgn in (-1, 1):
        poly(d, [
            (cx + sgn * hw * 0.16, cy - ht * 0.40),
            (cx + sgn * hw * 0.76, cy - ht * 0.50),
            (cx + sgn * hw * 0.70, cy - ht * 0.14),
            (cx + sgn * hw * 0.20, cy - ht * 0.10),
        ], INK)
        poly(d, [
            (cx + sgn * hw * 0.26, cy - ht * 0.34),
            (cx + sgn * hw * 0.66, cy - ht * 0.42),
            (cx + sgn * hw * 0.61, cy - ht * 0.20),
        ], RED)

    # ── nose ─────────────────────────────────────────────────────────────────
    poly(d, [
        (cx - hw * 0.22, cy + ht * 0.02), (cx + hw * 0.22, cy + ht * 0.02),
        (cx, cy + ht * 0.26),
    ], INK)

    # ── open roar + fangs ────────────────────────────────────────────────────
    poly(d, [
        (cx - hw * 0.38, cy + ht * 0.34), (cx + hw * 0.38, cy + ht * 0.34),
        (cx + hw * 0.26, cy + ht * 0.80), (cx, cy + ht * 0.90),
        (cx - hw * 0.26, cy + ht * 0.80),
    ], INK)
    for sgn in (-1, 1):
        poly(d, [
            (cx + sgn * hw * 0.30, cy + ht * 0.36),
            (cx + sgn * hw * 0.16, cy + ht * 0.36),
            (cx + sgn * hw * 0.23, cy + ht * 0.62),
        ], WHITE)

    return img.resize((size, size), Image.LANCZOS)


def font(_name, px):
    return ImageFont.truetype(SANS, px)


def tracked(d, text, cy_top, canvas_w, target_frac, px, track_frac, fill):
    """Draw letter-spaced text centred, auto-shrinking to fit target width."""
    target = canvas_w * target_frac
    while px > 4:
        f = ImageFont.truetype(SANS, px)
        sp = px * track_frac
        w = sum(d.textlength(c, font=f) for c in text) + sp * (len(text) - 1)
        if w <= target:
            break
        px = int(px * 0.96)
    x = (canvas_w - w) / 2
    for c in text:
        d.text((x, cy_top), c, font=f, fill=fill)
        x += d.textlength(c, font=f) + sp
    return px


def lockup(w=2400):
    """Lion over BM wordmark, ENERGY DRINK, KING OF POWER — on transparency."""
    h = int(w * 1.20)
    img = Image.new("RGBA", (w, h), (0, 0, 0, 0))

    mark = lion(int(w * 0.52))
    img.alpha_composite(mark, ((w - mark.width) // 2, int(h * 0.015)))

    d = ImageDraw.Draw(img)
    y = int(h * 0.545)

    f_bm = ImageFont.truetype(SERIF, int(w * 0.30))
    t = "BM"
    bb = d.textbbox((0, 0), t, font=f_bm)
    d.text(((w - (bb[2] - bb[0])) / 2 - bb[0], y - bb[1]), t, font=f_bm, fill=RED)
    y += (bb[3] - bb[1]) + int(h * 0.030)

    px = tracked(d, "ENERGY DRINK", y, w, 0.90, int(w * 0.108), 0.16, WHITE)
    y += int(px * 1.62)

    tracked(d, "KING OF POWER", y, w, 0.58, int(w * 0.046), 0.45, RED)

    return img.crop(img.getbbox())


def can(w=1100):
    """250ml black can carrying the lockup."""
    h = int(w * 2.42)
    pad = int(w * 0.16)
    img = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    bw = w - pad * 2
    top, bot = int(h * 0.055), int(h * 0.965)

    d.rounded_rectangle([pad, top, pad + bw, bot], radius=int(bw * 0.10), fill=(12, 12, 14, 255))
    # cylindrical shading — build as a gradient strip, mask to the can body
    grad = Image.new("L", (bw, 1))
    for i in range(bw):
        t = i / bw
        grad.putpixel((i, 0), min(255, int(58 * math.exp(-((t - 0.28) ** 2) / 0.030)
                                          + 26 * math.exp(-((t - 0.88) ** 2) / 0.012))))
    grad = grad.resize((bw, bot - top), Image.BILINEAR)
    sheen = Image.new("RGBA", (bw, bot - top), (255, 255, 255, 255))
    sheen.putalpha(grad)
    body = Image.new("L", (w, h), 0)
    ImageDraw.Draw(body).rounded_rectangle([pad, top, pad + bw, bot], radius=int(bw * 0.10), fill=255)
    layer = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    layer.paste(sheen, (pad, top), sheen)
    layer.putalpha(Image.composite(layer.getchannel("A"), Image.new("L", (w, h), 0), body))
    img.alpha_composite(layer)
    # lid
    d.rounded_rectangle([pad - int(bw * 0.030), int(h * 0.017), pad + bw + int(bw * 0.030), int(h * 0.075)],
                        radius=int(bw * 0.05), fill=(178, 180, 186, 255))
    d.rounded_rectangle([pad - int(bw * 0.030), int(h * 0.017), pad + bw + int(bw * 0.030), int(h * 0.049)],
                        radius=int(bw * 0.05), fill=(206, 208, 214, 255))

    lk = lockup(int(bw * 0.80))
    img.alpha_composite(lk, (pad + (bw - lk.width) // 2, int(h * 0.235)))
    return img.crop(img.getbbox())


OUT = "/tmp/claude-0/-home-user/58716c59-4aac-5426-9bb5-1f938bb5e1f9/scratchpad/hunt"
lockup().save(f"{OUT}/bm-lockup.png")
can().save(f"{OUT}/bm-can.png")
lk = lockup()
print("bm-lockup.png", lk.size, "| bm-can.png", can().size)

# dark-ground proof sheet
proof = Image.new("RGB", (1500, 900), (10, 10, 12))
a = lk.copy(); a.thumbnail((620, 620), Image.LANCZOS)
b = can(); b.thumbnail((330, 780), Image.LANCZOS)
proof.paste(a, (90, (900 - a.height) // 2), a)
proof.paste(b, (980, (900 - b.height) // 2), b)
proof.save(f"{OUT}/bm_proof.png")
print("proof written")
