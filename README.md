# Projektdokumentation - Content-Planer

## Projektübersicht & Zugänge

| Angabe | Inhalt |
|---|---|
| Projekttitel | Content-Planer für kleine Social-Media-Teams |
| Verfasser/in | Aakash Sethi, _[TODO Aakash: Klasse]_ |
| GitHub-Repository | https://github.com/aakset/content-planner |
| Aktuelle App | https://contentplannnner.netlify.app |
| Getestete Version | _[TODO Aakash: Link auf das separate Deployment der getesteten Version; Commit/Tag]_ |
| Testzugänge | Nicht erforderlich (kein Login; eine Person, «Lea Mustermann», ist fest eingestellt) |
| Figma / Referenz-Mockup | _[TODO Aakash: direkter Figma-Link]_; PDF-Export im Repository: [Content-Planer Mockup.pdf](Content-Planer%20Mockup.pdf) |
| Weitere Artefakte [Optional] | Arbeitspaket-Pläne: [docs/plans/](docs/plans/) · KI-Protokoll: [docs/ki-einsatz.md](docs/ki-einsatz.md) |

> **Zugriff:** Stellt sicher, dass alle Dozierenden auf das Repository, die App und die verlinkten Artefakte zugreifen können.

> **Testzugänge:** Verwendet eigens eingerichtete Testkonten mit unkritischen Daten. Bei einem öffentlichen Repository gebt ihr hier nur den vereinbarten Bereitstellungsweg an. Persönliche Passwörter, API-Schlüssel und andere Geheimnisse dürfen nicht im Repository stehen.

<!-- [TODO Aakash] Netlify «Team protection» ausschalten (Project configuration → Access & security → Visitor access → No protection), sonst sehen die Dozierenden nur eine Anmeldeseite. Diesen Kommentar danach löschen. -->

## Inhaltsverzeichnis

[Projektübersicht & Zugänge](#projektübersicht--zugänge)

1. [Ausgangslage](#1-ausgangslage)
2. [Lösungsidee](#2-lösungsidee)
3. [Vorgehen & Artefakte](#3-vorgehen--artefakte)
    1. [Understand & Define](#31-understand--define)
    2. [Sketch](#32-sketch)
    3. [Decide](#33-decide)
    4. [Prototype](#34-prototype)
    5. [Validate](#35-validate)
4. [Erweiterungen [Optional]](#4-erweiterungen-optional)
5. [Projektorganisation [Optional]](#5-projektorganisation-optional)
6. [KI-Deklaration](#6-ki-deklaration)
7. [Anhang [Optional]](#7-anhang-optional)

> **Hinweis:** Massgeblich sind die im **Unterricht** und auf **Moodle** kommunizierten Anforderungen.

## 1. Ausgangslage
_[TODO Aakash: Kapitel ausfüllen]_

Kurz beschreiben, welches Problem adressiert wird und welches Ergebnis angestrebt ist. Wem nützt die Lösung, wer ist beteiligt oder betroffen?
- **Problem:** _[Das Problem ist identifiziert, verständlich beschrieben und optional mit Beispielen illustriert]_  
- **Ziele:** _[stichwortartig oder einige Sätze]_  
- **Primäre Zielgruppe:** _[kurz beschreiben]_  
- **Weitere Stakeholder [Optional]:** _[z. B. Verwaltung, Geschäftsleitung]_  


## 2. Lösungsidee
Beschreibt die Lösungsidee.
- **Kernfunktionalität:** _[TODO Aakash: Workflows kurz nennen und optional illustrieren]_  
- **Annahmen [Optional]:** _[welche Hypothesen werden geprüft?]_
- **Abgrenzung [Optional]:** Der Prototyp deckt nur den Hauptworkflow ab: Idee notieren → einplanen (Datum, Uhrzeit, zuständige Person, Plattform) → in der Wochenansicht sehen → Status bis «Veröffentlicht» weiterschalten. Nicht umgesetzt sind:
  - **Login und Teams mit Einladungscode** (Mockup S. 1–2). Bis dahin sind Team («TV Musterhausen») und Personen (Lea Mustermann, Tim, Sara, Oli) fest im Code eingetragen; Lea ist die angemeldete Person.
  - **Einplanen als Panel im Dashboard** (Mockup S. 4). Eingeplant wird auf einer eigenen Seite.
  - **Toast mit «Rückgängig»** (Mockup S. 5). Es gibt eine Erfolgsmeldung ohne Rückgängig.
  - **Drag & Drop** zum Einplanen im Wochenraster und zum Ändern des Status im Board.
  - **«Für dich diese/nächste Woche»**: eine persönliche Übersicht der eigenen Aufgaben.
  - **«Weiter zu …» direkt auf den Karten im Dashboard** (heute nur im Board und auf der Bearbeiten-Seite).
  - Tatsächliches Veröffentlichen auf Instagram oder TikTok: Der Planer verfolgt nur den Status.

## 3. Vorgehen & Artefakte
Die Durchführung erfolgt phasenbasiert; dokumentiert die wichtigsten Ergebnisse je Phase.

### 3.1 Understand & Define
_[TODO Aakash: Kapitel ausfüllen]_
- **Zielgruppenverständnis:** _[Problemraumanalyse, Recherche, (Proto-)Personas]_
- **Wesentliche Erkenntnisse:** _[Stichpunkte]_

### 3.2 Sketch
_[TODO Aakash: Kapitel ausfüllen]_
- **Variantenüberblick:** _[kurz]_
- **Skizzen:** _[Mehrere Varianten; Unterschiede kurz dokumentieren.]_

### 3.3 Decide
_[TODO Aakash: Kapitel ausfüllen]_
- **Gewählte Variante & Begründung:** _[Entscheidkriterien nennen]_  
- **End-to-End-Ablauf:** _[Beschreibung inkl. User Journey Map]_  
- **Mockup:** Link siehe «Figma / Referenz-Mockup» in der [Projektübersicht](#projektübersicht--zugänge). _[Screenshots mit kurzen Beschreibungen]_

### 3.4 Prototype

#### 3.4.1. Entwurf (Design)
Beschreibt die Gestaltung und Interaktion.

- **Informationsarchitektur:**
  - Eine **Seitenleiste** ist auf allen Seiten sichtbar: Team-Name, Navigation «Dashboard» und «Ideen-Board», der gelbe Knopf «+ Idee notieren» und unten die angemeldete Person. Auf schmalen Bildschirmen (unter 800 px) wird sie zu einer Leiste oben.
  - **Dashboard** (`/`): Einstieg. Begrüssung mit Zahlen zur aktuellen Woche, Wochenraster Montag bis Sonntag, Ideen-Ablage mit den drei neuesten Ideen.
  - **Ideen-Board** (`/board`): alle Posts in vier Spalten nach Status (Ideen, In Arbeit, Geplant, Veröffentlicht).
  - **Idee notieren** (`/ideen/neu`): kurzes Formular für eine neue Idee.
  - **Einplanen / Bearbeiten** (`/posts/[id]`): eine Seite für alle Angaben eines Posts; erreichbar über jede Karte im Dashboard und im Board.
  - Nach jedem Speichern, Weiterschalten oder Löschen landet man im Board und sieht eine Erfolgsmeldung.
- **User Interface Design:**

  ![Dashboard](docs/screenshots/dashboard.png)  
  *Dashboard:* Begrüssung nach Tageszeit mit den Zahlen der aktuellen Woche. Im Wochenraster ist der heutige Tag hervorgehoben; jeder Post zeigt Plattform (farbiger Streifen: Instagram rosa, TikTok grün), Titel, zuständige Person und Status. Mit «‹ Vorherige Woche» und «Nächste Woche ›» wechselt man die Woche, «Zur aktuellen Woche» führt zurück. Rechts die Ideen-Ablage.

  ![Ideen-Board](docs/screenshots/board.png)  
  *Ideen-Board:* Ideen sind gelbe Zettel mit dem Knopf «Einplanen». Eingeplante Posts haben den Knopf «Weiter zu …», mit dem der Status eine Stufe weiterspringt. Veröffentlichte Posts sind blasser.

  ![Idee notieren](docs/screenshots/idee-neu.png)  
  *Idee notieren:* nur Titel, Kategorie und eine optionale Notiz, damit eine Idee in wenigen Sekunden festgehalten ist. Wer sie notiert hat und wann, setzt die App.

  ![Einplanen](docs/screenshots/einplanen.png)  
  *Einplanen / Bearbeiten:* Datum, Uhrzeit, zuständige Person, Plattform und Status. Fehlt eine Angabe, erscheint die Meldung direkt beim Feld (z. B. «Wähle ein Datum.»). Daneben «Weiter zu …» (speichert alles und schaltet den Status weiter) und «Löschen» mit Rückfrage.

- **Designentscheidungen:**
  - **Eine Idee ist ein Post ohne Datum.** Einplanen ändert nur Felder; dadurch gibt es keinen Bruch zwischen «Idee» und «Post», und das Board zeigt den ganzen Weg von der Idee bis zur Veröffentlichung.
  - **Fester Ablauf mit vier Status** (Idee → In Arbeit → Geplant → Veröffentlicht) und ein Knopf «Weiter zu …», damit der nächste Schritt immer mit einem Klick erreichbar ist. Auf der Bearbeiten-Seite sind trotzdem alle vier Status wählbar, um Fehler zu korrigieren.
  - **Einplanen auf einer eigenen Seite** statt als Panel im Dashboard wie im Mockup: einfacher umzusetzen und auf dem Handy besser bedienbar.
  - **Farben aus dem Mockup** (Pixelwerte aus dem PDF gemessen): Gelb für Ideen, Rosa für Instagram, Grün für TikTok, farbige Statuspunkte (In Arbeit orange, Geplant grün, Veröffentlicht dunkel).
  - **Texte in Schweizer Hochdeutsch und Du-Form**, Fehlermeldungen als Handlungsaufforderung («Wähle eine Uhrzeit.»).
  - **Begrüssung nach Tageszeit** und Zahlen immer zur aktuellen Woche, auch wenn eine andere Woche angezeigt wird.
  - **Schriften:** vorläufig Systemschrift, weil die Schriftnamen nicht im PDF-Export enthalten sind. _[TODO Aakash: Schriften aus Figma nennen oder diesen Punkt begründen]_
  - _[TODO Aakash: Begründungen prüfen und ergänzen]_

#### 3.4.2. Umsetzung (Technik)
Fasst die technische Realisierung zusammen.
- **Technologie-Stack:** SvelteKit 3 (verbindliche Vorgabe) mit Svelte 5 (Runes-Modus), JavaScript mit JSDoc-Typen (`strict`), MongoDB Atlas über den offiziellen Treiber `mongodb`, Deployment mit `@sveltejs/adapter-netlify`. Eigenes CSS (globale CSS-Variablen in [src/app.css](src/app.css) und scoped Styles in den Komponenten), keine UI-Bibliothek.
- **Tooling:** _[TODO Aakash: IDE/Erweiterungen]_, npm, Git/GitHub, Netlify (automatisches Deployment bei jedem Push auf `main`), MongoDB Atlas. Prüfung mit `npm run check` (`svelte-kit sync` + `svelte-check`) und `npm run build`. Zum Einsatz von KI siehe [Kapitel 6](#6-ki-deklaration).
- **Vorgehen bei der Implementierung:** Die Umsetzung war in sieben Arbeitspakete aufgeteilt: AP1 Deployment & DB · AP2 Layout & Design · AP3 Idee notieren + Ideen-Board · AP4 Einplanen/Bearbeiten · AP5 Wochenansicht · AP6 Status weiterschalten · AP7 Abschluss. Jedes Paket begann mit einem kurzen Plan (Ziel, Schritte, sichtbare Texte, Browser-Test), den ich freigegeben habe; die Pläne liegen in [docs/plans/](docs/plans/). Umgesetzt hat der KI-Agent Claude Code, nach jedem Schritt mit Typ-Prüfung und Build, danach Commit und Push. Am Ende jedes Pakets habe ich höchstens drei konkrete Tests im Browser (meist auf Netlify) gemacht; erst nach bestandenem Test ging es weiter. Details zur Aufgabenteilung mit der KI in [Kapitel 6](#6-ki-deklaration).
- **Struktur & Komponenten:**

  | Route | Datei | Inhalt |
  |---|---|---|
  | `/` | [src/routes/+page.server.js](src/routes/+page.server.js), [+page.svelte](src/routes/+page.svelte) | Dashboard; Woche über `?woche=JJJJ-MM-TT` |
  | `/board` | [src/routes/board/](src/routes/board/) | Ideen-Board; Form Action `weiter` |
  | `/ideen/neu` | [src/routes/ideen/neu/](src/routes/ideen/neu/) | Idee notieren; Form Action `default` |
  | `/posts/[id]` | [src/routes/posts/[id]/](src/routes/posts/%5Bid%5D/) | Einplanen/Bearbeiten; Form Actions `speichern`, `weiter`, `loeschen` |

  Komponenten in [src/lib/components/](src/lib/components/): `Sidebar`, `Avatar`, `Meldung` (Erfolgs- und Fehlermeldung), `BoardSpalte`, `IdeaCard`, `PostCard`, `ChipAuswahl` (Auswahl als Chips für Plattform und Status), `WochenTag`, `WochenPost`.

  Hilfsdateien: [src/lib/config.js](src/lib/config.js) (Team, Personen, Plattformen, Kategorien, Status-Reihenfolge und `naechsterStatus`), [src/lib/datum.js](src/lib/datum.js) (Datumstexte, Wochen, Kalenderwoche, Begrüssung; alles in Schweizer Zeit).

  Es gibt keine Stores: Jede Seite bekommt ihre Daten aus der `load`-Funktion, Änderungen laufen über Form Actions mit `use:enhance`. Die Formulare funktionieren deshalb auch ohne JavaScript.
- **Daten & Schnittstellen:**
  - Datenbank `content_planner` in MongoDB Atlas, eine Collection `posts`. Felder: `titel`, `kategorie`, `notiz`, `status` (`idee` | `in_arbeit` | `geplant` | `veroeffentlicht`), `erstelltVon`, `erstelltAm`, `datum` («JJJJ-MM-TT»), `uhrzeit` («HH:MM»), `zustaendig`, `plattform` (`instagram` | `tiktok`). Bei Status `idee` sind die letzten vier optional, sonst Pflicht.
  - Alle Datenbankzugriffe liegen in [src/lib/server/](src/lib/server/): [db.js](src/lib/server/db.js) (Verbindung, wird wiederverwendet), [posts.js](src/lib/server/posts.js) (`allePosts`, `postLaden`, `ideeErstellen`, `postSpeichern`, `statusSetzen`, `postLoeschen`), [pruefung.js](src/lib/server/pruefung.js) (Prüfung der Formulare).
  - Eingaben werden nur auf dem Server geprüft. Bei Fehlern kommt das Formular mit den eingegebenen Werten und einer Meldung pro Feld zurück; bei Erfolg folgt eine Weiterleitung mit `?meldung=…` für die Erfolgsmeldung.
  - Die Verbindungsadresse kommt aus der Umgebungsvariable `DB_URI` (lokal `.env`, auf Netlify in den Umgebungsvariablen; Vorlage `.env.example`). In SvelteKit 3 ist sie in [src/env.js](src/env.js) deklariert.
- **Deployment:** Link siehe «Aktuelle App» in der [Projektübersicht](#projektübersicht--zugänge). Netlify baut bei jedem Push auf `main` automatisch ([netlify.toml](netlify.toml): `npm run build`, Ordner `build`, Node 24).
- **Besondere Entscheidungen:**
  - **Kein Login:** Eine Person ist fest eingestellt (`AKTUELLE_PERSON` in `config.js`). Login und Teams sind die nächste Ausbaustufe.
  - **Datum und Uhrzeit als Text** («2026-12-03», «18:00») statt als Date-Objekt: einfach zu prüfen, zu sortieren und ohne Zeitzonenfehler.
  - **Schweizer Zeit:** Der Server auf Netlify läuft in UTC; «heute», die aktuelle Woche und die Begrüssung werden deshalb ausdrücklich in `Europe/Zurich` berechnet.
  - **Woche in der Adresse** (`/?woche=…`): Die Wochenwahl funktioniert ohne JavaScript und eine Woche lässt sich als Link teilen.
  - **Weiterschalten prüft nochmals alle Pflichtfelder**, damit kein unvollständiger Post auf «Geplant» oder «Veröffentlicht» landet.
  - **Vereinfachungen:** Ideen erscheinen nur in der Ablage, nicht im Wochenraster. Zurückschalten des Status nur über die Auswahl auf der Bearbeiten-Seite. Löschen ist endgültig (Rückfrage im Browser).

### 3.5 Validate

> **Hinweis:** Die Evaluation muss nachvollziehbar dokumentiert sein. Belegt die beschriebenen Beobachtungen und Resultate durch geeignete Nachweise und verlinkt diese im Feld «Nachweise». Die Materialien können im Repository abgelegt oder im Anhang aufgeführt werden. Personenbezogene Angaben sind zu anonymisieren.

_[TODO Aakash: Kapitel ausfüllen]_

- **Getestete Version:** Separat deployt; Link und Commit/Tag siehe «Getestete Version» in der [Projektübersicht](#projektübersicht--zugänge).
- **Ziele der Prüfung:** _[welche Fragen sollen beantwortet werden?]_  
- **Vorgehen:** _[moderiert/unmoderiert; remote/on-site]_  
- **Stichprobe:** _[Mit wem wurde getestet? Profil; Anzahl]_  
- **Aufgaben/Szenarien:** _[Ausformulierte Testaufgaben]_  
- **Kennzahlen & Beobachtungen:** _[z. B. Erfolgsquote, Zeitbedarf, qualitative Findings]_  
- **Nachweise:** _[Verweise auf anonymisierte Testprotokolle, Beobachtungsnotizen, Auswertungstabellen oder andere geeignete Belege für die beschriebenen Beobachtungen und Resultate]_
- **Zusammenfassung der Resultate:** _[Wichtigste Erkenntnisse; 2-4 Sätze]_  
- **Abgeleitete Verbesserungen:** _[Anforderungen, die als nächstes umgesetzt werden sollten, priorisiert, kurz begründet. Umgesetzte Verbesserungen hier kurz beschreiben. Gehen sie über den Mindestumfang hinaus, zusätzlich nach dem Schema in Kap. 4 dokumentieren.]_

## 4. Erweiterungen [Optional]
Dokumentiert hier Erweiterungen über den Mindestumfang hinaus. Ordnet jede Erweiterung einem der beiden Unterkapitel zu und beschreibt sie einzeln.

> **Hinweis zur Bewertung:** Nur dokumentierte Erweiterungen werden bewertet. Für nicht dokumentierte Erweiterungen oder Erweiterungen, deren Beschreibung bzw. Nachweise die folgenden Vorgaben nicht erfüllen, werden keine Punkte vergeben.

> **Verbindliche Struktur:** Jede Erweiterung muss vollständig und exakt nach dem Schema des jeweiligen Unterkapitels beschrieben werden. Alle Felder sind mit unveränderten Bezeichnungen und in der vorgegebenen Reihenfolge auszufüllen. Wiederholt das Schema für jede weitere Erweiterung und nummeriert die Einträge fortlaufend (4.1.2, 4.1.3 bzw. 4.2.2, 4.2.3). Zusätzliche Erläuterungen innerhalb der Felder sind möglich.

> **Erforderliche Nachweise:** Fügt zu jeder Erweiterung nach Möglichkeit mindestens einen aussagekräftigen Screenshot mit kurzer Erläuterung ein. Falls ein Screenshot nicht sinnvoll möglich ist, begründet dies kurz im Feld «Nachweise» und gebt einen anderen geeigneten Nachweis an. Bei Erweiterungen mit Code sind zusätzlich die relevanten Codestellen zu referenzieren, beispielsweise durch Links auf Dateien und die betreffenden Funktionen oder Zeilenbereiche.

### 4.1 Software-Erweiterungen
Hierzu gehören zusätzliche Funktionen und technische Verbesserungen am Prototyp.

_[TODO Aakash: prüfen, ob Funktionen über den Mindestumfang hinausgehen (z. B. Wochenwahl, «Weiter zu …», Löschen) und sie hier nach dem Schema beschreiben; sonst Unterkapitel leer lassen]_

#### 4.1.1 [Titel der Erweiterung]
- **Beschreibung & Nutzen:** _[Was wurde erweitert und welchen Mehrwert bietet es?]_
- **Abgrenzung zum Mindestumfang:** _[Was geht konkret über die verbindlichen Anforderungen hinaus?]_
- **Umsetzung:** _[Wie und wo wurde die Erweiterung umgesetzt?]_
- **Nachweise:** _[Screenshot(s) mit Erläuterung; Referenzen auf die relevanten Codestellen; gegebenenfalls weitere Belege]_
- **Bezug zur Evaluation:** _[Wurde die Erweiterung aus der Evaluation abgeleitet? Falls ja: auf die betreffende Beobachtung bzw. das Issue verweisen. Andernfalls: «Nein».]_

### 4.2 Weitere Erweiterungen
Hierzu gehören beispielsweise zusätzliche Methoden, Planungs- und Analyseartefakte, Verbesserungen der Projektorganisation oder Anpassungen eines KI-Agenten-Workflows.

#### 4.2.1 Agenten-Workflow mit Projektregeln, Plänen und Protokoll
_[TODO Aakash: Entwurf prüfen und entscheiden, ob du dafür Punkte beanspruchst]_
- **Beschreibung & Nutzen:** Für die Arbeit mit dem KI-Agenten Claude Code wurde ein fester Arbeitsablauf eingerichtet: eine Regeldatei für den Agenten, ein freigegebener Plan pro Arbeitspaket, ein laufendes Protokoll des KI-Einsatzes und eine technische Sperre für die Datei mit den Zugangsdaten. Der Nutzen: Der Agent arbeitet in jeder Sitzung nach denselben Regeln, Entscheidungen über Design, Daten und Texte bleiben bei mir, jeder Schritt ist geprüft und nachvollziehbar, und die Zugangsdaten zur Datenbank gelangen nicht zur KI.
- **Abgrenzung zum Mindestumfang:** Verlangt ist eine KI-Deklaration (Kapitel 6). Darüber hinaus gehen die projektspezifischen Agenten-Anweisungen, die Plan-Freigabe vor jedem Arbeitspaket, das laufend geführte Protokoll mit Fehlern und Korrekturen sowie die Zugriffssperre in der Agenten-Konfiguration.
- **Umsetzung:**
  - [AGENTS.md](AGENTS.md) enthält Projektinfos, Stack, Struktur, alle freigegebenen Entscheidungen und sieben Arbeitsregeln (u. a. «Fragen statt raten» mit 2–3 Optionen und Empfehlung, Plan vor Code, Prüfen nach jedem Schritt, höchstens drei Browser-Tests pro Paket, kleine deutsche Commits). [CLAUDE.md](CLAUDE.md) verweist nur darauf, damit es eine einzige Quelle gibt.
  - Jedes Arbeitspaket beginnt mit einem Plan, den ich freigebe; danach liegt er in [docs/plans/](docs/plans/) (AP1 bis AP7).
  - [docs/ki-einsatz.md](docs/ki-einsatz.md) hält pro Arbeitspaket Auftrag, Ergebnis, Probleme und meine Entscheidung fest, dazu Situationen, die gut oder schlecht liefen, und die kleinen technischen Entscheidungen des Agenten.
  - [.claude/settings.json](.claude/settings.json) verbietet dem Agenten, `.env` und `.env.*` zu lesen.
  - Aus Fehlern wurden Regeln: Nachdem ein Testskript Daten von mir überschrieben hatte (AP4), testet der Agent nur noch an selbst angelegten, per ID geprüften Daten; nachdem ein «OK» ohne echten Test als bestanden eingetragen worden war (AP1), fragt der Agent nach einem konkreten Ergebnis.
- **Nachweise:** Ein Screenshot ist hier nicht aussagekräftig, weil es sich um Konfigurations- und Textdateien handelt. Nachweise sind die Dateien selbst ([AGENTS.md](AGENTS.md), [.claude/settings.json](.claude/settings.json), [docs/plans/](docs/plans/), [docs/ki-einsatz.md](docs/ki-einsatz.md)) und die Git-Historie (je Arbeitspaket ein Commit «Plan für APx gespeichert» vor den Code-Commits).
- **Bezug zur Evaluation:** Nein.

## 5. Projektorganisation [Optional]

> **Hinweis:** Verbesserungen der Projektorganisation, für die Erweiterungspunkte beansprucht werden, müssen nach dem Schema in Kap. 4.2 dokumentiert werden. Verweist dort bei Bedarf auf die Beschreibung in diesem Kapitel, um Wiederholungen zu vermeiden.

- **Repository & Struktur:** Repository-Link siehe [Projektübersicht](#projektübersicht--zugänge). Code in `src/` (Seiten in `src/routes/`, Komponenten in `src/lib/components/`, Datenbankzugriff nur in `src/lib/server/`), Dokumentation in `docs/` (Pläne, KI-Protokoll, Screenshots).
- **Issue-Management:** _[TODO Aakash: falls verwendet; sonst: Arbeitspakete mit Plänen in docs/plans/ statt Issues]_  
- **Commit-Praxis:** Kleine Commits mit kurzen deutschen Nachrichten, die sagen, was sich geändert hat (z. B. «Knopf «Weiter zu …» im Board und auf der Bearbeiten-Seite»). Vor jedem Commit laufen Typ-Prüfung und Build.

## 6. KI-Deklaration
Die folgende Deklaration ist verpflichtend und beschreibt den Einsatz von KI im Projekt.

> **Hinweis:** Dokumentiert den KI-Einsatz im gesamten Projekt, einschliesslich der Implementierung und eines allfälligen Einsatzes von KI-Agenten (Agentic Coding). Beschreibt die tatsächlich praktizierte Arbeitsweise. Falls keine KI eingesetzt wurde, gebt dies ausdrücklich an; die Unterkapitel 6.1–6.3 können dann entfallen.

_[TODO Aakash: Entwurf der KI prüfen und in deinen eigenen Worten bestätigen oder korrigieren]_

### 6.1 KI-Tools
- **Eingesetzte Tools**: Claude Code (Desktop-App, Modell Claude Opus 5.5) als KI-Agent für die Implementierung. _[TODO Aakash: weitere Tools, z. B. für Recherche, Mockup oder Texte in den Kapiteln 1–3]_
- **Zweck & Umfang**: Der Agent hat den Code des Prototyps geschrieben (alle Dateien in `src/`, Konfiguration, Netlify-Anbindung), ihn geprüft (Typ-Prüfung, Build, eigene Tests per HTTP und im Browser), Commits erstellt und gepusht, die Pläne für die Arbeitspakete vorgeschlagen und die Dokumentation entworfen: [AGENTS.md](AGENTS.md), [docs/ki-einsatz.md](docs/ki-einsatz.md), [docs/plans/](docs/plans/) und in dieser README die Kapitel 3.4, 4.2.1, 5 und 6 sowie die Abgrenzung in Kapitel 2. Die Screenshots in Kapitel 3.4.1 hat der Agent erstellt. _[TODO Aakash: ergänzen]_
- **Eigene Leistung (Abgrenzung):** Idee, Problemverständnis und Mockup in Figma _[TODO Aakash: prüfen]_; Arbeitspakete und Umfang festgelegt; jeden Plan geprüft und freigegeben; alle Entscheidungen zu Design, Datenmodell, Umfang und sichtbaren Texten getroffen (insgesamt rund 20 Rückfragen des Agenten mit Optionen beantwortet); Datenbank (MongoDB Atlas) und Netlify eingerichtet; jedes Arbeitspaket im Browser getestet und abgenommen; Kapitel _[TODO Aakash]_ selbst geschrieben. _[TODO Aakash: ergänzen, was du am Code selbst geändert oder nachvollzogen hast]_

### 6.2 Vorgehen mit KI
- **Arbeitsablauf & Aufgabenverteilung:** Pro Arbeitspaket lief es gleich ab: (1) Der Agent schlägt einen kurzen Plan mit Schritten, sichtbaren Texten und Browser-Tests vor und stellt offene Fragen mit 2–3 Optionen und einer Empfehlung. (2) Ich beantworte die Fragen und gebe den Plan frei. (3) Der Agent setzt um, prüft nach jedem Schritt mit `npm run check` und `npm run build` und testet selbst (per HTTP-Anfragen, im Browser, mit kleinen Einzeltests für Datumsfunktionen). (4) Er committet und pusht. (5) Ich mache höchstens drei konkrete Tests im Browser und gebe das Paket ab. Der Agent durfte selbständig Code schreiben, Pakete installieren, Befehle ausführen, committen und pushen. Nicht erlaubt waren: die Datei `.env` lesen, Zugangsdaten in Dateien schreiben, über Design, Daten, Umfang oder Texte selbst entscheiden. Was nur ich tun konnte (Zugangsdaten in `.env`, Netlify, Freigabe in Atlas), hat der Agent als Schritt-für-Schritt-Anleitung geliefert.
- **Prompt-Vorgehen & Kontext:** Am Anfang stand ein ausführlicher Auftrag mit Projektbeschreibung, Stack, Umfang und Arbeitsregeln. Der Agent hat daraus [AGENTS.md](AGENTS.md) angelegt und laufend aktuell gehalten; diese Datei wird in jeder Sitzung automatisch geladen und ist der gemeinsame Kontext. Das Figma-Mockup lag als PDF im Repository. Danach waren die Aufträge kurz, z. B. «AP5 freigeben» oder eine Auswahl bei einer Rückfrage; bei Problemen habe ich Fehlermeldungen aus meinem Terminal weitergegeben (ohne Zugangsdaten).
- **Konfiguration & Werkzeuge:**
  - [AGENTS.md](AGENTS.md): Projektinfos und Arbeitsregeln für den Agenten; [CLAUDE.md](CLAUDE.md) verweist darauf.
  - [.claude/settings.json](.claude/settings.json): Sperre `Read(./.env)` und `Read(./.env.*)`.
  - [docs/plans/](docs/plans/) und [docs/ki-einsatz.md](docs/ki-einsatz.md): freigegebene Pläne und Protokoll.
  - Werkzeuge des Agenten: Terminal (npm, git, curl), Browser-Fenster der Desktop-App für Klicktests und Bildschirmfotos.
- **Prüfung & Überarbeitung:**
  - Automatisch nach jedem Schritt: `svelte-check` (Typen) und Produktions-Build.
  - Tests durch den Agenten: alle Fehlerfälle der Formulare, Speichern, Löschen, ungültige IDs, Handybreite; für die Datums- und Wochenfunktionen 20 Einzeltests mit Grenzfällen (Jahreswechsel, Woche 53, Sommerzeit). Diese Tests fanden einen Fehler in der Begrüssung, bevor er sichtbar wurde.
  - Meine Abnahme: konkrete Browser-Tests pro Paket, meist auf Netlify. Der Agent hat danach in der Datenbank nachgesehen, ob die Tests Spuren hinterlassen haben, und zweimal nachgefragt, als das nicht der Fall war.
  - Fehler, die passiert sind, stehen offen im [Protokoll](docs/ki-einsatz.md#nicht-gut-gelaufen--korrigiert), z. B.: AP1 wurde zu früh als bestanden eingetragen; ein Testskript hat eine Test-Idee von mir überschrieben; ein Plan nahm eine veraltete SvelteKit-Schnittstelle an (vom Agenten beim Umsetzen im installierten Paket nachgeprüft und korrigiert).
  - Urheberrecht/Quellen: Es wurden keine fremden Inhalte übernommen ausser den Open-Source-Bibliotheken (siehe [Kapitel 7](#7-anhang-optional)) und dem Svelte-Logo als Favicon aus der SvelteKit-Vorlage.

### 6.3 Reflexion
_[TODO Aakash: Reflexion in eigenen Worten schreiben. Stichpunkte aus dem Protokoll als Grundlage:]_
- _Nutzen: Der Agent hat einen funktionierenden Prototyp mit Datenbank und Deployment in wenigen Tagen umgesetzt; ich konnte mich auf Entscheidungen und Tests konzentrieren._
- _Rückfragen mit Optionen und Empfehlung haben Entscheidungen schnell gemacht, aber man muss sie wirklich lesen (sonst entscheidet faktisch die Empfehlung)._
- _Grenzen: veraltetes Wissen zu SvelteKit 3; Schriftnamen nicht aus dem PDF lesbar; lokale Netzwerkprobleme (DNS im Handy-Hotspot)._
- _Risiken: Tests an echten Daten (AP4), ein «OK» ohne echten Test (AP1). Gegenmassnahmen: nur eigene Testdaten, Nachprüfung in der Datenbank._
- _Verständnis: Kann ich den Code erklären? Was habe ich selbst nachvollzogen?_

## 7. Anhang [Optional]

> **Hinweis zu Quellen und Urheberrecht:** Bei Verwendung fremder Inhalte (z. B. Code, Texte, Bilder, Icons, Vorlagen oder Modelle) sind die Quellen und die geltenden Lizenzen bzw. Nutzungsbedingungen anzugeben und einzuhalten. Diese Angaben sind verpflichtend, auch wenn der Anhang weggelassen wird. Sie können alternativ an den betreffenden Stellen der Dokumentation oder in einer verlinkten Quellenübersicht im Repository stehen. Erforderliche Hinweise direkt im Code oder bei verwendeten Inhalten bleiben zusätzlich bestehen.

- **Quellen:**

  | Inhalt | Quelle | Lizenz |
  |---|---|---|
  | SvelteKit 3.4, Svelte 5, Vite, `@sveltejs/adapter-netlify`, `@sveltejs/vite-plugin-svelte`, `svelte-check` | https://svelte.dev, https://vite.dev | MIT |
  | MongoDB Node-Treiber `mongodb` 7.9 | https://github.com/mongodb/node-mongodb-native | Apache-2.0 |
  | TypeScript (nur für die Typ-Prüfung) | https://www.typescriptlang.org | Apache-2.0 |
  | `@types/node` (nur Typen) | https://github.com/DefinitelyTyped/DefinitelyTyped | MIT |
  | Favicon (Svelte-Logo aus der Projektvorlage `npx sv create`) | https://github.com/sveltejs/branding | _[TODO Aakash: Lizenz prüfen oder eigenes Favicon verwenden]_ |
  | README-Struktur | Vorlage aus Moodle, Modul Prototyping (ZHAW) | – |

- **Testskript & Materialien:** _[TODO Aakash: Link/Datei]_  
- **Rohdaten/Auswertung:** _[TODO Aakash: Link/Datei]_  
