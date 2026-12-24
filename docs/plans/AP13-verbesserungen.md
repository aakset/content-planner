# AP13 – Verbesserungen aus der Evaluation (#6) und Abschluss (AP14, #10)

Freigegeben von Aakash am 24.12.2026 («Gameplan erstellen und beginnen, bis Ende Tag durch»). Entscheidungen von Aakash (24.12.):
- Navigation nach Inhalt: «Wochenplan», «Alle Posts», «Team & Einstellungen»
- bis 3 Kategorien pro Post
- Profil mit Name, Farbe, Rolle und Profilbild
- eigenes Favicon
- Kennzahlen der Tests liefert Aakash über `docs/evaluation/protokolle/eingabe.md`

## Abgleich mit der Bewertung (Stand 24.12.)

| Kriterium | Punkte | Stand | Was fehlt |
|---|---|---|---|
| Kernfunktionalität & Technik | 15 | erfüllt | – |
| Nutzerzentrierung & Mockup | 15 | gut | Issues I-1 bis I-4 aus der Evaluation (Navigation, Hervorhebung, Ziehen) |
| Vorgehen | 15 | erfüllt | TODO-Stellen in Kap. 1–3.3 prüfen (Aakash) |
| Evaluation | 10 | Feedback da, Kennzahlen fehlen | Kennzahlen, SUS, Protokolle, Issue Map, Kap. 3.5, umgesetzte Verbesserungen |
| Doku & Video | 5 | README weit | Screenshots nach AP13, Video (Drehbuch KI, Aufnahme Aakash) |
| Hohe Qualität | 10 | gut | Evaluation-Verbesserungen umgesetzt und belegt |
| Produkt-Erweiterungen | 15 | 5 Erweiterungen | + Mehrere Kategorien, + Profil (beide mit Bezug zur Evaluation) |
| Zusätzliche Methoden | 10 | Tests, User Stories, SUS, Testfälle | – |
| Projektorganisation | 5 | Issues, Tags, Commits | Issues am Schluss schliessen (nach OK) |
| **Voraussetzung** «online zugängliche App» | – | live nur AP9-Stand | ab 28.12. `dev` → `main` mergen (Aakash gibt OK) |
| **Voraussetzung** Urheberrecht | – | Favicon offen | eigenes Favicon |

## Reihenfolge

1. **Schnelle Korrekturen (I-1 bis I-4):**
   - Menüpunkte umbenennen
   - Teamname in der Seitenleiste nicht wie ein Menüpunkt darstellen
   - beim Ziehen die ganze Karte zeigen, nicht den Link
2. **Eigenes Favicon** (SVG, «P» in den App-Farben).
3. **Bis 3 Kategorien (I-5):**
   - `kategorie` → `kategorien` (1–3); alte Posts werden beim Lesen übernommen
   - Auswahl als Mehrfachauswahl; Prüfung auch im Server; Etiketten auf allen Karten
   - Tests und User Story nachführen
4. **Profil (I-6):** auf der Seite «Team & Einstellungen».
   - Name, Avatar-Farbe, Rolle im Team (Freitext), Profilbild
   - Das Bild wird im Browser auf 256 px verkleinert und in MongoDB gespeichert (max. 300 KB).
   - Die Route `/profilbild/[id]` liefert es aus, nur für das eigene Team.
5. **Evaluation auswerten** (sobald Aakash `eingabe.md` gefüllt hat):
   - Protokolle TP1/TP2 und Kennzahlen
   - SUS mit Mittelwert und Issue Map
   - README Kap. 3.5 und Kap. 4 mit «Bezug zur Evaluation»
6. **Abschluss:**
   - Screenshots neu, README, User Stories, KI-Protokoll
   - Drehbuch fürs Video (`docs/video-drehbuch.md`)
   - Vorschläge für weitere Funktionen an Aakash
7. **Ab 28.12. (Aakash):**
   - OK für den Merge `dev` → `main`
   - Netlify-Deploy prüfen
   - getestete Version (`evaluation-v1`) separat deployen
   - Video aufnehmen und abgeben (#13, #14)

## Browser-Test am Ende (höchstens 3)

1. Navigation und Ziehen im Board
2. Idee mit 3 Kategorien notieren und einplanen
3. Profil mit Bild ändern; das Bild erscheint bei den Avataren
