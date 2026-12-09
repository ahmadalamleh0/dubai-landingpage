import s from './AreasServed.module.css';

// "PPF Installation Across Dubai" — the main site's listed service areas as a
// compact, scannable list, right before Visit Us. Copy and the area list live
// in content.js `areasServed`. `askLink` renders the WhatsApp link for areas
// that aren't listed (passed in so it uses the page's tracked WhatsApp link).
export default function AreasServed({ config, askLink }) {
  return (
    <section id="areas" className={s.section} aria-labelledby="areas-title">
      <div className={s.head}>
        <h2 id="areas-title" className={s.title}>{config.title}</h2>
        <p className={s.lead}>{config.lead}</p>
      </div>

      <ul className={s.list}>
        {config.areas.map((area) => (
          <li key={area} className={area === config.studioArea ? `${s.area} ${s.studio}` : s.area}>
            {area}
            {area === config.studioArea && <span className={s.tag}>{config.studioTag}</span>}
          </li>
        ))}
      </ul>

      <p className={s.ask}>
        {config.askText} {askLink}
      </p>
    </section>
  );
}
