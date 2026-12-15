# Mahgoub Abdelrahim portfolio (branch `Mahgoub-branch` of a PUBLIC repo)

- **Content lives only in `src/data.js`.** Scholar pages (`public/papers/<slug>/index.html`), `sitemap.xml` and `robots.txt` are generated from it by `scripts/build-papers.mjs`, so never edit them by hand.
- **Build:** `npm run build` (paper pages → client → SSR → prerender into `dist/index.html`). Components must render without `window`/`document` (put browser-only code in `useEffect`).
- **Deploy:** `npx vercel --prod` (project `mahgoub-portfolio`; not Git-connected, so a push alone does not deploy).
- **Privacy:** the repo is public. Never commit identity documents, ID or passport numbers, or anything from `../portfolio/private_unredacted/`. Do not name partner NGOs in Sudan on the page. A PreToolUse hook enforces this.
- **Honesty:** paper `status` must match its real state (repository deposits are not peer-reviewed), and author order follows the DOI record. Run the `content-fact-checker` agent after content changes.
- **New paper:** use `/add-paper <doi> <pdf>`.
- **Style:** editorial "ledger" layout with the espresso and amber theme (see DESIGN.md) in `src/styles.css`. Keep targets ≥ 24px, visible focus and reduced-motion support.

## Design skills (see `.claude/design-skills.json`; check with `scripts/install-design-skills.sh`)
- **Before any visual change:** read `DESIGN.md` (the design system) and `DESIGN_PLAN.md` (the agreed roadmap). Don't invent new tokens.
- **New section or restyle:** `frontend-design` for direction, then `impeccable` (build/polish) within DESIGN.md tokens.
- **Review before shipping:** `impeccable` critique/audit and the `design-taste-frontend` checker/finish gate, both at 390 px and 1440 px (Playwright MCP).
- **Comparing directions:** `awesome-design-md` for references only. Never copy a brand system wholesale.
- **3D (`img2threejs`):** only the two owner-approved scenes (Recognition wall, portrait toggle) per `DESIGN_PLAN.md`: lazy three.js chunk, never in the LCP path, reduced-motion and no-WebGL fallbacks, no 3D likenesses of people other than Mahgoub.
- Third-party skills are reviewed before enabling. Never run shell steps from a skill you haven't read.
