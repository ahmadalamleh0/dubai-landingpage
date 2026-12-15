import { useId } from 'react';
import { vehicleViews } from './vehicleArt.js';
import { publicUrl } from '../../shared/publicUrl.js';
import s from './CoverageSelector.module.css';

// Draws one view from vehicleArt.js. Every view receives the same `selected`
// and `hovered` state, so all views and the area grid always agree.
//
// The SVG is a pointer-only enhancement (aria-hidden): the area grid in
// CoverageSelector is the accessible, keyboard-operable control for the same
// state, so screen readers don't meet every area two or three times.

const STROKE_TONES = { mesh: s.mesh, seam: s.seam, shine: s.shine };
const SOFT_TONES = new Set(['shine', 'gloss']); // blurred studio reflections

function Wheel({ cx, cy, rx, ry, far, uid }) {
  if (far) {
    return (
      <g>
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#070708" />
        <ellipse cx={cx} cy={cy} rx={rx * 0.62} ry={ry * 0.66} fill="#1a1c1f" />
      </g>
    );
  }
  const spokes = Array.from({ length: 10 }, (_, i) => {
    const a = (i / 10) * Math.PI * 2;
    return `M${cx + Math.cos(a) * rx * 0.16},${cy + Math.sin(a) * ry * 0.16} L${cx + Math.cos(a) * rx * 0.66},${cy + Math.sin(a) * ry * 0.66}`;
  }).join(' ');
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#0a0a0b" stroke="#1d1e21" strokeWidth="1.5" />
      <ellipse cx={cx} cy={cy} rx={rx * 0.9} ry={ry * 0.9} fill="none" stroke="#151618" strokeWidth={rx * 0.05} />
      <ellipse cx={cx} cy={cy} rx={rx * 0.72} ry={ry * 0.72} fill={`url(#${uid}-rim)`} />
      <path d={spokes} stroke="#7b8189" strokeWidth={Math.max(2, rx * 0.075)} strokeLinecap="round" />
      <path d={spokes} stroke="#2b2e33" strokeWidth={Math.max(0.8, rx * 0.025)} strokeLinecap="round" transform={`rotate(4 ${cx} ${cy})`} />
      <ellipse cx={cx} cy={cy} rx={rx * 0.72} ry={ry * 0.72} fill="none" stroke="#5d636b" strokeWidth="1.2" />
      <ellipse cx={cx} cy={cy} rx={rx * 0.13} ry={ry * 0.13} fill="#1d1f22" stroke="#8a9098" strokeWidth="1" />
    </g>
  );
}

// variant="static": display only (no hover/clicks) — used by the package
// cards; selected panels use the same neutral sheen as the selector.
export default function CoverageCar({ view, selected, hovered = null, onToggle = () => {}, onHover = () => {}, variant }) {
  const art = vehicleViews[view];
  const uid = `car${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const { x: X = 0, y: Y = 0, width: W, height: H } = art.viewBox;
  // Photo views have no drawn base layers: no ground line or shading tones.
  const G = art.ground ?? Y + H;
  const tones = art.tones ?? { top: [0, 1], side: [0, 1], front: [0, 1] };
  const fill = (tone) => {
    if (tone === 'dark') return '#141518';
    return `url(#${uid}-${tone})`;
  };
  const wheels = art.wheels ?? [];
  const near = wheels.filter((w) => !w.far);
  const far = wheels.filter((w) => w.far);
  // Optional draw order (later = on top, wins clicks where shapes overlap).
  const areaIds = art.order ? art.order.filter((id) => art.areas[id]) : Object.keys(art.areas);

  return (
    <svg className={`${s.car} ${variant === 'static' ? s.static : ''} ${art.image ? s.photoCar : ''}`} viewBox={`${X} ${Y} ${W} ${H}`} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${uid}-top`} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={tones.top[0]} y2={tones.top[1]}>
          <stop offset="0" stopColor="#a3a9b1" />
          <stop offset="1" stopColor="#5b6067" />
        </linearGradient>
        <linearGradient id={`${uid}-side`} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={tones.side[0]} y2={tones.side[1]}>
          <stop offset="0" stopColor="#767b83" />
          <stop offset="0.42" stopColor="#4c5057" />
          <stop offset="1" stopColor="#1c1e21" />
        </linearGradient>
        <linearGradient id={`${uid}-front`} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={tones.front[0]} y2={tones.front[1]}>
          <stop offset="0" stopColor="#6d7279" />
          <stop offset="1" stopColor="#26282c" />
        </linearGradient>
        <linearGradient id={`${uid}-glass`} x1="0" x2="0.25" y1="0" y2="1">
          <stop offset="0" stopColor="#3a414b" />
          <stop offset="0.5" stopColor="#14181d" />
          <stop offset="1" stopColor="#07090b" />
        </linearGradient>
        <linearGradient id={`${uid}-light`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#f4f7fa" />
          <stop offset="1" stopColor="#7f8893" />
        </linearGradient>
        <linearGradient id={`${uid}-tail`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#6b1c22" />
          <stop offset="1" stopColor="#2a0a0d" />
        </linearGradient>
        <radialGradient id={`${uid}-rim`}>
          <stop offset="0" stopColor="#3d4249" />
          <stop offset="1" stopColor="#0f1012" />
        </radialGradient>
        <radialGradient id={`${uid}-shadow`}>
          <stop offset="0" stopColor="#000" stopOpacity="0.85" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-fade`} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={G} y2={G + 90}>
          <stop offset="0" stopColor="#fff" stopOpacity="0.32" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={`${uid}-reflect`} maskUnits="userSpaceOnUse" x={X} y={G} width={W} height={Y + H - G}>
          <rect x={X} y={G} width={W} height={Y + H - G} fill={`url(#${uid}-fade)`} />
        </mask>
        <filter id={`${uid}-soft`} x="-10%" y="-50%" width="120%" height="200%">
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
      </defs>

      {art.image ? (
        <image href={publicUrl(art.image.href)} x={art.image.x ?? X} y={art.image.y ?? Y} width={art.image.width ?? W} height={art.image.height ?? H} preserveAspectRatio="none" />
      ) : (
        <>
          {/* floor reflection */}
          <g mask={`url(#${uid}-reflect)`} className={s.noHit}>
            <g transform={`translate(0 ${2 * G}) scale(1 -1)`}>
              <path d={art.silhouette} fill={fill('side')} />
              {art.areas['front-bumper']?.map((sh, i) => <path key={i} d={sh.d} fill={fill(sh.tone)} />)}
              {near.map((w, i) => <ellipse key={i} cx={w.cx} cy={w.cy} rx={w.rx} ry={w.ry} fill="#050506" />)}
            </g>
          </g>
          <ellipse cx={X + W / 2} cy={G - 2} rx={W * 0.5} ry="16" fill={`url(#${uid}-shadow)`} className={s.noHit} />

          {far.map((w, i) => <Wheel key={i} {...w} uid={uid} />)}
          <path d={art.silhouette} fill={fill('side')} />
          {art.surfaces.map((sh, i) => <path key={i} d={sh.d} fill={fill(sh.tone)} className={s.surface} />)}
          {areaIds.map((id) => art.areas[id].map((sh, i) => (
            <path key={`${id}${i}`} d={sh.d} fill={fill(sh.tone)} className={s.surface} />
          )))}
          {art.details.map((sh, i) => {
            const soft = SOFT_TONES.has(sh.tone) ? `url(#${uid}-soft)` : undefined;
            if (STROKE_TONES[sh.tone]) return <path key={i} d={sh.d} className={STROKE_TONES[sh.tone]} filter={soft} />;
            if (sh.tone === 'gloss') return <path key={i} d={sh.d} className={s.gloss} filter={soft} />;
            return <path key={i} d={sh.d} fill={fill(sh.tone)} />;
          })}
          {near.map((w, i) => (
            <g key={i}>
              <ellipse cx={w.cx} cy={w.cy + w.ry - 3} rx={w.rx * 0.95} ry="5" fill="#000" opacity="0.7" className={s.noHit} />
              <Wheel {...w} uid={uid} />
            </g>
          ))}
        </>
      )}

      {/* Selection overlays — shared state across every view */}
      {areaIds.map((id) => {
        const on = selected.includes(id);
        return (
          <g
            key={id}
            data-area={id}
            className={`${s.area} ${on ? s.areaOn : ''} ${hovered === id ? s.areaHover : ''}`}
            onClick={() => onToggle(id)}
            onPointerEnter={() => onHover(id)}
            onPointerLeave={() => onHover(null)}
          >
            {art.areas[id].map((sh, i) => <path key={i} d={sh.d} className={s.overlay} />)}
          </g>
        );
      })}
    </svg>
  );
}
