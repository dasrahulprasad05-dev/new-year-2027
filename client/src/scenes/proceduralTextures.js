import * as THREE from 'three';

// Deterministic seeded pseudo-random helper for repeatable rich planetary surfaces
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeNoise2D(seed) {
  const rand = mulberry32(seed);
  const size = 64;
  const grid = new Float32Array(size * size);
  for (let i = 0; i < grid.length; i++) grid[i] = rand();

  const sample = (x, y) => {
    const xi = ((Math.floor(x) % size) + size) % size;
    const yi = ((Math.floor(y) % size) + size) % size;
    const xf = x - Math.floor(x);
    const yf = y - Math.floor(y);
    const u = xf * xf * (3 - 2 * xf);
    const v = yf * yf * (3 - 2 * yf);
    const x1 = (xi + 1) % size;
    const y1 = (yi + 1) % size;
    const a = grid[yi * size + xi];
    const b = grid[yi * size + x1];
    const c = grid[y1 * size + xi];
    const d = grid[y1 * size + x1];
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };

  return (x, y, octaves = 4) => {
    let val = 0;
    let amp = 0.5;
    let freq = 1;
    let norm = 0;
    for (let i = 0; i < octaves; i++) {
      val += sample(x * freq, y * freq) * amp;
      norm += amp;
      freq *= 2;
      amp *= 0.5;
    }
    return val / norm;
  };
}

const textureCache = new Map();

function configureTexture(canvas) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

export function getPlanetTexture(planetId) {
  if (textureCache.has(planetId)) return textureCache.get(planetId);

  const w = 512;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(w, h);
  const data = img.data;

  const seedMap = { earth: 101, mars: 202, jupiter: 303, saturn: 404, neptune: 505, venus: 606 };
  const fbm = makeNoise2D(seedMap[planetId] || 777);
  const fbm2 = makeNoise2D((seedMap[planetId] || 777) + 42);

  for (let y = 0; y < h; y++) {
    const v = y / h;
    const lat = (v - 0.5) * Math.PI;
    const poleFactor = Math.abs(v - 0.5) * 2;
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const idx = (y * w + x) * 4;
      // Seamless horizontal coordinate wrap
      const nx = Math.cos(u * Math.PI * 2) * 2.2 + 4;
      const nz = Math.sin(u * Math.PI * 2) * 2.2 + 4;
      const ny = v * 4.4;
      const n = fbm(nx + nz * 0.45, ny, 5);
      const n2 = fbm2(nx * 1.8, ny * 2.1, 4);

      let r = 128;
      let g = 128;
      let b = 128;

      if (planetId === 'earth') {
        const land = n - poleFactor * 0.14;
        if (poleFactor > 0.86 - n2 * 0.08) {
          r = 228; g = 240; b = 252;
        } else if (land > 0.51) {
          // Continents: lush emerald → golden plains → alpine stone
          const hgt = Math.min(1, (land - 0.51) * 5.2);
          if (hgt < 0.38) {
            r = 24 + hgt * 90;
            g = 98 + hgt * 110;
            b = 62 + hgt * 30;
          } else if (hgt < 0.72) {
            r = 88 + (hgt - 0.38) * 180;
            g = 124 + (hgt - 0.38) * 60;
            b = 58 + (hgt - 0.38) * 35;
          } else {
            r = 162 + hgt * 50;
            g = 152 + hgt * 55;
            b = 148 + hgt * 60;
          }
        } else {
          // Deep abyssal sapphire → coastal turquoise
          const shallow = Math.max(0, 1 - (0.51 - land) * 6.5);
          r = 6 + shallow * 22;
          g = 34 + shallow * 112;
          b = 92 + shallow * 130;
        }
      } else if (planetId === 'mars') {
        if (poleFactor > 0.9 - n2 * 0.05) {
          r = 235; g = 224; b = 216;
        } else {
          const canyon = Math.pow(n, 1.3);
          const ridge = n2 * 0.35;
          r = 140 + canyon * 98 + ridge * 30;
          g = 52 + canyon * 66 + ridge * 18;
          b = 30 + canyon * 34 + ridge * 10;
        }
      } else if (planetId === 'jupiter') {
        const warp = fbm2(nx * 1.4, ny * 1.5, 4) * 0.22;
        const band = Math.sin((v * 18 + warp * 8.5) * Math.PI);
        const fine = Math.cos((v * 44 - warp * 5) * Math.PI) * 0.3;
        const val = 0.5 + band * 0.36 + fine * 0.14;

        r = 165 + val * 82;
        g = 122 + val * 82;
        b = 84 + val * 62;

        // Great Red Spot
        const dx = ((u - 0.62 + 1.5) % 1) - 0.5;
        const dy = v - 0.63;
        const spotDist = Math.sqrt((dx / 0.085) ** 2 + (dy / 0.055) ** 2);
        if (spotDist < 1) {
          const swirl = Math.pow(1 - spotDist, 1.2);
          r = r * (1 - swirl) + 216 * swirl;
          g = g * (1 - swirl) + 86 * swirl;
          b = b * (1 - swirl) + 52 * swirl;
        }
      } else if (planetId === 'saturn') {
        const warp = n2 * 0.08;
        const band = Math.sin((v * 24 + warp * 12) * Math.PI) * 0.32 + Math.cos(v * 52 * Math.PI) * 0.12;
        const tone = 0.55 + band * 0.35;
        r = 195 + tone * 52;
        g = 172 + tone * 48;
        b = 125 + tone * 48;
        // Subtle lavender-gold high latitude hue
        if (poleFactor > 0.62) {
          const p = (poleFactor - 0.62) / 0.38;
          r -= p * 35;
          g -= p * 26;
          b += p * 42;
        }
      } else if (planetId === 'neptune') {
        const warp = fbm2(nx * 1.6, ny * 2.2, 4) * 0.18;
        const band = Math.sin((v * 14 + warp * 10) * Math.PI);
        const cirrus = Math.max(0, n2 - 0.66) * 2.8;
        r = 18 + band * 16 + cirrus * 140;
        g = 74 + band * 44 + cirrus * 145;
        b = 188 + band * 48 + cirrus * 60;
      } else if (planetId === 'venus') {
        const warp = fbm2(nx * 1.2, ny * 1.8, 4) * 0.35;
        const swirl = Math.sin((v * 10 + warp * 9 + Math.sin(lat) * 2) * Math.PI);
        const t = 0.5 + swirl * 0.3 + n * 0.2;
        r = 212 + t * 40;
        g = 122 + t * 76;
        b = 148 + t * 62;
      }

      data[idx] = Math.max(0, Math.min(255, r));
      data[idx + 1] = Math.max(0, Math.min(255, g));
      data[idx + 2] = Math.max(0, Math.min(255, b));
      data[idx + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);
  const tex = configureTexture(canvas);
  textureCache.set(planetId, tex);
  return tex;
}

export function getCloudTexture(planetId = 'earth') {
  const key = `clouds-${planetId}`;
  if (textureCache.has(key)) return textureCache.get(key);
  const w = 512;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(w, h);
  const data = img.data;
  const fbm = makeNoise2D(planetId === 'venus' ? 911 : 808);

  for (let y = 0; y < h; y++) {
    const v = y / h;
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const nx = Math.cos(u * Math.PI * 2) * 2.8 + 4;
      const nz = Math.sin(u * Math.PI * 2) * 2.8 + 4;
      const n = fbm(nx + nz * 0.3, v * 4.5, 5);
      const alpha = Math.max(0, (n - (planetId === 'venus' ? 0.34 : 0.52)) * (planetId === 'venus' ? 1.85 : 2.9));
      const idx = (y * w + x) * 4;
      if (planetId === 'venus') {
        data[idx] = 253;
        data[idx + 1] = 224;
        data[idx + 2] = 235;
      } else {
        data[idx] = 240;
        data[idx + 1] = 248;
        data[idx + 2] = 255;
      }
      data[idx + 3] = Math.min(255, Math.floor(alpha * 220));
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = configureTexture(canvas);
  textureCache.set(key, tex);
  return tex;
}

export function getRingTexture(style = 'cassini') {
  const key = `ring-${style}`;
  if (textureCache.has(key)) return textureCache.get(key);

  const w = 512;
  const h = 32;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  for (let x = 0; x < w; x++) {
    const t = x / w; // 0 = inner, 1 = outer
    let alpha = 0;
    let color = [233, 212, 166];

    if (style === 'cassini') {
      const fine = 0.72 + Math.sin(t * 140) * 0.16 + Math.cos(t * 58) * 0.12;
      if (t > 0.08 && t < 0.42) {
        alpha = 0.42 * fine;
        color = [218, 194, 152];
      } else if (t >= 0.42 && t < 0.72) {
        alpha = 0.92 * fine;
        color = [245, 219, 168];
      } else if (t >= 0.72 && t < 0.775) {
        alpha = 0.06; // Cassini Division gap
      } else if (t >= 0.775 && t < 0.95) {
        alpha = 0.65 * fine;
        color = [198, 178, 224];
      }
    } else if (style === 'gossamer') {
      alpha = Math.max(0, Math.sin(t * Math.PI)) * 0.24 * (0.7 + 0.3 * Math.sin(t * 80));
      color = [245, 199, 107];
    } else if (style === 'ice') {
      alpha = Math.max(0, Math.sin(t * Math.PI)) * 0.34 * (0.65 + 0.35 * Math.cos(t * 110));
      color = [125, 211, 252];
    } else if (style === 'rose') {
      alpha = Math.max(0, Math.sin(t * Math.PI)) * 0.3 * (0.7 + 0.3 * Math.sin(t * 60));
      color = [244, 114, 182];
    }

    ctx.fillStyle = `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${Math.max(0, Math.min(1, alpha))})`;
    ctx.fillRect(x, 0, 1, h);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  textureCache.set(key, tex);
  return tex;
}

export function getSoftGlowTexture(inner = '#FFFFFF', mid = '#8B5CF6') {
  const key = `glow-${inner}-${mid}`;
  if (textureCache.has(key)) return textureCache.get(key);
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, inner);
  g.addColorStop(0.28, mid);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  textureCache.set(key, tex);
  return tex;
}

export function getStarDotTexture(softness = 'star') {
  const key = `dot-${softness}`;
  if (textureCache.has(key)) return textureCache.get(key);
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const half = size / 2;

  const g = ctx.createRadialGradient(half, half, 0, half, half, half);
  if (softness === 'asteroid') {
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.55, 'rgba(235,235,245,0.92)');
    g.addColorStop(0.8, 'rgba(200,200,220,0.35)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
  } else {
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.18, 'rgba(255,255,255,0.92)');
    g.addColorStop(0.45, 'rgba(255,255,255,0.32)');
    g.addColorStop(0.75, 'rgba(255,255,255,0.06)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  textureCache.set(key, tex);
  return tex;
}
