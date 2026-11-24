// ACCA FA part F1: Trial balance. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FA_DATA = window.ACCA_FA_DATA || {}).f1 = {
  lessons: {
    f1a: {
      cap: "Purpose and limits",
      tldr: "A trial balance lists every ledger balance to check that debits equal credits; it cannot prove the ledger is free of errors.",
      icon: "scale",
      points: [
        { h: "A list, not an account", t: "A trial balance is a **list of the balances** on every general ledger account at one date, debit balances in one column and credit balances in the other. It is not part of the double entry itself." },
        { h: "An arithmetic check", t: "Every entry has equal debits and credits, so the two columns should have **equal totals**. If they agree, the double entry has been kept **arithmetically**; if not, at least one error exists." },
        { h: "A base for the accounts", t: "The trial balance gathers all balances in one place, so it is the **starting point** for year-end adjustments and for drawing up the statement of profit or loss and the statement of financial position." },
        { h: "What it reveals", t: "A disagreement shows errors such as a **one-sided entry**, unequal debit and credit amounts, two debits or two credits, an addition error in an account, or a balance **left out or put in the wrong column**." },
        { h: "What it cannot show", t: "Errors with **equal debits and credits** stay hidden: a transaction left out entirely, posted to the wrong account, recorded at the wrong amount from the start, posted the wrong way round, or two errors that cancel out." },
        { h: "Agreement is not proof", t: "A trial balance that agrees tells you the totals match, **nothing more**. The figures can still be wrong, so other checks (reconciliations, review of accounts) are still needed." }
      ],
      visual: {
        kind: "compare", title: "Will the trial balance show it?",
        cols: ["Debits still equal credits?", "Shown by the trial balance?"],
        rows: [
          { h: "One side of an entry missing", cells: ["No", "Yes"] },
          { h: "Balance left out of the list", cells: ["No", "Yes"] },
          { h: "Transaction left out entirely", cells: ["Yes", "No"] },
          { h: "Right amount, wrong account", cells: ["Yes", "No"] },
          { h: "Debit and credit reversed", cells: ["Yes", "No"] },
          { h: "Two errors that cancel out", cells: ["Yes", "No"] }
        ]
      },
      terms: [
        { t: "Trial balance", d: "A list of the debit and credit balances on all general ledger accounts at a given date, totalled to check that the two columns agree." },
        { t: "Error of omission", d: "A transaction left out of the books entirely, so neither side is recorded." },
        { t: "Error of commission", d: "An amount posted to the wrong account of the same kind, such as rent posted to the rates account." },
        { t: "Error of principle", d: "An amount posted to the wrong kind of account, such as a repair debited to a non-current asset account." },
        { t: "Error of original entry", d: "A wrong amount recorded in the book of prime entry, so both sides carry the same wrong figure." },
        { t: "Reversal of entries", d: "The right amount and accounts, but the debit and credit swapped." },
        { t: "Compensating errors", d: "Two or more errors whose effects on the totals cancel each other out." }
      ],
      example: {
        scenario: "Aldgate Florists finds four mistakes in its books: a $90 cash sale never recorded; a $400 rent payment credited to the bank but not debited anywhere; a $250 repair debited to the vans account; and the $1,600 trade payables balance left off the trial balance list.",
        steps: [
          "Unrecorded cash sale: nothing posted on either side, so the totals still agree. Not revealed.",
          "Rent credited to bank only: credits gain $400 with no matching debit. Revealed.",
          "Repair debited to vans: a debit of $250 and a credit of $250 still exist, in the wrong account. Not revealed.",
          "Payables left off the list: the credit column is short by $1,600. Revealed.",
          "Net effect: credits exceed debits by $400 and fall short by $1,600, so debits exceed credits by $1,200."
        ],
        answer: "Only the one-sided entry and the missing balance make the totals differ; the other two errors would sit unseen behind a trial balance that agrees."
      },
      traps: [
        { wrong: "If the trial balance agrees, the books are correct.", right: "It proves only that debits equal credits; many errors leave them equal." },
        { wrong: "The trial balance is one of the ledger accounts.", right: "It is a list taken from the ledger, outside the double entry." },
        { wrong: "A trial balance is a financial statement.", right: "It is an internal working list from which the financial statements are prepared." },
        { wrong: "Posting to the wrong account makes the totals differ.", right: "A debit and a credit of the same amount are still made, so the totals agree." }
      ],
      check: {
        q: "What does it mean when the two columns of a trial balance have equal totals?",
        options: ["Total debit balances equal total credit balances", "Every transaction has been recorded correctly", "The business made neither a profit nor a loss"],
        answer: 0,
        why: "Agreement is an arithmetic check only: errors with equal debits and credits, such as omissions or postings to the wrong account, can still exist."
      }
    },
    f1b: {
      cap: "Listing the balances",
      tldr: "List each ledger balance on its side: assets, expenses and drawings as debits; liabilities, capital and income as credits.",
      icon: "layers",
      points: [
        { h: "Balance off first", t: "Total each side of every general ledger account and find the **balance**: the difference, on the side with the larger total. That balance, not the totals, goes into the trial balance." },
        { h: "Debit column", t: "Assets (non-current assets **at cost**, inventory, receivables, cash and a bank account in funds), **expenses**, purchases, sales returns, carriage and **drawings**." },
        { h: "Credit column", t: "Liabilities (payables, loans, an **overdrawn** bank account), **capital** or share capital and reserves, **income** such as sales, purchase returns, **accumulated depreciation** and the **allowance for receivables**." },
        { h: "Contra balances", t: "Accumulated depreciation and the allowance for receivables are listed **separately** as credits, never netted off the asset; machinery appears at cost in the debit column." },
        { h: "Control accounts only", t: "Where control accounts are kept, the trial balance takes the **receivables and payables control account balances**. The personal accounts in the receivables and payables ledgers are memorandum and are not listed." },
        { h: "Inventory in the list", t: "A trial balance drawn up at the year end, before adjustments, shows **opening inventory** (brought forward). Closing inventory is counted afterwards and entered as a year-end adjustment." },
        { h: "Opening trial balance", t: "At the **start** of a business or a year it holds only assets, liabilities and capital (or reserves): income, expenses and drawings were closed off. Capital is the **balancing figure**: assets minus liabilities." }
      ],
      visual: {
        kind: "compare", title: "Which column?",
        cols: ["Debit column", "Credit column"],
        rows: [
          { h: "Assets", cells: ["Cost, inventory, receivables, bank in funds", "Overdraft, accumulated depreciation, allowance"] },
          { h: "Liabilities", cells: ["None", "Payables, loans"] },
          { h: "Owner", cells: ["Drawings", "Capital, share capital, retained earnings"] },
          { h: "Income", cells: ["Sales returns", "Sales, purchase returns, other income"] },
          { h: "Expenses", cells: ["Purchases, wages, rent, carriage", "None"] }
        ]
      },
      terms: [
        { t: "Balance", d: "The difference between the two sides of a ledger account, on the side with the larger total." },
        { t: "Opening trial balance", d: "A trial balance at the start of a business or a period, listing only assets, liabilities and capital or reserves." },
        { t: "Accumulated depreciation", d: "The total depreciation charged on non-current assets to date, kept as a credit balance beside the asset at cost." },
        { t: "Allowance for receivables", d: "A credit balance that reduces receivables for debts expected not to be collected." },
        { t: "Control account", d: "A general ledger account holding the totals of all customers' or suppliers' personal accounts." }
      ],
      example: {
        scenario: "Linden Grove Kennels has these ledger balances at 31 March: capital $20,000, sales $64,800, purchases $31,500, wages $17,200, kennels at cost $30,000, accumulated depreciation $6,000, trade receivables $4,100, trade payables $3,700, bank overdraft $1,300, drawings $13,000.",
        steps: [
          "Debit column (assets at cost, expenses, drawings): purchases $31,500, wages $17,200, kennels $30,000, receivables $4,100, drawings $13,000.",
          "Debit total: $31,500 + $17,200 + $30,000 + $4,100 + $13,000 = $95,800.",
          "Credit column (capital, income, liabilities, contra balances): capital $20,000, sales $64,800, accumulated depreciation $6,000, payables $3,700, overdraft $1,300.",
          "Credit total: $20,000 + $64,800 + $6,000 + $3,700 + $1,300 = $95,800.",
          "The totals agree, so no arithmetic error shows."
        ],
        answer: "Both columns total $95,800. The overdraft and accumulated depreciation sit in the credit column; the kennels appear at cost."
      },
      traps: [
        { wrong: "A bank balance always goes in the debit column.", right: "An overdrawn bank account is a liability and goes in the credit column." },
        { wrong: "Non-current assets are listed at carrying amount.", right: "Cost is a debit and accumulated depreciation a separate credit." },
        { wrong: "Each customer's balance is listed in the trial balance.", right: "Only the receivables control account balance is listed." },
        { wrong: "An opening trial balance includes last year's sales and expenses.", right: "They were closed to profit or loss; only assets, liabilities and capital remain." },
        { wrong: "Drawings belong with capital in the credit column.", right: "Drawings reduce capital, so they have a debit balance." }
      ],
      check: {
        q: "In which column of a trial balance does the balance on the sales account appear?",
        options: ["Debit column", "Credit column", "Neither: sales are not listed"],
        answer: 1,
        why: "Sales are income, which is increased by credits, so the sales account has a credit balance."
      }
    }
  },
  questions: [
    // f1a: what a trial balance is for and what it cannot show
    {
      id: "f1a-01", o: "f1a", type: "mc", marks: 2, diff: 1,
      stem: "What is the main purpose of a trial balance?",
      options: [
        "To prove that the ledger accounts contain no errors",
        "To check that total debit balances equal total credit balances",
        "To calculate the profit or loss for the period",
        "To show the financial position of the business to its owners"
      ],
      answer: 1,
      wrong: { 0: "Many errors, such as omissions or postings to the wrong account, leave the totals equal, so agreement proves nothing more than arithmetic.", 2: "Profit is worked out in the statement of profit or loss; the trial balance only lists balances.", 3: "That is the job of the statement of financial position, a published statement; the trial balance is an internal list." },
      why: "Each entry has equal debits and credits, so a list of all balances should show equal totals. The trial balance checks this arithmetic and gathers the balances for the financial statements.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1a-02", o: "f1a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following errors would NOT cause the totals of a trial balance to differ?",
      options: [
        "A credit sale of $640 left out of the books entirely",
        "A rent payment credited to the bank with no debit entry",
        "The cost of repairing a van debited to the vans account",
        "The trade payables balance left off the trial balance list",
        "An electricity bill debited as $300 and credited as $30"
      ],
      answer: [0, 2],
      wrong: { 1: "Only one side was posted, so credits exceed debits by the amount of the rent.", 3: "Leaving a credit balance out makes the credit column short.", 4: "The debit and credit amounts differ by $270, so the totals differ." },
      why: "An error of omission records nothing on either side, and an error of principle posts equal debits and credits to the wrong kind of account. Both leave the trial balance agreeing.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1a-03", o: "f1a", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about a trial balance true or false?",
      rows: [
        "It is one of the accounts in the double-entry system.",
        "It lists the balances on the general ledger accounts at one date.",
        "It shows that the books are free of errors when its totals agree.",
        "It is a starting point for preparing the financial statements."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 1, 0],
      why: "A trial balance is a list drawn from the ledger at a date, outside the double entry. It is used to prepare the financial statements, but agreeing totals prove only that debits equal credits, not that the books are free of errors.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1a-04", o: "f1a", type: "mc", marks: 2, diff: 1,
      stem: "A trial balance whose totals agree shows that ________, but it does not show that ________. Which words correctly complete this sentence?",
      options: [
        "every transaction was recorded; the debits equal the credits",
        "the debits equal the credits; profit has been calculated",
        "the debits equal the credits; every entry is correct",
        "every entry is correct; every transaction was recorded"
      ],
      answer: 2,
      wrong: { 0: "This is the wrong way round: agreement shows the arithmetic, not that nothing was left out.", 1: "Profit is never shown by a trial balance, agreeing or not; the point is what agreement fails to prove about the entries.", 3: "Agreement cannot show that entries are correct: a posting to the wrong account still agrees." },
      why: "Agreement confirms only that total debit balances equal total credit balances. Errors of omission, commission, principle, original entry, reversal and compensating errors all leave the totals equal.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1a-05", o: "f1a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: A trial balance lists the balances on the general ledger accounts at a particular date. 2: A trial balance is published with the financial statements so shareholders can check the double entry. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: the trial balance is an internal working list, not a published statement.", 2: "Statement 2 is false: shareholders receive the financial statements, not the trial balance.", 3: "Statement 1 is true: that is exactly what a trial balance is." },
      why: "A trial balance is drawn up inside the business from the general ledger at a date, and the financial statements are prepared from it. It is not itself published.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1a-06", o: "f1a", type: "mc", marks: 2, diff: 2,
      stem: "Priya Nair, a bookkeeper, recorded a supplier's invoice for printer repairs of $540 in the book of prime entry as $450. It was then posted as Dr Repairs $450, Cr Payables $450. No other errors exist. What will the trial balance show?",
      options: [
        "Debits exceed credits by $90",
        "Credits exceed debits by $90",
        "Credits exceed debits by $180",
        "The totals agree"
      ],
      answer: 3,
      wrong: { 0: "Both sides were posted at $450, so neither column gains more than the other.", 1: "The $90 understatement hits the debit and the credit equally.", 2: "Doubling the $90 assumes one side was posted at $540; both used $450." },
      why: "This is an error of original entry: the wrong amount went into the book of prime entry, so the debit and credit carry the same wrong figure and the trial balance agrees.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1a-07", o: "f1a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following errors would cause the totals of a trial balance to differ?",
      options: [
        "Rent of $700 debited to the rates account and credited to the bank",
        "A cash sale of $310 not recorded in any account",
        "Electricity of $200 debited to electricity and credited to the bank as $20",
        "A purchase of $380 recorded as $830 in both purchases and payables"
      ],
      answer: 2,
      wrong: { 0: "This is an error of commission: an equal debit and credit were made, one to the wrong expense account.", 1: "An error of omission: neither side was posted, so the totals stay equal.", 3: "The same wrong figure went to both sides, so the totals still agree." },
      why: "The debit of $200 and the credit of $20 are unequal, so debits exceed credits by $180 and the trial balance does not agree.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1a-08", o: "f1a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT something a trial balance does?",
      options: [
        "Checks that total debits equal total credits",
        "Gathers the balances needed for the financial statements",
        "Proves that every transaction has been recorded",
        "Provides a starting point for year-end adjustments"
      ],
      answer: 2,
      wrong: { 0: "This is its main purpose: an arithmetic check on the double entry.", 1: "The financial statements are drawn up from the balances it lists.", 3: "Accruals, depreciation and other adjustments are made to the trial balance figures." },
      why: "A transaction left out of the books entirely touches neither column, so the trial balance cannot reveal it. It cannot prove completeness.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1a-09", o: "f1a", type: "match", marks: 2, diff: 2,
      stem: "Brannock Joinery finds the errors below, each the only error in its books. Would the trial balance still agree?",
      rows: [
        "A cash sale of $300 was not recorded at all.",
        "A credit purchase of $700 was debited to purchases as $700 and credited to payables as $70.",
        "The cost of repairing a machine was debited to the machinery account.",
        "The bank balance of $2,100 was left out of the trial balance."
      ],
      cols: ["Still agrees", "Does not agree"],
      answer: [0, 1, 0, 1],
      why: "An omission and an error of principle each leave equal debits and credits. Unequal amounts ($700 and $70) and a balance left off the list make the columns differ.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1a-10", o: "f1a", type: "mc", marks: 2, diff: 3,
      stem: "The sales account of Westmere Cafe was overcast (added up too high) by $100, and the wages account was also overcast by $100. There are no other errors. What does the trial balance show?",
      options: [
        "Debits exceed credits by $100",
        "The totals agree",
        "Credits exceed debits by $200",
        "Credits exceed debits by $100"
      ],
      answer: 1,
      wrong: { 0: "The wages error adds $100 to debits, but the sales error adds $100 to credits as well.", 2: "The two errors are on opposite sides, so they cancel rather than add.", 3: "The sales error adds $100 to credits, but the wages error adds $100 to debits too." },
      why: "Sales has a credit balance and wages a debit balance, so each column is overstated by $100. These are compensating errors: the totals agree although both balances are wrong.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1a-11", o: "f1a", type: "mc", marks: 2, diff: 3,
      stem: "A customer of Calloway Printing paid $900, which was recorded as Dr Receivables $900, Cr Bank $900. There are no other errors. Which of the following is correct?",
      options: [
        "The trial balance does not agree, by $1,800",
        "The trial balance does not agree, by $900",
        "The trial balance agrees; receivables are overstated by $900",
        "The trial balance agrees; receivables are overstated by $1,800"
      ],
      answer: 3,
      wrong: { 0: "A debit and a credit of $900 were both made, so the totals still agree.", 1: "Equal debit and credit amounts were posted, so there is no difference.", 2: "Receivables were debited $900 when they should have been credited $900, a swing of $1,800, not $900." },
      why: "This is a reversal of entries: equal amounts on the wrong sides. The totals agree, but receivables are $1,800 too high and the bank $1,800 too low.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1a-12", o: "f1a", type: "mc", marks: 2, diff: 1,
      stem: "From which of the following is a trial balance drawn up?",
      options: [
        "The totals of the books of prime entry",
        "The balances on the general ledger accounts",
        "The balances on customers' personal accounts",
        "The bank statement at the end of the period"
      ],
      answer: 1,
      wrong: { 0: "Day book totals are posted to the ledger first; the trial balance lists the resulting ledger balances.", 2: "Personal accounts are memorandum records; the receivables control account balance is listed instead.", 3: "The bank statement is the bank's record; the trial balance uses the bank account in the ledger." },
      why: "A trial balance lists the balance on every general ledger account, debits in one column and credits in the other.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1a-13", o: "f1a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: A trial balance whose totals differ shows that at least one error has been made. 2: The difference can be held in a suspense account until the errors are found. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also true: a suspense account holds the difference temporarily.", 1: "Statement 1 is also true: correct double entry always gives equal totals.", 3: "Both statements describe how a disagreeing trial balance is treated." },
      why: "Correct double entry always gives equal totals, so any difference proves an error, in the ledger or in the list itself. The difference is put to a suspense account while the errors are traced.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1a-14", o: "f1a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are limitations of a trial balance?",
      options: [
        "It cannot reveal a debit posted without its matching credit",
        "It cannot reveal a transaction left out of the books entirely",
        "It cannot reveal a balance listed in the wrong column",
        "It cannot reveal an addition error in one ledger account",
        "It cannot reveal an amount posted to the wrong expense account"
      ],
      answer: [1, 4],
      wrong: { 0: "A one-sided entry makes the totals differ, so the trial balance does reveal it.", 2: "A balance in the wrong column overstates one total and understates the other, so it shows.", 3: "An addition error changes one balance without a matching change elsewhere, so the totals differ." },
      why: "An error of omission and an error of commission each leave debits equal to credits, so the trial balance agrees and hides them.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1a-15", o: "f1a", type: "mc", marks: 2, diff: 2,
      stem: "Oluwaseun Adeyemi extracts the trial balance of Saffron Lane Bakery: both columns total $84,250. His manager says this proves the bakery's records are correct. Which of the following best describes the position?",
      options: [
        "The manager is right, as the totals agree to the dollar",
        "The manager is right, provided no suspense account is open",
        "The totals agree, but errors that keep debits equal to credits may remain",
        "The totals agree only because a balance has been left out"
      ],
      answer: 2,
      wrong: { 0: "Equal totals prove only the arithmetic: errors such as omissions or reversals leave them equal.", 1: "Even with no suspense account, errors of omission, commission and principle can be hidden.", 3: "Nothing suggests a missing balance: leaving one out would make the totals differ, not agree." },
      why: "A trial balance that agrees confirms only that debits equal credits. Errors of omission, commission, principle, original entry, reversal and compensating errors can all still be present.",
      rev: ['solve', 'fact']
    },

    // f1b: listing ledger balances; the opening trial balance
    {
      id: "f1b-01", o: "f1b", type: "match", marks: 2, diff: 1,
      stem: "In which column of the trial balance does the balance on each of these accounts appear?",
      rows: ["Accumulated depreciation", "Sales returns", "Drawings", "Bank overdraft"],
      cols: ["Debit", "Credit"],
      answer: [1, 0, 0, 1],
      why: "Accumulated depreciation reduces an asset and an overdraft is a liability: both are credits. Sales returns reduce income and drawings reduce capital: both are debits.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1b-02", o: "f1b", type: "match", marks: 2, diff: 2,
      stem: "Silverdale Motors is listing its year-end balances before any adjustments. Is each of these a debit or a credit balance?",
      rows: ["Allowance for receivables", "Carriage inwards", "Purchase returns", "Inventory brought forward"],
      cols: ["Debit", "Credit"],
      answer: [1, 0, 1, 0],
      why: "The allowance for receivables reduces an asset and purchase returns reduce an expense, so both are credits. Carriage inwards is an expense and inventory an asset, so both are debits.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1b-03", o: "f1b", type: "num", marks: 2, diff: 2,
      stem: "The ledger balances of Dunmore Signs at 30 June are below; the bank account is in funds. What is the total of the debit column of its trial balance? Give your answer to the nearest $.",
      table: { caption: "Dunmore Signs: ledger balances at 30 June", head: ["Account", "$"], rows: [["Capital", "13,600"], ["Sales", "96,400"], ["Purchases", "58,200"], ["Rent", "9,600"], ["Wages", "18,300"], ["Trade receivables", "7,450"], ["Trade payables", "5,920"], ["Bank", "3,870"], ["Motor vehicles at cost", "21,000"], ["Drawings", "12,500"], ["Bank loan", "15,000"]] },
      answer: { value: 130920, dp: 0, unit: "$" },
      steps: [
        "Debit balances (assets, expenses, drawings): purchases $58,200, rent $9,600, wages $18,300, receivables $7,450, bank $3,870, motor vehicles $21,000, drawings $12,500.",
        "Debit total = $58,200 + $9,600 + $18,300 + $7,450 + $3,870 + $21,000 + $12,500 = $130,920.",
        "Check: credits = capital $13,600 + sales $96,400 + payables $5,920 + loan $15,000 = $130,920."
      ],
      why: "Assets, expenses and drawings have debit balances; capital, income and liabilities have credit balances. Both columns total $130,920.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1b-04", o: "f1b", type: "mc", marks: 2, diff: 2,
      stem: "Hartley Plumbing starts the year with the balances below. What figure for capital appears in its opening trial balance?",
      table: { caption: "Hartley Plumbing: balances at 1 January", head: ["Item", "$"], rows: [["Van", "18,000"], ["Tools", "4,500"], ["Inventory", "2,300"], ["Bank (in funds)", "3,200"], ["Trade payables", "1,900"], ["Bank loan", "8,000"]] },
      options: ["$28,000", "$37,900", "$18,100", "$34,100"],
      answer: 2,
      wrong: { 0: "This is total assets only: the liabilities have not been deducted.", 1: "This adds the liabilities to the assets instead of deducting them.", 3: "This treats the bank loan as an asset: $28,000 + $8,000 - $1,900." },
      why: "In an opening trial balance capital is the balancing figure: assets $28,000 ($18,000 + $4,500 + $2,300 + $3,200) less liabilities $9,900 ($1,900 + $8,000) = $18,100, a credit.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1b-05", o: "f1b", type: "mr", marks: 2, diff: 2,
      stem: "Gilmour Optics, a sole trader's business, draws up an opening trial balance on the first day of its new year. Which TWO of the following accounts would it include?",
      options: ["Sales", "Capital", "Rent expense", "Trade receivables", "Drawings"],
      answer: [1, 3],
      wrong: { 0: "Sales were closed to profit or loss at the end of last year and start the new year at nil.", 2: "Expenses were closed to profit or loss, so the account starts the new year at nil.", 4: "Last year's drawings were closed to capital, and none have been taken yet in the new year." },
      why: "An opening trial balance holds only balances carried forward: assets (such as receivables), liabilities and capital. Income, expenses and drawings were closed off at the last year end.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1b-06", o: "f1b", type: "num", marks: 2, diff: 2,
      stem: "The trade receivables account of Pellow Trading for the year is below. What figure for trade receivables goes into the trial balance at the year end? Give your answer to the nearest $.",
      table: { caption: "Trade receivables account: year", head: ["Debit", "$", "Credit", "$"], rows: [["Balance b/d", "6,200", "Bank", "28,900"], ["Sales", "31,400", "Sales returns", "750"]] },
      answer: { value: 7950, dp: 0, unit: "$" },
      steps: [
        "Debit side: $6,200 + $31,400 = $37,600.",
        "Credit side: $28,900 + $750 = $29,650.",
        "Balance = $37,600 - $29,650 = $7,950, a debit balance (an asset)."
      ],
      why: "The trial balance takes the balance on the account, the difference between its two sides: $7,950 on the debit side, listed in the debit column.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1b-07", o: "f1b", type: "mc", marks: 2, diff: 2,
      stem: "During the year the bank account of Juniper Yard had total debits of $14,300 and total credits of $16,050; there was no opening balance. How does the bank appear in the trial balance?",
      options: [
        "$1,750 in the debit column",
        "$30,350 in the debit column",
        "$1,750 in the credit column",
        "$16,050 in the credit column"
      ],
      answer: 2,
      wrong: { 0: "The side is wrong: more was paid out than paid in, so the account is overdrawn.", 1: "This adds the two sides together instead of taking the difference.", 3: "This lists the credit total, not the balance." },
      why: "Credits exceed debits by $16,050 - $14,300 = $1,750. The account is overdrawn, a liability, so the balance goes in the credit column.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1b-08", o: "f1b", type: "num", marks: 2, diff: 2,
      stem: "The trial balance of Aston Moor Garage below agrees, but the rent figure has been smudged. What is the balance on the rent account? Give your answer to the nearest $.",
      table: { caption: "Aston Moor Garage: trial balance", head: ["Account", "Debit $", "Credit $"], rows: [["Capital", "", "25,000"], ["Sales", "", "82,600"], ["Trade payables", "", "4,350"], ["Purchases", "47,900", ""], ["Wages", "16,200", ""], ["Rent", "?", ""], ["Trade receivables", "6,850", ""], ["Bank", "2,700", ""], ["Equipment at cost", "18,000", ""], ["Drawings", "9,000", ""]] },
      answer: { value: 11300, dp: 0, unit: "$" },
      steps: [
        "Credit total: $25,000 + $82,600 + $4,350 = $111,950.",
        "Debits other than rent: $47,900 + $16,200 + $6,850 + $2,700 + $18,000 + $9,000 = $100,650.",
        "The columns agree, so rent = $111,950 - $100,650 = $11,300."
      ],
      why: "A trial balance that agrees has equal totals, so a missing debit balance is the credit total less the other debits.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1b-09", o: "f1b", type: "mc", marks: 2, diff: 1,
      stem: "Mortlake Press owns machinery that cost $40,000, with accumulated depreciation of $14,000. How does this appear in its trial balance?",
      options: [
        "Machinery $26,000 in the debit column only",
        "Machinery $40,000 debit and accumulated depreciation $14,000 credit",
        "Machinery $40,000 debit and accumulated depreciation $14,000 debit",
        "Machinery $54,000 in the debit column only"
      ],
      answer: 1,
      wrong: { 0: "This lists the carrying amount; the ledger keeps cost and accumulated depreciation in separate accounts.", 2: "Accumulated depreciation reduces an asset, so it is a credit balance.", 3: "This adds the depreciation to cost instead of keeping it as a separate credit." },
      why: "Cost and accumulated depreciation are separate ledger accounts. Cost is a debit balance; accumulated depreciation, which reduces the asset, is a credit balance.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1b-10", o: "f1b", type: "num", marks: 2, diff: 3,
      stem: "The ledger balances of Hyde Mills Ltd at its year end are below. What is the total of the credit column of its trial balance? Give your answer to the nearest $.",
      table: { caption: "Hyde Mills Ltd: ledger balances", head: ["Account", "$"], rows: [["Share capital", "50,000"], ["Retained earnings", "14,000"], ["Revenue", "140,000"], ["Purchases", "81,500"], ["Administrative expenses", "22,300"], ["Distribution costs", "14,800"], ["Property at cost", "90,000"], ["Accumulated depreciation", "18,000"], ["Inventory", "11,200"], ["Trade receivables", "15,600"], ["Trade payables", "9,700"], ["Bank overdraft", "3,100"], ["Allowance for receivables", "600"]] },
      answer: { value: 235400, dp: 0, unit: "$" },
      steps: [
        "Credit balances: share capital $50,000, retained earnings $14,000, revenue $140,000, accumulated depreciation $18,000, payables $9,700, overdraft $3,100, allowance $600.",
        "Credit total = $50,000 + $14,000 + $140,000 + $18,000 + $9,700 + $3,100 + $600 = $235,400.",
        "Check: debits = $81,500 + $22,300 + $14,800 + $90,000 + $11,200 + $15,600 = $235,400."
      ],
      why: "Equity, income, liabilities (including the overdraft) and the contra balances against assets (accumulated depreciation, allowance for receivables) are credits.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1b-11", o: "f1b", type: "mc", marks: 2, diff: 3,
      stem: "A clerk at Quillon Tours listed a bank overdraft of $600 in the debit column of the trial balance, giving totals of $62,400 debit and $61,200 credit. There are no other errors. What are the correct totals?",
      options: [
        "Debit $61,800, credit $61,800",
        "Debit $61,800, credit $61,200",
        "Debit $62,400, credit $61,800",
        "Debit $63,000, credit $61,200"
      ],
      answer: 0,
      wrong: { 1: "The $600 is taken out of the debit column but never added to the credit column.", 2: "The $600 is added to credits but left in the debit column too.", 3: "This adds the $600 to debits again instead of moving it to credits." },
      why: "An overdraft is a liability. Moving $600 from the debit column to the credit column gives $62,400 - $600 = $61,800 debit and $61,200 + $600 = $61,800 credit.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1b-12", o: "f1b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the opening trial balance of a continuing sole trader's business true or false?",
      rows: [
        "It includes last year's closing balance on the sales account.",
        "Its inventory figure is last year's closing inventory.",
        "Its capital includes last year's profit less drawings.",
        "It includes last year's drawings as a debit balance."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Income, expenses and drawings were closed off at the year end, so they are not in the opening trial balance. Closing inventory became the new year's opening asset, and profit less drawings was added to capital.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1b-13", o: "f1b", type: "num", marks: 2, diff: 2,
      stem: "Faisal Rahman takes over a hardware shop and records these balances on the first day of trading. What figure for capital appears in his opening trial balance? Give your answer to the nearest $.",
      table: { caption: "Opening balances", head: ["Item", "$"], rows: [["Premises", "120,000"], ["Fixtures", "15,000"], ["Inventory", "8,400"], ["Trade receivables", "5,300"], ["Bank overdraft", "2,600"], ["Trade payables", "6,700"], ["Mortgage loan", "60,000"]] },
      answer: { value: 79400, dp: 0, unit: "$" },
      steps: [
        "Assets (debits): $120,000 + $15,000 + $8,400 + $5,300 = $148,700.",
        "Liabilities (credits): overdraft $2,600 + payables $6,700 + mortgage $60,000 = $69,300.",
        "Capital, the balancing credit = $148,700 - $69,300 = $79,400."
      ],
      why: "An opening trial balance holds assets, liabilities and capital only, so capital is whatever credit makes the columns agree: assets less liabilities.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1b-14", o: "f1b", type: "mc", marks: 2, diff: 2,
      stem: "Rookwood Tiles keeps a receivables control account in its general ledger and an account for each customer in its receivables ledger. Which figure for receivables goes into its trial balance?",
      options: [
        "Each customer's balance, listed one by one",
        "The control account balance and each customer's balance",
        "The balance on the receivables control account",
        "Only the customers' balances that are debit balances"
      ],
      answer: 2,
      wrong: { 0: "Personal accounts are memorandum records outside the double entry; the control account balance is listed instead.", 1: "Listing both would count the same debts twice.", 3: "Personal accounts are not listed at all; the control account total is used." },
      why: "Where a control account is kept, it forms part of the double entry and its balance goes into the trial balance. The personal accounts are memorandum records that support it.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1b-15", o: "f1b", type: "mc", marks: 2, diff: 2,
      stem: "Selby Cutlers draws up its trial balance on the last day of its year, before any year-end adjustments. Which inventory figure does the trial balance show?",
      options: [
        "The inventory counted on the last day of the year",
        "The opening inventory brought forward from last year",
        "The purchases for the year less the inventory counted",
        "The average of the opening and closing inventory"
      ],
      answer: 1,
      wrong: { 0: "Closing inventory is counted after the ledger is balanced and entered as a year-end adjustment.", 2: "This mixes purchases with inventory; the two are separate balances in the trial balance.", 3: "No averaging is done; the ledger simply holds last year's closing figure." },
      why: "The inventory account is not updated during the year: purchases go to the purchases account. Before adjustments it still holds the opening inventory, a debit.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1a-16", o: "f1a", type: "mr", marks: 2, diff: 2,
      stem: "Kendal Outdoors extracts a trial balance at 30 June 20X7 and both columns total $412,600. The owner, Bryn Hale, tells his bank that the agreement proves the ledger is free of errors. His accountant, Nia, lists four errors that might still be in the records. Which TWO of these errors could be present even though the trial balance agrees?",
      options: [
        "A credit sale of $900 was not recorded anywhere",
        "A payment of $250 for stationery was debited to bank and credited to stationery",
        "A receipt of $400 from a customer was debited to bank but not posted to receivables",
        "The rent account balance of $3,600 was listed in the trial balance as $3,060"
      ],
      answer: [0,1],
      wrong: { 2: "A one-sided entry leaves debits $400 higher than credits, so the trial balance would not agree.", 3: "Listing one balance wrongly makes the debit column $540 short, so the totals would differ." },
      why: "An error of omission and a complete reversal of entries both keep debits equal to credits, so the trial balance still agrees. One-sided entries and wrongly listed balances make the totals differ.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1b-16", o: "f1b", type: "num", marks: 2, diff: 2,
      stem: "Liesel Haas prepares the opening trial balance of her business at 1 January 20X7 from the balances carried down at the end of the previous year. They are: premises $60,000, inventory $8,400, trade receivables $5,100, bank overdraft $2,300, trade payables $6,700 and a bank loan of $20,000. Her capital is the only balance not yet listed. What is her capital at 1 January 20X7? Give your answer to the nearest $.",
      answer: { value: 44500, dp: 0, unit: "$" },
      steps: [
        "Debit balances (assets): $60,000 + $8,400 + $5,100 = $73,500.",
        "Credit balances other than capital: overdraft $2,300 + payables $6,700 + loan $20,000 = $29,000.",
        "Capital is the credit that makes the columns agree: $73,500 - $29,000 = $44,500.",
        "Treating the overdraft as a debit would give $75,800 - $26,700 = $49,100, which is wrong: an overdraft is owed to the bank."
      ],
      why: "An opening trial balance holds only asset, liability and capital balances. Capital is the difference between the debit balances (assets) and the credit balances (liabilities, including the overdraft).",
      rev: ["solve", "fact"]
    },
    {
      id: "f1a-17", o: "f1a", type: "match", marks: 2, diff: 1,
      stem: "The trial balance of Darrow Supplies agrees. Are these statements about what that proves true or false?",
      rows: [
        "No transaction has been left out of the records",
        "Every entry has been posted to the correct account",
        "The profit for the year is correctly stated",
        "There are no compensating errors in the ledger"
      ],
      cols: ["True","False"],
      answer: [1,1,1,1],
      why: "All four are false. Agreeing totals prove only that debits equal credits; omissions, errors of commission and principle, reversals and compensating errors can all remain, so profit may still be wrong.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: []
};
