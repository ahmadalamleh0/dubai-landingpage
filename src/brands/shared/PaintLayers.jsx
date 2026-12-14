import { useEffect, useRef, useState } from 'react';
import k from './blocks.module.css';

// "What actually goes on your paint": the film's layers drawn as an exploded
// stack of plates, top coat down to the paint. The plates spread apart when
// the section scrolls into view (still for reduced motion).
export default function PaintLayers({ copy }) {
  const ref = useRef(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) { setOpen(true); return undefined; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOpen(true); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className={k.layers} aria-labelledby="layers-title">
      <div className={k.layersText}>
        <h2 id="layers-title" className={k.blockTitle}>{copy.title}</h2>
        {copy.lead && <p className={k.blockLead}>{copy.lead}</p>}
      </div>
      <ol className={k.stack} ref={ref} data-open={open || undefined}>
        {copy.layers.map((l, i) => (
          <li key={l.name} className={k.layer} data-kind={l.kind} style={{ '--i': i }}>
            <span className={k.plate} aria-hidden="true" />
            <span className={k.layerText}>
              <span className={k.layerName}>{l.name}</span>
              <span className={k.layerNote}>{l.text}</span>
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
