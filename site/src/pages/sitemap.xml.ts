import type { APIRoute } from 'astro';
import { INDEXABLE, LOCALES, ROUTES } from '@/i18n/routes';
import { getAlternates } from '@/i18n/utils';

/** Vlastní sitemap s xhtml:link alternates (různé slugy podle jazyka). */
export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://www.tstransport.cz');
  const lastmod = new Date().toISOString().split('T')[0];
  const urls = INDEXABLE.flatMap((route) =>
    LOCALES.map((locale) => {
      const alts = getAlternates(route, base)
        .map((a) => `    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}"/>`)
        .join('\n');
      return `  <url>\n    <loc>${new URL(ROUTES[route][locale], base).href}</loc>\n    <lastmod>${lastmod}</lastmod>\n${alts}\n  </url>`;
    }),
  );
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
