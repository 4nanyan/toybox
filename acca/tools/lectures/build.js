#!/usr/bin/env node
// Makes acca/<paper>/data/lectures.js from OpenTuition's chapters (raw/<paper>.json, fetch.js) and the matching of
// videos to outcomes (map/<paper>.json, match.md). Only the video ids, lengths, titles and chapter links are written.
//   node acca/tools/lectures/build.js [paper ...]    (default: every paper with a map)
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..'), HERE = __dirname;
const papers = process.argv.slice(2).length ? process.argv.slice(2) : fs.readdirSync(path.join(HERE, 'map')).filter(f => f.endsWith('.json')).map(f => f.slice(0, -5));
for (const p of papers) {
  const raw = JSON.parse(fs.readFileSync(path.join(HERE, 'raw', `${p}.json`), 'utf8'));
  const map = JSON.parse(fs.readFileSync(path.join(HERE, 'map', `${p}.json`), 'utf8'));
  // Every video: [id, seconds, chapter, anchor, title]. A chapter with one video is taught by it whole: it takes the
  // chapter's name; otherwise a video takes its section's (the chapter's, for the ones before the first section)
  const vid = {};
  raw.chapters.forEach(c => {
    const all = c.sections.flatMap(s => s.videos);
    c.sections.forEach(s => s.videos.forEach(([id, sec]) => {
      const title = all.length === 1 || !s.anchor ? c.title : s.title.replace(/^\d+(\.\d+)*\s+/, '');
      if (!vid[id]) vid[id] = [id, sec, c.n, all.length === 1 ? '' : s.anchor, title];
    }));
  });
  // A video of a whole chapter has sections (raw/segments/<paper>.json, found in its captions); an outcome taught in
  // one of them names its start in the map (["<id>", <seconds>]) and plays from there: the tuple then also carries
  // [start, the seconds to the next section, the section's title]
  const sf = path.join(HERE, 'raw', 'segments', `${p}.json`);
  const seg = fs.existsSync(sf) ? JSON.parse(fs.readFileSync(sf, 'utf8')) : {};
  const o = {};
  Object.keys(map.o).sort().forEach(id => {
    const e = map.o[id];
    o[id] = { ch: e.ch, v: e.v.map(v => {
      const [vi, st] = Array.isArray(v) ? v : [v, 0];
      if (!vid[vi]) throw new Error(`${p} ${id}: no video ${vi}`);
      if (!st) return vid[vi];
      const ss = seg[vi], len = vid[vi][1];
      if (!ss || !(st > 0 && st < len)) throw new Error(`${p} ${id}: start ${st} of ${vi}`);
      const at = ss.filter(s => s.start <= st).pop(), next = ss.find(s => s.start > st);
      return vid[vi].concat([st, (next ? next.start : len) - st, at.title]);
    }) };
  });
  const out = { src: `https://opentuition.com/acca/${p}/notes/`, fetched: raw.fetched, chapters: raw.chapters.map(c => [c.n, c.title, c.slug]), o };
  const U = p.toUpperCase();
  const js = `// OpenTuition's free lectures for ${U}, matched to the outcomes (written by acca/tools/lectures/build.js from\n` +
    `// raw/${p}.json and map/${p}.json; do not edit by hand). Video ids and links only: the videos play from YouTube.\n` +
    `window.ACCA_${U}_LECTURES = ${JSON.stringify(out)};\n`;
  fs.writeFileSync(path.join(ROOT, p, 'data', 'lectures.js'), js);
  const n = Object.values(o).filter(e => e.v.length).length, ns = Object.values(o).filter(e => e.v.some(v => v[5])).length;
  console.log(`${p}: ${Object.keys(o).length} outcomes, ${n} with a video, ${ns} from a section, ${(js.length / 1024).toFixed(1)} KB`);
}
