// Spaced review (Leitner boxes) for items mastered in the study apps. Everything stays in this browser.
// - A mastered item enters box 1 and is due the next day. A right answer moves it up one box; box 7
//   answered right graduates it. A wrong answer moves it down two boxes (never below 1), due the next day.
// - Days start at 04:00 local time, so a late-night session counts as the same day. Dates are stored
//   as ISO 8601 calendar dates (YYYY-MM-DD).
// - At most DAILY items a day are offered by default; "more" sessions may also take overdue items without
//   limit and items due within PULL_AHEAD days. An item is taken early only when at least half of its
//   interval has passed since it was last seen (learned or reviewed), so box 1 is never pulled ahead and a
//   word learned today waits until tomorrow (reviewing much too early weakens the spacing effect).
// Item ids are "<part storage key>|<item key>", e.g. "zh-hsk1-words-1-v1|我" or "hiragana-studio-v1|あ".
// The daily limit counts per group (a course id such as "chinese"), so each language has its own 20.
(() => {
  'use strict';
  const KEY = 'toybox-review-v1';
  const INTERVALS = [0, 1, 3, 7, 14, 30, 60, 120]; // days until the next review after entering box n
  const GRADUATED = 8;
  const DAILY = 20;
  const PULL_AHEAD = 3;
  const DAY_START_HOUR = 4;
  const EPOCH = Date.UTC(2026, 0, 1); // day numbers in backups count from 2026-01-01

  const read = () => {
    try {
      const s = JSON.parse(localStorage.getItem(KEY));
      if (s && s.v === 1 && s.items && typeof s.items === 'object') return s;
    } catch (e) {}
    return { v: 1, items: {}, log: {} };
  };
  const write = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };

  // Day numbers: local calendar days (starting at 04:00) counted from 2026-01-01
  function dayNo(now) {
    const d = new Date((now || Date.now()) - DAY_START_HOUR * 3600000);
    return Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - EPOCH) / 86400000);
  }
  const iso = n => new Date(EPOCH + n * 86400000).toISOString().slice(0, 10);
  const fromIso = s => Math.round((Date.parse(s + 'T00:00:00Z') - EPOCH) / 86400000);
  const today = () => dayNo();

  // Items: { id: [box, due "YYYY-MM-DD", last review "YYYY-MM-DD" (once reviewed)] }
  function enroll(id, s0) {
    const s = s0 || read();
    if (!s.items[id]) s.items[id] = [1, iso(today() + 1), iso(today())]; // last seen: learned today
    if (!s0) write(s);
  }
  // Existing mastered items join gradually: spread over the next two weeks, a few per day
  function seed(ids) {
    const s = read();
    const fresh = ids.filter(id => !s.items[id]);
    if (!fresh.length) return 0;
    const t = today();
    fresh.forEach((id, i) => { s.items[id] = [1, iso(t + 1 + (i % 14))]; });
    write(s);
    return fresh.length;
  }
  function remove(ids) {
    const s = read();
    ids.forEach(id => { delete s.items[id]; });
    write(s);
  }
  function removePrefix(prefix) {
    const s = read();
    Object.keys(s.items).forEach(id => { if (id.startsWith(prefix + '|')) delete s.items[id]; });
    write(s);
  }

  // Daily counts: log { "YYYY-MM-DD": { group: n } }
  const doneToday = (s, group) => {
    const d = s.log && s.log[iso(today())];
    return d && typeof d === 'object' ? d[group || '_'] || 0 : 0;
  };
  // Due items, the least settled first (lowest box, then the longest overdue)
  function due(prefixFilter, aheadDays) {
    const s = read(), now = today(), t = now + (aheadDays || 0);
    // Early only when half the interval has passed since last seen (items without a date were learned
    // before the review existed)
    const earlyOk = (box, last) => !last || now - fromIso(last) >= Math.max(1, Math.ceil((INTERVALS[box] || 1) / 2)) && box > 1;
    return Object.entries(s.items)
      .filter(([id, [box, d, last]]) => box < GRADUATED && fromIso(d) <= t && (fromIso(d) <= now || earlyOk(box, last)) && (!prefixFilter || prefixFilter(id)))
      .sort((a, b) => a[1][0] - b[1][0] || a[1][1].localeCompare(b[1][1]))
      .map(([id]) => id);
  }
  // What today's banner offers: due items up to the daily limit
  function todayCount(prefixFilter, group) {
    const s = read();
    return Math.min(due(prefixFilter).length, Math.max(0, DAILY - doneToday(s, group)));
  }
  // A session: today's share, or with more=true another DAILY items (due first, then up to PULL_AHEAD days ahead)
  function session(prefixFilter, more, group) {
    if (!more) return due(prefixFilter).slice(0, todayCount(prefixFilter, group));
    const now = due(prefixFilter);
    const ahead = due(prefixFilter, PULL_AHEAD).filter(id => !now.includes(id));
    return [...now, ...ahead].slice(0, DAILY);
  }
  const moreCount = prefixFilter => due(prefixFilter, PULL_AHEAD).length;
  // Roughly how many tomorrow offers: items due tomorrow plus what today's limit leaves over
  function tomorrowCount(prefixFilter, group) {
    const s = read(), t = today(), tIso = iso(t + 1);
    const exact = Object.entries(s.items).filter(([id, [box, d]]) => box < GRADUATED && d === tIso && (!prefixFilter || prefixFilter(id))).length;
    const leftover = Math.max(0, due(prefixFilter).length - todayCount(prefixFilter, group));
    return Math.min(DAILY, exact + leftover);
  }

  // Grades the first answer of an item in a session. Returns { from, to, next } (to = 8 means graduated)
  function grade(id, ok, group) {
    const s = read();
    const it = s.items[id];
    if (!it) return null;
    const from = it[0], t = today();
    const to = ok ? Math.min(GRADUATED, from + 1) : Math.max(1, from - 2);
    s.items[id] = [to, iso(t + (ok ? (INTERVALS[to] || 0) : 1)), iso(t)];
    s.log = s.log || {};
    const day = s.log[iso(t)] && typeof s.log[iso(t)] === 'object' ? s.log[iso(t)] : {};
    day[group || '_'] = (day[group || '_'] || 0) + 1;
    s.log[iso(t)] = day;
    // Keep only the last two weeks of daily counts
    Object.keys(s.log).forEach(d => { if (fromIso(d) < t - 14) delete s.log[d]; });
    write(s);
    return { from, to, next: ok && to < GRADUATED ? INTERVALS[to] : ok ? null : 1 };
  }

  // How many items sit in each box (index 1-7) and how many graduated (index 8)
  function distribution(prefixFilter) {
    const out = [0, 0, 0, 0, 0, 0, 0, 0, 0];
    Object.entries(read().items).forEach(([id, [box]]) => { if (!prefixFilter || prefixFilter(id)) out[box]++; });
    return out;
  }

  // Backups: per part, one entry per mastered item in the same order, "<box><due day in base 36>" or "-"
  function pack(partKey, masteredKeys) {
    const s = read();
    const parts = masteredKeys.map(k => { const it = s.items[partKey + '|' + k]; return it ? it[0] + fromIso(it[1]).toString(36) : '-'; });
    return parts.some(p => p !== '-') ? parts.join(',') : null;
  }
  // Restoring keeps the further-along schedule of each item
  function unpack(partKey, masteredKeys, packed) {
    if (typeof packed !== 'string') return 0;
    const s = read();
    let n = 0;
    packed.split(',').forEach((p, i) => {
      const m = /^([1-8])([0-9a-z]+)$/.exec(p);
      const k = masteredKeys[i];
      if (!m || typeof k !== 'string') return;
      const box = Number(m[1]), d = parseInt(m[2], 36);
      const id = partKey + '|' + k, cur = s.items[id];
      if (!cur || box > cur[0]) { s.items[id] = [box, iso(d)]; n++; }  // the last review day is not backed up
    });
    write(s);
    return n;
  }

  window.ToyboxReview = { KEY, DAILY, PULL_AHEAD, GRADUATED, INTERVALS, today, iso, ids: () => Object.keys(read().items), enroll, seed, remove, removePrefix, due, todayCount, session, moreCount, tomorrowCount, grade, distribution, pack, unpack, doneToday: group => doneToday(read(), group) };
})();
