# File Aggregator (Webseite)

Projektseite zum Werkzeug „File Aggregator“ (Dateien aus Unterordnern zusammenkopieren), statisch, ohne externe Requests. Der Code liegt in einem eigenen privaten Repo und wird nicht verlinkt; es gibt keinen Download.
Project page for the “File Aggregator” tool, static, no external requests. The code lives in a separate private repo and is not linked; there is no download.

- Wird als GitHub Project Page unter https://luport.de/file-aggregator/ ausgeliefert (die Organisations-Page `luport-consulting.github.io` ist luport.de) und auf https://consulting.luport.de/ im Viewer geöffnet, also **cross-origin**. Die Seite meldet ihre Höhe per `postMessage` an `https://consulting.luport.de` und nimmt die Sprache nur von dort an.
- Direktaufruf auf luport.de leitet auf `https://consulting.luport.de/#file-aggregator` um (lokal nicht).
- Dateien: `index.html`, `css/`. Keine Bilder (Illustration in CSS). Alle Pfade relativ.
- Lokal ansehen: `python3 -m http.server` im Ordner. Tests: `npm test`.

Adresse / URL: https://luport.de/file-aggregator/

Impressum und Datenschutz: https://luport.de/impressum.html, https://luport.de/datenschutz.html

© Fabrizio La Verde / Luport. Alle Rechte vorbehalten. Der Code und die Inhalte dieses Repos sind öffentlich einsehbar, aber nicht frei lizenziert.
© Fabrizio La Verde / Luport. All rights reserved. The code and content of this repo are publicly viewable but not freely licensed.
