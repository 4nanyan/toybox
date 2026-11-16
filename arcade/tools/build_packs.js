// Stage sizes of every arcade pack, written into arcade/index.html (PACK_SIZES), so the lobby can show a pack's
// stages, cards and cleared count without fetching the pack's data (0.2-1.2 MB each); the data is fetched when a
// stage list opens or a run starts, and the page then counts again from the data itself.
// Usage (from the repo root): node arcade/tools/build_packs.js          writes the block
//                             node arcade/tools/build_packs.js --check  writes nothing; fails if it would change
// Run it whenever a pack's data changes (sentences/data/*.js, chinese/*/data.js, arcade/data/scripts.js) or a
// pack is added to ALL_COURSES. The packs, their kinds and the rules below are read from arcade/packs.js, and
// the few lines copied here are checked against it, so the two cannot drift apart unnoticed.
const fs = require('fs');
const vm = require('vm');
const PAGE = 'arcade/index.html', CODE = 'arcade/packs.js';
// The block lives in the page; the packs and the rules are read from the arcade's content file
const page = fs.readFileSync(PAGE, 'utf8');
const code = fs.readFileSync(CODE, 'utf8');

// Lines of arcade/packs.js this script mirrors: if one changes, change it here too
const MIRRORED = [
  "const plain = s => s.replace(/[[\\]]/g, '');",
  "const KANJI_READ = /([\\u3400-\\u9fff\\uf900-\\ufaff々〆ヶ]+)\\{([^}]+)\\}/g;",
  "const sentText = (s, taught) => (taught === 'ja' ? plain(s).replace(KANJI_READ, '$1').replace(/\\s+/g, '') : plain(s).trim());",
  "const sentWordOf = (c, data) => { const wc = Math.max(0, (data.cols || []).indexOf(c.lang)); return r => sentText(r[wc], c.lang); };",
  "const padFits = (c, t, data) => { const w = sentWordOf(c, data); return r => t.kind !== 'words' || w(r).length <= PAD_MAX; };"
];
for (const line of MIRRORED) if (!code.includes(line)) throw new Error(`${CODE} no longer has: ${line}`);
const plain = s => s.replace(/[[\]]/g, '');
const KANJI_READ = /([㐀-鿿豈-﫿々〆ヶ]+)\{([^}]+)\}/g;
const sentText = (s, taught) => (taught === 'ja' ? plain(s).replace(KANJI_READ, '$1').replace(/\s+/g, '') : plain(s).trim());

const constant = name => {
  const m = new RegExp(`const ${name} = ([^;\\n]+);`).exec(code);
  if (!m) throw new Error(`${name} not found in ${CODE}`);
  return vm.runInNewContext(`(${m[1]})`);
};
const PAD_MAX = constant('PAD_MAX'), ZH_SETS = constant('ZH_SETS'), SENT_KINDS = constant('SENT_KINDS');

// Packs: the lines of ALL_COURSES that name a data file, with the language of their course
const tracks = [];
{
  const from = code.indexOf('const ALL_COURSES = ['), to = code.indexOf('\n  ];', from);
  if (from < 0 || to < 0) throw new Error(`ALL_COURSES not found in ${CODE}`);
  let lang = null;
  for (const line of code.slice(from, to).split('\n')) {
    // A course line opens its tracks; other fields may sit between its id and its language
    const course = /\{ id: '[^']+',.*?\blang: '([^']+)'.*\btracks: \[/.exec(line);
    if (course) lang = course[1];
    const file = /\bfile: '([^']+)'/.exec(line), kind = /\bkind: '([^']+)'/.exec(line);
    if (!file || !kind) continue;
    // (the language decides which column holds the word and how its length is counted)
    if (!lang) throw new Error(`the pack ${file[1]} comes before any course line`);
    tracks.push({ file: file[1], kind: kind[1], lang });
  }
}

function load(file, global) {
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(file, 'utf8'), ctx);
  if (!ctx.window[global]) throw new Error(`${file} does not set ${global}`);
  return ctx.window[global];
}
const sum = a => a.reduce((x, y) => x + y, 0);
// The arcade leaves out a row it cannot ask (not a row, a missing text) instead of breaking; here such a row
// stops the build, so the sizes in the page always match what the arcade plays
const isText = v => typeof v === 'string' && v.trim() !== '';
const sound = (ok, where) => { if (!ok) throw new Error(`${where}: not a row the arcade can ask`); };

const sizes = {};
for (const t of tracks) {
  let out;
  if (SENT_KINDS[t.kind]) {
    // Word and katakana packs: one stage per part of the study app; words too long for a pad are left out
    const src = `sentences/data/${t.file}.js`, data = load(src, 'SENTENCES');
    const wc = Math.max(0, (data.cols || []).indexOf(t.lang));
    if ((data.cols || []).indexOf(t.lang) < 0) throw new Error(`${src}: no column for the language taught (${t.lang})`);
    const fits = r => t.kind !== 'words' || sentText(r[wc], t.lang).length <= PAD_MAX;
    out = [];
    for (const k of SENT_KINDS[t.kind]) {
      let at = 0;
      (data.rows[k] || []).forEach((r, i) => sound(Array.isArray(r) && r.every(isText) && sentText(r[wc], t.lang) !== '', `${src} ${k} row ${i + 1}`));
      for (const size of data.parts[k] || []) {
        const n = (data.rows[k] || []).slice(at, at + size).filter(fits).length;
        at += size;
        if (n) out.push(n);
      }
    }
  } else if (t.kind === 'zh') {
    const src = `chinese/${t.file}/data.js`, data = load(src, 'ZH_LEVEL');
    const kinds = ZH_SETS[t.file] || ['words'];
    out = kinds.flatMap(k => data.parts[k]);
    const rows = sum(kinds.map(k => data[k].length));
    if (sum(out) !== rows) throw new Error(`${t.file}: parts add up to ${sum(out)}, rows ${rows}`);
    // (hanzi, pinyin and the English meaning must be there; another language's empty cell reads English)
    kinds.forEach(k => data[k].forEach((r, i) => sound(Array.isArray(r) && r.every(v => typeof v === 'string') && isText(r[0]) && isText(r[1]) && isText(r[2]), `${src} ${k} row ${i + 1}`)));
  } else if (t.kind === 'tones') {
    const src = `chinese/${t.file}/data.js`, rows = load(src, 'ZH_LEVEL').tones;
    rows.forEach((r, i) => sound(Array.isArray(r) && isText(r[0]) && isText(r[1]) && Array.isArray(r[3]) && r[3].length === 4 && r[3].every(isText) && r[3].includes(r[0]), `${src} tones row ${i + 1}`));
    out = [rows.length];
  } else if (t.kind === 'script') {
    const src = 'arcade/data/scripts.js', rows = load(src, 'ARCADE_SCRIPTS')[t.file];
    rows.forEach((r, i) => sound(Array.isArray(r) && isText(r[0]) && isText(r[1]), `${src} ${t.file} row ${i + 1}`));
    out = [rows.length];
  } else throw new Error(`unknown kind ${t.kind} (${t.file})`);
  if (sizes[t.file]) throw new Error(`two packs use the file name ${t.file}`);
  sizes[t.file] = out;
}

const START = '    // PACK_SIZES:START (written by arcade/tools/build_packs.js; do not edit by hand)\n';
const END = '    // PACK_SIZES:END\n';
const body = '    const PACK_SIZES = {\n' + Object.entries(sizes).map(([f, s]) => `      '${f}': [${s.join(', ')}]`).join(',\n') + '\n    };\n';
const a = page.indexOf(START), b = page.indexOf(END);
if (a < 0 || b < a) throw new Error('PACK_SIZES markers not found in ' + PAGE);
const next = page.slice(0, a + START.length) + body + page.slice(b);
const check = process.argv.includes('--check');
console.log(`${tracks.length} packs, ${sum(Object.values(sizes).map(s => s.length))} stages, ${sum(Object.values(sizes).map(sum))} cards`);
if (next === page) console.log('up to date');
else if (check) { console.log('PACK_SIZES is out of date: run node arcade/tools/build_packs.js'); process.exit(1); }
else { fs.writeFileSync(PAGE, next); console.log('written to ' + PAGE); }
