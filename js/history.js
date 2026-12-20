/**
 * Zinnli Gieß-Protokoll (LocalStorage)
 */

import { ZINNLI_CONFIG } from './config.js';

const STORAGE_KEY = 'zinnli_history_v1';

export function loadHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveToHistory(prediction, thumbDataUrl = '') {
  const list = loadHistory();
  const entry = {
    ...prediction,
    thumbDataUrl
  };
  list.unshift(entry);
  const trimmed = list.slice(0, ZINNLI_CONFIG.maxHistoryItems);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
  } catch {
    // Fallback ohne Thumbnails falls LocalStorage voll ist
    const light = trimmed.map(({ thumbDataUrl: _t, ...rest }) => rest);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(light)); } catch { /* ignore */ }
  }
  return trimmed;
}

export function deleteHistoryItem(id) {
  const next = loadHistory().filter((item) => item.id !== id);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch { /* ignore */ }
  return next;
}

export function clearHistory() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch { /* ignore */ }
  return [];
}
