/**
 * Efekty vázané na scroll: PARALLAX (vrstvy jedou různou rychlostí) a STACK (karty služeb se skládají na sebe).
 *
 * ── JAK TO BĚŽÍ (výkon) ──
 * Na telefonu scrolluje stránku GPU mimo hlavní vlákno. Efekt počítaný v JS při každém snímku by o snímek
 * zaostával a při zatížení (fotky, glóbus) cukal. Proto:
 *   1) Kompozitor (Chrome/Edge/Android, Safari 26+): průběh efektu se předpočítá do klíčových snímků
 *      a přehrává ho ScrollTimeline – přímo na GPU, synchronně se scrollem, 60/120 Hz, nulová práce JS.
 *      Přepočet jen při změně rozměrů (otočení, lišta prohlížeče, načtení obsahu).
 *   2) Záloha (Firefox, starší Safari): stejný výpočet v JS při každém snímku – jen zápisy stylů,
 *      žádné čtení layoutu (polohy sekcí se změří jednou a drží v paměti).
 * S `prefers-reduced-motion` se nespustí nic: vše zůstane v klidu.
 *
 * ── PARALLAX ──
 * Scéna:  [data-px-scene="top|center"]
 *   top    … klidová poloha = horní hrana scény u horní hrany okna (hero, úvod služeb)
 *   center … klidová poloha = střed scény ve středu okna (výchozí)
 * Vrstva uvnitř scény:  [data-px="k"]
 *   k              … zpoždění za stránkou: 0 = jede se stránkou, 0.5 = poloviční rychlostí („daleko“), záporné = „blíž“
 *   data-px-in     … jiné k, dokud scéna teprve přijíždí zespodu (před klidovou polohou)
 *   data-px-cover  … neprůhledná vrstva (fotka): posun se omezí tak, aby nikdy neodkryla okraj.
 *                    Přesah (rezervu) dává CSS záporným `inset`.
 *   data-px-fade   … při odjíždění mizí: neviditelná po f × výška scény
 *   data-px-contain … vrstva nesmí přejet dolní okraj scény (ten ji ořízne): posune se jen o volné místo
 *                    pod sebou a do té doby úplně zmizí (hero: text a tlačítka u spodní hrany)
 *   data-px-x      … „jízda“ do strany v % vlastní šířky (podle polohy -1 … 1)
 *   data-px-scale  … „jízda“ k divákovi: změna velikosti (podle polohy -1 … 1)
 * PARALLAX píše jen `translate`, `scale` a `opacity`, takže nekoliduje s `transform` postupného zobrazování (motion.ts).
 *
 * ── STACK ──  (služby pod hero, ServicesStack.astro)
 * [data-stk]               vysoká sekce s přilepenou scénou (třídu .is-live přidá skript; bez ní statický sloupec)
 *   [data-stk-card]        karta: přijede zespodu a dosedne na předchozí. Starší karty se zmenší,
 *                          ztmavnou ([data-stk-shade]) a vykukují nad novou. Fotka ([data-stk-img]) dojíždí pomaleji.
 *   [data-stk-go="i"]      položka seznamu: zvýrazní se u aktivní karty, kliknutím sjede na kartu i
 *   [data-stk-count]       číslo aktivní služby
 * STACK píše `transform` jen na karty, které postupné zobrazování nepoužívají.
 */
import { lenis, smoothScrollTo } from './motion';

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const num = (v: string | undefined, def = 0) => {
  const n = parseFloat(v ?? '');
  return Number.isFinite(n) ? n : def;
};
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const all = <T extends HTMLElement = HTMLElement>(root: ParentNode, sel: string) =>
  Array.from(root.querySelectorAll<T>(sel));

/** Styl, který má prvek mít při dané poloze stránky: [prvek, vlastnost, hodnota]. */
type Write = [HTMLElement, 'translate' | 'scale' | 'opacity' | 'transform', string];

/** Na mobilu efekt tlumit: menší plocha. */
let gain = 1;
/** Výška okna při posledním měření. */
let vh = window.innerHeight;
/** Horní hrana prvku v dokumentu (px), nezávisle na aktuálním scrollu. */
const docTop = (el: HTMLElement) => el.getBoundingClientRect().top + window.scrollY;

/* ---------------- PARALLAX ---------------- */
type Layer = {
  el: HTMLElement;
  k: number;
  kIn: number;
  cover: boolean;
  fade: number;
  x: number;
  sc: number;
  /** přesah vrstvy přes scénu nahoře i dole (px), jen pro cover */
  o: number;
  contain: boolean;
  /** volné místo pod vrstvou ve scéně (px), jen pro contain */
  room: number;
};
type Scene = { el: HTMLElement; top: boolean; layers: Layer[]; y0: number; h: number };

const scenes: Scene[] = reduce
  ? []
  : all(document, '[data-px-scene]').map((el) => ({
      el,
      top: el.dataset.pxScene === 'top',
      y0: 0,
      h: 0,
      layers: all(el, '[data-px]').map((l) => {
        const k = num(l.dataset.px);
        return {
          el: l,
          k,
          kIn: num(l.dataset.pxIn, k),
          cover: l.hasAttribute('data-px-cover'),
          fade: num(l.dataset.pxFade),
          x: num(l.dataset.pxX),
          sc: num(l.dataset.pxScale),
          o: 0,
          contain: l.hasAttribute('data-px-contain'),
          room: 0,
        };
      }),
    }));

const measureParallax = () => {
  for (const s of scenes) {
    s.y0 = docTop(s.el);
    s.h = s.el.offsetHeight;
    for (const l of s.layers) {
      if (l.cover) l.o = Math.max(0, (l.el.offsetHeight - s.h) / 2);
      if (l.contain) {
        // offsetTop nezahrnuje translate → klidová poloha. Sečíst až ke scéně.
        let y = 0;
        for (let e: HTMLElement | null = l.el; e && e !== s.el; e = e.offsetParent as HTMLElement | null) y += e.offsetTop;
        l.room = Math.max(0, s.h - y - l.el.offsetHeight - 8); // 8 px rezerva
      }
    }
  }
};

/** Rozsah scrollu (px), ve kterém je scéna vidět – mimo něj se nic nemění. */
const sceneRange = (s: Scene): [number, number] => [Math.max(0, s.y0 - vh), s.y0 + s.h];

const sceneStyles = (s: Scene, y: number, out: Write[]) => {
  const top = s.y0 - y;
  const h = s.h;
  const c = s.top ? top : top + h / 2 - vh / 2; // odchylka od klidové polohy (px)
  const d = Math.max(-1, Math.min(1, -c / h)); // -1 přijíždí … 0 klid … 1 odjíždí
  for (const l of s.layers) {
    let t = -c * (c > 0 ? l.kIn : l.k) * gain;
    if (l.cover) {
      // Vrstva musí pořád pokrýt viditelnou část scény.
      const lo = Math.min(0, vh - top - h) - l.o;
      const hi = Math.max(0, -top) + l.o;
      t = Math.max(lo, Math.min(hi, t));
    }
    const tx = l.x ? `${(d * l.x * gain).toFixed(2)}%` : '0px';
    let op = l.fade ? Math.max(0, 1 + Math.min(0, c) / (h * l.fade)) : 1;
    if (l.contain && t > 0) {
      // Dojet nejvýš k okraji scény a do té doby zmizet (s náběhem, ať to nepůsobí jako stmívač).
      const p = l.room > 0 ? Math.min(1, t / l.room) : 1;
      t = Math.min(t, l.room);
      op = Math.min(op, 1 - p * p * (3 - 2 * p));
    }
    out.push([l.el, 'translate', `${tx} ${t.toFixed(1)}px`]);
    if (l.sc) out.push([l.el, 'scale', (1 + d * l.sc * gain).toFixed(4)]);
    if (l.fade || l.contain) out.push([l.el, 'opacity', op.toFixed(3)]);
  }
};

/* ---------------- STACK ---------------- */
const smooth = (v: number) => {
  const x = clamp01(v);
  return x * x * (3 - 2 * x);
};
/** Podíl průběhu, za který dojedou všechny karty; zbytek = krátké podržení poslední karty. */
const STACK_END = 0.92;
/** Okno nižší než tohle: bez přilepení (karty by se nevešly) – zůstane statický sloupec. */
const STACK_MIN_VH = 540;

type Card = { el: HTMLElement; img: HTMLElement | null; shade: HTMLElement | null };
type Stack = {
  el: HTMLElement;
  stage: HTMLElement;
  deck: HTMLElement;
  cards: Card[];
  links: HTMLElement[];
  count: HTMLElement | null;
  /** o kolik px pod svou polohou karta startuje (těsně pod spodním okrajem scény) */
  enter: number;
  /** o kolik px vykukuje starší karta nad novější */
  peek: number;
  act: number;
  live: boolean;
  y0: number;
  h: number;
};

const stacks: Stack[] = reduce
  ? []
  : all(document, '[data-stk]').flatMap((el) => {
      const stage = el.querySelector<HTMLElement>('[data-stk-stage]');
      const deck = el.querySelector<HTMLElement>('[data-stk-deck]');
      if (!stage || !deck) return [];
      return [{
        el,
        stage,
        deck,
        cards: all(el, '[data-stk-card]').map((c) => ({
          el: c,
          img: c.querySelector<HTMLElement>('[data-stk-img]'),
          shade: c.querySelector<HTMLElement>('[data-stk-shade]'),
        })),
        links: all(el, '[data-stk-go]'),
        count: el.querySelector<HTMLElement>('[data-stk-count]'),
        enter: 0,
        peek: 18,
        act: -1,
        live: false,
        y0: 0,
        h: 0,
      }];
    });

const resetStack = (st: Stack) => {
  for (const c of st.cards) {
    c.el.style.transform = c.el.style.opacity = '';
    if (c.img) c.img.style.transform = '';
    if (c.shade) c.shade.style.opacity = '';
  }
};

const measureStack = () => {
  for (const st of stacks) {
    const live = window.innerHeight >= STACK_MIN_VH && st.cards.length > 1;
    if (live !== st.live) {
      st.live = live;
      st.el.classList.toggle('is-live', live);
      st.el.style.setProperty('--stk-steps', String(st.cards.length - 1));
      if (!live) resetStack(st);
      st.act = -1;
    }
    if (!live) continue;
    st.y0 = docTop(st.el);
    st.h = st.el.offsetHeight;
    // offsetTop (ne getBoundingClientRect): balík může ještě mít posun z postupného zobrazování (motion.ts).
    const top = st.deck.offsetTop;
    st.enter = st.stage.clientHeight - top + 40;
    st.peek = window.innerWidth < 1024 ? 12 : 18;
  }
};

/** Průběh 0…1 za dobu přilepení scény. */
const stackProgress = (st: Stack, y: number) => {
  const dist = st.h - vh;
  return dist > 0 ? clamp01((y - st.y0) / dist) : 1;
};
/** Rozsah scrollu (px), ve kterém se karty hýbou (= doba přilepení). */
const stackRange = (st: Stack): [number, number] => [st.y0, st.y0 + Math.max(1, st.h - vh)];

/** Styly karet při poloze y; vrací index aktivní karty. */
const stackStyles = (st: Stack, y: number, out: Write[]) => {
  const n = st.cards.length;
  const f = clamp01(stackProgress(st, y) / STACK_END) * (n - 1);
  const a = st.cards.map((_, i) => (i === 0 ? 1 : smooth(f - (i - 1))));
  let act = 0;
  let behind = 0; // součet „dosednutí“ všech novějších karet
  for (let i = n - 1; i >= 0; i--) {
    const c = st.cards[i];
    const d = behind;
    behind += a[i];
    if (a[i] >= 0.5 && i > act) act = i;
    const ty = (1 - a[i]) * st.enter - st.peek * d;
    out.push([c.el, 'transform', `translate3d(0,${ty.toFixed(1)}px,0) scale(${(1 - 0.05 * d).toFixed(4)})`]);
    out.push([c.el, 'opacity', clamp01(3 - d).toFixed(3)]);
    if (c.img) out.push([c.img, 'transform', `translate3d(0,${((1 - a[i]) * -48).toFixed(1)}px,0)`]);
    if (c.shade) out.push([c.shade, 'opacity', (0.16 * Math.min(d, 3)).toFixed(3)]);
  }
  return act;
};

/** Zvýraznění aktivní služby v seznamu + číslo. Jen zápisy, a jen když se aktivní karta změní. */
const setActive = (st: Stack, act: number) => {
  if (act === st.act) return;
  st.act = act;
  st.links.forEach((l, i) => {
    l.classList.toggle('is-on', i === act);
    if (i === act) l.setAttribute('aria-current', 'true');
    else l.removeAttribute('aria-current');
  });
  if (st.count) st.count.textContent = String(act + 1).padStart(2, '0');
};
/** Aktivní karta bez počítání stylů (pro režim kompozitoru). */
const stackActive = (st: Stack, y: number) => {
  const f = clamp01(stackProgress(st, y) / STACK_END) * (st.cards.length - 1);
  let act = 0;
  for (let i = 1; i < st.cards.length; i++) if (smooth(f - (i - 1)) >= 0.5) act = i;
  return act;
};

/** Poloha stránky (px), při které je karta i právě dosednutá. */
const stackScrollFor = (st: Stack, i: number) => {
  const r = st.el.getBoundingClientRect();
  const dist = r.height - window.innerHeight;
  const n = st.cards.length;
  return window.scrollY + r.top + (n > 1 ? (i / (n - 1)) * STACK_END * dist : 0) + 2;
};

for (const st of stacks) {
  // Seznam služeb: místo přechodu na stránku Služby sjet na danou kartu (jen v živém režimu).
  st.links.forEach((l) =>
    l.addEventListener('click', (e) => {
      if (!st.live || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      const i = num(l.dataset.stkGo);
      const y = stackScrollFor(st, i);
      // Stejný plynulý posun jako menu. Až v dalším snímku: odkaz vede na jinou stránku (/sluzby/#…, fallback bez JS)
      // a Lenis (stopInertiaOnNavigate) by na takové kliknutí rozjetý posun hned zastavil.
      requestAnimationFrame(() => smoothScrollTo(y));
    }),
  );
  // Klávesnice: fokus na kartě, která ještě nepřijela → posunout stránku, aby byla vidět.
  st.cards.forEach((c, i) =>
    c.el.addEventListener('focusin', () => {
      if (!st.live || i === st.act) return;
      const y = stackScrollFor(st, i);
      if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
      else window.scrollTo({ top: y, behavior: 'instant' });
    }),
  );
  // Fotky karet jsou mimo okno (pod scénou), takže by se líně načetly až při příjezdu. Načíst předem.
  if ('IntersectionObserver' in window) {
    const pre = new IntersectionObserver(
      ([en]) => {
        if (!en.isIntersecting) return;
        pre.disconnect();
        st.el.querySelectorAll<HTMLImageElement>('img').forEach((img) => {
          img.loading = 'eager';
          img.decode().catch(() => {});
        });
      },
      { rootMargin: '150% 0px 150% 0px' },
    );
    pre.observe(st.el);
  }
}

/* ---------------- Režim 1: kompozitor (ScrollTimeline) ---------------- */
type ST = AnimationTimeline;
type STCtor = new (o: { source: Element; axis?: string }) => ST;
type RangeAnim = Animation & { rangeStart?: unknown; rangeEnd?: unknown };

/**
 * Umí prohlížeč ScrollTimeline včetně rozsahu v px (rangeStart/rangeEnd)? Ověří se naostro na skrytém prvku:
 * rozsah ±100 px kolem aktuální polohy musí dát průběh 50 %. Jinak (nebo při jakékoli chybě) záloha v JS.
 */
const probeCompositor = async (): Promise<ST | null> => {
  const Ctor = (window as unknown as { ScrollTimeline?: STCtor }).ScrollTimeline;
  if (!Ctor || !document.scrollingElement) return null;
  const probe = document.createElement('div');
  probe.style.cssText = 'position:absolute;top:0;left:0;width:1px;height:1px;visibility:hidden;pointer-events:none';
  document.body.appendChild(probe);
  try {
    const timeline = new Ctor({ source: document.scrollingElement, axis: 'block' });
    const y = window.scrollY;
    const a = probe.animate({ opacity: [0, 1] }, {
      timeline, fill: 'both', rangeStart: `${y - 100}px`, rangeEnd: `${y + 100}px`,
    } as KeyframeAnimationOptions) as RangeAnim;
    await a.ready;
    await new Promise((r) => requestAnimationFrame(r));
    const p = a.effect?.getComputedTiming().progress;
    const expect = clamp01((window.scrollY - (y - 100)) / 200);
    a.cancel();
    return typeof p === 'number' && Math.abs(p - expect) < 0.03 ? timeline : null;
  } catch {
    return null;
  } finally {
    probe.remove();
  }
};

/** Předpočítá průběh do klíčových snímků (krok ~6 px) a pustí/aktualizuje animace na ScrollTimeline. */
const createBaker = (timeline: ST) => {
  const anims = new Map<HTMLElement, RangeAnim>();
  const bake = (range: [number, number], styles: (y: number, out: Write[]) => void, used: Set<HTMLElement>) => {
    const [a, b] = range;
    const n = Math.max(16, Math.min(600, Math.ceil((b - a) / 6)));
    const frames = new Map<HTMLElement, Keyframe[]>();
    const out: Write[] = [];
    for (let i = 0; i <= n; i++) {
      out.length = 0;
      styles(a + ((b - a) * i) / n, out);
      const offset = i / n;
      const seen = new Map<HTMLElement, Keyframe>();
      for (const [el, prop, val] of out) {
        let kf = seen.get(el);
        if (!kf) {
          kf = { offset };
          seen.set(el, kf);
          let list = frames.get(el);
          if (!list) frames.set(el, (list = []));
          list.push(kf);
        }
        kf[prop] = val;
      }
    }
    for (const [el, kfs] of frames) {
      used.add(el);
      const rangeStart = `${a.toFixed(1)}px`;
      const rangeEnd = `${b.toFixed(1)}px`;
      const old = anims.get(el);
      if (old) {
        // Na místě (bez nového spuštění) – žádné probliknutí mezi starou a novou animací.
        (old.effect as KeyframeEffect).setKeyframes(kfs);
        old.rangeStart = rangeStart;
        old.rangeEnd = rangeEnd;
      } else {
        // Inline styly z JS zálohy pryč – animace je přebíjí, ale ať po ní nic nezůstane.
        el.style.translate = el.style.scale = el.style.opacity = el.style.transform = '';
        anims.set(el, el.animate(kfs, { timeline, fill: 'both', easing: 'linear', rangeStart, rangeEnd } as KeyframeAnimationOptions) as RangeAnim);
      }
    }
  };
  return () => {
    const used = new Set<HTMLElement>();
    for (const s of scenes) bake(sceneRange(s), (y, out) => sceneStyles(s, y, out), used);
    for (const st of stacks) if (st.live) bake(stackRange(st), (y, out) => void stackStyles(st, y, out), used);
    // Prvky, které už nemají co animovat (např. karty po přechodu na nízké okno): zrušit.
    for (const [el, an] of anims) if (!used.has(el)) { an.cancel(); anims.delete(el); }
  };
};

/* ---------------- Společné řízení ---------------- */
if (scenes.length || stacks.length) {
  const out: Write[] = [];
  let bake: (() => void) | null = null;

  /** JS záloha: jen scény poblíž obrazovky, jen zápisy. */
  const applyJs = (y: number) => {
    out.length = 0;
    for (const st of stacks) {
      if (!st.live) continue;
      if (y < st.y0 - 2 * vh || y > st.y0 + st.h + vh) continue; // daleko od obrazovky
      setActive(st, stackStyles(st, y, out));
    }
    for (const s of scenes) {
      const [a, b] = sceneRange(s);
      if (y >= a - vh / 2 && y <= b + vh / 2) sceneStyles(s, y, out);
    }
    for (const [el, prop, val] of out) el.style[prop] = val;
  };

  let lastY = NaN;
  const update = (force = false) => {
    const y = window.scrollY;
    if (!force && y === lastY) return;
    lastY = y;
    if (bake) {
      // Pohyb obstarává kompozitor; tady jen zvýraznění aktivní služby (změna max. 5× za celou sekci).
      for (const st of stacks) if (st.live) setActive(st, stackActive(st, y));
    } else applyJs(y);
  };
  const refresh = () => {
    vh = window.innerHeight;
    gain = window.innerWidth < 760 ? 0.6 : 1;
    measureParallax();
    measureStack();
    bake?.();
    update(true);
  };

  // Lenis: aktualizovat ve stejném snímku, kdy posune stránku (jinak efekty o snímek zaostávají).
  lenis?.on('scroll', () => update());
  // Nativní scroll (dotyk, Lenis zastavený, posuvník): max. jednou za snímek.
  let queued = false;
  window.addEventListener(
    'scroll',
    () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        update();
      });
    },
    { passive: true },
  );

  // Změna rozměrů (otočení, lišta prohlížeče na mobilu, načtení obsahu, rozbalené FAQ) → přeměřit, max. 1× za snímek.
  let pending = false;
  const schedule = () => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      pending = false;
      refresh();
    });
  };
  window.addEventListener('resize', schedule);
  window.addEventListener('load', schedule, { once: true });
  if ('ResizeObserver' in window) new ResizeObserver(schedule).observe(document.body);
  refresh();

  // Přepnout na kompozitor, jakmile se ověří, že to prohlížeč umí (do té doby běží JS záloha).
  probeCompositor().then((timeline) => {
    if (!timeline) return;
    bake = createBaker(timeline);
    refresh();
    document.documentElement.dataset.scrollFx = 'compositor';
  });
}
