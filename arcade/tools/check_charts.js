// Checks every chart the arcade can deal: node arcade/tools/check_charts.js [--verbose]
// For every stage of every pack and every difficulty (and the 1-minute mix of every pack) it builds the song and
// the chart exactly as the page does, runs ARC.chart.check (the two-thumb rules, the room around every word),
// verifies the form (a gate on every section's first downbeat, the drop gate, the END bar on a downbeat) and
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
// Presses per second, answers included, at the pack's club tempo (the design's targets; EASY must not be busier than
// the demo was). Since 2026-11-17 NORMAL and above play faster (song.tempoOf); the target is held to the density
// alone, so each chart's rate is read back at its club tempo, and the rate actually played is printed beside it
const TARGET = { EASY: [0.5, 0.75], NORMAL: [1.1, 1.5], HARD: [1.45, 1.95], EXTREME: [2.2, 3.0] };

let violations = 0, charts = 0, digest = 2166136261;
const per = {}, club = {}, types = {}, lengths = {};
DIFFS.forEach(d => { per[d] = []; club[d] = []; types[d] = {}; lengths[d] = []; });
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
  per[chart.diff].push(chart.stats.perSecond);
  club[chart.diff].push(chart.stats.perSecond * (ARC.song.CLUB_BPM[opts.bpmSlot] || 120) / song.bpm);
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
  const p = stat(club[d]), q = stat(per[d]), l = stat(lengths[d]), [lo, hi] = TARGET[d];
  const total = Object.values(types[d]).reduce((a, b) => a + b, 0);
  const share = Object.entries(types[d]).map(([k, v]) => `${k} ${(100 * v / total).toFixed(1)}%`).join(', ');
  const ok = p.med >= lo && p.med <= hi;
  if (!ok) off++;
  console.log(`${d.padEnd(8)} presses/s at the club tempo min ${p.min.toFixed(2)} median ${p.med.toFixed(2)} max ${p.max.toFixed(2)} (target ${lo}-${hi}${ok ? '' : ': OUTSIDE'}); as played median ${q.med.toFixed(2)} max ${q.max.toFixed(2)} | length ${mmss(l.min)}-${mmss(l.max)}, median ${mmss(l.med)} | ${share}`);
}
if (verbose) {
  const { song, chart } = one('hsk1/1/EASY (again, for show)', { trackId: 'hsk1', stage: 1, words: 51, diff: 'EASY', bpmSlot: 120 });
  console.log('hsk1/1 EASY:', song.form.map(s => `${s.kind} ${s.bars}`).join(', '), '|', chart.notes.length, 'notes,', song.gates.length, 'gates');
}
console.log(`digest ${digest.toString(16)} | violations ${violations}${off ? ` | ${off} difficulties outside their target` : ''}`);
process.exit(violations ? 1 : 0);
