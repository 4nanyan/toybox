// Every live lesson of an ACCA paper as a deck at 390 and 320 px: no card wider than the screen
// (node acca/tools/tests/deck.js [paper]; default bt)
const { open, ORIGIN } = require('./site.js');
const PAPER = process.argv[2] || 'bt';
(async () => { let fail = 0; for (const W of [390, 320]) {
  const { browser, page, errors } = await open({ context: { viewport: { width: W, height: 740 } } });
  await page.goto(ORIGIN + `/toybox/acca/${PAPER}/study/?mode=mixed`); await page.waitForSelector('.empty, .aq');
  const ids = await page.evaluate(() => { const U = document.body.dataset.paper.toUpperCase(), B = window['ACCA_' + U], D = window['ACCA_' + U + '_DATA'], out = [];
    B.areas.forEach(a => a.parts.forEach(p => p.outcomes.forEach(o => { if (D[p.id] && D[p.id].lessons[o.id]) out.push([p.id, o.id, o.ref, o.text]); }))); return out; });
  const bad = [];
  for (const [p, id, ref, text] of ids) {
    const r = await page.evaluate(([p, id, ref, text]) => { const U = document.body.dataset.paper.toUpperCase();
      document.querySelectorAll('#vt').forEach(x => x.remove()); const box = document.createElement('div'); box.id = 'vt';
      box.style.cssText = 'position:fixed;inset:0;z-index:99;background:var(--bg);padding:16px;display:flex;flex-direction:column'; document.body.appendChild(box);
      AccaLesson.render(box, { o: { ref, text }, L: window['ACCA_' + U + '_DATA'][p].lessons[id], action: { label: 'Start the questions', go() {} } });
      return [...box.querySelectorAll('.lc .lc-body')].map((c, i) => (c.scrollWidth > c.clientWidth + 1 ? 'card ' + i : '')).filter(Boolean); }, [p, id, ref, text]);
    if (r.length) bad.push(id + ' ' + r.join(','));
  }
  console.log(W, 'lessons', ids.length, 'overflow', bad.length ? bad.join(' ') : 'none', errors.slice(0, 2));
  if (bad.length || errors.length) fail = 1; await browser.close(); } process.exit(fail); })().catch(e => { console.error(e); process.exit(1); });
