// The three services both brands sell, with the wording they share.
// Prices are NOT here: each brand sets its own in its config.js.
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
};

// Joins a brand's prices and photos to the shared service wording.
// `items`: [{ id, price, image, imagePosition, imageAlt }] in display order.
export function buildPackages(items) {
  return items.map((item) => {
    const service = SERVICES[item.id];
    if (!service) throw new Error(`Unknown service "${item.id}" (see src/brands/shared/services.js)`);
    if (!Number.isFinite(item.price)) throw new Error(`Price for "${item.id}" must be a number`);
    return { ...service, ...item, includes: [COMPLIMENTARY] };
  });
}

export const formatPrice = (n) => n.toLocaleString('en-US');
export const priceText = (p) => `${CURRENCY} ${formatPrice(p.price)} ${PRICE_NOTE}`;
