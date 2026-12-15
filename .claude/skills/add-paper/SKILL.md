---
name: add-paper
description: Add a new paper, preprint or report to Mahgoub's portfolio from its DOI and PDF, then rebuild the Scholar pages. Use when the user says "add paper", gives a new DOI, or drops a new PDF for the site.
disable-model-invocation: true
argument-hint: <doi> <path-to-pdf>
---

# Add a paper to the portfolio

`src/data.js` is the only file to edit. The Scholar landing page, sitemap and JSON-LD are generated from it.

## Steps

1. **Get the metadata from the DOI, not from memory.** Fetch `https://api.crossref.org/works/<doi>`. For DataCite DOIs (Zenodo, `10.5281/…`), fetch `https://api.datacite.org/dois/<doi>`. Take the title, author list **in published order**, date, venue, volume, issue and pages from the record.
2. **Check the PDF against the record.** Extract its text (`pypdf`) and confirm the title and author order. If the PDF and the DOI record disagree, use the DOI record and tell the user about the mismatch.
3. **Privacy check before copying.** Grep the PDF text for passport or ID numbers, phone numbers, home addresses and the names of partner NGOs in Sudan. If any are present, stop and ask the user; do not copy the file.
4. **Copy the PDF** to `public/papers/<slug>/<Author_Year_Short_Title>.pdf`. The slug is kebab-case, 2–4 words. The PDF must sit beside its landing page, as Google Scholar requires, and be 5 MB or smaller.
5. **Add an entry to `papers` in `src/data.js`**, copying the shape of an existing entry:
   - `status` must be honest: `Peer-reviewed article` only if published in a journal. Otherwise use `Preprint · under review`, `Working paper` or `Research report`. Never imply acceptance.
   - `role`: `Sole author`, `First author` or `Co-author`, matching the author order.
   - `topic`: one of `governance`, `economy` or `quant` (or add a new topic to `topics`).
   - `summary`: 60–90 words, plain English, describing what the paper does and finds. Do not copy the abstract verbatim.
   - `apaAuthors` in APA 7 format; `journal`/`volume`/`issue`/`firstPage`/`lastPage` only for journal articles.
   - Put a `featured: true` paper first. Otherwise order newest first.
6. If the paper changes the stats (for example the count of papers and preprints), update `stats`.
7. **Rebuild and verify:** `npm run build`, then check that `dist/papers/<slug>/index.html` has `citation_title`, a `citation_author` for each author and a `citation_pdf_url`.
8. Run the `content-fact-checker` agent on the new entry.
9. Commit on `Mahgoub-branch`, then deploy with `npx vercel --prod` (the Vercel project is not Git-connected).
