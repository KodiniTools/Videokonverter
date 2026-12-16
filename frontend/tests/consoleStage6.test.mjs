/**
 * Etappe 6: Konverter und FAQ im Konsolen-Look (Muster aus dem Bildkonverter),
 * FAQ-Unterseite unter /videokonverter/faq/ in der Bereichs-Navigation.
 */
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { contrastRatio, readFrontend, stripComments } from './tokenTestUtils.mjs';
import { PAGES } from '../../scripts/build-en-pages.mjs';

const css = stripComments(readFrontend('css/kodini-console-stage6.css'));
const faq = readFrontend('faq/index.html');
const i18nJs = readFrontend('js/i18n.js');
const NAV_PAGES = ['index.html', 'converter.html', 'app/index.html', 'faq/index.html'];

describe('FAQ in der Bereichs-Navigation', () => {
  for (const file of NAV_PAGES) {
    it(`${file} verlinkt /videokonverter/faq/ genau einmal in der Bereichs-Navigation`, () => {
      const nav = readFrontend(file).match(/<nav class="video-section-nav"[\s\S]*?<\/nav>/)?.[0] ?? '';
      assert.equal(nav.match(/href="\/videokonverter\/faq\/"/g)?.length, 1);
      assert.match(nav, /data-i18n="sectionFaq"/);
    });
  }

  it('nur die FAQ-Seite markiert den FAQ-Link als aktuelle Seite', () => {
    assert.match(faq, /href="\/videokonverter\/faq\/" aria-current="page"/);
    for (const file of ['index.html', 'converter.html']) {
      assert.doesNotMatch(readFrontend(file), /faq\/" aria-current/);
    }
  });
});

describe('FAQ-Seite', () => {
  it('ist für die englische Fassung registriert', () => {
    assert.ok(PAGES.some((page) => page.file === 'faq/index.html'));
  });

  it('jeder data-i18n-Schlüssel existiert auf Deutsch und Englisch', () => {
    const keys = [...faq.matchAll(/data-i18n="([^"]+)"/g)].map((m) => m[1]);
    const en = i18nJs.slice(i18nJs.search(/\n\s*en:\s*\{/));
    const de = i18nJs.slice(0, i18nJs.search(/\n\s*en:\s*\{/));
    for (const key of new Set(keys)) {
      assert.match(de, new RegExp(`\\n\\s*${key}:`), `de.${key}`);
      assert.match(en, new RegExp(`\\n\\s*${key}:`), `en.${key}`);
    }
  });

  it('hat genau eine h1 und Gruppen-Überschriften als h2', () => {
    assert.equal(faq.match(/<h1\b/g)?.length, 1);
    assert.equal(faq.match(/<h2\b/g)?.length, 3);
  });

  it('enthält gültiges FAQPage-JSON-LD', () => {
    const json = faq.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
    const data = JSON.parse(json ?? '');
    assert.equal(data['@type'], 'FAQPage');
    assert.ok(data.mainEntity.length >= 4);
  });

  it('nennt als Löschfrist die von Kodini festgelegte Frist (spätestens 2 Stunden)', () => {
    assert.match(i18nJs, /spätestens 2 Stunden nach der Verarbeitung/);
    assert.doesNotMatch(i18nJs, /12 Stunden|12 hours/);
    assert.doesNotMatch(faq, /sofort gelöscht/i);
  });

  it('spricht die Nutzer auf Deutsch mit „du“ an', () => {
    const de = i18nJs.slice(0, i18nJs.search(/\n\s*en:\s*\{/));
    assert.doesNotMatch(de, /\b(Sie|Ihr|Ihre|Ihnen)\b/);
  });

  it('nennt als Zielformate nur, was der Konverter anbietet (kein FLV/WMV)', () => {
    const answer = i18nJs.match(/faqFormatsAnswer: '([^']*)'/)?.[1] ?? '';
    assert.match(answer, /Umwandeln kannst du in MP4, WebM, AVI, MOV, MKV und TS\./);
  });
});

describe('Konsolen-CSS', () => {
  it('jede Regel ist auf Konverter, FAQ, Startseiten-CTA oder Bereichs-Navigation begrenzt', () => {
    const selectors = [...css.replace(/@media[^{]*\{/g, '').matchAll(/([^{}]+)\{[^{}]*\}/g)]
      .map((m) => m[1].trim())
      .filter(Boolean);
    assert.ok(selectors.length > 20);
    for (const selector of selectors) {
      assert.match(
        selector,
        /\.converter-page|\.faq-page|\.landing \.hero-cta|\.video-section-nav|\.video-console-head/,
        selector
      );
    }
  });

  it('verzichtet auf teure Effekte (Performance-Regeln)', () => {
    assert.doesNotMatch(css, /backdrop-filter|background-attachment:\s*fixed|filter:\s*blur/);
  });

  it('Goldknöpfe nutzen die zentralen Hellgold-Tokens (Kontur hell aus --btn-gold-contour)', () => {
    assert.match(css, /--eq-knob-gold: var\(--btn-gold-bg\);/);
    assert.match(css, /--eq-knob-pressed: var\(--btn-gold-bg-active\);/);
    assert.match(css, /--eq-on-knob: var\(--btn-gold-text\);/);
    assert.match(css, /--eq-knob-contour: var\(--btn-gold-contour\);/);
    assert.doesNotMatch(css, /-webkit-text-stroke: 2px #4a2f0a/);
  });

  it('Goldknöpfe: Fokusring 3 px, Gedrückt, Deaktiviert und Kontrastmodus', () => {
    assert.match(css, /\):focus-visible \{\s*outline: 3px solid var\(--btn-gold-focus\);\s*outline-offset: 3px;/);
    assert.match(css, /\):active:not\(:disabled\) \{\s*background: var\(--btn-gold-bg-active\);/);
    assert.match(css, /\):disabled \{[^}]*background: var\(--btn-gold-disabled-bg\);/);
    const forced = css.slice(css.indexOf('@media (forced-colors: active)'));
    assert.match(forced, /border-color: ButtonText;\s*text-shadow: none;/);
  });

  it('keine dunklen Titelplatten oder Titelleisten', () => {
    assert.doesNotMatch(css, /--eq-titlebar-bg|#2c3038/);
  });

  it('geprüfte Farbpaare erreichen WCAG AA', () => {
    const pairs = [
      ['#14213a', '#ffffff', 4.5], // Überschrift: Kontur zu weisser Schrift (hell)
      ['#14213a', '#dcdee2', 4.5], // Überschrift: Kontur zu dunkelster Stelle der Metallplatte (hell)
      ['#2a1a04', '#cc9e5c', 4.5], // Kontur bzw. Schrift zu dunkelster Gold-Stufe (gedrückt)
      ['#2a1a04', '#f7e8c9', 4.5], // Kontur zu hellster Gold-Stufe (hell)
      ['#7a5218', '#dcdee2', 3], // Rahmen FAQ-Knopf zur Metallplatte (hell, dunkelste Stelle)
      ['#126536', '#ece9e1', 4.5], // Status „Fertig“ (hell)
      ['#0f5aa8', '#d3d7de', 3], // Fortschritt zu Schiene (hell)
      ['#6aaef5', '#2a2e36', 3], // Fortschritt zu Schiene (dunkel)
    ];
    for (const [fg, bg, min] of pairs) {
      assert.ok(contrastRatio(fg, bg) >= min, `${fg} auf ${bg}: ${contrastRatio(fg, bg)}`);
    }
  });
});

describe('Bereichskopf', () => {
  it('blendet den Bereichsnamen nur sichtbar aus (bleibt Name der Navigation)', () => {
    const header = stripComments(readFrontend('css/kodini-header-stage2.css'));
    const rule = header.match(/\.video-section-name \{([^}]*)\}/)?.[1] ?? '';
    assert.match(rule, /position: absolute;/);
    assert.match(rule, /clip-path: inset\(50%\);/);
    assert.doesNotMatch(rule, /display: none/);
  });
});
