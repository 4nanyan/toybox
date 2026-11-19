#!/usr/bin/env node
// Raises the site's build (BUILD in shared/app.js) and the ?v= of shared/app.js in every page that loads it, so every
// page, and Me's build line, takes the new version. Run it once before each push that changes the site.
// The build is YYYY-MM-DD.N (UTC date; N counts up within a day).
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..'), APP = path.join(ROOT, 'shared', 'app.js');
const today = new Date().toISOString().slice(0, 10);
const src = fs.readFileSync(APP, 'utf8');
const m = /const BUILD = '(\d{4}-\d{2}-\d{2})\.(\d+)';/.exec(src);
if (!m) { console.error('BUILD not found in shared/app.js'); process.exit(1); }
const pages = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.') || e.name === 'node_modules') continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p); else if (e.name.endsWith('.html')) pages.push(p);
  }
})(ROOT);
// The new number is above both the old build and every ?v= of app.js in use
let best = [m[1], Number(m[2])];
const seen = /shared\/app\.js\?v=(\d{4}-\d{2}-\d{2})\.(\d+)/g;
pages.forEach(p => { let x; const t = fs.readFileSync(p, 'utf8'); while ((x = seen.exec(t))) if (x[1] > best[0] || (x[1] === best[0] && Number(x[2]) > best[1])) best = [x[1], Number(x[2])]; });
const next = best[0] === today ? `${today}.${best[1] + 1}` : today > best[0] ? `${today}.1` : `${best[0]}.${best[1] + 1}`;
fs.writeFileSync(APP, src.replace(m[0], `const BUILD = '${next}';`));
let n = 0;
pages.forEach(p => {
  const t = fs.readFileSync(p, 'utf8'), u = t.replace(/(shared\/app\.js\?v=)\d{4}-\d{2}-\d{2}\.\d+/g, `$1${next}`);
  if (u !== t) { fs.writeFileSync(p, u); n++; }
});
console.log(`build ${next}: shared/app.js and ${n} pages`);
