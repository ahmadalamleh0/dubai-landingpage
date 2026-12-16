import d from './DetailCraft.module.css';

// "The difference is in the details": PPF craftsmanship straight after the
// hero (client brief, 2026-12-15): the statement centred with the copy
// under it, styled like the page's other section headings; text only
// (client, 2026-12-15). Copy: config.js detailCraft.
export default function DetailCraft({ copy }) {
  const [lead, accent] = copy.title;
  return (
    <section className={d.craft} aria-labelledby="craft-title">
      <div className={d.inner}>
        <header>
          <h2 id="craft-title" className={d.title}>{lead} {accent}</h2>
        </header>
        <div>
          {copy.paragraphs.map((t) => <p key={t} className={d.text}>{t}</p>)}
        </div>
      </div>
    </section>
  );
}
