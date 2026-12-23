import * as THREE from 'three';
import { artworkCanvas } from './textures.js';

const textureCache = new Map();

/** THREE.CanvasTexture wrapper around artworkCanvas — scenes only. */
export function artworkTexture(seed) {
  if (textureCache.has(seed)) return textureCache.get(seed);
  const tex = new THREE.CanvasTexture(artworkCanvas(seed));
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  textureCache.set(seed, tex);
  return tex;
}
