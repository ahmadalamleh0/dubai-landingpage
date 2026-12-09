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

// Google reviews link: the Wraptors DUBAI Google reviews panel (supplied by
// the client, 2026-12-08; the #lrd part opens the reviews list). Used by the
// hero "Google reviews" badge and the reviews section's summary bar.
export const reviews = {
  googleUrl: 'https://www.google.com/search?q=wraptors+dubai#lrd=0x3e5f69cec1b540e1:0xe50423b34857cf1a,1,,,,',
  linkLabel: 'See all reviews on Google',
};

// Floating glass header: menu (section links), wordmark, quote pill.
// Mobile dock: Call + Text us (WhatsApp).
export const header = {
  cta: 'Get a quote', // opens the enquiry panel in the coverage section
  links: [
    { label: 'Offers', href: '#offers' },
    { label: 'Build your coverage', href: '#coverage' },
    { label: 'Other services', href: '#services' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Questions', href: '#faq' },
  ],
  dockCall: 'Call',
  dockText: 'WhatsApp', // the dock shows the WhatsApp logo; this is its accessible name
};

// Offer-first hero for paid-ad traffic. Prices and inclusions come from the
// confirmed offers below (client, 2026-12-08); never add invented discounts,
// deadlines, savings or extras.
export const hero = {
  // The page's H1 (service + location for search), shown as the small line
  // above the headline (2026-12-09 SEO brief).
  h1: 'Premium Paint Protection Film (PPF) in Dubai',
  // Large offer headline, wording requested by the user (2026-12-09).
  title: 'Limited-Time Offer on Premium PPF in Dubai',
  // Confirmed, not an offer claim: what PPF does.
  benefit: 'Clear film takes the stone chips and road impact so your paint doesn\u2019t have to.',
  // Confirmed by the client on 2026-12-05: Wraptors Dubai offers a 12-year warranty.
  warranty: '12-year warranty',
  // Google badge under the offer line (Google "G" + five stars, no text)
  badgeLabel: '5-star Google reviews', // read by screen readers only
  primaryCta: 'See the offers', // scrolls to the offers section right under the hero
  whatsappCta: 'Get a quote today', // opens WhatsApp (wording requested 2026-12-09)
};

// PPF offers: the section right after the hero. CONFIRMED by the client
// (2026-12-08): names, prices and inclusions exactly as below. Do not add
// discounts, deadlines, savings or bonuses that Wraptors hasn't confirmed.
//   package        coverage package the offer selects (id in coverage.packages)
//   image          key from IMG in src/shared/Picture.jsx
//   imagePosition  CSS object-position for the photo crop
//   included       what the price covers
//   bonuses        free extras, each shown with a FREE tag
export const offers = {
  eyebrow: 'Dubai PPF offers',
  title: 'Full body protection, priced up front.',
  lead: 'Both offers include a 12-year warranty and free window tint. Choose colour PPF and the ceramic coating is free too.',
  leadShort: '12-year warranty + free window tint on both.', // phones: one line
  includedLabel: 'Included',
  bonusLabel: 'Free with this offer',
  freeTag: 'Free',
  cta: 'Get this offer',
  selectedLabel: 'Selected offer', // shown at the top of the enquiry form
  items: [
    {
      id: 'full-body-clear',
      name: 'Full Body Clear PPF',
      currency: 'AED',
      price: '7,999',
      priceNote: '+ VAT',
      package: 'full-body',
      included: ['Full body clear PPF', '12-year warranty'],
      bonuses: ['Window tint'],
      image: 'porscheInstall',
      imagePosition: '50% 30%',
      imageAlt: 'Installer fitting clear film to the front of a blue Porsche',
    },
    {
      id: 'full-body-colour',
      name: 'Full Body Colour PPF',
      currency: 'AED',
      price: '9,999',
      priceNote: '+ VAT',
      package: 'full-body',
      included: ['Full body colour PPF', '12-year warranty'],
      bonuses: ['Window tint', 'Ceramic coating'],
      image: 'rangeRover',
      imagePosition: '50% 68%',
      imageAlt: 'Matte black Range Rover under the studio lights',
    },
  ],
};

// Film finishes — the boxes after the photos.
// NOTHING HERE IS CONFIRMED BY WRAPTORS DUBAI YET: which finishes they offer,
// and the Satin Black specs. (No series/product-line names are shown.)
// Per film:
//   enabled     false hides the film (the row re-flows; nothing else to change)
//   confirmed   false marks its series, description and specs "to be confirmed"
//               (dashed underline); set true once Wraptors signs it off
//   series      product line name, or null to show none
//   nameAr      Arabic name, shown small above the English name
//   image       photo path when supplied (e.g. '/img/film-satin-black.webp');
//               until then the box shows a neutral swatch for its `finish`
//   description one plain sentence about how the finish looks — no brands,
//               warranties or technical claims unless Wraptors supplies them
//   specs       supplied facts only ([] for none)
export const films = {
  title: 'Film finishes',
  // Cards show the finish names only. Set showDetails: true (and a lead such
  // as 'Select a finish to see what it looks like.') to make the cards
  // selectable with the description/specs line underneath again.
  showDetails: false,
  lead: null,
  defaultFilm: 'clear', // falls back to the first enabled film
  items: [
    {
      id: 'clear', enabled: true, confirmed: false,
      series: null, name: 'Clear', nameAr: 'شفاف', finish: 'clear', image: null,
      description: 'Clear film that keeps your paint’s original colour and gloss on show.',
      specs: [],
    },
    {
      id: 'satin', enabled: true, confirmed: false,
      series: null, name: 'Satin', nameAr: 'ساتان', finish: 'satin', image: null,
      description: 'Turns gloss paint into a soft, low-sheen satin finish.',
      specs: [],
    },
    {
      id: 'matte', enabled: true, confirmed: false,
      series: null, name: 'Matte', nameAr: 'مطفي', finish: 'matte', image: null,
      description: 'Gives the paint a flat, non-reflective matte look.',
      specs: [],
    },
    {
      id: 'gloss-black', enabled: true, confirmed: false,
      series: null, name: 'Gloss Black', nameAr: 'أسود لامع', finish: 'gloss-black', image: null,
      description: 'A gloss black colour film that changes the look of the car.',
      specs: [],
    },
    {
      id: 'satin-black', enabled: true, confirmed: false,
      series: null, name: 'Satin Black', nameAr: 'أسود ساتان', finish: 'satin-black', image: null,
      // Description and specs were supplied earlier, but not confirmed for Dubai.
      description: 'A muted, low-sheen black colour film applied in a single layer.',
      specs: ['8.0 mil thick'],
    },
  ],
  pendingDescription: 'Details to be confirmed.',
};

// Feature strip right after the coverage selector, before the photos.
export const features = {
  items: [
    { id: 'invisible', label: 'Invisible layer of protection' },
    { id: 'self-healing', label: 'Self-healing properties' },
    { id: 'resale', label: 'Increase resale value' },
  ],
};

// "What are you protecting your paint from?" — right after the coverage
// selector. Wording is deliberately "helps protect": PPF reduces damage from
// these, it doesn't make paint immune. Icons live in ExposureGuard.jsx (by id).
export const exposure = {
  eyebrow: null, // 'Helps protect against' removed on request (2026-12-09)
  title: 'What Are You Protecting Your Paint From?',
  lead: 'Everyday exposure can take a toll on your vehicle’s finish. Paint protection film adds a protective layer between your paint and the elements.',
  // desc: one short line each. "Helps" / "easier", never "prevents" or "immune".
  items: [
    { id: 'uv', label: 'UV & harsh sun', desc: 'A clear layer between strong Dubai sun and your original paint.' },
    { id: 'rain', label: 'Rain & water spots', desc: 'A smooth surface that makes water marks easier to clean off.' },
    { id: 'gravel', label: 'Gravel & stone chips', desc: 'Helps absorb impacts from road debris before they reach the paint.' },
    { id: 'scratch', label: 'Light surface scratches', desc: 'Helps reduce the risk of light scratches from washing and daily use.' },
  ],
  legendFilm: 'Protective film',
  legendPaint: 'Your paint',
};

// Photo strip — large photo cards between the coverage selector and the film finishes.
// items: add { src: '/img/<name>.webp', alt: '...' } per photo when supplied.
// Cards without a photo yet show as empty placeholders.
export const photoStrip = {
  label: 'Recent work',
  placeholderCount: 6, // total cards; empty ones fill the row after the photos
  items: [
    { src: '/img/strip-bmw-m4-wash-600.webp', alt: 'Black BMW M4 being washed in the Wraptors Dubai studio' },
    { src: '/img/strip-gclass-urus-studio-600.webp', alt: 'Grey Mercedes G-Class and blue Lamborghini Urus in the Wraptors Dubai PPF studio' },
    { src: '/img/strip-porsche-studio-600.webp', alt: 'Blue Porsche 911 being worked on in the Wraptors Dubai studio' },
    { src: '/img/strip-range-rover-studio-600.webp', alt: 'Matte black Range Rover under the studio lights' },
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
  leadOffer: 'We reply on WhatsApp to confirm this offer for your car.', // shown when an offer was chosen
  unsureCta: 'Not sure which coverage? Let us advise',
  submit: 'Get my price on WhatsApp', // opens WhatsApp with the details filled in
  sending: 'Sending…',
  errorText: 'Your request didn’t go through. Please try again, or send it on WhatsApp.',
  privacy: 'We only use your details to reply to this enquiry.',
  // Shown when the lead endpoint (VITE_LEAD_ENDPOINT) received the enquiry.
  sentTitleDelivered: 'Thanks, we’ve got your details',
  sentBodyDelivered: 'We’ll reply with your price shortly. WhatsApp has opened too, so you can message us there now if you prefer.',
  // Shown when only WhatsApp carries the enquiry (no endpoint set).
  sentTitle: 'Almost done',
  sentBody: 'We’ve opened WhatsApp with your details. Just press send and we’ll reply with your price. If it didn’t open, use the button below.',
};

// Interactive coverage selector ("Build your protection plan").
// areas = every selectable area, in the order the grid shows them. Each id
// must match shapes in vehicleArt.js (an area can be missing from a view if
// it isn't visible from that angle — the grid button still works).
// packages = PLACEHOLDER definitions — which areas each package includes
// has NOT been confirmed by Wraptors. Edit their areas arrays when it is.
// No prices here on purpose: the quote is per car.
// image = the car photo shown for each package (client's Audi triptych,
// 2026-12-08: public/img/coverage-<id>-{600,900}.webp, all the same size and
// framing so they switch in place). Remove the images to go back to
// the clickable traced photo in vehicleArt.js.
export const coverage = {
  eyebrow: null, // 'Build your protection plan' removed on request (2026-12-08)
  title: 'Choose Your Coverage',
  lead: 'Choose your package and see what areas it covers.',
  gridLabel: null, // heading above the area list; removed on request (2026-12-08)
  // Package contents are not yet confirmed by Wraptors: the highlighted areas
  // are a guide, and this note says so without promising inclusions.
  placeholderNote: 'Areas shown are a guide. We confirm exactly what your package covers with your quote.',
  cta: 'Get your PPF quote today',
  defaultPackage: 'full-front', // the selector always starts here; offers don't change it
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
      image: 'coverage-full-front',
    },
    {
      id: 'track-pack',
      name: 'Track Pack',
      areas: ['front-bumper', 'hood', 'fenders', 'headlights', 'mirrors', 'windshield', 'front-roof', 'rockers'],
      image: 'coverage-track-pack',
    },
    {
      id: 'full-body',
      name: 'Full Body',
      areas: ['front-bumper', 'hood', 'fenders', 'headlights', 'mirrors', 'front-roof', 'doors', 'rockers', 'rear-quarters', 'trunk', 'rear-bumper'],
      image: 'coverage-full-body',
    },
  ],
};

// The Wraptors Method: 6-step PPF process, after the feature strip.
// Written from standard PPF practice (the Dubai site has no PPF process yet).
// CONFIRM WITH WRAPTORS before launch; edit or reword steps freely.
// Ferrari PPF Coverage Explorer: hidden for now (2026-12-07). Set true to show it again.
export const showExplorer = false;
// Film finishes section: hidden for now (2026-12-08). Set true to show it again
// (and put its 'Film finishes' #films link back in header.links).
export const showFilms = false;

export const method = {
  eyebrow: null, // removed on request
  title: 'Our PPF installation, from prep to handover.',
  steps: [
    { title: 'Inspection', text: 'We check the paint and agree the coverage with you.' },
    { title: 'Deep clean', text: 'Hand wash, decontamination and degreasing.' },
    { title: 'Paint prep', text: 'Light correction where needed, so nothing is sealed under the film.' },
    { title: 'Precision fit', text: 'Film cut to your car’s exact panels.' },
    { title: 'Installation', text: 'Applied panel by panel by our installers.' },
    { title: 'Handover', text: 'Final check under studio light, plus aftercare advice.' },
  ],
};

// "Areas we serve" — right before Visit Us. Area names and order are exactly
// the main site's service areas (Wraptors Demo: src/data/generated/
// locations.generated.js, featuredOnHomepage, homepageDisplayOrder; each has a
// live /areas/<slug>/ page, checked 2026-12-09). Don't add areas that aren't
// listed there. The work is done at the Al Quoz studio (marked "Studio").
export const areasServed = {
  title: 'PPF Installation Across Dubai',
  lead: 'Wraptors provides paint protection film installation for drivers across these Dubai areas, from our studio in Al Quoz.',
  studioArea: 'Al Quoz',
  studioTag: 'Studio',
  areas: [
    'Al Quoz', 'Palm Jumeirah', 'Jumeirah', 'Dubai Marina', 'Downtown Dubai', 'Emirates Hills',
    'JBR', 'Business Bay', 'DIFC', 'Dubai Hills Estate', 'Arabian Ranches', 'JLT',
    'Motor City', 'Al Barsha', 'JVC', 'Meydan', 'Nad Al Sheba',
  ],
  initialCount: 8, // shown first (the main site's top areas); the rest behind "See more areas"
  moreCta: 'See more areas',
  askText: 'Don’t see your area?',
  askCta: 'Ask us on WhatsApp',
};

// "Visit Us" location section, before Explore other services. Same address,
// map query and pin as the Wraptors Dubai site (Wraptors Demo: VisitUs.jsx).
export const visitUs = {
  title: 'Visit Us',
  addressLine: '32 9B St, Al Quoz Industrial Area 4, Dubai — Unit B05',
  mapsQuery: 'Unit B05, 32 9B St, Al Quoz Industrial Area 4, Dubai',
  coords: '25.1225728,55.2354906', // where Google places Unit B05
};

// Explore other services: compact photo boxes like the film finishes.
// Names, photos and links are the Wraptors Dubai site's own service pages.
export const otherServices = {
  title: 'Explore other services',
  linkBase: 'https://wraptorsdubai.com',
  items: [
    { id: 'wraps', name: 'Vehicle Wraps', href: '/services/wraps/', image: '/img/svc-wraps-480.webp' },
    { id: 'ceramic', name: 'Ceramic Coating', href: '/services/ceramic/', image: '/img/svc-ceramic-480.webp' },
    { id: 'tint', name: 'Window Tint', href: '/services/tint/', image: '/img/svc-tint-480.webp' },
    { id: 'starlight', name: 'Starlight Headliner', href: '/services/starlight/', image: '/img/svc-starlight-480.webp' },
    { id: 'custom-builds', name: 'Custom Builds', href: '/services/custom-builds/', image: '/img/svc-custom-builds-480.webp' },
  ],
};

export const faq = {
  title: 'Questions before you book',
  items: [
    { q: 'What is paint protection film (PPF)?', a: 'PPF is a clear or coloured film fitted over your car’s paint. It adds a protective layer that helps guard against stone chips, light scratches and everyday road exposure.' },
    { q: 'Where do you install PPF in Dubai?', a: 'At the Wraptors Dubai studio: 32 9B St, Unit B05, Al Quoz Industrial Area 4. Request a quote and we arrange a time for your car.' },
    { q: 'How long does installation take?', a: 'It depends on the car and the coverage you choose. We confirm the timing with your quote.' },
    { q: 'Will I be able to see the film?', a: 'Clear gloss film is designed to sit almost invisibly on the paint. Ask us if you would like a different finish.' },
    { q: 'Can the film be removed later?', a: 'Yes. When it is removed professionally, the film comes off and leaves the factory paint underneath intact.' },
    // 12-year warranty is confirmed for the two offers; scope for the other
    // packages isn't, so this answer doesn't claim it for everything.
    { q: 'Is there a warranty?', a: 'Yes. Both full body PPF offers come with a 12-year warranty. For other packages, we confirm the warranty with your quote.' },
    { q: 'How do I look after the car afterwards?', a: 'We give you aftercare instructions at handover, including when it is safe to wash the car.' },
  ],
};

// Trust box (2x2) right after the photos.
// Sources: established 2016 and 1,000+ reviews are the client's own figures
// (2026-12-05; the Dubai site's Academy badge says "EST. 2015"); "16
// locations worldwide" is stated on the live Wraptors Dubai site. The
// address is the Dubai studio. Don't add a vehicles-completed count unless
// Wraptors supplies one.
export const trustStats = [
  { title: '1,000+ reviews', text: 'From Wraptors clients worldwide' },
  { title: '10+ years in business', text: 'Established in 2016' },
  { title: '16 locations worldwide', text: 'Canada, USA, UAE and South Africa' },
  { title: 'Dubai studio', text: '32 9B St, Unit B05, Al Quoz Industrial Area 4' },
];

// Footer. Verified details only: the description is the Wraptors Dubai
// site's own (schema description); "16 locations worldwide" is on the live
// site; services are the wraptorsdubai.com service pages (same order as that
// site's footer). Socials = the accounts the Dubai site links to.
// hours: Wraptors Dubai opening hours as listed on Google (client, 2026-12-08).
//   Shown as its own column beside Contact; empty list hides it.
// legal: empty until real Privacy / Terms pages exist (hidden while empty).
export const footer = {
  // PPF-specific description for this page (2026-12-09 SEO brief wording).
  description: 'Wraptors provides premium paint protection film installation in Dubai, offering clear and colour PPF for drivers looking to protect and enhance their vehicles. Explore our full-body PPF packages and request a personalised quote.',
  quoteCta: 'Get a quote',
  whatsappCta: 'WhatsApp us',
  servicesTitle: 'Services',
  linkBase: 'https://wraptorsdubai.com',
  services: [
    { label: 'Paint Protection Film (Clear & Colour)', href: '/services/ppf/' },
    { label: 'Vehicle Wraps', href: '/services/wraps/' },
    { label: 'Window Tint', href: '/services/tint/' },
    { label: 'Ceramic Coating', href: '/services/ceramic/' },
    { label: 'Starlight Headliner', href: '/services/starlight/' },
    { label: 'Auto Detailing', href: '/services/detailing/' },
    { label: 'Custom Interiors', href: '/services/custom-interiors/' },
    { label: 'Stripes & Decals', href: '/services/stripes-decals/' },
    { label: 'Caliper Painting', href: '/services/caliper-painting/' },
    { label: 'Wheel Painting', href: '/services/wheel-painting/' },
    { label: 'Chrome Delete', href: '/services/chrome-delete/' },
    { label: 'Custom Builds', href: '/services/custom-builds/' },
  ],
  contactTitle: 'Contact',
  mapsQuery: 'Unit B05, 32 9B St, Al Quoz Industrial Area 4, Dubai',
  hoursTitle: 'Hours',
  hours: [
    { day: 'Mon', time: '9 a.m.–7 p.m.' },
    { day: 'Tue', time: '9 a.m.–7 p.m.' },
    { day: 'Wed', time: '9 a.m.–7 p.m.' },
    { day: 'Thu', time: '9 a.m.–7 p.m.' },
    { day: 'Fri', time: '9:30 a.m.–7 p.m.' },
    { day: 'Sat', time: '9 a.m.–7 p.m.' },
    { day: 'Sun', time: 'Closed' },
  ],
  socials: [
    { network: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/wraptors.dubai/' },
  ],
  network: 'Part of Wraptors · 16 locations worldwide',
  legal: [],
};

export const finalCta = {
  title: 'Get your price today.',
  lead: 'One short form. No obligation to book.',
  primary: 'Get my price',
  whatsapp: 'Ask on WhatsApp',
};
