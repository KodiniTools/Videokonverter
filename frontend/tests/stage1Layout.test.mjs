/**
 * Etappe 1: Landingpage unter /videokonverter/, Werkzeug unter /videokonverter/app/.
 * Die alten Werkzeugadressen (converter.html, converter.en.html) bleiben bestehen
 * und liefern dieselbe Oberfläche wie app/index.html bzw. app/index.en.html.
 */
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { contrastRatio, parseBlock, readFrontend } from './tokenTestUtils.mjs';

const landing = readFrontend('index.html');
const converter = readFrontend('converter.html');
const i18nJs = readFrontend('js/i18n.js');

describe('App-Einstiegsdateien', () => {
  it('app/index.html entspricht converter.html (sonst: npm run build:en)', () => {
    assert.equal(readFrontend('app/index.html'), converter);
  });

  it('app/index.en.html entspricht converter.en.html (sonst: npm run build:en)', () => {
    assert.equal(readFrontend('app/index.en.html'), readFrontend('converter.en.html'));
  });

  it('lädt Skripte und Styles nur über absolute Pfade (funktioniert unter /app/)', () => {
    const relative = converter.match(/\s(?:src|href)="(?!\/|https?:|#|mailto:)[^"]+"/g) ?? [];
    assert.deepEqual(relative, []);
  });
});

describe('Interne Navigation', () => {
  for (const [name, source, current] of [
    ['Landingpage', landing, '/videokonverter/'],
    ['Werkzeug', converter, '/videokonverter/app/'],
  ]) {
    it(`${name} verlinkt Startseite und Konverter`, () => {
      const nav = source.match(/<nav class="video-section-nav"[\s\S]*?<\/nav>/)?.[0] ?? '';
      assert.match(nav, /href="\/videokonverter\/"/);
      assert.match(nav, /href="\/videokonverter\/app\/"/);
      assert.match(nav, new RegExp(`href="${current.replace(/\//g, '\\/')}" aria-current="page"`));
    });
  }

  it('Startbutton führt zur App', () => {
    assert.match(landing, /<a href="\/videokonverter\/app\/" class="hero-cta">/);
  });
});

describe('Titelbild', () => {
  it('ist ein WebP mit 1120 × 630 px', () => {
    const buf = readFileSync(new URL('../images/video-konverter-hero.webp', import.meta.url));
    assert.equal(buf.toString('ascii', 0, 4), 'RIFF');
    assert.equal(buf.toString('ascii', 8, 12), 'WEBP');
    const chunk = buf.toString('ascii', 12, 16);
    let width;
    let height;
    if (chunk === 'VP8X') {
      width = 1 + buf.readUIntLE(24, 3);
      height = 1 + buf.readUIntLE(27, 3);
    } else if (chunk === 'VP8 ') {
      width = buf.readUInt16LE(26) & 0x3fff;
      height = buf.readUInt16LE(28) & 0x3fff;
    } else {
      const bits = buf.readUInt32LE(21);
      width = (bits & 0x3fff) + 1;
      height = ((bits >> 14) & 0x3fff) + 1;
    }
    assert.deepEqual([width, height], [1120, 630]);
    assert.match(
      landing,
      /src="\/videokonverter\/images\/video-konverter-hero\.webp"\s+width="1120" height="630"/
    );
  });
});

describe('Übersetzungen', () => {
  const keys = [
    ...new Set(
      [landing, converter].flatMap((s) =>
        [...s.matchAll(/data-i18n(?:-alt|-title)?="([^"]+)"/g)].map((m) => m[1])
      )
    ),
  ];
  for (const locale of ['de', 'en']) {
    it(`alle verwendeten Schlüssel existieren in ${locale}`, () => {
      const block =
        i18nJs.match(new RegExp(`\\n\\s{4}${locale}: \\{([\\s\\S]*?)\\n\\s{4}\\}`))?.[1] ?? '';
      const missing = keys.filter((k) => !new RegExp(`\\b${k}:`).test(block));
      assert.deepEqual(missing, []);
    });
  }
});

describe('Etappe 2: Werkzeugkopf', () => {
  for (const [name, source] of [
    ['Landingpage', landing],
    ['Werkzeug', converter],
  ]) {
    it(`${name} hat den gemeinsamen Kopf mit verstecktem Theme-Schalter`, () => {
      const header =
        source.match(/<header class="video-section-header">[\s\S]*?<\/header>/)?.[0] ?? '';
      assert.match(header, /<nav class="video-section-nav" aria-labelledby="video-section-name">/);
      assert.match(
        header,
        /<button class="video-theme-button" id="video-theme-button" type="button" hidden>/
      );
      assert.match(
        source,
        /<link rel="stylesheet" href="\/videokonverter\/css\/kodini-header-stage2\.css(?:\?v=\w+)?" \/>/
      );
    });

    it(`${name} lädt kodini-header.js nach i18n.js`, () => {
      const i18n = source.indexOf('/videokonverter/js/i18n.js');
      const header = source.indexOf('/videokonverter/js/kodini-header.js');
      assert.ok(i18n > -1 && header > i18n);
    });
  }
});

describe('Etappe 3: Bedienelemente', () => {
  const css = readFrontend('css/kodini-controls-stage3.css');
  const converterJs = readFrontend('js/converter.js');

  it('nur das Werkzeug lädt die Stylesheets aus Etappe 3 und 4', () => {
    for (const file of ['kodini-controls-stage3.css', 'kodini-workspace-stage4.css']) {
      assert.match(converter, new RegExp(`href="/videokonverter/css/${file.replace('.', '\\.')}(?:\\?v=\\w+)?"`));
      assert.doesNotMatch(landing, new RegExp(file.replace('.', '\\.')));
    }
  });

  it('Konvertieren und Herunterladen sind hellgold (Tokens --btn-gold-*)', () => {
    const rule =
      css.match(/\.converter-page :is\(\.btn-convert, \.btn-download\) \{([^}]*)\}/)?.[1] ?? '';
    assert.match(rule, /background-image: var\(--btn-gold-bg\);/);
    assert.match(rule, /color: var\(--btn-gold-text\);/);
    assert.match(rule, /text-shadow: var\(--btn-gold-contour\);/);
    const hover =
      css.match(
        /\.converter-page :is\(\.btn-convert, \.btn-download\):hover:not\(:disabled\) \{([^}]*)\}/
      )?.[1] ?? '';
    assert.match(hover, /background-image: var\(--btn-gold-bg-hover\);/);
  });

  it('Jetzt starten ist hellgold, auch im Hover, und mindestens 44 px hoch', () => {
    const layout = readFrontend('css/kodini-layout-stage1.css');
    const rule = layout.match(/\.landing \.hero-cta \{([^}]*)\}/)?.[1] ?? '';
    assert.match(rule, /background-image: var\(--btn-gold-bg\);/);
    assert.match(rule, /color: var\(--btn-gold-text\);/);
    assert.match(rule, /min-height: max\(44px,/);
    assert.match(
      layout,
      /\.landing \.hero-cta:hover \{[^}]*background-image: var\(--btn-gold-bg-hover\);/
    );
  });

  it('aktive Sprache der globalen Navigation ist hellgold, Schrift schlägt die Partial-Farbe', () => {
    const header = readFrontend('css/kodini-header-stage2.css');
    const sel = 'html body > nav.global-nav:not(#kt-lang) :is(.global-nav-lang-btn, #kt-lang)';
    const esc = sel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const rule = header.match(new RegExp(`${esc}\\.active \\{([^}]*)\\}`))?.[1] ?? '';
    assert.match(rule, /background-image: var\(--btn-gold-bg\) !important;/);
    assert.match(rule, /color: var\(--btn-gold-text\) !important;/);
    assert.match(rule, /text-shadow: var\(--btn-gold-contour\) !important;/);
    assert.match(
      header,
      new RegExp(`${esc}\\.active:hover \\{[^}]*background-image: var\\(--btn-gold-bg-hover\\) !important;`)
    );
  });

  describe('Hellgold-Tokens (Werte wie Kodinitools-Home #568)', () => {
    const layout = readFrontend('css/kodini-layout-stage1.css');
    const dark = parseBlock(layout, ':root');
    const light = { ...dark, ...parseBlock(layout, "[data-theme='light']") };
    const stops = (t) =>
      ['', 'hover-', 'active-'].flatMap((k) => [1, 2, 3].map((i) => t[`--btn-gold-${k}${i}`]));

    it('Verläufe: 180deg, drei Stufen, in beiden Themes deklariert', () => {
      for (const block of [dark, parseBlock(layout, "[data-theme='light']")]) {
        for (const name of ['--btn-gold-bg', '--btn-gold-bg-hover', '--btn-gold-bg-active']) {
          assert.match(block[name] ?? '', /^linear-gradient\(\s*180deg, var\(--btn-gold-/, name);
        }
      }
    });

    it('dunkel: Schrift #2a1a04 auf jeder Goldstufe >= 6,8:1', () => {
      assert.equal(dark['--btn-gold-text'], '#2a1a04');
      assert.equal(dark['--btn-gold-contour'], 'none');
      for (const hex of stops(dark)) {
        assert.ok(contrastRatio('#2a1a04', hex) >= 6.8, `${hex}: ${contrastRatio('#2a1a04', hex)}`);
      }
    });

    it('hell: weisse Schrift mit 1-px-Kontur #2a1a04, Kontur >= 6,8:1, Weiss zu Kontur >= 16,8:1', () => {
      assert.equal(light['--btn-gold-text'], '#ffffff');
      assert.equal(light['--btn-gold-ink'], '#2a1a04');
      assert.equal(light['--btn-gold-contour'].match(/1px|-1px|0 /g)?.length >= 8, true);
      for (const hex of stops(light)) {
        assert.ok(contrastRatio('#2a1a04', hex) >= 6.8, `${hex}: ${contrastRatio('#2a1a04', hex)}`);
      }
      assert.ok(contrastRatio('#ffffff', '#2a1a04') >= 16.8);
    });

    it('hell: Rahmen #7a5218 hebt die Fläche ab (>= 6,3:1, WCAG 1.4.11)', () => {
      assert.equal(light['--btn-gold-border'], '#7a5218');
      for (const page of ['#f6f5f1', '#ffffff', '#fdfcfa']) {
        assert.ok(contrastRatio('#7a5218', page) >= 6.3, page);
      }
    });

    it('Fokusring >= 3:1 zur Seite (hell #0058a0, dunkel #f1deba)', () => {
      assert.ok(contrastRatio(light['--btn-gold-focus'], '#f6f5f1') >= 3);
      assert.ok(contrastRatio(dark['--btn-gold-focus'], '#0a1324') >= 3);
      assert.ok(contrastRatio(dark['--btn-gold-focus'], '#151a22') >= 3);
    });

    it('keine Dunkelgold-Tokens mehr (--video-gold*)', () => {
      for (const file of ['kodini-layout-stage1.css', 'kodini-header-stage2.css', 'kodini-controls-stage3.css', 'kodini-console-stage6.css']) {
        assert.doesNotMatch(readFrontend(`css/${file}`), /--video-gold|#9c6c26|#4a2f0a/, file);
      }
    });
  });

  it('aktive Auswahl ist golden unterstrichen, Drag-over golden hervorgehoben', () => {
    assert.match(
      css,
      /\.format-buttons button\.active \{[^}]*box-shadow: inset 0 -2px var\(--video-highlight\);/
    );
    assert.match(css, /\.drop-zone\.drag-over \{[^}]*border-color: var\(--video-highlight\);/);
  });

  it('Buttons: mindestens 44 px hoch und sichtbarer Tastaturfokus', () => {
    assert.match(css, /min-height: max\(44px, var\(--ds-control-md\)\);/);
    assert.match(css, /button:focus-visible \{[^}]*outline: 2px solid var\(--video-highlight\);/);
  });

  it('Auswahlbuttons melden ihren Zustand (aria-pressed) und behalten den Fokus', () => {
    assert.equal((converterJs.match(/setAttribute\('aria-pressed'/g) ?? []).length, 2);
    assert.match(converterJs, /refocusSelection\(jobId, 'data-format', format\)/);
    assert.match(converterJs, /refocusSelection\(jobId, 'data-quality', quality\)/);
  });
});

describe('Etappe 4: Arbeitsbereich', () => {
  const css = readFrontend('css/kodini-workspace-stage4.css');

  it('Upload und Warteschlange teilen sich eine Breite', () => {
    assert.match(
      css,
      /:is\(\.uploader-container, \.conversion-queue\) \{[^}]*max-width: var\(--video-workspace-width\);/
    );
  });

  it('lange Dateinamen brechen um', () => {
    assert.match(css, /\.file-name \{[^}]*white-space: normal;[^}]*overflow-wrap: anywhere;/);
  });

  it('Fortschrittsbalken ist 8 px hoch', () => {
    assert.match(css, /\.progress-bar \{[^}]*height: 8px;/);
  });
});

describe('Etappe 5: Abschlussprüfung', () => {
  it('Dateiauswahl ist ein per Tastatur erreichbarer Button', () => {
    assert.match(
      converter,
      /<button id="upload-button" class="upload-button" type="button" aria-labelledby="drop-zone-title">/
    );
    assert.match(
      readFrontend('css/kodini-controls-stage3.css'),
      /\.upload-button:focus-visible \{[^}]*outline: 2px solid/
    );
  });

  it('Warteschlange erzwingt eine schrumpfbare Spalte (lange Dateinamen)', () => {
    assert.match(
      readFrontend('css/kodini-workspace-stage4.css'),
      /\.queue-list \{[^}]*grid-template-columns: minmax\(0, 1fr\);/
    );
  });

  it('Teilen-Metadaten nutzen Titel und Beschreibung der jeweiligen Seite', () => {
    for (const name of ['ogTitle', 'twTitle']) {
      assert.match(
        i18nJs,
        new RegExp(`${name}\\) ${name}\\.setAttribute\\('content', pageTitle\\)`)
      );
    }
    for (const name of ['ogDesc', 'twDesc']) {
      assert.match(
        i18nJs,
        new RegExp(`${name}\\) ${name}\\.setAttribute\\('content', pageDescription\\)`)
      );
    }
    assert.match(i18nJs, /og:locale:alternate/);
  });
});

describe('Texte zur Verarbeitung', () => {
  it('behauptet keine Konvertierung im Browser (läuft auf dem Server)', () => {
    for (const [name, source] of [
      ['index.html', landing],
      ['converter.html', converter],
      ['js/i18n.js', i18nJs],
    ]) {
      assert.doesNotMatch(source, /im Browser|in (?:your|the) browser/i, name);
    }
    assert.match(i18nJs, /heroSubtitle: '[^']*auf unserem Server/);
    assert.match(i18nJs, /heroSubtitle: '[^']*on our server/);
  });
});

describe('Zweifarbiger Titel', () => {
  const layout = readFrontend('css/kodini-layout-stage1.css');
  const tokens = readFrontend('css/tokens-v2.css');
  const luminance = (hex) => {
    const [r, g, b] = hex.match(/\w\w/g).map((c) => {
      const v = parseInt(c, 16) / 255;
      return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const ratio = (a, b) => {
    const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
  };
  const block = (selector) =>
    layout.match(new RegExp(`(?:^|\\n)${selector} \\{([^}]*)\\}`))?.[1] ?? '';
  const value = (css, name) => css.match(new RegExp(`${name}: (#[0-9a-f]{6});`, 'i'))?.[1];
  const surfaces = [...tokens.matchAll(/--ds-surface-0: (#[0-9a-f]{6});/gi)].map((m) => m[1]);

  it('Landingpage-Titel besteht aus Hauptteil und Akzent mit Übersetzungen', () => {
    assert.match(
      landing,
      /<h1 class="hero-title"><span class="hero-title-main" data-i18n="heroTitleMain">Video konvertieren<\/span> <span class="hero-title-accent" data-i18n="heroTitleAccent">online<\/span><\/h1>/
    );
  });

  it('Farben laut Vorgabe: Hell #775115/#0058a0, Dunkel #e6bc76/#48a0d8', () => {
    const dark = block('\\.landing');
    const light = block("\\[data-theme='light'\\] \\.landing");
    assert.equal(value(dark, '--video-title-gold'), '#e6bc76');
    assert.equal(value(dark, '--video-title-blue'), '#48a0d8');
    assert.equal(value(light, '--video-title-gold'), '#775115');
    assert.equal(value(light, '--video-title-blue'), '#0058a0');
  });

  it('Titelfarben erreichen WCAG AA für grosse Schrift (3:1) auf der Seitenfläche', () => {
    assert.ok(surfaces.length >= 2);
    const [darkSurface] = surfaces;
    const lightSurface = surfaces.at(-1);
    for (const hex of ['#e6bc76', '#48a0d8'])
      assert.ok(ratio(hex, darkSurface) >= 3, `${hex} auf ${darkSurface}`);
    for (const hex of ['#775115', '#0058a0'])
      assert.ok(ratio(hex, lightSurface) >= 3, `${hex} auf ${lightSurface}`);
  });
});
