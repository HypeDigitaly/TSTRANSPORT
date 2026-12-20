import type { APIRoute } from 'astro';
import { company } from '@/data/site';

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL(company.url);
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', base).href}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
