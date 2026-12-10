/**
 * Verständliche Fehlermeldungen (statt HTTP-Codes und „Conversion failed with code …“)
 * und Abbruch des Uploads mit „Entfernen“.
 */
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFrontend } from './tokenTestUtils.mjs';

const i18nJs = readFrontend('js/i18n.js');
const converterJs = readFrontend('js/converter.js');
const enStart = i18nJs.search(/\n\s*en:\s*\{/);
const de = i18nJs.slice(0, enStart);
const en = i18nJs.slice(enStart);
const KEYS = ['rateLimited', 'serverFull', 'uploadExpired', 'conversionFailedFile', 'conversionTimeout'];

describe('Fehlermeldungen', () => {
  for (const key of KEYS) {
    it(`${key} gibt es auf Deutsch und Englisch und wird verwendet`, () => {
      assert.match(de, new RegExp(`\\n\\s*${key}:`));
      assert.match(en, new RegExp(`\\n\\s*${key}:`));
      assert.match(converterJs, new RegExp(`'${key}'`));
    });
  }

  it('ordnet 413, 429 und 507 eigenen Meldungen zu', () => {
    assert.match(converterJs, /case 413: return 'fileTooLarge'/);
    assert.match(converterJs, /case 429: return 'rateLimited'/);
    assert.match(converterJs, /case 507: return 'serverFull'/);
  });

  it('zeigt keine technischen Servermeldungen an', () => {
    assert.doesNotMatch(converterJs, /job\.error = update\.error/);
  });

  it('„Entfernen“ bricht einen laufenden Upload ab', () => {
    assert.match(converterJs, /job\.xhr\.abort\(\)/);
    assert.match(converterJs, /if \(job\.removed\) return;/);
  });
});
