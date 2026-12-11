// Pre-renders the two brand pages (/brand-one/, /brand-two/) in the normal
// multi-page build, so headline, packages and prices are in the HTML before
// the JavaScript loads. The browser then hydrates the same markup
// (src/shared/mount.jsx). Separate from scripts/prerender.mjs so /quote/'s
// build is untouched. In this build both pages are always noindex (their
// <head> comes from src/brands/shared/head.js; BRAND is not set here).
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { MARK, renderBrands } from './brand-ssr.mjs';

const root = resolve(import.meta.dirname, '..');
const BRANDS = ['brand-one', 'brand-two'];

const html = await renderBrands(BRANDS);
for (const id of BRANDS) {
  const page = resolve(root, `dist/${id}/index.html`);
  const doc = await readFile(page, 'utf8');
  if (!doc.includes(MARK)) throw new Error(`${MARK} not found in dist/${id}/index.html`);
  if (!doc.includes('<meta name="robots" content="noindex, nofollow" />')) throw new Error(`dist/${id}/index.html must be noindex in the combined build`);
  await writeFile(page, doc.replace(MARK, `<div id="root">${html[id]}</div>`));
  console.log(`prerendered /${id}/ (${Math.round(html[id].length / 1024)} KB of HTML, noindex)`);
}
