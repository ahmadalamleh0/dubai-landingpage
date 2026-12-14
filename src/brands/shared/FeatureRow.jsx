import { ICONS } from '../../pages/quote/FeatureStrip.jsx';
import k from './blocks.module.css';

// Three PPF properties as an open row: icon in an accent ring with the
// label beside it, hairlines between. Same icons and wording as the
// /quote/ feature strip, laid out differently (client, 2026-12-14).
// Copy: content.js `features`.
export default function FeatureRow({ copy }) {
  return (
    <section className={k.featRow} aria-label={copy.label}>
      <ul className={k.featList}>
        {copy.items.map((f) => (
          <li key={f.id} className={k.feat}>
            <span className={k.featIcon}>{ICONS[f.id]}</span>
            <span className={k.featLabel}>{f.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
