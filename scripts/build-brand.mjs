// Builds ONE brand as a standalone site for its own domain:
//
//   BRAND=brand-one npm run build:brand      → dist-brands/brand-one/
//   BRAND=brand-two npm run build:brand      → dist-brands/brand-two/
//
// The page is served at "/" (index.html at the root), with only that brand's
// own files: its JS/CSS bundle, the fonts, the photos its config uses, its OG
// image and favicon. Nothing from the other brand or the other landing pages.
//
// Indexing and analytics (src/brands/shared/head.js):
//   BRAND_PUBLIC=1 AND config site.url set → index, canonical, sitemap,
//     structured data, GA4 / Meta Pixel (if their IDs are set; they load on
//     site.url's hostname only).
//   otherwise (previews, no domain yet)     → noindex, robots.txt Disallow,
//     no sitemap, no analytics.
// Hosting: one Netlify project per brand (publish dist-brands/<id>). Netlify
// marks deploy previews noindex itself. The production *.netlify.app address
// serves the same files as the domain, so the public build writes a
// _redirects rule that 301s it to site.url once config site.netlifyHost is
// set (analytics never load there either: see head.js brandHosts).
import { cp, mkdir, readFile, readdir, rename, rm, stat, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { build } from 'vite';
import { IMG } from '../src/shared/images.js';
import { BODY_STYLES } from '../src/brands/shared/vehicles.js';
import { brandHead } from '../src/brands/shared/head.js';
import { MARK, renderBrands } from './brand-ssr.mjs';

const root = resolve(import.meta.dirname, '..');
const BRANDS = ['brand-one', 'brand-two'];
const id = process.env.BRAND;
if (!BRANDS.includes(id)) {
  console.error(`Set BRAND to one of: ${BRANDS.join(', ')} (e.g. BRAND=brand-one npm run build:brand)`);
  process.exit(1);
}
const other = BRANDS.find((b) => b !== id);
const cfg = await import(`../src/brands/${id}/config.js`);
const otherCfg = await import(`../src/brands/${other}/config.js`);
const { pub } = brandHead(cfg); // also validates the config
const out = resolve(root, `dist-brands/${id}`);
const log = (m) => console.log(`[build-brand ${id}] ${m}`);

// 1. Vite build of this brand's entry only (vite.config.js reads BRAND).
await build({ root, configFile: resolve(root, 'vite.config.js'), logLevel: 'warn' });

// 2. Serve the page at the domain root.
await rename(join(out, id, 'index.html'), join(out, 'index.html'));
await rm(join(out, id), { recursive: true, force: true });

// 3. Pre-render the page body.
const html = (await renderBrands([id]))[id];
let doc = await readFile(join(out, 'index.html'), 'utf8');
if (!doc.includes(MARK)) throw new Error(`${MARK} not found`);
doc = doc.replace(MARK, `<div id="root">${html}</div>`);
await writeFile(join(out, 'index.html'), doc);

// 4. Copy only the files this brand uses.
const copy = async (from) => {
  const src = resolve(root, 'public', from.replace(/^\//, ''));
  if (!existsSync(src)) throw new Error(`Missing file: public${from}`);
  await mkdir(resolve(out, from.replace(/^\//, ''), '..'), { recursive: true });
  await cp(src, resolve(out, from.replace(/^\//, '')));
};
const imageKeys = new Set([
  cfg.hero.image,
  ...cfg.packages.map((p) => p.image),
  ...(cfg.offers ?? []).map((p) => p.image), // packages + Roof Wrap (2026-12-17)
  cfg.tint?.image, // window tint section (2026-12-17)
  cfg.ceramic?.image,
  cfg.feature?.image,
  cfg.ppfEducation?.photo?.image,
  cfg.ppfEducation?.figure?.image,
  ...(cfg.work?.items ?? []).map((w) => w.image),
  ...(cfg.portfolio?.items ?? []).map((w) => w.image),
  ...(cfg.howItWorks?.items ?? []).map((w) => w.image),
  ...(cfg.whyChoose?.items ?? []).map((w) => w.photo?.image),
].filter(Boolean));
for (const key of imageKeys) {
  const img = IMG[key];
  if (!img) throw new Error(`config image "${key}" is not in src/shared/images.js`);
  for (const w of img.widths) await copy(`/img/${img.name}-${w}.webp`);
}
for (const f of ['/fonts/manrope-latin.woff2', '/fonts/bebas-neue-latin.woff2', '/fonts/archivo-var-latin.woff2', '/fonts/poppins-400-latin.woff2', '/fonts/poppins-500-latin.woff2', '/fonts/poppins-600-latin.woff2']) await copy(f);
if (cfg.builder) for (const b of BODY_STYLES) { const img = cfg.builder.bodyImages?.[b.id] ?? b.image; if (img) await copy(img); } // builder body-style pictures (brand's own when set)
for (const svc of cfg.otherServices?.items || []) await copy(svc.image); // Explore other services
await copy(cfg.seo.ogImage);
for (const f of Object.values(cfg.brand.favicon ?? {})) await copy(f);
if (cfg.brand.logo?.src) await copy(cfg.brand.logo.src);

// 5. robots.txt / sitemap.xml / 404 / headers.
if (pub) {
  await writeFile(join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${cfg.site.url}/sitemap.xml\n`);
  await writeFile(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${cfg.site.url}/</loc>\n    <lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>\n  </url>\n</urlset>\n`);
} else {
  await writeFile(join(out, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
}
// A real 404 page (Netlify serves 404.html for any unknown path).
const bg = cfg.theme.bg ?? cfg.theme.paper;
const fg = cfg.theme.text ?? cfg.theme.ink;
await writeFile(join(out, '404.html'), `<!doctype html>
<html lang="en"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="robots" content="noindex" /><title>Page not found | ${cfg.brand.name}</title><link rel="icon" href="data:," />
<style>body{margin:0;min-height:100vh;display:grid;place-content:center;gap:1rem;text-align:center;background:${bg};color:${fg};font:17px/1.6 system-ui,sans-serif}a{color:inherit;font-weight:700}</style></head>
<body><h1 style="margin:0;font-size:1.6rem">Page not found</h1><p style="margin:0"><a href="/">Back to ${cfg.brand.name}</a></p></body></html>
`);
// Security headers on every response (no CSP: the page needs inline JSON-LD
// and tag loaders, gtag/fbevents and the Google Maps embed; a CSP would need
// maintaining per tag change). The page is never framed by another site.
await writeFile(join(out, '_headers'), `/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: SAMEORIGIN
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), payment=(), usb=()

/assets/*
  Cache-Control: public, max-age=31536000, immutable

/
  Cache-Control: no-cache
`);
// The production netlify.app address → the brand's domain (Netlify
// domain-level redirect; ! so it applies even though the files exist).
// Only in the public build, and only once both addresses are known.
const netlifyHost = cfg.site.netlifyHost;
if (pub && netlifyHost) {
  await writeFile(join(out, '_redirects'), `https://${netlifyHost}/*  ${cfg.site.url}/:splat  301!\nhttp://${netlifyHost}/*  ${cfg.site.url}/:splat  301!\n`);
}

// 6. Checks: nothing from the other brand or the Wraptors site, every
// referenced file present.
const files = [];
const walk = async (dir) => {
  for (const name of await readdir(dir)) {
    const p = join(dir, name);
    if ((await stat(p)).isDirectory()) await walk(p); else files.push(p);
  }
};
await walk(out);
const problems = [];
// The footer credits Wraptors Dubai by name and links its site (client
// request, 2026-12-14), so only the OTHER brand is forbidden now.
const forbidden = [other, otherCfg.brand.name, ...(otherCfg.site.url ? [otherCfg.site.url] : []), ...(otherCfg.analytics.ga4Id ? [otherCfg.analytics.ga4Id] : []), ...(otherCfg.analytics.metaPixelId ? [otherCfg.analytics.metaPixelId] : [])];
for (const f of files.filter((p) => /\.(html|js|css|txt|xml)$/.test(p) || p.endsWith('_headers'))) {
  const text = await readFile(f, 'utf8');
  for (const word of forbidden) if (text.includes(word)) problems.push(`${relative(out, f)} contains "${word}"`);
  for (const [, ref] of text.matchAll(/["'(]\/((?:img|fonts|brands)\/[^"')\s?#]+)/g)) {
    if (!existsSync(join(out, ref))) problems.push(`${relative(out, f)} references missing /${ref}`);
  }
}
// Images built at runtime by Picture (/img/<name>-<w>.webp) are covered by
// copying every width of every configured image above.
if (problems.length) {
  console.error(`[build-brand ${id}] FAILED:\n  - ${[...new Set(problems)].join('\n  - ')}`);
  process.exit(1);
}
const onOff = (v) => (pub && v ? 'on' : 'off');
log(`${pub ? 'PUBLIC: index, follow at ' + cfg.site.url : 'noindex (preview or no domain yet)'}; GA4 ${onOff(cfg.analytics.ga4Id)}; Meta Pixel ${onOff(cfg.analytics.metaPixelId)}`);
if (pub) log(netlifyHost ? `_redirects: ${netlifyHost} → ${cfg.site.url}` : 'WARNING: site.netlifyHost not set, so the *.netlify.app address is not redirected to the domain');
log(`${files.length} files in ${relative(root, out)}/`);
