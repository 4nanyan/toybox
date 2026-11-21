#!/usr/bin/env node
// Adds 'solve' to the review stamps of items that a second blind solve agreed with (after a fact check left them
// ['fact']): node acca/tools/review/stamp.js <paper> <part> <id,id,...>. Edits the part file's text in place, only the
// rev of those items; prints what it stamped.
'use strict';
const fs = require('fs'), path = require('path');
const [paper, part, list] = process.argv.slice(2), f = path.join(__dirname, '..', '..', paper, 'data', part + '.js');
let s = fs.readFileSync(f, 'utf8'); const done = [];
for (const id of (list || '').split(',').filter(Boolean)) {
  const m = new RegExp(`["']?id["']?:\\s*["']${id.replace(/[-]/g, '\\-')}["']`).exec(s); if (!m) { console.log('not found', id); continue; }
  const from = m.index + m[0].length, rest = s.slice(from), nx = /["']?id["']?:\s*["'][a-z0-9]+-\d{2}["']/.exec(rest), end = from + (nx ? nx.index : rest.length);
  const seg = s.slice(m.index, end), fixed = seg.replace(/(["']?rev["']?:\s*)\[\s*["']fact["']\s*\]/, "$1['solve', 'fact']");
  if (fixed === seg) { console.log('no [\'fact\'] stamp to complete', id); continue; }
  s = s.slice(0, m.index) + fixed + s.slice(end); done.push(id);
}
fs.writeFileSync(f, s); console.log('stamped', done.length, done.join(' '));
