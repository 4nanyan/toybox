// ACCA FA part D5: Depreciation. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FA_DATA = window.ACCA_FA_DATA || {}).d5 = {
  lessons: {
    d5a: {
      cap: "Why depreciate",
      tldr: "Depreciation spreads cost less residual value over the years that use an asset, in the pattern its benefits are used up.",
      icon: "cycle",
      points: [
        { h: "What it is", t: "**Depreciation** is the systematic allocation of an asset's **depreciable amount** (cost less residual value) over its **useful life**. It is an expense of each period that uses the asset." },
        { h: "Why: accruals", t: "An asset bought for several years helps earn income in each of them. Under the **accruals concept** part of its cost is matched against the income of each year, not charged all at once." },
        { h: "What it is not", t: "Depreciation is **not a valuation**: the carrying amount is not what the asset would sell for. It does **not set aside cash** to replace the asset either: no money moves when it is charged." },
        { h: "What is depreciated", t: "Every non-current asset with a **limited useful life**: buildings, plant, vehicles, fixtures, computers. **Freehold land** normally has an unlimited life and is not depreciated. Inventory is never depreciated." },
        { h: "When it starts", t: "Depreciation starts when the asset is **available for use**, and continues even if its market value rises. Questions state the policy for part years: monthly (time-apportioned) or a full year in the year bought." },
        { h: "Straight-line", t: "The **same charge each full year**. It suits assets whose benefits are used up **evenly** over their life: buildings, fixtures and fittings, a machine used at a steady rate." },
        { h: "Reducing balance", t: "A fixed percentage of the **carrying amount**, so the charge **falls each year**. It suits assets that give **more benefit early** or lose value fast: vehicles, computers. Falling depreciation also offsets rising repair costs." },
        { h: "Review each year", t: "Useful life, residual value and method are estimates, **reviewed at least at each year end**. The method chosen must reflect the pattern in which the asset's benefits are consumed, and is applied consistently." }
      ],
      visual: {
        kind: "compare", title: "Two depreciation methods",
        cols: ["Straight-line", "Reducing balance"],
        rows: [
          { h: "Charge each year", cells: ["The same every full year", "Falls every year"] },
          { h: "Based on", cells: ["Cost less residual value", "Carrying amount at the start of the year"] },
          { h: "Residual value", cells: ["Deducted before dividing by life", "Built into the rate, never deducted"] },
          { h: "Benefit pattern", cells: ["Used up evenly", "Used up mostly in early years"] },
          { h: "Typical assets", cells: ["Buildings, fixtures, steady-use machines", "Vehicles, computers"] }
        ]
      },
      terms: [
        { t: "Depreciation", d: "The systematic allocation of an asset's depreciable amount over its useful life." },
        { t: "Depreciable amount", d: "The cost (or revalued amount) of an asset less its residual value." },
        { t: "Residual value", d: "The net amount the business expects to get for the asset at the end of its useful life, after disposal costs." },
        { t: "Useful life", d: "The period over which the business expects to use the asset." },
        { t: "Carrying amount", d: "Cost (or revalued amount) less accumulated depreciation: the figure shown in the statement of financial position." },
        { t: "Accumulated depreciation", d: "The total depreciation charged on an asset since it was bought (or last revalued)." }
      ],
      example: {
        scenario: "Wexcombe Couriers buys a delivery van that will do most of its work in its first two years, a set of shop shelving that will be used evenly for ten years, and the plot of land its depot stands on.",
        steps: [
          "Van: most benefit early, and repairs will rise with age, so reducing balance fits.",
          "Shelving: benefit used evenly, so straight-line fits.",
          "Land: unlimited useful life, so it is not depreciated.",
          "Each method is then used consistently and reviewed at every year end."
        ],
        answer: "Reducing balance for the van, straight-line for the shelving, no depreciation for the land."
      },
      traps: [
        { wrong: "Depreciation builds a fund to replace the asset.", right: "It is a book entry: no cash is set aside or paid." },
        { wrong: "The carrying amount is what the asset is worth.", right: "It is the cost not yet charged, not a market value." },
        { wrong: "No depreciation is needed when market value rises.", right: "The asset is still used up, so depreciation is charged." },
        { wrong: "Land and buildings are depreciated together.", right: "Freehold land is normally not depreciated; only the building is." }
      ],
      check: {
        q: "Which accounting concept is the main reason for charging depreciation?",
        options: ["Accruals", "Business entity", "Materiality"],
        answer: 0,
        why: "Depreciation matches part of an asset's cost against the income of each period that uses it, which is the accruals concept."
      }
    },
    d5b: {
      cap: "Calculating the charge",
      tldr: "Straight-line divides cost less residual value by the useful life; reducing balance takes a rate of the opening carrying amount.",
      icon: "coins",
      points: [
        { h: "Straight-line formula", t: "Yearly charge = (**cost - residual value**) ÷ **useful life in years**. A rate given as a % of cost (say 20%) means the same: cost x 20% each year, with no residual value." },
        { h: "Reducing balance formula", t: "Yearly charge = **rate x carrying amount at the start of the year** (cost less accumulated depreciation brought forward). Residual value is never deducted: the rate is set so that it is reached." },
        { h: "Charge falls under reducing balance", t: "As the carrying amount falls, so does the charge: at 25% a $16,000 asset is charged $4,000, then $3,000, then $2,250. The carrying amount never reaches nil." },
        { h: "Part years: monthly", t: "With a **monthly (time-apportioned)** policy, the first year's charge is the full-year charge x months owned ÷ 12. An asset bought on 1 April in a December year end is owned 9 months." },
        { h: "Part years: full year", t: "Some businesses charge a **full year in the year of purchase** and none in the year of disposal. Read the policy in the question and apply it exactly." },
        { h: "Carrying amount", t: "Carrying amount = cost - accumulated depreciation. Accumulated depreciation is the sum of every year's charge so far." }
      ],
      visual: {
        kind: "chart", type: "line", title: "Carrying amount of a $40,000 asset", x: "Year end", y: "Carrying amount ($)",
        series: [
          { label: "Straight-line, 5 years, nil residual", points: [[0, 40000], [1, 32000], [2, 24000], [3, 16000], [4, 8000], [5, 0]] },
          { label: "Reducing balance at 30%", points: [[0, 40000], [1, 28000], [2, 19600], [3, 13720], [4, 9604], [5, 6723]] }
        ],
        note: "Straight-line falls by $8,000 every year; reducing balance falls fastest at first and never reaches nil."
      },
      terms: [
        { t: "Straight-line method", d: "Depreciation of the same amount each full year: depreciable amount divided by useful life." },
        { t: "Reducing balance method", d: "Depreciation at a fixed percentage of the carrying amount at the start of each year." },
        { t: "Time-apportioned charge", d: "A charge for part of a year, in proportion to the months the asset was owned." },
        { t: "Accumulated depreciation", d: "The sum of all the depreciation charged on an asset to date." }
      ],
      example: {
        scenario: "Hollins Print buys a press for $50,000 on 1 January 20X1. Calculate the charges for the first three years (a) straight-line over 4 years with a residual value of $10,000, and (b) reducing balance at 30%.",
        steps: [
          "(a) Depreciable amount = $50,000 - $10,000 = $40,000.",
          "(a) Yearly charge = $40,000 ÷ 4 = $10,000 in each of 20X1, 20X2 and 20X3.",
          "(a) Carrying amount at 31 December 20X3 = $50,000 - $30,000 = $20,000.",
          "(b) 20X1: 30% x $50,000 = $15,000; carrying amount $35,000.",
          "(b) 20X2: 30% x $35,000 = $10,500; carrying amount $24,500.",
          "(b) 20X3: 30% x $24,500 = $7,350; carrying amount $17,150."
        ],
        answer: "Straight-line charges $10,000 a year; reducing balance charges $15,000, $10,500 and $7,350."
      },
      traps: [
        { wrong: "Reducing balance applies the rate to cost.", right: "Apply it to the carrying amount at the start of each year." },
        { wrong: "Deduct residual value under reducing balance.", right: "Residual value is deducted only under straight-line." },
        { wrong: "Charge a full year on an asset bought mid-year.", right: "Only if the policy says so; a monthly policy time-apportions it." },
        { wrong: "Add residual value to cost.", right: "Residual value is recovered at the end, so it is deducted." }
      ],
      check: {
        q: "A machine costs $30,000, has a residual value of $6,000 and a useful life of 4 years. What is the straight-line charge each year?",
        options: ["$7,500", "$6,000", "$9,000"],
        answer: 1,
        why: "($30,000 - $6,000) ÷ 4 = $6,000. Dividing cost alone gives $7,500, which leaves out the residual value."
      }
    },
    d5c: {
      cap: "Recording depreciation",
      tldr: "Dr Depreciation expense, Cr Accumulated depreciation; the asset is then shown at cost less accumulated depreciation.",
      icon: "book",
      points: [
        { h: "The journal", t: "Each year: **Dr Depreciation expense, Cr Accumulated depreciation**. The cost account is not touched, and no cash moves." },
        { h: "Two accounts per class", t: "Each class of asset has a **cost** account (debit balance) and an **accumulated depreciation** account (credit balance). Together they give the carrying amount." },
        { h: "Expense account", t: "The depreciation expense account is closed to **profit or loss** at the year end, so it starts each year at nil. The charge reduces profit for the year." },
        { h: "Accumulated depreciation", t: "A **credit balance carried down** year after year, growing by each charge. When an asset is sold its accumulated depreciation is moved to the disposal account (D4)." },
        { h: "In the statements", t: "**Statement of profit or loss**: the year's depreciation charge, as an expense. **Statement of financial position**: non-current assets at cost less accumulated depreciation = **carrying amount**." },
        { h: "Effects", t: "Recording depreciation lowers **profit** and **net assets** by the same amount. Leaving it out overstates both. Cash and liabilities are unaffected." },
        { h: "Finding the charge", t: "With no disposals, the year's charge = closing - opening accumulated depreciation. Add back accumulated depreciation removed on assets sold during the year." }
      ],
      visual: {
        kind: "compare", title: "Accumulated depreciation account (plant)",
        cols: ["Debit", "Credit"],
        rows: [
          { h: "1 Jan", cells: ["-", "Balance b/d $40,000"] },
          { h: "During year", cells: ["Disposal account $6,000", "-"] },
          { h: "31 Dec", cells: ["-", "Depreciation expense $12,000"] },
          { h: "31 Dec", cells: ["Balance c/d $46,000", "-"] },
          { h: "Totals", cells: ["$52,000", "$52,000"] }
        ]
      },
      terms: [
        { t: "Depreciation expense", d: "The ledger account for the year's depreciation charge, closed to profit or loss at the year end." },
        { t: "Accumulated depreciation account", d: "A ledger account with a credit balance, deducted from cost to show the carrying amount." },
        { t: "Carrying amount", d: "Cost less accumulated depreciation, as shown in the statement of financial position." },
        { t: "Disposal account", d: "The account that collects the cost, accumulated depreciation and proceeds of an asset sold (D4)." }
      ],
      example: {
        scenario: "Quarry Lane Bakery's ovens cost $90,000 and have accumulated depreciation of $27,000 at 1 January 20X5. The charge for 20X5 is 20% reducing balance. Nothing was bought or sold.",
        steps: [
          "Carrying amount at 1 January = $90,000 - $27,000 = $63,000.",
          "Charge = 20% x $63,000 = $12,600.",
          "Journal: Dr Depreciation expense $12,600, Cr Accumulated depreciation $12,600.",
          "Accumulated depreciation c/d = $27,000 + $12,600 = $39,600 (credit).",
          "Profit or loss: depreciation expense $12,600.",
          "Financial position: ovens at cost $90,000 less accumulated depreciation $39,600 = carrying amount $50,400."
        ],
        answer: "Profit falls by $12,600 and the ovens are shown at a carrying amount of $50,400."
      },
      traps: [
        { wrong: "Credit the asset's cost account with depreciation.", right: "Credit accumulated depreciation; cost stays as it is." },
        { wrong: "Accumulated depreciation is a liability.", right: "It is deducted from cost within non-current assets." },
        { wrong: "Depreciation reduces the bank balance.", right: "No cash moves: only profit and the carrying amount fall." },
        { wrong: "The year's charge is the closing accumulated balance.", right: "That is the total to date; the charge is the movement." }
      ],
      check: {
        q: "Which journal records the depreciation charge for the year?",
        options: ["Dr Accumulated depreciation, Cr Depreciation expense", "Dr Depreciation expense, Cr Bank", "Dr Depreciation expense, Cr Accumulated depreciation"],
        answer: 2,
        why: "The expense rises (debit) and the accumulated depreciation, which reduces the asset's carrying amount, rises (credit). No cash moves."
      }
    },
    d5d: {
      cap: "Revalued assets",
      tldr: "Depreciate a revalued amount over the remaining life; the excess over cost-based depreciation moves from surplus to retained earnings.",
      icon: "growth",
      points: [
        { h: "New base", t: "On revaluation the accumulated depreciation to that date is **eliminated** and the asset is carried at its **revalued amount**. Depreciation from then on = (revalued amount - residual value) ÷ **remaining** useful life." },
        { h: "Full charge to profit or loss", t: "The whole charge on the revalued amount goes to **profit or loss**: Dr Depreciation expense, Cr Accumulated depreciation. None of it is charged to the revaluation surplus." },
        { h: "Excess depreciation", t: "**Excess depreciation** = depreciation on the revalued amount - depreciation that would have been charged on **historical cost**. It is the part of the surplus used up, and so realised, in the year." },
        { h: "The transfer", t: "**Dr Revaluation surplus, Cr Retained earnings** with the excess each year. It moves an amount between two reserves within equity: total equity does not change." },
        { h: "Where it shows", t: "The transfer appears in the **statement of changes in equity**, not in profit or loss or other comprehensive income. Profit for the year already bears the full depreciation charge." },
        { h: "Optional but usual", t: "IAS 16 allows rather than requires the transfer; when a question says the business makes it, use these entries. By the end of the asset's life the surplus on it has all been moved." }
      ],
      visual: {
        kind: "flow", title: "Each year after a revaluation",
        steps: [
          { h: "Charge on revalued amount", t: "(Revalued amount - residual) ÷ remaining life, to profit or loss" },
          { h: "Charge on cost", t: "What depreciation would have been without the revaluation" },
          { h: "Excess", t: "The difference between the two charges" },
          { h: "Transfer", t: "Dr Revaluation surplus, Cr Retained earnings" },
          { h: "Show it", t: "In the statement of changes in equity" }
        ]
      },
      terms: [
        { t: "Revalued amount", d: "The fair value at which an asset is carried after a revaluation, the new base for depreciation." },
        { t: "Revaluation surplus", d: "A reserve in equity holding gains on revaluation of non-current assets." },
        { t: "Excess depreciation", d: "Depreciation on the revalued amount less depreciation based on historical cost." },
        { t: "Retained earnings", d: "Accumulated profits kept in the business, a reserve within equity." }
      ],
      example: {
        scenario: "Brightwater Hotels bought a building on 1 January 20X1 for $400,000, depreciating it straight-line over 50 years with nil residual value. On 1 January 20X6 it is revalued to $450,000; the remaining life is still 45 years. The company transfers excess depreciation each year.",
        steps: [
          "Charge on cost = $400,000 ÷ 50 = $8,000 a year; by 1 January 20X6 accumulated depreciation is $40,000 and the carrying amount $360,000.",
          "Revaluation surplus = $450,000 - $360,000 = $90,000; accumulated depreciation is eliminated.",
          "20X6 charge = $450,000 ÷ 45 = $10,000: Dr Depreciation expense, Cr Accumulated depreciation.",
          "Excess depreciation = $10,000 - $8,000 = $2,000.",
          "Transfer: Dr Revaluation surplus $2,000, Cr Retained earnings $2,000.",
          "At 31 December 20X6: carrying amount $440,000; revaluation surplus $88,000."
        ],
        answer: "Profit bears $10,000 of depreciation, and $2,000 moves from the revaluation surplus to retained earnings."
      },
      traps: [
        { wrong: "Charge the excess depreciation to the revaluation surplus.", right: "The full charge goes to profit or loss; the transfer is separate." },
        { wrong: "The transfer is income in profit or loss.", right: "It is a movement between reserves, shown in changes in equity." },
        { wrong: "Keep the old accumulated depreciation after revaluing.", right: "It is eliminated; depreciation starts again from the revalued amount." },
        { wrong: "Use the original total life after revaluing.", right: "Use the remaining useful life from the revaluation date." }
      ],
      check: {
        q: "After a revaluation, depreciation is charged on the revalued amount over the ________. Which words correctly complete this sentence?",
        options: ["original total useful life", "remaining useful life", "life used up so far"],
        answer: 1,
        why: "The revalued amount is the asset's value for the years still to come, so it is spread over the remaining useful life."
      }
    },
    d5e: {
      cap: "Changing estimates",
      tldr: "A new useful life or residual value is applied from now on: spread the carrying amount, less the new residual, over the remaining life.",
      icon: "arrows",
      points: [
        { h: "Estimates change", t: "Useful life and residual value are **estimates** reviewed at least at each year end. A revision is a **change in accounting estimate**, not an error." },
        { h: "Prospective", t: "The change is applied **prospectively**: from the current year onwards. Past years' depreciation is **not restated** and there is no catch-up charge." },
        { h: "The new charge", t: "New yearly charge = (**carrying amount** at the date of change - **new residual value**) ÷ **remaining useful life** at that date." },
        { h: "Remaining, not total", t: "If the question gives a revised **total** life, take off the years already used to find the remaining life. If it gives the remaining life, use it as it is." },
        { h: "Direction of the change", t: "A **shorter** life or **lower** residual value raises the yearly charge; a **longer** life or **higher** residual value lowers it." },
        { h: "Change of method", t: "Moving between straight-line and reducing balance is also a change in estimate: apply the new method to the carrying amount from the date of change, with no restatement." }
      ],
      visual: {
        kind: "flow", title: "Revising an estimate",
        steps: [
          { h: "Carrying amount now", t: "Cost less accumulated depreciation at the date of change" },
          { h: "Less new residual value", t: "The revised amount expected at the end" },
          { h: "Remaining life", t: "Years left from the date of change" },
          { h: "New yearly charge", t: "Divide, and charge from this year on" },
          { h: "Past years", t: "Left exactly as they were" }
        ]
      },
      terms: [
        { t: "Change in accounting estimate", d: "A revision of an estimate, such as useful life or residual value, because of new information; applied prospectively." },
        { t: "Prospective application", d: "Applying a change to the current and future periods only, without restating earlier periods." },
        { t: "Remaining useful life", d: "The years an asset is expected to be used from the date of a revision." }
      ],
      example: {
        scenario: "Tidemill Packaging bought a machine on 1 January 20X1 for $200,000, depreciated straight-line over 10 years to a residual value of $20,000. On 1 January 20X5 it decides the machine will last only 4 more years and will then fetch $8,000.",
        steps: [
          "Old charge = ($200,000 - $20,000) ÷ 10 = $18,000 a year.",
          "Accumulated depreciation at 1 January 20X5 = 4 x $18,000 = $72,000; carrying amount = $128,000.",
          "New depreciable amount = $128,000 - $8,000 = $120,000.",
          "New charge = $120,000 ÷ 4 = $30,000 a year from 20X5.",
          "The charges for 20X1 to 20X4 stay at $18,000."
        ],
        answer: "Depreciation rises to $30,000 a year from 20X5; earlier years are not changed."
      },
      traps: [
        { wrong: "Restate past years with the new life.", right: "A change in estimate is applied from now on only." },
        { wrong: "Recalculate from original cost.", right: "Start from the carrying amount at the date of change." },
        { wrong: "Divide by the new total life.", right: "Divide by the remaining life from the date of change." },
        { wrong: "A revised life is an accounting error.", right: "It is a change in estimate based on new information." }
      ],
      check: {
        q: "An asset's remaining useful life is shortened. What happens to the yearly depreciation charge from then on?",
        options: ["It rises", "It falls", "It stays the same"],
        answer: 0,
        why: "The same carrying amount is spread over fewer years, so each year's charge is larger."
      }
    }
  },
  questions: [
    // d5a: why assets are depreciated and choosing a method
    {
      id: "d5a-01", o: "d5a", type: "mc", marks: 2, diff: 1,
      stem: "What is the main purpose of charging depreciation on a non-current asset?",
      options: [
        "To show the asset at its current market value",
        "To set aside cash so the asset can be replaced",
        "To spread its cost less residual value over its useful life",
        "To lower the tax the business must pay in each year of ownership"
      ],
      answer: 2,
      wrong: { 0: "Depreciation is an allocation of cost, not a valuation; the carrying amount is not a market value.", 1: "Charging depreciation moves no cash, so nothing is set aside.", 3: "Tax rules set their own allowances; accounting depreciation follows the accruals concept, not tax planning." },
      why: "Depreciation allocates cost less residual value over the useful life, matching the cost of using the asset against the income of each period it helps to earn (accruals).",
      rev: ['solve', 'fact']
    },
    {
      id: "d5a-02", o: "d5a", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about depreciation true or false?",
      rows: [
        "Charging depreciation builds up cash to replace the asset.",
        "Freehold land is normally not depreciated.",
        "The carrying amount of an asset shows what it could be sold for.",
        "Depreciation matches part of an asset's cost with each period that benefits from it."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 1, 0],
      why: "Depreciation is a book entry that moves no cash and gives no market value. Land usually has an unlimited life, so it is not depreciated, and depreciation applies the accruals concept.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5a-03", o: "d5a", type: "mc", marks: 2, diff: 1,
      stem: "Depreciation is the systematic allocation of the ________ of an asset over its ________. Which words correctly complete this sentence?",
      options: [
        "fair value; useful life",
        "depreciable amount; useful life",
        "cost plus residual value; useful life",
        "carrying amount; remaining tax life"
      ],
      answer: 1,
      wrong: { 0: "Depreciation allocates cost less residual value, not a fair value at each date.", 2: "Residual value is recovered at the end of the life, so it is deducted from cost, not added.", 3: "Tax lives are irrelevant, and the amount allocated is cost less residual value." },
      why: "The depreciable amount is cost (or revalued amount) less residual value, and it is spread over the period the business expects to use the asset: its useful life.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5a-04", o: "d5a", type: "match", marks: 2, diff: 2,
      stem: "Which treatment best suits each of these assets?",
      rows: [
        "Shop fittings whose benefit will be used up evenly over eight years",
        "Delivery vans that give most of their service in their first few years",
        "A freehold plot of land",
        "Laptops kept for four years that give most of their benefit in the first two"
      ],
      cols: ["Straight-line", "Reducing balance", "Not depreciated"],
      answer: [0, 1, 2, 1],
      why: "Straight-line fits benefits used up evenly; reducing balance fits assets that give most of their benefit early, such as vans and fast-ageing computers. Freehold land normally has an unlimited life and is not depreciated.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5a-05", o: "d5a", type: "mc", marks: 2, diff: 1,
      stem: "What is an asset's depreciable amount?",
      options: [
        "Its cost less accumulated depreciation",
        "Its cost plus any residual value",
        "Its cost less its residual value",
        "Its market value less its cost"
      ],
      answer: 2,
      wrong: { 0: "Cost less accumulated depreciation is the carrying amount.", 1: "Residual value is recovered at the end, so it is deducted from cost, not added.", 3: "Market value is not used to measure depreciation under the cost model." },
      why: "The depreciable amount is the part of the cost that will be used up: cost (or revalued amount) less the residual value expected at the end of the useful life.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5a-06", o: "d5a", type: "mr", marks: 2, diff: 2,
      stem: "Nadia Osei is choosing a depreciation method for her firm's new delivery van. Which TWO of the following are good reasons to choose the reducing balance method?",
      options: [
        "The van will give more of its benefit in its early years",
        "The method charges the same amount in every year",
        "Falling depreciation offsets repair costs that rise as the van ages",
        "IAS 16 requires the method for all motor vehicles",
        "The method needs no estimate of useful life"
      ],
      answer: [0, 2],
      wrong: { 1: "That describes straight-line; reducing balance charges less each year.", 3: "IAS 16 requires the method to reflect the pattern of use; it names no method for vehicles.", 4: "The reducing balance rate is set from the expected useful life and residual value, so estimates are still needed." },
      why: "Reducing balance gives a higher charge early and a lower charge later. It suits an asset whose benefit is mostly used early, and evens out the total yearly cost of use as repairs rise.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5a-07", o: "d5a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following non-current assets would NOT normally be depreciated?",
      options: ["Factory buildings", "Freehold land", "Office computers", "Motor vehicles"],
      answer: 1,
      wrong: { 0: "Buildings wear out and have a limited useful life, so they are depreciated.", 2: "Computers have a short useful life and are depreciated.", 3: "Vehicles wear out with use and age, so they are depreciated." },
      why: "Freehold land normally has an unlimited useful life, so there is nothing to allocate over a life; the building on it is depreciated separately.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5a-08", o: "d5a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: Depreciation is still charged on a building in a year in which its market value rises. 2: The depreciation method used for an asset must be reviewed at least at each financial year end. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also true: IAS 16 requires the method to be reviewed at least at each year end.", 1: "Statement 1 is also true: the asset is still being used up even if its market value rises.", 3: "Both statements follow IAS 16." },
      why: "Depreciation reflects the using up of the asset, not market prices, so a rise in value does not stop it. IAS 16 requires the method, useful life and residual value to be reviewed at least at each year end.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5a-09", o: "d5a", type: "mc", marks: 2, diff: 2,
      stem: "Under IAS 16, when does depreciation of a new machine begin?",
      options: [
        "When the order for it is placed",
        "When the supplier's invoice is paid",
        "At the start of the next financial year",
        "When it is available for use"
      ],
      answer: 3,
      wrong: { 0: "Placing an order does not give the business an asset to use.", 1: "When it is paid for does not matter; depreciation follows use, not cash.", 2: "Waiting for the next year would leave out the months in which it was available and used." },
      why: "Depreciation begins when the asset is available for use, that is, in the location and condition needed to work as intended, even if it is not yet running.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5a-10", o: "d5a", type: "mc", marks: 2, diff: 2,
      stem: "Ollerton Studios uses a camera rig evenly, about the same number of hours each year, for six years. Which statement about its depreciation is correct?",
      options: [
        "Straight-line suits it, as its benefit is used up evenly",
        "Reducing balance suits it, as its benefit is used up evenly",
        "It need not be depreciated, as its use is steady",
        "Straight-line suits it, as this gives the highest early charge"
      ],
      answer: 0,
      wrong: { 1: "Reducing balance charges more in early years, which fits benefits used up early, not evenly.", 2: "Steady use still uses the asset up over a limited life, so it is depreciated.", 3: "Straight-line gives an equal charge each year; reducing balance gives the higher early charge." },
      why: "The method should reflect the pattern in which benefits are consumed. Even use over six years points to an equal charge each year: straight-line.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5a-11", o: "d5a", type: "match", marks: 2, diff: 1,
      stem: "Which term does each description define?",
      rows: [
        "Cost less accumulated depreciation",
        "Cost less the amount expected for the asset at the end of its use",
        "The period over which the business expects to use the asset",
        "The net amount expected from selling the asset at the end of its use"
      ],
      cols: ["Residual value", "Useful life", "Depreciable amount", "Carrying amount"],
      answer: [3, 2, 1, 0],
      why: "Carrying amount is cost less accumulated depreciation; depreciable amount is cost less residual value; useful life is the period of expected use; residual value is the net amount expected at the end.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5a-12", o: "d5a", type: "mc", marks: 2, diff: 2,
      stem: "Pemberton Analytics buys servers that will be most useful in their first two years and then, slower and outdated, stay in use for three more years. Which depreciation method best reflects how the servers' benefits are used up?",
      options: ["Straight-line", "No depreciation until sold", "Reducing balance", "Straight-line over two years"],
      answer: 2,
      wrong: { 0: "Straight-line charges equal amounts, which does not match benefits used mostly early.", 1: "The servers are used up from the start, so depreciation is charged from when they are available for use.", 3: "The servers are still used after two years, so their useful life is longer than two years." },
      why: "Reducing balance charges most depreciation in the early years, when the servers give most of their benefit, and less later as they age.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5a-13", o: "d5a", type: "mc", marks: 2, diff: 1,
      stem: "What does the carrying amount of a non-current asset held at cost represent?",
      options: [
        "The price the asset would fetch if sold today",
        "The cost of replacing the asset with a new one",
        "The cash the business has set aside for the asset",
        "The cost not yet charged as depreciation"
      ],
      answer: 3,
      wrong: { 0: "Depreciation is not a valuation, so the carrying amount is not a selling price.", 1: "Replacement cost is not recorded under the cost model.", 2: "Depreciation sets no cash aside." },
      why: "Carrying amount = cost less accumulated depreciation: the part of the cost still to be charged against future periods, not a market or replacement value.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5a-14", o: "d5a", type: "mc", marks: 2, diff: 2,
      stem: "Rook Hill Dairy owns its farm buildings and the land under them. Why is the buildings' cost depreciated but not the land's?",
      options: [
        "Buildings have a limited useful life; land usually does not",
        "Land usually rises in value, while buildings always fall in value",
        "Land is a current asset, while buildings are non-current assets",
        "The buildings were bought on credit, while the land was paid for in cash"
      ],
      answer: 0,
      wrong: { 1: "Depreciation does not depend on market value: even a building rising in value is depreciated.", 2: "Land held for use in the business is a non-current asset.", 3: "How an asset was paid for has no effect on whether it is depreciated." },
      why: "Depreciation spreads cost over a limited useful life. Buildings wear out; land normally does not, so it has no useful life to spread its cost over.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5a-15", o: "d5a", type: "match", marks: 2, diff: 2,
      stem: "Jasper runs a car dealership. Should each of these be depreciated in his accounts?",
      rows: [
        "The recovery truck used to collect customers' cars",
        "Cars on the forecourt held for sale",
        "The showroom building",
        "The land on which the showroom stands"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "The truck and the building are non-current assets with limited lives, so they are depreciated. Cars held for sale are inventory, valued at the lower of cost and net realisable value, and land normally has an unlimited life.",
      rev: ['solve', 'fact']
    },

    // d5b: straight-line and reducing balance
    {
      id: "d5b-01", o: "d5b", type: "num", marks: 2, diff: 1,
      stem: "Callow Joinery buys a saw bench for $48,000. It expects to use it for 7 years and then sell it for $6,000. What is the straight-line depreciation charge for a full year? Give your answer to the nearest $.",
      answer: { value: 6000, dp: 0, unit: "$" },
      steps: [
        "Depreciable amount = cost - residual value = $48,000 - $6,000 = $42,000.",
        "Yearly charge = $42,000 ÷ 7 = $6,000."
      ],
      why: "Straight-line spreads cost less residual value equally over the useful life.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5b-02", o: "d5b", type: "mc", marks: 2, diff: 2,
      stem: "Ashgrove Florists bought a van for $32,000 at the start of year 1 and depreciates it at 25% a year on the reducing balance. What is the depreciation charge for year 3?",
      options: ["$8,000", "$4,500", "$13,500", "$6,000"],
      answer: 1,
      wrong: { 0: "This applies 25% to cost every year, which is straight-line, not reducing balance.", 2: "This is the carrying amount at the end of year 3, not the charge.", 3: "This is the charge for year 2: one year too early." },
      why: "Year 1: 25% x $32,000 = $8,000, leaving $24,000. Year 2: $6,000, leaving $18,000. Year 3: 25% x $18,000 = $4,500.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5b-03", o: "d5b", type: "num", marks: 2, diff: 2,
      stem: "Dunmore Labs buys testing equipment for $50,000 and depreciates it at 20% a year on the reducing balance, a full year in each year. What is its carrying amount at the end of its third year? Give your answer to the nearest $.",
      answer: { value: 25600, dp: 0, unit: "$" },
      steps: [
        "Year 1: 20% x $50,000 = $10,000; carrying amount $40,000.",
        "Year 2: 20% x $40,000 = $8,000; carrying amount $32,000.",
        "Year 3: 20% x $32,000 = $6,400; carrying amount $25,600."
      ],
      why: "Under reducing balance each year's charge is the rate times the carrying amount at the start of that year.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5b-04", o: "d5b", type: "mc", marks: 2, diff: 1,
      stem: "A kiln costs $90,000, has an expected residual value of $10,000 and a useful life of 8 years. What is the straight-line depreciation charge for a full year?",
      options: ["$11,250", "$12,500", "$80,000", "$10,000"],
      answer: 3,
      wrong: { 0: "This divides the whole cost by 8 and leaves out the residual value.", 1: "This adds the residual value to cost instead of deducting it: $100,000 ÷ 8.", 2: "This is the total depreciable amount over the whole life, not one year's charge." },
      why: "($90,000 - $10,000) ÷ 8 = $10,000 a year.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5b-05", o: "d5b", type: "num", marks: 2, diff: 2,
      stem: "Fenner Tiles buys a cutting machine for $36,000 on 1 April 20X5. Its year end is 31 December. The machine is depreciated straight-line over 5 years with no residual value, charged monthly from the date of purchase. What is the depreciation charge for the year to 31 December 20X5? Give your answer to the nearest $.",
      answer: { value: 5400, dp: 0, unit: "$" },
      steps: [
        "Full-year charge = $36,000 ÷ 5 = $7,200.",
        "Months owned in 20X5: April to December = 9 months.",
        "Charge = $7,200 x 9 ÷ 12 = $5,400."
      ],
      why: "With a monthly policy the first year's charge is time-apportioned to the months the asset was owned.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5b-06", o: "d5b", type: "mc", marks: 2, diff: 2,
      stem: "Garside Removals bought a lift for $24,000 on 1 October 20X4. It has a useful life of 4 years and a residual value of $4,000. The policy is a full year's straight-line charge in the year of purchase and none in the year of disposal. The year end is 31 December. What is the accumulated depreciation at 31 December 20X6?",
      options: ["$15,000", "$11,250", "$18,000", "$10,000"],
      answer: 0,
      wrong: { 1: "This time-apportions 20X4 to 3 months, but the policy charges a full year in the year of purchase.", 2: "This leaves out the residual value: $6,000 a year for three years.", 3: "This counts only two years, leaving out the year of purchase." },
      why: "Yearly charge = ($24,000 - $4,000) ÷ 4 = $5,000. A full year is charged in 20X4, 20X5 and 20X6: 3 x $5,000 = $15,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5b-07", o: "d5b", type: "num", marks: 2, diff: 1,
      stem: "Holbeck Farms buys a tractor for $20,000 and depreciates it at 30% a year on the reducing balance, a full year in each year. What is the depreciation charge for the second year? Give your answer to the nearest $.",
      answer: { value: 4200, dp: 0, unit: "$" },
      steps: [
        "Year 1: 30% x $20,000 = $6,000; carrying amount $14,000.",
        "Year 2: 30% x $14,000 = $4,200."
      ],
      why: "The reducing balance rate is applied to the carrying amount at the start of each year, so the charge falls each year.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5b-08", o: "d5b", type: "mc", marks: 2, diff: 3,
      stem: "Ingleby Engineering depreciates plant at 10% a year on cost, charged monthly. Its year end is 31 December. What is the depreciation charge for plant for 20X7?",
      table: { caption: "Ingleby Engineering: plant in 20X7", head: ["Item", "$"], rows: [["Plant at cost, 1 January 20X7", "120,000"], ["Plant bought on 1 April 20X7", "30,000"], ["Disposals during 20X7", "nil"]] },
      options: ["$15,000", "$12,000", "$14,250", "$12,750"],
      answer: 2,
      wrong: { 0: "This charges a full year on the plant bought on 1 April.", 1: "This leaves out the plant bought during the year.", 3: "This charges the new plant for 3 months (January to March, before it was bought) instead of 9." },
      why: "Plant held all year: 10% x $120,000 = $12,000. New plant, 9 months: 10% x $30,000 x 9/12 = $2,250. Total $14,250.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5b-09", o: "d5b", type: "mc", marks: 2, diff: 2,
      stem: "Juniper Cabs depreciates its vehicles at 25% a year on the reducing balance, a full year in each year. What is the depreciation charge for the year?",
      table: { caption: "Juniper Cabs: vehicles at the start of the year", head: ["Item", "$"], rows: [["Vehicles at cost", "80,000"], ["Accumulated depreciation", "30,000"], ["Bought or sold in the year", "nil"]] },
      options: ["$20,000", "$7,500", "$37,500", "$12,500"],
      answer: 3,
      wrong: { 0: "This applies the rate to cost, which is the straight-line approach.", 1: "This applies the rate to the accumulated depreciation instead of the carrying amount.", 2: "This is the carrying amount at the end of the year, not the charge." },
      why: "Carrying amount at the start = $80,000 - $30,000 = $50,000. Charge = 25% x $50,000 = $12,500.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5b-10", o: "d5b", type: "num", marks: 2, diff: 2,
      stem: "Kestrel Printing's press cost $60,000 and has an expected residual value of $4,000. It is depreciated straight-line at $7,000 a year. Over how many years is it being depreciated? Give your answer to the nearest whole year.",
      answer: { value: 8, dp: 0, unit: "years" },
      steps: [
        "Depreciable amount = $60,000 - $4,000 = $56,000.",
        "Useful life = $56,000 ÷ $7,000 = 8 years."
      ],
      why: "Straight-line charge = depreciable amount ÷ useful life, so useful life = depreciable amount ÷ yearly charge.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5b-11", o: "d5b", type: "num", marks: 2, diff: 2,
      stem: "Larchfield Bakers buys an oven for $40,000. It compares two policies for the first full year: straight-line over 5 years with no residual value, or 30% a year on the reducing balance. By how much is the first year's charge under reducing balance higher than under straight-line? Give your answer to the nearest $.",
      answer: { value: 4000, dp: 0, unit: "$" },
      steps: [
        "Straight-line: $40,000 ÷ 5 = $8,000.",
        "Reducing balance: 30% x $40,000 = $12,000.",
        "Difference = $12,000 - $8,000 = $4,000."
      ],
      why: "In the first year reducing balance applies the rate to the full cost, so it charges more than straight-line; in later years its charge falls.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5b-12", o: "d5b", type: "mc", marks: 2, diff: 3,
      stem: "Marlow Signs bought a machine for $64,000 on 1 July 20X3. It is depreciated at 12.5% a year on cost, charged monthly. The year end is 31 December. What is the machine's carrying amount at 31 December 20X6?",
      options: ["$32,000", "$36,000", "$28,000", "$40,000"],
      answer: 1,
      wrong: { 0: "This charges a full year in 20X3 instead of 6 months.", 2: "This is the accumulated depreciation, not the carrying amount.", 3: "This counts only three years of depreciation and leaves out 20X3." },
      why: "Yearly charge = 12.5% x $64,000 = $8,000. Months owned to 31 December 20X6 = 6 + 36 = 42. Accumulated depreciation = $8,000 x 42/12 = $28,000. Carrying amount = $64,000 - $28,000 = $36,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5b-13", o: "d5b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about depreciation methods true or false?",
      rows: [
        "Under reducing balance the charge falls each year.",
        "Under reducing balance the residual value is deducted before the rate is applied.",
        "Straight-line gives the same charge in every full year.",
        "Under reducing balance the carrying amount eventually reaches nil."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Reducing balance applies a fixed rate to a falling carrying amount, so the charge falls and the carrying amount never reaches nil; residual value is not deducted. Straight-line charges equal amounts each full year.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5b-14", o: "d5b", type: "mc", marks: 2, diff: 1,
      stem: "Under the reducing balance method, the depreciation rate is applied each year to the asset's ________. Which words correctly complete this sentence?",
      options: [
        "original cost",
        "cost less residual value",
        "accumulated depreciation",
        "opening carrying amount"
      ],
      answer: 3,
      wrong: { 0: "Applying the rate to cost every year gives straight-line depreciation.", 1: "Cost less residual value is the base for straight-line, not reducing balance.", 2: "Accumulated depreciation is what has been charged; the rate applies to what remains." },
      why: "Reducing balance takes a fixed percentage of cost less accumulated depreciation brought forward, so each year's charge is smaller than the last.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5b-15", o: "d5b", type: "num", marks: 2, diff: 3,
      stem: "Nethercott Design bought a plotter for $18,000 on 1 March 20X5. It is depreciated at 40% a year on the reducing balance, time-apportioned in the year of purchase. The year end is 31 December. What is the depreciation charge for the year to 31 December 20X6? Give your answer to the nearest $.",
      answer: { value: 4800, dp: 0, unit: "$" },
      steps: [
        "20X5 (10 months, March to December): 40% x $18,000 x 10/12 = $6,000.",
        "Carrying amount at 31 December 20X5 = $18,000 - $6,000 = $12,000.",
        "20X6 (full year): 40% x $12,000 = $4,800."
      ],
      why: "The first year is time-apportioned; after that the rate applies for a full year to the carrying amount at the start of the year.",
      rev: ['solve', 'fact']
    },

    // d5c: recording and presenting depreciation
    {
      id: "d5c-01", o: "d5c", type: "match", marks: 2, diff: 1,
      stem: "Orchard Press records its depreciation charge of $9,000 for the year. Which entry is made in each account?",
      rows: ["Depreciation expense", "Accumulated depreciation", "Plant at cost", "Bank"],
      cols: ["Debit", "Credit", "No entry"],
      answer: [0, 1, 2, 2],
      why: "Dr Depreciation expense, Cr Accumulated depreciation. The cost account keeps the original cost, and no cash moves.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5c-02", o: "d5c", type: "mc", marks: 2, diff: 1,
      stem: "Pellow Garage keeps separate cost and accumulated depreciation accounts for its equipment. Which journal records the year's depreciation of $5,600?",
      options: [
        "Dr Accumulated depreciation $5,600, Cr Depreciation expense $5,600",
        "Dr Depreciation expense $5,600, Cr Accumulated depreciation $5,600",
        "Dr Depreciation expense $5,600, Cr Bank $5,600",
        "Dr Equipment at cost $5,600, Cr Accumulated depreciation - equipment $5,600"
      ],
      answer: 1,
      wrong: { 0: "Debit and credit are swapped: this would record income and reduce accumulated depreciation.", 2: "No cash is paid when depreciation is charged.", 3: "Depreciation is an expense, not an addition to the asset's cost." },
      why: "The expense rises (debit) and accumulated depreciation, which is deducted from cost, rises (credit).",
      rev: ['solve', 'fact']
    },
    {
      id: "d5c-03", o: "d5c", type: "num", marks: 2, diff: 2,
      stem: "Quenby Haulage's accumulated depreciation account for vehicles for 20X8 is shown below, before balancing off. What is the balance carried down at 31 December 20X8? Give your answer to the nearest $.",
      table: { caption: "Accumulated depreciation: vehicles, 20X8", head: ["Date", "Debit $", "Credit $"], rows: [["1 Jan: Balance b/d", "", "42,000"], ["30 Jun: Disposal account", "12,000", ""], ["31 Dec: Depreciation expense", "", "15,500"]] },
      answer: { value: 45500, dp: 0, unit: "$" },
      steps: [
        "Credits = $42,000 + $15,500 = $57,500.",
        "Debits = $12,000.",
        "Balance c/d = $57,500 - $12,000 = $45,500 (a credit balance)."
      ],
      why: "Accumulated depreciation grows by each year's charge and falls when the depreciation on an asset sold is moved to the disposal account.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5c-04", o: "d5c", type: "mc", marks: 2, diff: 1,
      stem: "How is accumulated depreciation shown in the statement of financial position?",
      options: [
        "As a current liability",
        "Deducted from cost of non-current assets",
        "Added to the cost of non-current assets",
        "As a reserve within equity, below share capital"
      ],
      answer: 1,
      wrong: { 0: "Accumulated depreciation is not owed to anyone, so it is not a liability.", 2: "It reduces the asset; adding it would overstate non-current assets.", 3: "It is not a reserve: it is the cost already charged as an expense." },
      why: "Non-current assets are shown at cost less accumulated depreciation, giving the carrying amount.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5c-05", o: "d5c", type: "num", marks: 2, diff: 1,
      stem: "Rushden Brewery's plant cost $250,000. Accumulated depreciation was $90,000 at the start of the year and the charge for the year is $32,000. Nothing was bought or sold. What is the carrying amount of plant in the statement of financial position at the year end? Give your answer to the nearest $.",
      answer: { value: 128000, dp: 0, unit: "$" },
      steps: [
        "Accumulated depreciation at the year end = $90,000 + $32,000 = $122,000.",
        "Carrying amount = $250,000 - $122,000 = $128,000."
      ],
      why: "Carrying amount is cost less accumulated depreciation at the reporting date, including this year's charge.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5c-06", o: "d5c", type: "mc", marks: 2, diff: 3,
      stem: "Saltney Mills' accumulated depreciation on machinery was $60,000 at the start of the year and $74,000 at the end. During the year a machine with accumulated depreciation of $8,000 was sold. What was the depreciation charge for the year?",
      options: ["$14,000", "$6,000", "$74,000", "$22,000"],
      answer: 3,
      wrong: { 0: "This is the net movement, leaving out the $8,000 removed on the machine sold.", 1: "This deducts the $8,000 instead of adding it back.", 2: "This is the closing balance: the total to date, not the year's charge." },
      why: "Opening $60,000 + charge - $8,000 removed = $74,000, so the charge = $74,000 - $60,000 + $8,000 = $22,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5c-07", o: "d5c", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about recording depreciation true or false?",
      rows: [
        "The depreciation charge appears in the statement of profit or loss as an expense.",
        "Accumulated depreciation is shown as a non-current liability.",
        "Charging depreciation reduces the bank balance.",
        "Carrying amount equals cost less accumulated depreciation."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "The charge is an expense in profit or loss, and carrying amount is cost less accumulated depreciation. Accumulated depreciation is deducted from assets, not a liability, and no cash moves.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5c-08", o: "d5c", type: "mc", marks: 2, diff: 2,
      stem: "At the year end the accumulated depreciation account is ________, while the depreciation expense account is ________. Which words correctly complete this sentence?",
      options: [
        "carried down; closed to profit or loss",
        "closed to profit or loss; carried down",
        "carried down; carried down",
        "closed to profit or loss; closed to profit or loss"
      ],
      answer: 0,
      wrong: { 1: "This swaps them: the expense belongs to one year, while accumulated depreciation is a running total.", 2: "The expense account measures one year's charge, so it is cleared each year.", 3: "Accumulated depreciation is kept against cost until the asset is sold, so it is carried down." },
      why: "Accumulated depreciation is a balance in the statement of financial position, carried forward; the expense is closed to profit or loss and starts the next year at nil.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5c-09", o: "d5c", type: "mr", marks: 2, diff: 2,
      stem: "Tamsin's business records depreciation of $7,000 for the year. Which TWO effects does this entry have?",
      options: [
        "Profit for the year falls by $7,000",
        "Cash at bank falls by $7,000",
        "Net assets fall by $7,000",
        "Liabilities rise by $7,000",
        "Capital is unchanged"
      ],
      answer: [0, 2],
      wrong: { 1: "Depreciation is a book entry; no cash moves.", 3: "Accumulated depreciation reduces assets; it is not a liability.", 4: "Lower profit means lower capital (equity) by $7,000." },
      why: "The expense lowers profit, and the credit to accumulated depreciation lowers the carrying amount of assets, so net assets and capital fall by $7,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5c-10", o: "d5c", type: "mc", marks: 2, diff: 2,
      stem: "Umber Lighting forgot to record depreciation of $5,000 for the year. What is the effect on its financial statements?",
      options: [
        "Profit overstated by $5,000; no effect on non-current assets",
        "Profit understated by $5,000; non-current assets overstated by $5,000",
        "No effect on profit; non-current assets overstated by $5,000",
        "Profit overstated by $5,000; non-current assets overstated by $5,000"
      ],
      answer: 3,
      wrong: { 0: "The missing credit to accumulated depreciation also leaves the carrying amount too high.", 1: "A missing expense makes profit too high, not too low.", 2: "The missing expense also leaves profit too high." },
      why: "The missing debit means expenses are too low (profit overstated), and the missing credit means accumulated depreciation is too low (carrying amount overstated), both by $5,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5c-11", o: "d5c", type: "num", marks: 2, diff: 2,
      stem: "Vale Couriers' vans cost $80,000 and had accumulated depreciation of $35,000 at the start of the year. They are depreciated at 25% a year on the reducing balance; nothing was bought or sold. What is the accumulated depreciation carried down at the year end? Give your answer to the nearest $.",
      answer: { value: 46250, dp: 0, unit: "$" },
      steps: [
        "Carrying amount at the start = $80,000 - $35,000 = $45,000.",
        "Charge = 25% x $45,000 = $11,250.",
        "Accumulated depreciation c/d = $35,000 + $11,250 = $46,250."
      ],
      why: "The year's charge is credited to accumulated depreciation, so the closing balance is the opening balance plus the charge.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5c-12", o: "d5c", type: "match", marks: 2, diff: 2,
      stem: "Where does each of these items for Wenlock Kitchens' equipment appear in its financial statements?",
      rows: [
        "Depreciation charge for the year",
        "Accumulated depreciation at the year end",
        "Carrying amount of equipment"
      ],
      cols: ["Statement of profit or loss", "Statement of financial position"],
      answer: [0, 1, 1],
      why: "The year's charge is an expense in profit or loss. Accumulated depreciation is deducted from cost in the statement of financial position to give the carrying amount shown there.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5c-13", o: "d5c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: When no assets were sold in the year, the depreciation charge equals the increase in accumulated depreciation. 2: The accumulated depreciation on an asset sold stays in the accumulated depreciation account until the end of the asset's original useful life. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: on disposal the asset's accumulated depreciation is moved to the disposal account.", 2: "Statement 2 is false, so both cannot be correct.", 3: "Statement 1 is true: with no disposals the only entry in the year is the charge." },
      why: "With no disposals, accumulated depreciation changes only by the year's charge. When an asset is sold, its accumulated depreciation is removed to the disposal account at once.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5c-14", o: "d5c", type: "mc", marks: 2, diff: 3,
      stem: "Yardley Pottery's depreciation charge for the year was $4,000, but it was posted as Dr Accumulated depreciation $4,000, Cr Depreciation expense $4,000. What is the effect of this error on profit?",
      options: [
        "Overstated by $4,000",
        "Understated by $8,000",
        "Overstated by $8,000",
        "No effect"
      ],
      answer: 2,
      wrong: { 0: "This counts only the missing expense; the reversed entry also records $4,000 as a credit to an expense, lowering expenses further.", 1: "The error lowers expenses, so profit is too high, not too low.", 3: "Expenses are recorded at minus $4,000 instead of plus $4,000, so profit is affected." },
      why: "Expenses should rise by $4,000; instead they fell by $4,000. The $8,000 difference makes profit overstated by $8,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5c-15", o: "d5c", type: "num", marks: 2, diff: 3,
      stem: "Zennor Crafts' draft profit before depreciation is $64,000. It depreciates buildings at 2% a year on cost and equipment at 20% a year on the reducing balance, a full year in each year. What is the profit after depreciation? Give your answer to the nearest $.",
      table: { caption: "Zennor Crafts: non-current assets at the start of the year (no additions or disposals)", head: ["Asset", "Cost $", "Accumulated depreciation $"], rows: [["Buildings", "150,000", "30,000"], ["Equipment", "40,000", "16,000"]] },
      answer: { value: 56200, dp: 0, unit: "$" },
      steps: [
        "Buildings: 2% x $150,000 = $3,000 (straight-line, on cost).",
        "Equipment: 20% x ($40,000 - $16,000) = 20% x $24,000 = $4,800.",
        "Total depreciation = $3,000 + $4,800 = $7,800.",
        "Profit = $64,000 - $7,800 = $56,200."
      ],
      why: "Each class is depreciated by its own method; the total charge is an expense deducted from profit.",
      rev: ['solve', 'fact']
    },

    // d5d: depreciation of a revalued asset
    {
      id: "d5d-01", o: "d5d", type: "num", marks: 2, diff: 2,
      stem: "Ambrose Hotels bought a building on 1 January 20X2 for $600,000, depreciated straight-line over 40 years with nil residual value. On 1 January 20X7 it was revalued to $700,000, with its remaining useful life unchanged. What is the depreciation charge for 20X7? Give your answer to the nearest $.",
      answer: { value: 20000, dp: 0, unit: "$" },
      steps: [
        "Years used by 1 January 20X7 = 5, so remaining useful life = 40 - 5 = 35 years.",
        "Charge = revalued amount ÷ remaining life = $700,000 ÷ 35 = $20,000."
      ],
      why: "After a revaluation, depreciation is based on the revalued amount spread over the remaining useful life.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5d-02", o: "d5d", type: "num", marks: 2, diff: 2,
      stem: "Bramwell Lodge bought a building on 1 January 20X3 for $360,000, depreciated straight-line over 30 years with nil residual value. On 1 January 20X7 it was revalued to $455,000, with 26 years of life remaining. The company transfers excess depreciation to retained earnings each year. How much is transferred for 20X7? Give your answer to the nearest $.",
      answer: { value: 5500, dp: 0, unit: "$" },
      steps: [
        "Depreciation on the revalued amount = $455,000 ÷ 26 = $17,500.",
        "Depreciation on historical cost = $360,000 ÷ 30 = $12,000.",
        "Excess depreciation = $17,500 - $12,000 = $5,500."
      ],
      why: "Excess depreciation is the charge on the revalued amount less the charge that historical cost would have given.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5d-03", o: "d5d", type: "match", marks: 2, diff: 1,
      stem: "Cresswell Ltd transfers excess depreciation of $3,000 on its revalued building. Which entry is made in each account?",
      rows: ["Revaluation surplus", "Retained earnings", "Depreciation expense", "Accumulated depreciation"],
      cols: ["Debit", "Credit", "No entry"],
      answer: [0, 1, 2, 2],
      why: "The transfer moves the realised part of the surplus to retained earnings: Dr Revaluation surplus, Cr Retained earnings. The depreciation charge itself was recorded separately.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5d-04", o: "d5d", type: "mc", marks: 2, diff: 2,
      stem: "Where is the transfer of excess depreciation from the revaluation surplus to retained earnings shown?",
      options: [
        "In the statement of profit or loss, as income",
        "In other comprehensive income, as a loss",
        "In the statement of changes in equity",
        "In the statement of financial position only, as a liability"
      ],
      answer: 2,
      wrong: { 0: "The transfer is not income: profit already bears the full depreciation charge.", 1: "It is not a revaluation loss; it moves an amount between reserves.", 3: "Both reserves are equity, and the movement between them is shown in changes in equity." },
      why: "The transfer moves an amount from one reserve to another within equity, so it is shown in the statement of changes in equity and does not pass through profit or loss or other comprehensive income.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5d-05", o: "d5d", type: "mc", marks: 2, diff: 3,
      stem: "Dalby Ltd bought a machine on 1 January 20X1 for $120,000, with a 10-year life and nil residual value, depreciated straight-line. On 1 January 20X5 it was revalued to $90,000, with 6 years of life remaining. Dalby transfers excess depreciation each year. What is the balance on the revaluation surplus for this machine at 31 December 20X5?",
      options: ["$18,000", "$21,000", "$3,000", "$15,000"],
      answer: 3,
      wrong: { 0: "This is the surplus at the revaluation date, before the year's transfer.", 1: "This adds the transfer to the surplus instead of deducting it.", 2: "This is the year's transfer, not the balance left." },
      why: "Carrying amount at 1 January 20X5 = $120,000 - $48,000 = $72,000, so the surplus is $18,000. New charge $90,000 ÷ 6 = $15,000; cost-based $12,000; excess $3,000. Surplus at year end = $18,000 - $3,000 = $15,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5d-06", o: "d5d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about depreciation of a revalued asset true or false?",
      rows: [
        "The excess depreciation is charged to profit or loss separately from the rest of the charge.",
        "The full depreciation on the revalued amount is charged to profit or loss.",
        "The excess depreciation transfer moves an amount between two reserves.",
        "The excess depreciation transfer changes total equity."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Profit or loss bears one charge, on the revalued amount. The transfer is Dr Revaluation surplus, Cr Retained earnings: both are equity, so total equity is unchanged.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5d-07", o: "d5d", type: "mc", marks: 2, diff: 2,
      stem: "Why may a company transfer excess depreciation from the revaluation surplus to retained earnings each year?",
      options: [
        "Because the revaluation gain is realised as the asset is used up",
        "Because the depreciation charge must be reduced to its cost-based amount",
        "Because the revaluation surplus must be paid out as a dividend",
        "Because the asset's fair value falls by that amount each year"
      ],
      answer: 0,
      wrong: { 1: "The full charge on the revalued amount stays in profit or loss; the transfer does not reduce it.", 2: "No dividend is involved; the transfer moves an amount between reserves.", 3: "The transfer is measured from depreciation figures, not from changes in fair value." },
      why: "As the revalued asset is used, the part of the surplus matching the extra depreciation is realised, so it is moved to retained earnings, where realised gains belong.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5d-08", o: "d5d", type: "num", marks: 2, diff: 3,
      stem: "Eastgate Mills bought a building on 1 January 20X0 for $500,000, depreciated straight-line over 50 years with nil residual value. On 1 January 20X8 it was revalued to $600,000, with 40 years of life remaining; accumulated depreciation was eliminated on revaluation. What is the accumulated depreciation on the building at 31 December 20X9? Give your answer to the nearest $.",
      answer: { value: 30000, dp: 0, unit: "$" },
      steps: [
        "On revaluation the accumulated depreciation of $80,000 (8 x $10,000) is eliminated.",
        "New charge = $600,000 ÷ 40 = $15,000 a year.",
        "Accumulated depreciation at 31 December 20X9 = 2 x $15,000 = $30,000."
      ],
      why: "Once revalued, the asset starts again from its revalued amount, so accumulated depreciation counts only the charges made since the revaluation.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5d-09", o: "d5d", type: "mc", marks: 2, diff: 3,
      stem: "Farleigh Estates bought a building on 1 January 20X1 for $240,000, depreciated straight-line over 40 years with nil residual value. On 1 January 20X6 it was revalued to $315,000, with 35 years of life remaining. What is the building's carrying amount at 31 December 20X8?",
      options: ["$258,000", "$297,000", "$192,000", "$288,000"],
      answer: 3,
      wrong: { 0: "This keeps the $30,000 accumulated depreciation from before the revaluation instead of eliminating it.", 1: "This deducts only two years' charges since the revaluation instead of three.", 2: "This ignores the revaluation and uses historical cost: $240,000 - 8 x $6,000." },
      why: "Charge after revaluation = $315,000 ÷ 35 = $9,000 a year. Three years to 31 December 20X8: $315,000 - $27,000 = $288,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5d-10", o: "d5d", type: "mc", marks: 2, diff: 2,
      stem: "Gilmore Ltd's building, which cost $300,000 and was depreciated at $7,500 a year, was revalued to $384,000 with 32 years of life remaining and nil residual value. Which journal records the depreciation charge for the first year after the revaluation?",
      options: [
        "Dr Depreciation expense $7,500, Cr Accumulated depreciation $7,500",
        "Dr Depreciation expense $7,500, Dr Revaluation surplus $4,500, Cr Accumulated depreciation $12,000",
        "Dr Revaluation surplus $12,000, Cr Accumulated depreciation $12,000",
        "Dr Depreciation expense $12,000, Cr Accumulated depreciation $12,000"
      ],
      answer: 3,
      wrong: { 0: "This keeps the cost-based charge and ignores the revaluation.", 1: "The whole charge goes to profit or loss; the surplus is used only in the separate reserve transfer.", 2: "Depreciation is an expense in profit or loss, never charged straight to the surplus." },
      why: "The charge is $384,000 ÷ 32 = $12,000, all of it an expense in profit or loss: Dr Depreciation expense, Cr Accumulated depreciation.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5d-11", o: "d5d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about the excess depreciation transfer are correct?",
      options: [
        "It equals depreciation on the revalued amount less depreciation on historical cost",
        "It is charged as an expense in profit or loss",
        "It is made from the revaluation surplus to retained earnings",
        "It increases total equity each year",
        "It is credited to the revaluation surplus"
      ],
      answer: [0, 2],
      wrong: { 1: "The transfer is between reserves; it never passes through profit or loss.", 3: "Both reserves are part of equity, so total equity does not change.", 4: "The surplus is debited, because part of it is being realised." },
      why: "The excess is the extra depreciation caused by the revaluation. It is moved, Dr Revaluation surplus, Cr Retained earnings, within equity.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5d-12", o: "d5d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about a company that revalues a building and transfers excess depreciation each year. 1: After the revaluation, depreciation is based on the revalued amount and the remaining useful life. 2: The transfer reduces the revaluation surplus on the building each year of its remaining life. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also true: each transfer debits the surplus.", 1: "Statement 1 is also true: the revalued amount is the new base for depreciation.", 3: "Both statements are true." },
      why: "The revalued amount is spread over the remaining life, and each year's transfer debits the surplus, so it falls until the building is fully depreciated.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5d-13", o: "d5d", type: "num", marks: 2, diff: 3,
      stem: "Harcourt Ltd's equipment was depreciated straight-line at $9,000 a year based on its historical cost. On 1 January 20X4 it was revalued to $84,000, with a remaining useful life of 6 years and a residual value of $6,000. What is the excess depreciation transferred for 20X4? Give your answer to the nearest $.",
      answer: { value: 4000, dp: 0, unit: "$" },
      steps: [
        "Depreciation on the revalued amount = ($84,000 - $6,000) ÷ 6 = $13,000.",
        "Depreciation on historical cost = $9,000.",
        "Excess depreciation = $13,000 - $9,000 = $4,000."
      ],
      why: "Residual value is deducted from the revalued amount before spreading it over the remaining life; the excess is the new charge less the cost-based one.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5d-14", o: "d5d", type: "mc", marks: 2, diff: 1,
      stem: "Excess depreciation on a revalued asset is debited to ________ and credited to ________. Which words correctly complete this sentence?",
      options: [
        "retained earnings; revaluation surplus",
        "revaluation surplus; retained earnings",
        "revaluation surplus; depreciation expense",
        "depreciation expense; revaluation surplus"
      ],
      answer: 1,
      wrong: { 0: "This swaps the entries: the surplus is being used up, so it is debited.", 2: "Crediting the expense would cut the charge in profit or loss, which must bear the full depreciation.", 3: "This charges extra depreciation and raises the surplus, the reverse of a transfer." },
      why: "Each year the realised part of the surplus moves to retained earnings: Dr Revaluation surplus, Cr Retained earnings.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5d-15", o: "d5d", type: "mc", marks: 2, diff: 3,
      stem: "Inchcape Ltd had retained earnings of $150,000 at 1 January 20X6. Its profit for 20X6, after a depreciation charge of $12,500 on a revalued building, was $48,000. Depreciation on the building's historical cost would have been $9,000. The company transfers excess depreciation and paid no dividends. What are its retained earnings at 31 December 20X6?",
      options: ["$198,000", "$201,500", "$194,500", "$210,500"],
      answer: 1,
      wrong: { 0: "This leaves out the excess depreciation transfer into retained earnings.", 2: "This deducts the transfer, but retained earnings are credited with it.", 3: "This transfers the whole $12,500 charge instead of only the $3,500 excess." },
      why: "Excess depreciation = $12,500 - $9,000 = $3,500, credited to retained earnings. $150,000 + $48,000 + $3,500 = $201,500.",
      rev: ['solve', 'fact']
    },

    // d5e: changes in useful life or residual value
    {
      id: "d5e-01", o: "d5e", type: "num", marks: 2, diff: 2,
      stem: "Juno Fabrics bought a loom on 1 January 20X1 for $60,000, depreciated straight-line over 10 years with nil residual value. On 1 January 20X4 it decided the loom has only 5 more years of use. What is the depreciation charge for 20X4? Give your answer to the nearest $.",
      answer: { value: 8400, dp: 0, unit: "$" },
      steps: [
        "Old charge = $60,000 ÷ 10 = $6,000; three years to 1 January 20X4 = $18,000.",
        "Carrying amount at 1 January 20X4 = $60,000 - $18,000 = $42,000.",
        "New charge = $42,000 ÷ 5 = $8,400."
      ],
      why: "A revised useful life is applied prospectively: the carrying amount at the date of change is spread over the remaining life.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5e-02", o: "d5e", type: "mc", marks: 2, diff: 3,
      stem: "Kilbride Dyeworks bought a press on 1 January 20X2 for $90,000, depreciated straight-line over 6 years to a residual value of $12,000. On 1 January 20X4 it lowered the expected residual value to $4,000; the remaining life is unchanged. What is the depreciation charge for 20X4?",
      options: ["$15,000", "$14,333", "$16,000", "$13,000"],
      answer: 0,
      wrong: { 1: "This recalculates from cost over the whole life, ($90,000 - $4,000) ÷ 6, instead of from the carrying amount.", 2: "This leaves out the new residual value: $64,000 ÷ 4.", 3: "This keeps the old charge and ignores the change in estimate." },
      why: "Old charge = $78,000 ÷ 6 = $13,000. Carrying amount at 1 January 20X4 = $90,000 - $26,000 = $64,000. New charge = ($64,000 - $4,000) ÷ 4 = $15,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5e-03", o: "d5e", type: "mc", marks: 2, diff: 1,
      stem: "How is a change in the estimated useful life of a non-current asset accounted for?",
      options: [
        "Prior years' depreciation is restated using the new life",
        "A catch-up charge for past years is made in the current year",
        "It is applied from the current period onwards",
        "It is adjusted against opening retained earnings"
      ],
      answer: 2,
      wrong: { 0: "Restating prior years is for errors and changes in policy, not changes in estimate.", 1: "There is no catch-up: past charges used the best estimate at the time.", 3: "Adjusting opening retained earnings is a retrospective treatment, not used for estimates." },
      why: "A change in useful life is a change in accounting estimate, applied prospectively: the carrying amount is spread over the remaining life from now on.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5e-04", o: "d5e", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about changes to depreciation estimates true or false?",
      rows: [
        "A change in an asset's useful life is a change in accounting estimate.",
        "Prior year figures are restated when a residual value is revised.",
        "A change in depreciation method is treated as a change in accounting estimate.",
        "The carrying amount at the date of change, less the residual value, is spread over the remaining useful life."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Changes to useful life, residual value and method are all changes in estimate, applied prospectively from the carrying amount at the date of change; earlier years are not restated.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5e-05", o: "d5e", type: "num", marks: 2, diff: 3,
      stem: "Lomond Tools bought a press on 1 January 20X0 for $150,000, depreciated straight-line over 15 years with nil residual value. On 1 January 20X5 it revised the press's total useful life to 12 years. What is the depreciation charge for 20X5? Give your answer to the nearest $.",
      answer: { value: 14286, dp: 0, unit: "$" },
      steps: [
        "Old charge = $150,000 ÷ 15 = $10,000; five years to 1 January 20X5 = $50,000.",
        "Carrying amount at 1 January 20X5 = $150,000 - $50,000 = $100,000.",
        "Remaining life = total revised life 12 - 5 years used = 7 years.",
        "New charge = $100,000 ÷ 7 = $14,285.71, or $14,286 to the nearest $."
      ],
      why: "When a revised total life is given, take off the years already used; then spread the carrying amount over the remaining life.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5e-06", o: "d5e", type: "mc", marks: 2, diff: 2,
      stem: "Morven Hire bought a generator on 1 January 20X3 for $48,000, depreciated straight-line over 8 years with nil residual value. On 1 January 20X6 it extended the remaining useful life to 10 years. What is the accumulated depreciation at 31 December 20X6?",
      options: ["$24,000", "$3,000", "$30,000", "$21,000"],
      answer: 3,
      wrong: { 0: "This keeps the old charge of $6,000 for 20X6.", 1: "This is the charge for 20X6 only, not the total to date.", 2: "This is the carrying amount at the date of change, not accumulated depreciation." },
      why: "Three years at $6,000 = $18,000, leaving $30,000. New charge = $30,000 ÷ 10 = $3,000. Accumulated depreciation = $18,000 + $3,000 = $21,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5e-07", o: "d5e", type: "mc", marks: 2, diff: 2,
      stem: "Why are earlier years' depreciation charges left unchanged when an asset's useful life is revised?",
      options: [
        "Earlier charges used the best estimate then available",
        "Earlier years' accounts can never be changed for any reason",
        "The asset's cost has changed since it was bought",
        "Depreciation only affects the statement of financial position"
      ],
      answer: 0,
      wrong: { 1: "Earlier figures are restated for errors and changes in policy, so this is too absolute.", 2: "A change in estimate does not change the asset's cost.", 3: "Depreciation is also an expense in profit or loss." },
      why: "A revised estimate reflects new information, not a mistake. The earlier charges were right on what was known then, so the change is applied prospectively.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5e-08", o: "d5e", type: "num", marks: 2, diff: 2,
      stem: "Nairn Deliveries bought a van on 1 January 20X5 for $30,000, depreciated straight-line over 5 years to a residual value of $5,000. On 1 January 20X7 it raised the expected residual value to $8,000; the remaining life is unchanged. What is the depreciation charge for 20X7? Give your answer to the nearest $.",
      answer: { value: 4000, dp: 0, unit: "$" },
      steps: [
        "Old charge = ($30,000 - $5,000) ÷ 5 = $5,000; two years to 1 January 20X7 = $10,000.",
        "Carrying amount at 1 January 20X7 = $30,000 - $10,000 = $20,000.",
        "Remaining life = 5 - 2 = 3 years.",
        "New charge = ($20,000 - $8,000) ÷ 3 = $4,000."
      ],
      why: "A higher residual value leaves less to depreciate, so the charge falls from the date of change; past years are not restated.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5e-09", o: "d5e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about a straight-line asset. 1: Shortening its remaining useful life raises the yearly depreciation charge from then on. 2: Raising its expected residual value raises the yearly depreciation charge from then on. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: a higher residual value leaves less to depreciate, so the charge falls.", 2: "Statement 2 is false, so both cannot be correct.", 3: "Statement 1 is true: the same amount over fewer years gives a larger charge." },
      why: "Fewer remaining years means a bigger charge each year; a higher residual value means a smaller depreciable amount and a smaller charge.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5e-10", o: "d5e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are changes in accounting estimate?",
      options: [
        "Revising a machine's remaining useful life from 6 years to 4",
        "Correcting last year's depreciation, which used the wrong cost figure",
        "Lowering a van's expected residual value",
        "Starting to revalue buildings instead of carrying them at cost"
      ],
      answer: [0, 2],
      wrong: { 1: "Using the wrong figure is a prior period error, corrected retrospectively.", 3: "Moving from the cost model to the revaluation model is a change in accounting policy." },
      why: "Useful life and residual value are estimates that are revised as new information arrives; such revisions are changes in estimate, applied prospectively.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5e-11", o: "d5e", type: "mc", marks: 2, diff: 3,
      stem: "Oakhurst Print bought equipment on 1 January 20X3 for $40,000, depreciated straight-line over 5 years with nil residual value. From 1 January 20X5 it changes to 25% a year on the reducing balance, as this better reflects the equipment's use. What is the depreciation charge for 20X5?",
      options: ["$10,000", "$8,000", "$6,000", "$4,000"],
      answer: 2,
      wrong: { 0: "This applies 25% to cost instead of the carrying amount.", 1: "This keeps the old straight-line charge.", 3: "This applies 25% to the accumulated depreciation of $16,000." },
      why: "Carrying amount at 1 January 20X5 = $40,000 - 2 x $8,000 = $24,000. The new method applies from then: 25% x $24,000 = $6,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5e-12", o: "d5e", type: "num", marks: 2, diff: 3,
      stem: "Pryor Packaging bought a machine on 1 January 20X1 for $200,000, depreciated straight-line over 10 years to a residual value of $20,000. On 1 January 20X5 it decided the machine will be used for only 4 more years and then sold for $8,000. What is the depreciation charge for 20X5? Give your answer to the nearest $.",
      answer: { value: 30000, dp: 0, unit: "$" },
      steps: [
        "Old charge = ($200,000 - $20,000) ÷ 10 = $18,000; four years to 1 January 20X5 = $72,000.",
        "Carrying amount at 1 January 20X5 = $200,000 - $72,000 = $128,000.",
        "New depreciable amount = $128,000 - $8,000 = $120,000.",
        "New charge = $120,000 ÷ 4 = $30,000."
      ],
      why: "Both revised estimates are applied from the date of change: carrying amount less the new residual value, over the new remaining life.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5e-13", o: "d5e", type: "match", marks: 2, diff: 1,
      stem: "What happens to the yearly straight-line depreciation charge, from the date of change, after each of these revisions?",
      rows: [
        "The remaining useful life is lengthened",
        "The expected residual value is lowered",
        "The remaining useful life is shortened",
        "The expected residual value is raised"
      ],
      cols: ["Charge rises", "Charge falls", "No change"],
      answer: [1, 0, 0, 1],
      why: "More years or a higher residual value spread less over each year, so the charge falls; fewer years or a lower residual value raise it.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5e-14", o: "d5e", type: "mc", marks: 2, diff: 2,
      stem: "A change in an asset's estimated useful life is applied ________, so the carrying amount at the date of change is depreciated over ________. Which words correctly complete this sentence?",
      options: [
        "retrospectively; the remaining useful life",
        "prospectively; the revised total useful life",
        "retrospectively; the revised total useful life",
        "prospectively; the remaining useful life"
      ],
      answer: 3,
      wrong: { 0: "Changes in estimate are not applied to earlier years.", 1: "The carrying amount is for the years still to come, so the years already used are left out.", 2: "Both parts are wrong: no restatement, and the remaining life, not the total, is used." },
      why: "A change in estimate is applied from now on, spreading what is left of the asset (its carrying amount) over the years it has left.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5e-15", o: "d5e", type: "mc", marks: 2, diff: 2,
      stem: "Quarles Florists bought a refrigerated trailer on 1 January 20X4 for $44,000, depreciated straight-line over 6 years to a residual value of $8,000. On 1 January 20X7 it lowered the expected residual value to $2,000, with 3 years of life remaining. Which journal records depreciation for 20X7?",
      options: [
        "Dr Depreciation expense $6,000, Cr Accumulated depreciation $6,000",
        "Dr Accumulated depreciation $8,000, Cr Depreciation expense $8,000",
        "Dr Depreciation expense $8,000, Cr Accumulated depreciation $8,000",
        "Dr Retained earnings $3,000, Cr Accumulated depreciation $3,000; Dr Depreciation expense $7,000, Cr Accumulated depreciation $7,000"
      ],
      answer: 2,
      wrong: { 0: "This keeps the old charge and ignores the revised residual value.", 1: "Debit and credit are swapped.", 3: "This restates earlier years with the new residual value, but a change in estimate is applied prospectively only." },
      why: "Old charge = ($44,000 - $8,000) ÷ 6 = $6,000. Carrying amount at 1 January 20X7 = $44,000 - $18,000 = $26,000. Charge = ($26,000 - $2,000) ÷ 3 = $8,000: Dr Depreciation expense, Cr Accumulated depreciation.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5a-16", o: "d5a", type: "match", marks: 2, diff: 1,
      stem: "Are these statements about depreciation true or false?",
      rows: [
        "It spreads an asset's cost less residual value over its useful life",
        "Land normally has an unlimited useful life",
        "The reducing balance method suits assets giving more benefit in early years",
        "Depreciation is a non-cash expense"
      ],
      cols: ["True","False"],
      answer: [0,0,0,0],
      why: "All four are true. Depreciation allocates the depreciable amount over the useful life; land usually has an unlimited life; reducing balance charges more early on; and it is an accounting allocation, not a fund of cash.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: []
};
