#!/usr/bin/env node
// Raises the ?v= of the given files wherever they are loaded: in every page's tags and in the script strings that
// load a file later (shared/toybox.js, review/index.html). Run it for each shared file a change touched, before
// shared/tools/bump_build.js:
//   node shared/tools/bump.js shared/ui.css shared/toybox.css
//   node shared/tools/bump.js --same acca/shared/acca.css acca/shared/study.js    (one number for all of them)
// The version is YYYY-MM-DD.N (UTC date; N counts up within a day, above every number in use for that file).
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const args = process.argv.slice(2), same = args.includes('--same'), targets = args.filter(a => a !== '--same').map(a => a.replace(/\\/g, '/').replace(/^\.\//, ''));
if (!targets.length) { console.error('usage: node shared/tools/bump.js [--same] <file> [<file> ...]'); process.exit(1); }
targets.forEach(t => { if (!fs.existsSync(path.join(ROOT, t))) { console.error('no such file: ' + t); process.exit(1); } });

const files = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.') || e.name === 'node_modules' || e.name === 'tools') continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p); else if (/\.(html|js)$/.test(e.name)) files.push(p);
  }
})(ROOT);

// A reference is a path ending in the file's name and ?v=<version>. In a page it is read from the page's folder; in a
// script a `${root}` in front means the site's root.
const REF = /((?:\$\{[^}]*\}|[\w.\-/])*)\?v=(\d{4}-\d{2}-\d{2})\.(\d+)/g;
const pointsTo = (file, ref, target) => {
  if (path.basename(ref.replace(/\$\{[^}]*\}/g, '')) !== path.basename(target)) return false;
  if (ref.includes('${')) return ref.replace(/^.*\}/, '') === target;
  if (ref.startsWith('/toybox/')) return ref.slice('/toybox/'.length) === target;
  const from = path.relative(ROOT, path.dirname(file)).replace(/\\/g, '/');
  if (path.posix.normalize(path.posix.join(from, ref)) === target) return true;
  // A script names files as its pages see them (one folder below the root, such as review/): try that too
  return file.endsWith('.js') && path.posix.normalize(path.posix.join('x', ref)) === target;
};
const today = new Date().toISOString().slice(0, 10);
const texts = new Map(files.map(f => [f, fs.readFileSync(f, 'utf8')]));
const next = {};
for (const t of targets) {
  let best = ['0000-00-00', 0];
  for (const [f, s] of texts) { let m; REF.lastIndex = 0; while ((m = REF.exec(s))) if (pointsTo(f, m[1], t) && (m[2] > best[0] || (m[2] === best[0] && +m[3] > best[1]))) best = [m[2], +m[3]]; }
  next[t] = best[0] >= today ? [best[0], best[1] + 1] : [today, 1];
}
if (same) { const top = Object.values(next).sort((a, b) => (a[0] === b[0] ? b[1] - a[1] : a[0] < b[0] ? 1 : -1))[0]; targets.forEach(t => { next[t] = top; }); }
const count = Object.fromEntries(targets.map(t => [t, 0]));
for (const [f, s] of texts) {
  const out = s.replace(REF, (all, ref) => { const t = targets.find(x => pointsTo(f, ref, x)); if (!t) return all; count[t]++; return `${ref}?v=${next[t][0]}.${next[t][1]}`; });
  if (out !== s) fs.writeFileSync(f, out);
}
targets.forEach(t => console.log(`${t} -> ${next[t][0]}.${next[t][1]} in ${count[t]} places`));
if (targets.some(t => !count[t])) { console.error('a file above is loaded nowhere with a ?v='); process.exit(1); }
