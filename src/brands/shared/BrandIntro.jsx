import k from './blocks.module.css';

// Short brand introduction straight after the hero: one centred statement
// and a softer line under it. Copy: content.js `brandIntro`.
export default function BrandIntro({ copy }) {
  return (
    <section className={k.brandIntro} aria-label={copy.label}>
      <p className={k.brandIntroStatement}>{copy.statement}</p>
      <p className={k.brandIntroText}>{copy.text}</p>
    </section>
  );
}
