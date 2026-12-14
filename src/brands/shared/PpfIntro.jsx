import k from './blocks.module.css';

// "PPF for Cars in Dubai": a short editorial introduction between the hero
// and the package builder. What PPF is and why it's worth it are in
// PpfEducation, below the builder. Copy: content.js `ppfIntro`.
export default function PpfIntro({ copy }) {
  return (
    <section id="ppf-dubai" className={k.intro} aria-labelledby="ppf-dubai-title">
      <div className={k.introHead}>
        <h2 id="ppf-dubai-title" className={k.blockTitle}>{copy.title}</h2>
        <div className={k.introCopy}>
          <p className={k.introLead}>{copy.lead}</p>
          <p>{copy.body}</p>
        </div>
      </div>
    </section>
  );
}
