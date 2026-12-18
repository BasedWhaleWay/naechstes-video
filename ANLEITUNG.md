# Nächstes Video – Handy-App ohne Claude

Die App zeigt auf dem iPhone nur das Video mit dem nächsten Upload-Termin aus deinem Garage Video Planner. Du hakst Shots und Schritte ab, kannst unterwegs Shots ergänzen, und sie läuft auch ohne Netz mit dem zuletzt geladenen Stand.

Sie braucht kein Claude: Sie liegt kostenlos auf GitHub Pages und liest deine Planer-Datei direkt aus Google Drive (nur lesen).

## Dateien in diesem Ordner
| Datei | Wofür |
|---|---|
| index.html | die App selbst |
| config.js | optional: Google-Client-ID fest eintragen |
| sw.js | sorgt dafür, dass die App offline startet |
| manifest.webmanifest, icon-180.png, icon-512.png | Homescreen-Symbol und Name |

In den Dateien stehen keine Planer-Daten. Die kommen erst beim Laden aus deinem Drive und bleiben auf dem Handy.

## Einmalig einrichten (ca. 20–30 Minuten, am PC)

### 1. Planer-Datei in Google Drive bringen
1. „Google Drive für Desktop“ installieren und mit deinem Google-Konto anmelden.
2. Den Ordner „Garage Video Planner“ in „Meine Ablage“ im Google-Drive-Laufwerk verschieben.
3. Den Planer aus dem neuen Ort öffnen und die Auto-Speicher-Datei dort einmal neu verbinden, damit er in `video-planner-daten.json` im Drive-Ordner speichert.

### 2. App auf GitHub Pages stellen
1. Kostenlosen Account auf github.com anlegen (Name merken, z. B. `marcbuilds`).
2. Neues Repository anlegen: Name `naechstes-video`, **Public**.
3. „Add file“ → „Upload files“ → alle Dateien aus diesem Ordner hochladen (außer ANLEITUNG.md, die darf aber auch mit) → „Commit changes“.
4. Im Repository: Settings → Pages → Source „Deploy from a branch“, Branch `main`, Ordner `/ (root)` → Save.
5. Nach 1–2 Minuten läuft die App unter `https://DEINNAME.github.io/naechstes-video/`.

### 3. Google-Zugang für die App freischalten
In der Google Cloud Console (console.cloud.google.com), mit demselben Google-Konto wie dein Drive:
1. Neues Projekt anlegen, z. B. „Naechstes Video“.
2. „APIs & Dienste“ → „Bibliothek“ → **Google Drive API** suchen → Aktivieren.
3. „Google Auth Platform“ (bzw. „OAuth-Zustimmungsbildschirm“) öffnen und einrichten:
   - App-Name „Nächstes Video“, deine E-Mail als Support-Adresse.
   - Zielgruppe: **Extern**, Status **Testen** lassen.
   - Unter Testnutzer deine eigene Google-Adresse eintragen.
4. „Clients“ → „Client erstellen“ → Typ **Webanwendung**:
   - Autorisierte JavaScript-Quellen: `https://DEINNAME.github.io`
   - Autorisierte Weiterleitungs-URIs: `https://DEINNAME.github.io/naechstes-video/` (mit Schrägstrich am Ende)
5. Die angezeigte **Client-ID** kopieren (endet auf `.apps.googleusercontent.com`). Ein Client-Secret brauchst du nicht.

### 4. Auf dem iPhone
1. `https://DEINNAME.github.io/naechstes-video/` in **Safari** öffnen.
2. Teilen → „Zum Home-Bildschirm“.
3. App vom Homescreen öffnen → Einstellungen → Client-ID einfügen → Speichern.
4. „Mit Google laden“ tippen und anmelden. Google warnt, dass die App nicht überprüft ist: „Weiter“ tippen, das ist deine eigene App. Zugriff auf Drive erlauben.

Fertig. Ab dann beim Öffnen mit Netz „Aus Drive laden“ tippen, dann hast du den neuesten Stand vom PC.

## Gut zu wissen
- **Offline:** Ohne Netz zeigt die App den zuletzt geladenen Stand, Abhaken geht immer.
- **Anmeldung:** Der Google-Zugang gilt jeweils eine Stunde. Danach führt „Aus Drive laden“ kurz über Google und kommt zurück, meist ohne neues Eintippen.
- **Häkchen:** Bleiben auf dem Handy gespeichert. Speichert der PC-Planer danach neu, gilt wieder der Stand vom PC für diesen Punkt. Häkchen vom Handy landen nicht automatisch im PC-Planer.
- **Nur lesen:** Die App kann in deinem Drive nichts ändern oder löschen.
- **Welches Video:** standardmäßig das mit dem frühesten Upload-Datum ab heute, das noch nicht „live“ ist. Oben im roten Kopf kannst du jedes andere Video auswählen.
- **Daily Board:** eigene App unter `https://basedwhaleway.github.io/naechstes-video/board/` mit gelbem Symbol. Zeigt den heutigen Tag (‹ › für andere Tage): erst die Zettel, darunter „Long-Term Goal“, ganz unten „YouTube – Videos diese Woche“. Liest `daily-board-daten.json` und die Planer-Datei aus Drive. Genauso in Safari öffnen und „Zum Home-Bildschirm“.
- **Long-Term:** jeden Tag neu abhakbar, am nächsten Tag ist wieder alles offen (am PC und am Handy).
- **Neuer Zettel vom Handy:** unten im Daily Board „Neuer Zettel“. Er landet in `daily-board-handy.json` in Drive; das PC-Board holt ihn über den Knopf „Handy-Zettel“ (einmal mit der Datei `G:\Meine Ablage\Daily Board\daily-board-handy.json` verbinden) und legt ihn als Zettel an.
- **Lang / Short:** Der Umschalter oben wechselt zwischen Langvideos und Shorts aus dem Planer. Jeder Modus merkt sich seine eigene Auswahl.
