// Light or dark: the system setting decides until the learner picks one in settings.
// Loaded in <head> before the styles render, so a saved choice shows without a flash.
// Saved on this device only, under toybox-theme ('light' or 'dark').
(function () {
  const KEY = 'toybox-theme';
  const root = document.documentElement;
  const BAR = { light: '#f7f4ee', dark: '#151412' };
  const TEXT = {
    en: 'Dark mode',
    fr: 'Mode sombre',
    'zh-Hans': '深色模式',
    ja: 'ダークモード',
    ko: '다크 모드'
  };

  function saved() {
    try { const t = localStorage.getItem(KEY); return t === 'light' || t === 'dark' ? t : null; } catch (e) { return null; }
  }
  function system() {
    return window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function current() { return saved() || system(); }

  function apply(t) {
    if (!t) return;
    root.setAttribute('data-theme', t);
    // The browser bar colour: both media variants take the chosen colour
    document.querySelectorAll('meta[name="theme-color"]').forEach(m => m.setAttribute('content', BAR[t]));
  }

  function set(t) {
    if (t !== 'light' && t !== 'dark') return;
    try { localStorage.setItem(KEY, t); } catch (e) { /* private mode: applies to this page only */ }
    apply(t);
    document.querySelectorAll('[data-theme-toggle]').forEach(sync);
  }

  function label() {
    const l = root.lang || 'en';
    return TEXT[l] || TEXT[l.split('-')[0]] || TEXT.en;
  }

  function sync(el) {
    const dark = current() === 'dark';
    if (el.type === 'checkbox') el.checked = dark;
    else el.setAttribute('aria-pressed', String(dark));
    if (el.hasAttribute('aria-label')) el.setAttribute('aria-label', label());
  }

  // A "Dark mode" switch in a study app's settings panel, built like the panel's own switches
  function mountSettings() {
    const panel = document.getElementById('settings');
    if (!panel || panel.querySelector('[data-theme-toggle]')) return;
    const model = panel.querySelector('.switch');
    if (!model) return;
    const row = document.createElement('div');
    row.className = 'set-row';
    const name = document.createElement('span');
    name.id = 'theme-label';
    const sw = model.cloneNode(true);
    const input = sw.querySelector('input');
    input.id = 'theme-switch';
    input.removeAttribute('checked');
    input.setAttribute('aria-labelledby', 'theme-label');
    input.setAttribute('data-theme-toggle', '');
    row.append(name, sw);
    const after = panel.querySelector('#lang') && panel.querySelector('#lang').closest('.set-row');
    if (after) after.after(row); else panel.append(row);
    const relabel = () => { name.textContent = label(); };
    relabel();
    sync(input);
    input.addEventListener('change', () => set(input.checked ? 'dark' : 'light'));
    new MutationObserver(relabel).observe(root, { attributes: true, attributeFilter: ['lang'] });
  }

  // Top-bar buttons on the home and course pages
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('button[data-theme-toggle]');
    if (b) set(current() === 'dark' ? 'light' : 'dark');
  });

  apply(saved());
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountSettings);
  else mountSettings();

  window.ToyboxTheme = { current, set, sync, label };
})();
