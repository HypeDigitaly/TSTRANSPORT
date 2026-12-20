/**
 * Plynulý scroll (Lenis) + postupné zobrazování prvků při scrollu.
 *
 * Skrytý stav řeší CSS přes `html.rv` (nastaví inline skript v <head> ještě před vykreslením),
 * takže nic neprobliká. Bez JS, s `prefers-reduced-motion` nebo při chybě je vše hned vidět.
 */
import Lenis from 'lenis';

const root = document.documentElement;
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
/**
 * Dotyková zařízení (telefon, tablet): Lenis vůbec nespouštět. Dotykový scroll je nativní (Lenis ho
 * stejně nevyhlazuje), ale jeho smyčka by si každý snímek vyžádala práci hlavního vlákna – a ta by
 * soupeřila s plynulým GPU scrollem na 60/120 Hz. Plynulé posuny na kotvy obstará prohlížeč sám.
 */
const touch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;

/* ---------- 1) Plynulý scroll ---------- */
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
/** Sdílená instance – parallax.ts se napojuje na její snímky. */
export let lenis: Lenis | null = null;

/**
 * Plynulý posun na místo stránky – jeden pohyb pro celý web (menu, seznam služeb…).
 * Délka podle vzdálenosti (krátký skok ~1,6 s, přes celou stránku max. ~3 s)
 * a easing „pomalý rozjezd i dojezd“ – výchozí expo-out urazí většinu dráhy hned a působí jako přebliknutí.
 * Bez Lenisu (prefers-reduced-motion) skočí rovnou.
 */
export const smoothScrollTo = (target: number | HTMLElement) => {
  const y = typeof target === 'number' ? target : target.getBoundingClientRect().top + window.scrollY;
  if (!lenis) {
    const behavior: ScrollBehavior = reduce ? 'instant' : 'smooth';
    // prvek: scrollIntoView respektuje scroll-margin-top (cíl dojede pod lištu nahoře)
    if (typeof target === 'number') window.scrollTo({ top: y, behavior });
    else target.scrollIntoView({ behavior, block: 'start' });
    return;
  }
  const dist = Math.abs(y - window.scrollY);
  const duration = Math.min(3, 1.6 + (dist / window.innerHeight) * 0.18);
  lenis.start(); // menu se zavírá ve stejném kliknutí – Lenis musí běžet
  lenis.resize(); // čerstvá výška stránky, jinak může cíl oříznout
  lenis.scrollTo(target, { duration, easing: easeInOutCubic, force: true });
};
if (!reduce && !touch) {
  lenis = new Lenis({
    autoRaf: true,
    lerp: 0.1,
    wheelMultiplier: 1,
    allowNestedScroll: true,
    stopInertiaOnNavigate: true,
  });

  // Mobilní menu (html.menu-open = zámek scrollu): Lenis zastavit / pustit hned při změně třídy.
  const syncMenu = () => (root.classList.contains('menu-open') ? lenis!.stop() : lenis!.start());
  new MutationObserver(syncMenu).observe(root, { attributes: true, attributeFilter: ['class'] });

  // Odkazy na kotvu na stejné stránce: plynule + zapsat #hash do URL (přepínač jazyků ho přebírá).
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as Element | null)?.closest?.('a[href*="#"]') as HTMLAnchorElement | null;
    if (!a || a.target === '_blank') return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
    const id = decodeURIComponent(url.hash.slice(1));
    const el = id === 'top' ? document.body : document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    if (url.hash !== location.hash) history.pushState(null, '', url.hash);
    smoothScrollTo(id === 'top' ? 0 : el);
  });
}
// Dotyk: kotvy obstará prohlížeč (html { scroll-behavior: smooth } + scroll-margin-top), nic dalšího netřeba.

/* ---------- 0) Fotky: dekódovat předem ----------
 * Velké fotky (až 2560 px) se jinak dekódují a nahrávají do GPU až ve chvíli, kdy vjedou na obrazovku,
 * a to při pomalém scrollu způsobí krátké „seknutí“. Tady se načtou a připraví ~1,5 obrazovky dopředu.
 */
if ('IntersectionObserver' in window) {
  const pre = new IntersectionObserver(
    (entries) => {
      for (const en of entries) {
        if (!en.isIntersecting) continue;
        const img = en.target as HTMLImageElement;
        pre.unobserve(img);
        img.loading = 'eager';
        img.decode().catch(() => {});
      }
    },
    { rootMargin: '0px 0px 150% 0px' },
  );
  // Až po `load`: nebrat linku úvodní fotce (LCP) na pomalém připojení.
  const startPre = () =>
    document.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((img) => pre.observe(img));
  if (document.readyState === 'complete') startPre();
  else window.addEventListener('load', startPre, { once: true });
}

/* ---------- 2) Postupné zobrazování ---------- */
if (root.classList.contains('rv')) {
  (window as Window & { __rv?: boolean }).__rv = true;

  const STAGGER = 110; // ms mezi prvky, které se objeví současně
  const MAX_STEPS = 6;
  const items = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal], [data-reveal-children] > *'));

  const done = (el: HTMLElement) => {
    // Po animaci odebrat přechod, aby nepřebíjel hover efekty.
    el.classList.add('rv-done');
  };

  // Délka přechodu podle global.css (bg 1,4 s, ostatní 1,1 s). Napevno – getComputedStyle by při každém
  // odhalení vynutil přepočet stylů celé stránky uprostřed scrollu.
  const show = (el: HTMLElement, delay: number) => {
    el.style.setProperty('--rv-delay', `${delay}ms`);
    el.classList.add('is-in');
    const ms = (el.dataset.reveal === 'bg' ? 1400 : 1100) + delay + 80;
    window.setTimeout(() => done(el), ms);
  };

  const pending = new Set(items);
  const instant = (el: HTMLElement) => {
    pending.delete(el);
    io.unobserve(el);
    el.classList.add('is-in', 'rv-done');
  };
  const reveal = (els: HTMLElement[]) => {
    els
      .sort((a, b) => {
        const ra = a.getBoundingClientRect();
        const rb = b.getBoundingClientRect();
        return Math.round(ra.top - rb.top) || ra.left - rb.left;
      })
      .forEach((el, i) => {
        pending.delete(el);
        io.unobserve(el);
        show(el, Math.min(i, MAX_STEPS) * STAGGER);
      });
  };

  const io = new IntersectionObserver(
    (entries) => {
      const entering: HTMLElement[] = [];
      for (const en of entries) {
        const el = en.target as HTMLElement;
        if (en.isIntersecting) entering.push(el);
        else if (en.boundingClientRect.bottom <= 0) instant(el); // už je nad viewportem
      }
      reveal(entering);
    },
    { rootMargin: `0px 0px ${window.innerHeight < 700 ? -6 : -10}% 0px`, threshold: 0 },
  );
  // Co je vidět hned po načtení (celý první viewport, i jeho spodní okraj), ukázat postupně hned.
  const vh0 = window.innerHeight;
  reveal(items.filter((el) => { const r = el.getBoundingClientRect(); return r.top < vh0 && r.bottom > 0; }));
  pending.forEach((el) => io.observe(el));

  // Skoky bez průchodu viewportem (načtení s #hash, End, tažení scrollbaru) a konec stránky,
  // kde spodních 10 % viewportu už nikdy „nevjede“ do sledované oblasti.
  // Kontroluje se až po dojetí scrollu (ne v každém snímku): čtení poloh všech čekajících prvků
  // by při scrollu na mobilu bralo čas, který patří plynulému pohybu.
  let timer = 0;
  const sweep = () => {
    if (!pending.size) return;
    const vh = window.innerHeight;
    const atEnd = window.scrollY + vh >= root.scrollHeight - 4;
    const late: HTMLElement[] = [];
    for (const el of pending) {
      const r = el.getBoundingClientRect();
      if (r.bottom <= 0) instant(el);
      else if (atEnd && r.top < vh) late.push(el);
    }
    reveal(late);
  };
  const onScroll = () => {
    clearTimeout(timer);
    timer = window.setTimeout(() => requestAnimationFrame(sweep), 120);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('hashchange', onScroll);
  window.addEventListener('load', () => requestAnimationFrame(sweep), { once: true });

  // Tisk / přechod přes Ctrl+F apod.: když by něco zůstalo skryté, ukázat.
  window.addEventListener('beforeprint', () => items.forEach((el) => el.classList.add('is-in', 'rv-done')));
}
