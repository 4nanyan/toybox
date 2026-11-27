// ACCA Financial Reporting (FR): the syllabus as this app teaches it, following ACCA's syllabus and study guide for
// September 2026 to June 2027, which has no changes from the year before (downloaded from ACCA's site 2026-11-23,
// UTC; FR is an Applied Skills paper sat as a computer-based exam in the March, June, September and December
// sessions). Area, subject area (part) and outcome codes (ref) are ACCA's; every outcome text is written in this app's
// own words (no ACCA text is copied: ACCA forbids reproducing its material). Several of ACCA's outcomes are taught as
// one where they belong together, and a long ACCA outcome (one with a list of sub-points, such as B5(f), B7(f) or
// B10(e)) may be taught as two or more (all list the same ref). Area E (employability and technology skills: working
// the exam software) is not taught: it has no subject matter of its own, like the same area in FA, LW and MA. No
// subject area is split: the longest (A4, D2) have 9 outcomes each, which fit in 7-8 app outcomes.
// Ids (part id, outcome id) never change once live. An outcome outside the current syllabus keeps its id and content
// with off: true (never taught, asked or counted).
window.ACCA_FR = {
  meta: {
    paper: 'FR',
    name: 'Financial Reporting',
    // the exam window the content aims at
    syllabus: '2026-09/2027-06',
    // what the app asks of this paper, shown on its page (written by acca/tools/counts.js)
    counts: { questions: 1449, mtq: 34, cr: 14 },
    verified: true,
    // the parts that have a content file (acca/fr/data/<part>.js); the pages load exactly these
    content: ['a1', 'a2', 'a3', 'a4', 'b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'b8', 'b9', 'b10', 'b11', 'b12', 'c1', 'c2', 'c3', 'c4', 'd1', 'd2'],
    // The exam (ACCA's study guide, section 7 "Approach to examining the syllabus", and section 9): a three-hour
    // computer-based exam for 100 marks, all questions compulsory; Section A has 15 objective test questions of 2
    // marks; Section B has 3 objective test cases, each a scenario with 5 objective test questions of 2 marks (10
    // marks a case); Section C has 2 constructed-response questions of 20 marks, on the interpretation and the
    // preparation of financial statements of a single entity or a group (areas C and D; the December 2025 examiner's
    // report's two questions were one on interpretation, one on preparing statements); Sections A and B may come from
    // any area; pass mark 50%. The engine has no constructed-response question yet: cr and crMarks record the
    // Section C questions, and a mock that leaves them out is marked out of 60
    // (caseShare: 29 of 38 Section A questions (ACCA's two FR mock exams 23 of 30, its 2025-26 examiner's reports 6 of 8) open with a case of over 40 words; the mock draws the same share, acca/shared/engine.js)
    exam: { minutes: 180, passMark: 50, otq2: 15, otq1: 0, mtq: 3, mtqMarks: 10, cr: 2, crMarks: 20, crAreas: ['c', 'd'], mtqTaskMarks: 2, caseShare: 0.76 }
  },
  areas: [
    {
      id: 'a', letter: 'A', title: 'The conceptual and regulatory framework for financial reporting',
      parts: [
        { id: 'a1', code: 'A1', title: 'The Conceptual Framework and useful information', outcomes: [
          { id: 'a1a', ref: 'A1(a), A1(b)', text: 'Explain what a conceptual framework for financial reporting is, why one is needed and what could take its place.' },
          { id: 'a1b', ref: 'A1(c)', text: 'Explain relevance and faithful representation, and the qualities that make information more useful.' },
          { id: 'a1c', ref: 'A1(d)', text: 'Discuss whether a faithful picture of a business needs more than following IFRS Accounting Standards to the letter.' },
          { id: 'a1d', ref: 'A1(e)', text: 'Explain what makes financial information understandable and verifiable.' },
          { id: 'a1e', ref: 'A1(f), A1(g)', text: 'Explain why users need comparable and timely information, and how a change of accounting policy is handled so that years can still be compared.' }
        ] },
        { id: 'a2', code: 'A2', title: 'Recognition and measurement', outcomes: [
          { id: 'a2a', ref: 'A2(a)', text: 'Explain what it means to recognise an item in the financial statements and when an item qualifies.' },
          { id: 'a2b', ref: 'A2(b)', text: 'Decide whether given assets, liabilities, income and expenses should be recognised.' },
          { id: 'a2c', ref: 'A2(c)', text: 'Explain and calculate amounts at historical cost, current cost, value in use or fulfilment value, and fair value.' },
          { id: 'a2d', ref: 'A2(d), A2(e)', text: 'Weigh up historical cost accounting, and whether measuring at current values cures its weaknesses.' }
        ] },
        { id: 'a3', code: 'A3', title: 'The regulatory framework', outcomes: [
          { id: 'a3a', ref: 'A3(a)', text: 'Explain why financial reporting needs regulating, and the pros and cons of IFRS Accounting Standards against a country’s own rules.' },
          { id: 'a3b', ref: 'A3(b)', text: 'Explain why IFRS Accounting Standards alone do not make a complete system of regulation.' },
          { id: 'a3c', ref: 'A3(c)', text: 'Tell a framework built on principles from one built on rules, and discuss whether the two can work together.' },
          { id: 'a3d', ref: 'A3(d), A3(e)', text: 'Describe how the IASB writes, revises and interprets its standards, and how national standard setters take part.' },
          { id: 'a3e', ref: 'A3(f)', text: 'Explain what the International Sustainability Standards Board (ISSB) is for and what it does.' }
        ] },
        { id: 'a4', code: 'A4', title: 'Groups and consolidation: the principles', outcomes: [
          { id: 'a4a', ref: 'A4(a), A4(g)', text: 'Explain the idea of a group as one economic unit and what consolidated financial statements set out to show.' },
          { id: 'a4b', ref: 'A4(b)', text: 'Apply the definition of control to decide which investments are subsidiaries.' },
          { id: 'a4c', ref: 'A4(c), A4(d)', text: 'Identify when a group must prepare consolidated financial statements and when it may be exempt.' },
          { id: 'a4d', ref: 'A4(e)', text: 'Explain why group companies need the same year end and the same accounting policies for consolidation.' },
          { id: 'a4e', ref: 'A4(f)', text: 'Explain why trading and balances between group companies are removed on consolidation.' },
          { id: 'a4f', ref: 'A4(h)', text: 'Explain why the cost of a subsidiary and its identifiable assets and liabilities are measured at fair value on consolidation.' },
          { id: 'a4g', ref: 'A4(i)', text: 'Define an associate and explain why and how the equity method is used for it.' }
        ] }
      ]
    },
    {
      id: 'b', letter: 'B', title: 'Accounting for transactions in financial statements',
      parts: [
        { id: 'b1', code: 'B1', title: 'Property, plant and equipment', outcomes: [
          { id: 'b1a', ref: 'B1(a)', text: 'Calculate the cost an asset is first recorded at, including borrowing costs and an asset a business builds for itself.' },
          { id: 'b1b', ref: 'B1(b)', text: 'Decide which later spending on an asset is added to its cost and which is an expense.' },
          { id: 'b1c', ref: 'B1(c), B1(d)', text: 'Explain the rules for revaluing assets, and record revaluation gains and losses and the gain or loss on disposal.' },
          { id: 'b1d', ref: 'B1(e)', text: 'Calculate depreciation under the cost and revaluation models, and for an asset made of significant parts with different lives.' },
          { id: 'b1e', ref: 'B1(f), B1(g)', text: 'Explain why investment property is treated differently from other property, and account for it under the fair value and cost models.' }
        ] },
        { id: 'b2', code: 'B2', title: 'Intangible assets', outcomes: [
          { id: 'b2a', ref: 'B2(a), B2(b)', text: 'Explain how bought and internally generated intangible assets are treated, and how goodwill differs from other intangibles.' },
          { id: 'b2b', ref: 'B2(c), B2(d)', text: 'Explain when an intangible asset is first recognised, what it is measured at, and how it is accounted for afterwards.' },
          { id: 'b2c', ref: 'B2(e)', text: 'Apply the rules on research and development: what is an expense and what development cost becomes an asset.' }
        ] },
        { id: 'b3', code: 'B3', title: 'Impairment of assets', outcomes: [
          { id: 'b3a', ref: 'B3(c)', text: 'Spot the signs, inside and outside the business, that an asset may be impaired.' },
          { id: 'b3b', ref: 'B3(a)', text: 'Define an impairment loss, calculate it from the recoverable amount and record it, including the yearly test of goodwill.' },
          { id: 'b3c', ref: 'B3(d), B3(e)', text: 'Explain what a cash-generating unit is and share an impairment loss across its assets in the required order.' },
          { id: 'b3d', ref: 'B3(b)', text: 'Account for reversing an impairment loss on a single asset.' }
        ] },
        { id: 'b4', code: 'B4', title: 'Inventories and agriculture', outcomes: [
          { id: 'b4a', ref: 'B4(a)', text: 'Value inventories at the lower of cost and net realisable value, deciding which costs belong in cost.' },
          { id: 'b4b', ref: 'B4(b)', text: 'Account for biological assets and agricultural produce at fair value less costs to sell.' }
        ] },
        { id: 'b5', code: 'B5', title: 'Financial instruments', outcomes: [
          { id: 'b5a', ref: 'B5(a), B5(b)', text: 'Explain why financial instruments need their own standard, and define financial assets and financial liabilities.' },
          { id: 'b5b', ref: 'B5(e)', text: 'Decide whether an instrument is debt or equity.' },
          { id: 'b5c', ref: 'B5(f)', text: 'Account for issuing shares, and for a loan or redeemable preference shares at amortised cost with the effective interest rate.' },
          { id: 'b5d', ref: 'B5(f)', text: 'Split convertible debt into its liability and equity parts, and account for its interest.' },
          { id: 'b5e', ref: 'B5(d)', text: 'Measure financial assets at amortised cost, at fair value through other comprehensive income or at fair value through profit or loss, and say where each gain or loss goes.' },
          { id: 'b5f', ref: 'B5(c)', text: 'Explain factoring of receivables and decide whether the receivables stay in the statement of financial position.' }
        ] },
        { id: 'b6', code: 'B6', title: 'Leases', outcomes: [
          { id: 'b6a', ref: 'B6(a)', text: 'Measure a lessee’s right-of-use asset and lease liability at the start and over the lease.' },
          { id: 'b6b', ref: 'B6(b)', text: 'Explain the exemption for short-term leases and leases of low-value assets.' },
          { id: 'b6c', ref: 'B6(c)', text: 'Account for a sale and leaseback where the asset is sold at fair value.' }
        ] },
        { id: 'b7', code: 'B7', title: 'Provisions and events after the reporting period', outcomes: [
          { id: 'b7a', ref: 'B7(a), B7(b)', text: 'Explain why provisions need a standard, and tell a legal obligation from a constructive one.' },
          { id: 'b7b', ref: 'B7(c), B7(d)', text: 'Decide when a provision is made, measure it (including discounting) and account for it.' },
          { id: 'b7c', ref: 'B7(e)', text: 'Define contingent liabilities and contingent assets and say how each is treated and disclosed.' },
          { id: 'b7d', ref: 'B7(f)', text: 'Account for warranties and guarantees, and for onerous contracts.' },
          { id: 'b7e', ref: 'B7(f)', text: 'Account for environmental and decommissioning provisions, and for restructuring.' },
          { id: 'b7f', ref: 'B7(g)', text: 'Sort events after the reporting period into adjusting and non-adjusting, account for each and say what must be disclosed.' }
        ] },
        { id: 'b8', code: 'B8', title: 'Taxation', outcomes: [
          { id: 'b8a', ref: 'B8(a)', text: 'Account for current tax, including an under- or over-provision from the year before.' },
          { id: 'b8b', ref: 'B8(b)', text: 'Explain how taxable and deductible temporary differences make accounting profit and taxable profit differ.' },
          { id: 'b8c', ref: 'B8(c)', text: 'Calculate deferred tax and record it in the financial statements.' }
        ] },
        { id: 'b9', code: 'B9', title: 'Reporting performance', outcomes: [
          { id: 'b9a', ref: 'B9(a), B9(b)', text: 'Explain why discontinued operations are shown apart, and account for them and for non-current assets held for sale.' },
          { id: 'b9b', ref: 'B9(c)', text: 'Identify material items of income and expense that must be disclosed on their own.' },
          { id: 'b9c', ref: 'B9(d)', text: 'Account for changes in accounting estimates and accounting policies, and for correcting errors of earlier years.' },
          { id: 'b9d', ref: 'B9(e)', text: 'Calculate basic earnings per share, including after bonus issues, issues at full market price and rights issues.' },
          { id: 'b9e', ref: 'B9(e)', text: 'Explain why diluted earnings per share matters, and calculate it for convertible debt and share options.' },
          { id: 'b9f', ref: 'B9(f)', text: 'Describe what IFRS S1 on sustainability-related financial disclosures sets out to do, what it covers and what it asks for.' }
        ] },
        { id: 'b10', code: 'B10', title: 'Revenue', outcomes: [
          { id: 'b10a', ref: 'B10(a)', text: 'Apply the five steps of revenue recognition: the contract, the performance obligations, the price, its allocation and recognition.' },
          { id: 'b10b', ref: 'B10(b), B10(c)', text: 'Decide whether an obligation is satisfied over time or at a point in time, and measure progress on one satisfied over time.' },
          { id: 'b10c', ref: 'B10(d)', text: 'Decide which costs of obtaining and fulfilling a contract become an asset.' },
          { id: 'b10d', ref: 'B10(e)', text: 'Account for sales made as a principal or as an agent, and for repurchase agreements.' },
          { id: 'b10e', ref: 'B10(e)', text: 'Account for bill-and-hold and consignment arrangements.' },
          { id: 'b10f', ref: 'B10(f)', text: 'Prepare the statement extracts for a contract satisfied over time or at a point in time.' }
        ] },
        { id: 'b11', code: 'B11', title: 'Government grants', outcomes: [
          { id: 'b11a', ref: 'B11(a)', text: 'Account for grants towards income and towards assets, and for a grant that has to be repaid.' }
        ] },
        { id: 'b12', code: 'B12', title: 'Foreign currency transactions', outcomes: [
          { id: 'b12a', ref: 'B12(a)', text: 'Tell the functional currency from the presentation currency, and explain why foreign currency transactions need adjusting.' },
          { id: 'b12b', ref: 'B12(b)', text: 'Translate foreign currency transactions, and monetary and non-monetary items at the reporting date, and record the exchange differences.' }
        ] }
      ]
    },
    {
      id: 'c', letter: 'C', title: 'Analysing and interpreting the financial statements of single entities and groups',
      parts: [
        { id: 'c1', code: 'C1', title: 'Limits of financial statements', outcomes: [
          { id: 'c1a', ref: 'C1(a)', text: 'Explain why past figures are a weak guide to future performance and trends.' },
          { id: 'c1b', ref: 'C1(b)', text: 'Explain how financial statements can be shaped to give the picture managers want.' },
          { id: 'c1c', ref: 'C1(c)', text: 'Explain why year-end figures may not be typical of the year, for example with seasonal trade or a large purchase just before the year end.' },
          { id: 'c1d', ref: 'C1(d)', text: 'Explain how consolidated figures can hide what is happening in the separate companies of a group.' }
        ] },
        { id: 'c2', code: 'C2', title: 'Ratios and interpretation', outcomes: [
          { id: 'c2a', ref: 'C2(a), C2(b)', text: 'Calculate the profitability, liquidity, efficiency and gearing ratios, and say what each one measures.' },
          { id: 'c2b', ref: 'C2(c)', text: 'Interpret ratios against last year, a similar business or group, and industry averages.' },
          { id: 'c2c', ref: 'C2(d)', text: 'Use the financial statements, the statement of cash flows and other information to judge performance and position, and advise a given user.' },
          { id: 'c2d', ref: 'C2(e)', text: 'Explain how measuring at current values instead of historical cost changes what the figures tell.' },
          { id: 'c2e', ref: 'C2(f)', text: 'Identify other information, financial and non-financial, that helps judge a business.' }
        ] },
        { id: 'c3', code: 'C3', title: 'Limits of interpretation', outcomes: [
          { id: 'c3a', ref: 'C3(a)', text: 'Discuss what ratio analysis cannot tell about performance and position.' },
          { id: 'c3b', ref: 'C3(b)', text: 'Explain how a change of accounting policy, or different policies at different businesses, gets in the way of comparing them.' },
          { id: 'c3c', ref: 'C3(c)', text: 'Compare what the statement of cash flows reveals with what the statement of profit or loss reveals.' },
          { id: 'c3d', ref: 'C3(d)', text: 'Explain why the trend in earnings per share can say more than the trend in profit, why markets watch it, and where it falls short.' }
        ] },
        { id: 'c4', code: 'C4', title: 'Not-for-profit and public sector entities', outcomes: [
          { id: 'c4a', ref: 'C4(a)', text: 'Explain how reading the accounts of a charity or public body differs from a business, given its aims and reporting rules.' }
        ] }
      ]
    },
    {
      id: 'd', letter: 'D', title: 'Preparation of financial statements',
      parts: [
        { id: 'd1', code: 'D1', title: 'Single entity financial statements', outcomes: [
          { id: 'd1a', ref: 'D1(a)', text: 'Prepare a statement of profit or loss and other comprehensive income from a trial balance and year-end adjustments.' },
          { id: 'd1b', ref: 'D1(a)', text: 'Prepare a statement of financial position from a trial balance and year-end adjustments.' },
          { id: 'd1c', ref: 'D1(b)', text: 'Prepare a statement of changes in equity and explain what it shows.' },
          { id: 'd1d', ref: 'D1(c)', text: 'Prepare parts of a statement of cash flows by the indirect method.' }
        ] },
        { id: 'd2', code: 'D2', title: 'Consolidated financial statements', outcomes: [
          { id: 'd2a', ref: 'D2(a), D2(g)', text: 'Calculate goodwill, with the non-controlling interest at fair value or at its share of net assets, and explain how goodwill is treated.' },
          { id: 'd2b', ref: 'D2(a), D2(c)', text: 'Prepare a consolidated statement of financial position for a parent, up to two subsidiaries and an associate, splitting profits before and after acquisition and including other parts of equity.' },
          { id: 'd2c', ref: 'D2(b)', text: 'Prepare a consolidated statement of profit or loss and other comprehensive income, with a subsidiary bought or sold in the year and the non-controlling interest.' },
          { id: 'd2d', ref: 'D2(d)', text: 'Remove the effects of intra-group sales of goods and assets and of intra-group dividends.' },
          { id: 'd2e', ref: 'D2(e)', text: 'Account for fair value adjustments to the subsidiary’s assets and liabilities, including items it does not record itself, and their effect on goodwill.' },
          { id: 'd2f', ref: 'D2(f)', text: 'Account for an impairment of goodwill under each way of measuring the non-controlling interest.' },
          { id: 'd2g', ref: 'D2(h)', text: 'Explain why a parent may pay less than the fair value of the net assets it acquires, and account for the gain from a bargain purchase.' },
          { id: 'd2h', ref: 'D2(i)', text: 'Account for the sale of a parent’s whole holding in a subsidiary in its own and in the group’s statements, including as a discontinued operation.' }
        ] }
      ]
    }
  ]
};
// Every part's storage key: acca-fr-<part>-v1 (e.g. acca-fr-a1-v1)
window.ACCA_FR.areas.forEach(a => a.parts.forEach(p => { p.storageKey = 'acca-fr-' + p.id + '-v1'; }));
