# AP7 – Abschluss

Freigegeben von Aakash am 01.12.2026.

## Ziel

README nach der Moodle-Vorlage, aufgeräumte Datenbank, Screenshots und eine Endkontrolle des ganzen Ablaufs.

## Entscheidungen (Aakash, 01.12.2026)

- Nicht umgesetzte Ideen (Login, Teams, Drag & Drop, Toast mit «Rückgängig» …) stehen in Kapitel 2 unter «Abgrenzung». Kapitel 4 enthält nur Umgesetztes.
- Kapitel 4.2.1 «Agenten-Workflow» als Entwurf nach dem Schema der Vorlage, markiert mit `[TODO Aakash]`. Ob dafür Punkte beansprucht werden, entscheidet Aakash.
- Screenshots macht die KI mit Chrome im Headless-Modus (keine neue Bibliothek), lokal, abgelegt in `docs/screenshots/`.

## Schritte

1. README nach der Vorlage (Reihenfolge, Nummern, Kapitelnamen unverändert):
   - Projektübersicht mit Titel, Autor, GitHub, Live-URL, Testzugänge «Nicht erforderlich»; Klasse, Figma-Link, getestete Version als `[TODO Aakash]`.
   - Kap. 1, 3.1–3.3, 3.5, 5 als Vorlage mit `[TODO Aakash]`; Kap. 2 nur «Abgrenzung».
   - Kap. 3.4.1 und 3.4.2 vollständig; Kap. 4.2.1 als Entwurf; Kap. 6.1/6.2 aus `docs/ki-einsatz.md`, 6.3 nur Stichpunkte; Kap. 7 Quellen und Lizenzen.
2. Testdaten mit Titel und ID auflisten; löschen nur nach OK von Aakash, einzeln per ID.
3. Screenshots: Dashboard, Ideen-Board, Idee notieren, Einplanen/Bearbeiten.
4. Endkontrolle: `npm run check`, `npm run build`, ganzer Ablauf mit eigener Testidee (notieren → einplanen → weiter bis Veröffentlicht → löschen), Handybreite.
5. `docs/ki-einsatz.md` und `AGENTS.md` nachführen, committen, pushen.

## Browser-Test

1. README auf GitHub lesen: stimmen Links, Bilder und Inhalt?
2. Netlify-Seite in einem privaten Fenster öffnen (ohne Netlify-Login): erscheint das Dashboard?
