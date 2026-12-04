// The backup file between two devices (owner, 2026-12-04): progress made on one is saved from Today's Backup line,
// loaded on another with nothing, then loaded back onto the first after more work there, and every record must
// arrive and merge: what is learnt with its review, the daily count, and ACCA's counts per outcome, questions to come
// back to, calibration, mock results, a lesson's place and a paper passed. Me's "Save as file" writes the same.
// node shared/tools/tests/backup.js (needs Playwright)
const path = require('path'), fs = require('fs'), os = require('os');
const { open, ORIGIN } = require(path.join(__dirname, '..', '..', '..', 'acca', 'tools', 'tests', 'site.js'));
let fails = 0;
const ok = (c, what, got) => { console.log(`${c ? 'ok  ' : 'FAIL'} ${what}${got !== undefined ? ` (${JSON.stringify(got)})` : ''}`); if (!c) fails++; };
const HOME = ORIGIN + '/toybox/';
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'toybox-backup-'));

async function saveFrom(page, where) {
  const [dl] = await Promise.all([page.waitForEvent('download'), page.click(where)]);
  const file = path.join(dir, `${Date.now()}-${dl.suggestedFilename()}`);
  await dl.saveAs(file);
  return { file, name: dl.suggestedFilename() };
}
const lineText = page => page.$eval('.t-backup small', s => s.textContent.trim());

(async () => {
  // Device A: a part learnt and ACCA records
  const A = await open();
  await A.page.goto(HOME);
  await A.page.evaluate(() => {
    const put = (k, v) => localStorage.setItem(k, JSON.stringify(v));
    put('acca-bt-a1-v1', { mastered: ['a1a'], st: { a1a: [3, 1], a1b: [1, 2] }, pre: { a1a: 1 }, last: { a1a: 'q1' } });
    put('acca-bt-missed-v1', { q9: ['2026-12-01', 2], q8: ['2026-12-02', 1] });
    put('acca-bt-conf-v1', [5, 1, 2, 3]);
    put('acca-bt-mocks-v1', [{ date: '2026-12-01', full: true, pct: 62, got: 62, max: 100 }]);
    put('acca-bt-lesson-v1', { a1b: [3, 9] });
    put('acca-passed-v1', { bt: '2026-12-03' });
    put('acca-bt-mock-v1', { start: 1 });
  });
  await A.page.goto(HOME);
  await A.page.waitForSelector('.t-backup');
  ok(/Not saved/.test(await lineText(A.page)), 'Today says this device has not saved', await lineText(A.page));
  const f1 = await saveFrom(A.page, '[data-sync="save"]');
  ok(/^\d{4}-\d{2}-\d{2}_toybox-backup\.json$/.test(f1.name), 'Save writes a dated backup file', f1.name);
  ok(/Saved as/.test(await lineText(A.page)), 'the line says it was saved', await lineText(A.page));
  const json = JSON.parse(fs.readFileSync(f1.file, 'utf8'));
  ok(json.data.acca && json.data.acca['acca-bt-missed-v1'] && !json.data.acca['acca-bt-mock-v1'], 'the file holds ACCA records but not a mock being sat');
  await A.page.goto(HOME); await A.page.waitForSelector('.t-backup');
  ok(await lineText(A.page) === 'Saved today', 'after a reload: Saved today', await lineText(A.page));

  // Device B: empty, loads the file
  const B = await open();
  await B.page.goto(HOME);
  await B.page.waitForSelector('.t-backup');
  ok(/Load a backup/.test(await lineText(B.page)), 'an empty device is offered to load', await lineText(B.page));
  await B.page.setInputFiles('[data-sync="load"]', f1.file);
  await B.page.waitForFunction(() => /Restored/.test(document.querySelector('.t-backup small').textContent));
  ok(/ACCA records/.test(await lineText(B.page)), 'Load says what came', await lineText(B.page));
  const got = await B.page.evaluate(() => { const g = k => JSON.parse(localStorage.getItem(k)); return { p: g('acca-bt-a1-v1'), m: g('acca-bt-missed-v1'), c: g('acca-bt-conf-v1'), k: g('acca-bt-mocks-v1'), l: g('acca-bt-lesson-v1'), pass: g('acca-passed-v1'), skip: g('toybox-review-skip-v1'), run: g('acca-bt-mock-v1') }; });
  ok(got.p && got.p.mastered.includes('a1a') && got.p.st.a1b[1] === 2 && got.p.pre.a1a === 1 && got.p.last.a1a === 'q1', 'the part: learnt, counts, try and last question', got.p);
  ok(got.m && got.m.q9 && got.m.q9[1] === 2, 'the questions to come back to', got.m);
  ok(JSON.stringify(got.c) === '[5,1,2,3]', 'how sure and how right', got.c);
  ok(got.k && got.k.length === 1, 'the mock result', got.k);
  ok(got.l && got.l.a1b, 'where the lesson was left', got.l);
  ok(got.pass && got.pass.bt && Array.isArray(got.skip) && got.skip.includes('acca-bt-'), 'the paper passed, out of the review', { pass: got.pass, skip: got.skip });
  ok(got.run === null, 'no mock being sat comes across');

  // B works more, saves from Me; A loads it: both devices' records merged
  await B.page.evaluate(() => {
    const g = k => JSON.parse(localStorage.getItem(k)), put = (k, v) => localStorage.setItem(k, JSON.stringify(v));
    const p = g('acca-bt-a1-v1'); p.st.a1b = [4, 2]; p.st.a1c = [1, 0]; put('acca-bt-a1-v1', p);
    const m = g('acca-bt-missed-v1'); m.q7 = ['2026-12-04', 1]; put('acca-bt-missed-v1', m);
    put('acca-bt-mocks-v1', g('acca-bt-mocks-v1').concat({ date: '2026-12-04', full: true, pct: 70, got: 70, max: 100 }));
  });
  await B.page.goto(HOME + 'me/');
  await B.page.click('summary:has-text("Back up or restore progress")').catch(() => {});
  const f2 = await saveFrom(B.page, '[data-act="save-file"]');
  await A.page.evaluate(() => { const m = JSON.parse(localStorage.getItem('acca-bt-missed-v1')); m.q6 = ['2026-12-04', 2]; localStorage.setItem('acca-bt-missed-v1', JSON.stringify(m)); });
  await A.page.setInputFiles('[data-sync="load"]', f2.file);
  await A.page.waitForFunction(() => /Restored/.test(document.querySelector('.t-backup small').textContent));
  const back = await A.page.evaluate(() => { const g = k => JSON.parse(localStorage.getItem(k)); return { p: g('acca-bt-a1-v1'), m: g('acca-bt-missed-v1'), k: g('acca-bt-mocks-v1'), run: g('acca-bt-mock-v1') }; });
  ok(back.p.st.a1b[0] === 4 && back.p.st.a1c && back.p.st.a1a[0] === 3, 'counts merged, the higher of each', back.p.st);
  ok(['q9', 'q8', 'q7', 'q6'].every(q => back.m[q]), 'questions to come back to from both devices', Object.keys(back.m));
  ok(back.k.length === 2 && back.k[0].date < back.k[1].date, 'mock results from both, once each, in date order', back.k.map(r => r.date));
  ok(back.run && back.run.start === 1, 'the mock being sat on this device is left alone');
  // The same file twice changes nothing
  const before = await A.page.evaluate(() => JSON.stringify(Object.keys(localStorage).sort().map(k => [k, localStorage.getItem(k)]).filter(([k]) => k.startsWith('acca-'))));
  await A.page.setInputFiles('[data-sync="load"]', f2.file);
  await A.page.waitForTimeout(400);
  const after = await A.page.evaluate(() => JSON.stringify(Object.keys(localStorage).sort().map(k => [k, localStorage.getItem(k)]).filter(([k]) => k.startsWith('acca-'))));
  ok(before === after, 'loading the same file again changes nothing');
  // Not a backup
  const junk = path.join(dir, 'junk.json'); fs.writeFileSync(junk, '{"x":1}');
  await A.page.setInputFiles('[data-sync="load"]', junk);
  await A.page.waitForFunction(() => document.querySelector('.t-backup small.bad'));
  ok(/isn't a Toybox backup/.test(await lineText(A.page)), 'another file is refused', await lineText(A.page));

  ok(!A.errors.length && !B.errors.length, 'no page errors', A.errors.concat(B.errors));
  await A.browser.close(); await B.browser.close();
  fs.rmSync(dir, { recursive: true, force: true });
  console.log(fails ? `${fails} failed` : 'all passed');
  process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
