# Kodini Video-Konverter · Etappe 6: Konsolen-Look und FAQ

Konverter (`/videokonverter/app/`) und die neue FAQ-Seite (`/videokonverter/faq/`)
erhalten den Konsolen-Look des Bildkonverters. Neue Dateien:

- `frontend/css/kodini-console-stage6.css`
- `frontend/faq/index.html`, `frontend/faq/index.en.html` (mit `npm run build:en` erzeugt)

`deploy.sh` veröffentlicht den Ordner `faq` mit.

## NGINX

Liefert die vorhandene Konfiguration Unterverzeichnisse mit `index.html` aus,
ist `/videokonverter/faq/` ohne Änderung erreichbar. Für englisches HTML bei
`?lang=en` analog zur App-Route (siehe `INSTALL-ETAPPE-1.md`), im `http`-Kontext
die vorhandene Map wiederverwenden:

```nginx
location = /videokonverter/faq {
    return 301 /videokonverter/faq/$is_args$args;
}

location = /videokonverter/faq/ {
    root /var/www/kodinitools.com;
    ssi on;
    try_files /videokonverter/faq/$video_converter_app_index =404;
}
```

Danach `sudo nginx -t` und `sudo systemctl reload nginx`.

## Prüfen

Startseite, Konverter und FAQ in beiden Themes und Sprachen öffnen; in der
Bereichs-Navigation „FAQ“ anklicken; eine Frage auf- und zuklappen
(Tastatur: Tab, Enter).

## Browser-Cache (Nachtrag)

NGINX liefert CSS und JS mit `expires 1y` und `immutable` aus. Damit Besucher nach
einem Deploy nicht alte Dateien behalten, tragen alle eigenen CSS-/JS-Adressen einen
Inhalts-Hash (`?v=…`). `npm run build:en` setzt ihn; ein Test schlägt fehl, wenn er
veraltet ist. Nach jeder Änderung an CSS, JS oder HTML also `npm run build:en`.
