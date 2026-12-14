import { useId, useState } from 'react';
import { track } from '../../shared/tracking.js';
import k from './blocks.module.css';

// Questions: an accordion, one answer open at a time.
export default function Faq({ copy }) {
  const [open, setOpen] = useState(null);
  const base = useId();

  return (
    <section id="questions" className={k.faq} aria-labelledby="faq-title">
      <h2 id="faq-title" className={k.blockTitle}>{copy.title}</h2>
      <ul className={k.faqList}>
        {copy.items.map((item, i) => {
          const isOpen = open === i;
          const btn = `${base}-q${i}`;
          const panel = `${base}-a${i}`;
          return (
            <li key={item.q} className={k.faqItem} data-open={isOpen || undefined}>
              <h3 className={k.faqQ}>
                <button
                  type="button"
                  id={btn}
                  className={k.faqBtn}
                  aria-expanded={isOpen}
                  aria-controls={panel}
                  onClick={() => {
                    setOpen(isOpen ? null : i);
                    if (!isOpen) track('faq_open', { question: item.q });
                  }}
                >
                  <span>{item.q}</span>
                  <span className={k.faqIcon} aria-hidden="true" />
                </button>
              </h3>
              <div id={panel} role="region" aria-labelledby={btn} className={k.faqPanel} hidden={!isOpen}>
                <p className={k.faqA}>{item.a}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
