// ACCA FA part B1: Key principles and concepts. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FA_DATA = window.ACCA_FA_DATA || {}).b1 = {
  lessons: {
    b1a: {
      cap: "Five core concepts",
      tldr: "Going concern, accruals, materiality, no offsetting and consistency shape when items are recorded and how they are shown.",
      icon: "layers",
      points: [
        { h: "Going concern", t: "Statements assume the business will **continue trading for the foreseeable future**, with no intention or need to close or cut back sharply. If it will not, a different basis is used, with assets at what they will realise." },
        { h: "Accruals", t: "Income and expenses are recorded in the period the **transaction or event happens**, not when cash moves. Unpaid costs used are **accrued**; amounts paid in advance are **prepaid**." },
        { h: "Accruals in numbers", t: "Expense for the year = cash paid **less** the opening accrual (last year's cost) **plus** the closing accrual. A prepayment works the other way: only the part used this year is an expense." },
        { h: "Materiality", t: "Information is **material** if leaving it out, misstating it or obscuring it could reasonably be expected to influence users' decisions. It depends on **size and nature**, so there is no single fixed percentage." },
        { h: "Using materiality", t: "A policy a standard sets out need not be applied where its effect is **immaterial**: a $15 stapler is expensed, not depreciated. Small items may be **aggregated**; a material item is shown separately. Material errors must be corrected." },
        { h: "Offsetting", t: "Assets and liabilities, and income and expenses, are **not netted** against each other unless a standard requires or permits it. Showing receivables **net of an allowance** is not offsetting." },
        { h: "Consistency", t: "Use the **same policies** and presentation from one period to the next. Change a policy only if a standard requires it or the change gives **reliable and more relevant** information." }
      ],
      visual: {
        kind: "compare", title: "The five concepts at a glance",
        cols: ["Idea", "In practice"],
        rows: [
          { h: "Going concern", cells: ["The business carries on", "Assets at cost, not break-up value"] },
          { h: "Accruals", cells: ["Record when it happens", "Accruals and prepayments at the year end"] },
          { h: "Materiality", cells: ["Would it change a decision?", "Small items expensed or grouped"] },
          { h: "Offsetting", cells: ["Show gross amounts", "Receivables and payables shown separately"] },
          { h: "Consistency", cells: ["Same methods each period", "Change policy only for good reason"] }
        ]
      },
      terms: [
        { t: "Going concern", d: "The assumption that the entity will continue in operation for the foreseeable future." },
        { t: "Accruals concept", d: "Recording the effects of transactions in the period they occur, not when cash is received or paid." },
        { t: "Accrual", d: "An expense used in the period but not yet paid, recorded as a liability at the year end." },
        { t: "Prepayment", d: "An amount paid in advance for a later period, recorded as an asset at the year end." },
        { t: "Material", d: "Information whose omission, misstatement or obscuring could reasonably be expected to influence users' decisions." },
        { t: "Offsetting", d: "Netting one item against another so that only the difference is shown." }
      ],
      example: {
        scenario: "Brenna's Bakery has a year ended 31 December 20X6. It paid $5,200 for gas during the year. At 1 January it owed $400 for the previous December's gas, and at 31 December it owed $650 for this December's gas.",
        steps: [
          "Cash paid in the year: $5,200.",
          "Take off the $400 paid this year for last year's gas: $5,200 - $400 = $4,800.",
          "Add the $650 used this year but not yet paid: $4,800 + $650 = $5,450.",
          "Gas expense in the statement of profit or loss: $5,450.",
          "The $650 is shown as an accrual under current liabilities."
        ],
        answer: "The accruals concept gives a gas expense of $5,450 for 20X6 and a closing accrual of $650."
      },
      traps: [
        { wrong: "Accruals means record items when cash moves.", right: "It means record them in the period they relate to, whatever the timing of cash." },
        { wrong: "Materiality is a fixed 5% of profit.", right: "It is a judgement of size and nature; a small item can be material." },
        { wrong: "Receivables and payables may be shown net.", right: "They are shown separately unless a standard permits offsetting." },
        { wrong: "Consistency forbids any change of policy.", right: "A change is allowed if a standard requires it or it gives more relevant, reliable information." }
      ],
      check: {
        q: "A business pays a year's insurance in advance on the last day of its year. Under the accruals concept, the payment is:",
        options: ["An expense of this year", "A prepayment, an asset at the year end", "An accrual, a liability at the year end"],
        answer: 1,
        why: "The cover relates to next year, so the amount paid is carried forward as a prepayment, a current asset, and expensed next year."
      }
    },
    b1b: {
      cap: "More key concepts",
      tldr: "Prudence, duality, the entity concept, cost or current value, and substance over form guide recording and measurement.",
      icon: "scale",
      points: [
        { h: "Prudence", t: "**Caution** when judging under uncertainty, so that assets and income are **not overstated** and liabilities and expenses are **not understated**. It supports **neutrality**: it never allows deliberate understatement to hide reserves." },
        { h: "Prudence in practice", t: "Inventory is valued at the **lower of cost and net realisable value**; an allowance is made for receivables that may not pay. Expected gains are not anticipated before they are earned." },
        { h: "Duality", t: "Every transaction has **two equal effects**: the basis of double entry and of the **accounting equation**, assets = capital + liabilities. Buying goods on credit raises inventory and payables by the same amount." },
        { h: "Business entity", t: "For accounting, the **business is separate from its owner**, even a sole trader's business that is not separate in law. The owner's private spending paid by the business is **drawings**." },
        { h: "Historical cost", t: "Items are recorded at the **amount paid** when acquired; non-current assets then at cost less depreciation. Objective and **verifiable**, but can be **out of date** when prices change." },
        { h: "Current value", t: "Measures that reflect conditions at the reporting date: **fair value** (the price in an orderly sale between market participants), **value in use** and **current cost**. An example is revaluing property." },
        { h: "Substance over form", t: "Record **economic reality**, not legal form. A 'sale' bought back at a higher price is a **loan**. Hire purchase goods are an asset before title passes; goods are sold on delivery though the seller keeps title until paid." }
      ],
      visual: {
        kind: "compare", title: "Measuring an asset",
        cols: ["Historical cost", "Current value"],
        rows: [
          { h: "Based on", cells: ["Price paid when acquired", "Conditions at the reporting date"] },
          { h: "Examples", cells: ["Cost less depreciation", "Fair value, value in use, current cost"] },
          { h: "Strength", cells: ["Objective and easy to verify", "Up to date, more relevant"] },
          { h: "Weakness", cells: ["Out of date when prices change", "Needs estimates, harder to verify"] }
        ]
      },
      terms: [
        { t: "Prudence", d: "The exercise of caution when making judgements under uncertainty, so that assets and income are not overstated and liabilities and expenses are not understated." },
        { t: "Duality", d: "The idea that every transaction has two equal and opposite effects on the business." },
        { t: "Business entity concept", d: "The business is treated as separate from its owners for accounting purposes." },
        { t: "Historical cost", d: "Measuring an item at the amount paid or received when the transaction took place." },
        { t: "Fair value", d: "The price that would be received to sell an asset, or paid to transfer a liability, in an orderly transaction between market participants at the measurement date." },
        { t: "Substance over form", d: "Accounting for a transaction according to its economic reality rather than its legal form." }
      ],
      example: {
        scenario: "Lorne Ltd has a year ended 30 June 20X7. On 1 July 20X3 it bought a machine for $80,000, depreciated straight line over eight years with no residual value. At 30 June 20X7 a valuer says the machine could be sold for $47,000.",
        steps: [
          "Annual depreciation = $80,000 ÷ 8 = $10,000.",
          "Four years have passed (20X4, 20X5, 20X6, 20X7): accumulated depreciation = 4 x $10,000 = $40,000.",
          "Historical cost carrying amount = $80,000 - $40,000 = $40,000.",
          "The $47,000 is a current value (fair value), used only if the company revalues the asset.",
          "Under the cost model the machine stays at $40,000."
        ],
        answer: "At historical cost the machine is carried at $40,000; $47,000 is its fair value, which the cost model ignores."
      },
      traps: [
        { wrong: "Prudence means keeping profits as low as possible.", right: "Prudence is caution, not bias; deliberate understatement breaks neutrality." },
        { wrong: "A sole trader's business is the same as its owner in the books.", right: "In law they are the same, but the accounts treat the business as separate." },
        { wrong: "Legal ownership decides whether there is an asset.", right: "Substance over form: control of the economic benefits decides." },
        { wrong: "Historical cost reflects today's prices.", right: "It reflects the price when bought; current value reflects today's conditions." }
      ],
      check: {
        q: "A sole trader pays his family's grocery bill from the business bank account. How is it recorded?",
        options: ["As a business expense", "As drawings", "As a business asset"],
        answer: 1,
        why: "Under the business entity concept the business is separate from its owner, so private spending paid by the business is drawings, not an expense."
      }
    }
  },
  questions: [
    // b1a: going concern, accruals, materiality, offsetting, consistency
    {
      id: "b1a-01", o: "b1a", type: "num", marks: 2, diff: 2,
      stem: "Ardley Ltd has a year ended 31 December 20X5. The details of its electricity costs are below. What is the electricity expense in its statement of profit or loss for 20X5? Give your answer to the nearest $.",
      table: {
        caption: "Electricity, year ended 31 December 20X5",
        head: ["Item", "$"],
        rows: [
          ["Cash paid during 20X5", "3,600"],
          ["Owed at 1 January 20X5 for 20X4 use (paid in 20X5)", "300"],
          ["Owed at 31 December 20X5 for 20X5 use", "450"]
        ]
      },
      answer: { value: 3750, dp: 0, unit: "$" },
      steps: [
        "Cash paid in 20X5: $3,600.",
        "Less the opening accrual, which was 20X4's cost: $3,600 - $300 = $3,300.",
        "Add the closing accrual, used in 20X5 but unpaid: $3,300 + $450 = $3,750.",
        "Electricity expense for 20X5: $3,750."
      ],
      why: "Under the accruals concept the expense is the electricity used in the year: cash paid, less the amount that related to last year, plus the amount used but not yet paid.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1a-02", o: "b1a", type: "mc", marks: 2, diff: 2,
      stem: "Whitby Traders has a year ended 31 December 20X5. On 1 October 20X5 it paid $9,000 rent for the twelve months to 30 September 20X6. What is the rent expense for 20X5?",
      options: ["$9,000", "$6,750", "$2,250", "$750"],
      answer: 2,
      wrong: { 0: "This is the cash paid; nine months of it relate to 20X6.", 1: "This is the prepayment for 20X6, not the expense for 20X5.", 3: "This is one month's rent; October to December is three months." },
      why: "Three months (October to December) fall in 20X5: $9,000 x 3/12 = $2,250. The remaining $6,750 is a prepayment, a current asset at 31 December 20X5.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1a-03", o: "b1a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following best describes the going concern assumption?",
      options: [
        "The business will make a profit every year",
        "The business will continue in operation for the foreseeable future",
        "The business will pay all its debts within one month",
        "The business will keep the same owners for ever"
      ],
      answer: 1,
      wrong: { 0: "A loss-making business can still be a going concern.", 2: "Going concern is about continuing to trade, not paying all debts at once.", 3: "A change of owners does not end a going concern." },
      why: "Going concern assumes the entity will carry on trading for the foreseeable future, with no intention or need to liquidate or cut back its operations sharply.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1a-04", o: "b1a", type: "mc", marks: 2, diff: 2,
      stem: "Shortly after its year end, the bank withdraws all lending to Penmore Ltd and the directors decide to close the business. Its statements are not yet approved. What is the most likely effect on them?",
      options: [
        "None: the going concern basis applies until the company closes",
        "Assets are still carried at cost less accumulated depreciation",
        "Only the notes change; the figures stay the same",
        "Assets are measured at what they will realise"
      ],
      answer: 3,
      wrong: { 0: "Once closure is decided before approval, the going concern basis is no longer appropriate.", 1: "Cost less depreciation assumes the assets will be used in a continuing business.", 2: "The basis itself changes, so the figures change too." },
      why: "If the business is not a going concern, it cannot use its assets over their useful lives, so they are measured at the amounts they are expected to realise and the basis used is disclosed.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1a-05", o: "b1a", type: "mc", marks: 2, diff: 1,
      stem: "Information is material if leaving it out or misstating it could reasonably be expected to ________.\nWhich words correctly complete this sentence?",
      options: ["reduce the reported profit", "be noticed by the auditor", "influence the decisions of users", "exceed 1% of total assets"],
      answer: 2,
      wrong: { 0: "An item can be material whether it raises or lowers profit.", 1: "Materiality is judged by its effect on users, not on what the auditor notices.", 3: "No fixed percentage defines materiality." },
      why: "Materiality is about decisions: information is material if omitting, misstating or obscuring it could reasonably be expected to influence the decisions of the primary users.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1a-06", o: "b1a", type: "match", marks: 2, diff: 2,
      stem: "Is each statement about materiality true or false?",
      rows: [
        "An item can be material because of its nature even if small",
        "Materiality is the same fixed percentage for every company",
        "Immaterial items of a similar nature may be shown together as one line",
        "A material error may be left uncorrected if the directors prefer"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Materiality depends on size and nature in each entity's circumstances. Immaterial items may be aggregated with others, but material errors must be corrected.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-07", o: "b1a", type: "mc", marks: 2, diff: 2,
      stem: "At its year end Reid Ltd has trade receivables of $40,000 and trade payables of $25,000, with different customers and suppliers. How should these appear in its statement of financial position?",
      options: [
        "A net receivable of $15,000 under current assets",
        "Receivables of $40,000 and, separately, payables of $25,000",
        "A net payable of $15,000 under current liabilities",
        "Receivables of $65,000 under current assets"
      ],
      answer: 1,
      wrong: { 0: "Netting the two is offsetting, which is not allowed here.", 2: "The net figure is wrong in both amount and side, and offsetting is not allowed.", 3: "Payables are a liability; adding them to receivables makes no sense." },
      why: "Assets and liabilities are not offset unless a standard requires or permits it. Showing both gross amounts lets users see what is owed to and by the company.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1a-08", o: "b1a", type: "mc", marks: 2, diff: 2,
      stem: "When may a company change one of its accounting policies?",
      options: [
        "If a standard requires it or it gives reliable, more relevant information",
        "Whenever the change increases reported profit",
        "Whenever a new finance director is appointed",
        "Only once every five years, at a review of all policies"
      ],
      answer: 0,
      wrong: { 1: "Changing policy to raise profit breaks consistency and neutrality.", 2: "A new director is not a reason to change policy.", 3: "There is no fixed timetable for policy changes." },
      why: "Consistency requires policies to stay the same from period to period; a change is allowed only if a standard requires it or it results in reliable and more relevant information.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1a-09", o: "b1a", type: "mc", marks: 2, diff: 2,
      stem: "Each year Danvers Ltd switches between two inventory valuation methods, choosing whichever gives the higher profit. Which concept is it most clearly breaking?",
      options: ["Going concern", "Materiality", "Offsetting", "Consistency"],
      answer: 3,
      wrong: { 0: "Nothing suggests doubt over the company continuing.", 1: "The issue is changing methods, not the size of items.", 2: "No items are being netted against each other." },
      why: "Consistency requires the same policies from period to period so results can be compared; switching methods to suit the profit destroys comparability.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1a-10", o: "b1a", type: "mc", marks: 2, diff: 1,
      stem: "Consider these statements about the accruals concept.\n1. Revenue is recognised when cash is received from the customer.\n2. Expenses are recognised in the period to which they relate.\nWhich is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 describes cash accounting; statement 2 is the accruals concept.", 2: "Statement 1 is wrong: under accruals revenue is recognised when earned, not when cash arrives.", 3: "Statement 2 is right." },
      why: "Under the accruals concept income and expenses are recorded in the period the transactions occur, whatever the timing of cash.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1a-11", o: "b1a", type: "mc", marks: 2, diff: 3,
      stem: "Felton Ltd earns commission from an agency. In the year it received $11,500, of which $1,200 had been earned in the previous year. At the year end $2,100 had been earned but not yet received. What commission income is recognised for the year?",
      options: ["$11,500", "$10,600", "$14,800", "$12,400"],
      answer: 3,
      wrong: { 0: "This is the cash received, ignoring both timing adjustments.", 1: "This swaps the adjustments: adding last year's $1,200 and deducting this year's $2,100.", 2: "This adds last year's $1,200 instead of deducting it." },
      why: "Income earned in the year = $11,500 received - $1,200 earned last year + $2,100 earned but not received = $12,400. The $2,100 is accrued income, a current asset.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1a-12", o: "b1a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following apply the accruals concept?",
      options: [
        "Recording a sale only when the customer pays",
        "Recording electricity used in the year but not yet billed",
        "Expensing a full year's insurance on the day it is paid",
        "Charging depreciation over a machine's useful life",
        "Recording a purchase only when the supplier is paid"
      ],
      answer: [1, 3],
      wrong: { 0: "Waiting for cash is cash accounting, not accruals.", 2: "Cover for a later period should be a prepayment.", 4: "A credit purchase is recorded when the goods are received, not when paid." },
      why: "Accruals matches costs with the periods they relate to: electricity used is an accrued expense, and depreciation spreads a machine's cost over the periods that benefit from it.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1a-13", o: "b1a", type: "mc", marks: 2, diff: 3,
      stem: "Grange plc reports a profit of $8 million. Which of these items is most likely to be material despite being small in size?",
      options: [
        "A $900 error in the stationery expense",
        "A $1,500 difference in the petty cash count",
        "A $2,000 rounding difference in the depreciation charge for the year",
        "A $3,000 loan to a director, which law requires to be disclosed"
      ],
      answer: 3,
      wrong: { 0: "A small error in an ordinary expense is immaterial in size and nature.", 1: "A small cash difference is immaterial unless it points to wider fraud.", 2: "A rounding difference is neither large nor sensitive." },
      why: "Materiality depends on nature as well as size. A disclosure required by law about a transaction with a director matters to users even though the amount is small.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1a-14", o: "b1a", type: "match", marks: 2, diff: 2,
      stem: "Match each treatment to the concept it most clearly applies.",
      rows: [
        "A $15 stapler is expensed, not depreciated",
        "Assets are carried at cost less depreciation, as the business will keep trading",
        "Insurance paid for next year is shown as a prepayment",
        "The same depreciation method is used every year"
      ],
      cols: ["Accruals", "Materiality", "Consistency", "Going concern"],
      answer: [1, 3, 0, 2],
      why: "The stapler is too small to matter (materiality); cost-based carrying amounts assume the business continues (going concern); prepayments match costs to periods (accruals); using the same method each year is consistency.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1a-15", o: "b1a", type: "mc", marks: 2, diff: 3,
      stem: "Which statement about offsetting is FALSE?",
      options: [
        "Offsetting is allowed where a standard requires or permits it",
        "A bank loan may be shown net of unrelated trade receivables",
        "Showing gross amounts lets users see the full assets and liabilities",
        "Showing receivables net of an allowance for receivables is not offsetting"
      ],
      answer: 1,
      wrong: { 0: "This is true: offsetting is allowed only where a standard requires or permits it.", 2: "This is true: that is why offsetting is generally not allowed.", 3: "This is true: measuring an asset net of a valuation allowance is not offsetting." },
      why: "A loan and unrelated receivables are a separate liability and asset; netting them would hide the company's borrowing and its claims on customers.",
      rev: ["solve", "fact"]
    },

    // b1b: prudence, duality, business entity, historical cost and current value, substance over form
    {
      id: "b1b-01", o: "b1b", type: "mc", marks: 2, diff: 1,
      stem: "Martha runs a florist as a sole trader. She pays for a family holiday from the business bank account. How should this be recorded?",
      options: [
        "As drawings, reducing her capital",
        "As a travel expense in the statement of profit or loss",
        "As a non-current asset of the business",
        "It should not be recorded, as she owns the business"
      ],
      answer: 0,
      wrong: { 1: "The holiday is private, so it is not a business expense.", 2: "A holiday is not a resource the business controls.", 3: "The business bank balance fell, so the payment must be recorded." },
      why: "Under the business entity concept the business is separate from its owner, so business money spent on private items is drawings, which reduce the owner's capital.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1b-02", o: "b1b", type: "num", marks: 2, diff: 2,
      stem: "Tariq runs a shop as a sole trader. During the year the business made the payments and transfers below. What total should be recorded as drawings for the year? Give your answer to the nearest $.",
      table: {
        caption: "Items during the year",
        head: ["Item", "$"],
        rows: [
          ["Cash taken by Tariq for personal use", "6,000"],
          ["Goods for resale taken home for his family, at cost", "1,200"],
          ["Tariq's home telephone bill paid from the business account", "300"],
          ["The shop's telephone bill paid from the business account", "450"]
        ]
      },
      answer: { value: 7500, dp: 0, unit: "$" },
      steps: [
        "Cash taken for personal use: $6,000 (drawings).",
        "Goods taken for private use, at cost: $1,200 (drawings).",
        "Home telephone bill, a private cost: $300 (drawings).",
        "The shop's telephone bill is a business expense, not drawings.",
        "Total drawings = $6,000 + $1,200 + $300 = $7,500."
      ],
      why: "The business entity concept separates the owner's private spending from the business's. Cash, goods and private bills taken from the business are drawings; the shop's own phone bill is an expense.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1b-03", o: "b1b", type: "mc", marks: 2, diff: 2,
      stem: "Cobham Ltd bought a machine three years ago for $60,000. It is depreciated straight line over ten years with no residual value, and three full years' depreciation has been charged. Its fair value today is $45,000. At what amount is it carried under the historical cost (cost) model?",
      options: ["$45,000", "$60,000", "$18,000", "$42,000"],
      answer: 3,
      wrong: { 0: "This is the fair value, a current value the cost model does not use.", 1: "This is the original cost, before depreciation.", 2: "This is the accumulated depreciation, not the carrying amount." },
      why: "Carrying amount = cost less accumulated depreciation: $60,000 - (3 x $6,000) = $42,000. The fair value would be used only if the asset were revalued.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1b-04", o: "b1b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are current value measurement bases?",
      options: [
        "Historical cost",
        "Fair value",
        "The original invoice price",
        "Current cost",
        "Cost less accumulated depreciation"
      ],
      answer: [1, 3],
      wrong: { 0: "Historical cost reflects the price when the item was acquired.", 2: "The original invoice price is the historical cost.", 4: "Cost less depreciation is still based on the historical price." },
      why: "Current value measures reflect conditions at the reporting date: fair value, value in use (for assets), fulfilment value (for liabilities) and current cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1b-05", o: "b1b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following best describes prudence?",
      options: [
        "Reporting the lowest profit the rules allow",
        "Caution so that assets and income are not overstated",
        "Recording gains as soon as they are expected",
        "Valuing every asset at the amount paid for it"
      ],
      answer: 1,
      wrong: { 0: "Deliberately low profit is bias, which prudence does not allow.", 2: "Prudence warns against anticipating gains before they are earned.", 3: "That is historical cost, not prudence." },
      why: "Prudence is caution when making judgements under uncertainty, so that assets and income are not overstated and liabilities and expenses are not understated, without deliberate bias.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1b-06", o: "b1b", type: "mc", marks: 2, diff: 2,
      stem: "At its year end Ferris Fabrics holds a batch of cloth that cost $8,000. Because the fashion has changed, it can now be sold for only $6,800, with selling costs of $300. At what amount should the batch be included in inventory?",
      options: ["$8,000", "$6,500", "$6,800", "$1,500"],
      answer: 1,
      wrong: { 0: "Cost is higher than net realisable value, so it would overstate the asset.", 2: "This ignores the $300 selling costs.", 3: "This is the write-down, not the value of the inventory." },
      why: "Inventory is valued at the lower of cost and net realisable value. NRV = $6,800 - $300 = $6,500, below cost of $8,000, so the batch is carried at $6,500.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1b-07", o: "b1b", type: "match", marks: 2, diff: 2,
      stem: "Is each statement about prudence true or false?",
      rows: [
        "It allows profits to be understated deliberately to build hidden reserves",
        "It means caution when making estimates under uncertainty",
        "It supports neutral, unbiased financial statements",
        "It requires every asset to be written down to nil"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Prudence is caution, and the Conceptual Framework says it supports neutrality. It does not permit deliberate understatement, nor writing assets down below a fair measure.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1b-08", o: "b1b", type: "mc", marks: 2, diff: 3,
      stem: "Gallo Ltd transfers inventory costing $400,000 to a bank for $500,000, and must buy it back in twelve months for $550,000. Gallo keeps the goods in its warehouse. Applying substance over form, how should Gallo account for the deal?",
      options: [
        "As a sale of $500,000, removing the inventory",
        "As a sale of $550,000, with a profit of $150,000",
        "As a $500,000 loan, with $50,000 of finance cost",
        "As a purchase of inventory for $550,000"
      ],
      answer: 2,
      wrong: { 0: "Gallo keeps the risks and rewards of the goods, so in substance nothing was sold.", 1: "$550,000 is the repurchase price; there is no sale.", 3: "The inventory never left Gallo in substance, so it is not bought again." },
      why: "Gallo must buy the goods back at a fixed higher price, so the bank has in effect lent $500,000 secured on the inventory; the extra $50,000 is the cost of borrowing.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1b-09", o: "b1b", type: "mc", marks: 2, diff: 2,
      stem: "Bracken Ltd acquires a delivery van on hire purchase. Legal title passes to Bracken only after the last instalment, but Bracken uses the van from the start. How should Bracken record the van from the start?",
      options: [
        "As an expense each time an instalment is paid",
        "Not at all until the final instalment is paid",
        "As inventory held for resale",
        "As a non-current asset, with a liability"
      ],
      answer: 3,
      wrong: { 0: "Expensing instalments ignores the asset Bracken controls.", 1: "Waiting for legal title follows form, not substance.", 2: "The van is used in the business, not held for sale." },
      why: "In substance Bracken controls the van and enjoys its benefits, so it records it as a non-current asset with a liability for the amounts still owed, even before legal title passes.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1b-10", o: "b1b", type: "match", marks: 2, diff: 2,
      stem: "Applying duality, match each transaction to its effect on the accounting equation.",
      rows: [
        "Repays $3,000 of a bank loan",
        "Buys goods for resale on credit",
        "The owner pays $10,000 of savings into the business bank",
        "Pays cash for a new machine"
      ],
      cols: ["Assets up, capital up", "Assets down, liabilities down", "Assets up, liabilities up", "One asset up, another down"],
      answer: [1, 2, 0, 3],
      why: "Every transaction has two equal effects. Repaying a loan cuts cash and the loan; a credit purchase adds inventory and payables; capital introduced adds cash and capital; buying a machine for cash swaps one asset for another.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1b-11", o: "b1b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. In law, a sole trader's business is a separate legal person from its owner.\n2. In the accounts, a sole trader's business is treated as separate from its owner.\nWhich is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: a sole trader and the business are one person in law; statement 2 is right.", 2: "Statement 1 is wrong: only a company is a separate legal person.", 3: "Statement 2 is right: the business entity concept applies to every business." },
      why: "A sole trader has no separate legal personality, but the business entity concept still separates the business's records from the owner's private affairs.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1b-12", o: "b1b", type: "mc", marks: 2, diff: 1,
      stem: "Recording each transaction as a debit and a credit of equal amount follows the ________ concept.\nWhich word correctly completes this sentence?",
      options: ["prudence", "consistency", "duality", "entity"],
      answer: 2,
      wrong: { 0: "Prudence is about caution in judgements, not two-sided recording.", 1: "Consistency is about using the same methods each period.", 3: "The entity concept separates the business from its owner." },
      why: "Duality recognises that every transaction has two equal effects, which is the basis of double-entry bookkeeping.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1b-13", o: "b1b", type: "mc", marks: 2, diff: 2,
      stem: "What is the main weakness of historical cost when prices have been rising for several years?",
      options: [
        "It needs a valuer each year, which is costly",
        "It cannot be checked against any document",
        "Assets bought years ago may be shown well below their current value",
        "It makes the statements depend on management estimates of market prices"
      ],
      answer: 2,
      wrong: { 0: "Historical cost needs no valuation; that is a cost of current value.", 1: "Historical cost is easy to verify from invoices.", 3: "Reliance on market estimates is a weakness of current value." },
      why: "Historical cost records the price at acquisition, so after years of rising prices older assets may be shown at amounts far below what they are worth today, and profits may look overstated.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1b-14", o: "b1b", type: "mr", marks: 2, diff: 3,
      stem: "Which TWO of the following treatments apply substance over form?",
      options: [
        "Recording a sale on delivery though the seller keeps title until paid",
        "Recording land at the price paid for it",
        "Recording a 'sale' that must be repurchased at a higher price as a loan",
        "Showing receivables and payables separately",
        "Using the same depreciation method every year"
      ],
      answer: [0, 2],
      wrong: { 1: "Recording land at its purchase price applies historical cost.", 3: "Showing gross amounts applies the no-offsetting rule.", 4: "Using the same method applies consistency." },
      why: "Both follow economic reality: control of the goods passes to the buyer on delivery, so the sale is made even though title is kept until payment, and a sale with a fixed higher buyback is in effect secured borrowing.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1b-15", o: "b1b", type: "mc", marks: 2, diff: 2,
      stem: "Nell's Cafe buys kitchen equipment for $5,000 on credit. Applying duality, what are the two effects?",
      options: [
        "Non-current assets rise by $5,000 and payables rise by $5,000",
        "Non-current assets rise by $5,000 and cash falls by $5,000",
        "Expenses rise by $5,000 and payables rise by $5,000",
        "Non-current assets rise by $5,000 and capital rises by $5,000"
      ],
      answer: 0,
      wrong: { 1: "No cash has been paid yet; the purchase was on credit.", 2: "Equipment used for years is an asset, not an expense.", 3: "The supplier, not the owner, provided the finance." },
      why: "Every transaction has two equal effects. Buying equipment on credit adds a non-current asset and a liability to the supplier of the same amount.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1a-16", o: "b1a", type: "mc", marks: 2, diff: 2,
      stem: "Pellow Ltd makes packaging. Shortly before its year end its main customer, which bought 70% of its output, went into liquidation. The directors have decided to stop trading and sell the company's assets within three months of the year end. The accountant, Kit, is preparing the year's financial statements. On what basis should they be prepared?",
      options: [
        "The going concern basis, with a note on the lost customer",
        "A basis other than going concern, such as a break-up basis",
        "The going concern basis, as trading continued at the year end",
        "The accruals basis alone, as going concern is optional"
      ],
      answer: 1,
      wrong: { 0: "A note does not cure the wrong basis: the directors intend to stop trading, so the going concern assumption fails.", 2: "What matters is whether the business will carry on in the foreseeable future, not whether it was trading at the year end.", 3: "Going concern is an underlying assumption, not optional; when it fails, a different basis is used." },
      why: "Statements are prepared on a going concern basis unless management intends to liquidate or stop trading. Here it does, so a basis such as break-up values is used, with the basis disclosed.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1b-16", o: "b1b", type: "mc", marks: 2, diff: 1,
      stem: "Gwilym Rhys runs a bicycle repair shop as a sole trader. He paid for a family holiday costing $3,000 from the business bank account, and his bookkeeper recorded it as a travel expense of the business. Gwilym says it makes no difference, as he owns the business and the money is his. Which concept does the bookkeeper's treatment breach?",
      options: [
        "The going concern concept",
        "The business entity concept",
        "The accruals concept",
        "The materiality concept"
      ],
      answer: 1,
      wrong: { 0: "Going concern is about whether the business will continue; it is not about separating the owner's spending.", 2: "Accruals is about matching income and expenses to the period; the holiday is not a business expense in any period.", 3: "Materiality is about whether an error matters, not about whose spending it is." },
      why: "Under the business entity concept the business is accounted for apart from its owner, even when the law does not separate them. The holiday is drawings, which reduce capital, not an expense.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1a-17", o: "b1a", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about the accounting concepts true or false?",
      rows: [
        "Under the accruals concept, income is recognised when cash is received",
        "Going concern assumes the business will be sold within 12 months",
        "An item is material only if it is more than 5% of profit",
        "Consistency means an accounting policy can never be changed"
      ],
      cols: ["True","False"],
      answer: [1,1,1,1],
      why: "All four are false. Accruals recognises income when earned; going concern assumes the business continues; materiality is a judgement of whether users' decisions could change, not a fixed percentage; a policy may change if the change gives more relevant, reliable information.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: []
};
