import cs, { type Dict } from './cs';
import de from './de';
import en from './en';
import { LOCALES, ROUTES, X_DEFAULT_LOCALE, type Locale, type RouteKey } from './routes';

const DICTS: Record<Locale, Dict> = { cs, de, en };

export function t(locale: Locale): Dict {
  return DICTS[locale];
}

export function getLocale(value: string | undefined): Locale {
  return (LOCALES as readonly string[]).includes(value ?? '') ? (value as Locale) : 'cs';
}

export function path(route: RouteKey, locale: Locale, hash?: string): string {
  return ROUTES[route][locale] + (hash ? `#${hash}` : '');
}

/** Absolutní alternates pro hreflang (vč. x-default). */
export function getAlternates(route: RouteKey, site: URL | string) {
  const base = typeof site === 'string' ? site : site.href;
  const list = LOCALES.map((l) => ({ hreflang: l as string, href: new URL(ROUTES[route][l], base).href }));
  list.push({ hreflang: 'x-default', href: new URL(ROUTES[route][X_DEFAULT_LOCALE], base).href });
  return list;
}

/** Nahradí {klíč} v textu. */
export function fill(text: string, vars: Record<string, string>): string {
  return text.replace(/\{(\w+)\}/g, (_, k: string) => vars[k] ?? `{${k}}`);
}

export { LOCALES, ROUTES, type Locale, type RouteKey };
