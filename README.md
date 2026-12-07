# ChronoWord — Wi-Fi Word Clock Studio & Firmware ESP8266 / ESP32

Studio web interattivo (React + TypeScript + Tailwind CSS) e generatore di firmware completo per costruire e gestire un **Orologio a Parole (Word Clock) 11×10 + 4 LED d'angolo (114 LED WS2812B)** pilotato da **ESP8266 LoLin NodeMCU v3** (oppure **ESP32 DevKit**), con funzionamento **100% locale in LAN (zero cloud)**, salvataggio persistente su **LittleFS**, interfaccia web offline integrata, aggiornamenti **OTA** e integrazione nativa con **Home Assistant**.

---

## Indice

1. [Anteprima & Screenshot](#-anteprima--screenshot)
2. [Caratteristiche Principali](#-caratteristiche-principali)
3. [Layout della Matrice 11×10 e Cablaggio LED](#️-layout-della-matrice-11x10-e-cablaggio-led)
4. [Hardware e Schema Elettrico (LoLin NodeMCU v3 + WS2812B)](#-hardware-e-schema-elettrico-lolin-nodemcu-v3--ws2812b)
5. [Installazione Firmware e Pannello Web su ESP8266](#-installazione-firmware-e-pannello-web-su-esp8266)
6. [Aggiornamenti Firmware via Wi-Fi (OTA)](#-aggiornamenti-firmware-via-wi-fi-ota)
7. [API REST Locali dell'Orologio](#-api-rest-locali-dellorologio)
8. [Integrazione Home Assistant (100% LAN)](#-integrazione-home-assistant-100-lan)
9. [Precisione dell'Orario: Internet vs 100% Offline](#-precisione-dellorario-internet-vs-100-offline)
10. [Sicurezza e Privacy prima del Push su GitHub](#-sicurezza-e-privacy-prima-del-push-su-github)
11. [Sviluppo Locale dello Studio Web](#-sviluppo-locale-dello-studio-web)

---

## Anteprima & Screenshot

### 1. Studio Principale — Simulatore Matrice, Palette Rapide e Colori LED
![Studio Principale — Aspetto e Palette Colori](docs/screenshots/01-aspetto-led.png)

### 2. Modalità Notte, Sensore LDR e Mappa Indici Cablaggio a Serpentina
![Modalità Notte, Sensore Luce Ambientale e Indici LED](docs/screenshots/02-notte-e-indici-cablaggio.png)

### 3. Ora, Fuso Orario NTP e Grammatica Italiana / Inglese
![Ora, Server NTP e Grammatica delle Parole](docs/screenshots/03-ora-e-grammatica.png)

### 4. Configurazione Hardware LoLin NodeMCU v3, Topologia LED, Wi-Fi e Password OTA
![Hardware LoLin NodeMCU v3, Wi-Fi LAN e Password OTA](docs/screenshots/04-hardware-e-wifi.png)

### 5. Esportazione Firmware, Pannello Offline HTML, Home Assistant YAML e Modalità Sicura GitHub
![Esportazione Firmware LAN-Only, OTA e Redazione Credenziali per GitHub](docs/screenshots/05-esporta-firmware.png)

---

## Caratteristiche Principali

- **Simulatore Hardware in Tempo Reale:**
  - Modalità **Ora Reale** o **Test Manuale** con slider 24 ore e scorciatoie rapide (`01:00`, `09:15`, `12:30`, `18:45`, `23:58`).
  - Stima istantanea dell'assorbimento elettrico in **mA** in base a luminosità, retroilluminazione, chipset e numero di LED per lettera.
  - Overlay visivo degli **indici fisici dei LED** sulla griglia per facilitare saldatura e cablaggio a serpentina.
  - Simulazione testo scorrevole (font 3×5) e cornice personalizzabile (Alluminio nero, Acciaio, Bianco opaco, Noce).
- **Aspetto e Palette Cromatiche:**
  - **6 Palette rapide preconfigurate:** *Ambra Caldo (2700K)*, *Bianco Puro*, *Ghiaccio Alpino*, *Rame Tramonto*, *Smeraldo Boschi*, *Ametista Notte* (presenti sia nello Studio web sia nel pannello offline `index.html`).
  - **Modalità dinamiche:** `solid`, `gradient-h`, `gradient-diag`, `hourly-shift`, `rainbow-slow`, `breathe`.
  - Controllo dedicato per i **4 LED dei minuti negli angoli** (stesso colore, colore dedicato o spenti) e **retroilluminazione soffusa** (`0–15%`) delle lettere inattive.
- **Modalità Notte e Grammatica Italiana:**
  - Fascia notturna automatica con gestione corretta del passaggio oltre la mezzanotte (es. `23:00 → 07:00`), riduzione luminosità e override cromatico (es. rosso notturno).
  - Prefissi (`SONO LE` / `E L'UNA`), opzione arrotondamento ai 5 minuti e supporto seconda griglia inglese (`en`).
- **Messaggi Dedicati e Ricorrenze:**
  - Supporto per **testo scorrevole**, **ricorrenze per data speciale** (`specialEvents`) e illuminazione di un **messaggio dedicato personalizzabile** sulle lettere extra della matrice.
- **Esportazione Completa in 5 Formati:**
  1. `wordclock_lan_ota.ino` — Firmware completo FastLED + LittleFS + WebServer + NTP + OTA.
  2. `index.html` — Pannello locale autonomo (~17,5 KB, zero CDN esterni) caricabile su LittleFS.
  3. `home_assistant_wordclock.yaml` — Sensori REST, `binary_sensor`, `rest_command`, switch e automazioni.
  4. `wordclock_config.h` — Macro hardware/pinout e JSON di default in `PROGMEM`.
  5. `config.json` — Backup/ripristino configurazione completa.

---

## Layout della Matrice 11×10 e Cablaggio LED

La matrice italiana è composta da **11 colonne × 10 righe = 110 celle** (1 LED per cella di default) più **4 LED d'angolo** (totale **114 LED**).  
Nota: la cella `(riga 1, col 2)` rappresenta il blocco singolo `L'`.

| Riga | Col 0 | Col 1 | Col 2 | Col 3 | Col 4 | Col 5 | Col 6 | Col 7 | Col 8 | Col 9 | Col 10 |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **0** | `S` | `O` | `N` | `O` | `S` | `L` | `E` | `A` | `O` | `R` | `E` |
| **1** | `E` | `R` | `L'` | `U` | `N` | `A` | `A` | `D` | `U` | `E` | `T` |
| **2** | `T` | `R` | `E` | `O` | `T` | `T` | `O` | `N` | `O` | `V` | `E` |
| **3** | `D` | `I` | `E` | `C` | `I` | `U` | `N` | `D` | `I` | `C` | `I` |
| **4** | `D` | `O` | `D` | `I` | `C` | `I` | `S` | `E` | `T` | `T` | `E` |
| **5** | `Q` | `U` | `A` | `T` | `T` | `R` | `O` | `I` | `S` | `E` | `I` |
| **6** | `C` | `I` | `N` | `Q` | `U` | `E` | `A` | `M` | `E` | `N` | `O` |
| **7** | `E` | `M` | `U` | `N` | `O` | `Q` | `U` | `A` | `R` | `T` | `O` |
| **8** | `V` | `E` | `N` | `T` | `I` | `C` | `I` | `N` | `Q` | `U` | `E` |
| **9** | `D` | `I` | `E` | `C` | `I` | `♥` | `M` | `E` | `Z` | `Z` | `A` |

### Cablaggio Consigliato (Serpentina Orizzontale da Alto-Sinistra)
- **Righe pari (0, 2, 4, 6, 8):** direzione da **Sinistra → Destra** (`col 0..10`).
- **Righe dispari (1, 3, 5, 7, 9):** direzione da **Destra → Sinistra** (`col 10..0`).
- **Indici `0..109`:** celle delle lettere.
- **Indici `110..113`:** i 4 LED dei minuti (`+1`, `+2`, `+3`, `+4`) posizionati negli angoli dopo l'ultimo LED della matrice.

---

## Hardware e Schema Elettrico (LoLin NodeMCU v3 + WS2812B)

### Componenti
- **Microcontrollore:** ESP8266 LoLin NodeMCU v3 *(oppure ESP32 DevKit)*
- **LED:** Striscia/Matrice **WS2812B** 5V — `114 LED` (o `224` con 2 LED/lettera)
- **Alimentatore:** 5V DC stabilizzato (almeno **2A – 3A** per 114 LED; limite software impostabile, predefinito `1800 mA`)
- **Protezione linea dati e picchi:**
  - **1× Resistenza `330 Ω – 470 Ω`** in serie sul cavo dati tra il pin dell'ESP8266 e `DIN` del primo LED.
  - **1× Condensatore elettrolitico `1000 µF` (≥ 6,3V / 10V)** in parallelo tra `+5V` e `GND` vicino all'ingresso della striscia LED.

### Collegamenti LoLin NodeMCU v3 (ESP8266)
| Segnale | Pin Scheda LoLin v3 | GPIO reale | Note |
| :--- | :---: | :---: | :--- |
| Dati LED (`DIN`) | **`D5`** | **`GPIO 14`** | Consigliato: sicuro al boot e libero da I2C |
| Alimentazione LED `+5V` | `VU` / Alimentatore 5V | — | Alimentare la striscia direttamente dall'alimentatore 5V, non dal regolatore 3.3V |
| Massa (`GND`) | `GND` | — | **Massa comune obbligatoria** tra alimentatore 5V, striscia LED e `GND` della scheda |
| Opzionale RTC DS3231 | `D1` (SCL) / `D2` (SDA) | `GPIO 5 / 4` | Solo se si aggiunge modulo RTC I2C hardware |

> **Nota pin ESP8266:** lo sketch generato include `#define FASTLED_ESP8266_RAW_PIN_ORDER` prima di `#include <FastLED.h>` in modo che `WC_LED_PIN 14` corrisponda esattamente al pin fisico **`D5 (GPIO 14)`** su NodeMCU v3.

---

## Installazione Firmware e Pannello Web su ESP8266

### 1. Librerie richieste in Arduino IDE
Installa dal **Gestore Librerie** di Arduino IDE:
- **FastLED** (di Daniel Garcia)
- **ArduinoJson** (versione **7.x**)
- **ESP8266 Core** (via *Gestore Schede* → `esp8266 by ESP8266 Community`) — `LittleFS`, `ESP8266WiFi`, `ESP8266WebServer`, `ESP8266mDNS`, `ESP8266HTTPUpdateServer` e `ArduinoOTA` sono già inclusi.

### 2. Impostazioni Scheda in Arduino IDE
- **Scheda:** `NodeMCU 1.0 (ESP-12E Module)`
- **Flash Size:** `4MB (FS:1MB OTA:~1019KB)` *(necessario per avere 1 MB per LittleFS + spazio sufficiente per aggiornamenti OTA)*

### 3. Struttura della Cartella dello Sketch
Dalla scheda **Esporta Firmware** dell'app web scarica e posiziona i file in questo modo:

```text
wordclock_lan_ota/
├── wordclock_lan_ota.ino    # Sketch principale (tab "Sketch .ino")
├── wordclock_config.h       # Costanti hardware & JSON default (tab "Header (.h)")
└── data/
    └── index.html           # Pannello locale offline (~17,5 KB, tab "UI Offline (.html)")
```

### 4. Primo Caricamento (via USB)
1. Apri `wordclock_lan_ota.ino` in Arduino IDE, inserisci SSID e password del tuo Wi-Fi 2.4 GHz (e una password OTA personale), quindi carica lo sketch via USB.
2. Chiudi il Monitor Seriale e carica la cartella `data/` su **LittleFS** usando il plugin di upload LittleFS (*ESP8266 LittleFS Data Upload* su Arduino IDE 1.8 oppure *Upload LittleFS to Pico/ESP8266/ESP32* su IDE 2.x).
3. Apri dal browser **`http://wordclock.local`** (oppure l'IP assegnato dal router): vedrai subito il pannello offline `index.html` con tutte le impostazioni e le 6 palette rapide.

*(Se il Wi-Fi domestico non viene trovato entro 12 secondi, la scheda attiva un Access Point di emergenza chiamato **`WordClock-Setup`**).*

---

## Aggiornamenti Firmware via Wi-Fi (OTA)

Una volta effettuato il primo flash via USB, puoi aggiornare il firmware senza collegare cavi in due modi:

### Metodo A — Da Browser (`/update`, consigliato)
1. In Arduino IDE clicca **Sketch → Esporta file binario compilato** (genera un file `.bin` nella cartella dello sketch / `build/`).
2. Vai su **`http://wordclock.local/update`** (o `http://<IP_OROLOGIO>/update`).
3. Nella sezione **Firmware** seleziona il file **`.bin`** appena compilato e premi **Update Firmware**.

> **Attenzione al pulsante `Update FileSystem` in `/update`:** serve esclusivamente per caricare un'immagine binaria completa della partizione LittleFS (`.littlefs.bin`), **non** il singolo file `index.html`.

### Metodo B — Direttamente da Arduino IDE (`ArduinoOTA`)
1. In **Strumenti → Porta** seleziona la porta di rete (`wordclock at <IP>`).
2. Premi **Carica** e inserisci la **Password OTA** impostata nello sketch (`wordclock` di default, modificabile nella sezione *Hardware e Wi-Fi*).

---

## API REST Locali dell'Orologio

L'ESP8266 espone un server HTTP locale sulla porta `80` con header CORS abilitati:

| Metodo & Endpoint | Funzione | Esempio Payload |
| :--- | :--- | :--- |
| `GET /` | Serve `/index.html` da LittleFS (o stato testuale se assente) | — |
| `GET /api/config` | Restituisce l'intera configurazione attiva JSON salvata su `/config.json` | — |
| `POST /api/config` | **Merge parziale o completo** dei campi nel JSON + salvataggio su LittleFS + aggiornamento immediato LED | `{"nightModeEnabled": true}` oppure `{"primaryColor": "#10B981", "brightness": 75}` |
| `POST /api/time` | Imposta manualmente l'orologio di sistema dalla LAN (senza Internet) | `{"epoch": 1765110000}` |
| `GET/POST /update` | Pagina web di aggiornamento binario OTA | File `.bin` |

---

## Integrazione Home Assistant (100% LAN)

Dalla scheda **Esporta Firmware → Home Assistant (.yaml)** puoi copiare la configurazione pronta per `/config/configuration.yaml`:

- **Sensori REST:**
  - `sensor.word_clock_stato` (colore principale + attributi `brightness`, `nightModeEnabled`, `nightBrightness`, `nightColor`, `colorMode`, `scrollMessageText`)
  - `binary_sensor.word_clock_modalita_notte`
- **Switch pronti per la plancia (Dashboard):**
  - `switch.word_clock_modalita_notte`
  - Switch per attivazione messaggio dedicato personalizzato
- **Servizi `rest_command`:**
  - `rest_command.wordclock_set_night_mode`
  - `rest_command.wordclock_set_color`
  - `rest_command.wordclock_set_brightness`
  - `rest_command.wordclock_set_scroll_text`
  - `rest_command.wordclock_sync_time`

> **Consiglio per Home Assistant:** se HA gira in Docker/VM e non risolve i nomi `.local` (mDNS), attiva **IP Statico** nella sezione *Hardware e Wi-Fi* prima di esportare il file YAML.

---

## Precisione dell'Orario: Internet vs 100% Offline

- **Con Internet disponibile:** lo sketch esegue automaticamente `configTime(...)` utilizzando il server primario (es. router LAN) e il backup italiano **`ntp1.inrim.it`** con regola fuso orario `CET-1CEST,M3.5.0,M10.5.0/3` (ora legale automatica). Il riallineamento periodico SNTP elimina ogni deriva.
- **Ottimizzazione anti-jitter FastLED:** nei modi colore statici (`solid`, `gradient-h`, `gradient-diag`, `hourly-shift`), il firmware aggiorna fisicamente la striscia LED **solo quando cambia il minuto** (o su comando HTTP), evitando di bloccare frequentemente gli interrupt dell'ESP8266.
- **Senza Internet (100% isolato in LAN):**
  1. **Automazione oraria Home Assistant:** inclusa in fondo al file YAML esportato (`Word Clock: Mantieni ora esatta in LAN`), invia `rest_command.wordclock_sync_time` ogni ora e all'avvio di HA.
  2. **Server NTP locale:** imposta l'IP di un server NTP su router/NAS/HA in *Ora e Grammatica → Server NTP Primario*.
  3. **Pulsante manuale:** `Sincronizza Ora Locale` dentro `index.html`.

---

## Sicurezza e Privacy prima del Push su GitHub

Questo repository **non contiene** password personali, indirizzi email né chiavi API reali (`.env*` è escluso tramite `.gitignore` e `.env.example` contiene solo segnaposti).

Quando esporti i file generati per pubblicarli su GitHub:
1. Nella scheda **Esporta Firmware** attiva l'opzione **"Nascondi password Wi-Fi / OTA nell'export (sicuro per GitHub pubblico)"** prima di copiare o scaricare `.ino`, `.h` o `.json`: tutte le credenziali vengono sostituite automaticamente con segnaposto (`YOUR_WIFI_SSID`, `YOUR_WIFI_PASSWORD`, `CHANGE_ME_OTA`).
2. Non committare mai file `.env`, `secrets.h`, `*.local.json` o copie di `wordclock_lan_ota.ino` / `config.json` contenenti la tua vera password Wi-Fi o password OTA.
3. Cambia sempre la password predefinita OTA (`wordclock`) prima di esporre o utilizzare il dispositivo su reti condivise.

---

## Sviluppo Locale dello Studio Web

### Prerequisiti
- Node.js 20+ e npm

### Comandi Principali
```bash
# Installa le dipendenze
npm install

# Avvia l'app Studio in sviluppo su http://localhost:3000
npm run dev

# Verifica tipi TypeScript
npm run lint

# Esegui i test unitari del motore logico, griglia e generatori firmware
npx tsx --test src/utils/wordClockEngine.test.ts

# Build di produzione
npm run build
```

### Struttura Principale del Progetto
```text
├── docs/
│   └── screenshots/                             # Screenshot dell'app mostrati nel README
├── index.html
├── metadata.json
├── package.json
├── README.md
└── src/
    ├── App.tsx                                  # Stato principale, persistenza localStorage, bridge HTTP LAN
    ├── types/clock.ts                           # Tipi TypeScript configurazione e valutazione matrice
    ├── utils/
    │   ├── wordClockEngine.ts                   # Logica frasi IT/EN, mapping LED, generatori .ino/.h/.html/.yaml
    │   └── wordClockEngine.test.ts              # Suite unitaria (node:test) su griglia, collisioni e generatori
    └── components/
        ├── ClockMatrixPreview.tsx               # Simulatore hardware interattivo 11x10 + 4 LED
        └── sections/
            ├── AppearanceSection.tsx            # Palette colori, luminosità, retroilluminazione, cornice
            ├── NightSensorSection.tsx           # Modalità notte e curva fotosensore LDR
            ├── TimeGrammarSection.tsx           # Lingua, NTP, fuso orario, grammatica parole
            ├── EventsTextSection.tsx            # Testo scorrevole, ricorrenze e messaggio dedicato
            ├── HardwareWifiSection.tsx          # Scelta scheda, pin LoLin v3, Wi-Fi, IP statico, password OTA
            └── Esp32ExportSection.tsx           # Invio REST LAN e export .ino / .html / .yaml / .h / .json
```
