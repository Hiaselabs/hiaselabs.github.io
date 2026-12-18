#!/usr/bin/env node
// Prüft data/apps.js. Aufruf: node tools/check.js  (Exit-Code 1 bei Fehlern)
const PLAT = new Set(['win', 'android', 'web', 'mac', 'linux']);
const COL = new Set(['c', 'm', 'g', 'o', 'r']);
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const ID = /^[a-z0-9-]+$/;
const IMG = /^img\/[a-z0-9-]+\.(webp|png|jpg|jpeg|svg)$/;
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
// Icons dürfen nur einfache SVG-Formen enthalten
const ICON_OK = /^(\s*<(path|rect|circle|ellipse|line|polyline|polygon)(\s+[a-z-]+='[^'<>"]*')*\s*\/>\s*)+$/;

function check(HL) {
  const e = [];
  if (!HL || !Array.isArray(HL.apps)) return ['HL.apps fehlt'];
  if (!DATE.test(HL.stand || '')) e.push('HL.stand ist kein Datum JJJJ-MM-TT');
  if (!HL.user) e.push('HL.user fehlt');
  if (!Array.isArray(HL.ignore)) e.push('HL.ignore muss ein Array sein');
  for (const [k, v] of Object.entries(HL.icons || {})) {
    if (!ID.test(k)) e.push(`Icon-Schlüssel „${k}“ ungültig`);
    if (typeof v !== 'string' || !ICON_OK.test(v)) e.push(`Icon „${k}“: nur path/rect/circle/ellipse/line/polyline/polygon mit Attributen in einfachen Anführungszeichen`);
  }
  const ids = new Set(), repos = new Set();
  const ign = new Set((HL.ignore || []).map(s => s.toLowerCase()));
  for (const a of HL.apps) {
    const w = `App „${a && a.id}“`;
    if (!a || !ID.test(a.id || '')) { e.push(`${w}: id fehlt oder ungültig`); continue; }
    if (ids.has(a.id)) e.push(`${w}: id doppelt`); ids.add(a.id);
    if (!a.r) e.push(`${w}: r (Repo) fehlt`);
    else {
      const r = a.r.toLowerCase();
      if (repos.has(r)) e.push(`${w}: Repo doppelt`); repos.add(r);
      if (ign.has(r)) e.push(`${w}: Repo steht in ignore`);
    }
    for (const k of ['n', 'pl', 'd']) if (typeof a[k] !== 'string' || !a[k].trim()) e.push(`${w}: ${k} fehlt`);
    if (!HL.icons || !HL.icons[a.i]) e.push(`${w}: Icon „${a.i}“ gibt es nicht`);
    if (!Array.isArray(a.p) || !a.p.length || a.p.some(x => !PLAT.has(x))) e.push(`${w}: p muss aus win|android|web|mac|linux bestehen`);
    if (!Array.isArray(a.f) || a.f.length < 2 || a.f.length > 4 || a.f.some(x => typeof x !== 'string' || !x.trim())) e.push(`${w}: f braucht 2 bis 4 Texte`);
    if (!Array.isArray(a.demo) || a.demo.length < 2 || a.demo.length > 4) e.push(`${w}: demo braucht 2 bis 4 Schritte`);
    else a.demo.forEach((s, i) => {
      if (!Array.isArray(s) || s.length !== 3 || !COL.has(s[0]) || typeof s[1] !== 'string' || !(s[2] >= 0 && s[2] <= 100)) e.push(`${w}: demo[${i}] muss [c|m|g|o|r, Text, 0-100] sein`);
    });
    if (!Array.isArray(a.links) || !a.links.length) e.push(`${w}: links fehlt`);
    else a.links.forEach((l, i) => {
      if (!Array.isArray(l) || typeof l[0] !== 'string' || !/^https:\/\/[^\s"'<>]+$/.test(l[1] || '')) e.push(`${w}: links[${i}] braucht [Text, https-URL]`);
    });
    if (a.x !== undefined && (typeof a.x !== 'string' || !a.x.trim())) e.push(`${w}: x muss ein Text sein`);
    if (a.mehr !== undefined && (!Array.isArray(a.mehr) || a.mehr.length > 8 || a.mehr.some(x => typeof x !== 'string' || !x.trim()))) e.push(`${w}: mehr braucht bis zu 8 Texte`);
    if (a.bilder !== undefined) {
      if (!Array.isArray(a.bilder) || a.bilder.length > 8) e.push(`${w}: bilder muss eine Liste mit bis zu 8 Bildern sein`);
      else a.bilder.forEach((b, i) => {
        if (!Array.isArray(b) || typeof b[1] !== 'string' || !(IMG.test(b[0] || '') || /^https:\/\/[^\s"'<>]+$/.test(b[0] || ''))) e.push(`${w}: bilder[${i}] braucht [img/name.webp oder https-URL, Bildunterschrift, 1 = Hochformat]`);
        else if (root && IMG.test(b[0]) && !fs.existsSync(path.join(root, b[0]))) e.push(`${w}: Bild ${b[0]} fehlt`);
      });
    }
    if (a.u !== undefined && !DATE.test(a.u)) e.push(`${w}: u ist kein Datum`);
    if (a.seit !== undefined && !DATE.test(a.seit)) e.push(`${w}: seit ist kein Datum`);
  }
  return e;
}

module.exports = { check };

if (require.main === module) {
  const { load } = require('./lib');
  const { HL } = load();
  const errs = check(HL);
  if (errs.length) { console.error('Fehler:\n- ' + errs.join('\n- ')); process.exit(1); }
  const on = HL.apps.filter(a => !a.off).length;
  console.log(`OK: ${HL.apps.length} Apps (${on} sichtbar), ${Object.keys(HL.icons).length} Icons, Stand ${HL.stand}`);
}
