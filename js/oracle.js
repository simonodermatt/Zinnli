/**
 * Zinnli Orakel-Engine
 * Verbindet das erkannte Symbol mit echten geometrischen Eigenschaften des Scans
 * (Löcher, Zacken, Nebentropfen, Kompaktheit) zu einer persönlichen Vorhersage.
 */

import { ZINNLI_CONFIG } from './config.js';

const FUNNY_INTROS = [
  'Das Zinn hat gesprochen',
  'Frisch aus dem kalten Wasser gefischt',
  'Unser hochwissenschaftliches Orakel meldet',
  'Die Nebel über dem Raclette-Grill lichten sich',
  'Mit 100 % Silvester-Bauchgefühl erkannt'
];

const CLASSIC_INTROS = [
  'Die Form deines Gusses offenbart',
  'Im Spiegel des Zinns zeigt sich',
  'Ein altes Neujahrszeichen weist auf'
];

export function buildGeometryTraits(descriptors, dropletCount = 0) {
  const traits = [];

  if (descriptors.holes >= 1) {
    traits.push({
      label: descriptors.holes > 1 ? `${descriptors.holes} Öffnungen` : 'Mit Öffnung',
      funny:
        descriptors.holes > 1
          ? `Gleich ${descriptors.holes} Löcher im Guss – das bedeutet doppelten Durchblick (oder ein leicht durchlöchertes Budget nach Weihnachten).`
          : 'Ein echtes Loch im Zinn: Irgendwo geht dir endlich ein Licht auf – ein klassisches Zeichen für den großen Durchbruch!',
      classic: 'Eine Öffnung im Guss symbolisiert Durchblick, Klarheit und eine offene Tür.'
    });
  }

  if (descriptors.solidity < 0.62) {
    traits.push({
      label: 'Wild gezackt',
      funny: 'Ganz schön zackig! Dein Jahr wird definitiv nicht langweilig – eher Plot-Twist statt Wartezimmer.',
      classic: 'Die ausgeprägten Zacken stehen für Dynamik, Kreativität und lebhafte Ereignisse.'
    });
  } else if (descriptors.solidity > 0.82) {
    traits.push({
      label: 'Kompakt & rund',
      funny: 'Schön kompakt gegossen – das heißt: Fokus, Ruhe und verdächtig wenig unnötiges Drama.',
      classic: 'Eine geschlossene, kompakte Form verheißt Ausgeglichenheit und innere Stärke.'
    });
  }

  if (descriptors.aspectRatio > 1.85) {
    traits.push({
      label: 'Langgestreckt',
      funny: 'Richtig lang gezogen: Entweder wartet eine weite Reise oder ein verdächtig langes Projekt-Meeting.',
      classic: 'Die gestreckte Linie deutet auf Aufbruch, Bewegung und neue Wege hin.'
    });
  }

  if (dropletCount > 0) {
    traits.push({
      label: `${dropletCount} Nebentropfen`,
      funny:
        dropletCount === 1
          ? 'Plus 1 kleiner Nebentropfen: ein Mini-Glückssplitter für zwischendurch (z. B. Gratis-Dessert).'
          : `Plus ${dropletCount} Nebentropfen: viele kleine Glücksfälle, Nebenprojekte oder spontane Snacks.`,
      classic:
        dropletCount === 1
          ? 'Ein begleitender Tropfen kündigt eine erfreuliche Nebenüberraschung an.'
          : `${dropletCount} kleine Begleittropfen deuten auf viele glückliche Kleinigkeiten hin.`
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
  const intro = mode === 'classic' ? pickIdx(CLASSIC_INTROS, 1) : pickIdx(FUNNY_INTROS, 2);
  const cleanName = personName.trim();
  const mainText = mode === 'classic' ? symbol.classic : symbol.funny;
  const bonusText =
    mode === 'funny'
      ? symbol.roastExtra
      : traits.length
        ? traits[0].classic
        : `Nimm das Motto „${symbol.motto}“ als leisen Begleiter mit ins Jahr ${year}.`;

  const headline = cleanName
    ? `${cleanName}, ${year} bringt dir: ${symbol.name}`
    : `${symbol.name} für dein ${year}`;

  const luckScore = Math.max(1, Math.min(5, symbol.luck + (dropletCount > 0 && symbol.luck < 5 ? 0 : 0)));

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
    headline,
    mainText,
    bonusText,
    motto: symbol.motto,
    luckyItem: symbol.luckyItem,
    traits
  };
}
