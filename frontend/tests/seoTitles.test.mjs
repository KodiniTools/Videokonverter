/**
 * Titel und H1 im Roh-HTML: Bings SEO-Prüfung liest nur das ausgelieferte HTML
 * (kein JavaScript). Titel höchstens 65 Zeichen (& als &amp; gezählt), genau eine H1.
 */
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFrontend } from './tokenTestUtils.mjs';

const pages = ['index.html', 'index.en.html', 'converter.html', 'converter.en.html'];
const escapeAmp = (value) => value.replace(/&/g, '&amp;');
const unescape = (value) => value.replace(/&amp;/g, '&');

for (const file of pages) {
  describe(file, () => {
    const html = readFrontend(file);

    it('Titel hat höchstens 65 Zeichen', () => {
      const raw = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '';
      assert.ok(raw.length > 0, 'Titel fehlt');
      assert.ok(escapeAmp(unescape(raw)).length <= 65, `${raw.length} Zeichen: ${raw}`);
    });

    it('enthält genau eine nichtleere H1 im Roh-HTML', () => {
      const h1s = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)];
      assert.equal(h1s.length, 1);
      assert.ok(h1s[0][1].replace(/<[^>]+>/g, '').trim().length > 0);
    });
  });
}

describe('i18n.js: Seitentitel', () => {
  const source = readFrontend('js/i18n.js');
  it('jeder metaTitle hat höchstens 65 Zeichen', () => {
    const titles = [...source.matchAll(/metaTitle(?:Converter)?: '((?:[^'\\]|\\.)*)'/g)].map((m) =>
      JSON.parse(`"${m[1].replace(/\\'/g, "'")}"`)
    );
    assert.ok(titles.length >= 4);
    for (const t of titles) assert.ok(escapeAmp(t).length <= 65, `${t.length} Zeichen: ${t}`);
  });
});
