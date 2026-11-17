// The arcade's sound, part 3 of 3: the deck. It plays a song (song.js) on the one clock (audio.js) with the kit
// (synth.js): the round's track, the lobby's preview "through the wall", the result's afterglow, and every sound
// the play makes. The same code schedules the live context and offline renders (tools/listen.html, tests).
//
// Rules it keeps:
// - One clock. A sound's time is timeOf(its beat) through the tempo map, never a sum of step lengths. All times
//   in this file's interface are values of ARC.audio.now() (the master clock); ARC.audio.at() turns one into a
//   time for a node.
// - The scheduler looks 250 ms ahead, from a 25 ms timer and from the game's frames (pump), queues each event
//   once, and SKIPS an event whose time has passed: after a stalled frame the track is thinner for a moment,
//   never late.
// - The hook is in time on every device: the track itself plays both layers on the grid, the thin "tape" layer
//   always and the bright "live" layer for the notes of the chart; the player's bus has a gate that a miss
//   closes and a hit reopens. Nothing the player hears as "my note" waits for a tap to travel through the
//   output latency.
// - What the player decides after the look-ahead is never done by choosing what to schedule: the backing is
//   always scheduled in full; a right word is a one-shot at its time, a wrong one the brake and the filter.
(() => {
  'use strict';
  const ARC = window.ARC;
  const A = () => ARC.audio, S = () => ARC.synth, MIX = () => ARC.synth.MIX;
  const LOBBY_PREVIEW = true;   // one constant: false and the lobby is silent (the demo's lobby loops are gone)
  const LOOK = 0.25;            // seconds the scheduler looks ahead
  const TICK = 25;              // ms between timer pumps
  const LEAD = 0.12;            // seconds from start() to beat 0
  const STEP = 0.04;            // one pitch step: 4 % (a DJ deck's range is 8 %, two steps)
  const themeOf = id => (ARC.synth.TIMBRES[id] ? id : 'neon');

  // ---------- A run: one thing playing (a round, a loop in the lobby, an offline render) ----------
  // env: { ctx, graph, bank, now() master time, at(t) node time, heard() master time heard now, latency() s,
  //        ready() sound can be scheduled, phone (offline: which bank version), musicOff() }
  // o: { song, chart, loop: { bar, bars } | null, zone, hook and chords (levels of the tune and the chords in a
  //      loop), only: Set of parts | null }
  function makeRun(env, o) {
    const M = MIX(), song = o.song, chart = o.chart || null, loop = o.loop || null, only = o.only || null;
    const bank = env.bank, phone = env.phone;
    let ctx = null, graph = null, gD = null, gM = null, gP = null, gF = null, bassLp = null;
    const segs = [];                         // the tempo map: { beat, t, spb, step }
    let handles = [], pads = [];
    const longs = new Map();                 // chart note id -> the handle of its long live note
    let nextBar = 0, queue = [], floorBeat = -Infinity;
    let zone = o.zone == null ? 2 : o.zone, thin = false, paused = false, stopped = false;
    let pausedBeat = 0, countEnd = null, countSpb = 0.5;
    let shut = false, ticked = 4;            // a pause closed the sound; count ticks of a resume scheduled so far
    const stats = { sources: 0, voices: 0, skipped: 0 };

    // Notes by bar, so a bar's events are gathered in one go
    const byBar = (list, pick) => {
      const m = new Map();
      list.forEach((n, i) => { const b = Math.floor(n.beat / 4 + 1e-9); if (!m.has(b)) m.set(b, []); m.get(b).push(pick ? pick(n, i) : n); });
      return m;
    };
    const hookBars = byBar(song.hook || [], (n, i) => i);
    const noteBars = byBar(chart ? chart.notes.filter(n => n.type !== 'end') : []);
    // The crash and the impact of a DROP belong to the word on its first beat: the drop is earned (gate())
    const earned = new Set(chart && !loop ? (chart.gates || []).filter(g => g.drop).map(g => g.beat) : []);

    function bind() {
      ctx = env.ctx; graph = env.graph;
      if (!ctx || !graph) { ctx = graph = null; return; }
      const g = () => ctx.createGain();
      gD = g(); gM = g(); gP = g(); gF = g();
      bassLp = ctx.createBiquadFilter(); bassLp.type = 'lowpass'; bassLp.frequency.value = M.deck.openHz; bassLp.Q.value = 0.7;
      gD.connect(graph.bus.drums); gM.connect(graph.bus.music); bassLp.connect(gM); gP.connect(graph.bus.player); gF.connect(graph.bus.fx);
      handles = []; pads = []; longs.clear();
      shut = false;
    }
    bind();
    const sound = () => !!ctx && !stopped && env.ready();

    // ---- The tempo map ----
    const segAtBeat = b => { let s = segs[0]; for (let i = 1; i < segs.length && segs[i].beat <= b; i++) s = segs[i]; return s; };
    const segAtTime = t => { let s = segs[0]; for (let i = 1; i < segs.length && segs[i].t <= t; i++) s = segs[i]; return s; };
    const timeOf = b => { const s = segAtBeat(b); return s.t + (b - s.beat) * s.spb; };
    const beatAt = t => { const s = segAtTime(t); return s.beat + (t - s.t) / s.spb; };

    // (tests and listening to one part: `only` names the parts that sound)
    const allow = part => !only || only.has(part);
    const keep = h => { if (h) { handles.push(h); if (h.src) stats.sources++; else stats.voices++; } return h; };
    const voice = (name, t, dest, p) => keep(S().live(name, ctx, env.at(t), dest, p));
    const sample = (slot, t, dest, opt) => keep(bank.play(slot, env.at(t), dest, Object.assign({ phone }, opt)));

    // ---- Gathering a bar ----
    // A loop plays bars loop.bar .. loop.bar + loop.bars - 1 round and round; `rb` is the beat on the run's own
    // count, which only ever goes up
    function fetchBar(vb) {
      const sb = loop ? loop.bar + (vb % loop.bars) : vb, shift = (vb - sb) * 4;
      if (sb < 0 || sb >= song.bars) return;
      const sec = song.sectionAt(sb), evs = [{ part: 'bar', rb: vb * 4, bar: sb, sec }];
      const quiet = !!(env.musicOff && env.musicOff());
      // (the zone is read here, at most a look-ahead before the bar line: "from the next bar line on")
      if (!quiet) {
        for (const e of song.backing(sb, thin ? 0 : zone)) {
          evs.push({ part: e.part, rb: e.beat + shift, beat: e.beat, midi: e.midi, len: e.len, vel: e.vel, chord: e.chord, bar: sb, sec });
        }
        for (const i of hookBars.get(sb) || []) { const n = song.hook[i]; evs.push({ part: 'hook', rb: n.beat + shift, beat: n.beat, midi: n.midi, len: n.len, bar: sb, sec }); }
      } else if (!loop) {
        // Music switched off: a plain soft kick and hat keep the beat, as in the demo
        for (let q = 0; q < 4; q++) evs.push({ part: 'plain', kind: 'kick', rb: vb * 4 + q }, { part: 'plain', kind: 'hat', rb: vb * 4 + q + 0.5 });
      }
      for (const n of noteBars.get(sb) || []) evs.push({ part: 'lead', rb: n.beat + shift, beat: n.beat, note: n, bar: sb, sec });
      evs.sort((a, b) => a.rb - b.rb);
      for (const e of evs) queue.push(e);
    }

    function barLine(e, t) {
      const ct = env.at(t);
      bassLp.frequency.setTargetAtTime((thin ? 0 : zone) === 0 && !loop ? M.deck.coldBassHz : M.deck.openHz, ct, 0.03);
      if (loop || e.sec.kind !== 'build') return;
      // A build drains the lows from its first bar to its silent last beat (the filter is back at rest before the
      // drop's kick: measured, a filter still moving there raised that kick's peak by 3 dB)
      if (e.bar === e.sec.bar) graph.deck.rise(ct, timeOf((e.sec.bar + e.sec.bars) * 4 - 1) - t);
      // That last beat is silent: the track is cut, tails and all, and comes back on the drop's first beat
      if (e.bar === e.sec.bar + e.sec.bars - 1) {
        const a = env.at(timeOf(e.rb + 3)), b = env.at(timeOf(e.rb + 4)), lvl = thin ? M.fail.thin : 1;
        for (const g of [gD, gM]) { g.gain.setTargetAtTime(0, a, 0.008); g.gain.setTargetAtTime(lvl, b - 0.006, 0.0015); }
      }
    }

    function play(e, t) {
      if (!allow(e.part)) return;
      const v = e.vel == null ? 1 : e.vel, kind = e.sec ? e.sec.kind : '';
      const sv = v * (M.section[kind] || 1), dv = v * (M.sectionDrums[kind] || 1), cv = sv * (o.chords || 1);
      switch (e.part) {
        case 'bar': barLine(e, t); return;
        case 'kick':
          sample('kick', t, gD, { gain: dv });
          graph.pump(env.at(t), e.sec.kind === 'drop' ? M.pump.drop : M.pump.verse);
          return;
        case 'clap': case 'snare': case 'hat': case 'ohat': case 'ride':
          sample(e.part, t, gD, { gain: dv }); return;
        case 'crash': case 'impact':
          if (loop || earned.has(e.beat)) return;
          sample(e.part, t, gD, { gain: v }); return;
        case 'bass': {
          const h = sample('bass:' + e.midi, t, bassLp, { gain: sv });
          if (h) h.stop(env.at(timeOf(e.rb + e.len)) - 0.012, 0.02);
          return;
        }
        case 'stab':
          // (the long chord of the END bar is its own sound)
          sample(!loop && e.beat >= song.endBeat ? 'end' : 'stab:' + e.chord, t, gM, { gain: cv }); return;
        case 'pad': {
          const ch = song.chords[e.chord] || song.chordAt(e.bar);
          const h = voice('pad', t, gM, { tones: ch.tones, len: timeOf(e.rb + e.len) - t, vel: cv });
          if (h) pads.push(h);
          return;
        }
        case 'arp': sample('arp:' + e.midi, t, gM, { gain: cv }); return;
        case 'riser': voice('riser', t, gD, { len: timeOf(e.rb + e.len) - t, vel: v }); return;
        case 'sweep': voice('sweep', t, gD, { len: timeOf(e.rb + e.len) - t, vel: v }); return;
        case 'hook': {
          const h = sample('hook:' + e.midi, t, gM, { gain: (o.hook == null ? 1 : o.hook) * (M.section[kind] || 1) });
          if (h) h.stop(env.at(timeOf(e.rb + e.len)) - 0.005, 0.03);
          return;
        }
        case 'lead': {
          const n = e.note, long = n.len > 0;
          const h = sample((long ? 'leadL:' : 'lead:') + n.midi, t, gP, { pan: n.type === 'wide' ? (n.deck ? 0.33 : -0.33) : M.pan[n.lane] || 0 });
          if (h && long) { h.stop(env.at(timeOf(e.rb + n.len)), 0.08); longs.set(n.id, h); }
          return;
        }
        case 'plain':
          if (e.kind === 'kick') sample('kick', t, gF, { gain: M.level.count / M.level.kick });
          else sample('hat', t, gF, { gain: 1 });
          return;
        default:
      }
    }

    // ---- The scheduler ----
    function schedule(until) {
      if (stopped || paused || !segs.length) return;
      while ((loop || nextBar < song.bars) && timeOf(nextBar * 4) < until) fetchBar(nextBar++);
      if (!sound()) {
        // No sound to schedule on: the queue is only kept from growing (its times pass unheard)
        const nowT = env.now();
        let k = 0;
        while (k < queue.length && timeOf(queue[k].rb) < nowT) k++;
        if (k) queue.splice(0, k);
        return;
      }
      const nowT = env.now();
      let k = 0;
      for (; k < queue.length; k++) {
        const e = queue[k], t = timeOf(e.rb);
        if (t >= until) break;
        if (e.rb < floorBeat - 1e-6) {
          // Before the point a pause or a fail restarts from. A pad that would still be sounding there starts again
          if (e.part === 'pad' && e.rb + e.len > floorBeat + 0.5 && timeOf(floorBeat) >= nowT) {
            play(Object.assign({}, e, { rb: floorBeat, len: e.rb + e.len - floorBeat }), timeOf(floorBeat));
          }
          continue;
        }
        if (t < nowT + 0.002) { if (e.part !== 'bar') stats.skipped++; else barLine(e, nowT); continue; }
        play(e, t);
      }
      if (k) queue.splice(0, k);
      // (forget what has rung out)
      if (handles.length > 64) { const ct = ctx.currentTime; handles = handles.filter(h => h.end > ct); pads = pads.filter(h => h.end > ct); }
    }

    // ---- What the play does to the sound ----
    const cutPlan = (t, len, hz) => graph.deck.cut(env.at(t), len, hz);
    function bendPads(ct) {
      const set = [];
      for (const p of pads) {
        if (p.end < ct) continue;
        for (const osc of p.oscs) {
          try { osc.detune.setTargetAtTime(-200, ct + 0.01, 0.05); osc.detune.setTargetAtTime(0, ct + 0.19, 0.035); set.push(osc); } catch (err) {}
        }
      }
      return () => { for (const osc of set) { try { osc.detune.cancelScheduledValues(ct); } catch (err) {} } };
    }
    const R = {
      song, chart, loop, stats,
      get segs() { return segs; },
      get paused() { return paused; },
      get stopped() { return stopped; },
      get _nodes() { return { gD, gM, gP, gF, shut }; },   // (tests)
      timeOf, beatAt,
      spb: b => segAtBeat(b).spb,
      step: () => segs[segs.length - 1].step,
      // The beat heard at master time h; frozen through a pause and through the count that ends it
      beatOf(h) {
        if (paused || (countEnd != null && h < countEnd)) return pausedBeat;
        return beatAt(h);
      },
      // During the count after a pause: how many beats of it have been heard (0..4); else -1
      counting(h) { return !paused && countEnd != null && h < countEnd ? Math.max(0, 4 - (countEnd - h) / countSpb) : -1; },
      begin(t0, fadeIn) {
        segs.length = 0;
        segs.push({ beat: 0, t: t0, spb: 60 / song.bpm, step: 0 });
        if (fadeIn && ctx) {
          const ct = env.at(env.now());
          for (const g of [gD, gM, gP, gF]) { g.gain.setValueAtTime(0, ct); g.gain.linearRampToValueAtTime(1, ct + fadeIn); }
        }
      },
      schedule,
      // After the context was replaced (a stuck one rebuilt, or sound arriving in a round that began without it)
      rebind() { bind(); R.rewind(); },
      // After an outage: everything already scheduled is stale; go on from now
      rewind() {
        if (!segs.length || paused) return;
        nextBar = Math.max(0, Math.floor(beatAt(env.now()) / 4));
        queue = [];
      },
      // The context stopped: what was scheduled on it would play late when it comes back
      hush() {
        if (!ctx) return;
        const ct = ctx.currentTime;
        for (const h of handles) { try { h.stop(ct, 0.01); } catch (err) {} }
        handles = []; pads = []; longs.clear();
        // (the ticks of a count still running are among what was stopped: reopen() schedules those still ahead)
        if (countEnd != null) ticked = 0;
      },
      zone(z) { zone = ARC.clamp(Math.round(z) || 0, 0, 3); },
      // A tempo segment from atBeat on; a riser (up) or a falling tone (down) through the bar before it
      setPitch(step, atBeat) {
        if (loop || !segs.length) return false;
        const k = ARC.clamp(Math.round(step) || 0, -2, 2), last = segs[segs.length - 1];
        let b = atBeat;
        if (k === last.step || !(b > last.beat)) return false;
        // Too late for that downbeat (sounds beyond it may be scheduled already): the next bar line
        while (timeOf(b) < env.now() + LOOK + 0.05) b += 4;
        const t = timeOf(b);
        segs.push({ beat: b, t, spb: 60 / (song.bpm * (1 + STEP * k)), step: k });
        if (sound()) {
          const from = Math.max(timeOf(b - 4), env.now() + 0.03), len = t - from;
          // (a build has its own riser)
          if (len > 0.3 && k > last.step && allow('riser') && song.sectionAt(Math.floor((b - 4) / 4)).kind !== 'build') voice('riser', from, gD, { len, vel: 0.8 });
          if (len > 0.3 && k < last.step && allow('sweep')) voice('sweep', from, gD, { len, timbre: 'fall' });
        }
        return true;
      },
      hit(note, grade, t) {
        if (!sound()) return;
        graph.gate(true, env.at(t));
        // The touch: a very short, very soft sine at tap time. Off where it would be heard late
        if (env.latency() <= M.touch.maxLatency && allow('touch')) sample('tick', t, gF, {});
      },
      // (held: another long note is in the hand; its sound goes on, so the player's bus stays open)
      miss(note, t, held) {
        if (!sound()) return;
        if (!held) graph.gate(false, env.at(t));
        cutPlan(t, M.deck.dipLen, M.deck.dipHz);
        const h = note && longs.get(note.id);
        if (h) { h.stop(env.at(t), 0.05); longs.delete(note.id); }
      },
      release(note, ok, t) {
        if (!sound() || !note) return;
        const h = longs.get(note.id);
        longs.delete(note.id);
        if (!ok) { if (h) h.stop(env.at(t), 0.04); return; }
        if (allow('touch')) voice('glass', t, gF, { midi: note.midi + 12, len: 0.12, vel: 0.5 });
      },
      // A FADE's next lane is caught: the pitch glides to the chord tone that lane sounds (chart.js toneOf: on
      // EXTREME a lane is not its tone's number)
      bend(note, lane, t) {
        if (!sound() || !note) return;
        const h = longs.get(note.id), tones = song.chordAt(Math.floor(note.beat / 4)).tones;
        const to = tones[ARC.chart.toneOf(song.diff, ARC.clamp(lane, 0, 3))];
        if (h && to != null) h.bend(Math.pow(2, (to - note.midi) / 12), env.at(t), 0.03);
        if (allow('touch')) sample('scratch', t, gF, { gain: 1, rate: to >= note.midi ? 1 : 0.75 });
      },
      // A word. Returns a handle: cancel() takes it back while it is still more than 50 ms ahead
      gate(g, ok, t) {
        if (!sound() || !g || !allow('word')) return { cancel: () => true };
        const ct = env.at(t), bar = Math.floor(g.beat / 4), parts = [], undo = [];
        const own = ctx.createGain(), ownD = ctx.createGain();
        own.connect(gF); ownD.connect(gD);
        if (ok) {
          parts.push(bank.play('stab:' + song.chordIndex(bar), ct, own, { gain: M.word.stab, attack: M.word.attack }));
          parts.push(bank.play('clap', ct, own, { gain: M.word.clap }));
          graph.throwEcho(ct, M.word.throwBeats);
          undo.push(() => graph.unthrow(ct));
          if (g.drop) {
            parts.push(bank.play('crash', ct, ownD, { gain: M.word.crash, phone }));
            parts.push(bank.play('impact', ct, ownD, { gain: M.word.impact, attack: M.word.attack, phone }));
          }
        } else {
          parts.push(S().live('brake', ctx, ct, own, { tones: song.chordAt(bar).tones.slice(0, 3) }));
          undo.push(bendPads(ct));
          // (a wrong DROP word: the drop comes in dull and opens over two bars)
          graph.deck.cut(ct, g.drop ? M.deck.dullBars * 4 * R.spb(g.beat) : M.deck.brakeLen);
          undo.push(() => graph.deck.uncut(ct));
        }
        graph.gate(ok, ct);
        undo.push(() => graph.ungate(ct));
        parts.forEach(keep);
        let gone = false;
        return {
          at: t,
          cancel() {
            if (gone) return true;
            if (ct - env.at(env.now()) <= 0.05) return false;
            gone = true;
            try { own.gain.value = 0; ownD.gain.value = 0; own.disconnect(); ownD.disconnect(); } catch (err) {}
            for (const h of parts) { if (h && h.src) { try { h.src.stop(0); } catch (err) {} } if (h) h.end = 0; }
            for (const u of undo) { try { u(); } catch (err) {} }
            return true;
          }
        };
      },
      empty(t) { if (sound() && allow('touch')) sample('rim', t, gF, {}); },
      // The crowd is gone: the turntable is switched off (every voice falls an octave), a bar of nothing, then
      // the beat goes on thin
      fail(t) {
        if (thin) return;
        thin = true;
        const len = M.fail.fall;
        if (segs.length) floorBeat = Math.max(floorBeat, Math.ceil((beatAt(t + len) + 1) / 4 - 1e-9) * 4);
        if (!sound()) return;
        const ct = env.at(t);
        for (const h of handles) {
          if (h.end <= ct) continue;
          if (h.bend) h.bend(0.5, ct, len / 3);
          // (kick and bass leave early: an octave under them is rumble, and on a phone it is nothing at all)
          h.stop(ct + len * (/^(bass|kick|impact)/.test(h.slot || '') ? 0.1 : 0.75), len * 0.25);
        }
        for (const p of pads) for (const osc of p.oscs) { try { osc.detune.setTargetAtTime(-1200, ct, len / 3); } catch (err) {} }
        longs.clear();
        for (const g of [gD, gM]) g.gain.setTargetAtTime(M.fail.thin, ct + len, 0.05);
      },
      // The END bar. ok: the player's tap rings over the last chord. Not ok: the record stops
      end(ok, t) {
        if (!sound()) return;
        const ct = env.at(t);
        if (ok) {
          graph.gate(true, ct);
          if (!allow('word')) return;
          song.chordAt(song.homeBar || 0).tones.forEach((m, i) => sample('lead:' + m, t + i * 0.012, gP, { gain: M.end.top, pan: M.pan[i] || 0 }));
          graph.throwEcho(ct, 2);
          return;
        }
        for (const h of handles) {
          if (h.end <= ct) continue;
          if (h.bend) h.bend(0.5, ct, 0.17);
          h.stop(ct + 0.4, 0.12);
        }
      },
      // A pause: the music closes through the filter in 150 ms and stops
      pause(t) {
        if (paused || stopped || loop || !segs.length) return;
        pausedBeat = R.beatOf(env.heard());
        paused = true; countEnd = null; queue = [];
        if (!ctx) return;
        // (on a context that does not run this is planned for the moment it runs again: see ARC.audio.at)
        const ct = env.at(t), len = M.deck.pauseLen;
        shut = true;
        graph.deck.close(ct, len);
        for (const g of [gP, gF]) g.gain.setTargetAtTime(0, ct, len / 4);
        for (const h of handles) { try { h.stop(ct + len, 0.02); } catch (err) {} }
        handles = []; pads = []; longs.clear();
        graph.rest(ct + len);
      },
      // A resume: one bar of four kick ticks, then the track goes on from the beat it was paused on. Returns
      // the master time at which that beat sounds
      resume(t) {
        if (!paused || stopped) return t;
        const spb = segAtBeat(pausedBeat).spb, go = t + 0.05 + 4 * spb, d = go - timeOf(pausedBeat);
        for (const s of segs) s.t += d;
        paused = false; countEnd = go; countSpb = spb;
        floorBeat = Math.max(floorBeat, pausedBeat);
        nextBar = Math.max(0, Math.floor(pausedBeat / 4)); queue = [];
        ticked = 0;
        R.reopen(t);
        return go;
      },
      // The sound of a round that plays: after a pause the deck's filter and the player's buses open again and
      // the count's ticks still ahead are scheduled. Called at a resume AND whenever a context starts running:
      // on an iPhone the tap on Resume is also the tap that asks the interrupted context back, so the context
      // is still on its way when the round resumes, and nothing here may depend on it running at that instant
      reopen(t) {
        if (paused || stopped || !sound()) return;
        const ct = env.at(t);
        if (shut) {
          shut = false;
          graph.deck.open(ct, 0.03);
          for (const g of [gP, gF]) { g.gain.cancelScheduledValues(ct); g.gain.setTargetAtTime(1, ct, 0.01); }
        }
        if (countEnd != null) {
          const quiet = !!(env.musicOff && env.musicOff());
          for (; ticked < 4; ticked++) {
            const tt = countEnd - (4 - ticked) * countSpb;
            if (tt >= t + 0.02 && allow('kick')) sample('kick', tt, quiet ? gF : gD, { gain: M.level.count / M.level.kick });
          }
        }
      },
      stop(fade, t) {
        if (stopped) return;
        const f = Math.max(0.02, fade || 0);
        if (ctx) {
          const ct = env.at(t);
          for (const g of [gD, gM, gP, gF]) { try { g.gain.cancelScheduledValues(ct); g.gain.setTargetAtTime(0, ct, f / 4); } catch (err) {} }
          for (const h of handles) { try { h.stop(ct + f, 0.02); } catch (err) {} }
        }
        stopped = true; queue = []; handles = []; pads = []; longs.clear();
      }
    };
    return R;
  }

  // ---------- The simulated player (offline renders) ----------
  // play: 'perfect' (every note and word right), 'none' (no input), 'some' (a seeded mix of misses). It also does
  // what the game does around the deck: the crowd and its zone per bar, the pitch decision before each section,
  // failing. An EASY answer is armed a beat early, as the game arms an early choice
  function simulate(run, o, seconds, clockTo) {
    const { song, chart } = run, play = o.play || 'perfect';
    const diff = chart ? chart.diff : song.diff, di = Math.max(0, ARC.DIFF_IDS.indexOf(diff)), easy = di === 0;
    const win = chart ? chart.win[2] / 1000 : 0.2, rnd = ARC.rng(ARC.hash32('sim|' + song.seed + '|' + play));
    const noteCost = [-2, -4, -5, -6][di], wordCost = [-6, -10, -12, -14][di];
    const noteOk = () => (play === 'perfect' ? true : play === 'none' ? false : rnd() >= 0.15);
    const wordOk = () => (play === 'perfect' ? true : play === 'none' ? false : rnd() >= 0.25);
    let crowd = 50, failed = false, pts = 0, n = 0, misses = 0;
    const acts = [];
    const tally = (p, t) => {
      pts += p; n++; if (!p) misses++;
      crowd = ARC.clamp(crowd, 0, 100);
      if (crowd <= 0 && !easy && !failed) { failed = true; run.fail(t); }
    };
    // (the long notes played so far: a tap missed while one of them is held leaves its sound on, as in the game)
    const played = [];
    for (const note of chart ? chart.notes : []) {
      const ok = noteOk();
      if (note.type === 'end') { acts.push({ beat: note.beat, late: ok ? 0 : win, fn: t => run.end(ok, t) }); continue; }
      if (!ok) {
        const held = played.some(L => L.beat < note.beat - 1e-6 && note.beat < L.beat + L.len - 1e-6);
        acts.push({ beat: note.beat, late: win, fn: t => { run.miss(note, t, held); crowd += noteCost; tally(0, t); } });
        continue;
      }
      acts.push({ beat: note.beat, late: 0, fn: t => { run.hit(note, 'PERFECT', t); crowd += 1; tally(100, t); } });
      if (note.type === 'fade') for (let k = 1; k < note.path.length; k++) acts.push({ beat: note.beat + k, late: 0, fn: t => run.bend(note, note.path[k], t) });
      if (note.len > 0) { played.push(note); acts.push({ beat: note.beat + note.len, late: 0, fn: t => { run.release(note, true, t); crowd += 1; tally(100, t); } }); }
    }
    (song.gates || []).forEach(g => {
      const ok = wordOk(), tap = play !== 'none';
      // (no tap: the word is judged missed when its window ends)
      const late = tap ? 0 : win, early = tap && easy ? 1 : 0;
      acts.push({ beat: g.beat - early, late, fn: t => { run.gate(g, ok, early ? run.timeOf(g.beat) : t); } });
      acts.push({ beat: g.beat, late: late + 0.001, fn: t => { crowd += ok ? 6 + (g.drop ? 10 : 0) : wordCost; tally(ok ? 100 : 0, t); } });
    });
    for (let bar = 1; bar < song.bars; bar++) {
      acts.push({ beat: bar * 4 - 0.75, late: 0, fn: () => run.zone(crowd < 25 ? 0 : crowd < 50 ? 1 : crowd < 75 ? 2 : 3) });
    }
    if (!song.mix && !song.coach && o.pitch !== false) {
      song.form.slice(1).forEach(sec => {
        const at = sec.bar * 4;
        acts.push({ beat: at - 4.5, late: 0, fn: () => {
          const acc = n ? pts / n : 100, cur = run.step();
          let k = cur;
          if (n && acc >= 95 && !misses && !easy) k = Math.min(2, cur + 1);
          else if (n && (acc < 80 || crowd < 25)) k = Math.max(-2, cur - 1);
          pts = 0; n = 0; misses = 0;
          if (k !== cur) run.setPitch(k, at);
        } });
      });
    }
    // A script (tests): [{ beat, late, fn(t, run) }] with the play, or [{ time, fn(t, run) }] by the clock (a pause
    // and its resume: the beat stands still between them, and so does everything timed by the beat)
    const timed = [];
    (o.script || []).forEach(a => (a.time != null ? timed : acts).push(Object.assign({ late: 0 }, a)));
    acts.sort((a, b) => (a.beat + a.late * 2) - (b.beat + b.late * 2));
    timed.sort((a, b) => a.time - b.time);
    // The run is driven like the live one: the clock moves in small steps, the scheduler looks ahead from each
    let clock = 0, next = 0, nextTimed = 0;
    const move = to => { while (clock < to) { clock = Math.min(to, clock + 0.1); clockTo(clock); run.schedule(clock + LOOK); } };
    clockTo(0); run.schedule(LOOK);
    return {
      // Plays everything up to master time `to`
      advance(to) {
        const end = Math.min(to, seconds);
        for (;;) {
          const a = next < acts.length && !run.paused ? acts[next] : null, b = nextTimed < timed.length ? timed[nextTimed] : null;
          const ta = a ? run.timeOf(a.beat) + a.late : Infinity, tb = b ? b.time : Infinity;
          if (Math.min(ta, tb) > end) break;
          const act = tb <= ta ? b : a, t = Math.min(ta, tb);
          if (act === b) nextTimed++; else next++;
          move(t);
          act.fn(Math.max(clock, t), run);
        }
        move(end);
      }
    };
  }

  // The same scheduling code on an OfflineAudioContext. o: { song, chart, play, seconds, theme, phone } and, for
  // tests and for listening to one part: only (array of parts), raw (before the limiter), pitch: false (no
  // tempo steps), door (the lobby's filter opening over the first bar), script ([{ beat, late, fn(t, run) }]),
  // latency (seconds, for the touch rule)
  function renderOffline(o) {
    const song = o.song, chart = o.chart || null, theme = themeOf(o.theme);
    const seconds = Math.max(1, Math.min(o.seconds || Infinity, song.duration(-2) + 4));
    return S().bank({ song, theme, chart }).then(b => b.whole()).then(bank => A().offline(seconds, (ctx, graph) => {
      let clock = 0;
      const env = { ctx, graph, bank, now: () => clock, at: t => t + graph.t0, heard: () => clock, latency: () => o.latency || 0,
        ready: () => true, phone: !!o.phone, musicOff: () => !!o.musicOff };
      const spb = 60 / song.bpm;
      graph.setTempo(spb);
      graph.leadEcho(ARC.synth.TIMBRES[theme].echo);
      if (o.door) { graph.deck.door(graph.t0, 0.02); graph.deck.open(graph.t0 + LEAD, MIX().deck.doorBars * 4 * spb); }
      const run = makeRun(env, { song, chart, only: o.only ? new Set(o.only) : null });
      run.begin(LEAD);
      const sim = simulate(run, o, seconds, t => { clock = t; });
      renderOffline.last = { segs: run.segs, stats: run.stats, timeOf: run.timeOf, beatAt: run.beatAt };
      return horizon => sim.advance(horizon - graph.t0);
    }, { phone: !!o.phone, lite: o.lite == null ? !!o.phone : !!o.lite, raw: !!o.raw, sampleRate: o.sampleRate }));
  }

  // ---------- The live deck ----------
  let cuedNow = null;          // { song, chart, theme, bank }
  let round = null, loopRun = null, loopKind = '';
  let wantPreview = false, wantGlow = false, starting = null;
  let timer = 0, cueSeq = 0, listening = false, afterStop = 0;
  let roundSet = false;        // the graph has been made ready for this round (it cannot be while no context runs)
  const liveEnv = c => ({
    get ctx() { return A().ctx; }, get graph() { return A().graph; }, bank: c.bank,
    now: () => A().now(), at: t => A().at(t), heard: () => A().heard(), latency: () => A().latency,
    ready: () => A().ready(), musicOff: () => !!(ARC.prefs && ARC.prefs.music === false)
  });
  const nowT = () => A().now();

  function pump() {
    if (!round && !loopRun) return;
    const until = nowT() + LOOK;
    if (round) round.schedule(until);
    if (loopRun) loopRun.schedule(until);
  }
  function tick() {
    if (!round && !loopRun) { clearInterval(timer); timer = 0; return; }
    pump();
  }
  const wake = () => { if (!timer) timer = setInterval(tick, TICK); };

  function stopLoop(fade) {
    if (!loopRun) return;
    loopRun.stop(fade, nowT());
    loopRun = null; loopKind = '';
  }
  // The lobby's preview and the result's afterglow: a loop of the cued song through the DECK filter
  function startLoop(kind) {
    if (!cuedNow || round || !A().ready()) return;
    const M = MIX(), song = cuedNow.song, P = kind === 'preview' ? M.preview : M.afterglow, graph = A().graph;
    const had = !!loopRun, ct = A().at(nowT());
    stopLoop(P.fade);
    clearTimeout(afterStop);
    let loop = song.loop;
    if (kind === 'afterglow') {
      const v = song.form.find(s => s.kind === 'verse');
      if (v) loop = { bar: v.bar, bars: Math.min(4, v.bars) };
    }
    graph.setTempo(60 / song.bpm);
    graph.rest(ct);
    if (kind === 'preview') graph.deck.door(ct, had ? P.fade : 0.03); else graph.deck.glow(ct, had ? P.fade : 0.03);
    loopRun = makeRun(liveEnv(cuedNow), { song, chart: null, loop, zone: P.zone, hook: P.hook, chords: P.chords });
    loopKind = kind;
    loopRun.begin(nowT() + 0.08, P.fade);
    wake(); pump();
  }
  function want() {
    if (round || !cuedNow || !A().ready() || (typeof document !== 'undefined' && document.hidden)) return;
    const kind = wantGlow ? 'afterglow' : wantPreview ? 'preview' : '';
    if (!kind) return;
    if (loopRun && loopKind === kind && loopRun.song === cuedNow.song) return;
    startLoop(kind);
  }
  // The context's life: sound arriving after the first gesture, an interruption, a rebuilt context
  function listen() {
    if (listening) return;
    listening = true;
    A().onstate((state, rebuilt) => {
      if (rebuilt) {
        if (loopRun) { loopRun.stop(0, nowT()); loopRun = null; loopKind = ''; }
        if (round) { round.rebind(); roundSet = false; }
      }
      if (state === 'running') {
        // Whatever was scheduled before is stale (hush first: an event must never be scheduled twice). Then
        // what could not be done while the context was away: the graph made ready for the round (PLAY pressed
        // before the sound ran) and the sound opened again (Resume pressed before it was back)
        if (round) { round.hush(); round.rewind(); if (!roundSet) setRound(false); round.reopen(nowT()); }
        if (loopRun) { loopRun.hush(); loopRun.rewind(); }
        want(); pump();
      } else {
        if (round) round.hush();
        if (loopRun) loopRun.hush();
      }
    });
    if (typeof document !== 'undefined') {
      // (the lobby's loop does not run behind a hidden page; a round is paused by the game)
      document.addEventListener('visibilitychange', () => { if (document.hidden) stopLoop(0.1); else want(); });
    }
  }
  // The graph as a round needs it: tempo for the echo, pump and gate at rest, the theme's echo colour
  function setRound(door) {
    const g = A().graph, M = MIX();
    if (!g || !round) return;
    const ct = A().at(nowT()), spb = 60 / round.song.bpm;
    roundSet = true;
    g.setTempo(spb);
    g.rest(ct);
    g.leadEcho(ARC.synth.TIMBRES[cuedNow ? cuedNow.theme : 'neon'].echo);
    // (a paused round keeps its filter as the pause left it: its resume opens it)
    if (door) { g.deck.door(ct, 0.02); g.deck.open(A().at(round.timeOf(0)), M.deck.doorBars * 4 * spb); } else if (!round.paused) g.deck.open(ct, 0.03);
  }

  function cue(o) {
    if (!o || !o.song) return Promise.resolve(false);
    const seq = ++cueSeq, theme = themeOf(o.theme);
    listen();
    let p;
    try { p = S().bank({ song: o.song, theme, chart: o.chart || null, fresh: () => seq === cueSeq }); } catch (e) { return Promise.resolve(false); }
    return p.then(bank => {
      if (seq !== cueSeq || !bank) return false;
      cuedNow = { song: o.song, chart: o.chart || null, theme, bank };
      want();
      return true;
    }, () => false);
  }
  function preview(on) {
    wantPreview = !!on && LOBBY_PREVIEW;
    if (wantPreview) { wantGlow = false; want(); } else if (loopKind === 'preview') stopLoop(MIX().preview.fade);
  }
  function afterglow(on) {
    wantGlow = !!on;
    if (wantGlow) { wantPreview = false; if (round) stop(400); want(); } else if (loopKind === 'afterglow') stopLoop(MIX().afterglow.fade);
  }
  // PLAY. Resolves true once beat 0 has its time (at once when the sound runs; else after the gesture's unlock,
  // or after a second on the virtual clock: a round is never blocked by audio)
  function start(o) {
    if (!cuedNow) return Promise.resolve(false);
    const door = !!(o && o.door), c = cuedNow;
    listen();
    if (round) { round.stop(0.05, nowT()); round = null; }
    wantPreview = false; wantGlow = false;
    if (starting) starting.cancel();
    const go = () => {
      starting = null;
      clearTimeout(afterStop);
      stopLoop(0.1);
      round = makeRun(liveEnv(c), { song: c.song, chart: c.chart });
      round.begin(nowT() + LEAD);
      roundSet = false;
      if (A().ready()) setRound(door);
      wake(); pump();
      return true;
    };
    if (A().ready() || !A().supported) return Promise.resolve(go());
    return new Promise(res => {
      let done = false;
      const fire = ok => { if (done) return; done = true; clearInterval(iv); clearTimeout(to); res(ok ? go() : false); };
      const iv = setInterval(() => { if (A().ready()) fire(true); }, 20), to = setTimeout(() => fire(true), 1000);
      starting = { cancel: () => { starting = null; fire(false); }, spb: 60 / c.song.bpm };
    });
  }
  function stop(fadeMs) {
    if (starting) starting.cancel();
    if (!round) return;
    const f = Math.max(0.02, (fadeMs || 0) / 1000), g = A().graph;
    round.stop(f, nowT());
    round = null;
    // The graph back to rest once the fade is over (a loop that starts meanwhile sets it itself)
    clearTimeout(afterStop);
    afterStop = setTimeout(() => { if (!round && !loopRun && g && g === A().graph && A().ready()) { const ct = A().at(nowT()); g.deck.open(ct, 0.03); g.rest(ct); } }, f * 1000 + 60);
    want();
  }
  function pause() { if (round) round.pause(nowT()); }
  function resume() {
    if (!round || !round.paused) return Promise.resolve(false);
    const r = round, go = r.resume(nowT());
    pump();
    // (resolved by the clock the player hears, so the game's 3-2-1 ends with the fourth tick)
    return new Promise(res => {
      const iv = setInterval(() => {
        if (round !== r || r.stopped || r.paused) { clearInterval(iv); res(false); } else if (A().heard() >= go) { clearInterval(iv); res(true); }
      }, 15);
    });
  }
  const live = (name, ...args) => (round ? round[name](...args) : undefined);

  ARC.deck = {
    LOBBY_PREVIEW,
    cue,
    cued: () => (cuedNow ? { song: cuedNow.song, chart: cuedNow.chart, theme: cuedNow.theme } : null),
    preview, afterglow, start, stop, pause, resume, pump,
    running: () => !!round || !!starting,
    paused: () => !!round && round.paused,
    // The beat the player hears at a performance time (default: now). Negative before beat 0
    beat(perfTs) {
      if (round) return round.beatOf(A().heard(perfTs));
      return starting ? -LEAD / starting.spb : 0;
    },
    // Beats of the count after a pause that have been heard (0..4), -1 when there is no count
    counting: perfTs => (round ? round.counting(A().heard(perfTs)) : -1),
    timeOf: beat => (round ? round.timeOf(beat) : beat * (cuedNow ? 60 / cuedNow.song.bpm : 0.5)),
    beatAt: seconds => (round ? round.beatAt(seconds) : seconds / (cuedNow ? 60 / cuedNow.song.bpm : 0.5)),
    spb: beat => (round ? round.spb(beat || 0) : cuedNow ? 60 / cuedNow.song.bpm : 0.5),
    bpm: beat => 60 / ARC.deck.spb(beat),
    pitch: () => (round ? round.step() : 0),
    setPitch: (step, atBeat) => (round ? round.setPitch(step, atBeat) : false),
    zone: z => { if (round) round.zone(z); },
    hit: (note, grade) => live('hit', note, grade, nowT()),
    release: (note, ok) => live('release', note, ok, nowT()),
    bend: (note, lane) => live('bend', note, lane, nowT()),
    miss: (note, held) => live('miss', note, nowT(), !!held),
    gate: (g, ok, at) => (round ? round.gate(g, ok, Math.max(nowT(), Number.isFinite(at) ? at : 0)) : { cancel: () => true }),
    empty: () => live('empty', nowT()),
    fail: () => live('fail', nowT()),
    end: ok => live('end', ok, nowT()),
    renderOffline,
    _round: () => round, _loop: () => loopRun, _makeRun: makeRun, LOOK, LEAD
  };
})();
