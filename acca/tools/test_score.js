#!/usr/bin/env node
// Tests of the pure parts of acca/shared/engine.js: marking every question type, a mock built from a seed and its
// marks. Run: node acca/tools/test_score.js
'use strict';
const E = require('../shared/engine.js');
let n = 0, bad = 0;
const ok = (c, m) => { n++; if (!c) { bad++; console.log('FAIL ' + m); } };

const mc = { id: 'x-01', type: 'mc', marks: 2, options: ['a', 'b', 'c', 'd'], answer: 2 };
const mr = { id: 'x-02', type: 'mr', marks: 2, options: ['a', 'b', 'c', 'd', 'e'], answer: [1, 3] };
const ma = { id: 'x-03', type: 'match', marks: 2, rows: ['r1', 'r2', 'r3'], cols: ['A', 'B'], answer: [0, 1, 1] };
const nu = { id: 'x-04', type: 'num', marks: 2, answer: { value: -1.25, dp: 2, unit: '' } };
const nu0 = { id: 'x-05', type: 'num', marks: 1, answer: { value: 12500, dp: 0, unit: '$' } };

ok(E.score(mc, 2) === 2 && E.score(mc, 1) === 0 && E.score(mc, null) === 0, 'mc');
ok(E.score(mr, [1, 3]) === 2 && E.score(mr, [3, 1]) === 2, 'mr right in any order');
ok(E.score(mr, [1]) === 0 && E.score(mr, [1, 3, 4]) === 0 && E.score(mr, []) === 0, 'mr all or nothing');
ok(E.score(ma, [0, 1, 1]) === 2 && E.score(ma, [0, 1, 0]) === 0 && E.score(ma, [0, 1, null]) === 0, 'match');
ok(E.score(nu, '-1.25') === 2 && E.score(nu, '-1.254') === 2 && E.score(nu, '-1.256') === 0, 'num rounds to dp');
ok(E.score(nu, '-1.2') === 0 && E.score(nu, 'abc') === 0 && E.score(nu, '') === 0, 'num wrong and blank');
ok(E.score(nu0, '12,500') === 1 && E.score(nu0, '$12500') === 1 && E.score(nu0, '12500.4') === 1 && E.score(nu0, '1,2500') === 0, 'num separators and signs');
const edge = { id: 'x-06', type: 'num', marks: 2, answer: { value: 1.01, dp: 2, unit: '' } };
ok(E.score(edge, '1.005') === 2 && E.score(edge, '1.0149') === 2 && E.score(edge, '1.016') === 0, 'num: a value on the rounding boundary counts');
ok(E.parseNum('\u22120.5') === -0.5 && E.parseNum('-$20') === -20 && E.parseNum('15%') === 15 && Number.isNaN(E.parseNum('1e3')), 'parseNum');
ok(E.blank(mr, []) && E.blank(ma, [null, null, null]) && !E.blank(ma, [0, null, null]) && E.blank(nu, '  '), 'blank');

// share: largest remainder, adds up
const s = E.share(30, { a: 33, b: 20, c: 40 });
ok(s.a + s.b + s.c === 30, 'share adds up');
ok(Math.abs(s.a - 30 * 33 / 93) < 1 && Math.abs(s.c - 30 * 40 / 93) < 1, 'share in proportion');

// A bank of two areas, mocks from seeds
const q = (area, o, k, marks) => ({ q: { id: `${o}-${k}`, o, type: 'mc', marks, options: ['a', 'b', 'c'], answer: k % 3, rev: ['solve', 'fact'] }, area });
const questions = [];
['a1a', 'a1b', 'a2a'].forEach(o => { for (let k = 0; k < 12; k++) questions.push(q('a', o, k, k % 2 ? 1 : 2)); });
['b1a', 'b1b'].forEach(o => { for (let k = 0; k < 12; k++) questions.push(q('b', o, k, k % 2 ? 1 : 2)); });
const m = (area, i) => ({ m: { id: `mtq-${area}1-0${i}`, o: [area + '1a'], items: [{ type: 'mc', marks: 2, options: ['x', 'y', 'z'], answer: 0 }, { type: 'mc', marks: 2, options: ['x', 'y', 'z'], answer: 1 }] }, area });
const bank = { questions, mtq: [m('a', 1), m('a', 2), m('b', 1)], weight: { a: 3, b: 2 } };
const plan = { otq2: 10, otq1: 6, mtq: 2 };
const p1 = E.buildMock(bank, plan, 7), p2 = E.buildMock(bank, plan, 7), p3 = E.buildMock(bank, plan, 8);
ok(p1 && JSON.stringify(p1) === JSON.stringify(p2), 'same seed, same paper');
ok(p3 && JSON.stringify(p1) !== JSON.stringify(p3), 'another seed, another paper');
const A = p1.items.filter(x => x.section === 'A'), B = p1.items.filter(x => x.section === 'B');
ok(A.filter(x => x.q.marks === 2).length === 10 && A.filter(x => x.q.marks === 1).length === 6 && B.length === 2, 'paper matches the plan');
ok(new Set(A.map(x => x.q.id)).size === A.length, 'no question twice');
ok(A.filter(x => x.area === 'a').length === 6 + 4 && A.filter(x => x.area === 'b').length === 4 + 2, 'areas in proportion');
ok(new Set(B.map(x => x.area)).size === 2, 'one multi-task question per area');
ok(E.buildMock(bank, { otq2: 100, otq1: 6, mtq: 2 }, 1) === null, 'a plan the bank cannot fill gives null');
// MA: every Section A question of 2 marks, multi-task questions only from the areas the exam names
const pMa = E.buildMock(bank, { otq2: 12, otq1: 0, mtq: 1, mtqAreas: ['b'] }, 3);
ok(pMa && pMa.items.filter(x => x.section === 'A').every(x => x.q.marks === 2) && pMa.items.filter(x => x.section === 'B').every(x => x.area === 'b'), 'multi-task questions only from the named areas');
ok(E.buildMock(bank, { otq2: 12, otq1: 0, mtq: 2, mtqAreas: ['b'] }, 3) === null, 'no more multi-task questions than the named areas give');
const pNone = E.buildMock(bank, { otq2: 6, otq1: 0, mtq: 0, mtqAreas: ['c'] }, 4);
ok(pNone && pNone.items.length === 6, 'a mini mock with no multi-task question');

// Marks of a paper
const keys = p1.items.map(it => (it.section === 'A' ? it.q.answer : it.m.items.map(x => x.answer)));
const full = E.scoreMock(p1, keys, 50);
ok(full.got === full.max && full.max === 10 * 2 + 6 + 2 * 4 && full.pct === 100 && full.pass, 'all right gives 100%');
const none = E.scoreMock(p1, p1.items.map(() => null), 50);
ok(none.got === 0 && !none.pass && none.missed.length > 0, 'all blank gives 0');
const half = keys.map((k, i) => (p1.items[i].section === 'B' ? [k[0], 9] : k));
const h = E.scoreMock(p1, half, 50);
ok(h.section.B[0] === 4 && h.section.B[1] === 8 && h.got === full.max - 4, 'multi-task parts marked one by one');
ok(Object.values(h.area).reduce((s, a) => s + a[1], 0) === h.max, 'areas add up to the paper');

// Section B part marks
const grid = { id: 'g', type: 'match', marks: 2, rows: ['a', 'b', 'c', 'd'], cols: ['True', 'False'], answer: [0, 1, 1, 0] };
const two = { id: 't', type: 'mr', marks: 2, options: ['a', 'b', 'c', 'd', 'e', 'f'], answer: [1, 4] };
ok(E.partial(grid, [0, 1, 0, 0]) === 1.5 && E.partial(grid, [0, 1, 1, 0]) === 2, 'grid: half a mark a row');
ok(E.partial(two, [1, 2]) === 1 && E.partial(two, [1, 2, 4]) === 0 && E.partial(two, [1, 4]) === 2, 'pick TWO: a mark each, none if too many');
ok(E.fixedOrder({ options: ['True', 'False'] }) && E.fixedOrder({ options: ['1 only', '2 only', 'Both 1 and 2', 'Neither 1 nor 2'] }) && !E.fixedOrder({ options: ['Tall', 'Flat', 'Matrix'] }), 'answers that need their order keep it');
const pB = { items: [{ section: 'B', area: 'a', m: { o: ['a1a'], items: [grid, two] } }] };
const sB = E.scoreMock(pB, [[[0, 1, 0, 0], [1, 2]]], 50);
ok(sB.got === 2.5 && sB.max === 4 && sB.missed.includes('a1a'), 'a multi-task question with part marks');
// fill: gap by gap; a number gap takes either sign unless signed; brackets read as minus; a choice by index
const fi = { id: 'x-09', type: 'fill', marks: 4, lines: [{ t: 'Revenue', v: 500 }, { t: 'Cost of sales', gap: { value: -300, dp: 0 } }, { t: 'Add or less?', gap: { choose: ['Add', 'Less'], answer: 1 } }, { t: 'Gross profit', gap: { value: 200, dp: 0 }, total: true }, { t: 'Signed', gap: { value: -5, dp: 0, signed: true } }] };
ok(E.right(fi, [null, '(300)', 1, '200', '-5']) && E.right(fi, [null, '300', 1, '200', '(5)']), 'fill right, sign free unless signed');
ok(!E.right(fi, [null, '300', 1, '200', '5']) && E.partial(fi, [null, '300', 1, '200', '5']) === 3, 'fill signed gap; part marks per gap');
ok(E.score(fi, [null, '300', 0, '200', '-5']) === 0 && !E.ready(fi, [null, '300', 1, '', '-5']) && E.ready(fi, [null, '300', 1, '200', '-5']), 'fill all or nothing in Section A; ready needs every gap');
ok(E.parseNum('(1,250)') === -1250 && E.parseNum('( 7 )') === -7, 'brackets are minus');
// Section C at different marks (AA: 30, 20, 20): one of each size, from different areas where it can
const crq = (id, area, marks) => ({ m: { id, items: [{ id: id + '-1', type: 'write', marks, guide: [{ p: 'x', m: marks }], model: 'm' }] }, area });
const crBank = { questions: [], mtq: [], weight: {}, cr: [crq('c30a', 'b', 30), crq('c20a', 'c', 20), crq('c20b', 'd', 20), crq('c20c', 'c', 20)] };
const crP = E.buildMock(crBank, { otq2: 0, otq1: 0, mtq: 0, cr: 3, crMarksList: [30, 20, 20] }, 7);
ok(crP && crP.items.length === 3 && crP.items.map(it => it.m.items[0].marks).sort().join() === '20,20,30' && new Set(crP.items.map(it => it.m.id)).size === 3, 'constructed-response questions of 30, 20 and 20 marks');

// The run that learns an outcome (runLacks, runNeeds, runFits, runPick): three right in a row always finish it
{
  const long = Array(45).fill('word').join(' ');
  const mk = (id, marks, kase) => ({ id, marks, stem: kase ? long : 'A short stem.' });
  const ids = l => l.map(q => q.id).join();
  // (plain 1-mark p1..p3, 2-mark t1 t2, a 1-mark case c1, a 2-mark case b1)
  const P = [mk('p1', 1), mk('p2', 1), mk('p3', 1), mk('t1', 2), mk('t2', 2), mk('c1', 1, true)];
  ok(E.RUN === 3, 'a run is three');
  ok(E.runLacks(P, [], true).length === 2 && E.runLacks(P, ['t1'], true).length === 1 && E.runLacks(P, ['t1', 'c1'], true).length === 0, 'what a run lacks');
  ok(E.runLacks(P, ['p1'], false).length === 1 && E.runLacks(P.slice(0, 3), [], true).length === 0, 'no case without cases in the exam; nothing asked that the outcome does not have');
  ok(E.runNeeds(P, ['p1'], true) === 2 && E.runNeeds(P.concat(mk('b1', 2, true)), ['p1'], true) === 1, 'two more questions, or one that brings both');
  ok(ids(E.runPick(P, [], P, true)) === ids(P), 'the first place: any question');
  ok(ids(E.runPick(P, ['p1'], P, true)) === 't1,t2,c1', 'after a plain 1-mark question: a 2-mark one or a case');
  ok(ids(E.runPick(P, ['p1', 't1'], P, true)) === 'c1' && ids(E.runPick(P, ['t1', 't2'], P, true)) === 'c1', 'the last place: what is still missing');
  ok(ids(E.runPick(P, ['t1', 'c1'], P, true)) === 'p1,p2,p3,t2', 'nothing missing: any question outside the run');
  ok(ids(E.runPick(P, ['p1', 't1'], [P[1], P[2]], true)) === 'c1', 'no candidate fits: the pool is searched');
  ok(!E.runFits(P, ['t1', 't2'], P[0], true) && E.runFits(P, ['t1', 'c1'], P[0], true), 'a second try takes the last place only if the run is whole with it');
  ok(ids(E.runPick(P, [], P, true, ['p1'])) === 't1,t2,c1' && ids(E.runPick(P, ['t1'], P, true, ['p1'])) === 'c1', 'a place kept for a missed question');
  ok(ids(E.runPick(P, ['p2'], P, true, ['p1'])) === 't1,t2,c1', 'no room to keep it: the run comes first');
  ok(E.runPick(P, ['p1', 't1', 'c1'], P, true).length === 0, 'a full run takes nothing more');

  // Every outcome of every paper: a run built place by place is whole at three, whatever was picked, with or without
  // a missed question waiting; and learners answering at random never see a full run that is not finished
  const fs = require('fs'), path = require('path'), vm = require('vm'), ROOT = path.join(__dirname, '..');
  const papers = fs.readdirSync(ROOT).filter(d => fs.existsSync(path.join(ROOT, d, 'data', 'outcomes.js'))).sort();
  let pools = 0, small = 0, plays = 0, held = 0, waited = 0;
  papers.forEach(paper => {
    const ctx = vm.createContext({ window: {} }), dir = path.join(ROOT, paper, 'data'), U = paper.toUpperCase();
    fs.readdirSync(dir).filter(f => f === 'outcomes.js' || /^[a-i]\d+[a-z]?\.js$/.test(f)).forEach(f => vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), ctx));
    const cases = !!ctx.window[`ACCA_${U}`].meta.exam.caseShare, by = {};
    Object.values(ctx.window[`ACCA_${U}_DATA`] || {}).forEach(d => (d.questions || []).forEach(q => { if (!q.off && E.live(q)) (by[q.o] = by[q.o] || []).push(q); }));
    Object.entries(by).forEach(([o, pool]) => {
      if (pool.length < E.RUN) { small++; return; }
      pools++;
      // (the rule sees only a question's kind, so one question of each kind stands for the rest at every place)
      const kind = q => (q.marks === 2 ? 2 : 0) + (E.isCase(q) ? 1 : 0), each = l => [0, 1, 2, 3].map(k => l.find(q => kind(q) === k)).filter(Boolean);
      let whole = true, keeps = true;
      each(pool).forEach(a => each(E.runPick(pool, [a.id], pool, cases)).forEach(b => {
        const last = E.runPick(pool, [a.id, b.id], pool, cases);
        if (!last.length || last.some(c => E.runLacks(pool, [a.id, b.id, c.id], cases).length)) whole = false;
      }));
      each(pool).forEach(w => each(E.runPick(pool, [], pool, cases, [w.id])).forEach(a => each(E.runPick(pool, [a.id], pool, cases, [w.id])).forEach(b => {
        if (a.id === w.id || b.id === w.id || !E.runFits(pool, [a.id, b.id], w, cases) || E.runLacks(pool, [a.id, b.id, w.id], cases).length) keeps = false;
      })));
      ok(whole, `${paper} ${o}: three in a row finish the outcome`);
      ok(keeps, `${paper} ${o}: a missed question finds its place in the next run`);
      // The page's order of questions (study.js, ask and pickFor) with answers at random: right and sure, right and
      // not sure, wrong
      for (let seed = 1; seed <= 3; seed++) {
        const rnd = E.rng(seed * 7919 + pools);
        let run = [], again = [], count = 0, last = null, bad = '', done = false;
        const asked = new Set();
        for (let step = 0; step < 60 && !done && !bad; step++) {
          const due = again.find(x => count >= x.at && !run.includes(x.q.id) && E.runFits(pool, run, x.q, cases));
          let q = due && due.q;
          if (!q) {
            let c = pool.filter(x => !run.includes(x.id) && x.id !== last);
            const fresh = c.filter(x => !asked.has(x.id));
            if (fresh.length) c = fresh;
            const fit = E.runPick(pool, run, c, cases, again.map(x => x.q.id));
            if (fit.length) c = fit;
            q = c[Math.floor(rnd() * c.length)];
          }
          if (again.some(x => x.q.id === q.id)) { if (due) held++; }
          again = again.filter(x => x.q.id !== q.id); asked.add(q.id); count++; last = q.id;
          const r = rnd();
          if (r < 0.25) { run = []; again.push({ q, at: count + 2 }); } else if (r < 0.85) run.push(q.id);
          if (run.length > E.RUN) bad = 'a run longer than three';
          else if (run.length === E.RUN) { if (E.runLacks(pool, run, cases).length) bad = 'a full run that is not whole'; else { done = true; waited += again.length; } }
        }
        plays++;
        ok(!bad, `${paper} ${o} seed ${seed}: ${bad}`);
      }
    });
  });
  console.log(`runs: ${pools} outcomes of ${papers.length} papers (${small} with fewer than three questions left out), ${plays} played at random: ${held} second tries given, ${waited} still waiting when the outcome was learnt`);
}
console.log(`${n - bad}/${n} passed`);
process.exit(bad ? 1 : 0);
