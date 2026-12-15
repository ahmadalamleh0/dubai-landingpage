import { whatsappUrl } from '../../shared/enquiry.js';
import { track } from '../../shared/tracking.js';
import { HOURS } from '../../shared/studio.js';
import { Wordmark } from './brandKit.jsx';
import k from './footer.module.css';

// Corporate footer for both brands: brand intro, link columns, contact,
// bottom bar with copyright and the "Powered by Wraptors Dubai" credit.
// Only real destinations: on-page sections, WhatsApp, phone, email, maps.
// Columns with no links are dropped; legal/socials show only when supplied.
//
// copy (from config.js footer): description, columns [{ title, links:
// [{ label, href }] }], legal [], socials [], poweredBy { label, href }.
// contact: { address, mapsQuery, email, whatsappText }.
export default function BrandFooter({ brand, copy, contact, markClassName, nameClassName, wordmarkClassName }) {
  const year = new Date().getFullYear();
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(contact.mapsQuery)}`;
  const hoursOpen = HOURS.filter((h) => h.time !== 'Closed');
  const closed = HOURS.filter((h) => h.time === 'Closed').map((h) => h.day);

  return (
    <footer className={k.footer}>
      <div className={k.inner}>
        <div className={k.intro}>
          <a href="#top" className={k.logo} aria-label={`${brand.name}, back to top`}>
            <Wordmark brand={brand} className={wordmarkClassName} markClassName={markClassName} nameClassName={nameClassName} />
          </a>
          <p className={k.description}>{copy.description}</p>
        </div>

        <nav className={k.columns} aria-label="Footer">
          {copy.columns.filter((c) => c.links.length).map((col) => (
            <div key={col.title} className={k.col}>
              <h2 className={k.colTitle}>{col.title}</h2>
              <ul className={k.links}>
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a className={k.link} href={l.href} onClick={() => track('footer_click', { target: l.href })}>{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className={k.contact}>
          <h2 className={k.colTitle}>Contact</h2>
          <ul className={k.links}>
            <li>
              <span className={k.meta}>WhatsApp</span>
              <a
                className={k.link}
                href={whatsappUrl(brand.whatsapp, contact.whatsappText)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track('whatsapp_click', { location: 'footer' })}
              >
                {brand.phoneDisplay}
              </a>
            </li>
            <li>
              <span className={k.meta}>Phone</span>
              <a className={k.link} href={brand.phoneHref} onClick={() => track('call_click', { location: 'footer' })}>{brand.phoneDisplay}</a>
            </li>
            {contact.email && (
              <li>
                <span className={k.meta}>Email</span>
                <a className={k.link} href={`mailto:${contact.email}`} onClick={() => track('email_click', { location: 'footer' })}>{contact.email}</a>
              </li>
            )}
            <li>
              <span className={k.meta}>Studio</span>
              <a className={k.link} href={directions} target="_blank" rel="noopener noreferrer" onClick={() => track('directions_click', { location: 'footer' })}>
                {contact.address}
              </a>
            </li>
            <li>
              <span className={k.meta}>Hours</span>
              <span className={k.text}>
                {hoursOpen[0].day}–{hoursOpen[hoursOpen.length - 1].day}, {hoursOpen[0].time}
                {hoursOpen.filter((h) => h.time !== hoursOpen[0].time).map((h) => <span key={h.day} className={k.small}>{h.day} {h.time}</span>)}
                {closed.length > 0 && <span className={k.small}>{closed.join(', ')} closed</span>}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className={k.bottom}>
        <p className={k.copyright}>© {year} {brand.name}. All rights reserved.</p>
        {(copy.legal.length > 0 || copy.socials.length > 0) && (
          <ul className={k.bottomLinks}>
            {[...copy.legal, ...copy.socials].map((l) => (
              <li key={l.label}><a className={k.bottomLink} href={l.href} {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{l.label}</a></li>
            ))}
          </ul>
        )}
        <a className={k.powered} href={copy.poweredBy.href} target="_blank" rel="noopener" onClick={() => track('powered_by_click', { location: 'footer' })}>
          {copy.poweredBy.label} <strong className={k.poweredName}>{copy.poweredBy.name}</strong>
        </a>
      </div>
    </footer>
  );
}
