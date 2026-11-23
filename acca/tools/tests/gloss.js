// Tap-to-define on a paper's study page (node acca/tools/tests/gloss.js [paper]; default fa): a part's page lists its
// key terms; a lesson and a question mark terms (never inside a button, so an answer choice stays one target); a tap
// opens the definition card and a tap elsewhere closes it; the mock page marks nothing. Prints ok/FAIL lines.
'use strict';
const path = require('path'), fs = require('fs'), vm = require('vm');
const { open, ORIGIN } = require('./site.js');
const PAPER = process.argv[2] || 'fa', U = PAPER.toUpperCase();
const ctx = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(__dirname, '..', '..', PAPER, 'data', 'outcomes.js'), 'utf8'), ctx);
const PART = process.argv[3] || ctx.window[`ACCA_${U}`].meta.content[0];
let bad = 0;
const ok = (c, m) => { console.log(`${c ? 'ok  ' : 'FAIL'} ${m}`); if (!c) bad++; };
(async () => {
  const { browser, page, errors } = await open({ context: { viewport: { width: 390, height: 844 } } });
  const U0 = ORIGIN + `/toybox/acca/${PAPER}/`;
  await page.goto(U0 + `study/?set=${PART}`); await page.waitForSelector('.po-hero'); await page.waitForSelector('.po-terms', { timeout: 5000 }).catch(() => {});
  ok(await page.locator('.po-terms summary').count() === 1, `part ${PART} lists its key terms`);
  await page.click('#po-next'); await page.waitForTimeout(800);
  const n = await page.locator('.gl').count();
  ok(n > 0, `the lesson marks terms (${n})`);
  ok(await page.locator('button .gl, a .gl').count() === 0, 'no term marked inside a button or a link');
  // a marked step, point or trap stays one piece of text (in a grid or flex parent, loose pieces break the layout)
  await page.evaluate(() => document.querySelectorAll('.lc-steps li[hidden], .lc-answer[hidden]').forEach(e => { e.hidden = false; }));
  await page.waitForTimeout(300);
  const split = await page.evaluate(() => [...document.querySelectorAll('.lc-steps li, .ac-steps li')].filter(li => li.querySelector('.gl') && [...li.childNodes].filter(n => n.nodeType === 1 || n.nodeValue.trim()).length > 1).length);
  ok(split === 0, `marked steps stay one piece of text (${split} split)`);
  // a marked term reads like the text around it: no page rule for a label (capitals, a line of its own) reaches it
  const odd = await page.evaluate(() => [...document.querySelectorAll('.gl')].filter(g => {
    const run = g.closest('acca-run') || g, host = run.parentElement, a = getComputedStyle(g), h = getComputedStyle(host);
    // (the wrapper itself may be blockified as the one item of a grid step; the term inside stays inline)
    return a.textTransform !== h.textTransform || a.display !== 'inline' || a.fontSize !== h.fontSize;
  }).map(g => g.textContent));
  ok(odd.length === 0, `marked terms look like the text around them ${JSON.stringify(odd.slice(0, 5))}`);
  // (the first term on the card in view: the deck's other cards sit beside it, off screen)
  const at = await page.evaluate(() => { const g = [...document.querySelectorAll('.lc .gl')].map(e => e.getBoundingClientRect()).find(r => r.width && r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight); return g ? { x: g.left + g.width / 2, y: g.top + g.height / 2 } : null; });
  // (the first card may name no term: then the first term of the deck, tapped where it is)
  if (at || await page.locator('.lc .gl').count()) {
    if (at) await page.mouse.click(at.x, at.y); else await page.locator('.lc .gl').first().dispatchEvent('click');
    await page.waitForTimeout(150);
    ok(await page.locator('.gl-pop').isVisible(), 'a tap on a term opens its definition');
    await page.mouse.click(195, 140); await page.waitForTimeout(150);
    ok(!(await page.locator('.gl-pop').isVisible()), 'a tap elsewhere closes it');
  } else ok(false, 'a term in the first lesson');
  await page.goto(U0 + `study/?set=${PART}`); await page.waitForSelector('.po-hero');
  await page.click('.po-row .po-head'); await page.click('.po-row [data-act="questions"]'); await page.waitForSelector('.aq'); await page.waitForTimeout(400);
  ok(await page.locator('.ac-opt .gl, .ac-seg .gl').count() === 0, 'answer choices carry no term buttons');
  ok(await page.locator('.aq-stem .gl').count() === 0, 'a question marks no terms before it is answered');
  // nor its answers (a grid's rows), in any question of the part: walk the questions with "I don't know"
  let inAns = 0;
  for (let k = 0; k < 6; k++) {
    await page.waitForSelector('.aq'); await page.waitForTimeout(300);
    inAns += await page.locator('.ac-match .gl, .ac-fill .gl, .ac-opts .gl, .ac-num .gl').count();
    if (k === 5) break;
    await page.click('#idk'); await page.waitForSelector('#sheet.up'); await page.waitForTimeout(200);
    const nx = page.locator('#next'); if (!(await nx.count())) break; await nx.click(); await page.waitForTimeout(300);
  }
  ok(inAns === 0, `no term marked in the answers of a question (${inAns})`);
  await page.goto(U0 + `study/?set=${PART}`); await page.waitForSelector('.po-hero');
  await page.click('.po-row .po-head'); await page.click('.po-row [data-act="questions"]'); await page.waitForSelector('.aq'); await page.waitForTimeout(400);
  // "I don't know": counts as wrong, shows the answer, and then the question's terms are marked
  await page.click('#idk'); await page.waitForSelector('#sheet.up'); await page.waitForTimeout(300);
  ok(/Here is the answer/.test(await page.locator('.aq-verdict').textContent()), '"I don\'t know" shows the answer as not known');
  ok(await page.locator('#idk').isHidden(), 'the button goes once the question is answered');
  const prog = await page.evaluate(k => JSON.parse(localStorage.getItem(k) || '{}'), `acca-${PAPER}-${PART}-v1`);
  ok(Object.values(prog.st || {}).some(v => Array.isArray(v) && v[1] >= 1), 'it counts as a wrong answer');
  // Korean as the app's language: the card and the part's list add the Korean term and explanation; English: none
  ok(!(await page.locator('.po-ko').count()) && !(await page.locator('.gl-ko:visible').count()), 'no Korean when the app is in English');
  await page.evaluate(() => localStorage.setItem('toybox-lang', 'ko'));
  await page.goto(U0 + `study/?set=${PART}`); await page.waitForSelector('.po-hero'); await page.waitForSelector('.po-terms', { timeout: 5000 }).catch(() => {});
  ok(await page.locator('.po-terms .po-ko').count() > 0, `in Korean, the key terms list gives Korean (${await page.locator('.po-terms .po-ko').count()})`);
  await page.click('#po-next'); await page.waitForTimeout(800);
  if (await page.locator('.lc .gl').count()) {
    await page.locator('.lc .gl').first().dispatchEvent('click'); await page.waitForTimeout(150);
    ok(await page.locator('.gl-pop .gl-ko').isVisible() && /\S/.test(await page.locator('.gl-pop .gl-ko b').textContent()), 'in Korean, the card gives the Korean term');
  }
  await page.evaluate(() => localStorage.removeItem('toybox-lang'));
  await page.goto(U0 + 'mock/'); await page.waitForSelector('#go'); await page.click('#go'); await page.waitForSelector('.mock-nav'); await page.waitForTimeout(400);
  ok(await page.locator('.gl').count() === 0, 'the mock marks nothing');
  ok(!errors.length, `no page errors ${JSON.stringify(errors)}`);
  await browser.close();
  console.log(bad ? `${bad} failed` : 'all passed'); process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
