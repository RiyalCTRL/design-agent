# BM ROOFTOP — handoff brief

For the next AI agent picking this up. Read this before touching anything.

**Deliverable:** `BM-ROOFTOP-DMS-Noel-Kharman.pptx` — 17 slides, client-facing,
approved to send to Defaf Al-Nahrayn Company (DNC).
**Repo:** `RiyalCTRL/design-agent`, branch `claude/noel-carmen-sponsorship-4kdgf9`,
folder `bm-rooftop/`.

---

## 1. Who this is for

**DMS — Disruptive Media Studios** (Amman, founded 2021) is pitching
**BM Energy Drink**, made by **Defaf Al-Nahrayn Company (DNC)**, a Jordanian
family business established 2008 that also makes Matrix Cola.

The pitch: DMS produces **BM ROOFTOP** — a live performance film on an Amman
rooftop with Palestinian-Jordanian singer **Noel Kharman**, her band and a small
choir. Six songs, rearranged, recorded live, cinema-grade. Season One of a
property BM would own.

---

## 2. What the client asked for, in order

These are the actual instructions given during the build. Treat them as standing
requirements, not history.

1. Produce a **short version** of an existing 33-slide deck.
2. **Pricing is discussed only once there is interest in the concept.** No
   figures in the deck.
3. **Talk less about Coca-Cola.** The client's reasoning was sharp and correct:
   you do not pitch a brand by telling it to copy the competitor its own
   customers walked away from.
4. Rebuild for **BM only** — remove Matrix entirely. Rename the property
   **BM ROOFTOP**. Keep Noel Kharman for Season One.
5. A **separate, later deck** will pitch the multi-artist series. Do not build it
   into this one.
6. **Use multiple expert review agents.** Four ran: brand/category strategy,
   narrative/copy, fact verification, design QA. Their surviving findings are in
   `DECISIONS.md`.
7. Add a **business case** slide and a **DMS credentials** slide.
8. Deploy design tooling to **stop dimension/layout errors** recurring.
9. Get the **real BM logo** into the deck — "deploy whatever tools needed."
10. When that failed: **ship the final deck without any logo**, for sending to
    the client.

---

## 3. Hard constraints — do not undo these

| Rule | Why |
|---|---|
| **No pricing anywhere.** | Direct client instruction. The tiers slide closes on "We have not put numbers on this yet. If the concept is right for you, tell us which level and we will build the budget to it." Do not add a range or a "from" price. |
| **No Matrix, no cola.** | This is a BM-only deck. Verified mechanically — zero occurrences of `Matrix`, `cola`, `JOD` in the built file. |
| **No fabricated BM logo.** | A reconstruction was built on request, reviewed, and then **deliberately removed** before the client send. It was wrong in proportion, in the lion's construction, and in the exact red. Do not redraw their mark. |
| **No invented forecasts.** | The business case states *how success is measured* — baseline before launch, 90-day targets set jointly at greenlight, brand-recall check in Jordan, artist-channel posts in the contract. It promises no view counts. Do not add any. |
| **Coca-Cola stays demoted.** | It appears only as market evidence, never as a playbook to copy. |

---

## 4. The argument, and why it is shaped this way

Spine, in order:

> It is already on the can. **KING OF POWER.**
> Power is not a claim you print. It is a claim you prove in public.

Then: nobody buys energy drinks for the taste → the category has always sold what
the energy is *for* → **Red Bull Music Academy ran 21 years and shut in 2019** →
*"If it was that valuable, why did Red Bull close it?"* → you have the can, not
the room where the promise is proven → Noel → the film → **the set is built to
climb, so is the drink** → integration → deliverables → the return → three levels
of ownership → who is building it → why now → close.

Three load-bearing pieces:

- **Slide 2 and slide 7 are setup and payoff.** "prove in public" / "where the
  promise is proven" is a deliberate callback. Do not rewrite one without the other.
- **Slide 6 exists to kill one objection.** RBMA closing is the deck's best fact
  *and* its strongest counter-argument. Slide 6 names the objection in the
  client's own words and answers it: RBMA was a **school** — new host city each
  year, flights per intake, a global radio station, studio time per participant.
  BM Rooftop is only the part anyone watched. Delete this slide and the hole reopens.
- **Slide 10 is the creative hinge.** The set climbs from sunset through night;
  BM owns everything after the light goes. The film's structure and the product
  truth are the same shape — that is why it is BM's film and not a generic one.

---

## 5. Verified facts — do not regress these

Each was **wrong in an earlier build** and is checkable in the room in seconds.

| Was | Verdict | Now |
|---|---|---|
| "Monster — no artist development platform of its own" | **False.** Monster Energy Outbreak Tour since 2011; caught Post Malone, Kendrick Lamar, 21 Savage pre-breakout | "Its music play is a US club-and-theatre touring circuit. Nothing built for this region." |
| "No energy drink anywhere in the region runs a music platform. Not one." | **False.** Red Bull SoundClash ran Cairo (again May 2024), Beirut, Dubai | "…owns a music platform. There are one-off events. There is no format anyone can name." |
| Boiler Room £6.06M | Stale — 2021 DICE price; resold to Superstruct for **£25M in 2025** | `£25M`, "Sold twice in four years" |
| Tiny Desk "2B+ views" | Stale — passed **4 billion** (NPR, Oct 2025) | `4B+` |
| "not **bought** with media money" | Contradicted the sale price directly above it | "not **built** with media money" |
| "Red Bull… nothing has replaced it" | Attackable absolute | Academy + Radio Oct 2019, global studios by 2020, record label 2025. "It has not rebuilt any of it." |

**Safe to present:** RBMA founded 1998 Berlin, closed 31 Oct 2019 (21 years);
alumni Flying Lotus, Nina Kraviz, Black Coffee; lecturers Björk, Questlove, Iggy
Pop; XL Energy Jordan's "Fun Music Friends"; COLORS 3.4B+; "King of Power"
confirmed on-pack (retail listings, DNC product page, Arabic **ملك الطاقة**).

**Noel's numbers are deliberately conservative.** Her own site headlines "34M+"
as a *channel* total while third-party trackers show ~190M. Claiming "35M+ on one
song" beside that reads as inflation. The deck uses `30M+` and drops an uncitable
"2M views/month" entirely. Do not inflate these.

**The animal is a lion,** not the wolf some retail copy says — BM's own Instagram:
*"طلع الأسد الي جواك مع ملك الطاقة"* (bring out the lion inside you). The deck
never names it; say lion if asked.

---

## 6. Still open — needs the client, not code

1. **BM brand kit.** No official artwork exists anywhere reachable. See §8.
2. **Is Noel attached?** Signed, optioned, or interested? The deck says "artist
   agreement confirmed at greenlight," which holds either way. Do not upgrade
   that wording without confirmation.
3. **Audience composition.** BM is male-skewed, mass-market. Noel likely skews
   female and diaspora. Follower counts are in; the overlap is not. Needs her
   management — **do not estimate demographic splits.**
4. **Music rights.** Six songs, some likely covers. Slide 15 commits to clearing
   publishing and master licences before the shoot, inside the production budget.
   Most likely deal-killer at legal review; keep it visible.
5. **Arabic version.** The deck argues BM should own *Arab* music and is entirely
   in English. Worth costing.
6. **Imagery reads Western.** Frames come from the client's own
   `Live_performance.docx` brief but read more Brooklyn than Amman. A
   "reference imagery only" disclaimer is on the idea slide. Amman-specific
   references would sell the look better.

---

## 7. Build and QA

```bash
npm install && node build-bm.js
soffice --headless --convert-to pdf BM-ROOFTOP-DMS-Noel-Kharman.pptx
python3 tools/checkgeom.py BM-ROOFTOP-DMS-Noel-Kharman.pptx
```

`tools/checkgeom.py` exits non-zero on real defects and **must stay green**. It
was written after two bugs shipped:

- A 16:9 photo dropped into a portrait box, stretched **2.07× vertically**.
  pptxgenjs stretches to whatever `w`/`h` you give it and never warns. Use
  `tools/fitimage.py` to pre-crop to the target box aspect.
- Full-width bands set to `w: 11.0` while the card grid resolves to **12.433** —
  a 0.53in ragged right edge on six slides. All bands now derive from `CW`.

Layout constants: canvas 13.333 × 7.5in, `M = 0.9`, `CW = 11.533`. Footer at
`y = 7.0`; citations top out at 6.50, closing bands bottom at 6.62. Apostrophes
are typographic (`’`) deck-wide — a straight quote renders as a vertical tick.

Current state: **0 geometry issues**, `validate.py` all passed.

---

## 8. Environment note that will save you time

The BM can was supplied as an **inline paste**, not an attached file. It is
visible in the conversation but was never written to disk, so no extraction tool
could touch it. Everything else was checked and is genuinely empty:

- Web — egress proxy blocks every host tried (DNC's site, Wikipedia, Instagram, Facebook)
- Google Drive — no BM assets; the `LOGOS` folder is Gala variants only
- Gmail — a DNC meeting-minutes attachment exists but the connector has no
  attachment-download tool
- The client brief, the DMS credentials PDF, the filesystem — nothing

**To get the real logo:** have the client drop it in **Google Drive** (proven —
PNGs were pulled from Drive successfully in this session) or **attach it as a
file** the way `Matrix_Guide_line.pdf` was attached, which landed on disk and
vector-extracted cleanly.

`brand/` already holds the **Matrix** assets, vector-extracted from the official
guideline: full lockup, reversed white, Arabic tagline كولا على مزاجك in three
line arrangements, and the X pattern. Palette: field blue `#0066B3`, logo blue
`#14469D`, red `#ED1C24`. Not used by this deck — kept for the Matrix work.

---

## 9. Next deliverable

A **separate deck pitching the multi-artist series**. Groundwork is already laid
and should be kept: "Season One" throughout, and The Platform tier carries
multi-artist series rights plus first refusal on Season Two.

---

## 10. Palette

Black ground, BM red accent, white and steel type. DMS lime survives only on the
DMS wordmark.

| Token | Hex | Use |
|---|---|---|
| `ink` / `ink2` / `ink3` | `0A0A0C` / `16161A` / `232329` | ground, cards, hero card |
| `red` | `ED1C24` | BM red — every section marker |
| `steel` | `C9CFDA` | can silver |
| `white` / `grey` / `greyL` | `FFFFFF` / `9AA0A8` / `C9CFDA` | type |

Also read `DECISIONS.md` in this folder — it records why individual lines are
worded the way they are, so a fresh pass does not "fix" something deliberate.
