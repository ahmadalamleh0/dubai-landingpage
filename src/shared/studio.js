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
