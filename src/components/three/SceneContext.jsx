import { createContext, useContext } from 'react';

export const SceneContext = createContext({
  reducedMotion: false,
  quality: 'high',
  visible: true,
});

export function useScene() {
  return useContext(SceneContext);
}
