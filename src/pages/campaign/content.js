// LANDING PAGE 3 — PPF campaign page.
// Audience and offer are NOT confirmed. The campaign block below is the one
// place to change per campaign (headline, offer, dates). `tbc: true` marks
// placeholders, rendered with a dashed underline until confirmed.

export const brand = {
  name: 'Brand C', // PLACEHOLDER
  city: 'Dubai',
  phoneDisplay: '+971 XX XXX XXXX', // PLACEHOLDER
  phoneHref: 'tel:+971000000000', // PLACEHOLDER
  whatsapp: '971000000000', // PLACEHOLDER — digits only
  email: 'studio@brand-c.example', // PLACEHOLDER
  address: 'Studio address, Dubai', // PLACEHOLDER
};

export const campaign = {
  id: 'campaign-placeholder', // sent with tracking events; set per campaign
  title: 'The finish, kept exactly as it left the factory.',
  lead: 'Paint protection film, fitted by hand in our Dubai studio.',
  offer: { text: 'Campaign offer to be confirmed', tbc: true }, // PLACEHOLDER e.g. seasonal package
  validity: { text: 'Offer dates to be confirmed', tbc: true }, // PLACEHOLDER
  cta: 'Enquire now',
};

export const positioning =
  'Paint protection film is a clear, flexible layer that sits over the paint and takes the chips, scratches and stains that would otherwise mark it. Done well, you forget it is there.';

export const chapters = [
  {
    title: 'Invisible on the car',
    body: 'Clear gloss film is made to sit almost unseen on the paint, so the colour and depth of the original finish come through.',
    img: 'ferrariNose',
    alt: 'Front of a white Ferrari with a clean gloss finish',
  },
  {
    title: 'Made for this climate',
    body: 'Sand, heat, UV and highway debris are hard on paint in Dubai. The film takes that wear so the paint underneath does not.',
    img: 'yellowHood',
    alt: 'Close view of a yellow bonnet under studio lighting',
  },
  {
    title: 'Fitted panel by panel',
    body: 'Each panel is prepared and fitted individually, with edges finished to follow the lines of the car.',
    img: 'bentayga',
    alt: 'Grey Bentley Bentayga with a widebody kit, front three-quarter view',
  },
];

// PLACEHOLDER packages — names and prices to be confirmed per campaign.
export const offer = {
  title: 'The offer',
  intro: 'Packages available during this campaign.',
  items: [
    { id: 'front', name: 'Front end', detail: 'Bumper, bonnet, fenders, mirrors, headlights', price: 'AED —' },
    { id: 'track', name: 'Extended front', detail: 'Front end plus rockers and A-pillars', price: 'AED —' },
    { id: 'full', name: 'Full body', detail: 'Every painted panel', price: 'AED —' },
  ],
  terms: 'Campaign terms to be confirmed.',
};

// PLACEHOLDERS — replace with real, verifiable details or remove.
export const assurances = {
  title: 'What you can rely on',
  items: [
    { label: 'Film', value: '[Film brand and range]' },
    { label: 'Warranty', value: '[Warranty terms]' },
    { label: 'Installation', value: '[Installer team / certification]' },
    { label: 'Studio', value: '[Studio location, Dubai]' },
  ],
};

export const enquiry = {
  title: 'Book a consultation',
  lead: 'Tell us about the car. We reply with coverage options and a price.',
  submit: 'Send enquiry',
  sending: 'Sending…',
  sentTitle: 'Enquiry sent',
  sentBody: 'Thank you. We will be in touch to arrange your consultation.',
};
