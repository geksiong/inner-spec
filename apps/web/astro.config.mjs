import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';
import { offline } from './src/integrations/offline.js';

/* BASE_PATH is the folder the site lives in: "/inner-spec" on GitHub Pages, "/" on its own domain or inside a mobile app.
   SITE_URL is only used for the canonical link. */
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  integrations: [preact(), offline()],
  markdown: { syntaxHighlight: false, smartypants: false },
  compressHTML: true, // the default drops the space between a sentence and a link on the next line
  build: { inlineStylesheets: 'never' },
  devToolbar: { enabled: false },
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "object-src 'none'",
        "base-uri 'none'",
        "form-action 'none'",
      ],
    },
  },
});
