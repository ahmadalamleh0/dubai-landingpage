import { useRef, useState } from 'react';
import Picture, { IMG } from '../../shared/Picture.jsx';
import { track } from '../../shared/tracking.js';
import { WarrantySeal } from '../shared/HowItWorks.jsx';
import c from './HowCircles.module.css';

// Brand One "How it works" (client reference layout, 2026-12-15): a big
// statement on the left, the steps as a row of circular photos on the right.
// The current step is the large circle with its caption underneath; the
// next steps wait as small circles with faded captions. Arrows, swipe or a
// tap on a small circle move along. Brand Two keeps the shared HowItWorks.
const pad = (n) => String(n).padStart(2, '0');

export default function HowCircles({ copy, kicker, statement, lead, children }) {
  const [active, setActive] = useState(0);
  const touch = useRef(null);
  const count = copy.items.length;

  const go = (i, how) => {
    const next = Math.max(0, Math.min(count - 1, i));
    if (next === active) return;
    setActive(next);
    track('how_step', { step: next + 1, how });
  };

  return (
    <section id="how" className={c.how} aria-labelledby="how-title">
      <div className={c.intro}>
        {kicker && <p className={c.kicker}>{kicker}</p>}
        <h2 id="how-title" className={statement ? c.statement : c.title}>{statement || copy.title}</h2>
        {lead && <p className={c.lead}>{lead}</p>}
        {children && <div className={c.introEnd}>{children}</div>}
      </div>

      <div className={c.stage}>
        <div
          className={c.viewport}
          onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            if (touch.current == null) return;
            const dx = e.changedTouches[0].clientX - touch.current;
            touch.current = null;
            if (Math.abs(dx) > 40) go(active + (dx < 0 ? 1 : -1), 'swipe');
          }}
        >
          <ol className={c.track} style={{ '--i': active }}>
            {copy.items.map((st, i) => {
              const state = i === active ? 'on' : i < active ? 'past' : 'next';
              return (
                <li key={st.title} className={c.step} data-state={state} aria-current={i === active ? 'step' : undefined}>
                  <button
                    type="button"
                    className={c.circle}
                    onClick={() => go(i, 'circle')}
                    tabIndex={i === active ? -1 : 0}
                    aria-label={`Show step ${i + 1}: ${st.title}`}
                  >
                    <Picture {...IMG[st.image]} className={c.img} style={{ objectPosition: st.pos }} sizes="(min-width: 1000px) 28rem, 76vw" alt={st.alt} />
                  </button>
                  <div className={c.caption}>
                    <p className={c.num} aria-hidden="true">{pad(i + 1)}</p>
                    <h3 className={c.stepTitle}><span className="sr-only">Step {i + 1}: </span>{st.title}</h3>
                    <p className={c.text}>{st.text}</p>
                    {(st.detail || st.warranty) && (
                      <p className={c.detail}>
                        {st.warranty && <WarrantySeal years={copy.warranty.years} label={copy.warranty.sealLabel} />}
                        <span>{st.warranty ? copy.warranty.text : st.detail}</span>
                      </p>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <div className={c.controls}>
          <div className={c.counter}>
            <span aria-live="polite">{pad(active + 1)}/{pad(count)}</span>
            <span className={c.bar} aria-hidden="true"><span style={{ width: `${((active + 1) / count) * 100}%` }} /></span>
          </div>
          <button type="button" className={c.arrow} onClick={() => go(active - 1, 'arrow')} disabled={active === 0} aria-label="Previous step">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <button type="button" className={c.arrow} onClick={() => go(active + 1, 'arrow')} disabled={active === count - 1} aria-label="Next step">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      </div>
    </section>
  );
}
