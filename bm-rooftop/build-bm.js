const pptxgen = require("pptxgenjs");
const L = require("./lib.js");
const { F, W, H, M, CW } = L;

/* ── BM ROOFTOP · palette ────────────────────────────────────────────────
   BM’s own identity is black / red / white. The deck ground was already
   near-black, so the shift is the accent: DMS lime steps back to the DMS
   wordmark only, and BM red carries every section marker.              */
const C = Object.assign({}, L.C, {
  red:   "ED1C24",   // BM red
  redD:  "A50F16",
  steel: "C9CFDA",   // can silver
  amber: "F2A03D",   // sunset → night
});
const ACC = C.red;   // section-marker accent for this deck

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.author = "DMS — Disruptive Media Studios";
pres.company = "DMS Group";
pres.title = "BM ROOFTOP — Season One: Noel Kharman";
pres.subject = "Sponsorship proposal for BM Energy Drink · Defaf Al-Nahrayn Company";

const PITCH3 = (CW + 0.25) / 3, CARD3 = PITCH3 - 0.25, CARD2 = (CW - 0.4) / 2;
let n = 0;
const S = () => { n++; return pres.addSlide(); };

/* footer, re-lettered for this property */
function foot(s, num) {
  const fy = H - 0.50;
  L.dmsMark(s, M, fy, C.white, C.lime, 13);
  s.addText("BM ROOFTOP", { x: M + 1.05, y: fy, w: 3.2, h: 0.32, margin: 0,
    fontFace: F.head, fontSize: 9, bold: true, color: C.grey, charSpacing: 2, valign: "middle" });
  if (num) s.addText(String(num).padStart(2, "0"), { x: W - M - 0.8, y: fy, w: 0.8, h: 0.32,
    margin: 0, fontFace: F.head, fontSize: 9, bold: true, color: C.grey, align: "right", valign: "middle" });
}

/* ══ 01 · COVER ══════════════════════════════════════════════════════════ */
{
  const s = S(); L.bg(s, C.ink);
  L.image(s, "img/night_tb.jpg");   // top scrim too — the proposal line sits on bare sky otherwise

  L.dmsMark(s, M, 0.58, C.white, C.lime, 17);
  s.addText("SPONSORSHIP PROPOSAL", { x: W - M - 4.6, y: 0.56, w: 4.6, h: 0.34, margin: 0,
    fontFace: F.head, fontSize: 10.5, bold: true, color: C.white, charSpacing: 2.6,
    align: "right", valign: "middle" });
  s.addText("PREPARED FOR BM ENERGY DRINK", { x: W - M - 6.0, y: 0.88, w: 6.0, h: 0.3, margin: 0,
    fontFace: F.head, fontSize: 9.5, bold: true, color: C.steel, charSpacing: 1.8,
    align: "right", valign: "middle" });

  s.addText("A LIVE PERFORMANCE FILM", { x: M, y: 3.62, w: 8, h: 0.32, margin: 0,
    fontFace: F.head, fontSize: 11, bold: true, color: C.white, charSpacing: 3.4, valign: "middle" });
  s.addText("BM", { x: M - 0.06, y: 3.92, w: 9.4, h: 1.30, margin: 0, fontFace: F.head,
    fontSize: 92, bold: true, color: C.white, charSpacing: -1, valign: "middle" });
  s.addText("ROOFTOP", { x: M - 0.06, y: 5.02, w: 9.4, h: 1.30, margin: 0, fontFace: F.head,
    fontSize: 92, bold: true, color: ACC, charSpacing: -1, valign: "middle" });

  s.addText("Season One  ·  Noel Kharman  ·  Amman", { x: M, y: 6.28, w: 8.4, h: 0.36, margin: 0,
    fontFace: F.body, fontSize: 14, color: C.white, valign: "middle" });
  s.addText("Presented by DMS — Disruptive Media Studios", { x: M, y: 6.64, w: 9.4, h: 0.34, margin: 0,
    fontFace: F.body, fontSize: 11, color: C.grey, valign: "middle" });
  L.motif(s, "half", "red", 0, 4.98, 0.30, 0.60);
  s.addNotes("Short version, seventeen slides. “Season One” is deliberate — it sets up the multi-artist series without pitching it yet.");
}

/* ══ 02 · THE HOOK — their own line ══════════════════════════════════════ */
{
  const s = S(); L.bg(s, C.ink);
  L.motif(s, "half", "red", W - 2.1, -1.1, 2.1, 4.2);
  L.kicker(s, "The one sentence that matters", M, 1.02, ACC);

  s.addText("It is already on the can.", { x: M, y: 1.48, w: 10.4, h: 0.7, margin: 0,
    fontFace: F.head, fontSize: 32, bold: true, color: C.grey, valign: "top" });

  s.addText("KING OF POWER", { x: M - 0.04, y: 2.32, w: CW, h: 1.0, margin: 0, fontFace: F.head,
    fontSize: 60, bold: true, color: C.white, charSpacing: 1.5, valign: "middle" });
  L.rect(s, M, 3.42, 3.1, 0.045, ACC);

  s.addText([
    { text: "Power is not a claim you print.\n", options: { color: C.white } },
    { text: "It is a claim you prove in public.", options: { color: ACC } },
  ], { x: M, y: 4.05, w: 10.6, h: 1.7, margin: 0, fontFace: F.head, fontSize: 34,
       bold: true, lineSpacing: 48, valign: "top" });

  L.source(s, "“King of Power” — the BM Energy Drink brand line, as it appears on pack.");
  foot(s, n);
  s.addNotes("Say it once, then stop. Their own words, handed back as a business idea. Do not explain it.");
}

/* ══ 03 · THE CATEGORY TRUTH ═════════════════════════════════════════════ */
{
  const s = S(); L.bg(s, C.ink);
  L.kicker(s, "The truth about this category", M, 0.78, ACC);
  L.title(s, "Nobody ever bought an energy\ndrink for the taste.", M, 1.14, { fontSize: 36, h: 1.5, lineSpacing: 46 });

  const cw = (CW - 0.9) / 2, gap = 0.9;
  L.rect(s, M, 2.98, cw, 2.78, C.ink2);
  L.rect(s, M + cw + gap, 2.98, cw, 2.78, C.ink2);

  s.addText("WHAT IS IN THE CAN", { x: M + 0.45, y: 3.32, w: cw - 0.9, h: 0.3, margin: 0,
    fontFace: F.head, fontSize: 10.5, bold: true, color: C.grey, charSpacing: 2 });
  s.addText("Caffeine, taurine, sugar, vitamins. Functionally near-identical across every brand on the shelf. That is not a flaw in the liquid — it is the reason this category has always been won somewhere else.", {
    x: M + 0.45, y: 3.76, w: cw - 0.9, h: 1.15, margin: 0, fontFace: F.body, fontSize: 13.5,
    color: C.greyL, lineSpacing: 19, valign: "top" });
  s.addText("Commodity.", { x: M + 0.45, y: 5.22, w: cw - 0.9, h: 0.34, margin: 0,
    fontFace: F.head, fontSize: 14, bold: true, color: C.grey });

  s.addText("WHAT IS ACTUALLY BEING SOLD", { x: M + cw + gap + 0.45, y: 3.32, w: cw - 0.9, h: 0.3, margin: 0,
    fontFace: F.head, fontSize: 10.5, bold: true, color: ACC, charSpacing: 2 });
  s.addText("What the energy is for. The session, the set, the late night, the thing you stayed up to finish. Every winner in this category sold a world, not a flavour.", {
    x: M + cw + gap + 0.45, y: 3.76, w: cw - 0.9, h: 1.15, margin: 0, fontFace: F.body, fontSize: 13.5,
    color: C.white, lineSpacing: 19, valign: "top" });
  s.addText("Ownable.", { x: M + cw + gap + 0.45, y: 5.22, w: cw - 0.9, h: 0.34, margin: 0,
    fontFace: F.head, fontSize: 14, bold: true, color: ACC });

  L.body(s, "This category wins on where the brand puts you. BM does not yet have a place to put anyone.",
    M, 5.98, 10.8, { fontSize: 15.5, h: 0.7 });
  foot(s, n);
  s.addNotes("Do not soften this. It is the premise the whole deck rests on, and every person in that room already knows it is true.");
}

/* ══ 04 · EVIDENCE ═══════════════════════════════════════════════════════ */
{
  const s = S(); L.bg(s, C.ink);
  L.kicker(s, "Evidence · what a stage is worth", M, 0.78, ACC);
  L.title(s, "An energy drink already proved this.", M, 1.14, { fontSize: 34, h: 0.75 });

  L.rect(s, M, 2.14, CW, 1.66, C.ink2);
  s.addText("RED BULL MUSIC ACADEMY", { x: M + 0.45, y: 2.42, w: 6.0, h: 0.32, margin: 0,
    fontFace: F.head, fontSize: 12, bold: true, color: C.white, charSpacing: 2 });
  s.addText("Berlin, 1998 → shut down 31 October 2019. Twenty-one years. Alumni include Flying Lotus, Nina Kraviz and Black Coffee; guest lecturers included Björk, Questlove and Iggy Pop.", {
    x: M + 0.45, y: 2.82, w: 7.6, h: 0.86, margin: 0, fontFace: F.body, fontSize: 13,
    color: C.greyL, lineSpacing: 19, valign: "top" });
  s.addText("21", { x: W - M - 2.4, y: 2.30, w: 2.0, h: 0.9, margin: 0, fontFace: F.head,
    fontSize: 54, bold: true, color: ACC, align: "right", valign: "middle" });
  s.addText("YEARS", { x: W - M - 2.4, y: 3.16, w: 2.0, h: 0.3, margin: 0, fontFace: F.head,
    fontSize: 10, bold: true, color: C.grey, charSpacing: 2, align: "right" });

  const sx = M, sw = 3.66;
  L.stat(s, "3.4B+", "views · COLORS\nOne artist, one coloured wall", sx + sw * 0, 4.12, sw - 0.3, C.white, { size: 40, lsize: 12 });
  L.stat(s, "4B+", "views · Tiny Desk\nA desk in an NPR office", sx + sw * 1, 4.12, sw - 0.3, C.steel, { size: 40, lsize: 12 });
  L.stat(s, "£25M", "resale price · Boiler Room\nSold twice in four years", sx + sw * 2, 4.12, sw - 0.3, ACC, { size: 40, lsize: 12 });

  L.body(s, "None of these were built with media money. Each is a format people choose to enter — and once it belongs to someone, it cannot be bought back.",
    M, 5.56, 10.8, { fontSize: 15.5, h: 0.7 });
  L.source(s, "Sources: Variety and Resident Advisor (Apr 2019) on the RBMA closure; NPR (Oct 2025) on Tiny Desk passing 4bn views; COLORS channel figures; Music Business Worldwide and Mixmag on the 2021 DICE and 2025 Superstruct acquisitions of Boiler Room.", 6.54);
  foot(s, n);
  s.addNotes("The point is not that Red Bull is clever. The point is that the most valuable thing their category ever built is now sitting empty.");
}

/* ══ 05 · THE VACANCY ════════════════════════════════════════════════════ */
{
  const s = S(); L.bg(s, C.ink);
  L.kicker(s, "The opportunity", M, 0.78, ACC);
  L.title(s, "And then they walked away from it.", M, 1.14, { fontSize: 34, h: 0.75 });

  const rows = [
    ["Red Bull", "Closed the Academy and Red Bull Radio in October 2019, its global studio network by 2020, and its record label in 2025. It has not rebuilt any of it.", true],
    ["Monster", "Its music play is a US club-and-theatre touring circuit. Nothing built for this region.", false],
    ["XL Energy Jordan", "Uses “Fun Music Friends” as its line — three words doing the work of a platform that does not exist.", false],
    ["Arab music", "No energy drink in this region owns a music platform. There are one-off events. There is no format anyone can name.", true],
  ];
  rows.forEach(([k, v, hot], i) => {
    const y = 2.10 + i * 0.88;
    s.addText(k, { x: M, y, w: 2.7, h: 0.34, margin: 0, fontFace: F.head, fontSize: 15,
      bold: true, color: hot ? ACC : C.white, valign: "top" });
    s.addText(v, { x: M + 2.9, y, w: 8.1, h: 0.70, margin: 0, fontFace: F.body, fontSize: 13,
      color: C.greyL, lineSpacing: 18, valign: "top" });
    if (i < rows.length - 1) L.rect(s, M, y + 0.72, CW, 0.012, C.ink3);
  });

  L.rect(s, M, 5.62, CW, 0.84, C.ink2);
  s.addText("The most valuable stage this category ever built has stood empty since 2019. In the Arab world, nobody has ever built one to sit in.", {
    x: M + 0.42, y: 5.62, w: CW - 0.84, h: 0.84, margin: 0, fontFace: F.head, fontSize: 15.5,
    bold: true, color: C.white, lineSpacing: 22, valign: "middle" });
  L.source(s, "Sources: Variety and Resident Advisor (Apr 2019); Music Business Worldwide on the 2019–20 studio closures and the 2025 Red Bull Records wind-down; XL Energy Drink Jordan.", 6.52);
  foot(s, n);
  s.addNotes("Read the four rows fast. Stop on Arab music. Do not add “so there is an opportunity here” — the row already said it.");
}

/* ══ 06 · THE OBVIOUS OBJECTION ══════════════════════════════════════════ */
{
  const s = S(); L.bg(s, C.ink);
  L.kicker(s, "Before you ask", M, 0.78, ACC);
  L.title(s, "“If it was that valuable,\nwhy did Red Bull close it?”", M, 1.14, { fontSize: 34, h: 1.5, lineSpacing: 44 });

  L.rect(s, M, 3.02, CARD2, 2.32, C.ink2);
  s.addText("WHAT THEY WERE CARRYING", { x: M + 0.45, y: 3.34, w: CARD2 - 0.9, h: 0.3, margin: 0,
    fontFace: F.head, fontSize: 10.5, bold: true, color: C.grey, charSpacing: 2 });
  s.addText("A school. A different host city every year, flights and accommodation for every intake, a global radio station, and weeks of studio time per participant. An institution, with an institution’s cost base.", {
    x: M + 0.45, y: 3.76, w: CARD2 - 0.9, h: 1.35, margin: 0, fontFace: F.body, fontSize: 13,
    color: C.greyL, lineSpacing: 19, valign: "top" });

  L.rect(s, M + CARD2 + 0.4, 3.02, CARD2, 2.32, C.ink3);
  s.addText("WHAT WE ARE PROPOSING", { x: M + CARD2 + 0.85, y: 3.34, w: CARD2 - 0.9, h: 0.3, margin: 0,
    fontFace: F.head, fontSize: 10.5, bold: true, color: ACC, charSpacing: 2 });
  s.addText("The only part of it anyone actually watched. The room, the performance, the film. One city. One night. The output, without the institution.", {
    x: M + CARD2 + 0.85, y: 3.76, w: CARD2 - 0.9, h: 1.35, margin: 0, fontFace: F.body, fontSize: 13,
    color: C.white, lineSpacing: 19, valign: "top" });

  s.addText("They did not stop because the audience left. They stopped carrying a school. Nobody is asking you to build one.", {
    x: M, y: 5.72, w: CW, h: 0.62, margin: 0, fontFace: F.head, fontSize: 16, bold: true,
    color: ACC, lineSpacing: 22 });
  foot(s, n);
  s.addNotes("Name the objection before they do. Whoever says it first owns the answer — and this is the slide that turns the weakest fact in the deck into the most confident one.");
}

/* ══ 06 · WHAT BM HAS, AND WHAT IT DOES NOT ══════════════════════════════ */
{
  const s = S(); L.bg(s, C.ink);
  L.image(s, "img/skyline_vv.jpg");
  L.kicker(s, "The gap", M, 1.28, ACC);
  L.statement(s, [
    { text: "You have the can, the name\nand the promise.\n\n", options: { color: C.white } },
    { text: "You do not have the room\nwhere the promise is proven.", options: { color: ACC } },
  ], M, 1.72, { w: 10.6, h: 3.5, fontSize: 36, lineSpacing: 48 });

  L.rect(s, 0, 5.08, W, 1.48, C.ink, { transparency: 22 });
  L.body(s, "Distribution puts the can in a fridge. A platform puts the brand inside something people choose to watch, replay and send to a friend. One is a cost you defend every year. The other is an asset that compounds.",
    M, 5.30, 10.4, { fontSize: 15, h: 1.0 });
  foot(s, n);
  s.addNotes("This is the pivot from category truth to their specific gap. Calm, factual, no pressure in the voice.");
}

/* ══ 07 · THE ARTIST ═════════════════════════════════════════════════════ */
{
  const s = S(); L.bg(s, C.ink);
  L.image(s, "img/session_side.jpg", { x: 6.9, y: 0, w: 6.433, h: H });   // pre-cropped to 0.858 — never stretched
  L.rect(s, 0, 0, 7.2, H, C.ink, { transparency: 12 });

  L.kicker(s, "Season one · the artist", M, 1.05, ACC);
  s.addText("Noel", { x: M - 0.05, y: 1.38, w: 5.6, h: 0.98, margin: 0, fontFace: F.head,
    fontSize: 62, bold: true, color: C.white, charSpacing: -1, valign: "middle" });
  s.addText("Kharman", { x: M - 0.05, y: 2.28, w: 5.9, h: 0.98, margin: 0, fontFace: F.head,
    fontSize: 62, bold: true, color: ACC, charSpacing: -1, valign: "middle" });

  L.body(s, "Palestinian, from a village near Haifa. She moved to Amman in 2020 to study sound engineering, and broke out by laying Adele’s “Hello” over Fairouz’s “Kifak Inta” — a Western song and an Arab standard, sung as one. She sings in five languages and built the audience herself.",
    M, 3.32, 5.6, { fontSize: 12.5, h: 1.45, lineSpacing: 20 });

  s.addText("Power in this room is not volume. It is one voice holding a rooftop silent, then taking it somewhere.", {
    x: M, y: 4.88, w: 5.6, h: 0.55, margin: 0, fontFace: F.head, fontSize: 12.5,
    bold: true, color: ACC, lineSpacing: 17, valign: "top" });

  const sy = 5.62;
  L.stat(s, "1.24M", "Instagram\nfollowers", M, sy, 1.9, C.white, { size: 25, lsize: 10, nh: 0.48 });
  L.stat(s, "30M+", "Views on the Fairouz\n× Adele cover", M + 1.95, sy, 1.9, C.steel, { size: 25, lsize: 10, nh: 0.48 });
  L.stat(s, "Samsung", "Palestine brand\nambassador", M + 3.90, sy, 2.3, ACC, { size: 25, lsize: 10, nh: 0.48 });

  L.rect(s, 7.2, 6.60, W - 7.2, 0.90, C.ink, { transparency: 58 });
  L.source(s, "Forbes Middle East, Digital Stars Under 30, Nov 2024. Figures re-confirmed at contracting.", 6.62, { w: 5.7 });
  s.addNotes("If he does not know her, play the Fairouz/Adele cover on your phone. Thirty seconds is enough.");
  foot(s, n);
}

/* ══ 08 · THE IDEA ═══════════════════════════════════════════════════════ */
{
  const s = S(); L.bg(s, C.ink);
  L.image(s, "img/gathering_vv.jpg");
  L.kicker(s, "The idea", M, 1.18, ACC);
  L.statement(s, [
    { text: "Noel, a band, a choir,\n", options: { color: C.white } },
    { text: "and the whole of Amman behind them.", options: { color: ACC } },
  ], M, 1.60, { w: 10.6, h: 2.1, fontSize: 33, lineSpacing: 43 });

  L.body(s, "Musicians sitting and standing naturally, instruments everywhere, friends moving through the space, the choir becoming part of the atmosphere. Nothing staged — a session between friends, shot by a crew that knows how to disappear.",
    M, 3.72, 9.8, { fontSize: 15, h: 1.45, color: C.greyL });

  s.addText("Six songs, rearranged for this session only. Recorded live, mixed and mastered. Cinema-grade picture.", {
    x: M, y: 5.22, w: 10.4, h: 0.6, margin: 0, fontFace: F.body, fontSize: 13.5, color: C.grey, lineSpacing: 19 });
  s.addText("The quality is not casual. Only the feeling is.", {
    x: M, y: 5.82, w: 10.4, h: 0.44, margin: 0, fontFace: F.head, fontSize: 17, bold: true, color: ACC });
  L.source(s, "Reference imagery only — indicative of tone, lighting and framing. All footage originated for this production.", 6.42);
  foot(s, n);
  s.addNotes("Do not talk over this slide. Let them look at it, then give them the last line and move.");
}

/* ══ 09 · THE NIGHT IS THE PRODUCT ═══════════════════════════════════════ */
{
  const s = S(); L.bg(s, C.ink);
  L.kicker(s, "Why this film, for this brand", M, 0.78, ACC);
  L.title(s, "The set is built to climb.\nSo is the drink.", M, 1.14, { fontSize: 33, h: 1.4, lineSpacing: 43 });

  const cols = [
    ["SUNSET", "The arrival", "Friends coming up the stairs, instruments being tuned, the first quiet song while there is still light.", C.amber],
    ["NIGHT", "The build", "The choir arrives all at once. The band stops being polite. The songs get bigger as the light goes.", C.white],
    ["LATE", "The last hour", "The crew, the extra takes, the song nobody planned. The part the audience shares most.", ACC],
  ];
  cols.forEach(([k, sub, txt, col], i) => {
    const x = M + i * PITCH3, w = CARD3;
    L.rect(s, x, 2.72, w, 2.62, i === 2 ? C.ink3 : C.ink2);
    L.rect(s, x, 2.72, w, 0.045, col);
    s.addText(k, { x: x + 0.4, y: 3.00, w: w - 0.8, h: 0.34, margin: 0, fontFace: F.head,
      fontSize: 15, bold: true, color: col, charSpacing: 2.2 });
    s.addText(sub, { x: x + 0.4, y: 3.38, w: w - 0.8, h: 0.3, margin: 0, fontFace: F.body,
      fontSize: 12, color: C.grey });
    s.addText(txt, { x: x + 0.4, y: 3.78, w: w - 0.78, h: 1.35, margin: 0, fontFace: F.body,
      fontSize: 12.5, color: C.greyL, lineSpacing: 18, valign: "top" });
  });

  L.rect(s, M, 5.68, CW, 0.94, C.ink2);
  s.addText("BM is not in the first frame. It is in every frame after the light goes — because that is when the energy is actually needed.", {
    x: M + 0.42, y: 5.68, w: CW - 0.84, h: 0.94, margin: 0, fontFace: F.head, fontSize: 15,
    bold: true, color: C.white, lineSpacing: 21, valign: "middle" });
  foot(s, n);
  s.addNotes("This is the creative heart of the pitch. The product truth and the film’s structure are the same shape — that is the whole reason this is BM’s film and not somebody else’s.");
}

/* ══ 10 · THE BRAND IN THE ROOM ══════════════════════════════════════════ */
{
  const s = S(); L.bg(s, C.ink);
  L.kicker(s, "Product integration", M, 0.78, ACC);
  L.title(s, "Not a logo on a screen.\nA can in someone’s hand.", M, 1.14, { fontSize: 33, h: 1.4, lineSpacing: 43 });

  const items = [
    ["On the amp, not on a plinth", "The can lives where a can would actually live — beside the pedalboard, on the ledge, in someone’s hand between takes."],
    ["In the hands that are working", "The band, the choir, the crew. People who genuinely need it at 1am, drinking it because they are still going."],
    ["In the frame, never in the way", "Close-ups where it belongs. Wide shots where it is simply there, because of course it is."],
    ["On the end card", "The film carries your name at the front and your mark at the end. Nothing in between has to shout."],
  ];
  items.forEach(([h, b], i) => {
    const col = i % 2, row = Math.floor(i / 2);
    L.numRow(s, i + 1, h, b, M + col * 5.85, 2.92 + row * 1.42, 5.5,
      col === 0 ? ACC : C.steel, { subY: 0.33, subH: 0.9 });
  });

  s.addText("This is the difference between a film with your logo on it and a film that is yours.", {
    x: M, y: 5.92, w: CW, h: 0.6, margin: 0, fontFace: F.head, fontSize: 15, bold: true,
    color: ACC, lineSpacing: 21 });
  foot(s, n);
  s.addNotes("Four items, read fast. The detail is the point — it shows you have already thought about how the can gets into the frame without wrecking the film.");
}

/* ══ 11 · DELIVERABLES ═══════════════════════════════════════════════════ */
{
  const s = S(); L.bg(s, C.ink);
  L.kicker(s, "What you walk away with", M, 0.78, ACC);
  L.title(s, "Shot once.\nReleased all year.", M, 1.14, { fontSize: 32, h: 1.35, lineSpacing: 42 });

  const items = [
    ["Full performance film", "The complete live session, start to finish."],
    ["Individual song films", "Each song released on its own schedule."],
    ["Short-form social cuts", "Vertical edits built for Reels, TikTok and Shorts."],
    ["Behind-the-scenes", "The making of it — usually the most-watched cut."],
    ["Portrait & still photography", "A full stills library from the day."],
    ["Teasers & promo material", "Trailers, stills and cutdowns for launch week."],
    ["Additional rooftop moments", "The candid extras that fill the gaps between releases."],
  ];
  items.forEach(([h, b], i) => {
    const col = i % 2, row = Math.floor(i / 2);
    L.numRow(s, i + 1, h, b, M + col * 5.85, 2.75 + row * 0.98, 5.5,
      col === 0 ? ACC : C.steel, { subY: 0.31, subH: 0.46 });
  });
  s.addText("The film is the moment.\nThe library is the year that follows.", {
    x: M + 5.85 + 0.66, y: 5.72, w: 4.9, h: 0.8, margin: 0, fontFace: F.head, fontSize: 14.5,
    bold: true, color: ACC, lineSpacing: 21, valign: "top" });
  foot(s, n);
  s.addNotes("Do not read the list. Say “one shoot, seven deliverables” and move.");
}

/* ══ 12b · THE RETURN — business case ════════════════════════════════════ */
{
  const s = S(); L.bg(s, C.ink);
  L.kicker(s, "The return", M, 0.78, ACC);
  L.title(s, "One production cost.\nNot a media habit.", M, 1.14, { fontSize: 32, h: 1.35, lineSpacing: 42 });

  const rows = [
    ["You stop renting reach", "A campaign ends the day the budget does. This is an asset you own, re-cut and re-release for years — the second year costs nothing and is worth more."],
    ["You reach the people advertising cannot", "Young, mobile-first, ad-avoidant. They skip pre-roll. They do not skip music they like, and they send it to someone."],
    ["It works on the trade, not just the shelf", "A distributor will not remember a price promotion. He will remember that BM made the thing everyone is sending each other — and that is the conversation that wins cooler doors and facings."],
  ];
  rows.forEach(([h, b], i) => {
    L.numRow(s, i + 1, h, b, M, 2.72 + i * 1.16, CW, i === 1 ? C.steel : ACC,
      { subY: 0.33, subH: 0.78, headSize: 16, subSize: 12.5 });
  });

  L.rect(s, M, 6.16, CW, 0.88, C.ink2);
  s.addText("HOW WE WILL KNOW IT WORKED", { x: M + 0.42, y: 6.26, w: 4.2, h: 0.28, margin: 0,
    fontFace: F.head, fontSize: 9.5, bold: true, color: ACC, charSpacing: 2 });
  s.addText("Baseline agreed before launch · 90-day targets for the film and the cuts set jointly at greenlight · brand-recall check in Jordan, before and after · artist-channel posts written into the contract.", {
    x: M + 0.42, y: 6.54, w: CW - 0.84, h: 0.42, margin: 0, fontFace: F.body, fontSize: 11.5,
    color: C.greyL, lineSpacing: 15, valign: "top" });
  foot(s, n);
  s.addNotes("If he asks for a forecast, do not invent one. Say the targets get set against his own baseline at greenlight — a number promised in a pitch is worth nothing to either of us.");
}

/* ══ 12 · LEVELS OF INVOLVEMENT — no figures ═════════════════════════════ */
{
  const s = S(); L.bg(s, C.ink);
  L.kicker(s, "Levels of involvement", M, 0.68, ACC);
  L.title(s, "Three levels of ownership.", M, 1.02, { fontSize: 32, h: 0.62 });

  const tiers = [
    ["PRESENT", "In the film", ["Product integrated across the film", "A set of short-form social cuts", "Brand lockup on the end card", "Stills usage for owned channels"], C.grey, false],
    ["PRESENTED BY", "The film carries your name", ["Everything in Present", "“BM Rooftop” — the property is named", "Category exclusivity (energy drinks) for the season", "The full content library, fully licensed", "First refusal on Season Two"], ACC, true],
    ["THE PLATFORM", "The format is yours", ["Everything in Presented By", "Multi-artist series rights", "A live rooftop activation event", "An on-camera moment with the artist", "The property name held for the life of the partnership"], C.steel, false],
  ];
  tiers.forEach(([name, sub, list, col, hero], i) => {
    const x = M + i * PITCH3, w = CARD3;
    const top = 2.14, h = 3.86;
    L.rect(s, x, top, w, h, hero ? C.ink3 : C.ink2);
    if (hero) s.addText("OUR RECOMMENDATION", { x: x, y: 1.80, w: w, h: 0.28, margin: 0,
      fontFace: F.head, fontSize: 9.5, bold: true, color: ACC, charSpacing: 2, align: "center" });
    s.addText(name, { x: x + 0.4, y: top + 0.30, w: w - 0.8, h: 0.4, margin: 0, fontFace: F.head,
      fontSize: 18, bold: true, color: col });
    s.addText(sub, { x: x + 0.4, y: top + 0.74, w: w - 0.8, h: 0.34, margin: 0, fontFace: F.body,
      fontSize: 12, color: C.grey });
    s.addText(list.map((t, j) => ({ text: t, options: { bullet: true, breakLine: j < list.length - 1 } })), {
      x: x + 0.4, y: top + 1.14, w: w - 0.75, h: h - 1.35, margin: 0, fontFace: F.body,
      fontSize: 11.5, color: hero ? C.white : C.greyL, lineSpacing: 16, paraSpaceAfter: 7,
      bullet: { code: "2022", indent: 14 }, valign: "top" });
  });

  L.rect(s, M, 6.16, CW, 0.62, C.ink2);
  s.addText("We have not put numbers on this yet. If the concept is right for you, tell us which level and we will build the budget to it.", {
    x: M + 0.42, y: 6.16, w: CW - 0.84, h: 0.62, margin: 0, fontFace: F.head, fontSize: 13.5,
    bold: true, color: C.white, valign: "middle" });
  foot(s, n);
  s.addNotes("Pricing comes after interest in the concept, not before it. If he asks directly, say the shape of the budget follows the level and offer to come back within the week — refusing outright twice looks like a game.");
}

/* ══ 14b · WHO IS BUILDING IT ════════════════════════════════════════════ */
{
  const s = S(); L.bg(s, C.ink);
  L.kicker(s, "Who is building it", M, 0.78, C.lime);
  L.title(s, "The people who\nwill actually make it.", M, 1.14, { fontSize: 32, h: 1.35, lineSpacing: 42 });

  const sx = M, sw = 2.88;
  L.stat(s, "+1,000", "talents across\nthe region",  sx + sw * 0, 2.92, sw - 0.25, C.white, { size: 42 });
  L.stat(s, "+50",    "exclusive\ntalents",          sx + sw * 1, 2.92, sw - 0.25, C.lime,  { size: 42 });
  L.stat(s, "+100M",  "combined\nfollowers",         sx + sw * 2, 2.92, sw - 0.25, C.white, { size: 42 });
  L.stat(s, "+300M",  "combined\nreach",             sx + sw * 3, 2.92, sw - 0.25, C.lime,  { size: 42 });

  L.body(s, "Founded in Amman in 2021. A full in-house studio — music videos, brand films, photography and motion — plus exclusive regional talent and event production under one roof. The film, the music, the stills and the rollout are made by the same people, in the same building.",
    M, 4.62, CW, { fontSize: 15, h: 1.12, color: C.greyL });

  L.rect(s, M, 5.92, CW, 0.68, C.ink2);
  s.addText("70+ brands   ·   8+ sectors   ·   20+ media features   ·   No outsourcing, no markup", {
    x: M + 0.42, y: 5.92, w: CW - 0.84, h: 0.68, margin: 0, fontFace: F.head, fontSize: 14,
    bold: true, color: C.white, valign: "middle" });
  L.source(s, "DMS network figures, June 2026.", 6.66);
  foot(s, n);
  s.addNotes("This is the only slide that is about us. Keep it short — capability risk is what a first-time buyer of branded content is actually worried about, and the answer is that nothing leaves the building.");
}

/* ══ 13 · WHY NOW ════════════════════════════════════════════════════════ */
{
  const s = S(); L.bg(s, C.ink);
  L.kicker(s, "Why now", M, 0.78, ACC);
  L.title(s, "The calendar sets this deadline, not us.", M, 1.14, { fontSize: 33, h: 0.8 });

  L.body(s, "This film needs golden hour, warm nights and an open rooftop. Amman gives us that from roughly May through September — and the arrangements, rehearsals and pre-production have to happen before that window opens, not during it.",
    M, 2.16, 10.6, { fontSize: 15, h: 1.0 });

  const steps = [
    ["Greenlight", "Partnership agreed, artist agreement confirmed"],
    ["Development", "Arrangements written and rehearsed"],
    ["Pre-production", "Location, crew, styling, clearances"],
    ["Shoot", "Two nights on the roof, cut as one"],
    ["Post", "Edit, grade, mix and master"],
    ["Rollout", "Film, songs, socials, BTS"],
  ];
  const bw = (CW - 0.5) / 6;
  steps.forEach(([k, v], i) => {
    const x = M + i * (bw + 0.1);
    L.rect(s, x, 3.52, bw, 0.045, i < 2 ? ACC : C.ink3);
    s.addText(k, { x, y: 3.72, w: bw, h: 0.5, margin: 0, fontFace: F.head, fontSize: 12.5,
      bold: true, color: i < 2 ? C.white : C.greyL, lineSpacing: 16, valign: "top" });
    s.addText(v, { x, y: 4.26, w: bw, h: 0.8, margin: 0, fontFace: F.body, fontSize: 10.5,
      color: C.grey, lineSpacing: 14, valign: "top" });
  });

  L.rect(s, M, 5.42, CW, 0.94, C.ink2);
  s.addText("Working backwards from the shoot, a decision this month is the difference between a summer film and a next-year film.", {
    x: M + 0.42, y: 5.42, w: CW - 0.84, h: 0.94, margin: 0, fontFace: F.head, fontSize: 15,
    bold: true, color: C.white, lineSpacing: 21, valign: "middle" });
  L.source(s, "Indicative phasing. Publishing and master licences for all six songs are cleared before the shoot and carried inside the production budget — nothing goes live that BM cannot use. Exact dates confirmed on greenlight.", 6.50);
  s.addNotes("The scarce input is not the weather, it is the artist’s calendar. If he pushes on timing, that is the honest answer.");
  foot(s, n);
}

/* ══ 14 · THE CLOSE ══════════════════════════════════════════════════════ */
{
  const s = S(); L.bg(s, C.ink);
  L.image(s, "img/night_vv.jpg");

  s.addText("BM", { x: M - 0.04, y: 1.10, w: 4.0, h: 0.92, margin: 0, fontFace: F.head,
    fontSize: 54, bold: true, color: C.white, charSpacing: 1, valign: "middle" });
  s.addText("KING OF POWER", { x: M, y: 2.02, w: 5.4, h: 0.32, margin: 0, fontFace: F.head,
    fontSize: 11, bold: true, color: ACC, charSpacing: 3.2 });

  L.statement(s, [
    { text: "One rooftop. One night. Six songs.\n", options: { color: C.greyL, fontSize: 25 } },
    { text: "And one brand that\nwas actually there.", options: { color: C.white } },
  ], M, 3.00, { w: 10.6, h: 2.5, fontSize: 42, lineSpacing: 52 });

  s.addText("Let’s build Season One.", { x: M, y: 5.50, w: 8.4, h: 0.5, margin: 0,
    fontFace: F.head, fontSize: 20, bold: true, color: ACC });

  s.addText("riyal@dmsgroup.me   ·   info@dmsgroup.me   ·   +962 79 730 5151", {
    x: M, y: 6.14, w: 10.4, h: 0.34, margin: 0, fontFace: F.body, fontSize: 12.5, color: C.greyL });
  s.addText("DMS — Disruptive Media Studios  ·  Hijaz Towers, Mecca St. 405, Amman  ·  dmsgroupme.com", {
    x: M, y: 6.50, w: 10.4, h: 0.32, margin: 0, fontFace: F.body, fontSize: 10.5, color: C.grey });
  L.motif(s, "half", "red", 0, 2.30, 0.30, 0.60);
  s.addNotes("Close on their line, not ours. Then stop talking.");
}

pres.writeFile({ fileName: "BM-ROOFTOP-DMS-Noel-Kharman.pptx" })
  .then(f => console.log("built:", f, "· slides:", n));
