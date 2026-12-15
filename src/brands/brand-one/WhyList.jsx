import w from './WhyList.module.css';

// Brand One "Why choose us?" as stat tiles (client reference, 2026-12-15):
// quick facts instead of paragraphs. Brand Two keeps the shared carousel.
// Figures come from config.js whyStats.
function Tile({ stat, className }) {
  return (
    <li className={`${w.tile} ${className}`}>
      <strong className={w.value}>{stat.value}</strong>
      <span className={w.label}>{stat.label}</span>
    </li>
  );
}

export default function WhyList({ copy }) {
  const [a, b, c] = copy.title;
  return (
    <section id="why" className={w.why} aria-labelledby="why-title">
      <h2 id="why-title" className={w.title}>
        <span>{a}</span> <span>{b}</span>{' '}
        <span className={w.last}>
          <span className={w.arrow} aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </span>
          <span className={w.outline}>{c}</span>
        </span>
      </h2>
      <ul className={w.grid}>
        <Tile stat={copy.wide} className={w.wide} />
        <Tile stat={copy.feature} className={w.feature} />
        <Tile stat={copy.small[0]} className={w.s1} />
        <Tile stat={copy.small[1]} className={w.s2} />
      </ul>
    </section>
  );
}
