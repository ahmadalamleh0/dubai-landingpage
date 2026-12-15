import { useEffect, useRef, useState } from 'react';
import { track } from '../../shared/tracking.js';
import { publicUrl } from '../../shared/publicUrl.js';
import styles from './VisitUs.module.css';

// "Visit Us" location section, copied from the Wraptors Dubai site
// (Wraptors Demo: src/components/VisitUs.jsx). Same address, map and
// behaviour; the links are tracked here. Copy lives in content.js `visitUs`.
const satellite = publicUrl('/img/dubai-satellite.webp');

// How long the satellite image zooms toward the pin before the live map
// fades in over it. Matches the transform transition in the CSS.
const ZOOM_MS = 1400;

export default function VisitUs({ config }) {
  // placeName: whose studio the card and map are labelled with (each page
  // passes its own, see content.js / brands/shared/content.js).
  const { title, addressLine, mapsQuery, coords, placeName } = config;
  const openMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery)}`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapsQuery)}`;
  // Keyless Google Maps embed, satellite layer (t=k), zoomed to street level.
  // Embedded by coordinates, not address: an address query makes Google show
  // its own "Open in Maps" card, and that link opens Maps with an empty search.
  // Our own card below replaces it with a link that pre-fills the address.
  const embedUrl = `https://maps.google.com/maps?q=${coords}&t=k&z=18&ie=UTF8&output=embed`;

  const headerRef = useRef(null);
  // idle → zooming (image scales into the pin) → live (embedded map shown)
  const [stage, setStage] = useState('idle');

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return undefined;
    if (!('IntersectionObserver' in window)) {
      el.classList.add(styles.visible);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add(styles.visible);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (stage !== 'zooming') return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = setTimeout(() => setStage('live'), reduced ? 0 : ZOOM_MS);
    return () => clearTimeout(t);
  }, [stage]);

  return (
    <section className={styles.section} id="visit-us" aria-labelledby="visit-us-title">
      <div className={styles.header} ref={headerRef}>
        <h2 id="visit-us-title" className={styles.title}>{title}</h2>
        <p className={styles.address}>{addressLine}</p>
        <a
          className={styles.directions}
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track('directions_click', { location: 'visit_us' })}
        >
          Get Directions
        </a>
      </div>

      <div className={styles.map} data-stage={stage}>
        <div className={styles.still} aria-hidden={stage === 'live'}>
          <img
            className={styles.stillImg}
            src={satellite}
            alt={`Satellite view of Dubai with the ${placeName} studio in Al Quoz Industrial Area 4 marked`}
            loading="lazy"
            decoding="async"
          />
          <button
            type="button"
            className={styles.explore}
            onClick={() => { setStage('zooming'); track('map_open', { location: 'visit_us' }); }}
            disabled={stage !== 'idle'}
          >
            Explore Location
          </button>
        </div>

        {/* Mounted only once the visitor asks for it, so the Google Maps
            embed never loads for people who don't open it. */}
        {stage !== 'idle' && (
          <iframe
            className={styles.live}
            src={embedUrl}
            title={`${placeName} on Google Maps`}
            loading="eager"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        )}
        {stage === 'live' && (
          <div className={styles.card}>
            <p className={styles.cardName}>{placeName}</p>
            <p className={styles.cardAddress}>{addressLine}</p>
            <a
              className={styles.cardLink}
              href={openMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track('directions_click', { location: 'visit_us_map' })}
            >
              Open in Google Maps
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
