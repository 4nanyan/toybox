#!/usr/bin/env node
// Exports questions WITHOUT their keys, for a blind solver: node acca/tools/review/blind.js <paper> <part...> [--only id,id]
// [--unstamped] > file.txt. --only: just those ids; --unstamped: just the items not yet stamped ['solve', 'fact'].
'use strict';
const path = require('path');
const args = process.argv.slice(2), opt = n => { const i = args.indexOf(n); return i < 0 ? null : args.splice(i, 2)[1] || ''; };
const unstamped = args.includes('--unstamped'); if (unstamped) args.splice(args.indexOf('--unstamped'), 1);
const only = opt('--only'), ONLY = only ? new Set(only.split(',')) : null;
const [paper, ...parts] = args; global.window = {};
parts.forEach(p => require(path.join(__dirname, '..', '..', paper, 'data', p + '.js')));
const D = window[`ACCA_${paper.toUpperCase()}_DATA`];
const live = q => Array.isArray(q.rev) && q.rev.includes('solve') && q.rev.includes('fact');
const want = q => !q.off && (!ONLY || ONLY.has(q.id)) && (!unstamped || !live(q));
const tbl = t => (t ? `  TABLE${t.caption ? ' (' + t.caption + ')' : ''}:\n    ${t.head.join(' | ')}\n${t.rows.map(r => '    ' + r.join(' | ')).join('\n')}\n` : '');
const cht = c => (c ? `  CHART (${c.kind}${c.title ? ', ' + c.title : ''}; x: ${c.x}; y: ${c.y}):\n${c.series.map(s => `    ${s.label}: ${s.points.map(p => `(${p[0]}, ${p[1]})`).join(' ')}`).join('\n')}\n` : '');
function fmt(q, ind = '') {
  let s = `${ind}[${q.id}] (${q.type}, ${q.marks} mark${q.marks > 1 ? 's' : ''})\n${ind}${q.stem}\n${tbl(q.table)}${cht(q.chart)}`;
  if (q.options) q.options.forEach((o, i) => { s += `${ind}  ${i}) ${o}\n`; });
  if (q.rows) s += `${ind}  Rows:\n${q.rows.map((r, i) => `${ind}   r${i}: ${r}`).join('\n')}\n${ind}  Columns: ${q.cols.map((c, i) => i + '=' + c).join(' | ')}\n`;
  if (q.type === 'num') s += `${ind}  Answer to ${q.answer.dp} decimal places${q.answer.unit ? ', unit ' + q.answer.unit : ''}\n`;
  // (fill: the solver answers with an array, one entry per gap in order: a number, or the index of the choice)
  if (q.type === 'fill') { let g = 0; s += `${ind}  Statement${q.unit ? ' (' + q.unit + ')' : ''}; answer "a" as an array, one entry per gap G0, G1, ... in order:\n` + q.lines.map(l => `${ind}   ${l.t}: ${l.head ? '' : l.gap ? (Array.isArray(l.gap.choose) ? `G${g++} choose ${l.gap.choose.map((c, i) => i + '=' + c).join(' | ')}` : `G${g++} number to ${l.gap.dp || 0} decimal places`) : (l.v == null ? '' : l.v)}`).join('\n') + '\n'; }
  return s;
}
parts.forEach(p => { const d = D[p]; (d.questions || []).filter(want).forEach(q => console.log(fmt(q)));
  (d.mtq || []).forEach(m => { const items = m.items.filter(want); if (!items.length) return; console.log(`MULTI-TASK ${m.id}: ${m.scenario}\n${tbl(m.table)}${cht(m.chart)}`); items.forEach(q => console.log(fmt(q, '  '))); });
  // (Section C: a written task asks the solver for its own short answer, compared with the marking guide by the fact check)
  (d.cr || []).forEach(m => { const items = m.items.filter(want); if (!items.length) return; console.log(`CONSTRUCTED-RESPONSE ${m.id}: ${m.scenario}\n${tbl(m.table)}${cht(m.chart)}`); items.forEach(q => console.log(fmt(q, '  ') + (q.type === 'write' ? '  Written task: answer "a" with your own answer in note form (points you would make, with figures)\n' : ''))); }); });
