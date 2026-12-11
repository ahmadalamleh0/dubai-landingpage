// Server-renders brand pages at build time (shared by prerender-brands.mjs
// and build-brand.mjs). Returns { [id]: html } for the requested brands.
import { rm } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';
import react from '@vitejs/plugin-react';

const root = resolve(import.meta.dirname, '..');
export const MARK = '<div id="root"></div>';

export async function renderBrands(ids) {
  const outDir = resolve(root, `dist-ssr-${ids.join('-')}`);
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
        input: Object.fromEntries(ids.map((id) => [id, resolve(root, `src/brands/${id}/entry-server.jsx`)])),
      },
    },
  });
  try {
    const out = {};
    for (const id of ids) {
      const { render } = await import(pathToFileURL(resolve(outDir, `${id}.js`)).href);
      out[id] = render();
    }
    return out;
  } finally {
    await rm(outDir, { recursive: true, force: true });
  }
}
