<p align="center"><img src="favicon.svg" width="96" alt="Hiaselabs Logo"></p>

# hiaselabs_ Apps

Die Showcase-Seite aller öffentlichen Hiaselabs-Apps: Titelbild, Logo im Glitch-Stil, Kurzbeschreibung, Kernfunktionen, abspielbare Beispiel-Demo und Download- oder Öffnen-Link. Ein Tipp auf eine App öffnet die Detailansicht mit Bildschirmfotos, ausführlicher Beschreibung, allen Funktionen und den letzten Änderungen. Jede Detailansicht hat eine eigene Adresse, z. B. `#app/wissensgrenze`. Vorrangig fürs Handy gebaut.

**Ansehen:** https://hiaselabs.github.io

## Wie sie aktuell bleibt

- **Live:** Beim Öffnen und danach alle 5 Minuten fragt die Seite selbst die öffentlichen Repos von [github.com/Hiaselabs](https://github.com/Hiaselabs) ab. Die Anzeige unten rechts zeigt, wann sie zuletzt nachgeschaut hat und wann die nächste Prüfung kommt. Neue Commits erscheinen sofort in der Aktivitätsgrafik, die Karte rückt nach oben und blinkt kurz. Private Repos verschwinden sofort, neue Repos erscheinen als einfache Karte „Neu auf GitHub“.
- **Sortierung:** Die Apps stehen nach letzter Änderung (jüngster Commit ohne Merge), die neueste oben.
- **Aktivität:** Kalender wie bei GitHub (Änderungen je Tag über alle Projekte), darunter je Projekt die Änderungen pro Woche und eine Liste der letzten Änderungen. Die Daten kommen aus `data/aktivitaet.js` und werden live ergänzt.
- **Websites:** Hat ein Repo GitHub Pages eingeschaltet, wird der Hauptknopf automatisch zu „Öffnen“ und führt direkt zur Website (`https://hiaselabs.github.io/<repo>/`). Download-Knöpfe bleiben vorne, die Website kommt dann als zweiter Knopf dazu.
- **Täglich:** Eine geplante Aufgabe gleicht `data/apps.js` mit GitHub ab, schreibt für jedes neue öffentliche Repo eine vollständige Karte (Beschreibung, Kernfunktionen, Demo, Icon, Download-Links aus den Releases) und erneuert `data/aktivitaet.js`. Danach wird hier committet.

## Aufbau

| Datei | Inhalt |
|---|---|
| `index.html` | Die Seite, reines HTML ohne Build-Schritt |
| `data/apps.js` | Alle Apps, eine pro Zeile. Der Kopfkommentar erklärt jedes Feld |
| `data/aktivitaet.js` | Änderungsverlauf je Repo (Zeitpunkt, erste Zeile der Commit-Nachricht, Kurz-SHA), automatisch erzeugt |
| `img/` | Bildschirmfotos für Titelbild und Detailansicht (WebP, mit Beispieldaten) |
| `tools/bilder/` | Echte Aufnahmen der Android-Apps (Workflow „App-Bilder“) und `bauen.py`, das daraus die Bilder in `img/` macht |
| `favicon.svg` | Das Glitch-HL-Logo |
| `tools/sync.js` | Gleicht `data/apps.js` mit einer Repo-Liste ab: `node tools/sync.js repos.json` |
| `tools/add.js` | Nimmt neue Apps auf oder ändert bestehende: `node tools/add.js neu.json` |
| `tools/check.js` | Prüft die Daten: `node tools/check.js` |
| `tools/aktivitaet.js` | Erneuert den Änderungsverlauf aus schlanken Git-Klonen: `node tools/aktivitaet.js --dir /tmp/hl-akt` |

Repos, die nicht auf die Seite sollen, stehen in `data/apps.js` unter `ignore`.

## Lizenz

Der Code steht unter der [MIT-Lizenz](LICENSE). Die Schriften in `fonts/` stehen unter der SIL Open Font License.
