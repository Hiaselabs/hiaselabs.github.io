// Gemeinsame Funktionen: data/apps.js lesen und im gleichen Format zurückschreiben.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const FILE = path.join(__dirname, '..', 'data', 'apps.js');

function load(file = FILE) {
  const src = fs.readFileSync(file, 'utf8');
  const head = src.slice(0, src.indexOf('window.HL='));
  const ctx = { window: {} };
  vm.runInNewContext(src, ctx, { filename: file });
  if (!ctx.window.HL) throw new Error('window.HL fehlt in ' + file);
  return { HL: ctx.window.HL, head };
}

const ORDER = ['id', 'r', 'n', 'i', 'p', 'pl', 'd', 'f', 'demo', 'links', 'x', 'mehr', 'bilder', 'u', 'seit', 'wip', 'off'];
function sortKeys(a) {
  const o = {};
  for (const k of ORDER) if (a[k] !== undefined) o[k] = a[k];
  for (const k of Object.keys(a)) if (!(k in o)) o[k] = a[k];
  return o;
}

function save(data, file = FILE) {
  const { HL, head } = data;
  const icons = Object.entries(HL.icons).map(([k, v]) => JSON.stringify(k) + ':' + JSON.stringify(v)).join(',\n');
  const apps = HL.apps.map(a => JSON.stringify(sortKeys(a))).join(',\n');
  const out = head + 'window.HL={\n' +
    'stand:' + JSON.stringify(HL.stand) + ',\n' +
    'user:' + JSON.stringify(HL.user) + ',\n' +
    'ignore:' + JSON.stringify(HL.ignore) + ',\n' +
    'icons:{\n' + icons + '\n},\n' +
    'apps:[\n' + apps + '\n]};\n';
  fs.writeFileSync(file, out, 'utf8');
}

// Heutiges Datum in deutscher Zeit als JJJJ-MM-TT
function today() {
  try {
    return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Berlin' }).format(new Date());
  } catch (_) {
    const d = new Date();
    const p = n => String(n).padStart(2, '0');
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }
}

module.exports = { load, save, today, FILE };
