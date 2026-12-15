# PPF landing pages (Wraptors Dubai lead generation)

Three standalone PPF landing pages. Separate from the Wraptors Dubai website (`../Wraptors Demo`), which this project does not import from or modify.

| Page | Route | Working brand | Purpose |
| --- | --- | --- | --- |
| 1 | `/value/` | Brand A | Value-focused PPF brand: accessible pricing, premium presentation |
| 2 | `/quote/` | Brand B | Conversion funnel for ad traffic: form in the hero, no navigation |
| 3 | `/campaign/` | Brand C | Campaign page: editorial presentation, swappable offer |

`/` is an internal preview index linking the three.

## Run

```
npm install
npm run dev      # http://localhost:5173/value/ etc.
npm run build    # dist/ — one HTML entry per page
```

## Editing content

All copy, packages, prices and contact details live in one file per page:

- `src/pages/value/content.js`
- `src/pages/quote/content.js`
- `src/pages/campaign/content.js`

Placeholders are commented `PLACEHOLDER` and render with a **dashed underline** (`data-tbc` attribute). When real content arrives, replace the value and remove `data-tbc` from that element. Nothing in these files is a real price, warranty, review or specification.

## Page 2: coverage selector

"Build your protection plan": package pills, one large studio photo of the car with traced, clickable panel overlays (all screen sizes), a grid of 13 coverage areas, summary, reset/clear and the quote CTA. The photo, the grid and the enquiry form all read one selection state. The rear bumper isn't visible in the front three-quarter photo, so it is selectable in the grid only.

| What | Where |
| --- | --- |
| Areas (grid order) and package definitions — PLACEHOLDERS | `coverage` in `src/pages/quote/content.js` |
| Vehicle visual: studio photo (`photo` view, traced panel shapes) used by the selector; drawn SVG views used by the package-guide cards | `src/pages/quote/vehicleArt.js` |
| Selection logic | `src/pages/quote/useCoveragePlan.js` |
| Drawing a view / section layout | `CoverageCar.jsx` / `CoverageSelector.jsx` |

To replace the artwork with real renders, edit only `vehicleArt.js`: per view, set `image` to the render and trace each area as a path in `areas` (same ids as `content.js`). An area that is not visible from an angle can be left out of that view.

The enquiry carries `coverage` (package id, `custom` or `unsure`), `coverage_label` (e.g. "Track Pack (customised)") and `coverage_areas` (area names).

Page 2 order: hero → film finishes → coverage selector (the enquiry details panel opens inside it from any quote CTA, `#get-price`) → feature strip → reviews → package guide → FAQ → closing CTA. Base palette is neutral (black, charcoal, white, greys); exceptions: green call block, Google-yellow stars.

The reviews section (`ClientReviews.jsx` / `.module.css`) reuses the live Wraptors Dubai site's section design (`Wraptors Demo`, origin/main `ec199b1`) with the four Wraptors Dubai Google reviews supplied by the client (same set as Wraptors Demo commit `ff1b09c`). Owner replies and rating-only reviews are not shown; its red details are neutral here.

## Forms

Forms validate on the front end and show a success state, but **submissions are not sent anywhere yet**. Wire a backend in one place: `submitEnquiry()` in `src/shared/enquiry.js`. After submitting, visitors can continue on WhatsApp with their details prefilled.

## Conversion tracking

`src/shared/tracking.js` pushes events to `window.dataLayer` (and to the Meta Pixel `fbq` if installed): `cta_click`, `whatsapp_click`, `form_start`, `generate_lead`. UTM parameters and ad click IDs (`gclid`, `fbclid`, …) are captured on landing and attached to each enquiry. `/quote/` is the only page with ad tags: Wraptors Dubai's GTM container (`GTM-KSZ69NTX`) and Meta Pixel (`1163867172894172`), set in `src/pages/quote/main.jsx` together with the allowed hostnames (`wraptorsdubai.com`, `www.wraptorsdubai.com`). They never load on any other host (localhost, preview deploys, other domains) or on the dev server. The pixel stays in the page code: don't also add a Meta tag in GTM (double PageView). Meta receives `PageView`; `Contact` for WhatsApp and phone link clicks; `Lead` only for `generate_lead` (enquiry accepted by a real lead endpoint, none configured yet); `WhatsAppEnquiryHandoff` (custom) when the form passes validation and WhatsApp opens with the details, which is not a lead; plus custom `cta_click`, `offer_select`, `form_start`, `form_submit`, `service_click`. Only an allowlist of params goes to Meta (no name, phone, vehicle or free text); UTMs and `fbclid` are kept for attribution.

## SEO and indexing (Page 2, `/quote/`)

`/quote/` is the only page meant for Google. Indexing is switched on at build time:

```sh
SITE_URL=https://your-domain.com npm run build   # https origin, no path, no trailing slash
```

With `SITE_URL` set, `scripts/prerender.mjs` makes `/quote/` `index, follow` and adds the canonical, `og:url`, `og:image` (`public/og-ppf-dubai.jpg`) and JSON-LD (AutomotiveBusiness + WebPage + Service with both offers, built from `content.js`). It also writes `dist/robots.txt` and `dist/sitemap.xml` (listing `/quote/` only). Without `SITE_URL`, `/quote/` stays `noindex` and none of that is added.

`/value/`, `/campaign/` (placeholder brands) and the internal index stay `noindex, nofollow` and are not in the sitemap. They can still receive ad traffic.

If `/quote/` is served under another site's domain (e.g. as a path on wraptorsdubai.com), that site's own robots.txt and sitemap apply instead: add the `/quote/` URL to that sitemap rather than deploying this one.

### Quote-only build (for its own Netlify project)

```sh
npm run build:quote        # → dist-quote/
```

`scripts/build-quote.mjs` builds `/quote/` alone, with Vite `base: '/quote/'`, so the page and everything it loads (JS/CSS, and only the photos, fonts and icons it uses) live under `dist-quote/quote/`. wraptorsdubai.com (the `Wraptors-Demo` repo) is meant to proxy `/quote/*` to this project, so the main site keeps the domain root. Also written: `404.html`, `_headers`, and `robots.txt` (`Disallow: /`, which only covers this project's own `*.netlify.app` address). The build is always `noindex` for now: it ignores `SITE_URL`. It fails if the output refers to a missing file, to any path outside `/quote/`, or to the hub, `/value/`, `/campaign/` or a brand.

Paths built in JavaScript go through `publicUrl()` (`src/shared/publicUrl.js`), which adds Vite's base; HTML and CSS paths are rewritten by Vite itself. In every other build the base is `/` and nothing changes.

| Netlify setting | Quote project |
| --- | --- |
| Repository / branch | this repo, `main` |
| Base directory | unset (repo root) |
| Build command | `npm run build:quote` |
| Publish directory | `dist-quote` |
| Env | `NODE_VERSION=22` |
| Domain | none: reached through wraptorsdubai.com/quote/ |

## Before going live

- Set `SITE_URL` (above) on the host if `/quote/` should be indexed.
- Photography in `public/img/` is copied from the Wraptors project. Confirm usage rights per brand.

## Brand pages (Brand One, Brand Two)

Two independent PPF brands fulfilled by Wraptors Dubai. Each has its own
entry, layout, stylesheet and settings file, and each deploys as its own
site on its own domain.

| Brand | Entry | Settings | Standalone build output |
| --- | --- | --- | --- |
| Brand One | `brand-one/index.html` | `src/brands/brand-one/config.js` | `dist-brands/brand-one/` |
| Brand Two | `brand-two/index.html` | `src/brands/brand-two/config.js` | `dist-brands/brand-two/` |

### Everything per brand lives in its `config.js`

| Export | What it sets |
| --- | --- |
| `brand` | `name`, `logo` (null = typographic placeholder), `favicon` (null = no icon, never the Wraptors one), `whatsapp` (digits only), `phoneDisplay`, `phoneHref` |
| `site.url` | The brand's own domain (`https://…`, no path). null = always noindex |
| `analytics.ga4Id` | The brand's own GA4 measurement ID (`G-…`). null = no GA4 |
| `analytics.metaPixelId` | The brand's own Meta Pixel ID (digits, as a string). null = no Pixel |
| `theme` | Colours (each key becomes a CSS variable) |
| `packages` | Price per package (`clear-ppf`, `colour-ppf`, `vinyl-wrap`), photo, crop and alt text |
| `seo` | Title, description, Open Graph text, share image (`public/brands/<id>/og.jpg`, 1200×630), theme colour. Prices in the description come from `packages` |
| the rest | Every block of copy and every photo on the page |

Shared by both (`src/brands/shared/`): service names and the complimentary
ceramic coating line (`services.js`), the enquiry form
(`BrandEnquiryForm.jsx`), the package builder, paint layers, How it works,
Questions, call-back form, location and footer (wording in `content.js`,
styles in `blocks.module.css` / `footer.module.css`, coloured by each
brand's `--bk-*` / `--ft-*` variables), the `<head>` builder (`head.js`) and
small helpers. Studio address, areas, hours and Wraptors Dubai contact
details: `src/shared/studio.js` (also used by /quote/).
The package builder (both brands, right after the hero) is a one-screen
app: car on the left and options on the right on desktop, everything inside
100svh on phones. It uses Archivo (self-hosted variable font,
`public/fonts/archivo-var-latin.woff2`). Both brands end the
location block with the same card in their accent colour (pin + address,
road-map embed, Open in Maps); the areas list above it is /quote/'s dark
version on Brand One and plain (`location.plain`) on Brand Two.
Editing one brand's `config.js` can't change the other: the standalone build
fails if a brand's output contains the other brand's name, domain or GA4 ID.
"Wraptors Dubai" is allowed: the footer credits it ("Powered by Wraptors
Dubai", linking wraptorsdubai.com) and lists its contact details.

Footer links point only at sections on the page or real contact channels.
Not shown until they exist: About Us, Window Tinting, the brand's own social
accounts, Privacy Policy and Terms (add them to `legal` / `socials` in
`shared/content.js` `footer()`).

Photos: see `docs/brand-image-inventory.md` (sources, location notes,
branding checks, what was removed and why).

### Indexing and analytics: off unless it's the brand's own live site

A brand page is `index, follow`, with canonical, `og:url`/`og:image`,
JSON-LD (Organization, WebPage, Service with the three AED offers) and
`sitemap.xml`, and loads its GA4 and Meta Pixel, **only** when all three hold:

1. built on its own: `BRAND=<id> npm run build:brand`;
2. `BRAND_PUBLIC=1` is set (set it only on the production environment);
3. `site.url` is filled in `config.js`.

Anything else (local builds, preview deploys, `/brand-one/` and `/brand-two/`
inside the combined landing build) is `noindex, nofollow` with
`robots.txt: Disallow: /` and no analytics. Even in the public build, the
tags load only when the page is opened on `site.url`'s hostname or its `www`
twin (`analyticsScript()` in `head.js`), so the production deploy's
`*.netlify.app` address sends no hits. The standalone output also ships
`_headers` (`nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy`,
`Permissions-Policy`, long caching for `/assets/*`), a branded `404.html`,
and, in the public build once `site.netlifyHost` is set, a `_redirects` rule
that 301s the `*.netlify.app` address to `site.url`. Netlify marks deploy
previews `noindex` itself.

Every environment variable the project reads is listed in `.env.example`
(none are secrets; IDs that are public by nature stay in `config.js`).

### Deploying on Netlify (not done yet)

One Netlify project per brand, both connected to this repo (`main`), base
directory unset:

| Setting | Brand One | Brand Two |
| --- | --- | --- |
| Build command | `npm run build:brand` | `npm run build:brand` |
| Publish directory | `dist-brands/brand-one` | `dist-brands/brand-two` |
| Env (all environments) | `BRAND=brand-one`, `NODE_VERSION=22` | `BRAND=brand-two`, `NODE_VERSION=22` |
| Env (production only) | `BRAND_PUBLIC=1` | `BRAND_PUBLIC=1` |
| Custom domain | the brand's domain = `site.url` | the brand's domain = `site.url` |

Order: create the project with the settings above, add the custom domain,
then fill `site.url`, `site.netlifyHost` (`<project>.netlify.app`),
`analytics.ga4Id` and `analytics.metaPixelId` in that brand's `config.js`
and commit. Check `view-source:` shows `index, follow` and the canonical on
the domain, and that the `*.netlify.app` address 301s to the domain.
The existing landing deploy (`npm run build`, `dist/`) is unaffected.

### Analytics: what counts as what

Events go to `dataLayer` and, in a brand's public build, to its own GA4
and Meta Pixel; `page_id` (`brand-one` / `brand-two`) identifies the brand.
GA4 gets `page_view` from its config call; Meta gets `PageView`, `Contact`
(WhatsApp and phone clicks), `Lead` (only `generate_lead`) and the custom
`cta_click`, `package_select`, `form_start`, `form_submit`,
`WhatsAppEnquiryHandoff`, with the same parameter allowlist as /quote/ (no
name, phone, vehicle or free text).

| Event | Meaning |
| --- | --- |
| `whatsapp_click` | A WhatsApp button was clicked. **Not a lead** |
| `cta_click`, `nav_click`, `call_click`, `package_select` | Engagement |
| `form_start`, `form_submit`, `form_error` | Form progress |
| `enquiry_whatsapp_handoff` | Valid form; WhatsApp opened with the message prefilled. The visitor still has to press send, so **not a lead** |
| `generate_lead` | Only when a lead endpoint (`VITE_LEAD_ENDPOINT`) accepts the enquiry. Mark only this as a GA4 key event |

With no endpoint (current state), the form never claims the enquiry was
sent: it says "Almost done / Press send in WhatsApp".

### Known limits

- `VITE_LEAD_ENDPOINT` is one variable for the whole repo. Each Netlify
  project sets its own env vars, so each brand can point at its own endpoint;
  the payload carries `page_id` either way.
- The combined landing build also contains `/brand-one/` and `/brand-two/`
  (noindex). Harmless, but they are reachable on that host.
