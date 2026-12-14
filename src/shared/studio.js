// The Dubai studio every page installs at: address, map pin and the areas
// served. Neutral data (no business name), so /quote/ and the brand pages
// can share it without any brand's name ending up in another's build.
// Source: the Wraptors Dubai site (Wraptors Demo: VisitUs.jsx, service areas).
export const STUDIO = {
  addressLine: '32 9B St, Al Quoz Industrial Area 4, Dubai — Unit B05',
  mapsQuery: 'Unit B05, 32 9B St, Al Quoz Industrial Area 4, Dubai',
  coords: '25.1225728,55.2354906', // where Google places Unit B05
  area: 'Al Quoz',
};

// In priority order (the main site's top areas first).
export const AREAS = [
  'Al Quoz', 'Palm Jumeirah', 'Jumeirah', 'Dubai Marina', 'Downtown Dubai', 'Emirates Hills',
  'JBR', 'Business Bay', 'DIFC', 'Dubai Hills Estate', 'Arabian Ranches', 'JLT',
  'Motor City', 'Al Barsha', 'JVC', 'Meydan', 'Nad Al Sheba',
];

// Contact details on the Wraptors Dubai site (Wraptors Demo:
// src/lib/studioContact.js). Both brands use them: Wraptors fulfils every order.
export const CONTACT = {
  email: 'Wrap@wraptorsdubai.com',
  website: 'https://wraptorsdubai.com',
};

// Opening hours as listed on Google (client, 2026-12-08).
export const HOURS = [
  { day: 'Mon', time: '9 a.m.–7 p.m.' },
  { day: 'Tue', time: '9 a.m.–7 p.m.' },
  { day: 'Wed', time: '9 a.m.–7 p.m.' },
  { day: 'Thu', time: '9 a.m.–7 p.m.' },
  { day: 'Fri', time: '9:30 a.m.–7 p.m.' },
  { day: 'Sat', time: '9 a.m.–7 p.m.' },
  { day: 'Sun', time: 'Closed' },
];

// "Explore other services": the Wraptors Dubai site's own service pages.
// /quote/ shows its photos from /img/, the brand pages from /brands/shared/
// (copies with the Wraptors logos blurred out).
export const SERVICES_SITE = 'https://wraptorsdubai.com';
export const OTHER_SERVICES = [
  { id: 'wraps', name: 'Vehicle Wraps', href: '/services/wraps/' },
  { id: 'ceramic', name: 'Ceramic Coating', href: '/services/ceramic/' },
  { id: 'tint', name: 'Window Tint', href: '/services/tint/' },
  { id: 'starlight', name: 'Starlight Headliner', href: '/services/starlight/' },
  { id: 'custom-builds', name: 'Custom Builds', href: '/services/custom-builds/' },
];
