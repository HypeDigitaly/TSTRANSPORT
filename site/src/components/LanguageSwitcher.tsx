import * as React from 'react';
import { LanguageSwitcherPill } from '@/components/ui/language-switcher-pill';

type Code = 'cs' | 'de' | 'en';

interface Props {
  current: Code;
  /** Ekvivalentní URL stránky v každém jazyce (z i18n/routes.ts). */
  hrefs: Record<Code, string>;
  ariaLabel: string;
}

const LOCALES = [
  { code: 'cs', label: 'CZ' },
  { code: 'de', label: 'DE' },
  { code: 'en', label: 'EN' },
];

/**
 * Wrapper 21st.dev LanguageSwitcherPill sladěný s designem (plán kap. 6):
 * dráha rgba(255,255,255,.12) + 1px rgba(255,255,255,.3), bílý indikátor,
 * aktivní text #0a0a0a, popisky 11px/600/uppercase/.15em, výška 44 px.
 */
export default function LanguageSwitcher({ current, hrefs, ariaLabel }: Props) {
  const [locale, setLocale] = React.useState<string>(current);

  const onLocaleChange = (code: string) => {
    if (code === current) return;
    setLocale(code);
    const target = hrefs[code as Code] + window.location.hash;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.setTimeout(() => window.location.assign(target), reduce ? 0 : 200);
  };

  return (
    <LanguageSwitcherPill
      locales={LOCALES}
      locale={locale}
      onLocaleChange={onLocaleChange}
      size="lg"
      aria-label={ariaLabel}
      classNames={{
        root: 'gap-0.5 border border-white/30 bg-white/12 p-[3px] [font-family:inherit]',
        item: 'h-9 px-3.5 text-[14px] font-bold uppercase tracking-[.06em] text-white hover:bg-white/10 hover:text-white focus-visible:ring-white focus-visible:ring-offset-0',
        activeItem: 'text-[#0a0a0a] hover:bg-transparent hover:text-[#0a0a0a]',
        indicator: 'bg-white shadow-none ring-0',
      }}
    />
  );
}
