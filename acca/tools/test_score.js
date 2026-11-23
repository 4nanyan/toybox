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
console.log(`${n - bad}/${n} passed`);
process.exit(bad ? 1 : 0);
