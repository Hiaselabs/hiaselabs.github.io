#!/usr/bin/env node
// Erzeugt data/aktivitaet.js: Änderungsverlauf (Commits) aller sichtbaren Apps für die Aktivitätsgrafik.
// Aufruf: node tools/aktivitaet.js [--dir /tmp/hl-akt]
// Holt jedes öffentliche App-Repo als schlanken Bare-Klon (nur Historie, keine Dateien) nach --dir
// bzw. aktualisiert ihn, liest die Commits von main und schreibt sie kompakt in data/aktivitaet.js.
// Gespeichert wird je Commit nur: Zeitpunkt, erste Zeile der Nachricht, Merge ja/nein, Kurz-SHA. Keine Namen, keine E-Mails.
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { load } = require('./lib');

const args = process.argv.slice(2);
const di = args.indexOf('--dir');
const DIR = di >= 0 ? args[di + 1] : path.join(require('os').tmpdir(), 'hl-akt');
const OUT = path.join(__dirname, '..', 'data', 'aktivitaet.js');
const MAX = 400; // höchstens so viele Commits je Repo

const { HL } = load();
fs.mkdirSync(DIR, { recursive: true });
const git = (a, opt = {}) => execFileSync('git', a, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 64 << 20, ...opt });

// Merge-Nachricht „Merge pull request #1 from X/branch“ durch den PR-Titel (zweiter Absatz) ersetzen
function msgOf(subject, body) {
  let m = subject;
  if (/^Merge (pull request|branch)/.test(subject)) {
    const t = (body || '').split('\n').map(s => s.trim()).find(Boolean);
    m = t ? t : subject;
  }
  m = m.replace(/\s+/g, ' ').trim();
  return m.length > 110 ? m.slice(0, 107) + '…' : m;
}

// Bisheriger Verlauf: bleibt erhalten, wenn ein Repo gerade nicht erreichbar ist
const alt = (() => {
  try {
    const ctx = { window: {} };
    require('vm').runInNewContext(fs.readFileSync(OUT, 'utf8'), ctx);
    return ctx.window.HLA.repos || {};
  } catch (_) { return {}; }
})();

const repos = {};
const behalten = [];
let geholt = 0;
const fehler = [];
for (const a of HL.apps.filter(x => !x.off)) {
  const dest = path.join(DIR, a.r + '.git');
  const url = 'https://github.com/' + HL.user + '/' + a.r;
  try {
    if (fs.existsSync(path.join(dest, 'HEAD'))) git(['-C', dest, 'fetch', '-q', '--filter=blob:none', 'origin', '+HEAD:HEAD']);
    else git(['clone', '-q', '--bare', '--filter=blob:none', url, dest]);
    const SEP = '\x1f', END = '\x1e';
    const raw = git(['-C', dest, 'log', 'HEAD', '-n', String(MAX), `--format=%aI${SEP}%cI${SEP}%P${SEP}%H${SEP}%s${SEP}%b${END}`]);
    const c = [];
    for (const rec of raw.split(END)) {
      const r = rec.replace(/^\n/, '');
      if (!r.trim()) continue;
      const [aI, cI, parents, sha, s, b] = r.split(SEP);
      const merge = parents.trim().split(/\s+/).length > 1;
      // Merges zählen mit ihrem Commit-Zeitpunkt (wann es in main landete), normale Commits mit dem Autor-Zeitpunkt
      c.push([merge ? cI : aI, msgOf(s, b), merge ? 1 : 0, sha.slice(0, 7)]);
    }
    c.sort((x, y) => Date.parse(y[0]) - Date.parse(x[0]));
    repos[a.r] = c;
    geholt++;
  } catch (e) {
    fehler.push(a.r + ': ' + String(e.stderr || e.message).split('\n')[0]);
    if (alt[a.r]) { repos[a.r] = alt[a.r]; behalten.push(a.r); }
  }
}

const now = new Date().toISOString().slice(0, 16) + 'Z';
const head = `/* Hiaselabs Showcase: Änderungsverlauf für die Aktivitätsgrafik. Automatisch erzeugt von tools/aktivitaet.js, nicht von Hand ändern.
   repos: je Repo die Commits von main, neueste zuerst: [Zeitpunkt ISO, erste Zeile der Nachricht (bei Merges der PR-Titel), 1 = Merge, Kurz-SHA].
   Die Grafik zählt nur Commits ohne Merge; Merges zählen für „zuletzt geändert“. Die Seite ergänzt neue Commits live von GitHub. */
`;
const body = 'window.HLA={\nstand:' + JSON.stringify(now) + ',\nrepos:{\n' +
  Object.entries(repos).map(([k, v]) => JSON.stringify(k) + ':[\n' + v.map(x => JSON.stringify(x)).join(',\n') + ']').join(',\n') +
  '\n}};\n';
// Nur schreiben, wenn sich am Verlauf etwas geändert hat (sonst gäbe es jeden Tag einen leeren Commit)
const strip = t => t.replace(/^stand:.*$/m, '');
const old = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
const changed = strip(old) !== strip(head + body);
if (changed) fs.writeFileSync(OUT, head + body, 'utf8');
const n = Object.values(repos).reduce((s, v) => s + v.length, 0);
console.log(JSON.stringify({ geaendert: changed, stand: changed ? now : (old.match(/^stand:"([^"]*)"/m) || [])[1], repos: Object.keys(repos).length, commits: n, behalten, fehler }, null, 1));
if (fehler.length && !geholt) process.exit(1);
