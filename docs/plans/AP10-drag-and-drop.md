# AP10 – Karten im Board per Drag & Drop verschieben (#15)

Freigegeben von Aakash am 02.12.2026 («mach weiter!»).

## Entscheidungen (Aakash, 02.12.2026)

- Wunsch von Aakash; umgesetzt vor der Evaluation.
- Ziehen in alle Richtungen zwischen «In Arbeit», «Geplant» und «Veröffentlicht». Ideen weiterhin über «Einplanen».

## Ablauf

1. Post-Karte anfassen und in eine der drei Spalten ziehen (vor, zurück, auch über eine Spalte hinweg).
2. Beim Ziehen: Karte blasser, mögliche Zielspalten gestrichelt umrandet; «Ideen» nimmt nichts an.
3. Loslassen: Karte in der neuen Spalte, Toast «Status geändert: …» mit «Rückgängig» (setzt genau auf die Spalte vorher zurück).
4. Ablegen in derselben Spalte ändert nichts.

«Weiter zu …» bleibt als Alternative für Tastatur und Handy (dort funktioniert Ziehen im Browser nicht). Die Reihenfolge in einer Spalte bleibt nach Datum und Uhrzeit.

## Technik

- Eingebautes Drag & Drop des Browsers, keine Bibliothek.
- Form Action `status` im Board: Pflichtfelder prüfen wie bei «Weiter zu …», jedes der drei Ziele erlaubt; nach dem Loslassen wird ein verstecktes Formular mit `use:enhance` abgeschickt.
- «Rückgängig» bekommt den Status vorher in der Adresse (`&vorher=…`), auch nach «Weiter zu …»; der Server setzt nur zurück, wenn der Post noch auf dem erwarteten Status steht.
- Keine neuen sichtbaren Texte.

## Browser-Test

1. Karte von «In Arbeit» nach «Veröffentlicht» ziehen: Karte dort, Toast «Status geändert: Veröffentlicht.».
2. «Rückgängig»: Karte zurück in «In Arbeit».
3. Karte Richtung «Ideen» ziehen: Spalte nicht hervorgehoben, nichts ändert sich.
