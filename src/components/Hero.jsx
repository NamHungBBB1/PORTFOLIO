import { Suspense, lazy, useRef } from 'react';
import { gsap, SplitText, useGSAP } from '../gsap.js';
import { prefersReduced } from '../motion.js';

const ClawdVoxel = lazy(() => import('./three/ClawdVoxel.jsx'));

export default function Hero({ ready, delay }) {
  const rootRef = useRef(null);
  const progress = useRef({ assemble: 0, scroll: 0 });

  useGSAP(
    () => {
      if (!ready) return;
      if (prefersReduced) {
        gsap.set('[data-reveal], .hero__title, .hero__prompt, .hero__label', { autoAlpha: 1 });
        progress.current.assemble = 1;
        return;
      }
      const split = SplitText.create('.hero__title .line', { type: 'words,chars', mask: 'chars' });
      const tl = gsap.timeline({ delay });
      tl.set('.hero__title, .hero__label, .hero__prompt', { autoAlpha: 1 })
        .from('.hero__label', { scrambleText: { text: ' ', chars: '01#$>_/*', speed: 0.6 }, duration: 0.9 })
        .from(split.chars, { yPercent: 115, duration: 1.1, ease: 'expo.out', stagger: 0.028 }, '<0.1')
        // Clawd ráp từ các khối voxel tán loạn, chạy song song với tên
        .to(progress.current, { assemble: 1, duration: 2.2, ease: 'expo.inOut' }, '<')
        .from('.hero__typed', { scrambleText: { text: ' ', chars: 'upperAndLowerCase', speed: 0.5 }, duration: 1.2 }, '-=1.4')
        // fromTo: CSS đang ẩn sẵn (chống chớp) nên phải nêu rõ đích autoAlpha 1
        .fromTo('[data-reveal]', { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, stagger: 0.09, duration: 0.7 }, '-=0.8');

      // Cuộn khỏi hero: Clawd tách khối dần + chữ lùi ra sau
      gsap.to(progress.current, {
        scroll: 1,
        ease: 'none',
        scrollTrigger: { trigger: rootRef.current, start: 'top top', end: 'bottom top', scrub: 0.6 },
      });
      gsap.to('.hero__content', {
        yPercent: -18,
        autoAlpha: 0.15,
        ease: 'none',
        scrollTrigger: { trigger: rootRef.current, start: 'top top', end: 'bottom top', scrub: true },
      });
    },
    { scope: rootRef, dependencies: [ready, delay] }
  );

  return (
    <section className="hero" id="top" ref={rootRef}>
      <div className="hero__content">
        <p className="label hero__label">PORTFOLIO — 2026 · TP.HCM</p>
        <h1 className="hero__title">
          <span className="line hero__line1">Vũ Nam Hưng</span>
          <em className="line hero__line2">làm sản phẩm chạy thật.</em>
        </h1>
        <p className="hero__prompt">
          <span className="dollar">$</span>{' '}
          <span className="hero__typed">whoami → Full-stack Developer · nhận dự án</span>
        </p>
        <p className="hero__desc" data-reveal>
          Nhận làm hết: hệ thống, app, website, máy chủ, tới lúc sản phẩm lên store.
          Làm cùng AI để đi nhanh mà vẫn kiểm được từng phần.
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
      <div className="hero__stage" aria-hidden="true">
        <Suspense fallback={null}>
          <ClawdVoxel progress={progress} />
        </Suspense>
      </div>
    </section>
  );
}
