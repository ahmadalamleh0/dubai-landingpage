import { useEffect, useRef } from 'react';
import { NEON_PATHS, NEON_VIEWBOX } from './neonSignPaths.js';
import s from './NeonLogo.module.css';

function Tubes({ className }) {
  return (
    <g className={className}>
      {NEON_PATHS.map((d, i) => <path key={i} d={d} vectorEffect="non-scaling-stroke" />)}
    </g>
  );
}

const rand = (min, max) => min + Math.random() * (max - min);

// Sign "scenes": each is a list of [word, place, ms] steps, where word is
// 'on' | 'dim' | 'off' (the Wraptors tubes) and place is 'on' | 'off' (DUBAI).
// The last step always returns to fully lit.
const SCENES = [
  // Wraptors gives out — a couple of blinks, dark for a moment, DUBAI stays lit.
  () => [['off', 'on', rand(50, 80)], ['on', 'on', rand(70, 120)], ['off', 'on', rand(40, 70)], ['on', 'on', rand(50, 90)],
    ['off', 'on', rand(900, 1500)], ['dim', 'on', rand(60, 100)], ['off', 'on', rand(80, 140)], ['on', 'on', 0]],
  // DUBAI drops out on its own.
  () => [['on', 'off', rand(50, 80)], ['on', 'on', rand(80, 130)], ['on', 'off', rand(600, 1100)], ['on', 'on', 0]],
  // Whole sign cuts out, then Wraptors strikes back first and DUBAI follows.
  () => [['off', 'off', rand(40, 70)], ['on', 'on', rand(60, 100)], ['off', 'off', rand(40, 70)], ['on', 'on', rand(40, 70)],
    ['off', 'off', rand(800, 1300)], ['on', 'off', rand(260, 420)], ['on', 'on', rand(50, 80)], ['on', 'off', rand(50, 80)], ['on', 'on', 0]],
  // Unstable current: Wraptors buzzes dim/bright, never fully out.
  () => [['dim', 'on', rand(70, 110)], ['on', 'on', rand(50, 90)], ['dim', 'on', rand(40, 70)], ['on', 'on', rand(90, 150)],
    ['dim', 'on', rand(120, 200)], ['on', 'on', 0]],
  // Hand-off: Wraptors off with DUBAI on, then they swap, then both back.
  () => [['off', 'on', rand(500, 800)], ['on', 'off', rand(500, 800)], ['off', 'off', rand(90, 150)], ['on', 'on', 0]],
];

// Header logo: the Wraptors Dubai studio sign in miniature. Unlit glass tubes
// sit underneath; the lit layer powers on once on load (CSS). After that,
// every several seconds the sign plays one of the scenes above (never the
// same one twice running) so it feels like a real neon sign. Paused while the
// tab is hidden; never runs with reduced motion (it simply stays lit).
export default function NeonLogo() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let timer;
    let last = -1;
    const apply = (word, place) => {
      el.classList.toggle(s.wordOff, word === 'off');
      el.classList.toggle(s.wordDim, word === 'dim');
      el.classList.toggle(s.placeOff, place === 'off');
    };
    const play = (steps, i = 0) => {
      if (i >= steps.length) { schedule(); return; }
      const [word, place, ms] = steps[i];
      apply(word, place);
      timer = setTimeout(() => play(steps, i + 1), ms);
    };
    const schedule = () => {
      timer = setTimeout(() => {
        if (document.hidden) { schedule(); return; }
        let n;
        do { n = Math.floor(Math.random() * SCENES.length); } while (n === last);
        last = n;
        play(SCENES[n]());
      }, rand(6000, 13000));
    };
    // First scene a while after the power-on has settled.
    timer = setTimeout(schedule, 1500);
    return () => {
      clearTimeout(timer);
      apply('on', 'on');
    };
  }, []);

  return (
    <span ref={ref} className={s.sign} aria-hidden="true">
      <span className={s.word}>
        <svg className={s.unlit} viewBox={NEON_VIEWBOX} focusable="false"><Tubes /></svg>
        <svg className={s.lit} viewBox={NEON_VIEWBOX} focusable="false">
          <Tubes className={s.body} />
          <Tubes className={s.core} />
        </svg>
      </span>
      <span className={s.place}>Dubai</span>
    </span>
  );
}
