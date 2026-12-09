# AP17 – UX/UI-Überarbeitung (#17, löst #9)

Freigegeben von Aakash am 09.12.2026 («leg los!»). Anlass: Feedback, der Ablauf solle sauberer und intuitiver werden (UI/UX, Animationen). Alle vier vorgeschlagenen Teile gewählt.

1. **Optik nach Figma:** Schriften Days One (Überschriften) und Basic (Text), aus der Figma-Datei gelesen; als Dateien im Projekt (keine Anfrage an Google), Lizenz OFL in README Kap. 7. Farben und Radien wie im Mockup (#1b2332, #fff0b1, 10 px). Mehr Platz für das Wochenraster, ruhigere Karten.
2. **Animationen** mit Svelte-Bordmitteln: Toast, Panel, Karten beim Verschieben, Seitenübergänge, Hover. Keine Animationen bei «Bewegung reduzieren».
3. **Idee notieren ohne Seitenwechsel:** Fenster über der aktuellen Seite (Esc schliesst, Fokus bleibt im Fenster), danach zurück auf dieselbe Seite mit «Idee notiert.»; Speichern/Löschen auf der Bearbeiten-Seite führen dorthin zurück, wo man herkam. Ohne JavaScript bleibt die bisherige Seite.
4. **Leere Zustände und erste Schritte:** Karte «Erste Schritte» für neue Teams (erste Idee notieren, Idee einplanen, Team einladen) mit Häkchen, verschwindet am Ende; «Code kopieren» auf der Team-Seite; Hinweise mit Knopf in leeren Spalten und leerer Ablage.

Texte (Auswahl): «Erste Schritte», «Notiere deine erste Idee», «Plane eine Idee ein», «Lade dein Team ein», «Code kopieren», «Code kopiert.», «Zieh eine Karte hierher».

## Browser-Test (lokal)

1. Neues Team: «Erste Schritte» hakt ab; «+ Idee notieren» öffnet ein Fenster, man bleibt auf der Seite.
2. Gesamteindruck: Schriften wie in Figma; Toast, Panel und Karten bewegen sich weich.
