import k from './blocks.module.css';

// "PPF for Cars in Dubai": a short, centred editorial introduction between
// the hero and the package builder: eyebrow, heading, one main statement,
// a short rule, then the supporting copy in a softer colour. What PPF is
// and why it's worth it are in PpfEducation. Copy: content.js `ppfIntro`.
export default function PpfIntro({ copy }) {
  return (
    <section id="ppf-dubai" className={k.intro} aria-labelledby="ppf-dubai-title">
      <p className={k.introEyebrow}>{copy.eyebrow}</p>
      <h2 id="ppf-dubai-title" className={k.introTitle}>{copy.title}</h2>
      <p className={k.introLead}>{copy.lead}</p>
      <span className={k.introRule} aria-hidden="true" />
      <div className={k.introBody}>
        {copy.body.map((p) => <p key={p}>{p}</p>)}
      </div>
    </section>
  );
}
