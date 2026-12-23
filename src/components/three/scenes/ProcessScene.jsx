import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { artworkTexture } from '../artworkTexture.js';
import { useScene } from '../SceneContext.jsx';

const PLUM = '#3b1d5e';
const EMBER = '#ff7a3d';
const INK = '#151316';

/**
 * Creative process — four connected objects (viewfinder → plan grid →
 * aperture ring → framed print) that activate in sequence as the user
 * scrolls. `driver.current.p` (0→1) is scrubbed by GSAP ScrollTrigger.
 */
export default function ProcessScene({ driver }) {
  const { reducedMotion, quality } = useScene();
  const group = useRef();
  const thread = useRef();
  const stages = useRef([]);

  const texture = useMemo(() => artworkTexture(27), []);

  useFrame((state) => {
    if (!group.current) return;
    const p = reducedMotion ? 0.5 : (driver?.current?.p ?? 0);
    const t = state.clock.elapsedTime;

    // Thread draws left → right with scroll progress
    if (thread.current) {
      thread.current.scale.x = Math.max(p, 0.001);
      thread.current.material.opacity = 0.25 + p * 0.55;
    }

    stages.current.forEach((stage, i) => {
      if (!stage) return;
      const stageP = THREE.MathUtils.clamp(p * 4 - i, 0, 1); // 0..1 per stage
      const active = stageP > 0.5;
      const isCurrent = stageP > 0 && stageP < 1;

      // Gentle idle float
      if (!reducedMotion) {
        stage.position.y = Math.sin(t * 0.6 + i * 1.3) * 0.05;
      }

      stage.traverse((obj) => {
        if (!obj.isMesh) return;
        const mat = obj.material;
        if (!mat) return;
        // Future stages: faint wireframe-ish; active: solid plum/ember
        const targetOpacity = active ? 1 : 0.28;
        if (mat.transparent !== true) mat.transparent = true;
        mat.opacity += (targetOpacity - mat.opacity) * 0.08;
        if (isCurrent && obj.userData.glow) {
          mat.emissive?.set(EMBER);
          mat.emissiveIntensity = 0.4 * Math.sin(t * 3) + 0.4;
        } else if (mat.emissiveIntensity !== undefined) {
          mat.emissiveIntensity *= 0.9;
        }
      });
    });

    // Whole composition drifts subtly
    if (!reducedMotion) {
      group.current.rotation.y = Math.sin(t * 0.15) * 0.08;
    }
  });

  const xs = [-4.5, -1.5, 1.5, 4.5];

  return (
    <group ref={group}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 5, 4]} intensity={1.1} color="#fff8f0" />
      <pointLight position={[-4, 1, 2]} intensity={14} color={EMBER} distance={10} />
      <pointLight position={[4, 1, 2]} intensity={12} color={PLUM} distance={10} />

      {/* Connecting thread */}
      <mesh ref={thread} position={[-3.4, 0, -0.4]}>
        <boxGeometry args={[6.8, 0.02, 0.02]} />
        <meshBasicMaterial color={EMBER} transparent opacity={0.3} />
      </mesh>

      {/* Stage 1 — Discover: viewfinder corners */}
      <group ref={(el) => (stages.current[0] = el)} position={[xs[0], 0, 0]}>
        <mesh>
          <boxGeometry args={[1.7, 1.3, 0.08]} />
          <meshStandardMaterial color={INK} roughness={0.6} metalness={0.3} transparent />
        </mesh>
        {[
          [-0.85, -0.6], [0.85, -0.6], [-0.85, 0.6], [0.85, 0.6],
        ].map(([cx, cy], i) => (
          <mesh key={i} position={[cx, cy, 0.06]}>
            <boxGeometry args={[0.28, 0.05, 0.02]} />
            <meshStandardMaterial color={EMBER} roughness={0.4} transparent />
          </mesh>
        ))}
        <mesh position={[0, 0, 0.05]}>
          <circleGeometry args={[0.28, 32]} />
          <meshStandardMaterial color={PLUM} roughness={0.3} transparent />
        </mesh>
      </group>

      {/* Stage 2 — Plan: grid */}
      <group ref={(el) => (stages.current[1] = el)} position={[xs[1], 0, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.8, 1.4]} />
          <meshStandardMaterial color={PLUM} roughness={0.8} transparent opacity={0.9} />
        </mesh>
        <gridHelper args={[1.8, 9, '#ff7a3d', '#817b79']} position={[0, 0.01, 0]} />
        <mesh position={[0.3, 0.02, 0.2]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.7, 0.45]} />
          <meshBasicMaterial color={EMBER} transparent opacity={0.85} />
        </mesh>
      </group>

      {/* Stage 3 — Create: aperture ring */}
      <group ref={(el) => (stages.current[2] = el)} position={[xs[2], 0, 0]}>
        <mesh userData={{ glow: true }}>
          <torusGeometry args={[0.75, 0.09, 16, 48]} />
          <meshStandardMaterial color={EMBER} metalness={0.7} roughness={0.3} emissive={EMBER} emissiveIntensity={0} transparent />
        </mesh>
        <mesh position={[0, 0, -0.05]}>
          <circleGeometry args={[0.55, 32]} />
          <meshStandardMaterial color={PLUM} roughness={0.2} metalness={0.4} transparent />
        </mesh>
        {Array.from({ length: 6 }).map((_, i) => (
          <mesh
            key={i}
            position={[
              Math.cos((i / 6) * Math.PI * 2) * 0.42,
              Math.sin((i / 6) * Math.PI * 2) * 0.42,
              0.05,
            ]}
            rotation={[0, 0, (i / 6) * Math.PI * 2]}
          >
            <boxGeometry args={[0.4, 0.06, 0.02]} />
            <meshStandardMaterial color={INK} roughness={0.5} transparent />
          </mesh>
        ))}
      </group>

      {/* Stage 4 — Deliver: framed print */}
      <group ref={(el) => (stages.current[3] = el)} position={[xs[3], 0, 0]}>
        <mesh>
          <boxGeometry args={[1.5, 1.1, 0.07]} />
          <meshStandardMaterial color={INK} roughness={0.55} metalness={0.35} transparent />
        </mesh>
        <mesh position={[0, 0, 0.045]}>
          <planeGeometry args={[1.25, 0.9]} />
          <meshStandardMaterial map={texture} roughness={0.85} transparent />
        </mesh>
      </group>
    </group>
  );
}
