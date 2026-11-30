// Test helper: serves the repository to a Playwright context without any server process.
// Every request to http://toybox.test/toybox/** is answered from a directory on disk (default: the repo).
// Usage:
//   const { open } = require('<scratchpad>/lib/site.js');
//   const { browser, context, page, errors } = await open({ device: 'iPhone 13', root: '/home/user/toybox' });
//   await page.goto(ORIGIN + '/toybox/arcade/#hsk1');
const fs = require('fs');
const path = require('path');
const { chromium, devices } = require('playwright');

const ORIGIN = 'http://toybox.test';
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2', '.ico': 'image/x-icon', '.txt': 'text/plain; charset=utf-8', '.wav': 'audio/wav' };

async function route(context, root, overrides) {
  await context.route(ORIGIN + '/**', async r => {
    const url = new URL(r.request().url());
    let p = decodeURIComponent(url.pathname);
    if (!p.startsWith('/toybox/')) return r.fulfill({ status: 404, body: 'outside /toybox/' });
    p = p.slice('/toybox/'.length);
    if (p === '' || p.endsWith('/')) p += 'index.html';
    // overrides: { 'arcade/arcade.js': '/abs/path/to/another/file' } to swap single files
    const file = overrides && overrides[p] ? overrides[p] : path.join(root, p);
    if (!file.startsWith(root) && !(overrides && overrides[p])) return r.fulfill({ status: 403, body: 'no' });
    try {
      const body = fs.readFileSync(file);
      return r.fulfill({ status: 200, body, headers: { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream', 'cache-control': 'no-store' } });
    } catch (e) { return r.fulfill({ status: 404, body: 'not found: ' + p }); }
  });
  // No request may leave the site (project rule: no requests to other sites)
  await context.route(u => !u.href.startsWith(ORIGIN) && !u.href.startsWith('data:') && !u.href.startsWith('blob:'), r => { external.push(r.request().url()); return r.abort(); });
}
const external = [];

async function open(opts = {}) {
  const root = opts.root || path.resolve(__dirname, '..', '..', '..');
  const browser = opts.browser || await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'].concat(opts.args || []) });
  const dev = opts.device ? devices[opts.device] : null;
  const context = await browser.newContext(Object.assign({}, dev || { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 }, opts.context || {}, { serviceWorkers: 'block' }));
  await route(context, root, opts.overrides);
  if (opts.storage) await context.addInitScript(s => { try { Object.entries(s).forEach(([k, v]) => localStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v))); } catch (e) {} }, opts.storage);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push('pageerror: ' + (e.stack || e.message || e)));
  page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  page.on('requestfailed', q => { const u = q.url(); if (u.startsWith(ORIGIN)) errors.push('requestfailed: ' + u); });
  return { browser, context, page, errors, external };
}

module.exports = { ORIGIN, open, route, external };
