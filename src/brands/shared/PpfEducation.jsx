import Picture, { IMG } from '../../shared/Picture.jsx';
import { whatsappUrl } from '../../shared/enquiry.js';
import { track } from '../../shared/tracking.js';
import { enquiryText } from './BrandEnquiryForm.jsx';
import ExposureGuard from '../../pages/quote/ExposureGuard.jsx';
import { WhatsAppIcon } from './brandKit.jsx';
import k from './blocks.module.css';

// "Understanding PPF", straight after the package builder: what the film
// is (copy beside a large photo), what it protects against (the /quote/
// threat grid, recoloured for the brand via .eduExposure), then a quiet
// WhatsApp prompt using the page's usual enquiry message. Copy: content.js
// `ppfEducation`.
// `showIntro={false}` drops the "What is PPF?" copy + photo (Brand Two).
// `showCta={false}` leaves the WhatsApp prompt out so the page can place it
// elsewhere with <EduCta /> (Brand Two: after the packages, 2026-12-15).
export default function PpfEducation({ brand, copy, showIntro = true, showCta = true }) {
  const photo = IMG[copy.photo.image];
  return (
    <section
      id="understanding-ppf"
      className={k.edu}
      {...(showIntro ? { 'aria-labelledby': 'edu-title' } : { 'aria-label': copy.eyebrow })}
    >
      {showIntro && <div className={k.eduIntro}>
        <div className={k.eduText}>
          <p className={k.eduEyebrow}>{copy.eyebrow}</p>
          <h2 id="edu-title" className={k.blockTitle}>{copy.title}</h2>
          {copy.paras.map((t) => <p key={t} className={k.eduPara}>{t}</p>)}
        </div>
        <figure className={k.eduMedia}>
          <Picture {...photo} className={k.eduImg} style={{ objectPosition: copy.photo.pos }} sizes="(min-width: 900px) 45vw, 100vw" alt={copy.photo.alt} />
        </figure>
      </div>}

      <div className={k.eduExposure}>
        <ExposureGuard config={copy.exposure} />
      </div>

      {showCta && <CtaBlock brand={brand} copy={copy} />}
    </section>
  );
}

function CtaBlock({ brand, copy }) {
  return (
    <div className={k.eduCta}>
      <div>
        <h3 className={k.eduH3}>{copy.cta.title}</h3>
        <p className={k.eduPara}>{copy.cta.text}</p>
      </div>
      <a
        className={k.eduBtn}
        href={whatsappUrl(brand.whatsapp, enquiryText(brand, null))}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track('whatsapp_click', { location: 'ppf_education' })}
      >
        <WhatsAppIcon size={18} /> {copy.cta.button}
      </a>
    </div>
  );
}

// The WhatsApp prompt on its own, in the page's content width.
export function EduCta({ brand, copy }) {
  return (
    <div className={k.eduCtaWrap}>
      <CtaBlock brand={brand} copy={copy} />
    </div>
  );
}
