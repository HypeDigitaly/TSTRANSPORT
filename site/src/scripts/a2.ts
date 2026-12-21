/**
 * Chování designu A2 „řídící centrum“: hlavička, mobilní menu, postupné zobrazení (.rv),
 * roadmapa plněná scrollem, plynulé FAQ a přepínač jazyků (.lang-sw).
 */
(window as Window & { __a2?: boolean }).__a2 = true;
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Hlavička: plná po odscrollování ---------- */
const hdr = document.getElementById('hdr');
const burger = document.getElementById('burger');
const mnav = document.getElementById('mnav');
const isOpen = () => !!mnav?.classList.contains('is-open');
const solid = () => hdr?.classList.toggle('is-solid', isOpen() || window.scrollY > 24);
solid();
window.addEventListener('scroll', solid, { passive: true });

/* ---------- Mobilní menu ---------- */
function label(open: boolean) {
  if (!burger) return;
  burger.setAttribute('aria-label', (open ? burger.dataset.close : burger.dataset.open) ?? '');
}
function setMenu(open: boolean) {
  if (!burger || !mnav) return;
  burger.setAttribute('aria-expanded', String(open));
  label(open);
  mnav.classList.toggle('is-open', open);
  mnav.setAttribute('aria-hidden', String(!open));
  if (open) mnav.removeAttribute('inert');
  else mnav.setAttribute('inert', '');
  document.body.style.overflow = open ? 'hidden' : '';
  solid();
  if (open) mnav.querySelector<HTMLAnchorElement>('a')?.focus();
}
if (burger && mnav) {
  mnav.setAttribute('inert', '');
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  mnav.addEventListener('click', (e) => {
    const a = (e.target as Element).closest('a');
    if (a && !a.closest('.lang-sw')) setMenu(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen()) {
      setMenu(false);
      burger.focus();
    }
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1100 && isOpen()) setMenu(false);
  });
  // Po přepnutí jazyka bez načtení: popisek tlačítka podle nového jazyka
  document.addEventListener('ts:locale', () => label(isOpen()));
}

/* ---------- Postupné zobrazení sekcí ---------- */
const rv = document.querySelectorAll<HTMLElement>('.rv');
if (reduce || !('IntersectionObserver' in window)) {
  rv.forEach((el) => el.classList.add('in'));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      for (const x of entries) {
        if (x.isIntersecting) {
          x.target.classList.add('in');
          io.unobserve(x.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  rv.forEach((el) => io.observe(el));
}

/* ---------- Roadmapa: čára roste a body se rozsvěcují podle scrollu ---------- */
const tl = document.getElementById('routeTl');
if (tl) {
  const stops = tl.querySelectorAll<HTMLElement>('.stop');
  const track = tl.querySelector<HTMLElement>('.track');
  const vert = window.matchMedia('(max-width:1100px)');
  let tick = 0;
  const mid = (el: Element | null, v: boolean) => {
    if (!el) return 0;
    const b = el.getBoundingClientRect();
    return v ? b.top + b.height / 2 : b.left + b.width / 2;
  };
  const paint = () => {
    tick = 0;
    const r = tl.getBoundingClientRect();
    const vh = window.innerHeight;
    const v = vert.matches;
    const pos: number[] = [];
    stops.forEach((s) => pos.push(mid(s.querySelector('.stop-node'), v)));
    let start: number;
    let len: number;
    let f: number;
    if (v) {
      start = pos[0];
      len = pos[pos.length - 1] - start;
      tl.style.setProperty('--start', `${start - r.top}px`);
      tl.style.setProperty('--len', `${len}px`);
      f = reduce ? len : Math.max(0, Math.min(len, vh * 0.6 - start));
    } else {
      const t = track!.getBoundingClientRect();
      start = t.left;
      len = t.width;
      const p = Math.max(0, Math.min(1, (vh * 0.9 - r.top) / (vh * 0.62)));
      f = reduce ? len : p * len;
    }
    tl.style.setProperty('--fill', `${f}px`);
    tl.classList.toggle('moving', f > 1 && f < len - 1);
    stops.forEach((s, i) => s.classList.toggle('lit', pos[i] - start <= f + 2));
  };
  const queue = () => {
    if (!tick) tick = requestAnimationFrame(paint);
  };
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  window.addEventListener('load', queue);
  paint();
}

/* ---------- FAQ: pomalé, plynulé otevření i zavření ---------- */
type Anim = Animation & { closingTo?: boolean };
const D = 600;
const E = 'cubic-bezier(.33,0,.15,1)';
document.querySelectorAll<HTMLDetailsElement>('details').forEach((d) => {
  const sum = d.querySelector('summary');
  const body = sum?.nextElementSibling as HTMLElement | null;
  if (!sum || !body) return;
  let anim: Anim | null = null;
  sum.addEventListener('click', (e) => {
    if (reduce || !body.animate) return;
    e.preventDefault();
    const from = anim ? body.getBoundingClientRect().height : d.open ? body.offsetHeight : 0;
    const closing = d.open && !(anim && anim.closingTo === false);
    anim?.cancel();
    body.style.overflow = 'hidden';
    if (!closing) d.open = true;
    const cs = getComputedStyle(body);
    const full: Keyframe = { height: `${body.scrollHeight}px`, paddingTop: cs.paddingTop, paddingBottom: cs.paddingBottom, marginTop: cs.marginTop, marginBottom: cs.marginBottom, opacity: 1 };
    const zero: Keyframe = { height: '0px', paddingTop: '0px', paddingBottom: '0px', marginTop: '0px', marginBottom: '0px', opacity: 0 };
    const start: Keyframe = { ...(closing ? full : zero), height: `${from}px` };
    if (!closing && !from) Object.assign(start, zero);
    const a: Anim = body.animate([start, closing ? zero : full], { duration: D, easing: E });
    a.closingTo = !closing;
    a.onfinish = () => {
      if (closing) d.open = false;
      body.style.overflow = '';
      anim = null;
    };
    anim = a;
    d.classList.toggle('is-closing', closing);
  });
});

/* ---------- Přepínač jazyků ---------- */
document.addEventListener('click', (e) => {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = (e.target as Element).closest<HTMLAnchorElement>('.lang-sw a');
  if (!a) return;
  e.preventDefault();
  if (a.getAttribute('aria-current') === 'true') return;
  const href = a.getAttribute('href') ?? '/';
  const ev = new CustomEvent('ts:switch-locale', { detail: { code: a.dataset.lang, href }, cancelable: true });
  document.dispatchEvent(ev);
  if (!ev.defaultPrevented) location.assign(href);
});
