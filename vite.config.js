import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

// Multi-page build: each landing page is its own HTML entry and bundle, so
// each can later be deployed to its own domain with its own ad tags.
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        hub: resolve(import.meta.dirname, 'index.html'),
        value: resolve(import.meta.dirname, 'value/index.html'),
        quote: resolve(import.meta.dirname, 'quote/index.html'),
        campaign: resolve(import.meta.dirname, 'campaign/index.html'),
        // Two independent brands (src/brands/), each its own entry so each
        // can move to its own domain later.
        'brand-one': resolve(import.meta.dirname, 'brand-one/index.html'),
        'brand-two': resolve(import.meta.dirname, 'brand-two/index.html'),
      },
    },
  },
});
