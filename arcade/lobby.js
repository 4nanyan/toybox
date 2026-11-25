// The lobby (ARC.lobby): the street outside the club. The owner's neon logo and the six course signs, tonight's
// set, the deck card with the cued stage (its ladder is the difficulty picker) and PLAY, the set list of the pack,
// the die, and two sheets: the crate (the course's packs) and the settings. It owns #lobby, #sheet and lobby.css.
// It is painted from PACK_SIZES and storage alone; the cued pack's data (stage names, its words to learn) is
// fetched after the first paint and filled in in place. Nothing here runs until main.js calls ARC.lobby.show.
(() => {
  'use strict';
  const ARC = window.ARC;
  const { $, esc, prefs, DIFF_IDS, T } = ARC;
  const P = ARC.packs, S = ARC.save;
  const doc = document;
  // The texts of the words to learn belong to the whole site (shared/app.js)
  const A = (window.ToyboxApp && ToyboxApp.text && ToyboxApp.text(ARC.lang.page)) || {};
  const wl = n => (typeof A.wlTitle === 'function' ? A.wlTitle(n) : String(n));

  // ---------- State ----------
  // The cue: what the deck card shows and PLAY would start. c and t are the course and the pack (the objects of
  // ARC.packs.COURSES); n is the stage number (0 for a pack still to come, 1 for the review boxes' one "stage")
  const cur = { c: null, t: null, n: 0 };
  // Where each course was left in this visit, so going back to a sign returns to its pack and stage
  const memo = {};
  // Words to learn of the cued pack, per stage, once its data is there: { id, count: { n: words }, part: { n: part } }
  let learn = null;
  // The stage the player went to learn (the back= value); back with its list empty, the deck says so
  let fromStudy = '', wentToLearn = '';
  let built = false, shown = false, painted = false, busy = false, rolling = false, clock = 0, mineRows = null, checkSet = false;
  const pv = { timer: 0, key: '' };
  const lobbyOn = () => doc.body.dataset.screen === 'lobby';

  // ---------- Small helpers ----------
  const ui = (name, arg) => { const a = ARC.audio; try { if (a && a.ui && typeof a.ui[name] === 'function') a.ui[name](arg); } catch (e) {} };
  const two = n => String(n).padStart(2, '0');
  const mmss = s => { const r = Math.round(s); return `${Math.floor(r / 60)}:${two(r % 60)}`; };
  const hms = ms => { const s = Math.max(0, Math.floor(ms / 1000)); return `${two(Math.floor(s / 3600))}:${two(Math.floor(s / 60) % 60)}:${two(s % 60)}`; };
  const toMidnight = () => { const d = new Date(), m = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1); return m - d; };
  const stagesOf = (c, t) => (c && t && P.playable(t) && P.stages(c, t)) || [];
  // The pack's tempo: its stored slot read as a club tempo (ARC.song); one tempo for all four difficulties
  // (n: the stage; none, or a pack that is not played in stages: the first stage's)
  const bpmOf = (t, n) => { try { return ARC.song.bpmOf(t.bpm, t.id, Math.max(0, (Math.floor(n) || 1) - 1)) || 120; } catch (e) { return 120; } };
  // How long a stage plays: from the first downbeat to the end of the END bar, at the pack's tempo
  function lengthOf(t, words, diff, stage) {
    try {
      const end = ARC.song.endBeatOf({ trackId: t.id, stage: t.kind === 'mine' ? 1 : stage, words, diff, phrased: P.handKind(t.kind) });
      return Number.isFinite(end) ? (end + 4) * 60 / bpmOf(t, t.kind === 'mine' ? 1 : stage) : 0;
    } catch (e) { return 0; }
  }
  // A grade comes out of storage, and a restored backup or a damaged record can put anything there: only a rank
  // letter and a mark are ever drawn or used as a class name (the old SS and SSS read as S); anything else is
  // no grade at all
  const grade = g => {
    const rank = g && typeof g.rank === 'string' ? S.RANKS[S.rankIdx(g.rank)] : '';
    return rank ? { rank, mark: g.mark === '+' ? '+' : g.mark === '-' ? '-' : '' } : null;
  };
  const plusOn = (t, n) => { const g = grade(S.stageGrade(t.id, P.MARK_DIFF, n)); return !!g && g.mark === '+'; };
  // The stage a pack opens on: the first without a "+" on EASY (the words are the point), else the first
  const openStage = (c, t) => { const sg = stagesOf(c, t).find(x => !plusOn(t, x.n)); return sg ? sg.n : 1; };
  const mineWords = c => { const on = P.mine.boxes(); return P.mine.list(c.id).filter(([, b]) => on.has(b)).length; };
  // A stage's name and the language it is written in: the UI language, or English where a title has no such
  // text (so a zh-Hant page converts only what is Chinese). A pack of one stage is named by the pack
  function nameOf(c, t, sg, many) {
    const text = P.stageName(t, sg);
    // (bare: only its number so far; the name comes with the pack's data)
    if (!text) return { text: many ? T.lbStage(sg.n) : P.trackName(c, t), lang: '', bare: many };
    const own = sg.title && typeof sg.title === 'object' ? !!sg.title[ARC.lang.data] : true;
    return { text, lang: own ? '' : 'en' };
  }
  const langAttr = l => (l ? ` lang="${l}"` : '');
  // A difficulty not played yet shows its letter on a pip (X for EXTREME: E is EASY)
  const DIFF_LETTER = { EASY: 'E', NORMAL: 'N', HARD: 'H', EXTREME: 'X' };
  const gradeHtml = g0 => { const g = grade(g0); return g ? `${g.rank}${g.mark === '+' ? '<sup class="mk plus">+</sup>' : g.mark === '-' ? '<sup class="mk minus">−</sup>' : ''}` : ''; };
  const gradeSay = g0 => { const g = grade(g0); return g ? `${g.rank}${g.mark === '+' ? ` ${T.lbPlus}` : g.mark === '-' ? ` ${T.lbMinus}` : ''}` : T.lbNotPlayed; };
  // A redraw replaces the markup: whatever had the focus gets it back (by id or data-k), so keys keep working
  function keepFocus(root, draw) {
    const a = doc.activeElement, inside = a && a !== doc.body && root.contains(a) ? a : null;
    const key = inside ? (inside.id ? `#${inside.id}` : inside.dataset.k ? `[data-k="${inside.dataset.k}"]` : '') : '';
    draw();
    if (!key) return;
    const el = root.querySelector(key);
    if (el && el !== doc.activeElement) el.focus({ preventScroll: true });
  }
  const say = text => { const el = $('lb-status'); if (el) el.textContent = text; };
  // Redraws a block without replacing what did not change. The new markup is compared piece by piece (the
  // block's children, matched by data-part) with what is there, and only a piece that differs is swapped. So when
  // the pack's data arrives (a stage name, a count of words to learn) PLAY, the ladder, the pack button and the
  // rows of the set list stay the very nodes they were: a tap is lost when its node is replaced between finger
  // down and finger up (game builder's finding), and the focus stays where it is. A piece is compared by the
  // markup it was made from (kept on the node), not by what it holds now: on a zh-Hant page shared/hant.js
  // rewrites the text of every piece after it is drawn. A piece that stays is never moved either (taking a
  // node out and putting it back also drops a press that is on it): what is gone leaves first, a changed piece
  // is swapped where it stands, a new one is put in beside its neighbours
  function patch(box, html) {
    const tpl = doc.createElement('template');
    tpl.innerHTML = html;
    const fresh = [...tpl.content.children], keys = new Set(fresh.map(el => el.dataset.part));
    for (const n of [...box.childNodes]) if (n.nodeType !== 1 || !keys.has(n.dataset.part)) n.remove();
    const old = new Map([...box.children].map(el => [el.dataset.part, el]));
    let prev = null;
    for (const el of fresh) {
      const src = el.outerHTML, was = old.get(el.dataset.part), here = prev ? prev.nextSibling : box.firstChild;
      let node = was;
      if (!was) { node = el; box.insertBefore(el, here); }
      else if (was.lbSrc !== src) { node = el; was.replaceWith(el); }
      else if (was !== here) box.insertBefore(was, here);   // (a change of order: none in today's markup)
      node.lbSrc = src;
      prev = node;
    }
  }

  // ---------- Drawings ----------
  const ICON = {
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg>',
    down: '<svg class="lb-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',
    play: '<svg class="lb-tri" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
  };
  // The ARCADE sign (the owner's, 2026-11-14). Hand-set, not a typeface: a tall first A, letters that step off
  // the baseline, a dropped C, an E whose arms differ, the whole word climbing to the right over an underline that
  // runs out past it. White core, the theme's three lights along it, a drop behind, speed lines and sparkles
  const LOGO = `<svg viewBox="-36 -52 476 182" role="img" aria-label="Arcade" focusable="false"><title>Arcade</title>
    <defs>
      <linearGradient id="arc-grad" x1="0" y1="0" x2="410" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" style="stop-color: var(--deck-a)"/><stop offset="0.5" style="stop-color: var(--neon)"/><stop offset="1" style="stop-color: var(--deck-b)"/></linearGradient>
      <g id="arc-l" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <g transform="translate(0 80) scale(1.34) translate(0 -80)"><path d="M8 80L30 10L52 80"/><path d="M17 58H45"/></g>
        <g transform="translate(18 2)"><path d="M68 80V10H88Q106 10 106 28Q106 46 88 46H68"/><path d="M88 46L110 82"/></g>
        <g transform="translate(22 9) rotate(-7 149 45)"><path d="M174 22Q164 10 148 10Q124 10 124 45Q124 80 148 80Q164 80 174 68"/></g>
        <g transform="translate(24 -5)"><path d="M188 80L210 10L232 80"/><path d="M198 56H222"/></g>
        <g transform="translate(28 4)"><path d="M250 10V80H266Q300 80 300 45Q300 10 266 10Z"/></g>
        <g transform="translate(34 -7)"><path d="M374 10H318V80H362"/><path d="M318 45H346"/></g>
        <path d="M58 104H330L352 96"/><path d="M96 118H236"/>
      </g>
    </defs>
    <g class="arc-speed" stroke="url(#arc-grad)" stroke-width="6" stroke-linecap="round"><path d="M-30 34H-6"/><path d="M-20 52H-4"/><path d="M-32 70H-12"/></g>
    <g transform="rotate(-5 0 80) translate(18 0) skewX(-12)">
      <use href="#arc-l" transform="translate(7 8)" stroke-width="15" style="stroke: var(--deck-b)" opacity="0.55"/>
      <use href="#arc-l" stroke-width="15" stroke="url(#arc-grad)"/>
      <use href="#arc-l" stroke-width="4" stroke="#fff" opacity="0.8"/>
    </g>
    <path class="arc-spark" d="M424 -34l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" fill="#fff"/>
    <path class="arc-spark arc-spark2" d="M398 -44l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fff"/>
    <path class="arc-spark arc-spark2" d="M2 -22l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fff"/>
  </svg>`;
  // Course signs (the owner's choice, 2026-11-14): each course is named the way its own speakers name it, as one
  // neon sign: EN, ES, FR (their own two-letter names, also ISO 639-1), 汉 (汉语), 日 (日本語) and ᄒᆞᆫ (한 as
  // Hunminjeongeum wrote it, with arae-a). Never a flag: a language is not a country. Each is drawn from centre
  // lines, one per stroke (no font): ᄒᆞᆫ as one bent tube, the others as hollow tubes (the strokes drawn wide with
  // the same strokes drawn narrow cut out through a mask, so the inside is empty and the glow follows the walls).
  // They take the theme's colour: unlit glass when not picked; picked, a near-white tube with the theme's glow
  // and a pool of light behind it. Picking one writes it in light: the light runs along each stroke, one stroke
  // starting just after another (SIGN_STEP apart), a soft glass note for each (ARC.audio.neon), then the whole
  // sign swells once and settles; the sign left behind fades like an afterglow. Calm mode: it simply comes on
  const SIGN_STEP = 45; // ms between the starts of two strokes
  const SIGNS = {
    english: 'M12 24V76M12 24H40M12 50H35M12 76H40M56 76V24L88 76V24',
    spanish: 'M12 24V76M12 24H40M12 50H35M12 76H40M87 32Q83 24 72 24Q57 24 57 37Q57 47 72 50Q88 53 88 64Q88 76 72 76Q60 76 55 68',
    french: 'M14 24V76M14 24H42M14 49H37M58 76V24H74Q88 24 88 37Q88 50 74 50H58M72 50L88 76',
    chinese: 'M14 20L22 27M10 44L19 51M9 84L23 62M38 24H82Q77 58 42 86M50 38Q62 68 91 85',
    japanese: 'M28 14V86M28 14H72V86M28 50H72M28 86H72',
    korean: 'M50 4V13M14 20H86M36 37a14 14 0 1 0 28 0a14 14 0 1 0-28 0M50 60.5v1M18 69V90H86'
  };
  const HOLLOW = new Set(['english', 'spanish', 'french', 'chinese', 'japanese']);
  const strokesOf = id => (SIGNS[id] || '').split(/(?=M)/).filter(Boolean);
  // .lit: the tube drawn again in light on top, stroke by stroke (pathLength 1, so one dash value draws any
  // stroke); it is always in the drawing and shown only on the picked sign, so a pick redraws nothing
  const neonGlyph = id => {
    const d = SIGNS[id] || '', hollow = HOLLOW.has(id);
    const body = `<path class="dim" d="${d}"/><g class="lit">${strokesOf(id).map((p, i) => `<path d="${p}" pathLength="1" style="--d:${i * SIGN_STEP}ms"/>`).join('')}</g>`;
    return `<svg viewBox="0 0 100 100" class="lb-glyph${hollow ? ' hollow' : ''}" aria-hidden="true" focusable="false">${hollow ? `<mask id="lb-mask-${id}" maskUnits="userSpaceOnUse" x="-12" y="-12" width="124" height="124"><rect x="-12" y="-12" width="124" height="124" fill="#fff"/><path class="cut" d="${d}"/></mask><g mask="url(#lb-mask-${id})">${body}</g>` : body}</svg>`;
  };
  // The die: pips on a 3 x 3 grid (cells 1-9, row by row) for each face, and the turn that brings a face to the front
  const PIPS = { 1: [5], 2: [1, 9], 3: [1, 5, 9], 4: [1, 3, 7, 9], 5: [1, 3, 5, 7, 9], 6: [1, 3, 4, 6, 7, 9] };
  const FACE_TURN = { 1: [0, 0], 2: [0, -90], 3: [-90, 0], 4: [90, 0], 5: [0, 90], 6: [0, 180] };
  const TILT = 'rotateX(-24deg) rotateY(32deg)';
  const DIE_MS = 600;
  const dieSpin = { x: 0, y: 0 };

  // ---------- The page, built once ----------
  // (here(): the lobby's own markup is in the page. The page replaces it with one line and a way to try again
  // when a script of the arcade failed to load: what is still under way then, a data file, the clock, must find
  // nothing to draw into rather than fail; a later show() builds the lobby again)
  const here = () => !!$('lb-deck');
  function build() {
    if (built && here()) return;
    const lobby = $('lobby');
    lobby.innerHTML = `
      <header class="lb-top">
        <h1 class="lb-logo">${LOGO}</h1>
        <button type="button" class="lb-lv" id="lb-lv" aria-haspopup="dialog"></button>
        <button type="button" class="icon-btn" id="lb-gear" aria-haspopup="dialog" aria-label="${esc(T.lbSettings)}" title="${esc(T.lbSettings)}">${ICON.gear}</button>
      </header>
      <p class="lb-pick" id="lb-pick" hidden>${esc(T.lbPick)}</p>
      <div class="lb-row">
        <div class="lb-signs" id="lb-signs" role="tablist" aria-label="${esc(T.lbLangs)}">${P.COURSES.map(c =>
          `<button type="button" class="lb-sign" role="tab" id="lb-tab-${c.id}" data-course="${c.id}" aria-selected="false" aria-controls="lb-panel" tabindex="-1" aria-label="${esc(c.name)}" title="${esc(c.name)}" lang="${c.lang}" style="--bloom:${strokesOf(c.id).length * SIGN_STEP + 140}ms"><span class="lb-sg">${neonGlyph(c.id)}</span><span class="lb-sn" aria-hidden="true">${esc(c.name)}</span></button>`).join('')}</div>
        <button type="button" class="lb-dice" id="lb-dice" aria-label="${esc(T.lbDie)}" title="${esc(T.lbDie)}"><span class="lb-die" id="lb-die" aria-hidden="true">${[1, 2, 3, 4, 5, 6].map(n =>
          `<span class="lb-df f${n}">${Array.from({ length: 9 }, (_, k) => (PIPS[n].includes(k + 1) ? `<i style="grid-area:${Math.floor(k / 3) + 1}/${k % 3 + 1}"></i>` : '')).join('')}</span>`).join('')}</span></button>
      </div>
      <section class="lb-tonight" id="lb-tonight" hidden></section>
      <div class="lb-panel" id="lb-panel" role="tabpanel" hidden>
        <section class="lb-deck" id="lb-deck"></section>
        <section class="lb-set" id="lb-set" aria-labelledby="lb-set-h" hidden>
          <h2 class="label" id="lb-set-h">${esc(T.lbSetList)}</h2>
          <ol class="lb-list" id="lb-list"></ol>
        </section>
      </div>
      <p class="sr" id="lb-status" role="status"></p>`;
    if (built) return;
    built = true;
    lobby.addEventListener('click', onClick);
    const sheet = $('sheet');
    if (sheet) {
      sheet.addEventListener('click', onSheetClick);
      sheet.addEventListener('change', onSheetChange);
      sheet.addEventListener('close', onSheetClose);
    }
    doc.addEventListener('keydown', onKey);
    window.addEventListener('hashchange', () => { if (lobbyOn() && here()) { const q = resolve(S.readHash(location.hash)); if (q) setCue(q); } });
    // Back from the study app through the browser's own "back" (the page comes out of its cache as it was left):
    // the list of words to learn may be shorter now
    window.addEventListener('pageshow', e => { if (e.persisted && lobbyOn() && here()) { fromStudy = wentToLearn; refresh(); } });
    ARC.on('screen', name => {
      busy = false;
      if (name !== 'lobby') { clearInterval(clock); clock = 0; clearTimeout(pv.timer); pv.key = ''; }
    });
  }

  // ---------- The cue ----------
  // { course, track, stage } (ids and a number, as a hash or the saved view gives them) -> { c, t, n }, or null
  function resolve(v) {
    if (!v) return null;
    const x = v.track ? P.find(v.track) : null;
    const c = x ? x.c : v.course ? P.course(v.course) : null;
    if (!c) return null;
    let t = x ? x.t : null, want = x ? v.stage : 0;
    if (!t) {
      // Only the course is named (a sign, a link from a course page): where it was left, else its first pack
      const l = S.last(), m = memo[c.id] || (l && l.c === c.id && l.t ? { t: l.t, n: l.s } : null), mx = m ? P.find(m.t) : null;
      if (mx && mx.c === c) { t = mx.t; want = m.n; } else t = c.tracks[P.firstTrack(c)] || c.tracks[0];
    }
    return { c, t, n: stageFor(c, t, want) };
  }
  function stageFor(c, t, want) {
    if (!P.playable(t)) return 0;
    if (t.kind === 'mine') return 1;
    const list = stagesOf(c, t);
    if (!list.length) return 1;
    return Number.isInteger(want) && want >= 1 ? Math.min(want, list.length) : openStage(c, t);
  }
  // Where the lobby opens without a hash: where it was left; else the course of the part studied last
  function initial() {
    const l = S.last();
    if (l) return { course: l.c, track: l.t, stage: l.s };
    let course = null;
    try { const r = window.ToyboxApp && ToyboxApp.last && ToyboxApp.last(); course = r && r.course; } catch (e) {}
    return course ? { course } : null;
  }
  const hasList = () => !!cur.t && cur.t.kind !== 'mine' && stagesOf(cur.c, cur.t).length > 0;
  function writeHash() {
    const h = cur.t ? S.hashOf({ track: cur.t.id, stage: hasList() ? cur.n : 0 }) : '';
    if (location.hash === h) return;
    try { history.replaceState(null, '', h || location.pathname + location.search); } catch (e) {}
  }
  function setCue(q, o) {
    const packChanged = q.t !== cur.t, courseChanged = q.c !== cur.c;
    if (!packChanged && q.n === cur.n && !(o && o.force)) return;
    cur.c = q.c; cur.t = q.t; cur.n = q.n;
    memo[q.c.id] = { t: q.t.id, n: q.n };
    S.setLast({ c: q.c.id, t: q.t.id, s: hasList() ? q.n : 0 });
    writeHash();
    if (fromStudy && fromStudy !== S.back(q.t.id, q.n)) fromStudy = '';
    if (packChanged || (o && o.force)) {
      learn = null; mineRows = null;
      const have = P.loaded(q.t);
      if (have && q.t.kind !== 'mine') readLearn(have);
      drawAll(courseChanged || !!(o && o.force));
      wantPack();
    } else {
      drawDeck();
      markRow();
    }
    cuePreview();
  }
  // What PLAY would start
  function cue() {
    const { c, t, n } = cur;
    if (!c || !t || !P.playable(t)) return null;
    if (t.kind === 'mine' ? !mineWords(c) : !stagesOf(c, t).length) return null;
    return { c, t, stage: n, diff: prefs.diff };
  }

  // ---------- The pack's data, after the first paint ----------
  function readLearn(pack) {
    const count = {}, part = {};
    let all = [];
    try { all = P.learnList(pack); } catch (e) {}
    const byPart = {};
    all.forEach(x => { byPart[x.part] = (byPart[x.part] || 0) + 1; });
    (pack.stages || []).forEach(sg => { const p = P.partOfStage(pack, sg.n); if (p) { part[sg.n] = p; count[sg.n] = byPart[p] || 0; } });
    learn = { id: pack.t.id, count, part };
  }
  function onPack(pack) {
    if (!pack || pack.t !== cur.t || !here()) return;
    // (the review boxes are built again on every load: of two loads at once, the one asked for last is the pack)
    if (pack.t.kind === 'mine') { mineRows = (P.loaded(pack.t) || pack).pool.rows.length; drawDeck(); return; }
    readLearn(pack);
    // (the pack may hold fewer stages than the page's table said: keep the cue inside it)
    const list = stagesOf(cur.c, cur.t);
    if (list.length && cur.n > list.length) cur.n = list.length;
    drawDeck();
    drawList();
  }
  function wantPack() {
    const { c, t } = cur;
    if (!c || !t || !P.playable(t)) return;
    if (t.kind === 'mine' && !mineWords(c)) return;
    const go = () => { if (cur.t === t) P.load(c, t).then(onPack, () => {}); };
    if (painted) go(); else afterPaint(go);
  }
  // The lobby is on the screen before the first data file is asked for: the browser says when it has painted
  // (paint timing); where it does not, two frames and a moment. A page opened in the background paints nothing:
  // it loads after a second and a half all the same
  function afterPaint(fn) {
    const go = () => { painted = true; fn(); };
    let asked = false;
    const once = () => { if (!asked) { asked = true; go(); } };
    try {
      if (performance.getEntriesByName('first-contentful-paint').length) { once(); return; }
      const po = new PerformanceObserver(list => { if (list.getEntriesByName('first-contentful-paint').length) { po.disconnect(); once(); } });
      po.observe({ type: 'paint', buffered: true });
      setTimeout(once, 1500);
    } catch (e) {
      requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(once, 50)));
      setTimeout(once, 1500);
    }
  }

  // ---------- Drawing ----------
  function drawChip() {
    const lv = S.levelOf(S.xp()), el = $('lb-lv');
    el.innerHTML = `<span class="lb-lv-n">Lv.${lv.L}</span><i class="lb-lv-bar" aria-hidden="true"><i style="width:${Math.round(lv.into / lv.need * 100)}%"></i></i>`;
    el.setAttribute('aria-label', `${T.lbLevel(lv.L)} · ${T.lbSettings}`);
  }
  // The signs are never redrawn: a pick changes attributes and classes only (the focus stays where it is)
  function drawSigns(from) {
    const tabs = [...$('lb-signs').children], on = cur.c ? cur.c.id : '';
    tabs.forEach((b, i) => {
      const sel = b.dataset.course === on;
      b.setAttribute('aria-selected', sel);
      b.tabIndex = sel || (!on && i === 0) ? 0 : -1;
    });
    $('lb-signs').classList.toggle('pick', !on);
    $('lb-pick').hidden = !!on;
    $('lb-dice').hidden = !on;
    const panel = $('lb-panel');
    panel.hidden = !on;
    if (on) panel.setAttribute('aria-labelledby', `lb-tab-${on}`); else panel.removeAttribute('aria-labelledby');
    if (from === undefined) return;
    // Written in light: the new sign is traced, the one left behind fades like an afterglow
    tabs.forEach(b => {
      const id = b.dataset.course, state = id === on ? 'ignite' : id === from ? 'dying' : '';
      b.classList.remove('ignite', 'dying');
      if (!state) return;
      void b.offsetWidth;
      b.classList.add(state);
      clearTimeout(b.lbTimer);
      b.lbTimer = setTimeout(() => b.classList.remove(state), state === 'dying' ? 460 : strokesOf(id).length * SIGN_STEP + 700);
    });
  }
  function drawTonight() {
    const box = $('lb-tonight');
    // (a first visit has one thing to do: pick a language)
    const ch = cur.c ? S.tonight() : null, x = ch ? P.find(ch.track) : null;
    box.hidden = !x;
    if (!x) { box.innerHTML = ''; box.removeAttribute('aria-labelledby'); return; }
    box.setAttribute('aria-labelledby', 'lb-tn-k');
    const streak = S.streak(), name = P.trackName(x.c, x.t, true);
    const goal = ch.type === 'rank' ? T.lbTnRank(ch.target) : T.lbTnAcc(ch.target);
    box.dataset.date = ch.date;
    box.classList.toggle('done', !!ch.done);
    keepFocus(box, () => patch(box, `
        <div class="lb-tn-text" data-part="text">
          <p class="lb-tn-k"><span class="label" id="lb-tn-k">${esc(T.lbTonight)}</span>${streak ? `<span class="lb-tn-streak">${esc(T.lbStreak(streak))}</span>` : ''}</p>
          ${ch.done
            ? `<p class="lb-tn-what"><span class="lb-tn-ok">${ICON.check}${esc(T.lbTnDone)}</span> <span class="lb-tn-next" id="lb-tn-next">${esc(T.lbTnNext(hms(toMidnight())))}</span></p>`
            : `<p class="lb-tn-what"><b>${esc(name)}</b> · <span class="lb-tn-d">${ch.diff}</span> · ${esc(goal)} · <span class="lb-tn-xp">+${S.TONIGHT_XP} XP</span></p>`}
        </div>
        ${ch.done ? '' : `<button type="button" class="lb-tn-go" data-part="go" id="lb-tn-go" aria-label="${esc(`${T.lbTnPlay}: ${name}, ${ch.diff}`)}" title="${esc(T.lbTnPlay)}">${ICON.play}</button>`}`));
  }
  // Once a second while the lobby shows: the countdown to the next set, and a new day's set at midnight
  function tick() {
    if (doc.hidden || !lobbyOn() || !here()) return;
    const box = $('lb-tonight');
    if (!box || box.hidden) return;
    if (box.dataset.date !== S.today()) { drawTonight(); return; }
    const el = $('lb-tn-next');
    if (el) el.textContent = T.lbTnNext(hms(toMidnight()));
  }
  function ladderHtml(marks) {
    const lad = marks ? S.ladder(cur.t.id, cur.n) : {};
    return `<div class="lb-ladder" data-part="ladder" role="group" aria-label="${esc(T.lbDiff)}">${DIFF_IDS.map(d => {
      const g = grade(lad[d]);
      return `<button type="button" class="lb-rung" data-diff="${d}" data-k="d-${d}" aria-pressed="${d === prefs.diff}"${marks ? ` aria-label="${esc(`${d}, ${gradeSay(g)}`)}"` : ''}><span class="lb-rd">${d}</span>${marks ? (g ? `<span class="lb-rg signal r-${g.rank}">${gradeHtml(g)}</span>` : '<span class="lb-rg none">–</span>') : ''}</button>`;
    }).join('')}</div>`;
  }
  const packBtn = (c, t) => `<button type="button" class="lb-pack" id="lb-pack" aria-haspopup="dialog" aria-label="${esc(`${P.trackName(c, t)} · ${T.lbChoosePack}`)}"><span>${esc(P.trackName(c, t))}</span>${ICON.down}</button>`;
  const bpmHtml = (t, n) => `<span class="lb-bpm"><b class="num">${bpmOf(t, n)}</b>BPM</span>`;
  // (each stage of a pack is its own track: its groove is named beside its length)
  const grooveName = (t, n) => { try { const G = ARC.song; return (G && G.GROOVE_NAMES[G.grooveOf(t.id, n)]) || ''; } catch (e) { return ''; } };
  const goHtml = on => `<div class="lb-go" data-part="go"><button type="button" class="btn btn-primary btn-big" id="lb-play"${on ? '' : ' disabled'}>${ICON.play}${esc(T.lbPlay)}</button><button type="button" class="btn lb-mix" id="lb-mix"${on ? '' : ' disabled'}>${esc(T.lbMix)}</button></div>`;
  function deckHtml() {
    const { c, t, n } = cur;
    const study = `<a class="lb-link" data-part="link" href="${esc(c.study)}">${esc(T.lbCourse)} <span aria-hidden="true">→</span></a>`;
    if (!P.playable(t)) {
      return `<div class="lb-dk-top" data-part="top">${packBtn(c, t)}<span class="lb-tag">${esc(T.lbSoon)}</span></div>
        <h2 class="sr" id="lb-title" data-part="title">${esc(P.trackName(c, t))}</h2>
        <p class="lb-msg" data-part="msg">${esc(T.lbSoonMsg)}</p>${study}`;
    }
    if (t.kind === 'mine') {
      const list = P.mine.list(c.id), on = P.mine.boxes();
      // (no words, or none of them in the course any more: a word renamed or removed by a data update stays in its
      // box, and the loaded pack, with every box on, has no row to play)
      const gone = list.length && mineRows === 0 && list.every(([, b]) => on.has(b));
      if (!list.length || gone) {
        return `<div class="lb-dk-top" data-part="top">${packBtn(c, t)}</div>
          <h2 class="sr" id="lb-title" data-part="title">${esc(P.trackName(c, t))}</h2>
          <p class="lb-msg" data-part="msg">${esc(gone ? T.lbMineGone : T.lbMineEmpty)}</p>${study}`;
      }
      const count = b => list.filter(([, x]) => x === b).length, all = list.every(([, b]) => on.has(b));
      const words = mineRows === null ? mineWords(c) : mineRows;
      const chip = (b, label, name) => `<button type="button" class="chip lb-box" data-box="${b}" data-k="b-${b}" aria-pressed="${on.has(b) && count(b) > 0}" aria-label="${esc(`${name}: ${T.lbWords(count(b))}`)}"${count(b) ? '' : ' disabled'}><b>${label}</b><small>${count(b)}</small></button>`;
      return `<div class="lb-dk-top" data-part="top">${packBtn(c, t)}${bpmHtml(t)}</div>
        <div class="lb-cue" data-part="cue"><h2 class="lb-title" id="lb-title">${esc(T.lbWords(words))}</h2></div>
        <div class="lb-boxes" data-part="boxes" role="group" aria-label="${esc(T.lbBoxes)}"><button type="button" class="chip lb-box" data-box="all" data-k="b-all" aria-pressed="${all}" aria-label="${esc(`${T.lbAll}: ${T.lbWords(list.length)}`)}"><b>${esc(T.lbAll)}</b><small>${list.length}</small></button>${P.mine.ALL_BOXES.map(b => chip(b, b === 8 ? '★' : String(b), b === 8 ? T.lbBoxDone : T.lbBox(b))).join('')}</div>
        ${ladderHtml(false)}
        ${goHtml(words > 0)}
        <p class="hint lb-note" data-part="note">${esc(T.lbMineNote)}</p>`;
    }
    const list = stagesOf(c, t), sg = list[n - 1];
    if (!sg) return `<div class="lb-dk-top" data-part="top">${packBtn(c, t)}${bpmHtml(t)}</div><h2 class="sr" id="lb-title" data-part="title">${esc(P.trackName(c, t))}</h2>${goHtml(false)}`;
    const nm = nameOf(c, t, sg, list.length > 1), secs = lengthOf(t, sg.size, prefs.diff, sg.n);
    const known = !!learn && learn.id === t.id;
    const back = S.back(t.id, n), words = known ? learn.count[n] || 0 : 0, part = known ? learn.part[n] : '';
    const plus = plusOn(t, n);
    // The words to learn of a stage are known only with the pack's data. Until it is there, a pack that has
    // listed words keeps the row's place empty, so PLAY does not move under a finger when the row comes
    const learnRow = words && part ? `<a class="lb-learn" data-part="learn" id="lb-learn" href="${esc(P.studyHref(t, part, back))}" data-back="${esc(back)}"><span class="lb-ln" aria-hidden="true">${words}</span><span>${esc(wl(words))}</span><span class="lb-arrow" aria-hidden="true">→</span></a>`
      : known ? (!plus && fromStudy === back ? `<p class="lb-learned" data-part="learn">${esc(T.lbLearned)}</p>` : '')
      : P.learnCount(t) > 0 ? '<div class="lb-learn" data-part="learn" aria-hidden="true"></div>' : '';
    return `<div class="lb-dk-top" data-part="top">${packBtn(c, t)}${bpmHtml(t, n)}</div>
      <div class="lb-cue" data-part="cue">
        <span class="lb-no num" aria-hidden="true">${two(n)}</span>
        <h2 class="lb-title" id="lb-title">${nm.bare ? '' : `<span class="sr">${esc(T.lbStage(n))}: </span>`}<span${langAttr(nm.lang)}>${esc(nm.text)}</span></h2>
        <p class="lb-meta">${esc(T.lbWords(sg.size))}${secs ? ` · <span class="num">${mmss(secs)}</span>` : ''}${grooveName(t, n) ? ` · <span lang="en">${esc(grooveName(t, n))}</span>` : ''}</p>
      </div>
      ${ladderHtml(true)}
      ${plus ? '' : `<p class="hint lb-hint" data-part="hint">${esc(T.lbHint)}</p>`}
      ${learnRow}
      ${goHtml(true)}`;
  }
  function drawDeck() {
    const box = $('lb-deck');
    if (!cur.c || !cur.t) { box.innerHTML = ''; box.removeAttribute('aria-labelledby'); return; }
    box.setAttribute('aria-labelledby', 'lb-title');
    // The logo's glow swells with the cued pack's tempo (a slow swell, never a flash)
    $('lobby').style.setProperty('--beat', `${(60 / bpmOf(cur.t, cur.n)).toFixed(3)}s`);
    box.dataset.kind = !P.playable(cur.t) ? 'soon' : cur.t.kind === 'mine' ? 'mine' : 'stage';
    keepFocus(box, () => patch(box, deckHtml()));
  }
  // The set list: one row per stage. Rows carry no listeners (one click handler on the lobby reads data-n)
  // (the inside of a row, in pieces: patch() swaps only the piece that changed, the row itself stays)
  function rowInner(c, t, sg) {
    const nm = nameOf(c, t, sg, true), lad = S.ladder(t.id, sg.n), gs = DIFF_IDS.map(d => grade(lad[d]));
    const words = learn && learn.id === t.id ? learn.count[sg.n] || 0 : 0;
    return `<span class="lb-st-no num" data-part="no">${two(sg.n)}</span>
      <span class="lb-st-tx" data-part="tx"><span class="lb-st-nm"${langAttr(nm.lang)}>${esc(nm.text)}</span><span class="lb-st-sz">${esc(T.lbWords(sg.size))}</span></span>
      <span class="lb-pips" data-part="pips" role="img" aria-label="${esc(DIFF_IDS.map((d, i) => `${d} ${gradeSay(gs[i])}`).join(', '))}">${DIFF_IDS.map((d, i) => (gs[i] ? `<i class="lb-pip on r-${gs[i].rank}">${gradeHtml(gs[i])}</i>` : `<i class="lb-pip">${DIFF_LETTER[d]}</i>`)).join('')}</span>
      ${words ? `<span class="lb-st-ln" data-part="ln"><span aria-hidden="true">${words}</span><span class="sr">${esc(wl(words))}</span></span>` : ''}`;
  }
  const rowHtml = (c, t, sg) => `<li><button type="button" class="lb-st" data-n="${sg.n}" data-k="s-${sg.n}" aria-current="${sg.n === cur.n}">${rowInner(c, t, sg)}</button></li>`;
  function drawList() {
    const { c, t } = cur, list = hasList() ? stagesOf(c, t) : [];
    const box = $('lb-set'), ol = $('lb-list');
    // (a pack of one stage is the deck card itself: no list of one)
    box.hidden = list.length < 2;
    if (list.length < 2) { ol.innerHTML = ''; return; }
    ol.classList.toggle('has-learn', !!learn && learn.id === t.id && list.some(sg => learn.count[sg.n]));
    // The same number of rows as before (names or counts arriving, a grade won, another pack of the same length):
    // each row is redrawn inside and stays; else the list is built anew
    const rows = [...ol.children];
    if (rows.length === list.length) {
      list.forEach((sg, i) => { const b = rows[i].firstElementChild; patch(b, rowInner(c, t, sg)); b.setAttribute('aria-current', sg.n === cur.n); });
      return;
    }
    keepFocus(ol, () => { ol.innerHTML = list.map(sg => rowHtml(c, t, sg)).join(''); });
  }
  function markRow() {
    const ol = $('lb-list');
    for (const b of ol.querySelectorAll('[aria-current="true"]')) b.setAttribute('aria-current', 'false');
    const row = ol.querySelector(`[data-n="${cur.n}"]`);
    if (row) row.setAttribute('aria-current', 'true');
  }
  function drawAll(tonightToo) {
    drawChip();
    drawSigns();
    if (tonightToo !== false) drawTonight();
    drawDeck();
    drawList();
    if (cur.t && cur.t.kind !== 'mine' && P.playable(cur.t)) { const n = stagesOf(cur.c, cur.t).length; if (n) S.notePackCleared(cur.t.id, n); }
  }
  // Redraw from storage (after a round, a theme change, a return from the study app)
  function refresh() {
    if (!built || !here()) return;
    const have = cur.t && cur.t.kind !== 'mine' ? P.loaded(cur.t) : null;
    if (have) readLearn(have);
    drawAll();
    const sheet = $('sheet');
    if (sheet && sheet.open) drawSheet();
    cuePreview();
  }

  // ---------- The lobby's sound: the cued stage's own drop, through the wall ----------
  // Built from ids and the stage size alone (no pack data); a change of stage waits 300 ms so stepping through
  // the list does not start a track per step. All of it is optional: no deck, no sound, nothing breaks
  function cuePreview() {
    clearTimeout(pv.timer);
    const D = ARC.deck;
    if (!D || typeof D.cue !== 'function' || !lobbyOn()) return;
    pv.timer = setTimeout(() => {
      if (!lobbyOn()) return;
      // (music switched off: nothing would be heard, so no track is prepared either)
      const q = D.LOBBY_PREVIEW === false || prefs.music === false ? null : cue();
      try {
        if (!q || !ARC.song) { pv.key = ''; if (D.preview) D.preview(false); return; }
        const theme = S.theme(), key = `${q.t.id}|${q.stage}|${theme}`;
        if (key === pv.key) return;
        const sg = stagesOf(q.c, q.t)[q.stage - 1];
        const words = q.t.kind === 'mine' ? Math.min(50, mineWords(q.c)) : sg ? sg.size : 0;
        if (!words) return;
        const song = ARC.song.build({ trackId: q.t.id, stage: q.stage, words, diff: q.diff, bpmSlot: q.t.bpm, mix: false });
        pv.key = key;
        Promise.resolve(D.cue({ song, chart: null, theme })).then(() => { if (pv.key === key && lobbyOn() && D.preview) D.preview(true); }).catch(() => { if (pv.key === key) pv.key = ''; });
      } catch (e) { pv.key = ''; }
    }, 300);
  }

  // ---------- Actions ----------
  function launch(opts) {
    const G = ARC.game;
    if (busy || !G || typeof G.start !== 'function') return;
    busy = true;
    clearTimeout(pv.timer);
    ui('go');
    let p = null;
    try { p = G.start(opts); } catch (e) { console.error(e); }
    // (the game shows its own message when a pack cannot be loaded, and comes back here)
    Promise.resolve(p).catch(() => {}).then(() => { busy = false; });
  }
  function play(mode) {
    const q = cue();
    if (!q) return;
    launch({ c: q.c, t: q.t, stage: mode === 'mix' ? 0 : q.stage, mode, diff: q.diff, tonight: false });
  }
  // Tonight's set: the day's pack as a 1-minute mix at its own difficulty; the saved difficulty is not touched
  function playTonight() {
    const ch = S.tonight(), x = ch ? P.find(ch.track) : null;
    if (!x || ch.done) return;
    launch({ c: x.c, t: x.t, stage: 0, mode: 'mix', diff: ch.diff, tonight: true });
  }
  function pickCourse(id) {
    const c = P.course(id);
    if (!c || c === cur.c) return;
    const from = cur.c ? cur.c.id : '';
    // (the sign's sound is the picker's own: one glass note per stroke, then the open fifth)
    try { if (ARC.audio && typeof ARC.audio.neon === 'function') ARC.audio.neon(strokesOf(c.id).length, { calm: ARC.quiet() }); } catch (e) {}
    const q = resolve({ course: c.id });
    if (!q) return;
    setCue(q);
    drawSigns(from);
  }
  function cueStage(n, how) {
    const list = stagesOf(cur.c, cur.t);
    if (!hasList() || !Number.isInteger(n) || n < 1 || n > list.length || n === cur.n) return false;
    setCue({ c: cur.c, t: cur.t, n });
    ui('step', n);
    if (how === 'tap') {
      // The deck card (and PLAY) comes into view when the tapped row was far down the list
      const r = $('lb-deck').getBoundingClientRect();
      if (r.top < 0 || r.bottom > window.innerHeight) $('lb-deck').scrollIntoView({ block: r.height > window.innerHeight ? 'start' : 'nearest', behavior: ARC.quiet() ? 'auto' : 'smooth' });
    }
    return true;
  }
  function setDiff(d) {
    if (!DIFF_IDS.includes(d) || d === prefs.diff) return;
    prefs.diff = d;
    ARC.savePrefs();
    ui('step', DIFF_IDS.indexOf(d));
    drawDeck();
  }
  // Review boxes: only the boxes turned off are saved, so a box that fills up later is played by default
  function toggleBox(v) {
    const { c, t } = cur, all = P.mine.ALL_BOXES;
    if (!c || !t || t.kind !== 'mine') return;
    let sel = P.mine.boxes();
    if (v === 'all') sel = new Set(all);
    else { const b = Number(v); if (sel.has(b)) sel.delete(b); else sel.add(b); }
    // Nothing left that has words: back to every box
    if (!P.mine.list(c.id).some(([, b]) => sel.has(b))) sel = new Set(all);
    prefs.mineOff = all.filter(b => !sel.has(b));
    ARC.savePrefs();
    ui('step', 0);
    mineRows = null;
    drawDeck();
    P.load(c, t).then(onPack, () => {});
    pv.key = '';
    cuePreview();
  }
  // The die: a random stage of this course that has no record at the chosen difficulty (any stage when all
  // have); it cues the stage and does not start it. Stage counts come from the page's table: nothing is fetched
  function dieTo(x, y, ms) {
    const d = $('lb-die');
    d.style.transitionDuration = `${ms}ms`;
    d.style.transform = `${TILT} rotateX(${x}deg) rotateY(${y}deg)`;
  }
  function roll() {
    const c = cur.c;
    if (rolling || !c) return;
    const all = [];
    c.tracks.forEach(t => { if (P.playable(t) && t.kind !== 'mine') stagesOf(c, t).forEach(sg => all.push({ t, n: sg.n, done: S.stageCleared(t.id, prefs.diff, sg.n) })); });
    const fresh = all.filter(x => !x.done), pool = fresh.length ? fresh : all;
    if (!pool.length) return;
    const won = pool[Math.floor(Math.random() * pool.length)], calm = ARC.quiet();
    // Forward to the next full turn, then onto a face (the face is decoration: it says nothing about the pick)
    const [fx, fy] = FACE_TURN[1 + Math.floor(Math.random() * 6)];
    dieSpin.x = Math.ceil(dieSpin.x / 360) * 360 + 360 + fx;
    dieSpin.y = Math.ceil(dieSpin.y / 360) * 360 + 360 + fy;
    dieTo(dieSpin.x, dieSpin.y, calm ? 0 : DIE_MS);
    const land = () => {
      rolling = false;
      if (!here()) return;
      $('lb-dice').classList.remove('rolling');
      if (cur.c !== c || !lobbyOn()) return;
      setCue({ c, t: won.t, n: won.n });
      ui('ok');
      const sg = stagesOf(c, won.t)[won.n - 1];
      say(`${P.trackName(c, won.t)} · ${T.lbStage(won.n)}${sg && P.stageName(won.t, sg) ? ` · ${P.stageName(won.t, sg)}` : ''}`);
      if (calm) return;
      const deck = $('lb-deck');
      deck.classList.remove('landed'); void deck.offsetWidth; deck.classList.add('landed');
    };
    ui('step', 0);
    if (calm) { land(); return; }
    rolling = true;
    $('lb-dice').classList.add('rolling');
    setTimeout(land, DIE_MS);
  }

  // ---------- Sheets: the crate and the settings (both in #sheet) ----------
  let sheetKind = '', opener = null;
  function openSheet(kind) {
    const d = $('sheet');
    if (!d) return;
    build();
    if (!d.open) opener = doc.activeElement;
    sheetKind = kind;
    d.dataset.kind = kind;
    d.innerHTML = `<div class="sheet-head"><h2 id="sheet-title"></h2><button type="button" class="icon-btn" id="sheet-x" aria-label="${esc(T.stClose)}" title="${esc(T.stClose)}">${ICON.x}</button></div><div class="sheet-body" id="sheet-body"></div>`;
    drawSheet();
    if (!d.open) { try { d.showModal(); } catch (e) { d.setAttribute('open', ''); } }
    $('sheet-body').scrollTop = 0;
    const first = d.querySelector('[aria-current="true"]');
    if (first) first.focus({ preventScroll: true });
    ui('on');
  }
  function closeSheet() {
    const d = $('sheet');
    if (!d || !d.open) return;
    if (typeof d.close === 'function') d.close(); else { d.removeAttribute('open'); onSheetClose(); }
  }
  // Closed by ×, a tap outside, Escape or a pick: the focus goes back to what opened the sheet
  function onSheetClose() {
    const to = opener && opener.isConnected ? opener : $(sheetKind === 'crate' ? 'lb-pack' : 'lb-gear');
    opener = null; sheetKind = '';
    if (to && lobbyOn()) to.focus({ preventScroll: true });
  }
  function drawSheet() {
    const body = $('sheet-body');
    if (!body) return;
    const top = body.scrollTop;
    keepFocus(body, () => { if (sheetKind === 'crate') drawCrate(body); else drawSettings(body); });
    body.scrollTop = top;
  }
  // The crate: the course's packs, the review boxes first. A row: the name, what is in it, how many stages are
  // cleared at the chosen difficulty and how many carry a "+"
  function drawCrate(body) {
    const c = cur.c;
    if (!c) { body.innerHTML = ''; return; }
    $('sheet-title').innerHTML = `<span lang="${c.lang}">${esc(c.name)}</span> · ${esc(T.lbPacks)}`;
    body.innerHTML = `<ul class="cr-list">${c.tracks.map(t => {
      const on = t === cur.t;
      let sub = '', right = '';
      if (!P.playable(t)) sub = `<span class="lb-tag">${esc(T.lbSoon)}</span>`;
      else if (t.kind === 'mine') sub = esc(T.lbWords(mineWords(c)));
      else {
        const list = stagesOf(c, t), n = list.length, words = P.count(c, t) || 0;
        const cleared = S.clearedCount(t.id, prefs.diff, n), plus = list.filter(sg => plusOn(t, sg.n)).length;
        sub = `${esc(T.lbStages(n))} · ${esc(T.lbWords(words))}`;
        right = `<span class="cr-rt"><span class="cr-cl${cleared ? ' some' : ''}">${esc(T.lbCleared(cleared, n))}</span><span class="cr-pl${plus ? ' some' : ''}"><span aria-hidden="true"><b class="mk plus">+</b> ${plus}/${n}</span><span class="sr">${esc(T.lbPlusOf(plus, n))}</span></span></span>`;
      }
      return `<li><button type="button" class="cr-row" data-track="${t.id}" data-k="t-${t.id}" aria-current="${on}"><span class="cr-tx"><b class="cr-nm">${esc(P.trackName(c, t))}</b><span class="cr-sub">${sub}</span></span>${right}</button></li>`;
    }).join('')}</ul>`;
  }
  function pickPack(id) {
    const x = P.find(id);
    closeSheet();
    if (!x || x.t === cur.t) return;
    ui('step', 0);
    setCue({ c: x.c, t: x.t, n: stageFor(x.c, x.t, 0) });
  }

  // The settings. Every stored field keeps its meaning (arcade-prefs): sound and music are switches, volM and
  // volS their levels; speed changes only the picture; offset is in ms (positive: taps land late)
  const HOW = [
    // a wide note on the left deck, coming down the road to the line
    '<svg viewBox="0 0 72 48" aria-hidden="true"><path d="M27 5H45L67 43H5Z" fill="none" stroke="var(--line)" stroke-width="1.5"/><path d="M31.5 5L20.5 43M36 5V43M40.5 5L51.5 43" stroke="var(--line)" stroke-width="1"/><path d="M7 39H65" stroke="var(--text)" stroke-width="2.5" stroke-linecap="round"/><rect x="17" y="22" width="18" height="6" rx="3" fill="var(--deck-a)"/></svg>',
    // the gate over four answers, the right one lit
    '<svg viewBox="0 0 72 48" aria-hidden="true"><rect x="5" y="7" width="62" height="6" rx="3" fill="var(--text)"/><path d="M5 22H67" stroke="var(--text-2)" stroke-width="1.5" stroke-linecap="round"/><rect x="5" y="28" width="13" height="14" rx="3" fill="none" stroke="var(--line)" stroke-width="1.5"/><rect x="21.3" y="28" width="13" height="14" rx="3" fill="none" stroke="var(--line)" stroke-width="1.5"/><rect x="37.7" y="28" width="13" height="14" rx="3" fill="var(--deck-b)"/><rect x="54" y="28" width="13" height="14" rx="3" fill="none" stroke="var(--line)" stroke-width="1.5"/></svg>',
    // the crowd meter, two thirds full
    `<svg viewBox="0 0 72 48" aria-hidden="true">${Array.from({ length: 10 }, (_, i) => `<rect x="${3 + i * 6.7}" y="17" width="4.7" height="14" rx="1.5" fill="${i < 7 ? 'var(--deck-a)' : 'var(--line)'}"/>`).join('')}</svg>`
  ];
  const THEME_NEED = { sunset: () => T.stNeedS, aurora: f => T.stNeedCombo(Math.min(f.combo, 100), 100), gold: () => T.stNeedPlus, ocean: () => T.stNeedPack, volt: f => T.stNeedDiffs(Math.min(f.diffs, 4)) };
  const kbd = keys => keys.map(k => `<kbd>${esc(k)}</kbd>`).join('');
  function drawSettings(body) {
    $('sheet-title').textContent = T.stTitle;
    const lv = S.levelOf(S.xp()), stats = S.stats(), feats = S.feats(), theme = S.theme(), best = grade(stats.grade);
    // (the soundcheck is waiting only while its coach step is still to play: once played, the note goes back)
    const checkOn = checkSet && !S.coach().tap;
    const sw = (k, on, title, sub) => `<label class="row st-sw"><span class="grow"><b>${esc(title)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</span><span class="switch"><input type="checkbox" data-set="${k}" data-k="${k}"${on ? ' checked' : ''}><i></i></span></label>`;
    // Off, low, mid, high: the switch and its level as one choice
    const vol = (k, on, level, title) => `<div class="st-vol"><b id="st-${k}">${esc(title)}</b><div class="st-chips" role="radiogroup" aria-labelledby="st-${k}">${T.stVol.map((name, i) => {
      const sel = i === 0 ? !on : on && level === i - 1;
      return `<button type="button" class="chip" role="radio" aria-checked="${sel}" data-vol="${k}" data-v="${i}" data-k="${k}-${i}">${esc(name)}</button>`;
    }).join('')}</div></div>`;
    // − value +: at an end the button is marked aria-disabled, not disabled, so the focus is not thrown off it
    const step = (k, text, less, more, lo, hi) => `<div class="st-step"><button type="button" class="chip" data-step="${k}" data-by="-1" data-k="${k}-less" aria-label="${esc(less)}"${lo ? ' aria-disabled="true"' : ''}>−</button><b class="num" aria-live="polite">${text}</b><button type="button" class="chip" data-step="${k}" data-by="1" data-k="${k}-more" aria-label="${esc(more)}"${hi ? ' aria-disabled="true"' : ''}>+</button></div>`;
    const got = S.THEMES.filter(x => x.unlocked(feats)).length;
    body.innerHTML = `
      <section class="st-me" aria-label="${esc(T.lbLevel(lv.L))}">
        <div class="st-lv"><b class="lb-lv-n">Lv.${lv.L}</b><span class="st-xp" role="progressbar" aria-label="${esc(T.lbLevel(lv.L))}" aria-valuemin="0" aria-valuemax="${lv.need}" aria-valuenow="${lv.into}"><i style="width:${Math.round(lv.into / lv.need * 100)}%"></i></span><span class="st-xpn num">${esc(T.stXp(lv.into, lv.need))}</span></div>
        <dl class="st-stats">
          <div><dt>${esc(T.stBest)}</dt><dd class="signal${best ? ` r-${best.rank}` : ''}"${best ? ` aria-label="${esc(gradeSay(best))}"` : ''}>${best ? gradeHtml(best) : '–'}</dd></div>
          <div><dt>${esc(T.stCombo)}</dt><dd class="num">${stats.combo || '–'}</dd></div>
          <div><dt>${esc(T.stNights)}</dt><dd class="num">${stats.streak || '–'}</dd></div>
        </dl>
      </section>
      <h3 class="label">${esc(T.stSound)}</h3>
      ${vol('music', prefs.music !== false, prefs.volM, T.stMusic)}
      ${vol('sound', prefs.sound !== false, prefs.volS, T.stPlay)}
      ${sw('phones', prefs.phones === true, T.stPhones, T.stPhonesHint)}
      <h3 class="label" id="st-speed">${esc(T.stSpeed)}</h3>
      <div role="group" aria-labelledby="st-speed">${step('speed', `×${prefs.speed.toFixed(1)}`, T.stSlower, T.stFaster, prefs.speed <= 0.5, prefs.speed >= 2)}</div>
      <p class="hint">${esc(T.stSpeedHint)}</p>
      <h3 class="label" id="st-timing">${esc(T.stTiming)}</h3>
      <div class="row" role="group" aria-labelledby="st-timing"><b class="grow">${esc(T.stOffset)}</b>${step('offset', `${prefs.offset > 0 ? '+' : prefs.offset < 0 ? '−' : ''}${Math.abs(prefs.offset)} ms`, '−10 ms', '+10 ms', prefs.offset <= -200, prefs.offset >= 200)}</div>
      <p class="hint">${esc(T.stOffsetHint)}</p>
      <div class="row st-check"><span class="grow hint" id="st-check-note" role="status">${esc(checkOn ? T.stCheckOn : T.stCheckHint)}</span><button type="button" class="btn" id="st-check" data-k="check">${esc(T.stCheck)}</button></div>
      <hr>
      ${sw('calm', !!prefs.calm, T.stCalm, T.stCalmHint)}
      <h3 class="label" id="st-life">${esc(T.stLife)}</h3>
      <div class="st-chips two" role="radiogroup" aria-labelledby="st-life">${[['go', T.stLifeGo], ['stop', T.stLifeStop]].map(([v, name]) =>
        `<button type="button" class="chip" role="radio" aria-checked="${prefs.life === v}" data-life="${v}" data-k="life-${v}">${esc(name)}</button>`).join('')}</div>
      <p class="hint">${esc(prefs.life === 'stop' ? T.stLifeStopHint : T.stLifeGoHint)}</p>
      <h3 class="label" id="st-themes">${esc(T.stThemes)} <span class="num">${got}/${S.THEMES.length}</span></h3>
      <div class="st-themes" role="group" aria-labelledby="st-themes">${S.THEMES.map(x => {
        const open = x.unlocked(feats), note = open ? T.stThemeOpen[x.id] : THEME_NEED[x.id] ? THEME_NEED[x.id](feats) : '';
        // (a locked theme stays focusable, so its note on how to win it can be read)
        return `<button type="button" class="st-theme t-${x.id}" data-theme-pick="${x.id}" data-k="th-${x.id}" aria-pressed="${theme === x.id}"${open ? '' : ' aria-disabled="true"'}><i class="st-sw3" aria-hidden="true"><i></i><i></i><i></i></i><span class="st-th-tx"><b>${esc(T.stThemeNames[x.id] || x.id)}</b><small>${open ? '' : `<span class="st-lock">${ICON.lock}<span class="sr">${esc(T.stLocked)}: </span></span>`}${esc(note || '')}</small></span></button>`;
      }).join('')}</div>
      <p class="hint">${esc(T.stThemeHint)}</p>
      <h3 class="label">${esc(T.stHow)}</h3>
      <ol class="st-how">${[T.stHow1, T.stHow2, T.stHow3].map((text, i) => `<li>${HOW[i]}<p>${esc(text)}</p></li>`).join('')}</ol>
      <table class="st-keys"><caption>${esc(T.stKeys)}</caption><tbody>
        <tr><th scope="row"><span>${kbd(['1', '2', '3', '4'])}</span><span>${kbd(['Q', 'W', 'E', 'R'])}</span><span>${kbd(['←', '↑', '↓', '→'])}</span></th><td>${esc(T.stKeyLanes)}</td></tr>
        <tr><th scope="row"><span>${kbd(['Shift'])}</span></th><td>${esc(T.stKeyFlick)}</td></tr>
        <tr><th scope="row"><span>${kbd(['Space'])}${kbd(['P'])}</span></th><td>${esc(T.stKeyPause)}</td></tr>
        <tr><th scope="row"><span>${kbd(['Esc'])}</span></th><td>${esc(T.stKeyQuit)}</td></tr>
        <tr><th scope="row"><span>${kbd(['↑', '↓'])}</span></th><td>${esc(T.stKeyStage)}</td></tr>
        <tr><th scope="row"><span>${kbd(['←', '→'])}</span></th><td>${esc(T.stKeyDiff)}</td></tr>
        <tr><th scope="row"><span>${kbd(['Enter'])}</span></th><td>${esc(T.stKeyPlay)}</td></tr>
      </tbody></table>
      <p class="st-build">BUILD ${esc(ARC.V)}</p>`;
  }
  const volumes = () => { try { if (ARC.audio && typeof ARC.audio.setVolumes === 'function') ARC.audio.setVolumes(); } catch (e) {} };
  function onSheetChange(e) {
    const el = e.target.closest('[data-set]');
    if (!el) return;
    const k = el.dataset.set, on = !!el.checked;
    if (k === 'calm') { prefs.calm = on; doc.body.classList.toggle('calm', ARC.quiet()); }
    else if (k === 'phones') prefs.phones = on;
    else return;
    ARC.savePrefs();
    if (k === 'phones') volumes();
    ui(on ? 'on' : 'off');
  }
  function onSheetClick(e) {
    const d = $('sheet'), el = e.target;
    // A tap on the dark around the sheet (the dialog itself is the only thing under it)
    if (el === d || el.closest('#sheet-x')) { ui('back'); closeSheet(); return; }
    const row = el.closest('[data-track]');
    if (row) { pickPack(row.dataset.track); return; }
    const v = el.closest('[data-vol]');
    if (v) {
      const music = v.dataset.vol === 'music', i = Number(v.dataset.v);
      if (music) { prefs.music = i > 0; if (i > 0) prefs.volM = i - 1; } else { prefs.sound = i > 0; if (i > 0) prefs.volS = i - 1; }
      ARC.savePrefs(); volumes(); drawSheet();
      ui(i > 0 ? 'on' : 'off');
      if (music) cuePreview();
      return;
    }
    const st = el.closest('[data-step]');
    if (st) {
      // (at its end a step button stays where it is, focus and all: it only stops answering)
      if (st.getAttribute('aria-disabled') === 'true') return;
      const by = Number(st.dataset.by);
      if (st.dataset.step === 'speed') prefs.speed = ARC.clamp(Math.round((prefs.speed + by * 0.1) * 10) / 10, 0.5, 2);
      else prefs.offset = ARC.clamp(prefs.offset + by * 10, -200, 200);
      ARC.savePrefs(); drawSheet(); ui('step', by > 0 ? 1 : 0);
      return;
    }
    const life = el.closest('[data-life]');
    if (life) { prefs.life = life.dataset.life === 'stop' ? 'stop' : 'go'; ARC.savePrefs(); drawSheet(); ui('step', 0); return; }
    const th = el.closest('[data-theme-pick]');
    if (th) {
      if (th.getAttribute('aria-disabled') === 'true') return;
      prefs.theme = th.dataset.themePick;
      ARC.savePrefs();
      doc.body.dataset.theme = S.theme();
      try { if (ARC.field && typeof ARC.field.theme === 'function') ARC.field.theme(); } catch (err) {}
      drawSheet(); ui('ok');
      // (the theme is also the timbre of the player's notes: the preview is cued again with it)
      cuePreview();
      return;
    }
    if (el.closest('#st-check')) {
      // The first coach step is played again before the next round: it measures the taps and proposes an offset
      S.setCoach('tap', false);
      checkSet = true;
      drawSheet(); ui('ok');
    }
  }

  // ---------- Input ----------
  function onClick(e) {
    const el = e.target;
    const sign = el.closest('[data-course]');
    if (sign) { pickCourse(sign.dataset.course); return; }
    if (el.closest('#lb-play')) { play('stage'); return; }
    if (el.closest('#lb-mix')) { play('mix'); return; }
    const rung = el.closest('[data-diff]');
    if (rung) { setDiff(rung.dataset.diff); return; }
    const row = el.closest('[data-n]');
    if (row) { cueStage(Number(row.dataset.n), 'tap'); return; }
    if (el.closest('#lb-pack')) { openSheet('crate'); return; }
    if (el.closest('#lb-lv')) { openSheet('settings'); return; }
    if (el.closest('#lb-gear')) { openSheet('settings'); return; }
    if (el.closest('#lb-dice')) { roll(); return; }
    if (el.closest('#lb-tn-go')) { playTonight(); return; }
    const box = el.closest('[data-box]');
    if (box && !box.disabled) { toggleBox(box.dataset.box); return; }
    const go = el.closest('#lb-learn');
    if (go) wentToLearn = go.dataset.back || '';
  }
  // Keys in the lobby: Up and Down move the cue through the set list, Left and Right change the difficulty
  // (on the signs they walk the signs, as tabs do), Enter starts when the focus is on nothing of its own
  function onKey(e) {
    if (e.altKey || e.ctrlKey || e.metaKey || !lobbyOn() || !here()) return;
    const sheet = $('sheet');
    if (sheet && sheet.open) return;
    const a = doc.activeElement, tag = a && a.tagName;
    if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
    const tab = a && a.closest ? a.closest('[role="tab"]') : null;
    if (tab && ['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) {
      const tabs = [...$('lb-signs').children], i = tabs.indexOf(tab);
      const to = e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : (i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
      tabs.forEach((b, k) => { b.tabIndex = k === to ? 0 : -1; });
      tabs[to].focus();
      e.preventDefault();
      return;
    }
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      if (!hasList()) return;
      e.preventDefault();
      const inList = a && a.closest ? a.closest('#lb-list') : null;
      if (cueStage(cur.n + (e.key === 'ArrowDown' ? 1 : -1), 'key') && inList) {
        const row = $('lb-list').querySelector(`[data-n="${cur.n}"]`);
        if (row) row.focus();
      }
      return;
    }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      if (!cue()) return;
      e.preventDefault();
      const i = DIFF_IDS.indexOf(prefs.diff), n = DIFF_IDS.length;
      setDiff(DIFF_IDS[(i + (e.key === 'ArrowRight' ? 1 : n - 1)) % n]);
      return;
    }
    if (e.key === 'Enter' && (!a || a === doc.body || a === $('lobby'))) { e.preventDefault(); play('stage'); }
  }

  // ---------- The interface ----------
  // view = { course, track, stage } | null: what to cue (a hash, the result's "back to the set list", a return
  // from the study app); null keeps the cue (the first time: where the lobby was left). opts.learned: the result
  // saw that stage's words learned in the study app (the browser's own Back brought it back), so the deck card says so
  function show(view, opts) {
    build();
    const from = doc.body.dataset.screen || '';
    ARC.screen('lobby');
    if (!shown) {
      // Back from learning a stage's words (the study apps link to #<pack>/<stage>): remembered for the deck card
      const ref = doc.referrer || '';
      if (view && view.track && view.stage && /\/(chinese\/study|sentences)\/[^#]*[?&]learn=1(&|$)/.test(ref)) fromStudy = S.back(view.track, view.stage);
    }
    if (opts && opts.learned && view && view.track && view.stage) fromStudy = S.back(view.track, view.stage);
    const q = resolve(view) || (cur.c ? null : resolve(initial()));
    if (q) setCue(q, { force: true });
    else {
      // null keeps the cue (after a mix or tonight's set, which are not the cued stage). Whatever was saved or
      // shown in between, the saved view and the address say what the deck shows
      const have = cur.t && cur.t.kind !== 'mine' ? P.loaded(cur.t) : null;
      if (have) readLearn(have);
      if (cur.t) { S.setLast({ c: cur.c.id, t: cur.t.id, s: hasList() ? cur.n : 0 }); writeHash(); }
      drawAll();
      cuePreview();
    }
    shown = true;
    if (!clock) clock = setInterval(tick, 1000);
    // Back from a round or its result: the cued track on screen, the focus on PLAY
    if (from && from !== 'lobby') {
      window.scrollTo(0, 0);
      const b = $('lb-play');
      if (b && !b.disabled) b.focus({ preventScroll: true });
    }
  }

  ARC.lobby = {
    show, cue, refresh,
    openSettings: () => openSheet('settings'),
    openCrate: () => { if (cur.c) openSheet('crate'); }
  };
})();
