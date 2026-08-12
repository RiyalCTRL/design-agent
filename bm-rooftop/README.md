# BM ROOFTOP — sponsorship deck

Live performance film pitched to **BM Energy Drink** (Defaf Al-Nahrayn Company, Amman).
Season One: Noel Kharman. 17 slides, built with `pptxgenjs`.

Matrix is deliberately **not** in this deck — it is BM-only.

## Build

```bash
npm install                 # pptxgenjs only
node build-bm.js            # -> BM-ROOFTOP-DMS-Noel-Kharman.pptx
```

Render and QA:

```bash
soffice --headless --convert-to pdf BM-ROOFTOP-DMS-Noel-Kharman.pptx
pdftoppm -png -r 72 BM-ROOFTOP-DMS-Noel-Kharman.pdf shots/s
python3 tools/checkgeom.py BM-ROOFTOP-DMS-Noel-Kharman.pptx
```

## Guard rails

Two scripts exist because both classes of bug shipped at least once.

### `tools/checkgeom.py` — geometry audit

```bash
python3 tools/checkgeom.py deck.pptx [--footer 7.0]
```

Exits non-zero on anything user-visible, so it can gate a build:

| Check | Catches |
|---|---|
| `DISTORT` | an image whose placement aspect differs from its source — the squashed-photo bug |
| `OFFSLIDE` | shapes pushed past the canvas (pptxgenjs writes them, it does not clamp them) |
| `FOOTER` | body copy or citations running into the footer band |
| `OVERFLOW` | multi-line text taller than its box |

### `tools/fitimage.py` — aspect-safe crops

pptxgenjs stretches an image to whatever `w`/`h` it is given. A 16:9 source in a
portrait box silently distorts every face in the frame. Always pre-crop to the box:

```bash
python3 tools/fitimage.py src.jpg img/out.jpg <box_w_in> <box_h_in> \
    --veil 0.42 --warmth 1.10 --darken 0.95 --contrast 1.14 --focus 0.42
```

`--focus` is the vertical crop anchor (0 top, 0.5 centre, 1 bottom).

## Layout constants

Canvas 13.333 × 7.5in, margin `M = 0.9`, content width `CW = 11.533`.

**Full-width bands must use `CW`, not `11.0`.** The three-card grid resolves to
12.433 — a band at `11.0` stops 0.53in short and reads as a ragged right edge.

Footer sits at `y = 7.0`; citations top out at 6.50, closing bands bottom at 6.62.

## Palette

BM's own identity — black ground, red accent, white and steel type.
DMS lime survives only on the DMS wordmark.

| Token | Hex | Use |
|---|---|---|
| `ink` | `0A0A0C` | ground |
| `ink2` / `ink3` | `16161A` / `232329` | cards, hero card |
| `red` | `ED1C24` | BM red — every section marker |
| `steel` | `C9CFDA` | can silver |
| `white` / `grey` / `greyL` | `FFFFFF` / `9AA0A8` / `C9CFDA` | type |

## `brand/` — Matrix assets

Vector-extracted from the official Matrix brand guideline PDF, for the separate
Matrix work. Not used by this deck.

Matrix palette: field blue `#0066B3` (C100 M60 Y0 K0), logo blue `#14469D`,
red `#ED1C24`. Tagline: **COLA ON YOUR MOOD** / **كولا على مزاجك**.

## Open items

- **BM logo.** No lion mark anywhere in the deck — the can only ever arrived as an
  inline paste, never a file. Do not redraw it; get the real asset.
- **Noel's status.** The deck says "artist agreement confirmed at greenlight",
  which is safe whether or not she is attached. Confirm before the meeting.
- **Audience composition.** Follower counts are in; geography/age/gender overlap
  with BM's drinker is not. Needs her management, not an estimate.
- **Pricing is deliberately absent.** Discussed only once there is interest in the
  concept. Do not add figures to this deck.
