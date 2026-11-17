// The result of a round (ARC.result): the pay-off, and the door to learning. The grade lands first and is the one
// big thing on the screen; the score counts up; on EASY the words that were missed are listed with the way to
// learn them as the screen's main button. main.js calls show(run, outcome) once the record, the XP and the words
// to learn are stored: this file only draws, except for the × of a word ("I know this one") and the timing offset.
(() => {
  'use strict';
  const ARC = window.ARC;
  const { $, esc, T } = ARC;

  const DIFF_LETTER = { EASY: 'E', NORMAL: 'N', HARD: 'H', EXTREME: 'X' };
  const COUNTS = ['PERFECT', 'GREAT', 'GOOD', 'MISS'];
  // When each part appears, in ms after the screen opens (calm mode: everything at once, no count-up).
  // The buttons are there from the start: nobody has to sit through the reveal, and a tap anywhere ends it
  const AT = { grade: 200, words: 800, score: 1150, badges: 2050, panel: 2350, xp: 2650 };
  const COUNT_MS = 800, FILL_MS = 600;
  // The last taps of a round land where the buttons appear: nothing is pressed in the first moment
  const GUARD_MS = 300;
  // An average tap offset under this many ms is not worth an adjustment (the kept rule)
  const OFFSET_MIN = 15;
  // The list of words to learn shows at least this much of itself (CSS px, about three and a half rows), or all
  // of it when it is shorter: else the grade moves beside its numbers to make room (see fit)
  const LIST_MIN = 182;
  // The word tape: more ticks than this stand 1 px apart instead of 2
  const TAPE_DENSE = 36;
  const ICON_X = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  const ICON_STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.9 6.6 19.8l1.1-6.1L3.2 9.4l6.1-.8z" fill="currentColor"/></svg>';

  // The one result on screen: { id, run, out, root, calm, easy, items, listed, learned, next, offset, toggled, timers, raf, shownAt, done }
  let S = null, seq = 0, bound = false;

  // Sound is an extra: audio.js or deck.js may be missing, locked or broken, and the result must still show
  // (true when there was such a sound to ask for: `rank` and `plus` are extras of audio.js with plainer stand-bys)
  const ui = (name, arg) => { try { const u = ARC.audio && ARC.audio.ui; if (u && typeof u[name] === 'function') { u[name](arg); return true; } } catch (e) {} return false; };
  const afterglow = on => { try { if (ARC.deck && typeof ARC.deck.afterglow === 'function') ARC.deck.afterglow(on); } catch (e) {} };

  const fmt = n => { try { return Number(n).toLocaleString(ARC.lang.page); } catch (e) { return String(n); } };
  const int = (v, d = 0) => (Number.isFinite(Number(v)) ? Math.round(Number(v)) : d);
  const pad2 = n => String(n).padStart(2, '0');
  const signed = n => (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n);
  const rankOf = r => (/^[SABCD]$/.test(r) ? r : 'D');
  const markHtml = m => (m === '+' ? '<i class="mk plus">+</i>' : m === '-' ? '<i class="mk minus">−</i>' : '');
  const gradeText = g => (g ? rankOf(g.rank) + (g.mark === '+' ? '+' : g.mark === '-' ? '−' : '') : '');
  const wl = () => (window.ToyboxApp && ToyboxApp.text ? ToyboxApp.text(ARC.lang.page) : null);

  // ---------- What the run leaves to learn ----------
  // The words missed in THIS run that are on the list now (main.js has noted them; a word its part already holds
  // as mastered is not listed). The reading is not saved with a word: it comes from the run's own questions
  function learnItems(run, out) {
    const P = ARC.packs;
    if (!P || !P.LEARN_DIFFS.includes(run.diff)) return [];
    const added = out.noted && Array.isArray(out.noted.added) ? new Set(out.noted.added) : null;
    const pack = run.pack || (run.t && P.loaded(run.t)) || null;
    if (!added || !added.size || !pack) return [];
    const reads = new Map();
    (Array.isArray(run.asked) ? run.asked : []).forEach(a => { if (a && a.read && typeof a.right === 'string' && !reads.has(a.right)) reads.set(a.right, String(a.read)); });
    let list = [];
    try { list = P.learnList(pack); } catch (e) { console.error(e); }
    return list.filter(x => added.has(x.id)).map(x => Object.assign({}, x, { read: reads.get(x.w) || '' }));
  }
  // The items by study part, in the pack's order: [{ part, items, sg }] (sg: the stage made of that part)
  function groups() {
    const { run, items } = S, P = ARC.packs, pack = run.pack || (run.t && P.loaded(run.t)) || null;
    const out = [];
    items.forEach(x => {
      let g = out.find(y => y.part === x.part);
      if (!g) {
        let sg = null;
        try { sg = pack ? (pack.stages || []).find(s => P.partOfStage(pack, s.n) === x.part) || null : null; } catch (e) {}
        out.push(g = { part: x.part, items: [], sg });
      }
      g.items.push(x);
    });
    return out;
  }
  // Back from the study app the lobby opens on the stage the words belong to
  const hrefOf = g => {
    const { run } = S, n = g.sg ? g.sg.n : run.mode === 'stage' ? run.stage : 0;
    const back = ARC.save && ARC.save.back ? ARC.save.back(run.trackId, n) : '';
    return ARC.packs.studyHref(run.t, g.part, back);
  };
  const stageLabel = sg => { const name = ARC.packs.stageName(S.run.t, sg); return name ? `${pad2(sg.n)} · ${name}` : T.rsStage(sg.n); };

  // ---------- The parts of the screen ----------
  function headHtml() {
    const { run } = S, P = ARC.packs;
    const pack = run.c && run.t ? P.trackName(run.c, run.t, true) : '';
    const stages = (run.c && run.t && P.stages(run.c, run.t)) || [];
    // A stage is named by its number and its name; a pack of one stage by the pack alone
    const title = run.tonight ? T.rsTonightName : run.mode === 'mix' ? T.rsMix
      : run.stageName ? `${pad2(run.stage)} · ${run.stageName}` : stages.length > 1 ? T.rsStage(run.stage) : '';
    const diff = `<span class="rs-diff signal">${esc(run.diff || '')}</span>`;
    return `<header class="rs-head">
      <p class="rs-pack label">${title ? `<span>${esc(pack)}</span>` : ''}${diff}</p>
      <h1 class="rs-title" id="rs-title">${esc(title || pack)}</h1>
    </header>`;
  }
  function verdictHtml() {
    const { run } = S;
    if (run.stopped) {
      const total = int(run.words), n = Math.min(total, int(run.wTotal, (run.asked || []).length));
      return `<div class="rs-verdict" data-rv="g"><p class="rs-flag signal rs-stopped">STOPPED</p><p class="rs-note">${esc(T.rsStoppedAt(n, total))}</p></div>`;
    }
    if (run.failed) return `<div class="rs-verdict" data-rv="g"><p class="rs-flag signal r-F">FAILED</p><p class="rs-flag2 signal">NO RECORD</p><p class="rs-note">${esc(T.rsFailedNote)}</p></div>`;
    const rank = rankOf(run.rank), mark = run.mark === '+' || run.mark === '-' ? run.mark : '';
    return `<div class="rs-verdict"><p class="rs-grade signal r-${rank}${rank === 'S' && mark === '+' ? ' top' : ''}" role="img" aria-label="${esc(T.rsGrade(gradeText({ rank, mark })))}">
      <span class="rs-halo" data-rv="g"></span><span class="rs-ring" data-rv="g"></span><span class="rs-letter" data-rv="g">${rank}</span>${mark ? `<span class="rs-mark" data-rv="w">${markHtml(mark)}</span>` : ''}</p></div>`;
  }
  function wordsHtml() {
    const { run } = S, right = int(run.wRight), total = int(run.wTotal);
    const tape = Array.from(run.tape || []).slice(0, 120);
    const all = run.mark === '+';
    const note = all ? `<p class="rs-wnote gold">${esc(T.rsAllRight)}</p>`
      : !S.easy ? `<p class="rs-wnote">${esc(T.rsEasyOnly)}</p>` : '';
    return `<div class="rs-words" data-rv="w">
      <p class="rs-wcount"><span class="label">${esc(T.rsWords)}</span> <span class="rs-wnum"><b class="num">${right}</b><span class="num rs-of">/${total}</span></span></p>
      ${tape.length ? `<div class="rs-tape${all ? ' gold' : ''}${tape.length > TAPE_DENSE ? ' dense' : ''}" id="rs-tape" aria-hidden="true">${tape.map(v => `<i${v === 1 ? ' class="ok"' : v === 2 ? ' class="no"' : ''}></i>`).join('')}</div>` : ''}
      ${note}
    </div>`;
  }
  const digits = v => { const s = String(Math.max(0, Math.round(v))).padStart(7, '0'), k = s.search(/[1-9]/), cut = k < 0 ? s.length - 1 : k; return [s.slice(0, cut), s.slice(cut)]; };
  function scoreHtml() {
    const { run, out } = S, rec = out.record || {}, score = int(run.score);
    const [z, d] = digits(S.calm ? score : 0);
    const badges = [];
    if (rec.counted && rec.isNew) badges.push('<span class="rs-badge signal rec">NEW RECORD</span>');
    if (run.fc && !run.stopped && !run.failed && run.judged !== 0) badges.push('<span class="rs-badge signal fc">FULL COMBO</span>');
    // Against the best of this same game only (main.js hands over the record that stood under the run's own key)
    const prev = rec.counted && rec.prev && Number.isFinite(rec.prev.score) ? rec.prev.score : null;
    if (prev !== null && score > prev) badges.push(`<span class="rs-vs up">${esc(T.rsOver(fmt(score - prev)))}</span>`);
    else if (prev !== null && score < prev) badges.push(`<span class="rs-vs">${esc(T.rsShort(fmt(prev - score)))}</span>`);
    return `<div class="rs-scorebox">
      <p class="rs-score" data-rv="s"><span class="label">SCORE</span><span class="rs-digits num signal" role="img" aria-label="${esc(fmt(score))}"><i id="rs-z">${z}</i><b id="rs-d">${d}</b></span></p>
      ${badges.length ? `<p class="rs-badges" data-rv="b">${badges.join('')}</p>` : ''}
    </div>`;
  }
  // The four difficulties of this stage with their best grades; the pip of this run is outlined, a grade that
  // has just changed is marked
  function ladderHtml() {
    const { run, out } = S, after = out.ladderAfter, before = out.ladderBefore || {};
    // (no ladder for a mix, and none for My review boxes: their stage runs keep no record, the pips would all be empty)
    if (!after || run.kind === 'mine' || (run.t && run.t.kind === 'mine')) return '';
    return `<ul class="rs-ladder" data-rv="b" aria-label="${esc(T.rsLadder)}">${ARC.DIFF_IDS.map(d => {
      const g = after[d], txt = gradeText(g), fresh = !!g && d === run.diff && txt !== gradeText(before[d]);
      return `<li class="rs-pip${d === run.diff ? ' cur' : ''}${fresh ? ' new' : ''}"><span aria-hidden="true">${DIFF_LETTER[d]}</span><span class="sr">${d}</span>${
        g ? `<b class="r-${rankOf(g.rank)}">${rankOf(g.rank)}${markHtml(g.mark)}</b>` : `<b class="nil" aria-hidden="true">–</b><span class="sr">${esc(T.rsNone)}</span>`}</li>`;
    }).join('')}</ul>`;
  }
  function detailsHtml() {
    const { run } = S, c = run.counts || {}, n = COUNTS.reduce((a, k) => a + int(c[k]), 0);
    const mo = Number.isFinite(run.meanOffset) ? run.meanOffset : null;
    // Rounded to 5 ms: that is as exactly as a mean of taps says anything
    const m = mo === null ? 0 : Math.round(mo / 5) * 5;
    const off = mo !== null && Math.abs(mo) >= OFFSET_MIN, target = ARC.clamp(int(ARC.prefs.offset) + m, -200, 200);
    // The offset is taken off every tap before it is judged, so what is left over is added to it
    S.offset = off && target !== int(ARC.prefs.offset) ? target : null;
    const timing = mo === null ? '' : `<p class="rs-timing"><span>${esc(!off ? T.rsOnBeat : m > 0 ? T.rsLate(m) : T.rsEarly(-m))}</span>${
      S.offset !== null ? `<button type="button" class="chip rs-apply" data-act="apply">${esc(T.rsApply)}</button>` : ''}</p>`;
    // Closed while there are words to learn (they are the next step); open when the hands are the whole story
    return `<details class="rs-details" id="rs-details" data-rv="p"${S.listed ? '' : ' open'}>
      <summary><span>${esc(T.rsDetails)}</span></summary>
      <div class="rs-dbody">
        <div class="rs-bar" aria-hidden="true">${n ? COUNTS.map(k => (int(c[k]) ? `<i class="c-${k}" style="flex-grow:${int(c[k])}"></i>` : '')).join('') : ''}</div>
        <ul class="rs-counts">${COUNTS.map(k => `<li class="c-${k}"><b class="num">${int(c[k])}</b><span class="signal">${k}</span></li>`).join('')}</ul>
        <p class="rs-stats"><span>${esc(T.rsCombo)} <b class="num">${int(run.combo)}</b></span><span>${esc(T.rsAcc)} <b class="num">${int(run.acc)}%</b></span></p>
        ${timing}
      </div>
    </details>`;
  }
  // The words to learn. One study part: its link is the screen's main button (actionsHtml). Several parts (a mix
  // draws from the whole pack): each part is headed by its own link, named by its stage
  function learnHtml() {
    const { items } = S, A = wl();
    if (!items.length || !A) return '';
    const gs = groups(), many = gs.length > 1;
    const wordLang = S.run.t && S.run.t.kind === 'zh' ? 'zh-CN' : (S.run.c && S.run.c.lang) || '';
    const readLang = S.run.t && S.run.t.kind === 'zh' ? 'zh-Latn-pinyin' : wordLang;
    const row = x => `<li data-id="${esc(x.id)}">
      <span class="rs-wl-t"><span class="rs-wl-w"><b lang="${esc(wordLang)}">${esc(x.w)}</b>${x.read ? `<span class="rs-wl-r" lang="${esc(readLang)}">${esc(x.read)}</span>` : ''}</span><span class="rs-wl-m">${esc(x.m)}</span></span>
      <button type="button" class="rs-wl-x" data-act="drop" data-id="${esc(x.id)}" aria-label="${esc(A.wlDrop)}" title="${esc(A.wlDrop)}">${ICON_X}</button>
    </li>`;
    return `<section class="rs-wl${items.length < 2 ? ' few' : ''}" data-rv="p" aria-labelledby="rs-wl-title">
      <div class="rs-wl-head"><h3 id="rs-wl-title">${esc(A.wlTitle(items.length))}</h3><p class="rs-wl-hint">${esc(A.wlHint)}</p></div>
      <ul class="rs-wl-list" id="rs-wl-list">${gs.map(g => (many
        ? `<li class="rs-wl-part" data-part="${esc(g.part)}"><a href="${esc(hrefOf(g))}" data-learn-part="${esc(g.part)}"><span>${esc(g.sg ? stageLabel(g.sg) : g.part)}</span><b>${esc(A.wlGo(g.items.length))}</b></a></li>` : '')
        + g.items.map(row).join('')).join('')}</ul>
    </section>`;
  }
  function xpHtml() {
    const aw = S.out.award;
    if (!aw || !(aw.gain > 0) || !aw.from || !aw.to) return '';
    const pct = v => ARC.clamp(Math.round((v.into / v.need) * 100) || 0, 0, 100);
    const up = aw.to.L > aw.from.L, show = S.calm ? aw.to : aw.from;
    const bonus = (ARC.save && ARC.save.TONIGHT_XP) || 600;
    return `<div class="rs-xpbox" data-rv="x">
      <p class="rs-xp"><b class="rs-lv" id="rs-lv">Lv.${int(show.L, 1)}</b>${up ? `<span class="rs-up signal" id="rs-up"${S.calm ? '' : ' hidden'}>LEVEL UP</span>` : ''}
        <span class="rs-xpbar" aria-hidden="true"><i id="rs-fill" style="width:${pct(show)}%"></i></span><span class="rs-gain num">+${esc(fmt(aw.gain))} XP</span></p>
      ${aw.tonight ? `<p class="rs-tonight">${ICON_STAR}<span>${esc(T.rsTonight)}</span><b class="num">+${esc(fmt(bonus))} XP</b></p>` : ''}
    </div>`;
  }
  // One main button by what just happened: words to learn -> learn them; a stopped or failed run -> again; a mix
  // has no next stage -> again; EASY without its + (and nothing left to learn) -> again, for the +, unless the
  // words have just been learned in the study app (S.learned: the stage is done with); else the next stage (the
  // last stage of a pack: back to the set list)
  function primaryKind() {
    const { run } = S;
    if (S.easy && S.items.length && wl()) return 'learn';
    if (run.stopped || run.failed || run.mode !== 'stage') return 'again';
    if (S.easy && run.mark !== '+' && !S.learned) return 'again';
    // (the review boxes are one stage with no set list: again, whatever the grade)
    if (mine()) return 'again';
    return S.next ? 'next' : 'list';
  }
  const mine = () => !!(S.run.kind === 'mine' || (S.run.t && S.run.t.kind === 'mine'));
  function actionsHtml() {
    const kind = primaryKind(), A = wl();
    const key = k => `<kbd class="rs-key" aria-hidden="true">${k}</kbd>`;
    let primary;
    if (kind === 'learn') {
      // The part with the most words (the first on a tie); with one part that is all of them
      const gs = groups(), g = gs.reduce((a, b) => (b.items.length > a.items.length ? b : a), gs[0]);
      primary = `<a class="btn btn-primary btn-big" id="rs-primary" href="${esc(hrefOf(g))}" data-learn-part="${esc(g.part)}"><span class="rs-btn-t"><span>${esc(A.wlGo(g.items.length))}</span>${
        gs.length > 1 && g.sg ? `<small>${esc(stageLabel(g.sg))}</small>` : ''}</span>${key('ENTER')}</a>`;
    } else if (kind === 'next') {
      primary = `<button type="button" class="btn btn-primary btn-big" id="rs-primary" data-act="next"><span class="rs-btn-t"><span>${esc(T.rsNext)}</span><small>${esc(stageLabel(S.next))}</small></span>${key('ENTER')}</button>`;
    } else if (kind === 'list') {
      primary = `<button type="button" class="btn btn-primary btn-big" id="rs-primary" data-act="list"><span class="rs-btn-t"><span>${esc(T.rsBackList)}</span></span>${key('ENTER')}</button>`;
    } else {
      primary = `<button type="button" class="btn btn-primary btn-big" id="rs-primary" data-act="again"><span class="rs-btn-t"><span>${esc(T.rsAgain)}</span></span>${key('SPACE')}</button>`;
    }
    const second = [];
    if (kind !== 'again') second.push(`<button type="button" class="btn" data-act="again">${esc(T.rsAgain)}${key('SPACE')}</button>`);
    if (kind !== 'next' && S.next) second.push(`<button type="button" class="btn" data-act="next">${esc(T.rsNext)}</button>`);
    // (the way back is named by the screen it leads to: the set list, or the review boxes' own deck)
    const back = mine() && S.run.c ? ARC.packs.trackName(S.run.c, S.run.t, true) || T.rsList : T.rsList;
    if (kind !== 'list') second.push(`<button type="button" class="btn" data-act="list">${esc(back)}${key('ESC')}</button>`);
    return `${primary}<div class="rs-second">${second.join('')}</div>`;
  }
  function html() {
    return `<div class="rs-col${S.calm ? ' rs-calm' : ''}" id="rs-col">
      ${headHtml()}
      <div class="rs-top${S.run.stopped || S.run.failed ? ' flag' : ''}">${verdictHtml()}<div class="rs-facts">${wordsHtml()}${scoreHtml()}</div></div>
      <div class="rs-mid">${ladderHtml()}${detailsHtml()}</div>
      ${learnHtml()}
      ${xpHtml()}
      <div class="rs-actions" id="rs-actions">${actionsHtml()}</div>
    </div>`;
  }

  // ---------- The reveal ----------
  const at = (ms, fn) => { const id = S.id; S.timers.push(setTimeout(() => { if (S && S.id === id) fn(); }, ms)); };
  const stage = k => { S.root.querySelectorAll(`[data-rv="${k}"]`).forEach(el => el.classList.add('on')); };
  function setScore(v) {
    const [z, d] = digits(v), ze = $('rs-z'), de = $('rs-d');
    if (ze && de) { ze.textContent = z; de.textContent = d; }
  }
  // The XP bar fills to the new total; on a level-up it fills to the end, shows LEVEL UP and starts again
  function setXp(final) {
    const aw = S.out.award, fill = $('rs-fill'), lv = $('rs-lv'), up = $('rs-up');
    if (!aw || !fill || !lv) return;
    const pct = v => `${ARC.clamp(Math.round((v.into / v.need) * 100) || 0, 0, 100)}%`;
    const levelUp = () => { lv.textContent = `Lv.${int(aw.to.L, 1)}`; if (up) up.hidden = false; };
    if (final || !(aw.to.L > aw.from.L)) {
      if (final && aw.to.L > aw.from.L) levelUp();
      fill.style.width = pct(aw.to);
      return;
    }
    fill.style.width = '100%';
    at(FILL_MS + 100, () => {
      levelUp();
      ui('ok');
      // (the bar jumps back to empty without a slide, then fills as far as the new level has got)
      fill.style.transition = 'none'; fill.style.width = '0%'; void fill.offsetWidth; fill.style.transition = ''; fill.style.width = pct(aw.to);
    });
  }
  function countUp() {
    const to = int(S.run.score), t0 = performance.now(), id = S.id;
    let ticks = 0;
    const step = now => {
      if (!S || S.id !== id || S.done) return;
      const k = Math.min(1, (now - t0) / COUNT_MS);
      setScore(to * (1 - Math.pow(1 - k, 3)));
      // Four soft rising notes under the count, never a rattle
      if (to > 0 && k >= (ticks + 1) / 5 && ticks < 4) ui('step', ticks++);
      if (k < 1) S.raf = requestAnimationFrame(step);
    };
    S.raf = requestAnimationFrame(step);
  }
  // Everything shown, every number final (calm mode from the start; a tap or a key during the reveal)
  function finishReveal() {
    if (!S || S.done) return;
    S.done = true;
    S.timers.forEach(clearTimeout); S.timers = [];
    cancelAnimationFrame(S.raf);
    const col = $('rs-col');
    if (col) col.classList.add('rs-done');
    S.root.querySelectorAll('[data-rv]').forEach(el => el.classList.add('on'));
    setScore(int(S.run.score));
    setXp(true);
  }
  function reveal() {
    const { run, out } = S, flag = run.stopped || run.failed;
    // The grade lands on a chord of pure tones, brighter for a better rank; a stopped run on one falling tone
    const landed = () => { if (run.stopped) ui('off'); else if (!ui('rank', run.failed ? 'F' : rankOf(run.rank))) ui(flag ? 'off' : 'ok'); };
    const plus = () => { if (run.mark === '+' && !flag && !ui('plus')) ui('step', 4); };
    if (S.calm) { S.done = true; landed(); return; }
    at(AT.grade, () => { stage('g'); landed(); });
    at(AT.words, () => { stage('w'); plus(); });
    at(AT.score, () => { stage('s'); countUp(); });
    at(AT.badges, () => { stage('b'); if (out.record && out.record.counted && out.record.isNew) ui('on'); });
    at(AT.panel, () => stage('p'));
    at(AT.xp, () => { stage('x'); setXp(false); if (out.award && out.award.tonight) ui('ok'); });
    at(AT.xp + 2 * FILL_MS + 300, () => { S.done = true; });
  }

  // ---------- What the buttons do ----------
  function leave() {
    if (!S) return;
    S.timers.forEach(clearTimeout);
    cancelAnimationFrame(S.raf);
    document.removeEventListener('keydown', onKey);
    window.removeEventListener('resize', fit);
    window.removeEventListener('pageshow', onPageShow);
    afterglow(false);
    S = null;
  }
  function start(opts) {
    ui('go');
    if (!ARC.game || typeof ARC.game.start !== 'function') { if (ARC.lobby) ARC.lobby.show(null); return; }
    // (a pack that cannot be loaded: the game says so and goes back to the lobby by itself)
    try { const p = ARC.game.start(opts); if (p && typeof p.catch === 'function') p.catch(() => {}); } catch (e) { console.error(e); }
  }
  function again() {
    const { run } = S;
    leave();
    start({ c: run.c, t: run.t, stage: run.mode === 'mix' ? 0 : run.stage, mode: run.mode, diff: run.diff, tonight: !!run.tonight });
  }
  function next() {
    const { run, next: sg } = S;
    if (!sg) { toList(); return; }
    leave();
    try { if (ARC.save && ARC.save.setLast) ARC.save.setLast({ c: run.c.id, t: run.t.id, s: sg.n }); } catch (e) {}
    // (and the address: a reload, or a phone reopening the tab, goes by it and would cue the stage before)
    try { history.replaceState(null, '', ARC.save.hashOf({ track: run.t.id, stage: sg.n }) || location.pathname + location.search); } catch (e) {}
    start({ c: run.c, t: run.t, stage: sg.n, mode: 'stage', diff: run.diff, tonight: false });
  }
  // Back to the set list. Only a stage run says where: a 1-minute mix and tonight's set are played beside the
  // set list (tonight's set even on another pack or course), so the lobby keeps the stage it had cued (null)
  function toList() {
    const { run } = S, learned = !!S.learned;
    leave();
    ui('back');
    const view = run.mode === 'stage' && run.stage > 0 && run.c && run.t ? { course: run.c.id, track: run.t.id, stage: run.stage } : null;
    if (ARC.lobby && typeof ARC.lobby.show === 'function') ARC.lobby.show(view, { learned }); else ARC.screen('lobby');
  }
  // "I know this one": the word comes off the list; its row leaves; the count and the buttons follow
  function drop(id, btn) {
    const L = window.ToyboxApp && ToyboxApp.learn, A = wl();
    try { if (L) L.remove(id); } catch (e) { console.error(e); }
    S.items = S.items.filter(x => x.id !== id);
    ui('off');
    const li = btn.closest('li'), list = $('rs-wl-list');
    if (!li || !list) return;
    const rows = [...list.querySelectorAll('li[data-id]')], i = rows.indexOf(li), near = rows[i + 1] || rows[i - 1] || null;
    li.remove();
    if (!S.items.length) {
      const box = list.closest('.rs-wl');
      if (box) box.remove();
    } else {
      const gs = groups();
      list.closest('.rs-wl').classList.toggle('few', S.items.length < 2);
      $('rs-wl-title').textContent = A.wlTitle(S.items.length);
      list.querySelectorAll('.rs-wl-part').forEach(h => {
        const g = gs.find(x => x.part === h.dataset.part);
        if (!g) h.remove(); else h.querySelector('b').textContent = A.wlGo(g.items.length);
      });
    }
    $('rs-actions').innerHTML = actionsHtml();
    const to = near ? near.querySelector('.rs-wl-x') : $('rs-primary');
    if (to) to.focus({ preventScroll: !near });
    more();
  }
  // Back from the study app by the browser's own Back, the page comes out of the back-forward cache as it was
  // left: with the words listed that have just been learned, and a link that would now open the whole part.
  // The list is read again: learned words leave it; when none is left, a line says so and the stage goes on
  function refresh() {
    const L = window.ToyboxApp && ToyboxApp.learn;
    if (!S || !L || !S.items.length) return;
    let all = null;
    try { all = L.all(); } catch (e) { console.error(e); }
    if (!all || typeof all !== 'object') return;
    const left = S.items.filter(x => all[x.id]);
    if (left.length === S.items.length) return;
    S.items = left;
    S.learned = !left.length;
    const old = S.root.querySelector('.rs-wl'), tpl = document.createElement('template');
    tpl.innerHTML = left.length ? learnHtml() : `<p class="rs-learned" role="status">${esc(T.rsLearned)}</p>`;
    const box = tpl.content.firstElementChild;
    if (old && box) old.replaceWith(box); else if (box) (S.root.querySelector('.rs-xpbox') || $('rs-actions')).before(box);
    // (the reveal is long over: the new panel is simply there)
    if (box) box.classList.add('on');
    const list = $('rs-wl-list');
    if (list) list.addEventListener('scroll', more, { passive: true });
    $('rs-actions').innerHTML = actionsHtml();
    const primary = $('rs-primary');
    if (primary) primary.focus({ preventScroll: true });
    // (the player comes back to this screen, nothing is under a finger: it may arrange itself anew)
    S.listed = left.length > 0;
    fit();
  }
  const onPageShow = e => { if (e && e.persisted) refresh(); };
  function applyOffset(btn) {
    if (S.offset === null || S.offset === undefined) return;
    ARC.prefs.offset = S.offset;
    ARC.savePrefs();
    ui('on');
    const done = document.createElement('b');
    done.className = 'rs-applied';
    done.textContent = T.rsApplied(signed(S.offset));
    btn.replaceWith(done);
    S.offset = null;
    const sum = S.root.querySelector('.rs-details summary');
    if (sum) sum.focus({ preventScroll: true });
  }
  const guarded = () => performance.now() - S.shownAt < GUARD_MS;
  function onClick(e) {
    if (!S) return;
    const el = e.target.closest ? e.target.closest('[data-act], a[href], summary') : null;
    if (!el) { finishReveal(); return; }
    if (guarded()) { e.preventDefault(); return; }
    if (el.tagName === 'SUMMARY') S.toggled = true;
    const act = el.dataset.act;
    if (act === 'again') again();
    else if (act === 'next') next();
    else if (act === 'list') toList();
    else if (act === 'drop') drop(el.dataset.id, el);
    else if (act === 'apply') applyOffset(el);
    else if (el.tagName === 'A') ui('go');
  }
  // Enter: the main button. Space: again. Escape: the set list. A key pressed on another button or link is that
  // control's own (a keyboard user who tabs to "Set list" and presses Space gets the set list)
  function onKey(e) {
    if (!S || e.altKey || e.ctrlKey || e.metaKey || e.repeat) return;
    const sheet = $('sheet');
    if ((sheet && sheet.open) || guarded()) return;
    const primary = $('rs-primary');
    const on = e.target && e.target.closest ? e.target.closest('button, a[href], summary, input, select, textarea') : null;
    const own = on && on !== primary;
    if (e.key === 'Escape') { e.preventDefault(); toList(); return; }
    if (e.key === 'Enter') { if (own) return; e.preventDefault(); if (primary) primary.click(); return; }
    if (e.code === 'Space' || e.key === ' ') {
      if (own) return;
      e.preventDefault();
      // (a focused button also clicks itself when Space comes up again: that click is not wanted)
      document.addEventListener('keyup', u => { if (u.code === 'Space' || u.key === ' ') u.preventDefault(); }, { capture: true, once: true });
      again();
      return;
    }
    if (e.key !== 'Tab' && e.key !== 'Shift') finishReveal();
  }
  // Three layouts, tried in this order when the result opens and when the window changes: the grade alone in the
  // middle with its numbers under it; on a screen too short for that (a phone browser with its bars, a small
  // phone, long texts) the grade beside its numbers; and, if even that does not fit, the same with less air.
  // Measured, not guessed from the screen's height: the texts differ in length from language to language
  function fit() {
    const col = $('rs-col');
    if (!S || !col) return;
    const list = $('rs-wl-list');
    const over = () => col.scrollHeight > col.clientHeight + 1;
    const cramped = () => !!list && list.clientHeight + 1 < Math.min(list.scrollHeight, LIST_MIN);
    // (the details stand open when there is no word list, unless the player has closed them, or they are the
    // one thing too many on a very short screen)
    const det = $('rs-details');
    if (det && !S.toggled) det.open = !S.listed;
    col.classList.remove('rs-compact', 'rs-tight');
    if (over() || cramped()) { col.classList.add('rs-compact'); if (over()) col.classList.add('rs-tight'); }
    if (det && det.open && !S.toggled && over()) det.open = false;
    // The tape's ticks: one width for all, in half pixels (ticks of uneven widths look like a broken ruler)
    const tape = $('rs-tape'), n = tape ? tape.children.length : 0;
    if (n) {
      const gap = n > TAPE_DENSE ? 1 : 2, w = Math.floor(((tape.clientWidth + gap) / n - gap) * 2) / 2;
      tape.style.setProperty('--tick', `${ARC.clamp(w, 1, 6)}px`);
    }
    more();
  }
  // The list of words fades out at its foot while there is more of it below (phones show no scroll bar)
  function more() {
    const list = $('rs-wl-list'), box = list ? list.closest('.rs-wl') : null;
    if (box) box.classList.toggle('more', list.scrollHeight - list.scrollTop - list.clientHeight > 4);
  }
  const onScreen = name => { if (name !== 'result') leave(); };

  // ---------- The interface ----------
  // run: what the game hands over (spec 50); outcome: { record, award, noted, ladderBefore, ladderAfter } (main.js)
  function show(run, outcome) {
    leave();
    const root = $('result');
    if (!root) return;
    run = run || {};
    const P = ARC.packs, mix = run.mode === 'mix';
    const stages = (run.c && run.t && P.stages(run.c, run.t)) || [];
    S = { id: ++seq, run, out: outcome || {}, root, calm: ARC.quiet(), timers: [], raf: 0, done: false, shownAt: performance.now(),
      easy: run.diff === P.MARK_DIFF, items: [], offset: null,
      // (My review boxes are one stage; a mix has no place in the set list)
      next: !mix && run.t && run.t.kind !== 'mine' ? stages.find(s => s.n === run.stage + 1) || null : null };
    S.items = learnItems(run, S.out);
    // (the layout goes by the list the run came with: taking the last word off does not rearrange the screen)
    S.listed = S.items.length > 0;
    root.innerHTML = html();
    root.setAttribute('aria-labelledby', 'rs-title');
    if (!bound) { root.addEventListener('click', onClick); bound = true; }
    ARC.on('screen', onScreen);
    ARC.screen('result');
    // (after the screen is shown: fit measures)
    fit();
    const list = $('rs-wl-list');
    if (list) list.addEventListener('scroll', more, { passive: true });
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', fit);
    window.addEventListener('pageshow', onPageShow);
    const primary = $('rs-primary');
    if (primary) primary.focus({ preventScroll: true });
    afterglow(true);
    reveal();
  }
  function hide() {
    leave();
    const root = $('result');
    if (root) { root.hidden = true; root.textContent = ''; }
  }

  ARC.result = { show, hide };
})();
