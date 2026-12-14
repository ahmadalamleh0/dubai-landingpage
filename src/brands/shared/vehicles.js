// Car data for the package builder: body styles, and the makes/models people
// pick from (choosing a model picks its body style). Edit freely; a make that
// isn't listed is covered by "Other", which asks for the make and model as text.
//
// BODY STYLE IMAGES: front three-quarter studio cut-outs (transparent
// background) in public/brands/shared/, all five cut from the client's
// "Modern Vehicle Selection Grid" (2026-12-14), one matching silver set:
// coupe = Mercedes-AMG GT 4-door, sedan = Mercedes E-Class, hatchback =
// Mercedes A-Class, SUV = Range Rover, pickup = Ford F-150 Raptor. BodyArt
// drawings stay as the fallback for a style without an image. These look
// like stock or generated renders: CONFIRM the right to use them before launch.

export const BODY_STYLES = [
  { id: 'coupe', label: 'Coupe', image: '/brands/shared/body-coupe.webp' },
  { id: 'sedan', label: 'Sedan', image: '/brands/shared/body-sedan.webp' },
  { id: 'hatchback', label: 'Hatchback', image: '/brands/shared/body-hatchback.webp' },
  { id: 'suv', label: 'SUV', image: '/brands/shared/body-suv.webp' },
  { id: 'pickup', label: 'Pickup', image: '/brands/shared/body-pickup.webp' },
];

const C = 'coupe', S = 'sedan', H = 'hatchback', U = 'suv', P = 'pickup';

// make → [model, body style]
export const MAKES = {
  'Aston Martin': [['DB12', C], ['Vantage', C], ['DBX', U]],
  Audi: [['A4', S], ['A6', S], ['A8', S], ['Q5', U], ['Q7', U], ['Q8', U], ['RS Q8', U], ['R8', C], ['e-tron GT', S]],
  Bentley: [['Bentayga', U], ['Continental GT', C], ['Flying Spur', S]],
  BMW: [['3 Series', S], ['5 Series', S], ['7 Series', S], ['M3', S], ['M4', C], ['M5', S], ['X5', U], ['X6', U], ['X7', U], ['XM', U]],
  Cadillac: [['Escalade', U], ['CT5', S]],
  Chevrolet: [['Tahoe', U], ['Silverado', P], ['Corvette', C], ['Camaro', C]],
  Dodge: [['Charger', S], ['Challenger', C], ['Durango', U]],
  Ferrari: [['296 GTB', C], ['Roma', C], ['SF90', C], ['12Cilindri', C], ['Purosangue', U]],
  Ford: [['Mustang', C], ['F-150', P], ['Raptor', P], ['Bronco', U], ['Explorer', U]],
  GMC: [['Yukon', U], ['Sierra', P]],
  Hyundai: [['Elantra', S], ['Sonata', S], ['Tucson', U], ['Santa Fe', U], ['Palisade', U]],
  Jeep: [['Wrangler', U], ['Grand Cherokee', U]],
  Kia: [['K5', S], ['Sportage', U], ['Sorento', U], ['Telluride', U]],
  Lamborghini: [['Huracán', C], ['Revuelto', C], ['Urus', U]],
  'Land Rover': [['Range Rover', U], ['Range Rover Sport', U], ['Range Rover Velar', U], ['Defender', U]],
  Lexus: [['ES', S], ['IS', S], ['LS', S], ['RX', U], ['GX', U], ['LX', U]],
  Maserati: [['Ghibli', S], ['Quattroporte', S], ['MC20', C], ['Grecale', U], ['Levante', U]],
  McLaren: [['750S', C], ['Artura', C], ['GT', C]],
  'Mercedes-Benz': [['A-Class', H], ['C-Class', S], ['E-Class', S], ['S-Class', S], ['CLE', C], ['AMG GT', C], ['GLC', U], ['GLE', U], ['GLS', U], ['G-Class', U]],
  Mini: [['Cooper', H], ['Countryman', U]],
  Nissan: [['Altima', S], ['Patrol', U], ['X-Trail', U], ['Z', C], ['GT-R', C]],
  Porsche: [['911', C], ['718', C], ['Taycan', S], ['Panamera', S], ['Macan', U], ['Cayenne', U]],
  RAM: [['1500', P], ['TRX', P]],
  'Rolls-Royce': [['Ghost', S], ['Phantom', S], ['Spectre', C], ['Cullinan', U]],
  Tesla: [['Model 3', S], ['Model S', S], ['Model Y', U], ['Model X', U], ['Cybertruck', P]],
  Toyota: [['Corolla', S], ['Camry', S], ['Supra', C], ['GR86', C], ['RAV4', U], ['Prado', U], ['Land Cruiser', U], ['Hilux', P], ['Tundra', P]],
  Volkswagen: [['Golf', H], ['Golf R', H], ['Tiguan', U], ['Touareg', U]],
};

export const OTHER_MAKE = 'Other';

export const bodyStyleOf = (make, model) => MAKES[make]?.find(([m]) => m === model)?.[1] || null;

// Year list: next model year down to 1995.
export function yearOptions(now = new Date()) {
  const top = now.getFullYear() + 1;
  return Array.from({ length: top - 1995 + 1 }, (_, i) => String(top - i));
}
