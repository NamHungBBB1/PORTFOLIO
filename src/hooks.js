import { useEffect } from 'react';
import { animate, stagger, steps, scrambleText } from 'animejs';
import { prefersReduced } from './motion.js';

/* ═══════════ REVEAL KIỂU TERMINAL — anime.js v4 ═══════════
   - Tiêu đề section: scramble decode (ký tự nhiễu → chữ thật, có caret ▌)
   - Ghi chú mono: gõ chữ từ trái như stdin
   - Item thường: bật lên như stdout (opacity steps + nhích nhẹ)
   - Project card: wipe clip-path từ trên xuống + nháy CRT            */
export function useReveals() {
  useEffect(() => {
    if (prefersReduced) {
      document.querySelectorAll('[data-reveal]').forEach((el) => {
        el.style.transform = 'none';
        el.style.opacity = '1';
      });
      return;
    }
    const observers = [];
    document.querySelectorAll('.section').forEach((scope) => {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            io.disconnect();

            const title = scope.querySelector('.section__title');
            const note = scope.querySelector('.section__note');
            const bigLines = scope.querySelectorAll('[data-scramble]');
            const items = scope.querySelectorAll('[data-reveal]:not(.project-card)');
            const cards = scope.querySelectorAll('.project-card[data-reveal]');

            if (title) {
              animate(title, {
                textContent: scrambleText({ cursor: '▌', revealRate: 26, settleDuration: 180 }),
              });
            }
            if (note) {
              animate(note, {
                textContent: scrambleText({ override: '', from: 'left', cursor: true, revealRate: 45 }),
              });
            }
            bigLines.forEach((b, i) => {
              animate(b, {
                textContent: scrambleText({ cursor: '▌', revealRate: 38, delay: i * 160 }),
              });
            });
            if (items.length) {
              animate(items, {
                opacity: [0, 1],
                translateY: [7, 0],
                duration: 240,
                ease: steps(3),
                delay: stagger(65),
              });
            }
            if (cards.length) {
              animate(cards, {
                opacity: [0, 1],
                clipPath: ['inset(0 0 100% 0)', 'inset(0 0 0% 0)'],
                duration: 520,
                ease: 'outQuart',
                delay: stagger(110),
              });
              cards.forEach((c, i) =>
                setTimeout(() => c.classList.add('is-flicker'), 110 * i + 300)
              );
            }
          });
        },
        { rootMargin: '0px 0px -15% 0px' }
      );
      io.observe(scope);
      observers.push(io);
    });
    return () => observers.forEach((io) => io.disconnect());
  }, []);
}
