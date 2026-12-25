# User Stories – Content-Planer

_[TODO Aakash: Stories prüfen, v. a. ob sie Lea und Oliver so treffen, wie du sie gemeint hast]_

## Methode

Die Anforderungen sind als **User Stories** nach dem Muster «Als … möchte ich …, damit …» formuliert (Requirements Engineering). Jede Story hat:

- **Akzeptanzkriterien** im Format *Gegeben / Wenn / Dann*: Sie legen fest, wann die Story erfüllt ist, und sind so formuliert, dass man sie prüfen kann.
- eine **Priorität** nach MoSCoW: *Must* (ohne geht der Hauptworkflow nicht), *Should* (wichtig, aber nicht zwingend), *Could* (nützlich, wenn Zeit bleibt).
- einen **Stand** mit **Rückverfolgung**: Arbeitspaket und Issue, Codestelle und Nachweis (automatisierter Test mit `npm test` oder dokumentierte Prüfung im [KI-Protokoll](ki-einsatz.md)).

**Quellen:** die Proto-Personas Lea und Oliver, die User Journey Map mit ihren Risiken und Mitigationen ([Skizzieren](artefakte/skizzieren.pdf)), das Mockup und die Workflows ([UI-Prototyp Woche 10](artefakte/ui-prototyp-woche10.pdf)).

**Ehrlich zum Zeitpunkt:** Die Stories wurden in AP15 nachträglich aus diesen Artefakten und den freigegebenen Entscheidungen formuliert. Vorher stand die Planung in den Arbeitspaket-Plänen ([docs/plans/](plans/)). Die Stories machen nachvollziehbar, welche Anforderung wo umgesetzt und wie sie geprüft ist. Sie sind die Grundlage für die Aufgaben der Evaluation, und die nicht umgesetzten Stories zeigen den nächsten Ausbau.

**Rollen:** *Lea* (Lernende, betreut ehrenamtlich den Instagram-Account ihres Turnvereins, wenig Zeit), *Oliver* (Branding Head in einem KMU, bekommt Ideen von vielen Mitarbeitenden), *Team-Admin* (hat das Team erstellt), *Mitglied*.

## Übersicht

| ID | Story (kurz) | Priorität | Stand |
|---|---|---|---|
| US-01 | Konto erstellen | Must | umgesetzt (AP11) |
| US-02 | Anmelden und abmelden | Must | umgesetzt (AP11) |
| US-03 | Team erstellen und Leute einladen | Must | umgesetzt (AP11) |
| US-04 | Mit Code einem Team beitreten | Must | umgesetzt (AP11) |
| US-05 | Nur die Daten des eigenen Teams sehen | Must | umgesetzt (AP11) |
| US-06 | Passwort zurücksetzen | Could | nicht umgesetzt |
| US-07 | Idee in Sekunden notieren | Must | umgesetzt (AP3) |
| US-08 | Alle Ideen an einem Ort sehen | Must | umgesetzt (AP3, AP5) |
| US-09 | Idee unterwegs am Handy notieren | Should | teilweise |
| US-10 | Idee mit Blick auf die Woche einplanen | Must | umgesetzt (AP4, AP9) |
| US-11 | Zuständige Person festlegen | Must | umgesetzt (AP4, AP11) |
| US-12 | Einplanen rückgängig machen | Should | umgesetzt (AP9) |
| US-13 | Post bearbeiten und löschen | Should | umgesetzt (AP4) |
| US-14 | Hinweis, wenn ein Tag schon belegt ist | Could | nicht umgesetzt |
| US-15 | Die Woche auf einen Blick sehen | Must | umgesetzt (AP5) |
| US-16 | Woche wechseln | Should | umgesetzt (AP5) |
| US-17 | Meine Aufgaben diese und nächste Woche | Could | nicht umgesetzt |
| US-18 | Status mit einem Klick weiterschalten | Must | umgesetzt (AP6) |
| US-19 | Status per Drag & Drop ändern | Should | umgesetzt (AP10) |
| US-20 | Statuswechsel rückgängig machen | Should | umgesetzt (AP9, AP10) |
| US-21 | Vergessene Posts hervorheben | Could | umgesetzt (AP13) |
| US-22 | Eigene Kategorien fürs Team anlegen | Should | umgesetzt (AP16) |
| US-23 | Als neues Team wissen, was zu tun ist | Should | umgesetzt (AP17) |
| US-24 | Bis zu 3 Kategorien pro Post wählen | Should | umgesetzt (AP13, aus der Evaluation) |
| US-25 | Eigenes Profil mit Rolle und Bild | Could | umgesetzt (AP13, aus der Evaluation) |

**Stand:** 21 umgesetzt, 1 teilweise, 3 nicht umgesetzt. Alle *Must*-Stories sind umgesetzt.

---

## Epic 1 – Konto und Team

### US-01 Konto erstellen · Must · umgesetzt
**Als** Lea **möchte ich** mit Name, E-Mail und Passwort ein Konto erstellen, **damit** ich mit meinem Team am selben Plan arbeiten kann.

- Gegeben ich habe kein Konto, wenn ich Name, eine gültige E-Mail-Adresse und ein Passwort mit mindestens 8 Zeichen eingebe, dann bin ich angemeldet und sehe «Team wählen».
- Wenn es die E-Mail-Adresse schon gibt (auch anders geschrieben, z. B. gross), dann erscheint «Diese E-Mail-Adresse hat schon ein Konto.».
- Gegeben ich bin auf «Anmelden», dann ist «Konto erstellen» ein eigener Knopf unter «Anmelden»; melde ich mich ohne Konto an, nennt die Fehlermeldung den Weg «Noch kein Konto? Konto erstellen» (Evaluation I-7).
- Wenn ein Feld fehlt oder ungültig ist, dann erscheint die Meldung beim Feld, und Name und E-Mail bleiben stehen.
- Das Passwort wird nie im Klartext gespeichert.

**Nachweis:** [registrieren](../src/routes/registrieren/+page.server.js), [passwort.js](../src/lib/server/passwort.js) · Tests `pruefeKonto` in [pruefung.test.js](../src/lib/server/pruefung.test.js), [passwort.test.js](../src/lib/server/passwort.test.js) · Prüfungen AP11 · Issue #7

### US-02 Anmelden und abmelden · Must · umgesetzt
**Als** Mitglied **möchte ich** mich anmelden und wieder abmelden, **damit** niemand ohne mich auf die Daten meines Teams zugreift.

- Gegeben ich bin nicht angemeldet, wenn ich eine Seite der App öffne, dann lande ich bei «Anmelden».
- Wenn E-Mail oder Passwort falsch sind, dann erscheint «E-Mail oder Passwort stimmt nicht.» (gleiche Meldung für beides).
- Wenn ich mich abmelde, dann gilt meine Sitzung nicht mehr, und ich sehe «Du bist abgemeldet.».

**Nachweis:** [hooks.server.js](../src/hooks.server.js), [login](../src/routes/login/+page.server.js), [abmelden](../src/routes/abmelden/+page.server.js) · Test «abgemeldet» in [toast.test.js](../src/lib/toast.test.js) · Prüfungen AP11 · Issue #7

### US-03 Team erstellen und Leute einladen · Must · umgesetzt
**Als** Oliver **möchte ich** ein Team für meine Firma erstellen und andere mit einem Code einladen, **damit** ich nicht jede Person einzeln hinzufügen muss.

- Gegeben ich habe noch kein Team, wenn ich einen Teamnamen eingebe und «Erstellen» klicke, dann bin ich Admin des neuen Teams.
- Gegeben ich bin Admin, dann sehe ich auf der Team-Seite den Einladungscode. Mitglieder sehen ihn nicht.
- Wenn der Teamname leer ist, dann erscheint «Gib einen Teamnamen ein.».

**Nachweis:** [team/beitreten](../src/routes/team/beitreten/+page.server.js) (Action `erstellen`), [team](../src/routes/team/+page.server.js) · Prüfungen AP11 · Issue #7

### US-04 Mit Code einem Team beitreten · Must · umgesetzt
**Als** Lea **möchte ich** mit dem Code von meinem Team-Admin beitreten, **damit** ich schnell im Team des Vereins bin und alles sehe (User Journey, Schritt 1).

- Gegeben ich habe einen gültigen Code, wenn ich ihn eingebe (gross oder klein geschrieben), dann bin ich Mitglied und sehe das Dashboard des Teams mit «Willkommen im Team …».
- Wenn der Code nicht existiert, dann erscheint «Diesen Einladungscode gibt es nicht. Noch kein Team? Erstelle rechts ein neues.» (Risiko aus der User Journey: Code falsch eingegeben; Hinweis auf «Neues Team erstellen» seit S-7).

**Nachweis:** [team/beitreten](../src/routes/team/beitreten/+page.server.js) (Action `beitreten`) · Test «Willkommen» in [toast.test.js](../src/lib/toast.test.js) · Prüfungen AP11 · Issue #7

### US-05 Nur die Daten des eigenen Teams sehen · Must · umgesetzt
**Als** Team-Admin **möchte ich**, dass andere Teams unsere Posts nicht sehen und nicht ändern können, **damit** die Planung des Vereins intern bleibt.

- Gegeben ich bin in Team A, dann sehe ich in Dashboard und Board nur Posts von Team A.
- Wenn ich die Adresse eines Posts von Team B aufrufe, dann erscheint «Diesen Post gibt es nicht.»; Ziehen, Speichern und Löschen fremder Posts haben keine Wirkung.
- «Zuständig» bietet nur Mitglieder des eigenen Teams an, und der Server lehnt andere ab.

**Nachweis:** [posts.js](../src/lib/server/posts.js) (jede Abfrage mit `teamId`) · Test «zuständig kann nur ein Mitglied des eigenen Teams sein» in [pruefung.test.js](../src/lib/server/pruefung.test.js) · Prüfungen AP11 mit zwei Teams · Issue #7

### US-06 Passwort zurücksetzen · Could · nicht umgesetzt
**Als** Mitglied **möchte ich** ein vergessenes Passwort zurücksetzen, **damit** ich nicht aus meinem Team ausgesperrt bin.

Nicht umgesetzt, weil es E-Mail-Versand bräuchte; siehe README Kap. 2 «Abgrenzung».

### US-25 Eigenes Profil mit Rolle und Bild · Could · umgesetzt
**Als** Mitglied **möchte ich** meinen Namen, meine Farbe, meine Rolle im Team und ein Profilbild festlegen, **damit** alle auf einen Blick sehen, wer einen Post übernimmt und wofür ich zuständig bin. _(Wunsch beider Testpersonen, Evaluation I-6)_

- Gegeben ich bin unter «Team & Einstellungen», wenn ich Name, Farbe und «Rolle im Team» ändere und «Profil speichern» klicke, dann erscheint «Profil gespeichert.», und die Mitgliederliste zeigt die Rolle unter meinem Namen.
- Wenn der Name leer oder länger als 60 Zeichen ist, die Rolle länger als 40 Zeichen ist oder die Farbe nicht aus der Liste stammt, dann erscheint die Meldung beim Feld.
- Gegeben ich wähle ein Foto, dann wird es im Browser quadratisch auf 256 × 256 Pixel verkleinert und als Vorschau gezeigt; nach «Bild hochladen» zeigen alle Avatare (Seitenleiste, Karten, Wochenplan) das Bild.
- Der Server nimmt nur JPG, PNG und WebP bis 300 KB an und erkennt das Format am Inhalt der Datei, nicht am Namen.
- Das Bild sehen nur Mitglieder des eigenen Teams; «Profilbild entfernen» zeigt wieder die Initialen.

**Nachweis:** [team](../src/routes/team/+page.server.js) (Actions `profil`, `bild`, `bildEntfernen`), [profilbild/[id]](../src/routes/profilbild/[id]/+server.js), [konten.js](../src/lib/server/konten.js), [Avatar](../src/lib/components/Avatar.svelte) · Tests `pruefeProfil`, «bildTyp und pruefeBild» in [pruefung.test.js](../src/lib/server/pruefung.test.js) · Prüfungen AP13 · Issue #6

---

## Epic 2 – Ideen sammeln

### US-07 Idee in Sekunden notieren · Must · umgesetzt
**Als** Lea **möchte ich** eine Idee mit wenigen Angaben festhalten, **damit** sie nicht in meinen Handy-Notizen vergessen geht (Frustpunkt von Lea).

- Gegeben ich bin angemeldet, wenn ich «+ Idee notieren» klicke, dann öffnet sich ein Fenster über der aktuellen Seite; nach dem Speichern bleibe ich auf dieser Seite, die Idee steht im Board unter «Ideen», und der Toast meldet «Idee notiert.».
- Die Kategorie wähle ich aus 16 Standard-Kategorien oder den eigenen des Teams (farbige Chips).
- Nur Titel und Kategorie sind Pflicht; die Notiz ist optional (Mitigation aus der User Journey: «Nur wenige Pflichtfelder»).
- «Von» und das Datum setzt die App selbst.
- Wenn der Titel fehlt, dann erscheint «Gib einen Titel ein.».

**Nachweis:** [ideen/neu](../src/routes/ideen/neu/+page.server.js) · Tests `pruefeIdee` in [pruefung.test.js](../src/lib/server/pruefung.test.js), «Idee notiert.» in [toast.test.js](../src/lib/toast.test.js) · Prüfungen AP3

### US-08 Alle Ideen an einem Ort sehen · Must · umgesetzt
**Als** Oliver **möchte ich** alle Ideen des Teams an einem Ort sehen, **damit** gute Ideen nicht im Chat untergehen (Frustpunkt von Oliver).

- Gegeben es gibt Ideen, dann zeigt das Board alle Ideen des Teams, die neueste zuerst, mit Kategorie, «von» und Datum.
- Das Dashboard zeigt in der Ideen-Ablage die drei neuesten und führt mit «Alle … Ideen ansehen» zum Board.

**Nachweis:** [board](../src/routes/board/+page.server.js), [+page.server.js](../src/routes/+page.server.js) · Test `erstelltText` in [datum.test.js](../src/lib/datum.test.js) · Prüfungen AP3, AP5

### US-09 Idee unterwegs am Handy notieren · Should · teilweise
**Als** Lea **möchte ich** eine Idee im Training am Handy notieren, **damit** ich sie festhalte, solange ich sie im Kopf habe (User Journey, Schritt 2).

- Umgesetzt: Alle Seiten funktionieren auf schmalen Bildschirmen (ab 375 px, ohne seitliches Scrollen), auch «Idee notieren».
- Nicht umgesetzt: eine eigene, schlanke Handy-Version nur zum Notieren (Quick-Note aus den Skizzen); siehe README Kap. 2 «Abgrenzung».

**Nachweis:** Prüfungen in Handybreite (AP2–AP11, KI-Protokoll)

### US-22 Eigene Kategorien fürs Team anlegen · Should · umgesetzt
**Als** Lea **möchte ich** beim Notieren eine eigene Kategorie anlegen (z. B. «Trainingslager»), **damit** die Ideen so geordnet sind, wie unser Verein arbeitet.

- Gegeben ich notiere eine Idee, wenn ich unter «+ Neue Kategorie» einen Namen eingebe, dann wird die Idee mit dieser Kategorie gespeichert, und alle im Team bekommen sie danach angeboten.
- Wenn es den Namen schon gibt (gross oder klein geschrieben), dann wird die bestehende Kategorie verwendet, ohne Doublette.
- Jede Kategorie hat eine Farbe; die Karten zeigen sie als Etikett.
- Gegeben ich bin Admin, dann kann ich selbst hinzugefügte Kategorien auf der Team-Seite entfernen; Standard-Kategorien bleiben, Posts behalten ihre Kategorie.

**Nachweis:** [kategorien.js](../src/lib/server/kategorien.js), [KategorieAuswahl](../src/lib/components/KategorieAuswahl.svelte), [team](../src/routes/team/+page.server.js) · Tests «Kategorien» in [config.test.js](../src/lib/config.test.js), `kategorieAusFormular`, `pruefeKategorieName` in [pruefung.test.js](../src/lib/server/pruefung.test.js) · Prüfungen AP16 · Issue #16

### US-23 Als neues Team wissen, was zu tun ist · Should · umgesetzt
**Als** Oliver **möchte ich** nach dem Erstellen eines Teams sehen, was als Nächstes zu tun ist, **damit** wir ohne Anleitung starten können.

- Gegeben unser Team ist neu, dann zeigt das Dashboard «Erste Schritte»: Idee notieren, Idee einplanen, Team einladen.
- Wenn ein Schritt erledigt ist, dann ist er abgehakt («1 von 3 erledigt»); sind alle drei erledigt, verschwindet die Karte.
- Leere Bereiche (Ideen-Ablage, Board-Spalten) sagen, was hierher gehört, und bieten den passenden Knopf an; der Admin kann den Einladungscode mit einem Klick kopieren.

**Nachweis:** [ErsteSchritte.svelte](../src/lib/components/ErsteSchritte.svelte), [+page.server.js](../src/routes/+page.server.js) · Prüfungen AP17 · Issue #17

### US-24 Bis zu 3 Kategorien pro Post wählen · Should · umgesetzt
**Als** Lea **möchte ich** einer Idee bis zu drei Kategorien geben (z. B. «Trend & Challenge» und «Behind the Scenes»), **damit** ein Post, der zu mehreren Themen passt, überall richtig einsortiert ist. _(Wunsch beider Testpersonen, Evaluation I-5)_

- Gegeben ich notiere oder bearbeite einen Post, dann kann ich mehrere Kategorien ankreuzen; die Überschrift zeigt «Kategorien (n von höchstens 3)».
- Wenn drei gewählt sind, dann sind die übrigen gesperrt; eine neu eingetippte Kategorie zählt mit.
- Wenn keine oder mehr als drei Kategorien ankommen (z. B. ohne JavaScript), dann erscheint «Wähle mindestens eine Kategorie.» bzw. «Wähle höchstens 3 Kategorien.».
- Die Karten im Board zeigen alle Etiketten, das Wochenraster das erste und «+N».
- Posts von vorher (eine Kategorie) werden weiter angezeigt und von `npm run testdaten` auf die Liste umgestellt.

**Nachweis:** [pruefung.js](../src/lib/server/pruefung.js) (`kategorienAusFeld`, `pruefeIdee`, `kategorieAusFormular`), [KategorieAuswahl](../src/lib/components/KategorieAuswahl.svelte), [KategorieEtiketten](../src/lib/components/KategorieEtiketten.svelte), [posts.js](../src/lib/server/posts.js) · Tests «mehrere Kategorien» in [pruefung.test.js](../src/lib/server/pruefung.test.js) · Prüfungen AP13 · Issue #6

---

## Epic 3 – Einplanen

### US-10 Idee mit Blick auf die Woche einplanen · Must · umgesetzt
**Als** Lea **möchte ich** aus einer Idee einen Post mit Datum, Uhrzeit, zuständiger Person und Plattform machen und dabei die Woche sehen, **damit** ich weiss, wo noch Platz ist (User Journey, Schritt 3).

- Gegeben ich klicke bei einer Idee auf «Einplanen», dann öffnet sich das Panel an Stelle der Ideen-Ablage, und die Woche bleibt sichtbar.
- Wenn ich ein Datum der angezeigten Woche wähle, dann zeigt «Post landet hier» den Tag.
- Wenn ich im Raster bei einem Tag auf «Hier einplanen» klicke, dann steht dieses Datum im Panel, und der Cursor springt zur Uhrzeit (seit S-1/S-6, nur mit JavaScript).
- Das Panel zeigt die Notiz der Idee (seit S-6).
- Wenn ich «Post einplanen» klicke, dann springt das Dashboard in die Woche des Posts, und der Toast meldet z. B. «Post eingeplant für Fr, 4. Dez, 17:00».
- Wenn Datum, Uhrzeit, Person oder Plattform fehlen, dann bleibt das Panel offen, mit der Meldung beim Feld.

**Nachweis:** [EinplanenPanel.svelte](../src/lib/components/EinplanenPanel.svelte), [+page.server.js](../src/routes/+page.server.js) (Action `einplanen`) · Tests `pruefePost` in [pruefung.test.js](../src/lib/server/pruefung.test.js), «nach dem Einplanen» in [toast.test.js](../src/lib/toast.test.js) · Prüfungen AP4, AP9 · Issue #2

### US-11 Zuständige Person festlegen · Must · umgesetzt
**Als** Oliver **möchte ich** festlegen, wer einen Post umsetzt, **damit** klar ist, wer was macht.

- Gegeben ich plane eine Idee ein, dann ist «Zuständig» mit mir vorausgefüllt (Mitigation aus der User Journey: «Person vergessen»).
- Zur Auswahl stehen nur die Mitglieder meines Teams.
- Im Wochenraster und im Board zeigt ein Avatar mit Initialen, wer zuständig ist.

**Nachweis:** [EinplanenPanel.svelte](../src/lib/components/EinplanenPanel.svelte), [+layout.server.js](../src/routes/+layout.server.js) · Tests `initialen`, `findePerson` in [config.test.js](../src/lib/config.test.js) · Prüfungen AP4, AP11

### US-12 Einplanen rückgängig machen · Should · umgesetzt
**Als** Lea **möchte ich** ein versehentliches Einplanen mit einem Klick zurücknehmen, **damit** ein Fehlklick keine Arbeit macht.

- Gegeben ich habe gerade eingeplant, wenn ich im Toast «Rückgängig» klicke, dann ist der Post wieder eine Idee in der Ablage, ohne Datum, Uhrzeit, Person und Plattform.
- Wenn ich ein zweites Mal klicke oder der Post inzwischen geändert wurde, dann wird nichts doppelt zurückgesetzt, und es erscheint «Das konnte nicht rückgängig gemacht werden …».

**Nachweis:** [+page.server.js](../src/routes/+page.server.js) (Action `rueckgaengig`) · Tests «schon rückgängig gemacht» in [toast.test.js](../src/lib/toast.test.js) · Prüfungen AP9 · Issue #2

### US-13 Post bearbeiten und löschen · Should · umgesetzt
**Als** Mitglied **möchte ich** einen eingeplanten Post ändern oder löschen, **damit** der Plan aktuell bleibt.

- Gegeben ich öffne einen Post, dann kann ich alle Angaben inklusive Kategorie und Notiz ändern und speichern («Post gespeichert.»).
- Auch eine Idee lässt sich über ihren Titel öffnen, ändern oder löschen (seit 25.12.2026; vorher hatte die Ideen-Karte nur «Einplanen»).
- Wenn ich «Löschen» klicke, dann fragt die App nach, und erst danach ist der Post weg («Post gelöscht.»).
- Wenn ich etwas geändert, aber nicht gespeichert habe und die Seite verlasse, dann fragt die App «Deine Änderungen sind noch nicht gespeichert. Seite trotzdem verlassen?» (beim Schliessen oder Neuladen fragt der Browser); «Abbrechen» verwirft ohne Rückfrage (seit S-2).

**Nachweis:** [posts/[id]](../src/routes/posts/%5Bid%5D/+page.server.js), Warnung in [+page.svelte](../src/routes/posts/%5Bid%5D/+page.svelte) (`beforeNavigate`) · Tests `pruefePost` in [pruefung.test.js](../src/lib/server/pruefung.test.js) · Prüfungen AP4, Klicktest S-2 (19 Prüfpunkte)

### US-14 Hinweis, wenn ein Tag schon belegt ist · Could · nicht umgesetzt
**Als** Lea **möchte ich** beim Einplanen sehen, dass am gewählten Tag schon ein Post geplant ist, **damit** nicht zwei Posts am selben Tag erscheinen (Risiko und Mitigation aus der User Journey, Schritt 3).

Teilweise abgedeckt: Das Wochenraster neben dem Panel zeigt belegte Tage. Ein ausdrücklicher Hinweis fehlt; siehe README Kap. 2 «Abgrenzung».

---

## Epic 4 – Wochenübersicht

### US-15 Die Woche auf einen Blick sehen · Must · umgesetzt
**Als** Lea **möchte ich** beim Öffnen sehen, was diese Woche geplant ist, **damit** ich nicht erst kurz vor einem Event merke, dass nichts vorbereitet ist (Frustpunkt von Lea).

- Gegeben ich öffne das Dashboard, dann sehe ich Montag bis Sonntag der aktuellen Woche (in Schweizer Zeit) mit allen eingeplanten Posts, heute hervorgehoben.
- Jeder Post zeigt Uhrzeit (seit S-4), Plattform, Titel, zuständige Person und Status.
- Die Begrüssung nennt, wie viele Posts diese Woche geplant und in Arbeit sind und wie viele Ideen in der Ablage liegen.

**Nachweis:** [+page.server.js](../src/routes/+page.server.js), [WochenTag](../src/lib/components/WochenTag.svelte), [WochenPost](../src/lib/components/WochenPost.svelte) · Tests `heuteText`, `montagDerWoche`, `tageDerWoche`, `gruss` in [datum.test.js](../src/lib/datum.test.js) · Prüfungen AP5

### US-16 Woche wechseln · Should · umgesetzt
**Als** Oliver **möchte ich** vor- und zurückblättern, **damit** ich auch die nächste Woche vorbereiten kann.

- Gegeben ich bin im Dashboard, wenn ich «Nächste Woche ›» oder «‹ Vorherige Woche» klicke, dann sehe ich die andere Woche mit Kalenderwoche und Datum im Titel, z. B. «KW 49 · 30. Nov – 6. Dez».
- Ausserhalb der aktuellen Woche führt «Zur aktuellen Woche» zurück.
- Auch über den Jahreswechsel und in Jahren mit 53 Kalenderwochen stimmen Titel und Tage.

**Nachweis:** [+page.svelte](../src/routes/+page.svelte) · Tests `kalenderwoche`, `wochenTitel`, `tageVerschieben` in [datum.test.js](../src/lib/datum.test.js) · Prüfungen AP5

### US-17 Meine Aufgaben diese und nächste Woche · Could · nicht umgesetzt
**Als** Mitglied **möchte ich** eine Liste der Posts sehen, für die ich zuständig bin, **damit** ich meine Aufgaben nicht im ganzen Plan suchen muss (Mockup S. 3: «Für dich diese/nächste Woche»).

Nicht umgesetzt; siehe README Kap. 2 «Abgrenzung».

---

## Epic 5 – Status verfolgen

### US-18 Status mit einem Klick weiterschalten · Must · umgesetzt
**Als** Lea **möchte ich** einen Post nach dem Posten mit einem Klick auf «Veröffentlicht» setzen, **damit** die Übersicht stimmt (User Journey, Schritt 4; Risiko «Status wird nicht nachgeführt»).

- Gegeben ein Post ist «In Arbeit» oder «Geplant», dann zeigt seine Karte im Board «Weiter zu …» mit dem nächsten Status.
- Wenn ich klicke, dann steht der Post in der nächsten Spalte, und der Toast meldet «Status geändert: …».
- Ideen haben stattdessen «Einplanen», veröffentlichte Posts keinen Knopf.
- Ein Post ohne Datum, Uhrzeit, Person oder Plattform wird nicht weitergeschaltet.

**Nachweis:** [board](../src/routes/board/+page.server.js) (Action `weiter`) · Tests `naechsterStatus` in [config.test.js](../src/lib/config.test.js) · Prüfungen AP6

### US-19 Status per Drag & Drop ändern · Should · umgesetzt
**Als** Oliver **möchte ich** Karten im Board in eine andere Spalte ziehen, **damit** ich den Stand mehrerer Posts schnell nachführen kann, wie in einem Kanban-Board.

- Gegeben ich ziehe eine Karte, dann sind nur die Spalten «In Arbeit», «Geplant» und «Veröffentlicht» (ausser der eigenen) als Ziel markiert; «Ideen» nimmt nichts an.
- Wenn ich die Karte loslasse, dann steht sie in der neuen Spalte, auch rückwärts oder über eine Spalte hinweg.
- Mit Tastatur und auf dem Handy bleibt «Weiter zu …» als Weg.

**Nachweis:** [board/+page.svelte](../src/routes/board/+page.svelte), [BoardSpalte](../src/lib/components/BoardSpalte.svelte), Action `status` · Test «Drag & Drop zwischen den drei Spalten» in [config.test.js](../src/lib/config.test.js) · Prüfungen AP10 · Issue #15

### US-20 Statuswechsel rückgängig machen · Should · umgesetzt
**Als** Mitglied **möchte ich** einen falschen Statuswechsel zurücknehmen, **damit** ein Fehlgriff beim Ziehen nichts kaputt macht.

- Gegeben ich habe den Status geändert, wenn ich im Toast «Rückgängig» klicke, dann ist genau der Status von vorher wieder gesetzt, auch nach einem Sprung über eine Spalte.
- Zurück zur Idee geht es so nie; dafür gibt es «Rückgängig» nach dem Einplanen (US-12).

**Nachweis:** [toast.js](../src/lib/toast.js), Action `rueckgaengig` · Tests «nach Weiter zu … oder Ziehen» in [toast.test.js](../src/lib/toast.test.js) · Prüfungen AP9, AP10

### US-21 Vergessene Posts hervorheben · Could · umgesetzt
**Als** Lea **möchte ich**, dass vergangene Posts ohne «Veröffentlicht» auffallen, **damit** die Übersicht stimmt, auch wenn ich das Nachführen vergesse (Mitigation aus der User Journey, Schritt 4).

- Gegeben ein Post steht auf «In Arbeit» oder «Geplant» und sein Tag ist vorbei (Schweizer Zeit), dann zeigt seine Karte im Wochenplan und in «Alle Posts» «⚠ Noch nicht veröffentlicht?».
- Gegeben es gibt solche Posts, auch aus früheren Wochen, dann sagt die Begrüssung im Wochenplan, wie viele es sind, mit dem Link «In «Alle Posts» nachführen».
- Posts von heute, veröffentlichte Posts und Ideen werden nie markiert; nach «Veröffentlicht» verschwindet die Markierung.

**Nachweis:** `istVergessen` in [config.js](../src/lib/config.js), [WochenPost](../src/lib/components/WochenPost.svelte), [PostCard](../src/lib/components/PostCard.svelte), [+page.server.js](../src/routes/+page.server.js) · Tests «istVergessen» in [config.test.js](../src/lib/config.test.js) · Prüfungen AP13 · Issue #6
