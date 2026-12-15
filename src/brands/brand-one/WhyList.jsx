import Picture, { IMG } from '../../shared/Picture.jsx';
import w from './WhyList.module.css';

// Brand One "Why choose us?" (client, 2026-12-15: not the same as Brand
// Two's carousel). An editorial index: heading, lead and one photo on the
// left (sticky on desktop); the five reasons as numbered rows on the right.
// Same copy as Brand Two (shared/content.js whyChoose).
const pad = (i) => String(i + 1).padStart(2, '0');

export default function WhyList({ copy }) {
  const photo = copy.items.find((it) => it.photo)?.photo;
  return (
    <section id="why" className={w.why} aria-labelledby="why-title">
      <div className={w.side}>
        <h2 id="why-title" className={w.title}>{copy.title}</h2>
        <p className={w.lead}>{copy.lead}</p>
        {photo && (
          <figure className={w.media}>
            <Picture {...IMG[photo.image]} className={w.img} style={{ objectPosition: photo.pos }} sizes="(min-width: 1000px) 34vw, 100vw" alt={photo.alt} />
          </figure>
        )}
      </div>
      <ol className={w.list} aria-label={copy.label}>
        {copy.items.map((it, i) => (
          <li key={it.title} className={w.row}>
            <span className={w.num} aria-hidden="true">{pad(i)}</span>
            <div>
              <h3 className={w.rowTitle}>{it.title}</h3>
              <p className={w.text}>{it.text}</p>
              {it.place && <p className={w.place}>{it.place}</p>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
