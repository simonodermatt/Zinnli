/**
 * Zinnli Orakel-Engine (mehrsprachig)
 * Verbindet das erkannte Symbol mit echten geometrischen Eigenschaften des Scans
 * (Löcher, Zacken, Nebentropfen, Kompaktheit) zu einer persönlichen Vorhersage.
 */

import { ZINNLI_CONFIG } from './config.js';
import { t, tRaw } from './i18n.js';

export function buildGeometryTraits(descriptors, dropletCount = 0) {
  const traits = [];

  if (descriptors.holes >= 1) {
    const many = descriptors.holes > 1;
    traits.push({
      label: many ? t('traitHoleManyLabel', { n: descriptors.holes }) : t('traitHoleOneLabel'),
      funny: many ? t('traitHoleManyFunny', { n: descriptors.holes }) : t('traitHoleOneFunny'),
      classic: t('traitHoleClassic')
    });
  }

  if (descriptors.solidity < 0.62) {
    traits.push({
      label: t('traitJaggedLabel'),
      funny: t('traitJaggedFunny'),
      classic: t('traitJaggedClassic')
    });
  } else if (descriptors.solidity > 0.82) {
    traits.push({
      label: t('traitCompactLabel'),
      funny: t('traitCompactFunny'),
      classic: t('traitCompactClassic')
    });
  }

  if (descriptors.aspectRatio > 1.85) {
    traits.push({
      label: t('traitLongLabel'),
      funny: t('traitLongFunny'),
      classic: t('traitLongClassic')
    });
  }

  if (dropletCount > 0) {
    const many = dropletCount > 1;
    traits.push({
      label: many ? t('traitDropManyLabel', { n: dropletCount }) : t('traitDropOneLabel'),
      funny: many ? t('traitDropManyFunny', { n: dropletCount }) : t('traitDropOneFunny'),
      classic: many ? t('traitDropManyClassic', { n: dropletCount }) : t('traitDropOneClassic')
    });
  }

  return traits;
}

export function createPrediction({
  symbol,
  confidence,
  descriptors,
  dropletCount = 0,
  mode = 'funny',
  personName = '',
  seed = null
}) {
  const year = ZINNLI_CONFIG.targetYear;
  const pickIdx = (arr, offset = 0) => {
    const base = seed != null ? seed + offset : Math.floor(Math.random() * arr.length);
    return arr[Math.abs(base) % arr.length];
  };

  const traits = buildGeometryTraits(descriptors, dropletCount);
  const introList = mode === 'classic' ? tRaw('classicIntros') : tRaw('funnyIntros');
  const intro = Array.isArray(introList) ? pickIdx(introList, mode === 'classic' ? 1 : 2) : String(introList);
  const cleanName = personName.trim();
  const mainText = mode === 'classic' ? symbol.classic : symbol.funny;
  const bonusText =
    mode === 'funny'
      ? symbol.roastExtra
      : traits.length
        ? traits[0].classic
        : t('classicBonusFallback', { motto: symbol.motto, year });

  const luckScore = Math.max(1, Math.min(5, symbol.luck));

  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    timestamp: new Date().toISOString(),
    year,
    personName: cleanName,
    mode,
    symbolId: symbol.id,
    symbolName: symbol.name,
    emoji: symbol.emoji,
    category: symbol.category,
    svgPath: symbol.svgPath,
    confidence,
    luck: luckScore,
    intro,
    mainText,
    bonusText,
    motto: symbol.motto,
    luckyItem: symbol.luckyItem,
    traits
  };
}
