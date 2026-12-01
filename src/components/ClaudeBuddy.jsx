import { useEffect, useRef, useState } from 'react';
import { gsap } from '../gsap.js';
import { prefersReduced, isTouch } from '../motion.js';

/* ═══════════ CLAWD — bạn thân pixel của trang ═══════════
   Mascot cua cam của Claude Code (pixel-art SVG tự vẽ).
   KHÔNG link đi đâu — chỉ ở đây làm bạn, nhiều emote:
   idle bob · chớp mắt · liếc quanh · vẫy càng · đi bộ (chân
   nhúc nhích khi trôi) · giật mình khi cuộn nhanh · nhảy +
   tim bay khi click · ngủ gật khi bỏ quên.
   Không che nội dung: roam trong rãnh phải / dock trong status bar */

const CONTAINER = 1120;

const CLICK_MSGS = ['hehe ✦', 'cùng code nào!', 'kẹp kẹp ✂', 'yêu bạn 3000 ♥', 'bạn thân của tôi ✦'];

/* Clawd pixel — body + 2 mắt vuông + 2 càng + 4 chân */
function ClawdSVG() {
  return (
    <svg className="buddy__svg" viewBox="0 0 28 20" shapeRendering="crispEdges">
      {/* càng trái/phải */}
      <rect className="buddy__arm buddy__arm--l" x="1" y="5" width="4" height="4" fill="#D97757" />
      <rect className="buddy__arm buddy__arm--r" x="23" y="5" width="4" height="4" fill="#D97757" />
      {/* thân (bo góc pixel bằng 2 rect) */}
      <rect x="6" y="1" width="16" height="12" fill="#D97757" />
      <rect x="5" y="2" width="18" height="10" fill="#D97757" />
      {/* mắt vuông */}
      <g className="buddy__eyes">
        <rect className="buddy__eye" x="9" y="4" width="2.6" height="2.6" fill="#141414" />
        <rect className="buddy__eye" x="16.4" y="4" width="2.6" height="2.6" fill="#141414" />
      </g>
      {/* miệng cười — chỉ hiện khi vui */}
      <path className="buddy__smile" d="M11.5 9.5 Q14 11.4 16.5 9.5" stroke="#141414" strokeWidth="1.1" fill="none" strokeLinecap="round" />
      {/* 4 chân */}
      <g className="buddy__legs">
        <rect className="buddy__leg" x="7" y="13" width="2" height="5" fill="#D97757" />
        <rect className="buddy__leg" x="11" y="13" width="2" height="5" fill="#D97757" />
        <rect className="buddy__leg" x="15" y="13" width="2" height="5" fill="#D97757" />
        <rect className="buddy__leg" x="19" y="13" width="2" height="5" fill="#D97757" />
      </g>
    </svg>
  );
}

export default function ClaudeBuddy({ hidden }) {
  const rootRef = useRef(null);
  const [asleep, setAsleep] = useState(false);
  const [msg, setMsg] = useState('bạn thân của tôi ✦');
  const msgTimer = useRef(null);

  /* Vị trí: roam trong rãnh phải / dock trong status bar */
  useEffect(() => {
    const el = rootRef.current;
    let raf = 0;
    let mode = 'dock';
    let y = window.innerHeight * 0.52;
    let lastScrollY = window.scrollY;
    let vel = 0;
    let surprisedUntil = 0;

    const applyMode = () => {
      const gutter = (window.innerWidth - CONTAINER) / 2;
      mode = gutter >= 90 && !prefersReduced && !isTouch ? 'roam' : 'dock';
      el.classList.toggle('is-dock', mode === 'dock');
      if (mode === 'roam') {
        el.style.left = window.innerWidth - gutter / 2 - 26 + 'px';
        el.style.right = 'auto';
      } else {
        el.style.left = 'auto';
        el.style.top = '';
      }
    };
    applyMode();
    window.addEventListener('resize', applyMode);

    const onScroll = () => {
      const d = window.scrollY - lastScrollY;
      vel += d;
      lastScrollY = window.scrollY;
      // cuộn mạnh → giật mình
      if (Math.abs(d) > 90 && mode === 'roam') surprisedUntil = performance.now() + 650;
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const loop = (now) => {
      if (mode === 'roam') {
        vel *= 0.9;
        const drift = Math.max(-110, Math.min(110, -vel * 0.55));
        const target = window.innerHeight * 0.52 + Math.sin(now / 1700) * 24 + drift;
        const prev = y;
        y += (target - y) * 0.05;
        el.style.top = Math.max(96, Math.min(window.innerHeight - 96, y)) + 'px';
        // đang di chuyển → chân bước
        el.classList.toggle('is-walk', Math.abs(y - prev) > 0.35);
        el.classList.toggle('is-surprised', now < surprisedUntil);
      }
      raf = requestAnimationFrame(loop);
    };
    if (!prefersReduced) raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', applyMode);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  /* Pop-in chào sân + vẫy càng */
  useEffect(() => {
    if (prefersReduced) return;
    const el = rootRef.current;
    const inner = el.querySelector('.buddy__inner');
    gsap.fromTo(inner, { scale: 0 }, { scale: 1, duration: 0.75, delay: 1.6, ease: 'elastic.out(1, 0.55)' });
    setTimeout(() => {
      el.classList.add('is-wave');
      setTimeout(() => el.classList.remove('is-wave'), 1300);
    }, 2450);
  }, []);

  /* Chớp mắt + liếc quanh + thi thoảng vẫy càng + ngủ khi idle */
  useEffect(() => {
    if (prefersReduced) return;
    const el = rootRef.current;
    let blinkT, emoteT, sleepCheck;
    let lastActive = Date.now();

    const blink = () => {
      el.classList.add('is-blink');
      setTimeout(() => el.classList.remove('is-blink'), 140);
      blinkT = setTimeout(blink, 2600 + Math.random() * 3200);
    };
    blinkT = setTimeout(blink, 2200);

    // emote ngẫu nhiên mỗi 7–14s: liếc trái / liếc phải / vẫy càng / nhún
    const randomEmote = () => {
      const pick = Math.random();
      if (pick < 0.3) flash('is-look-l', 900);
      else if (pick < 0.6) flash('is-look-r', 900);
      else if (pick < 0.85) flash('is-wave', 1300);
      else flash('is-hop', 500);
      emoteT = setTimeout(randomEmote, 7000 + Math.random() * 7000);
    };
    const flash = (cls, ms) => {
      el.classList.add(cls);
      setTimeout(() => el.classList.remove(cls), ms);
    };
    emoteT = setTimeout(randomEmote, 6000);

    const wake = () => { lastActive = Date.now(); setAsleep(false); };
    sleepCheck = setInterval(() => {
      if (Date.now() - lastActive > 25000) setAsleep(true);
    }, 3000);
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('mousemove', wake, { passive: true });

    return () => {
      clearTimeout(blinkT); clearTimeout(emoteT); clearInterval(sleepCheck);
      window.removeEventListener('scroll', wake);
      window.removeEventListener('mousemove', wake);
    };
  }, []);

  /* Click: nhảy + tim bay + câu nói ngẫu nhiên (KHÔNG mở link) */
  const onClick = () => {
    const el = rootRef.current;
    setAsleep(false);
    if (!prefersReduced) {
      gsap.to(el.querySelector('.buddy__inner'), {
        keyframes: { y: [0, -14, 0], scaleX: [1, 0.86, 1.06, 1] },
        duration: 0.62,
        ease: 'power1.out',
      });
      // 3 trái tim bay lên
      for (let i = 0; i < 3; i++) {
        const h = document.createElement('span');
        h.className = 'buddy__heart';
        h.textContent = '♥';
        h.style.left = 8 + i * 14 + 'px';
        el.appendChild(h);
        gsap.fromTo(h, { y: -4, x: (i - 1) * 4, opacity: 1 }, {
          y: -34 - Math.random() * 14,
          x: (i - 1) * 12,
          opacity: 0,
          duration: 0.9 + i * 0.15,
          ease: 'power1.out',
          onComplete: () => h.remove(),
        });
      }
    }
    setMsg(CLICK_MSGS[Math.floor(Math.random() * CLICK_MSGS.length)]);
    rootRef.current.classList.add('is-talk');
    clearTimeout(msgTimer.current);
    msgTimer.current = setTimeout(() => {
      rootRef.current?.classList.remove('is-talk');
      setMsg('bạn thân của tôi ✦');
    }, 2600);
  };

  return (
    <button
      className={`buddy ${hidden ? 'is-hidden' : ''} ${asleep ? 'is-sleep' : ''}`}
      ref={rootRef}
      onClick={onClick}
      aria-label="Clawd — bạn thân của tôi"
    >
      <span className="buddy__bubble mono">{msg}</span>
      <span className="buddy__zzz mono" aria-hidden="true">z z</span>
      <span className="buddy__inner">
        <ClawdSVG />
      </span>
    </button>
  );
}
