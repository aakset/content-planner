# Usability-Evaluation – Testplan

Nach dem Aufgabenblatt «Übung – Usability Evaluation» (Moodle). Von Aakash am 16.12.2026 freigegeben; am selben Tag auf seinen Wunsch umgestellt auf fünf Aufgaben, die zusammen den ganzen Ablauf zeigen (Konto erstellen bis «Veröffentlicht»).

Unterlagen in diesem Ordner:

| Datei | Wofür |
|---|---|
| [aufgaben.md](aufgaben.md) / [aufgaben.pdf](aufgaben.pdf) | Leitfaden für die Testperson: Ausgangslage, Angaben fürs Testkonto, fünf Aufgaben (ausdrucken) |
| [testfaelle.md](testfaelle.md) / [testfaelle.pdf](testfaelle.pdf) | Pro Aufgabe: Startzustand, Eingaben, erwartetes Ergebnis, wann gelöst; Probedurchlauf |
| [auswertungsformular.pdf](auswertungsformular.pdf) | Zum Ausdrucken, ein Exemplar pro Testperson: Ablauf (10 Min.), Protokoll mit Erfolg und Zeit je Aufgabe, Feedback-Grid, Issue-Tabelle mit Schweregrad, Ziele und Lösungsweg. Quelle: [auswertungsformular.html](auswertungsformular.html) |
| [protokoll-vorlage.md](protokoll-vorlage.md) | Pro Testperson: Kennzahlen je Aufgabe, Feedback Grid, Abschlussfragen | (gleicher Inhalt zum Abtippen)
| [sus.md](sus.md) / [sus.pdf](sus.pdf) | Fragebogen System Usability Scale (SUS) zum Ausfüllen am Schluss, mit Auswertung |
| [auswertung.md](auswertung.md) | Nach den Tests: Kennzahlen, SUS, Issue Map mit Schweregrad, Handlungsempfehlungen |
| `protokolle/` | Ausgefüllte, anonymisierte Protokolle (TP1, TP2, …) |

## Ziele der Prüfung (Fragestellungen)

Abgeleitet aus den Annahmen (README Kap. 2) und den User Stories ([docs/user-stories.md](../user-stories.md)):

| Nr. | Fragestellung | Aufgabe | User Stories |
|---|---|---|---|
| F1 | Schaffen neue Nutzende ohne Hilfe den Einstieg (Konto erstellen, Team gründen)? | A1 | US-01, US-03 |
| F2 | Ist verständlich, wie neue Leute ins Team kommen (Einladungscode statt Einladung per E-Mail)? | A2 | US-03, US-04 |
| F3 | Lässt sich eine Idee in wenigen Sekunden festhalten? | A3 | US-07, US-22 |
| F4 | Finden die Testpersonen ohne Hilfe den Weg von der Idee zum eingeplanten und zugeteilten Beitrag? | A4 | US-10, US-11, US-15 |
| F5 | Wird der Stand bis «Veröffentlicht» nachgeführt, und über welchen Weg (Knopf «Weiter zu …», Ziehen, Bearbeiten-Seite)? | A5 | US-18, US-19 |
| F6 | Wie gebrauchstauglich wirkt die App insgesamt? | SUS | – |

## Vorgehen

- **Moderiert, vor Ort** (on-site), am Laptop des Testleiters; lautes Denken.
- **Dauer** pro Testperson ca. 10 Minuten (wie im Unterricht): 1 Min. Begrüssung, 1 Min. Vorfragen, 6 Min. Aufgaben, 2 Min. SUS und Abschlussfragen.
- **Testleiter** (Aakash) stellt die Aufgaben schriftlich bereit, beobachtet, misst die Zeit, greift so wenig wie möglich ein, Diskussion erst am Schluss.
- **Getestete Version:** Branch `dev`, Git-Tag `evaluation-v1`; lokal gestartet mit `npm run dev`, weil Netlify bis 28.12. nicht baut. Runde 2 (`evaluation-v2`) ist seit dem 28.12.2026 separat deployt: https://evaluation-v2--contentplannnner.netlify.app. Runde 1 bleibt nur als Tag, weil sie noch das alte Datenformat (eine Kategorie pro Post) schreibt.

## Stichprobe

- Im Unterricht mindestens **2 Mitstudierende**, die den Prototyp noch nicht kennen (Vorgabe Aufgabenblatt).
- Ziel **4 Testpersonen** insgesamt; wenn möglich zusätzlich Personen aus der Zielgruppe (betreuen Social Media für einen Verein, eine Studierendengruppe oder einen kleinen Betrieb).
- Pro Person festhalten (anonym, Code TP1–TP5): Alter in Jahren (ungefähr), Rolle (Studium, Verein, Betrieb), Erfahrung mit Social-Media-Planung (keine / etwas / viel).

## Vorbereitung vor jeder Testperson (ca. 1 Minute)

1. Im Terminal von VS Code: `npm run testdaten`. Das löscht die Konten der letzten Runde (`alex@test.invalid`, `mia@test.invalid`) samt Team und Posts.
2. App läuft mit `npm run dev`; im Browser http://localhost:5173 neu laden, bis die Seite «Anmelden» erscheint. Fenster gross (Laptop-Breite), private Fenster der letzten Runde schliessen.
3. Protokoll-Vorlage für die Testperson bereitlegen (Datei kopieren nach `protokolle/TPx.md` oder ausgedruckt), Stoppuhr bereit.
4. Bei Aufgabe 2 spielt der Testleiter Mia: privates Fenster, Konto `mia@test.invalid` erstellen, mit dem Code der Testperson beitreten (Details in [testfaelle.md](testfaelle.md#t2--mia-ins-team-einladen-aufgabe-2-f2)).

## Ablauf und Moderation

1. **Begrüssung** (sinngemäss): «Danke, dass du mitmachst. Getestet wird die App, nicht du; Fehler sind für mich wertvoll. Bitte sag laut, was du denkst und suchst. Ich helfe nur, wenn du gar nicht weiterkommst. Die Notizen sind anonym.»
   **Vorfragen:** Machst du Social Media für einen Verein, ein Team oder nur privat? Womit planst du Posts heute?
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
| Gewählter Weg | z. B. bei A5: Knopf «Weiter zu …», Ziehen oder Bearbeiten-Seite; bei A3/A4: Seitenleiste oder «Erste Schritte» |
| SUS-Wert | 0–100 pro Person, danach Mittelwert (über 68 gilt als überdurchschnittlich) |

## Erwartete Lösungswege (nur für den Testleiter)

| Aufgabe | Erwarteter Weg | Gelöst, wenn |
|---|---|---|
| A1 | «Konto erstellen» → Name, E-Mail, Passwort → «Neues Team erstellen» «VBC Seeblick» → «Erstellen» | Dashboard des VBC Seeblick |
| A2 | «Team» → Einladungscode (`VB-…`) weitergeben; Testleiter tritt als Mia bei | Mia ist Mitglied |
| A3 | «+ Idee notieren» → Titel, Kategorie → «Idee speichern» | Idee in der Ablage/im Board |
| A4 | Ablage → «Einplanen» → Fr nächster Woche, 19:00, Mia, Instagram → «Post einplanen» | Post am Freitag nächster Woche, Instagram, Mia |
| A5 | Board → «Weiter zu …» bis Veröffentlicht oder in «Veröffentlicht» ziehen (auch über die Bearbeiten-Seite) | Status «Veröffentlicht» |

Eingaben und erwartete Ergebnisse im Detail: [testfaelle.md](testfaelle.md).
