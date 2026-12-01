import { useEffect, useState } from 'react';

/* Status bar kiểu VS Code — chữ ký "coder" của trang */
export default function StatusBar() {
  const [time, setTime] = useState('');
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const tick = () => {
      setTime(
        new Intl.DateTimeFormat('vi-VN', {
          hour: '2-digit', minute: '2-digit', second: '2-digit',
          timeZone: 'Asia/Ho_Chi_Minh', hour12: false,
        }).format(new Date())
      );
    };
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setPct(max > 0 ? Math.round((window.scrollY / max) * 100) : 0);
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <footer className="statusbar" aria-hidden="true">
      <span className="statusbar__item"><i className="dot-branch"></i>main</span>
      <span className="statusbar__sep"></span>
      <span className="statusbar__item hide-mobile">vũ-nam-hưng/portfolio</span>
      <div className="statusbar__right">
        <span className="statusbar__item hide-mobile"><i className="dot-ok"></i>đang nhận dự án</span>
        <span className="statusbar__sep hide-mobile"></span>
        <span className="statusbar__item">TP.HCM {time}</span>
        <span className="statusbar__sep"></span>
        <span className="statusbar__item">{String(pct).padStart(2, '0')}%</span>
        <span className="statusbar__sep hide-mobile"></span>
        <span className="statusbar__item hide-mobile">VI</span>
      </div>
    </footer>
  );
}
