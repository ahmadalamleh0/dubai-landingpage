import Picture, { IMG } from '../../shared/Picture.jsx';
import s from './OfferSection.module.css';

// PPF offers, straight after the hero: two offers side by side (stacked on
// phones), each with its price, inclusions, free extras and one CTA.
// Copy lives in content.js `offers`. "Get this offer" calls onSelect, which
// selects the offer's package and opens the existing enquiry form with the
// offer carried into it (QuotePage.jsx). ctaClass = the page's white pill.
export default function OfferSection({ config, onSelect, ctaClass = '' }) {
  return (
    <section id="offers" className={s.section} aria-labelledby="offers-title">
      <div className={s.head}>
        <p className={s.eyebrow}>{config.eyebrow}</p>
        <h2 id="offers-title" className={s.title}>{config.title}</h2>
        <p className={s.lead}>
          <span className={config.leadShort ? s.leadFull : undefined}>{config.lead}</span>
          {config.leadShort && <span className={s.leadShort}>{config.leadShort}</span>}
        </p>
      </div>

      <ul className={s.grid}>
        {config.items.map((offer, i) => (
          <li key={offer.id} className={s.card}>
            <div className={s.media} style={{ '--pos': offer.imagePosition }}>
              <Picture
                {...IMG[offer.image]}
                className={s.photo}
                sizes="(max-width: 760px) 100vw, 620px"
                alt={offer.imageAlt}
              />
              <span className={s.index} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              {/* Name and price sit over the bottom of the photo, so the
                  photo can be large without making the card taller. */}
              <div className={s.caption}>
                <h3 className={s.name}>{offer.name}</h3>
                <p className={s.price}>
                  <span className={s.currency}>{offer.currency}</span>
                  <span className={s.amount}>{offer.price}</span>
                  <span className={s.vat}>{offer.priceNote}</span>
                </p>
              </div>
            </div>

            <div className={s.body}>

              <div className={s.block}>
                <p className={s.label}>{config.includedLabel}</p>
                <ul className={s.list}>
                  {offer.included.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>

              {/* Free extras box, with the CTA in its bottom-right corner. */}
              <div className={`${s.block} ${s.bonus}`}>
                <p className={s.label}>{config.bonusLabel}</p>
                <ul className={s.bonusList}>
                  {offer.bonuses.map((item) => (
                    <li key={item}>
                      <span className={s.free}>{config.freeTag}</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  className={`${ctaClass} ${s.cta}`}
                  onClick={() => onSelect(offer)}
                  aria-label={`${config.cta}: ${offer.name}, ${offer.currency} ${offer.price} ${offer.priceNote}`}
                >
                  {config.cta}
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
