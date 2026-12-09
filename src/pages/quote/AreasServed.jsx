import { useState } from 'react';
import { track } from '../../shared/tracking.js';
import s from './AreasServed.module.css';

// "PPF Installation Across Dubai" — the main site's listed service areas as a
// compact, scannable list, right before Visit Us. Copy and the area list live
// in content.js `areasServed` (already in priority order). The first
// `initialCount` show; "See more areas" reveals the rest. `askLink` renders
// the WhatsApp link for areas that aren't listed (passed in so it uses the
// page's tracked WhatsApp link).
export default function AreasServed({ config, askLink }) {
  const [expanded, setExpanded] = useState(false);
  const hidden = config.areas.length - config.initialCount;
  const visible = expanded ? config.areas : config.areas.slice(0, config.initialCount);

  return (
    <section id="areas" className={s.section} aria-labelledby="areas-title">
      <div className={s.head}>
        <h2 id="areas-title" className={s.title}>{config.title}</h2>
        <p className={s.lead}>{config.lead}</p>
      </div>

      <ul id="areas-list" className={s.list}>
        {visible.map((area) => (
          <li key={area} className={area === config.studioArea ? `${s.area} ${s.studio}` : s.area}>
            {area}
            {area === config.studioArea && <span className={s.tag}>{config.studioTag}</span>}
          </li>
        ))}
        {hidden > 0 && !expanded && (
          <li>
            <button
              type="button"
              className={s.more}
              aria-expanded="false"
              aria-controls="areas-list"
              onClick={() => { setExpanded(true); track('areas_expand', { location: 'areas' }); }}
            >
              {config.moreCta} <span className={s.count}>+{hidden}</span>
            </button>
          </li>
        )}
      </ul>

      <p className={s.ask}>
        {config.askText} {askLink}
      </p>
    </section>
  );
}
