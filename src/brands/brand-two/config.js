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
import { REVIEWS } from '../../shared/reviews.js';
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
  paper: '#f2ede4', // ivory
  paperDeep: '#e8e1d5',
  ink: '#16150f',
  inkSoft: '#5f5a50',
  rule: 'rgb(22 21 15 / 0.14)',
  accent: '#1f3d31', // deep green
  accentSoft: '#d4e0d6',
  night: '#12110d', // dark sections
};

// Prices: client update 2026-12-18, the same limited-time offer prices as
// Brand One (was 11,000 / 16,000 / 6,500, confirmed 2026-12-11). Names follow
// the client's list: "Full PPF (Clear or Matte)", "Full Colour PPF",
// "Full Vinyl Wrap".
export const packages = buildPackages([
  {
    id: 'clear-ppf', price: 7999,
    name: 'Full PPF', finish: 'Clear or Matte',
    summary: 'Paint protection film over the whole car, clear or matte. It takes the stone chips and road wear, and your car keeps its own colour.',
    image: 'porscheTargaPpf', imagePosition: '50% 58%', // client, 2026-12-15 (the AMG photo moved to the photos, 1st)
    imageAlt: 'Installer fitting clear film to the door of a black Porsche 911 Targa',
  },
  {
    id: 'colour-ppf', price: 10000,
    name: 'Full Colour PPF',
    image: 'gwagonGreyStudio', imagePosition: '50% 50%', // client, 2026-12-15
    imageAlt: 'Grey Mercedes-AMG G-Class in the studio with an installer at the front',
  },
  {
    id: 'vinyl-wrap', price: 3499,
    name: 'Full Vinyl Wrap',
    image: 'urusWrapTeam', imagePosition: '50% 50%', // client, 2026-12-15 (replaced the lilac Porsche, now in the photos)
    imageAlt: 'Installers fitting vinyl wrap to the front of a blue Lamborghini Urus in the studio',
  },
]);

// The limited-time offer section: the three packages
// plus Roof Wrap at AED 599 (client, 2026-12-17). The Window Tint card was
// removed (client, 2026-12-18); tint has its own section. Roof Wrap isn't a builder
// film and carries no ceramic coating badge (not confirmed for it).
export const offers = [
  ...packages,
  ...buildPackages([
    {
      id: 'roof-wrap', price: 599,
      image: 'amgGt', imagePosition: '50% 45%', // client, 2026-12-18 (was taycanRoof)
      imageAlt: 'Satin grey Mercedes-AMG GT 4-door from behind in the studio, under the bar lights',
    },
  ]),
];

// Window tint, its own section after the packages (client, 2026-12-17).
// Only the service and the price were supplied: no film brand, shade,
// heat or UV figures, or warranty. "+ VAT" like every other price on the
// page (CONFIRM).
export const tint = {
  // Copy: client, 2026-12-18 (campaign redesign).
  badge: 'Limited-time offer',
  title: 'Full-car window tinting',
  text: 'Complete window tinting for your vehicle, professionally installed for a cleaner look and a more comfortable driving experience.',
  price: 999,
  priceLabel: 'Full-car window tint package',
  cta: 'Enquire on WhatsApp',
  message: (brand) => `Hi ${brand.name}, I'd like to ask about the full-car window tint offer (AED 999 + VAT).`,
  image: 'gwagonBlackTint', imagePosition: '58% 62%', // client, 2026-12-18: Hamilton's Window Tint photo
  imageAlt: 'Black Mercedes G-Class with tinted windows, parked outside under a cloudy sky',
};

// Google reviews: the same Wraptors Dubai reviews as /quote/ (shared/reviews.js).
export const reviews = {
  label: 'Our Dubai client experiences',
  title: 'Our reviews',
  sub: 'Reviews from our Dubai clients on Google.',
  items: REVIEWS,
};

// Search and sharing. Prices in the description come from `packages`, so
// they can't drift from the page.
const [clear, colour, wrap] = packages;
export const seo = {
  title: `${brand.name} | Premium PPF & Vinyl Wraps in Dubai`,
  description: `Full PPF ${priceText(clear)}, Full Colour PPF ${priceText(colour)} and Full Vinyl Wrap ${priceText(wrap)} in Dubai, each with complimentary ceramic coating. Enquire on WhatsApp.`,
  ogTitle: `${brand.name} | Premium PPF and vinyl wraps in Dubai`,
  ogDescription: 'Clear PPF, colour PPF and vinyl wraps, finished with complimentary ceramic coating.',
  ogImage: '/brands/brand-two/og.jpg', // 1200×630
  ogImageAlt: 'Chalk-coloured Porsche 911',
  themeColor: '#f2ede4',
};

// Hero copy: client brief 2026-12-14 (what we offer, what you get, what it
// costs). The eyebrow is the page H1.
export const hero = {
  // Location marker above the kicker, same as Brand One (client, 2026-12-15).
  location: 'Al Quoz, Dubai',
  h1: 'Premium PPF & vinyl wraps in Dubai',
  title: 'Give your car the protection and finish it deserves.',
  // {from} is replaced with the lowest package price (e.g. AED 3,499 + VAT).
  // Window tint added to the service list (client, 2026-12-18).
  lead: 'Clear PPF, colour PPF, premium vinyl wraps and window tint. Packages starting from {from}.',
  // Quiet availability line by the hero buttons (client, 2026-12-18).
  // CONFIRM: keep only while Wraptors' PPF booking capacity is genuinely limited.
  availability: 'Limited PPF installation slots currently available.',
  heroCta: 'Get your price today', // hero button; header and dock keep primaryCta
  primaryCta: 'Enquire now',
  whatsappCta: 'WhatsApp us',
  image: 'bmwM4Matte',
  imageAlt: 'Front of a matte black BMW M4: bonnet, kidney grille and headlight',
};

export const packagesSection = {
  // Heading only, no eyebrow (client, 2026-12-15).
  title: 'Limited time offer',
};

export const portfolio = {
  label: 'Portfolio', // not shown; the section is photos only
  items: [
    { image: 'sclassFoam', alt: 'Silver Mercedes S-Class covered in snow foam in the studio', pos: '50% 60%' }, // client, 2026-12-15 (1st photo)
    { image: 'urusMatteRear', alt: 'Matte black Lamborghini Urus from the rear, next to a silver Mercedes S-Class in the studio', pos: '50% 70%' }, // client, 2026-12-15 (2nd photo; story sticker and status bar cropped out)
    { image: 'yellowHood', alt: 'Bonnet and headlight of a yellow Ferrari', pos: '50% 50%' },
    { image: 'blueBumperSqueegee', alt: 'Installer squeegeeing clear film onto the front bumper of a blue car', pos: '50% 50%' }, // client, 2026-12-15 (4th photo, replaced the purple Urus)
    { image: 'redViperPpf', alt: 'Installer smoothing clear film over the bonnet of a red Dodge Viper', pos: '50% 45%' }, // client, 2026-12-15 (5th photo, replaced the lilac Porsche)
    { image: 'gwagon', alt: 'Mercedes G-Class covered in foam during preparation', pos: '50% 50%' },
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
};

// "Build your package": Car → Film → Add-ons → Price (replaces the old
// enquiry form). Body-style pictures: see shared/vehicles.js. Tint is priced
// on the call (client, 2026-12-14); no fit options or deposit.
export const builder = shared.builder;

// Package price badge (starburst).
export const priceBadge = { small: 'Free', big: 'Ceramic coating' };

export const paintLayers = shared.paintLayers;
export const howItWorks = shared.howItWorks([
  { image: 'mercedesClearFilm', pos: '50% 40%', alt: 'Installer smoothing clear film over the bonnet of a black Mercedes-AMG' }, // client, 2026-12-15 (moved from the photos)
  // Calendar with a ring drawing itself around the 17th (client, 2026-12-15).
  // mark: a path in the image's own 612 x 612 pixels; the photo is square
  // in a square frame, so it lines up at every size.
  {
    image: 'calendarRed', pos: '50% 50%', alt: 'Wall calendar with a date circled',
    mark: { viewBox: '0 0 612 612', d: 'M398 333 C391 313 352 311 337 326 C322 341 329 375 352 385 C377 395 405 380 405 355 C405 336 389 324 364 323' },
  },
  { image: 'gwagon', pos: '50% 50%', alt: 'Mercedes G-Class covered in foam during preparation' }, // client, 2026-12-15 (drop off: the 6th portfolio photo; was yellowInstall)
  { image: 'yellowInstall', pos: '50% 50%', alt: 'Hands fitting film around the headlight of a yellow car' }, // client, 2026-12-15 (pick up: was the drop-off photo; urusGrey before)
]);
export const faq = shared.faq(packages);
export const callback = shared.callback(packages);
// plain: on the page background with a road map (client, 2026-12-14).
export const warranty = shared.warranty;
// Two photo cards (cleared photos not used elsewhere on this page).
export const whyChoose = shared.whyChoose(brand, {
  1: { image: 'urusFront', pos: '50% 45%', alt: 'Two-tone Lamborghini Urus with clear film over the front' },
  2: { image: 'clearFilmStretch', pos: '50% 58%', alt: 'Installer stretching clear film around the headlight of a grey car' }, // client, 2026-12-15
});
export const location = { ...shared.location(brand), plain: true };
export const otherServices = shared.otherServices;
export const trustPill = shared.trustPill;
export const offerBar = shared.offerBar;
export const ppfIntro = shared.ppfIntro(brand);
export const ppfEducation = shared.ppfEducation(brand, { image: 'bmwInstall', pos: '50% 38%', alt: 'Installer squeegeeing paint protection film onto the bonnet of a grey BMW' });

export const nav = [
  { label: 'Packages', href: '#packages' },
  { label: 'How it works', href: '#how' },
  { label: 'Portfolio', href: '#portfolio' },
];

export const footer = shared.footer({
  description: 'Paint protection film, vinyl wraps and window tint for cars in Dubai. Clear or colour PPF, or a full wrap, fitted at our Al Quoz studio and finished with complimentary ceramic coating.',
  workHref: '#portfolio',
  ceramicHref: '#packages', // no ceramic section on this page (removed 2026-12-14)
});
