import { useEffect, useRef } from 'react';
import { prefersReduced } from '../motion.js';
import CodeBlock from './CodeBlock.jsx';

function Stat({ value, suffix, label }) {
  const numRef = useRef(null);

  useEffect(() => {
    const el = numRef.current;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          observer.unobserve(el);
          if (prefersReduced) { el.textContent = String(value).padStart(2, '0'); return; }
          const t0 = performance.now(), dur = 1100;
          const step = (t) => {
            const p = Math.min((t - t0) / dur, 1);
            el.textContent = String(Math.floor(value * (1 - Math.pow(1 - p, 4)))).padStart(2, '0');
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        });
      },
      { threshold: 0.6 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div className="stat" data-reveal>
      <span className="stat__num" data-suffix={suffix} ref={numRef}>00</span>
      <span className="stat__label">{label}</span>
    </div>
  );
}

export default function About() {
  return (
    <section className="section about" id="gioi-thieu">
      <div className="container">
        <div className="section__head">
          <span className="section__index">001</span>
          <h2 className="section__title">Giới thiệu</h2>
          <span className="section__note mono">./about.md</span>
        </div>
        <div className="about__grid">
          <div className="about__text">
            <p className="about__lead" data-reveal>
              Xin chào — mình là <strong>Vũ Nam Hưng</strong>. Mình thích thứ giao diện
              <span className="hl"> đẹp một cách có chủ đích</span>: rõ ràng, chính xác, dùng được.
            </p>
            <p data-reveal>
              Xuất phát từ thiết kế đồ hoạ với Photoshop — dựng hoàn chỉnh hệ thống giao diện
              e-commerce từ trang chủ đến giỏ hàng — mình tiến sang front-end để tự tay đưa
              những bản thiết kế đó lên trình duyệt.
            </p>
            <p data-reveal>
              Chính website này là một ví dụ: React + Three.js + anime.js v4 + Lenis + cmdk,
              không template, không page builder.
            </p>
            <div className="about__stats">
              <Stat value={9} suffix="+" label="Dự án hoàn thành" />
              <Stat value={30} suffix="+" label="Trang giao diện" />
              <Stat value={2} suffix="" label="Website đang chạy thật" />
            </div>
          </div>
          <CodeBlock />
        </div>
      </div>
    </section>
  );
}
