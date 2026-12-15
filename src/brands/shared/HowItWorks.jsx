import Picture, { IMG } from '../../shared/Picture.jsx';
import k from './blocks.module.css';

// "How it works": numbered photo cards. A step can end with a detail line,
// and the last one can carry the warranty seal (copy.warranty).
export function WarrantySeal({ years, label }) {
  return (
    <span className={k.seal} aria-hidden="true">
      <span className={k.sealNum}>{years}</span>
      <span className={k.sealWord}>{label}</span>
    </span>
  );
}

export default function HowItWorks({ copy }) {
  return (
    <section id="how" className={k.how} aria-labelledby="how-title">
      <h2 id="how-title" className={k.blockTitle}>{copy.title}</h2>
      <ol className={k.howList}>
        {copy.items.map((st, i) => (
          <li key={st.title} className={k.howItem}>
            <div className={k.howMedia}>
              <Picture {...IMG[st.image]} className={k.howImg} style={{ objectPosition: st.pos }} sizes="(min-width: 1000px) 24vw, (min-width: 640px) 46vw, 92vw" alt={st.alt} />
              {st.mark && (
                <svg className={k.howMark} viewBox={st.mark.viewBox} preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
                  <path d={st.mark.d} pathLength="1" />
                </svg>
              )}
              <span className={k.howNum} aria-hidden="true">{i + 1}</span>
            </div>
            <h3 className={k.howTitle}><span className="sr-only">Step {i + 1}: </span>{st.title}</h3>
            <p className={k.howText}>{st.text}</p>
            {(st.detail || st.warranty) && (
              <p className={k.howDetail}>
                {st.warranty && <WarrantySeal years={copy.warranty.years} label={copy.warranty.sealLabel} />}
                <span>{st.warranty ? copy.warranty.text : st.detail}</span>
              </p>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
