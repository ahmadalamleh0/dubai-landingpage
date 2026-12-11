// Builds a brand page's <head> tags from that brand's config.js only, so one
// brand can never pick up the other's title, canonical or analytics.
// Used by the Vite plugin in vite.config.js (dev and every build).
//
// `pub` = this is the brand's own public production build:
//   BRAND=<id> and BRAND_PUBLIC=1 and config `site.url` is set.
// Only then: index, follow + canonical + og:url/og:image + JSON-LD + GA4.
// Everything else (dev, the combined landing build, Cloudflare previews,
// a production build without a domain) is noindex with no analytics.
import { CURRENCY } from './services.js';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const GA4_RE = /^G-[A-Z0-9]{4,}$/;
const URL_RE = /^https:\/\/[a-z0-9.-]+\.[a-z]{2,}$/i;

// Checks a brand config and throws on anything that would publish wrong
// details. Called for every build of every brand.
export function checkBrandConfig(cfg) {
  const problems = [];
  if (cfg.site.url !== null && !URL_RE.test(cfg.site.url)) problems.push(`site.url must be null or an https origin with no path (got "${cfg.site.url}")`);
  if (cfg.analytics.ga4Id !== null && !GA4_RE.test(cfg.analytics.ga4Id)) problems.push(`analytics.ga4Id must be null or a GA4 id like G-XXXXXXX (got "${cfg.analytics.ga4Id}")`);
  if (!/^\d{8,15}$/.test(cfg.brand.whatsapp)) problems.push('brand.whatsapp must be digits only, with the country code');
  if (problems.length) throw new Error(`[${cfg.id}] config.js: ${problems.join('; ')}`);
}

// Is this build the brand's own public production site?
export function isPublicBuild(cfg, env = process.env) {
  return env.BRAND === cfg.id && env.BRAND_PUBLIC === '1' && Boolean(cfg.site.url);
}

export function structuredData(cfg) {
  const url = `${cfg.site.url}/`;
  const org = { '@type': 'Organization', '@id': `${url}#organization`, name: cfg.brand.name, url };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      org,
      { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: cfg.seo.title, description: cfg.seo.description, inLanguage: 'en', about: { '@id': `${url}#service` } },
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: 'Paint protection film and vinyl wraps',
        provider: { '@id': `${url}#organization` },
        areaServed: { '@type': 'City', name: cfg.brand.city },
        offers: cfg.packages.map((p) => ({
          '@type': 'Offer',
          name: p.name,
          description: `${p.summary} Includes complimentary ceramic coating.`,
          price: p.price,
          priceCurrency: CURRENCY,
          priceSpecification: { '@type': 'UnitPriceSpecification', price: p.price, priceCurrency: CURRENCY, valueAddedTaxIncluded: false },
        })),
      },
    ],
  };
}

export function brandHead(cfg, env = process.env) {
  checkBrandConfig(cfg);
  const pub = isPublicBuild(cfg, env);
  const { seo, brand } = cfg;
  const tags = [
    `<title>${esc(seo.title)}</title>`,
    `<meta name="description" content="${esc(seo.description)}" />`,
    pub
      ? '<meta name="robots" content="index, follow, max-image-preview:large" />'
      : '<meta name="robots" content="noindex, nofollow" />',
    `<meta name="theme-color" content="${esc(seo.themeColor)}" />`,
    '<meta property="og:type" content="website" />',
    `<meta property="og:site_name" content="${esc(brand.name)}" />`,
    '<meta property="og:locale" content="en_AE" />',
    `<meta property="og:title" content="${esc(seo.ogTitle)}" />`,
    `<meta property="og:description" content="${esc(seo.ogDescription)}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
  ];
  // Favicon: the brand's own, or an empty icon so the browser never falls
  // back to /favicon.ico (the Wraptors icon on the shared landing build).
  if (brand.favicon) {
    if (brand.favicon.svg) tags.push(`<link rel="icon" href="${esc(brand.favicon.svg)}" type="image/svg+xml" />`);
    if (brand.favicon.png32) tags.push(`<link rel="icon" href="${esc(brand.favicon.png32)}" type="image/png" sizes="32x32" />`);
    if (brand.favicon.apple) tags.push(`<link rel="apple-touch-icon" href="${esc(brand.favicon.apple)}" />`);
  } else {
    tags.push('<link rel="icon" href="data:," />');
  }
  if (pub) {
    const url = `${cfg.site.url}/`;
    const img = `${cfg.site.url}${seo.ogImage}`;
    tags.push(
      `<link rel="canonical" href="${esc(url)}" />`,
      `<meta property="og:url" content="${esc(url)}" />`,
      `<meta property="og:image" content="${esc(img)}" />`,
      '<meta property="og:image:width" content="1200" />',
      '<meta property="og:image:height" content="630" />',
      `<meta property="og:image:alt" content="${esc(seo.ogImageAlt)}" />`,
      `<meta name="twitter:image" content="${esc(img)}" />`,
      `<script type="application/ld+json">${JSON.stringify(structuredData(cfg)).replace(/</g, '\\u003c')}</script>`,
    );
    if (cfg.analytics.ga4Id) {
      const id = cfg.analytics.ga4Id;
      tags.push(
        `<script async src="https://www.googletagmanager.com/gtag/js?id=${id}"></script>`,
        // __brandGa4 makes track() (src/shared/tracking.js) send every page
        // event to this property; page_id on each event is the brand id.
        `<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.__brandGa4=true;gtag('js',new Date());gtag('config','${id}');</script>`,
      );
    }
  }
  return { html: tags.join('\n    '), pub };
}
