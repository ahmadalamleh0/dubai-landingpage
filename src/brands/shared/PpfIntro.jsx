import { track } from '../../shared/tracking.js';
import { scrollToId } from './brandKit.jsx';
import k from './blocks.module.css';

// "PPF for Cars in Dubai": an editorial introduction between the hero and
// the package builder (H2, H3 subsections). Copy: content.js `ppfIntro`.
// buildId: the builder section's id on this page.
const ICONS = {
  shield: <path d="M12 3l7 3v5c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V6l7-3z" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" />
    </>
  ),
  drop: <path d="M12 3.5c3.3 4 6 7.2 6 10.3a6 6 0 0 1-12 0c0-3.1 2.7-6.3 6-10.3z" />,
};

export default function PpfIntro({ copy, buildId }) {
  const toBuild = (e) => {
    e.preventDefault();
    track('cta_click', { location: 'ppf_intro' });
    scrollToId(buildId);
  };

  return (
    <section id="ppf-dubai" className={k.intro} aria-labelledby="ppf-dubai-title">
      <div className={k.introHead}>
        <h2 id="ppf-dubai-title" className={k.blockTitle}>{copy.title}</h2>
        <div className={k.introCopy}>
          <p className={k.introLead}>{copy.lead}</p>
          <p>{copy.body}</p>
        </div>
      </div>

      <div className={k.introCols}>
        <div className={k.introCol}>
          <h3 className={k.introH3}>{copy.what.title}</h3>
          {copy.what.paras.map((t) => <p key={t}>{t}</p>)}
        </div>
        <div className={k.introCol}>
          <h3 className={k.introH3}>{copy.why.title}</h3>
          <ul className={k.introWhy}>
            {copy.why.items.map((it) => (
              <li key={it.name}>
                <svg className={k.introIcon} viewBox="0 0 24 24" aria-hidden="true">{ICONS[it.icon]}</svg>
                <span><strong>{it.name}.</strong> {it.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={k.introOffer}>
        <div className={k.introOfferText}>
          <h3 className={k.introH3}>{copy.offer.title}</h3>
          <p>{copy.offer.text}</p>
        </div>
        <ul className={k.introPrices}>
          {copy.offer.items.map((p) => (
            <li key={p.id}><span>{p.name}</span><span className={k.introPrice}>{p.price}</span></li>
          ))}
        </ul>
        <a href={`#${buildId}`} className={k.introCta} onClick={toBuild}>{copy.offer.cta} <span aria-hidden="true">↓</span></a>
      </div>
    </section>
  );
}
