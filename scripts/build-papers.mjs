// Generates one static landing page per paper (Google Scholar indexes one
// article per URL via Highwire `citation_*` meta tags), plus sitemap.xml and
// robots.txt. Output goes to public/ so Vite copies it into dist/.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE_URL, person, papers, apaCitation, bibtex } from '../src/data.js';
import { articleJsonLd } from './seo.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pub = path.join(root, 'public');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const scholarDate = (d) => d.replace(/-/g, '/');

for (const p of papers) {
  const url = `${SITE_URL}/papers/${p.slug}/`;
  const meta = [
    ['citation_title', p.title],
    ...p.authors.map((a) => ['citation_author', a]),
    ['citation_publication_date', scholarDate(p.date)],
    ['citation_doi', p.doi],
    ['citation_pdf_url', SITE_URL + p.pdf],
    ['citation_abstract_html_url', url],
    p.journal ? ['citation_journal_title', p.journal] : ['citation_technical_report_institution', p.publisher],
    p.volume && ['citation_volume', p.volume],
    p.issue && ['citation_issue', p.issue],
    p.firstPage && ['citation_firstpage', p.firstPage],
    p.lastPage && ['citation_lastpage', p.lastPage],
    ...p.keywords.map((k) => ['citation_keywords', k]),
  ].filter(Boolean);
  const authorsHtml = p.authors
    .map((a) => (a.startsWith('Mahgoub') ? `<strong>${esc(a)}</strong>` : esc(a)))
    .join(', ');
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${esc(p.title)} — ${esc(person.shortName)}</title>
<meta name="description" content="${esc(p.summary.slice(0, 155))}…" />
<link rel="canonical" href="${url}" />
${meta.map(([k, v]) => `<meta name="${k}" content="${esc(v)}" />`).join('\n')}
<meta property="og:type" content="article" />
<meta property="og:title" content="${esc(p.title)}" />
<meta property="og:description" content="${esc(p.summary.slice(0, 200))}…" />
<meta property="og:url" content="${url}" />
<meta property="og:image" content="${SITE_URL}/og-card-2026.jpg" />
<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
<link rel="stylesheet" href="/paper.css" />
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...articleJsonLd(p) })}</script>
</head>
<body>
<main class="paper">
  <p class="back"><a href="/#research">← ${esc(person.shortName)} · Research</a></p>
  <p class="status">${esc(p.status)} · ${esc(p.venue)}</p>
  <h1>${esc(p.title)}</h1>
  <p class="authors">${authorsHtml} (${p.year})</p>
  <h2>Summary</h2>
  <p>${esc(p.summary)}</p>
  <p class="kw">${p.keywords.map(esc).join(' · ')}</p>
  <p class="actions">
    <a class="primary" href="${p.pdf}">Read the PDF (${p.pages} pp)</a>
    <a href="https://doi.org/${p.doi}">DOI: ${esc(p.doi)} ↗</a>
  </p>
  <h2>Cite</h2>
  <pre>${esc(apaCitation(p))}</pre>
  <pre>${esc(bibtex(p))}</pre>
</main>
</body>
</html>
`;
  const dir = path.join(pub, 'papers', p.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
}

const today = new Date().toISOString().slice(0, 10);
const urls = [SITE_URL + '/', ...papers.map((p) => `${SITE_URL}/papers/${p.slug}/`)];
fs.writeFileSync(
  path.join(pub, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n')}\n</urlset>\n`,
);
fs.writeFileSync(path.join(pub, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
console.log('generated %d paper pages, sitemap.xml, robots.txt', papers.length);
