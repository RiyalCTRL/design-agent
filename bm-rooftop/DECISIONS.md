# BM ROOFTOP — decisions log

Why the deck is the way it is. Written so a session with no prior context does not
"fix" something that was deliberate. Everything below was verified or argued in the
session that produced the deck.

---

## 1. It is BM-only. Matrix is not in it.

DNC makes both Matrix Cola and BM Energy. An earlier version pitched both together.
The current deck is **BM alone** — no Matrix logo, no cola, no two-brand play.
Verified mechanically: zero occurrences of `Matrix`, `cola`, `JOD` in the built file.

Do not reintroduce Matrix "for completeness."

## 2. Coca-Cola is demoted on purpose.

An earlier Matrix-facing draft leaned on Coke Studio ~15 times. That framing was wrong
in two ways, and both apply here:

- It casts the client as a **follower** of a brand its own customers walked away from.
- For an energy drink it is the wrong category entirely.

Coca-Cola now appears essentially nowhere. The evidence slide uses **Red Bull Music
Academy** instead — same category, no subordination.

## 3. The spine is BM's own can line.

> It is already on the can. **KING OF POWER.**
> Power is not a claim you print. It is a claim you prove in public.

"King of Power" is confirmed on-pack (retail listings, DNC product page, and the
brand's Arabic posts as **ملك الطاقة**).

The second line was originally *"something people feel in a room."* Changed because it
is a truism nobody would contest, and because it duplicated slide 7's job. As written
now, slide 2 states the principle and slide 7 states BM's specific gap — setup and
payoff, with "prove/proven" as the deliberate callback. Do not revert.

## 4. Slide 6 exists to kill one objection.

The deck's hero fact (Red Bull ran a music platform for 21 years, then closed it) is
also the strongest argument *against* the pitch: *the richest brand in the category ran
the numbers and quit.*

Slide 6 names that objection in the client's own words and answers it: RBMA was a
**school** — a new host city each year, flights and accommodation per intake, a global
radio station, studio time per participant. BM Rooftop is the only part anyone
watched. The output, without the institution.

Removing this slide re-opens the hole.

## 5. Fact-check corrections — do not regress these

Each of these was wrong in an earlier build and is checkable in the room in seconds.

| Claim as first written | Verdict | Now |
|---|---|---|
| "Monster — no artist development platform of its own" | **False.** Monster Energy Outbreak Tour since 2011; caught Post Malone, Kendrick Lamar, 21 Savage pre-breakout | "Its music play is a US club-and-theatre touring circuit. Nothing built for this region." |
| "No energy drink anywhere in the region runs a music platform. Not one." | **False.** Red Bull SoundClash has run in Cairo (again May 2024), Beirut, Dubai | "…owns a music platform. There are one-off events. There is no format anyone can name." |
| Boiler Room £6.06M | Stale — that was the 2021 DICE price; resold to Superstruct for **£25M in 2025** | `£25M`, "Sold twice in four years" |
| Tiny Desk "2B+ views" | Stale — passed **4 billion** (NPR, Oct 2025) | `4B+` |
| "None of these were **bought** with media money" | Self-contradicting: sat directly under a sale price | "…**built** with media money" |
| "Red Bull closed the Academy… nothing has replaced it" | Attackable absolute | Academy + Radio Oct 2019, global studios by 2020, record label 2025. "It has not rebuilt any of it." |

**Confirmed and safe to present:** RBMA founded 1998 Berlin, closed 31 Oct 2019 (21
years); alumni Flying Lotus, Nina Kraviz, Black Coffee; lecturers Björk, Questlove,
Iggy Pop; XL Energy Jordan's "Fun Music Friends"; COLORS 3.4B+.

**Noel's numbers were deliberately made conservative.** Her own site headlines "34M+"
as a *channel* total while third-party trackers show ~190M; asserting "35M+ on one
song" next to that reads as inflation. The deck uses `30M+` (the figure multiple
sources support) and drops an uncitable "2M views/month" entirely.

**The animal is a lion,** not the wolf some retail copy claims — BM's own Instagram:
*"طلع الأسد الي جواك مع ملك الطاقة"* (bring out the lion inside you). The deck never
names it, so nothing depends on this, but say lion if asked.

## 6. No pricing. This is a client instruction.

No figures anywhere. The tiers slide closes on:

> We have not put numbers on this yet. If the concept is right for you, tell us which
> level and we will build the budget to it.

Investment is discussed **only once there is interest in the concept**. Do not add a
range, a "from" price, or a budget band to this deck.

Related: "cheap to make" was cut from slide 4. Telling the client the format is cheap
one slide before declining to price it anchors them low and guarantees a flinch.

## 7. "OUR RECOMMENDATION", never "MOST CHOSEN"

This is Season One of a property that has never existed. "Most chosen" invites *chosen
by whom?* and there is no answer — fake social proof that retro-discounts every other
claim. Flagged independently by three reviewers.

The rights ladder was also untangled: first-refusal-on-Season-Two sat *below* perpetual
rights, which made it meaningless. First refusal now lives at Presented By; The
Platform holds the name "for the life of the partnership." Category exclusivity is
scoped to **energy drinks** — leave it defined or their lawyer defines it.

## 8. Tone: they make the product and are paying for the film

An earlier draft told a manufacturer his liquid was a "Commodity… including yours and
including theirs," and that brands are only *let into* rooms on the artists' terms.
Both softened. The deck talks to the owner as a peer; it does not lecture him about
his own category or his own access.

## 9. Two design bugs that shipped — hence `tools/`

- **A 16:9 photo in a portrait box** on slide 8, stretched 2.07× vertically. Fixed by
  pre-cropping via `tools/fitimage.py`. Never place raw imagery into a box whose
  aspect you have not matched.
- **Full-width bands set to `w: 11.0`** while the card grid resolves to 12.433 — a
  0.53in ragged right edge on six slides. All bands now derive from `CW`.

`tools/checkgeom.py` gates both, plus footer collisions and multi-line overflow. Run
it after every build. Current state: **0 issues**, and the pptx skill's own
`validate.py` passes.

Also deck-wide: apostrophes are typographic (`’`), not ASCII. A straight quote in
Poppins renders as a vertical tick and reads as unstyled default text.

## 10. Slide 9's image has no scrim — this was tested

Two attempts to improve contrast on "The Idea" both made it worse: a banded scrim
showed hard edges, and a uniform veil erased the image on an already-veiled source.
The current state is deliberate. If contrast must improve, re-grade the source asset
rather than overlaying a rectangle.

---

## Open items — need the client, not a code change

1. **BM logo.** Never arrived as a file, only as an inline paste. There is no lion
   anywhere in the deck and that is correct — do not redraw or approximate their mark.
2. **Is Noel attached?** Signed, optioned, or interested? The deck says "artist
   agreement confirmed at greenlight," which is safe either way. Do not upgrade that
   wording without confirmation.
3. **Audience composition.** BM is male-skewed and mass-market; Noel likely skews
   female and diaspora. Follower counts are in, overlap is not. Needs her management —
   do not estimate demographic splits.
4. **Music rights.** Six songs, some likely covers. Slide 14 commits to clearing
   publishing and master licences before the shoot, inside the production budget. This
   is the most likely deal-killer at legal review; keep it visible.
5. **Arabic version.** The deck argues BM should own *Arab* music and is entirely in
   English. Worth costing.
6. **Imagery.** Frames come from the client's own `Live_performance.docx` brief, but
   read as Western rather than Amman. The "reference imagery only" disclaimer is on
   slide 9. Amman-specific references would sell the look better than the paragraph does.

## 11. The business case and credentials slides were added late, on request

The deck ran 15 slides without them. Two gaps were raised in review and left open
deliberately for a *short* deck, then added when the client asked:

- **Slide 13, "The return."** Deliberately carries **no forecast**. Targets get set
  against BM's own baseline at greenlight, not promised in a pitch — inventing a view
  count would be the same class of error as the Monster claim. If asked for a number,
  the speaker note says to decline and explain why.
- **Slide 15, "Who is building it."** Capability risk is usually a bigger blocker than
  price for a first-time buyer of branded content. Figures are DMS network figures,
  June 2026, carried over from the long deck. It is the one slide that uses DMS lime
  rather than BM red — a deliberate beat before returning to the client's colour.

## Next deliverable

A separate deck pitching the multi-artist **series**. Season One framing and The
Platform tier's "multi-artist series rights" already seed it — that groundwork is
intentional, so keep it when the series deck is written.
