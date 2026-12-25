# Video-Drehbuch mit Sprechtext (Voice-over)

Für das kommentierte Video der Finalabgabe. Aakash nimmt Bild und Stimme selbst auf.

## 1. Vorgaben für das Video

| Vorgabe | Umsetzung in diesem Drehbuch |
| --- | --- |
| **Länge ca. 5 Minuten, höchstens 10 Minuten** | Geplant sind **6:15 Minuten** (Szenen 1–9). Ohne die freiwillige Szene 8 sind es 5:35. **Harte Grenze: 9:30**, damit bis 10:00 Reserve bleibt. |
| **Selbst gesprochen** | Du sprichst den Text selbst, keine KI-Stimme und keine Text-zu-Sprache. Der Text ist ein Vorschlag; du darfst ihn frei in deinen Worten sagen. |
| **Kommentiert** | Zu jeder Szene gibt es einen Sprechtext. Er sagt, was man sieht und warum es für das Team nützlich ist. |
| **Nur die Funktionalität zeigen** | Gezeigt wird nur die laufende App: kein Code, keine README, keine Folien, kein Figma. Prozess, Evaluation und KI-Einsatz stehen in der README. |
| **Ganzer Hauptworkflow** | Der Workflow wird vollständig gezeigt: Idee notieren → einplanen (Datum, Uhrzeit, zuständige Person, Plattform) → in der Wochenansicht sehen → Status bis «Veröffentlicht». Dazu kommen Bearbeiten und Fehlermeldung (Szenen 3–6). |
| **Erweiterungen sichtbar** | Folgende Erweiterungen sind im Bild:<br>• Einplanen im Wochenplan mit Toast und «Rückgängig» (4.1.1)<br>• Drag & Drop (4.1.2)<br>• Login, Teams und Einladungscode (4.1.3)<br>• eigene Kategorien (4.1.4) und bis 3 pro Post (4.1.6)<br>• Fenster «Idee notieren» und Animationen (4.1.5)<br>• Profil und Profilbild (4.1.7)<br>• vergessene Posts (4.1.8)<br>• Verbesserungen aus der Evaluation: Menünamen, Ziehen der ganzen Karte, Knopf «Konto erstellen» |
| **Urheberrecht** | Als Profilbild nimmst du ein eigenes Foto oder ein selbst gemachtes Bild. Keine Musik, ausser sie ist lizenzfrei und die Quelle steht in der README (Kap. 7). Im Bild sind keine fremden Logos und keine echten Personendaten. |
| **Datenschutz** | Das Passwort der Demo-Konten ist nie lesbar im Bild; das Feld zeigt nur Punkte. Kein Passwort-Manager-Fenster und keine Benachrichtigungen sind im Bild. |
| **Abgabe** | Als **Datei** auf Moodle (laut «Anforderungen und Bewertung», Abschnitt «Abgabe & Termine»), zusammen mit Repo-URL und ZIP. Den Dateinamen trägst du in der README unter «Projektübersicht & Zugänge» ein. |
| **Sprache** | Hochdeutsch, Schweizerdeutsch oder Englisch. Der Sprechtext ist Hochdeutsch; du darfst ihn auch auf Schweizerdeutsch sprechen. Du musst im Video nicht zu sehen sein. |
| **Kein Vorgehen, kein Code** | Laut Aufgabenstellung geht das Video nicht auf die Entstehung des Prototyps und nicht auf den Code ein. Das Drehbuch zeigt nur die App. |

**Sprechtempo:** etwa 130 Wörter pro Minute, ruhig und deutlich. Die Zeiten in der Tabelle unten sind so berechnet.

## 2. Vorbereitung (etwa 15 Minuten vor der Aufnahme)

1. **Startdaten neu anlegen:** `npm run testdaten`, am selben Tag wie die Aufnahme. Die Beispielposts liegen in der aktuellen Woche, dazu kommt der vergessene Post «Spielbericht vom Samstag» aus der Woche davor. Das Skript entfernt auch alle Testkonten auf `@test.invalid` und setzt die Profile der Demo-Konten zurück.
   - **Am besten von Montag bis Donnerstag aufnehmen.** Ab Freitag ist auch «Neue Trainingszeiten im Winter» (Donnerstag) vorbei; dann sagt die Begrüssung «2 Posts», und du passt den Satz in Szene 3 an.
2. **App starten:** entweder lokal mit `npm run dev`, oder nach dem Deployment (29.01.) die Live-Version. Sag im Video nur dann «online», wenn du wirklich die Live-Version zeigst.
3. **Browser:**
   - Chrome mit einem frischen Profil oder Gastprofil, damit keine Lesezeichen und Erweiterungen sichtbar sind.
   - Fenster etwa 1440 × 900, Zoom 100–110 %.
   - Die Adressleiste darf sichtbar sein.
4. **Zweites Fenster für Szene 8:** ein Inkognito-Fenster mit der Anmeldeseite (`/login`), daneben bereitgelegt.
5. **Profilbild bereitlegen:** ein eigenes Foto (JPG oder PNG) auf dem Schreibtisch.
6. **Stören vermeiden:**
   - Mitteilungen ausschalten («Nicht stören»).
   - Andere Fenster schliessen.
   - In den Systemeinstellungen ist «Bewegung reduzieren» **aus**, damit die Animationen sichtbar sind.
7. **Aufnahme:**
   - macOS: Bildschirmaufnahme mit `Cmd + Shift + 5`, Mikrofon «MacBook-Mikrofon» oder ein Headset.
   - Alternative: OBS.
   - **Empfehlung:** Nimm zuerst nur das Bild auf und folge dabei den Klicks in der Tabelle, langsam und mit kurzen Pausen. Sprich danach den Text als Voice-over passend zum Bild ein, zum Beispiel in iMovie.
8. **Probedurchlauf:** einmal ohne Aufnahme alles durchklicken. Danach erneut `npm run testdaten` ausführen, damit die Daten wieder sauber sind.

## 3. Ablauf mit Sprechtext

Die Zeiten sind Richtwerte und laufen über das ganze Video. In der Spalte «Bild» steht, was du klickst; die Texte in «…» stehen so in der App.

| # | Zeit | Bild (was du klickst) | Sprechtext |
| --- | --- | --- | --- |
| 1 | 0:00–0:25 | Seite «Anmelden». Zum Schluss kurz mit der Maus auf den Knopf «Konto erstellen» zeigen, nicht klicken. | Das ist der Content-Planer, ein Prototyp für kleine Social-Media-Teams, zum Beispiel für einen Verein. Ideen für Posts auf Instagram und TikTok werden gesammelt, für einen Tag eingeplant und bis zur Veröffentlichung verfolgt. Ich zeige euch den ganzen Ablauf am Beispiel des Turnvereins Musterhausen. Wer neu ist, beginnt hier mit «Konto erstellen». |
| 2 | 0:25–0:45 | Beim Feld «E-Mail» `lea@musterhausen.test` eintippen, das Passwort eintippen (nur Punkte sichtbar), dann «Anmelden». | Ich melde mich als Lea an. Sie ist im Vorstand und Admin des Teams. Jedes Team sieht nur seine eigenen Ideen und Posts. |
| 3 | 0:45–1:35 | «Wochenplan»: zuerst die Begrüssung mit den Zahlen und den roten Hinweis darunter zeigen. Dann mit der Maus über das Wochenraster fahren. Einmal «Nächste Woche ›» klicken, dann «Zur aktuellen Woche». Zum Schluss auf die «Ideen-Ablage» rechts zeigen. | Auf dem Wochenplan sehe ich sofort, was diese Woche ansteht: oben die Begrüssung mit den Zahlen der Woche. Rot darunter erinnert mich die App an einen Post von letzter Woche, der vorbei ist, aber noch nicht als veröffentlicht markiert ist; das hole ich gleich nach. Darunter sehe ich jeden Tag mit seinen Posts. Die Farbe zeigt die Plattform, Instagram oder TikTok. Ich sehe auch die Uhrzeit, den Status, die Kategorie und wer zuständig ist. Mit den Pfeilen wechsle ich die Woche und komme mit «Zur aktuellen Woche» wieder zurück. Rechts liegen die neuesten Ideen, die noch keinen Termin haben. |
| 4 | 1:35–2:30 | «+ Idee notieren» klicken; das Fenster öffnet sich. Ohne Titel «Idee speichern» klicken, damit die Fehlermeldung erscheint. Dann den Titel `Fotoshooting mit den neuen Trikots` eintippen. Die Kategorien «Sponsoring & Partner» und «Team & Mitglieder» anklicken. Bei «+ Neue Kategorie» `Ausrüstung` eintippen. Zeigen, dass die übrigen Kategorien jetzt gesperrt sind. «Idee speichern» klicken; der Toast «Idee notiert.» erscheint. | Eine neue Idee notiere ich mit «Idee notieren». Das Fenster öffnet sich direkt über der Seite, ich verliere also nicht, wo ich war. Wenn ich etwas vergesse, sagt mir die App genau, was fehlt; die Eingaben prüft der Server. Ich gebe einen Titel ein und wähle bis zu drei Kategorien. Fehlt eine, lege ich sie gleich hier neu an; sie gilt dann für das ganze Team. Bei drei ist Schluss, die anderen sind gesperrt. Nach dem Speichern bestätigt ein Hinweis unten: Idee notiert. |
| 5 | 2:30–3:20 | In der Ideen-Ablage bei der neuen Idee auf «Einplanen» klicken; das Panel «Post einplanen» erscheint. Im Raster bei einem Tag dieser Woche auf «Hier einplanen» klicken: Das Datum steht im Panel, «Post landet hier» erscheint an diesem Tag, und der Cursor springt zur Uhrzeit. Uhrzeit `18:30`, «Zuständig» Tim Keller, Plattform «Instagram», Status «Geplant». Dann «Post einplanen» klicken. Den Toast mit «Post eingeplant für …» zeigen und auf den neuen Post im Raster zeigen. Den Toast schliessen. | Zum Einplanen klicke ich bei der Idee auf «Einplanen». Das Formular erscheint direkt neben der Woche. Den Tag wähle ich mit einem Klick im Raster, und die App zeigt mir, wo der Post landen wird. Dazu kommen die Uhrzeit, wer zuständig ist, hier Tim, und die Plattform. Nach dem Einplanen steht der Post im Wochenplan, und der Hinweis nennt Tag und Uhrzeit. Hätte ich mich vertan, könnte ich es mit «Rückgängig» sofort zurücknehmen. |
| 6 | 3:20–4:30 | Im Menü «Alle Posts» klicken; das Board mit den 4 Spalten erscheint. Auf die Karte «Spielbericht vom Samstag» mit «⚠ Noch nicht veröffentlicht?» zeigen und sie von «Geplant» nach «Veröffentlicht» ziehen; der Hinweis verschwindet. Im Toast «Rückgängig» klicken; die Karte fliegt zurück. Dann noch einmal nach «Veröffentlicht» ziehen. Dann bei einer Karte in «In Arbeit» auf «Weiter zu Geplant» klicken. Zum Schluss die Karte «Trainings-Challenge» anklicken, um die Seite «Post bearbeiten» zu öffnen, die Notiz ergänzen und «Änderungen speichern» klicken. *(Wenn Zeit bleibt: vor dem Speichern auf «Wochenplan» klicken, die Rückfrage «Deine Änderungen sind noch nicht gespeichert …» zeigen, «Abbrechen» wählen, dann speichern.)* | Unter «Alle Posts» sehe ich alle Ideen und Posts nach Status: Idee, In Arbeit, Geplant, Veröffentlicht. Hier ist der Spielbericht, an den mich der Wochenplan erinnert hat. Er ist längst online, also ziehe ich die ganze Karte einfach nach «Veröffentlicht», und der Hinweis ist weg. Auch das kann ich rückgängig machen; die Karte kehrt genau in ihren alten Status zurück. Wer lieber mit der Tastatur oder auf dem Handy arbeitet, nimmt den Knopf «Weiter zu …». Mit einem Klick auf eine Karte öffne ich den Post und kann alles ändern oder ihn löschen. Verlasse ich die Seite ohne zu speichern, fragt mich die App vorher. |
| 7 | 4:30–5:15 | Im Menü «Team & Einstellungen» klicken. Auf den Einladungscode und «Code kopieren» zeigen. Kurz durch die Mitglieder und die Kategorien scrollen; die neue Kategorie «Ausrüstung» ist dabei. Bei «Dein Profil» die «Rolle im Team» `Vorstand, Social Media` eintippen und «Profil speichern» klicken. Bei «Profilbild» das Foto wählen, die Vorschau zeigen, «Bild hochladen» klicken und auf das Bild unten in der Seitenleiste zeigen. | Unter «Team & Einstellungen» findet Lea als Admin den Einladungscode für neue Mitglieder. Dazu kommen die Mitglieder mit ihrer Rolle und die Kategorien des Teams, auch die neue. Hier passe ich auch mein Profil an: Name, Farbe, meine Rolle im Team und ein Profilbild. Das Bild wird schon im Browser quadratisch zugeschnitten und verkleinert. Danach sehen es alle im Team, auf den Karten und im Wochenplan. |
| 8 | 5:15–5:55 | *Freiwillig, aber empfohlen (zeigt die Teams).* Code kopieren und ins Inkognito-Fenster wechseln. Auf «Konto erstellen» klicken, dann ein Konto mit dem Namen `Mia Test`, der E-Mail `mia@test.invalid` und einem Passwort. Bei «Einem Team beitreten» den Code einfügen und «Beitreten» klicken. «Willkommen im Team TV Musterhausen» erscheint, mit demselben Wochenplan. | Und so kommt jemand Neues dazu: Mia klickt auf «Konto erstellen» und gibt danach den Einladungscode ein. Schon ist sie im Team und sieht denselben Plan, inklusive des Posts, den Lea gerade eingeplant hat. |
| 9 | 5:55–6:15 | Zurück ins normale Fenster auf den «Wochenplan». Nichts mehr klicken. | Das war der Content-Planer: Ideen an einem Ort sammeln, im Team einplanen, die Woche im Blick behalten und den Status bis zur Veröffentlichung verfolgen. Danke fürs Zuschauen. |

**Schnitt bei Zeitnot:** Szene 8 entfällt, und in Szene 6 bleibt nur das Bearbeiten weg. Damit bist du bei etwa 5:15.

## 4. Nach der Aufnahme

- [ ] Das ganze Video einmal anschauen:
  - Die Länge ist zwischen 5 und 9:30 Minuten.
  - Man versteht jedes Wort.
  - Kein Passwort ist lesbar.
  - Keine Mitteilung ist im Bild.
- [ ] Hochladen bzw. auf Moodle abgeben und den Link in der README eintragen («Projektübersicht & Zugänge», Kap. 4.1.5 «sichtbar im Video»).
- [ ] Danach `npm run testdaten` ausführen, damit Mia und die Testdaten aus dem Video wieder verschwinden.
