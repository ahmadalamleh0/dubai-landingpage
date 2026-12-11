import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import BrandOnePage from './BrandOnePage.jsx';

// Build-time render (scripts/prerender-brands.mjs). Same tree as mount(),
// so the browser hydrates it.
export function render() {
  return renderToString(
    <StrictMode>
      <BrandOnePage />
    </StrictMode>,
  );
}
