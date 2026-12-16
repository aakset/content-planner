# Testfälle der Usability-Evaluation

Dieses Dokument beschreibt die fünf Testaufgaben aus [aufgaben.md](aufgaben.md) so, dass man sie nachvollziehen und wiederholen kann. Zusammen bilden sie den ganzen Ablauf der App: Konto erstellen → Team gründen → Person einladen → Idee festhalten → Idee einplanen und zuteilen → Stand bis «Veröffentlicht» nachführen. Pro Aufgabe steht:

- was vorher gilt (Startzustand)
- was die Testperson eingibt oder anklickt (Input)
- was die App danach zeigen muss (erwartetes Ergebnis)
- wann die Aufgabe als gelöst zählt

Die Aufgaben selbst sind für die Testpersonen neutral formuliert. Hier stehen dagegen die Begriffe der App.

| | |
|---|---|
| **Getestete Version** | Git-Tag `evaluation-v1` auf Branch `dev`, lokal mit `npm run dev` unter http://localhost:5173 |
| **Startdaten** | `npm run testdaten` vor jeder Testperson. Das löscht alle Konten auf `@test.invalid` samt Teams und Posts, also das Konto der letzten Testperson und Mia. |
| **Testperson** | startet abgemeldet auf der Seite «Anmelden»; Angaben laut Aufgabenblatt: Alex Muster, `alex@test.invalid`, eigenes Passwort, Team «VBC Seeblick» |
| **Mia** | spielt der Testleiter in einem privaten Fenster: Mia Keller, `mia@test.invalid`, beliebiges Passwort mit mindestens 8 Zeichen |
| **Bildschirm** | Laptop, Browserfenster in voller Breite |
| **Fragestellungen** | F1–F6, siehe [README.md](README.md#ziele-der-prüfung-fragestellungen) |

---

## T1 – Konto erstellen und Team gründen (Aufgabe 1, F1)

| | |
|---|---|
| **Startzustand** | Seite «Anmelden» (http://localhost:5173/login), niemand angemeldet |
| **Input** | 1. Unter dem Formular «Noch kein Konto? Konto erstellen» klicken.<br>2. Name «Alex Muster», E-Mail «alex@test.invalid», Passwort mit mindestens 8 Zeichen.<br>3. «Konto erstellen» klicken.<br>4. Auf der nächsten Seite rechts unter «Neues Team erstellen» bei Teamname «VBC Seeblick» eintippen.<br>5. «Erstellen» klicken. |
| **Erwartetes Ergebnis** | Nach Schritt 3 ist man angemeldet und sieht «Willkommen, Alex.» mit zwei Möglichkeiten: «Einem Team beitreten» (Einladungscode) und «Neues Team erstellen». Nach Schritt 5 erscheint das Dashboard mit Seitenleiste, der Begrüssung «Guten Morgen/Tag/Abend, Alex», einem leeren Wochenraster der aktuellen Woche und der Karte «Erste Schritte» (0 von 3 erledigt). Unten erscheint der Toast «Team erstellt. Den Einladungscode findest du unter «Team».». In der Seitenleiste steht «VBC Seeblick». |
| **Gelöst, wenn** | Das Dashboard des Teams «VBC Seeblick» ist zu sehen. |
| **Mögliche Fehler** | Die Testperson versucht zuerst, sich anzumelden: «E-Mail oder Passwort stimmt nicht.» (Umweg). Passwort zu kurz: «Das Passwort muss mindestens 8 Zeichen lang sein.». E-Mail schon vergeben: «Diese E-Mail-Adresse hat schon ein Konto.»; dann wurde `npm run testdaten` vergessen, Fehler des Testleiters, nicht der Testperson. Die Testperson tippt «VBC Seeblick» bei «Einladungscode» ein: «Diesen Einladungscode gibt es nicht.»; als Issue notieren. |

## T2 – Mia ins Team einladen (Aufgabe 2, F2)

| | |
|---|---|
| **Startzustand** | Dashboard des VBC Seeblick, Alex ist Admin und einziges Mitglied |
| **Input Testperson** | 1. In der Seitenleiste «Team» klicken. Das geht auch über «Lade dein Team ein» in «Erste Schritte».<br>2. Den Einladungscode vorlesen oder «Code kopieren» klicken und dem Testleiter sagen, dass Mia ein Konto erstellen und den Code unter «Einem Team beitreten» eingeben muss. |
| **Input Testleiter (als Mia)** | 3. Privates Fenster öffnen (Chrome: Cmd+Shift+N, Safari: Cmd+Shift+N), http://localhost:5173/registrieren.<br>4. Name «Mia Keller», E-Mail «mia@test.invalid», ein Passwort → «Konto erstellen».<br>5. Den Code der Testperson bei «Einladungscode» eintippen → «Beitreten».<br>6. Privates Fenster schliessen. |
| **Erwartetes Ergebnis** | Die Team-Seite zeigt «VBC Seeblick» und den Abschnitt «Einladungscode» mit einem Code aus «VB-» und fünf Ziffern (z. B. `VB-48213`). Darunter steht der Hinweis «Gib diesen Code neuen Mitgliedern. Sie geben ihn nach der Registrierung unter «Einem Team beitreten» ein.». Nach «Code kopieren» erscheint kurz «Code kopiert.». Mia landet nach Schritt 5 auf dem Dashboard des VBC Seeblick mit dem Toast «Willkommen im Team VBC Seeblick.». Bei der Testperson steht Mia nach dem nächsten Seitenwechsel unter «Mitglieder (2)», und in «Erste Schritte» ist «Lade dein Team ein» abgehakt. |
| **Gelöst, wenn** | Die Testperson gibt den richtigen Code weiter und Mia ist im Team. |
| **Beobachten** | Sucht die Testperson eine Einladung per E-Mail oder einen Link? Beides gibt es bewusst nicht, als Idee oder Issue notieren. Versteht sie, dass Mia zuerst ein eigenes Konto braucht? |

## T3 – Idee festhalten (Aufgabe 3, F3)

| | |
|---|---|
| **Startzustand** | Beliebige Seite im Team, z. B. die Team-Seite oder das Dashboard |
| **Input** | 1. In der Seitenleiste «+ Idee notieren» klicken. Das geht auch über «Notiere deine erste Idee» in «Erste Schritte».<br>2. Titel eintippen, z. B. «Neue Trikots vorstellen»; der genaue Wortlaut ist frei.<br>3. Eine passende Kategorie wählen, z. B. «Team & Mitglieder» oder «Sponsoring & Partner», oder mit «+ Neue Kategorie» eine eigene anlegen.<br>4. Notiz ist optional.<br>5. «Idee speichern» klicken. |
| **Erwartetes Ergebnis** | Ein Fenster «Idee notieren» öffnet sich über der aktuellen Seite. Nach dem Speichern schliesst es sich, man bleibt auf derselben Seite, und unten erscheint der Toast «Idee notiert.». Im Dashboard steht die Idee in der «Ideen-Ablage» mit farbigem Etikett der Kategorie, im Board in der Spalte «Ideen». In «Erste Schritte» ist «Notiere deine erste Idee» abgehakt. |
| **Gelöst, wenn** | Die Idee mit einer Kategorie steht in der Ideen-Ablage bzw. in der Spalte «Ideen» im Board. |
| **Mögliche Fehler** | Ohne Titel: «Gib einen Titel ein.». Ohne Kategorie: «Wähle eine Kategorie.». Das Fenster bleibt dabei offen, die Eingaben bleiben stehen. |

## T4 – Idee einplanen und Mia zuteilen (Aufgabe 4, F4)

| | |
|---|---|
| **Startzustand** | Idee «Neue Trikots vorstellen» aus T3 ist in der Ideen-Ablage; Mia ist im Team. Falls T3 nicht gelöst wurde, legt der Testleiter die Idee selbst an; im Protokoll vermerken. |
| **Input** | 1. Im Dashboard bei der Idee in der Ideen-Ablage «Einplanen» klicken. Das geht auch über «Plane eine Idee ein» in «Erste Schritte» oder im Board über die Spalte «Ideen» → «Einplanen».<br>2. Datum: Freitag nächster Woche. Beispiel: Test am Mi, 16.12.2026 → Fr, 25.12.2026.<br>3. Uhrzeit: 19:00.<br>4. Zuständig: von «Alex Muster» auf «Mia Keller» ändern.<br>5. Plattform: Instagram.<br>6. Status: «In Arbeit» ist vorgewählt; «Geplant» ist auch richtig.<br>7. «Post einplanen» klicken. |
| **Erwartetes Ergebnis** | An Stelle der Ideen-Ablage öffnet sich das Panel «Post einplanen» mit dem Titel der Idee. Zuständig ist mit Alex vorbelegt. Liegt das gewählte Datum in der angezeigten Woche, zeigt das Raster dort «Post landet hier». Nach dem Absenden springt das Dashboard in die Woche des Posts, also nächste Woche. Der Post steht am Freitag um 19:00 mit Instagram, Etikett der Kategorie und Mias Avatar. Der Toast lautet «Post eingeplant für Fr, 25. Dez, 19:00» (Datum je nach Testtag) und hat einen Knopf «Rückgängig». Die Idee ist aus der Ablage verschwunden, und «Erste Schritte» ist fertig und verschwindet. |
| **Gelöst, wenn** | Der Post steht am Freitag nächster Woche, 19:00, Instagram, zuständig Mia, Status In Arbeit oder Geplant. |
| **Mögliche Fehler** | Zuständig bleibt Alex, weil die Vorbelegung übersehen wird: ◐ oder ✗, als Issue notieren. Mia fehlt in der Auswahl «Zuständig»: Seite neu laden (Cmd+R) und im Protokoll vermerken. Ohne Plattform: «Wähle eine Plattform.». Ohne Datum oder Uhrzeit: «Wähle ein Datum.» bzw. «Wähle eine Uhrzeit.». Bei einem Fehler bleibt das Panel offen, die Eingaben bleiben stehen. Falscher Tag oder falsche Woche: als Fehler zählen und beobachten, ob die Testperson es bemerkt. |

## T5 – Stand bis «Veröffentlicht» nachführen (Aufgabe 5, F5)

| | |
|---|---|
| **Startzustand** | Post aus T4 im Status «In Arbeit» oder «Geplant», Dashboard zeigt nächste Woche |
| **Input (einer der drei Wege)** | **a)** «Board» öffnen → Karte → «Weiter zu Geplant», danach «Weiter zu Veröffentlicht». Wenn der Post schon «Geplant» ist, reicht der zweite Klick.<br>**b)** «Board» öffnen → Karte direkt in die Spalte «Veröffentlicht» ziehen.<br>**c)** Im Dashboard die Karte am Freitag anklicken → Seite «Post bearbeiten» → «Weiter zu …» (eine Stufe), oder bei «Status» «Veröffentlicht» wählen → «Änderungen speichern». |
| **Erwartetes Ergebnis** | Bei a) und b) bleibt man im Board. Die Karte steht in der Spalte «Veröffentlicht», beim Ziehen mit Animation. Der Toast lautet «Status geändert: Veröffentlicht.» mit «Rückgängig». Bei c) führt die App zurück ins Dashboard, mit «Status geändert: …» bzw. «Post gespeichert.». Im Wochenraster zeigt die Karte den Status «Veröffentlicht». |
| **Gelöst, wenn** | Der Post hat den Status «Veröffentlicht». |
| **Beobachten** | Welchen Weg wählt die Testperson (a, b oder c)? Ins Protokoll unter «Gewählter Weg». Stört bei a), dass zwei Klicks nötig sind? Bleibt die Testperson bei «Geplant» stehen, weil sie das für «erledigt» hält, zählt das als ✗ und kommt als Issue in die Auswertung (Benennung der Status). |

---

## Probedurchlauf vor dem ersten Test

Den Probedurchlauf macht Aakash einmal selbst, mit den Eingaben oben:

1. `npm run testdaten`, dann `npm run dev`; im Browser http://localhost:5173 öffnen. Ist noch jemand angemeldet, in der Seitenleiste «Abmelden».
2. T1–T5 nacheinander durchspielen, auch Mias Teil im privaten Fenster, und jedes erwartete Ergebnis abhaken.
3. Dauer messen. Alles zusammen sollte unter 4 Minuten liegen; Testpersonen brauchen etwa das Doppelte.
4. Danach nochmals `npm run testdaten`. Das löscht Alex und Mia, damit die erste Testperson dieselben E-Mail-Adressen verwenden kann.

Weicht etwas vom erwarteten Ergebnis ab, gilt das als Fehler im Prototyp oder in diesem Dokument. Vor den Tests klären, nicht während.

## Vor jeder Testperson

1. `npm run testdaten` in einem zweiten Terminal; `npm run dev` läuft weiter.
2. Im Browser die Seite neu laden. Weil das Konto der letzten Testperson gelöscht ist, erscheint die Seite «Anmelden». Falls nicht: «Abmelden».
3. Private Fenster der letzten Runde schliessen.
4. Neue Protokoll-Vorlage bereitlegen und die Stoppuhr auf null stellen.

## Auswertung pro Testfall

Pro Testperson und Testfall kommen ins [Protokoll](protokoll-vorlage.md):

- **Erfolg:** ✓ selbständig, ◐ mit Hinweis, ✗ nicht gelöst
- **Zeit** in Sekunden, vom Lesen der Aufgabe bis zur Lösung; bei T2 ohne die Zeit, die der Testleiter als Mia braucht
- **Fehler und Umwege:** Anzahl
- **Gewählter Weg und Beobachtungen**

Danach wird alles in [auswertung.md](auswertung.md) zusammengeführt.
