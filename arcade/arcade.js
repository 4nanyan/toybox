// A stand-in for the arcade's old single file. The new arcade (rebuilt 2026-11-16) does not load it: this is for
// a copy of the OLD page still kept on a visitor's device by the service worker, which is shown once more before
// the new page replaces it and asks for this address. Without it that visit would be a dead page with no tab bar.
// It waits until the kept page has been refreshed in the background, then opens the page again; if that does not
// work (offline), it at least shows the tab bar. To be removed once kept copies of the old page are gone
// (2027-01 or later).
(() => {
  'use strict';
  const tabs = () => { try { if (window.ToyboxApp) ToyboxApp.mountTabs('arcade', { dark: true }); } catch (e) {} };
  let seen = false;
  try { seen = !!sessionStorage.getItem('arcade-swap'); sessionStorage.setItem('arcade-swap', '1'); } catch (e) { seen = true; }
  // (once per visit: a page that still comes back old is left alone, with its tab bar)
  if (seen) { tabs(); document.documentElement.classList.add('arc-ready'); return; }
  const again = () => location.reload();
  if (!window.caches) { setTimeout(again, 1500); return; }
  let n = 0;
  const look = () => caches.match(location.pathname).then(r => (r ? r.text() : '')).then(t => {
    if (/core\.js\?v=/.test(t)) again(); else if (++n < 20) setTimeout(look, 250); else again();
  }).catch(again);
  look();
})();
