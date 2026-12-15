import { useLayoutEffect, useRef, useState } from 'react';
import { WarrantySeal } from '../shared/HowItWorks.jsx';
import c from './HowCircles.module.css';

// Brand One "How it works": the client's reference layout (2026-12-15,
// "How we work?"): four circles in a zig-zag, high and low in turn, joined
// by dashed arrows; each step's number, title and text beside its circle.
// Phones: two rows of two. Brand Two keeps the shared HowItWorks.

// Simple line icons, one per step: call, date, drop off, keys.
const ICONS = [
  <path key="call" d="M6.5 3.5h3l1.6 4.2-2.1 1.3a10.5 10.5 0 0 0 6 6l1.3-2.1 4.2 1.6v3a2 2 0 0 1-2 2A16.5 16.5 0 0 1 4.5 5.5a2 2 0 0 1 2-2z" />,
  <g key="date"><rect x="3.5" y="5" width="17" height="15.5" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4M9 15l2 2 4-4" /></g>,
  <g key="car"><path d="M3.5 16.5v-4l2.2-5.5h12.6l2.2 5.5v4z" /><path d="M3.5 12.5h17M6 19v-2.5M18 19v-2.5" /><circle cx="7.5" cy="14.5" r="0.6" /><circle cx="16.5" cy="14.5" r="0.6" /></g>,
  <g key="keys"><circle cx="8" cy="15.5" r="4" /><path d="M10.9 12.6 20 3.5M16.5 7l3 3M14.2 9.3l2 2" /></g>,
];

// Dashed curve from one circle to the next, ending in a small arrowhead.
// Same row: side to side. Next row: from under this circle to above the next.
function link(a, b, gap = 10) {
  const ra = a.width / 2; const rb = b.width / 2;
  const ax = a.x + ra; const ay = a.y + ra; const bx = b.x + rb; const by = b.y + rb;
  if (bx > ax) {
    const x1 = ax + ra + gap; const x2 = bx - rb - gap; const dx = (x2 - x1) / 2;
    return { d: `M${x1},${ay} C${x1 + dx},${ay} ${x2 - dx},${by} ${x2},${by}`, tip: [x2, by], angle: 0 };
  }
  const y1 = ay + ra + gap; const y2 = by - rb - gap; const dy = (y2 - y1) / 2;
  return { d: `M${ax},${y1} C${ax},${y1 + dy} ${bx},${y2 - dy} ${bx},${y2}`, tip: [bx, y2], angle: 90 };
}

export default function HowCircles({ copy, kicker, statement, lead, children }) {
  const listRef = useRef(null);
  const [links, setLinks] = useState([]);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return undefined;
    const measure = () => {
      const box = list.getBoundingClientRect();
      const rects = [...list.querySelectorAll('[data-circle]')].map((el) => {
        const r = el.getBoundingClientRect();
        return { x: r.left - box.left, y: r.top - box.top, width: r.width };
      });
      setLinks(rects.slice(0, -1).map((r, i) => link(r, rects[i + 1])));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    return () => ro.disconnect();
  }, []);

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

      <ol ref={listRef} className={c.steps}>
        <svg className={c.links} aria-hidden="true" focusable="false">
          {links.map((l) => (
            <g key={l.d}>
              <path d={l.d} />
              <path className={c.arrowHead} d="M0,0 L-7,-4.5 L-7,4.5 Z" transform={`translate(${l.tip[0]} ${l.tip[1]}) rotate(${l.angle})`} />
            </g>
          ))}
        </svg>
        {copy.items.map((st, i) => (
          <li key={st.title} className={`${c.step} ${i % 2 ? c.low : ''}`}>
            <div className={c.circleWrap}>
              <span className={c.circle} data-circle aria-hidden="true">
                <svg viewBox="0 0 24 24">{ICONS[i]}</svg>
              </span>
            </div>
            <div className={c.copy}>
              <p className={c.num} aria-hidden="true">{String(i + 1).padStart(2, '0')}</p>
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
    </section>
  );
}
