# WhatsApp Approval Sticker — «يعتمد / لا مانع»

A professionally designed Arabic approval-stamp sticker for WhatsApp, in the
name of **السيد / محمد ريال**. Engraved-certificate aesthetic: double hairline
frame, bold proclamation, hand-drawn fountain-pen signature flourish, and a
classical Naskh name line. See `DESIGN_PHILOSOPHY.md` for the visual doctrine
behind it.

## Files

| File | Purpose |
|------|---------|
| `sticker-512.png` | 512×512 transparent PNG — the master sticker |
| `sticker-512.webp` | 512×512 WebP (18 KB) — ready for WhatsApp sticker packs (< 100 KB requirement) |
| `preview-dark.png` | Composite preview on WhatsApp dark chat background |
| `preview-light.png` | Composite preview on WhatsApp light chat background |
| `source/sticker.html` | Editable HTML/SVG source of the design |

## Typography

- **Heading** — [Almarai](https://fonts.google.com/specimen/Almarai) ExtraBold (OFL)
- **Name** — [Amiri](https://fonts.google.com/specimen/Amiri) Bold (OFL)

Font binaries are not committed; download them into `source/fonts/` from
Google Fonts to rebuild.

## Rebuilding

```bash
cd source
headless_shell --no-sandbox --allow-file-access-from-files --hide-scrollbars \
  --force-device-scale-factor=2 --window-size=512,512 \
  --default-background-color=00000000 \
  --screenshot=sticker_2x.png "file://$PWD/sticker.html"
python3 -c "from PIL import Image; Image.open('sticker_2x.png').convert('RGBA').resize((512,512), Image.LANCZOS).save('sticker-512.png', optimize=True)"
```

To change the name, edit the `.name` div in `source/sticker.html` and re-render.
