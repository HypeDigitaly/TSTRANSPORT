// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import netlify from '@astrojs/netlify';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://tstransport.cz',
  trailingSlash: 'always',
  output: 'static',
  adapter: netlify({ imageCDN: false }),
  integrations: [react()],
  i18n: {
    defaultLocale: 'cs',
    locales: ['cs', 'de', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  compressHTML: true,
  /* CSS přímo v HTML: odpadá blokující požadavek na .css (rychlejší FCP/LCP, hlavně na mobilu). */
  build: { format: 'directory', inlineStylesheets: 'always' },
  vite: {
    plugins: [tailwindcss()],
  },
});
