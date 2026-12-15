import { useEffect, useRef, useState } from 'react';
import k from './blocks.module.css';

// "Why choose <brand>?" (client brief 2026-12-15): five numbered reason
// cards in a horizontal carousel. About three cards on desktop with the next
// one peeking, one card plus a peek on phones. Native scroll-snap, so touch
// and trackpad swipes just work; the arrows step one card for mouse users,
// and the track itself is focusable so arrow keys scroll it. Copy:
// content.js `whyChoose`.

const ICONS = {
  shield: <path d="M12 3 5 6v5c0 4.4 3 8.3 7 9.5 4-1.2 7-5.1 7-9.5V6l-7-3Zm-3 9 2 2 4-4" />,
  hand: <path d="M4 15c3-1 5-1 8 0l4 1.5c1 .4 2.5.1 3-.8M4 19h6l6-2.5M8 11V5.5a1.5 1.5 0 0 1 3 0V10m0-2.5a1.5 1.5 0 0 1 3 0V11m0-2a1.5 1.5 0 0 1 3 0v4" />,
  layers: <path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" />,
  car: <path d="M3 15v-2l2-5h14l2 5v2a1 1 0 0 1-1 1h-1M4 16H3m3 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0Zm8 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0Zm-4 0h4M5 13h14" />,
  pin: <path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />,
};

export default function WhyChoose({ copy }) {
  const trackRef = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return undefined;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
      });
    };
    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { el.removeEventListener('scroll', update); window.removeEventListener('resize', update); cancelAnimationFrame(frame); };
  }, []);

  // One card (plus the gap) per press; scrolls the track only, never the page.
  const step = (dir) => {
    const el = trackRef.current;
    const card = el?.children[0];
    if (!card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: reduced ? 'instant' : 'smooth' });
  };

  return (
    <section id="why" className={k.why} aria-labelledby="why-title">
      <div className={k.whyHead}>
        <div>
          <p className={k.whyEyebrow}>{copy.eyebrow}</p>
          <h2 id="why-title" className={k.blockTitle}>{copy.title}</h2>
          <p className={k.whyLead}>{copy.lead}</p>
        </div>
        <div className={k.whyNav}>
          <button type="button" className={k.carouselBtn} onClick={() => step(-1)} disabled={edge.start} aria-label="Previous reason">←</button>
          <button type="button" className={k.carouselBtn} onClick={() => step(1)} disabled={edge.end} aria-label="Next reason">→</button>
        </div>
      </div>
      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
      <ol ref={trackRef} className={k.whyTrack} aria-label={copy.label} tabIndex={0}>
        {copy.items.map((item, i) => (
          <li key={item.title} className={k.whyCard}>
            <div className={k.whyTop}>
              <span className={k.whyNum}>{String(i + 1).padStart(2, '0')}</span>
              <svg className={k.whyIcon} viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {ICONS[item.icon]}
              </svg>
            </div>
            <h3 className={k.whyTitle}>{item.title}</h3>
            <p className={k.whyText}>{item.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
