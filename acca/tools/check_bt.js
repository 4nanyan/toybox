#!/usr/bin/env node
// Checks the ACCA BT content (acca/bt/data/): the format in acca/tools/FORMAT.md, ids against ids.lock (an id once
// live never disappears), answer keys, a reason for every wrong option, a lesson for every outcome, coverage per
// outcome and type, near-duplicate stems, where the keys sit and how long they are, and that a full mock can be
// built from what is live. Run: node acca/tools/check_bt.js [--lock] (--lock adds every current id to ids.lock).
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..'), DATA = path.join(ROOT, 'bt', 'data');
const ctx = { window: {} };
vm.createContext(ctx);
const run = f => vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f });
run(path.join(DATA, 'outcomes.js'));
const BT = ctx.window.ACCA_BT;
const partFiles = fs.readdirSync(DATA).filter(f => /^[a-f]\d+\.js$/.test(f)).sort();
partFiles.forEach(f => run(path.join(DATA, f)));
const DATA_ = ctx.window.ACCA_BT_DATA || {};

const errors = [], warns = [];
const err = (where, m) => errors.push(`${where}: ${m}`), warn = (where, m) => warns.push(`${where}: ${m}`);
const isStr = s => typeof s === 'string' && s.trim().length > 0;
const words = s => String(s).toLowerCase().match(/[a-z0-9%$]+/g) || [];
const BANNED = /\b(all|none) of the above\b|<[a-z]/i;

const outcomes = new Map(), parts = new Map();
BT.areas.forEach(a => a.parts.forEach(p => {
  parts.set(p.id, { area: a.id, p });
  if (p.storageKey !== `acca-bt-${p.id}-v1`) err(p.id, 'storage key');
  if (!/^[A-F]\d$/.test(p.code || '')) err(p.id, 'part code like A1');
  p.outcomes.forEach(o => {
    if (outcomes.has(o.id)) err(o.id, 'outcome id twice'); outcomes.set(o.id, { area: a.id, part: p.id, o });
    if (!o.off && !/^[A-F]\d(\([a-k]\))?(, [A-F]\d\([a-k]\))*$|^[A-F]\d-[A-F]\d$/.test(o.ref || '')) err(o.id, `ref ${o.ref}`);
  });
}));

const ids = new Set(), stems = [];
const stats = { questions: 0, live: 0, mtq: 0, mtqLive: 0, byType: {}, byOutcome: {}, keyPos: [0, 0, 0, 0, 0, 0], longestKey: 0, mcCount: 0 };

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
  if (q.marks !== 1 && q.marks !== 2) err(where, 'marks must be 1 or 2');
  if (![1, 2, 3].includes(q.diff)) err(where, 'diff must be 1, 2 or 3');
  if (!isStr(q.stem)) err(where, 'no stem');
  if (!isStr(q.why)) err(where, 'no why'); else if (words(q.why).length > 70) warn(where, `why has ${words(q.why).length} words (60 aimed)`);
  if (!Array.isArray(q.rev)) err(where, 'rev must be an array');
  [q.stem, q.why].concat(q.options || [], q.rows || [], q.cols || []).forEach(s => { if (typeof s === 'string' && BANNED.test(s)) err(where, `banned text: ${s.slice(0, 40)}`); });
  stats.byType[q.type] = (stats.byType[q.type] || 0) + 1;
  const opts = q.options;
  const wrongAll = keys => {
    opts.forEach((_, i) => { if (!keys.includes(i) && !isStr(q.wrong && q.wrong[i])) err(where, `no reason for wrong option ${i}`); });
    if (q.wrong) Object.keys(q.wrong).forEach(k => { if (keys.includes(Number(k))) err(where, `a reason given for key ${k}`); });
  };
  // The exam's shapes (ACCA specimen, 2026-11-19): 1 mark: one of 3, True/False or Yes/No (2), or TWO of 3;
  // 2 marks: one of 4, TWO of 4-5, a grid of 2-4 rows. A multi-task question's items: 2 marks each, a grid of up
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
    const want = inMtq ? [4, 8] : q.marks === 1 ? [3, 3] : [4, 5];
    if (!Array.isArray(opts) || opts.length < want[0] || opts.length > want[1] || !opts.every(isStr)) return err(where, `mr at ${q.marks} mark${q.marks > 1 ? 's' : ''} needs ${want[0]}-${want[1]} options`);
    const a = q.answer;
    if (!Array.isArray(a) || a.length < 2 || a.length >= opts.length || !a.every(i => Number.isInteger(i) && i >= 0 && i < opts.length)) return err(where, 'mr answer: 2 or more keys, not all, in range');
    if (!inMtq && a.length !== 2) err(where, 'Section A asks for TWO only');
    if (inMtq && a.length > 4) err(where, 'at most FOUR keys');
    if (a.some((v, i) => i && a[i - 1] >= v)) err(where, 'mr answer must be sorted, no repeats');
    const N = ['', '', 'TWO', 'THREE', 'FOUR', 'FIVE'][a.length];
    if (!new RegExp(`\\b${N}\\b`).test(q.stem)) err(where, `mr stem must say ${N}`);
    wrongAll(a);
  } else if (q.type === 'match') {
    if (!Array.isArray(q.rows) || q.rows.length < 2 || q.rows.length > 4 || !q.rows.every(isStr)) return err(where, 'match needs 2-4 rows');
    if (!Array.isArray(q.cols) || q.cols.length < 2 || q.cols.length > 4 || !q.cols.every(isStr)) return err(where, 'match needs 2-4 cols');
    if (!Array.isArray(q.answer) || q.answer.length !== q.rows.length || !q.answer.every(i => Number.isInteger(i) && i >= 0 && i < q.cols.length)) err(where, 'match answer: a col per row');
  } else if (q.type === 'num') {
    const a = q.answer;
    if (!a || !Number.isFinite(a.value) || !Number.isInteger(a.dp) || a.dp < 0 || a.dp > 4) return err(where, 'num answer { value, dp, unit }');
    if (Number(a.value.toFixed(a.dp)) !== a.value) err(where, 'num value is not rounded to dp');
    if (!Array.isArray(q.steps) || !q.steps.length) err(where, 'num needs steps');
  } else err(where, `unknown type ${q.type}`);
  const live = Array.isArray(q.rev) && q.rev.includes('solve') && q.rev.includes('fact');
  if (!inMtq) {
    if (q.type === 'num' && !/^a[45]/.test(q.o)) err(where, 'number entry only in economics (A4, A5): the exam has almost no calculations');
    stats.questions++; if (live) stats.live++;
    const bo = stats.byOutcome[q.o] = stats.byOutcome[q.o] || { all: 0, live: 0, m2: 0, types: {} };
    bo.all++; if (live) bo.live++; if (q.marks === 2) bo.m2++; bo.types[q.type] = 1;
    stems.push({ id: q.id, w: new Set(trigrams(q.stem)) });
  }
  return live;
}
function trigrams(s) { const w = words(s), out = []; for (let i = 0; i + 2 < w.length; i++) out.push(w[i] + ' ' + w[i + 1] + ' ' + w[i + 2]); return out; }

for (const f of partFiles) {
  const id = f.replace('.js', ''), d = DATA_[id];
  if (!parts.has(id)) { err(f, 'no such part in outcomes.js'); continue; }
  if (!d) { err(f, `does not set ACCA_BT_DATA.${id}`); continue; }
  const P = parts.get(id).p;
  P.outcomes.filter(o => !o.off).forEach(o => {
    const L = d.lessons && d.lessons[o.id];
    if (!L) return err(o.id, 'no lesson');
    if (!Array.isArray(L.points) || L.points.length < 3 || !L.points.every(isStr)) err(o.id, 'lesson needs 3+ points');
    if (L.terms && !(Array.isArray(L.terms) && L.terms.every(t => isStr(t.t) && isStr(t.d)))) err(o.id, 'lesson terms');
    if (L.example && !(isStr(L.example.scenario) && Array.isArray(L.example.steps) && isStr(L.example.answer))) err(o.id, 'lesson example');
    if (L.traps && !(Array.isArray(L.traps) && L.traps.every(isStr))) err(o.id, 'lesson traps');
  });
  Object.keys(d.lessons || {}).forEach(k => { if (!P.outcomes.some(o => o.id === k)) err(f, `lesson for unknown outcome ${k}`); });
  (d.questions || []).forEach((q, i) => checkQ(q, `${f}#${i}`, id, false));
  (d.mtq || []).forEach((m, i) => {
    const where = m && m.id || `${f} mtq#${i}`;
    if (!m || !/^mtq-[a-f]\d+-\d{2}$/.test(m.id)) return err(where, 'mtq id mtq-<part>-NN');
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
    if (!m.items.every(q => q.marks === 2)) warn(where, 'the exam builds a multi-task question from two 2-mark tasks');
    stats.mtq++;
    if (allLive && Array.isArray(m.rev) && m.rev.includes('solve') && m.rev.includes('fact')) stats.mtqLive++;
  });
}

// The exam's styles in each part: gap fill, True/False or Yes/No, statement pairs, a NOT/FALSE question; at most one
// calculation per economics outcome
for (const f of partFiles) {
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

// The pages load exactly the parts listed in meta.content
const listed = (BT.meta.content || []).slice().sort(), have = partFiles.map(f => f.replace('.js', ''));
have.filter(x => !listed.includes(x)).forEach(x => err('outcomes.js', `part file ${x}.js is not in meta.content`));
listed.filter(x => !have.includes(x)).forEach(x => warn('outcomes.js', `meta.content lists ${x} but ${x}.js is missing`));

// Near-duplicate stems: word-trigram Jaccard above 0.8 (a stem written twice with a word changed)
for (let i = 0; i < stems.length; i++) for (let j = i + 1; j < stems.length; j++) {
  const a = stems[i].w, b = stems[j].w; if (!a.size || !b.size) continue;
  let n = 0; a.forEach(x => { if (b.has(x)) n++; });
  if (n / (a.size + b.size - n) > 0.8) warn(stems[i].id, `stem nearly the same as ${stems[j].id}`);
}

// Ids once live never disappear
const LOCK = path.join(__dirname, 'ids.lock');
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

console.log(`outcomes ${outcomes.size}, with content ${filled.length}; parts with files: ${partFiles.join(' ') || 'none'}`);
console.log(`questions ${stats.questions} (live ${stats.live}); mtq ${stats.mtq} (live ${stats.mtqLive}); types ${JSON.stringify(stats.byType)}`);
console.log(`mc key positions ${stats.keyPos.slice(0, 4).join('/')}; key longest ${(100 * keyShare).toFixed(0)}%`);
warns.slice(0, 60).forEach(w => console.log('warn  ' + w)); if (warns.length > 60) console.log(`warn  ... ${warns.length - 60} more`);
errors.forEach(e => console.log('ERROR ' + e));
console.log(`${errors.length} errors, ${warns.length} warnings`);
process.exit(errors.length ? 1 : 0);
