// Checks every chart the arcade can deal: node arcade/tools/check_charts.js [--verbose]
// For every stage of every pack and every difficulty (and the 1-minute mix of every pack) it builds the song and
// the chart exactly as the page does, runs ARC.chart.check (the two-thumb rules, the room around every word),
// verifies the form (a gate on every section's first downbeat, the drop gate, the END bar on a downbeat) and
// checks what a chart cannot see by itself (never more than two contacts at any onset, held long notes counted; a
// word's GOOD window never meets a note's at the top pitch; the busiest 4 bars; the shortest time between two words
// and the time a word is on screen),
// prints how busy each difficulty is against its target, the share of note kinds and a digest of all charts:
// a change of the generator changes the digest, so it is never changed by accident. Exit code 1 on any violation.
// No dependencies. Stage sizes come from the PACK_SIZES block of arcade/index.html, the packs from arcade/packs.js.
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const DIR = path.join(__dirname, '..');
const verbose = process.argv.includes('--verbose');

global.window = {};
require(path.join(DIR, 'core.js'));
const page = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
const block = /\/\/ PACK_SIZES:START[\s\S]*?const PACK_SIZES = (\{[\s\S]*?\});\s*\/\/ PACK_SIZES:END/.exec(page);
if (!block) { console.error('PACK_SIZES block not found in arcade/index.html'); process.exit(1); }
const PACK_SIZES = vm.runInNewContext('(' + block[1] + ')');
global.PACK_SIZES = PACK_SIZES;
require(path.join(DIR, 'packs.js'));
require(path.join(DIR, 'song.js'));
require(path.join(DIR, 'chart.js'));
const ARC = window.ARC;
const DIFFS = ARC.DIFF_IDS;
// Presses per second, answers included (the design's targets; EASY must not be busier than the demo was)
// Floors: the medians before 2026-11-17 (no difficulty gets less busy); ceilings: headroom chosen above the tuned
// medians (no standard: they only catch a generator that runs away)
const TARGET = { EASY: [0.5, 0.75], NORMAL: [1.38, 1.6], HARD: [1.77, 2.6], EXTREME: [2.32, 4.0] };
// Busiest 4 bars at the top pitch (+8 %), presses per second: at most Project Sekai Master's highest whole-song
// average in our sample (6.47 taps/s, 7 Master charts: tap_count / music_time); EASY at most the old EASY's (1.07,
// mean of the 5 measured stages)
const PEAK_MAX = { EASY: 1.07, NORMAL: 6.5, HARD: 6.5, EXTREME: 6.5 }, TOP = 1.08;
// Word pace: the shortest time from one word's gate to the next at the top pitch, s: the old EXTREME's shortest
// (4 beats at 183 BPM); EASY: today's (8 beats at 124 BPM). This is gate to gate, not reading time: the old arcade
// showed the next question as soon as one was answered, the new one keeps the answer up for HOLD_OK or HOLD_MISS
// beats (chart.js), so a word is on screen for less
const WORD_MIN = { EASY: 3.87, NORMAL: 1.31, HARD: 1.31, EXTREME: 1.31 };
// Time on screen after a right word (the slot less HOLD_OK), at the top pitch, s: at least the old arcade's own
// figure for reading, choosing and tapping a known word ("about a second", its EXTREME PERFECT answer time of 1000 ms,
// arcade.js DIFFS). After a miss (the slot less HOLD_MISS, the right word being shown) it is printed, not held to a
// floor; next to it the old EXTREME's like-for-like times at its top tempo (169 BPM + 8 %): 1.315 s after a right
// word, 1.145 s after a miss (its next question came once the 170 ms GOOD window had closed)
const READ_MIN = 1.0, OLD_SCREEN = 'old EXTREME 1.315 / 1.145 s';
const wordMins = {}, okMins = {}, missMins = {};
ARC.DIFF_IDS.forEach(d => { wordMins[d] = []; okMins[d] = []; missMins[d] = []; });
const peaks = {}; ARC.DIFF_IDS.forEach(d => { peaks[d] = []; });

let violations = 0, charts = 0, digest = 2166136261;
const per = {}, types = {}, lengths = {};
DIFFS.forEach(d => { per[d] = []; types[d] = {}; lengths[d] = []; });
const fail = (where, msg) => { violations++; if (violations <= 40) console.error(`VIOLATION ${where}: ${msg}`); };
const eat = s => { for (let i = 0; i < s.length; i++) { digest ^= s.charCodeAt(i); digest = Math.imul(digest, 16777619) >>> 0; } };

function one(where, opts) {
  const song = ARC.song.build(opts), chart = ARC.chart.build(song);
  charts++;
  ARC.chart.check(chart, song).forEach(v => fail(where, v));
  // Form: contiguous, covers the track; every section's first downbeat has a gate (after the intro); the drop gate
  let at = 0;
  song.form.forEach(s => {
    if (s.bar !== at) fail(where, `form not contiguous at bar ${s.bar}`);
    at += s.bars;
    if (s.kind !== 'intro' && !song.gates.some(g => g.beat === s.bar * 4)) fail(where, `no gate on the first downbeat of ${s.kind} at bar ${s.bar}`);
    if (s.kind === 'drop' && !song.gates.some(g => g.beat === s.bar * 4 && g.drop)) fail(where, `no drop gate at bar ${s.bar}`);
  });
  if (at !== song.bars) fail(where, `form covers ${at} of ${song.bars} bars`);
  if (song.form[song.form.length - 1].kind !== 'drop' && song.gates.length) fail(where, 'does not end in a DROP');
  if (song.endBeat % 4 !== 0 || song.endBeat < (song.gates.length ? song.gates[song.gates.length - 1].beat + 4 : 0)) fail(where, 'END bar');
  if (song.gates.length !== opts.words) fail(where, 'one gate per word');
  // Music a synth can play and a phone can sound: pitches in range, a silent beat before every DROP after a BUILD
  song.hook.forEach(n => { if (n.midi < 60 || n.midi > 88) fail(where, `hook pitch ${n.midi}`); });
  for (let bar = 0; bar < song.bars; bar++) {
    for (let z = 0; z < 4; z++) {
      const seen = new Set();
      song.backing(bar, z).forEach(e => {
        const k = e.part + '@' + e.beat + (e.part === 'stab' || e.part === 'pad' ? '' : ':' + e.midi);
        if (seen.has(k)) fail(where, `two ${e.part} events at beat ${e.beat}`);
        seen.add(k);
        if (e.part === 'bass' && (e.midi < 28 || e.midi > 57)) fail(where, `bass pitch ${e.midi}`);
        if (e.beat < bar * 4 || e.beat >= bar * 4 + 4) fail(where, `event outside its bar ${bar}`);
      });
    }
    const s = song.sectionAt(bar);
    if (s.kind === 'build' && bar === s.bar + s.bars - 1 && song.backing(bar, 3).some(e => e.beat >= bar * 4 + 3 && e.part !== 'riser' && e.part !== 'pad')) fail(where, `the beat before the drop is not silent (bar ${bar})`);
  }
  // Peak: the most presses in 16 beats from any press (gates included), at the top pitch
  const P = chart.notes.map(n => n.beat).concat(song.gates.map(g => g.beat)).sort((a, b) => a - b);
  let pk = 0;
  for (let i = 0, j = 0; i < P.length; i++) { while (j < P.length && P[j] < P[i] + 16 - 1e-6) j++; pk = Math.max(pk, j - i); }
  const pps = pk / (16 * 60 / (song.bpm * (song.diff === 'EASY' || song.mix ? 1 : TOP)));
  peaks[chart.diff].push(pps);
  if (pps > PEAK_MAX[song.diff] + 1e-9) fail(where, `peak ${pps.toFixed(2)} presses/s`);
  // Word pace (gate to gate) and time on screen (after a right word, after a miss), shortest, at the top pitch
  const topSpb = 60 / (song.bpm * (song.diff === 'EASY' || song.mix ? 1 : TOP));
  let wmin = Infinity, okMin = Infinity, missMin = Infinity;
  for (let i = 1; i < song.gates.length; i++) {
    const gap = song.gates[i].beat - song.gates[i - 1].beat;
    wmin = Math.min(wmin, gap * topSpb);
    okMin = Math.min(okMin, (gap - ARC.chart.HOLD_OK) * topSpb);
    missMin = Math.min(missMin, (gap - ARC.chart.HOLD_MISS[song.diff]) * topSpb);
  }
  if (Number.isFinite(wmin)) {
    wordMins[song.diff].push(wmin); okMins[song.diff].push(okMin); missMins[song.diff].push(missMin);
    if (wmin < WORD_MIN[song.diff] - 1e-9) fail(where, `a word ${wmin.toFixed(3)} s after the one before`);
    if (okMin < READ_MIN - 1e-9) fail(where, `a word on screen ${okMin.toFixed(3)} s after a right word`);
  }
  // Contacts: at every onset, presses there plus long notes held across it, never more than two
  const body = chart.notes.filter(n => n.type !== 'end');
  body.forEach(n => {
    const at = body.filter(m => Math.abs(m.beat - n.beat) < 1e-6).length;
    const held = body.filter(m => m.len > 0 && m.beat < n.beat - 1e-6 && m.beat + m.len > n.beat + 1e-6).length;
    if (at + held > 2) fail(where, `${at + held} contacts at beat ${n.beat}`);
  });
  // A word's window and its neighbours' never meet, at the top pitch: 2 x GOOD fits in the smaller of FIRST and LAST
  if (song.diff !== 'EASY') {
    const beatS = 60 / (song.bpm * (song.mix ? 1 : TOP)), room = Math.min(ARC.chart.FIRST[song.diff], ARC.chart.LAST[song.diff]) * beatS;
    if (2 * chart.win[2] / 1000 > room + 1e-9) fail(where, `windows meet: 2 x ${chart.win[2]} ms > ${(room * 1000).toFixed(0)} ms`);
  }
  per[chart.diff].push(chart.stats.perSecond);
  lengths[chart.diff].push(song.duration());
  chart.notes.forEach(n => { types[chart.diff][n.type] = (types[chart.diff][n.type] || 0) + 1; });
  eat(JSON.stringify(chart.notes) + JSON.stringify(song.gates) + JSON.stringify(song.form));
  return { song, chart };
}

for (const c of ARC.packs.COURSES) {
  for (const t of c.tracks) {
    const sizes = PACK_SIZES[t.file || t.id];
    if (!sizes || t.kind === 'mine' || t.kind === 'soon') continue;
    for (const diff of DIFFS) {
      sizes.forEach((words, i) => one(`${t.id}/${i + 1}/${diff}`, { trackId: t.id, stage: i + 1, words, diff, bpmSlot: t.bpm }));
      one(`${t.id}/mix/${diff}`, { trackId: t.id, stage: 0, words: ARC.song.mixWords(diff), diff, bpmSlot: t.bpm, mix: true, date: '2026-11-16' });
    }
  }
}
// Odd sizes: every word count from 1 to 70 (a review-box run can be any size up to 50)
for (let words = 1; words <= 70; words++) for (const diff of DIFFS) one(`size${words}/${diff}`, { trackId: 'mine-chinese', stage: 1, words, diff, bpmSlot: 110 });

const stat = a => { const s = a.slice().sort((x, y) => x - y); return { min: s[0], med: s[Math.floor(s.length / 2)], max: s[s.length - 1] }; };
const mmss = s => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;
console.log(`${charts} charts`);
let off = 0;
for (const d of DIFFS) {
  const p = stat(per[d]), l = stat(lengths[d]), [lo, hi] = TARGET[d];
  const total = Object.values(types[d]).reduce((a, b) => a + b, 0);
  const share = Object.entries(types[d]).map(([k, v]) => `${k} ${(100 * v / total).toFixed(1)}%`).join(', ');
  const ok = p.med >= lo && p.med <= hi;
  if (!ok) off++;
  const pk = stat(peaks[d]), wm = stat(wordMins[d]), om = stat(okMins[d]), mm = stat(missMins[d]);
  console.log(`${d.padEnd(8)} shortest word slot (top pitch) min ${wm.min.toFixed(3)} s | on screen after a right word min ${om.min.toFixed(3)} s, after a miss min ${mm.min.toFixed(3)} s${d === 'EXTREME' ? ` (${OLD_SCREEN})` : ''}`);
  console.log(`${d.padEnd(8)} peak 4 bars (top pitch) median ${pk.med.toFixed(2)} max ${pk.max.toFixed(2)}`);
  console.log(`${d.padEnd(8)} presses/s min ${p.min.toFixed(2)} median ${p.med.toFixed(2)} max ${p.max.toFixed(2)} (target ${lo}-${hi}${ok ? '' : ': OUTSIDE'}) | length ${mmss(l.min)}-${mmss(l.max)}, median ${mmss(l.med)} | ${share}`);
}
if (verbose) {
  const { song, chart } = one('hsk1/1/EASY (again, for show)', { trackId: 'hsk1', stage: 1, words: 51, diff: 'EASY', bpmSlot: 120 });
  console.log('hsk1/1 EASY:', song.form.map(s => `${s.kind} ${s.bars}`).join(', '), '|', chart.notes.length, 'notes,', song.gates.length, 'gates');
}
console.log(`digest ${digest.toString(16)} | violations ${violations}${off ? ` | ${off} difficulties outside their target` : ''}`);
process.exit(violations ? 1 : 0);
