# AGENTS.md – Content-Planer

Projektinfos und Arbeitsregeln für KI-Agenten (Claude Code u. a.). `CLAUDE.md` verweist nur auf diese Datei.

## Projekt

Prototyp für das Modul **Prototyping (ZHAW)**, Autor: Aakash Sethi.

**Content-Planer für kleine Social-Media-Teams** (z. B. ein Verein). Ideen für Posts werden gesammelt, für einen Tag eingeplant und bis «veröffentlicht» verfolgt. Plattformen: Instagram und TikTok.

- **Umfang Zwischenabgabe:** nur der Hauptworkflow: Idee notieren → einplanen (Datum, Uhrzeit, zuständige Person, Plattform) → in einer Wochenansicht sehen → Status bis «veröffentlicht» weiterschalten.
- **Später:** Login und Teams mit Einladungscode. Bis dahin ist eine Person fest eingestellt.
- **Pflicht laut Aufgabe:** mindestens eine Übersichtsseite mit Daten aus MongoDB, eine Seite zum Erfassen oder Bearbeiten, Komponenten, Git/GitHub, Deployment auf Netlify.
- **Design-Vorlage:** `Content-Planer Mockup.pdf` (Figma-Export, 6 Seiten: Login, Team beitreten/erstellen, Dashboard mit Wochenansicht, Dashboard mit Einplan-Formular, Dashboard mit Bestätigungs-Toast, Ideen-Board als Kanban).

## Stack

- SvelteKit 3 mit Svelte 5 (Runes-Modus ist in `vite.config.js` erzwungen)
- JavaScript mit JSDoc-Typen (`jsconfig.json`, `strict: true`)
- MongoDB-Node-Treiber (`mongodb`)
- Deployment: `@sveltejs/adapter-netlify` (in SvelteKit 3 wird der Adapter in `vite.config.js` konfiguriert)
- Datenbankverbindung über die Umgebungsvariable `DB_URI` (Vorlage: `.env.example`). **SvelteKit 3:** Umgebungsvariablen werden in `src/env.js` mit `defineEnvVars` deklariert und serverseitig aus `$app/env/private` importiert (`$env/dynamic/private` gibt es nicht mehr).
- Datenbank `content_planner`, Collection `posts`; Zugriff nur über `src/lib/server/`
- Dokument in `posts`: `titel`, `kategorie`, `notiz`, `status` (`idee` | `in_arbeit` | `geplant` | `veroeffentlicht`), `erstelltVon` (Personen-ID), `erstelltAm` (Date), `datum` ("JJJJ-MM-TT"), `uhrzeit` ("HH:MM"), `zustaendig` (Personen-ID), `plattform` (`instagram` | `tiktok`). Bei Status `idee` sind die letzten vier optional, sonst Pflicht.
- Netlify: `netlify.toml` (Build-Befehl, Ausgabeordner `build`, Node 24)
- Live-URL: https://contentplannnner.netlify.app (deployt automatisch bei jedem Push auf `main`). Öffentlich ohne Netlify-Login (Schutz am 01.12.2026 ausgeschaltet).
- Paketmanager: npm
- Import-Alias: `#lib` bzw. `#lib/*` (in `package.json` unter `imports` definiert)

## Struktur

```
src/
  app.html, app.d.ts
  app.css            globale Farben (CSS-Variablen), Schriften, Grundstile (.knopf, Formularfelder)
  env.js             Deklaration der Umgebungsvariablen (DB_URI)
  lib/
    assets/          statische Assets (favicon)
    server/          ALLE Datenbankzugriffe (nur hier!)
      db.js          Verbindung, Collection `posts`
      posts.js       Posts lesen/speichern/löschen (`allePosts`, `postLaden`, `ideeErstellen`, `postSpeichern`, `statusSetzen`, `postLoeschen`), Typ `Post`
      pruefung.js    serverseitige Prüfung der Formulare (`leseFormular`, `pruefeIdee`, `pruefePost`)
    components/      wiederverwendbare Svelte-Komponenten (Sidebar, Avatar, Meldung, BoardSpalte, IdeaCard, PostCard, ChipAuswahl, WochenTag, WochenPost, EinplanenPanel, Toast)
    datum.js         Datumsangaben («heute», «Fr, 27. Nov»), Wochen (Montag, KW, «KW 49 · 30. Nov – 6. Dez»), Gruss nach Tageszeit; Schweizer Zeit
    config.js        feste Werte: Team, Personen, Plattformen, Kategorien, Status (`naechsterStatus` für «Weiter zu …», `STATUS_EINGEPLANT` für Drag & Drop und «Rückgängig», `STATUS_EINPLANEN` fürs Panel)
    toast.js         Toast-Text aus `?meldung=…&id=…&vorher=…` (`toastAusAdresse`), mit Angaben für «Rückgängig»
  routes/            Seiten und Form Actions
    +layout.svelte   Seitenleiste + Inhalt + Toast (alle Seiten; Toast kommt aus `data.toast` der Seite)
    +page.*          Dashboard: Begrüssung, Wochenraster (?woche=JJJJ-MM-TT), Ideen-Ablage bzw. Panel «Post einplanen» (?einplanen=<id>); Actions `einplanen` und `rueckgaengig`
    board/           Ideen-Board: 4 Spalten nach Status (load aus MongoDB), Actions `weiter` (Status eine Stufe weiter) und `status` (Drag & Drop)
    ideen/neu/       Idee notieren: Formular + Form Action, danach /board?meldung=neu
    posts/[id]/      Bearbeiten: Actions `speichern`, `weiter` (speichert mit) und `loeschen`, danach /board?meldung=…&id=…
static/              Dateien, die 1:1 ausgeliefert werden
netlify.toml         Build-Einstellungen für Netlify
docs/
  ki-einsatz.md      Protokoll des KI-Einsatzes (nach jedem Arbeitspaket)
  plans/             freigegebene Arbeitspaket-Pläne (APx-name.md)
  screenshots/       Bildschirmfotos für die README (Headless-Chrome, 1440 px breit)
  artefakte/         Abgaben von Aakash (skizzieren.pdf, ui-prototyp-woche10.pdf) und Bilder daraus, Mockup-Seiten als PNG
Content-Planer Mockup.pdf   Figma-Mockup (Design-Vorlage)
```

Ordner, die es noch nicht gibt, entstehen mit dem ersten Arbeitspaket, das sie braucht.

## Entscheidungen (26.11.2026, von Aakash freigegeben)

- **Arbeitspakete:** AP1 Deployment & DB · AP2 Layout & Design · AP3 Idee notieren + Ideen-Board · AP4 Einplanen/Bearbeiten · AP5 Wochenansicht (Dashboard) · AP6 Status weiterschalten · AP7 Abschluss.
- **Datenmodell:** eine Collection `posts`. Eine Idee ist ein Post mit Status `idee` ohne Datum; Einplanen ändert nur Felder.
- **Felder einer Idee:** Titel, Kategorie aus fester Liste (Event, Mitglieder, Sponsoring, Fun, Werbung), Notiz (optional). «Von» und Erstelldatum setzt die App.
- **Personen:** feste Liste im Code (Lea Mustermann = fest eingestellte Person, Tim, Sara, Oli). Später durch Team-Mitglieder ersetzt.
- **Status:** Idee → In Arbeit → Geplant → Veröffentlicht. Weiterschalten per Knopf «Weiter zu …» auf jeder Karte im Board und auf der Bearbeiten-Seite.
- **Einplanen:** ~~eigene Seite `/posts/[id]`~~ ab AP9 als Panel im Dashboard (siehe unten); `/posts/[id]` ist die Bearbeiten-Seite.
- **Dashboard:** Wochenraster mit Woche vor/zurück, Ideen-Ablage (3 neueste + Link zum Board), Begrüssung mit Zahlen.
- **Styling:** eigenes CSS (globale CSS-Variablen + scoped Styles), kein Tailwind. Schriften: noch offen; vorläufig Systemschrift über `--font-heading` / `--font-body` in `src/app.css`.
- **Löschen:** Knopf «Löschen» auf der Bearbeiten-Seite.
- **AP4 (27.11.2026):** Im Formular sind alle 4 Status wählbar; Datum und Uhrzeit als zwei Textfelder.
- **AP5 (30.11.2026):** Begrüssung nach Tageszeit (Morgen bis 11 Uhr, Tag bis 18 Uhr, dann Abend); Zahlen immer für die aktuelle Woche; Wochenwahl mit «Zur aktuellen Woche».
- **AP6 (30.11.2026):** «Weiter zu …» im Board (Karten In Arbeit und Geplant) und auf der Bearbeiten-Seite (speichert alle Eingaben mit); Meldung «Status geändert: …». Ideen behalten «Einplanen».
- **AP7 (01.12.2026):** README nach der Moodle-Vorlage (`VORLAGE_README.md`); nicht umgesetzte Ideen in Kap. 2 «Abgrenzung», Kap. 4 nur für Umgesetztes; Kap. 4.2.1 «Agenten-Workflow» als Entwurf; Testdaten gelöscht und durch Beispielposts eines Vereins ersetzt (bleiben für Dozierende stehen).

- **Finalabgabe (02.12.2026):** Ziel Note 6. Roadmap, Bewertungsraster und Entscheidungen in `docs/plans/roadmap-finalabgabe.md` (dort zuerst lesen). Erweiterungen: Login + Teams mit Einladungscode, Toast + Einplanen im Dashboard. GitHub-Issues mit Meilensteinen ab AP8. Aakash arbeitet mit VS Code und der Claude-Code-Extension.

- **AP9 (02.12.2026):** Einplanen als Panel im Dashboard an Stelle der Ideen-Ablage (auch aus dem Board), Platzhalter «Post landet hier», im Panel nur In Arbeit/Geplant; alle Erfolgsmeldungen als Toast unten (bleibt bis Schliessen), «Rückgängig» nach Einplanen und «Weiter zu …».
- **AP10 (02.12.2026, Wunsch von Aakash):** Post-Karten im Board per Drag & Drop zwischen In Arbeit, Geplant und Veröffentlicht, in alle Richtungen; «Rückgängig» auf den genauen Status vorher (`&vorher=` in der Adresse); «Weiter zu …» bleibt für Tastatur und Handy.

### Nicht umgesetzt (README Kapitel 2, «Abgrenzung»)

Login, Teams mit Einladungscode, «Für dich diese/nächste Woche», Handy-Version nur zum Notieren, Drag & Drop zum Einplanen auf einen Tag, Team-Seite, Suche/Filter, «Weiter zu …» direkt auf den Karten im Dashboard.

## Befehle

| Befehl | Zweck |
| --- | --- |
| `npm run dev` | Entwicklungsserver |
| `npm run check` | `svelte-kit sync` + `svelte-check` (Typ- und Svelte-Prüfung). Nicht nur `npx svelte-check`: ohne vorheriges sync fehlen die generierten Typen |
| `npm run build` | Produktions-Build (muss vor jedem Commit laufen) |
| `npm run preview` | Build lokal ansehen |

## Arbeitsregeln

1. **Selbständig:** Setup, Installationen, Code, Prüfungen, Commits und Pushes macht der Agent selbst. Was nur Aakash tun kann (DB_URI in `.env` eintragen, Netlify einrichten, Atlas freigeben), gibt der Agent als kurze Schritt-für-Schritt-Anleitung.
2. **Fragen statt raten:** Bei Design, Datenmodell, Umfang, sichtbaren Texten und neuen Bibliotheken fragt der Agent nach, mit 2 bis 3 Optionen und einer Empfehlung. Kleine technische Details entscheidet der Agent selbst und hält sie in `docs/ki-einsatz.md` fest.
3. **Arbeitspakete:** Jedes Arbeitspaket beginnt mit einem kurzen Plan, den Aakash freigibt, bevor Code geschrieben wird. Freigegebene Pläne liegen in `docs/plans/APx-name.md`.
4. **Prüfen:** Nach jedem Schritt `npm run check` (= sync + `svelte-check`) und `npm run build`. Am Ende jedes Arbeitspakets höchstens 3 Dinge nennen, die Aakash im Browser testen soll, und auf sein OK warten.
5. **Git:** Nach jedem funktionierenden Schritt committen und pushen. Kleine Commits mit kurzen deutschen Nachrichten, die sagen, was sich geändert hat. Ab AP8 verweist jede Commit-Nachricht auf das passende GitHub-Issue («… (#Nummer)»); Issues und Meilensteine mit `gh` pflegen, ein Issue erst nach Aakashs OK schliessen.
6. **Sicherheit:** `.env` nie lesen oder ausgeben, keine Zugangsdaten in Dateien. `.claude/settings.json` verbietet `Read(./.env)` und `Read(./.env.*)`. Datenbankzugriffe nur in `src/lib/server/`.
7. **Code:** Form Actions mit serverseitiger Prüfung und verständlichen Fehler- und Erfolgsmeldungen. Texte in der App auf Deutsch (Schweiz, «ss» statt «ß»), Du-Form. Einfach halten, sodass Aakash den Code erklären kann.

## Dokumentation (laufend)

- **AGENTS.md** (diese Datei): aktualisieren, wenn sich Projektinfos, Struktur oder Regeln ändern.
- **docs/ki-einsatz.md:** nach jedem Arbeitspaket eine Zeile (Datum, Auftrag, Ergebnis, Probleme, Entscheidung von Aakash) und konkrete Situationen, in denen es gut oder schlecht lief. Ehrlich, auch bei Fehlern.
- **README.md** nach der Moodle-Vorlage: Kapitel 3.4 (Entwurf und Umsetzung) laufend aktuell halten; Kapitel 6 (KI-Deklaration) aus dem Protokoll entwerfen; was nur Aakash beurteilen kann, mit `[TODO Aakash]` markieren; übrige Kapitel als Vorlage stehen lassen.
- Nicht umgesetzte Ideen stehen in Kapitel 2 unter «Abgrenzung». Kapitel 4 nur für tatsächlich umgesetzte Erweiterungen, exakt nach dem Schema der Vorlage.
- Screenshots in `docs/screenshots/` nach Änderungen an der Oberfläche neu aufnehmen.
