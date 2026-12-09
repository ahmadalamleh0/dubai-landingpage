import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import QuotePage from './QuotePage.jsx';
import { brand, footer, offers, visitUs } from './content.js';

// Build-time render of Page 2 (scripts/prerender.mjs). Same tree as
// mount() in src/shared/mount.jsx, so the browser can hydrate it.
export function render() {
  return renderToString(
    <StrictMode>
      <QuotePage />
    </StrictMode>,
  );
}

// JSON-LD for /quote/, built from content.js so it always matches the page.
// Only verified details: no ratings, reviews or certifications (none are
// supplied), and no FAQPage (Google limits FAQ rich results to government
// and health sites). The business @id is the same one wraptorsdubai.com
// uses, so Google reads both as one business.
const DAYS = { Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday', Thu: 'Thursday', Fri: 'Friday', Sat: 'Saturday', Sun: 'Sunday' };

// '9:30 a.m.–7 p.m.' → ['09:30', '19:00']
function hours(range) {
  return range.split('–').map((t) => {
    const m = t.trim().match(/^(\d{1,2})(?::(\d{2}))?\s*([ap])\.m\.$/);
    if (!m) throw new Error(`Unrecognised opening time: ${t}`);
    let h = Number(m[1]) % 12;
    if (m[3] === 'p') h += 12;
    return `${String(h).padStart(2, '0')}:${m[2] || '00'}`;
  });
}

export function structuredData(siteUrl, { title, description }) {
  const pageUrl = `${siteUrl}/quote/`;
  const business = 'https://wraptorsdubai.com/#business';
  const [lat, lng] = visitUs.coords.split(',').map(Number);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AutomotiveBusiness',
        '@id': business,
        name: brand.name,
        url: 'https://wraptorsdubai.com/',
        image: `${siteUrl}/og-ppf-dubai.jpg`,
        telephone: brand.phoneHref.replace('tel:', ''),
        email: brand.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: '32 9B St, Unit B05, Al Quoz Industrial Area 4',
          addressLocality: 'Dubai',
          addressCountry: 'AE',
        },
        geo: { '@type': 'GeoCoordinates', latitude: lat, longitude: lng },
        openingHoursSpecification: footer.hours
          .filter((h) => h.time !== 'Closed')
          .map((h) => {
            const [opens, closes] = hours(h.time);
            return { '@type': 'OpeningHoursSpecification', dayOfWeek: DAYS[h.day], opens, closes };
          }),
        areaServed: { '@type': 'City', name: 'Dubai' },
        sameAs: [brand.instagram],
      },
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        description,
        inLanguage: 'en',
        about: { '@id': `${pageUrl}#service` },
        primaryImageOfPage: `${siteUrl}/og-ppf-dubai.jpg`,
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: 'Paint Protection Film (PPF) in Dubai',
        serviceType: 'Paint protection film installation',
        description: 'Clear and colour paint protection film installation at the Wraptors Dubai studio in Al Quoz.',
        provider: { '@id': business },
        areaServed: { '@type': 'City', name: 'Dubai' },
        offers: offers.items.map((o) => ({
          '@type': 'Offer',
          name: o.name,
          url: `${pageUrl}#offers`,
          priceCurrency: o.currency,
          price: Number(o.price.replace(/,/g, '')),
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: Number(o.price.replace(/,/g, '')),
            priceCurrency: o.currency,
            valueAddedTaxIncluded: false,
          },
          seller: { '@id': business },
        })),
      },
    ],
  };
}
