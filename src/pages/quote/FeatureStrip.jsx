import { track } from '../../shared/tracking.js';
import s from './FeatureStrip.module.css';

// Three benefits on a glossy white panel + a call block on the right.
const ICONS = {
  invisible: (
    <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path d="M3 16s4.8-8 13-8 13 8 13 8-4.8 8-13 8S3 16 3 16z" />
      <circle cx="16" cy="16" r="4" />
      <path d="M5 27L27 5" />
    </svg>
  ),
  'self-healing': (
    <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path d="M16 3l10 4v8c0 7-4.4 11.6-10 14-5.6-2.4-10-7-10-14V7l10-4z" />
      <path d="M16 10.5l1.4 3.6 3.6 1.4-3.6 1.4L16 20.5l-1.4-3.6-3.6-1.4 3.6-1.4z" />
      <path d="M9.5 21.5l1 1m0-1l-1 1" />
    </svg>
  ),
  resale: (
    <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <circle cx="12" cy="13" r="8" />
      <path d="M14 10.2c-.5-.8-1.3-1.2-2.2-1.2-1.3 0-2.3.8-2.3 1.9 0 2.6 4.8 1.4 4.8 4.2 0 1.1-1 1.9-2.4 1.9-1 0-1.9-.5-2.4-1.3M12 7.5V9m0 8.9v1.5" />
      <path d="M15 27l6-6 3 3 6-7.5" />
      <path d="M25.5 16.5H30V21" />
    </svg>
  ),
};

export default function FeatureStrip({ config, phoneDisplay, phoneHref }) {
  return (
    <section className={s.section} aria-label="Why paint protection film">
      <div className={s.strip}>
        <ul className={s.features}>
          {config.items.map((f) => (
            <li key={f.id} className={s.feature}>
              <span className={s.icon}>{ICONS[f.id]}</span>
              <span className={s.label}>{f.label}</span>
            </li>
          ))}
        </ul>
        <a className={s.call} href={phoneHref} onClick={() => track('call_click', { location: 'feature_strip' })}>
          <span>{config.callLabel} <span data-tbc>{phoneDisplay}</span></span>
        </a>
      </div>
    </section>
  );
}
