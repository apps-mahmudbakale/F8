import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { SceneContext } from './SceneContext.jsx';

const ThreeCanvas = lazy(() => import('./ThreeCanvas.jsx'));

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return reduced;
}

function useIsCoarsePointer() {
  const [coarse, setCoarse] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches
  );
  useEffect(() => {
    const mq = window.matchMedia('(pointer: coarse)');
    const onChange = (e) => setCoarse(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return coarse;
}

function detectWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl')
    );
  } catch {
    return false;
  }
}

/**
 * Wrapper for every 3D scene on the site.
 * - Lazily loads the R3F/three chunk.
 * - Renders `fallback` when WebGL is unavailable.
 * - Pauses rendering (frameloop="never") while off-screen.
 * - Lowers DPR on coarse-pointer (mobile) devices.
 */
export default function Scene({
  children,
  fallback = null,
  className = '',
  camera,
  style,
  ...canvasProps
}) {
  const wrapRef = useRef(null);
  const [supported, setSupported] = useState(null);
  const [inView, setInView] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const coarsePointer = useIsCoarsePointer();
  const quality = coarsePointer ? 'low' : 'high';

  useEffect(() => {
    setSupported(detectWebGL());
  }, []);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '120px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const contextValue = { reducedMotion, quality, visible: inView };

  if (supported === false) {
    return (
      <div className={className} style={style} aria-hidden="true">
        {fallback}
      </div>
    );
  }

  return (
    <div ref={wrapRef} className={className} style={style}>
      <SceneContext.Provider value={contextValue}>
        <Suspense fallback={fallback}>
          <ThreeCanvas
            frameloop={inView ? 'always' : 'never'}
            dpr={quality === 'low' ? [1, 1.5] : [1, 2]}
            gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
            camera={camera}
            {...canvasProps}
          >
            {children}
          </ThreeCanvas>
        </Suspense>
      </SceneContext.Provider>
    </div>
  );
}
