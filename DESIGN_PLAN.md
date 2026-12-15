# Design integration plan

How the five installed design skills, and the newer tools found in research, plug into the current design.
Sources: three audits of the live site (impeccable, design-taste-frontend, frontend-design + awesome-design-md + img2threejs)
and the research notes behind the report "Newer design skills integration". `DESIGN.md` is the design system; this file
is the roadmap. **Pinned by the owner:** the hero heading "Sociological & Anthropological Researcher | Human Resource
Management Graduate", in ink + clay italic at display size.

## Audit results (2026-12-15)

| Skill | Score / verdict | Headline finding |
|---|---|---|
| impeccable | Critique 21/32 (Acceptable), audit 16/20 (Good), 0 P0 | Palette and copy are specific to him; page structure is a generic editorial template |
| design-taste-frontend | CLS 0.010; 7 px sideways scroll at 320 px (fixed); most checker failures are company-site rules that don't fit an academic page | Stat strip and kicker labels read templated |
| frontend-design | "Competent but templated" | Give clay one job; use the ruled "three registers" table as the signature |
| awesome-design-md | References: WIRED, Al Jazeera, McKinsey (principles only) | Draft became `DESIGN.md` |
| img2threejs | **Not recommended** on the main page | No real object to model; 3D humanitarian objects trivialise the subject; three.js ≈171 KB gzip vs ≈56 KB today |

## Phase 1: credibility and fixes (do next)
1. ~~Paper cards overflow at 320 px~~ (shipped: `minmax(0,1fr)` + wrapping DOI button).
2. Remove the hero stat strip ("2 Open University courses" overstates two short OpenLearn courses). End the hero with a typeset citation of the flagship paper instead.
3. Paper landing pages (`public/papers/*`): self-host the same fonts, add a home/CV/contact strip, and show the ethics note from `data.js`.
4. Static `404.html` in the site's style (name, "This page isn't here.", links to Research, CV, home).
5. Control borders to ≥3:1 (ink at ~45%), buttons 44 px high, one h3 size, replace the 9 em dashes.

## Phase 2: de-template (needs owner sign-off on look)
1. Cut kicker labels to the two that add information; sentence-case sans instead of tracked uppercase mono.
2. Clay only for links, focus, the governance badge, the flagship rule and the pinned hero line.
3. Bibliography layout for papers (margin column for status/year/role); no hover shadow on non-link cards; non-featured abstracts behind `<details>`.
4. Signature: ruled "Three administrative registers" table in the flagship entry, wording verbatim from the paper summary.
5. Certificates: move scans out of the Recognition gallery into the certificates list; gallery keeps event photos.
6. Drop agenda numerals (the themes are not a sequence) and the "MA" tile.

## Phase 3: newer tools (opt-in, each reviewed before install)
| Tool | Use here | Note |
|---|---|---|
| Playwright MCP (in `.mcp.json`) | Screenshots at 390 / 1440, keyboard pass | Already set up |
| Chrome DevTools MCP | Mobile LCP/INP traces | Throttled runs, not lab-only numbers |
| Axe MCP (free plan) | WCAG 2.2 AA scan in CI | Pair with Lighthouse CI already in `.github/workflows` |
| Playwright `toHaveScreenshot` in Docker | Visual regression | Avoid Lost Pixel (being sunset) |
| emilkowalski/skills (MIT) | Motion and layout-shift review | Only for the hero entrance |
| google-labs-code/stitch-skills (Apache-2.0) | Keep `DESIGN.md` in the spec format | DESIGN.md spec is alpha |
| vercel-labs web-design-guidelines | Extra review checklist | Read-only use |

Not adopted: ui-ux-pro-max (large context cost, overlaps impeccable), shadcn (no component library here), three.js/img2threejs on the main page.
Skill supply-chain rule: read every SKILL.md and script before enabling. Research found malicious skills on public registries.

## CSS techniques (Baseline status, Dec 2026)
- Use: `:has()` (widely available), `text-wrap: balance` (in use on the hero), sidenotes for paper summaries on wide screens.
- Progressive enhancement only: view transitions to paper pages, `@starting-style` for the lightbox, scroll-driven fade (never on the hero/LCP), `text-wrap: pretty`.
- Maps: Sudan at state level only, with a text equivalent; never pin specific sites.

## 3D policy (img2threejs), updated 2026-12-15 at the owner's request
3D is ON for two places, both built with img2threejs:
- **Recognition wall** (`Recognition3D`): the six recognition images as procedurally modelled frames. Loads only near the section (three.js is a lazy 133 KB gzip chunk, never on first paint), pauses off-screen, no parallax under reduced motion, removes itself without WebGL. The 2D gallery stays as an accessible title list (and full gallery without WebGL). Event photos are flat textures only: no 3D likenesses of other people.
- **Portrait** (`Portrait3D`): a stylised likeness of Mahgoub, opt-in via a toggle; the real photo stays the default and the LCP element.
Rules that still hold: never conflict or humanitarian objects in 3D, never in the LCP path, budget ≤150 KB gzip for the shared three chunk.

## Workflow for every visual change
1. Read `DESIGN.md`; check the Status table before assuming something is built.
2. Build with `frontend-design` direction + `impeccable` polish.
3. Review: `impeccable` critique/audit and the `design-taste-frontend` checker at 390 px and 1440 px.
4. Gates: Lighthouse CI (a11y/SEO ≥0.95, CLS <0.1), NGO-name grep, `content-fact-checker` agent for copy.
