// The run that learns an outcome, played on the real study page: node acca/tools/tests/run.js [paper] [part]
// (default bt and its first live part with a case question). For up to three outcomes whose questions include a case
// (the ones the rule asks most of) it answers by a plan (r right and sure, u right and not sure, w wrong) and checks
// what the learner sees: the dots show the run, three right in a row always finish the outcome (never "3 of 3" and
// one more question), a miss empties the run and comes back as a second try after two other questions and before
// the outcome is learnt, and the outcome is saved as learnt exactly when the page says so.
// The rule itself is tested over every outcome of every paper in acca/tools/test_score.js. Needs Playwright.
'use strict';
const { open, ORIGIN } = require('./site.js');
const PAPER = process.argv[2] || 'bt', U = PAPER.toUpperCase();
const PLANS = ['rrr', 'wrrr', 'rrwrrr', 'rurwurrr', 'wwrrr', 'rwrwrrr'], RUN = 3;
let fails = 0;
const ok = (c, m) => { if (!c) { fails++; console.log('FAIL ' + m); } };

// Answers the question on screen with its key (wrong if bad), as Sure or Not sure; returns its id, marks and words
async function answer(page, bad, how) {
  return page.evaluate(([bad, how]) => {
    const D = window['ACCA_' + document.body.dataset.paper.toUpperCase() + '_DATA'], nz = t => t.replace(/_+/g, '').replace(/\s+/g, ''), stem = nz([...document.querySelectorAll('.aq-stem > p')].map(p => p.textContent).join(''));
    let q = null; Object.values(D).forEach(d => (d.questions || []).forEach(x => { if (nz(x.stem) === stem) q = x; }));
    if (!q) return null;
    const click = el => el.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    if (q.type === 'mc') click(document.querySelector(`.ac-opt[data-i="${bad ? (q.answer + 1) % q.options.length : q.answer}"]`));
    else if (q.type === 'mr') (bad ? [q.answer[0]] : q.answer).forEach(i => click(document.querySelector(`.ac-opt[data-i="${i}"]`)));
    else if (q.type === 'match') q.rows.forEach((_, r) => click(document.querySelector(`.ac-seg button[data-r="${r}"][data-c="${bad ? (q.answer[r] + 1) % q.cols.length : q.answer[r]}"]`)));
    else if (q.type === 'num') { const el = document.querySelector('.ac-num input'); el.value = String(bad ? q.answer.value + 1 : q.answer.value); el.dispatchEvent(new Event('input', { bubbles: true })); }
    click(document.getElementById(how === 'unsure' ? 'unsure' : 'check'));
    return { id: q.id, marks: q.marks, kase: window.AccaEngine.isCase(q) };
  }, [bad, how]);
}

(async () => {
  // The part and its outcomes: read from the page's own data
  const first = await open({ storage: { 'toybox-lang': 'en' } });
  await first.page.goto(ORIGIN + `/toybox/acca/${PAPER}/study/?mode=mixed`);
  await first.page.waitForFunction(u => window[`ACCA_${u}_DATA`] && Object.keys(window[`ACCA_${u}_DATA`]).length, U, { timeout: 60000 });
  const found = await first.page.evaluate(([u, want, run]) => {
    const E = window.AccaEngine, D = window[`ACCA_${u}_DATA`], out = [];
    Object.keys(D).sort().forEach(part => {
      const by = {};
      (D[part].questions || []).forEach(q => { if (!q.off && E.live(q)) (by[q.o] = by[q.o] || []).push(q); });
      const os = Object.keys(by).filter(o => by[o].length >= run && by[o].some(E.isCase) && by[o].some(q => !E.isCase(q)));
      if (os.length && (!want || part === want)) out.push({ part, os });
    });
    return out[0] || null;
  }, [U, process.argv[3] || '', RUN]);
  await first.browser.close();
  if (!found) { console.log(`${U}: no part with a case question to play`); process.exit(1); }
  const { part } = found, os = found.os.slice(0, 3);
  console.log(`== ${U} ${part}: ${os.join(', ')} · plans ${PLANS.join(' ')}`);

  let plays = 0, seconds = 0;
  for (const o of os) {
    for (const [pi, plan] of PLANS.entries()) {
      const key = `acca-${PAPER}-${part}-v1`, where = `${o} ${plan}`;
      const s = await open({ storage: { 'toybox-lang': 'en', [key]: { mastered: [], st: { [o]: [1, 0] }, last: {}, pre: { [o]: 1 } } } });
      await s.context.addInitScript(seed => { let x = seed; Math.random = () => (x = (x * 1664525 + 1013904223) % 4294967296) / 4294967296; }, pi * 31 + 3);
      await s.page.goto(ORIGIN + `/toybox/acca/${PAPER}/study/?set=${part}`); await s.page.waitForSelector('.po-hero');
      await s.page.click(`.po-row[data-o="${o}"] .po-head`); await s.page.click(`.po-row[data-o="${o}"] [data-act="questions"]`);
      let run = [], n = 0, learnt = false;
      const missed = [];   // { id, at: the number of the question missed }
      for (const step of plan) {
        await s.page.waitForSelector('.aq-stem'); n++;
        const before = await s.page.evaluate(() => ({ dots: document.querySelectorAll('.aq-run i.on').length, all: document.querySelectorAll('.aq-run i').length, second: [...document.querySelectorAll('.aq-top .chip')].some(c => /Second try/.test(c.textContent)) }));
        ok(before.all === RUN && before.dots === run.length, `${where} q${n}: the dots show the run (${before.dots} of ${before.all}, run ${run.length})`);
        const q = await answer(s.page, step === 'w', step === 'u' ? 'unsure' : 'sure');
        if (!q) { ok(false, `${where} q${n}: the question on screen is not in the data`); break; }
        ok(!run.includes(q.id), `${where} q${n}: ${q.id} is not already in the run`);
        const m = missed.find(x => x.id === q.id);
        ok(!!m === before.second, `${where} q${n}: "Second try" is shown for a question missed before, and only then`);
        if (m) { seconds++; ok(n - m.at > 2, `${where} q${n}: the second try of ${q.id} comes after two other questions`); missed.splice(missed.indexOf(m), 1); }
        await s.page.waitForSelector('#sheet.up');
        const after = await s.page.evaluate(k => ({ note: (document.querySelector('.aq-verdict em') || {}).textContent || '', card: !!document.querySelector('.aq-learnt'), next: document.getElementById('next').textContent.trim(),
          dots: document.querySelectorAll('.aq-run i.on').length, saved: JSON.parse(localStorage.getItem(k)).mastered }), key);
        if (step === 'w') { run = []; missed.push({ id: q.id, at: n }); } else if (step === 'r') run.push(q.id);
        const full = run.length === RUN;
        ok(after.card === full && after.saved.includes(o) === full && /Back to the part/.test(after.next) === full, `${where} q${n}: learnt exactly when the run is three (run ${run.length}, card ${after.card}, saved ${after.saved.includes(o)}, button "${after.next}")`);
        ok(after.dots === run.length, `${where} q${n}: the dots after the answer (${after.dots}, run ${run.length})`);
        if (!full) ok(after.note === (step === 'w' ? 'The run starts again' : step === 'u' ? 'Not sure: the run stays' : `${run.length} of ${RUN} in a row`), `${where} q${n}: the note "${after.note}"`);
        if (full) { learnt = true; break; }
        await s.page.click('#next');
      }
      ok(learnt, `${where}: the outcome is learnt at the end of the plan`);
      ok(!missed.length, `${where}: every missed question had its second try before the outcome was learnt (${missed.map(x => x.id).join(', ')})`);
      ok(!s.errors.length, `${where}: no errors ${s.errors.slice(0, 2).join(' | ')}`);
      plays++;
      await s.browser.close();
    }
  }
  console.log(`${plays} plays, ${seconds} second tries; ${fails ? fails + ' FAILED' : 'all passed'}`);
  process.exit(fails ? 1 : 0);
})();
