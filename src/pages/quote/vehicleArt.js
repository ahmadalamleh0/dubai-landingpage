// TEMPORARY VEHICLE ARTWORK — a generic four-door sports sedan, drawn as
// layered SVG in two views of the same car:
//   threeQuarter — front three-quarter (front of the car facing right)
//   side         — side profile (front of the car facing right)
//
// This file is pure data. CoverageCar.jsx draws it and handles all the
// interaction, so a proper vehicle asset can replace it without touching the
// selector logic. To swap in real renders, for each view:
//   • set `image` to a studio render of that view (same viewBox size), and
//   • trace each coverage area as a path in `areas` (ids from content.js).
//     The base layers (silhouette, surfaces, details, wheels) are skipped
//     when an image is present; area shapes become the selectable overlays.
//
// Layers, bottom to top: floor reflection → shadow → far wheels → silhouette
// → painted surfaces (incl. every area's own shape) → details (glass, lights,
// trim) → near wheels → selection overlays.
//
// `tone` picks the shading: side | top | front | glass | dark | light | tail.
// `y` ranges below map each tone's vertical gradient for that view.

export const vehicleViews = {
  // Photo of the car (front three-quarter, outdoors against a light wall).
  // Coordinates are in the ORIGINAL photo's pixel space (1440 x 1919); the
  // published image is the crop x 60..1440, y 880..1560. Areas were traced
  // along the real panel lines. Not visible from this angle, so not drawn:
  // rear-bumper (the grid button still works). Roof and engine cover (trunk)
  // are thin visible slivers; only the near-side mirror is visible.
  photo: {
    label: 'Photo, front three-quarter view',
    viewBox: { x: 60, y: 880, width: 1380, height: 680 },
    image: { href: '/img/huracan-street-1380.webp', x: 60, y: 880, width: 1380, height: 680 },
    // small parts last so they sit on top of the larger panels they overlap
    order: ['front-bumper', 'hood', 'fenders', 'windshield', 'front-roof', 'doors', 'rockers', 'rear-quarters', 'trunk', 'front-pillars', 'headlights', 'mirrors'],
    areas: {
      'front-bumper': [{ d: 'M150,1290 L185,1275 L225,1272 L330,1297 L420,1295 L505,1285 L530,1300 L600,1292 L680,1300 L700,1340 L720,1400 L700,1440 L600,1448 L450,1445 L300,1438 L180,1418 L145,1390 L140,1330 Z' }],
      hood: [{ d: 'M372,1104 L560,1115 L770,1135 L700,1150 L600,1200 L505,1268 L420,1290 L330,1293 L225,1268 L215,1235 L210,1200 L280,1150 Z' }],
      fenders: [{ d: 'M505,1268 L600,1200 L700,1150 L770,1135 L825,1132 L842,1137 L880,1145 L890,1185 L898,1240 L900,1273 L880,1235 L850,1210 L811,1203 L775,1216 L745,1248 L728,1290 L722,1310 L700,1340 L680,1300 L600,1292 L530,1300 L503,1282 Z' }],
      headlights: [{ d: 'M185,1205 L210,1200 L218,1235 L212,1265 L195,1272 L186,1250 L183,1225 Z' }, { d: 'M503,1282 L530,1298 L600,1290 L650,1262 L675,1232 L640,1236 L580,1258 L530,1270 Z' }],
      mirrors: [{ d: 'M915,1110 L930,1095 L985,1090 L1018,1100 L1020,1118 L990,1127 L950,1128 L945,1150 L935,1160 L925,1150 L920,1125 Z' }],
      windshield: [{ d: 'M372,1104 L455,1004 L650,996 L860,992 L840,1060 L825,1130 L700,1125 L560,1115 Z' }],
      'front-pillars': [{ d: 'M860,992 L885,990 L870,1040 L850,1100 L842,1135 L825,1132 L840,1060 Z' }, { d: 'M372,1104 L455,1004 L470,1004 L388,1104 Z' }],
      'front-roof': [{ d: 'M455,1004 L560,985 L760,975 L900,978 L885,990 L860,992 L650,996 L455,1008 Z' }],
      doors: [{ d: 'M880,1145 L960,1125 L1060,1100 L1140,1082 L1145,1150 L1138,1225 L1100,1235 L1000,1290 L910,1340 L903,1300 L900,1230 L890,1185 Z' }],
      rockers: [{ d: 'M905,1345 L1010,1285 L1110,1228 L1125,1250 L1015,1305 L912,1368 Z' }],
      'rear-quarters': [{ d: 'M1150,1080 L1190,1060 L1215,1020 L1250,1000 L1295,1002 L1310,1030 L1330,1080 L1335,1130 L1320,1125 L1280,1110 L1250,1130 L1232,1170 L1227,1220 L1180,1230 L1140,1228 L1145,1150 Z' }],
      trunk: [{ d: 'M905,978 L1050,980 L1200,992 L1290,1000 L1250,1005 L1100,996 L950,990 Z' }],
    },
  },

  threeQuarter: {
    label: 'Front three-quarter view',
    viewBox: { x: 55, y: 74, width: 740, height: 332 },
    ground: 340,
    image: null,
    tones: { top: [86, 220], side: [175, 345], front: [205, 340] },
    silhouette:
      'M72,296 C64,270 62,230 70,200 C78,192 110,188 160,186 C185,150 205,118 235,107 C280,100 340,98 386,102 C450,96 520,92 565,95 C610,120 640,140 655,152 C700,168 745,192 776,212 C781,235 780,255 778,268 C776,288 772,303 768,314 C700,327 600,336 548,337 C536,336 528,333 520,330 L514,318 A50,58 0 1 0 422,318 L199,300 A42,50 0 1 0 121,300 Z',
    wheels: [
      { cx: 468, cy: 296, rx: 42, ry: 50 },
      { cx: 160, cy: 282, rx: 34, ry: 44 },
    ],
    surfaces: [
      // roof, rear sail panel
      { d: 'M238,106 C280,100 340,98 386,102 C450,96 520,92 565,95 C540,89 505,86 470,87 C400,89 300,96 238,106 Z', tone: 'top' },
      { d: 'M235,107 C205,118 185,150 160,186 L182,188 C200,152 216,124 240,112 Z', tone: 'side' },
    ],
    details: [
      // side glass + B-pillar
      { d: 'M376,110 C400,130 424,152 440,176 L182,186 C200,152 216,124 240,112 C290,108 340,108 376,110 Z', tone: 'glass' },
      { d: 'M300,109 L312,109 L314,182 L300,183 Z', tone: 'dark' },
      // grille, intakes
      { d: 'M590,274 L712,267 L720,291 L704,311 L606,317 L584,295 Z', tone: 'dark' },
      { d: 'M634,246 L708,241 L703,254 L638,258 Z', tone: 'dark' },
      { d: 'M598,284 L712,278 M600,298 L710,292 M640,270 L630,316 M680,268 L672,313', tone: 'mesh' },
      { d: 'M552,302 L578,300 L576,320 L556,323 Z', tone: 'dark' },
      { d: 'M736,286 L766,282 L762,299 L738,303 Z', tone: 'dark' },
      // tail light, door handles, door seam
      { d: 'M70,202 C78,198 90,196 98,196 L96,210 C86,211 78,212 70,214 Z', tone: 'tail' },
      { d: 'M392,194 L414,193 L414,198 L392,199 Z M268,197 L288,196 L288,201 L268,202 Z', tone: 'dark' },
      { d: 'M310,186 C312,220 316,256 318,294', tone: 'seam' },
      // studio reflections
      { d: 'M118,198 C260,200 420,208 530,222 L526,236 C420,226 260,216 116,214 Z', tone: 'gloss' },
      { d: 'M110,192 C250,196 420,206 538,224', tone: 'shine' },
      { d: 'M520,190 C590,184 660,182 740,202', tone: 'shine' },
      { d: 'M560,170 C600,166 640,166 690,176 L700,190 C640,182 590,184 548,190 Z', tone: 'gloss' },
      { d: 'M410,116 C440,112 500,106 540,104', tone: 'shine' },
    ],
    areas: {
      'front-bumper': [{ d: 'M540,226 C620,223 700,218 776,213 C781,235 780,255 778,268 C776,288 772,303 768,314 C700,327 600,336 548,337 C536,336 528,333 520,330 L516,318 C520,285 528,252 540,226 Z', tone: 'front' }],
      hood: [{ d: 'M540,224 C620,221 700,217 776,212 C745,192 700,168 655,152 C600,157 520,163 452,172 C485,190 515,208 540,224 Z', tone: 'top' }],
      fenders: [{ d: 'M540,226 C515,208 485,190 452,174 L438,182 C434,230 430,280 424,312 L422,318 A50,58 0 1 1 514,318 L516,318 C520,285 528,252 540,226 Z', tone: 'side' }],
      headlights: [
        { d: 'M548,236 C572,233 602,235 626,242 C617,249 600,253 584,253 C569,251 557,247 548,243 Z', tone: 'light' },
        { d: 'M716,232 C738,228 760,224 777,222 L777,232 C762,236 742,240 722,241 Z', tone: 'light' },
      ],
      mirrors: [
        { d: 'M446,178 C430,170 410,168 404,176 C402,186 414,192 432,190 L448,186 Z', tone: 'side' },
        { d: 'M652,150 C662,140 674,140 678,146 C678,154 670,158 658,158 Z', tone: 'side' },
      ],
      windshield: [{ d: 'M452,170 C520,162 600,155 655,150 C640,140 610,120 565,95 C520,92 450,96 386,102 C410,125 435,150 452,170 Z', tone: 'glass' }],
      'front-pillars': [
        { d: 'M386,102 C410,125 435,150 452,170 L440,176 C424,152 400,128 376,108 Z', tone: 'side' },
        { d: 'M565,95 C610,120 640,140 655,150 L646,152 C630,140 600,122 558,99 Z', tone: 'side' },
      ],
      'front-roof': [{ d: 'M386,102 C450,96 520,92 565,95 C545,90 510,88 470,88 L310,99 C335,100 360,101 386,102 Z', tone: 'top' }],
      doors: [{ d: 'M438,182 L182,190 C190,222 200,260 212,288 L424,300 C430,260 434,222 438,182 Z', tone: 'side' }],
      rockers: [{ d: 'M424,302 L212,290 L199,300 L422,318 Z', tone: 'dark' }],
      'rear-quarters': [{ d: 'M182,190 C190,222 200,260 212,288 L199,300 A42,50 0 1 0 121,300 L100,298 C92,270 88,236 92,202 C120,196 150,192 182,190 Z', tone: 'side' }],
      trunk: [{ d: 'M160,186 C120,188 92,191 72,198 L71,204 C95,198 128,194 168,191 Z', tone: 'top' }],
      'rear-bumper': [{ d: 'M92,202 C88,236 92,270 100,298 L72,296 C64,270 62,232 70,204 Z', tone: 'side' }],
    },
  },

  side: {
    label: 'Side profile view',
    viewBox: { x: 44, y: 76, width: 736, height: 292 },
    ground: 302,
    image: null,
    tones: { top: [86, 190], side: [150, 300], front: [170, 300] },
    silhouette:
      'M70,262 C60,240 56,200 62,168 C66,158 90,152 150,150 C190,130 220,104 255,96 C300,88 380,86 425,92 C460,110 500,140 525,158 C600,166 690,170 735,178 C752,182 762,195 764,212 C766,232 762,252 750,264 L667,266 A60,60 0 1 0 553,266 L262,266 A60,60 0 1 0 148,266 Z',
    wheels: [
      { cx: 205, cy: 248, rx: 54, ry: 54 },
      { cx: 610, cy: 248, rx: 54, ry: 54 },
    ],
    surfaces: [
      // rear glass seen edge-on, C-pillar
      { d: 'M255,96 C220,104 190,130 150,150 L162,151 C198,132 228,110 264,100 Z', tone: 'glass' },
    ],
    details: [
      { d: 'M270,104 C300,96 380,94 420,98 C450,114 480,134 498,152 L272,152 Z', tone: 'glass' },
      { d: 'M366,96 L378,96 L380,152 L368,152 Z', tone: 'dark' },
      { d: 'M64,168 C80,162 100,160 118,160 L116,172 C96,173 80,176 63,180 Z', tone: 'tail' },
      { d: 'M448,168 L472,167 L472,172 L448,173 Z M326,170 L348,169 L348,174 L326,175 Z', tone: 'dark' },
      { d: 'M378,154 C379,190 380,220 382,248', tone: 'seam' },
      { d: 'M122,158 C300,156 520,164 722,186 L718,198 C520,178 300,172 120,172 Z', tone: 'gloss' },
      { d: 'M150,153 C300,151 520,159 735,181', tone: 'shine' },
      { d: 'M130,204 C300,200 500,202 724,210', tone: 'shine' },
      { d: 'M300,92 C340,89 380,88 420,92', tone: 'shine' },
    ],
    areas: {
      'front-bumper': [{ d: 'M712,181 C740,183 760,196 764,212 C766,232 762,252 750,264 L667,266 C672,240 688,206 712,181 Z', tone: 'side' }],
      hood: [{ d: 'M525,158 C600,166 690,170 735,178 C728,180 720,180 712,181 C650,174 590,168 528,163 Z', tone: 'top' }],
      fenders: [{ d: 'M528,163 C590,168 650,174 712,181 C688,206 672,240 667,266 A60,60 0 1 0 553,266 L548,248 L532,164 Z', tone: 'side' }],
      headlights: [{ d: 'M726,188 C744,188 757,196 762,207 C748,209 734,205 722,197 Z', tone: 'light' }],
      mirrors: [{ d: 'M486,150 C489,138 506,133 517,139 C522,147 515,156 500,158 Z', tone: 'side' }],
      'front-pillars': [{ d: 'M425,92 C460,110 500,140 525,158 L503,154 C482,133 455,114 421,99 Z', tone: 'side' }],
      'front-roof': [{ d: 'M425,92 C400,88 370,86 340,87 L340,94 C370,93 398,95 421,99 Z', tone: 'top' }],
      doors: [{ d: 'M498,154 L503,154 L532,164 L548,248 L290,248 C282,228 275,195 272,154 L272,152 Z', tone: 'side' }],
      rockers: [{ d: 'M290,249 L548,249 L553,266 L262,266 Z', tone: 'dark' }],
      'rear-quarters': [{ d: 'M272,154 C275,195 282,228 290,248 L262,266 A60,60 0 1 0 148,266 L116,248 C106,218 102,188 106,160 C128,156 140,154 160,152 C200,153 240,154 272,154 Z', tone: 'side' }],
      trunk: [{ d: 'M150,150 C110,151 80,154 66,160 L68,167 C86,162 120,158 158,156 Z', tone: 'top' }],
      'rear-bumper': [{ d: 'M66,168 C60,200 60,235 70,262 L148,266 L116,248 C106,218 102,188 106,162 C90,163 76,165 66,168 Z', tone: 'side' }],
    },
  },
};

// Which view(s) to show: two side by side when there is room, otherwise the
// clearest single view.
// The coverage selector uses the studio photo on every screen size. The
// drawn views remain for the package-guide cards.
export const desktopViews = ['photo'];
export const mobileView = 'photo';
