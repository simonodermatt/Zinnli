/**
 * Zinnli – Hauptsteuerung (Zero-Build ES-Module PWA mit Auto-Translate)
 */

import { ZINNLI_CONFIG } from './config.js';
import {
  getLangState,
  refreshLangState,
  setStoredLangPref,
  loadSymbolPack,
  localizeSymbol,
  applyDomTranslations,
  translatePredictionOnline,
  t
} from './i18n.js';
import {
  prepareAnalysisCanvas,
  toBlurredGrayscale,
  computeOtsuThreshold,
  suggestInvert,
  segmentTinMask
} from './cv/preprocess.js';
import {
  traceOuterContour,
  simplifyContour
} from './cv/contour.js';
import { extractShapeDescriptors } from './cv/descriptors.js';
import { buildTemplateIndex, matchShape } from './cv/matcher.js';
import {
  startLiveCamera,
  stopLiveCamera,
  captureVideoFrame,
  loadImageFileToCanvas
} from './camera.js';
import { generateDemoTinCanvas } from './demo.js';
import { createPrediction } from './oracle.js';
import { shareOrDownloadCard } from './shareCard.js';
import {
  loadHistory,
  saveToHistory,
  deleteHistoryItem,
  clearHistory
} from './history.js';
import { initStarfield, launchSparkBurst, playOracleChime } from './fx.js';

const state = {
  baseSymbols: [],
  symbols: [],
  symbolPack: null,
  mode: 'funny',
  personName: '',
  soundEnabled: false,
  deferredInstallPrompt: null,
  // Aktueller Scan
  sourceCanvas: null,
  analysisCanvas: null,
  gray: null,
  width: 0,
  height: 0,
  threshold: 128,
  invert: false,
  showMask: false,
  segmentation: null,
  contour: [],
  descriptors: null,
  matches: [],
  isLowConfidence: false,
  activePrediction: null,
  currentScanSaved: false
};

const $ = (id) => document.getElementById(id);

const screens = {
  home: $('screen-home'),
  camera: $('screen-camera'),
  tune: $('screen-tune'),
  reveal: $('screen-reveal'),
  result: $('screen-result')
};

let toastTimer = null;
function showToast(msg, duration = 2600) {
  const el = $('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), duration);
}

function showScreen(name) {
  if (name !== 'camera') stopLiveCamera();
  Object.entries(screens).forEach(([key, el]) => {
    el.classList.toggle('active', key === name);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function syncModeButtons() {
  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.mode === state.mode);
  });
}

function updateLangUI() {
  const ls = getLangState();
  const displayCode = (ls.onlineTarget || ls.uiLang).toUpperCase();
  $('lang-badge').textContent = displayCode;
  $('lang-auto-sub').textContent = ls.deviceRaw.toUpperCase();

  document.querySelectorAll('.lang-option').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === ls.pref);
  });

  const note = $('lang-note');
  if (ls.onlineTarget) {
    note.textContent = t('langAutoOnlineNote', { detected: ls.deviceRaw.toUpperCase() });
  } else if (ls.isAuto) {
    note.textContent = t('langAutoDesc', { detected: ls.deviceRaw.toUpperCase() });
  } else {
    note.textContent = '';
  }
}

async function applyLanguageAndPack() {
  const ls = refreshLangState();
  state.symbolPack = await loadSymbolPack(ls.uiLang);
  state.symbols = state.baseSymbols.map((sym) => localizeSymbol(sym, state.symbolPack));

  // Matches mit lokalisierten Namen aktualisieren
  if (state.matches.length) {
    state.matches = state.matches.map((m) => {
      const updated = state.symbols.find((s) => s.id === m.symbol.id);
      return updated ? { ...m, symbol: updated } : m;
    });
  }

  applyDomTranslations(ZINNLI_CONFIG.targetYear);
  updateLangUI();

  if (state.gray) renderTunePreview();
  if (state.activePrediction) {
    const sym = state.symbols.find((s) => s.id === state.activePrediction.symbolId);
    if (sym) {
      applySelectedSymbol(sym, state.activePrediction.confidence, false);
    } else {
      renderResultView();
    }
  }
}

function updateHistoryBadge() {
  const count = loadHistory().length;
  const badge = $('history-count');
  badge.textContent = String(count);
  badge.classList.toggle('hidden', count === 0);
}

function isStandalone() {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true
  );
}

function isIOS() {
  return /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
}

function rotateCanvas90(srcCanvas) {
  const out = document.createElement('canvas');
  out.width = srcCanvas.height;
  out.height = srcCanvas.width;
  const ctx = out.getContext('2d');
  ctx.translate(out.width / 2, out.height / 2);
  ctx.rotate(Math.PI / 2);
  ctx.drawImage(srcCanvas, -srcCanvas.width / 2, -srcCanvas.height / 2);
  return out;
}

function loadSourceIntoTuner(canvas, label = '') {
  state.sourceCanvas = canvas;
  const prep = prepareAnalysisCanvas(canvas, ZINNLI_CONFIG.analysisSize);
  state.analysisCanvas = prep.canvas;
  state.width = prep.width;
  state.height = prep.height;
  state.gray = toBlurredGrayscale(prep.canvas);
  state.threshold = computeOtsuThreshold(state.gray);
  state.invert = suggestInvert(state.gray, state.width, state.height, state.threshold);
  state.showMask = false;
  state.currentScanSaved = false;

  $('slider-threshold').value = String(state.threshold);
  $('threshold-value').textContent = String(state.threshold);
  $('btn-toggle-invert').classList.toggle('active', state.invert);
  $('btn-toggle-invert').setAttribute('aria-pressed', String(state.invert));
  $('btn-toggle-mask').classList.toggle('active', false);
  $('btn-toggle-mask').setAttribute('aria-pressed', 'false');

  recomputeSegmentation();
  showScreen('tune');
  if (label) showToast(label, 2200);
}

function recomputeSegmentation() {
  if (!state.gray) return;

  const seg = segmentTinMask(state.gray, state.width, state.height, state.threshold, state.invert, 1);
  state.segmentation = seg;

  if (seg.area > 12) {
    const raw = traceOuterContour(seg.mask, state.width, state.height);
    const simple = simplifyContour(raw, 1.35);
    state.contour = simple.length >= 4 ? simple : raw;
    state.descriptors = extractShapeDescriptors(
      seg.mask,
      state.width,
      state.height,
      state.contour,
      seg.holeCount
    );
  } else {
    state.contour = [];
    state.descriptors = null;
  }

  renderTunePreview();
}

function renderTunePreview() {
  const canvas = $('tune-canvas');
  const w = state.width;
  const h = state.height;
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  if (state.showMask && state.segmentation) {
    const img = ctx.createImageData(w, h);
    const mask = state.segmentation.mask;
    for (let i = 0; i < mask.length; i++) {
      const p = i * 4;
      if (mask[i]) {
        img.data[p] = 103;
        img.data[p + 1] = 232;
        img.data[p + 2] = 249;
        img.data[p + 3] = 255;
      } else {
        img.data[p] = 11;
        img.data[p + 1] = 16;
        img.data[p + 2] = 38;
        img.data[p + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  } else {
    ctx.drawImage(state.analysisCanvas, 0, 0, w, h);
    ctx.fillStyle = 'rgba(7, 11, 28, 0.22)';
    ctx.fillRect(0, 0, w, h);
  }

  if (state.contour.length > 3) {
    ctx.save();
    ctx.beginPath();
    state.contour.forEach(([x, y], idx) => {
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fillStyle = state.showMask ? 'rgba(103, 232, 249, 0.12)' : 'rgba(103, 232, 249, 0.22)';
    ctx.fill();
    ctx.shadowColor = '#67e8f9';
    ctx.shadowBlur = 10;
    ctx.lineWidth = 2.6;
    ctx.strokeStyle = '#67e8f9';
    ctx.stroke();
    ctx.restore();
  }

  const chips = $('tune-chips');
  chips.innerHTML = '';
  const seg = state.segmentation;
  const warn = $('tune-warning');
  const analyzeBtn = $('btn-analyze');

  if (!seg || state.contour.length < 4) {
    $('tune-status').textContent = t('tuneNoContour');
    warn.textContent = t('tuneNoContourWarn');
    warn.classList.remove('hidden');
    analyzeBtn.disabled = true;
    return;
  }

  analyzeBtn.disabled = false;
  const addChip = (text) => {
    const span = document.createElement('span');
    span.className = 'preview-chip';
    span.textContent = text;
    chips.appendChild(span);
  };

  addChip(t('tuneContourOk'));
  if (seg.holeCount > 0) {
    addChip(seg.holeCount > 1 ? t('tuneHoleMany', { n: seg.holeCount }) : t('tuneHoleOne'));
  }
  if (seg.dropletCount > 0) addChip(t('tuneDrop', { n: seg.dropletCount }));

  if (seg.tooMessy) {
    $('tune-status').textContent = t('tuneMessy');
    warn.textContent = t('tuneMessyWarn');
    warn.classList.remove('hidden');
  } else {
    $('tune-status').textContent = t('tuneLooksGood');
    warn.classList.add('hidden');
  }
}

function drawContourOnCanvas(canvas, contourPts, stroke = '#67e8f9') {
  const ctx = canvas.getContext('2d');
  const size = 160;
  canvas.width = size;
  canvas.height = size;
  ctx.clearRect(0, 0, size, size);

  if (!contourPts || contourPts.length < 3) return;
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const [x, y] of contourPts) {
    if (x < minX) minX = x;
    if (y < minY) minY = y;
    if (x > maxX) maxX = x;
    if (y > maxY) maxY = y;
  }
  const bw = Math.max(1, maxX - minX);
  const bh = Math.max(1, maxY - minY);
  const pad = 18;
  const scale = Math.min((size - pad * 2) / bw, (size - pad * 2) / bh);
  const ox = size / 2 - (minX + bw / 2) * scale;
  const oy = size / 2 - (minY + bh / 2) * scale;

  ctx.save();
  ctx.beginPath();
  contourPts.forEach(([x, y], i) => {
    const px = ox + x * scale;
    const py = oy + y * scale;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  });
  ctx.closePath();
  ctx.fillStyle = 'rgba(203, 213, 225, 0.28)';
  ctx.fill();
  ctx.shadowColor = stroke;
  ctx.shadowBlur = 14;
  ctx.lineWidth = 4;
  ctx.strokeStyle = stroke;
  ctx.stroke();
  ctx.restore();
}

function runAnalysisAndReveal() {
  if (!state.descriptors || !state.symbols.length) {
    showToast(t('toastNeedContour'));
    return;
  }

  state.personName = $('input-name').value.trim();
  const matchResult = matchShape(state.descriptors, state.symbols, 5);
  state.matches = matchResult.topMatches;
  state.isLowConfidence = matchResult.isLowConfidence;

  drawContourOnCanvas($('reveal-canvas'), state.contour, '#67e8f9');
  showScreen('reveal');

  const phrases = [
    [t('revealStep1Title'), t('revealStep1Sub')],
    [t('revealStep2Title'), t('revealStep2Sub')],
    [t('revealStep3Title', { year: ZINNLI_CONFIG.targetYear }), t('revealStep3Sub')]
  ];
  let step = 0;
  $('reveal-title').textContent = phrases[0][0];
  $('reveal-sub').textContent = phrases[0][1];

  const interval = setInterval(() => {
    step++;
    if (step < phrases.length) {
      $('reveal-title').textContent = phrases[step][0];
      $('reveal-sub').textContent = phrases[step][1];
    }
  }, 460);

  setTimeout(() => {
    clearInterval(interval);
    const top = state.matches[0];
    applySelectedSymbol(top.symbol, top.confidence, true);
    showScreen('result');
    launchSparkBurst($('fx-canvas'));
    playOracleChime(state.soundEnabled);
  }, 1380);
}

function applySelectedSymbol(symbol, confidence, saveNow = false) {
  const pred = createPrediction({
    symbol,
    confidence,
    descriptors: state.descriptors || { holes: 0, solidity: 0.72, aspectRatio: 1.2 },
    dropletCount: state.segmentation?.dropletCount || 0,
    mode: state.mode,
    personName: state.personName
  });
  state.activePrediction = pred;
  renderResultView();

  if (saveNow && !state.currentScanSaved) {
    saveToHistory(pred);
    state.currentScanSaved = true;
    updateHistoryBadge();
  }

  // Bei seltenen Handysprachen: automatisch online nachübersetzen (mit leisem EN-Fallback)
  const target = getLangState().onlineTarget;
  if (target && navigator.onLine) {
    const reqId = pred.id;
    translatePredictionOnline(pred, target).then((translated) => {
      if (state.activePrediction && state.activePrediction.id === reqId && getLangState().onlineTarget === target) {
        state.activePrediction = translated;
        renderResultView();
      }
    });
  }
}

function renderResultView() {
  const p = state.activePrediction;
  if (!p) return;

  drawContourOnCanvas($('result-contour-canvas'), state.contour, '#67e8f9');
  $('result-symbol-path').setAttribute('d', p.svgPath);
  $('result-confidence').textContent = t('matchLabel', { n: p.confidence });
  $('result-intro').textContent = p.personName ? t('oracleIntroFor', { intro: p.intro, name: p.personName }) : p.intro;
  $('result-emoji').textContent = p.emoji;
  $('result-name').textContent = p.symbolName;
  const stars = '★'.repeat(p.luck) + '☆'.repeat(5 - p.luck);
  $('result-meta').textContent = `${p.category} · ${t('luckLabel')} ${stars}`;
  $('result-main').textContent = p.mainText;
  $('result-bonus').textContent = p.bonusText;
  $('motto-year').textContent = String(p.year);
  $('result-motto').textContent = `„${p.motto}“`;
  $('result-lucky').textContent = p.luckyItem;

  const traitList = $('result-traits');
  traitList.innerHTML = '';
  for (const tr of p.traits || []) {
    const div = document.createElement('div');
    div.className = 'trait-item';
    const text = p.mode === 'classic' ? tr.classic : tr.funny;
    const strong = document.createElement('strong');
    strong.textContent = `${tr.label}: `;
    div.appendChild(strong);
    div.appendChild(document.createTextNode(text));
    traitList.appendChild(div);
  }

  $('rorschach-hint').textContent = state.isLowConfidence
    ? t('rorschachLowHint')
    : t('rorschachHint');

  const grid = $('match-candidates');
  grid.innerHTML = '';
  state.matches.forEach((m) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `candidate-pill ${m.symbol.id === p.symbolId ? 'active' : ''}`;
    btn.innerHTML = `<span>${m.symbol.emoji} ${m.symbol.name}</span><small>${m.confidence} %</small>`;
    btn.addEventListener('click', () => {
      applySelectedSymbol(m.symbol, m.confidence, false);
      showToast(t('toastReinterpreted', { emoji: m.symbol.emoji, name: m.symbol.name }));
    });
    grid.appendChild(btn);
  });
}

function renderHistoryModal() {
  const list = loadHistory();
  const container = $('history-list');
  container.innerHTML = '';
  $('btn-clear-history').classList.toggle('hidden', list.length === 0);

  if (list.length === 0) {
    container.innerHTML = `<div class="history-empty">${t('historyEmpty')}</div>`;
    return;
  }

  const locale = getLangState().onlineTarget || getLangState().uiLang;
  const timeSuffix = t('timeUnit');

  for (const item of list) {
    const row = document.createElement('div');
    row.className = 'history-item';

    const dateStr = new Date(item.timestamp).toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' });
    const titleText = item.personName ? `${item.personName}: ${item.symbolName}` : item.symbolName;

    row.innerHTML = `
      <div class="h-emoji">${item.emoji}</div>
      <div class="h-info">
        <div class="h-title"></div>
        <div class="h-sub">${item.category} · ${dateStr}${timeSuffix ? ` ${timeSuffix}` : ''}</div>
      </div>
      <button class="h-del" type="button" aria-label="${t('deleteAria')}">🗑️</button>
    `;
    row.querySelector('.h-title').textContent = titleText;

    row.addEventListener('click', (e) => {
      if (e.target.closest('.h-del')) return;
      state.activePrediction = item;
      state.mode = item.mode || state.mode;
      syncModeButtons();
      state.contour = [];
      state.matches = [];
      renderResultView();
      closeModal('modal-history');
      showScreen('result');
    });

    row.querySelector('.h-del').addEventListener('click', () => {
      deleteHistoryItem(item.id);
      updateHistoryBadge();
      renderHistoryModal();
    });

    container.appendChild(row);
  }
}

function openModal(id) {
  $(id).classList.remove('hidden');
}

function closeModal(id) {
  $(id).classList.add('hidden');
}

async function handleFileSelection(file) {
  if (!file) return;
  try {
    const canvas = await loadImageFileToCanvas(file, 1024);
    loadSourceIntoTuner(canvas);
  } catch (err) {
    showToast(err.message || t('toastLoadError'));
  }
}

async function openLiveCameraView() {
  showScreen('camera');
  try {
    await startLiveCamera($('camera-video'));
  } catch {
    showScreen('home');
    showToast(t('toastCamFallback'));
    $('input-camera').click();
  }
}

function setupInstallBanner() {
  if (isStandalone()) return;
  const banner = $('btn-install');

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    state.deferredInstallPrompt = e;
    $('install-text').textContent = t('installBannerBtn');
    banner.classList.remove('hidden');
  });

  if (isIOS()) {
    $('install-text').textContent = t('installBannerIos');
    banner.classList.remove('hidden');
  }

  banner.addEventListener('click', async () => {
    if (state.deferredInstallPrompt) {
      state.deferredInstallPrompt.prompt();
      await state.deferredInstallPrompt.userChoice;
      state.deferredInstallPrompt = null;
      banner.classList.add('hidden');
    } else {
      openModal('modal-install');
    }
  });
}

function bindEvents() {
  $('btn-home').addEventListener('click', () => showScreen('home'));

  $('btn-lang').addEventListener('click', () => {
    updateLangUI();
    openModal('modal-lang');
  });

  document.querySelectorAll('.lang-option').forEach((btn) => {
    btn.addEventListener('click', async () => {
      setStoredLangPref(btn.dataset.lang);
      await applyLanguageAndPack();
      closeModal('modal-lang');
    });
  });

  $('btn-sound').addEventListener('click', () => {
    state.soundEnabled = !state.soundEnabled;
    $('sound-icon').textContent = state.soundEnabled ? '🔔' : '🔇';
    $('btn-sound').setAttribute('aria-pressed', String(state.soundEnabled));
    if (state.soundEnabled) playOracleChime(true);
  });

  $('btn-history').addEventListener('click', () => {
    renderHistoryModal();
    openModal('modal-history');
  });

  $('btn-clear-history').addEventListener('click', () => {
    clearHistory();
    updateHistoryBadge();
    renderHistoryModal();
    showToast(t('toastHistoryCleared'));
  });

  document.querySelectorAll('[data-close]').forEach((el) => {
    el.addEventListener('click', () => closeModal(el.dataset.close));
  });

  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.mode = btn.dataset.mode;
      syncModeButtons();
      if (state.activePrediction) {
        const sym = state.symbols.find((s) => s.id === state.activePrediction.symbolId);
        if (sym) {
          applySelectedSymbol(sym, state.activePrediction.confidence, false);
        }
      }
    });
  });

  $('btn-open-camera').addEventListener('click', () => $('input-camera').click());
  $('btn-open-gallery').addEventListener('click', () => $('input-gallery').click());
  $('btn-camera-native').addEventListener('click', () => { stopLiveCamera(); $('input-camera').click(); });
  $('btn-camera-gallery').addEventListener('click', () => { stopLiveCamera(); $('input-gallery').click(); });
  $('input-camera').addEventListener('change', (e) => {
    handleFileSelection(e.target.files?.[0]);
    e.target.value = '';
  });
  $('input-gallery').addEventListener('change', (e) => {
    handleFileSelection(e.target.files?.[0]);
    e.target.value = '';
  });

  $('btn-open-live').addEventListener('click', openLiveCameraView);
  $('btn-camera-close').addEventListener('click', () => showScreen('home'));
  $('btn-shutter').addEventListener('click', () => {
    const canvas = captureVideoFrame($('camera-video'), 1024);
    loadSourceIntoTuner(canvas, t('toastPhotoLoaded'));
  });

  $('btn-try-demo').addEventListener('click', () => {
    const demo = generateDemoTinCanvas(state.symbols);
    loadSourceIntoTuner(demo.canvas, t('toastDemoLoaded', { emoji: demo.demoEmoji }));
  });

  $('slider-threshold').addEventListener('input', (e) => {
    state.threshold = Number(e.target.value);
    $('threshold-value').textContent = String(state.threshold);
    recomputeSegmentation();
  });

  $('btn-toggle-invert').addEventListener('click', () => {
    state.invert = !state.invert;
    $('btn-toggle-invert').classList.toggle('active', state.invert);
    $('btn-toggle-invert').setAttribute('aria-pressed', String(state.invert));
    recomputeSegmentation();
  });

  $('btn-toggle-mask').addEventListener('click', () => {
    state.showMask = !state.showMask;
    $('btn-toggle-mask').classList.toggle('active', state.showMask);
    $('btn-toggle-mask').setAttribute('aria-pressed', String(state.showMask));
    renderTunePreview();
  });

  $('btn-rotate').addEventListener('click', () => {
    if (!state.sourceCanvas) return;
    loadSourceIntoTuner(rotateCanvas90(state.sourceCanvas));
  });

  $('btn-auto-threshold').addEventListener('click', () => {
    if (!state.gray) return;
    state.threshold = computeOtsuThreshold(state.gray);
    state.invert = suggestInvert(state.gray, state.width, state.height, state.threshold);
    $('slider-threshold').value = String(state.threshold);
    $('threshold-value').textContent = String(state.threshold);
    $('btn-toggle-invert').classList.toggle('active', state.invert);
    recomputeSegmentation();
    showToast(t('toastAutoContrast'));
  });

  $('btn-retake').addEventListener('click', () => showScreen('home'));
  $('btn-analyze').addEventListener('click', runAnalysisAndReveal);

  $('btn-result-new').addEventListener('click', () => showScreen('home'));
  $('btn-save-note').addEventListener('click', () => {
    $('input-name').value = '';
    showScreen('home');
    $('input-name').focus();
  });

  $('btn-surprise-pick').addEventListener('click', () => {
    if (!state.symbols.length) return;
    const idx = Math.floor(Math.random() * state.symbols.length);
    const sym = state.symbols[idx];
    const conf = 52 + Math.floor(Math.random() * 26);
    applySelectedSymbol(sym, conf, false);
    showToast(t('toastSurprise', { emoji: sym.emoji, name: sym.name }));
  });

  $('btn-share').addEventListener('click', async () => {
    if (!state.activePrediction) return;
    try {
      const outcome = await shareOrDownloadCard(state.activePrediction, state.contour);
      if (outcome === 'shared') showToast(t('toastShared'));
      else if (outcome === 'downloaded') showToast(t('toastDownloaded'));
    } catch (err) {
      showToast(err.message || t('toastShareError'));
    }
  });
}

async function registerServiceWorker() {
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    try {
      await navigator.serviceWorker.register('./sw.js', { scope: './' });
    } catch { /* ignore in restricted environments */ }
  }
}

async function init() {
  $('year-badge').textContent = String(ZINNLI_CONFIG.targetYear);
  initStarfield($('starfield-canvas'));
  updateHistoryBadge();
  syncModeButtons();
  bindEvents();
  setupInstallBanner();

  // UI sofort in der erkannten Handysprache rendern
  applyDomTranslations(ZINNLI_CONFIG.targetYear);
  updateLangUI();

  try {
    const [symRes, pack] = await Promise.all([
      fetch('./data/symbols.json'),
      loadSymbolPack(getLangState().uiLang)
    ]);
    state.baseSymbols = await symRes.json();
    state.symbolPack = pack;
    state.symbols = state.baseSymbols.map((sym) => localizeSymbol(sym, pack));
    setTimeout(() => {
      try { buildTemplateIndex(state.baseSymbols); } catch { /* ignore */ }
    }, 120);
  } catch {
    showToast(t('toastSymbolsError'));
  }

  registerServiceWorker();
}

init();
