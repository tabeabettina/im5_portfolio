# Portfolio Tabea Ramisberger

Persönliche Portfolio-Website (Kurs «Interaktive Medien», FHGR). Gebaut mit [Astro](https://astro.build), statisch, ohne Cookies und Tracking.

> Dieses README wird bis zur Abgabe ergänzt (Learnings, Schwierigkeiten, Ressourcen). Das Konzept und alle Entscheidungen stehen in [`docs/konzept.md`](docs/konzept.md).

## Lokal starten

Voraussetzung: Node.js (ab Version 22.23).

```bash
npm install      # einmalig: lädt Astro herunter
npm run dev      # Vorschau unter http://localhost:4321, lädt bei Änderungen neu
npm run build    # fertige Website in den Ordner dist/
```

## Aufbau

| Ordner / Datei | Inhalt |
|---|---|
| `src/content/projekte/` | eine Markdown-Datei pro Projekt (Texte, Eckdaten, Farbton, Reihenfolge) |
| `src/pages/` | Seiten; `index.astro` ist die Startseite |
| `src/components/` | Bausteine wie Kopfzeile, Einstieg, Projektabschnitt |
| `src/layouts/Base.astro` | Grundgerüst jeder Seite |
| `src/styles/global.css` | Gestaltung (Farben, Schrift, Raster, Effekte) |
| `src/scripts/` | Farbfeld, das je nach Projekt die Farbe wechselt |
| `public/` | Dateien, die unverändert übernommen werden (Schrift, Favicon) |
| `docs/` | Konzept und Entwürfe aus Phase 3 und 4 |

## Neues Projekt erfassen

1. In `src/content/projekte/` eine Datei kopieren und umbenennen (der Dateiname wird zur Adresse, z. B. `mein-projekt.md` → `/projekte/mein-projekt/`).
2. Angaben oben zwischen den `---` anpassen. `reihenfolge` bestimmt die Position auf der Startseite, `farbton` den Grundton des Farbfelds (0–360).
3. Darunter den Text für die Detailseite schreiben.

## Entwurfsbilder

Die Bilder in `public/entwurf/` sind nur lokal vorhanden (per `.gitignore` ausgeschlossen), bis die Bildrechte geklärt und finale Web-Exporte ohne Metadaten bereit sind.
