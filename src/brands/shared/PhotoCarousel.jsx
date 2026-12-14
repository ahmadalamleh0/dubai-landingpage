import { useEffect, useRef, useState } from 'react';
import Picture, { IMG } from '../../shared/Picture.jsx';
import k from './blocks.module.css';

// Photos as a swipe carousel (client, 2026-12-14): one tall rounded card in
// the middle, the next and previous ones peeking at the sides, smaller and
// dimmer. Native scroll-snap, so touch and trackpad swipes just work; the
// arrows are for mouse users. Opens on the second photo so both sides peek.
export default function PhotoCarousel({ items, label }) {
  const trackRef = useRef(null);
  const [active, setActive] = useState(items.length > 2 ? 1 : 0);

  const centre = (i, behavior) => {
    const el = trackRef.current;
    const card = el?.children[i];
    if (!card) return;
    // scrollTo on the track only, so the page itself never jumps.
    el.scrollTo({ left: card.offsetLeft + card.offsetWidth / 2 - el.clientWidth / 2, behavior });
  };

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return undefined;
    centre(active, 'instant');
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const mid = el.scrollLeft + el.clientWidth / 2;
        let best = 0; let dist = Infinity;
        [...el.children].forEach((c, i) => {
          const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid);
          if (d < dist) { dist = d; best = i; }
        });
        setActive(best);
      });
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => { el.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const smooth = () => (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth');
  const go = (step) => centre(Math.min(items.length - 1, Math.max(0, active + step)), smooth());

  return (
    <div className={k.carousel}>
      <ul ref={trackRef} className={k.carouselTrack} aria-label={label}>
        {items.map((w, i) => (
          <li key={w.image} className={k.carouselCard} data-active={i === active || undefined}>
            <Picture {...IMG[w.image]} className={k.carouselImg} style={{ objectPosition: w.pos }} sizes="(min-width: 760px) 24rem, 72vw" alt={w.alt} />
          </li>
        ))}
      </ul>
      <div className={k.carouselNav}>
        <button type="button" className={k.carouselBtn} onClick={() => go(-1)} disabled={active === 0} aria-label="Previous photo">←</button>
        <span className={k.carouselCount} aria-live="polite">{active + 1} / {items.length}</span>
        <button type="button" className={k.carouselBtn} onClick={() => go(1)} disabled={active === items.length - 1} aria-label="Next photo">→</button>
      </div>
    </div>
  );
}
