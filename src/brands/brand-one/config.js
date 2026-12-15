// BRAND ONE — everything editable for this brand lives in this file:
// name, logo, colours, prices, photos and copy.
//
// Positioning: direct and technical. Black, one signal-orange accent, square
// edges, Bebas Neue numerals. Prices shown everywhere, no fuss.
//
// PLACEHOLDERS (replace before launch):
//   brand.name   temporary name, shown as a typographic logo
//   brand.logo   null until a logo file is supplied, e.g.
//                { src: '/brand-one/logo.svg', width: 140, height: 28 }
//   contact      currently the Wraptors Dubai WhatsApp/phone (Wraptors
//                fulfils every order); confirm or replace
import { buildPackages, priceText } from '../shared/services.js';
import * as shared from '../shared/content.js';

export const id = 'brand-one'; // folder, route and data-page id; don't change

export const brand = {
  name: 'Brand One', // PLACEHOLDER
  logo: null, // PLACEHOLDER
  // PLACEHOLDER: null shows no icon (never the Wraptors one). When supplied:
  // { svg: '/brands/brand-one/favicon.svg', png32: '/brands/brand-one/favicon-32.png',
  //   apple: '/brands/brand-one/apple-touch-icon.png' } (files in public/brands/brand-one/)
  favicon: null,
  city: 'Dubai',
  whatsapp: '971567279727', // digits only — Wraptors Dubai number for now, CONFIRM
  phoneDisplay: '+971 56 727 9727', // CONFIRM
  phoneHref: 'tel:+971567279727', // CONFIRM
};

// The brand's own domain. PLACEHOLDER until supplied: with url null the page
// is always noindex, with no canonical, sitemap or structured data. Even with
// a url, the page only becomes indexable in the brand's own production build
// (BRAND=brand-one BRAND_PUBLIC=1, see README "Brand pages").
export const site = {
  url: null, // e.g. 'https://<domain>' — https origin, no trailing slash
  // This brand's Netlify project address, e.g. '<project>.netlify.app'.
  // PENDING until the project exists. With url and this set, the public
  // build 301s the netlify.app address to the domain (no duplicate site).
  netlifyHost: null,
};

// Analytics: this brand's OWN GA4 property and Meta Pixel (never the
// Wraptors Dubai or the other brand's IDs). PLACEHOLDER. Both load only in the
// brand's public production build (same rule as indexing) and only on
// site.url's hostname (+ www), so previews and *.netlify.app never send hits.
export const analytics = {
  ga4Id: null, // e.g. 'G-XXXXXXXXXX'
  metaPixelId: null, // e.g. '123456789012345' (digits only)
};

// Colours: each key becomes a CSS variable on the page (--accent etc.).
export const theme = {
  bg: '#0a0a0a',
  surface: '#131313',
  text: '#f3f2ef',
  muted: '#9b9b98',
  line: 'rgb(255 255 255 / 0.12)',
  accent: '#ff5a1f', // signal orange
  accentInk: '#0a0a0a', // text on the accent
};

// Prices CONFIRMED in the brief (2026-12-11). Change the numbers only.
export const packages = buildPackages([
  {
    id: 'clear-ppf', price: 10000,
    image: 'porsche996Red', imagePosition: '50% 50%', // client, 2026-12-15
    imageAlt: 'Glossy red Porsche 911, bonnet and headlights',
  },
  {
    id: 'colour-ppf', price: 15000,
    image: 'corvetteOrangeGarage', imagePosition: '50% 56%', // client, 2026-12-15
    imageAlt: 'Orange Chevrolet Corvette in a car park, front three-quarter view',
  },
  {
    id: 'vinyl-wrap', price: 5500,
    image: 'aventadorPinkWrap', imagePosition: '50% 50%', // client, 2026-12-15
    imageAlt: 'Satin pink wrap on a Lamborghini Aventador, rear wing and side intake',
  },
]);

// Search and sharing. Prices in the description come from `packages`, so
// they can't drift from the page.
const [clear, colour, wrap] = packages;
export const seo = {
  title: `${brand.name} | Clear PPF, Colour PPF & Vinyl Wrap in Dubai`,
  description: `Clear PPF ${priceText(clear)}, Colour PPF ${priceText(colour)} and Vinyl Wrap ${priceText(wrap)} in Dubai. Complimentary ceramic coating with every package. Get a quote on WhatsApp.`,
  ogTitle: `${brand.name} | PPF and wraps in Dubai`,
  ogDescription: 'Three packages, every price on the page. Complimentary ceramic coating with each one.',
  ogImage: '/brands/brand-one/og.jpg', // 1200×630
  ogImageAlt: 'Grey Lamborghini Urus under studio lights',
  themeColor: '#0a0a0a',
};

// Hero copy: client brief 2026-12-14. The eyebrow is the page H1.
export const hero = {
  h1: 'Paint protection film & wraps in Dubai',
  title: 'Everything you need to protect your paint.',
  lead: 'Explore our clear PPF and vinyl wrap packages, with coverage options and pricing laid out upfront.',
  ceramicNote: 'Free ceramic coating with every package.',
  heroCta: 'Explore packages', // hero button: scrolls to #packages
  primaryCta: 'Get your price today', // dock
  whatsappCta: 'WhatsApp us',
  image: 'amgGt',
  imageAlt: 'Satin grey Mercedes-AMG GT 63 from the rear, under the studio strip lights',
};

export const packagesSection = {
  // Heading only, like Brand Two (client, 2026-12-15).
  title: 'Limited time offer',
  includesLabel: 'Included',
  cta: 'Lock in your price today',
  pickerLabel: 'Choose a package to view',
  // Row labels of the comparison. Vinyl Wrap: the warranty is confirmed
  // with the quote (as the FAQ says); nothing new is promised.
  rows: { work: 'What it is', warranty: 'Warranty', included: 'Included', price: 'Price', warrantyByQuote: 'Confirmed with your quote' },
};

export const work = {
  // Heading only (client, 2026-12-15).
  title: 'Our portfolio',
  items: [
    // Client's order, 2026-12-15.
    { image: 'studioNightStory', alt: 'Matte black Lamborghini Urus and a red and white Mercedes S-Class in a studio under neon signs', pos: '50% 60%' },
    { image: 'slsStudioRear', alt: 'Black Mercedes SLS with its gullwing doors open in a studio with a mirrored floor', pos: '50% 50%' },
    { image: 'teamSteamBooth', alt: 'Three installers working on a blue car in a steam-filled preparation bay', pos: '50% 55%' },
    { image: 'mclarenBluePolish', alt: 'Installer machine-polishing the rear of a blue McLaren', pos: '50% 50%' },
    { image: 'audiMatteGrey', alt: 'Matte grey Audi with red brake calipers parked outside a building', pos: '50% 42%' },
    { image: 'porscheGreen911', alt: 'Bonnet and headlight of a dark green Porsche 911', pos: '50% 50%' },
    { image: 'taycanRed', alt: 'Rear of a red Porsche Taycan Turbo S with a black roof', pos: '50% 50%' },
    { image: 'filmInstallSqueegee', alt: 'Hands squeegeeing film onto a black car during installation', pos: '50% 45%' },
  ],
};

// How it works, Questions, call-back and location: shared wording
// (shared/content.js); photos are this brand's own picks.
// Client reference layout, 2026-12-15: the client's statement is the
// section heading, "How it works" its label, the steps the circles.
export const howItWorks = {
  kicker: 'How it works',
  statement: 'What we do is not just detailing. It’s care, experience and passion invested in every millimetre of your car.',
  lead: 'Four steps from your first call to picking up your car, protected.',
  cta: 'Ask us on WhatsApp',
  ...shared.howItWorks([
    { image: 'yellowHood', pos: '50% 50%', alt: 'Bonnet and headlight of a yellow Ferrari' },
    { image: 'porscheChalk', pos: '50% 45%', alt: 'Chalk-coloured Porsche 911, bonnet and headlight' },
    { image: 'gwagon', pos: '50% 50%', alt: 'Mercedes G-Class covered in foam during preparation' },
    { image: 'ferrariNose', pos: '50% 50%', alt: 'Front of a white Ferrari' },
  ]),
};
export const faq = shared.faq(packages);
export const callback = shared.callback(packages);
// Builder cars: the silver studio lineup cut from its black background
// (client, 2026-12-14; CONFIRM usage rights). Made for this dark page:
// tyres and dark trim are see-through and show the page behind them.
export const builder = {
  ...shared.builder,
  bodyImages: Object.fromEntries(['coupe', 'sedan', 'hatchback', 'suv', 'pickup'].map((id) => [id, `/brands/brand-one/body-${id}.webp`])),
};
export const warranty = shared.warranty;
// Brand One shows these as stat tiles (client reference, 2026-12-15): no
// paragraphs. 10,000+ projects, 10+ years and 16+ locations are the
// client's own figures (2026-12-15); the warranty is already on the page.
export const whyStats = {
  title: ['Why', 'choose', 'us'],
  feature: { value: '10,000+', label: 'Projects done' },
  wide: { value: `${shared.WARRANTY_YEARS}-year`, label: 'Warranty on Clear and Colour PPF' },
  small: [
    { value: '10+', label: 'Years of experience in car customisation' },
    { value: '16+', label: 'Locations' },
  ],
};
export const location = shared.location(brand);
export const otherServices = shared.otherServices;
export const brandIntro = shared.brandIntro(brand);
export const features = shared.features;
// "What is PPF": the client's explainer graphic, full width (2026-12-15).
// Its "5-year warranty" callout was painted out: this page offers 12 years.
export const ppfEducation = {
  ...shared.ppfEducation(brand, { image: 'urusFront', pos: '50% 45%', alt: 'Clear paint protection film being fitted over the front of a Lamborghini Urus' }),
  figure: {
    image: 'ppfExplained',
    alt: 'Black Lamborghini Huracán with its paint protection film panels drawn around it: self-healing protection, hydrophobic surface and crystal gloss finish',
    notes: [
      { title: 'Self-healing protection', text: 'Minor scratches disappear with heat, keeping your vehicle looking fresh longer.' },
      { title: 'Hydrophobic surface', text: 'Water, dirt, and road grime slide off easily for simpler maintenance and a cleaner finish.' },
      { title: 'Crystal gloss finish', text: 'Enhances paint depth and shine while maintaining a factory-like appearance.' },
    ],
  },
};

export const enquiry = {
  kicker: 'Enquire',
  title: 'Get your quote on WhatsApp.',
  lead: 'Choose a package, add your car and we reply on WhatsApp.',
  packageLabel: 'Package',
  vehicleLabel: 'Car make and model',
  vehiclePlaceholder: 'e.g. Porsche 911, 2025',
  submit: 'Send on WhatsApp',
  sending: 'Sending…',
  errorText: 'Your request didn’t go through. Please try again, or',
  privacy: 'We only use your details to reply to this enquiry.',
  sentTitleDelivered: 'Thanks, we’ve got your details',
  sentBodyDelivered: 'We’ll reply shortly. WhatsApp has opened too, if you’d rather message us there now.',
  sentTitle: 'Almost done',
  sentBody: 'WhatsApp has opened with your details. Press send and we’ll reply. If it didn’t open, use the button below.',
  sentCta: 'Send on WhatsApp',
  callLabel: 'Prefer to call?',
};

export const nav = [
  { label: 'Packages', href: '#packages' },
  { label: 'Work', href: '#work' },
  { label: 'How it works', href: '#how' },
  { label: 'Enquire', href: '#build' }, // the enquiry form was removed (client, 2026-12-15)
];

export const footer = shared.footer({
  description: 'Clear PPF, colour PPF and vinyl wraps in Dubai, fitted at our studio in Al Quoz. Three fixed packages with the price on the page, and complimentary ceramic coating with every one.',
  workHref: '#work',
  contactHref: '#build',
  ceramicHref: '#packages', // no ceramic section on this page
});
