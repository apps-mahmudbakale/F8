import { Suspense, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { useCursor, Html, useTexture } from '@react-three/drei';
import { useNavigate } from 'react-router-dom';
import * as THREE from 'three';
import { galleryArtworks } from '../../../data/artworks.js';
import { useScene } from '../SceneContext.jsx';

const FRAME_W = 1.55;
const FRAME_H = 1.95;
const FRAME_D = 0.09;

function FrameArt({ src }) {
  const texture = useTexture(src);
  const mat = useMemo(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    return new THREE.MeshStandardMaterial({ map: texture, roughness: 0.85, metalness: 0.05 });
  }, [texture]);
  return <mesh material={mat} position={[0, 0, FRAME_D / 2 + 0.005]}>
    <planeGeometry args={[FRAME_W, FRAME_H]} />
  </mesh>;
}

function Frame({ artwork, index, total, reducedMotion, spread = 1 }) {
  const navigate = useNavigate();
  const group = useRef();
  const inner = useRef();
  const [hovered, setHovered] = useState(false);
  useCursor(hovered);

  const frameMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#151316',
        roughness: 0.5,
        metalness: 0.4,
      }),
    []
  );

  // Arc layout — frames curve gently away from centre
  const t = (index - (total - 1) / 2) / ((total - 1) / 2); // -1..1
  const position = useMemo(
    () => [t * 5.2 * spread, -0.15 + Math.abs(t) * -0.4, -Math.abs(t) * 1.7 * spread - 0.4],
    [t, spread]
  );
  const rotationY = -t * 0.22;
  const phase = index * 1.7;

  useFrame((state) => {
    if (!group.current || !inner.current) return;
    const time = state.clock.elapsedTime;
    if (!reducedMotion) {
      inner.current.position.y = Math.sin(time * 0.6 + phase) * 0.07;
      inner.current.rotation.z = Math.sin(time * 0.4 + phase) * 0.008;
    }
    const target = hovered ? 1.09 : 1;
    const s = inner.current.scale.x + (target - inner.current.scale.x) * 0.12;
    inner.current.scale.setScalar(s);
  });

  return (
    <group
      ref={group}
      position={position}
      rotation={[0, rotationY, 0]}
      onClick={(e) => {
        e.stopPropagation();
        navigate(`/artwork/${artwork.id}`);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      <group ref={inner}>
        {/* Frame body */}
        <mesh material={frameMat} castShadow>
          <boxGeometry args={[FRAME_W + 0.22, FRAME_H + 0.22, FRAME_D]} />
        </mesh>
        {/* Artwork face — real F8 Media Arts image */}
        <Suspense fallback={null}>
          <FrameArt src={artwork.image} />
        </Suspense>
        {/* Glass sheen */}
        <mesh position={[0, 0, FRAME_D / 2 + 0.008]}>
          <planeGeometry args={[FRAME_W, FRAME_H]} />
          <meshPhysicalMaterial
            color="#f4efe9"
            transparent
            opacity={0.05}
            roughness={0.05}
            metalness={0.4}
            envMapIntensity={1.5}
          />
        </mesh>
      </group>
      {hovered && (
        <Html position={[0, FRAME_H / 2 + 0.55, 0]} center distanceFactor={7} zIndexRange={[10, 0]}>
          <div className="pointer-events-none whitespace-nowrap rounded-full border border-cream-50/20 bg-plum-950/90 px-4 py-1.5 text-[11px] font-medium tracking-[0.18em] text-cream-50 uppercase backdrop-blur">
            {artwork.title}
          </div>
        </Html>
      )}
    </group>
  );
}

export default function GalleryScene() {
  const { reducedMotion, quality } = useScene();
  const rig = useRef();
  const spread = quality === 'low' ? 0.55 : 1;

  useFrame((state) => {
    if (reducedMotion || !rig.current) return;
    const t = state.clock.elapsedTime;
    rig.current.rotation.y = Math.sin(t * 0.08) * 0.06;
    rig.current.position.y = Math.sin(t * 0.3) * 0.08;
  });

  return (
    <>
      <color attach="background" args={['#1e1a22']} />
      <ambientLight intensity={0.35} />
      <spotLight position={[0, 6, 6]} angle={0.7} penumbra={1} intensity={60} color="#fff4ea" />
      <pointLight position={[-6, 2, 2]} intensity={25} color="#ff7a3d" distance={15} />
      <pointLight position={[6, 1, 1]} intensity={25} color="#8b6fd8" distance={15} />
      <directionalLight position={[0, 4, 8]} intensity={0.6} color="#ece5dc" />

      <group ref={rig}>
        {galleryArtworks.map((artwork, i) => (
          <Frame
            key={artwork.id}
            artwork={artwork}
            index={i}
            total={galleryArtworks.length}
            reducedMotion={reducedMotion}
            spread={spread}
          />
        ))}
      </group>
    </>
  );
}
