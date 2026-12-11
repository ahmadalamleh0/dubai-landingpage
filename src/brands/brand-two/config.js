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
import { buildPackages } from '../shared/services.js';

export const brand = {
  name: 'Brand Two', // PLACEHOLDER
  logo: null, // PLACEHOLDER
  city: 'Dubai',
  whatsapp: '971567279727', // digits only — Wraptors Dubai number, CONFIRM
  phoneDisplay: '+971 56 727 9727', // CONFIRM
  phoneHref: 'tel:+971567279727', // CONFIRM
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
    image: 'porscheChalk', imagePosition: '50% 50%',
    imageAlt: 'Chalk-coloured Porsche 911, bonnet and headlight',
  },
  {
    id: 'vinyl-wrap', price: 6500,
    image: 'cybertruckWraps', imagePosition: '40% 60%',
    imageAlt: 'Two Tesla Cybertrucks wrapped in pink and teal',
  },
]);

export const hero = {
  h1: 'Paint protection film and wraps in Dubai', // the page H1 (small line)
  title: 'Clear PPF, colour PPF and vinyl wraps, finished with ceramic coating.',
  // {from} is replaced with the lowest package price (e.g. AED 6,500 + VAT).
  lead: 'Three packages from {from}. Ceramic coating is complimentary with each.',
  primaryCta: 'Enquire now',
  whatsappCta: 'WhatsApp',
  image: 'bentayga',
  imageAlt: 'Grey Bentley Bentayga parked outside',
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
  image: 'waterBeading',
  imageAlt: 'Water beading on a satin black BMW',
};

// Full-bleed photo between the packages and the portfolio.
export const feature = {
  image: 'huracanStreet',
  imageAlt: 'Matte black Lamborghini Huracán parked on the street',
  caption: 'From the portfolio',
};

export const portfolio = {
  kicker: 'Portfolio',
  title: 'Photographs of real installations.',
  items: [
    { image: 'yellowFront', alt: 'Yellow Ferrari F8 in a studio lit with white strip lights', pos: '50% 55%' },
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

export const nav = [
  { label: 'Packages', href: '#packages' },
  { label: 'Portfolio', href: '#portfolio' },
];

export const footer = {
  line: 'Clear PPF, Colour PPF and Vinyl Wrap in Dubai.',
  poweredBy: 'Powered by Wraptors',
};
