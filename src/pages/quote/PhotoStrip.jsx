import s from './PhotoStrip.module.css';

// One row of small photo cards, just before the reviews. Photos go in
// content.js (photoStrip.items: { src, alt }). Until they arrive, the
// row shows `placeholderCount` empty cards so the layout can be reviewed.
export default function PhotoStrip({ config }) {
  const cards = config.items.length
    ? config.items
    : Array.from({ length: config.placeholderCount }, () => null);

  return (
    <section className={s.section} aria-label={config.label}>
      <ul className={s.row}>
        {cards.map((photo, i) => (
          <li key={photo?.src ?? i} className={s.card}>
            {photo
              ? <img className={s.img} src={photo.src} alt={photo.alt} loading="lazy" decoding="async" />
              : <span className={s.empty} data-tbc>Photo</span>}
          </li>
        ))}
      </ul>
    </section>
  );
}
