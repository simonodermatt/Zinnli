/**
 * Zinnli Demo-Generator
 * Erzeugt realistisch wirkende Zinnguss-Testfotos auf weissem Papier,
 * die ECHT durch die CV-Pipeline laufen – ideal zum Testen vor Silvester!
 */

const DEMO_IDS = ['herz', 'schluessel', 'krone', 'stern', 'drache', 'katze'];
let demoCursor = 0;

export function generateDemoTinCanvas(symbols, forcedId = null) {
  const candidates = DEMO_IDS.map((id) => symbols.find((s) => s.id === id)).filter(Boolean);
  const sym = forcedId
    ? symbols.find((s) => s.id === forcedId) || candidates[0] || symbols[0]
    : candidates[demoCursor++ % candidates.length] || symbols[0];

  const size = 640;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Weiches, leicht beleuchtetes Papier als Hintergrund
  const bg = ctx.createRadialGradient(size * 0.45, size * 0.42, 40, size * 0.5, size * 0.5, size * 0.72);
  bg.addColorStop(0, '#f7f5ef');
  bg.addColorStop(0.7, '#e7e3d8');
  bg.addColorStop(1, '#d4cfc2');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  // Dezente Papier-Körnung
  ctx.fillStyle = 'rgba(120,115,100,0.035)';
  for (let i = 0; i < 650; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    ctx.fillRect(x, y, 2, 2);
  }

  // Realistisches leicht gedrehtes Zinnstück mit Schatten & Metall-Glanz
  const rotDeg = (Math.random() - 0.5) * 42;
  const scale = 3.85 + Math.random() * 0.45;
  const path = new Path2D(sym.svgPath);

  ctx.save();
  ctx.translate(size / 2, size / 2);
  ctx.rotate((rotDeg * Math.PI) / 180);
  ctx.scale(scale, scale);
  ctx.translate(-50, -50);

  // Weicher Schlagschatten
  ctx.save();
  ctx.shadowColor = 'rgba(20, 26, 42, 0.36)';
  ctx.shadowBlur = 6;
  ctx.shadowOffsetX = 3;
  ctx.shadowOffsetY = 4;
  ctx.fillStyle = '#474f5e';
  ctx.fill(path, 'evenodd');
  ctx.restore();

  // Dunkelmetallischer Zinn-Körper (guter Kontrast zu weissem Blatt!)
  const tin = ctx.createLinearGradient(12, 10, 88, 92);
  tin.addColorStop(0, '#2a3140');
  tin.addColorStop(0.32, '#5c6678');
  tin.addColorStop(0.48, '#7e889b');
  tin.addColorStop(0.65, '#3b4352');
  tin.addColorStop(1, '#1f2531');
  ctx.fillStyle = tin;
  ctx.fill(path, 'evenodd');

  // Feiner Metall-Rand
  ctx.lineWidth = 1.4;
  ctx.strokeStyle = 'rgba(18, 22, 32, 0.65)';
  ctx.stroke(path);
  ctx.restore();

  // 1–3 kleine abgebrochene Nebentropfen (wie beim echten Zinngiessen!)
  const drops = 1 + Math.floor(Math.random() * 3);
  for (let i = 0; i < drops; i++) {
    const angle = Math.random() * Math.PI * 2;
    const dist = 205 + Math.random() * 58;
    const dx = size / 2 + Math.cos(angle) * dist;
    const dy = size / 2 + Math.sin(angle) * dist;
    const r = 7 + Math.random() * 9;
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(dx, dy, r * 1.15, r * 0.85, angle, 0, Math.PI * 2);
    ctx.fillStyle = '#3b4352';
    ctx.shadowColor = 'rgba(20, 26, 42, 0.3)';
    ctx.shadowBlur = 4;
    ctx.fill();
    ctx.restore();
  }

  return { canvas, demoName: sym.name, demoEmoji: sym.emoji };
}
