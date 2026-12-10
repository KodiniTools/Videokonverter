// Hängt an jede eigene CSS- und JS-Adresse (/videokonverter/css|js/…) einen
// Inhalts-Hash an (?v=…). NGINX liefert diese Dateien mit `expires 1y` und
// `immutable` aus; ohne Versions-Parameter behalten Browser nach einem Deploy die
// alte Datei (Folge: neue i18n-Schlüssel fehlen, Seiten zeigen z. B. „sectionFaq“).
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const ASSET_PATTERN = /(["'])\/videokonverter\/((?:css|js)\/[\w.-]+\.(?:css|js))(?:\?v=[\w-]*)?\1/g;

/**
 * Kurzer Hash des Dateiinhalts.
 * @param {URL} frontendDir
 * @param {string} relative z. B. `js/i18n.js`
 */
export function assetVersion(frontendDir, relative) {
  const content = readFileSync(new URL(relative, frontendDir));
  return createHash('sha256').update(content).digest('hex').slice(0, 10);
}

/**
 * Setzt in `html` an jeder eigenen CSS-/JS-Adresse den aktuellen ?v=-Hash.
 * @param {string} html
 * @param {URL} frontendDir
 * @returns {string}
 */
export function stampAssets(html, frontendDir) {
  return html.replace(
    ASSET_PATTERN,
    (_m, quote, relative) =>
      `${quote}/videokonverter/${relative}?v=${assetVersion(frontendDir, relative)}${quote}`
  );
}

/** Alle eigenen CSS-/JS-Adressen einer Seite mit ihrem ?v=-Wert. */
export function assetReferences(html) {
  return [...html.matchAll(/\/videokonverter\/((?:css|js)\/[\w.-]+\.(?:css|js))(?:\?v=([\w-]*))?/g)].map(
    (m) => ({ relative: m[1], version: m[2] ?? null })
  );
}
