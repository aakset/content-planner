# Projektdokumentation - Content-Planer

## Projektübersicht & Zugänge

| Angabe | Inhalt |
|---|---|
| Projekttitel | Content-Planer für kleine Social-Media-Teams |
| Verfasser/in | Aakash Sethi, WIN.25HS.VZBISa |
| GitHub-Repository | https://github.com/aakset/content-planner |
| Aktuelle App | https://contentplannnner.netlify.app (Stand vom 28.12.2026, Branch `main`) |
| Video | `content_planner_video.mp4` (4:41 Min., Abgabe als Datei auf Moodle) |
| Getestete Version | Runde 2: https://evaluation-v2--contentplannnner.netlify.app (separat deployt, Git-Tag [`evaluation-v2`](https://github.com/aakset/content-planner/tree/evaluation-v2), Commit `f89b4e1`). Runde 1: Git-Tag [`evaluation-v1`](https://github.com/aakset/content-planner/tree/evaluation-v1), nur als Code, weil dieser Stand pro Post noch eine einzige `kategorie` speichert und in der gemeinsamen Datenbank Posts im alten Format anlegen würde. Getestet wurde lokal, weil Netlify vom 08.12. bis 28.12.2026 nicht baute; die Version von Runde 2 läuft dort mit derselben Datenbank wie die aktuelle App. Änderungen seit den Tests: [Kapitel 3.5](#35-validate) und [Auswertung](docs/evaluation/auswertung.md). |
| Testzugänge | Demo-Team «TV Musterhausen» mit vier Testkonten (Lea Mustermann als Admin, Tim, Sara, Oli), z. B. `lea@musterhausen.test`. Die Beispielposts liegen in der Woche vom 28.12.2026; in einer späteren Woche im Wochenplan mit «‹ Vorherige Woche» zurückblättern oder direkt https://contentplannnner.netlify.app/?woche=2026-12-28 öffnen (nach dem Anmelden). Das Passwort steht bewusst nicht im öffentlichen Repository; es wird bei der Abgabe auf Moodle mitgeliefert. Alternativ ein eigenes Konto registrieren und ein Team erstellen. |
| Figma / Referenz-Mockup | [Figma-Prototyp (klickbar)](https://www.figma.com/proto/tQ42FcbI6El99cKelcj09L/Content-Planer-Mockup?node-id=1-7&p=f&viewport=-211%2C239%2C0.1&t=KktlcfWTkZNC5a1k-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=1%3A3&page-id=0%3A1) · PDF-Export: [Content-Planer Mockup.pdf](Content-Planer%20Mockup.pdf) |
| Weitere Artefakte [Optional] | Ideenfindung (Problemräume, Problemraum-Analyse, HMW, Recherche): [docs/artefakte/ideenfindung.pdf](docs/artefakte/ideenfindung.pdf) · Skizzieren (Proto-Personas, Crazy 8s, Skizzen, User Journey Map): [docs/artefakte/skizzieren.pdf](docs/artefakte/skizzieren.pdf) · UI-Prototyp Woche 10 (Workflows, Designentscheide): [docs/artefakte/ui-prototyp-woche10.pdf](docs/artefakte/ui-prototyp-woche10.pdf), Flowcharts als draw.io-Datei: [docs/artefakte/workflows.drawio](docs/artefakte/workflows.drawio) · Projektboard: [Issues](https://github.com/aakset/content-planner/issues) und [Meilensteine](https://github.com/aakset/content-planner/milestones) · User Stories: [docs/user-stories.md](docs/user-stories.md) · Arbeitspaket-Pläne: [docs/plans/](docs/plans/) · KI-Protokoll: [docs/ki-einsatz.md](docs/ki-einsatz.md) |

> **Zugriff:** Stellt sicher, dass alle Dozierenden auf das Repository, die App und die verlinkten Artefakte zugreifen können.

> **Testzugänge:** Verwendet eigens eingerichtete Testkonten mit unkritischen Daten. Bei einem öffentlichen Repository gebt ihr hier nur den vereinbarten Bereitstellungsweg an. Persönliche Passwörter, API-Schlüssel und andere Geheimnisse dürfen nicht im Repository stehen.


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
Kurz beschreiben, welches Problem adressiert wird und welches Ergebnis angestrebt ist. Wem nützt die Lösung, wer ist beteiligt oder betroffen?

- **Problem:** In kleinen Teams wie Vereinen oder KMU läuft Social Media nebenbei, oft ehrenamtlich. Ideen für Posts entstehen spontan und landen an verschiedenen Orten: in Handy-Notizen, im Vereins-Chat, im Teams-Chat oder in Google Docs. Dort gehen sie unter oder werden vergessen. Weil es keinen gemeinsamen Plan gibt, merkt man oft erst kurz vor einem Event, dass nichts vorbereitet ist, und muss improvisieren. Beispiel: Lea betreut neben Lehre und Training den Instagram-Account ihres Turnvereins; ihre Ideen liegen verstreut in Handy-Notizen, und kurz vor einem Event merkt sie, dass nichts geplant ist.
- **Ziele:**
  - Alle Ideen eines Teams an einem Ort sammeln, in wenigen Sekunden notiert.
  - Aus einer Idee mit wenigen Klicks einen geplanten Post machen (Datum, Uhrzeit, zuständige Person, Plattform).
  - Auf einen Blick sehen, was diese Woche kommt und wo noch Lücken sind.
  - Den Stand jedes Posts bis «Veröffentlicht» nachverfolgen.
- **Primäre Zielgruppe:** Kleine Social-Media-Teams (etwa 2–5 Personen) in Vereinen und KMU, die Instagram und TikTok betreuen und dafür kein eigenes Tool haben. Stellvertretend dafür stehen die Proto-Personas Lea und Oliver ([Kap. 3.1](#31-understand--define)).
- **Weitere Stakeholder [Optional]:** Vorstand bzw. Geschäftsleitung (verantwortlich für den Auftritt gegen aussen), Mitglieder und Mitarbeitende, die Ideen liefern, und die Follower als Publikum. 


## 2. Lösungsidee
Beschreibt die Lösungsidee.
- **Kernfunktionalität:** Ein Content-Planer, der am Laptop die Woche zeigt und Ideen und Posts im ganzen Team sichtbar macht. Die Workflows stammen aus dem Mockup ([Kap. 3.3](#33-decide)):
  - **Hauptworkflow «Idee festhalten und einplanen»:** Idee notieren (Titel, Kategorie, optionale Notiz) → in der Ideen-Ablage des Dashboards auf «Einplanen» → Datum, Uhrzeit, zuständige Person, Plattform und Status wählen → der Post erscheint in der Wochenansicht → Status mit «Weiter zu …» bis «Veröffentlicht» weiterschalten.
  - **Einplanen über das Ideen-Board:** Im Board sind alle Ideen und Posts nach Stand sortiert (Ideen, In Arbeit, Geplant, Veröffentlicht); von dort lässt sich jede Idee einplanen und jeder Post bearbeiten.
  - **Anmelden und Team beitreten** (Mockup-Workflow 1): Konto erstellen → einem Team mit Einladungscode beitreten oder ein neues Team erstellen → Dashboard des Teams. Umgesetzt als Erweiterung ([Kap. 4.1.3](#413-login-und-teams-mit-einladungscode)).
- **Annahmen [Optional]:** Aus den Proto-Personas und den offenen Fragen der Nutzerforschung:
  - Kleine Teams nutzen heute kein eigenes Tool, sondern Chats, Notizen und Tabellen; bestehende Tools sind für sie zu teuer oder zu kompliziert.
  - Ein gemeinsamer Ort für Ideen und Wochenplan verhindert vergessene Ideen und Posts in letzter Minute.
  - Geplant wird am Laptop; notieren muss in wenigen Sekunden gehen, deshalb sind beim Notieren nur Titel und Kategorie Pflicht.
  - Der Status wird nachgeführt, wenn das Weiterschalten nur einen Klick braucht.

  Diese Annahmen werden in der Evaluation geprüft ([Kap. 3.5](#35-validate)).
- **Abgrenzung [Optional]:** Der Prototyp deckt den Hauptworkflow ab: Idee notieren → einplanen (Datum, Uhrzeit, zuständige Person, Plattform) → in der Wochenansicht sehen → Status bis «Veröffentlicht» weiterschalten. Nicht umgesetzt sind (Stand 24.12.2026; die nicht umgesetzten User Stories stehen in [docs/user-stories.md](docs/user-stories.md)):
  - **Rund ums Konto:** Passwort vergessen, E-Mail-Adresse bestätigen, Team wechseln oder verlassen, Mitglieder entfernen, mehrere Teams pro Person.
  - **Handy-Version nur zum Notieren** (Quick-Note aus den Skizzen). Der Prototyp passt sich schmalen Bildschirmen an, eine eigene Handy-Ansicht gibt es nicht.
  - **Kalender mit Drag & Drop** (Crazy 8s, in der Evaluation auch von TP3 gewünscht, S-1): Ideen per Ziehen auf einen Tag einplanen. Seit Runde 2 lässt sich der Tag beim Einplanen mit einem Klick wählen («Hier einplanen», [Kap. 4.1.1](#411-einplanen-im-dashboard-und-toast-mit-rückgängig)); Ziehen gibt es weiterhin nur im Board. Umgesetzt ist Drag & Drop nur für den Status im Board ([Kap. 4.1.2](#412-karten-im-board-per-drag--drop-verschieben)).
  - **«Für dich diese/nächste Woche»** (Mockup S. 3–5): eine persönliche Übersicht der eigenen Aufgaben.
  - **Hinweis aus der User Journey Map:** Warnung, wenn ein Tag schon belegt ist (US-14). Vergessene Posts hervorheben (US-21) ist seit AP13 umgesetzt ([Kap. 4.1.8](#418-vergessene-posts-hervorheben)).
  - Suche und Filter.
  - **Ein Beitrag für mehrere Plattformen** (Wunsch von TP3, S-10): Heute hat jeder Post genau eine Plattform; für Instagram und TikTok braucht es zwei Posts.
  - **«Weiter zu …» direkt auf den Karten im Dashboard** (heute im Board und auf der Bearbeiten-Seite).
  - Tatsächliches Veröffentlichen auf Instagram oder TikTok: Der Planer verfolgt nur den Status.

## 3. Vorgehen & Artefakte
Die Durchführung erfolgt phasenbasiert; dokumentiert die wichtigsten Ergebnisse je Phase.

### 3.1 Understand & Define
- **Zielgruppenverständnis:**

  **Ideenfindung und Problemraum** ([Ideenfindung, 10.11.2026](docs/artefakte/ideenfindung.pdf)). Drei Problemräume aus dem eigenen Alltag standen zur Wahl:

  | Beobachtung | Problemraum |
  |---|---|
  | In kleinen Teams werden Ideen für Social-Media-Posts in Chats, Notizen und Excel verstreut; gute Ideen gehen verloren, und oft weiss niemand, was wann gepostet wird. | Digitalisierung, Zusammenarbeit |
  | Kleine Artists gehen in Playlists unter, vor allem neben immer mehr KI-generierter Musik. | Freizeit, Kultur |
  | Für Filme gibt es Letterboxd zum Loggen und Bewerten, für Musik fehlt etwas Ähnliches. | Freizeit, Kultur |

  Gewählt wurde das erste Thema: Es hat einen klaren Ablauf von der Idee bis zum fertigen Post, und Testpersonen aus der Zielgruppe sind leicht zu finden. Die Musik-Ideen wären wegen urheberrechtlich geschützter Cover und Songs schwieriger umzusetzen, und es gibt schon viele ähnliche Apps (z. B. Musicboard, Record Club).

  **Problemraum-Analyse:** Nutzer:innen sind kleine Teams (2 bis 5 Personen), die nebenbei Social Media machen, z. B. Vereine, Studierendengruppen, kleine Betriebe. Sie wollen Ideen schnell festhalten, Posts im Voraus planen und sehen, was wann erscheint. Heute liegen die Ideen verteilt auf WhatsApp, Notizen und Excel, gute Ideen gehen vergessen, es fehlt ein gemeinsamer Überblick, wer was macht, und es gibt kaum Budget. Beispiel: Ein Sportverein postet zweimal pro Woche auf Instagram; Ideen entstehen im Training oder im Gruppenchat, werden aber nirgends festgehalten. Kurz vor dem Posttag fehlt eine Idee, niemand weiss, wer zuständig ist, und der Post zum Trainingsstart erscheint zu spät.

  **How Might We:**
  - Wie könnten wir kleinen Teams helfen, Post-Ideen schnell festzuhalten, bevor sie vergessen gehen?
  - Wie könnten wir aus gesammelten Ideen einfach einen Plan für die nächsten Wochen machen?
  - Wie könnten wir allen im Team zeigen, was wann gepostet wird und wer daran arbeitet?

  **Recherche bestehender Lösungen** (Stand 10.11.2026; ohne Tool führen Teams meist einen Redaktionsplan in Excel oder Google Sheets):

  | Tool | Was es gut macht | Was für kleine Teams fehlt |
  |---|---|---|
  | Meta Business Suite | Gratis, Facebook und Instagram in einem Kalender | Nur Meta-Plattformen, Planung nur rund 29 Tage im Voraus |
  | Buffer | Gratisplan mit 3 Kanälen und Ideensammlung (bis 100 Ideen) | Gratis nur für 1 Person, Teamfunktionen kosten extra |
  | Later | Übersichtlicher visueller Kalender | Ab 25 USD pro Monat, dann nur für 1 Person |
  | Planable | Stark bei Teamarbeit, Feed- und Kalenderansicht | Ab 33 USD pro Monat und Workspace, Gratisplan nur 50 Posts |

  Die meisten Tools zielen auf das Veröffentlichen und auf Auswertungen; sobald mehrere Personen mitarbeiten, wird es fast überall kostenpflichtig, und für einen Verein lohnt sich das kaum. Übernommen wurden die Ideensammlung, einfache Status (Idee, in Arbeit, geplant, veröffentlicht) und die Kalenderansicht; das automatische Posten bleibt bewusst weg (Quellen in [Kap. 7](#7-anhang-optional)).

  **Proto-Personas:** Zwei Proto-Personas halten die Annahmen über die Zielgruppe fest. Sie unterscheiden sich vor allem darin, woher die Ideen kommen: Oliver bekommt sie von anderen und muss sie ordnen, Lea hat sie selbst, aber spontan und unterwegs. Die Personas sind Annahmen und werden in der Evaluation mit echten Nutzenden überprüft. Quelle: [Skizzieren, S. 1](docs/artefakte/skizzieren.pdf).

  | | **Lea**, 19, Lernende, Vorstand eines Turnvereins | **Oliver**, 22, Branding Head in einem KMU |
  |---|---|---|
  | Umfeld | Unterwegs (Training, Zug, Pause), Absprachen im Vereins-Chat, wenig Zeit neben Lehre und Training; betreut den Instagram-Account ehrenamtlich | Büro und Laptop; Ideen kommen von Mitarbeitenden per Teams-Chat und Google Docs; verantwortlich für das Bild der Firma |
  | Ziele | Regelmässig posten, neue Mitglieder gewinnen, möglichst wenig Aufwand | Einheitlicher Auftritt, alle Content-Ideen an einem Ort, wissen, was wann gepostet wird |
  | Aufgaben | Account betreuen, Ideen sammeln, Posts zu Events rechtzeitig planen | Social-Media-Präsenz leiten, Ideen sichten und bestätigen, Posts planen und verteilen |
  | Frustpunkte | Ideen landen in Handy-Notizen und gehen vergessen; merkt kurz vor einem Event, dass nichts geplant ist; muss improvisieren | Ideen kommen in verschiedenen Formaten an; muss sie manuell ordnen oder suchen; gute Ideen gehen im Chat unter |

- **Wesentliche Erkenntnisse:**
  - Ideen entstehen spontan und unterwegs, Planen braucht dagegen Überblick und Ruhe. Daraus folgt die Aufteilung: planen am Laptop, notieren schnell (später auch am Handy).
  - Das Hauptproblem ist nicht das Posten, sondern dass Ideen verstreut sind und nicht rechtzeitig zu einem Plan werden. Die Recherche bestätigt die Lücke: Bestehende Tools decken Teamarbeit nur kostenpflichtig ab.
  - Notieren muss in Sekunden gehen, sonst bricht man unterwegs ab.
  - Social Media ist Teamarbeit: Ideen kommen von mehreren Personen, Posts werden verteilt. Deshalb braucht es zuständige Personen und später Teams.
  - Offene Fragen für die Nutzerforschung: Nutzen kleine Teams wirklich kein Tool? Reicht am Handy das Notieren, oder wollen sie dort auch die Woche sehen? Wie viele Ideen sammeln sie pro Monat?

### 3.2 Sketch
- **Variantenüberblick:** Mit der Methode Crazy 8s entstanden acht Skizzen für unterschiedliche Lösungsansätze: Login mit E-Mail und Passwort, Team erstellen oder mit Invite-Code beitreten, Dashboard mit Kennzahlen und Wochenübersicht, Ideen-Board mit Spalten nach Status, Quick-Note als Handy-Extension nur zum Notieren, Kalender mit Drag & Drop von Ideen auf einen Tag, Post bearbeiten, Team-Seite mit Invite-Code und Mitgliedern. Die wesentlichen Unterschiede liegen darin, **wo eingeplant wird** (Dashboard mit Formular, Kalender per Drag & Drop oder Board nach Status) und **auf welchem Gerät notiert wird** (Laptop oder Handy). Quelle: [Skizzieren, S. 2–5](docs/artefakte/skizzieren.pdf).
- **Skizzen:**

  ![Crazy 8s](docs/artefakte/crazy8s.jpg)  
  *Crazy 8s (überarbeitete Version):* oben Login und Team erstellen/beitreten; Mitte links Dashboard mit Kennzahlen und Woche, rechts Ideen-Board nach Status; darunter Quick-Note am Handy und Kalender mit Drag & Drop; unten Post bearbeiten und Team-Seite.

  **Feedback aus dem Unterricht und Änderungen:** Die erste Version der Crazy 8s wurde in der Kleinklasse besprochen. Die Kommentare: Das Login war zu schwach (es fehlte, ein Team anzulegen und andere per Invite-Code einzuladen), einige Seiten wirkten leer, und es war unklar, ob die App fürs Handy oder den Laptop gedacht ist. Daraufhin wurden die Skizzen neu gezeichnet: Teams mit Invite-Code (Schritte 2 und 8), ein Dashboard mit Kennzahlen, Woche und Ideen auf einer Seite (Schritt 3) und eine klare Aufteilung «planen am Laptop, Quick-Note am Handy» (Schritt 5).

  ![Ausgearbeitete Skizze, Teil 1](docs/artefakte/skizze-1.jpg)  
  *Ausgearbeitete Skizze, Teil 1:* Lea erstellt ein Konto, tritt mit dem Invite-Code dem Team ihres Turnvereins bei und notiert später im Training eine Idee am Handy.

  ![Ausgearbeitete Skizze, Teil 2](docs/artefakte/skizze-2.jpg)  
  *Ausgearbeitete Skizze, Teil 2:* Zuhause öffnet Lea das Dashboard mit Kennzahlen und Wochenübersicht, rechts die neuesten Ideen. Bei einer Idee klickt sie auf «einplanen», wählt im Formular Datum, zuständige Person, Plattform und Status, und der Post erscheint in der Woche.

### 3.3 Decide
- **Gewählte Variante & Begründung:** Die Planung findet am Laptop statt, mit einem Dashboard, das die Woche und die neuen Ideen nebeneinander zeigt; dazu ist eine kleine Handy-Version nur zum Notieren vorgesehen. Entscheidkriterien:
  - **Überblick:** Planen braucht die ganze Woche auf einen Blick; auf dem Handy würde das unübersichtlich.
  - **Wenig Aufwand:** Der Weg von der Idee zum Post ist ein Klick, und man sieht sofort, an welchen Tagen nichts geplant ist (passt zu Leas Ziel «möglichst wenig Aufwand»).
  - **Passung zu den Personas:** Ideen entstehen unterwegs (Lea), kommen von mehreren Personen (Oliver) und müssen an einem Ort landen.
  - **Feedback:** Teams mit Invite-Code, keine leeren Seiten, klare Rolle der Geräte.

  Die Designentscheide aus dem Mockup ([UI-Prototyp Woche 10, S. 2–3](docs/artefakte/ui-prototyp-woche10.pdf)):

  | Entscheid | Begründung |
  |---|---|
  | Laptop als Hauptplattform | Planen braucht Überblick über die Woche; eine Handy-Version ist nur zum schnellen Notieren geplant. |
  | Teams mit Invite-Code | Aus dem Feedback: ohne Teams fehlte der Bezug zu Firma oder Verein; mit Code kommen neue Leute schnell dazu. |
  | Dashboard als Startseite | Woche und Ideen nebeneinander; von der Idee zum Post ist es ein Klick. |
  | Ideen gelb, Posts weiss | Ideen sehen aus wie Notizzettel, Posts wie Karten mit Farbstreifen; man erkennt sofort, was schon geplant ist. |
  | Status als farbiger Punkt | Orange für In Arbeit, Grün für Geplant; braucht wenig Platz auf den kleinen Karten. |
  | Einplanen im Dashboard | Das Formular öffnet sich anstelle der Ideen-Ablage; die Woche bleibt sichtbar, ein Platzhalter zeigt, wo der Post landet. |
  | Bestätigung mit «Rückgängig» | Man sieht sofort, dass es geklappt hat, und kann einen Fehler mit einem Klick zurücknehmen. |

- **End-to-End-Ablauf:** Die User Journey Map (SOLL) beschreibt den Ablauf «Idee festhalten und einplanen» aus Sicht von Lea ([Skizzieren, S. 6](docs/artefakte/skizzieren.pdf)):

  | | 1) Team beitreten | 2) Idee unterwegs notieren (Handy) | 3) Idee einplanen (Laptop) | 4) Überblick und abhaken |
  |---|---|---|---|---|
  | **Ziel** | Schnell im Team des Vereins sein und alles sehen | Idee in wenigen Sekunden speichern | Aus der Idee einen Post mit Datum und Person machen | Sehen, was diese Woche kommt, und Erledigtes abhaken |
  | **Aktionen** | Konto erstellen → «Mit Code beitreten» → Code eingeben → Dashboard | Handy-Version öffnen → Idee eintippen → optional Kategorie → «Idee speichern» | Dashboard → bei «Neue Ideen» auf «einplanen» → Datum, Person, Plattform, Status → «Post einplanen» | Wochenübersicht → Post öffnen → nach dem Posten Status «veröffentlicht» |
  | **Touchpoints** | Registrierung, «Team wählen» | Handy: «Neue Idee» | Dashboard, Formular «Post einplanen» | Dashboard, Post-Details |
  | **Emotion** | «Bin drin und sehe alles vom Team» | «Ging schnell, ist gespeichert» | Kontrolle, «passt in die Woche» | Erleichterung, nichts vergessen |
  | **Risiko** | Code falsch oder abgelaufen | Zu viele Felder → Abbruch; Idee im falschen Team | Zwei Posts am gleichen Tag; Person vergessen | Status wird nicht nachgeführt |
  | **Mitigation** | Klare Fehlermeldung; Admin findet den Code auf der Team-Seite | Nur wenige Pflichtfelder; aktuelles Team steht oben | Hinweis bei belegtem Tag; Person vorausgefüllt | Vergangene Posts ohne Status hervorheben |

  Aus der Journey wurden im Mockup drei Workflows (Flowcharts in draw.io, [UI-Prototyp Woche 10, S. 1–2](docs/artefakte/ui-prototyp-woche10.pdf)):

  ![Workflow 1: Anmelden und Team beitreten](docs/artefakte/workflow-1-anmelden.png)  
  *Workflow 1 – Anmelden und Team beitreten:* Lea meldet sich an, tritt mit dem Code ihres Team-Admins dem Team bei und landet im Dashboard.

  ![Workflow 2: Idee einplanen](docs/artefakte/workflow-2-einplanen.png)  
  *Workflow 2 – Idee einplanen (Hauptworkflow):* Im Dashboard bei einer Idee «Einplanen», im Formular Datum, Uhrzeit, Person, Plattform und Status wählen, «Post einplanen»; der Post steht in der Woche, eine Bestätigung mit «Rückgängig» erscheint.

  ![Workflow 3: Über das Ideen-Board einplanen](docs/artefakte/workflow-3-board.png)  
  *Workflow 3 – Über das Ideen-Board einplanen:* Lea startet im Ideen-Board, sieht alle Ideen nach Stand und plant von dort ein.

- **Mockup:** Link siehe «Figma / Referenz-Mockup» in der [Projektübersicht](#projektübersicht--zugänge). Das Mockup zeigt die Desktop-Version mit sechs Seiten:

  | | |
  |---|---|
  | ![Login](docs/artefakte/mockup-1-login.png) *1 Login:* mit E-Mail und Passwort anmelden. | ![Team beitreten](docs/artefakte/mockup-2-team-beitreten.png) *2 Team beitreten:* mit Invite-Code beitreten oder ein neues Team erstellen. |
  | ![Dashboard](docs/artefakte/mockup-3-dashboard.png) *3 Dashboard:* Begrüssung mit Zahlen, Woche mit allen Posts, rechts die Ideen-Ablage, unten «Für dich diese/nächste Woche». | ![Einplanen](docs/artefakte/mockup-4-einplanen.png) *4 Einplanen:* Das Formular ersetzt die Ideen-Ablage, ein gestrichelter Platzhalter zeigt den Zieltag. |
  | ![Eingeplant](docs/artefakte/mockup-5-eingeplant.png) *5 Eingeplant:* Der Post steht in der Woche, unten erscheint die Bestätigung mit «Rückgängig». | ![Ideen-Board](docs/artefakte/mockup-6-ideen-board.png) *6 Ideen-Board:* alle Ideen und Posts des Teams als Kanban nach Status. |

  Wie der Prototyp vom Mockup abweicht und warum, steht in [Kap. 3.4.1](#341-entwurf-design) unter «Designentscheidungen».

### 3.4 Prototype

#### 3.4.1. Entwurf (Design)
Beschreibt die Gestaltung und Interaktion.

- **Informationsarchitektur:**
  - **Ohne Anmeldung** gibt es nur **Anmelden** (`/login`) und **Konto erstellen** (`/registrieren`). Nach der Registrierung folgt **Team wählen** (`/team/beitreten`): mit Einladungscode beitreten oder ein Team erstellen. Erst danach sind die übrigen Seiten erreichbar.
  - Eine **Seitenleiste** ist auf allen Seiten im Team sichtbar: Team-Name (seit der Evaluation ohne eigenen Hintergrund, damit er nicht wie ein Menüpunkt aussieht), Navigation «Wochenplan», «Alle Posts» und «Team & Einstellungen» (bis zur Evaluation «Dashboard», «Ideen-Board» und «Team», umbenannt nach I-1/I-2), der gelbe Knopf «+ Idee notieren» und unten die angemeldete Person mit «Abmelden»; ein Klick auf den eigenen Namen öffnet das Profil. Auf schmalen Bildschirmen (unter 800 px) wird sie zu einer Leiste oben.
  - **Team & Einstellungen** (`/team`): Mitglieder mit Rolle (Admin/Mitglied) und «Rolle im Team», Kategorien des Teams, eigenes Profil; nur der Admin sieht den Einladungscode.
  - **Wochenplan** (`/`, im Code «Dashboard»): Einstieg. Begrüssung mit Zahlen zur aktuellen Woche, Wochenraster Montag bis Sonntag, Ideen-Ablage mit den drei neuesten Ideen. Ein Klick auf «Einplanen» (in der Ablage oder im Board) öffnet an Stelle der Ablage das Panel «Post einplanen»; die Woche bleibt sichtbar.
  - **Alle Posts** (`/board`, im Code «Board»): alle Posts in vier Spalten nach Status (Ideen, In Arbeit, Geplant, Veröffentlicht).
  - **Idee notieren**: «+ Idee notieren» öffnet von jeder Seite aus ein Fenster über der aktuellen Seite; nach dem Speichern bleibt man dort. Ohne JavaScript gibt es dieselben Felder auf der Seite `/ideen/neu`.
  - **Erste Schritte:** Ein neues Team sieht im Dashboard drei Schritte (Idee notieren, einplanen, Team einladen), die sich selbst abhaken.
  - **Bearbeiten** (`/posts/[id]`): eine Seite für alle Angaben eines Posts; erreichbar über jede Post-Karte im Dashboard und im Board. Seit dem 25.12.2026 lassen sich auch Ideen über ihren Titel öffnen, ändern und löschen.
  - Nach jeder Aktion erscheint unten ein **Toast** mit der Bestätigung; nach dem Einplanen und nach «Weiter zu …» mit «Rückgängig». Nach Notieren, Speichern, Weiterschalten und Löschen kommt man auf die Seite zurück, von der man kam (Dashboard mit derselben Woche oder Board).
- **User Interface Design:**

  ![Anmelden](docs/screenshots/login.png)  
  *Anmelden (wie Mockup S. 1):* links der Slogan, rechts E-Mail und Passwort. Bei falschen Angaben erscheint «E-Mail oder Passwort stimmt nicht. Noch kein Konto? Konto erstellen». Der Knopf «Konto erstellen» unter «Anmelden» führt zur Registrierung mit Name, E-Mail und Passwort; bis zur Evaluation war das nur ein kleiner Link (I-7).

  ![Team wählen](docs/screenshots/team-beitreten.png)  
  *Team wählen (wie Mockup S. 2):* direkt nach der Registrierung. Links mit dem Einladungscode einem Team beitreten (hervorgehoben, weil das der häufigere Weg ist), rechts ein neues Team erstellen und damit Admin werden.

  ![Team-Seite](docs/screenshots/team.png)  
  *Team & Einstellungen:* Der Admin sieht den Einladungscode zum Weitergeben, alle sehen die Mitglieder mit Rolle und die Kategorien des Teams; darunter folgt «Dein Profil» ([Kap. 4.1.7](#417-profil-mit-rolle-und-profilbild)).

  ![Dashboard](docs/screenshots/dashboard.png)  
  *Wochenplan:* Begrüssung nach Tageszeit mit den Zahlen der aktuellen Woche. Im Wochenraster ist der heutige Tag hervorgehoben; jeder Post zeigt Plattform (farbiger Streifen: Instagram rosa, TikTok grün), Titel, Kategorie (bei mehreren die erste und «+N»), zuständige Person und Status. Mit «‹ Vorherige Woche» und «Nächste Woche ›» wechselt man die Woche, «Zur aktuellen Woche» führt zurück. Rechts die Ideen-Ablage.

  ![Ideen-Board](docs/screenshots/board.png)  
  *Alle Posts:* Ideen sind gelbe Zettel mit dem Knopf «Einplanen» (führt ins Panel im Dashboard). Eingeplante Posts lassen sich per Drag & Drop in eine andere Spalte ziehen oder mit «Weiter zu …» eine Stufe weiterschalten; der Toast unten bietet «Rückgängig» an ([Screenshot mit Toast](docs/screenshots/board-toast.png)). Veröffentlichte Posts haben keinen Hintergrund, nur einen Rahmen. Der Titel einer Idee öffnet die Bearbeiten-Seite.

  ![Idee notieren im Fenster](docs/screenshots/idee-fenster.png)  
  *Idee notieren:* ein Fenster über der aktuellen Seite mit Titel, bis zu drei Kategorien (farbige Chips oder «+ Neue Kategorie») und optionaler Notiz, damit eine Idee in wenigen Sekunden festgehalten ist. Wer sie notiert hat und wann, setzt die App. Esc oder × schliesst das Fenster.

  ![Erste Schritte](docs/screenshots/erste-schritte.png)  
  *Neues Team:* «Erste Schritte» zeigt, was als Nächstes zu tun ist; leere Bereiche haben einen Hinweis mit Knopf statt nur Leere.

  ![Einplanen im Dashboard](docs/screenshots/einplanen.png)  
  *Einplanen im Dashboard:* Das Panel ersetzt die Ideen-Ablage. Oben die Idee, darunter Titel, Datum, Uhrzeit, zuständige Person (mit der angemeldeten Person vorausgefüllt), Plattform und Status (In Arbeit oder Geplant). Sobald ein Datum gewählt ist, zeigt «Post landet hier» den Tag im Raster. Fehlt eine Angabe, erscheint die Meldung direkt beim Feld (z. B. «Wähle ein Datum.»).

  ![Toast nach dem Einplanen](docs/screenshots/toast.png)  
  *Nach dem Einplanen:* Das Dashboard springt in die Woche des Posts, unten bestätigt der Toast Tag und Uhrzeit. «Rückgängig» macht aus dem Post wieder eine Idee, × schliesst den Toast.

  ![Bearbeiten](docs/screenshots/bearbeiten.png)  
  *Bearbeiten:* alle Angaben eines eingeplanten Posts, inklusive Kategorie und Notiz. «Weiter zu …» speichert alles und schaltet den Status weiter, «Löschen» fragt vorher nach.

- **Designentscheidungen:**
  - **Eine Idee ist ein Post ohne Datum.** Einplanen ändert nur Felder; dadurch gibt es keinen Bruch zwischen «Idee» und «Post», und das Board zeigt den ganzen Weg von der Idee bis zur Veröffentlichung.
  - **Fester Ablauf mit vier Status** (Idee → In Arbeit → Geplant → Veröffentlicht) und ein Knopf «Weiter zu …», damit der nächste Schritt immer mit einem Klick erreichbar ist. Auf der Bearbeiten-Seite sind trotzdem alle vier Status wählbar, um Fehler zu korrigieren.
  - **Farben aus dem Mockup** (Pixelwerte aus dem PDF gemessen): Gelb für Ideen, Rosa für Instagram, Grün für TikTok, farbige Statuspunkte (In Arbeit orange, Geplant grün, Veröffentlicht dunkel).
  - **Texte in Schweizer Hochdeutsch und Du-Form**, Fehlermeldungen als Handlungsaufforderung («Wähle eine Uhrzeit.»). «Invite-Code» aus dem Mockup heisst in der App «Einladungscode».
  - **Teams mit Einladungscode und zwei Rollen** (aus dem Feedback zu den Crazy 8s): Wer ein Team erstellt, ist Admin und sieht den Code; Mitglieder treten mit dem Code bei. Alle Mitglieder dürfen alle Posts des Teams bearbeiten, weil kleine Teams eng zusammenarbeiten. Eine Person ist in genau einem Team (passt zu den Personas und hält die Bedienung einfach).
  - **Begrüssung nach Tageszeit** und Zahlen immer zur aktuellen Woche, auch wenn eine andere Woche angezeigt wird.
  - **Einplanen im Dashboard** (wie Mockup S. 4): Woche und Formular sind gleichzeitig sichtbar, ein Platzhalter zeigt den Zieltag. Im Panel sind nur «In Arbeit» und «Geplant» wählbar, denn wer eine Idee einplant, will sie weder als Idee lassen noch sofort als veröffentlicht markieren.
  - **Toast für alle Bestätigungen** (wie Mockup S. 5), einheitlich auf allen Seiten. Er bleibt stehen, bis man ihn schliesst oder weiterklickt, damit genug Zeit für «Rückgängig» bleibt (auch mit Screenreader). «Rückgängig» gibt es dort, wo sich eine Aktion sicher zurücknehmen lässt: Einplanen und «Weiter zu …».
  - **Schriften und Farben aus Figma:** Days One für Überschriften, Basic für Text, Dunkelblau `#1b2332`, Gelb `#fff0b1`, Radius 10 px; aus der Figma-Datei gelesen, weil der PDF-Export die Schriftnamen nicht enthält.
  - **Bewegung mit Zweck:** Der Toast gleitet herein, das Panel öffnet weich, Karten fliegen beim Weiterschalten in die neue Spalte, Seiten wechseln mit einem kurzen Übergang, Karten heben sich beim Darüberfahren leicht an. So sieht man, *was* sich verändert hat. Wer im System «Bewegung reduzieren» eingestellt hat, bekommt keine Animationen.
  - **Weniger Seitenwechsel:** Notieren im Fenster und der Rücksprung an den Ausgangsort halten den Kontext (welche Woche, welches Board).
  - **Abweichungen vom Mockup:** Die Oberfläche ist vom Mockup ([Kap. 3.3](#33-decide)) abgeleitet: Seitenleiste, Dashboard mit Begrüssung, Wochenraster und Ideen-Ablage, gelbe Ideen-Karten, Posts mit Plattform-Streifen und Statuspunkt sowie das Ideen-Board nach Status sind übernommen. Bewusste Abweichungen:

    | Im Mockup | Im Prototyp | Grund |
    |---|---|---|
    | Login mit «Passwort vergessen?» (S. 1) | Login ohne «Passwort vergessen?»; zusätzlich eine Seite «Konto erstellen» | Passwort zurücksetzen bräuchte E-Mail-Versand; Registrieren fehlte im Mockup |
    | Team beitreten: Text «Trete das Team deiner Firma bei» (S. 2) | «Tritt dem Team deines Vereins oder deiner Firma bei, oder erstelle ein neues.» | Sprachlich korrigiert, Vereine ergänzt |
    | Einplanen im Panel mit Datum als Text («Fr, 27. Nov») | Datum- und Uhrzeit-Auswahl des Browsers | Verhindert ungültige Eingaben; auf dem Handy mit Kalender |
    | «Rückgängig» nur nach dem Einplanen (S. 5) | Toast auf allen Seiten, «Rückgängig» auch nach «Weiter zu …» | Einheitliches Feedback für alle Aktionen |
    | «Für dich diese/nächste Woche» (S. 3–5) | Fehlt | Nicht Teil des Hauptworkflows |
    | Status im Formular: In Arbeit, Geplant | Im Panel wie im Mockup nur In Arbeit und Geplant; auf der Bearbeiten-Seite alle vier Status wählbar | Auf der Bearbeiten-Seite auch zur Idee zurücksetzen und Fehler korrigieren |
    | Kein Weg zu «Veröffentlicht» | Knopf «Weiter zu …» im Board und auf der Bearbeiten-Seite; Karten im Board per Drag & Drop zwischen den Spalten verschieben | Der Workflow soll bis «erledigt» gehen; der nächste Schritt ist ein Klick |
    | Wochenwechsel «noch nicht verlinkt» | «‹ Vorherige Woche», «Nächste Woche ›», «Zur aktuellen Woche» | Ohne Wochenwechsel sieht man nur die laufende Woche |
    | «+ Idee notieren» ohne Formular | Fenster «Idee notieren» über der aktuellen Seite mit Titel, bis zu drei Kategorien und Notiz (ohne JavaScript als Seite `/ideen/neu`) | Der erste Schritt des Workflows braucht ein Formular; im Fenster bleibt man auf der Seite |
    | Kein Löschen | «Löschen» mit Rückfrage auf der Bearbeiten-Seite | Fehlerhafte Einträge entfernen |
    | Team-Auswahl mit Pfeil | Nur Team-Name; eigene Seite «Team & Einstellungen» mit Mitgliedern und Code | Eine Person ist in genau einem Team |
    | Gewählter Plattform-Chip mit farbigem Rand | Gewählte Chips dunkel hinterlegt | Einheitlich für Plattform und Status |

#### 3.4.2. Umsetzung (Technik)
Fasst die technische Realisierung zusammen.
- **Technologie-Stack:** SvelteKit 3 (verbindliche Vorgabe) mit Svelte 5 (Runes-Modus), JavaScript mit JSDoc-Typen (`strict`), MongoDB Atlas über den offiziellen Treiber `mongodb`, Deployment mit `@sveltejs/adapter-netlify`. Eigenes CSS (globale CSS-Variablen in [src/app.css](src/app.css) und scoped Styles in den Komponenten), keine UI-Bibliothek.
- **Tooling:** Visual Studio Code (Code lesen und prüfen; ab 02.12.2026 mit der Erweiterung Claude Code) und Svelte for VS Code (Syntax und Fehler in `.svelte`-Dateien), Figma (Mockup), draw.io (Flowcharts), npm, Git/GitHub, Netlify (automatisches Deployment bei jedem Push auf `main`), MongoDB Atlas. Prüfung mit `npm run check` (`svelte-kit sync` + `svelte-check`), `npm test` (Vitest, 95 Unit-Tests) und `npm run build`. Zum Einsatz von KI siehe [Kapitel 6](#6-ki-deklaration).
- **Vorgehen bei der Implementierung:** Die Umsetzung war in Arbeitspakete aufgeteilt. Bis zur Zwischenabgabe waren es sieben: AP1 Deployment & DB · AP2 Layout & Design · AP3 Idee notieren + Ideen-Board · AP4 Einplanen/Bearbeiten · AP5 Wochenansicht · AP6 Status weiterschalten · AP7 Abschluss. Für die Finalabgabe kamen dazu ([Roadmap](docs/plans/roadmap-finalabgabe.md)): AP8 Doku & Organisation · AP9 Einplanen im Dashboard und Toast · AP10 Drag & Drop · AP11 Login und Teams · AP12 Evaluation vorbereiten · AP13 Verbesserungen aus der Evaluation · AP14 Abschluss · AP15 Tests und User Stories · AP16 Kategorien · AP17 Bedienung und Optik. Jedes Paket begann mit einem kurzen Plan (Ziel, Schritte, sichtbare Texte, Browser-Test), den ich freigegeben habe; die Pläne liegen in [docs/plans/](docs/plans/). Umgesetzt hat der KI-Agent Claude Code, nach jedem Schritt mit Typ-Prüfung, Unit-Tests (ab AP15) und Build, danach Commit und Push. Am Ende jedes Pakets habe ich höchstens drei konkrete Tests im Browser gemacht (bis AP9 auf Netlify, danach lokal, weil Netlify vom 08.12. an nicht mehr baute); erst nach bestandenem Test ging es weiter. Details zur Aufgabenteilung mit der KI in [Kapitel 6](#6-ki-deklaration).
- **Struktur & Komponenten:**

  | Route | Datei | Inhalt |
  |---|---|---|
  | `/login`, `/registrieren` | [src/routes/login/](src/routes/login/), [src/routes/registrieren/](src/routes/registrieren/) | Anmelden, Konto erstellen (ohne Anmeldung erreichbar) |
  | `/team/beitreten` | [src/routes/team/beitreten/](src/routes/team/beitreten/) | Team wählen; Form Actions `beitreten` und `erstellen` |
  | `/team` | [src/routes/team/](src/routes/team/) | «Team & Einstellungen»: Mitglieder mit Rolle, Einladungscode für den Admin, Kategorien, Profil; Form Actions `kategorieHinzufuegen`, `kategorieEntfernen`, `profil`, `bild`, `bildEntfernen` |
  | `/profilbild/[id]` | [src/routes/profilbild/[id]/](src/routes/profilbild/%5Bid%5D/) | Profilbild einer Person, nur für Mitglieder desselben Teams |
  | `/abmelden` | [src/routes/abmelden/](src/routes/abmelden/) | Form Action zum Abmelden |
  | `/` | [src/routes/+page.server.js](src/routes/+page.server.js), [+page.svelte](src/routes/+page.svelte) | Dashboard; Woche über `?woche=JJJJ-MM-TT`, Panel über `?einplanen=<id>`; Form Actions `einplanen` und `rueckgaengig` |
  | `/board` | [src/routes/board/](src/routes/board/) | «Alle Posts»; Form Actions `weiter` und `status` (Drag & Drop) |
  | `/ideen/neu` | [src/routes/ideen/neu/](src/routes/ideen/neu/) | Idee notieren; Form Action `default` |
  | `/posts/[id]` | [src/routes/posts/[id]/](src/routes/posts/%5Bid%5D/) | Bearbeiten; Form Actions `speichern`, `weiter`, `loeschen` |

  Komponenten in [src/lib/components/](src/lib/components/): `Sidebar`, `Avatar`, `Meldung` (Erfolgs- und Fehlermeldung), `BoardSpalte`, `IdeaCard`, `PostCard`, `ChipAuswahl` (Auswahl als Chips für Plattform und Status), `WochenTag` (mit Platzhalter «Post landet hier»), `WochenPost`, `EinplanenPanel`, `Toast`, `AnmeldeRahmen` (Layout von Anmelden und Registrieren), `IdeeFenster` und `IdeeFelder` (Idee notieren im Fenster bzw. auf der Seite), `ErsteSchritte`, `KategorieAuswahl`, `KategorieEtikett`.

  Anmeldung: [src/hooks.server.js](src/hooks.server.js) läuft vor jeder Anfrage, liest das Sitzungs-Cookie und leitet weiter (ohne Anmeldung zu `/login`, ohne Team zu `/team/beitreten`). [+layout.server.js](src/routes/%2Blayout.server.js) gibt allen Seiten Konto, Team und Mitglieder mit; das Layout zeigt die Seitenleiste nur im Team.

  Hilfsdateien: [src/lib/config.js](src/lib/config.js) (Avatar-Farben, Initialen, Plattformen, Kategorien, Status-Reihenfolge, `naechsterStatus`, `STATUS_EINGEPLANT` für Drag & Drop und «Rückgängig», `STATUS_EINPLANEN` für das Panel), [src/lib/toast.js](src/lib/toast.js) (Text des Toasts aus `?meldung=…&id=…`), [src/lib/datum.js](src/lib/datum.js) (Datumstexte, Wochen, Kalenderwoche, Begrüssung; alles in Schweizer Zeit), [src/lib/adresse.js](src/lib/adresse.js) (Rücksprung-Adressen, nur innerhalb der App), [src/lib/bewegung.js](src/lib/bewegung.js) (Animationen, «Bewegung reduzieren»), [src/lib/ideeFenster.svelte.js](src/lib/ideeFenster.svelte.js) (ob das Fenster offen ist).

  Es gibt keine Stores: Jede Seite bekommt ihre Daten aus der `load`-Funktion, Änderungen laufen über Form Actions mit `use:enhance`. Die Formulare funktionieren deshalb auch ohne JavaScript.
- **Daten & Schnittstellen:**
  - Datenbank `content_planner` in MongoDB Atlas mit vier Collections:

    | Collection | Felder | Zweck |
    |---|---|---|
    | `posts` | `titel`, `kategorien` (1–3 Namen, bis AP13 `kategorie`), `notiz`, `status` (`idee` \| `in_arbeit` \| `geplant` \| `veroeffentlicht`), `datum` («JJJJ-MM-TT»), `uhrzeit` («HH:MM»), `zustaendig`, `plattform` (`instagram` \| `tiktok`), `erstelltVon`, `erstelltAm`, `teamId` | Ideen und Posts eines Teams; bei `idee` sind Datum, Uhrzeit, Zuständig und Plattform optional |
    | `benutzer` | `name`, `email` (eindeutig), `passwortHash`, `farbe`, `rolle`, `bild` (Binärdaten), `bildTyp`, `bildStand`, `teamId`, `erstelltAm` | Konten; `zustaendig` und `erstelltVon` verweisen hierher |
    | `teams` | `name`, `code` (eindeutig), `adminId`, `kategorien` (eigene, mit Farbe), `erstelltAm` | Teams mit Einladungscode und selbst hinzugefügten Kategorien |
    | `sitzungen` | `token`, `benutzerId`, `ablauf` | Anmeldungen; abgelaufene löscht MongoDB selbst (TTL-Index) |
  - Alle Datenbankzugriffe liegen in [src/lib/server/](src/lib/server/): [db.js](src/lib/server/db.js) (Verbindung, wird wiederverwendet), [posts.js](src/lib/server/posts.js) (`allePosts`, `postLaden`, `ideeErstellen`, `postSpeichern`, `statusSetzen`, `postLoeschen`; alle mit der Team-ID), [konten.js](src/lib/server/konten.js) (Konten, Teams, Sitzungen), [passwort.js](src/lib/server/passwort.js) (Passwort-Hash), [pruefung.js](src/lib/server/pruefung.js) (Prüfung der Formulare).
  - Startdaten: `npm run testdaten` ([scripts/testdaten.js](scripts/testdaten.js)) legt das Demo-Team mit vier Konten (mit Rolle, ohne Profilbild) und Beispielposts der aktuellen Woche neu an, dazu einen vergessenen Post vom Samstag davor, und entfernt Testkonten; das Passwort der Demo-Konten kommt aus `.env` (`TESTDATEN_PASSWORT`). Vor jeder Testperson der Evaluation ausgeführt, damit alle mit denselben Daten starten.
  - Eingaben werden nur auf dem Server geprüft. Bei Fehlern kommt das Formular mit den eingegebenen Werten und einer Meldung pro Feld zurück; bei Erfolg folgt eine Weiterleitung mit `?meldung=…&id=…`; daraus baut [toast.js](src/lib/toast.js) den Toast, der im Layout angezeigt wird.
  - Die Verbindungsadresse kommt aus der Umgebungsvariable `DB_URI` (lokal `.env`, auf Netlify in den Umgebungsvariablen; Vorlage `.env.example`). In SvelteKit 3 ist sie in [src/env.js](src/env.js) deklariert.
- **Deployment:** Link siehe «Aktuelle App» in der [Projektübersicht](#projektübersicht--zugänge). Netlify baut bei jedem Push auf `main` automatisch ([netlify.toml](netlify.toml): `npm run build`, Ordner `build`, Node 24).
- **Besondere Entscheidungen:**
  - **Sicherheit beim Login:** Passwörter nur als Hash (`scrypt` mit zufälligem Salt, in Node eingebaut, keine zusätzliche Bibliothek); Sitzungs-Cookie mit zufälligem Schlüssel, `httpOnly` und `sameSite=lax`; dieselbe Meldung bei falscher E-Mail und falschem Passwort; Abmelden nur per Formular. Jede Datenbankabfrage für Posts enthält die Team-ID, so sind fremde Posts auch mit ihrer ID in der Adresse weder lesbar noch änderbar.
  - **Zugangsdaten nicht im Repository:** Das Passwort der Demo-Konten steht nur in `.env`, weil das Repository öffentlich ist.
  - **Datum und Uhrzeit als Text** («2026-12-03», «18:00») statt als Date-Objekt: einfach zu prüfen, zu sortieren und ohne Zeitzonenfehler.
  - **Schweizer Zeit:** Der Server auf Netlify läuft in UTC; «heute», die aktuelle Woche und die Begrüssung werden deshalb ausdrücklich in `Europe/Zurich` berechnet.
  - **Woche in der Adresse** (`/?woche=…`): Die Wochenwahl funktioniert ohne JavaScript und eine Woche lässt sich als Link teilen.
  - **Weiterschalten prüft nochmals alle Pflichtfelder**, damit kein unvollständiger Post auf «Geplant» oder «Veröffentlicht» landet.
  - **Panel und Toast stehen in der Adresse** (`?einplanen=…`, `?meldung=…&id=…`): Sie funktionieren ohne JavaScript, und nach einem Fehler bleibt das Panel offen.
  - **«Rückgängig» prüft den aktuellen Stand:** Der Server setzt nur zurück, wenn der Post noch so dasteht wie nach der Aktion. Ein zweiter Klick oder eine veraltete Seite führt zu «Das konnte nicht rückgängig gemacht werden …» statt zu einem doppelten Zurücksetzen.
  - **Vereinfachungen:** Ideen erscheinen nur in der Ablage, nicht im Wochenraster. «Rückgängig» nach dem Einplanen setzt Datum, Uhrzeit, Person und Plattform zurück, aber nicht einen im Panel geänderten Titel; nach «Weiter zu …» auf der Bearbeiten-Seite nur den Status. Ein vollständiges Rückgängig bräuchte einen gespeicherten Vorher-Stand im Datenmodell. Löschen ist endgültig (Rückfrage im Browser).

### 3.5 Validate

> **Hinweis:** Die Evaluation muss nachvollziehbar dokumentiert sein. Belegt die beschriebenen Beobachtungen und Resultate durch geeignete Nachweise und verlinkt diese im Feld «Nachweise». Die Materialien können im Repository abgelegt oder im Anhang aufgeführt werden. Personenbezogene Angaben sind zu anonymisieren.

- **Getestete Version:** Runde 1: Git-Tag [`evaluation-v1`](https://github.com/aakset/content-planner/tree/evaluation-v1); Runde 2 (nach den Verbesserungen): [`evaluation-v2`](https://github.com/aakset/content-planner/tree/evaluation-v2). Beide auf Branch `dev`, lokal mit `npm run dev` auf dem Laptop des Testleiters (Netlify baute ab dem 08.12.2026 nicht mehr). Jede Testperson startet ohne Konto; vor jeder Person löscht `npm run testdaten` die Testkonten der letzten Runde. Runde 2 ist separat deployt; Link siehe «Getestete Version» in der [Projektübersicht](#projektübersicht--zugänge).
- **Ziele der Prüfung:** Die Evaluation prüft die Annahmen aus [Kap. 2](#2-lösungsidee) und die zentralen User Stories ([docs/evaluation/README.md](docs/evaluation/README.md)):
  - F1: Schaffen neue Nutzende ohne Hilfe den Einstieg (Konto erstellen, Team gründen)?
  - F2: Ist verständlich, wie neue Leute über den Einladungscode ins Team kommen?
  - F3: Lässt sich eine Idee in wenigen Sekunden festhalten?
  - F4: Finden die Testpersonen ohne Hilfe den Weg von der Idee zum eingeplanten und zugeteilten Post?
  - F5: Wird der Stand bis «Veröffentlicht» nachgeführt, und über welchen Weg (Knopf «Weiter zu …», Ziehen im Board, Bearbeiten-Seite)?
  - F6: Wie gebrauchstauglich wirkt die App insgesamt (SUS)?
- **Vorgehen:** Moderierter Test vor Ort am Laptop, etwa 10 Minuten pro Person, mit lautem Denken. Die Aufgaben liegen schriftlich vor. Der Testleiter greift möglichst nicht ein und gibt erst nach etwa 2 Minuten ohne Fortschritt einen Hinweis; diskutiert wird am Schluss. Erhoben werden pro Aufgabe Erfolg (selbständig, mit Hinweis, nicht gelöst), Zeit, Fehler und Umwege sowie der gewählte Weg. Die fünf Aufgaben bilden zusammen den ganzen Ablauf der App, vom eigenen Konto bis zum veröffentlichten Post; bei Aufgabe 2 spielt der Testleiter das neue Mitglied Mia und tritt in einem privaten Browserfenster mit dem Code bei. Am Schluss folgen der Fragebogen System Usability Scale (SUS) und vier Abschlussfragen. Festgehalten wird pro Person in einem Protokoll mit Feedback Grid; ausgewertet wird mit einer Issue Map mit Schweregrad 0–4 nach Nielsen. Unterlagen: [Testplan](docs/evaluation/README.md), [Testfälle mit Eingaben und erwarteten Ergebnissen](docs/evaluation/testfaelle.md), [Protokoll-Vorlage](docs/evaluation/protokoll-vorlage.md), [SUS](docs/evaluation/sus.md), [Auswertung](docs/evaluation/auswertung.md).
- **Stichprobe:** Geplant sind 5 Testpersonen, davon mindestens 2 Mitstudierende im Unterricht, die den Prototyp noch nicht kennen, und wenn möglich Personen, die Social Media für einen Verein oder ein kleines Team betreuen. Pro Person werden nur ein Code (TP1–TP5), das ungefähre Alter, die Rolle und die Erfahrung mit Social-Media-Planung erfasst. **Durchgeführt** wurden 2 Tests am 16.12.2026 in der Übung (Woche 14): TP1 (ca. 23, Studium, keine Erfahrung mit Social-Media-Planung) und TP2 (ca. 21, Studium, wenig Erfahrung); beide kannten den Prototyp vorher nicht. In einer **zweiten Runde** am 24.12.2026 testete TP3 (29, freischaffende Social-Media-Managerin, viel Erfahrung) den verbesserten Stand, ohne Zeitmessung und ohne SUS (Bogen vergessen). Personen aus einem Verein wurden nicht gefunden. Zusätzlich hat die KI die Aufgaben am 25.12.2026 in einer Rolle durchgeklickt (TP4, **simuliert, keine Testperson**); dieser Durchgang liefert nur Befunde, die im Code nachgeprüft wurden, und zählt in keiner Kennzahl.
- **Aufgaben/Szenarien:** ([Aufgabenblatt](docs/evaluation/aufgaben.md), als [PDF](docs/evaluation/aufgaben.pdf))

  _Ausgangslage:_ Sie sind Alex Muster und machen im Volleyballclub «VBC Seeblick» seit Kurzem die Beiträge für Instagram und TikTok. Bisher landen Ideen für Beiträge im Gruppenchat und gehen dort unter. Der Vorstand hat Ihnen deshalb diese App empfohlen. Die App ist im Browser bereits geöffnet; einen Zugang haben Sie noch nicht. Sie wollen die App für den Verein einrichten und die ersten Beiträge zusammen mit Mia organisieren, die Ihnen hilft. (Angaben fürs Testkonto stehen auf dem Aufgabenblatt.)
  1. Sie möchten in der App einen eigenen Zugang haben. Der VBC Seeblick soll darin als Team geführt werden, damit später alle Helferinnen und Helfer mitarbeiten können.
  2. Mia möchte ab sofort mithelfen. Sie möchten dafür sorgen, dass Mia ins Team des VBC Seeblick kommt. Sagen Sie der Testleitung, was Mia dafür braucht; die Testleitung spielt Mia.
  3. Im Training ist die Idee entstanden, die neuen Trikots des Vereins vorzustellen. Sie möchten diese Idee festhalten, bevor sie vergessen geht.
  4. Der Beitrag zu den neuen Trikots soll am Freitag nächster Woche um 19:00 Uhr auf Instagram erscheinen. Mia übernimmt ihn. Sie möchten das so festlegen, dass alle im Team Bescheid wissen.
  5. Am Freitag meldet sich Mia: Der Beitrag zu den Trikots ist online. Sie möchten das in der App festhalten.

  Die Aufgaben vermeiden Begriffe aus der App («Konto erstellen», «Einladungscode», «einplanen», «Board», «Weiter zu …»), damit sie den Lösungsweg nicht verraten.
- **Kennzahlen & Beobachtungen:**

  | Aufgabe | Erfolg (selbständig) TP1–TP3 | Zeit TP1 / TP2 (s) | Fehler / Umwege |
  |---|---|---|---|
  | A1 Konto und Team | 3/3 | 25 / 15 | 1 (TP1) |
  | A2 Mia einladen | 3/3 | 15 / 10 | 0 |
  | A3 Idee festhalten | 3/3 | 30 / 40 | 0 |
  | A4 Einplanen und zuteilen | 3/3 | 20 / 25 | 1 (TP3) |
  | A5 Bis «Veröffentlicht» | 3/3 | 10 / 15 | 0 |

  SUS: TP1 85, TP2 87,5, **Mittelwert 86,25** (Durchschnitt vieler Studien etwa 68, ab 80 gut). Beobachtungen: TP1 wollte sich zuerst anmelden, obwohl noch kein Konto da war (I-7). Beide fanden die Namen der Navigation unklar (I-1, I-2), und «Team» wirkte immer markiert (I-3). Beim Ziehen im Board hing der Link statt der Karte am Mauszeiger (I-4). Beide wünschten sich bis zu 3 Kategorien pro Post (I-5) und ein Profil mit Name, Rolle und Bild (I-6). Bei A5 wählte TP1 das Ziehen im Board; bei TP2 ist der Weg nicht notiert. **Runde 2:** TP3 fand «Konto erstellen» direkt, wählte 3 Kategorien und zog die Karte in «Alle Posts» auf Anhieb; die Probleme aus Runde 1 traten nicht mehr auf. TP3 wollte die Idee aus der Ablage direkt auf den Freitag ziehen (S-1), vermisste die Uhrzeit auf den Karten (S-4) und eine Rückmeldung bei «Code kopieren» (S-5) und wünschte sich einen Beitrag für Instagram und TikTok zugleich (S-10).
- **Nachweise:** anonymisierte Protokolle [TP1](docs/evaluation/protokolle/TP1.md), [TP2](docs/evaluation/protokolle/TP2.md) und [TP3](docs/evaluation/protokolle/TP3.md), der getrennt gekennzeichnete [KI-Durchgang TP4](docs/evaluation/protokolle/TP4-ki.md), Rohdaten in [eingabe.md](docs/evaluation/protokolle/eingabe.md), ausgefüllte SUS-Bögen [TP1](docs/evaluation/protokolle/TP1-sus.pdf) und [TP2](docs/evaluation/protokolle/TP2-sus.pdf), Kennzahlen, Issue Map und bewertete Issues in der [Auswertung](docs/evaluation/auswertung.md), ausdruckbare Übersicht im [Auswertungsformular](docs/evaluation/auswertungsformular.pdf).
- **Zusammenfassung der Resultate:** Beide Testpersonen lösten alle fünf Aufgaben selbständig (10 von 10), zusammen in rund 100 Sekunden pro Person, mit einem einzigen Umweg; der Ablauf von der Idee bis zum veröffentlichten Post ist also verständlich. Die Probleme lagen bei Benennung und Darstellung: Die Navigation war nach Fachbegriffen statt nach ihrem Inhalt benannt, der Teamname sah aus wie ein aktiver Menüpunkt, und das Ziehen sah falsch aus. Der SUS-Mittelwert von 86,25 spricht für eine gute Gebrauchstauglichkeit, ist bei zwei Mitstudierenden aber nur ein Hinweis. In Runde 2 löste auch die Fachperson TP3 alle Aufgaben selbständig; die Verbesserungen aus Runde 1 wirken. Ihre Wünsche zeigen die Grenze des Prototyps für Profis: direktes Einplanen per Ziehen, Uhrzeiten auf den Karten, mehrere Plattformen pro Beitrag. «Für einen Verein ja», lautete ihr Fazit.
- **Abgeleitete Verbesserungen:** priorisiert nach Schweregrad (Nielsen 0–4) und umgesetzt in AP13 (#6); Einzelheiten und Commits in der [Auswertung](docs/evaluation/auswertung.md#zusammenfassung-und-folgerungen).
  1. I-1, I-2 (Schweregrad 3 und 2): Navigation nach Inhalt benannt: «Wochenplan», «Alle Posts», «Team & Einstellungen». Umgesetzt.
  2. I-4 (3): beim Ziehen hängt die ganze Karte am Mauszeiger. Umgesetzt.
  3. I-3 (2): Teamname sieht nicht mehr aus wie ein Menüpunkt, der aktive Punkt ist deutlicher. Umgesetzt.
  4. I-5 (Idee): bis zu 3 Kategorien pro Post, siehe [Kap. 4.1.6](#416-bis-zu-drei-kategorien-pro-post). Umgesetzt.
  5. I-6 (Idee): Profil mit Name, Farbe, Rolle und Profilbild, siehe [Kap. 4.1.7](#417-profil-mit-rolle-und-profilbild). Umgesetzt.
  6. I-7 (2): «Konto erstellen» ist auf der Anmeldeseite ein eigener Knopf, und die Fehlermeldung bei falschen Angaben nennt den Weg dorthin. Umgesetzt.

  Aus Runde 2 ([Auswertung, Runde 2](docs/evaluation/auswertung.md#runde-2-tp3-und-ki-durchgang)), ausgewählt von Aakash:

  7. S-5 (2, TP3): «Code kopieren» meldet «Kopieren ging nicht, schreib den Code ab.», wenn der Browser die Zwischenablage sperrt. Umgesetzt.
  8. S-3 (2, KI-Durchgang): Ein Klick auf «Titel» im Fenster «Idee notieren» aktiviert das Feld (doppelte ID behoben, auch für Screenreader). Umgesetzt.
  9. S-7 (2, KI-Durchgang): Bei falschem Einladungscode verweist die Meldung auf «Neues Team erstellen». Umgesetzt.
  10. S-2 (3, KI-Durchgang): Wer auf «Post bearbeiten» etwas ändert und die Seite ohne Speichern verlässt, wird gefragt, ob die Änderungen verloren gehen sollen. Umgesetzt.
  11. S-4 (2, TP3): Uhrzeit auf den Karten im Wochenplan und in «Alle Posts». Umgesetzt.
  12. S-6 und teilweise S-1 (TP3): Beim Einplanen zeigt das Panel die Notiz der Idee, und jeder Tag im Wochenplan trägt «Hier einplanen» (Datum per Klick statt per Ziehen). Umgesetzt.
  13. S-8 (2, KI-Durchgang): Bei 1024–1152 px Breite beginnt die Ideen-Ablage im Bild, und «Alle Posts» zeigt alle vier Spalten ohne seitliches Scrollen. Umgesetzt.
  14. Nicht umgesetzt: S-10 (in der Abgrenzung) und S-9 (Vorbelegung wie im Mockup, siehe Auswertung).

## 4. Erweiterungen [Optional]
Dokumentiert hier Erweiterungen über den Mindestumfang hinaus. Ordnet jede Erweiterung einem der beiden Unterkapitel zu und beschreibt sie einzeln.

> **Hinweis zur Bewertung:** Nur dokumentierte Erweiterungen werden bewertet. Für nicht dokumentierte Erweiterungen oder Erweiterungen, deren Beschreibung bzw. Nachweise die folgenden Vorgaben nicht erfüllen, werden keine Punkte vergeben.

> **Verbindliche Struktur:** Jede Erweiterung muss vollständig und exakt nach dem Schema des jeweiligen Unterkapitels beschrieben werden. Alle Felder sind mit unveränderten Bezeichnungen und in der vorgegebenen Reihenfolge auszufüllen. Wiederholt das Schema für jede weitere Erweiterung und nummeriert die Einträge fortlaufend (4.1.2, 4.1.3 bzw. 4.2.2, 4.2.3). Zusätzliche Erläuterungen innerhalb der Felder sind möglich.

> **Erforderliche Nachweise:** Fügt zu jeder Erweiterung nach Möglichkeit mindestens einen aussagekräftigen Screenshot mit kurzer Erläuterung ein. Falls ein Screenshot nicht sinnvoll möglich ist, begründet dies kurz im Feld «Nachweise» und gebt einen anderen geeigneten Nachweis an. Bei Erweiterungen mit Code sind zusätzlich die relevanten Codestellen zu referenzieren, beispielsweise durch Links auf Dateien und die betreffenden Funktionen oder Zeilenbereiche.

### 4.1 Software-Erweiterungen
Hierzu gehören zusätzliche Funktionen und technische Verbesserungen am Prototyp.

#### 4.1.1 Einplanen im Dashboard und Toast mit «Rückgängig»
- **Beschreibung & Nutzen:** Eine Idee wird direkt im Dashboard eingeplant: Das Panel «Post einplanen» ersetzt die Ideen-Ablage, die Woche bleibt daneben sichtbar, und ein gestrichelter Platzhalter «Post landet hier» zeigt schon beim Ausfüllen den Zieltag. Nach dem Speichern springt das Dashboard in die Woche des Posts, und ein Toast bestätigt «Post eingeplant für Fr, 4. Dez, 17:00». Alle Aktionen der App bestätigen sich über denselben Toast; nach dem Einplanen und nach «Weiter zu …» lässt sich die Aktion mit «Rückgängig» zurücknehmen. Nutzen: Man plant mit Blick auf die Woche (freie Tage, Doppelbelegungen) statt blind auf einer eigenen Seite, sieht sofort, dass es geklappt hat, und kann einen Fehlklick ohne Umweg korrigieren. Damit sind die Mockup-Seiten 4 und 5 und der Workflow 2 vollständig umgesetzt.
- **Abgrenzung zum Mindestumfang:** Der Mindestumfang verlangt eine Seite zum Erfassen oder Bearbeiten und sichtbares Feedback; beides war mit der Bearbeiten-Seite und einer Erfolgsmeldung erfüllt. Darüber hinaus gehen: das Einplanen ohne Seitenwechsel neben der Woche, die Live-Vorschau des Zieltags, ein einheitlicher Toast für alle Aktionen und «Rückgängig» mit serverseitiger Prüfung des aktuellen Stands.
- **Umsetzung:**
  - Panel: Komponente [EinplanenPanel.svelte](https://github.com/aakset/content-planner/blob/main/src/lib/components/EinplanenPanel.svelte); im Dashboard über `/?einplanen=<id>` geöffnet ([+page.server.js, Z. 79](https://github.com/aakset/content-planner/blob/main/src/routes/%2Bpage.server.js#L79)), alle «Einplanen»-Knöpfe führen dorthin ([IdeaCard.svelte, Z. 16](https://github.com/aakset/content-planner/blob/main/src/lib/components/IdeaCard.svelte#L16)).
  - Form Action `einplanen` mit Prüfung (nur «In Arbeit»/«Geplant», Kategorie und Notiz bleiben): [+page.server.js, Z. 94–133](https://github.com/aakset/content-planner/blob/main/src/routes/%2Bpage.server.js#L94-L133).
  - Seit der Evaluation (Runde 2, S-1 und S-6): Solange das Panel offen ist, trägt jeder Tag im Raster einen Knopf «Hier einplanen», der das Datum setzt und zur Uhrzeit springt ([WochenTag.svelte](https://github.com/aakset/content-planner/blob/main/src/lib/components/WochenTag.svelte), `tagWaehlen` in [+page.svelte](https://github.com/aakset/content-planner/blob/main/src/routes/%2Bpage.svelte)); ohne JavaScript wird das Datum wie bisher eingetippt. Das Panel zeigt zudem die Notiz der Idee.
  - Platzhalter: Das Panel meldet das gewählte Datum an das Dashboard ([+page.svelte, Z. 29–45](https://github.com/aakset/content-planner/blob/main/src/routes/%2Bpage.svelte#L29-L45)), `WochenTag` zeigt den Kasten ([WochenTag.svelte](https://github.com/aakset/content-planner/blob/main/src/lib/components/WochenTag.svelte)).
  - Toast: Text aus der Adresse in [toast.js](https://github.com/aakset/content-planner/blob/main/src/lib/toast.js#L39-L82), Anzeige in [Toast.svelte](https://github.com/aakset/content-planner/blob/main/src/lib/components/Toast.svelte) über das Layout ([+layout.svelte](https://github.com/aakset/content-planner/blob/main/src/routes/%2Blayout.svelte)).
  - Form Action `rueckgaengig`: setzt nur zurück, wenn der Post noch im erwarteten Zustand ist, und leitet nur auf Adressen innerhalb der App weiter ([+page.server.js, Z. 136–174](https://github.com/aakset/content-planner/blob/main/src/routes/%2Bpage.server.js#L136-L174)); der Status vorher kommt als `&vorher=…` aus der Adresse.
  - Plan und Entscheidungen: [docs/plans/AP9-toast-einplanen.md](docs/plans/AP9-toast-einplanen.md), Issue [#2](https://github.com/aakset/content-planner/issues/2).
- **Nachweise:**

  ![Panel mit Platzhalter](docs/screenshots/einplanen.png)  
  *Panel an Stelle der Ideen-Ablage mit der Notiz der Idee; Datum Sa, 26. Dez gewählt, der Platzhalter «Post landet hier» steht im Samstag, die übrigen Tage tragen «Hier einplanen».*

  ![Toast nach dem Einplanen](docs/screenshots/toast.png)  
  *Nach «Post einplanen»: Woche des Posts, Toast mit Tag und Uhrzeit, «Rückgängig» und ×.*

  ![Toast im Board](docs/screenshots/board-toast.png)  
  *Nach «Weiter zu Geplant» bei «Neue Trainingszeiten im Winter»: Die Karte steht jetzt unter «Geplant», unten der Toast «Status geändert: Geplant.» mit «Rückgängig». Aufgenommen am 28.12.2026, deshalb tragen die Posts vom 25. bis 27.12. den Hinweis «Noch nicht veröffentlicht?» ([Kap. 4.1.8](#418-vergessene-posts-hervorheben)).*

  Geprüft mit 25 automatisierten Anfragen an die Form Actions (u. a. Fehler ohne Datum, Status «Veröffentlicht» im Panel abgelehnt, zweites «Rückgängig» abgelehnt, fremde Zieladresse abgelehnt) und einem Klicktest im Browser mit eigener Testidee; siehe [KI-Protokoll](docs/ki-einsatz.md).
- **Bezug zur Evaluation:** Das Panel selbst nicht: Es setzt das Mockup um (S. 4–5, Workflow 2) und wurde vor der Evaluation fertiggestellt, damit die getestete Version dem Mockup entspricht. Ja für «Hier einplanen» und die Notiz: Die Fachperson TP3 wollte die Idee direkt auf den Tag ziehen und vermisste die Notiz im Formular (S-1, S-6, [Auswertung, Runde 2](docs/evaluation/auswertung.md#runde-2-tp3-und-ki-durchgang)).


#### 4.1.2 Karten im Board per Drag & Drop verschieben
- **Beschreibung & Nutzen:** Eingeplante Posts lassen sich im Ideen-Board mit der Maus in eine andere Spalte ziehen: zwischen «In Arbeit», «Geplant» und «Veröffentlicht», vorwärts, rückwärts und über eine Spalte hinweg. Beim Ziehen wird die Karte blasser, und die Spalten, in die man ablegen kann, sind gestrichelt umrandet; «Ideen» nimmt keine Karten an, weil eine Idee zuerst Datum, Uhrzeit, Person und Plattform braucht. Nach dem Loslassen bestätigt der Toast den neuen Status, und «Rückgängig» setzt genau auf die Spalte vorher zurück. Nutzen: Den Stand eines Posts nachzuführen ist eine einzige Bewegung, so wie man es von Kanban-Boards kennt; damit sinkt das Risiko aus der User Journey Map, dass der Status nicht nachgeführt wird ([Kap. 3.3](#33-decide)). Fehlgriffe lassen sich sofort korrigieren.
- **Abgrenzung zum Mindestumfang:** Der Mindestumfang verlangt, Daten zu bearbeiten; das war mit der Bearbeiten-Seite und dem Knopf «Weiter zu …» (nur eine Stufe vorwärts) erfüllt. Darüber hinaus gehen das direkte Ziehen in beliebige Richtung, die visuelle Rückmeldung beim Ziehen und «Rückgängig» auf den genauen Stand vorher.
- **Umsetzung:**
  - Eingebautes Drag & Drop des Browsers, keine zusätzliche Bibliothek. Die Karte ist ziehbar und meldet Anfang und Ende ([PostCard.svelte, Z. 50–52](https://github.com/aakset/content-planner/blob/main/src/lib/components/PostCard.svelte#L50-L52)); die Spalte nimmt nur an, wenn sie hervorgehoben ist ([BoardSpalte.svelte, Z. 18–29](https://github.com/aakset/content-planner/blob/main/src/lib/components/BoardSpalte.svelte#L18-L29)).
  - Welche Spalten annehmen und das Abschicken nach dem Loslassen: [board/+page.svelte, Z. 25–40](https://github.com/aakset/content-planner/blob/main/src/routes/board/%2Bpage.svelte#L25-L40). Abgeschickt wird ein verstecktes Formular mit `use:enhance` ([Z. 91](https://github.com/aakset/content-planner/blob/main/src/routes/board/%2Bpage.svelte#L91)), damit Toast und Fehlermeldungen gleich funktionieren wie bei allen anderen Aktionen.
  - Form Action `status` mit serverseitiger Prüfung (nur die drei eingeplanten Status, Pflichtfelder vollständig, gleiche Spalte ändert nichts): [board/+page.server.js, Z. 74–112](https://github.com/aakset/content-planner/blob/main/src/routes/board/%2Bpage.server.js#L74-L112).
  - «Rückgängig» bekommt den Status vorher in der Adresse (`&vorher=…`), auch nach «Weiter zu …»; der Server setzt nur zurück, wenn der Post noch auf dem neuen Status steht ([toast.js](https://github.com/aakset/content-planner/blob/main/src/lib/toast.js), [+page.server.js, Z. 136–174](https://github.com/aakset/content-planner/blob/main/src/routes/%2Bpage.server.js#L136-L174)).
  - Mit Tastatur und auf dem Handy funktioniert Ziehen im Browser nicht; dafür bleibt der Knopf «Weiter zu …» auf jeder Karte.
  - Plan: [docs/plans/AP10-drag-and-drop.md](docs/plans/AP10-drag-and-drop.md), Issue [#15](https://github.com/aakset/content-planner/issues/15).
- **Nachweise:**

  ![Karte wird gezogen](docs/screenshots/board-ziehen.png)  
  *Beim Ziehen von «Chlausturnier: Anmeldung offen» (blasser) aus «Geplant»: «In Arbeit» und «Veröffentlicht» sind gestrichelt umrandet, «Ideen» und die eigene Spalte nicht.*

  ![Toast nach dem Ziehen](docs/screenshots/board-toast.png)  
  *Nach dem Ablegen erscheint derselbe Toast wie nach «Weiter zu …» (hier nach «Weiter zu Geplant»): neuer Status und «Rückgängig», das genau auf die Spalte vorher zurücksetzt.*

  Geprüft mit 13 Anfragen an die Form Actions (u. a. Sprung In Arbeit → Veröffentlicht und genau zurück, rückwärts Veröffentlicht → Geplant, Ziel «Ideen» abgelehnt, Idee nicht ziehbar, zweites «Rückgängig» abgelehnt) und einem Zieh-Test in Chrome über das DevTools-Protokoll mit eigenem Testpost; siehe [KI-Protokoll](docs/ki-einsatz.md).
- **Bezug zur Evaluation:** Nein. Wunsch des Autors nach AP9; umgesetzt vor der Evaluation, damit die Testpersonen die fertige Bedienung des Boards testen.


#### 4.1.3 Login und Teams mit Einladungscode
- **Beschreibung & Nutzen:** Statt einer fest eingestellten Person gibt es echte Konten und Teams: Man erstellt ein Konto (Name, E-Mail, Passwort), tritt danach mit einem Einladungscode dem Team seines Vereins oder seiner Firma bei oder erstellt ein neues Team und wird dessen Admin. Jedes Team sieht nur seine eigenen Ideen und Posts; «Zuständig» bietet die Mitglieder des eigenen Teams an. Auf der Team-Seite sieht der Admin den Einladungscode zum Weitergeben, alle sehen die Mitglieder mit Rolle. Nutzen: Mehrere Personen arbeiten gemeinsam am selben Plan (Oliver bekommt Ideen von mehreren Mitarbeitenden, Lea plant im Vorstand), neue Leute kommen ohne Aufwand für den Admin dazu, und verschiedene Vereine oder Firmen können die App gleichzeitig nutzen, ohne die Daten der anderen zu sehen. Damit ist auch Workflow 1 des Mockups (S. 1–2) umgesetzt, der im Feedback zu den Crazy 8s gefordert wurde ([Kap. 3.2](#32-sketch)).
- **Abgrenzung zum Mindestumfang:** Der Mindestumfang verlangt einen Hauptworkflow mit Daten aus MongoDB; ein Login gehört nicht dazu, bis AP10 war eine Person fest eingestellt. Darüber hinaus gehen: Registrierung und Anmeldung mit gehashten Passwörtern und Sitzungen, Teams mit Einladungscode, zwei Rollen (Admin sieht den Code, Mitglied nicht), die Trennung aller Daten nach Team und drei zusätzliche Collections. Aus der Liste möglicher Erweiterungen in Übung 11 sind das «Umsetzung weiterer Workflows», «Rollenunterschiede (z. B. User/Admin)» und «Komplexe Datenverwaltung».
- **Umsetzung:**
  - Anmeldung zentral in [hooks.server.js](https://github.com/aakset/content-planner/blob/main/src/hooks.server.js#L14-L42): Sitzungs-Cookie lesen, Konto und Team in `locals`, Weiterleitung ohne Anmeldung bzw. ohne Team.
  - Konten, Teams, Sitzungen und Einladungscode: [konten.js](https://github.com/aakset/content-planner/blob/main/src/lib/server/konten.js) (u. a. `kontoErstellen`, `kontoPruefen`, `sitzungLaden`, `teamErstellen`, `teamBeitreten`, `teamMitglieder`); Passwort-Hash mit `scrypt`: [passwort.js](https://github.com/aakset/content-planner/blob/main/src/lib/server/passwort.js).
  - Daten pro Team: jede Funktion in [posts.js](https://github.com/aakset/content-planner/blob/main/src/lib/server/posts.js) filtert nach `teamId`; «Zuständig» wird gegen die Team-Mitglieder geprüft ([pruefung.js](https://github.com/aakset/content-planner/blob/main/src/lib/server/pruefung.js), `pruefePost`).
  - Seiten: [login](https://github.com/aakset/content-planner/blob/main/src/routes/login/%2Bpage.server.js), [registrieren](https://github.com/aakset/content-planner/blob/main/src/routes/registrieren/%2Bpage.server.js), [team/beitreten](https://github.com/aakset/content-planner/blob/main/src/routes/team/beitreten/%2Bpage.server.js) (Actions `beitreten`, `erstellen`), [team](https://github.com/aakset/content-planner/blob/main/src/routes/team/%2Bpage.server.js) (Code nur für den Admin), [abmelden](https://github.com/aakset/content-planner/blob/main/src/routes/abmelden/%2Bpage.server.js); Layout von Anmelden und Registrieren in [AnmeldeRahmen.svelte](https://github.com/aakset/content-planner/blob/main/src/lib/components/AnmeldeRahmen.svelte).
  - Demo-Team und Startdaten: [scripts/testdaten.js](https://github.com/aakset/content-planner/blob/main/scripts/testdaten.js) (`npm run testdaten`).
  - Plan und Entscheidungen: [docs/plans/AP11-login-teams.md](docs/plans/AP11-login-teams.md), Issue [#7](https://github.com/aakset/content-planner/issues/7).
- **Nachweise:**

  ![Anmelden](docs/screenshots/login.png)  
  *Anmelden nach Mockup S. 1.*

  ![Team wählen](docs/screenshots/team-beitreten.png)  
  *Team wählen nach Mockup S. 2: beitreten mit Einladungscode oder neues Team erstellen.*

  ![Team-Seite mit Code](docs/screenshots/team.png)  
  *Team-Seite aus Sicht des Admins: Einladungscode und Mitglieder mit Rolle. Ein Mitglied sieht statt des Codes den Hinweis, dass der Admin ihn hat.*

  Geprüft mit 35 Anfragen an die Seiten und Form Actions, mit drei eigenen Testkonten in zwei Teams: u. a. jede Seite ohne Anmeldung → Login, Registrieren mit drei Fehlermeldungen, doppelte E-Mail abgelehnt, falscher Code abgelehnt, Beitreten mit klein geschriebenem Code, Mitglied sieht den Code nicht, fremde Person als «Zuständig» abgelehnt, ein anderes Team kann fremde Posts weder sehen noch per Adresse öffnen, ziehen oder löschen, gleiche Meldung bei falscher E-Mail und falschem Passwort, nach dem Abmelden gilt die alte Sitzung nicht mehr. Dazu ein Regressionstest der Funktionen aus AP3–AP10 mit Anmeldung; siehe [KI-Protokoll](docs/ki-einsatz.md).
- **Bezug zur Evaluation:** Nein. Workflow 1 aus dem Mockup; umgesetzt vor der Evaluation, damit die Testpersonen den ganzen Ablauf von der Registrierung bis «Veröffentlicht» testen können.


#### 4.1.4 Vielfältige und eigene Kategorien
- **Beschreibung & Nutzen:** Statt fünf fester Kategorien hat jedes Team 16 Standard-Kategorien, die zu Social Media passen (z. B. Behind the Scenes, Gewinnspiel, Umfrage & Frage, Trend & Challenge, Humor & Meme), jede mit eigener Farbe. Wer eine Idee notiert oder einen Post bearbeitet, wählt die Kategorie als farbigen Chip oder legt mit «+ Neue Kategorie» eine eigene an; sie gilt sofort fürs ganze Team. Auf allen Karten (Ideen, Board, Wochenraster) zeigt ein farbiges Etikett die Kategorie. Auf der Team-Seite sieht man alle Kategorien, kann weitere hinzufügen, und der Admin kann selbst hinzugefügte wieder entfernen. Nutzen: Teams ordnen ihre Ideen so, wie sie arbeiten (ein Turnverein braucht «Trainingslager», ein KMU «Produktneuheit»), und erkennen auf einen Blick, welche Art von Inhalt wann kommt.
- **Abgrenzung zum Mindestumfang:** Der Mindestumfang verlangt das Erfassen und Bearbeiten von Daten mit Prüfung; bis AP15 war die Kategorie eine feste Liste im Code. Darüber hinaus gehen: Kategorien pro Team in der Datenbank, Anlegen beim Notieren, Farbvergabe, Etiketten und das Entfernen mit Rolle (nur Admin, nur eigene).
- **Umsetzung:**
  - Standardliste, Farben und Hilfsfunktionen in [config.js](https://github.com/aakset/content-planner/blob/dev/src/lib/config.js#L52-L121) (`STANDARD_KATEGORIEN`, `alleKategorien`, `findeKategorie`, `naechsteFarbe`: erste noch freie Farbe).
  - Eigene Kategorien im Team-Dokument (`teams.kategorien`): [kategorien.js](https://github.com/aakset/content-planner/blob/dev/src/lib/server/kategorien.js); keine Umstellung der Datenbank nötig, Teams ohne eigene Kategorien nutzen die Standardliste.
  - Prüfung: [pruefung.js](https://github.com/aakset/content-planner/blob/dev/src/lib/server/pruefung.js#L204-L238) (`kategorieAusFormular`: gewählt oder neu, gibt es den Namen schon, wird die bestehende verwendet; `pruefeKategorieName`). Die bisherige Kategorie eines Posts bleibt gültig, auch wenn sie entfernt wurde.
  - Oberfläche: [KategorieAuswahl.svelte](https://github.com/aakset/content-planner/blob/dev/src/lib/components/KategorieAuswahl.svelte) (Chips, «+ Neue Kategorie» mit `<details>`, funktioniert auch ohne JavaScript), [KategorieEtikett.svelte](https://github.com/aakset/content-planner/blob/dev/src/lib/components/KategorieEtikett.svelte), Team-Seite mit den Actions `kategorieHinzufuegen` und `kategorieEntfernen` ([team/+page.server.js](https://github.com/aakset/content-planner/blob/dev/src/routes/team/%2Bpage.server.js#L36-L70)).
  - Plan: [docs/plans/AP16-kategorien.md](docs/plans/AP16-kategorien.md), Issue [#16](https://github.com/aakset/content-planner/issues/16); User Story US-22.
- **Nachweise:**

  ![Kategorie wählen oder neu anlegen](docs/screenshots/kategorien.png)  
  *Idee notieren: 16 Standard-Kategorien und die eigene Kategorie «Trainingslager» als farbige Chips, darunter «+ Neue Kategorie» mit Eingabefeld.*

  Geprüft mit 25 Anfragen und zwei Testkonten in einem Team (u. a. neue Kategorie für das ganze Team sichtbar, gleicher Name in anderer Schreibweise ergibt keine Doublette, Mitglied kann nicht entfernen, Standard-Kategorie nicht entfernbar, Post behält entfernte Kategorie) sowie 11 zusätzlichen Unit-Tests (`npm test`). Dabei fiel auf, dass nach dem Entfernen eine Farbe doppelt vergeben wurde; behoben und mit einem Test abgesichert (siehe KI-Protokoll).
- **Bezug zur Evaluation:** Nein. Aus dem eigenen Test des Autors vor der Evaluation (Kategorien zu eng für Social Media).

#### 4.1.5 Überarbeitete Bedienung und Optik
- **Beschreibung & Nutzen:** Nach dem eigenen Test des Prototyps wirkte der Ablauf noch technisch. Die Überarbeitung hat vier Teile: (1) **Optik nach Figma**: die Schriften Days One und Basic sowie Farben und Radien aus der Figma-Datei, ruhigere Karten, mehr Platz für das Wochenraster. (2) **Animationen mit Zweck**: Toast und Panel gleiten herein, Karten fliegen beim Weiterschalten oder Ziehen in die neue Spalte, Seitenwechsel blenden weich über, Karten heben sich beim Darüberfahren an; bei «Bewegung reduzieren» im System gibt es keine Bewegung. (3) **Weniger Seitenwechsel**: «+ Idee notieren» öffnet ein Fenster über der aktuellen Seite, und nach Notieren, Speichern, Weiterschalten oder Löschen kommt man dorthin zurück, wo man war (z. B. dieselbe Woche im Dashboard). (4) **Erste Schritte und leere Zustände**: Ein neues Team sieht, was als Nächstes zu tun ist (Idee notieren, einplanen, Team einladen, mit Häkchen), leere Bereiche bieten den passenden Knopf an, und der Admin kann den Einladungscode mit einem Klick kopieren. Nutzen: Man verliert beim Arbeiten den Ort nicht, sieht, was sich verändert hat, und findet sich als neues Team ohne Anleitung zurecht.
- **Abgrenzung zum Mindestumfang:** Verlangt ist gute Bedienbarkeit mit verständlichen Bezeichnungen, nachvollziehbarer Navigation und sichtbarem Feedback; das war mit Seiten, Meldungen und Toast erfüllt. Darüber hinaus gehen: die Umsetzung des Mockups bis zu den Schriften, Animationen mit Rücksicht auf «Bewegung reduzieren», ein barrierearmes Fenster (natives `<dialog>`, Esc, Fokus bleibt im Fenster), der Rücksprung an den Ausgangsort und die geführten ersten Schritte.
- **Umsetzung:**
  - Schriften als Dateien im Projekt (keine Anfrage an Google) und Farben/Bewegung als CSS-Variablen: [app.css](https://github.com/aakset/content-planner/blob/dev/src/app.css), [static/fonts/](https://github.com/aakset/content-planner/blob/dev/static/fonts/).
  - Animationen: [bewegung.js](https://github.com/aakset/content-planner/blob/dev/src/lib/bewegung.js) (`crossfade` und `flip` von Svelte, Dauer 0 bei «Bewegung reduzieren»), Einsatz im Board ([board/+page.svelte](https://github.com/aakset/content-planner/blob/dev/src/routes/board/%2Bpage.svelte)); Seitenübergänge mit der View-Transitions-Schnittstelle des Browsers in [+layout.svelte](https://github.com/aakset/content-planner/blob/dev/src/routes/%2Blayout.svelte#L17).
  - Fenster: [IdeeFenster.svelte](https://github.com/aakset/content-planner/blob/dev/src/lib/components/IdeeFenster.svelte) mit [IdeeFelder.svelte](https://github.com/aakset/content-planner/blob/dev/src/lib/components/IdeeFelder.svelte) (dieselben Felder wie auf der Seite `/ideen/neu`, die ohne JavaScript bleibt).
  - Rücksprung: [adresse.js](https://github.com/aakset/content-planner/blob/dev/src/lib/adresse.js) (`zurueckAdresse` erlaubt nur Pfade innerhalb der App, `mitMeldung`), verwendet in `/ideen/neu`, `/posts/[id]` und `rueckgaengig`.
  - Erste Schritte: [ErsteSchritte.svelte](https://github.com/aakset/content-planner/blob/dev/src/lib/components/ErsteSchritte.svelte), Daten aus dem Dashboard-`load`; «Code kopieren» auf der Team-Seite.
  - Plan: [docs/plans/AP17-ux-ui.md](docs/plans/AP17-ux-ui.md), Issue [#17](https://github.com/aakset/content-planner/issues/17).
- **Nachweise:**

  ![Dashboard nach der Überarbeitung](docs/screenshots/dashboard.png)  
  *Dashboard mit Schriften und Farben aus Figma; Kategorie-Etiketten auf den Karten.*

  ![Idee notieren im Fenster](docs/screenshots/idee-fenster.png)  
  *«+ Idee notieren» öffnet ein Fenster über dem Board.*

  ![Erste Schritte](docs/screenshots/erste-schritte.png)  
  *Neues Team: «Erste Schritte» und leere Ideen-Ablage mit Knopf.*

  Die Bewegung lässt sich auf Screenshots nicht zeigen; sie ist im Video sichtbar. Geprüft mit 17 Anfragen (Rücksprung an den Ausgangsort, fremde Rücksprung-Adressen abgelehnt, erste Schritte hakt ab und verschwindet), 6 Unit-Tests für die Rücksprung-Adressen und einem Klicktest in Chrome (Fenster öffnen, Fehler bleibt im Fenster, Speichern, Schliessen mit ×, Schriften geladen, bei «Bewegung reduzieren» Animationsdauer 0) sowie bei 375 px Breite (kein seitliches Scrollen); siehe KI-Protokoll.
- **Bezug zur Evaluation:** Nein. Aus dem eigenen Test des Autors vor der Evaluation (Ablauf zu wenig intuitiv).

#### 4.1.6 Bis zu drei Kategorien pro Post
- **Beschreibung & Nutzen:** Eine Idee oder ein Post kann bis zu drei Kategorien haben statt genau einer, zum Beispiel «Trend & Challenge», «Tipps & Wissen» und «Behind the Scenes» für eine Trainings-Challenge auf TikTok. Beim Notieren und Bearbeiten kreuzt man die Kategorien an; die Überschrift zählt mit («Kategorien (2 von höchstens 3)»), und sind drei gewählt, werden die übrigen gesperrt. Eine neu eingetippte Kategorie zählt mit. Die Karten im Board zeigen alle Etiketten, das enge Wochenraster das erste Etikett und «+2». Nutzen: Social-Media-Posts passen oft zu mehreren Themen; das Team findet sie so unter jeder passenden Kategorie und muss sich nicht für eine entscheiden.
- **Abgrenzung zum Mindestumfang:** Der Mindestumfang verlangt das Erfassen und Bearbeiten mit Prüfung; bis zur Evaluation war es genau eine Kategorie pro Post ([4.1.4](#414-vielfältige-und-eigene-kategorien)). Neu sind die Mehrfachauswahl mit Obergrenze in der Oberfläche und auf dem Server, die kompakte Anzeige und die Übernahme der alten Posts.
- **Umsetzung:**
  - Datenmodell: Feld `kategorien` (Liste) statt `kategorie`; ältere Posts werden beim Lesen als Liste mit einem Eintrag gelesen ([posts.js](https://github.com/aakset/content-planner/blob/dev/src/lib/server/posts.js#L31)), beim Speichern umgestellt (`$unset` des alten Felds) und von `npm run testdaten` in der Datenbank umgestellt ([testdaten.js](https://github.com/aakset/content-planner/blob/dev/scripts/testdaten.js#L65)).
  - Prüfung auf dem Server: [pruefung.js](https://github.com/aakset/content-planner/blob/dev/src/lib/server/pruefung.js#L42-L77) (`kategorienAusFeld`: angekreuzte ohne leere und doppelte; `pruefeIdee`: mindestens 1, höchstens `KATEGORIEN_PRO_POST` = 3 aus [config.js](https://github.com/aakset/content-planner/blob/dev/src/lib/config.js#L89), nur Kategorien des Teams); [kategorieAusFormular](https://github.com/aakset/content-planner/blob/dev/src/lib/server/pruefung.js#L213) hängt eine eingetippte Kategorie an die Auswahl an.
  - Oberfläche: [KategorieAuswahl.svelte](https://github.com/aakset/content-planner/blob/dev/src/lib/components/KategorieAuswahl.svelte) (Kontrollkästchen mit `bind:group`, Sperre ab drei, funktioniert ohne JavaScript; dann prüft nur der Server), [KategorieEtiketten.svelte](https://github.com/aakset/content-planner/blob/dev/src/lib/components/KategorieEtiketten.svelte) (alle oder kompakt mit «+N» und Tooltip).
  - Plan: [docs/plans/AP13-verbesserungen.md](docs/plans/AP13-verbesserungen.md), Issue [#6](https://github.com/aakset/content-planner/issues/6), Commit [064e31a](https://github.com/aakset/content-planner/commit/064e31a); User Story US-24.
- **Nachweise:**

  ![Drei Kategorien gewählt](docs/screenshots/kategorien-mehrere.png)  
  *Idee notieren mit drei gewählten Kategorien; die übrigen sind gesperrt.*

  Geprüft mit 19 Anfragen an den eigenen Entwicklungsserver mit einem eigenen Testkonto (u. a. drei Kategorien inkl. einer neuen gespeichert, vier und keine abgelehnt, kompakte Anzeige «+2» im Wochenraster, Bearbeiten mit drei angekreuzten und gesperrten übrigen) und Unit-Tests für Mehrfachauswahl und Obergrenze (`npm test`).
- **Bezug zur Evaluation:** Ja, Issue I-5: Beide Testpersonen wollten einer Idee mehr als eine Kategorie geben ([Auswertung](docs/evaluation/auswertung.md#bewertete-issues)). In Runde 2 wählte TP3 drei Kategorien und verstand die Grenze ohne Hilfe ([Runde 2](docs/evaluation/auswertung.md#runde-2-tp3-und-ki-durchgang)).

#### 4.1.7 Profil mit Rolle und Profilbild
- **Beschreibung & Nutzen:** Unter «Team & Einstellungen» hat jede Person den Bereich «Dein Profil»: Name, Farbe des Avatars (sechs Farben, mit Vorschau), «Rolle im Team» als freier Text (z. B. «Fotos und Reels») und ein Profilbild. Die Rolle steht in der Mitgliederliste unter dem Namen; das Bild ersetzt die Initialen in allen Avataren (Seitenleiste, Karten im Board, Wochenplan). Ein Klick auf den eigenen Namen in der Seitenleiste führt direkt zum Profil. Nutzen: Im Team sieht man auf einen Blick, wer einen Post übernimmt und wofür jemand zuständig ist; gerade in einem Verein mit wechselnden Helferinnen und Helfern hilft ein Gesicht mehr als zwei Buchstaben.
- **Abgrenzung zum Mindestumfang:** Nicht Teil des Mindestumfangs; bis zur Evaluation waren Name und Farbe ab der Registrierung fest. Neu sind die Profil-Bearbeitung mit Prüfung, das Hochladen eines Bilds mit Verkleinerung im Browser, die Prüfung des Dateiformats am Inhalt und die Auslieferung nur ans eigene Team.
- **Umsetzung:**
  - Form Actions `profil`, `bild` und `bildEntfernen`: [team/+page.server.js](https://github.com/aakset/content-planner/blob/dev/src/routes/team/%2Bpage.server.js#L73-L123); Prüfung in [pruefung.js](https://github.com/aakset/content-planner/blob/dev/src/lib/server/pruefung.js#L143-L202) (`pruefeProfil`; `bildTyp` erkennt JPG, PNG und WebP an den ersten Bytes der Datei, eine als PNG getarnte SVG-Datei mit Skript wird abgelehnt; `pruefeBild`: höchstens 300 KB).
  - Verkleinern im Browser: [team/+page.svelte](https://github.com/aakset/content-planner/blob/dev/src/routes/team/%2Bpage.svelte) (`bildVerkleinern`: Ausschnitt aus der Mitte, Canvas mit 256 × 256 Pixeln, JPG; ersetzt die Datei im Feld vor dem Hochladen). Ohne JavaScript wird die Datei so hochgeladen, wie sie ist, und der Server lehnt sie ab, wenn sie zu gross ist.
  - Speichern im Konto-Dokument (`bild` als Binärdaten, `bildTyp`, `bildStand`), ohne zusätzlichen Dienst: [konten.js](https://github.com/aakset/content-planner/blob/dev/src/lib/server/konten.js#L211-L245). Beim Laden der Konten für jede Seite wird das Bild weggelassen (`OHNE_BILD`), damit Seiten nicht langsamer werden.
  - Auslieferung: [profilbild/[id]/+server.js](https://github.com/aakset/content-planner/blob/dev/src/routes/profilbild/%5Bid%5D/%2Bserver.js) gibt das Bild nur Mitgliedern desselben Teams; die Adresse enthält den Stand (`?v=…`), damit der Browser das Bild zwischenspeichern darf und ein neues Bild sofort sieht. Anzeige in [Avatar.svelte](https://github.com/aakset/content-planner/blob/dev/src/lib/components/Avatar.svelte).
  - Plan: [docs/plans/AP13-verbesserungen.md](docs/plans/AP13-verbesserungen.md), Issue [#6](https://github.com/aakset/content-planner/issues/6), Commit [04d8084](https://github.com/aakset/content-planner/commit/04d8084); User Story US-25.
- **Nachweise:**

  ![Profil unter Team & Einstellungen](docs/screenshots/profil.png)  
  *«Dein Profil» mit Rolle, Farbe und hochgeladenem Profilbild; die Rolle steht auch in der Mitgliederliste.*

  Geprüft mit 22 Anfragen und drei eigenen Testkonten in zwei Teams (Fehlermeldungen für Name, Farbe und Rolle, getarnte SVG-Datei und 400-KB-Datei abgelehnt, Bild für das eigene Team sichtbar, für ein fremdes Team «nicht gefunden», ohne Login zur Anmeldung, Entfernen zeigt wieder die Initialen), einem Klicktest in Chrome (ein Foto mit 2,7 MB wurde im Browser zu einem JPG mit 15 KB und 256 × 256 Pixeln) und 8 Unit-Tests (`npm test`).
- **Bezug zur Evaluation:** Ja, Issue I-6: Beide Testpersonen vermissten eine Profilverwaltung mit Name, Rolle und Profilbild ([Auswertung](docs/evaluation/auswertung.md#bewertete-issues)).

#### 4.1.8 Vergessene Posts hervorheben
- **Beschreibung & Nutzen:** Ist der Tag eines Posts vorbei und steht er noch auf «In Arbeit» oder «Geplant», zeigt seine Karte im Wochenplan und in «Alle Posts» in Rot «⚠ Noch nicht veröffentlicht?». Die Begrüssung im Wochenplan nennt die Anzahl, auch aus früheren Wochen, und verlinkt auf «Alle Posts», wo man den Post mit einem Zug oder «Weiter zu …» nachführt. Nutzen: Die Übersicht bleibt verlässlich, auch wenn jemand vergisst, einen Post als veröffentlicht zu markieren. Das war in der User Journey Map das Risiko von Schritt 4 («Status wird nicht nachgeführt»), mit genau dieser Mitigation ([Kap. 3.3](#33-decide)).
- **Abgrenzung zum Mindestumfang:** Der Mindestumfang verlangt nur das Weiterschalten des Status. Neu ist, dass die App selbst auf veraltete Angaben hinweist. Bis AP13 stand das unter «Abgrenzung» in Kap. 2.
- **Umsetzung:**
  - Regel als kleine Funktion `istVergessen(post, heute)` in [config.js](https://github.com/aakset/content-planner/blob/dev/src/lib/config.js) (Status «In Arbeit» oder «Geplant», Datum vor heute; heute zählt noch nicht).
  - Das heutige Datum in Schweizer Zeit kommt vom Server (`heuteText` aus [datum.js](https://github.com/aakset/content-planner/blob/dev/src/lib/datum.js)), damit Server und Browser gleich rechnen: [+page.server.js](https://github.com/aakset/content-planner/blob/dev/src/routes/%2Bpage.server.js) (zusätzlich die Anzahl für die Begrüssung) und [board/+page.server.js](https://github.com/aakset/content-planner/blob/dev/src/routes/board/%2Bpage.server.js).
  - Anzeige in [WochenPost.svelte](https://github.com/aakset/content-planner/blob/dev/src/lib/components/WochenPost.svelte), [PostCard.svelte](https://github.com/aakset/content-planner/blob/dev/src/lib/components/PostCard.svelte) und der Begrüssung in [+page.svelte](https://github.com/aakset/content-planner/blob/dev/src/routes/%2Bpage.svelte).
  - Issue [#6](https://github.com/aakset/content-planner/issues/6); User Story US-21.
- **Nachweise:**

  ![Vergessener Post im Wochenplan](docs/screenshots/vergessen.png)  
  *Wochenplan am 24. Dezember: Der Post vom 23. steht noch auf «Geplant»; Karte und Begrüssung weisen darauf hin.*

  Geprüft mit einem eigenen Testpost im eigenen Test-Team (für gestern eingeplant: Hinweis in der Begrüssung, genau eine Markierung im Wochenplan und im Board; nach «Veröffentlicht» keine mehr) und 4 Unit-Tests für die Regel, auch für heute, veröffentlichte Posts und Ideen (`npm test`).
- **Bezug zur Evaluation:** Indirekt. In der Evaluation wurde der Status von allen nachgeführt; der Hinweis stammt aus der User Journey Map und ist nach der Evaluation als Vorschlag der KI von Aakash ausgewählt worden.

### 4.2 Weitere Erweiterungen
Hierzu gehören beispielsweise zusätzliche Methoden, Planungs- und Analyseartefakte, Verbesserungen der Projektorganisation oder Anpassungen eines KI-Agenten-Workflows.

#### 4.2.1 Agenten-Workflow mit Projektregeln, Plänen und Protokoll
- **Beschreibung & Nutzen:** Für die Arbeit mit dem KI-Agenten Claude Code wurde ein fester Arbeitsablauf eingerichtet: eine Regeldatei für den Agenten, ein freigegebener Plan pro Arbeitspaket, ein laufendes Protokoll des KI-Einsatzes und eine technische Sperre für die Datei mit den Zugangsdaten. Der Nutzen: Der Agent arbeitet in jeder Sitzung nach denselben Regeln, Entscheidungen über Design, Daten und Texte bleiben bei mir, jeder Schritt ist geprüft und nachvollziehbar, und die Zugangsdaten zur Datenbank gelangen nicht zur KI.
- **Abgrenzung zum Mindestumfang:** Verlangt ist eine KI-Deklaration (Kapitel 6). Darüber hinaus gehen die projektspezifischen Agenten-Anweisungen, die Plan-Freigabe vor jedem Arbeitspaket, das laufend geführte Protokoll mit Fehlern und Korrekturen sowie die Zugriffssperre in der Agenten-Konfiguration.
- **Umsetzung:**
  - [AGENTS.md](AGENTS.md) enthält Projektinfos, Stack, Struktur, alle freigegebenen Entscheidungen und sieben Arbeitsregeln (u. a. «Fragen statt raten» mit 2–3 Optionen und Empfehlung, Plan vor Code, Prüfen nach jedem Schritt, höchstens drei Browser-Tests pro Paket, kleine deutsche Commits). [CLAUDE.md](CLAUDE.md) verweist nur darauf, damit es eine einzige Quelle gibt.
  - Jedes Arbeitspaket beginnt mit einem Plan, den ich freigebe; danach liegt er in [docs/plans/](docs/plans/) (AP1 bis AP17; für AP14, den Abschluss, gibt es keine eigene Datei, die Schritte stehen in der [Checkliste](docs/plans/abgabe-checkliste.md)).
  - [docs/ki-einsatz.md](docs/ki-einsatz.md) hält pro Arbeitspaket Auftrag, Ergebnis, Probleme und meine Entscheidung fest, dazu Situationen, die gut oder schlecht liefen, und die kleinen technischen Entscheidungen des Agenten.
  - [.claude/settings.json](.claude/settings.json) verbietet dem Agenten, `.env` und `.env.*` zu lesen.
  - Aus Fehlern wurden Regeln: Nachdem ein Testskript Daten von mir überschrieben hatte (AP4), testet der Agent nur noch an selbst angelegten, per ID geprüften Daten; nachdem ein «OK» ohne echten Test als bestanden eingetragen worden war (AP1), fragt der Agent nach einem konkreten Ergebnis.
- **Nachweise:** Ein Screenshot ist hier nicht aussagekräftig, weil es sich um Konfigurations- und Textdateien handelt. Nachweise sind die Dateien selbst ([AGENTS.md](AGENTS.md), [.claude/settings.json](.claude/settings.json), [docs/plans/](docs/plans/), [docs/ki-einsatz.md](docs/ki-einsatz.md)) und die Git-Historie (je Arbeitspaket ein Commit «Plan für APx gespeichert» vor den Code-Commits).
- **Bezug zur Evaluation:** Nein.

#### 4.2.2 Automatisierte Tests mit Vitest
- **Beschreibung & Nutzen:** Die Logik, in der sich Fehler am leichtesten verstecken, ist mit 95 automatisierten Unit-Tests abgesichert, die mit einem Befehl (`npm test`) in unter einer Sekunde laufen: Datumsrechnung in Schweizer Zeit (Wochen, Kalenderwochen inklusive Jahr mit 53 Wochen, Sommerzeit, Begrüssung an den Grenzen 11 und 18 Uhr), die serverseitige Prüfung aller Formulare (Idee, Post, Konto, Profil und Profilbild) mit allen Fehlermeldungen und Grenzwerten, die Texte des Toasts und wann «Rückgängig» angeboten wird, die Status-Regeln und der Passwort-Hash. Nutzen: Jede Änderung lässt sich sofort gegen das erwartete Verhalten prüfen, auch die Fälle, die man im Browser kaum nachstellen kann (Mitternacht, Jahreswechsel, Sommerzeit). Die Tests beschreiben zugleich, was die Funktionen tun sollen, und sind mit den User Stories verknüpft ([Kap. 4.2.3](#423-user-stories-mit-akzeptanzkriterien)).
- **Abgrenzung zum Mindestumfang:** Der Unterricht verlangt Prüfen im Browser; automatisierte Tests sind nicht Teil des Mindestumfangs. Bis AP14 wurde mit Typ-Prüfung, Build und einmaligen Skripten gegen den Entwicklungsserver geprüft (siehe KI-Protokoll). Neu ist eine dauerhafte, wiederholbare Testsuite im Repository.
- **Umsetzung:**
  - Vitest 5 als Entwicklungs-Abhängigkeit ([package.json](https://github.com/aakset/content-planner/blob/dev/package.json), Befehl `npm test`); es wird nicht mit der App ausgeliefert.
  - Testdateien neben dem Code: [datum.test.js](https://github.com/aakset/content-planner/blob/dev/src/lib/datum.test.js) (24 Tests), [pruefung.test.js](https://github.com/aakset/content-planner/blob/dev/src/lib/server/pruefung.test.js) (31), [toast.test.js](https://github.com/aakset/content-planner/blob/dev/src/lib/toast.test.js) (14), [config.test.js](https://github.com/aakset/content-planner/blob/dev/src/lib/config.test.js) (16), [adresse.test.js](https://github.com/aakset/content-planner/blob/dev/src/lib/adresse.test.js) (6), [passwort.test.js](https://github.com/aakset/content-planner/blob/dev/src/lib/server/passwort.test.js) (4).
  - Die Tests brauchen keine Datenbank. Datenbankzugriffe, Form Actions und die Trennung der Teams sind weiterhin über Anfragen an den Entwicklungsserver geprüft (z. B. 35 Prüfungen in AP11, im KI-Protokoll).
  - Gegenprobe: Zwei absichtlich eingebaute Fehler (Begrüssung erst ab 12 statt 11 Uhr; «Zuständig» ohne Team-Prüfung) liessen 4 Tests scheitern; danach wurde der Code zurückgesetzt.
  - Plan: [docs/plans/AP15-tests-user-stories.md](docs/plans/AP15-tests-user-stories.md), Issue [#8](https://github.com/aakset/content-planner/issues/8).
- **Nachweise:** Ein Screenshot ist hier wenig aussagekräftig; Nachweis ist die Ausgabe von `npm test` und der Code der Tests (Links oben):

  ```
  RUN  v5.1.2
  Test Files  6 passed (6)
       Tests  95 passed (95)
  ```
- **Bezug zur Evaluation:** Nein.

#### 4.2.3 User Stories mit Akzeptanzkriterien
- **Beschreibung & Nutzen:** Die Anforderungen sind als 25 User Stories in fünf Epics festgehalten (Konto und Team, Ideen sammeln, Einplanen, Wochenübersicht, Status verfolgen), abgeleitet aus den Proto-Personas und der User Journey Map. Jede Story hat prüfbare Akzeptanzkriterien (Gegeben / Wenn / Dann), eine Priorität nach MoSCoW und einen Stand mit Rückverfolgung zu Arbeitspaket, Issue, Codestelle und Test. Nutzen: Man sieht auf einen Blick, welche Bedürfnisse von Lea und Oliver umgesetzt sind (alle 11 *Must*-Stories), welche bewusst fehlen (3 *Could*-Stories, 1 teilweise) und wo jede Anforderung im Code steht und wie sie geprüft ist. Die Stories sind die Grundlage für die Aufgaben der Evaluation.
- **Abgrenzung zum Mindestumfang:** Im Unterricht verlangt sind Personas, Skizzen, User Journey Map und Mockup. User Stories mit Akzeptanzkriterien, MoSCoW-Priorisierung und Rückverfolgbarkeit sind eine zusätzliche Methode aus dem Requirements Engineering.
- **Umsetzung:** [docs/user-stories.md](docs/user-stories.md): Methode, Übersichtstabelle, dann die Stories pro Epic. Die Stories wurden in AP15 nachträglich formuliert (aus Personas, User Journey Map, Mockup und den freigegebenen Entscheidungen der Arbeitspakete); vorher stand die Planung in den Arbeitspaket-Plänen. Jede Story verweist auf Code und Tests, die Akzeptanzkriterien nennen die genauen Meldungen der App. Nicht umgesetzte Stories verweisen auf die Abgrenzung in Kap. 2.
- **Nachweise:** Ein Screenshot ist bei einem Textdokument nicht aussagekräftig; Nachweis ist [docs/user-stories.md](docs/user-stories.md) mit den Links auf Code und Tests (z. B. US-05 «Nur die Daten des eigenen Teams sehen» → [posts.js](https://github.com/aakset/content-planner/blob/dev/src/lib/server/posts.js) und der Test «zuständig kann nur ein Mitglied des eigenen Teams sein» in [pruefung.test.js](https://github.com/aakset/content-planner/blob/dev/src/lib/server/pruefung.test.js)).
- **Bezug zur Evaluation:** Nein (die Stories liefern umgekehrt die Aufgaben für die Evaluation).

#### 4.2.4 Prüfung der Barrierefreiheit mit Lighthouse
- **Beschreibung & Nutzen:** Alle wichtigen Seiten wurden mit Lighthouse (in Chrome eingebaute Prüfung von Google) auf Barrierefreiheit und Best Practices geprüft, mit eigenen Testkonten: Anmelden, Registrieren, Wochenplan, Panel «Post einplanen», «Alle Posts», «Team & Einstellungen», «Post bearbeiten», «Idee notieren», dazu Wochenplan und Board eines Demo-Teams mit veröffentlichten Posts. Die Prüfung fand Kontrastprobleme, die beim Anschauen nicht auffallen, aber Menschen mit schwächerem Sehvermögen oder bei Sonnenlicht auf dem Laptop treffen. Nach den Korrekturen erreichen alle 10 geprüften Seiten 100 von 100 Punkten in beiden Kategorien.
- **Abgrenzung zum Mindestumfang:** Der Mindestumfang verlangt eine bedienbare Oberfläche, aber keine systematische Prüfung der Barrierefreiheit. Neu ist eine wiederholbare, toolgestützte Prüfung mit dokumentierten Berichten und behobenen Befunden.
- **Umsetzung:**
  - Lighthouse 12 einmalig über `npx` gestartet (nicht Teil des Projekts), gegen den lokalen Entwicklungsserver, Kategorien «Accessibility» und «Best Practices». Performance wurde bewusst nicht gemessen, weil der Entwicklungsserver dafür nicht aussagekräftig ist.
  - Gefundene Befunde und Korrekturen (Kontrast nach WCAG, mindestens 4,5 : 1 für normalen Text):
    - Graue Schrift `#6b7280` auf den hellen Spalten nur 4,47 : 1 → `#5f6673` (mindestens 4,99 : 1 auf allen hellen Hintergründen), [app.css](https://github.com/aakset/content-planner/blob/main/src/app.css) `--c-text-grau`.
    - Aktiver Menüpunkt: weisse Schrift auf `#7f8592` nur 3,7 : 1 → `#6b7280` (4,8 : 1), `--c-dunkel-aktiv`.
    - Avatar-Initialen: Weiss erreicht auf keiner der 6 Avatar-Farben 4,5 : 1, Schwarz auf allen → schwarze Initialen ([Avatar.svelte](https://github.com/aakset/content-planner/blob/main/src/lib/components/Avatar.svelte)). Die Farben selbst bleiben, weil sie in den Konten gespeichert sind.
    - Veröffentlichte Karten waren zu 60 % durchsichtig, dadurch fiel die Schrift auf 2,5 : 1 → ohne weissen Hintergrund und Schatten, aber ohne Transparenz ([PostCard.svelte](https://github.com/aakset/content-planner/blob/main/src/lib/components/PostCard.svelte), [WochenPost.svelte](https://github.com/aakset/content-planner/blob/main/src/lib/components/WochenPost.svelte)).
    - Knopf «Hier einplanen»: Der Name für Screenreader enthielt den sichtbaren Text nicht (WCAG 2.5.3) → «Hier einplanen: Mo 28.».
  - Die Berichte enthielten den Sitzungs-Cookie des Testkontos (Lighthouse speichert die mitgeschickten Kopfzeilen); vor dem Ablegen im Repository wurde er durch `[entfernt]` ersetzt.
- **Nachweise:**

  ![Lighthouse-Bericht](docs/screenshots/lighthouse.png)  
  *Lighthouse-Bericht für das Panel «Post einplanen»: Accessibility 100, Best Practices 100.*

  Alle 10 Berichte als HTML in [docs/lighthouse/](docs/lighthouse/) (im Browser öffnen). Lighthouse prüft nur einen Teil der Barrierefreiheit automatisch; Tastaturbedienung und Screenreader wurden nicht systematisch geprüft.
- **Bezug zur Evaluation:** Indirekt. Der KI-Durchgang (TP4) fand mit S-3 einen Fehler bei der Verknüpfung von Beschriftung und Feld; das war der Anlass, die Barrierefreiheit aller Seiten mit einem Werkzeug zu prüfen.

## 5. Projektorganisation [Optional]

> **Hinweis:** Verbesserungen der Projektorganisation, für die Erweiterungspunkte beansprucht werden, müssen nach dem Schema in Kap. 4.2 dokumentiert werden. Verweist dort bei Bedarf auf die Beschreibung in diesem Kapitel, um Wiederholungen zu vermeiden.

- **Repository & Struktur:** Repository-Link siehe [Projektübersicht](#projektübersicht--zugänge). Code in `src/` (Seiten in `src/routes/`, Komponenten in `src/lib/components/`, Datenbankzugriff nur in `src/lib/server/`), Dokumentation in `docs/`: `plans/` (Pläne pro Arbeitspaket, Roadmap), `artefakte/` (Abgaben und Bilder aus Sketch und Decide, Mockup-Seiten), `screenshots/` (Prototyp), `ki-einsatz.md` (KI-Protokoll).
- **Issue-Management:** Bis zur Zwischenabgabe liefen die Arbeitspakete AP1–AP7 über freigegebene Pläne in [docs/plans/](docs/plans/). Für die Finalabgabe gibt es [GitHub-Issues](https://github.com/aakset/content-planner/issues) in vier [Meilensteinen](https://github.com/aakset/content-planner/milestones) (Doku & Organisation, Evaluation, Erweiterungen, Abgabe), mit den Labels `enhancement`, `documentation`, `evaluation` und `aakash` (Aufgaben, die nur ich erledigen kann). Commits verweisen auf die Issue-Nummer, z. B. «… (#1)». Die Gesamtplanung steht in [docs/plans/roadmap-finalabgabe.md](docs/plans/roadmap-finalabgabe.md).  
- **Commit-Praxis:** Kleine Commits mit kurzen deutschen Nachrichten, die sagen, was sich geändert hat (z. B. «Knopf «Weiter zu …» im Board und auf der Bearbeiten-Seite»). Vor jedem Commit laufen Typ-Prüfung und Build.

## 6. KI-Deklaration
Die folgende Deklaration ist verpflichtend und beschreibt den Einsatz von KI im Projekt.

> **Hinweis:** Dokumentiert den KI-Einsatz im gesamten Projekt, einschliesslich der Implementierung und eines allfälligen Einsatzes von KI-Agenten (Agentic Coding). Beschreibt die tatsächlich praktizierte Arbeitsweise. Falls keine KI eingesetzt wurde, gebt dies ausdrücklich an; die Unterkapitel 6.1–6.3 können dann entfallen.

### 6.1 KI-Tools
- **Eingesetzte Tools**: Claude (Chat, Modell Claude Opus 5.5) in der Ideenfindung für Recherche und Korrekturen und in den Phasen Sketch und Decide für Textentwürfe; Claude Code (Modell Claude Opus 5.5) als KI-Agent für die Implementierung und die Dokumentation, zuerst in der Desktop-App, ab 02.12.2026 als Erweiterung in VS Code. Keine weiteren KI-Tools.
- **Zweck & Umfang**: In der Ideenfindung wurde Claude für Recherche, Layout und sprachliche Korrekturen verwendet (Deklaration in [ideenfindung.pdf](docs/artefakte/ideenfindung.pdf)). In den Phasen Sketch und Decide hat Claude auf Basis meiner Angaben die Texte der Reflexion und der User Journey Map entworfen (Abgabe Skizzieren) und das Dokument zum UI-Prototyp überarbeitet und korrigiert (Abgabe Woche 10); bei den Skizzen für den UI-Prototyp hat Claude unterstützt, und die Flowcharts habe ich von Claude auf Vollständigkeit überprüfen lassen. Die Kapitel 1 bis 3.3 dieser README hat der Agent aus diesen beiden Abgaben zusammengestellt. In der Umsetzung hat der Agent den Code des Prototyps geschrieben (alle Dateien in `src/`, Konfiguration, Netlify-Anbindung), ihn geprüft (Typ-Prüfung, Build, eigene Tests per HTTP und im Browser), Commits erstellt und gepusht, die Pläne für die Arbeitspakete vorgeschlagen und die Dokumentation entworfen: [AGENTS.md](AGENTS.md), [docs/ki-einsatz.md](docs/ki-einsatz.md), [docs/plans/](docs/plans/) und in dieser README die Kapitel 3.4, 4.2.1, 5 und 6 sowie die Abgrenzung in Kapitel 2. Ebenso hat der Agent die Kapitel 3.5 und 4 (Texte aus den Plänen, dem Protokoll und meinen Entscheidungen), die User Stories ([docs/user-stories.md](docs/user-stories.md)), die Unit-Tests, die Unterlagen der Evaluation (Testplan, Aufgaben, Testfälle, Protokoll-Vorlage, Protokolle aus meinen Notizen, SUS-Rechnung, Auswertung), den KI-Durchgang TP4, die Prüfung mit Lighthouse, die GitHub-Issues und Meilensteine sowie einen ersten Entwurf für das Drehbuch des Videos entworfen. Diesen Entwurf habe ich nicht verwendet, sondern davon inspiriert einen eigenen Sprechtext geschrieben; zu diesem Sprechtext hat der Agent den Ablauf der Bildschirmaufnahme vorgeschlagen. Alle Screenshots in dieser README hat der Agent erstellt. Der Videoschnitt wurde mit Hilfe von KI gemacht (Claude mit einem selbst erstellten Skill); alle Inhalte des Videos (Bildschirmaufnahme, Tonspur und Hintergrundmusik) habe ich selbst erarbeitet bzw. erstellt.
- **Eigene Leistung (Abgrenzung):** Projektidee, Personas als Annahmen, Feedback aus dem Unterricht und die Entscheidungen zum Konzept (Teams mit Invite-Code, Laptop plus Handy-Version); die handgezeichneten Crazy 8s und Skizzen; das Mockup in Figma; die Flowcharts in draw.io (selbst erstellt und mit KI überprüft); Arbeitspakete und Umfang festgelegt; jeden Plan geprüft und freigegeben; alle Entscheidungen zu Design, Datenmodell, Umfang und sichtbaren Texten getroffen (insgesamt rund 20 Rückfragen des Agenten mit Optionen beantwortet); Datenbank (MongoDB Atlas) und Netlify eingerichtet; jedes Arbeitspaket im Browser getestet und abgenommen (einige Tests habe ich zuerst ausgelassen und später nachgeholt, siehe [Kap. 6.3](#63-reflexion)); Bildschirmaufnahme, Tonspur und Hintergrundmusik des Videos; Kapitel 6.3 (Reflexion) selbst geschrieben. Am Code habe ich selbst nichts geschrieben oder geändert; geprüft habe ich ihn über die Bedienung, mit den Abnahmetests im Browser am Ende jedes Arbeitspakets.

### 6.2 Vorgehen mit KI
- **Arbeitsablauf & Aufgabenverteilung:** Pro Arbeitspaket lief es gleich ab: (1) Der Agent schlägt einen kurzen Plan mit Schritten, sichtbaren Texten und Browser-Tests vor und stellt offene Fragen mit 2–3 Optionen und einer Empfehlung. (2) Ich beantworte die Fragen und gebe den Plan frei. (3) Der Agent setzt um, prüft nach jedem Schritt mit `npm run check` und `npm run build` und testet selbst (per HTTP-Anfragen, im Browser, mit kleinen Einzeltests für Datumsfunktionen). (4) Er committet und pusht. (5) Ich mache höchstens drei konkrete Tests im Browser und gebe das Paket ab. Der Agent durfte selbständig Code schreiben, Pakete installieren, Befehle ausführen, committen und pushen. Nicht erlaubt waren: die Datei `.env` lesen, Zugangsdaten in Dateien schreiben, über Design, Daten, Umfang oder Texte selbst entscheiden. Was nur ich tun konnte (Zugangsdaten in `.env`, Netlify, Freigabe in Atlas), hat der Agent als Schritt-für-Schritt-Anleitung geliefert.
- **Prompt-Vorgehen & Kontext:** Am Anfang stand ein ausführlicher Auftrag mit Projektbeschreibung, Stack, Umfang und Arbeitsregeln. Der Agent hat daraus [AGENTS.md](AGENTS.md) angelegt und laufend aktuell gehalten; diese Datei wird in jeder Sitzung automatisch geladen und ist der gemeinsame Kontext. Das Figma-Mockup lag als PDF im Repository. Danach waren die Aufträge kurz, z. B. «AP5 freigeben» oder eine Auswahl bei einer Rückfrage; bei Problemen habe ich Fehlermeldungen aus meinem Terminal weitergegeben (ohne Zugangsdaten).
- **Konfiguration & Werkzeuge:**
  - [AGENTS.md](AGENTS.md): Projektinfos und Arbeitsregeln für den Agenten; [CLAUDE.md](CLAUDE.md) verweist darauf.
  - [.claude/settings.json](.claude/settings.json): Sperre `Read(./.env)` und `Read(./.env.*)`.
  - [docs/plans/](docs/plans/) und [docs/ki-einsatz.md](docs/ki-einsatz.md): freigegebene Pläne und Protokoll.
  - Werkzeuge des Agenten: Terminal (npm, git, curl, GitHub CLI `gh` für Issues und Meilensteine), Browser-Fenster der Desktop-App für Klicktests und Bildschirmfotos, Chrome im Headless-Modus für die Screenshots.
- **Prüfung & Überarbeitung:**
  - Automatisch nach jedem Schritt: `svelte-check` (Typen) und Produktions-Build.
  - Automatisierte Unit-Tests (seit AP15): `npm test` führt 95 Tests für Datumsrechnung, Prüfregeln, Toast, Status, Kategorien, vergessene Posts, Profilbild-Prüfung, Rücksprung-Adressen und Passwort-Hash aus ([Kap. 4.2.2](#422-automatisierte-tests-mit-vitest)).
  - Tests durch den Agenten: alle Fehlerfälle der Formulare, Speichern, Löschen, ungültige IDs, Handybreite; für die Datums- und Wochenfunktionen 20 Einzeltests mit Grenzfällen (Jahreswechsel, Woche 53, Sommerzeit). Diese Tests fanden einen Fehler in der Begrüssung, bevor er sichtbar wurde.
  - Meine Abnahme: konkrete Browser-Tests pro Paket, bis AP9 auf Netlify, danach lokal. Nicht alle habe ich sofort gemacht; ausgelassene Tests habe ich teilweise später nachgeholt. Der Agent hat danach in der Datenbank nachgesehen, ob die Tests Spuren hinterlassen haben, und zweimal nachgefragt, als das nicht der Fall war.
  - Fehler, die passiert sind, stehen offen im [Protokoll](docs/ki-einsatz.md#nicht-gut-gelaufen--korrigiert), z. B.: AP1 wurde zu früh als bestanden eingetragen; ein Testskript hat eine Test-Idee von mir überschrieben; ein Plan nahm eine veraltete SvelteKit-Schnittstelle an (vom Agenten beim Umsetzen im installierten Paket nachgeprüft und korrigiert).
  - Evaluation: Der Agent hat die Testunterlagen entworfen (Texte im Code nachgeprüft), meine Notizen in Protokolle übertragen, den SUS gerechnet und Schweregrade nur vorgeschlagen; die Tests mit echten Personen habe ich selbst geleitet. Zusätzlich hat die KI die Aufgaben einmal in einer vorgegebenen Rolle durchgeklickt ([KI-Durchgang TP4](docs/evaluation/protokolle/TP4-ki.md)). Dieser Durchgang ist als Simulation gekennzeichnet, zählt in keiner Kennzahl und liefert nur Befunde, die im Code nachgeprüft wurden.
  - Urheberrecht/Quellen: Es wurden keine fremden Inhalte übernommen ausser den Open-Source-Bibliotheken und Schriften (siehe [Kapitel 7](#7-anhang-optional)); das Favicon und die Hintergrundmusik im Video sind eigene Werke.

### 6.3 Reflexion
- **Nutzen:** Insgesamt bin ich mit dem Ergebnis sehr zufrieden. Ich habe mein Ziel erreicht und ein Tool gebaut, das ich auch privat gerne nutze. Als Künstler und Produzent bin ich viel auf Social Media unterwegs. Posts zu Releases, Radio- und Fernsehauftritten muss ich gezielt veröffentlichen und oft weit im Voraus planen. Mit dem Tool kann ich meine Managerin und meine kleine Crew einfach einbeziehen. Die KI hat mir bei der Umsetzung viel Zeit und Arbeit gespart, sodass ich die Idee weiter ausbauen konnte. Gerne hätte ich auch die Wireframes mit KI erstellt, da mich das Design nur begrenzt inspiriert.
- **Grenzen:** Das Wissen der KI zu SvelteKit 3 war veraltet: Der Plan für AP1 ging von einer Schnittstelle aus, die es so nicht mehr gibt. Ein Plan der KI kann also überzeugend klingen und trotzdem auf falschen Annahmen beruhen. Auch die Schriftnamen konnte sie nicht aus dem Mockup-PDF lesen. Zudem setzte ich einen KI-Agenten als Testperson ein (TP4), weil es mich wundernahm, wie er das Tool interpretieren würde. Er fand Fehler im Code, lieferte aber keine echten Reaktionen. Für technische Fehler war dieser Durchgang nützlich, menschliche Testpersonen ersetzt er nicht.
- **Risiken und Qualitätssicherung:** Das grösste Risiko war meine eigene Bequemlichkeit. Ich fühlte mich schnell sicher, las nicht mehr alle Ausgaben, liess Tests aus und klickte einfach auf «OK» oder «Weiter». Das habe ich später bereut, denn ich musste zurückgehen, Tests nachholen und vieles nochmals genau lesen. Die Zeit, die ich vermeintlich gespart hatte, holte mich so wieder ein. Konkret wurde AP1 zu früh als «bestanden» eingetragen, und in AP4 überschrieb ein Test meine echten Daten. Ein Diagnose-Skript hätte ausserdem die `.env`-Sperre umgangen, und TP3 stand in den Rohdaten zuerst als «simuliert».
- **Lernertrag:** Das Projekt war eines der ersten im Studium, in dem wir KI frei nutzen durften. Ich habe gelernt, wie man ein Tool von Anfang bis Schluss mit KI entwickelt, wo ihre Stärken und Schwächen liegen und wie man iterative Feedback-Loops aufbaut. In einem realen Szenario könnte die KI aus meiner Sicht einen Teil des Tech-Teams ersetzen. Während sie das Tool ausbaut, hätte ich mehr Zeit für Sales und Marketing. Die Erfahrungen aus AP1 und AP4 zeigen mir aber, dass die Kontrolle beim Menschen bleiben muss.
- **Ausblick:** Bei einem Neustart würde ich mehr Zeit in die Ausarbeitung der Idee stecken. Das Produkt wurde zwar genau das, was ich wollte, doch unterwegs merkte ich an einigen Stellen, dass ich das Tool anfangs nicht als Ganzes durchdacht hatte. Vor allem bei UX und UI war ich dadurch im Rückstand. Künftig würde ich diese Fragen klären, bevor die KI mit der Umsetzung beginnt. Während des Projekts erhielt Claude zudem ein grösseres Update, das neue Arbeitsweisen ermöglicht. Diese möchte ich in einem nächsten Projekt testen.

## 7. Anhang [Optional]

> **Hinweis zu Quellen und Urheberrecht:** Bei Verwendung fremder Inhalte (z. B. Code, Texte, Bilder, Icons, Vorlagen oder Modelle) sind die Quellen und die geltenden Lizenzen bzw. Nutzungsbedingungen anzugeben und einzuhalten. Diese Angaben sind verpflichtend, auch wenn der Anhang weggelassen wird. Sie können alternativ an den betreffenden Stellen der Dokumentation oder in einer verlinkten Quellenübersicht im Repository stehen. Erforderliche Hinweise direkt im Code oder bei verwendeten Inhalten bleiben zusätzlich bestehen.

- **Quellen:**

  | Inhalt | Quelle | Lizenz |
  |---|---|---|
  | SvelteKit 3.4, Svelte 5, Vite, `@sveltejs/adapter-netlify`, `@sveltejs/vite-plugin-svelte`, `svelte-check` | https://svelte.dev, https://vite.dev | MIT |
  | MongoDB Node-Treiber `mongodb` 7.9 | https://github.com/mongodb/node-mongodb-native | Apache-2.0 |
  | Vitest 5 (nur für die Unit-Tests, `npm test`) | https://vitest.dev | MIT |
  | Lighthouse 12 (einmalig über `npx`, nicht Teil des Projekts; Berichte in [docs/lighthouse/](docs/lighthouse/)) | https://github.com/GoogleChrome/lighthouse | Apache-2.0 |
  | TypeScript (nur für die Typ-Prüfung) | https://www.typescriptlang.org | Apache-2.0 |
  | `@types/node` (nur Typen) | https://github.com/DefinitelyTyped/DefinitelyTyped | MIT |
  | Schrift «Days One» (Jovanny Lemonad) | https://fonts.google.com/specimen/Days+One, Dateien in [static/fonts/](static/fonts/) | SIL Open Font License 1.1 ([OFL-DaysOne.txt](static/fonts/OFL-DaysOne.txt)) |
  | Schrift «Basic» (Sorkin Type) | https://fonts.google.com/specimen/Basic, Dateien in [static/fonts/](static/fonts/) | SIL Open Font License 1.1 ([OFL-Basic.txt](static/fonts/OFL-Basic.txt)) |
  | Favicon (Kalenderblatt mit «P») | eigene Gestaltung, [src/lib/assets/favicon.svg](src/lib/assets/favicon.svg), seit AP13 (vorher Svelte-Logo der Projektvorlage) | eigenes Werk |
  | Profilbilder auf den Screenshots | eigene, mit einem Skript erzeugte Silhouetten | eigenes Werk |
  | README-Struktur | Vorlage aus Moodle, Modul Prototyping (ZHAW) | – |
  | Recherche in Kap. 3.1 (Preise und Funktionen, abgerufen am 10.11.2026) | buffer.com/pricing; support.buffer.com/article/643-how-many-posts-can-i-schedule-in-advance; blog.hootsuite.com/how-to-schedule-facebook-posts; socialbu.com/blog/later-pricing; planable.io/pricing; socialrails.com/blog/planable-pricing | Zitiert, keine Inhalte übernommen |

- **Testskript & Materialien:** [Testplan](docs/evaluation/README.md), [Aufgabenblatt](docs/evaluation/aufgaben.pdf), [Testfälle](docs/evaluation/testfaelle.pdf), [SUS-Fragebogen](docs/evaluation/sus.pdf), [Protokoll-Vorlage](docs/evaluation/protokoll-vorlage.md), [Auswertungsformular](docs/evaluation/auswertungsformular.pdf)  
- **Rohdaten/Auswertung:** [Notizen der Tests](docs/evaluation/protokolle/eingabe.md), Protokolle [TP1](docs/evaluation/protokolle/TP1.md), [TP2](docs/evaluation/protokolle/TP2.md) und [TP3](docs/evaluation/protokolle/TP3.md), getrennt gekennzeichnet der [KI-Durchgang TP4](docs/evaluation/protokolle/TP4-ki.md), SUS-Bögen [TP1](docs/evaluation/protokolle/TP1-sus.pdf) und [TP2](docs/evaluation/protokolle/TP2-sus.pdf), [Auswertung mit Issue Map](docs/evaluation/auswertung.md)  
