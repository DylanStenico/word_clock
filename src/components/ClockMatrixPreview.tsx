import React, { useEffect, useState } from 'react';
import { Play, Square, Clock, Cpu, Zap, Heart } from 'lucide-react';
import type { BezelMaterial, MatrixEvaluation, WordClockConfig } from '../types/clock';
import {
  GRID_COLS,
  GRID_ROWS,
  mapCellToLedIndex,
  renderScrollFrame,
} from '../utils/wordClockEngine';

interface ClockMatrixPreviewProps {
  config: WordClockConfig;
  evaluation: MatrixEvaluation;
  hour: number;
  minute: number;
  isLiveTime: boolean;
  onToggleLiveTime: (live: boolean) => void;
  onSetTestTime: (hour: number, minute: number) => void;
  showWiringOverlay: boolean;
  onToggleWiringOverlay: (show: boolean) => void;
  isScrollPlaying: boolean;
  onToggleScrollPlay: (playing: boolean) => void;
  onToggleLoveMessage: (enabled: boolean) => void;
  simulatedLux: number;
}

const BEZEL_STYLES: Record<
  BezelMaterial,
  { outer: string; inner: string; inactiveLetter: string }
> = {
  'anodized-black': {
    outer: 'bg-zinc-900 border-zinc-800 shadow-lg',
    inner: 'bg-zinc-950',
    inactiveLetter: 'text-zinc-700',
  },
  'brushed-steel': {
    outer: 'bg-zinc-300 border-zinc-400 shadow-lg',
    inner: 'bg-zinc-900',
    inactiveLetter: 'text-zinc-600',
  },
  'matte-white': {
    outer: 'bg-stone-100 border-stone-300 shadow-md',
    inner: 'bg-stone-200',
    inactiveLetter: 'text-stone-400',
  },
  walnut: {
    outer: 'bg-amber-950 border-amber-900 shadow-lg',
    inner: 'bg-stone-950',
    inactiveLetter: 'text-stone-700',
  },
};

function interpolateHex(hex1: string, hex2: string, t: number): string {
  const parse = (h: string) => {
    const clean = h.replace('#', '');
    const full =
      clean.length === 3
        ? clean
            .split('')
            .map((c) => c + c)
            .join('')
        : clean;
    const n = parseInt(full, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  };
  try {
    const [r1, g1, b1] = parse(hex1);
    const [r2, g2, b2] = parse(hex2);
    const r = Math.round(r1 + (r2 - r1) * t);
    const g = Math.round(g1 + (g2 - g1) * t);
    const b = Math.round(b1 + (b2 - b1) * t);
    return `rgb(${r}, ${g}, ${b})`;
  } catch {
    return hex1;
  }
}

export const ClockMatrixPreview: React.FC<ClockMatrixPreviewProps> = ({
  config,
  evaluation,
  hour,
  minute,
  isLiveTime,
  onToggleLiveTime,
  onSetTestTime,
  showWiringOverlay,
  onToggleWiringOverlay,
  isScrollPlaying,
  onToggleScrollPlay,
  onToggleLoveMessage,
  simulatedLux,
}) => {
  const [scrollOffset, setScrollOffset] = useState(-GRID_COLS);
  const [animTick, setAnimTick] = useState(0);

  useEffect(() => {
    if (!isScrollPlaying) {
      setScrollOffset(-GRID_COLS);
      return;
    }
    const maxCols = Math.max(12, config.scrollMessageText.length * 4 + 4);
    const id = window.setInterval(() => {
      setScrollOffset((prev) => (prev >= maxCols ? -GRID_COLS : prev + 1));
    }, Math.max(50, config.scrollSpeedMs));
    return () => window.clearInterval(id);
  }, [isScrollPlaying, config.scrollMessageText, config.scrollSpeedMs]);

  useEffect(() => {
    if (config.colorMode !== 'rainbow-slow' && config.colorMode !== 'breathe') return;
    const id = window.setInterval(() => {
      setAnimTick((t) => (t + 1) % 360);
    }, 120);
    return () => window.clearInterval(id);
  }, [config.colorMode]);

  const scrollCells = isScrollPlaying
    ? renderScrollFrame(config.scrollMessageText, scrollOffset)
    : null;

  const activeCells = scrollCells ?? evaluation.activeCells;
  const bezel = BEZEL_STYLES[config.bezelMaterial];
  const isLightFace = config.bezelMaterial === 'matte-white';

  const getCellColor = (row: number, col: number): string => {
    if (evaluation.isNightActive && config.nightColorOverride) {
      return config.nightColor;
    }
    switch (config.colorMode) {
      case 'gradient-h':
        return interpolateHex(config.primaryColor, config.secondaryColor, col / (GRID_COLS - 1));
      case 'gradient-diag':
        return interpolateHex(
          config.primaryColor,
          config.secondaryColor,
          (row + col) / (GRID_ROWS + GRID_COLS - 2)
        );
      case 'hourly-shift': {
        const hue = (hour * 30) % 360;
        return `hsl(${hue}, 82%, 60%)`;
      }
      case 'rainbow-slow': {
        const hue = (animTick * 4 + col * 18 + row * 12) % 360;
        return `hsl(${hue}, 85%, 60%)`;
      }
      case 'breathe':
      case 'solid':
      default:
        return evaluation.effectiveColor;
    }
  };

  const breatheFactor =
    config.colorMode === 'breathe'
      ? 0.55 + 0.45 * Math.sin((animTick * Math.PI) / 45)
      : 1;

  const brightnessRatio = Math.max(0.08, (evaluation.effectiveBrightness / 100) * breatheFactor);
  const backlightOpacity = Math.max(0, config.backlightBrightness / 100) * 1.6;

  const cornerDotPositions = [
    { id: 1, posClass: 'top-3.5 left-3.5', label: 'Minuto +1' },
    { id: 2, posClass: 'top-3.5 right-3.5', label: 'Minuto +2' },
    { id: 3, posClass: 'bottom-3.5 right-3.5', label: 'Minuto +3' },
    { id: 4, posClass: 'bottom-3.5 left-3.5', label: 'Minuto +4' },
  ];

  const cornerColor =
    config.cornerDotsMode === 'accent'
      ? config.cornerDotsColor
      : evaluation.effectiveColor;

  const totalMinutes = hour * 60 + minute;
  const formattedTime = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;

  return (
    <section
      aria-label="Anteprima Hardware Word Clock"
      className="flex flex-col gap-5"
    >
      {/* Hardware Frame */}
      <div
        data-testid="word-clock-frame"
        className={`relative rounded-xl p-5 sm:p-7 border transition-colors duration-200 ${bezel.outer}`}
      >
        <div
          className={`relative rounded-lg px-5 py-7 sm:px-8 sm:py-9 border ${
            isLightFace ? 'border-stone-300' : 'border-zinc-800/80'
          } ${bezel.inner}`}
        >
          {/* 4 Corner Minute Dots */}
          {cornerDotPositions.map((dot) => {
            const isLit =
              !isScrollPlaying &&
              config.cornerDotsMode !== 'off' &&
              evaluation.cornerDotsCount >= dot.id;
            return (
              <span
                key={dot.id}
                title={dot.label}
                aria-label={`${dot.label}: ${isLit ? 'acceso' : 'spento'}`}
                className={`absolute ${dot.posClass} w-2 h-2 rounded-full transition-all`}
                style={{
                  transitionDuration: `${config.transitionDurationMs}ms`,
                  backgroundColor: isLit
                    ? cornerColor
                    : isLightFace
                    ? '#d6d3d1'
                    : '#27272a',
                  opacity: isLit ? Math.max(0.25, brightnessRatio) : 0.45,
                  boxShadow:
                    isLit && evaluation.effectiveBrightness > 15
                      ? `0 0 8px ${cornerColor}`
                      : 'none',
                }}
              />
            );
          })}

          {/* 11x10 Letter Matrix */}
          <div
            data-testid="word-clock-matrix"
            className="grid grid-cols-11 gap-y-2.5 gap-x-1 sm:gap-y-3 sm:gap-x-2 select-none"
          >
            {evaluation.cellRows.map((rowCells, rIdx) =>
              rowCells.map((char, cIdx) => {
                const cellIndex = rIdx * GRID_COLS + cIdx;
                const isLoveCell = !isScrollPlaying && evaluation.loveCells.has(cellIndex);
                const isTimeActive = activeCells.has(cellIndex);
                const isActive = isTimeActive || isLoveCell;
                const cellColor = isLoveCell
                  ? evaluation.loveColor
                  : getCellColor(rIdx, cIdx);
                const ledHardwareIdx = mapCellToLedIndex(
                  rIdx,
                  cIdx,
                  config.wiringTopology,
                  config.startCorner
                );

                return (
                  <div
                    key={cellIndex}
                    data-active={isActive ? 'true' : 'false'}
                    data-love={isLoveCell ? 'true' : 'false'}
                    className="relative flex flex-col items-center justify-center aspect-square"
                  >
                    <span
                      className={`font-mono ${
                        char.length > 1 ? 'text-xs sm:text-sm' : 'text-sm sm:text-base'
                      } font-semibold leading-none tracking-tight transition-all ${
                        isActive ? '' : bezel.inactiveLetter
                      }`}
                      style={{
                        transitionDuration:
                          config.transitionEffect === 'instant'
                            ? '0ms'
                            : `${config.transitionDurationMs}ms`,
                        transitionDelay:
                          config.transitionEffect === 'cascade'
                            ? `${(rIdx * 11 + cIdx) * 8}ms`
                            : config.transitionEffect === 'matrix-rain'
                            ? `${cIdx * 28}ms`
                            : '0ms',
                        color: isActive ? cellColor : undefined,
                        opacity: isActive
                          ? brightnessRatio
                          : !evaluation.isLoveActive && backlightOpacity > 0
                          ? Math.min(0.45, 0.12 + backlightOpacity)
                          : undefined,
                        textShadow:
                          isActive && evaluation.effectiveBrightness > 20
                            ? `0 0 ${Math.round(
                                (evaluation.effectiveBrightness / 100) * 14
                              )}px ${cellColor}`
                            : 'none',
                      }}
                    >
                      {char}
                    </span>

                    {showWiringOverlay && (
                      <span
                        className={`mt-0.5 font-mono text-[9px] leading-none tabular-nums ${
                          isLightFace ? 'text-stone-600' : 'text-zinc-400'
                        }`}
                      >
                        {ledHardwareIdx}
                      </span>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Spoken Phrase & Hardware Readout Bar */}
        <div
          className={`mt-4 flex flex-wrap items-center justify-between gap-2 text-xs ${
            isLightFace ? 'text-stone-700' : 'text-zinc-300'
          }`}
        >
          <span
            data-testid="spoken-phrase"
            className="font-mono font-medium tracking-wide"
          >
            {isScrollPlaying
              ? `TESTO: ${config.scrollMessageText.toUpperCase()}`
              : evaluation.spokenPhrase || 'MATRICE IN STANDBY'}
          </span>
          <span className="font-mono tabular-nums opacity-80">
            {formattedTime}
            {evaluation.cornerDotsCount > 0 && !config.roundToNearestFive
              ? ` (+${evaluation.cornerDotsCount}m)`
              : ''}
            {' · '}
            {evaluation.effectiveBrightness}% lum
            {evaluation.isNightActive ? ' · Notte' : ''}
          </span>
        </div>
      </div>

      {/* Interactive Time Scrubber & Diagnostic Toggles */}
      <div className="bg-white border border-stone-200 rounded-xl p-4 flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-stone-500" aria-hidden="true" />
            <span className="text-sm font-semibold text-stone-900">
              Simulazione Orario
            </span>
            <span className="text-xs text-stone-500 font-mono tabular-nums">
              · {formattedTime}
            </span>
          </div>

          <div className="flex items-center gap-1 p-1 bg-stone-100 rounded-lg">
            <button
              type="button"
              onClick={() => onToggleLiveTime(true)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                isLiveTime
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Ora Reale
            </button>
            <button
              type="button"
              onClick={() => onToggleLiveTime(false)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                !isLiveTime
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Test Manuale
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs text-stone-600">
            <label htmlFor="time-scrubber">Scorri le 24 ore</label>
            <span className="font-mono tabular-nums text-stone-900">
              {formattedTime}
            </span>
          </div>
          <input
            id="time-scrubber"
            type="range"
            min={0}
            max={1439}
            step={1}
            value={totalMinutes}
            onChange={(e) => {
              const val = Number(e.target.value);
              onToggleLiveTime(false);
              onSetTestTime(Math.floor(val / 60), val % 60);
            }}
            className="w-full cursor-pointer"
          />
          <div className="flex flex-wrap gap-1.5 pt-1">
            {[
              { label: '01:00', h: 1, m: 0 },
              { label: '09:15', h: 9, m: 15 },
              { label: '12:30', h: 12, m: 30 },
              { label: '18:45', h: 18, m: 45 },
              { label: '23:58', h: 23, m: 58 },
            ].map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  onToggleLiveTime(false);
                  onSetTestTime(preset.h, preset.m);
                }}
                className="px-2.5 py-1 text-xs font-mono tabular-nums border border-stone-200 rounded-md text-stone-700 hover:bg-stone-100 transition-colors whitespace-nowrap shrink-0"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className="h-px bg-stone-200" />

        {/* Utility Hardware Checks */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleWiringOverlay(!showWiringOverlay)}
              aria-pressed={showWiringOverlay}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                showWiringOverlay
                  ? 'bg-amber-50 border-amber-300 text-amber-900'
                  : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-50'
              }`}
            >
              <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
              {showWiringOverlay ? 'Nascondi Indici LED' : 'Mostra Indici Cablaggio'}
            </button>

            <button
              type="button"
              onClick={() => onToggleScrollPlay(!isScrollPlaying)}
              aria-pressed={isScrollPlaying}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                isScrollPlaying
                  ? 'bg-amber-600 border-amber-600 text-white'
                  : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-50'
              }`}
            >
              {isScrollPlaying ? (
                <Square className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              {isScrollPlaying ? 'Ferma Testo' : 'Testa Testo Scorrevole'}
            </button>

            <button
              type="button"
              onClick={() => onToggleLoveMessage(!config.loveMessageEnabled)}
              aria-pressed={config.loveMessageEnabled}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                config.loveMessageEnabled
                  ? 'bg-pink-600 border-pink-600 text-white'
                  : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-50'
              }`}
            >
              <Heart className="w-3.5 h-3.5" aria-hidden="true" />
              {config.loveMessageEnabled ? 'Spegni SARA TI AMO' : 'Accendi SARA TI AMO'}
            </button>
          </div>

          <div className="flex items-center gap-1.5 text-xs font-mono tabular-nums">
            <Zap
              className={`w-3.5 h-3.5 ${
                evaluation.currentLimitExceeded ? 'text-red-600' : 'text-stone-500'
              }`}
              aria-hidden="true"
            />
            <span
              data-testid="power-estimate"
              className={
                evaluation.currentLimitExceeded
                  ? 'text-red-600 font-semibold'
                  : 'text-stone-700'
              }
            >
              {evaluation.estimatedCurrentMa} / {config.maxCurrentMa} mA
            </span>
            {config.ldrEnabled && !evaluation.isNightActive && (
              <span className="text-stone-400">· {simulatedLux} lx</span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
