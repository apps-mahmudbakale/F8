import { Canvas } from '@react-three/fiber';

// Thin wrapper kept in its own module so @react-three/fiber (and three.js)
// end up in an async chunk via React.lazy in Scene.jsx.
export default function ThreeCanvas({ children, ...props }) {
  return <Canvas {...props}>{children}</Canvas>;
}
