/**
 * Zinnli Konfiguration
 *
 * Standardmässig läuft Zinnli 100 % lokal und offline im Browser (keine Fotos verlassen das Gerät).
 * Für ein späteres KI-Vision-Upgrade kann hier optional ein sicherer eigener Proxy
 * (z. B. Cloudflare Worker mit Workers AI oder Gemini Flash) eingetragen werden.
 * Niemals API-Keys direkt hier eintragen!
 */
export const ZINNLI_CONFIG = {
  appName: 'Zinnli',
  targetYear: new Date().getMonth() >= 9 ? new Date().getFullYear() + 1 : new Date().getFullYear(),
  version: '1.0.0',
  maxHistoryItems: 50,
  analysisSize: 320,
  optionalAiProxyUrl: '' // z. B. 'https://zinnli-oracle.<dein-name>.workers.dev/interpret'
};
