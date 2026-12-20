/** Mapa ekvivalentních URL mezi jazyky (pro přepínač, hreflang a sitemap). */
export const LOCALES = ['cs', 'de', 'en'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'cs';
/** hreflang x-default → anglická verze (hlavní trh je DE, ne CZ). */
export const X_DEFAULT_LOCALE: Locale = 'en';

export type RouteKey = 'home' | 'services' | 'sitemap' | 'notFound';

export const ROUTES: Record<RouteKey, Record<Locale, string>> = {
  home: { cs: '/', de: '/de/', en: '/en/' },
  services: { cs: '/sluzby/', de: '/de/leistungen/', en: '/en/services/' },
  /** Mapa stránek pro lidi (HTML). Pro vyhledávače je /sitemap.xml. */
  sitemap: { cs: '/mapa-stranek/', de: '/de/seitenuebersicht/', en: '/en/sitemap/' },
  notFound: { cs: '/404/', de: '/de/404/', en: '/en/404/' },
};

/** Stránky, které patří do sitemap a mají hreflang. */
export const INDEXABLE: RouteKey[] = ['home', 'services', 'sitemap'];
