/** Glóbus (cobe, WebGL): Teplice uprostřed, otáčí se jen když je vidět; tažením myší / prstem.
 *  Knihovna se stáhne jen na stránkách, kde glóbus je (dynamický import). */
type CreateGlobe = typeof import('cobe').default;

const cv = document.getElementById('globe') as HTMLCanvasElement | null;
if (cv) import('cobe').then((m) => init(cv, m.default)).catch(() => {});

function init(cv: HTMLCanvasElement, createGlobe: CreateGlobe) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const touch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let size = cv.offsetWidth || 600;
  const lonToPhi = (lon: number) => (3 * Math.PI) / 2 - (lon * Math.PI) / 180;
  const T: [number, number] = [50.6404, 13.8245];
  let phi = lonToPhi(T[1]);
  const M = (lat: number, lon: number, s: number) => ({ location: [lat, lon] as [number, number], size: s });

  let g: ReturnType<typeof createGlobe>;
  try {
    g = createGlobe(cv, {
      width: size * dpr,
      height: size * dpr,
      devicePixelRatio: dpr,
      phi,
      theta: 0.3,
      dark: 1,
      diffuse: 1.2,
      mapSamples: 16000,
      mapBrightness: 5,
      baseColor: [0.16, 0.36, 0.46],
      markerColor: [0.25, 0.72, 1],
      glowColor: [0.12, 0.38, 0.58],
      markerElevation: 0,
      scale: 1.1,
      markers: [
        M(T[0], T[1], 0.07),
        M(52.52, 13.405, 0.035), M(48.1372, 11.5755, 0.035), M(53.5511, 9.9937, 0.028),
        M(48.2082, 16.3738, 0.028), M(52.2297, 21.0122, 0.028), M(51.9244, 4.4777, 0.028),
        M(48.8566, 2.3522, 0.032), M(51.5072, -0.1276, 0.032), M(45.4642, 9.19, 0.028),
        M(41.0082, 28.9784, 0.03), M(25.2048, 55.2708, 0.03), M(31.2304, 121.4737, 0.034),
        M(40.7128, -74.006, 0.04), M(-23.5505, -46.6333, 0.03),
      ],
    } as Parameters<typeof createGlobe>[1]);
  } catch {
    return;
  }

  let drag = 0, dragSmooth = 0, dragAt = 0, raf = 0, last = 0, gain = 1, st = 0;
  let startX: number | null = null;
  let on = false, shown = false, scrolling = false;

  const frame = (now: number) => {
    const dt = last ? Math.min((now - last) / 1000, 0.1) : 0;
    last = now;
    gain = Math.min(1, gain + dt * 1.5);
    if (!reduce && startX === null) phi += 0.3 * dt * gain * gain;
    dragSmooth += (drag - dragSmooth) * Math.min(1, dt * 10);
    g.update({ phi: phi + dragSmooth, width: size * dpr, height: size * dpr });
    if (!shown) {
      shown = true;
      cv.classList.add('on');
    }
    raf = requestAnimationFrame(frame);
  };
  const start = () => {
    if (raf || !on || document.hidden || (scrolling && shown)) return;
    last = 0;
    raf = requestAnimationFrame(frame);
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };

  new ResizeObserver(() => {
    size = cv.offsetWidth || size;
    if (!raf) g.update({ width: size * dpr, height: size * dpr });
  }).observe(cv);
  new IntersectionObserver(
    ([e]) => {
      on = e.isIntersecting;
      if (on) start();
      else stop();
    },
    { rootMargin: '300px 0px' },
  ).observe(cv.parentElement ?? cv);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  if (touch) {
    window.addEventListener(
      'scroll',
      () => {
        scrolling = true;
        if (raf && shown) {
          gain = 0;
          stop();
        }
        clearTimeout(st);
        st = window.setTimeout(() => {
          scrolling = false;
          start();
        }, 160);
      },
      { passive: true },
    );
  }
  const up = () => {
    startX = null;
    cv.style.cursor = 'grab';
  };
  cv.addEventListener('pointerdown', (e) => {
    startX = e.clientX;
    dragAt = drag;
    cv.style.cursor = 'grabbing';
  });
  cv.addEventListener('pointermove', (e) => {
    if (startX !== null) drag = dragAt + (e.clientX - startX) / 200;
  });
  ['pointerup', 'pointerout', 'pointercancel'].forEach((n) => cv.addEventListener(n, up));
}
