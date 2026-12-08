import { useEffect, useState } from 'react';
import CoverageCar from './CoverageCar.jsx';
import { desktopViews, mobileView } from './vehicleArt.js';
import s from './CoverageSelector.module.css';

const TWO_VIEWS = '(min-width: 900px)';

function useMatch(query) {
  const [match, setMatch] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const m = window.matchMedia(query);
    const onChange = (e) => setMatch(e.matches);
    m.addEventListener('change', onChange);
    return () => m.removeEventListener('change', onChange);
  }, [query]);
  return match;
}

function Check() {
  return (
    <svg className={s.check} viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// "Build your protection plan": packages → vehicle views → area grid → summary.
// All of it reads one state (useCoveragePlan, owned by QuotePage), which the
// enquiry form reads too.
export default function CoverageSelector({ config, cov, onQuote, children }) {
  const twoViews = useMatch(TWO_VIEWS);
  const views = twoViews ? desktopViews : [mobileView];
  const [hovered, setHovered] = useState(null);
  const count = cov.selected.length;
  const activePkg = cov.plan.pkg && cov.plan.pkg !== 'unsure' && !cov.customised ? cov.plan.pkg : null;
  const basePkg = cov.base?.id;
  // Package photos: one image per package, stacked and cross-faded. Shows the
  // package the selection is based on; with no package (cleared / not sure)
  // it keeps the last one shown.
  const photoPkgs = config.packages.filter((p) => p.image);
  const usePhotos = photoPkgs.length === config.packages.length;
  const [shownPkg, setShownPkg] = useState(basePkg || config.defaultPackage);
  useEffect(() => { if (basePkg) setShownPkg(basePkg); }, [basePkg]);

  return (
    <section id="coverage" className={s.section} aria-labelledby="coverage-title">
      <div className={s.inner}>
        <header className={s.head}>
          {config.eyebrow && <p className={s.eyebrow}>{config.eyebrow}</p>}
          <h2 id="coverage-title" className={s.title}>{config.title}</h2>
          <p className={s.lead}>{config.lead}</p>
        </header>

        <div className={s.packages} role="radiogroup" aria-label="Coverage package">
          {config.packages.map((p) => {
            const on = activePkg === p.id;
            const based = !on && basePkg === p.id && cov.customised;
            return (
              <button
                key={p.id}
                type="button"
                role="radio"
                aria-checked={on}
                className={`${s.pkg} ${on ? s.pkgOn : ''} ${based ? s.pkgBase : ''}`}
                onClick={() => cov.selectPackage(p.id)}
              >
                <span data-tbc>{p.name}</span>
              </button>
            );
          })}
        </div>

        {usePhotos ? (
          <div className={s.stage}>
            <div className={s.pkgPhotos}>
              {photoPkgs.map((p) => (
                <img
                  key={p.id}
                  className={`${s.pkgPhoto} ${shownPkg === p.id ? s.pkgPhotoOn : ''}`}
                  src={`/img/${p.image}-1100.webp`}
                  srcSet={`/img/${p.image}-760.webp 760w, /img/${p.image}-1100.webp 1100w`}
                  sizes="(max-width: 1240px) 100vw, 1240px"
                  width="1100"
                  height="542"
                  alt={shownPkg === p.id ? `Audi showing the ${p.name} coverage area highlighted in blue` : ''}
                  aria-hidden={shownPkg === p.id ? undefined : true}
                  loading="lazy"
                  decoding="async"
                />
              ))}
            </div>
          </div>
        ) : (
        <div className={`${s.stage} ${views.length > 1 ? s.stageTwo : ''}`}>
          {views.map((v) => (
            <CoverageCar
              key={v}
              view={v}
              selected={cov.plan.areas}
              hovered={hovered}
              onToggle={cov.toggleArea}
              onHover={setHovered}
            />
          ))}
        </div>
        )}

        {/* Quote button sits right under the photo, above the area list. */}
        <div className={s.ctaRow}>
          <button type="button" className={s.cta} onClick={onQuote} disabled={!count}>
            {config.cta}<span aria-hidden="true"> →</span>
          </button>
        </div>

        {config.gridLabel && (
          <div className={s.gridHead}>
            <h3 className={s.gridLabel} id="coverage-areas-label">{config.gridLabel}</h3>
          </div>
        )}
        <ul
          className={`${s.grid} ${config.gridLabel ? '' : s.gridNoHead}`}
          {...(config.gridLabel ? { 'aria-labelledby': 'coverage-areas-label' } : { 'aria-label': 'Areas to protect' })}
        >
          {config.areas.map((a) => {
            const on = cov.plan.areas.includes(a.id);
            return (
              <li key={a.id}>
                <button
                  type="button"
                  aria-pressed={on}
                  className={`${s.areaBtn} ${on ? s.areaBtnOn : ''} ${hovered === a.id ? s.areaBtnHover : ''}`}
                  onClick={() => cov.toggleArea(a.id)}
                  onPointerEnter={() => setHovered(a.id)}
                  onPointerLeave={() => setHovered(null)}
                  onFocus={() => setHovered(a.id)}
                  onBlur={() => setHovered(null)}
                >
                  <span>{a.label}</span>
                  <Check />
                </button>
              </li>
            );
          })}
        </ul>

        <div className={s.summary}>
          <div className={s.statusRow}>
            <p className={s.status} aria-live="polite">
              <strong>{cov.label}</strong>
              <span className={s.statusCount}>· {count} {count === 1 ? 'area' : 'areas'} protected</span>
            </p>
            <div className={s.resets}>
              <button type="button" className={s.textBtn} onClick={cov.resetToPackage} disabled={cov.base ? !cov.customised : false}>
                {cov.base ? `Reset to ${cov.base.name}` : 'Reset to default'}
              </button>
              <button type="button" className={s.textBtn} onClick={cov.clearAll} disabled={!count}>Clear</button>
            </div>
          </div>
          {config.placeholderNote && <p className={s.note}>{config.placeholderNote}</p>}
          {/* Enquiry details panel (opened by the quote CTAs) */}
          {children}
        </div>
      </div>
    </section>
  );
}
