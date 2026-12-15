import { WarrantySeal } from '../shared/HowItWorks.jsx';
import c from './HowCircles.module.css';

// Brand One "How it works": the client's reference layout (2026-12-15), a
// winding road with the four steps on it as round icon badges, each with a
// caption box, all in view at once. Tablet and phone: the same road map at
// a readable fixed width, steps side by side, swiped sideways (client,
// 2026-12-15: "put them beside each other", not stacked).
// Brand Two keeps the shared HowItWorks.

// Road through these points (viewBox 1200 x 560), smoothed below.
const W = 1200;
const H = 560;
const ROAD = [[-700, 470], [-60, 380], [150, 170], [300, 250], [310, 390], [400, 470], [520, 400], [580, 230], [650, 140], [760, 300], [880, 440], [1000, 430], [1060, 300], [1110, 170], [1260, 170], [1900, 175]];
// Badge centres (on the road) and caption boxes (left, top) per step.
const NODES = [[150, 170], [400, 470], [760, 300], [1110, 170]];
const BOXES = [[235, 70], [480, 380], [610, 40], [880, 270]];

// Catmull-Rom → cubic Bézier, so the road bends smoothly through each point.
function smooth(points) {
  let d = `M${points[0][0]},${points[0][1]}`;
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i - 1] || points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] || p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${p2[0]},${p2[1]}`;
  }
  return d;
}
const ROAD_D = smooth(ROAD);

// Simple line icons, one per step: call, date, drop off, keys.
const ICONS = [
  <path key="call" d="M6.5 3.5h3l1.6 4.2-2.1 1.3a10.5 10.5 0 0 0 6 6l1.3-2.1 4.2 1.6v3a2 2 0 0 1-2 2A16.5 16.5 0 0 1 4.5 5.5a2 2 0 0 1 2-2z" />,
  <g key="date"><rect x="3.5" y="5" width="17" height="15.5" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4M9 15l2 2 4-4" /></g>,
  <g key="car"><path d="M3.5 16.5v-4l2.2-5.5h12.6l2.2 5.5v4z" /><path d="M3.5 12.5h17M6 19v-2.5M18 19v-2.5" /><circle cx="7.5" cy="14.5" r="0.6" /><circle cx="16.5" cy="14.5" r="0.6" /></g>,
  <g key="keys"><circle cx="8" cy="15.5" r="4" /><path d="M10.9 12.6 20 3.5M16.5 7l3 3M14.2 9.3l2 2" /></g>,
];

const pct = (v, of) => `${(v / of) * 100}%`;

export default function HowCircles({ copy, kicker, statement, lead, children }) {
  return (
    <section id="how" className={c.how} aria-labelledby="how-title">
      <div className={c.head}>
        <div>
          {kicker && <p className={c.kicker}>{kicker}</p>}
          <h2 id="how-title" className={statement ? c.statement : c.title}>{statement || copy.title}</h2>
        </div>
        <div className={c.headAside}>
          {lead && <p className={c.lead}>{lead}</p>}
          {children && <div className={c.cta}>{children}</div>}
        </div>
      </div>

      <div className={c.scroller} tabIndex={0} aria-label="How it works steps, scroll sideways">
      <div className={c.map}>
        <svg className={c.road} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path d={ROAD_D} />
        </svg>
        <ol className={c.steps}>
          {copy.items.map((st, i) => (
            <li
              key={st.title}
              className={c.step}
              style={{
                '--nx': pct(NODES[i][0], W), '--ny': pct(NODES[i][1], H),
                '--bx': pct(BOXES[i][0], W), '--by': pct(BOXES[i][1], H),
              }}
            >
              <span className={c.badge} aria-hidden="true">
                <svg viewBox="0 0 24 24">{ICONS[i]}</svg>
              </span>
              <div className={c.box}>
                <p className={c.num}>Step {i + 1}</p>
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
          ))}
        </ol>
      </div>
      </div>
      <p className={c.hint} aria-hidden="true">Swipe to follow the road →</p>
    </section>
  );
}
