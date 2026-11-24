// ACCA exam prep: the formulae and tables a paper's exam gives (MA: ACCA's formulae sheet lists regression, the
// economic order and batch quantities, the mean, standard deviation, variance, coefficient of variation and expected
// value, and gives a present value table, an annuity table and a table of the normal distribution; read
// 2026-11-21, UTC). The formulae are written here in this app's own notation, and every table value is worked out
// in this file (they are mathematics, rounded as the exam's tables are: 3 decimal places for discount factors, 4 for
// the normal distribution), so nothing is copied. AccaFormulae.open() shows them in a sheet over the page.
// PM (<body data-paper="pm">): its formulae sheet gives regression, the learning curve and the demand curve, and no
// tables (as on ACCA's PM mock exams; read 2026-11-24, UTC). FM (data-paper="fm"): ACCA's FM formulae sheet (economic
// order quantity, the Miller-Orr model, CAPM, the asset beta, the growth model, Gordon's growth approximation, WACC, the
// Fisher formula, purchasing power and interest rate parity) and the present value and annuity tables (read
// 2026-11-24, UTC).
(() => {
  'use strict';
  const RATES = Array.from({ length: 20 }, (_, i) => i + 1), YEARS = Array.from({ length: 15 }, (_, i) => i + 1);
  const pv = (r, n) => Math.pow(1 + r / 100, -n);
  const annuity = (r, n) => (1 - Math.pow(1 + r / 100, -n)) / (r / 100);
  // The area under the standard normal curve between the mean and z standard deviations above it, Φ(z) − 0.5. erf by
  // its Maclaurin series, which converges fast for the |x| < 2.3 used here (z up to 3.09): exact to far beyond the
  // 4 places shown
  function erf(x) {
    let sum = 0, term = x, n = 0;
    while (Math.abs(term) > 1e-17 && n < 200) { sum += term / (2 * n + 1); n++; term *= -x * x / n; }
    return 2 / Math.sqrt(Math.PI) * sum;
  }
  const area = z => erf(z / Math.SQRT2) / 2;
  const f3 = v => v.toFixed(3), f4 = v => v.toFixed(4);

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const frac = (top, bottom) => `<span class="fx-frac"><span>${top}</span><span>${bottom}</span></span>`;
  const root = x => `<span class="fx-root">√<span>${x}</span></span>`;
  const S = 'Σ';
  const FORMULAE = [
    ['Regression analysis', [
      'y = a + bx',
      `a = ${frac(`${S}y`, 'n')} − ${frac(`b${S}x`, 'n')}`,
      `b = ${frac(`n${S}xy − ${S}x${S}y`, `n${S}x<sup>2</sup> − (${S}x)<sup>2</sup>`)}`,
      `r = ${frac(`n${S}xy − ${S}x${S}y`, root(`(n${S}x<sup>2</sup> − (${S}x)<sup>2</sup>)(n${S}y<sup>2</sup> − (${S}y)<sup>2</sup>)`))}`
    ]],
    ['Economic order quantity', [`EOQ = ${root(frac('2C<sub>o</sub>D', 'C<sub>h</sub>'))}`]],
    ['Economic batch quantity', [`EBQ = ${root(frac('2C<sub>o</sub>D', `C<sub>h</sub>(1 − ${frac('D', 'R')})`))}`]],
    ['Arithmetic mean', [`x̄ = ${frac(`${S}x`, 'n')}`, `x̄ = ${frac(`${S}fx`, `${S}f`)} <em>(a frequency distribution)</em>`]],
    ['Standard deviation', [`σ = ${root(frac(`${S}(x − x̄)<sup>2</sup>`, 'n'))}`, `σ = ${root(`${frac(`${S}fx<sup>2</sup>`, `${S}f`)} − (${frac(`${S}fx`, `${S}f`)})<sup>2</sup>`)} <em>(a frequency distribution)</em>`]],
    ['Variance', ['Variance = σ<sup>2</sup>']],
    ['Coefficient of variation', [`CV = ${frac('σ', 'x̄')}`]],
    ['Expected value', [`EV = ${S}px`]]
  ];
  const PAPER_ID = document.body && document.body.dataset.paper, PM = PAPER_ID === 'pm', FM = PAPER_ID === 'fm';
  // TX (data-paper="tx"): the tax rates and allowances the exam gives, from acca/tx/data/rates.js (window.ACCA_TX_RATES)
  const TX = PAPER_ID === 'tx' && window.ACCA_TX_RATES;
  const sub = x => `<sub>${x}</sub>`;
  const FM_FORMULAE = [
    ['Economic order quantity', [`EOQ = ${root(frac('2C<sub>o</sub>D', 'C<sub>h</sub>'))}`]],
    ['Miller-Orr model', ['Return point = lower limit + (⅓ × spread)', `Spread = 3 [ ${frac('¾ × transaction cost × variance of cash flows', 'interest rate')} ]<sup>⅓</sup>`]],
    ['The capital asset pricing model', [`E(r${sub('i')}) = R${sub('f')} + β${sub('i')}(E(r${sub('m')}) − R${sub('f')})`]],
    ['The asset beta formula', [`β${sub('a')} = [ ${frac(`V${sub('e')}`, `V${sub('e')} + V${sub('d')}(1 − T)`)} β${sub('e')} ] + [ ${frac(`V${sub('d')}(1 − T)`, `V${sub('e')} + V${sub('d')}(1 − T)`)} β${sub('d')} ]`]],
    ['The growth model', [`P${sub('0')} = ${frac(`D${sub('0')}(1 + g)`, `r${sub('e')} − g`)}`, `r${sub('e')} = ${frac(`D${sub('0')}(1 + g)`, `P${sub('0')}`)} + g`]],
    ["Gordon's growth approximation", [`g = br${sub('e')}`]],
    ['The weighted average cost of capital', [`WACC = [ ${frac(`V${sub('e')}`, `V${sub('e')} + V${sub('d')}`)} ] k${sub('e')} + [ ${frac(`V${sub('d')}`, `V${sub('e')} + V${sub('d')}`)} ] k${sub('d')}(1 − T)`]],
    ['The Fisher formula', ['(1 + i) = (1 + r)(1 + h)']],
    ['Purchasing power parity and interest rate parity', [`S${sub('1')} = S${sub('0')} × ${frac(`(1 + h${sub('c')})`, `(1 + h${sub('b')})`)}`, `F${sub('0')} = S${sub('0')} × ${frac(`(1 + i${sub('c')})`, `(1 + i${sub('b')})`)}`]]
  ];
  const FM_KEY = 'C<sub>o</sub>: cost of placing one order · D: demand a year · C<sub>h</sub>: cost of holding one unit for a year · V<sub>e</sub>, V<sub>d</sub>: market values of equity and debt · T: tax rate · b: proportion of profit retained · i: money rate · r: real rate · h: inflation · c, b: the counter and base currencies';
  const PM_FORMULAE = [
    FORMULAE[0],
    ['Learning curve', ['Y = ax<sup>b</sup>', `b = ${frac('log LR', 'log 2')}`]],
    ['Demand curve', ['P = a − bQ', `b = ${frac('change in price', 'change in quantity')}`, 'a = price when Q = 0', 'MR = a − 2bQ']]
  ];
  const PM_KEY = 'Y: cumulative average time per unit to produce x units · a: time for the first unit · x: cumulative number of units · LR: learning rate as a decimal · P: price · Q: quantity demanded · MR: marginal revenue';
  const KEY = 'C<sub>o</sub>: cost of placing one order · D: demand a year · C<sub>h</sub>: cost of holding one unit for a year · R: production a year · p: probability';

  function discountTable(title, note, fn) {
    const half = [RATES.slice(0, 10), RATES.slice(10)];
    return `<section class="fx-sec"><h3>${title}</h3><p class="fx-note">${note}</p>${half.map(rs => `<div class="fx-scroll"><table class="fx-t"><thead><tr><th>n</th>${rs.map(r => `<th>${r}%</th>`).join('')}</tr></thead>
      <tbody>${YEARS.map(n => `<tr><th>${n}</th>${rs.map(r => `<td>${f3(fn(r, n))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`).join('')}</section>`;
  }
  function normalTable() {
    const cols = Array.from({ length: 10 }, (_, i) => i / 100), rows = Array.from({ length: 31 }, (_, i) => i / 10);
    return `<section class="fx-sec"><h3>Normal distribution</h3><p class="fx-note">The area under the curve between the mean and a point z standard deviations above it. z = (x − μ) / σ</p>
      <div class="fx-scroll"><table class="fx-t"><thead><tr><th>z</th>${cols.map(c => `<th>${c.toFixed(2)}</th>`).join('')}</tr></thead>
      <tbody>${rows.map(z => `<tr><th>${z.toFixed(1)}</th>${cols.map(c => `<td>${f4(area(z + c))}</td>`).join('')}</tr>`).join('')}</tbody></table></div></section>`;
  }
  let sheet = null;
  function taxSheet(R) {
    return `<p class="fx-note">${esc(R.intro || '')} ${esc(R.financeAct || '')}, tax year ${esc(R.taxYear || '')}.</p>` + (R.sections || []).map((sec, i) =>
      `<section class="fx-sec" id="fx-t${i}"><h3>${esc(sec.title)}</h3>${sec.note ? `<p class="fx-note">${esc(sec.note)}</p>` : ''}<div class="fx-scroll"><table class="fx-t fx-tax"><tbody>${(sec.rows || []).map(r =>
        `<tr>${r.map((c, j) => (j ? `<td>${esc(c)}</td>` : `<th>${esc(c)}</th>`)).join('')}</tr>`).join('')}</tbody></table></div></section>`).join('');
  }
  function build() {
    const el = document.createElement('div');
    el.className = 'fx-sheet'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-labelledby', 'fx-h'); el.lang = 'en';
    el.innerHTML = `<div class="fx-in"><header class="fx-head"><h2 id="fx-h">${TX ? 'Tax rates and allowances' : PM ? 'Formulae' : 'Formulae and tables'}</h2><button type="button" class="icon-btn" id="fx-close" aria-label="Close">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></header>
      ${PM || TX ? '' : `<nav class="fx-tabs"><a href="#fx-f">Formulae</a><a href="#fx-pv">Present value</a><a href="#fx-an">Annuity</a>${FM ? '' : '<a href="#fx-nd">Normal</a>'}</nav>`}
      <div class="fx-body">
        ${TX ? taxSheet(TX) : `<section class="fx-sec" id="fx-f"><h3>Formulae</h3>${(PM ? PM_FORMULAE : FM ? FM_FORMULAE : FORMULAE).map(([h, lines]) => `<div class="fx-f"><h4>${esc(h)}</h4>${lines.map(l => `<p>${l}</p>`).join('')}</div>`).join('')}<p class="fx-note">${PM ? PM_KEY : FM ? FM_KEY : KEY}</p></section>`}
        ${PM || TX ? '' : `<div id="fx-pv">${discountTable('Present value of 1', 'The value today of 1 received after n periods at a discount rate r: (1 + r)<sup>−n</sup>', pv)}</div>
        <div id="fx-an">${discountTable('Present value of an annuity of 1', 'The value today of 1 received at the end of each of n periods at a discount rate r: (1 − (1 + r)<sup>−n</sup>) / r', annuity)}</div>
        ${FM ? '' : `<div id="fx-nd">${normalTable()}</div>`}`}
      </div></div>`;
    el.addEventListener('click', e => {
      if (e.target === el || e.target.closest('#fx-close')) close();
      const a = e.target.closest('.fx-tabs a');
      if (a) { e.preventDefault(); const t = el.querySelector(a.getAttribute('href')); if (t) el.querySelector('.fx-body').scrollTop = t.offsetTop - el.querySelector('.fx-body').offsetTop; }
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && sheet && !sheet.hidden) close(); });
    document.body.appendChild(el);
    return el;
  }
  let back = null;
  function open() {
    sheet = sheet || build();
    back = document.activeElement;
    sheet.hidden = false; document.body.classList.add('fx-open');
    sheet.querySelector('#fx-close').focus({ preventScroll: true });
  }
  function close() {
    if (!sheet) return;
    sheet.hidden = true; document.body.classList.remove('fx-open');
    if (back && back.focus) back.focus({ preventScroll: true });
  }
  window.AccaFormulae = { open, close, pv, annuity, area };
})();
