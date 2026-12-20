import { execSync } from 'node:child_process';
import type { APIRoute } from 'astro';
import { company } from '@/data/site';
import { INDEXABLE, LOCALES, ROUTES } from '@/i18n/routes';
import { getAlternates } from '@/i18n/utils';

/**
 * Datum poslední změny webu = datum posledního commitu (ne datum buildu, jinak by se měnilo
 * při každém nasazení a Google by lastmod přestal věřit). Bez gitu → dnešek.
 */
function lastModified(): string {
  try {
    const d = execSync('git log -1 --format=%cs', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(d)) return d;
  } catch {
    /* bez gitu */
  }
  return new Date().toISOString().split('T')[0];
}

/**
 * Sitemap pro vyhledávače (Google, Seznam, Bing): všechny jazykové verze provázané přes xhtml:link.
 * Vlastní endpoint, protože @astrojs/sitemap neumí provázat různé slugy (/sluzby/ ↔ /de/leistungen/).
 * Čitelná mapa stránek pro lidi je HTML stránka /mapa-stranek/ (Chrome ruší podporu XSLT stylů pro XML).
 */
export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL(company.url);
  const lastmod = lastModified();
  const priority: Record<string, string> = { home: '1.0', services: '0.9', sitemap: '0.3' };
  const urls = INDEXABLE.flatMap((route) =>
    LOCALES.map((locale) => {
      const alts = getAlternates(route, base)
        .map((a) => `    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}"/>`)
        .join('\n');
      return [
        '  <url>',
        `    <loc>${new URL(ROUTES[route][locale], base).href}</loc>`,
        `    <lastmod>${lastmod}</lastmod>`,
        `    <priority>${priority[route] ?? '0.5'}</priority>`,
        alts,
        '  </url>',
      ].join('\n');
    }),
  );
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
