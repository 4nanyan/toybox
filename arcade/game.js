// The round itself (arcade/index.html loads it after field.js): one stage played from its first bar to its END
// bar. This file owns the round's DOM (arcade/round.css), the frame loop, the input, the sorting and judging of
// taps, the words under the line, score, combo, crowd and pitch, the pause, the coach's two played steps and the
// `run` handed over at the end. field.js paints the road, deck.js plays the track.
//
// Rules it keeps:
// - One clock: the audio clock as the player hears it (ARC.audio.heard). The picture reads it through
//   ARC.deck.beat, a press is judged at the time of its event on that same clock, minus the player's offset.
// - No timers for the game: whatever happens "at beat X" happens in the frame in which the heard beat passes X.
// - A frame writes nothing to the DOM. The DOM changes per word only, and then by one class on .rd-deck: the
//   next question is written into a hidden twin of the prompt and the answer cells ahead of time (and its type
//   sizes measured there), so showing it is a class swap, not a layout.
(() => {
  'use strict';
  const ARC = window.ARC;
  const doc = typeof document !== 'undefined' ? document : null;
  const { prefs, T, $ } = ARC;

  // ---------- The numbers of the design (01-design sections 1, 2, 4) ----------
  const VALUE = { PERFECT: 1, GREAT: 0.8, GOOD: 0.5, MISS: 0 };
  // A word weighs four notes: the letter cannot be had without the words at any difficulty
  const GATE_W = 4;
  // Beats the answer stays up after a word: half a beat when right, longer when wrong (the right word is shown)
  const HOLD_OK = 0.5, HOLD_MISS = { EASY: 2, NORMAL: 1, HARD: 1, EXTREME: 1 };
  // The crowd: 0..100. No drain over time, so a player who knows every word always reaches the end
  const CROWD_START = 50, CROWD_HIT = { PERFECT: 1, GREAT: 0.7, GOOD: 0.4 };
  const CROWD_MISS = { EASY: 2, NORMAL: 4, HARD: 5, EXTREME: 6 }, CROWD_WORD = { EASY: 6, NORMAL: 10, HARD: 12, EXTREME: 14 };
  const CROWD_RIGHT = 5, CROWD_DROP = 10, CROWD_EMPTY = 1.5;
  const zoneOf = c => (c < 25 ? 0 : c < 50 ? 1 : c < 75 ? 2 : 3);
  // The deck fetches a bar a quarter of a second before its line: the zone is told three quarters of a beat
  // ahead (as deck.js's own simulated player does) and shown on the line
  const ZONE_LEAD = 0.75;
  // Pitch: decided a bar (and the scheduler's look-ahead) before a section starts
  const PITCH_LEAD = 4.5, PITCH_UP_ACC = 95, PITCH_DOWN_ACC = 80, PITCH_DOWN_CROWD = 25, PITCH_MAX = 2;
  // A FADE may be caught this long before and after the beat it bends on (seconds)
  const GRACE = 0.12;
  // A FLICK: the thumb's way up after the press, in CSS pixels (the demo's 30, which the owner played; no standard
  // exists); on a keyboard Shift is the slide, and a Shift up to 100 ms before the lane key counts too
  const FLICK_PX = 30, FLICK_EARLY = 0.1;
  const COMBO_CALLS = [50, 100, 200, 300, 500];
  // EASY's answer zone: the last beats before a word lands, where any tap is an answer (chart.js keeps them clear)
  const ZONE = ARC.chart.ANSWER_ZONE;
  const EPS = 1e-6;

  // ---------- Layout numbers (01-design 6.1; the heights themselves are in round.css) ----------
  const HUD_H = 44;
  // The canvases end 12 px under the judgement line; the prompt starts 14 px under it, so its label, which sits
  // on the box's top edge, clears the line's glow
  const LINE_GAP = 14, CANVAS_BELOW = 12, ROAD_MIN = 200;
  const SHRINK = [['--rd-pads', 24], ['--rd-prompt', 44], ['--rd-ans', 52]];
  // Type sizes tried, largest first: the meaning, the four answers (one size for all four), a line of plain text
  const Q_SIZES = [22, 19, 16, 14], A_SIZES = [30, 24, 19, 16, 14, 13], TEXT_SIZES = [19, 16, 14, 13], HINT_SIZES = [15, 14, 13];
  const A_LH = 1.12;   // line height of an answer (round.css: .rd-w)
  const LANDSCAPE = '(orientation: landscape) and (max-height: 500px) and (pointer: coarse)';
  // Keys by physical position, so AZERTY and QWERTZ play the same
  const KEYS = {
    Digit1: 0, Numpad1: 0, KeyQ: 0, ArrowLeft: 0, Digit2: 1, Numpad2: 1, KeyW: 1, ArrowUp: 1,
    Digit3: 2, Numpad3: 2, KeyE: 2, ArrowDown: 2, Digit4: 3, Numpad4: 3, KeyR: 3, ArrowRight: 3
  };

  // ---------- State ----------
  const el = {};
  const L = { ok: false, sig: '', w: 0, left: 0, top: 0, lineY: 0, hudTop: 0, lineClient: 0, qh: 60, ah: 60, readH: 16, pw: 0, ph: 0, lk: 1, padMask: -1 };
  let R = null;            // the session being played: a coach step or the round
  let seq = 0;             // every start and every leave takes a new number: what was awaited for an old one is dropped
  let raf = 0, manual = false, LOG = null;
  let faces = null, face = 0, dropCoach = null, dropLoad = null;
  // What is being started or played: { c, t, mode, stage, tonight } (the lobby is told where to come back to)
  let plan = null;
  // Presses: up to ten pointers (the lane each was pressed in, the column it is over now) and the lane keys
  const PTR = 10, ptrId = new Int32Array(PTR).fill(-1), ptrLane = new Int8Array(PTR), ptrCol = new Int8Array(PTR);
  // Flicks pressed and not yet slid: one a thumb. note: its index (-1: none); ptr: the pointer (-1: a key); y0: where the
  // press landed; t, off: the press's time and offset (a flick is graded on its press)
  const ARM = [0, 1].map(() => ({ note: -1, lane: 0, ptr: -1, y0: 0, t: 0, off: 0 }));
  let shiftAt = -1;
  const keyDown = new Uint8Array(4), PADS = new Uint8Array(4);
  let keys = {};
  // What the field shows while no session is on: an empty road
  const IDLE = { beat: -1, now: -1, ns: null, nt: null, gs: null, chosen: -1, end: 0, pads: PADS, score: 0, combo: 0, rank: '', mark: '', crowd: CROWD_START,
    tape: null, word: 0, words: 0, failed: 0, paused: 1, count: 0 };
  const FXO = { lane: 0, deck: 0, wide: false, grade: '', early: false, ok: false, drop: false, n: 0, step: 0, bpm: 0, fc: false };

  const shown = () => !!el.root && !el.root.hidden;
  const media = q => !!(window.matchMedia && window.matchMedia(q).matches);
  const off = () => prefs.offset / 1000;
  // The time of a press on the judging clock. An event carries the time the finger landed, which can be a frame
  // older than the time its handler runs
  const stamp = e => {
    const now = performance.now(), ts = e ? e.timeStamp : 0;
    // (a browser whose event times are not on the performance clock: the time the handler runs is the best there is)
    return ARC.audio.heard(ts > 0 && ts <= now + 1 && now - ts < 1000 ? ts : now) - off();
  };
  // (tests only: every judgement in the order it was made, with the crowd as it left it)
  const log = (k, id, grade, o) => { if (LOG) LOG.push({ k, id, grade, off: Number.isFinite(o) ? Math.round(o * 1e6) / 1e3 : null, beat: R.v.beat, crowd: R.crowd, combo: R.combo, score: R.score }); };

  // ---------- The DOM (built once, on the first round) ----------
  const X_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  const P_SVG = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
  function build() {
    if (el.root) return;
    const root = $('round'), e = ARC.esc;
    const lanes = [0, 1, 2, 3];
    const stepper = (k, name, less, more) => `<div class="row rd-step" role="group" aria-label="${e(name)}"><span class="grow">${e(name)}</span>
        <button type="button" class="chip" data-k="${k}" data-d="-1" aria-label="${e(less)}">−</button>
        <output class="rd-val num" id="rd-v-${k}" aria-live="polite"></output>
        <button type="button" class="chip" data-k="${k}" data-d="1" aria-label="${e(more)}">+</button></div>`;
    root.innerHTML = `<div class="rd-col" id="rd-col">
      <h1 class="sr" id="rd-h1"></h1>
      <canvas class="rd-road" id="rd-road" aria-hidden="true"></canvas>
      <canvas class="rd-fx" id="rd-fx" aria-hidden="true"></canvas>
      <div class="rd-hud" id="rd-hud">
        <button type="button" class="icon-btn" id="rd-quit" aria-label="${e(T.gmQuit)}">${X_SVG}</button>
        <button type="button" class="icon-btn" id="rd-pause" aria-label="${e(T.gmPause)}">${P_SVG}</button>
      </div>
      <div class="rd-deck f-a s-idle" id="rd-deck">
        <div class="rd-prompt" id="rd-prompt">
          <span class="rd-label" id="rd-label"><span class="rd-lb fa"></span><span class="rd-lb fb"></span><span class="rd-grade signal" aria-hidden="true"></span></span>
          <div class="rd-q fa" id="rd-q"></div>
          <div class="rd-q fb" id="rd-q-b"></div>
        </div>
        <div class="rd-answers" id="rd-answers">${lanes.map(i => `<div class="rd-ans" data-lane="${i}">
          <span class="rd-face fa"><span class="rd-w"></span><span class="rd-read"></span></span>
          <span class="rd-face fb"><span class="rd-w"></span><span class="rd-read"></span></span></div>`).join('')}</div>
        <div class="rd-pads" id="rd-pads">${lanes.map(i => `<button type="button" class="rd-pad" data-lane="${i}" tabindex="-1"><kbd aria-hidden="true">${i + 1}</kbd></button>`).join('')}
          <canvas class="rd-lights" id="rd-lights" aria-hidden="true"></canvas></div>
      </div>
      <div class="rd-status sr" id="rd-status" role="status"></div>
      <div class="rd-pausep" id="rd-pausep" hidden role="dialog" aria-modal="true" aria-labelledby="rd-pz-title">
        <div class="rd-pz">
          <h2 class="rd-pz-title signal" id="rd-pz-title">PAUSED</h2>
          <p class="rd-rotate">${e(T.gmRotate)}</p>
          <button type="button" class="btn btn-primary btn-big" id="rd-resume">${e(T.gmResume)}</button>
          ${stepper('speed', T.gmSpeed, T.gmSlower, T.gmFaster)}
          ${stepper('music', T.gmMusic, T.gmQuieter, T.gmLouder)}
          ${stepper('sound', T.gmSound, T.gmQuieter, T.gmLouder)}
          <button type="button" class="btn btn-ghost" id="rd-leave">${e(T.gmLeave)}</button>
        </div>
      </div>
      <div class="rd-coach" id="rd-coach" hidden>
        <p class="rd-coach-t" id="rd-coach-t" role="status"></p>
        <div class="rd-coach-b">
          <button type="button" class="btn" id="rd-coach-no">${e(T.gmNo)}</button>
          <button type="button" class="btn btn-primary" id="rd-coach-yes">${e(T.gmApply)}</button>
          <button type="button" class="btn" id="rd-skip">${e(T.gmSkip)}</button>
        </div>
      </div>
    </div>`;
    Object.assign(el, { root, h1: $('rd-h1'), col: $('rd-col'), road: $('rd-road'), fx: $('rd-fx'), hud: $('rd-hud'), deck: $('rd-deck'), prompt: $('rd-prompt'),
      answers: $('rd-answers'), pads: $('rd-pads'), lights: $('rd-lights'), status: $('rd-status'), pausep: $('rd-pausep'), resume: $('rd-resume'),
      coach: $('rd-coach'), coachT: $('rd-coach-t'), padEls: [...root.querySelectorAll('.rd-pad')] });
    el.lx = el.lights.getContext('2d');
    const cells = [...root.querySelectorAll('.rd-ans')];
    faces = ['fa', 'fb'].map(cls => ({
      cls, lb: root.querySelector('.rd-lb.' + cls), q: root.querySelector('.rd-q.' + cls),
      f: cells.map(c => c.querySelector('.rd-face.' + cls)), w: cells.map(c => c.querySelector('.' + cls + ' .rd-w')), r: cells.map(c => c.querySelector('.' + cls + ' .rd-read')),
      card: null
    }));
    ARC.field.mount(el.road, el.fx);
    bind();
  }

  // What the round measures of its own layout (on a resize or a turn, never in a frame) and tells the field.
  // Browsers also send "resize" when nothing of the round has moved (a phone's bars, a touch in an emulated
  // phone): the boxes are read, and only when one of them has changed is anything written or drawn again
  const boxes = () => {
    const c = el.col.getBoundingClientRect(), p = el.prompt.getBoundingClientRect();
    return [c.width, c.left, c.top, c.height, p.top, p.height, el.hud.getBoundingClientRect().top, el.pads.getBoundingClientRect().height, window.devicePixelRatio || 1].join('|');
  };
  function layout() {
    if (!el.root || !shown()) return;
    if (L.ok && L.sig === boxes()) return;
    // The road keeps its room on a very short screen: the pads, a thumb rest without text, give theirs up first,
    // then the prompt and the answers a little (round.css sets the three heights; these are its last resort)
    for (const name of SHRINK) el.col.style.removeProperty(name[0]);
    let cr = el.col.getBoundingClientRect(), pr = el.prompt.getBoundingClientRect();
    if (!(cr.width >= 120)) return;
    const hudTop = Math.round(el.hud.getBoundingClientRect().top - cr.top);
    let short = ROAD_MIN - (pr.top - cr.top - LINE_GAP - hudTop - HUD_H);
    if (short > 0) {
      const now = [el.pads, el.prompt, el.answers].map(e => e.getBoundingClientRect().height);
      SHRINK.forEach(([name, min], i) => {
        const take = Math.min(short, Math.max(0, now[i] - min));
        if (take > 0) { el.col.style.setProperty(name, `${Math.floor(now[i] - take)}px`); short -= take; }
      });
      cr = el.col.getBoundingClientRect(); pr = el.prompt.getBoundingClientRect();
    }
    const lineY = Math.round(pr.top - cr.top) - LINE_GAP, h = lineY + CANVAS_BELOW;
    el.road.style.height = el.fx.style.height = `${h}px`;
    Object.assign(L, { ok: true, w: cr.width, left: cr.left, top: cr.top, lineY, hudTop, lineClient: cr.top + lineY });
    ARC.field.layout({ w: cr.width, h, lineY, hudTop, hudH: HUD_H, dpr: window.devicePixelRatio || 1, left: cr.left });
    // The room a meaning and an answer have (for the text fit)
    const cs = getComputedStyle(el.prompt);
    L.qh = el.prompt.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    L.ah = faces[0].f[0].clientHeight;
    // The pad lights: one small canvas over the four pads
    const gr = el.pads.getBoundingClientRect();
    L.pw = gr.width; L.ph = gr.height; L.lk = Math.min(2, window.devicePixelRatio || 1);
    el.lights.width = Math.round(L.pw * L.lk); el.lights.height = Math.round(L.ph * L.lk);
    padColours();
    L.padMask = -1;
    // Text on screen was fitted to the old width
    faces.forEach(F => { if (F.card) fit(F, F.card); });
    L.sig = boxes();
    if (R) { drawPads(); ARC.field.frame(R.v); }
  }
  function padColours() {
    const cs = getComputedStyle(doc.body), x = el.lx;
    L.padCol = ['--deck-a', '--deck-b'].map((n, i) => { const s = cs.getPropertyValue(n).trim(); return /^#[0-9a-f]{6}$/i.test(s) ? s : i ? '#ff3d9a' : '#22e3ff'; });
    L.padGrad = L.padCol.map(c => { const g = x.createLinearGradient(0, 0, 0, Math.max(1, L.ph)); g.addColorStop(0, c + 'b0'); g.addColorStop(0.75, c + '18'); g.addColorStop(1, c + '00'); return g; });
  }
  // The light of a pressed pad, on its own canvas: drawn when a press begins or ends, never a DOM write
  function drawPads() {
    const p = R ? R.v.pads : PADS, mask = p[0] | p[1] << 1 | p[2] << 2 | p[3] << 3;
    if (mask === L.padMask || !L.ok) return;
    L.padMask = mask;
    const x = el.lx, k = L.lk, lw = L.pw / 4;
    x.setTransform(k, 0, 0, k, 0, 0);
    x.clearRect(0, 0, L.pw, L.ph);
    for (let i = 0; i < 4; i++) {
      if (!p[i]) continue;
      const l = i * lw + 2, w = lw - 4, r = 14, d = i < 2 ? 0 : 1;
      x.beginPath(); x.moveTo(l + r, 0); x.arcTo(l + w, 0, l + w, L.ph, r); x.arcTo(l + w, L.ph, l, L.ph, r); x.arcTo(l, L.ph, l, 0, r); x.arcTo(l, 0, l + w, 0, r); x.closePath();
      x.fillStyle = L.padGrad[d]; x.fill();
      x.fillStyle = '#ffffff'; x.fillRect(l + r, 0, w - 2 * r, 2);
    }
  }

  // ---------- The words: two faces, one shown ----------
  // What a face holds: a card of ARC.packs (label, html, lang, opts, optLang, read, readLang, lane) or a line of
  // text ({ text: true, label, html }) or a coach question ({ hint } beside the digit)
  const setLang = (node, lang) => { if (lang) node.setAttribute('lang', lang); else node.removeAttribute('lang'); };
  function write(F, c) {
    F.card = c;
    F.lb.textContent = c.label || '';
    F.q.className = `rd-q ${F.cls}${c.hint ? ' duo' : c.text ? ' txt' : ''}`;
    setLang(F.q, c.text || c.hint ? '' : c.lang);
    // (card.html is escaped by packs.js; the texts of this file are escaped here)
    F.q.innerHTML = c.hint ? `<b class="rd-cq">${c.html}</b><span class="rd-ct">${ARC.esc(c.hint)}</span>` : c.html || '';
    for (let i = 0; i < 4; i++) {
      const o = c.opts ? c.opts[i] : '', rd = c.opts && i === c.lane && c.read ? String(c.read) : '';
      F.w[i].textContent = o == null ? '' : String(o);
      setLang(F.w[i], c.opts ? c.optLang || c.lang : '');
      F.r[i].textContent = rd;
      setLang(F.r[i], rd ? c.readLang : '');
      // Every cell keeps the reading's line free when the card has a reading, so nothing moves when it shows.
      // (new: in a hand, the place whose word has just changed; it comes in as the face is shown)
      F.f[i].className = `rd-face ${F.cls}${c.opts && c.read ? ' rd' : ''}${c.fresh && c.fresh.includes(i) ? ' new' : ''}`;
    }
    fit(F, c);
  }
  // The type sizes of a face, by measuring the real boxes: every write is done before the first read, then one
  // layout per size tried. While measuring, a word may not be broken inside (class m): a size "fits" when whole
  // words fit; if none does, the smallest size breaks anywhere and the box clips (the last net)
  function fit(F, c) {
    if (!L.ok) return;
    const q = F.q, qs = c.hint ? HINT_SIZES : c.text ? TEXT_SIZES : Q_SIZES;
    el.deck.classList.add(F.cls === 'fa' ? 'ma' : 'mb');
    let size = qs[qs.length - 1];
    for (const s of qs) {
      q.style.fontSize = `${s}px`;
      if (q.offsetHeight <= L.qh + 0.5 && q.scrollWidth <= q.clientWidth + 1) { size = s; break; }
    }
    q.style.fontSize = `${size}px`;
    if (c.opts) {
      // At most two lines; three for long phrases in a script with spaces (Latin, Korean). A phrase too long for
      // that at any size (32 characters in a 66 px cell of a small phone) takes the lines the cell has at 14 or
      // 13 px rather than being cut
      const long = o => !!o && o.length > 14 && /\s/.test(o);
      const lines = c.opts.some(long) ? 3 : 2;
      const room = L.ah - (c.read ? L.readH : 0);
      const one = (i, s, max) => { const w = F.w[i]; w.style.fontSize = `${s}px`; return !(w.scrollWidth > w.clientWidth + 1 || w.offsetHeight > Math.min(room, max * s * A_LH) + 1); };
      const fits = (s, max) => {
        for (let i = 0; i < 4; i++) F.w[i].style.fontSize = `${s}px`;
        for (let i = 0; i < 4; i++) if (!one(i, s, max)) return false;
        return true;
      };
      if (c.hand) {
        // A hand: each word at its own size, so the three that stay never change size when the fourth is new
        for (let i = 0; i < 4; i++) {
          const max = long(c.opts[i]) ? 3 : 2;
          const sz = A_SIZES.find(s => one(i, s, max)) || [14, 13].find(s => one(i, s, 9)) || A_SIZES[A_SIZES.length - 1];
          F.w[i].style.fontSize = `${sz}px`;
        }
      } else {
        size = A_SIZES.find(s => fits(s, lines)) || [14, 13].find(s => fits(s, 9)) || A_SIZES[A_SIZES.length - 1];
        for (let i = 0; i < 4; i++) F.w[i].style.fontSize = `${size}px`;
      }
    }
    el.deck.classList.remove('ma', 'mb');
  }
  // The one class that says what is under the line: which face, the state of the word, the lanes that are lit
  //   state: idle | text | ask | armed (EASY: the answer zone is open) | ok | miss
  function setDeck(state, o) {
    // (hd: the answers are a hand, they stay from word to word: round.css keeps them lit between words)
    let c = `rd-deck f-${face ? 'b' : 'a'} s-${state}${R && R.o.hand ? ' hd' : ''}`;
    if (o) {
      if (o.chosen >= 0) c += ` c${o.chosen}`;
      if (o.right >= 0) c += ` r${o.right}`;
      if (o.wrong >= 0) c += ` x${o.wrong}`;
      if (o.grade) c += ` g-${o.grade}`;
    }
    el.deck.className = c;
  }
  // A line of text in the prompt, at once (loading, a coach line, a hint)
  function showText(label, text) {
    const F = faces[face ? 0 : 1];
    write(F, { text: true, label, html: ARC.esc(text || '') });
    face = face ? 0 : 1;
    setDeck('text');
    labelPads(null);
  }
  function labelPads(c) {
    for (let i = 0; i < 4; i++) {
      const name = c && c.opts && c.opts[i] != null ? String(c.opts[i]) : String(i + 1);
      el.padEls[i].setAttribute('aria-label', name);
      setLang(el.padEls[i], c && c.opts ? c.optLang || c.lang : '');
    }
  }
  // The card of gate k into the hidden face
  function prep(k) {
    const r = R;
    if (!r || k >= r.gates.length || r.prepped >= k) return;
    const c = r.cards[k] = r.o.deal(k);
    if (!c) { r.prepped = k; return; }
    write(faces[face ? 0 : 1], c);
    r.prepped = k;
  }
  // After a swap, outside the frame: the pads are named after the answers now on screen (for a screen reader)
  // and the next card is written into the face that has just been hidden
  function after(r) {
    if (r !== R || !r.afterDue) return;
    r.afterDue = false;
    labelPads(r.cards[r.shown] || null);
    prep(r.shown + 1);
  }
  // The next word comes on: one class swap
  function showNext() {
    const r = R, k = r.shown + 1;
    r.showAt = Infinity;
    if (r.afterDue) after(r);
    if (k >= r.gates.length) { if (r.gates.length) setDeck('idle'); return; }
    prep(k);
    if (!r.cards[k]) return;
    face = face ? 0 : 1;
    r.shown = k; r.v.word = k + 1;
    setDeck('ask');
    r.afterDue = true;
    if (manual) after(r); else setTimeout(after, 0, r);
  }

  // ---------- A session: a coach step or the round ----------
  // o: { song, chart, deal(k) -> card, coach: '' | 'tap' | 'word', meta: the round's own facts | null, hand: the
  // answers stay on the pads from word to word (packs.js) }
  function makeSession(o) {
    const chart = o.chart, N = chart.notes.length, G = chart.gates.length, diff = chart.diff;
    return {
      o, song: o.song, chart, notes: chart.notes, gates: chart.gates, diff, easy: diff === 'EASY', coach: o.coach || '',
      winP: chart.win[0] / 1000, winG: chart.win[1] / 1000, winD: chart.win[2] / 1000,
      // The view the field draws: the same object every frame
      v: { beat: -1, now: 0, ns: new Uint8Array(N), nt: new Float32Array(N), gs: new Uint8Array(G), chosen: -1, end: 0, pads: PADS,
        score: 0, combo: 0, rank: '', mark: '', crowd: CROWD_START, tape: new Uint8Array(G), word: 0, words: G, failed: 0, paused: 0, count: 0 },
      ni: 0, gi: 0,
      // Up to two long notes are held at once (a pair, one per thumb)
      hold: [{ id: -1, lane: 0, seg: 0, free: false }, { id: -1, lane: 0, seg: 0, free: false }],
      cards: [], shown: -1, prepped: -1, showAt: Infinity, afterDue: false, zoneOn: false, chosen: -1, choiceOff: 0, armed: null,
      counts: { PERFECT: 0, GREAT: 0, GOOD: 0, MISS: 0 }, judged: 0, sumW: 0, sumWG: 0, sumWS: 0, combo: 0, maxCombo: 0, score: 0, acc: 0,
      crowd: CROWD_START, zone: 2, zoneNext: 2, zoneBeat: 4 - ZONE_LEAD, barBeat: 4, secI: 0, failed: false,
      wRight: 0, asked: [], offN: 0, offSum: 0, offSq: 0, empty: 0,
      // Pitch: section boundaries still to come (the first one closes the intro, which decides nothing)
      bounds: o.coach || o.song.mix ? [] : o.song.form.slice(2).map(s => s.bar * 4), bi: 0, pitch: 0, pitchFx: -1, secW: 0, secWG: 0, secMiss: 0,
      texts: null, textI: 0,
      live: false, paused: false, resuming: false, tok: 0, over: false, done: false, modal: false, finishAt: Infinity, hadSound: false, onEnd: null
    };
  }
  function install(r) {
    R = r;
    clearInput();
    faces.forEach(F => { F.card = null; });
    el.status.textContent = '';
    // (the round's one heading, for screen readers: the pack and the stage)
    const m = r.o.meta;
    el.h1.textContent = m && m.c && m.t ? [ARC.packs.trackName(m.c, m.t, true), m.stageName].filter(Boolean).join(' · ') : '';
    el.col.classList.remove('pz');
    panel(false);
    ARC.field.reset({ chart: r.chart, song: r.song, speed: prefs.speed, calm: ARC.quiet() });
    ARC.field.section(r.song.form[0].kind);
    ARC.field.zone(r.zone);
    L.padMask = -1;
    kick();
  }

  // ---------- The loop ----------
  function kick() { if (!raf && !manual && R) raf = requestAnimationFrame(frame); }
  function frame(ts) {
    raf = 0;
    if (!R) return;
    step(ts);
    // (under the pause panel nothing moves: the loop rests until the count)
    if (R && !(R.paused && !R.resuming)) kick();
  }
  function step(ts) {
    const r = R, v = r.v;
    v.now = ts;
    if (r.live && !r.paused) {
      ARC.deck.pump();
      const beat = ARC.deck.beat(ts);
      advance(beat, ARC.audio.heard(ts) - off());
      v.beat = beat;
    } else if (r.resuming) {
      // The count on the four kick ticks of the resume: 3, 2, 1, and the fourth tick is the go
      const c = ARC.deck.counting ? ARC.deck.counting(ts) : -1;
      v.count = c < 0 ? 0 : c < 1 ? 3 : c < 2 ? 2 : c < 3 ? 1 : 0;
    }
    if (R !== r) return;
    drawPads();
    ARC.field.frame(v);
  }

  // Everything that happens by itself, in the frame in which its time passes. beat: the beat heard now (what the
  // player sees and the track does); tj: the judging clock, seconds (heard time minus the player's offset)
  function advance(beat, tj) {
    const r = R, D = ARC.deck, v = r.v, notes = r.notes, gates = r.gates, G = gates.length;

    // Lines of the coach, by the beat
    while (r.texts && r.textI < r.texts.length && beat >= r.texts[r.textI].beat) { const x = r.texts[r.textI++]; if (!r.gates.length) showText(T.gmCheck, T[x.key] || ''); }
    // The next word, when the hold of the one before ends
    if (beat >= r.showAt) showNext();
    // EASY: the answer zone opens and the four cells show it
    if (r.easy && !r.zoneOn && r.gi < G && r.shown >= r.gi && beat >= gates[r.gi].beat - ZONE) {
      r.zoneOn = true;
      if (r.chosen < 0) setDeck('armed');
    }
    // The crowd's zone, read once per bar: told to the deck just ahead of the bar line, shown on it
    while (beat >= r.zoneBeat) { r.zoneNext = zoneOf(r.crowd); D.zone(r.zoneNext); r.zoneBeat += 4; }
    while (beat >= r.barBeat) {
      if (r.zoneNext !== r.zone) { r.zone = r.zoneNext; ARC.field.zone(r.zone); }
      const form = r.song.form;
      while (r.secI + 1 < form.length && r.barBeat >= form[r.secI + 1].bar * 4) ARC.field.section(form[++r.secI].kind);
      if (r.pitchFx >= 0 && r.barBeat >= r.pitchFx) { FXO.step = r.pitch; FXO.bpm = D.bpm(r.pitchFx + 0.01); ARC.field.fx('pitch', FXO); r.pitchFx = -1; }
      r.barBeat += 4;
    }
    if (r.bi < r.bounds.length && beat >= r.bounds[r.bi] - PITCH_LEAD) decidePitch(r.bounds[r.bi++]);

    // The word at the line. EASY: a choice standing as it lands is the answer. No answer by the end of the
    // GOOD window: MISS
    while (r.gi < G) {
      const gt = D.timeOf(gates[r.gi].beat);
      if (tj < gt) break;
      // (after a stalled stretch: a word nobody saw is still asked, and missed, so every word is asked once)
      if (r.shown < r.gi) showNext();
      if (r.easy && r.chosen >= 0) { land(r.gi); continue; }
      if (tj <= gt + r.winD) break;
      gateDone(r.gi, -1, 'MISS', 0, NaN);
    }
    // Notes whose window has closed
    for (let i = r.ni; i < notes.length; i++) {
      if (tj <= D.timeOf(notes[i].beat) + r.winD) break;
      if (v.ns[i] === 0) missNote(i, beat);
    }
    while (r.ni < notes.length && v.ns[r.ni] !== 0) r.ni++;
    // Long notes in the hand
    for (let k = 0; k < 2; k++) {
      const h = r.hold[k];
      if (h.id < 0) continue;
      const n = notes[h.id], endT = D.timeOf(n.beat + n.len);
      if (tj >= endT) { endLong(h, true, beat); continue; }
      if (n.type === 'fade' && !h.free) follow(h, n, tj, endT, beat);
    }
    if (beat >= r.finishAt) { r.finishAt = Infinity; if (r.onEnd) r.onEnd(r); }
  }

  // ---------- Judging ----------
  const gradeOf = (r, a) => (a <= r.winP + EPS ? 'PERFECT' : a <= r.winG + EPS ? 'GREAT' : 'GOOD');
  // The score follows the timing inside a grade: 1.0 in the inner half of PERFECT falling to 0.9 at its edge,
  // 0.9 to 0.7 across GREAT, 0.7 to 0.4 across GOOD
  function exact(r, a) {
    const p = r.winP, g = r.winG, d = r.winD;
    if (a <= p / 2) return 1;
    if (a <= p) return 1 - 0.1 * (a - p / 2) / (p / 2);
    if (a <= g) return 0.9 - 0.2 * (a - p) / (g - p);
    return 0.7 - 0.3 * Math.min(1, (a - g) / (d - g));
  }
  // One judgement: counts, accuracy, combo, score, the live grade
  function judge(w, grade, s) {
    const r = R, v = r.v, g = VALUE[grade];
    r.counts[grade]++; r.judged++;
    r.sumW += w; r.sumWG += w * g; r.sumWS += w * s;
    r.secW += w; r.secWG += w * g;
    if (grade === 'MISS') { r.secMiss++; r.combo = 0; } else {
      if (++r.combo > r.maxCombo) r.maxCombo = r.combo;
      if (COMBO_CALLS.includes(r.combo)) { FXO.n = r.combo; ARC.field.fx('combo', FXO); }
    }
    // Out of 1,000,000 on every chart: 900,000 for the timing of what was played, 100,000 for the longest combo
    r.score = Math.round(900000 * r.sumWS / r.chart.weight) + Math.round(100000 * r.maxCombo / r.chart.judgements);
    r.acc = Math.round(100 * r.sumWG / r.sumW);
    v.score = r.score; v.combo = r.combo;
    v.rank = r.failed ? 'F' : ARC.save.rankOf(r.acc);
  }
  function crowd(d) {
    const r = R;
    r.crowd = ARC.clamp(r.crowd + d, 0, 100);
    r.v.crowd = r.crowd;
    // EASY cannot fail: it is where the words are judged, so the whole stage is always played
    if (r.crowd <= 0 && !r.easy && !r.failed && !r.coach) fail();
  }
  function fail() {
    const r = R;
    r.failed = true; r.v.failed = 1; r.v.rank = 'F';
    ARC.deck.fail();
    ARC.field.fx('fail', FXO);
    // "End the run" in the settings: the result comes once the record has stopped turning
    if (prefs.life === 'stop') { r.over = true; r.finishAt = r.v.beat + 2; }
  }
  function timing(o) { const r = R; r.offN++; r.offSum += o; r.offSq += o * o; }

  // Sorting a tap. The table (spec 50), top to bottom:
  //   1. paused, over, a coach question on screen     -> ignored
  //   2. a gate is answerable now                     -> the tap is an ANSWER, whatever its lane
  //        EASY:    inside its answer zone (from 2 beats before the landing to the end of its GOOD window);
  //                 before the landing the tap is only a choice and a later tap moves it
  //        NORMAL+: inside its GOOD window; the first tap is the answer. Above EASY the notes run into a word
  //                 (chart.js: the last one half a beat before the gate), so the two windows can overlap: a press
  //                 BEFORE the gate's beat is the note's when a note of its lane is still open and nearer to the
  //                 press than the gate is; from the gate's beat on, the word comes first
  //   3. else the earliest unjudged note in that lane (WIDE: in that deck; END: any lane) whose GOOD window
  //      holds the tap                                 -> a HIT; a FLICK is only pressed (armed): it is hit when
  //      the thumb slides up FLICK_PX before its window closes, graded on the press; never slid, it is a MISS
  //   4. else an EMPTY tap (EASY: nothing at all; NORMAL+: the combo breaks and the crowd loses 1.5; a press in
  //      a lane a held FADE passes through is its next lane being caught, not an empty tap)
  // On EASY 2 and 3 never meet: chart.js keeps every note's window clear of the answer zone.
  // Pure: it decides and changes nothing. t: the tap's time on the judging clock (seconds)
  const SORT = { kind: 'ignored', gate: -1, note: -1, off: 0 };
  function sortTap(lane, t) {
    const S = SORT, r = R;
    S.kind = 'ignored'; S.gate = -1; S.note = -1; S.off = 0;
    if (!r || !r.live || r.paused || r.over || r.modal) return S;                       // 1
    const D = ARC.deck, lim = r.winD + EPS, deck = lane < 2 ? 0 : 1;
    let gate = false, go = 0;
    if (r.gi < r.gates.length && r.shown >= r.gi) {                                     // 2
      const g = r.gates[r.gi];
      go = t - D.timeOf(g.beat);
      gate = (r.easy ? t >= D.timeOf(g.beat - ZONE) : go >= -lim) && go <= lim;
      if (gate && (r.easy || go >= 0)) { S.kind = 'answer'; S.gate = r.gi; S.off = go; return S; }
    }
    for (let i = r.ni; i < r.notes.length; i++) {                                       // 3
      const n = r.notes[i], o = t - D.timeOf(n.beat);
      if (o < -lim) break;
      if (o > lim || r.v.ns[i] !== 0) continue;
      if (n.type === 'end' || (n.type === 'wide' ? n.deck === deck : n.lane === lane)) {
        // (early for the gate, and a note of this lane is open: the nearer of the two takes the press)
        if (gate && Math.abs(o) >= -go) break;
        S.kind = n.type === 'flick' ? 'flick' : 'hit'; S.note = i; S.off = o; return S;
      }
    }
    if (gate) { S.kind = 'answer'; S.gate = r.gi; S.off = go; return S; }
    for (let k = 0; k < 2; k++) {                                                       // 4
      const h = r.hold[k], n = h.id >= 0 ? r.notes[h.id] : null;
      if (n && n.path && n.path.includes(lane)) return S;
    }
    S.kind = 'empty';
    return S;
  }
  // src: where the press came from: { ptr, y } a pointer, { key: 1 } a key (or a test), { plain: 1 } a pad pressed
  // without a pointer (a screen reader, a switch: no slide is possible, so the press is the flick)
  function tap(lane, t, src) {
    const S = sortTap(lane, t), kind = S.kind;
    if (kind === 'answer') return answer(S.gate, lane, t, S.off);
    if (kind === 'hit') hitNote(S.note, lane, t, S.off);
    else if (kind === 'flick') arm(S.note, lane, t, S.off, src || NOSRC);
    else if (kind === 'empty') emptyTap(lane);
    return kind;
  }
  const NOSRC = { key: 1 };
  function arm(i, lane, t, o, src) {
    if (src.plain || (src.key && shiftAt >= 0 && t - shiftAt <= FLICK_EARLY && t >= shiftAt)) { shiftAt = -1; hitNote(i, lane, t, o); return; }
    const a = ARM[ARM[0].note < 0 || ARM[0].note === i ? 0 : 1];
    a.note = i; a.lane = lane; a.ptr = src.ptr == null ? -1 : src.ptr; a.y0 = src.y || 0; a.t = t; a.off = o;
  }
  // The slide (or Shift) of an armed flick at time t: a hit while the note is still open, graded on its press
  function slide(a, t) {
    const r = R, i = a.note;
    a.note = -1;
    if (!r || !r.live || r.paused || r.over || i < 0 || r.v.ns[i] !== 0) return false;
    if (t > ARC.deck.timeOf(r.notes[i].beat) + r.winD + EPS) return false;
    hitNote(i, a.lane, a.t, a.off);
    return true;
  }

  // A tap that is an answer (01-design section 2)
  function answer(gi, lane, t, o) {
    const r = R, card = r.cards[gi];
    if (r.easy && o < 0) { choose(gi, lane, o); return 'choice'; }
    // (EASY, the landing has passed with a choice standing and the frame has not judged it yet: that choice is
    // the answer, and this tap comes after it)
    if (r.easy && r.chosen >= 0) { land(gi); return tap(lane, t); }
    const ok = lane === card.lane, a = Math.abs(o);
    // (the mean offset is for taps aimed at a beat: on EASY a word is not, it is answered when it is known)
    if (ok && !r.easy) timing(o);
    gateDone(gi, lane, ok ? gradeOf(r, a) : 'MISS', ok ? exact(r, a) : 0, ok ? o : NaN);
    return 'answer';
  }
  // EASY, before the landing: the tapped cell gets the ring; nothing is judged, nothing revealed. The sound of
  // the word is armed on the gate's own time, so it lands exactly on the one, and armed again if a later choice
  // changes right to wrong or back
  function choose(gi, lane, o) {
    const r = R, g = r.gates[gi], ok = lane === r.cards[gi].lane;
    r.chosen = lane; r.choiceOff = o;
    r.v.gs[gi] = 3; r.v.chosen = lane;
    setDeck('armed', { chosen: lane });
    if (r.armed && r.armed.ok === ok) return;
    // (too close to the landing to take a sound back: it stays, the judgement follows the last tap all the same)
    if (r.armed && !r.armed.h.cancel()) return;
    r.armed = { ok, h: ARC.deck.gate(g, ok, ARC.deck.timeOf(g.beat)) || { cancel: () => true } };
  }
  // EASY, the landing: the choice is judged. Right: the timing grade of the last tap when that tap was inside
  // the GOOD window, else GOOD; so a known word is never lost to timing
  function land(gi) {
    const r = R, ok = r.chosen === r.cards[gi].lane, a = Math.abs(r.choiceOff), timed = a <= r.winD + EPS;
    gateDone(gi, r.chosen, !ok ? 'MISS' : timed ? gradeOf(r, a) : 'GOOD', !ok ? 0 : timed ? exact(r, a) : 0.5, ok && timed ? r.choiceOff : NaN);
  }
  // A word is judged. lane: the answer given, -1 for none; o: its offset when it was timed (for EARLY / LATE)
  function gateDone(gi, lane, grade, s, o) {
    const r = R, v = r.v, g = r.gates[gi], card = r.cards[gi], ok = grade !== 'MISS';
    v.gs[gi] = ok ? 1 : 2; v.tape[gi] = ok ? 1 : 2; v.chosen = -1;
    if (ok) r.wRight++;
    judge(GATE_W, grade, s);
    crowd(ok ? (g.drop ? CROWD_DROP : CROWD_RIGHT) + (grade === 'PERFECT' ? 1 : 0) : -CROWD_WORD[r.diff]);
    r.asked.push({ idx: card.idx, ok, right: card.right, mean: card.mean, read: card.read || '' });
    if (r.easy && !r.coach) v.mark = ARC.save.markOf(r.wRight, r.asked.length);
    // (an armed sound is already on its way)
    if (!r.armed) ARC.deck.gate(g, ok);
    FXO.lane = ok ? card.lane : lane; FXO.ok = ok; FXO.grade = grade; FXO.drop = !!g.drop;
    ARC.field.fx('gate', FXO);
    // The cells and the label line: one class. EARLY and LATE are told for GREAT and GOOD
    const side = grade === 'PERFECT' || !Number.isFinite(o) ? '' : o < 0 ? 'e' : 'l';
    setDeck(ok ? 'ok' : 'miss', { right: card.lane, wrong: ok ? -1 : lane, grade: (ok ? grade[1] === 'E' ? 'p' : grade[1] === 'R' ? 'g' : 'o' : 'm') + side });
    if (!ok) {
      // (the taught word in its own lang, so a screen reader says it right and a zh-Hant page never converts it;
      // the coach's digits have none)
      const lang = card.optLang || card.lang || '';
      if (lang) el.status.innerHTML = ARC.esc(T.gmMiss('\u0001')).replace('\u0001', `<span lang="${ARC.esc(lang)}">${ARC.esc(card.right)}</span>`);
      else el.status.textContent = T.gmMiss(card.right);
    }
    log('gate', gi, grade, o);
    r.gi = gi + 1; r.zoneOn = false; r.chosen = -1; r.armed = null;
    r.showAt = g.beat + (ok ? HOLD_OK : HOLD_MISS[r.diff]);
  }

  // A note is hit: a tap, a WIDE note, the head of a long note, the END bar
  function hitNote(i, lane, t, o) {
    const r = R, v = r.v, n = r.notes[i], a = Math.abs(o), grade = gradeOf(r, a);
    // (the END bar takes any tap and ends the track: it is not counted into the mean timing)
    if (n.type !== 'end') timing(o);
    v.nt[i] = ARC.deck.beatAt(t);
    judge(1, grade, exact(r, a));
    crowd(CROWD_HIT[grade]);
    log(n.type, i, grade, o);
    if (n.type === 'end') {
      v.ns[i] = 1; v.end = 1;
      ARC.deck.end(true);
      FXO.ok = true; FXO.fc = r.counts.MISS === 0 && !r.coach;
      ARC.field.fx('end', FXO);
      return ended();
    }
    ARC.deck.hit(n, grade);
    FXO.lane = n.lane; FXO.deck = n.deck; FXO.wide = n.type === 'wide'; FXO.grade = grade; FXO.early = o < 0; FXO.flick = n.type === 'flick';
    ARC.field.fx('hit', FXO);
    FXO.flick = false;
    if (!(n.len > 0)) { v.ns[i] = 1; return; }
    v.ns[i] = 3;
    const h = r.hold[r.hold[0].id < 0 ? 0 : 1];
    h.id = i; h.lane = lane; h.seg = 0; h.free = false;
  }
  // A note nobody played. A long note has two judgements (its head and its end) and both are lost, but it is one
  // mistake: the crowd and the sound answer once
  function missNote(i, beat) {
    const r = R, v = r.v, n = r.notes[i];
    v.ns[i] = 2; v.nt[i] = beat;
    // (a flick pressed and never slid: the press is forgotten with it)
    if (n.type === 'flick') ARM.forEach(a => { if (a.note === i) a.note = -1; });
    judge(1, 'MISS', 0);
    if (n.len > 0) judge(1, 'MISS', 0);
    crowd(-CROWD_MISS[r.diff]);
    log(n.type, i, 'MISS', NaN);
    if (n.type === 'end') { v.end = 2; ARC.deck.end(false); FXO.ok = false; FXO.fc = false; ARC.field.fx('end', FXO); return ended(); }
    ARC.deck.miss(n);
    FXO.lane = n.lane; FXO.deck = n.deck; FXO.wide = n.type === 'wide';
    ARC.field.fx('miss', FXO);
  }
  // The end of a long note: PERFECT when it was held to within the GREAT window of its end, else MISS
  function endLong(h, ok, beat) {
    const r = R, v = r.v, i = h.id, n = r.notes[i], lane = n.path ? n.path[n.path.length - 1] : n.lane;
    h.id = -1;
    v.ns[i] = ok ? 5 : 4; v.nt[i] = beat;
    judge(1, ok ? 'PERFECT' : 'MISS', ok ? 1 : 0);
    crowd(ok ? CROWD_HIT.PERFECT : -CROWD_MISS[r.diff]);
    ARC.deck.release(n, ok);
    FXO.lane = lane; FXO.deck = lane < 2 ? 0 : 1; FXO.wide = false; FXO.grade = 'PERFECT'; FXO.early = false;
    ARC.field.fx(ok ? 'hit' : 'miss', FXO);
    log('tail', i, ok ? 'PERFECT' : 'MISS', NaN);
  }
  // A lane was let go at time t: a HOLD pressed in it ends there
  function release(lane, t) {
    const r = R;
    if (!r || !r.live || r.paused) return;
    for (let k = 0; k < 2; k++) {
      const h = r.hold[k];
      if (h.id < 0 || h.free || h.lane !== lane) continue;
      const n = r.notes[h.id];
      if (n.type !== 'hold') continue;
      endLong(h, t >= ARC.deck.timeOf(n.beat + n.len) - r.winG - EPS, ARC.deck.beatAt(t));
    }
  }
  // A FADE in the hand: the thumb (or a held key) must be in the ribbon's lane; around each bend, GRACE either
  // side, the lane before and the lane after both count
  function follow(h, n, tj, endT, beat) {
    const r = R, D = ARC.deck, p = n.path;
    let mask = 0;
    for (let i = 0; i < 4; i++) if (PADS[i]) mask |= 1 << i;
    let i = 0;
    while (i + 1 < p.length && tj >= D.timeOf(n.beat + i + 1)) i++;
    let ok = (mask >> p[i]) & 1;
    if (!ok && i > 0 && tj - D.timeOf(n.beat + i) <= GRACE) ok = (mask >> p[i - 1]) & 1;
    const next = i + 1 < p.length && D.timeOf(n.beat + i + 1) - tj <= GRACE;
    if (!ok && next) ok = (mask >> p[i + 1]) & 1;
    if (!ok) { endLong(h, tj >= endT - r.winG - EPS, beat); return; }
    // The next lane is caught: the pitch of the note glides there
    const to = h.seg + 1;
    if (to < p.length && ((mask >> p[to]) & 1) && tj >= D.timeOf(n.beat + to) - GRACE) { h.seg = to; D.bend(n, p[to]); }
  }
  // A press on nothing. EASY: nothing at all. Above: pressing every lane at once must lose
  function emptyTap(lane) {
    const r = R;
    r.empty++;
    if (r.easy) return;
    r.combo = 0; r.v.combo = 0;
    crowd(-CROWD_EMPTY);
    ARC.deck.empty();
    FXO.lane = lane;
    ARC.field.fx('empty', FXO);
    log('empty', lane, '', NaN);
  }
  // The END bar is judged: the track rings out for a bar (a coach step: a beat), then the session is over
  function ended() {
    const r = R;
    r.over = true;
    r.finishAt = Math.min(r.finishAt, r.coach ? r.v.beat + 1 : r.chart.endBeat + 4);
  }

  // The tempo follows the play like a DJ's pitch fader, one step of 4 % at a time: decided from the section
  // just played, taking effect on the next section's first downbeat. EASY never goes up; the mix never moves
  function decidePitch(at) {
    const r = R, acc = r.secW ? 100 * r.secWG / r.secW : -1;
    let k = r.pitch;
    if (acc >= PITCH_UP_ACC && !r.secMiss && !r.easy) k = Math.min(PITCH_MAX, k + 1);
    else if ((acc >= 0 && acc < PITCH_DOWN_ACC) || r.crowd < PITCH_DOWN_CROWD) k = Math.max(-PITCH_MAX, k - 1);
    r.secW = r.secWG = r.secMiss = 0;
    if (k !== r.pitch && ARC.deck.setPitch(k, at)) { r.pitch = k; r.pitchFx = at; }
  }

  // ---------- Input ----------
  function setPads() {
    PADS.fill(0);
    for (let i = 0; i < PTR; i++) if (ptrId[i] >= 0) PADS[ptrCol[i]] = 1;
    for (let i = 0; i < 4; i++) if (keyDown[i]) PADS[i] = 1;
  }
  function clearInput() {
    ptrId.fill(-1); keyDown.fill(0); keys = {};
    ARM.forEach(a => { a.note = -1; }); shiftAt = -1;
    PADS.fill(0);
  }
  const lanePressed = lane => {
    if (keyDown[lane]) return true;
    for (let i = 0; i < PTR; i++) if (ptrId[i] >= 0 && ptrLane[i] === lane) return true;
    return false;
  };
  function onDown(e) {
    if (!R || !shown()) return;
    const tg = e.target;
    // (the two buttons, the pause panel and the coach's buttons are pressed like any button)
    if (tg.closest && tg.closest('.rd-hud, .rd-pausep, .rd-coach')) return;
    e.preventDefault();
    if (!R.live || R.paused || R.over || (e.pointerType === 'mouse' && e.button !== 0)) return;
    const pad = tg.closest ? tg.closest('.rd-pad') : null;
    // A press counts on a pad and anywhere from the judgement line down; its column is its lane
    if (!pad && e.clientY < L.lineClient) return;
    const lane = pad ? Number(pad.dataset.lane) : ARC.field.laneAt(e.clientX);
    // (a touch is captured by what it lands on: let go, so its moves are read by column wherever it slides)
    try { tg.releasePointerCapture(e.pointerId); } catch (err) {}
    let k = ptrId.indexOf(e.pointerId);
    if (k < 0) k = ptrId.indexOf(-1);
    if (k >= 0) { ptrId[k] = e.pointerId; ptrLane[k] = lane; ptrCol[k] = lane; }
    setPads();
    tap(lane, stamp(e), { ptr: e.pointerId, y: e.clientY });
  }
  function onMove(e) {
    const k = ptrId.indexOf(e.pointerId);
    if (k < 0) return;
    // (an armed flick under this thumb: far enough up, and it is hit)
    for (const a of ARM) if (a.note >= 0 && a.ptr === e.pointerId && a.y0 - e.clientY >= FLICK_PX) slide(a, stamp(e));
    const col = ARC.field.laneAt(e.clientX);
    if (col !== ptrCol[k]) { ptrCol[k] = col; setPads(); }
  }
  function onUp(e) {
    const k = ptrId.indexOf(e.pointerId);
    if (k < 0) return;
    const lane = ptrLane[k];
    ptrId[k] = -1;
    setPads();
    // (the lane of the press: a thumb that drifts sideways does not let go of a hold)
    if (!lanePressed(lane)) release(lane, stamp(e));
  }
  function onKeyDown(e) {
    if (!shown() || e.altKey || e.ctrlKey || e.metaKey) return;
    const code = e.code, onButton = e.target && e.target.closest && e.target.closest('button');
    if (code === 'Escape') { e.preventDefault(); quit(); return; }
    if (!R) return;
    if (code === 'Space' || code === 'KeyP') {
      // (Space on a focused button presses that button)
      if (onButton && code === 'Space') return;
      e.preventDefault();
      if (e.repeat) return;
      if (R.paused) resume(); else pause();
      return;
    }
    if (code === 'ShiftLeft' || code === 'ShiftRight') {
      // The slide of a flick on a keyboard: after the lane key, or up to 100 ms before it (a held Shift repeats and
      // is not counted again)
      if (e.repeat || !R.live || R.paused || R.over) return;
      const t = stamp(e), a = ARM.filter(x => x.note >= 0 && x.ptr < 0).sort((x, y) => y.t - x.t)[0];
      if (a) slide(a, t); else shiftAt = t;
      return;
    }
    const lane = KEYS[code];
    if (lane === undefined) return;
    e.preventDefault();
    if (e.repeat || keys[code] !== undefined || !R.live || R.paused || R.over) return;
    keys[code] = lane; keyDown[lane]++;
    setPads();
    tap(lane, stamp(e));
  }
  function onKeyUp(e) {
    const lane = keys[e.code];
    if (lane === undefined) return;
    delete keys[e.code];
    if (keyDown[lane]) keyDown[lane]--;
    setPads();
    if (!lanePressed(lane)) release(lane, stamp(e));
  }
  function bind() {
    el.root.addEventListener('pointerdown', onDown);
    doc.addEventListener('pointermove', onMove);
    doc.addEventListener('pointerup', onUp);
    doc.addEventListener('pointercancel', onUp);
    doc.addEventListener('keydown', onKeyDown);
    doc.addEventListener('keyup', onKeyUp);
    // (a key still down when the window loses the keyboard never sends its keyup: it is let go here)
    window.addEventListener('blur', () => {
      const held = [0, 1, 2, 3].filter(i => keyDown[i]);
      if (!held.length) return;
      keys = {}; keyDown.fill(0);
      setPads();
      held.forEach(lane => { if (!lanePressed(lane)) release(lane, stamp(null)); });
    });
    // In a round nothing zooms, selects or opens a menu (iPhone: Look Up on a long press)
    for (const name of ['gesturestart', 'selectstart', 'contextmenu', 'dblclick']) doc.addEventListener(name, e => { if (shown()) e.preventDefault(); });
    el.root.addEventListener('click', onClick);
    window.addEventListener('resize', layout);
    if (window.visualViewport) window.visualViewport.addEventListener('resize', layout);
    // A round pauses when the page is left, when a phone is turned sideways (iPhone Safari cannot lock the
    // orientation) and when the sound stops under it (a call, the lock screen)
    doc.addEventListener('visibilitychange', () => { if (doc.hidden) pause(); });
    const mq = window.matchMedia ? window.matchMedia(LANDSCAPE) : null;
    const turned = () => { if (mq.matches) pause(); layout(); };
    if (mq && mq.addEventListener) mq.addEventListener('change', turned); else if (mq && mq.addListener) mq.addListener(turned);
    ARC.audio.onstate((state, rebuilt) => {
      if (!R) return;
      // (a context built again is told before it runs: that is the sound coming back, not going away)
      if (state === 'running') R.hadSound = true; else if (R.hadSound && !rebuilt) pause();
    });
    // The phone's back (or the tab closed) in the middle of an EASY run: the words asked so far are still noted
    window.addEventListener('pagehide', () => {
      const r = R, m = r && r.o.meta;
      if (!m || !r.easy || r.done || !r.asked.length) return;
      try { ARC.packs.noteWords({ pack: m.pack, diff: r.diff, asked: r.asked }); } catch (e) { console.error(e); }
    });
    ARC.on('screen', name => { if (name !== 'round' && R) leave(); });
  }
  function onClick(e) {
    const b = e.target.closest ? e.target.closest('button') : null;
    if (!b) return;
    if (!R) { if (b.id === 'rd-quit' || b.id === 'rd-leave') quit(); return; }
    if (b.id === 'rd-pause') pause();
    else if (b.id === 'rd-quit' || b.id === 'rd-leave') quit();
    else if (b.id === 'rd-resume') resume();
    else if (b.id === 'rd-skip') { if (R.onSkip) R.onSkip(); }
    else if (b.id === 'rd-coach-yes' || b.id === 'rd-coach-no') { if (R.onAnswer) R.onAnswer(b.id === 'rd-coach-yes'); }
    else if (b.dataset.k) setting(b.dataset.k, Number(b.dataset.d));
    // A pad pressed without a pointer (a screen reader's double tap, a switch): a tap now
    else if (b.classList.contains('rd-pad') && e.detail === 0) tap(Number(b.dataset.lane), stamp(null), { plain: 1 });
  }

  // ---------- Pause ----------
  const volOf = k => (prefs[k] === false ? 0 : 1 + (k === 'music' ? prefs.volM : prefs.volS));
  function drawSettings() {
    $('rd-v-speed').textContent = `×${prefs.speed.toFixed(1)}`;
    $('rd-v-music').textContent = T.gmVol[volOf('music')];
    $('rd-v-sound').textContent = T.gmVol[volOf('sound')];
    for (const b of el.pausep.querySelectorAll('button[data-k]')) {
      const k = b.dataset.k, d = Number(b.dataset.d), x = k === 'speed' ? prefs.speed : volOf(k);
      b.disabled = k === 'speed' ? (d < 0 ? x <= 0.5 : x >= 2) : (d < 0 ? x <= 0 : x >= 3);
    }
  }
  // The pause panel's three settings: note speed (only the picture changes) and the two volumes
  function setting(k, d) {
    if (k === 'speed') {
      prefs.speed = ARC.clamp(Math.round((prefs.speed + d * 0.1) * 10) / 10, 0.5, 2);
      if (ARC.field.speed) ARC.field.speed(prefs.speed);
      if (R) ARC.field.frame(R.v);
    } else {
      const x = ARC.clamp(volOf(k) + d, 0, 3);
      prefs[k] = x > 0;
      if (x > 0) prefs[k === 'music' ? 'volM' : 'volS'] = x - 1;
      ARC.audio.setVolumes();
    }
    ARC.savePrefs();
    drawSettings();
  }
  // The pause panel is a modal dialog: while it is up, the round's buttons and pads behind it are inert, so the
  // keyboard stays in the panel (Tab never reaches ✕ behind it)
  function panel(on) {
    el.pausep.hidden = !on;
    el.hud.inert = on; el.deck.inert = on;
  }
  function pause() {
    const r = R;
    if (!r || !r.live || r.over || r.done) return;
    if (r.paused) {
      // Paused again during the count: back to the panel
      if (r.resuming) { r.resuming = false; r.v.count = 0; ARC.deck.pause(); panel(true); }
      return;
    }
    r.paused = true; r.resuming = false;
    r.v.paused = 1; r.v.count = 0;
    ARC.deck.pause();
    // A long note in the hand when the pause began is let off: nobody can hold through a pause
    for (const h of r.hold) if (h.id >= 0) h.free = true;
    // (keys let go while the page is away send no keyup)
    clearInput();
    // The prompt and the answers go dark: a pause is never free reading time
    el.col.classList.add('pz');
    drawSettings();
    panel(true);
    try { el.resume.focus({ preventScroll: true }); } catch (e) {}
  }
  // Resume: the deck counts one bar in on four kick ticks while the field stands still under 3-2-1
  function resume() {
    const r = R;
    if (!r || !r.paused || r.resuming || media(LANDSCAPE)) return;
    r.resuming = true;
    const tok = ++r.tok;
    panel(false);
    kick();
    Promise.resolve(ARC.deck.resume()).then(() => {
      if (R !== r || !r.paused || !r.resuming || r.tok !== tok) return;
      r.resuming = false; r.paused = false;
      r.v.paused = 0; r.v.count = 0;
      el.col.classList.remove('pz');
      // (what was armed before the pause was silenced with the track)
      if (r.armed && r.chosen >= 0 && r.gi < r.gates.length) {
        const g = r.gates[r.gi];
        r.armed = { ok: r.armed.ok, h: ARC.deck.gate(g, r.armed.ok, ARC.deck.timeOf(g.beat)) || { cancel: () => true } };
      }
      kick();
    });
  }

  // ---------- Leaving ----------
  // The session is dropped: nothing awaited for it may act any more
  function leave() {
    seq++;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    if (R) { R.live = false; R.done = true; }
    R = null;
    clearInput();
    if (dropCoach) { const drop = dropCoach; dropCoach = null; drop(); }
    if (dropLoad) { const drop = dropLoad; dropLoad = null; drop(); }
    plan = null;
    try { ARC.deck.stop(250); } catch (e) { console.error(e); }
    if (el.root) {
      el.col.classList.remove('pz');
      panel(false); el.coach.hidden = true;
      faces.forEach(F => { F.card = null; });
    }
  }
  // Back to the lobby. A stage of a pack with a set list: on that stage (it may have been started from the result's
  // "Next stage", which the lobby has not seen); a mix, tonight's set and the review boxes: the lobby as it was
  function toLobby() {
    const p = plan, staged = p && p.mode === 'stage' && p.stage > 0 && !p.tonight && p.c && p.t && p.t.kind !== 'mine';
    const view = staged ? { course: p.c.id, track: p.t.id, stage: p.stage } : null;
    leave();
    if (ARC.lobby && ARC.lobby.show) ARC.lobby.show(view); else ARC.screen('lobby');
  }
  let toastEl = null, toastT = 0;
  function toast(msg) {
    if (!toastEl) {
      toastEl = doc.createElement('div');
      toastEl.className = 'rd-toast';
      toastEl.setAttribute('role', 'alert');
      toastEl.addEventListener('click', () => { toastEl.hidden = true; });
      doc.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastT);
    toastT = setTimeout(() => { toastEl.hidden = true; }, 6000);
  }
  // ✕, Escape, "Leave": on EASY with a word asked, the run ends as STOPPED, so its words are still noted;
  // anything else goes back to the lobby
  function quit() {
    const r = R;
    // (no session: the pack is still loading, or the result never took over: the round screen must not be a dead end)
    if (!r) { if (shown()) toLobby(); return; }
    // The END bar is judged and the last chord rings (or the crowd is gone and the run ends): the run is complete
    // and is handed over as it is, never thrown away or turned into a stopped one
    if (r.o.meta && r.over && !r.done) { finish(false); return; }
    if (r.o.meta && r.easy && r.asked.length > 0 && !r.done) finish(true); else toLobby();
  }

  // ---------- The end: the run ----------
  function finish(stopped) {
    const r = R;
    if (!r || r.done || !r.o.meta) return;
    r.done = true; r.live = false; r.over = true;
    const m = r.o.meta, failed = r.failed, n = r.asked.length;
    const run = {
      c: m.c, t: m.t, trackId: m.t.id, kind: m.t.kind, stage: m.stage, stageName: m.stageName, mode: m.mode, diff: r.diff, tonight: m.tonight,
      words: r.gates.length, score: r.score, acc: r.acc, rank: failed ? 'F' : ARC.save.rankOf(r.acc),
      // The mark is for the words of a whole EASY run
      mark: r.easy && !failed && !stopped ? ARC.save.markOf(r.wRight, n) : '',
      combo: r.maxCombo, fc: r.counts.MISS === 0, counts: Object.assign({}, r.counts), judged: r.judged,
      wRight: r.wRight, wTotal: n, asked: r.asked, tape: Array.from(r.v.tape),
      stopped: !!stopped, failed, allBoxes: m.t.kind === 'mine' ? !!ARC.packs.mine.allOn(m.c.id) : false,
      // Mean of the timed hits in ms, late positive, as left over after the offset in use
      meanOffset: r.offN >= 5 ? Math.round(1000 * r.offSum / r.offN) : null,
      bpmEnd: Math.round(ARC.deck.bpm(Math.max(0, r.v.beat))), pack: m.pack
    };
    seq++;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    R = null;
    plan = null;
    clearInput();
    el.col.classList.remove('pz');
    panel(false); el.coach.hidden = true;
    ARC.deck.stop(stopped ? 250 : 500);
    ARC.emit('round:finish', run);
    return run;
  }

  // ---------- Starting ----------
  // The session is cued and started; true once it runs. false: it was left meanwhile, or the deck has another song
  async function play(r, my, door) {
    const D = ARC.deck;
    await D.cue({ song: r.song, chart: r.chart, theme: ARC.save.theme() });
    if (my !== seq || R !== r) return false;
    const ok = await D.start({ door });
    if (my !== seq || R !== r) return false;
    const q = D.cued();
    if (!ok || !q || q.song !== r.song) throw new Error('deck');
    r.hadSound = ARC.audio.ready();
    r.live = true;
    kick();
    // The page was left or the phone turned while this was being prepared: those events came before there was
    // anything to pause
    if (doc.hidden || media(LANDSCAPE)) pause();
    return true;
  }

  // The coach (01-design 6.4): two short played steps before the very first run. `tap`: six WIDE notes on a
  // plain beat; `word`: three gates with digit questions (no language, none of the stage's words)
  function coachStep(name, my) {
    return new Promise((res, rej) => {
      const drop = () => res('gone');
      const run = again => {
        if (my !== seq) return res('gone');
        const c = ARC.chart.coach(name), line = c.script.length ? T[c.script[0].key] || '' : '';
        let last = 0;
        const deal = () => {
          let d = 1 + Math.floor(Math.random() * 4);
          if (d === last) d = d % 4 + 1;
          last = d;
          return { label: T.gmCoachAsk, html: String(d), hint: line, right: String(d), opts: ['1', '2', '3', '4'], lane: d - 1, idx: -1, mean: String(d), read: '' };
        };
        const r = makeSession({ song: c.song, chart: c.chart, coach: name, deal, meta: null });
        r.texts = c.script;
        const done = how => { el.coach.hidden = true; r.onSkip = r.onEnd = r.onAnswer = null; if (dropCoach === drop) dropCoach = null; res(how); };
        dropCoach = drop;
        r.onSkip = () => {
          // Skip: the coach is over, both steps are remembered
          ARC.save.setCoach('tap'); ARC.save.setCoach('word');
          r.live = false;
          ARC.deck.stop(150);
          done('skip');
        };
        r.onEnd = () => {
          r.live = false;
          ARC.deck.stop(150);
          // Once more when it went wrong (a word answered wrong; fewer than half of the notes hit), once only
          const hits = r.counts.PERFECT + r.counts.GREAT + r.counts.GOOD;
          if (!again && (name === 'word' ? r.wRight < r.gates.length : hits < 4)) return run(true);
          ARC.save.setCoach(name);
          if (name === 'tap') return propose(r, () => done('done'));
          done('done');
        };
        install(r);
        el.coach.className = 'rd-coach skip';
        el.coach.hidden = false;
        if (r.gates.length) showNext(); else showText(T.gmCheck, line);
        // (the first line is up before the beat starts; later lines of a script come on their beats)
        r.textI = c.script.length && c.script[0].beat <= 0 ? 1 : 0;
        // (a step that was left meanwhile settles its own promise and touches nothing of the step on screen now)
        play(r, my, false).then(ok => { if (!ok) { if (R === r) done('gone'); else res('gone'); } }, rej);
      };
      run(false);
    });
  }
  // After the tap step: six hits close together but off the beat are a device's delay (Bluetooth earphones), not
  // the player. The offset is proposed, never set silently
  function propose(r, next) {
    const n = r.offN, mean = n ? r.offSum / n : 0, sd = n ? Math.sqrt(Math.max(0, r.offSq / n - mean * mean)) : 0;
    const ms = Math.round(mean * 200) * 5, to = ARC.clamp(prefs.offset + ms, -200, 200);
    // (six hits, a spread under 40 ms, a mean of 20 ms or more)
    if (n < 6 || sd >= 0.04 || Math.abs(mean) < 0.02 || to === prefs.offset) return next();
    r.modal = true;
    el.coachT.textContent = ms > 0 ? T.gmCoachLate(ms) : T.gmCoachEarly(-ms);
    el.coach.className = 'rd-coach ask';
    el.coach.hidden = false;
    try { $('rd-coach-yes').focus({ preventScroll: true }); } catch (e) {}
    r.onAnswer = yes => {
      if (yes) { prefs.offset = to; ARC.savePrefs(); }
      r.onAnswer = null; r.modal = false;
      el.coach.hidden = true;
      next();
    };
  }
  // A kind of note the player meets for the first time gets one line in the prompt through the first bars
  function hintFor(chart) {
    const seen = ARC.save.coach(), has = { lane: false, hold: false, double: false, fade: false, flick: false };
    for (const n of chart.notes) {
      if (n.type === 'tap') { has.lane = true; if (n.pair >= 0) has.double = true; } else if (n.type === 'hold') has.hold = true; else if (n.type === 'fade') has.fade = true; else if (n.type === 'flick') has.flick = true;
    }
    return ['lane', 'flick', 'hold', 'double', 'fade'].find(k => has[k] && !seen[k]) || '';
  }

  async function start(opts) {
    opts = opts || {};
    // (a start still loading or a coach step still being prepared is dropped like a session)
    if (R || dropLoad || dropCoach) leave();
    const my = ++seq;
    build();
    ARC.screen('round');
    // (ARC.screen told the listeners, and one of them is this file's own guard: the number is still ours)
    layout();
    ARC.field.theme();
    padColours();
    el.coach.hidden = true;
    // (nothing of the round before stays on the road while this one loads)
    ARC.field.reset({ chart: null, song: null, speed: prefs.speed, calm: ARC.quiet() });
    PADS.fill(0); L.padMask = -1;
    drawPads();
    ARC.field.frame(IDLE);
    showText('', T.gmLoading);
    const fail = (msg, err) => { if (my === seq) { toLobby(); toast(msg); } throw err; };
    const { c, t } = opts, P = ARC.packs;
    const diff = ARC.DIFF_IDS.includes(opts.diff) ? opts.diff : 'EASY', mix = opts.mode === 'mix', mine = !!t && t.kind === 'mine';
    plan = { c, t, mode: mix ? 'mix' : 'stage', stage: mix ? 0 : opts.stage, tonight: !!opts.tonight };
    let pack = null;
    // (a request that never ends must not hold the screen: leaving settles this wait)
    try { pack = await Promise.race([P.load(c, t), new Promise(res => { dropLoad = () => res(null); })]); } catch (e) { fail(T.gmLoadFailed, e); }
    dropLoad = null;
    if (my !== seq) return false;
    let dk = null, song = null, chart = null;
    try {
      // A stage: every word of it once. The review boxes: at most 50. The mix: as many words as its 30 bars hold
      dk = P.deck(pack, mix ? { mode: 'mix', limit: ARC.song.mixWords(diff) } : mine ? { mode: 'mix', limit: 50 } : { mode: 'stage', stage: opts.stage });
      if (!dk.total) throw new Error('no words');
      const make = intro => ARC.song.build({ trackId: t.id, stage: mix ? 0 : mine ? 1 : opts.stage, words: dk.total, diff, bpmSlot: t.bpm, mix, date: ARC.save.today(), phrased: !!dk.hand, intro });
      song = make(0);
      chart = ARC.chart.build(song);
      // (a stage with the short intro and a new kind of note to explain: the line of the hint needs the long intro
      // to be read in, so this one run is built with it)
      if (!mix && song.gates[0].beat < 12 && hintFor(chart)) { song = make(4); chart = ARC.chart.build(song); }
    } catch (e) { fail(dk && !dk.total ? T.gmNoWords : T.gmLoadFailed, e); }
    const sg = !mix && !mine ? (pack.stages || []).find(s => s.n === opts.stage) : null;
    const meta = { c, t, pack, mode: mix ? 'mix' : 'stage', stage: mix ? 0 : mine ? 1 : opts.stage, stageName: sg ? P.stageName(t, sg) : '', tonight: !!opts.tonight };
    try {
      // The coach's steps the player has not played yet
      const seen = ARC.save.coach();
      let coached = false;
      for (const name of ['tap', 'word']) {
        if (seen[name]) continue;
        const how = await coachStep(name, my);
        if (my !== seq || how === 'gone') return false;
        coached = true;
        if (how === 'skip') break;
      }
      const r = makeSession({ song, chart, deal: () => dk.next(), coach: '', meta, hand: !!dk.hand });
      r.onEnd = () => finish(false);
      install(r);
      const hint = !mix && r.gates[0].beat >= 12 ? hintFor(chart) : '';
      if (hint) {
        // The line stays for the first bars; the first word comes on two bars before it lands
        showText(T.gmNew, T['gmHint' + hint[0].toUpperCase() + hint.slice(1)]);
        prep(0);
        r.showAt = r.gates[0].beat - 8;
      } else showNext();
      // PLAY opens the door: the lobby's preview becomes the track (not after the coach, which has its own beat)
      const ok = await play(r, my, !coached);
      if (ok && hint) ARC.save.setCoach(hint);
      return ok;
    } catch (e) { fail(T.gmLoadFailed, e); }
    return false;
  }

  // ---------- For tests and for looking at a round from the console ----------
  function state() {
    const r = R;
    if (!r) return { on: false };
    return { on: true, coach: r.coach, live: r.live, paused: r.paused, resuming: r.resuming, over: r.over, failed: r.failed, diff: r.diff,
      mode: r.o.meta ? r.o.meta.mode : '', beat: r.v.beat, score: r.score, combo: r.combo, maxCombo: r.maxCombo, crowd: r.crowd, zone: r.zone, pitch: r.pitch,
      counts: Object.assign({}, r.counts), judged: r.judged, acc: r.acc, rank: r.v.rank, mark: r.v.mark, word: r.v.word, words: r.gates.length,
      wRight: r.wRight, asked: r.asked.length, empty: r.empty, gate: r.gi, note: r.ni, shown: r.shown, chosen: r.chosen, deck: el.deck ? el.deck.className : '' };
  }
  const _test = {
    session: () => R,
    chart: () => (R ? R.chart : null),
    song: () => (R ? R.song : null),
    // The pending word: its gate and the lane of the right answer
    card: () => {
      const r = R, c = r && r.gi < r.gates.length ? r.cards[r.gi] : null;
      return c ? { k: r.gi, beat: r.gates[r.gi].beat, lane: c.lane, right: c.right, opts: c.opts, label: c.label, mean: c.mean, shown: r.shown >= r.gi } : null;
    },
    // The judging clock now, and the time of a beat on it
    now: () => ARC.audio.heard() - off(),
    timeOf: beat => ARC.deck.timeOf(beat),
    // What the table says about a tap, without playing it
    sort: (lane, t) => Object.assign({}, sortTap(lane, t)),
    // A lane pressed / let go at a time on the judging clock (default: now), as a key would
    down: (lane, t) => { keyDown[lane]++; setPads(); return tap(lane, Number.isFinite(t) ? t : _test.now()); },
    up: (lane, t) => { if (keyDown[lane]) keyDown[lane]--; setPads(); if (!lanePressed(lane)) release(lane, Number.isFinite(t) ? t : _test.now()); },
    // A tap ms off the time of a beat
    tap: (lane, ms, beat) => { const t = ARC.deck.timeOf(beat) + (ms || 0) / 1000, kind = _test.down(lane, t); _test.up(lane, t); return kind; },
    // A flick ms off the time of a beat: the lane pressed, then the slide `after` ms later (default 40)
    flick: (lane, ms, beat, after) => { const t = ARC.deck.timeOf(beat) + (ms || 0) / 1000, kind = _test.down(lane, t); const a = ARM.find(x => x.note >= 0 && x.lane === lane); const ok = a ? slide(a, t + (after == null ? 40 : after) / 1000) : false; _test.up(lane, t); return kind + (ok ? '+slide' : ''); },
    arms: () => ARM.map(a => a.note),
    FLICK_PX,
    // The loop by hand: manual(true) stops the frames, step(ts) plays one
    manual: on => { manual = !!on; if (manual && raf) { cancelAnimationFrame(raf); raf = 0; } else kick(); },
    step: ts => { if (R) step(Number.isFinite(ts) ? ts : performance.now()); },
    record: on => { LOG = on ? [] : null; return LOG; },
    log: () => LOG,
    layout: () => Object.assign({}, L, { padGrad: null }),
    fit: () => faces.map(F => ({ q: parseFloat(F.q.style.fontSize) || 0, a: parseFloat(F.w[0].style.fontSize) || 0, card: !!F.card })),
    face: () => face,
    finish
  };

  ARC.game = {
    start,
    running: () => !!R && !R.done,
    paused: () => !!R && R.paused,
    pause, resume, quit, state, _test
  };
})();
