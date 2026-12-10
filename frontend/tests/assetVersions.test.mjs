/**
 * Cache-Busting: NGINX liefert CSS/JS mit `expires 1y, immutable`. Jede eigene
 * CSS-/JS-Adresse braucht deshalb den aktuellen Inhalts-Hash (?v=…), sonst sehen
 * Besucher nach einem Deploy alte Dateien (z. B. fehlende Texte „sectionFaq“).
 * Behebung bei Fehlschlag: npm run build:en
 */
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFrontend } from './tokenTestUtils.mjs';
import { PAGES, enFileName } from '../../scripts/build-en-pages.mjs';
import { assetReferences, assetVersion } from '../../scripts/assetVersions.mjs';

const FRONTEND = new URL('../', import.meta.url);
const files = PAGES.flatMap((page) => [page.file, enFileName(page.file)]).concat([
  'app/index.html',
  'app/index.en.html',
]);

describe('Asset-Versionen (?v=Inhalts-Hash)', () => {
  for (const file of files) {
    it(`${file}: jede CSS-/JS-Adresse trägt den aktuellen Hash (sonst: npm run build:en)`, () => {
      const refs = assetReferences(readFrontend(file));
      assert.ok(refs.length > 0);
      for (const { relative, version } of refs) {
        assert.equal(version, assetVersion(FRONTEND, relative), `${file}: ${relative}`);
      }
    });
  }
});
