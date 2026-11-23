#!/usr/bin/env node
// Compares a blind solver's answers with the keys: node acca/tools/review/cmp.js <solve.json> <paper> <part...>
// solve.json: { "<id>": { "a": <index | [indexes] | [col per row] | number>, "flag": "optional doubt" } }. Only the
// ids in the file are compared (a partial re-solve is fine); a number is right within half a unit of its last place.
'use strict';
const fs = require('fs'), path = require('path'); global.window = {};
const [file, paper, ...parts] = process.argv.slice(2), sol = JSON.parse(fs.readFileSync(file, 'utf8')), all = [];
parts.forEach(p => { require(path.join(__dirname, '..', '..', paper, 'data', p + '.js')); const d = window[`ACCA_${paper.toUpperCase()}_DATA`][p];
  (d.questions || []).filter(q => !q.off).forEach(q => all.push(q)); (d.mtq || []).forEach(m => m.items.forEach(q => all.push(q))); (d.cr || []).forEach(m => m.items.forEach(q => { if (q.type !== 'write') all.push(q); })); });
let ok = 0, n = 0; const bad = [], flags = [];
all.forEach(q => { const s = sol[q.id]; if (!s) return; n++;
  const k = q.answer; let same;
  if (q.type === 'fill') { const gl = q.lines.filter(l => l.gap).map(l => l.gap), a = [].concat(s.a); const E = require('../../shared/engine.js');
    same = a.length === gl.length && gl.every((g, i) => E.gapRight(g, a[i])); }
  else if (q.type === 'num') same = Number.isFinite(Number(s.a)) && Math.abs(Number(s.a) - k.value) <= 0.5 * Math.pow(10, -k.dp) + 1e-9;
  else { const a = q.type === 'mr' ? [].concat(s.a).sort((x, y) => x - y) : s.a; same = JSON.stringify(a) === JSON.stringify(k); }
  if (same) ok++; else bad.push(`${q.id} key ${JSON.stringify(q.type === 'num' ? k.value : q.type === 'fill' ? q.lines.filter(l => l.gap).map(l => l.gap.choose ? l.gap.answer : l.gap.value) : k)} solver ${JSON.stringify(s.a)}${s.flag ? ' | ' + s.flag : ''}`);
  if (s.flag) flags.push(q.id + ': ' + s.flag); });
const missing = Object.keys(sol).filter(id => !all.some(q => q.id === id));
console.log('compared', n, 'agree', ok, 'disagree', bad.length); bad.forEach(x => console.log('  DIFF', x)); flags.forEach(x => console.log('  flag', x));
if (missing.length) console.log('ids in the file but not in these parts:', missing.join(' '));
process.exit(bad.length ? 1 : 0);
