import Picture, { IMG } from '../../shared/Picture.jsx';
import { whatsappUrl } from '../../shared/enquiry.js';
import { track } from '../../shared/tracking.js';
import { WhatsAppIcon } from './brandKit.jsx';
import { CURRENCY, PRICE_NOTE, formatPrice } from './services.js';
import t from './tint.module.css';

// Window tint: its own section, not a package card (client, 2026-12-17).
// Redesigned 2026-12-18 as an image-led campaign panel: the photo fills most
// of the panel, the offer label, title, a large price and the WhatsApp button
// sit over its dark side. Phones: the photo on top with the label and price
// over it, the copy and button underneath.
// variant "one": Brand One (square edges, chrome type, glossy button).
// variant "two": Brand Two (soft corners, ivory and green, pill button).
// copy: config.js `tint`. Only the service and price were supplied: no film
// brand, shade, heat or UV figures, or warranty.
export default function TintSection({ brand, copy, variant }) {
  const priceText = `${CURRENCY} ${formatPrice(copy.price)} ${PRICE_NOTE}`;
  return (
    <section id="tint" className={t.section} data-variant={variant} aria-labelledby="tint-title">
      <div className={t.stage}>
        <div className={t.media}>
          <Picture {...IMG[copy.image]} className={t.img} style={{ objectPosition: copy.imagePosition }} sizes="(min-width: 900px) 66vw, 100vw" alt={copy.imageAlt} />
        </div>
        <p className={t.badge}>{copy.badge}</p>
        <div className={t.copy}>
          <h2 id="tint-title" className={t.title}>{copy.title}</h2>
          <p className={t.text}>{copy.text}</p>
        </div>
        <div className={t.price}>
          <p className={t.priceLabel}>{copy.priceLabel}</p>
          <p className={t.amount} aria-label={`${copy.priceLabel}: ${priceText}`}>
            <span className={t.cur} aria-hidden="true">{CURRENCY}</span>
            <span className={t.num} aria-hidden="true">{formatPrice(copy.price)}</span>
            <span className={t.vat} aria-hidden="true">{PRICE_NOTE}</span>
          </p>
        </div>
        <a
          className={t.cta}
          href={whatsappUrl(brand.whatsapp, copy.message(brand))}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track('whatsapp_click', { location: 'tint' })}
        >
          <WhatsAppIcon size={18} />
          <span>{copy.cta}</span>
        </a>
      </div>
    </section>
  );
}
