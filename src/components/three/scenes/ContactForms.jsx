import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import { useScene } from '../SceneContext.jsx';

/**
 * Creative connection — two interlocking translucent forms with an
 * illuminated frame. Restrained movement; the contact copy stays primary.
 */
export default function ContactForms() {
  const { reducedMotion, quality } = useScene();
  const formA = useRef();
  const formB = useRef();
  const frame = useRef();

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    if (formA.current) {
      formA.current.rotation.y = t * 0.22;
      formA.current.rotation.x = 0.5 + Math.sin(t * 0.3) * 0.12;
      formA.current.position.y = Math.sin(t * 0.5) * 0.12;
    }
    if (formB.current) {
      formB.current.rotation.y = -t * 0.18;
      formB.current.rotation.z = t * 0.08;
      formB.current.position.y = Math.cos(t * 0.45) * 0.12;
    }
    if (frame.current) {
      const pulse = 1 + Math.sin(t * 0.8) * 0.02;
      frame.current.scale.setScalar(pulse);
      frame.current.rotation.z = Math.sin(t * 0.2) * 0.05;
    }
  });

  return (
    <>
      <color attach="background" args={['#1e1a22']} />
      <fog attach="fog" args={['#1e1a22', 8, 18]} />
      <ambientLight intensity={0.25} />
      <spotLight position={[0, 6, 4]} angle={0.5} penumbra={1} intensity={45} color="#fff4ea" />
      <pointLight position={[-4, 1, 0]} intensity={22} color="#ff7a3d" distance={11} />
      <pointLight position={[4, -1, -1]} intensity={22} color="#8b6fd8" distance={11} />

      <Environment resolution={quality === 'low' ? 64 : 128} frames={1}>
        <Lightformer intensity={2} position={[0, 5, 0]} rotation-x={Math.PI / 2} scale={[8, 8, 1]} color="#f4efe9" />
        <Lightformer intensity={2.4} position={[-4, 0, 0]} rotation-y={Math.PI / 2} scale={[5, 3, 1]} color="#ff7a3d" />
        <Lightformer intensity={2.4} position={[4, 0, 0]} rotation-y={-Math.PI / 2} scale={[5, 3, 1]} color="#8b6fd8" />
      </Environment>

      {/* Illuminated frame */}
      <group ref={frame} position={[0, 0.2, -1.8]}>
        <mesh>
          <boxGeometry args={[4.6, 3.2, 0.06]} />
          <meshStandardMaterial color="#151316" roughness={0.5} metalness={0.4} />
        </mesh>
        <mesh position={[0, 0, 0.04]}>
          <planeGeometry args={[4.3, 2.95]} />
          <meshBasicMaterial color="#ff7a3d" transparent opacity={0.06} />
        </mesh>
        {/* Edge glow strips */}
        {[
          [0, 1.62, 4.62, 0.03], [0, -1.62, 4.62, 0.03], [-2.31, 0, 0.03, 3.24], [2.31, 0, 0.03, 3.24],
        ].map(([x, y, w, h], i) => (
          <mesh key={i} position={[x, y, 0.05]}>
            <planeGeometry args={[w, h]} />
            <meshBasicMaterial color={i < 2 ? '#ff7a3d' : '#8b6fd8'} transparent opacity={0.5} />
          </mesh>
        ))}
      </group>

      {/* Two interlocking translucent forms */}
      <group ref={formA} position={[-0.7, 0.1, -0.4]}>
        <mesh>
          <icosahedronGeometry args={[1.15, 1]} />
          <meshPhysicalMaterial
            color="#3b1d5e"
            transparent
            opacity={0.45}
            roughness={0.1}
            metalness={0.2}
            clearcoat={1}
            envMapIntensity={1.4}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>
      <group ref={formB} position={[0.8, -0.15, -0.9]}>
        <mesh rotation={[0.4, 0.8, 0.2]}>
          <torusKnotGeometry args={[0.75, 0.24, 100, 18]} />
          <meshPhysicalMaterial
            color="#ff7a3d"
            transparent
            opacity={0.4}
            roughness={0.15}
            metalness={0.5}
            clearcoat={1}
            envMapIntensity={1.4}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      <ContactShadows position={[0, -2.6, -0.4]} opacity={0.55} scale={11} blur={2.8} far={4} color="#0d0a10" />
    </>
  );
}
