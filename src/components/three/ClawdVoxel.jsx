import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { isTouch } from '../../motion.js';

/* ═══════════ CLAWD VOXEL ═══════════
   Dựng từ đúng lưới pixel của Clawd 2D (ClaudeBuddy, viewBox 28×20), đùn thành khối.
   progress.current.assemble 0→1: các khối bay từ chỗ tán loạn về đúng vị trí (GSAP điều khiển).
   progress.current.scroll   0→1: cuộn khỏi hero thì Clawd tách khối dần.
   Chỉ giữ khối ở VỎ (bỏ ruột) cho nhẹ.                                            */

const ORANGE = '#D97757';
const INK = '#141414';

function buildVoxels() {
  const cells = new Map(); // "x,y,z" -> color
  const put = (x0, x1, y0, y1, z0, z1, color) => {
    for (let x = x0; x <= x1; x++)
      for (let y = y0; y <= y1; y++)
        for (let z = z0; z <= z1; z++) cells.set(`${x},${y},${z}`, color);
  };
  put(6, 21, 1, 12, 0, 5, ORANGE);   // thân
  put(5, 22, 2, 11, 0, 5, ORANGE);
  put(1, 4, 5, 8, 1, 4, ORANGE);     // càng trái
  put(23, 26, 5, 8, 1, 4, ORANGE);   // càng phải
  for (const lx of [7, 11, 15, 19]) {  // 4 chân, mỗi chân 2 hàng trước/sau
    put(lx, lx + 1, 13, 17, 0, 1, ORANGE);
    put(lx, lx + 1, 13, 17, 4, 5, ORANGE);
  }
  // mắt: tô đen lớp mặt trước, lõm vào 1 khối
  for (const ex of [9, 17]) put(ex, ex + 1, 4, 6, 5, 5, INK);

  const list = [];
  const has = (x, y, z) => cells.has(`${x},${y},${z}`);
  for (const [key, color] of cells) {
    const [x, y, z] = key.split(',').map(Number);
    const inner = has(x + 1, y, z) && has(x - 1, y, z) && has(x, y + 1, z) && has(x, y - 1, z) && has(x, y, z + 1) && has(x, y, z - 1);
    if (inner) continue;
    list.push({ x, y, z, color, eye: color === INK, arm: x >= 23 ? 1 : 0 });
  }
  return list;
}

const ease = (t) => 1 - Math.pow(1 - t, 3);
const SHOULDER = { x: (22.5 - 13.5) * 0.16, y: -(6.5 - 9) * 0.16 };
const backOut = (t) => { const c = 1.6; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };

function Clawd({ progress, wave }) {
  const mesh = useRef();
  const group = useRef();
  const pointer = useRef({ x: 0, y: 0 });
  const voxels = useMemo(buildVoxels, []);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  // vị trí đích (căn giữa) + điểm xuất phát tán loạn + độ trễ ráp theo chiều cao
  const data = useMemo(() => {
    const rnd = mulberry(7);
    return voxels.map((v) => {
      const target = new THREE.Vector3(v.x - 13.5, -(v.y - 9), v.z - 2.5).multiplyScalar(0.16);
      const dir = target.clone().normalize();
      const start = new THREE.Vector3((rnd() - 0.5) * 9, (rnd() - 0.5) * 7 + 2.5, (rnd() - 0.5) * 6 - 2);
      return {
        target, start, dir,
        spin: new THREE.Euler(rnd() * 6, rnd() * 6, rnd() * 6),
        delay: (17 - v.y) / 17 * 0.45 + rnd() * 0.25,  // chân ráp trước, đầu ráp sau
        eye: v.eye,
        arm: v.arm,
      };
    });
  }, [voxels]);

  useEffect(() => {
    const m = mesh.current;
    voxels.forEach((v, i) => m.setColorAt(i, new THREE.Color(v.color)));
    m.instanceColor.needsUpdate = true;
    const onMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [voxels]);

  useFrame(({ clock }) => {
    const { assemble, scroll } = progress.current;
    const t = clock.elapsedTime;
    const blink = Math.sin(t * 0.9) > 0.985 ? 0.15 : 1;  // chớp mắt thi thoảng
    data.forEach((d, i) => {
      const k = Math.min(Math.max((assemble * 1.7 - d.delay) / 0.75, 0), 1);
      const p = backOut(k);
      dummy.position.lerpVectors(d.start, d.target, p);
      // tách khối khi cuộn xuống
      if (scroll > 0) dummy.position.addScaledVector(d.dir, ease(scroll) * (1.2 + d.delay * 4));
      // vẫy càng phải: xoay quanh khớp vai (mép thân)
      if (wave && d.arm && k >= 1) {
        const a = Math.sin(t * 7) * 0.45 + 0.35;
        const px = dummy.position.x - SHOULDER.x, py = dummy.position.y - SHOULDER.y;
        dummy.position.x = SHOULDER.x + px * Math.cos(a) - py * Math.sin(a);
        dummy.position.y = SHOULDER.y + px * Math.sin(a) + py * Math.cos(a);
      }
      const r = 1 - ease(k);
      dummy.rotation.set(d.spin.x * r + scroll * d.spin.y * 0.4, d.spin.y * r, d.spin.z * r);
      const s = 0.15 * (0.35 + 0.65 * ease(k)) * (1 - scroll * 0.5);
      dummy.scale.set(s, d.eye ? s * blink : s, s);
      dummy.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;

    // nhún nhẹ + nghiêng theo chuột
    const g = group.current;
    g.position.y = Math.sin(t * 1.6) * 0.06 * assemble;
    g.rotation.y += ((pointer.current.x * 0.45 - 0.35) - g.rotation.y) * 0.06;
    g.rotation.x += ((pointer.current.y * 0.2 + 0.12) - g.rotation.x) * 0.06;
  });

  return (
    <group ref={group}>
      <instancedMesh ref={mesh} args={[null, null, voxels.length]} castShadow>
        <boxGeometry args={[0.94, 0.94, 0.94]} />
        <meshStandardMaterial roughness={0.55} metalness={0.05} flatShading />
      </instancedMesh>
    </group>
  );
}

function mulberry(seed) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export default function ClawdVoxel({ progress, wave = false }) {
  const wrap = useRef(null);
  const [visible, setVisible] = useState(true);

  // ngoài màn hình thì dừng vẽ (frameloop never) cho đỡ tốn pin
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '100px' });
    io.observe(wrap.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="voxel-stage">
      <Canvas
        frameloop={visible ? 'always' : 'never'}
        dpr={[1, isTouch ? 1.25 : 1.5]}
        camera={{ position: [0, 0.3, 8.4], fov: 32 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <hemisphereLight args={['#fff4ec', '#2a1a14', 1.1]} />
        <directionalLight position={[4, 6, 5]} intensity={2.2} />
        <directionalLight position={[-5, -2, -3]} intensity={0.5} color="#ffb59a" />
        <Clawd progress={progress} wave={wave} />
      </Canvas>
    </div>
  );
}
