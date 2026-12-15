# Mahgoub Abdelrahim portfolio (branch `Mahgoub-branch` of a PUBLIC repo)

- **Content lives only in `src/data.js`.** Scholar pages (`public/papers/<slug>/index.html`), `sitemap.xml` and `robots.txt` are generated from it by `scripts/build-papers.mjs`, so never edit them by hand.
- **Build:** `npm run build` (paper pages → client → SSR → prerender into `dist/index.html`). Components must render without `window`/`document` (put browser-only code in `useEffect`).
- **Deploy:** `npx vercel --prod` (project `mahgoub-portfolio`; not Git-connected, so a push alone does not deploy).
- **Privacy:** the repo is public. Never commit identity documents, ID or passport numbers, or anything from `../portfolio/private_unredacted/`. Do not name partner NGOs in Sudan on the page. A PreToolUse hook enforces this.
- **Honesty:** paper `status` must match its real state (repository deposits are not peer-reviewed), and author order follows the DOI record. Run the `content-fact-checker` agent after content changes.
- **New paper:** use `/add-paper <doi> <pdf>`.
- **Style:** editorial "field journal" design tokens in `src/styles.css`. Keep targets ≥ 24px, visible focus and reduced-motion support.
