import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useScene } from '../SceneContext.jsx';

/**
 * Event lighting — a restrained stage-lighting composition. Moving beams,
 * a warm practical and a cool rim suggest a professionally produced event
 * without turning the page into a concert visual.
 */
function Beam({ position, color, intensity = 1, phase = 0, reducedMotion }) {
  const head = useRef();
  const light = useRef();
  const target = useMemo(() => new THREE.Object3D(), []);

  useEffect(() => {
    if (light.current) light.current.target = target;
  }, [target]);

  useFrame((state) => {
    if (reducedMotion || !head.current) return;
    const t = state.clock.elapsedTime * 0.35 + phase;
    head.current.rotation.z = Math.sin(t) * 0.35;
    head.current.rotation.x = Math.cos(t * 0.8) * 0.15;
  });

  return (
    <group position={position}>
      {/* Aim target on the stage deck */}
      <primitive object={target} position={[0, -8.2, 1.5]} />
      <group ref={head}>
        <spotLight
          ref={light}
          position={[0, 0, 0]}
          angle={0.32}
          penumbra={0.9}
          intensity={intensity}
          color={color}
          distance={18}
          decay={1.6}
        />
        {/* Visible beam volume */}
        <mesh position={[0, -1.7, 0.35]} rotation={[0.35, 0, 0]}>
          <coneGeometry args={[1.5, 3.6, 24, 1, true]} />
          <meshBasicMaterial
            color={color}
            transparent
            opacity={0.05}
            side={THREE.DoubleSide}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      </group>
    </group>
  );
}

export default function EventLights() {
  const { reducedMotion, quality } = useScene();
  const rig = useRef();

  useFrame((state) => {
    if (reducedMotion || !rig.current) return;
    const t = state.clock.elapsedTime;
    rig.current.rotation.y = Math.sin(t * 0.1) * 0.15;
    rig.current.position.y = Math.sin(t * 0.4) * 0.1;
  });

  return (
    <>
      <color attach="background" args={['#151316']} />
      <fog attach="fog" args={['#151316', 10, 22]} />

      <ambientLight intensity={0.12} />

      {/* Stage deck suggestion */}
      <mesh position={[0, -3.4, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[24, 14]} />
        <meshStandardMaterial color="#1e1a22" roughness={0.9} metalness={0.1} />
      </mesh>
      <mesh position={[0, -3.38, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.6, 2.65, 64]} />
        <meshBasicMaterial color="#ff7a3d" transparent opacity={0.5} />
      </mesh>

      <group ref={rig}>
        <Beam position={[-3.4, 4.5, 1]} color="#ff7a3d" intensity={quality === 'low' ? 60 : 90} phase={0} reducedMotion={reducedMotion} />
        <Beam position={[0, 5, -1]} color="#f4efe9" intensity={quality === 'low' ? 45 : 70} phase={2.1} reducedMotion={reducedMotion} />
        <Beam position={[3.4, 4.5, 1]} color="#8b6fd8" intensity={quality === 'low' ? 60 : 90} phase={4.2} reducedMotion={reducedMotion} />
        <Beam position={[-1.6, 3.6, 2.6]} color="#ffb37a" intensity={quality === 'low' ? 25 : 40} phase={1.2} reducedMotion={reducedMotion} />
        <Beam position={[1.8, 3.6, 2.6]} color="#c9b3f2" intensity={quality === 'low' ? 25 : 40} phase={3.4} reducedMotion={reducedMotion} />
      </group>

      {/* Haze particles for beam visibility */}
      {quality !== 'low' && <Haze reducedMotion={reducedMotion} />}
    </>
  );
}

function Haze({ reducedMotion }) {
  const ref = useRef();
  useFrame((state) => {
    if (reducedMotion || !ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.02;
  });
  const points = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 120; i++) {
      arr.push((Math.random() - 0.5) * 14, Math.random() * 6 - 3, (Math.random() - 0.5) * 10);
    }
    return new Float32Array(arr);
  }, []);
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[points, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.035} color="#f4efe9" transparent opacity={0.35} sizeAttenuation depthWrite={false} />
    </points>
  );
}
