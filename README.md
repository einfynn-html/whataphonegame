# Handy-Boss / Phone Boss

Ein Browser-Spiel: Gründe 2005 eine Handyfirma, designe Handys und ein eigenes Betriebssystem, forsche endlos weiter und spiele live gegen Freunde.

*A browser game: found a phone company in 2005, design phones and your own operating system, and play live with friends. English is the default language, German can be selected on the start screen.*

## Online stellen mit GitHub Pages

1. Lade alle Dateien aus diesem Ordner in dein Repository hoch. `index.html` muss ganz oben liegen, nicht in einem Unterordner.
2. Öffne im Repository **Settings → Pages**.
3. Wähle bei „Branch“ `main` und `/ (root)`, dann **Save**.
4. Nach etwa einer Minute läuft das Spiel unter `https://DEIN-NAME.github.io/DEIN-REPO/`.

## Mit Freunden spielen

- Auf „Mit Freunden spielen“ tippen, „Lobby eröffnen“ (jeder mit eigenem Spielstand) oder „Match eröffnen“ (alle neu ab 2005) und den Link oder den Code verschicken. Niemand braucht ein Konto.
- Die Browser verbinden sich direkt miteinander (WebRTC). Dabei können Mitspieler technisch deine IP-Adresse sehen, spiel also nur mit Leuten, die du kennst.
- Zum Finden über den Code wird der kostenlose öffentliche Server von [PeerJS](https://peerjs.com) benutzt. Ist er nicht erreichbar, klappt das Verbinden nicht. In manchen Schul- und Firmennetzen ist so eine Verbindung gesperrt.
- Eigener Server: in `net.js` bei `PEER_OPT` Adresse und Port eintragen.

## Spielstände

Sie liegen im Browser des jeweiligen Geräts. Wer die Browserdaten löscht, löscht auch das Spiel.

## Dateien

Im Ordner `quellcode` liegen die Quellen mit deutschen Texten. `i18n/ex.js` setzt daraus mit `i18n/en.json` beide Sprachen zusammen (`npm i acorn acorn-walk`, dann `node ex.js build` im Ordner `i18n`).
Die Lizenzen von three.js, PeerJS und den Schriften liegen im Ordner `lizenzen`.
