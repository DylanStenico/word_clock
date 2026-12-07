import type {
  ClockLanguage,
  MatrixEvaluation,
  StartCorner,
  WiringTopology,
  WordClockConfig,
} from '../types/clock';

export const GRID_COLS = 11;
export const GRID_ROWS = 10;
export const TOTAL_CELLS = GRID_COLS * GRID_ROWS; // 110

export const ITALIAN_CELLS: string[][] = [
  ['S', 'O', 'N', 'O', 'S', 'L', 'E', 'A', 'O', 'R', 'E'], // Row 0: SONO(0-3), S(4), LE(5-6), A(7), ORE(8-10)
  ['E', 'R', "L'", 'U', 'N', 'A', 'A', 'D', 'U', 'E', 'T'], // Row 1: E(0), R(1), L'(2), UNA(3-5), A(6), DUE(7-9), T(10)
  ['T', 'R', 'E', 'O', 'T', 'T', 'O', 'N', 'O', 'V', 'E'], // Row 2: TRE(0-2), OTTO(3-6), NOVE(7-10)
  ['D', 'I', 'E', 'C', 'I', 'U', 'N', 'D', 'I', 'C', 'I'], // Row 3: DIECI(0-4), UNDICI(5-10)
  ['D', 'O', 'D', 'I', 'C', 'I', 'S', 'E', 'T', 'T', 'E'], // Row 4: DODICI(0-5), SETTE(6-10)
  ['Q', 'U', 'A', 'T', 'T', 'R', 'O', 'I', 'S', 'E', 'I'], // Row 5: QUATTRO(0-6), I(7), SEI(8-10)
  ['C', 'I', 'N', 'Q', 'U', 'E', 'A', 'M', 'E', 'N', 'O'], // Row 6: CINQUE(0-5), A(6), MENO(7-10)
  ['E', 'M', 'U', 'N', 'O', 'Q', 'U', 'A', 'R', 'T', 'O'], // Row 7: E(0), M(1), UN(2-3), O(4), QUARTO(5-10)
  ['V', 'E', 'N', 'T', 'I', 'C', 'I', 'N', 'Q', 'U', 'E'], // Row 8: VENTI(0-4), CINQUE(5-10), VENTICINQUE(0-10)
  ['D', 'I', 'E', 'C', 'I', '♥', 'M', 'E', 'Z', 'Z', 'A'], // Row 9: DIECI(0-4), ♥(5), MEZZA(6-10)
];

export const ITALIAN_GRID: string[] = ITALIAN_CELLS.map((row) => row.join(''));

// 10 celle extra dedicate a "SARA TI AMO ♥" (nessuna collisione con le parole dell'orario)
export const SARA_TI_AMO_CELLS: number[] = [4, 7, 12, 17, 21, 62, 72, 78, 81, 104];

export const ENGLISH_GRID: string[] = [
  'ITLISASAMPM', // Row 0: IT(0-1), IS(3-4)
  'ACQUARTERDC', // Row 1: A(0), QUARTER(2-8)
  'TWENTYFIVEX', // Row 2: TWENTY(0-5), FIVE(6-9), TWENTYFIVE(0-9)
  'HALFBTENFTO', // Row 3: HALF(0-3), TEN(5-7), TO(9-10)
  'PASTERUNINE', // Row 4: PAST(0-3), NINE(7-10)
  'ONESIXTHREE', // Row 5: ONE(0-2), SIX(3-5), THREE(6-10)
  'FOURFIVETWO', // Row 6: FOUR(0-3), FIVE(4-7), TWO(8-10)
  'EIGHTELEVEN', // Row 7: EIGHT(0-4), ELEVEN(5-10)
  'SEVENTWELVE', // Row 8: SEVEN(0-4), TWELVE(5-10)
  'TENSEOCLOCK', // Row 9: TEN(0-2), OCLOCK(5-10)
];

export const LOLIN_V3_PINS: { gpio: number; label: string; note: string }[] = [
  { gpio: 14, label: 'D5 (GPIO 14) — Consigliato LED', note: 'Sicuro al boot, libero da I2C' },
  { gpio: 4, label: 'D2 (GPIO 4)', note: 'Sicuro al boot (usato come SDA se usi I2C)' },
  { gpio: 2, label: 'D4 (GPIO 2)', note: 'Condiviso con LED blu scheda' },
  { gpio: 5, label: 'D1 (GPIO 5)', note: 'Sicuro al boot (usato come SCL se usi I2C)' },
  { gpio: 12, label: 'D6 (GPIO 12)', note: 'GPIO generico libero' },
  { gpio: 13, label: 'D7 (GPIO 13)', note: 'GPIO generico libero' },
];

export const DEFAULT_CONFIG: WordClockConfig = {
  primaryColor: '#F59E0B',
  secondaryColor: '#FDE68A',
  colorMode: 'solid',
  brightness: 80,
  backlightBrightness: 4,
  transitionEffect: 'fade',
  transitionDurationMs: 450,
  cornerDotsMode: 'active',
  cornerDotsColor: '#F59E0B',
  bezelMaterial: 'anodized-black',

  ldrEnabled: true,
  ldrMinLux: 15,
  ldrMaxLux: 650,
  ldrMinBrightness: 12,
  ldrCurve: 'logarithmic',
  nightModeEnabled: true,
  nightStart: '23:00',
  nightEnd: '07:00',
  nightBrightness: 8,
  nightColorOverride: true,
  nightColor: '#DC2626',

  language: 'it',
  ntpServer: '192.168.1.1',
  ntpBackupServer: 'ntp1.inrim.it',
  ntpSyncIntervalMin: 60,
  localNtpFallbackGateway: true,
  rtcDs3231Enabled: true,
  timezone: 'Europe/Rome',
  autoDst: true,
  prefixMode: 'always',
  showInPunto: true,
  roundToNearestFive: false,

  hourlyChimeVisual: true,
  hourlyChimeStyle: 'pulse',
  scrollMessageText: 'BENVENUTO A CASA',
  scrollSpeedMs: 110,
  timerMinutes: 25,
  loveMessageEnabled: false,
  loveMessageColor: '#EC4899',
  specialEvents: [
    {
      id: 'ev-newyear',
      label: 'Capodanno',
      month: 1,
      day: 1,
      message: 'BUON ANNO',
      color: '#F59E0B',
      enabled: true,
    },
    {
      id: 'ev-christmas',
      label: 'Natale',
      month: 12,
      day: 25,
      message: 'BUON NATALE',
      color: '#10B981',
      enabled: true,
    },
    {
      id: 'ev-bday',
      label: 'Compleanno',
      month: 6,
      day: 15,
      message: 'TANTI AUGURI',
      color: '#EC4899',
      enabled: false,
    },
  ],

  boardTarget: 'esp8266-lolin-v3',
  wifiSsid: 'IL_TUO_WIFI_24G',
  wifiPassword: '',
  wifiFallbackAp: true,
  mdnsHostname: 'wordclock',
  useStaticIp: false,
  staticIp: '192.168.1.180',
  gatewayIp: '192.168.1.1',
  ledChipset: 'WS2812B',
  dataPin: 14,
  ledsPerCell: 1,
  wiringTopology: 'serpentine-h',
  startCorner: 'top-left',
  maxCurrentMa: 1800,
  otaEnabled: true,
  otaPassword: 'wordclock',
  httpOtaPath: '/update',
  esp32Endpoint: 'http://wordclock.local',
};

function addRange(set: Set<number>, row: number, startCol: number, endCol: number): void {
  const base = row * GRID_COLS;
  for (let c = startCol; c <= endCol; c++) {
    set.add(base + c);
  }
}

export function parseTimeToMinutes(hhmm: string): number {
  const parts = hhmm.split(':');
  const h = Number(parts[0] ?? 0);
  const m = Number(parts[1] ?? 0);
  if (Number.isNaN(h) || Number.isNaN(m)) return 0;
  return ((h % 24) + 24) % 24 * 60 + ((m % 60) + 60) % 60;
}

export function isNightModeActive(
  hour: number,
  minute: number,
  config: Pick<WordClockConfig, 'nightModeEnabled' | 'nightStart' | 'nightEnd'>
): boolean {
  if (!config.nightModeEnabled) return false;
  const current = hour * 60 + minute;
  const start = parseTimeToMinutes(config.nightStart);
  const end = parseTimeToMinutes(config.nightEnd);
  if (start === end) return false;
  if (start < end) {
    return current >= start && current < end;
  }
  // Wraps across midnight (e.g. 23:00 -> 07:00)
  return current >= start || current < end;
}

export function computeEffectiveBrightness(
  config: WordClockConfig,
  nightActive: boolean,
  simulatedLux?: number
): number {
  if (nightActive) {
    return Math.max(0, Math.min(100, config.nightBrightness));
  }
  let base = config.brightness;
  if (config.ldrEnabled && typeof simulatedLux === 'number') {
    const minL = Math.max(1, config.ldrMinLux);
    const maxL = Math.max(minL + 1, config.ldrMaxLux);
    const clamped = Math.max(minL, Math.min(maxL, simulatedLux));
    let ratio = (clamped - minL) / (maxL - minL);
    if (config.ldrCurve === 'logarithmic') {
      ratio = Math.log10(1 + ratio * 9);
    }
    const minB = config.ldrMinBrightness;
    base = Math.round(minB + ratio * (config.brightness - minB));
  }
  return Math.max(0, Math.min(100, base));
}

export function getItalianActiveCells(
  hour24: number,
  minute: number,
  config: Pick<WordClockConfig, 'prefixMode' | 'showInPunto' | 'roundToNearestFive'>
): { cells: Set<number>; phrase: string; cornerDots: number } {
  const cells = new Set<number>();
  let roundedMin = config.roundToNearestFive
    ? Math.round(minute / 5) * 5
    : Math.floor(minute / 5) * 5;
  let extraHourRollover = 0;
  if (roundedMin === 60) {
    roundedMin = 0;
    extraHourRollover = 1;
  }
  const cornerDots = config.roundToNearestFive ? 0 : minute % 5;

  // Determine target display hour (Italian uses next hour starting at :35)
  let displayHour24 = (hour24 + extraHourRollover) % 24;
  if (roundedMin >= 35) {
    displayHour24 = (displayHour24 + 1) % 24;
  }
  let displayHour12 = displayHour24 % 12;
  if (displayHour12 === 0) displayHour12 = 12;

  const isExactHour = roundedMin === 0;
  const showPrefix =
    config.prefixMode === 'always' ||
    (config.prefixMode === 'hourly-only' && isExactHour);

  const phraseParts: string[] = [];

  if (displayHour12 === 1) {
    if (showPrefix) {
      addRange(cells, 1, 0, 0); // E (È)
      addRange(cells, 1, 2, 2); // L'
      phraseParts.push("E L'UNA");
    } else {
      phraseParts.push('UNA');
    }
    addRange(cells, 1, 3, 5); // UNA
  } else {
    if (showPrefix) {
      addRange(cells, 0, 0, 3); // SONO
      addRange(cells, 0, 5, 6); // LE
      phraseParts.push('SONO LE');
    }
    switch (displayHour12) {
      case 2:
        addRange(cells, 1, 7, 9);
        phraseParts.push('DUE');
        break;
      case 3:
        addRange(cells, 2, 0, 2);
        phraseParts.push('TRE');
        break;
      case 4:
        addRange(cells, 5, 0, 6);
        phraseParts.push('QUATTRO');
        break;
      case 5:
        addRange(cells, 6, 0, 5);
        phraseParts.push('CINQUE');
        break;
      case 6:
        addRange(cells, 5, 8, 10);
        phraseParts.push('SEI');
        break;
      case 7:
        addRange(cells, 4, 6, 10);
        phraseParts.push('SETTE');
        break;
      case 8:
        addRange(cells, 2, 3, 6);
        phraseParts.push('OTTO');
        break;
      case 9:
        addRange(cells, 2, 7, 10);
        phraseParts.push('NOVE');
        break;
      case 10:
        addRange(cells, 3, 0, 4);
        phraseParts.push('DIECI');
        break;
      case 11:
        addRange(cells, 3, 5, 10);
        phraseParts.push('UNDICI');
        break;
      case 12:
      default:
        addRange(cells, 4, 0, 5);
        phraseParts.push('DODICI');
        break;
    }
  }

  switch (roundedMin) {
    case 0:
      // La matrice italiana personalizzata non ha "IN PUNTO"
      break;
    case 5:
      addRange(cells, 7, 0, 0); // E
      addRange(cells, 8, 5, 10); // CINQUE
      phraseParts.push('E CINQUE');
      break;
    case 10:
      addRange(cells, 7, 0, 0); // E
      addRange(cells, 9, 0, 4); // DIECI
      phraseParts.push('E DIECI');
      break;
    case 15:
      addRange(cells, 7, 0, 0); // E
      addRange(cells, 7, 2, 3); // UN
      addRange(cells, 7, 5, 10); // QUARTO
      phraseParts.push('E UN QUARTO');
      break;
    case 20:
      addRange(cells, 7, 0, 0); // E
      addRange(cells, 8, 0, 4); // VENTI
      phraseParts.push('E VENTI');
      break;
    case 25:
      addRange(cells, 7, 0, 0); // E
      addRange(cells, 8, 0, 10); // VENTICINQUE
      phraseParts.push('E VENTICINQUE');
      break;
    case 30:
      addRange(cells, 7, 0, 0); // E
      addRange(cells, 9, 6, 10); // MEZZA
      phraseParts.push('E MEZZA');
      break;
    case 35:
      addRange(cells, 6, 7, 10); // MENO
      addRange(cells, 8, 0, 10); // VENTICINQUE
      phraseParts.push('MENO VENTICINQUE');
      break;
    case 40:
      addRange(cells, 6, 7, 10); // MENO
      addRange(cells, 8, 0, 4); // VENTI
      phraseParts.push('MENO VENTI');
      break;
    case 45:
      addRange(cells, 6, 7, 10); // MENO
      addRange(cells, 7, 2, 3); // UN
      addRange(cells, 7, 5, 10); // QUARTO
      phraseParts.push('MENO UN QUARTO');
      break;
    case 50:
      addRange(cells, 6, 7, 10); // MENO
      addRange(cells, 9, 0, 4); // DIECI
      phraseParts.push('MENO DIECI');
      break;
    case 55:
      addRange(cells, 6, 7, 10); // MENO
      addRange(cells, 8, 5, 10); // CINQUE
      phraseParts.push('MENO CINQUE');
      break;
  }

  return {
    cells,
    phrase: phraseParts.join(' '),
    cornerDots,
  };
}

export function getEnglishActiveCells(
  hour24: number,
  minute: number,
  config: Pick<WordClockConfig, 'prefixMode' | 'showInPunto' | 'roundToNearestFive'>
): { cells: Set<number>; phrase: string; cornerDots: number } {
  const cells = new Set<number>();
  let roundedMin = config.roundToNearestFive
    ? Math.round(minute / 5) * 5
    : Math.floor(minute / 5) * 5;
  let extraHourRollover = 0;
  if (roundedMin === 60) {
    roundedMin = 0;
    extraHourRollover = 1;
  }
  const cornerDots = config.roundToNearestFive ? 0 : minute % 5;

  let displayHour24 = (hour24 + extraHourRollover) % 24;
  if (roundedMin >= 35) {
    displayHour24 = (displayHour24 + 1) % 24;
  }
  let displayHour12 = displayHour24 % 12;
  if (displayHour12 === 0) displayHour12 = 12;

  const isExactHour = roundedMin === 0;
  const showPrefix =
    config.prefixMode === 'always' ||
    (config.prefixMode === 'hourly-only' && isExactHour);

  const phraseParts: string[] = [];

  if (showPrefix) {
    addRange(cells, 0, 0, 1); // IT
    addRange(cells, 0, 3, 4); // IS
    phraseParts.push('IT IS');
  }

  switch (roundedMin) {
    case 5:
      addRange(cells, 2, 6, 9); // FIVE
      addRange(cells, 4, 0, 3); // PAST
      phraseParts.push('FIVE PAST');
      break;
    case 10:
      addRange(cells, 3, 5, 7); // TEN
      addRange(cells, 4, 0, 3); // PAST
      phraseParts.push('TEN PAST');
      break;
    case 15:
      addRange(cells, 1, 0, 0); // A
      addRange(cells, 1, 2, 8); // QUARTER
      addRange(cells, 4, 0, 3); // PAST
      phraseParts.push('A QUARTER PAST');
      break;
    case 20:
      addRange(cells, 2, 0, 5); // TWENTY
      addRange(cells, 4, 0, 3); // PAST
      phraseParts.push('TWENTY PAST');
      break;
    case 25:
      addRange(cells, 2, 0, 9); // TWENTYFIVE
      addRange(cells, 4, 0, 3); // PAST
      phraseParts.push('TWENTYFIVE PAST');
      break;
    case 30:
      addRange(cells, 3, 0, 3); // HALF
      addRange(cells, 4, 0, 3); // PAST
      phraseParts.push('HALF PAST');
      break;
    case 35:
      addRange(cells, 2, 0, 9); // TWENTYFIVE
      addRange(cells, 3, 9, 10); // TO
      phraseParts.push('TWENTYFIVE TO');
      break;
    case 40:
      addRange(cells, 2, 0, 5); // TWENTY
      addRange(cells, 3, 9, 10); // TO
      phraseParts.push('TWENTY TO');
      break;
    case 45:
      addRange(cells, 1, 0, 0); // A
      addRange(cells, 1, 2, 8); // QUARTER
      addRange(cells, 3, 9, 10); // TO
      phraseParts.push('A QUARTER TO');
      break;
    case 50:
      addRange(cells, 3, 5, 7); // TEN
      addRange(cells, 3, 9, 10); // TO
      phraseParts.push('TEN TO');
      break;
    case 55:
      addRange(cells, 2, 6, 9); // FIVE
      addRange(cells, 3, 9, 10); // TO
      phraseParts.push('FIVE TO');
      break;
  }

  switch (displayHour12) {
    case 1:
      addRange(cells, 5, 0, 2);
      phraseParts.push('ONE');
      break;
    case 2:
      addRange(cells, 6, 8, 10);
      phraseParts.push('TWO');
      break;
    case 3:
      addRange(cells, 5, 6, 10);
      phraseParts.push('THREE');
      break;
    case 4:
      addRange(cells, 6, 0, 3);
      phraseParts.push('FOUR');
      break;
    case 5:
      addRange(cells, 6, 4, 7);
      phraseParts.push('FIVE');
      break;
    case 6:
      addRange(cells, 5, 3, 5);
      phraseParts.push('SIX');
      break;
    case 7:
      addRange(cells, 8, 0, 4);
      phraseParts.push('SEVEN');
      break;
    case 8:
      addRange(cells, 7, 0, 4);
      phraseParts.push('EIGHT');
      break;
    case 9:
      addRange(cells, 4, 7, 10);
      phraseParts.push('NINE');
      break;
    case 10:
      addRange(cells, 9, 0, 2);
      phraseParts.push('TEN');
      break;
    case 11:
      addRange(cells, 7, 5, 10);
      phraseParts.push('ELEVEN');
      break;
    case 12:
    default:
      addRange(cells, 8, 5, 10);
      phraseParts.push('TWELVE');
      break;
  }

  if (roundedMin === 0 && config.showInPunto) {
    addRange(cells, 9, 5, 10); // OCLOCK
    phraseParts.push("O'CLOCK");
  }

  return {
    cells,
    phrase: phraseParts.join(' '),
    cornerDots,
  };
}

export function getGridForLanguage(language: ClockLanguage): string[] {
  return language === 'en' ? ENGLISH_GRID : ITALIAN_GRID;
}

export function getGridCellsForLanguage(language: ClockLanguage): string[][] {
  return language === 'en'
    ? ENGLISH_GRID.map((row) => row.split(''))
    : ITALIAN_CELLS;
}

export function mapCellToLedIndex(
  row: number,
  col: number,
  topology: WiringTopology,
  startCorner: StartCorner
): number {
  const fromRight = startCorner === 'top-right' || startCorner === 'bottom-right';
  const fromBottom = startCorner === 'bottom-left' || startCorner === 'bottom-right';

  const r = fromBottom ? GRID_ROWS - 1 - row : row;
  const c = fromRight ? GRID_COLS - 1 - col : col;

  if (topology === 'serpentine-h') {
    const colInRow = r % 2 === 0 ? c : GRID_COLS - 1 - c;
    return r * GRID_COLS + colInRow;
  }
  if (topology === 'serpentine-v') {
    const rowInCol = c % 2 === 0 ? r : GRID_ROWS - 1 - r;
    return c * GRID_ROWS + rowInCol;
  }
  // parallel-h
  return r * GRID_COLS + c;
}

export function estimatePowerMa(
  activeCellsCount: number,
  cornerDotsActive: number,
  config: Pick<
    WordClockConfig,
    'ledsPerCell' | 'ledChipset' | 'backlightBrightness' | 'maxCurrentMa'
  >,
  effectiveBrightness: number
): number {
  const perChannelMa = config.ledChipset === 'SK6812_RGBW' ? 22 : 20;
  const maxPerLedMa = perChannelMa * 2.1; // average bright warm/mixed color draw
  const idleControllerMa = 140; // ESP Wi-Fi active baseline
  const activeLeds = (activeCellsCount + cornerDotsActive) * config.ledsPerCell;
  const inactiveLeds = Math.max(0, TOTAL_CELLS * config.ledsPerCell - activeLeds);

  const activeDraw = activeLeds * maxPerLedMa * (effectiveBrightness / 100);
  const backlightDraw = inactiveLeds * maxPerLedMa * (config.backlightBrightness / 100) * 0.4;

  return Math.round(idleControllerMa + activeDraw + backlightDraw);
}

export function evaluateWordClock(
  hour24: number,
  minute: number,
  config: WordClockConfig,
  simulatedLux?: number,
  todayMonthDay?: { month: number; day: number }
): MatrixEvaluation {
  const rows = getGridForLanguage(config.language);
  const cellRows = getGridCellsForLanguage(config.language);
  const res =
    config.language === 'en'
      ? getEnglishActiveCells(hour24, minute, config)
      : getItalianActiveCells(hour24, minute, config);

  const matchingEvent =
    todayMonthDay && Array.isArray(config.specialEvents)
      ? config.specialEvents.find(
          (ev) =>
            ev.enabled &&
            ev.month === todayMonthDay.month &&
            ev.day === todayMonthDay.day
        )
      : undefined;

  const isLoveActive =
    config.language !== 'en' && (Boolean(config.loveMessageEnabled) || Boolean(matchingEvent));
  const loveColor = matchingEvent?.color || config.loveMessageColor || '#EC4899';
  const loveCells = isLoveActive ? new Set<number>(SARA_TI_AMO_CELLS) : new Set<number>();

  const nightActive = isNightModeActive(hour24, minute, config);
  const effectiveBrightness = computeEffectiveBrightness(config, nightActive, simulatedLux);
  const effectiveColor =
    nightActive && config.nightColorOverride ? config.nightColor : config.primaryColor;

  const activeCornerDots = isLoveActive
    ? 0
    : config.cornerDotsMode === 'off'
    ? 0
    : res.cornerDots;
  const displayedTimeCells = isLoveActive ? new Set<number>() : res.cells;
  const effectiveBacklightConfig = isLoveActive
    ? { ...config, backlightBrightness: 0 }
    : config;
  const estimatedCurrentMa = estimatePowerMa(
    displayedTimeCells.size + loveCells.size,
    activeCornerDots,
    effectiveBacklightConfig,
    effectiveBrightness
  );

  return {
    rows,
    cellRows,
    activeCells: displayedTimeCells,
    loveCells,
    isLoveActive,
    loveColor,
    cornerDotsCount: isLoveActive ? 0 : res.cornerDots,
    spokenPhrase: isLoveActive ? 'SARA TI AMO ♥' : res.phrase,
    effectiveBrightness,
    effectiveColor,
    isNightActive: nightActive,
    estimatedCurrentMa,
    currentLimitExceeded: estimatedCurrentMa > config.maxCurrentMa,
  };
}

// Compact 3x5 uppercase glyph font for scrolling marquee simulation on 11x10 grid
const FONT_3X5: Record<string, number[]> = {
  A: [0b010, 0b101, 0b111, 0b101, 0b101],
  B: [0b110, 0b101, 0b110, 0b101, 0b110],
  C: [0b011, 0b100, 0b100, 0b100, 0b011],
  D: [0b110, 0b101, 0b101, 0b101, 0b110],
  E: [0b111, 0b100, 0b110, 0b100, 0b111],
  F: [0b111, 0b100, 0b110, 0b100, 0b100],
  G: [0b011, 0b100, 0b101, 0b101, 0b011],
  H: [0b101, 0b101, 0b111, 0b101, 0b101],
  I: [0b111, 0b010, 0b010, 0b010, 0b111],
  L: [0b100, 0b100, 0b100, 0b100, 0b111],
  M: [0b101, 0b111, 0b101, 0b101, 0b101],
  N: [0b101, 0b111, 0b111, 0b101, 0b101],
  O: [0b111, 0b101, 0b101, 0b101, 0b111],
  P: [0b111, 0b101, 0b111, 0b100, 0b100],
  R: [0b110, 0b101, 0b110, 0b101, 0b101],
  S: [0b011, 0b100, 0b010, 0b001, 0b110],
  T: [0b111, 0b010, 0b010, 0b010, 0b010],
  U: [0b101, 0b101, 0b101, 0b101, 0b111],
  V: [0b101, 0b101, 0b101, 0b101, 0b010],
  Z: [0b111, 0b001, 0b010, 0b100, 0b111],
  '!': [0b010, 0b010, 0b010, 0b000, 0b010],
  ' ': [0b000, 0b000, 0b000, 0b000, 0b000],
};

export function renderScrollFrame(text: string, offsetCol: number): Set<number> {
  const active = new Set<number>();
  const clean = text.toUpperCase().replace(/[^A-Z! ]/g, ' ');
  const columns: number[] = [];

  for (const ch of clean) {
    const glyph = FONT_3X5[ch] ?? FONT_3X5[' '];
    for (let col = 0; col < 3; col++) {
      let colMask = 0;
      for (let row = 0; row < 5; row++) {
        if ((glyph[row] >> (2 - col)) & 1) {
          colMask |= 1 << row;
        }
      }
      columns.push(colMask);
    }
    columns.push(0); // 1px letter spacing
  }

  for (let gridCol = 0; gridCol < GRID_COLS; gridCol++) {
    const srcIdx = gridCol + offsetCol;
    if (srcIdx < 0 || srcIdx >= columns.length) continue;
    const mask = columns[srcIdx];
    for (let r = 0; r < 5; r++) {
      if ((mask >> r) & 1) {
        const targetRow = r + 2; // vertically centered on rows 2..6
        active.add(targetRow * GRID_COLS + gridCol);
      }
    }
  }
  return active;
}

export function generateEsp32Header(config: WordClockConfig): string {
  const safeJson = JSON.stringify(config, null, 2);
  return `// Generato da ChronoWord — ESP32 Word Clock Studio
// Copia questo file nella cartella del tuo progetto Arduino / PlatformIO
#pragma once
#include <Arduino.h>

#define WC_LED_PIN          ${config.dataPin}
#define WC_LEDS_PER_CELL    ${config.ledsPerCell}
#define WC_TOTAL_MATRIX_LED ${TOTAL_CELLS * config.ledsPerCell}
#define WC_CORNER_DOTS      4
#define WC_MAX_CURRENT_MA   ${config.maxCurrentMa}
#define WC_CHIPSET          "${config.ledChipset}"
#define WC_WIRING_TOPOLOGY  "${config.wiringTopology}"
#define WC_START_CORNER     "${config.startCorner}"
#define WC_MDNS_HOST        "${config.mdnsHostname}"
#define WC_NTP_PRIMARY      "${config.ntpServer}"
#define WC_NTP_BACKUP       "${config.ntpBackupServer}"
#define WC_USE_RTC_DS3231   ${config.rtcDs3231Enabled ? 1 : 0}
#define WC_OTA_PATH         "${config.httpOtaPath || '/update'}"

// Configurazione JSON di default salvata su LittleFS (/config.json)
const char WC_DEFAULT_CONFIG_JSON[] PROGMEM = R"rawliteral(
${safeJson}
)rawliteral";
`;
}

export function generateEspSketch(config: WordClockConfig): string {
  const isEsp8266 = config.boardTarget === 'esp8266-lolin-v3';
  const otaPath = config.httpOtaPath.startsWith('/') ? config.httpOtaPath : `/${config.httpOtaPath}`;
  const pinComment = isEsp8266
    ? `// Su LoLin NodeMCU v3 (ESP8266): GPIO ${config.dataPin} (es. D5 = GPIO 14, D2 = GPIO 4, D1 = GPIO 5)`
    : `// Su ESP32: GPIO ${config.dataPin}`;

  const includes = isEsp8266
    ? `#include <ESP8266WiFi.h>
#include <ESP8266WebServer.h>
#include <ESP8266mDNS.h>
#include <ESP8266HTTPUpdateServer.h>`
    : `#include <WiFi.h>
#include <WebServer.h>
#include <ESPmDNS.h>
#include <HTTPUpdateServer.h>`;

  const serverDecl = isEsp8266
    ? `ESP8266WebServer server(80);
ESP8266HTTPUpdateServer httpUpdater;`
    : `WebServer server(80);
HTTPUpdateServer httpUpdater;`;

  const flashNote = isEsp8266
    ? `// Scheda Arduino IDE: NodeMCU 1.0 (ESP-12E Module)
// Flash Size consigliata per OTA: 4MB (FS:1MB OTA:~1019KB)`
    : `// Scheda Arduino IDE: ESP32 Dev Module`;

  const tzRule = 'CET-1CEST,M3.5.0,M10.5.0/3';
  const safeOtaPass = (config.otaPassword || 'wordclock').replace(/\\/g, '\\\\').replace(/"/g, '\\"');

  return `/*
 * ChronoWord — Firmware Completo WS2812B + LAN-Only + LittleFS + OTA
 * Generato per: ${isEsp8266 ? 'ESP8266 LoLin NodeMCU v3' : 'ESP32 DevKit'}
 * ${flashNote}
 * Librerie richieste (Gestore Librerie Arduino IDE):
 *   - FastLED (di Daniel Garcia)
 *   - ArduinoJson (v7.x)
 *   - LittleFS (inclusa nel core)
 */

${isEsp8266 ? '#define FASTLED_ESP8266_RAW_PIN_ORDER\n' : ''}${includes}
#include <LittleFS.h>
#include <ArduinoOTA.h>
#include <ArduinoJson.h>
#include <FastLED.h>
#include <time.h>
#include <sys/time.h>
#include "wordclock_config.h"

${pinComment}
#define WC_TOTAL_LEDS (WC_TOTAL_MATRIX_LED + WC_CORNER_DOTS)
CRGB leds[WC_TOTAL_LEDS];

const uint8_t SARA_TI_AMO_CELLS[10] = {4, 7, 12, 17, 21, 62, 72, 78, 81, 104};

const char* WIFI_SSID = "${config.wifiSsid}";
const char* WIFI_PASS = "${config.wifiPassword}";
const char* MDNS_HOST = "${config.mdnsHostname}";

${serverDecl}
JsonDocument activeConfig;
unsigned long lastLedRender = 0;
int lastRenderedMinute = -1;

void sendCorsHeaders() {
  server.sendHeader("Access-Control-Allow-Origin", "*");
  server.sendHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  server.sendHeader("Access-Control-Allow-Headers", "Content-Type");
}

bool loadConfigFromFS() {
  if (!LittleFS.exists("/config.json")) {
    deserializeJson(activeConfig, FPSTR(WC_DEFAULT_CONFIG_JSON));
    File f = LittleFS.open("/config.json", "w");
    if (f) {
      serializeJson(activeConfig, f);
      f.close();
    }
    return false;
  }
  File f = LittleFS.open("/config.json", "r");
  if (!f) return false;
  DeserializationError err = deserializeJson(activeConfig, f);
  f.close();
  if (err) {
    deserializeJson(activeConfig, FPSTR(WC_DEFAULT_CONFIG_JSON));
    return false;
  }
  return true;
}

bool saveConfigToFS(const String& jsonPayload) {
  JsonDocument doc;
  if (deserializeJson(doc, jsonPayload) || !doc.is<JsonObject>()) return false;
  // Unisce le chiavi ricevute (supporta sia salvataggio completo che comandi parziali da Home Assistant)
  for (JsonPair kv : doc.as<JsonObject>()) {
    activeConfig[kv.key()] = kv.value();
  }
  File f = LittleFS.open("/config.json", "w");
  if (!f) return false;
  serializeJson(activeConfig, f);
  f.close();
  return true;
}

CRGB parseHexColor(const char* hex) {
  if (!hex || hex[0] != '#' || strlen(hex) < 7) return CRGB(245, 158, 11);
  long val = strtol(hex + 1, nullptr, 16);
  return CRGB((val >> 16) & 0xFF, (val >> 8) & 0xFF, val & 0xFF);
}

int parseHHMM(const char* hhmm) {
  if (!hhmm) return 0;
  int h = 0, m = 0;
  sscanf(hhmm, "%d:%d", &h, &m);
  return ((h % 24) + 24) % 24 * 60 + ((m % 60) + 60) % 60;
}

bool isNightNow(int hour24, int minute) {
  if (!(activeConfig["nightModeEnabled"] | false)) return false;
  int cur = hour24 * 60 + minute;
  int st = parseHHMM(activeConfig["nightStart"] | "23:00");
  int en = parseHHMM(activeConfig["nightEnd"] | "07:00");
  if (st == en) return false;
  if (st < en) return cur >= st && cur < en;
  return cur >= st || cur < en;
}

int mapCellToLedIndex(int row, int col, const char* topology, const char* startCorner) {
  bool fromRight = (strcmp(startCorner, "top-right") == 0 || strcmp(startCorner, "bottom-right") == 0);
  bool fromBottom = (strcmp(startCorner, "bottom-left") == 0 || strcmp(startCorner, "bottom-right") == 0);
  int r = fromBottom ? (9 - row) : row;
  int c = fromRight ? (10 - col) : col;
  if (strcmp(topology, "serpentine-h") == 0) {
    int colInRow = (r % 2 == 0) ? c : (10 - c);
    return r * 11 + colInRow;
  }
  if (strcmp(topology, "serpentine-v") == 0) {
    int rowInCol = (c % 2 == 0) ? r : (9 - r);
    return c * 10 + rowInCol;
  }
  return r * 11 + c;
}

void setCellColor(int row, int col, const CRGB& color, const char* topology, const char* startCorner) {
  int base = mapCellToLedIndex(row, col, topology, startCorner) * WC_LEDS_PER_CELL;
  for (int k = 0; k < WC_LEDS_PER_CELL; k++) {
    if (base + k >= 0 && base + k < WC_TOTAL_MATRIX_LED) {
      leds[base + k] = color;
    }
  }
}

CRGB computeCellColor(int row, int col, int hour24, bool nightActive) {
  if (nightActive && (activeConfig["nightColorOverride"] | true)) {
    return parseHexColor(activeConfig["nightColor"] | "#DC2626");
  }
  const char* mode = activeConfig["colorMode"] | "solid";
  CRGB c1 = parseHexColor(activeConfig["primaryColor"] | "#F59E0B");
  CRGB c2 = parseHexColor(activeConfig["secondaryColor"] | "#FDE68A");
  if (strcmp(mode, "gradient-h") == 0) {
    return blend(c1, c2, (uint8_t)((col * 255) / 10));
  }
  if (strcmp(mode, "gradient-diag") == 0) {
    return blend(c1, c2, (uint8_t)(((row + col) * 255) / 19));
  }
  if (strcmp(mode, "hourly-shift") == 0) {
    return CHSV((uint8_t)((hour24 % 12) * 21), 220, 255);
  }
  if (strcmp(mode, "rainbow-slow") == 0) {
    uint8_t hue = (uint8_t)((millis() / 45 + col * 14 + row * 10) & 0xFF);
    return CHSV(hue, 225, 255);
  }
  return c1;
}

void lightRange(int row, int startCol, int endCol, int hour24, bool nightActive, const char* topo, const char* corner) {
  for (int c = startCol; c <= endCol; c++) {
    setCellColor(row, c, computeCellColor(row, c, hour24, nightActive), topo, corner);
  }
}

void updateWordClockMatrix(int hour24, int minute, int month1, int day1) {
  const char* topo = activeConfig["wiringTopology"] | WC_WIRING_TOPOLOGY;
  const char* corner = activeConfig["startCorner"] | WC_START_CORNER;
  const char* prefixMode = activeConfig["prefixMode"] | "always";
  const char* colorMode = activeConfig["colorMode"] | "solid";
  const char* cornerMode = activeConfig["cornerDotsMode"] | "active";
  bool round5 = activeConfig["roundToNearestFive"] | false;

  bool nightActive = isNightNow(hour24, minute);
  int briPct = nightActive ? (activeConfig["nightBrightness"] | 8) : (activeConfig["brightness"] | 80);
  briPct = constrain(briPct, 0, 100);

  uint8_t masterBri = (uint8_t)map(briPct, 0, 100, 0, 255);
  if (strcmp(colorMode, "breathe") == 0 && !nightActive) {
    masterBri = scale8(masterBri, beatsin8(12, 115, 255));
  }

  FastLED.clear();

  // Quando "SARA TI AMO ♥" è attivo (a comando o da ricorrenza oggi), spegne tutto il resto per la massima leggibilità
  bool loveActive = activeConfig["loveMessageEnabled"] | false;
  const char* loveHex = activeConfig["loveMessageColor"] | "#EC4899";
  if (month1 >= 1 && day1 >= 1 && activeConfig["specialEvents"].is<JsonArray>()) {
    for (JsonObject ev : activeConfig["specialEvents"].as<JsonArray>()) {
      if ((ev["enabled"] | false) && (ev["month"] | 0) == month1 && (ev["day"] | 0) == day1) {
        loveActive = true;
        loveHex = ev["color"] | loveHex;
        break;
      }
    }
  }
  if (loveActive) {
    CRGB loveC = parseHexColor(loveHex);
    for (int i = 0; i < 10; i++) {
      uint8_t cell = SARA_TI_AMO_CELLS[i];
      setCellColor(cell / 11, cell % 11, loveC, topo, corner);
    }
    FastLED.setBrightness(masterBri);
    FastLED.show();
    return;
  }

  // Eventuale retroilluminazione soffusa delle lettere spente
  int backPct = activeConfig["backlightBrightness"] | 0;
  if (backPct > 0 && !nightActive) {
    CRGB backC = parseHexColor(activeConfig["primaryColor"] | "#F59E0B");
    backC.nscale8_video((uint8_t)map(constrain(backPct, 0, 15), 0, 100, 0, 110));
    for (int i = 0; i < WC_TOTAL_MATRIX_LED; i++) leds[i] = backC;
  }

  int roundedMin = round5 ? (((minute + 2) / 5) * 5) : ((minute / 5) * 5);
  int rollover = 0;
  if (roundedMin >= 60) {
    roundedMin = 0;
    rollover = 1;
  }
  int cornerDots = round5 ? 0 : (minute % 5);

  int dispHour24 = (hour24 + rollover) % 24;
  if (roundedMin >= 35) dispHour24 = (dispHour24 + 1) % 24;
  int dispHour12 = dispHour24 % 12;
  if (dispHour12 == 0) dispHour12 = 12;

  bool showPrefix = (strcmp(prefixMode, "always") == 0) ||
                    (strcmp(prefixMode, "hourly-only") == 0 && roundedMin == 0);

  if (dispHour12 == 1) {
    if (showPrefix) {
      lightRange(1, 0, 0, hour24, nightActive, topo, corner); // E
      lightRange(1, 2, 2, hour24, nightActive, topo, corner); // L'
    }
    lightRange(1, 3, 5, hour24, nightActive, topo, corner); // UNA
  } else {
    if (showPrefix) {
      lightRange(0, 0, 3, hour24, nightActive, topo, corner); // SONO
      lightRange(0, 5, 6, hour24, nightActive, topo, corner); // LE
    }
    switch (dispHour12) {
      case 2:  lightRange(1, 7, 9,  hour24, nightActive, topo, corner); break; // DUE
      case 3:  lightRange(2, 0, 2,  hour24, nightActive, topo, corner); break; // TRE
      case 4:  lightRange(5, 0, 6,  hour24, nightActive, topo, corner); break; // QUATTRO
      case 5:  lightRange(6, 0, 5,  hour24, nightActive, topo, corner); break; // CINQUE
      case 6:  lightRange(5, 8, 10, hour24, nightActive, topo, corner); break; // SEI
      case 7:  lightRange(4, 6, 10, hour24, nightActive, topo, corner); break; // SETTE
      case 8:  lightRange(2, 3, 6,  hour24, nightActive, topo, corner); break; // OTTO
      case 9:  lightRange(2, 7, 10, hour24, nightActive, topo, corner); break; // NOVE
      case 10: lightRange(3, 0, 4,  hour24, nightActive, topo, corner); break; // DIECI
      case 11: lightRange(3, 5, 10, hour24, nightActive, topo, corner); break; // UNDICI
      case 12:
      default: lightRange(4, 0, 5,  hour24, nightActive, topo, corner); break; // DODICI
    }
  }

  switch (roundedMin) {
    case 5:
      lightRange(7, 0, 0, hour24, nightActive, topo, corner);   // E
      lightRange(8, 5, 10, hour24, nightActive, topo, corner);  // CINQUE
      break;
    case 10:
      lightRange(7, 0, 0, hour24, nightActive, topo, corner);   // E
      lightRange(9, 0, 4, hour24, nightActive, topo, corner);   // DIECI
      break;
    case 15:
      lightRange(7, 0, 0, hour24, nightActive, topo, corner);   // E
      lightRange(7, 2, 3, hour24, nightActive, topo, corner);   // UN
      lightRange(7, 5, 10, hour24, nightActive, topo, corner);  // QUARTO
      break;
    case 20:
      lightRange(7, 0, 0, hour24, nightActive, topo, corner);   // E
      lightRange(8, 0, 4, hour24, nightActive, topo, corner);   // VENTI
      break;
    case 25:
      lightRange(7, 0, 0, hour24, nightActive, topo, corner);   // E
      lightRange(8, 0, 10, hour24, nightActive, topo, corner);  // VENTICINQUE
      break;
    case 30:
      lightRange(7, 0, 0, hour24, nightActive, topo, corner);   // E
      lightRange(9, 6, 10, hour24, nightActive, topo, corner);  // MEZZA
      break;
    case 35:
      lightRange(6, 7, 10, hour24, nightActive, topo, corner);  // MENO
      lightRange(8, 0, 10, hour24, nightActive, topo, corner);  // VENTICINQUE
      break;
    case 40:
      lightRange(6, 7, 10, hour24, nightActive, topo, corner);  // MENO
      lightRange(8, 0, 4, hour24, nightActive, topo, corner);   // VENTI
      break;
    case 45:
      lightRange(6, 7, 10, hour24, nightActive, topo, corner);  // MENO
      lightRange(7, 2, 3, hour24, nightActive, topo, corner);   // UN
      lightRange(7, 5, 10, hour24, nightActive, topo, corner);  // QUARTO
      break;
    case 50:
      lightRange(6, 7, 10, hour24, nightActive, topo, corner);  // MENO
      lightRange(9, 0, 4, hour24, nightActive, topo, corner);   // DIECI
      break;
    case 55:
      lightRange(6, 7, 10, hour24, nightActive, topo, corner);  // MENO
      lightRange(8, 5, 10, hour24, nightActive, topo, corner);  // CINQUE
      break;
    default:
      break;
  }

  // Eventuali 4 LED d'angolo (indici 110..113)
  if (strcmp(cornerMode, "off") != 0 && cornerDots > 0) {
    CRGB dotC = (strcmp(cornerMode, "accent") == 0 && !nightActive)
      ? parseHexColor(activeConfig["cornerDotsColor"] | "#F59E0B")
      : computeCellColor(0, 0, hour24, nightActive);
    for (int i = 0; i < cornerDots && (WC_TOTAL_MATRIX_LED + i) < WC_TOTAL_LEDS; i++) {
      leds[WC_TOTAL_MATRIX_LED + i] = dotC;
    }
  }

  FastLED.setBrightness(masterBri);
  FastLED.show();
}

void renderCurrentClockNow() {
  time_t now = time(nullptr);
  struct tm* ti = localtime(&now);
  if (ti) {
    updateWordClockMatrix(ti->tm_hour, ti->tm_min, ti->tm_mon + 1, ti->tm_mday);
  }
}

void setupNetwork() {
  WiFi.mode(WIFI_STA);
${
  config.useStaticIp
    ? `  IPAddress localIp, gw, sn(255, 255, 255, 0);
  localIp.fromString("${config.staticIp}");
  gw.fromString("${config.gatewayIp}");
  WiFi.config(localIp, gw, sn, gw);`
    : '  // DHCP abilitato'
}
  WiFi.begin(WIFI_SSID, WIFI_PASS);

  unsigned long startAttempt = millis();
  while (WiFi.status() != WL_CONNECTED && millis() - startAttempt < 12000) {
    delay(250);
  }

${
  config.wifiFallbackAp
    ? `  if (WiFi.status() != WL_CONNECTED) {
    WiFi.mode(WIFI_AP);
    WiFi.softAP("WordClock-Setup");
  }`
    : ''
}

  MDNS.begin(MDNS_HOST);
  // Ora locale: prova NTP locale (es. router LAN) + backup; funziona anche offline via /api/time o RTC DS3231
  configTime(0, 0, "${config.ntpServer}", "${config.ntpBackupServer}");
  setenv("TZ", "${tzRule}", 1);
  tzset();
}

void setupServerAndOta() {
  server.on("/", HTTP_GET, []() {
    if (LittleFS.exists("/index.html")) {
      File f = LittleFS.open("/index.html", "r");
      server.streamFile(f, "text/html");
      f.close();
      return;
    }
    server.send(200, "text/plain", "WordClock attivo in LAN. Carica /index.html su LittleFS oppure usa /api/config e ${otaPath}");
  });

  server.on("/api/config", HTTP_OPTIONS, []() {
    sendCorsHeaders();
    server.send(204);
  });

  server.on("/api/config", HTTP_GET, []() {
    sendCorsHeaders();
    String out;
    serializeJson(activeConfig, out);
    server.send(200, "application/json", out);
  });

  server.on("/api/config", HTTP_POST, []() {
    sendCorsHeaders();
    String body = server.arg("plain");
    if (saveConfigToFS(body)) {
      renderCurrentClockNow();
      server.send(200, "application/json", "{\\"ok\\":true}");
    } else {
      server.send(400, "application/json", "{\\"ok\\":false,\\"error\\":\\"JSON non valido\\"}");
    }
  });

  // Imposta l'ora manualmente dalla LAN (senza Internet!) inviando {"epoch": 1733560000}
  server.on("/api/time", HTTP_OPTIONS, []() {
    sendCorsHeaders();
    server.send(204);
  });

  server.on("/api/time", HTTP_POST, []() {
    sendCorsHeaders();
    JsonDocument doc;
    if (deserializeJson(doc, server.arg("plain")) || !doc["epoch"].is<long>()) {
      server.send(400, "application/json", "{\\"ok\\":false}");
      return;
    }
    time_t epoch = doc["epoch"].as<time_t>();
    struct timeval tv = { .tv_sec = epoch, .tv_usec = 0 };
    settimeofday(&tv, nullptr);
    renderCurrentClockNow();
    server.send(200, "application/json", "{\\"ok\\":true}");
  });

${
  config.otaEnabled
    ? `  // Aggiornamento firmware via browser: http://${config.mdnsHostname}.local${otaPath}
  httpUpdater.setup(&server, "${otaPath}");

  // Aggiornamento firmware diretto da Arduino IDE via Wi-Fi
  ArduinoOTA.setHostname(MDNS_HOST);
  ArduinoOTA.setPassword("${safeOtaPass}");
  ArduinoOTA.begin();`
    : ''
}

  server.begin();
}

void setup() {
  Serial.begin(115200);
  FastLED.addLeds<WS2812B, WC_LED_PIN, GRB>(leds, WC_TOTAL_LEDS);
  FastLED.setMaxPowerInVoltsAndMilliamps(5, WC_MAX_CURRENT_MA);
  FastLED.clear(true);

  LittleFS.begin(${isEsp8266 ? '' : 'true'});
  loadConfigFromFS();
  setupNetwork();
  setupServerAndOta();
  renderCurrentClockNow();
}

void loop() {
  server.handleClient();
  ${isEsp8266 ? 'MDNS.update();' : ''}
${config.otaEnabled ? '  ArduinoOTA.handle();' : ''}

  const char* mode = activeConfig["colorMode"] | "solid";
  bool animated = (strcmp(mode, "rainbow-slow") == 0 || strcmp(mode, "breathe") == 0);
  if (animated) {
    if (millis() - lastLedRender >= 35) {
      lastLedRender = millis();
      renderCurrentClockNow();
    }
  } else if (millis() - lastLedRender >= 500) {
    lastLedRender = millis();
    time_t now = time(nullptr);
    struct tm* ti = localtime(&now);
    if (ti && ti->tm_min != lastRenderedMinute) {
      lastRenderedMinute = ti->tm_min;
      updateWordClockMatrix(ti->tm_hour, ti->tm_min, ti->tm_mon + 1, ti->tm_mday);
    }
  }
}
`;
}

export function generateOfflineLocalHtml(config: WordClockConfig): string {
  const otaPath = config.httpOtaPath.startsWith('/') ? config.httpOtaPath : `/${config.httpOtaPath}`;
  const defaultJson = JSON.stringify(config).replace(/</g, '\\u003c');

  return `<!doctype html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Word Clock Locale — Controllo LAN</title>
<style>
  *{box-sizing:border-box;font-family:system-ui,-apple-system,sans-serif}
  body{margin:0;padding:16px;background:#f5f5f4;color:#1c1917}
  .wrap{max-width:600px;margin:0 auto;display:grid;gap:14px}
  .card{background:#fff;border:1px solid #e7e5e4;border-radius:12px;padding:16px;display:grid;gap:12px}
  h1{margin:0;font-size:18px}
  h2{margin:0;font-size:14px;color:#44403c}
  label{display:grid;gap:5px;font-size:13px;font-weight:500}
  .chk{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:500;cursor:pointer}
  input,select,button{font:inherit;padding:9px 11px;border-radius:8px;border:1px solid #d6d3d1;background:#fff;color:#1c1917}
  input[type=checkbox]{width:16px;height:16px;padding:0;accent-color:#d97706}
  input[type=color]{padding:2px;height:38px;width:100%}
  input[type=range]{padding:0;accent-color:#d97706}
  .row{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  .row3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px}
  .btn{background:#1c1917;color:#fff;border:0;font-weight:600;cursor:pointer}
  .btn.amber{background:#d97706}
  .btn.sec{background:#fff;color:#1c1917;border:1px solid #d6d3d1}
  .btn.del{background:#fff;color:#dc2626;border:1px solid #fecaca;padding:5px 9px;font-size:12px}
  .ev-list{display:grid;gap:8px;border-top:1px solid #e7e5e4;padding-top:10px}
  .ev-item{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px;background:#fafaf9;border:1px solid #e7e5e4;border-radius:8px}
  .ev-meta{font-size:12px;color:#57534e;font-family:monospace}
  .dot{width:11px;height:11px;border-radius:99px;display:inline-block;flex-shrink:0;border:1px solid rgba(0,0,0,.15)}
  .presets{display:grid;grid-template-columns:1fr 1fr;gap:8px}
  .preset{display:flex;align-items:center;gap:8px;padding:8px 10px;border:1px solid #d6d3d1;border-radius:8px;background:#fff;color:#1c1917;font-size:12px;font-weight:600;cursor:pointer;text-align:left}
  .preset.active{border-color:#d97706;background:#fffbeb}
  .p-dot{width:15px;height:15px;border-radius:99px;flex-shrink:0;border:1px solid rgba(0,0,0,.18)}
  .status{font-size:12px;color:#57534e;min-height:18px}
  a{color:#d97706;font-size:13px;font-weight:600;text-decoration:none}
</style>
</head>
<body>
<div class="wrap">
  <div class="card">
    <h1>Word Clock — Pannello Locale Offline</h1>
    <label>Indirizzo dispositivo in LAN
      <input id="host" type="url" value="${config.esp32Endpoint}" placeholder="http://wordclock.local">
    </label>
    <div class="row">
      <button class="btn sec" type="button" onclick="loadFromEsp()">Leggi da Orologio</button>
      <button class="btn" type="button" onclick="syncTime()">Sincronizza Ora Locale</button>
    </div>
    <div id="status" class="status">Pronto in rete LAN (nessun accesso Internet richiesto).</div>
  </div>

  <div class="card">
    <h2>Aspetto e Luminosità</h2>
    <label>Palette Rapide</label>
    <div id="presetsGrid" class="presets"></div>
    <div class="row">
      <label>Colore Principale <input id="primaryColor" type="color" value="${config.primaryColor}" oninput="syncPresetHighlight()"></label>
      <label>Colore Secondario <input id="secondaryColor" type="color" value="${config.secondaryColor}"></label>
    </div>
    <label>Luminosità (<span id="briVal">${config.brightness}</span>%)
      <input id="brightness" type="range" min="5" max="100" value="${config.brightness}" oninput="briVal.textContent=this.value">
    </label>
    <label>Retroilluminazione Lettere (<span id="backVal">${config.backlightBrightness}</span>%)
      <input id="backlightBrightness" type="range" min="0" max="15" value="${config.backlightBrightness}" oninput="backVal.textContent=this.value">
    </label>
    <div class="row">
      <label>Modalità Cromatica
        <select id="colorMode">
          <option value="solid">Colore Fisso</option>
          <option value="gradient-h">Gradiente Orizzontale</option>
          <option value="gradient-diag">Gradiente Diagonale</option>
          <option value="hourly-shift">Cambio Ogni Ora</option>
          <option value="rainbow-slow">Arcobaleno Lento</option>
          <option value="breathe">Respiro</option>
        </select>
      </label>
      <label>4 LED Angoli
        <select id="cornerDotsMode">
          <option value="active">Stesso Colore</option>
          <option value="accent">Colore Dedicato</option>
          <option value="off">Disattivati</option>
        </select>
      </label>
    </div>
  </div>

  <div class="card">
    <h2>Modalità Notte e Grammatica</h2>
    <label class="chk">
      <input id="nightModeEnabled" type="checkbox" ${config.nightModeEnabled ? 'checked' : ''}> Attiva Fascia Notturna
    </label>
    <div class="row">
      <label>Inizio <input id="nightStart" type="time" value="${config.nightStart}"></label>
      <label>Fine <input id="nightEnd" type="time" value="${config.nightEnd}"></label>
    </div>
    <div class="row">
      <label>Lum. Notte (<span id="nbVal">${config.nightBrightness}</span>%)
        <input id="nightBrightness" type="range" min="0" max="30" value="${config.nightBrightness}" oninput="nbVal.textContent=this.value">
      </label>
      <label>Colore Notte <input id="nightColor" type="color" value="${config.nightColor}"></label>
    </div>
    <div class="row">
      <label>Prefisso (SONO LE)
        <select id="prefixMode">
          <option value="always">Sempre</option>
          <option value="hourly-only">Solo allo scoccare</option>
          <option value="never">Spento</option>
        </select>
      </label>
      <label>Lingua Matrice
        <select id="language">
          <option value="it">Italiano</option>
          <option value="en">English</option>
        </select>
      </label>
    </div>
    <label class="chk">
      <input id="showInPunto" type="checkbox" ${config.showInPunto ? 'checked' : ''}> Mostra &ldquo;IN PUNTO&rdquo; allo scoccare dell&apos;ora
    </label>
    <label class="chk">
      <input id="roundToNearestFive" type="checkbox" ${config.roundToNearestFive ? 'checked' : ''}> Arrotonda ai 5 minuti (senza punti d&apos;angolo)
    </label>
  </div>

  <div class="card">
    <h2>Dedica «SARA TI AMO ♥», Testo e Ricorrenze</h2>
    <div class="row">
      <label class="chk">
        <input id="loveMessageEnabled" type="checkbox" ${config.loveMessageEnabled ? 'checked' : ''}> Illumina «SARA TI AMO ♥» adesso
      </label>
      <label>Colore Dedica <input id="loveMessageColor" type="color" value="${config.loveMessageColor}"></label>
    </div>
    <div class="row">
      <label>Testo Scorrevole <input id="scrollMessageText" type="text" maxlength="40" value="${config.scrollMessageText}"></label>
      <label>Velocità (<span id="spdVal">${config.scrollSpeedMs}</span> ms)
        <input id="scrollSpeedMs" type="range" min="60" max="250" step="10" value="${config.scrollSpeedMs}" oninput="spdVal.textContent=this.value">
      </label>
    </div>
    <label class="chk">
      <input id="hourlyChimeVisual" type="checkbox" ${config.hourlyChimeVisual ? 'checked' : ''}> Rintocco visivo allo scoccare dell&apos;ora
    </label>

    <div id="eventsList" class="ev-list"></div>

    <div class="row">
      <label>Nome Ricorrenza <input id="evLabel" type="text" placeholder="Es. Anniversario"></label>
      <label>Testo Matrice <input id="evMsg" type="text" placeholder="ES. BUONA FESTA" style="text-transform:uppercase"></label>
    </div>
    <div class="row3">
      <label>Giorno <input id="evDay" type="number" min="1" max="31" value="1"></label>
      <label>Mese <input id="evMonth" type="number" min="1" max="12" value="1"></label>
      <label>Colore <input id="evColor" type="color" value="#F59E0B"></label>
    </div>
    <button class="btn sec" type="button" onclick="addEvent()">+ Aggiungi Ricorrenza / Data Speciale</button>
    <button class="btn amber" type="button" onclick="saveConfig()">Salva Tutte le Modifiche su Orologio</button>
  </div>

  <div class="card">
    <h2>Manutenzione Firmware OTA</h2>
    <a id="otaLink" href="${otaPath}">Apri pagina aggiornamento firmware (${otaPath}) &rarr;</a>
  </div>
</div>

<script>
const baseConfig = ${defaultJson};
if (!Array.isArray(baseConfig.specialEvents)) baseConfig.specialEvents = [];
const $ = id => document.getElementById(id);
if (location.protocol.startsWith('http') && location.hostname && location.hostname !== 'localhost') {
  $('host').value = location.origin;
  $('otaLink').href = location.origin + '${otaPath}';
}

const COLOR_PRESETS = [
  { name: 'Ambra Caldo (2700K)', primary: '#F59E0B', secondary: '#FDE68A' },
  { name: 'Bianco Puro', primary: '#F8FAFC', secondary: '#CBD5E1' },
  { name: 'Ghiaccio Alpino', primary: '#38BDF8', secondary: '#E0F2FE' },
  { name: 'Rame Tramonto', primary: '#EA580C', secondary: '#FBBF24' },
  { name: 'Smeraldo Boschi', primary: '#10B981', secondary: '#6EE7B7' },
  { name: 'Ametista Notte', primary: '#A855F7', secondary: '#F472B6' }
];

function renderPresets() {
  const grid = $('presetsGrid');
  grid.textContent = '';
  COLOR_PRESETS.forEach((p) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'preset';
    btn.dataset.primary = p.primary.toUpperCase();
    const dot = document.createElement('span');
    dot.className = 'p-dot';
    dot.style.background = 'linear-gradient(135deg,' + p.primary + ',' + p.secondary + ')';
    const txt = document.createElement('span');
    txt.textContent = p.name;
    btn.appendChild(dot);
    btn.appendChild(txt);
    btn.onclick = () => applyPreset(p);
    grid.appendChild(btn);
  });
}

function syncPresetHighlight() {
  const cur = ($('primaryColor').value || '').toUpperCase();
  document.querySelectorAll('#presetsGrid .preset').forEach((el) => {
    el.classList.toggle('active', el.dataset.primary === cur);
  });
}

function applyPreset(p) {
  $('primaryColor').value = p.primary;
  $('secondaryColor').value = p.secondary;
  syncPresetHighlight();
  setStatus('Palette "' + p.name + '" selezionata. Premi "Salva Tutte le Modifiche su Orologio" per inviarla.');
}

function applyFields(cfg) {
  $('primaryColor').value = cfg.primaryColor || '#F59E0B';
  $('secondaryColor').value = cfg.secondaryColor || '#FDE68A';
  $('brightness').value = cfg.brightness ?? 80; $('briVal').textContent = $('brightness').value;
  $('backlightBrightness').value = cfg.backlightBrightness ?? 4; $('backVal').textContent = $('backlightBrightness').value;
  $('colorMode').value = cfg.colorMode || 'solid';
  $('cornerDotsMode').value = cfg.cornerDotsMode || 'active';
  $('nightModeEnabled').checked = !!cfg.nightModeEnabled;
  $('nightStart').value = cfg.nightStart || '23:00';
  $('nightEnd').value = cfg.nightEnd || '07:00';
  $('nightBrightness').value = cfg.nightBrightness ?? 8; $('nbVal').textContent = $('nightBrightness').value;
  $('nightColor').value = cfg.nightColor || '#DC2626';
  $('prefixMode').value = cfg.prefixMode || 'always';
  $('language').value = cfg.language || 'it';
  $('showInPunto').checked = cfg.showInPunto !== false;
  $('roundToNearestFive').checked = !!cfg.roundToNearestFive;
  $('scrollMessageText').value = cfg.scrollMessageText || '';
  $('scrollSpeedMs').value = cfg.scrollSpeedMs ?? 110; $('spdVal').textContent = $('scrollSpeedMs').value;
  $('hourlyChimeVisual').checked = cfg.hourlyChimeVisual !== false;
  $('loveMessageEnabled').checked = !!cfg.loveMessageEnabled;
  $('loveMessageColor').value = cfg.loveMessageColor || '#EC4899';
  syncPresetHighlight();
  renderEvents();
}

function renderEvents() {
  const box = $('eventsList');
  box.textContent = '';
  if (!baseConfig.specialEvents.length) {
    const p = document.createElement('div');
    p.className = 'ev-meta';
    p.textContent = 'Nessuna ricorrenza configurata.';
    box.appendChild(p);
    return;
  }
  baseConfig.specialEvents.forEach((ev, idx) => {
    const row = document.createElement('div');
    row.className = 'ev-item';

    const left = document.createElement('div');
    left.style.cssText = 'display:flex;align-items:center;gap:8px;min-width:0';

    const chk = document.createElement('input');
    chk.type = 'checkbox';
    chk.checked = !!ev.enabled;
    chk.onchange = () => { ev.enabled = chk.checked; };

    const dot = document.createElement('span');
    dot.className = 'dot';
    dot.style.backgroundColor = ev.color || '#F59E0B';

    const info = document.createElement('div');
    const title = document.createElement('div');
    title.style.cssText = 'font-size:13px;font-weight:600';
    title.textContent = ev.label || 'Evento';

    const meta = document.createElement('div');
    meta.className = 'ev-meta';
    const d = String(ev.day || 1).padStart(2, '0');
    const m = String(ev.month || 1).padStart(2, '0');
    meta.textContent = d + '/' + m + ' · ' + (ev.message || '');

    info.appendChild(title);
    info.appendChild(meta);
    left.appendChild(chk);
    left.appendChild(dot);
    left.appendChild(info);

    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'btn del';
    del.textContent = 'Elimina';
    del.onclick = () => {
      baseConfig.specialEvents.splice(idx, 1);
      renderEvents();
    };

    row.appendChild(left);
    row.appendChild(del);
    box.appendChild(row);
  });
}

function addEvent() {
  const label = $('evLabel').value.trim();
  const message = $('evMsg').value.trim().toUpperCase();
  if (!label || !message) {
    setStatus('Inserisci nome ricorrenza e testo matrice prima di aggiungere.');
    return;
  }
  baseConfig.specialEvents.push({
    id: 'ev-' + Date.now(),
    label,
    day: Math.max(1, Math.min(31, Number($('evDay').value) || 1)),
    month: Math.max(1, Math.min(12, Number($('evMonth').value) || 1)),
    message,
    color: $('evColor').value || '#F59E0B',
    enabled: true
  });
  $('evLabel').value = '';
  $('evMsg').value = '';
  renderEvents();
  setStatus('Ricorrenza aggiunta. Premi "Salva Tutte le Modifiche su Orologio" per inviarla.');
}

renderPresets();
applyFields(baseConfig);

function setStatus(msg) { $('status').textContent = msg; }
function apiBase() { return $('host').value.replace(/\\/+$/, ''); }

async function loadFromEsp() {
  try {
    const res = await fetch(apiBase() + '/api/config');
    const cfg = await res.json();
    Object.assign(baseConfig, cfg);
    if (!Array.isArray(baseConfig.specialEvents)) baseConfig.specialEvents = [];
    applyFields(baseConfig);
    setStatus('Configurazione letta dal dispositivo in LAN.');
  } catch {
    setStatus('Dispositivo non raggiungibile in LAN.');
  }
}

async function saveConfig() {
  const payload = Object.assign({}, baseConfig, {
    primaryColor: $('primaryColor').value,
    secondaryColor: $('secondaryColor').value,
    brightness: Number($('brightness').value),
    backlightBrightness: Number($('backlightBrightness').value),
    colorMode: $('colorMode').value,
    cornerDotsMode: $('cornerDotsMode').value,
    nightModeEnabled: $('nightModeEnabled').checked,
    nightStart: $('nightStart').value,
    nightEnd: $('nightEnd').value,
    nightBrightness: Number($('nightBrightness').value),
    nightColor: $('nightColor').value,
    prefixMode: $('prefixMode').value,
    language: $('language').value,
    showInPunto: $('showInPunto').checked,
    roundToNearestFive: $('roundToNearestFive').checked,
    scrollMessageText: $('scrollMessageText').value,
    scrollSpeedMs: Number($('scrollSpeedMs').value),
    hourlyChimeVisual: $('hourlyChimeVisual').checked,
    loveMessageEnabled: $('loveMessageEnabled').checked,
    loveMessageColor: $('loveMessageColor').value,
    specialEvents: baseConfig.specialEvents
  });
  try {
    const res = await fetch(apiBase() + '/api/config', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(payload)
    });
    setStatus(res.ok ? 'Salvato su LittleFS dell\\'orologio!' : 'Errore salvataggio HTTP ' + res.status);
  } catch {
    setStatus('Errore connessione verso ' + apiBase());
  }
}

async function syncTime() {
  const epoch = Math.floor(Date.now() / 1000);
  try {
    const res = await fetch(apiBase() + '/api/time', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ epoch })
    });
    setStatus(res.ok ? 'Ora sincronizzata dal browser (' + new Date().toLocaleTimeString('it-IT') + ')' : 'Errore sincronizzazione');
  } catch {
    setStatus('Impossibile contattare ' + apiBase());
  }
}
</script>
</body>
</html>
`;
}

export function generateHomeAssistantYaml(config: WordClockConfig): string {
  const endpointBase = (
    config.useStaticIp && config.staticIp
      ? `http://${config.staticIp}`
      : config.esp32Endpoint || `http://${config.mdnsHostname || 'wordclock'}.local`
  ).replace(/\/+$/, '');

  const staticHint = !config.useStaticIp
    ? ` # Consigliato: usa IP statico (es. http://${config.staticIp || '192.168.1.180'}) se .local non risolve in Docker/HA`
    : '';

  return `# =====================================================================
# Home Assistant — Integrazione Locale LAN (senza Cloud/Internet)
# Incolla questa sezione in /config/configuration.yaml e riavvia HA.
# Richiede lo sketch .ino con merge parziale su POST /api/config.
# =====================================================================

rest:
  - resource: "${endpointBase}/api/config"${staticHint}
    scan_interval: 15
    timeout: 5
    sensor:
      - name: "Word Clock Stato"
        unique_id: wordclock_status
        value_template: "{{ value_json.primaryColor | default('#F59E0B') }}"
        json_attributes:
          - brightness
          - nightModeEnabled
          - nightBrightness
          - nightColor
          - colorMode
          - scrollMessageText
          - loveMessageEnabled
          - loveMessageColor
    binary_sensor:
      - name: "Word Clock Modalita Notte"
        unique_id: wordclock_night_mode_state
        value_template: "{{ value_json.nightModeEnabled | default(false) }}"
      - name: "Word Clock Sara Ti Amo"
        unique_id: wordclock_love_message_state
        value_template: "{{ value_json.loveMessageEnabled | default(false) }}"

rest_command:
  wordclock_set_night_mode:
    url: "${endpointBase}/api/config"
    method: POST
    content_type: "application/json"
    payload: '{"nightModeEnabled": {{ enabled | tojson }}}'

  wordclock_set_love_message:
    url: "${endpointBase}/api/config"
    method: POST
    content_type: "application/json"
    payload: '{"loveMessageEnabled": {{ enabled | tojson }}{% if color is defined %}, "loveMessageColor": {{ color | tojson }}{% endif %}}'

  wordclock_set_color:
    url: "${endpointBase}/api/config"
    method: POST
    content_type: "application/json"
    payload: '{"primaryColor": {{ color | tojson }}{% if brightness is defined %}, "brightness": {{ brightness | int }}{% endif %}}'

  wordclock_set_brightness:
    url: "${endpointBase}/api/config"
    method: POST
    content_type: "application/json"
    payload: '{"brightness": {{ brightness | int }}}'

  wordclock_set_scroll_text:
    url: "${endpointBase}/api/config"
    method: POST
    content_type: "application/json"
    payload: '{"scrollMessageText": {{ text | tojson }}}'

  wordclock_sync_time:
    url: "${endpointBase}/api/time"
    method: POST
    content_type: "application/json"
    payload: '{"epoch": {{ now().timestamp() | int }}}'

# Sintassi moderna per gli switch (Home Assistant 2024/2025+)
template:
  - switch:
      - name: "Word Clock Modalità Notte"
        unique_id: wordclock_night_mode
        state: "{{ is_state('binary_sensor.word_clock_modalita_notte', 'on') }}"
        turn_on:
          - action: rest_command.wordclock_set_night_mode
            data:
              enabled: true
          - delay:
              milliseconds: 500
          - action: homeassistant.update_entity
            target:
              entity_id:
                - sensor.word_clock_stato
                - binary_sensor.word_clock_modalita_notte
        turn_off:
          - action: rest_command.wordclock_set_night_mode
            data:
              enabled: false
          - delay:
              milliseconds: 500
          - action: homeassistant.update_entity
            target:
              entity_id:
                - sensor.word_clock_stato
                - binary_sensor.word_clock_modalita_notte

      - name: "Word Clock Sara Ti Amo"
        unique_id: wordclock_sara_ti_amo
        state: "{{ is_state('binary_sensor.word_clock_sara_ti_amo', 'on') }}"
        turn_on:
          - action: rest_command.wordclock_set_love_message
            data:
              enabled: true
          - delay:
              milliseconds: 500
          - action: homeassistant.update_entity
            target:
              entity_id:
                - sensor.word_clock_stato
                - binary_sensor.word_clock_sara_ti_amo
        turn_off:
          - action: rest_command.wordclock_set_love_message
            data:
              enabled: false
          - delay:
              milliseconds: 500
          - action: homeassistant.update_entity
            target:
              entity_id:
                - sensor.word_clock_stato
                - binary_sensor.word_clock_sara_ti_amo

# =====================================================================
# Esempi di Automazione (in /config/automations.yaml o UI Automazioni)
# =====================================================================
# - alias: "Word Clock: Notte ON alle ${config.nightStart || '23:00'}"
#   trigger:
#     - platform: time
#       at: "${config.nightStart || '23:00'}:00"
#   action:
#     - action: rest_command.wordclock_set_night_mode
#       data:
#         enabled: true
#
# - alias: "Word Clock: Illumina SARA TI AMO quando rientri"
#   trigger:
#     - platform: state
#       entity_id: person.tuo_nome
#       to: "home"
#   action:
#     - action: rest_command.wordclock_set_love_message
#       data:
#         enabled: true
#         color: "${config.loveMessageColor || '#EC4899'}"
#
# - alias: "Word Clock: Mantieni ora esatta in LAN (senza Internet)"
#   trigger:
#     - platform: time_pattern
#       hours: "/1"
#     - platform: homeassistant
#       event: start
#   action:
#     - action: rest_command.wordclock_sync_time
`;
}

