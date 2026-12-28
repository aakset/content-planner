# Checkliste bis zur Abgabe

_Stand 25.12.2026. Alle `[TODO Aakash]` im Repository, sortiert nach Aufwand. Ein erledigter Punkt heisst: Text geprüft oder geschrieben, **Marker gelöscht**. Wenn du einen Punkt in den Chat schreibst («4.1.3 ok», «SUS am 16.12. direkt danach»), trägt die KI ihn nach._

## A. Nur lesen und bestätigen (Marker löschen, ca. 45 Min.)

Jeweils kurz prüfen, ob es stimmt und du es so erklären kannst. Falls nicht: Stelle markieren, die KI korrigiert.

| Stelle | Was prüfen |
|---|---|
| README Kap. 4.1.1 | Einplanen im Dashboard, Toast, neu «Hier einplanen» |
| README Kap. 4.1.2 | Drag & Drop im Board |
| README Kap. 4.1.3 | Login und Teams |
| README Kap. 4.1.4 und 4.1.5 | Kategorien; Bedienung und Optik (zwei Marker, Zeile 469 und 487) |
| README Kap. 4.1.6, 4.1.7, 4.1.8 | 3 Kategorien, Profil, vergessene Posts |
| README Kap. 4.2.2 | Tests mit Vitest (der Screenshot der Testausgabe ist optional, Marker kann auch einfach weg) |
| README Kap. 4.2.3 | User Stories |
| README Kap. 4.2.1 und 4.2.4 | Agenten-Workflow und Lighthouse: **entscheiden, ob du dafür Punkte beanspruchst**. Empfehlung: beide behalten, sie sind belegt |
| README Kap. 1, Zeile 53 | Weitere Stakeholder |
| docs/user-stories.md, Zeile 3 | Treffen die Stories Lea und Oliver so, wie du sie gemeint hast? |

## B. Nur du weisst es (ca. 15 Min.)

| Stelle | Frage |
|---|---|
| ~~docs/evaluation/auswertung.md, Kennzahlen~~ | **Erledigt 28.12.:** direkt nach dem Test. Wann wurden die SUS-Bögen von TP1 und TP2 ausgefüllt: am 16.12. direkt nach dem Test oder später? |
| ~~README Kap. 3.4.2, Tooling~~ (erledigt 28.12.: Svelte for VS Code) | Welche VS-Code-Erweiterungen hast du benutzt (z. B. Svelte for VS Code)? |
| ~~README Kap. 6.1, Eingesetzte Tools~~ | **Erledigt 28.12.:** keine weiteren. Weitere KI-Tools (z. B. ChatGPT, Copilot, DeepL)? Sonst «keine weiteren» und Marker löschen |
| ~~README Kap. 6.1, Eigene Leistung~~ | **Erledigt 28.12.:** Flowcharts selbst, mit KI geprüft; Code nicht angefasst. Zwei Marker: Flowcharts in draw.io selbst gemacht? Was hast du am Code selbst geändert oder nachvollzogen? |

## C. In deinen eigenen Worten (ca. 1–1,5 h)

| Stelle | Was |
|---|---|
| README Kap. 1 bis 3.3 (Marker Zeile 44) | Hat die KI aus deinen Abgaben zusammengestellt. Einmal lesen und Sätze anpassen, die nicht nach dir klingen |
| README Kap. 3.4.1 (Zeile 255) | Begründungen der Design-Entscheidungen prüfen und ergänzen |
| README Kap. 6 (Zeile 641) | Den Entwurf der KI-Deklaration bestätigen oder korrigieren |
| ~~README Kap. 6.3 Reflexion~~ | **Erledigt am 25.12.2026** (von Aakash geschrieben). Ursprünglich: Selbst schreiben, direkt in die README (Marker und die kursiven Stichpunkte ersetzen). Etwa eine halbe Seite. Mögliche Fragen: Wofür hat die KI geholfen, wo nicht? Was hast du geprüft und wie? Welche Fehler sind passiert (siehe Protokoll, «Nicht gut gelaufen»)? Kannst du den Code erklären? Was würdest du beim nächsten Projekt anders machen? |

## D. Video und Deployment

| Stelle | Wann | Was |
|---|---|---|
| ~~README, Zeile «Video»~~ | erledigt 28.12. | `content_planner_video.mp4` |
| ~~README Kap. 6.1, Zweck & Umfang~~ | erledigt 28.12. | Claude mit eigenem Skill |
| ~~README, Zeile «Aktuelle App»~~ | erledigt 28.12. | `dev` in `main` gemergt, live geprüft |
| ~~README, Zeile «Getestete Version»~~ | erledigt 28.12. | Runde 2 separat deployt (Branch-Deploy `evaluation-v2`), Runde 1 nur Tag |
| Demo-Daten | vor der Abgabe | `npm run testdaten` ausführen (entfernt auch alle Testkonten der KI) |

## E. Vor dem Hochladen auf Moodle (die KI prüft mit)

- Repository für die Dozierenden zugänglich (öffentlich oder Dozierende eingeladen)
- Suche nach `TODO` ergibt nichts mehr
- Live-App erreichbar, Login mit den Demo-Konten klappt; Passwort der Demo-Konten auf Moodle angeben
- ZIP des Repositorys (Befehl gibt dir die KI), Video als Datei, Repo-URL
