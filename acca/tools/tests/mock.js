// The mock of an ACCA paper answered with its keys (node acca/tools/tests/mock.js [paper]; default bt): the paper has
// the size the plan says (the real exam once every area is live, else a mini mock), scores 100%, and draws a bar per
// section and per area. Uses the live data.
const { open, ORIGIN } = require('./site.js');
const PAPER = process.argv[2] || 'bt';
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
(async () => {
  const { browser, page, errors } = await open({});
  await page.goto(ORIGIN + `/toybox/acca/${PAPER}/mock/`); await page.waitForSelector('#go');
  const plan = await page.evaluate(async () => { const b = await Acca.bank('../data/'); const p = Acca.mockPlan(b), X = b.P.meta.exam; return { n: p.otq2 + p.otq1 + p.mtq + (p.cr || 0), marks: p.otq2 * 2 + p.otq1 + p.mtq * X.mtqMarks + (p.crMarksList || []).reduce((s, m) => s + m, 0), otq: p.otq2 + p.otq1, full: p.full, mtq: p.mtq, cr: p.cr || 0, areas: Object.keys(p.weight).length }; });
  ok(new RegExp(`${plan.n}\\s*questions`).test((await page.textContent('.mk-stats')).replace(/\s+/g, ' ')), `${plan.full ? 'the full exam' : 'a mini mock'}: ${plan.n} questions, ${plan.marks} marks`);
  await page.click('#go'); await page.waitForSelector('.mock-nav');
  ok((await page.locator('.mock-nav button').count()) === plan.n, 'every question in the strip');
  await page.evaluate(() => { const key = 'acca-' + document.body.dataset.paper + '-mock-v1', r = JSON.parse(localStorage.getItem(key)), D = window['ACCA_' + document.body.dataset.paper.toUpperCase() + '_DATA'], by = {};
    Object.values(D).forEach(d => { (d.questions || []).forEach(q => { by[q.id] = q; }); (d.mtq || []).concat(d.cr || []).forEach(m => { by[m.id] = m; }); });
    const k = q => (q.type === 'num' ? String(q.answer.value) : q.type === 'write' ? { text: 'answer', ticks: q.guide.map((_, i) => i) } : q.type === 'fill' ? q.lines.map(l => (!l.gap ? null : l.gap.choose ? l.gap.answer : String(l.gap.value))) : q.answer);
    r.resps = r.items.map(it => (it.s === 'A' ? k(by[it.id]) : by[it.id].items.map(k))); localStorage.setItem(key, JSON.stringify(r)); });
  await page.reload(); await page.waitForSelector('.mock-nav');
  await page.locator('.mock-nav button').last().click(); page.once('dialog', d => d.accept()); await page.click('#end'); await page.waitForSelector('.res-card');
  const num = (await page.textContent('.res-num')).trim(), line = await page.textContent('.res-line');
  ok(num === '100%' && new RegExp(`${plan.marks} of ${plan.marks}`).test(line), `the keys score ${num} (${line.trim()})`);
  const bars = await page.locator('.res-bar').count(); ok(bars === (plan.otq ? 1 : 0) + (plan.mtq ? 1 : 0) + (plan.cr ? 1 : 0) + plan.areas, `bars: sections and areas (${bars}, want ${(plan.otq ? 1 : 0) + (plan.mtq ? 1 : 0) + (plan.cr ? 1 : 0) + plan.areas})`);
  ok(errors.length === 0, 'no page errors ' + JSON.stringify(errors.slice(0, 2)));
  console.log(fails ? fails + ' FAILED' : 'all passed'); await browser.close(); process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
