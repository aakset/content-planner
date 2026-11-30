# AP6 – Status weiterschalten

Freigegeben von Aakash am 30.11.2026.

## Ziel

Ein Post lässt sich mit einem Klick eine Stufe weiterschalten: In Arbeit → Geplant → Veröffentlicht.

## Entscheidungen (Aakash, 30.11.2026)

- Auf der Bearbeiten-Seite speichert «Weiter zu …» alle Eingaben mit und setzt den Status eine Stufe weiter.
- Meldung im Board: «Status geändert: Geplant.» bzw. «Status geändert: Veröffentlicht.»
- Knöpfe im Board (Karten «In Arbeit» und «Geplant») und auf der Bearbeiten-Seite; nicht im Dashboard. Ideen behalten «Einplanen».

## Schritte

1. `posts.js`: `statusSetzen(id, status)`; nächste Stufe aus der Reihenfolge in `STATUS` (`config.js`).
2. Board: Form Action `weiter` (Post laden, nächste Stufe bestimmen, Pflichtfelder prüfen, speichern). `PostCard`: Titel-Bereich ist der Link zur Bearbeiten-Seite, darunter der Knopf (ein Knopf darf nicht in einem Link stehen).
3. Bearbeiten-Seite: bei In Arbeit und Geplant Knopf «Weiter zu …» neben «Änderungen speichern»; speichert alles mit, danach zum Board. Bei Fehlern bleibt die Seite mit Meldungen, Status unverändert.
4. Prüfen, committen, pushen, Doku.

Nicht in AP6: Knöpfe auf den Dashboard-Karten (mögliche Erweiterung). Zurückschalten weiterhin über die Status-Auswahl.

## Sichtbare Texte

- «Weiter zu Geplant» · «Weiter zu Veröffentlicht»
- «Status geändert: Geplant.» · «Status geändert: Veröffentlicht.»
- «Der Status konnte nicht geändert werden. Versuch es nochmals.»

## Browser-Test

1. Board: bei «Test AP5» «Weiter zu Veröffentlicht» → Karte unter Veröffentlicht ohne Knopf, Meldung «Status geändert: Veröffentlicht.».
2. Karte unter In Arbeit öffnen, Titel ändern, «Weiter zu Geplant» → Karte mit neuem Titel unter Geplant.
3. Auf der Bearbeiten-Seite Datum löschen, «Weiter zu …» → «Wähle ein Datum.», Status unverändert.
