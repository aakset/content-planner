# Usability-Evaluation – Testplan

Nach dem Aufgabenblatt «Übung – Usability Evaluation» (Moodle). Von Aakash am 16.12.2026 freigegeben.

Unterlagen in diesem Ordner:

| Datei | Wofür |
|---|---|
| [aufgaben.md](aufgaben.md) / [aufgaben.pdf](aufgaben.pdf) | Ausgangslage und Aufgaben für die Testpersonen (ausdrucken oder auf dem Handy zeigen) |
| [testfaelle.md](testfaelle.md) / [testfaelle.pdf](testfaelle.pdf) | Pro Aufgabe: Startzustand, Eingaben, erwartetes Ergebnis, wann gelöst; Probedurchlauf |
| [protokoll-vorlage.md](protokoll-vorlage.md) | Pro Testperson: Kennzahlen je Aufgabe, Feedback Grid, Abschlussfragen |
| [sus.md](sus.md) / [sus.pdf](sus.pdf) | Fragebogen System Usability Scale (SUS) zum Ausfüllen am Schluss, mit Auswertung |
| [auswertung.md](auswertung.md) | Nach den Tests: Kennzahlen, SUS, Issue Map mit Schweregrad, Handlungsempfehlungen |
| `protokolle/` | Ausgefüllte, anonymisierte Protokolle (TP1, TP2, …) |

## Ziele der Prüfung (Fragestellungen)

Abgeleitet aus den Annahmen (README Kap. 2) und den User Stories ([docs/user-stories.md](../user-stories.md)):

| Nr. | Fragestellung | Aufgabe | User Stories |
|---|---|---|---|
| F1 | Erfassen die Testpersonen die Wochenübersicht auf Anhieb (was erscheint wann, wer ist zuständig)? | A1 | US-15 |
| F2 | Lässt sich eine Idee in wenigen Sekunden festhalten, auch mit einer neuen Kategorie? | A2 | US-07, US-22 |
| F3 | Finden die Testpersonen ohne Hilfe den Weg von der Idee zum eingeplanten Beitrag? | A3 | US-10, US-11 |
| F4 | Wird der Stand eines Beitrags nachgeführt, und welcher Weg wird gewählt (Knopf «Weiter zu …» oder Ziehen)? | A4 | US-18, US-19 |
| F5 | Ist verständlich, wie neue Leute ins Team kommen (Einladungscode)? | A5 | US-03, US-04 |
| F6 | Wie gebrauchstauglich wirkt die App insgesamt? | SUS | – |

## Vorgehen

- **Moderiert, vor Ort** (on-site), am Laptop des Testleiters; lautes Denken.
- **Dauer** pro Testperson ca. 10 Minuten (wie im Unterricht): 1 Min. Begrüssung, 6–7 Min. Aufgaben, 2 Min. SUS und Abschlussfragen.
- **Testleiter** (Aakash) stellt die Aufgaben schriftlich bereit, beobachtet, misst die Zeit, greift so wenig wie möglich ein, Diskussion erst am Schluss.
- **Getestete Version:** Branch `dev`, Git-Tag `evaluation-v1`; lokal gestartet mit `npm run dev`, weil Netlify bis 28.12. nicht baut. Nach dem 28.12. wird dieser Stand separat deployt.

## Stichprobe

- Im Unterricht mindestens **2 Mitstudierende**, die den Prototyp noch nicht kennen (Vorgabe Aufgabenblatt).
- Ziel **5 Testpersonen** insgesamt; wenn möglich zusätzlich Personen aus der Zielgruppe (betreuen Social Media für einen Verein, eine Studierendengruppe oder einen kleinen Betrieb).
- Pro Person festhalten (anonym, Code TP1–TP5): Alter in Jahren (ungefähr), Rolle (Studium, Verein, Betrieb), Erfahrung mit Social-Media-Planung (keine / etwas / viel).

## Vorbereitung vor jeder Testperson (ca. 1 Minute)

1. Im Terminal von VS Code: `npm run testdaten` (gleiche Startdaten für alle: Demo-Team, Beispielposts dieser Woche).
2. App läuft mit `npm run dev`; im Browser als `lea@musterhausen.test` anmelden, Dashboard öffnen, Fenster gross (Laptop-Breite).
3. Protokoll-Vorlage für die Testperson bereitlegen (Datei kopieren nach `protokolle/TPx.md` oder ausgedruckt), Stoppuhr bereit.

## Ablauf und Moderation

1. **Begrüssung** (sinngemäss): «Danke, dass du mitmachst. Getestet wird die App, nicht du; Fehler sind für mich wertvoll. Bitte sag laut, was du denkst und suchst. Ich helfe nur, wenn du gar nicht weiterkommst. Die Notizen sind anonym.»
2. **Ausgangslage** vorlesen lassen, dann Aufgabe für Aufgabe. Zeit ab dem Lesen der Aufgabe bis zur Lösung messen.
3. **Während der Aufgabe:** nicht erklären. Bei längerem Stocken nachfragen: «Was suchst du gerade?», «Was erwartest du hier?». Nach etwa 2 Minuten ohne Fortschritt einen kleinen Hinweis geben und im Protokoll als «mit Hinweis» markieren.
4. **Nach jeder Aufgabe** kurz: «Wie sicher bist du, dass das geklappt hat?» und «War etwas unklar?»
5. **Am Schluss:** SUS ausfüllen lassen (sus.pdf, ausgedruckt), dann Abschlussfragen (siehe Protokoll-Vorlage), Gesamteindruck notieren.

## Kennzahlen

| Kennzahl | Erhebung |
|---|---|
| Erfolg je Aufgabe | ✓ selbständig · ◐ mit Hinweis · ✗ nicht gelöst |
| Zeit je Aufgabe | Sekunden vom Lesen bis zur Lösung |
| Fehler / Umwege | Anzahl falscher Klicks, abgebrochener Wege oder falscher Eingaben |
| Gewählter Weg | z. B. bei A4: Knopf «Weiter zu …» oder Ziehen; bei A2: Fenster oder Seite |
| SUS-Wert | 0–100 pro Person, danach Mittelwert (über 68 gilt als überdurchschnittlich) |

## Erwartete Lösungswege (nur für den Testleiter)

| Aufgabe | Erwarteter Weg | Gelöst, wenn |
|---|---|---|
| A1 | Dashboard → Samstag im Wochenraster | nennt «Trainings-Challenge» und Tim (TikTok, 12:00) |
| A2 | «+ Idee notieren» → Titel → «+ Neue Kategorie» «Trainingstipps» → «Idee speichern» | Idee mit Kategorie «Trainingstipps» in der Ablage/im Board |
| A3 | Ablage oder Board → «Einplanen» → Datum, 18:00, Tim, TikTok → «Post einplanen» (Woche wechselt) | Post am Mittwoch nächster Woche, TikTok, Tim |
| A4 | Board → «Neue Trainingszeiten im Winter» → «Weiter zu Geplant» oder in «Geplant» ziehen (auch über die Bearbeiten-Seite möglich) | Status «Geplant» |
| A5 | «Team» → Einladungscode (`TV-22390`), «Code kopieren» | nennt den Code bzw. kopiert ihn |
| Zusatz | Post im Wochenraster oder Board öffnen → Datum ändern → «Änderungen speichern» | Datum Donnerstag nächster Woche |
