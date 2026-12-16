# Auswertung der Usability-Evaluation

_Wird nach den Tests ausgefüllt (aus den Protokollen in `protokolle/`). Grundlage: Aufgabenblatt «Übung – Usability Evaluation»._

**Getestete Version:** Git-Tag [`evaluation-v1`](https://github.com/aakset/content-planner/tree/evaluation-v1) (Branch `dev`, Commit [430f448](https://github.com/aakset/content-planner/commit/430f44860725f0b3015c12d8fb45c89e1bccc71e)), lokal mit `npm run dev`. Ausdruckbare Übersicht mit Version und Feedback: [auswertungsformular.pdf](auswertungsformular.pdf), ab Seite 2.

## Stichprobe

| Code | Profil (Alter ca., Rolle, Erfahrung Social-Media-Planung) | Datum | Ort |
|---|---|---|---|
| TP1 | _[TODO Aakash]_ | 16.12.2026 | _[TODO Aakash]_ |
| TP2 | _[TODO Aakash]_ | 16.12.2026 | _[TODO Aakash]_ |
| TP3 | | | |
| TP4 | | | |
| TP5 | | | |

## Kennzahlen

Erfolg: ✓ selbständig · ◐ mit Hinweis · ✗ nicht gelöst; Zeit in Sekunden.

| Aufgabe | TP1 | TP2 | TP3 | TP4 | TP5 | Erfolgsquote (✓) | Zeit Median |
|---|---|---|---|---|---|---|---|
| A1 Konto und Team | | | | | | | |
| A2 Mia einladen | | | | | | | |
| A3 Idee festhalten | | | | | | | |
| A4 Einplanen und zuteilen | | | | | | | |
| A5 Bis «Veröffentlicht» | | | | | | | |

**Gewählter Weg bei A5:** Knopf «Weiter zu …»: _ · Ziehen: _ · Bearbeiten-Seite: _

**SUS:** TP1 _ · TP2 _ · TP3 _ · TP4 _ · TP5 _ · **Mittelwert _**

## Issue Map

Zeilen: Testpersonen; Spalten: Arbeitsschritte mit Fragestellung. Jedes Issue bekommt eine ID (z. B. I-3.2 = Aufgabe 3, zweites Issue).

| | A1 Konto und Team (F1) | A2 Einladen (F2) | A3 Idee festhalten (F3) | A4 Einplanen und zuteilen (F4) | A5 Bis «Veröffentlicht» (F5) |
|---|---|---|---|---|---|
| **TP1** | | | | | |
| **TP2** | | | | | |
| **TP3** | | | | | |
| **TP4** | | | | | |
| **TP5** | | | | | |

## Bewertete Issues

Schweregrad nach Nielsen: 0 kein Problem · 1 kosmetisch · 2 klein · 3 gross · 4 Katastrophe. Priorität: hoch / tief / nichts ändern.

Feedback von TP1 und TP2 gemeinsam festgehalten. Die Ursache stammt aus dem Code; Schweregrad, Priorität und Empfehlung sind Vorschläge der KI, die Aakash prüft. «Idee» = neue Anforderung, kein Fehler.

| ID | Issue (Beobachtung) | Wie oft (TP) | Schweregrad | Priorität | Handlungsempfehlung |
|---|---|---|---|---|---|
| I-1 | Benennung der Navigation unklar: Unterschied der Bereiche (z. B. «Workspace», «Kalender») nicht klar. Ursache: «Dashboard», «Ideen-Board», «Team» sagen nicht, was dort zu finden ist | TP1, TP2 | 3 | hoch | Bereiche nach ihrem Inhalt benennen |
| I-2 | «Team» sollte «Team & Einstellungen» heissen. Ursache: Die Team-Seite enthält auch Einstellungen (Kategorien) | TP1, TP2 | 2 | hoch | Umbenennen in «Team & Einstellungen» |
| I-3 | «Team» wirkt immer markiert. Ursache: Der Kasten mit dem Teamnamen in der Seitenleiste hat dieselbe Hintergrundfarbe wie der aktive Menüpunkt | TP1, TP2 | 2 | hoch | Teamnamen anders darstellen, nur die aktuelle Seite hervorheben |
| I-4 | Beim Ziehen im Board hängt der Link am Mauszeiger, nicht die Karte. Ursache: Der Link in der Karte ist selbst ziehbar | TP1, TP2 | 3 | hoch | Link nicht ziehbar machen, ganze Karte als Vorschau |
| I-5 | Bis zu 3 Kategorien pro Post auswählen können (heute genau eine) | TP1, TP2 | Idee | offen | Mehrfachauswahl, höchstens 3 |
| I-6 | Profilverwaltung fehlt (Name, Rolle, Profilbild) | TP1, TP2 | Idee | offen | Profil unter «Einstellungen» bearbeiten |

## Zusammenfassung und Folgerungen

- **Ist das Konzept auf dem richtigen Weg?**
- **Wichtigste Erkenntnisse (2–4 Sätze):**
- **Umgesetzte Verbesserungen** (mit Commit und Issue; in README Kap. 4 dokumentieren, falls über den Mindestumfang hinaus):
