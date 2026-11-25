// Smoke test of an ACCA paper (node acca/tools/tests/smoke.js [paper] [part]; paper bt or ma, default bt): the data
// stamped live in copies (so drafts can be tried before review), the level page, learning one outcome, the review
// enrolment, mixed practice, a mock answered with the keys (100%), a mock left to run out of time, a reload that
// resumes. Screenshots go to the system's temp folder. Needs Playwright (require('playwright')).
const fs = require('fs'), os = require('os'), path = require('path');
const { open, ORIGIN } = require('./site.js');
const PAPER = process.argv[2] || 'bt', U = PAPER.toUpperCase();
const REPO = path.join(__dirname, '..', '..', '..'), D = path.join(REPO, 'acca', PAPER, 'data');
const OUT = fs.mkdtempSync(path.join(os.tmpdir(), 'acca-smoke-')), SHOTS = OUT;
const parts = fs.readdirSync(D).filter(f => /^[a-i]\d+[a-z]?\.js$/.test(f)).map(f => f.replace('.js', ''));
const STAMP = `\n;Object.values(window.ACCA_${U}_DATA).forEach(d=>{(d.questions||[]).forEach(q=>q.rev=['solve','fact']);(d.mtq||[]).concat(d.cr||[]).forEach(m=>{m.rev=['solve','fact'];m.items.forEach(q=>q.rev=['solve','fact'])})});\n`;
const overrides = {};
parts.forEach(p => { fs.writeFileSync(`${OUT}/${p}.js`, fs.readFileSync(`${D}/${p}.js`, 'utf8') + STAMP); overrides[`acca/${PAPER}/data/${p}.js`] = `${OUT}/${p}.js`; });
fs.writeFileSync(`${OUT}/outcomes.js`, fs.readFileSync(`${D}/outcomes.js`, 'utf8').replace(/content: \[[^\]]*\]/, `content: ${JSON.stringify(parts)}`));
overrides[`acca/${PAPER}/data/outcomes.js`] = `${OUT}/outcomes.js`;
// (the course list in shared/toybox.js counts the same parts as live)
fs.writeFileSync(`${OUT}/toybox.js`, fs.readFileSync(path.join(REPO, 'shared', 'toybox.js'), 'utf8').replace(new RegExp(`const ACCA_${U}_LIVE = \\[[^\\]]*\\];`), `const ACCA_${U}_LIVE = ${JSON.stringify(parts)};`));
overrides['shared/toybox.js'] = `${OUT}/toybox.js`;
const PART = process.argv[3] || parts[0];
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };

// Answers whatever question is on screen with its key (or wrong if bad=true), as "Sure" (or "Not sure" with
// how='unsure'); returns the question id
async function answer(page, bad, how) {
  return page.evaluate(async ([bad, how]) => {
    const D = window['ACCA_' + document.body.dataset.paper.toUpperCase() + '_DATA'], nz = t => t.replace(/_+/g, '').replace(/\s+/g, ''), stem = nz([...document.querySelectorAll('.aq-stem > p')].map(p => p.textContent).join(''));
    let q = null; Object.values(D).forEach(d => (d.questions || []).forEach(x => { if (nz(x.stem) === stem) q = x; }));
    if (!q) return 'none';
    const click = el => el.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    if (q.type === 'mc') { const want = bad ? (q.answer + 1) % q.options.length : q.answer; click(document.querySelector(`.ac-opt[data-i="${want}"]`)); }
    else if (q.type === 'mr') (bad ? [q.answer[0]] : q.answer).forEach(i => click(document.querySelector(`.ac-opt[data-i="${i}"]`)));
    else if (q.type === 'match') q.rows.forEach((_, r) => click(document.querySelector(`.ac-seg button[data-r="${r}"][data-c="${bad ? (q.answer[r] + 1) % q.cols.length : q.answer[r]}"]`)));
    else if (q.type === 'num') { const i = document.querySelector('.ac-num input'); i.value = String(bad ? q.answer.value + 1 : q.answer.value); i.dispatchEvent(new Event('input', { bubbles: true })); }
    click(document.getElementById(how === 'unsure' ? 'unsure' : 'check'));
    return q.id;
  }, [bad, how]);
}

(async () => {
  const { browser, page, errors, external, context } = await open({ overrides });
  await page.goto(ORIGIN + `/toybox/acca/${PAPER}/`);
  await page.waitForSelector('.ap-areas');
  ok((await page.locator('.ap-part.live, .ap-part.done').count()) === parts.length, `${U} page lists ${parts.length} parts with content`);
  // The paper as a dashboard: three figures, a cell for each part in the strip, the next part named by its code, four
  // ways to practise, the exam date as one closed row, an area that folds for each syllabus area with only the next
  // part's area open
  const glance = await page.evaluate(() => ({ cells: document.querySelectorAll('.ap-map i').length, rows: document.querySelectorAll('ol.ap-parts > li.ap-part').length, areas: document.querySelectorAll('details.ap-area').length,
    open: document.querySelectorAll('details.ap-area[open]').length, nextIn: !!document.querySelector('details.ap-area[open] .ap-part.next'), stats: document.querySelectorAll('.ap-stat').length, quick: document.querySelectorAll('.ap-quick .ap-q').length,
    plan: !!document.querySelector('details.ap-plan-new:not([open])'), next: document.querySelector('.next-part-name').textContent, head: document.querySelector('.ap-head h1').textContent,
    ovf: document.documentElement.scrollWidth - document.documentElement.clientWidth }));
  ok(glance.cells === glance.rows && glance.areas > 1 && glance.open === 1 && glance.nextIn && glance.stats === 3 && glance.quick === 4 && glance.plan && /^[A-Z]\d+ · /.test(glance.next) && glance.head.length > 3 && glance.ovf === 0,
    `the paper's page is a dashboard (${glance.cells} cells for ${glance.rows} parts, ${glance.areas} areas with ${glance.open} open, next "${glance.next}")`);
  await page.locator('details.ap-area:not([open]) > summary').last().click();
  ok(await page.locator('details.ap-area').last().locator('.ap-part').first().isVisible(), 'a closed area opens on a tap');
  await page.click('.ap-stat[data-open]'); await page.waitForTimeout(200);
  ok(await page.locator('#ap-plan-date').isVisible(), 'the exam date figure opens the date row to its form');
  await page.screenshot({ path: SHOTS + '/level.png', fullPage: true });

  await page.goto(ORIGIN + `/toybox/acca/${PAPER}/study/?set=${PART}`);
  await page.waitForSelector('.po-hero');
  // A part's page: each outcome under its lesson's short name, the syllabus' sentence below it
  const rowsOk = await page.evaluate(([p, paper]) => { const L = window[`ACCA_${paper.toUpperCase()}_DATA`][p].lessons; return [...document.querySelectorAll('.po-row')].every(r => { const cap = (L[r.dataset.o] || {}).cap, n = r.querySelector('.po-name'), w = r.querySelector('.po-what'); return cap ? n.textContent === cap && w && w.textContent.length > 10 : !!n; }); }, [PART, PAPER]);
  ok(rowsOk, 'the part\'s page names each outcome by its lesson');
  await page.screenshot({ path: SHOTS + '/overview.png' });
  await page.click('#po-next');
  // A try before the lesson: one question, nothing kept, no explanation; then the lesson
  await page.waitForSelector('.aq-pre');
  ok(await page.locator('#check').isDisabled() && await page.locator('#unsure').isDisabled(), 'Sure and Not sure wait for an answer');
  await page.locator('#ans .ac-opt').first().click();
  ok(!(await page.locator('#sheet.up').count()) && !(await page.locator('#check').isDisabled()), 'a tap on an option only chooses it');
  await page.click('#check'); await page.waitForSelector('#sheet.up');
  const pre = await page.evaluate(([p, paper]) => ({ why: document.querySelectorAll('#sheet .aq-why, #sheet .ac-steps').length, prog: JSON.parse(localStorage.getItem(`acca-${paper}-${p}-v1`)), miss: localStorage.getItem(`acca-${paper}-missed-v1`), conf: localStorage.getItem(`acca-${paper}-conf-v1`) }), [PART, PAPER]);
  ok(pre.why === 0 && pre.prog && Object.keys(pre.prog.pre || {}).length === 1 && !Object.keys(pre.prog.st || {}).length && !pre.miss && !pre.conf, 'the try before the lesson explains nothing and counts for nothing');
  await page.click('#next');
  await page.waitForSelector('.deck');
  await page.screenshot({ path: SHOTS + '/lesson.png' });
  // The lesson: its key points come back from memory near the end, and an unfinished lesson opens where it was left
  const rc = page.locator('.card-recall .lc-rc');
  ok(await rc.count() >= 2 && await page.locator('.card-recall .rc-t:visible').count() === 0, 'the lesson asks for its key points from memory (texts hidden)');
  await page.click('#deck-next'); await page.waitForTimeout(350); await page.click('#deck-next'); await page.waitForTimeout(350);
  await page.goto(ORIGIN + `/toybox/acca/${PAPER}/study/?set=${PART}`); await page.waitForSelector('.po-hero');
  await page.click('#po-next'); await page.waitForSelector('.deck'); await page.waitForTimeout(350);
  ok(await page.evaluate(() => [...document.querySelectorAll('.deck-dots button')].findIndex(d => d.classList.contains('on'))) === 2, 'an unfinished lesson opens at the card it was left on (no second try before it)');
  await page.evaluate(() => { const d = document.querySelectorAll('.deck-dots button'); d[d.length - 2].click(); }); await page.waitForTimeout(400);
  await rc.first().click();
  ok(await page.locator('.card-recall .rc-t:visible').count() === 1, 'a tap on a key point shows its text');
  await page.evaluate(() => { const d = document.querySelectorAll('.deck-dots button'); d[d.length - 1].click(); });
  await page.waitForTimeout(400);
  await page.click('#lc-action');
  // One wrong answer, then right ones until the outcome is learnt
  await page.waitForSelector('.aq-ask');
  await answer(page, true);
  await page.waitForSelector('#sheet.up');
  ok((await page.textContent('.aq-verdict')).includes('Not quite'), 'a wrong answer says so');
  await page.screenshot({ path: SHOTS + '/wrong.png' });
  const noScroll = await page.evaluate(() => document.documentElement.scrollHeight <= innerHeight + 1);
  ok(noScroll, 'the practice screen does not scroll');
  await page.click('#next');
  const missed1 = await page.evaluate(paper => JSON.parse(localStorage.getItem(`acca-${paper}-missed-v1`) || '{}'), PAPER);
  ok(Object.values(missed1).length === 1 && Object.values(missed1)[0][1] === 2, 'a miss made as "Sure" is kept to come back first');
  let learnt = false, again = false;
  for (let k = 0; k < 8 && !learnt; k++) {
    await page.waitForSelector('.aq-ask');
    again = again || (await page.locator('.chip.again').count()) > 0;
    const id = await answer(page, false);
    await page.waitForSelector('#sheet.up');
    const t = await page.textContent('#next');
    if (k === 0) await page.screenshot({ path: SHOTS + '/right.png' });
    learnt = /Back to the part/.test(t);
    await page.click('#next');
  }
  ok(learnt, 'the outcome is learnt after a run of right answers');
  ok(again, 'the missed question came back for a second try');
  const st = await page.evaluate(([p, paper]) => ({ prog: JSON.parse(localStorage.getItem(`acca-${paper}-${p}-v1`)), rev: JSON.parse(localStorage.getItem('toybox-review-v1')) }), [PART, PAPER]);
  ok(st.prog && st.prog.mastered.length === 1, 'progress saved: 1 outcome mastered');
  ok(st.rev && Object.keys(st.rev.items).some(id => id.startsWith(`acca-${PAPER}-${PART}-v1|`)), 'the outcome is in the spaced review');

  // Mixed practice
  await page.goto(ORIGIN + `/toybox/acca/${PAPER}/study/?mode=mixed`);
  await page.waitForSelector('.aq-ask');
  const unsureId = await answer(page, false, 'unsure'); await page.waitForSelector('#sheet.up');
  ok((await page.textContent('.aq-verdict')).includes('Right'), 'mixed practice asks and marks');
  const m2 = await page.evaluate(paper => ({ m: JSON.parse(localStorage.getItem(`acca-${paper}-missed-v1`) || '{}'), c: JSON.parse(localStorage.getItem(`acca-${paper}-conf-v1`) || '[]') }), PAPER);
  ok(m2.m[unsureId] && m2.c[2] === 1 && m2.c[1] === 1, 'right but not sure: kept to come back, and counted in how sure, how right');
  // Mistakes: nothing is due on the day of the miss; from the next day the questions come back, the sure-and-wrong
  // one first, and one answered right and sure leaves the list
  await page.goto(ORIGIN + `/toybox/acca/${PAPER}/study/?mode=missed`);
  await page.waitForSelector('.empty');
  ok(/wait/.test(await page.textContent('.empty h2')), 'mistakes wait for the next day');
  const firstId = await page.evaluate(paper => { const k = `acca-${paper}-missed-v1`, m = JSON.parse(localStorage.getItem(k)); Object.keys(m).forEach(id => { m[id][0] = '2000-01-01'; }); localStorage.setItem(k, JSON.stringify(m)); return Object.keys(m).find(id => m[id][1] === 2); }, PAPER);
  await page.goto(ORIGIN + `/toybox/acca/${PAPER}/`); await page.waitForSelector('.ap-quick');
  ok(/due today/.test(await page.textContent('.ap-quick .ap-q[href*="missed"]')), 'the paper\'s page shows the mistakes to fix');
  await page.goto(ORIGIN + `/toybox/acca/${PAPER}/study/?mode=missed`);
  await page.waitForSelector('.aq-ask');
  const got = await answer(page, false); await page.waitForSelector('#sheet.up');
  const m3 = await page.evaluate(paper => JSON.parse(localStorage.getItem(`acca-${paper}-missed-v1`) || '{}'), PAPER);
  ok(got === firstId && !m3[firstId], 'the sure-and-wrong question comes first and leaves the list once right and sure');

  // Mock with the keys
  await page.goto(ORIGIN + `/toybox/acca/${PAPER}/mock/`);
  await page.waitForSelector('#go'); await page.click('#go');
  await page.waitForSelector('.mock-nav');
  const n = await page.locator('.mock-nav button').count();
  await page.screenshot({ path: SHOTS + '/mock.png', fullPage: true });
  await page.evaluate(() => {
    const run = JSON.parse(localStorage.getItem('acca-' + document.body.dataset.paper + '-mock-v1')), D = window['ACCA_' + document.body.dataset.paper.toUpperCase() + '_DATA'], find = {};
    Object.values(D).forEach(d => { (d.questions || []).forEach(q => { find[q.id] = q; }); (d.mtq || []).concat(d.cr || []).forEach(m => { find[m.id] = m; }); });
    const key = q => (q.type === 'num' ? String(q.answer.value) : q.type === 'write' ? { text: 'answer', ticks: q.guide.map((_, i) => i) } : q.type === 'fill' ? q.lines.map(l => (!l.gap ? null : l.gap.choose ? l.gap.answer : String(l.gap.value))) : q.answer);
    run.resps = run.items.map(it => (it.s === 'A' ? key(find[it.id]) : find[it.id].items.map(key)));
    localStorage.setItem('acca-' + document.body.dataset.paper + '-mock-v1', JSON.stringify(run));
  });
  await page.reload(); await page.waitForSelector('.mock-nav');
  ok((await page.locator('.mock-nav button.done').count()) === n, 'a reload resumes the paper with its answers');
  page.on('dialog', d => d.accept());
  // Before the paper goes in: the page's own dialog with every question as a square; Keep working goes back, Submit sends
  await page.click('#end'); await page.waitForSelector('#mk-dialog[open]');
  ok((await page.locator('#mk-dialog .mk-d-grid button.done').count()) === n && !(await page.locator('#mk-dialog .mk-d-warn').count()), 'the submit dialog shows every question answered');
  await page.click('#end-no'); ok(!(await page.locator('#mk-dialog').count()) && await page.locator('.mock-nav').count() === 1, 'Keep working closes the dialog');
  await page.click('#end'); await page.click('#end-yes');
  await page.waitForSelector('.res-num');
  const sc = (await page.textContent('.res-num')).trim(); ok(sc === '100%', 'the keys score 100% (' + sc + ') ' + (await page.textContent('.res-bars')).replace(/\s+/g,' '));
  await page.screenshot({ path: SHOTS + '/result.png', fullPage: true });
  await page.click('#answers');
  ok((await page.locator('#review .mock-q').count()) === n, 'the answers can be seen after the paper');

  // A mock left to run out: the clock jumps past its time
  await page.clock.install();
  await page.goto(ORIGIN + `/toybox/acca/${PAPER}/mock/`);
  await page.waitForSelector('#go'); await page.click('#go'); await page.waitForSelector('.mock-nav');
  await page.clock.runFor(3 * 3600 * 1000);
  await page.waitForSelector('.res-num', { timeout: 5000 });
  ok((await page.textContent('.page')).includes('Time is up'), 'the paper is submitted when time is up');
  const mocks = await page.evaluate(() => JSON.parse(localStorage.getItem('acca-' + document.body.dataset.paper + '-mocks-v1')));
  ok(mocks.length === 2 && mocks[0].pct === 100, 'mock history kept');

  // The language pages see nothing of it
  await page.goto(ORIGIN + '/toybox/');
  await page.waitForTimeout(800);
  ok(errors.length === 0, 'no page errors ' + JSON.stringify(errors.slice(0, 3)));
  ok(external.length === 0, 'no request outside the site');
  await browser.close();
  console.log(fails ? `${fails} FAILED` : 'all passed');
  process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
