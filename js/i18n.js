/**
 * Zinnli i18n & Auto-Translate Engine
 * - Erkennt automatisch die Gerätesprache (navigator.languages / navigator.language)
 * - 5 Sprachen 100 % offline & sofort verfügbar: DE, EN, FR, IT, ES
 * - Für alle anderen Handysprachen (z. B. NL, PT, PL, TR, UK, JA …):
 *   sofortiger Start auf Englisch + automatische Online-Übersetzung (MyMemory API, CORS-offen, lokal gecacht)
 */

export const SUPPORTED_LANGS = ['de', 'en', 'fr', 'it', 'es', 'ru'];

const LANG_STORAGE_KEY = 'zinnli_lang_pref_v1';
const TR_CACHE_KEY = 'zinnli_tr_cache_v1';
const MAX_CACHE_ENTRIES = 350;

export const LANG_LABELS = {
  auto: 'Auto',
  de: 'DE',
  en: 'EN',
  fr: 'FR',
  it: 'IT',
  es: 'ES',
  ru: 'RU'
};

export const LANG_NAMES = {
  de: 'Deutsch',
  en: 'English',
  fr: 'Français',
  it: 'Italiano',
  es: 'Español',
  ru: 'Русский'
};

const UI_STRINGS = {
  de: {
    pageTitle: 'Zinnli – Silvester-Orakel',
    metaDesc: 'Scanne dein Zinngießen-Foto, entdecke die Umrisse und lass dir eine witzige oder mystische Vorhersage fürs neue Jahr geben.',
    brandAria: 'Zur Startseite',
    soundTitle: 'Ton an/aus',
    historyTitle: 'Gieß-Protokoll',
    langTitle: 'Sprache wählen',
    heroTitlePrefix: 'Was steckt in deinem ',
    heroTitleSuffix: '?',
    heroSubtitle: 'Foto knipsen, Umrisse scannen & sofort eine witzige oder mystische Vorhersage für {year} abstauben.',
    nameLabel: 'Für wen wird gegossen?',
    optional: '(optional)',
    namePlaceholder: 'z. B. Mia, Timo, Oma Trudi …',
    modeGroupAria: 'Tonfall wählen',
    modeFunny: '😄 Witzig',
    modeClassic: '🔮 Mystisch',
    scanBtn: 'Foto scannen',
    liveBtn: 'Live-Scanner',
    galleryBtn: 'Galerie',
    demoBtn: 'Demo-Guss sofort testen',
    tipPaper: '📄 Weißes Blatt drunter',
    tipLight: '💡 Kurz Blitz / Licht an',
    tipOffline: '🔒 100 % offline & lokal',
    installBanner: 'Als App auf dem Handy installieren',
    installBannerBtn: 'Zinnli als App installieren',
    installBannerIos: 'Auf dem iPhone installieren (Anleitung)',
    camGuide: 'Zinnfigur auf weißem Papier zentrieren',
    camCloseAria: 'Kamera schließen',
    shutterAria: 'Foto aufnehmen',
    camNativeBtn: '📷 Kamera',
    camGalleryBtn: '🖼️ Galerie',
    tuneTitle: 'Umriss prüfen',
    tuneChecking: 'Kontur wird automatisch erkannt …',
    tuneThresholdLabel: 'Schwellenwert / Schatten',
    tuneInvertBtn: '🌗 Invertieren',
    tuneMaskBtn: '👁️ Maske',
    tuneRotateBtn: '↻ 90° drehen',
    tuneAutoBtn: '⚡ Auto',
    tuneRetake: 'Neu knipsen',
    tuneAnalyze: 'Form deuten ✨',
    tuneNoContour: 'Noch kein klarer Umriss gefunden',
    tuneNoContourWarn: 'Schiebe den Regler oder tippe auf „Invertieren“, bis die Figur leuchtet.',
    tuneContourOk: '✓ Kontur erkannt',
    tuneHoleOne: '🕳️ 1 Öffnung',
    tuneHoleMany: '🕳️ {n} Öffnungen',
    tuneDrop: '💧 +{n} Tropfen',
    tuneMessy: 'Fast geschafft – Schatten kurz prüfen',
    tuneMessyWarn: 'Die Maske ist sehr klein oder groß. Ein kurzer Zug am Regler verbessert das Ergebnis.',
    tuneLooksGood: 'Sieht super aus! Passt der leuchtende Umriss?',
    revealStep1Title: 'Zinn-Umriss vermessen …',
    revealStep1Sub: 'Hu-Momente & Konturen tanzen im Wasser',
    revealStep2Title: 'Orakel-Geister befragt …',
    revealStep2Sub: 'Suche nach der passendsten Form',
    revealStep3Title: 'Glück für {year} berechnet …',
    revealStep3Sub: 'Gleich gibt’s die Wahrheit!',
    newCastChip: '📸 Neuer Guss',
    yourOutline: 'Dein Umriss',
    matchLabel: '{n} % Match',
    luckLabel: 'Glück',
    mottoLabel: 'DEIN MOTTO',
    luckyItemLabel: '🍀 Glücksbringer:',
    rorschachTitle: 'Was siehst du noch?',
    rorschachHint: 'Tippe auf eine Alternative',
    rorschachLowHint: 'Knapper Guss – was erkennst du?',
    surpriseBtn: '🎲 Andere Form auswürfeln',
    shareBtn: 'Als Karte teilen',
    nextGuestBtn: 'Nächster Gast',
    historyModalTitle: '📜 Gieß-Protokoll',
    closeAria: 'Schließen',
    clearHistoryBtn: 'Alle löschen',
    historyEmpty: 'Noch kein Guss im Protokoll.<br/>Los geht’s – scannt das erste Zinnli! ✨',
    deleteAria: 'Löschen',
    timeUnit: 'Uhr',
    installModalTitle: '📲 Zinnli installieren',
    installIntro: 'So liegt <strong>Zinnli</strong> wie eine echte App auf deinem Home-Bildschirm (und klappt auch offline um Mitternacht!):',
    installIosStep: '<strong>iPhone / iPad (Safari):</strong> Unten auf <em>Teilen</em> (□↑) tippen → <em>„Zum Home-Bildschirm“</em> wählen.',
    installAndroidStep: '<strong>Android (Chrome):</strong> Oben rechts auf <em>⋮</em> tippen → <em>„App installieren“</em> oder <em>„Zum Startbildschirm“</em>.',
    installGotIt: 'Alles klar!',
    langModalTitle: '🌍 Sprache',
    langAutoDesc: 'Automatisch nach Handy-Sprache ({detected})',
    langAutoOnlineNote: 'Für deine Handysprache ({detected}) übersetzt Zinnli automatisch online (Fallback: Englisch).',
    toastPhotoLoaded: 'Foto aufgenommen!',
    toastAutoContrast: 'Auto-Kontrast angewendet',
    toastDemoLoaded: 'Demo-Guss geladen ({emoji} Test)',
    toastReinterpreted: 'Neu gedeutet als {emoji} {name}',
    toastSurprise: 'Zufallsorakel: {emoji} {name}',
    toastHistoryCleared: 'Protokoll geleert',
    toastShared: 'Orakel-Karte geteilt! 🥂',
    toastDownloaded: 'Orakel-Karte gespeichert! 📥',
    toastShareError: 'Teilen hat nicht geklappt.',
    toastCamFallback: 'Live-Kamera blockiert – öffne native Kamera.',
    toastNeedContour: 'Bitte zuerst eine klare Kontur einstellen.',
    toastLoadError: 'Foto konnte nicht geladen werden.',
    toastSymbolsError: 'Symbolbibliothek konnte nicht geladen werden.',
    toastTranslating: 'Übersetze in deine Sprache …',
    oracleIntroFor: '{intro} für {name}',
    funnyIntros: [
      'Das Zinn hat gesprochen',
      'Frisch aus dem kalten Wasser gefischt',
      'Unser hochwissenschaftliches Orakel meldet',
      'Die Nebel über dem Raclette-Grill lichten sich',
      'Mit 100 % Silvester-Bauchgefühl erkannt'
    ],
    classicIntros: [
      'Die Form deines Gusses offenbart',
      'Im Spiegel des Zinns zeigt sich',
      'Ein altes Neujahrszeichen weist auf'
    ],
    classicBonusFallback: 'Nimm das Motto „{motto}“ als leisen Begleiter mit ins Jahr {year}.',
    traitHoleOneLabel: 'Mit Öffnung',
    traitHoleManyLabel: '{n} Öffnungen',
    traitHoleOneFunny: 'Ein echtes Loch im Zinn: Irgendwo geht dir endlich ein Licht auf – ein klassisches Zeichen für den großen Durchbruch!',
    traitHoleManyFunny: 'Gleich {n} Löcher im Guss – das bedeutet doppelten Durchblick (oder ein leicht durchlöchertes Budget nach Weihnachten).',
    traitHoleClassic: 'Eine Öffnung im Guss symbolisiert Durchblick, Klarheit und eine offene Tür.',
    traitJaggedLabel: 'Wild gezackt',
    traitJaggedFunny: 'Ganz schön zackig! Dein Jahr wird definitiv nicht langweilig – eher Plot-Twist statt Wartezimmer.',
    traitJaggedClassic: 'Die ausgeprägten Zacken stehen für Dynamik, Kreativität und lebhafte Ereignisse.',
    traitCompactLabel: 'Kompakt & rund',
    traitCompactFunny: 'Schön kompakt gegossen – das heißt: Fokus, Ruhe und verdächtig wenig unnötiges Drama.',
    traitCompactClassic: 'Eine geschlossene, kompakte Form verheißt Ausgeglichenheit und innere Stärke.',
    traitLongLabel: 'Langgestreckt',
    traitLongFunny: 'Richtig lang gezogen: Entweder wartet eine weite Reise oder ein verdächtig langes Projekt-Meeting.',
    traitLongClassic: 'Die gestreckte Linie deutet auf Aufbruch, Bewegung und neue Wege hin.',
    traitDropOneLabel: '1 Nebentropfen',
    traitDropManyLabel: '{n} Nebentropfen',
    traitDropOneFunny: 'Plus 1 kleiner Nebentropfen: ein Mini-Glückssplitter für zwischendurch (z. B. Gratis-Dessert).',
    traitDropManyFunny: 'Plus {n} Nebentropfen: viele kleine Glücksfälle, Nebenprojekte oder spontane Snacks.',
    traitDropOneClassic: 'Ein begleitender Tropfen kündigt eine erfreuliche Nebenüberraschung an.',
    traitDropManyClassic: '{n} kleine Begleittropfen deuten auf viele glückliche Kleinigkeiten hin.',
    shareHeader: 'ZINNLI  ·  SILVESTER-ORAKEL {year}',
    shareFor: 'Für {name}',
    shareLuckLine: 'Glücksfaktor {stars}  ·  {conf}% Match',
    shareMottoLabel: 'MOTTO {year}',
    shareFooter: 'Gegossen & gedeutet mit Zinnli · 100 % lokal auf dem Gerät',
    shareTitle: 'Zinnli Silvester-Orakel {year}',
    shareText: 'Mein Zinnli-Orakel {year}: {emoji} {name} – „{motto}“'
  },

  en: {
    pageTitle: 'Zinnli – New Year’s Oracle',
    metaDesc: 'Scan your molten tin casting photo, detect its outline, and get a funny or mystical prediction for the new year.',
    brandAria: 'Back to home',
    soundTitle: 'Toggle sound',
    historyTitle: 'Casting log',
    langTitle: 'Choose language',
    heroTitlePrefix: 'What’s hiding in your ',
    heroTitleSuffix: '?',
    heroSubtitle: 'Snap a photo, scan the outline & get an instant funny or mystical prediction for {year}.',
    nameLabel: 'Who is casting?',
    optional: '(optional)',
    namePlaceholder: 'e.g. Mia, Sam, Grandma Sue …',
    modeGroupAria: 'Choose tone',
    modeFunny: '😄 Funny',
    modeClassic: '🔮 Mystic',
    scanBtn: 'Scan photo',
    liveBtn: 'Live scanner',
    galleryBtn: 'Gallery',
    demoBtn: 'Try a demo casting now',
    tipPaper: '📄 White paper underneath',
    tipLight: '💡 Use flash / good light',
    tipOffline: '🔒 100% offline & private',
    installBanner: 'Install app on your phone',
    installBannerBtn: 'Install Zinnli as an app',
    installBannerIos: 'Install on iPhone (guide)',
    camGuide: 'Center the tin figure on white paper',
    camCloseAria: 'Close camera',
    shutterAria: 'Take photo',
    camNativeBtn: '📷 Camera',
    camGalleryBtn: '🖼️ Gallery',
    tuneTitle: 'Check outline',
    tuneChecking: 'Detecting contour automatically …',
    tuneThresholdLabel: 'Threshold / shadows',
    tuneInvertBtn: '🌗 Invert',
    tuneMaskBtn: '👁️ Mask',
    tuneRotateBtn: '↻ Rotate 90°',
    tuneAutoBtn: '⚡ Auto',
    tuneRetake: 'Retake',
    tuneAnalyze: 'Read shape ✨',
    tuneNoContour: 'No clear outline found yet',
    tuneNoContourWarn: 'Move the slider or tap “Invert” until the shape glows.',
    tuneContourOk: '✓ Outline detected',
    tuneHoleOne: '🕳️ 1 opening',
    tuneHoleMany: '🕳️ {n} openings',
    tuneDrop: '💧 +{n} droplets',
    tuneMessy: 'Almost there – tweak shadows briefly',
    tuneMessyWarn: 'The mask looks very small or large. One nudge on the slider improves accuracy.',
    tuneLooksGood: 'Looking sharp! Does the glowing outline match?',
    revealStep1Title: 'Measuring tin outline …',
    revealStep1Sub: 'Contours and moments swirling in the water',
    revealStep2Title: 'Consulting oracle spirits …',
    revealStep2Sub: 'Searching for the closest shape',
    revealStep3Title: 'Calculating {year} luck …',
    revealStep3Sub: 'Truth incoming!',
    newCastChip: '📸 New cast',
    yourOutline: 'Your outline',
    matchLabel: '{n}% match',
    luckLabel: 'Luck',
    mottoLabel: 'YOUR MOTTO',
    luckyItemLabel: '🍀 Lucky charm:',
    rorschachTitle: 'What else do you see?',
    rorschachHint: 'Tap an alternative',
    rorschachLowHint: 'Close call – what do you see?',
    surpriseBtn: '🎲 Roll a random shape',
    shareBtn: 'Share as card',
    nextGuestBtn: 'Next guest',
    historyModalTitle: '📜 Casting log',
    closeAria: 'Close',
    clearHistoryBtn: 'Clear all',
    historyEmpty: 'No castings saved yet.<br/>Let’s go – scan your first Zinnli! ✨',
    deleteAria: 'Delete',
    timeUnit: '',
    installModalTitle: '📲 Install Zinnli',
    installIntro: 'Put <strong>Zinnli</strong> on your home screen like a real app (works offline at midnight too!):',
    installIosStep: '<strong>iPhone / iPad (Safari):</strong> Tap <em>Share</em> (□↑) below → choose <em>“Add to Home Screen”</em>.',
    installAndroidStep: '<strong>Android (Chrome):</strong> Tap <em>⋮</em> top right → <em>“Install app”</em> or <em>“Add to Home screen”</em>.',
    installGotIt: 'Got it!',
    langModalTitle: '🌍 Language',
    langAutoDesc: 'Automatic from phone language ({detected})',
    langAutoOnlineNote: 'For your phone language ({detected}), Zinnli auto-translates online (fallback: English).',
    toastPhotoLoaded: 'Photo captured!',
    toastAutoContrast: 'Auto contrast applied',
    toastDemoLoaded: 'Demo casting loaded ({emoji} test)',
    toastReinterpreted: 'Re-read as {emoji} {name}',
    toastSurprise: 'Random oracle: {emoji} {name}',
    toastHistoryCleared: 'Log cleared',
    toastShared: 'Oracle card shared! 🥂',
    toastDownloaded: 'Oracle card saved! 📥',
    toastShareError: 'Sharing didn’t work.',
    toastCamFallback: 'Live camera blocked – opening native camera.',
    toastNeedContour: 'Please tune a clear outline first.',
    toastLoadError: 'Could not load photo.',
    toastSymbolsError: 'Could not load symbol library.',
    toastTranslating: 'Translating to your language …',
    oracleIntroFor: '{intro} for {name}',
    funnyIntros: [
      'The molten tin has spoken',
      'Freshly fished from icy water',
      'Our wildly scientific oracle reports',
      'The New Year’s fog is clearing',
      'Detected with 100% midnight intuition'
    ],
    classicIntros: [
      'The shape of your casting reveals',
      'In the mirror of the tin appears',
      'An old New Year’s omen points to'
    ],
    classicBonusFallback: 'Carry the motto “{motto}” quietly with you through {year}.',
    traitHoleOneLabel: 'With opening',
    traitHoleManyLabel: '{n} openings',
    traitHoleOneFunny: 'A real hole in the tin: a lightbulb moment is coming – classic sign of a breakthrough!',
    traitHoleManyFunny: '{n} holes in the cast – double the clarity (or a slightly holey post-holiday budget).',
    traitHoleClassic: 'An opening in the cast symbolizes clarity, insight, and an open door.',
    traitJaggedLabel: 'Wildly jagged',
    traitJaggedFunny: 'Seriously spiky! Your year won’t be boring – more plot twist than waiting room.',
    traitJaggedClassic: 'Distinct spikes represent energy, creativity, and lively events.',
    traitCompactLabel: 'Compact & smooth',
    traitCompactFunny: 'Nice and compact – meaning focus, calm, and suspiciously little drama.',
    traitCompactClassic: 'A closed, compact shape promises balance and inner strength.',
    traitLongLabel: 'Elongated',
    traitLongFunny: 'Nice and stretched out: either a long trip awaits, or a suspiciously long meeting.',
    traitLongClassic: 'An elongated line hints at departure, movement, and new paths.',
    traitDropOneLabel: '1 side droplet',
    traitDropManyLabel: '{n} side droplets',
    traitDropOneFunny: 'Plus 1 tiny side droplet: a bonus mini-win along the way (like free dessert).',
    traitDropManyFunny: 'Plus {n} side droplets: lots of small lucky breaks, side quests, or spontaneous snacks.',
    traitDropOneClassic: 'An accompanying droplet announces a pleasant little surprise.',
    traitDropManyClassic: '{n} accompanying droplets signal many happy small moments.',
    shareHeader: 'ZINNLI  ·  NEW YEAR’S ORACLE {year}',
    shareFor: 'For {name}',
    shareLuckLine: 'Luck {stars}  ·  {conf}% match',
    shareMottoLabel: 'MOTTO {year}',
    shareFooter: 'Cast & read with Zinnli · 100% local on your device',
    shareTitle: 'Zinnli New Year’s Oracle {year}',
    shareText: 'My Zinnli oracle for {year}: {emoji} {name} – “{motto}”'
  },

  fr: {
    pageTitle: 'Zinnli – Oracle du Nouvel An',
    metaDesc: 'Scanne ta photo d’étain fondu, détecte les contours et découvre une prédiction drôle ou mystique pour la nouvelle année.',
    brandAria: 'Retour à l’accueil',
    soundTitle: 'Son oui/non',
    historyTitle: 'Journal des fontes',
    langTitle: 'Choisir la langue',
    heroTitlePrefix: 'Que cache ton ',
    heroTitleSuffix: ' ?',
    heroSubtitle: 'Prends une photo, scanne les contours & décroche une prédiction drôle ou mystique pour {year}.',
    nameLabel: 'Pour qui coule-t-on l’étain ?',
    optional: '(optionnel)',
    namePlaceholder: 'ex. Léa, Lucas, Mamie …',
    modeGroupAria: 'Choisir le ton',
    modeFunny: '😄 Drôle',
    modeClassic: '🔮 Mystique',
    scanBtn: 'Scanner une photo',
    liveBtn: 'Scanner en direct',
    galleryBtn: 'Galerie',
    demoBtn: 'Tester une fonte démo',
    tipPaper: '📄 Feuille blanche dessous',
    tipLight: '💡 Flash / bonne lumière',
    tipOffline: '🔒 100 % hors ligne & privé',
    installBanner: 'Installer l’app sur le téléphone',
    installBannerBtn: 'Installer Zinnli comme app',
    installBannerIos: 'Installer sur iPhone (guide)',
    camGuide: 'Centre la figure en étain sur papier blanc',
    camCloseAria: 'Fermer la caméra',
    shutterAria: 'Prendre la photo',
    camNativeBtn: '📷 Caméra',
    camGalleryBtn: '🖼️ Galerie',
    tuneTitle: 'Vérifier le contour',
    tuneChecking: 'Détection automatique du contour …',
    tuneThresholdLabel: 'Seuil / ombres',
    tuneInvertBtn: '🌗 Inverser',
    tuneMaskBtn: '👁️ Masque',
    tuneRotateBtn: '↻ Pivoter 90°',
    tuneAutoBtn: '⚡ Auto',
    tuneRetake: 'Reprendre',
    tuneAnalyze: 'Interpréter ✨',
    tuneNoContour: 'Aucun contour net pour l’instant',
    tuneNoContourWarn: 'Bouge le curseur ou touche « Inverser » jusqu’à ce que la forme brille.',
    tuneContourOk: '✓ Contour détecté',
    tuneHoleOne: '🕳️ 1 ouverture',
    tuneHoleMany: '🕳️ {n} ouvertures',
    tuneDrop: '💧 +{n} gouttes',
    tuneMessy: 'Presque parfait – ajuste un peu les ombres',
    tuneMessyWarn: 'Le masque est très petit ou très grand. Un petit coup de curseur aide beaucoup.',
    tuneLooksGood: 'Super ! Le contour lumineux correspond bien ?',
    revealStep1Title: 'Analyse du contour …',
    revealStep1Sub: 'Les formes dansent dans l’eau froide',
    revealStep2Title: 'Consultation de l’oracle …',
    revealStep2Sub: 'Recherche du symbole le plus proche',
    revealStep3Title: 'Calcul de la chance {year} …',
    revealStep3Sub: 'Verdict imminent !',
    newCastChip: '📸 Nouvelle fonte',
    yourOutline: 'Ton contour',
    matchLabel: '{n} % proche',
    luckLabel: 'Chance',
    mottoLabel: 'TON MOTTO',
    luckyItemLabel: '🍀 Porte-bonheur :',
    rorschachTitle: 'Que vois-tu d’autre ?',
    rorschachHint: 'Touche une alternative',
    rorschachLowHint: 'Forme serrée – qu’est-ce que tu vois ?',
    surpriseBtn: '🎲 Tirer une autre forme',
    shareBtn: 'Partager en carte',
    nextGuestBtn: 'Invité suivant',
    historyModalTitle: '📜 Journal des fontes',
    closeAria: 'Fermer',
    clearHistoryBtn: 'Tout effacer',
    historyEmpty: 'Aucune fonte enregistrée.<br/>À toi de jouer – scanne ton premier Zinnli ! ✨',
    deleteAria: 'Supprimer',
    timeUnit: '',
    installModalTitle: '📲 Installer Zinnli',
    installIntro: 'Ajoute <strong>Zinnli</strong> sur ton écran d’accueil comme une vraie app (fonctionne aussi hors ligne à minuit !) :',
    installIosStep: '<strong>iPhone / iPad (Safari) :</strong> Touche <em>Partager</em> (□↑) → <em>« Sur l’écran d’accueil »</em>.',
    installAndroidStep: '<strong>Android (Chrome) :</strong> Touche <em>⋮</em> en haut à droite → <em>« Installer l’application »</em>.',
    installGotIt: 'Compris !',
    langModalTitle: '🌍 Langue',
    langAutoDesc: 'Automatique selon le téléphone ({detected})',
    langAutoOnlineNote: 'Pour la langue de ton téléphone ({detected}), Zinnli traduit automatiquement en ligne (secours : anglais).',
    toastPhotoLoaded: 'Photo prise !',
    toastAutoContrast: 'Contraste auto appliqué',
    toastDemoLoaded: 'Fonte démo chargée ({emoji} test)',
    toastReinterpreted: 'Réinterprété en {emoji} {name}',
    toastSurprise: 'Oracle surprise : {emoji} {name}',
    toastHistoryCleared: 'Journal vidé',
    toastShared: 'Carte partagée ! 🥂',
    toastDownloaded: 'Carte enregistrée ! 📥',
    toastShareError: 'Le partage a échoué.',
    toastCamFallback: 'Caméra en direct bloquée – caméra native ouverte.',
    toastNeedContour: 'Ajuste d’abord un contour bien net.',
    toastLoadError: 'Impossible de charger la photo.',
    toastSymbolsError: 'Impossible de charger les symboles.',
    toastTranslating: 'Traduction en cours …',
    oracleIntroFor: '{intro} pour {name}',
    funnyIntros: [
      'L’étain a parlé',
      'Fraîchement repêché dans l’eau glacée',
      'Notre oracle ultra-scientifique annonce',
      'Les brumes du réveillon se dissipent',
      'Détecté à 100 % au feeling de minuit'
    ],
    classicIntros: [
      'La forme de ta fonte révèle',
      'Dans le miroir de l’étain apparaît',
      'Un ancien présage du Nouvel An indique'
    ],
    classicBonusFallback: 'Garde la devise « {motto} » avec toi tout au long de {year}.',
    traitHoleOneLabel: 'Avec ouverture',
    traitHoleManyLabel: '{n} ouvertures',
    traitHoleOneFunny: 'Un vrai trou dans l’étain : tu vas enfin avoir le déclic – signe classique de percée !',
    traitHoleManyFunny: '{n} trous dans la fonte : double lucidité (ou un budget un peu percé après les fêtes).',
    traitHoleClassic: 'Une ouverture symbolise la clarté, le discernement et une porte ouverte.',
    traitJaggedLabel: 'Bien dentelé',
    traitJaggedFunny: 'Très pointu ! Ton année ne sera pas ennuyeuse – plutôt rebondissement que salle d’attente.',
    traitJaggedClassic: 'Les pointes marquées représentent l’élan, la créativité et des événements animés.',
    traitCompactLabel: 'Compact & rond',
    traitCompactFunny: 'Bien compact : focus, sérénité et étonnamment peu de drame.',
    traitCompactClassic: 'Une forme compacte promet équilibre et force intérieure.',
    traitLongLabel: 'Allongé',
    traitLongFunny: 'Tout en longueur : soit un grand voyage t’attend, soit une réunion interminable.',
    traitLongClassic: 'Une ligne étirée évoque le départ, le mouvement et de nouveaux chemins.',
    traitDropOneLabel: '1 goutte à côté',
    traitDropManyLabel: '{n} gouttes à côté',
    traitDropOneFunny: 'Plus 1 petite goutte : une mini-chance bonus (genre dessert gratuit).',
    traitDropManyFunny: 'Plus {n} petites gouttes : plein de petits bonheurs, projets bonus ou snacks imprévus.',
    traitDropOneClassic: 'Une goutte voisine annonce une agréable petite surprise.',
    traitDropManyClassic: '{n} gouttes voisines annoncent de nombreux instants heureux.',
    shareHeader: 'ZINNLI  ·  ORACLE DU NOUVEL AN {year}',
    shareFor: 'Pour {name}',
    shareLuckLine: 'Chance {stars}  ·  {conf}%',
    shareMottoLabel: 'DEVISE {year}',
    shareFooter: 'Coulé & lu avec Zinnli · 100 % local sur ton appareil',
    shareTitle: 'Zinnli Oracle {year}',
    shareText: 'Mon oracle Zinnli {year} : {emoji} {name} – « {motto} »'
  },

  it: {
    pageTitle: 'Zinnli – Oracolo di Capodanno',
    metaDesc: 'Scansiona la foto della tua fusione di stagno, scopri i contorni e ricevi una previsione divertente o mistica per il nuovo anno.',
    brandAria: 'Torna alla home',
    soundTitle: 'Audio sì/no',
    historyTitle: 'Registro fusioni',
    langTitle: 'Scegli lingua',
    heroTitlePrefix: 'Cosa si nasconde nel tuo ',
    heroTitleSuffix: '?',
    heroSubtitle: 'Scatta una foto, scansiona il contorno e scopri una previsione divertente o mistica per il {year}.',
    nameLabel: 'Per chi si fonde?',
    optional: '(opzionale)',
    namePlaceholder: 'es. Giulia, Marco, Nonna …',
    modeGroupAria: 'Scegli il tono',
    modeFunny: '😄 Divertente',
    modeClassic: '🔮 Mistico',
    scanBtn: 'Scansiona foto',
    liveBtn: 'Scanner live',
    galleryBtn: 'Galleria',
    demoBtn: 'Prova subito una demo',
    tipPaper: '📄 Foglio bianco sotto',
    tipLight: '💡 Flash / buona luce',
    tipOffline: '🔒 100% offline & locale',
    installBanner: 'Installa l’app sul telefono',
    installBannerBtn: 'Installa Zinnli come app',
    installBannerIos: 'Installa su iPhone (guida)',
    camGuide: 'Centra la figura di stagno su un foglio bianco',
    camCloseAria: 'Chiudi fotocamera',
    shutterAria: 'Scatta foto',
    camNativeBtn: '📷 Fotocamera',
    camGalleryBtn: '🖼️ Galleria',
    tuneTitle: 'Controlla contorno',
    tuneChecking: 'Rilevamento automatico del contorno …',
    tuneThresholdLabel: 'Soglia / ombre',
    tuneInvertBtn: '🌗 Inverti',
    tuneMaskBtn: '👁️ Maschera',
    tuneRotateBtn: '↻ Ruota 90°',
    tuneAutoBtn: '⚡ Auto',
    tuneRetake: 'Rifai foto',
    tuneAnalyze: 'Interpreta ✨',
    tuneNoContour: 'Nessun contorno chiaro trovato',
    tuneNoContourWarn: 'Sposta il cursore o tocca “Inverti” finché la figura si illumina.',
    tuneContourOk: '✓ Contorno rilevato',
    tuneHoleOne: '🕳️ 1 apertura',
    tuneHoleMany: '🕳️ {n} aperture',
    tuneDrop: '💧 +{n} gocce',
    tuneMessy: 'Quasi fatta – controlla le ombre',
    tuneMessyWarn: 'La maschera è molto piccola o grande. Un piccolo ritocco al cursore aiuta.',
    tuneLooksGood: 'Perfetto! Il contorno luminoso corrisponde?',
    revealStep1Title: 'Misuro il contorno …',
    revealStep1Sub: 'Le forme danzano nell’acqua fredda',
    revealStep2Title: 'Consulto gli spiriti …',
    revealStep2Sub: 'Cerco il simbolo più simile',
    revealStep3Title: 'Calcolo la fortuna {year} …',
    revealStep3Sub: 'Arriva il verdetto!',
    newCastChip: '📸 Nuova fusione',
    yourOutline: 'Il tuo contorno',
    matchLabel: '{n}% simile',
    luckLabel: 'Fortuna',
    mottoLabel: 'IL TUO MOTTO',
    luckyItemLabel: '🍀 Portafortuna:',
    rorschachTitle: 'Cos’altro vedi?',
    rorschachHint: 'Tocca un’alternativa',
    rorschachLowHint: 'Forma ambigua – cosa riconosci?',
    surpriseBtn: '🎲 Estrai un’altra forma',
    shareBtn: 'Condividi scheda',
    nextGuestBtn: 'Prossimo ospite',
    historyModalTitle: '📜 Registro fusioni',
    closeAria: 'Chiudi',
    clearHistoryBtn: 'Elimina tutto',
    historyEmpty: 'Nessuna fusione salvata.<br/>Forza – scansiona il primo Zinnli! ✨',
    deleteAria: 'Elimina',
    timeUnit: '',
    installModalTitle: '📲 Installa Zinnli',
    installIntro: 'Aggiungi <strong>Zinnli</strong> alla schermata Home come una vera app (funziona anche offline a mezzanotte!):',
    installIosStep: '<strong>iPhone / iPad (Safari):</strong> Tocca <em>Condividi</em> (□↑) → <em>“Aggiungi alla schermata Home”</em>.',
    installAndroidStep: '<strong>Android (Chrome):</strong> Tocca <em>⋮</em> in alto a destra → <em>“Installa app”</em>.',
    installGotIt: 'Perfetto!',
    langModalTitle: '🌍 Lingua',
    langAutoDesc: 'Automatica dalla lingua del telefono ({detected})',
    langAutoOnlineNote: 'Per la lingua del tuo telefono ({detected}), Zinnli traduce automaticamente online (riserva: inglese).',
    toastPhotoLoaded: 'Foto scattata!',
    toastAutoContrast: 'Contrasto auto applicato',
    toastDemoLoaded: 'Demo caricata ({emoji} test)',
    toastReinterpreted: 'Riletto come {emoji} {name}',
    toastSurprise: 'Oracolo casuale: {emoji} {name}',
    toastHistoryCleared: 'Registro svuotato',
    toastShared: 'Scheda condivisa! 🥂',
    toastDownloaded: 'Scheda salvata! 📥',
    toastShareError: 'Condivisione non riuscita.',
    toastCamFallback: 'Fotocamera live bloccata – apro quella nativa.',
    toastNeedContour: 'Imposta prima un contorno chiaro.',
    toastLoadError: 'Impossibile caricare la foto.',
    toastSymbolsError: 'Impossibile caricare i simboli.',
    toastTranslating: 'Traduzione in corso …',
    oracleIntroFor: '{intro} per {name}',
    funnyIntros: [
      'Lo stagno ha parlato',
      'Appena pescato dall’acqua gelida',
      'Il nostro oracolo ultra-scientifico annuncia',
      'La nebbia di Capodanno si dirada',
      'Riconosciuto al 100% con istinto di mezzanotte'
    ],
    classicIntros: [
      'La forma della fusione rivela',
      'Nello specchio dello stagno appare',
      'Un antico presagio di Capodanno indica'
    ],
    classicBonusFallback: 'Porta il motto “{motto}” con te per tutto il {year}.',
    traitHoleOneLabel: 'Con apertura',
    traitHoleManyLabel: '{n} aperture',
    traitHoleOneFunny: 'Un vero buco nello stagno: finalmente ti si accende la lampadina – segno di svolta!',
    traitHoleManyFunny: '{n} fori nella fusione: doppia chiarezza (o un budget un po’ bucato dopo le feste).',
    traitHoleClassic: 'Un’apertura simboleggia chiarezza, intuizione e una porta aperta.',
    traitJaggedLabel: 'Molto frastagliato',
    traitJaggedFunny: 'Belle punte! Il tuo anno non sarà noioso – più colpo di scena che sala d’attesa.',
    traitJaggedClassic: 'Le punte marcate indicano energia, creatività ed eventi vivaci.',
    traitCompactLabel: 'Compatto & tondo',
    traitCompactFunny: 'Bello compatto: focus, calma e pochissimo dramma.',
    traitCompactClassic: 'Una forma compatta promette equilibrio e forza interiore.',
    traitLongLabel: 'Allungato',
    traitLongFunny: 'Molto allungato: o ti aspetta un bel viaggio o una riunione infinita.',
    traitLongClassic: 'Una linea allungata indica partenza, movimento e nuovi percorsi.',
    traitDropOneLabel: '1 goccia vicina',
    traitDropManyLabel: '{n} gocce vicine',
    traitDropOneFunny: 'Più 1 gocciolina: una mini-fortuna bonus (tipo dolce gratis).',
    traitDropManyFunny: 'Più {n} goccioline: tanti piccoli colpi di fortuna o snack improvvisati.',
    traitDropOneClassic: 'Una goccia vicina annuncia una piacevole piccola sorpresa.',
    traitDropManyClassic: '{n} gocce vicine segnalano tanti piccoli momenti felici.',
    shareHeader: 'ZINNLI  ·  ORACOLO DI CAPODANNO {year}',
    shareFor: 'Per {name}',
    shareLuckLine: 'Fortuna {stars}  ·  {conf}%',
    shareMottoLabel: 'MOTTO {year}',
    shareFooter: 'Fuso & letto con Zinnli · 100% locale sul dispositivo',
    shareTitle: 'Zinnli Oracolo {year}',
    shareText: 'Il mio oracolo Zinnli {year}: {emoji} {name} – “{motto}”'
  },

  es: {
    pageTitle: 'Zinnli – Oráculo de Año Nuevo',
    metaDesc: 'Escanea la foto de tu figura de estaño, detecta el contorno y recibe una predicción divertida o mística para el nuevo año.',
    brandAria: 'Volver al inicio',
    soundTitle: 'Sonido sí/no',
    historyTitle: 'Registro de figuras',
    langTitle: 'Elegir idioma',
    heroTitlePrefix: '¿Qué esconde tu ',
    heroTitleSuffix: '?',
    heroSubtitle: 'Haz una foto, escanea el contorno y consigue una predicción divertida o mística para {year}.',
    nameLabel: '¿Para quién fundimos?',
    optional: '(opcional)',
    namePlaceholder: 'ej. Lucía, Mateo, Abuela …',
    modeGroupAria: 'Elegir tono',
    modeFunny: '😄 Divertido',
    modeClassic: '🔮 Místico',
    scanBtn: 'Escanear foto',
    liveBtn: 'Escáner en vivo',
    galleryBtn: 'Galería',
    demoBtn: 'Probar demo ahora',
    tipPaper: '📄 Papel blanco debajo',
    tipLight: '💡 Flash / buena luz',
    tipOffline: '🔒 100% offline y local',
    installBanner: 'Instalar la app en el móvil',
    installBannerBtn: 'Instalar Zinnli como app',
    installBannerIos: 'Instalar en iPhone (guía)',
    camGuide: 'Centra la figura de estaño sobre papel blanco',
    camCloseAria: 'Cerrar cámara',
    shutterAria: 'Hacer foto',
    camNativeBtn: '📷 Cámara',
    camGalleryBtn: '🖼️ Galería',
    tuneTitle: 'Revisar contorno',
    tuneChecking: 'Detectando contorno automáticamente …',
    tuneThresholdLabel: 'Umbral / sombras',
    tuneInvertBtn: '🌗 Invertir',
    tuneMaskBtn: '👁️ Máscara',
    tuneRotateBtn: '↻ Girar 90°',
    tuneAutoBtn: '⚡ Auto',
    tuneRetake: 'Repetir foto',
    tuneAnalyze: 'Interpretar ✨',
    tuneNoContour: 'Aún no se ve un contorno claro',
    tuneNoContourWarn: 'Mueve el control o pulsa “Invertir” hasta que la figura brille.',
    tuneContourOk: '✓ Contorno detectado',
    tuneHoleOne: '🕳️ 1 abertura',
    tuneHoleMany: '🕳️ {n} aberturas',
    tuneDrop: '💧 +{n} gotas',
    tuneMessy: 'Casi listo – ajusta las sombras',
    tuneMessyWarn: 'La máscara es muy pequeña o grande. Un pequeño ajuste mejora el resultado.',
    tuneLooksGood: '¡Genial! ¿Coincide el contorno brillante?',
    revealStep1Title: 'Midiendo el contorno …',
    revealStep1Sub: 'Las formas bailan en el agua fría',
    revealStep2Title: 'Consultando al oráculo …',
    revealStep2Sub: 'Buscando el símbolo más parecido',
    revealStep3Title: 'Calculando la suerte {year} …',
    revealStep3Sub: '¡Ya casi llega la verdad!',
    newCastChip: '📸 Nueva figura',
    yourOutline: 'Tu contorno',
    matchLabel: '{n}% similar',
    luckLabel: 'Suerte',
    mottoLabel: 'TU LEMA',
    luckyItemLabel: '🍀 Amuleto:',
    rorschachTitle: '¿Qué más ves?',
    rorschachHint: 'Pulsa una alternativa',
    rorschachLowHint: 'Resultado ajustado – ¿qué ves?',
    surpriseBtn: '🎲 Probar otra al azar',
    shareBtn: 'Compartir tarjeta',
    nextGuestBtn: 'Siguiente persona',
    historyModalTitle: '📜 Registro de figuras',
    closeAria: 'Cerrar',
    clearHistoryBtn: 'Borrar todo',
    historyEmpty: 'Aún no hay figuras guardadas.<br/>¡Vamos – escanea tu primer Zinnli! ✨',
    deleteAria: 'Eliminar',
    timeUnit: '',
    installModalTitle: '📲 Instalar Zinnli',
    installIntro: 'Pon <strong>Zinnli</strong> en tu pantalla de inicio como una app real (¡y funciona offline a medianoche!):',
    installIosStep: '<strong>iPhone / iPad (Safari):</strong> Pulsa <em>Compartir</em> (□↑) → <em>“Añadir a pantalla de inicio”</em>.',
    installAndroidStep: '<strong>Android (Chrome):</strong> Pulsa <em>⋮</em> arriba a la derecha → <em>“Instalar aplicación”</em>.',
    installGotIt: '¡Entendido!',
    langModalTitle: '🌍 Idioma',
    langAutoDesc: 'Automático según tu móvil ({detected})',
    langAutoOnlineNote: 'Para el idioma de tu móvil ({detected}), Zinnli traduce automáticamente online (respaldo: inglés).',
    toastPhotoLoaded: '¡Foto hecha!',
    toastAutoContrast: 'Contraste auto aplicado',
    toastDemoLoaded: 'Demo cargada ({emoji} prueba)',
    toastReinterpreted: 'Reinterpretado como {emoji} {name}',
    toastSurprise: 'Oráculo al azar: {emoji} {name}',
    toastHistoryCleared: 'Registro borrado',
    toastShared: '¡Tarjeta compartida! 🥂',
    toastDownloaded: '¡Tarjeta guardada! 📥',
    toastShareError: 'No se pudo compartir.',
    toastCamFallback: 'Cámara en vivo bloqueada – abriendo cámara nativa.',
    toastNeedContour: 'Ajusta primero un contorno claro.',
    toastLoadError: 'No se pudo cargar la foto.',
    toastSymbolsError: 'No se pudieron cargar los símbolos.',
    toastTranslating: 'Traduciendo a tu idioma …',
    oracleIntroFor: '{intro} para {name}',
    funnyIntros: [
      'El estaño ha hablado',
      'Recién pescado del agua helada',
      'Nuestro oráculo ultracientífico anuncia',
      'La niebla de Nochevieja se despeja',
      'Detectado con 100% de intuición de medianoche'
    ],
    classicIntros: [
      'La forma de tu figura revela',
      'En el espejo del estaño aparece',
      'Un antiguo presagio de Año Nuevo señala'
    ],
    classicBonusFallback: 'Lleva el lema «{motto}» contigo durante todo {year}.',
    traitHoleOneLabel: 'Con abertura',
    traitHoleManyLabel: '{n} aberturas',
    traitHoleOneFunny: 'Un agujero de verdad: por fin se te enciende la bombilla – ¡señal de gran avance!',
    traitHoleManyFunny: '{n} agujeros en la figura: doble claridad (o un presupuesto algo perforado tras las fiestas).',
    traitHoleClassic: 'Una abertura simboliza claridad, lucidez y una puerta abierta.',
    traitJaggedLabel: 'Muy dentada',
    traitJaggedFunny: '¡Bien puntiaguda! Tu año no será aburrido – más giro de guion que sala de espera.',
    traitJaggedClassic: 'Los picos marcados representan energía, creatividad y momentos movidos.',
    traitCompactLabel: 'Compacta y redonda',
    traitCompactFunny: 'Bien compacta: enfoque, calma y poquísimo drama.',
    traitCompactClassic: 'Una forma compacta promete equilibrio y fuerza interior.',
    traitLongLabel: 'Alargada',
    traitLongFunny: 'Muy estirada: o te espera un gran viaje o una reunión interminable.',
    traitLongClassic: 'Una línea alargada sugiere partida, movimiento y nuevos caminos.',
    traitDropOneLabel: '1 gota aparte',
    traitDropManyLabel: '{n} gotas aparte',
    traitDropOneFunny: 'Más 1 gotita extra: una mini-suerte de propina (como postre gratis).',
    traitDropManyFunny: 'Más {n} gotitas: muchos pequeños golpes de suerte o antojos improvisados.',
    traitDropOneClassic: 'Una gota acompañante anuncia una agradable sorpresa.',
    traitDropManyClassic: '{n} gotas acompañantes anuncian muchos pequeños momentos felices.',
    shareHeader: 'ZINNLI  ·  ORÁCULO DE AÑO NUEVO {year}',
    shareFor: 'Para {name}',
    shareLuckLine: 'Suerte {stars}  ·  {conf}%',
    shareMottoLabel: 'LEMA {year}',
    shareFooter: 'Fundido y leído con Zinnli · 100% local en tu móvil',
    shareTitle: 'Zinnli Oráculo {year}',
    shareText: 'Mi oráculo Zinnli {year}: {emoji} {name} – «{motto}»'
  },

  ru: {
    pageTitle: 'Zinnli – Новогодний оракул',
    metaDesc: 'Отсканируй фото фигурки из олова, определи контур и получи смешное или мистическое предсказание на новый год.',
    brandAria: 'На главную',
    soundTitle: 'Звук вкл/выкл',
    historyTitle: 'Журнал отливок',
    langTitle: 'Выбрать язык',
    heroTitlePrefix: 'Что скрывается в твоём ',
    heroTitleSuffix: '?',
    heroSubtitle: 'Сделай фото, отсканируй контур и сразу получи смешное или мистическое предсказание на {year} год.',
    nameLabel: 'Для кого гадаем?',
    optional: '(необязательно)',
    namePlaceholder: 'напр. Аня, Дима, Бабушка …',
    modeGroupAria: 'Выбрать тон',
    modeFunny: '😄 Смешно',
    modeClassic: '🔮 Мистика',
    scanBtn: 'Сканировать фото',
    liveBtn: 'Живой сканер',
    galleryBtn: 'Галерея',
    demoBtn: 'Попробовать демо-отливку',
    tipPaper: '📄 Белый лист снизу',
    tipLight: '💡 Вспышка / яркий свет',
    tipOffline: '🔒 100 % офлайн и локально',
    installBanner: 'Установить на телефон',
    installBannerBtn: 'Установить Zinnli как приложение',
    installBannerIos: 'Установить на iPhone (инструкция)',
    camGuide: 'Помести фигурку в центр на белой бумаге',
    camCloseAria: 'Закрыть камеру',
    shutterAria: 'Сделать фото',
    camNativeBtn: '📷 Камера',
    camGalleryBtn: '🖼️ Галерея',
    tuneTitle: 'Проверь контур',
    tuneChecking: 'Контур определяется автоматически …',
    tuneThresholdLabel: 'Порог / тени',
    tuneInvertBtn: '🌗 Инверсия',
    tuneMaskBtn: '👁️ Маска',
    tuneRotateBtn: '↻ Повернуть 90°',
    tuneAutoBtn: '⚡ Авто',
    tuneRetake: 'Переснять',
    tuneAnalyze: 'Разгадать ✨',
    tuneNoContour: 'Чёткий контур пока не найден',
    tuneNoContourWarn: 'Подвинь ползунок или нажми «Инверсия», пока фигурка не засветится.',
    tuneContourOk: '✓ Контур найден',
    tuneHoleOne: '🕳️ 1 отверстие',
    tuneHoleMany: '🕳️ {n} отверстий',
    tuneDrop: '💧 +{n} капель',
    tuneMessy: 'Почти готово – чуть поправь тени',
    tuneMessyWarn: 'Маска слишком маленькая или большая. Чуть подвинь ползунок.',
    tuneLooksGood: 'Отлично! Светящийся контур совпадает?',
    revealStep1Title: 'Измеряем контур олова …',
    revealStep1Sub: 'Формы кружатся в ледяной воде',
    revealStep2Title: 'Советуемся с духами оракула …',
    revealStep2Sub: 'Ищем самый похожий символ',
    revealStep3Title: 'Считаем удачу на {year} …',
    revealStep3Sub: 'Сейчас узнаешь правду!',
    newCastChip: '📸 Новое фото',
    yourOutline: 'Твой контур',
    matchLabel: '{n} % совпадение',
    luckLabel: 'Удача',
    mottoLabel: 'ТВОЙ ДЕВИЗ',
    luckyItemLabel: '🍀 Талисман:',
    rorschachTitle: 'Что ещё ты здесь видишь?',
    rorschachHint: 'Нажми на другой вариант',
    rorschachLowHint: 'Сложная форма – что ты видишь?',
    surpriseBtn: '🎲 Вытянуть другую форму',
    shareBtn: 'Поделиться открыткой',
    nextGuestBtn: 'Следующий гость',
    historyModalTitle: '📜 Журнал отливок',
    closeAria: 'Закрыть',
    clearHistoryBtn: 'Очистить всё',
    historyEmpty: 'В журнале пока пусто.<br/>Поехали – отсканируй свой первый Zinnli! ✨',
    deleteAria: 'Удалить',
    timeUnit: '',
    installModalTitle: '📲 Установить Zinnli',
    installIntro: 'Добавь <strong>Zinnli</strong> на экран «Домой» как настоящее приложение (работает офлайн даже в полночь!):',
    installIosStep: '<strong>iPhone / iPad (Safari):</strong> Нажми <em>Поделиться</em> (□↑) → <em>«На экран „Домой“»</em>.',
    installAndroidStep: '<strong>Android (Chrome):</strong> Нажми <em>⋮</em> справа вверху → <em>«Установить приложение»</em>.',
    installGotIt: 'Понятно!',
    langModalTitle: '🌍 Язык',
    langAutoDesc: 'Автоматически по языку телефона ({detected})',
    langAutoOnlineNote: 'Для языка твоего телефона ({detected}) Zinnli переводит онлайн (резерв: английский).',
    toastPhotoLoaded: 'Фото готово!',
    toastAutoContrast: 'Автоконтраст применён',
    toastDemoLoaded: 'Демо-отливка загружена ({emoji} тест)',
    toastReinterpreted: 'Перетолковано как {emoji} {name}',
    toastSurprise: 'Случайный оракул: {emoji} {name}',
    toastHistoryCleared: 'Журнал очищен',
    toastShared: 'Открытка отправлена! 🥂',
    toastDownloaded: 'Открытка сохранена! 📥',
    toastShareError: 'Не удалось поделиться.',
    toastCamFallback: 'Живая камера недоступна – открываю обычную камеру.',
    toastNeedContour: 'Сначала настрой чёткий контур.',
    toastLoadError: 'Не удалось загрузить фото.',
    toastSymbolsError: 'Не удалось загрузить символы.',
    toastTranslating: 'Переводим на твой язык …',
    oracleIntroFor: '{intro} для {name}',
    funnyIntros: [
      'Олово сказало своё слово',
      'Свежевыловлено из холодной воды',
      'Наш сверхнаучный оракул докладывает',
      'Новогодний туман рассеивается',
      'Распознано со 100 % полуночной интуицией'
    ],
    classicIntros: [
      'Форма отливки открывает',
      'В зеркале олова проступает',
      'Древнее новогоднее знамение указывает на'
    ],
    classicBonusFallback: 'Возьми девиз «{motto}» тихим спутником в {year} год.',
    traitHoleOneLabel: 'С отверстием',
    traitHoleManyLabel: '{n} отверстий',
    traitHoleOneFunny: 'Настоящая дырочка в олове: скоро тебя осенит — классический знак прорыва!',
    traitHoleManyFunny: 'Целых {n} дырочек — двойная ясность (или слегка дырявый бюджет после праздников).',
    traitHoleClassic: 'Отверстие в отливке символизирует ясность, прозрение и открытую дверь.',
    traitJaggedLabel: 'Острый и зубчатый',
    traitJaggedFunny: 'Вот это шипы! Год точно не будет скучным — скорее сюжетный поворот, чем зал ожидания.',
    traitJaggedClassic: 'Выраженные зубцы говорят о динамике, креативе и ярких событиях.',
    traitCompactLabel: 'Компактный и круглый',
    traitCompactFunny: 'Очень аккуратно отлито: фокус, спокойствие и подозрительно мало лишней драмы.',
    traitCompactClassic: 'Закрытая, компактная форма сулит равновесие и внутреннюю силу.',
    traitLongLabel: 'Вытянутый',
    traitLongFunny: 'Ну и длина: либо ждёт дальняя дорога, либо подозрительно длинное совещание.',
    traitLongClassic: 'Вытянутая линия намекает на путь, движение и новые горизонты.',
    traitDropOneLabel: '1 капля рядом',
    traitDropManyLabel: '{n} капли рядом',
    traitDropOneFunny: 'Плюс 1 маленькая капелька: мини-удача бонусом (например, бесплатный десерт).',
    traitDropManyFunny: 'Плюс {n} капельки: куча мелких удач, приятных мелочей или внезапных вкусняшек.',
    traitDropOneClassic: 'Сопутствующая капля обещает приятный маленький сюрприз.',
    traitDropManyClassic: '{n} маленькие капли говорят о множестве счастливых мелочей.',
    shareHeader: 'ZINNLI  ·  НОВОГОДНИЙ ОРАКУЛ {year}',
    shareFor: 'Для {name}',
    shareLuckLine: 'Удача {stars}  ·  {conf}%',
    shareMottoLabel: 'ДЕВИЗ {year}',
    shareFooter: 'Отлито и разгадано с Zinnli · 100 % локально',
    shareTitle: 'Zinnli Оракул {year}',
    shareText: 'Мой оракул Zinnli на {year}: {emoji} {name} – «{motto}»'
  }
};

const packCache = new Map();
let trCache = loadTrCache();

function loadTrCache() {
  try {
    const raw = localStorage.getItem(TR_CACHE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveTrCache() {
  try {
    const keys = Object.keys(trCache);
    if (keys.length > MAX_CACHE_ENTRIES) {
      const drop = keys.slice(0, keys.length - MAX_CACHE_ENTRIES);
      for (const k of drop) delete trCache[k];
    }
    localStorage.setItem(TR_CACHE_KEY, JSON.stringify(trCache));
  } catch { /* ignore */ }
}

function normalizeLangTag(tag) {
  if (!tag || typeof tag !== 'string') return 'de';
  const base = tag.toLowerCase().split(/[-_]/)[0];
  if (base === 'gsw' || base === 'als') return 'de'; // Schweizerdeutsch -> Deutsch
  return base;
}

export function getStoredLangPref() {
  try {
    const v = localStorage.getItem(LANG_STORAGE_KEY);
    if (v === 'auto' || SUPPORTED_LANGS.includes(v)) return v;
  } catch { /* ignore */ }
  return 'auto';
}

export function setStoredLangPref(pref) {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, pref);
  } catch { /* ignore */ }
}

export function getDeviceRawLang() {
  const langs = Array.isArray(navigator.languages) && navigator.languages.length
    ? navigator.languages
    : [navigator.language || 'de'];
  return normalizeLangTag(langs[0]);
}

export function resolveActiveLang() {
  const pref = getStoredLangPref();
  const deviceRaw = getDeviceRawLang();
  const deviceIsBuiltIn = SUPPORTED_LANGS.includes(deviceRaw);

  if (pref !== 'auto' && SUPPORTED_LANGS.includes(pref)) {
    return {
      pref,
      uiLang: pref,
      onlineTarget: null,
      deviceRaw,
      isAuto: false
    };
  }

  // Auto-Modus: direkt nutzen wenn eingebaut, sonst EN als Sofort-Basis + Online-Übersetzung
  if (deviceIsBuiltIn) {
    return {
      pref: 'auto',
      uiLang: deviceRaw,
      onlineTarget: null,
      deviceRaw,
      isAuto: true
    };
  }

  return {
    pref: 'auto',
    uiLang: 'en',
    onlineTarget: deviceRaw,
    deviceRaw,
    isAuto: true
  };
}

let activeState = resolveActiveLang();
const dynamicDomTranslations = new Map();

export function getLangState() {
  return activeState;
}

export function refreshLangState() {
  activeState = resolveActiveLang();
  return activeState;
}

export function t(key, vars = {}) {
  const dict = UI_STRINGS[activeState.uiLang] || UI_STRINGS.en;
  const fallback = UI_STRINGS.en[key] ?? UI_STRINGS.de[key] ?? key;
  const raw = dict[key] ?? fallback;
  if (Array.isArray(raw)) return raw;
  let out = String(raw);
  if (activeState.onlineTarget) {
    const cacheKey = `${activeState.onlineTarget}|${out}`;
    if (trCache[cacheKey]) out = trCache[cacheKey];
  }
  return out.replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? String(vars[k]) : ''));
}

export function tRaw(key) {
  const dict = UI_STRINGS[activeState.uiLang] || UI_STRINGS.en;
  return dict[key] ?? UI_STRINGS.en[key] ?? UI_STRINGS.de[key] ?? key;
}

export async function loadSymbolPack(lang = activeState.uiLang) {
  if (lang === 'de') return null;
  if (packCache.has(lang)) return packCache.get(lang);
  try {
    const res = await fetch(`./data/i18n/${lang}.json`);
    if (!res.ok) return null;
    const data = await res.json();
    packCache.set(lang, data);
    return data;
  } catch {
    return null;
  }
}

export function localizeSymbol(symbol, pack) {
  if (!symbol || !pack) return symbol;
  const tr = pack.symbols?.[symbol.id];
  const cat = pack.categories?.[symbol.category] || symbol.category;
  if (!tr) return { ...symbol, category: cat };
  return {
    ...symbol,
    category: cat,
    name: tr.name || symbol.name,
    classic: tr.classic || symbol.classic,
    funny: tr.funny || symbol.funny,
    roastExtra: tr.roastExtra || symbol.roastExtra,
    motto: tr.motto || symbol.motto,
    luckyItem: tr.luckyItem || symbol.luckyItem
  };
}

export async function translateTextOnline(text, targetLang) {
  if (!text || !targetLang || targetLang === 'en' || SUPPORTED_LANGS.includes(targetLang)) {
    return text;
  }
  const clean = String(text).trim();
  if (!clean) return text;
  const cacheKey = `${targetLang}|${clean}`;
  if (trCache[cacheKey]) return trCache[cacheKey];

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3800);
  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(clean)}&langpair=en|${encodeURIComponent(targetLang)}`;
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) return text;
    const data = await res.json();
    const out = data?.responseData?.translatedText;
    if (data?.responseStatus === 200 && out && typeof out === 'string' && !out.includes('MYMEMORY WARNING')) {
      trCache[cacheKey] = out;
      saveTrCache();
      return out;
    }
  } catch {
    // Offline oder Timeout -> leiser Fallback auf Englisch
  } finally {
    clearTimeout(timer);
  }
  return text;
}

export async function translatePredictionOnline(prediction, targetLang) {
  if (!prediction || !targetLang || SUPPORTED_LANGS.includes(targetLang)) return prediction;
  if (!navigator.onLine) return prediction;

  const [symbolName, category, intro, mainText, bonusText, motto, luckyItem] = await Promise.all([
    translateTextOnline(prediction.symbolName, targetLang),
    translateTextOnline(prediction.category, targetLang),
    translateTextOnline(prediction.intro, targetLang),
    translateTextOnline(prediction.mainText, targetLang),
    translateTextOnline(prediction.bonusText, targetLang),
    translateTextOnline(prediction.motto, targetLang),
    translateTextOnline(prediction.luckyItem, targetLang)
  ]);

  const traits = await Promise.all(
    (prediction.traits || []).map(async (tr) => {
      const [label, funny, classic] = await Promise.all([
        translateTextOnline(tr.label, targetLang),
        translateTextOnline(tr.funny, targetLang),
        translateTextOnline(tr.classic, targetLang)
      ]);
      return { ...tr, label, funny, classic };
    })
  );

  return {
    ...prediction,
    symbolName,
    category,
    intro,
    mainText,
    bonusText,
    motto,
    luckyItem,
    traits
  };
}

export function applyDomTranslations(year) {
  document.documentElement.lang = activeState.onlineTarget || activeState.uiLang;
  document.title = t('pageTitle');
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', t('metaDesc'));

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    const isHtml = el.dataset.i18nHtml === 'true';
    const val = t(key, { year, detected: activeState.deviceRaw.toUpperCase() });
    if (isHtml) el.innerHTML = val;
    else el.textContent = val;
    if (activeState.onlineTarget) dynamicDomTranslations.set(el, { key, isHtml, source: UI_STRINGS.en[key] });
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    el.setAttribute('placeholder', t(el.dataset.i18nPlaceholder));
  });

  document.querySelectorAll('[data-i18n-title]').forEach((el) => {
    el.setAttribute('title', t(el.dataset.i18nTitle));
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    el.setAttribute('aria-label', t(el.dataset.i18nAria));
  });

  if (activeState.onlineTarget && navigator.onLine) {
    void hydrateOnlineUiTranslations(year);
  }
}

async function hydrateOnlineUiTranslations(year) {
  const target = activeState.onlineTarget;
  if (!target || SUPPORTED_LANGS.includes(target)) return;

  const entries = Array.from(dynamicDomTranslations.entries());
  // Kleine Stapel, damit die freie API nie überlastet wird
  for (let i = 0; i < entries.length; i += 4) {
    const batch = entries.slice(i, i + 4);
    await Promise.all(
      batch.map(async ([el, info]) => {
        if (!info.source || typeof info.source !== 'string' || info.isHtml) return;
        if (activeState.onlineTarget !== target) return;
        const base = info.source.replace(/\{year\}/g, String(year)).replace(/\{detected\}/g, target.toUpperCase());
        const translated = await translateTextOnline(base, target);
        if (activeState.onlineTarget === target && translated && el.isConnected) {
          el.textContent = translated;
        }
      })
    );
  }
}
