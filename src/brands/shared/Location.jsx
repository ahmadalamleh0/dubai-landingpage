import { useState } from 'react';
import AreasServed from '../../pages/quote/AreasServed.jsx';
import VisitUs from '../../pages/quote/VisitUs.jsx';
import { track } from '../../shared/tracking.js';
import k from './blocks.module.css';

// Areas served + Visit Us, the same sections as /quote/ (same studio, map
// and area list). They are built for a dark page, so they sit on a dark
// band that supplies the variables they expect.
//
// copy.plain (Brand Two, client 2026-12-14): the same content on the page's
// own background, with an ordinary road map in place of the satellite photo.
export default function Location({ copy }) {
  if (copy.plain) return <PlainLocation copy={copy} />;
  return (
    <div className={k.location}>
      <AreasServed config={copy.areas} />
      <VisitUs config={copy.visit} />
    </div>
  );
}

function PlainLocation({ copy }) {
  const { areas, visit } = copy;
  const [expanded, setExpanded] = useState(false);
  const hidden = areas.areas.length - areas.initialCount;
  const shown = expanded ? areas.areas : areas.areas.slice(0, areas.initialCount);
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(visit.mapsQuery)}`;
  // Keyless Google Maps embed, road map, by coordinates (see VisitUs.jsx).
  const embedUrl = `https://maps.google.com/maps?q=${visit.coords}&z=15&ie=UTF8&output=embed`;

  return (
    <div className={k.plainLoc}>
      <section id="areas" className={k.plainAreas} aria-labelledby="areas-title">
        <h2 id="areas-title" className={k.blockTitle}>{areas.title}</h2>
        <p className={k.blockLead}>{areas.lead}</p>
        <ul id="areas-list" className={k.areaList}>
          {shown.map((a) => (
            <li key={a} className={k.area} data-studio={a === areas.studioArea || undefined}>
              {a}
              {a === areas.studioArea && <span className={k.areaTag}>{areas.studioTag}</span>}
            </li>
          ))}
          {hidden > 0 && !expanded && (
            <li>
              <button
                type="button"
                className={k.areaMore}
                aria-expanded="false"
                aria-controls="areas-list"
                onClick={() => { setExpanded(true); track('areas_expand', { location: 'areas' }); }}
              >
                {areas.moreCta} <span className={k.muted}>+{hidden}</span>
              </button>
            </li>
          )}
        </ul>
      </section>

      <section id="visit-us" className={k.plainVisit} aria-labelledby="visit-us-title">
        <div className={k.visitHead}>
          <h2 id="visit-us-title" className={k.blockTitle}>{visit.title}</h2>
          <p className={k.blockLead}>{visit.addressLine}</p>
          <a
            className={k.directions}
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('directions_click', { location: 'visit_us' })}
          >
            Get Directions
          </a>
        </div>
        <iframe
          className={k.mapFrame}
          src={embedUrl}
          title={`${visit.placeName} on Google Maps`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </section>
    </div>
  );
}
