import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { useScene } from '../SceneContext.jsx';

const PLUM = '#3b1d5e';
const EMBER = '#ff7a3d';
const IRIS = '#8b6fd8';

function GlassForm({ position, scale = 1, color = IRIS, speed = 1, reducedMotion }) {
  const ref = useRef();
  const baseY = position[1];
  useFrame((state) => {
    if (reducedMotion || !ref.current) return;
    const t = state.clock.elapsedTime * speed;
    ref.current.position.y = baseY + Math.sin(t * 0.7) * 0.18;
    ref.current.rotation.y = t * 0.25;
    ref.current.rotation.x = Math.sin(t * 0.4) * 0.15;
  });
  return (
    <mesh ref={ref} position={position} scale={scale} castShadow>
      <icosahedronGeometry args={[1, 1]} />
      <meshPhysicalMaterial
        color={color}
        transmission={0}
        transparent
        opacity={0.32}
        roughness={0.08}
        metalness={0.1}
        clearcoat={1}
        clearcoatRoughness={0.15}
        envMapIntensity={1.4}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

function Knot({ reducedMotion }) {
  const ref = useRef();
  useFrame((state) => {
    if (reducedMotion || !ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.rotation.x = t * 0.12;
    ref.current.rotation.y = t * 0.18;
    ref.current.position.y = Math.sin(t * 0.5) * 0.12;
  });
  return (
    <mesh ref={ref} position={[1.9, 0.4, -1.4]} rotation={[0.6, 0.4, 0]}>
      <torusKnotGeometry args={[0.85, 0.28, 140, 24]} />
      <meshStandardMaterial
        color={EMBER}
        metalness={0.85}
        roughness={0.22}
        envMapIntensity={1.2}
      />
    </mesh>
  );
}

function Core({ reducedMotion }) {
  const ref = useRef();
  useFrame((state) => {
    if (reducedMotion || !ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.rotation.y = -t * 0.3;
    ref.current.rotation.z = t * 0.1;
    const s = 1 + Math.sin(t * 0.8) * 0.06;
    ref.current.scale.setScalar(s);
  });
  return (
    <mesh ref={ref} position={[-0.4, 0.2, -0.6]}>
      <octahedronGeometry args={[0.9, 0]} />
      <meshBasicMaterial color={IRIS} wireframe transparent opacity={0.55} />
    </mesh>
  );
}

export default function HeroSculpture({ transparent = false }) {
  const { reducedMotion, quality } = useScene();
  const rig = useRef();
  const target = useMemo(() => new THREE.Vector2(), []);
  const tmp = useMemo(() => new THREE.Vector2(), []);
  const look = useMemo(() => new THREE.Vector2(), []);

  // Window-level pointer tracking — the canvas is pointer-events-none so it
  // never blocks hero content, but parallax still responds to the cursor.
  useEffect(() => {
    const onMove = (e) => {
      target.set((e.clientX / window.innerWidth) * 2 - 1, -((e.clientY / window.innerHeight) * 2 - 1));
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [target]);

  useFrame((state, delta) => {
    if (reducedMotion || !rig.current) return;
    // Mouse parallax — subtle, never fights the typography
    tmp.set(target.x * 0.35, target.y * 0.22);
    look.lerp(tmp, Math.min(delta * 2.5, 1));
    rig.current.rotation.y = look.x;
    rig.current.rotation.x = -look.y;
    rig.current.position.y = look.y * -0.4;
  });

  return (
    <>
      {!transparent && <color attach="background" args={['#151316']} />}
      <fog attach="fog" args={['#151316', 9, 20]} />

      <ambientLight intensity={0.25} />
      <directionalLight position={[4, 6, 4]} intensity={1.1} color="#fff2ea" />
      <pointLight position={[-5, 2, -2]} intensity={30} color={EMBER} distance={12} />
      <pointLight position={[4, -1, -3]} intensity={26} color={IRIS} distance={12} />
      <spotLight
        position={[0, 7, 3]}
        angle={0.5}
        penumbra={1}
        intensity={40}
        color="#f4efe9"
      />

      <Environment resolution={quality === 'low' ? 64 : 128} frames={1}>
        <Lightformer intensity={2} position={[0, 5, 0]} rotation-x={Math.PI / 2} scale={[10, 10, 1]} color="#f4efe9" />
        <Lightformer intensity={3} position={[-5, 1, -1]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} color={EMBER} />
        <Lightformer intensity={3} position={[5, 0, -1]} rotation-y={-Math.PI / 2} scale={[6, 3, 1]} color={IRIS} />
        <Lightformer intensity={1.2} position={[0, -4, 2]} rotation-x={-Math.PI / 2} scale={[10, 4, 1]} color={PLUM} />
      </Environment>

      <group ref={rig} position={[quality === 'low' ? 0 : 0.6, 0, -1]}>
        <GlassForm position={[-1.6, 0.4, -0.5]} scale={1.35} color={IRIS} speed={1} reducedMotion={reducedMotion} />
        <GlassForm position={[0.2, -0.5, -1.6]} scale={0.9} color="#ff9a5c" speed={1.4} reducedMotion={reducedMotion} />
        <GlassForm position={[2.2, -0.2, -0.8]} scale={0.7} color={PLUM} speed={0.8} reducedMotion={reducedMotion} />
        <Knot reducedMotion={reducedMotion} />
        <Core reducedMotion={reducedMotion} />
      </group>

      <ContactShadows position={[0.6, -3.2, -1]} opacity={0.55} scale={14} blur={2.6} far={4} color="#0a0410" />
    </>
  );
}
