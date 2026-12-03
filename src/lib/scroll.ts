import Lenis from 'lenis';

/** One Lenis instance for the whole site (smooth wheel scrolling). */
let lenis: Lenis | null = null;

export function startSmoothScroll() {
  if (lenis || typeof window === 'undefined') return lenis;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null;
  lenis = new Lenis({ autoRaf: true, lerp: 0.11, wheelMultiplier: 0.95, anchors: false });
  return lenis;
}

const HEADER = 76;

/** Scroll to the top, an element id, or a y position; smooth unless `instant`. */
export function scrollToTarget(target: 'top' | string | number, instant = false) {
  const el = typeof target === 'string' && target !== 'top' ? document.getElementById(target) : null;
  const y =
    target === 'top' ? 0 : typeof target === 'number' ? target : el ? el.getBoundingClientRect().top + window.scrollY - HEADER : null;
  if (y === null) return;
  if (lenis) lenis.scrollTo(y, { immediate: instant, duration: 1.1 });
  else window.scrollTo({ top: y, behavior: instant ? 'auto' : 'smooth' });
}

/** Freeze page scroll while a drawer or the phone menu is open. */
export function lockScroll(on: boolean) {
  if (lenis) (on ? lenis.stop() : lenis.start());
  document.documentElement.style.overflow = on ? 'hidden' : '';
}
