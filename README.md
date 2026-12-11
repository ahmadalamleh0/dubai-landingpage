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

`src/shared/tracking.js` pushes events to `window.dataLayer` (and to the Meta Pixel `fbq` if installed): `cta_click`, `whatsapp_click`, `form_start`, `generate_lead`. UTM parameters and ad click IDs (`gclid`, `fbclid`, …) are captured on landing and attached to each enquiry. To go live, paste the GTM / Pixel snippets where each `index.html` says `TRACKING`.

## SEO and indexing (Page 2, `/quote/`)

`/quote/` is the only page meant for Google. Indexing is switched on at build time:

```sh
SITE_URL=https://your-domain.com npm run build   # https origin, no path, no trailing slash
```

With `SITE_URL` set, `scripts/prerender.mjs` makes `/quote/` `index, follow` and adds the canonical, `og:url`, `og:image` (`public/og-ppf-dubai.jpg`) and JSON-LD (AutomotiveBusiness + WebPage + Service with both offers, built from `content.js`). It also writes `dist/robots.txt` and `dist/sitemap.xml` (listing `/quote/` only). Without `SITE_URL`, `/quote/` stays `noindex` and none of that is added.

`/value/`, `/campaign/` (placeholder brands) and the internal index stay `noindex, nofollow` and are not in the sitemap. They can still receive ad traffic.

If `/quote/` is served under another site's domain (e.g. as a path on wraptorsdubai.com), that site's own robots.txt and sitemap apply instead: add the `/quote/` URL to that sitemap rather than deploying this one.

## Before going live

- Set `SITE_URL` (above) on the host if `/quote/` should be indexed.
- Photography in `public/img/` is copied from the Wraptors project. Confirm usage rights per brand.

## Brand pages (Brand One, Brand Two)

Two independent PPF brands fulfilled by Wraptors Dubai, each its own Vite
entry so each can move to its own domain:

| Route | Entry | Settings |
| --- | --- | --- |
| `/brand-one/` | `brand-one/index.html` | `src/brands/brand-one/config.js` |
| `/brand-two/` | `brand-two/index.html` | `src/brands/brand-two/config.js` |

- **Edit a brand** in its `config.js`: name, logo, colours (`theme`), prices,
  photos and all copy. Layout and styling are per brand
  (`BrandOnePage.*`, `BrandTwoPage.*`), so the two never share a look.
- **Shared** (`src/brands/shared/`): service wording and the complimentary
  ceramic coating line (`services.js`), the WhatsApp enquiry form
  (`BrandEnquiryForm.jsx`), the placeholder wordmark and small helpers.
- **Placeholders:** brand names, logos (`brand.logo: null`), favicons, and the
  contact number (currently the Wraptors Dubai WhatsApp). Both pages are
  `noindex` until they have their own domains.
- **Build:** `scripts/prerender-brands.mjs` pre-renders both pages after
  `vite build` (separate from `/quote/`'s prerender).
- **Own domain later:** point the domain at this build and serve the brand's
  folder at `/` (e.g. a `/ /brand-one/ 200` rewrite), or build only that
  brand's entry at the root.
