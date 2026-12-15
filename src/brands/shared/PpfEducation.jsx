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
// `showIntro={false}` drops the "What is PPF?" copy + photo, and
// `showCta={false}` the "Ready to protect your vehicle?" prompt (Brand Two).
// `copy.figure` swaps the intro for one full-width explainer graphic (Brand
// One, client, 2026-12-15); the heading stays for screen readers and search,
// and phones also get the callouts as text (they're too small in the image).
// `showExposure={false}` + `id` let a page split the section in two (Brand One
// puts its photos between the explainer and the threat grid, 2026-12-15).
export default function PpfEducation({ brand, copy, showIntro = true, showExposure = true, showCta = true, id = 'understanding-ppf' }) {
  const photo = IMG[copy.photo.image];
  return (
    <section
      id={id}
      className={k.edu}
      {...(showIntro ? { 'aria-labelledby': 'edu-title' } : { 'aria-label': copy.eyebrow })}
    >
      {showIntro && copy.figure && <figure className={k.eduFigure}>
        <h2 id="edu-title" className="sr-only">{copy.title}</h2>
        <Picture {...IMG[copy.figure.image]} className={k.eduFigureImg} sizes="(min-width: 1240px) 1240px, 100vw" alt={copy.figure.alt} />
        {copy.figure.notes && (
          <ul className={k.eduNotes}>
            {copy.figure.notes.map((n, i) => (
              <li key={n.title} className={k.eduNote}>
                <span className={k.eduNoteNum} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <span><strong className={k.eduNoteTitle}>{n.title}</strong> <span className={k.eduNoteText}>{n.text}</span></span>
              </li>
            ))}
          </ul>
        )}
      </figure>}

      {showIntro && !copy.figure && <div className={k.eduIntro}>
        <div className={k.eduText}>
          <p className={k.eduEyebrow}>{copy.eyebrow}</p>
          <h2 id="edu-title" className={k.blockTitle}>{copy.title}</h2>
          {copy.paras.map((t) => <p key={t} className={k.eduPara}>{t}</p>)}
        </div>
        <figure className={k.eduMedia}>
          <Picture {...photo} className={k.eduImg} style={{ objectPosition: copy.photo.pos }} sizes="(min-width: 900px) 45vw, 100vw" alt={copy.photo.alt} />
        </figure>
      </div>}

      {showExposure && <div className={k.eduExposure}>
        <ExposureGuard config={copy.exposure} />
      </div>}

      {showCta && <div className={k.eduCta}>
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
      </div>}
    </section>
  );
}
