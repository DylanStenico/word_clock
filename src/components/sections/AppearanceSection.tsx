import React from 'react';
import type {
  BezelMaterial,
  CornerDotMode,
  DynamicColorMode,
  TransitionEffect,
  WordClockConfig,
} from '../../types/clock';

interface AppearanceSectionProps {
  config: WordClockConfig;
  onChange: <K extends keyof WordClockConfig>(key: K, value: WordClockConfig[K]) => void;
}

const COLOR_PRESETS = [
  { name: 'Ambra Caldo (2700K)', primary: '#F59E0B', secondary: '#FDE68A' },
  { name: 'Bianco Puro', primary: '#F8FAFC', secondary: '#CBD5E1' },
  { name: 'Ghiaccio Alpino', primary: '#38BDF8', secondary: '#E0F2FE' },
  { name: 'Rame Tramonto', primary: '#EA580C', secondary: '#FBBF24' },
  { name: 'Smeraldo Boschi', primary: '#10B981', secondary: '#6EE7B7' },
  { name: 'Ametista Notte', primary: '#A855F7', secondary: '#F472B6' },
];

export const AppearanceSection: React.FC<AppearanceSectionProps> = ({
  config,
  onChange,
}) => {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h2 className="text-xl font-semibold text-stone-900">
          Aspetto, Colori e Transizioni LED
        </h2>
        <p className="mt-1 text-sm text-stone-600">
          Configura la resa luminosa della matrice, gli effetti di cambio minuto e il materiale della cornice fisica.
        </p>
      </div>

      {/* Preset & Color Picker */}
      <div className="bg-white border border-stone-200 rounded-xl p-6 flex flex-col gap-6">
        <div>
          <h3 className="text-sm font-semibold text-stone-900">
            Palette e Temperatura Colore
          </h3>
          <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {COLOR_PRESETS.map((preset) => {
              const isSelected =
                config.primaryColor.toUpperCase() === preset.primary.toUpperCase();
              return (
                <button
                  key={preset.name}
                  type="button"
                  onClick={() => {
                    onChange('primaryColor', preset.primary);
                    onChange('secondaryColor', preset.secondary);
                  }}
                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg border text-left transition-colors ${
                    isSelected
                      ? 'border-amber-600 bg-amber-50/70 text-stone-900'
                      : 'border-stone-200 hover:bg-stone-50 text-stone-700'
                  }`}
                >
                  <span
                    className="w-4 h-4 rounded-full border border-black/15 shrink-0"
                    style={{
                      background: `linear-gradient(135deg, ${preset.primary}, ${preset.secondary})`,
                    }}
                  />
                  <span className="text-xs font-medium truncate">{preset.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="h-px bg-stone-200" />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="primary-color"
              className="text-xs font-medium text-stone-700"
            >
              Colore Principale
            </label>
            <div className="flex items-center gap-2 border border-stone-200 rounded-lg px-2.5 py-1.5">
              <input
                id="primary-color"
                type="color"
                value={config.primaryColor}
                onChange={(e) => onChange('primaryColor', e.target.value)}
                className="w-7 h-7 rounded cursor-pointer border-0 bg-transparent p-0"
              />
              <span className="font-mono text-xs text-stone-800 uppercase">
                {config.primaryColor}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="secondary-color"
              className="text-xs font-medium text-stone-700"
            >
              Colore Secondario (Gradiente)
            </label>
            <div className="flex items-center gap-2 border border-stone-200 rounded-lg px-2.5 py-1.5">
              <input
                id="secondary-color"
                type="color"
                value={config.secondaryColor}
                onChange={(e) => onChange('secondaryColor', e.target.value)}
                className="w-7 h-7 rounded cursor-pointer border-0 bg-transparent p-0"
              />
              <span className="font-mono text-xs text-stone-800 uppercase">
                {config.secondaryColor}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="color-mode"
              className="text-xs font-medium text-stone-700"
            >
              Modalità Cromatica
            </label>
            <select
              id="color-mode"
              value={config.colorMode}
              onChange={(e) =>
                onChange('colorMode', e.target.value as DynamicColorMode)
              }
              className="h-10 px-3 text-sm bg-white border border-stone-200 rounded-lg text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              <option value="solid">Colore Fisso</option>
              <option value="gradient-h">Gradiente Orizzontale</option>
              <option value="gradient-diag">Gradiente Diagonale</option>
              <option value="hourly-shift">Cambio Colore Ogni Ora</option>
              <option value="rainbow-slow">Arcobaleno Lento</option>
              <option value="breathe">Effetto Respiro</option>
            </select>
          </div>
        </div>
      </div>

      {/* Brightness & Backlight */}
      <div className="bg-white border border-stone-200 rounded-xl p-6 flex flex-col gap-5">
        <h3 className="text-sm font-semibold text-stone-900">
          Luminosità e Retroilluminazione Matrice
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="brightness-slider" className="font-medium text-stone-700">
                Luminosità Principale
              </label>
              <span className="font-mono tabular-nums text-stone-900 font-semibold">
                {config.brightness}%
              </span>
            </div>
            <input
              id="brightness-slider"
              type="range"
              min={5}
              max={100}
              value={config.brightness}
              onChange={(e) => onChange('brightness', Number(e.target.value))}
            />
            <span className="text-xs text-stone-500">
              Livello di picco diurno inviato al PWM FastLED / NeoPixel.
            </span>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="backlight-slider" className="font-medium text-stone-700">
                Retroilluminazione Lettere Spente
              </label>
              <span className="font-mono tabular-nums text-stone-900 font-semibold">
                {config.backlightBrightness}%
              </span>
            </div>
            <input
              id="backlight-slider"
              type="range"
              min={0}
              max={15}
              value={config.backlightBrightness}
              onChange={(e) => onChange('backlightBrightness', Number(e.target.value))}
            />
            <span className="text-xs text-stone-500">
              Bagliore minimo sulle lettere inattive per leggere la griglia al buio.
            </span>
          </div>
        </div>
      </div>

      {/* Transitions, Corner Dots & Bezel */}
      <div className="bg-white border border-stone-200 rounded-xl p-6 flex flex-col gap-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="transition-effect"
              className="text-xs font-medium text-stone-700"
            >
              Animazione Cambio Parola
            </label>
            <select
              id="transition-effect"
              value={config.transitionEffect}
              onChange={(e) =>
                onChange('transitionEffect', e.target.value as TransitionEffect)
              }
              className="h-10 px-3 text-sm bg-white border border-stone-200 rounded-lg text-stone-900"
            >
              <option value="instant">Istantanea (0 ms)</option>
              <option value="fade">Dissolvenza Morbida (Crossfade)</option>
              <option value="cascade">Cascata Lettera per Lettera</option>
              <option value="matrix-rain">Pioggia per Colonne</option>
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="transition-ms" className="font-medium text-stone-700">
                Durata Transizione
              </label>
              <span className="font-mono tabular-nums text-stone-900">
                {config.transitionDurationMs} ms
              </span>
            </div>
            <input
              id="transition-ms"
              type="range"
              min={100}
              max={1500}
              step={50}
              disabled={config.transitionEffect === 'instant'}
              value={config.transitionDurationMs}
              onChange={(e) =>
                onChange('transitionDurationMs', Number(e.target.value))
              }
            />
          </div>
        </div>

        <div className="h-px bg-stone-200" />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="corner-dots-mode"
              className="text-xs font-medium text-stone-700"
            >
              4 LED Minuti negli Angoli
            </label>
            <select
              id="corner-dots-mode"
              value={config.cornerDotsMode}
              onChange={(e) =>
                onChange('cornerDotsMode', e.target.value as CornerDotMode)
              }
              className="h-10 px-3 text-sm bg-white border border-stone-200 rounded-lg text-stone-900"
            >
              <option value="active">Stesso Colore Parole</option>
              <option value="accent">Colore Dedicato</option>
              <option value="off">Disattivati</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="corner-dots-color"
              className="text-xs font-medium text-stone-700"
            >
              Colore Punti d&apos;Angolo
            </label>
            <div className="flex items-center gap-2 border border-stone-200 rounded-lg px-2.5 py-1.5">
              <input
                id="corner-dots-color"
                type="color"
                disabled={config.cornerDotsMode !== 'accent'}
                value={config.cornerDotsColor}
                onChange={(e) => onChange('cornerDotsColor', e.target.value)}
                className="w-7 h-7 rounded cursor-pointer border-0 bg-transparent p-0 disabled:opacity-40"
              />
              <span className="font-mono text-xs text-stone-800 uppercase">
                {config.cornerDotsColor}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="bezel-material"
              className="text-xs font-medium text-stone-700"
            >
              Finitura Cornice Simulatore
            </label>
            <select
              id="bezel-material"
              value={config.bezelMaterial}
              onChange={(e) =>
                onChange('bezelMaterial', e.target.value as BezelMaterial)
              }
              className="h-10 px-3 text-sm bg-white border border-stone-200 rounded-lg text-stone-900"
            >
              <option value="anodized-black">Alluminio Anodizzato Nero</option>
              <option value="brushed-steel">Acciaio Spazzolato</option>
              <option value="matte-white">Bianco Opaco</option>
              <option value="walnut">Noce Scuro</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};
