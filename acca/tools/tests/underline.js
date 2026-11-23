// Every marked term in every lesson of a paper (node acca/tools/tests/underline.js <paper>): its underline is not the
// colour of the block behind it (a white-on-colour block once hid it). Prints the count and fails on any.

const { open, ORIGIN } = require('./site.js'); const fs = require('fs'), vm = require('vm');
const paper = process.argv[2], U = paper.toUpperCase(); const c = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(require('path').join(__dirname, '..', '..', paper, 'data', 'outcomes.js'), 'utf8'), c); const parts = c.window[`ACCA_${U}`].meta.content;
(async () => { const { browser, page } = await open({ context: { viewport: { width: 390, height: 844 } } }); let bad = [], n = 0;
for (const p of parts) {
  await page.goto(ORIGIN + `/toybox/acca/${paper}/study/?set=${p}`); await page.waitForSelector('.po-hero');
  const os = await page.evaluate(() => [...document.querySelectorAll('.po-row')].length);
  for (let i = 0; i < os; i++) {
    await page.goto(ORIGIN + `/toybox/acca/${paper}/study/?set=${p}`); await page.waitForSelector('.po-hero');
    await page.locator('.po-row .po-head').nth(i).click(); const l = page.locator('.po-row').nth(i).locator('[data-act="lesson"]');
    if (!(await l.count())) continue; await l.click(); await page.waitForTimeout(500);
    const r = await page.evaluate(() => { document.querySelectorAll('[hidden]').forEach(e => { if (e.closest('.lc')) e.hidden = false; }); const out = []; let k = 0;
      const rgb = s => (s.match(/[\d.]+/g) || []).slice(0, 3).join(',');
      document.querySelectorAll('.lc .gl').forEach(g => { k++; let e = g, bg = 'rgba(0, 0, 0, 0)'; while (e && (bg = getComputedStyle(e).backgroundColor) && /rgba\(.*, 0\)$/.test(bg)) e = e.parentElement;
        const al = (bg.match(/[\d.]+/g) || [])[3]; if ((al == null || Number(al) > 0.5) && rgb(getComputedStyle(g).textDecorationColor) === rgb(bg)) out.push(g.textContent); }); return [k, out]; });
    n += r[0]; r[1].forEach(t => bad.push(p + ': ' + t));
  }
}
console.log(paper, 'terms checked', n, 'invisible', bad.length, JSON.stringify(bad.slice(0, 8))); await browser.close(); process.exit(bad.length ? 1 : 0); })();
