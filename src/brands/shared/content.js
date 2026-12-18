// Copy both brands share for: How it works, Questions, the call-back form,
// the paint layers and the location sections. Each brand's config.js calls
// these with its own name and packages, so the wording stays in one place.
//
// Facts used, and where they come from:
//   studio address, areas served     src/shared/studio.js (shared with /quote/)
//   opening hours                    /quote/ footer (listed on Google, client
//                                    2026-12-08)
//   12-year warranty                 CONFIRM: on /quote/ it is confirmed for
//                                    the full-body PPF offers; shown here at
//                                    the client's request (2026-12-14) for
//                                    Clear and Colour PPF. Vinyl Wrap: not.
//   prices, complimentary coating    each brand's config.js
// Not stated anywhere (no figures given): install times, deposits.
import { AREAS, CONTACT, OTHER_SERVICES, SERVICES_SITE, STUDIO } from '../../shared/studio.js';

export const WARRANTY_YEARS = 12; // CONFIRM (see above)

// The warranty promoted across the page (client, 2026-12-15): hero badge,
// package cards, builder price step + WhatsApp message, offer strip. Always
// worded as a PPF warranty and shown only for these packages, since the
// Vinyl Wrap warranty is confirmed with the quote (see the FAQ).
export const WARRANTY_PACKAGES = ['clear-ppf', 'colour-ppf'];
export const warranty = {
  years: WARRANTY_YEARS,
  badge: `${WARRANTY_YEARS}-year PPF warranty`,
  card: `${WARRANTY_YEARS}-year warranty`,
  offer: `${WARRANTY_YEARS}-year warranty on Clear PPF and Colour PPF`,
  // Brand One's tag: big number + two stacked words (WarrantyTag).
  tag: { hero: ['Year', 'PPF warranty'], card: ['Year', 'Warranty'] },
  covers: (pkgId) => WARRANTY_PACKAGES.includes(pkgId),
};

// photos: four entries { image, pos, alt } from src/shared/images.js, one
// per step. Only photos cleared in docs/brand-image-inventory.md (no Wraptors
// signs or logos), and not ones the brand's page already shows.
export function howItWorks(photos) {
  return {
    title: 'How it works',
    warranty: { years: WARRANTY_YEARS, sealLabel: 'Year', text: `${WARRANTY_YEARS}-year warranty on PPF` },
    items: [
      {
        title: 'A short call',
        text: 'We talk through your car and the package, and confirm the price. Monday to Saturday, 9 am to 7 pm (Fridays from 9:30).',
        ...photos[0],
      },
      {
        title: 'Hold your date',
        text: 'Pick a day that suits you and we book your car in.',
        ...photos[1],
      },
      {
        title: 'Drop off',
        text: 'Every car is inspected and prepped before any film or coating goes on.',
        detail: 'At our studio in Al Quoz, Dubai',
        ...photos[2],
      },
      {
        title: 'Pick up, protected',
        text: 'We walk you around the car and explain the aftercare. Your warranty starts that day.',
        warranty: true,
        ...photos[3],
      },
    ],
  };
}

export function faq(packages) {
  const [clear, colour, wrap] = packages;
  return {
    title: 'Questions',
    items: [
      { q: 'How long will you have my car?', a: 'It depends on the car and the package. We confirm the timing with your quote, before you book.' },
      { q: 'How long is the warranty?', a: `${clear.name} and ${colour.name} come with a ${WARRANTY_YEARS}-year warranty. For ${wrap.name}, we confirm the warranty with your quote.` },
      { q: 'How does booking work?', a: 'Build your package or message us on WhatsApp. We confirm the price for your car, then book a day that suits you at our studio in Al Quoz.' },
      { q: 'Are the prices on this site final?', a: 'Each package price is shown plus VAT, with complimentary ceramic coating included. We confirm the price for your car before you book.' },
      { q: 'Do I need film if I am getting a ceramic coating?', a: 'They do different jobs. Film is a physical layer that takes stone chips and light scratches. Ceramic coating adds gloss and makes the car easier to wash. Every package we offer includes complimentary ceramic coating.' },
      { q: `${clear.name}, ${colour.name} or ${wrap.name}: what is the difference?`, a: `${clear.name}: ${clear.summary} ${colour.name}: ${colour.summary} ${wrap.name}: ${wrap.summary}` },
      { q: 'Can the film be removed later?', a: 'Yes. When it is removed professionally, the film comes off and leaves the factory paint underneath intact.' },
      { q: 'Where are you?', a: 'At our studio: 32 9B St, Unit B05, Al Quoz Industrial Area 4, Dubai. Open Monday to Saturday.' },
    ],
  };
}

// Call slots follow the studio's opening hours (Dubai time). Index = day of
// the week, 0 = Sunday. [first hour, closing hour): Mon–Sat 9 am–7 pm,
// Friday opens 9:30 so calls start at 10. null = closed.
const OPEN_HOURS = [null, [9, 19], [9, 19], [9, 19], [9, 19], [10, 19], [9, 19]];

export function callback(packages) {
  return {
    title: 'We’ll call you',
    topicLabel: 'What’s it about?',
    topics: [...packages.map((p) => p.name), 'Something else'],
    dayLabel: 'Day',
    hourLabel: 'Hour. We call you within it.',
    zoneLabel: 'Dubai time',
    todayLabel: 'Today',
    timeZone: 'Asia/Dubai',
    days: 7,
    hours: OPEN_HOURS,
    nameLabel: 'Name',
    phoneLabel: 'Phone',
    submit: 'Request a call',
    sending: 'Sending…',
    confirmPrefix: 'We’ll call you',
    note: 'WhatsApp opens with your request. Press send and we’ll call you then.',
    slotError: 'Choose a day and an hour for the call.',
    sentTitleDelivered: 'Thanks, we’ll call you',
    sentBodyDelivered: 'We have your request. WhatsApp has opened too, if you’d rather message us now.',
    sentTitle: 'One last step',
    sentBody: 'WhatsApp has opened with your request. Press send and we’ll call you at that time. If it didn’t open, use the button below.',
    sentCta: 'Open WhatsApp',
  };
}

// The film, top to bottom (Clear PPF).
export const paintLayers = {
  title: 'What actually goes on your paint',
  lead: 'Paint protection film, layer by layer.',
  layers: [
    { kind: 'coat', name: 'Top coat', text: 'The outer layer that faces the weather.' },
    { kind: 'film', name: 'Film', text: 'Takes the hit from stone chips.' },
    { kind: 'adhesive', name: 'Adhesive', text: 'Holds the film to the paint.' },
    { kind: 'paint', name: 'Your paint', text: 'Untouched, underneath.' },
  ],
};

// "Why choose <brand>?" carousel (client brief 2026-12-15, written for
// Wraptors Dubai; adapted per brand, since brand pages never name Wraptors).
// Card 04 describes the packages these pages actually sell (no panel-only
// coverage is offered here). No figures, certifications, film makers or
// facility specs: none are confirmed.
// photos: { <card index>: { image, pos, alt } } — cleared photos the brand's
// page doesn't already show. Cards without one get a typographic treatment
// (WhyChoose.jsx), so each card looks different without repeating photos.
export function whyChoose(brand, photos = {}) {
  return {
    title: 'Why choose us?', // client, 2026-12-15 (not the brand name)
    lead: `From premium paint protection film to expert installation, we combine quality materials, attention to detail and professional automotive care to keep your vehicle looking its best.`,
    label: `Reasons to choose ${brand.name}`,
    items: [
      { icon: 'shield', title: 'Experience you can trust', text: `With experience in automotive protection and customisation, we understand what it takes to protect and maintain premium vehicles. We approach every installation with attention to detail and a focus on a quality finish.` },
      { icon: 'hand', title: 'Professional installation', text: "Paint protection is only as good as its installation. Our team uses professional techniques and careful application so the film follows your vehicle's contours with a clean, precise finish." },
      { icon: 'layers', title: 'Premium paint protection films', text: "Choose Clear or Colour PPF to protect your vehicle's original paint while keeping its appearance, in the finish that suits your car and your style." },
      { icon: 'car', title: 'Options for every vehicle', text: 'Clear PPF, Colour PPF or a full vinyl wrap, for coupes, sedans, hatchbacks, SUVs and pickups. Build your package to see the starting price for your car.' },
      { icon: 'pin', title: 'Dedicated automotive facility', text: 'Our studio in Al Quoz, Dubai is a dedicated space for vehicle protection and customisation, with the focus on careful preparation, clean installation and the details that matter.', place: 'Al Quoz, Dubai' },
    ].map((item, i) => ({ ...item, photo: photos[i] || null })),
  };
}

export function location(brand) {
  return {
    areas: {
      title: 'PPF Installation Across Dubai',
      lead: 'We install paint protection film and wraps for drivers across these Dubai areas, from our studio in Al Quoz.',
      studioArea: STUDIO.area,
      studioTag: 'Studio',
      areas: AREAS,
      initialCount: 8,
      moreCta: 'See more areas',
    },
    // The location card (client reference layout, 2026-12-15). Address and
    // days from shared/studio.js (Google hours: open Monday to Saturday).
    visit: {
      ...STUDIO,
      placeName: brand.name,
      eyebrow: 'Make an appointment',
      title: 'Locate our PPF studio in Dubai',
      lead: `Find us at ${STUDIO.addressLine}. Open Monday to Saturday. Message us on WhatsApp or call to book a time.`,
      label: 'Location',
      openMaps: 'Open in Maps',
      directions: 'Get Directions',
    },
  };
}

// Footer. Every link goes to a section on the page or a real contact
// channel. Left out until they exist: About Us, the brand's own social
// accounts, Privacy and Terms pages. Window Tinting links to each page's
// tint section (client, 2026-12-17).
// workHref: the brand's photo section (#work / #portfolio). ceramicHref:
// where the ceramic link goes (Brand Two has no ceramic section).
export function footer({ description, workHref, ceramicHref = '#ceramic', contactHref = '#enquire' }) {
  return {
    description,
    columns: [
      { title: 'Company', links: [
        { label: 'Our services', href: '#packages' },
        { label: 'Contact', href: contactHref },
        { label: 'Request a call', href: '#callback' },
        { label: 'Visit the studio', href: '#visit-us' },
      ] },
      { title: 'Services', links: [
        { label: 'Paint Protection Film', href: '#packages' },
        { label: 'Car Wrapping', href: '#packages' },
        { label: 'Window Tinting', href: '#tint' },
        { label: 'Ceramic Coating', href: ceramicHref },
      ] },
      { title: 'Explore', links: [
        { label: 'Our work', href: workHref },
        { label: 'How it works', href: '#how' },
        { label: 'FAQs', href: '#questions' },
        { label: 'Areas we serve', href: '#areas' },
      ] },
    ],
    legal: [], // e.g. { label: 'Privacy Policy', href: '/privacy/' } once the page exists
    // Wraptors Dubai's accounts, the same ones its own site footer links to
    // (Instagram and YouTube; it has no TikTok or Facebook link yet).
    // Shown as icons at the end of the footer (client, 2026-12-15).
    socials: [
      { network: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/wraptors.dubai/' },
      { network: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@TorontoWraptors' },
    ],
    poweredBy: { label: 'Powered by', name: 'Wraptors Dubai', href: CONTACT.website },
  };
}

export const footerContact = {
  address: '32 9B St, Unit B05, Al Quoz Industrial Area 4, Dubai',
  mapsQuery: STUDIO.mapsQuery,
  email: CONTACT.email,
};

// Package builder copy (both brands). Wording follows the reference
// builder the client picked; facts are ours (no fit step, no deposit).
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
  warranty,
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

// Explore other services (client, 2026-12-14): the same five as /quote/,
// linking to the Wraptors Dubai service pages in a new tab. Photos are the
// brand copies with the Wraptors logos blurred.
export const otherServices = {
  title: 'Explore other services',
  linkBase: SERVICES_SITE,
  items: OTHER_SERVICES.map((svc) => ({ ...svc, image: `/brands/shared/svc-${svc.id}-480.webp` })),
};

// Hero trust pill (client wording, 2026-12-14).
export const trustPill = 'Trusted by thousands of customers around the world';

// "PPF for Cars in Dubai": SEO introduction between the hero and the
// builder (client brief, 2026-12-14). Heading and opening copy only: the
// packages box was taken out at the client's request, and "What is PPF" /
// "Why PPF" moved to the education section below the builder (ppfEducation)
// so the page doesn't say it twice.
export function ppfIntro(brand) {
  return {
    eyebrow: 'Paint Protection Film · Dubai',
    title: 'PPF for Cars in Dubai',
    lead: `Protect your car’s original paint with professional Paint Protection Film (PPF), fitted by our team at our studio in Al Quoz, Dubai.`,
    body: [
      'Dubai’s intense sun, road debris, sand and everyday driving conditions can take a toll on your vehicle’s exterior.',
      'PPF adds a transparent protective layer that helps defend against stone chips, minor scratches, surface abrasions and environmental contaminants.',
    ],
  };
}

// "Understanding PPF": education section straight after the builder (client
// brief, 2026-12-14; wording from the brief, the business name swapped for
// the brand's). No performance figures or guarantees. photo: a key from
// src/shared/images.js cleared in docs/brand-image-inventory.md.
export function ppfEducation(brand, photo) {
  return {
    eyebrow: 'Understanding PPF',
    title: 'What Is Paint Protection Film?',
    paras: [
      'Paint protection film (PPF) is a transparent protective layer applied to your vehicle’s painted surfaces. It helps absorb minor impacts, protecting the original paint from everyday road debris, stone chips and minor abrasions while preserving the vehicle’s finish.',
      'Modern films can also feature self-healing and hydrophobic properties. These help reduce the visibility of light surface marks and make regular vehicle maintenance easier.',
    ],
    photo,
    // "What are you protecting your paint from?": the same section and
    // wording as /quote/ (client, 2026-12-14; it replaced the brief's three
    // numbered "Why protect your paint?" points). Icons by id, drawn in
    // src/shared/ExposureGuard.jsx. "Helps", never "prevents".
    exposure: {
      eyebrow: null,
      title: 'What Are You Protecting Your Paint From?',
      lead: 'Everyday exposure can take a toll on your vehicle’s finish. Paint protection film adds a protective layer between your paint and the elements.',
      items: [
        { id: 'uv', label: 'UV & harsh sun', desc: 'A clear layer between strong Dubai sun and your original paint.' },
        { id: 'rain', label: 'Rain & water spots', desc: 'A smooth surface that makes water marks easier to clean off.' },
        { id: 'gravel', label: 'Gravel & stone chips', desc: 'Helps absorb impacts from road debris before they reach the paint.' },
        { id: 'scratch', label: 'Light surface scratches', desc: 'Helps reduce the risk of light scratches from washing and daily use.' },
      ],
      legendFilm: 'Protective film',
      legendPaint: 'Your paint',
    },
    cta: {
      title: 'Ready to protect your vehicle?',
      text: `Explore your PPF options with us. Message us and we’ll talk you through paint protection for your car.`,
      button: 'Ask on WhatsApp',
    },
  };
}

// Moving offer strip at the top of both pages. States only the existing
// offer (complimentary ceramic coating with every package); no new terms,
// dates or discounts.
export const offerBar = {
  label: `Free ceramic coating with every package, and a ${WARRANTY_YEARS}-year warranty on Clear and Colour PPF. See the packages.`,
  items: [
    'Get your free ceramic coating today',
    'Free with every Clear PPF, Colour PPF and Vinyl Wrap package',
    warranty.offer,
  ],
};

// Short brand introduction straight after the hero (client brief,
// 2026-12-14; the business name swapped for the brand's). The warranty is
// WARRANTY_YEARS (CONFIRM, see the top of this file); no other claims.
export function brandIntro(brand) {
  return {
    label: `About ${brand.name}`,
    statement: `Looking to protect your car’s paint with premium Paint Protection Film backed by a ${WARRANTY_YEARS}\u2011year warranty? Or give your vehicle a completely new look with our range of colour PPF and car wraps?`,
    text: `We offer professional paint protection and vehicle customisation, combining the latest film technology with expert installation to keep your vehicle looking its best.`,
  };
}

// Three PPF properties, the /quote/ feature strip's wording and icons
// (icons by id in shared/featureIcons.jsx) in the brands' own layout.
export const features = {
  label: 'Why paint protection film',
  items: [
    { id: 'invisible', label: 'Invisible layer of protection' },
    { id: 'self-healing', label: 'Self-healing properties' },
    { id: 'resale', label: 'Increase resale value' },
  ],
};
