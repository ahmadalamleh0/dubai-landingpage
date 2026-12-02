// LANDING PAGE 1 — value-focused PPF brand.
// Every piece of copy lives here. Anything marked `tbc` is a placeholder
// and renders with a dashed underline until confirmed.

export const brand = {
  name: 'Brand A', // PLACEHOLDER — working brand name
  city: 'Dubai',
  phoneDisplay: '+971 XX XXX XXXX', // PLACEHOLDER
  phoneHref: 'tel:+971000000000', // PLACEHOLDER
  whatsapp: '971000000000', // PLACEHOLDER — digits only, no +
  email: 'hello@brand-a.example', // PLACEHOLDER
  address: 'Studio address, Dubai', // PLACEHOLDER
};

export const hero = {
  title: 'Paint protection film, priced to make sense.',
  lead: 'Choose the panels you want covered, get a fixed quote, and drive away with paint that stays the way it left the showroom.',
  priceFrom: { label: 'Packages from', value: 'AED —', tbc: true }, // PLACEHOLDER price
  primaryCta: 'Get my quote',
  secondaryCta: 'Message us on WhatsApp',
};

// General, film-agnostic facts about PPF — no product specs or warranties.
export const benefits = {
  title: 'What the film does for your car',
  intro: 'A clear, flexible layer bonded to the paint. It takes the damage so the paint underneath does not.',
  items: [
    { title: 'Stone chips and road debris', body: 'The film absorbs impacts from gravel and highway debris that would otherwise chip the paint.' },
    { title: 'Light scratches and swirl marks', body: 'Everyday marks from washing, bags and keys land on the film, not the clear coat.' },
    { title: 'Sand, sap and bird droppings', body: 'Contaminants that etch paint in the heat sit on a sacrificial layer that can be cleaned or replaced.' },
    { title: 'Sun exposure', body: 'Covered panels are shielded from UV, which helps the paint underneath keep its colour.' },
    { title: 'Removable later', body: 'Professionally removed, the film comes off and leaves the factory paint beneath it intact.' },
  ],
};

// PLACEHOLDER packages — names, coverage and prices to be confirmed.
export const packages = {
  title: 'Three packages. One clear price each.',
  note: 'Package names, coverage and prices are placeholders until the final offer is confirmed.',
  rows: ['Front bumper', 'Headlights', 'Side mirrors', 'Bonnet', 'Front fenders', 'Doors and rear panels', 'Rear bumper', 'Roof and pillars'],
  tiers: [
    { id: 'essential', name: 'Essential front', price: 'AED —', covers: ['Front bumper', 'Headlights', 'Side mirrors', 'Bonnet'], partial: ['Bonnet'], detail: 'Partial bonnet and the most-hit areas at the front.' },
    { id: 'full-front', name: 'Full front', price: 'AED —', covers: ['Front bumper', 'Headlights', 'Side mirrors', 'Bonnet', 'Front fenders'], featured: true, detail: 'The full front end, edge to edge.' },
    { id: 'full-body', name: 'Full body', price: 'AED —', covers: ['Front bumper', 'Headlights', 'Side mirrors', 'Bonnet', 'Front fenders', 'Doors and rear panels', 'Rear bumper', 'Roof and pillars'], detail: 'Every painted panel on the car.' },
  ],
  footnote: 'Final price depends on vehicle size and film choice. You get the exact figure in your quote.',
};

export const approach = {
  title: 'Straightforward from the first message',
  // PLACEHOLDER — confirm these match how the business will actually operate.
  points: [
    { title: 'A fixed quote first', body: 'Tell us the car and the coverage. You get one number before anything is booked.' },
    { title: 'Pay for the panels you want', body: 'Start with the front and add more coverage later if you choose.' },
    { title: 'Film options explained plainly', body: 'We walk you through the film choices for your car and budget.' },
  ],
};

export const quote = {
  title: 'Get your PPF quote',
  lead: 'Send the car and the coverage you have in mind. We reply with a fixed price.',
  submit: 'Send my quote request',
  sending: 'Sending…',
  sentTitle: 'Quote request sent',
  sentBody: 'We have your details and will reply with your price. If you prefer, continue the conversation on WhatsApp.',
};
