import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { basename, dirname, resolve } from 'node:path';
import * as brandOne from './src/brands/brand-one/config.js';
import * as brandTwo from './src/brands/brand-two/config.js';
import { brandHead } from './src/brands/shared/head.js';

const r = (p) => resolve(import.meta.dirname, p);

// Brand pages (src/brands/). Each gets its <head> from its own config.js.
const BRANDS = { 'brand-one': brandOne, 'brand-two': brandTwo };
const HEAD_MARK = '<!-- brand-head -->';

const brandHeadPlugin = {
  name: 'brand-head',
  transformIndexHtml: {
    order: 'pre',
    handler(html, ctx) {
      const id = basename(dirname(ctx.filename));
      const cfg = BRANDS[id];
      if (!cfg) return html; // not a brand page: untouched
      if (!html.includes(HEAD_MARK)) throw new Error(`${id}/index.html is missing ${HEAD_MARK}`);
      return html.replace(HEAD_MARK, brandHead(cfg).html);
    },
  },
};

// BRAND=brand-one (or brand-two): build ONLY that brand, for its own domain
// (scripts/build-brand.mjs runs this). Unset: the normal multi-page build of
// every landing page, as before.
const only = process.env.BRAND;
if (only && !BRANDS[only]) throw new Error(`Unknown BRAND "${only}" (expected ${Object.keys(BRANDS).join(' or ')})`);

// Multi-page build: each landing page is its own HTML entry and bundle, so
// each can later be deployed to its own domain with its own ad tags.
export default defineConfig({
  plugins: [react(), brandHeadPlugin],
  // A brand's own build copies only its own files (scripts/build-brand.mjs),
  // not the whole public/ folder.
  publicDir: only ? false : 'public',
  build: {
    outDir: only ? `dist-brands/${only}` : 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: only
        ? { [only]: r(`${only}/index.html`) }
        : {
            hub: r('index.html'),
            value: r('value/index.html'),
            quote: r('quote/index.html'),
            campaign: r('campaign/index.html'),
            // Two independent brands, each its own entry.
            'brand-one': r('brand-one/index.html'),
            'brand-two': r('brand-two/index.html'),
          },
    },
  },
});
