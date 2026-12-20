/**
 * Zinnli CV – Konturverfolgung (Moore-Neighbor), Glättung, Konvexe Hülle & Resampling
 */

// Clockwise 8-neighborhood offsets starting from West (left)
const DIRS = [
  [-1, 0],  // 0: W
  [-1, -1], // 1: NW
  [0, -1],  // 2: N
  [1, -1],  // 3: NE
  [1, 0],   // 4: E
  [1, 1],   // 5: SE
  [0, 1],   // 6: S
  [-1, 1]   // 7: SW
];

export function traceOuterContour(mask, w, h) {
  let startX = -1;
  let startY = -1;
  for (let y = 0; y < h && startY === -1; y++) {
    const row = y * w;
    for (let x = 0; x < w; x++) {
      if (mask[row + x]) {
        startX = x;
        startY = y;
        break;
      }
    }
  }
  if (startX === -1) return [];

  const isOn = (x, y) => x >= 0 && y >= 0 && x < w && y < h && mask[y * w + x] === 1;

  const contour = [];
  let cx = startX;
  let cy = startY;
  let backDir = 0; // we entered from W (always background since left-most)
  const maxSteps = Math.min(24000, w * h * 2);

  for (let step = 0; step < maxSteps; step++) {
    contour.push([cx, cy]);

    let found = false;
    const searchStart = (backDir + 1) % 8;
    for (let i = 0; i < 8; i++) {
      const dir = (searchStart + i) % 8;
      const nx = cx + DIRS[dir][0];
      const ny = cy + DIRS[dir][1];
      if (isOn(nx, ny)) {
        // Exakte Rückblick-Richtung zum zuletzt besuchten Hintergrundpixel (kardinal: +6, diagonal: +5)
        backDir = dir % 2 === 0 ? (dir + 6) % 8 : (dir + 5) % 8;
        cx = nx;
        cy = ny;
        found = true;
        break;
      }
    }

    if (!found) break;
    if (cx === startX && cy === startY && step > 2) break;
  }

  return contour;
}

export function polygonPerimeter(pts, closed = true) {
  if (pts.length < 2) return 0;
  let len = 0;
  const n = closed ? pts.length : pts.length - 1;
  for (let i = 0; i < n; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    len += Math.hypot(b[0] - a[0], b[1] - a[1]);
  }
  return len;
}

export function polygonArea(pts) {
  if (pts.length < 3) return 0;
  let sum = 0;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    sum += a[0] * b[1] - b[0] * a[1];
  }
  return Math.abs(sum) * 0.5;
}

export function computeBoundingBox(pts) {
  if (!pts.length) return { minX: 0, minY: 0, maxX: 0, maxY: 0, width: 0, height: 0 };
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const [x, y] of pts) {
    if (x < minX) minX = x;
    if (y < minY) minY = y;
    if (x > maxX) maxX = x;
    if (y > maxY) maxY = y;
  }
  return { minX, minY, maxX, maxY, width: maxX - minX, height: maxY - minY };
}

export function computeConvexHull(points) {
  if (points.length <= 3) return points.slice();
  const sorted = points.slice().sort((a, b) => (a[0] === b[0] ? a[1] - b[1] : a[0] - b[0]));
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);

  const lower = [];
  for (const p of sorted) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) {
      lower.pop();
    }
    lower.push(p);
  }
  const upper = [];
  for (let i = sorted.length - 1; i >= 0; i--) {
    const p = sorted[i];
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) {
      upper.pop();
    }
    upper.push(p);
  }
  lower.pop();
  upper.pop();
  return lower.concat(upper);
}

function perpDistance(pt, a, b) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const mag = Math.hypot(dx, dy);
  if (mag === 0) return Math.hypot(pt[0] - a[0], pt[1] - a[1]);
  return Math.abs(dy * pt[0] - dx * pt[1] + b[0] * a[1] - b[1] * a[0]) / mag;
}

function dpOpen(pts, eps) {
  if (pts.length <= 2) return pts;
  let maxDist = -1;
  let idx = 0;
  const start = pts[0];
  const end = pts[pts.length - 1];
  for (let i = 1; i < pts.length - 1; i++) {
    const d = perpDistance(pts[i], start, end);
    if (d > maxDist) {
      maxDist = d;
      idx = i;
    }
  }
  if (maxDist > eps) {
    const left = dpOpen(pts.slice(0, idx + 1), eps);
    const right = dpOpen(pts.slice(idx), eps);
    return left.slice(0, -1).concat(right);
  }
  return [start, end];
}

export function simplifyContour(contour, epsilon = 1.4) {
  if (contour.length < 12) return contour.slice();
  const half = Math.floor(contour.length / 2);
  const a = dpOpen(contour.slice(0, half + 1), epsilon);
  const b = dpOpen(contour.slice(half).concat([contour[0]]), epsilon);
  return a.slice(0, -1).concat(b.slice(0, -1));
}

export function resampleClosedContour(pts, n = 64) {
  if (pts.length < 3) return pts.slice();
  const totalLen = polygonPerimeter(pts, true);
  if (totalLen === 0) return pts.slice(0, n);

  const step = totalLen / n;
  const out = [pts[0]];
  let accum = 0;
  let target = step;
  let i = 0;
  let prev = pts[0];

  while (out.length < n && i < pts.length) {
    const next = pts[(i + 1) % pts.length];
    const segLen = Math.hypot(next[0] - prev[0], next[1] - prev[1]);
    if (accum + segLen >= target && segLen > 0) {
      const ratio = (target - accum) / segLen;
      const interp = [prev[0] + ratio * (next[0] - prev[0]), prev[1] + ratio * (next[1] - prev[1])];
      out.push(interp);
      accum = target;
      prev = interp;
      target += step;
    } else {
      accum += segLen;
      prev = next;
      i++;
    }
  }

  while (out.length < n) out.push(pts[pts.length - 1]);
  return out;
}

export function rotateContourPoints(pts, degrees) {
  if (!pts.length || degrees === 0) return pts;
  const bbox = computeBoundingBox(pts);
  const cx = bbox.minX + bbox.width / 2;
  const cy = bbox.minY + bbox.height / 2;
  const rad = (degrees * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  return pts.map(([x, y]) => {
    const dx = x - cx;
    const dy = y - cy;
    return [cx + dx * cos - dy * sin, cy + dx * sin + dy * cos];
  });
}
