import Lenis from 'lenis';
import { prefersReduced } from './motion.js';

/* Lenis smooth scroll — tự chạy vòng rAF riêng */
export function initLenis() {
  if (prefersReduced) return null;

  const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
  let raf;
  const loop = (time) => {
    lenis.raf(time);
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);
  window.lenis = lenis;

  // anchor nội bộ đi qua Lenis để cuộn mượt + trừ chiều cao nav
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    lenis.scrollTo(target, { offset: -64, duration: 1.1 });
  });

  const origDestroy = lenis.destroy.bind(lenis);
  lenis.destroy = () => { cancelAnimationFrame(raf); origDestroy(); };
  return lenis;
}

export function scrollToSection(selector) {
  const target = document.querySelector(selector);
  if (!target) return;
  if (window.lenis) window.lenis.scrollTo(target, { offset: -64, duration: 1.1 });
  else target.scrollIntoView({ behavior: 'smooth' });
}
