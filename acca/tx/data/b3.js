// ACCA TX-UK part B3: Trading profits, losses and partners. Original content (see acca/tools/FORMAT.md). Tax year
// 2025/26, Finance Act 2025 (the tax year basis of assessment; the cash basis the default for unincorporated
// businesses); rates from acca/tx/data/rates.js.
(window.ACCA_TX_DATA = window.ACCA_TX_DATA || {}).b3 = {
  lessons: {
    b3a: {
      cap: "Basis of taxing profit",
      tldr: "Profits are taxed for the tax year itself, apportioning accounts by months; the cash basis is the default, accruals by election.",
      icon: "chart",
      points: [
        { h: "The tax year basis", t: "A trader is taxed on the profits **of the tax year** (6 April to 5 April). Accounts drawn up to **31 March** (or 1 to 4 April) are treated as ending on 5 April, so need no apportionment." },
        { h: "Other year ends", t: "If accounts end on another date, the profits of the two periods of account that overlap the tax year are **time-apportioned** by months. A 31 December year end: 9/12 of one year plus 3/12 of the next." },
        { h: "Opening year", t: "The first tax year taxes profits from the **day trading starts to the next 5 April**, apportioned from the first period of account to the nearest month." },
        { h: "Closing year", t: "The final tax year taxes profits from **6 April to the date trading stops**. Each period's profit is taxed once: there are no overlap profits." },
        { h: "The cash basis", t: "The **default** for sole traders and partnerships of individuals: income is taxed when **received** and expenses deducted when **paid**. Plant (not cars) is deducted when paid, instead of capital allowances." },
        { h: "The accruals basis", t: "A trader may **elect** for the accruals basis: income when earned and expenses when incurred, as in normal accounts, with capital allowances. Companies and LLPs always use accruals." },
        { h: "Transition profits", t: "Extra profits from the change of basis are taxed **one fifth a year, 2023/24 to 2027/28**, as a **separate line** of trading income. They count in adjusted net income (the **personal allowance** taper) and bear class 4 NIC." },
        { h: "Provisional figures", t: "If later accounts are not ready by the filing date, the return uses **provisional figures** and is **amended** once they are final, within 12 months of the filing date (2025/26: by 31 January 2028)." }
      ],
      visual: {
        kind: "compare", title: "Which profits fall in 2025/26",
        cols: ["Situation", "Profits taxed in 2025/26"],
        rows: [
          { h: "Year end 31 March", cells: ["Accounts to 31 March 2026", "The whole year to 31 March 2026"] },
          { h: "Year end 31 December", cells: ["Accounts to 31 December", "9/12 of 2025 plus 3/12 of 2026"] },
          { h: "Started 1 August 2025", cells: ["First tax year", "1 August 2025 to 5 April 2026"] },
          { h: "Stopped 31 January 2026", cells: ["Final tax year", "6 April 2025 to 31 January 2026"] }
        ]
      },
      terms: [
        { t: "Tax year basis", d: "The rule that a trader is taxed on the profits arising in the tax year itself, apportioning accounts that do not end on 31 March or 5 April." },
        { t: "Period of account", d: "The period for which a trader draws up accounts." },
        { t: "Cash basis", d: "Working out profit from money received and paid in the period, the default for unincorporated businesses." },
        { t: "Accruals basis", d: "Working out profit from income earned and expenses incurred in the period, with capital allowances." }
      ],
      example: {
        scenario: "Wendell Groat makes up accounts to 30 September. His tax-adjusted profits are £48,000 for the year to 30 September 2025 and £60,000 for the year to 30 September 2026.",
        steps: [
          "2025/26 runs from 6 April 2025 to 5 April 2026.",
          "April to September 2025 (6 months) falls in the year to 30 September 2025: 6/12 x £48,000 = £24,000.",
          "October 2025 to March 2026 (6 months) falls in the year to 30 September 2026: 6/12 x £60,000 = £30,000.",
          "Total = £24,000 + £30,000."
        ],
        answer: "Wendell's trading profit for 2025/26 is £54,000."
      },
      traps: [
        { wrong: "Tax the accounts that end in the tax year.", right: "That was the old current year basis; now the tax year's own profits are taxed, apportioned from accounts." },
        { wrong: "A 31 March year end needs apportioning.", right: "Accounts to 31 March are treated as ending on 5 April, so they match the tax year." },
        { wrong: "Under the cash basis plant gets capital allowances.", right: "Plant other than cars is deducted when paid; only cars get capital allowances." },
        { wrong: "The cash basis must be elected.", right: "It is the default; it is the accruals basis that must be elected." },
        { wrong: "Leave out transition profits: they belong to 2023/24.", right: "They are spread over 2023/24 to 2027/28: add one fifth to the trading profit of 2025/26, as examiners keep finding candidates forget." }
      ],
      check: {
        q: "Accounts end on 31 December. What share of the year to 31 December 2025 falls in 2025/26?",
        options: ["3/12", "9/12", "12/12"],
        answer: 1,
        why: "April to December 2025 is 9 months of that year's accounts; January to March 2026 comes from the next year's."
      }
    },
    b3b: {
      cap: "Badges of trade",
      tldr: "The badges of trade, such as the subject matter, how long it is held, frequency and motive, decide whether a sale is trading.",
      icon: "search",
      points: [
        { h: "Why it matters", t: "A profit from **trading** bears income tax and class 4 NIC. A gain on selling an **investment** or a personal asset is a capital gain, taxed at lower rates with an annual exempt amount." },
        { h: "Subject matter", t: "Goods that give **no income or personal enjoyment**, such as a large quantity of a commodity, are more likely bought to trade. Shares, land or art may be investments." },
        { h: "Length of ownership", t: "A **short** time between buying and selling points to trading; holding for many years points to investment." },
        { h: "Frequency", t: "**Repeated** similar transactions point to trading, even if a single one would not." },
        { h: "Supplementary work", t: "Work done to make an asset easier to sell, such as **repairing, improving** or splitting it into lots, points to trading." },
        { h: "Reason for sale", t: "A sale forced by **circumstances**, such as needing cash for an emergency, points away from trading." },
        { h: "Motive and finance", t: "A **profit motive** points to trading but is not enough alone. Buying with **short-term borrowing** that only a quick sale can repay points to trading." },
        { h: "How acquired", t: "An asset received as a **gift or inheritance** is unlikely to be a trading asset when sold." }
      ],
      visual: {
        kind: "compare", title: "Reading the badges",
        cols: ["Points to trading", "Points away from trading"],
        rows: [
          { h: "Subject matter", cells: ["Bulk goods, no use or income", "Income or personal enjoyment"] },
          { h: "Ownership", cells: ["Sold soon after buying", "Held for many years"] },
          { h: "Frequency", cells: ["Repeated similar deals", "A single deal"] },
          { h: "Supplementary work", cells: ["Repaired or improved to sell", "Sold as it was"] },
          { h: "Reason for sale", cells: ["Planned at purchase", "Forced by circumstances"] },
          { h: "How acquired", cells: ["Bought with short-term loan", "Gift or inheritance"] }
        ]
      },
      terms: [
        { t: "Badges of trade", d: "The tests used to decide whether a person is trading: subject matter, length of ownership, frequency, supplementary work, reason for sale and motive." },
        { t: "Supplementary work", d: "Work done on an asset to make it easier to sell or worth more, a sign of trading." },
        { t: "Trading income", d: "Profits of a trade, profession or vocation, charged to income tax." }
      ],
      example: {
        scenario: "Lionel Tasker, an electrician, bought a run-down house with a six-month bridging loan, rewired and redecorated it, and sold it four months later. He has done the same with two other houses in the last two years.",
        steps: [
          "Length of ownership: four months, short.",
          "Supplementary work: the house was repaired and improved to sell.",
          "Frequency: the third similar deal in two years.",
          "Finance: a short-term loan that only a sale could repay."
        ],
        answer: "The badges point to trading: Lionel's profits are trading income, taxed to income tax and class 4 NIC."
      },
      traps: [
        { wrong: "A profit motive proves trading.", right: "Investors also hope for profit; the motive is one badge among several." },
        { wrong: "One deal can never be a trade.", right: "A single deal can be trading if other badges, such as the subject matter, point to it." },
        { wrong: "Any sale at a profit is trading.", right: "A gain on an investment or personal asset is a capital gain." }
      ],
      check: {
        q: "Which badge of trade looks at how long an asset was held?",
        options: ["Frequency", "Length of ownership", "Subject matter"],
        answer: 1,
        why: "Length of ownership: a quick resale points to trading; a long holding points to investment."
      }
    },
    b3c: {
      cap: "Adjusting profit",
      tldr: "Start from accounting profit, add back costs not wholly and exclusively for the trade or capital, and take out non-trading income.",
      icon: "layers",
      points: [
        { h: "The method", t: "Start with the **net profit** in the accounts. **Add back** expenses that are not allowable; **deduct** income that is not trading income, and allowable costs missing from the accounts. Then deduct capital allowances." },
        { h: "The test", t: "An expense is allowable if it is **wholly and exclusively** for the trade and **revenue**, not capital. Where a cost has a private part that can be identified, only the private part is added back." },
        { h: "Always add back", t: "**Depreciation**, the owner's own **salary** or drawings, the owner's income tax and NIC, **capital** spending (improvements, legal fees on buying property), and fines on the owner." },
        { h: "Entertaining and gifts", t: "**Customer entertaining** is disallowed; **staff** entertaining is allowed. Gifts to customers are allowed only if they carry a conspicuous advert, cost **£50 or less** per person a year and are not food, drink, tobacco or vouchers." },
        { h: "Private use", t: "The owner's **private share** of motor, phone or home costs is added back. A leased car with CO2 over **50 g/km** has **15%** of the lease cost disallowed." },
        { h: "Repairs and leases", t: "Repairs are allowed; **improvements** are capital. Legal fees to **renew** a short lease (50 years or less) are allowed; those for buying a new lease are not." },
        { h: "Goods taken", t: "Goods the owner takes for private use are treated as sold at **selling price**: if no entry is made, add back the selling price." },
        { h: "Pre-trading costs", t: "Revenue costs incurred in the **7 years** before trading starts are allowable if they would have been allowable during trading, and are treated as incurred on the **first day of trading**." }
      ],
      visual: {
        kind: "flow", title: "From accounts to tax-adjusted trading profit",
        steps: [
          { h: "Net profit per accounts", t: "The starting point" },
          { h: "Add back", t: "Disallowed costs: depreciation, capital, private, owner's pay" },
          { h: "Deduct", t: "Non-trading income: interest, rent, profits on sale" },
          { h: "Deduct allowable extras", t: "Allowable costs not in the accounts, such as pre-trading costs" },
          { h: "Less capital allowances", t: "Tax-adjusted trading profit" }
        ]
      },
      terms: [
        { t: "Wholly and exclusively", d: "The test for a trader's expense: incurred only for the purposes of the trade." },
        { t: "Disallowable expenditure", d: "Costs in the accounts that are not deductible for tax, which are added back to profit." },
        { t: "Pre-trading expenditure", d: "Costs incurred in the seven years before a trade starts, treated as incurred on the first day of trading." },
        { t: "Tax-adjusted trading profit", d: "Accounting profit after adding back disallowed costs, deducting non-trading income and deducting capital allowances." }
      ],
      example: {
        scenario: "Ines Halloran's accounts show a net profit of £52,400 after charging depreciation £6,100, entertaining customers £1,200, a staff party £800 and legal fees of £1,500 on buying a new shop. They include bank interest received of £400.",
        steps: [
          "Start: £52,400.",
          "Add back depreciation £6,100, customer entertaining £1,200 and the capital legal fees £1,500. The staff party is allowed.",
          "Deduct the bank interest of £400, which is savings income.",
          "£52,400 + £6,100 + £1,200 + £1,500 - £400 = £60,800."
        ],
        answer: "Ines's tax-adjusted profit before capital allowances is £60,800."
      },
      traps: [
        { wrong: "Depreciation is allowed if it is straight-line.", right: "Depreciation is always added back; capital allowances replace it." },
        { wrong: "All entertaining is disallowed.", right: "Entertaining staff is allowed; entertaining customers is not." },
        { wrong: "Add back the cost of goods taken.", right: "Goods taken are treated as sold at selling price; with no entry, add back the selling price." },
        { wrong: "Wages paid to the owner's spouse are disallowed.", right: "They are allowed if the pay is reasonable for work done in the business." },
        { wrong: "In Section C, list only the items you adjust.", right: "List every item, showing 0 for those needing no adjustment, in one column with deductions as negatives: marks are given for the zeros too." }
      ],
      check: {
        q: "How is depreciation treated in the adjustment of profit?",
        options: ["Allowed", "Added back", "Allowed at half"],
        answer: 1,
        why: "Depreciation is never allowable; capital allowances are given instead."
      }
    },
    b3d: {
      cap: "Capital allowances",
      tldr: "Plant gets the annual investment allowance, then 18% or 6% writing down allowances by pool; cars by CO2; sales give balancing adjustments.",
      icon: "factory",
      points: [
        { h: "What is plant", t: "**Plant** is apparatus used to carry on the business (machinery, vans, computers and software, furniture), not the **setting** in which it is carried on, such as the building itself or land." },
        { h: "Annual investment allowance", t: "**AIA: 100%** of spending on plant up to **£1,000,000** for a 12-month period, scaled for longer or shorter periods. Not on cars." },
        { h: "Writing down allowances", t: "The **main pool** gets **18%** a year on its balance; the **special rate pool** **6%**. Scale WDAs by months for a period that is not 12 months." },
        { h: "Cars", t: "**New zero emission**: 100% first-year allowance. CO2 **1-50 g/km** or second-hand zero emission: **main pool**, 18%. Over **50 g/km**: **special rate pool**, 6%." },
        { h: "Private use by the owner", t: "An asset the **owner** uses privately goes in its own column. The full allowance is worked out, but only the **business share** is claimed. Employees' private use does not restrict allowances." },
        { h: "Disposals", t: "Deduct the **lower of sale proceeds and original cost** from the pool. If the result is negative, a **balancing charge** is added to profit." },
        { h: "Small pools and cessation", t: "A main or special rate pool of **£1,000 or less** may be written off in full. In the final period there is no AIA or WDA: a **balancing allowance** or charge clears each pool." }
      ],
      visual: {
        kind: "compare", title: "Where each purchase goes",
        cols: ["Purchase", "Allowance"],
        rows: [
          { h: "Machinery, vans, computers", cells: ["Plant", "AIA 100%, then main pool 18%"] },
          { h: "New zero emission car", cells: ["Car", "100% first-year allowance"] },
          { h: "Car of 1-50 g/km", cells: ["Car", "Main pool, 18%"] },
          { h: "Car over 50 g/km", cells: ["Car", "Special rate pool, 6%"] },
          { h: "Owner's car with private use", cells: ["Own column", "Allowance x business share"] }
        ]
      },
      terms: [
        { t: "Plant and machinery", d: "Assets used to carry on a business, as opposed to the setting in which it is carried on." },
        { t: "Annual investment allowance", d: "A 100% allowance on spending on plant (not cars) up to £1,000,000 a year." },
        { t: "Writing down allowance", d: "The yearly allowance on a pool's balance: 18% in the main pool, 6% in the special rate pool." },
        { t: "Tax written down value", d: "The balance of a pool or asset after allowances, carried forward to the next period." },
        { t: "Balancing charge", d: "An addition to profit when disposal value exceeds the pool's or asset's tax written down value." },
        { t: "Balancing allowance", d: "An extra allowance when an asset or pool is disposed of for less than its tax written down value, for a pool only on cessation." }
      ],
      example: {
        scenario: "Kendra Voss's accounts cover the year to 31 March 2026. Her main pool brought forward is £42,000. She buys machinery for £25,000 and sells a machine for £3,000 (it cost £8,000).",
        steps: [
          "AIA on the machinery: £25,000.",
          "Main pool: £42,000 - £3,000 (lower of proceeds and cost) = £39,000.",
          "WDA at 18%: £39,000 x 18% = £7,020; carried forward £31,980.",
          "Total allowances = £25,000 + £7,020 = £32,020."
        ],
        answer: "Kendra deducts capital allowances of £32,020 from her tax-adjusted profit."
      },
      traps: [
        { wrong: "AIA can be claimed on a car.", right: "Cars never get AIA; they go to a pool or, if new zero emission, get a 100% first-year allowance." },
        { wrong: "Deduct sale proceeds even if above cost.", right: "Deduct the lower of proceeds and original cost." },
        { wrong: "An employee's private use cuts allowances.", right: "Only the owner's private use restricts allowances." },
        { wrong: "A balancing allowance arises on the main pool every year.", right: "A pool gives a balancing allowance only when the trade ceases." },
        { wrong: "In a short first period, scale only for private use.", right: "Scale the WDA by months (e.g. x 8/12) and then take the business share (e.g. x 80%): both cuts apply." },
        { wrong: "An expense line holds only revenue items.", right: "Look inside repairs and similar lines: new plant there, such as moveable partitions, is added back and gets capital allowances." }
      ],
      check: {
        q: "What is the writing down allowance on the main pool for a 12-month period?",
        options: ["6%", "18%", "100%"],
        answer: 1,
        why: "The main pool gets 18% a year; the special rate pool gets 6%."
      }
    },
    b3e: {
      cap: "Buildings and pools",
      tldr: "Structures get 3% a year of cost; short-life assets can be kept apart for a balancing allowance; integral features get 6%.",
      icon: "building",
      points: [
        { h: "Structures and buildings allowance", t: "**SBA: 3% a year, straight line,** on the cost of building a new non-residential structure (offices, shops, factories), from when it is brought into use. **Land** is excluded, and so are homes." },
        { h: "SBA in a period", t: "Time-apportion the 3% for a period that is not 12 months, or when the building is brought into use or sold part-way through a period." },
        { h: "SBA on a sale", t: "There is **no balancing adjustment**. The buyer carries on claiming 3% of the **original cost**. The seller adds the SBA claimed to the sale proceeds for capital gains." },
        { h: "Short-life assets", t: "Plant expected to be sold or scrapped within **8 years** may, by election, be kept in its **own column**. A sale within that time gives a **balancing allowance** or charge." },
        { h: "After eight years", t: "If a short-life asset is still held at the end of the **8th year** after the period of purchase, its written down value moves to the **main pool**. Cars cannot be short-life assets." },
        { h: "Special rate pool", t: "**6%** a year. It holds **integral features** (electrical and lighting systems, heating, lifts, cold water), **thermal insulation**, **long-life assets** and cars over 50 g/km." },
        { h: "Using the AIA well", t: "When the AIA cannot cover everything, set it first against **special rate** spending, which would otherwise get only 6% a year." }
      ],
      visual: {
        kind: "compare", title: "Allowances beyond the main pool",
        cols: ["Rate", "Key rule"],
        rows: [
          { h: "Structures and buildings", cells: ["3% straight line", "Cost of construction, never land"] },
          { h: "Short-life asset", cells: ["18% in own column", "Balancing allowance if sold within 8 years"] },
          { h: "Special rate pool", cells: ["6% reducing balance", "Integral features, insulation, high-CO2 cars"] }
        ]
      },
      terms: [
        { t: "Structures and buildings allowance", d: "A 3% straight-line allowance on the cost of constructing a non-residential building, excluding land." },
        { t: "Short-life asset", d: "Plant kept out of the main pool by election, so that a balancing allowance can arise on its sale within 8 years." },
        { t: "Special rate pool", d: "The pool for integral features, thermal insulation, long-life assets and cars over 50 g/km, with a 6% writing down allowance." },
        { t: "Integral features", d: "Parts of a building's services, such as electrical, lighting, heating and lift systems, which go in the special rate pool." }
      ],
      example: {
        scenario: "Petra Lindqvist's year ends on 31 March. She builds a workshop for £400,000 (excluding land), brought into use on 1 July 2025.",
        steps: [
          "SBA for a full year = £400,000 x 3% = £12,000.",
          "In use for 9 months of the year to 31 March 2026 (July to March).",
          "SBA = £12,000 x 9/12 = £9,000.",
          "From the next year, £12,000 a year until the cost is fully relieved."
        ],
        answer: "Petra claims SBA of £9,000 for the year to 31 March 2026."
      },
      traps: [
        { wrong: "SBA is given on land too.", right: "Land is never included; only construction costs qualify." },
        { wrong: "A sale gives a balancing allowance under SBA.", right: "There are no balancing adjustments; the buyer continues the same 3% allowance." },
        { wrong: "Electrical systems go in the main pool.", right: "They are integral features, in the special rate pool at 6%." },
        { wrong: "A car can be a short-life asset.", right: "Cars cannot be short-life assets." }
      ],
      check: {
        q: "What is the rate of structures and buildings allowance?",
        options: ["3% straight line", "6% reducing balance", "18% reducing balance"],
        answer: 0,
        why: "SBA is 3% a year of the construction cost, on a straight-line basis."
      }
    },
    b3f: {
      cap: "Trading loss relief",
      tldr: "A trading loss goes against total income of the loss year or the year before, then gains, or forward against the same trade.",
      icon: "arrows",
      points: [
        { h: "The loss of a tax year", t: "Under the tax year basis, the **loss of a tax year** is worked out like a profit: apportion the losses of the periods of account that overlap it." },
        { h: "Against total income", t: "The loss may be set against **total income** of the **tax year of the loss**, the **previous tax year**, or both in either order. Claim within 12 months of 31 January after the loss year." },
        { h: "All or nothing", t: "Each claim uses as much loss as there is income in that year: it **cannot be restricted** to keep the personal allowance, which may be wasted." },
        { h: "The cap", t: "Relief against income **other than profits of the same trade** is capped at the **higher of £50,000 and 25% of adjusted total income** in each year of set-off." },
        { h: "Extended to gains", t: "After a claim against total income for a year, any loss left can be set against that year's **chargeable gains** (after capital losses)." },
        { h: "Carry forward", t: "Any loss not otherwise relieved is **carried forward** and set against the **first** future **profits of the same trade**, as far as they go. No cap applies." },
        { h: "Choosing", t: "Prefer the claim that saves tax at the **highest rate**, gives relief **soonest** and **wastes** no personal allowance." }
      ],
      visual: {
        kind: "flow", title: "Where a trading loss can go",
        steps: [
          { h: "Loss of the tax year", t: "Apportioned from the periods of account" },
          { h: "Against total income", t: "This year and/or last year, capped against other income" },
          { h: "Against gains", t: "After a total income claim for that year" },
          { h: "Carry forward", t: "First future profits of the same trade" }
        ]
      },
      terms: [
        { t: "Trading loss", d: "A negative tax-adjusted trading result for a tax year." },
        { t: "Total income", d: "All of a person's income from every source before the personal allowance." },
        { t: "Loss relief cap", d: "The limit on loss relief against other income: the higher of £50,000 and 25% of adjusted total income." },
        { t: "Carry forward relief", d: "Setting an unused trading loss against the first later profits of the same trade." }
      ],
      example: {
        scenario: "Corin Dyce makes a trading loss of £30,000 in 2025/26. His other income is £20,000 in 2025/26 and £45,000 in 2024/25. He had no trading profit in 2024/25.",
        steps: [
          "A claim for 2025/26 uses £20,000, all of that year's income, and wastes his personal allowance.",
          "A claim for 2024/25 instead uses all £30,000 against £45,000, saving tax there; the cap (£50,000) is not reached.",
          "Or both: 2025/26 first then 2024/25, or the other way round."
        ],
        answer: "Claiming for 2024/25 alone relieves the whole loss and keeps his 2025/26 personal allowance in use."
      },
      traps: [
        { wrong: "Use only enough loss to keep the personal allowance.", right: "The claim takes all the income available; it cannot be restricted." },
        { wrong: "The cap applies to every claim.", right: "It applies to relief against other income, not against profits of the same trade or to carry forward." },
        { wrong: "Carried-forward losses can be set against any income.", right: "Only against future profits of the same trade." },
        { wrong: "A loss can be used against gains without an income claim.", right: "The total income claim for the year must be made first." }
      ],
      check: {
        q: "A trading loss is carried forward. What can it be set against?",
        options: ["Any later income", "Later profits of the same trade", "Later chargeable gains"],
        answer: 1,
        why: "Carry forward relief is only against the first available future profits of the same trade."
      }
    },
    b3g: {
      cap: "New and final losses",
      tldr: "Early losses go back three years against total income, earliest first; a terminal loss goes back against trade profits, latest first.",
      icon: "cycle",
      points: [
        { h: "Early years relief", t: "A loss in any of the **first four tax years** of a trade may be set against **total income** of the **three tax years before** the loss year, **earliest first**." },
        { h: "Who it helps", t: "Someone who left a **job** to start a business: the loss can recover tax paid on earlier salary, often at higher rates, as a **repayment**." },
        { h: "Rules as before", t: "Each year's set-off is **all or nothing**, the **cap** applies against income other than profits of the same trade, and the claim is due within 12 months of 31 January after the loss year." },
        { h: "Terminal loss relief", t: "A loss of the **last 12 months** of a trade may be set against **trading profits** of the **tax year of cessation** and the **three tax years before**, **latest first**." },
        { h: "Not other income", t: "Terminal loss relief goes only against **profits of the same trade**, not against other income. It may be claimed with or instead of relief against total income." },
        { h: "Choosing", t: "Compare the **rate of tax saved**, the **timing** of the relief and any **wasted personal allowance**." }
      ],
      visual: {
        kind: "compare", title: "Two special loss reliefs",
        cols: ["Early years relief", "Terminal loss relief"],
        rows: [
          { h: "Which loss", cells: ["First four tax years", "Last 12 months"] },
          { h: "Set against", cells: ["Total income", "Trading profits of the same trade"] },
          { h: "Which years", cells: ["Three years before the loss year", "Cessation year and three before"] },
          { h: "Order", cells: ["Earliest first", "Latest first"] }
        ]
      },
      terms: [
        { t: "Early years loss relief", d: "Carrying a loss of the first four tax years of a trade back against total income of the three previous tax years, earliest first." },
        { t: "Terminal loss", d: "The loss of the last 12 months of a trade." },
        { t: "Terminal loss relief", d: "Setting a terminal loss against trading profits of the final tax year and the three before, latest first." }
      ],
      example: {
        scenario: "Malin Torvik left her job and started trading on 1 May 2025. Her loss for 2025/26 is £18,000. Her total income was £10,000 in 2022/23, £12,000 in 2023/24 and £30,000 in 2024/25.",
        steps: [
          "2025/26 is her first tax year of trading, so early years relief is available.",
          "Set against 2022/23 first: £10,000 used, all of that year's income.",
          "Then 2023/24: £8,000 used.",
          "Loss left: nil."
        ],
        answer: "Malin gets repayments for 2022/23 and 2023/24; nothing reaches 2024/25."
      },
      traps: [
        { wrong: "Early years relief takes the latest year first.", right: "It is earliest first; terminal loss relief is latest first." },
        { wrong: "Terminal loss relief goes against total income.", right: "Only against trading profits of the same trade." },
        { wrong: "Any loss of a new business qualifies.", right: "Only losses of the first four tax years of the trade." }
      ],
      check: {
        q: "In what order does early years loss relief use the three earlier years?",
        options: ["Latest first", "Earliest first", "The taxpayer chooses"],
        answer: 1,
        why: "Early years relief is set against the earliest of the three years first."
      }
    },
    b3h: {
      cap: "Partnerships",
      tldr: "Partnership profit is shared under the agreement in force; each partner is taxed on their share like a sole trader, with own reliefs.",
      icon: "handshake",
      points: [
        { h: "Not a taxpayer itself", t: "A partnership pays no income tax. Its tax-adjusted profit is **shared among the partners**, and each pays income tax and class 4 NIC on their share." },
        { h: "Salaries and interest", t: "**Salaries** and **interest on capital** paid to partners are **allocations of profit**, not costs. Allocate them first, then share the rest in the **profit-sharing ratio**." },
        { h: "Changes in the ratio", t: "If the agreement changes during a period of account, **time-apportion** the profit and share each part under the agreement then in force." },
        { h: "Joining and leaving", t: "Each partner is treated as running their own trade: a **new partner** starts with opening year rules from the date of joining; a **leaver** has a final tax year ending on the date of leaving." },
        { h: "The tax year basis", t: "A partner's share of the period of account is apportioned into tax years in the same way as a sole trader's profit." },
        { h: "Losses", t: "Each partner chooses **their own relief** for their share of a loss. A new partner may use **early years relief** for their own first four tax years, even in an old firm." },
        { h: "LLPs", t: "A **limited liability partnership** is taxed like a partnership. A member's relief for a loss against **other income** is limited to the **capital they contributed**." }
      ],
      visual: {
        kind: "flow", title: "Sharing a partnership's profit",
        steps: [
          { h: "Tax-adjusted profit", t: "Of the period of account, before any partner's salary" },
          { h: "Split by time", t: "If the agreement changed in the period" },
          { h: "Salaries and interest", t: "Allocated first" },
          { h: "Remainder", t: "Shared in the profit-sharing ratio" },
          { h: "Each partner", t: "Taxed on their share for the tax year" }
        ]
      },
      terms: [
        { t: "Profit-sharing ratio", d: "The proportions in which partners share profit left after salaries and interest." },
        { t: "Partner's salary", d: "A fixed share of profit allocated to a partner, not an expense of the partnership." },
        { t: "Interest on capital", d: "A share of profit allocated to partners in proportion to the capital they put in." },
        { t: "Limited liability partnership", d: "A partnership whose members' liability is limited, taxed like a partnership, with limited loss relief." }
      ],
      example: {
        scenario: "Abel and Bryony are in partnership, with accounts to 31 March. Profit for the year to 31 March 2026 is £90,000. Abel gets a salary of £15,000; both get 5% interest on capital (Abel £40,000, Bryony £20,000); the rest is shared 3:2.",
        steps: [
          "Salary: Abel £15,000.",
          "Interest: Abel £2,000, Bryony £1,000.",
          "Remainder: £90,000 - £15,000 - £3,000 = £72,000; Abel 3/5 = £43,200, Bryony 2/5 = £28,800.",
          "Abel £15,000 + £2,000 + £43,200 = £60,200; Bryony £1,000 + £28,800 = £29,800."
        ],
        answer: "For 2025/26 Abel is taxed on £60,200 and Bryony on £29,800, together the whole £90,000."
      },
      traps: [
        { wrong: "Partners' salaries are deducted as expenses.", right: "They are part of each partner's share of profit." },
        { wrong: "Interest on capital is savings income.", right: "It is a share of trading profit." },
        { wrong: "A new partner in an old firm cannot use early years relief.", right: "Each partner has their own first four tax years from joining." },
        { wrong: "Apply the new ratio to the whole year.", right: "Apportion by time, using each ratio for the months it applied." }
      ],
      check: {
        q: "How is a salary paid to a partner treated for tax?",
        options: ["As employment income", "As an allocation of profit", "As an allowable expense"],
        answer: 1,
        why: "A partner's salary is a share of the partnership's profit, taxed as trading income."
      }
    }
  },
  questions: [
    // b3a: the tax year basis, opening and closing years, cash and accruals bases
    {
      id: "b3a-01", o: "b3a", type: "num", marks: 2, diff: 1,
      stem: "Arlo Pemberton has traded for many years, making up accounts to 30 September. His tax-adjusted trading profits are £52,000 for the year ended 30 September 2025 and £66,000 for the year ended 30 September 2026. What is his trading profit for 2025/26? Give your answer to the nearest £.",
      answer: { value: 59000, dp: 0, unit: "£" },
      steps: [
        "6 April to 30 September 2025: 6 months of the year to 30 September 2025: 6/12 x £52,000 = £26,000.",
        "1 October 2025 to 5 April 2026: 6 months of the year to 30 September 2026: 6/12 x £66,000 = £33,000.",
        "Total = £26,000 + £33,000 = £59,000."
      ],
      why: "Under the tax year basis the profits of the tax year are taxed, time-apportioned by months from the periods of account that overlap it.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-02", o: "b3a", type: "mc", marks: 2, diff: 2,
      stem: "Bea Larkin has traded for many years with a 31 December year end. Her tax-adjusted profits are £72,000 for the year ended 31 December 2025 and £84,000 for the year ended 31 December 2026. What is her trading profit for 2025/26?",
      options: ["£72,000", "£78,000", "£75,000", "£84,000"],
      answer: 2,
      wrong: { 0: "This taxes the accounts ending in the tax year, the old current year basis.", 1: "This takes half of each year instead of apportioning by months.", 3: "This taxes the later year's accounts in full." },
      why: "9/12 x £72,000 (April to December 2025) + 3/12 x £84,000 (January to March 2026) = £54,000 + £21,000 = £75,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-03", o: "b3a", type: "num", marks: 2, diff: 1,
      stem: "Cosima Reyes started trading on 1 August 2025 and made up her first accounts for the year ended 31 July 2026, showing a tax-adjusted profit of £36,000. What is her trading profit for 2025/26? Give your answer to the nearest £.",
      answer: { value: 24000, dp: 0, unit: "£" },
      steps: [
        "Her first tax year, 2025/26, covers 1 August 2025 to 5 April 2026: 8 months.",
        "8/12 x £36,000 = £24,000."
      ],
      why: "The first tax year taxes profits from the start of trading to the next 5 April, apportioned by months from the first accounts.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-04", o: "b3a", type: "mc", marks: 2, diff: 2,
      stem: "Dmitri Hollis started trading on 1 November 2025 and made up his first accounts for the 14 months to 31 December 2026, with a tax-adjusted profit of £42,000. What is his trading profit for 2025/26?",
      options: ["£17,500", "£15,000", "£42,000", "£18,000"],
      answer: 1,
      wrong: { 0: "This divides by 12 months instead of the 14 months of the period.", 2: "This taxes the whole first period in the first tax year.", 3: "This counts 6 months; November 2025 to March 2026 is 5 months." },
      why: "2025/26 takes 1 November 2025 to 5 April 2026, 5 of the 14 months: 5/14 x £42,000 = £15,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-05", o: "b3a", type: "num", marks: 2, diff: 3,
      stem: "Elinor Faraday, who made up accounts to 31 December, stopped trading on 30 September 2025. Her tax-adjusted profit for the final period, 1 January to 30 September 2025, was £27,000, and for the year ended 31 December 2024 it was £40,000. What is her trading profit for 2025/26, her final tax year? Give your answer to the nearest £.",
      answer: { value: 18000, dp: 0, unit: "£" },
      steps: [
        "The final tax year covers 6 April to 30 September 2025: 6 months.",
        "All 6 months fall in the final period of 9 months.",
        "6/9 x £27,000 = £18,000. The year to 31 December 2024 ended before 6 April 2025, so none of it falls in 2025/26."
      ],
      why: "The final tax year taxes profits from 6 April to the date trading stops; here they all come from the final 9-month period.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-06", o: "b3a", type: "mc", marks: 2, diff: 1,
      stem: "Fergus Keel makes up accounts to 31 March. For income tax, accounts ending on 31 March are treated as ending on ________, so the year ended 31 March 2026 gives the trading profit of 2025/26 without apportionment. Which words correctly complete this sentence?",
      options: ["5 April", "31 January", "6 April", "30 April"],
      answer: 0,
      wrong: { 1: "31 January is a filing and payment date, not the end of the tax year.", 2: "6 April is the first day of a tax year, not its end.", 3: "30 April has no special status for the basis of assessment." },
      why: "Accounts ending on 31 March (or 1 to 4 April) are treated as ending on 5 April, the last day of the tax year.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-07", o: "b3a", type: "mc", marks: 2, diff: 2,
      stem: "Greta Sorrel started trading on 6 April 2025, uses the cash basis and makes up accounts to 5 April. In her first year she invoiced sales of £80,000, of which £6,000 was unpaid at 5 April 2026. Her bills for expenses came to £32,000, of which she had paid £30,000. She also paid £4,000 for a machine. What is her taxable trading profit for 2025/26?",
      options: ["£44,000", "£38,000", "£50,000", "£40,000"],
      answer: 3,
      wrong: { 0: "This is the accruals basis: sales invoiced and expenses incurred.", 1: "This deducts all bills incurred, though £2,000 was still unpaid.", 2: "This uses invoiced sales and paid expenses and leaves out the machine." },
      why: "Cash basis: receipts £74,000 less expenses paid £30,000 less the machine £4,000 (plant is deducted when paid) = £40,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-08", o: "b3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are correct about the cash basis for 2025/26?",
      options: [
        "It is the default basis for sole traders",
        "Companies may choose to use it",
        "Plant other than cars is deducted as an expense when paid",
        "Capital allowances are claimed on all plant",
        "It may be used only if turnover is below £150,000"
      ],
      answer: [0, 2],
      wrong: { 1: "Companies must use the accruals basis.", 3: "Under the cash basis only cars get capital allowances.", 4: "From 2024/25 there is no turnover limit to enter the cash basis." },
      why: "From 2024/25 the cash basis is the default for unincorporated businesses, which may elect for accruals instead; spending on plant other than cars is deducted when paid.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-09", o: "b3a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following businesses can NOT use the cash basis?",
      options: [
        "A sole trader with turnover of £2 million",
        "A partnership of three individuals",
        "A sole trader in her first year of trading",
        "A limited liability partnership"
      ],
      answer: 3,
      wrong: { 0: "There is no turnover limit for the cash basis from 2024/25.", 1: "Partnerships whose partners are all individuals may use it.", 2: "A new trader may use it; it is the default." },
      why: "The cash basis is for unincorporated businesses run by individuals; limited liability partnerships and companies cannot use it.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-10", o: "b3a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the tax year basis true or false?",
      rows: [
        "Each period's profit is taxed only once, so no overlap profits arise.",
        "The year ended 31 March 2026 is taxed as the profit of 2025/26.",
        "In the first tax year, profits from the start of trading to the next 5 April are taxed.",
        "In the final tax year, the profits of the last 12 months of trading are taxed."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 0, 1],
      why: "The tax year basis taxes the profits arising in each tax year, so nothing is taxed twice. The final tax year runs from 6 April to the date trading stops, not the last 12 months.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-11", o: "b3a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a feature of the cash basis?",
      options: [
        "Income is taxed when it is received",
        "Expenses are deducted when they are paid",
        "Year-end receivables are taxed as income",
        "Capital allowances are still given on cars"
      ],
      answer: 2,
      wrong: { 0: "Taxing income when received is the essence of the cash basis.", 1: "Expenses are deducted when paid under the cash basis.", 3: "Cars are the one kind of asset that keeps capital allowances under the cash basis." },
      why: "Under the cash basis, money owed by customers is not taxed until it is received; taxing receivables is a feature of the accruals basis.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-12", o: "b3a", type: "num", marks: 2, diff: 2,
      stem: "Hamish Darrow makes up accounts to 30 June. His tax-adjusted profits are £30,000 for the year ended 30 June 2025 and £45,000 for the year ended 30 June 2026. What is his trading profit for 2025/26? Give your answer to the nearest £.",
      answer: { value: 41250, dp: 0, unit: "£" },
      steps: [
        "April to June 2025: 3/12 x £30,000 = £7,500.",
        "July 2025 to March 2026: 9/12 x £45,000 = £33,750.",
        "Total = £7,500 + £33,750 = £41,250."
      ],
      why: "The profits of the two periods of account overlapping 2025/26 are time-apportioned by months into the tax year.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-13", o: "b3a", type: "mc", marks: 2, diff: 1,
      stem: "Isadora Venn stops trading on 31 January 2026. Which is her final tax year, and what period does it tax?",
      options: [
        "2025/26: 6 April 2025 to 31 January 2026",
        "2025/26: the 12 months to 31 January 2026",
        "2026/27: 6 April 2026 onwards",
        "2024/25: the last full tax year of trading"
      ],
      answer: 0,
      wrong: { 1: "The final tax year starts on 6 April, not 12 months before cessation.", 2: "No trading takes place in 2026/27.", 3: "2024/25 is the penultimate tax year; trading continued into 2025/26." },
      why: "The final tax year is the one in which trading stops, and it taxes profits from 6 April to the date of cessation.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-14", o: "b3a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) A trader with a 31 December year end is taxed for 2025/26 on profits drawn from two periods of account. (2) A trader who started on 1 June 2025 is first taxed for 2026/27. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: the first tax year is the one in which trading starts, 2025/26.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: 9 months come from one year's accounts and 3 from the next." },
      why: "With a 31 December year end, 2025/26 takes April to December 2025 from one year and January to March 2026 from the next. Trading that starts in 2025/26 is first taxed in 2025/26.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-15", o: "b3a", type: "mc", marks: 2, diff: 3,
      stem: "Jarvis Kemp started trading on 1 November 2025, with accounts to 31 October. His tax-adjusted profits are £30,000 for the year ended 31 October 2026 and £42,000 for the year ended 31 October 2027. What is his trading profit for 2026/27, his second tax year?",
      options: ["£30,000", "£42,000", "£35,000", "£36,000"],
      answer: 2,
      wrong: { 0: "This taxes the year ending in 2026/27, the old current year basis.", 1: "This taxes the later year's accounts in full.", 3: "This takes half of each year instead of apportioning by months." },
      why: "2026/27: April to October 2026 is 7/12 x £30,000 = £17,500; November 2026 to March 2027 is 5/12 x £42,000 = £17,500. Total £35,000.",
      rev: ['solve', 'fact']
    },
    // b3b: the badges of trade
    {
      id: "b3b-01", o: "b3b", type: "mc", marks: 2, diff: 1,
      stem: "Kenrick Oduya buys 3,000 rolls of cotton fabric at a factory clearance sale and sells them to shops over the next two months. Which badge of trade points most strongly to trading?",
      options: [
        "The subject matter: goods that give him no income or personal use",
        "The way he acquired them: by inheritance",
        "The reason for sale: forced by an emergency",
        "Length of ownership: held for many years"
      ],
      answer: 0,
      wrong: { 1: "He bought the fabric; nothing was inherited.", 2: "Nothing suggests a forced sale; he bought to resell.", 3: "He held the fabric for two months, a short time." },
      why: "Bulk goods that cannot be used personally or produce income are bought to sell: the subject matter points to trading.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-02", o: "b3b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following facts point towards a sale being trading?",
      options: [
        "The asset was bought with a short-term loan repayable from its sale",
        "The asset was inherited from a parent",
        "The asset was repaired and improved before it was sold",
        "The asset had been enjoyed personally for fifteen years",
        "The asset was sold to pay unexpected medical bills"
      ],
      answer: [0, 2],
      wrong: { 1: "An inherited asset was not acquired with a view to resale.", 3: "Long personal enjoyment points to an investment or personal asset.", 4: "A sale forced by circumstances points away from trading." },
      why: "Short-term finance that only a sale can repay, and supplementary work to make an asset more saleable, are both badges of trade.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-03", o: "b3b", type: "match", marks: 2, diff: 2,
      stem: "Match each fact to the badge of trade it relates to.",
      rows: [
        "She buys and sells a car every month",
        "He divides a large plot of land into building plots to sell",
        "She sells a painting she bought 30 years ago",
        "He sells shares to pay for an urgent operation"
      ],
      cols: ["Frequency", "Supplementary work", "Length of ownership", "Reason for sale"],
      answer: [0, 1, 2, 3],
      why: "Repeated deals show frequency; dividing land into plots is supplementary work; a 30-year holding is length of ownership; a sale to meet an emergency is about the circumstances of the sale.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-04", o: "b3b", type: "mc", marks: 2, diff: 1,
      stem: "Leontyne Abara sells a painting she inherited from her grandmother 20 years ago and has hung at home ever since. How is the profit most likely taxed?",
      options: [
        "As trading income, as she made a profit",
        "As trading income, as art is a common trading asset",
        "As a capital gain, not as trading income",
        "As employment income"
      ],
      answer: 2,
      wrong: { 0: "A profit alone does not make a sale trading.", 1: "Art is often held for enjoyment or investment, and the other badges point away from trading.", 3: "The sale has nothing to do with any employment." },
      why: "An inherited asset, held for many years and enjoyed personally, sold once and without supplementary work, is not a trading asset: any gain is a capital gain.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-05", o: "b3b", type: "mc", marks: 2, diff: 2,
      stem: "Montague Ferris, a builder, buys three run-down houses a year, renovates each and sells it within six months. What do the badges of trade suggest?",
      options: [
        "He is trading, because of frequency, short ownership and supplementary work",
        "He is investing, because houses are investment assets",
        "He is trading only on the third sale each year",
        "He is investing, because he holds each house for some months"
      ],
      answer: 0,
      wrong: { 1: "Houses can be investments, but the other badges here point strongly to trading.", 2: "Repeated deals make all of them trading, not only the later ones.", 3: "Six months is a short holding, pointing to trading." },
      why: "Frequent, similar deals, short ownership and renovation to sell are badges of trade, so his profits are trading income.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-06", o: "b3b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT one of the badges of trade?",
      options: [
        "The length of time the asset was owned",
        "The age of the person selling the asset",
        "Work done on the asset to make it easier to sell",
        "How often similar transactions take place"
      ],
      answer: 1,
      wrong: { 0: "Length of ownership is a badge of trade.", 2: "Supplementary work is a badge of trade.", 3: "Frequency of transactions is a badge of trade." },
      why: "The badges look at the asset and the transactions (subject matter, ownership, frequency, work done, reason for sale, motive), not the seller's age.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-07", o: "b3b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) A profit motive on its own proves that a person is trading. (2) An asset bought to be enjoyed personally and later sold is less likely to be a trading asset. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: investors also hope for a profit, so motive is only one badge.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: personal enjoyment points away from trading." },
      why: "Motive is one badge among several and does not decide the matter. Subject matter that gives personal enjoyment suggests an asset was not bought to trade.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-08", o: "b3b", type: "mc", marks: 2, diff: 2,
      stem: "Nerys Pollard buys a vintage motorbike, keeps it for seven years and rides it at weekends. She then sells it because she needs money for a deposit on a home. Which badges point away from trading?",
      options: [
        "Subject matter and supplementary work",
        "Frequency and motive",
        "Length of ownership and reason for sale",
        "Method of finance and subject matter"
      ],
      answer: 2,
      wrong: { 0: "No supplementary work is described, and the subject matter is not the main point here.", 1: "These are not the badges the facts speak to most clearly.", 3: "Nothing is said about how she financed the purchase." },
      why: "Seven years' ownership is long, and selling to raise money for a personal need is a reason for sale that points away from trading.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-09", o: "b3b", type: "mc", marks: 2, diff: 2,
      stem: "Why does it matter for tax whether a profit on a sale is trading income?",
      options: [
        "Trading income is exempt from tax",
        "Trading income bears income tax and class 4 NIC; a capital gain bears capital gains tax",
        "A capital gain is taxed at higher rates than trading income",
        "Only trading income has to be reported on a tax return each year"
      ],
      answer: 1,
      wrong: { 0: "Trading income is taxable.", 2: "Capital gains tax rates are lower than the higher income tax rates, and there is an annual exempt amount.", 3: "Both trading income and capital gains are reported." },
      why: "If the sale is trading, the profit is income, taxed at up to 45% with class 4 NIC; if not, any gain falls under capital gains tax with its annual exempt amount.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-10", o: "b3b", type: "mc", marks: 2, diff: 2,
      stem: "Orrin Blythe buys a block of land, gets planning permission, splits it into six plots and lays roads to them before selling. Which badge of trade does this work point to?",
      options: ["Supplementary work", "Frequency of transactions", "How the land was acquired", "The reason for sale"],
      answer: 0,
      wrong: { 1: "The facts describe work on one block of land, not repeated purchases.", 2: "Nothing is said about how he acquired it, other than buying.", 3: "Nothing suggests a forced or unplanned sale." },
      why: "Work done to make an asset more marketable, such as splitting land into plots and adding roads, is supplementary work, a sign of trading.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-11", o: "b3b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the badges of trade true or false?",
      rows: [
        "A single transaction can never amount to trading.",
        "Buying an asset with a loan that must be repaid within weeks points to trading.",
        "Selling an asset quickly after buying it points to trading.",
        "An asset received as a gift is likely to be a trading asset."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "A single deal can be trading if the subject matter points to it. Short-term finance and a quick resale are badges of trade. An asset received as a gift was not bought to resell.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-12", o: "b3b", type: "mc", marks: 2, diff: 3,
      stem: "Petronella Asquith, a nurse, buys 200 crates of a discontinued brand of wine at auction and sells them all to restaurants over the next month. She has never done this before. How is her profit most likely taxed?",
      options: [
        "As a capital gain, because it was a single transaction",
        "As a capital gain, because she is employed as a nurse",
        "As employment income, because she has a job",
        "As trading income, because of the subject matter and quick resale"
      ],
      answer: 3,
      wrong: { 0: "One deal can be trading when the subject matter is bought only to sell.", 1: "Having a job does not stop someone trading on the side.", 2: "The profit has nothing to do with her nursing job." },
      why: "200 crates of wine are far more than anyone could drink and produce no income: bought only to resell, and sold within a month. The subject matter and short ownership point to trading.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-13", o: "b3b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following points AWAY from a transaction being trading?",
      options: [
        "The goods are sold in small lots to many buyers",
        "The seller has made many similar sales",
        "The asset produced rental income while it was owned",
        "The asset was bought with the intention of selling it at a profit"
      ],
      answer: 2,
      wrong: { 0: "Splitting goods into saleable lots is supplementary work, pointing to trading.", 1: "Frequent similar sales point to trading.", 3: "A profit motive at purchase points to trading." },
      why: "An asset that produces income, such as rent, is more likely held as an investment, so the subject matter points away from trading.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-14", o: "b3b", type: "mc", marks: 2, diff: 1,
      stem: "The badge of trade called 'frequency of transactions' means that ________. Which words correctly complete this sentence?",
      options: [
        "repeated similar deals point towards trading",
        "an asset sold often loses its value",
        "trading needs at least ten deals a year",
        "frequent buyers are always traders"
      ],
      answer: 0,
      wrong: { 1: "The badge is about how often the person deals, not about value.", 2: "There is no minimum number of deals.", 3: "No single badge always decides the question." },
      why: "Several similar transactions suggest an organised activity: each sale may then be trading even if one alone would not be.",
      rev: ['solve', 'fact']
    },
    // b3c: adjusting profit for tax
    {
      id: "b3c-01", o: "b3c", type: "num", marks: 2, diff: 1,
      stem: "Quinlan Baird's accounts show a net profit of £47,300 after charging depreciation of £5,400, entertaining customers £900, a staff party £600 and legal fees of £2,100 on buying a warehouse. What is his tax-adjusted profit before capital allowances? Give your answer to the nearest £.",
      answer: { value: 55700, dp: 0, unit: "£" },
      steps: [
        "Start: £47,300.",
        "Add back depreciation £5,400, customer entertaining £900 and the capital legal fees £2,100.",
        "The staff party is allowable: no adjustment.",
        "£47,300 + £5,400 + £900 + £2,100 = £55,700."
      ],
      why: "Depreciation, customer entertaining and capital costs are not allowable; entertaining staff is allowed.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-02", o: "b3c", type: "mc", marks: 2, diff: 2,
      stem: "Romilly Sharpe's gifts to customers in the year were: 80 pens carrying her firm's logo at £8 each, 20 bottles of whisky carrying her logo at £30 each, and 5 food hampers at £60 each. How much must be added back?",
      options: ["£1,540", "£300", "£900", "£600"],
      answer: 2,
      wrong: { 0: "This adds back all the gifts, but the pens are allowable.", 1: "This adds back only the hampers; the whisky is drink, which is never allowed.", 3: "This adds back only the whisky; the hampers are food and over £50 each." },
      why: "Gifts are allowed only if they carry a conspicuous advert, cost £50 or less per person a year and are not food, drink, tobacco or vouchers. Whisky £600 + hampers £300 = £900 added back.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-03", o: "b3c", type: "mc", marks: 2, diff: 1,
      stem: "Silas Thorne's accounts include running costs of £7,500 for his own car, which he uses 40% privately. What adjustment is needed?",
      options: ["Add back £7,500", "Add back £4,500", "No adjustment", "Add back £3,000"],
      answer: 3,
      wrong: { 0: "Only the private share is disallowed; the business share is allowed.", 1: "This adds back the business share, which is allowable.", 2: "The owner's private use must be added back." },
      why: "Only the owner's private share is disallowed: 40% x £7,500 = £3,000 added back.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-04", o: "b3c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following expenses in a sole trader's accounts are allowable for tax?",
      options: [
        "Interest on a loan taken out to buy machinery for the business",
        "Depreciation of the shop's fittings",
        "A staff summer party",
        "The trader's own income tax",
        "A fine for breaking safety rules, charged to the trader"
      ],
      answer: [0, 2],
      wrong: { 1: "Depreciation is never allowable; capital allowances replace it.", 3: "Income tax is the trader's personal liability, not a trading cost.", 4: "Fines on the trader for breaking the law are not allowable." },
      why: "Interest on a business loan is a revenue cost of the trade, and entertaining staff is allowed.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-05", o: "b3c", type: "mc", marks: 2, diff: 2,
      stem: "Thaddeus Wren started trading on 1 July 2025. Before then he paid rent of £3,600 in March 2025 and advertising of £1,200 in May 2025 for the new business, and £800 for a market survey in 2016. None of this is in his accounts. How is it treated?",
      options: [
        "£5,600 is deducted on 1 July 2025",
        "Nothing is deductible, as it was spent before trading",
        "£4,800 is deducted, treated as incurred on 1 July 2025",
        "£4,800 is deducted in the tax years in which it was paid"
      ],
      answer: 2,
      wrong: { 0: "The 2016 survey was more than 7 years before trading began.", 1: "Pre-trading revenue costs of the last 7 years are allowable.", 3: "Pre-trading costs are treated as incurred on the first day of trading, not when paid." },
      why: "Revenue costs incurred in the 7 years before trading starts are allowable, treated as incurred on the first day of trading: £3,600 + £1,200 = £4,800.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-06", o: "b3c", type: "num", marks: 2, diff: 2,
      stem: "Ulla Brigham's accounts show a net profit of £38,000 after charging depreciation of £4,200 and crediting a profit of £700 on selling a machine. She took goods costing £900, which normally sell for £1,300, for her own use; no entry was made in the accounts. What is her tax-adjusted profit before capital allowances? Give your answer to the nearest £.",
      answer: { value: 42800, dp: 0, unit: "£" },
      steps: [
        "Start: £38,000.",
        "Add back depreciation: £4,200.",
        "Deduct the accounting profit on sale (capital allowances deal with disposals): £700.",
        "Add the selling price of goods taken: £1,300.",
        "£38,000 + £4,200 - £700 + £1,300 = £42,800."
      ],
      why: "Goods taken for own use are treated as sold at their selling price. Profits and losses on selling fixed assets are not trading items.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-07", o: "b3c", type: "mc", marks: 2, diff: 2,
      stem: "Vesna Kallis leases a car with CO2 emissions of 135 g/km for a sales employee. The lease costs £6,000 a year. How much must be added back?",
      options: ["£900", "£6,000", "Nil", "£1,980"],
      answer: 0,
      wrong: { 1: "Lease costs are mostly allowed; only 15% is disallowed.", 2: "A car with CO2 over 50 g/km has part of its lease cost disallowed.", 3: "This uses the car benefit percentage (33%), which has nothing to do with lease costs." },
      why: "For a leased car with CO2 emissions over 50 g/km, 15% of the lease cost is disallowed: 15% x £6,000 = £900. The employee's private use does not matter.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-08", o: "b3c", type: "match", marks: 2, diff: 2,
      stem: "Is each of the following allowable in working out a sole trader's tax-adjusted profit?",
      rows: [
        "The owner's own salary",
        "Wages paid to the owner's wife at a fair rate for work in the business",
        "Costs of collecting trade debts",
        "Building a new extension to the shop"
      ],
      cols: ["Allowable", "Not allowable"],
      answer: [1, 0, 0, 1],
      why: "The owner's salary is drawings. Reasonable pay for a spouse's real work and debt collection costs are trading expenses. An extension is capital.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-09", o: "b3c", type: "num", marks: 2, diff: 3,
      stem: "Wendeline Strand's accounts show a net profit of £61,250 after charging depreciation of £9,400, a donation of £500 to a national charity and £2,300 for new office furniture charged as repairs. They also include legal fees of £900 for renewing a 20-year lease of her shop, and they credit rent of £4,800 for sub-letting part of the premises. What is her tax-adjusted profit before capital allowances? Give your answer to the nearest £.",
      answer: { value: 68650, dp: 0, unit: "£" },
      steps: [
        "Start: £61,250.",
        "Add back depreciation £9,400, the national charity donation £500 and the furniture £2,300 (capital).",
        "Legal fees to renew a short lease are allowable: no adjustment.",
        "Deduct the rent received, which is property income: £4,800.",
        "£61,250 + £9,400 + £500 + £2,300 - £4,800 = £68,650."
      ],
      why: "Capital items and donations to national charities (relieved instead under gift aid) are disallowed; renewing a lease of 50 years or less is allowed; non-trading income is deducted.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-10", o: "b3c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following costs is NOT allowable for a sole trader?",
      options: [
        "Legal fees for renewing a 15-year lease of the business premises",
        "Legal fees for buying a new 99-year lease of a warehouse",
        "A trade debt written off as irrecoverable",
        "Interest on a business bank loan"
      ],
      answer: 1,
      wrong: { 0: "Renewing a short lease (50 years or less) is an allowable revenue cost.", 2: "A specific trade debt written off is allowable.", 3: "Interest on borrowing for the trade is allowable." },
      why: "Legal fees on acquiring a new lease are capital, so they are not allowable; fees on renewing a short lease are.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-11", o: "b3c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) To be allowable, a trader's expense must be incurred wholly and exclusively for the trade. (2) Depreciation is allowable if it is worked out on a straight-line basis. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: depreciation of any kind is added back.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: it is the test for a trader's expenses." },
      why: "The wholly and exclusively test decides whether a revenue expense is allowable. Depreciation is never allowable, whatever the method; capital allowances replace it.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-12", o: "b3c", type: "num", marks: 2, diff: 2,
      stem: "Xavier Coombe runs his business from home and uses one of the six rooms only as an office. The household's heating, lighting and council tax cost £4,800 in the year; none of it is in the business accounts. How much can he deduct for the use of his home? Give your answer to the nearest £.",
      answer: { value: 800, dp: 0, unit: "£" },
      steps: [
        "Business share: one room of six used only for the business = 1/6.",
        "£4,800 x 1/6 = £800."
      ],
      why: "Where a business part of a cost can be identified, that part is allowable even though the rest is private. It is a deduction because it is not in the accounts.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-13", o: "b3c", type: "mc", marks: 2, diff: 1,
      stem: "Yasmin Delacour, a sole trader, has charged her own drawings of £20,000 in her accounts as 'wages'. What adjustment is needed?",
      options: [
        "None, as wages are allowable",
        "Deduct £20,000",
        "Add back half, £10,000",
        "Add back £20,000"
      ],
      answer: 3,
      wrong: { 0: "Wages to employees are allowable, but an owner's own pay is drawings.", 1: "Deducting would relieve the drawings twice.", 2: "None of the owner's drawings is allowable." },
      why: "A sole trader cannot employ herself: her 'wages' are drawings, an appropriation of profit, so the whole £20,000 is added back.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-14", o: "b3c", type: "mc", marks: 2, diff: 2,
      stem: "Revenue costs incurred before a trade starts are allowable if they are incurred within ________ before trading begins. Which words correctly complete this sentence?",
      options: ["12 months", "3 years", "7 years", "the tax year"],
      answer: 2,
      wrong: { 0: "The period is much longer than 12 months.", 1: "Three years is the period for early years loss relief, not pre-trading costs.", 3: "The rule is not tied to a tax year." },
      why: "Pre-trading revenue costs of the 7 years before trading starts are deductible, treated as incurred on the first day of trading.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-15", o: "b3c", type: "mc", marks: 2, diff: 3,
      stem: "Zoltan Merriweather's accounts show a net profit of £24,000 after charging repairs of £5,000. Of this, £3,200 was for repairing the roof of an old shop he bought in a usable state, and £1,800 for replacing broken windows in his workshop. They credit bank interest of £250. What is his tax-adjusted profit before capital allowances?",
      options: ["£23,750", "£29,000", "£28,750", "£25,550"],
      answer: 0,
      wrong: { 1: "This adds back all the repairs and leaves the bank interest in.", 2: "This adds back all the repairs; both are repairs of usable assets and allowable.", 3: "This adds back the windows; replacing broken parts is a repair." },
      why: "Repairs to a building that was usable when bought, and replacing broken windows, are allowable repairs. Only the bank interest, savings income, is deducted: £24,000 - £250 = £23,750.",
      rev: ['solve', 'fact']
    },
    // b3d: capital allowances on plant and machinery
    {
      id: "b3d-01", o: "b3d", type: "num", marks: 2, diff: 1,
      stem: "Alaric Venn, a sole trader using the accruals basis, makes up accounts for the year ended 31 March 2026. His main pool brought forward is £36,000. In the year he buys machinery for £18,000 and sells a machine for £2,500 (original cost £7,000). What are his total capital allowances for the year? Give your answer to the nearest £.",
      answer: { value: 24030, dp: 0, unit: "£" },
      steps: [
        "AIA on the machinery: £18,000.",
        "Main pool: £36,000 - £2,500 = £33,500.",
        "WDA: £33,500 x 18% = £6,030.",
        "Total = £18,000 + £6,030 = £24,030."
      ],
      why: "New plant gets the 100% AIA; the main pool, after deducting the lower of proceeds and cost, gets an 18% WDA.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-02", o: "b3d", type: "mc", marks: 2, diff: 1,
      stem: "Bronwen Ashe, a sole trader using the accruals basis, buys a second-hand car with CO2 emissions of 40 g/km for £16,000 for an employee to use, in a 12-month period of account. She has no other plant. What capital allowance can she claim on the car?",
      options: ["£16,000", "£960", "Nil", "£2,880"],
      answer: 3,
      wrong: { 0: "Cars never get the AIA.", 1: "6% is for cars with CO2 over 50 g/km.", 2: "The car is plant and qualifies for a WDA." },
      why: "A car of 1-50 g/km goes to the main pool at 18%: £16,000 x 18% = £2,880. The employee's private use does not restrict the allowance.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-03", o: "b3d", type: "mc", marks: 2, diff: 2,
      stem: "Cedric Lowe, a sole trader, buys a car for £20,000 with CO2 emissions of 120 g/km, which he uses 25% privately. What capital allowance can he claim in a 12-month period?",
      options: ["£1,200", "£900", "£2,700", "£3,600"],
      answer: 1,
      wrong: { 0: "This is the full allowance before restricting it to his business use.", 2: "This uses 18%; a car over 50 g/km gets 6%.", 3: "This uses 18% and ignores his private use." },
      why: "Over 50 g/km: 6% a year, in its own column because of the owner's private use. £20,000 x 6% = £1,200; claim 75% = £900.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-04", o: "b3d", type: "mc", marks: 2, diff: 2,
      stem: "Delphine Rousseau, a sole trader, buys a new car with zero CO2 emissions for £30,000 and uses it 30% privately. What capital allowance can she claim for the period of purchase?",
      options: ["£30,000", "£5,400", "£21,000", "£3,780"],
      answer: 2,
      wrong: { 0: "This ignores her private use, which restricts the allowance.", 1: "This gives an 18% WDA; a new zero emission car gets a 100% first-year allowance.", 3: "This gives 18% and then restricts it." },
      why: "A new zero emission car gets a 100% first-year allowance, restricted to her 70% business use: £30,000 x 70% = £21,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-05", o: "b3d", type: "mc", marks: 2, diff: 2,
      stem: "Edmund Graves, a sole trader, makes up his first accounts for 15 months. What is the maximum annual investment allowance for that period?",
      options: ["£1,000,000", "£800,000", "£1,250,000", "£1,500,000"],
      answer: 2,
      wrong: { 0: "This is the limit for a 12-month period; it is scaled up for a longer one.", 1: "This scales the limit down, as if the period were shorter than 12 months.", 3: "This is the limit for an 18-month period." },
      why: "The AIA limit is scaled by the length of the period: £1,000,000 x 15/12 = £1,250,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-06", o: "b3d", type: "mc", marks: 2, diff: 2,
      stem: "Fenella Quist's period of account runs for 6 months. Her main pool, after additions and disposals, is £50,000. What is her writing down allowance for the period?",
      options: ["£4,500", "£9,000", "£2,250", "£1,500"],
      answer: 0,
      wrong: { 1: "This gives a full year's 18% for a 6-month period.", 2: "This scales twice: 18% x 3/12.", 3: "This uses 6%, the special rate pool rate, instead of 18%." },
      why: "WDAs are scaled for a short period: £50,000 x 18% x 6/12 = £4,500.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-07", o: "b3d", type: "num", marks: 2, diff: 2,
      stem: "Gilbert Hume's main pool brought forward at the start of a 12-month period is £8,000. He buys nothing in the period and sells a machine for £11,000 (original cost £15,000). The trade continues. What balancing charge arises? Give your answer to the nearest £.",
      answer: { value: 3000, dp: 0, unit: "£" },
      steps: [
        "Disposal value: lower of proceeds £11,000 and cost £15,000 = £11,000.",
        "Pool: £8,000 - £11,000 = -£3,000.",
        "A negative pool gives a balancing charge of £3,000, added to profit."
      ],
      why: "When the disposal value deducted exceeds the pool balance, the excess is a balancing charge, even while the trade continues.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-08", o: "b3d", type: "mc", marks: 2, diff: 2,
      stem: "Hilde Barrow's main pool brought forward is £2,400. In a 12-month period she sells an item for £1,500 (original cost £4,000) and buys nothing. What is the most she can claim on the main pool?",
      options: ["£162", "£900", "£432", "Nil"],
      answer: 1,
      wrong: { 0: "This gives 18% on £900; a pool of £1,000 or less may be written off in full.", 2: "This gives 18% on the pool before deducting the disposal.", 3: "The pool still has a balance to claim on." },
      why: "Pool after the disposal: £2,400 - £1,500 = £900. A pool of £1,000 or less may be claimed in full as a small pool allowance.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-09", o: "b3d", type: "mc", marks: 2, diff: 2,
      stem: "Ivo Pelham sells a machine for £7,500 that he bought for £6,000. What does he deduct from his main pool?",
      options: ["£7,500", "£1,500", "Nil, as the sale made a profit", "£6,000"],
      answer: 3,
      wrong: { 0: "Proceeds above original cost are not deducted; the excess is a capital matter.", 1: "This is the gain over cost, not the disposal value.", 2: "A disposal is always deducted from the pool." },
      why: "The disposal value deducted from the pool is the lower of sale proceeds and original cost: £6,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-10", o: "b3d", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following qualify as plant and machinery for capital allowances?",
      options: [
        "Computer software bought for the business",
        "The shop building",
        "A delivery van",
        "The land the workshop stands on",
        "The surface of the customer car park"
      ],
      answer: [0, 2],
      wrong: { 1: "A building is the setting in which the business is carried on, not plant.", 3: "Land is never plant.", 4: "A car park surface is part of the setting, not apparatus." },
      why: "Plant is apparatus used to carry on the business: software and a van qualify; buildings, land and surfaces are the setting.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-11", o: "b3d", type: "mc", marks: 2, diff: 2,
      stem: "Jemima Coles stops trading. At the start of her final period her main pool is £12,000. She sells all the pool's assets for £9,000 (less than their cost) and buys nothing. What allowance or charge arises in the final period?",
      options: [
        "A WDA of £540",
        "A balancing allowance of £3,000",
        "A balancing charge of £3,000",
        "A WDA of £2,160 and a balancing allowance of £840"
      ],
      answer: 1,
      wrong: { 0: "There is no WDA in the period of cessation.", 2: "The proceeds are below the pool balance, so the result is an allowance.", 3: "No WDA is given in the final period; the pool is cleared by one balancing adjustment." },
      why: "In the final period there is no AIA or WDA. The pool, £12,000 - £9,000 = £3,000, is cleared by a balancing allowance.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-12", o: "b3d", type: "mc", marks: 2, diff: 3,
      stem: "Konrad Ellery sells the car he uses 30% privately. Its tax written down value is £10,000 and it sells for £7,000. What allowance can he claim?",
      options: ["£3,000", "£900", "£7,000", "£2,100"],
      answer: 3,
      wrong: { 0: "This is the full balancing allowance before restricting it to business use.", 1: "This is the private share, which is disallowed.", 2: "This is the sale proceeds, not the allowance." },
      why: "A private-use asset in its own column gives a balancing allowance on sale: £10,000 - £7,000 = £3,000, of which the 70% business share, £2,100, is claimed.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-13", o: "b3d", type: "num", marks: 2, diff: 3,
      stem: "Leopold Fane, a sole trader using the accruals basis, has a main pool of £30,000 brought forward for the year ended 31 March 2026. In the year he buys machinery costing £1,040,000. What are his total capital allowances for the year? Give your answer to the nearest £.",
      answer: { value: 1012600, dp: 0, unit: "£" },
      steps: [
        "AIA: £1,000,000 of the machinery.",
        "The rest, £40,000, joins the main pool: £30,000 + £40,000 = £70,000.",
        "WDA: £70,000 x 18% = £12,600.",
        "Total = £1,000,000 + £12,600 = £1,012,600."
      ],
      why: "Spending above the AIA limit goes into the main pool and gets an 18% WDA in the same period.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-14", o: "b3d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about the main pool. (1) A balancing allowance can arise on it only when the trade stops. (2) A balancing charge can arise on it while the trade continues. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: disposals above the pool balance give a charge at any time.", 1: "Statement 1 is also correct: a pool keeps a balance until cessation.", 3: "Both statements describe the pooling rules correctly." },
      why: "A pool carries any balance forward and is cleared by a balancing allowance only on cessation, but a negative balance gives a balancing charge whenever it arises.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-15", o: "b3d", type: "match", marks: 2, diff: 2,
      stem: "Mirabel Oakes, a sole trader, buys three cars in her period of account. Where does each go for capital allowances?",
      rows: [
        "A car with CO2 of 45 g/km for a salesman",
        "A car with CO2 of 140 g/km for a manager",
        "A car with CO2 of 90 g/km that Mirabel uses 30% privately"
      ],
      cols: ["Main pool", "Special rate pool", "Its own column"],
      answer: [0, 1, 2],
      why: "Cars of 1-50 g/km go to the main pool and those over 50 g/km to the special rate pool, whoever uses them; only the owner's private use puts a car in its own column.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-16", o: "b3d", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following does NOT qualify for the annual investment allowance?",
      options: ["A new lathe", "A delivery van", "Office computers", "A car for a sales employee"],
      answer: 3,
      wrong: { 0: "Machinery qualifies for the AIA.", 1: "Vans are not cars and qualify for the AIA.", 2: "Computers qualify for the AIA." },
      why: "Cars never qualify for the AIA; they go to the main or special rate pool by CO2, or get a first-year allowance if new and zero emission.",
      rev: ['solve', 'fact']
    },
    // b3e: structures and buildings allowance, short-life assets, the special rate pool
    {
      id: "b3e-01", o: "b3e", type: "num", marks: 2, diff: 1,
      stem: "Nicolette Arden, whose accounts run to 31 March, builds a new workshop for £280,000 (excluding land) and brings it into use on 1 October 2025. What structures and buildings allowance can she claim for the year ended 31 March 2026? Give your answer to the nearest £.",
      answer: { value: 4200, dp: 0, unit: "£" },
      steps: [
        "Full-year SBA = £280,000 x 3% = £8,400.",
        "In use for 6 months of the year (October to March): £8,400 x 6/12 = £4,200."
      ],
      why: "SBA is 3% a year of construction cost, from the date the building is brought into use, time-apportioned in the first period.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3e-02", o: "b3e", type: "mc", marks: 2, diff: 2,
      stem: "Osgood Trevanne bought a newly built factory for £650,000, of which £150,000 was for the land, and used it for the whole of a 12-month period of account. What structures and buildings allowance can he claim for the period?",
      options: ["£19,500", "£4,500", "£15,000", "£30,000"],
      answer: 2,
      wrong: { 0: "This includes the land, which never qualifies.", 1: "This gives the allowance on the land only.", 3: "This uses 6%; SBA is 3%." },
      why: "SBA is 3% of the cost excluding land: (£650,000 - £150,000) x 3% = £15,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3e-03", o: "b3e", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following newly built structures does NOT qualify for the structures and buildings allowance?",
      options: [
        "A warehouse used to store stock",
        "A block of flats let to private tenants",
        "An office used by the business",
        "A shop used for retail sales"
      ],
      answer: 1,
      wrong: { 0: "A warehouse is a non-residential structure used in the business.", 2: "Offices qualify.", 3: "Shops qualify." },
      why: "SBA is for non-residential structures; dwellings, such as flats let to tenants, are excluded.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3e-04", o: "b3e", type: "mc", marks: 2, diff: 2,
      stem: "Philippa Ormond built an office for £400,000 (excluding land) and used it from 2021. In 2025 she sells it to Quentin Moss, a sole trader, for £550,000 (excluding land). What SBA can Quentin claim for a full year of ownership?",
      options: ["£16,500", "£12,000", "Nil, as the building is second-hand", "£4,500"],
      answer: 1,
      wrong: { 0: "This uses the price Quentin paid; the buyer continues on the original cost.", 2: "A buyer takes over the remaining SBA of a second-hand building.", 3: "This gives 3% on the excess of the price over the original cost." },
      why: "On a sale there is no balancing adjustment: the buyer continues to claim 3% of the original construction cost, £400,000 x 3% = £12,000 a year.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3e-05", o: "b3e", type: "mc", marks: 2, diff: 2,
      stem: "Why might a trader elect to treat a machine as a short-life asset?",
      options: [
        "To claim the annual investment allowance on it",
        "To raise its writing down allowance to 100%",
        "To get a balancing allowance if it is sold within 8 years for less than its written down value",
        "To avoid a balancing charge if it is later sold at a profit"
      ],
      answer: 2,
      wrong: { 0: "The AIA does not depend on the election.", 1: "A short-life asset still gets an 18% WDA.", 3: "A balancing charge can still arise on a short-life asset sold for more than its written down value." },
      why: "In the main pool a loss in value on sale is relieved only slowly through WDAs. A short-life asset sold within 8 years gives an immediate balancing allowance.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3e-06", o: "b3e", type: "num", marks: 2, diff: 2,
      stem: "Rhiannon Tate's accounts run to 31 March. In the year ended 31 March 2025 she bought a machine for £12,000, elected to treat it as a short-life asset and did not claim the AIA on it. She sold it for £4,000 in the year ended 31 March 2026. What balancing allowance arises in the year ended 31 March 2026? Give your answer to the nearest £.",
      answer: { value: 5840, dp: 0, unit: "£" },
      steps: [
        "Year ended 31 March 2025: WDA £12,000 x 18% = £2,160; written down value £9,840.",
        "Year ended 31 March 2026: sale proceeds £4,000.",
        "Balancing allowance = £9,840 - £4,000 = £5,840."
      ],
      why: "A short-life asset sits in its own column, so a sale for less than its written down value within 8 years gives a balancing allowance at once.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3e-07", o: "b3e", type: "mc", marks: 2, diff: 2,
      stem: "Saul Breckon elected to treat a machine as a short-life asset. He still owns it at the end of the eighth year after the period in which he bought it. What happens?",
      options: [
        "Its written down value is moved to the main pool",
        "A balancing allowance equal to its written down value is given",
        "Its written down value is written off with no allowance",
        "It continues in its own column until sold"
      ],
      answer: 0,
      wrong: { 1: "No balancing allowance arises while the asset is still owned.", 2: "The value is not lost; it continues in the main pool.", 3: "Short-life treatment ends after 8 years." },
      why: "If a short-life asset has not been disposed of by the end of the 8th year after the period of purchase, its written down value is transferred to the main pool.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3e-08", o: "b3e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following go into the special rate pool?",
      options: [
        "The electrical system installed in a new office",
        "Office desks and chairs",
        "Thermal insulation added to a factory",
        "A delivery van",
        "Office computers"
      ],
      answer: [0, 2],
      wrong: { 1: "Furniture is ordinary plant in the main pool.", 3: "Vans go to the main pool (after any AIA).", 4: "Computers go to the main pool." },
      why: "Integral features, such as electrical and lighting systems, and thermal insulation of a business building are special rate expenditure, with a 6% WDA.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3e-09", o: "b3e", type: "num", marks: 2, diff: 2,
      stem: "Tamsin Holloway's special rate pool brought forward is £20,000. In a 12-month period she buys a car with CO2 emissions of 130 g/km for £18,000, used only by an employee. What is the writing down allowance on the special rate pool? Give your answer to the nearest £.",
      answer: { value: 2280, dp: 0, unit: "£" },
      steps: [
        "A car over 50 g/km joins the special rate pool: £20,000 + £18,000 = £38,000.",
        "WDA at 6%: £38,000 x 6% = £2,280."
      ],
      why: "Cars with CO2 over 50 g/km go to the special rate pool, which gets a 6% WDA; an employee's private use does not restrict it.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3e-10", o: "b3e", type: "mc", marks: 2, diff: 3,
      stem: "Ulrike Fenn has a short period of account in which her AIA limit cannot cover all her spending. She buys machinery for the main pool and a new lighting system for her shop. To get the most allowances for the period, how should she use the AIA?",
      options: [
        "Against the machinery first",
        "Against the lighting system first",
        "Equally between the two",
        "Against neither, to keep both pools larger"
      ],
      answer: 1,
      wrong: { 0: "Spending left over in the main pool gets 18%; left in the special rate pool it gets only 6%.", 2: "An equal split leaves more special rate spending at the low 6% rate.", 3: "Not claiming the AIA gives smaller allowances now." },
      why: "Spending not covered by the AIA gets a WDA: 18% in the main pool but only 6% in the special rate pool. Using the AIA first on special rate spending, such as an integral feature, gives more relief.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3e-11", o: "b3e", type: "mc", marks: 2, diff: 1,
      stem: "The structures and buildings allowance is given at ________ of construction cost, on a straight-line basis. Which words correctly complete this sentence?",
      options: ["3% a year", "6% a year", "18% a year", "100% in the first year"],
      answer: 0,
      wrong: { 1: "6% is the special rate pool WDA.", 2: "18% is the main pool WDA.", 3: "100% is the AIA or the first-year allowance for new zero emission cars." },
      why: "SBA is 3% a year of the qualifying cost, straight line, from when the structure is brought into use.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3e-12", o: "b3e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) The structures and buildings allowance is available on the cost of land. (2) A short-life asset election cannot be made for a car. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: land never qualifies for SBA.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: cars are excluded from short-life treatment." },
      why: "SBA covers construction costs only, never land. Cars have their own rules and cannot be short-life assets.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3e-13", o: "b3e", type: "num", marks: 2, diff: 3,
      stem: "Viggo Harrell, whose accounts run to 31 March, has claimed SBA of £9,000 a year on an office that cost £300,000 to build. He sells the office on 31 December 2025. What SBA can he claim for the year ended 31 March 2026? Give your answer to the nearest £.",
      answer: { value: 6750, dp: 0, unit: "£" },
      steps: [
        "Full-year SBA = £300,000 x 3% = £9,000.",
        "He owns the office for 9 months of the year (April to December 2025).",
        "SBA = £9,000 x 9/12 = £6,750; the buyer claims the rest of the year."
      ],
      why: "SBA is time-apportioned between seller and buyer in the period of sale, with no balancing adjustment.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3e-14", o: "b3e", type: "mc", marks: 2, diff: 2,
      stem: "Winifred Oake sells a short-life asset within 8 years for £4,200 (original cost £10,000). Its written down value was £3,000. What arises?",
      options: [
        "A balancing allowance of £1,200",
        "A balancing charge of £5,800",
        "Nothing, as short-life assets cannot give a charge",
        "A balancing charge of £1,200"
      ],
      answer: 3,
      wrong: { 0: "Proceeds above the written down value give a charge, not an allowance.", 1: "This compares cost with proceeds; the charge is proceeds less written down value.", 2: "A short-life asset sold for more than its written down value gives a balancing charge." },
      why: "Disposal value (lower of proceeds and cost) £4,200 exceeds the written down value of £3,000, so a balancing charge of £1,200 arises.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3e-15", o: "b3e", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements true or false?",
      rows: [
        "SBA is available on the construction cost of a new shop.",
        "SBA is available on a new house let to tenants.",
        "A short-life asset election can be made for a machine expected to be scrapped in 5 years.",
        "Thermal insulation added to a business building goes in the main pool."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Non-residential buildings qualify for SBA but homes do not. Plant expected to last under 8 years can be a short-life asset. Thermal insulation is special rate expenditure.",
      rev: ['solve', 'fact']
    },
    // b3f: trading loss relief against total income, gains and future profits
    {
      id: "b3f-01", o: "b3f", type: "num", marks: 2, diff: 1,
      stem: "Xenia Rudd makes a trading loss of £26,000 in 2025/26. Her only other income in 2025/26 is employment income of £15,000 and bank interest of £2,000. She claims relief against her total income of 2025/26. How much loss is left for other reliefs? Give your answer to the nearest £.",
      answer: { value: 9000, dp: 0, unit: "£" },
      steps: [
        "Total income 2025/26 = £15,000 + £2,000 = £17,000.",
        "The claim uses as much loss as there is income: £17,000 (the cap is £50,000, not reached).",
        "Loss left = £26,000 - £17,000 = £9,000."
      ],
      why: "A claim against total income uses the loss up to the whole of that year's income; the rest can be claimed for the previous year or carried forward.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3f-02", o: "b3f", type: "mc", marks: 2, diff: 2,
      stem: "Yannick Brett has a trading loss of £20,000 for 2025/26 and other income of £22,000. He wants to claim against his 2025/26 total income but to use only £9,430, so that his personal allowance is not wasted. Which is correct?",
      options: [
        "He may restrict the claim to £9,430",
        "He may restrict the claim to any amount he chooses",
        "He must claim £22,000, as the claim uses all his income",
        "He must set the full £20,000 against his income"
      ],
      answer: 3,
      wrong: { 0: "A claim against total income cannot be restricted to keep the personal allowance.", 1: "There is no choice of amount: the claim is all or nothing.", 2: "He cannot use more loss than he has: £20,000." },
      why: "The claim sets off as much of the loss as possible: all £20,000 against £22,000 of income, leaving £2,000 covered by part of the personal allowance; the rest of the allowance is wasted.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3f-03", o: "b3f", type: "num", marks: 2, diff: 2,
      stem: "Zephyr Langdon makes a trading loss of £120,000 in 2025/26. In 2025/26 his only other income is employment income of £260,000. What is the most loss he can set against his 2025/26 total income? Give your answer to the nearest £.",
      answer: { value: 65000, dp: 0, unit: "£" },
      steps: [
        "The cap is the higher of £50,000 and 25% of adjusted total income.",
        "25% x £260,000 = £65,000, higher than £50,000.",
        "Most he can set against his employment income = £65,000."
      ],
      why: "Relief against income other than profits of the same trade is capped at the higher of £50,000 and 25% of adjusted total income.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3f-04", o: "b3f", type: "num", marks: 2, diff: 3,
      stem: "Aurora Pike makes a trading loss of £120,000 in 2025/26 and claims relief against her total income of 2024/25 only. In 2024/25 she had trading profit of £20,000 from the same trade and other income of £150,000. How much of the loss is relieved in 2024/25? Give your answer to the nearest £.",
      answer: { value: 70000, dp: 0, unit: "£" },
      steps: [
        "Against the 2024/25 profit of the same trade: £20,000, with no cap.",
        "Cap on relief against other income: higher of £50,000 and 25% x £170,000 = £42,500, so £50,000.",
        "Relieved against other income: £50,000.",
        "Total relieved in 2024/25 = £20,000 + £50,000 = £70,000."
      ],
      why: "The cap does not apply to relief against profits of the same trade; against other income, relief is limited to the higher of £50,000 and 25% of adjusted total income.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3f-05", o: "b3f", type: "mc", marks: 2, diff: 1,
      stem: "Barnabas Coyle carries forward an unrelieved trading loss. Against what can it be set?",
      options: [
        "His total income of later years",
        "Later profits of the same trade, first available",
        "Later chargeable gains",
        "Later profits of any trade he carries on"
      ],
      answer: 1,
      wrong: { 0: "A carried-forward loss is not set against other income.", 2: "Gains are only available through a total income claim in the same year.", 3: "Only the trade that made the loss." },
      why: "A trading loss carried forward is set against the first available future profits of the same trade, as far as they go.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3f-06", o: "b3f", type: "mc", marks: 2, diff: 2,
      stem: "Clementine Ward has a trading loss for 2025/26 that is larger than her total income for that year. She also has chargeable gains in 2025/26. When can she set the loss against those gains?",
      options: [
        "Only after claiming relief against her total income of 2025/26",
        "At any time, instead of claiming against income",
        "Only against gains of a later year",
        "Never, because trading losses are relieved only against income"
      ],
      answer: 0,
      wrong: { 1: "Relief against gains is an extension of the claim against total income, which must come first.", 2: "The extension applies to gains of the same year as the income claim.", 3: "A loss can be extended to gains once the income claim is made." },
      why: "Once a claim against total income of a year is made, any loss left can be set against chargeable gains of that year, after current and brought forward capital losses.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3f-07", o: "b3f", type: "mc", marks: 2, diff: 2,
      stem: "Desmond Hale makes a trading loss in 2025/26. By what date must he claim relief against total income?",
      options: ["31 January 2027", "5 April 2027", "31 January 2028", "5 April 2030"],
      answer: 2,
      wrong: { 0: "This is the filing date for the 2025/26 return; the claim has 12 months more.", 1: "This is the end of the following tax year, not the claim date.", 3: "Four years from the end of the tax year is the general time limit, not this claim's." },
      why: "A claim against total income is due within 12 months of 31 January after the tax year of the loss: 31 January 2027 + 12 months = 31 January 2028.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3f-08", o: "b3f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are correct about relief for a trading loss against total income?",
      options: [
        "It may be claimed for the tax year of the loss, the previous tax year, or both",
        "It may be claimed for any of the three previous tax years",
        "The loss is set against savings income before non-savings income",
        "It may waste the personal allowance",
        "The cap applies to relief against profits of the same trade"
      ],
      answer: [0, 3],
      wrong: { 1: "Three years back is early years relief, for new trades only.", 2: "The loss is set against non-savings income first.", 4: "The cap applies only to relief against other income." },
      why: "Relief is for the loss year and/or the year before, in either order; because it cannot be restricted, it may waste the personal allowance.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3f-09", o: "b3f", type: "num", marks: 2, diff: 1,
      stem: "Edith Marlow has a trading loss of £14,000 brought forward from 2024/25. In 2025/26 her trading profit from the same trade is £9,000 and she has employment income of £20,000. How much loss does she carry forward to 2026/27? Give your answer to the nearest £.",
      answer: { value: 5000, dp: 0, unit: "£" },
      steps: [
        "Carry forward relief uses the 2025/26 profit of the same trade: £9,000.",
        "It cannot be set against her employment income.",
        "Loss carried forward = £14,000 - £9,000 = £5,000."
      ],
      why: "A loss carried forward is set only against profits of the same trade, as far as they go; the rest continues to be carried forward.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3f-10", o: "b3f", type: "mc", marks: 2, diff: 3,
      stem: "Fabian Rook makes a trading loss of £15,000 in 2025/26. His other income is £13,000 in 2025/26 and £60,000 in 2024/25; he expects small profits from 2026/27. Which claim is likely to save him the most tax?",
      options: [
        "Against total income of 2025/26 only",
        "Carry the loss forward to 2026/27",
        "Against total income of 2025/26, then 2024/25",
        "Against total income of 2024/25 only"
      ],
      answer: 3,
      wrong: { 0: "His 2025/26 income is almost all covered by the personal allowance, which would be wasted.", 1: "Carrying forward delays relief, against small profits taxed at low rates.", 2: "Claiming 2025/26 first still wastes most of that year's personal allowance." },
      why: "In 2024/25 the loss saves tax at 40% and 20% on income of £60,000, and his 2025/26 personal allowance stays in use.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3f-11", o: "b3f", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) A trader may claim relief against total income of the previous tax year without first claiming for the tax year of the loss. (2) A loss carried forward can be set against later savings income. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: a carried-forward loss is used only against profits of the same trade.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: the claims are independent, in either order." },
      why: "Either year, or both in either order, may be claimed. Carry forward relief is restricted to future profits of the same trade.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3f-12", o: "b3f", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about trading losses true or false?",
      rows: [
        "The loss relief cap does not apply to losses carried forward.",
        "A claim against total income can be restricted to keep the personal allowance.",
        "Any loss left after claims against income may be carried forward.",
        "The cap is the lower of £50,000 and 25% of adjusted total income."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Carry forward is uncapped and takes any loss left. A total income claim is all or nothing. The cap is the higher of £50,000 and 25%, not the lower.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3f-13", o: "b3f", type: "num", marks: 2, diff: 2,
      stem: "Gideon Thrale makes up accounts to 31 December. His tax-adjusted trading losses are £24,000 for the year ended 31 December 2025 and £8,000 for the year ended 31 December 2026. What is his trading loss for 2025/26? Give your answer to the nearest £.",
      answer: { value: 20000, dp: 0, unit: "£" },
      steps: [
        "April to December 2025: 9/12 x £24,000 = £18,000.",
        "January to March 2026: 3/12 x £8,000 = £2,000.",
        "Loss of 2025/26 = £18,000 + £2,000 = £20,000."
      ],
      why: "Under the tax year basis a loss of the tax year is found the same way as a profit, by apportioning the periods of account by months.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3f-14", o: "b3f", type: "mc", marks: 2, diff: 2,
      stem: "Harriet Quell sets a trading loss against her total income, which includes employment income, bank interest and dividends. Against which income is the loss set first?",
      options: [
        "Non-savings income, such as her employment income",
        "Savings income, such as her bank interest",
        "Dividend income",
        "Whichever she chooses"
      ],
      answer: 0,
      wrong: { 1: "Savings income comes after non-savings income.", 2: "Dividends come last.", 3: "The order is set by law, not by choice." },
      why: "Loss relief is set against non-savings income first, then savings income, then dividend income.",
      rev: ['solve', 'fact']
    },
    // b3g: early years loss relief, terminal loss relief and choosing claims
    {
      id: "b3g-01", o: "b3g", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following best describes early years loss relief?",
      options: [
        "First four tax years' losses, against total income of the previous three years, earliest first",
        "First three tax years' losses, against total income of the previous four years, latest first",
        "First tax year's loss, carried forward against the trade's profits of later tax years",
        "First four tax years' losses, against trading profits only of the previous three years, earliest first"
      ],
      answer: 0,
      wrong: { 1: "This swaps the numbers and the order.", 2: "Carry forward is a separate relief.", 3: "Early years relief goes against total income, not only trading profits." },
      why: "A loss of any of the first four tax years of a trade may be carried back against total income of the three tax years before the loss year, earliest first.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3g-02", o: "b3g", type: "num", marks: 2, diff: 2,
      stem: "Ianthe Morrow started trading on 1 September 2025 and has a trading loss of £25,000 for 2025/26. Before that she was employed, with total income of £14,000 in 2022/23, £9,000 in 2023/24 and £40,000 in 2024/25. She claims early years loss relief. How much of the loss is relieved in 2024/25? Give your answer to the nearest £.",
      answer: { value: 2000, dp: 0, unit: "£" },
      steps: [
        "Earliest first: 2022/23 uses £14,000 (all its income).",
        "2023/24 uses £9,000 (all its income).",
        "2024/25 uses the rest: £25,000 - £14,000 - £9,000 = £2,000."
      ],
      why: "Early years relief takes the earliest of the three years first, using each year's income in full before moving on.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3g-03", o: "b3g", type: "mc", marks: 2, diff: 1,
      stem: "Jethro Lyle starts trading in 2025/26 and makes a loss in that year. He claims early years loss relief. Against which tax year's income is the loss set first?",
      options: ["2024/25", "2023/24", "2022/23", "2026/27"],
      answer: 2,
      wrong: { 0: "2024/25 is the latest of the three years, used last.", 1: "2023/24 comes after 2022/23.", 3: "Early years relief carries losses back, not forward." },
      why: "The three tax years before 2025/26 are 2022/23, 2023/24 and 2024/25; relief goes to the earliest, 2022/23, first.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3g-04", o: "b3g", type: "mc", marks: 2, diff: 2,
      stem: "Kezia Doyle started trading on 1 June 2020 and makes her first loss in 2025/26. Can she claim early years loss relief for it?",
      options: [
        "Yes, as the business is less than six years old",
        "No, as 2025/26 is her sixth tax year of trading",
        "Yes, as it is her first loss",
        "No, as early years relief is only for the first tax year"
      ],
      answer: 1,
      wrong: { 0: "The test counts tax years of trading, not the age of the business in years; 2025/26 is the sixth.", 2: "Being the first loss does not matter; the loss must fall in the first four tax years.", 3: "Any of the first four tax years qualifies." },
      why: "Her tax years of trading are 2020/21, 2021/22, 2022/23, 2023/24, 2024/25 and 2025/26. Only losses of the first four qualify.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3g-05", o: "b3g", type: "num", marks: 2, diff: 2,
      stem: "Lysander Boyd stopped trading on 31 March 2026. His loss for the last 12 months of trading, the tax year 2025/26, is £24,000. His trading profits were £15,000 in 2022/23, £10,000 in 2023/24 and £6,000 in 2024/25. He claims terminal loss relief. How much of the loss is relieved in 2022/23? Give your answer to the nearest £.",
      answer: { value: 8000, dp: 0, unit: "£" },
      steps: [
        "2025/26 has no trading profit to relieve.",
        "Latest first: 2024/25 uses £6,000; 2023/24 uses £10,000.",
        "2022/23 uses the rest: £24,000 - £6,000 - £10,000 = £8,000."
      ],
      why: "Terminal loss relief sets the loss of the last 12 months against trading profits of the final tax year and the three before, latest first.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3g-06", o: "b3g", type: "mc", marks: 2, diff: 2,
      stem: "Against what is a terminal loss relieved?",
      options: [
        "Total income of the final tax year and the three before, latest first",
        "Total income of the three tax years before cessation, earliest first",
        "Trading profits of the same trade in the final tax year and the three before, earliest first",
        "Trading profits of the same trade in the final tax year and the three before, latest first"
      ],
      answer: 3,
      wrong: { 0: "Terminal loss relief does not reach other income.", 1: "This mixes in the early years rule.", 2: "The order is latest first." },
      why: "Terminal loss relief carries the loss of the last 12 months back against profits of the same trade, latest year first.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3g-07", o: "b3g", type: "mc", marks: 2, diff: 2,
      stem: "Melisande Crewe makes a loss in 2025/26, her first tax year of trading. By what date must she claim early years loss relief?",
      options: ["31 January 2027", "31 January 2028", "5 April 2029", "31 January 2030"],
      answer: 1,
      wrong: { 0: "This is the filing date for 2025/26; the claim has 12 months more.", 2: "This is not a deadline for the claim.", 3: "This is too late; the claim is due 12 months after 31 January following the loss year." },
      why: "Like a claim against total income, early years relief must be claimed within 12 months of 31 January after the loss year: 31 January 2028.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3g-08", o: "b3g", type: "mc", marks: 2, diff: 3,
      stem: "Nathaniel Sorley left a job paying £90,000 a year on 5 April 2025 and began trading on 6 April 2025. He makes a loss of £30,000 in 2025/26 and has no other income that year. His income in each of the three years before was employment income of about £90,000. Why is early years loss relief likely to suit him better than carrying the loss forward?",
      options: [
        "It gives relief against income taxed at 40%, as an early repayment",
        "It avoids the loss relief cap",
        "It lets him keep his 2025/26 personal allowance",
        "It is the only relief that can be claimed for a new trade"
      ],
      answer: 0,
      wrong: { 1: "The cap also applies to early years relief against other income; it is not reached here.", 2: "He has no income in 2025/26, so his personal allowance is wasted whichever relief he chooses.", 3: "A new trader can also carry forward or claim against total income." },
      why: "Carrying back recovers tax already paid on salary at 40% and gives a repayment now; future profits of a new trade may be small and taxed at lower rates.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3g-09", o: "b3g", type: "match", marks: 2, diff: 2,
      stem: "Which loss relief is designed for each situation?",
      rows: [
        "A loss in the first tax year of a new trade, set against earlier salary",
        "A loss of the last 12 months before the trade stops",
        "A loss of an established trade, kept for next year's profits"
      ],
      cols: ["Early years relief", "Terminal loss relief", "Carry forward relief"],
      answer: [0, 1, 2],
      why: "Early years relief carries back losses of the first four tax years; terminal loss relief carries back the loss of the last 12 months; carry forward relief sets a loss against later profits of the same trade.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3g-10", o: "b3g", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Early years loss relief is set against total income. (2) Terminal loss relief is set against total income of the three previous tax years. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: terminal loss relief is only against trading profits of the same trade.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: early years relief reaches all income." },
      why: "Early years relief goes against total income of the three earlier years. Terminal loss relief goes only against profits of the trade that has ceased.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3g-11", o: "b3g", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are correct about early years loss relief?",
      options: [
        "The claim for each year uses all the income of that year, up to the loss",
        "It is available for losses in the first six tax years of a trade",
        "The loss relief cap may limit relief against other income",
        "It is set against the latest of the three years first",
        "It is set only against previous trading profits"
      ],
      answer: [0, 2],
      wrong: { 1: "Only the first four tax years of a trade qualify.", 3: "It goes to the earliest year first.", 4: "It is set against total income." },
      why: "Each year's set-off is all or nothing, and relief against income other than profits of the same trade is capped at the higher of £50,000 and 25% of adjusted total income.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3g-12", o: "b3g", type: "mc", marks: 2, diff: 3,
      stem: "Odile Faraway started trading in 2025/26 and has a trading loss of £90,000 for that year. Her only income in 2022/23, the earliest of the three previous years, was employment income of £120,000. How much of the loss is relieved in 2022/23 under early years loss relief?",
      options: ["£90,000", "£30,000", "£50,000", "£40,000"],
      answer: 2,
      wrong: { 0: "The cap limits relief against her employment income.", 1: "This is 25% of £120,000; the cap is the higher of that and £50,000.", 3: "This is the loss left for 2023/24, not the amount relieved in 2022/23." },
      why: "Cap = higher of £50,000 and 25% x £120,000 (£30,000) = £50,000. The remaining £40,000 moves on to 2023/24.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3g-13", o: "b3g", type: "mc", marks: 2, diff: 1,
      stem: "A terminal loss is the trading loss of ________. Which words correctly complete this sentence?",
      options: [
        "the last 12 months of trading",
        "the final period of account",
        "the last three tax years",
        "the final tax year only"
      ],
      answer: 0,
      wrong: { 1: "The final period of account may be longer or shorter than 12 months.", 2: "Three years is how far back the relief reaches, not the loss period.", 3: "The final tax year may be less than 12 months; the loss covers the last 12 months." },
      why: "Terminal loss relief is for the loss of the last 12 months of trading, carried back against profits of the trade.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3g-14", o: "b3g", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a factor in choosing how to relieve a trading loss?",
      options: [
        "The rate of tax that each claim would save",
        "How soon each claim gives relief",
        "Whether a claim would waste the personal allowance",
        "The year in which the trader first registered for VAT"
      ],
      answer: 3,
      wrong: { 0: "Saving tax at the highest rate is a main aim.", 1: "Earlier relief is better for cash flow.", 2: "Wasting the personal allowance lowers the tax saved." },
      why: "Loss relief choices turn on the rate of tax saved, the timing of relief and the effect on the personal allowance; VAT registration has nothing to do with it.",
      rev: ['solve', 'fact']
    },
    // b3h: partnerships and LLPs
    {
      id: "b3h-01", o: "b3h", type: "num", marks: 2, diff: 2,
      stem: "Cara Wilde and Dev Ansari are partners with accounts to 31 March. The tax-adjusted profit for the year ended 31 March 2026 is £84,000. Cara is paid a salary of £12,000; both receive 4% interest on capital (Cara £50,000, Dev £25,000); the rest is shared 2:1 between Cara and Dev. What is Cara's share of profit for 2025/26? Give your answer to the nearest £.",
      answer: { value: 60000, dp: 0, unit: "£" },
      steps: [
        "Salary: Cara £12,000.",
        "Interest: Cara £50,000 x 4% = £2,000; Dev £25,000 x 4% = £1,000.",
        "Remainder: £84,000 - £12,000 - £3,000 = £69,000; Cara 2/3 = £46,000.",
        "Cara = £12,000 + £2,000 + £46,000 = £60,000."
      ],
      why: "Salaries and interest on capital are allocated first, then the remainder in the profit-sharing ratio. All of it is trading income of the partner.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3h-02", o: "b3h", type: "mc", marks: 2, diff: 2,
      stem: "Emlyn and Freda are partners with accounts to 31 March. Profit for the year ended 31 March 2026 is £120,000. Until 30 September 2025 they shared profits equally; from 1 October 2025 they share 3:1 in Emlyn's favour. What is Emlyn's share for 2025/26?",
      options: ["£90,000", "£60,000", "£75,000", "£45,000"],
      answer: 2,
      wrong: { 0: "This applies the new ratio to the whole year.", 1: "This applies the old ratio to the whole year.", 3: "This is Freda's share, not Emlyn's." },
      why: "Six months each: £60,000 shared equally gives £30,000; £60,000 shared 3:1 gives £45,000. Emlyn = £75,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3h-03", o: "b3h", type: "num", marks: 2, diff: 2,
      stem: "Greer and Halden share profits equally in a partnership with accounts to 31 March. Imogen joins on 1 January 2026, and from then profits are shared 2:2:1 (Greer, Halden, Imogen). Profit for the year ended 31 March 2026 is £120,000. What is Imogen's taxable share for 2025/26? Give your answer to the nearest £.",
      answer: { value: 6000, dp: 0, unit: "£" },
      steps: [
        "Profit for January to March 2026: 3/12 x £120,000 = £30,000.",
        "Imogen's share: 1/5 x £30,000 = £6,000.",
        "Her first tax year, 2025/26, covers 1 January to 5 April 2026."
      ],
      why: "A new partner is taxed from the date of joining on their share of profit under the agreement then in force.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3h-04", o: "b3h", type: "mc", marks: 2, diff: 1,
      stem: "Who pays income tax on the profits of a partnership of individuals?",
      options: [
        "The partnership, at the basic rate",
        "Each partner, on their own share",
        "The senior partner, on all the profit",
        "The partnership, at the partners' average rate"
      ],
      answer: 1,
      wrong: { 0: "A partnership is not itself a taxpayer for income tax.", 2: "No partner is taxed on another's share.", 3: "Each partner's own rate applies to their share." },
      why: "The partnership's profit is shared among the partners, and each is taxed on their share as if it came from their own trade.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3h-05", o: "b3h", type: "mc", marks: 2, diff: 2,
      stem: "A partnership agreement gives Jasper a salary of £20,000 a year. How is it treated for tax?",
      options: [
        "As employment income of Jasper, taxed through PAYE",
        "As an expense deducted in working out the partnership's profit",
        "As part of Jasper's share of the partnership's trading profit",
        "As savings income of Jasper"
      ],
      answer: 2,
      wrong: { 0: "A partner is not an employee of the partnership.", 1: "Partners' salaries are allocations of profit, not expenses.", 3: "A salary is not savings income." },
      why: "A partner's salary is part of their share of profit: allocated first, then taxed as their trading income.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3h-06", o: "b3h", type: "mc", marks: 2, diff: 2,
      stem: "Kestrel and Linnet have been partners for years, with accounts to 31 March. Linnet leaves on 31 October 2025; Kestrel carries on. Which is correct for Linnet?",
      options: [
        "Her final tax year is 2025/26, covering 6 April to 31 October 2025",
        "Her share of the whole year to 31 March 2026 is taxed in 2025/26 as usual",
        "The partnership must stop trading for tax purposes",
        "Her final tax year is 2024/25"
      ],
      answer: 0,
      wrong: { 1: "She is taxed only on her share up to the date she left.", 2: "The trade continues for Kestrel; only Linnet ceases.", 3: "She was a partner for part of 2025/26, so that is her final tax year." },
      why: "A leaving partner is treated as ceasing their own trade on the date of leaving, so their final tax year runs from 6 April to that date.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3h-07", o: "b3h", type: "mc", marks: 2, diff: 2,
      stem: "Mabel joins a partnership that has traded for 20 years. In her first tax year as a partner her share of the firm's result is a loss. Which relief may she claim for it?",
      options: [
        "None, as the firm is not a new business",
        "Only carry forward relief, as the partners must all claim the same",
        "Early years loss relief for her own first four tax years",
        "Terminal loss relief, as the other partners' shares are profits"
      ],
      answer: 2,
      wrong: { 0: "Each partner is treated as starting their own trade on joining.", 1: "Each partner chooses their own relief.", 3: "Terminal loss relief is for a loss of the last 12 months of trading." },
      why: "Each partner is treated as carrying on their own trade from joining, so a new partner can use early years relief for their own first four tax years, whatever the firm's age.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3h-08", o: "b3h", type: "mc", marks: 2, diff: 2,
      stem: "Nico is a member of a limited liability partnership. His share of the LLP's trading loss is larger than the capital he has put in. How much can he set against his other income?",
      options: [
        "All of his share of the loss",
        "Nothing, as LLP members cannot claim loss relief",
        "Half of his share of the loss",
        "Up to the capital he has contributed"
      ],
      answer: 3,
      wrong: { 0: "An LLP member's relief against other income is restricted.", 1: "LLP members can claim relief, within a limit.", 2: "There is no half rule; the limit is the capital contributed." },
      why: "A member of an LLP may set a trading loss against other income only up to the amount of capital they have contributed.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3h-09", o: "b3h", type: "num", marks: 2, diff: 2,
      stem: "Odette is a member of an LLP. Her share of its trading loss for 2025/26 is £40,000, and she has contributed capital of £25,000. She has employment income of £70,000 in 2025/26. What is the most loss she can set against her 2025/26 total income? Give your answer to the nearest £.",
      answer: { value: 25000, dp: 0, unit: "£" },
      steps: [
        "LLP limit: the capital she contributed, £25,000.",
        "The general cap is the higher of £50,000 and 25% x £70,000 = £50,000, which is higher.",
        "Most she can set against her other income = £25,000."
      ],
      why: "An LLP member's relief against other income is limited to the capital contributed, here lower than the general loss relief cap.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3h-10", o: "b3h", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about partnerships true or false?",
      rows: [
        "Interest on a partner's capital is taxed as savings income.",
        "Each partner may choose a different relief for their share of a loss.",
        "A partner's share for a tax year is apportioned from the periods of account by months.",
        "When a partner leaves, the remaining partners must start new opening years."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Interest on capital is a share of trading profit. Each partner has their own reliefs and is taxed on the tax year basis. A leaver ceases alone; the others carry on.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3h-11", o: "b3h", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) If the profit-sharing ratio changes part-way through a period of account, the profit is time-apportioned and each part is shared under the ratio then in force. (2) A partner's salary is deducted in working out the partnership's tax-adjusted trading profit. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: partners' salaries are allocations of profit.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: profit is split by time when the agreement changes." },
      why: "A change in the agreement means each part of the period is shared under its own terms. Salaries are allocated from the tax-adjusted profit, not deducted to reach it.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3h-12", o: "b3h", type: "num", marks: 2, diff: 2,
      stem: "Pilar and Ravi's partnership makes up accounts to 31 December; Ravi takes 40% of profit throughout. Tax-adjusted profits are £80,000 for the year ended 31 December 2025 and £100,000 for the year ended 31 December 2026. What is Ravi's trading profit for 2025/26? Give your answer to the nearest £.",
      answer: { value: 34000, dp: 0, unit: "£" },
      steps: [
        "Ravi's shares: 40% x £80,000 = £32,000 and 40% x £100,000 = £40,000.",
        "April to December 2025: 9/12 x £32,000 = £24,000.",
        "January to March 2026: 3/12 x £40,000 = £10,000.",
        "Total = £24,000 + £10,000 = £34,000."
      ],
      why: "Each partner's share of a period of account is apportioned into tax years by months, as a sole trader's profit is.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3h-13", o: "b3h", type: "mc", marks: 2, diff: 1,
      stem: "A partnership agreement pays each partner 5% interest on capital. This interest is ________. Which words correctly complete this sentence?",
      options: [
        "an allowable expense of the partnership",
        "savings income of each partner",
        "an allocation of the partnership's trading profit",
        "exempt from income tax"
      ],
      answer: 2,
      wrong: { 0: "It is not deducted in working out the partnership's profit.", 1: "It is not interest from a bank or loan, so it is not savings income.", 3: "It is taxed as part of each partner's share." },
      why: "Interest on capital is a way of sharing profit, allocated before the remainder and taxed as each partner's trading income.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3h-14", o: "b3h", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are correct about the taxation of partners?",
      options: [
        "A new partner is taxed on profits from the date of joining",
        "All partners must make the same loss relief claim",
        "Each partner pays class 4 NIC on their own share",
        "The partnership pays income tax before profits are shared",
        "Partners are employees of the partnership"
      ],
      answer: [0, 2],
      wrong: { 1: "Each partner chooses their own relief.", 3: "The partnership itself pays no income tax.", 4: "Partners are self-employed, not employees." },
      why: "A partner is treated as starting their own trade on joining, and each partner pays income tax and class 4 NIC on their own share.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3h-15", o: "b3h", type: "mc", marks: 2, diff: 3,
      stem: "Sorrel and Thane are partners with accounts to 31 March. Profit for the year ended 31 March 2026 is £60,000. Until 31 December 2025 they share equally. From 1 January 2026 Thane receives a salary of £8,000 a year and the rest is shared 3:1 between Sorrel and Thane. What is Thane's share for 2025/26?",
      options: ["£32,250", "£26,250", "£30,000", "£27,750"],
      answer: 3,
      wrong: { 0: "This gives a full year's salary in the last 3 months.", 1: "This leaves out the salary in the last 3 months.", 2: "This shares the whole year equally." },
      why: "April to December: £45,000 shared equally, Thane £22,500. January to March: £15,000; salary £8,000 x 3/12 = £2,000; rest £13,000 x 1/4 = £3,250. Thane = £27,750.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-16", o: "b3a", type: "num", marks: 2, diff: 2,
      stem: "Leontyne Abara has run a joinery business for many years and makes up accounts to 30 June. Her tax-adjusted trading profits are £64,000 for the year ended 30 June 2025 and £72,000 for the year ended 30 June 2026. When the basis of assessment changed in 2023/24 she had transition profits of £18,000 in total, which are being taxed in the normal way. What is the total of her trading profit and transition profit taxable in 2025/26? Give your answer to the nearest £.",
      answer: { value: 73600, dp: 0, unit: "£" },
      steps: ["April to June 2025 (3 months) from the year to 30 June 2025: 3/12 x £64,000 = £16,000.", "July 2025 to March 2026 (9 months) from the year to 30 June 2026: 9/12 x £72,000 = £54,000.", "Trading profit for 2025/26 = £70,000.", "Transition profit for 2025/26 = £18,000 / 5 = £3,600; total £73,600."],
      why: "Under the tax year basis the profits of 6 April 2025 to 5 April 2026 are apportioned from the two sets of accounts, and one fifth of the transition profits is added as a separate line.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-17", o: "b3a", type: "mc", marks: 2, diff: 2,
      stem: "Corwin Tally, a self-employed electrician, makes up accounts to 31 December. His tax-adjusted trading profits are £52,000 for the year ended 31 December 2025 and £60,000 for the year ended 31 December 2026. His transition profits, worked out in 2023/24, total £40,000 and are spread in the normal way. What is the total trading income (trading profit plus transition profit) taxable on Corwin for 2025/26?",
      options: ["£60,000", "£62,000", "£54,000", "£94,000"],
      answer: 1,
      wrong: {
        "0": "This takes the accounts ending in the tax year (£52,000), the old current year basis, before adding £8,000.",
        "2": "This is the trading profit alone; the £8,000 of transition profit for 2025/26 is left out.",
        "3": "This adds all £40,000 of transition profit instead of one fifth."
      },
      why: "9/12 x £52,000 + 3/12 x £60,000 = £54,000, plus one fifth of the transition profits, £8,000: £62,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-18", o: "b3a", type: "num", marks: 2, diff: 3,
      stem: "Philippa Nwosu is a self-employed management consultant. Her trading profit for 2025/26 is £96,000. Her transition profits of £35,000 in total are being taxed over the normal five tax years. She has no other income and makes no pension contributions or gift aid donations. What is Philippa's income tax liability for 2025/26? Give your answer to the nearest £.",
      answer: { value: 29232, dp: 0, unit: "£" },
      steps: ["Transition profit for 2025/26 = £35,000 / 5 = £7,000; net income = £96,000 + £7,000 = £103,000.", "Personal allowance = £12,570 - (£103,000 - £100,000) / 2 = £11,070.", "Taxable income = £103,000 - £11,070 = £91,930.", "£37,700 x 20% = £7,540; £54,230 x 40% = £21,692.", "Liability = £7,540 + £21,692 = £29,232."],
      why: "Transition profit is a separate line of non-savings income; it counts in adjusted net income, so it tapers the personal allowance.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-19", o: "b3a", type: "mr", marks: 2, diff: 2,
      stem: "Bartholomew Quist, a sole trader with a 31 August year end, has transition profits from the change to the tax year basis in 2023/24. Which TWO statements about his transition profits are correct?",
      options: ["They are taxed as a separate line of income in each of 2023/24 to 2027/28", "They are taxed as savings income", "They count as income when his personal allowance taper is worked out", "They are not subject to class 4 NIC"],
      answer: [0, 2],
      wrong: {
        "1": "They are trading income, so non-savings income.",
        "3": "For 2025/26 to 2027/28 the profits charged to class 4 NIC include the transition profit."
      },
      why: "Transition profits are spread over five tax years, 2023/24 to 2027/28, as a separate line of non-savings income, so they affect the personal allowance.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-20", o: "b3a", type: "mc", marks: 2, diff: 1,
      stem: "Unless an election is made, transition profits are taxed in equal shares over ________. Which words correctly complete this sentence?",
      options: ["the three tax years 2023/24 to 2025/26", "the five tax years 2024/25 to 2028/29", "the five tax years 2023/24 to 2027/28", "the four tax years 2024/25 to 2027/28"],
      answer: 2,
      wrong: {
        "0": "The spread is five years, not three.",
        "1": "The spread starts in 2023/24, the transitional year itself.",
        "3": "2023/24 takes one of the five shares, so there are five years."
      },
      why: "Transition profits are spread equally over the five tax years starting with 2023/24: 2023/24 to 2027/28.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-21", o: "b3a", type: "mc", marks: 2, diff: 2,
      stem: "Eluned Parry has traded as a florist since 2012 with accounts to 30 April. Her transition profits arising from the change of basis total £30,000, and she has made no election to change how they are taxed. She continues to trade. After her 2025/26 tax return has been filed, how much of the £30,000 is still to be taxed in later tax years?",
      options: ["£18,000", "£6,000", "£24,000", "£12,000"],
      answer: 3,
      wrong: {
        "0": "This is the amount already taxed (2023/24, 2024/25 and 2025/26), not what remains.",
        "1": "This is one year's share; two years remain, 2026/27 and 2027/28.",
        "2": "This treats 2025/26 as the first year of the spread instead of the third."
      },
      why: "£6,000 a year is taxed in 2023/24, 2024/25 and 2025/26 (£18,000). £12,000 remains for 2026/27 and 2027/28.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-22", o: "b3a", type: "match", marks: 2, diff: 2,
      stem: "Florian Weiss tells his adviser what he believes about the transition profits of his sole trade; he has made no election about how they are taxed. Are his statements true or false?",
      rows: ["Transition profits are taxed at the dividend rates.", "Transition profits are ignored when my personal allowance is tapered.", "Transition profits escape class 4 NIC.", "All my transition profits were taxed in 2023/24."],
      cols: ["True", "False"],
      answer: [1, 1, 1, 1],
      why: "All four are false: transition profits are non-savings income, spread over 2023/24 to 2027/28; they count for the personal allowance taper and are included in the profits charged to class 4 NIC.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-23", o: "b3a", type: "num", marks: 2, diff: 2,
      stem: "Rosalind Fenwick left her job and started trading as a dog groomer on 1 September 2025. She made up her first accounts for the eight months to 30 April 2026, with a tax-adjusted trading profit of £44,000, and then to 30 April each year. Her profit for the year to 30 April 2027 is expected to be £81,000. What is her trading profit for 2025/26? Apportion to the nearest month and give your answer to the nearest £.",
      answer: { value: 38500, dp: 0, unit: "£" },
      steps: ["2025/26 runs from the start of trading, 1 September 2025, to 5 April 2026: 7 months.", "All 7 months fall in the first period of account, which is 8 months long.", "7/8 x £44,000 = £38,500."],
      why: "The first tax year taxes profits from the start of trading to 5 April, apportioned by months from the first period of account, whatever its length.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-24", o: "b3a", type: "num", marks: 2, diff: 3,
      stem: "Kasimir Lund started trading as a furniture restorer on 1 December 2025. His first accounts cover the ten months to 30 September 2026, with a tax-adjusted profit of £50,000; his profit for the year ended 30 September 2027 is £72,000. He has never had transition profits. What is his trading profit for 2026/27, his second tax year? Apportion to the nearest month and give your answer to the nearest £.",
      answer: { value: 66000, dp: 0, unit: "£" },
      steps: ["2026/27 runs from 6 April 2026 to 5 April 2027.", "April to September 2026: 6 of the 10 months of the first period: 6/10 x £50,000 = £30,000.", "October 2026 to March 2027: 6/12 x £72,000 = £36,000.", "Total = £30,000 + £36,000 = £66,000."],
      why: "Each tax year takes its own months from whichever periods of account they fall in, apportioned by the length of each period.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-25", o: "b3a", type: "num", marks: 2, diff: 3,
      stem: "Odette Marchal started trading on 1 February 2026 and made up her first accounts for the six months to 31 July 2026, with a tax-adjusted profit of £18,000. Her profit for the year ended 31 July 2027 is £48,000. She uses the accruals basis. What is her trading profit for 2026/27? Apportion to the nearest month and give your answer to the nearest £.",
      answer: { value: 44000, dp: 0, unit: "£" },
      steps: ["2026/27 runs from 6 April 2026 to 5 April 2027.", "April to July 2026: 4 of the 6 months of the first period: 4/6 x £18,000 = £12,000.", "August 2026 to March 2027: 8/12 x £48,000 = £32,000.", "Total = £12,000 + £32,000 = £44,000."],
      why: "The tax year basis apportions each period of account by months; the first two months (February and March 2026) were taxed in 2025/26.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-26", o: "b3a", type: "mc", marks: 2, diff: 2,
      stem: "Amara Dossou makes up accounts to 31 December. She wants to file her 2025/26 tax return on 20 January 2027, but the accounts for the year ended 31 December 2026, which supply three months of her 2025/26 profit, will not be finished until March 2027. What should she do?",
      options: ["Tax only the profits of the year to 31 December 2025 in 2025/26", "Use provisional figures and amend the return when final", "Leave January to March 2026 out of 2025/26 and tax those months in 2026/27", "File after the accounts are finished, as no late filing penalty applies"],
      answer: 1,
      wrong: {
        "0": "Taxing the accounts that end in the tax year was the old current year basis.",
        "2": "The tax year basis taxes the profits of 2025/26 in 2025/26; no months are moved.",
        "3": "The 31 January 2027 deadline still applies; late filing brings a penalty."
      },
      why: "Where later accounts are not ready, the return uses provisional (estimated) figures, which are amended when the final figures are known.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-27", o: "b3a", type: "mc", marks: 2, diff: 2,
      stem: "Lachlan Byrne files his 2025/26 tax return online on 14 December 2026, using a provisional figure for the profit of his year ending 31 October 2026, as those accounts are not finished. By what date may he amend the return to replace the provisional figure with the final one?",
      options: ["31 January 2028", "31 October 2027", "14 December 2027", "31 January 2027"],
      answer: 0,
      wrong: {
        "1": "31 October is the deadline for a paper return, not for amendments.",
        "2": "The 12 months run from the filing date of 31 January 2027, not from the day he filed.",
        "3": "This is the filing date itself."
      },
      why: "A return may be amended within 12 months of the filing date: for 2025/26, by 31 January 2028.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-17", o: "b3d", type: "num", marks: 2, diff: 3,
      stem: "Ingrid Solberg started trading as a mobile physiotherapist on 1 August 2025 and elected for the accruals basis. Her first accounts cover the eight months to 31 March 2026. On 1 August 2025 she bought a van for £21,000 and a car with CO2 emissions of 40 g/km for £18,000. She uses the car 75% for business. What are her capital allowances for the period ended 31 March 2026? Give your answer to the nearest £.",
      answer: { value: 22620, dp: 0, unit: "£" },
      steps: ["Van: annual investment allowance (limit £1,000,000 x 8/12, ample) = £21,000.", "Car (main pool rate, own column for private use): £18,000 x 18% x 8/12 = £2,160.", "Business share: £2,160 x 75% = £1,620.", "Total = £21,000 + £1,620 = £22,620."],
      why: "The van gets the AIA; the car gets no AIA, its WDA is scaled by 8/12 for the short period and then cut to the business share of the owner's use.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-18", o: "b3d", type: "mc", marks: 2, diff: 3,
      stem: "Sven Ekdahl started trading on 1 April 2025 and made up his first accounts for the nine months to 31 December 2025, using the accruals basis. On 1 April 2025 he bought a car with CO2 emissions of 70 g/km for £24,000, which he uses 60% for business. What capital allowance can he claim on the car for the period ended 31 December 2025?",
      options: ["£864", "£648", "£1,080", "£1,944"],
      answer: 1,
      wrong: {
        "0": "This leaves out the 9/12 scaling for the short period: £24,000 x 6% x 60%.",
        "2": "This leaves out the restriction for Sven's 40% private use.",
        "3": "This uses the 18% main pool rate; a car over 50 g/km gets 6%."
      },
      why: "£24,000 x 6% (special rate, over 50 g/km) x 9/12 = £1,080; business share 60% = £648.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-19", o: "b3d", type: "num", marks: 2, diff: 3,
      stem: "Teodora Vlad started a manufacturing trade on 1 October 2025 and made up her first accounts, on the accruals basis, for the six months to 31 March 2026. In November 2025 she bought machinery for £600,000. She bought no other plant and no cars. What are her total capital allowances for the period? Give your answer to the nearest £.",
      answer: { value: 509000, dp: 0, unit: "£" },
      steps: ["AIA limit for a 6-month period = £1,000,000 x 6/12 = £500,000.", "Excess to the main pool = £600,000 - £500,000 = £100,000.", "WDA = £100,000 x 18% x 6/12 = £9,000.", "Total = £500,000 + £9,000 = £509,000."],
      why: "Both the AIA limit and the WDA are scaled for a period shorter than 12 months.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-20", o: "b3d", type: "mc", marks: 2, diff: 2,
      stem: "Jodie Amankwah's accounts for the year ended 31 March 2026 show repairs and renewals of £14,600. This includes £6,000 for moveable partitions installed to divide her new office into rooms; the rest is for redecoration and repairs to existing assets. How should the £6,000 be treated in working out her tax-adjusted trading profit, on the accruals basis?",
      options: ["Added back, then given capital allowances as plant", "Allowed as a repair, so no adjustment is needed", "Added back and given structures and buildings allowance", "Added back, with no allowance, as part of the building"],
      answer: 0,
      wrong: {
        "1": "New partitions are capital spending, not a repair of an existing asset.",
        "2": "Moveable partitions are plant, not a structure.",
        "3": "Moveable partitions are apparatus with which the business is carried on, so plant, not the setting."
      },
      why: "Capital spending inside an expense line is added back; moveable partitions are plant, so they qualify for the AIA.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-21", o: "b3d", type: "match", marks: 2, diff: 1,
      stem: "Miriam Okafor, a sole trader on the accruals basis, bought these items for her business in 2025/26. For each, does it qualify for capital allowances on plant and machinery?",
      rows: ["Moveable partitions for her office", "A delivery van", "A car she uses 30% privately", "Computer equipment"],
      cols: ["Yes", "No"],
      answer: [0, 0, 0, 0],
      why: "All four qualify: partitions, vans and computers are plant; a car with private use by the owner qualifies too, with only the business share claimed.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-b3-01", area: "b", o: ["b3a", "b3c", "b3d", "b3e"],
      scenario: "Wenna Craske began trading as a furniture restorer on 1 July 2025 and has elected to use the accruals basis. Her first accounts cover the 9 months to 31 March 2026 and show a net profit of £41,300. Before trading began she paid £1,400 for market research in January 2025, which is not in the accounts. She also bought the assets below for the business; the workshop was built for her and brought into use on 1 July 2025.",
      table: {
        caption: "Wenna Craske: accounts items and purchases, 9 months to 31 March 2026",
        head: ["Item", "Amount (£)"],
        rows: [
          ["Depreciation charged in the accounts", "3,200"],
          ["Entertaining customers, charged in the accounts", "650"],
          ["Restored chair taken for her own use, no entry made: selling price", "900"],
          ["Machinery bought 1 July 2025", "14,000"],
          ["Car bought 1 July 2025, CO2 95 g/km, 40% private use", "15,000"],
          ["Workshop construction cost, excluding land", "60,000"]
        ]
      },
      items: [
        {
          id: "mtq-b3-01-1", type: "num", marks: 2, diff: 2,
          stem: "What is Wenna's tax-adjusted trading profit before capital allowances and structures and buildings allowance for the 9 months to 31 March 2026? Give your answer to the nearest £.",
          answer: { value: 44650, dp: 0, unit: "£" },
          steps: [
            "Start: £41,300.",
            "Add back depreciation £3,200 and customer entertaining £650.",
            "Add the selling price of the chair taken: £900.",
            "Deduct the pre-trading market research (within 7 years, treated as incurred on 1 July 2025): £1,400.",
            "£41,300 + £3,200 + £650 + £900 - £1,400 = £44,650."
          ],
          why: "Disallowed costs are added back, goods taken are treated as sold at selling price, and allowable pre-trading costs are deducted.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b3-01-2", type: "num", marks: 2, diff: 3,
          stem: "What are Wenna's capital allowances on plant and machinery (the machinery and the car) for the 9 months to 31 March 2026? Give your answer to the nearest £.",
          answer: { value: 14405, dp: 0, unit: "£" },
          steps: [
            "Machinery: AIA £14,000 (the AIA limit for 9 months, £750,000, is not reached).",
            "Car: over 50 g/km, so 6%, scaled for 9 months: £15,000 x 6% x 9/12 = £675.",
            "Business share of the car's allowance: 60% x £675 = £405.",
            "Total = £14,000 + £405 = £14,405."
          ],
          why: "Cars get no AIA; a car over 50 g/km gets a 6% WDA, scaled for a short period and restricted to the owner's business use.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b3-01-3", type: "mc", marks: 2, diff: 2,
          stem: "What structures and buildings allowance can Wenna claim on the workshop for the 9 months to 31 March 2026?",
          options: ["£1,800", "£2,700", "£1,350", "£450"],
          answer: 2,
          wrong: { 0: "This is a full year's allowance; the period is 9 months.", 1: "This uses 6% scaled for 9 months; SBA is 3%.", 3: "This counts only 3 months; the workshop was in use for 9." },
          why: "SBA = £60,000 x 3% x 9/12 = £1,350, from the date the workshop was brought into use.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b3-01-4", type: "mc", marks: 2, diff: 2,
          stem: "Suppose instead that Wenna had made up her first accounts for the 12 months to 30 June 2026, with a tax-adjusted profit after allowances of £64,000. What trading profit would be taxed in 2025/26?",
          options: ["£64,000", "£48,000", "£16,000", "£42,667"],
          answer: 1,
          wrong: { 0: "Only the part of the period falling in 2025/26 is taxed then.", 2: "This is the part of the period falling in 2026/27 (April to June 2026).", 3: "This counts 8 months; July 2025 to March 2026 is 9 months." },
          why: "Her first tax year, 2025/26, covers 1 July 2025 to 5 April 2026: 9/12 x £64,000 = £48,000.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b3-01-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Wenna's position true or false?",
          rows: [
            "The market research cost is treated as incurred on 1 July 2025.",
            "If she had not elected for the accruals basis, the cash basis would have applied.",
            "Her car qualifies for the annual investment allowance.",
            "Her capital allowances on the car are restricted to her business use."
          ],
          cols: ["True", "False"],
          answer: [0, 0, 1, 0],
          why: "Pre-trading costs are treated as incurred on the first day of trading. The cash basis is the default unless the accruals basis is elected. Cars never get AIA, and the owner's private use restricts allowances.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-b3-02", area: "b", o: ["b3f", "b3g", "b3h"],
      scenario: "Dagny Royle and Emeric Shaw have been in partnership for many years, making up accounts to 31 March. Until 30 September 2025, Dagny received a salary of £12,000 a year and the rest of the profit was shared equally. Fion Cartwright joined the partnership on 1 October 2025; from then there are no salaries, and profits are shared 2:2:1 between Dagny, Emeric and Fion. The partnership's tax-adjusted trading profit for the year ended 31 March 2026 is £96,000, arising evenly through the year. The partners are thinking of turning the business into a limited liability partnership (LLP) next year.",
      items: [
        {
          id: "mtq-b3-02-1", type: "num", marks: 2, diff: 2,
          stem: "What is Dagny's share of the partnership's trading profit for 2025/26? Give your answer to the nearest £.",
          answer: { value: 46200, dp: 0, unit: "£" },
          steps: [
            "April to September 2025: profit 6/12 x £96,000 = £48,000. Dagny's salary 6/12 x £12,000 = £6,000; the rest, £42,000, shared equally: £21,000 each. Dagny £27,000.",
            "October 2025 to March 2026: profit £48,000 shared 2:2:1. Dagny 2/5 = £19,200.",
            "Dagny's total = £27,000 + £19,200 = £46,200."
          ],
          why: "The profit is time-apportioned at the change in the agreement; each part is shared under the terms then in force, salary first.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b3-02-2", type: "mc", marks: 2, diff: 2,
          stem: "What is Fion's share of the partnership's trading profit for 2025/26?",
          options: ["£19,200", "£9,600", "£32,000", "£4,800"],
          answer: 1,
          wrong: { 0: "This gives her one fifth of the whole year's profit; she joined halfway through.", 2: "This gives her one third of the whole year's profit.", 3: "This gives her one tenth of the second half; her ratio is 1 in 5." },
          why: "Fion shares only in the profit from 1 October 2025: £48,000 x 1/5 = £9,600.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b3-02-3", type: "mc", marks: 2, diff: 3,
          stem: "Suppose the partnership makes a trading loss in 2026/27. Which relief would be available for Fion's share but not for Dagny's?",
          options: [
            "Relief against total income of 2026/27 and 2025/26",
            "Carry forward against later profits of the trade",
            "Early years loss relief, back three tax years",
            "Terminal loss relief"
          ],
          answer: 2,
          wrong: { 0: "Every partner can claim against total income of the loss year and the year before.", 1: "Every partner can carry forward their share of a loss.", 3: "Terminal loss relief needs the partner to cease trading." },
          why: "2026/27 is Fion's second tax year as a partner, within her first four, so she can carry her share back three years; for Dagny, a partner for many years, the trade is not new.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b3-02-4", type: "mc", marks: 2, diff: 2,
          stem: "Emeric expects a share of a future trading loss of £80,000 in a year when his only other income is £120,000 of rental income and he has no trading profit. What is the most of the loss he can set against his total income of that year?",
          options: ["£30,000", "£80,000", "£50,000", "£60,000"],
          answer: 2,
          wrong: { 0: "This is 25% of £120,000; the cap is the higher of that and £50,000.", 1: "The cap limits relief against income other than profits of the same trade.", 3: "This takes half of his other income; the cap uses 25%, or £50,000 if higher." },
          why: "Cap = higher of £50,000 and 25% x £120,000 (£30,000) = £50,000. The other £30,000 could be carried forward.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b3-02-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about the partnership true or false?",
          rows: [
            "Emeric's share of the partnership's trading profit for 2025/26 is £40,200.",
            "Because Fion joined, Dagny and Emeric start the opening-year rules again for 2025/26.",
            "If the business became an LLP, the LLP itself would be liable to income tax on its profit.",
            "Fion's share of the profit is taxed as her trading income, not as employment income."
          ],
          cols: ["True", "False"],
          answer: [0, 1, 1, 0],
          why: "Emeric: £21,000 (half of £42,000 for April to September) + 2/5 x £48,000 (£19,200) = £40,200. Only the joiner starts a new trade for tax; the others carry on. An LLP, like a partnership, is transparent: each member is taxed on their own share as trading income.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: [
    {
      id: "cr-b3-01", area: "b", o: ["b3c", "b3d"],
      scenario: "Perrin Haddow has run a joinery business for many years as a sole trader, making up accounts to 31 March. He has elected to use the accruals basis. His statement of profit or loss for the year ended 31 March 2026 shows a net profit of £68,450, after the items in the first table. Notes: (1) Motor expenses are £8,400, of which £6,000 is for Perrin's own car, which he uses 30% privately, and £2,400 for the delivery van, used only for business. (2) Wages include £24,000 drawn by Perrin as his own salary. (3) Entertaining is £1,900 for customers and £1,100 for the staff party. (4) Gifts are 60 diaries carrying the business's logo at £22 each and food hampers for customers costing £840 in total. (5) Legal fees are £600 for collecting trade debts and £2,200 for buying a new workshop. (6) Repairs are £3,100 for repairing the existing roof and £9,500 for building an extension. (7) Perrin took a cabinet from stock for his home; it cost £1,400 and would sell for £2,000. No entry was made in the accounts. (8) Other income credited in the accounts is a profit of £1,500 on selling a machine and bank interest of £300. Capital allowances: at 1 April 2025 the main pool was £21,400 and Perrin's car (CO2 110 g/km, bought new in May 2022, 30% private use) had a tax written down value of £16,200. In the year Perrin bought machinery for £26,000 and a van for £18,500, and a car with CO2 emissions of 40 g/km for £14,000 for an employee, who uses it privately at weekends. He sold a machine for £4,000 (original cost £9,000). Perrin's only other income for 2025/26 is dividends of £4,000 and the bank interest. He makes no pension contributions or gift aid donations.",
      table: {
        caption: "Perrin Haddow: expenses charged in the accounts, year ended 31 March 2026",
        head: ["Item", "£"],
        rows: [
          ["Depreciation", "14,600"],
          ["Motor expenses (note 1)", "8,400"],
          ["Wages and salaries (note 2)", "71,000"],
          ["Entertaining (note 3)", "3,000"],
          ["Gifts to customers (note 4)", "2,160"],
          ["Legal fees (note 5)", "2,800"],
          ["Repairs (note 6)", "12,600"],
          ["Parking fine incurred by Perrin on a business trip", "120"],
          ["Interest on a business bank loan", "2,400"]
        ]
      },
      items: [
        {
          id: "cr-b3-01-1", type: "fill", marks: 6, diff: 2, unit: "£",
          stem: "Complete Perrin's tax-adjusted trading profit before capital allowances for the year ended 31 March 2026. Enter the amount to add or deduct for each item, or 0 if no adjustment is needed; each line's label says which way it goes.",
          lines: [
            { t: "Net profit per accounts", v: 68450 },
            { t: "Add: depreciation", gap: { value: 14600, dp: 0 } },
            { t: "Add: motor expenses", gap: { value: 1800, dp: 0 } },
            { t: "Add: wages and salaries", gap: { value: 24000, dp: 0 } },
            { t: "Add: entertaining", gap: { value: 1900, dp: 0 } },
            { t: "Add: gifts to customers", gap: { value: 840, dp: 0 } },
            { t: "Add: legal fees", gap: { value: 2200, dp: 0 } },
            { t: "Add: repairs", gap: { value: 9500, dp: 0 } },
            { t: "Add: parking fine", gap: { value: 120, dp: 0 } },
            { t: "Add: interest on the business loan", gap: { value: 0, dp: 0 } },
            { t: "Add: cabinet taken for own use", gap: { value: 2000, dp: 0 } },
            { t: "Deduct: profit on sale of machine", gap: { value: 1500, dp: 0 } },
            { t: "Deduct: bank interest", gap: { value: 300, dp: 0 } },
            { t: "Tax-adjusted profit before capital allowances", gap: { value: 123610, dp: 0 }, total: true }
          ],
          steps: [
            "Depreciation is never allowable: add £14,600.",
            "Private share of Perrin's car costs: 30% x £6,000 = £1,800. The van is wholly for business.",
            "Perrin's own salary is drawings: add £24,000.",
            "Customer entertaining is disallowed (£1,900); the staff party is allowed.",
            "Diaries carrying a logo at £22 (not over £50, not food) are allowed; food hampers are not: add £840.",
            "Debt collection fees are allowed; fees for buying a workshop are capital: add £2,200.",
            "The roof repair is allowed; the extension is capital: add £9,500.",
            "A fine on the owner is not allowable: add £120. Loan interest for the business is allowable: 0.",
            "Goods taken: add the selling price, £2,000.",
            "Deduct the profit on sale (dealt with by capital allowances) £1,500 and bank interest (savings income) £300.",
            "£68,450 + £14,600 + £1,800 + £24,000 + £1,900 + £840 + £2,200 + £9,500 + £120 + £2,000 - £1,500 - £300 = £123,610."
          ],
          why: "Costs not wholly and exclusively for the trade, and capital costs, are added back; non-trading income is deducted; goods taken for own use are treated as sold at selling price.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-b3-01-2", type: "fill", marks: 5, diff: 2, unit: "£",
          stem: "Complete Perrin's capital allowances for the year ended 31 March 2026. Show each figure to the nearest £, rounding (not truncating) any pence.",
          lines: [
            { t: "Annual investment allowance", gap: { value: 44500, dp: 0 } },
            { t: "Main pool: writing down allowance", gap: { value: 5652, dp: 0 } },
            { t: "Main pool: tax written down value carried forward", gap: { value: 25748, dp: 0 } },
            { t: "Perrin's car: allowance claimed (business share)", gap: { value: 680, dp: 0 } },
            { t: "Total capital allowances", gap: { value: 50832, dp: 0 }, total: true }
          ],
          steps: [
            "AIA: machinery £26,000 + van £18,500 = £44,500 (the limit of £1,000,000 is not reached). The employee's car cannot have AIA.",
            "Main pool: £21,400 + employee's car (40 g/km) £14,000 - disposal £4,000 (lower of proceeds and cost) = £31,400.",
            "WDA at 18%: £31,400 x 18% = £5,652; carried forward £31,400 - £5,652 = £25,748. The employee's private use does not restrict it.",
            "Perrin's car (over 50 g/km): £16,200 x 6% = £972; business share 70% = £680.40, so £680.",
            "Total = £44,500 + £5,652 + £680 = £50,832."
          ],
          why: "Plant other than cars gets the AIA; cars go to pools by CO2; only the owner's private use restricts allowances; disposals deduct the lower of proceeds and cost.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-b3-01-3", type: "fill", marks: 4, diff: 2, unit: "£",
          stem: "For this task only, assume that Perrin's trading profit for 2025/26, after capital allowances, is £68,000 (a figure chosen for this task, not the result of tasks 1 and 2). Complete his income tax liability for 2025/26. Show each figure to the nearest £, rounding (not truncating) any pence.",
          lines: [
            { t: "Trading profit", v: 68000 },
            { t: "Bank interest", v: 300 },
            { t: "Dividends", v: 4000 },
            { t: "Taxable income, after the personal allowance", gap: { value: 59730, dp: 0 }, total: true },
            { t: "Tax on non-savings income (basic and higher rate)", gap: { value: 14632, dp: 0 } },
            { t: "Tax on savings income", gap: { value: 0, dp: 0 } },
            { t: "Tax on dividend income", gap: { value: 1181, dp: 0 } },
            { t: "Income tax liability", gap: { value: 15813, dp: 0 }, total: true }
          ],
          steps: [
            "Total income = £68,000 + £300 + £4,000 = £72,300; under £100,000, so the full personal allowance of £12,570. Taxable income = £59,730.",
            "Non-savings: £68,000 - £12,570 = £55,430. £37,700 x 20% = £7,540; £17,730 x 40% = £7,092; total £14,632.",
            "Savings: £300, within the £500 savings nil rate band of a higher rate taxpayer: £0.",
            "Dividends: £500 at 0%; £3,500 x 33.75% = £1,181.25, so £1,181.",
            "Liability = £14,632 + £0 + £1,181 = £15,813."
          ],
          why: "The personal allowance is set against non-savings income first; savings and dividends sit on top, with their nil rate bands taxed at 0% but still using the bands.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "cr-b3-02", area: "b", o: ["b3a", "b3c", "b3d", "b5a", "b5d"],
      scenario: "Delphine Arkwright, who is single and has always lived in the UK, left her job as a planner with Morland Homes Ltd on 31 August 2025. Her salary from 6 April to 31 August 2025 was £22,000, taxed under PAYE. On 1 September 2025 she started trading as a self-employed garden designer, and she has elected to use the accruals basis. She made up her first accounts for the eight months to 30 April 2026 and will make them up to 30 April each year; her tax-adjusted trading profit for the year ending 30 April 2027 is forecast at £75,000. Her statement of profit or loss for the first period is in the table. The motor expenses are for her own car, which she uses 25% privately; the repairs and renewals include £2,400 for moveable partitions to divide her new studio; the entertaining was for clients; and the rent and other expenses are all allowable. In July 2025, before she started trading, she paid £1,200 for advertising, which is not included in the accounts. On 1 September 2025 she bought a van for £16,500 and a car with CO2 emissions of 45 g/km for £20,000. In 2025/26 Delphine also received building society interest of £1,600 and interest of £300 on a cash ISA, and she paid £1,000 (the amount paid) to a charity under gift aid. She has no other income and makes no pension contributions.",
      table: {
        caption: "Delphine Arkwright: statement of profit or loss, eight months to 30 April 2026",
        head: ["Item", "£"],
        rows: [
          ["Revenue", "92,400"],
          ["Assistant's wages", "(18,600)"],
          ["Motor expenses", "(4,800)"],
          ["Depreciation", "(3,100)"],
          ["Repairs and renewals", "(5,300)"],
          ["Entertaining clients", "(650)"],
          ["Rent and other expenses", "(9,150)"],
          ["Net profit", "50,800"]
        ]
      },
      items: [
        {
          id: "cr-b3-02-1", type: "fill", marks: 7, diff: 2,
          unit: "£",
          stem: "Calculate Delphine's tax-adjusted trading profit for the eight-month period ended 30 April 2026. Start with the net profit, enter each adjustment as a positive figure under its heading, and enter 0 for any item that needs no adjustment.",
          lines: [
            { t: "Net profit per accounts", v: 50800 },
            { t: "Add back", head: true },
            {
              t: "Assistant's wages",
              gap: { value: 0, dp: 0 }
            },
            {
              t: "Motor expenses",
              gap: { value: 1200, dp: 0 }
            },
            {
              t: "Depreciation",
              gap: { value: 3100, dp: 0 }
            },
            {
              t: "Repairs and renewals",
              gap: { value: 2400, dp: 0 }
            },
            {
              t: "Entertaining clients",
              gap: { value: 650, dp: 0 }
            },
            {
              t: "Rent and other expenses",
              gap: { value: 0, dp: 0 }
            },
            { t: "Deduct", head: true },
            {
              t: "Pre-trading advertising",
              gap: { value: 1200, dp: 0 }
            },
            {
              t: "Annual investment allowance",
              gap: { value: 18900, dp: 0 }
            },
            {
              t: "Writing down allowance on the car (business share)",
              gap: { value: 1800, dp: 0 }
            },
            {
              t: "Tax-adjusted trading profit",
              gap: { value: 36250, dp: 0 },
              total: true
            }
          ],
          steps: ["Wages and rent are allowable: 0. Motor expenses: 25% private, £4,800 x 25% = £1,200 added back.", "Depreciation £3,100 added back. The moveable partitions are capital (plant): £2,400 added back. Client entertaining £650 added back.", "Net profit plus additions = £50,800 + £1,200 + £3,100 + £2,400 + £650 = £58,150.", "Pre-trading advertising (within seven years before trade started) is treated as paid on 1 September 2025: deduct £1,200, giving £56,950.", "AIA (limit £1,000,000 x 8/12, ample): van £16,500 + partitions £2,400 = £18,900. The car gets no AIA.", "Car (own column, 18% for 1-50 g/km): £20,000 x 18% x 8/12 = £2,400; business share 75% = £1,800.", "Tax-adjusted trading profit = £56,950 - £18,900 - £1,800 = £36,250."],
          why: "Private use, depreciation, capital spending and client entertaining are added back; pre-trading costs are deducted as if paid on the first day; the car's allowance is scaled for the 8-month period and for private use.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-b3-02-2", type: "fill", marks: 3, diff: 3,
          unit: "£",
          stem: "For this task only, take Delphine's tax-adjusted trading profit for the eight months to 30 April 2026 as £48,000; the forecast for the year ending 30 April 2027 is £75,000. Calculate her trading profits taxable in 2025/26 and 2026/27.",
          lines: [
            {
              t: "2025/26: 1 September 2025 to 5 April 2026",
              gap: { value: 42000, dp: 0 }
            },
            { t: "2026/27", head: true },
            {
              t: "From the period ended 30 April 2026",
              gap: { value: 6000, dp: 0 }
            },
            {
              t: "From the year ending 30 April 2027",
              gap: { value: 68750, dp: 0 }
            },
            {
              t: "Trading profit for 2026/27",
              gap: { value: 74750, dp: 0 },
              total: true
            }
          ],
          steps: ["2025/26: September 2025 to March 2026 is 7 of the 8 months of the first period: 7/8 x £48,000 = £42,000.", "2026/27: April 2026 is the last month of the first period: 1/8 x £48,000 = £6,000.", "May 2026 to March 2027 is 11 months of the year to 30 April 2027: 11/12 x £75,000 = £68,750.", "2026/27 total = £6,000 + £68,750 = £74,750."],
          why: "Under the tax year basis each tax year takes its own months from the periods of account they fall in, apportioned by each period's length.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-b3-02-3", type: "fill", marks: 5, diff: 2,
          unit: "£",
          stem: "For this task only, take Delphine's trading profit for 2025/26 as £42,000. Calculate her income tax liability for 2025/26.",
          lines: [
            { t: "Employment income", v: 22000 },
            { t: "Trading profit", v: 42000 },
            {
              t: "Savings income",
              gap: { value: 1600, dp: 0 }
            },
            {
              t: "Net income",
              gap: { value: 65600, dp: 0 },
              total: true
            },
            {
              t: "Personal allowance",
              gap: { value: 12570, dp: 0 }
            },
            {
              t: "Taxable income",
              gap: { value: 53030, dp: 0 },
              total: true
            },
            { t: "Income tax", head: true },
            {
              t: "Non-savings income at 20%",
              gap: { value: 7790, dp: 0 }
            },
            {
              t: "Non-savings income at 40%",
              gap: { value: 4992, dp: 0 }
            },
            {
              t: "Savings income at 40%",
              gap: { value: 440, dp: 0 }
            },
            {
              t: "Income tax liability",
              gap: { value: 13222, dp: 0 },
              total: true
            }
          ],
          steps: ["Savings income: building society interest £1,600; the ISA interest is exempt.", "Net income = £22,000 + £42,000 + £1,600 = £65,600; full personal allowance £12,570; taxable income £53,030 (non-savings £51,430).", "Gift aid: gross £1,000 x 100/80 = £1,250 extends the basic rate band to £38,950.", "£38,950 x 20% = £7,790; (£51,430 - £38,950) = £12,480 x 40% = £4,992.", "Higher rate taxpayer: £500 of savings at 0%; £1,100 x 40% = £440.", "Liability = £7,790 + £4,992 + £440 = £13,222."],
          why: "Gift aid is relieved by extending the basic rate band by the gross donation, not by a deduction; a higher rate taxpayer has a £500 savings nil rate band.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
