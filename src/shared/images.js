// Catalogue of the processed images in /public/img: widths available +
// intrinsic size of the largest. Plain JS (no JSX) so build scripts can read
// it too (scripts/build-brand.mjs copies only the images a brand uses).
export const IMG = {
  yellowF8: { name: 'yellow-f8-studio', widths: [480, 800, 1080], w: 1080, h: 1439 },
  yellowInstall: { name: 'yellow-install', widths: [480, 800, 1200], w: 1200, h: 1596 },
  yellowHood: { name: 'yellow-hood', widths: [480, 800, 1080], w: 1080, h: 1445 },
  yellowFront: { name: 'yellow-front', widths: [480, 800, 1080], w: 1080, h: 1439 },
  waterBeading: { name: 'water-beading', widths: [480, 800, 1200], w: 1200, h: 1500 },
  urusFront: { name: 'urus-front-film', widths: [480, 800, 1200], w: 1200, h: 1513 },
  urusHands: { name: 'urus-install-hands', widths: [480, 800, 1200], w: 1200, h: 1508 },
  bmwInstall: { name: 'bmw-hood-install', widths: [480, 800, 1080], w: 1080, h: 2025 },
  gwagon: { name: 'gwagon-studio', widths: [480, 800, 1098], w: 1098, h: 2048 },
  ferrariNose: { name: 'white-ferrari-nose', widths: [480, 800, 1080], w: 1080, h: 1439 },
  ferrariWheel: { name: 'white-ferrari-wheel', widths: [480, 800, 1080], w: 1080, h: 1436 },
  bentayga: { name: 'bentayga-front', widths: [480, 800, 1080], w: 1080, h: 1439 },
  carbon: { name: 'carbon-detail', widths: [480, 800, 1080], w: 1080, h: 1920 },
  gtrWide: { name: 'gtr-studio-wide', widths: [800, 1280], w: 1280, h: 528 },
  rangeRover: { name: 'range-rover-studio', widths: [480, 800, 1200, 1600, 2000], w: 2000, h: 2667 },
  porscheStudio: { name: 'porsche-studio', widths: [480, 640], w: 640, h: 853 },
  gclassStudio: { name: 'gclass-studio', widths: [480, 800, 1164], w: 1164, h: 2048 },
  porscheInstall: { name: 'strip-photo-5', widths: [600], w: 600, h: 800 },
  huracanStreet: { name: 'huracan-street', widths: [760, 1380], w: 1380, h: 680 },
  // Added for the brand pages (src/brands/); sources are Wraptors photos
  // from the main Dubai site repo.
  urusGrey: { name: 'urus-grey-studio', widths: [480, 800, 1200, 1440], w: 1440, h: 1919 },
  mclarenSatin: { name: 'mclaren-satin-detail', widths: [480, 800, 1080], w: 1080, h: 1439 },
  mclarenWheel: { name: 'mclaren-satin-wheel', widths: [480, 800, 1080], w: 1080, h: 1439 },
  mclarenWrap: { name: 'mclaren-orange-wrap', widths: [480, 800, 1284], w: 1284, h: 835 },
  // Brand Two packages (client, 2026-12-15), cropped to 3:4 from the supplied
  // photos. Lilac wrap: cropped below the wall (graffiti mark + phone status bar).
  mercedesClearFilm: { name: 'mercedes-clear-film', widths: [480, 800, 1080], w: 1086, h: 1448 },
  gwagonGreyStudio: { name: 'gwagon-grey-studio', widths: [480, 800, 1080], w: 1094, h: 1459 },
  porscheLilacWrap: { name: 'porsche-lilac-wrap', widths: [480, 794], w: 794, h: 1058 },
  urusWrapTeam: { name: 'urus-wrap-team', widths: [480, 640], w: 640, h: 853 },
  sclassFoam: { name: 'sclass-foam', widths: [480, 800, 1080], w: 1080, h: 1532 },
  porscheTargaPpf: { name: 'porsche-targa-ppf', widths: [480, 800, 1096], w: 1096, h: 2048 },
  urusPurple: { name: 'urus-purple', widths: [480, 640], w: 640, h: 853 },
  urusMatteRear: { name: 'urus-matte-rear', widths: [480, 800, 935], w: 935, h: 1474 },
  clearFilmStretch: { name: 'clear-film-stretch', widths: [480, 800, 1076], w: 1076, h: 2010 },
  redViperPpf: { name: 'red-viper-ppf', widths: [480, 800, 1088], w: 1088, h: 2048 },
  porsche996Red: { name: 'porsche-996-red', widths: [480, 800, 1080], w: 1080, h: 1350 },
  ppfExplained: { name: 'ppf-explained', widths: [800, 1448], w: 1448, h: 1086 },
  corvetteOrange: { name: 'corvette-orange', widths: [480, 800, 1094], w: 1094, h: 2048 },
  aventadorPinkWrap: { name: 'aventador-pink-wrap', widths: [480, 800, 1080], w: 1080, h: 1439 },
  corvetteOrangeGarage: { name: 'corvette-orange-garage', widths: [480, 800, 1094], w: 1094, h: 2048 },
  porscheChalk: { name: 'porsche-chalk-front', widths: [480, 800, 1200], w: 1200, h: 1599 },
  // Brand One hero (client, 2026-12-14): Landing page PPF/610742983_…_n.jpg,
  // only 640 wide at source. The "Wraptors" plate frame is blurred.
  amgGt: { name: 'amg-gt-studio', widths: [480, 640], w: 640, h: 853 },
  // Brand One hero trial (client, 2026-12-15): the full portrait frame of
  // Landing page PPF/WhatsApp … 10.12.15 AM (1).jpeg (same shot as Brand
  // Two's mercedesClearFilm, which is a 3:4 crop of it).
  amgFilmHero: { name: 'amg-film-hero', widths: [480, 800, 1086], w: 1086, h: 2048 },
  gclassTintStudio: { name: 'gclass-tint-studio', widths: [480, 800, 1080], w: 1080, h: 1439 }, // 2026-12-18: the Window Tint photo from the Hamilton and Tri-City homepage services section (tint.jpeg, white Mercedes G-Class). Window Tint offer card
  gwagonBlackTint: { name: 'gwagon-black-tint', widths: [480, 800, 1122], w: 1122, h: 1402 }, // client, 2026-12-18: the Window Tint photo from the Hamilton homepage services section (Wraptors Media/Tint/tint-gwagon-black.jpg). Window tint section on both brands
  taycanRoof: { name: 'taycan-roof', widths: [480], w: 480, h: 640 }, // 2026-12-17: crop of taycan-red (roof and boot lid; the plate frame is cut off). Roof Wrap offer
  rangeRoverStudioHero: { name: 'range-rover-studio-hero', widths: [480, 800, 1080, 1600], w: 1600, h: 2133 }, // client, 2026-12-16 (Brand One hero; full-size source)
  porscheHeadlightHero: { name: 'porsche-headlight-install-hero', widths: [480, 640], w: 640, h: 853 }, // client, 2026-12-15 (Brand One hero; small source)
  porscheBlueGoldHero: { name: 'porsche-blue-gold-hero', widths: [480, 640], w: 640, h: 853 }, // client, 2026-12-15 (Brand One hero; small source)
  porscheTeamHero: { name: 'porsche-team-hero', widths: [480, 800, 1080], w: 1080, h: 1440 }, // client, 2026-12-15 (Brand One hero)
  bmwM4Matte: { name: 'bmw-m4-matte', widths: [480, 640], w: 640, h: 853 },
  // Brand One portfolio (client, 2026-12-15). studioNightStory is cropped
  // from an Instagram story screenshot: status bar and the "Get a quote" /
  // "Wraptors Dubai" stickers cut off. taycanRed is only 640 wide at source.
  audiMatteGrey: { name: 'audi-matte-grey', widths: [480, 800, 1080], w: 1080, h: 2029 },
  studioNightStory: { name: 'studio-night-story', widths: [480, 800, 936], w: 936, h: 1403 },
  porscheGreen911: { name: 'porsche-green-911', widths: [480, 800, 1080], w: 1080, h: 1350 },
  taycanRed: { name: 'taycan-red', widths: [480, 640], w: 640, h: 853 },
  filmInstallSqueegee: { name: 'film-install-squeegee', widths: [480, 800, 1080], w: 1080, h: 2033 },
  slsStudioRear: { name: 'sls-studio-rear', widths: [480, 800, 1080], w: 1080, h: 1440 },
  teamSteamBooth: { name: 'team-steam-booth', widths: [480, 800, 1080], w: 1080, h: 1440 },
  mclarenBluePolish: { name: 'mclaren-blue-polish', widths: [480, 800, 1080], w: 1080, h: 1440 },
  // Brand Two "Hold your date" (client, 2026-12-15): iStock 181866332, the
  // 612 px preview. CONFIRM licence before launch.
  calendarRed: { name: 'calendar-red', widths: [480, 612], w: 612, h: 612 },
  // Brand Two portfolio 4th (client, 2026-12-15); only 640 wide at source.
  blueBumperSqueegee: { name: 'blue-bumper-squeegee', widths: [480, 640], w: 640, h: 853 },
};
