#!/usr/bin/env node
// Checks the content of every ACCA paper (acca/<paper>/data/): the format in acca/tools/FORMAT.md, ids against the
// paper's lock file (an id once live never disappears), answer keys, a reason for every wrong option, a lesson for
// every outcome, coverage per outcome and type, near-duplicate stems, where the keys sit and how long they are, and
// the course list in shared/toybox.js. Run: node acca/tools/check_paper.js [--paper bt] [--lock] (--lock adds every
// current id to the lock file: acca/tools/ids.lock for BT, ids-<paper>.lock for the others).
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const pi = process.argv.indexOf('--paper'), ONLY = pi > 0 ? process.argv[pi + 1] : null;
const PAPERS = fs.readdirSync(ROOT).filter(d => fs.existsSync(path.join(ROOT, d, 'data', 'outcomes.js')) && (!ONLY || d === ONLY)).sort();
let total = 0;
PAPERS.forEach(paper => { total += check(paper); });
if (!PAPERS.length) { console.log('no such paper'); process.exit(1); }
process.exit(total ? 1 : 0);

function check(PAPER) {
const U = PAPER.toUpperCase(), DATA = path.join(ROOT, PAPER, 'data');
// The rules that differ between papers (FORMAT.md): BT and LW are words, with 1- and 2-mark questions (and BT has
// numbers only in economics); MA and FA are mostly calculation, every Section A question worth 2 marks, with tables
// and charts
const MA = !['bt', 'lw'].includes(PAPER);
const ctx = { window: {} };
vm.createContext(ctx);
const run = f => vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f });
run(path.join(DATA, 'outcomes.js'));
const BT = ctx.window[`ACCA_${U}`];
const partFiles = fs.readdirSync(DATA).filter(f => /^[a-i]\d+[a-z]?\.js$/.test(f)).sort();
partFiles.forEach(f => run(path.join(DATA, f)));
const DATA_ = ctx.window[`ACCA_${U}_DATA`] || {};
console.log(`== ${U}`);

const errors = [], warns = [];
const err = (where, m) => errors.push(`${where}: ${m}`), warn = (where, m) => warns.push(`${where}: ${m}`);
const isStr = s => typeof s === 'string' && s.trim().length > 0;
const words = s => String(s).toLowerCase().match(/[a-z0-9%$]+/g) || [];
const BANNED = /\b(all|none) of the above\b|<[a-z]/i;

const outcomes = new Map(), parts = new Map();
BT.areas.forEach(a => a.parts.forEach(p => {
  parts.set(p.id, { area: a.id, p });
  if (p.storageKey !== `acca-${PAPER}-${p.id}-v1`) err(p.id, 'storage key');
  if (!/^[A-I]\d{1,2}(\([a-c]\))?$/.test(p.code || '')) err(p.id, 'part code like A1 (or C1(a) for a part of one)');
  p.outcomes.forEach(o => {
    if (outcomes.has(o.id)) err(o.id, 'outcome id twice'); outcomes.set(o.id, { area: a.id, part: p.id, o });
    // (a ref names the study guide's codes: A1(a), C1(a)(iv), C1(a)(iv)-(vi), several joined by commas, or a span A1-A2)
    const REF = /^[A-I]\d{1,2}(\([a-p]\)(\([ivx]+\)(-\([ivx]+\))?)?)?$/;
    if (!o.off && !(String(o.ref || '').split(', ').every(t => REF.test(t)) || /^[A-I]\d{1,2}-[A-I]\d{1,2}$/.test(o.ref || ''))) err(o.id, `ref ${o.ref}`);
  });
}));

const ids = new Set(), stems = [];
const stats = { lw1: 0, questions: 0, live: 0, mtq: 0, mtqLive: 0, byType: {}, byOutcome: {}, keyPos: [0, 0, 0, 0, 0, 0], longestKey: 0, mcCount: 0 };

function checkQ(q, where, partId, inMtq) {
  if (!q || typeof q !== 'object') return err(where, 'not an object');
  if (!isStr(q.id)) return err(where, 'no id');
  where = q.id;
  if (ids.has(q.id)) err(where, 'id twice'); ids.add(q.id);
  // (an outcome outside the syllabus is never asked: its items keep their ids and are not checked further)
  if (!inMtq && outcomes.has(q.o) && outcomes.get(q.o).o.off) return false;
  // (a question retired by hand: off: true keeps its id and is never asked)
  if (q.off) { ids.add(q.id); return false; }
  if (!inMtq) {
    if (!outcomes.has(q.o)) err(where, `unknown outcome ${q.o}`);
    else if (outcomes.get(q.o).part !== partId) err(where, `outcome ${q.o} is not in part ${partId}`);
    if (!new RegExp(`^${q.o}-\\d{2}$`).test(q.id)) err(where, 'id must be <outcome>-NN');
  }
  // (MA and FA: a task of a multi-task question may be large, as the specimens set them: a statement to complete for up
  // to all but 4 of the question's marks; whole marks)
  // (inMtq === 'cr': a task of a Section C constructed-response question, worth up to the question's marks)
  const inCr = inMtq === 'cr';
  const taskMax = inCr ? Math.max(...(BT.meta.exam.crMarksList || [BT.meta.exam.crMarks])) : BT.meta.exam.mtqMarks - 4;
  // (FR's Section B cases are five objective test questions of 2 marks, as ACCA sets them)
  if (BT.meta.exam.mtqTaskMarks && inMtq === true && q.marks !== BT.meta.exam.mtqTaskMarks) err(where, `a case question is worth ${BT.meta.exam.mtqTaskMarks} marks`);
  // (LW: a 4-mark grid task, as two of the specimen's case studies have)
  const lw4 = PAPER === 'lw' && inMtq && q.marks === 4 && q.type === 'match';
  if (MA ? (inMtq ? !(Number.isInteger(q.marks) && q.marks >= 1 && q.marks <= taskMax) : q.marks !== 2) : q.marks !== 1 && q.marks !== 2 && !lw4) err(where, MA ? `marks: 2 in Section A, 1-${taskMax} for a task` : 'marks must be 1 or 2 (LW: a 4-mark grid task)');
  // (LW's specimen: a 1-mark question is one answer of 3)
  if (PAPER === 'lw' && !inMtq && q.marks === 1 && (q.type === 'mr' || (q.type === 'mc' && Array.isArray(q.options) && q.options.length === 2))) stats.lw1++;
  if (q.table != null) checkTable(q.table, where);
  if (q.chart != null) checkChart(q.chart, where);
  if (![1, 2, 3].includes(q.diff)) err(where, 'diff must be 1, 2 or 3');
  if (!isStr(q.stem)) err(where, 'no stem');
  if (!isStr(q.why) && q.type !== 'write') err(where, 'no why');
  else if (!isStr(q.why)) {} else if (words(q.why).length > 70) warn(where, `why has ${words(q.why).length} words (60 aimed)`);
  if (!Array.isArray(q.rev)) err(where, 'rev must be an array');
  [q.stem, q.why].concat(q.options || [], q.rows || [], q.cols || []).forEach(s => { if (typeof s === 'string' && BANNED.test(s)) err(where, `banned text: ${s.slice(0, 40)}`); });
  stats.byType[q.type] = (stats.byType[q.type] || 0) + 1;
  const opts = q.options;
  const wrongAll = keys => {
    opts.forEach((_, i) => { if (!keys.includes(i) && !isStr(q.wrong && q.wrong[i])) err(where, `no reason for wrong option ${i}`); });
    if (q.wrong) Object.keys(q.wrong).forEach(k => { if (keys.includes(Number(k))) err(where, `a reason given for key ${k}`); });
  };
  // The exam's shapes (ACCA specimen, 2026-11-19): 1 mark: one of 3, True/False or Yes/No (2), or TWO of 3;
  // 2 marks: one of 4, TWO of 4-5 (FA also FOUR of 8), a grid of 2-4 rows. A multi-task question's items: 2 marks each, a grid of up
  // to 4 rows, a pick of up to FOUR of 8, or one of 3-4
  const TF = o => Array.isArray(o) && o.length === 2 && /^(true|yes)$/i.test(o[0]) && /^(false|no)$/i.test(o[1]);
  if (q.type === 'mc') {
    const want = inMtq ? [3, 4] : q.marks === 1 ? [2, 3] : [4, 4];
    if (!Array.isArray(opts) || opts.length < want[0] || opts.length > want[1] || !opts.every(isStr)) return err(where, `mc at ${q.marks} mark${q.marks > 1 ? 's' : ''} needs ${want[0]}-${want[1]} options`);
    if (opts.length === 2 && !TF(opts)) err(where, 'a 2-option item is True/False or Yes/No');
    if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= opts.length) return err(where, 'mc answer out of range');
    if (new Set(opts.map(s => s.trim().toLowerCase())).size !== opts.length) err(where, 'options repeat');
    wrongAll([q.answer]);
    stats.keyPos[q.answer]++; stats.mcCount++;
    const len = opts.map(s => s.length), max = Math.max(...len);
    if (len[q.answer] === max && len.filter(l => l === max).length === 1) stats.longestKey++;
  } else if (q.type === 'mr') {
    // (FA's Section A also asks FOUR of 8 at 2 marks: its examiner's reports, 2025)
    const four = PAPER === 'fa' && !inMtq && q.marks === 2 && Array.isArray(q.answer) && q.answer.length === 4;
    const want = inMtq || four ? [4, 8] : q.marks === 1 ? [3, 3] : [4, 5];
    if (!Array.isArray(opts) || opts.length < want[0] || opts.length > want[1] || !opts.every(isStr)) return err(where, `mr at ${q.marks} mark${q.marks > 1 ? 's' : ''} needs ${want[0]}-${want[1]} options`);
    const a = q.answer;
    if (!Array.isArray(a) || a.length < 2 || a.length >= opts.length || !a.every(i => Number.isInteger(i) && i >= 0 && i < opts.length)) return err(where, 'mr answer: 2 or more keys, not all, in range');
    if (!inMtq && a.length !== 2 && !four) err(where, 'Section A asks for TWO only (FA: or FOUR of 8)');
    if (inMtq && a.length > 4) err(where, 'at most FOUR keys');
    if (a.some((v, i) => i && a[i - 1] >= v)) err(where, 'mr answer must be sorted, no repeats');
    const N = ['', '', 'TWO', 'THREE', 'FOUR', 'FIVE'][a.length];
    if (!new RegExp(`\\b${N}\\b`).test(q.stem)) err(where, `mr stem must say ${N}`);
    wrongAll(a);
  } else if (q.type === 'match') {
    // (MA and FA's multi-task questions use long Yes/No grids, up to 16 rows, as the specimens do)
    const maxRows = MA && inMtq ? 16 : 4;
    if (!Array.isArray(q.rows) || q.rows.length < 2 || q.rows.length > maxRows || !q.rows.every(isStr)) return err(where, `match needs 2-${maxRows} rows`);
    if (!Array.isArray(q.cols) || q.cols.length < 2 || q.cols.length > 4 || !q.cols.every(isStr)) return err(where, 'match needs 2-4 cols');
    if (!Array.isArray(q.answer) || q.answer.length !== q.rows.length || !q.answer.every(i => Number.isInteger(i) && i >= 0 && i < q.cols.length)) err(where, 'match answer: a col per row');
  } else if (q.type === 'num') {
    const a = q.answer;
    if (!a || !Number.isFinite(a.value) || !Number.isInteger(a.dp) || a.dp < 0 || a.dp > 4) return err(where, 'num answer { value, dp, unit }');
    if (Number(a.value.toFixed(a.dp)) !== a.value) err(where, 'num value is not rounded to dp');
    if (!Array.isArray(q.steps) || !q.steps.length) err(where, 'num needs steps');
  } else if (q.type === 'fill') {
    // A statement or working with gaps (FORMAT.md "Fill"): multi-task questions of MA and FA only
    if (!MA || !inMtq) return err(where, 'fill only in a multi-task or constructed-response question of MA, FA or FR');
    if (!Array.isArray(q.lines) || q.lines.length < 3 || q.lines.length > 30) return err(where, 'fill needs 3-30 lines');
    let gaps = 0;
    q.lines.forEach((l, k) => {
      if (!l || !isStr(l.t)) return err(where, `line ${k}: t`);
      if (BANNED.test(l.t)) err(where, `banned text: ${l.t.slice(0, 40)}`);
      if (!l.gap) return;
      gaps++;
      const g = l.gap;
      if (Array.isArray(g.choose)) { if (g.choose.length < 2 || g.choose.length > 4 || !g.choose.every(isStr) || !Number.isInteger(g.answer) || g.answer < 0 || g.answer >= g.choose.length) err(where, `line ${k}: choose needs 2-4 labels and an answer index`); }
      else if (!Number.isFinite(g.value) || (g.dp != null && (!Number.isInteger(g.dp) || g.dp < 0 || g.dp > 4)) || Number(g.value.toFixed(g.dp || 0)) !== g.value) err(where, `line ${k}: gap { value, dp } rounded to dp`);
    });
    if (gaps < 2) err(where, 'fill needs 2 or more gaps');
    if (gaps > q.marks * 4) warn(where, `${gaps} gaps for ${q.marks} marks: under a quarter mark a gap`);
    if (!Array.isArray(q.steps) || !q.steps.length) err(where, 'fill needs steps (the working)');
  } else if (q.type === 'write') {
    // A written answer (FORMAT.md "Write"): Section C only; a marking guide of points and a model answer
    if (!inCr) return err(where, 'write only in a Section C constructed-response question');
    if (!Array.isArray(q.guide) || q.guide.length < 2 || !q.guide.every(g => g && isStr(g.p) && Number.isInteger(g.m) && g.m >= 1 && g.m <= 4)) return err(where, 'write needs a guide: [{ p: point, m: 1-4 marks }], 2 or more');
    const gm = q.guide.reduce((x, g) => x + g.m, 0);
    if (gm < q.marks) err(where, `the guide's points add up to ${gm}, under the task's ${q.marks} marks`);
    if (!isStr(q.model) || words(q.model).length < 40) err(where, 'write needs a model answer of 40 words or more');
    [q.model].concat(q.guide.map(g => g.p)).forEach(t => { if (BANNED.test(t)) err(where, `banned text: ${t.slice(0, 40)}`); });
  } else err(where, `unknown type ${q.type}`);
  const live = Array.isArray(q.rev) && q.rev.includes('solve') && q.rev.includes('fact');
  if (!inMtq) {
    if (PAPER === 'bt' && q.type === 'num' && !/^a[45]/.test(q.o)) err(where, 'number entry only in economics (A4, A5): the exam has almost no calculations');
    if (PAPER === 'lw' && q.type === 'num') err(where, 'no number entry: the law exam asks no calculations');
    stats.questions++; if (live) stats.live++;
    const bo = stats.byOutcome[q.o] = stats.byOutcome[q.o] || { all: 0, live: 0, m2: 0, types: {} };
    bo.all++; if (live) bo.live++; if (q.marks === 2) bo.m2++; bo.types[q.type] = 1;
    stems.push({ id: q.id, w: new Set(trigrams(q.stem)) });
  }
  return live;
}
// A lesson (FORMAT.md, "Lessons as a deck")
const ICONS = 'building people stakeholders scale law shield globe chart coins factory leaf cpu target layers arrows handshake search cycle flag lock book bulb warning money growth'.split(' ');
const SHAPES = ['down', 'up', 'flat', 'steepdown', 'flatdown', 'u', 'mc', 'mrdown', 'fixed', 'variable', 'semi', 'stepped'];
const ht = (x, max) => x && isStr(x.h) && words(x.h).length <= 6 && (x.t == null || (isStr(x.t) && words(x.t).length <= (max || 40)));
function checkLesson(id, L) {
  const e = m => err(id, 'lesson ' + m);
  if (!isStr(L.tldr) || L.tldr.length > 140) e('tldr: one sentence of at most 140 characters');
  // the headline of the first card: the outcome in a few words (it is set large, so it has to stay short)
  if (!isStr(L.cap) || L.cap.length > 22 || words(L.cap).length > 4) e('cap: at most 4 words and 22 characters');
  if (!ICONS.includes(L.icon)) e(`icon ${L.icon}`);
  if (!Array.isArray(L.points) || L.points.length < 3 || L.points.length > 8 || !L.points.every(p => ht(p, 40) && isStr(p.t))) e('points: 3-8 of { h, t }');
  // A point's plain-English explanation (optional; FORMAT.md): 40-130 words, no HTML
  (L.points || []).forEach((p, i) => { if (p && p.e != null && !(isStr(p.e) && words(p.e).length >= 40 && words(p.e).length <= 130 && !/<[a-z]/i.test(p.e))) e(`points[${i}].e: 40-130 words of plain text`); });
  if (L.terms && !(Array.isArray(L.terms) && L.terms.every(t => isStr(t.t) && isStr(t.d)))) e('terms');
  if (L.example && !(isStr(L.example.scenario) && Array.isArray(L.example.steps) && L.example.steps.every(isStr) && isStr(L.example.answer))) e('example');
  if (L.traps && !(Array.isArray(L.traps) && L.traps.every(t => t && isStr(t.wrong) && isStr(t.right)))) e('traps: { wrong, right }');
  const c = L.check;
  if (!c || !isStr(c.q) || !Array.isArray(c.options) || c.options.length !== 3 || !c.options.every(isStr) || ![0, 1, 2].includes(c.answer) || !isStr(c.why)) e('check: { q, options (3), answer, why }');
  const v = L.visual; if (!v) return;
  const n = (a, lo, hi) => Array.isArray(a) && a.length >= lo && a.length <= hi;
  const ok = {
    matrix: () => v.x && v.y && isStr(v.x.label) && isStr(v.y.label) && v.cells && ['tl', 'tr', 'bl', 'br'].every(k => ht(v.cells[k], 12)),
    forces: () => ht(v.centre, 14) && n(v.around, 4, 4) && v.around.every(x => ht(x, 14)),
    chain: () => n(v.primary, 3, 6) && n(v.support, 2, 5) && v.primary.concat(v.support).every(x => ht(x, 14)),
    cycle: () => n(v.steps, 3, 6) && v.steps.every(x => ht(x, 14)),
    flow: () => n(v.steps, 2, 6) && v.steps.every(x => ht(x, 16)),
    compare: () => n(v.cols, 2, 4) && n(v.rows, 2, 7) && v.rows.every(r => isStr(r.h) && Array.isArray(r.cells) && r.cells.length === v.cols.length && r.cells.every(c => isStr(c) && words(c).length <= 10)),
    scale: () => ht(v.left, 14) && ht(v.right, 14) && (!v.marks || (n(v.marks, 0, 5) && v.marks.every(m => isStr(m.h) && m.at >= 0 && m.at <= 100))),
    curve: () => isStr(v.x) && isStr(v.y) && n(v.lines, 1, 4) && v.lines.every(l => isStr(l.label) && SHAPES.includes(l.shape)),
    chart: () => { const before = errors.length; checkChart(Object.assign({}, v, { kind: v.type }), id); return errors.length === before; }
  }[v.kind];
  if (!ok) return e(`visual kind ${v.kind}`);
  if (!isStr(v.title)) e('visual title');
  if (!ok()) e(`visual ${v.kind}: shape or sizes`);
}
// A table in a question: { caption (optional), head: [labels], rows: [[cells]] }, cells strings or numbers, every
// row as long as the head; a chart: { kind: line | scatter | bar, title, x, y (axis labels), series: [{ label,
// points: [[x, y], ...] }] } (bar: x may be a label)
function checkTable(t, where) {
  if (!t || !Array.isArray(t.head) || !t.head.length || t.head.length > 6 || !Array.isArray(t.rows) || !t.rows.length || t.rows.length > 14) return err(where, 'table: head (1-6) and rows (1-14)');
  if (t.caption != null && !isStr(t.caption)) err(where, 'table caption');
  if (!t.rows.every(r => Array.isArray(r) && r.length === t.head.length && r.every(c => typeof c === 'string' || Number.isFinite(c)))) err(where, 'table: every row as long as the head, cells strings or numbers');
}
const CHARTS = ['line', 'scatter', 'bar'];
function checkChart(c, where) {
  if (!c || !CHARTS.includes(c.kind) || !isStr(c.x) || !isStr(c.y) || !Array.isArray(c.series) || !c.series.length || c.series.length > 4) return err(where, 'chart: kind, x, y, series (1-4)');
  if (!c.series.every(s => isStr(s.label) && Array.isArray(s.points) && s.points.length >= 2 && s.points.length <= 24 && s.points.every(p => Array.isArray(p) && p.length === 2 && (Number.isFinite(p[0]) || (c.kind === 'bar' && isStr(p[0]))) && Number.isFinite(p[1])))) err(where, 'chart: each series { label, points: 2-24 of [x, y] }');
}
function trigrams(s) { const w = words(s), out = []; for (let i = 0; i + 2 < w.length; i++) out.push(w[i] + ' ' + w[i + 1] + ' ' + w[i + 2]); return out; }

for (const f of partFiles) {
  const id = f.replace('.js', ''), d = DATA_[id];
  if (!parts.has(id)) { err(f, 'no such part in outcomes.js'); continue; }
  if (!d) { err(f, `does not set ACCA_${U}_DATA.${id}`); continue; }
  const P = parts.get(id).p;
  P.outcomes.filter(o => !o.off).forEach(o => {
    const L = d.lessons && d.lessons[o.id];
    if (!L) return err(o.id, 'no lesson');
    checkLesson(o.id, L);
  });
  Object.keys(d.lessons || {}).forEach(k => { if (!P.outcomes.some(o => o.id === k)) err(f, `lesson for unknown outcome ${k}`); });
  (d.questions || []).forEach((q, i) => checkQ(q, `${f}#${i}`, id, false));
  (d.mtq || []).forEach((m, i) => {
    const where = m && m.id || `${f} mtq#${i}`;
    if (!m || !/^mtq-[a-i]\d+[a-z]?-\d{2}$/.test(m.id)) return err(where, 'mtq id mtq-<part>-NN');
    if (m.table != null) checkTable(m.table, where);
    if (m.chart != null) checkChart(m.chart, where);
    if (BT.meta.exam.mtqAreas && !BT.meta.exam.mtqAreas.includes(parts.get(id).area)) err(where, `the exam has multi-task questions only in area ${BT.meta.exam.mtqAreas.join(', ')}`);
    if (ids.has(m.id)) err(where, 'id twice'); ids.add(m.id);
    if (m.area !== parts.get(id).area) err(where, 'area');
    if (!Array.isArray(m.o) || !m.o.length || !m.o.every(x => outcomes.has(x))) err(where, 'outcomes');
    if (!isStr(m.scenario)) err(where, 'no scenario');
    if (!Array.isArray(m.items) || !m.items.length) return err(where, 'no items');
    if (m.off || m.o.some(x => outcomes.has(x) && outcomes.get(x).o.off)) { m.items.forEach(q => ids.add(q.id)); return; }
    let sum = 0, allLive = true;
    m.items.forEach((q, k) => {
      if (q.id !== `${m.id}-${k + 1}`) err(where, `item ${k + 1} id must be ${m.id}-${k + 1}`);
      if (!checkQ(q, `${where}-${k + 1}`, id, true)) allLive = false; sum += q.marks || 0;
    });
    if (sum !== BT.meta.exam.mtqMarks) err(where, `items add up to ${sum}, not ${BT.meta.exam.mtqMarks}`);
    if (PAPER === 'bt' && !m.items.every(q => q.marks === 2)) warn(where, 'the exam builds a multi-task question from two 2-mark tasks');
    stats.mtq++;
    if (allLive && Array.isArray(m.rev) && m.rev.includes('solve') && m.rev.includes('fact')) stats.mtqLive++;
  });
  // Section C (Applied Skills): constructed-response questions, the shape of a multi-task question (FORMAT.md "Write")
  (d.cr || []).forEach((m, i) => {
    const where = m && m.id || `${f} cr#${i}`, X = BT.meta.exam;
    if (!X.cr) return err(where, 'this paper has no Section C');
    if (!m || !/^cr-[a-i]\d+[a-z]?-\d{2}$/.test(m.id)) return err(where, 'cr id cr-<part>-NN');
    if (m.table != null) checkTable(m.table, where);
    if (m.chart != null) checkChart(m.chart, where);
    if (X.crAreas && (Array.isArray(X.crMarksList) && X.crAreas.length === X.crMarksList.length
      ? !X.crMarksList.some((mk, i) => mk === (m.items || []).reduce((s, q) => s + (q.marks || 0), 0) && X.crAreas[i].includes(parts.get(id).area))
      : !X.crAreas.some(g => g.includes(parts.get(id).area)))) err(where, `Section C questions come from area ${X.crAreas.join(', ')}`);
    if (ids.has(m.id)) err(where, 'id twice'); ids.add(m.id);
    if (m.area !== parts.get(id).area) err(where, 'area');
    if (!Array.isArray(m.o) || !m.o.length || !m.o.every(x => outcomes.has(x))) err(where, 'outcomes');
    if (!isStr(m.scenario)) err(where, 'no scenario');
    if (!Array.isArray(m.items) || m.items.length < 2) return err(where, 'two or more tasks');
    let sum = 0, allLive = true;
    m.items.forEach((q, k) => {
      if (q.id !== `${m.id}-${k + 1}`) err(where, `item ${k + 1} id must be ${m.id}-${k + 1}`);
      if (!checkQ(q, `${where}-${k + 1}`, id, 'cr')) allLive = false; sum += q.marks || 0;
    });
    const allowed = Array.isArray(X.crMarksList) ? X.crMarksList : [X.crMarks];
    if (!allowed.includes(sum)) err(where, `tasks add up to ${sum}, not ${allowed.join(' or ')}`);
    stats.cr = (stats.cr || 0) + 1;
    if (allLive && Array.isArray(m.rev) && m.rev.includes('solve') && m.rev.includes('fact')) stats.crLive = (stats.crLive || 0) + 1;
  });
}

// The exam's styles in each part: gap fill, True/False or Yes/No, statement pairs, a NOT/FALSE question; at most one
// calculation per economics outcome
for (const f of PAPER === 'bt' ? partFiles : []) {
  const id = f.replace('.js', ''), d = DATA_[id]; if (!d) continue;
  const qs = (d.questions || []).filter(q => !q.off && outcomes.has(q.o) && !outcomes.get(q.o).o.off);
  if (!qs.length) continue;
  const has = re => qs.some(q => re(q));
  if (!has(q => /_{3,}/.test(q.stem))) warn(id, 'no gap-fill question');
  if (!has(q => q.type === 'match' && q.cols.length === 2 && /^(true|yes)$/i.test(q.cols[0]))) warn(id, 'no True/False or Yes/No grid');
  if (!has(q => q.type === 'mc' && q.options.some(o => /^both\b/i.test(o)) && q.options.some(o => /^neither\b/i.test(o)))) warn(id, 'no statement-pair question (1 only / 2 only / both / neither)');
  if (!has(q => /\b(NOT|FALSE|LEAST)\b/.test(q.stem))) warn(id, 'no NOT / FALSE / LEAST question');
  const nums = {}; qs.filter(q => q.type === 'num').forEach(q => { nums[q.o] = (nums[q.o] || 0) + 1; });
  Object.entries(nums).forEach(([o, n]) => { if (n > 1) warn(o, `${n} number-entry questions (1 at most)`); });
}

// The course list (shared/toybox.js ACCA_<PAPER>_PARTS, ACCA_<PAPER>_LIVE) must match the syllabus: parts in code order,
// live outcomes per part, the parts with content
{
  const src = fs.readFileSync(path.join(ROOT, '..', 'shared', 'toybox.js'), 'utf8');
  const m = new RegExp(`const ACCA_${U}_PARTS = (\\[[\\s\\S]*?\\n\\s*\\]);`).exec(src), l = new RegExp(`const ACCA_${U}_LIVE = (\\[[^\\]]*\\]);`).exec(src);
  if (!m || !l) err('shared/toybox.js', `ACCA_${U}_PARTS / ACCA_${U}_LIVE not found`);
  else {
    const listed = vm.runInNewContext(m[1]), live = vm.runInNewContext(l[1]);
    const want = [];
    BT.areas.forEach(a => a.parts.slice().sort((x, y) => x.code.localeCompare(y.code, 'en', { numeric: true }))
      .forEach(p => want.push([p.id, p.code, p.outcomes.filter(o => !o.off).length])));
    const got = listed.map(([id, code, n]) => [id, code, n]);
    if (JSON.stringify(got) !== JSON.stringify(want)) err('shared/toybox.js', `ACCA_${U}_PARTS differs from outcomes.js: ${JSON.stringify(want.filter((w, i) => JSON.stringify(w) !== JSON.stringify(got[i])).slice(0, 3))}`);
    if (JSON.stringify(live.slice().sort()) !== JSON.stringify((BT.meta.content || []).slice().sort())) err('shared/toybox.js', `ACCA_${U}_LIVE differs from meta.content`);
  }
}

// The paper's page loads the syllabus with the page itself (a script tag): its ?v= is the data version (DATA_V in
// acca/shared/acca.js), so one copy is kept and a change of the data reaches the page
{
  const dv = (/const DATA_V = '([^']+)'/.exec(fs.readFileSync(path.join(ROOT, 'shared', 'acca.js'), 'utf8')) || [])[1];
  const pg = fs.readFileSync(path.join(ROOT, PAPER, 'index.html'), 'utf8'), tag = /<script src="data\/outcomes\.js\?v=([^"]+)"><\/script>/.exec(pg);
  if (!tag) err(`${PAPER}/index.html`, 'no script tag for data/outcomes.js (the paper\'s page draws from it)');
  else if (tag[1] !== dv) err(`${PAPER}/index.html`, `data/outcomes.js?v=${tag[1]} differs from DATA_V ${dv} (run node acca/tools/bump_data.js)`);
}

// The pages load exactly the parts listed in meta.content
const listed = (BT.meta.content || []).slice().sort(), have = partFiles.map(f => f.replace('.js', ''));
have.filter(x => !listed.includes(x)).forEach(x => err('outcomes.js', `part file ${x}.js is not in meta.content`));
listed.filter(x => !have.includes(x)).forEach(x => warn('outcomes.js', `meta.content lists ${x} but ${x}.js is missing`));

// The glossary (acca/<paper>/data/glossary.js, built by build_glossary.js): every term of a live lesson has an entry,
// each definition is plain and short (FORMAT.md, "Glossary"); a definition not yet rewritten in plain English is a
// warning (the tap-to-define card still works with the lesson's definition)
{
  const gf = path.join(DATA, 'glossary.js');
  if (fs.existsSync(gf)) {
    const g = vm.createContext({ window: {} }); vm.runInContext(fs.readFileSync(gf, 'utf8'), g);
    const G = g.window[`ACCA_${U}_GLOSS`] || [], keys = new Set(G.map(e => String(e.t).toLowerCase()));
    (BT.meta.content || []).forEach(pid => { const d = ctx.window[`ACCA_${U}_DATA`][pid]; if (!d) return;
      Object.values(d.lessons || {}).forEach(L => (L.terms || []).forEach(t => { if (!keys.has(t.t.trim().toLowerCase())) err('glossary.js', `no entry for "${t.t}" (run node acca/tools/build_glossary.js ${PAPER})`); })); });
    G.forEach(e => {
      if (!e.t || !e.d || !e.p) err('glossary.js', `entry ${JSON.stringify(e).slice(0, 60)}: t, d and p needed`);
      else if (e.d.split(/\s+/).length > 30) err('glossary.js', `"${e.t}": definition over 30 words`);
      if (e.tap != null && e.tap !== 0) err('glossary.js', `"${e.t}": tap is 0 or left out`);
    });
    const todo = G.filter(e => !e.plain).length;
    if (todo) warn('glossary.js', `${todo} definitions not yet in plain English`);
  } else if ((BT.meta.content || []).length) warn('glossary.js', 'missing (run node acca/tools/build_glossary.js)');
}

// The lectures (acca/<paper>/data/lectures.js, built by acca/tools/lectures/build.js): live outcomes only, YouTube
// ids of 11 characters, real chapters, at most four videos an outcome, and the map behind it checked twice
{
  const lf = path.join(DATA, 'lectures.js');
  if (fs.existsSync(lf)) {
    const g = vm.createContext({ window: {} }); vm.runInContext(fs.readFileSync(lf, 'utf8'), g);
    const LX = g.window[`ACCA_${U}_LECTURES`];
    if (!LX || !LX.o || !Array.isArray(LX.chapters) || !/^https:\/\/opentuition\.com\//.test(LX.src || '')) err('lectures.js', 'src, chapters and o needed');
    else {
      const chs = new Set(LX.chapters.map(c => c[0]));
      Object.entries(LX.o).forEach(([id, e]) => {
        if (!outcomes.has(id)) err('lectures.js', `${id} is not a live outcome`);
        if (!chs.has(e.ch)) err('lectures.js', `${id}: no chapter ${e.ch}`);
        if (!Array.isArray(e.v) || e.v.length > 4) err('lectures.js', `${id}: 0 to 4 videos`);
        else e.v.forEach(v => {
          if (!/^[A-Za-z0-9_-]{11}$/.test(v[0]) || !(v[1] > 0) || !chs.has(v[2]) || !isStr(v[4])) err('lectures.js', `${id}: video ${JSON.stringify(v).slice(0, 60)}`);
          // (played from a section: 0 < start < the video's length, and the section ends inside the video)
          if (v.length > 5 && (!(v[5] > 0 && v[5] < v[1]) || !(v[6] > 0 && v[5] + v[6] <= v[1]) || !isStr(v[7]))) err('lectures.js', `${id}: section of ${v[0]} ${JSON.stringify(v.slice(5)).slice(0, 60)}`);
        });
      });
      const mf = path.join(ROOT, 'tools', 'lectures', 'map', `${PAPER}.json`);
      const map = fs.existsSync(mf) ? JSON.parse(fs.readFileSync(mf, 'utf8')) : null;
      if (!map || !(map.rev || []).includes('check')) warn('lectures.js', 'the map is not checked yet (acca/tools/lectures/match.md)');
    }
  }
}

// The key must not habitually be the longest option (a learner can guess by length): per part, at most 30% of the
// questions with options (mc, and the mc tasks of multi-task questions) have the key as the one longest option
partFiles.forEach(f => {
  const id = f.replace('.js', ''), d = DATA_[id]; if (!d) return;
  const mcs = (d.questions || []).concat(...(d.mtq || []).map(m => m.items || [])).filter(q => q.type === 'mc' && Array.isArray(q.options) && q.options.length > 2 && !q.off);
  if (mcs.length < 10) return;
  const long = mcs.filter(q => { const l = q.options.map(o => String(o).length), m = Math.max(...l); return l[q.answer] === m && l.filter(x => x === m).length === 1; }).length;
  if (long / mcs.length > 0.3) warn(id, `the key is the longest option in ${Math.round(100 * long / mcs.length)}% of its mc questions (30% at most)`);
});

// Near-duplicate stems: word-trigram Jaccard above 0.8 (a stem written twice with a word changed)
for (let i = 0; i < stems.length; i++) for (let j = i + 1; j < stems.length; j++) {
  const a = stems[i].w, b = stems[j].w; if (!a.size || !b.size) continue;
  let n = 0; a.forEach(x => { if (b.has(x)) n++; });
  if (n / (a.size + b.size - n) > 0.8) warn(stems[i].id, `stem nearly the same as ${stems[j].id}`);
}

// Ids once live never disappear
const LOCK = path.join(__dirname, PAPER === 'bt' ? 'ids.lock' : `ids-${PAPER}.lock`);
const locked = fs.existsSync(LOCK) ? fs.readFileSync(LOCK, 'utf8').split('\n').filter(Boolean) : [];
locked.forEach(id => { if (!ids.has(id)) err(id, 'in ids.lock but gone (mark it off: true instead of deleting)'); });
if (process.argv.includes('--lock')) fs.writeFileSync(LOCK, Array.from(new Set(locked.concat(Array.from(ids)))).sort().join('\n') + '\n');

// Coverage: outcomes with content, questions per outcome
const filled = Array.from(outcomes.values()).filter(x => !x.o.off && fs.existsSync(path.join(DATA, x.part + '.js')));
filled.forEach(({ o }) => {
  const b = stats.byOutcome[o.id];
  if (!b || b.all < 8) warn(o.id, `${b ? b.all : 0} questions (12 aimed)`);
  else if (!b.m2) warn(o.id, 'no 2-mark question (mastery needs one)');
});
const keyShare = stats.mcCount ? stats.longestKey / stats.mcCount : 0;
if (stats.mcCount >= 20 && keyShare > 0.4) warn('mc', `the key is the longest option in ${(100 * keyShare).toFixed(0)}% of questions`);

// The numbers the paper's page shows (meta.counts, written by acca/tools/counts.js)
{
  const c = require('./counts.js').count(PAPER).n, saved = BT.meta.counts;
  if (!saved || saved.questions !== c.questions || saved.mtq !== c.mtq || saved.cr !== c.cr) err('outcomes.js', `meta.counts is out of date: run node acca/tools/counts.js (now ${JSON.stringify(c)})`);
}
console.log(`outcomes ${outcomes.size}, with content ${filled.length}; parts with files: ${partFiles.join(' ') || 'none'}`);
if (stats.lw1) warn('LW', `${stats.lw1} one-mark questions are True/False or TWO of 3: the specimen sets one answer of 3`);
console.log(`questions ${stats.questions} (live ${stats.live}); mtq ${stats.mtq} (live ${stats.mtqLive}); types ${JSON.stringify(stats.byType)}`);
console.log(`mc key positions ${stats.keyPos.slice(0, 4).join('/')}; key longest ${(100 * keyShare).toFixed(0)}%`);
warns.slice(0, 60).forEach(w => console.log('warn  ' + w)); if (warns.length > 60) console.log(`warn  ... ${warns.length - 60} more`);
errors.forEach(e => console.log('ERROR ' + e));
console.log(`${errors.length} errors, ${warns.length} warnings`);
return errors.length;
}
