import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import QuotePage from './QuotePage.jsx';

// Build-time render of Page 2 (scripts/prerender.mjs). Same tree as
// mount() in src/shared/mount.jsx, so the browser can hydrate it.
export function render() {
  return renderToString(
    <StrictMode>
      <QuotePage />
    </StrictMode>,
  );
}
