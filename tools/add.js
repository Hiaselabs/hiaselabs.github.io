#!/usr/bin/env node
// Neue Apps aufnehmen oder bestehende ändern.
// Aufruf: node tools/add.js neu.json
// neu.json: {"icons":{"schluessel":"<path d='…'/>"}, "apps":[{…}, …]}  (oder nur ein Array von Apps)
// - App mit neuer id: wird vorne eingefügt (neueste zuerst), „seit“ = heute, falls nicht gesetzt.
// - App mit bekannter id: nur die angegebenen Felder werden überschrieben.
// Danach wird geprüft (tools/check.js); bei Fehlern wird nichts geschrieben.
const fs = require('fs');
const { load, save, today } = require('./lib');
const { check } = require('./check');

const file = process.argv[2];
if (!file) { console.error('Aufruf: node tools/add.js neu.json'); process.exit(2); }
let inp = JSON.parse(fs.readFileSync(file, 'utf8'));
if (Array.isArray(inp)) inp = { apps: inp };

const data = load();
const { HL } = data;
const t = today();
const neu = [], geaendert = [];

Object.assign(HL.icons, inp.icons || {});
for (const a of inp.apps || []) {
  const old = HL.apps.find(x => x.id === a.id);
  if (old) {
    Object.assign(old, a);
    for (const k of Object.keys(a)) if (a[k] === null) delete old[k];
    geaendert.push(a.id);
  } else {
    const n = Object.assign({ seit: t }, a);
    if (!n.u) n.u = t;
    HL.apps.unshift(n);
    neu.push(a.id);
  }
}
if (neu.length || geaendert.length || inp.icons) HL.stand = t;

const errs = check(HL);
if (errs.length) {
  console.error('Nicht geschrieben, Fehler:\n- ' + errs.join('\n- '));
  process.exit(1);
}
save(data);
console.log(JSON.stringify({ neu, geaendert, stand: HL.stand, apps: HL.apps.length }, null, 1));
