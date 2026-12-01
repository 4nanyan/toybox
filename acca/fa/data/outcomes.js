// ACCA Financial Accounting (FA/FFA): the syllabus as this app teaches it, following ACCA's syllabus and study guide
// for September 2026 to June 2027, which has no changes from the year before (downloaded from ACCA's site
// 2026-11-21, UTC; FA is an on-demand computer-based exam, and this study guide's window runs from September to
// June). Area, subject area (part) and outcome codes (ref) are ACCA's; every outcome text is written in this app's own
// words (no ACCA text is copied: ACCA forbids reproducing its material). Several of ACCA's outcomes are taught as one
// where they belong together, and a long ACCA outcome may be taught as two (both list the same ref). Area I
// (interpretation) is ACCA's ninth area. No subject area is split: the longest (D8, D10) have 11 outcomes each, which
// fit in 6-8 app outcomes.
// Ids (part id, outcome id) never change once live. An outcome outside the current syllabus keeps its id and content
// with off: true (never taught, asked or counted).
window.ACCA_FA = {
  meta: {
    paper: 'FA',
    // the same exam on ACCA's FIA route (FIA's name for it)
    fia: 'FFA',
    name: 'Financial Accounting',
    // the exam window the content aims at
    syllabus: '2026-09/2027-06',
    // what the app asks of this paper, shown on its page (written by acca/tools/counts.js)
    counts: { questions: 1846, mtq: 25, cr: 0 },
    verified: true,
    // the parts that have a content file (acca/fa/data/<part>.js); the pages load exactly these
    content: ['a1', 'a2', 'a3', 'a4', 'a5', 'b1', 'b2', 'c1', 'c2', 'd1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8', 'd9', 'd10', 'e1', 'e2', 'f1', 'f2', 'f3', 'g1', 'g2', 'g3', 'g4', 'g5', 'g6', 'h1', 'h2', 'i1', 'i2', 'i3'],
    // The exam (ACCA's study guide, section 8 "Approach to examining the syllabus"): 120 minutes; Section A has 35
    // objective test questions of 2 marks; Section B has 2 multi-task questions of 15 marks, one on consolidations
    // (H, which may include a little interpretation) and one on accounts preparation (G, for a sole trader or a
    // limited company); pass mark 50%
    // (caseShare: 15 of the 35 Section A questions of ACCA's 2025 FA specimen open with a case of over 40 words; the mock draws the same share, acca/shared/engine.js)
    exam: { minutes: 120, passMark: 50, otq2: 35, otq1: 0, mtq: 2, mtqMarks: 15, mtqAreas: ['g', 'h'], caseShare: 0.43 }
  },
  areas: [
    {
      id: 'a', letter: 'A', title: 'The context and purpose of financial reporting',
      parts: [
        { id: 'a1', code: 'A1', title: 'The purpose of financial statements', outcomes: [
          { id: 'a1a', ref: 'A1(a), A1(e)', text: 'Explain what financial reporting is (recording, analysing and summarising financial data) and what it sets out to do and cover.' },
          { id: 'a1b', ref: 'A1(b), A1(c)', text: 'Tell sole traders, partnerships and limited liability companies apart, including how the law treats each.' },
          { id: 'a1c', ref: 'A1(d)', text: 'Weigh up the pros and cons of running a business as a sole trader, a partnership or a limited liability company.' }
        ] },
        { id: 'a2', code: 'A2', title: 'Stakeholders’ needs', outcomes: [
          { id: 'a2a', ref: 'A2(a)', text: 'Name the people who use financial statements and say what each of them needs to learn from them.' }
        ] },
        { id: 'a3', code: 'A3', title: 'The main elements of financial statements', outcomes: [
          { id: 'a3a', ref: 'A3(a)', text: 'Explain what the statement of financial position, the statement of profit or loss and other comprehensive income, the statement of changes in equity and the statement of cash flows each show.' },
          { id: 'a3b', ref: 'A3(b)', text: 'Define assets, liabilities, equity, income and expenses, and recognise each.' }
        ] },
        { id: 'a4', code: 'A4', title: 'The regulatory framework', outcomes: [
          { id: 'a4a', ref: 'A4(a)', text: 'Explain why financial reporting is regulated and what the IFRS Foundation, the IASB, the IFRS Advisory Council, the IFRS Interpretations Committee and the ISSB each do.' },
          { id: 'a4b', ref: 'A4(b)', text: 'Explain how IFRS Accounting Standards shape the way financial statements are prepared.' }
        ] },
        { id: 'a5', code: 'A5', title: 'Governance and directors’ duties', outcomes: [
          { id: 'a5a', ref: 'A5(a)', text: 'Explain what governance means when financial statements are prepared.' },
          { id: 'a5b', ref: 'A5(b)', text: 'Describe what directors must do in preparing the financial statements.' }
        ] }
      ]
    },
    {
      id: 'b', letter: 'B', title: 'Accounting principles, concepts and qualitative characteristics',
      parts: [
        { id: 'b1', code: 'B1', title: 'Key principles and concepts', outcomes: [
          { id: 'b1a', ref: 'B1(a)', text: 'Explain and apply going concern, accruals, materiality, offsetting and consistency.' },
          { id: 'b1b', ref: 'B1(a)', text: 'Explain and apply prudence, duality, the business entity concept, historical cost and current value, and substance over form.' }
        ] },
        { id: 'b2', code: 'B2', title: 'Qualities of useful financial information', outcomes: [
          { id: 'b2a', ref: 'B2(a)', text: 'Explain and apply relevance, faithful representation, comparability, verifiability, timeliness and understandability.' }
        ] }
      ]
    },
    {
      id: 'c', letter: 'C', title: 'The use of double-entry bookkeeping and accounting systems',
      parts: [
        { id: 'c1', code: 'C1', title: 'Double entry and accounting records', outcomes: [
          { id: 'c1a', ref: 'C1(a), C1(f)', text: 'Identify where the data in an accounting system comes from and the main kinds of business transaction, such as sales, purchases, receipts and payments.' },
          { id: 'c1b', ref: 'C1(b)', text: 'Explain what each business document contains and is for, from a quotation and an order to an invoice, a credit or debit note, a statement, a remittance advice and a receipt.' },
          { id: 'c1c', ref: 'C1(c)', text: 'Explain the accounting equation and use it to show the effect of transactions.' },
          { id: 'c1d', ref: 'C1(d)', text: 'Describe the main features of a computerised accounting system, including keeping data on external servers in the cloud.' },
          { id: 'c1e', ref: 'C1(e)', text: 'Explain how an accounting system produces useful information while following the organisation’s policies and deadlines.' }
        ] },
        { id: 'c2', code: 'C2', title: 'Ledger accounts and journal entries', outcomes: [
          { id: 'c2a', ref: 'C2(a), C2(b)', text: 'Describe the main kinds of general ledger account and how financial data first enters the accounting system.' },
          { id: 'c2b', ref: 'C2(c), C2(d)', text: 'Work out the journal entry a described transaction needs and post it to the general ledger.' },
          { id: 'c2c', ref: 'C2(e)', text: 'Balance off and close general ledger accounts at the year end.' }
        ] }
      ]
    },
    {
      id: 'd', letter: 'D', title: 'Recording transactions and events',
      parts: [
        { id: 'd1', code: 'D1', title: 'Sales and purchases', outcomes: [
          { id: 'd1a', ref: 'D1(a), D1(b)', text: 'Post sales, purchases and their returns to the general ledger.' },
          { id: 'd1b', ref: 'D1(c), D1(d)', text: 'Explain how a sales tax works, calculate it on transactions and post it to the sales tax account.' },
          { id: 'd1c', ref: 'D1(e)', text: 'Account for discounts received from suppliers.' },
          { id: 'd1d', ref: 'D1(f)', text: 'Account for trade and settlement discounts given to customers as IFRS Accounting Standards require.' }
        ] },
        { id: 'd2', code: 'D2', title: 'Cash', outcomes: [
          { id: 'd2a', ref: 'D2(a)', text: 'Post cash receipts and payments to the bank account in the general ledger.' },
          { id: 'd2b', ref: 'D2(b)', text: 'Explain why petty cash spending needs its own record.' }
        ] },
        { id: 'd3', code: 'D3', title: 'Inventories', outcomes: [
          { id: 'd3a', ref: 'D3(a), D3(b)', text: 'Explain why inventory is adjusted at the period end, and record closing inventory and the cost of sales.' },
          { id: 'd3b', ref: 'D3(c), D3(d)', text: 'Value inventory at the lower of cost and net realisable value, and decide which costs belong in its cost.' },
          { id: 'd3c', ref: 'D3(e)', text: 'Explain the difference between keeping inventory records continuously and counting at the period end.' },
          { id: 'd3d', ref: 'D3(f)', text: 'Value closing inventory by FIFO and by periodic and continuous weighted average cost.' },
          { id: 'd3e', ref: 'D3(g)', text: 'Show how the choice of inventory valuation method changes profit and assets.' }
        ] },
        { id: 'd4', code: 'D4', title: 'Tangible non-current assets', outcomes: [
          { id: 'd4a', ref: 'D4(a), D4(b)', text: 'Define non-current assets and tell them from current assets.' },
          { id: 'd4b', ref: 'D4(c), D4(d)', text: 'Tell capital spending from expenses, and classify items of spending as one or the other.' },
          { id: 'd4c', ref: 'D4(e)', text: 'Record buying and disposing of tangible non-current assets in the general ledger as IFRS Accounting Standards require.' },
          { id: 'd4d', ref: 'D4(f)', text: 'Calculate and record the gain or loss on a disposal, including when an old asset is part-exchanged.' },
          { id: 'd4e', ref: 'D4(g)', text: 'Record a revaluation in the general ledger and show it in the statement of profit or loss and other comprehensive income and the statement of financial position.' },
          { id: 'd4f', ref: 'D4(h)', text: 'Calculate the gain or loss when a revalued asset is disposed of.' },
          { id: 'd4g', ref: 'D4(i), D4(j)', text: 'Show non-current asset balances and movements in the financial statements, and explain what a non-current asset register is for.' }
        ] },
        { id: 'd5', code: 'D5', title: 'Depreciation', outcomes: [
          { id: 'd5a', ref: 'D5(a), D5(c)', text: 'Explain why assets are depreciated and when each depreciation method suits an asset.' },
          { id: 'd5b', ref: 'D5(b)', text: 'Calculate depreciation by the straight-line and reducing-balance methods.' },
          { id: 'd5c', ref: 'D5(d), D5(g)', text: 'Record the depreciation charge and accumulated depreciation in the ledger, the statement of profit or loss and the statement of financial position.' },
          { id: 'd5d', ref: 'D5(e)', text: 'Calculate and record depreciation on a revalued asset, including moving the excess depreciation from the revaluation surplus to retained earnings.' },
          { id: 'd5e', ref: 'D5(f)', text: 'Adjust depreciation when the estimate of an asset’s useful life or residual value changes.' }
        ] },
        { id: 'd6', code: 'D6', title: 'Intangible assets and amortisation', outcomes: [
          { id: 'd6a', ref: 'D6(a), D6(b)', text: 'Tell intangible from tangible non-current assets and name the main kinds of intangible asset.' },
          { id: 'd6b', ref: 'D6(c)', text: 'Explain how IFRS Accounting Standards define and treat research and development.' },
          { id: 'd6c', ref: 'D6(d)', text: 'Decide from given facts how much development spending is capitalised and how much is an expense, and account for it.' },
          { id: 'd6d', ref: 'D6(e), D6(f)', text: 'Explain why intangible assets are amortised, and calculate and record the amortisation.' }
        ] },
        { id: 'd7', code: 'D7', title: 'Accruals, prepayments, accrued and deferred income', outcomes: [
          { id: 'd7a', ref: 'D7(a)', text: 'Apply the accruals concept to expenses and income paid or received early or late.' },
          { id: 'd7b', ref: 'D7(b)', text: 'Calculate the accruals, prepayments, accrued income and deferred income at a period end.' },
          { id: 'd7c', ref: 'D7(c), D7(d)', text: 'Make and reverse the journal entries for accruals, prepayments, accrued income and deferred income, and update the ledger accounts.' },
          { id: 'd7d', ref: 'D7(e), D7(f)', text: 'Show how these adjustments change profit and net assets, and where they appear in the financial statements.' }
        ] },
        { id: 'd8', code: 'D8', title: 'Receivables and payables', outcomes: [
          { id: 'd8a', ref: 'D8(a)', text: 'Give and explain examples of receivables and payables.' },
          { id: 'd8b', ref: 'D8(b), D8(c), D8(d)', text: 'Weigh the benefits and costs of selling on credit, and explain what credit limits and an aged receivables analysis are for.' },
          { id: 'd8c', ref: 'D8(e), D8(f), D8(g)', text: 'Write off an irrecoverable debt, record one later recovered, and show the effect on profit and the statement of financial position.' },
          { id: 'd8d', ref: 'D8(h), D8(i)', text: 'Set up and adjust an allowance for irrecoverable debts, and show the change in profit or loss and the closing allowance against receivables.' },
          { id: 'd8e', ref: 'D8(j)', text: 'Account for a contra that sets a receivable off against a payable of the same party.' },
          { id: 'd8f', ref: 'D8(k)', text: 'Prepare and reconcile supplier statements, and explain what they are for.' }
        ] },
        { id: 'd9', code: 'D9', title: 'Provisions and contingencies', outcomes: [
          { id: 'd9a', ref: 'D9(a), D9(b)', text: 'Define provisions, contingent liabilities and contingent assets, and classify items as one of them.' },
          { id: 'd9b', ref: 'D9(c)', text: 'Explain how each of provisions, contingent liabilities and contingent assets is accounted for or disclosed.' },
          { id: 'd9c', ref: 'D9(d), D9(e)', text: 'Calculate a provision and its change in the year, and make the journal entry for the movement.' },
          { id: 'd9d', ref: 'D9(f)', text: 'Report provisions in the financial statements.' }
        ] },
        { id: 'd10', code: 'D10', title: 'Capital structure and finance costs', outcomes: [
          { id: 'd10a', ref: 'D10(a)', text: 'Describe how a limited liability company is financed: ordinary shares, redeemable and irredeemable preference shares, and borrowings.' },
          { id: 'd10b', ref: 'D10(b), D10(c)', text: 'Explain retained earnings and the other parts of equity, and record those that appear in the statement of financial position.' },
          { id: 'd10c', ref: 'D10(d)', text: 'Record changes in share capital and share premium.' },
          { id: 'd10d', ref: 'D10(e), D10(f)', text: 'Explain bonus issues and rights issues, and what each gains and costs a company.' },
          { id: 'd10e', ref: 'D10(g), D10(h)', text: 'Calculate and record a bonus issue and a rights issue in the statement of financial position.' },
          { id: 'd10f', ref: 'D10(i)', text: 'Calculate and record dividends in the ledger and the financial statements.' },
          { id: 'd10g', ref: 'D10(j)', text: 'Calculate and record interest on borrowings in the ledger and the financial statements.' },
          { id: 'd10h', ref: 'D10(k)', text: 'Identify what goes into the statement of changes in equity.' }
        ] }
      ]
    },
    {
      id: 'e', letter: 'E', title: 'Reconciliations',
      parts: [
        { id: 'e1', code: 'E1', title: 'Bank reconciliations', outcomes: [
          { id: 'e1a', ref: 'E1(a), E1(b)', text: 'Explain why the bank account is reconciled and why the ledger and the bank’s records usually differ.' },
          { id: 'e1b', ref: 'E1(c)', text: 'Find and correct errors and omissions in the bank account in the ledger.' },
          { id: 'e1c', ref: 'E1(d), E1(e)', text: 'Reconcile the ledger bank account to the bank’s records, and work out either balance from the other.' },
          { id: 'e1d', ref: 'E1(f)', text: 'Identify the bank balance that goes into the financial statements.' }
        ] },
        { id: 'e2', code: 'E2', title: 'Payables account reconciliations', outcomes: [
          { id: 'e2a', ref: 'E2(a), E2(b)', text: 'Explain what the payables control account is for, how it fits double entry, and why it is checked against suppliers’ documents.' },
          { id: 'e2b', ref: 'E2(c)', text: 'Reconcile the payables control account to supplier statements.' },
          { id: 'e2c', ref: 'E2(d)', text: 'Identify and correct the errors that a payables reconciliation brings to light.' },
          { id: 'e2d', ref: 'E2(e)', text: 'Identify the payables figure that goes into the financial statements.' }
        ] }
      ]
    },
    {
      id: 'f', letter: 'F', title: 'Preparing a trial balance',
      parts: [
        { id: 'f1', code: 'F1', title: 'Trial balance', outcomes: [
          { id: 'f1a', ref: 'F1(a), F1(d)', text: 'Explain what a trial balance is for and what it cannot show.' },
          { id: 'f1b', ref: 'F1(b), F1(c)', text: 'List ledger balances in a trial balance, including an opening trial balance.' }
        ] },
        { id: 'f2', code: 'F2', title: 'Correction of errors', outcomes: [
          { id: 'f2a', ref: 'F2(a), F2(b)', text: 'Name the kinds of accounting error and say which of them a trial balance would reveal.' },
          { id: 'f2b', ref: 'F2(c)', text: 'Make the journal entries that correct errors.' },
          { id: 'f2c', ref: 'F2(d)', text: 'Calculate how errors change profit and the statement of financial position.' }
        ] },
        { id: 'f3', code: 'F3', title: 'Suspense accounts', outcomes: [
          { id: 'f3a', ref: 'F3(a), F3(b)', text: 'Explain what a suspense account is for and which errors create one.' },
          { id: 'f3b', ref: 'F3(c), F3(d)', text: 'Record entries in a suspense account and clear it with journal entries.' }
        ] }
      ]
    },
    {
      id: 'g', letter: 'G', title: 'Preparing financial statements',
      parts: [
        { id: 'g1', code: 'G1', title: 'Statement of financial position', outcomes: [
          { id: 'g1a', ref: 'G1(a)', text: 'Explain how the accounting equation, IFRS Accounting Standards and the business entity concept lie behind the statement of financial position.' },
          { id: 'g1b', ref: 'G1(b)', text: 'Prepare a statement of financial position, in full or in part.' }
        ] },
        { id: 'g2', code: 'G2', title: 'Statement of profit or loss and other comprehensive income', outcomes: [
          { id: 'g2a', ref: 'G2(a)', text: 'Calculate each profit line, from revenue and gross profit down to profit for the year and total comprehensive income.' },
          { id: 'g2b', ref: 'G2(b), G2(d)', text: 'Prepare a statement of profit or loss and other comprehensive income, in full or in part, with the items that must be shown on its face.' },
          { id: 'g2c', ref: 'G2(c)', text: 'Record the income tax expense, including an under- or over-provision from the year before.' },
          { id: 'g2d', ref: 'G2(e)', text: 'Explain how the statement of financial position and the statement of profit or loss and other comprehensive income link up.' }
        ] },
        { id: 'g3', code: 'G3', title: 'Disclosure notes', outcomes: [
          { id: 'g3a', ref: 'G3(a)', text: 'Explain why financial statements carry notes.' },
          { id: 'g3b', ref: 'G3(b)', text: 'Draft the notes on non-current assets, provisions, events after the reporting period and inventories.' }
        ] },
        { id: 'g4', code: 'G4', title: 'Events after the reporting period', outcomes: [
          { id: 'g4a', ref: 'G4(a)', text: 'Define an event after the reporting period as IFRS Accounting Standards do.' },
          { id: 'g4b', ref: 'G4(b), G4(c)', text: 'Sort events into adjusting and non-adjusting, and say how each is reported.' }
        ] },
        { id: 'g5', code: 'G5', title: 'Statement of cash flows', outcomes: [
          { id: 'g5a', ref: 'G5(a), G5(b)', text: 'Explain why profit and cash flow differ and why managers must control cash flow.' },
          { id: 'g5b', ref: 'G5(c)', text: 'Weigh up what a statement of cash flows does and does not tell its users.' },
          { id: 'g5c', ref: 'G5(d), G5(g)', text: 'Decide how a transaction affects cash flow and where it goes in the statement of cash flows.' },
          { id: 'g5d', ref: 'G5(e)', text: 'Calculate cash from operating activities by the indirect method.' },
          { id: 'g5e', ref: 'G5(e)', text: 'Calculate cash from operating activities by the direct method.' },
          { id: 'g5f', ref: 'G5(e)', text: 'Calculate the cash flows from investing and from financing activities.' },
          { id: 'g5g', ref: 'G5(f)', text: 'Prepare a statement of cash flows, in full or in part.' }
        ] },
        { id: 'g6', code: 'G6', title: 'Incomplete records', outcomes: [
          { id: 'g6a', ref: 'G6(a)', text: 'Find missing figures with the accounting equation and with ledger accounts.' },
          { id: 'g6b', ref: 'G6(a)', text: 'Find missing figures with cash and bank summaries and with margins and mark-ups.' }
        ] }
      ]
    },
    {
      id: 'h', letter: 'H', title: 'Preparing basic consolidated financial statements',
      parts: [
        { id: 'h1', code: 'H1', title: 'Subsidiaries', outcomes: [
          { id: 'h1a', ref: 'H1(a)', text: 'Explain parent, subsidiary, control, consolidated financial statements, non-controlling interests and a trade investment.' },
          { id: 'h1b', ref: 'H1(b)', text: 'Pick out the subsidiaries in a group.' },
          { id: 'h1c', ref: 'H1(c), H1(d)', text: 'Calculate goodwill at acquisition from the consideration in cash and shares, the non-controlling interest at fair value and the net assets at fair value.' },
          { id: 'h1d', ref: 'H1(c)', text: 'Prepare a consolidated statement of financial position, in full or in part, removing intra-group balances and unrealised profit, including a subsidiary bought during the year.' },
          { id: 'h1e', ref: 'H1(e)', text: 'Prepare a consolidated statement of profit or loss, in full or in part, removing intra-group trading and unrealised profit, including a subsidiary bought during the year.' }
        ] },
        { id: 'h2', code: 'H2', title: 'Associates', outcomes: [
          { id: 'h2a', ref: 'H2(a), H2(b)', text: 'Explain significant influence, and recognise an associate and its relationship with the investor in a group.' },
          { id: 'h2b', ref: 'H2(c)', text: 'Explain the idea behind the equity method of accounting for an associate.' }
        ] }
      ]
    },
    {
      id: 'i', letter: 'I', title: 'Interpretation of financial statements',
      parts: [
        { id: 'i1', code: 'I1', title: 'Why financial statements are analysed', outcomes: [
          { id: 'i1a', ref: 'I1(a), I1(b)', text: 'Explain how businesses use the analysis of financial statements and what ratios are meant to reveal.' }
        ] },
        { id: 'i2', code: 'I2', title: 'Ratios', outcomes: [
          { id: 'i2a', ref: 'I2(a)', text: 'Calculate profitability ratios.' },
          { id: 'i2b', ref: 'I2(a)', text: 'Calculate liquidity, efficiency and financial position ratios.' },
          { id: 'i2c', ref: 'I2(b)', text: 'Explain how ratios relate to one another.' }
        ] },
        { id: 'i3', code: 'I3', title: 'Analysis of financial statements', outcomes: [
          { id: 'i3a', ref: 'I3(a)', text: 'Calculate and interpret how the figures in the financial statements relate on profitability, liquidity, efficiency and financial position.' },
          { id: 'i3b', ref: 'I3(b)', text: 'Draw sound conclusions from financial statements and present them to the user who needs them.' }
        ] }
      ]
    }
  ]
};
// Every part's storage key: acca-fa-<part>-v1 (e.g. acca-fa-a1-v1)
window.ACCA_FA.areas.forEach(a => a.parts.forEach(p => { p.storageKey = 'acca-fa-' + p.id + '-v1'; }));
