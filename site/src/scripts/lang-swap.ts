/**
 * Přepnutí jazyka BEZ načtení stránky.
 *
 * Všechny jazykové verze jedné stránky mají stejnou HTML strukturu (stejné komponenty, jiné texty).
 * Při přepnutí se stáhne HTML cílové verze a porovná se s HTML aktuální verze (tak, jak přišlo ze serveru):
 * v živé stránce se změní jen to, čím se ty dvě verze liší – texty a atributy (href, alt, aria-label, třídy…).
 * Vše, co mezitím nastavily skripty (odkrytí při scrollu, sticky lišta, otevřené menu, parallax), zůstane.
 * Scroll zůstane na stejném místě, adresa se změní přes history.pushState.
 *
 * Přepínač (React ostrůvek) pošle `ts:switch-locale`; tento modul ho převezme (preventDefault).
 * Když tu nic neběží nebo se výměna nepovede, načte se cílová stránka klasicky (bez #kotvy).
 */
import { lenis } from './motion';
import { LOCALES, ROUTES, type Locale } from '@/i18n/routes';

interface SwitchDetail { code: Locale; href: string }

const docs = new Map<string, Promise<Document>>();
const norm = (p: string) => (p.endsWith('/') ? p : `${p}/`);

function load(path: string): Promise<Document> {
  const key = norm(path);
  let p = docs.get(key);
  if (!p) {
    p = fetch(key, { credentials: 'same-origin' })
      .then((r) => {
        if (!r.ok || r.redirected) throw new Error(`HTTP ${r.status}`);
        return r.text();
      })
      .then((html) => new DOMParser().parseFromString(html, 'text/html'));
    p.catch(() => docs.delete(key));
    docs.set(key, p);
  }
  return p;
}

function find(path: string): { route: string; locale: Locale } | null {
  const p = norm(path);
  for (const [route, urls] of Object.entries(ROUTES)) {
    for (const l of LOCALES) if (urls[l] === p) return { route, locale: l };
  }
  return null;
}
const localeOf = (path: string) => find(path)?.locale ?? null;

/* ---------- 3cestné sloučení: živá stránka ← (stará verze → nová verze) ---------- */

/** Do těchto podstromů se nesahá: skripty, video (zdroje přidává JS), React ostrůvky. */
const SKIP = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE', 'VIDEO', 'ASTRO-ISLAND']);

const sameShape = (a: NodeListOf<ChildNode>, b: NodeListOf<ChildNode>) =>
  a.length === b.length && Array.prototype.every.call(a, (n: Node, i: number) => n.nodeName === b[i].nodeName);

function syncAttrs(live: Element, o: Element, n: Element) {
  const names = new Set([...o.getAttributeNames(), ...n.getAttributeNames()]);
  for (const name of names) {
    const ov = o.getAttribute(name);
    const nv = n.getAttribute(name);
    if (ov === nv) continue;
    if (name === 'class') {
      const ot = new Set((ov ?? '').split(/\s+/).filter(Boolean));
      const nt = new Set((nv ?? '').split(/\s+/).filter(Boolean));
      ot.forEach((c) => !nt.has(c) && live.classList.remove(c));
      nt.forEach((c) => !ot.has(c) && live.classList.add(c));
    } else if (nv === null) live.removeAttribute(name);
    else live.setAttribute(name, nv);
  }
}

/** Nově vložené prvky rovnou ukázat (motion.ts o nich neví a jinak by zůstaly skryté). */
function revealNew(root: Node) {
  if (!(root instanceof Element)) return;
  const els = [root, ...root.querySelectorAll('*')];
  for (const el of els) {
    if (el.matches('[data-reveal], [data-reveal-children] > *')) el.classList.add('is-in', 'rv-done');
    el.removeAttribute('data-in');
  }
}

function merge(live: Node, o: Node, n: Node): void {
  if (live instanceof Element) {
    if (SKIP.has(live.nodeName)) return;
    syncAttrs(live, o as Element, n as Element);
  }
  const lc = live.childNodes;
  const oc = o.childNodes;
  const nc = n.childNodes;
  if (!sameShape(lc, oc)) return; // podstrom mezitím změnil skript – nechat být
  if (!sameShape(oc, nc)) {
    // verze se tu liší strukturou (např. štítek jen v DE/EN): vyměnit obsah tohoto prvku
    const fresh = Array.from(nc, (c) => document.importNode(c, true));
    fresh.forEach(revealNew);
    (live as Element).replaceChildren(...fresh);
    return;
  }
  for (let i = 0; i < lc.length; i++) {
    const l = lc[i];
    if (l.nodeType === Node.TEXT_NODE || l.nodeType === Node.COMMENT_NODE) {
      const od = (oc[i] as CharacterData).data;
      const nd = (nc[i] as CharacterData).data;
      if (od !== nd) (l as CharacterData).data = nd;
    } else if (l.nodeType === Node.ELEMENT_NODE) {
      merge(l, oc[i], nc[i]);
    }
  }
}

/** <head>: titulek, meta popisky, canonical, og:*, strukturovaná data. */
const HEAD_SEL = 'title, meta[name]:not([name="viewport"]), meta[property], link[rel="canonical"], link[rel="alternate"], script[type="application/ld+json"]';
function swapHead(n: Document) {
  document.head.querySelectorAll(HEAD_SEL).forEach((el) => el.remove());
  const frag = document.createDocumentFragment();
  n.head.querySelectorAll(HEAD_SEL).forEach((el) => frag.appendChild(document.importNode(el, true)));
  document.head.appendChild(frag);
  document.title = n.title;
}

/* ---------- Scroll: stejný obsah na stejném místě obrazovky ---------- */

function scrollAnchor(): Element | null {
  const x = window.innerWidth / 2;
  const y = window.innerHeight * 0.35;
  let el = document.elementsFromPoint(x, y).find((e) => !e.closest('.sbar, .mmenu')) ?? null;
  if (!el || el === document.body || el === document.documentElement) return null;
  // Uvnitř sticky prvku (vrstvené karty) se jeho poloha na obrazovce se scrollem nemění → kotvit k rodiči.
  for (let a: Element | null = el; a && a !== document.body; a = a.parentElement) {
    const pos = getComputedStyle(a).position;
    if (pos === 'sticky' || pos === 'fixed') el = a.parentElement;
  }
  return el && el !== document.body ? el : null;
}

function restoreScroll(anchor: Element | null, top0: number) {
  if (!anchor || !anchor.isConnected) return;
  const delta = anchor.getBoundingClientRect().top - top0;
  lenis?.resize();
  if (Math.abs(delta) < 1) return;
  const y = window.scrollY + delta;
  if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
  else window.scrollTo({ top: y, behavior: 'instant' });
}

/* ---------- Přepnutí ---------- */

let currentPath = norm(location.pathname);
let busy: Promise<void> = Promise.resolve();

async function swapTo(path: string, push: boolean): Promise<void> {
  const target = norm(path);
  if (target === currentPath) return;
  const from = find(currentPath);
  const to = find(target);
  // Jen mezi jazykovými verzemi TÉŽE stránky (z 404 na úvod apod. → klasické načtení).
  if (!from || !to || from.route !== to.route) throw new Error('jiná stránka');
  const code = to.locale;
  const [o, n] = await Promise.all([load(currentPath), load(target)]);
  if (!sameShape(o.body.childNodes, n.body.childNodes) || n.documentElement.lang === '') throw new Error('shape');

  const anchor = scrollAnchor();
  const top0 = anchor?.getBoundingClientRect().top ?? 0;

  merge(document.body, o.body, n.body);
  swapHead(n);
  document.documentElement.lang = n.documentElement.lang;
  currentPath = target;
  if (push) history.pushState({ tsLocale: code }, '', target);

  restoreScroll(anchor, top0);
  // přepočet parallaxu / vrstvených karet pro nové délky textů
  window.dispatchEvent(new Event('resize'));
  document.dispatchEvent(new CustomEvent('ts:locale', { detail: { code } }));
}

function run(path: string, push: boolean) {
  busy = busy.then(() =>
    swapTo(path, push).catch((err) => {
      console.warn('[lang-swap] fallback na načtení stránky:', err);
      location.assign(path);
    }),
  );
}

document.addEventListener('ts:switch-locale', (e) => {
  const { href } = (e as CustomEvent<SwitchDetail>).detail;
  e.preventDefault();
  run(href, true);
});

// Zpět / vpřed v prohlížeči mezi jazykovými verzemi – taky bez načtení.
history.replaceState({ ...(history.state ?? {}), tsLocale: localeOf(currentPath) }, '');
window.addEventListener('popstate', () => {
  if (norm(location.pathname) !== currentPath && localeOf(location.pathname)) run(location.pathname, false);
});

// Přednačíst jazykové verze, jakmile se uživatel k přepínači přiblíží (myš, dotyk, klávesnice).
const prefetch = (e: Event) => {
  if (!(e.target instanceof Element) || !e.target.closest('[role="radiogroup"]')) return;
  load(currentPath);
  for (const route of Object.values(ROUTES)) {
    if (!Object.values(route).includes(currentPath)) continue;
    LOCALES.forEach((l) => load(route[l]));
  }
};
['pointerover', 'touchstart', 'focusin'].forEach((t) => document.addEventListener(t, prefetch, { passive: true }));
