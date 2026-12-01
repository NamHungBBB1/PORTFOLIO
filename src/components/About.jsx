import { useEffect, useRef } from 'react';
import { prefersReduced } from '../motion.js';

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
              Xin chào, mình là <strong>Vũ Nam Hưng</strong>, sinh viên Kỹ thuật phần mềm năm cuối.
              Mình nhận làm <span className="hl">trọn một sản phẩm</span>: nghiệp vụ, hệ thống, app, web, tới lúc chạy thật.
            </p>
            <p data-reveal>
              Các dự án đã support: Kidz Economy (giải Xuất sắc, đã lên App Store) và Moco (đang phát triển).
              Mỗi dự án mình làm hết từ đầu tới cuối, không bỏ dở giữa chừng.
            </p>
            <p data-reveal>
              Mình làm cùng AI như một đội: AI làm phần lặp lại, mình giữ thiết kế,
              nghiệp vụ và kiểm từng thứ trước khi bàn giao.
            </p>
          </div>
          <div className="about__stats">
            <Stat value={1} suffix="" label="App live trên App Store" />
            <Stat value={4} suffix="" label="Website đang chạy" />
            <Stat value={2} suffix="" label="Dự án đã support trọn gói" />
          </div>
        </div>
      </div>
    </section>
  );
}
