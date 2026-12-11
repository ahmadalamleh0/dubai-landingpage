// Pre-renders the two brand pages (/brand-one/, /brand-two/) after
// `vite build`, so headline, packages and prices are in the HTML before the
// JavaScript loads. The browser then hydrates the same markup
// (src/shared/mount.jsx). Separate from scripts/prerender.mjs so /quote/'s
// build is untouched. Both pages stay noindex until they have real domains.
import { readFile, writeFile, rm } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';
import react from '@vitejs/plugin-react';

const root = resolve(import.meta.dirname, '..');
const outDir = resolve(root, 'dist-ssr-brands');
const MARK = '<div id="root"></div>';
const BRANDS = ['brand-one', 'brand-two'];

await build({
  root,
  configFile: false,
  logLevel: 'warn',
  plugins: [react()],
  build: {
    ssr: true,
    outDir,
    emptyOutDir: true,
    rollupOptions: {
      input: Object.fromEntries(BRANDS.map((b) => [b, resolve(root, `src/brands/${b}/entry-server.jsx`)])),
    },
  },
});

try {
  for (const b of BRANDS) {
    const { render } = await import(pathToFileURL(resolve(outDir, `${b}.js`)).href);
    const page = resolve(root, `dist/${b}/index.html`);
    const html = render();
    const doc = await readFile(page, 'utf8');
    if (!doc.includes(MARK)) throw new Error(`${MARK} not found in dist/${b}/index.html`);
    await writeFile(page, doc.replace(MARK, `<div id="root">${html}</div>`));
    console.log(`prerendered /${b}/ (${Math.round(html.length / 1024)} KB of HTML)`);
  }
} finally {
  await rm(outDir, { recursive: true, force: true });
}
