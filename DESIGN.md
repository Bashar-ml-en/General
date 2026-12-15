---
version: 1.0
name: Mahgoub-Abdelrahim-research-portfolio
description: Editorial "working paper" system for an early-career researcher in the sociology and anthropology of governance in wartime Sudan. Warm paper, ink text, one serif voice for narrative, one sans voice for structure, mono only for citation identifiers. Restrained, credible, WCAG 2.2 AA.
# Values below are the SHIPPED tokens (src/styles.css). Proposed changes are listed in the
# "Status" table in the body, never in this frontmatter.
colors:
  paper: "#f4f1ea"
  paper-2: "#e9e4d8"
  card: "#faf8f3"
  ink: "#1a1d1f"
  ink-2: "#3d4245"
  muted: "#565b5e"
  clay: "#1f5f5b"
  clay-soft: "#287570"
  ledger: "#8a5a22"
  ochre: "#b0763a"
  rule: "rgba(28, 26, 22, 0.14)"
  rule-strong: "#7d7466"
  on-ink-accent: "#e3b877"
  on-ink-body: "#c9d6d3"
  on-ink-muted: "#a9bfbb"
  on-ink-strong: "#e7e0d2"
  on-ink-meta: "#c9bfae"
typography:
  display-hero:
    fontFamily: "'Source Serif 4', Georgia, 'Times New Roman', serif"
    fontSize: "clamp(2.5rem, 5vw, 4.35rem)"
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: "-0.025em"
  display-section:
    fontFamily: "'Source Serif 4', Georgia, serif"
    fontSize: "clamp(2rem, 4.2vw, 3.2rem)"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  heading-feature:
    fontFamily: "'Source Serif 4', Georgia, serif"
    fontSize: "clamp(1.45rem, 2.4vw, 1.95rem)"
    fontWeight: 500
    lineHeight: 1.22
  heading:
    fontFamily: "'Source Serif 4', Georgia, serif"
    fontSize: "1.3rem"
    fontWeight: 500
    lineHeight: 1.22
  venue:
    fontFamily: "'Source Serif 4', Georgia, serif"
    fontSize: "0.98rem"
    fontStyle: italic
    fontWeight: 400
  lede:
    fontFamily: "'IBM Plex Sans', ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.05rem, 1.5vw, 1.2rem)"
    fontWeight: 400
    lineHeight: 1.65
  body:
    fontFamily: "'IBM Plex Sans', ui-sans-serif, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.65
  button:
    fontFamily: "'IBM Plex Sans', ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 500
    lineHeight: 1.2
  kicker:
    fontFamily: "'IBM Plex Mono', ui-monospace, Menlo, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    letterSpacing: "0.14em"
    textTransform: uppercase
  identifier:
    fontFamily: "'IBM Plex Mono', ui-monospace, Menlo, monospace"
    fontSize: "0.78rem"
    fontWeight: 400
    letterSpacing: "0.02em"
rounded:
  base: 3px
  badge: 2px
  pill: 999px
  circle: 50%
spacing:
  wrap: 1180px
  gutter: "clamp(20px, 4vw, 40px)"
  section: "clamp(72px, 10vw, 128px)"
  section-head-gap: "clamp(36px, 5vw, 56px)"
  grid-gap: "clamp(24px, 3vw, 40px)"
  card-padding: "clamp(22px, 3vw, 36px)"
components:
  button-primary: { background: ink, color: paper, hover: clay, rounded: base, minHeight: 44px }
  button-secondary: { border: ink, color: ink, hover: "ink fill", rounded: base, minHeight: 44px }
  button-ghost: { border: rule-strong, hover: "ink border + card fill", rounded: base, minHeight: 36px }
  button-on-ink: { background: paper, color: ink, hover: clay-soft, rounded: base }
  chip: { border: rule-strong, pressed: "ink fill", rounded: pill, minHeight: 38px }
  badge: { fill: "topic colour", color: paper, rounded: badge }
  paper-entry: { surface: card, border: rule, featuredTopRule: "3px clay", rounded: base }
  nav: { background: "paper @ 90% + blur", border: rule, height: 64px, active: "2px clay underline" }
---

## 1. Visual theme & atmosphere
A researcher's page that reads like a well-set working paper, not a product site. The subject is
how communities are governed through *documents* (registers, rosters, referral records) when the
state withdraws, and the design takes its one signature from that: ruled, ledger-like structure,
typeset citations and honest status labels. No imagery of conflict, no maps, no field-notebook props:
the research is document-based (see the positionality statement), not fieldwork.

References (principles only, no brand assets): WIRED (serif narrative / sans structure; hairlines
over shadows), Al Jazeera (accent as marker with one meaning; flat, ruled surfaces), McKinsey
(lighter weight at larger size; a single dark band as punctuation; strict spacing ladder).

### Status: shipped vs proposed
| Area | Shipped today | Proposed (not built) |
|---|---|---|
| Clay role | links, focus, hero title second line, kickers, agenda numerals, badges, timeline dots, nav underline, selection | links, focus ring, governance badge, flagship rule only |
| Hero h1 | the owner's title: "Sociological & Anthropological Researcher" (ink) + "Human Resource Management Graduate" (clay italic), serif 500 | **Pinned by the owner (2026-12-15). Do not change.** |
| Labels | uppercase tracked mono (`kicker`, `exp-group`, table heads, badges) | sentence-case Plex Sans 500, muted; omitted when restating the h2 |
| Mono | dates, roles, captions, contact labels, codes, DOIs | DOI, BibTeX, table dates only |
| Hero end | 4-stat band | flagship citation slip |
| Paper entry | two-column card, hover shadow | bibliography layout (margin column + main column), border-only hover |
| Flagship | summary paragraph | plus "three registers" ruled table |
| Brand mark | "MA" ink tile | name only |
| Portrait | offset outline frame, mono caption | no frame, sans caption |
| Timeline dot | clay | ink |
| Fonts | Serif 400i/500/500i, Sans 400/500/600, Mono 400/500 fetched | + Serif 400 (h1); − Sans 600; − Mono 500 (set `.btn.mono` to 400 first) |
| Dark-band tints | hard-coded hexes | tokenised as `on-ink-*` |
| Control borders | `rule-strong` ≈2.0:1 | ≈3:1 (ink at ~45%) |
| 404 | Vercel default | static branded `404.html` |
| Paper cards ≤320px | `minmax(0,1fr)` columns, wrapping DOI button (no sideways scroll) | n/a (shipped 2026-12-15) |

## 2. Color palette & roles


**Current theme, "Espresso with amber glow" (owner choice, 2026-12-15).** Supersedes the dark green theme below. paper #22170f, paper-2 #2b1e14, card #33241a, ink #f3ece4, ink-2 #d8ccbf, muted #b3a596, clay #e0b57a (amber accent), clay-soft #ecc896, ledger #d99a7a (terracotta), ochre #e0b57a, rule-strong #8a7663, contact #140d08. Text pairs ≥6.2:1; dark text on accent fills ≥7.4:1. Orbit dots glow #ffcf8a and #ffe2b0.

**Earlier theme, "Dark green with glowing orbit" (owner request, 2026-12-15).** Supersedes the ivory palette below (kept as history). Tokens are inverted, names unchanged: paper #0d221f (canvas), paper-2 #12302b, card #163631, ink #eef3ef (text), ink-2 #c9d6d1, muted #9fb3ad, clay #6fcfbf (light teal accent), clay-soft #8fdccf, ledger #e3b877 (light ochre), ochre #d9a35b, rule-strong #6b8a83. Every text pair is ≥5.9:1, and dark text on the accent fills ≥8.9:1. The orbit field draws glowing mint and amber points with additive blending. Contact band #061210. Print falls back to black on white with the dark teal accent.

**Earlier palette, "Ivory and deep teal" (owner choice, 2026-12-15).** Supersedes the register and mirror colours below, which are kept as history. Token names stay the same so components need no change: `clay` now holds the teal accent and `ledger` the dark ochre.

| Token | Hex | Role | Contrast |
|---|---|---|---|
| paper | #f4f1ea | ivory canvas (mirror layer now ivory: #f8f6f0 / #f4f1ea / #ebe6db) | n/a |
| paper-2 | #e9e4d8 | alternate band | muted 5.42:1, teal 5.82:1 |
| card | #faf8f3 | glass cards | muted 6.48:1 |
| ink | #1a1d1f | text, primary button | 15.0:1 on paper |
| ink-2 | #3d4245 | body on cards | 8.02:1 on paper-2 |
| muted | #565b5e | metadata, intros | 6.10:1 on paper |
| clay (teal) | #1f5f5b | title second line, links, focus, governance badge | 6.54:1; paper on teal 6.54:1 |
| clay-soft | #287570 | hover fill | paper on it 4.81:1 |
| ledger (dark ochre) | #8a5a22 | economy badge, text-safe secondary | 5.22:1 |
| ochre | #b0763a | decoration only: logo bar, timeline dots, availability dot | 3.39:1 (not for text) |
| rule-strong | #7d7466 | control borders | 4.08:1 / 3.63:1 on paper-2 |
| contact band | #173a38 → #0e2423 | dark teal | paper 12.5:1, #e3b877 6.3:1+ |

Earlier palette "Register and ruled ink" (2026-12-15): warm register paper (Munsell 10YR 9.5/1 = #f5f0e9, the soil-colour notation used in archaeology and anthropology) with the red and blue ruling of ledger books. Chosen from the report "Portfolio colours for social researcher"; ledger blue replaced sage so clay and the secondary stay distinct for red-blind readers.

**Mirror surface (owner request, 2026-12-15):** the page background is a fixed warm-silver mirror (`--mirror-1/2/3` = #eeece8 / #dcd9d3 / #cfcbc4) with diagonal sheen, a pointer-following highlight (fine pointers only, off with reduced motion) and bevelled edges. Cards are frosted glass (`--glass`, white top edge, soft shadow; opaque fallback without backdrop-filter). The portrait reflects in the mirror (`-webkit-box-reflect`, decorative). Contact is smoked mirror. `--rule-strong` darkened to #6e6455 to keep 3:1 on silver. Print turns all of it off. Ink, clay and ledger are unchanged; every text pair stays ≥4.5:1 across the silver range.

| Token | Hex | Role (shipped) | Contrast |
|---|---|---|---|
| paper | #f5f0e9 | canvas | n/a |
| paper-2 | #e8dfc8 | alternate band (Research, Training) | muted 5.72:1, clay 5.57:1 |
| card | #fbf8ef | paper / note / training surfaces | muted 6.76:1 |
| ink | #1f1a15 | text, primary button, contact band | n/a |
| ink-2 | #3b342b | body on cards | 9.05:1 on paper-2 |
| muted | #5a5044 | metadata, intros | 6.36:1 on paper |
| clay | #9e2f1f | accent (see Status for proposed narrowing) | 6.20:1 on paper |
| clay-soft | #b23a26 | hover fill for the paper button on ink | 4.62:1 vs paper text |
| ledger | #2b4a6f | economy badge, availability dot | 8.40:1 |
| rule-strong | ink @ 32% | control borders | ≈2.0:1 (below 1.4.11 3:1; labels carry identity) |
| on-ink-accent | #e08f72 | kicker, link hover, focus on ink | 6.90:1 on ink |
| on-ink-muted | #b4aa97 | labels, footer on ink | 7.56:1 |
| on-ink-body | #cfc6b5 | intro on ink | 10.26:1 |

Rules: topic colour is information (governance = clay, economy = sage, quant = ink). Badge text is
status and badge colour is topic, so explain the colour via the filter chips. Check every new
pairing: ≥4.5:1 text, ≥3:1 large text and UI boundaries.

## 3. Typography rules
Self-hosted @fontsource, latin subset, `font-display: swap`. Hierarchy in frontmatter.
- Serif carries what a reader would cite: titles, venues, organisations. Sans carries what a reader would click.
- Sentence case. (Proposed: no uppercase tracking anywhere.)
- No coloured or italic accent phrase inside a headline, **except the hero title, which the owner pinned**.
- Measures: lede ≤58ch, section intro ≤62ch, paper summary ≤68ch (proposed).
- Italic serif only for venues, organisations and titles cited in running text.

## 4. Component stylings
- **Nav**: sticky translucent paper, hairline bottom, 2px clay underline on the active section, ink CV button; collapses to a "Menu" toggle at ≤1020px.
- **Buttons**: primary (ink), secondary (ink outline), ghost (cite actions), on-ink (paper). Hover lifts 1px. Internal CTAs: no arrow (proposed); external links keep ↗.
- **Status badge**: topic-coloured fill, paper text, 2px radius.
- **Paper entry**: card surface; featured variant has a 3px clay top rule; actions PDF / DOI / Cite (APA) / BibTeX with a polite live-region confirmation; `:target` shows a clay ring.
- **Agenda**: three ruled columns, h3, body, link. (Proposed: no 01/02/03 numerals; the items are parallel themes.)
- **Notes** (positionality, organisations → society) and **training cards**: card surface, 3px radius.
- **Timeline**: ruled list, dot marker, date/place label, serif title, italic organisation. Partner NGO appears only as "UN-registered women's empowerment NGO (name withheld for safety)".
- **Filters**: pill chips with counts, `aria-pressed`.
- **Certificates**: `<details>` + table with caption; stacks below 560px.
- **Gallery + lightbox**: 4:3 thumbs; `<dialog>` with arrows/escape and focus return.
- **Contact band**: ink background with on-ink tints, CV download on a paper button, footer inside the band.
- **Register table** (proposed): inside the flagship entry; `<table>` with caption "Three administrative registers"; rows Water allocation / distributive authority, Educational record-keeping / substitute civil registry, Protection referral / shadow justice (verbatim from the paper summary). Hairline rows, 2px ink left rule, serif first column, muted second.
- **Citation slip** (proposed): hero block ruled top and bottom; status + venue, serif title, "Sole author", DOI, Read/Cite actions.
- **404** (proposed): static; name, "This page isn't here.", links to Research, CV, home. No illustration required.

## 5. Layout principles
- Container 1180px, fluid gutter, section padding `clamp(72px,10vw,128px)`; left-aligned throughout.
- Order: Hero → Research agenda → Research → Experience → Training → Recognition → Contact.
- Hero: 1.35fr / 0.65fr grid, copy left, portrait right, aligned to the bottom.
- Paper entries (proposed): ~180px margin column for status/year/role + main column for title → authors → venue → summary → keywords → actions.

## 6. Depth & elevation
Flat. Separation by hairlines, tone steps (paper → paper-2 → card) and the single ink band. Shipped
exception: a soft hover shadow on `.paper` (proposed: remove, border change only).

## 7. Do's and don'ts
Do: real content only; status labels match the DOI record; author order follows the DOI; ruled
structure as the signature; partner NGO unnamed in copy, alt text, captions, file names and metadata.
Don't: colour or italicise a phrase inside any headline other than the pinned hero title; set small achievements in big numerals;
add tracked uppercase labels, middle-dot meta strings or numbered markers on non-sequences; add
conflict imagery, maps or fieldwork props; add shadows or gradients outside the 3D scenes; add 3D anywhere except the two owner-approved scenes in DESIGN_PLAN.md.

## 8. Responsive behavior
- Breakpoints: 1020px (nav collapses; agenda one column; skills 2-up; gallery 2-up), 820px (hero, papers, split, experience, training, contact all one column; stats 2-up; portrait max 380px), 560px (16px body; skills and gallery 1-up; certificate table stacks; contact rows stack; footer stacks).
- Targets: buttons 44px, small buttons 36px, chips 38px, nav toggle 40px, inline cert links 24px (all ≥ WCAG 2.5.8).
- Images carry width/height; the portrait is preloaded only at ≥821px, where it is the LCP element.
- Motion: one hero entrance (`rise`, 0.7s, 60ms stagger); `prefers-reduced-motion` removes all animation, transitions and smooth scroll.
- Budgets: LCP ≤2.5s, CLS <0.1; JS ≈56 KB gzip today; any addition >10 KB gzip needs a written reason.

## 9. Agent prompt guide
"Paper #f5f0e9, ink #1f1a15, muted #5a5044; clay #9e2f1f only for links/focus/governance; sage
#2b4a6f for political economy. Source Serif 4 for titles and venues, IBM Plex Sans for everything
clickable, Plex Mono only for DOIs. Sentence case. Hairlines, not shadows. 3px radius. Real content
from src/data.js only; never name the partner NGO. Check the Status table before assuming a
proposal is built."
