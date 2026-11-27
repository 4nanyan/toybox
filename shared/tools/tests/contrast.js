#!/usr/bin/env node
// Contrast of the design tokens (shared/ui.css) in both themes, by WCAG 2.2: text 4.5:1 (1.4.3), shapes that carry
// meaning 3:1 (1.4.11). The course colours come from shared/toybox.js and are checked in each of their roles with the
// mixes ui.css uses. Run it after changing a colour:  node shared/tools/tests/contrast.js
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..', '..');
const css = fs.readFileSync(path.join(ROOT, 'shared', 'ui.css'), 'utf8');
const block = re => { const m = re.exec(css); if (!m) throw new Error('block not found: ' + re); const o = {}; for (const x of m[1].matchAll(/(--[\w-]+):\s*(#[0-9a-fA-F]{6})\s*;/g)) o[x[1]] = x[2]; return o; };
const light = block(/\n:root \{([^}]*)\}/), dark = Object.assign({}, light, block(/:root\[data-theme="dark"\] \{([^}]*)\}/));
const mixOf = (role, theme) => { const m = new RegExp(`${theme ? ':root\\[data-theme="dark"\\], [^{]*' : ':root, \\[style\\*="--c"\\] '}\\{[^}]*?${role}: color-mix\\(in srgb, var\\(--c\\) (\\d+)%, (#[0-9a-f]{3,6})\\)`).exec(css.slice(css.indexOf('@supports'))); return m ? [Number(m[1]) / 100, m[2]] : null; };
const rgb = h => { h = h.length === 4 ? '#' + [...h.slice(1)].map(c => c + c).join('') : h; return [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); };
const lum = c => { const v = c.map(x => x / 255).map(x => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const mix = (a, b, p) => a.map((x, i) => Math.round(x * p + b[i] * (1 - p)));
let fails = 0, n = 0;
const check = (what, fg, bg, need) => { n++; const r = ratio(fg, bg); if (r < need) { fails++; console.log(`FAIL ${what}: ${r.toFixed(2)} (needs ${need})`); } };

const TEXT = [['--text', '--bg'], ['--text', '--surface'], ['--text', '--surface-2'], ['--text-2', '--bg'], ['--text-2', '--surface'], ['--text-2', '--surface-2'], ['--text-3', '--bg'], ['--text-3', '--surface'],
  ['--good', '--bg'], ['--good', '--surface'], ['--bad', '--bg'], ['--bad', '--surface'], ['--warn', '--bg'], ['--warn', '--surface'], ['--accent-ink', '--bg'], ['--accent-ink', '--surface']];
for (const [name, t] of [['light', light], ['dark', dark]]) {
  for (const [f, b] of TEXT) check(`${name} ${f} on ${b}`, rgb(t[f]), rgb(t[b]), 4.5);
  check(`${name} white on --good-fill`, [255, 255, 255], rgb(t['--good-fill']), 4.5);
  check(`${name} white on --bad-fill`, [255, 255, 255], rgb(t['--bad-fill']), 4.5);
  check(`${name} --on-solid on --solid`, rgb(t['--on-solid']), rgb(t['--solid']), 4.5);
}
const courses = [...fs.readFileSync(path.join(ROOT, 'shared', 'toybox.js'), 'utf8').matchAll(/^\s{6}color: '(#[0-9a-f]{6})',/gm)].map(m => m[1]).concat(light['--accent']);
const fill = mixOf('--c-fill'), inkL = mixOf('--c-ink'), inkD = mixOf('--c-ink', 'dark');
if (!fill || !inkL || !inkD || courses.length < 7) { console.error('could not read the mixes or the course colours'); process.exit(1); }
for (const h of new Set(courses)) {
  const c = rgb(h), f = mix(c, rgb(fill[1]), fill[0]), il = mix(c, rgb(inkL[1]), inkL[0]), id = mix(c, rgb(inkD[1]), inkD[0]);
  check(`${h} white on its fill`, [255, 255, 255], f, 4.5);
  for (const b of ['--bg', '--surface']) check(`${h} light ink on ${b}`, il, rgb(light[b]), 4.5);
  for (const b of ['--bg', '--surface', '--surface-2']) check(`${h} dark ink on ${b}`, id, rgb(dark[b]), 4.5);
  check(`${h} light bar on --surface-2`, f, rgb(light['--surface-2']), 3);
  check(`${h} dark bar on --surface-2`, id, rgb(dark['--surface-2']), 3);
}
console.log(fails ? `${fails} of ${n} pairs too weak` : `${n} pairs, all at or above their ratio`);
process.exit(fails ? 1 : 0);
