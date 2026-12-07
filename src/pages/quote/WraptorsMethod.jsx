import s from './WraptorsMethod.module.css';

// The Wraptors Method: six numbered steps in one compact panel
// (3 x 2 on desktop, 2 x 3 on phones). Copy lives in content.js `method`.
export default function WraptorsMethod({ config }) {
  return (
    <section id="method" className={s.section} aria-labelledby="method-title">
      {config.eyebrow && <p className={s.eyebrow}>{config.eyebrow}</p>}
      <h2 id="method-title" className={s.title}>{config.title}</h2>
      <ol className={s.steps}>
        {config.steps.map((step, i) => (
          <li key={step.title} className={s.step}>
            <span className={s.num} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            <h3 className={s.stepTitle}>{step.title}</h3>
            <p className={s.stepText}>{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
