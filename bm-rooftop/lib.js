// ── DMS × MATRIX ROOFTOP — design system ────────────────────────────────────
const C = {
  ink:   "0A0A0C",  // rooftop night — dominant
  ink2:  "16161A",
  ink3:  "232329",
  paper: "F4F5F7",
  white: "FFFFFF",
  grey:  "9AA0A8",
  greyD: "5C6169",
  greyL: "C9CFDA",
  blue:  "1F6AE1",  // DMS blue
  blueD: "1446A8",
  blueL: "CFDDF7",
  lime:  "C6FB53",  // DMS signature accent
  red:   "E1121C",  // Matrix red  — CONFIRM against brand guide
  redD:  "9E0A12",
  amber: "F2A03D",  // BM Energy / sunset
};

const F = { head: "Poppins", body: "Poppins" };
const W = 13.333, H = 7.5;
const M = 0.9;                 // page margin
const CW = W - M * 2;          // content width

// ── primitives ──────────────────────────────────────────────────────────────
const bg = (s, color) => s.background = { color };

function image(s, path, o = {}) {
  s.addImage(Object.assign({ path, x: 0, y: 0, w: W, h: H }, o));
}

function rect(s, x, y, w, h, fill, o = {}) {
  s.addShape("rect", Object.assign({ x, y, w, h, fill: { color: fill }, line: { type: "none" } }, o));
}

/** small letter-spaced label — the deck's recurring section marker */
function kicker(s, text, x, y, color = C.lime, o = {}) {
  s.addText(text.toUpperCase(), Object.assign({
    x, y, w: o.w || CW, h: 0.28, margin: 0,
    fontFace: F.head, fontSize: 11, bold: true, color,
    charSpacing: 2.6, align: "left", valign: "middle",
  }, o));
}

function title(s, text, x, y, o = {}) {
  s.addText(text, Object.assign({
    x, y, w: o.w || CW, h: o.h || 1.15, margin: 0,
    fontFace: F.head, fontSize: o.fontSize || 38, bold: true,
    color: o.color || C.white, lineSpacing: o.lineSpacing || 42,
    align: "left", valign: "top",
  }, o));
}

/** the huge one-idea statement slides */
function statement(s, runs, x, y, o = {}) {
  s.addText(runs, Object.assign({
    x, y, w: o.w || CW, h: o.h || 3.2, margin: 0,
    fontFace: F.head, fontSize: o.fontSize || 46, bold: true,
    color: C.white, lineSpacing: o.lineSpacing || 56,
    align: "left", valign: "top",
  }, o));
}

function body(s, text, x, y, w, o = {}) {
  s.addText(text, Object.assign({
    x, y, w, h: o.h || 1.4, margin: 0,
    fontFace: F.body, fontSize: o.fontSize || 15, color: o.color || C.greyL,
    lineSpacing: o.lineSpacing || 24, align: "left", valign: "top",
  }, o));
}

/** citation line — lives in its own band above the footer, never touching it */
function source(s, text, y = 6.40, o = {}) {
  s.addText(text, Object.assign({
    x: M, y, w: o.w || 9.4, h: 0.3, margin: 0,
    fontFace: F.body, fontSize: 9, color: o.color || C.grey,
    lineSpacing: 12, align: "left", valign: "top",
  }, o));
}

/** DMS wordmark + lime dot lockup — geometry scales with the type size */
function dmsMark(s, x, y, color = C.white, dot = C.lime, size = 15) {
  const tw = 2.55 * size / 72;        // generous width estimate for "DMS"
  const dd = 0.40 * size / 72;        // dot diameter
  const bh = 1.7 * size / 72;         // lockup height
  s.addText("DMS", { x, y, w: tw + 0.25, h: bh, margin: 0, fontFace: F.head,
    fontSize: size, bold: true, color, charSpacing: 0.6, valign: "middle" });
  s.addShape("ellipse", { x: x + tw + 0.10, y: y + (bh - dd) / 2, w: dd, h: dd,
    fill: { color: dot }, line: { type: "none" } });
}

/** co-brand footer: DMS ── MATRIX ROOFTOP ── page no. */
function foot(s, n, opts = {}) {
  const col = opts.dark ? C.greyD : C.grey;
  const fy = H - 0.50;
  dmsMark(s, M, fy, opts.dark ? C.ink : C.white, C.lime, 13);
  s.addText("MATRIX ROOFTOP", { x: M + 1.05, y: fy, w: 3.2, h: 0.32, margin: 0,
    fontFace: F.head, fontSize: 9, bold: true, color: col, charSpacing: 2, valign: "middle" });
  if (n) s.addText(String(n).padStart(2, "0"), { x: W - M - 0.8, y: fy, w: 0.8, h: 0.32,
    margin: 0, fontFace: F.head, fontSize: 9, bold: true, color: col, align: "right", valign: "middle" });
}

/** geometric motif — the DMS fingerprint */
function motif(s, kind, color, x, y, w, h, o = {}) {
  s.addImage(Object.assign({ path: `img/${kind}_${color}.png`, x, y, w, h }, o));
}

/** big stat block */
function stat(s, num, label, x, y, w, numColor = C.white, o = {}) {
  s.addText(num, { x, y, w, h: o.nh || 1.0, margin: 0, fontFace: F.head,
    fontSize: o.size || 54, bold: true, color: numColor, align: "left", valign: "middle" });
  s.addText(label, { x, y: y + (o.nh || 1.0) - 0.02, w, h: 0.62, margin: 0, fontFace: F.body,
    fontSize: o.lsize || 12, color: o.labelColor || C.grey, lineSpacing: 15, align: "left", valign: "top" });
}

/** numbered row — used for deliverables / benefits */
function numRow(s, i, head, sub, x, y, w, accent = C.red, o = {}) {
  s.addText(String(i).padStart(2, "0"), { x, y, w: 0.62, h: 0.42, margin: 0,
    fontFace: F.head, fontSize: o.numSize || 17, bold: true, color: accent, valign: "top" });
  s.addText(head, { x: x + 0.66, y, w: w - 0.66, h: 0.36, margin: 0, fontFace: F.head,
    fontSize: o.headSize || 15, bold: true, color: C.white, valign: "top" });
  if (sub) s.addText(sub, { x: x + 0.66, y: y + (o.subY || 0.34), w: w - 0.66, h: o.subH || 0.5, margin: 0,
    fontFace: F.body, fontSize: o.subSize || 11.5, color: C.grey, lineSpacing: 15, valign: "top" });
}

/** section divider with oversized ghosted numeral */
function divider(s, num, label, headline, img) {
  bg(s, C.ink);
  if (img) image(s, img);                 // veil is baked into the _vv source
  s.addText(num, { x: W - 5.0, y: 0.85, w: 4.6, h: 5.4, margin: 0, fontFace: F.head,
    fontSize: 200, bold: true, color: C.white, transparency: 87, align: "right", valign: "middle" });
  kicker(s, label, M, 2.55, C.lime);
  s.addText(headline, { x: M, y: 2.95, w: 8.4, h: 2.0, margin: 0, fontFace: F.head,
    fontSize: 40, bold: true, color: C.white, lineSpacing: 48, valign: "top" });
  motif(s, "half", "lime", 0, 5.9, 0.34, 0.68);
}

module.exports = { C, F, W, H, M, CW, bg, image, rect, kicker, title, statement,
  body, source, dmsMark, foot, motif, stat, numRow, divider };
