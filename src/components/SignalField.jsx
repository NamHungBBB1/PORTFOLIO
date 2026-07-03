import { useEffect, useRef } from 'react';
import { prefersReduced, isTouch } from '../motion.js';

/* ═══════════ SIGNAL FIELD — background canvas tương tác ═══════════
   - Lưới chấm nền, sáng dần về đỉnh trang (thay .dotgrid tĩnh)
   - Chấm quanh chuột sáng xanh + ~vùng lõi hiện ký tự "giải mã"
   - Click: sóng gợn lan qua lưới
   - Gói tín hiệu ambient chạy dọc hàng/cột mỗi 4–7s
   - Parallax nhẹ theo cuộn · DPR cap 1.5 · pause khi tab ẩn        */

const GLYPHS = '01#$>_/*';

export default function SignalField() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const DPR = Math.min(window.devicePixelRatio || 1, 1.5);
    const STEP = isTouch ? 34 : 26;
    const CURSOR_R = 130;
    const GLYPH_R = 48;

    let W = 0, H = 0;
    let mx = -9999, my = -9999;      // vị trí lerp
    let tx = -9999, ty = -9999;      // vị trí thật
    let scrollOff = 0;
    let ripples = [];                 // {x, y, t0}
    let packet = null;                // {axis, line, t0, dur, dir}
    let nextPacketAt = performance.now() + 3500;
    let raf = 0;
    let running = false;

    const resize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W * DPR;
      canvas.height = H * DPR;
      canvas.style.width = W + 'px';
      canvas.style.height = H + 'px';
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    };

    /* alpha nền theo y — sáng ở đỉnh, mờ dần xuống (giữ look mask cũ) */
    const baseAlpha = (y) => 0.018 + 0.05 * Math.max(0, 1 - y / (H * 0.85));

    const hash = (i, j) => ((i * 73856093) ^ (j * 19349663)) >>> 0;

    const drawFrame = (now) => {
      ctx.clearRect(0, 0, W, H);
      ctx.font = '10px "Geist Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const oy = -(scrollOff % STEP);
      const cols = Math.ceil(W / STEP) + 1;
      const rows = Math.ceil(H / STEP) + 2;

      // packet hiện tại (nếu có)
      let pk = null;
      if (packet) {
        const t = (now - packet.t0) / packet.dur;
        if (t >= 1) packet = null;
        else pk = { ...packet, t };
      }

      // dọn ripple hết hạn
      ripples = ripples.filter((r) => now - r.t0 < 1200);

      for (let j = 0; j < rows; j++) {
        const y = j * STEP + oy;
        for (let i = 0; i < cols; i++) {
          const x = i * STEP;
          let a = baseAlpha(y);
          let accent = 0; // 0 = trắng, 1 = xanh accent
          let r = 1;

          // ── vùng chuột
          const dx = x - mx, dy = y - my;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < CURSOR_R) {
            const t = 1 - d / CURSOR_R;
            a += t * t * 0.55;
            accent = Math.max(accent, t);
            r = 1 + t * 1.1;
            if (d < GLYPH_R && !isTouch) {
              // ký tự giải mã — đổi mỗi 120ms, ổn định theo ô
              const g = GLYPHS[(hash(i, j) + Math.floor(now / 120)) % GLYPHS.length];
              ctx.fillStyle = `rgba(110, 175, 255, ${0.35 + t * 0.5})`;
              ctx.fillText(g, x, y);
              continue;
            }
          }

          // ── sóng click
          for (const rp of ripples) {
            const age = now - rp.t0;
            const rad = age * 0.6;
            const dd = Math.abs(Math.hypot(x - rp.x, y - rp.y) - rad);
            if (dd < 34) {
              const k = (1 - dd / 34) * (1 - age / 1200);
              a += k * 0.5;
              accent = Math.max(accent, k);
              r = Math.max(r, 1 + k * 0.9);
            }
          }

          // ── gói tín hiệu
          if (pk) {
            const lineCoord = pk.axis === 'h' ? y : x;
            const lineTarget = pk.line * STEP + (pk.axis === 'h' ? oy : 0);
            if (Math.abs(lineCoord - lineTarget) < 2) {
              const span = (pk.axis === 'h' ? W : H) + 80;
              const head = pk.dir > 0 ? pk.t * span - 40 : span - pk.t * span - 40;
              const pos = pk.axis === 'h' ? x : y;
              const behind = pk.dir > 0 ? head - pos : pos - head;
              if (behind >= 0 && behind < STEP * 3.2) {
                const k = 1 - behind / (STEP * 3.2);
                a += k * 0.55;
                accent = Math.max(accent, k * 0.9);
                r = Math.max(r, 1 + k);
              }
            }
          }

          if (a <= 0.004) continue;
          const cr = Math.round(255 - (255 - 59) * accent);
          const cg = Math.round(255 - (255 - 150) * accent);
          const cb = 255;
          ctx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${Math.min(a, 0.95)})`;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const loop = (now) => {
      mx += (tx - mx) * 0.12;
      my += (ty - my) * 0.12;
      scrollOff = window.scrollY * 0.06;

      if (!packet && now >= nextPacketAt) {
        const axis = Math.random() < 0.6 ? 'h' : 'v';
        const max = axis === 'h' ? Math.floor(H / STEP) : Math.floor(W / STEP);
        packet = {
          axis,
          line: 1 + Math.floor(Math.random() * (max - 2)),
          t0: now,
          dur: 1300 + Math.random() * 600,
          dir: Math.random() < 0.5 ? 1 : -1,
        };
        nextPacketAt = now + 4000 + Math.random() * 3000;
      }

      drawFrame(now);
      raf = requestAnimationFrame(loop);
    };

    resize();
    window.addEventListener('resize', resize);

    if (prefersReduced) {
      // 1 frame tĩnh — không animation
      mx = my = -9999;
      drawFrame(0);
      return () => window.removeEventListener('resize', resize);
    }

    const onMove = (e) => { tx = e.clientX; ty = e.clientY; };
    const onLeave = () => { tx = -9999; ty = -9999; };
    const onClick = (e) => {
      if (ripples.length < 3) ripples.push({ x: e.clientX, y: e.clientY, t0: performance.now() });
    };
    const onVisibility = () => {
      if (document.hidden) { cancelAnimationFrame(raf); running = false; }
      else if (!running) { running = true; raf = requestAnimationFrame(loop); }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);
    window.addEventListener('click', onClick);
    document.addEventListener('visibilitychange', onVisibility);
    running = true;
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('click', onClick);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return <canvas className="signalfield" ref={ref} aria-hidden="true"></canvas>;
}
