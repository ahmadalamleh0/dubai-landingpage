import AreasServed from '../../pages/quote/AreasServed.jsx';
import VisitUs from '../../pages/quote/VisitUs.jsx';
import k from './blocks.module.css';

// Areas served + Visit Us, the same sections as /quote/ (same studio, map
// and area list). They are built for a dark page, so they sit on a dark
// band that supplies the variables they expect.
export default function Location({ copy }) {
  return (
    <div className={k.location}>
      <AreasServed config={copy.areas} />
      <VisitUs config={copy.visit} />
    </div>
  );
}
