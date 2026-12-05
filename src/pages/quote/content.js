// LANDING PAGE 2 — PPF conversion funnel (ad traffic → enquiry).
// Every piece of copy lives here. `tbc: true` = placeholder, rendered with
// a dashed underline until confirmed. Do not replace placeholders with
// invented figures — use real numbers or remove the item.

// Wraptors Dubai studio details — same as the live site
// (Wraptors Demo: src/lib/studioContact.js and the index.html schema).
export const brand = {
  name: 'Wraptors Dubai',
  city: 'Dubai',
  phoneDisplay: '+971 56 727 9727',
  phoneHref: 'tel:+971567279727',
  whatsapp: '971567279727', // digits only
  email: 'Wrap@wraptorsdubai.com',
  address: '32 9B St, Unit B05, Al Quoz Industrial Area 4, Dubai',
  instagram: 'https://www.instagram.com/wraptors.dubai/',
};

// Floating glass header: menu (section links), wordmark, quote pill.
// Mobile dock: Call + Text us (WhatsApp).
export const header = {
  cta: 'Get a quote', // opens the enquiry panel in the coverage section
  links: [
    { label: 'Build your coverage', href: '#coverage' },
    { label: 'Film finishes', href: '#films' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Questions', href: '#faq' },
  ],
  dockCall: 'Call',
  dockText: 'Text us',
};

// Offer-first hero for paid-ad traffic. The offer details (name, price,
// inclusions) are not confirmed yet, so the hero doesn't show them; never
// add invented prices, discounts, deadlines, warranties or extras.
export const hero = {
  eyebrow: 'Exclusive PPF offer · Dubai',
  title: 'Limited Time offer available on our Clear Bra & Paint Protection Film',
  // Confirmed, not an offer claim: what PPF does.
  benefit: 'Clear film that takes the stone chips, so your paint doesn’t.',
  // Google badge under the offer line (Google "G" + five stars, no text)
  badgeLabel: '5-star Google reviews', // read by screen readers only
  primaryCta: 'Claim your PPF offer', // scrolls to the coverage selector, where the quote form opens
  whatsappCta: 'Ask on WhatsApp',
};

// Film finishes — the boxes after the coverage selector.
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

// Feature strip right after the coverage selector, before the photos. The call block uses
// brand.phoneHref (the button shows no number).
export const features = {
  items: [
    { id: 'invisible', label: 'Invisible layer of protection' },
    { id: 'self-healing', label: 'Self-healing properties' },
    { id: 'resale', label: 'Increase resale value' },
  ],
  callLabel: 'Call us', // button only; the number itself is in the footer
};

// Photo strip — large photo cards between the coverage selector and the film finishes.
// items: add { src: '/img/<name>.webp', alt: '...' } per photo when supplied.
// Cards without a photo yet show as empty placeholders.
export const photoStrip = {
  label: 'Recent work',
  placeholderCount: 6, // total cards; empty ones fill the row after the photos
  items: [
    { src: '/img/strip-range-rover-studio-600.webp', alt: 'Matte black Range Rover under the studio lights' },
    { src: '/img/strip-photo-6-600.webp', alt: 'Black Mercedes G-Class in the Wraptors Dubai studio' },
    { src: '/img/strip-photo-5-600.webp', alt: 'Installer applying film to the front of a blue Porsche' },
    { src: '/img/strip-range-rover-urus-600.webp', alt: 'Matte Range Rover and Lamborghini Urus in the studio' },
    { src: '/img/strip-photo-3-600.webp', alt: 'Black Range Rover in the studio' },
    { src: '/img/strip-photo-4-600.webp', alt: 'White Porsche Panamera in the Wraptors Dubai studio' },
  ],
};

// "Which PPF package works best for you?" — after the reviews.
// areas = which panels the car drawing tints for each package (PLACEHOLDER,
// same caveat as coverage.packages). selectorPackage links a card to the
// matching package in the coverage selector (null = no direct match).
export const packageGuide = {
  title: 'Which PPF package works best for you?',
  note: 'Also available in color change or matte styles',
  items: [
    {
      id: 'partial-front',
      eyebrow: 'Value option',
      name: 'Partial Front',
      text: 'For the casual driver who wants affordable protection from rock chips and road debris.',
      areas: ['front-bumper', 'headlights', 'mirrors'],
      selectorPackage: null,
    },
    {
      id: 'full-front',
      eyebrow: 'Best seller', // PLACEHOLDER claim — confirm before launch
      eyebrowTbc: true,
      name: 'Full Front',
      text: 'Recommended for daily drivers. Most rock chips and debris hit the front of the car, and many reach further up the hood and mirrors.',
      areas: ['front-bumper', 'hood', 'fenders', 'headlights', 'mirrors'],
      selectorPackage: 'full-front',
    },
    {
      id: 'track-pack',
      eyebrow: 'Enthusiast option',
      name: 'Track Pack',
      text: 'Protects the highest-impact areas without the cost of full coverage. Ideal for high-mileage highway drivers.',
      areas: ['front-bumper', 'hood', 'fenders', 'headlights', 'mirrors', 'windshield', 'front-roof', 'rockers'],
      selectorPackage: 'track-pack',
    },
    {
      id: 'full-coverage',
      eyebrow: 'Complete protection',
      name: 'Full Coverage',
      text: 'Every exterior painted surface covered, for the most complete protection we offer.',
      areas: ['front-bumper', 'hood', 'fenders', 'headlights', 'mirrors', 'front-roof', 'doors', 'rockers', 'rear-quarters', 'trunk', 'rear-bumper'],
      selectorPackage: 'full-body',
    },
  ],
  contactTitle: 'Contact us today for a quote',
  contactPrimary: 'Get a quote',
  contactSecondary: 'Call us',
};

// PPF Coverage Explorer (yellow Ferrari) — replaces the package guide. Text
// copied exactly from the live Wraptors Dubai PPF page (CMS section
// "coverage"); the zones are in the same order as the photos.
export const explorer = {
  "eyebrow": "Coverage Explorer",
  "heading": "PPF Coverage Explorer",
  "text": "Explore how Paint Protection Film protects each high-impact zone of the vehicle.",
  "ctaLabel": "Request This Coverage",
  "zones": [
    {
      "label": "Full Car",
      "title": "Full Vehicle Overview",
      "desc": "Tap a zone on the car to explore PPF coverage — or select a panel below."
    },
    {
      "label": "Hood",
      "title": "Hood Protection",
      "desc": "The hood is the first line of impact — exposed to stone chips, insects, and road debris at speed. PPF preserves the factory finish and self-heals light surface marks."
    },
    {
      "label": "Front Bumper",
      "title": "Front Bumper",
      "desc": "Constant low-speed contact and high-speed debris make the front bumper one of the most vulnerable surfaces. Film coverage keeps it chip-free and showroom-ready."
    },
    {
      "label": "Fenders & Mirrors",
      "title": "Fenders & Mirrors",
      "desc": "Front fenders take tyre throw-up and edge contact. Mirror housings face daily handling and wash cycles. Both benefit from durable, invisible film protection."
    },
    {
      "label": "Doors & Rear Fender",
      "title": "Doors & Rear Fender",
      "desc": "Side panels accumulate parking scratches and door dings. Film adds an invisible barrier that absorbs impact and keeps every panel flawless."
    },
    {
      "label": "Rear Bumper",
      "title": "Rear Bumper",
      "desc": "Loading contact and parking wear the rear bumper fastest. PPF protects the surface from abrasion without altering the OEM finish or sensor accuracy."
    }
  ]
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
      areas: ['front-bumper', 'hood', 'fenders', 'headlights', 'mirrors', 'windshield', 'front-roof', 'rockers'],
    },
    {
      id: 'full-body',
      name: 'Full Body',
      areas: ['front-bumper', 'hood', 'fenders', 'headlights', 'mirrors', 'front-roof', 'doors', 'rockers', 'rear-quarters', 'trunk', 'rear-bumper'],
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
