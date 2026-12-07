import React from 'react';
import type { LightCurve, WordClockConfig } from '../../types/clock';

interface NightSensorSectionProps {
  config: WordClockConfig;
  onChange: <K extends keyof WordClockConfig>(key: K, value: WordClockConfig[K]) => void;
  simulatedLux: number;
  onChangeSimulatedLux: (lux: number) => void;
}

export const NightSensorSection: React.FC<NightSensorSectionProps> = ({
  config,
  onChange,
  simulatedLux,
  onChangeSimulatedLux,
}) => {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h2 className="text-xl font-semibold text-stone-900">
          Modalità Notte e Sensore Luce Ambientale
        </h2>
        <p className="mt-1 text-sm text-stone-600">
          Adatta automaticamente la luminosità alla luce della stanza (fotoresistenza LDR o BH1750) e proteggi il sonno nelle ore notturne.
        </p>
      </div>

      {/* Night Mode Schedule */}
      <div className="bg-white border border-stone-200 rounded-xl p-6 flex flex-col gap-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h3 className="text-sm font-semibold text-stone-900">
              Fascia Oraria Notturna
            </h3>
            <p className="text-xs text-stone-500 mt-0.5">
              Riduci la luminosità o spegni completamente la matrice durante la notte.
            </p>
          </div>
          <label className="inline-flex items-center gap-2 cursor-pointer text-sm font-medium text-stone-800">
            <input
              type="checkbox"
              checked={config.nightModeEnabled}
              onChange={(e) => onChange('nightModeEnabled', e.target.checked)}
              className="w-4 h-4 accent-amber-600 rounded"
            />
            Attiva
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="night-start" className="text-xs font-medium text-stone-700">
              Inizio Notte
            </label>
            <input
              id="night-start"
              type="time"
              value={config.nightStart}
              disabled={!config.nightModeEnabled}
              onChange={(e) => onChange('nightStart', e.target.value)}
              className="h-10 px-3 text-sm font-mono bg-white border border-stone-200 rounded-lg disabled:opacity-50"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="night-end" className="text-xs font-medium text-stone-700">
              Fine Notte
            </label>
            <input
              id="night-end"
              type="time"
              value={config.nightEnd}
              disabled={!config.nightModeEnabled}
              onChange={(e) => onChange('nightEnd', e.target.value)}
              className="h-10 px-3 text-sm font-mono bg-white border border-stone-200 rounded-lg disabled:opacity-50"
            />
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="night-brightness" className="font-medium text-stone-700">
                Luminosità Notturna
              </label>
              <span className="font-mono tabular-nums text-stone-900 font-semibold">
                {config.nightBrightness === 0 ? 'Spento (0%)' : `${config.nightBrightness}%`}
              </span>
            </div>
            <input
              id="night-brightness"
              type="range"
              min={0}
              max={30}
              disabled={!config.nightModeEnabled}
              value={config.nightBrightness}
              onChange={(e) => onChange('nightBrightness', Number(e.target.value))}
            />
          </div>
        </div>

        <div className="h-px bg-stone-200" />

        <div className="flex flex-wrap items-center justify-between gap-4">
          <label className="inline-flex items-center gap-2 cursor-pointer text-sm text-stone-800">
            <input
              type="checkbox"
              checked={config.nightColorOverride}
              disabled={!config.nightModeEnabled}
              onChange={(e) => onChange('nightColorOverride', e.target.checked)}
              className="w-4 h-4 accent-amber-600 rounded"
            />
            Usa colore notturno riposante (es. rosso scuro a bassa emissione blu)
          </label>

          <div className="flex items-center gap-2 border border-stone-200 rounded-lg px-2.5 py-1.5">
            <input
              aria-label="Colore modalità notte"
              type="color"
              disabled={!config.nightModeEnabled || !config.nightColorOverride}
              value={config.nightColor}
              onChange={(e) => onChange('nightColor', e.target.value)}
              className="w-6 h-6 rounded cursor-pointer border-0 bg-transparent p-0 disabled:opacity-40"
            />
            <span className="font-mono text-xs text-stone-800 uppercase">
              {config.nightColor}
            </span>
          </div>
        </div>
      </div>

      {/* Ambient Light Sensor */}
      <div className="bg-white border border-stone-200 rounded-xl p-6 flex flex-col gap-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h3 className="text-sm font-semibold text-stone-900">
              Sensore Luce Ambientale (LDR / BH1750)
            </h3>
            <p className="text-xs text-stone-500 mt-0.5">
              Scala la luminosità proporzionalmente alla luce rilevata nella stanza.
            </p>
          </div>
          <label className="inline-flex items-center gap-2 cursor-pointer text-sm font-medium text-stone-800">
            <input
              type="checkbox"
              checked={config.ldrEnabled}
              onChange={(e) => onChange('ldrEnabled', e.target.checked)}
              className="w-4 h-4 accent-amber-600 rounded"
            />
            Abilitato
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="ldr-min-lux" className="text-xs font-medium text-stone-700">
              Soglia Buio (lx)
            </label>
            <input
              id="ldr-min-lux"
              type="number"
              min={1}
              max={500}
              disabled={!config.ldrEnabled}
              value={config.ldrMinLux}
              onChange={(e) => onChange('ldrMinLux', Number(e.target.value))}
              className="h-10 px-3 text-sm font-mono tabular-nums bg-white border border-stone-200 rounded-lg disabled:opacity-50"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="ldr-max-lux" className="text-xs font-medium text-stone-700">
              Soglia Piena Luce (lx)
            </label>
            <input
              id="ldr-max-lux"
              type="number"
              min={50}
              max={2000}
              disabled={!config.ldrEnabled}
              value={config.ldrMaxLux}
              onChange={(e) => onChange('ldrMaxLux', Number(e.target.value))}
              className="h-10 px-3 text-sm font-mono tabular-nums bg-white border border-stone-200 rounded-lg disabled:opacity-50"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="ldr-min-bri" className="text-xs font-medium text-stone-700">
              Luminosità Minima (%)
            </label>
            <input
              id="ldr-min-bri"
              type="number"
              min={1}
              max={50}
              disabled={!config.ldrEnabled}
              value={config.ldrMinBrightness}
              onChange={(e) => onChange('ldrMinBrightness', Number(e.target.value))}
              className="h-10 px-3 text-sm font-mono tabular-nums bg-white border border-stone-200 rounded-lg disabled:opacity-50"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="ldr-curve" className="text-xs font-medium text-stone-700">
              Curva Risposta
            </label>
            <select
              id="ldr-curve"
              disabled={!config.ldrEnabled}
              value={config.ldrCurve}
              onChange={(e) => onChange('ldrCurve', e.target.value as LightCurve)}
              className="h-10 px-3 text-sm bg-white border border-stone-200 rounded-lg disabled:opacity-50"
            >
              <option value="logarithmic">Logaritmica (Occhio Umano)</option>
              <option value="linear">Lineare</option>
            </select>
          </div>
        </div>

        <div className="pt-2 flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="sim-lux" className="font-medium text-stone-700">
              Simula Luce Stanza (per testare la risposta della matrice)
            </label>
            <span className="font-mono tabular-nums text-stone-900 font-semibold">
              {simulatedLux} lx
            </span>
          </div>
          <input
            id="sim-lux"
            type="range"
            min={5}
            max={800}
            step={5}
            disabled={!config.ldrEnabled}
            value={simulatedLux}
            onChange={(e) => onChangeSimulatedLux(Number(e.target.value))}
          />
        </div>
      </div>
    </div>
  );
};
