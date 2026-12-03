// LANDING PAGE 2 — PPF conversion funnel (ad traffic → enquiry).
// Every piece of copy lives here. `tbc: true` = placeholder, rendered with
// a dashed underline until confirmed. Do not replace placeholders with
// invented figures — use real numbers or remove the item.

export const brand = {
  name: 'Brand B', // PLACEHOLDER
  city: 'Dubai',
  phoneDisplay: '+971 XX XXX XXXX', // PLACEHOLDER
  phoneHref: 'tel:+971000000000', // PLACEHOLDER
  whatsapp: '971000000000', // PLACEHOLDER — digits only
  address: 'Studio address, Dubai', // PLACEHOLDER
};

// Floating glass header: menu (section links), wordmark, quote pill.
// Mobile dock: Call + Text us (WhatsApp).
export const header = {
  cta: 'Get a quote', // opens the enquiry panel in the coverage section
  links: [
    { label: 'Film finishes', href: '#films' },
    { label: 'Build your coverage', href: '#coverage' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Questions', href: '#faq' },
  ],
  dockCall: 'Call',
  dockText: 'Text us',
};

export const hero = {
  title: 'Paint Protection Film',
  lead: 'We are passionate about protecting and enhancing the appearance of your vehicle. Our team of technicians is dedicated to providing quality Paint Protection Film (PPF) services that shield your car from the rigors of the road, ensuring it remains in showroom condition for years to come. Whether you own a luxury car, sports vehicle, or a daily driver, our PPF solutions are tailored to meet your unique needs and preferences.',
  points: [
    { text: 'Fixed price before you book' },
    { text: 'Reply within [time]', tbc: true }, // PLACEHOLDER — confirm response time
    { text: 'Studio in [area], Dubai', tbc: true }, // PLACEHOLDER
  ],
  primaryCta: 'Build your coverage', // scrolls to the coverage selector
  whatsappCta: 'Ask on WhatsApp',
};

// Film finishes — the boxes directly after the hero.
// image: add a photo path per film when supplied (e.g. '/img/film-satin-black.webp');
//        until then the box shows a neutral swatch for its `finish`.
// description / specs: only Atelier Satin Black has been supplied. The others
//        are PLACEHOLDERS (null) and render as "to be confirmed" — do not
//        invent specifications.
export const films = {
  title: 'Film finishes',
  lead: 'Select a film to see its details.',
  defaultFilm: 'atelier-satin-black',
  items: [
    { id: 'lumiere-clear', series: 'Lumière', name: 'Clear', finish: 'clear', image: null, description: null, specs: [] },
    { id: 'spectre-satin', series: 'Spectre', name: 'Satin', finish: 'satin', image: null, description: null, specs: [] },
    { id: 'spectre-matte', series: 'Spectre', name: 'Matte', finish: 'matte', image: null, description: null, specs: [] },
    { id: 'atelier-gloss-black', series: 'Atelier', name: 'Gloss Black', finish: 'gloss-black', image: null, description: null, specs: [] },
    {
      id: 'atelier-satin-black',
      series: 'Atelier',
      name: 'Satin Black',
      finish: 'satin-black',
      image: null,
      description: 'A muted, low-sheen black color film that protects in a single layer.',
      specs: ['8.0 mil thick', 'Satin black color, enhanced pigmentation'],
    },
  ],
  pendingDescription: 'Film details to be confirmed.',
};

// Enquiry details panel — opens inside the coverage section when a quote CTA
// is pressed and sends the selected coverage with the visitor's details.
export const form = {
  title: 'Your details',
  lead: 'We reply with a fixed price for the coverage above.',
  unsureCta: 'Not sure which coverage? Let us advise',
  submit: 'Get my price',
  sending: 'Sending…',
  privacy: 'We only use your details to reply to this enquiry.',
  sentTitle: 'Request received',
  sentBody: 'We will contact you with your price. Want an answer faster? Send the same details on WhatsApp.',
};

// Interactive coverage selector ("Build your protection plan").
// areas = every selectable area, in the order the grid shows them. Each id
// must match shapes in vehicleArt.js (an area can be missing from a view if
// it isn't visible from that angle — the grid button still works).
// packages = PLACEHOLDER definitions — which areas each package includes
// has NOT been confirmed by Wraptors. Edit their areas arrays when it is.
// No prices here on purpose: the quote is per car.
export const coverage = {
  eyebrow: 'Build your protection plan',
  title: 'Choose Your Coverage',
  lead: 'Choose a package, then add or remove individual areas on the car or in the list below.',
  gridLabel: 'Select areas to protect',
  placeholderNote: 'Package contents are placeholders until final packages are confirmed.',
  cta: 'Get a quote for this coverage',
  defaultPackage: 'full-front',
  areas: [
    { id: 'front-bumper', label: 'Front Bumper' },
    { id: 'hood', label: 'Hood' },
    { id: 'fenders', label: 'Fenders' },
    { id: 'headlights', label: 'Headlights' },
    { id: 'mirrors', label: 'Mirrors' },
    { id: 'windshield', label: 'Windshield' },
    { id: 'front-pillars', label: 'Front Pillars' },
    { id: 'front-roof', label: 'Front Roof' },
    { id: 'doors', label: 'Doors' },
    { id: 'rockers', label: 'Lower Rockers' },
    { id: 'rear-quarters', label: 'Rear Quarter Panels' },
    { id: 'trunk', label: 'Trunk' },
    { id: 'rear-bumper', label: 'Rear Bumper' },
  ],
  packages: [
    {
      id: 'full-front',
      name: 'Full Front',
      areas: ['front-bumper', 'hood', 'fenders', 'headlights', 'mirrors'],
    },
    {
      id: 'track-pack',
      name: 'Track Pack',
      areas: ['front-bumper', 'hood', 'fenders', 'headlights', 'mirrors', 'windshield', 'front-pillars', 'front-roof', 'rockers'],
    },
    {
      id: 'full-body',
      name: 'Full Body',
      areas: ['front-bumper', 'hood', 'fenders', 'headlights', 'mirrors', 'front-pillars', 'front-roof', 'doors', 'rockers', 'rear-quarters', 'trunk', 'rear-bumper'],
    },
  ],
};

export const faq = {
  title: 'Questions before you book',
  items: [
    { q: 'How long does installation take?', a: 'It depends on the car and the coverage you choose. We confirm the timing with your quote.' },
    { q: 'Will I be able to see the film?', a: 'Clear gloss film is designed to sit almost invisibly on the paint. Ask us if you would like a different finish.' },
    { q: 'Can the film be removed later?', a: 'Yes. When it is removed professionally, the film comes off and leaves the factory paint underneath intact.' },
    { q: 'Is there a warranty?', a: 'Warranty terms depend on the film installed. [Warranty details to be confirmed.]', tbc: true },
    { q: 'How do I look after the car afterwards?', a: 'We give you aftercare instructions at handover, including when it is safe to wash the car.' },
  ],
};

export const finalCta = {
  title: 'Get your price today.',
  lead: 'One short form. No obligation to book.',
  primary: 'Get my price',
  whatsapp: 'Ask on WhatsApp',
};
