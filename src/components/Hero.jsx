import { Suspense, lazy, useEffect, useRef } from 'react';
import { animate, steps, scrambleText } from 'animejs';
import { prefersReduced } from '../motion.js';

const Hero3D = lazy(() => import('./Hero3D.jsx'));

export default function Hero({ ready, delay }) {
  const rootRef = useRef(null);

  /* Entrance kiểu terminal: label gõ vào → tên decode → prompt gõ lệnh → stdout */
  useEffect(() => {
    if (!ready) return;
    const scope = rootRef.current;
    const label = scope.querySelector('.hero__label');
    const line1 = scope.querySelector('.hero__line1');
    const line2 = scope.querySelector('.hero__line2');
    const typed = scope.querySelector('.hero__typed');
    const items = scope.querySelectorAll('[data-reveal]');

    if (prefersReduced) {
      items.forEach((el) => { el.style.opacity = '1'; el.style.transform = 'none'; });
      return;
    }
    const ms = delay * 1000;
    animate(label, {
      textContent: scrambleText({ override: '', from: 'left', cursor: true, revealRate: 55, delay: ms }),
    });
    animate(line1, {
      textContent: scrambleText({ cursor: '▌', revealRate: 24, delay: ms + 120 }),
    });
    animate(line2, {
      textContent: scrambleText({ cursor: '▌', revealRate: 26, delay: ms + 320 }),
    });
    animate(typed, {
      textContent: scrambleText({ override: '', from: 'left', cursor: '▌', revealRate: 22, delay: ms + 650 }),
    });
    animate(items, {
      opacity: [0, 1],
      translateY: [7, 0],
      duration: 240,
      ease: steps(3),
      delay: (_, i) => ms + 950 + i * 90,
    });
  }, [ready, delay]);

  return (
    <section className="hero" id="top" ref={rootRef}>
      <div className="hero__content">
        <p className="label hero__label">PORTFOLIO — 2026 · VIỆT NAM</p>
        <h1 className="hero__title">
          <span className="hero__line1">Vũ Nam Hưng</span>
          <em className="hero__line2">thiết kế &amp; code.</em>
        </h1>
        <p className="hero__prompt">
          <span className="dollar">$</span>{' '}
          <span className="hero__typed">whoami → Web Designer &amp; Front-end Developer</span>
        </p>
        <p className="hero__desc" data-reveal>
          Mình đưa giao diện từ bản vẽ Photoshop lên trình duyệt —
          chỉn chu từng pixel, chạy thật từng dòng code.
        </p>
        <div className="hero__actions" data-reveal>
          <a href="#du-an" className="btn btn--primary">
            Xem dự án <span className="btn__arrow">→</span>
          </a>
          <a href="#lien-he" className="btn btn--ghost">Liên hệ</a>
        </div>
        <p className="hero__hint mono" data-reveal>
          Mẹo: nhấn <kbd>⌘</kbd><kbd>K</kbd> (hoặc <kbd>Ctrl</kbd><kbd>K</kbd>) để điều hướng nhanh
        </p>
      </div>
      <div className="hero__3d" aria-hidden="true">
        {!prefersReduced && (
          <Suspense fallback={null}>
            <Hero3D />
          </Suspense>
        )}
      </div>
    </section>
  );
}
