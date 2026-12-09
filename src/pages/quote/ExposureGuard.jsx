import s from './ExposureGuard.module.css';

// "What are you protecting your paint from?" — six everyday threats, right
// after the coverage selector. Copy lives in content.js `exposure`.
// Every icon shares one baseline: a cyan line (the film) above a grey line
// (the paint). The threat stops at the film, which is the barrier idea.
export default function ExposureGuard({ config }) {
  return (
    <section className={s.section} aria-labelledby="exposure-title">
      <div className={s.head}>
        {config.eyebrow && <p className={s.eyebrow}>{config.eyebrow}</p>}
        <h2 id="exposure-title" className={s.title}>{config.title}</h2>
        <p className={s.lead}>{config.lead}</p>
      </div>

      <ul className={s.grid}>
        {config.items.map((item) => (
          <li key={item.id} className={s.item}>
            <svg className={s.icon} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
              {ICONS[item.id]}
              <line className={s.film} x1="8" y1="50" x2="56" y2="50" />
              <line className={s.paint} x1="8" y1="55.5" x2="56" y2="55.5" />
            </svg>
            <span className={s.label}>{item.label}</span>
          </li>
        ))}
      </ul>

      <p className={s.legend} aria-hidden="true">
        <span><i className={s.keyFilm} />{config.legendFilm}</span>
        <span><i className={s.keyPaint} />{config.legendPaint}</span>
      </p>
    </section>
  );
}

// Threat drawings (64×64; the film/paint lines are added by the component).
// .t = threat line art, .f = soft duotone fill, .hit = small impact marks on the film.
const ICONS = {
  // Sun with rays; the light reaching down stops at the film.
  uv: (
    <>
      <circle className={`${s.t} ${s.f}`} cx="32" cy="20" r="7" />
      <path className={s.t} d="M32 6.5v3M32 30.5v3M18.5 20h3M42.5 20h3M22.5 10.5l2.1 2.1M39.4 27.4l2.1 2.1M22.5 29.5l2.1-2.1M39.4 12.6l2.1-2.1" />
      <path className={`${s.t} ${s.dash}`} d="M25 36l-3 10M32 37v9M39 36l3 10" />
    </>
  ),
  // Rain cloud and droplets; one droplet beads on the film.
  rain: (
    <>
      <path className={`${s.t} ${s.f}`} d="M20.5 27h23a6.5 6.5 0 0 0 .6-13 9.5 9.5 0 0 0-18.3-1.6A7.3 7.3 0 0 0 20.5 27z" />
      <path className={s.t} d="M24 32.5c-1.3 1.9-2 3.1-2 4a2 2 0 0 0 4 0c0-.9-.7-2.1-2-4zM40 32.5c-1.3 1.9-2 3.1-2 4a2 2 0 0 0 4 0c0-.9-.7-2.1-2-4zM32 37c-1.3 1.9-2 3.1-2 4a2 2 0 0 0 4 0c0-.9-.7-2.1-2-4z" />
      <path className={s.hit} d="M27 48.2q5-3.4 10 0" />
    </>
  ),
  // Stones flying in from the side, one striking the film.
  gravel: (
    <>
      <path className={`${s.t} ${s.f}`} d="M40 13l5 1.5 1 4.5-4 3-5-2 .5-5z" />
      <path className={`${s.t} ${s.f}`} d="M28 25l4 .5 1.5 3.5-3 2.5-4-1.5z" />
      <path className={`${s.t} ${s.f}`} d="M35 38l3.5 1 .5 3.5-3.5 1.5-2.5-2.5z" />
      <path className={`${s.t} ${s.speed}`} d="M52 11l-4 1.5M52 17.5l-4.5.5M40 22.5l-4 1.5M45 34l-4.5 2.5" />
      <path className={s.hit} d="M31.5 47.5l-2-2.5M36 46.5v-2.5M40.5 47.5l2-2.5" />
    </>
  ),
  // Bird in flight, a dropping falling and landing on the film.
  bird: (
    <>
      <path className={s.t} d="M16 16q4.5-4.5 9 0q4.5-4.5 9 0" />
      <path className={s.t} d="M35 25c-1.3 1.9-2 3.1-2 4a2 2 0 0 0 4 0c0-.9-.7-2.1-2-4z" />
      <path className={`${s.t} ${s.f}`} d="M26 50c.4-2.6 2.6-3.6 4-3.2.8-1.8 3.8-2 4.8-.2 1.6-.6 3.8.6 3.4 3.4" />
      <circle className={s.dot} cx="23" cy="47.5" r="0.9" />
      <circle className={s.dot} cx="41.5" cy="47" r="0.9" />
    </>
  ),
  // Branch with a leaf; sap gathers and drips onto the film.
  sap: (
    <>
      <path className={s.t} d="M8 12c10 1 18 4 26 10 5 3.7 10 5.5 16 6" />
      <path className={`${s.t} ${s.f}`} d="M22 15.5c-1-5 2-8.5 7-9-.3 5-2.8 8.4-7 9z" />
      <path className={`${s.t} ${s.f}`} d="M36 24.5v4.5a2.6 2.6 0 0 1-5.2 0c0-1.5 1.3-2.6 2.6-4.5" />
      <path className={`${s.t} ${s.f}`} d="M34 37.5c-1.6 2.3-2.5 3.8-2.5 4.9a2.5 2.5 0 0 0 5 0c0-1.1-.9-2.6-2.5-4.9z" />
      <path className={`${s.t} ${s.f}`} d="M28 50a6 2.2 0 0 1 12 0" />
    </>
  ),
  // Swirl / scratch marks dragged across the surface, caught at the film.
  scratch: (
    <>
      <path className={s.t} d="M14 40L30 18M22 43l16-21M31 44l14-18" />
      <path className={`${s.t} ${s.dash}`} d="M44 12a9 9 0 0 1 8 8" />
      <path className={s.hit} d="M16 47.5h7M25 47.5h8M35 47.5h7" />
    </>
  ),
};
