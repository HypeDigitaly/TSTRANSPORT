import { path, t, type Locale } from '@/i18n/utils';

export type PageKey = 'home' | 'services' | 'sitemap' | 'notFound';

export interface NavLink { label: string; href: string; current?: boolean }

/** Odkazy hlavičky, sticky lišty, menu a patičky podle stránky (design: Main ↔ Sluzby). */
export function navLinks(locale: Locale, page: PageKey) {
  const d = t(locale);
  const home = path('home', locale);
  const svc = path('services', locale);
  const onHome = page === 'home';
  const onSvc = page === 'services';
  // Sekce #postup a #faq existují na Úvodu i na Službách; 404 odkazuje na Úvod.
  const base = page === 'notFound' || page === 'sitemap' ? home : '';
  return {
    home,
    services: svc,
    logoHref: onHome ? '#top' : home,
    logoAria: onHome ? d.header.logoAriaHome : d.header.logoAriaOther,
    main: [
      // Na Úvodu „Služby“ plynule sjede na sekci služeb (#sluzby) – bez načtení jiné stránky.
      { label: d.nav.services, href: onSvc ? '#top' : onHome ? '#sluzby' : svc, current: onSvc },
      { label: d.nav.howWeWork, href: `${base}#postup` },
      { label: d.nav.faq, href: `${base}#faq` },
      { label: d.nav.contact, href: '#kontakt' },
    ] as NavLink[],
    footer: [
      { label: d.nav.home, href: onHome ? '#top' : home },
      { label: d.nav.services, href: onSvc ? '#top' : svc },
      { label: d.nav.howWeWork, href: `${base}#postup` },
      { label: d.nav.faq, href: `${base}#faq` },
    ] as NavLink[],
    contactHref: '#kontakt',
  };
}

/** URL pro přepínač jazyků: ekvivalentní stránka v každém jazyce (404 → úvod). */
export function switcherHrefs(page: PageKey): Record<Locale, string> {
  const key = page === 'notFound' ? 'home' : page;
  return { cs: path(key, 'cs'), de: path(key, 'de'), en: path(key, 'en') };
}
