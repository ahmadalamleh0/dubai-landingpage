// URL of a file in public/ that respects Vite's `base`. The quote-only build
// (scripts/build-quote.mjs) serves /quote/ with base '/quote/', so
// '/img/x.webp' must become '/quote/img/x.webp'; every other build uses
// base '/', where this returns the path unchanged. Vite rewrites public
// paths in HTML and CSS itself; this is for paths built in JavaScript.
// Vite replaces import.meta.env.BASE_URL at build time (also in SSR builds).
const BASE = import.meta.env.BASE_URL;

export function publicUrl(path) {
  return typeof path === 'string' && path.startsWith('/') && !path.startsWith('//') ? BASE + path.slice(1) : path;
}
