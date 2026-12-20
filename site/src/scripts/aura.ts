/**
 * Aura (Aura.astro): animace pozadí běží jen tehdy, když je sekce na obrazovce.
 * Mimo záběr dostane .aura třídu .is-paused → animation-play-state: paused (šetří baterii a GPU).
 */
const auras = document.querySelectorAll<HTMLElement>('.aura');
if (auras.length && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const en of entries) en.target.classList.toggle('is-paused', !en.isIntersecting);
    },
    { rootMargin: '200px 0px' },
  );
  auras.forEach((el) => io.observe(el));
}
