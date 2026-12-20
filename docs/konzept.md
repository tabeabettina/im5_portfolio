# Portfolio Tabea Ramisberger – Konzept

Kurs «Interaktive Medien», FHGR · Abgabe 09.01.2027 · Ziel: fertig bis 04.01.2027

Stand: Phase 5 – Astro eingerichtet, Startseite und Detailseiten-Vorlage stehen, 20.12.2026 · Repository: im5_portfolio (öffentlich, auf GitHub angelegt und lokal geklont)

Nächster Schritt: Phase 5 – Seite «Alle Projekte», «Über mich», Impressum, 404, Deployment. Arbeitsweise: Claude arbeitet im lokalen Repo-Ordner (oder liefert ZIP), Tabea prüft und macht Commit/Push selbst.

---

## 1. Entscheidungsprotokoll

Diese Liste wird laufend ergänzt und dient als Grundlage für das README (Learnings, Schwierigkeiten).

| Datum | Entscheidung | Begründung |
|---|---|---|
| 09.12.2026 | Website ist Ergänzung zur Bewerbung, keine Kundengewinnung | Zielgruppe sind Arbeitgebende im Marketing mit Interesse an Film |
| 09.12.2026 | Static Site Generator **Astro** mit Markdown-Dateien statt eigenem CMS | max. 3 Updates pro Jahr; kein Datenbank-/Sicherheitsaufwand; sehr schnelle Ladezeiten; neue Projekte ohne Code-Änderung |
| 09.12.2026 | Hosting bei **Infomaniak** (Webhosting, Serverstandort Schweiz), automatisches Hochladen über GitHub Actions | bestehendes Paket, unbegrenzter Traffic, SSH verfügbar, datenschutzfreundlich |
| 09.12.2026 | Layout-Ansatz A: **durchgehendes Farbfeld** statt horizontaler Bänder | Referenz-Feedback: harte Unterteilungen wirken starr; wenige Projekte bekommen mehr Raum |
| 09.12.2026 | Keine kursiven Schriften, keine Serifen, keine Slogans, keine Laufbänder, max. 2 Schriften | wirken generisch bzw. passen nicht zur gewünschten Wirkung |
| 09.12.2026 | Videos selbst hosten statt YouTube/Vimeo | kein Tracking, keine Werbung; Traffic unbegrenzt |
| 09.12.2026 | Kein CV-Download, stattdessen Meilensteine | analoger CV liegt der Bewerbung bei |
| 09.12.2026 | Keine Soft-Skill-Adjektive; Kompetenzen werden über Projekte gezeigt | Aufzählungen wie «motiviert, teamfähig» wirken austauschbar |
| 09.12.2026 | Texte auf Marketing ausgerichtet: Auftraggeber, Ziel, Zielgruppe, Ergebnis | Positionierung: Stelle im Marketing, Schwerpunkt Bewegtbild |
| 09.12.2026 | Website nur auf Deutsch | Zielmarkt Schweiz (Deutschschweiz) |
| 09.12.2026 | Lehrarbeiten (Pläne, analoge Zeichnungen) im Bereich «Über mich», nicht als Projekte | zeigen Herkunft und Handwerk, ohne den Film-Fokus zu verwässern |
| 10.12.2026 | Node.js v26 installiert; PowerShell-Skriptausführung auf RemoteSigned (CurrentUser) gesetzt | npm wurde von Windows blockiert; nach Projektende zurücksetzen (siehe Zeitplan) |
| 10.12.2026 | Visuelle Richtung **B** gewählt (Entwürfe in `docs/phase3/`) | Schrift Bricolage Grotesque und Aufteilung im 12er-Raster überzeugen; Blau von Richtung A wirkte zu schwer |
| 10.12.2026 | Masslinien aus Richtung B entfernt; Umfang steht neu in den Projektangaben | wirkten nicht passend; dekorative Elemente werden später festgelegt (Tally-Licht und Sucher-Ecken aus A als mögliche Ideen) |
| 10.12.2026 | Hintergrundtöne kräftiger, abgeleitet aus Screenshots der Projekte | Farbfeld soll mehr Farbe zeigen und zu jedem Projekt passen |
| 10.12.2026 | Logo TR (Monogramm, T-Balken auf Höhe der R-Taille) in Bricolage Grotesque nachgebaut, steht oben links | eigenes Zeichen, passend zur gewählten Schrift; Datei `docs/phase4/logo-tr.svg` |
| 10.12.2026 | Einstieg gekürzt; Zeile «Multimedia Production, FHGR» und Satz zur Verfügbarkeit entfernt | Verfügbarkeit gehört in die Bewerbung; Einstieg soll kurz sein |
| 10.12.2026 | Index heisst «Ausgewählte Projekte», weitere Projekte bleiben als kompakte Liste darunter | macht klar, dass es eine Auswahl ist |
| 10.12.2026 | «Kurz zu mir» ohne Lehre, Fokus auf Kamera und Bewegtbild | Lehre bleibt auf der Seite «Über mich» |
| 10.12.2026 | Logo im Stil der Projekttitel: Bricolage Grotesque fett (700), schmal (82 %) | passt zu den Titeln; dünne und mittlere Variante liegen als Alternativen in `docs/phase4/` |
| 10.12.2026 | Kein Rot mehr; Akzentfarbe (Links) ist ein dunkler Ton des Projekts, das gerade im Bild ist | Rot wirkte fremd und ohne Bezug; Akzent wechselt so mit dem Farbfeld |
| 10.12.2026 | Neuer Einstieg «Hey, ich bin Tabea.» mit Sucher-Ecken aus Richtung A | persönlicher Ton; Sucher-Ecken als erstes dekoratives Element |
| 10.12.2026 | Logo-Entscheid: **versetzte Variante ohne Bildwinkel** (`docs/phase4/logo-tr.svg`); Favicon hell auf dunkler Fläche (`docs/phase4/favicon.svg`). Alternative im Hinterkopf: **A2 mit mehr Abstand** (verbundenes Monogramm, `docs/phase4/logo-varianten/logo-tr-a2-mehr-abstand.svg`) | Versetzt geht auf Tabeas eigene Skizze zurück, hat Bewegung und ist in der Kopfzeile am besten lesbar; Bildwinkel bleiben ein Element der Seite statt des Logos. Weitere Varianten und Vergleich in `docs/phase4/logo-varianten/` |
| 13.12.2026 | Hintergrundtöne pro Projekt aus den Projektbildern abgeleitet (Tabelle in Abschnitt 3); Entwurfsbilder nur lokal in `_entwurf-bilder/`, per `.gitignore` nicht im öffentlichen Repo | Farbfeld kräftiger und mit Bezug zum Projekt; Bildrechte und finale Exporte noch offen |
| 20.12.2026 | Lebendiges Farbfeld: weiche, langsam schwebende Farbflecken, die sich beim Projektwechsel nacheinander umfärben (einer nimmt schon den Ton des nächsten Projekts auf), dezente helle Lichtpunkte, ein weiches Licht folgt der Maus; Einstieg zeigt eine Mischung mehrerer Projektfarben | Wunsch nach verspielterem Hintergrund und organischeren Übergängen, angelehnt an ankstudios.ch, aber hell und dezenter. Bei «Bewegung reduzieren» im Betriebssystem steht alles still |
| 20.12.2026 | Farbflecken etwa doppelt so schnell (16–26 s pro Bewegung). Projekttitel in der Projektfarbe, Helligkeit pro Farbe so gewählt, dass der Kontrast auch auf den Farbflecken mindestens 3,6:1 beträgt. «Hey, ich bin Tabea.», «Weitere Arbeiten» und «Kurz zu mir» mit einem langsam wandernden Verlauf durch alle Projektfarben | Überschriften sollten farbiger werden; Variante «kräftige Projektfarbe» gewählt, weil sie farbig und gut lesbar ist (dunkle Projektfarbe wirkte bei Gelb olivbraun, Verlauf innerhalb des Titels kippte bei Pink ins Braune) |
| 20.12.2026 | Überarbeitet: Farbflecken nochmals schneller (9–15 s pro Bewegung). Projekttitel dezenter in gedämpfter Projektfarbe (Sättigung 40 %, Kontrast mindestens 4,5:1); wandernder Farbverlauf entfernt, Einstieg und Abschnittstitel wieder in Tusche `#22302F` | kräftige Farben und Verlauf wirkten zu verspielt |
| 20.12.2026 | Logo: T um 12 % gekürzt (Favicon angepasst). Hover-Effekt in der Projektliste (Zeile rückt ein, Punkt und Hauch in der Projektfarbe) und bei «Weitere Arbeiten» (Zeile rückt ein, heller Hintergrund) | T wirkte etwas lang; Listen sollen auf die Maus reagieren |
| 20.12.2026 | Einstieg Variante A: Sucher-Ecken eng um den Text, Projektliste zweispaltig darunter | Projektliste daneben nahm zu viel Platz ein, Einstieg wirkte gedrängt (Vergleich in `docs/phase4/einstieg-varianten.jpg`) |
| 20.12.2026 | «Weitere Arbeiten» von der Startseite entfernt; neue Seite **«Alle Projekte»** mit allen 12 Arbeiten als kompaktes Raster; Startseite verlinkt am Ende der Projekte darauf, Menüpunkt «Projekte» führt dorthin | Startseite zeigt nur die 8 stärksten Projekte; Liste ohne Bilder wirkte wie ein Anhang und lenkte vom Film-Schwerpunkt ab |
| 20.12.2026 | «Hey, ich bin Tabea.» und «Kurz zu mir» mit dezentem, stehendem Verlauf: Petrol `hsl(190 28% 24%)` zu gedämpftem Altrosa `hsl(335 22% 36%)` | etwas Farbe, ohne an WordArt zu erinnern |
| 20.12.2026 | Einstieg doch Variante B: Projektliste bleibt rechts daneben, aber schmaler und nur mit Titeln (ohne Kategorie), kleiner gesetzt. Link am Ende heisst nur «Alle Projekte ansehen» (ohne Anzahl) | Variante A im Browser geprüft, B gefällt besser |
| 20.12.2026 | Favicon: Initialen kleiner, mehr Rand. Kopf und Fuss: auf dem Laptop 16 px, auf dem Tablet etwas kleiner, auf dem Handy 12.8 px mit Fuss untereinander. «Ausgewählte Projekte» fett. Auf Tablet und Handy (bis 1024 px) entfällt die Projektliste, die Seite geht nach dem Einstieg direkt zum ersten Projekt. Einstiegstitel skaliert mit, damit er auf dem Laptop nie in die Liste ragt | Handy-Ansicht wirkte unausgewogen; Liste ist auf kleinen Bildschirmen überflüssig |
| 20.12.2026 | Logo etwas kleiner. Kopfzeile bleibt beim Scrollen oben stehen, liegt als mattes Glas über dem Farbfeld und hat darunter eine feine Zeitleiste, die beim Scrollen wie der Abspielkopf im Schnittprogramm voranläuft, in der Farbe des aktuellen Projekts | Kopfzeile sollte sich abgrenzen; Zeitleiste greift das Thema Schnitt auf (verworfen: Haarlinie mit Sucher-Ecken, erinnerte an die entfernten Masslinien) |
| 20.12.2026 | Überarbeitet: Logo nochmals kleiner; Kopfzeile schmaler und nicht mehr sticky (scrollt mit). Mattes Glas mit feiner Linie bleibt; Zeitleiste entfällt, weil sie ohne stehende Kopfzeile nicht sichtbar wäre | Kopfzeile wirkte zu präsent |
| 20.12.2026 | Kopfzeile verschwindet beim Runterscrollen und gleitet beim Hochscrollen wieder herein | Navigation erreichbar, ohne beim Lesen im Weg zu sein |
| 20.12.2026 | Feinschliff: weniger Abstand zwischen den Projekten; Projekttitel ist selbst ein Link zur Detailseite. Sucher-Ecken gleiten beim Hover in der Projektfarbe um das Projektbild. Rewind: beim Hover flimmert das Bild wie ein zurückspulendes VHS-Band | Fluss der Seite verbessern; Sucher-Motiv zieht sich durch die ganze Seite; kleine Überraschung passend zum 80er-Thema |
| 20.12.2026 | Für Phase 5 eingeplant: **Video-Loops** statt Standbilder (3–5 s, stumm, spielen nur im Bild) und **fliessende Übergänge** zur Detailseite (Astro View Transitions, Bild wächst nahtlos ins grosse Bild der Detailseite) | Film-Portfolio soll Bewegtbild zeigen; hochwertiger Seitenwechsel mit wenig Aufwand. Verworfen bzw. offen: Fusszeile als Abspann |
| 20.12.2026 | «Zum Projekt» entfernt, Bild und Titel führen zur Detailseite; auf Touch-Geräten ist der Titel dezent unterstrichen. Rewind-Effekt ohne Schütteln (nur Zeilen, Lichtstreifen, Farbverschiebung) | doppelter Link überflüssig; Schütteln wirkte unruhig |
| 20.12.2026 | Projekttext steht vertikal mittig neben dem Bild statt oben bündig. Rewind: Lichtstreifen langsamer und ruckelnd, dazu reissen kurz einzelne Bildstreifen seitlich aus (Glitch) | ohne «Zum Projekt» blieb unter dem Text eine leere Fläche; VHS-Effekt sollte langsamer und glitchiger sein |
| 20.12.2026 | Projektliste «Ausgewählte Projekte» schon ab 768 px Breite sichtbar (Tablet: neben dem Einstieg, etwas kleiner gesetzt); nur auf dem Handy ausgeblendet. Reihenfolge: **EHC Arosa** neu an erster Stelle, Medienmacher:innen an zweiter | Liste auch auf dem Tablet nützlich; Livestream-Regie als stärkster Einstieg |
| 20.12.2026 | Tablet: «Hey, ich bin / Tabea.» auf zwei Zeilen. Ab 768 px ist der Rahmen mit den Sucher-Ecken immer genau so hoch wie die Projektliste, der Text steht darin mittig | Liste stand oben und unten über den Rahmen hinaus |
| 20.12.2026 | Projekte zwischen 861 und 1349 px Breite: Bild oben über die volle Breite, darunter links Kategorie/Titel/Text, rechts die Eckdaten. Darüber Bild und Text nebeneinander, darunter (Handy) alles untereinander | In diesem Bereich war der Text höher als das Bild und ragte darüber hinaus (gemessen bei 900–1300 px) |
| 20.12.2026 | Ab 768 px liegt der Rahmen mit den Sucher-Ecken auch seitlich eng um den Text (Breite nach Inhalt statt über 7 Rasterspalten); Höhe bleibt gleich wie die Projektliste | Rechts im Rahmen waren 130–260 px leer; jetzt mehr Luft zwischen Einstieg und Projektliste |
| 20.12.2026 | Rückgängig: Projekte stehen auch zwischen 861 und 1349 px wieder mit Bild und Text nebeneinander. Der Text darf dort etwas höher sein als das Bild (bei 1024 px bis rund 50 px oben und unten), er bleibt vertikal mittig | Bild über die volle Breite machte die Projekte zu gross; nebeneinander wirkt ruhiger, auch wenn Text und Bild nicht bündig sind |
| 20.12.2026 | Medicine meets Media: «gesamte» im Kurztext gestrichen | Text eine Zeile kürzer, steht weniger über das Bild hinaus |
| 20.12.2026 | **Phase 5 gestartet: Astro 7** im Repo eingerichtet. Startseite aus v6 übertragen und in Bausteine aufgeteilt (Kopf, Fuss, Farbfeld, Einstieg, Projektabschnitt, Kurz zu mir). Jedes Projekt ist eine Markdown-Datei in `src/content/projekte/` mit Eckdaten, Farbton und Reihenfolge; daraus entstehen Startseite, Projektliste und später die Detailseite. Gestaltung (CSS) unverändert aus v6 übernommen. Reihenfolge: **Medienmacher:innen** wieder an erster Stelle, EHC Arosa an zweiter. Entwurfsbilder liegen nur lokal in `public/entwurf/` (per `.gitignore` ausgeschlossen) | Astro statt reinem HTML, weil sonst Kopf, Fuss und Farbfeld in rund 13 Dateien doppelt stünden und ein neues Projekt an vier Stellen nachgetragen werden müsste; auch mit KI weniger fehleranfällig und im Repo nachvollziehbar. `docs/phase4/startseite-v6.html` bleibt als Referenz, wird aber nicht mehr nachgeführt |
| 20.12.2026 | Erster Commit und Push des Repos (Commit mit der Studienadresse; künftige Commits mit der GitHub-noreply-Adresse). `Claude outputs/` (Vorschaubilder aus dem Chat) per `.gitignore` ausgeschlossen | Studienadresse öffentlich ist unproblematisch, die private Adresse bleibt privat. Undo des ersten Commits in GitHub Desktop nicht möglich, Git ist nicht als Befehl installiert |
| 20.12.2026 | **Detailseiten-Vorlage** (`src/pages/projekte/[slug].astro`, Gestaltung in `src/styles/projekt.css`): Kategorie und Jahr, sehr grosser Titel in der Projektfarbe, Kurztext; Hauptmedium 16:9 mit Sucher-Ecken in der Projektfarbe; Eckdaten als Zeile (Partner, Rolle, Umfang, optional Team und Tools); Text mit Zwischentitel links und Absätzen rechts; unten vorheriges und nächstes Projekt mit Bild. Das Farbfeld steht im Ton des Projekts und wechselt unten schon zum nächsten. Erzeugt alle 8 Seiten aus den Projektdateien. Texte Medienmacher:innen aus Tabeas Notizen ausformuliert (Entwurf) | Aufbau gemäss Abschnitt 4; Titel und Farbe tragen die Seite, Text ruhig und gut lesbar. Einblicke-Galerie und Credits folgen, sobald Material da ist |
| 20.12.2026 | Basteln auf Rumantsch: nur die 3 Bastelvideos werden gezeigt. Medicine meets Media fand **2026** statt | Klärung offener Punkte |
| 20.12.2026 | Detailseite überarbeitet: Titel, Eckdaten und Text schliessen links und rechts bündig mit dem Bild ab (Sucher-Ecken stehen aussen). Fliesstext grösser (rund 70 Zeichen pro Zeile) mit ausgewogenen Zeilenumbrüchen (`text-wrap: pretty`). Vorheriges/nächstes Projekt **nur als Text**: zwei grosse Titel in der jeweiligen Projektfarbe, getrennt durch eine feine Linie. Medienmacher:innen: Umfang nur «9 Folgen», Tools ohne DaVinci Resolve | Text sollte bündig mit dem Bild sein. Kein Blocksatz und kein Umbruch nach jedem Satz: Blocksatz erzeugt im Web unregelmässige Wortabstände, feste Umbrüche passen nicht auf alle Bildschirmbreiten. Navigation ohne Bilder, weil mit den geplanten Einblicke-Galerien sonst zu bildlastig (verworfen: «Als Nächstes» mit Bild, Filmstreifen aller Projekte; nach den Galerien nochmals prüfen) |
| 20.12.2026 | Projekttext **ein zusammenhängender Text** (3–4 Sätze) statt drei Abschnitte mit Zwischentiteln; enthält weiterhin Auftraggeber, Ziel, Zielgruppe, eigene Rolle und Ergebnis. Zahlen stehen in den Eckdaten. Schriftgrösse bleibt. Zuerst bei Medienmacher:innen umgesetzt, die übrigen Projekte folgen beim Überarbeiten ihrer Texte | Andere Portfolios zeigen deutlich weniger Text; Zwischentitel für je zwei Sätze wirkten wie ein Formular. Rückgängig machen ist einfach: Zwischentitel (`## …`) in der Projektdatei wieder einfügen, die Gestaltung dafür bleibt bestehen |
| 20.12.2026 | Rückgängig: wieder **drei Abschnitte**, aber mit persönlicheren Zwischentiteln: «Worum es ging», «Was ich gemacht habe», «Was daraus wurde» (bei allen 8 Projekten). Zwischentitel stehen in jeder Projektdatei und können pro Projekt angepasst werden | Ein Text rechts ohne Zwischentitel wirkte leer; Gliederung zeigt Arbeitgebenden auf einen Blick Ziel, eigene Rolle und Ergebnis. «Ausgangslage», «Mein Beitrag», «Ergebnis» klangen für eine öffentliche Website zu sehr nach Bewerbungsdossier (verworfen: ein Text links bündig; kurze Titel «Die Idee», «Mein Part», «Das Resultat») |

---

## 2. Sitemap

```
/                  Start
/projekte          Alle Projekte (12 Arbeiten als Raster)
/projekte/[name]   Detailseite pro Projekt (8 Seiten)
/about             Über mich
/impressum         Impressum & Datenschutz
/404               Fehlerseite
```

---

## 3. Startseite

Reihenfolge von oben nach unten, ohne harte Abschnittskanten (durchgehendes Farbfeld).

0. **Kopf** – Logo TR oben links, Navigation rechts; schmales Band aus mattem Glas mit feiner Linie; verschwindet beim Runterscrollen, erscheint beim Hochscrollen
1. **Einstieg** – persönliche Begrüssung plus ein Satz, eingerahmt mit Sucher-Ecken
2. **Projekt-Index «Ausgewählte Projekte»** – alle 8 Projekte als schmale Liste rechts neben dem Einstieg, nur Titel, mit Sprunglinks; ab 768 px Breite (auf dem Handy ausgeblendet)
3. **Projekte** – je ein Abschnitt mit Video-Loop (3–5 s, stumm), Titel, Partner, Kategorie, Rolle, Umfang; Bild und Titel führen zur Detailseite; Sucher-Ecken beim Hover; Rewind mit VHS-Effekt
4. **Link «Alle Projekte ansehen»** – führt zur Seite mit allen 12 Arbeiten
5. **Kurz zu mir** – 2–3 Sätze, Porträt, Link zu «Über mich»
6. **Footer** – E-Mail, LinkedIn, Impressum

### Textentwurf Einstieg

> **Hey, ich bin Tabea.** (grösser)
> Ob durch die Linse oder auf dem Bildschirm – ich entdecke gerne neue Wege, Ideen zu gestalten.

Der Einstieg ist mit den Sucher-Ecken aus Richtung A eingerahmt.

### Textentwurf «Kurz zu mir» (Startseite)

> Ich studiere Multimedia Production an der FHGR. Am liebsten stehe ich hinter der Kamera und entwickle beim Schneiden aus einzelnen Aufnahmen eine Geschichte.

### Farben pro Projekt

Farbfeld hell (Hintergrund) und dunkel (Akzent für Links), abgeleitet aus den Projektbildern. Ab Version 5 (20.12.) besteht das Feld aus mehreren weichen Farbflecken im Ton des Projekts; die Tabelle gibt den Grundton an. Einstieg, «Weitere Arbeiten» und «Kurz zu mir» behalten den neutralen Grundton `#E3E8E2`.

| Projekt | Herkunft des Tons | Hintergrund | Akzent | Titel |
|---|---|---|---|---|
| Medienmacher:innen | Gelb aus dem Sendungstitel | `hsl(46 58% 82%)` | `hsl(46 55% 27%)` | `hsl(46 40% 30.0%)` |
| EHC Arosa | Blau von Sky Swiss League und Arosa | `hsl(214 58% 82%)` | `hsl(214 55% 27%)` | `hsl(214 40% 29.5%)` |
| Basteln auf Rumantsch | Rot von Vorhang und RTR-Logo | `hsl(6 58% 82%)` | `hsl(6 55% 27%)` | `hsl(6 40% 28.5%)` |
| ESC behind the Scenes | Pink vom Titelbild | `hsl(334 58% 82%)` | `hsl(334 55% 27%)` | `hsl(334 40% 28.5%)` |
| Careers & Beers | Grün der Networking-Screens | `hsl(150 58% 82%)` | `hsl(150 55% 27%)` | `hsl(150 40% 29.5%)` |
| Arbeit für die Ewigkeit | Ocker der Werkstattwand | `hsl(28 58% 82%)` | `hsl(28 55% 27%)` | `hsl(28 40% 29.5%)` |
| Rewind | Violett der Kassette und des Plattenspielers | `hsl(272 58% 82%)` | `hsl(272 55% 27%)` | `hsl(272 40% 28.0%)` |
| Medicine meets Media | Magenta der Eventbeleuchtung | `hsl(312 58% 82%)` | `hsl(312 55% 27%)` | `hsl(312 40% 28.5%)` |

### Projektauswahl und Reihenfolge

| # | Projekt | Kategorie | Partner |
|---|---|---|---|
| 1 | Medienmacher:innen | TV-Sendung | Somedia |
| 2 | EHC Arosa | Livestream | EHC Arosa, Skysports |
| 3 | Basteln auf Rumantsch | Videoserie | RTR |
| 4 | ESC behind the Scenes | Dokumentarfilm | FHGR |
| 5 | Careers & Beers | Event & Aftermovie | FHGR |
| 6 | Arbeit für die Ewigkeit | Reportage | – |
| 7 | Rewind | 3D Motion Design | – |
| 8 | Medicine meets Media | Event-Technik | SGRM |

Begründung der Reihenfolge: Projekte mit echten Auftraggebern zuerst, Kategorien abwechselnd (Film, Live, Serie, Doku, Event …), Rewind als visueller Kontrast gegen Ende.

### Seite «Alle Projekte»

Alle 12 Arbeiten als kompaktes Raster: kleines Bild, Titel, Kategorie, Jahr. Die 8 Hauptprojekte verlinken auf ihre Detailseite, die 4 weiteren zeigen nur die Kurzinfo. Benötigt je ein Bild für die 4 weiteren Arbeiten.

Weitere Arbeiten (ohne Detailseite):

- **Wahlheimat** – Reportage, 10 Min. · Kamera, Ton, Schnitt
- **Laberlabor** – Podcast, 5 Folgen · Aufnahme, Schnitt, Interviews
- **7 Gestaltungsgesetze** – Illustriertes Booklet · Konzept, Illustration, Layout
- **Website für ein fiktives Unternehmen** – Webdesign · Konzept, Gestaltung

---

## 4. Projekt-Detailseite (Vorlage)

| Baustein | Inhalt | Pflicht |
|---|---|---|
| Kopf | Titel · Kategorie · Partner · Jahr · Format/Dauer · **Meine Rolle** · Team · Tools | ja |
| Hauptmedium | Film-Player, Bild oder Video-Loop | ja |
| Worum es ging | Worum ging es, für wen? (2–3 Sätze) | ja |
| Was ich gemacht habe | Was habe ich konkret gemacht, welche Entscheidung war wichtig? (2–4 Sätze) | ja |
| Was daraus wurde | Ausstrahlung, Zuschauende, Gäste, Abrufe (Zahlen stehen auch in den Eckdaten) | wenn bekannt |
| Einblicke | Setup, Making-of, Storyboard, Stills (3–6 Bilder) | optional |
| Credits | Team, Partner | ja bei Gruppenarbeiten |
| Navigation | nächstes / vorheriges Projekt | ja |

---

## 5. Textentwürfe Projekte

`[eckige Klammern]` = Angabe fehlt noch, bitte ergänzen oder korrigieren.

### Medienmacher:innen
- **Kategorie:** TV-Sendung · **Partner:** Somedia · **Jahr:** [2026]
- **Rolle:** Konzept und Umsetzung, verantwortlich für Kamera und Visuals
- **Ausgangslage & Ziel:** Gemeinsam mit Somedia haben wir eine TV-Sendung von der ersten Idee bis zur Ausstrahlung entwickelt. [Zeigen was die Medienmacher:innen von morgen bewegt, Alle die TV schauen]
- **Mein Beitrag:** Ich habe das Konzept mitentwickelt und war für Kamera und Visuals verantwortlich. [Gestaltung Intro bezüglich Bildausschnitt und Grafik]
- **Ergebnis:** [Ausstrahlung einer 9 Teilige TV Serie auf TV-Südostschweiz sowie auch online, ca 7min pro Beitrag]
- **Offen:** 3 Personen, Kamera, Premiere Pro, After Effects, Veröffentlichungsrechte Somedia via Link zu den Beiträgen

### EHC Arosa
- **Kategorie:** Livestream-Produktion · **Partner:** EHC Arosa, Skysports · **Jahr/Saison:** [Wintersaison 2026/2027, laufend – Zahlen so formulieren, dass sie Mitte Saison stimmen]
- **Rolle:** Regie und Kamera
- **Ausgangslage & Ziel:** Für die Heimspiele des EHC Arosa haben wir in Zusammenarbeit mit Skysports die Livestreams produziert.
- **Mein Beitrag:** In der Regie war ich das Bindeglied zwischen Kamera, Kommentar und Übertragung: Ich habe entschieden, welches Bild live geht, und das Team in Echtzeit koordiniert.
- **Ergebnis:** [Anzahl Spiele 22, Anzahl Kameras 4, Zuschauende 800+]
- **Offen:** Fotos vom Setup, Ausschnitt aus einem Stream, Rechte Skysports/EHC

### Basteln auf Rumantsch
- **Kategorie:** Videoserie (3 × 5 Min., nur diese 3 Videos werden gezeigt) · **Partner:** RTR · **Jahr:** [2026]
- **Rolle:** Konzeption, Umsetzung, Kamera, Schnitt (im Team)
- **Ausgangslage & Ziel:** Drei kurze Videos für RTR, die Rätoromanisch beim gemeinsamen Basteln spielerisch vermitteln. [Zielgruppe: Menschen die kein oder wenig Rätoromanisch sprechen]
- **Mein Beitrag:** [Wie habt ihr Sprache und Basteln verbunden? -> Spielende bekamen eine Rätoromanische Bastelanleitung, lasen diese vor und mussten anhand dessen etwas Basteln.  Was war deine Aufgabe im Team? -> Setdesign, Kamera, Regie, Schnitt]
- **Ergebnis:** [Noch nicht veröffentlicht, wird aber auf Play RTR ausgestrahlt]
- **Offen:** Rechte RTR

### ESC behind the Scenes
- **Kategorie:** Dokumentarfilm (13 Min.) · **Partner:** FHGR · **Jahr:** [2025]
- **Rolle:** Planung, Kamera, Schnitt (im Team)
- **Ausgangslage & Ziel:** Wir haben die FHGR am Eurovision Song Contest begleitet und zeigen, was hinter den Kulissen passiert. [Was genau hat die FHGR dort gemacht? -> FHGR hat den Livestream für die Eröffnungsfeier (Turquoise Carpet) übertragen]
- **Mein Beitrag:** [Planung unter welchen Bedingungen? -> Projekt hat sich spontan ergeben, Planung / Materialbeschaffung unter Zeitdruck, Begleitung von A-Z (Aufbau, Proben, Durchfürhung, Abbau, Eventtag), Leistungsdruck, da es auch eine Erinnerung für die Teilnehmenden sein soll. Besondere Herausforderung beim Dreh? -> Vieles war spontan, chaotisch, Plan ging nicht immer auf, Improvisation, Interiews und Befragung mussten kurzfirstig gemacht werden, mehrere Standorten, Kommunikation unter den Standorten, extrem viel Videomaterial]
- **Offen:** Musik- und Bildrechte (Ist schon auf Youtube, sollte kein Problem sein)
- **Entscheid:** YouTube-Video per 2-Klick-Lösung einbinden statt selbst hosten (Musik oft nur für YouTube lizenziert)

### Careers & Beers
- **Kategorie:** Event & Aftermovie (3 Min.) · **Partner:** FHGR · **Jahr:** [2026]
- **Rolle:** Inszenierung des Events, stv. Technikverantwortliche, Tonregie
- **Ausgangslage & Ziel:** Ein Networking-Event, das Studierende und Unternehmen zusammenbringt.
- **Mein Beitrag:** Ich habe die Inszenierung des Abends mitgestaltet und war für Technik und Ton mitverantwortlich. [Was heisst Inszenierung konkret: Customer Journey, Ambiente, Setdesign, Einrichtung Mobiliar usw.]
- **Ergebnis:** [100 Studierende, 25 externe Partner]
- **Offen:** Musikrechte Aftermovie, Einverständnis der abgebildeten Personen -> sollte kein Problem sein

### Arbeit für die Ewigkeit
- **Kategorie:** Reportage (5 Min.) · **Jahr:** [2025] · **Kontext:** [Modul Audiovisuelles Erzählen]
- **Rolle:** Kamera, Ton, Schnitt (im Team)
- **Ausgangslage & Ziel:** Eine Reportage über das Handwerk von Goldschmieden. [Interview mit ausgelehrtem Goldschmied, sowie einem angehörigen des Goldschmiede Verbands, Bern]
- **Mein Beitrag:** [Bildausschnitt, Detailaufnahmen, Ton?]
- **Offen:** Einverständnis der Porträtierten zur Veröffentlichung -> ist kein Problem

### Rewind
- **Kategorie:** 3D Motion Design (20 Sek.) · **Jahr:** [2026]
- **Rolle:** Konzeption, Umsetzung, Schnitt
- **Ausgangslage & Ziel:** Ein Intro für eine fiktive TV-Sendung.
- **Mein Beitrag:** [Inspiration ist die Musik 80er sowie die analogen Medien, Tools: Blender, After Effects]
- **Offen:** Musikrechte -> kann verwendet werden

### Medicine meets Media
- **Kategorie:** Event-Technik · **Partner:** SGRM · **Jahr:** 2026
- **Rolle:** Technikverantwortliche, Tonregie
- **Ausgangslage & Ziel:** Die Sommertagung der SGRM [Schweizerische Gesellschaft für Rechtsmedizin] technisch durchführen.
- **Mein Beitrag:** Ich war für die gesamte Veranstaltungstechnik und die Tonregie verantwortlich. [Umfang: Räume -> 4, Referierende -> 31, Hybrid/Stream -> vor Ort]
- **Ergebnis:** [150]
- **Offen:** Fotos (16:9) vorhanden, Einverständnis der abgebildeten Personen -> kein Problem

---

## 6. Über mich

### Textentwurf

> Ich bin Tabea Ramisberger und studiere Multimedia Production an der Fachhochschule Graubünden. Während meiner Lehre als Zeichnerin EFZ Fachrichtung Architektur habe ich gemerkt, dass ich meine Freude an Gestaltung weiter ausleben möchte – mein Interesse an Fotografie, Film und Grafikdesign hat mich schliesslich an die FHGR geführt.
>
> Am liebsten stehe ich hinter der Kamera und entwickle beim Schneiden aus einzelnen Aufnahmen eine Geschichte. Ich begeistere mich schnell für neue Ideen, probiere gerne aus und lerne dazu. Besonders gerne arbeite ich im Team – dort, wo unterschiedliche Perspektiven zusammenkommen und gemeinsame Ideen wachsen.

### Meilensteine

- 2021 – Lehrabschluss Zeichnerin EFZ Fachrichtung Architektur
- 2023 – Berufsmaturität (berufsbegleitend), Technik, Architektur und Life Sciences
- 2027 – Bachelor of Science Multimedia Production, FHGR (voraussichtlich)

### Herkunft (Lehrarbeiten)

3–6 Bilder: analoge Zeichnungen und Pläne. Kurzer Satz, z. B.:
> Präzision, Massstab und räumliches Denken habe ich als Zeichnerin gelernt – heute helfen sie mir beim Planen von Sets, Kamerapositionen und Event-Setups.

Offen: Erlaubnis des Lehrbetriebs für Pläne; Adressen, Namen, Parzellennummern entfernen.

### Sprachen und Software

- Deutsch (Muttersprache) · Englisch C1 · Französisch B1 · Spanisch B1
- Premiere Pro · After Effects · DaVinci Resolve · Lightroom · Blender · InDesign

### Fotos

1 Porträt + 4–6 Bilder zu Arbeit und Interessen. Andere Personen nur mit Einverständnis.

### Kontakt

E-Mail und LinkedIn (kein Kontaktformular).

---

## 7. Impressum & Datenschutz

- Name, Ort, E-Mail
- Hosting bei Infomaniak (Schweiz); Server-Logs
- Keine Cookies, kein Tracking, keine eingebetteten Drittanbieter; Schriften lokal gehostet

---

## 8. Anforderungen aus dem Kurs und Folgen für das Repository

Vorgaben: vollständiges, **öffentliches** GitHub-Repository mit Code und Dokumentation, regelmässige Dokumentation, Projekt online, README.md mit Kurzbeschreibung, Learnings, Schwierigkeiten, Ressourcen.

| Punkt | Umsetzung |
|---|---|
| Öffentliches Repo | Nur Web-Exporte ohne Metadaten; nie Originale committen (Git-Historie bleibt öffentlich) |
| Persönliche Daten | Commits mit der GitHub-«noreply»-Adresse statt privater E-Mail |
| Zugangsdaten | SSH-Schlüssel für Infomaniak nur in den GitHub-Secrets, nie im Code |
| Videos | Nicht im Repository (GitHub-Limit 100 MB pro Datei); werden separat auf Infomaniak hochgeladen, im README dokumentiert |
| Regelmässige Dokumentation | Repo ab sofort anlegen; kleine, beschriftete Commits; `docs/konzept.md` laufend nachführen |
| README | Kurzbeschreibung, Technologien, Pflege-Anleitung, Learnings, Schwierigkeiten, Ressourcen (inkl. Einsatz von KI) |
| Learnings | Von Tabea selbst formuliert; das Entscheidungsprotokoll dient als Gedächtnisstütze |

---

## 9. Zeitplan

| Zeitraum | Phase |
|---|---|
| bis 12.12. | Phase 2 abschliessen: offene Angaben ergänzen, Rechte klären, Repo anlegen |
| 12.–16.12. | Phase 3/4: zwei visuelle Richtungen, Auswahl (erledigt am 10.12.) |
| 16.–22.12. | Phase 5 (gestartet 20.12.): Umsetzung mit Platzhaltern, Deployment einrichten; Video-Loops und Übergänge zur Detailseite (View Transitions) |
| bis 27.12. | Material exportieren (u. a. pro Projekt ein Loop von 3–5 s, Bilder ab 1600 px Breite, 4 Bilder für «Alle Projekte»), Texte ergänzen |
| 28.12.–02.01. | Phase 6: Inhalte einsetzen, Tests |
| 03.–04.01. | Phase 7: Live, README, Pflege-Anleitung; PowerShell-Skriptausführung zurücksetzen (`Set-ExecutionPolicy -ExecutionPolicy Restricted -Scope CurrentUser`, am 10.12. für npm auf RemoteSigned gesetzt) |
| bis 09.01. | Puffer |
