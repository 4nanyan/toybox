// ACCA Financial Management (FM): the syllabus as this app teaches it, following ACCA's syllabus and study guide for
// September 2026 to June 2027 (downloaded from ACCA's site 2026-11-24, UTC; FM is an Applied Skills paper sat as a
// computer-based exam in the March, June, September and December sessions). ACCA's summary of changes says there are
// no additions, deletions or amendments for 2026/27. Area, subject area (part) and outcome codes (ref) are ACCA's;
// every outcome text is written in this app's own words (no ACCA text is copied: ACCA forbids reproducing its
// material). Several of ACCA's outcomes are taught as one where they belong together. Area H (employability and
// technology skills: working the exam software) is not taught: it has no subject matter of its own, like the same
// area in AA, FA, FR, LW, MA and PM. No subject area is split: the longest (D1, with 8 outcomes) fits in 8 app
// outcomes or fewer.
// Ids (part id, outcome id) never change once live. An outcome outside the current syllabus keeps its id and content
// with off: true (never taught, asked or counted).
window.ACCA_FM = {
  meta: {
    paper: 'FM',
    name: 'Financial Management',
    // the exam window the content aims at
    syllabus: '2026-09/2027-06',
    // what the app asks of this paper, shown on its page (written by acca/tools/counts.js)
    counts: { questions: 1384, mtq: 35, cr: 17 },
    verified: true,
    // the parts that have a content file (acca/fm/data/<part>.js); the pages load exactly these
    content: ['a1', 'a2', 'a3', 'a4', 'b1', 'b2', 'b3', 'c1', 'c2', 'c3', 'd1', 'd2', 'd3', 'd4', 'e1', 'e2', 'e3', 'e4', 'e5', 'f1', 'f2', 'f3', 'f4', 'g1', 'g2', 'g3', 'g4'],
    // The exam (ACCA's study guide, section 7 "Approach to examining the syllabus", and section 9): a three-hour
    // computer-based exam for 100 marks, all questions compulsory, with 10 extra minutes before the start to read the
    // instructions; Section A has 15 objective test questions of 2 marks; Section B has 3 objective test cases, each a
    // scenario with 5 objective test questions of 2 marks (10 marks a case); Sections A and B may come from any area;
    // Section C has 2 constructed-response questions of 20 marks, which "will mainly come from" working capital
    // management, investment appraisal and business finance (areas C, D and E); pass mark 50%. The mock draws one
    // Section C question from each entry of crAreas: two from C, D or E ('cde'), which may be the same area.
    // The exam gives a formulae sheet and tables of discount and annuity factors (study guide, section 7; their content
    // as on ACCA's FM formulae sheet, S23 edition, the one ACCA's FM "exam formulae and maths tables" page links to,
    // checked 2026-11-24): the economic order quantity (EOQ = square root of 2 x C0 x D / Ch); the Miller-Orr model
    // (return point = lower limit + 1/3 x spread; spread = 3 x (3/4 x transaction cost x variance of cash flows /
    // interest rate)^(1/3)); the capital asset pricing model (E(ri) = Rf + beta_i x (E(rm) - Rf)); the asset beta
    // formula (beta_a = Ve / (Ve + Vd(1 - T)) x beta_e + Vd(1 - T) / (Ve + Vd(1 - T)) x beta_d); the growth model
    // (P0 = D0(1 + g) / (re - g), re = D0(1 + g) / P0 + g, where D0(1 + g) may be replaced by D1); Gordon's growth
    // approximation (g = b x re); the weighted average cost of capital (WACC = Ve / (Ve + Vd) x ke + Vd / (Ve + Vd) x
    // kd(1 - T)); the Fisher formula ((1 + i) = (1 + r)(1 + h)); purchasing power parity (S1 = S0 x (1 + hc) / (1 + hb))
    // and interest rate parity (F0 = S0 x (1 + ic) / (1 + ib)). Tables: present value of 1, (1 + r)^-n, and present
    // value of an annuity of 1, (1 - (1 + r)^-n) / r, each for r = 1% to 20% and n = 1 to 15 periods. No Modigliani and
    // Miller, two-asset portfolio or normal distribution formulae or tables; a calculator is the candidate's own
    // (caseShare: 8 of the 12 Section A questions printed in ACCA's 2025-26 FM examiner's reports open with a case of over 40 words (the specimen is not public; the reports pick hard questions, so this may run high); the mock draws the same share, acca/shared/engine.js)
    exam: { minutes: 180, passMark: 50, otq2: 15, otq1: 0, mtq: 3, mtqMarks: 10, cr: 2, crMarks: 20, crAreas: ['cde', 'cde'], mtqTaskMarks: 2, caseShare: 0.67 }
  },
  areas: [
    {
      id: 'a', letter: 'A', title: 'Financial management function',
      parts: [
        { id: 'a1', code: 'A1', title: 'What financial management is', outcomes: [
          { id: 'a1a', ref: 'A1(a)', text: 'Explain what financial management is and what it is for.' },
          { id: 'a1b', ref: 'A1(b)', text: 'Explain how financial management relates to financial accounting and management accounting.' }
        ] },
        { id: 'a2', code: 'A2', title: 'Financial objectives and strategy', outcomes: [
          { id: 'a2a', ref: 'A2(a)', text: 'Discuss how financial objectives connect with corporate objectives and corporate strategy.' },
          { id: 'a2b', ref: 'A2(b)', text: 'Identify and describe financial objectives such as maximising shareholder wealth, maximising profit and growing earnings per share.' }
        ] },
        { id: 'a3', code: 'A3', title: 'Stakeholders and their objectives', outcomes: [
          { id: 'a3a', ref: 'A3(a), A3(b)', text: 'Identify a company’s stakeholders and what each wants, and discuss where their objectives clash.' },
          { id: 'a3b', ref: 'A3(c)', text: 'Discuss how managers can meet stakeholders’ objectives, using agency theory.' },
          { id: 'a3c', ref: 'A3(d)', text: 'Measure how far corporate objectives are met, with ratios such as return on capital employed, return on equity, earnings per share and dividend per share, and with total shareholder return from dividends and share price changes.' },
          { id: 'a3d', ref: 'A3(e)', text: 'Explain how reward schemes (share options, performance-related pay) and regulation (corporate governance codes, stock exchange listing rules) push managers towards stakeholders’ objectives.' }
        ] },
        { id: 'a4', code: 'A4', title: 'Objectives of not-for-profit bodies', outcomes: [
          { id: 'a4a', ref: 'A4(a)', text: 'Discuss how being not-for-profit shapes an organisation’s financial and other objectives.' },
          { id: 'a4b', ref: 'A4(b), A4(c)', text: 'Discuss value for money as an objective of not-for-profit bodies, and how their success in meeting objectives can be measured.' }
        ] }
      ]
    },
    {
      id: 'b', letter: 'B', title: 'Financial management environment',
      parts: [
        { id: 'b1', code: 'B1', title: 'The economy and government policy', outcomes: [
          { id: 'b1a', ref: 'B1(a), B1(b)', text: 'Explain the main targets of macroeconomic policy, and how fiscal, monetary, interest rate and exchange rate policies help reach them.' },
          { id: 'b1b', ref: 'B1(c)', text: 'Explain how government economic policy affects a business’s planning and decisions.' },
          { id: 'b1c', ref: 'B1(d)', text: 'Explain why competition policy, government help for business, green and sustainability policies and corporate governance rules matter to a business’s planning and decisions.' }
        ] },
        { id: 'b2', code: 'B2', title: 'Financial markets and institutions', outcomes: [
          { id: 'b2a', ref: 'B2(a)', text: 'Identify what money markets and capital markets are and what they do, at home and internationally.' },
          { id: 'b2b', ref: 'B2(b)', text: 'Explain what financial intermediaries do.' },
          { id: 'b2c', ref: 'B2(c)', text: 'Explain what a stock market and a corporate bond market do.' },
          { id: 'b2d', ref: 'B2(d)', text: 'Explain how different securities trade off risk against return.' },
          { id: 'b2e', ref: 'B2(e)', text: 'Explain how fintech is changing financial markets and institutions.' }
        ] },
        { id: 'b3', code: 'B3', title: 'Money markets', outcomes: [
          { id: 'b3a', ref: 'B3(a)', text: 'Describe how money markets give short-term liquidity to the private and public sectors, finance trade in the short term, and help manage currency and interest rate risk.' },
          { id: 'b3b', ref: 'B3(b)', text: 'Explain the part banks and other financial institutions play in the money markets.' },
          { id: 'b3c', ref: 'B3(c)', text: 'Explain and work with the main money market instruments: interest-bearing instruments, discount instruments and derivatives.' }
        ] }
      ]
    },
    {
      id: 'c', letter: 'C', title: 'Working capital management',
      parts: [
        { id: 'c1', code: 'C1', title: 'What working capital is', outcomes: [
          { id: 'c1a', ref: 'C1(a)', text: 'Describe what working capital is and what it is made of.' },
          { id: 'c1b', ref: 'C1(b)', text: 'Identify the aims of working capital management, liquidity and profitability, and discuss how they pull against each other.' },
          { id: 'c1c', ref: 'C1(c)', text: 'Discuss why working capital management is central to financial management.' }
        ] },
        { id: 'c2', code: 'C2', title: 'Inventory, receivables, payables and cash', outcomes: [
          { id: 'c2a', ref: 'C2(a)', text: 'Explain the cash operating cycle and the part played by payables and receivables.' },
          { id: 'c2b', ref: 'C2(b)', text: 'Calculate and use working capital ratios: current and quick ratios, inventory turnover, the receivables collection period, the payables payment period, and sales revenue to net working capital.' },
          { id: 'c2c', ref: 'C2(c)', text: 'Use and evaluate ways of managing inventory, including the economic order quantity model and just-in-time.' },
          { id: 'c2d', ref: 'C2(d)', text: 'Use and evaluate ways of managing receivables: checking creditworthiness, managing and collecting debts, early settlement discounts, factoring and invoice discounting, and foreign receivables.' },
          { id: 'c2e', ref: 'C2(e)', text: 'Use ways of managing payables: using trade credit well, judging early settlement and bulk purchase discounts, and handling foreign payables.' },
          { id: 'c2f', ref: 'C2(f)', text: 'Explain why a business holds cash, and manage it with cash flow forecasts, centralised treasury, the Baumol and Miller-Orr models and short-term investment.' }
        ] },
        { id: 'c3', code: 'C3', title: 'Working capital needs and funding', outcomes: [
          { id: 'c3a', ref: 'C3(a)', text: 'Calculate how much a business invests in current assets, and discuss what sets the level: the working capital cycle and terms of trade, the business’s policy and its industry.' },
          { id: 'c3b', ref: 'C3(b)', text: 'Evaluate how working capital is funded: permanent and fluctuating current assets, the cost and risk of short-term and long-term finance, the matching principle, aggressive, conservative and matching policies, and the influence of attitudes to risk, past decisions and size.' }
        ] }
      ]
    },
    {
      id: 'd', letter: 'D', title: 'Investment appraisal',
      parts: [
        { id: 'd1', code: 'D1', title: 'Investment appraisal methods', outcomes: [
          { id: 'd1a', ref: 'D1(a)', text: 'Identify and calculate the relevant cash flows of an investment project.' },
          { id: 'd1b', ref: 'D1(b), D1(c)', text: 'Calculate payback and discounted payback, and discuss how useful they are.' },
          { id: 'd1c', ref: 'D1(d)', text: 'Calculate the accounting rate of return (return on capital employed) of a project and discuss how useful it is.' },
          { id: 'd1d', ref: 'D1(e)', text: 'Calculate net present value and discuss how useful it is.' },
          { id: 'd1e', ref: 'D1(f)', text: 'Calculate the internal rate of return and discuss how useful it is.' },
          { id: 'd1f', ref: 'D1(g), D1(h)', text: 'Discuss why discounted cash flow methods beat the others, and the strengths and weaknesses of NPV against IRR.' }
        ] },
        { id: 'd2', code: 'D2', title: 'Inflation and tax in DCF', outcomes: [
          { id: 'd2a', ref: 'D2(a)', text: 'Appraise a project in real terms and in nominal terms, and discuss the two approaches.' },
          { id: 'd2b', ref: 'D2(b)', text: 'Calculate the tax effects of a project: the tax saved by tax-allowable depreciation and the tax due on taxable profit.' },
          { id: 'd2c', ref: 'D2(c)', text: 'Calculate and use discount rates before and after tax.' }
        ] },
        { id: 'd3', code: 'D3', title: 'Risk and uncertainty in appraisal', outcomes: [
          { id: 'd3a', ref: 'D3(a)', text: 'Explain how risk differs from uncertainty, with regard to probabilities and a longer project life.' },
          { id: 'd3b', ref: 'D3(b)', text: 'Apply sensitivity analysis to a project and discuss how far it helps the decision.' },
          { id: 'd3c', ref: 'D3(c)', text: 'Apply probability analysis to a project and discuss how far it helps the decision.' },
          { id: 'd3d', ref: 'D3(d)', text: 'Use and discuss simulation, adjusted payback and risk-adjusted discount rates.' }
        ] },
        { id: 'd4', code: 'D4', title: 'Lease or buy, replacement, rationing', outcomes: [
          { id: 'd4a', ref: 'D4(a)', text: 'Compare leasing with borrowing to buy, using the cost of debt before and after tax.' },
          { id: 'd4b', ref: 'D4(b)', text: 'Decide when to replace an asset, using equivalent annual cost and equivalent annual benefit.' },
          { id: 'd4c', ref: 'D4(c)', text: 'Choose projects under single-period capital rationing: profitability indexes for divisible projects, the NPV of combinations of indivisible ones, and why capital is rationed.' }
        ] }
      ]
    },
    {
      id: 'e', letter: 'E', title: 'Business finance',
      parts: [
        { id: 'e1', code: 'E1', title: 'Sources of finance and raising it', outcomes: [
          { id: 'e1a', ref: 'E1(a)', text: 'Identify and discuss short-term finance: overdrafts, short-term loans, trade credit and leases.' },
          { id: 'e1b', ref: 'E1(b)', text: 'Identify and discuss long-term finance: equity, debt, leases and venture capital.' },
          { id: 'e1c', ref: 'E1(c)', text: 'Identify and discuss ways of raising equity: rights issues, placings, public offers and a stock exchange listing.' },
          { id: 'e1d', ref: 'E1(d)', text: 'Explain Islamic finance: how it differs from other finance, riba and how its securities earn a return, and murabaha, ijara, mudaraba, sukuk and musharaka (no calculations).' },
          { id: 'e1e', ref: 'E1(e)', text: 'Discuss internal finance: retained earnings, better working capital management, the link between dividend policy and financing, and the theory and practice of the dividend decision (legal limits, liquidity, shareholders’ expectations and alternatives to cash dividends).' }
        ] },
        { id: 'e2', code: 'E2', title: 'The cost of capital', outcomes: [
          { id: 'e2a', ref: 'E2(a)', text: 'Estimate the cost of equity with the dividend growth model, and discuss its assumptions, strengths and weaknesses.' },
          { id: 'e2b', ref: 'E2(a)', text: 'Explain systematic and unsystematic risk, how portfolio theory leads to the CAPM, and estimate the cost of equity with the CAPM, with its assumptions, strengths and weaknesses.' },
          { id: 'e2c', ref: 'E2(b)', text: 'Estimate the cost of irredeemable, redeemable and convertible debt, preference shares and bank debt.' },
          { id: 'e2d', ref: 'E2(c)', text: 'Tell the average from the marginal cost of capital, and calculate the WACC with book value and market value weights.' }
        ] },
        { id: 'e3', code: 'E3', title: 'Finance, gearing and risk', outcomes: [
          { id: 'e3a', ref: 'E3(a), E3(b)', text: 'Describe how risk and return, and so cost, differ between equity and debt, and how the creditor hierarchy explains it.' },
          { id: 'e3b', ref: 'E3(c)', text: 'Identify and discuss the problems of high gearing.' },
          { id: 'e3c', ref: 'E3(d)', text: 'Assess how a source of finance affects financial position, financial risk and shareholder wealth, with gearing, operating and financial gearing, interest cover and other ratios, cash flow forecasts, and leasing against borrowing to buy.' },
          { id: 'e3d', ref: 'E3(e)', text: 'Explain how the cost of capital affects company value, when the WACC can appraise a project, why the CAPM gives a better project-specific rate, and calculate that rate with the CAPM.' }
        ] },
        { id: 'e4', code: 'E4', title: 'Capital structure theories', outcomes: [
          { id: 'e4a', ref: 'E4(a)', text: 'Describe the traditional view of capital structure and what it assumes.' },
          { id: 'e4b', ref: 'E4(b)', text: 'Describe Modigliani and Miller’s views of capital structure, without and with corporate tax, and what they assume.' },
          { id: 'e4c', ref: 'E4(c)', text: 'Identify imperfections in capital markets and how they change Modigliani and Miller’s conclusions.' },
          { id: 'e4d', ref: 'E4(d)', text: 'Explain how pecking order theory bears on the choice of finance.' }
        ] },
        { id: 'e5', code: 'E5', title: 'Finance for small businesses', outcomes: [
          { id: 'e5a', ref: 'E5(a), E5(b)', text: 'Describe what small businesses need finance for, and their financing problem: the funding gap, the maturity gap and too little security.' },
          { id: 'e5b', ref: 'E5(c)', text: 'Explain what governments and financial institutions do to ease small businesses’ financing problems.' },
          { id: 'e5c', ref: 'E5(d)', text: 'Evaluate sources of finance for small businesses, including business angels, government help, supply chain finance and crowdfunding or peer-to-peer lending.' }
        ] }
      ]
    },
    {
      id: 'f', letter: 'F', title: 'Business valuations',
      parts: [
        { id: 'f1', code: 'F1', title: 'Why and how businesses are valued', outcomes: [
          { id: 'f1a', ref: 'F1(a)', text: 'Identify and discuss why businesses and financial assets are valued.' },
          { id: 'f1b', ref: 'F1(b)', text: 'Identify the information a valuation needs and discuss the limits of each kind.' }
        ] },
        { id: 'f2', code: 'F2', title: 'Valuing shares', outcomes: [
          { id: 'f2a', ref: 'F2(a)', text: 'Value shares on assets: net book value, net realisable value and net replacement cost, and discuss each.' },
          { id: 'f2b', ref: 'F2(b)', text: 'Value shares on earnings with the price/earnings ratio and earnings yield methods, and discuss them.' },
          { id: 'f2c', ref: 'F2(c)', text: 'Value shares on cash flows with the dividend valuation and dividend growth models and discounted cash flows, and discuss them.' }
        ] },
        { id: 'f3', code: 'F3', title: 'Valuing debt and preference shares', outcomes: [
          { id: 'f3a', ref: 'F3(a)', text: 'Value irredeemable, redeemable and convertible debt and preference shares, and discuss the methods.' }
        ] },
        { id: 'f4', code: 'F4', title: 'Market efficiency in practice', outcomes: [
          { id: 'f4a', ref: 'F4(a)', text: 'Distinguish weak, semi-strong and strong form market efficiency, and discuss them.' },
          { id: 'f4b', ref: 'F4(b)', text: 'Discuss the practical issues in valuing shares and businesses: marketability and liquidity, the information available, market imperfections and pricing anomalies, and market capitalisation.' },
          { id: 'f4c', ref: 'F4(c)', text: 'Describe the effect of speculation and how behavioural finance explains investors’ decisions.' }
        ] }
      ]
    },
    {
      id: 'g', letter: 'G', title: 'Risk management',
      parts: [
        { id: 'g1', code: 'G1', title: 'Currency and interest rate risk', outcomes: [
          { id: 'g1a', ref: 'G1(a)', text: 'Describe and discuss translation, transaction and economic currency risk.' },
          { id: 'g1b', ref: 'G1(b)', text: 'Describe and discuss interest rate risk: gap exposure and basis risk.' }
        ] },
        { id: 'g2', code: 'G2', title: 'Why exchange and interest rates move', outcomes: [
          { id: 'g2a', ref: 'G2(a)', text: 'Describe why exchange rates move: the balance of payments, purchasing power parity, interest rate parity and four-way equivalence.' },
          { id: 'g2b', ref: 'G2(b)', text: 'Forecast exchange rates with purchasing power parity and interest rate parity.' },
          { id: 'g2c', ref: 'G2(c)', text: 'Describe why interest rates move: the term structure and yield curves, expectations theory, liquidity preference and market segmentation.' }
        ] },
        { id: 'g3', code: 'G3', title: 'Hedging currency risk', outcomes: [
          { id: 'g3a', ref: 'G3(a)', text: 'Use the basic ways of managing currency risk: the invoicing currency, netting and matching, leading and lagging, and asset and liability management.' },
          { id: 'g3b', ref: 'G3(a)', text: 'Hedge with a forward exchange contract and with a money market hedge.' },
          { id: 'g3c', ref: 'G3(b)', text: 'Compare and evaluate the traditional ways of managing currency risk.' },
          { id: 'g3d', ref: 'G3(c)', text: 'Identify the main kinds of currency derivative and explain how they hedge (no calculations).' }
        ] },
        { id: 'g4', code: 'G4', title: 'Hedging interest rate risk', outcomes: [
          { id: 'g4a', ref: 'G4(a)', text: 'Use matching and smoothing, asset and liability management, and forward rate agreements to manage interest rate risk.' },
          { id: 'g4b', ref: 'G4(b)', text: 'Identify the main interest rate derivatives and explain how they hedge (no calculations).' }
        ] }
      ]
    }
  ]
};
// Every part's storage key: acca-fm-<part>-v1 (e.g. acca-fm-a1-v1)
window.ACCA_FM.areas.forEach(a => a.parts.forEach(p => { p.storageKey = 'acca-fm-' + p.id + '-v1'; }));
