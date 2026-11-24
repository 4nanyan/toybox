// ACCA FA part D7: Accruals, prepayments, accrued and deferred income. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FA_DATA = window.ACCA_FA_DATA || {}).d7 = {
  lessons: {
    d7a: {
      cap: "Matching the period",
      tldr: "Expenses and income belong to the period they relate to, not the one in which cash moves; four year-end adjustments make that so.",
      icon: "cycle",
      points: [
        { h: "The accruals concept", t: "Income is recognised when it is **earned** and expenses when they are **incurred**, not when cash is received or paid. Profit then compares a period's income with the costs of earning it." },
        { h: "Cash timing differs", t: "Bills often arrive after the period (electricity in arrears) or are paid before it (rent or insurance in advance). Customers may pay early or late. Year-end adjustments fix the difference." },
        { h: "Accrued expense", t: "An **accrual**: an expense **used but not yet paid** at the year end, such as December's phone calls billed in January. It adds to the expense and is a **current liability**." },
        { h: "Prepaid expense", t: "A **prepayment**: an expense **paid for a later period**, such as insurance paid in November for the next twelve months. It reduces this year's expense and is a **current asset**." },
        { h: "Accrued income", t: "Income **earned but not yet received**, such as interest on a deposit paid after the year end. It adds to income and is a **current asset**." },
        { h: "Deferred income", t: "Income **received before it is earned**, such as rent or subscriptions received in advance. It is taken out of this year's income and is a **current liability**: the business still owes the service." },
        { h: "Which way?", t: "Ask two questions: is it an **expense or income**, and did the cash move **before or after** the period it relates to? The answers give one of the four adjustments." }
      ],
      visual: {
        kind: "compare", title: "The four year-end adjustments",
        cols: ["Cash moved", "Year's figure", "Year-end balance"],
        rows: [
          { h: "Accrued expense", cells: ["Later: paid after year end", "Expense up", "Current liability"] },
          { h: "Prepaid expense", cells: ["Earlier: paid in advance", "Expense down", "Current asset"] },
          { h: "Accrued income", cells: ["Later: received after year end", "Income up", "Current asset"] },
          { h: "Deferred income", cells: ["Earlier: received in advance", "Income down", "Current liability"] }
        ]
      },
      terms: [
        { t: "Accruals concept", d: "Income and expenses are recognised in the period in which they are earned or incurred, whenever cash moves." },
        { t: "Accrual (accrued expense)", d: "An expense incurred in the period but not paid by its end; a current liability." },
        { t: "Prepayment", d: "An expense paid in the period that relates to a later period; a current asset." },
        { t: "Accrued income", d: "Income earned in the period but not received by its end; a current asset." },
        { t: "Deferred income", d: "Income received in the period that relates to a later period; a current liability." }
      ],
      example: {
        scenario: "Fairlie Kayaks' year ends 31 December. At that date: December's electricity is unbilled; next year's boat insurance was paid on 20 December; a hirer owes December's mooring fee to Fairlie; a club has paid in December for kayak lessons in March.",
        steps: [
          "Electricity used but not paid: an expense, cash later: accrued expense (liability).",
          "Insurance paid for next year: an expense, cash earlier: prepayment (asset).",
          "Mooring fee earned but not received: income, cash later: accrued income (asset).",
          "Lesson fees received for March: income, cash earlier: deferred income (liability)."
        ],
        answer: "One of each: an accrual, a prepayment, accrued income and deferred income, so this year's profit shows only this year's income and expenses."
      },
      traps: [
        { wrong: "An expense belongs to the year it is paid.", right: "It belongs to the year in which it is incurred." },
        { wrong: "Cash received from a customer is always this year's income.", right: "If the service is next year, it is deferred income." },
        { wrong: "Deferred income is an asset because cash came in.", right: "The cash is an asset; the duty to supply the service is a liability." },
        { wrong: "Accrued income is income received in advance.", right: "It is income earned but not yet received." }
      ],
      check: {
        q: "Rent of a shop for January is paid on 28 December, the last month of the year. What is it at the year end?",
        options: ["An accrual", "A prepayment", "Accrued income"],
        answer: 1,
        why: "An expense paid before the period it relates to is a prepayment, shown as a current asset."
      }
    },
    d7b: {
      cap: "Working them out",
      tldr: "Time-apportion each bill or receipt to the months it covers; the year-end part outside the year is the accrual, prepayment or deferral.",
      icon: "coins",
      points: [
        { h: "Count the months", t: "Find the period a bill or receipt covers, then split it by months: the part **inside** the year is this year's expense or income, the part **outside** is the year-end adjustment." },
        { h: "Accrual", t: "Accrual = the cost of the months **already used** but not yet billed or paid. A quarterly bill for December to February received in March gives an accrual of 1/3 of it at 31 December." },
        { h: "Prepayment", t: "Prepayment = the part of a payment covering months **after** the year end. $12,000 of rent paid on 1 March for a year gives a prepayment of 2/12 x $12,000 = $2,000 at 31 December." },
        { h: "Interest and rent receivable", t: "Accrued income = the months earned and not received: interest on $40,000 at 6% a year, paid each 30 June, gives $40,000 x 6% x 6/12 = $1,200 at 31 December." },
        { h: "Expense for the year", t: "Charge = cash paid + **closing accrual** - **opening accrual** + **opening prepayment** - **closing prepayment**." },
        { h: "Income for the year", t: "Income = cash received + **closing accrued income** - **opening accrued income** + **opening deferred income** - **closing deferred income**." },
        { h: "Price changes", t: "If a rate changes during the year, split the year at the change and price each part at its own rate." }
      ],
      visual: {
        kind: "flow", title: "From cash paid to the year's expense",
        steps: [
          { h: "Cash paid in the year", t: "From the cash book" },
          { h: "Less opening accrual", t: "Last year's cost, paid this year" },
          { h: "Add opening prepayment", t: "Paid last year, used this year" },
          { h: "Add closing accrual", t: "Used this year, paid next year" },
          { h: "Less closing prepayment", t: "Paid this year, used next year" },
          { h: "Expense for the year", t: "To profit or loss" }
        ]
      },
      terms: [
        { t: "Time-apportion", d: "Split an amount between periods in proportion to the months (or days) of each." },
        { t: "In arrears", d: "Paid or received after the period it covers." },
        { t: "In advance", d: "Paid or received before the period it covers." },
        { t: "Opening balance", d: "An accrual, prepayment or deferral brought forward from the end of the previous year." }
      ],
      example: {
        scenario: "Alloway Print's year ends 31 December 20X5. It pays rent once a year in advance on 1 July: $8,400 on 1 July 20X4 and $9,600 on 1 July 20X5.",
        steps: [
          "January to June 20X5 is covered by the 20X4 payment: 6/12 x $8,400 = $4,200 (the opening prepayment).",
          "July to December 20X5 is covered by the 20X5 payment: 6/12 x $9,600 = $4,800.",
          "Rent expense for 20X5 = $4,200 + $4,800 = $9,000.",
          "Closing prepayment: January to June 20X6 = 6/12 x $9,600 = $4,800.",
          "Check: cash paid $9,600 + opening prepayment $4,200 - closing prepayment $4,800 = $9,000."
        ],
        answer: "The rent expense for 20X5 is $9,000, with a prepayment of $4,800 at 31 December 20X5."
      },
      traps: [
        { wrong: "The year's expense is what was paid.", right: "Add and deduct the opening and closing accruals and prepayments." },
        { wrong: "A bill received after the year end needs no accrual.", right: "Accrue the part covering months inside the year." },
        { wrong: "Opening and closing prepayments have the same effect.", right: "An opening prepayment adds to the expense; a closing one reduces it." },
        { wrong: "Use the new rate for the whole year.", right: "Split the year at the date the rate changed." }
      ],
      check: {
        q: "Insurance of $1,200 for 12 months is paid on 1 July; the year ends 31 December. What is the prepayment?",
        options: ["$600", "$1,200", "$300"],
        answer: 0,
        why: "January to June of next year, 6 months, is prepaid: 6/12 x $1,200 = $600."
      }
    },
    d7c: {
      cap: "Journals and ledgers",
      tldr: "Each adjustment is a year-end journal between an expense or income account and an asset or liability, reversed on day one of the next year.",
      icon: "book",
      points: [
        { h: "Accrual", t: "**Dr Expense, Cr Accruals** (a current liability). The expense rises to cover what was used." },
        { h: "Prepayment", t: "**Dr Prepayments** (a current asset), **Cr Expense**. The expense falls by the part that belongs to next year." },
        { h: "Accrued income", t: "**Dr Accrued income** (a current asset, often within receivables), **Cr Income**. Income rises to what was earned." },
        { h: "Deferred income", t: "**Dr Income, Cr Deferred income** (a current liability). Income falls by the part not yet earned." },
        { h: "Reversal", t: "On the first day of the new year each entry is **reversed**: Dr Accruals, Cr Expense for an accrual. When the bill is then paid in full, only the new year's share stays as an expense." },
        { h: "In a ledger account", t: "Without separate accounts, the adjustment is the **balance carried down** in the expense or income account: an accrual is a credit balance brought down, a prepayment a debit balance brought down." },
        { h: "Balancing the account", t: "Enter the balance b/d, the cash, and the closing balance c/d; the figure that balances the account is the amount **transferred to profit or loss**." }
      ],
      visual: {
        kind: "compare", title: "Year-end journals",
        cols: ["Debit", "Credit", "Reversed next year by"],
        rows: [
          { h: "Accrued expense", cells: ["Expense", "Accruals", "Dr Accruals, Cr Expense"] },
          { h: "Prepaid expense", cells: ["Prepayments", "Expense", "Dr Expense, Cr Prepayments"] },
          { h: "Accrued income", cells: ["Accrued income", "Income", "Dr Income, Cr Accrued income"] },
          { h: "Deferred income", cells: ["Income", "Deferred income", "Dr Deferred income, Cr Income"] }
        ]
      },
      terms: [
        { t: "Reversing entry", d: "A journal on the first day of a period that undoes a year-end adjustment, so later cash entries fall into the right period." },
        { t: "Balance c/d", d: "Balance carried down: the figure entered to make an account's two sides agree at the period end." },
        { t: "Balance b/d", d: "Balance brought down: the same figure entered on the opposite side to open the next period." },
        { t: "Transfer to profit or loss", d: "The year's expense or income moved from its ledger account to the profit or loss account." }
      ],
      example: {
        scenario: "Insurance account of Dalmore Ltd, year ended 31 December 20X5: prepayment brought down at 1 January $450; paid on 1 May $3,000 for the year to 30 April 20X6.",
        steps: [
          "Debit side: Balance b/d $450 (the opening prepayment) and Bank $3,000.",
          "Closing prepayment: January to April 20X6 = 4/12 x $3,000 = $1,000, entered as Balance c/d on the credit side.",
          "Transfer to profit or loss = $450 + $3,000 - $1,000 = $2,450, also on the credit side.",
          "Both sides now total $3,450.",
          "On 1 January 20X6, the $1,000 is brought down on the debit side: an asset, the prepayment."
        ],
        answer: "Insurance expense for 20X5 is $2,450, and a $1,000 debit balance (prepayment) is carried into 20X6."
      },
      traps: [
        { wrong: "An accrual is Dr Accruals, Cr Expense.", right: "That is its reversal; the year-end accrual is Dr Expense, Cr Accruals." },
        { wrong: "Reversals are made before the year-end accounts are drawn up.", right: "They are made on the first day of the next period." },
        { wrong: "A prepayment carried down is a credit balance.", right: "It is entered c/d on the credit side and brought down as a debit balance: an asset." },
        { wrong: "Accrued income is credited to a liability.", right: "It is debited to an asset; the credit goes to income." }
      ],
      check: {
        q: "Which journal records an accrual for electricity at the year end?",
        options: ["Dr Accruals, Cr Electricity expense", "Dr Electricity expense, Cr Accruals", "Dr Prepayments, Cr Electricity expense"],
        answer: 1,
        why: "The expense rises (debit) and a liability for the unpaid cost is recorded (credit Accruals)."
      }
    },
    d7d: {
      cap: "Effect on the accounts",
      tldr: "Accruals and deferred income cut profit and net assets; prepayments and accrued income raise both, by the same amount.",
      icon: "scale",
      points: [
        { h: "Profit and net assets together", t: "Each adjustment touches **profit** and **one balance sheet item**, so profit and net assets move by the **same amount** in the same direction." },
        { h: "Lower profit", t: "An **accrual** (more expense, more liabilities) and **deferred income** (less income, more liabilities) **reduce** profit and net assets." },
        { h: "Higher profit", t: "A **prepayment** (less expense, more assets) and **accrued income** (more income, more assets) **increase** profit and net assets." },
        { h: "Current assets", t: "**Prepayments** and **accrued income** are current assets, usually within trade and other receivables." },
        { h: "Current liabilities", t: "**Accruals** and **deferred income** are current liabilities, usually within trade and other payables (deferred income may be shown on its own line)." },
        { h: "Correcting drafts", t: "Corrected profit = draft profit - accruals left out + prepayments left out + accrued income left out - deferred income left out." },
        { h: "Errors turn round", t: "An accrual left out overstates this year's profit; when the bill is paid and charged next year, next year's profit is understated by the same amount." }
      ],
      visual: {
        kind: "compare", title: "Effect of each adjustment",
        cols: ["Profit", "Net assets", "Shown under"],
        rows: [
          { h: "Accrual", cells: ["Down", "Down", "Current liabilities"] },
          { h: "Prepayment", cells: ["Up", "Up", "Current assets"] },
          { h: "Accrued income", cells: ["Up", "Up", "Current assets"] },
          { h: "Deferred income", cells: ["Down", "Down", "Current liabilities"] }
        ]
      },
      terms: [
        { t: "Net assets", d: "Total assets less total liabilities, equal to the owner's capital or the company's equity." },
        { t: "Trade and other receivables", d: "The current asset line that holds trade receivables together with prepayments and accrued income." },
        { t: "Trade and other payables", d: "The current liability line that holds trade payables together with accruals." },
        { t: "Draft profit", d: "Profit before the year-end adjustments and corrections are made." }
      ],
      example: {
        scenario: "Glenrose Ltd's draft profit is $52,000 and its draft net assets $110,000. Left out: an accrual for wages of $2,200, a prepayment of rent of $700 and deferred subscription income of $500.",
        steps: [
          "Accrual: profit and net assets down $2,200 (a liability).",
          "Prepayment: profit and net assets up $700 (an asset).",
          "Deferred income: profit and net assets down $500 (a liability).",
          "Net effect: -$2,200 + $700 - $500 = -$2,000.",
          "Corrected profit = $52,000 - $2,000 = $50,000.",
          "Corrected net assets = $110,000 - $2,000 = $108,000."
        ],
        answer: "Profit falls to $50,000 and net assets to $108,000: both by the same $2,000."
      },
      traps: [
        { wrong: "An accrual reduces current assets.", right: "It increases current liabilities; the effect on net assets is the same." },
        { wrong: "Deferred income is shown in current assets.", right: "It is a current liability." },
        { wrong: "A prepayment reduces profit.", right: "It reduces the expense, so it increases profit." },
        { wrong: "Leaving out an accrual affects one year only.", right: "It also misstates next year's profit the other way." }
      ],
      check: {
        q: "What is the effect on profit of recording a year-end accrual of $500?",
        options: ["Profit falls by $500", "Profit rises by $500", "No effect on profit"],
        answer: 0,
        why: "An accrual adds $500 to an expense, so profit falls by $500 (and a $500 liability is recorded)."
      }
    }
  },
  questions: [
    // d7a: the accruals concept
    {
      id: "d7a-01", o: "d7a", type: "match", marks: 2, diff: 2,
      stem: "Kirkby Signs' year ends 31 December. Which year-end adjustment does each item need?",
      rows: ["Insurance paid in November for the next twelve months", "Interest earned on a deposit, to be paid in after the year end", "Phone calls made in December, billed in January", "A customer paid in December for a sign to be made in February"],
      cols: ["Accrued expense", "Prepaid expense", "Accrued income", "Deferred income"],
      answer: [1, 2, 0, 3],
      why: "Insurance paid early is a prepayment; interest earned and not received is accrued income; calls used and not billed are an accrued expense; cash received for work not yet done is deferred income.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7a-02", o: "d7a", type: "mc", marks: 2, diff: 1,
      stem: "Under the accruals concept, an expense is recognised in the period in which it is ________, not when it is paid. Which word correctly completes this sentence?",
      options: ["invoiced", "budgeted", "incurred", "authorised"],
      answer: 2,
      wrong: { 0: "Invoices may arrive in a later period; the date of the invoice does not decide the period.", 1: "A budget is a plan; it does not decide when a cost is recognised.", 3: "Authorising a cost does not mean it has been used up." },
      why: "The accruals concept recognises expenses when they are incurred, matching them with the income of the same period.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7a-03", o: "d7a", type: "mc", marks: 2, diff: 1,
      stem: "How is a prepayment of an expense shown in the statement of financial position?",
      options: ["As a current liability", "As a current asset", "As a non-current asset", "As a reduction in capital"],
      answer: 1,
      wrong: { 0: "A prepayment is owed to the business (a service still to be received), so it is not a liability.", 2: "Prepayments cover the next few months, so they are current.", 3: "A prepayment does not reduce capital; it is an asset." },
      why: "A prepayment is a service paid for but not yet received: the business will benefit from it within the next year, so it is a current asset.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7a-04", o: "d7a", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about year-end adjustments true or false?",
      rows: ["Deferred income is a liability.", "Accrued income is income received in advance.", "An accrual for wages is a current liability.", "A prepayment increases the expense charged in the year."],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Deferred income and accruals are current liabilities. Accrued income is income earned but not yet received, and a prepayment reduces the year's expense.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7a-05", o: "d7a", type: "mc", marks: 2, diff: 2,
      stem: "Jonas runs Tidewell Kayaks, whose year ends 31 December. He pays rent for each quarter in arrears, so the rent for October to December is paid on 5 January. He plans to charge it as an expense next year, when he pays it. How should it be treated?",
      options: ["As this year's expense, with an accrual", "As next year's expense, when paid", "As a prepayment at 31 December", "As deferred income at 31 December"],
      answer: 0,
      wrong: { 1: "The cash basis puts the cost in the wrong year; the rent was incurred in October to December.", 2: "Nothing has been paid in advance; the rent is paid late, not early.", 3: "Deferred income is income received early; this is an expense paid late." },
      why: "The rent for October to December is incurred this year, so it is this year's expense; the unpaid amount is an accrual, a current liability.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7a-06", o: "d7a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following year-end balances are assets?",
      options: ["Insurance paid in advance", "Rent received in advance from a tenant", "Electricity used but not yet billed", "Interest earned but not yet received", "Wages earned by staff but not yet paid"],
      answer: [0, 3],
      wrong: { 1: "Rent received in advance is deferred income: the business owes the tenant the use of the property.", 2: "Electricity used and unpaid is an accrual, a liability.", 4: "Unpaid wages are an accrual, a liability." },
      why: "A prepayment (insurance paid in advance) and accrued income (interest earned and not received) are amounts the business will benefit from: current assets.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7a-07", o: "d7a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: Under the accruals basis, cash received from customers in advance is income in the period it is received. 2: Accrued income arises when income has been earned but not yet received. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false: cash received in advance is deferred income until earned; statement 2 is true.", 2: "Statement 1 describes the cash basis, not the accruals basis.", 3: "Statement 2 is true: that is what accrued income means." },
      why: "Under the accruals basis income is recognised when earned, so cash received early is deferred (statement 1 false). Income earned and not yet received is accrued income (statement 2 true).",
      rev: ["solve", "fact"]
    },
    {
      id: "d7a-08", o: "d7a", type: "mc", marks: 2, diff: 1,
      stem: "Rennick Ltd pays a year's insurance premium in October and charges to the current year only the part that covers months up to its year end. Which concept is it applying?",
      options: ["Going concern", "Accruals", "Consistency", "Business entity"],
      answer: 1,
      wrong: { 0: "Going concern assumes the business will carry on; it does not split costs between periods.", 2: "Consistency is about using the same methods each year.", 3: "The business entity concept separates the business from its owners." },
      why: "The accruals concept charges each period with the expenses it incurs, so the part of the premium for next year is carried forward as a prepayment.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7a-09", o: "d7a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT an example of deferred income at the year end?",
      options: ["Rent received from a tenant for next quarter", "Gym fees paid by members for next year", "Commission earned in December, received in January", "Subscriptions received for issues not yet published"],
      answer: 2,
      wrong: { 0: "Rent received before the period it covers is deferred income.", 1: "Fees received for a service next year are deferred income.", 3: "Subscriptions for issues still to come are received in advance: deferred income." },
      why: "Commission earned but not yet received is accrued income, an asset. The others are cash received before the income is earned: deferred income.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7a-10", o: "d7a", type: "mc", marks: 2, diff: 1,
      stem: "Why does a business record an accrual for electricity used in the last month of its year but not billed until after the year end?",
      options: ["Because the supplier requires it", "So the year's profit carries all the electricity used", "To reduce the cash balance at the year end", "Because prudence requires expenses to be overstated"],
      answer: 1,
      wrong: { 0: "Accruals are an accounting requirement, not something suppliers ask for.", 2: "An accrual involves no cash; the bank balance is unchanged.", 3: "Prudence does not allow expenses to be deliberately overstated." },
      why: "Under the accruals concept, the electricity used in the year is that year's expense, whether or not it has been billed or paid.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7a-11", o: "d7a", type: "mc", marks: 2, diff: 2,
      stem: "Kaleb's consultancy has a 31 December year end. It finished $3,000 of work for a client in December but will not invoice it until January. Under the accruals basis, how is the $3,000 treated?",
      options: ["Income next year, when invoiced", "Income next year, when the client pays", "Deferred income at 31 December", "Income this year, with accrued income"],
      answer: 3,
      wrong: { 0: "The work was done this year; the invoice date does not move the income.", 1: "The cash basis would wait for payment; the accruals basis does not.", 2: "Deferred income is cash received before the work; here the work came first." },
      why: "The income was earned in December, so it is this year's income; the amount not yet received or invoiced is accrued income, a current asset.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7a-12", o: "d7a", type: "mr", marks: 2, diff: 2,
      stem: "Halgarth Ltd's year ends 31 December. Which TWO of the following give rise to an accrued expense at that date?",
      options: ["Loan interest for December paid on 10 January", "Rent for January paid on 28 December", "Wages for the last week of December paid on 3 January", "Rent from a tenant for December received in December", "Insurance for next year paid in December"],
      answer: [0, 2],
      wrong: { 1: "Rent paid before the period it covers is a prepayment.", 3: "Income received in the period it relates to needs no adjustment.", 4: "Insurance paid in advance is a prepayment." },
      why: "December's interest and the last week's wages are costs incurred in the year but paid after it: accrued expenses.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7a-13", o: "d7a", type: "mc", marks: 2, diff: 2,
      stem: "Which statement best describes how the accruals basis differs from the cash basis?",
      options: ["It records only transactions paid by bank transfer", "It records income when earned and expenses when incurred", "It records income when received and expenses when paid", "It records only credit sales and credit purchases"],
      answer: 1,
      wrong: { 0: "How payment is made does not decide the period under either basis.", 2: "That describes the cash basis.", 3: "The accruals basis records cash and credit transactions alike." },
      why: "The accruals basis recognises income and expenses in the period they are earned or incurred; the cash basis waits until cash moves.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7a-14", o: "d7a", type: "match", marks: 2, diff: 2,
      stem: "Tilsley Ltd's year ends 31 March. Does each item need a year-end adjustment for an accrual, prepayment, accrued income or deferred income?",
      rows: ["Electricity for February and March, billed in April", "Rent for April paid on 25 March", "Wages for March paid on 31 March", "Interest for January to March received on 31 March"],
      cols: ["Yes", "No"],
      answer: [0, 0, 1, 1],
      why: "Unbilled electricity needs an accrual and April's rent a prepayment. March's wages and interest were paid or received in the period they relate to, so no adjustment is needed.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7a-15", o: "d7a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following best describes deferred income?",
      options: ["Income earned but not received, shown as an asset", "Income received before it is earned, shown as a liability", "Income received before it is earned, shown as an asset", "Income earned but not received, shown as a liability"],
      answer: 1,
      wrong: { 0: "That describes accrued income.", 2: "The cash is an asset, but the deferred income is a liability: the service is still owed.", 3: "Income earned and not received is accrued income, an asset." },
      why: "Deferred income is cash received for goods or services still to be supplied: the business owes them, so it is a current liability.",
      rev: ["solve", "fact"]
    },

    // d7b: calculating the adjustments
    {
      id: "d7b-01", o: "d7b", type: "num", marks: 2, diff: 1,
      stem: "On 1 October 20X5 Bexley Flowers paid $18,000 rent for the twelve months to 30 September 20X6. Its year ends 31 December 20X5. What is the prepayment at 31 December 20X5? Give your answer to the nearest $.",
      answer: { value: 13500, dp: 0, unit: "$" },
      steps: [
        "Monthly rent = $18,000 ÷ 12 = $1,500.",
        "Months after the year end covered by the payment: January to September 20X6 = 9 months.",
        "Prepayment = 9 x $1,500 = $13,500."
      ],
      why: "The part of the payment covering months after the year end is a prepayment, a current asset.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7b-02", o: "d7b", type: "mc", marks: 2, diff: 2,
      stem: "Pirie Bakers' year ends 31 December 20X5. In February 20X6 it received an electricity bill of $2,700 for the three months to 31 January 20X6. No part of it had been recorded. What accrual is needed at 31 December 20X5?",
      options: ["$900", "$2,700", "$nil", "$1,800"],
      answer: 3,
      wrong: { 0: "$900 is one month, January 20X6, which falls after the year end.", 1: "$2,700 accrues the whole bill, including January 20X6.", 2: "The bill arriving after the year end does not matter; November and December were used in 20X5." },
      why: "The bill covers November, December and January. Two of the three months fall in 20X5: 2/3 x $2,700 = $1,800.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7b-03", o: "d7b", type: "num", marks: 2, diff: 2,
      stem: "Selwyn Traders has held $60,000 on deposit at 5% a year since 1 April 20X5. Interest is paid once a year, on 31 March, for the year to that date. Its year ends 31 December 20X5. How much accrued income for interest should be recognised at 31 December 20X5? Give your answer to the nearest $.",
      answer: { value: 2250, dp: 0, unit: "$" },
      steps: [
        "Annual interest = $60,000 x 5% = $3,000.",
        "Earned since the last payment on 31 March 20X5: April to December = 9 months.",
        "Accrued income = $3,000 x 9/12 = $2,250."
      ],
      why: "Interest earned in the year but not yet received is accrued income, a current asset.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7b-04", o: "d7b", type: "num", marks: 2, diff: 2,
      stem: "Ardmore Sports Club received $36,000 of annual membership fees on 1 September 20X5, each covering the twelve months from that date. Its year ends 31 December 20X5. What is the deferred income at 31 December 20X5? Give your answer to the nearest $.",
      answer: { value: 24000, dp: 0, unit: "$" },
      steps: [
        "Monthly fees = $36,000 ÷ 12 = $3,000.",
        "Months still to be provided after the year end: January to August 20X6 = 8 months.",
        "Deferred income = 8 x $3,000 = $24,000."
      ],
      why: "Fees received for months after the year end are not yet earned: deferred income, a current liability. Only 4 months ($12,000) is income for 20X5.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7b-05", o: "d7b", type: "mc", marks: 2, diff: 2,
      stem: "Morland Ltd's insurance records for the year are below. What is the insurance expense for the year?",
      table: { caption: "Morland Ltd: insurance", head: ["Item", "$"], rows: [["Prepaid at the start of the year", "1,200"], ["Paid during the year", "8,400"], ["Prepaid at the end of the year", "1,500"]] },
      options: ["$8,100", "$8,700", "$11,100", "$5,700"],
      answer: 0,
      wrong: { 1: "$8,700 swaps the prepayments: it deducts the opening one and adds the closing one.", 2: "$11,100 adds both prepayments.", 3: "$5,700 deducts both prepayments." },
      why: "Expense = opening prepayment + paid - closing prepayment = $1,200 + $8,400 - $1,500 = $8,100.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7b-06", o: "d7b", type: "num", marks: 2, diff: 2,
      stem: "Hollins Garage's wages records for the year are below. What is the wages expense for the year? Give your answer to the nearest $.",
      table: { caption: "Hollins Garage: wages", head: ["Item", "$"], rows: [["Wages owing at the start of the year", "2,300"], ["Wages paid during the year", "64,000"], ["Wages owing at the end of the year", "2,900"]] },
      answer: { value: 64600, dp: 0, unit: "$" },
      steps: [
        "Cash paid includes last year's $2,300 owing, which was last year's cost: deduct it.",
        "Add this year's wages still owing at the end: $2,900.",
        "Expense = $64,000 - $2,300 + $2,900 = $64,600."
      ],
      why: "Expense = cash paid - opening accrual + closing accrual, so only wages earned in this year are charged.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7b-07", o: "d7b", type: "num", marks: 2, diff: 3,
      stem: "Dornoch Properties lets a shop. Its rent receivable records for the year are below. What is the rental income for the year? Give your answer to the nearest $.",
      table: { caption: "Dornoch Properties: rent receivable", head: ["Item", "$"], rows: [["Rent received in advance at the start of the year", "2,000"], ["Rent received during the year", "25,000"], ["Rent owed by the tenant at the end of the year", "1,500"]] },
      answer: { value: 28500, dp: 0, unit: "$" },
      steps: [
        "Opening rent received in advance was earned this year: add $2,000.",
        "Closing rent owed by the tenant was earned this year but not received: add $1,500.",
        "Income = $25,000 + $2,000 + $1,500 = $28,500."
      ],
      why: "Income = cash received + opening deferred income + closing accrued income (no opening accrued income or closing deferred income here).",
      rev: ["solve", "fact"]
    },
    {
      id: "d7b-08", o: "d7b", type: "mc", marks: 2, diff: 3,
      stem: "Alloa Print pays its rent once a year in advance on 1 April. It paid $9,600 on 1 April 20X4 and $10,800 on 1 April 20X5. What is the rent expense for its year ended 31 December 20X5?",
      options: ["$10,800", "$9,900", "$13,200", "$10,500"],
      answer: 3,
      wrong: { 0: "$10,800 is the cash paid in 20X5, ignoring the opening and closing prepayments.", 1: "$9,900 swaps the months: 9 months at the old rate and 3 at the new.", 2: "$13,200 adds the opening prepayment but forgets to deduct the closing one." },
      why: "January to March at the old rate: 3/12 x $9,600 = $2,400. April to December at the new rate: 9/12 x $10,800 = $8,100. Total $10,500.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7b-09", o: "d7b", type: "num", marks: 2, diff: 2,
      stem: "Varley Ltd paid $5,400 on 1 August 20X5 for insurance for the twelve months from that date. Its year ends 31 March 20X6. What is the prepayment at 31 March 20X6? Give your answer to the nearest $.",
      answer: { value: 1800, dp: 0, unit: "$" },
      steps: [
        "Monthly cost = $5,400 ÷ 12 = $450.",
        "Months covered after 31 March 20X6: April to July 20X6 = 4 months.",
        "Prepayment = 4 x $450 = $1,800."
      ],
      why: "The part of the premium covering months after the year end is carried forward as a prepayment.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7b-10", o: "d7b", type: "mc", marks: 2, diff: 2,
      stem: "Ballard Ltd's year ends 30 June. Its rent is $3,000 a month, and there was no accrual or prepayment at the start of the year. During the year it paid $39,000 of rent. What year-end balance arises?",
      options: ["Accrual of $3,000", "Prepayment of $39,000", "Prepayment of $3,000", "Nil: rent is charged as paid"],
      answer: 2,
      wrong: { 0: "More was paid than the year's cost, so the balance is an asset, not a liability.", 1: "$39,000 is the whole payment; only the part above the year's cost is prepaid.", 3: "Under the accruals basis only 12 months of rent is the year's expense." },
      why: "The year's rent is 12 x $3,000 = $36,000. $39,000 was paid, so $3,000 relates to next year: a prepayment.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7b-11", o: "d7b", type: "num", marks: 2, diff: 2,
      stem: "Inverkip Golf Club's subscription records for the year are below. No subscriptions were owed by members at either date. What is the subscription income for the year? Give your answer to the nearest $.",
      table: { caption: "Inverkip Golf Club: subscriptions", head: ["Item", "$"], rows: [["Subscriptions received in advance at the start of the year", "6,000"], ["Subscriptions received during the year", "48,000"], ["Subscriptions received in advance at the end of the year", "7,500"]] },
      answer: { value: 46500, dp: 0, unit: "$" },
      steps: [
        "The opening $6,000 received in advance is earned this year: add it.",
        "The closing $7,500 received in advance is next year's: deduct it.",
        "Income = $48,000 + $6,000 - $7,500 = $46,500."
      ],
      why: "Income = cash received + opening deferred income - closing deferred income.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7b-12", o: "d7b", type: "num", marks: 2, diff: 2,
      stem: "Lochend Ltd borrowed $80,000 on 1 April 20X5 at 6% a year. Interest is paid once a year in arrears on 31 March. Its year ends 31 December 20X5. What accrual for loan interest is needed at 31 December 20X5? Give your answer to the nearest $.",
      answer: { value: 3600, dp: 0, unit: "$" },
      steps: [
        "Annual interest = $80,000 x 6% = $4,800.",
        "Interest incurred from 1 April to 31 December 20X5 = 9 months, none of it paid.",
        "Accrual = $4,800 x 9/12 = $3,600."
      ],
      why: "Interest incurred in the year but not paid until after it is an accrued expense, a current liability.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7b-13", o: "d7b", type: "mc", marks: 2, diff: 3,
      stem: "Gartly Foods' electricity records for the year are below. What is the electricity expense for the year?",
      table: { caption: "Gartly Foods: electricity", head: ["Item", "$"], rows: [["Accrued at the start of the year", "800"], ["Paid during the year", "6,200"], ["Standing charge prepaid at the end of the year", "300"]] },
      options: ["$6,700", "$5,100", "$5,700", "$7,300"],
      answer: 1,
      wrong: { 0: "$6,700 adds the opening accrual instead of deducting it.", 2: "$5,700 adds the closing prepayment instead of deducting it.", 3: "$7,300 adds both instead of deducting both." },
      why: "Expense = paid - opening accrual - closing prepayment = $6,200 - $800 - $300 = $5,100.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7b-14", o: "d7b", type: "num", marks: 2, diff: 3,
      stem: "Tarbet Ltd's statement of profit or loss shows a rates expense of $14,400. Rates of $3,000 were prepaid at the start of the year and $3,300 at the end. How much cash was paid for rates in the year? Give your answer to the nearest $.",
      answer: { value: 14700, dp: 0, unit: "$" },
      steps: [
        "Expense = opening prepayment + cash paid - closing prepayment.",
        "$14,400 = $3,000 + cash paid - $3,300.",
        "Cash paid = $14,400 - $3,000 + $3,300 = $14,700."
      ],
      why: "Working the expense formula backwards gives the cash paid: the closing prepayment was paid but not charged, and the opening one was charged but paid last year.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7b-15", o: "d7b", type: "mc", marks: 2, diff: 3,
      stem: "Callander Estates' rent receivable records for the year are below. What is the rental income for the year?",
      table: { caption: "Callander Estates: rent receivable", head: ["Item", "$"], rows: [["Rent owed by the tenant at the start of the year", "900"], ["Rent received during the year", "11,400"], ["Rent received in advance at the end of the year", "600"]] },
      options: ["$11,700", "$12,900", "$10,500", "$9,900"],
      answer: 3,
      wrong: { 0: "$11,700 adds the opening amount owed instead of deducting it.", 1: "$12,900 adds both amounts instead of deducting both.", 2: "$10,500 deducts the opening amount owed but leaves out the rent received in advance." },
      why: "Income = received - opening accrued income - closing deferred income = $11,400 - $900 - $600 = $9,900.",
      rev: ["solve", "fact"]
    },

    // d7c: journals, reversals and ledger accounts
    {
      id: "d7c-01", o: "d7c", type: "mc", marks: 2, diff: 1,
      stem: "At its year end Rowan Crafts needs to accrue $1,250 for electricity used but not yet billed. Which journal records this?",
      options: ["Dr Accruals $1,250, Cr Electricity expense $1,250", "Dr Electricity expense $1,250, Cr Bank $1,250", "Dr Electricity expense $1,250, Cr Accruals $1,250", "Dr Prepayments $1,250, Cr Electricity expense $1,250"],
      answer: 2,
      wrong: { 0: "Debit and credit are swapped: this is the reversing entry made at the start of the next year.", 1: "Nothing has been paid yet, so the bank is not credited.", 3: "This records a prepayment, which reduces the expense." },
      why: "The expense rises (debit Electricity expense) and a current liability for the unpaid cost is recorded (credit Accruals).",
      rev: ["solve", "fact"]
    },
    {
      id: "d7c-02", o: "d7c", type: "match", marks: 2, diff: 1,
      stem: "At its year end Strathy Ltd records a prepayment of $2,400 for insurance. How is each account affected by the year-end journal?",
      rows: ["Insurance expense", "Prepayments", "Bank"],
      cols: ["Debit", "Credit", "No entry"],
      answer: [1, 0, 2],
      why: "Dr Prepayments $2,400 (a current asset), Cr Insurance expense $2,400 (reducing the year's expense). No cash moves at the year end.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7c-03", o: "d7c", type: "mc", marks: 2, diff: 2,
      stem: "At its year end Bryce Consulting has earned a $3,000 fee for work done but not yet invoiced or received. Which journal records this?",
      options: ["Dr Fee income $3,000, Cr Accrued income $3,000", "Dr Accrued income $3,000, Cr Fee income $3,000", "Dr Fee income $3,000, Cr Deferred income $3,000", "Dr Bank $3,000, Cr Fee income $3,000"],
      answer: 1,
      wrong: { 0: "Debit and credit are swapped: income rises (credit) and an asset is recorded (debit).", 2: "This records deferred income, which reduces income received in advance.", 3: "No cash has been received yet, so the bank is not debited." },
      why: "Income earned is credited to income; the amount still to be received is a current asset, debited to accrued income.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7c-04", o: "d7c", type: "match", marks: 2, diff: 2,
      stem: "Cluny Ltd received $5,000 rent in advance before its year end and credited it to rent income. How is each account affected by the year-end adjustment?",
      rows: ["Rent income", "Deferred income", "Bank"],
      cols: ["Debit", "Credit", "No entry"],
      answer: [0, 1, 2],
      why: "Dr Rent income $5,000 takes out the part not yet earned; Cr Deferred income $5,000 records a current liability. The bank was debited when the cash came in.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7c-05", o: "d7c", type: "mc", marks: 2, diff: 2,
      stem: "Melfort Ltd recorded an accrual of $900 for wages at its year end. Which journal reverses it on the first day of the new year?",
      options: ["Dr Wages expense $900, Cr Accruals $900", "Dr Accruals $900, Cr Wages expense $900", "Dr Accruals $900, Cr Bank $900", "Dr Prepayments $900, Cr Wages expense $900"],
      answer: 1,
      wrong: { 0: "This repeats the year-end accrual instead of reversing it.", 2: "The reversal moves no cash; the wages are paid separately.", 3: "There is no prepayment; the reversal clears the accrual." },
      why: "Reversing swaps the year-end entry: Dr Accruals clears the liability and Cr Wages expense puts a credit in the new year's expense account, so paying the wages later nets to nil for last year's share.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7c-06", o: "d7c", type: "num", marks: 2, diff: 2,
      stem: "Lathom Ltd's rent account for the year is below. What amount is transferred to profit or loss for rent? Give your answer to the nearest $.",
      table: { caption: "Rent account", head: ["Entry", "Debit $", "Credit $"], rows: [["1 Jan Balance b/d (prepayment)", "1,500", ""], ["Bank: four payments", "8,000", ""], ["31 Dec Balance c/d (prepayment)", "", "2,000"], ["31 Dec Profit or loss", "", "?"]] },
      answer: { value: 7500, dp: 0, unit: "$" },
      steps: [
        "Debit side total = $1,500 + $8,000 = $9,500.",
        "Credit side so far = $2,000.",
        "Transfer to profit or loss = $9,500 - $2,000 = $7,500."
      ],
      why: "The figure that balances the account is the year's expense: opening prepayment + cash paid - closing prepayment.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7c-07", o: "d7c", type: "mc", marks: 2, diff: 3,
      stem: "Arkle Ltd's electricity account for the year is below, before the closing balance is entered. What is the balance brought down at the start of next year?",
      table: { caption: "Electricity account", head: ["Entry", "Debit $", "Credit $"], rows: [["1 Jan Balance b/d (accrual)", "", "600"], ["Bank: payments in the year", "4,800", ""], ["31 Dec Profit or loss (expense for the year)", "", "5,100"]] },
      options: ["$900 credit", "$900 debit", "$300 credit", "$300 debit"],
      answer: 0,
      wrong: { 1: "The side is wrong: debits are short, so the c/d goes on the debit side and the b/d on the credit side.", 2: "$300 leaves out the opening accrual of $600.", 3: "$300 debit treats the opening accrual as a debit balance." },
      why: "Credits total $5,700 and debits $4,800, so $900 is carried down on the debit side and brought down as a credit balance: an accrual.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7c-08", o: "d7c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about reversing year-end adjustments true or false?",
      rows: [
        "Reversing an accrual puts a credit in the expense account at the start of the new year.",
        "Reversing a prepayment puts a debit in the expense account at the start of the new year.",
        "Reversals are made at the year end, before the financial statements are prepared.",
        "Reversing deferred income puts a credit in the income account at the start of the new year."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "Each reversal swaps the year-end entry on the first day of the new year: accruals credit the expense, prepayments debit it, deferred income credits income. Reversing before the statements are drawn up would undo the adjustments.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7c-09", o: "d7c", type: "num", marks: 2, diff: 3,
      stem: "Murrin Ltd's rent receivable account for the year is below. What amount is transferred to profit or loss as rental income? Give your answer to the nearest $.",
      table: { caption: "Rent receivable account", head: ["Entry", "Debit $", "Credit $"], rows: [["1 Jan Balance b/d (rent owed by tenant)", "700", ""], ["Bank: rent received", "", "9,300"], ["31 Dec Balance c/d (rent received in advance)", "450", ""], ["31 Dec Profit or loss", "?", ""]] },
      answer: { value: 8150, dp: 0, unit: "$" },
      steps: [
        "Credit side total = $9,300.",
        "Debit side so far = $700 + $450 = $1,150.",
        "Transfer to profit or loss = $9,300 - $1,150 = $8,150."
      ],
      why: "Income = received - opening accrued income - closing deferred income = $9,300 - $700 - $450 = $8,150.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7c-10", o: "d7c", type: "mc", marks: 2, diff: 2,
      stem: "Kilmory Club recorded deferred subscription income of $4,000 at its year end. Which journal reverses it on the first day of the new year?",
      options: ["Dr Deferred income $4,000, Cr Subscription income $4,000", "Dr Subscription income $4,000, Cr Deferred income $4,000", "Dr Deferred income $4,000, Cr Bank $4,000", "Dr Accrued income $4,000, Cr Subscription income $4,000"],
      answer: 0,
      wrong: { 1: "This repeats the year-end deferral instead of reversing it.", 2: "The cash was received last year; the reversal moves no cash.", 3: "There is no accrued income; the reversal clears the liability." },
      why: "The reversal clears the liability (debit Deferred income) and puts the income into the new year, when it is earned (credit Subscription income).",
      rev: ["solve", "fact"]
    },
    {
      id: "d7c-11", o: "d7c", type: "mr", marks: 2, diff: 2,
      stem: "A prepayment of $1,800 for rent recorded at 31 December is reversed on 1 January. Which TWO entries does the reversal make?",
      options: ["Debit Rent expense $1,800", "Credit Rent expense $1,800", "Credit Prepayments $1,800", "Debit Prepayments $1,800", "Credit Bank $1,800"],
      answer: [0, 2],
      wrong: { 1: "Crediting rent expense was part of the year-end entry, not its reversal.", 3: "Debiting prepayments was the year-end entry; the reversal clears it.", 4: "No cash moves when a prepayment is reversed." },
      why: "The year-end entry was Dr Prepayments, Cr Rent expense; the reversal is the opposite: Dr Rent expense, Cr Prepayments, putting the cost into the year it covers.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7c-12", o: "d7c", type: "match", marks: 2, diff: 2,
      stem: "At its year end Duncairn Ltd records an accrual of $400 for telephone costs and a prepayment of $1,100 for insurance in one journal. Is each account debited or credited?",
      rows: ["Telephone expense", "Accruals", "Insurance expense", "Prepayments"],
      cols: ["Debit", "Credit"],
      answer: [0, 1, 1, 0],
      why: "The accrual is Dr Telephone expense, Cr Accruals; the prepayment is Dr Prepayments, Cr Insurance expense. Debits and credits both total $1,500.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7c-13", o: "d7c", type: "num", marks: 2, diff: 3,
      stem: "Brora Ltd's year ends 31 December 20X5. At 1 January 20X5 its insurance account had a debit balance of $600 (a prepayment). On 1 April 20X5 it paid $3,600 for insurance for the year to 31 March 20X6. What is the insurance expense transferred to profit or loss for 20X5? Give your answer to the nearest $.",
      answer: { value: 3300, dp: 0, unit: "$" },
      steps: [
        "Closing prepayment: January to March 20X6 = 3/12 x $3,600 = $900.",
        "Debit side: balance b/d $600 + bank $3,600 = $4,200.",
        "Credit side: balance c/d $900, so the transfer = $4,200 - $900 = $3,300."
      ],
      why: "The account balances when the year's expense is the opening prepayment plus cash paid less the closing prepayment.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7c-14", o: "d7c", type: "mc", marks: 2, diff: 2,
      stem: "In an expense ledger account at the year end, where does a closing prepayment appear?",
      options: ["Debit side as balance c/d; credit side as balance b/d", "Credit side as balance c/d; debit side as balance b/d", "Credit side as balance c/d and credit side as balance b/d", "Only as the transfer to profit or loss"],
      answer: 1,
      wrong: { 0: "This is the layout of an accrual, which is brought down as a credit balance (a liability).", 2: "A balance carried down on one side is always brought down on the opposite side.", 3: "The transfer is the year's expense; the prepayment is a separate balance carried forward." },
      why: "A prepayment reduces the expense, so it is carried down on the credit side and brought down on the debit side, opening the new year as an asset.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7c-15", o: "d7c", type: "mc", marks: 2, diff: 2,
      stem: "After an accrual for gas is reversed on the first day of the new year, the later payment of the bill is ________ the gas expense account, so only the new year's share stays as an expense. Which words correctly complete this sentence?",
      options: ["credited in full to", "split between accruals and", "debited in full to", "left out of"],
      answer: 2,
      wrong: { 0: "Paying an expense increases it: the payment is a debit.", 1: "Once the accrual is reversed, the payment is not split; the reversal's credit cancels last year's share.", 3: "The payment must be posted, or the bank and expense accounts would be wrong." },
      why: "The reversal credits the expense with last year's share; the whole bill is then debited when paid, leaving only the new year's share as an expense.",
      rev: ["solve", "fact"]
    },

    // d7d: effect on profit and net assets, and presentation
    {
      id: "d7d-01", o: "d7d", type: "mc", marks: 2, diff: 2,
      stem: "Thurso Ltd's draft profit is $48,000. It has not yet recorded an accrual of $1,500 for wages or a prepayment of $900 for rent. What is the corrected profit?",
      options: ["$48,600", "$47,400", "$45,600", "$50,400"],
      answer: 1,
      wrong: { 0: "$48,600 reverses both effects: it adds the accrual and deducts the prepayment.", 2: "$45,600 deducts the prepayment as well as the accrual.", 3: "$50,400 adds the accrual as well as the prepayment." },
      why: "An accrual increases expenses and a prepayment reduces them: $48,000 - $1,500 + $900 = $47,400.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7d-02", o: "d7d", type: "match", marks: 2, diff: 1,
      stem: "What is the effect on profit of recording each of these year-end adjustments?",
      rows: ["An accrual for wages", "A prepayment of rent", "Accrued interest income", "Deferred subscription income"],
      cols: ["Profit increases", "Profit decreases"],
      answer: [1, 0, 0, 1],
      why: "Accruals add to expenses and deferred income takes from income, so both lower profit. Prepayments cut expenses and accrued income adds to income, so both raise it.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7d-03", o: "d7d", type: "num", marks: 2, diff: 3,
      stem: "Linwood Ltd's draft profit is $72,300. The adjustments below have not yet been made. What is the corrected profit? Give your answer to the nearest $.",
      table: { caption: "Linwood Ltd: adjustments not yet made", head: ["Item", "$"], rows: [["Interest earned but not yet received", "2,100"], ["Fees received in advance, credited to revenue", "3,600"], ["Electricity used but not yet billed", "1,200"]] },
      answer: { value: 69600, dp: 0, unit: "$" },
      steps: [
        "Accrued income raises profit: + $2,100.",
        "Deferred income lowers profit: - $3,600.",
        "The electricity accrual lowers profit: - $1,200.",
        "Corrected profit = $72,300 + $2,100 - $3,600 - $1,200 = $69,600."
      ],
      why: "Accrued income adds to income; deferred income and accruals reduce profit.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7d-04", o: "d7d", type: "mc", marks: 2, diff: 1,
      stem: "Where is deferred income shown in the statement of financial position?",
      options: ["Current assets", "Equity", "Current liabilities", "Non-current assets"],
      answer: 2,
      wrong: { 0: "Deferred income is not something the business is owed; it owes a service.", 1: "It has not yet been earned, so it is not yet part of retained profit or capital.", 3: "Deferred income is an obligation, not an asset." },
      why: "Deferred income is cash received for a service still owed, usually within the next year: a current liability.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7d-05", o: "d7d", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about how these items are presented true or false?",
      rows: ["Prepayments are shown in current assets.", "Accrued income is shown in current liabilities.", "Accruals are shown in current liabilities.", "Deferred income is deducted from receivables."],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Prepayments and accrued income are current assets; accruals and deferred income are current liabilities, shown as liabilities, not netted against receivables.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7d-06", o: "d7d", type: "mc", marks: 2, diff: 2,
      stem: "Bracken Ltd forgot to record a year-end accrual of $2,000 for audit fees. What is the effect of the omission on its financial statements?",
      options: ["Profit understated by $2,000; liabilities overstated by $2,000", "Profit overstated by $2,000; assets overstated by $2,000", "Profit overstated by $2,000; liabilities understated by $2,000", "No effect on profit; liabilities understated by $2,000"],
      answer: 2,
      wrong: { 0: "The direction is wrong: leaving out an expense makes profit too high.", 1: "An accrual is a liability; leaving it out understates liabilities, not overstates assets.", 3: "The missing $2,000 is also an expense, so profit is affected." },
      why: "Without the accrual, expenses are $2,000 too low (profit too high) and the liability for the unpaid fees is missing.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7d-07", o: "d7d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following year-end adjustments increase net assets?",
      options: ["A prepayment of insurance", "An accrual for loan interest", "Rent received in advance", "Commission earned but not yet received", "An accrual for audit fees"],
      answer: [0, 3],
      wrong: { 1: "An accrual adds a liability, so net assets fall.", 2: "Rent received in advance is deferred income, a liability: net assets fall.", 4: "An accrual adds a liability, so net assets fall." },
      why: "A prepayment and accrued income each add a current asset (and raise profit), so net assets increase.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7d-08", o: "d7d", type: "num", marks: 2, diff: 2,
      stem: "Netherby Ltd's draft net assets are $125,000. The adjustments below have not yet been made. What are the corrected net assets? Give your answer to the nearest $.",
      table: { caption: "Netherby Ltd: adjustments not yet made", head: ["Item", "$"], rows: [["Accrual for wages", "3,400"], ["Prepayment of rent", "1,800"], ["Deferred income: fees received in advance and credited to revenue", "2,500"]] },
      answer: { value: 120900, dp: 0, unit: "$" },
      steps: [
        "The accrual adds a liability: - $3,400.",
        "The prepayment adds an asset: + $1,800.",
        "Deferred income adds a liability: - $2,500.",
        "Corrected net assets = $125,000 - $3,400 + $1,800 - $2,500 = $120,900."
      ],
      why: "Each adjustment changes net assets by the same amount as it changes profit.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7d-09", o: "d7d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: Recording a prepayment changes profit and net assets by the same amount. 2: Recording an accrual reduces current assets. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: an accrual increases current liabilities; statement 1 is true.", 2: "Statement 2 is false: current assets are not touched by an accrual.", 3: "Statement 1 is true: a prepayment adds an asset and cuts an expense by the same amount." },
      why: "A prepayment raises an asset and profit equally, so statement 1 is true. An accrual adds a current liability; current assets are unchanged, so statement 2 is false.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7d-10", o: "d7d", type: "mc", marks: 2, diff: 2,
      stem: "Mei, the accountant at Corbin Ltd, finds that rent of $6,000 received in advance for next year was credited to this year's rental income. What is the effect of correcting this?",
      options: ["Profit falls by $6,000; current liabilities rise by $6,000", "Profit rises by $6,000; current assets rise by $6,000", "Profit falls by $6,000; current assets fall by $6,000", "Profit is unchanged; current liabilities rise by $6,000"],
      answer: 0,
      wrong: { 1: "The direction is wrong: removing income lowers profit.", 2: "The cash stays in the bank; the correction adds a liability instead.", 3: "The $6,000 comes out of this year's income, so profit changes." },
      why: "The correction is Dr Rental income, Cr Deferred income: income and profit fall by $6,000, and a current liability of $6,000 appears.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7d-11", o: "d7d", type: "mc", marks: 2, diff: 3,
      stem: "Crieff Ltd left out an accrual of $1,000 for cleaning at the end of year 1. The bill was paid in year 2 and charged to year 2's cleaning expense. All other entries were correct. How were the profits of the two years affected?",
      options: ["Year 1 understated by $1,000; year 2 overstated by $1,000", "Year 1 overstated by $1,000; year 2 correct", "Year 1 overstated by $1,000; year 2 understated by $1,000", "Year 1 correct; year 2 understated by $1,000"],
      answer: 2,
      wrong: { 0: "The directions are swapped: leaving out a year 1 expense makes year 1 profit too high.", 1: "Year 2 was charged with year 1's cost, so its profit is too low.", 3: "Year 1's expense was missing, so its profit is too high." },
      why: "Year 1's expenses were $1,000 too low (profit overstated); year 2 carried year 1's cost as well as its own (profit understated). The error reverses over the two years.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7d-12", o: "d7d", type: "num", marks: 2, diff: 2,
      stem: "Selkirk Ltd's balances at its year end are below. What is the total of current assets? Give your answer to the nearest $.",
      table: { caption: "Selkirk Ltd: year-end balances", head: ["Item", "$"], rows: [["Trade receivables", "18,400"], ["Prepayments", "1,350"], ["Accrued income", "650"], ["Inventory", "9,000"], ["Bank (in hand)", "2,000"], ["Deferred income", "1,100"]] },
      answer: { value: 31400, dp: 0, unit: "$" },
      steps: [
        "Current assets: receivables, prepayments, accrued income, inventory and bank.",
        "Deferred income is a current liability and is left out.",
        "Total = $18,400 + $1,350 + $650 + $9,000 + $2,000 = $31,400."
      ],
      why: "Prepayments and accrued income are current assets; deferred income is a current liability.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7d-13", o: "d7d", type: "mc", marks: 2, diff: 2,
      stem: "Rhynie Ltd's year-end balances include trade payables $12,500, accruals $1,900, deferred income $2,700 and prepayments $800. What is the total of these that is shown in current liabilities?",
      options: ["$17,900", "$14,400", "$15,200", "$17,100"],
      answer: 3,
      wrong: { 0: "$17,900 includes the prepayments, which are a current asset.", 1: "$14,400 leaves out deferred income, which is a current liability.", 2: "$15,200 leaves out the accruals." },
      why: "Current liabilities = trade payables $12,500 + accruals $1,900 + deferred income $2,700 = $17,100. Prepayments are a current asset.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7d-14", o: "d7d", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following year-end adjustments does NOT reduce profit?",
      options: ["An accrual for rent payable", "A prepayment of insurance", "Deferral of fees received in advance", "An accrual for loan interest"],
      answer: 1,
      wrong: { 0: "An accrual adds to the rent expense, reducing profit.", 2: "Deferring fees takes them out of income, reducing profit.", 3: "An accrual adds to the interest expense, reducing profit." },
      why: "A prepayment takes part of the payment out of this year's expense, so it increases profit.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7d-15", o: "d7d", type: "mc", marks: 2, diff: 3,
      stem: "Orrin Ltd's draft profit is $30,000. Its bookkeeper recorded a $600 insurance prepayment as an accrual: Dr Insurance expense $600, Cr Accruals $600. What is the corrected profit?",
      options: ["$30,600", "$31,200", "$28,800", "$30,000"],
      answer: 1,
      wrong: { 0: "$30,600 only removes the wrong entry and does not record the prepayment.", 2: "$28,800 moves profit the wrong way.", 3: "The entry was wrong, so profit does change." },
      why: "Reversing the wrong entry adds back $600, and recording the prepayment (Dr Prepayments, Cr Insurance expense) adds another $600: $30,000 + $1,200 = $31,200.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7b-16", o: "d7b", type: "mr", marks: 2, diff: 2,
      stem: "Corris Ltd's year ends on 31 December 20X8. Which TWO of the following give rise to a prepayment in its statement of financial position at that date?",
      options: [
        "Insurance paid in October for the year to 30 September 20X9",
        "Electricity used in December, billed in January 20X9",
        "Rent received in December from a tenant for January 20X9",
        "Rent of $3,000 paid in December for the quarter to 31 March 20X9"
      ],
      answer: [0,3],
      wrong: { 1: "Electricity used but not yet billed is an accrual: an expense owed, not paid in advance.", 2: "Rent received in advance is deferred income, a liability, not a prepayment." },
      why: "A prepayment is an expense paid before the period it covers. Insurance and rent paid in 20X8 for months of 20X9 are prepaid; the unexpired part is a current asset.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7a-16", o: "d7a", type: "match", marks: 2, diff: 1,
      stem: "Teifi Ltd's year ends on 31 December 20X8. Does each of these need a year-end adjustment under the accruals concept?",
      rows: [
        "Electricity used in December, billed in January 20X9",
        "Rent for January 20X9 paid in December",
        "Rent from a tenant for January 20X9 received in December",
        "Interest earned in December, received in January 20X9"
      ],
      cols: ["Yes","No"],
      answer: [0,0,0,0],
      why: "Each needs one: an accrued expense, a prepayment, deferred income and accrued income. Under the accruals concept income and expenses belong to the period they relate to, whenever the cash moves.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: []
};
