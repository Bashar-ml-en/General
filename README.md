# Mahgoub Abdelrahim: research portfolio

Research portfolio of **Mahgoub Osman Mahgoub Abdelrahim**, who works on the sociology and anthropology of governance, gender and conflict in Sudan.

**Live:** https://mahgoub-portfolio.vercel.app · **Branch:** `Mahgoub-branch` · **Plan:** [PLAN.md](PLAN.md)

## Features
- A research-first narrative: the hero sets out a research question and an agenda of three questions, each linked to its paper.
- Four papers, each with a status badge, DOI, PDF, and one-click APA and BibTeX citations, plus filtering by theme.
- **Google Scholar-ready landing pages** at `/papers/<slug>/`, with `citation_*` meta tags and the PDF in the same folder.
- **Prerendered HTML**: React renders to static HTML at build time and hydrates on the client, so crawlers and link previews see real content.
- JSON-LD (ProfilePage, Person, ScholarlyArticle), Open Graph and Twitter cards, a sitemap and robots.txt.
- Accessibility: skip link, visible focus, a keyboard lightbox (`<dialog>`), `aria-pressed` filters, and reduced-motion support.
- Performance: WebP images with JPEG fallback, the hero image preloaded, explicit image sizes, and no UI libraries (about 56 KB of JS gzipped).

## Develop
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # paper pages → client build → SSR build → prerender
npm run preview  # http://localhost:4173
```

To edit content, change `src/data.js` only. Everything else, including the Scholar pages and the sitemap, is generated from it.

## Deploy
```bash
npx vercel link --project mahgoub-portfolio
npx vercel --prod
```

## Privacy
This repository is public. Documents containing passport or ID numbers are never committed, and photos are re-encoded without EXIF metadata. Partner organisations in Sudan are not named on the web page (the CV PDF is Mahgoub's own document and is published as supplied).
