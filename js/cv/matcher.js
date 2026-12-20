/**
 * Zinnli CV – Template-Matching gegen die echte Symbolbibliothek (apples-to-apples SVG-Rasterisierung)
 */

import { traceOuterContour, simplifyContour } from './contour.js';
import { extractShapeDescriptors } from './descriptors.js';

let cachedTemplates = null;

function rasterizeSvgPath(pathD, size = 96) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });

  ctx.clearRect(0, 0, size, size);
  ctx.fillStyle = '#ffffff';
  ctx.save();
  const pad = size * 0.08;
  const scale = (size - pad * 2) / 100;
  ctx.translate(pad, pad);
  ctx.scale(scale, scale);

  const p = new Path2D(pathD);
  ctx.fill(p, 'evenodd');
  ctx.restore();

  const data = ctx.getImageData(0, 0, size, size).data;
  const mask = new Uint8Array(size * size);
  let area = 0;
  for (let i = 0, px = 0; i < data.length; i += 4, px++) {
    if (data[i + 3] > 90) {
      mask[px] = 1;
      area++;
    }
  }

  // Löcher in Template zählen (gleiche Logik wie bei echten Fotos)
  const bg = new Uint8Array(size * size);
  const queue = new Int32Array(size * size);
  let head = 0, tail = 0;
  const push = (idx) => {
    if (!mask[idx] && !bg[idx]) {
      bg[idx] = 1;
      queue[tail++] = idx;
    }
  };
  for (let x = 0; x < size; x++) { push(x); push((size - 1) * size + x); }
  for (let y = 0; y < size; y++) { push(y * size); push(y * size + (size - 1)); }
  while (head < tail) {
    const idx = queue[head++];
    const x = idx % size;
    const y = (idx - x) / size;
    if (x > 0) push(idx - 1);
    if (x < size - 1) push(idx + 1);
    if (y > 0) push(idx - size);
    if (y < size - 1) push(idx + size);
  }
  let holeCount = 0;
  const minHole = Math.max(12, area * 0.02);
  for (let i = 0; i < size * size; i++) {
    if (mask[i] || bg[i]) continue;
    let hHead = 0, hTail = 0;
    queue[hTail++] = i;
    bg[i] = 1;
    while (hHead < hTail) {
      const idx = queue[hHead++];
      const x = idx % size;
      const y = (idx - x) / size;
      if (x > 0 && !mask[idx - 1] && !bg[idx - 1]) { bg[idx - 1] = 1; queue[hTail++] = idx - 1; }
      if (x < size - 1 && !mask[idx + 1] && !bg[idx + 1]) { bg[idx + 1] = 1; queue[hTail++] = idx + 1; }
      if (y > 0 && !mask[idx - size] && !bg[idx - size]) { bg[idx - size] = 1; queue[hTail++] = idx - size; }
      if (y < size - 1 && !mask[idx + size] && !bg[idx + size]) { bg[idx + size] = 1; queue[hTail++] = idx + size; }
    }
    if (hTail >= minHole) holeCount++;
  }

  return { mask, width: size, height: size, holeCount };
}

export function buildTemplateIndex(symbols) {
  if (cachedTemplates && cachedTemplates.length === symbols.length) return cachedTemplates;

  cachedTemplates = symbols.map((sym) => {
    const { mask, width, height, holeCount } = rasterizeSvgPath(sym.svgPath, 96);
    const rawContour = traceOuterContour(mask, width, height);
    const contour = simplifyContour(rawContour, 1.0);
    const desc = extractShapeDescriptors(mask, width, height, contour.length > 5 ? contour : rawContour, holeCount);
    return { symbol: sym, desc };
  });

  return cachedTemplates;
}

function shapeDistance(a, b) {
  // Gewichtete Ähnlichkeits-Metrik: robust gegen leichte Handy-Perspektive & Zinn-Zacken.
  const dAspect = Math.abs(Math.log(Math.max(1, a.aspectRatio)) - Math.log(Math.max(1, b.aspectRatio))) * 2.1;
  const dSolidity = Math.abs(a.solidity - b.solidity) * 3.8;
  const dCirc = Math.abs(a.circularity - b.circularity) * 2.8;
  const dRough = Math.abs(a.roughness - b.roughness) * 1.45;
  const dRadial = Math.abs(a.radialSpread - b.radialSpread) * 2.4;

  // Löcher sind ein starkes Indiz (Ring, Schlüssel, Schere, Donut...)
  const holeDiff = Math.abs(Math.min(2, a.holes) - Math.min(2, b.holes));
  const dHoles = holeDiff * 0.95;

  // Niedrige Hu-Momente (h1–h4 sind am stabilsten; h5–h7 rauschen stark)
  let dHu = 0;
  dHu += Math.abs(a.hu[0] - b.hu[0]) * 1.6;
  dHu += Math.abs(a.hu[1] - b.hu[1]) * 0.45;
  dHu += Math.abs(a.hu[2] - b.hu[2]) * 0.25;
  dHu += Math.abs(a.hu[3] - b.hu[3]) * 0.2;

  // Fourier-Harmonik (äussere Kontur-Rhythmik)
  let dFourier = 0;
  const len = Math.min(a.fourier.length, b.fourier.length);
  for (let i = 0; i < len; i++) {
    const w = 1 / (1 + i * 0.35);
    dFourier += Math.abs(a.fourier[i] - b.fourier[i]) * w;
  }
  dFourier *= 3.2 / Math.max(1, len * 0.45);

  return dAspect + dSolidity + dCirc + dRough + dRadial + dHoles + dHu + dFourier;
}

export function matchShape(scannedDesc, symbols, topN = 5) {
  const templates = buildTemplateIndex(symbols);
  const byId = new Map(symbols.map((s) => [s.id, s]));
  const scored = templates.map(({ symbol, desc }) => {
    const dist = shapeDistance(scannedDesc, desc);
    return { symbol: byId.get(symbol.id) || symbol, dist };
  });

  scored.sort((x, y) => x.dist - y.dist);

  // Weiche Score-Umrechnung für freundliche Prozentwerte (55–98 % im Top-Feld)
  const best = scored[0]?.dist ?? 2;
  const top = scored.slice(0, topN).map((entry, idx) => {
    const rawPct = Math.round(97 * Math.exp(-entry.dist * 0.22));
    const confidence = Math.max(24, Math.min(98, idx === 0 ? Math.max(48, rawPct) : rawPct));
    return {
      symbol: entry.symbol,
      distance: entry.dist,
      confidence
    };
  });

  const isLowConfidence = best > 2.35;
  return {
    topMatches: top,
    bestMatch: top[0],
    isLowConfidence
  };
}
