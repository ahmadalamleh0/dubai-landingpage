# Brand One / Brand Two: image inventory

Audited 2026-12-11. Every photo shipped by the two brand pages, checked at full
resolution for logos, signage and location clues. Files live in `public/img/`
(WebP, several widths each, served through `<Picture>` with `srcset`); the
catalogue with intrinsic sizes is `src/shared/images.js`. A standalone brand
build (`npm run build:brand`) copies only the photos its `config.js` uses.

**Location** is only stated where the photo itself shows it. Nothing here is
confirmed as taken in Dubai. Please confirm before launch.

## In use

| File (`public/img/`) | Brand | Where on the page | Subject | Source (Wraptors Demo repo) | Location | Visible branding | Largest size | Files |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `urus-grey-studio` | One | Hero (eager, high priority) and OG image | Matte grey Lamborghini Urus under bar lights | `Wraptors Media/SEO/615282331_…_n.jpg` | Unknown. Black-block studio with bar lights; the same room appears in photos also used by the Hamilton site | None. Small decorative wall plate "AB 886 51" | 1440×1919 | 480w 36 KB, 800w 76 KB, 1200w 135 KB, 1440w 179 KB |
| `bmw-hood-install` | One | Clear PPF package | Installer fitting film to a grey BMW bonnet | `PPF.jpeg` | Unknown | BMW badge only | 1080×2025 | 28 / 50 / 72 KB |
| `mclaren-satin-detail` | One, Two | Colour PPF package | Satin black McLaren front wing and headlight, outdoors | `Signture Section/Mclaren(2).jpeg` | Unknown. Amber front side marker means a North-American-spec car | McLaren only | 1080×1439 | 43 / 107 / 188 KB |
| `mclaren-orange-wrap` | One, Two | Vinyl Wrap package | Orange chrome wrap on a McLaren on stands | `Wrappin(1new).jpeg`, **cropped** (see below) | Unknown. Same black-block studio as the Urus | None after crop | 1284×835 | 24 / 47 / 80 KB |
| `huracan-street` | None | Not used: Brand One's ceramic band is text only now (client, 2026-12-14); before that it was removed from Two's full-width slot | Matte black Huracán Performante beside a concrete wall | Supplied by the client earlier (already in this repo) | Unknown. Amber side marker means a North-American-spec car | Lamborghini only | 1380×680 | 760w 26 KB, 1380w 75 KB |
| `yellow-f8-studio` | One | Work grid | Yellow Ferrari F8 in the bar-light studio | `PPF/full_car.jpeg` | Unknown. Black-block studio | None. Same decorative "AB 886 51" plate, very small | 1080×1439 | 34 / 71 / 113 KB |
| `strip-photo-5` | One | Work grid | Installer working on the front of a blue Porsche | User-supplied photo strip | Unknown. Marble-effect floor matches the studio in a photo with a "Wraptors Dubai" sign; not confirmed | None | 600×800 | 70 KB |
| `mclaren-satin-wheel` | One, Two | One: work grid. Two: ceramic section | McLaren wheel and orange caliper | `Signture Section/Mclaren(3).jpeg` | Unknown | McLaren / Pirelli only | 1080×1439 | 31 / 64 / 102 KB |
| `yellow-install` | One | Work grid | Hands fitting film around a yellow headlight | `PPF(last_1).jpeg` | Unknown | None | 1200×1596 | 23 / 42 / 65 KB |
| `white-ferrari-wheel` | One, Two | Work grid / portfolio | Gold wheel on a white Ferrari, outdoors | `Ferrari(white_3).jpeg` | Unknown. Red-brick building behind | Ferrari / Michelin only | 1080×1436 | 34 / 73 / 113 KB |
| `porsche-chalk-front` | Two | Hero (eager, high priority) and OG image | Chalk Porsche 911 bonnet and headlight, outdoors | `Wraptors Media/SEO/600185338_…_n.jpg` | Unknown | Porsche crest only | 1200×1599 | 24 / 52 / 90 KB |
| `white-ferrari-nose` | Two | Clear PPF package | Front of a white Ferrari, outdoors | `Ferrari(white_1).jpeg` | Unknown | Ferrari badge only | 1080×1439 | 14 / 30 / 45 KB |
| `urus-front-film` | Two | Portfolio | Two-tone Urus with clear film over the front | `PPF(3New).jpeg` | Unknown. Studio with zig-zag ceiling lights | None | 1200×1513 | 40 / 73 / 108 KB |
| `gwagon-studio` | Two | Portfolio | Black G-Class in foam during prep | `Detailing.jpeg` | Possibly Dubai. Same square ceiling-light rig as the studio with the "Wraptors Dubai" sign; not confirmed | Brabus "B" on the car only | 1098×2048 | 35 / 70 / 101 KB |
| `yellow-hood` | Two | Portfolio | Yellow Ferrari bonnet and headlight | `PPF/Hood.jpeg` | Unknown | Ferrari badge only | 1080×1445 | 20 / 41 / 66 KB |

Share images (1200×630 JPEG, only referenced in a brand's public build):
`public/brands/brand-one/og.jpg` (Urus crop, 109 KB) and
`public/brands/brand-two/og.jpg` (Porsche crop, 40 KB).

## Hero changes (client, 2026-12-14)

| File | Brand | Slot | Notes |
| --- | --- | --- | --- |
| `amg-gt-studio` (new) | One | Hero, full-bleed | Satin grey Mercedes-AMG GT 63 from the rear. Source: `WRAPTORS PROJECT/Landing page PPF/610742983_18383130706146462_3850153414955736655_n.jpg`, only 640×853, so soft on large screens; ask for the full-size original. The licence-plate frame read "Wraptors" in script and is blurred. |
| `bmw-m4-matte` (new) | Two | Hero, full-bleed | Matte black BMW M4 front: bonnet, grille, headlight. Supplied by the client (Downloads, `952264367_18025962185954816_4954224909447689504_n.jpg`), only 640×853, so soft on large screens; ask for the full-size original. No shop signage or plate in frame. Origin and usage rights not stated. |
| `urus-front-film` | None on the brands | No longer Brand Two's hero (replaced by `bmw-m4-matte`, later the same day) | Still used by /quote/. |
| `urus-grey-studio` | One / Two | No longer Brand One's hero | Still Brand One's OG crop and Brand Two's How it works step 4. |
| `porsche-chalk-front` | Two | Portfolio (was hero) | Still Brand Two's OG image. |

The PPF Coverage Explorer (after the hero on both) uses the /quote/ photos
in `src/pages/quote/explorer/` (yellow Ferrari F8): no Wraptors logo or
sign; one back-wall graffiti tag in the rear shot.

## How it works photos (added 2026-12-14)

Each brand's four step photos (`howItWorks` in its config.js) come from the
cleared photos above and avoid ones already on that page.

| Brand | 1 A short call | 2 Hold your date | 3 Drop off | 4 Pick up |
| --- | --- | --- | --- | --- |
| One | `yellow-hood` | `porsche-chalk-front` | `gwagon-studio` | `white-ferrari-nose` |
| Two | `yellow-f8-studio` | `strip-photo-5` | `yellow-install` | `urus-grey-studio` |

Not used for the steps: `porsche-studio`, `gclass-studio` (lit "Wraptors
Dubai" sign) and `urus-install-hands` (not audited for the brands).

The Visit Us map still (`dubai-satellite.webp`) is copied into both brand
builds; its alt text and map card use the brand's own name.

## Removed from the brand pages, and why

| Image | Was used for | Reason |
| --- | --- | --- |
| `yellow-front` | Brand Two portfolio | "WRAPTORS MAFIA" logo and a cartoon mural on the back wall. Replaced by `urus-front-film` |
| `mclaren-orange-wrap` (original crop) | Both, Vinyl Wrap | Wraptors Mafia "WM" logo and the same mural top-left. Re-cropped from the source to below the wall (car unchanged) |
| `cybertruck-wraps` | Brand Two, Vinyl Wrap | "Wraptors" licence-plate frames. Deleted from the repo |
| `lambo-wrap-install` | Brand One | "Wraptors" windscreen banner. Deleted from the repo |
| `water-beading` | Both, ceramic section | Ontario-style plate fragment and a Wraptors-branded bottle. Still used by `/quote/` (a Wraptors page), so kept in `public/img/` |
| `bentayga-front` | Brand Two hero | Snow in the background (conflicts with a Dubai page). Still used by `/quote/` |
| `porsche-studio`, `range-rover-studio` | Not used by the brands | Lit "Wraptors Dubai" sign / "WM" neon. Do not use on either brand |

## Performance notes

- Each hero image is the only eager image on its page (`loading="eager"`,
  `fetchpriority="high"`, preloaded via `srcset`); every other image is lazy.
- All images carry width/height, so no layout shift (CLS measured 0–0.006).
- Every image has descriptive alt text from `config.js`.
- The largest single file served is 188 KB (`mclaren-satin-detail` 1080w),
  only on wide screens; phones get the 480w/800w files (14–107 KB).

## To confirm with Wraptors

1. Usage rights for these photos on brands other than Wraptors.
2. Where each photo was taken. Several outdoor cars are North-American spec,
   and the black-block bar-light studio may not be the Dubai studio. If a page
   must only show Dubai work, these need replacing.
3. Supply brand-specific photography if the two brands should not share images
   (five are currently on both pages: both McLarens, the McLaren wrap, the
   Huracán and the white Ferrari wheel).

## Explore other services (client, 2026-12-14)

Both brands show /quote/'s five service cards, linking to the Wraptors Dubai
service pages. They use copies in `public/brands/shared/svc-*-480.webp`;
/quote/ keeps the originals in `public/img/`.

| File | Change for the brands |
| --- | --- |
| `svc-wraps-480` | Wraptors "M" neon logo on the back wall blurred |
| `svc-ceramic-480` | Wraptors Mafia logo on the water bottle blurred |
| `svc-tint-480`, `svc-starlight-480`, `svc-custom-builds-480` | Unchanged copies (starlight shows the car's own Lamborghini crest) |

## Brand Two packages + Why choose us (client, 2026-12-15)
| File | Brand | Slot | Source | Notes |
| --- | --- | --- | --- | --- |
| `mercedes-clear-film` (new) | Two | Clear PPF package | `WRAPTORS PROJECT/Landing page PPF/WhatsApp Image 2026-12-15 at 10.12.15 AM (1).jpeg` | Cropped to 3:4 (bonnet, grille, installer). Location unknown. No signage |
| `gwagon-grey-studio` (new) | Two | Colour PPF package | `…/WhatsApp Image 2026-12-15 at 10.12.15 AM (5).jpeg` | Cropped to 3:4. Location unknown. Installer's shirt print is illegible |
| `porsche-lilac-wrap` (new) | Two | Vinyl Wrap package | `Downloads/da154898-6aa1-4b16-aecb-70c6dcf24994.jpg` | Phone screenshot: cropped below the wall, which removes the status bar and a large white graffiti/logo mark on the back wall. Location unknown |
| `urus-grey-studio`, `huracan-street` | One | Why choose us, cards 01 and 03 | existing | Not shown elsewhere on Brand One |
| `urus-front-film`, `mclaren-satin-wheel` | Two | Why choose us, cards 02 and 03 | existing | Not shown elsewhere on Brand Two |

### Brand Two Vinyl Wrap card, 2026-12-15

| File | Brand | Used for | Source | Notes |
| --- | --- | --- | --- | --- |
| `urus-wrap-team` (new) | Two | Vinyl Wrap package card | `Downloads/958103660_18026439182954816_5121147461257897621_n.jpg` (640×853) | **Shows Wraptors branding** (shirt prints and the lit wall sign). Used at the client's explicit request on 2026-12-15, overriding the no-Wraptors-branding rule for this photo. Low resolution. CONFIRM usage rights |
| `porsche-lilac-wrap` | Two | Moved to the photos carousel (2nd photo) | as above | — |
| `sclass-foam` (new) | Two | Photos carousel, 2nd photo | `Landing page PPF/WhatsApp Image 2026-12-15 at 10.12.14 AM.jpeg` | **Shows a large "Wraptors Dubai" wall sign** and a city neon sign. Used at the client's explicit request on 2026-12-15. Top status strip trimmed. CONFIRM usage rights |
| `porsche-targa-ppf` (new) | Two | Clear PPF package card | `Landing page PPF/WhatsApp Image 2026-12-15 at 10.12.15 AM (4).jpeg` | Installer's shirt shows a film maker's logo ("BODYFENCE"); graffiti on the back wall. No film brand is named in the copy. Location unknown. Client's pick, 2026-12-15. CONFIRM usage rights |
| `mercedes-clear-film` | Two | Moved to the photos carousel (1st photo) | — | — |
| `urus-purple` (new) | Two | Photos carousel, 4th photo | `Landing page PPF/523483251_18361666837146462_8228930260696017903_n.jpg` (640×853) | No logos or signage. Location unknown. Client's pick, 2026-12-15. CONFIRM usage rights |
| `urus-matte-rear` (new) | Two | Photos carousel, 2nd photo | `Landing page PPF/WhatsApp Image 2026-12-15 at 10.12.14 AM (1).jpeg` | Instagram story screenshot: status bar, frame and the "WRAPTORS DUBAI" location sticker cropped out. **The lit "Wraptors Dubai" wall sign is still in shot** (client's pick, 2026-12-15). CONFIRM usage rights |
| `clear-film-stretch` (new) | Two | Why choose us, card 3 (Premium paint protection films) | `Landing page PPF/WhatsApp Image 2026-12-15 at 10.12.14 AM (3).jpeg` | Bottom screenshot strip trimmed. Small neon signs in the background, no Wraptors branding. Location unknown. Client's pick, 2026-12-15. CONFIRM usage rights |
| `red-viper-ppf` (new) | Two | Photos carousel, 5th photo (replaced `porsche-lilac-wrap`, no longer used on Brand Two) | `Landing page PPF/WhatsApp Image 2026-12-15 at 10.12.15 AM (3).jpeg` | Part of a "…TORS" shirt print is visible at the left edge. Location unknown. Client's pick, 2026-12-15. CONFIRM usage rights |
| `porsche-996-red` (new) | One | Clear PPF package card | `WRAPTORS PROJECT/468323644_18377558245099836_5429225972926531066_n.jpg` | No logos or signage (car park, not a studio). Location unknown. Client's pick, 2026-12-15. CONFIRM usage rights |
| `ppf-explained` (new) | One | "What is PPF" explainer, full width | `Wraptors Demo/PPF(description).png` (read only, not changed) | Client's explainer graphic. The "5-YEAR WARRANTY" callout and its leader line were painted out (this page offers 12 years). No Wraptors branding. CONFIRM usage rights for the base car photo |
| `corvette-orange` (new) | One | Colour PPF package card | `Wraptors Demo/Signture Section/corvette(3).jpeg` (read only) | No logos or signage (car park). Location unknown. Client's pick, 2026-12-15. CONFIRM usage rights |
| `aventador-pink-wrap` (new) | One | Vinyl Wrap package card | `Wraptors Demo/Signture Section/Lambo(purble_4).jpeg` (read only) | No logos or signage (outdoors, brick wall). Location unknown. Client's pick, 2026-12-15. CONFIRM usage rights |
| `corvette-orange-garage` (new) | One | Colour PPF package card (replaced `corvette-orange`, no longer used) | `Wraptors Demo/Signture Section/corvette(2).jpeg` (read only) | No logos or signage (car park). Location unknown. Client's pick, 2026-12-15. CONFIRM usage rights |
| `audi-matte-grey` (new) | One | Portfolio photo 1 | `Wraptors Demo/Signture Section/Audi(3).jpeg` (read only) | No logos or signage. Also used on the Hamilton/Tri-City sites; location unknown, likely not Dubai. Client's pick, 2026-12-15. CONFIRM usage rights |
| `studio-night-story` (new) | One | Portfolio photo 2 | `Landing page PPF/WhatsApp Image 2026-12-15 at 10.12.14 AM (2).jpeg` | Instagram story screenshot; status bar and "Get a quote"/"Wraptors Dubai" stickers cropped off. Shows WRAPTORS DUBAI neon signs: client's explicit pick for Brand One, 2026-12-15. CONFIRM usage rights |
| `porsche-green-911` (new) | One | Portfolio photo 3 | `Wraptors Demo/Signture Section/Porsch(2).jpeg` (read only) | No logos or signage (Porsche badge only). Location unknown. Client's pick, 2026-12-15. CONFIRM usage rights |
| `taycan-red` (new) | One | Portfolio photo 4 | `Landing page PPF/502384171_18356039968146462_5217616276267136438_n.jpg` | "Wraptors" plate frame visible: client's explicit pick, 2026-12-15. Only 640 px wide. CONFIRM usage rights |
| `film-install-squeegee` (new) | One | Portfolio photo 5 | `Landing page PPF/WhatsApp Image 2026-12-15 at 10.12.15 AM (6).jpeg` | No logos or signage. Location unknown. Client's pick, 2026-12-15. CONFIRM usage rights |
| `sls-studio-rear` (new) | One | Portfolio photo 2 | `Downloads/952788543_…_n.jpg` | Wraptors neon sign in the background and a Dubai number plate: client's explicit pick, 2026-12-15. CONFIRM usage rights |
| `team-steam-booth` (new) | One | Portfolio photo 3 | `Downloads/957870936_…_n.jpg` | WRAPTORS DUBAI neon sign and printed team shirts: client's explicit pick, 2026-12-15. CONFIRM usage rights |
| `mclaren-blue-polish` (new) | One | Portfolio photo 4 | `Downloads/943371510_…_n.jpg` | Shirt print partly visible; no clear logos. Client's pick, 2026-12-15. CONFIRM usage rights |
| `calendar-red` (new) | Two | How it works step 2, Hold your date (replaced `porsche-install` there) | `Downloads/istockphoto-181866332-612x612.jpg` | Stock illustration, no branding. iStock 612 px preview: needs an iStock licence before launch. Client's pick, 2026-12-15 |
| `blue-bumper-squeegee` (new) | Two | Portfolio photo 4 (replaced `urus-purple`, no longer used on Brand Two) | `Downloads/944161879_…_n.jpg` | No logos or signage (partial cap print only). Only 640 px wide. Location unknown. Client's pick, 2026-12-15. CONFIRM usage rights |
