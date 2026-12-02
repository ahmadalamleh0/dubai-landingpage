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

export const hero = {
  title: 'Protect your paint before the next stone hits it.',
  lead: 'Paint protection film for cars in Dubai. Tell us your car and the coverage you want, and we send you a fixed price.',
  points: [
    { text: 'Fixed price before you book' },
    { text: 'Reply within [time]', tbc: true }, // PLACEHOLDER — confirm response time
    { text: 'Studio in [area], Dubai', tbc: true }, // PLACEHOLDER
  ],
};

export const form = {
  title: 'Get your PPF price',
  step1: 'Your car',
  step2: 'Where should we send it?',
  next: 'Continue',
  back: 'Back',
  submit: 'Get my price',
  sending: 'Sending…',
  privacy: 'We only use your details to reply to this enquiry.',
  sentTitle: 'Request received',
  sentBody: 'We will contact you with your price. Want an answer faster? Send the same details on WhatsApp.',
};

// Interactive coverage selector ("Build your protection plan").
// `areas` = every selectable area. Each id must match a shape in
// vehicleArt.js; an area without a shape still appears in the chip lists.
// `packages` = PLACEHOLDER definitions — which areas each package includes
// has NOT been confirmed by Wraptors. Edit the `areas` arrays when it is.
// No prices here on purpose: the quote is per car.
export const coverage = {
  eyebrow: 'Build your protection plan',
  title: 'Choose Your Coverage',
  lead: 'Pick a package, then tap any panel on the car to add or remove it.',
  hint: 'Select a panel to add or remove it',
  placeholderNote: 'Package contents are placeholders until final packages are confirmed.',
  cta: 'Get a quote for this coverage',
  defaultPackage: 'full-front',
  areas: [
    { id: 'front-bumper', label: 'Front bumper' },
    { id: 'hood', label: 'Hood' },
    { id: 'front-fenders', label: 'Front fenders' },
    { id: 'headlights', label: 'Headlights' },
    { id: 'mirrors', label: 'Mirrors' },
    { id: 'windshield', label: 'Windshield' },
    { id: 'front-roof', label: 'Front roof' },
    { id: 'doors', label: 'Doors' },
    { id: 'rockers', label: 'Lower rockers' },
    { id: 'rear-quarters', label: 'Rear quarter panels' },
    { id: 'trunk', label: 'Trunk' },
    { id: 'rear-bumper', label: 'Rear bumper' },
  ],
  packages: [
    {
      id: 'full-front',
      name: 'Full Front',
      summary: 'The areas that take the most stone chips.',
      areas: ['front-bumper', 'hood', 'front-fenders', 'headlights', 'mirrors'],
    },
    {
      id: 'track-pack',
      name: 'Track Pack',
      summary: 'Full Front plus the roof edge, rockers and rear quarters.',
      areas: ['front-bumper', 'hood', 'front-fenders', 'headlights', 'mirrors', 'front-roof', 'rockers', 'rear-quarters'],
    },
    {
      id: 'full-body',
      name: 'Full Body',
      summary: 'Every painted panel on the car.',
      areas: ['front-bumper', 'hood', 'front-fenders', 'headlights', 'mirrors', 'front-roof', 'doors', 'rockers', 'rear-quarters', 'trunk', 'rear-bumper'],
    },
  ],
};

export const threats = {
  title: 'What Dubai roads do to unprotected paint',
  items: [
    { title: 'Stone chips', body: 'Gravel and debris on highways chip the front of the car first.' },
    { title: 'Sand abrasion', body: 'Wind-blown sand dulls and marks exposed paint over time.' },
    { title: 'Heat and UV', body: 'Strong sun fades paint and bakes contaminants into the clear coat.' },
    { title: 'Bird droppings and sap', body: 'Acidic marks etch paint quickly in high temperatures.' },
    { title: 'Car-wash swirls', body: 'Brushes and dirty cloths leave fine scratches in the finish.' },
  ],
  close: 'PPF is a clear, flexible film that takes this damage instead of your paint, and can be removed later without harming the factory finish.',
};

// A real sequence, so it is numbered.
export const steps = {
  title: 'From enquiry to collection',
  items: [
    { title: 'Send your car details', body: 'Use the form or WhatsApp. It takes under a minute.' },
    { title: 'Get your fixed price', body: 'We confirm the coverage, film and price for your exact car.' },
    { title: 'Book your installation', body: 'Choose a date that suits you and drop the car at the studio.' },
    { title: 'Collect a protected car', body: 'We walk you through the finish and aftercare at handover.' },
  ],
};

// PLACEHOLDERS ONLY — replace with real, verifiable facts or delete.
export const trust = {
  title: 'Why drivers choose us',
  facts: [
    { value: '[rating]', label: 'Google rating', tbc: true },
    { value: '[number]', label: 'Cars protected', tbc: true },
    { value: '[film brand]', label: 'Film we install', tbc: true },
    { value: '[terms]', label: 'Warranty', tbc: true },
  ],
  reviewsNote: 'Customer reviews go here once real reviews are supplied.',
  reviewSlots: 3,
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
  lead: 'Two short steps. No obligation to book.',
  primary: 'Get my price',
  whatsapp: 'Ask on WhatsApp',
};
