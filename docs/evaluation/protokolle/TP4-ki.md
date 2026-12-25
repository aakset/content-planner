# KI-Durchgang TP4 (simuliert, keine Testperson)

_Übertragen aus [eingabe.md](eingabe.md). **TP4 ist keine echte Person.** Claude (KI) hat die fünf Aufgaben am 25.12.2026 in der laufenden App in einer vorgegebenen Rolle durchgeklickt, ähnlich einem Cognitive Walkthrough. Der Durchgang zählt nicht zur Stichprobe und nicht in die Kennzahlen oder den SUS._

**Version Prototyp:** Tag `evaluation-v2` (Branch `dev`, App-Stand von Commit f89b4e1), lokal mit `npm run dev`
**Datum / Umgebung:** 25.12.2026 / Browser-Fenster 1152 × 640 px (entspricht einem Laptop mit 125 % Zoom)
**Rolle (vorgegeben):** Alter 63, langjähriges Vereinsmitglied, früher Aktuar, hilft neu bei den Beiträgen; keine Erfahrung mit Social-Media-Planung (nutzt WhatsApp und E-Mail, schaut Instagram nur an)

## Was echt ist und was nicht

| | |
|---|---|
| **Echt** | alle Reaktionen der App: Meldungen, Fehlertexte, Zustände, Positionen auf dem Bildschirm. Jeder Befund wurde danach im Code nachgeprüft |
| **Simuliert** | Rolle, Umwege und Zitate. Die Umwege passen zur Rolle, sagen aber nichts darüber, wie oft sie bei echten Personen vorkommen |
| **Nicht erhoben** | Zeiten und SUS: Eine KI klickt nicht in menschlichem Tempo und hat kein eigenes Nutzungserlebnis |

## Durchgang

| Aufgabe | Gelöst | Umwege | Beobachtung (Reaktion der App echt, Verhalten simuliert) |
|---|---|---|---|
| A1 Konto und Team | ja | 3 | (1) Versucht zuerst, sich anzumelden; die Fehlermeldung führt mit einem Link zu «Konto erstellen» (Verbesserung I-7 greift). (2) Passwort mit 7 Zeichen: klare Meldung, Name und E-Mail bleiben erhalten. (3) Tippt «VBC Seeblick» ins Feld «Einladungscode»: «Diesen Einladungscode gibt es nicht.», ohne Hinweis auf «Neues Team erstellen» (S-7) |
| A2 Mia einladen | ja | 0 | Weg über «Lade dein Team ein» in den ersten Schritten; liest den Code vor, der Erklärungssatz unter dem Code genügt |
| A3 Idee festhalten | ja | 1 | Klick auf das Wort «Titel» aktiviert das Feld nicht (S-3). Speichert ohne Kategorie; die Meldung «Wähle mindestens eine Kategorie.» ist klar |
| A4 Einplanen, Mia zuteilen | ja | 2 | Ideen-Ablage liegt unter dem Wochenplan ausserhalb des Bildes (S-8), Weg über «Plane eine Idee ein». (1) Plattform vergessen, klare Meldung. (2) Zuständig war mit der eigenen Person vorbelegt und wurde übersehen; Status blieb «In Arbeit», obwohl die Meldung «Post eingeplant» sagt (S-9) |
| A5 Bis «Veröffentlicht» | ja | 1 | Wählt auf «Post bearbeiten» «Veröffentlicht» und verlässt die Seite; «Änderungen speichern» liegt ausserhalb des Bildes, die Änderung geht ohne Warnung verloren (S-2). Danach über «Weiter zu …» in «Alle Posts» gelöst |

Befunde S-1 bis S-10 mit Schweregrad und Stand: [Auswertung, Runde 2](../auswertung.md#runde-2-tp3-und-ki-durchgang).
