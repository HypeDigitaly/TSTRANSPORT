import type { APIRoute } from 'astro';
import { company } from '@/data/site';
import { LOCALES, path, t } from '@/i18n/utils';

/**
 * /llms.txt – stručný popis firmy a odkazy pro AI vyhledávače a asistenty
 * (ChatGPT, Perplexity, Gemini, Claude…). Generuje se z i18n, takže je vždy aktuální.
 */
export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL(company.url);
  const abs = (p: string) => new URL(p, base).href;
  const cs = t('cs');
  const a = company.address;
  const lines = [
    `# ${company.brand} (${company.name})`,
    '',
    `> ${t('en').schema.description}`,
    '',
    `- Company: ${company.name}, ID (IČO) ${company.ico}, VAT ${company.dic}, founded ${company.foundingYear}`,
    `- Address: ${a.street}, ${a.postalCode} ${a.city}, Czech Republic`,
    `- Phone (24/7): ${company.phoneIntl}`,
    `- E-mail: ${company.email}`,
    '- Languages: Czech, German, English',
    '- Area served: Czech Republic, Germany, European Union',
    '',
    '## Services',
    '',
    ...[...t('en').core.panes, ...t('en').core.extras].map((s) => `- [${s.title}](${abs(path('services', 'en', s.id))}): ${s.text}`),
    '',
    '## Pages',
    '',
    ...LOCALES.flatMap((l) => {
      const d = t(l);
      return [
        `- [${d.meta.home.title}](${abs(path('home', l))}): ${d.meta.home.description}`,
        `- [${d.meta.services.title}](${abs(path('services', l))}): ${d.meta.services.description}`,
      ];
    }),
    '',
    '## FAQ (cs)',
    '',
    ...cs.faq.items.map((f) => `- ${f.q} ${f.a}`),
    '',
    `Sitemap: ${abs('/sitemap.xml')}`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
