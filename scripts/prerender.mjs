// Renders the React app to static HTML after `vite build`, so crawlers, link
// previews and Google Scholar see real content instead of an empty <div>.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { render } = await import(pathToFileURL(path.join(root, 'dist-ssr/entry-server.js')).href);
const { personJsonLd } = await import(pathToFileURL(path.join(root, 'scripts/seo.mjs')).href);

const file = path.join(root, 'dist/index.html');
let html = fs.readFileSync(file, 'utf8');
html = html
  .replace('<!--app-->', render())
  .replace('<!--jsonld-->', `<script type="application/ld+json">${JSON.stringify(personJsonLd())}</script>`);
fs.writeFileSync(file, html);
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
console.log('prerendered dist/index.html (%d KB)', Math.round(html.length / 1024));
