// The picture of a round (arcade/index.html loads it after deck.js): the highway in perspective, the notes, the
// gates, the hit effects, the room's lights and the numerals of the HUD, on two canvases. The road is drawn once
// (and again only when the room's light changes, on a bar line); everything that moves is drawn every frame.
// A frame writes nothing to the DOM, makes no object and draws no text: glows and letters are painted once into
// sheets and from then on only copied. game.js owns the layout and the clock and tells this file what to show.
(() => {
  'use strict';
  const ARC = window.ARC;
  const doc = typeof document !== 'undefined' ? document : null;

  // ---------- The projection ----------
  // FAR: width of the far end of the highway as a share of the near end (the judgement line); tuned by eye on a
  // phone in the demo and kept, no standard exists. Something that approaches at a steady speed grows as
  // 1 / distance, so the scale at u (the share of the travel still to go: 1 as a note appears, 0 on the line,
  // below 0 once past it) is 1 / (1 + K u): slow and small far away, fast and full size at the line.
  const FAR = 0.4, K = 1 / FAR - 1, U_MIN = -0.45;
  // The road keeps a margin at the near end; the lane of a press follows the same boundaries (laneAt)
  const EDGE = 12;
  // A 3x phone shows no gain from the extra pixels on moving glows and pays for them every frame
  const DPR_MAX = 2;
  // Share of the travel over which things come out of the dark at the far end
  const HAZE = 0.2;
  // A lane change of a FADE takes half a beat, centred on the beat it happens at (the judging has its own grace)
  const BEND = 0.25;
  // How far up its lane the beam of a PERFECT reaches (share of the travel)
  const BEAM_U = 0.32;
  const SECTIONS = ['intro', 'verse', 'build', 'drop', 'break'];
  const BUILD = 2, DROP = 3;
  // Brightness of the floor: by the crowd zone (0 COLD .. 3 PEAK) and by the section of the song
  const ZONE_LIGHT = [0.5, 0.78, 1, 1.25], SECTION_LIGHT = [0.7, 1, 0.42, 1.3, 0.65];

  const g = { ok: false, w: 0, h: 0, ly: 0, top: 0, hudTop: 0, hudH: 44, hudL: 52, hudR: 0, left: 0,
    dpr: 1, k: 1, mx: 0, lw: 0, nw: 0, nh: 0, fy: 0, vy: 0, len: 0, U: 1 };
  const sc = u => 1 / (1 + K * (u < U_MIN ? U_MIN : u));
  // Screen x at scale s of lane position X (0 = left edge of the road, 4 = right edge; lane i is centred on i + 0.5)
  const px = (X, s) => g.mx + (X - 2) * g.lw * s;
  // Numbers that change every frame live in one object: a closure variable holding a fraction is boxed anew
  // on every write in V8, a field of an object is written in place (so a frame leaves next to no garbage).
  // T: the effects' clock (ms, stands still in a pause); dip: the 4 px dip of a PERFECT word, which moves what
  // travels and never the line; score and crowd: what the HUD shows while it rolls toward the real values
  const tm = { T: 0.5, last: 0.5, beat: 0.5, prev: 0.5, dip: 0.5, score: 0.5, crowd: 50.5, sum: 0.5 };
  const py = s => g.vy + (g.ly - g.vy) * s + tm.dip;
  const ry = s => g.vy + (g.ly - g.vy) * s;
  const project = (X, u) => { const s = sc(u); return { x: px(X, s), y: ry(s), s }; };
  // Things come out of the dark over the first part of their travel
  const fade = u => (u > 1 - HAZE ? Math.max(0, (1 - u) / HAZE) : 1);
  const laneAt = clientX => Math.max(0, Math.min(3, Math.floor((clientX - g.left - EDGE) / (g.lw || 1))));

  // ---------- State ----------
  let roadC = null, fxC = null, bx = null, cx = null;
  let chart = null, notes = [], gates = [], endBeat = 0, travel = 8, calm = false;
  let sect = 0, zoneN = 2, roadKey = -1, greyUntil = -1e9, burstBeat = -1e9;
  let nLo = 0, gLo = 0, draws = 0, lastView = null;
  let rnd = Math.random;
  // HUD numbers that move by themselves: the combo bumps and breaks, the live grade bumps when it changes
  let comboSeen = 0, comboT = -1e9, rankSeen = 0, rankT = -1e9;
  // One big moment at a time: 1 DROP!, 2 FULL COMBO, 3 PITCH, 4 FAILED
  let mKind = 0, mT = 0, mLife = 0, mStep = 0, mBpm = 0;
  let dipT = -1e9;

  // ---------- Colours ----------
  // Read from <body> (arcade.css keeps them 6-digit hex): the two decks, the signage, the grades
  const C = { a: '#22e3ff', b: '#ff3d9a', neon: '#8f6bff', gold: '#ffd23f', good: '#7dff9b', miss: '#ff5a5a',
    text: '#f5f3ff', bg: '#07060c', grey: '#8a8699', font: 'system-ui, sans-serif' };
  // By index: 0 PERFECT, 1 GREAT, 2 GOOD, 3 MISS, 4 white
  const COL = ['', '', '', '', '#ffffff'];
  const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16}, ${(n >> 8) & 255}, ${n & 255}, ${a})`; };
  let themed = false;
  function readTheme() {
    if (doc && doc.body) {
      const cs = getComputedStyle(doc.body);
      const v = (n, d) => { const s = cs.getPropertyValue(n).trim(); return /^#[0-9a-f]{6}$/i.test(s) ? s : d; };
      C.a = v('--deck-a', C.a); C.b = v('--deck-b', C.b); C.neon = v('--neon', C.neon); C.gold = v('--gold', C.gold);
      C.good = v('--good', C.good); C.miss = v('--miss', C.miss); C.text = v('--text', C.text); C.bg = v('--bg', C.bg);
      C.font = cs.fontFamily || C.font;
    }
    COL[0] = C.gold; COL[1] = C.a; COL[2] = C.good; COL[3] = C.miss;
    LASER_COL[0] = C.a; LASER_COL[1] = C.b; LASER_COL[2] = C.gold;
    themed = true;
  }

  // ---------- Sheets of sprites ----------
  // A sprite is a rectangle of a sheet, painted once at the screen's pixel ratio and then only copied. A blurred
  // shadow per note per frame is the slow way (the demo's lesson); so is a text call per digit.
  let SK = 1;
  const S = {};
  const spr = (list, w, h, paint) => { const sp = { c: null, sx: 0, sy: 0, sw: 0, sh: 0, w, h, tw: 0, cap: 0, adv: 0, paint }; list.push(sp); return sp; };
  function bake(list) {
    // (2048: every phone's graphics chip takes a texture this wide)
    const MAXW = 2048;
    let X = 0, Y = 0, row = 0, W = 1;
    for (const sp of list) {
      const sw = Math.ceil(sp.w * SK), sh = Math.ceil(sp.h * SK);
      if (X > 0 && X + sw + 2 > MAXW) { X = 0; Y += row + 2; row = 0; }
      sp.sx = X + 1; sp.sy = Y + 1; sp.sw = sw; sp.sh = sh;
      X += sw + 2; if (sh > row) row = sh; if (X > W) W = X;
    }
    const c = doc.createElement('canvas');
    c.width = W; c.height = Y + row + 2;
    const x = c.getContext('2d');
    for (const sp of list) {
      x.save(); x.beginPath(); x.rect(sp.sx, sp.sy, sp.sw, sp.sh); x.clip();
      x.setTransform(SK, 0, 0, SK, sp.sx, sp.sy);
      sp.paint(x, sp.w, sp.h);
      x.restore();
      sp.c = c; sp.paint = null;
    }
    return c;
  }
  const rr = (x, l, t, w, h, r) => { x.beginPath(); x.moveTo(l + r, t); x.arcTo(l + w, t, l + w, t + h, r); x.arcTo(l + w, t + h, l, t + h, r); x.arcTo(l, t + h, l, t, r); x.arcTo(l, t, l + w, t, r); x.closePath(); };
  const glowOn = (x, col, blur) => { x.shadowColor = col; x.shadowBlur = blur * SK; };
  const glowOff = x => { x.shadowColor = 'transparent'; x.shadowBlur = 0; };

  // A note: a tube of its deck's colour with a white-hot core. Grey: what is left of a missed one
  const GLOW = 14;
  // The tube itself, at (l, t): tube() and flickTube() both paint it, so a flick's bar is a tap's bar to the pixel
  function pill(x, l, t, w, h, col, grey, solid) {
    const r = h / 2, rim = Math.max(3.5, h * 0.23);
    if (!grey) glowOn(x, col, 12);
    x.fillStyle = col; rr(x, l, t, w, h, r); x.fill();
    if (!grey) x.fill();
    glowOff(x);
    if (solid) return;
    x.fillStyle = grey ? 'rgba(255, 255, 255, 0.28)' : '#ffffff';
    rr(x, l + rim, t + rim, w - 2 * rim, h - 2 * rim, r - rim); x.fill();
  }
  function tube(list, w, h, col, grey, solid) {
    return spr(list, w + 2 * GLOW, h + 2 * GLOW, x => pill(x, GLOW, GLOW, w, h, col, grey, solid));
  }
  // A FLICK (press the lane, slide the thumb up): a tap's own bar with an arrow of the same neon tube standing
  // clear above it, and a faint beam of the deck's light over the arrow. The bar is what tells the moment, as on
  // every other note: it lies on the line exactly when a tap would. (Owner, 2026-11-25, of the version before, one
  // tube bent upward: pretty, but hard to tell when to hit. Measured on the page: no row of it was white across
  // 80 % of the note's width, where a tap's bar is for 9 px, and its ink sat 12 px above its place: set on the
  // line by its middle it is pressed 23 to 34 ms late, by its tip 45 to 68 ms.) The sprite is as tall below the
  // bar as above it, so its centre is still the note's place
  const FLICK_UP = 2.1, FLICK_GAP = 0.3;   // the beam's height and the arrow's foot above the bar, in bar heights
  const flickArm = (w, h) => Math.min(w * 0.24, h * 0.9);   // half the arrow's width
  function flickTube(list, w, h, col, grey) {
    const up = Math.round(h * FLICK_UP);
    return spr(list, w + 2 * GLOW, h + 2 * GLOW + 2 * up, x => {
      const l = GLOW, t = GLOW + up, cx = l + w / 2, a = flickArm(w, h), foot = t - h * FLICK_GAP, tip = foot - a * 0.9;
      const arrow = () => { x.beginPath(); x.moveTo(cx - a, foot); x.lineTo(cx, tip); x.lineTo(cx + a, foot); };
      x.lineCap = 'round'; x.lineJoin = 'round';
      if (!grey) {
        // the beam: the way the thumb goes
        const gr = x.createLinearGradient(0, t, 0, t - up);
        gr.addColorStop(0, col); gr.addColorStop(1, rgba(col, 0));
        x.globalAlpha = 0.26; x.fillStyle = gr;
        x.beginPath(); x.moveTo(cx - a * 0.9, t); x.lineTo(cx + a * 0.9, t); x.lineTo(cx + a * 0.3, t - up); x.lineTo(cx - a * 0.3, t - up); x.closePath(); x.fill();
        x.globalAlpha = 1;
        glowOn(x, col, 10);
      }
      x.strokeStyle = col; x.lineWidth = h * 0.54; arrow(); x.stroke();
      if (!grey) x.stroke();
      glowOff(x);
      x.strokeStyle = grey ? 'rgba(255, 255, 255, 0.28)' : '#ffffff'; x.lineWidth = h * 0.22; arrow(); x.stroke();
      pill(x, l, t, w, h, col, grey);
    });
  }
  // The echo of a flick's arrow: a small chevron that rises off the tip and fades, twice a beat (frame() moves it)
  function flickEcho(list, w, h, col) {
    const a = Math.min(w * 0.15, h * 0.56), pad = 8;
    return spr(list, 2 * a + 2 * pad, a + 2 * pad, x => {
      x.lineCap = 'round'; x.lineJoin = 'round';
      glowOn(x, col, 7); x.strokeStyle = '#ffffff'; x.lineWidth = Math.max(2, h * 0.2);
      x.beginPath(); x.moveTo(pad, pad + a * 0.85); x.lineTo(pad + a, pad); x.lineTo(pad + 2 * a, pad + a * 0.85); x.stroke();
      glowOff(x);
    });
  }
  // A bar across the road in four parts, one per lane (the four answers): white for a word, gold and thicker for
  // the drop gate, one piece for the END bar
  function bar(list, h, col, glow, parts) {
    const w = 4 * g.lw;
    return spr(list, w + 2 * GLOW, h + 2 * GLOW, x => {
      if (glow) glowOn(x, glow, 10);
      x.fillStyle = col;
      for (let pass = 0; pass < (glow ? 2 : 1); pass++) {
        if (parts) for (let i = 0; i < 4; i++) { rr(x, GLOW + i * g.lw + 3, GLOW, g.lw - 6, h, h / 2); x.fill(); }
        else { rr(x, GLOW + 3, GLOW, w - 6, h, h / 2); x.fill(); }
      }
      glowOff(x);
    });
  }
  // The judgement line: a white tube that never moves, lit by each deck from its side, and under it where
  // notes land: a socket per lane in its deck's colour. As wide as the column, the line through its middle
  function line(list, ca, cb) {
    const h = g.nh + 44, y = h / 2;
    return spr(list, g.w, h, x => {
      for (let i = 0; i < 4; i++) {
        const col = i < 2 ? ca : cb;
        rr(x, px(i + 0.5, 1) - g.nw / 2, y - g.nh / 2, g.nw, g.nh, g.nh / 2);
        x.fillStyle = rgba(col, 0.09); x.fill();
        x.lineWidth = 1; x.strokeStyle = rgba(col, 0.3); x.stroke();
      }
      const l = px(0, 1) - 3, r = px(4, 1) + 3;
      x.lineCap = 'round';
      const half = (x0, x1, col) => { glowOn(x, col, 14); x.strokeStyle = col; x.lineWidth = 5; x.beginPath(); x.moveTo(x0, y); x.lineTo(x1, y); x.stroke(); x.stroke(); x.stroke(); };
      half(l, g.mx, ca); half(g.mx, r, cb);
      glowOff(x);
      x.strokeStyle = '#ffffff'; x.lineWidth = 3.5; x.beginPath(); x.moveTo(l, y); x.lineTo(r, y); x.stroke();
    });
  }
  // The soft parts of the road at a quarter of the size (they have no edges, so stretching them back shows
  // nothing): a road redraw on a bar line then only copies, where gradient fills cost a frame on a slow phone.
  // Floor: each deck's half in its colour, stronger toward the player (copied at the strength the room asks for)
  function floor(list, ca, cb) {
    return spr(list, g.lw, g.len / 4, x => {
      x.scale(0.25, 0.25); x.translate(-px(0, 1), -g.fy);
      for (let d = 0; d < 2; d++) {
        const col = d ? cb : ca, gr = x.createLinearGradient(0, g.fy, 0, g.ly);
        gr.addColorStop(0, rgba(col, 0.25)); gr.addColorStop(1, rgba(col, 1));
        x.fillStyle = gr;
        x.beginPath(); x.moveTo(px(d * 2, 1), g.ly); x.lineTo(px(d * 2 + 2, 1), g.ly); x.lineTo(px(d * 2 + 2, FAR), g.fy); x.lineTo(px(d * 2, FAR), g.fy); x.closePath(); x.fill();
      }
    });
  }
  // The dark the far end of the road goes into (a strip, stretched over the width)
  function dark(list) {
    const h = Math.ceil(g.len * 0.3);
    return spr(list, 2, h, x => {
      const gr = x.createLinearGradient(0, 0, 0, h);
      gr.addColorStop(0, C.bg); gr.addColorStop(1, rgba(C.bg, 0));
      x.fillStyle = gr; x.fillRect(0, 0, 2, h);
    });
  }
  // A little of the sign's light on the horizon
  function horizon(list) {
    const w = g.lw * 1.1, h = w * 0.42;
    return spr(list, w, h, x => {
      x.translate(w / 2, h / 2); x.scale(1, 0.42);
      const gr = x.createRadialGradient(0, 0, 0, 0, 0, w / 2);
      gr.addColorStop(0, rgba(C.neon, 0.24)); gr.addColorStop(1, rgba(C.neon, 0));
      x.fillStyle = gr; x.fillRect(-w / 2, -w / 2, w, w);
    });
  }
  // A soft light on the line, one lane wide (stretched for a deck note or a gate)
  function flash(list, col) {
    const w = g.lw + 16, h = 56;
    return spr(list, w, h, x => {
      x.translate(w / 2, h / 2); x.scale(w / h, 1);
      const gr = x.createRadialGradient(0, 0, 0, 0, 0, h / 2);
      gr.addColorStop(0, rgba(col, 0.85)); gr.addColorStop(0.3, rgba(col, 0.4)); gr.addColorStop(1, rgba(col, 0));
      x.fillStyle = gr; x.fillRect(-h / 2, -h / 2, h, h);
    });
  }
  // The ray a PERFECT sends up its lane: brightest along its middle, thinning out upward, and narrowing as the
  // lane does (painted in strips, once). A frame only leans it over to its lane's slant
  function beam(list, col) {
    const w = g.lw, h = Math.ceil(g.ly - ry(sc(BEAM_U))), s1 = sc(BEAM_U);
    return spr(list, w, h, x => {
      const gr = x.createLinearGradient(0, 0, w, 0);
      gr.addColorStop(0.04, rgba(col, 0)); gr.addColorStop(0.3, rgba(col, 0.3)); gr.addColorStop(0.5, rgba(col, 0.75)); gr.addColorStop(0.7, rgba(col, 0.3)); gr.addColorStop(0.96, rgba(col, 0));
      x.fillStyle = gr;
      for (let y = 0; y < h; y++) {
        const t = 1 - y / h, z = 1 + (s1 - 1) * t;
        x.globalAlpha = (1 - t) * (1 - t);
        x.save(); x.translate(w / 2, 0); x.scale(z, 1); x.translate(-w / 2, 0);
        x.fillRect(0, y, w, 1.5);
        x.restore();
      }
    });
  }
  // A laser: a hair of light in a soft halo that thins out along its length. A frame turns and stretches it
  const LASER_L = 256, LASER_H = 16, LASER_COL = ['', '', ''];
  function laser(list, col) {
    return spr(list, LASER_L, LASER_H, x => {
      const v = x.createLinearGradient(0, 0, 0, LASER_H);
      v.addColorStop(0, rgba(col, 0)); v.addColorStop(0.5, rgba(col, 0.2)); v.addColorStop(1, rgba(col, 0));
      x.fillStyle = v; x.fillRect(0, 0, LASER_L, LASER_H);
      x.fillStyle = rgba(col, 0.9); x.fillRect(0, LASER_H / 2 - 0.9, LASER_L, 1.8);
      const h = x.createLinearGradient(0, 0, LASER_L, 0);
      h.addColorStop(0, 'rgba(0, 0, 0, 0)'); h.addColorStop(0.1, 'rgba(0, 0, 0, 1)'); h.addColorStop(0.55, 'rgba(0, 0, 0, 0.55)'); h.addColorStop(1, 'rgba(0, 0, 0, 0)');
      x.globalCompositeOperation = 'destination-in'; x.fillStyle = h; x.fillRect(0, 0, LASER_L, LASER_H);
    });
  }
  // The light where a held ribbon meets the line
  function puck(list, col) {
    const d = g.nh + 26;
    return spr(list, d, d, x => {
      const gr = x.createRadialGradient(d / 2, d / 2, 0, d / 2, d / 2, d / 2);
      gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.3, '#ffffff'); gr.addColorStop(0.42, rgba(col, 0.85)); gr.addColorStop(1, rgba(col, 0));
      x.fillStyle = gr; x.fillRect(0, 0, d, d);
    });
  }

  // Signals are heavy italic capitals in the device font, English in every language, as in arcade rhythm games.
  // A word is laid out letter by letter (letter-spacing on a canvas is not in every browser yet). Its sprite is
  // placed by the box of its capitals (tw x cap), the padding around it holds the slant, the edge and the glow.
  let meas = null;
  const font = size => `italic 900 ${size}px ${C.font}`;
  const INK = 'rgba(7, 6, 12, 0.82)';
  function capOf(size) { meas.font = font(size); return Math.ceil(meas.measureText('H').actualBoundingBoxAscent || size * 0.72); }
  function paintText(x, size, col, o, each) {
    x.font = font(size); x.textBaseline = 'alphabetic'; x.lineJoin = 'round';
    // A dark edge keeps a signal readable over lasers and notes; a glow makes it a light
    if (o.edge) { x.strokeStyle = INK; x.lineWidth = o.edge * 2; each((ch, X, Y) => x.strokeText(ch, X, Y)); }
    if (o.glow) { glowOn(x, col, o.glow); x.fillStyle = col; each((ch, X, Y) => x.fillText(ch, X, Y)); glowOff(x); }
    x.fillStyle = col; each((ch, X, Y) => x.fillText(ch, X, Y));
  }
  function word(list, str, size, col, o = {}) {
    const track = (o.track || 0) * size, pad = Math.ceil(size * 0.24 + (o.glow || 0) + (o.edge || 0) + 1), cap = capOf(size);
    const adv = [...str].map(ch => meas.measureText(ch).width + track), tw = adv.reduce((a, b) => a + b, 0) - track;
    const sp = spr(list, Math.ceil(tw) + 2 * pad, cap + 2 * pad, x => {
      x.textAlign = 'left';
      paintText(x, size, col, o, fn => { let X = pad; [...str].forEach((ch, i) => { fn(ch, X, pad + cap); X += adv[i]; }); });
    });
    sp.tw = tw; sp.cap = cap;
    return sp;
  }
  // Digits are tabular (every digit takes the widest digit's room), so a number never jitters as it counts.
  // Index: 0-9 the digits, then the other characters of `chars` in order
  function glyphs(list, chars, size, col, o = {}) {
    const track = (o.track || 0) * size, pad = Math.ceil(size * 0.24 + (o.glow || 0) + (o.edge || 0) + 1), cap = capOf(size);
    let dw = 0;
    for (let d = 0; d < 10; d++) dw = Math.max(dw, meas.measureText(String(d)).width);
    const set = { adv: dw + track, cap, g: [] };
    for (const ch of chars) {
      const w = (ch >= '0' && ch <= '9' ? dw : meas.measureText(ch).width) + track;
      const sp = spr(list, Math.ceil(w) + 2 * pad, cap + 2 * pad, (x, W) => {
        x.textAlign = 'center';
        paintText(x, size, col, o, fn => fn(ch, W / 2, pad + cap));
      });
      sp.tw = sp.adv = w; sp.cap = cap;
      set.g.push(sp);
    }
    return set;
  }
  const DIGITS = '0123456789', SLASH = 10, PLUS = 10, MINUS = 11, PCT = 12;

  function sprites() {
    if (!doc || !g.ok) return;
    SK = g.dpr;
    if (!meas) meas = doc.createElement('canvas').getContext('2d');
    const U = g.U, nl = [], tl = [];
    const hg = Math.max(8, Math.round(g.nh * 0.42));
    S.tap = [tube(nl, g.nw, g.nh, C.a), tube(nl, g.nw, g.nh, C.b)];
    S.tapGrey = tube(nl, g.nw, g.nh, C.grey, true);
    S.flick = [flickTube(nl, g.nw, g.nh, C.a), flickTube(nl, g.nw, g.nh, C.b)];
    S.flickGrey = flickTube(nl, g.nw, g.nh, C.grey, true);
    S.flickEcho = [flickEcho(nl, g.nw, g.nh, C.a), flickEcho(nl, g.nw, g.nh, C.b)];
    S.wide = [tube(nl, 2 * g.lw - 10, g.nh, C.a), tube(nl, 2 * g.lw - 10, g.nh, C.b)];
    S.wideGrey = tube(nl, 2 * g.lw - 10, g.nh, C.grey, true);
    S.gate = bar(nl, hg, '#ffffff', rgba(C.text, 0.9), true);
    S.gateDrop = bar(nl, Math.round(hg * 1.8), C.gold, C.gold, true);
    S.gateGrey = bar(nl, hg, C.grey, null, true);
    // The part of a gate over the lane chosen on EASY: lit in that lane's colour
    S.lit = [tube(nl, g.lw - 6, hg + 6, C.a, false, true), tube(nl, g.lw - 6, hg + 6, C.b, false, true)];
    S.end = bar(nl, hg + 6, '#ffffff', rgba(C.text, 0.9), false);
    S.endGrey = bar(nl, hg + 6, C.grey, null, false);
    S.flash = [flash(nl, C.gold), flash(nl, C.a), flash(nl, C.good), flash(nl, C.miss), flash(nl, '#ffffff')];
    S.puck = [puck(nl, C.a), puck(nl, C.b)];
    S.beam = beam(nl, C.gold);
    S.laser = [laser(nl, C.a), laser(nl, C.b), laser(nl, C.gold)];
    S.line = line(nl, C.a, C.b); S.lineGrey = line(nl, C.grey, C.grey);
    S.floor = floor(nl, C.a, C.b); S.floorGrey = floor(nl, C.grey, C.grey); S.dark = dark(nl); S.horizon = horizon(nl);
    // What a pressed lane shows on its socket: the light of its deck
    S.press = [tube(nl, g.nw, g.nh, C.a, false, true), tube(nl, g.nw, g.nh, C.b, false, true)];
    S.notes = bake(nl);

    const lab = { track: 0.16 };
    S.lblScore = word(tl, 'SCORE', Math.max(9, 9 * U), C.text, lab);
    S.lblCombo = word(tl, 'COMBO', Math.max(9, 9.5 * U), C.text, { track: 0.16, edge: 1.5 });
    S.lblRank = word(tl, 'RANK', Math.max(9, 9.5 * U), C.text, { track: 0.16, edge: 1.5 });
    S.score = glyphs(tl, DIGITS, Math.round(17 * U), C.text, { track: 0.02 });
    S.count = glyphs(tl, DIGITS + '/', Math.max(10, Math.round(11 * U)), C.text, { track: 0.02 });
    const big = Math.round(30 * U);
    S.combo = glyphs(tl, DIGITS, big, C.text, { edge: 2, glow: 5 });
    S.comboHot = glyphs(tl, DIGITS, big, C.gold, { edge: 2, glow: 6 });
    S.shard = glyphs(tl, DIGITS, big, C.miss, { edge: 2 });
    // The rank is a letter and the mark a sign as well as colours, so colour is never the only signal
    const rk = Math.round(34 * U), rc = [C.gold, C.a, C.good, '#e0a64a', '#c9a0a0', C.miss];
    S.rank = [...'SABCDF'].map((ch, i) => word(tl, ch, rk, rc[i], { edge: 2, glow: 6 }));
    S.plus = word(tl, '+', Math.round(24 * U), C.gold, { edge: 2, glow: 5 });
    S.minus = word(tl, '−', Math.round(24 * U), C.miss, { edge: 2, glow: 5 });
    const gw = Math.max(12, Math.round(13 * U)), go = { edge: 2, track: 0.02 };
    S.grade = [word(tl, 'PERFECT', gw, C.gold, go), word(tl, 'GREAT', gw, C.a, go), word(tl, 'GOOD', gw, C.good, go), word(tl, 'MISS', gw, C.miss, go)];
    const mo = { edge: 3, glow: 9, track: 0.02 };
    S.drop = word(tl, 'DROP!', Math.round(46 * U), C.gold, mo);
    S.fc = word(tl, 'FULL COMBO', Math.round(28 * U), C.gold, mo);
    S.failed = word(tl, 'FAILED', Math.round(40 * U), C.miss, mo);
    S.pitch = word(tl, 'PITCH', Math.round(24 * U), C.text, { edge: 3, glow: 6, track: 0.04 });
    S.pitchN = glyphs(tl, DIGITS + '+−%', Math.round(24 * U), C.gold, { edge: 3, glow: 6 });
    S.bpm = word(tl, 'BPM', Math.round(13 * U), C.text, { edge: 2, track: 0.1 });
    S.bpmN = glyphs(tl, DIGITS, Math.round(15 * U), C.text, { edge: 2 });
    S.cnt = glyphs(tl, '123', Math.round(Math.min(150, g.len * 0.3)), C.text, { edge: 3, glow: 12 });
    S.text = bake(tl);
  }

  // Gradients that a frame fills with (made once per size and theme, never in a frame)
  const GR = {};
  function gradients() {
    const v = (y0, y1, c0, c1) => { const gr = cx.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, c0); gr.addColorStop(1, c1); return gr; };
    // A ribbon that crosses the seam takes its colour from where it is: left of it deck A, right of it deck B
    GR.deck = cx.createLinearGradient(g.mx - 3, 0, g.mx + 3, 0);
    GR.deck.addColorStop(0, C.a); GR.deck.addColorStop(1, C.b);
    GR.tint = v(g.ly, ry(sc(0.2)), rgba(C.miss, 0.6), rgba(C.miss, 0));
    // Rubbed out of a ribbon at the far end, so it arrives out of the dark as the notes do
    GR.haze = v(ry(sc(1)), ry(sc(1 - HAZE)), 'rgba(0, 0, 0, 1)', 'rgba(0, 0, 0, 0)');
  }

  // ---------- The road (its own canvas; drawn when the size, the theme or the room's light changes) ----------
  function road() {
    if (!g.ok || !bx) return;
    const x = bx, grey = roadKey >= 1000, hot = !calm && !grey && sect === DROP;
    const light = calm ? 0.8 : ZONE_LIGHT[zoneN] * SECTION_LIGHT[sect];
    const ca = grey ? C.grey : C.a, cb = grey ? C.grey : C.b, far = g.fy, near = g.ly;
    const copy = (sp, l, t, w, h) => x.drawImage(sp.c, sp.sx, sp.sy, sp.sw, sp.sh, l, t, w, h);
    const run = (X, w, style) => { x.lineWidth = w; x.strokeStyle = style; x.beginPath(); x.moveTo(px(X, FAR), far); x.lineTo(px(X, 1), near); x.stroke(); };
    x.setTransform(g.k, 0, 0, g.k, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; glowOff(x);
    x.fillStyle = C.bg; x.fillRect(0, 0, g.w, g.h);
    // The floor: black lifted a little, each deck's half faintly in its colour (more with the crowd and in a DROP)
    x.beginPath(); x.moveTo(px(0, 1), near); x.lineTo(px(4, 1), near); x.lineTo(px(4, FAR), far); x.lineTo(px(0, FAR), far); x.closePath();
    x.fillStyle = 'rgba(255, 255, 255, 0.028)'; x.fill();
    x.globalAlpha = Math.min(0.21, 0.15 * light);
    copy(grey ? S.floorGrey : S.floor, px(0, 1), far, 4 * g.lw, g.len);
    x.globalAlpha = 1;
    // Lane dividers to the vanishing point; the seam between the two decks (the two thumbs) is the bright one
    x.lineCap = 'butt';
    run(1, 1, 'rgba(255, 255, 255, 0.1)'); run(3, 1, 'rgba(255, 255, 255, 0.1)'); run(2, 1.5, 'rgba(255, 255, 255, 0.34)');
    // Rails: one tube per deck. A DROP turns them hot
    for (let i = 0; i < 2; i++) {
      const col = i ? cb : ca;
      run(i * 4, hot ? 12 : 9, rgba(col, hot ? 0.2 : 0.11));
      run(i * 4, hot ? 4.5 : 3.5, rgba(col, grey ? 0.5 : 0.85));
      run(i * 4, hot ? 2 : 1.2, `rgba(255, 255, 255, ${hot ? 0.95 : grey ? 0.3 : 0.6})`);
    }
    // The far end goes into the dark, with a little of the sign's light on the horizon
    copy(S.dark, 0, far - 1, g.w, S.dark.h + 1);
    if (!grey) {
      const hw = g.lw * 4.4;
      x.globalAlpha = Math.min(1, light / 1.2);
      copy(S.horizon, g.mx - hw / 2, far - hw * 0.21, hw, hw * 0.42);
      x.globalAlpha = 1;
    }
    // The judgement line and its sockets: painted once (its glow is a blur, too slow to redo on a bar line)
    const ln = grey ? S.lineGrey : S.line;
    copy(ln, 0, near - ln.h / 2, ln.w, ln.h);
  }

  // ---------- Size ----------
  // If frames keep coming late the canvases hold fewer pixels: the full ratio, then 3/4, then half of it (never
  // under one canvas pixel per CSS pixel). Where a browser shows a canvas without the graphics chip, copying it to
  // the screen is the cost and it grows with the pixel count. Sprites keep their full size: only the copy shrinks.
  let fine = 1;
  function size() {
    g.k = Math.max(1, g.dpr * fine);
    const W = Math.round(g.w * g.k), H = Math.round(g.h * g.k);
    if (roadC.width !== W || roadC.height !== H) { roadC.width = W; roadC.height = H; }
    if (fxC.width !== W || fxC.height !== H) { fxC.width = W; fxC.height = H; }
  }
  function layout(o) {
    if (!roadC || !o || !(o.w >= 120) || !(o.lineY >= 100)) return;
    const dpr = Math.max(1, Math.min(DPR_MAX, o.dpr || 1));
    const same = g.ok && g.w === o.w && g.dpr === dpr;
    g.w = o.w; g.ly = o.lineY; g.h = o.h || o.lineY + 12; g.dpr = dpr;
    g.hudTop = o.hudTop || 0; g.hudH = o.hudH || 44; g.top = g.hudTop + g.hudH;
    // Two optional fields: where the column starts on the screen (for laneAt; read once here from the canvas
    // when not given, never in a frame) and the room the two HUD buttons leave between them
    g.left = Number.isFinite(o.left) ? o.left : roadC.getBoundingClientRect ? roadC.getBoundingClientRect().left : 0;
    g.hudL = Number.isFinite(o.hudL) ? o.hudL : 52; g.hudR = Number.isFinite(o.hudR) ? o.hudR : g.w - 52;
    g.mx = g.w / 2; g.lw = (g.w - 2 * EDGE) / 4; g.nw = g.lw - 10;
    g.U = Math.max(0.82, Math.min(1.2, g.w / 390));
    g.nh = 2 * Math.max(10, Math.min(14, Math.round(g.lw * 0.135)));
    // The road takes the height that is left, but on a tall screen (a tablet) it stops growing: a road much
    // longer than it is wide turns into a needle
    g.len = Math.max(60, Math.min(g.ly - g.top - 12, Math.round(g.w * 1.5)));
    g.fy = g.ly - g.len;
    g.vy = (g.fy - g.ly * FAR) / (1 - FAR);
    g.ok = true;
    if (!themed) readTheme();
    size(); gradients();
    if (!same || !S.notes) sprites();
    road();
    if (lastView) draw(lastView, 0);
  }
  function mount(roadCanvas, fxCanvas) {
    roadC = roadCanvas; fxC = fxCanvas;
    // (the road is the bottom layer and paints its own black: an opaque canvas is cheaper to put on the screen)
    bx = roadC.getContext('2d', { alpha: false }); cx = fxC.getContext('2d');
  }
  function theme() {
    readTheme();
    if (!g.ok) return;
    gradients(); sprites(); road();
    if (lastView) draw(lastView, 0);
  }

  // Frames are judged against the fastest frame of the same two seconds, so a steady slower rate (30 frames a
  // second in a phone's low power mode) is not late. Two such stretches in a row with late frames step the
  // quality down (one alone can be the rate changing, or the page settling). It comes back after ten calm
  // seconds, and waits twice as long each time that turns out to have been too early.
  const DT = new Float32Array(256), st = { fps: 0, late: 0, scale: 1, draws: 0 };
  let wN = 0, badRuns = 0, calmRuns = 0, calmNeed = 5, sinceUp = 99;
  function watch(dt) {
    DT[wN++] = dt; tm.sum += dt;
    if (tm.sum < 2000 && wN < 256) return;
    let min = 1e9, late = 0;
    for (let i = 0; i < wN; i++) if (DT[i] < min) min = DT[i];
    for (let i = 0; i < wN; i++) if (DT[i] > min * 1.5 + 2) late++;
    st.fps = Math.round(10000 * wN / tm.sum) / 10; st.late = late;
    const many = late * 15 >= wN && wN >= 20, none = late * 60 <= wN;
    wN = 0; tm.sum = 0; sinceUp++;
    if (!many) badRuns = 0;
    if (many && g.k > 1) {
      calmRuns = 0;
      if (++badRuns < 2) return;
      if (sinceUp <= 4) calmNeed = Math.min(40, calmNeed * 2);
      fine = Math.max(0.5, fine - 0.25); badRuns = 0; resize();
    } else if (none && fine < 1) {
      if (++calmRuns >= calmNeed) { fine += 0.25; calmRuns = 0; sinceUp = 0; resize(); }
    } else calmRuns = 0;
  }
  function resize() { size(); road(); }
  const stats = () => { st.scale = g.k; return st; };

  // ---------- One-shot effects ----------
  // A fixed pool (the oldest gives way) and a fixed pool of sparks: nothing is made while playing
  const FX = 48, eK = new Uint8Array(FX), eC = new Uint8Array(FX), eT = new Float64Array(FX), eL = new Float32Array(FX),
    eX = new Float32Array(FX), eA = new Float32Array(FX), eB = new Float32Array(FX), eD = new Float32Array(FX);
  const FLASH = 1, RING = 2, BEAM = 3, TINT = 4, WORD = 5, DASH = 6, BURST = 7, SHARD = 8, FLARE = 9;
  function put(kind, life, X, c, a, b, d) {
    let i = -1, old = Infinity, oi = 0;
    for (let j = 0; j < FX; j++) {
      if (!eK[j] || tm.T - eT[j] >= eL[j]) { i = j; break; }
      if (eT[j] < old) { old = eT[j]; oi = j; }
    }
    if (i < 0) i = oi;
    eK[i] = kind; eT[i] = tm.T; eL[i] = life; eX[i] = X; eC[i] = c; eA[i] = a || 0; eB[i] = b || 0; eD[i] = d || 0;
  }
  const SPARKS = 48, kX = new Float32Array(SPARKS), kY = new Float32Array(SPARKS), kVX = new Float32Array(SPARKS), kVY = new Float32Array(SPARKS),
    kT = new Float64Array(SPARKS), kL = new Float32Array(SPARKS), kC = new Uint8Array(SPARKS);
  let kI = 0;
  function sparks(X, wide, count, c) {
    for (let j = 0; j < count; j++) {
      const i = kI++ % SPARKS, a = -Math.PI * (0.18 + 0.64 * rnd()), sp = 0.1 + 0.26 * rnd();
      kX[i] = px(X, 1) + (rnd() - 0.5) * g.lw * wide * 0.7; kY[i] = g.ly;
      kVX[i] = Math.cos(a) * sp; kVY[i] = Math.sin(a) * sp;
      kT[i] = tm.T; kL[i] = 280 + 220 * rnd(); kC[i] = j & 1 ? 4 : c;
    }
  }
  const gradeOf = s => (s === 'PERFECT' ? 0 : s === 'GREAT' ? 1 : s === 'GOOD' ? 2 : 3);
  // The small judgement over a lane: one at a time per place
  function say(X, gi) {
    for (let j = 0; j < FX; j++) if (eK[j] === WORD && eX[j] === X) eK[j] = 0;
    put(WORD, 460, X, gi);
  }
  function moment(kind, life) { mKind = kind; mT = tm.T; mLife = life; }
  const NONE = {};
  function fx(kind, o) {
    if (!g.ok) return;
    o = o || NONE;
    const lane = o.lane >= 0 && o.lane <= 3 ? o.lane : -1;
    if (kind === 'hit') {
      const gi = gradeOf(o.grade), wide = o.wide ? 2 : 1, X = o.wide ? (o.deck ? 3 : 1) : lane + 0.5;
      if (lane < 0 && !o.wide) return;
      // Calm: a hit is one soft flash of its slot (and its word, which is information, not decoration)
      if (calm) put(FLASH, 260, X, gi, wide, 0.42);
      else {
        put(FLASH, 150, X, gi, wide, 0.95);
        put(RING, 300, X, gi, 0.3 * wide, 0.72 * wide, 0.3);
        if (gi === 0) { put(BEAM, 230, X, 0, wide); sparks(X, wide, 5, 0); } else if (gi === 1) sparks(X, wide, 2, 1);
        // (a flick sends a beam up its lane whatever its grade: the thumb went that way)
        if (o.flick && gi !== 0) put(BEAM, 230, X, 0, wide);
      }
      say(X, gi);
      // EARLY and LATE are shown for GREAT and GOOD: a dash above the line (early) or below it (late)
      if (gi > 0 && gi < 3 && typeof o.early === 'boolean') put(DASH, 460, X, gi, o.early ? -1 : 1, wide);
    } else if (kind === 'miss') {
      const wide = o.wide ? 2 : 1, X = o.wide ? (o.deck ? 3 : 1) : lane + 0.5;
      if (lane < 0 && !o.wide) return;
      put(TINT, 340, X, 3, wide, calm ? 0.5 : 1);
      say(X, 3);
    } else if (kind === 'empty') {
      // A press on nothing: a dull tick of light at the foot of its lane, no colour, no word
      if (lane >= 0) put(FLASH, 130, lane + 0.5, 4, 0.7, 0.3);
    } else if (kind === 'gate') {
      if (o.ok) {
        const gi = gradeOf(o.grade);
        if (calm) put(FLASH, 280, 2, o.drop ? 0 : 4, 4, 0.35);
        else {
          put(BURST, 300, 2, o.drop ? 1 : 0);
          put(RING, 520, 2, o.drop ? 0 : gi, 0.9, 2.4, 0.11);
          if (lane >= 0) { put(FLASH, 180, lane + 0.5, gi, 1, 1); sparks(lane + 0.5, 1, o.drop ? 12 : 8, gi); }
          if (gi === 0) { dipT = tm.T; put(FLASH, 280, 2, 4, 4, 0.5); }
          // The drop: every laser once, for a bar
          if (o.drop) burstBeat = tm.beat;
        }
        if (o.drop) moment(1, 1200);
      } else {
        // A wrong word: the road loses its colour for a bar (the gate itself falls on grey, drawn from its state)
        greyUntil = tm.beat + 4;
        if (lane >= 0) put(TINT, 340, lane + 0.5, 3, 1, calm ? 0.5 : 1);
      }
    } else if (kind === 'combo') {
      if (!calm && o.n > 0) put(FLARE, 520, 0, 0);
    } else if (kind === 'pitch') {
      mStep = Math.round(o.step) || 0; mBpm = Math.max(0, Math.round(o.bpm) || 0);
      moment(3, 1600);
    } else if (kind === 'fail') {
      moment(4, 2400);
    } else if (kind === 'end') {
      if (o.ok && !calm) {
        put(BURST, 420, 2, 2);
        put(RING, 620, 2, 4, 0.9, 2.8, 0.11);
        sparks(2, 4, 14, 0);
        burstBeat = tm.beat;
      } else if (o.ok) put(FLASH, 280, 2, 4, 4, 0.35);
      if (o.fc) moment(2, 2000);
    }
  }

  // ---------- Drawing ----------
  // A sprite with its centre at (x, y) in CSS pixels, scaled, copied onto whole device pixels (fractional
  // positions shimmer as a note travels)
  function blit(sp, x, y, sx, sy) {
    const k = g.k, w = Math.round(sp.w * sx * k), h = Math.round(sp.h * sy * k);
    if (w < 1 || h < 1) return;
    cx.drawImage(sp.c, sp.sx, sp.sy, sp.sw, sp.sh, Math.round(x * k - w / 2) / k, Math.round(y * k - h / 2) / k, w / k, h / k);
    draws++;
  }
  // A letter or a word by the top left corner of its capitals
  const text = (sp, x, y, s) => blit(sp, x + sp.tw * s / 2, y + sp.cap * s / 2, s, s);
  // A whole number, right-aligned at xr, without making a string. Returns its left edge
  function num(set, n, xr, y, s, min) {
    const a = set.adv * s;
    let d = 0;
    do { xr -= a; text(set.g[n % 10], xr, y, s); n = Math.floor(n / 10); d++; } while (n > 0 || d < min);
    return xr;
  }
  const digitsOf = n => (n < 10 ? 1 : n < 100 ? 2 : n < 1000 ? 3 : n < 10000 ? 4 : n < 100000 ? 5 : n < 1000000 ? 6 : 7);
  const snap = y => Math.round(y * g.k) / g.k;

  // Where the centre of a long note is, r beats after its head
  function laneX(n, r) {
    const p = n.path;
    if (!p || p.length < 2) return n.lane + 0.5;
    const j = Math.max(1, Math.min(p.length - 1, Math.round(r))), t = (r - (j - BEND)) / (2 * BEND);
    if (t <= 0) return p[j - 1] + 0.5;
    if (t >= 1) return p[j] + 0.5;
    return p[j - 1] + 0.5 + (p[j] - p[j - 1]) * t * t * (3 - 2 * t);
  }
  // The spine of a long note from r0 to r1 beats after its head, cut at the far end: points (lane position, u)
  const PX = new Float32Array(48), PU = new Float32Array(48);
  let pm = 0, hazy = false;
  function point(n, r, beat) {
    const u = (n.beat + r - beat) / travel;
    if (u > 1) {
      if (pm && PU[pm - 1] < 1) { PX[pm] = laneX(n, beat + travel - n.beat); PU[pm++] = 1; }
      return false;
    }
    PX[pm] = laneX(n, r); PU[pm++] = u;
    return true;
  }
  function trace(n, r0, r1, beat) {
    pm = 0;
    if (!point(n, r0, beat)) return;
    const p = n.path;
    if (p && p.length > 1) {
      for (let j = 1; j < p.length; j++) for (let q = -3; q <= 3; q++) {
        const r = j + q * BEND / 3;
        if (r > r0 && r < r1 && !point(n, r, beat)) return;
      }
    }
    point(n, r1, beat);
  }
  function outline(hw) {
    const x = cx;
    x.beginPath();
    for (let i = 0; i < pm; i++) { const s = sc(PU[i]); if (i) x.lineTo(px(PX[i] - hw, s), py(s)); else x.moveTo(px(PX[i] - hw, s), py(s)); }
    for (let i = pm - 1; i >= 0; i--) { const s = sc(PU[i]); x.lineTo(px(PX[i] + hw, s), py(s)); }
    x.closePath();
  }
  // A HOLD or a FADE: a ribbon of light from the part still to play to its end. Held, it is eaten at the line;
  // let go or never pressed, it goes grey and falls on so the miss is seen. state: 0 to come, 3 held, 2/4 lost
  function ribbon(n, state, beat, at) {
    const x = cx, held = state === 3;
    let r0 = held ? beat - n.beat : state === 4 ? at - n.beat : 0;
    // (nothing under the canvas, which ends just below the line)
    if (!held && r0 < beat - n.beat - 0.05 * travel) r0 = beat - n.beat - 0.05 * travel;
    if (r0 < 0) r0 = 0;
    if (r0 >= n.len) return;
    trace(n, r0, n.len, beat);
    if (pm < 2) return;
    if (PU[pm - 1] > 1 - HAZE) hazy = true;
    const hw = n.path ? 0.3 : 0.34;
    outline(hw);
    if (state === 2 || state === 4) { x.globalAlpha = 0.34; x.fillStyle = C.grey; x.fill(); x.globalAlpha = 1; return; }
    x.fillStyle = x.strokeStyle = !n.path || (n.path[0] < 2) === (n.path[n.path.length - 1] < 2) ? (n.lane < 2 ? C.a : C.b) : GR.deck;
    x.globalAlpha = held ? 0.62 : 0.34; x.fill();
    x.lineJoin = 'round'; x.lineWidth = held ? 2.5 : 1.75; x.globalAlpha = held ? 1 : 0.85; x.stroke();
    // The white-hot core of the tube, thin while it waits and full once it is held
    outline(held ? 0.11 : 0.045);
    x.globalAlpha = held ? 0.95 : 0.6; x.fillStyle = '#ffffff'; x.fill();
    x.globalAlpha = 1;
    // Its end: a bright cap, so the moment to let go is seen coming
    if (PU[pm - 1] < 1) {
      const s = sc(PU[pm - 1]), h = Math.max(1, 3 * s);
      x.fillRect(px(PX[pm - 1] - hw, s), snap(py(s)) - h / 2, 2 * hw * g.lw * s, h);
    }
  }

  function lasers(beat) {
    const x = cx, since = beat - burstBeat, burst = since >= 0 && since < 4 ? 1 - since / 4 : 0;
    // The intro keeps to one a side; a BUILD dims them
    const n = burst ? 3 : sect === 0 ? Math.min(1, zoneN) : zoneN;
    if (!n) return;
    const ph = beat * Math.PI / 2, kick = 1 - (beat - Math.floor(beat));
    // (breathing on the kick by a little: once a beat, far under three flashes a second)
    const power = Math.max(burst, (sect === BUILD ? 0.5 : 0.85) * (0.8 + 0.2 * kick * kick));
    // Angles from straight down toward the outside: from just clear of the rail to nearly level. Each laser
    // starts at a far corner of the road and is gone by the edge of the column
    const a0 = Math.atan2(1.2 * g.lw, g.len) + 0.1, a1 = 1.32, k = g.k, reach = px(0, FAR);
    x.globalCompositeOperation = 'lighter'; x.globalAlpha = power; x.lineCap = 'butt';
    for (let side = 0; side < 2; side++) {
      const dir = side ? 1 : -1, ox = px(side ? 4 : 0, FAR), oy = g.fy;
      for (let j = 0; j < n; j++) {
        // One sweep a bar, each laser on its own part of the fan, the two sides mirrored
        const sw = 0.5 + 0.5 * Math.sin(ph + j * 2.2), a = a0 + (a1 - a0) * (j + 0.15 + 0.7 * sw) / 3;
        const sin = Math.sin(a), cos = Math.cos(a), c = j === 2 ? 2 : side;
        if (g.left > 0.5) {
          // A column with room beside it (a tablet): a sprite that thins out before the column ends
          const z = reach / sin / LASER_L, sp = S.laser[c];
          x.setTransform(k * z * dir * sin, k * z * cos, -k * cos, k * dir * sin, k * ox, k * oy);
          x.drawImage(sp.c, sp.sx, sp.sy, sp.sw, sp.sh, 0, -LASER_H / 2, LASER_L, LASER_H); draws++;
        } else {
          // A phone: the edge of the screen ends it, so one plain line does (the cheapest thing a canvas draws)
          x.strokeStyle = LASER_COL[c]; x.globalAlpha = 0.75 * power; x.lineWidth = 1.75;
          x.beginPath(); x.moveTo(ox, oy); x.lineTo(ox + dir * sin * 2 * reach, oy + cos * 2 * reach); x.stroke();
        }
      }
    }
    x.setTransform(k, 0, 0, k, 0, 0);
    x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
  }

  function lights(v) {
    const x = cx;
    x.globalCompositeOperation = 'lighter';
    for (let i = 0; i < FX; i++) {
      const kind = eK[i];
      if (!kind) continue;
      const age = tm.T - eT[i];
      if (age >= eL[i]) { eK[i] = 0; continue; }
      const f = 1 - age / eL[i], X = eX[i];
      if (kind === FLASH) { x.globalAlpha = eB[i] * f; blit(S.flash[eC[i]], px(X, 1), g.ly, eA[i], 1); }
      else if (kind === RING) {
        const rx = (eA[i] + (eB[i] - eA[i]) * (1 - f * f)) * g.lw;
        x.globalAlpha = f; x.strokeStyle = COL[eC[i]]; x.lineWidth = 1 + 3 * f;
        x.beginPath(); x.ellipse(px(X, 1), g.ly, rx, rx * eD[i], 0, 0, 6.2832); x.stroke();
      } else if (kind === BEAM) {
        // The ray leans the way its lane does (a shear about the line)
        const sp = S.beam, k = g.k, s1 = sc(BEAM_U), y1 = ry(s1), lean = (px(X, s1) - px(X, 1)) / (y1 - g.ly), w = sp.w * eA[i];
        x.globalAlpha = f;
        x.setTransform(k, 0, lean * k, k, -lean * g.ly * k, 0);
        x.drawImage(sp.c, sp.sx, sp.sy, sp.sw, sp.sh, px(X, 1) - w / 2, y1, w, g.ly - y1); draws++;
        x.setTransform(k, 0, 0, k, 0, 0);
      } else if (kind === TINT) {
        const hw = eA[i] * 0.5, s1 = sc(0.2);
        x.globalAlpha = eB[i] * f; x.fillStyle = GR.tint;
        x.beginPath(); x.moveTo(px(X - hw, 1), g.ly); x.lineTo(px(X + hw, 1), g.ly); x.lineTo(px(X + hw, s1), ry(s1)); x.lineTo(px(X - hw, s1), ry(s1)); x.closePath(); x.fill();
      } else if (kind === BURST) {
        // A gate that was answered right opens up from the line into a band of light and is gone
        const sp = eC[i] === 1 ? S.gateDrop : eC[i] === 2 ? S.end : S.gate, sy = 1 + 2.4 * (1 - f * f);
        x.globalAlpha = f * f; blit(sp, g.mx, g.ly - sp.h * (sy - 1) * 0.36, 1, sy);
      }
    }
    x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
  }

  function overlays() {
    const x = cx;
    // Sparks: light, so they add up
    x.globalCompositeOperation = 'lighter';
    for (let i = 0; i < SPARKS; i++) {
      const life = kL[i], t = tm.T - kT[i];
      if (!life || t >= life) continue;
      const f = 1 - t / life, d = 1.5 + 2.5 * f;
      x.globalAlpha = f; x.fillStyle = COL[kC[i]];
      x.fillRect(snap(kX[i] + kVX[i] * t - d / 2), snap(kY[i] + kVY[i] * t + 0.0005 * t * t - d / 2), d, d);
    }
    x.globalCompositeOperation = 'source-over';
    for (let i = 0; i < FX; i++) {
      const kind = eK[i];
      if (kind !== WORD && kind !== DASH && kind !== SHARD) continue;
      const age = tm.T - eT[i];
      if (age >= eL[i]) { eK[i] = 0; continue; }
      const k = age / eL[i], f = 1 - k;
      x.globalAlpha = k < 0.6 ? 1 : f / 0.4;
      if (kind === WORD) {
        // Just above the line, over its lane; it settles upward a little and never travels
        const sp = S.grade[eC[i]], rise = calm ? 0 : 8 * (1 - f * f * f);
        blit(sp, px(eX[i], 1), g.ly - g.nh / 2 - 7 - sp.cap / 2 - rise, 1, 1);
      } else if (kind === DASH) {
        const w = Math.round(g.lw * 0.36 * eB[i]), y = g.ly + eA[i] * 6.5;
        x.fillStyle = INK; x.fillRect(snap(px(eX[i], 1) - w / 2) - 1, snap(y - 2.5), w + 2, 5);
        x.fillStyle = COL[eC[i]]; x.fillRect(snap(px(eX[i], 1) - w / 2), snap(y - 1.5), w, 3);
      } else {
        // A piece of a broken combo: its digits fall apart
        const sp = S.shard.g[eC[i]], k2 = g.k;
        x.globalAlpha = f;
        x.translate(eX[i] + eA[i] * k, eB[i] + 90 * k * k); x.rotate(eD[i] * k);
        x.drawImage(sp.c, sp.sx, sp.sy, sp.sw, sp.sh, -sp.w / 2, -sp.h / 2, sp.w, sp.h); draws++;
        x.setTransform(k2, 0, 0, k2, 0, 0);
      }
    }
    x.globalAlpha = 1;
  }

  // The strip between the two buttons: on the left the crowd (a level meter, no words), under it the word tape
  // and the count; on the right the score under its own label, so it never reads as the meter
  function hud(v, dt) {
    const x = cx, k = g.k, y0 = g.hudTop + (g.hudH - 44) / 2, l = g.hudL + 4, r = g.hudR - 4;
    // Score: seven digits, the leading zeros dimmed. It rolls up to its value (at once in calm mode)
    const target = v.score || 0;
    tm.score = calm || Math.abs(target - tm.score) < 1 ? target : tm.score + (target - tm.score) * Math.min(1, dt / 90);
    const sset = S.score, a = sset.adv, shown = Math.min(9999999, Math.round(tm.score)), lead = 7 - digitsOf(shown);
    const sx = r - 7 * a, sy = y0 + 20;
    let n = shown;
    for (let i = 6; i >= 0; i--) { x.globalAlpha = i < lead ? 0.26 : 1; text(sset.g[n % 10], sx + i * a, sy, 1); n = Math.floor(n / 10); }
    x.globalAlpha = 0.62; text(S.lblScore, sx + 1, y0 + 7, 1);
    // The crowd: twenty segments in four groups (the four zones). Red under 25, the zone's colour above
    const want = ARC.clamp(v.crowd || 0, 0, 100);
    tm.crowd = calm || Math.abs(want - tm.crowd) < 0.2 ? want : tm.crowd + (want - tm.crowd) * Math.min(1, dt / 120);
    const mw = Math.min(260, sx - 14 - l), gap = 1.5, grp = 3, seg = Math.max(1, Math.floor((mw - 3 * grp - 16 * gap) / 20 * k) / k);
    const lit = Math.ceil(tm.crowd / 5 - 0.01), my = y0 + 8, mh = 9;
    for (let pass = 0; pass < 2; pass++) {
      x.beginPath();
      for (let i = pass ? 0 : lit; i < (pass ? lit : 20); i++) x.rect(snap(l + i * (seg + gap) + Math.floor(i / 5) * (grp - gap)), my, seg, mh);
      x.globalAlpha = pass ? 1 : 0.13;
      x.fillStyle = pass ? (tm.crowd < 25 ? C.miss : tm.crowd < 50 ? C.a : tm.crowd < 75 ? C.b : C.gold) : C.text;
      x.fill();
    }
    const mEnd = l + 20 * (seg + gap) + 3 * (grp - gap) - gap;
    // The count, and the tape: one tick per word. Right: a full tick; wrong: a short red one; to come: a dim dot
    const tape = v.tape, words = tape ? tape.length : 0, cset = S.count, ty = y0 + 26, th = 8;
    x.globalAlpha = 0.9;
    let cl = num(cset, Math.max(0, v.words || 0), mEnd, ty, 1, 1);
    cl -= cset.g[SLASH].adv; x.globalAlpha = 0.5; text(cset.g[SLASH], cl, ty, 1);
    x.globalAlpha = 0.9; cl = num(cset, Math.max(0, v.word || 0), cl, ty, 1, 1);
    if (words) {
      // Two rows once one row would crowd the ticks together
      const tw = cl - 8 - l, rows = tw / words < 1.5 ? 2 : 1, per = Math.ceil(words / rows), pitch = Math.min(6, tw / per);
      const w = Math.max(1 / k, Math.floor(pitch * 0.62 * k) / k), h = rows > 1 ? 3 : th;
      for (let pass = 0; pass < 3; pass++) {
        x.beginPath();
        for (let i = 0; i < words; i++) {
          if (tape[i] !== pass) continue;
          const tx = snap(l + (i % per) * pitch), top = ty + (rows > 1 ? Math.floor(i / per) * 5 : 0);
          if (pass === 1 || rows > 1) x.rect(tx, top, w, h);
          else if (pass === 2) x.rect(tx, top + h / 2, w, h / 2);
          else x.rect(tx, top + h - 2, w, 2);
        }
        x.globalAlpha = pass ? 1 : 0.3; x.fillStyle = pass === 2 ? C.miss : C.text; x.fill();
      }
    }
    x.globalAlpha = 1;
  }

  // The two top corners of the field: the live grade on the left, the combo on the right
  function corners(v) {
    const x = cx, y0 = g.top + 10, lh = S.lblRank.cap;
    const rc = v.rank ? v.rank.charCodeAt(0) : 0, ri = rc === 83 ? 0 : rc === 65 ? 1 : rc === 66 ? 2 : rc === 67 ? 3 : rc === 68 ? 4 : rc === 70 ? 5 : -1;
    if (ri >= 0) {
      if (rc !== rankSeen) { rankSeen = rc; rankT = tm.T; }
      const sp = S.rank[ri], bump = calm || tm.T - rankT > 160 ? 1 : 1 + 0.2 * (1 - (tm.T - rankT) / 160);
      x.globalAlpha = 0.62; text(S.lblRank, 14, y0, 1);
      x.globalAlpha = 1; text(sp, 13, y0 + lh + 7, bump);
      const mc = v.mark ? v.mark.charCodeAt(0) : 0, mk = mc === 43 ? S.plus : mc === 45 || mc === 8722 ? S.minus : null;
      if (mk) text(mk, 13 + sp.tw + 3, y0 + lh + 4, 1);
    }
    // The combo: shown from 2, bumps on a hit, shatters on a break at 5 or more
    const combo = v.combo || 0, set = combo >= 100 ? S.comboHot : S.combo, xr = g.w - 14, ny = y0 + lh + 7;
    if (combo !== comboSeen) {
      if (combo > comboSeen) comboT = tm.T;
      else if (comboSeen >= 5 && !calm) {
        let n = comboSeen, xs = xr - set.adv / 2;
        for (let d = digitsOf(comboSeen); d > 0; d--) { put(SHARD, 620, xs, n % 10, (rnd() - 0.5) * 110, ny + set.cap / 2, (rnd() - 0.5) * 1.8); n = Math.floor(n / 10); xs -= set.adv; }
      }
      comboSeen = combo;
    }
    if (combo >= 2) {
      const bump = calm || tm.T - comboT > 150 ? 1 : 1 + 0.16 * (1 - (tm.T - comboT) / 150);
      x.globalAlpha = 0.62; text(S.lblCombo, xr - S.lblCombo.tw, y0, 1);
      x.globalAlpha = 1; num(set, combo, xr, ny, bump, 1);
    }
    // A combo call-out: a ring of gold opens around the number
    for (let i = 0; i < FX; i++) {
      if (eK[i] !== FLARE) continue;
      const age = tm.T - eT[i];
      if (age >= eL[i]) { eK[i] = 0; continue; }
      const f = 1 - age / eL[i], rx = 22 + 34 * (1 - f * f);
      x.globalCompositeOperation = 'lighter'; x.globalAlpha = f; x.strokeStyle = C.gold; x.lineWidth = 1 + 3 * f;
      x.beginPath(); x.ellipse(xr - set.adv * digitsOf(combo) / 2, ny + set.cap / 2, rx * 1.3, rx * 0.7, 0, 0, 6.2832); x.stroke();
      x.globalCompositeOperation = 'source-over';
    }
    x.globalAlpha = 1;
  }

  // Big moments, high on the road, one at a time: a word appears in place and goes; it never travels
  function moments(v) {
    const x = cx, count = v.count | 0;
    if (count >= 1 && count <= 3) {
      const sp = S.cnt.g[count - 1];
      blit(sp, g.mx, g.fy + g.len * 0.5, 1, 1);
      return;
    }
    if (!mKind) return;
    const age = tm.T - mT;
    if (age >= mLife) { mKind = 0; return; }
    const out = mLife - age < 260 ? (mLife - age) / 260 : 1, k = age / 150;
    // (on the horizon: what is under it has only just come out of the dark and is not read yet)
    const s = calm || k >= 1 ? 1 : 0.72 + 0.28 * k * (2 - k), y = g.fy + 6 + S.drop.cap / 2;
    x.globalAlpha = out * (calm || k >= 1 ? 1 : k);
    if (mKind === 1) blit(S.drop, g.mx, y, s, s);
    else if (mKind === 2) blit(S.fc, g.mx, y, s, s);
    else if (mKind === 4) blit(S.failed, g.mx, y, s, s);
    else {
      // PITCH +4% over the new tempo
      const set = S.pitchN, pct = Math.abs(mStep) * 4, sign = mStep > 0 ? set.g[PLUS] : mStep < 0 ? set.g[MINUS] : null;
      const nw = digitsOf(pct) * set.adv + set.g[PCT].adv + (sign ? sign.adv : 0), gap = S.pitch.cap * 0.45;
      let X = g.mx - (S.pitch.tw + gap + nw) / 2;
      const top = g.fy + 4;
      text(S.pitch, X, top, 1); X += S.pitch.tw + gap;
      if (sign) { text(sign, X, top, 1); X += sign.adv; }
      X += digitsOf(pct) * set.adv; num(set, pct, X, top, 1, 1);
      text(set.g[PCT], X, top, 1);
      if (mBpm) {
        const bs = S.bpmN, bw = digitsOf(mBpm) * bs.adv + 5 + S.bpm.tw, by = top + S.pitch.cap + 10;
        const bl = g.mx - bw / 2;
        num(bs, mBpm, bl + digitsOf(mBpm) * bs.adv, by, 1, 1);
        text(S.bpm, bl + digitsOf(mBpm) * bs.adv + 5, by + bs.cap - S.bpm.cap, 1);
      }
    }
    x.globalAlpha = 1;
  }

  function draw(v, dt) {
    const x = cx, k = g.k, beat = v.beat || 0, ns = v.ns, nt = v.nt, gs = v.gs;
    // The room's light: grey after a wrong word (for a bar) and after a fail; else by section and zone
    const key = (v.failed || beat < greyUntil ? 1000 : 0) + (calm ? 99 : sect * 10 + zoneN);
    if (key !== roadKey) { roadKey = key; road(); }
    const grey = key >= 1000;
    x.setTransform(k, 0, 0, k, 0, 0); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1;
    x.clearRect(0, 0, g.w, g.h);
    tm.dip = !calm && tm.T - dipT < 160 ? 4 * (1 - (tm.T - dipT) / 160) * (1 - (tm.T - dipT) / 160) : 0;
    if (!calm && !grey) lasers(beat);

    // Beat lines ride the road at the notes' own speed and cross the line exactly on each beat; bar lines are
    // the bright ones. A BUILD draws them twice as close
    const m = !calm && sect === BUILD ? 2 : 1;
    for (let j = Math.ceil(beat * m - 1e-6); ; j++) {
      const b = j / m, u = (b - beat) / travel;
      if (u >= 1) break;
      const s = sc(u), bar = b % 4 === 0, h = bar ? Math.max(1, 2.5 * s) : Math.max(1 / k, s);
      x.globalAlpha = (bar ? 0.62 : b % 1 === 0 ? 0.11 : 0.07) * fade(u);
      x.fillStyle = bar && !grey ? C.neon : '#ffffff';
      x.fillRect(px(0, s), snap(py(s) - h / 2), 4 * g.lw * s, h);
    }
    // The rails breathe once a bar, in a DROP once a beat: never faster, so nothing flickers (WCAG 2.3.1)
    if (!calm && !grey) {
      const part = sect === DROP ? beat - Math.floor(beat) : (beat - 4 * Math.floor(beat / 4)), br = part < 1 ? (1 - part) * (1 - part) : 0;
      if (br > 0.01) {
        // (plain strokes, weaker in two steps toward the far end: a gradient costs several times a plain line)
        x.globalCompositeOperation = 'lighter'; x.lineWidth = 8; x.lineCap = 'butt';
        for (let i = 0; i < 6; i++) {
          const X = i & 1 ? 4 : 0, j = i >> 1, s0 = j ? sc(j === 1 ? 0.3 : 0.62) : 1, s1 = sc(j === 0 ? 0.3 : j === 1 ? 0.62 : 0.85);
          x.globalAlpha = (sect === DROP ? 0.4 : 0.28) * br * (3 - j) / 3; x.strokeStyle = i & 1 ? C.b : C.a;
          x.beginPath(); x.moveTo(px(X, s0), ry(s0)); x.lineTo(px(X, s1), ry(s1)); x.stroke();
        }
        x.globalCompositeOperation = 'source-over';
      }
    }
    x.globalAlpha = 1;
    // Light on the floor goes under the notes: an effect never covers what has to be read
    lights(v);
    // A pressed lane lights its socket in its deck's colour (the pads themselves are under the thumbs)
    const pads = v.pads;
    if (pads && (pads[0] | pads[1] | pads[2] | pads[3])) {
      x.globalCompositeOperation = 'lighter'; x.globalAlpha = calm ? 0.3 : 0.5;
      for (let i = 0; i < 4; i++) if (pads[i]) blit(S.press[i >> 1], px(i + 0.5, 1), g.ly, 1, 1);
      x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1;
    }

    // (a step back in time, as when a coach step is played again: look at every note again)
    if (beat < tm.prev - 0.5) { nLo = 0; gLo = 0; }
    tm.prev = beat;
    const past = beat - travel * 0.5, ahead = beat + travel, N = notes.length;
    while (nLo < N && notes[nLo].beat + notes[nLo].len < past) nLo++;
    let nHi = nLo;
    while (nHi < N && notes[nHi].beat < ahead) nHi++;
    // Ribbons go under everything. One that reaches into the dark at the far end is rubbed out there (notes and
    // gates fade by themselves, which costs nothing; this pass is only paid while such a ribbon is in sight)
    hazy = false;
    for (let i = nLo; i < nHi; i++) {
      const n = notes[i], state = ns ? ns[i] : 0;
      if (n.len > 0 && state !== 5 && n.type !== 'end') ribbon(n, state === 1 ? 3 : state, beat, nt ? nt[i] : 0);
    }
    if (hazy) {
      x.globalCompositeOperation = 'destination-out'; x.fillStyle = GR.haze;
      x.fillRect(px(0, FAR), g.fy - 2, 4 * g.lw * FAR, ry(sc(1 - HAZE)) - g.fy + 2);
      x.globalCompositeOperation = 'source-over';
    }
    // Gates: 0 to come, 3 chosen (EASY: that lane's part lit), 2 wrong (grey, falls on), 1 right (it burst)
    while (gLo < gates.length && gates[gLo].beat < past) gLo++;
    for (let i = gLo; i < gates.length; i++) {
      const gt = gates[i], state = gs ? gs[i] : 0;
      if (gt.beat >= ahead) break;
      if (state === 1) continue;
      const u = (gt.beat - beat) / travel, s = sc(u), y = py(s);
      x.globalAlpha = (state === 2 ? 0.8 : 1) * fade(u);
      if (state === 2) { blit(S.gateGrey, g.mx, y, s, s); continue; }
      blit(gt.drop ? S.gateDrop : S.gate, g.mx, y, s, s);
      if (state === 3 && v.chosen >= 0 && v.chosen <= 3) blit(S.lit[v.chosen < 2 ? 0 : 1], px(v.chosen + 0.5, s), y, s, s);
    }
    if (endBeat < ahead && endBeat > past && v.end !== 1) {
      const u = (endBeat - beat) / travel, s = sc(u);
      x.globalAlpha = fade(u);
      blit(v.end === 2 ? S.endGrey : S.end, g.mx, py(s), s, s);
    }
    // The thin line that joins a DOUBLE, then the notes themselves
    x.fillStyle = '#ffffff';
    for (let i = nLo; i < nHi; i++) {
      const n = notes[i];
      if (!(n.pair > i) || n.pair >= N || (ns && (ns[i] || ns[n.pair]))) continue;
      const u = (n.beat - beat) / travel, s = sc(u), h = Math.max(1, 2.5 * s), xa = px(n.lane + 0.5, s), xb = px(notes[n.pair].lane + 0.5, s);
      x.globalAlpha = 0.7 * fade(u);
      x.fillRect(Math.min(xa, xb), snap(py(s) - h / 2), Math.abs(xb - xa), h);
    }
    for (let i = nLo; i < nHi; i++) {
      const n = notes[i], state = ns ? ns[i] : 0, type = n.type;
      if (state === 5 || type === 'end') continue;
      const wide = type === 'wide', flick = type === 'flick', X = wide ? n.deck * 2 + 1 : n.lane + 0.5, long = n.len > 0;
      if (state === 0 || (state === 2 && !long)) {
        // To come, or missed: a missed note goes grey and falls on past the line
        const u = (n.beat - beat) / travel, s = sc(u);
        x.globalAlpha = fade(u);
        blit(state ? (wide ? S.wideGrey : flick ? S.flickGrey : S.tapGrey) : wide ? S.wide[n.deck] : flick ? S.flick[n.deck] : S.tap[n.deck], px(X, s), py(s), s, s);
        // (a flick to come: its echo leaves the arrow's tip and fades, twice a beat; still in calm mode)
        if (flick && !state && !calm) {
          const ph = (beat * 2) % 1, f = ph < 0 ? ph + 1 : ph;
          x.globalAlpha = fade(u) * (1 - f) * 0.9;
          blit(S.flickEcho[n.deck], px(X, s), py(s) - (g.nh * (0.5 + FLICK_GAP + 0.45 + 1.1 * f) + flickArm(g.nw, g.nh) * 0.9) * s, s, s);
        }
      } else if (state === 1 && !long) {
        // Hit: it bursts where it was hit (above the line when early, on it when on time)
        const age = nt ? beat - nt[i] : 1;
        if (calm || age < 0 || age >= 0.3) continue;
        const f = 1 - age / 0.3, s = sc((n.beat - nt[i]) / travel), z = s * (1 + 0.45 * (1 - f));
        x.globalCompositeOperation = 'lighter'; x.globalAlpha = f;
        blit(wide ? S.wide[n.deck] : flick ? S.flick[n.deck] : S.tap[n.deck], px(X, s), py(s), z, z);
        x.globalCompositeOperation = 'source-over';
      } else if (long && (state === 3 || state === 1) && beat < n.beat + n.len) {
        // Held: a light rides the line where the ribbon is being eaten
        const Xn = laneX(n, Math.max(0, beat - n.beat)), z = calm ? 1 : 1 + 0.07 * Math.sin(beat * 6.2832);
        x.globalAlpha = 1;
        blit(S.puck[Xn < 2 ? 0 : 1], px(Xn, 1), g.ly, z, z);
      }
    }
    x.globalAlpha = 1;

    overlays();
    hud(v, dt);
    corners(v);
    moments(v);
  }

  // One frame. The effects' clock stands still while the game is paused (the field is frozen under the count)
  function frame(v) {
    if (!g.ok || !v) return;
    const t = v.now >= 0 ? v.now : performance.now(), dt = t - tm.last, live = !v.paused && dt > 0 && dt < 250;
    tm.last = t;
    if (live) { tm.T += dt; watch(dt); }
    tm.beat = v.beat || 0;
    lastView = v;
    draws = 0;
    draw(v, live ? dt : 0);
    st.draws = draws;
  }

  function reset(o) {
    o = o || NONE;
    chart = o.chart || null;
    notes = (chart && chart.notes) || []; gates = (chart && chart.gates) || [];
    endBeat = chart && Number.isFinite(chart.endBeat) ? chart.endBeat : 1e9;
    travel = ((chart && chart.travel) || 8) / (o.speed > 0 ? o.speed : 1);
    calm = !!o.calm;
    sect = 0; zoneN = 2; roadKey = -1; greyUntil = burstBeat = dipT = comboT = rankT = -1e9;
    nLo = gLo = 0; tm.prev = tm.beat = 0; lastView = null;
    tm.score = 0; tm.crowd = 50; comboSeen = 0; rankSeen = 0; mKind = 0;
    eK.fill(0); kL.fill(0); kI = 0;
    // (the effects get their own numbers, the same every round: a test sees the same sparks twice)
    rnd = ARC.rng(ARC.hash32('toybox-arcade|field'));
    if (g.ok) road();
  }
  // The room's light: the section of the song and the crowd zone, both told on bar lines only
  function section(kind) { const i = SECTIONS.indexOf(kind); if (i >= 0) sect = i; }
  function zone(z) { zoneN = ARC.clamp(Math.round(z) || 0, 0, 3); }
  // Note speed changed in the pause panel: only the picture changes
  function speed(x) { if (chart && x > 0) travel = (chart.travel || 8) / x; }

  ARC.field = { mount, layout, theme, reset, section, zone, speed, frame, fx, laneAt, project, stats };
})();
