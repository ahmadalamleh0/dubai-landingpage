import { useLayoutEffect, useRef, useState } from 'react';
import s from './WraptorsMethod.module.css';

// The Wraptors Method: six numbered steps in one compact panel
// (3 x 2 on desktop, 2 x 3 on phones). Copy lives in content.js `method`.
//
// Reveal: the step boxes fade up into place, staggered, the first time the
// panel scrolls into view. The hidden start state is only applied ("armed")
// once JS runs and motion is allowed, so without JS or with reduced motion
// everything simply shows as normal.
export default function WraptorsMethod({ config }) {
  const listRef = useRef(null);
  const [reveal, setReveal] = useState('static'); // static | armed | shown

  // Layout effect: arm before the first paint, so the boxes never flash.
  useLayoutEffect(() => {
    const el = listRef.current;
    if (!el || !('IntersectionObserver' in window)) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    setReveal('armed');
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setReveal('shown');
      io.disconnect(); // once only
    }, { threshold: 0.2, rootMargin: '0px 0px -8% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const listClass = [s.steps, reveal !== 'static' && s.armed, reveal === 'shown' && s.shown].filter(Boolean).join(' ');

  return (
    <section id="method" className={s.section} aria-labelledby="method-title">
      {config.eyebrow && <p className={s.eyebrow}>{config.eyebrow}</p>}
      <h2 id="method-title" className={s.title}>{config.title}</h2>
      <ol ref={listRef} className={listClass}>
        {config.steps.map((step, i) => (
          <li key={step.title} className={s.step} style={{ '--i': i }}>
            <span className={s.num} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            <h3 className={s.stepTitle}>{step.title}</h3>
            <p className={s.stepText}>{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
