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

"Build your protection plan" lets visitors choose a package and toggle individual panels on a car.

| What | Where |
| --- | --- |
| Packages and selectable areas (placeholder definitions) | `coverage` in `src/pages/quote/content.js` |
| Car artwork (temporary SVG, top-down) | `src/pages/quote/vehicleArt.js` |
| Selection logic, shared by the car, the summary and the form | `src/pages/quote/useCoveragePlan.js` |
| Drawing + interaction / section layout | `CoverageCar.jsx` / `CoverageSelector.jsx` |

To replace the car with a real asset, edit only `vehicleArt.js`: put a top-down render in `image` and trace each area as a path in `areas` (same ids as `content.js`). The interaction, summary and form wiring stay as they are.

The enquiry then carries `coverage` (package id, `custom` or `unsure`), `coverage_label` (e.g. "Track Pack (customised)") and `coverage_areas` (list of area names).

## Forms

Forms validate on the front end and show a success state, but **submissions are not sent anywhere yet**. Wire a backend in one place: `submitEnquiry()` in `src/shared/enquiry.js`. After submitting, visitors can continue on WhatsApp with their details prefilled.

## Conversion tracking

`src/shared/tracking.js` pushes events to `window.dataLayer` (and to the Meta Pixel `fbq` if installed): `cta_click`, `whatsapp_click`, `form_start`, `generate_lead`. UTM parameters and ad click IDs (`gclid`, `fbclid`, …) are captured on landing and attached to each enquiry. To go live, paste the GTM / Pixel snippets where each `index.html` says `TRACKING`.

## Before going live

- Remove `<meta name="robots" content="noindex, nofollow">` from each page.
- Replace the empty favicon (`<link rel="icon" href="data:,">`).
- Fonts load from Google Fonts; self-host them if preferred.
- Photography in `public/img/` is copied from the Wraptors project (Canadian studio work). Confirm usage rights per brand.
