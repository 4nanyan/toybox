// Toybox service worker: keeps the pages and files already visited on the device, so they open offline.
// Pages (HTML) and other same-site files are served from the cache and refreshed in the background. A file with a
// version (?v=…) never changes under the same address, so once kept it is not fetched again (a page and its files
// always match: a new version is a new address).
// Nothing leaves the device: the cache holds only the site's own files (the fonts are among them: shared/fonts/).
const CACHE = 'toybox-v1';
self.addEventListener('install', () => self.skipWaiting());
// A page is kept once under its path, whatever its query (?set=a1, ?set=a1&o=a1c, ...): each query used to be a page of
// its own, so a new version reached one address and the others kept showing the old one (owner, 2026-11-20)
const pageKey = url => url.origin + url.pathname;
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    // (the copies kept under a query before are dropped: a file with ?v= is not a page and stays)
    .then(() => caches.open(CACHE)).then(c => c.keys().then(reqs => Promise.all(reqs.filter(r => { const u = new URL(r.url); return u.search && !/[?&]v=/.test(u.search); }).map(r => c.delete(r)))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith('/toybox/')) return;
  if (req.mode === 'navigate') {
    // Pages open from the device at once and are refreshed in the background, so a tap shows the page without waiting
    // for the network; a new version shows from the next visit (its ?v= files come with it). First visits and pages
    // not yet kept still come from the network.
    const key = pageKey(url);
    e.respondWith(caches.open(CACHE).then(c => c.match(key).then(hit => {
      const fresh = fetch(req).then(res => { if (res.ok && !res.redirected) c.put(key, res.clone()); return res; });
      if (hit) { e.waitUntil(fresh.catch(() => {})); return hit; }
      return fresh.catch(() => c.match('/toybox/'));
    })));
    return;
  }
  const versioned = /[?&]v=/.test(url.search);
  e.respondWith(caches.open(CACHE).then(c => c.match(req).then(hit => {
    if (hit && versioned) return hit;
    const fresh = fetch(req).then(res => { if (res.ok) c.put(req, res.clone()); return res; }).catch(() => hit);
    return hit || fresh;
  })));
});
