// Pre-renders Page 2 (/quote/) into dist/quote/index.html after `vite build`,
// so the headline, offers and prices are in the HTML itself and show before
// the JavaScript has loaded (much faster first paint on mobile). The browser
// then hydrates the same markup (src/shared/mount.jsx).
import { readFile, writeFile, rm } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';
import react from '@vitejs/plugin-react';

const root = resolve(import.meta.dirname, '..');
const outDir = resolve(root, 'dist-ssr');
const page = resolve(root, 'dist/quote/index.html');
const MARK = '<div id="root"></div>';

await build({
  root,
  configFile: false,
  logLevel: 'warn',
  plugins: [react()],
  build: {
    ssr: true,
    outDir,
    emptyOutDir: true,
    rollupOptions: { input: resolve(root, 'src/pages/quote/entry-server.jsx') },
  },
});

try {
  const { render } = await import(pathToFileURL(resolve(outDir, 'entry-server.js')).href);
  const html = render();
  const doc = await readFile(page, 'utf8');
  if (!doc.includes(MARK)) throw new Error(`${MARK} not found in dist/quote/index.html`);
  await writeFile(page, doc.replace(MARK, `<div id="root">${html}</div>`));
  console.log(`prerendered /quote/ (${Math.round(html.length / 1024)} KB of HTML)`);
} finally {
  await rm(outDir, { recursive: true, force: true });
}
