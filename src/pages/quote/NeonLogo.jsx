import { NEON_PATHS, NEON_VIEWBOX } from './neonSignPaths.js';
import s from './NeonLogo.module.css';

function Tubes({ className }) {
  return (
    <g className={className}>
      {NEON_PATHS.map((d, i) => <path key={i} d={d} vectorEffect="non-scaling-stroke" />)}
    </g>
  );
}

// Header logo: the Wraptors Dubai studio sign in miniature. Unlit glass tubes
// sit underneath; the lit layer powers on once on load (short flicker, then a
// steady glow) and stays on. CSS only — no JS timers, no loop. Without
// animation (reduced motion) it is simply lit.
export default function NeonLogo() {
  return (
    <span className={s.sign} aria-hidden="true">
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
