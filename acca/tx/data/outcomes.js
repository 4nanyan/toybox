// ACCA Taxation – United Kingdom (TX-UK): the syllabus as this app teaches it, following ACCA's syllabus and study guide
// for June 2026 to June 2027 (downloaded from ACCA's site 2026-11-24, UTC; TX-UK is an Applied Skills paper sat as a
// computer-based exam). The exams from 1 June 2026 to 31 March 2027, and the June 2027 exam, examine the Finance Act
// 2025 (Royal Assent 20 March 2025), the law for the tax year 2025/26 (study guide, section 11; ACCA's TX-UK examinable
// documents for June 2026 to March 2027 and June 2027). Devolved taxes (Scotland, Wales, Northern Ireland) are never
// examined. ACCA's summary of changes adds the investors' relief lifetime limit before 30 October 2024 to C5's excluded
// topics, changes D1's excluded topics from domicile to the long-term residence test, and deletes furnished holiday
// lettings from B4 (so B4's later outcomes moved up a letter). Area, subject area (part) and outcome codes (ref) are
// ACCA's; every outcome text is written in this app's own words (no ACCA text is copied: ACCA forbids reproducing its
// material). Several of ACCA's outcomes are taught as one where they belong together. Area G (employability and
// technology skills: working the exam software) is not taught: it has no subject matter of its own, like the same area
// in AA, FA, FM, FR, LW, MA and PM. E6 has no numbered outcomes (the study guide says its reliefs run through E1 to
// E5); it is one outcome that brings them together for planning. The tax rates and allowances the exam gives are in
// rates.json beside this file. No subject area is split: the longest (B3, with 7 outcomes and 16 sub-outcomes) fits in
// 8 app outcomes.
// Ids (part id, outcome id) never change once live. An outcome outside the current syllabus keeps its id and content
// with off: true (never taught, asked or counted).
window.ACCA_TX = {
  meta: {
    paper: 'TX',
    name: 'Taxation (UK)',
    // the exam window the content aims at (Finance Act 2025, tax year 2025/26)
    syllabus: '2026-06/2027-06',
    // what the app asks of this paper, shown on its page (written by acca/tools/counts.js)
    counts: { questions: 1572, mtq: 43, cr: 17 },
    verified: true,
    // the parts that have a content file (acca/tx/data/<part>.js); the pages load exactly these
    content: ['a1', 'a2', 'a3', 'a4', 'a5', 'a6', 'b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'd1', 'd2', 'd3', 'd4', 'e1', 'e2', 'e3', 'e4', 'e5', 'e6', 'f1', 'f2', 'f3'],
    // The exam (ACCA's study guide, section 7 "Approach to examining the syllabus", and section 9): a three-hour
    // computer-based exam for 100 marks, all questions compulsory, with computational and discursive parts, some on a
    // scenario; tax rates, allowances and information on certain reliefs are given in the exam (rates.json); Section A
    // has 15 objective test questions of 2 marks; Section B has 3 case questions, each a scenario with 5 objective test
    // questions of 2 marks (10 marks a case); Section C has 3 constructed-response questions, one of 10 marks and two of
    // 15 marks; the two 15-mark questions focus on income tax (area B) and corporation tax (area E), and every other
    // question may come from any area; pass mark 50%. The engine takes one Section C question of each size in
    // crMarksList, from different areas where it can; crAreas lists where each may come from (the 10-mark one from any
    // area, then one 15-mark question from B and one from E), so 15-mark questions are written only for areas B and E.
    // The exam also gives three supplementary instructions: work to the nearest pound, apportion to the nearest month,
    // and show all workings in Section C
    // (caseShare: 19 of 27 Section A questions (ACCA's TX specimen 12 of 15, its 2024-25 examiner's reports 7 of 12) open with a case of over 40 words; the mock draws the same share, acca/shared/engine.js)
    exam: { minutes: 180, passMark: 50, otq2: 15, otq1: 0, mtq: 3, mtqMarks: 10, cr: 3, crMarks: 15, crMarksList: [10, 15, 15], crAreas: ['abcdef', 'b', 'e'], mtqTaskMarks: 2, caseShare: 0.7 }
  },
  areas: [
    {
      id: 'a', letter: 'A', title: 'The UK tax system and its administration',
      parts: [
        { id: 'a1', code: 'A1', title: 'What tax is for', outcomes: [
          { id: 'a1a', ref: 'A1(a)', text: 'Describe why a modern economy taxes: to raise revenue and to steer economic and social behaviour.' },
          { id: 'a1b', ref: 'A1(b), A1(c)', text: 'Explain how direct taxes differ from indirect taxes, and tell the UK’s taxes on capital from its taxes on income.' }
        ] },
        { id: 'a2', code: 'A2', title: 'Tax law, HMRC and ethics', outcomes: [
          { id: 'a2a', ref: 'A2(a), A2(b)', text: 'Describe how the UK tax system is built and where tax law comes from: Acts, statutory instruments, case law and HMRC guidance.' },
          { id: 'a2b', ref: 'A2(c)', text: 'Describe HM Revenue & Customs, how it is organised and what it is responsible for.' },
          { id: 'a2c', ref: 'A2(d)', text: 'Tell tax avoidance from tax evasion, and explain what the General Anti-Abuse Rule is for.' },
          { id: 'a2d', ref: 'A2(e), A2(f)', text: 'Explain how the UK system meets other countries’ tax systems, and why double taxation agreements are needed.' },
          { id: 'a2e', ref: 'A2(g)', text: 'Explain why a tax adviser must act ethically and professionally, for example when a client has not disclosed income.' }
        ] },
        { id: 'a3', code: 'A3', title: 'Self-assessment and tax returns', outcomes: [
          { id: 'a3a', ref: 'A3(a)', text: 'Explain and apply self-assessment for individuals: who must file a return, and how tax is worked out and reported.' },
          { id: 'a3b', ref: 'A3(b)', text: 'Explain and apply self-assessment for companies, including filing accounts and computations online in iXBRL.' }
        ] },
        { id: 'a4', code: 'A4', title: 'Deadlines, payments and records', outcomes: [
          { id: 'a4a', ref: 'A4(a)', text: 'Know the deadlines for filing returns and for making claims.' },
          { id: 'a4b', ref: 'A4(b)', text: 'Know when individuals pay tax under self-assessment, and work out their payments on account and the balancing payment or repayment.' },
          { id: 'a4c', ref: 'A4(c)', text: 'Explain when a large company must pay corporation tax in quarterly instalments, and work out the instalments.' },
          { id: 'a4d', ref: 'A4(d)', text: 'List the records taxpayers must keep for tax, and for how long.' }
        ] },
        { id: 'a5', code: 'A5', title: 'Compliance checks and appeals', outcomes: [
          { id: 'a5a', ref: 'A5(a)', text: 'Explain when HMRC may open a compliance check into a self-assessment return, and the time limits for doing so.' },
          { id: 'a5b', ref: 'A5(b)', text: 'Explain how a taxpayer appeals against an HMRC decision, and the work of the First-tier and Upper Tribunals.' }
        ] },
        { id: 'a6', code: 'A6', title: 'Interest and penalties', outcomes: [
          { id: 'a6a', ref: 'A6(a)', text: 'Work out interest on tax paid late, and state the penalties for late filing, late payment, errors in returns and failing to notify.' }
        ] }
      ]
    },
    {
      id: 'b', letter: 'B', title: 'Income tax and NIC liabilities',
      parts: [
        { id: 'b1', code: 'B1', title: 'Who pays UK income tax', outcomes: [
          { id: 'b1a', ref: 'B1(a)', text: 'Decide whether an individual is UK resident in a tax year, from days spent in the UK and UK ties.' }
        ] },
        { id: 'b2', code: 'B2', title: 'Employment income and benefits', outcomes: [
          { id: 'b2a', ref: 'B2(a)', text: 'Tell employment from self-employment by the factors that decide it.' },
          { id: 'b2b', ref: 'B2(b), B2(c)', text: 'Know when employment income is taxed (the receipts basis) and what counts as employment income.' },
          { id: 'b2c', ref: 'B2(d), B2(e)', text: 'Know which expenses an employee may deduct, including travel, and how approved mileage allowances work.' },
          { id: 'b2d', ref: 'B2(f), B2(h)', text: 'Explain PAYE, payrolling benefits and form P11D, and when an employer pays a penalty for filing real time information late, and how much.' },
          { id: 'b2e', ref: 'B2(g)', text: 'Explain and work out the taxable value of benefits: company cars and fuel, vans, living accommodation, loans, the use and gift of assets, and exempt benefits.' }
        ] },
        { id: 'b3', code: 'B3', title: 'Trading profits, losses and partners', outcomes: [
          { id: 'b3a', ref: 'B3(a)', text: 'Know how trading profits are taxed under the cash basis and the accruals basis, including in the opening and closing years.' },
          { id: 'b3b', ref: 'B3(b)', text: 'Describe the badges of trade and use them to decide whether someone is trading.' },
          { id: 'b3c', ref: 'B3(c), B3(d)', text: 'Adjust accounting profit to tax-adjusted trading profit: which expenses are allowed, and the relief for spending before trade starts.' },
          { id: 'b3d', ref: 'B3(e)(i)-(iv)', text: 'Work out capital allowances on plant and machinery: what plant is, the annual investment allowance, first-year and writing down allowances, cars, and balancing allowances and charges.' },
          { id: 'b3e', ref: 'B3(e)(v)-(vii)', text: 'Work out structures and buildings allowances, and treat short-life assets and special rate pool assets.' },
          { id: 'b3f', ref: 'B3(f)(i)-(ii)', text: 'Relieve a trading loss by carrying it forward, or against total income and gains, and apply the cap on the relief.' },
          { id: 'b3g', ref: 'B3(f)(iii)-(v)', text: 'Work out loss relief in the early years of a trade and terminal loss relief, and choose the best claim.' },
          { id: 'b3h', ref: 'B3(g)(i)-(iv)', text: 'Tax a partnership or LLP: share profits among partners, including after a change in the profit-sharing ratio or in the partners, and the loss reliefs partners can claim.' }
        ] },
        { id: 'b4', code: 'B4', title: 'Property and investment income', outcomes: [
          { id: 'b4a', ref: 'B4(a), B4(e)', text: 'Work out a property business profit, and how a property business loss is relieved.' },
          { id: 'b4b', ref: 'B4(b)', text: 'Apply rent-a-room relief to letting furnished rooms in the taxpayer’s own home.' },
          { id: 'b4c', ref: 'B4(c)', text: 'Work out the amount taxed when a premium is received for granting a short lease.' },
          { id: 'b4d', ref: 'B4(d)', text: 'Apply the restriction on finance costs for residential lettings: relief as a basic rate tax reducer.' },
          { id: 'b4e', ref: 'B4(f)', text: 'Work out the tax on savings and dividend income, with the starting rate and the savings and dividend nil rate bands.' },
          { id: 'b4f', ref: 'B4(g), B4(h)', text: 'Know which investments are tax-free, such as ISAs, and how the accrued income scheme taxes interest on gilts.' }
        ] },
        { id: 'b5', code: 'B5', title: 'The income tax computation', outcomes: [
          { id: 'b5a', ref: 'B5(a), B5(d)', text: 'Prepare an income tax computation with several kinds of income, and work out the income tax payable.' },
          { id: 'b5b', ref: 'B5(b)', text: 'Work out the personal allowance, including its taper when adjusted net income is over £100,000.' },
          { id: 'b5c', ref: 'B5(c)', text: 'Apply the transfer of part of the personal allowance between spouses and civil partners.' },
          { id: 'b5d', ref: 'B5(e), B5(f)', text: 'Give relief for interest paid for a qualifying purpose and for gift aid donations.' },
          { id: 'b5e', ref: 'B5(g)', text: 'Explain and work out the child benefit income tax charge.' },
          { id: 'b5f', ref: 'B5(h)', text: 'Know how income from property owned jointly by spouses or civil partners is taxed.' }
        ] },
        { id: 'b6', code: 'B6', title: 'National insurance contributions', outcomes: [
          { id: 'b6a', ref: 'B6(a)(i)', text: 'Work out class 1 NIC for employees and employers, and class 1A NIC on benefits.' },
          { id: 'b6b', ref: 'B6(a)(ii)', text: 'Work out class 4 NIC for the self-employed.' },
          { id: 'b6c', ref: 'B6(b)', text: 'Apply the employment allowance against an employer’s class 1 NIC.' }
        ] },
        { id: 'b7', code: 'B7', title: 'Pensions and income tax planning', outcomes: [
          { id: 'b7a', ref: 'B7(a)', text: 'Explain and work out tax relief for personal and occupational pension contributions, with the annual allowance, its taper and carry forward.' },
          { id: 'b7b', ref: 'B7(b)', text: 'Explain how spouses and civil partners can lower their combined tax, for example by moving income-producing assets.' },
          { id: 'b7c', ref: 'B7(c)', text: 'Plan simply to lower income tax, such as choosing between salary, benefits and dividends.' }
        ] }
      ]
    },
    {
      id: 'c', letter: 'C', title: 'Chargeable gains for individuals',
      parts: [
        { id: 'c1', code: 'C1', title: 'What capital gains tax covers', outcomes: [
          { id: 'c1a', ref: 'C1(a)', text: 'Describe who and what capital gains tax applies to: chargeable persons, disposals and assets.' },
          { id: 'c1b', ref: 'C1(b)', text: 'Know which assets are exempt from capital gains tax.' }
        ] },
        { id: 'c2', code: 'C2', title: 'Working out gains and losses', outcomes: [
          { id: 'c2a', ref: 'C2(a)', text: 'Work out a chargeable gain and explain how it is taxed.' },
          { id: 'c2b', ref: 'C2(b)', text: 'Work out and treat capital losses, in the same year and carried forward.' },
          { id: 'c2c', ref: 'C2(c)', text: 'Know how transfers between spouses or civil partners are treated: no gain, no loss.' },
          { id: 'c2d', ref: 'C2(d)', text: 'Work out the cost allowed when part of an asset is disposed of.' },
          { id: 'c2e', ref: 'C2(e)', text: 'Treat an asset that is damaged, lost or destroyed, and insurance money received and reinvested.' }
        ] },
        { id: 'c3', code: 'C3', title: 'Chattels and the family home', outcomes: [
          { id: 'c3a', ref: 'C3(a), C3(b)', text: 'Know when chattels and wasting assets are exempt, and work out the gain when one is sold.' },
          { id: 'c3b', ref: 'C3(c)', text: 'Work out the gain on selling a home, with private residence relief for periods of occupation and deemed occupation.' }
        ] },
        { id: 'c4', code: 'C4', title: 'Gains on shares', outcomes: [
          { id: 'c4a', ref: 'C4(a)', text: 'Value quoted shares that are given away.' },
          { id: 'c4b', ref: 'C4(b), C4(c)', text: 'Match a share disposal with acquisitions (same day, next 30 days, then the share pool) and work the pool.' },
          { id: 'c4c', ref: 'C4(d)', text: 'Treat bonus issues, rights issues, takeovers and reorganisations.' },
          { id: 'c4d', ref: 'C4(e)', text: 'Know that gilts and qualifying corporate bonds are exempt.' }
        ] },
        { id: 'c5', code: 'C5', title: 'Capital gains tax payable', outcomes: [
          { id: 'c5a', ref: 'C5(a)', text: 'Work out capital gains tax payable, with the annual exempt amount and the rates set by the taxpayer’s income.' },
          { id: 'c5b', ref: 'C5(b), C5(c)', text: 'Explain and apply business asset disposal relief and investors’ relief: who qualifies, the lifetime limits and the rate.' }
        ] },
        { id: 'c6', code: 'C6', title: 'Gains reliefs and planning', outcomes: [
          { id: 'c6a', ref: 'C6(a)(i)', text: 'Explain and apply rollover relief when business assets are replaced.' },
          { id: 'c6b', ref: 'C6(a)(ii)', text: 'Explain and apply gift holdover relief when business assets are given away.' },
          { id: 'c6c', ref: 'C6(b)', text: 'Plan simply to lower capital gains tax, such as timing disposals and using a spouse’s exempt amount and bands.' }
        ] }
      ]
    },
    {
      id: 'd', letter: 'D', title: 'Inheritance tax',
      parts: [
        { id: 'd1', code: 'D1', title: 'Transfers of value', outcomes: [
          { id: 'd1a', ref: 'D1(a)', text: 'Know who is chargeable to inheritance tax.' },
          { id: 'd1b', ref: 'D1(b)', text: 'Explain transfers of value, chargeable lifetime transfers and potentially exempt transfers.' },
          { id: 'd1c', ref: 'D1(c)', text: 'Measure a gift by the fall in value of the giver’s estate.' },
          { id: 'd1d', ref: 'D1(d)', text: 'Apply the seven-year accumulation of transfers, allowing for changes in the nil rate band.' }
        ] },
        { id: 'd2', code: 'D2', title: 'Tax on lifetime gifts and on death', outcomes: [
          { id: 'd2a', ref: 'D2(a)', text: 'Explain and work out the tax on lifetime transfers, when made and again on death within seven years, with taper relief.' },
          { id: 'd2b', ref: 'D2(b)', text: 'Work out the inheritance tax on a death estate.' },
          { id: 'd2c', ref: 'D2(c)', text: 'Transfer a spouse’s or civil partner’s unused nil rate band.' },
          { id: 'd2d', ref: 'D2(d)', text: 'Apply the residence nil rate band when a home passes to direct descendants.' }
        ] },
        { id: 'd3', code: 'D3', title: 'Exemptions and planning', outcomes: [
          { id: 'd3a', ref: 'D3(a)(i)-(v)', text: 'Apply the exemptions for small gifts, the annual exemption, normal spending out of income, gifts on marriage and gifts between spouses and civil partners.' },
          { id: 'd3b', ref: 'D3(b)', text: 'Plan simply to lower inheritance tax, such as making lifetime gifts early and using exemptions.' }
        ] },
        { id: 'd4', code: 'D4', title: 'Paying inheritance tax', outcomes: [
          { id: 'd4a', ref: 'D4(a)', text: 'Know who pays inheritance tax on lifetime gifts and on death, and when it is due.' }
        ] }
      ]
    },
    {
      id: 'e', letter: 'E', title: 'Corporation tax liabilities',
      parts: [
        { id: 'e1', code: 'E1', title: 'Accounting periods and residence', outcomes: [
          { id: 'e1a', ref: 'E1(a), E1(b)', text: 'Define period of account, accounting period and financial year, and know when an accounting period starts and ends.' },
          { id: 'e1b', ref: 'E1(c)', text: 'Explain how a company’s residence is decided.' }
        ] },
        { id: 'e2', code: 'E2', title: 'Taxable total profits', outcomes: [
          { id: 'e2a', ref: 'E2(a), E2(b)', text: 'Adjust a company’s accounting profit to tax-adjusted trading profit, with relief for spending before trade starts.' },
          { id: 'e2b', ref: 'E2(c)(i)-(iii)', text: 'Work out a company’s capital allowances, including full expensing and the 50% first-year allowance and disposals of assets that had them or the super-deduction.' },
          { id: 'e2c', ref: 'E2(d)', text: 'Work out a company’s property business profit and how a property loss is relieved.' },
          { id: 'e2d', ref: 'E2(e), E2(f), E2(g)', text: 'Relieve a company’s trading loss by carrying it forward or against profits of the same or an earlier period, and choose the best claim.' },
          { id: 'e2e', ref: 'E2(h)', text: 'Treat interest paid and received under the loan relationship rules.' },
          { id: 'e2f', ref: 'E2(i), E2(j)', text: 'Deduct qualifying charitable donations and work out taxable total profits.' }
        ] },
        { id: 'e3', code: 'E3', title: 'Company chargeable gains', outcomes: [
          { id: 'e3a', ref: 'E3(a), E3(b), E3(c)', text: 'Work out a company’s chargeable gains with a given indexation factor, and treat its capital losses.' },
          { id: 'e3b', ref: 'E3(d), E3(e)', text: 'Match a company’s share disposals (same day, previous nine days, then the pool) and work the pool.' },
          { id: 'e3c', ref: 'E3(f)', text: 'Treat bonus issues, rights issues, takeovers and reorganisations for a company.' },
          { id: 'e3d', ref: 'E3(g)', text: 'Apply rollover relief to a company’s replacement of business assets.' }
        ] },
        { id: 'e4', code: 'E4', title: 'The corporation tax computation', outcomes: [
          { id: 'e4a', ref: 'E4(a)', text: 'Work out corporation tax at the main or small profits rate, with marginal relief, using augmented profits and limits shared among related companies and cut for short periods.' }
        ] },
        { id: 'e5', code: 'E5', title: 'Groups of companies', outcomes: [
          { id: 'e5a', ref: 'E5(a)', text: 'Define a 75% group and apply its reliefs: surrendering losses as group relief.' },
          { id: 'e5b', ref: 'E5(b)', text: 'Define a 75% chargeable gains group and apply its reliefs: no gain, no loss transfers, moving gains and losses, and group rollover relief.' }
        ] },
        { id: 'e6', code: 'E6', title: 'Corporation tax planning', outcomes: [
          { id: 'e6a', ref: 'E6', text: 'Use the exemptions and reliefs of E1 to E5 together to lower or put off a company’s corporation tax.' }
        ] }
      ]
    },
    {
      id: 'f', letter: 'F', title: 'Value added tax (VAT)',
      parts: [
        { id: 'f1', code: 'F1', title: 'Registering for VAT', outcomes: [
          { id: 'f1a', ref: 'F1(a)', text: 'Know when a business must register or deregister for VAT, and when it may choose to.' },
          { id: 'f1b', ref: 'F1(b)', text: 'Know when VAT paid before registration can be reclaimed.' },
          { id: 'f1c', ref: 'F1(c)', text: 'Explain the conditions for companies to form a VAT group, and what follows from it.' }
        ] },
        { id: 'f2', code: 'F2', title: 'Working out VAT', outcomes: [
          { id: 'f2a', ref: 'F2(a), F2(b)', text: 'Work out the VAT payable or repayable for a period, and how VAT is accounted for and administered: returns, payment and records.' },
          { id: 'f2b', ref: 'F2(c), F2(d)', text: 'Find the tax point of a supply, and list what a VAT invoice must show.' },
          { id: 'f2c', ref: 'F2(e), F2(f)', text: 'Value a supply, including with discounts, and know the main zero-rated and exempt supplies.' },
          { id: 'f2d', ref: 'F2(g), F2(h)', text: 'Know when input VAT cannot be reclaimed, and the relief for VAT on bad debts.' },
          { id: 'f2e', ref: 'F2(i)', text: 'Treat the sale of a business as a going concern.' },
          { id: 'f2f', ref: 'F2(j)', text: 'Know when penalties for late returns and late payment, and interest on late payment, apply.' },
          { id: 'f2g', ref: 'F2(k), F2(l)', text: 'Treat imports, exports and trade outside the UK, including postponed accounting for VAT on imports.' }
        ] },
        { id: 'f3', code: 'F3', title: 'VAT special schemes', outcomes: [
          { id: 'f3a', ref: 'F3(a)(i)-(iii)', text: 'Explain how the cash accounting, annual accounting and flat rate schemes work, and when each helps a business.' }
        ] }
      ]
    }
  ]
};
// Every part's storage key: acca-tx-<part>-v1 (e.g. acca-tx-a1-v1)
window.ACCA_TX.areas.forEach(a => a.parts.forEach(p => { p.storageKey = 'acca-tx-' + p.id + '-v1'; }));
