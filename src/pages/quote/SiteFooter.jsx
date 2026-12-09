import { track } from '../../shared/tracking.js';
import s from './SiteFooter.module.css';

// Page footer: brand + CTAs, page links, services, contact, then the legal
// bar. Copy and links live in content.js `footer` and `brand` (verified
// Wraptors Dubai details only). `logo` is the header's neon sign;
// `onQuote` opens the enquiry form; `whatsappHref` is the prefilled chat.
export default function SiteFooter({ brand, config, logo, onQuote, whatsappHref }) {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(config.mapsQuery)}`;
  const year = new Date().getFullYear();

  return (
    <footer className={s.footer} aria-labelledby="footer-title">
      <h2 id="footer-title" className="sr-only">{brand.name}</h2>
      <div className={s.inner}>
        <div className={s.grid}>
          {/* Brand, description, socials, CTAs */}
          <div className={s.brand}>
            <a href="#top" className={s.logo} aria-label={`${brand.name} — back to top`}>{logo}</a>
            <p className={s.description}>{config.description}</p>
            <div className={s.ctas}>
              <button type="button" className={s.ctaPrimary} onClick={onQuote}>{config.quoteCta}</button>
              <a
                className={s.ctaWa}
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track('whatsapp_click', { location: 'footer' })}
              >
                <WaIcon />
                {config.whatsappCta}
              </a>
            </div>
            <ul className={s.socials} aria-label="Social media">
              {config.socials.map((so) => (
                <li key={so.network}>
                  <a
                    href={so.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${brand.name} on ${so.label}`}
                    title={so.label}
                    onClick={() => track('social_click', { location: 'footer', network: so.network })}
                  >
                    {so.network === 'youtube' ? <YouTubeIcon /> : <InstagramIcon />}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* On this page */}
          <nav className={s.col} aria-labelledby="footer-nav">
            <h3 id="footer-nav" className={s.heading}>{config.navTitle}</h3>
            <ul className={s.links}>
              {config.nav.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
            </ul>
          </nav>

          {/* Services (pages on wraptorsdubai.com) */}
          <nav className={`${s.col} ${s.services}`} aria-labelledby="footer-services">
            <h3 id="footer-services" className={s.heading}>{config.servicesTitle}</h3>
            <ul className={`${s.links} ${s.serviceList}`}>
              {config.services.map((sv) => (
                <li key={sv.href}>
                  <a
                    href={`${config.linkBase}${sv.href}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => track('service_click', { service: sv.href, location: 'footer' })}
                  >
                    {sv.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className={s.col}>
            <h3 className={s.heading}>{config.contactTitle}</h3>
            <ul className={s.contact}>
              <li>
                <span className={s.contactLabel}>Studio</span>
                <a href={mapsUrl} target="_blank" rel="noopener noreferrer" onClick={() => track('directions_click', { location: 'footer' })}>
                  {brand.address}
                </a>
              </li>
              <li>
                <span className={s.contactLabel}>Phone</span>
                <a href={brand.phoneHref} onClick={() => track('call_click', { location: 'footer' })}>{brand.phoneDisplay}</a>
              </li>
              <li>
                <span className={s.contactLabel}>WhatsApp</span>
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" onClick={() => track('whatsapp_click', { location: 'footer_contact' })}>
                  {brand.phoneDisplay}
                </a>
              </li>
              <li>
                <span className={s.contactLabel}>Email</span>
                <a href={`mailto:${brand.email}`} onClick={() => track('email_click', { location: 'footer' })}>{brand.email}</a>
              </li>
              {config.hours && (
                <li>
                  <span className={s.contactLabel}>Hours</span>
                  <span>{config.hours}</span>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className={s.bar}>
          <p>© {year} {brand.name}. All rights reserved.</p>
          <p className={s.network}>{config.network}</p>
          {config.legal.length > 0 && (
            <ul className={s.legal}>
              {config.legal.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
            </ul>
          )}
        </div>
      </div>
    </footer>
  );
}

function WaIcon() {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12.04 2c-5.523 0-10 4.477-10 10 0 1.77.462 3.492 1.34 5.008L2 22l5.104-1.34A9.958 9.958 0 0 0 12.04 22c5.523 0 10-4.477 10-10s-4.477-10-10-10zm0 18.267a8.24 8.24 0 0 1-4.2-1.15l-.301-.179-3.03.795.809-2.954-.196-.303a8.258 8.258 0 0 1-1.264-4.396c0-4.568 3.716-8.284 8.285-8.284 4.568 0 8.284 3.716 8.284 8.284 0 4.569-3.716 8.187-8.387 8.187z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.96-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#0a0a0a" />
    </svg>
  );
}
