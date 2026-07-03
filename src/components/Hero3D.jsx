import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Image, Float } from '@react-three/drei';
import { GALLERY_3D } from '../data.js';

/* ═══════════ VÒNG 3D SẢN PHẨM THẬT ═══════════
   Các màn hình dự án (screenshot thật) xếp thành vòng,
   xoay chậm liên tục + nghiêng theo chuột.            */

const RADIUS = 3.1;
const W = 2.35;         // 16:10
const H = 1.47;

function Ring() {
  const ring = useRef();
  useFrame((_, dt) => {
    if (ring.current) ring.current.rotation.y += dt * 0.16;
  });
  return (
    <group ref={ring}>
      {GALLERY_3D.map((url, i) => {
        const angle = (i / GALLERY_3D.length) * Math.PI * 2;
        return (
          <group
            key={url}
            position={[Math.sin(angle) * RADIUS, 0, Math.cos(angle) * RADIUS]}
            rotation={[0, angle, 0]}
          >
            <Float speed={1.4} rotationIntensity={0.06} floatIntensity={0.35}>
              {/* viền hairline phía sau */}
              <mesh position={[0, 0, -0.012]}>
                <planeGeometry args={[W + 0.06, H + 0.06]} />
                <meshBasicMaterial color="#2a2a30" />
              </mesh>
              <Image url={url} scale={[W, H]} toneMapped={false} />
            </Float>
          </group>
        );
      })}
    </group>
  );
}

/* Nghiêng cả cụm theo chuột (lerp) */
function Rig({ children }) {
  const outer = useRef();
  useFrame(({ pointer }) => {
    if (!outer.current) return;
    outer.current.rotation.y += (pointer.x * 0.28 - outer.current.rotation.y) * 0.05;
    outer.current.rotation.x += (-0.3 + -pointer.y * 0.1 - outer.current.rotation.x) * 0.05;
  });
  return <group ref={outer}>{children}</group>;
}

export default function Hero3D() {
  const small = typeof window !== 'undefined' && window.innerWidth < 768;
  return (
    <Canvas
      camera={{ position: [0, 1.7, small ? 9.6 : 7.8], fov: 34 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={1} />
      <Rig>
        <group scale={small ? 0.82 : 1}>
          <Ring />
        </group>
      </Rig>
    </Canvas>
  );
}
