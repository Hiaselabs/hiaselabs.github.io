#!/usr/bin/env node
// Gleicht data/apps.js mit der Liste der GitHub-Repos ab.
// Aufruf: node tools/sync.js repos.json [--dry]
// repos.json: Array von Repos, z. B. direkt aus list_repos:
//   [{"full_name":"Hiaselabs/kopier-check","visibility":"public","pushed_at":"2026-12-17T18:04:55Z"}, ...]
//   (auch {"name":…,"private":false,"pushed_at":…} wie bei der GitHub-API geht)
// Macht: Datum „u“ je App aktualisieren, Apps privater/gelöschter Repos ausblenden (off:1),
// wieder öffentliche Repos einblenden. Neue Repos ohne Eintrag werden nur gemeldet (Inhalt schreibt man mit tools/add.js).
// Ausgabe: JSON-Zusammenfassung auf stdout.
const fs = require('fs');
const { load, save, today } = require('./lib');

const args = process.argv.slice(2);
const dry = args.includes('--dry');
const file = args.find(a => !a.startsWith('--'));
if (!file) { console.error('Aufruf: node tools/sync.js repos.json [--dry]'); process.exit(2); }

let list = JSON.parse(fs.readFileSync(file, 'utf8'));
if (list && !Array.isArray(list)) list = list.repos || list.data || [];

const data = load();
const { HL } = data;
const lc = s => String(s).toLowerCase();
const ignore = new Set((HL.ignore || []).map(lc));

const pub = [];
for (const x of list) {
  const full = x.full_name || ((x.owner && x.owner.login ? x.owner.login : HL.user) + '/' + x.name);
  const [owner, name] = full.split('/');
  if (lc(owner) !== lc(HL.user)) continue;
  const isPublic = x.visibility ? x.visibility === 'public' : x.private === false;
  if (!isPublic || x.fork || x.archived) continue;
  if (ignore.has(lc(name))) continue;
  pub.push({ name, pushed: String(x.pushed_at || x.pushed || '').slice(0, 10), desc: x.description || '' });
}

const res = { changed: false, oeffentlich: pub.length, neu: [], ausgeblendet: [], wieder: [], datum: [] };
const seen = new Set();
for (const a of HL.apps) {
  const m = pub.find(p => lc(p.name) === lc(a.r));
  if (m) {
    seen.add(lc(m.name));
    if (a.r !== m.name) { a.r = m.name; res.changed = true; }
    if (a.off) { delete a.off; res.wieder.push(a.id); res.changed = true; }
    if (/^\d{4}-\d{2}-\d{2}$/.test(m.pushed) && a.u !== m.pushed) { a.u = m.pushed; res.datum.push(a.id); res.changed = true; }
  } else if (!a.off) {
    a.off = 1; res.ausgeblendet.push(a.id); res.changed = true;
  }
}
for (const p of pub) if (!seen.has(lc(p.name))) res.neu.push({ repo: p.name, pushed: p.pushed, beschreibung: p.desc });

// Schutz vor einer unvollständigen Repo-Liste: lieber nichts tun als alles ausblenden
const visible = HL.apps.length - HL.apps.filter(a => a.off && !res.ausgeblendet.includes(a.id)).length;
if (!args.includes('--force') && (pub.length === 0 || res.ausgeblendet.length > Math.max(2, visible / 2))) {
  console.error(`Abbruch: Repo-Liste wirkt unvollständig (${pub.length} öffentliche Repos, ${res.ausgeblendet.length} von ${visible} Apps würden ausgeblendet). Liste prüfen oder mit --force erzwingen.`);
  process.exit(3);
}

if (res.changed) {
  HL.stand = today();
  if (!dry) save(data);
}
res.stand = HL.stand;
res.geschrieben = res.changed && !dry;
console.log(JSON.stringify(res, null, 1));
