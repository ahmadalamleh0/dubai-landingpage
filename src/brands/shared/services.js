// The services both brands sell, with the wording they share.
// Prices are NOT here: each brand sets its own in its config.js.
// Clear PPF, Colour PPF and Vinyl Wrap are the builder's films; Roof Wrap
// (client, 2026-12-17) and Window Tint (2026-12-18, AED 999 for the full
// car) are offers only, shown with the packages.
//
// Only what has been confirmed: the three services, their prices (per brand)
// and that every package includes complimentary ceramic coating. Nothing
// about coverage, film brands, warranties or durations, until Wraptors
// supplies it.

export const CURRENCY = 'AED';
export const PRICE_NOTE = '+ VAT';
export const COMPLIMENTARY = 'Complimentary ceramic coating';

export const SERVICES = {
  'clear-ppf': {
    name: 'Clear PPF',
    summary: 'Transparent paint protection film. It takes the stone chips and road wear, and your car keeps its own colour and finish.',
  },
  'colour-ppf': {
    name: 'Colour PPF',
    summary: 'Paint protection film in a new colour or finish, so the colour change and the protective layer come in one film.',
  },
  'vinyl-wrap': {
    name: 'Vinyl Wrap',
    summary: 'A new colour or finish in vinyl film, without repainting the car.',
  },
  'roof-wrap': {
    name: 'Roof Wrap',
    summary: 'The roof only, wrapped in vinyl: a new colour or finish up top, without repainting.',
  },
  'window-tint': {
    name: 'Window Tint',
    finish: 'Full car',
    summary: 'Window tinting for the full car, fitted at our studio in Al Quoz.',
  },
};

// Joins a brand's prices and photos to the shared service wording.
// `items`: [{ id, price, image, imagePosition, imageAlt }] in display order.
// A brand may also set its own `name`, `finish` (a short line under the
// name, e.g. "Clear or Matte") or `summary`. Complimentary ceramic coating
// comes with the film packages only: Roof Wrap's inclusions haven't been
// confirmed, so it lists none.
export function buildPackages(items) {
  return items.map((item) => {
    const service = SERVICES[item.id];
    if (!service) throw new Error(`Unknown service "${item.id}" (see src/brands/shared/services.js)`);
    if (!Number.isFinite(item.price)) throw new Error(`Price for "${item.id}" must be a number`);
    return { ...service, ...item, includes: OFFER_ONLY.includes(item.id) ? [] : [COMPLIMENTARY] };
  });
}

// Offers that aren't builder films: no ceramic coating claim, and their
// button opens WhatsApp instead of the builder.
export const OFFER_ONLY = ['roof-wrap', 'window-tint'];

export const formatPrice = (n) => n.toLocaleString('en-US');
export const priceText = (p) => `${CURRENCY} ${formatPrice(p.price)} ${PRICE_NOTE}`;
