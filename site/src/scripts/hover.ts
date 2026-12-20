/**
 * Hover efekty, které potřebují polohu kurzoru (vzhled je v global.css, blok HOVER SYSTÉM):
 *  - .btn: barva se „vylije“ z místa, kde kurzor do tlačítka vjel, a stáhne se tam, kudy odjel,
 *  - .btn, .ihb: jemný magnet – tlačítko se o pár px natočí za kurzorem,
 *  - .review: měkké světlo, které jede za kurzorem.
 * Jen pro myš a bez prefers-reduced-motion. Jeden delegovaný posluchač, přepočet max. 1× za snímek.
 */
const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (fine && !reduce) {
  const MAGNET = '.btn, .ihb';
  const SPOT = '.review';
  const PULL = 0.2; // podíl vzdálenosti od středu
  const MAX = 6; // px

  const closest = (t: EventTarget | null, sel: string) =>
    t instanceof Element ? t.closest<HTMLElement>(sel) : null;
  const leftFor = (el: HTMLElement, e: PointerEvent) => !el.contains(e.relatedTarget as Node | null);

  /** Zapíše polohu kurzoru vůči prvku do --mx/--my. */
  const setOrigin = (el: HTMLElement, e: PointerEvent) => {
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty('--mx', `${x.toFixed(1)}px`);
    el.style.setProperty('--my', `${y.toFixed(1)}px`);
    return { r, x, y };
  };

  document.addEventListener('pointerover', (e) => {
    if (e.pointerType !== 'mouse') return;
    const btn = closest(e.target, '.btn');
    if (btn && leftFor(btn, e)) {
      const { r, x, y } = setOrigin(btn, e);
      // poloměr, který přesně pokryje tlačítko z bodu vjezdu (nejvzdálenější roh)
      const reach = Math.hypot(Math.max(x, r.width - x), Math.max(y, r.height - y));
      btn.style.setProperty('--fill-max', `${Math.ceil(reach) + 2}px`);
    }
  });

  document.addEventListener('pointerout', (e) => {
    const btn = closest(e.target, '.btn');
    if (btn && leftFor(btn, e)) setOrigin(btn, e);
    const mag = closest(e.target, MAGNET);
    if (mag && leftFor(mag, e)) {
      mag.style.setProperty('--tx', '0px');
      mag.style.setProperty('--ty', '0px');
    }
  });

  let last: PointerEvent | null = null;
  let raf = 0;
  const tick = () => {
    raf = 0;
    const e = last;
    if (!e) return;
    const mag = closest(e.target, MAGNET);
    if (mag) {
      const r = mag.getBoundingClientRect();
      const clamp = (v: number) => Math.max(-MAX, Math.min(MAX, v));
      mag.style.setProperty('--tx', `${clamp((e.clientX - (r.left + r.width / 2)) * PULL).toFixed(2)}px`);
      mag.style.setProperty('--ty', `${clamp((e.clientY - (r.top + r.height / 2)) * PULL).toFixed(2)}px`);
    }
    const spot = closest(e.target, SPOT);
    if (spot) setOrigin(spot, e);
  };

  document.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return;
      last = e;
      if (!raf) raf = requestAnimationFrame(tick);
    },
    { passive: true },
  );
}
