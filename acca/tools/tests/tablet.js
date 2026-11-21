// Every lesson of a paper at a tablet size (node acca/tools/tests/tablet.js [paper] [width] [height]; default bt 820
// 1180, an iPad upright; try 1180 820 lying down): the key-point cards hold more points than on a phone and none runs
// over its card. Prints the counts; exits 1 when a card runs over.
'use strict';
const { open, ORIGIN } = require('./site.js');
const P = process.argv[2] || 'bt';
(async () => {
  const { browser, page, errors } = await open({ context: { viewport: { width: Number(process.argv[3] || 820), height: Number(process.argv[4] || 1180) } } });
  await page.goto(ORIGIN + `/toybox/acca/${P}/study/?set=a1`); await page.waitForSelector('.po-hero');
  const ids = await page.evaluate(() => Object.keys(window['ACCA_' + document.body.dataset.paper.toUpperCase() + '_DATA']));
  let cards = 0, over = [], lessons = 0;
  for (const pid of ids) {
    await page.goto(ORIGIN + `/toybox/acca/${P}/study/?set=${pid}`); await page.waitForSelector('.po-hero');
    const os = await page.$$eval('.po-row', r => r.map(x => x.dataset.o));
    for (const o of os) {
      await page.goto(ORIGIN + `/toybox/acca/${P}/study/?set=${pid}`); await page.waitForSelector('.po-hero');
      await page.click(`.po-row[data-o="${o}"] .po-head`); await page.click(`.po-row[data-o="${o}"] [data-act="lesson"]`); await page.waitForSelector('.lc'); await page.waitForTimeout(150);
      const r = await page.evaluate(() => [...document.querySelectorAll('.card-points .lc-body')].map(b => b.scrollHeight - b.clientHeight));
      lessons++; cards += r.length; r.forEach((d, i) => { if (d > 4) over.push(`${o}#${i}:${d}`); });
    }
  }
  console.log(P, 'lessons', lessons, 'points cards', cards, 'overflowing', over.length, over.slice(0, 8).join(' '), errors.length ? errors : '');
  await browser.close(); process.exit(over.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
