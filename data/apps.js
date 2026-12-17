/* Hiaselabs Showcase: Daten. Eine App pro Zeile (JSON).
   Eine geplante Aufgabe gleicht diese Datei täglich mit den öffentlichen GitHub-Repos von Hiaselabs ab.
   Werkzeuge: node tools/sync.js repos.json (Daten und Sichtbarkeit), node tools/add.js neu.json (neue Apps), node tools/check.js (prüfen).
   Felder je App:
     id    eindeutige Kennung (a-z, 0-9, Bindestrich)
     r     Name des GitHub-Repos, genau wie auf GitHub
     n     Anzeigename
     i     Icon-Schlüssel aus HL.icons (48er-Raster, nur Striche, Attribute in einfachen Anführungszeichen)
     p     Plattformen für den Filter: win | android | web | mac | linux
     pl    Plattform-Zeile unter dem Namen
     d     Kurzbeschreibung, ein Satz
     f     2 bis 4 Kernfunktionen
     demo  2 bis 4 Beispiel-Schritte [Farbe c|m|g|o|r, Text, Balken 0-100]
     links [Beschriftung, URL, 1 = Hauptknopf]
     u     zuletzt auf GitHub geändert (JJJJ-MM-TT); die Seite holt den Wert auf GitHub Pages zusätzlich live
     seit  in den Showcase aufgenommen (JJJJ-MM-TT); 14 Tage lang mit „Neu“ markiert
     wip   1 = in Arbeit
     off   1 = Repo nicht öffentlich, wird nicht angezeigt (Inhalt bleibt für später erhalten)
*/
window.HL={
stand:"2026-12-17",
user:"Hiaselabs",
ignore:["hiaselabs.github.io","Test-Projekt-"],
icons:{
"box":"<path d='M6 14 24 6l18 8v20L24 42 6 34z'/><path d='M6 14l18 8 18-8M24 22v20'/>",
"play":"<rect x='6' y='8' width='36' height='32' rx='6'/><path d='M20 17v14l12-7z'/>",
"doc":"<path d='M12 5h17l9 9v29H12z'/><path d='M29 5v9h9M18 28l5 5 9-10'/>",
"chip":"<rect x='13' y='13' width='22' height='22' rx='3'/><path d='M19 13V6M29 13V6M19 42v-7M29 42v-7M13 19H6M13 29H6M42 19h-7M42 29h-7M20 20h8v8h-8z'/>",
"ram":"<path d='M4 15h40v16H4zM9 31v5M17 31v5M31 31v5M39 31v5'/><path d='M9 19h6v8H9zM19 19h6v8h-6zM29 19h6v8h-6z'/>",
"note":"<path d='M9 9h30v22l-8 8H9z'/><path d='M31 39v-8h8M16 18h14M16 25h9'/>",
"ear":"<path d='M17 34c0 6 9 8 11 1 2-5 8-7 8-16a12 12 0 0 0-24 0'/><path d='M24 19a4 4 0 0 1 4 4M40 12c3 4 3 10 0 14M45 8c5 7 5 15 0 22'/>",
"car":"<path d='M4 18 24 8l20 10M8 18v24M40 18v24'/><path d='M14 36h20l-2-7H16zM16 36v3M32 36v3'/><path d='M14 13l10-5 10 5'/>",
"eye":"<circle cx='24' cy='24' r='18'/><circle cx='24' cy='24' r='10'/><path d='M24 24 37 12'/><circle cx='24' cy='24' r='2.5'/>",
"atom":"<circle cx='24' cy='24' r='3'/><ellipse cx='24' cy='24' rx='19' ry='7.5'/><ellipse cx='24' cy='24' rx='19' ry='7.5' transform='rotate(60 24 24)'/><ellipse cx='24' cy='24' rx='19' ry='7.5' transform='rotate(120 24 24)'/>",
"repo":"<path d='M10 6h24a4 4 0 0 1 4 4v32H14a4 4 0 0 1-4-4z'/><path d='M10 38a4 4 0 0 1 4-4h24M18 14h12M18 21h8'/>"
},
apps:[
{"id":"wissensgrenze","r":"wissensgrenze","n":"Wissensgrenze","i":"atom","p":["web"],"pl":"Browser · täglich aktualisiert","d":"Scoreboard der großen offenen Fragen der Wissenschaft: Wie viel verstehen wir wirklich, von Dunkler Energie bis Bewusstsein?","f":["Über 90 offene Fragen in 12 Feldern, je mit Score 0–100 und Prognose 2035","Verlauf seit 1900, Theorien, Schritte zur Lösung und Quellen","Neu-Tab, spielbare Simulationen und Rätsel-Atlas"],"demo":[["c","Dunkle Energie · Verständnis 25 von 100",25],["m","Riemann-Hypothese · Beweis in Prüfung · 80",80],["o","Bewusstsein · heute 10, Prognose 2035: 20",10],["g","Gesamtindex der Wissenschaft: 40 von 100",40]],"links":[["Ansehen","https://github.com/Hiaselabs/wissensgrenze",1]],"u":"2026-12-17","seit":"2026-12-17"},
{"id":"versandzentrale","r":"versandzentrale","n":"Versandzentrale","i":"box","p":["web"],"pl":"Browser · Node.js · Docker","d":"Versand-Software für den Packplatz: Paket erfassen, Frachtführer wählen, echtes Etikett drucken.","f":["DHL, GLS und DPD – online und offline","Etiketten als ZPL und PDF, Waagen per COM oder IP","Tagesabschluss, Ladelisten, Zustellnachweis, Frachtkosten-Check"],"demo":[["c","Sendung 4711 · 3,2 kg · DHL Paket",30],["c","Etikett wird erzeugt (ZPL) …",60],["g","Etikett gedruckt · Sendungsnr. 00340434…",100],["o","Tagesabschluss: 37 Pakete, 2 offen",85]],"links":[["Ansehen","https://github.com/Hiaselabs/versandzentrale",1]],"u":"2026-12-17"},
{"id":"narrhalla","r":"Narrhalla-Player","n":"Narrhalla Player","i":"play","p":["web","android"],"pl":"Browser · Android","d":"Musik-Player für Training und Auftritt der Narrhalla: zählt 1–8 mit, erkennt die Lieder im Medley und hält die Bluetooth-Box wach.","f":["Startpunkt zum Ziehen, Marker mit Schnellnamen, „Ab Marker“","Zählt 1–8 mit – Stimme, Klick oder eigene Aufnahme","Erkennt Lieder im Medley, jedes mit eigener Farbe und eigenem Takt","Bluetooth-Box bleibt im Training verbunden, auch gesperrt"],"demo":[["c","▶ Gardemedley · Lied 2 von 5 · 146 BPM",35],["m","Zählt mit: 5 · 6 · 7 · 8 · 1",55],["g","Startpunkt bei 1:28 · Zählzeit 1",40],["o","Sanft stoppen …",80]],"links":[["APK laden","https://github.com/Hiaselabs/Narrhalla-Player/releases/download/apk-latest/narrhalla-player.apk",1],["Code","https://github.com/Hiaselabs/Narrhalla-Player"]],"u":"2026-12-17"},
{"id":"formular","r":"familien-formularhelfer","n":"Familien-Formularhelfer","i":"doc","p":["web"],"pl":"Browser · offline nutzbar","d":"Alle Anträge rund um Schwangerschaft und Geburt: einmal eingeben, nichts vergessen.","f":["Fristen-Zeitleiste ab Entbindungstermin","Fertige Briefe und automatisch ausgefüllte PDFs","Ohne Konto, Daten bleiben auf dem Gerät"],"demo":[["g","Mutterschaftsgeld beantragt ✓",25],["o","Elternzeit anmelden – noch 9 Tage",50],["r","Kindergeld: Unterlagen fehlen",60],["g","Elterngeld-PDF ausgefüllt ✓",90]],"links":[["Öffnen","https://hiaselabs.github.io/familien-formularhelfer/",1],["Code","https://github.com/Hiaselabs/familien-formularhelfer"]],"u":"2026-12-17"},
{"id":"ki","r":"ki-launcher","n":"KI-Zentrale","i":"chip","p":["win","android"],"pl":"Windows · Mac · Linux · Android","d":"Findet das beste lokale KI-Modell für deine Hardware, lädt es mit einem Klick und startet einen Coding-Agent.","f":["Misst CPU, RAM und Grafikkarte bei jedem Start","Drei Vorschläge: schlau, ausgewogen, schnell","Misst danach das echte Tempo"],"demo":[["c","Erkannt: 32 GB RAM · RTX 4070 (12 GB)",40],["g","Ausgewogen: 14B-Modell · ca. 38 Token/s",70],["c","Lade Modell … 6,1 von 8,9 GB",68],["g","Coding-Agent läuft · gemessen 41 Token/s",100]],"links":[["Ansehen","https://github.com/Hiaselabs/ki-launcher",1]],"u":"2026-12-17"},
{"id":"ram","r":"RAM-usage-task-manager","n":"RamWächter","i":"ram","p":["win"],"pl":"Windows 10/11","d":"Macht den Arbeitsspeicher verständlich: wohin der RAM geht, ob er bremst und ob sich ein Upgrade lohnt.","f":["Riegel pro Steckplatz, Takt, freie Slots","Single- oder Dual-Channel, XMP-Hinweis","Markiert RAM-Fresser und sagt, wie man sie begrenzt"],"demo":[["g","RAM: 11,4 von 32 GB belegt",36],["o","Hinweis: läuft mit 2133 statt 3200 MHz (XMP aus)",55],["r","SQL Server nimmt 9 GB – begrenzen?",82],["g","Upgrade nicht nötig",36]],"links":[["EXE laden","https://github.com/Hiaselabs/RAM-usage-task-manager/releases/download/latest/RamWaechter.exe",1],["Code","https://github.com/Hiaselabs/RAM-usage-task-manager"]],"u":"2026-12-17"},
{"id":"kopier","r":"kopier-check","n":"Kopier-Check","i":"note","p":["win"],"pl":"Windows · komplett offline","d":"Ein Notizzettel, der aufleuchtet, wenn wirklich kopiert wurde – Schluss mit Strg+V ins Leere.","f":["Grün: kopiert · Orange: Programm hat getrödelt · Rot: nichts","Warnt, wenn du alten Inhalt einfügst","Kein Netzwerk, nichts wird gespeichert"],"demo":[["g","Strg+C ✓ „Angebot_2026.pdf“ kopiert",100],["o","Strg+C · Programm brauchte 0,9 s",60],["r","Strg+C ✗ nichts kopiert – Strg zu früh losgelassen",15],["r","Strg+V: alter Inhalt eingefügt!",30]],"links":[["EXE laden","https://github.com/Hiaselabs/kopier-check/releases/download/aktuell/KopierCheck.exe",1],["Code","https://github.com/Hiaselabs/kopier-check"]],"u":"2026-12-17"},
{"id":"laerm","r":"Laermwaechter","n":"Lärmwächter","i":"ear","p":["android"],"pl":"Android 8+","d":"Misst im Hintergrund die Lautstärke und warnt, bevor es fürs Gehör zu viel wird – mit wenig Akku.","f":["Probe alle 30 s, ca. 1–2 % Akku am Tag","Warnschwelle 70–110 dB(A), Tagesdosis","Nimmt nichts auf, kein Internet"],"demo":[["g","62 dB(A) · Büro",40],["o","88 dB(A) · misst jetzt öfter",72],["r","97 dB(A) seit 4 min – Gehörschutz!",92],["o","Tagesdosis 74 %",74]],"links":[["APK laden","https://github.com/Hiaselabs/Laermwaechter/releases/download/laermwaechter-latest/Laermwaechter.apk",1],["Code","https://github.com/Hiaselabs/Laermwaechter"]],"u":"2026-12-17"},
{"id":"carport","r":"Carport-Planer","n":"Carport-Planer","i":"car","p":["web"],"pl":"Browser · 3D","d":"Interaktive 3D-Planung für einen Carport an der Zaunecke – mit Photovoltaik, Wallbox und Kostenschätzung.","f":["3D-Modell zum Drehen","Option PV-Dach, Wallbox, Wechselrichter","Kostenschätzung auf einen Blick"],"demo":[["c","Carport 3,0 × 5,5 m · Holz",35],["c","+ PV-Dach 4,1 kWp",60],["c","+ Wallbox 11 kW",75],["g","Schätzung gesamt: ca. 14.800 €",100]],"links":[["Ansehen","https://github.com/Hiaselabs/Carport-Planer",1]],"u":"2026-12-12"},
{"id":"frontier","r":"frontierwatch","n":"FrontierWatch","i":"eye","p":["web"],"pl":"Browser · in Arbeit","d":"Lagebild für KI wie PortWatch: welche Firmen, welche Modelle und wie weit der Weg Richtung Superintelligenz ist.","f":["Firmen und Rechenzentren als „Häfen“","Modelle im Zeitverlauf","Schätzung in Prozent mit Quellen"],"demo":[["c","Kommt bald",20],["m","Repo angelegt, Inhalt folgt",20]],"links":[["Repo","https://github.com/Hiaselabs/frontierwatch",1]],"u":"2026-12-09","wip":1}
]};
