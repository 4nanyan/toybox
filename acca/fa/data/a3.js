// ACCA FA part A3: The main elements of financial statements. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FA_DATA = window.ACCA_FA_DATA || {}).a3 = {
  lessons: {
    a3a: {
      cap: "The four statements",
      tldr: "Position at a date, performance over a period, changes in equity and cash flows: four statements, each answering its own question.",
      icon: "layers",
      points: [
        { h: "Financial position", t: "The **statement of financial position** lists **assets**, **liabilities** and **equity** at the reporting date. It is a snapshot: assets = liabilities + equity." },
        { h: "Profit or loss", t: "The **statement of profit or loss** sets **income** against **expenses** for the period. The result is **profit** (or loss), the main measure of performance." },
        { h: "Other comprehensive income", t: "Some gains are kept out of profit and shown as **other comprehensive income**, such as a **revaluation surplus** on property. Profit plus OCI is **total comprehensive income**." },
        { h: "Changes in equity", t: "The **statement of changes in equity** explains how equity moved: total comprehensive income, **shares issued** and **dividends paid**. Dividends go here, not in profit or loss." },
        { h: "Cash flows", t: "The **statement of cash flows** shows cash in and out under **operating**, **investing** and **financing** activities, and why cash differs from profit." },
        { h: "Notes", t: "The **notes** give the accounting policies used and detail behind the figures, such as the movements in non-current assets." },
        { h: "Sole traders", t: "A sole trader's statements are simpler: a statement of financial position with **capital** and **drawings**, and a statement of profit or loss." }
      ],
      visual: {
        kind: "compare", title: "What each statement shows",
        cols: ["Shows", "Covers"],
        rows: [
          { h: "Financial position", cells: ["Assets, liabilities, equity", "One date"] },
          { h: "Profit or loss and OCI", cells: ["Income, expenses, other gains", "A period"] },
          { h: "Changes in equity", cells: ["Comprehensive income, share issues, dividends", "A period"] },
          { h: "Cash flows", cells: ["Operating, investing, financing cash", "A period"] },
          { h: "Notes", cells: ["Policies and detail", "Both"] }
        ]
      },
      terms: [
        { t: "Statement of financial position", d: "A statement of assets, liabilities and equity at the reporting date." },
        { t: "Statement of profit or loss", d: "A statement of income and expenses for the period, giving profit or loss." },
        { t: "Other comprehensive income", d: "Gains and losses recognised outside profit or loss, such as a revaluation surplus." },
        { t: "Total comprehensive income", d: "Profit or loss for the period plus other comprehensive income." },
        { t: "Statement of changes in equity", d: "A statement reconciling opening and closing equity for the period." },
        { t: "Statement of cash flows", d: "A statement of cash received and paid in the period, by operating, investing and financing activities." }
      ],
      example: {
        scenario: "Hollin Ltd's equity was $120,000 at 1 January. In the year it made a profit of $34,000, revalued its land upwards by $10,000, issued shares for $15,000 cash and paid dividends of $8,000.",
        steps: [
          "Total comprehensive income = profit $34,000 + revaluation gain (OCI) $10,000 = $44,000.",
          "Add the share issue: $15,000 (a contribution from owners, not income).",
          "Deduct dividends paid: $8,000 (a distribution to owners, not an expense).",
          "Closing equity = $120,000 + $44,000 + $15,000 - $8,000 = $171,000."
        ],
        answer: "The statement of changes in equity shows equity rising from $120,000 to $171,000; only the $34,000 profit appears in profit or loss."
      },
      traps: [
        { wrong: "Dividends paid are an expense in profit or loss.", right: "They are a distribution to owners, shown in the statement of changes in equity." },
        { wrong: "A revaluation gain is part of profit.", right: "It is other comprehensive income, added to a revaluation surplus in equity." },
        { wrong: "Profit and cash are the same.", right: "Profit uses accruals; the statement of cash flows shows the actual cash movement." },
        { wrong: "The statement of financial position covers the whole year.", right: "It shows the position at one date, the reporting date." }
      ],
      check: {
        q: "In which statement are dividends paid to shareholders shown?",
        options: ["Statement of profit or loss", "Statement of changes in equity", "Notes only"],
        answer: 1,
        why: "Dividends are distributions to owners, so they reduce equity in the statement of changes in equity; they are not expenses."
      }
    },
    a3b: {
      cap: "The five elements",
      tldr: "Assets and liabilities come from past events; equity is what is left; income and expenses change equity, except owners' own dealings.",
      icon: "coins",
      points: [
        { h: "Asset", t: "A **present economic resource controlled** by the business **as a result of past events**. An economic resource is a right that could produce economic benefits: inventory, receivables, machines, cash." },
        { h: "Liability", t: "A **present obligation** to **transfer an economic resource** as a result of **past events**: a loan to repay, goods received and not yet paid for, wages owed. A plan to spend is not one." },
        { h: "Equity", t: "The **residual interest** in the assets after deducting all liabilities. Assets - liabilities = equity, so **assets = liabilities + equity** (the accounting equation)." },
        { h: "Income", t: "Increases in assets or decreases in liabilities that **increase equity**, other than **contributions from owners**: sales, rent received, interest earned." },
        { h: "Expenses", t: "Decreases in assets or increases in liabilities that **decrease equity**, other than **distributions to owners**: wages, rent paid, depreciation." },
        { h: "Owners' dealings", t: "Capital put in or shares issued **increase equity but are not income**. Drawings and dividends **decrease equity but are not expenses**." },
        { h: "Capital equation", t: "For a sole trader: **closing capital = opening capital + capital introduced + profit - drawings**. Knowing the change in net assets, profit can be worked backwards." },
        { h: "Every transaction balances", t: "Each transaction changes the equation on both sides or within one side, so it always balances: buying inventory on credit raises assets and liabilities equally." }
      ],
      visual: {
        kind: "flow", title: "The accounting equation",
        steps: [
          { h: "Assets", t: "Resources controlled from past events" },
          { h: "Less liabilities", t: "Obligations to transfer resources" },
          { h: "Equals equity", t: "The owners' residual interest" },
          { h: "Changed by", t: "Income and expenses (profit), owners' contributions and distributions" }
        ]
      },
      terms: [
        { t: "Asset", d: "A present economic resource controlled by the entity as a result of past events." },
        { t: "Liability", d: "A present obligation of the entity to transfer an economic resource as a result of past events." },
        { t: "Equity", d: "The residual interest in the entity's assets after deducting all its liabilities." },
        { t: "Income", d: "Increases in assets or decreases in liabilities that raise equity, other than contributions from owners." },
        { t: "Expenses", d: "Decreases in assets or increases in liabilities that lower equity, other than distributions to owners." },
        { t: "Net assets", d: "Total assets less total liabilities, equal to equity." },
        { t: "Drawings", d: "Resources a sole trader or partner takes out of the business, which reduce capital but are not expenses." }
      ],
      example: {
        scenario: "Wren Atholl, a sole trader, had net assets of $62,000 at the start of the year and $70,400 at the end. During the year she took drawings of $9,600 and paid in extra capital of $3,000. What was her profit?",
        steps: [
          "Closing capital = opening capital + capital introduced + profit - drawings.",
          "$70,400 = $62,000 + $3,000 + profit - $9,600.",
          "$70,400 = $55,400 + profit.",
          "Profit = $70,400 - $55,400 = $15,000.",
          "Check: $62,000 + $3,000 + $15,000 - $9,600 = $70,400."
        ],
        answer: "Profit was $15,000: net assets rose by $8,400, drawings took $9,600 out and the $3,000 she paid in was not profit."
      },
      traps: [
        { wrong: "Drawings are an expense.", right: "They are a distribution to the owner and reduce capital directly, not profit." },
        { wrong: "Capital introduced is income.", right: "It is a contribution from the owner, so it raises equity without being income." },
        { wrong: "Anything valuable to the business is an asset.", right: "It must be a resource the business controls as a result of a past event; staff skill is not controlled." },
        { wrong: "A loan repayment is an expense.", right: "It reduces cash and the liability equally; equity does not change. Only the interest is an expense." },
        { wrong: "A future plan to buy creates a liability.", right: "There is no past event and no present obligation until goods or services are received or a binding commitment arises." }
      ],
      check: {
        q: "A business has assets of $50,000 and liabilities of $20,000. What is its equity?",
        options: ["$70,000", "$30,000", "$20,000"],
        answer: 1,
        why: "Equity is the residual interest: assets less liabilities = $50,000 - $20,000 = $30,000."
      }
    }
  },
  questions: [
    // a3a: the four statements
    {
      id: "a3a-01", o: "a3a", type: "match", marks: 2, diff: 1,
      stem: "Match each item to the statement that reports it.",
      rows: ["Wages expense for the year", "Movement from opening to closing retained earnings", "Trade payables at the year end", "Cash paid to buy a new machine"],
      cols: ["Profit or loss", "Changes in equity", "Financial position", "Cash flows"],
      answer: [0, 1, 2, 3],
      why: "Wages are an expense in profit or loss. The reconciliation of opening and closing equity, including retained earnings, is the statement of changes in equity. Payables at a date are liabilities in the statement of financial position. Cash spent on a machine is an investing cash flow.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3a-02", o: "a3a", type: "mc", marks: 2, diff: 1,
      stem: "The statement of financial position shows a business's assets, liabilities and equity ________. Which words correctly complete this sentence?",
      options: ["over the reporting period", "since the business began", "for the next twelve months", "at the reporting date"],
      answer: 3,
      wrong: { 0: "Statements covering a period are profit or loss, changes in equity and cash flows.", 1: "It shows balances at one date, not a history.", 2: "Financial statements report the past, not forecasts." },
      why: "The statement of financial position is a snapshot of assets, liabilities and equity at one date, the end of the reporting period.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-03", o: "a3a", type: "num", marks: 2, diff: 2,
      stem: "Hollby Ltd had equity of $120,000 on 1 January. During the year it made a profit of $34,000, recognised a revaluation gain on land of $10,000, issued shares for $15,000 cash and paid dividends of $8,000. What is its equity at 31 December? Give your answer to the nearest $.",
      answer: { value: 171000, dp: 0, unit: "$" },
      steps: [
        "Total comprehensive income = $34,000 + $10,000 = $44,000.",
        "Add share issue: $120,000 + $44,000 + $15,000 = $179,000.",
        "Deduct dividends: $179,000 - $8,000 = $171,000."
      ],
      why: "The statement of changes in equity adds total comprehensive income and share issues to opening equity and deducts dividends.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-04", o: "a3a", type: "mc", marks: 2, diff: 2,
      stem: "Ashgrove Ltd made a profit of $34,000. It also revalued a building upwards by $10,000, issued shares for $15,000 and paid dividends of $8,000. What is its total comprehensive income for the year?",
      options: ["$36,000", "$34,000", "$59,000", "$44,000"],
      answer: 3,
      wrong: { 0: "Dividends have been deducted; they are distributions shown in changes in equity, not part of comprehensive income.", 1: "This is profit only; the revaluation gain is other comprehensive income and must be added.", 2: "The share issue has been added; it is a contribution from owners, not income." },
      why: "Total comprehensive income = profit $34,000 + other comprehensive income (revaluation gain) $10,000 = $44,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-05", o: "a3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO items are shown in a company's statement of changes in equity but NOT in its statement of profit or loss?",
      options: ["Dividends paid", "Cost of sales", "Proceeds of a new share issue", "Interest on a bank loan", "Depreciation"],
      answer: [0, 2],
      wrong: { 1: "Cost of sales is an expense in profit or loss.", 3: "Loan interest is a finance cost in profit or loss.", 4: "Depreciation is an expense in profit or loss." },
      why: "Dividends and share issues are transactions with owners: they change equity directly and never pass through profit or loss.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-06", o: "a3a", type: "num", marks: 2, diff: 2,
      stem: "The balances of Pellow Ltd at its year end are shown below. What is the total of Pellow's equity? Give your answer to the nearest $.",
      table: {
        caption: "Pellow Ltd at 30 June",
        head: ["Item", "$"],
        rows: [["Property, plant and equipment", "85,000"], ["Inventory", "12,000"], ["Trade receivables", "9,500"], ["Cash at bank", "3,500"], ["Bank loan (repayable in 5 years)", "30,000"], ["Trade payables", "8,000"]]
      },
      answer: { value: 72000, dp: 0, unit: "$" },
      steps: [
        "Total assets = $85,000 + $12,000 + $9,500 + $3,500 = $110,000.",
        "Total liabilities = $30,000 + $8,000 = $38,000.",
        "Equity = $110,000 - $38,000 = $72,000."
      ],
      why: "In the statement of financial position equity equals total assets less total liabilities.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-07", o: "a3a", type: "mc", marks: 2, diff: 2,
      stem: "Thornby Ltd revalued its head office from $400,000 to $520,000. Where is the $120,000 gain reported?",
      options: ["As revenue in profit or loss, increasing profit for the year by $120,000", "As other comprehensive income, and in a revaluation surplus in equity", "Only in the statement of cash flows", "As a reduction in the cost of sales"],
      answer: 1,
      wrong: { 0: "A revaluation gain is not revenue and is kept out of profit.", 2: "No cash moves when an asset is revalued.", 3: "It has nothing to do with the cost of goods sold." },
      why: "An upward revaluation is shown as other comprehensive income and accumulated in a revaluation surplus within equity, shown in the statement of changes in equity.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-08", o: "a3a", type: "match", marks: 2, diff: 2,
      stem: "Is each statement about the statement of cash flows true or false?",
      rows: ["It classifies cash flows as operating, investing or financing", "It shows the business's profit for the year", "It helps explain why profit and cash differ", "A revaluation of land appears in it"],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "The statement of cash flows groups cash under operating, investing and financing and explains how cash moved, which differs from profit. Profit is in profit or loss; a revaluation involves no cash.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-09", o: "a3a", type: "mc", marks: 2, diff: 2,
      stem: "Retained earnings of Quarrie Ltd were $48,000 at the start of the year. Profit for the year was $22,500 and dividends paid were $6,000. What are retained earnings at the end of the year?",
      options: ["$76,500", "$64,500", "$42,000", "$22,500"],
      answer: 1,
      wrong: { 0: "Dividends have been added rather than deducted.", 2: "The year's profit has been left out: $48,000 - $6,000.", 3: "This is the profit alone; the opening balance has been left out." },
      why: "Closing retained earnings = opening $48,000 + profit $22,500 - dividends $6,000 = $64,500.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-10", o: "a3a", type: "mc", marks: 2, diff: 3,
      stem: "Consider these statements. 1: The statement of profit or loss reports a business's performance over a period. 2: The statement of changes in equity shows the cash paid out in dividends and received from share issues, so it replaces the statement of cash flows. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: the statement of cash flows covers all cash movements and is still required.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: profit or loss measures performance for the period." },
      why: "Profit or loss reports performance for the period. The statement of changes in equity reconciles equity; it does not show operating or investing cash, so a statement of cash flows is still required.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-11", o: "a3a", type: "mc", marks: 2, diff: 1,
      stem: "Which statement shows how much cash a business spent on buying non-current assets in the year?",
      options: ["Statement of cash flows", "Statement of financial position", "Statement of profit or loss", "Statement of changes in equity"],
      answer: 0,
      wrong: { 1: "It shows the carrying amount of assets at the year end, not the cash spent.", 2: "It shows depreciation, not the cash paid for assets.", 3: "It shows changes in the owners' interest only." },
      why: "Cash paid for non-current assets is an investing cash outflow in the statement of cash flows.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-12", o: "a3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following cover a period rather than a single date?",
      options: ["Statement of financial position", "Statement of profit or loss", "Statement of cash flows", "A list of balances at the year end"],
      answer: [1, 2],
      wrong: { 0: "It shows assets, liabilities and equity at the reporting date.", 3: "A list of balances is taken at one date." },
      why: "The statement of profit or loss and the statement of cash flows report what happened during the period; the statement of financial position is a snapshot at its end.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-13", o: "a3a", type: "mc", marks: 2, diff: 2,
      stem: "Dunmore Ltd paid a dividend of $12,000 during the year. Which of the following shows how it is presented?",
      options: ["An expense in profit or loss and an operating cash outflow", "A deduction in the statement of changes in equity and a cash outflow", "A liability in the statement of financial position at the end of the year", "Other comprehensive income"],
      answer: 1,
      wrong: { 0: "Dividends are not expenses: they are distributions to owners.", 2: "The dividend has been paid, so nothing is owed at the year end.", 3: "Other comprehensive income is for gains such as revaluations, not payments to owners." },
      why: "A paid dividend reduces retained earnings in the statement of changes in equity, and the cash paid appears in the statement of cash flows.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-14", o: "a3a", type: "match", marks: 2, diff: 3,
      stem: "Is each item part of other comprehensive income?",
      rows: ["A gain on revaluing land", "Profit on the sale of goods", "Proceeds of a share issue", "Interest received on a deposit"],
      cols: ["Yes", "No"],
      answer: [0, 1, 1, 1],
      why: "A revaluation gain is other comprehensive income. Trading profit and interest received are in profit or loss; a share issue is a transaction with owners, not income at all.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-15", o: "a3a", type: "mc", marks: 2, diff: 1,
      stem: "Which part of a complete set of financial statements sets out the accounting policies the business has used?",
      options: ["Notes", "Statement of changes in equity", "Statement of financial position", "Statement of cash flows"],
      answer: 0,
      wrong: { 1: "It reconciles equity, not policies.", 2: "It gives the figures for assets, liabilities and equity, not policies.", 3: "It reports cash movements, not policies." },
      why: "The notes explain the accounting policies and give detail behind the figures in the main statements.",
      rev: ["solve", "fact"]
    },

    // a3b: the elements
    {
      id: "a3b-01", o: "a3b", type: "match", marks: 2, diff: 1,
      stem: "Classify each item in the financial statements of a shop.",
      rows: ["Goods held for resale", "A bank overdraft", "Rent paid for the year", "Commission earned on sales"],
      cols: ["Asset", "Liability", "Income", "Expense"],
      answer: [0, 1, 3, 2],
      why: "Inventory is a resource the shop controls (asset). An overdraft must be repaid (liability). Rent used up in the year reduces equity (expense). Commission earned increases equity (income).",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-02", o: "a3b", type: "mc", marks: 2, diff: 1,
      stem: "Equity is the ________ in the assets of a business after deducting all its liabilities. Which words correctly complete this sentence?",
      options: ["residual interest", "current market value", "cash balance", "total income"],
      answer: 0,
      wrong: { 1: "Equity is not a market value; it is measured from the recognised assets and liabilities.", 2: "Cash is one asset, not what is left after liabilities.", 3: "Income is one way equity grows, not equity itself." },
      why: "Equity is what is left of the assets once all liabilities are deducted: assets - liabilities = equity.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-03", o: "a3b", type: "mc", marks: 2, diff: 2,
      stem: "The balances of Cato Mills, a sole trader, are shown below. What is Cato's capital?",
      table: {
        caption: "Cato Mills at the year end",
        head: ["Item", "$"],
        rows: [["Premises", "60,000"], ["Delivery van", "14,000"], ["Inventory", "7,500"], ["Trade receivables", "3,500"], ["Bank loan", "25,000"], ["Trade payables", "6,800"], ["Bank overdraft", "1,200"]]
      },
      options: ["$54,400", "$118,000", "$52,000", "$77,000"],
      answer: 2,
      wrong: { 0: "The overdraft has been treated as an asset; it is money owed to the bank.", 1: "Liabilities have been added to assets instead of deducted.", 3: "The bank loan has been left out of liabilities." },
      why: "Assets = $60,000 + $14,000 + $7,500 + $3,500 = $85,000. Liabilities = $25,000 + $6,800 + $1,200 = $33,000. Capital = $85,000 - $33,000 = $52,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-04", o: "a3b", type: "num", marks: 2, diff: 2,
      stem: "Naya Petrova, a sole trader, had capital of $40,000 at the start of the year. During the year she paid in $5,000 of extra capital, the business made a profit of $18,500 and she took drawings of $12,000. What is her closing capital? Give your answer to the nearest $.",
      answer: { value: 51500, dp: 0, unit: "$" },
      steps: [
        "Closing capital = opening capital + capital introduced + profit - drawings.",
        "$40,000 + $5,000 = $45,000.",
        "$45,000 + $18,500 = $63,500.",
        "$63,500 - $12,000 = $51,500."
      ],
      why: "Capital increases with capital introduced and profit and decreases with drawings, which are distributions to the owner, not expenses.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-05", o: "a3b", type: "mc", marks: 2, diff: 3,
      stem: "Bram Kessel's net assets were $62,000 at the start of the year and $70,400 at the end. He took drawings of $9,600 and paid in capital of $3,000. What was his profit for the year?",
      options: ["$8,400", "$1,800", "$21,000", "$15,000"],
      answer: 3,
      wrong: { 0: "This is only the increase in net assets; drawings and capital introduced have been ignored.", 1: "Drawings have been deducted and capital introduced added: the signs are reversed.", 2: "Capital introduced has been added instead of deducted." },
      why: "Profit = increase in net assets + drawings - capital introduced = $8,400 + $9,600 - $3,000 = $15,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-06", o: "a3b", type: "match", marks: 2, diff: 2,
      stem: "A business buys inventory costing $2,000 on credit. What is the effect on each part of the accounting equation?",
      rows: ["Assets", "Liabilities", "Equity"],
      cols: ["Increase", "Decrease", "No change"],
      answer: [0, 0, 2],
      why: "Inventory (an asset) rises by $2,000 and trade payables (a liability) rise by $2,000. No income or expense arises, so equity does not change.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-07", o: "a3b", type: "mc", marks: 2, diff: 2,
      stem: "Lorne Ltd sells goods that cost $600 for $900 cash. What is the effect on its accounting equation?",
      options: ["Assets +$900, equity +$900", "Assets +$300, liabilities +$300", "Assets +$300, equity +$300", "Assets unchanged, equity +$300"],
      answer: 2,
      wrong: { 0: "The $600 of inventory given up has been left out.", 1: "The profit belongs to the owners; nothing is owed to anyone else.", 3: "Cash rises by $900 and inventory falls by $600, so assets rise by $300." },
      why: "Cash +$900 and inventory -$600 give a net rise in assets of $300. The $300 profit (income $900 less expense $600) increases equity.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-08", o: "a3b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are assets of Vesna Ltd?",
      options: ["Amounts owed by customers for goods delivered", "The expert knowledge of its chief engineer", "A machine it bought last year", "An order it plans to place with a supplier next month"],
      answer: [0, 2],
      wrong: { 1: "Vesna does not control its employees' knowledge: the engineer can leave.", 3: "A planned order is a future event; nothing has been received." },
      why: "Receivables and a machine are resources Vesna controls as a result of past events (a sale, a purchase).",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-09", o: "a3b", type: "mc", marks: 2, diff: 2,
      stem: "Hugo Brand, a sole trader, takes $500 from the business bank account to pay for a family holiday. How is this treated?",
      options: ["As an expense, reducing profit", "As capital introduced", "As a liability owed by the business to Hugo", "As drawings, reducing capital"],
      answer: 3,
      wrong: { 0: "Drawings are a distribution to the owner, not an expense of the business.", 1: "Capital introduced is money paid in by the owner, the opposite of this.", 2: "Hugo owes the business nothing in return; it is not a liability either way." },
      why: "Money the owner takes for private use is drawings: cash falls and capital falls by $500. Profit is unaffected.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-10", o: "a3b", type: "match", marks: 2, diff: 3,
      stem: "Does each transaction give rise to income for the business?",
      rows: ["The owner pays $10,000 of savings into the business", "Interest is earned on a business deposit account", "A bank loan of $20,000 is received", "Goods are sold to a customer on credit"],
      cols: ["Yes", "No"],
      answer: [1, 0, 1, 0],
      why: "Income increases equity other than by owners' contributions. Interest earned and a credit sale are income. Capital paid in is a contribution from the owner; a loan creates an equal liability, so equity does not rise.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-11", o: "a3b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is the accounting equation?",
      options: ["Assets = liabilities - equity", "Assets + liabilities = equity", "Assets = liabilities + equity", "Assets = equity - liabilities"],
      answer: 2,
      wrong: { 0: "Liabilities and equity are both claims on the assets, so they are added, not subtracted.", 1: "This would make equity larger than assets; liabilities are deducted from assets to give equity.", 3: "Equity is assets less liabilities, not the other way round." },
      why: "Assets are funded by liabilities (outsiders' claims) and equity (the owners' claim), so assets = liabilities + equity.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-12", o: "a3b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is a liability of Ferris Ltd at 31 December?",
      options: ["Electricity used in December, billed in January", "A board decision on 15 December to buy a new van in March", "Cash held in the company's bank account", "Share capital issued during the year"],
      answer: 0,
      wrong: { 1: "No past event has created an obligation; the decision can be changed.", 2: "Cash is an asset.", 3: "Share capital is part of equity, not a liability." },
      why: "Electricity already used is a past event that gives Ferris a present obligation to pay, so it is a liability (an accrual) at 31 December.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-13", o: "a3b", type: "match", marks: 2, diff: 2,
      stem: "A business repays $2,000 of a bank loan from its bank account. What is the effect on each part of the accounting equation?",
      rows: ["Assets", "Liabilities", "Equity"],
      cols: ["Increase", "Decrease", "No change"],
      answer: [1, 1, 2],
      why: "Cash (an asset) and the loan (a liability) both fall by $2,000. Repaying capital is not an expense, so equity does not change.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-14", o: "a3b", type: "mc", marks: 2, diff: 3,
      stem: "Consider these statements. 1: A dividend paid by a company is an expense. 2: Shares issued by a company for cash are income. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 3,
      wrong: { 0: "Statement 1 is wrong: a dividend is a distribution to owners.", 1: "Statement 2 is wrong: a share issue is a contribution from owners.", 2: "Both statements are wrong." },
      why: "Expenses exclude distributions to owners, and income excludes contributions from owners. Dividends and share issues change equity directly without passing through profit or loss.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-15", o: "a3b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following best describes an expense?",
      options: ["Any payment of cash made by the business during the accounting period", "A fall in assets or rise in liabilities that lowers equity, other than distributions to owners", "Any decrease in equity in the period, including the owner's drawings", "An increase in liabilities arising when the business borrows money from a bank"],
      answer: 1,
      wrong: { 0: "Buying an asset or repaying a loan uses cash but is not an expense.", 2: "Drawings reduce equity but are distributions to the owner, not expenses.", 3: "Borrowing raises assets and liabilities equally and does not reduce equity." },
      why: "An expense reduces equity through a fall in assets or a rise in liabilities, excluding amounts paid to owners such as drawings or dividends.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-16", o: "a3b", type: "mr", marks: 2, diff: 2,
      stem: "Which FOUR of these eight items are assets of Pennant Ltd at its year end?",
      options: [
        "Inventory held for sale",
        "A loan from its bank",
        "Amounts owed by customers for goods delivered",
        "The skill of its experienced workforce",
        "Rent paid in advance for next year",
        "An order from a customer for goods to be made next month",
        "A delivery van that it owns",
        "The share capital it has issued"
      ],
      answer: [0,2,4,6],
      wrong: { 1: "A bank loan is an obligation to pay out resources: a liability.", 3: "Pennant does not control its staff's skills, as employees can leave, so they are not its asset.", 5: "Neither side has done anything yet; an order alone gives no present right to economic benefits.", 7: "Share capital is equity, the owners' residual interest, not an asset." },
      why: "An asset is a present economic resource controlled by the entity as a result of past events. Inventory, receivables, a prepayment (a right to next year's use of the premises) and an owned van all qualify.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: []
};
