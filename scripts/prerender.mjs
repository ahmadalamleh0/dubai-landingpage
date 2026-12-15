// Pre-renders Page 2 (/quote/) into dist/quote/index.html after `vite build`,
// so the headline, offers and prices are in the HTML itself and show before
// the JavaScript has loaded (much faster first paint on mobile). The browser
// then hydrates the same markup (src/shared/mount.jsx).
//
// SEO: set SITE_URL to the production origin (e.g. SITE_URL=https://example.com,
// no trailing slash) to make /quote/ indexable. The build then:
//   - switches its robots meta to "index, follow"
//   - adds the canonical, og:url, og:image and JSON-LD structured data
//   - writes dist/robots.txt and dist/sitemap.xml (only /quote/ is listed;
//     /value/, /campaign/ and the internal index stay noindex)
// Without SITE_URL, /quote/ stays noindex and no robots.txt/sitemap is written.
import { readFile, writeFile, rm } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';
import react from '@vitejs/plugin-react';

const root = resolve(import.meta.dirname, '..');
// The quote-only build (scripts/build-quote.mjs) runs this script with
// QUOTE_PAGE (its own output file) and QUOTE_BASE ('/quote/', the Vite base
// its client bundle was built with, so the server-rendered image paths
// match). Unset: the combined build, exactly as before.
const quoteOnly = Boolean(process.env.QUOTE_PAGE);
const outDir = resolve(root, quoteOnly ? 'dist-ssr-quote' : 'dist-ssr');
const page = resolve(root, process.env.QUOTE_PAGE || 'dist/quote/index.html');
const base = process.env.QUOTE_BASE || '/';
const MARK = '<div id="root"></div>';
const NOINDEX = '<meta name="robots" content="noindex, nofollow" />';

const siteUrl = (process.env.SITE_URL || '').trim().replace(/\/+$/, '');
if (siteUrl && !/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}$/i.test(siteUrl)) {
  throw new Error(`SITE_URL must be an https origin with no path, e.g. https://example.com (got "${siteUrl}")`);
}

await build({
  root,
  configFile: false,
  logLevel: 'warn',
  base,
  plugins: [react()],
  build: {
    ssr: true,
    outDir,
    emptyOutDir: true,
    rollupOptions: { input: resolve(root, 'src/pages/quote/entry-server.jsx') },
  },
});

const attr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const meta = (doc, re) => {
  const m = doc.match(re);
  if (!m) throw new Error(`${re} not found in dist/quote/index.html`);
  return m[1].replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&');
};

try {
  const { render, structuredData } = await import(pathToFileURL(resolve(outDir, 'entry-server.js')).href);
  const html = render();
  let doc = await readFile(page, 'utf8');
  if (!doc.includes(MARK)) throw new Error(`${MARK} not found in dist/quote/index.html`);
  doc = doc.replace(MARK, `<div id="root">${html}</div>`);

  if (siteUrl) {
    if (!doc.includes(NOINDEX)) throw new Error('robots meta tag not found in dist/quote/index.html');
    const pageUrl = `${siteUrl}/quote/`;
    const ogImage = `${siteUrl}/og-ppf-dubai.jpg`;
    const title = meta(doc, /<title>([^<]+)<\/title>/);
    const description = meta(doc, /<meta name="description" content="([^"]+)"/);
    const jsonLd = JSON.stringify(structuredData(siteUrl, { title, description })).replace(/</g, '\\u003c');
    const head = [
      '<meta name="robots" content="index, follow, max-image-preview:large" />',
      `<link rel="canonical" href="${attr(pageUrl)}" />`,
      `<meta property="og:url" content="${attr(pageUrl)}" />`,
      `<meta property="og:image" content="${attr(ogImage)}" />`,
      '<meta property="og:image:width" content="1200" />',
      '<meta property="og:image:height" content="630" />',
      '<meta property="og:image:alt" content="Black Mercedes G-Class at the Wraptors Dubai PPF studio" />',
      `<meta name="twitter:image" content="${attr(ogImage)}" />`,
      `<script type="application/ld+json">${jsonLd}</script>`,
    ].join('\n    ');
    doc = doc.replace(NOINDEX, head);

    await writeFile(resolve(root, 'dist/robots.txt'),
      `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
    await writeFile(resolve(root, 'dist/sitemap.xml'),
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${attr(pageUrl)}</loc>\n    <lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>\n  </url>\n</urlset>\n`);
    console.log(`SEO: /quote/ indexable at ${pageUrl}; wrote robots.txt + sitemap.xml`);
  } else {
    console.log('SEO: SITE_URL not set, so /quote/ stays noindex (no canonical, robots.txt or sitemap)');
  }

  await writeFile(page, doc);
  console.log(`prerendered /quote/ (${Math.round(html.length / 1024)} KB of HTML)`);
} finally {
  await rm(outDir, { recursive: true, force: true });
}
