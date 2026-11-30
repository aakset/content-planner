# AP5 – Wochenansicht (Dashboard)

Freigegeben von Aakash am 30.11.2026.

## Ziel

Die Startseite `/` zeigt statt des Verbindungstests das Dashboard wie im Mockup S. 3: Begrüssung mit Zahlen, Wochenraster Mo–So und Ideen-Ablage.

## Entscheidungen (Aakash, 30.11.2026)

- Begrüssung nach Tageszeit (Schweizer Zeit): «Guten Morgen» bis 11 Uhr, «Guten Tag» bis 18 Uhr, danach «Guten Abend».
- Die Zahlen in der Begrüssung beziehen sich immer auf die aktuelle Woche, auch beim Blättern.
- Wochenwahl mit «‹ Vorherige Woche», Kalenderwoche mit Datumsbereich, «Nächste Woche ›» und «Zur aktuellen Woche» (nur bei anderen Wochen).

## Schritte

1. `datum.js`: Montag einer Woche, die 7 Tage einer Woche, Kalenderwoche (ISO), Tageszeit in Schweizer Zeit.
2. `/+page.server.js`: alle Posts laden, Woche über `?woche=JJJJ-MM-TT` (Montag); ohne oder mit ungültigem Wert die aktuelle Woche.
3. Wochenraster Mo–So: heutiger Tag hellblau; Post-Karten mit Plattform-Streifen, Plattform, Titel, Status-Punkt mit Text und Avatar, nach Uhrzeit sortiert; Klick öffnet die Bearbeiten-Seite.
4. Wochenwahl über dem Raster.
5. Ideen-Ablage rechts: die 3 neuesten Ideen (`IdeaCard`), darunter «Alle N Ideen ansehen» → `/board`.
6. Begrüssung «Guten Morgen/Tag/Abend, Lea» und «Diese Woche sind X Posts geplant, Y in Arbeit und Z Ideen in der Ablage.»
7. Komponenten `WochenTag.svelte` und `WochenPost.svelte`.
8. Unter 800px stehen die Tage untereinander.
9. Prüfen, committen, pushen, Doku.

Nicht in AP5: «Für dich diese/nächste Woche» (mögliche Erweiterung).

## Sichtbare Texte

- «Guten Morgen, Lea» · «Guten Tag, Lea» · «Guten Abend, Lea»
- «Diese Woche sind X Posts geplant, Y in Arbeit und Z Ideen in der Ablage.» (Einzahl bei 1: «1 Post», «1 Idee»)
- «‹ Vorherige Woche» · «KW 49 · 30. Nov – 6. Dez» · «Nächste Woche ›» · «Zur aktuellen Woche»
- «Ideen-Ablage» · «Noch keine Ideen in der Ablage.» · «Alle N Ideen ansehen»
- Fehler «Das Dashboard konnte nicht geladen werden. Versuch es später nochmals.»

## Browser-Test

1. Post für diese Woche einplanen → erscheint am richtigen Tag (nach Uhrzeit sortiert), Zahlen in der Begrüssung stimmen.
2. Woche vor und zurück → KW und Daten stimmen; «Zur aktuellen Woche» führt zurück.
3. Ideen-Ablage zeigt die 3 neuesten Ideen; «Alle … Ideen ansehen» führt zum Board.
