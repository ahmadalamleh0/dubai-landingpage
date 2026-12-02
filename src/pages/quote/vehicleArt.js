// TEMPORARY VEHICLE ARTWORK — top-down plan view of a generic coupé,
// front of the car at the top.
//
// This file is pure data. CoverageCar.jsx draws it and handles all the
// interaction, so a proper vehicle asset can replace this file without
// touching the selector logic. To swap it:
//   • keep the same export shape (viewBox, centerX, image, base, areas, order)
//   • give each area id in content.js one or more shapes in `areas`
//   • `image` can hold a raster render (e.g. a studio top-down photo); the
//     area shapes are then traced over it and act as the selectable overlays
//
// Coordinates are in the portrait viewBox below (360 × 760). Shapes marked
// `mirror: true` are also drawn reflected across the centre line (x = 180),
// so paired panels (fenders, doors…) are defined once, on the left side.

export const vehicleArt = {
  viewBox: { width: 360, height: 760 },
  centerX: 180,

  // Optional raster body. null = draw the `base` vector parts.
  image: null, // e.g. { href: '/img/car-topdown.webp', x: 0, y: 0, width: 360, height: 760 }

  // Non-selectable parts, drawn under the areas.
  base: {
    wheels: [
      { x: 33, y: 126, width: 18, height: 86, rx: 8 },
      { x: 309, y: 126, width: 18, height: 86, rx: 8 },
      { x: 29, y: 556, width: 19, height: 90, rx: 8 },
      { x: 312, y: 556, width: 19, height: 90, rx: 8 },
    ],
    body: 'M180,28 C232,28 268,34 284,52 C300,72 310,110 314,165 C317,205 306,250 302,300 C298,350 300,420 304,470 C310,520 322,560 322,600 C322,650 314,700 296,722 C276,740 230,744 180,744 C130,744 84,740 64,722 C46,700 38,650 38,600 C38,560 50,520 56,470 C60,420 62,350 58,300 C54,250 43,205 46,165 C50,110 60,72 76,52 C92,34 128,28 180,28 Z',
    details: [
      // rear roof
      'M112,424 L248,424 C248,450 246,474 242,494 C222,498 202,500 180,500 C158,500 138,498 118,494 C114,474 112,450 112,424 Z',
      // rear glass
      'M118,498 C138,502 158,504 180,504 C202,504 222,502 242,498 C238,524 232,546 226,564 C212,568 196,570 180,570 C164,570 148,568 134,564 C128,546 122,524 118,498 Z',
    ],
  },

  // Selectable areas. `small: true` adds a wider invisible touch target.
  areas: {
    'front-bumper': [
      { d: 'M76,52 C92,34 128,28 180,28 C232,28 268,34 284,52 C292,62 299,78 304,96 C262,104 222,108 180,108 C138,108 98,104 56,96 C61,78 68,62 76,52 Z' },
    ],
    hood: [
      { d: 'M96,104 C124,108 152,112 180,112 C208,112 236,108 264,104 C266,150 264,200 258,248 C234,242 208,240 180,240 C152,240 126,242 102,248 C96,200 94,150 96,104 Z' },
    ],
    'front-fenders': [
      { d: 'M56,98 C70,101 84,103 96,104 C94,150 96,200 102,248 L104,264 C88,264 72,266 60,270 C58,240 52,205 47,170 C47,140 51,116 56,98 Z', mirror: true },
    ],
    headlights: [
      { d: 'M64,90 C80,84 102,83 124,88 C119,97 109,104 96,108 C83,108 71,104 61,99 Z', mirror: true, small: true },
    ],
    mirrors: [
      { d: 'M60,280 C49,273 36,273 29,281 C25,289 32,297 46,298 L61,294 Z', mirror: true, small: true },
    ],
    windshield: [
      { d: 'M102,252 C126,244 152,242 180,242 C208,242 234,244 258,252 C254,282 248,310 242,336 C222,330 202,328 180,328 C158,328 138,330 118,336 C112,310 106,282 102,252 Z' },
    ],
    'front-roof': [
      { d: 'M118,340 C138,334 158,332 180,332 C202,332 222,334 242,340 C246,370 248,400 248,420 L112,420 C112,400 114,370 118,340 Z' },
    ],
    doors: [
      { d: 'M61,274 C75,270 90,268 104,268 C108,292 112,316 116,338 C113,365 111,395 111,420 C111,450 113,476 117,498 L61,502 C59,460 60,420 60,380 C60,340 60,300 61,274 Z', mirror: true },
    ],
    rockers: [
      { d: 'M49,292 C52,290 55,290 58,292 C57,340 57,420 58,488 C55,490 52,490 50,488 C48,420 47,340 49,292 Z', mirror: true, small: true },
    ],
    'rear-quarters': [
      { d: 'M61,506 L118,502 C123,528 129,550 134,568 C130,600 126,640 116,694 C100,700 83,707 68,716 C52,690 40,650 40,600 C40,566 48,532 61,506 Z', mirror: true },
    ],
    trunk: [
      { d: 'M134,570 C148,574 164,575 180,575 C196,575 212,574 226,570 C230,600 234,640 244,692 C222,698 202,701 180,701 C158,701 138,698 116,692 C126,640 130,600 134,570 Z' },
    ],
    'rear-bumper': [
      { d: 'M68,716 C83,707 100,700 116,694 C138,700 158,704 180,704 C202,704 222,700 244,694 C260,700 277,707 292,716 C293,718 295,720 296,722 C276,740 230,744 180,744 C130,744 84,740 64,722 C65,720 66,718 68,716 Z' },
    ],
  },

  // Draw order: larger panels first, small parts last so they sit on top.
  order: ['front-bumper', 'hood', 'front-fenders', 'windshield', 'front-roof', 'doors', 'rear-quarters', 'trunk', 'rear-bumper', 'rockers', 'headlights', 'mirrors'],
};
