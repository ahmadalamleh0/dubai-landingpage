import CoverageCar from './CoverageCar.jsx';
import { track } from '../../shared/tracking.js';
import s from './PackageGuide.module.css';

// "Which PPF package works best for you?" — staggered two-column layout:
// cards 1 & 3 on the left, 2 & 4 on the right (offset), contact block under
// the left column. Each card shows the same vehicle photo as the coverage
// selector with that package's panels highlighted (display only).
function Card({ item, note }) {
  return (
    <article className={s.card}>
      <div className={s.car}>
        <CoverageCar view="photo" selected={item.areas} variant="static" />
      </div>
      <p className={s.eyebrow}><span data-tbc={item.eyebrowTbc || undefined}>{item.eyebrow}</span></p>
      <h3 className={s.name}>{item.name}</h3>
      <p className={s.text}>{item.text}</p>
      <p className={s.note}>{note}</p>
    </article>
  );
}

export default function PackageGuide({ config, onQuote, phoneHref }) {
  const left = config.items.filter((_, i) => i % 2 === 0);
  const right = config.items.filter((_, i) => i % 2 === 1);

  const contact = (
    <div className={s.contact}>
      <h3 className={s.contactTitle}>{config.contactTitle}</h3>
      <div className={s.contactActions}>
        <button type="button" className={s.btnLight} onClick={() => onQuote('package_guide')}>{config.contactPrimary}</button>
        <a className={s.btnDark} href={phoneHref} onClick={() => track('call_click', { location: 'package_guide' })}>{config.contactSecondary}</a>
      </div>
    </div>
  );

  return (
    <section className={s.section} aria-labelledby="guide-title">
      <h2 id="guide-title" className={s.title}>{config.title}</h2>

      <div className={s.cols}>
        <div className={s.col}>
          {left.map((item) => <Card key={item.id} item={item} note={config.note} />)}
          <div className={s.contactDesktop}>{contact}</div>
        </div>
        <div className={`${s.col} ${s.colOffset}`}>
          {right.map((item) => <Card key={item.id} item={item} note={config.note} />)}
        </div>
      </div>
      <div className={s.contactMobile}>{contact}</div>
    </section>
  );
}
