import React, { useState } from 'react';
import { Copy, Check, Download, Send, RotateCcw, Upload, Clock } from 'lucide-react';
import type { WordClockConfig } from '../../types/clock';
import {
  generateEsp32Header,
  generateEspSketch,
  generateHomeAssistantYaml,
  generateOfflineLocalHtml,
} from '../../utils/wordClockEngine';

interface Esp32ExportSectionProps {
  config: WordClockConfig;
  onChange: <K extends keyof WordClockConfig>(key: K, value: WordClockConfig[K]) => void;
  onResetDefaults: () => void;
  onImportConfig: (next: WordClockConfig) => void;
  onPushToEsp32: () => Promise<void>;
  onSyncTimeToDevice: () => Promise<void>;
  pushStatus: { state: 'idle' | 'sending' | 'ok' | 'error'; message: string };
}

type ExportTab = 'sketch' | 'html' | 'ha' | 'header' | 'json';

export const Esp32ExportSection: React.FC<Esp32ExportSectionProps> = ({
  config,
  onChange,
  onResetDefaults,
  onImportConfig,
  onPushToEsp32,
  onSyncTimeToDevice,
  pushStatus,
}) => {
  const [activeTab, setActiveTab] = useState<ExportTab>('sketch');
  const [redactSecrets, setRedactSecrets] = useState(false);
  const [copied, setCopied] = useState(false);
  const [importError, setImportError] = useState('');

  const exportConfig: WordClockConfig = redactSecrets
    ? {
        ...config,
        wifiSsid: 'YOUR_WIFI_SSID',
        wifiPassword: 'YOUR_WIFI_PASSWORD',
        otaPassword: 'CHANGE_ME_OTA',
      }
    : config;

  const sketchCode = generateEspSketch(exportConfig);
  const offlineHtmlCode = generateOfflineLocalHtml(exportConfig);
  const haYamlCode = generateHomeAssistantYaml(exportConfig);
  const headerCode = generateEsp32Header(exportConfig);
  const jsonCode = JSON.stringify(exportConfig, null, 2);

  const displayedCode =
    activeTab === 'sketch'
      ? sketchCode
      : activeTab === 'html'
      ? offlineHtmlCode
      : activeTab === 'ha'
      ? haYamlCode
      : activeTab === 'header'
      ? headerCode
      : jsonCode;

  const downloadMeta: Record<ExportTab, { filename: string; mime: string; label: string }> = {
    sketch: { filename: 'wordclock_lan_ota.ino', mime: 'text/plain', label: '.ino' },
    html: { filename: 'index.html', mime: 'text/html', label: 'index.html' },
    ha: { filename: 'home_assistant_wordclock.yaml', mime: 'text/yaml', label: 'YAML HA' },
    header: { filename: 'wordclock_config.h', mime: 'text/plain', label: '.h' },
    json: { filename: 'config.json', mime: 'application/json', label: '.json' },
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(displayedCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleDownload = (content: string, filename: string, mime: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed || typeof parsed !== 'object' || !parsed.primaryColor) {
          setImportError('Il file JSON selezionato non contiene una configurazione Word Clock valida.');
          return;
        }
        setImportError('');
        onImportConfig({ ...config, ...parsed });
      } catch {
        setImportError('Errore di lettura JSON: verifica che il file non sia corrotto.');
      }
    };
    reader.readAsText(file);
  };

  const isLolin = config.boardTarget === 'esp8266-lolin-v3';

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h2 className="text-xl font-semibold text-stone-900">
          Esportazione Firmware LAN-Only, OTA e Pannello Offline
        </h2>
        <p className="mt-1 text-sm text-stone-600">
          Scarica lo sketch pronto per {isLolin ? 'LoLin NodeMCU v3 (ESP8266)' : 'ESP32'} con aggiornamento OTA in LAN, salvataggio su LittleFS e pagina HTML locale senza dipendenze Internet.
        </p>
      </div>

      {/* Live LAN HTTP Bridge */}
      <div className="bg-white border border-stone-200 rounded-xl p-6 flex flex-col gap-4">
        <h3 className="text-sm font-semibold text-stone-900">
          Controllo Diretto in Rete LAN (REST API)
        </h3>
        <p className="text-xs text-stone-500">
          Invia la configurazione (<code className="font-mono text-stone-700">POST /api/config</code>) o l&apos;ora esatta del tuo PC/telefono (<code className="font-mono text-stone-700">POST /api/time</code>) senza bisogno di connessione Internet.
        </p>

        <div className="flex flex-col sm:flex-row gap-2.5">
          <div className="flex-1 flex flex-col gap-1">
            <label htmlFor="esp32-endpoint" className="sr-only">
              Indirizzo HTTP locale scheda
            </label>
            <input
              id="esp32-endpoint"
              type="url"
              value={config.esp32Endpoint}
              onChange={(e) => onChange('esp32Endpoint', e.target.value)}
              placeholder="http://wordclock.local"
              className="h-10 px-3 text-sm font-mono bg-white border border-stone-200 rounded-lg"
            />
          </div>

          <button
            type="button"
            onClick={() => void onSyncTimeToDevice()}
            disabled={pushStatus.state === 'sending'}
            className="h-10 inline-flex items-center justify-center gap-2 px-3.5 text-xs font-medium bg-white border border-stone-200 text-stone-800 rounded-lg hover:bg-stone-50 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
          >
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            Sincronizza Ora
          </button>

          <button
            type="button"
            onClick={() => void onPushToEsp32()}
            disabled={pushStatus.state === 'sending'}
            className="h-10 inline-flex items-center justify-center gap-2 px-4 text-xs font-medium bg-amber-600 text-white rounded-lg hover:bg-amber-700 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
          >
            <Send className="w-3.5 h-3.5" aria-hidden="true" />
            {pushStatus.state === 'sending' ? 'Invio...' : 'Invia Configurazione'}
          </button>
        </div>

        {pushStatus.message && (
          <p
            role="status"
            className={`text-xs font-medium ${
              pushStatus.state === 'ok'
                ? 'text-emerald-700'
                : pushStatus.state === 'error'
                ? 'text-red-600'
                : 'text-stone-600'
            }`}
          >
            {pushStatus.message}
          </p>
        )}
      </div>

      {/* Export Code / Sketch / Offline HTML */}
      <div className="bg-white border border-stone-200 rounded-xl p-6 flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-stone-100 rounded-lg">
            <button
              type="button"
              onClick={() => setActiveTab('sketch')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'sketch'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Sketch .ino (OTA + LAN)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('html')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'html'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              UI Offline (.html)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('ha')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'ha'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Home Assistant (.yaml)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('header')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'header'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Header (.h)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('json')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'json'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              JSON (LittleFS)
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void handleCopy()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-stone-200 rounded-lg text-stone-700 hover:bg-stone-50 transition-colors whitespace-nowrap shrink-0"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              {copied ? 'Copiato' : 'Copia'}
            </button>

            <button
              type="button"
              onClick={() => {
                const meta = downloadMeta[activeTab];
                handleDownload(displayedCode, meta.filename, meta.mime);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-stone-900 text-white rounded-lg hover:bg-stone-800 transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              Scarica {downloadMeta[activeTab].label}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 bg-stone-50 border border-stone-200 rounded-lg px-3 py-2">
          <label className="inline-flex items-center gap-2 cursor-pointer text-xs font-medium text-stone-700">
            <input
              type="checkbox"
              checked={redactSecrets}
              onChange={(e) => setRedactSecrets(e.target.checked)}
              className="w-4 h-4 accent-amber-600 rounded"
            />
            Nascondi password Wi-Fi / OTA nell&apos;export (sicuro per GitHub pubblico)
          </label>
          {redactSecrets && (
            <span className="text-[11px] font-mono text-amber-700">
              SSID / Password sostituiti con segnaposto
            </span>
          )}
        </div>

        <p className="text-xs text-stone-600">
          {activeTab === 'sketch' &&
            (isLolin
              ? 'Metti questo file insieme a wordclock_config.h nella cartella dello sketch. In Arduino IDE imposta: NodeMCU 1.0 (ESP-12E Module) e Flash Size "4MB (FS:1MB OTA:~1019KB)".'
              : 'Metti questo file insieme a wordclock_config.h nella cartella dello sketch. In Arduino IDE imposta: ESP32 Dev Module.')}
          {activeTab === 'html' &&
            'File HTML singolo 100% autonomo (zero CDN o Internet): puoi aprirlo localmente dal PC/telefono oppure metterlo in data/index.html su LittleFS.'}
          {activeTab === 'ha' &&
            'Configurazione pronta per Home Assistant (configuration.yaml): aggiunge sensori REST, switch Modalità Notte e comandi per cambiare colore, luminosità e ora in locale senza cloud.'}
          {activeTab === 'header' &&
            'Salvalo come wordclock_config.h nella stessa cartella dello sketch .ino per includere pinout, parametri Wi-Fi e JSON di default.'}
          {activeTab === 'json' &&
            'Schema completo salvato automaticamente in /config.json dentro la memoria LittleFS della scheda.'}
        </p>

        <pre
          data-testid="esp32-export-preview"
          className="p-4 bg-zinc-950 text-zinc-100 rounded-lg text-xs font-mono overflow-x-auto max-h-80 leading-relaxed"
        >
          {displayedCode}
        </pre>

        <div className="h-px bg-stone-200" />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <label className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-stone-200 rounded-lg text-stone-700 hover:bg-stone-50 cursor-pointer transition-colors whitespace-nowrap">
              <Upload className="w-3.5 h-3.5" aria-hidden="true" />
              Importa Backup JSON
              <input
                type="file"
                accept=".json,application/json"
                onChange={handleFileUpload}
                className="sr-only"
              />
            </label>
            {importError && (
              <span className="text-xs text-red-600 font-medium">{importError}</span>
            )}
          </div>

          <button
            type="button"
            onClick={onResetDefaults}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-stone-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Ripristina Valori Predefiniti
          </button>
        </div>
      </div>
    </div>
  );
};
