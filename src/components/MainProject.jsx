import { Suspense, useRef } from 'react';
import { gsap, useGSAP } from '../gsap.js';
import { prefersReduced } from '../motion.js';

/* ═══════════ CẢNH DỰ ÁN CHÍNH ═══════════
   Máy tính: ghim cả cảnh ~2.6 màn, cuộn = tua tiến độ (progress.current.p 0→1)
   cho cả mô hình 3D lẫn các nhịp chữ. Điện thoại: không ghim, tiến độ chạy theo
   lúc cảnh đi qua màn hình. Reduced-motion: đứng yên ở trạng thái cuối.           */

export default function MainProject({ project, index, Stage, captions = [] }) {
  const root = useRef(null);
  const progress = useRef({ p: prefersReduced ? 1 : 0 });
  const capRef = useRef(null);

  useGSAP(
    () => {
      if (prefersReduced) return;
      const mm = gsap.matchMedia();
      mm.add({ desk: '(min-width: 1025px)', mob: '(max-width: 1024px)' }, (ctx) => {
        const { desk } = ctx.conditions;
        const tl = gsap.timeline({
          defaults: { ease: 'power2.out' },
          scrollTrigger: desk
            ? { trigger: root.current, start: 'top top', end: '+=180%', pin: true, scrub: 0.8, anticipatePin: 1 }
            : { trigger: root.current, start: 'top 75%', end: 'bottom 30%', scrub: 0.6 },
          onUpdate() {
            progress.current.p = this.progress();
            if (capRef.current && captions.length) {
              const i = Math.min(captions.length - 1, Math.floor(Math.max(0, (this.progress() - 0.1) / 0.85) * captions.length));
              const text = `${String(i + 1).padStart(2, '0')} / ${String(captions.length).padStart(2, '0')} · ${captions[i]}`;
              if (capRef.current.textContent !== text) capRef.current.textContent = text;
            }
          },
        });
        // nhịp chữ: tiêu đề → mô tả → huy hiệu → link (rải đều trên toàn đoạn ghim)
        tl.from('.mp__kicker, .mp__title', { yPercent: 60, autoAlpha: 0, stagger: 0.05, duration: 0.12 }, 0)
          .from('.mp__desc', { y: 24, autoAlpha: 0, duration: 0.12 }, 0.08)
          .from('.mp__badge', { scale: 0.6, autoAlpha: 0, stagger: 0.06, duration: 0.1, ease: 'back.out(2)' }, 0.3)
          .from('.mp__links', { y: 14, autoAlpha: 0, duration: 0.08 }, 0.55)
          .to({}, { duration: 0.15 }); // giữ khung cuối một nhịp trước khi nhả ghim
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section className={`mp mp--${project.slug}`} id={project.slug} ref={root}>
      <div className="mp__inner container">
        <div className="mp__text">
          <p className="mp__kicker mono">
            {String(index + 1).padStart(2, '0')} · {project.role} · {project.year}
          </p>
          <h3 className="mp__title">{project.title}</h3>
          <p className="mp__tag">{project.tag}</p>
          <p className="mp__desc">{project.desc}</p>
          <ul className="mp__badges">
            {project.badges.map((b) => <li className="mp__badge" key={b}>{b}</li>)}
          </ul>
          <div className="mp__links">
            {project.links.map((l) => (
              <a key={l.url} className="btn btn--ghost" href={l.url} target="_blank" rel="noopener noreferrer">
                {l.label} <span className="btn__arrow">↗</span>
              </a>
            ))}
          </div>
        </div>
        <div className="mp__stage" aria-hidden="true">
          <Suspense fallback={null}>
            <Stage progress={progress} />
          </Suspense>
          {captions.length > 0 && <p className="mp__caption mono" ref={capRef}>01 / {String(captions.length).padStart(2, '0')} · {captions[0]}</p>}
        </div>
      </div>
    </section>
  );
}
