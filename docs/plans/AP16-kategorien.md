# AP16 – Vielfältige und eigene Kategorien (#16)

Freigegeben von Aakash am 09.12.2026 («leg los!»). Anlass: Feedback von Aakash nach dem lokalen Test, die Kategorien seien für Social Media zu eng.

## Entscheidungen (Aakash, 09.12.2026)

- 16 Standard-Kategorien mit Farbe: Event & Termin, Ankündigung, Rückblick, Behind the Scenes, Team & Mitglieder, Sponsoring & Partner, Gewinnspiel, Umfrage & Frage, Tipps & Wissen, Trend & Challenge, Humor & Meme, Motivation & Zitat, Feiertag & Saison, Erfolg & Jubiläum, Angebot & Werbung, Community & Fans.
- Alle Mitglieder können beim Notieren eigene Kategorien hinzufügen; sie gelten fürs ganze Team. Der Admin kann selbst hinzugefügte entfernen; Standard-Kategorien bleiben.
- Kategorie als farbiges Etikett auf allen Karten.

## Umsetzung

- Kategorie-Auswahl als farbige Chips mit «+ Neue Kategorie» (Notieren und Bearbeiten); neue Kategorie bekommt automatisch eine Farbe.
- Team-Seite: Abschnitt «Kategorien»; Admin entfernt eigene. Posts behalten ihre Kategorie auch nach dem Entfernen.
- Daten: `teams.kategorien` enthält nur die eigenen Kategorien (Name, Farbe); Standardliste im Code. Keine Umstellung der Datenbank nötig.
- Texte: «Gib einen Namen für die Kategorie ein.», «Diese Kategorie gibt es schon.», «Der Name darf höchstens 30 Zeichen lang sein.», «Kategorie hinzugefügt.», «Kategorie entfernt.»
- Unit-Tests, User Story US-22, README Kap. 4.1.4, `npm run testdaten` mit neuen Namen.

## Browser-Test (lokal)

Beim Notieren über «+ Neue Kategorie» eine eigene Kategorie anlegen: farbiges Etikett auf der Karte, ein zweites Mitglied bekommt sie ebenfalls angeboten.
