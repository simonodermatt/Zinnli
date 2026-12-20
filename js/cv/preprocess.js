/**
 * Zinnli CV – Bildvorverarbeitung, Auto-Threshold, Morphologie & Komponentenanalyse
 * 100 % lokales HTML5 Canvas, null externe Abhängigkeiten.
 */

export function prepareAnalysisCanvas(source, maxSize = 320) {
  const srcW = source.videoWidth || source.naturalWidth || source.width;
  const srcH = source.videoHeight || source.naturalHeight || source.height;
  const scale = Math.min(1, maxSize / Math.max(srcW, srcH));
  const w = Math.max(16, Math.round(srcW * scale));
  const h = Math.max(16, Math.round(srcH * scale));

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(source, 0, 0, w, h);

  return { canvas, width: w, height: h, scale, srcWidth: srcW, srcHeight: srcH };
}

export function toBlurredGrayscale(canvas) {
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const { width: w, height: h } = canvas;
  const data = ctx.getImageData(0, 0, w, h).data;
  const raw = new Float32Array(w * h);

  for (let i = 0, p = 0; i < data.length; i += 4, p++) {
    raw[p] = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
  }

  // Leichter 3x3 Box-Blur glättet Bildrauschen & Papierstruktur.
  const gray = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) {
    const y0 = Math.max(0, y - 1);
    const y1 = Math.min(h - 1, y + 1);
    for (let x = 0; x < w; x++) {
      const x0 = Math.max(0, x - 1);
      const x1 = Math.min(w - 1, x + 1);
      let sum = 0;
      let count = 0;
      for (let yy = y0; yy <= y1; yy++) {
        const row = yy * w;
        for (let xx = x0; xx <= x1; xx++) {
          sum += raw[row + xx];
          count++;
        }
      }
      gray[y * w + x] = Math.round(sum / count);
    }
  }

  return gray;
}

export function computeOtsuThreshold(gray) {
  const hist = new Uint32Array(256);
  for (let i = 0; i < gray.length; i++) hist[gray[i]]++;

  const total = gray.length;
  let sumAll = 0;
  for (let t = 0; t < 256; t++) sumAll += t * hist[t];

  let sumB = 0;
  let wB = 0;
  let maxVar = -1;
  let threshold = 128;

  for (let t = 0; t < 256; t++) {
    wB += hist[t];
    if (wB === 0) continue;
    const wF = total - wB;
    if (wF === 0) break;
    sumB += t * hist[t];
    const mB = sumB / wB;
    const mF = (sumAll - sumB) / wF;
    const between = wB * wF * (mB - mF) * (mB - mF);
    if (between > maxVar) {
      maxVar = between;
      threshold = t;
    }
  }

  return Math.max(20, Math.min(235, threshold));
}

export function suggestInvert(gray, w, h, threshold) {
  let darkBorder = 0;
  let totalBorder = 0;
  for (let x = 0; x < w; x++) {
    if (gray[x] < threshold) darkBorder++;
    if (gray[(h - 1) * w + x] < threshold) darkBorder++;
    totalBorder += 2;
  }
  for (let y = 1; y < h - 1; y++) {
    if (gray[y * w] < threshold) darkBorder++;
    if (gray[y * w + (w - 1)] < threshold) darkBorder++;
    totalBorder += 2;
  }
  // Wenn der Rand überwiegend dunkel ist, liegt wohl helles Zinn auf dunklem Hintergrund.
  return darkBorder / Math.max(1, totalBorder) > 0.55;
}

function dilate(src, w, h, radius) {
  const dst = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) {
    const y0 = Math.max(0, y - radius);
    const y1 = Math.min(h - 1, y + radius);
    for (let x = 0; x < w; x++) {
      const x0 = Math.max(0, x - radius);
      const x1 = Math.min(w - 1, x + radius);
      let hit = 0;
      for (let yy = y0; yy <= y1 && !hit; yy++) {
        const row = yy * w;
        for (let xx = x0; xx <= x1; xx++) {
          if (src[row + xx]) { hit = 1; break; }
        }
      }
      dst[y * w + x] = hit;
    }
  }
  return dst;
}

function erode(src, w, h, radius) {
  const dst = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) {
    const y0 = Math.max(0, y - radius);
    const y1 = Math.min(h - 1, y + radius);
    for (let x = 0; x < w; x++) {
      const x0 = Math.max(0, x - radius);
      const x1 = Math.min(w - 1, x + radius);
      let ok = 1;
      for (let yy = y0; yy <= y1 && ok; yy++) {
        const row = yy * w;
        for (let xx = x0; xx <= x1; xx++) {
          if (!src[row + xx]) { ok = 0; break; }
        }
      }
      dst[y * w + x] = ok;
    }
  }
  return dst;
}

function keepMainAndCountDroplets(mask, w, h) {
  const visited = new Uint8Array(w * h);
  const queue = new Int32Array(w * h);
  const components = [];

  for (let i = 0; i < w * h; i++) {
    if (!mask[i] || visited[i]) continue;
    let head = 0;
    let tail = 0;
    queue[tail++] = i;
    visited[i] = 1;
    let touchesBorder = false;

    while (head < tail) {
      const idx = queue[head++];
      const x = idx % w;
      const y = (idx - x) / w;
      if (x === 0 || y === 0 || x === w - 1 || y === h - 1) touchesBorder = true;

      if (x > 0 && mask[idx - 1] && !visited[idx - 1]) { visited[idx - 1] = 1; queue[tail++] = idx - 1; }
      if (x < w - 1 && mask[idx + 1] && !visited[idx + 1]) { visited[idx + 1] = 1; queue[tail++] = idx + 1; }
      if (y > 0 && mask[idx - w] && !visited[idx - w]) { visited[idx - w] = 1; queue[tail++] = idx - w; }
      if (y < h - 1 && mask[idx + w] && !visited[idx + w]) { visited[idx + w] = 1; queue[tail++] = idx + w; }
    }

    components.push({ start: i, area: tail, touchesBorder });
  }

  if (components.length === 0) {
    return { mainMask: new Uint8Array(w * h), mainArea: 0, dropletCount: 0, coverage: 0, tooMessy: true };
  }

  // Prefer largest non-border-touching component if it's substantial.
  components.sort((a, b) => b.area - a.area);
  const totalPixels = w * h;
  let chosen = components[0];
  if (chosen.touchesBorder && chosen.area > totalPixels * 0.55) {
    const inner = components.find((c) => !c.touchesBorder && c.area > totalPixels * 0.015);
    if (inner) chosen = inner;
  }

  const mainMask = new Uint8Array(w * h);
  let head = 0;
  let tail = 0;
  queue[tail++] = chosen.start;
  mainMask[chosen.start] = 1;
  while (head < tail) {
    const idx = queue[head++];
    const x = idx % w;
    const y = (idx - x) / w;
    if (x > 0 && mask[idx - 1] && !mainMask[idx - 1]) { mainMask[idx - 1] = 1; queue[tail++] = idx - 1; }
    if (x < w - 1 && mask[idx + 1] && !mainMask[idx + 1]) { mainMask[idx + 1] = 1; queue[tail++] = idx + 1; }
    if (y > 0 && mask[idx - w] && !mainMask[idx - w]) { mainMask[idx - w] = 1; queue[tail++] = idx - w; }
    if (y < h - 1 && mask[idx + w] && !mainMask[idx + w]) { mainMask[idx + w] = 1; queue[tail++] = idx + w; }
  }

  const minDropletArea = Math.max(18, chosen.area * 0.008);
  let dropletCount = 0;
  for (const c of components) {
    if (c === chosen) continue;
    if (!c.touchesBorder && c.area >= minDropletArea) dropletCount++;
  }

  const coverage = chosen.area / totalPixels;
  return {
    mainMask,
    mainArea: chosen.area,
    dropletCount: Math.min(dropletCount, 12),
    coverage,
    tooMessy: coverage < 0.008 || coverage > 0.88
  };
}

function analyzeAndFillHoles(mainMask, w, h, mainArea) {
  const bgVisited = new Uint8Array(w * h);
  const queue = new Int32Array(w * h);
  let head = 0;
  let tail = 0;

  const pushIfBg = (idx) => {
    if (!mainMask[idx] && !bgVisited[idx]) {
      bgVisited[idx] = 1;
      queue[tail++] = idx;
    }
  };

  for (let x = 0; x < w; x++) {
    pushIfBg(x);
    pushIfBg((h - 1) * w + x);
  }
  for (let y = 0; y < h; y++) {
    pushIfBg(y * w);
    pushIfBg(y * w + (w - 1));
  }

  while (head < tail) {
    const idx = queue[head++];
    const x = idx % w;
    const y = (idx - x) / w;
    if (x > 0) pushIfBg(idx - 1);
    if (x < w - 1) pushIfBg(idx + 1);
    if (y > 0) pushIfBg(idx - w);
    if (y < h - 1) pushIfBg(idx + w);
  }

  // Innere Regionen: winzige Glanzlöcher schliessen, echte Öffnungen (z. B. Ring/Schlüssel) zählen!
  const minRealHole = Math.max(24, mainArea * 0.018);
  const filledMask = new Uint8Array(mainMask);
  let holeCount = 0;

  for (let i = 0; i < w * h; i++) {
    if (mainMask[i] || bgVisited[i]) continue;
    let hHead = 0;
    let hTail = 0;
    queue[hTail++] = i;
    bgVisited[i] = 1;
    const pixels = [i];

    while (hHead < hTail) {
      const idx = queue[hHead++];
      const x = idx % w;
      const y = (idx - x) / w;
      const neighbors = [];
      if (x > 0) neighbors.push(idx - 1);
      if (x < w - 1) neighbors.push(idx + 1);
      if (y > 0) neighbors.push(idx - w);
      if (y < h - 1) neighbors.push(idx + w);
      for (const n of neighbors) {
        if (!mainMask[n] && !bgVisited[n]) {
          bgVisited[n] = 1;
          queue[hTail++] = n;
          pixels.push(n);
        }
      }
    }

    if (pixels.length >= minRealHole) {
      holeCount++;
    } else {
      for (const px of pixels) filledMask[px] = 1;
    }
  }

  let area = 0;
  for (let i = 0; i < filledMask.length; i++) if (filledMask[i]) area++;

  return { mask: filledMask, area, holeCount: Math.min(holeCount, 5) };
}

export function segmentTinMask(gray, w, h, threshold, invert = false, closeRadius = 1) {
  let raw = new Uint8Array(w * h);
  for (let i = 0; i < gray.length; i++) {
    const isDark = gray[i] < threshold;
    raw[i] = invert ? (isDark ? 0 : 1) : (isDark ? 1 : 0);
  }

  // Morphologisches Schliessen verbindet dünne Zinn-Ärmchen & füllt Mikro-Glanzpunkte.
  if (closeRadius > 0) {
    raw = erode(dilate(raw, w, h, closeRadius), w, h, closeRadius);
  }

  const { mainMask, mainArea, dropletCount, coverage, tooMessy } = keepMainAndCountDroplets(raw, w, h);
  if (mainArea === 0) {
    return { mask: mainMask, width: w, height: h, area: 0, holeCount: 0, dropletCount: 0, coverage: 0, tooMessy: true };
  }

  const { mask, area, holeCount } = analyzeAndFillHoles(mainMask, w, h, mainArea);
  return {
    mask,
    width: w,
    height: h,
    area,
    holeCount,
    dropletCount,
    coverage,
    tooMessy
  };
}
