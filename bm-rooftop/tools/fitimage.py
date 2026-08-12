#!/usr/bin/env python3
"""Generate a cover-cropped derivative matched to a slide box's aspect ratio.

pptxgenjs stretches an image to whatever w/h you give it. Feeding a 16:9 source
into a portrait box silently distorts every face in the frame. This crops the
source to the box aspect first, so the placement can never squash it.

  python3 tools/fitimage.py <src> <out> <box_w_in> <box_h_in> [--veil 0.58]
                            [--warmth 1.10] [--darken 0.95] [--contrast 1.14]
"""
import argparse, sys
from PIL import Image, ImageEnhance

ap = argparse.ArgumentParser()
ap.add_argument("src"); ap.add_argument("out")
ap.add_argument("box_w", type=float); ap.add_argument("box_h", type=float)
ap.add_argument("--veil", type=float, default=0.0)
ap.add_argument("--warmth", type=float, default=1.0)
ap.add_argument("--darken", type=float, default=1.0)
ap.add_argument("--contrast", type=float, default=1.0)
ap.add_argument("--focus", type=float, default=0.5, help="0=top .5=centre 1=bottom")
ap.add_argument("--px", type=int, default=1600, help="output width in px")
a = ap.parse_args()

im = Image.open(a.src).convert("RGB")
target = a.box_w / a.box_h
iw, ih = im.size

if iw / ih > target:                       # source too wide — crop sides
    nw = int(ih * target); x = (iw - nw) // 2
    im = im.crop((x, 0, x + nw, ih))
else:                                      # source too tall — crop top/bottom
    nh = int(iw / target); y = int((ih - nh) * a.focus)
    im = im.crop((0, y, iw, y + nh))

im = im.resize((a.px, int(a.px / target)), Image.LANCZOS)

if a.contrast != 1.0: im = ImageEnhance.Contrast(im).enhance(a.contrast)
if a.warmth != 1.0:
    r, g, b = im.split()
    r = r.point(lambda v: min(255, int(v * a.warmth)))
    b = b.point(lambda v: int(v * (2 - a.warmth) ** 0.55))
    im = Image.merge("RGB", (r, g, b))
if a.darken != 1.0: im = ImageEnhance.Brightness(im).enhance(a.darken)
if a.veil: im = Image.blend(im, Image.new("RGB", im.size, (6, 6, 8)), a.veil)

im.save(a.out, quality=92)
print(f"{a.out}  {im.size[0]}x{im.size[1]}  AR {im.size[0]/im.size[1]:.3f} (box {target:.3f})")
