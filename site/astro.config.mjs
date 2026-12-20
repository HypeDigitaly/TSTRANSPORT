// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import netlify from '@astrojs/netlify';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://www.tstransport.cz',
  trailingSlash: 'always',
  output: 'static',
  adapter: netlify({ imageCDN: false }),
  integrations: [react()],
  i18n: {
    defaultLocale: 'cs',
    locales: ['cs', 'de', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  build: { format: 'directory' },
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()],
  },
});
