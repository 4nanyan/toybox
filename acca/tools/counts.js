#!/usr/bin/env node
// The numbers a paper's page shows about its content (meta.counts in acca/<paper>/data/outcomes.js): the questions,
// multi-task questions and constructed-response questions the app asks, counted the way acca/shared/acca.js gathers
// them (not off, on a live outcome, stamped by both reviews). The page reads them from outcomes.js alone, because it
// must never need the part files; this script writes them, and check_paper.js fails when they are out of date.
//   node acca/tools/counts.js            write meta.counts of every paper (then node acca/tools/bump_data.js)
//   node acca/tools/counts.js --check    write nothing; exit 1 if a paper's counts are out of date
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const E = require(path.join(ROOT, 'shared', 'engine.js'));

function count(paper) {
  const U = paper.toUpperCase(), dir = path.join(ROOT, paper, 'data'), ctx = vm.createContext({ window: {} });
  vm.runInContext(fs.readFileSync(path.join(dir, 'outcomes.js'), 'utf8'), ctx);
  const P = ctx.window[`ACCA_${U}`], content = P.meta.content || [];
  content.forEach(id => { const f = path.join(dir, id + '.js'); if (fs.existsSync(f)) vm.runInContext(fs.readFileSync(f, 'utf8'), ctx); });
  const D = ctx.window[`ACCA_${U}_DATA`] || {}, outcome = {}, part = {};
  P.areas.forEach(a => a.parts.forEach(p => { part[p.id] = 1; p.outcomes.filter(o => !o.off).forEach(o => { outcome[o.id] = 1; }); }));
  const whole = m => !m.off && (m.o || []).every(o => outcome[o]) && E.live(m) && m.items.every(E.live);
  const n = { questions: 0, mtq: 0, cr: 0 };
  Object.keys(D).forEach(pid => {
    if (!part[pid] || !content.includes(pid)) return;
    n.questions += (D[pid].questions || []).filter(q => !q.off && outcome[q.o] && E.live(q)).length;
    n.mtq += (D[pid].mtq || []).filter(whole).length;
    n.cr += (D[pid].cr || []).filter(whole).length;
  });
  return { n, file: path.join(dir, 'outcomes.js'), saved: P.meta.counts || null };
}
const papers = () => fs.readdirSync(ROOT).filter(d => fs.existsSync(path.join(ROOT, d, 'data', 'outcomes.js'))).sort();
const line = n => `    counts: { questions: ${n.questions}, mtq: ${n.mtq}, cr: ${n.cr} },`;
module.exports = { count, papers };

if (require.main === module) {
  const check = process.argv.includes('--check');
  let stale = 0;
  for (const paper of papers()) {
    const { n, file, saved } = count(paper);
    const same = saved && saved.questions === n.questions && saved.mtq === n.mtq && saved.cr === n.cr;
    console.log(`${paper}: ${n.questions} questions, ${n.mtq} multi-task, ${n.cr} constructed-response${same ? '' : check ? ' (out of date)' : ' (written)'}`);
    if (same) continue;
    stale++;
    if (check) continue;
    const src = fs.readFileSync(file, 'utf8');
    // (after the syllabus line of meta, with a comment the first time)
    const out = /\n    counts: \{[^}]*\},/.test(src) ? src.replace(/\n    counts: \{[^}]*\},/, '\n' + line(n))
      : src.replace(/(\n    syllabus: '[^']*',)/, `$1\n    // what the app asks of this paper, shown on its page (written by acca/tools/counts.js)\n${line(n)}`);
    if (out === src) { console.error(`${paper}: no syllabus line in meta to put the counts after`); process.exit(1); }
    fs.writeFileSync(file, out);
  }
  if (check && stale) process.exit(1);
}
