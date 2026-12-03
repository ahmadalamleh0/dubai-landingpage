import CoverageCar from './CoverageCar.jsx';
import { track } from '../../shared/tracking.js';
import s from './PackageGuide.module.css';

// "Which PPF package works best for you?" — staggered two-column layout:
// cards 1 & 3 on the left, 2 & 4 on the right (offset), contact block under
// the left column. Each card shows the temporary car drawing with that
// package's panels tinted (replaced with real renders later).
function Card({ item, note }) {
  return (
    <article className={s.card}>
      <div className={s.car}>
        <CoverageCar view="threeQuarter" selected={item.areas} variant="tan" />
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
        <button type="button" className={s.btnTan} onClick={() => onQuote('package_guide')}>{config.contactPrimary}</button>
        <a className={s.btnOutline} href={phoneHref} onClick={() => track('call_click', { location: 'package_guide' })}>{config.contactSecondary}</a>
      </div>
    </div>
  );

  return (
    <section className={s.section} aria-labelledby="guide-title">
      <h2 id="guide-title" className={s.title}>
        <svg className={s.brush} viewBox="0 0 600 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          {/* rough-edged brush stroke */}
          <path d="M18 30 C40 22 70 24 96 19 L118 21 C150 15 190 16 230 13 L250 15 C300 11 350 10 400 11 L420 9 C470 10 520 12 560 15 L578 14 C592 20 590 30 597 38 C590 46 598 56 590 64 C584 72 566 74 548 76 L528 78 C480 80 430 82 380 84 L360 86 C310 87 260 88 210 87 L190 89 C140 88 96 86 58 82 L40 83 C22 80 12 72 10 64 C16 56 6 48 12 40 C8 35 12 32 18 30 Z" />
          <path d="M70 14 C140 10 220 8 300 7 M360 5 C420 5 480 6 540 9" className={s.brushDry} />
          <path d="M110 93 C200 94 300 94 390 92 M440 90 C490 88 530 84 560 82" className={s.brushDry} />
        </svg>
        <span className={s.titleText}>{config.title}</span>
      </h2>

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
