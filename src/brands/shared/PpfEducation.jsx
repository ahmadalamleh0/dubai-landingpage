import Picture, { IMG } from '../../shared/Picture.jsx';
import { whatsappUrl } from '../../shared/enquiry.js';
import { track } from '../../shared/tracking.js';
import { enquiryText } from './BrandEnquiryForm.jsx';
import { WhatsAppIcon } from './brandKit.jsx';
import k from './blocks.module.css';

// "Understanding PPF", straight after the package builder: what the film
// is (copy beside a large photo), why it's worth it (three numbered
// benefits), then a quiet WhatsApp prompt using the page's usual enquiry
// message. Copy: content.js `ppfEducation`.
export default function PpfEducation({ brand, copy }) {
  const photo = IMG[copy.photo.image];
  return (
    <section id="understanding-ppf" className={k.edu} aria-labelledby="edu-title">
      <div className={k.eduIntro}>
        <div className={k.eduText}>
          <p className={k.eduEyebrow}>{copy.eyebrow}</p>
          <h2 id="edu-title" className={k.blockTitle}>{copy.title}</h2>
          {copy.paras.map((t) => <p key={t} className={k.eduPara}>{t}</p>)}
        </div>
        <figure className={k.eduMedia}>
          <Picture {...photo} className={k.eduImg} style={{ objectPosition: copy.photo.pos }} sizes="(min-width: 900px) 45vw, 100vw" alt={copy.photo.alt} />
        </figure>
      </div>

      <div className={k.eduWhy}>
        <div className={k.eduWhyHead}>
          <h3 className={k.eduH3}>{copy.why.title}</h3>
          <p className={k.eduPara}>{copy.why.text}</p>
        </div>
        <ol className={k.eduList}>
          {copy.why.items.map((it, i) => (
            <li key={it.name} className={k.eduItem}>
              <span className={k.eduNum} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <h4 className={k.eduItemTitle}>{it.name}</h4>
              <p>{it.text}</p>
            </li>
          ))}
        </ol>
      </div>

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
    </section>
  );
}
