// Builds a brand page's <head> tags from that brand's config.js only, so one
// brand can never pick up the other's title, canonical or analytics.
// Used by the Vite plugin in vite.config.js (dev and every build).
//
// `pub` = this is the brand's own public production build:
//   BRAND=<id> and BRAND_PUBLIC=1 and config `site.url` is set.
// Only then: index, follow + canonical + og:url/og:image + JSON-LD, and
// the brand's GA4 / Meta Pixel (on its own hostname only).
// Everything else (dev, the combined landing build, Netlify deploy previews,
// a production build without a domain) is noindex with no analytics.
import { CURRENCY } from './services.js';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const GA4_RE = /^G-[A-Z0-9]{4,}$/;
const URL_RE = /^https:\/\/[a-z0-9.-]+\.[a-z]{2,}$/i;
const PIXEL_RE = /^\d{10,20}$/;
const NETLIFY_HOST_RE = /^[a-z0-9-]+\.netlify\.app$/;

// Checks a brand config and throws on anything that would publish wrong
// details. Called for every build of every brand.
export function checkBrandConfig(cfg) {
  const problems = [];
  if (cfg.site.url !== null && !URL_RE.test(cfg.site.url)) problems.push(`site.url must be null or an https origin with no path (got "${cfg.site.url}")`);
  if (cfg.site.netlifyHost != null && !NETLIFY_HOST_RE.test(cfg.site.netlifyHost)) problems.push(`site.netlifyHost must be null or '<project>.netlify.app' (got "${cfg.site.netlifyHost}")`);
  if (cfg.analytics.ga4Id !== null && !GA4_RE.test(cfg.analytics.ga4Id)) problems.push(`analytics.ga4Id must be null or a GA4 id like G-XXXXXXX (got "${cfg.analytics.ga4Id}")`);
  if (cfg.analytics.metaPixelId != null && !PIXEL_RE.test(cfg.analytics.metaPixelId)) problems.push(`analytics.metaPixelId must be null or the numeric Pixel id as a string (got "${cfg.analytics.metaPixelId}")`);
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

// The brand's own production hostnames: site.url's host plus its www / bare
// twin. Tags load only there, so the *.netlify.app address of the production
// deploy (same files) never sends page views or events.
export function brandHosts(cfg) {
  if (!cfg.site.url) return [];
  const host = new URL(cfg.site.url).hostname;
  return [host, host.startsWith('www.') ? host.slice(4) : `www.${host}`];
}

// GA4 (gtag.js) and Meta Pixel loader for a public build, as one inline
// script that checks the hostname first. Mirrors /quote/'s loadTags()
// (src/shared/tracking.js): page view on load, then track() sends each event
// to gtag ('event') and fbq. GA4 sends page_view itself from 'config'; the
// Pixel sends PageView once. Returns '' when the brand has neither ID.
export function analyticsScript(cfg) {
  const { ga4Id, metaPixelId } = cfg.analytics;
  if (!ga4Id && !metaPixelId) return '';
  const parts = [`var h=${JSON.stringify(brandHosts(cfg))};if(h.indexOf(location.hostname)<0)return;`];
  if (ga4Id) {
    // __brandGa4 makes track() send every page event to this property;
    // page_id on each event is the brand id.
    parts.push(
      'window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments);};window.__brandGa4=true;',
      `gtag('js',new Date());gtag('config','${ga4Id}');`,
      `var g=document.createElement('script');g.async=true;g.src='https://www.googletagmanager.com/gtag/js?id=${ga4Id}';document.head.appendChild(g);`,
    );
  }
  if (metaPixelId) {
    // Standard Meta Pixel bootstrap (same as loadTags in tracking.js).
    parts.push(
      "if(typeof window.fbq!=='function'){var n=window.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments);};if(!window._fbq)window._fbq=n;n.push=n;n.loaded=true;n.version='2.0';n.queue=[];",
      "var f=document.createElement('script');f.async=true;f.src='https://connect.facebook.net/en_US/fbevents.js';document.head.appendChild(f);",
      `fbq('init','${metaPixelId}');fbq('track','PageView');}`,
    );
  }
  return `(function(){${parts.join('')}})();`;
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
    const tagScript = analyticsScript(cfg);
    if (tagScript) tags.push(`<script>${tagScript}</script>`);
  }
  return { html: tags.join('\n    '), pub };
}
