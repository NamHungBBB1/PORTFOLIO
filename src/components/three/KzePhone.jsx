import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { RoundedBox, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { isTouch } from '../../motion.js';

/* ═══════════ ĐIỆN THOẠI KZE ═══════════
   Thân máy bo góc tự dựng + màn hình là 8 ảnh chụp app THẬT.
   progress.current.p 0→1 (ScrollTrigger scrub): máy trồi lên, xoay, đổi màn theo nhịp cuộn,
   Kidz Coin rơi. Không dùng React state trong vòng frame — đọc thẳng từ ref.           */

export const KZE_SCREENS = [1, 2, 3, 4, 5, 6, 7, 8].map((i) => `assets/projects/kze/s${i}.webp`);
const W = 1.0, H = 2.17;          // tỉ lệ 540×1173
const COINS = isTouch ? 14 : 26;

function Phone({ progress }) {
  const group = useRef();
  const a = useRef(), b = useRef();
  const textures = useTexture(KZE_SCREENS);
  const shown = useRef({ cur: 0, next: 0, mix: 1 });

  useMemo(() => textures.forEach((t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; }), [textures]);

  useFrame(({ clock }, dt) => {
    const p = progress.current.p;
    const t = clock.elapsedTime;
    const g = group.current;
    const rise = Math.min(p / 0.14, 1);
    g.position.y = THREE.MathUtils.lerp(-3.2, 0, 1 - Math.pow(1 - rise, 3)) + Math.sin(t * 1.3) * 0.03;
    g.rotation.y = -0.55 + p * 1.1 + Math.sin(t * 0.6) * 0.04;
    g.rotation.x = 0.08 - p * 0.1;
    g.rotation.z = 0.06 - p * 0.12;

    // đổi màn: chọn ảnh theo tiến độ, cross-fade giữa 2 mặt phẳng chồng nhau
    const idx = Math.min(textures.length - 1, Math.floor(Math.max(0, (p - 0.1) / 0.85) * textures.length));
    const s = shown.current;
    if (idx !== s.next && s.mix >= 1) { s.cur = s.next; s.next = idx; s.mix = 0; }
    s.mix = Math.min(1, s.mix + dt * 4);
    a.current.material.map = textures[s.cur];
    b.current.material.map = textures[s.next];
    b.current.material.opacity = s.mix;
  });

  return (
    <group ref={group}>
      {/* thân máy */}
      <RoundedBox args={[W + 0.09, H + 0.09, 0.11]} radius={0.12} smoothness={6}>
        <meshStandardMaterial color="#1d1b1a" metalness={0.7} roughness={0.32} />
      </RoundedBox>
      {/* nút cạnh */}
      <mesh position={[W / 2 + 0.05, 0.45, 0]}><boxGeometry args={[0.02, 0.28, 0.05]} /><meshStandardMaterial color="#2b2826" metalness={0.8} roughness={0.3} /></mesh>
      <mesh position={[-W / 2 - 0.05, 0.6, 0]}><boxGeometry args={[0.02, 0.16, 0.05]} /><meshStandardMaterial color="#2b2826" metalness={0.8} roughness={0.3} /></mesh>
      {/* màn hình: 2 lớp để cross-fade */}
      <mesh ref={a} position={[0, 0, 0.057]}>
        <planeGeometry args={[W, H]} />
        <meshBasicMaterial toneMapped={false} />
      </mesh>
      <mesh ref={b} position={[0, 0, 0.058]}>
        <planeGeometry args={[W, H]} />
        <meshBasicMaterial toneMapped={false} transparent />
      </mesh>
      {/* dynamic island */}
      <RoundedBox args={[0.3, 0.085, 0.01]} radius={0.04} position={[0, H / 2 - 0.08, 0.062]}>
        <meshBasicMaterial color="#000" />
      </RoundedBox>
    </group>
  );
}

function Coins({ progress }) {
  const mesh = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const seeds = useMemo(() => Array.from({ length: COINS }, (_, i) => ({
    x: (Math.random() - 0.5) * 3.4, z: -0.4 - Math.random() * 1.4,
    off: Math.random() * 7, spin: 1 + Math.random() * 2.5, tilt: Math.random() * Math.PI,
  })), []);

  useFrame(({ clock }) => {
    const p = progress.current.p, t = clock.elapsedTime;
    const on = THREE.MathUtils.smoothstep(p, 0.25, 0.4);   // mưa xu bắt đầu khi tới phần "thưởng"
    seeds.forEach((s, i) => {
      const fall = ((s.off + t * 0.55 + p * 9) % 7);
      dummy.position.set(s.x, 3.6 - fall, s.z);
      dummy.rotation.set(s.tilt + t * s.spin, t * s.spin * 0.7, 0);
      dummy.scale.setScalar(on * 0.9);
      dummy.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[null, null, COINS]}>
      <cylinderGeometry args={[0.13, 0.13, 0.03, 28]} />
      <meshStandardMaterial color="#F7BE45" metalness={0.35} roughness={0.32} emissive="#7a4d00" emissiveIntensity={0.35} />
    </instancedMesh>
  );
}

export default function KzePhone({ progress }) {
  const wrap = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '200px' });
    io.observe(wrap.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="scene-canvas">
      <Canvas
        frameloop={visible ? 'always' : 'never'}
        dpr={[1, isTouch ? 1.25 : 1.5]}
        camera={{ position: [0, 0, 4.1], fov: 34 }}
        gl={{ antialias: true, alpha: true }}
      >
        <hemisphereLight args={['#fff6ea', '#24170f', 1.0]} />
        <directionalLight position={[3, 4, 5]} intensity={2.4} />
        <pointLight position={[-3, -1, 2]} intensity={6} color="#F2B53A" />
        <Phone progress={progress} />
        <Coins progress={progress} />
      </Canvas>
    </div>
  );
}
