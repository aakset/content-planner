# Roadmap Finalabgabe (Ziel: Note 6)

Stand 02.12.2026. Entscheidungen von Aakash sind freigegeben; der Plan für AP8 wartet noch auf die Freigabe.

## Grundlagen

- Aufgabenstellung «PT Projekt – Anforderungen und Bewertung», Übung 11, Infofolien «Informationen zur Projektarbeit» (nicht im Repo, liegen bei Aakash).
- Eigene Abgaben von Aakash: «Abgabe_Skizzieren.pdf» (Proto-Personas Lea und Oliver, Crazy 8s mit Feedback, Reflexion, ausgearbeitete Skizzen, User Journey Map SOLL) und «Abgabe_Woche10_UI-Prototyp.pdf» (Figma-Link, 6 Seiten, 3 Workflows als draw.io-Flowcharts, Designentscheide). Klasse: WIN.25HS.VZBISa.
- Woche 8 (Ideenfindung): `Ideenfindung_Prototyping_Sethi.pdf` lag im iCloud-Projektordner; am 16.12. als `docs/artefakte/ideenfindung.pdf` übernommen.
- Abgabe: GitHub-Repo (URL + Zip) mit README nach Vorlage, kommentiertes Video (ca. 5, max. 10 Min., selbst gesprochen, nur Funktionalität). Frist: 2 Wochen nach Semesterende (genau auf Moodle).
- Bestehensvoraussetzungen u. a.: Evaluation mit Auswertung gemäss Übungen (Woche 14, Pflichttermin, braucht eine deployte Version), Urheberrecht, KI-Einsatz transparent.

## Bewertung (100 Punkte = Note 6)

Notenskala laut «Anforderungen und Bewertung»: Note = 1 + 5 × Punkte/100, auf 0.01 gerundet (z. B. 86 Punkte = 5.30, 95 Punkte = 5.75). Auf 0.5 gerundet wird erst die Modulnote (0.5 × Prüfung + 0.5 × Projekt). Das Video wird als Datei abgegeben.

| Kriterium | Punkte | Stand 02.12. |
|---|---|---|
| Kernfunktionalität & Technik | 15 | erfüllt |
| Nutzerzentrierung & Mockup | 15 | gut; Toast und Panel aus dem Mockup fehlen, Tabelle «Mockup → Prototyp» fehlt |
| Vorgehen (Phasen, Artefakte) | 15 | Artefakte vorhanden, aber nicht in der README |
| Evaluation | 10 | offen (Woche 14, in 1–2 Wochen) |
| Doku & Video | 5 | README teilweise, Video fehlt |
| Hohe Qualität | 10 | abhängig von oben |
| Produkt-Erweiterungen | 15 | gewählt: Login + Teams mit Einladungscode; Toast mit «Rückgängig» + Einplanen als Panel im Dashboard |
| Zusätzliche Methoden/Artefakte | 10 | offen; Kandidaten: SUS-Fragebogen, automatisierte Tests (neue Bibliothek → fragen), Sitemap/Datenmodell-Diagramm, Agenten-Workflow mit Skills/Hooks (Kap. 4.2) |
| Projektorganisation | 5 | GitHub-Issues + Meilensteine ab AP8, Commits mit `#Nummer`, Release-Tag für die getestete Version |

## Entscheidungen (Aakash, 02.12.2026)

- Erweiterungen: **Login + Teams mit Einladungscode** und **Toast + Einplanen im Dashboard**. Nicht gewählt: Hinweise aus der User Journey Map, Handy-Schnellnotiz.
- Artefakte: die KI übernimmt die PDFs nach `docs/artefakte/` und schreibt Kap. 1, 2 und 3.1–3.3 aus Aakashs Texten (zum Prüfen mit `[TODO Aakash]`).
- Projektorganisation: GitHub-Issues mit Meilensteinen. `gh` ist installiert; Aakash meldet sich selbst an (`gh auth login`).
- Entwicklungsumgebung: Aakash nutzt VS Code (für «Tooling» und Kap. 6); weitergearbeitet wird mit der Claude-Code-Extension in VS Code.

## Netlify-Pause (08.12.2026)

- Netlify-Credits aufgebraucht, wieder ab 28.12.2026. Live läuft die Version von AP9.
- Gearbeitet wird auf `dev`; Merge in `main` erst nach dem 28.12. und Aakashs OK.
- Evaluation lokal auf Aakashs Laptop mit der dev-Version; getesteter Stand mit Git-Tag, nach dem 28.12. separat deployt (README «Getestete Version»).
- Zusätzliche Methoden (#8): Automatisierte Tests (Vitest) und User Stories, als AP15.

## Arbeitspakete

Stand 02.12.2026 (nach AP9 neu nummeriert, weil Drag & Drop dazukam). Issues siehe GitHub.

1. **AP8 Doku & Organisation** (#1) – erledigt.
2. **AP9 Einplanen im Dashboard + Toast mit «Rückgängig»** (#2) – erledigt.
3. **AP10 Drag & Drop im Board** (#15) – Wunsch von Aakash, vor der Evaluation.
4. **AP11 Login + Teams mit Einladungscode** (#7) – Aakash will es vor der Evaluation sehen; Plan mit Rückfragen nach AP10.
5. **AP12 Evaluation vorbereiten** (#3): nach Aufgabenblatt Woche 14 (legt Aakash ab); Reset-Skript `npm run testdaten`; getestete Version mit Git-Tag.
6. **Evaluation (Aakash, Woche 14)** (#4), danach Auswertung und Kap. 3.5 (#5).
7. **AP13 Verbesserungen aus der Evaluation** (#6).
8. **AP15 Automatisierte Tests + User Stories** (#8) – während der Netlify-Pause.
9. **AP14 Abschluss** (#10): Screenshots, Drehbuch fürs Video (Aakash nimmt selbst auf), README final, Zip.
