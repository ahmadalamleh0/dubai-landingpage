// Builds /quote/ (Wraptors Dubai) ON ITS OWN for the quote-only Netlify
// project:
//
//   npm run build:quote        → dist-quote/   (Netlify publish directory)
//
// wraptorsdubai.com (a different repo and Netlify project) will proxy
// /quote/* to this project (Phase 2), so the main site keeps the domain root.
// Everything this page needs therefore lives under /quote/ (Vite base
// '/quote/'): the page, its JS/CSS, and only the photos, fonts and icons it
// uses. Nothing from the internal hub, /value/, /campaign/ or the brands.
//
//   dist-quote/
//     quote/index.html      pre-rendered page (hydrates in the browser)
//     quote/assets/…        JS/CSS bundles
//     quote/img/… quote/fonts/… quote/favicon… (copied from public/)
//     404.html              this project's own not-found page
//     robots.txt            Disallow: / for this project's *.netlify.app
//                           address (wraptorsdubai.com/robots.txt is the
//                           main site's, so proxied pages are unaffected)
//     _headers              security and cache headers (Netlify)
//
// Indexing: noindex for now (client, 2026-12-15). SITE_URL is ignored here
// on purpose; making /quote/ indexable is a later, separate change.
import { spawnSync } from 'node:child_process';
import { cp, mkdir, readFile, readdir, rename, rm, stat, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { build } from 'vite';
import react from '@vitejs/plugin-react';

const root = resolve(import.meta.dirname, '..');
const BASE = '/quote/';
const out = resolve(root, 'dist-quote');
const pageDir = join(out, 'quote');
const log = (m) => console.log(`[build-quote] ${m}`);

// 1. Vite build of the quote entry only, with the /quote/ base. public/ stays
//    visible so Vite resolves (and base-prefixes) /favicon…, /fonts/… in the
//    HTML and CSS, but is not copied: step 4 copies only the files used.
await rm(out, { recursive: true, force: true });
await build({
  root,
  configFile: false,
  logLevel: 'warn',
  base: BASE,
  publicDir: resolve(root, 'public'),
  plugins: [react()],
  build: {
    copyPublicDir: false,
    outDir: pageDir,
    emptyOutDir: true,
    rollupOptions: { input: { quote: resolve(root, 'quote/index.html') } },
  },
});
// Vite writes the HTML at <outDir>/quote/index.html (its path from the root).
await rename(join(pageDir, 'quote', 'index.html'), join(pageDir, 'index.html'));
await rm(join(pageDir, 'quote'), { recursive: true, force: true });

// 2. Pre-render the page body (same script as the combined build), with the
//    same base so the server-rendered paths match the client's. Noindex.
const pre = spawnSync(process.execPath, [resolve(root, 'scripts/prerender.mjs')], {
  cwd: root,
  stdio: 'inherit',
  env: { ...process.env, QUOTE_PAGE: relative(root, join(pageDir, 'index.html')), QUOTE_BASE: BASE, SITE_URL: '' },
});
if (pre.status !== 0) process.exit(pre.status ?? 1);

// 3. Collect every public file the page refers to.
const files = [];
const walk = async (dir) => {
  for (const name of await readdir(dir)) {
    const p = join(dir, name);
    if ((await stat(p)).isDirectory()) await walk(p); else files.push(p);
  }
};
await walk(out);
const textFiles = files.filter((p) => /\.(html|css|js)$/.test(p));
const needed = new Set();
const PUBLIC_REF = /\/quote\/((?:img|fonts)\/[\w.-]+|[\w.-]+\.(?:ico|png|jpg|svg|webp))(?=[\s"'),?#]|$)/g;
// JS keeps public paths unprefixed (publicUrl() adds the base at run time).
const JS_LITERAL = /["'`]\/((?:img|fonts)\/[\w.-]+\.(?:webp|png|jpg|svg|woff2))["'`]/g;
for (const f of textFiles) {
  const text = await readFile(f, 'utf8');
  for (const [, ref] of text.matchAll(PUBLIC_REF)) if (!ref.startsWith('assets/')) needed.add(ref);
  if (f.endsWith('.js')) for (const [, ref] of text.matchAll(JS_LITERAL)) needed.add(ref);
}

// 4. Copy them from public/ into dist-quote/quote/.
const missing = [];
for (const ref of needed) {
  const src = resolve(root, 'public', ref);
  if (!existsSync(src)) { missing.push(ref); continue; }
  await mkdir(resolve(pageDir, ref, '..'), { recursive: true });
  await cp(src, resolve(pageDir, ref));
}

// 5. This project's own 404, robots.txt and headers.
await writeFile(join(out, '404.html'), `<!doctype html>
<html lang="en"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="robots" content="noindex" /><title>Page not found | Wraptors Dubai</title><link rel="icon" href="data:," />
<style>body{margin:0;min-height:100vh;display:grid;place-content:center;gap:1rem;text-align:center;background:#0b0b0c;color:#f4f4f2;font:17px/1.6 system-ui,sans-serif}a{color:inherit;font-weight:700}</style></head>
<body><h1 style="margin:0;font-size:1.6rem">Page not found</h1><p style="margin:0"><a href="https://wraptorsdubai.com/">Go to Wraptors Dubai</a></p></body></html>
`);
await writeFile(join(out, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
await writeFile(join(out, '_headers'), `/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: SAMEORIGIN
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), payment=(), usb=()

/quote/assets/*
  Cache-Control: public, max-age=31536000, immutable

/quote/
  Cache-Control: no-cache
`);

// 6. Checks: only /quote/ content, every reference present, nothing that
//    escapes /quote/ (the main site owns the domain root).
files.length = 0;
await walk(out);
const problems = missing.map((m) => `page refers to public/${m}, which does not exist`);
const forbidden = ['brand-one', 'brand-two', 'Brand One', 'Brand Two', '/value/', '/campaign/', 'internal preview'];
for (const f of files.filter((p) => /\.(html|css|js|txt)$/.test(p) || p.endsWith('_headers'))) {
  const rel = relative(out, f).replaceAll('\\', '/');
  const text = await readFile(f, 'utf8');
  for (const word of forbidden) if (text.includes(word)) problems.push(`${rel} contains "${word}"`);
  if (/\.(html|css)$/.test(f)) {
    // Root-relative URLs in HTML/CSS must stay inside /quote/.
    for (const [, url] of text.matchAll(/(?:href|src|content)="(\/[^/"][^"]*)"|url\((\/[^/)][^)]*)\)/g)) {
      if (url && !url.startsWith(BASE)) problems.push(`${rel} refers to ${url} outside ${BASE}`);
    }
    for (const [, ref] of text.matchAll(PUBLIC_REF)) {
      if (!existsSync(join(pageDir, ref))) problems.push(`${rel} refers to missing /quote/${ref}`);
    }
    for (const [, ref] of text.matchAll(/\/quote\/(assets\/[\w.-]+)/g)) {
      if (!existsSync(join(pageDir, ref))) problems.push(`${rel} refers to missing /quote/${ref}`);
    }
  }
}
const top = (await readdir(out)).sort().join(', ');
if (top !== '404.html, _headers, quote, robots.txt') problems.push(`unexpected top-level files: ${top}`);
const html = await readFile(join(pageDir, 'index.html'), 'utf8');
if (!html.includes('<meta name="robots" content="noindex, nofollow" />')) problems.push('quote/index.html is not noindex');
if (problems.length) {
  console.error(`[build-quote] FAILED:\n  - ${[...new Set(problems)].join('\n  - ')}`);
  process.exit(1);
}
log(`noindex; ${needed.size} public files copied; ${files.length} files in ${relative(root, out)}/`);
