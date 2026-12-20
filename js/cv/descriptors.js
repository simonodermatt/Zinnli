/**
 * Zinnli CV – Skalen- & rotationsinvariante Form-Deskriptoren
 * Kombiniert Hu-Momente, Fourier-Deskriptoren, Solidity, Circularity, Aspect Ratio, Rauigkeit & Löcher.
 */

import {
  computeConvexHull,
  polygonArea,
  polygonPerimeter,
  resampleClosedContour
} from './contour.js';

function computeHuAndAxis(mask, w, h) {
  let m00 = 0, m10 = 0, m01 = 0;
  for (let y = 0; y < h; y++) {
    const row = y * w;
    for (let x = 0; x < w; x++) {
      if (mask[row + x]) {
        m00++;
        m10 += x;
        m01 += y;
      }
    }
  }
  if (m00 === 0) {
    return {
      cx: w / 2,
      cy: h / 2,
      area: 0,
      aspectRatio: 1,
      hu: [0, 0, 0, 0, 0, 0, 0]
    };
  }

  const cx = m10 / m00;
  const cy = m01 / m00;

  let mu20 = 0, mu02 = 0, mu11 = 0;
  let mu30 = 0, mu03 = 0, mu21 = 0, mu12 = 0;

  for (let y = 0; y < h; y++) {
    const dy = y - cy;
    const dy2 = dy * dy;
    const row = y * w;
    for (let x = 0; x < w; x++) {
      if (!mask[row + x]) continue;
      const dx = x - cx;
      const dx2 = dx * dx;
      mu20 += dx2;
      mu02 += dy2;
      mu11 += dx * dy;
      mu30 += dx2 * dx;
      mu03 += dy2 * dy;
      mu21 += dx2 * dy;
      mu12 += dx * dy2;
    }
  }

  // Eigenvalues of covariance -> rotation-invariant aspect ratio
  const disc = Math.sqrt(Math.max(0, (mu20 - mu02) * (mu20 - mu02) + 4 * mu11 * mu11));
  const l1 = 0.5 * (mu20 + mu02 + disc);
  const l2 = Math.max(1e-6, 0.5 * (mu20 + mu02 - disc));
  const aspectRatio = Math.min(5, Math.sqrt(l1 / l2));

  // Scale-normalized central moments
  const n2 = m00 * m00;
  const n25 = Math.pow(m00, 2.5);
  const eta20 = mu20 / n2;
  const eta02 = mu02 / n2;
  const eta11 = mu11 / n2;
  const eta30 = mu30 / n25;
  const eta03 = mu03 / n25;
  const eta21 = mu21 / n25;
  const eta12 = mu12 / n25;

  const h1 = eta20 + eta02;
  const h2 = (eta20 - eta02) ** 2 + 4 * eta11 * eta11;
  const h3 = (eta30 - 3 * eta12) ** 2 + (3 * eta21 - eta03) ** 2;
  const h4 = (eta30 + eta12) ** 2 + (eta21 + eta03) ** 2;
  const h5 =
    (eta30 - 3 * eta12) * (eta30 + eta12) * ((eta30 + eta12) ** 2 - 3 * (eta21 + eta03) ** 2) +
    (3 * eta21 - eta03) * (eta21 + eta03) * (3 * (eta30 + eta12) ** 2 - (eta21 + eta03) ** 2);
  const h6 =
    (eta20 - eta02) * ((eta30 + eta12) ** 2 - (eta21 + eta03) ** 2) +
    4 * eta11 * (eta30 + eta12) * (eta21 + eta03);
  const h7 =
    (3 * eta21 - eta03) * (eta30 + eta12) * ((eta30 + eta12) ** 2 - 3 * (eta21 + eta03) ** 2) -
    (eta30 - 3 * eta12) * (eta21 + eta03) * (3 * (eta30 + eta12) ** 2 - (eta21 + eta03) ** 2);

  const logHu = (v) => {
    if (Math.abs(v) < 1e-18) return 0;
    return -Math.sign(v) * Math.log10(Math.abs(v));
  };

  return {
    cx,
    cy,
    area: m00,
    aspectRatio,
    hu: [logHu(h1), logHu(h2), logHu(h3), logHu(h4), logHu(h5), logHu(h6), logHu(h7)]
  };
}

function computeFourierDescriptors(contour, harmonics = 10) {
  const N = 64;
  const pts = resampleClosedContour(contour, N);
  if (pts.length < N) return new Array(harmonics - 1).fill(0);

  let cx = 0, cy = 0;
  for (const [x, y] of pts) { cx += x; cy += y; }
  cx /= N;
  cy /= N;

  const mags = [];
  for (let k = 1; k <= harmonics; k++) {
    let re = 0, im = 0;
    for (let n = 0; n < N; n++) {
      const x = pts[n][0] - cx;
      const y = pts[n][1] - cy;
      const angle = (-2 * Math.PI * k * n) / N;
      const c = Math.cos(angle);
      const s = Math.sin(angle);
      re += x * c - y * s;
      im += x * s + y * c;
    }
    mags.push(Math.hypot(re, im));
  }

  const base = Math.max(1e-6, mags[0]);
  const out = [];
  for (let i = 1; i < mags.length; i++) {
    out.push(mags[i] / base);
  }
  return out;
}

export function extractShapeDescriptors(mask, w, h, contour, holeCount = 0) {
  const moments = computeHuAndAxis(mask, w, h);
  const perimeter = polygonPerimeter(contour, true);
  const hull = computeConvexHull(contour);
  const hullArea = Math.max(1, polygonArea(hull));
  const hullPerimeter = Math.max(1, polygonPerimeter(hull, true));

  const solidity = Math.min(1, moments.area / hullArea);
  const circularity = Math.min(1, (4 * Math.PI * moments.area) / Math.max(1, perimeter * perimeter));
  const roughness = Math.min(4, perimeter / hullPerimeter);
  const fourier = computeFourierDescriptors(contour, 10);

  // Radiale Streuung (unterscheidet runde von stern-/zackenartigen Formen)
  let meanR = 0;
  const radii = new Array(contour.length);
  for (let i = 0; i < contour.length; i++) {
    const r = Math.hypot(contour[i][0] - moments.cx, contour[i][1] - moments.cy);
    radii[i] = r;
    meanR += r;
  }
  meanR = Math.max(1e-6, meanR / Math.max(1, contour.length));
  let varR = 0;
  for (let i = 0; i < radii.length; i++) {
    const d = (radii[i] - meanR) / meanR;
    varR += d * d;
  }
  const radialSpread = Math.sqrt(varR / Math.max(1, radii.length));

  return {
    cx: moments.cx,
    cy: moments.cy,
    area: moments.area,
    aspectRatio: moments.aspectRatio,
    solidity,
    circularity,
    roughness,
    radialSpread,
    holes: Math.min(3, holeCount),
    hu: moments.hu,
    fourier
  };
}
