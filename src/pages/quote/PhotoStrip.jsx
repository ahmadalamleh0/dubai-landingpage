import s from './PhotoStrip.module.css';
import { publicUrl } from '../../shared/publicUrl.js';

// Photo cards, just before the film finishes. Photos go in
// content.js (photoStrip.items: { src, alt }); the rest of the row is
// filled with empty cards up to `placeholderCount` until they arrive.
export default function PhotoStrip({ config }) {
  // Photos first, then empty placeholder cards up to placeholderCount.
  const empty = Math.max(0, config.placeholderCount - config.items.length);
  const cards = [...config.items, ...Array.from({ length: empty }, () => null)];

  return (
    <section className={s.section} aria-label={config.label}>
      <ul className={s.row}>
        {cards.map((photo, i) => (
          <li key={photo?.src ?? i} className={s.card}>
            {photo
              ? <img className={s.img} src={publicUrl(photo.src)} alt={photo.alt} loading="lazy" decoding="async" />
              : <span className={s.empty} data-tbc>Photo</span>}
          </li>
        ))}
      </ul>
    </section>
  );
}
