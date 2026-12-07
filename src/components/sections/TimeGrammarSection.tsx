import React from 'react';
import type { ClockLanguage, PrefixMode, WordClockConfig } from '../../types/clock';

interface TimeGrammarSectionProps {
  config: WordClockConfig;
  onChange: <K extends keyof WordClockConfig>(key: K, value: WordClockConfig[K]) => void;
}

const TIMEZONES = [
  'Europe/Rome',
  'Europe/London',
  'Europe/Berlin',
  'Europe/Paris',
  'America/New_York',
  'UTC',
];

export const TimeGrammarSection: React.FC<TimeGrammarSectionProps> = ({
  config,
  onChange,
}) => {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h2 className="text-xl font-semibold text-stone-900">
          Ora, NTP, Fuso Orario e Grammatica
        </h2>
        <p className="mt-1 text-sm text-stone-600">
          Imposta la sincronizzazione oraria via Wi-Fi (NTP) e le regole linguistiche con cui le parole si accendono sul pannello.
        </p>
      </div>

      {/* Grammar & Language */}
      <div className="bg-white border border-stone-200 rounded-xl p-6 flex flex-col gap-6">
        <h3 className="text-sm font-semibold text-stone-900">
          Lingua e Stile Lettura Ora
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="clock-lang" className="text-xs font-medium text-stone-700">
              Layout Griglia (11×10)
            </label>
            <select
              id="clock-lang"
              value={config.language}
              onChange={(e) => onChange('language', e.target.value as ClockLanguage)}
              className="h-10 px-3 text-sm bg-white border border-stone-200 rounded-lg text-stone-900"
            >
              <option value="it">Italiano (È L&apos;UNA / SONO LE ...)</option>
              <option value="en">English (IT IS ... O&apos;CLOCK)</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="prefix-mode" className="text-xs font-medium text-stone-700">
              Prefisso &ldquo;SONO LE / È L&apos;UNA&rdquo;
            </label>
            <select
              id="prefix-mode"
              value={config.prefixMode}
              onChange={(e) => onChange('prefixMode', e.target.value as PrefixMode)}
              className="h-10 px-3 text-sm bg-white border border-stone-200 rounded-lg text-stone-900"
            >
              <option value="always">Sempre Visibile</option>
              <option value="hourly-only">Solo allo Scoccare dell&apos;Ora (:00)</option>
              <option value="never">Disattivo (Minimalista)</option>
            </select>
          </div>
        </div>

        <div className="h-px bg-stone-200" />

        <div className="flex flex-col gap-3.5">
          <label className="inline-flex items-start gap-2.5 cursor-pointer text-sm text-stone-800">
            <input
              type="checkbox"
              checked={config.showInPunto}
              onChange={(e) => onChange('showInPunto', e.target.checked)}
              className="mt-0.5 w-4 h-4 accent-amber-600 rounded"
            />
            <span>
              <span className="font-medium block">
                Mostra &ldquo;O&apos;CLOCK&rdquo; allo scoccare dell&apos;ora (solo layout English)
              </span>
              <span className="text-xs text-stone-500">
                La tua griglia Italiana personalizzata non include &ldquo;IN PUNTO&rdquo;; questo flag resta attivo per il layout English.
              </span>
            </span>
          </label>

          <label className="inline-flex items-start gap-2.5 cursor-pointer text-sm text-stone-800">
            <input
              type="checkbox"
              checked={config.roundToNearestFive}
              onChange={(e) => onChange('roundToNearestFive', e.target.checked)}
              className="mt-0.5 w-4 h-4 accent-amber-600 rounded"
            />
            <span>
              <span className="font-medium block">
                Arrotonda al multiplo di 5 minuti più vicino (senza punti d&apos;angolo)
              </span>
              <span className="text-xs text-stone-500">
                Se attivo, es. 23:58 mostra subito &ldquo;SONO LE DODICI&rdquo; invece di &ldquo;MENO CINQUE +3 punti&rdquo;.
              </span>
            </span>
          </label>
        </div>
      </div>

      {/* NTP & Timezone */}
      <div className="bg-white border border-stone-200 rounded-xl p-6 flex flex-col gap-5">
        <h3 className="text-sm font-semibold text-stone-900">
          Sincronizzazione NTP e Fuso Orario
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="ntp-primary" className="text-xs font-medium text-stone-700">
              Server NTP Primario (es. IP Router LAN)
            </label>
            <input
              id="ntp-primary"
              type="text"
              value={config.ntpServer}
              onChange={(e) => onChange('ntpServer', e.target.value)}
              className="h-10 px-3 text-sm font-mono bg-white border border-stone-200 rounded-lg"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="ntp-backup" className="text-xs font-medium text-stone-700">
              Server NTP Secondario
            </label>
            <input
              id="ntp-backup"
              type="text"
              value={config.ntpBackupServer}
              onChange={(e) => onChange('ntpBackupServer', e.target.value)}
              className="h-10 px-3 text-sm font-mono bg-white border border-stone-200 rounded-lg"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="timezone" className="text-xs font-medium text-stone-700">
              Fuso Orario (IANA)
            </label>
            <select
              id="timezone"
              value={config.timezone}
              onChange={(e) => onChange('timezone', e.target.value)}
              className="h-10 px-3 text-sm font-mono bg-white border border-stone-200 rounded-lg"
            >
              {TIMEZONES.map((tz) => (
                <option key={tz} value={tz}>
                  {tz}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="ntp-interval" className="text-xs font-medium text-stone-700">
              Intervallo Risincronizzazione (minuti)
            </label>
            <input
              id="ntp-interval"
              type="number"
              min={5}
              max={1440}
              value={config.ntpSyncIntervalMin}
              onChange={(e) => onChange('ntpSyncIntervalMin', Number(e.target.value))}
              className="h-10 px-3 text-sm font-mono tabular-nums bg-white border border-stone-200 rounded-lg"
            />
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-1">
          <label className="inline-flex items-center gap-2.5 cursor-pointer text-sm text-stone-800">
            <input
              type="checkbox"
              checked={config.autoDst}
              onChange={(e) => onChange('autoDst', e.target.checked)}
              className="w-4 h-4 accent-amber-600 rounded"
            />
            Cambio automatico Ora Legale / Ora Solare (DST POSIX)
          </label>

          <label className="inline-flex items-start gap-2.5 cursor-pointer text-sm text-stone-800">
            <input
              type="checkbox"
              checked={config.rtcDs3231Enabled}
              onChange={(e) => onChange('rtcDs3231Enabled', e.target.checked)}
              className="mt-0.5 w-4 h-4 accent-amber-600 rounded"
            />
            <span>
              <span className="font-medium block">
                Supporto modulo orologio RTC DS3231 (funzionamento senza Internet)
              </span>
              <span className="text-xs text-stone-500">
                Collegato su I2C (D1/SCL e D2/SDA sulla LoLin v3), mantiene l&apos;ora esatta anche senza Internet né corrente.
              </span>
            </span>
          </label>
        </div>
      </div>
    </div>
  );
};
