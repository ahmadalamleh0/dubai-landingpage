import { vehicleArt as art } from './vehicleArt.js';
import s from './CoverageSelector.module.css';

// Renders vehicleArt.js and makes each area a keyboard-accessible toggle.
// `landscape` rotates the portrait artwork 90° (front pointing right) so the
// car fills a wide stage on desktop; phones get the tall portrait view.
export default function CoverageCar({ selected, labels, onToggle, onPreview, landscape }) {
  const { width: W, height: H } = art.viewBox;
  const mirror = `matrix(-1 0 0 1 ${art.centerX * 2} 0)`;
  const viewBox = landscape ? `0 0 ${H} ${W}` : `0 0 ${W} ${H}`;
  const orient = landscape ? `translate(${H} 0) rotate(90)` : undefined;

  const ids = [...art.order, ...Object.keys(art.areas).filter((id) => !art.order.includes(id))]
    .filter((id) => labels[id]);

  const keyToggle = (id) => (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onToggle(id);
    }
  };

  return (
    <svg className={s.car} viewBox={viewBox} role="group" aria-label="Car panels. Select a panel to add or remove it.">
      <defs>
        <radialGradient id="cov-floor" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#000" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g transform={orient}>
        <ellipse cx={art.centerX} cy={H / 2} rx={W * 0.62} ry={H * 0.54} fill="url(#cov-floor)" />

        {art.image ? (
          <image {...art.image} />
        ) : (
          <g className={s.base} aria-hidden="true">
            {art.base.wheels.map((w, i) => <rect key={i} className={s.wheel} {...w} />)}
            <path className={s.body} d={art.base.body} />
            {art.base.details.map((d, i) => <path key={i} className={s.detail} d={d} />)}
          </g>
        )}

        {ids.map((id) => {
          const on = selected.includes(id);
          const shapes = art.areas[id].flatMap((sh, i) => (sh.mirror ? [{ ...sh, key: `${i}a` }, { ...sh, key: `${i}b`, flip: true }] : [{ ...sh, key: `${i}` }]));
          return (
            <g
              key={id}
              className={`${s.area} ${on ? s.areaOn : ''}`}
              role="checkbox"
              aria-checked={on}
              aria-label={labels[id]}
              tabIndex={0}
              onClick={() => onToggle(id)}
              onKeyDown={keyToggle(id)}
              onPointerEnter={() => onPreview(id)}
              onPointerLeave={() => onPreview(null)}
              onFocus={() => onPreview(id)}
              onBlur={() => onPreview(null)}
            >
              {shapes.map((sh) => (
                <g key={sh.key} transform={sh.flip ? mirror : undefined}>
                  {sh.small && <path className={s.hit} d={sh.d} />}
                  <path className={s.panel} d={sh.d} />
                </g>
              ))}
            </g>
          );
        })}
      </g>
    </svg>
  );
}
