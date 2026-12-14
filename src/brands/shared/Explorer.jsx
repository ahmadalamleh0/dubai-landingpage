import CoverageExplorer from '../../pages/quote/CoverageExplorer.jsx';
import { EXPLORER } from '../../shared/explorerCopy.js';
import { scrollToId } from './brandKit.jsx';
import { track } from '../../shared/tracking.js';
import k from './blocks.module.css';

// The PPF Coverage Explorer from /quote/ (same photos, zones and text), on
// the dark band it was built for. Its CTA scrolls to the page's builder or
// enquiry form (#enquire).
export default function Explorer() {
  return (
    <div id="explorer" className={k.explorerBand}>
      <CoverageExplorer
        section={EXPLORER}
        onQuote={(zone) => { track('cta_click', { location: 'coverage_explorer', zone }); scrollToId('enquire'); }}
      />
    </div>
  );
}
