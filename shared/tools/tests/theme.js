#!/usr/bin/env node
// The theme (light, dark, or as the device is set): nothing chosen follows the device, a choice on Me applies at once
// and holds on every page, Auto hands it back to the device, a change of the device's setting is followed while a
// page is open, and the arcade is left alone. Needs Playwright.  node shared/tools/tests/theme.js
'use strict';
const path = require('path');
const { open, ORIGIN } = require(path.join(__dirname, '..', '..', '..', 'acca', 'tools', 'tests', 'site.js'));
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
(async () => {
  const U = ORIGIN + '/toybox/', LIGHT = '#f3f5f8', DARK = '#0b111d';
  const state = page => page.evaluate(() => ({ theme: document.documentElement.getAttribute('data-theme'), bar: document.querySelector('meta[name="theme-color"]').content, stored: localStorage.getItem('toybox-theme') }));
  for (const scheme of ['light', 'dark']) {
    const { browser, page, errors } = await open({ context: { viewport: { width: 390, height: 844 }, colorScheme: scheme }, storage: { 'toybox-lang': 'en' } });
    const other = scheme === 'dark' ? 'light' : 'dark', is = (s, t) => (s.theme === 'dark') === (t === 'dark');
    await page.goto(U + 'me/'); await page.waitForSelector('[data-theme-pick]');
    let s = await state(page);
    ok(is(s, scheme) && s.stored === null && s.bar === (scheme === 'dark' ? DARK : LIGHT), `device ${scheme}, nothing chosen: the page is ${scheme}, the browser bar too`);
    ok(await page.locator('[data-theme-pick="auto"][aria-checked="true"]').count() === 1, 'Auto is marked on Me');
    await page.click(`[data-theme-pick="${other}"]`); s = await state(page);
    ok(is(s, other) && s.stored === other && s.bar === (other === 'dark' ? DARK : LIGHT), `${other} chosen on a ${scheme} device: applied at once`);
    await page.waitForTimeout(300);
    const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    ok(bg === (other === 'dark' ? 'rgb(11, 17, 29)' : 'rgb(243, 245, 248)'), `the page's ground is the ${other} one (${bg})`);
    for (const u of ['', 'learn/', 'acca/fr/', 'acca/fr/study/?set=a1', 'acca/fr/mock/', 'chinese/study/?set=zh-hsk1-words-1', 'sentences/?set=ja-n5-words-1', 'hangul/', 'placement/?c=chinese', 'privacy/', 'credits/']) {
      await page.goto(U + u); await page.waitForTimeout(200); s = await state(page); ok(is(s, other), `${u || 'home'} is ${other}`);
    }
    await page.goto(U + 'arcade/'); await page.waitForTimeout(400);
    ok(await page.evaluate(() => !document.documentElement.hasAttribute('data-theme') && !window.toyboxTheme), 'the arcade has no theme script and keeps its own look');
    await page.goto(U + 'me/'); await page.waitForSelector('[data-theme-pick]'); await page.click('[data-theme-pick="auto"]'); s = await state(page);
    ok(s.stored === null && is(s, scheme), 'Auto again: nothing stored, the device decides');
    await page.emulateMedia({ colorScheme: other }); await page.waitForTimeout(200); s = await state(page);
    ok(is(s, other), `the device turns ${other} while the page is open: the page follows`);
    ok(errors.length === 0, 'no errors on the way ' + errors.slice(0, 2).join(' | '));
    await browser.close();
  }
  console.log(fails ? `${fails} FAILED` : 'all passed'); process.exit(fails ? 1 : 0);
})();
