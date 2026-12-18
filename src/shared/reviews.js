// Wraptors Dubai Google reviews: one list, shown on /quote/ (ClientReviews)
// and on both brand pages (brands/shared/Reviews.jsx), so the wording can't
// drift between them.
//
// Copied verbatim from Wraptors Demo/src/components/ClientReviews.jsx (the
// version served on wraptorsdubai.com; same set as Wraptors Demo ff1b09c),
// supplied by the client on 2026-12-03. Lightly cleaned up for spacing and
// punctuation only; owner replies and rating-only reviews are not shown, and
// no totals are shown. rating: 5 stars on each card on the brand pages
// (client, 2026-12-18); /quote/ doesn't show them.

export const GOOGLE_REVIEWS_URL = 'https://www.google.com/search?q=wraptors+dubai#lrd=0x3e5f69cec1b540e1:0xe50423b34857cf1a,1,,,,';

export const REVIEWS = [
  {
    name: 'Ayman Hallak',
    text: "Had a great experience with Wraptors Dubai! Brought in my Range Rover Vogue for matte black PPF, window tints, and a full blackout package, and I couldn't be happier with how it turned out.",
    tag: 'Range Rover Vogue · PPF & Tint',
    rating: 5,
  },
  {
    name: 'Danny Kravchuk',
    text: 'Had an amazing experience bringing my Mercedes S-Class to Wraptors Dubai! Absolutely perfect customer service, spotless and insanely modern facility! Definitely one of a kind experience and service! Would highly recommend!!',
    tag: 'Mercedes S-Class',
    rating: 5,
  },
  {
    name: 'Rohan Sharma',
    text: 'I saw them in Miami and Canada, now they are in Dubai, so got my car color change from them.',
    tag: 'Colour Change Wrap',
    rating: 5,
  },
  {
    name: 'Burhan',
    text: "Great to see a Canadian brand out here in the UAE!! I've always taken my cars, whether in Toronto or Dubai. They're finishing up my SL 55, when it's done will post pictures!",
    tag: 'Mercedes SL 55',
    rating: 5,
  },
];
