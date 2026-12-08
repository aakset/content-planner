# AP15 – Automatisierte Tests und User Stories (#8)

Umfang von Aakash am 08.12.2026 gewählt («Automatisierte Tests» und «User Stories» aus vier Vorschlägen), Start mit «mach weiter». Ziel: Kriterium «Zusätzliche Methoden/Artefakte» (bis 10 Punkte) und «Hohe Qualität».

## Rahmen (08.12.2026)

- Netlify-Credits sind bis 28.12. aufgebraucht: Arbeit auf Branch `dev`, Merge in `main` erst danach. Tests nur lokal.
- Evaluation (Woche 14) lokal auf Aakashs Laptop mit der dev-Version; der getestete Stand bekommt einen Git-Tag und wird nach dem 28.12. separat deployt.

## Teil A – Automatisierte Tests

- Vitest als Entwicklungs-Abhängigkeit (wird nicht ausgeliefert), Befehl `npm test`.
- Unit-Tests ohne Datenbank für die Logik, die Fehler am ehesten versteckt:
  - `datum.js`: Woche, Kalenderwoche (inkl. Jahreswechsel, Woche 53), Tage verschieben über Monats- und Sommerzeitgrenzen, Begrüssung an den Grenzen 11 und 18 Uhr in Schweizer Zeit, «heute»/«gestern».
  - `pruefung.js`: alle Fehlermeldungen von Idee, Post und Konto, Pflichtfelder ab «In Arbeit», ungültige Daten (31. Februar, 25:00), zuständige Person ausserhalb des Teams.
  - `config.js`: nächster Status, Initialen, Personen suchen.
  - `toast.js`: alle Meldungen; «Rückgängig» nur, wenn der Post noch im erwarteten Zustand ist.
  - `passwort.js`: Hash-Format, richtiges und falsches Passwort, zufälliger Salt.
- Datenbank-Funktionen und Form Actions bleiben bei den bisherigen Prüfungen über den Entwicklungsserver (im Protokoll dokumentiert).

## Teil B – User Stories

- `docs/user-stories.md`: User Stories aus den Personas und der User Journey Map, gruppiert nach Epics (Konto & Team, Ideen, Einplanen, Wochenübersicht, Status), je mit Akzeptanzkriterien (Gegeben / Wenn / Dann), Priorität (MoSCoW) und Stand.
- Rückverfolgbarkeit: jede Story verweist auf Issue, Code und Test bzw. Prüfung; nicht umgesetzte Stories verweisen auf die Abgrenzung.

## Doku

README Kap. 4.2.2 (Tests) und 4.2.3 (User Stories) nach dem Schema, Kap. 3.4.2 «Vorgehen», Protokoll.

## Browser-Test (lokal)

1. `npm test` im Terminal von VS Code: alle Tests grün.
2. `docs/user-stories.md` in VS Code öffnen (Vorschau): Stimmen die Stories mit deiner Vorstellung von Lea und Oliver überein?
