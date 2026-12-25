# Auswertung der Usability-Evaluation

_Ausgewertet am 24.12.2026 (Runde 1) und 25.12.2026 (Runde 2) aus den Protokollen in `protokolle/`. Grundlage: Aufgabenblatt «Übung – Usability Evaluation»._

**Zwei Runden:** Runde 1 (TP1, TP2, 16.12.) prüfte `evaluation-v1`; daraus entstanden die Verbesserungen I-1 bis I-7. Runde 2 prüfte den verbesserten Stand `evaluation-v2` mit einer Fachperson (TP3, 24.12.) und zusätzlich mit einem simulierten KI-Durchgang (TP4, 25.12., keine Testperson). Runde 2 steht [unten](#runde-2-tp3-und-ki-durchgang).

**Getestete Version (Runde 1):** Git-Tag [`evaluation-v1`](https://github.com/aakset/content-planner/tree/evaluation-v1) (Branch `dev`, Commit [430f448](https://github.com/aakset/content-planner/commit/430f44860725f0b3015c12d8fb45c89e1bccc71e)), lokal mit `npm run dev`. Ausdruckbare Übersicht mit Version und Feedback: [auswertungsformular.pdf](auswertungsformular.pdf), ab Seite 2.

## Runde 1: TP1 und TP2

### Stichprobe

Durchgeführt wurden 2 der geplanten 5 Tests, beide in der Übung «Usability Evaluation» (Woche 14). Protokolle: [TP1](protokolle/TP1.md), [TP2](protokolle/TP2.md); Rohdaten: [eingabe.md](protokolle/eingabe.md).

| Code | Profil (Alter ca., Rolle, Erfahrung Social-Media-Planung) | Datum | Ort |
|---|---|---|---|
| TP1 | 23, Studium (Mitstudierende/r, kannte den Prototyp nicht), keine Erfahrung | 16.12.2026 | ZHAW, Unterricht |
| TP2 | 21, Studium (Mitstudierende/r, kannte den Prototyp nicht), wenig Erfahrung | 16.12.2026 | ZHAW, Unterricht |

### Kennzahlen

Erfolg: ✓ selbständig · ◐ mit Hinweis · ✗ nicht gelöst; Zeit in Sekunden. Bei zwei Personen ist der Median der Mittelwert der beiden Zeiten.

| Aufgabe | TP1 | TP2 | Erfolgsquote (✓) | Zeit Median | Fehler / Umwege |
|---|---|---|---|---|---|
| A1 Konto und Team | ✓ 25 | ✓ 15 | 2/2 | 20 | 1 (TP1: wollte sich zuerst anmelden) |
| A2 Mia einladen | ✓ 15 | ✓ 10 | 2/2 | 12,5 | 0 |
| A3 Idee festhalten | ✓ 30 | ✓ 40 | 2/2 | 35 | 0 |
| A4 Einplanen und zuteilen | ✓ 20 | ✓ 25 | 2/2 | 22,5 | 0 |
| A5 Bis «Veröffentlicht» | ✓ 10 | ✓ 15 | 2/2 | 12,5 | 0 |
| **Gesamt** | **100** | **105** | **10/10** | **102,5** | **1** |

**Gewählter Weg bei A5:** Knopf «Weiter zu …»: 0 · Ziehen: 1 (TP1) · Bearbeiten-Seite: 0 · nicht notiert: 1 (TP2)

**SUS:** TP1 **85** · TP2 **87,5** · **Mittelwert 86,25** (ausgefüllte Bögen: [TP1-sus.pdf](protokolle/TP1-sus.pdf), [TP2-sus.pdf](protokolle/TP2-sus.pdf); Rechnung in den Protokollen). Einordnung nach Sauro (2011): Durchschnitt etwa 68, ab etwa 80 gut. Beide Werte liegen über 80. Mit zwei Personen ist das nur ein Hinweis, keine gesicherte Aussage.

_[TODO Aakash: bestätigen, wann die SUS-Bögen ausgefüllt wurden (am 16.12. direkt nach dem Test oder später); bei «später» hier das Datum nennen]_

### Antworten auf die Fragestellungen

| Frage | Ergebnis |
|---|---|
| F1 Einstieg ohne Hilfe | Ja, beide selbständig (15–25 s). TP1 versuchte zuerst, sich anzumelden, und fand «Konto erstellen» erst danach (I-7). |
| F2 Einladen verständlich | Ja, beide in 10–15 s ohne Fehler. Störend war nur, dass «Team» immer markiert wirkte (I-3). |
| F3 Idee in wenigen Sekunden | Ja, aber die längste Aufgabe (30–40 s). Beide wollten mehr als eine Kategorie wählen (I-5). |
| F4 Von der Idee zum eingeplanten, zugeteilten Post | Ja, beide selbständig in 20–25 s, ohne Fehler. |
| F5 Stand bis «Veröffentlicht» | Ja, beide selbständig (10–15 s). TP1 zog die Karte im Board; dabei hing der Link statt der Karte am Mauszeiger (I-4). |
| F6 Gebrauchstauglichkeit (SUS) | 85 und 87,5, Mittelwert 86,25: gut. |

### Issue Map

Zeilen: Testpersonen; Spalten: Arbeitsschritte mit Fragestellung. Eingetragen ist, was während der Aufgabe beobachtet wurde; Punkte aus dem Gespräch am Schluss stehen unter «Allgemein».

| | A1 Konto und Team (F1) | A2 Einladen (F2) | A3 Idee festhalten (F3) | A4 Einplanen und zuteilen (F4) | A5 Bis «Veröffentlicht» (F5) | Allgemein |
|---|---|---|---|---|---|---|
| **TP1** | I-7 | I-3 | I-5 | – | I-4 | I-1, I-2, I-6 |
| **TP2** | – | I-3 | I-5 | – | I-1 | I-2, I-4, I-6 |

### Bewertete Issues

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
| I-7 | «Konto erstellen» auf der Anmeldeseite nicht ersichtlich genug: TP1 versuchte zuerst, sich ohne Konto anzumelden. Ursache: Der Weg zum Registrieren ist nur ein kleiner Link unter dem Formular («Noch kein Konto? Konto erstellen») | TP1 | 2 | hoch | «Konto erstellen» gleich gut sichtbar machen wie «Anmelden» |

### Zusammenfassung und Folgerungen

- **Ist das Konzept auf dem richtigen Weg?** Ja. Beide Testpersonen haben alle fünf Aufgaben selbständig gelöst (10 von 10), insgesamt in rund 100 Sekunden, mit einem einzigen Umweg. Der SUS-Mittelwert von 86,25 liegt im guten Bereich.
- **Wichtigste Erkenntnisse:** Der Ablauf von der Idee bis zum veröffentlichten Post ist verständlich; Probleme gab es nicht bei den Abläufen, sondern bei Benennung und Darstellung. Die Bereiche der Navigation waren nach Fachbegriffen benannt statt nach ihrem Inhalt, und der Teamname sah aus wie ein aktiver Menüpunkt. Das Ziehen im Board funktionierte, sah aber falsch aus. Beide wünschten sich mehrere Kategorien und ein eigenes Profil. Die Stichprobe ist klein und besteht nur aus Mitstudierenden, die Ergebnisse sind deshalb Hinweise.
- **Umgesetzte Verbesserungen** (Branch `dev`, Issue [#6](https://github.com/aakset/content-planner/issues/6)):

  | Issue | Umsetzung | Commit |
  |---|---|---|
  | I-1, I-2 | Navigation nach Inhalt: «Wochenplan», «Alle Posts», «Team & Einstellungen» (auch Seitentitel, Knöpfe, Meldungen) | [f71f995](https://github.com/aakset/content-planner/commit/f71f995) |
  | I-3 | Teamname ohne Hintergrund, nur durch eine Linie getrennt; der aktive Menüpunkt hat zusätzlich einen gelben Balken | [f71f995](https://github.com/aakset/content-planner/commit/f71f995) |
  | I-4 | Ganze Karte als Vorschau beim Ziehen, Link in der Karte nicht mehr ziehbar | [f71f995](https://github.com/aakset/content-planner/commit/f71f995) |
  | I-5 | Bis zu 3 Kategorien pro Idee und Post (Auswahl, Prüfung auf dem Server, Etiketten, alte Posts übernommen) | [064e31a](https://github.com/aakset/content-planner/commit/064e31a) |
  | I-6 | Profil unter «Team & Einstellungen»: Name, Avatar-Farbe, Rolle im Team, Profilbild | [04d8084](https://github.com/aakset/content-planner/commit/04d8084) |
  | I-7 | «Konto erstellen» als eigener Knopf unter «Anmelden»; Fehlermeldung bei falschen Angaben mit «Noch kein Konto? Konto erstellen» | [95ee660](https://github.com/aakset/content-planner/commit/95ee660) |

## Runde 2: TP3 und KI-Durchgang

**Getestete Version:** Git-Tag [`evaluation-v2`](https://github.com/aakset/content-planner/tree/evaluation-v2) (Branch `dev`, Commit [f89b4e1](https://github.com/aakset/content-planner/commit/f89b4e1)), lokal mit `npm run dev`. Enthält alle Verbesserungen aus Runde 1. Gleiche fünf Aufgaben wie in Runde 1.

### Stichprobe

| Code | Profil (Alter, Rolle, Erfahrung Social-Media-Planung) | Datum | Ort | Zählt als Testperson |
|---|---|---|---|---|
| TP3 | 29, freischaffende Social-Media-Managerin (Kanäle von Künstlerinnen und Künstlern), viel Erfahrung | 24.12.2026, abends | privates Treffen, Laptop des Testleiters | ja ([Protokoll](protokolle/TP3.md)) |
| TP4 | **KI-simuliert** (Claude in der Rolle: 63, Vereinsmitglied, keine Erfahrung) | 25.12.2026 | Browser, 1152 × 640 px | **nein** ([Durchgang](protokolle/TP4-ki.md)) |

TP3 ist die erste Person mit Fachwissen aus der Zielgruppe (plant täglich Beiträge). Bei TP3 wurden keine Zeiten gemessen, und der SUS-Bogen wurde vergessen. TP4 ist ein Durchgang der KI in einer Rolle, ähnlich einem Cognitive Walkthrough: Die Reaktionen der App sind echt, Umwege und Zitate simuliert. TP4 liefert deshalb nur Befunde, die im Code nachgeprüft wurden, und fliesst in keine Kennzahl ein.

### Kennzahlen (nur TP3)

| Aufgabe | TP3 | Fehler / Umwege | Verbesserung aus Runde 1 bestätigt? |
|---|---|---|---|
| A1 Konto und Team | ✓ | 0 | ja: direkt über den Knopf «Konto erstellen» (I-7) |
| A2 Mia einladen | ✓ | 0 | ja: fand «Team & Einstellungen» ohne Suchen (I-1, I-2) |
| A3 Idee festhalten | ✓ | 0 | ja: 3 Kategorien gewählt, Grenze verstanden (I-5) |
| A4 Einplanen und zuteilen | ✓ | 1 (wollte die Idee auf den Tag ziehen, S-1) | – |
| A5 Bis «Veröffentlicht» | ✓ | 0 | ja: Ziehen in «Alle Posts» auf Anhieb (I-4) |

**Zusammen mit Runde 1:** 3 Testpersonen, 15 von 15 Aufgaben selbständig gelöst, 2 Umwege. Zeiten und SUS weiterhin nur von TP1 und TP2 (SUS-Mittelwert 86,25).

**Gewählter Weg bei A5 (alle Testpersonen):** Ziehen: 2 (TP1, TP3) · «Weiter zu …»: 0 · Bearbeiten-Seite: 0 · nicht notiert: 1 (TP2)

### Issue Map

| | A1 Konto und Team (F1) | A2 Einladen (F2) | A3 Idee festhalten (F3) | A4 Einplanen und zuteilen (F4) | A5 Bis «Veröffentlicht» (F5) | Allgemein |
|---|---|---|---|---|---|---|
| **TP3** | – | S-5 | – | S-1, S-4, S-6 | – | S-10 |
| _TP4 (KI, simuliert)_ | _S-7_ | – | _S-3_ | _S-8, S-9_ | _S-2_ | – |

### Bewertete Befunde

Schweregrad nach Nielsen (0–4) und Priorität sind Vorschläge der KI; umgesetzt wurde, was Aakash am 25.12.2026 gewählt bzw. freigegeben hat («Mach alles, was du machen kannst»). Jeder Befund wurde im Code nachgeprüft (Spalte «Ursache»).

| ID | Befund | Quelle | Ursache im Code | Schweregrad | Stand |
|---|---|---|---|---|---|
| S-1 | Ideen lassen sich nicht aus der Ablage auf einen Tag im Wochenplan ziehen | TP3 | Ziehen gibt es nur im Board | 2 | **teilweise umgesetzt**: Tag per Klick statt per Ziehen («Hier einplanen» an jedem Tag, solange das Panel offen ist); Ziehen auf einen Tag bleibt in der Abgrenzung |
| S-2 | «Post bearbeiten»: Verlassen ohne Speichern verwirft Änderungen ohne Warnung; bei 640 px Höhe liegt «Änderungen speichern» unter dem Bildrand | TP4 (KI) | keine Warnung beim Verlassen | 3 | **umgesetzt**: Rückfrage «Deine Änderungen sind noch nicht gespeichert. Seite trotzdem verlassen?», beim Schliessen oder Neuladen die Rückfrage des Browsers; «Abbrechen» verwirft ohne Rückfrage. Der Speichern-Knopf bleibt, wo er ist |
| S-3 | Klick auf «Titel» im Fenster «Idee notieren» aktiviert das Feld nicht | TP4 (KI) | Überschrift und Feld hatten dieselbe ID `fenster-titel`, die Beschriftung zeigte auf die Überschrift | 2 | **umgesetzt** ([c9d2d40](https://github.com/aakset/content-planner/commit/c9d2d40)) |
| S-4 | Uhrzeit fehlt auf den Karten im Wochenplan und in «Alle Posts» | TP3 | Karten zeigen nur Titel, Kategorien, Person, Plattform | 2 | **umgesetzt**: Uhrzeit fett über der Plattform im Wochenplan, «Fr, 1. Jan, 19:00» in «Alle Posts» |
| S-5 | «Code kopieren» ohne sichtbare Rückmeldung | TP3 | Verweigert der Browser die Zwischenablage, wurde der Fehler nicht abgefangen; im Normalfall erscheint «Code kopiert.» klein daneben | 2 | **umgesetzt**: bei Fehler «Kopieren ging nicht, schreib den Code ab.» ([c9d2d40](https://github.com/aakset/content-planner/commit/c9d2d40)) |
| S-6 | «Einplanen» schlägt kein Datum aus der gewählten Woche vor und zeigt die Notiz der Idee nicht | TP3 | Datum startet leer, Notiz nicht im Panel | 1 | **umgesetzt**: Notiz im Panel; Datum per «Hier einplanen» im Raster. Ein vorausgefülltes Datum wurde bewusst nicht gewählt, weil vorbelegte Felder übersehen werden (siehe S-9) |
| S-7 | Falscher Einladungscode: Meldung verweist nicht auf «Neues Team erstellen» | TP4 (KI) | Text der Meldung | 2 | **umgesetzt**: «Diesen Einladungscode gibt es nicht. Noch kein Team? Erstelle rechts ein neues.» ([c9d2d40](https://github.com/aakset/content-planner/commit/c9d2d40)) |
| S-8 | Bei 1024–1152 px Breite liegt die Ideen-Ablage unter dem Bildrand, in «Alle Posts» ist «Veröffentlicht» abgeschnitten | TP4 (KI) | feste Höhe der Tagesspalten, Breite der Board-Spalten | 2 | **umgesetzt**: Tagesspalten unter 1200 px weniger hoch, Board-Spalten ab 10,5 rem; bei 1024 × 640 und 1152 × 640 geprüft |
| S-9 | Panel «Post einplanen»: Status «In Arbeit» und Zuständig (eigene Person) sind vorgewählt; die Meldung sagt trotzdem «Post eingeplant» | TP4 (KI) | Vorbelegung nach Mockup | 2 | offen, bewusst so gelassen (Mockup) |
| S-10 | Ein Beitrag für Instagram und TikTok zugleich | TP3 | eine Plattform pro Post | Idee | nicht umgesetzt (neue Anforderung) |

### Folgerungen aus Runde 2

- **Die Verbesserungen aus Runde 1 wirken:** TP3 löste alle Aufgaben selbständig; bei A1, A2, A3 und A5 traten die früheren Probleme (I-1 bis I-7) nicht mehr auf. Der KI-Durchgang bestätigt das für I-7 (Link in der Fehlermeldung).
- **Neue Probleme liegen beim Einplanen:** Eine Fachperson erwartet, Ideen direkt auf einen Tag zu ziehen und Uhrzeiten auf den Karten zu sehen (S-1, S-4). Für einen Verein reicht der heutige Weg («Für einen Verein ja»), für Profis nicht.
- **Grenzen:** Nur eine zusätzliche echte Person, ohne Zeiten und SUS. Die Befunde aus TP4 sind nachgeprüfte Schwachstellen der App, aber kein Beleg für das Verhalten echter Nutzender.
