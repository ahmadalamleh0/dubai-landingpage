import { track } from '../../shared/tracking.js';
import { publicUrl } from '../../shared/publicUrl.js';
import f from './FilmFinishes.module.css';
import s from './OtherServices.module.css';

// Explore other services: same boxes as Film finishes (shared styles), each
// linking to its page on the Wraptors Dubai site in a new tab, so the quote
// page stays open. Copy lives in content.js `otherServices`.
export default function OtherServices({ config }) {
  return (
    <section id="services" className={f.section} aria-labelledby="services-title">
      <div className={f.head}>
        <h2 id="services-title" className={f.title}>{config.title}</h2>
      </div>
      <ul className={f.grid} style={{ '--count': config.items.length }}>
        {config.items.map((svc) => (
          <li key={svc.id}>
            <a
              className={`${f.box} ${s.link}`}
              href={`${config.linkBase}${svc.href}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track('service_click', { service: svc.id })}
            >
              <img className={f.photo} src={publicUrl(svc.image)} alt="" loading="lazy" decoding="async" width="480" height="600" />
              <span className={f.label}>
                {svc.nameAr && <span className={f.nameAr} lang="ar" dir="rtl">{svc.nameAr}</span>}
                <span className={f.name}>{svc.name}</span>
              </span>
              <span className={s.arrow} aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
