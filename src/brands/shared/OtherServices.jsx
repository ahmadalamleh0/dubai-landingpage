import { track } from '../../shared/tracking.js';
import { publicUrl } from '../../shared/publicUrl.js';
import k from './blocks.module.css';

// "Explore other services", the same section as /quote/ in the brand's own
// style: a photo card per service, each opening its page on the Wraptors
// Dubai site in a new tab. Copy: content.js `otherServices`.
export default function OtherServices({ copy }) {
  return (
    <section id="services" className={k.services} aria-labelledby="services-title">
      <h2 id="services-title" className={k.blockTitle}>{copy.title}</h2>
      <ul className={k.serviceList}>
        {copy.items.map((svc) => (
          <li key={svc.id}>
            <a
              className={k.service}
              href={`${copy.linkBase}${svc.href}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track('service_click', { service: svc.id })}
            >
              <img src={publicUrl(svc.image)} alt="" loading="lazy" decoding="async" width="480" height="600" />
              <span className={k.serviceName}>{svc.name}</span>
              <span className={k.serviceArrow} aria-hidden="true">↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
