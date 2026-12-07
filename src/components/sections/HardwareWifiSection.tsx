import React from 'react';
import { Cpu } from 'lucide-react';
import type {
  BoardTarget,
  LedChipset,
  StartCorner,
  WiringTopology,
  WordClockConfig,
} from '../../types/clock';
import { LOLIN_V3_PINS } from '../../utils/wordClockEngine';

interface HardwareWifiSectionProps {
  config: WordClockConfig;
  onChange: <K extends keyof WordClockConfig>(key: K, value: WordClockConfig[K]) => void;
  showWiringOverlay: boolean;
  onToggleWiringOverlay: (show: boolean) => void;
}

export const HardwareWifiSection: React.FC<HardwareWifiSectionProps> = ({
  config,
  onChange,
  showWiringOverlay,
  onToggleWiringOverlay,
}) => {
  const isLolin = config.boardTarget === 'esp8266-lolin-v3';

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h2 className="text-xl font-semibold text-stone-900">
          Hardware LED, Scheda ESP8266 / ESP32 e Rete LAN
        </h2>
        <p className="mt-1 text-sm text-stone-600">
          Seleziona la tua scheda, mappa i pin reali della LoLin NodeMCU v3, il cablaggio dei LED e le opzioni di aggiornamento OTA in rete locale.
        </p>
      </div>

      {/* Board & Pinout */}
      <div className="bg-white border border-stone-200 rounded-xl p-6 flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-stone-900">
              Scheda, Driver LED e Topologia Matrice
            </h3>
            <p className="text-xs text-stone-500 mt-0.5">
              11 colonne × 10 righe (110 celle) + 4 LED minuti negli angoli.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onToggleWiringOverlay(!showWiringOverlay)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
              showWiringOverlay
                ? 'bg-amber-50 border-amber-300 text-amber-900'
                : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-50'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
            {showWiringOverlay ? 'Nascondi Mappa Indici' : 'Visualizza Indici su Matrice'}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="board-target" className="text-xs font-medium text-stone-700">
              Modello Scheda Wi-Fi
            </label>
            <select
              id="board-target"
              value={config.boardTarget}
              onChange={(e) => {
                const next = e.target.value as BoardTarget;
                onChange('boardTarget', next);
                if (next === 'esp8266-lolin-v3') {
                  onChange('dataPin', 14);
                } else {
                  onChange('dataPin', 5);
                }
              }}
              className="h-10 px-3 text-sm bg-white border border-stone-200 rounded-lg font-medium"
            >
              <option value="esp8266-lolin-v3">ESP8266 LoLin NodeMCU v3</option>
              <option value="esp32-devkit">ESP32 DevKit / NodeMCU-32S</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="data-pin" className="text-xs font-medium text-stone-700">
              {isLolin ? 'Pin Dati LED (LoLin v3 D* / GPIO)' : 'Pin Dati ESP32 (GPIO)'}
            </label>
            {isLolin ? (
              <select
                id="data-pin"
                value={config.dataPin}
                onChange={(e) => onChange('dataPin', Number(e.target.value))}
                className="h-10 px-3 text-sm font-mono bg-white border border-stone-200 rounded-lg"
              >
                {LOLIN_V3_PINS.map((p) => (
                  <option key={p.gpio} value={p.gpio}>
                    {p.label}
                  </option>
                ))}
              </select>
            ) : (
              <input
                id="data-pin"
                type="number"
                min={0}
                max={39}
                value={config.dataPin}
                onChange={(e) => onChange('dataPin', Number(e.target.value))}
                className="h-10 px-3 text-sm font-mono tabular-nums bg-white border border-stone-200 rounded-lg"
              />
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="led-chipset" className="text-xs font-medium text-stone-700">
              Tipo Striscia LED
            </label>
            <select
              id="led-chipset"
              value={config.ledChipset}
              onChange={(e) => onChange('ledChipset', e.target.value as LedChipset)}
              className="h-10 px-3 text-sm bg-white border border-stone-200 rounded-lg"
            >
              <option value="WS2812B">WS2812B (RGB 5V)</option>
              <option value="SK6812_RGBW">SK6812 (RGBW Bianco Dedicato)</option>
              <option value="APA102">APA102 / DotStar (SPI)</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="leds-per-cell" className="text-xs font-medium text-stone-700">
              LED per Singola Lettera
            </label>
            <select
              id="leds-per-cell"
              value={config.ledsPerCell}
              onChange={(e) =>
                onChange('ledsPerCell', Number(e.target.value) as 1 | 2)
              }
              className="h-10 px-3 text-sm bg-white border border-stone-200 rounded-lg"
            >
              <option value={1}>1 LED / lettera (114 LED tot)</option>
              <option value={2}>2 LED / lettera (224 LED tot)</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="wiring-topology" className="text-xs font-medium text-stone-700">
              Ordine Cablaggio Strisce
            </label>
            <select
              id="wiring-topology"
              value={config.wiringTopology}
              onChange={(e) =>
                onChange('wiringTopology', e.target.value as WiringTopology)
              }
              className="h-10 px-3 text-sm bg-white border border-stone-200 rounded-lg"
            >
              <option value="serpentine-h">Serpentina Orizzontale (Zig-Zag)</option>
              <option value="serpentine-v">Serpentina Verticale</option>
              <option value="parallel-h">Righe Parallele (Stesso Verso)</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="start-corner" className="text-xs font-medium text-stone-700">
              Angolo Primo LED (#0)
            </label>
            <select
              id="start-corner"
              value={config.startCorner}
              onChange={(e) =>
                onChange('startCorner', e.target.value as StartCorner)
              }
              className="h-10 px-3 text-sm bg-white border border-stone-200 rounded-lg"
            >
              <option value="top-left">Alto a Sinistra</option>
              <option value="top-right">Alto a Destra</option>
              <option value="bottom-left">Basso a Sinistra</option>
              <option value="bottom-right">Basso a Destra</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="max-current" className="text-xs font-medium text-stone-700">
              Limite Corrente Alimentatore (mA)
            </label>
            <input
              id="max-current"
              type="number"
              min={400}
              max={10000}
              step={100}
              value={config.maxCurrentMa}
              onChange={(e) => onChange('maxCurrentMa', Number(e.target.value))}
              className="h-10 px-3 text-sm font-mono tabular-nums bg-white border border-stone-200 rounded-lg"
            />
          </div>
        </div>
      </div>

      {/* Wi-Fi & LAN OTA */}
      <div className="bg-white border border-stone-200 rounded-xl p-6 flex flex-col gap-6">
        <h3 className="text-sm font-semibold text-stone-900">
          Rete LAN Domestica e Aggiornamenti OTA senza Cavi
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="wifi-ssid" className="text-xs font-medium text-stone-700">
              Nome Rete Wi-Fi (SSID 2.4 GHz)
            </label>
            <input
              id="wifi-ssid"
              type="text"
              value={config.wifiSsid}
              onChange={(e) => onChange('wifiSsid', e.target.value)}
              className="h-10 px-3 text-sm font-mono bg-white border border-stone-200 rounded-lg"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="wifi-pass" className="text-xs font-medium text-stone-700">
              Password Wi-Fi
            </label>
            <input
              id="wifi-pass"
              type="password"
              value={config.wifiPassword}
              onChange={(e) => onChange('wifiPassword', e.target.value)}
              placeholder="Opzionale nell'export"
              className="h-10 px-3 text-sm font-mono bg-white border border-stone-200 rounded-lg"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="mdns-host" className="text-xs font-medium text-stone-700">
              Hostname LAN (.local)
            </label>
            <input
              id="mdns-host"
              type="text"
              value={config.mdnsHostname}
              onChange={(e) => onChange('mdnsHostname', e.target.value)}
              className="h-10 px-3 text-sm font-mono bg-white border border-stone-200 rounded-lg"
            />
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <label className="inline-flex items-center gap-2.5 cursor-pointer text-sm text-stone-800">
            <input
              type="checkbox"
              checked={config.wifiFallbackAp}
              onChange={(e) => onChange('wifiFallbackAp', e.target.checked)}
              className="w-4 h-4 accent-amber-600 rounded"
            />
            Attiva Access Point di emergenza (&ldquo;WordClock-Setup&rdquo;) se il Wi-Fi di casa non è raggiungibile
          </label>

          <label className="inline-flex items-center gap-2.5 cursor-pointer text-sm text-stone-800">
            <input
              type="checkbox"
              checked={config.otaEnabled}
              onChange={(e) => onChange('otaEnabled', e.target.checked)}
              className="w-4 h-4 accent-amber-600 rounded"
            />
            Abilita aggiornamento firmware via LAN (ArduinoOTA + pagina web {config.httpOtaPath})
          </label>

          {config.otaEnabled && (
            <div className="pl-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="ota-pass" className="text-xs font-medium text-stone-700">
                  Password OTA (per caricamento da Arduino IDE)
                </label>
                <input
                  id="ota-pass"
                  type="text"
                  value={config.otaPassword}
                  onChange={(e) => onChange('otaPassword', e.target.value)}
                  placeholder="wordclock"
                  className="h-9 px-3 text-sm font-mono bg-white border border-stone-200 rounded-lg"
                />
              </div>
            </div>
          )}

          <label className="inline-flex items-center gap-2.5 cursor-pointer text-sm text-stone-800">
            <input
              type="checkbox"
              checked={config.useStaticIp}
              onChange={(e) => onChange('useStaticIp', e.target.checked)}
              className="w-4 h-4 accent-amber-600 rounded"
            />
            Usa indirizzo IP Statico in LAN (consigliato senza Internet/DNS)
          </label>
        </div>

        {config.useStaticIp && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 border-t border-stone-200">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="static-ip" className="text-xs font-medium text-stone-700">
                IP Statico Scheda
              </label>
              <input
                id="static-ip"
                type="text"
                value={config.staticIp}
                onChange={(e) => onChange('staticIp', e.target.value)}
                className="h-10 px-3 text-sm font-mono tabular-nums bg-white border border-stone-200 rounded-lg"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="gateway-ip" className="text-xs font-medium text-stone-700">
                Gateway Router LAN
              </label>
              <input
                id="gateway-ip"
                type="text"
                value={config.gatewayIp}
                onChange={(e) => onChange('gatewayIp', e.target.value)}
                className="h-10 px-3 text-sm font-mono tabular-nums bg-white border border-stone-200 rounded-lg"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
