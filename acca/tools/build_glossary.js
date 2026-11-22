#!/usr/bin/env node
// Builds each paper's glossary (acca/<paper>/data/glossary.js) from the terms of its lessons: one entry per term
// (the first lesson that defines it, in syllabus order), its definition in plain English for the tap-to-define help
// on the study pages (acca/shared/gloss.js). Entries already in the file keep their definition; a new term starts
// with its lesson's definition and `plain: 0` until its definition is rewritten in plain English (FORMAT.md,
// "Glossary"). Terms that no lesson defines any more are dropped.
// Run: node acca/tools/build_glossary.js [paper ...]   (default: every paper with content)
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const papers = process.argv.slice(2).length ? process.argv.slice(2)
  : fs.readdirSync(ROOT).filter(d => fs.existsSync(path.join(ROOT, d, 'data', 'outcomes.js')));
const run = (file, ctx) => vm.runInContext(fs.readFileSync(file, 'utf8'), ctx);

papers.forEach(paper => {
  const U = paper.toUpperCase(), DATA = path.join(ROOT, paper, 'data');
  const ctx = vm.createContext({ window: {} });
  run(path.join(DATA, 'outcomes.js'), ctx);
  const P = ctx.window[`ACCA_${U}`];
  (P.meta.content || []).forEach(id => run(path.join(DATA, `${id}.js`), ctx));
  const D = ctx.window[`ACCA_${U}_DATA`] || {};
  const out = path.join(DATA, 'glossary.js');
  const old = {};
  if (fs.existsSync(out)) {
    const g = vm.createContext({ window: {} }); run(out, g);
    (g.window[`ACCA_${U}_GLOSS`] || []).forEach(e => { old[e.t.toLowerCase()] = e; });
  }
  const seen = {}, list = [];
  P.areas.forEach(a => a.parts.slice().sort((x, y) => x.code.localeCompare(y.code, 'en', { numeric: true })).forEach(p => {
    if (!D[p.id]) return;
    p.outcomes.forEach(o => ((D[p.id].lessons[o.id] || {}).terms || []).forEach(t => {
      const k = t.t.trim().toLowerCase();
      if (seen[k]) return;
      seen[k] = true;
      const prev = old[k];
      list.push(prev ? Object.assign({ t: prev.t, d: prev.d, p: p.id }, prev.tap === 0 ? { tap: 0 } : {}, { plain: prev.plain ? 1 : 0 }, prev.kt ? { kt: prev.kt, kd: prev.kd } : {}) : { t: t.t.trim(), d: t.d.trim(), p: p.id, plain: 0 });
    }));
  }));
  const body = list.map(e => '  ' + JSON.stringify(e)).join(',\n');
  fs.writeFileSync(out, `// ACCA ${U}: the glossary for the tap-to-define help on the study pages (acca/shared/gloss.js). Written by
// acca/tools/build_glossary.js from the terms of the lessons; definitions in plain English (FORMAT.md, "Glossary").
// plain: 1 once a definition has been rewritten in plain English and reviewed. p: the part that first teaches it.
// tap: 0 for an everyday word that is not marked in the text (it stays in the part's list of key terms).
// kt, kd: the Korean term and a short Korean explanation, shown when the app's language is Korean.
window.ACCA_${U}_GLOSS = [\n${body}\n];\n`);
  const todo = list.filter(e => !e.plain).length;
  console.log(`${paper}: ${list.length} terms, ${todo} still to rewrite in plain English`);
});
