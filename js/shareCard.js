/**
 * Zinnli Share-Card Generator
 * Rendert eine teilbare 1080x1350 PNG-Karte für WhatsApp, Instagram & Silvester-Gruppenchats.
 */

import { t } from './i18n.js';

function wrapText(ctx, text, maxWidth) {
  const words = text.split(/\s+/);
  const lines = [];
  let current = '';
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawStar(ctx, cx, cy, r, color) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(cx, cy - r);
  ctx.quadraticCurveTo(cx + r * 0.18, cy - r * 0.18, cx + r, cy);
  ctx.quadraticCurveTo(cx + r * 0.18, cy + r * 0.18, cx, cy + r);
  ctx.quadraticCurveTo(cx - r * 0.18, cy + r * 0.18, cx - r, cy);
  ctx.quadraticCurveTo(cx - r * 0.18, cy - r * 0.18, cx, cy - r);
  ctx.fill();
  ctx.restore();
}

async function loadLogo() {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = './logo.png';
  });
}

export async function renderShareCardBlob(prediction, contourPts = null) {
  const W = 1080;
  const H = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  // Hintergrund: tiefer Silvester-Nachthimmel
  const bg = ctx.createRadialGradient(W * 0.5, H * 0.25, 60, W * 0.5, H * 0.45, 920);
  bg.addColorStop(0, '#1c2452');
  bg.addColorStop(0.45, '#101634');
  bg.addColorStop(1, '#080c1d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Sterne & Funken
  for (let i = 0; i < 65; i++) {
    const x = (Math.sin(i * 19.3) * 0.5 + 0.5) * W;
    const y = (Math.cos(i * 37.7) * 0.5 + 0.5) * H;
    const r = (i % 3) + 1;
    ctx.fillStyle = `rgba(255, 224, 150, ${0.18 + (i % 5) * 0.1})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  drawStar(ctx, 130, 175, 24, '#ffd166');
  drawStar(ctx, 945, 210, 20, '#67e8f9');
  drawStar(ctx, 900, 1140, 22, '#ffd166');
  drawStar(ctx, 145, 1120, 16, '#67e8f9');

  // Header mit Logo
  const logo = await loadLogo();
  if (logo) {
    ctx.save();
    roundRect(ctx, 470, 56, 140, 140, 34);
    ctx.clip();
    ctx.drawImage(logo, 470, 56, 140, 140);
    ctx.restore();
  }

  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd166';
  ctx.font = '700 30px system-ui, -apple-system, sans-serif';
  ctx.fillText(t('shareHeader', { year: prediction.year }), W / 2, 242);

  if (prediction.personName) {
    ctx.fillStyle = '#a5f3fc';
    ctx.font = '600 34px system-ui, -apple-system, sans-serif';
    ctx.fillText(t('shareFor', { name: prediction.personName }), W / 2, 290);
  }

  // Hauptkarte
  roundRect(ctx, 76, 326, W - 152, 870, 44);
  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(255, 209, 102, 0.32)';
  ctx.stroke();

  // Silhouette (echter Scan-Umriss mit Neon-Glow + Symbol-Hint)
  ctx.save();
  const cx = W / 2;
  const cy = 500;
  const glow = ctx.createRadialGradient(cx, cy, 10, cx, cy, 165);
  glow.addColorStop(0, 'rgba(103, 232, 249, 0.25)');
  glow.addColorStop(1, 'rgba(103, 232, 249, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(cx, cy, 165, 0, Math.PI * 2);
  ctx.fill();

  if (contourPts && contourPts.length > 5) {
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const [px, py] of contourPts) {
      if (px < minX) minX = px;
      if (py < minY) minY = py;
      if (px > maxX) maxX = px;
      if (py > maxY) maxY = py;
    }
    const bw = Math.max(1, maxX - minX);
    const bh = Math.max(1, maxY - minY);
    const s = Math.min(230 / bw, 230 / bh);
    const ox = cx - (minX + bw / 2) * s;
    const oy = cy - (minY + bh / 2) * s;

    ctx.beginPath();
    contourPts.forEach(([px, py], idx) => {
      const x = ox + px * s;
      const y = oy + py * s;
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fillStyle = 'rgba(203, 213, 225, 0.28)';
    ctx.fill();
    ctx.shadowColor = '#67e8f9';
    ctx.shadowBlur = 22;
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#67e8f9';
    ctx.stroke();
  } else {
    ctx.translate(cx - 110, cy - 110);
    ctx.scale(2.2, 2.2);
    const p = new Path2D(prediction.svgPath);
    ctx.fillStyle = 'rgba(226, 232, 240, 0.85)';
    ctx.shadowColor = '#67e8f9';
    ctx.shadowBlur = 20;
    ctx.fill(p, 'evenodd');
  }
  ctx.restore();

  // Symbol-Name + Glückssterne
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 66px system-ui, -apple-system, sans-serif';
  ctx.fillText(`${prediction.emoji}  ${prediction.symbolName}`, W / 2, 712);

  const stars = '★'.repeat(prediction.luck) + '☆'.repeat(5 - prediction.luck);
  ctx.fillStyle = '#ffd166';
  ctx.font = '600 34px system-ui, -apple-system, sans-serif';
  ctx.fillText(t('shareLuckLine', { stars, conf: prediction.confidence }), W / 2, 766);

  // Haupttext
  ctx.fillStyle = '#e2e8f0';
  ctx.font = '400 35px system-ui, -apple-system, sans-serif';
  const lines = wrapText(ctx, prediction.mainText, W - 248);
  let y = 842;
  for (const line of lines.slice(0, 5)) {
    ctx.fillText(line, W / 2, y);
    y += 48;
  }

  // Motto-Box
  roundRect(ctx, 132, Math.max(y + 22, 1020), W - 264, 118, 26);
  ctx.fillStyle = 'rgba(255, 209, 102, 0.12)';
  ctx.fill();
  ctx.fillStyle = '#ffd166';
  ctx.font = '700 24px system-ui, -apple-system, sans-serif';
  ctx.fillText(t('shareMottoLabel', { year: prediction.year }), W / 2, Math.max(y + 62, 1060));
  ctx.fillStyle = '#fff8e1';
  ctx.font = '600 31px system-ui, -apple-system, sans-serif';
  ctx.fillText(`„${prediction.motto}“`, W / 2, Math.max(y + 106, 1104));

  // Footer
  ctx.fillStyle = 'rgba(203, 213, 225, 0.6)';
  ctx.font = '500 24px system-ui, -apple-system, sans-serif';
  ctx.fillText(t('shareFooter'), W / 2, 1280);

  return new Promise((resolve) => canvas.toBlob((blob) => resolve(blob), 'image/png'));
}

export async function shareOrDownloadCard(prediction, contourPts = null) {
  const blob = await renderShareCardBlob(prediction, contourPts);
  if (!blob) throw new Error('Share-Karte konnte nicht erzeugt werden.');

  const safeName = prediction.symbolId || 'orakel';
  const file = new File([blob], `zinnli-${prediction.year}-${safeName}.png`, { type: 'image/png' });
  const shareText = t('shareText', {
    year: prediction.year,
    emoji: prediction.emoji,
    name: prediction.symbolName,
    motto: prediction.motto
  });

  if (navigator.canShare && navigator.canShare({ files: [file] }) && navigator.share) {
    try {
      await navigator.share({
        title: t('shareTitle', { year: prediction.year }),
        text: shareText,
        files: [file]
      });
      return 'shared';
    } catch (err) {
      if (err && err.name === 'AbortError') return 'cancelled';
    }
  }

  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = file.name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  return 'downloaded';
}
