(window.ACCA_FA_DATA = window.ACCA_FA_DATA || {}).g1 = {
  lessons: {
    g1a: {
      cap: "Equation and entity",
      tldr: "The statement of financial position sets out assets = equity + liabilities for the business alone, in the layout IAS 1 requires.",
      icon: "scale",
      points: [
        { h: "The accounting equation", t: "**Assets = equity + liabilities.** Everything the business controls was paid for either by its owners (equity) or by people it owes (liabilities), so the two sides always agree." },
        { h: "Net assets equal equity", t: "Rearranged, **assets - liabilities = equity**. The owners' stake is whatever is left after every debt is settled, so net assets and equity are always the same figure." },
        { h: "Every transaction keeps it", t: "Double entry changes two items at once: buying inventory on credit raises assets and liabilities together; paying rent lowers cash and, through the expense, equity. The equation never breaks." },
        { h: "Business entity concept", t: "The business is accounted for **apart from its owner**. Only the business's own assets and debts appear; money the owner takes out is **drawings**, money paid in is **capital**." },
        { h: "IAS 1 sets the layout", t: "**IAS 1 Presentation of Financial Statements** names the statement, requires line items such as property, plant and equipment, inventories, receivables, cash, payables and tax, and requires comparative figures." },
        { h: "Current or non-current", t: "IAS 1 splits assets and liabilities into **current** (realised or settled within 12 months or the operating cycle, or held for trading) and **non-current**, unless a liquidity order gives more useful information." },
        { h: "Equity by entity", t: "A sole trader shows **capital**: opening capital + capital introduced + profit - drawings. A company shows **share capital, share premium, retained earnings** and other reserves such as a **revaluation surplus**." }
      ],
      visual: {
        kind: "compare", title: "Both sides of the equation",
        cols: ["Assets", "Equity", "Liabilities"],
        rows: [
          { h: "What it is", cells: ["Resources the business controls", "The owners' stake in the business", "Amounts the business owes others"] },
          { h: "Non-current", cells: ["Property, plant and equipment", "Not split by time", "Loan notes due after a year"] },
          { h: "Current", cells: ["Inventory, receivables, prepayments, cash", "Not split by time", "Payables, accruals, tax, overdraft"] },
          { h: "Sole trader", cells: ["Business assets only", "Capital, less drawings", "Business debts only"] },
          { h: "Company", cells: ["Business assets only", "Share capital, premium, reserves", "Business debts only"] }
        ]
      },
      terms: [
        { t: "Accounting equation", d: "Assets equal equity plus liabilities; put another way, net assets equal equity." },
        { t: "Business entity concept", d: "The business is treated as separate from its owners, so only its own transactions are recorded." },
        { t: "Net assets", d: "Total assets less total liabilities; always equal to equity." },
        { t: "IAS 1", d: "The standard that sets the content and layout of financial statements, including the statement of financial position." },
        { t: "Current asset", d: "An asset expected to be realised within 12 months or the normal operating cycle, held for trading, or cash." }
      ],
      example: {
        scenario: "Petrel Joinery, a sole trader, had capital of $48,000 on 1 January. At 31 December its assets total $91,500 and its liabilities $27,700. During the year the owner paid in $6,000 and took drawings of $15,000.",
        steps: [
          "Closing capital = net assets = $91,500 - $27,700 = $63,800.",
          "Capital changed by $63,800 - $48,000 = $15,800 in the year.",
          "Capital rises with profit and capital introduced and falls with drawings.",
          "Profit = $15,800 + drawings $15,000 - capital introduced $6,000 = $24,800."
        ],
        answer: "Petrel's profit for the year was $24,800, and its closing capital of $63,800 equals its net assets."
      },
      traps: [
        { wrong: "The owner's house can go in the business's assets.", right: "Under the business entity concept only the business's own assets are shown." },
        { wrong: "Drawings are an expense in profit or loss.", right: "They are a reduction of capital, shown in the statement of financial position." },
        { wrong: "Capital paid in by the owner is income.", right: "It increases equity directly; it is not revenue or profit." },
        { wrong: "Assets + liabilities = equity.", right: "Assets = equity + liabilities, so equity = assets - liabilities." },
        { wrong: "Title it 'for the year ended'.", right: "It shows one date: 'Statement of financial position as at 31 March 20X9'; a group's starts 'Consolidated'." }
      ],
      check: {
        q: "A business has assets of $70,000 and liabilities of $25,000. What is its equity?",
        options: ["$45,000", "$95,000", "$25,000"],
        answer: 0,
        why: "Equity = assets - liabilities = $70,000 - $25,000 = $45,000."
      }
    },
    g1b: {
      cap: "Preparing the SOFP",
      tldr: "Take the trial balance, make the year-end adjustments, then set out non-current and current assets, equity and liabilities.",
      icon: "layers",
      points: [
        { h: "Start from the trial balance", t: "Every balance goes either to the statement of profit or loss (income, expenses) or to the statement of financial position (assets, liabilities, capital, drawings)." },
        { h: "Adjust first", t: "Year-end adjustments change both statements: depreciation, accruals and prepayments, irrecoverable debts and the allowance, closing inventory, tax and, for a company, dividends." },
        { h: "Non-current assets", t: "Show property, plant and equipment at **cost or valuation less accumulated depreciation** to the year end, including this year's charge." },
        { h: "Current assets", t: "**Closing inventory** (lower of cost and net realisable value), **receivables less the closing allowance**, **prepayments** and **cash at bank**. An overdraft is not an asset." },
        { h: "Liabilities", t: "**Current:** payables, accruals, income tax owed, overdraft, the part of a loan due within 12 months. **Non-current:** loans and loan notes due after 12 months." },
        { h: "Equity: company", t: "Share capital and share premium, revaluation surplus, and **retained earnings = opening + profit for the year - dividends paid**. Dividends paid are not an expense." },
        { h: "Equity: sole trader", t: "**Closing capital = opening capital + capital introduced + profit - drawings**. Drawings include goods taken, recorded at cost: debit drawings, credit purchases. Closing capital must equal net assets." },
        { h: "Check it balances", t: "Total assets must equal equity plus liabilities. If not, an adjustment has been made on one side only." }
      ],
      visual: {
        kind: "flow", title: "From trial balance to SOFP",
        steps: [
          { h: "Trial balance", t: "Balances before the year-end adjustments" },
          { h: "Adjustments", t: "Depreciation, accruals, prepayments, allowance, inventory, tax" },
          { h: "Profit for the year", t: "Revenue less adjusted expenses and tax" },
          { h: "Equity", t: "Profit added; drawings or dividends taken off" },
          { h: "Assets and liabilities", t: "Classified as current or non-current" },
          { h: "Balance check", t: "Assets equal equity plus liabilities" }
        ]
      },
      terms: [
        { t: "Carrying amount", d: "Cost or valuation less accumulated depreciation: the figure shown for a non-current asset." },
        { t: "Prepayment", d: "An expense paid before the period it relates to: a current asset." },
        { t: "Accrual", d: "An expense of the period not yet paid or recorded: a current liability." },
        { t: "Retained earnings", d: "A company's accumulated profits less dividends paid, part of equity." },
        { t: "Net current assets", d: "Current assets less current liabilities." },
        { t: "Share premium", d: "The amount received for shares above their nominal value; share capital takes only the nominal value." }
      ],
      example: {
        scenario: "Brindle Ltd's adjusted balances: plant at cost $90,000, accumulated depreciation $30,000, inventory $12,000, receivables $15,000 with an allowance of $600, cash $4,000, payables $9,500, accrued expenses $700, income tax owed $5,200, loan notes repayable in six years $20,000, share capital $40,000.",
        steps: [
          "Non-current assets: plant $90,000 - $30,000 = $60,000.",
          "Current assets: $12,000 + ($15,000 - $600) + $4,000 = $30,400.",
          "Total assets = $60,000 + $30,400 = $90,400.",
          "Current liabilities: $9,500 + $700 + $5,200 = $15,400.",
          "Non-current liabilities: loan notes $20,000.",
          "Equity = $90,400 - $15,400 - $20,000 = $55,000, of which share capital $40,000.",
          "Retained earnings = $55,000 - $40,000 = $15,000."
        ],
        answer: "Total assets of $90,400 equal equity of $55,000 plus liabilities of $35,400."
      },
      traps: [
        { wrong: "Use the inventory figure in the trial balance.", right: "That is opening inventory; the statement shows the closing count." },
        { wrong: "Deduct the increase in the allowance from receivables.", right: "Deduct the whole closing allowance; the increase goes to profit or loss." },
        { wrong: "All of a loan is non-current.", right: "The part due within 12 months is a current liability." },
        { wrong: "Dividends paid are a company expense.", right: "They come out of retained earnings, not profit." },
        { wrong: "An overdraft is shown as negative cash in current assets.", right: "It is a current liability." },
        { wrong: "Add last year's tax under-provision to the liability.", right: "Once last year's tax is paid, the liability is this year's estimate; the under-provision goes in this year's charge." }
      ],
      check: {
        q: "Where does a prepayment of insurance appear in the statement of financial position?",
        options: ["Current liabilities", "Current assets", "Equity"],
        answer: 1,
        why: "Insurance paid in advance gives a future benefit, so it is a current asset."
      }
    }
  },
  questions: [
    // g1a: the accounting equation, IAS 1 and the business entity concept
    {
      id: "g1a-01", o: "g1a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is the accounting equation on which the statement of financial position is built?",
      options: ["Assets + liabilities = equity", "Equity + assets = liabilities", "Assets = equity + liabilities", "Liabilities = assets + equity"],
      answer: 2,
      wrong: { 0: "This adds liabilities to assets; equity is what is left after liabilities are taken away.", 1: "Liabilities are not the sum of assets and the owners' stake.", 3: "This reverses the equation: liabilities are part of what funds the assets." },
      why: "Every asset is funded by the owners (equity) or by others (liabilities), so assets = equity + liabilities.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1a-02", o: "g1a", type: "num", marks: 2, diff: 1,
      stem: "At its year end, Hollin Pottery, a sole trader, has total assets of $84,000 and total liabilities of $29,500. What is the owner's capital at the year end? Give your answer to the nearest $.",
      answer: { value: 54500, dp: 0, unit: "$" },
      steps: ["Capital = assets - liabilities.", "$84,000 - $29,500 = $54,500."],
      why: "Rearranging the accounting equation, equity (capital) equals net assets: total assets less total liabilities.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1a-03", o: "g1a", type: "match", marks: 2, diff: 2,
      stem: "Rowan Signs makes the transactions below. What does each do to the accounting equation?",
      rows: ["Buys inventory on credit", "The owner pays $5,000 of savings into the business bank account", "Pays the month's rent from the bank", "Buys a printer, paying by bank transfer"],
      cols: ["Assets and liabilities rise", "Assets and equity rise", "Assets and equity fall", "Total assets unchanged"],
      answer: [0, 1, 2, 3],
      why: "Credit purchases add inventory and a payable. Capital introduced adds cash and equity. Rent is an expense, cutting cash and profit. Buying a printer swaps cash for equipment.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1a-04", o: "g1a", type: "num", marks: 2, diff: 2,
      stem: "Dunmore Glass had capital of $40,000 at the start of the year and net assets of $52,300 at the end. During the year the owner paid in $5,000 and took drawings of $9,000. What was the profit for the year? Give your answer to the nearest $.",
      answer: { value: 16300, dp: 0, unit: "$" },
      steps: [
        "Closing capital = net assets = $52,300.",
        "Increase in capital = $52,300 - $40,000 = $12,300.",
        "Profit = $12,300 + drawings $9,000 - capital introduced $5,000 = $16,300."
      ],
      why: "Capital rises with profit and money paid in and falls with drawings, so profit is the change in net assets plus drawings less capital introduced.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1a-05", o: "g1a", type: "mc", marks: 2, diff: 1,
      stem: "Talia runs a bakery as a sole trader. She pays $2,000 for a family holiday from the bakery's bank account. How should the bakery record this?",
      options: ["Dr Holiday expense, Cr Bank", "Dr Drawings, Cr Bank", "Dr Bank, Cr Capital", "No entry: it is her own spending"],
      answer: 1,
      wrong: { 0: "The holiday is not a business expense, so it must not reduce profit.", 2: "Money left the business, so the bank is credited, not debited.", 3: "Business money was used, so the bank account must be credited." },
      why: "The business entity concept keeps the owner's spending out of the business's expenses. Business money taken for personal use is drawings, which reduce capital.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1a-06", o: "g1a", type: "mc", marks: 2, diff: 1,
      stem: "Which IFRS Accounting Standard sets out the line items and the current and non-current split of the statement of financial position?",
      options: ["IAS 2 Inventories", "IAS 16 Property, Plant and Equipment", "IAS 37 Provisions, Contingent Liabilities and Contingent Assets", "IAS 1 Presentation of Financial Statements"],
      answer: 3,
      wrong: { 0: "IAS 2 covers how inventory is measured, not the layout of the whole statement.", 1: "IAS 16 covers the recognition and depreciation of non-current assets.", 2: "IAS 37 covers provisions and contingencies." },
      why: "IAS 1 sets the content and structure of financial statements, including the minimum line items and the current and non-current classification.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1a-07", o: "g1a", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about IAS 1's rules for the statement of financial position true or false?",
      rows: ["Comparative figures for the previous period must be shown.", "Assets and liabilities are normally split into current and non-current.", "Assets may be offset against liabilities whenever the totals are similar.", "Inventories must be shown as a line item on the face of the statement."],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "IAS 1 requires comparatives, a current and non-current split (unless a liquidity order is more useful) and minimum line items including inventories. Offsetting is allowed only when a standard requires or permits it.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1a-08", o: "g1a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following follow from the business entity concept?",
      options: ["The owner's private car is left out of the business's assets", "Inventory is valued at the lower of cost and net realisable value", "Goods the owner takes for personal use are treated as drawings", "Expenses are matched with the period they relate to", "Assets are recorded at their original cost"],
      answer: [0, 2],
      wrong: { 1: "This is the inventory rule in IAS 2, applying prudence, not the entity concept.", 3: "This is the accruals concept.", 4: "This is historical cost accounting." },
      why: "The business entity concept separates the business from its owner: only business assets are recorded, and anything the owner takes is drawings.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1a-09", o: "g1a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about Fennick Ltd, a company. 1: A loan the main shareholder makes to Fennick Ltd is a liability of the company. 2: The shareholders' own houses are left out of Fennick Ltd's assets. Which are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: the shareholders' private property is not the company's.", 1: "Statement 1 is also correct: the company owes the loan back to the shareholder.", 3: "Both follow from the company being a separate entity." },
      why: "A company is an entity apart from its owners: money it borrows from a shareholder is owed back, a liability, and the owners' private assets are not its assets.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1a-10", o: "g1a", type: "num", marks: 2, diff: 2,
      stem: "Larkspur Ltd's statement of financial position shows total assets of $610,000, current liabilities of $74,000, non-current liabilities of $120,000 and share capital of $200,000. Its only other equity is reserves. What are its total reserves? Give your answer to the nearest $.",
      answer: { value: 216000, dp: 0, unit: "$" },
      steps: [
        "Equity = $610,000 - $74,000 - $120,000 = $416,000.",
        "Reserves = $416,000 - share capital $200,000 = $216,000."
      ],
      why: "Equity is net assets: total assets less all liabilities, current and non-current. Reserves are equity other than share capital.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1a-11", o: "g1a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT part of a limited company's equity?",
      options: ["Share premium", "Loan notes", "Revaluation surplus", "Retained earnings"],
      answer: 1,
      wrong: { 0: "Share premium is the amount shareholders paid above nominal value, part of equity.", 2: "A revaluation surplus is a reserve within equity.", 3: "Retained earnings are accumulated profits, part of equity." },
      why: "Loan notes are borrowings that must be repaid with interest: a liability, current or non-current, not the owners' stake.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1a-12", o: "g1a", type: "match", marks: 2, diff: 2,
      stem: "Using IAS 1's definitions, is each item at Quarrel Ltd's year end current or non-current?",
      rows: ["A bank loan repayable in full in nine months", "Inventory expected to be sold within the operating cycle", "Loan notes repayable in four years", "A machine used in production for eight years"],
      cols: ["Current", "Non-current"],
      answer: [0, 0, 1, 1],
      why: "Items realised or settled within 12 months or the normal operating cycle are current. Long-term borrowings and assets used over several years are non-current.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1a-13", o: "g1a", type: "mc", marks: 2, diff: 2,
      stem: "A credit customer of Ashby Tools pays the $3,000 it owes into Ashby's bank account. What is the effect on Ashby's accounting equation?",
      options: ["Assets rise by $3,000 and equity rises by $3,000", "Assets fall by $3,000 and liabilities fall by $3,000", "Assets rise by $3,000 and liabilities rise by $3,000", "Total assets are unchanged"],
      answer: 3,
      wrong: { 0: "The profit was recognised when the sale was made; collecting the debt adds no profit.", 1: "No liability is involved: Ashby is owed the money, it does not owe it.", 2: "Ashby takes on no debt by being paid." },
      why: "Cash rises by $3,000 and receivables fall by $3,000: one asset replaces another, so total assets and the equation are unchanged.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1a-14", o: "g1a", type: "mc", marks: 2, diff: 3,
      stem: "Cobb Fabrics, a sole trader, had net assets of $36,000 at the start of the year and $41,000 at the end. Profit for the year was $22,000 and there was no capital introduced. What were the drawings for the year?",
      options: ["$17,000", "$27,000", "$5,000", "$63,000"],
      answer: 0,
      wrong: { 1: "This adds the $5,000 rise in net assets to profit instead of taking it away.", 2: "This is the rise in net assets, not the drawings.", 3: "This adds profit to closing net assets without subtracting opening capital." },
      why: "Closing capital = opening capital + profit - drawings, so drawings = $36,000 + $22,000 - $41,000 = $17,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1a-15", o: "g1a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO transactions reduce the equity of Weir Pumps, a sole trader?",
      options: ["Paying a supplier for goods bought on credit last month", "The owner taking goods from inventory for personal use", "Taking out a five-year bank loan", "Writing off a debt owed by a customer who has disappeared", "Buying a delivery van on credit"],
      answer: [1, 3],
      wrong: { 0: "Cash and payables both fall; equity is untouched.", 2: "Cash and liabilities both rise; equity is untouched.", 4: "Non-current assets and payables both rise; equity is untouched." },
      why: "Goods taken by the owner are drawings, and an irrecoverable debt is an expense that lowers profit; both reduce capital.",
      rev: ['solve', 'fact']
    },
    // g1b: preparing the statement of financial position
    {
      id: "g1b-01", o: "g1b", type: "num", marks: 2, diff: 2,
      stem: "Kettering Supplies has these figures at its year end, after adjustments. What is its net current assets figure? Give your answer to the nearest $.",
      table: { caption: "Kettering Supplies: year-end balances", head: ["Item", "$"], rows: [["Inventory", "22,400"], ["Trade receivables (net)", "18,300"], ["Prepaid insurance", "900"], ["Bank overdraft", "4,200"], ["Trade payables", "15,600"], ["Accrued wages", "1,100"], ["Income tax payable", "6,000"]] },
      answer: { value: 14700, dp: 0, unit: "$" },
      steps: [
        "Current assets = $22,400 + $18,300 + $900 = $41,600.",
        "Current liabilities = $4,200 + $15,600 + $1,100 + $6,000 = $26,900.",
        "Net current assets = $41,600 - $26,900 = $14,700."
      ],
      why: "Net current assets are current assets less current liabilities. The overdraft is a current liability, not negative cash within current assets.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1b-02", o: "g1b", type: "mc", marks: 2, diff: 2,
      stem: "At 31 March 20X7 Morland Ltd owes $50,000 on a bank loan repaid in equal instalments of $10,000 each 31 December. How is the loan shown in the statement of financial position at 31 March 20X7?",
      options: ["Current liabilities $50,000", "Non-current liabilities $50,000", "Current liabilities $40,000, non-current $10,000", "Current liabilities $10,000, non-current $40,000"],
      answer: 3,
      wrong: { 0: "Only the instalment due within 12 months is current.", 1: "The instalment due on 31 December 20X7 falls within 12 months, so it is current.", 2: "The split is reversed: one instalment falls due within a year, four after it." },
      why: "The $10,000 due on 31 December 20X7 is within 12 months of the year end: a current liability. The remaining $40,000 is due later: non-current.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1b-03", o: "g1b", type: "num", marks: 2, diff: 2,
      stem: "Vane Engineering's machinery cost $180,000; accumulated depreciation at the start of the year was $54,000. Machinery is depreciated at 15% a year on the reducing balance and there were no additions or disposals. What is its carrying amount at the year end? Give your answer to the nearest $.",
      answer: { value: 107100, dp: 0, unit: "$" },
      steps: [
        "Carrying amount at the start = $180,000 - $54,000 = $126,000.",
        "Depreciation = 15% x $126,000 = $18,900.",
        "Carrying amount at the year end = $126,000 - $18,900 = $107,100."
      ],
      why: "Reducing balance depreciation is charged on the opening carrying amount, and the statement shows cost less all depreciation to the year end.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1b-04", o: "g1b", type: "match", marks: 2, diff: 1,
      stem: "Under which heading of Sorrel Ltd's statement of financial position does each item appear?",
      rows: ["Revaluation surplus", "Income tax owed for the year", "Rent paid in advance", "Delivery van"],
      cols: ["Non-current assets", "Current assets", "Equity", "Current liabilities"],
      answer: [2, 3, 1, 0],
      why: "A revaluation surplus is a reserve within equity. Tax owed is a current liability. Rent paid in advance is a prepayment, a current asset. A van used for years is a non-current asset.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1b-05", o: "g1b", type: "num", marks: 2, diff: 2,
      stem: "Bellamy Trading's trade receivables are $38,600 before a $600 debt is written off. The allowance for receivables is to be 3% of the remaining receivables. What figure for receivables appears in current assets? Give your answer to the nearest $.",
      answer: { value: 36860, dp: 0, unit: "$" },
      steps: [
        "Receivables after the write-off = $38,600 - $600 = $38,000.",
        "Allowance = 3% x $38,000 = $1,140.",
        "Net receivables = $38,000 - $1,140 = $36,860."
      ],
      why: "The irrecoverable debt is removed first; the allowance is then worked on what remains and the whole closing allowance is deducted.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1b-06", o: "g1b", type: "mc", marks: 2, diff: 2,
      stem: "Thorne Ltd's rent is $1,500 a month. In the year to 31 December 20X6 it paid $15,000 of rent. What appears in its statement of financial position at 31 December 20X6?",
      options: ["A prepayment of $3,000", "An accrual of $1,500", "An accrual of $3,000", "A prepayment of $15,000"],
      answer: 2,
      wrong: { 0: "Thorne paid less than the year's rent, so it owes money: an accrual, not a prepayment.", 1: "Two months are unpaid ($18,000 - $15,000 = $3,000), not one.", 3: "This is the amount paid, which is an expense, not an amount paid in advance." },
      why: "The year's rent is 12 x $1,500 = $18,000. Only $15,000 was paid, so $3,000 is owed at the year end: an accrual in current liabilities.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1b-07", o: "g1b", type: "num", marks: 2, diff: 1,
      stem: "Pickard Ltd had retained earnings of $64,000 at the start of the year. Its profit for the year was $28,500 and it paid dividends of $12,000. What is its retained earnings balance at the year end? Give your answer to the nearest $.",
      answer: { value: 80500, dp: 0, unit: "$" },
      steps: ["Retained earnings = $64,000 + $28,500 - $12,000 = $80,500."],
      why: "Profit for the year is added to retained earnings and dividends paid are taken from them; dividends are not an expense in profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1b-08", o: "g1b", type: "mc", marks: 2, diff: 2,
      stem: "Grafton Ltd issues 100,000 ordinary shares of $0.50 each at $1.20 a share, for cash. How does the issue change its equity?",
      options: ["Share capital +$120,000", "Share capital +$70,000, share premium +$50,000", "Share capital +$50,000, share premium +$70,000", "Share capital +$50,000, retained earnings +$70,000"],
      answer: 2,
      wrong: { 0: "Only the nominal value goes to share capital; the rest is share premium.", 1: "The amounts are swapped: nominal value is $0.50 a share, the premium $0.70.", 3: "The amount above nominal value goes to share premium, not retained earnings." },
      why: "Share capital = 100,000 x $0.50 = $50,000. Share premium = 100,000 x ($1.20 - $0.50) = $70,000. Cash rises by $120,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1b-09", o: "g1b", type: "num", marks: 2, diff: 2,
      stem: "Ines runs a print shop. Her capital at the start of the year was $31,000. During the year she paid in $5,000, took $14,200 in cash and took paper costing $800 for her own use. Profit for the year was $18,400. What is her capital at the year end? Give your answer to the nearest $.",
      answer: { value: 39400, dp: 0, unit: "$" },
      steps: [
        "Drawings = $14,200 + $800 = $15,000.",
        "Closing capital = $31,000 + $5,000 + $18,400 - $15,000 = $39,400."
      ],
      why: "Closing capital = opening capital + capital introduced + profit - drawings, and drawings include goods taken as well as cash.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1b-10", o: "g1b", type: "mc", marks: 2, diff: 3,
      stem: "Last year Crane Ltd provided $15,000 for income tax and later settled it by paying $16,200. Tax on this year's profit is estimated at $18,000. What income tax liability appears in this year's statement of financial position?",
      options: ["$19,200", "$18,000", "$16,800", "$1,200"],
      answer: 1,
      wrong: { 0: "This is this year's tax charge in profit or loss, including last year's under-provision.", 2: "This takes the under-provision off the estimate; last year's tax has already been paid.", 3: "This is only the under-provision, which was settled when the $16,200 was paid." },
      why: "Last year's tax is fully paid, so only this year's estimate of $18,000 is owed. The $1,200 under-provision is added to the charge in profit or loss, not to the liability.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1b-11", o: "g1b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are current liabilities of Garnet Ltd at its year end?",
      options: ["Electricity used in the last month but not yet billed", "Insurance paid for the first half of next year", "Loan notes repayable in five years", "A bank overdraft", "Share premium"],
      answer: [0, 3],
      wrong: { 1: "Insurance paid in advance is a prepayment, a current asset.", 2: "Loan notes due in five years are a non-current liability.", 4: "Share premium is part of equity." },
      why: "Unbilled electricity is an accrual owed within a year, and an overdraft is repayable on demand: both current liabilities.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1b-12", o: "g1b", type: "num", marks: 2, diff: 1,
      stem: "Heddon Ltd's balances at its year end include: share capital $120,000, share premium $30,000, revaluation surplus $25,000, retained earnings $88,000 and loan notes $50,000. What is its total equity? Give your answer to the nearest $.",
      answer: { value: 263000, dp: 0, unit: "$" },
      steps: [
        "Equity = $120,000 + $30,000 + $25,000 + $88,000 = $263,000.",
        "(Loan notes are a liability and are left out.)"
      ],
      why: "A company's equity is its share capital and reserves (share premium, revaluation surplus, retained earnings). Loan notes are borrowings.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1b-13", o: "g1b", type: "mc", marks: 2, diff: 2,
      stem: "Lomax Garden Centre counts three lines of inventory at its year end. At what total should inventory appear in its statement of financial position?",
      table: { caption: "Lomax Garden Centre: inventory at the year end", head: ["Line", "Cost $", "Net realisable value $"], rows: [["Ornaments", "4,000", "5,200"], ["Seed trays", "3,500", "2,900"], ["Compost", "2,700", "3,100"]] },
      options: ["$10,200", "$11,200", "$11,800", "$9,600"],
      answer: 3,
      wrong: { 0: "This uses cost for every line, ignoring that seed trays are worth less than they cost.", 1: "This uses net realisable value for every line, which overstates ornaments and compost.", 2: "This takes the higher of the two figures for each line." },
      why: "IAS 2 values each line at the lower of cost and net realisable value: $4,000 + $2,900 + $2,700 = $9,600.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1b-14", o: "g1b", type: "mc", marks: 2, diff: 2,
      stem: "Ellery Tiles prepared its statement of financial position, but total assets came to $1,800 more than equity plus liabilities. Which ONE error would explain exactly this difference?",
      options: ["A $1,800 accrual was charged in profit or loss but left out of current liabilities", "A $1,800 prepayment was deducted from expenses but left out of current assets", "Depreciation of $1,800 was charged in profit or loss and in accumulated depreciation", "A $1,800 payable was included in current liabilities twice"],
      answer: 0,
      wrong: { 1: "Leaving out a prepayment makes assets too low, not too high.", 2: "This is correct double entry and creates no difference.", 3: "Counting a payable twice makes liabilities too high, so the assets side would be short." },
      why: "Charging the accrual lowers profit and equity by $1,800; leaving it out of liabilities means nothing on that side replaces it, so equity plus liabilities is $1,800 short.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1b-15", o: "g1b", type: "num", marks: 2, diff: 3,
      stem: "Varga Ltd's adjusted balances at its year end: property, plant and equipment at cost $250,000; accumulated depreciation $92,000; inventory $31,000; net receivables $27,500; cash at bank $6,800; trade payables $24,300; income tax payable $9,400; 5% loan notes repayable in 20Y8 $60,000. What is Varga Ltd's total equity? Give your answer to the nearest $.",
      answer: { value: 129600, dp: 0, unit: "$" },
      steps: [
        "Non-current assets = $250,000 - $92,000 = $158,000.",
        "Current assets = $31,000 + $27,500 + $6,800 = $65,300.",
        "Total assets = $158,000 + $65,300 = $223,300.",
        "Liabilities = $24,300 + $9,400 + $60,000 = $93,700.",
        "Equity = $223,300 - $93,700 = $129,600."
      ],
      why: "Equity equals net assets: total assets (carrying amount of non-current assets plus current assets) less all liabilities, current and non-current.",
      rev: ['solve', 'fact']
    },
    {
      id: "g1b-16", o: "g1b", type: "mc", marks: 2, diff: 1,
      stem: "Ceri Lloyd is drafting the statement of financial position of Fforest Ltd, a company with no subsidiaries, at the end of its financial year on 31 March 20X9. She wants the heading of the statement to follow the usual form for published financial statements. Which heading is correct?",
      options: [
        "Statement of financial position as at 31 March 20X9",
        "Statement of financial position for the year ended 31 March 20X9",
        "Consolidated statement of financial position as at 31 March 20X9",
        "Statement of financial position for the period to 31 March 20X9"
      ],
      answer: 0,
      wrong: { 1: "The statement of financial position shows the position on one date, so it is 'as at', not 'for the year ended'.", 2: "Fforest has no subsidiaries, so its statements are not consolidated.", 3: "A statement of financial position does not cover a period; it is a snapshot at the reporting date." },
      why: "The statement of financial position shows assets, liabilities and equity at a single date, so its title says 'as at' the reporting date. Statements covering a period say 'for the year ended'.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: [
    {
      id: 'mtq-g1-01', area: 'g', o: ['g1b'],
      scenario: 'Halberd Components Ltd makes parts for farm machinery. Its trial balance at 31 December 20X6 is below. Still to be dealt with: (1) closing inventory was counted at $47,500; (2) plant and equipment is depreciated at 10% a year on cost, with no disposals in the year; (3) a customer owing $1,800 has gone into liquidation and the debt is to be written off, and the allowance for receivables is then to be 5% of the remaining receivables; (4) on 1 October 20X6 the company paid insurance of $4,800 for the year to 30 September 20X7, included in operating expenses; (5) an electricity bill of $2,150 for the last quarter of 20X6 has not been recorded; (6) the loan notes were issued on 1 July 20X6 and no interest has been paid or recorded; (7) income tax on the profit for the year is estimated at $26,500. The dividend was paid in cash during the year.',
      table: {
        caption: 'Halberd Components Ltd: trial balance at 31 December 20X6',
        head: ['Account', 'Debit $', 'Credit $'],
        rows: [
          ['Ordinary share capital ($0.50 shares)', '', '150,000'],
          ['Retained earnings at 1 January 20X6', '', '72,800'],
          ['8% loan notes (repayable 20Y4)', '', '80,000'],
          ['Plant and equipment at cost', '460,000', ''],
          ['Accumulated depreciation at 1 January 20X6', '', '108,000'],
          ['Inventory at 1 January 20X6', '42,000', ''],
          ['Trade receivables', '76,000', ''],
          ['Allowance for receivables at 1 January 20X6', '', '2,600'],
          ['Cash at bank', '14,300', ''],
          ['Trade payables', '', '39,500'],
          ['Revenue', '', '690,000'],
          ['Purchases', '418,000', ''],
          ['Operating expenses', '112,600', ''],
          ['Dividend paid', '20,000', '']
        ]
      },
      items: [
        {
          id: 'mtq-g1-01-1', type: 'num', marks: 2, diff: 1,
          stem: 'What is the carrying amount of plant and equipment in Halberd\'s statement of financial position at 31 December 20X6? Give your answer to the nearest $.',
          answer: { value: 306000, dp: 0, unit: '$' },
          steps: [
            'Depreciation for the year = 10% x $460,000 cost = $46,000.',
            'Accumulated depreciation at 31 December 20X6 = $108,000 + $46,000 = $154,000.',
            'Carrying amount = $460,000 - $154,000 = $306,000.'
          ],
          why: 'Straight-line depreciation is charged on cost, whatever has already been charged. The statement of financial position shows cost less all accumulated depreciation to date.',
          rev: ['solve', 'fact']
        },
        {
          id: 'mtq-g1-01-2', type: 'num', marks: 3, diff: 2,
          stem: 'What figure for trade receivables (net of the allowance) appears in current assets at 31 December 20X6? Give your answer to the nearest $.',
          answer: { value: 70490, dp: 0, unit: '$' },
          steps: [
            'Write off the irrecoverable debt: $76,000 - $1,800 = $74,200.',
            'Allowance needed = 5% x $74,200 = $3,710.',
            'Net receivables = $74,200 - $3,710 = $70,490.',
            '(The allowance rises by $3,710 - $2,600 = $1,110, an expense in profit or loss; it does not change the closing figure.)'
          ],
          why: 'The irrecoverable debt is removed from receivables first, and the allowance is worked on what is left. The closing allowance, not the year\'s increase, is deducted in the statement of financial position.',
          rev: ['solve', 'fact']
        },
        {
          id: 'mtq-g1-01-3', type: 'mc', marks: 2, diff: 2,
          stem: 'What is the total of current assets in Halberd\'s statement of financial position at 31 December 20X6?',
          options: ['$139,600', '$130,390', '$135,890', '$137,600'],
          answer: 2,
          wrong: {
            0: 'This writes off the debt but leaves out the allowance of $3,710.',
            1: 'This uses the opening inventory of $42,000 instead of the closing count of $47,500.',
            3: 'This works the 5% allowance on $76,000 and never writes off the $1,800 debt.'
          },
          why: 'Closing inventory $47,500 + net receivables $70,490 + insurance prepaid $3,600 (9/12 x $4,800) + cash $14,300 = $135,890.',
          rev: ['solve', 'fact']
        },
        {
          id: 'mtq-g1-01-4', type: 'num', marks: 2, diff: 2,
          stem: 'What is the total of current liabilities in Halberd\'s statement of financial position at 31 December 20X6? Give your answer to the nearest $.',
          answer: { value: 71350, dp: 0, unit: '$' },
          steps: [
            'Loan note interest accrued = $80,000 x 8% x 6/12 = $3,200.',
            'Accruals = electricity $2,150 + interest $3,200 = $5,350.',
            'Current liabilities = trade payables $39,500 + accruals $5,350 + income tax $26,500 = $71,350.',
            '(The loan notes are repayable in 20Y4, so they are a non-current liability.)'
          ],
          why: 'Expenses owed at the year end (accruals) and the tax due on the year\'s profit are current liabilities. Loan notes repayable more than a year ahead are non-current.',
          rev: ['solve', 'fact']
        },
        {
          id: 'mtq-g1-01-5', type: 'num', marks: 4, diff: 3,
          stem: 'What is Halberd\'s profit for the year ended 31 December 20X6, after tax? Give your answer to the nearest $.',
          answer: { value: 87740, dp: 0, unit: '$' },
          steps: [
            'Cost of sales = $42,000 + $418,000 - $47,500 = $412,500.',
            'Gross profit = $690,000 - $412,500 = $277,500.',
            'Operating expenses = $112,600 - insurance prepaid $3,600 + electricity accrued $2,150 = $111,150.',
            'Irrecoverable debts expense = write-off $1,800 + allowance increase $1,110 = $2,910.',
            'Profit before tax = $277,500 - $111,150 - depreciation $46,000 - $2,910 - finance cost $3,200 = $114,240.',
            'Profit for the year = $114,240 - tax $26,500 = $87,740.'
          ],
          why: 'Every year-end adjustment changes profit: closing inventory lowers cost of sales, the prepayment lowers expenses, and the accrual, depreciation, irrecoverable debts, interest and tax are charged. The dividend is not an expense.',
          rev: ['solve', 'fact']
        },
        {
          id: 'mtq-g1-01-6', type: 'mc', marks: 2, diff: 2,
          stem: 'What is Halberd\'s retained earnings balance at 31 December 20X6?',
          options: ['$160,540', '$140,540', '$67,740', '$167,040'],
          answer: 1,
          wrong: {
            0: 'This leaves out the $20,000 dividend, which is taken from retained earnings.',
            2: 'This leaves out the opening retained earnings of $72,800.',
            3: 'This adds profit before tax; the $26,500 tax charge must come off first.'
          },
          why: 'Closing retained earnings = opening $72,800 + profit for the year $87,740 - dividend paid $20,000 = $140,540. Dividends go through the statement of changes in equity, not profit or loss.',
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: 'mtq-g1-02', area: 'g', o: ['g1a', 'g1b'],
      scenario: 'Odile Marsh runs a flower shop as a sole trader. Her trial balance at 30 June 20X7 is below. Still to be dealt with: (1) closing inventory was counted at $10,650; (2) during the year Odile took flowers costing $600 home for her own use, and nothing has been recorded; (3) the van is depreciated at 25% a year on the reducing balance and the fixtures at 10% a year on cost; (4) rent is $2,400 a quarter and by 30 June 20X7 had been paid up to 30 September 20X7, all within expenses; (5) an electricity bill of $870 for the three months to 31 July 20X7 arrived after the year end and has not been recorded; (6) a debt of $450 is to be written off, and the allowance for receivables is then to be 6% of the remaining receivables.',
      table: {
        caption: 'Odile Marsh: trial balance at 30 June 20X7',
        head: ['Account', 'Debit $', 'Credit $'],
        rows: [
          ['Capital at 1 July 20X6', '', '24,710'],
          ['Drawings', '24,000', ''],
          ['Van at cost', '36,000', ''],
          ['Van: accumulated depreciation at 1 July 20X6', '', '12,600'],
          ['Fixtures at cost', '22,000', ''],
          ['Fixtures: accumulated depreciation at 1 July 20X6', '', '6,400'],
          ['Inventory at 1 July 20X6', '9,200', ''],
          ['Trade receivables', '7,450', ''],
          ['Allowance for receivables at 1 July 20X6', '', '520'],
          ['Bank overdraft', '', '3,180'],
          ['Trade payables', '', '8,940'],
          ['Sales', '', '186,000'],
          ['Purchases', '92,400', ''],
          ['Expenses', '51,300', '']
        ]
      },
      items: [
        {
          id: 'mtq-g1-02-1', type: 'match', marks: 2, diff: 1,
          stem: 'Which entries record the flowers Odile took for her own use? Give each account its entry.',
          rows: ['Drawings', 'Purchases', 'Inventory', 'Sales'],
          cols: ['Debit', 'Credit', 'No entry'],
          answer: [0, 1, 2, 2],
          why: 'The business entity concept keeps the business apart from its owner, so goods she takes are drawings: debit drawings and credit purchases at cost, $600. No sale has been made, and the closing count already excludes them.',
          rev: ['solve', 'fact']
        },
        {
          id: 'mtq-g1-02-2', type: 'mc', marks: 2, diff: 2,
          stem: 'What is the total carrying amount of Odile\'s non-current assets at 30 June 20X7?',
          options: ['$27,800', '$33,150', '$39,000', '$30,950'],
          answer: 3,
          wrong: {
            0: 'This works the van\'s 25% on cost ($9,000) instead of on its carrying amount.',
            1: 'This leaves out the fixtures\' depreciation of $2,200 for the year.',
            2: 'This deducts only the opening accumulated depreciation, with no charge for the year.'
          },
          why: 'Van: ($36,000 - $12,600) x 25% = $5,850, leaving $17,550. Fixtures: 10% x $22,000 = $2,200, leaving $22,000 - $8,600 = $13,400. Total $17,550 + $13,400 = $30,950.',
          rev: ['solve', 'fact']
        },
        {
          id: 'mtq-g1-02-3', type: 'num', marks: 3, diff: 2,
          stem: 'What is the total of current assets in Odile\'s statement of financial position at 30 June 20X7? Give your answer to the nearest $.',
          answer: { value: 19630, dp: 0, unit: '$' },
          steps: [
            'Receivables after the write-off = $7,450 - $450 = $7,000.',
            'Allowance = 6% x $7,000 = $420, so net receivables = $7,000 - $420 = $6,580.',
            'Rent prepaid = one quarter (July to September 20X7) = $2,400.',
            'Current assets = inventory $10,650 + receivables $6,580 + prepayment $2,400 = $19,630.',
            '(The bank account is overdrawn, so it is a current liability, not an asset.)'
          ],
          why: 'Current assets are closing inventory, receivables net of the closing allowance and amounts paid in advance. An overdraft is money owed to the bank and sits in current liabilities.',
          rev: ['solve', 'fact']
        },
        {
          id: 'mtq-g1-02-4', type: 'num', marks: 2, diff: 2,
          stem: 'What is the total of current liabilities in Odile\'s statement of financial position at 30 June 20X7? Give your answer to the nearest $.',
          answer: { value: 12700, dp: 0, unit: '$' },
          steps: [
            'Electricity accrued = $870 x 2/3 (May and June) = $580.',
            'Current liabilities = bank overdraft $3,180 + trade payables $8,940 + accrual $580 = $12,700.'
          ],
          why: 'Only the two months of the bill that fall in the year are accrued. The overdraft, payables and the accrual are all owed within a year.',
          rev: ['solve', 'fact']
        },
        {
          id: 'mtq-g1-02-5', type: 'num', marks: 4, diff: 3,
          stem: 'What is Odile\'s profit for the year ended 30 June 20X7? Give your answer to the nearest $.',
          answer: { value: 37770, dp: 0, unit: '$' },
          steps: [
            'Cost of sales = $9,200 + ($92,400 - $600 goods taken) - $10,650 = $90,350.',
            'Gross profit = $186,000 - $90,350 = $95,650.',
            'Expenses = $51,300 - rent prepaid $2,400 + electricity accrued $580 = $49,480.',
            'Depreciation = van $5,850 + fixtures $2,200 = $8,050.',
            'Irrecoverable debts = write-off $450 - allowance decrease $100 ($520 to $420) = $350.',
            'Profit = $95,650 - $49,480 - $8,050 - $350 = $37,770.'
          ],
          why: 'Goods taken by the owner are removed from purchases, which raises profit. The allowance falls from $520 to $420, and that $100 decrease is credited against the irrecoverable debts expense.',
          rev: ['solve', 'fact']
        },
        {
          id: 'mtq-g1-02-6', type: 'mc', marks: 2, diff: 2,
          stem: 'What is Odile\'s capital at 30 June 20X7?',
          options: ['$37,880', '$38,480', '$13,170', '$87,080'],
          answer: 0,
          wrong: {
            1: 'This deducts only the $24,000 of cash drawings and misses the $600 of goods taken.',
            2: 'This leaves out the opening capital of $24,710.',
            3: 'This adds drawings to capital; drawings reduce what the business owes the owner.'
          },
          why: 'Closing capital = opening capital $24,710 + profit $37,770 - drawings ($24,000 + $600) = $37,880, which equals net assets: $30,950 + $19,630 - $12,700.',
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: 'mtq-g1-03', area: 'g', o: ['g1a', 'g1b', 'g2a'],
      scenario: 'Tobias Wren runs a bicycle shop as a sole trader. His trial balance at 31 December 20X7 is below, in $\'000. Still to be dealt with: (1) closing inventory was counted at $61,000; (2) during the year, before the count, Tobias took goods costing $4,000 for his own use, and nothing has been recorded; (3) fixtures and fittings are depreciated at 10% a year on cost; (4) a debt of $5,000 is to be written off, and the allowance for receivables is then to be 5% of the remaining receivables; (5) rent is $2,000 a month, and the rent account includes $6,000 paid for January to March 20X8; (6) an electricity bill of $3,000 for October to December 20X7 has not been recorded in other expenses; (7) the bank loan was taken out on 1 July 20X7 at 8% a year; no interest has been paid or recorded, and the loan is repaid in five equal instalments of $10,000 on 30 June each year, the first on 30 June 20X8.',
      table: {
        caption: 'Tobias Wren: trial balance at 31 December 20X7 ($\'000)',
        head: ['Account', 'Debit $\'000', 'Credit $\'000'],
        rows: [
          ['Capital at 1 January 20X7', '', 74],
          ['Drawings', 38, ''],
          ['Fixtures and fittings at cost', 160, ''],
          ['Fixtures and fittings: accumulated depreciation at 1 January 20X7', '', 60],
          ['Inventory at 1 January 20X7', 54, ''],
          ['Trade receivables', 45, ''],
          ['Allowance for receivables at 1 January 20X7', '', 3],
          ['Cash at bank', 17, ''],
          ['Trade payables', '', 36],
          ['8% bank loan', '', 50],
          ['Sales', '', 460],
          ['Purchases', 268, ''],
          ['Rent', 30, ''],
          ['Other expenses', 71, '']
        ]
      },
      items: [
        {
          id: 'mtq-g1-03-1', type: 'fill', marks: 6, diff: 2, unit: "$'000",
          stem: 'Tobias\'s profit for the year ended 31 December 20X7, after all the adjustments, is $83,000. Complete his statement of financial position at 31 December 20X7.',
          lines: [
            { t: 'Non-current assets', head: true },
            { t: 'Fixtures and fittings: carrying amount', gap: { value: 84, dp: 0 } },
            { t: 'Current assets', head: true },
            { t: 'Inventory', gap: { value: 61, dp: 0 } },
            { t: 'Trade receivables, net of the allowance', gap: { value: 38, dp: 0 } },
            { t: 'Prepayment', gap: { value: 6, dp: 0 } },
            { t: 'Cash at bank', v: 17 },
            { t: 'Total current assets', gap: { value: 122, dp: 0 }, total: true },
            { t: 'Total assets', gap: { value: 206, dp: 0 }, total: true },
            { t: 'Capital', head: true },
            { t: 'Capital at 1 January 20X7', v: 74 },
            { t: 'Profit for the year', v: 83 },
            { t: 'Drawings (deduct)', gap: { value: 42, dp: 0 } },
            { t: 'Capital at 31 December 20X7', gap: { value: 115, dp: 0 }, total: true },
            { t: 'Non-current liabilities', head: true },
            { t: 'Bank loan', gap: { value: 40, dp: 0 } },
            { t: 'Current liabilities', head: true },
            { t: 'Trade payables', v: 36 },
            { t: 'Accruals', gap: { value: 5, dp: 0 } },
            { t: 'Bank loan', gap: { value: 10, dp: 0 } },
            { t: 'Total current liabilities', gap: { value: 51, dp: 0 }, total: true },
            { t: 'Total capital and liabilities', gap: { value: 206, dp: 0 }, total: true }
          ],
          steps: [
            'All figures in $\'000.',
            'Fixtures = $160 - ($60 + 10% x $160 = $16) = $84.',
            'Receivables = $45 - $5 written off = $40, less allowance 5% x $40 = $2: $38.',
            'Prepayment = rent for January to March 20X8 = $6.',
            'Current assets = $61 + $38 + $6 + $17 = $122; total assets = $84 + $122 = $206.',
            'Drawings = $38 + goods taken $4 = $42; closing capital = $74 + $83 - $42 = $115.',
            'Bank loan: the $10 instalment due on 30 June 20X8 is current; the other $40 is non-current.',
            'Accruals = electricity $3 + loan interest ($50 x 8% x 6/12) $2 = $5.',
            'Current liabilities = $36 + $5 + $10 = $51; total capital and liabilities = $115 + $40 + $51 = $206.'
          ],
          why: 'Goods the owner takes are drawings. A loan repaid in instalments is split: what falls due within twelve months is current, the rest non-current. The closing allowance is deducted from receivables, and the statement balances because capital equals net assets.',
          rev: ['solve', 'fact']
        },
        {
          id: 'mtq-g1-03-2', type: 'match', marks: 4, diff: 2,
          stem: 'Is each of these items shown in current liabilities in Tobias\'s statement of financial position at 31 December 20X7?',
          rows: [
            'The amount owed to trade suppliers',
            'The unrecorded electricity bill for October to December 20X7',
            'The loan instalment due on 30 June 20X8',
            'The loan instalments due after 31 December 20X8',
            'The rent paid for January to March 20X8',
            'The loan interest owed for July to December 20X7',
            'The allowance for receivables',
            'The cash at bank of $17,000'
          ],
          cols: ['Yes', 'No'],
          answer: [0, 0, 0, 1, 1, 0, 1, 1],
          why: 'Current liabilities are amounts owed and due within twelve months: payables, accruals for electricity and interest, and the next loan instalment. Later instalments are non-current, prepaid rent and cash are current assets, and the allowance is deducted from receivables.',
          rev: ['solve', 'fact']
        },
        {
          id: 'mtq-g1-03-3', type: 'fill', marks: 5, diff: 2, unit: "$'000",
          stem: 'Complete these lines of Tobias\'s statement of profit or loss for the year ended 31 December 20X7.',
          lines: [
            { t: 'Sales', v: 460 },
            { t: 'Cost of sales', head: true },
            { t: 'Opening inventory', v: 54 },
            { t: 'Purchases, after the goods taken for own use', gap: { value: 264, dp: 0 } },
            { t: 'Closing inventory ($61,000)', gap: { choose: ['Add', 'Deduct'], answer: 1 } },
            { t: 'Cost of sales', gap: { value: 257, dp: 0 }, total: true },
            { t: 'Gross profit', gap: { value: 203, dp: 0 }, total: true },
            { t: 'Expenses', head: true },
            { t: 'Rent', gap: { value: 24, dp: 0 } },
            { t: 'Other expenses', gap: { value: 74, dp: 0 } },
            { t: 'Depreciation of fixtures and fittings', gap: { value: 16, dp: 0 } },
            { t: 'Irrecoverable debts, including the change in the allowance', gap: { value: 4, dp: 0 } },
            { t: 'Loan interest', gap: { value: 2, dp: 0 } }
          ],
          steps: [
            'All figures in $\'000.',
            'Purchases = $268 - $4 goods taken = $264.',
            'Cost of sales = $54 + $264 - $61 = $257; gross profit = $460 - $257 = $203.',
            'Rent = 12 x $2 = $24 ($30 paid less $6 prepaid).',
            'Other expenses = $71 + $3 electricity accrued = $74.',
            'Depreciation = 10% x $160 = $16.',
            'Irrecoverable debts = $5 written off - allowance decrease ($3 to $2) $1 = $4.',
            'Loan interest = $50 x 8% x 6/12 = $2.'
          ],
          why: 'Under the accruals concept each expense is the cost of the year: prepaid rent comes out, the unpaid bill and interest go in. A fall in the allowance is credited against the irrecoverable debts expense. Goods taken by the owner leave purchases, not sales.',
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
