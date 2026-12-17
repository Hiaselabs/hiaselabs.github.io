<p align="center"><img src="favicon.svg" width="96" alt="Hiaselabs Logo"></p>

# hiaselabs_ Apps

Die Showcase-Seite aller öffentlichen Hiaselabs-Apps: Logo im Glitch-Stil, Kurzbeschreibung, Kernfunktionen, abspielbare Beispiel-Demo und Download- oder Öffnen-Link. Vorrangig fürs Handy gebaut.

**Ansehen:** https://hiaselabs.github.io

## Wie sie aktuell bleibt

- **Live:** Beim Öffnen fragt die Seite die öffentlichen Repos von [github.com/Hiaselabs](https://github.com/Hiaselabs) ab. Private Repos verschwinden sofort, neue Repos erscheinen als einfache Karte „Neu auf GitHub“, die Daten „Zuletzt aktualisiert“ sind immer frisch.
- **Täglich:** Eine geplante Aufgabe gleicht `data/apps.js` mit GitHub ab und schreibt für jedes neue öffentliche Repo eine vollständige Karte (Beschreibung, Kernfunktionen, Demo, Icon, Download-Links aus den Releases). Danach wird hier committet.

## Aufbau

| Datei | Inhalt |
|---|---|
| `index.html` | Die Seite, reines HTML ohne Build-Schritt |
| `data/apps.js` | Alle Apps, eine pro Zeile. Der Kopfkommentar erklärt jedes Feld |
| `favicon.svg` | Das Glitch-HL-Logo |
| `tools/sync.js` | Gleicht `data/apps.js` mit einer Repo-Liste ab: `node tools/sync.js repos.json` |
| `tools/add.js` | Nimmt neue Apps auf oder ändert bestehende: `node tools/add.js neu.json` |
| `tools/check.js` | Prüft die Daten: `node tools/check.js` |

Repos, die nicht auf die Seite sollen, stehen in `data/apps.js` unter `ignore`.
