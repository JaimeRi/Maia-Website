// @ts-check
import { defineConfig } from 'astro/config';

// The public URL of the site. Used for canonical / hreflang / Open Graph URLs.
// Set SITE_URL when the domain is known, e.g. SITE_URL=https://www.example.de npm run build
const site = process.env.SITE_URL || 'http://localhost:4321';

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory', inlineStylesheets: 'always' },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'de', 'es'],
    routing: { prefixDefaultLocale: false },
  },
});
