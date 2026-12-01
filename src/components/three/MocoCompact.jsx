import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { prefersReduced, isTouch } from '../../motion.js';

/* ═══════════ HỘP PHẤN MOCO ═══════════
   Lấy nguyên từ landing moco.com.vn (mục "hộp phấn 3D"):
   gương sống (bản đồ tiệm toả sóng + giờ trống + vệt loé), bụi phấn, thỏ voxel đúng từng ô pixel bản 2D, chớp mắt.
   Khác bản gốc duy nhất: độ mở nắp `mo` lấy từ tiến độ cuộn của portfolio (progress.current.p). */

const smooth = THREE.MathUtils.smoothstep;

const THO = {"pts":[[4,1,"B"],[5,1,"B"],[4,2,"B"],[5,2,"B"],[4,3,"B"],[5,3,"E"],[4,4,"B"],[5,4,"E"],[4,5,"B"],[5,5,"E"],[4,6,"B"],[5,6,"B"],[10,1,"B"],[11,1,"B"],[10,2,"B"],[11,2,"B"],[10,3,"E"],[11,3,"B"],[10,4,"E"],[11,4,"B"],[10,5,"E"],[11,5,"B"],[10,6,"B"],[11,6,"B"],[2,7,"B"],[2,8,"B"],[2,9,"B"],[2,10,"B"],[2,11,"B"],[2,12,"B"],[3,6,"B"],[3,7,"B"],[3,8,"B"],[3,9,"B"],[3,10,"B"],[3,11,"P"],[3,12,"B"],[3,13,"S"],[4,7,"B"],[4,8,"B"],[4,9,"B"],[4,10,"B"],[4,11,"P"],[4,12,"B"],[4,13,"S"],[5,7,"B"],[5,8,"B"],[5,9,"K"],[5,10,"K"],[5,11,"B"],[5,12,"B"],[5,13,"S"],[6,6,"B"],[6,7,"B"],[6,8,"B"],[6,9,"B"],[6,10,"B"],[6,11,"B"],[6,12,"B"],[6,13,"S"],[7,6,"B"],[7,7,"B"],[7,8,"B"],[7,9,"B"],[7,10,"B"],[7,11,"B"],[7,12,"B"],[7,13,"S"],[8,6,"B"],[8,7,"B"],[8,8,"B"],[8,9,"B"],[8,10,"B"],[8,11,"B"],[8,12,"B"],[8,13,"S"],[9,6,"B"],[9,7,"B"],[9,8,"B"],[9,9,"B"],[9,10,"B"],[9,11,"B"],[9,12,"B"],[9,13,"S"],[10,7,"B"],[10,8,"B"],[10,9,"K"],[10,10,"K"],[10,11,"B"],[10,12,"B"],[10,13,"S"],[11,7,"B"],[11,8,"B"],[11,9,"B"],[11,10,"B"],[11,11,"P"],[11,12,"B"],[11,13,"S"],[12,6,"B"],[12,7,"B"],[12,8,"B"],[12,9,"B"],[12,10,"B"],[12,11,"P"],[12,12,"B"],[12,13,"S"],[13,7,"B"],[13,8,"B"],[13,9,"B"],[13,10,"B"],[13,11,"B"],[13,12,"B"],[4,14,"S"],[5,14,"S"],[10,14,"S"],[11,14,"S"]],"pal":{"S":"#EDBFAA","E":"#F4A3AA","B":"#F8E1D4","K":"#3A2723","P":"#F0828E"}};

function build(canvas, progress) {
  const dt = isTouch;
  const giam = prefersReduced;
  const hop = { mo: 0, nghieng: 0, xoay: 0 };

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(dt ? 36 : 30, 1, 0.1, 50);

  scene.add(new THREE.HemisphereLight(0xfff4ec, 0xc98169, 1.6));
  const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(-3, 5, 4); scene.add(key);
  const rim = new THREE.DirectionalLight(0xffe0d0, 1.2); rim.position.set(4, 2, -3); scene.add(rim);

  const kem = new THREE.MeshStandardMaterial({ color: 0xfbf3ec, roughness: 0.38, metalness: 0.08 });
  const vienNau = new THREE.MeshStandardMaterial({ color: 0xe9d6c9, roughness: 0.5 });
  const phan = new THREE.MeshStandardMaterial({ color: 0xe8a28a, roughness: 0.95 });
  const khay = new THREE.MeshStandardMaterial({ color: 0xc98169, roughness: 0.7 });

  // mặt gương sống: bản đồ trôi nhẹ, chấm tiệm toả sóng, nhãn giờ trống, vệt sáng loé chéo
  const c2 = document.createElement('canvas'); c2.width = c2.height = 512;
  const g = c2.getContext('2d');
  const TIEM = [[180, 210, '15:30'], [330, 165, '16:00'], [262, 338, '17:15'], [385, 292, '14:45']];
  const veGuong = (k, t = 0) => {
    g.save();
    g.fillStyle = '#f7e8df'; g.fillRect(0, 0, 512, 512);
    g.globalAlpha = k;
    const dx = Math.sin(t * 0.25) * 10, dy = Math.cos(t * 0.2) * 8;
    g.translate(dx, dy);
    g.strokeStyle = '#ecd6c9'; g.lineCap = 'round';
    [[[-20, 190], [540, 110], 22], [[80, 540], [440, -20], 18], [[-20, 340], [540, 372], 14], [[150, -20], [210, 540], 10]].forEach(([[x1, y1], [x2, y2], w]) => { g.lineWidth = w; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); });
    g.fillStyle = '#efd9cc'; g.beginPath(); g.ellipse(400, 420, 70, 40, -0.3, 0, 7); g.fill();
    TIEM.forEach(([x, y, gio], i) => {
      const pha = ((t * 0.55 + i * 0.27) % 1);
      g.strokeStyle = `rgba(232,162,138,${(1 - pha) * 0.8})`; g.lineWidth = 4;
      g.beginPath(); g.arc(x, y, 22 + pha * 46, 0, 7); g.stroke();
      g.fillStyle = i === 0 ? '#3a2723' : '#e8a28a'; g.beginPath(); g.arc(x, y, 22, 0, 7); g.fill();
      g.fillStyle = '#fbf3ec'; g.beginPath(); g.arc(x, y, 8, 0, 7); g.fill();
      const hien = Math.min(1, Math.max(0, (k - 0.3) * 2 - i * 0.15));
      if (hien > 0) {
        g.globalAlpha = k * hien;
        g.fillStyle = '#fbf3ec'; g.beginPath(); g.roundRect(x + 28, y - 40, 92, 40, 20); g.fill();
        g.fillStyle = '#3a2723'; g.font = '600 24px Jost, Geist, sans-serif'; g.fillText(gio, x + 44, y - 12);
        g.globalAlpha = k;
      }
    });
    const tho = 1 + Math.sin(t * 2.2) * 0.18;
    g.fillStyle = 'rgba(58,39,35,.18)'; g.beginPath(); g.arc(256, 256, 26 * tho, 0, 7); g.fill();
    g.fillStyle = '#3a2723'; g.beginPath(); g.arc(256, 256, 12, 0, 7); g.fill();
    g.restore();
    const q = (t % 4.5) / 1.1;
    if (k > 0 && q < 1) {
      const xx = -200 + q * 900;
      g.save(); g.globalAlpha = 0.55 * Math.sin(q * Math.PI) * k; g.fillStyle = '#ffffff';
      g.translate(xx, 0); g.rotate(0.5); g.fillRect(0, -200, 46, 900); g.fillRect(70, -200, 14, 900); g.restore();
    }
  };
  veGuong(0);
  const texGuong = new THREE.CanvasTexture(c2); texGuong.colorSpace = THREE.SRGBColorSpace;
  const guong = new THREE.MeshStandardMaterial({ map: texGuong, roughness: 0.12, metalness: 0.15, emissive: 0xffffff, emissiveIntensity: 0 });

  const H = 0.28, R = 1;
  const goc = new THREE.Group(); scene.add(goc);
  goc.add(new THREE.Mesh(new THREE.CylinderGeometry(R, R * 0.98, H, 96), kem));
  const vanh = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.9, R * 0.9, 0.02, 96), khay); vanh.position.y = H / 2 + 0.005; goc.add(vanh);
  const oPhan = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.82, R * 0.82, 0.03, 96), phan); oPhan.position.y = H / 2 + 0.012; goc.add(oPhan);
  const banLe = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.5, 24), vienNau); banLe.rotation.z = Math.PI / 2; banLe.position.set(0, H / 2, -R); goc.add(banLe);
  const truc = new THREE.Group(); truc.position.set(0, H / 2, -R); goc.add(truc);
  const nap = new THREE.Mesh(new THREE.CylinderGeometry(R, R, 0.22, 96), kem); nap.position.set(0, 0.11, R); truc.add(nap);
  const matGuong = new THREE.Mesh(new THREE.CircleGeometry(R * 0.84, 96), guong); matGuong.rotation.x = Math.PI / 2; matGuong.position.set(0, -0.001, R); truc.add(matGuong);
  const vienGuong = new THREE.Mesh(new THREE.RingGeometry(R * 0.84, R * 0.9, 96), vienNau); vienGuong.rotation.x = Math.PI / 2; vienGuong.position.set(0, -0.002, R); truc.add(vienGuong);

  // bụi phấn
  const nHat = dt ? 60 : 140, pos = new Float32Array(nHat * 3);
  for (let i = 0; i < nHat; i++) { pos[i * 3] = (Math.random() - .5) * 3.4; pos[i * 3 + 1] = Math.random() * 2.2 - .2; pos[i * 3 + 2] = (Math.random() - .5) * 3; }
  const hatGeo = new THREE.BufferGeometry(); hatGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const hat = new THREE.Points(hatGeo, new THREE.PointsMaterial({ color: 0xfff2ea, size: 0.03, transparent: true, opacity: 0.85, depthWrite: false }));
  goc.add(hat);

  // bé thỏ voxel (đúng từng ô pixel của bản 2D, đắp dày 4 lớp)
  const v = 0.085, SAU = 4, mau = new THREE.Color();
  const tho = new THREE.Group(); tho.position.set(0, H / 2 + 0.03, 0.18); goc.add(tho);
  const khoi = new THREE.InstancedMesh(new THREE.BoxGeometry(v * 0.97, v * 0.97, v * 0.97), new THREE.MeshStandardMaterial({ roughness: 0.55, metalness: 0 }), THO.pts.length * SAU);
  const m4 = new THREE.Matrix4(); let n = 0; const matTruoc = {};
  THO.pts.forEach(([x, y, k]) => {
    for (let z = 0; z < SAU; z++) {
      m4.makeTranslation((x - 7.5) * v, (14 - y) * v + v / 2, (z - (SAU - 1) / 2) * v + (z === SAU - 1 && k === 'K' ? v * 0.15 : 0));
      khoi.setMatrixAt(n, m4);
      const mat = (z === SAU - 1 || z === 0) ? k : (k === 'S' ? 'S' : 'B');
      khoi.setColorAt(n, mau.set(THO.pal[mat]));
      if (z === SAU - 1) matTruoc[x + ',' + y] = n;
      n++;
    }
  });
  khoi.instanceColor.needsUpdate = true; tho.add(khoi);
  tho.scale.setScalar(0.001);
  const doiMau = (xy, k) => { const i = matTruoc[xy]; if (i === undefined) return; khoi.setColorAt(i, mau.set(THO.pal[k])); };
  const chop = (nham) => { ['5,9', '10,9'].forEach(xy => doiMau(xy, nham ? 'B' : 'K')); ['4,10', '11,10'].forEach(xy => doiMau(xy, nham ? 'K' : 'B')); khoi.instanceColor.needsUpdate = true; };
  let lanChop = 0;

  const coGian = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(coGian); ro.observe(canvas); coGian();

  let lanVeGuong = -1, khung = 0;
  const t0 = performance.now();
  const veHop = () => {
    const t = (performance.now() - t0) / 1000;
    hop.mo = giam ? 1 : smooth(progress.current.p, 0.1, 0.62);   // ← nối với tiến độ cuộn portfolio
    const m = hop.mo;
    truc.rotation.x = -m * THREE.MathUtils.degToRad(108);
    cam.position.set(Math.sin(hop.xoay) * 0.5, THREE.MathUtils.lerp(3.4, 2.4, m), THREE.MathUtils.lerp(6.2, 6.4, m));
    cam.lookAt(0, THREE.MathUtils.lerp(0.1, 0.8, m), 0);
    goc.rotation.y = (giam ? 0.5 : Math.sin(t * 0.35) * 0.25 + 0.5) * (1 - m) + hop.nghieng * 0.35;
    goc.rotation.x = hop.nghieng * 0.08;
    guong.emissiveIntensity = Math.max(0, 1 - Math.abs(m - 0.92) * 9) * 0.6;
    const k = THREE.MathUtils.clamp((m - 0.55) / 0.4, 0, 1);
    if (k > 0 && !giam) { if ((khung = (khung + 1) % 2) === 0) { veGuong(k, t); texGuong.needsUpdate = true; } lanVeGuong = k; }
    else if (k !== lanVeGuong) { veGuong(k, 0); texGuong.needsUpdate = true; lanVeGuong = k; }
    if (!giam) { const p = hatGeo.attributes.position; for (let i = 0; i < nHat; i++) { let y = p.getY(i) + 0.0015; if (y > 2) y = -0.2; p.setY(i, y); } p.needsUpdate = true; }
    hat.material.opacity = 0.35 + m * 0.5;
    const a = THREE.MathUtils.clamp((m - 0.5) / 0.4, 0, 1), c1 = 1.70158, c3 = c1 + 1;
    const nay = a === 0 ? 0 : 1 + c3 * Math.pow(a - 1, 3) + c1 * Math.pow(a - 1, 2);
    tho.scale.setScalar(Math.max(0.001, nay));
    tho.position.y = H / 2 + 0.03 - (1 - a) * 0.45 + (giam ? 0 : Math.abs(Math.sin(t * 2.6)) * 0.035 * a);
    tho.rotation.y = -goc.rotation.y * 0.6 + (giam ? 0 : Math.sin(t * 0.8) * 0.12);
    if (!giam && a > 0.9) { const pha = (t % 3.6); const nham = pha < 0.14; if (nham !== (lanChop === 1)) { chop(nham); lanChop = nham ? 1 : 0; } }
    renderer.render(scene, cam);
  };

  let dangVe = false, raf = 0;
  const vong = () => { veHop(); raf = dangVe ? requestAnimationFrame(vong) : 0; };
  const io = new IntersectionObserver(([e]) => { dangVe = e.isIntersecting; if (dangVe && !raf) raf = requestAnimationFrame(vong); }, { rootMargin: '150px' });
  io.observe(canvas);
  veHop();

  const onMove = (e) => { hop.nghieng = (e.clientX / innerWidth - 0.5) * 2; hop.xoay = (e.clientY / innerHeight - 0.5) * 0.6; };
  if (!dt && !giam) addEventListener('pointermove', onMove, { passive: true });

  return () => {
    dangVe = false; cancelAnimationFrame(raf);
    io.disconnect(); ro.disconnect();
    removeEventListener('pointermove', onMove);
    scene.traverse((o) => { o.geometry?.dispose(); (Array.isArray(o.material) ? o.material : [o.material]).forEach((mt) => mt?.dispose()); });
    texGuong.dispose(); renderer.dispose();
  };
}

export default function MocoCompact({ progress }) {
  const ref = useRef(null);
  useEffect(() => {
    let dispose = () => {};
    try { dispose = build(ref.current, progress); } catch { /* không có WebGL: để trống khung */ }
    return () => dispose();
  }, [progress]);
  return (
    <div className="scene-canvas">
      <canvas ref={ref} style={{ width: '100%', height: '100%', display: 'block' }} />
    </div>
  );
}
