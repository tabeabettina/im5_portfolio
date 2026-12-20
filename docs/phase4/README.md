# Phase 4 – Auswahl

Gewählt: Richtung B «Bemassung» (siehe `docs/phase3/`), überarbeitet nach Rückmeldung vom 10.12.2026.

`startseite-v2.html` zeigt den aktuellen Stand der Startseite:

- Logo TR oben links (`logo-tr.svg`), nachgebaut in Bricolage Grotesque
- Einstieg auf einen Satz gekürzt
- Index «Ausgewählte Projekte»
- Masslinien entfernt, Umfang in den Projektangaben
- «Kurz zu mir» ohne Lehre

Noch offen: kräftigere Hintergrundtöne (aus Projekt-Screenshots), dekorative Elemente.

## Version 3 (10.12.2026)

`startseite-v3.html`:

- Logo im Stil der Titel (`logo-tr.svg`); Alternativen: `logo-tr-mittel.svg`, `logo-tr-duenn.svg`, Vergleich in `logo-varianten.png`
- Einstieg «Hey, ich bin Tabea.» mit Sucher-Ecken aus Richtung A
- Akzentfarbe statt Rot: dunkler Ton des aktuellen Projekts

## Version 4 (13.12.2026)

`startseite-v4.html`: Standbilder aus den Projekten statt Platzhaltern und kräftigere Hintergrundtöne, abgeleitet aus den Bildern. Die Bilder liegen in `_entwurf-bilder/` im Repo-Hauptordner und sind per `.gitignore` vom öffentlichen Repo ausgeschlossen, bis Rechte und finale Exporte geklärt sind. Die Farbtabelle steht in `docs/konzept.md`.

## Version 5 (20.12.2026)

`startseite-v5.html`: lebendiges Farbfeld. Vier grosse, weiche Farbflecken schweben langsam (31–52 s pro Bewegung) und färben sich beim Projektwechsel gestaffelt um; zwölf kleine Lichtpunkte schweben und glimmen; ein weiches Licht folgt der Maus. Technik: CSS-Animationen nur mit `transform`, Farbübergänge über `@property`, kein Canvas, keine Bibliothek. Bei «Bewegung reduzieren» bleibt alles stehen.

## Version 6 (20.12.2026)

`startseite-v6.html`: Farbflecken schneller; Projekttitel in kräftiger Projektfarbe (Helligkeit pro Farbe auf gute Lesbarkeit abgestimmt); Einstieg, «Weitere Arbeiten» und «Kurz zu mir» mit wanderndem Verlauf durch alle Projektfarben. Verglichen wurden drei Varianten: dunkle Projektfarbe, Verlauf im Titel, kräftige Projektfarbe.

Überarbeitet am selben Tag: Hintergrund schneller (9–15 s), Titel in gedämpfter Projektfarbe, kein wandernder Verlauf mehr (wirkte zu verspielt).
