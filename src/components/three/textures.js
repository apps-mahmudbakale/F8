// Pure-canvas artwork generation — no three.js import, so DOM sections can
// use these without pulling the 3D engine into the main bundle.

// Deterministic PRNG so each artwork's generated texture is stable.
function mulberry32(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const PALETTE = [
  ['#3b1d5e', '#55307a'],
  ['#151316', '#ff7a3d'],
  ['#3b1d5e', '#8b6fd8'],
  ['#1e1a22', '#ff9a5c'],
  ['#151316', '#a98fe0'],
  ['#2a2333', '#ff7a3d'],
];

const canvasCache = new Map();
const dataUrlCache = new Map();

/**
 * Generates an abstract "artwork" on a canvas — plum/ember/violet
 * compositions that echo the F8 palette. Stand-in for real prints until
 * photographic assets are dropped into /public/art.
 */
export function artworkCanvas(seed) {
  if (canvasCache.has(seed)) return canvasCache.get(seed);

  const rand = mulberry32(seed * 7919);
  const [c1, c2] = PALETTE[seed % PALETTE.length];
  const w = 512;
  const h = 640;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, w * (0.3 + rand() * 0.7), h);
  grad.addColorStop(0, c1);
  grad.addColorStop(1, c2);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  const blooms = 3 + Math.floor(rand() * 3);
  for (let i = 0; i < blooms; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const r = 80 + rand() * 220;
    const hue = rand() > 0.5 ? '#ff7a3d' : '#a98fe0';
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, hue + '55');
    g.addColorStop(1, hue + '00');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }

  const strokes = 4 + Math.floor(rand() * 5);
  for (let i = 0; i < strokes; i++) {
    ctx.strokeStyle = rand() > 0.4 ? 'rgba(244,239,233,0.5)' : 'rgba(21,19,22,0.55)';
    ctx.lineWidth = 1 + rand() * 5;
    ctx.beginPath();
    const kind = Math.floor(rand() * 3);
    if (kind === 0) {
      ctx.arc(rand() * w, rand() * h, 30 + rand() * 120, rand() * Math.PI, rand() * Math.PI + Math.PI);
    } else if (kind === 1) {
      ctx.moveTo(rand() * w, rand() * h);
      ctx.bezierCurveTo(rand() * w, rand() * h, rand() * w, rand() * h, rand() * w, rand() * h);
    } else {
      ctx.moveTo(rand() * w, rand() * h);
      ctx.lineTo(rand() * w, rand() * h);
    }
    ctx.stroke();
  }

  const img = ctx.getImageData(0, 0, w, h);
  const data = img.data;
  for (let i = 0; i < data.length; i += 4) {
    const n = (rand() - 0.5) * 18;
    data[i] += n;
    data[i + 1] += n;
    data[i + 2] += n;
  }
  ctx.putImageData(img, 0, 0);

  canvasCache.set(seed, canvas);
  return canvas;
}

/** Data-URL version of the generated artwork — for DOM <img> usage. */
export function artworkDataURL(seed) {
  if (dataUrlCache.has(seed)) return dataUrlCache.get(seed);
  const url = artworkCanvas(seed).toDataURL('image/png');
  dataUrlCache.set(seed, url);
  return url;
}
