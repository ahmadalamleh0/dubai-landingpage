import { ICONS } from '../../shared/featureIcons.jsx';
import s from './FeatureStrip.module.css';

// Three benefits on a dark glass panel. The icons live in
// src/shared/featureIcons.jsx (also used by brands/shared/FeatureRow.jsx).
export default function FeatureStrip({ config }) {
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
      </div>
    </section>
  );
}
