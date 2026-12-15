import { useEffect, useRef, useState } from 'react';
import Picture, { IMG } from '../../shared/Picture.jsx';
import k from './lower.module.css';

// "Why choose us?" (client briefs 2026-12-15): an editorial header, then five
// numbered reasons in a horizontal carousel, ~3 cards + a peek on desktop and
// 1 + a peek on phones. Each card has its own look: a photo (copy.items[i].
// photo), an oversized numeral, or the accent panel (4th card), so the row
// never reads as five identical boxes. Native scroll-snap: touch and trackpad
// swipes just work; the arrows step one card; the track is focusable, so
// arrow keys scroll it. Copy: content.js `whyChoose`.
export default function WhyChoose({ copy }) {
  const trackRef = useRef(null);
  const [pos, setPos] = useState({ start: true, end: false, index: 0 });
  const total = copy.items.length;

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return undefined;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const card = el.children[0];
        const stepW = card ? card.offsetWidth + (parseFloat(getComputedStyle(el).columnGap) || 0) : 1;
        setPos({
          start: el.scrollLeft < 4,
          end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
          index: Math.min(total - 1, Math.round(el.scrollLeft / stepW)),
        });
      });
    };
    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { el.removeEventListener('scroll', update); window.removeEventListener('resize', update); cancelAnimationFrame(frame); };
  }, [total]);

  const step = (dir) => {
    const el = trackRef.current;
    const card = el?.children[0];
    if (!card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: reduced ? 'instant' : 'smooth' });
  };

  const num = (i) => String(i + 1).padStart(2, '0');

  return (
    <section id="why" className={k.why} aria-labelledby="why-title">
      <div className={k.whyHead}>
        <h2 id="why-title" className={k.title}>{copy.title}</h2>
        <div className={k.whyAside}>
          <p className={k.lead}>{copy.lead}</p>
          <div className={k.whyControls}>
            <span className={k.whyCount} aria-hidden="true">
              <b>{num(pos.index)}</b> / {num(total - 1)}
            </span>
            <span className={k.whyBar} aria-hidden="true"><span style={{ width: `${((pos.index + 1) / total) * 100}%` }} /></span>
            <button type="button" className={k.arrow} onClick={() => step(-1)} disabled={pos.start} aria-label="Previous reason">←</button>
            <button type="button" className={k.arrow} onClick={() => step(1)} disabled={pos.end} aria-label="Next reason">→</button>
          </div>
        </div>
      </div>
      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
      <ol ref={trackRef} className={k.whyTrack} aria-label={copy.label} tabIndex={0}>
        {copy.items.map((item, i) => {
          const kind = item.photo ? 'photo' : i === 3 ? 'accent' : 'numeral';
          return (
            <li key={item.title} className={k.whyCard} data-kind={kind}>
              <div className={k.whyVisual}>
                {item.photo && (
                  <Picture {...IMG[item.photo.image]} className={k.whyImg} style={{ objectPosition: item.photo.pos }} sizes="(min-width: 1000px) 26rem, 80vw" alt={item.photo.alt} />
                )}
                <span className={k.whyNum} aria-hidden="true">{num(i)}</span>
                {item.place && <span className={k.whyPlace}>{item.place}</span>}
              </div>
              <div className={k.whyBody}>
                <h3 className={k.whyTitle}><span className="sr-only">{num(i)}. </span>{item.title}</h3>
                <p className={k.whyText}>{item.text}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
