import { useEffect } from 'react';
import { gsap, ScrollTrigger } from './gsap.js';
import { prefersReduced } from './motion.js';

/* ═══════════ REVEAL KIỂU TERMINAL (GSAP) ═══════════
   Mỗi .section vào màn hình một lần:
   - tiêu đề + [data-scramble]: giải mã chữ (ScrambleText, có caret)
   - ghi chú mono: gõ từ trái như stdin
   - item [data-reveal]: bật lên như stdout (ease steps)
   - project card: wipe clip-path từ trên xuống + nháy CRT            */
const NOISE = '01#$>_/*';

export function useReveals() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set('[data-reveal]', { opacity: 1, y: 0 });
        return;
      }
      gsap.utils.toArray('.section').forEach((scope) => {
        const q = gsap.utils.selector(scope);
        const items = q('[data-reveal]:not(.project-card)');
        const cards = q('.project-card[data-reveal]');
        ScrollTrigger.create({
          trigger: scope,
          start: 'top 85%',
          once: true,
          onEnter: () => {
            q('.section__title, [data-scramble]').forEach((el, i) => {
              gsap.to(el, { duration: 1, delay: i * 0.16, scrambleText: { text: el.textContent, chars: NOISE, revealDelay: 0.2, speed: 0.5 } });
            });
            q('.section__note').forEach((el) => {
              gsap.from(el, { duration: 0.8, scrambleText: { text: '', chars: NOISE } });
            });
            if (items.length) {
              gsap.fromTo(items, { opacity: 0, y: 7 }, { opacity: 1, y: 0, duration: 0.24, ease: 'steps(3)', stagger: 0.065 });
            }
            if (cards.length) {
              gsap.fromTo(cards, { opacity: 0, clipPath: 'inset(0 0 100% 0)' }, {
                opacity: 1, clipPath: 'inset(0 0 0% 0)', duration: 0.52, ease: 'power4.out', stagger: 0.11,
                onComplete() { this.targets().forEach((c) => c.classList.add('is-flicker')); },
              });
            }
          },
        });
      });
    });
    return () => ctx.revert();
  }, []);
}
