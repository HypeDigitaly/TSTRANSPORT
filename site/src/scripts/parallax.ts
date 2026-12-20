/**
 * Efekty vázané na scroll: PARALLAX (vrstvy jedou různou rychlostí) a STACK (karty služeb se skládají na sebe).
 *
 * Bez knihoven. Běží ve stejném snímku jako plynulý scroll (Lenis), proto nic necuká.
 * PARALLAX zapisuje jen `translate`, `scale` a `opacity`, takže nekoliduje s `transform` postupného zobrazování (motion.ts).
 * STACK píše `transform` jen na karty, které postupné zobrazování nepoužívají. S `prefers-reduced-motion` se nespustí: vše zůstane v klidu.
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
 *
 * ── STACK ──  (služby pod hero, ServicesStack.astro)
 * [data-stk]               vysoká sekce s přilepenou scénou (třídu .is-live přidá skript; bez ní statický sloupec)
 *   [data-stk-card]        karta: přijede zespodu a dosedne na předchozí. Starší karty se zmenší,
 *                          ztmavnou ([data-stk-shade]) a vykukují nad novou. Fotka ([data-stk-img]) dojíždí pomaleji.
 *   [data-stk-go="i"]      položka seznamu: zvýrazní se u aktivní karty, kliknutím sjede na kartu i
 *   [data-stk-count]       číslo aktivní služby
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

/** Na mobilu efekt tlumit: nativní (dotykový) scroll a menší plocha. */
let gain = 1;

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
type Scene = { el: HTMLElement; top: boolean; layers: Layer[]; on: boolean };

const scenes: Scene[] = reduce
  ? []
  : all(document, '[data-px-scene]').map((el) => ({
      el,
      top: el.dataset.pxScene === 'top',
      on: false,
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
    const h = s.el.offsetHeight;
    for (const l of s.layers) {
      if (l.cover) l.o = Math.max(0, (l.el.offsetHeight - h) / 2);
      if (l.contain) {
        // offsetTop nezahrnuje translate → klidová poloha. Sečíst až ke scéně.
        let y = 0;
        for (let e: HTMLElement | null = l.el; e && e !== s.el; e = e.offsetParent as HTMLElement | null) y += e.offsetTop;
        l.room = Math.max(0, h - y - l.el.offsetHeight - 8); // 8 px rezerva
      }
    }
  }
};

const updateParallax = (vh: number) => {
  // Nejdřív všechno přečíst, pak zapsat (žádné zbytečné přepočty stylů mezi scénami).
  const active = scenes.filter((s) => s.on);
  const rects = active.map((s) => s.el.getBoundingClientRect());
  active.forEach((s, i) => {
    const { top, height: h } = rects[i];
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
      l.el.style.translate = `${tx} ${t.toFixed(1)}px`;
      if (l.sc) l.el.style.scale = (1 + d * l.sc * gain).toFixed(4);
      let op = l.fade ? Math.max(0, 1 + Math.min(0, c) / (h * l.fade)) : 1;
      if (l.contain && t > 0) {
        // Dojet nejvýš k okraji scény a do té doby zmizet (s náběhem, ať to nepůsobí jako stmívač).
        const p = l.room > 0 ? Math.min(1, t / l.room) : 1;
        t = Math.min(t, l.room);
        op = Math.min(op, 1 - p * p * (3 - 2 * p));
        l.el.style.translate = `${tx} ${t.toFixed(1)}px`;
      }
      if (l.fade || l.contain) l.el.style.opacity = op.toFixed(3);
    }
  });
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

type Stack = {
  el: HTMLElement;
  stage: HTMLElement;
  deck: HTMLElement;
  cards: { el: HTMLElement; img: HTMLElement | null; shade: HTMLElement | null }[];
  links: HTMLElement[];
  count: HTMLElement | null;
  /** o kolik px pod svou polohou karta startuje (těsně pod spodním okrajem scény) */
  enter: number;
  /** o kolik px vykukuje starší karta nad novější */
  peek: number;
  act: number;
  live: boolean;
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
    // offsetTop (ne getBoundingClientRect): balík může ještě mít posun z postupného zobrazování (motion.ts).
    const top = st.deck.offsetTop;
    st.enter = st.stage.clientHeight - top + 40;
    st.peek = window.innerWidth < 1024 ? 12 : 18;
  }
};

/** Průběh 0…1 za dobu přilepení scény. */
const stackProgress = (r: DOMRect, vh: number) => {
  const dist = r.height - vh;
  return dist > 0 ? clamp01(-r.top / dist) : 1;
};

const updateStack = (vh: number) => {
  for (const st of stacks) {
    if (!st.live) continue;
    const r = st.el.getBoundingClientRect();
    if (r.bottom < -vh || r.top > vh * 2) continue; // daleko od obrazovky
    const n = st.cards.length;
    const f = clamp01(stackProgress(r, vh) / STACK_END) * (n - 1);
    const a = st.cards.map((_, i) => (i === 0 ? 1 : smooth(f - (i - 1))));
    let act = 0;
    let behind = 0; // součet „dosednutí“ všech novějších karet
    for (let i = n - 1; i >= 0; i--) {
      const c = st.cards[i];
      const d = behind;
      behind += a[i];
      if (a[i] >= 0.5 && i > act) act = i;
      const y = (1 - a[i]) * st.enter - st.peek * d;
      c.el.style.transform = `translate3d(0,${y.toFixed(1)}px,0) scale(${(1 - 0.05 * d).toFixed(4)})`;
      c.el.style.opacity = clamp01(3 - d).toFixed(3);
      if (c.img) c.img.style.transform = `translate3d(0,${((1 - a[i]) * -48).toFixed(1)}px,0)`;
      if (c.shade) c.shade.style.opacity = (0.16 * Math.min(d, 3)).toFixed(3);
    }
    if (act !== st.act) {
      st.act = act;
      st.links.forEach((l, i) => {
        l.classList.toggle('is-on', i === act);
        if (i === act) l.setAttribute('aria-current', 'true');
        else l.removeAttribute('aria-current');
      });
      if (st.count) st.count.textContent = String(act + 1).padStart(2, '0');
    }
  }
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
      else window.scrollTo(0, y);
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
      { rootMargin: '100% 0px 100% 0px' },
    );
    pre.observe(st.el);
  }
}

/* ---------------- Společná smyčka ---------------- */
if (scenes.length || stacks.length) {
  let lastY = NaN;
  const update = (force = false) => {
    const y = window.scrollY;
    if (!force && y === lastY) return;
    lastY = y;
    const vh = window.innerHeight;
    updateStack(vh);
    updateParallax(vh);
  };
  const measure = () => {
    gain = window.innerWidth < 760 ? 0.6 : 1;
    measureParallax();
    measureStack();
  };

  // Parallax počítat jen u scén poblíž obrazovky.
  const io = new IntersectionObserver(
    (entries) => {
      for (const en of entries) {
        const s = scenes.find((x) => x.el === en.target);
        if (s) s.on = en.isIntersecting;
      }
      update(true);
    },
    { rootMargin: '50% 0px 50% 0px' },
  );
  scenes.forEach((s) => io.observe(s.el));

  // Lenis: aktualizovat ve stejném snímku, kdy posune stránku (jinak efekty o snímek zaostávají).
  lenis?.on('scroll', () => update());
  // Záloha pro nativní scroll (dotyk, Lenis zastavený, posuvník).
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
  const refresh = () => {
    measure();
    update(true);
  };
  window.addEventListener('resize', refresh);
  window.addEventListener('load', refresh, { once: true });
  refresh();
}
