// BRAND TWO — everything editable for this brand lives in this file:
// name, logo, colours, prices, photos and copy.
//
// Positioning: calm and considered. Ivory and ink with a deep green accent,
// soft pill buttons, lighter-weight Manrope, more white space.
//
// PLACEHOLDERS (replace before launch):
//   brand.name   temporary name, shown as a typographic logo
//   brand.logo   null until a logo file is supplied, e.g.
//                { src: '/brand-two/logo.svg', width: 150, height: 30 }
//   contact      currently the Wraptors Dubai WhatsApp/phone (Wraptors
//                fulfils every order); confirm or replace
import { buildPackages, priceText } from '../shared/services.js';
import * as shared from '../shared/content.js';

export const id = 'brand-two'; // folder, route and data-page id; don't change

export const brand = {
  name: 'Brand Two', // PLACEHOLDER
  logo: null, // PLACEHOLDER
  // PLACEHOLDER: null shows no icon (never the Wraptors one). When supplied:
  // { svg: '/brands/brand-two/favicon.svg', png32: '/brands/brand-two/favicon-32.png',
  //   apple: '/brands/brand-two/apple-touch-icon.png' } (files in public/brands/brand-two/)
  favicon: null,
  city: 'Dubai',
  whatsapp: '971567279727', // digits only — Wraptors Dubai number for now, CONFIRM
  phoneDisplay: '+971 56 727 9727', // CONFIRM
  phoneHref: 'tel:+971567279727', // CONFIRM
};

// The brand's own domain. PLACEHOLDER until supplied: with url null the page
// is always noindex, with no canonical, sitemap or structured data. Even with
// a url, the page only becomes indexable in the brand's own production build
// (BRAND=brand-two BRAND_PUBLIC=1, see README "Brand pages").
export const site = {
  url: null, // e.g. 'https://<domain>' — https origin, no trailing slash
};

// Analytics: this brand's own GA4 property. PLACEHOLDER. Loads only in the
// brand's public production build (same rule as indexing), never in previews.
export const analytics = {
  ga4Id: null, // e.g. 'G-XXXXXXXXXX'
};

// Colours: each key becomes a CSS variable on the page (--accent etc.).
export const theme = {
  paper: '#f2ede4', // ivory
  paperDeep: '#e8e1d5',
  ink: '#16150f',
  inkSoft: '#5f5a50',
  rule: 'rgb(22 21 15 / 0.14)',
  accent: '#1f3d31', // deep green
  accentSoft: '#d4e0d6',
  night: '#12110d', // dark sections
};

// Prices CONFIRMED in the brief (2026-12-11): Brand One + AED 1,000 each.
export const packages = buildPackages([
  {
    id: 'clear-ppf', price: 11000,
    image: 'ferrariNose', imagePosition: '50% 50%',
    imageAlt: 'Front of a white Ferrari',
  },
  {
    id: 'colour-ppf', price: 16000,
    image: 'mclarenSatin', imagePosition: '50% 50%',
    imageAlt: 'Satin black McLaren, front wing and headlight',
  },
  {
    id: 'vinyl-wrap', price: 6500,
    image: 'mclarenWrap', imagePosition: '50% 40%',
    imageAlt: 'Orange McLaren being wrapped in the studio',
  },
]);

// Search and sharing. Prices in the description come from `packages`, so
// they can't drift from the page.
const [clear, colour, wrap] = packages;
export const seo = {
  title: `${brand.name} | Clear PPF, Colour PPF & Vinyl Wrap in Dubai`,
  description: `Clear PPF ${priceText(clear)}, Colour PPF ${priceText(colour)} and Vinyl Wrap ${priceText(wrap)} in Dubai, each with complimentary ceramic coating. Enquire on WhatsApp.`,
  ogTitle: `${brand.name} | PPF and wraps in Dubai`,
  ogDescription: 'Clear PPF, colour PPF and vinyl wraps, finished with complimentary ceramic coating.',
  ogImage: '/brands/brand-two/og.jpg', // 1200×630
  ogImageAlt: 'Chalk-coloured Porsche 911',
  themeColor: '#f2ede4',
};

export const hero = {
  h1: 'Paint protection film and wraps in Dubai', // the page H1 (small line)
  title: 'Clear PPF, colour PPF and vinyl wraps, finished with ceramic coating.',
  // {from} is replaced with the lowest package price (e.g. AED 6,500 + VAT).
  lead: 'Three packages from {from}. Ceramic coating is complimentary with each.',
  primaryCta: 'Enquire now',
  whatsappCta: 'WhatsApp',
  image: 'urusFront',
  imageAlt: 'Lamborghini Urus with clear film being fitted over the bonnet in the studio',
};

export const packagesSection = {
  kicker: 'The packages',
  title: 'Choose the finish. Ceramic coating is on us.',
  includesLabel: 'Includes',
  cta: 'Enquire about', // + package name
};

export const ceramic = {
  kicker: 'With every package',
  title: 'Complimentary ceramic coating.',
  lead: 'Whichever package you choose, Clear PPF, Colour PPF or Vinyl Wrap, the ceramic coating is included in the price.',
  image: 'mclarenWheel',
  imageAlt: 'Satin black McLaren wheel and orange brake caliper',
};

export const portfolio = {
  label: 'Portfolio', // not shown; the section is photos only
  items: [
    { image: 'porscheChalk', alt: 'Chalk-coloured Porsche 911, bonnet and headlight', pos: '50% 45%' },
    { image: 'gwagon', alt: 'Mercedes G-Class covered in foam during preparation', pos: '50% 50%' },
    { image: 'yellowHood', alt: 'Bonnet and headlight of a yellow Ferrari', pos: '50% 50%' },
    { image: 'ferrariWheel', alt: 'Gold wheel on a white Ferrari', pos: '50% 50%' },
  ],
};

export const enquiry = {
  kicker: 'Enquire',
  title: 'Tell us about your car.',
  lead: 'Choose a package and we’ll reply on WhatsApp to confirm it for your car.',
  packageLabel: 'Package',
  vehicleLabel: 'Car make and model',
  vehiclePlaceholder: 'e.g. Range Rover Sport, 2025',
  submit: 'Send enquiry on WhatsApp',
  sending: 'Sending…',
  errorText: 'Your enquiry didn’t go through. Please try again, or',
  privacy: 'We only use your details to reply to this enquiry.',
  sentTitleDelivered: 'Thank you, we have your details',
  sentBodyDelivered: 'We’ll reply shortly. WhatsApp has opened too, if you’d rather message us there now.',
  sentTitle: 'One last step',
  sentBody: 'WhatsApp has opened with your enquiry. Press send and we’ll reply. If it didn’t open, use the button below.',
  sentCta: 'Open WhatsApp',
  callLabel: 'Or call',
};

// "Build your package": Car → Film → Add-ons → Price (replaces the old
// enquiry form). Body-style pictures: see shared/vehicles.js. Tint is priced
// on the call (client, 2026-12-14); no fit options or deposit.
export const builder = {
  title: 'Build your PPF package',
  steps: ['Car', 'Film', 'Add-ons', 'Price'],
  progressLabel: 'Steps',
  previewCaption: 'Your car,',
  carTitle: 'What do you drive?',
  yearLabel: 'Year', yearPlaceholder: 'Year',
  makeLabel: 'Make', makePlaceholder: 'Make', otherMake: 'Other make',
  modelLabel: 'Model', modelPlaceholder: 'Model',
  otherLabel: 'Make and model', otherPlaceholder: 'e.g. Genesis GV80',
  bodyHint: 'Choose your year, make and model and we’ll match the body style. Or pick the closest one here.',
  bodyLegend: 'Body style',
  carError: 'Choose the make and model of your car.',
  packageTitle: 'Which film do you want?',
  packageError: 'Choose a package.',
  promo: { title: 'Ceramic coating included', text: 'Every package comes with complimentary ceramic coating.' },
  includedLabel: 'Included',
  tint: {
    title: 'Add window tint?',
    label: 'Window tint',
    lineLabel: 'Window tint',
    priceNote: 'Priced on your call',
    options: [
      { id: 'none', label: 'No tint' },
      { id: 'front', label: 'Front two' },
      { id: 'all', label: 'All around' },
    ],
  },
  priceTitle: 'Your starting price',
  priceFrom: 'Starting from',
  priceNote: 'Plus VAT. We confirm the final price for your car on a short call.',
  bookCall: 'Book my call',
  callNow: 'Call now',
  back: 'Back',
  next: 'Next',
  seePrice: 'See my price',
};

// Package price badge (starburst).
export const priceBadge = { small: 'Free', big: 'Ceramic coating' };

export const paintLayers = shared.paintLayers;
export const howItWorks = shared.howItWorks([
  { image: 'yellowF8', pos: '50% 60%', alt: 'Yellow Ferrari F8 in the studio under strip lights' },
  { image: 'porscheInstall', pos: '50% 40%', alt: 'Installer working on the front of a blue Porsche' },
  { image: 'yellowInstall', pos: '50% 50%', alt: 'Hands fitting film around the headlight of a yellow car' },
  { image: 'urusGrey', pos: '50% 50%', alt: 'Grey Lamborghini Urus under the studio lights' },
]);
export const faq = shared.faq(packages);
export const callback = shared.callback(packages);
export const location = shared.location(brand);

export const nav = [
  { label: 'Packages', href: '#packages' },
  { label: 'How it works', href: '#how' },
  { label: 'Portfolio', href: '#portfolio' },
];

export const footer = shared.footer({
  description: 'Paint protection film and vinyl wraps for cars in Dubai. Clear or colour PPF, or a full wrap, fitted at our Al Quoz studio and finished with complimentary ceramic coating.',
  workHref: '#portfolio',
});
