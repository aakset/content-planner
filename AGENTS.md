# AGENTS.md – Content-Planer

Projektinfos und Arbeitsregeln für KI-Agenten (Claude Code u. a.). `CLAUDE.md` verweist nur auf diese Datei.

## Projekt

Prototyp für das Modul **Prototyping (ZHAW)**, Autor: Aakash Sethi.

**Content-Planer für kleine Social-Media-Teams** (z. B. ein Verein). Ideen für Posts werden gesammelt, für einen Tag eingeplant und bis «veröffentlicht» verfolgt. Plattformen: Instagram und TikTok.

- **Umfang Zwischenabgabe:** nur der Hauptworkflow: Idee notieren → einplanen (Datum, Uhrzeit, zuständige Person, Plattform) → in einer Wochenansicht sehen → Status bis «veröffentlicht» weiterschalten.
- **Seit AP11:** Login, Registrierung und Teams mit Einladungscode (Admin/Mitglied, ein Team pro Person). Demo-Team «TV Musterhausen» mit vier Testkonten über `npm run testdaten`.
- **Pflicht laut Aufgabe:** mindestens eine Übersichtsseite mit Daten aus MongoDB, eine Seite zum Erfassen oder Bearbeiten, Komponenten, Git/GitHub, Deployment auf Netlify.
- **Design-Vorlage:** `Content-Planer Mockup.pdf` (Figma-Export, 6 Seiten: Login, Team beitreten/erstellen, Dashboard mit Wochenansicht, Dashboard mit Einplan-Formular, Dashboard mit Bestätigungs-Toast, Ideen-Board als Kanban).

## Stack

- SvelteKit 3 mit Svelte 5 (Runes-Modus ist in `vite.config.js` erzwungen)
- JavaScript mit JSDoc-Typen (`jsconfig.json`, `strict: true`)
- MongoDB-Node-Treiber (`mongodb`)
- Deployment: `@sveltejs/adapter-netlify` (in SvelteKit 3 wird der Adapter in `vite.config.js` konfiguriert)
- Datenbankverbindung über die Umgebungsvariable `DB_URI` (Vorlage: `.env.example`). **SvelteKit 3:** Umgebungsvariablen werden in `src/env.js` mit `defineEnvVars` deklariert und serverseitig aus `$app/env/private` importiert (`$env/dynamic/private` gibt es nicht mehr).
- Datenbank `content_planner`, Collections `posts`, `benutzer`, `teams`, `sitzungen`; Zugriff nur über `src/lib/server/`
- Dokument in `posts`: `titel`, `kategorien` (Liste, 1–3; früher `kategorie`), `notiz`, `status` (`idee` | `in_arbeit` | `geplant` | `veroeffentlicht`), `erstelltVon` (Konto-ID), `erstelltAm` (Date), `datum` ("JJJJ-MM-TT"), `uhrzeit` ("HH:MM"), `zustaendig` (Konto-ID), `plattform` (`instagram` | `tiktok`), `teamId`. Bei Status `idee` sind Datum, Uhrzeit, Zuständig und Plattform optional, sonst Pflicht.
- `benutzer`: `name`, `email` (eindeutig, klein), `passwortHash` (scrypt «salt:hash»), `farbe`, `rolle`, `bild`/`bildTyp`/`bildStand` (Profilbild, nur über `/profilbild/[id]` geladen), `teamId`; `teams`: `name`, `code` (eindeutig, z. B. TV-22390), `adminId`, `kategorien` (eigene: Name, Farbe); `sitzungen`: `token`, `benutzerId`, `ablauf` (TTL-Index).
- Jede Post-Abfrage enthält die `teamId` des angemeldeten Kontos (`imTeam(locals)` in `konten.js`).
- Netlify: `netlify.toml` (Build-Befehl, Ausgabeordner `build`, Node 24)
- Live-URL: https://contentplannnner.netlify.app (deployt automatisch bei jedem Push auf `main`). Öffentlich ohne Netlify-Login (Schutz am 01.12.2026 ausgeschaltet).
- **Netlify-Credits aufgebraucht (Stand 08.12.2026, wieder ab 28.12.2026):** Live läuft noch die Version von AP9. Gearbeitet wird auf dem Branch `dev`; `main` wird erst nach Aakashs OK gemergt, wenn Netlify wieder baut (jeder Push auf `main` verbraucht Credits). Keine Pull Requests öffnen (Deploy Previews kosten ebenfalls). Getestet wird bis dahin lokal (`npm run dev`). **Deployment (Merge `dev` → `main`) macht Aakash am 29.01.2027.**
- Paketmanager: npm
- Import-Alias: `#lib` bzw. `#lib/*` (in `package.json` unter `imports` definiert)

## Struktur

```
src/
  app.html, app.d.ts
  app.css            globale Farben (CSS-Variablen), Schriften, Grundstile (.knopf, Formularfelder)
  hooks.server.js    vor jeder Anfrage: Sitzungs-Cookie → locals.konto/team; ohne Login → /login, ohne Team → /team/beitreten
  env.js             Deklaration der Umgebungsvariablen (DB_URI)
  lib/
    assets/          statische Assets (favicon)
    server/          ALLE Datenbankzugriffe (nur hier!)
      db.js          Verbindung, Collection `posts`
      posts.js       Posts lesen/speichern/löschen, immer mit teamId (`allePosts`, `postLaden`, `ideeErstellen`, `postSpeichern`, `statusSetzen`, `postLoeschen`), Typ `Post`
      konten.js      Konten, Teams, Sitzungen, Einladungscode, `imTeam`, `mitgliederIds`, Cookie
      kategorien.js  eigene Kategorien eines Teams (`kategorieNamen`, `kategorieHinzufuegen`, `kategorieEntfernen`)
      passwort.js    Passwort-Hash mit scrypt (auch von scripts/testdaten.js genutzt)
      pruefung.js    serverseitige Prüfung der Formulare (`leseFormular`, `pruefeIdee`, `pruefePost`, `pruefeKonto`, `pruefeProfil`, `pruefeBild`, `kategorieAusFormular`, `pruefeKategorieName`)
    components/      wiederverwendbare Svelte-Komponenten (Sidebar, Avatar, Meldung, BoardSpalte, IdeaCard, PostCard, ChipAuswahl, WochenTag, WochenPost, EinplanenPanel, Toast, AnmeldeRahmen, KategorieAuswahl, KategorieEtikett, KategorieEtiketten, IdeeFenster, IdeeFelder, ErsteSchritte); Personen über `findePerson(id, page.data.mitglieder)`
    datum.js         Datumsangaben («heute», «Fr, 27. Nov»), Wochen (Montag, KW, «KW 49 · 30. Nov – 6. Dez»), Gruss nach Tageszeit; Schweizer Zeit
    config.js        feste Werte: Avatar-Farben, `initialen`, Plattformen, 16 Standard-Kategorien mit Farben (`alleKategorien`, `findeKategorie`, `naechsteFarbe`), Status (`naechsterStatus` für «Weiter zu …», `STATUS_EINGEPLANT` für Drag & Drop und «Rückgängig», `STATUS_EINPLANEN` fürs Panel)
    adresse.js       Rücksprung-Adressen (`zurueckAdresse` nur innerhalb der App, `mitMeldung`, `ohneMeldung`)
    bewegung.js      Animationen (`senden`/`empfangen`, `flipDauer`, `bewegungReduziert`)
    ideeFenster.svelte.js  ob das Fenster «Idee notieren» offen ist (`ideeFensterOeffnen`)
    toast.js         Toast-Text aus `?meldung=…&id=…&vorher=…` (`toastAusAdresse`), mit Angaben für «Rückgängig»
  routes/            Seiten und Form Actions
    +layout.server.js  Konto, Team (mit istAdmin) und Mitglieder für alle Seiten
    +layout.svelte   im Team: Seitenleiste + Inhalt; sonst nur Inhalt; Toast aus `data.toast` der Seite
    login/, registrieren/   Anmelden, Konto erstellen (ohne Login erreichbar)
    team/            «Team & Einstellungen» (Code nur für Admin, Kategorien, Profil mit Bild); team/beitreten/: Actions `beitreten`, `erstellen`
    abmelden/        Action zum Abmelden
    +page.*          «Wochenplan» (Dashboard): Begrüssung, Wochenraster (?woche=JJJJ-MM-TT), Ideen-Ablage bzw. Panel «Post einplanen» (?einplanen=<id>); Actions `einplanen` und `rueckgaengig`
    board/           «Alle Posts» (Ideen-Board): 4 Spalten nach Status (load aus MongoDB), Actions `weiter` (Status eine Stufe weiter) und `status` (Drag & Drop)
    ideen/neu/       Idee notieren: Form Action (auch vom Fenster aus), danach zurück zur Ausgangsseite (`zurueck`) mit ?meldung=neu; die Seite selbst ist der Weg ohne JavaScript
    posts/[id]/      Bearbeiten: Actions `speichern`, `weiter` (speichert mit) und `loeschen`, danach zurück zur Ausgangsseite (`?zurueck=`, sonst Board)
    profilbild/[id]/ Profilbild ausliefern (nur fürs eigene Team, `?v=` = Stand)
scripts/testdaten.js  `npm run testdaten`: Demo-Team + Beispielposts neu, Testkonten (@test.invalid) weg; braucht DB_URI und TESTDATEN_PASSWORT in .env (führt Aakash aus)
static/              Dateien, die 1:1 ausgeliefert werden (fonts/: Days One, Basic, Lizenztexte)
netlify.toml         Build-Einstellungen für Netlify
docs/
  video-drehbuch.md  Ablauf und Sprechtext fürs Video (ca. 6 Min., max. 10), Aakash nimmt auf
  ki-einsatz.md      Protokoll des KI-Einsatzes (nach jedem Arbeitspaket)
  user-stories.md    25 User Stories mit Akzeptanzkriterien, MoSCoW, Rückverfolgung zu Code und Tests
  plans/             freigegebene Arbeitspaket-Pläne (APx-name.md)
  evaluation/        Usability-Evaluation (AP12): Testplan, Aufgaben, Testfälle mit erwarteten Ergebnissen, Protokoll-Vorlage, SUS, Auswertung, PDFs; protokolle/ für ausgefüllte Protokolle. Getestete Stände: Tag evaluation-v1 (Runde 1, TP1/TP2) und evaluation-v2 (Runde 2, TP3 echt, TP4 KI-simuliert und nicht als Testperson gezählt)
  screenshots/       Bildschirmfotos für die README (Headless-Chrome, 1440 px breit)
  lighthouse/        Lighthouse-Berichte (Barrierefreiheit, Best Practices) als HTML, Sitzungs-Cookie geschwärzt
  plans/abgabe-checkliste.md  offene [TODO Aakash] bis zur Abgabe
  artefakte/         Abgaben von Aakash (ideenfindung.pdf, skizzieren.pdf, ui-prototyp-woche10.pdf), workflows.drawio, Bilder daraus, Mockup-Seiten als PNG
Content-Planer Mockup.pdf   Figma-Mockup (Design-Vorlage)
```

Ordner, die es noch nicht gibt, entstehen mit dem ersten Arbeitspaket, das sie braucht.

## Entscheidungen (26.11.2026, von Aakash freigegeben)

- **Arbeitspakete:** AP1 Deployment & DB · AP2 Layout & Design · AP3 Idee notieren + Ideen-Board · AP4 Einplanen/Bearbeiten · AP5 Wochenansicht (Dashboard) · AP6 Status weiterschalten · AP7 Abschluss.
- **Datenmodell:** eine Collection `posts`. Eine Idee ist ein Post mit Status `idee` ohne Datum; Einplanen ändert nur Felder.
- **Felder einer Idee:** Titel, Kategorie (seit AP16: 16 Standard-Kategorien + eigene des Teams), Notiz (optional). «Von» und Erstelldatum setzt die App.
- **Personen:** ~~feste Liste im Code~~ seit AP11 die Mitglieder des eigenen Teams aus der Datenbank.
- **Status:** Idee → In Arbeit → Geplant → Veröffentlicht. Weiterschalten per Knopf «Weiter zu …» auf jeder Karte im Board und auf der Bearbeiten-Seite.
- **Einplanen:** ~~eigene Seite `/posts/[id]`~~ ab AP9 als Panel im Dashboard (siehe unten); `/posts/[id]` ist die Bearbeiten-Seite.
- **Dashboard:** Wochenraster mit Woche vor/zurück, Ideen-Ablage (3 neueste + Link zum Board), Begrüssung mit Zahlen.
- **Styling:** eigenes CSS (globale CSS-Variablen + scoped Styles), kein Tailwind. Schriften Days One (Überschriften) und Basic (Text) aus Figma, als Dateien in `static/fonts/` (OFL). Bewegung über `--dauer`, `--kurve`; bei «Bewegung reduzieren» keine Animationen.
- **Löschen:** Knopf «Löschen» auf der Bearbeiten-Seite.
- **AP4 (27.11.2026):** Im Formular sind alle 4 Status wählbar; Datum und Uhrzeit als zwei Textfelder.
- **AP5 (30.11.2026):** Begrüssung nach Tageszeit (Morgen bis 11 Uhr, Tag bis 18 Uhr, dann Abend); Zahlen immer für die aktuelle Woche; Wochenwahl mit «Zur aktuellen Woche».
- **AP6 (30.11.2026):** «Weiter zu …» im Board (Karten In Arbeit und Geplant) und auf der Bearbeiten-Seite (speichert alle Eingaben mit); Meldung «Status geändert: …». Ideen behalten «Einplanen».
- **AP7 (01.12.2026):** README nach der Moodle-Vorlage (`VORLAGE_README.md`); nicht umgesetzte Ideen in Kap. 2 «Abgrenzung», Kap. 4 nur für Umgesetztes; Kap. 4.2.1 «Agenten-Workflow» als Entwurf; Testdaten gelöscht und durch Beispielposts eines Vereins ersetzt (bleiben für Dozierende stehen).

- **Finalabgabe (02.12.2026):** Ziel Note 6. Roadmap, Bewertungsraster und Entscheidungen in `docs/plans/roadmap-finalabgabe.md` (dort zuerst lesen). Erweiterungen: Login + Teams mit Einladungscode, Toast + Einplanen im Dashboard. GitHub-Issues mit Meilensteinen ab AP8. Aakash arbeitet mit VS Code und der Claude-Code-Extension.

- **AP9 (02.12.2026):** Einplanen als Panel im Dashboard an Stelle der Ideen-Ablage (auch aus dem Board), Platzhalter «Post landet hier», im Panel nur In Arbeit/Geplant; alle Erfolgsmeldungen als Toast unten (bleibt bis Schliessen), «Rückgängig» nach Einplanen und «Weiter zu …».
- **AP10 (02.12.2026, Wunsch von Aakash):** Post-Karten im Board per Drag & Drop zwischen In Arbeit, Geplant und Veröffentlicht, in alle Richtungen; «Rückgängig» auf den genauen Status vorher (`&vorher=` in der Adresse); «Weiter zu …» bleibt für Tastatur und Handy.
- **AP11 (02.12.2026):** Login und Teams mit Einladungscode; Rollen Admin (sieht Code) und Mitglied; ein Team pro Person; Demo-Team mit vier Testkonten, Passwort nur in `.env` (`TESTDATEN_PASSWORT`), bei der Abgabe auf Moodle angeben. «Invite-Code» heisst in der App «Einladungscode».
- **Netlify-Pause (08.12.2026):** Arbeit auf `dev` bis zum Deployment (laut Aakash am 24.12. festgelegt: 29.01.2027); Evaluation lokal auf Aakashs Laptop, getesteter Stand mit Git-Tag, danach separat deployt.
- **AP15 (08.12.2026):** Zusätzliche Methoden: Unit-Tests mit Vitest (`npm test`) und User Stories mit Akzeptanzkriterien.
- **AP16 (09.12.2026):** 16 Standard-Kategorien mit Farben; alle Mitglieder können beim Notieren eigene anlegen (gelten fürs Team); Admin entfernt eigene; farbige Etiketten auf allen Karten.
- **AP17 (09.12.2026, freigegeben):** Optik nach Figma, Animationen, Notieren ohne Seitenwechsel, erste Schritte und leere Zustände.
- **AP13 (24.12.2026, aus der Evaluation):** Navigation «Wochenplan», «Alle Posts», «Team & Einstellungen»; Teamname ohne Hintergrund; ganze Karte beim Ziehen; eigenes Favicon; bis zu 3 Kategorien pro Post; Profil (Name, Farbe, Rolle im Team, Profilbild 256 px aus dem Browser, max. 300 KB, in MongoDB); «Konto erstellen» als Knopf (I-7); vergessene Posts markiert (US-21, Vorschlag der KI, von Aakash gewählt).

- **Evaluation Runde 2 (25.12.2026):** TP3 echte Fachperson (24.12.), TP4 KI-simuliert und nur getrennt geführt. Umgesetzt: S-2 Warnung beim Verlassen von «Post bearbeiten», S-3, S-4 Uhrzeit auf den Karten, S-5, S-6/S-1 «Hier einplanen» und Notiz im Panel, S-7, S-8 schmale Laptop-Fenster; Kontraste nach Lighthouse (graue Schrift `#5f6673`, Avatar-Initialen schwarz, veröffentlichte Karten ohne Transparenz). Offen: S-9 (wie Mockup), S-10 (Abgrenzung).

### Nicht umgesetzt (README Kapitel 2, «Abgrenzung»)

Passwort vergessen, E-Mail bestätigen, Team wechseln/verlassen, mehrere Teams pro Person, «Für dich diese/nächste Woche», Handy-Version nur zum Notieren, Drag & Drop zum Einplanen auf einen Tag (per Klick «Hier einplanen» seit 25.12.), Hinweis bei belegtem Tag, Suche/Filter, «Weiter zu …» direkt auf den Karten im Dashboard.

## Befehle

| Befehl | Zweck |
| --- | --- |
| `npm run dev` | Entwicklungsserver |
| `npm run check` | `svelte-kit sync` + `svelte-check` (Typ- und Svelte-Prüfung). Nicht nur `npx svelte-check`: ohne vorheriges sync fehlen die generierten Typen |
| `npm test` | Unit-Tests mit Vitest (`src/**/*.test.js`, ohne Datenbank) |
| `npm run build` | Produktions-Build (muss vor jedem Commit laufen) |
| `npm run testdaten` | Demo-Team und Beispielposts neu anlegen (braucht `.env`, führt Aakash aus) |
| `npm run preview` | Build lokal ansehen |

## Arbeitsregeln

1. **Selbständig:** Setup, Installationen, Code, Prüfungen, Commits und Pushes macht der Agent selbst. Was nur Aakash tun kann (DB_URI in `.env` eintragen, Netlify einrichten, Atlas freigeben), gibt der Agent als kurze Schritt-für-Schritt-Anleitung.
2. **Fragen statt raten:** Bei Design, Datenmodell, Umfang, sichtbaren Texten und neuen Bibliotheken fragt der Agent nach, mit 2 bis 3 Optionen und einer Empfehlung. Kleine technische Details entscheidet der Agent selbst und hält sie in `docs/ki-einsatz.md` fest.
3. **Arbeitspakete:** Jedes Arbeitspaket beginnt mit einem kurzen Plan, den Aakash freigibt, bevor Code geschrieben wird. Freigegebene Pläne liegen in `docs/plans/APx-name.md`.
4. **Prüfen:** Nach jedem Schritt `npm run check` (= sync + `svelte-check`), `npm test` und `npm run build`. Neue Logik ausserhalb der Datenbank bekommt Unit-Tests; User Stories in `docs/user-stories.md` nachführen. Am Ende jedes Arbeitspakets höchstens 3 Dinge nennen, die Aakash im Browser testen soll, und auf sein OK warten.
5. **Git:** Nach jedem funktionierenden Schritt committen und pushen (bis Netlify wieder läuft: nur auf `dev`, siehe «Stack»). Kleine Commits mit kurzen deutschen Nachrichten, die sagen, was sich geändert hat. Ab AP8 verweist jede Commit-Nachricht auf das passende GitHub-Issue («… (#Nummer)»); Issues und Meilensteine mit `gh` pflegen, ein Issue erst nach Aakashs OK schliessen.
6. **Sicherheit:** `.env` nie lesen, ändern oder ausgeben (auch `.env.example` nicht), keine Zugangsdaten in Dateien. Testkonten der KI haben E-Mail-Adressen auf `@test.invalid` (entfernt `npm run testdaten`); das Passwort der Demo-Konten kennt die KI nicht. `.claude/settings.json` verbietet `Read(./.env)` und `Read(./.env.*)`. Datenbankzugriffe nur in `src/lib/server/`.
7. **Code:** Form Actions mit serverseitiger Prüfung und verständlichen Fehler- und Erfolgsmeldungen. Texte in der App auf Deutsch (Schweiz, «ss» statt «ß»), Du-Form. Einfach halten, sodass Aakash den Code erklären kann.

## Dokumentation (laufend)

- **AGENTS.md** (diese Datei): aktualisieren, wenn sich Projektinfos, Struktur oder Regeln ändern.
- **docs/ki-einsatz.md:** nach jedem Arbeitspaket eine Zeile (Datum, Auftrag, Ergebnis, Probleme, Entscheidung von Aakash) und konkrete Situationen, in denen es gut oder schlecht lief. Ehrlich, auch bei Fehlern.
- **README.md** nach der Moodle-Vorlage: Kapitel 3.4 (Entwurf und Umsetzung) laufend aktuell halten; Kapitel 6 (KI-Deklaration) aus dem Protokoll entwerfen; was nur Aakash beurteilen kann, mit `[TODO Aakash]` markieren; übrige Kapitel als Vorlage stehen lassen.
- Nicht umgesetzte Ideen stehen in Kapitel 2 unter «Abgrenzung». Kapitel 4 nur für tatsächlich umgesetzte Erweiterungen, exakt nach dem Schema der Vorlage.
- Screenshots in `docs/screenshots/` nach Änderungen an der Oberfläche neu aufnehmen.
