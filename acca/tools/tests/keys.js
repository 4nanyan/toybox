// The keys of the ACCA pages (acca.js keys; owner, 2026-12-04), pressed on the real study and mock pages with a
// laptop's screen: node acca/tools/tests/keys.js [paper] [part] (default bt a1). Checks that Enter starts a part,
// a letter chooses an answer, Enter and Shift+Enter give it, ? gives up, Enter and → go on, the lesson's cards turn
// with → and ←, Enter walks through a lesson to its questions, L opens the lesson and Esc goes back; in the mock,
// → and ← move between questions, F flags and a letter answers; a letter typed with another input source (the key's
// place, not its character) still answers; the keys' signs show with a trackpad and not on a phone. Needs Playwright.
const { open, ORIGIN } = require('./site.js');
const paper = process.argv[2] || 'bt', part = process.argv[3] || 'a1';
let fails = 0;
const ok = (c, what, got) => { console.log(`${c ? 'ok  ' : 'FAIL'} ${what}${got !== undefined ? ` (${JSON.stringify(got)})` : ''}`); if (!c) fails++; };

(async () => {
  const { browser, page, errors } = await open({ context: { viewport: { width: 1280, height: 800 }, hasTouch: false } });
  const study = `${ORIGIN}/toybox/acca/${paper}/study/`;
  await page.goto(`${study}?set=${part}`);
  await page.waitForSelector('#po-next');
  const sub = () => page.textContent('#subtitle');
  const sheetUp = () => page.$eval('#sheet', s => s.classList.contains('up')).catch(() => false);
  const onScreen = () => page.evaluate(() => document.querySelector('.aq') ? 'question' : document.querySelector('.deck') ? 'lesson' : document.querySelector('.po-list') ? 'part' : 'other');

  ok(await page.$eval('.kh', k => getComputedStyle(k).display !== 'none').catch(() => true), 'no key sign on the part page needs showing');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(300);
  let where = await onScreen();
  ok(where === 'question' || where === 'lesson', 'Enter on the part page starts its first outcome', where);

  if (where === 'question') {
    // the try before the lesson
    const signs = await page.$$eval('#acts .kh', k => k.map(x => getComputedStyle(x).display));
    ok(signs.length === 3 && signs.every(d => d !== 'none'), 'the answer buttons show their keys with a trackpad', signs);
    const typ = await page.$$eval('.ac-opt', x => x.length);
    if (typ) {
      await page.keyboard.press('b');
      ok(await page.$eval('.ac-opt:nth-child(2)', b => b.classList.contains('on')), 'B chooses the second answer');
      await page.keyboard.press('Enter');
      await page.waitForTimeout(200);
      ok(await sheetUp(), 'Enter gives the answer');
    } else { await page.keyboard.press('Shift+Slash'); await page.waitForTimeout(200); ok(await sheetUp(), '? gives up'); }
    await page.keyboard.press('Enter');
    await page.waitForTimeout(400);
    where = await onScreen();
    ok(where === 'lesson', 'Enter on the answer goes on to the lesson', where);
  }

  // the lesson's cards
  const card = () => page.$$eval('.deck-dots button', d => d.findIndex(x => x.classList.contains('on')));
  const c0 = await card();
  await page.keyboard.press('ArrowRight'); await page.waitForTimeout(150);
  ok(await card() === c0 + 1, '→ turns to the next card', await card());
  await page.keyboard.press('ArrowLeft'); await page.waitForTimeout(150);
  ok(await card() === c0, '← turns back', await card());
  ok(await page.$eval('#deck-next .kh', k => getComputedStyle(k).display !== 'none'), 'the deck\'s Next shows its key');
  let n = 0;
  while ((await onScreen()) === 'lesson' && n < 60) { await page.keyboard.press('Enter'); await page.waitForTimeout(120); n++; }
  ok((await onScreen()) === 'question', `Enter walks through the lesson to its questions (${n} presses)`);

  // three questions by keys
  for (let k = 0; k < 3 && (await onScreen()) === 'question'; k++) {
    const info = await page.evaluate(() => ({ opts: document.querySelectorAll('.ac-opt').length, multi: !!document.querySelector('.ac-opts.multi'), need: (document.getElementById('aq-count') || {}).textContent || '' }));
    if (info.opts) {
      const want = info.multi ? Number((/of (\d+)/.exec(info.need) || [])[1] || 1) : 1;
      for (let j = 1; j <= want; j++) await page.keyboard.press(String(j));
      const on = await page.$$eval('.ac-opt.on', x => x.length);
      ok(on === want, `digits choose ${want} answer${want > 1 ? 's' : ''}`, on);
      await page.keyboard.press(k === 0 ? 'Shift+Enter' : 'Enter');
      await page.waitForTimeout(200);
      ok(await sheetUp(), `${k === 0 ? 'Shift+Enter' : 'Enter'} gives the answer`);
    } else {
      await page.keyboard.press('Shift+Slash'); await page.waitForTimeout(200);
      ok(await sheetUp(), '? gives up on a question without answers to choose');
    }
    const before = await page.$eval('#sheet', s => s.textContent);
    await page.keyboard.press('ArrowRight'); await page.waitForTimeout(300);
    const after = await page.evaluate(() => (document.getElementById('sheet') || {}).textContent || '');
    ok(after !== before, '→ goes on after an answer');
  }

  // L opens the lesson, Esc goes back to the part
  if ((await onScreen()) === 'question') {
    await page.keyboard.press('l'); await page.waitForTimeout(250);
    ok((await onScreen()) === 'lesson', 'L opens the lesson');
    await page.keyboard.press('Escape'); await page.waitForTimeout(250);
    ok((await onScreen()) === 'part', 'Esc goes back to the part', await onScreen());
  }

  // Another input source: the key's place counts, not its character (a Korean keyboard gives "ㅁ" on A)
  await page.goto(`${study}?mode=mixed&areas=${part[0]}`);
  await page.waitForSelector('.aq');
  if (await page.$$eval('.ac-opt', x => x.length)) {
    await page.evaluate(() => window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ㅁ', code: 'KeyA', bubbles: true })));
    ok(await page.$eval('.ac-opt:first-child', b => b.classList.contains('on')), 'the A key answers with another input source');
  }
  // Command held: the browser's shortcut, not the page's
  await page.goto(`${study}?mode=mixed&areas=${part[0]}`);
  await page.waitForSelector('.aq');
  if (await page.$$eval('.ac-opt', x => x.length)) {
    await page.keyboard.press('Meta+a');
    ok(!(await page.$$eval('.ac-opt.on', x => x.length)), 'Command+A is left to the browser');
  }

  // The mock
  await page.goto(`${ORIGIN}/toybox/acca/${paper}/mock/`);
  await page.waitForSelector('#go');
  await page.click('#go');
  await page.waitForSelector('.mock-foot');
  const q = async () => Number((/Question (\d+)/.exec(await sub()) || [])[1]);
  await page.keyboard.press('ArrowRight'); await page.waitForTimeout(150);
  ok(await q() === 2, '→ goes to the next question', await q());
  await page.keyboard.press('ArrowLeft'); await page.waitForTimeout(150);
  ok(await q() === 1, '← goes back', await q());
  const opts = await page.$$eval('.ac-opt', x => x.length);
  if (opts && opts < 6) {
    await page.keyboard.press('f'); await page.waitForTimeout(150);
    ok(await page.$eval('#flag', b => b.getAttribute('aria-pressed')) === 'true', 'F flags the question');
    await page.keyboard.press('c');
    ok(await page.$eval('.ac-opt:nth-child(3)', b => b.classList.contains('on')), 'C answers it');
    ok(await page.$eval('.mock-nav [data-k="0"]', b => b.classList.contains('done')), 'the answer is kept');
  }
  ok(await page.$eval('#nextq .kh', k => getComputedStyle(k).display !== 'none'), 'the mock\'s Next shows its key');
  await browser.close();

  // A phone: no key signs
  const ph = await open({ device: 'iPhone 13' });
  await ph.page.goto(`${study}?mode=mixed&areas=${part[0]}`);
  await ph.page.waitForSelector('.aq');
  ok(await ph.page.$eval('#check .kh', k => getComputedStyle(k).display === 'none'), 'no key signs on a phone');
  await ph.browser.close();

  ok(!errors.length && !ph.errors.length, 'no page errors', errors.concat(ph.errors));
  console.log(fails ? `${fails} failed` : 'all passed');
  process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
