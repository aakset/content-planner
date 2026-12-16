# Testfälle der Usability-Evaluation

Dieses Dokument beschreibt alle Testaufgaben aus [aufgaben.md](aufgaben.md) so, dass man sie nachvollziehen und wiederholen kann. Pro Aufgabe steht:

- was vorher gilt (Startzustand)
- was die Testperson eingibt oder anklickt (Input)
- was die App danach zeigen muss (erwartetes Ergebnis)
- wann die Aufgabe als gelöst zählt

Die Aufgaben selbst sind für die Testpersonen neutral formuliert. Hier stehen dagegen die Begriffe der App.

| | |
|---|---|
| **Getestete Version** | Git-Tag `evaluation-v1` auf Branch `dev`, lokal mit `npm run dev` |
| **Startdaten** | `npm run testdaten` vor jeder Testperson |
| **Angemeldet als** | Lea Mustermann (`lea@musterhausen.test`, Admin des Teams «TV Musterhausen») |
| **Bildschirm** | Laptop, Browserfenster in voller Breite |
| **Fragestellungen** | F1–F6, siehe [README.md](README.md#ziele-der-prüfung-fragestellungen) |

## Startzustand nach `npm run testdaten`

Die Beispielposts hängen von der aktuellen Woche ab. Es ist immer die Woche gemeint, in der getestet wird.

| Tag (diese Woche) | Uhrzeit | Titel | Status | Zuständig | Plattform |
|---|---|---|---|---|---|
| Montag | 19:00 | Rückblick Herbstlauf | Veröffentlicht | Oli | Instagram |
| Donnerstag | 18:00 | Neue Trainingszeiten im Winter | In Arbeit | Sara | Instagram |
| Freitag | 17:00 | Chlausturnier: Anmeldung offen | Geplant | Lea | Instagram |
| Samstag | 12:00 | Trainings-Challenge | Geplant | Tim | TikTok |

Dazu gibt es drei Ideen ohne Datum in der Ideen-Ablage:

- Mitglied des Monats vorstellen
- Blick hinter die Kulissen im Training
- Danke an unseren Sponsor

Das Team hat keine eigenen Kategorien, nur die 16 Standard-Kategorien. Der Einladungscode ist `TV-22390`.

**So sieht der Start aus:** Das Dashboard begrüsst Lea mit «Guten Morgen/Tag/Abend, Lea» und Zahlen für diese Woche (2 geplant, 1 in Arbeit, 3 Ideen). Darunter sind das Wochenraster der aktuellen Woche und die Ideen-Ablage.

---

## T1 – Beitrag am Samstag finden (Aufgabe 1, F1)

| | |
|---|---|
| **Startzustand** | Dashboard, aktuelle Woche |
| **Input** | Kein Klick nötig. Die Testperson liest im Wochenraster die Spalte «Samstag». |
| **Erwartetes Ergebnis** | In der Spalte Samstag steht eine Karte: «Trainings-Challenge», 12:00, TikTok, Kategorie «Trend & Challenge», Avatar von Tim. |
| **Gelöst, wenn** | Die Testperson nennt «Trainings-Challenge» und Tim. |
| **Mögliche Umwege** | Sie klickt die Karte an. Die Seite «Post bearbeiten» zeigt dieselben Angaben, das zählt auch als gelöst. Oder sie sucht im Board: das ist ein Umweg. |

## T2 – Idee mit neuer Kategorie festhalten (Aufgabe 2, F2)

| | |
|---|---|
| **Startzustand** | Dashboard |
| **Input** | 1. In der Seitenleiste «+ Idee notieren» klicken.<br>2. Titel eintippen, z. B. «Aufwärmvideo» (der genaue Wortlaut ist frei).<br>3. Bei der Kategorie «+ Neue Kategorie» aufklappen und «Trainingstipps» eintippen.<br>4. Notiz ist optional.<br>5. «Idee speichern» klicken. |
| **Erwartetes Ergebnis** | Ein Fenster «Idee notieren» öffnet sich über dem Dashboard; man bleibt auf der Seite. Nach dem Speichern schliesst sich das Fenster, und unten erscheint der Toast «Idee notiert.». Die Idee steht zuoberst in der Ideen-Ablage, mit dem Etikett «Trainingstipps» in einer neuen Farbe. Die Zahl der Ideen in der Begrüssung steigt auf 4. «Trainingstipps» gibt es ab jetzt als Kategorie im Team (sichtbar auf der Team-Seite unter «Kategorien»). |
| **Gelöst, wenn** | Die Idee mit der Kategorie «Trainingstipps» ist in der Ideen-Ablage oder in der Spalte «Ideen» im Board. |
| **Mögliche Fehler** | Ohne Titel: Meldung «Gib einen Titel ein.». Ohne Kategorie: «Wähle eine Kategorie.». Wählt die Testperson eine bestehende Kategorie (z. B. «Tipps & Wissen»), statt eine neue anzulegen: notieren als ◐. |

## T3 – Idee einplanen (Aufgabe 3, F3)

| | |
|---|---|
| **Startzustand** | Idee «Aufwärmvideo» aus T2 ist in der Ablage. Falls T2 nicht gelöst wurde: Der Testleiter legt die Idee vorher selbst an, oder die Testperson nimmt eine bestehende Idee. Im Protokoll vermerken. |
| **Input** | 1. Bei der Idee in der Ideen-Ablage auf «Einplanen» klicken. Das geht auch aus dem Board (Spalte «Ideen» → «Einplanen»).<br>2. Datum: Mittwoch nächster Woche. Beispiel: Test am Mi, 16.12.2026 → Mi, 23.12.2026.<br>3. Uhrzeit: 18:00.<br>4. Zuständig: von «Lea Mustermann» auf «Tim Keller» ändern.<br>5. Plattform: TikTok.<br>6. Status: «In Arbeit» ist vorgewählt; «Geplant» ist auch richtig.<br>7. «Post einplanen» klicken. |
| **Erwartetes Ergebnis** | An Stelle der Ideen-Ablage öffnet sich das Panel «Post einplanen» mit dem Titel der Idee. Zuständig ist mit Lea vorbelegt. Nach dem Wählen des Datums zeigt das Raster einen Platzhalter «Post landet hier», wenn der Tag in der angezeigten Woche liegt. Nach dem Absenden springt das Dashboard in die Woche des Posts (nächste Woche). Der Post steht am Mittwoch um 18:00 mit TikTok, «Trainingstipps» und Tims Avatar. Toast: «Post eingeplant für Mi, 23. Dez, 18:00» (Datum je nach Testtag), mit Knopf «Rückgängig». Die Idee ist aus der Ablage verschwunden. |
| **Gelöst, wenn** | Der Post steht am Mittwoch nächster Woche, 18:00, TikTok, zuständig Tim. Status In Arbeit oder Geplant. |
| **Mögliche Fehler** | Zuständig bleibt Lea (die Vorbelegung wird übersehen): Aufgabe ◐ oder ✗, als Issue notieren. Ohne Plattform: «Wähle eine Plattform.». Ohne Datum oder Uhrzeit: «Wähle ein Datum.» bzw. «Wähle eine Uhrzeit.». Bei einem Fehler bleibt das Panel offen, die Eingaben bleiben stehen. Falscher Tag oder falsche Woche: als Fehler zählen und beobachten, ob die Testperson es bemerkt. |

## T4 – Stand nachführen (Aufgabe 4, F4)

| | |
|---|---|
| **Startzustand** | «Neue Trainingszeiten im Winter» ist «In Arbeit», am Donnerstag dieser Woche. |
| **Input (einer der drei Wege)** | **a)** «Board» öffnen → Karte in der Spalte «In Arbeit» → «Weiter zu Geplant».<br>**b)** «Board» öffnen → Karte in die Spalte «Geplant» ziehen.<br>**c)** Im Dashboard die Karte am Donnerstag anklicken → Seite «Post bearbeiten» → «Weiter zu Geplant». |
| **Erwartetes Ergebnis** | Bei a) und b) bleibt man im Board. Die Karte steht in der Spalte «Geplant», bei Ziehen mit Animation. Toast «Status geändert: Geplant.» mit «Rückgängig». Bei c) führt die App zurück ins Dashboard, mit demselben Toast. In der Begrüssung steigt «geplant» um 1, «in Arbeit» sinkt um 1. |
| **Gelöst, wenn** | Der Post hat den Status «Geplant». |
| **Beobachten** | Welchen Weg wählt die Testperson (a, b oder c)? Ins Protokoll unter «Gewählter Weg». Wählt sie «Veröffentlicht», ist das falsch (der Beitrag ist noch nicht erschienen). Dann zählt es als ✗, ausser sie korrigiert es selbst, z. B. mit «Rückgängig». |

## T5 – Neues Mitglied ins Team holen (Aufgabe 5, F5)

| | |
|---|---|
| **Startzustand** | Beliebige Seite. Lea ist Admin. |
| **Input** | 1. In der Seitenleiste «Team» klicken.<br>2. Den Einladungscode lesen oder «Code kopieren» klicken. |
| **Erwartetes Ergebnis** | Auf der Team-Seite «TV Musterhausen» steht der Abschnitt «Einladungscode» mit `TV-22390` und dem Hinweis «Gib diesen Code neuen Mitgliedern. Sie geben ihn nach der Registrierung unter «Einem Team beitreten» ein.». Nach «Code kopieren» erscheint kurz «Code kopiert.». Darunter stehen die Mitglieder (4) und die Kategorien. |
| **Gelöst, wenn** | Die Testperson nennt den Code `TV-22390` oder kopiert ihn und kann sinngemäss sagen, dass Mia sich registrieren und den Code eingeben muss. |
| **Beobachten** | Sucht die Testperson eine Funktion «Mitglied einladen» per E-Mail? Das gibt es bewusst nicht, als Idee oder Issue notieren. |

## T6 – Datum korrigieren (Zusatzaufgabe, F3)

| | |
|---|---|
| **Startzustand** | Post «Aufwärmvideo» aus T3 am Mittwoch nächster Woche. |
| **Input** | 1. Im Dashboard zur nächsten Woche wechseln («Nächste Woche ›») und die Karte am Mittwoch anklicken. Das geht auch im Board über die Karte.<br>2. Auf der Seite «Post bearbeiten» das Datum auf Donnerstag nächster Woche ändern.<br>3. «Änderungen speichern» klicken. |
| **Erwartetes Ergebnis** | Die App führt dorthin zurück, wo man herkam (Dashboard nächste Woche oder Board). Toast «Post gespeichert.». Der Post steht jetzt am Donnerstag, alle anderen Angaben sind unverändert. |
| **Gelöst, wenn** | Der Post steht am Donnerstag nächster Woche, 18:00, TikTok, Tim. |
| **Mögliche Fehler** | Die Testperson löscht den Post und legt ihn neu an: gelöst, aber als Umweg zählen. |

---

## Probedurchlauf vor dem ersten Test

Den Probedurchlauf macht Aakash einmal selbst, mit den Eingaben oben:

1. `npm run testdaten`, dann `npm run dev`, als Lea anmelden.
2. T1–T6 nacheinander durchspielen und jedes erwartete Ergebnis abhaken.
3. Dauer messen. Alles zusammen sollte deutlich unter 3 Minuten liegen; Testpersonen brauchen etwa das Doppelte bis Dreifache.
4. Danach nochmals `npm run testdaten`, damit die erste Testperson saubere Daten hat.

Weicht etwas vom erwarteten Ergebnis ab, gilt das als Fehler im Prototyp oder in diesem Dokument. Vor den Tests klären, nicht während.

## Auswertung pro Testfall

Pro Testperson und Testfall kommen ins [Protokoll](protokoll-vorlage.md):

- **Erfolg:** ✓ selbständig, ◐ mit Hinweis, ✗ nicht gelöst
- **Zeit** in Sekunden, vom Lesen der Aufgabe bis zur Lösung
- **Fehler und Umwege:** Anzahl
- **Gewählter Weg und Beobachtungen**

Danach wird alles in [auswertung.md](auswertung.md) zusammengeführt.
