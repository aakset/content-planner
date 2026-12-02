# Roadmap Finalabgabe (Ziel: Note 6)

Stand 02.12.2026. Entscheidungen von Aakash sind freigegeben; der Plan für AP8 wartet noch auf die Freigabe.

## Grundlagen

- Aufgabenstellung «PT Projekt – Anforderungen und Bewertung», Übung 11, Infofolien «Informationen zur Projektarbeit» (nicht im Repo, liegen bei Aakash).
- Eigene Abgaben von Aakash: «Abgabe_Skizzieren.pdf» (Proto-Personas Lea und Oliver, Crazy 8s mit Feedback, Reflexion, ausgearbeitete Skizzen, User Journey Map SOLL) und «Abgabe_Woche10_UI-Prototyp.pdf» (Figma-Link, 6 Seiten, 3 Workflows als draw.io-Flowcharts, Designentscheide). Klasse: WIN.25HS.VZBISa.
- Zu Woche 8 (Ideenfindung) gibt es kein eigenes Artefakt.
- Abgabe: GitHub-Repo (URL + Zip) mit README nach Vorlage, kommentiertes Video (ca. 5, max. 10 Min., selbst gesprochen, nur Funktionalität). Frist: 2 Wochen nach Semesterende (genau auf Moodle).
- Bestehensvoraussetzungen u. a.: Evaluation mit Auswertung gemäss Übungen (Woche 14, Pflichttermin, braucht eine deployte Version), Urheberrecht, KI-Einsatz transparent.

## Bewertung (100 Punkte = Note 6)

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

## Arbeitspakete

1. **AP8 Doku & Organisation** (Plan wartet auf Freigabe):
   1. `docs/artefakte/`: beide PDFs, Bilder der Seiten (Crazy 8s, Skizzen, User Journey Map, Flowcharts) und der Mockup-Seiten.
   2. README: Projektübersicht (Klasse, Figma-Link), Kap. 1 (Problem aus den Frustpunkten, Ziele, Zielgruppe Lea/Oliver), Kap. 2 (Kernfunktionalität, Annahmen aus den offenen Fragen), Kap. 3.1–3.3 (Personas, Crazy 8s + Feedback, Entscheid + Begründung, Workflows, User Journey Map, Mockup), neue Tabelle «Mockup → Prototyp» mit Abweichungen und Gründen, Kap. 6 um den KI-Einsatz in den früheren Phasen ergänzen (aus Aakashs eigenen Deklarationen), «Tooling»: VS Code.
   3. GitHub: Meilensteine «Doku & Organisation», «Evaluation», «Erweiterungen», «Abgabe»; ein Issue pro Roadmap-Punkt.
   4. Check, Build, Commit, Push, Protokoll.
2. **AP9 Toast + Einplanen im Dashboard** (vor der Evaluation).
3. **AP10 Evaluation vorbereiten:** Testskript, Beobachtungsbogen, Kennzahlen; eingefrorene Netlify-Version mit Git-Tag.
4. **Evaluation (Aakash, Woche 14)**, danach Auswertung und Kap. 3.5.
5. **AP11 Verbesserungen aus der Evaluation** (Kap. 4 mit «Bezug zur Evaluation»).
6. **AP12 Login + Teams mit Einladungscode.**
7. **AP13 Abschluss:** Screenshots, Drehbuch fürs Video (Aakash nimmt selbst auf), README final, Zip.
