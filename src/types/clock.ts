export type ClockLanguage = 'it' | 'en';

export type DynamicColorMode =
  | 'solid'
  | 'gradient-h'
  | 'gradient-diag'
  | 'hourly-shift'
  | 'rainbow-slow'
  | 'breathe';

export type TransitionEffect =
  | 'instant'
  | 'fade'
  | 'matrix-rain'
  | 'cascade';

export type PrefixMode = 'always' | 'hourly-only' | 'never';

export type CornerDotMode = 'active' | 'off' | 'accent';

export type BezelMaterial = 'anodized-black' | 'brushed-steel' | 'matte-white' | 'walnut';

export type WiringTopology = 'serpentine-h' | 'serpentine-v' | 'parallel-h';

export type StartCorner = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';

export type LedChipset = 'WS2812B' | 'SK6812_RGBW' | 'APA102';

export type BoardTarget = 'esp8266-lolin-v3' | 'esp32-devkit';

export type LightCurve = 'linear' | 'logarithmic';

export interface SpecialEvent {
  id: string;
  label: string;
  month: number; // 1-12
  day: number; // 1-31
  message: string;
  color: string;
  enabled: boolean;
}

export interface WordClockConfig {
  // 1. Aspetto e LED
  primaryColor: string;
  secondaryColor: string;
  colorMode: DynamicColorMode;
  brightness: number; // 5 - 100
  backlightBrightness: number; // 0 - 15
  transitionEffect: TransitionEffect;
  transitionDurationMs: number; // 100 - 1500
  cornerDotsMode: CornerDotMode;
  cornerDotsColor: string;
  bezelMaterial: BezelMaterial;

  // 2. Luminosità automatica e Modalità Notte
  ldrEnabled: boolean;
  ldrMinLux: number;
  ldrMaxLux: number;
  ldrMinBrightness: number; // 5 - 50
  ldrCurve: LightCurve;
  nightModeEnabled: boolean;
  nightStart: string; // "23:00"
  nightEnd: string; // "07:00"
  nightBrightness: number; // 0 - 30
  nightColorOverride: boolean;
  nightColor: string;

  // 3. Ora, Fuso Orario e Grammatica
  language: ClockLanguage;
  ntpServer: string;
  ntpBackupServer: string;
  ntpSyncIntervalMin: number;
  localNtpFallbackGateway: boolean;
  rtcDs3231Enabled: boolean;
  timezone: string;
  autoDst: boolean;
  prefixMode: PrefixMode;
  showInPunto: boolean;
  roundToNearestFive: boolean;

  // 4. Eventi, Automazioni e Messaggi
  hourlyChimeVisual: boolean;
  hourlyChimeStyle: 'pulse' | 'wave' | 'sparkle';
  scrollMessageText: string;
  scrollSpeedMs: number;
  timerMinutes: number;
  loveMessageEnabled: boolean;
  loveMessageColor: string;
  specialEvents: SpecialEvent[];

  // 5. Rete Wi-Fi e Hardware
  boardTarget: BoardTarget;
  wifiSsid: string;
  wifiPassword: string;
  wifiFallbackAp: boolean;
  mdnsHostname: string;
  useStaticIp: boolean;
  staticIp: string;
  gatewayIp: string;
  ledChipset: LedChipset;
  dataPin: number;
  ledsPerCell: 1 | 2;
  wiringTopology: WiringTopology;
  startCorner: StartCorner;
  maxCurrentMa: number;
  otaEnabled: boolean;
  otaPassword: string;
  httpOtaPath: string;
  esp32Endpoint: string;
}

export type ActiveSection =
  | 'appearance'
  | 'night'
  | 'time'
  | 'events'
  | 'hardware'
  | 'export';

export interface MatrixEvaluation {
  rows: string[];
  cellRows: string[][];
  activeCells: Set<number>; // 0..109
  loveCells: Set<number>; // 0..109 extra letters ("SARA TI AMO ♥")
  isLoveActive: boolean;
  loveColor: string;
  cornerDotsCount: number; // 0..4
  spokenPhrase: string;
  effectiveBrightness: number;
  effectiveColor: string;
  isNightActive: boolean;
  estimatedCurrentMa: number;
  currentLimitExceeded: boolean;
}
