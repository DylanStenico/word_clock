import React, { useEffect, useMemo, useState } from 'react';
import {
  Palette,
  Moon,
  Clock,
  CalendarDays,
  Cpu,
  Code2,
} from 'lucide-react';
import type { ActiveSection, WordClockConfig } from './types/clock';
import { DEFAULT_CONFIG, evaluateWordClock } from './utils/wordClockEngine';
import { ClockMatrixPreview } from './components/ClockMatrixPreview';
import { AppearanceSection } from './components/sections/AppearanceSection';
import { NightSensorSection } from './components/sections/NightSensorSection';
import { TimeGrammarSection } from './components/sections/TimeGrammarSection';
import { EventsTextSection } from './components/sections/EventsTextSection';
import { HardwareWifiSection } from './components/sections/HardwareWifiSection';
import { Esp32ExportSection } from './components/sections/Esp32ExportSection';

const STORAGE_KEY = 'chronoword_esp32_config_v1';

const NAV_ITEMS: {
  id: ActiveSection;
  label: string;
  shortLabel: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'appearance', label: 'Aspetto e LED', shortLabel: 'Aspetto', icon: Palette },
  { id: 'night', label: 'Notte e Sensore', shortLabel: 'Notte', icon: Moon },
  { id: 'time', label: 'Ora e Grammatica', shortLabel: 'Orario', icon: Clock },
  { id: 'events', label: 'Eventi e Testo', shortLabel: 'Eventi', icon: CalendarDays },
  { id: 'hardware', label: 'Hardware e Wi-Fi', shortLabel: 'Hardware', icon: Cpu },
  { id: 'export', label: 'Esporta Firmware', shortLabel: 'Esporta', icon: Code2 },
];

function loadSavedConfig(): WordClockConfig {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CONFIG;
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_CONFIG, ...parsed };
  } catch {
    return DEFAULT_CONFIG;
  }
}

export default function App() {
  const [config, setConfig] = useState<WordClockConfig>(loadSavedConfig);
  const [activeSection, setActiveSection] = useState<ActiveSection>('appearance');

  const [isLiveTime, setIsLiveTime] = useState(true);
  const [now, setNow] = useState(() => new Date());
  const [testHour, setTestHour] = useState(18);
  const [testMinute, setTestMinute] = useState(45);

  const [showWiringOverlay, setShowWiringOverlay] = useState(false);
  const [isScrollPlaying, setIsScrollPlaying] = useState(false);
  const [simulatedLux, setSimulatedLux] = useState(380);
  const [pushStatus, setPushStatus] = useState<{
    state: 'idle' | 'sending' | 'ok' | 'error';
    message: string;
  }>({ state: 'idle', message: '' });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage quota errors
    }
  }, [config]);

  useEffect(() => {
    if (!isLiveTime) return;
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 10000);
    return () => window.clearInterval(id);
  }, [isLiveTime]);

  const activeHour = isLiveTime ? now.getHours() : testHour;
  const activeMinute = isLiveTime ? now.getMinutes() : testMinute;

  const evaluation = useMemo(
    () =>
      evaluateWordClock(
        activeHour,
        activeMinute,
        config,
        config.ldrEnabled ? simulatedLux : undefined,
        { month: now.getMonth() + 1, day: now.getDate() }
      ),
    [activeHour, activeMinute, config, simulatedLux, now]
  );

  const handleSelectSection = (section: ActiveSection) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleConfigChange = <K extends keyof WordClockConfig>(
    key: K,
    value: WordClockConfig[K]
  ) => {
    setConfig((prev) => ({ ...prev, [key]: value }));
  };

  const handlePushToEsp32 = async () => {
    const endpoint = config.esp32Endpoint.trim().replace(/\/+$/, '');
    if (!endpoint) {
      setPushStatus({
        state: 'error',
        message: 'Inserisci un indirizzo HTTP valido per il tuo ESP32.',
      });
      return;
    }

    setPushStatus({ state: 'sending', message: 'Connessione a ESP32 in corso...' });
    try {
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 4500);
      const res = await fetch(`${endpoint}/api/config`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config),
        signal: controller.signal,
      });
      window.clearTimeout(timeout);
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      setPushStatus({
        state: 'ok',
        message: `Configurazione salvata su ${endpoint} alle ${new Date().toLocaleTimeString('it-IT')}.`,
      });
    } catch {
      setPushStatus({
        state: 'error',
        message: `Scheda non raggiungibile su ${endpoint}. Verifica che sia sulla stessa rete LAN oppure scarica i file .ino / .h / .html qui sotto.`,
      });
    }
  };

  const handleSyncTimeToDevice = async () => {
    const endpoint = config.esp32Endpoint.trim().replace(/\/+$/, '');
    if (!endpoint) {
      setPushStatus({
        state: 'error',
        message: 'Inserisci un indirizzo HTTP locale valido per il tuo Word Clock.',
      });
      return;
    }

    setPushStatus({ state: 'sending', message: 'Sincronizzazione ora locale in LAN...' });
    try {
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 4500);
      const epoch = Math.floor(Date.now() / 1000);
      const res = await fetch(`${endpoint}/api/time`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ epoch }),
        signal: controller.signal,
      });
      window.clearTimeout(timeout);
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      setPushStatus({
        state: 'ok',
        message: `Ora sincronizzata su ${endpoint} (${new Date().toLocaleTimeString('it-IT')}).`,
      });
    } catch {
      setPushStatus({
        state: 'error',
        message: `Impossibile sincronizzare l'ora su ${endpoint}. Assicurati di essere sulla stessa LAN.`,
      });
    }
  };

  const activeNavLabel =
    NAV_ITEMS.find((item) => item.id === activeSection)?.label ?? 'Configurazione';

  return (
    <div className="min-h-screen flex flex-col bg-stone-50 text-stone-900">
      {/* Top Bar Contract: Brand — Single-line nav links — 1 primary CTA */}
      <header className="bg-white border-b border-stone-200 sticky top-0 z-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveSection('appearance');
            }}
            className="font-display text-lg font-bold tracking-tight text-stone-900 whitespace-nowrap shrink-0"
          >
            ChronoWord
          </a>

          <nav
            aria-label="Sezioni principali"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-stone-600"
          >
            {NAV_ITEMS.slice(0, 5).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectSection(item.id)}
                className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                  activeSection === item.id
                    ? 'border-amber-600 text-stone-900'
                    : 'border-transparent hover:text-stone-900'
                }`}
              >
                {item.shortLabel}
              </button>
            ))}
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => handleSelectSection('export')}
              className="px-4 py-2 text-xs font-medium text-white bg-stone-900 rounded-lg hover:bg-stone-800 transition-colors whitespace-nowrap shrink-0"
            >
              Esporta Firmware
            </button>
          </div>
        </div>
      </header>

      {/* Main Workspace */}
      <div className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-6 flex flex-col lg:flex-row gap-6">
        {/* Sidebar Navigation (Desktop) + Horizontal Tabs (Mobile/Tablet) */}
        <aside className="lg:w-60 shrink-0 lg:sticky lg:top-20 lg:self-start">
          <nav
            aria-label="Menu configurazione Word Clock"
            className="flex lg:flex-col gap-1.5 overflow-x-auto pb-2 lg:pb-0"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectSection(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 text-left ${
                    isActive
                      ? 'bg-white text-stone-900 border border-stone-200 shadow-2xs'
                      : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100/80 border border-transparent'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? 'text-amber-600' : 'text-stone-400'
                    }`}
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="hidden lg:block mt-6 pt-5 border-t border-stone-200 px-3 text-xs text-stone-500 space-y-1.5">
            <p className="font-medium text-stone-700">Riepilogo Dispositivo</p>
            <p className="font-mono tabular-nums">
              {config.boardTarget === 'esp8266-lolin-v3' ? 'LoLin v3 (ESP8266)' : 'ESP32'}
            </p>
            <p className="font-mono tabular-nums">
              {config.ledChipset} · GPIO {config.dataPin}
            </p>
            <p className="font-mono tabular-nums">
              {config.mdnsHostname}.local · {config.language.toUpperCase()}
            </p>
          </div>
        </aside>

        {/* Central Content Grid: Live Matrix + Active Settings Panel */}
        <main className="flex-1 min-w-0">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500">
            <span>
              Word Clock Studio <span aria-hidden="true">/</span>{' '}
              <span className="text-stone-800 font-medium">{activeNavLabel}</span>
            </span>
            <span className="font-mono tabular-nums">
              11×10 Matrice · {config.ledsPerCell === 2 ? '224' : '114'} LED
            </span>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
            {/* Persistent Live Word Clock Simulator */}
            <div className="xl:col-span-5 xl:sticky xl:top-20">
              <ClockMatrixPreview
                config={config}
                evaluation={evaluation}
                hour={activeHour}
                minute={activeMinute}
                isLiveTime={isLiveTime}
                onToggleLiveTime={setIsLiveTime}
                onSetTestTime={(h, m) => {
                  setTestHour(h);
                  setTestMinute(m);
                }}
                showWiringOverlay={showWiringOverlay}
                onToggleWiringOverlay={setShowWiringOverlay}
                isScrollPlaying={isScrollPlaying}
                onToggleScrollPlay={setIsScrollPlaying}
                onToggleLoveMessage={(enabled) =>
                  handleConfigChange('loveMessageEnabled', enabled)
                }
                simulatedLux={simulatedLux}
              />
            </div>

            {/* Active Configuration Section */}
            <div className="xl:col-span-7 min-w-0">
              {activeSection === 'appearance' && (
                <AppearanceSection config={config} onChange={handleConfigChange} />
              )}
              {activeSection === 'night' && (
                <NightSensorSection
                  config={config}
                  onChange={handleConfigChange}
                  simulatedLux={simulatedLux}
                  onChangeSimulatedLux={setSimulatedLux}
                />
              )}
              {activeSection === 'time' && (
                <TimeGrammarSection config={config} onChange={handleConfigChange} />
              )}
              {activeSection === 'events' && (
                <EventsTextSection
                  config={config}
                  onChange={handleConfigChange}
                  isScrollPlaying={isScrollPlaying}
                  onToggleScrollPlay={setIsScrollPlaying}
                />
              )}
              {activeSection === 'hardware' && (
                <HardwareWifiSection
                  config={config}
                  onChange={handleConfigChange}
                  showWiringOverlay={showWiringOverlay}
                  onToggleWiringOverlay={setShowWiringOverlay}
                />
              )}
              {activeSection === 'export' && (
                <Esp32ExportSection
                  config={config}
                  onChange={handleConfigChange}
                  onResetDefaults={() => setConfig(DEFAULT_CONFIG)}
                  onImportConfig={(next) => setConfig(next)}
                  onPushToEsp32={handlePushToEsp32}
                  onSyncTimeToDevice={handleSyncTimeToDevice}
                  pushStatus={pushStatus}
                />
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
