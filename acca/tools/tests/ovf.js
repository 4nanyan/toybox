// Sideways overflow on every screen of an ACCA paper at a narrow width (node acca/tools/tests/ovf.js [paper] [width]
// [height]; default bt 320 568): the level page, a part's outcomes, answered questions of five outcomes of different
// parts, the mock (every question), its result and answers. A wide table may scroll inside its own box (.aq-table),
// nothing else may stick out. Uses the live data (items stamped and listed in meta.content).
const { open, ORIGIN } = require('./site.js');
const PAPER = process.argv[2] || 'bt', W = Number(process.argv[3] || 320), H = Number(process.argv[4] || 568);
(async () => {
  const { browser, page, errors } = await open({ context: { viewport: { width: W, height: H } } });
  const U = ORIGIN + `/toybox/acca/${PAPER}/`, bad = [], notes = [];
  const check = async name => { const r = await page.evaluate(() => { const w = innerWidth, out = [];
    if (document.documentElement.scrollWidth > w + 1) out.push('page ' + document.documentElement.scrollWidth);
    document.querySelectorAll('#page *, #app main.ap *, #mk-dialog *').forEach(e => { const b = e.getBoundingClientRect();
      if (b.width && (b.right > w + 1 || b.left < -1) && !e.closest('.mock-nav, .deck-rail, .aq-table, .fx-scroll')) out.push((e.className || e.tagName) + ' ' + Math.round(b.left) + '-' + Math.round(b.right)); });
    const wide = [...document.querySelectorAll('.aq-table')].filter(t => t.scrollWidth > t.clientWidth + 1).map(t => 'table scrolls ' + t.scrollWidth + '/' + t.clientWidth);
    return { out: out.slice(0, 4), wide }; }); if (r.out.length) bad.push(name + ': ' + r.out.join(' | ')); if (r.wide.length) notes.push(name + ': ' + r.wide.join(' | ')); };
  await page.goto(U); await page.waitForSelector('.ap-areas'); await page.evaluate(() => document.querySelectorAll('details.ap-area, details.ap-plan').forEach(d => { d.open = true; })); await page.waitForTimeout(300); await check('level');
  const picks = await page.evaluate(() => { const P = window.Acca && document.body.dataset.paper; return P; });
  await page.goto(U + 'study/?mode=mixed&areas=a'); await page.waitForTimeout(300);
  const outs = await page.evaluate(() => { const D = window['ACCA_' + document.body.dataset.paper.toUpperCase() + '_DATA'] || {}; const out = [];
    Object.keys(D).forEach(p => { const os = Object.keys(D[p].lessons || {}); if (os.length) out.push([p, os[os.length - 1]]); }); return out; });
  for (const [p, last] of outs) {
    await page.goto(U + `study/?set=${p}`); await page.waitForSelector('.po-hero'); await check('overview ' + p);
    // (the try before the lesson, when PRETEST is on in study.js; then back to the part's page)
    if (await page.locator('#po-next').count()) { await page.click('#po-next'); if (await page.locator('.aq-pre').count()) { await check('before the lesson ' + p); await page.click('#idk'); await page.waitForSelector('#sheet.up'); await page.waitForTimeout(300); await check('before the lesson, answered ' + p); }
      await page.goto(U + `study/?set=${p}`); await page.waitForSelector('.po-hero'); }
    // an outcome outside the syllabus (off) keeps its lesson but has no row: take the part's last shown outcome
    const o = await page.evaluate(x => document.querySelector(`.po-row[data-o="${x}"]`) ? x : [...document.querySelectorAll('.po-row')].pop().dataset.o, last);
    await page.click(`.po-row[data-o="${o}"] .po-head`); await page.click(`.po-row[data-o="${o}"] [data-act="questions"]`);
    for (let k = 0; k < 4; k++) { await page.waitForSelector('.aq'); await check('q ' + o + ' ' + k);
      const type = await page.evaluate(() => document.querySelector('.ac-num') ? 'num' : document.querySelector('.ac-seg') ? 'match' : document.querySelector('.ac-opts.multi') ? 'mr' : 'mc');
      if (type === 'mc') { await page.locator('#ans .ac-opt').first().click(); await check('chosen ' + o + ' ' + k); await page.click('#check'); }
      else if (type === 'mr') { const need = Number((await page.textContent('#aq-count')).match(/of (\d+)/)[1]); for (let j = 0; j < need; j++) await page.locator('#ans .ac-opt').nth(j).click(); await page.click('#check'); }
      else if (type === 'match') { const rows = await page.locator('.ac-mrow').count(); for (let j = 0; j < rows; j++) await page.locator('.ac-mrow').nth(j).locator('.ac-seg button').first().click(); await page.click('#check'); }
      else { await page.fill('.ac-num input', '12'); await page.click('#check'); }
      await page.waitForSelector('#sheet.up'); await page.waitForTimeout(300); await check('answered ' + o + ' ' + type);
      if (/Back to the part/.test(await page.textContent('#next'))) break; await page.click('#next'); }
  }
  await page.goto(U + 'mock/'); await page.waitForSelector('#go'); await check('mock intro');
  await page.click('#go'); await page.waitForSelector('.mock-nav'); const n = await page.locator('.mock-nav button').count();
  for (let i = 0; i < n; i++) { await check('mock q' + i); if (i < n - 1) await page.click('#nextq'); }
  await page.click('#end'); await page.waitForSelector('#mk-dialog[open]'); await check('submit dialog'); await page.click('#end-yes'); await page.waitForSelector('.res-card'); await check('result');
  await page.click('#answers'); await page.waitForTimeout(200); await check('answers');
  if (notes.length) console.log('wide tables (scroll inside their box, allowed):\n' + notes.join('\n'));
  console.log(bad.length ? bad.join('\n') : `no overflow at ${W} (${PAPER})`, errors);
  await browser.close(); process.exit(bad.length || errors.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
