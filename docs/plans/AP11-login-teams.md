# AP11 – Login und Teams mit Einladungscode (#7)

Freigegeben von Aakash am 02.12.2026.

## Entscheidungen (Aakash, 02.12.2026)

- Rollen Admin und Mitglied: Wer ein Team erstellt, ist Admin und sieht den Einladungscode; Posts dürfen alle Mitglieder bearbeiten.
- Ein Team pro Person.
- Das bisherige Team «TV Musterhausen» wird ein Demo-Team mit vier Testkonten (Lea, Tim, Sara, Oli) und den Beispielposts. Das Passwort der Testkonten steht nicht im Repository (öffentlich); es kommt aus `.env` (`TESTDATEN_PASSWORT`) und wird bei der Abgabe auf Moodle mitgeliefert.

## Ablauf (Mockup S. 1–2, Workflow 1)

1. Registrieren (`/registrieren`): Name, E-Mail, Passwort → «Konto erstellen».
2. Team wählen (`/team/beitreten`): «Neues Team» (Teamname, wird Admin) oder «Mit Code beitreten» (z. B. `TV-4893`) → Dashboard mit Toast.
3. Anmelden (`/login`): E-Mail, Passwort; Link «Kein Konto? Registrieren».
4. Seitenleiste mit Team, Name, «Team» und «Abmelden».
5. Team-Seite (`/team`): Mitglieder mit Rolle; nur der Admin sieht den Code.
6. Dashboard, Board und Posts nur für das eigene Team; «Zuständig» aus den Team-Mitgliedern; fremde Posts auch per Adresse nicht erreichbar.
7. Ohne Anmeldung führt jede Seite zum Login.

## Datenmodell (dieselbe Datenbank)

- `benutzer`: name, email, passwortHash, teamId, farbe, erstelltAm
- `teams`: name, code, adminId, erstelltAm
- `sitzungen`: token, benutzerId, ablauf (30 Tage)
- `posts`: zusätzlich teamId; erstelltVon und zustaendig verweisen auf Konten

## Startdaten

`npm run testdaten` (führt Aakash aus, braucht `.env`): legt das Demo-Team mit vier Konten und den Beispielposts neu an; löscht dabei Posts ohne Team (alte Daten) und Testkonten der KI (E-Mail auf `@test.invalid`) samt deren Teams und Posts. Andere Teams bleiben unberührt. Wird für die Evaluation wiederverwendet.

## Texte (Auswahl)

«E-Mail oder Passwort stimmt nicht.» · «Diese E-Mail-Adresse hat schon ein Konto.» · «Das Passwort muss mindestens 8 Zeichen lang sein.» · «Gib einen Teamnamen ein.» · «Diesen Einladungscode gibt es nicht.» · Toasts «Willkommen im Team …», «Team erstellt.», «Du bist abgemeldet.»

## Technik

Passwort-Hash mit `scrypt` (Node, keine Bibliothek); Sitzungs-Cookie `httpOnly`/`secure`; Prüfung zentral in `hooks.server.js`; alle Datenbankzugriffe filtern nach Team und bleiben in `src/lib/server/`.

Nicht dabei: Passwort vergessen, E-Mail bestätigen, Team wechseln/verlassen, Mitglieder entfernen.

## Browser-Test

1. Neues Konto, eigenes Team erstellen: Dashboard leer, Team-Seite zeigt den Code.
2. Privates Fenster: zweites Konto, mit dem Code beitreten: beide sehen dieselben Posts, das zweite sieht den Code nicht.
3. Als Lea (Demo-Team) anmelden: nur die Beispielposts, nicht die des eigenen Teams.
