import { useState } from 'react';
import styles from './CoverageExplorer.module.css';

// PPF Coverage Explorer — copied from the live Wraptors Dubai PPF page
// (Wraptors Demo, src/components/PPFPage.jsx, origin/main ec199b1). Same
// markup, zones, hotspots and behaviour. Images are the same files, saved as
// WebP at the same size. Only change: the CTA opens this page's quote form
// instead of emailing the Dubai studio. Text comes from content.js (explorer).

import ppfFullCar            from './explorer/full-car.webp';
import ppfHood               from './explorer/hood.webp';
import ppfHoodMask           from './explorer/hood-mask.webp';
import ppfFrontBumper        from './explorer/front-bumper.webp';
import ppfFrontBumperMask    from './explorer/front-bumper-mask.webp';
import ppfFenderMirror       from './explorer/fender-mirror.webp';
import ppfFenderMirrorMask   from './explorer/fender-mirror-mask.webp';
import ppfBackFenderDoor     from './explorer/back-fender-door.webp';
import ppfBackFenderDoorMask from './explorer/back-fender-door-mask.webp';
import ppfBackBumper         from './explorer/back-bumper.webp';
import ppfBackBumperMask     from './explorer/back-bumper-mask.webp';
import mobileHood           from './explorer/m-hood.webp';
import mobileFrontBumper    from './explorer/m-front-bumper.webp';
import mobileFendersMirrors from './explorer/m-fenders-mirrors.webp';
import mobileDoorsRear      from './explorer/m-doors-rear.webp';
import mobileRearBumper     from './explorer/m-rear-bumper.webp';

// callout.from = where the line originates (on the highlighted zone), as % of image
// callout.to   = where the text label lives, as % of image (top-left corner of box)
const ZONES = [
  {
    id: 'full-car',
    photo: ppfFullCar,
    mask: null,
    overlay: null,
    callout: null,
  },
  {
    id: 'hood',
    photo: ppfHood,
    mask: ppfHoodMask,
    overlay: null,
    callout: { from: { x: 47, y: 38 }, to: { x: 63, y: 7 } },
  },
  {
    id: 'front-bumper',
    photo: ppfFrontBumper,
    mask: ppfFrontBumperMask,
    overlay: null,
    photoPosition: 'center 65%',
    callout: { from: { x: 50, y: 78 }, to: { x: 4, y: 7 } },
  },
  {
    id: 'fenders-mirrors',
    photo: ppfFenderMirror,
    mask: ppfFenderMirrorMask,
    overlay: null,
    photoPosition: 'center 35%',
    callout: { from: { x: 30, y: 30 }, to: { x: 4, y: 7 } },
  },
  {
    id: 'doors-rear-fender',
    photo: ppfBackFenderDoor,
    mask: ppfBackFenderDoorMask,
    overlay: null,
    callout: { from: { x: 55, y: 46 }, to: { x: 4, y: 7 } },
  },
  {
    id: 'rear-bumper',
    photo: ppfBackBumper,
    mask: ppfBackBumperMask,
    overlay: null,
    callout: { from: { x: 50, y: 60 }, to: { x: 63, y: 7 } },
  },
];

// Hotspot positions on the full_car overview image (% of container width/height)
const HOTSPOTS = [
  { id: 'hs-hood',         targetId: 'hood',              label: 'Hood',         x: 52, y: 38 },
  { id: 'hs-front-bumper', targetId: 'front-bumper',      label: 'Front Bumper', x: 37, y: 50 },
  { id: 'hs-fender',       targetId: 'fenders-mirrors',   label: 'Fender',       x: 26, y: 62 },
  { id: 'hs-mirror',       targetId: 'fenders-mirrors',   label: 'Mirror',       x: 57, y: 27 },
  { id: 'hs-rear',         targetId: 'doors-rear-fender', label: 'Rear Panel',   x: 82, y: 50 },
];

// Maps each zone id to its prepared mobile screenshot
const MOBILE_IMAGES = {
  'full-car':          ppfFullCar,
  'hood':              mobileHood,
  'front-bumper':      mobileFrontBumper,
  'fenders-mirrors':   mobileFendersMirrors,
  'doors-rear-fender': mobileDoorsRear,
  'rear-bumper':       mobileRearBumper,
};

// ── Coverage Explorer ─────────────────────────────────────────────────────────

export default function CoverageExplorer({ section: s, onQuote }) {
  const zones = ZONES.map((z, i) => ({ ...z, label: '', title: '', desc: '', ...s.zones?.[i] }));
  // Opens on the hood so visitors see the film highlight straight away.
  const [activeId, setActiveId] = useState('hood');
  const activeZone = zones.find(z => z.id === activeId);

  const select = (id) => {
    if (id !== activeId) setActiveId(id);
  };

  return (
    <section className={styles.explorerSection}>
      <div className={styles.container}>

        <div className={styles.explorerHead}>
          <span className={styles.eyebrow}>{s.eyebrow}</span>
          <h2 className={styles.explorerTitle}>{s.heading}</h2>
        </div>

        <div className={styles.explorerLayout}>

          {/* ── Photo stage (left on desktop, top on mobile) ── */}
          <div className={styles.photoViewer}>
            <div className={styles.photoStage}>

              {/* All slots pre-rendered so images load in background */}
              {zones.map(zone => (
                <div
                  key={zone.id}
                  className={`${styles.photoSlot} ${activeId === zone.id ? styles.photoSlotOn : ''}`}
                >
                  <img
                    src={zone.photo}
                    className={styles.stagePhoto}
                    style={zone.photoPosition ? { objectPosition: zone.photoPosition } : undefined}
                    alt=""
                    draggable={false}
                  />

                  {/* Mask-based film highlight (only rendered for active zone) */}
                  {zone.mask && activeId === zone.id && (
                    <div
                      key={activeId}
                      className={styles.filmHighlight}
                      style={{
                        WebkitMaskImage: `url(${zone.mask})`,
                        maskImage: `url(${zone.mask})`,
                        WebkitMaskMode: 'luminance',
                        maskMode: 'luminance',
                        WebkitMaskSize: 'cover',
                        maskSize: 'cover',
                        WebkitMaskPosition: zone.photoPosition || 'center',
                        maskPosition: zone.photoPosition || 'center',
                      }}
                    >
                      <div className={styles.filmShimmer} />
                    </div>
                  )}

                </div>
              ))}

              {/* SVG callout line — draws from the highlighted zone to the label */}
              {activeZone.callout && (
                <svg
                  key={`svg-${activeId}`}
                  className={styles.calloutSvg}
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <circle
                    cx={activeZone.callout.from.x}
                    cy={activeZone.callout.from.y}
                    r="2.4"
                    className={styles.calloutRing}
                  />
                  <circle
                    cx={activeZone.callout.from.x}
                    cy={activeZone.callout.from.y}
                    r="0.9"
                    className={styles.calloutDot}
                  />
                  <line
                    x1={activeZone.callout.from.x}
                    y1={activeZone.callout.from.y}
                    x2={activeZone.callout.to.x}
                    y2={activeZone.callout.to.y}
                    className={styles.calloutLine}
                  />
                </svg>
              )}

              {/* Floating callout label (desktop) */}
              {activeZone.callout && (
                <div
                  key={`lbl-${activeId}`}
                  className={styles.calloutLabel}
                  style={{
                    left: `${activeZone.callout.to.x}%`,
                    top:  `${activeZone.callout.to.y}%`,
                  }}
                >
                  <span className={styles.calloutEye}>Protected Zone</span>
                  <h3 className={styles.calloutTitle}>{activeZone.title}</h3>
                  <p className={styles.calloutDesc}>{activeZone.desc}</p>
                </div>
              )}

              {/* Bottom text overlay */}
              <div
                key={`desc-${activeId}`}
                className={`${styles.photoDesc} ${activeZone.callout ? styles.photoDescMobile : ''}`}
              >
                <span className={styles.photoDescEye}>
                  {activeZone.callout ? 'Protected Zone' : 'Overview'}
                </span>
                <h3 className={styles.photoDescTitle}>{activeZone.title}</h3>
                <p className={styles.photoDescText}>{activeZone.desc}</p>
              </div>

              {/* Interactive hotspot dots — only on the full-car overview */}
              {activeId === 'full-car' && (
                <div className={styles.hotspotLayer} aria-label="Tap a zone to explore coverage">
                  {HOTSPOTS.map((spot, i) => (
                    <button
                      key={spot.id}
                      className={styles.hotspot}
                      style={{ left: `${spot.x}%`, top: `${spot.y}%`, animationDelay: `${i * 0.09}s` }}
                      onClick={() => select(spot.targetId)}
                      aria-label={`View ${spot.label} protection`}
                    >
                      <span className={styles.hotspotRing} style={{ animationDelay: `${i * 0.09}s` }} />
                      <span className={styles.hotspotDot} />
                      <span className={styles.hotspotLabel}>{spot.label}</span>
                    </button>
                  ))}
                </div>
              )}

            </div>

            {/* Mobile photo stage — prepared screenshots, instant-swap with fade */}
            <div className={styles.mobilePhotoStage}>
              {zones.map(zone => (
                <div
                  key={zone.id}
                  className={`${styles.photoSlot} ${activeId === zone.id ? styles.photoSlotOn : ''}`}
                >
                  <img
                    src={MOBILE_IMAGES[zone.id]}
                    className={styles.stagePhoto}
                    alt=""
                    draggable={false}
                  />
                </div>
              ))}
            </div>

          </div>

          {/* ── Controls panel (right on desktop, below on mobile) ── */}
          <div className={styles.ctrlPanel}>

            <div className={styles.ctrlHead}>
              <p className={styles.explorerSub}>{s.text}</p>
            </div>

            <div className={styles.zoneGrid}>
              {zones.map(zone => (
                <button
                  key={zone.id}
                  className={`${styles.zoneBtn} ${activeId === zone.id ? styles.zoneBtnOn : ''}`}
                  onClick={() => select(zone.id)}
                >
                  {zone.label}
                </button>
              ))}
            </div>

            {/* Live site: mailto to the Dubai studio. Here: opens this page's quote form. */}
            <button
              type="button"
              onClick={() => onQuote(activeZone.title)}
              className={styles.explorerCta}
            >
              {s.ctaLabel}
              <span className={styles.explorerCtaArrow}>→</span>
            </button>

          </div>
        </div>
      </div>
    </section>
  );
}
