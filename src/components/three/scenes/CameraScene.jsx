import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Environment, Lightformer, RoundedBox, useCursor } from '@react-three/drei';
import * as THREE from 'three';
import { useScene } from '../SceneContext.jsx';

const BODY = '#1b1b1f';
const BODY_DARK = '#111114';
const GRAPHITE = '#26262c';
const EMBER = '#ff7a3d';
const PLUM = '#3b1d5e';
const IRIS = '#8b6fd8';

/** Aperture blade assembly — 6 blades that rotate and breathe open/closed. */
function ApertureBlades({ reducedMotion }) {
  const blades = useRef();
  const iris = useRef();

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    if (blades.current) blades.current.rotation.z = t * 0.12;
    if (iris.current) {
      const breathe = 0.82 + Math.sin(t * 0.55) * 0.12;
      iris.current.scale.setScalar(breathe);
    }
  });

  return (
    <group ref={blades}>
      {Array.from({ length: 6 }).map((_, i) => {
        const a = (i / 6) * Math.PI * 2;
        return (
          <mesh
            key={i}
            position={[Math.cos(a) * 0.3, Math.sin(a) * 0.3, 0]}
            rotation={[0, 0, a + 0.5]}
          >
            <boxGeometry args={[0.55, 0.09, 0.015]} />
            <meshStandardMaterial color="#0c0c0f" metalness={0.6} roughness={0.35} side={THREE.DoubleSide} />
          </mesh>
        );
      })}
      <mesh ref={iris} position={[0, 0, -0.01]}>
        <circleGeometry args={[0.42, 48]} />
        <meshStandardMaterial color="#050508" roughness={0.4} metalness={0.3} />
      </mesh>
    </group>
  );
}

/** The lens — barrel, focus ring, optical elements and aperture. */
function Lens({ reducedMotion }) {
  const barrel = useRef();
  const glass = useRef();

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    if (barrel.current) barrel.current.rotation.z = Math.sin(t * 0.4) * 0.06;
    if (glass.current) {
      // Subtle glass shimmer as lighting shifts
      glass.current.material.envMapIntensity = 1.4 + Math.sin(t * 0.8) * 0.4;
    }
  });

  return (
    <group position={[-0.35, -0.15, 0.85]}>
      {/* Lens barrel */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.82, 0.86, 0.55, 48]} />
        <meshStandardMaterial color={GRAPHITE} metalness={0.75} roughness={0.3} />
      </mesh>
      {/* Focus ring with grip texture suggestion */}
      <mesh ref={barrel} position={[0, 0, 0.18]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.88, 0.88, 0.16, 48]} />
        <meshStandardMaterial color={BODY_DARK} metalness={0.8} roughness={0.45} />
      </mesh>
      {/* Ember accent ring */}
      <mesh position={[0, 0, 0.28]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.86, 0.018, 8, 64]} />
        <meshStandardMaterial color={EMBER} metalness={0.7} roughness={0.3} emissive={EMBER} emissiveIntensity={0.25} />
      </mesh>

      {/* Inner barrel shadow */}
      <mesh position={[0, 0, 0.24]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.68, 0.68, 0.06, 48]} />
        <meshStandardMaterial color="#0a0a0d" roughness={0.9} />
      </mesh>

      {/* Optical elements deep inside */}
      <mesh position={[0, 0, 0.1]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.6, 0.6, 0.03, 48]} />
        <meshPhysicalMaterial color={IRIS} metalness={0.9} roughness={0.08} clearcoat={1} envMapIntensity={1.6} />
      </mesh>
      <mesh position={[0, 0, 0.02]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.5, 0.5, 0.03, 48]} />
        <meshPhysicalMaterial color={PLUM} metalness={0.85} roughness={0.1} clearcoat={1} envMapIntensity={1.4} />
      </mesh>

      {/* Aperture blades */}
      <group position={[0, 0, 0.16]}>
        <ApertureBlades reducedMotion={reducedMotion} />
      </group>

      {/* Front element glass */}
      <mesh ref={glass} position={[0, 0, 0.3]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.62, 0.62, 0.02, 48]} />
        <meshPhysicalMaterial
          color="#dfe8ff"
          metalness={0.1}
          roughness={0.02}
          transmission={0}
          transparent
          opacity={0.28}
          clearcoat={1}
          clearcoatRoughness={0.03}
          envMapIntensity={1.6}
          iridescence={0.6}
          iridescenceIOR={1.3}
        />
      </mesh>
    </group>
  );
}

/** Camera body with top plate, grip, dial, shutter and screen details. */
function CameraBody({ reducedMotion }) {
  return (
    <group>
      {/* Main body */}
      <RoundedBox args={[3.6, 2.4, 1.25]} radius={0.14} smoothness={4} position={[0, 0, 0]}>
        <meshStandardMaterial color={BODY} metalness={0.65} roughness={0.38} />
      </RoundedBox>

      {/* Top plate / prism housing */}
      <RoundedBox args={[3.6, 0.55, 1.1]} radius={0.1} smoothness={4} position={[0, 1.35, -0.05]}>
        <meshStandardMaterial color={BODY_DARK} metalness={0.7} roughness={0.35} />
      </RoundedBox>
      {/* Pentaprism hump */}
      <mesh position={[-0.2, 1.62, -0.1]} rotation={[0, 0, 0]}>
        <boxGeometry args={[1.1, 0.4, 0.9]} />
        <meshStandardMaterial color={GRAPHITE} metalness={0.75} roughness={0.3} />
      </mesh>

      {/* Right-hand grip */}
      <RoundedBox args={[0.85, 2.3, 1.15]} radius={0.18} smoothness={4} position={[1.75, -0.15, 0.05]}>
        <meshStandardMaterial color={BODY_DARK} metalness={0.5} roughness={0.6} />
      </RoundedBox>

      {/* Mode dial */}
      <mesh position={[-1.35, 1.72, 0.15]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.22, 0.22, 0.14, 24]} />
        <meshStandardMaterial color={GRAPHITE} metalness={0.8} roughness={0.25} />
      </mesh>
      {/* Shutter button */}
      <mesh position={[0.9, 1.72, 0.2]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.16, 0.16, 0.12, 20]} />
        <meshStandardMaterial color={BODY_DARK} metalness={0.8} roughness={0.3} />
      </mesh>
      {/* Hot shoe */}
      <mesh position={[-0.2, 1.9, -0.1]}>
        <boxGeometry args={[0.5, 0.08, 0.4]} />
        <meshStandardMaterial color={BODY_DARK} metalness={0.7} roughness={0.4} />
      </mesh>

      {/* LCD screen (back) */}
      <mesh position={[0.3, 0.35, -0.64]}>
        <planeGeometry args={[1.5, 1.0]} />
        <meshStandardMaterial
          color="#0a0d14"
          roughness={0.15}
          metalness={0.2}
          emissive={PLUM}
          emissiveIntensity={0.12}
        />
      </mesh>

      {/* Lens mount ring */}
      <mesh position={[-0.35, -0.15, 0.62]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.95, 0.95, 0.1, 48]} />
        <meshStandardMaterial color={BODY_DARK} metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Brand dot */}
      <mesh position={[1.5, 0.85, 0.64]}>
        <circleGeometry args={[0.07, 16]} />
        <meshBasicMaterial color={EMBER} />
      </mesh>
    </group>
  );
}

export default function CameraScene() {
  const { reducedMotion, quality } = useScene();
  const intro = useRef();
  const rig = useRef();
  const flash = useRef();
  const pointer = useMemo(() => new THREE.Vector2(), []);
  const [hovered, setHovered] = useState(false);
  const flashLevel = useRef(0);
  useCursor(hovered);

  useEffect(() => {
    const onMove = (e) => {
      pointer.set((e.clientX / window.innerWidth) * 2 - 1, -((e.clientY / window.innerHeight) * 2 - 1));
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [pointer]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    // Enter animation — smooth controlled reveal (outer group)
    if (intro.current) {
      const enter = THREE.MathUtils.clamp(t / 1.8, 0, 1);
      const ease = 1 - Math.pow(1 - enter, 3);
      intro.current.position.y = THREE.MathUtils.lerp(-2.8, 0, ease) + Math.sin(t * 0.5) * 0.05;
      intro.current.position.x = THREE.MathUtils.lerp(1.4, 0, ease);
      intro.current.rotation.y = THREE.MathUtils.lerp(0.45, 0, ease);
    }

    // Cursor parallax + hover push-in (inner rig — absolute values, no drift)
    if (rig.current) {
      rig.current.rotation.y = pointer.x * 0.12;
      rig.current.rotation.x = -pointer.y * 0.08;
      const targetScale = hovered ? 1.04 : 1;
      rig.current.scale.setScalar(THREE.MathUtils.lerp(rig.current.scale.x, targetScale, Math.min(delta * 6, 1)));
    }

    // Shutter flash decay
    if (flashLevel.current > 0) {
      flashLevel.current = Math.max(0, flashLevel.current - delta * 3.2);
      if (flash.current) flash.current.material.opacity = flashLevel.current * 0.85;
    }
  });

  const onActivate = () => {
    flashLevel.current = 1;
    const el = document.getElementById('imagery-work');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <color attach="background" args={['#151316']} />
      <fog attach="fog" args={['#151316', 9, 20]} />

      <ambientLight intensity={0.3} />
      <directionalLight position={[4, 6, 5]} intensity={1.4} color="#fff4ea" />
      <pointLight position={[-5, 2, 1]} intensity={quality === 'low' ? 15 : 26} color={EMBER} distance={12} />
      <pointLight position={[5, -1, -1]} intensity={quality === 'low' ? 15 : 26} color={IRIS} distance={12} />
      <spotLight position={[0, 7, 3]} angle={0.5} penumbra={1} intensity={35} color="#f4efe9" />

      <Environment resolution={quality === 'low' ? 64 : 128} frames={1}>
        <Lightformer intensity={2} position={[0, 5, 0]} rotation-x={Math.PI / 2} scale={[10, 10, 1]} color="#f4efe9" />
        <Lightformer intensity={3} position={[-5, 1, -1]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} color={EMBER} />
        <Lightformer intensity={3} position={[5, 0, -1]} rotation-y={-Math.PI / 2} scale={[6, 3, 1]} color={IRIS} />
        <Lightformer intensity={1.4} position={[0, -4, 2]} rotation-x={-Math.PI / 2} scale={[10, 4, 1]} color={PLUM} />
      </Environment>

      {/* Enter group */}
      <group ref={intro} position={[0, -2.8, 0]}>
        {/* Interactive rig */}
        <group
          ref={rig}
          onClick={onActivate}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
          }}
          onPointerOut={() => setHovered(false)}
        >
          <CameraBody reducedMotion={reducedMotion} />
          <Lens reducedMotion={reducedMotion} />
          <FocusRing visible={hovered} />
        </group>

        {/* Shutter flash */}
        <mesh ref={flash} position={[0, 0, 3]}>
          <planeGeometry args={[14, 9]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0} depthTest={false} />
        </mesh>
      </group>
    </>
  );
}

function FocusRing({ visible }) {
  const ref = useRef();
  useFrame((_, delta) => {
    if (!ref.current) return;
    const k = Math.min(delta * 8, 1);
    ref.current.material.opacity += ((visible ? 0.9 : 0) - ref.current.material.opacity) * k;
    const s = visible ? 1.03 : 1;
    ref.current.scale.setScalar(THREE.MathUtils.lerp(ref.current.scale.x, s, k));
  });
  return (
    <mesh ref={ref} position={[-0.35, -0.15, 0.64]}>
      <torusGeometry args={[1.05, 0.015, 8, 80]} />
      <meshBasicMaterial color={EMBER} transparent opacity={0} depthTest={false} />
    </mesh>
  );
}
