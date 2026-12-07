import React, { useState } from 'react';
import { Plus, Trash2, Play, Square, Heart } from 'lucide-react';
import type { SpecialEvent, WordClockConfig } from '../../types/clock';

interface EventsTextSectionProps {
  config: WordClockConfig;
  onChange: <K extends keyof WordClockConfig>(key: K, value: WordClockConfig[K]) => void;
  isScrollPlaying: boolean;
  onToggleScrollPlay: (playing: boolean) => void;
}

export const EventsTextSection: React.FC<EventsTextSectionProps> = ({
  config,
  onChange,
  isScrollPlaying,
  onToggleScrollPlay,
}) => {
  const [newLabel, setNewLabel] = useState('');
  const [newDay, setNewDay] = useState(1);
  const [newMonth, setNewMonth] = useState(1);
  const [newMessage, setNewMessage] = useState('');
  const [newColor, setNewColor] = useState('#F59E0B');
  const [formError, setFormError] = useState('');

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLabel.trim() || !newMessage.trim()) {
      setFormError('Inserisci sia il nome evento che il messaggio scorrevole.');
      return;
    }
    setFormError('');
    const item: SpecialEvent = {
      id: `ev-${Date.now()}`,
      label: newLabel.trim(),
      day: Math.max(1, Math.min(31, newDay)),
      month: Math.max(1, Math.min(12, newMonth)),
      message: newMessage.trim().toUpperCase(),
      color: newColor,
      enabled: true,
    };
    onChange('specialEvents', [...config.specialEvents, item]);
    setNewLabel('');
    setNewMessage('');
  };

  const toggleEvent = (id: string) => {
    onChange(
      'specialEvents',
      config.specialEvents.map((ev) =>
        ev.id === id ? { ...ev, enabled: !ev.enabled } : ev
      )
    );
  };

  const deleteEvent = (id: string) => {
    onChange(
      'specialEvents',
      config.specialEvents.filter((ev) => ev.id !== id)
    );
  };

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h2 className="text-xl font-semibold text-stone-900">
          Eventi Speciali, Rintocco e Testo Scorrevole
        </h2>
        <p className="mt-1 text-sm text-stone-600">
          Attiva la dedica extra &laquo;SARA TI AMO ♥&raquo;, imposta ricorrenze annuali automatiche e animazioni allo scoccare di ogni ora.
        </p>
      </div>

      {/* Dedicated SARA TI AMO Extra LED Layer */}
      <div className="bg-white border border-stone-200 rounded-xl p-6 flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Heart className="w-5 h-5 text-pink-600 mt-0.5 shrink-0" aria-hidden="true" />
            <div>
              <h3 className="text-sm font-semibold text-stone-900">
                Scritta Dedicata «SARA TI AMO ♥» (10 LED Extra Indipendenti)
              </h3>
              <p className="text-xs text-stone-500 mt-0.5">
                Quando attiva (a comando, da Home Assistant o in una data ricorrente sotto), accende le 10 lettere dedicate spegnendo temporaneamente orario, retroilluminazione e punti d&apos;angolo per renderla ben leggibile.
              </p>
            </div>
          </div>
          <label className="inline-flex items-center gap-2 cursor-pointer text-sm font-medium text-stone-800 shrink-0">
            <input
              type="checkbox"
              checked={config.loveMessageEnabled}
              onChange={(e) => onChange('loveMessageEnabled', e.target.checked)}
              className="w-4 h-4 accent-pink-600 rounded"
            />
            Accesa Adesso
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-center">
          <div className="flex items-center gap-3">
            <input
              id="love-color"
              type="color"
              value={config.loveMessageColor}
              onChange={(e) => onChange('loveMessageColor', e.target.value)}
              className="w-11 h-10 rounded-lg border border-stone-200 p-1 cursor-pointer bg-white"
            />
            <div className="flex flex-col">
              <label htmlFor="love-color" className="text-xs font-medium text-stone-700">
                Colore LED «SARA TI AMO ♥»
              </label>
              <span className="text-xs font-mono text-stone-500 uppercase">
                {config.loveMessageColor}
              </span>
            </div>
          </div>

          <p className="text-xs text-stone-500">
            Nelle ricorrenze qui sotto, quando coincide il giorno/mese configurato, la scritta si illumina automaticamente con il colore dell&apos;evento.
          </p>
        </div>
      </div>

      {/* Scroll Marquee */}
      <div className="bg-white border border-stone-200 rounded-xl p-6 flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-stone-900">
              Messaggio Scorrevole su Matrice
            </h3>
            <p className="text-xs text-stone-500 mt-0.5">
              Usa i LED della griglia 11×10 come display a scorrimento (font 3×5).
            </p>
          </div>
          <button
            type="button"
            onClick={() => onToggleScrollPlay(!isScrollPlaying)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              isScrollPlaying
                ? 'bg-amber-600 text-white hover:bg-amber-700'
                : 'bg-stone-900 text-white hover:bg-stone-800'
            }`}
          >
            {isScrollPlaying ? (
              <Square className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            {isScrollPlaying ? 'Ferma Anteprima' : 'Riproduci su Matrice'}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="scroll-text" className="text-xs font-medium text-stone-700">
              Testo Messaggio (A–Z)
            </label>
            <input
              id="scroll-text"
              type="text"
              maxLength={40}
              value={config.scrollMessageText}
              onChange={(e) => onChange('scrollMessageText', e.target.value)}
              placeholder="ES. BENVENUTO"
              className="h-10 px-3 text-sm font-mono uppercase bg-white border border-stone-200 rounded-lg"
            />
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="scroll-speed" className="font-medium text-stone-700">
                Velocità Scorrimento
              </label>
              <span className="font-mono tabular-nums text-stone-900">
                {config.scrollSpeedMs} ms/col
              </span>
            </div>
            <input
              id="scroll-speed"
              type="range"
              min={60}
              max={250}
              step={10}
              value={config.scrollSpeedMs}
              onChange={(e) => onChange('scrollSpeedMs', Number(e.target.value))}
            />
          </div>
        </div>
      </div>

      {/* Hourly Visual Chime & Timer */}
      <div className="bg-white border border-stone-200 rounded-xl p-6 flex flex-col gap-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h3 className="text-sm font-semibold text-stone-900">
              Rintocco Visivo Orario &amp; Timer Visivo
            </h3>
            <p className="text-xs text-stone-500 mt-0.5">
              Breve effetto luminoso allo scoccare delle :00 (disattivato in Modalità Notte).
            </p>
          </div>
          <label className="inline-flex items-center gap-2 cursor-pointer text-sm font-medium text-stone-800">
            <input
              type="checkbox"
              checked={config.hourlyChimeVisual}
              onChange={(e) => onChange('hourlyChimeVisual', e.target.checked)}
              className="w-4 h-4 accent-amber-600 rounded"
            />
            Attivo
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="chime-style" className="text-xs font-medium text-stone-700">
              Effetto Rintocco Orario
            </label>
            <select
              id="chime-style"
              disabled={!config.hourlyChimeVisual}
              value={config.hourlyChimeStyle}
              onChange={(e) =>
                onChange(
                  'hourlyChimeStyle',
                  e.target.value as 'pulse' | 'wave' | 'sparkle'
                )
              }
              className="h-10 px-3 text-sm bg-white border border-stone-200 rounded-lg disabled:opacity-50"
            >
              <option value="pulse">Impulso Morbido (Breve Bagliore)</option>
              <option value="wave">Onda Orizzontale sulla Griglia</option>
              <option value="sparkle">Scintillio Casuale 3 Secondi</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="timer-minutes" className="text-xs font-medium text-stone-700">
              Durata Predefinita Timer Pomodoro (minuti)
            </label>
            <input
              id="timer-minutes"
              type="number"
              min={1}
              max={120}
              value={config.timerMinutes}
              onChange={(e) => onChange('timerMinutes', Number(e.target.value))}
              className="h-10 px-3 text-sm font-mono tabular-nums bg-white border border-stone-200 rounded-lg"
            />
          </div>
        </div>
      </div>

      {/* Special Dates List */}
      <div className="bg-white border border-stone-200 rounded-xl p-6 flex flex-col gap-5">
        <div>
          <h3 className="text-sm font-semibold text-stone-900">
            Ricorrenze e Date Speciali Automatiche
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Nelle date attive l&apos;ESP32 mostra il messaggio augurale ogni 15 minuti con il colore scelto.
          </p>
        </div>

        {config.specialEvents.length === 0 ? (
          <p className="text-sm text-stone-500 py-4 border-y border-stone-200">
            Nessun evento configurato. Aggiungine uno qui sotto.
          </p>
        ) : (
          <div className="divide-y divide-stone-200 border-y border-stone-200">
            {config.specialEvents.map((ev) => (
              <div
                key={ev.id}
                className="py-3 flex flex-wrap items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <input
                    type="checkbox"
                    aria-label={`Attiva evento ${ev.label}`}
                    checked={ev.enabled}
                    onChange={() => toggleEvent(ev.id)}
                    className="w-4 h-4 accent-amber-600 rounded shrink-0"
                  />
                  <span
                    className="w-3 h-3 rounded-full shrink-0 border border-black/15"
                    style={{ backgroundColor: ev.color }}
                  />
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-stone-900 truncate">
                      {ev.label}
                    </div>
                    <div className="text-xs text-stone-500 font-mono tabular-nums">
                      {String(ev.day).padStart(2, '0')}/{String(ev.month).padStart(2, '0')} ·{' '}
                      {ev.message}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => deleteEvent(ev.id)}
                  aria-label={`Elimina evento ${ev.label}`}
                  className="p-2 text-stone-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        )}

        <form onSubmit={handleAddEvent} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
          <div className="sm:col-span-3 flex flex-col gap-1">
            <label htmlFor="ev-label" className="text-xs font-medium text-stone-700">
              Nome Evento
            </label>
            <input
              id="ev-label"
              type="text"
              value={newLabel}
              onChange={(e) => setNewLabel(e.target.value)}
              placeholder="Es. Anniversario"
              className="h-9 px-2.5 text-sm border border-stone-200 rounded-lg"
            />
          </div>

          <div className="sm:col-span-2 flex flex-col gap-1">
            <label htmlFor="ev-day" className="text-xs font-medium text-stone-700">
              Giorno / Mese
            </label>
            <div className="flex gap-1">
              <input
                id="ev-day"
                type="number"
                min={1}
                max={31}
                aria-label="Giorno evento"
                value={newDay}
                onChange={(e) => setNewDay(Number(e.target.value))}
                className="w-1/2 h-9 px-2 text-sm font-mono tabular-nums border border-stone-200 rounded-lg"
              />
              <input
                type="number"
                min={1}
                max={12}
                aria-label="Mese evento"
                value={newMonth}
                onChange={(e) => setNewMonth(Number(e.target.value))}
                className="w-1/2 h-9 px-2 text-sm font-mono tabular-nums border border-stone-200 rounded-lg"
              />
            </div>
          </div>

          <div className="sm:col-span-4 flex flex-col gap-1">
            <label htmlFor="ev-msg" className="text-xs font-medium text-stone-700">
              Testo Matrice
            </label>
            <input
              id="ev-msg"
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="ES. BUONA FESTA"
              className="h-9 px-2.5 text-sm font-mono uppercase border border-stone-200 rounded-lg"
            />
          </div>

          <div className="sm:col-span-1 flex flex-col gap-1">
            <label htmlFor="ev-color" className="text-xs font-medium text-stone-700">
              Colore
            </label>
            <input
              id="ev-color"
              type="color"
              value={newColor}
              onChange={(e) => setNewColor(e.target.value)}
              className="w-full h-9 rounded-lg border border-stone-200 p-1 cursor-pointer bg-white"
            />
          </div>

          <div className="sm:col-span-2">
            <button
              type="submit"
              className="w-full h-9 inline-flex items-center justify-center gap-1.5 px-3 text-xs font-medium bg-stone-900 text-white rounded-lg hover:bg-stone-800 transition-colors whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              Aggiungi
            </button>
          </div>
        </form>

        {formError && (
          <p role="alert" className="text-xs text-red-600 font-medium">
            {formError}
          </p>
        )}
      </div>
    </div>
  );
};
