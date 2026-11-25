#!/usr/bin/env node
// Raises the version of the ACCA data files: DATA_V in acca/shared/acca.js (every data file is loaded with it) and
// the ?v= of data/outcomes.js in each paper's page (the page loads the syllabus itself). Run it after any change
// under acca/<paper>/data/, then bump acca/shared/acca.js as usual (node shared/tools/bump.js --same acca/shared/*).
// The version is YYYY-MM-DD.N (UTC date; N counts up within a day).
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), FILE = path.join(ROOT, 'shared', 'acca.js');
const src = fs.readFileSync(FILE, 'utf8'), m = /const DATA_V = '(\d{4}-\d{2}-\d{2})\.(\d+)';/.exec(src);
if (!m) { console.error('DATA_V not found in acca/shared/acca.js'); process.exit(1); }
const today = new Date().toISOString().slice(0, 10), next = m[1] >= today ? `${m[1]}.${Number(m[2]) + 1}` : `${today}.1`;
fs.writeFileSync(FILE, src.replace(m[0], `const DATA_V = '${next}';`));
let n = 0;
for (const d of fs.readdirSync(ROOT)) {
  const page = path.join(ROOT, d, 'index.html');
  if (!fs.existsSync(path.join(ROOT, d, 'data', 'outcomes.js')) || !fs.existsSync(page)) continue;
  const t = fs.readFileSync(page, 'utf8'), u = t.replace(/(<script src="data\/outcomes\.js\?v=)[^"]+(")/, `$1${next}$2`);
  if (u !== t) { fs.writeFileSync(page, u); n++; }
}
console.log(`data version ${next}: acca/shared/acca.js and ${n} paper pages`);
