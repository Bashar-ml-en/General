# Portfolio plan: Mahgoub Osman Mahgoub Abdelrahim

**Goal:** a research portfolio that supports applications for MA/PhD study in sociology and anthropology, research assistantships, and humanitarian or policy research roles. It should make his research fit, writing and methods obvious within about 30 seconds.

**Branch:** `Mahgoub-branch` of `Bashar-ml-en/General` (a standalone app, matching `Alhassan-branch` and `Mosab-branch`).
**Hosting:** a dedicated Vercel project (`mahgoub-portfolio`), kept separate from the existing `omer-hr-portfolio` project.

---

## 1. Assessment of the source folder

| What exists | Count | Use on the site |
|---|---|---|
| Papers (SSRN, Zenodo, Research Square, JHRM) | 4 PDFs, all with DOIs | Core of the site: one Scholar landing page per paper |
| Formal CV | 1 PDF | Download in the nav, hero and contact sections |
| OpenLearn social science statements | 2 | Highlighted as social science training |
| Coursera and AIU certificates | 6 | Collapsed table with Verify links (secondary) |
| Award certificates (Hult Prize, Social Business) | 2 PNG | Recognition gallery |
| Event and portrait photos | 5 | Hero portrait and gallery |
| SushiVid internship letter | 1 | **Excluded: contains a passport number** |
| `Research and Publications.docx` | 1 | Superseded by the papers' own metadata |

**Narrative.** A BBA (HRM) graduate with 7× Dean's List, moving into the sociology and anthropology of governance in wartime Sudan. His sole-authored SSRN paper is the strongest asset. The two ML papers show quantitative range.

## 2. What the research says (and what we did about it)

The full report is in `reports/Academic research portfolio methods.md`, in the local working folder.

| Finding | Decision on the site |
|---|---|
| Committees score research fit, writing and research capacity. The website supports the application; it is not formally reviewed. | The hero leads with a research question, not a degree. A three-point research agenda links to the paper behind each point. |
| Junior researchers should keep content conservative, with 5–6 menu items. | Six sections: Agenda, Research, Experience, Training, Recognition, Contact. |
| Label publication status honestly; a Zenodo DOI is not peer review. | Every paper carries a status badge (working paper, research report, preprint under review, peer-reviewed article) and an honest role line. |
| Generic MOOC certificates distract academic readers. | OpenLearn social science training is shown prominently. Coursera and AIU certificates sit in a collapsed table. |
| In Sudan, aid workers face smears, surveillance and attacks, so anonymise partners by default. | The partner NGO is **not named**. A positionality and ethics note states that the paper uses no primary data. |
| Google Scholar needs one paper per URL, `citation_*` tags in the served HTML, and the PDF in the same folder. | `scripts/build-papers.mjs` generates `/papers/<slug>/index.html`, with each PDF beside its page. |
| An empty single-page-app shell hurts SEO and link previews. | The React app is **prerendered** to static HTML at build time and hydrated on the client. There are no extra dependencies. |
| Of these, only ProfilePage and Article earn Google rich results. | ProfilePage + Person + ScholarlyArticle JSON-LD, Open Graph and Twitter cards, canonical URL, sitemap and robots.txt. |
| Core Web Vitals targets: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1. | WebP images with JPEG fallback (70% smaller), the hero image preloaded with `fetchpriority=high`, width and height on every image, and lazy-loading below the fold. |
| WCAG 2.2 AA requires 24×24 px targets and unobscured focus. | Skip link, visible focus rings, targets of 36–44 px, a `<dialog>` lightbox that returns focus, `aria-pressed` filters, and `prefers-reduced-motion` respected. |
| Git history cannot be reliably scrubbed. | Files were copied from an allow-list, photo EXIF data was stripped, and PDFs were scanned for passport and ID patterns **before** the first commit. |
| Do not copy `X-XSS-Protection` from Vercel's examples (OWASP). | `vercel.json` sets nosniff, Referrer-Policy, X-Frame-Options and Permissions-Policy. |

## 3. Architecture

```
src/data.js              ← single source of truth (papers, experience, certificates, gallery)
src/components/*.jsx     ← Nav, Hero, Agenda, Publications, Experience, Training, Recognition, Contact
scripts/build-papers.mjs ← Scholar landing pages + sitemap.xml + robots.txt (prebuild)
scripts/prerender.mjs    ← renderToString → dist/index.html + JSON-LD (postbuild)
public/                  ← cv/, papers/<slug>/, certificates/, media/ (WebP + JPEG), og-card.jpg
```

Build: `npm run build` runs four steps: paper pages, the client build, the SSR build, then prerender.
Design: an editorial "field journal" style. Warm paper, ink, clay accent; Source Serif 4, IBM Plex Sans and IBM Plex Mono.

## 4. Claude Code setup recommendations (claude-code-setup)

**Codebase profile:** JavaScript, Vite 5 + React 18, static site on Vercel. No tests or linter. Content-heavy.

| Type | Recommendation | Why |
|---|---|---|
| MCP server | **Playwright MCP**: `claude mcp add playwright npx @playwright/mcp@latest` | Visual QA at desktop and mobile widths after each content change |
| MCP server | **axe accessibility MCP** (Deque; the plugin is installed but failed to connect this session) | Automated WCAG checks. They catch about 57% of issues, so a manual keyboard pass is still needed |
| Skill | **frontend-design** / **design-taste-frontend** (installed) | Keeps future sections consistent with the editorial system |
| Skill (custom) | `.claude/skills/add-paper/SKILL.md`, user-invoked | Adds a paper to `src/data.js` from a DOI, drops the PDF into `public/papers/<slug>/` and rebuilds |
| Hook | PostToolUse `Edit|Write` → `npx prettier --write "$CLAUDE_FILE_PATHS"` | Consistent formatting (Prettier would be added as a dev dependency) |
| Hook | PreToolUse guard blocking writes of `*passport*`, `private_unredacted/`, `PORTFOLIO_AUDIT.md` into `site/` | Keeps personal data out of a public repo |
| Subagent | `content-fact-checker`, a read-only check of `src/data.js` against the PDFs (titles, author order, dates) | Wrong author order is a credibility risk with academic readers |
| CI | Lighthouse CI (`treosh/lighthouse-ci-action`) with budgets (LCP < 2.5 s, a11y ≥ 95) | Catches regressions automatically |

## 5. Deployment

1. `git switch --orphan Mahgoub-branch` (done). Commits use the repo's existing author identity.
2. `vercel link --project mahgoub-portfolio`, then `vercel --prod` from `site/`.
3. Optional: in Vercel → Project → Git, connect `Bashar-ml-en/General` with **Production Branch = `Mahgoub-branch`**, so every push redeploys.
4. Optional: enable **Web Analytics** and **Speed Insights** in the Vercel dashboard (free tier: 50K events a month shared across the account), then add `@vercel/analytics`.

## 6. Roadmap: what makes it stronger

**Needs Mahgoub (high impact):**
- [ ] **ORCID iD**: create one, claim all 4 DOIs and add it to `person` → `sameAs`. This is the single biggest identity signal.
- [ ] **Google Scholar profile**: it is only searchable with a verified institutional email, so add it once he has a university address.
- [ ] **Submit the site to Google Search Console** and upload `sitemap.xml`.
- [ ] Optionally a **custom domain** (for example `mahgoubabdelrahim.com`, about $10 a year).
- [ ] A **writing-sample PDF**: a 10–15 page excerpt matched to the target programme.

**Facts to confirm (flagged in the source documents):**
- [ ] **Topology preprint author order.** The Research Square record lists Abdelrahim first; the manuscript's page 2 lists Abdelkarim, Eltayeb, Abdelrahim. The site follows the DOI record.
- [ ] **Internship title.** The site uses the letter's *Administrative Intern (HR & Finance)*; the CV says *HR & Finance Intern*.
- [ ] **NGO name.** It is withheld on the site for safety. Restore it in `src/data.js` only if he and the NGO agree.
- [ ] **Phone number.** It is not shown on the page, but the CV PDF includes it. Consider a public CV without it.
- [ ] Update the CV with the certificates it is missing, and fix the Google Data Analytics date to Apr 2025.

**Later:**
- A per-paper OG image (`@vercel/og`).
- Arabic summaries (`lang="ar"`, RTL) for Sudanese and regional readers.
- A "Writing" section for policy briefs and SIP reports as they appear.
