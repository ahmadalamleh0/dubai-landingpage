import { useState } from 'react';
import { track } from '../../shared/tracking.js';
import s from './FilmFinishes.module.css';

// Film finishes: one box per film (series + finish written on the left of the
// box), with the selected film's details below. Each box shows its photo when
// `image` is set in content.js, otherwise a neutral swatch for its finish.
// Films with enabled: false are left out; confirmed: false marks the series,
// description and specs "to be confirmed" (dashed underline, data-tbc).
export default function FilmFinishes({ config }) {
  const items = config.items.filter((f) => f.enabled !== false);
  const [activeId, setActiveId] = useState(config.defaultFilm);
  const active = items.find((f) => f.id === activeId) || items[0];
  if (!active) return null; // every film disabled: no section
  const tbc = active.confirmed ? undefined : true;

  const select = (id) => {
    setActiveId(id);
    track('film_select', { film: id });
  };

  return (
    <section id="films" className={s.section} aria-labelledby="films-title">
      <div className={s.head}>
        <h2 id="films-title" className={s.title}>{config.title}</h2>
        <p className={s.lead}>{config.lead}</p>
      </div>

      <ul className={s.grid} role="radiogroup" aria-label="Film" style={{ '--count': items.length }}>
        {items.map((film) => {
          const on = film.id === active.id;
          return (
            <li key={film.id}>
              <button
                type="button"
                role="radio"
                aria-checked={on}
                aria-controls="film-detail"
                className={`${s.box} ${on ? s.boxOn : ''}`}
                onClick={() => select(film.id)}
              >
                {film.image ? (
                  <img className={s.photo} src={film.image} alt="" loading="lazy" decoding="async" />
                ) : (
                  <span className={`${s.swatch} ${s[film.finish] || ''}`} aria-hidden="true" />
                )}
                <span className={s.label}>
                  {film.series && <span className={s.series} data-tbc={film.confirmed ? undefined : true}>{film.series}</span>}
                  <span className={s.name}>{film.name}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {/* Compact: name + series, description, specs, all on one or two lines. */}
      <div id="film-detail" className={s.detail} aria-live="polite">
        <h3 className={s.detailName}>
          {active.name}
          {active.series && <span className={s.detailSeries} data-tbc={tbc}>{active.series} series</span>}
        </h3>
        {active.description
          ? <p className={s.detailText} data-tbc={tbc}>{active.description}</p>
          : <p className={s.detailText} data-tbc>{config.pendingDescription}</p>}
        {active.specs?.length > 0 && (
          <ul className={s.specs}>
            {active.specs.map((spec) => <li key={spec} data-tbc={tbc}>{spec}</li>)}
          </ul>
        )}
      </div>
    </section>
  );
}
