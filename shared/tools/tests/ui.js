#!/usr/bin/env node
// Every kind of page, opened at each width and theme (English is the only page language): nothing may run off the
// side of the screen and nothing may log an error. Widths 320 px (the narrowest phone), 390, 768 and 1280 px, each
// in the light and the dark theme.
// Needs Playwright.  node shared/tools/tests/ui.js
'use strict';
const path = require('path');
const { open, ORIGIN } = require(path.join(__dirname, '..', '..', '..', 'acca', 'tools', 'tests', 'site.js'));
const WIDTHS = [320, 390, 768, 1280], THEMES = ['light', 'dark'];
const PAGES = ['', 'learn/', 'me/', 'review/', 'chinese/', 'chinese/hsk1/', 'chinese/hsk6/', 'chinese/pinyin/', 'chinese/hsk3/', 'japanese/', 'japanese/n5/', 'japanese/kana/',
  'korean/', 'korean/topik1/', 'korean/hangul/', 'french/', 'french/a1/', 'spanish/', 'spanish/a1/', 'acca/', 'acca/bt/', 'acca/fr/', 'acca/tx/', 'acca/review/',
  'acca/fr/study/?set=a1', 'acca/fr/mock/', 'chinese/study/?set=zh-hsk1-words-1', 'chinese/study/?set=zh-hsk1-tonedrill-1', 'review/?course=chinese', 'sentences/?set=ja-n5-words-1',
  'hangul/', 'hiragana/', 'placement/?c=chinese', 'privacy/', 'credits/'];
const runs = WIDTHS.flatMap(w => THEMES.map(t => [w, t]));
(async () => {
  const bad = [];
  let n = 0;
  for (const [w, theme] of runs) {
    const { browser, page, errors } = await open({ storage: { 'toybox-theme': theme }, context: { viewport: { width: w, height: 800 }, reducedMotion: 'reduce' } });
    for (const u of PAGES) {
      const before = errors.length;
      await page.goto(ORIGIN + '/toybox/' + u, { waitUntil: 'load' }); await page.waitForTimeout(250); n++;
      const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      const dark = await page.evaluate(() => document.documentElement.getAttribute('data-theme') === 'dark');
      if (over > 1) bad.push(`${w} ${theme} ${u || 'home'}: ${over} px off the side`);
      if (dark !== (theme === 'dark')) bad.push(`${w} ${theme} ${u || 'home'}: the theme is not ${theme}`);
      if (errors.length > before) bad.push(`${w} ${theme} ${u || 'home'}: ${errors.slice(before).join(' | ').slice(0, 200)}`);
    }
    await browser.close();
  }
  console.log(bad.length ? bad.join('\n') : `${n} page loads (${runs.length} settings x ${PAGES.length} pages): nothing off the side, no errors`);
  process.exit(bad.length ? 1 : 0);
})();
