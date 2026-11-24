// ACCA TX-UK part E2: Taxable total profits. Original content (see acca/tools/FORMAT.md); Finance Act 2025, financial
// year 2025 (1 April 2025 to 31 March 2026).
(window.ACCA_TX_DATA = window.ACCA_TX_DATA || {}).e2 = {
  lessons: {
    e2a: {
      cap: "Adjusting profit",
      tldr: "Start from profit before tax, add back what tax does not allow, take out income taxed elsewhere, then deduct capital allowances.",
      icon: "layers",
      points: [
        { h: "The method", t: "Begin with the **profit before tax** in the accounts. Add back expenses that are not allowable, deduct income that is exempt or taxed under another heading, then deduct **capital allowances**." },
        { h: "Capital, not revenue", t: "Add back **depreciation**, losses on disposal, the cost of capital items, legal fees on buying assets and repairs needed to make a newly bought asset usable. Repairs that restore an asset are allowable." },
        { h: "Entertaining and gifts", t: "**Customer** entertaining is disallowed; **staff** entertaining is allowable. A gift to a customer is allowable only if it carries a clear advert, costs **£50 or less** a person a year and is not food, drink, tobacco or vouchers." },
        { h: "Fines and donations", t: "Fines on the company are disallowed, but an employee's parking fine on company business is allowable. **Qualifying charitable donations** are added back and deducted from total profits instead; a small trade-related gift to a local charity is allowable." },
        { h: "Cars and staff", t: "A company makes **no private-use adjustment**: costs of cars and benefits for staff are allowable, and the employee pays tax on the benefit. Leasing a car with CO2 over **50 g/km** has 15% of the lease cost disallowed." },
        { h: "Income to take out", t: "Deduct **interest** received (taxed as loan relationship income), **rents** (property income), **dividends** (exempt) and profits on disposals (dealt with as gains). Interest paid for a non-trading purpose is added back." },
        { h: "Lease premiums", t: "A tenant paying a premium for a **short lease** of trading premises deducts, each year, the amount taxed on the landlord divided by the lease's length in years." },
        { h: "Pre-trading expenditure", t: "Revenue spending in the **7 years** before trade starts, of a kind that would be allowable, is treated as incurred on the first day of trading." }
      ],
      visual: {
        kind: "compare", title: "Common adjustments to profit before tax",
        cols: ["Add back", "Deduct", "No adjustment"],
        rows: [
          { h: "Spending", cells: ["Depreciation; capital costs", "Lease premium deduction", "Repairs that restore an asset"] },
          { h: "People", cells: ["Customer entertaining", "Capital allowances", "Staff entertaining; directors' pay"] },
          { h: "Gifts and fines", cells: ["Food or drink gifts; company fines", "None", "Branded gifts up to £50"] },
          { h: "Income", cells: ["Non-trade interest paid", "Interest, rent, dividends received", "Trading income"] }
        ]
      },
      terms: [
        { t: "Tax-adjusted trading profit", d: "The accounting profit after removing items that tax law does not allow or taxes elsewhere, and after capital allowances." },
        { t: "Disallowable expenditure", d: "Spending charged in the accounts that cannot be deducted in working out taxable trading profit." },
        { t: "Pre-trading expenditure", d: "Revenue spending in the seven years before a trade starts, treated as incurred on the first day of trading." },
        { t: "Lease premium", d: "A lump sum paid by a tenant to a landlord for the grant of a lease." }
      ],
      example: {
        scenario: "Movriva Ltd's profit before tax for the year ended 31 March 2026 is £300,000. It includes: depreciation £25,000; entertaining customers £3,000; staff party £2,000; food hampers with the company logo given to 40 customers at £30 each, £1,200; bank interest received £4,000; dividends received £6,000. Capital allowances are £18,000.",
        steps: [
          "Start: profit before tax £300,000.",
          "Add back depreciation £25,000 (capital), customer entertaining £3,000 and the food hampers £1,200 (food is never an allowable gift).",
          "The staff party is allowable: no adjustment.",
          "Deduct bank interest £4,000 (loan relationship income) and dividends £6,000 (exempt): £300,000 + £29,200 − £10,000 = £319,200.",
          "Deduct capital allowances: £319,200 − £18,000 = £301,200."
        ],
        answer: "Tax-adjusted trading profit is £301,200; the interest is taxed separately as loan relationship income and the dividends are not taxed."
      },
      traps: [
        { wrong: "Add back the private use of a company car.", right: "A company makes no private-use adjustment; the employee is taxed on the benefit instead." },
        { wrong: "All gifts to customers are disallowed.", right: "Branded gifts of £50 or less a person a year are allowable, unless food, drink, tobacco or vouchers." },
        { wrong: "Charitable donations are trading expenses.", right: "Qualifying donations are added back and deducted from total profits; only small local trade-related gifts stay in." },
        { wrong: "Interest received is trading income.", right: "For a normal trading company it is a non-trading loan relationship credit, so it is deducted from trading profit." },
        { wrong: "Staff entertaining is disallowed like customer entertaining.", right: "Entertaining staff is allowable; only entertaining customers and other outsiders is added back." }
      ],
      check: {
        q: "A company's accounts charge £8,000 of depreciation. What adjustment is made in working out its tax-adjusted trading profit?",
        options: ["Add back £8,000", "Deduct £8,000", "No adjustment"],
        answer: 0,
        why: "Depreciation is not allowable; capital allowances are given instead, so it is added back."
      }
    },
    e2b: {
      cap: "Capital allowances",
      tldr: "Companies get full expensing on new main-pool plant, 50% on new special-rate plant, the AIA on the rest, then 18% or 6% WDAs.",
      icon: "factory",
      points: [
        { h: "Full expensing", t: "A **100% first-year allowance** for companies on **new and unused** main-pool plant and machinery, with no limit. Cars and second-hand assets do not qualify." },
        { h: "50% first-year allowance", t: "New and unused **special rate** assets, such as integral features and long-life assets, get a 50% FYA. The other half joins the special rate pool after the WDA, so its WDAs start **next period**." },
        { h: "Annual investment allowance", t: "100% on up to **£1,000,000** a year of spending on plant, new or second-hand, but **not cars**. It is best used on special rate spending and on second-hand plant, which get no full expensing." },
        { h: "Writing down allowances", t: "**18%** on the main pool and **6%** on the special rate pool, on the balance after additions and disposals. Both are cut in proportion for a period shorter than 12 months." },
        { h: "Cars", t: "New zero-emission cars get a **100% FYA**; cars of 1-50 g/km join the main pool (18%); cars over 50 g/km the special rate pool (6%). A company makes **no private-use** restriction." },
        { h: "Disposals", t: "From a pool, deduct the **lower of proceeds and cost**. Proceeds of a **fully expensed** or super-deduction asset are a balancing charge; for a 50% FYA asset, half is a charge and half leaves the pool." },
        { h: "Small pools", t: "If a pool's balance before the WDA is **£1,000 or less**, the whole balance can be claimed as the allowance." },
        { h: "Structures and buildings", t: "New non-residential buildings get a **3%** a year straight-line allowance on their cost, excluding land, from when they come into use." }
      ],
      visual: {
        kind: "compare", title: "Which allowance a company's spending gets",
        cols: ["Asset", "First allowance", "Then"],
        rows: [
          { h: "New main-pool plant", cells: ["Machinery, furniture, vans", "100% full expensing", "Proceeds taxed as balancing charge"] },
          { h: "New special-rate plant", cells: ["Integral features, long-life assets", "AIA, then 50% FYA", "Balance to pool at 6%"] },
          { h: "Second-hand plant", cells: ["Any plant bought used", "AIA up to £1,000,000", "Excess to main pool at 18%"] },
          { h: "Cars", cells: ["New zero-emission car", "100% FYA", "Other cars: 18% or 6%"] }
        ]
      },
      terms: [
        { t: "Full expensing", d: "A 100% first-year allowance for companies on new and unused main-pool plant and machinery, with no upper limit." },
        { t: "Annual investment allowance", d: "A 100% allowance on up to £1,000,000 a year of spending on plant and machinery other than cars." },
        { t: "Writing down allowance", d: "An annual allowance of a percentage of a pool's balance: 18% for the main pool and 6% for the special rate pool." },
        { t: "Special rate pool", d: "The pool for integral features, long-life assets, thermal insulation and cars emitting over 50 g/km, with a 6% WDA." },
        { t: "Balancing charge", d: "An amount added to taxable profit when disposal proceeds exceed the allowances still to be given, taking back allowances given." }
      ],
      example: {
        scenario: "Ervira Ltd, year ended 31 March 2026. Main pool brought forward £70,000; special rate pool £30,000. It bought a new machine for £160,000, a second-hand lorry for £40,000, a new lighting system (an integral feature) for £90,000 and a car with CO2 of 35 g/km for £18,000. It sold an old machine from the main pool for £6,000, below its cost.",
        steps: [
          "New machine: full expensing, £160,000.",
          "AIA on the lighting system £90,000 and the lorry £40,000: £130,000, within the £1,000,000 limit.",
          "Main pool: £70,000 + car £18,000 − proceeds £6,000 = £82,000; WDA 18% = £14,760.",
          "Special rate pool: £30,000 x 6% = £1,800.",
          "Total = £160,000 + £130,000 + £14,760 + £1,800 = £306,560."
        ],
        answer: "Capital allowances of £306,560; main pool carried forward £67,240 and special rate pool £28,200."
      },
      traps: [
        { wrong: "Full expensing is capped at £1,000,000.", right: "Full expensing has no limit; the £1,000,000 cap is the AIA's." },
        { wrong: "Second-hand plant gets full expensing.", right: "Only new and unused plant qualifies; second-hand plant needs the AIA or WDAs." },
        { wrong: "Restrict allowances for a director's private use.", right: "Companies never restrict for private use; the director is taxed on a benefit." },
        { wrong: "Proceeds of a fully expensed asset come off the main pool.", right: "They are a balancing charge in the period of disposal." },
        { wrong: "The 50% FYA balance gets a WDA at once.", right: "The balance joins the special rate pool after the WDA, so its 6% starts next period." },
        { wrong: "Cut full expensing and the 50% FYA in a short period.", right: "Only the AIA limit and WDAs are cut for a short period; first-year allowances are given in full." },
        { wrong: "Plant charged in repairs stays a repair.", right: "New partitions or equipment inside an expense line are capital: add them back and claim capital allowances on them." }
      ],
      check: {
        q: "A company buys a new, unused machine for £50,000. Which allowance gives it the most relief now?",
        options: ["Full expensing at 100%", "A writing down allowance at 18%", "A 50% first-year allowance"],
        answer: 0,
        why: "New and unused main-pool plant bought by a company qualifies for full expensing: 100% of the cost in the period, with no limit."
      }
    },
    e2c: {
      cap: "Property income",
      tldr: "A company's lettings form one property business, worked out on accruals, with loan interest left to the loan relationship rules.",
      icon: "building",
      points: [
        { h: "One business", t: "All of a company's **UK lettings** are pooled as one property business, so a loss on one property is set against profits on others." },
        { h: "Accruals basis", t: "A company always uses the **accruals basis**: rent and expenses belong to the period they relate to, whenever cash moves. There is no cash basis and no rent-a-room relief for companies." },
        { h: "Allowable expenses", t: "Repairs, insurance, agents' fees, and the **replacement** of furniture in a let home (the new item's cost less anything got for the old one). Improvements and first-time furnishing are capital." },
        { h: "Interest is separate", t: "Interest on a loan to buy or improve a let property is **not** a property expense: it is a **non-trading loan relationship debit**." },
        { h: "Premiums on short leases", t: "When a company grants a lease of **50 years or less** for a premium, the landlord is taxed on the premium less 2% for each year of the lease after the first: P − (P x 2% x (n − 1))." },
        { h: "A property loss", t: "Set first against the company's **total profits** of the same period. Any excess is carried forward against total profits of later periods." }
      ],
      visual: {
        kind: "flow", title: "From rents to property business profit",
        steps: [
          { h: "Rents accrued", t: "Rent for the months of the accounting period, plus any taxable premium" },
          { h: "Less allowable costs", t: "Repairs, insurance, agents, replacement furniture, all on accruals" },
          { h: "Leave out interest", t: "Loan interest goes to the loan relationship rules" },
          { h: "Profit or loss", t: "A profit joins total profits; a loss is set against them" }
        ]
      },
      terms: [
        { t: "Property business", d: "All of a person's or company's UK lettings, treated together as one source of income." },
        { t: "Accruals basis", d: "Recording income and expenses in the period they relate to, not when cash is received or paid." },
        { t: "Replacement furniture relief", d: "A deduction for the cost of replacing furniture and other items in a let home, less any amount got for the old item." },
        { t: "Property loss", d: "A loss of a property business, which a company sets against its total profits of the same and later periods." }
      ],
      example: {
        scenario: "Obrenza Ltd lets two buildings. Building A is let all year at £30,000 a year. Building B was first let on 1 October 2025 at £16,000 a year. For the year ended 31 March 2026 its costs are repairs £5,000 and insurance £1,800; it pays interest of £7,000 on the loan used to buy Building B.",
        steps: [
          "Rent accrued: Building A £30,000; Building B £16,000 x 6/12 = £8,000; total £38,000.",
          "Allowable costs: repairs £5,000 + insurance £1,800 = £6,800.",
          "The loan interest of £7,000 is left out: it is a non-trading loan relationship debit.",
          "Property business profit = £38,000 − £6,800 = £31,200."
        ],
        answer: "Property income of £31,200; the £7,000 of interest is dealt with under the loan relationship rules."
      },
      traps: [
        { wrong: "Deduct the mortgage interest from rents.", right: "A company's interest on a property loan is a non-trading loan relationship debit, not a property expense." },
        { wrong: "Use the cash basis for small lettings.", right: "Companies always use the accruals basis." },
        { wrong: "A property loss is carried back.", right: "It is set against total profits of the same period, then carried forward." },
        { wrong: "The whole premium is taxed.", right: "For a lease of 50 years or less, deduct 2% for each year after the first." }
      ],
      check: {
        q: "On what basis does a company work out its property income?",
        options: ["The cash basis", "The accruals basis", "Whichever basis it chooses"],
        answer: 1,
        why: "Companies always use the accruals basis for property income: rents and costs are matched to the period they relate to."
      }
    },
    e2d: {
      cap: "Trading losses",
      tldr: "A company relieves a trading loss against total profits now, then of the last 12 months, or carries it forward against future total profits.",
      icon: "arrows",
      points: [
        { h: "Current period", t: "A claim sets the loss against the company's **total profits** of the loss period, before qualifying charitable donations. The claim is all or nothing." },
        { h: "Carry back 12 months", t: "After a current-period claim, any loss left can be set against total profits of the **previous 12 months**, again all or nothing. Part of a longer earlier period is time-apportioned." },
        { h: "Carry forward", t: "Any loss not relieved is carried forward against **total profits** of later periods. The company chooses **how much** to claim, so it can keep profit to cover its donations." },
        { h: "Terminal loss", t: "A loss of the **final 12 months** of trading can be carried back **36 months**, later periods first." },
        { h: "Donations may be wasted", t: "Relief comes before qualifying charitable donations, so a claim can leave donations **unrelieved**; they cannot be carried forward." },
        { h: "Time limit", t: "Claims for the current period and carry-back must be made within **2 years** of the end of the loss-making period." },
        { h: "Choosing the claim", t: "Compare the **rate of tax saved** (19%, 25%, or 26.5% where marginal relief applies), how **soon** relief comes, and whether donations would be wasted." }
      ],
      visual: {
        kind: "flow", title: "Relieving a company's trading loss",
        steps: [
          { h: "Total profits now", t: "Claim against all profits of the loss period, before donations" },
          { h: "Previous 12 months", t: "Then carry back against total profits of the prior 12 months" },
          { h: "Carry forward", t: "Any remainder against later total profits, in amounts the company chooses" },
          { h: "Final 12 months", t: "On cessation, carry back 36 months, later periods first" }
        ]
      },
      terms: [
        { t: "Trading loss", d: "A negative tax-adjusted trading profit for an accounting period, after capital allowances." },
        { t: "Carry-back relief", d: "Setting a trading loss against total profits of the 12 months before the loss period, after a current-period claim." },
        { t: "Terminal loss", d: "A loss of the final 12 months of a trade, which a company can carry back against total profits of the previous 36 months." },
        { t: "Unrelieved donations", d: "Qualifying charitable donations left with no profits to cover them after loss relief; they are lost." }
      ],
      example: {
        scenario: "Clavalto Ltd made a trading loss of £80,000 in the year ended 31 March 2026, when it also had loan relationship income of £6,000. In the year ended 31 March 2025 it had trading profit of £90,000, property income of £4,000 and paid a qualifying charitable donation of £1,000. It wants relief as soon as possible.",
        steps: [
          "Current period: set £6,000 of the loss against total profits of the year to 31 March 2026, which become nil.",
          "Loss left: £80,000 − £6,000 = £74,000.",
          "Carry back against total profits of the year to 31 March 2025: £90,000 + £4,000 = £94,000; £94,000 − £74,000 = £20,000.",
          "Deduct the donation: TTP for the year to 31 March 2025 = £20,000 − £1,000 = £19,000.",
          "The whole loss is relieved; nothing is carried forward."
        ],
        answer: "TTP is nil for the year to 31 March 2026 and £19,000 for the year to 31 March 2025, with the loss fully relieved."
      },
      traps: [
        { wrong: "Carry back without a current-period claim.", right: "The loss must first be set against total profits of the loss period." },
        { wrong: "Restrict a carry-back claim to save donations.", right: "Current-period and carry-back claims are all or nothing; only carried-forward claims can be restricted." },
        { wrong: "Losses are set only against trading profits.", right: "A company's trading loss is set against total profits, including gains and interest." },
        { wrong: "Unrelieved donations are carried forward.", right: "They are simply lost." },
        { wrong: "Carry back 36 months whenever the loss is large.", right: "Only a loss of the final 12 months of trading goes back 36 months." }
      ],
      check: {
        q: "Against what does a company set a trading loss in a current-period claim?",
        options: ["Its trading profit only", "Its total profits of that period", "Its chargeable gains only"],
        answer: 1,
        why: "A company's current-period claim sets the trading loss against its total profits of the loss period, before qualifying charitable donations."
      }
    },
    e2e: {
      cap: "Loan relationships",
      tldr: "Interest for the trade sits in trading profit; other interest is a non-trading credit or debit, all on the accruals basis.",
      icon: "coins",
      points: [
        { h: "What is covered", t: "A company's **interest** received and paid, and the costs of raising loan finance, are dealt with under the **loan relationship** rules." },
        { h: "Trading purpose", t: "Interest on a loan taken for the **trade**, such as an overdraft for working capital or a loan to buy machinery or trading premises, is a trading expense." },
        { h: "Non-trading purpose", t: "Interest on a loan to buy an **investment property** or **shares** in another company is a **non-trading debit**." },
        { h: "Interest received", t: "For a normal trading company, interest on **bank deposits** and loan notes it holds is a **non-trading credit**." },
        { h: "Accruals basis", t: "Credits and debits follow the **accounts**: the interest for the period, not the cash received or paid." },
        { h: "Tax interest", t: "Interest paid on **late corporation tax** is a non-trading debit; interest received on **overpaid** tax is a non-trading credit." },
        { h: "In total profits", t: "Non-trading credits less debits give **loan relationship income**, which is added to total profits." },
        { h: "Costs of finance", t: "Arrangement fees and issue costs of a loan follow the **purpose** of the loan: trading or non-trading." }
      ],
      visual: {
        kind: "compare", title: "Where interest goes",
        cols: ["Item", "Treatment"],
        rows: [
          { h: "Loan for the trade", cells: ["Overdraft, loan for machinery or premises", "Trading expense"] },
          { h: "Loan for investment", cells: ["Let property or shares in another company", "Non-trading debit"] },
          { h: "Interest received", cells: ["Bank deposit, loan notes held", "Non-trading credit"] },
          { h: "Tax interest", cells: ["On late or overpaid corporation tax", "Non-trading debit or credit"] }
        ]
      },
      terms: [
        { t: "Loan relationship", d: "A money debt owed to or by a company, such as a bank loan, deposit or loan notes, whose interest is taxed under special rules." },
        { t: "Non-trading credit", d: "Loan relationship income not arising from the trade, such as bank deposit interest received." },
        { t: "Non-trading debit", d: "A loan relationship cost not incurred for the trade, such as interest on a loan to buy an investment property." },
        { t: "Loan relationship income", d: "The net of a company's non-trading credits and debits, included in its total profits." }
      ],
      example: {
        scenario: "Clavasta Ltd's accounts for the year ended 31 March 2026 show: bank deposit interest receivable £9,000; interest on a loan to buy machinery £4,000; interest on a loan to buy a let warehouse £3,500; interest received on overpaid corporation tax £300.",
        steps: [
          "Interest on the machinery loan is for the trade: a trading expense, already deducted in the accounts.",
          "Non-trading credits: bank interest £9,000 + interest on overpaid tax £300 = £9,300.",
          "Non-trading debit: interest on the warehouse loan £3,500.",
          "Loan relationship income = £9,300 − £3,500 = £5,800, added to total profits.",
          "In the trading profit computation, deduct the £9,300 of credits and add back the £3,500 debit."
        ],
        answer: "Loan relationship income is £5,800; only the machinery loan interest stays in trading profit."
      },
      traps: [
        { wrong: "Tax interest on the cash received.", right: "Loan relationships follow the accruals basis of the accounts." },
        { wrong: "Interest on a let property loan reduces property income.", right: "For a company it is a non-trading loan relationship debit." },
        { wrong: "Bank interest received is trading income.", right: "For a normal trading company it is a non-trading credit." },
        { wrong: "Interest on late tax is disallowed.", right: "It is a non-trading loan relationship debit." }
      ],
      check: {
        q: "A trading company receives interest on its bank deposit account. How is it taxed?",
        options: ["As trading income", "As a non-trading loan relationship credit", "It is exempt"],
        answer: 1,
        why: "Interest received by a normal trading company is not from its trade, so it is a non-trading loan relationship credit."
      }
    },
    e2f: {
      cap: "Taxable total profits",
      tldr: "Add trading, loan relationship and property income and net gains; deduct loss reliefs, then donations paid, to reach taxable total profits.",
      icon: "target",
      points: [
        { h: "Total profits", t: "Tax-adjusted **trading profit** + **loan relationship income** + **property income** + net **chargeable gains** (gains less capital losses)." },
        { h: "Dividends", t: "Dividends received are **exempt**: they are left out of total profits, though dividends from companies outside the group are added in finding the rate of tax (augmented profits)." },
        { h: "Loss reliefs", t: "Deduct trading and property losses set against total profits: those of the period, carried back or carried forward." },
        { h: "Qualifying charitable donations", t: "Donations to charity **paid** in the period are deducted last, from total profits after loss reliefs. Companies pay them gross." },
        { h: "Paid, not accrued", t: "A donation accrued but not paid by the period end is deducted in the period it is **paid**." },
        { h: "Excess donations", t: "Donations above the profits left are **unrelieved**: they cannot be carried back or forward." },
        { h: "Taxable total profits", t: "What is left is **taxable total profits** (TTP), the figure corporation tax is charged on." }
      ],
      visual: {
        kind: "flow", title: "The taxable total profits pro forma",
        steps: [
          { h: "Trading profit", t: "After adjustments and capital allowances" },
          { h: "Add other income", t: "Loan relationship income, property income, net gains" },
          { h: "Total profits", t: "Dividends received are left out" },
          { h: "Less loss reliefs", t: "Trading and property losses claimed against total profits" },
          { h: "Less donations", t: "Qualifying charitable donations paid in the period" },
          { h: "TTP", t: "Taxable total profits, charged to corporation tax" }
        ]
      },
      terms: [
        { t: "Total profits", d: "A company's trading profit, loan relationship income, property income and net chargeable gains for an accounting period." },
        { t: "Qualifying charitable donation", d: "A gift of money by a company to a charity, deducted from total profits in the period it is paid." },
        { t: "Taxable total profits", d: "Total profits less loss reliefs and qualifying charitable donations: the amount charged to corporation tax." },
        { t: "Augmented profits", d: "Taxable total profits plus dividends received from companies outside the group, used to find the rate of corporation tax." }
      ],
      example: {
        scenario: "Elkonia Ltd, year ended 31 March 2026: trading profit £210,000; loan relationship income £3,000; property income £12,000; a chargeable gain of £20,000 and a capital loss brought forward of £5,000; a trading loss brought forward of £10,000, claimed in full; qualifying charitable donations paid £4,000; a dividend of £8,000 from an unconnected company.",
        steps: [
          "Net chargeable gains = £20,000 − £5,000 = £15,000.",
          "Total profits = £210,000 + £3,000 + £12,000 + £15,000 = £240,000.",
          "Less the trading loss brought forward: £240,000 − £10,000 = £230,000.",
          "Less donations paid: £230,000 − £4,000 = TTP £226,000.",
          "The dividend is not taxed; it is added only for augmented profits: £226,000 + £8,000 = £234,000."
        ],
        answer: "Taxable total profits are £226,000."
      },
      traps: [
        { wrong: "Include dividends received in TTP.", right: "Dividends are exempt; they only affect the rate through augmented profits." },
        { wrong: "Deduct donations in trading profit.", right: "Qualifying donations come off total profits, after loss reliefs." },
        { wrong: "Deduct the donations accrued.", right: "Only donations paid in the period are deducted." },
        { wrong: "Set a capital loss against trading profit.", right: "Capital losses reduce chargeable gains only." }
      ],
      check: {
        q: "Where are a company's qualifying charitable donations deducted?",
        options: ["From trading profit", "From total profits, after loss reliefs", "From the corporation tax liability"],
        answer: 1,
        why: "Qualifying charitable donations paid in the period are the last deduction from total profits, after loss reliefs, giving taxable total profits."
      }
    }
  },
  questions: [
    {
      id: "e2a-01", o: "e2a", type: "num", marks: 2, diff: 1,
      stem: "Dravixa Ltd's profit before tax for the year ended 31 March 2026 is £420,000, after the items in the table. What is its tax-adjusted trading profit before capital allowances? Give your answer to the nearest £.",
      table: { caption: "Dravixa Ltd: items in the statement of profit or loss", head: ["Item", "£"], rows: [["Depreciation", "38,000"], ["Entertaining customers", "6,400"], ["Staff summer party", "5,200"], ["Bank interest received", "3,600"], ["Dividends received", "12,000"], ["Profit on the sale of a van", "4,500"]] },
      answer: { value: 444300, dp: 0, unit: "£" },
      steps: [
        "Add back: depreciation £38,000 and customer entertaining £6,400; the staff party is allowable.",
        "Deduct: bank interest £3,600 (loan relationship income), dividends £12,000 (exempt) and the profit on the van £4,500 (capital).",
        "£420,000 + £44,400 − £20,100 = £444,300."
      ],
      why: "Depreciation and customer entertaining are not allowable; interest, dividends and capital profits are taken out of trading profit because they are taxed elsewhere or not taxed.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-02", o: "e2a", type: "mc", marks: 2, diff: 2,
      stem: "Varnondo Ltd gave the following gifts to customers in the year ended 31 March 2026, each carrying the company's logo. What amount must be added back in working out its tax-adjusted trading profit?",
      table: { caption: "Varnondo Ltd: gifts to customers", head: ["Gift", "Number", "Cost each (£)", "Total (£)"], rows: [["Pens", 200, 18, "3,600"], ["Food hampers", 50, 35, "1,750"], ["Leather diaries", 30, 55, "1,650"]] },
      options: ["£1,650", "£1,750", "£3,400", "£7,000"],
      answer: 2,
      wrong: {
        0: "This disallows only the diaries; food is never an allowable gift, whatever it costs.",
        1: "This disallows only the hampers; the diaries cost more than £50 each.",
        3: "The pens are allowable: branded, not food or drink, and under £50 each."
      },
      why: "A gift to a customer is allowable only if it carries a clear advert, costs £50 or less a person a year and is not food, drink, tobacco or vouchers. The hampers (£1,750) and the diaries (£1,650) fail: £3,400.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-03", o: "e2a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following costs in a company's accounts are allowable in working out its tax-adjusted trading profit?",
      options: [
        "A parking fine incurred by an employee on company business",
        "A fine for breaking health and safety rules",
        "The cost of the staff Christmas party",
        "Entertaining suppliers at a sports event",
        "Legal fees on buying a new factory"
      ],
      answer: [0, 2],
      wrong: {
        1: "A fine imposed on the company for breaking the law is not allowable.",
        3: "Entertaining anyone other than staff is disallowed.",
        4: "Legal fees on buying a capital asset are capital, so disallowed."
      },
      why: "Employees' parking fines on company business and staff entertaining are allowable trading expenses; company fines, entertaining outsiders and capital costs are not.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-04", o: "e2a", type: "num", marks: 2, diff: 2,
      stem: "Fravento Ltd began trading on 1 June 2025. Before that it spent the amounts in the table. What deduction can it claim for pre-trading expenditure in its first accounting period? Give your answer to the nearest £.",
      table: { caption: "Fravento Ltd: spending before trading began", head: ["Item", "When", "£"], rows: [["Rent of premises", "January to May 2025", "15,000"], ["Advertising the launch", "March 2025", "6,000"], ["Entertaining potential customers", "April 2025", "2,000"], ["Legal fees on buying the freehold", "February 2025", "4,000"], ["Market research", "May 2017", "3,000"]] },
      answer: { value: 21000, dp: 0, unit: "£" },
      steps: [
        "Allowable revenue items within 7 years before trading: rent £15,000 and advertising £6,000.",
        "Entertaining customers would be disallowed even after trading started; the legal fees are capital.",
        "Market research in May 2017 is more than 7 years before 1 June 2025, so it does not qualify.",
        "Deduction = £15,000 + £6,000 = £21,000, treated as incurred on 1 June 2025."
      ],
      why: "Pre-trading expenditure is allowed if it is incurred in the 7 years before trading starts and would have been allowable if the trade had already begun.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-05", o: "e2a", type: "mc", marks: 2, diff: 1,
      stem: "Kestessa Ltd leases a car with CO2 emissions of 72 grams per kilometre for its sales manager. The lease rental charged in its accounts is £9,600 a year. How much must be added back in working out its tax-adjusted trading profit?",
      options: ["£0", "£1,440", "£8,160", "£9,600"],
      answer: 1,
      wrong: {
        0: "Lease costs of cars with emissions over 50 g/km are partly disallowed.",
        2: "£8,160 is the allowable part, not the part added back.",
        3: "Only 15% of the rental is disallowed, not all of it."
      },
      why: "For a leased car with CO2 emissions above 50 g/km, 15% of the lease rental is disallowed: £9,600 x 15% = £1,440.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-06", o: "e2a", type: "num", marks: 2, diff: 2,
      stem: "On 1 April 2025 Feskamar Ltd paid a premium of £60,000 for a 12-year lease of a shop it uses for its trade. Its accounts charge amortisation of £5,000 for the year ended 31 March 2026. What deduction for the premium is allowed in working out its tax-adjusted trading profit for the year? Give your answer to the nearest £.",
      answer: { value: 3900, dp: 0, unit: "£" },
      steps: [
        "Amount taxed on the landlord = £60,000 − (£60,000 x 2% x (12 − 1)) = £60,000 − £13,200 = £46,800.",
        "Annual deduction = £46,800 ÷ 12 = £3,900.",
        "The amortisation of £5,000 is added back and £3,900 deducted instead."
      ],
      why: "A tenant of trading premises on a short lease deducts each year the part of the premium taxed on the landlord, spread over the lease's life.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-07", o: "e2a", type: "match", marks: 2, diff: 1,
      stem: "For each item in Sevira Ltd's statement of profit or loss, choose the adjustment needed to arrive at tax-adjusted trading profit.",
      rows: [
        "Depreciation of machinery",
        "Interest received on a bank deposit",
        "Training courses for staff",
        "A dividend received from another company"
      ],
      cols: ["Add back", "Deduct", "No adjustment"],
      answer: [0, 1, 2, 1],
      why: "Depreciation is added back (capital allowances are given instead); bank interest is a loan relationship credit and dividends are exempt, so both are deducted; staff training is an allowable revenue cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-08", o: "e2a", type: "mc", marks: 2, diff: 2,
      stem: "Stravella Ltd provides a car to its sales director, who uses it 30% privately. The running costs of £8,000 are charged in its accounts. What adjustment is needed in working out Stravella Ltd's tax-adjusted trading profit?",
      options: ["Add back £2,400", "No adjustment", "Add back £8,000", "Deduct £2,400"],
      answer: 1,
      wrong: {
        0: "A private-use adjustment applies to sole traders, not companies.",
        2: "The costs are incurred for the business, as part of the director's pay package.",
        3: "Nothing is deducted for private use."
      },
      why: "A company makes no private-use adjustment. The costs are allowable, and the director pays income tax on the car as a taxable benefit.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-09", o: "e2a", type: "num", marks: 2, diff: 2,
      stem: "Vaskova Ltd's profit before tax for the year ended 31 March 2026 is £300,000, after charging the items in the table to repairs. What is its tax-adjusted trading profit before capital allowances? Give your answer to the nearest £.",
      table: { caption: "Vaskova Ltd: costs charged to repairs", head: ["Item", "£"], rows: [["New roof on a second-hand warehouse, needed before it could be used", "25,000"], ["Repainting the existing offices", "7,000"], ["Building an extension to the offices", "40,000"]] },
      answer: { value: 365000, dp: 0, unit: "£" },
      steps: [
        "The roof was needed to make a newly bought asset usable: capital, add back £25,000.",
        "The extension is an improvement: capital, add back £40,000.",
        "Repainting restores an existing asset: allowable.",
        "£300,000 + £25,000 + £40,000 = £365,000."
      ],
      why: "Repairs that restore an asset to its former state are revenue; spending that improves an asset, or makes a newly bought asset fit for use, is capital and disallowed.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-10", o: "e2a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about Liskilda Ltd, a trading company. 1: A gift aid donation it pays to a national charity is deducted from its total profits, not its trading profit. 2: Interest it pays on a loan used to buy an investment property is deducted in arriving at its trading profit. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is false: interest on a non-trading loan is a non-trading loan relationship debit.",
        2: "Statement 2 is false, so both cannot be correct.",
        3: "Statement 1 is true: a qualifying charitable donation comes off total profits."
      },
      why: "Qualifying charitable donations are added back to trading profit and deducted from total profits. Interest on a loan for an investment property is non-trading, so it is added back too.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-11", o: "e2a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following costs in a company's accounts is NOT added back in working out its tax-adjusted trading profit?",
      options: [
        "Depreciation of office equipment",
        "Legal fees for renewing a 10-year lease of its offices",
        "A fine for filing its accounts late",
        "Entertaining overseas customers"
      ],
      answer: 1,
      wrong: {
        0: "Depreciation is always added back.",
        2: "A fine on the company is not allowable.",
        3: "Entertaining customers, from the UK or abroad, is disallowed."
      },
      why: "Legal fees for renewing a short lease (50 years or less) are an allowable revenue expense, even though fees for the grant of a new lease are capital.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-12", o: "e2a", type: "num", marks: 2, diff: 3,
      stem: "Halveria Ltd's profit before tax for the year ended 31 March 2026 is £612,000, after the items in the table. The lease premium was paid on 1 April 2025 for a 10-year lease of its trading premises. What is its tax-adjusted trading profit before capital allowances? Give your answer to the nearest £.",
      table: { caption: "Halveria Ltd: items in the statement of profit or loss", head: ["Item", "£"], rows: [["Depreciation", "54,000"], ["Amortisation of the lease premium of £40,000", "4,000"], ["Gift aid donation to a national charity", "2,500"], ["Donation to a local school's fair, advertising the company", "200"], ["Legal fees on recovering trade debts", "1,800"], ["Interest receivable", "8,000"], ["Rents receivable", "30,000"]] },
      answer: { value: 631220, dp: 0, unit: "£" },
      steps: [
        "Add back: depreciation £54,000, amortisation £4,000 and the gift aid donation £2,500; the local donation and debt recovery fees are allowable.",
        "Deduct: interest £8,000 and rents £30,000, taxed elsewhere.",
        "Premium deduction: (£40,000 − £40,000 x 2% x 9) ÷ 10 = £32,800 ÷ 10 = £3,280.",
        "£612,000 + £60,500 − £38,000 − £3,280 = £631,220."
      ],
      why: "The gift aid donation is a qualifying donation, deducted from total profits; the small local gift is a trade expense. The short lease premium is relieved by the landlord's taxable amount spread over 10 years.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-13", o: "e2a", type: "mc", marks: 2, diff: 1,
      stem: "Revenue spending incurred within ________ before a company starts to trade, that would have been allowable after trading began, is treated as incurred on the first day of trading. Which words correctly complete this sentence?",
      options: ["12 months", "3 years", "7 years", "4 years"],
      answer: 2,
      wrong: {
        0: "The period is much longer than 12 months.",
        1: "3 years is too short; the rule covers 7 years.",
        3: "4 years is the time limit for many claims, not the pre-trading period."
      },
      why: "Pre-trading expenditure is relieved if incurred in the 7 years before the trade starts and of a kind that would be allowable.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-14", o: "e2a", type: "mc", marks: 2, diff: 2,
      stem: "Yelvixa Ltd charges £40,000 of employer pension contributions in its accounts for the year ended 31 March 2026. Of this, £10,000 was accrued at the year end and paid on 20 April 2026. What adjustment is needed for the year ended 31 March 2026?",
      options: ["No adjustment", "Add back £40,000", "Deduct £10,000", "Add back £10,000"],
      answer: 3,
      wrong: {
        0: "Pension contributions are allowed only when paid, so the accrual is not allowed yet.",
        1: "The £30,000 paid in the year is allowable.",
        2: "Nothing extra is deducted; the accrued amount is disallowed this year."
      },
      why: "Employer pension contributions are deductible in the period they are paid. The £10,000 accrued is added back now and deducted in the year to 31 March 2027, when paid.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-15", o: "e2a", type: "match", marks: 2, diff: 2,
      stem: "Is each statement about Falavia Ltd's tax-adjusted trading profit true or false?",
      rows: [
        "The salaries paid to its directors are allowable",
        "Royalties it pays for using a patent in its trade are allowable",
        "Its profit on selling shares it held as an investment is part of trading profit",
        "Its employer's class 1A national insurance contributions are allowable"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "Directors' pay, patent royalties for the trade and the employer's NIC are trading expenses. A profit on selling investments is a capital item, taxed as a chargeable gain.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-01", o: "e2b", type: "num", marks: 2, diff: 2,
      stem: "Ruskanta Ltd's main pool was £120,000 on 1 April 2025. In the year ended 31 March 2026 it bought the assets in the table and sold an old machine from the main pool for £8,000, less than its cost. It claims the maximum allowances. What are its total capital allowances for the year? Give your answer to the nearest £.",
      table: { caption: "Ruskanta Ltd: additions in the year ended 31 March 2026", head: ["Asset", "£"], rows: [["New, unused machinery", "200,000"], ["Second-hand van", "30,000"], ["Car with CO2 emissions of 40 g/km", "22,000"]] },
      answer: { value: 254120, dp: 0, unit: "£" },
      steps: [
        "New machinery: full expensing £200,000.",
        "Second-hand van: AIA £30,000.",
        "Main pool: £120,000 + car £22,000 − £8,000 = £134,000; WDA 18% = £24,120.",
        "Total = £200,000 + £30,000 + £24,120 = £254,120."
      ],
      why: "New plant gets full expensing; second-hand plant the AIA; a car gets no AIA and, at 1-50 g/km, joins the main pool for an 18% WDA.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-02", o: "e2b", type: "mc", marks: 2, diff: 2,
      stem: "In the year ended 31 March 2026 Narveno Ltd spent £300,000 on a new heating and electrical system for its factory (integral features). It had no other additions and nothing in its pools. What are its maximum capital allowances on the system for the year?",
      options: ["£18,000", "£150,000", "£159,000", "£300,000"],
      answer: 3,
      wrong: {
        0: "This gives only a 6% WDA; the AIA is available.",
        1: "This claims the 50% FYA; the AIA gives 100% on spending within £1,000,000.",
        2: "This adds a 6% WDA to the 50% FYA; the AIA gives more, and the FYA balance gets no WDA this period."
      },
      why: "Integral features are special rate assets. The AIA gives 100% on up to £1,000,000 of spending, so all £300,000 is relieved now.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-03", o: "e2b", type: "num", marks: 2, diff: 3,
      stem: "In the year ended 31 March 2026 Stravorra Ltd spent £1,400,000 on new, unused integral features for its factories. It made no other additions and had no balance on its special rate pool. It claims the maximum allowances. Any cost left after a 50% first-year allowance joins the special rate pool after that year's writing down allowance. What are its capital allowances for the year? Give your answer to the nearest £.",
      answer: { value: 1200000, dp: 0, unit: "£" },
      steps: [
        "AIA on the first £1,000,000.",
        "The other £400,000 gets the 50% first-year allowance: £200,000.",
        "The £200,000 left joins the special rate pool after the WDA, so no WDA this period.",
        "Total = £1,000,000 + £200,000 = £1,200,000."
      ],
      why: "The AIA is set against special rate spending first, as it would otherwise get only 50%; the rest of new special rate spending gets the 50% FYA.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-04", o: "e2b", type: "mc", marks: 2, diff: 2,
      stem: "In the year ended 31 March 2025 Claveria Ltd bought a new machine for £80,000 and claimed full expensing. In the year ended 31 March 2026 it sold the machine for £35,000. What is the effect on its capital allowances for the year ended 31 March 2026?",
      options: [
        "A balancing charge of £35,000",
        "£35,000 is deducted from the main pool",
        "A balancing allowance of £45,000",
        "There is no effect, as full expensing was claimed"
      ],
      answer: 0,
      wrong: {
        1: "Proceeds of a fully expensed asset do not go through the main pool.",
        2: "No balancing allowance arises: the machine was written off in full already.",
        3: "The proceeds must be taxed, to take back allowances given."
      },
      why: "When an asset that had full expensing is sold, the proceeds (up to cost) are a balancing charge in the period of disposal.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-05", o: "e2b", type: "mc", marks: 2, diff: 3,
      stem: "In the year ended 31 March 2025 Ervaris Ltd bought a new air-conditioning system (an integral feature) for £140,000 and claimed the 50% first-year allowance on its whole cost. Its special rate pool on 1 April 2025 was £150,000. In the year ended 31 March 2026 it sold the system for £64,000, and it had no other additions or disposals. What are its balancing charge and its special rate pool WDA for that year?",
      options: [
        "Balancing charge £32,000; WDA £7,080",
        "No balancing charge; WDA £5,160",
        "Balancing charge £64,000; WDA £9,000",
        "Balancing charge £32,000; WDA £9,000"
      ],
      answer: 0,
      wrong: {
        1: "This deducts all the proceeds from the pool; half is a balancing charge.",
        2: "Only half of the proceeds is a balancing charge, and the other half reduces the pool.",
        3: "The other half of the proceeds must be deducted from the pool before the WDA."
      },
      why: "On selling an asset that had the 50% FYA, half the proceeds (£32,000) is a balancing charge and half is deducted from the special rate pool: (£150,000 − £32,000) x 6% = £7,080.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-06", o: "e2b", type: "num", marks: 2, diff: 1,
      stem: "Tolvessa Ltd has a 9-month accounting period ending on 31 March 2026. Its main pool brought forward is £50,000 and it has no additions or disposals. What is its writing down allowance for the period? Give your answer to the nearest £.",
      answer: { value: 6750, dp: 0, unit: "£" },
      steps: [
        "WDA for 12 months would be £50,000 x 18% = £9,000.",
        "For 9 months: £9,000 x 9/12 = £6,750."
      ],
      why: "Writing down allowances are cut in proportion to the length of an accounting period shorter than 12 months.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-07", o: "e2b", type: "num", marks: 2, diff: 2,
      stem: "In the year ended 31 March 2026 Dovasta Ltd bought three cars, all new. It had no balances on its pools. Car C is used 40% privately by a director. It claims the maximum allowances. What are its capital allowances on the cars for the year? Give your answer to the nearest £.",
      table: { caption: "Dovasta Ltd: cars bought", head: ["Car", "CO2 emissions (g/km)", "Cost (£)"], rows: [["A", 0, "30,000"], ["B", 45, "20,000"], ["C", 110, "35,000"]] },
      answer: { value: 35700, dp: 0, unit: "£" },
      steps: [
        "Car A, new with zero emissions: 100% first-year allowance, £30,000.",
        "Car B, 1-50 g/km: main pool, WDA 18% = £3,600.",
        "Car C, over 50 g/km: special rate pool, WDA 6% = £2,100; no private-use restriction for a company.",
        "Total = £30,000 + £3,600 + £2,100 = £35,700."
      ],
      why: "Cars get no AIA; their allowance depends on CO2 emissions. Companies claim allowances on the full cost whatever the private use, which is taxed on the director as a benefit.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-08", o: "e2b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following assets bought by a company qualify for full expensing?",
      options: [
        "New, unused machinery for its factory",
        "Second-hand machinery bought from a supplier",
        "A new car with CO2 emissions of 40 g/km",
        "New office furniture",
        "A new lift installed in its offices"
      ],
      answer: [0, 3],
      wrong: {
        1: "Full expensing applies only to new and unused assets.",
        2: "Cars are excluded from full expensing.",
        4: "A lift is an integral feature: a special rate asset, which gets the 50% FYA instead."
      },
      why: "Full expensing is a 100% first-year allowance for companies on new and unused main-pool plant and machinery, other than cars.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-09", o: "e2b", type: "mc", marks: 2, diff: 1,
      stem: "After additions and disposals, Pelderra Ltd's main pool for the year ended 31 March 2026 stands at £850. What is the maximum writing down allowance it can claim on the pool?",
      options: ["£0", "£153", "£850", "£1,000"],
      answer: 2,
      wrong: {
        0: "An allowance is still available on a small balance.",
        1: "This is an 18% WDA; the small pools rule allows more.",
        3: "The allowance cannot be more than the balance on the pool."
      },
      why: "Where a pool's balance before the WDA is £1,000 or less, the whole balance can be claimed as a writing down allowance.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-10", o: "e2b", type: "num", marks: 2, diff: 2,
      stem: "In June 2022 Tolviva Ltd bought a new machine for £40,000 and claimed the super-deduction. In the year ended 31 March 2026 it sold the machine for £12,000. What balancing charge arises for the year? Give your answer to the nearest £.",
      answer: { value: 12000, dp: 0, unit: "£" },
      steps: [
        "The machine had the super-deduction, so it was never added to the main pool.",
        "Its proceeds on a disposal after 31 March 2023 are a balancing charge in full: £12,000."
      ],
      why: "The disposal of an asset that had the super-deduction gives a balancing charge equal to the proceeds, as for a fully expensed asset.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-11", o: "e2b", type: "num", marks: 2, diff: 2,
      stem: "Garranta Ltd prepares accounts to 31 March. It bought a newly built factory for £750,000, of which £150,000 was for the land, and brought it into use on 1 July 2025. What structures and buildings allowance can it claim for the year ended 31 March 2026? Give your answer to the nearest £.",
      answer: { value: 13500, dp: 0, unit: "£" },
      steps: [
        "Qualifying cost excludes the land: £750,000 − £150,000 = £600,000.",
        "Annual allowance = £600,000 x 3% = £18,000.",
        "In use for 9 months of the year: £18,000 x 9/12 = £13,500."
      ],
      why: "The structures and buildings allowance is 3% a year, straight line, on the cost of a new non-residential building excluding land, from the date it is brought into use.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-12", o: "e2b", type: "mc", marks: 2, diff: 1,
      stem: "Consider these statements. 1: A company can claim capital allowances on the full cost of a car that a director uses partly for private journeys. 2: A company can claim the annual investment allowance on a car. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is false: cars never qualify for the AIA.",
        2: "Statement 2 is false, so both cannot be correct.",
        3: "Statement 1 is true: companies make no private-use restriction."
      },
      why: "Companies do not restrict allowances for private use; the director is taxed on a benefit instead. Cars are excluded from the AIA.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-13", o: "e2b", type: "match", marks: 2, diff: 2,
      stem: "Ruskasta Ltd has already used its whole annual investment allowance on other spending. Which allowance can each of these assets, bought in the year, first qualify for?",
      rows: [
        "A new, unused packing machine",
        "A new, unused lighting system (an integral feature)",
        "A second-hand packing machine",
        "A new car with CO2 emissions of 80 g/km"
      ],
      cols: ["100% first-year allowance", "50% first-year allowance", "18% WDA", "6% WDA"],
      answer: [0, 1, 2, 3],
      why: "New main-pool plant gets full expensing; new special rate plant the 50% FYA; second-hand plant without AIA goes to the main pool at 18%; a car over 50 g/km goes to the special rate pool at 6%.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-14", o: "e2b", type: "num", marks: 2, diff: 3,
      stem: "Castorra Ltd's pools on 1 April 2025 were: main pool £90,000; special rate pool £40,000. In the year ended 31 March 2026 it bought the assets in the table and sold an old machine from the main pool for £5,000, less than its cost. It claims the maximum allowances. What are its total capital allowances for the year? Give your answer to the nearest £.",
      table: { caption: "Castorra Ltd: additions in the year ended 31 March 2026", head: ["Asset", "£"], rows: [["New, unused machinery", "150,000"], ["Second-hand lorry", "60,000"], ["New integral features", "400,000"]] },
      answer: { value: 627700, dp: 0, unit: "£" },
      steps: [
        "New machinery: full expensing £150,000.",
        "AIA on the lorry and the integral features: £460,000, within £1,000,000.",
        "Main pool: (£90,000 − £5,000) x 18% = £15,300.",
        "Special rate pool: £40,000 x 6% = £2,400.",
        "Total = £150,000 + £460,000 + £15,300 + £2,400 = £627,700."
      ],
      why: "Full expensing covers new main-pool plant; the AIA covers second-hand plant and special rate spending in full here; the pools then get their WDAs.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-15", o: "e2b", type: "match", marks: 2, diff: 2,
      stem: "Is each statement about a company's capital allowances true or false?",
      rows: [
        "Full expensing is limited to £1,000,000 a year",
        "Full expensing is available on second-hand plant",
        "Writing down allowances are reduced for an accounting period shorter than 12 months",
        "A balancing allowance can arise on the main pool while the trade continues"
      ],
      cols: ["True", "False"],
      answer: [1, 1, 0, 1],
      why: "Full expensing has no limit but needs new and unused plant. WDAs are time-apportioned in a short period. A main pool balancing allowance arises only when the trade ceases.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-01", o: "e2c", type: "num", marks: 2, diff: 2,
      stem: "Kestanta Ltd bought a building and let it from 1 July 2025 at £24,000 a year, payable quarterly in advance. On 1 July 2025 it paid insurance of £1,200 for the following 12 months. It spent £2,500 on repairs in the year and paid interest of £6,000 on the loan used to buy the building. What is its property business profit for the year ended 31 March 2026? Give your answer to the nearest £.",
      answer: { value: 14600, dp: 0, unit: "£" },
      steps: [
        "Rent accrued for 9 months: £24,000 x 9/12 = £18,000.",
        "Insurance for 9 months: £1,200 x 9/12 = £900; repairs £2,500.",
        "The loan interest is a non-trading loan relationship debit, not a property expense.",
        "Profit = £18,000 − £900 − £2,500 = £14,600."
      ],
      why: "Companies use the accruals basis, so rent and insurance are matched to the 9 months of the period; interest on the purchase loan is dealt with as a loan relationship.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-02", o: "e2c", type: "mc", marks: 2, diff: 1,
      stem: "Zavira Ltd pays interest on a bank loan taken out to buy a house that it lets to tenants. How is the interest relieved?",
      options: [
        "As a deduction from its property income",
        "It is not relieved at all",
        "As a deduction from its trading profit",
        "As a non-trading loan relationship debit"
      ],
      answer: 3,
      wrong: {
        0: "For a company, interest is never a property business expense.",
        1: "The interest is relieved, as a loan relationship debit.",
        2: "The loan is not for the trade, so it is not a trading expense."
      },
      why: "Interest on a loan to buy a let property is a non-trading purpose, so under the loan relationship rules it is a non-trading debit.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-03", o: "e2c", type: "num", marks: 2, diff: 2,
      stem: "On 1 January 2026 Wendira Ltd granted a 20-year lease of a warehouse for a premium of £50,000. What amount of the premium is property income for the year ended 31 March 2026? Give your answer to the nearest £.",
      answer: { value: 31000, dp: 0, unit: "£" },
      steps: [
        "Deduction = £50,000 x 2% x (20 − 1) = £19,000.",
        "Property income = £50,000 − £19,000 = £31,000."
      ],
      why: "On the grant of a lease of 50 years or less, the premium is taxed as property income less 2% for each year of the lease after the first.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-04", o: "e2c", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following statements about a company's property business loss are correct?",
      options: [
        "It is set against the company's total profits of the same period",
        "It can be carried back against total profits of the previous 12 months",
        "Any excess is carried forward against the company's total profits of later periods",
        "It can be set only against future property income",
        "It can be set only against trading profits"
      ],
      answer: [0, 2],
      wrong: {
        1: "Property losses cannot be carried back.",
        3: "For a company, carried-forward property losses are set against total profits, not only property income.",
        4: "The loss is set against total profits, not just trading profits."
      },
      why: "A company's property loss is set against its total profits of the same period, and any excess is carried forward against total profits of later periods.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-05", o: "e2c", type: "num", marks: 2, diff: 2,
      stem: "Wendonia Ltd lets a furnished house. For the year ended 31 March 2026 its rent is £15,000 and its other allowable costs are £3,200. It replaced the sofa with a new one costing £1,800, selling the old one for £150, and bought a television for £600 for a room that had none before. What is its property business profit? Give your answer to the nearest £.",
      answer: { value: 10150, dp: 0, unit: "£" },
      steps: [
        "Replacement furniture relief on the sofa: £1,800 − £150 = £1,650.",
        "The television is a new item, not a replacement, so no relief.",
        "Profit = £15,000 − £3,200 − £1,650 = £10,150."
      ],
      why: "Replacement furniture relief allows the cost of a like-for-like replacement less anything got for the old item; the first purchase of an item gets no relief.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-06", o: "e2c", type: "mc", marks: 2, diff: 2,
      stem: "Briskixa Ltd lets a shop at £24,000 a year, payable quarterly in advance. It received £6,000 on 1 March 2026 for the quarter from 1 March to 31 May 2026. The shop was first let on 1 March 2026. What property income arises for the year ended 31 March 2026?",
      options: ["£0", "£2,000", "£6,000", "£24,000"],
      answer: 1,
      wrong: {
        0: "One month of the let falls in the period, so some rent is taxed.",
        2: "This is the cash received; a company taxes the rent for the period on accruals.",
        3: "This is a full year's rent; the shop was let for only one month of the period."
      },
      why: "Companies use the accruals basis: only the rent for March 2026 belongs to the period, £24,000 x 1/12 = £2,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-07", o: "e2c", type: "match", marks: 2, diff: 2,
      stem: "Is each statement about the property income of Braviva Ltd, a UK-resident company, true or false?",
      rows: [
        "It may use the cash basis for its rents",
        "Rent-a-room relief is available to it",
        "Its rents from several UK properties are pooled as one business",
        "A premium it receives for a 60-year lease is partly taxed as property income"
      ],
      cols: ["True", "False"],
      answer: [1, 1, 0, 1],
      why: "Companies use the accruals basis and cannot claim rent-a-room relief. All UK lettings form one property business. Only premiums for leases of 50 years or less are taxed as property income.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-08", o: "e2c", type: "num", marks: 2, diff: 1,
      stem: "Drenamar Ltd lets two buildings. For the year ended 31 March 2026, Building A has rent of £20,000 and allowable costs of £8,000; Building B has rent of £6,000 and allowable costs of £10,500. What is Drenamar Ltd's property business profit for the year? Give your answer to the nearest £.",
      answer: { value: 7500, dp: 0, unit: "£" },
      steps: [
        "All UK lettings are one property business.",
        "Rents £20,000 + £6,000 = £26,000; costs £8,000 + £10,500 = £18,500.",
        "Profit = £26,000 − £18,500 = £7,500."
      ],
      why: "A company's UK lettings are pooled, so the loss on Building B is set against the profit on Building A automatically.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-09", o: "e2c", type: "num", marks: 2, diff: 2,
      stem: "Ruskenza Ltd had a property business loss of £18,000 in the year ended 31 March 2025 which it could not relieve that year. In the year ended 31 March 2026 it has trading profit of £40,000 and property income of £6,000, and no other income. What are its taxable total profits for the year ended 31 March 2026, relieving the loss as soon as possible? Give your answer to the nearest £.",
      answer: { value: 28000, dp: 0, unit: "£" },
      steps: [
        "Total profits = £40,000 + £6,000 = £46,000.",
        "The property loss brought forward is set against total profits: £46,000 − £18,000 = £28,000."
      ],
      why: "A company's unrelieved property loss is carried forward and set against total profits of later periods, not just property income.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-10", o: "e2c", type: "num", marks: 2, diff: 3,
      stem: "On 1 January 2026 Zornasta Ltd granted a 15-year lease of an office for a premium of £80,000 and a rent of £12,000 a year, payable monthly. It had no other lettings. What is its property income for the year ended 31 March 2026, before any expenses? Give your answer to the nearest £.",
      answer: { value: 60600, dp: 0, unit: "£" },
      steps: [
        "Premium taxed: £80,000 − (£80,000 x 2% x 14) = £80,000 − £22,400 = £57,600.",
        "Rent for January to March 2026: £12,000 x 3/12 = £3,000.",
        "Property income = £57,600 + £3,000 = £60,600."
      ],
      why: "The taxable part of a short lease premium is property income when the lease is granted, and rent is taxed on accruals for the months in the period.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-11", o: "e2c", type: "mc", marks: 2, diff: 1,
      stem: "Consider these statements about Briskamar Ltd, which lets offices. 1: Interest on the loan it used to buy the offices is deducted in working out its property income. 2: Its property income is worked out on the accruals basis. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: {
        0: "Statement 1 is false: the interest is a non-trading loan relationship debit.",
        2: "Statement 1 is false, so both cannot be correct.",
        3: "Statement 2 is true: companies always use the accruals basis."
      },
      why: "A company's property income is worked out on the accruals basis, and interest on a loan to buy let property is dealt with under the loan relationship rules.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-12", o: "e2c", type: "mc", marks: 2, diff: 1,
      stem: "A company's property business loss that cannot be relieved in the period it arises is carried forward against ________. Which words correctly complete this sentence?",
      options: [
        "its future property income only",
        "its future trading profits only",
        "its future total profits",
        "its total profits of the previous 12 months"
      ],
      answer: 2,
      wrong: {
        0: "For a company, carried-forward property losses are not restricted to property income.",
        1: "Property losses are not restricted to trading profits.",
        3: "Property losses cannot be carried back."
      },
      why: "Unrelieved property losses of a company are carried forward and set against its total profits of later periods.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-13", o: "e2c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT an allowable expense in working out Gorvella Ltd's property business profit?",
      options: [
        "Fees paid to a letting agent",
        "Insurance of the let building",
        "The cost of building an extension to the let building",
        "Repairing a broken window in the let building"
      ],
      answer: 2,
      wrong: {
        0: "Letting agent's fees are a revenue cost of the lettings.",
        1: "Insurance is a revenue cost of the lettings.",
        3: "Repairing damage restores the building, so it is revenue."
      },
      why: "An extension improves the building and is capital, so it is not deducted from rents; it may form part of the building's cost for gains.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-01", o: "e2d", type: "num", marks: 2, diff: 2,
      stem: "Tolvanta Ltd made a trading loss of £120,000 in the year ended 31 March 2026. Its other results are in the table. It claims relief for the loss as soon as possible. What are its taxable total profits for the year ended 31 March 2025? Give your answer to the nearest £.",
      table: { caption: "Tolvanta Ltd: results", head: ["Item", "Year to 31 March 2025 (£)", "Year to 31 March 2026 (£)"], rows: [["Trading profit (loss)", "200,000", "(120,000)"], ["Loan relationship income", "5,000", "10,000"], ["Chargeable gains", "–", "15,000"], ["Qualifying charitable donations", "3,000", "–"]] },
      answer: { value: 107000, dp: 0, unit: "£" },
      steps: [
        "Current period: set £25,000 against total profits of 2026 (£10,000 + £15,000).",
        "Loss left: £120,000 − £25,000 = £95,000, carried back.",
        "2025 total profits = £200,000 + £5,000 = £205,000; less £95,000 = £110,000.",
        "Less donations £3,000: TTP = £107,000."
      ],
      why: "A company sets its loss first against total profits of the loss period, then of the previous 12 months; donations are deducted after the loss relief.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-02", o: "e2d", type: "mc", marks: 2, diff: 1,
      stem: "Jastora Ltd, which continues to trade, made a trading loss in the year ended 31 March 2026 and has made a claim against its total profits of that year. Against the total profits of which earlier period can the rest of the loss be set?",
      options: [
        "The previous 12 months",
        "The previous 24 months",
        "The previous 36 months",
        "No earlier period"
      ],
      answer: 0,
      wrong: {
        1: "The carry-back for a continuing trade is limited to 12 months.",
        2: "36 months applies only to a loss of the final 12 months of trading.",
        3: "A carry-back claim is available once the current-period claim is made."
      },
      why: "After a current-period claim, a company can carry its trading loss back against total profits of the previous 12 months.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-03", o: "e2d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about a company's trading loss are correct?",
      options: [
        "A carry-back claim can be made only after a claim against total profits of the loss period",
        "A loss carried forward can be set against total profits of later periods",
        "Qualifying charitable donations left unrelieved can be carried forward",
        "A carry-back claim can be limited to keep profits for donations",
        "A trading loss can be set only against trading profits"
      ],
      answer: [0, 1],
      wrong: {
        2: "Unrelieved donations are lost.",
        3: "Current-period and carry-back claims are all or nothing.",
        4: "A company's loss is set against total profits, including gains and interest."
      },
      why: "Carry-back follows a current-period claim; carried-forward losses relieve total profits in amounts the company chooses; donations left unrelieved are wasted.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-04", o: "e2d", type: "num", marks: 2, diff: 3,
      stem: "Dravessa Ltd stopped trading on 31 March 2026. Its trading loss for the year ended 31 March 2026 is £150,000, and it has no other income in that year. Its taxable total profits, all from trading, were: year to 31 March 2023 £70,000; year to 31 March 2024 £40,000; year to 31 March 2025 £60,000. It claims terminal loss relief. How much of the loss is relieved in the year ended 31 March 2023? Give your answer to the nearest £.",
      answer: { value: 50000, dp: 0, unit: "£" },
      steps: [
        "A loss of the final 12 months can be carried back 36 months, later periods first.",
        "Year to 31 March 2025: £60,000; year to 31 March 2024: £40,000; total £100,000.",
        "Left for the year to 31 March 2023: £150,000 − £100,000 = £50,000 (profits there are £70,000)."
      ],
      why: "Terminal loss relief carries the loss of the final 12 months back against total profits of the previous three years, the latest year first.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-05", o: "e2d", type: "mc", marks: 2, diff: 3,
      stem: "Kestasta Ltd has no related 51% group companies and receives no dividends. Its taxable total profits for the year ended 31 March 2025 were £200,000. If it carries back £40,000 of a trading loss to that year, how much corporation tax will it save?",
      options: ["£7,600", "£9,850", "£10,000", "£10,600"],
      answer: 3,
      wrong: {
        0: "This uses the small profits rate of 19%; profits stay above £50,000, in the marginal relief band.",
        1: "This takes a share of the tax in proportion to profits; marginal relief rises as profits fall.",
        2: "This uses the main rate of 25%, ignoring the extra marginal relief."
      },
      why: "Before: £50,000 − (£250,000 − £200,000) x 3/200 = £49,250. After: £40,000 − (£250,000 − £160,000) x 3/200 = £38,650. Saving £10,600, an effective 26.5% in the marginal band.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-06", o: "e2d", type: "num", marks: 2, diff: 3,
      stem: "Obrorra Ltd has a trading loss of £70,000 brought forward from the year ended 31 March 2025. For the year ended 31 March 2026 it has trading profit of £50,000, property income of £8,000 and a chargeable gain of £6,000, and pays qualifying charitable donations of £4,000. It claims only as much loss relief as it needs while keeping its donations relieved. What loss is carried forward to the year ending 31 March 2027? Give your answer to the nearest £.",
      answer: { value: 10000, dp: 0, unit: "£" },
      steps: [
        "Total profits = £50,000 + £8,000 + £6,000 = £64,000.",
        "To leave £4,000 for the donations, claim £64,000 − £4,000 = £60,000 of the loss.",
        "TTP = £64,000 − £60,000 − £4,000 = nil.",
        "Loss carried forward = £70,000 − £60,000 = £10,000."
      ],
      why: "A company chooses how much carried-forward loss to set against total profits, so it can restrict the claim and keep enough profit to relieve its donations.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-07", o: "e2d", type: "num", marks: 2, diff: 2,
      stem: "Ruskova Ltd made a trading loss of £130,000 in the year ended 31 March 2026, when its loan relationship income was £12,000. Its total profits for the year ended 31 March 2025 were £90,000. It claims relief against total profits of 2026 and then 2025. How much of the loss is carried forward? Give your answer to the nearest £.",
      answer: { value: 28000, dp: 0, unit: "£" },
      steps: [
        "Current period: £12,000.",
        "Carry back: £90,000.",
        "Carried forward = £130,000 − £12,000 − £90,000 = £28,000."
      ],
      why: "Each claim uses all the total profits of the period it relieves; whatever is left is carried forward against future total profits.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-08", o: "e2d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: When a company sets a trading loss against its total profits of the loss period, its qualifying charitable donations for that period may be left unrelieved. 2: Unrelieved qualifying charitable donations are carried forward to the next period. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is false: unrelieved donations are lost.",
        2: "Statement 2 is false, so both cannot be correct.",
        3: "Statement 1 is true: the loss comes off before the donations."
      },
      why: "Loss relief against total profits comes before donations and is all or nothing, so donations can be left with nothing to relieve; they cannot be carried forward.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-09", o: "e2d", type: "match", marks: 2, diff: 2,
      stem: "How far back can each of the following losses of a company be carried?",
      rows: [
        "A trading loss of a continuing trade",
        "A trading loss of the final 12 months before the trade stops",
        "A capital loss",
        "A property business loss"
      ],
      cols: ["Previous 12 months", "Previous 36 months", "Not carried back"],
      answer: [0, 1, 2, 2],
      why: "A trading loss goes back 12 months, or 36 months if it is a terminal loss. Capital and property losses cannot be carried back; they are carried forward.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-10", o: "e2d", type: "mc", marks: 2, diff: 3,
      stem: "Gorvova Ltd has no related 51% group companies and no dividend income. In the year ended 31 March 2026 it made a trading loss of £80,000 and had no other income. Its taxable total profits were £210,000 in the year ended 31 March 2025, and are expected to be £600,000 in the year ending 31 March 2027. It wants to save as much tax as possible. What should it do with the loss?",
      options: [
        "Carry it forward to the year ending 31 March 2027",
        "Keep it unused until the company stops trading",
        "Carry it back and claim only part to keep the small profits rate",
        "Carry it back to the year ended 31 March 2025"
      ],
      answer: 3,
      wrong: {
        0: "Profits of £600,000 are taxed at 25%; carrying back saves 26.5% and gives relief sooner.",
        1: "Waiting delays relief, and terminal relief reaches only the final 12 months' loss.",
        2: "A carry-back claim cannot be restricted, and profits would stay above £50,000."
      },
      why: "Carried back, the loss cuts profits of £210,000 to £130,000, all within the marginal relief band, so it saves tax at an effective 26.5%. Carried forward it would save only 25%, and later.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-11", o: "e2d", type: "num", marks: 2, diff: 3,
      stem: "Drenella Ltd has no related 51% group companies and receives no dividends. Its taxable total profits for the year ended 31 March 2025 were £230,000. It carries back a trading loss of £60,000 to that year. How much corporation tax does the claim save? Give your answer to the nearest £.",
      answer: { value: 15900, dp: 0, unit: "£" },
      steps: [
        "Before: £230,000 x 25% = £57,500 − (£250,000 − £230,000) x 3/200 = £57,500 − £300 = £57,200.",
        "After: £170,000 x 25% = £42,500 − (£250,000 − £170,000) x 3/200 = £42,500 − £1,200 = £41,300.",
        "Saving = £57,200 − £41,300 = £15,900."
      ],
      why: "Profits stay between £50,000 and £250,000, where marginal relief gives an effective rate of 26.5% on the profits relieved: £60,000 x 26.5% = £15,900.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-12", o: "e2d", type: "mc", marks: 2, diff: 1,
      stem: "A claim to set a company's trading loss against its total profits of the loss period and of the previous 12 months must be made within ________ of the end of the loss-making accounting period. Which words correctly complete this sentence?",
      options: ["12 months", "2 years", "4 years", "6 years"],
      answer: 1,
      wrong: {
        0: "The time limit is longer than 12 months.",
        2: "4 years is the time limit for some other claims, such as rollover relief.",
        3: "No loss claim has a 6-year limit."
      },
      why: "Current-period and carry-back claims for a company's trading loss must be made within 2 years of the end of the loss-making period.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-13", o: "e2d", type: "num", marks: 2, diff: 3,
      stem: "Kesteno Ltd changed its accounting date. Its results are: year ended 30 September 2024, total profits £80,000; 6 months ended 31 March 2025, total profits £30,000; year ended 31 March 2026, trading loss £100,000 and no other income. It claims relief against total profits of the loss period and then carries the loss back. How much of the loss is set against the year ended 30 September 2024? Give your answer to the nearest £.",
      answer: { value: 40000, dp: 0, unit: "£" },
      steps: [
        "Current period: no other profits, so nothing is relieved there.",
        "The previous 12 months run from 1 April 2024 to 31 March 2025.",
        "6 months to 31 March 2025: £30,000 relieved in full.",
        "Year to 30 September 2024: only its last 6 months fall in the 12 months: £80,000 x 6/12 = £40,000."
      ],
      why: "Carry-back covers exactly the 12 months before the loss period; where that cuts across an earlier period, only the time-apportioned part of its profits can be relieved.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-14", o: "e2d", type: "match", marks: 2, diff: 1,
      stem: "Is each statement about Garreria Ltd's losses true or false?",
      rows: [
        "Its trading loss can be set against its chargeable gains of the same period",
        "Its capital loss can be set against its trading profit",
        "It can carry back a trading loss without first claiming against total profits of the loss period",
        "A trading loss carried forward can be set against its property income"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "A trading loss relieves total profits, which include gains and property income. Capital losses reduce only gains, and carry-back needs a current-period claim first.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-15", o: "e2d", type: "mc", marks: 2, diff: 2,
      stem: "Garressa Ltd wants to relieve a trading loss without wasting its qualifying charitable donations. Which loss relief lets the company choose how much of the loss to set against profits?",
      options: [
        "A claim against total profits of the loss period",
        "A carry-back claim to the previous 12 months",
        "Terminal loss relief over 36 months",
        "Relief for losses carried forward"
      ],
      answer: 3,
      wrong: {
        0: "The current-period claim is all or nothing.",
        1: "The carry-back claim is all or nothing.",
        2: "Terminal loss relief uses all available profits in each period."
      },
      why: "For losses carried forward, the company chooses the amount it claims against total profits, so it can keep enough profit to cover its donations.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-01", o: "e2e", type: "num", marks: 2, diff: 2,
      stem: "Wendiva Ltd, a manufacturer, shows the interest items in the table in its accounts for the year ended 31 March 2026, all on the accruals basis. What is its loan relationship income for the year? Give your answer to the nearest £.",
      table: { caption: "Wendiva Ltd: interest in the accounts", head: ["Item", "£"], rows: [["Interest receivable on a bank deposit", "4,000"], ["Interest receivable on loan notes held", "6,000"], ["Interest payable on a loan to buy an investment property", "3,500"], ["Interest payable on the trading overdraft", "2,200"]] },
      answer: { value: 6500, dp: 0, unit: "£" },
      steps: [
        "Non-trading credits: £4,000 + £6,000 = £10,000.",
        "Non-trading debit: the investment property loan, £3,500.",
        "The overdraft is for the trade: a trading expense, not part of this figure.",
        "Loan relationship income = £10,000 − £3,500 = £6,500."
      ],
      why: "Interest is split by purpose: trading interest stays in trading profit, while non-trading credits and debits are netted to give loan relationship income.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-02", o: "e2e", type: "mc", marks: 2, diff: 1,
      stem: "Ilvetto Ltd pays interest on a loan it took out to buy new machinery for its trade. How is the interest treated?",
      options: [
        "As a trading expense",
        "As a non-trading loan relationship debit",
        "As disallowed capital expenditure",
        "As a deduction from chargeable gains"
      ],
      answer: 0,
      wrong: {
        1: "The loan is for the trade, so the interest is not a non-trading debit.",
        2: "Interest is a revenue cost of finance, even when the loan buys a capital asset.",
        3: "Interest never reduces chargeable gains."
      },
      why: "Interest on a loan taken for the purposes of the trade is a trading loan relationship debit, deducted in arriving at trading profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-03", o: "e2e", type: "num", marks: 2, diff: 2,
      stem: "On 1 July 2025 Askealto Ltd bought £200,000 of 5% loan notes in another company, with interest paid on 30 June and 31 December each year. It received interest on 31 December 2025. What is its loan relationship credit for the loan notes for the year ended 31 March 2026? Give your answer to the nearest £.",
      answer: { value: 7500, dp: 0, unit: "£" },
      steps: [
        "Annual interest = £200,000 x 5% = £10,000.",
        "Held for 9 months of the year: £10,000 x 9/12 = £7,500 (£5,000 received plus £2,500 accrued)."
      ],
      why: "Loan relationship credits follow the accruals basis, so the interest earned for 1 July 2025 to 31 March 2026 is taxed, whether or not it has been received.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-04", o: "e2e", type: "match", marks: 2, diff: 2,
      stem: "Where is each of these items of Raveria Ltd, a trading company, dealt with?",
      rows: [
        "Interest received on a bank deposit",
        "Interest paid on a loan to buy a factory used in the trade",
        "Interest paid on a loan to buy a house it lets",
        "Interest paid on loan notes issued to fund working capital"
      ],
      cols: ["Trading profit", "Loan relationship income"],
      answer: [1, 0, 1, 0],
      why: "Interest on loans for the trade (the factory, working capital) is a trading item. Deposit interest and interest on a loan for a let property are non-trading, so they go to loan relationship income.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-05", o: "e2e", type: "mc", marks: 2, diff: 1,
      stem: "Corvixa Ltd paid its corporation tax late and was charged interest by HM Revenue and Customs. How is the interest treated?",
      options: [
        "As a trading expense",
        "As a deduction from the corporation tax due",
        "It is disallowed and given no relief",
        "As a non-trading loan relationship debit"
      ],
      answer: 3,
      wrong: {
        0: "Interest on late tax is not a cost of the trade.",
        1: "Interest is relieved against profits, not set against tax.",
        2: "The interest is relieved, under the loan relationship rules."
      },
      why: "Interest on late-paid corporation tax is a non-trading loan relationship debit; interest received on overpaid tax is a non-trading credit.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-06", o: "e2e", type: "num", marks: 2, diff: 3,
      stem: "Nestorra Ltd's profit before tax for the year ended 31 March 2026 is £350,000, after the items in the table. What is its tax-adjusted trading profit before capital allowances? Give your answer to the nearest £.",
      table: { caption: "Nestorra Ltd: items in the statement of profit or loss", head: ["Item", "£"], rows: [["Interest receivable on a bank deposit", "8,000"], ["Interest payable on a loan to buy a delivery fleet", "12,000"], ["Interest payable on a loan to buy shares in a subsidiary", "5,000"], ["Arrangement fee for the loan to buy the shares", "1,000"]] },
      answer: { value: 348000, dp: 0, unit: "£" },
      steps: [
        "Deduct the bank interest receivable: a non-trading credit, £8,000.",
        "Add back the interest and fee on the share loan: non-trading debits, £5,000 + £1,000 = £6,000.",
        "The delivery fleet loan is for the trade: no adjustment.",
        "£350,000 − £8,000 + £6,000 = £348,000."
      ],
      why: "Only loan relationship items for the trade stay in trading profit; non-trading credits and debits, including the costs of arranging a non-trading loan, move to loan relationship income.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-07", o: "e2e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are non-trading loan relationship debits of Drenalto Ltd, a manufacturer?",
      options: [
        "Interest on a loan to buy an investment property",
        "Interest on the overdraft used to pay suppliers",
        "Interest charged on its late-paid corporation tax",
        "Interest on a loan to buy delivery vans",
        "An arrangement fee for a loan to buy trading premises"
      ],
      answer: [0, 2],
      wrong: {
        1: "An overdraft used to pay suppliers is for the trade.",
        3: "Vans are used in the trade, so the interest is a trading debit.",
        4: "Costs of a loan follow its purpose; trading premises make it a trading debit."
      },
      why: "Non-trading debits arise on borrowing not used in the trade, such as for an investment property, and on interest charged on late tax.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-08", o: "e2e", type: "num", marks: 2, diff: 2,
      stem: "For the year ended 31 March 2026 Hevella Ltd has the results in the table. What are its total profits? Give your answer to the nearest £.",
      table: { caption: "Hevella Ltd: results", head: ["Item", "£"], rows: [["Tax-adjusted trading profit", "180,000"], ["Bank interest receivable", "3,000"], ["Interest received on overpaid corporation tax", "400"], ["Interest paid on late-paid corporation tax", "250"], ["Property income", "20,000"]] },
      answer: { value: 203150, dp: 0, unit: "£" },
      steps: [
        "Loan relationship income = £3,000 + £400 − £250 = £3,150.",
        "Total profits = £180,000 + £3,150 + £20,000 = £203,150."
      ],
      why: "Interest on overpaid tax is a non-trading credit and interest on late tax a non-trading debit; they are netted with other non-trading interest.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-09", o: "e2e", type: "mc", marks: 2, diff: 1,
      stem: "Consider these statements. 1: A company's interest income is taxed on the amount received in the accounting period. 2: Bank deposit interest received by a trading company is normally a non-trading loan relationship credit. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: {
        0: "Statement 1 is false: loan relationships follow the accruals basis.",
        2: "Statement 1 is false, so both cannot be correct.",
        3: "Statement 2 is true for a company whose trade is not lending."
      },
      why: "Loan relationship credits and debits are taken from the accounts on the accruals basis, and deposit interest is not trading income for a normal trading company.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-10", o: "e2e", type: "mc", marks: 2, diff: 2,
      stem: "Askeento Ltd issued loan notes to pay for a new factory for its trade, and paid issue costs of £15,000. How are the issue costs treated?",
      options: [
        "As capital costs, with no relief",
        "As a non-trading loan relationship debit",
        "As an allowable deduction from trading profit",
        "As part of the factory's cost for capital gains"
      ],
      answer: 2,
      wrong: {
        0: "Costs of raising loan finance are relieved under the loan relationship rules.",
        1: "The loan is for the trade, so the costs are trading.",
        3: "Loan costs are not part of the cost of the asset bought."
      },
      why: "The incidental costs of raising loan finance follow the purpose of the loan; finance for a trading factory makes them a trading expense.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-11", o: "e2e", type: "num", marks: 2, diff: 3,
      stem: "On 1 October 2025 Bravira Ltd borrowed £300,000 at 6% a year to buy a building that it lets. For the year ended 31 March 2026 it has trading profit of £100,000, rents (before interest) of £25,000 with no other property costs, and bank interest receivable of £12,000. What are its total profits for the year? Give your answer to the nearest £.",
      answer: { value: 128000, dp: 0, unit: "£" },
      steps: [
        "Interest accrued on the loan: £300,000 x 6% x 6/12 = £9,000, a non-trading debit.",
        "Loan relationship income = £12,000 − £9,000 = £3,000.",
        "Property income = £25,000 (the interest is not deducted here).",
        "Total profits = £100,000 + £25,000 + £3,000 = £128,000."
      ],
      why: "Interest on the loan for the let building is a non-trading debit on accruals, netted against the bank interest; it is not a property business expense.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-12", o: "e2e", type: "match", marks: 2, diff: 2,
      stem: "Is each statement about the loan relationship rules for Levonia Ltd, a trading company, true or false?",
      rows: [
        "Its interest paid is relieved in the period in which it is paid",
        "Interest on a loan to buy machinery is deducted in arriving at its trading profit",
        "Interest on a loan to buy shares in another company is a non-trading debit",
        "Its net non-trading credits are included in total profits"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 0],
      why: "The rules follow the accruals basis, not payment. Trading loans give trading debits; borrowing to buy shares is non-trading; net non-trading credits are loan relationship income in total profits.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-13", o: "e2e", type: "mc", marks: 2, diff: 1,
      stem: "Under the loan relationship rules, a company's interest is taxed or relieved on the ________ basis. Which word correctly completes this sentence?",
      options: ["receipts", "accruals", "cash", "payments"],
      answer: 1,
      wrong: {
        0: "The amount received in the period is not the test.",
        2: "Companies do not use a cash basis for interest.",
        3: "Interest paid is relieved as it accrues, not when paid."
      },
      why: "Loan relationship credits and debits follow the amounts in the accounts on the accruals basis.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-01", o: "e2f", type: "num", marks: 2, diff: 1,
      stem: "Fravanta Ltd's results for the year ended 31 March 2026 are in the table. What are its taxable total profits? Give your answer to the nearest £.",
      table: { caption: "Fravanta Ltd: results", head: ["Item", "£"], rows: [["Tax-adjusted trading profit", "300,000"], ["Property income", "25,000"], ["Loan relationship income", "4,000"], ["Chargeable gain", "18,000"], ["Dividend received from an unconnected company", "10,000"], ["Qualifying charitable donation paid", "6,000"]] },
      answer: { value: 341000, dp: 0, unit: "£" },
      steps: [
        "Total profits = £300,000 + £25,000 + £4,000 + £18,000 = £347,000; the dividend is exempt.",
        "TTP = £347,000 − £6,000 = £341,000."
      ],
      why: "Total profits add trading profit, property income, loan relationship income and gains; dividends are left out; donations paid are deducted to give TTP.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-02", o: "e2f", type: "mc", marks: 2, diff: 1,
      stem: "Jastiva Ltd accrued a qualifying charitable donation of £5,000 in its accounts for the year ended 31 March 2026 and paid it on 15 April 2026. In which period is it deducted?",
      options: [
        "The year ended 31 March 2026",
        "The year ending 31 March 2027",
        "Half in each of the two years",
        "Neither year, as it was accrued"
      ],
      answer: 1,
      wrong: {
        0: "Donations are deducted when paid, not when accrued.",
        2: "The donation is not split between periods.",
        3: "The donation is relieved, in the period it is paid."
      },
      why: "Qualifying charitable donations are deducted from total profits of the accounting period in which they are paid.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-03", o: "e2f", type: "num", marks: 2, diff: 2,
      stem: "Garravia Ltd's total profits for the year ended 31 March 2026 are £8,000 after its loss reliefs, and it paid qualifying charitable donations of £10,000 in the year. How much of the donations is left unrelieved? Give your answer to the nearest £.",
      answer: { value: 2000, dp: 0, unit: "£" },
      steps: [
        "Donations relieved = £8,000, bringing TTP to nil.",
        "Unrelieved = £10,000 − £8,000 = £2,000."
      ],
      why: "Donations can only reduce TTP to nil; any excess is lost, as it cannot be carried back or forward.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-04", o: "e2f", type: "match", marks: 2, diff: 1,
      stem: "Where does each item of Kavenza Ltd go in working out its taxable total profits?",
      rows: [
        "A dividend from another UK company",
        "Interest on a bank deposit",
        "The gain on selling a warehouse",
        "Rent from a let office"
      ],
      cols: ["Left out", "Loan relationship income", "Chargeable gains", "Property income"],
      answer: [0, 1, 2, 3],
      why: "Dividends are exempt; deposit interest is a non-trading loan relationship credit; disposals of capital assets give chargeable gains; rents are property business income.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-05", o: "e2f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about a company's qualifying charitable donations are correct?",
      options: [
        "They are deducted from total profits",
        "They are deducted in working out trading profit",
        "Any excess is carried forward",
        "They are included in augmented profits",
        "The company pays them gross, with no tax deducted"
      ],
      answer: [0, 4],
      wrong: {
        1: "They are added back in the trading profit computation.",
        2: "Excess donations are lost.",
        3: "Augmented profits add dividends from outside the group, not donations."
      },
      why: "A company pays donations gross and deducts them from total profits, after loss reliefs; any excess is wasted.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-06", o: "e2f", type: "num", marks: 2, diff: 3,
      stem: "Ruskira Ltd's results for the year ended 31 March 2026 are in the table. It claims relief for the whole trading loss brought forward. What are its taxable total profits? Give your answer to the nearest £.",
      table: { caption: "Ruskira Ltd: results", head: ["Item", "£"], rows: [["Tax-adjusted trading profit", "120,000"], ["Trading loss brought forward", "30,000"], ["Loan relationship income", "6,000"], ["Property income", "14,000"], ["Chargeable gain", "20,000"], ["Capital loss brought forward", "8,000"], ["Qualifying charitable donations paid", "5,000"]] },
      answer: { value: 117000, dp: 0, unit: "£" },
      steps: [
        "Net gains = £20,000 − £8,000 = £12,000.",
        "Total profits = £120,000 + £6,000 + £14,000 + £12,000 = £152,000.",
        "Less trading loss brought forward £30,000 = £122,000.",
        "Less donations £5,000 = TTP £117,000."
      ],
      why: "The capital loss reduces gains only; the trading loss brought forward is set against total profits; donations are deducted last.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-07", o: "e2f", type: "mc", marks: 2, diff: 1,
      stem: "Jastamar Ltd gave £400 to a local hospice, not under gift aid, and the hospice thanked the company in its newsletter read by many of the company's customers. How is the gift treated?",
      options: [
        "As an allowable trading expense",
        "As a qualifying charitable donation deducted from total profits",
        "As disallowed, with no relief",
        "As a non-trading loan relationship debit"
      ],
      answer: 0,
      wrong: {
        1: "A small gift to a local charity that benefits the trade stays in trading profit.",
        2: "A small trade-related gift to a local charity is allowable.",
        3: "A gift is not a loan relationship item."
      },
      why: "Small donations to local charities made for the benefit of the trade are allowable trading expenses; larger gift aid donations are qualifying charitable donations.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-08", o: "e2f", type: "mc", marks: 2, diff: 1,
      stem: "Consider these statements. 1: A dividend a company receives from another UK company is included in its taxable total profits. 2: A company deducts its qualifying charitable donations after any trading losses set against total profits. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: {
        0: "Statement 1 is false: dividends received are exempt.",
        2: "Statement 1 is false, so both cannot be correct.",
        3: "Statement 2 is true: donations are the last deduction."
      },
      why: "Dividends received are not taxed (they only affect augmented profits), and donations are deducted from total profits after loss reliefs.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-09", o: "e2f", type: "num", marks: 2, diff: 2,
      stem: "Varnavia Ltd's profit before tax for the year ended 31 March 2026 is £260,000, after the items in the table. Its capital allowances are £15,000. It has no other income or gains. What are its taxable total profits? Give your answer to the nearest £.",
      table: { caption: "Varnavia Ltd: items in the statement of profit or loss", head: ["Item", "£"], rows: [["Gift aid donation paid to a national charity", "7,000"], ["Dividends received", "9,000"], ["Bank interest receivable", "3,000"], ["Depreciation", "20,000"]] },
      answer: { value: 256000, dp: 0, unit: "£" },
      steps: [
        "Trading profit = £260,000 + £7,000 + £20,000 − £9,000 − £3,000 − £15,000 = £260,000.",
        "Total profits = £260,000 + loan relationship income £3,000 = £263,000.",
        "TTP = £263,000 − donation £7,000 = £256,000."
      ],
      why: "The donation is added back to trading profit and deducted from total profits; interest comes out of trading profit and back in as loan relationship income; dividends are exempt.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-10", o: "e2f", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT part of a company's total profits?",
      options: [
        "A chargeable gain on selling a building",
        "Rent from a let warehouse",
        "A dividend received from a UK company",
        "Interest received on loan notes"
      ],
      answer: 2,
      wrong: {
        0: "A company's chargeable gains are part of its total profits.",
        1: "Rent is property income, part of total profits.",
        3: "Interest is loan relationship income, part of total profits."
      },
      why: "Dividends received by a company are exempt and left out of total profits; they count only in augmented profits.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-11", o: "e2f", type: "match", marks: 2, diff: 2,
      stem: "Is each statement about Ardova Ltd's taxable total profits true or false?",
      rows: [
        "Its capital losses reduce its chargeable gains in total profits",
        "Its chargeable gains are taxed at the capital gains tax rates",
        "Its qualifying charitable donations reduce total profits of the period in which they are paid",
        "Its dividends received are taxed as non-trading income"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Net gains (after capital losses) are part of total profits and taxed at corporation tax rates; donations are relieved when paid; dividends received are exempt.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-12", o: "e2f", type: "num", marks: 2, diff: 2,
      stem: "For the year ended 31 March 2026 Tarvella Ltd made a trading loss of £40,000, had loan relationship income of £25,000 and a chargeable gain of £30,000, and paid qualifying charitable donations of £3,000. It claims relief for the loss against total profits of the year. What are its taxable total profits for the year? Give your answer to the nearest £.",
      answer: { value: 12000, dp: 0, unit: "£" },
      steps: [
        "Total profits = £25,000 + £30,000 = £55,000.",
        "Less the trading loss: £55,000 − £40,000 = £15,000.",
        "Less donations: £15,000 − £3,000 = £12,000."
      ],
      why: "The current-period loss claim is set against total profits, including gains, before donations, which are then deducted.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-13", o: "e2f", type: "mc", marks: 2, diff: 1,
      stem: "Taxable total profits are total profits less ________ and qualifying charitable donations. Which words correctly complete this sentence?",
      options: [
        "capital allowances",
        "dividends received",
        "loss reliefs",
        "capital losses brought forward"
      ],
      answer: 2,
      wrong: {
        0: "Capital allowances are deducted in working out trading profit, before total profits.",
        1: "Dividends are never in total profits, so they are not deducted from them.",
        3: "Capital losses reduce chargeable gains, inside total profits."
      },
      why: "Trading and property losses claimed against total profits are deducted, then donations paid, to give taxable total profits.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-16",
      o: "e2b",
      type: "num",
      marks: 2,
      diff: 3,
      stem: "Thornvale Ltd prepares accounts to 31 March. For the year ended 31 March 2026 its main pool was £40,000 at the start of the year, and it bought no assets shown as additions in its accounts. However, its repairs and renewals of £75,000 include £30,000 for new moveable partitions for its offices; the rest is repainting. Its office costs include £60,000 for a new air-conditioning system, an integral feature. The company claims the maximum capital allowances. What are Thornvale Ltd's capital allowances for the year? Give your answer to the nearest £.",
      answer: { value: 97200, dp: 0, unit: "£" },
      steps: [
        "The partitions and the air conditioning are capital, so they are added back and given capital allowances.",
        "New moveable partitions are main-pool plant: full expensing £30,000.",
        "The air conditioning is special rate: the AIA of £60,000 (better than the 50% first-year allowance).",
        "Main pool WDA: £40,000 x 18% = £7,200. Total = £30,000 + £60,000 + £7,200 = £97,200."
      ],
      why: "Plant hidden inside an expense line is still capital: moveable partitions are plant, and an air-conditioning system is an integral feature, so both get capital allowances instead of a deduction.",
      rev: []
    },
    {
      id: "e2b-17",
      o: "e2b",
      type: "mc",
      marks: 2,
      diff: 2,
      stem: "Quarrelton Ltd's statement of profit or loss for the year ended 31 March 2026 shows repairs of £22,000. Of this, £14,000 was spent on second-hand moveable partitions to divide its open-plan office, and £8,000 on repainting the office. The company has made no other purchases of plant in the year and claims the maximum capital allowances. How should the £14,000 be treated in working out its tax-adjusted trading profit?",
      options: [
        "Add back £14,000 and claim full expensing of £14,000",
        "Add back £22,000 and claim the AIA on £22,000",
        "Make no adjustment, as the partitions are a repair",
        "Add back £14,000 and claim the AIA on £14,000"
      ],
      answer: 3,
      wrong: {
        "0": "Full expensing is only for new and unused plant; these partitions are second-hand.",
        "1": "Repainting is a revenue repair and stays deductible; only the partitions are capital.",
        "2": "Buying partitions is buying new plant, a capital item, not a repair of an existing asset."
      },
      why: "Moveable partitions are plant, so their cost is capital and added back; second-hand plant gets the annual investment allowance.",
      rev: []
    },
    {
      id: "e2b-18",
      o: "e2b",
      type: "mc",
      marks: 2,
      diff: 3,
      stem: "Kestrova Ltd began trading on 1 July 2025 and prepared its first accounts for the nine months to 31 March 2026. In that period it bought new, unused machinery for £200,000 and new, unused integral features for its factory for £790,000. It made no other purchases of plant and claims the maximum capital allowances for the period. What are Kestrova Ltd's capital allowances for the period ended 31 March 2026?",
      options: ["£965,000", "£990,000", "£970,000", "£920,000"],
      answer: 2,
      wrong: {
        "0": "This scales the 50% first-year allowance by 9/12; first-year allowances are never cut for a short period.",
        "1": "This gives an AIA of £790,000; the AIA limit is cut to £1,000,000 x 9/12 = £750,000.",
        "3": "This scales full expensing by 9/12; only the AIA limit and WDAs are cut."
      },
      why: "Full expensing £200,000; AIA limit £750,000 on the integral features; the other £40,000 gets the 50% FYA of £20,000. Total £970,000.",
      rev: []
    },
    {
      id: "e2b-19",
      o: "e2b",
      type: "num",
      marks: 2,
      diff: 3,
      stem: "Lindorra Ltd changed its accounting date and prepared accounts for the six months to 31 December 2025. Its main pool at 1 July 2025 was £60,000. In the period it bought new, unused machinery for £80,000 and a second-hand lorry for £540,000. It made no disposals and claims the maximum capital allowances. What are Lindorra Ltd's capital allowances for the six months to 31 December 2025? Give your answer to the nearest £.",
      answer: { value: 589000, dp: 0, unit: "£" },
      steps: [
        "New machinery: full expensing £80,000, not cut for the short period.",
        "AIA limit = £1,000,000 x 6/12 = £500,000, set against the lorry; the other £40,000 joins the main pool.",
        "Main pool: (£60,000 + £40,000) x 18% x 6/12 = £9,000.",
        "Total = £80,000 + £500,000 + £9,000 = £589,000."
      ],
      why: "For a short period the AIA limit and writing down allowances are cut in proportion; full expensing is given in full.",
      rev: []
    }
  ],
  mtq: [
    {
      id: "mtq-e2-01", area: "e", o: ["e2a", "e2b"],
      scenario: "Ardilda Ltd makes kitchen units and prepares accounts to 31 March. Its profit before tax for the year ended 31 March 2026 is £380,000, after the items below. The leased car is used by the sales director, partly for private journeys. On 1 April 2025 its main pool was £55,000 and it had no special rate pool. In the year it bought a new, unused cutting machine for £120,000, a second-hand lorry for £45,000 and a car with CO2 emissions of 30 g/km for £26,000, used by the finance director 25% privately. It sold no assets.",
      table: {
        caption: "Ardilda Ltd: items in the statement of profit or loss, year ended 31 March 2026",
        head: ["Item", "£"],
        rows: [
          ["Depreciation", "46,000"],
          ["Entertaining customers", "3,800"],
          ["Staff summer party", "2,900"],
          ["Fine for breaking environmental rules", "5,000"],
          ["Parking fines of employees on company business", "240"],
          ["Lease of a car with CO2 emissions of 120 g/km", "6,000"],
          ["Dividends received", "7,500"]
        ]
      },
      items: [
        {
          id: "mtq-e2-01-1", type: "num", marks: 2, diff: 2,
          stem: "What is the total amount to be added back to the profit before tax in working out Ardilda Ltd's tax-adjusted trading profit? Give your answer to the nearest £.",
          answer: { value: 55700, dp: 0, unit: "£" },
          steps: [
            "Depreciation £46,000; customer entertaining £3,800; the environmental fine £5,000.",
            "Car lease over 50 g/km: 15% x £6,000 = £900.",
            "The staff party and employees' parking fines are allowable.",
            "Total = £46,000 + £3,800 + £5,000 + £900 = £55,700."
          ],
          why: "Depreciation, customer entertaining and fines on the company are disallowed, and 15% of the lease of a high-emission car is added back.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e2-01-2", type: "mr", marks: 2, diff: 1,
          stem: "Which TWO of the items in the table need no adjustment in working out the tax-adjusted trading profit?",
          options: [
            "Entertaining customers",
            "Staff summer party",
            "Fine for breaking environmental rules",
            "Parking fines of employees on company business",
            "Dividends received"
          ],
          answer: [1, 3],
          wrong: {
            0: "Customer entertaining is added back.",
            2: "A fine on the company is added back.",
            4: "Dividends are deducted, as they are exempt."
          },
          why: "Staff entertaining and employees' parking fines incurred on company business are allowable, so they stay in the profit.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e2-01-3", type: "num", marks: 2, diff: 2,
          stem: "What are Ardilda Ltd's maximum capital allowances for the year ended 31 March 2026? Give your answer to the nearest £.",
          answer: { value: 179580, dp: 0, unit: "£" },
          steps: [
            "New cutting machine: full expensing £120,000.",
            "Second-hand lorry: AIA £45,000.",
            "Main pool: £55,000 + car £26,000 = £81,000; WDA 18% = £14,580 (no private-use restriction).",
            "Total = £120,000 + £45,000 + £14,580 = £179,580."
          ],
          why: "New plant gets full expensing, second-hand plant the AIA, and a car of 1-50 g/km joins the main pool; companies claim on the full cost whatever the private use.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e2-01-4", type: "mc", marks: 2, diff: 2,
          stem: "How does the finance director's 25% private use of the car affect Ardilda Ltd's corporation tax?",
          options: [
            "It has no effect: the director is taxed on a car benefit instead",
            "Capital allowances on the car are cut by 25%",
            "25% of the car's running costs are added back",
            "The car goes into a separate single-asset pool"
          ],
          answer: 0,
          wrong: {
            1: "Private-use restrictions apply to sole traders, not companies.",
            2: "No private-use adjustment is made to a company's costs.",
            3: "Single-asset pools for private use apply only to unincorporated businesses."
          },
          why: "A company gets full relief for the car, and the employee pays income tax on the benefit of its private use.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e2-01-5", type: "mc", marks: 2, diff: 2,
          stem: "If Ardilda Ltd sells the cutting machine in a later year for £70,000, what is the effect on its capital allowances in that year?",
          options: [
            "£70,000 is deducted from the main pool",
            "A balancing allowance of £50,000 arises",
            "A balancing charge of £70,000 arises",
            "There is no effect, as full expensing was claimed"
          ],
          answer: 2,
          wrong: {
            0: "A fully expensed asset was never in the main pool, so its proceeds do not go there.",
            1: "The machine was written off in full, so no allowance is left to give.",
            3: "The proceeds are taxed to take back allowances already given."
          },
          why: "The disposal proceeds of an asset that had full expensing are a balancing charge in the period of disposal.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-e2-02", area: "e", o: ["e2c", "e2d", "e2e", "e2f"],
      scenario: "Ulmella Ltd has traded for many years and prepares accounts to 31 March. In the year ended 31 March 2026 it made a trading loss of £95,000 after capital allowances. It owns a let office building, bought with a bank loan. It wants relief for the loss as soon as possible. It has no related 51% group companies and receives no dividends. Its results are below.",
      table: {
        caption: "Ulmella Ltd: results",
        head: ["Item", "Year to 31 March 2025 (£)", "Year to 31 March 2026 (£)"],
        rows: [
          ["Tax-adjusted trading profit (loss)", "140,000", "(95,000)"],
          ["Rents receivable from the office building", "26,000", "30,000"],
          ["Repairs and insurance of the office building", "8,000", "8,000"],
          ["Interest on the loan to buy the office building", "6,000", "6,000"],
          ["Bank interest receivable", "7,000", "9,000"],
          ["Qualifying charitable donations paid", "2,000", "2,500"]
        ]
      },
      items: [
        {
          id: "mtq-e2-02-1", type: "num", marks: 2, diff: 1,
          stem: "What is Ulmella Ltd's property business profit for the year ended 31 March 2026? Give your answer to the nearest £.",
          answer: { value: 22000, dp: 0, unit: "£" },
          steps: [
            "Rents £30,000 less repairs and insurance £8,000 = £22,000.",
            "The loan interest is a non-trading loan relationship debit, not a property expense."
          ],
          why: "For a company, interest on a loan to buy a let property is dealt with under the loan relationship rules, not in property income.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e2-02-2", type: "num", marks: 2, diff: 2,
          stem: "What is Ulmella Ltd's loan relationship income for the year ended 31 March 2026? Give your answer to the nearest £.",
          answer: { value: 3000, dp: 0, unit: "£" },
          steps: [
            "Non-trading credit: bank interest £9,000.",
            "Non-trading debit: interest on the office building loan £6,000.",
            "Loan relationship income = £9,000 − £6,000 = £3,000."
          ],
          why: "Interest received and interest on a loan for a let property are both non-trading, so they are netted as loan relationship income.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e2-02-3", type: "mc", marks: 2, diff: 2,
          stem: "Which claims will give Ulmella Ltd relief for its loss as soon as possible?",
          options: [
            "Carry the whole loss back to the year ended 31 March 2025",
            "Set it against total profits of 2026, then carry the rest back to 2025",
            "Set it against total profits of 2026, then carry the rest forward",
            "Carry the whole loss forward against future total profits"
          ],
          answer: 1,
          wrong: {
            0: "A carry-back claim can be made only after a claim against total profits of the loss period.",
            2: "Carrying the rest forward delays relief that carry-back would give now.",
            3: "Carrying forward gives relief only in later periods."
          },
          why: "The fastest relief is a claim against total profits of the loss period, followed by carrying the rest back against total profits of the previous 12 months.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e2-02-4", type: "num", marks: 2, diff: 3,
          stem: "Using the claims that give relief as soon as possible, what are Ulmella Ltd's taxable total profits for the year ended 31 March 2025? Give your answer to the nearest £.",
          answer: { value: 87000, dp: 0, unit: "£" },
          steps: [
            "2026 total profits: property £22,000 + loan relationship £3,000 = £25,000, relieved first.",
            "Loss carried back = £95,000 − £25,000 = £70,000.",
            "2025 total profits: trading £140,000 + property (£26,000 − £8,000) £18,000 + loan relationship (£7,000 − £6,000) £1,000 = £159,000.",
            "TTP = £159,000 − £70,000 − donations £2,000 = £87,000."
          ],
          why: "The current-period claim uses all of 2026's total profits; the rest is set against total profits of 2025 before its donations.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e2-02-5", type: "mc", marks: 2, diff: 2,
          stem: "With those claims, how much of the qualifying charitable donations paid in the year ended 31 March 2026 is relieved?",
          options: ["£2,500", "£2,000", "£1,250", "£0"],
          answer: 3,
          wrong: {
            0: "The loss claim leaves no profit for the donations of 2026.",
            1: "This is the donation of 2025, which is relieved in that year.",
            2: "Donations are not partly relieved by sharing; here there is no profit left."
          },
          why: "The current-period claim is all or nothing and comes before donations, so 2026's total profits are reduced to nil and its £2,500 of donations is lost.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: [
    {
      id: "cr-e2-01", area: "e", o: ["e2a", "e2b", "e2e", "e2f", "e4a"],
      scenario: "Marvento Ltd, a UK-resident company, makes garden furniture and prepares accounts to 31 March. It has owned 70% of the shares of Kavunda Ltd for several years; it has no other related 51% group companies. Its profit before tax for the year ended 31 March 2026 is £214,600, after the items in the first table. Notes: (1) On 1 April 2025 Marvento Ltd paid a premium of £36,000 for a 12-year lease of a showroom it uses for its trade; the accounts amortise it over the lease. (2) The gifts were 120 calendars at £15 each and 40 bottles of wine at £30 each, all carrying the company's logo. (3) The car lease is for a car with CO2 emissions of 95 g/km used by the sales manager. (4) The legal fees are £900 for recovering trade debts and £5,400 for buying a new warehouse. (5) The rents are from a small office building that the company owns and lets; it has no costs. (6) The profit on the sale of an investment gave a chargeable gain, after indexation, of £11,800. (7) The machine sold had been in the main pool; it was sold for £4,500, less than its cost. (8) The bank interest is on a deposit account, on the accruals basis. (9) Marvento Ltd paid the gift aid donation during the year, and it has no losses brought forward. Capital allowance details are in the second table; new assets were unused, and the company claims the maximum allowances.",
      table: {
        caption: "Marvento Ltd: items in the statement of profit or loss, year ended 31 March 2026 (£)",
        head: ["Item", "£"],
        rows: [
          ["Depreciation", "41,200"],
          ["Amortisation of the lease premium (note 1)", "3,000"],
          ["Entertaining customers", "4,600"],
          ["Staff party", "3,100"],
          ["Gifts to customers (note 2)", "3,000"],
          ["Legal fees (note 4)", "6,300"],
          ["Gift aid donation paid to a national charity", "2,000"],
          ["Car lease (note 3)", "7,200"],
          ["Bank interest receivable (note 8)", "2,600"],
          ["Dividends received: from Kavunda Ltd £15,000; from an unconnected company £6,000", "21,000"],
          ["Profit on sale of a machine (note 7)", "3,200"],
          ["Profit on sale of an investment (note 6)", "13,000"],
          ["Rents receivable (note 5)", "9,000"]
        ]
      },
      items: [
        {
          id: "cr-e2-01-1", type: "fill", marks: 6, diff: 2, unit: "£",
          stem: "Complete the computation of Marvento Ltd's tax-adjusted trading profit before capital allowances for the year ended 31 March 2026. Enter 0 where no adjustment is needed.",
          lines: [
            { t: "Profit before tax", v: 214600 },
            { t: "Add back", head: true },
            { t: "Depreciation", gap: { value: 41200, dp: 0 } },
            { t: "Amortisation of the lease premium", gap: { value: 3000, dp: 0 } },
            { t: "Entertaining customers", gap: { value: 4600, dp: 0 } },
            { t: "Staff party", gap: { value: 0, dp: 0 } },
            { t: "Gifts to customers", gap: { value: 1200, dp: 0 } },
            { t: "Legal fees", gap: { value: 5400, dp: 0 } },
            { t: "Gift aid donation", gap: { value: 2000, dp: 0 } },
            { t: "Car lease", gap: { value: 1080, dp: 0 } },
            { t: "Deduct", head: true },
            { t: "Bank interest receivable", gap: { value: 2600, dp: 0 } },
            { t: "Dividends received", gap: { value: 21000, dp: 0 } },
            { t: "Profit on sale of a machine", gap: { value: 3200, dp: 0 } },
            { t: "Profit on sale of an investment", gap: { value: 13000, dp: 0 } },
            { t: "Rents receivable", gap: { value: 9000, dp: 0 } },
            { t: "Deduction for the lease premium", gap: { value: 2340, dp: 0 } },
            { t: "Tax-adjusted trading profit before capital allowances", gap: { value: 221940, dp: 0 }, total: true }
          ],
          steps: [
            "Depreciation and amortisation are capital: add back £41,200 and £3,000.",
            "Customer entertaining is disallowed (£4,600); the staff party is allowable (0).",
            "Gifts: calendars are branded, not food or drink and under £50: allowable; wine is drink: add back 40 x £30 = £1,200.",
            "Legal fees: debt recovery is allowable; buying a warehouse is capital: add back £5,400.",
            "The gift aid donation is a qualifying charitable donation: add back £2,000 and deduct it from total profits.",
            "Car lease over 50 g/km: 15% x £7,200 = £1,080.",
            "Deduct income taxed elsewhere or exempt: interest £2,600, dividends £21,000, the profits on the machine £3,200 and the investment £13,000, rents £9,000.",
            "Lease premium: (£36,000 − £36,000 x 2% x 11) ÷ 12 = £28,080 ÷ 12 = £2,340.",
            "Total: £214,600 + £58,480 − £51,140 = £221,940."
          ],
          why: "Capital items, customer entertaining, food and drink gifts, the qualifying donation and 15% of the high-emission car lease are added back; income taxed under other headings or exempt is deducted, and the short lease premium is relieved by the landlord's taxable amount over 12 years.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-e2-01-2", type: "fill", marks: 4, diff: 2, unit: "£",
          stem: "Complete Marvento Ltd's capital allowances for the year ended 31 March 2026, using the second table.",
          table: {
            caption: "Marvento Ltd: capital allowance details, year ended 31 March 2026",
            head: ["Item", "£"],
            rows: [
              ["Main pool at 1 April 2025", "64,000"],
              ["Special rate pool at 1 April 2025", "22,500"],
              ["New, unused machinery bought 1 May 2025", "85,000"],
              ["Second-hand forklift truck", "18,000"],
              ["New heating system for the factory (an integral feature)", "40,000"],
              ["Car with CO2 emissions of 38 g/km", "21,000"],
              ["Proceeds of the machine sold (note 7)", "4,500"]
            ]
          },
          lines: [
            { t: "Full expensing on the new machinery", gap: { value: 85000, dp: 0 } },
            { t: "Annual investment allowance", gap: { value: 58000, dp: 0 } },
            { t: "Main pool writing down allowance", gap: { value: 14490, dp: 0 } },
            { t: "Special rate pool writing down allowance", gap: { value: 1350, dp: 0 } },
            { t: "Total capital allowances", gap: { value: 158840, dp: 0 }, total: true },
            { t: "Main pool carried forward at 31 March 2026", gap: { value: 66010, dp: 0 } }
          ],
          steps: [
            "New machinery: full expensing, £85,000.",
            "AIA on the forklift £18,000 and the heating system £40,000: £58,000, within the £1,000,000 limit.",
            "Main pool: £64,000 + car £21,000 − proceeds £4,500 = £80,500; WDA 18% = £14,490.",
            "Special rate pool: £22,500 x 6% = £1,350.",
            "Total = £85,000 + £58,000 + £14,490 + £1,350 = £158,840.",
            "Main pool carried forward = £80,500 − £14,490 = £66,010."
          ],
          why: "Full expensing covers new main-pool plant; the AIA covers second-hand plant and the integral feature; the car (1-50 g/km) joins the main pool, and the sale proceeds, below cost, come off it.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-e2-01-3", type: "fill", marks: 5, diff: 2, unit: "£",
          stem: "For this task only, assume that Marvento Ltd's tax-adjusted trading profit after capital allowances for the year ended 31 March 2026 is £72,000 (this is not the figure from the earlier tasks). Complete its taxable total profits and its corporation tax liability for the year.",
          lines: [
            { t: "Tax-adjusted trading profit", v: 72000 },
            { t: "Loan relationship income", gap: { value: 2600, dp: 0 } },
            { t: "Property business income", gap: { value: 9000, dp: 0 } },
            { t: "Chargeable gain", gap: { value: 11800, dp: 0 } },
            { t: "Total profits", gap: { value: 95400, dp: 0 }, total: true },
            { t: "Less: qualifying charitable donation", gap: { value: 2000, dp: 0 } },
            { t: "Taxable total profits", gap: { value: 93400, dp: 0 }, total: true },
            { t: "Augmented profits", gap: { value: 99400, dp: 0 } },
            { t: "Upper limit for the year", gap: { value: 125000, dp: 0 } },
            { t: "Corporation tax at the main rate of 25%", gap: { value: 23350, dp: 0 } },
            { t: "Less: marginal relief", gap: { value: 361, dp: 0 } },
            { t: "Corporation tax liability", gap: { value: 22989, dp: 0 }, total: true }
          ],
          steps: [
            "Total profits = £72,000 + interest £2,600 + rents £9,000 + gain £11,800 = £95,400.",
            "TTP = £95,400 − donation £2,000 = £93,400.",
            "Augmented profits add the dividend from the unconnected company only: £93,400 + £6,000 = £99,400 (dividends from Kavunda Ltd, a 51% subsidiary, are left out).",
            "With one related 51% group company the limits are halved: upper £250,000 ÷ 2 = £125,000; lower £25,000.",
            "Augmented profits lie between the limits, so marginal relief applies.",
            "Corporation tax at 25%: £93,400 x 25% = £23,350.",
            "Marginal relief = (£125,000 − £99,400) x 3/200 x £93,400 ÷ £99,400 = £384.00 x 0.9396 = £361.",
            "Liability = £23,350 − £361 = £22,989."
          ],
          why: "TTP adds the other income and gains to trading profit and deducts the donation; the rate is set by augmented profits against limits shared with the one related 51% group company, and marginal relief reduces tax at the main rate.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "cr-e2-02", area: "e", o: ["e2d", "e2f"],
      scenario: "Corvamar Ltd, a UK-resident company, has made printed packaging for many years and prepares accounts to 31 March. Until 2025 it traded profitably, supplying cartons to food producers. During the year ended 31 March 2026 its energy costs rose sharply and its largest customer, which had taken about a third of its output, moved its orders to an overseas supplier. As a result the company made a tax-adjusted trading loss, after capital allowances, of £250,000 for that year. Its other income in the year was interest on a deposit account and a chargeable gain on the sale of a small investment. The board has since cut costs and won two new customers, and the finance director expects the company to return to profit in the year ending 31 March 2027, with the forecast results shown in the table; she expects profits at about that level for the following few years too. Cash is tight after the loss, and she would like relief for the loss as soon as possible, but she has asked whether that is also the best use of it, given that the company may lose relief for some of its charitable donations. Corvamar Ltd has no related 51% group companies, receives no dividends and has no losses brought forward. It continues to pay qualifying charitable donations each year to a local hospice. All its accounting periods are of 12 months, and the directors have no plans to stop trading or to sell the business. Its actual and forecast results are below.",
      table: {
        caption: "Corvamar Ltd: results (the year ending 31 March 2027 is a forecast)",
        head: ["Item", "Year to 31 March 2025 (£)", "Year to 31 March 2026 (£)", "Year to 31 March 2027 (£)"],
        rows: [
          ["Tax-adjusted trading profit (loss)", "168,000", "(250,000)", "90,000"],
          ["Property business income", "10,000", "–", "6,000"],
          ["Loan relationship income", "4,000", "12,000", "–"],
          ["Chargeable gains", "–", "18,000", "–"],
          ["Qualifying charitable donations paid", "2,000", "3,000", "4,000"]
        ]
      },
      items: [
        {
          id: "cr-e2-02-1", type: "fill", marks: 8, diff: 2, unit: "£",
          stem: "Complete Corvamar Ltd's taxable total profits for each of the three years, on the basis that the loss is relieved as soon as possible and that any loss carried forward is claimed only to the extent that leaves the year's donations relieved. Enter 0 where a figure is nil.",
          lines: [
            { t: "Year ended 31 March 2025", head: true },
            { t: "Total profits", gap: { value: 182000, dp: 0 } },
            { t: "Less: trading loss carried back", gap: { value: 182000, dp: 0 } },
            { t: "Less: qualifying charitable donations relieved", gap: { value: 0, dp: 0 } },
            { t: "Taxable total profits", gap: { value: 0, dp: 0 }, total: true },
            { t: "Year ended 31 March 2026", head: true },
            { t: "Total profits", gap: { value: 30000, dp: 0 } },
            { t: "Less: trading loss of the period", gap: { value: 30000, dp: 0 } },
            { t: "Taxable total profits", gap: { value: 0, dp: 0 }, total: true },
            { t: "Year ending 31 March 2027", head: true },
            { t: "Total profits", gap: { value: 96000, dp: 0 } },
            { t: "Less: trading loss brought forward", gap: { value: 38000, dp: 0 } },
            { t: "Less: qualifying charitable donations", gap: { value: 4000, dp: 0 } },
            { t: "Taxable total profits", gap: { value: 54000, dp: 0 }, total: true }
          ],
          steps: [
            "2026: total profits = loan relationship £12,000 + gains £18,000 = £30,000; the current-period claim sets £30,000 of the loss against them; TTP nil and the £3,000 donation is unrelieved.",
            "Loss left = £250,000 − £30,000 = £220,000, carried back to the year to 31 March 2025.",
            "2025: total profits = £168,000 + £10,000 + £4,000 = £182,000; the claim takes all £182,000 (all or nothing); TTP nil and the £2,000 donation is unrelieved.",
            "Loss carried forward = £220,000 − £182,000 = £38,000.",
            "2027: total profits = £90,000 + £6,000 = £96,000; claiming all £38,000 still leaves £58,000, more than the £4,000 donation, so the whole loss is used.",
            "TTP 2027 = £96,000 − £38,000 − £4,000 = £54,000."
          ],
          why: "The loss is set first against total profits of the loss period and then of the previous 12 months, each claim all or nothing and before donations; the rest is carried forward against total profits of the next period.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-e2-02-2", type: "num", marks: 3, diff: 2,
          stem: "Calculate Corvamar Ltd's corporation tax liability for the year ended 31 March 2025 before any relief for the loss of the year ended 31 March 2026. Give your answer to the nearest £.",
          answer: { value: 43950, dp: 0, unit: "£" },
          steps: [
            "Before the claim: TTP = £168,000 + £10,000 + £4,000 − £2,000 = £180,000.",
            "Tax at 25% = £45,000; marginal relief = (£250,000 − £180,000) x 3/200 = £1,050; liability = £43,950.",
            "A carry-back that reduces this TTP to nil would repay all of it."
          ],
          why: "TTP of £180,000 lies between £50,000 and £250,000, with no related 51% group companies and no dividends, so tax is charged at 25% less marginal relief.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-e2-02-3", type: "write", marks: 4, diff: 2,
          stem: "Explain the ways in which Corvamar Ltd can relieve its trading loss, and advise whether relieving it as soon as possible is the best use of the loss.",
          guide: [
            { p: "The loss can be set against total profits of the year to 31 March 2026 (£30,000), before donations; this claim is all or nothing.", m: 1 },
            { p: "After that claim, the rest can be carried back against total profits of the previous 12 months, the year to 31 March 2025 (£182,000), also all or nothing.", m: 1 },
            { p: "Any loss not relieved, or the whole loss if no claims are made, is carried forward against total profits of later periods, where the company can choose how much to claim.", m: 1 },
            { p: "The claims must be made within two years of 31 March 2026.", m: 1 },
            { p: "Carrying back saves tax at an effective 26.5% on most of the 2025 profits (marginal relief band), giving a repayment of about £44,000 now, which helps cash flow after a loss.", m: 1 },
            { p: "Carrying the whole loss forward would take several years to use against forecast profits of about £96,000 a year, saving tax at no more than about 26.5% and mostly later.", m: 1 },
            { p: "The cost of early relief is that £5,000 of donations (£3,000 in 2026 and £2,000 in 2025) are wasted, and the 2026 claim saves tax at only 19%; this is small next to the benefit, so relief as soon as possible is the best choice.", m: 1 },
            { p: "The later profits are only a forecast and may not arise, so carrying the loss forward makes relief less certain; relief now is the safer choice.", m: 1 },
            { p: "The current-period and carry-back claims cannot be restricted to keep the donations relieved, whereas a claim for the £38,000 carried forward can be, so the 2027 donations need not be wasted.", m: 1 }
          ],
          model: "Corvamar Ltd can first set the loss against its total profits of the loss-making year to 31 March 2026, which are £30,000 of loan relationship income and gains. Once that claim is made, the rest can be carried back against its total profits of the previous 12 months, the year to 31 March 2025, which are £182,000. Both claims are all or nothing, are given before qualifying charitable donations and must be made within two years of 31 March 2026. Any loss left, here £38,000, or the whole loss if no claims are made, is carried forward against total profits of later periods, where the company chooses how much to claim.\n\nRelieving the loss as soon as possible is the best use of it. The carry-back removes tax of £43,950 for the year to 31 March 2025, most of it saved at an effective 26.5% because those profits fell within the marginal relief band, and the repayment comes now, when the company needs cash after a loss. Carrying the whole loss forward would take more than two years to use against forecast profits of about £96,000 a year, and would save tax later and at no better rate. The forecast profits may not arise, so waiting would also make relief less certain. The cost of early relief is small: the 2026 claim saves tax at only 19% and £5,000 of donations (£3,000 in 2026 and £2,000 in 2025) are wasted, which is minor next to the benefit of the carry-back.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
