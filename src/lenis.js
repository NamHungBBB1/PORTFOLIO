import Lenis from 'lenis';
import { gsap, ScrollTrigger } from './gsap.js';
import { prefersReduced } from './motion.js';

const NAV_OFFSET = -64;

/* Lenis chạy trên ticker của GSAP (không rAF riêng) + báo ScrollTrigger mỗi lần cuộn:
   pin/scrub đọc đúng vị trí, không lệch nhịp giữa hai vòng lặp. */
export function initLenis() {
  if (prefersReduced) return null;

  const lenis = new Lenis({ lerp: 0.09, smoothWheel: true, wheelMultiplier: 0.9 });
  lenis.on('scroll', ScrollTrigger.update);
  const tick = (time) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  window.lenis = lenis;

  // anchor nội bộ đi qua Lenis để cuộn mượt + trừ chiều cao nav
  const onClick = (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    lenis.scrollTo(target, { offset: NAV_OFFSET, duration: 1.2 });
  };
  document.addEventListener('click', onClick);

  const origDestroy = lenis.destroy.bind(lenis);
  lenis.destroy = () => {
    gsap.ticker.remove(tick);
    document.removeEventListener('click', onClick);
    window.lenis = undefined;
    origDestroy();
  };
  return lenis;
}

export function scrollToSection(selector) {
  const target = document.querySelector(selector);
  if (!target) return;
  if (window.lenis) window.lenis.scrollTo(target, { offset: NAV_OFFSET, duration: 1.2 });
  else target.scrollIntoView({ behavior: 'smooth' });
}
