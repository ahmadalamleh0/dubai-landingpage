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
import { buildPackages } from '../shared/services.js';

export const brand = {
  name: 'Brand One', // PLACEHOLDER
  logo: null, // PLACEHOLDER
  city: 'Dubai',
  whatsapp: '971567279727', // digits only — Wraptors Dubai number, CONFIRM
  phoneDisplay: '+971 56 727 9727', // CONFIRM
  phoneHref: 'tel:+971567279727', // CONFIRM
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
    image: 'bmwInstall', imagePosition: '50% 38%',
    imageAlt: 'Installer squeegeeing film onto the bonnet of a grey BMW',
  },
  {
    id: 'colour-ppf', price: 15000,
    image: 'mclarenSatin', imagePosition: '50% 50%',
    imageAlt: 'Satin black McLaren, front wing and headlight',
  },
  {
    id: 'vinyl-wrap', price: 5500,
    image: 'mclarenWrap', imagePosition: '50% 45%',
    imageAlt: 'Orange McLaren being wrapped in the studio',
  },
]);

export const hero = {
  h1: 'Paint protection film & wraps in Dubai', // the page H1 (small line)
  title: 'Three packages. Every price on the page.',
  ceramicNote: 'Complimentary ceramic coating with every package.',
  primaryCta: 'Get a quote',
  whatsappCta: 'WhatsApp us',
  image: 'urusGrey',
  imageAlt: 'Grey Lamborghini Urus under the studio lights',
};

export const packagesSection = {
  kicker: 'Packages',
  title: 'Pick the work. The price is already here.',
  includesLabel: 'Included',
  cta: 'Get a quote',
};

export const ceramic = {
  kicker: 'Included',
  title: 'Ceramic coating comes with every package.',
  lead: 'Clear PPF, Colour PPF or Vinyl Wrap: the ceramic coating is complimentary, not an add-on.',
  image: 'waterBeading',
  imageAlt: 'Water beading on a satin black BMW',
};

export const work = {
  kicker: 'Work',
  title: 'Real cars. Real installations.',
  items: [
    { image: 'yellowF8', alt: 'Yellow Ferrari F8 in a studio lit with white strip lights', pos: '50% 60%' },
    { image: 'porscheInstall', alt: 'Installer applying film to the front of a blue Porsche', pos: '50% 40%' },
    { image: 'mclarenWheel', alt: 'Satin black McLaren wheel and orange brake caliper', pos: '50% 50%' },
    { image: 'yellowInstall', alt: 'Hands fitting film around the headlight of a yellow car', pos: '50% 50%' },
    { image: 'ferrariWheel', alt: 'Gold wheel on a white Ferrari', pos: '50% 50%' },
  ],
};

export const steps = {
  kicker: 'How it works',
  items: [
    { title: 'Tell us the car', text: 'Make, model and the package you want.' },
    { title: 'We confirm on WhatsApp', text: 'We reply to confirm the package and price for your car.' },
    { title: 'Book your date', text: 'Pick a day that suits you and we take it from there.' },
  ],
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
  { label: 'Enquire', href: '#enquire' },
];

export const footer = {
  line: 'Clear PPF · Colour PPF · Vinyl Wrap · Dubai',
  poweredBy: 'Powered by Wraptors',
};
