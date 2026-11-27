#!/usr/bin/env node
// Writes the part of <head> that every page but the arcade shares: the theme script (sets the theme before the first
// paint), the link to shared/ui.css (the design tokens) and the theme metas. Run it after adding a page or changing
// anything below; running it again changes nothing. `--check` only reports pages that would change (exit code 1).
//   node shared/tools/set_head.js [--check]
// Skipped: the arcade (its own look) and pages with no styles at all (the redirect stubs).
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..'), CHECK = process.argv.includes('--check');

// The theme: 'dark' or 'light' when chosen on Me (key toybox-theme, this browser only); nothing stored follows the
// device. Dark needs color-mix (the course colours' dark roles in shared/ui.css): a browser without it stays light.
// The script also keeps the browser bar's colour (theme-color) with the theme, follows the device when its setting
// changes, and leaves window.toyboxTheme for Me to apply a new choice at once.
const THEME_COLOR = '#f6f3ed', THEME_COLOR_DARK = '#13120f';   // --bg in shared/ui.css, light and dark
const THEME_SCRIPT = "(function(){var d=document.documentElement,m=window.matchMedia&&matchMedia('(prefers-color-scheme: dark)'),ok=!!(window.CSS&&CSS.supports&&CSS.supports('color','color-mix(in srgb, red 50%, blue)'));"
  + "function a(){var t=null;try{t=localStorage.getItem('toybox-theme')}catch(e){}var k=ok&&(t==='dark'||(t!=='light'&&!!m&&m.matches));if(k)d.setAttribute('data-theme','dark');else d.removeAttribute('data-theme');"
  + `var c=document.querySelector('meta[name="theme-color"]');if(c)c.setAttribute('content',k?'${THEME_COLOR_DARK}':'${THEME_COLOR}')}`
  + "a();if(m&&m.addEventListener)m.addEventListener('change',a);window.toyboxTheme=a})();";
const COLOR_SCHEME = 'light dark';
const START = '<!-- head:shared (shared/tools/set_head.js writes this block) -->', END = '<!-- /head:shared -->';

const pages = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.') || e.name === 'node_modules') continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (path.relative(ROOT, p) !== 'arcade') walk(p); } else if (e.name.endsWith('.html')) pages.push(p);
  }
})(ROOT);

let changed = 0, skipped = 0;
for (const file of pages) {
  const src = fs.readFileSync(file, 'utf8');
  if (!/<link rel="stylesheet"|<style/.test(src)) { skipped++; continue; }
  const up = path.relative(path.dirname(file), ROOT).replace(/\\/g, '/'), root = up ? up + '/' : '';
  const v = (/shared\/ui\.css\?v=([\d.-]+)/.exec(src) || [])[1] || new Date().toISOString().slice(0, 10) + '.1';
  const block = `${START}\n  <script>${THEME_SCRIPT}</script>\n  <link rel="stylesheet" href="${root}shared/ui.css?v=${v}">\n  ${END}`;
  let out = src;
  const a = out.indexOf(START), b = out.indexOf(END);
  if (a >= 0 && b > a) out = out.slice(0, a) + block + out.slice(b + END.length);
  else {
    // Before the page's first stylesheet of its own, so that a page's own rules still come later; after fonts.css
    const fonts = /^[ \t]*<link rel="stylesheet" href="[^"]*shared\/fonts\.css[^"]*">[ \t]*\n/m.exec(out);
    const first = /^[ \t]*(<link rel="stylesheet"|<style)/m.exec(fonts ? out.slice(fonts.index + fonts[0].length) : out);
    if (!first) { console.error('no place for the block: ' + path.relative(ROOT, file)); process.exit(1); }
    const at = (fonts ? fonts.index + fonts[0].length : 0) + first.index;
    out = out.slice(0, at) + '  ' + block + '\n' + out.slice(at);
  }
  out = out.replace(/<meta name="theme-color" content="[^"]*">/, `<meta name="theme-color" content="${THEME_COLOR}">`)
    .replace(/<meta name="color-scheme" content="[^"]*">/, `<meta name="color-scheme" content="${COLOR_SCHEME}">`);
  if (out !== src) { changed++; if (CHECK) console.log('would change: ' + path.relative(ROOT, file)); else fs.writeFileSync(file, out); }
}
console.log(`${pages.length - skipped} pages, ${changed} ${CHECK ? 'would change' : 'changed'}, ${skipped} without styles skipped`);
if (CHECK && changed) process.exit(1);
