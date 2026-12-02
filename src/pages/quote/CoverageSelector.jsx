import { useEffect, useState } from 'react';
import CoverageCar from './CoverageCar.jsx';
import s from './CoverageSelector.module.css';

const WIDE = '(min-width: 760px)';

function useWide() {
  const [wide, setWide] = useState(() => window.matchMedia(WIDE).matches);
  useEffect(() => {
    const m = window.matchMedia(WIDE);
    const onChange = (e) => setWide(e.matches);
    m.addEventListener('change', onChange);
    return () => m.removeEventListener('change', onChange);
  }, []);
  return wide;
}

// "Build your protection plan": package picker + interactive car + summary.
// State lives in useCoveragePlan (owned by QuotePage) so the enquiry form
// sees exactly the same selection.
export default function CoverageSelector({ config, cov, onQuote }) {
  const wide = useWide();
  const [preview, setPreview] = useState(null);
  const labels = Object.fromEntries(config.areas.map((a) => [a.id, a.label]));
  const count = cov.selected.length;
  const activePkg = cov.plan.pkg && cov.plan.pkg !== 'unsure' ? cov.plan.pkg : null;

  const caption = preview
    ? `${labels[preview]}: ${cov.plan.areas.includes(preview) ? 'protected' : 'not protected'}`
    : config.hint;

  return (
    <section id="coverage" className={s.section} aria-labelledby="coverage-title">
      <div className={s.inner}>
        <header className={s.head}>
          <p className={s.eyebrow}>{config.eyebrow}</p>
          <h2 id="coverage-title" className={s.title}>{config.title}</h2>
          <p className={s.lead}>{config.lead}</p>
        </header>

        <div className={s.packages} role="radiogroup" aria-label="Coverage package">
          {config.packages.map((p) => {
            const on = activePkg === p.id;
            return (
              <button
                key={p.id}
                type="button"
                role="radio"
                aria-checked={on}
                className={`${s.pkg} ${on ? s.pkgOn : ''}`}
                onClick={() => cov.selectPackage(p.id)}
              >
                <span className={s.pkgName} data-tbc>{p.name}</span>
                <span className={s.pkgSummary}>{p.summary}</span>
              </button>
            );
          })}
        </div>

        <div className={s.stage}>
          <CoverageCar
            selected={cov.plan.areas}
            labels={labels}
            onToggle={cov.toggleArea}
            onPreview={setPreview}
            landscape={wide}
          />
          <p className={s.caption} aria-hidden="true">{caption}</p>
        </div>

        <div className={s.summary}>
          <dl className={s.stats}>
            <div>
              <dt>Package</dt>
              <dd>{cov.label}</dd>
            </div>
            <div>
              <dt>Protected areas</dt>
              <dd aria-live="polite">{count}</dd>
            </div>
          </dl>

          <div className={s.chipsBlock}>
            <h3 className={s.chipsTitle}>Selected areas</h3>
            {count ? (
              <ul className={s.chips}>
                {cov.selected.map((a) => (
                  <li key={a.id}>
                    <button type="button" className={`${s.chip} ${s.chipOn}`} onClick={() => cov.toggleArea(a.id)} aria-label={`Remove ${a.label}`}>
                      {a.label}<span className={s.chipIcon} aria-hidden="true">×</span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className={s.empty}>No areas selected. Choose a package or tap a panel on the car.</p>
            )}
            {cov.unselected.length > 0 && (
              <>
                <h3 className={s.chipsTitle}>Add more</h3>
                <ul className={s.chips}>
                  {cov.unselected.map((a) => (
                    <li key={a.id}>
                      <button type="button" className={s.chip} onClick={() => cov.toggleArea(a.id)} aria-label={`Add ${a.label}`}>
                        <span className={s.chipIcon} aria-hidden="true">+</span>{a.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          <div className={s.actions}>
            <div className={s.resets}>
              <button type="button" className={s.textBtn} onClick={cov.resetToPackage} disabled={cov.base ? !cov.customised : false}>
                {cov.base ? `Reset to ${cov.base.name}` : 'Reset to default'}
              </button>
              <button type="button" className={s.textBtn} onClick={cov.clearAll} disabled={!count}>Clear all</button>
            </div>
            <button type="button" className={s.cta} onClick={onQuote} disabled={!count}>
              {config.cta}
            </button>
          </div>
          <p className={s.note}>{config.placeholderNote}</p>
        </div>
      </div>
    </section>
  );
}
