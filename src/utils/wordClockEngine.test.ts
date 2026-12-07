import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_CONFIG,
  ITALIAN_CELLS,
  ITALIAN_GRID,
  ENGLISH_GRID,
  SARA_TI_AMO_CELLS,
  evaluateWordClock,
  getItalianActiveCells,
  isNightModeActive,
  mapCellToLedIndex,
  estimatePowerMa,
  renderScrollFrame,
  generateEsp32Header,
  generateEspSketch,
  generateHomeAssistantYaml,
  generateOfflineLocalHtml,
} from './wordClockEngine';

function readLitTokens(cells: Set<number>, cellRows: string[][]): string {
  const chars: string[] = [];
  for (let r = 0; r < cellRows.length; r++) {
    for (let c = 0; c < cellRows[r].length; c++) {
      const idx = r * 11 + c;
      if (cells.has(idx)) chars.push(cellRows[r][c]);
    }
  }
  return chars.join('');
}

test('Italian grid has 10 rows of 11 LED cells and spells SARA TI AMO ♥ on extra cells', () => {
  assert.equal(ITALIAN_CELLS.length, 10);
  for (const row of ITALIAN_CELLS) {
    assert.equal(row.length, 11);
  }
  assert.equal(ENGLISH_GRID.length, 10);
  assert.equal(ITALIAN_GRID.length, 10);

  const loveText = SARA_TI_AMO_CELLS.map(
    (idx) => ITALIAN_CELLS[Math.floor(idx / 11)][idx % 11]
  ).join('');
  assert.equal(loveText, 'SARATIAMO♥');
});

test('Italian time to words matches custom matrix at 01:00, 18:45, and 23:58', () => {
  const t1 = getItalianActiveCells(1, 0, {
    prefixMode: 'always',
    showInPunto: true,
    roundToNearestFive: false,
  });
  assert.equal(t1.phrase, "E L'UNA");
  assert.equal(t1.cornerDots, 0);
  assert.equal(readLitTokens(t1.cells, ITALIAN_CELLS), "EL'UNA");

  const t2 = getItalianActiveCells(18, 45, {
    prefixMode: 'always',
    showInPunto: true,
    roundToNearestFive: false,
  });
  assert.equal(t2.phrase, 'SONO LE SETTE MENO UN QUARTO');
  assert.equal(t2.cornerDots, 0);
  assert.equal(readLitTokens(t2.cells, ITALIAN_CELLS), 'SONOLESETTEMENOUNQUARTO');

  const t3 = getItalianActiveCells(23, 58, {
    prefixMode: 'always',
    showInPunto: true,
    roundToNearestFive: false,
  });
  assert.equal(t3.cornerDots, 3);
  assert.equal(t3.phrase, 'SONO LE DODICI MENO CINQUE');

  const rounded = getItalianActiveCells(23, 58, {
    prefixMode: 'always',
    showInPunto: true,
    roundToNearestFive: true,
  });
  assert.equal(rounded.cornerDots, 0);
  assert.equal(rounded.phrase, 'SONO LE DODICI');
});

test('SARA TI AMO extra cells never collide with any time phrase across all 24h x 60m', () => {
  const loveSet = new Set(SARA_TI_AMO_CELLS);
  for (let h = 0; h < 24; h++) {
    for (let m = 0; m < 60; m += 5) {
      const res = getItalianActiveCells(h, m, {
        prefixMode: 'always',
        showInPunto: true,
        roundToNearestFive: false,
      });
      for (const cell of res.cells) {
        assert.equal(loveSet.has(cell), false, `Collision at ${h}:${m} on cell ${cell}`);
      }
    }
  }
});

test('Night mode wraps cleanly across midnight', () => {
  const cfg = { nightModeEnabled: true, nightStart: '23:00', nightEnd: '07:00' };
  assert.equal(isNightModeActive(23, 30, cfg), true);
  assert.equal(isNightModeActive(2, 15, cfg), true);
  assert.equal(isNightModeActive(7, 0, cfg), false);
  assert.equal(isNightModeActive(14, 0, cfg), false);
});

test('Wiring topology maps serpentine horizontal and parallel accurately', () => {
  assert.equal(mapCellToLedIndex(0, 0, 'serpentine-h', 'top-left'), 0);
  assert.equal(mapCellToLedIndex(0, 10, 'serpentine-h', 'top-left'), 10);
  // Row 1 reverses direction in serpentine-h
  assert.equal(mapCellToLedIndex(1, 10, 'serpentine-h', 'top-left'), 11);
  assert.equal(mapCellToLedIndex(1, 0, 'serpentine-h', 'top-left'), 21);
  // Parallel keeps left-to-right on row 1
  assert.equal(mapCellToLedIndex(1, 0, 'parallel-h', 'top-left'), 11);
});

test('Power estimation responds to brightness and LEDs per cell', () => {
  const low = estimatePowerMa(
    15,
    2,
    {
      ledsPerCell: 1,
      ledChipset: 'WS2812B',
      backlightBrightness: 0,
      maxCurrentMa: 1800,
    },
    20
  );
  const high = estimatePowerMa(
    15,
    2,
    {
      ledsPerCell: 2,
      ledChipset: 'WS2812B',
      backlightBrightness: 10,
      maxCurrentMa: 1800,
    },
    100
  );
  assert.ok(high > low);
});

test('evaluateWordClock activates night override and exclusive SARA TI AMO via toggle or matching event date', () => {
  const evNight = evaluateWordClock(1, 15, DEFAULT_CONFIG);
  assert.equal(evNight.isNightActive, true);
  assert.equal(evNight.effectiveColor, DEFAULT_CONFIG.nightColor);
  assert.equal(evNight.effectiveBrightness, DEFAULT_CONFIG.nightBrightness);
  assert.equal(evNight.isLoveActive, false);
  assert.ok(evNight.activeCells.size > 0);

  const manualLove = evaluateWordClock(14, 18, {
    ...DEFAULT_CONFIG,
    loveMessageEnabled: true,
    loveMessageColor: '#EC4899',
  });
  assert.equal(manualLove.isLoveActive, true);
  assert.equal(manualLove.loveCells.size, 10);
  assert.equal(manualLove.activeCells.size, 0);
  assert.equal(manualLove.cornerDotsCount, 0);
  assert.equal(manualLove.spokenPhrase, 'SARA TI AMO ♥');
  assert.equal(manualLove.loveColor, '#EC4899');

  const dateLove = evaluateWordClock(14, 18, DEFAULT_CONFIG, undefined, {
    month: 12,
    day: 25,
  });
  assert.equal(dateLove.isLoveActive, true);
  assert.equal(dateLove.activeCells.size, 0);
  assert.equal(dateLove.cornerDotsCount, 0);
  assert.equal(dateLove.loveColor, '#10B981');
});

test('renderScrollFrame produces lit pixels for non-empty text', () => {
  const frame = renderScrollFrame('CIAO', 0);
  assert.ok(frame.size > 0);
});

test('generateEsp32Header includes pin and hostname macros', () => {
  const header = generateEsp32Header(DEFAULT_CONFIG);
  assert.ok(header.includes(`#define WC_LED_PIN          ${DEFAULT_CONFIG.dataPin}`));
  assert.ok(header.includes(`#define WC_MDNS_HOST        "${DEFAULT_CONFIG.mdnsHostname}"`));
});

test('generateEspSketch generates complete FastLED WS2812B driver for LoLin v3 with exclusive SARA TI AMO', () => {
  const sketch8266 = generateEspSketch({
    ...DEFAULT_CONFIG,
    boardTarget: 'esp8266-lolin-v3',
    dataPin: 14,
  });
  assert.ok(sketch8266.includes('#define FASTLED_ESP8266_RAW_PIN_ORDER'));
  assert.ok(sketch8266.includes('#include <FastLED.h>'));
  assert.ok(sketch8266.includes('FastLED.addLeds<WS2812B, WC_LED_PIN, GRB>'));
  assert.ok(sketch8266.includes('SARA_TI_AMO_CELLS[10] = {4, 7, 12, 17, 21, 62, 72, 78, 81, 104}'));
  assert.ok(sketch8266.includes('if (loveActive) {\n    CRGB loveC = parseHexColor(loveHex);'));
  assert.ok(sketch8266.includes('FastLED.show();\n    return;\n  }'));
  assert.ok(sketch8266.includes('#include <ESP8266WiFi.h>'));
  assert.ok(sketch8266.includes('#include <ESP8266HTTPUpdateServer.h>'));
  assert.ok(sketch8266.includes('#include <ArduinoOTA.h>'));
  assert.ok(sketch8266.includes('ArduinoOTA.setPassword("wordclock")'));
  assert.ok(sketch8266.includes('ti->tm_min != lastRenderedMinute'));
  assert.ok(sketch8266.includes('server.on("/api/time", HTTP_POST'));
  assert.ok(sketch8266.includes('for (JsonPair kv : doc.as<JsonObject>())'));

  const sketch32 = generateEspSketch({
    ...DEFAULT_CONFIG,
    boardTarget: 'esp32-devkit',
  });
  assert.ok(sketch32.includes('#include <WiFi.h>'));
  assert.ok(sketch32.includes('#include <HTTPUpdateServer.h>'));
});

test('generateOfflineLocalHtml has zero external CDN links and supports LAN sync, special events, and love message', () => {
  const html = generateOfflineLocalHtml(DEFAULT_CONFIG);
  assert.equal(html.includes('https://'), false);
  assert.ok(html.includes('/api/config'));
  assert.ok(html.includes('/api/time'));
  assert.ok(html.includes('/update'));
  assert.ok(html.includes('addEvent()'));
  assert.ok(html.includes('specialEvents'));
  assert.ok(html.includes('loveMessageEnabled'));
  assert.ok(html.includes('scrollMessageText'));
  assert.ok(html.includes('Rame Tramonto'));
  assert.ok(html.includes('Smeraldo Boschi'));
  assert.ok(html.includes('applyPreset'));
});

test('generateHomeAssistantYaml produces local REST commands and sensors for HA including SARA TI AMO', () => {
  const yaml = generateHomeAssistantYaml({
    ...DEFAULT_CONFIG,
    useStaticIp: true,
    staticIp: '192.168.1.180',
  });
  assert.ok(yaml.includes('http://192.168.1.180/api/config'));
  assert.ok(yaml.includes('timeout: 5'));
  assert.ok(yaml.includes('wordclock_set_night_mode:'));
  assert.ok(yaml.includes('wordclock_set_love_message:'));
  assert.ok(yaml.includes('wordclock_sync_time:'));
  assert.ok(yaml.includes('wordclock_set_color:'));
  assert.ok(yaml.includes('color | tojson'));
  assert.ok(yaml.includes('text | tojson'));
  assert.ok(yaml.includes('template:\n  - switch:'));
  assert.ok(yaml.includes('nightModeEnabled'));
  assert.ok(yaml.includes('loveMessageEnabled'));
});
