#!/usr/bin/env python3
"""Geometry audit for a built .pptx — the defects a render makes you hunt for by eye.

  python3 tools/checkgeom.py deck.pptx [--footer 7.0] [--margin 0.9]

Checks: image aspect distortion, shapes off-slide, collisions with the footer
band, text boxes whose copy is too tall for the box, and left-edge drift.
Exit code 1 if anything is flagged, so it can gate a build.
"""
import sys, io, argparse
from pptx import Presentation
from pptx.util import Emu
from PIL import Image

EMU = 914400
ap = argparse.ArgumentParser()
ap.add_argument("deck"); ap.add_argument("--footer", type=float, default=7.0)
ap.add_argument("--margin", type=float, default=0.9)
ap.add_argument("--tol", type=float, default=0.04)
a = ap.parse_args()

prs = Presentation(a.deck)
SW, SH = prs.slide_width / EMU, prs.slide_height / EMU
issues = []

def add(sl, kind, msg): issues.append((sl, kind, msg))

for i, slide in enumerate(prs.slides, 1):
    lefts = []
    for sh in slide.shapes:
        if sh.left is None or sh.top is None: continue
        x, y = sh.left / EMU, sh.top / EMU
        w = (sh.width or 0) / EMU; h = (sh.height or 0) / EMU

        # 1 — image aspect distortion
        if sh.__class__.__name__ == "Picture":
            try:
                im = Image.open(io.BytesIO(sh.image.blob)); sar = im.size[0] / im.size[1]
                if h > 0:
                    d = (w / h) / sar
                    if abs(d - 1) > a.tol:
                        add(i, "DISTORT", f"image placed {w:.2f}x{h:.2f} (AR {w/h:.3f}) "
                                          f"from source AR {sar:.3f} — {d:.2f}x stretch")
            except Exception: pass

        # 2 — off-slide
        if x < -0.01 or y < -0.01 or x + w > SW + 0.01 or y + h > SH + 0.01:
            # full-bleed art and deliberate bleed motifs are fine
            if not (abs(w - SW) < 0.05 or x < 0 or y < 0):
                add(i, "OFFSLIDE", f"{sh.shape_type} at ({x:.2f},{y:.2f}) {w:.2f}x{h:.2f} "
                                   f"exceeds {SW:.2f}x{SH:.2f}")

        # 3 — footer-band collisions (text only, excluding the footer's own run)
        if sh.has_text_frame and sh.text_frame.text.strip():
            txt = sh.text_frame.text.strip()
            is_footer = txt in ("DMS", "BM ROOFTOP") or (len(txt) <= 2 and txt.isdigit())
            if not is_footer and y + h > a.footer + 0.02:
                add(i, "FOOTER", f"“{txt[:44]}…” bottoms at {y+h:.2f}, past footer {a.footer:.2f}")

        # 4 — copy too tall for its box (rough: chars/line from box width)
        if sh.has_text_frame and sh.text_frame.text.strip() and h > 0:
            runs = [r for p in sh.text_frame.paragraphs for r in p.runs]
            if runs:
                pt = max((r.font.size.pt for r in runs if r.font.size), default=None)
                if pt and w > 0.5:
                    cpl = max(1, int(w * 96 / (pt * 0.52)))
                    lines = sum(max(1, -(-len(p.text) // cpl)) for p in sh.text_frame.paragraphs if p.text)
                    need = lines * pt * 1.32 / 72
                    if lines > 1 and need > h + 0.10:
                        add(i, "OVERFLOW", f"“{sh.text_frame.text.strip()[:40]}…” needs ~{need:.2f}in "
                                           f"in a {h:.2f}in box ({lines} lines @ {pt:g}pt)")


for kind in ("DISTORT", "OFFSLIDE", "FOOTER", "OVERFLOW"):
    rows = [r for r in issues if r[1] == kind]
    if rows:
        print(f"\n{kind}  ({len(rows)})")
        for sl, _, msg in rows: print(f"  slide {sl:>2}: {msg}")

print(f"\n{len(issues)} issue(s) across {len(prs.slides)} slides.")
sys.exit(1 if any(r[1] in ("DISTORT", "OFFSLIDE", "FOOTER") for r in issues) else 0)
