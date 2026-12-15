import { useState } from 'react';
import AreasServed from '../../pages/quote/AreasServed.jsx';
import { track } from '../../shared/tracking.js';
import k from './blocks.module.css';

// Areas served + Visit Us, the same sections as /quote/ (same studio, map
// and area list). They are built for a dark page, so they sit on a dark
// band that supplies the variables they expect.
//
// copy.plain (Brand Two, client 2026-12-14): the areas on the page's own
// background. Both brands end with the same location card (VisitCard).
export default function Location({ copy }) {
  if (copy.plain) return <PlainLocation copy={copy} />;
  return (
    <>
      <div className={k.location}>
        <AreasServed config={copy.areas} />
      </div>
      <VisitCard visit={copy.visit} />
    </>
  );
}

// Location card (client reference layout, 2026-12-15): one block in the
// brand's accent colour with "Make an appointment", the title and lead, a
// pin + address row and a road map with our own "Open in Maps" chip.
// Phones: stacked like the reference; desktop: text left, map right.
function VisitCard({ visit }) {
  const openMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(visit.mapsQuery)}`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(visit.mapsQuery)}`;
  // Keyless Google Maps embed, road map, by coordinates (see VisitUs.jsx).
  const embedUrl = `https://maps.google.com/maps?q=${visit.coords}&z=15&ie=UTF8&output=embed`;
  return (
    <section id="visit-us" className={k.visitWrap} aria-labelledby="visit-us-title">
      <div className={k.visitCard}>
        <div className={k.visitText}>
          <p className={k.visitEyebrow}>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" /></svg>
            {visit.eyebrow}
          </p>
          <h2 id="visit-us-title" className={k.visitTitle}>{visit.title}</h2>
          <p className={k.visitLead}>{visit.lead}</p>
          <div className={k.visitRow}>
            <span className={k.visitPin} aria-hidden="true">
              <svg viewBox="0 0 24 24" width="26" height="26"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.6A2.6 2.6 0 1 1 12 6.4a2.6 2.6 0 0 1 0 5.2Z" /></svg>
            </span>
            <div>
              <h3 className={k.visitLabel}>{visit.label}</h3>
              <p className={k.visitAddress}>{visit.addressLine}</p>
              <a
                className={k.visitDirections}
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track('directions_click', { location: 'visit_us' })}
              >
                {visit.directions} <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
        <div className={k.visitMap}>
          <iframe
            src={embedUrl}
            title={`${visit.placeName} on Google Maps`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <a
            className={k.visitOpen}
            href={openMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('map_open', { location: 'visit_us' })}
          >
            {visit.openMaps}
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></svg>
          </a>
        </div>
      </div>
    </section>
  );
}

function PlainLocation({ copy }) {
  const { areas, visit } = copy;
  const [expanded, setExpanded] = useState(false);
  const hidden = areas.areas.length - areas.initialCount;
  const shown = expanded ? areas.areas : areas.areas.slice(0, areas.initialCount);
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

      <VisitCard visit={visit} />
    </div>
  );
}
