// ACCA FA part G2: Statement of profit or loss and other comprehensive income. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FA_DATA = window.ACCA_FA_DATA || {}).g2 = {
  lessons: {
    g2a: {
      cap: "The profit lines",
      tldr: "Gross profit, less operating costs, finance costs and tax, gives profit for the year; add OCI for total comprehensive income.",
      icon: "layers",
      points: [
        { h: "Revenue", t: "**Revenue** is sales of the year **net of sales returns** and **excluding sales tax**, which the business only collects for the tax authority." },
        { h: "Cost of sales", t: "Opening inventory + purchases (less purchase returns, plus **carriage inwards**) - closing inventory, plus any production costs the business charges here, such as factory depreciation." },
        { h: "Gross profit", t: "**Revenue - cost of sales.** It shows how much the business earns on trading before the costs of selling and running it." },
        { h: "Operating costs", t: "**Distribution costs** (selling and delivering, carriage outwards) and **administrative expenses** (running the office, irrecoverable debts) are taken off to give **profit from operations**." },
        { h: "Finance and tax", t: "Take off **finance costs** (interest for the period, paid or not) to reach **profit before tax**; take off the **income tax expense** to reach **profit for the year**." },
        { h: "Total comprehensive income", t: "Add **other comprehensive income**, such as a revaluation gain, to profit for the year. Dividends are never deducted: they go to the statement of changes in equity." },
        { h: "Year-end adjustments", t: "Each expense line is the cost **of the year**: add accruals, take off prepayments, add depreciation and changes in the allowance for receivables before adding up." }
      ],
      visual: {
        kind: "flow",
        title: "From revenue down to total comprehensive income",
        steps: [
          { h: "Gross profit", t: "Revenue less cost of sales" },
          { h: "Profit from operations", t: "Less distribution costs and administrative expenses" },
          { h: "Profit before tax", t: "Less finance costs" },
          { h: "Profit for the year", t: "Less income tax expense" },
          { h: "Total comprehensive income", t: "Plus other comprehensive income" }
        ]
      },
      terms: [
        { t: "Gross profit", d: "Revenue less cost of sales." },
        { t: "Profit from operations", d: "Gross profit less distribution costs and administrative expenses, before finance costs and tax." },
        { t: "Profit for the year", d: "Profit before tax less the income tax expense; it goes to retained earnings." },
        { t: "Total comprehensive income", d: "Profit for the year plus other comprehensive income, such as gains on revaluing property." }
      ],
      example: {
        scenario: "Kelwick Ltd: revenue $600,000; opening inventory $40,000; purchases $350,000; closing inventory $45,000; distribution costs $70,000; administrative expenses $80,000; finance costs $10,000; income tax expense $12,000; a gain of $25,000 on revaluing land.",
        steps: [
          "Cost of sales = $40,000 + $350,000 - $45,000 = $345,000.",
          "Gross profit = $600,000 - $345,000 = $255,000.",
          "Profit from operations = $255,000 - $70,000 - $80,000 = $105,000.",
          "Profit before tax = $105,000 - $10,000 = $95,000.",
          "Profit for the year = $95,000 - $12,000 = $83,000.",
          "Total comprehensive income = $83,000 + $25,000 = $108,000."
        ],
        answer: "Profit for the year is $83,000 and total comprehensive income is $108,000."
      },
      traps: [
        { wrong: "Carriage inwards is a distribution cost.", right: "It is part of the cost of buying goods, so it goes in cost of sales; carriage outwards is a distribution cost." },
        { wrong: "Dividends are deducted to reach profit.", right: "Dividends are paid out of profit and go to the statement of changes in equity." },
        { wrong: "A revaluation gain increases profit.", right: "It is other comprehensive income: below profit for the year, in total comprehensive income." }
      ],
      check: {
        q: "Which line comes straight after finance costs are deducted?",
        options: ["Profit before tax", "Gross profit", "Profit from operations"],
        answer: 0,
        why: "Profit from operations less finance costs gives profit before tax; tax is then taken off to give profit for the year."
      }
    },

    g2b: {
      cap: "Preparing the SPLOCI",
      tldr: "Group costs by function, show the lines IAS 1 requires, put revaluation gains in OCI and owner items in changes in equity.",
      icon: "book",
      points: [
        { h: "By function", t: "The FA layout groups expenses by **function**: cost of sales, distribution costs and administrative expenses. Each adjusted expense is placed in the group it serves." },
        { h: "On the face", t: "IAS 1 requires certain lines on the face of the statement, among them **revenue**, **finance costs**, **income tax expense**, **profit or loss**, each item of **other comprehensive income** and **total comprehensive income**." },
        { h: "Placing costs", t: "Factory costs and carriage inwards to **cost of sales**; delivery, sales staff and carriage outwards to **distribution**; office costs, audit fees and irrecoverable debts to **administrative expenses**; interest to **finance costs**." },
        { h: "Other comprehensive income", t: "Gains not yet realised, such as a **revaluation gain** on property, go below profit for the year. In the statement of financial position they build the **revaluation surplus**." },
        { h: "Changes in equity", t: "The **statement of changes in equity** starts from each opening balance and adds total comprehensive income and **share issues** and takes off **dividends** to reach each closing balance." },
        { h: "Sole traders", t: "A sole trader's statement stops at **net profit**: there is no income tax expense, since the owner is taxed personally. Profit is added to **capital**; **drawings** are taken off capital, never charged as an expense." }
      ],
      visual: {
        kind: "compare",
        title: "Where items go",
        cols: ["Statement", "Line"],
        rows: [
          { h: "Carriage inwards", cells: ["Profit or loss", "Cost of sales"] },
          { h: "Carriage outwards", cells: ["Profit or loss", "Distribution costs"] },
          { h: "Irrecoverable debts", cells: ["Profit or loss", "Administrative expenses"] },
          { h: "Loan note interest", cells: ["Profit or loss", "Finance costs"] },
          { h: "Revaluation gain", cells: ["Other comprehensive income", "Gain on revaluation"] },
          { h: "Dividends paid", cells: ["Changes in equity", "Retained earnings"] },
          { h: "Shares issued", cells: ["Changes in equity", "Share capital and share premium"] }
        ]
      },
      terms: [
        { t: "Function of expense", d: "Grouping expenses by what they are for (cost of sales, distribution, administration) rather than by their nature." },
        { t: "Other comprehensive income", d: "Income and expense not recognised in profit or loss, such as gains on revaluing property." },
        { t: "Statement of changes in equity", d: "A statement showing how each part of equity moved from the start to the end of the year." },
        { t: "Share premium", d: "The amount received for shares above their nominal value." }
      ],
      example: {
        scenario: "Halbury Ltd's trial balance shows distribution costs of $54,000 and administrative expenses of $71,000. At the year-end: delivery van depreciation $6,000 is still to be charged; an office electricity bill of $1,200 is unpaid; administrative expenses include $2,400 of insurance paid in advance; a receivable of $900 is written off.",
        steps: [
          "Distribution costs = $54,000 + $6,000 van depreciation = $60,000.",
          "Administrative expenses start at $71,000.",
          "Add the electricity accrual: $71,000 + $1,200 = $72,200.",
          "Take off the prepaid insurance: $72,200 - $2,400 = $69,800.",
          "Add the irrecoverable debt: $69,800 + $900 = $70,700."
        ],
        answer: "Distribution costs $60,000 and administrative expenses $70,700."
      },
      traps: [
        { wrong: "Drawings are an expense of a sole trader.", right: "They are taken off capital; profit is worked out before them." },
        { wrong: "Share issues appear in total comprehensive income.", right: "They are transactions with owners, shown only in the statement of changes in equity." },
        { wrong: "A dividend declared after the year-end is deducted this year.", right: "It is not a liability at the year-end, so it is only disclosed." },
        { wrong: "Title it 'as at' the year end.", right: "It covers a period: 'Statement of profit or loss for the year ended 30 June 20X8'; 'Consolidated' only for a group." }
      ],
      check: {
        q: "Where is a dividend paid by a limited company shown?",
        options: ["Administrative expenses", "Statement of changes in equity", "Other comprehensive income"],
        answer: 1,
        why: "A dividend is a distribution to owners, not an expense, so it is taken off retained earnings in the statement of changes in equity."
      }
    },

    g2c: {
      cap: "Income tax expense",
      tldr: "The tax expense is this year's estimate plus last year's under-provision or less its over-provision; the liability is this year's estimate.",
      icon: "coins",
      points: [
        { h: "An estimate", t: "At the year-end the company **estimates** the income tax due on its profit: **Dr Income tax expense, Cr Current tax payable**. The tax authority settles the real amount later." },
        { h: "Last year's estimate", t: "When last year's tax is paid, the payment is debited to the tax account. Any difference from the estimate stays there as a balance in this year's trial balance." },
        { h: "Under-provision", t: "Paid **more** than estimated: a **debit** balance left. It is **added** to this year's tax expense." },
        { h: "Over-provision", t: "Paid **less** than estimated: a **credit** balance left. It is **taken off** this year's tax expense." },
        { h: "Two figures", t: "**Statement of profit or loss:** estimate ± last year's difference. **Statement of financial position:** a current liability equal to **this year's estimate only**." },
        { h: "No restating", t: "The difference is a change in an **estimate**, so it goes through this year's tax expense; last year's statements are not changed." },
        { h: "Sole traders", t: "A sole trader is taxed personally. Tax paid from the business bank account is **drawings**, not an expense of the business." }
      ],
      visual: {
        kind: "flow",
        title: "From last year's estimate to this year's charge",
        steps: [
          { h: "Last year's estimate", t: "A liability carried into this year" },
          { h: "Tax paid", t: "Debited to the tax account" },
          { h: "Balance left", t: "Debit: under-provided. Credit: over-provided" },
          { h: "This year's estimate", t: "Becomes the year-end liability" },
          { h: "Tax expense", t: "Estimate plus under or less over" }
        ]
      },
      terms: [
        { t: "Current tax", d: "Income tax payable on the taxable profit of a period." },
        { t: "Under-provision", d: "Tax paid for an earlier year that exceeds the amount provided; it adds to this year's expense." },
        { t: "Over-provision", d: "Tax paid for an earlier year that is less than the amount provided; it reduces this year's expense." },
        { t: "Current tax payable", d: "The current liability for tax still to be paid, this year's estimate at the year-end." }
      ],
      example: {
        scenario: "Pentland Ltd provided $18,000 for income tax at the end of 20X5. It paid $19,300 to settle it in 20X6. Its estimate of tax on 20X6 profit is $24,500.",
        steps: [
          "Last year: paid $19,300 against $18,000 provided, so $1,300 is under-provided (a debit balance).",
          "Tax expense for 20X6 = $24,500 + $1,300 = $25,800.",
          "Current tax payable at the end of 20X6 = this year's estimate = $24,500."
        ],
        answer: "Income tax expense $25,800; tax liability $24,500."
      },
      traps: [
        { wrong: "The liability includes the under-provision.", right: "Last year's tax is already paid; the liability is this year's estimate only." },
        { wrong: "A credit balance on the tax account is added to the expense.", right: "A credit balance is an over-provision and reduces the expense." },
        { wrong: "Last year's accounts are restated.", right: "A difference in an estimate is put through this year's tax expense." }
      ],
      check: {
        q: "A company's trial balance shows a debit balance on the income tax account. What does it show?",
        options: ["An over-provision for last year", "This year's tax liability", "An under-provision for last year"],
        answer: 2,
        why: "More tax was paid than was provided, leaving a debit balance; it is added to this year's tax expense."
      }
    },

    g2d: {
      cap: "Linking the statements",
      tldr: "Profit and OCI flow through the changes in equity into the statement of financial position; each adjustment touches both.",
      icon: "arrows",
      points: [
        { h: "Equity carries profit", t: "**Profit for the year** is added to **retained earnings** (a sole trader's **capital**); **other comprehensive income** is added to the **revaluation surplus**. The statement of changes in equity shows these moves." },
        { h: "The equation", t: "Assets - liabilities = equity. Profit **increases net assets**: closing net assets = opening net assets + profit + capital introduced - drawings (or + share issues - dividends)." },
        { h: "Two sides of one entry", t: "Each year-end adjustment hits both statements: an **accrual** is an expense and a current liability; a **prepayment** reduces an expense and is a current asset." },
        { h: "Inventory and depreciation", t: "**Closing inventory** reduces cost of sales and is a current asset. **Depreciation** for the year is an expense and adds to accumulated depreciation, reducing carrying amount." },
        { h: "Tax", t: "The **tax expense** is in profit or loss; the year's **estimate** is a current liability in the statement of financial position." },
        { h: "Errors carry over", t: "An error in an expense changes **profit** and so **retained earnings** by the same amount, together with the asset or liability on the other side of the entry." }
      ],
      visual: {
        kind: "flow",
        title: "How profit reaches the statement of financial position",
        steps: [
          { h: "Profit or loss", t: "Profit for the year" },
          { h: "Other comprehensive income", t: "Revaluation gains" },
          { h: "Changes in equity", t: "Adds both, takes off dividends" },
          { h: "Financial position", t: "Closing retained earnings and surplus" }
        ]
      },
      terms: [
        { t: "Net assets", d: "Total assets less total liabilities, equal to equity." },
        { t: "Retained earnings", d: "Profits kept in a company, built up from profit for each year less dividends." },
        { t: "Revaluation surplus", d: "The part of equity holding gains on revaluing non-current assets, built from other comprehensive income." },
        { t: "Capital", d: "A sole trader's interest in the business: opening capital plus profit and capital introduced, less drawings." }
      ],
      example: {
        scenario: "Morvern Ltd's retained earnings were $260,000 and its revaluation surplus $30,000 at the start of the year. Profit for the year was $74,000, a building was revalued upwards by $40,000 and dividends of $25,000 were paid.",
        steps: [
          "Total comprehensive income = $74,000 + $40,000 = $114,000.",
          "Retained earnings = $260,000 + $74,000 - $25,000 = $309,000.",
          "Revaluation surplus = $30,000 + $40,000 = $70,000.",
          "Equity from these two reserves rises by $114,000 - $25,000 = $89,000."
        ],
        answer: "Closing retained earnings $309,000 and revaluation surplus $70,000."
      },
      traps: [
        { wrong: "Profit goes straight into the cash balance.", right: "Profit increases net assets, which may be inventory, receivables or less debt, not only cash." },
        { wrong: "A revaluation gain goes to retained earnings.", right: "It goes to the revaluation surplus through other comprehensive income." },
        { wrong: "The statement of financial position shows the depreciation charge.", right: "It shows accumulated depreciation; the year's charge is in profit or loss." }
      ],
      check: {
        q: "Profit for the year is added to which balance of a limited company?",
        options: ["Share capital", "Retained earnings", "Revaluation surplus"],
        answer: 1,
        why: "Profit for the year is kept in the business as retained earnings, through the statement of changes in equity."
      }
    }
  },
  questions: [
    // g2a: calculating each profit line
    {
      id: "g2a-01", o: "g2a", type: "num", marks: 2, diff: 1,
      stem: "The table shows figures for Ashgrove Traders for the year. What is gross profit? Give your answer to the nearest $.",
      table: { caption: "Ashgrove Traders: year to 31 March 20X7", head: ["Item", "$"], rows: [["Revenue", 420000], ["Inventory at 1 April 20X6", 31000], ["Purchases", 260000], ["Carriage inwards", 4200], ["Inventory at 31 March 20X7", 27500]] },
      answer: { value: 152300, dp: 0, unit: "$" },
      steps: [
        "Cost of sales = $31,000 + $260,000 + $4,200 - $27,500 = $267,700.",
        "Gross profit = $420,000 - $267,700 = $152,300."
      ],
      why: "Gross profit is revenue less cost of sales. Carriage inwards is part of the cost of buying the goods, so it belongs in cost of sales.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2a-02", o: "g2a", type: "mc", marks: 2, diff: 1,
      stem: "Brisco Ltd has gross profit of $210,000, distribution costs of $48,000, administrative expenses of $61,500, finance costs of $7,200 and an income tax expense of $18,000. What is its profit from operations?",
      options: ["$93,300", "$162,000", "$100,500", "$75,300"],
      answer: 2,
      wrong: { 0: "This also takes off finance costs, which come after profit from operations.", 1: "This takes off only distribution costs and leaves out administrative expenses.", 3: "This takes off finance costs and tax as well: it is profit for the year." },
      why: "Profit from operations = gross profit less distribution costs and administrative expenses: $210,000 - $48,000 - $61,500 = $100,500.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2a-03", o: "g2a", type: "mc", marks: 2, diff: 1,
      stem: "In a limited company's statement of profit or loss, which profit line is reached by deducting the income tax expense?",
      options: ["Profit before tax", "Profit from operations", "Total comprehensive income", "Profit for the year"],
      answer: 3,
      wrong: { 0: "Profit before tax comes before tax is deducted; finance costs are taken off to reach it.", 1: "Profit from operations is before finance costs and tax.", 2: "Total comprehensive income adds other comprehensive income to profit for the year." },
      why: "Profit before tax less the income tax expense gives profit for the year, which then goes to retained earnings.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2a-04", o: "g2a", type: "num", marks: 2, diff: 2,
      stem: "Corbel Ltd's profit from operations for the year to 31 December 20X6 is $128,000. It has had $200,000 of 5% loan notes in issue all year, and the trial balance shows interest paid of $6,000. The income tax expense is $24,600. What is profit for the year? Give your answer to the nearest $.",
      answer: { value: 93400, dp: 0, unit: "$" },
      steps: [
        "Finance cost for the year = $200,000 x 5% = $10,000 (paid $6,000, accrue $4,000).",
        "Profit before tax = $128,000 - $10,000 = $118,000.",
        "Profit for the year = $118,000 - $24,600 = $93,400."
      ],
      why: "Finance costs are the interest for the whole period the loan notes were in issue, whether paid or not; the unpaid part is accrued.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2a-05", o: "g2a", type: "mc", marks: 2, diff: 2,
      stem: "Dunmore Ltd's profit for the year is $72,000. In the year it revalued its land upwards by $30,000 and paid dividends of $15,000. What is its total comprehensive income?",
      options: ["$87,000", "$102,000", "$72,000", "$57,000"],
      answer: 1,
      wrong: { 0: "This deducts the dividend, which goes to the statement of changes in equity, not comprehensive income.", 2: "This leaves out the revaluation gain, which is other comprehensive income.", 3: "This deducts the dividend and leaves out the revaluation gain." },
      why: "Total comprehensive income = profit for the year + other comprehensive income = $72,000 + $30,000 = $102,000. Dividends are distributions to owners.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2a-06", o: "g2a", type: "match", marks: 2, diff: 1,
      stem: "Where does each of these costs of Elstow Ltd go in its statement of profit or loss?",
      rows: ["Depreciation of delivery vans", "Interest on the bank overdraft", "Carriage inwards", "Audit fee"],
      cols: ["Cost of sales", "Distribution costs", "Administrative expenses", "Finance costs"],
      answer: [1, 3, 0, 2],
      why: "Delivery vans serve selling and distribution; overdraft interest is a finance cost; carriage inwards is part of the cost of goods bought; the audit fee is a cost of running the company.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2a-07", o: "g2a", type: "num", marks: 2, diff: 2,
      stem: "Farleigh Ltd charges factory depreciation to cost of sales. Using the figures below, what is cost of sales? Give your answer to the nearest $.",
      table: { caption: "Farleigh Ltd: year to 30 September 20X6", head: ["Item", "$"], rows: [["Inventory at 1 October 20X5", 18400], ["Purchases", 142000], ["Purchase returns", 3200], ["Inventory at 30 September 20X6", 21600], ["Depreciation of factory machinery", 9500]] },
      answer: { value: 145100, dp: 0, unit: "$" },
      steps: [
        "Net purchases = $142,000 - $3,200 = $138,800.",
        "Opening inventory + net purchases - closing inventory = $18,400 + $138,800 - $21,600 = $135,600.",
        "Add factory depreciation: $135,600 + $9,500 = $145,100."
      ],
      why: "Purchase returns reduce purchases, closing inventory is taken off, and production costs the company charges to cost of sales are added.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2a-08", o: "g2a", type: "mc", marks: 2, diff: 2,
      stem: "Glenrock Ltd recorded sales of $540,000 including sales tax at 20%. Sales returns, excluding sales tax, were $12,000. What is its revenue for the year?",
      options: ["$528,000", "$420,000", "$450,000", "$438,000"],
      answer: 3,
      wrong: { 0: "This leaves sales tax in revenue; the business only collects it for the tax authority.", 1: "This takes 20% of the gross figure as tax; the tax is 20/120 of a tax-inclusive amount.", 2: "This removes sales tax but does not deduct the sales returns." },
      why: "Sales excluding tax = $540,000 x 100/120 = $450,000. Revenue net of returns = $450,000 - $12,000 = $438,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2a-09", o: "g2a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of these are deducted from gross profit to arrive at profit from operations?",
      options: ["Administrative expenses", "Finance costs", "Distribution costs", "Income tax expense", "Dividends paid"],
      answer: [0, 2],
      wrong: { 1: "Finance costs are deducted after profit from operations, to reach profit before tax.", 3: "Tax is deducted from profit before tax.", 4: "Dividends are not an expense; they go to the statement of changes in equity." },
      why: "Profit from operations is gross profit less the operating costs: distribution costs and administrative expenses.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2a-10", o: "g2a", type: "num", marks: 2, diff: 2,
      stem: "Hexley Ltd's profit for the year was $54,000. Its income tax expense was $13,500, finance costs $6,500, administrative expenses $40,000 and distribution costs $26,000. What was its gross profit? Give your answer to the nearest $.",
      answer: { value: 140000, dp: 0, unit: "$" },
      steps: [
        "Profit before tax = $54,000 + $13,500 = $67,500.",
        "Profit from operations = $67,500 + $6,500 = $74,000.",
        "Gross profit = $74,000 + $40,000 + $26,000 = $140,000."
      ],
      why: "Working back up the statement, each line is the line below plus the costs deducted between them.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2a-11", o: "g2a", type: "mc", marks: 2, diff: 2,
      stem: "Inchmore Ltd's closing inventory was overstated by $4,000 when its statement of profit or loss was prepared. What was the effect?",
      options: ["Gross profit and profit for the year both $4,000 too high", "Gross profit $4,000 too low, profit for the year unchanged", "Gross profit unchanged, profit for the year $4,000 too high", "Gross profit and profit for the year both $4,000 too low"],
      answer: 0,
      wrong: { 1: "A higher closing inventory lowers cost of sales, which raises gross profit, and the effect carries down.", 2: "Closing inventory is part of cost of sales, so gross profit is affected first.", 3: "Overstating closing inventory understates cost of sales, so profits are too high, not too low." },
      why: "Closing inventory is deducted in cost of sales. Too high a figure makes cost of sales $4,000 too low, so gross profit and every profit line below it are $4,000 too high.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2a-12", o: "g2a", type: "num", marks: 2, diff: 3,
      stem: "Jarrow Ltd's trial balance at 31 December 20X6 shows administrative expenses of $58,300. They include rent of $9,600 paid for the 16 months to 30 April 20X7. Still to be recorded: an increase of $700 in the allowance for receivables and an office electricity bill of $1,150 owed at the year-end. What are administrative expenses for the year? Give your answer to the nearest $.",
      answer: { value: 57750, dp: 0, unit: "$" },
      steps: [
        "Rent per month = $9,600 ÷ 16 = $600; prepaid for January to April 20X7 = 4 x $600 = $2,400.",
        "$58,300 - $2,400 = $55,900.",
        "Add the allowance increase: $55,900 + $700 = $56,600.",
        "Add the electricity accrual: $56,600 + $1,150 = $57,750."
      ],
      why: "Under the accruals concept the expense is the cost of the year: the prepaid rent is taken out, and the unpaid electricity and the increase in the allowance are added.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2a-13", o: "g2a", type: "mc", marks: 2, diff: 1,
      stem: "Which describes gross profit?",
      options: ["Revenue less all expenses of the year", "Revenue less cost of sales", "Profit before finance costs and tax", "Profit after tax, before dividends"],
      answer: 1,
      wrong: { 0: "Revenue less all expenses is close to profit for the year, not gross profit.", 2: "That is profit from operations, after distribution and administrative costs.", 3: "That is profit for the year." },
      why: "Gross profit is the profit on trading: revenue less the cost of the goods sold.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2a-14", o: "g2a", type: "mc", marks: 2, diff: 2,
      stem: "Kenmure Ltd's trial balance shows distribution costs of $37,000. Its building cost $500,000 and is depreciated over 50 years on the straight-line basis; 40% of the building is used by the sales and delivery team and 60% by the office. What are distribution costs for the year?",
      options: ["$43,000", "$41,000", "$47,000", "$37,000"],
      answer: 1,
      wrong: { 0: "This charges the office's 60% share to distribution costs instead of the 40%.", 2: "This charges all the building's depreciation to distribution costs.", 3: "This leaves out the building's depreciation altogether." },
      why: "Depreciation = $500,000 ÷ 50 = $10,000. The sales and delivery share is 40% x $10,000 = $4,000, so distribution costs = $37,000 + $4,000 = $41,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2a-15", o: "g2a", type: "num", marks: 2, diff: 3,
      stem: "Lowther Ltd's profit before tax is $150,000. Its tax estimate for the year is $36,000, and last year's tax was under-provided by $2,000. A property with a carrying amount of $400,000 was revalued to $460,000 at the year-end. What is total comprehensive income for the year? Give your answer to the nearest $.",
      answer: { value: 172000, dp: 0, unit: "$" },
      steps: [
        "Income tax expense = $36,000 + $2,000 = $38,000.",
        "Profit for the year = $150,000 - $38,000 = $112,000.",
        "Revaluation gain = $460,000 - $400,000 = $60,000.",
        "Total comprehensive income = $112,000 + $60,000 = $172,000."
      ],
      why: "An under-provision adds to this year's tax expense; the revaluation gain is other comprehensive income, added to profit for the year.",
      rev: ['solve', 'fact']
    },

    // g2b: preparing the statement, the lines on its face, and the changes in equity
    {
      id: "g2b-01", o: "g2b", type: "mr", marks: 2, diff: 2,
      stem: "IAS 1 requires certain lines on the face of the statement of profit or loss. Which TWO of these are among them?",
      options: ["Depreciation", "Revenue", "Wages and salaries", "Finance costs", "Audit fee"],
      answer: [1, 3],
      wrong: { 0: "Depreciation is spread over the functional lines and disclosed in the notes; it need not be a line on the face.", 2: "Staff costs are grouped by function in the FA layout and disclosed in the notes.", 4: "The audit fee is part of administrative expenses." },
      why: "IAS 1 requires lines including revenue, finance costs, the tax expense and total comprehensive income on the face; other costs may be grouped by function.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2b-02", o: "g2b", type: "mc", marks: 2, diff: 1,
      stem: "Where are dividends paid by a limited company shown?",
      options: ["As a finance cost in profit or loss", "As an administrative expense", "In the statement of changes in equity", "As other comprehensive income"],
      answer: 2,
      wrong: { 0: "Dividends are paid to owners out of profit, not a cost of borrowing.", 1: "Dividends are not an expense of earning profit.", 3: "Other comprehensive income holds gains such as revaluations, not payments to owners." },
      why: "A dividend is a distribution to shareholders, so it is taken off retained earnings in the statement of changes in equity.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2b-03", o: "g2b", type: "mc", marks: 2, diff: 1,
      stem: "In which order do these lines appear in a limited company's statement of profit or loss?",
      options: ["Profit from operations, gross profit, profit before tax, profit for the year", "Gross profit, profit before tax, profit from operations, profit for the year", "Gross profit, profit from operations, profit for the year, profit before tax", "Gross profit, profit from operations, profit before tax, profit for the year"],
      answer: 3,
      wrong: { 0: "Gross profit comes first, before operating costs are taken off.", 1: "Finance costs come after profit from operations, so profit before tax follows it.", 2: "Tax is deducted from profit before tax to reach profit for the year, so profit before tax comes first." },
      why: "Revenue less cost of sales gives gross profit; less operating costs, profit from operations; less finance costs, profit before tax; less tax, profit for the year.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2b-04", o: "g2b", type: "match", marks: 2, diff: 2,
      stem: "Where does each of these items of Moorfield Ltd appear?",
      rows: ["Gain on revaluing land", "Interest on loan notes", "Dividend paid", "Issue of shares for cash"],
      cols: ["Profit or loss", "Other comprehensive income", "Statement of changes in equity only"],
      answer: [1, 0, 2, 2],
      why: "The revaluation gain is other comprehensive income; loan note interest is a finance cost in profit or loss; dividends and share issues are transactions with owners, shown only in the statement of changes in equity.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2b-05", o: "g2b", type: "mc", marks: 2, diff: 1,
      stem: "The FA layout of the statement of profit or loss groups expenses by function. What does this mean?",
      options: ["Each expense is shown under its own name, such as wages or rent", "Expenses are grouped by what they are for, such as distribution or administration", "Expenses are split into fixed and variable costs", "Expenses are grouped into those paid and those still owed"],
      answer: 1,
      wrong: { 0: "Showing expenses by their own type is the nature of expense method.", 2: "Splitting fixed and variable costs is a management accounting layout.", 3: "Under the accruals concept, paid and unpaid amounts are both in the same expense line." },
      why: "Grouping by function puts each cost under the activity it serves: cost of sales, distribution costs or administrative expenses.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2b-06", o: "g2b", type: "num", marks: 2, diff: 2,
      stem: "Netherby Ltd's trial balance shows distribution costs of $72,400. Delivery vans cost $60,000, with accumulated depreciation of $24,000, and are depreciated at 25% a year on the reducing balance. Fuel of $1,300 is owed at the year-end and $800 of van insurance is paid in advance. What are distribution costs for the year? Give your answer to the nearest $.",
      answer: { value: 81900, dp: 0, unit: "$" },
      steps: [
        "Van depreciation = ($60,000 - $24,000) x 25% = $9,000.",
        "$72,400 + $9,000 = $81,400.",
        "Add the fuel accrual: $81,400 + $1,300 = $82,700.",
        "Take off the prepaid insurance: $82,700 - $800 = $81,900."
      ],
      why: "Reducing balance applies the rate to carrying amount. Accruals are added and prepayments taken off, so the line shows the year's cost of distribution.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2b-07", o: "g2b", type: "num", marks: 2, diff: 3,
      stem: "Oakhanger Ltd's trial balance shows administrative expenses of $96,000. Still to be dealt with: a receivable of $2,500 is written off; the allowance for receivables falls from $4,000 to $3,200; office depreciation is $6,000; $1,500 of business rates is paid in advance. What are administrative expenses for the year? Give your answer to the nearest $.",
      answer: { value: 102200, dp: 0, unit: "$" },
      steps: [
        "Add the irrecoverable debt: $96,000 + $2,500 = $98,500.",
        "Decrease in allowance = $4,000 - $3,200 = $800, a credit: $98,500 - $800 = $97,700.",
        "Add office depreciation: $97,700 + $6,000 = $103,700.",
        "Take off the prepaid rates: $103,700 - $1,500 = $102,200."
      ],
      why: "A fall in the allowance reduces the irrecoverable debts expense; only the change in the allowance goes to profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2b-08", o: "g2b", type: "mc", marks: 2, diff: 2,
      stem: "Pittendreich Ltd issued $120,000 of 7% loan notes on 1 July 20X6. Its year ends on 31 December 20X6, and the trial balance shows interest paid of $2,100. What is the finance cost for the year?",
      options: ["$8,400", "$2,100", "$6,300", "$4,200"],
      answer: 3,
      wrong: { 0: "This charges a full year, but the loan notes were in issue for six months.", 1: "This is only the interest paid; the rest owed at the year-end is accrued.", 2: "This takes the full year's interest less the amount paid, which is neither the charge nor the accrual." },
      why: "Interest for six months = $120,000 x 7% x 6/12 = $4,200: $2,100 paid and $2,100 accrued.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2b-09", o: "g2b", type: "num", marks: 2, diff: 2,
      stem: "Quarrybank Ltd's retained earnings were $210,000 at the start of the year. Profit for the year was $64,500 and dividends of $18,000 were paid in the year. After the year-end the directors declared a further dividend of $10,000. What are retained earnings at the year-end? Give your answer to the nearest $.",
      answer: { value: 256500, dp: 0, unit: "$" },
      steps: [
        "Opening retained earnings + profit = $210,000 + $64,500 = $274,500.",
        "Less dividends paid in the year: $274,500 - $18,000 = $256,500.",
        "The $10,000 declared after the year-end is not a liability at the year-end, so it is not deducted."
      ],
      why: "A dividend is deducted when it becomes a liability; one declared after the reporting date is disclosed, not recognised.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2b-10", o: "g2b", type: "mc", marks: 2, diff: 1,
      stem: "Ravenstone Ltd's revaluation surplus was $40,000 at the start of the year. During the year a building was revalued upwards by $25,000. What is the revaluation surplus at the year-end?",
      options: ["$65,000", "$25,000", "$40,000", "$15,000"],
      answer: 0,
      wrong: { 1: "This is only this year's gain; the surplus also holds earlier gains.", 2: "This leaves out this year's gain, which is added through other comprehensive income.", 3: "This treats the gain as a loss and takes it off the surplus." },
      why: "The gain is other comprehensive income and is added to the surplus: $40,000 + $25,000 = $65,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2b-11", o: "g2b", type: "mc", marks: 2, diff: 2,
      stem: "Selkirk Ltd issued 50,000 shares of $1 each at $1.80 each for cash. How is the issue shown in the statement of changes in equity?",
      options: ["Share capital $90,000", "Share premium $90,000", "Share capital $50,000 and share premium $40,000", "Share capital $50,000 and retained earnings $40,000"],
      answer: 2,
      wrong: { 0: "Share capital is recorded at nominal value only; the extra $0.80 a share is premium.", 1: "The $1 nominal value of each share goes to share capital.", 3: "Amounts received above nominal value go to share premium, not retained earnings." },
      why: "Share capital = 50,000 x $1 = $50,000; share premium = 50,000 x $0.80 = $40,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2b-12", o: "g2b", type: "mr", marks: 2, diff: 3,
      stem: "Which TWO of these are reported in other comprehensive income?",
      options: ["A dividend paid to shareholders", "A gain on revaluing a building", "A profit on disposal of a van", "A fall in a revalued building's value, covered by its surplus", "Interest received on a bank deposit"],
      answer: [1, 3],
      wrong: { 0: "A dividend is a distribution, shown only in the statement of changes in equity.", 2: "A profit on disposal is realised and goes to profit or loss.", 4: "Interest received is income in profit or loss." },
      why: "Revaluation gains go to other comprehensive income; a later fall is set against the same asset's surplus through other comprehensive income, as far as the surplus covers it.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2b-13", o: "g2b", type: "num", marks: 2, diff: 3,
      stem: "Tarbet Ltd's figures for the year are shown below. At the count, items costing $2,000 could be sold for only $1,200; the closing inventory figure shown is at cost. What is cost of sales? Give your answer to the nearest $.",
      table: { caption: "Tarbet Ltd: year to 30 June 20X7", head: ["Item", "$"], rows: [["Inventory at 1 July 20X6", 34000], ["Purchases", 198000], ["Carriage inwards", 2600], ["Carriage outwards", 3100], ["Inventory at 30 June 20X7, at cost", 29000]] },
      answer: { value: 206400, dp: 0, unit: "$" },
      steps: [
        "Closing inventory at the lower of cost and net realisable value = $29,000 - ($2,000 - $1,200) = $28,200.",
        "Cost of sales = $34,000 + $198,000 + $2,600 - $28,200 = $206,400.",
        "Carriage outwards of $3,100 is a distribution cost and is left out."
      ],
      why: "Inventory is valued at the lower of cost and net realisable value; carriage inwards is in cost of sales, carriage outwards in distribution costs.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2b-14", o: "g2b", type: "mc", marks: 2, diff: 2,
      stem: "Which item appears in a limited company's statement of profit or loss but not in a sole trader's?",
      options: ["Drawings", "Depreciation", "Income tax expense", "Finance costs"],
      answer: 2,
      wrong: { 0: "Drawings are in neither: a sole trader takes them off capital.", 1: "Both depreciate their non-current assets.", 3: "A sole trader also pays interest on loans and overdrafts." },
      why: "A company is taxed on its own profit, so it shows an income tax expense. A sole trader is taxed personally; the business shows no tax expense.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2b-15", o: "g2b", type: "match", marks: 2, diff: 1,
      stem: "Match each description with its term.",
      rows: ["Profits a company has kept over the years", "Cash a sole trader takes for personal use", "A sole trader's interest in the business", "Profits a company pays to its shareholders"],
      cols: ["Drawings", "Dividends", "Capital", "Retained earnings"],
      answer: [3, 0, 2, 1],
      why: "A company keeps profit as retained earnings and pays dividends; a sole trader's interest is capital, reduced by drawings.",
      rev: ['solve', 'fact']
    },

    // g2c: the income tax expense, under- and over-provisions
    {
      id: "g2c-01", o: "g2c", type: "num", marks: 2, diff: 2,
      stem: "Ullapool Ltd provided $38,000 for income tax last year and paid $41,500 to settle it this year. Its estimate of tax on this year's profit is $45,000. What is the income tax expense for this year? Give your answer to the nearest $.",
      answer: { value: 48500, dp: 0, unit: "$" },
      steps: [
        "Under-provision = $41,500 - $38,000 = $3,500.",
        "Income tax expense = $45,000 + $3,500 = $48,500."
      ],
      why: "Paying more than was provided leaves an under-provision, which adds to this year's tax expense.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2c-02", o: "g2c", type: "mc", marks: 2, diff: 2,
      stem: "Ullapool Ltd provided $38,000 for tax last year and paid $41,500. Its estimate for this year is $45,000. What is the current tax liability in its statement of financial position at this year-end?",
      options: ["$48,500", "$45,000", "$41,500", "$3,500"],
      answer: 1,
      wrong: { 0: "This is the tax expense; last year's under-provision has already been paid, so it is not owed.", 2: "This is last year's payment, already made.", 3: "This is the under-provision, which is part of the expense, not a liability." },
      why: "The year-end liability is the tax still to be paid on this year's profit: the estimate of $45,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2c-03", o: "g2c", type: "mc", marks: 2, diff: 2,
      stem: "Vatersay Ltd's trial balance shows a debit balance of $1,800 on its income tax account. Its estimate of tax on this year's profit is $27,000. What is the income tax expense?",
      options: ["$25,200", "$27,000", "$1,800", "$28,800"],
      answer: 3,
      wrong: { 0: "This treats the debit balance as an over-provision and takes it off.", 1: "This leaves out last year's under-provision.", 2: "This is only last year's difference, leaving out this year's estimate." },
      why: "A debit balance shows last year's tax was under-provided, so it is added: $27,000 + $1,800 = $28,800.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2c-04", o: "g2c", type: "match", marks: 2, diff: 1,
      stem: "Which entries record Westray Ltd's estimate of income tax on this year's profit? Choose Debit, Credit or No entry for each account.",
      rows: ["Bank", "Income tax expense", "Current tax payable", "Retained earnings"],
      cols: ["Debit", "Credit", "No entry"],
      answer: [2, 0, 1, 2],
      why: "Dr Income tax expense, Cr Current tax payable. No cash moves until the tax is paid, and the expense reaches retained earnings only through profit for the year.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2c-05", o: "g2c", type: "mc", marks: 2, diff: 1,
      stem: "A company's trial balance shows a credit balance on its income tax account before the year's estimate is recorded. What does it mean?",
      options: ["Last year's tax was under-provided", "This year's tax has already been paid", "Last year's tax was over-provided", "Tax has been charged twice"],
      answer: 2,
      wrong: { 0: "An under-provision leaves a debit balance: more was paid than provided.", 1: "This year's tax is estimated at the year-end and paid later.", 3: "A credit balance left over is the usual result of paying less than the estimate." },
      why: "Less tax was paid than was provided, so part of last year's credit is left; it reduces this year's tax expense.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2c-06", o: "g2c", type: "num", marks: 2, diff: 2,
      stem: "Yarrow Ltd provided $22,400 for income tax last year and paid $20,900 to settle it this year. Its estimate for this year is $26,300. What is the income tax expense for this year? Give your answer to the nearest $.",
      answer: { value: 24800, dp: 0, unit: "$" },
      steps: [
        "Over-provision = $22,400 - $20,900 = $1,500.",
        "Income tax expense = $26,300 - $1,500 = $24,800."
      ],
      why: "Paying less than was provided leaves an over-provision, which reduces this year's tax expense.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2c-07", o: "g2c", type: "mc", marks: 2, diff: 1,
      stem: "Where is the income tax expense of a limited company shown?",
      options: ["Deducted from profit before tax", "Deducted from gross profit with operating costs", "In other comprehensive income", "Only in the statement of changes in equity"],
      answer: 0,
      wrong: { 1: "Tax is not an operating cost; it is taken off after finance costs.", 2: "Tax on profit is part of profit or loss, not other comprehensive income.", 3: "Tax is an expense, not a transaction with owners." },
      why: "Profit before tax less the income tax expense gives profit for the year.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2c-08", o: "g2c", type: "mc", marks: 2, diff: 2,
      stem: "Zennor Ltd's trial balance shows a credit balance of $1,500 on its income tax account. Its estimate for this year is $26,300. What is the current tax liability at the year-end?",
      options: ["$24,800", "$27,800", "$26,300", "$1,500"],
      answer: 2,
      wrong: { 0: "This is the tax expense; the over-provision reduces the charge, not the amount owed.", 1: "This adds the over-provision to the estimate.", 3: "This is only last year's over-provision, which is cleared to the expense." },
      why: "The over-provision is cleared to the tax expense, so the liability is this year's estimate of $26,300.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2c-09", o: "g2c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about a limited company's income tax are correct?",
      options: ["An under-provision for last year increases this year's tax expense", "The year-end tax liability is this year's estimate", "An over-provision is shown as a separate liability", "Last year's statements are restated for the difference", "The year-end liability includes last year's under-provision"],
      answer: [0, 1],
      wrong: { 2: "An over-provision is cleared by reducing this year's tax expense.", 3: "A difference in an estimate goes through this year's expense; nothing is restated.", 4: "Last year's tax has been paid; only this year's estimate is owed." },
      why: "The expense is the estimate adjusted for last year's difference; the liability is the estimate alone.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2c-10", o: "g2c", type: "num", marks: 2, diff: 2,
      stem: "Abercairn Ltd's profit before tax is $186,000. Its trial balance shows a credit balance of $2,300 on the income tax account, and its tax estimate for the year is $41,000. What is profit for the year? Give your answer to the nearest $.",
      answer: { value: 147300, dp: 0, unit: "$" },
      steps: [
        "The credit balance is an over-provision: tax expense = $41,000 - $2,300 = $38,700.",
        "Profit for the year = $186,000 - $38,700 = $147,300."
      ],
      why: "A credit balance left on the tax account reduces this year's tax expense, so profit for the year is higher.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2c-11", o: "g2c", type: "mc", marks: 2, diff: 2,
      stem: "Bronwen, a sole trader, paid $6,200 of her personal income tax from the business bank account. How is it recorded in the business's books?",
      options: ["As an income tax expense", "As an administrative expense", "As drawings", "As a current liability"],
      answer: 2,
      wrong: { 0: "A sole trader's business has no income tax expense; the owner is taxed personally.", 1: "It is not a cost of running the business.", 3: "The tax has been paid, so nothing is owed; and it is the owner's tax." },
      why: "The business paid the owner's personal tax, so it is a withdrawal by the owner: Dr Drawings, Cr Bank.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2c-12", o: "g2c", type: "num", marks: 2, diff: 3,
      stem: "Carradale Ltd's current tax liability was $30,000 at the start of the year and $34,000 at the end. Its income tax expense for the year was $36,500. How much tax did it pay in the year? Give your answer to the nearest $.",
      answer: { value: 32500, dp: 0, unit: "$" },
      steps: [
        "Tax account: opening liability $30,000 + expense $36,500 = $66,500 to be settled.",
        "Less closing liability $34,000.",
        "Tax paid = $66,500 - $34,000 = $32,500."
      ],
      why: "The expense credits the tax liability, payments debit it; the payment is the figure that makes the opening and closing balances agree.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2c-13", o: "g2c", type: "mc", marks: 2, diff: 3,
      stem: "Dunvegan Ltd's trial balance shows a debit balance of $2,000 on the income tax account, an under-provision for last year. Which journal clears it?",
      options: ["Dr Income tax account $2,000, Cr Income tax expense $2,000", "Dr Income tax expense $2,000, Cr Income tax account $2,000", "Dr Retained earnings $2,000, Cr Income tax account $2,000", "Dr Income tax account $2,000, Cr Bank $2,000"],
      answer: 1,
      wrong: { 0: "This doubles the debit balance and lowers the expense, the treatment reversed.", 2: "The difference is a change in an estimate, charged to this year's expense, not straight to retained earnings.", 3: "The tax has already been paid; no further cash moves." },
      why: "The debit balance is moved to the expense: Dr Income tax expense, Cr Income tax account, leaving the account clear for this year's estimate.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2c-14", o: "g2c", type: "mc", marks: 2, diff: 2,
      stem: "Earlsferry Ltd recorded its tax expense at this year's estimate only, leaving out last year's over-provision of $3,000. What is the effect on profit for the year?",
      options: ["$3,000 too high", "$6,000 too low", "Unaffected", "$3,000 too low"],
      answer: 3,
      wrong: { 0: "Leaving out a reduction in the expense makes the expense too high and profit too low.", 1: "The error is the $3,000 left out, counted once.", 2: "The over-provision belongs in this year's tax expense, so profit is changed." },
      why: "The over-provision should reduce the tax expense by $3,000; leaving it out overstates the expense and understates profit by $3,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2c-15", o: "g2c", type: "num", marks: 2, diff: 3,
      stem: "Finstown Ltd's income tax expense is $52,600, which includes an under-provision of $1,900 for last year. What is its current tax liability at the year-end? Give your answer to the nearest $.",
      answer: { value: 50700, dp: 0, unit: "$" },
      steps: [
        "Expense = this year's estimate + under-provision.",
        "Estimate = $52,600 - $1,900 = $50,700.",
        "The liability is this year's estimate: $50,700."
      ],
      why: "The under-provision is part of the expense but was settled when last year's tax was paid, so only the estimate is owed.",
      rev: ['solve', 'fact']
    },

    // g2d: how the statements link up
    {
      id: "g2d-01", o: "g2d", type: "mc", marks: 2, diff: 1,
      stem: "How does a limited company's profit for the year reach its statement of financial position?",
      options: ["It is added to share capital", "It is added to retained earnings through the statement of changes in equity", "It is added to the revaluation surplus", "It is added to the cash balance"],
      answer: 1,
      wrong: { 0: "Share capital changes only when shares are issued or bought back.", 2: "The revaluation surplus holds revaluation gains from other comprehensive income.", 3: "Profit raises net assets, which need not be cash." },
      why: "Profit for the year is added to retained earnings in the statement of changes in equity, and the closing figure appears in equity.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2d-02", o: "g2d", type: "match", marks: 2, diff: 1,
      stem: "Where does each of these year-end items of Gairloch Ltd appear in its statement of financial position?",
      rows: ["Rent paid in advance", "Electricity owed at the year-end", "Tax estimated on this year's profit", "Gain on revaluing land"],
      cols: ["Current asset", "Current liability", "Equity"],
      answer: [0, 1, 1, 2],
      why: "A prepayment is a current asset; an accrual and the year's tax estimate are current liabilities; a revaluation gain builds the revaluation surplus in equity.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2d-03", o: "g2d", type: "num", marks: 2, diff: 2,
      stem: "Hawick Ltd's retained earnings were $140,000 at the start of the year. Profit for the year was $58,000, land was revalued upwards by $20,000 and dividends of $12,000 were paid. What are retained earnings at the year-end? Give your answer to the nearest $.",
      answer: { value: 186000, dp: 0, unit: "$" },
      steps: [
        "Retained earnings = $140,000 + $58,000 - $12,000 = $186,000.",
        "The $20,000 revaluation gain goes to the revaluation surplus, not retained earnings."
      ],
      why: "Retained earnings take profit for the year less dividends; other comprehensive income goes to the revaluation surplus.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2d-04", o: "g2d", type: "mc", marks: 2, diff: 2,
      stem: "Islay Ltd's total equity was $500,000 at the start of the year. Total comprehensive income was $80,000, dividends of $15,000 were paid and shares were issued for $40,000. What is total equity at the year-end?",
      options: ["$565,000", "$635,000", "$605,000", "$620,000"],
      answer: 2,
      wrong: { 0: "This leaves out the $40,000 share issue, which adds to equity.", 1: "This adds the dividend instead of taking it off.", 3: "This leaves out the dividend paid." },
      why: "Closing equity = $500,000 + $80,000 + $40,000 - $15,000 = $605,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2d-05", o: "g2d", type: "mc", marks: 2, diff: 2,
      stem: "Jedburgh Ltd forgot to accrue a $3,000 repair bill owed at the year-end. What is the effect on its financial statements?",
      options: ["Profit $3,000 too high and liabilities $3,000 too low", "Profit $3,000 too low and liabilities $3,000 too high", "Profit $3,000 too high and assets $3,000 too high", "Profit unaffected and liabilities $3,000 too low"],
      answer: 0,
      wrong: { 1: "Leaving out an expense makes profit too high, not too low.", 2: "An accrual is a liability; no asset is involved.", 3: "The expense belongs to this year, so profit is affected." },
      why: "The missing entry is Dr Repairs, Cr Accruals: without it the expense and the liability are both understated, so profit, and retained earnings, are $3,000 too high.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2d-06", o: "g2d", type: "mr", marks: 2, diff: 2,
      stem: "Kelso Ltd finds that its closing inventory should be $5,000 higher. Which TWO figures in its statement of financial position change?",
      options: ["Inventory", "Retained earnings", "Trade payables", "Revaluation surplus", "Cash and cash equivalents"],
      answer: [0, 1],
      wrong: { 2: "Payables are not affected by a change in the value of inventory held.", 3: "The surplus holds revaluation gains on non-current assets.", 4: "No cash moves when inventory is revalued." },
      why: "Higher closing inventory lowers cost of sales and raises profit, so inventory and retained earnings both rise by $5,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2d-07", o: "g2d", type: "num", marks: 2, diff: 3,
      stem: "Lachlan, a sole trader, had net assets of $320,000 at the start of the year and $371,000 at the end. In the year he took drawings of $28,000 and paid in extra capital of $15,000. What was his profit for the year? Give your answer to the nearest $.",
      answer: { value: 64000, dp: 0, unit: "$" },
      steps: [
        "Increase in net assets = $371,000 - $320,000 = $51,000.",
        "Add back drawings, which reduced net assets: $51,000 + $28,000 = $79,000.",
        "Take off capital introduced, which is not profit: $79,000 - $15,000 = $64,000."
      ],
      why: "Closing net assets = opening net assets + capital introduced + profit - drawings, so profit is the change in net assets adjusted for the owner's own moves.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2d-08", o: "g2d", type: "mc", marks: 2, diff: 2,
      stem: "Melrose Ltd revalued its land from $200,000 to $260,000. How does this show in its financial statements?",
      options: ["A $60,000 gain in profit for the year and in retained earnings", "Land of $260,000, and a $60,000 gain in other comprehensive income and the revaluation surplus", "Land of $200,000, and a note disclosing the $60,000 gain", "A $60,000 gain in other comprehensive income and in retained earnings"],
      answer: 1,
      wrong: { 0: "A revaluation gain is unrealised and goes to other comprehensive income, not profit.", 2: "Once revalued, land is carried at its revalued amount.", 3: "Other comprehensive income from a revaluation builds the revaluation surplus, not retained earnings." },
      why: "Dr Land $60,000, Cr Revaluation surplus $60,000; the gain is reported in other comprehensive income and carried to the surplus.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2d-09", o: "g2d", type: "mc", marks: 2, diff: 2,
      stem: "Nairn Ltd's machine cost $50,000 and had accumulated depreciation of $18,000 at the start of the year. It is depreciated at 20% a year on the reducing balance. What is its carrying amount in the statement of financial position at the year-end?",
      options: ["$43,600", "$32,000", "$25,600", "$40,000"],
      answer: 2,
      wrong: { 0: "This takes only this year's charge off cost, leaving out earlier depreciation.", 1: "This is the carrying amount at the start of the year, before this year's charge.", 3: "This applies 20% to cost once, ignoring the accumulated depreciation." },
      why: "Charge = ($50,000 - $18,000) x 20% = $6,400, an expense in profit or loss. Carrying amount = $50,000 - ($18,000 + $6,400) = $25,600.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2d-10", o: "g2d", type: "mc", marks: 2, diff: 1,
      stem: "Why does a profit for the year increase total equity?",
      options: ["Because profit is always received in cash", "Because profit is added to share capital", "Because income has been received in advance", "Because profit increases net assets, which equal equity"],
      answer: 3,
      wrong: { 0: "Profit is measured on the accruals basis and need not be cash.", 1: "Profit goes to retained earnings, not share capital.", 2: "Income received in advance is a liability and is not yet profit." },
      why: "Under the accounting equation, assets less liabilities equal equity; profit adds to net assets and so to equity through retained earnings.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2d-11", o: "g2d", type: "num", marks: 2, diff: 2,
      stem: "Oban Ltd's retained earnings rose from $72,000 to $95,000 during the year. It paid dividends of $9,000 and made no other entries to retained earnings. What was its profit for the year? Give your answer to the nearest $.",
      answer: { value: 32000, dp: 0, unit: "$" },
      steps: [
        "Closing = opening + profit - dividends, so profit = closing - opening + dividends.",
        "Profit = $95,000 - $72,000 + $9,000 = $32,000."
      ],
      why: "Retained earnings rise by profit for the year and fall by dividends, so the dividend is added back to the increase.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2d-12", o: "g2d", type: "mc", marks: 2, diff: 2,
      stem: "Peebles Ltd paid $9,600 for 12 months' insurance from 1 April 20X6. Its year ends on 31 December 20X6. What prepayment is shown in its statement of financial position?",
      options: ["$7,200", "$2,400", "$9,600", "$4,800"],
      answer: 1,
      wrong: { 0: "This is the expense for the nine months to 31 December, which goes to profit or loss.", 2: "This treats the whole payment as prepaid, with no expense this year.", 3: "This counts six months as prepaid; only January to March 20X7 is." },
      why: "Three months (January to March 20X7) are paid in advance: $9,600 x 3/12 = $2,400, a current asset; the other $7,200 is this year's expense.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2d-13", o: "g2d", type: "mc", marks: 2, diff: 2,
      stem: "Quinn, a sole trader, had capital of $45,000 at the start of the year. She made a net loss of $6,000 and took drawings of $18,000. What is her capital at the year-end?",
      options: ["$21,000", "$33,000", "$57,000", "$39,000"],
      answer: 0,
      wrong: { 1: "This adds the loss instead of taking it off.", 2: "This adds the drawings instead of taking them off.", 3: "This leaves out the drawings." },
      why: "Closing capital = $45,000 - $6,000 loss - $18,000 drawings = $21,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2d-14", o: "g2d", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO lines in a statement of changes in equity come from the statement of profit or loss and other comprehensive income?",
      options: ["Dividends paid", "Profit for the year", "Issue of shares", "Gain on revaluing land", "Balance at the start of the year"],
      answer: [1, 3],
      wrong: { 0: "Dividends are transactions with owners, not part of comprehensive income.", 2: "A share issue is a transaction with owners.", 4: "The opening balance comes from last year's statement of financial position." },
      why: "Total comprehensive income, made up of profit for the year and other comprehensive income such as a revaluation gain, is carried into the statement of changes in equity.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2d-15", o: "g2d", type: "num", marks: 2, diff: 2,
      stem: "Rothes Ltd had no revaluation surplus at the start of the year. At the year-end it revalued land costing $180,000 to $240,000 and a building with a carrying amount of $300,000 to $350,000. What is the revaluation surplus at the year-end? Give your answer to the nearest $.",
      answer: { value: 110000, dp: 0, unit: "$" },
      steps: [
        "Land gain = $240,000 - $180,000 = $60,000.",
        "Building gain = $350,000 - $300,000 = $50,000 (measured against carrying amount, not cost).",
        "Revaluation surplus = $60,000 + $50,000 = $110,000."
      ],
      why: "Each gain is the revalued amount less carrying amount; both go through other comprehensive income into the revaluation surplus.",
      rev: ['solve', 'fact']
    },
    {
      id: "g2b-16", o: "g2b", type: "mc", marks: 2, diff: 1,
      stem: "Bethan Ellis runs a gift shop as a sole trader and prepares her financial statements for the year ending on 30 June 20X8. Her new bookkeeper has drafted the statement showing the year's sales, cost of sales and expenses, and asks Bethan which heading to use. Which heading is correct?",
      options: [
        "Statement of profit or loss as at 30 June 20X8",
        "Consolidated statement of profit or loss for the year ended 30 June 20X8",
        "Statement of financial position for the year ended 30 June 20X8",
        "Statement of profit or loss for the year ended 30 June 20X8"
      ],
      answer: 3,
      wrong: { 0: "Income and expenses build up over the year, so the statement is 'for the year ended', not 'as at' one date.", 1: "Only a group's statements are consolidated; Bethan has one business and no subsidiaries.", 2: "Sales and expenses are shown in the statement of profit or loss; the statement of financial position is 'as at' a date." },
      why: "The statement of profit or loss reports performance over a period, so its title says 'for the year ended' the reporting date. 'As at' belongs to the statement of financial position.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: [
    {
      id: "mtq-g2-01", area: "g", o: ["g2a", "g2b", "g2c"],
      scenario: "Thornacre Ltd prepares its financial statements to 31 December 20X6. Extracts from its trial balance are shown below. Still to be dealt with: (1) closing inventory was counted at $48,600; (2) plant is depreciated at 25% a year on the reducing balance, charged to cost of sales; (3) the 8% loan notes were issued on 1 April 20X6 and only the payment shown has been made; (4) an invoice of $2,800 from a courier for deliveries to customers in December has not been recorded; (5) administrative expenses include $12,000 of insurance for the year to 31 March 20X7; (6) a receivable of $1,900 is irrecoverable and is written off to administrative expenses; (7) income tax for the year is estimated at $31,500, and the trial balance shows what is left on the tax account from last year; (8) the land was revalued to $300,000 at 31 December 20X6.",
      table: { caption: "Thornacre Ltd: trial balance extracts at 31 December 20X6", head: ["Account", "Debit $", "Credit $"], rows: [
        ["Revenue", "", 864000],
        ["Purchases", 471000, ""],
        ["Inventory at 1 January 20X6", 52000, ""],
        ["Distribution costs", 63500, ""],
        ["Administrative expenses", 94200, ""],
        ["Land at cost", 240000, ""],
        ["Plant and equipment at cost", 180000, ""],
        ["Plant accumulated depreciation at 1 January 20X6", "", 72000],
        ["8% loan notes", "", 150000],
        ["Loan note interest paid", 6000, ""],
        ["Income tax", "", 2400],
        ["Retained earnings at 1 January 20X6", "", 185000],
        ["Dividend paid", 20000, ""]
      ] },
      items: [
        {
          id: "mtq-g2-01-1", type: "num", marks: 3, diff: 2,
          stem: "What is cost of sales in Thornacre Ltd's statement of profit or loss for the year ended 31 December 20X6? Give your answer to the nearest $.",
          answer: { value: 501400, dp: 0, unit: "$" },
          steps: [
            "Plant depreciation = ($180,000 - $72,000) x 25% = $108,000 x 25% = $27,000.",
            "Opening inventory + purchases = $52,000 + $471,000 = $523,000.",
            "Less closing inventory: $523,000 - $48,600 = $474,400.",
            "Add plant depreciation: $474,400 + $27,000 = $501,400."
          ],
          why: "Cost of sales is opening inventory plus purchases less closing inventory, plus the costs the company charges to it, here plant depreciation. Reducing balance applies the rate to carrying amount, not cost.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-g2-01-2", type: "match", marks: 2, diff: 1,
          stem: "Where does each of these items go in Thornacre Ltd's statement of profit or loss and other comprehensive income?",
          rows: ["The gain on revaluing the land", "Interest owed on the loan notes", "Depreciation of plant", "The unrecorded courier invoice"],
          cols: ["Cost of sales", "Distribution costs", "Finance costs", "Other comprehensive income"],
          answer: [3, 2, 0, 1],
          why: "A revaluation gain is unrealised, so it goes to other comprehensive income, not profit; loan note interest is a finance cost; plant depreciation is charged to cost of sales as stated; delivering goods to customers is a distribution cost.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-g2-01-3", type: "mc", marks: 2, diff: 2,
          stem: "What is the finance cost in the statement of profit or loss for the year?",
          options: ["$12,000", "$6,000", "$9,000", "$3,000"],
          answer: 2,
          wrong: { 0: "This charges a full year's interest, but the loan notes were only in issue from 1 April, nine months.", 1: "This is only the cash paid; the interest owed but unpaid at the year-end must be accrued.", 3: "This is only the accrual for the unpaid interest, leaving out the $6,000 already paid." },
          why: "Interest is charged for the time the loan notes were in issue: $150,000 x 8% x 9/12 = $9,000, of which $6,000 is paid and $3,000 accrued.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-g2-01-4", type: "mc", marks: 2, diff: 2,
          stem: "What is the income tax expense in the statement of profit or loss for the year?",
          options: ["$29,100", "$33,900", "$31,500", "$2,400"],
          answer: 0,
          wrong: { 1: "This adds the $2,400 credit, treating last year's over-provision as an under-provision.", 2: "This is only this year's estimate; the balance left from last year must be cleared through this year's charge.", 3: "This is only last year's over-provision, leaving out this year's estimate." },
          why: "A credit balance left on the tax account means last year's tax was over-provided. This year's charge is the estimate less the over-provision: $31,500 - $2,400 = $29,100.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-g2-01-5", type: "num", marks: 3, diff: 3,
          stem: "What is Thornacre Ltd's profit for the year ended 31 December 20X6? Give your answer to the nearest $.",
          answer: { value: 165100, dp: 0, unit: "$" },
          steps: [
            "Gross profit = $864,000 - $501,400 = $362,600.",
            "Distribution costs = $63,500 + $2,800 = $66,300.",
            "Administrative expenses = $94,200 - $3,000 prepaid insurance ($12,000 x 3/12) + $1,900 written off = $93,100.",
            "Profit from operations = $362,600 - $66,300 - $93,100 = $203,200.",
            "Profit before tax = $203,200 - $9,000 finance cost = $194,200.",
            "Profit for the year = $194,200 - $29,100 income tax = $165,100."
          ],
          why: "Each profit line takes the next costs: operating costs give profit from operations, finance costs give profit before tax, tax gives profit for the year. The revaluation gain is not part of profit.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-g2-01-6", type: "mc", marks: 3, diff: 3,
          stem: "What are retained earnings at 31 December 20X6 in the statement of changes in equity?",
          options: ["$310,100", "$350,100", "$390,100", "$330,100"],
          answer: 3,
          wrong: { 0: "This takes the dividend off twice, once from profit and once again in equity.", 1: "This leaves out the $20,000 dividend paid, which is taken from retained earnings.", 2: "This adds the $60,000 revaluation gain, which goes to the revaluation surplus, not retained earnings." },
          why: "Retained earnings = $185,000 opening + $165,100 profit for the year - $20,000 dividend = $330,100. The $60,000 gain is in total comprehensive income but builds the revaluation surplus.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-g2-02", area: "g", o: ["g2a", "g2b"],
      scenario: "Imogen Fairweather runs a garden supplies shop as a sole trader and prepares accounts to 30 June 20X7. Extracts from her trial balance are shown below. Still to be dealt with: (1) inventory counted at 30 June 20X7 was $19,800; (2) during the year she took goods costing $1,500 for her own garden, before the count, and nothing has been recorded; (3) rent is $1,000 a month, and the rent figure includes $3,000 paid for July to September 20X7; (4) an electricity bill of $650 for the last quarter is unpaid and unrecorded; (5) vehicles are depreciated at 20% a year on cost; (6) a receivable of $2,000 is to be written off, and the allowance for receivables is to be 5% of the receivables that remain.",
      table: { caption: "Imogen Fairweather: trial balance extracts at 30 June 20X7", head: ["Account", "Debit $", "Credit $"], rows: [
        ["Sales", "", 312000],
        ["Sales returns", 4200, ""],
        ["Purchases", 184500, ""],
        ["Carriage inwards", 3100, ""],
        ["Inventory at 1 July 20X6", 21300, ""],
        ["Wages", 48600, ""],
        ["Rent", 15000, ""],
        ["Electricity", 4700, ""],
        ["Vehicles at cost", 40000, ""],
        ["Vehicles accumulated depreciation at 1 July 20X6", "", 16000],
        ["Trade receivables", 26000, ""],
        ["Allowance for receivables at 1 July 20X6", "", 1100],
        ["Capital at 1 July 20X6", "", 58000],
        ["Drawings", 22000, ""]
      ] },
      items: [
        {
          id: "mtq-g2-02-1", type: "num", marks: 3, diff: 2,
          stem: "What is cost of sales for the year ended 30 June 20X7? Give your answer to the nearest $.",
          answer: { value: 187600, dp: 0, unit: "$" },
          steps: [
            "Purchases less goods taken for own use = $184,500 - $1,500 = $183,000.",
            "Opening inventory + purchases + carriage inwards = $21,300 + $183,000 + $3,100 = $207,400.",
            "Less closing inventory: $207,400 - $19,800 = $187,600."
          ],
          why: "Goods the owner takes are drawings, not a cost of the business, so they come out of purchases. Carriage inwards is part of the cost of buying goods, so it belongs in cost of sales.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-g2-02-2", type: "mc", marks: 2, diff: 2,
          stem: "Cost of sales for the year, including carriage inwards and after removing the goods taken for own use, is $187,600. What is gross profit for the year?",
          options: ["$124,400", "$128,600", "$120,200", "$117,100"],
          answer: 2,
          wrong: { 0: "This uses sales of $312,000 without taking off sales returns of $4,200.", 1: "This adds sales returns to sales, as if they were income, instead of deducting them.", 3: "This deducts carriage inwards of $3,100 again, although it is already inside the $187,600." },
          why: "Revenue is sales less sales returns: $312,000 - $4,200 = $307,800. Gross profit = $307,800 - $187,600 = $120,200.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-g2-02-3", type: "match", marks: 2, diff: 1,
          stem: "Which journal records the goods Imogen took for her own use? Choose Debit, Credit or No entry for each account.",
          rows: ["Drawings", "Purchases", "Inventory", "Capital"],
          cols: ["Debit", "Credit", "No entry"],
          answer: [0, 1, 2, 2],
          why: "Dr Drawings, Cr Purchases $1,500: the goods leave the business for the owner. They were taken before the count, so closing inventory already excludes them. Drawings reduce capital only when closed off at the year-end, not in this journal.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-g2-02-4", type: "num", marks: 2, diff: 2,
          stem: "What is the irrecoverable debts expense for the year, including the change in the allowance for receivables? Give your answer to the nearest $.",
          answer: { value: 2100, dp: 0, unit: "$" },
          steps: [
            "Receivables after the write-off = $26,000 - $2,000 = $24,000.",
            "Allowance needed = $24,000 x 5% = $1,200.",
            "Increase in allowance = $1,200 - $1,100 = $100.",
            "Expense = $2,000 written off + $100 increase = $2,100."
          ],
          why: "The debt is written off first, then the allowance is set on what remains; only the change in the allowance, not its whole balance, goes to the statement of profit or loss.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-g2-02-5", type: "num", marks: 3, diff: 3,
          stem: "What is Imogen's net profit for the year ended 30 June 20X7? Give your answer to the nearest $.",
          answer: { value: 44150, dp: 0, unit: "$" },
          steps: [
            "Rent = 12 x $1,000 = $12,000 (the $3,000 for July to September 20X7 is a prepayment).",
            "Electricity = $4,700 + $650 accrual = $5,350.",
            "Depreciation = $40,000 x 20% = $8,000.",
            "Expenses = $48,600 wages + $12,000 + $5,350 + $8,000 + $2,100 irrecoverable debts = $76,050.",
            "Net profit = $120,200 gross profit - $76,050 = $44,150."
          ],
          why: "Under the accruals concept each expense is the cost of the year: the prepaid rent is taken out, the unpaid electricity added. Depreciation on cost is the same each year; drawings are never an expense.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-g2-02-6", type: "mc", marks: 3, diff: 2,
          stem: "What is Imogen's capital at 30 June 20X7?",
          options: ["$80,150", "$78,650", "$102,150", "$125,650"],
          answer: 1,
          wrong: { 0: "This takes off only the cash drawings of $22,000, leaving out the $1,500 of goods taken.", 2: "This leaves drawings out; they reduce what the business owes the owner.", 3: "This adds drawings to capital, when they are taken away from it." },
          why: "Closing capital = opening capital + net profit - drawings = $58,000 + $44,150 - ($22,000 + $1,500) = $78,650.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ["solve", "fact"]
    },
    {
      id: "mtq-g2-03", area: "g", o: ["g2a", "g2b", "g2c", "g1b"],
      scenario: "Corvane Ltd sells garden machinery. Extracts from its trial balance at 31 March 20X8 are below, in $'000. Still to be dealt with: (1) closing inventory was counted at $460,000; (2) buildings are depreciated at 2% a year on cost, charged to administrative expenses, and plant and equipment at 25% a year on the reducing balance, charged to cost of sales; (3) a debt of $20,000 is to be written off, and the allowance for receivables is then to be 5% of the remaining receivables, both charged to administrative expenses; (4) administrative expenses include insurance of $36,000 paid on 1 January 20X8 for the year to 31 December 20X8; (5) a delivery invoice of $15,000 for March 20X8 has not been recorded in distribution costs; (6) the loan notes were issued on 1 April 20X7 and are repayable in 20Y5; (7) income tax for the year is estimated at $180,000, and the income tax balance is what was left after last year's liability was settled. Trade payables are $410,000 and cash at bank $118,000. A dividend of $150,000 was paid during the year and recorded in retained earnings.",
      table: { caption: "Corvane Ltd: trial balance extracts at 31 March 20X8 ($'000)", head: ["Account", "Debit $'000", "Credit $'000"], rows: [
        ["Revenue", "", 5640],
        ["Purchases", 3180, ""],
        ["Inventory at 1 April 20X7", 410, ""],
        ["Distribution costs", 520, ""],
        ["Administrative expenses", 690, ""],
        ["Buildings at cost", 2400, ""],
        ["Buildings: accumulated depreciation at 1 April 20X7", "", 480],
        ["Plant and equipment at cost", 1600, ""],
        ["Plant and equipment: accumulated depreciation at 1 April 20X7", "", 640],
        ["Trade receivables", 820, ""],
        ["Allowance for receivables at 1 April 20X7", "", 30],
        ["5% loan notes", "", 1000],
        ["Loan note interest paid", 25, ""],
        ["Income tax", 12, ""]
      ] },
      items: [
        {
          id: "mtq-g2-03-1", type: "fill", marks: 6, diff: 2, unit: "$'000",
          stem: "Complete Corvane's statement of profit or loss for the year ended 31 March 20X8.",
          lines: [
            { t: "Revenue", v: 5640 },
            { t: "Cost of sales", head: true },
            { t: "Opening inventory", v: 410 },
            { t: "Purchases", v: 3180 },
            { t: "Depreciation of plant and equipment", gap: { value: 240, dp: 0 } },
            { t: "Closing inventory ($460,000)", gap: { choose: ["Add", "Deduct"], answer: 1 } },
            { t: "Cost of sales", gap: { value: 3370, dp: 0 }, total: true },
            { t: "Gross profit", gap: { value: 2270, dp: 0 }, total: true },
            { t: "Distribution costs", gap: { value: 535, dp: 0 } },
            { t: "Administrative expenses", gap: { value: 741, dp: 0 } },
            { t: "Profit from operations", gap: { value: 994, dp: 0 }, total: true },
            { t: "Finance costs", gap: { value: 50, dp: 0 } },
            { t: "Profit before tax", gap: { value: 944, dp: 0 }, total: true },
            { t: "Income tax expense", gap: { value: 192, dp: 0 } },
            { t: "Profit for the year", gap: { value: 752, dp: 0 }, total: true }
          ],
          steps: [
            "Plant depreciation = 25% x ($1,600 - $640) = $240.",
            "Cost of sales = $410 + $3,180 + $240 - closing inventory $460 = $3,370.",
            "Gross profit = $5,640 - $3,370 = $2,270.",
            "Distribution costs = $520 + $15 accrued = $535.",
            "Irrecoverable debts = $20 written off + allowance increase ($800 x 5% = $40, less $30) $10 = $30.",
            "Administrative expenses = $690 - insurance prepaid (9/12 x $36) $27 + buildings depreciation (2% x $2,400) $48 + $30 = $741.",
            "Profit from operations = $2,270 - $535 - $741 = $994.",
            "Finance costs = 5% x $1,000 for a full year = $50 (of which $25 is still owed).",
            "Profit before tax = $994 - $50 = $944.",
            "Income tax expense = $180 for the year + $12 under-provided last year = $192.",
            "Profit for the year = $944 - $192 = $752 (all figures $'000)."
          ],
          why: "Closing inventory is deducted from cost of sales; each expense is the cost of the year, so the prepayment comes out and the accruals go in. The debit left on the tax account is last year's under-provision, added to this year's charge. The dividend is not an expense.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-g2-03-2", type: "fill", marks: 5, diff: 2, unit: "$'000",
          stem: "Complete the asset lines, the loan notes and the current liabilities of Corvane's statement of financial position at 31 March 20X8. Equity is not asked for.",
          lines: [
            { t: "Non-current assets", head: true },
            { t: "Buildings: carrying amount", gap: { value: 1872, dp: 0 } },
            { t: "Plant and equipment: carrying amount", gap: { value: 720, dp: 0 } },
            { t: "Current assets", head: true },
            { t: "Inventory", gap: { value: 460, dp: 0 } },
            { t: "Trade receivables, net of the allowance", gap: { value: 760, dp: 0 } },
            { t: "Prepayment", gap: { value: 27, dp: 0 } },
            { t: "Cash at bank", v: 118 },
            { t: "Total current assets", gap: { value: 1365, dp: 0 }, total: true },
            { t: "Non-current liabilities", head: true },
            { t: "5% loan notes", gap: { value: 1000, dp: 0 } },
            { t: "Current liabilities", head: true },
            { t: "Trade payables", v: 410 },
            { t: "Accruals", gap: { value: 40, dp: 0 } },
            { t: "Income tax payable", gap: { value: 180, dp: 0 } },
            { t: "Total current liabilities", gap: { value: 630, dp: 0 }, total: true }
          ],
          steps: [
            "Buildings = $2,400 - ($480 + 2% x $2,400 = $48) = $1,872.",
            "Plant = $1,600 - ($640 + 25% x $960 = $240) = $720.",
            "Receivables = $820 - $20 written off = $800, less allowance 5% x $800 = $40: $760.",
            "Prepayment = insurance for April to December 20X8 = 9/12 x $36 = $27.",
            "Current assets = $460 + $760 + $27 + $118 = $1,365.",
            "Loan notes repayable in 20Y5 are non-current: $1,000.",
            "Accruals = delivery invoice $15 + loan note interest owed ($50 - $25 paid) $25 = $40.",
            "Income tax payable = this year's estimate $180; last year's liability has already been settled.",
            "Current liabilities = $410 + $40 + $180 = $630 (all figures $'000)."
          ],
          why: "The closing allowance, not its increase, is deducted from receivables. The tax liability is only this year's estimate: the under-provision raises the expense, not the amount owed. Loan notes due after more than a year are non-current, but the unpaid interest on them is current.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-g2-03-3", type: "match", marks: 4, diff: 2,
          stem: "Does each of these reduce Corvane's profit for the year ended 31 March 20X8 in its statement of profit or loss?",
          rows: [
            "The income tax under-provided for last year",
            "The dividend paid in the year",
            "The increase in the allowance for receivables",
            "The part of the insurance payment that covers April to December 20X8",
            "The loan note interest owed but not yet paid at 31 March 20X8",
            "The whole balance of the allowance for receivables at 31 March 20X8",
            "The depreciation of buildings for the year",
            "The debt written off"
          ],
          cols: ["Yes", "No"],
          answer: [0, 1, 0, 1, 0, 1, 0, 0],
          why: "Last year's under-provision is added to the income tax expense, so it reduces profit, though it is not an operating expense. So do the increase in the allowance, the interest owed, depreciation and the written-off debt. A dividend is a distribution taken from retained earnings, the insurance for next year is a prepayment, and only the change in the allowance, not its balance, is charged.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-g2-04", area: "g", o: ["g2a","g2b"],
      scenario: "Ravenglass Ltd has no subsidiaries and prepares its financial statements to 30 September 20X8. Extracts from its trial balance at that date are shown below. Still to be dealt with: (1) closing inventory was counted at $45,000; (2) plant is depreciated at 20% a year on the reducing balance, charged to cost of sales; (3) the 10% bank loan was taken out on 1 October 20X7, is repayable in 20Y3, and only the interest payment shown has been made; (4) administrative expenses include $4,000 of rent paid for October and November 20X8; (5) an invoice of $2,000 for delivering goods to customers in September has not been recorded; (6) income tax for the year is estimated at $24,000; the $1,500 debit on the income tax account is last year's under-provision, the amount by which last year's estimate fell short of the tax finally paid.",
      table: { caption: "Ravenglass Ltd: trial balance extracts at 30 September 20X8", head: ["Account","Debit $","Credit $"], rows: [
        ["Revenue","",620000],
        ["Sales returns",12000,""],
        ["Purchases",340000,""],
        ["Inventory at 1 October 20X7",41000,""],
        ["Distribution costs",58000,""],
        ["Administrative expenses",77000,""],
        ["Plant at cost",200000,""],
        ["Plant accumulated depreciation at 1 October 20X7","",80000],
        ["10% bank loan","",120000],
        ["Loan interest paid",6000,""],
        ["Income tax",1500,""]
      ] },
      items: [
        {
          id: "mtq-g2-04-1", type: "mc", marks: 1, diff: 1,
          stem: "Which is the correct title for the statement that reports Ravenglass Ltd's income and expenses?",
          options: [
            "Statement of profit or loss as at 30 September 20X8",
            "Consolidated statement of profit or loss for the year ended 30 September 20X8",
            "Statement of profit or loss for the year ended 30 September 20X8",
            "Statement of financial position for the year ended 30 September 20X8"
          ],
          answer: 2,
          wrong: { 0: "Income and expenses cover a period, so the title is 'for the year ended', not 'as at'.", 1: "Ravenglass has no subsidiaries, so its statements are not consolidated.", 3: "Income and expenses are reported in the statement of profit or loss; a statement of financial position is 'as at' a date." },
          why: "A statement of performance covers a period: 'Statement of profit or loss for the year ended 30 September 20X8'. 'As at' is for the statement of financial position, and 'consolidated' only for a group.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-g2-04-2", type: "num", marks: 3, diff: 2,
          stem: "What is cost of sales in Ravenglass Ltd's statement of profit or loss for the year ended 30 September 20X8? Give your answer to the nearest $.",
          answer: { value: 360000, dp: 0, unit: "$" },
          steps: [
            "Plant depreciation = ($200,000 - $80,000) x 20% = $120,000 x 20% = $24,000.",
            "Opening inventory + purchases = $41,000 + $340,000 = $381,000.",
            "Less closing inventory: $381,000 - $45,000 = $336,000.",
            "Add plant depreciation: $336,000 + $24,000 = $360,000."
          ],
          why: "Cost of sales is opening inventory plus purchases less closing inventory, plus the costs charged to it, here plant depreciation. Reducing balance applies the rate to the carrying amount, not cost. Sales returns reduce revenue, not cost of sales.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-g2-04-3", type: "fill", marks: 4, diff: 2, unit: "$",
          stem: "Complete these lines of Ravenglass Ltd's statement of profit or loss for the year ended 30 September 20X8.",
          lines: [
            {t: "Distribution costs",gap: {value: 60000,dp: 0}},
            {t: "Administrative expenses",gap: {value: 73000,dp: 0}},
            {t: "Finance costs",gap: {value: 12000,dp: 0}},
            {t: "Income tax expense",gap: {value: 25500,dp: 0}}
          ],
          steps: [
            "Distribution costs = $58,000 + $2,000 unrecorded delivery invoice = $60,000.",
            "Administrative expenses = $77,000 - $4,000 rent prepaid for October and November 20X8 = $73,000.",
            "Finance costs = $120,000 x 10% = $12,000 for the full year: $6,000 paid and $6,000 accrued.",
            "Income tax expense = $24,000 estimate + $1,500 under-provision (the debit left on the tax account) = $25,500."
          ],
          why: "Each expense is the amount for the year: unrecorded costs are added, amounts paid for next year taken off, unpaid interest accrued, and last year's under-provision of tax added to this year's estimate.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-g2-04-4", type: "num", marks: 3, diff: 3,
          stem: "What is Ravenglass Ltd's profit for the year ended 30 September 20X8? Give your answer to the nearest $.",
          answer: { value: 77500, dp: 0, unit: "$" },
          steps: [
            "Revenue = $620,000 - $12,000 sales returns = $608,000.",
            "Cost of sales = $41,000 + $340,000 - $45,000 + $24,000 depreciation = $360,000; gross profit = $248,000.",
            "Expenses = distribution $60,000 + administrative $73,000 = $133,000; profit from operations = $115,000.",
            "Profit before tax = $115,000 - $12,000 finance costs = $103,000.",
            "Profit for the year = $103,000 - $25,500 income tax = $77,500."
          ],
          why: "Each profit line takes off the next costs: cost of sales gives gross profit, operating costs give profit from operations, finance costs give profit before tax, and tax gives profit for the year.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-g2-04-5", type: "match", marks: 2, diff: 2,
          stem: "Where does each item appear in Ravenglass Ltd's statement of financial position at 30 September 20X8?",
          rows: [
            "Rent paid for October and November 20X8",
            "Loan interest owed at the year end",
            "Income tax for the year",
            "The 10% bank loan"
          ],
          cols: ["Current assets","Current liabilities","Non-current liabilities"],
          answer: [0,1,1,2],
          why: "Rent paid in advance is a prepayment, a current asset. Interest owed and the year's tax are due within a year, so current liabilities. The loan is repayable in 20Y3, more than a year away, so it is a non-current liability.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-g2-04-6", type: "mc", marks: 2, diff: 2,
          stem: "What is the carrying amount of plant in Ravenglass Ltd's statement of financial position at 30 September 20X8?",
          options: [
            "$160,000",
            "$104,000",
            "$96,000",
            "$120,000"
          ],
          answer: 2,
          wrong: { 0: "This charges 20% of cost and ignores the depreciation already charged: reducing balance works on the carrying amount.", 1: "This is accumulated depreciation at the year end ($80,000 + $24,000), not the carrying amount.", 3: "This is the carrying amount at the start of the year, before this year's charge." },
          why: "Carrying amount = cost - accumulated depreciation = $200,000 - ($80,000 + $24,000) = $96,000, where this year's charge is 20% of the opening carrying amount of $120,000.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ]
};
