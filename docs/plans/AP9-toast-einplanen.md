# AP9 – Einplanen im Dashboard und Toast mit «Rückgängig» (#2)

Freigegeben von Aakash am 02.12.2026.

## Ziel

Mockup S. 4 und 5 umsetzen: Von der Idee zum Post kommt man im Dashboard, ohne die Woche zu verlassen. Jede Aktion bestätigt ein Toast unten; wo sinnvoll, lässt sie sich rückgängig machen.

## Entscheidungen (Aakash, 02.12.2026)

- «Einplanen» auf Ideen-Karten führt im Board und in der Ablage ins Dashboard-Panel (wie Mockup-Workflow 3). Die Bearbeiten-Seite bleibt für eingeplante Posts.
- Alle Erfolgsmeldungen werden zum Toast. «Rückgängig» beim Einplanen und bei «Weiter zu …»; nicht beim Notieren, Speichern, Löschen.
- Der Toast bleibt, bis man ihn schliesst oder weiterklickt.
- Im Panel nur die Status «In Arbeit» und «Geplant».

## Ablauf

1. «Einplanen» → Dashboard mit Panel an Stelle der Ideen-Ablage (`/?einplanen=<id>`).
2. Panel: gelbe Ideen-Karte, darunter Titel des Posts, Datum, Uhrzeit, Zuständig (vorausgefüllt mit der angemeldeten Person), Plattform, Status.
3. Datum in der angezeigten Woche → gestrichelter Platzhalter «Post landet hier» (nur mit JavaScript).
4. «Post einplanen» → Woche des gewählten Datums, Toast «Post eingeplant für Fr, 4. Dez, 17:00» mit «Rückgängig». «Abbrechen» schliesst das Panel. Fehler: Panel bleibt offen, Meldungen bei den Feldern.

## Toast

| Aktion | Text | Rückgängig |
|---|---|---|
| Einplanen | «Post eingeplant für Fr, 4. Dez, 17:00» | ja → wieder Idee in der Ablage |
| «Weiter zu …» | «Status geändert: Geplant.» | ja → Status eine Stufe zurück |
| Idee notieren, Speichern, Löschen | wie bisher | nein |
| nach Rückgängig | «Rückgängig gemacht: Die Idee ist wieder in der Ablage.» / «Status zurückgesetzt: In Arbeit.» | – |
| Fehler | «Das konnte nicht rückgängig gemacht werden. Versuch es nochmals.» | – |

Grenze: Rückgängig beim Einplanen setzt Datum, Uhrzeit, Person und Plattform zurück, aber nicht einen im Panel geänderten Titel. Nach «Weiter zu …» auf der Bearbeiten-Seite wird nur der Status zurückgesetzt. (Ein vollständiges Rückgängig bräuchte eine Änderung am Datenmodell.)

## Technik

- Form Actions im Dashboard: `einplanen` (Prüfung wie bisher, nur In Arbeit/Geplant, Kategorie und Notiz bleiben) und `rueckgaengig` (prüft, ob der Post noch im erwarteten Zustand ist).
- Neue Komponenten `EinplanenPanel` und `Toast`; der Toast steht im Layout. `IdeaCard` führt zum Panel.

## Browser-Test

1. Idee in der Ablage einplanen, Datum dieser Woche: Platzhalter am richtigen Tag; danach Post im Raster, Toast mit Tag und Uhrzeit.
2. Im Toast «Rückgängig»: Idee wieder in der Ablage, Post weg aus der Woche.
3. Im Board «Weiter zu …», dann «Rückgängig»: Status springt zurück.
