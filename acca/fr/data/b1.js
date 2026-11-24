// ACCA FR part B1: Property, plant and equipment (IAS 16, IAS 23, IAS 40). Original content (see acca/tools/FORMAT.md).
(window.ACCA_FR_DATA = window.ACCA_FR_DATA || {}).b1 = {
  lessons: {
    b1a: {
      cap: "Initial cost",
      tldr: "Cost is the price plus every cost of getting the asset ready for use, including interest on assets that take long to build.",
      icon: "factory",
      points: [
        { h: "Purchase price", t: "List price **less trade discounts and rebates**, plus import duties and purchase taxes that cannot be recovered. Recoverable sales tax is not cost." },
        { h: "Directly attributable costs", t: "Costs of bringing the asset to the **location and condition** needed to work as intended: site preparation, delivery, installation, testing, professional fees, and staff costs of building it." },
        { h: "Not part of cost", t: "**Training staff**, advertising, opening a new facility, general overheads, relocation, and operating losses while use builds up are expenses." },
        { h: "Dismantling and restoring", t: "If the entity has an obligation to remove the asset or restore the site, the **present value** of that cost is added to the asset and recognised as a provision." },
        { h: "Built for itself", t: "A self-constructed asset's cost is its materials, labour and directly attributable overheads. **Abnormal waste**, internal profit and general overheads are excluded." },
        { h: "Borrowing costs", t: "IAS 23 requires interest directly attributable to a **qualifying asset**, one that takes a substantial period to get ready, to be **capitalised** as part of its cost." },
        { h: "When to capitalise", t: "Start when spending, borrowing costs and work are all under way. **Suspend** during long periods when active work stops. **Stop** when the asset is substantially complete." },
        { h: "Specific or general loans", t: "On a specific loan capitalise the interest for the period, **less income** earned on funds not yet spent. On general borrowings apply the **weighted average rate** to the spending." }
      ],
      visual: {
        kind: "compare", title: "Cost or expense?",
        cols: ["Treatment", "Why"],
        rows: [
          { h: "Delivery and installation", cells: ["Cost", "Gets the asset ready to work"] },
          { h: "Testing it works", cells: ["Cost", "Part of reaching working condition"] },
          { h: "Recoverable sales tax", cells: ["Not cost", "Reclaimed from the tax authority"] },
          { h: "Training staff to use it", cells: ["Expense", "Not about the asset's condition"] },
          { h: "Interest during construction", cells: ["Cost", "Qualifying asset under IAS 23"] },
          { h: "Abnormal waste in building", cells: ["Expense", "Not a normal cost of the asset"] }
        ]
      },
      terms: [
        { t: "Property, plant and equipment", d: "Tangible items held for use in production, supply, rental or administration and expected to be used for more than one period." },
        { t: "Directly attributable cost", d: "A cost of bringing an asset to the location and condition needed for it to operate as management intends." },
        { t: "Qualifying asset", d: "An asset that necessarily takes a substantial period of time to get ready for its intended use or sale." },
        { t: "Borrowing costs", d: "Interest and other costs an entity incurs in connection with borrowing funds." },
        { t: "Capitalisation rate", d: "The weighted average interest rate on general borrowings, applied to spending on a qualifying asset." }
      ],
      example: {
        scenario: "On 1 January Caskix Co took out a $6,000,000 loan at 8% a year to build a warehouse. Work ran from 1 March to 31 December, when the warehouse was complete. Until spent, part of the loan was invested, earning $30,000 between March and December.",
        steps: [
          "The warehouse takes a substantial time to build, so it is a qualifying asset.",
          "Capitalisation starts on 1 March, when work begins: 10 months to 31 December.",
          "Interest for those months = $6,000,000 x 8% x 10/12 = $400,000.",
          "Deduct the income on funds not yet spent: $400,000 − $30,000 = $370,000.",
          "Interest for January and February, $80,000, is a finance cost."
        ],
        answer: "Capitalise $370,000 in the warehouse's cost; expense $80,000 as finance costs."
      },
      traps: [
        { wrong: "Staff training is part of getting the asset ready.", right: "Training is about people, not the asset's condition, so it is an expense." },
        { wrong: "Interest is capitalised from the date the loan is taken out.", right: "It starts only when spending, borrowing costs and work are all under way." },
        { wrong: "Dismantling costs are expensed when they are paid.", right: "Where there is an obligation, their present value is added to cost at the start." },
        { wrong: "A self-built asset includes a normal profit.", right: "Internal profit and abnormal waste are excluded." }
      ],
      check: { q: "Which is part of the cost of a new machine?", options: ["Training the operators", "Delivery to the factory", "An advertising campaign for its products"], answer: 1, why: "Delivery brings the machine to the place it will be used, so it is a directly attributable cost." }
    },
    b1b: {
      cap: "Later spending",
      tldr: "Spending after purchase is added to cost when it replaces a part or brings new benefits; day-to-day servicing is an expense.",
      icon: "cycle",
      points: [
        { h: "The recognition test", t: "Later spending is added to the asset only if it is **probable** that it brings **future economic benefits** and its **cost can be measured reliably**, the same test as for buying the asset." },
        { h: "Day-to-day servicing", t: "Repairs and maintenance, mostly labour and small parts, **keep** the asset working as before. They are **expenses** as incurred." },
        { h: "Replacing a part", t: "When a significant part is replaced, its cost is **added** to the asset and the **carrying amount of the old part is derecognised**, giving a loss if it is not yet fully depreciated." },
        { h: "Major inspections", t: "The cost of a required major inspection, such as an aircraft overhaul, is capitalised as a **separate part** and depreciated to the next inspection. Any remaining amount of the last one is derecognised." },
        { h: "Improvements", t: "Spending that extends the asset's life, raises its capacity or substantially improves its output brings new benefits, so it is **capitalised**." },
        { h: "Restoring is not improving", t: "Making good wear and damage restores what was already there. It is an expense, even if large, unless it replaces a part or meets the test." }
      ],
      visual: {
        kind: "compare", title: "Add to cost or expense?",
        cols: ["Treatment", "Reason"],
        rows: [
          { h: "Routine service and repairs", cells: ["Expense", "Keeps existing benefits"] },
          { h: "New roof replacing the old", cells: ["Add to cost", "Replaces a part; old roof derecognised"] },
          { h: "Required five-year overhaul", cells: ["Add to cost", "Separate part, depreciated to next overhaul"] },
          { h: "Extension adding floor space", cells: ["Add to cost", "New benefits: more capacity"] },
          { h: "Repainting a shop", cells: ["Expense", "Restores, adds nothing new"] }
        ]
      },
      terms: [
        { t: "Subsequent expenditure", d: "Spending on an asset after it has first been recognised." },
        { t: "Derecognition", d: "Removing an asset, or part of one, from the statement of financial position." },
        { t: "Major inspection", d: "A regular, required overhaul whose cost is treated as a separate part of an asset." }
      ],
      example: {
        scenario: "Dravell Co replaces the engine of a ship for $900,000. The old engine cost $600,000 and has a carrying amount of $150,000. In the same year it spends $40,000 on routine servicing.",
        steps: [
          "The new engine is a significant part that brings future benefits: add $900,000 to the ship.",
          "Derecognise the old engine's carrying amount of $150,000: a loss of $150,000 in profit or loss.",
          "Routine servicing keeps the ship running as before: $40,000 expense.",
          "The ship's carrying amount rises by $900,000 − $150,000 = $750,000."
        ],
        answer: "Capitalise $900,000, write off the old engine's $150,000, and expense $40,000 of servicing."
      },
      traps: [
        { wrong: "Large repairs are capitalised because they are large.", right: "Size does not decide; only new benefits or a replaced part do." },
        { wrong: "A replacement part is simply added to cost.", right: "The old part's carrying amount must also be removed." },
        { wrong: "Overhaul costs are spread as provisions in advance.", right: "There is no obligation before the work; the cost is capitalised when it is done." }
      ],
      check: { q: "How is the cost of routine servicing of machinery treated?", options: ["Added to the machine's cost", "Expensed as incurred", "Held as a provision"], answer: 1, why: "Routine servicing keeps the machine working as before and brings no new benefits, so it is an expense." }
    },
    b1c: {
      cap: "Revaluation, disposal",
      tldr: "Revaluation gains go to the surplus and losses to profit or loss, each first reversing the other; disposal gains go to profit.",
      icon: "growth",
      points: [
        { h: "A choice by class", t: "An entity may use the **cost model** or the **revaluation model**. If one asset is revalued, its **whole class** must be, and kept up to date so that carrying amounts stay close to fair value." },
        { h: "A gain", t: "An increase in value goes to **other comprehensive income** and builds the **revaluation surplus** in equity, except that it is first taken to profit or loss to the extent it **reverses** an earlier loss on the same asset." },
        { h: "A loss", t: "A decrease goes to **profit or loss**, except that it is first set against any **revaluation surplus** held for the **same asset**, through other comprehensive income." },
        { h: "Depreciation after", t: "Depreciation is then charged on the **revalued amount** over the **remaining** useful life, so it is usually higher than before." },
        { h: "Excess depreciation", t: "Each year the entity **may** transfer the extra depreciation caused by revaluing, from revaluation surplus to retained earnings, in equity. It never passes through profit or loss." },
        { h: "Disposal", t: "Gain or loss = **proceeds − carrying amount** at the date of sale, in profit or loss. Any surplus left for the asset moves to **retained earnings** in equity; it is not reclassified to profit or loss." }
      ],
      visual: {
        kind: "compare", title: "Where each change goes",
        cols: ["Goes to", "Unless"],
        rows: [
          { h: "Revaluation gain", cells: ["Other comprehensive income", "It reverses an earlier loss in profit or loss"] },
          { h: "Revaluation loss", cells: ["Profit or loss", "A surplus exists for the same asset"] },
          { h: "Excess depreciation", cells: ["Surplus to retained earnings", "The entity chooses not to transfer"] },
          { h: "Gain on disposal", cells: ["Profit or loss", "No exception"] },
          { h: "Surplus left on disposal", cells: ["Retained earnings, directly", "No exception"] }
        ]
      },
      terms: [
        { t: "Revaluation model", d: "Carrying an asset at fair value at the revaluation date less later depreciation and impairment." },
        { t: "Revaluation surplus", d: "The part of equity holding gains on revaluing assets, built up through other comprehensive income." },
        { t: "Other comprehensive income", d: "Income and expenses, such as revaluation gains, that are not recognised in profit or loss." },
        { t: "Excess depreciation", d: "The difference between depreciation on the revalued amount and depreciation on original cost." }
      ],
      example: {
        scenario: "Erdano Co bought a building for $1,000,000 with a 50-year life. After 10 years, carried at $800,000, it was revalued to $1,200,000 with 40 years left. It was sold 5 years later for $1,300,000.",
        steps: [
          "Revaluation gain = $1,200,000 − $800,000 = $400,000, to other comprehensive income and the revaluation surplus.",
          "New depreciation = $1,200,000 ÷ 40 = $30,000 a year; on cost it was $1,000,000 ÷ 50 = $20,000.",
          "Excess depreciation of $10,000 a year may be moved from the surplus to retained earnings: $50,000 over 5 years.",
          "Carrying amount at sale = $1,200,000 − 5 x $30,000 = $1,050,000.",
          "Gain on disposal = $1,300,000 − $1,050,000 = $250,000, in profit or loss.",
          "Surplus left = $400,000 − $50,000 = $350,000, moved to retained earnings."
        ],
        answer: "A $400,000 surplus, $30,000 a year of depreciation, and a $250,000 gain on disposal."
      },
      traps: [
        { wrong: "A revaluation gain is profit for the year.", right: "It goes to other comprehensive income, unless it reverses an earlier loss charged to profit." },
        { wrong: "A loss can be set against any revaluation surplus.", right: "Only against surplus held for the same asset." },
        { wrong: "The surplus is released to profit on disposal.", right: "It moves straight to retained earnings in equity." },
        { wrong: "One building of a class can be revalued alone.", right: "The whole class is revalued." }
      ],
      check: { q: "Where does a first revaluation gain on a building go?", options: ["Profit or loss", "Other comprehensive income", "Retained earnings directly"], answer: 1, why: "A gain that reverses no earlier loss goes to other comprehensive income and the revaluation surplus." }
    },
    b1d: {
      cap: "Depreciation",
      tldr: "Depreciation spreads an asset's depreciable amount over its useful life, part by part, with any change in estimate applied from now on.",
      icon: "chart",
      points: [
        { h: "What is spread", t: "The **depreciable amount**, cost or revalued amount less **residual value**, is allocated over the asset's **useful life** in a way that matches how its benefits are used." },
        { h: "Methods", t: "**Straight-line** gives an equal charge each year; **reducing balance** a fixed percentage of carrying amount; **units of production** a charge per unit made. The method is reviewed each year." },
        { h: "Land and buildings", t: "Land usually has an unlimited life and is **not depreciated**. The building on it is a separate asset that is depreciated." },
        { h: "Significant parts", t: "Each part with a cost significant to the whole is depreciated **separately** over its own life: an aircraft's body, engines and cabin, or a building's structure and lifts." },
        { h: "From when", t: "Depreciation starts when the asset is **available for use**, even if not yet used, and does not stop while it stands idle." },
        { h: "Changes in estimate", t: "Useful life, residual value and method are reviewed each year. A change is a **change in estimate**: the carrying amount is spread over the **remaining** life from now on, with no restatement." },
        { h: "After revaluation", t: "Depreciation is based on the **revalued amount** over the remaining useful life." }
      ],
      visual: {
        kind: "chart", type: "line", title: "Carrying amount of a $100,000 machine",
        x: "Year", y: "Carrying amount ($'000)",
        series: [
          { label: "Straight-line, 5 years", points: [[0, 100], [1, 80], [2, 60], [3, 40], [4, 20], [5, 0]] },
          { label: "Reducing balance, 40%", points: [[0, 100], [1, 60], [2, 36], [3, 21.6], [4, 12.96], [5, 7.78]] }
        ],
        note: "Both spread the cost; reducing balance charges more in the early years."
      },
      terms: [
        { t: "Depreciation", d: "The systematic allocation of an asset's depreciable amount over its useful life." },
        { t: "Depreciable amount", d: "The cost of an asset, or its revalued amount, less its residual value." },
        { t: "Residual value", d: "What the entity would get now for the asset, less disposal costs, if it were already as old as at the end of its useful life." },
        { t: "Useful life", d: "The period over which an asset is expected to be available for use, or the units it is expected to produce." },
        { t: "Change in accounting estimate", d: "A change in a judgement such as useful life, applied from now on without restating earlier years." }
      ],
      example: {
        scenario: "Feldira Co bought a machine on 1 January 20X1 for $250,000: life 10 years, residual value $10,000, straight-line. On 1 January 20X4 it decided the remaining life was 4 years, with no residual value.",
        steps: [
          "Annual charge to 20X3 = ($250,000 − $10,000) ÷ 10 = $24,000.",
          "Carrying amount at 1 January 20X4 = $250,000 − 3 x $24,000 = $178,000.",
          "The change in life and residual value is a change in estimate, applied from 20X4.",
          "New annual charge = $178,000 ÷ 4 = $44,500."
        ],
        answer: "Depreciation is $44,500 a year from 20X4; the earlier years are not restated."
      },
      traps: [
        { wrong: "A change of useful life is corrected back to the start.", right: "It is a change in estimate, spread over the remaining life from now on." },
        { wrong: "An idle asset is not depreciated.", right: "Depreciation continues while it is available for use." },
        { wrong: "Land and buildings are depreciated together.", right: "Land is usually not depreciated; buildings are." },
        { wrong: "An aircraft is depreciated over one life.", right: "Significant parts with different lives are depreciated separately." }
      ],
      check: { q: "A machine costs $80,000, has a residual value of $8,000 and a life of 6 years. What is the straight-line charge?", options: ["$13,333", "$12,000", "$14,667"], answer: 1, why: "($80,000 − $8,000) ÷ 6 = $12,000 a year." }
    },
    b1e: {
      cap: "Investment property",
      tldr: "Property held to earn rent or for capital growth is investment property, measured at fair value through profit or loss or at cost.",
      icon: "building",
      points: [
        { h: "What it is", t: "Land or buildings held to earn **rentals**, for **capital appreciation**, or both, rather than for use in the business or for sale in the ordinary course of business (IAS 40)." },
        { h: "What it is not", t: "**Owner-occupied** property is IAS 16 property, plant and equipment. Property held for sale in the ordinary course of business, as by a developer, is **inventory**." },
        { h: "Why treat it differently", t: "Its cash flows come from rent and value **independently** of the business's other assets, so its **fair value** and changes in it tell users more than depreciation of cost." },
        { h: "First measured", t: "At **cost**, including transaction costs such as legal fees and property transfer taxes." },
        { h: "Fair value model", t: "Remeasured to **fair value** at each reporting date; every gain or loss goes to **profit or loss**. **No depreciation** is charged." },
        { h: "Cost model", t: "Measured as under IAS 16's cost model: cost less depreciation and impairment, with the fair value **disclosed**. The model chosen applies to **all** investment property." },
        { h: "Owner-occupied to investment", t: "On a change of use to investment property at fair value, the property is first **revalued under IAS 16**: the gain goes to **other comprehensive income**, then later changes to profit or loss." },
        { h: "Investment to owner-occupied", t: "From fair value: the fair value at the date of change becomes its **deemed cost** under IAS 16, depreciated from then on." }
      ],
      visual: {
        kind: "compare", title: "Fair value model or cost model",
        cols: ["Fair value model", "Cost model"],
        rows: [
          { h: "Measured at", cells: ["Fair value each reporting date", "Cost less depreciation and impairment"] },
          { h: "Depreciation", cells: ["None", "Charged as under IAS 16"] },
          { h: "Changes in value", cells: ["Profit or loss", "Not recognised, fair value disclosed"] },
          { h: "Applies to", cells: ["All investment property", "All investment property"] }
        ]
      },
      terms: [
        { t: "Investment property", d: "Land or buildings held to earn rentals or for capital appreciation, not for use in the business or sale in the ordinary course of business." },
        { t: "Owner-occupied property", d: "Property held for use in producing goods or services or for administration." },
        { t: "Fair value model", d: "Measuring investment property at fair value at each reporting date, with changes in profit or loss." },
        { t: "Deemed cost", d: "An amount used as an asset's cost from a given date, such as fair value at a change of use." }
      ],
      example: {
        scenario: "On 1 January Gendov Co bought an office block to let out, for $4,000,000 plus legal fees of $100,000. It uses the fair value model. At 31 December the block's fair value is $4,500,000. Its life is 40 years.",
        steps: [
          "The block is held to earn rent, so it is investment property.",
          "Initial cost = $4,000,000 + $100,000 = $4,100,000.",
          "At the year end it is remeasured to $4,500,000.",
          "Gain = $4,500,000 − $4,100,000 = $400,000, in profit or loss.",
          "No depreciation is charged under the fair value model."
        ],
        answer: "Investment property $4,500,000 and a $400,000 gain in profit or loss; no depreciation."
      },
      traps: [
        { wrong: "Fair value gains go to the revaluation surplus.", right: "Under IAS 40's fair value model they go to profit or loss." },
        { wrong: "Investment property at fair value is still depreciated.", right: "No depreciation is charged under the fair value model." },
        { wrong: "A building the business uses can be investment property.", right: "Owner-occupied property is property, plant and equipment." },
        { wrong: "Different models can be used for different properties.", right: "One model applies to all investment property." }
      ],
      check: { q: "Under IAS 40's fair value model, where does a gain in fair value go?", options: ["Other comprehensive income", "Profit or loss", "Retained earnings directly"], answer: 1, why: "All changes in the fair value of investment property under the fair value model go to profit or loss." }
    }
  },
  questions: [
    {
      id: "b1a-01", o: "b1a", type: "num", marks: 2, diff: 2,
      stem: "Hirmeth Co bought a machine. The costs it incurred are shown below. The sales tax is recoverable. At what amount is the machine first recognised? Give your answer to the nearest $.",
      table: { caption: "Costs of the new machine", head: ["Item", "$"], rows: [["List price", 500000], ["Trade discount given", "(50,000)"], ["Sales tax", 90000], ["Delivery to the factory", 12000], ["Installation", 20000], ["Testing before use", 5000], ["Training the operators", 8000], ["Share of general administration costs", 15000]] },
      answer: { value: 487000, dp: 0, unit: "$" },
      steps: [
        "Purchase price after the trade discount = $500,000 − $50,000 = $450,000.",
        "Add the directly attributable costs: delivery $12,000, installation $20,000, testing $5,000 = $37,000.",
        "Leave out recoverable sales tax, training and general administration.",
        "Cost = $450,000 + $37,000 = $487,000."
      ],
      why: "IAS 16 cost is the purchase price net of trade discounts, plus costs of bringing the asset to working condition. Recoverable taxes, training and general overheads are not part of it.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-02", o: "b1a", type: "mc", marks: 2, diff: 2,
      stem: "Indett Co built a storage tank for its own use. It used materials costing $300,000, of which $25,000 were wasted when a pipe burst in an unusual accident. Labour was $180,000, directly attributable overheads $60,000 and a share of general administration $40,000. Indett would have charged a customer a profit of $50,000. What is the cost of the tank?",
      options: ["$515,000", "$540,000", "$555,000", "$565,000"],
      answer: 0,
      wrong: { 1: "This includes the $25,000 of abnormal waste, which is an expense.", 2: "This adds the $40,000 of general administration, which is not directly attributable.", 3: "This adds the $50,000 profit; an entity cannot make a profit from itself." },
      why: "A self-constructed asset costs its materials, labour and directly attributable overheads: $300,000 − $25,000 + $180,000 + $60,000 = $515,000. Abnormal waste, general overheads and internal profit are excluded.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-03", o: "b1a", type: "num", marks: 2, diff: 2,
      stem: "On 1 April 20X5 Jaltona Co borrowed $5,000,000 at 9% a year to build a factory, a qualifying asset. Construction began on 1 June 20X5 and was still in progress at the year end, 31 December 20X5. Until it was spent, part of the loan was invested, earning $20,000 in the period of construction. What borrowing costs are capitalised for 20X5? Give your answer to the nearest $.",
      answer: { value: 242500, dp: 0, unit: "$" },
      steps: [
        "Capitalisation starts on 1 June, when work begins: 7 months to 31 December.",
        "Interest for those months = $5,000,000 x 9% x 7/12 = $262,500.",
        "Deduct the investment income on funds not yet spent: $262,500 − $20,000 = $242,500."
      ],
      why: "IAS 23 capitalises interest on a specific loan from the date spending, borrowing and work have all begun, less income earned on the borrowed funds not yet used. Interest for April and May is a finance cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-04", o: "b1a", type: "mc", marks: 2, diff: 3,
      stem: "Kordel Co finances a qualifying asset from its general borrowings. It spent $3,000,000 on the asset on 1 January, and the asset was still under construction all year. Its general borrowings, unchanged during the year, were as below. What borrowing costs are capitalised for the year?",
      table: { caption: "General borrowings", head: ["Loan", "Amount $", "Interest rate"], rows: [["Bank loan", 4000000, "6%"], ["Loan notes", 6000000, "9%"]] },
      options: ["$234,000", "$225,000", "$270,000", "$180,000"],
      answer: 0,
      wrong: { 1: "This uses the simple average of the two rates, 7.5%, instead of the weighted average.", 2: "This uses the higher rate, 9%, only.", 3: "This uses the lower rate, 6%, only." },
      why: "Capitalisation rate = ($240,000 + $540,000) ÷ $10,000,000 = 7.8%. Capitalised = $3,000,000 x 7.8% = $234,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-05", o: "b1a", type: "mc", marks: 2, diff: 3,
      stem: "Listona Co borrowed $8,000,000 at 6% a year on 1 January to build a qualifying asset, and work began that day. Work stopped for three months in the middle of the year because of a strike, and no technical or administrative work was done in that time. The asset was not complete at the year end. What borrowing costs are capitalised for the year?",
      options: ["$480,000", "$400,000", "$120,000", "$360,000"],
      answer: 3,
      wrong: { 0: "This capitalises the interest for the strike, when active work had stopped.", 1: "This capitalises ten months instead of nine.", 2: "This is the interest for the three months of the strike, which is expensed, not capitalised." },
      why: "Capitalisation is suspended during extended periods when active development stops: $8,000,000 x 6% x 9/12 = $360,000. The $120,000 for the strike is a finance cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-06", o: "b1a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are included in the cost of a new piece of plant?",
      options: ["Fees paid to the engineer who supervised its installation", "Import duty that cannot be recovered", "Costs of advertising the products it will make", "Losses made while output built up to the normal level", "Recoverable sales tax on the purchase"],
      answer: [0, 1],
      wrong: { 2: "Advertising is a selling cost, not a cost of the asset.", 3: "Initial operating losses are expenses; the asset was already ready for use.", 4: "Recoverable sales tax is reclaimed, so it is not part of what the asset cost." },
      why: "Professional fees for installation and non-recoverable purchase taxes are directly attributable costs of bringing the plant to working condition.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-07", o: "b1a", type: "match", marks: 2, diff: 2,
      stem: "Mispux Co has bought and set up a new production line. Is each cost included in the cost of the asset?",
      rows: ["Preparing the site and laying foundations", "A party to open the new production line", "Moving staff from another site to work on the line", "Salaries of the staff who built the line, for the time spent building it"],
      cols: ["Included", "Not included"],
      answer: [0, 1, 1, 0],
      why: "Site preparation and the staff costs of building the asset are directly attributable. Opening events and relocating staff are not needed to bring the asset to working condition.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-08", o: "b1a", type: "mc", marks: 2, diff: 3,
      stem: "Nordett Co built an offshore platform for $5,000,000. It is legally required to remove the platform in 10 years, at an expected cost of $2,000,000. The discount factor for 10 years at its rate of 8% is 0.463. At what amount is the platform first recognised?",
      options: ["$7,000,000", "$5,926,000", "$5,000,000", "$4,074,000"],
      answer: 1,
      wrong: { 0: "This adds the removal cost without discounting it.", 2: "This leaves out the removal obligation, which forms part of cost.", 3: "This deducts the present value of the removal cost instead of adding it." },
      why: "The present value of an unavoidable removal cost is added to the asset and recognised as a provision: $2,000,000 x 0.463 = $926,000; cost = $5,000,000 + $926,000 = $5,926,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-09", o: "b1a", type: "mc", marks: 2, diff: 1,
      stem: "When must an entity stop capitalising borrowing costs on a qualifying asset?",
      options: ["When the loan is repaid", "When the asset is first used", "When the year ends", "When substantially all the work to get the asset ready is complete"],
      answer: 3,
      wrong: { 0: "The loan may run long after the asset is ready; the test is the asset, not the loan.", 1: "Capitalisation stops when the asset is ready, even if it is not yet used.", 2: "The year end is not a reason to stop; work in progress carries on capitalising." },
      why: "IAS 23 stops capitalisation when substantially all the activities needed to prepare the asset for use or sale are complete. Later interest is a finance cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-10", o: "b1a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is a qualifying asset under IAS 23?",
      options: ["A power station that takes three years to build", "A machine bought ready to use", "Inventory made in large numbers each week", "Shares bought as an investment"],
      answer: 0,
      wrong: { 1: "An asset ready for use when bought takes no time to prepare.", 2: "Goods produced routinely over short periods are not qualifying assets.", 3: "Financial assets are not qualifying assets." },
      why: "A qualifying asset necessarily takes a substantial period of time to get ready for its intended use or sale, as a power station does.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-11", o: "b1a", type: "mc", marks: 2, diff: 1,
      stem: "Consider these statements about the cost of property, plant and equipment. 1. Sales tax that the buyer can recover is excluded. 2. Import duties that cannot be recovered are included. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: non-refundable duties are part of the purchase price.", 1: "Statement 1 is also correct: recoverable tax is reclaimed, so it is not a cost.", 3: "Both statements follow IAS 16." },
      why: "Cost includes import duties and non-refundable purchase taxes, because the entity bears them; taxes it can reclaim are not a cost of the asset.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-12", o: "b1a", type: "num", marks: 2, diff: 2,
      stem: "Olbor Co bought a building for its own use for $2,000,000. It also paid legal fees of $40,000, a property transfer tax of $80,000 and $30,000 to clear the site. It spent $25,000 moving its staff in and $10,000 on an opening event. At what amount is the building first recognised? Give your answer to the nearest $.",
      answer: { value: 2150000, dp: 0, unit: "$" },
      steps: [
        "Purchase price = $2,000,000.",
        "Add legal fees $40,000, transfer tax $80,000 and site clearance $30,000: $150,000.",
        "Moving staff and the opening event are expenses.",
        "Cost = $2,000,000 + $150,000 = $2,150,000."
      ],
      why: "Professional fees, non-refundable taxes and site preparation are directly attributable costs. Relocation and opening events are not needed to make the building ready for use.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-13", o: "b1a", type: "mc", marks: 2, diff: 1,
      stem: "Under IAS 23, borrowing costs directly attributable to building a qualifying asset ________. Which words correctly complete this sentence?",
      options: ["may be capitalised or expensed", "must be capitalised", "must be expensed", "are shown in other comprehensive income"],
      answer: 1,
      wrong: { 0: "IAS 23 allows no choice: such borrowing costs are capitalised.", 2: "Only borrowing costs not attributable to a qualifying asset are expensed.", 3: "Borrowing costs never go to other comprehensive income." },
      why: "IAS 23 requires borrowing costs directly attributable to the acquisition, construction or production of a qualifying asset to be capitalised as part of its cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-14", o: "b1a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT part of the cost of a warehouse a company builds for itself?",
      options: ["Bricks and steel used", "Wages of the building team", "Hire of a crane used on the site", "A normal profit margin on the work"],
      answer: 3,
      wrong: { 0: "Materials used are a direct cost of the asset.", 1: "Labour spent on building the asset is directly attributable.", 2: "Equipment hired for the construction is a directly attributable cost." },
      why: "A company cannot make a profit by building for itself, so any internal profit is excluded from the cost of a self-constructed asset.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-15", o: "b1a", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about borrowing costs true or false?",
      rows: ["Capitalisation starts as soon as the loan is taken out", "Income earned on unspent specific borrowings reduces the amount capitalised", "Capitalisation is suspended during a planned pause that is a normal part of the process", "A weighted average rate is used for general borrowings"],
      cols: ["True", "False"],
      answer: [1, 0, 1, 0],
      why: "Capitalisation needs spending, borrowing costs and work all under way. Investment income on unspent specific funds is deducted. Temporary delays that are a necessary part of the process do not suspend capitalisation.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1b-01", o: "b1b", type: "mc", marks: 2, diff: 1,
      stem: "Pombor Co pays a contractor each month to service its delivery vans, replacing oil, filters and brake pads. How is this cost treated?",
      options: ["Charged to profit or loss as incurred", "Held as a prepayment until the vans are sold", "Added to the cost of the vans", "Deducted from the revaluation surplus"],
      answer: 0,
      wrong: { 1: "The servicing is used up as the vans run; nothing is carried forward.", 2: "Routine servicing keeps the vans running as before; it brings no new benefits.", 3: "The vans are not revalued, and servicing is never charged to a surplus." },
      why: "IAS 16 treats day-to-day servicing, mostly labour, consumables and small parts, as an expense when incurred.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1b-02", o: "b1b", type: "num", marks: 2, diff: 2,
      stem: "Quelbor Co replaced the roof of its factory for $300,000. The old roof, accounted for as a separate part, had a carrying amount of $40,000 when it was removed. In the same year Quelbor spent $15,000 repairing broken windows. What is the total charged to profit or loss for these items, before depreciation of the new roof? Give your answer to the nearest $.",
      answer: { value: 55000, dp: 0, unit: "$" },
      steps: [
        "The new roof replaces a significant part: capitalise $300,000.",
        "Derecognise the old roof: its $40,000 carrying amount is a loss.",
        "Window repairs restore the building: $15,000 expense.",
        "Total charged = $40,000 + $15,000 = $55,000."
      ],
      why: "A replaced part's carrying amount is derecognised when the new part is capitalised; repairs that only restore are expenses.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1b-03", o: "b1b", type: "mc", marks: 2, diff: 2,
      stem: "Rambor Co's aircraft must have a major inspection every four years. The first inspection after purchase cost $800,000 and was completed on 1 January. What is the charge to profit or loss for the inspection in the year to 31 December?",
      options: ["$800,000", "$200,000", "Nil", "$160,000"],
      answer: 1,
      wrong: { 0: "This expenses the inspection at once; IAS 16 capitalises it as a separate part.", 2: "The capitalised inspection is depreciated, so there is a charge.", 3: "This spreads the cost over five years; the next inspection is due in four." },
      why: "A major inspection is capitalised as a part of the aircraft and depreciated to the next inspection: $800,000 ÷ 4 = $200,000 a year.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1b-04", o: "b1b", type: "match", marks: 2, diff: 2,
      stem: "Should each cost Siskon Co incurred on its hotel be added to the cost of the building or expensed?",
      rows: ["A new wing adding 40 bedrooms", "Repainting the corridors", "Replacing the lifts, a separate part, at the end of their life", "Fixing a leaking pipe"],
      cols: ["Add to cost", "Expense"],
      answer: [0, 1, 0, 1],
      why: "More capacity and the replacement of a significant part bring future benefits and are capitalised. Repainting and fixing leaks only keep the hotel as it was.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1b-05", o: "b1b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following costs incurred after an asset was bought are capitalised?",
      options: ["Upgrading a machine so that it produces 30% more each hour", "Replacing the worn tyres on a delivery lorry", "Relining a furnace, a significant part with its own life", "Monthly cleaning of a production line", "Repairing a dent in a company car"],
      answer: [0, 2],
      wrong: { 1: "Tyres are small parts replaced routinely, so this is day-to-day servicing.", 3: "Cleaning keeps the line working as before.", 4: "Repairing damage restores the car; it adds nothing new." },
      why: "Spending that raises capacity, or replaces a significant part with its own useful life, gives probable future benefits and is added to the asset's cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1b-06", o: "b1b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1. When a significant part of an asset is replaced, the carrying amount of the old part is derecognised. 2. Spending on an asset after purchase is capitalised whenever it is large. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: size does not decide; only future benefits do.", 2: "Statement 2 is wrong: a large repair that only restores the asset is an expense.", 3: "Statement 1 is correct: the old part must be removed when the new one is capitalised." },
      why: "Later spending is capitalised only if it meets the recognition test of probable future benefits and reliable cost. Replacing a part means derecognising the old one.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1b-07", o: "b1b", type: "mc", marks: 2, diff: 2,
      stem: "Toskor Co spent $250,000 on new software controls for a printing press, extending its useful life by four years. How should the spending be treated?",
      options: ["Added to the cost of the press", "Expensed, as the press already existed", "Shown as a separate intangible asset", "Held as a provision until the end of the press's life"],
      answer: 0,
      wrong: { 1: "Spending on an existing asset is capitalised if it brings new benefits, as here.", 2: "Controls built into the press are part of it, not a separate intangible.", 3: "A provision is a liability; this is spending already incurred." },
      why: "Extending an asset's useful life gives future economic benefits beyond those first expected, so the cost is added to the asset.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1b-08", o: "b1b", type: "mc", marks: 2, diff: 1,
      stem: "Under IAS 16, the costs of day-to-day servicing of an item of property, plant and equipment are ________. Which words correctly complete this sentence?",
      options: ["capitalised as a separate part", "credited to the revaluation surplus", "added to the asset's residual value", "recognised in profit or loss as incurred"],
      answer: 3,
      wrong: { 0: "Only significant parts and major inspections are capitalised separately.", 1: "Costs are never credited to a surplus.", 2: "Servicing does not change what the asset will be worth at the end of its life." },
      why: "Day-to-day servicing keeps the asset working; it creates no new future benefits, so it is an expense in profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1b-09", o: "b1b", type: "num", marks: 2, diff: 2,
      stem: "Ulbor Co's machine has a carrying amount of $500,000, which includes $30,000 for its motor, a separate part. The motor is replaced with a new one costing $120,000. What is the machine's carrying amount immediately after the replacement? Give your answer to the nearest $.",
      answer: { value: 590000, dp: 0, unit: "$" },
      steps: [
        "Derecognise the old motor: $500,000 − $30,000 = $470,000.",
        "Add the new motor: $470,000 + $120,000 = $590,000."
      ],
      why: "The new part is capitalised and the carrying amount of the part it replaces is removed, so the asset is not carrying two motors.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1b-10", o: "b1b", type: "mc", marks: 2, diff: 3,
      stem: "Vespano Co expects to overhaul its kilns in three years' time, at a cost of $600,000. It has no legal or other obligation to do so. What should it recognise now?",
      options: ["A provision of $600,000", "A provision building up by $200,000 a year", "Nothing until the overhaul is carried out", "A reduction of $600,000 in the kilns' cost"],
      answer: 2,
      wrong: { 0: "With no present obligation, there is no liability; Vespano could avoid the spending.", 1: "Building up a provision for future repairs is not allowed without an obligation.", 3: "The kilns' cost is unaffected by planned future work." },
      why: "There is no present obligation, so no provision. When the overhaul is done its cost is capitalised as a part of the kilns and depreciated to the next overhaul.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1b-11", o: "b1b", type: "mc", marks: 2, diff: 3,
      stem: "Weldano Co capitalised a required inspection of its ship for $400,000, to be depreciated over four years to the next one. After three years an early inspection was carried out for $460,000. How much is written off for the earlier inspection?",
      options: ["$300,000", "$400,000", "$100,000", "Nil"],
      answer: 2,
      wrong: { 0: "This is the depreciation already charged, not what is left.", 1: "This is the original cost; three years of it have already been depreciated.", 3: "The remaining carrying amount must be derecognised when a new inspection is capitalised." },
      why: "Carrying amount of the old inspection = $400,000 − 3 x $100,000 = $100,000, derecognised as a loss; the new $460,000 inspection is capitalised.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1b-12", o: "b1b", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about spending on assets after purchase true or false?",
      rows: ["Later spending meets the same recognition test as buying an asset", "A major inspection is depreciated over the asset's whole remaining life", "Small parts replaced often are usually expensed", "An extension that adds capacity is an expense"],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Later spending is capitalised only if probable future benefits flow and cost is reliable. An inspection is depreciated to the next one. Small routine parts are servicing. Added capacity brings new benefits, so it is capitalised.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1b-13", o: "b1b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT added to the carrying amount of a building?",
      options: ["A new floor built on top, adding office space", "Replacing the heating system, a separate part", "Redecorating the reception area", "Installing a lift where there was none"],
      answer: 2,
      wrong: { 0: "Extra floor space is new capacity, so it is capitalised.", 1: "A replaced significant part is capitalised, the old one derecognised.", 3: "A new lift is an addition that brings future benefits." },
      why: "Redecorating restores the building's appearance without adding capacity or replacing a part, so it is an expense.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1b-14", o: "b1b", type: "mc", marks: 2, diff: 3,
      stem: "During the year Yarmon Co spent $90,000 adding a mezzanine floor to its warehouse, $12,000 on routine maintenance and $70,000 replacing conveyor belts, a separate part whose old carrying amount was $8,000. What is the total charged to profit or loss for these items, before depreciation of the new items?",
      options: ["$12,000", "$20,000", "$82,000", "$90,000"],
      answer: 1,
      wrong: { 0: "This leaves out the $8,000 carrying amount of the old belts, which is derecognised.", 2: "This expenses the new belts; a replaced part is capitalised.", 3: "This expenses the mezzanine, which adds capacity and is capitalised." },
      why: "Maintenance of $12,000 is an expense and the old belts' $8,000 carrying amount is written off: $20,000. The mezzanine and new belts are capitalised.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-01", o: "b1c", type: "num", marks: 2, diff: 1,
      stem: "Zordona Co bought land for $600,000. Two years later it adopted the revaluation model for land, and the land was valued at $950,000. There have been no earlier revaluations. What amount is recognised in other comprehensive income? Give your answer to the nearest $.",
      answer: { value: 350000, dp: 0, unit: "$" },
      steps: [
        "Land is not depreciated, so its carrying amount is still $600,000.",
        "Gain = $950,000 − $600,000 = $350,000.",
        "No earlier loss is reversed, so all of it goes to other comprehensive income and the revaluation surplus."
      ],
      why: "A revaluation increase is recognised in other comprehensive income and built up in the revaluation surplus, unless it reverses a loss previously charged to profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-02", o: "b1c", type: "mc", marks: 2, diff: 2,
      stem: "Aldux Co revalued a plot of land upwards by $200,000 two years ago, creating a revaluation surplus for it. This year the land's value fell by $260,000. How much of the fall is charged to profit or loss?",
      options: ["$60,000", "$260,000", "Nil", "$200,000"],
      answer: 0,
      wrong: { 1: "This ignores the surplus of $200,000 held for the same land, which absorbs the first part of the loss.", 2: "The surplus covers only $200,000 of the $260,000 loss.", 3: "This is the part set against the surplus through other comprehensive income." },
      why: "A revaluation loss is first set against any surplus held for the same asset, through other comprehensive income: $200,000. The remaining $60,000 is charged to profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-03", o: "b1c", type: "mc", marks: 2, diff: 3,
      stem: "Last year Basten Co revalued a plot of land downwards by $100,000, charging the loss to profit or loss. This year the land's value rose by $150,000. How is this year's gain recognised?",
      options: ["$150,000 in other comprehensive income", "$150,000 in profit or loss", "$50,000 in profit or loss and $100,000 in other comprehensive income", "$100,000 in profit or loss and $50,000 in other comprehensive income"],
      answer: 3,
      wrong: { 0: "The part of the gain that reverses last year's loss in profit or loss is credited to profit or loss.", 1: "Only the reversal of the earlier loss goes to profit or loss; the rest builds the revaluation surplus.", 2: "This reverses the split: the earlier loss was $100,000, so that is the amount credited to profit or loss." },
      why: "A revaluation gain is credited to profit or loss to the extent it reverses a loss on the same asset charged there before: $100,000. The remaining $50,000 goes to other comprehensive income.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-04", o: "b1c", type: "num", marks: 2, diff: 2,
      stem: "Cespon Co bought a building for $2,000,000 with a 50-year life and no residual value. After 10 years it revalued the building to $2,400,000, with no change in its total life. What is the annual depreciation charge after the revaluation? Give your answer to the nearest $.",
      answer: { value: 60000, dp: 0, unit: "$" },
      steps: [
        "Remaining useful life = 50 − 10 = 40 years.",
        "Depreciation = $2,400,000 ÷ 40 = $60,000 a year."
      ],
      why: "After revaluation, depreciation is based on the revalued amount spread over the remaining useful life.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-05", o: "b1c", type: "mc", marks: 2, diff: 2,
      stem: "Dortari Co bought a building for $3,000,000 with a 60-year life and no residual value. After 20 years it was revalued to $3,200,000. Dortari transfers excess depreciation each year. What is the annual transfer from the revaluation surplus to retained earnings?",
      options: ["$50,000", "$80,000", "$30,000", "$5,000"],
      answer: 2,
      wrong: { 0: "This is depreciation on the original cost, not the excess.", 1: "This is the whole new depreciation charge on the revalued amount.", 3: "This spreads the $200,000 rise in value over 40 years; the surplus is $1,200,000, measured from the carrying amount." },
      why: "Carrying amount before = $3,000,000 − 20 x $50,000 = $2,000,000; new depreciation = $3,200,000 ÷ 40 = $80,000; excess = $80,000 − $50,000 = $30,000, transferred in equity.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-06", o: "b1c", type: "num", marks: 2, diff: 2,
      stem: "Eldux Co revalued a building to $900,000 on 1 January 20X4, with 30 years of remaining life. It sold the building on 1 January 20X7 for $870,000. What is the gain on disposal recognised in profit or loss? Give your answer to the nearest $.",
      answer: { value: 60000, dp: 0, unit: "$" },
      steps: [
        "Depreciation = $900,000 ÷ 30 = $30,000 a year.",
        "Carrying amount after three years = $900,000 − 3 x $30,000 = $810,000.",
        "Gain on disposal = $870,000 − $810,000 = $60,000."
      ],
      why: "A gain or loss on disposal is the proceeds less the carrying amount at the date of sale, recognised in profit or loss. The revaluation surplus does not form part of it.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-07", o: "b1c", type: "mc", marks: 2, diff: 2,
      stem: "When a revalued asset is sold, what happens to the revaluation surplus that remains for it?",
      options: ["It is credited to profit or loss as part of the gain", "It stays in the revaluation surplus permanently", "It is set against the revaluation surplus of other assets", "It is transferred directly to retained earnings"],
      answer: 3,
      wrong: { 0: "IAS 16 does not allow the surplus to be reclassified to profit or loss.", 1: "Once the asset has gone, the surplus is realised and moves to retained earnings.", 2: "Each asset's surplus belongs to that asset; it is not offset against others." },
      why: "On disposal the surplus is realised. It is moved within equity, from revaluation surplus to retained earnings, without passing through profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-08", o: "b1c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are rules of the revaluation model in IAS 16?",
      options: ["If one item is revalued, its whole class must be revalued", "Revaluations must be regular enough that carrying amounts stay close to fair value", "Revaluations must take place every year", "Only assets that have risen in value may be revalued", "Revalued assets are no longer depreciated"],
      answer: [0, 1],
      wrong: { 2: "Assets whose values change little may be revalued every three to five years; yearly is needed only for volatile values.", 3: "Cherry-picking gains is what the class rule prevents; falls in value are recognised too.", 4: "Revalued assets are depreciated on their revalued amount." },
      why: "IAS 16 requires the whole class to be revalued, to stop selective revaluation, and keeps values up to date so the carrying amount is not materially different from fair value.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-09", o: "b1c", type: "match", marks: 2, diff: 2,
      stem: "Where is each item recognised?",
      rows: ["A first revaluation gain on a building", "A gain on selling a machine", "A revaluation loss on land with no surplus for it", "Excess depreciation transferred from the surplus"],
      cols: ["Profit or loss", "Other comprehensive income", "Within equity only"],
      answer: [1, 0, 0, 2],
      why: "Revaluation gains go to other comprehensive income; losses with no surplus to absorb them, and disposal gains, go to profit or loss. The excess depreciation transfer is a movement between reserves in equity.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-10", o: "b1c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1. A company may revalue its head office building without revaluing its other land and buildings. 2. Revaluation gains are shown in other comprehensive income as items that will not be reclassified to profit or loss. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: the whole class of land and buildings must be revalued.", 2: "Statement 1 is wrong: revaluation is by class, not by single asset.", 3: "Statement 2 is correct: the surplus moves to retained earnings, never to profit or loss." },
      why: "IAS 16 requires the entire class to be revalued, and its revaluation gains are never reclassified to profit or loss, so they are presented as items that will not be reclassified.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-11", o: "b1c", type: "mc", marks: 2, diff: 1,
      stem: "Gains on revaluing property, plant and equipment are built up in equity in the ________. Which words correctly complete this sentence?",
      options: ["revaluation surplus", "retained earnings", "share premium", "capital redemption reserve"],
      answer: 0,
      wrong: { 1: "Retained earnings receives the surplus only as it is realised.", 2: "Share premium holds amounts paid for shares above their nominal value.", 3: "That reserve arises on buying back shares, not on revaluation." },
      why: "Revaluation gains go through other comprehensive income into the revaluation surplus, a separate reserve within equity.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-12", o: "b1c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT true of the revaluation model?",
      options: ["The revalued amount is fair value at the revaluation date", "Depreciation is charged on the revalued amount", "A revaluation loss can be set against the surplus held for another asset", "The surplus may be transferred to retained earnings as the asset is used"],
      answer: 2,
      wrong: { 0: "Under the revaluation model the asset is carried at fair value at the revaluation date, less later depreciation.", 1: "Depreciation follows the revalued amount over the remaining life.", 3: "IAS 16 allows the excess depreciation to be transferred each year." },
      why: "A revaluation loss may be absorbed only by surplus held for the same asset; any further loss goes to profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-13", o: "b1c", type: "mc", marks: 2, diff: 3,
      stem: "On 1 January 20X1 Heldan Co revalued a building, creating a surplus of $400,000. It transfers excess depreciation of $10,000 a year to retained earnings. There have been no other revaluations. What is the revaluation surplus for the building at 31 December 20X3?",
      options: ["$400,000", "$340,000", "$430,000", "$370,000"],
      answer: 3,
      wrong: { 0: "This ignores the three annual transfers to retained earnings.", 1: "This transfers $20,000 a year instead of $10,000.", 2: "This adds the transfers to the surplus instead of deducting them." },
      why: "Three years of transfers: $400,000 − 3 x $10,000 = $370,000. The transfers move realised surplus to retained earnings.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-14", o: "b1c", type: "num", marks: 2, diff: 2,
      stem: "Ispano Co's machine cost $500,000 and has accumulated depreciation of $150,000. Ispano adopts the revaluation model for its class of machines, and the machine is valued at $480,000. There have been no earlier revaluations. What is the revaluation gain? Give your answer to the nearest $.",
      answer: { value: 130000, dp: 0, unit: "$" },
      steps: [
        "Carrying amount = $500,000 − $150,000 = $350,000.",
        "Revaluation gain = $480,000 − $350,000 = $130,000, to other comprehensive income."
      ],
      why: "The gain is the revalued amount less the carrying amount at the revaluation date, not less the original cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-15", o: "b1c", type: "mc", marks: 2, diff: 3,
      stem: "Jaskent Co bought land for $700,000 and later revalued it to $1,000,000. It has now sold the land for $1,050,000. What gain is recognised in profit or loss on the sale?",
      options: ["$350,000", "$50,000", "$300,000", "Nil"],
      answer: 1,
      wrong: { 0: "This measures the gain from original cost and so releases the surplus through profit or loss.", 2: "This is the revaluation surplus, which moves to retained earnings, not profit or loss.", 3: "The sale price exceeds the carrying amount, so there is a gain." },
      why: "Gain on disposal = proceeds $1,050,000 − carrying amount $1,000,000 = $50,000. The $300,000 surplus moves directly to retained earnings.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1d-01", o: "b1d", type: "num", marks: 2, diff: 1,
      stem: "Kermura Co bought a machine for $84,000. It expects to use it for six years and then sell it for $6,000. It uses the straight-line method. What is the annual depreciation charge? Give your answer to the nearest $.",
      answer: { value: 13000, dp: 0, unit: "$" },
      steps: [
        "Depreciable amount = $84,000 − $6,000 = $78,000.",
        "Annual charge = $78,000 ÷ 6 = $13,000."
      ],
      why: "Straight-line depreciation spreads the depreciable amount, cost less residual value, evenly over the useful life.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1d-02", o: "b1d", type: "mc", marks: 2, diff: 2,
      stem: "Lolvane Co bought a vehicle for $64,000 at the start of year 1 and depreciates it at 25% a year on the reducing balance. What is the depreciation charge for year 3?",
      options: ["$9,000", "$12,000", "$16,000", "$27,000"],
      answer: 0,
      wrong: { 1: "This is the charge for year 2.", 2: "This applies 25% to the original cost, as if the method were straight-line.", 3: "This is the carrying amount at the end of year 3, not the charge." },
      why: "Carrying amounts: $64,000, then $48,000 after year 1 and $36,000 after year 2. Year 3 charge = 25% x $36,000 = $9,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1d-03", o: "b1d", type: "num", marks: 2, diff: 2,
      stem: "Mostrel Co bought a press for $450,000. It expects the press to make 200,000 units over its life and then to have a residual value of $50,000. In the first year it made 36,000 units. Using the units of production method, what is the depreciation charge for the first year? Give your answer to the nearest $.",
      answer: { value: 72000, dp: 0, unit: "$" },
      steps: [
        "Depreciable amount = $450,000 − $50,000 = $400,000.",
        "Charge per unit = $400,000 ÷ 200,000 = $2.",
        "First-year charge = 36,000 x $2 = $72,000."
      ],
      why: "The units of production method matches depreciation to the use of the asset: depreciable amount ÷ total expected units x units made.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1d-04", o: "b1d", type: "mc", marks: 2, diff: 3,
      stem: "Nolvar Co bought equipment for $120,000 on 1 January 20X1, with a 10-year life and no residual value, using the straight-line method. On 1 January 20X5 it decided that the equipment would last only three more years. What is the depreciation charge for 20X5?",
      options: ["$12,000", "$17,143", "$24,000", "$40,000"],
      answer: 2,
      wrong: { 0: "This keeps the old charge, ignoring the change in useful life.", 1: "This spreads the original cost over a total life of seven years, as if the earlier years were restated.", 3: "This spreads the original cost over the three remaining years, ignoring depreciation already charged." },
      why: "Carrying amount at 1 January 20X5 = $120,000 − 4 x $12,000 = $72,000, spread over the remaining three years: $24,000. A change in estimate is applied from now on.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1d-05", o: "b1d", type: "num", marks: 2, diff: 2,
      stem: "Ormel Co bought an aircraft for $30,000,000. Its significant parts are shown below, each depreciated straight-line with no residual value. What is the aircraft's depreciation charge for the first full year? Give your answer to the nearest $.",
      table: { caption: "Parts of the aircraft", head: ["Part", "Cost $", "Useful life"], rows: [["Engines", 6000000, "5 years"], ["Cabin fittings", 4000000, "8 years"], ["Body", 20000000, "25 years"]] },
      answer: { value: 2500000, dp: 0, unit: "$" },
      steps: [
        "Engines: $6,000,000 ÷ 5 = $1,200,000.",
        "Cabin fittings: $4,000,000 ÷ 8 = $500,000.",
        "Body: $20,000,000 ÷ 25 = $800,000.",
        "Total = $1,200,000 + $500,000 + $800,000 = $2,500,000."
      ],
      why: "IAS 16 depreciates each part whose cost is significant to the whole separately, over its own useful life.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1d-06", o: "b1d", type: "mc", marks: 2, diff: 1,
      stem: "Pondan Co bought a property for $5,000,000, of which $1,000,000 is for the land. The building has a useful life of 40 years and no residual value. What is the annual depreciation charge?",
      options: ["$100,000", "$125,000", "$25,000", "Nil"],
      answer: 0,
      wrong: { 1: "This depreciates the land too, which usually has an unlimited life.", 2: "This depreciates the land and not the building.", 3: "The building has a limited life and must be depreciated." },
      why: "Land is normally not depreciated. The building is: ($5,000,000 − $1,000,000) ÷ 40 = $100,000 a year.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1d-07", o: "b1d", type: "mc", marks: 2, diff: 2,
      stem: "Questel Co's year ends on 31 December. A machine costing $240,000, with a 10-year life and no residual value, was installed and ready for use on 1 October 20X6, but production on it started only on 1 January 20X7. Depreciation is straight-line, charged by month. What is the charge for 20X6?",
      options: ["Nil", "$6,000", "$24,000", "$18,000"],
      answer: 1,
      wrong: { 0: "Depreciation starts when the asset is available for use, not when it is first used.", 2: "This charges a full year, though the machine was available for only three months.", 3: "This charges nine months, the period before the machine was ready." },
      why: "Depreciation begins when the asset is available for use: $240,000 ÷ 10 x 3/12 = $6,000 for October to December.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1d-08", o: "b1d", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about depreciation true or false?",
      rows: ["An asset standing idle is still depreciated", "A change in useful life is applied by restating earlier years", "The residual value is reviewed at least at each year end", "The depreciation method must stay the same for the asset's whole life"],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Depreciation continues while an asset is available for use. Useful life, residual value and method are reviewed each year, and changes are changes in estimate applied from now on.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1d-09", o: "b1d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are depreciated separately as significant parts under IAS 16?",
      options: ["The engines of a ship, with a shorter life than its hull", "The lifts in an office block, replaced every 15 years", "The screws holding a machine together", "The land under a factory", "The paint on an office wall"],
      answer: [0, 1],
      wrong: { 2: "Screws are not significant to the cost of the machine.", 3: "Land is usually not depreciated at all.", 4: "Paint is not a significant part; repainting is maintenance." },
      why: "Parts whose cost is significant to the whole asset, with lives that differ from the rest, are depreciated over their own lives.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1d-10", o: "b1d", type: "mc", marks: 2, diff: 2,
      stem: "Roskano Co changes the depreciation method of its fleet from straight-line to reducing balance because the vans' benefits are now used up faster. How is this change accounted for?",
      options: ["As a change in accounting policy, applied retrospectively", "As the correction of an error", "It is not allowed once a method is chosen", "As a change in accounting estimate, applied from now on"],
      answer: 3,
      wrong: { 0: "IAS 16 says a change in depreciation method is a change in estimate, not of policy.", 1: "The earlier method was reasonable at the time, so there is no error.", 2: "The method must be reviewed and changed when the pattern of use changes." },
      why: "A change in depreciation method reflects a new view of how benefits are used, so it is a change in estimate under IAS 8, applied prospectively.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1d-11", o: "b1d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1. Depreciation starts when an asset is available for use. 2. If an asset's residual value rises to more than its carrying amount, its depreciation charge is nil until the residual value falls below it. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: the depreciable amount would be negative, so the charge is nil.", 1: "Statement 1 is also correct: availability, not first use, starts depreciation.", 3: "Both statements follow IAS 16." },
      why: "IAS 16 starts depreciation when the asset is ready for use, and charges none while the residual value is at least the carrying amount.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1d-12", o: "b1d", type: "mc", marks: 2, diff: 1,
      stem: "The cost of an asset, or its revalued amount, less its residual value is its ________. Which words correctly complete this sentence?",
      options: ["carrying amount", "fair value", "recoverable amount", "depreciable amount"],
      answer: 3,
      wrong: { 0: "Carrying amount is cost or valuation less accumulated depreciation and impairment.", 1: "Fair value is a market price, not cost less residual value.", 2: "Recoverable amount is the higher of fair value less costs of disposal and value in use." },
      why: "The depreciable amount is what is spread over the useful life: cost or revalued amount less residual value.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1d-13", o: "b1d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a factor in deciding the useful life of an item of plant?",
      options: ["Its expected use and output", "Expected wear and tear", "How quickly it will become out of date", "The amount it cost"],
      answer: 3,
      wrong: { 0: "Expected use is a key factor in the life of plant.", 1: "Physical wear and tear limits how long the plant can be used.", 2: "Technical obsolescence can end its useful life early." },
      why: "Useful life depends on how long the asset will give benefits: use, wear, obsolescence and legal limits. What it cost affects the depreciable amount, not the life.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1d-14", o: "b1d", type: "num", marks: 2, diff: 3,
      stem: "Saspura Co's building had a carrying amount at 1 January of $990,000 and was being depreciated at $20,000 a year on its cost. On 1 July it was revalued to $1,170,000, with 39 years of life remaining. The year ends on 31 December. What is the total depreciation charge for the building for the year? Give your answer to the nearest $.",
      answer: { value: 25000, dp: 0, unit: "$" },
      steps: [
        "January to June, on cost: $20,000 x 6/12 = $10,000.",
        "July to December, on the revalued amount: $1,170,000 ÷ 39 x 6/12 = $15,000.",
        "Total charge = $10,000 + $15,000 = $25,000."
      ],
      why: "Depreciation follows the carrying amount in each part of the year: on cost until the revaluation, then on the revalued amount over the remaining life.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1d-15", o: "b1d", type: "mc", marks: 2, diff: 3,
      stem: "Tirmis Co bought a machine on 1 January 20X2 for $200,000, with a five-year life and a residual value of $20,000, depreciated straight-line. On 1 January 20X4 it revised the residual value to $8,000, with no change in total life. What is the charge for 20X4?",
      options: ["$36,000", "$38,400", "$40,000", "$30,000"],
      answer: 2,
      wrong: { 0: "This keeps the old charge, ignoring the revised residual value.", 1: "This spreads the cost less the new residual value over five years, restating the earlier years.", 3: "This spreads the carrying amount less the new residual value over four years instead of the three that remain." },
      why: "Carrying amount at 1 January 20X4 = $200,000 − 2 x $36,000 = $128,000. New charge = ($128,000 − $8,000) ÷ 3 = $40,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-01", o: "b1e", type: "match", marks: 2, diff: 2,
      stem: "How should Ulmora Co classify each property in its own financial statements?",
      rows: ["An office block let to unrelated tenants under operating leases", "Its own head office", "Flats it is building to sell to buyers in the ordinary course of its business", "Land held for its expected rise in value, with no use yet decided"],
      cols: ["Investment property", "Property, plant and equipment", "Inventory"],
      answer: [0, 1, 2, 0],
      why: "Property held for rent or capital growth is investment property, including land whose future use is undecided. Owner-occupied property is property, plant and equipment; property built for sale in the ordinary course of business is inventory.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-02", o: "b1e", type: "num", marks: 2, diff: 2,
      stem: "On 1 January Vormeth Co bought a building to let out for $2,500,000, paying legal fees of $50,000 and a property transfer tax of $100,000. It uses the fair value model. At 31 December the building's fair value is $2,900,000. What gain is recognised in profit or loss for the year? Give your answer to the nearest $.",
      answer: { value: 250000, dp: 0, unit: "$" },
      steps: [
        "Initial cost = $2,500,000 + $50,000 + $100,000 = $2,650,000.",
        "Gain = $2,900,000 − $2,650,000 = $250,000, in profit or loss.",
        "No depreciation is charged under the fair value model."
      ],
      why: "Investment property is first measured at cost, including transaction costs, then remeasured to fair value with gains and losses in profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-03", o: "b1e", type: "mc", marks: 2, diff: 2,
      stem: "Wesmora Co bought an investment property for $6,000,000 on 1 January, of which $1,000,000 relates to the land. It uses the cost model. The building has a useful life of 50 years and no residual value. At 31 December the property's fair value is $6,400,000. At what amount is the property carried at 31 December?",
      options: ["$5,880,000", "$6,000,000", "$5,900,000", "$6,400,000"],
      answer: 2,
      wrong: { 0: "This depreciates the land as well as the building.", 1: "Under the cost model the building is depreciated.", 3: "This is the fair value model; under the cost model fair value is only disclosed." },
      why: "Under the cost model the building is depreciated as under IAS 16: $5,000,000 ÷ 50 = $100,000; carrying amount = $6,000,000 − $100,000 = $5,900,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-04", o: "b1e", type: "mc", marks: 2, diff: 3,
      stem: "Yoskona Co moved out of an office building on 30 June and let it to tenants. Yoskona uses the cost model for property, plant and equipment and the fair value model for investment property. At 30 June the building's carrying amount was $700,000 and its fair value $1,000,000. How is the $300,000 difference recognised?",
      options: ["In other comprehensive income, as a revaluation surplus", "In profit or loss, as a fair value gain", "Not recognised until the building is sold", "Deducted from the cost of the building"],
      answer: 0,
      wrong: { 1: "Only changes in fair value after the transfer go to profit or loss; the gain up to the date of change is an IAS 16 revaluation.", 2: "The building is carried at fair value from the transfer, so the difference is recognised now.", 3: "The building's value has risen, so nothing is deducted." },
      why: "When owner-occupied property becomes investment property at fair value, it is revalued under IAS 16 at the date of change: the gain goes to other comprehensive income.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-05", o: "b1e", type: "mc", marks: 2, diff: 3,
      stem: "Zelvux Co had carried a building as investment property under the fair value model. On 1 January it moved its own staff into the building, when its fair value was $1,500,000 and its remaining useful life 30 years. What is the depreciation charge for the year?",
      options: ["Nil, as the fair value model still applies", "$100,000, over the building's first 15 years", "Based on the building's original cost", "$50,000, based on the fair value at the change of use"],
      answer: 3,
      wrong: { 0: "Once owner-occupied, the building is IAS 16 property and is depreciated.", 1: "Depreciation is spread over the remaining 30 years from the deemed cost.", 2: "The fair value at the date of change becomes the deemed cost." },
      why: "On transfer from investment property at fair value to owner-occupation, the fair value at the date of change is the deemed cost: $1,500,000 ÷ 30 = $50,000 a year.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-06", o: "b1e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are features of the fair value model in IAS 40?",
      options: ["Gains and losses in fair value are recognised in profit or loss", "No depreciation is charged", "Gains are recognised in other comprehensive income", "It may be used for some investment properties and not others", "Fair value is measured once every five years"],
      answer: [0, 1],
      wrong: { 2: "That is the IAS 16 revaluation model; IAS 40 takes changes to profit or loss.", 3: "The chosen model applies to all investment property.", 4: "Fair value is measured at every reporting date." },
      why: "Under the fair value model the property is remeasured at each reporting date, changes go to profit or loss, and depreciation is not charged.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-07", o: "b1e", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about investment property true or false?",
      rows: ["Transaction costs are included in its initial cost", "Under the cost model its fair value must be disclosed", "A property a company uses as its own head office can be investment property", "An entity using the fair value model charges depreciation on the buildings"],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Investment property is first measured at cost including transaction costs. The cost model requires fair value to be disclosed. Owner-occupied property is IAS 16 property, and no depreciation is charged under the fair value model.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-08", o: "b1e", type: "mc", marks: 2, diff: 3,
      stem: "Ankan Co owns a warehouse that it lets to its wholly owned subsidiary, which uses it to store its goods. How is the warehouse classified?",
      options: ["Investment property in both Ankan's own and the group statements", "Property, plant and equipment in both sets of statements", "Investment property in Ankan's own statements; property, plant and equipment in the group statements", "Property, plant and equipment in Ankan's own statements; investment property in the group statements"],
      answer: 2,
      wrong: { 0: "The group as one entity occupies the warehouse, so it is not investment property in the group statements.", 1: "For Ankan alone, the warehouse is let to another company to earn rent.", 3: "This reverses the classification in the two sets of statements." },
      why: "For Ankan alone the warehouse earns rent, so it is investment property. The group uses it itself, so in the consolidated statements it is owner-occupied property, plant and equipment.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-09", o: "b1e", type: "mc", marks: 2, diff: 1,
      stem: "Why does IAS 40 treat investment property differently from other property?",
      options: ["It earns cash flows on its own", "It is always worth more than other property", "It is never sold", "It is not owned by the entity"],
      answer: 0,
      wrong: { 1: "Its value may be higher or lower; the reason is how it earns its returns.", 2: "Investment property is often sold; some is held for capital growth.", 3: "Investment property is owned, or held under a lease, by the entity." },
      why: "Investment property earns rent or capital growth on its own, not by being used with other assets in the business, so its fair value says more to users than depreciation of its cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-10", o: "b1e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1. An entity using the fair value model for one investment property must use it for all its investment property. 2. Under the fair value model a fall in fair value is charged to profit or loss. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: all changes in fair value go to profit or loss.", 1: "Statement 1 is also correct: one model applies to all investment property.", 3: "Both statements follow IAS 40." },
      why: "IAS 40 requires the chosen model to be applied to all investment property, and under the fair value model every gain or loss goes to profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-11", o: "b1e", type: "mc", marks: 2, diff: 1,
      stem: "Land and buildings held to earn rentals or for capital appreciation, rather than for use in the business, are called ________. Which words correctly complete this sentence?",
      options: ["owner-occupied property", "non-current inventory", "property held for sale", "investment property"],
      answer: 3,
      wrong: { 0: "Owner-occupied property is used in the business and falls under IAS 16.", 1: "This is not a category under IFRS.", 2: "Property held for sale in the ordinary course of business is inventory." },
      why: "IAS 40 defines investment property as property held to earn rentals, for capital appreciation, or both.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-12", o: "b1e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT investment property for Bembor Co?",
      options: ["A shop it lets to a retailer", "Land it holds for a rise in value", "A hotel it runs, providing cleaning, meals and reception", "An empty building it plans to let"],
      answer: 2,
      wrong: { 0: "A shop let to a third party earns rentals.", 1: "Land held for capital appreciation is investment property.", 3: "A vacant building held to be let is investment property." },
      why: "Running a hotel means providing significant services to guests: the property is used in the business, so it is owner-occupied property, plant and equipment.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-13", o: "b1e", type: "num", marks: 2, diff: 3,
      stem: "Cormis Co, a property developer, carried a completed building in inventory at $800,000. On 1 October it signed a lease to let the building to a tenant and from then on held it for rent. Its fair value that day was $1,100,000. Cormis uses the fair value model. What amount is recognised in profit or loss on the transfer? Give your answer to the nearest $.",
      answer: { value: 300000, dp: 0, unit: "$" },
      steps: [
        "The change of use moves the building from inventory to investment property at fair value.",
        "Difference = $1,100,000 − $800,000 = $300,000.",
        "On a transfer from inventory, the difference goes to profit or loss."
      ],
      why: "IAS 40 recognises in profit or loss any difference between an inventory property's carrying amount and its fair value at the date it becomes investment property under the fair value model.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-14", o: "b1e", type: "mc", marks: 2, diff: 2,
      stem: "Dembeth Co uses the fair value model. Its investment property was valued at $4,200,000 last year and is now worth $3,900,000. How is the change treated?",
      options: ["A loss of $300,000 in other comprehensive income", "Depreciation of $300,000", "No entry, as the property is not sold", "A loss of $300,000 in profit or loss"],
      answer: 3,
      wrong: { 0: "IAS 40 fair value changes go to profit or loss, not other comprehensive income.", 1: "No depreciation is charged under the fair value model; the fall is a fair value loss.", 2: "The property is remeasured at every reporting date." },
      why: "Under the fair value model the property is remeasured to $3,900,000 and the $300,000 fall is a loss in profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-15", o: "b1e", type: "mc", marks: 2, diff: 2,
      stem: "Eskux Co has bought an office block to let. Which of the following is included in the block's initial cost under IAS 40?",
      options: ["Losses made before the planned number of tenants moved in", "Rent-free periods given to the first tenants", "Start-up costs of the letting business", "Legal fees for the purchase"],
      answer: 3,
      wrong: { 0: "IAS 40 excludes operating losses incurred before the property reaches its planned occupancy.", 1: "Incentives to tenants are part of accounting for the leases, not the cost of the property.", 2: "Start-up costs are expensed unless needed to bring the property to working condition." },
      why: "Investment property is first measured at cost, which includes directly attributable transaction costs such as legal fees and property transfer taxes.",
      rev: ['solve', 'fact']
    },
    // Added 2026-11-24: calculation cases in the specimen's style, and a grid whose rows share one answer
    {
      id: "b1a-16", o: "b1a", type: "num", marks: 2, diff: 2,
      stem: "On 1 January 20X7 Garrow Co took out a loan of $6,000,000 at 7% a year, specifically to build a new distribution warehouse. No work of any kind on the warehouse, including design and permits, was done before 1 February 20X7, when construction began; the warehouse was complete and ready for use on 30 November 20X7. Until the money was needed, part of the loan was invested and earned interest of $25,000 during the construction period. Garrow's year ends on 31 December 20X7. What borrowing costs are capitalised in the cost of the warehouse? Give your answer to the nearest $.",
      answer: { value: 325000, dp: 0, unit: "$" },
      steps: [
        "Capitalisation runs from the start of construction (1 February) to completion (30 November): 10 months.",
        "Interest for those months = $6,000,000 x 7% x 10/12 = $350,000.",
        "Less investment income on the borrowings during construction = $25,000.",
        "Borrowing costs capitalised = $350,000 - $25,000 = $325,000."
      ],
      why: "IAS 23 capitalises borrowing costs on a qualifying asset only while it is being built, net of income from investing the specific borrowings temporarily. Interest for January and December is an expense.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-16", o: "b1c", type: "mc", marks: 2, diff: 2,
      stem: "Harlow Co uses the revaluation model for its land, which cost $900,000. On 31 December 20X5 the land was revalued to $750,000 and the $150,000 decrease was charged to profit or loss, as there was no revaluation surplus for it. On 31 December 20X7 the land was revalued to $1,000,000. Land is not depreciated. How is the 20X7 revaluation recognised?",
      options: [
        "$250,000 in other comprehensive income",
        "$150,000 in profit or loss and $100,000 in other comprehensive income",
        "$250,000 in profit or loss",
        "$100,000 in profit or loss and $150,000 in other comprehensive income"
      ],
      answer: 1,
      wrong: { 0: "This ignores the earlier decrease charged to profit or loss, which must be reversed through profit or loss first.", 2: "Only the reversal of the earlier loss goes to profit or loss; the rise above the original cost goes to the revaluation surplus.", 3: "This reverses the split: the earlier loss was $150,000, so that is the amount credited to profit or loss." },
      why: "Under IAS 16 a revaluation increase is credited to profit or loss to the extent it reverses a decrease previously charged there ($150,000); the rest ($100,000) goes to other comprehensive income and the revaluation surplus.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1d-16", o: "b1d", type: "num", marks: 2, diff: 2,
      stem: "On 1 January 20X6 Ingham Air Co bought an aircraft for $30,000,000. Its engineers identified three significant parts: the engines, costing $8,000,000, which will need replacing after 5 years; the cabin interior, costing $4,000,000, which will be refitted after 8 years; and the airframe, the rest of the cost, with a life of 25 years. No part has a residual value. What is the total depreciation charge on the aircraft for the year ended 31 December 20X6? Give your answer in $'000 to the nearest $'000.",
      answer: { value: 2820, dp: 0, unit: "$'000" },
      steps: [
        "Engines: $8,000,000 / 5 = $1,600,000.",
        "Cabin interior: $4,000,000 / 8 = $500,000.",
        "Airframe: ($30,000,000 - $8,000,000 - $4,000,000) / 25 = $18,000,000 / 25 = $720,000.",
        "Total = $1,600,000 + $500,000 + $720,000 = $2,820,000, or 2,820 in $'000."
      ],
      why: "IAS 16 depreciates each significant part of an asset with a different useful life separately, so each component is spread over its own life.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1e-16", o: "b1e", type: "mc", marks: 2, diff: 3,
      stem: "Jessop Co bought an office building on 1 January 20X1 for $2,000,000 and depreciated it over 40 years with no residual value. On 1 January 20X7 Jessop moved out and let the whole building to tenants, so it became investment property, which Jessop measures under the fair value model. The building's fair value was $2,600,000 on 1 January 20X7 and $2,750,000 on 31 December 20X7. What does Jessop recognise for the building in 20X7?",
      options: [
        "A gain of $1,050,000 in profit or loss",
        "A gain of $1,050,000 in other comprehensive income",
        "A gain of $600,000 in other comprehensive income and $150,000 in profit or loss",
        "A gain of $900,000 in other comprehensive income and $150,000 in profit or loss"
      ],
      answer: 3,
      wrong: { 0: "The rise up to the date of transfer is an IAS 16 revaluation, so it goes to other comprehensive income, not profit.", 1: "After the transfer, fair value changes of investment property go to profit or loss.", 2: "This measures the revaluation from cost, $2,000,000, instead of from the carrying amount of $1,700,000." },
      why: "Carrying amount at 1 January 20X7 = $2,000,000 - 6 x $50,000 = $1,700,000. On transfer it is revalued under IAS 16 to $2,600,000 ($900,000 to OCI). The later rise to $2,750,000 ($150,000) is a fair value gain in profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-17", o: "b1c", type: "match", marks: 2, diff: 2,
      stem: "Is each statement about the revaluation model in IAS 16 true or false?",
      rows: [
        "A first revaluation gain on land is recognised in profit or loss",
        "Only the assets in a class that have risen in value need be revalued",
        "An asset is no longer depreciated once it has been revalued",
        "The revaluation surplus is moved to retained earnings on the day of revaluation"
      ],
      cols: ["True", "False"],
      answer: [1, 1, 1, 1],
      why: "All four are false. A first gain goes to other comprehensive income; the whole class is revalued; depreciation continues on the revalued amount; the surplus is transferred to retained earnings as the asset is used or on disposal, never on revaluation.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-b1-01", area: "b", o: ["b1a", "b1c", "b1d", "b1e"],
      scenario: "Wilvura Co prepares statements to 31 December 20X6. On 1 January 20X6 it borrowed $10,000,000 at 6% a year to build a factory. Construction ran from 1 March to 31 October 20X6, when the factory was complete and ready for use; it will be depreciated straight-line over 40 years from then. Until spent, part of the loan was invested, earning $40,000 during construction. On 1 January 20X6 Wilvura also revalued its office building, which had cost $2,500,000 ten years earlier with a 50-year life, to $2,800,000; its remaining life is unchanged, and Wilvura transfers excess depreciation to retained earnings. On the same day it bought a warehouse to let to tenants for $3,000,000 plus legal fees of $60,000; its fair value at 31 December 20X6 was $3,400,000, and Wilvura uses the fair value model.",
      table: { caption: "Spending on the factory, excluding interest", head: ["Item", "$"], rows: [["Site clearance", 400000], ["Materials and contractors", 11000000], ["Architects' fees", 600000], ["Training staff to run the new lines", 150000], ["Opening ceremony", 50000]] },
      items: [
        {
          id: "mtq-b1-01-1", type: "num", marks: 2, diff: 2,
          stem: "What borrowing costs are capitalised in the cost of the factory? Give your answer to the nearest $.",
          answer: { value: 360000, dp: 0, unit: "$" },
          steps: [
            "Capitalise from 1 March to 31 October: 8 months.",
            "Interest = $10,000,000 x 6% x 8/12 = $400,000.",
            "Less investment income on unspent funds: $400,000 − $40,000 = $360,000."
          ],
          why: "IAS 23 capitalises interest on a specific loan from when work starts to when the asset is substantially complete, less income on funds not yet spent.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b1-01-2", type: "mr", marks: 2, diff: 1,
          stem: "Which TWO of the following items in the table, besides materials and contractors, are included in the cost of the factory?",
          options: ["Site clearance", "Architects' fees", "Training staff to run the new lines", "Opening ceremony"],
          answer: [0, 1],
          wrong: { 2: "Training concerns staff, not the condition of the factory, so it is an expense.", 3: "An opening ceremony is not needed to make the factory ready for use." },
          why: "Site preparation and professional fees are directly attributable costs of bringing the factory to working condition.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b1-01-3", type: "mc", marks: 2, diff: 3,
          stem: "Which of the following gives the factory's depreciation charge for 20X6?",
          options: ["Its cost excluding capitalised interest ÷ 40 x 2/12", "Its total cost, including capitalised interest, ÷ 40 x 2/12", "Its total cost, including capitalised interest, ÷ 40 x 12/12", "Its total cost, including capitalised interest, ÷ 40 x 10/12"],
          answer: 1,
          wrong: { 0: "Capitalised interest is part of the factory's cost, so it is depreciated with the rest.", 2: "This charges a full year, though the factory was ready only on 31 October.", 3: "This depreciates from 1 March, when work started, not from when the factory was ready for use." },
          why: "The depreciable amount is the factory's whole cost, capitalised interest included, and depreciation starts when the asset is available for use: two months, November and December, of a 40-year life.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b1-01-4", type: "mc", marks: 2, diff: 3,
          stem: "What is the revaluation surplus for the office building at 31 December 20X6?",
          options: ["$800,000", "$730,000", "$780,000", "$750,000"],
          answer: 2,
          wrong: { 0: "This ignores the transfer of excess depreciation for 20X6.", 1: "This deducts the whole new depreciation charge of $70,000 instead of the $20,000 excess.", 3: "This deducts the old depreciation charge of $50,000 instead of the $20,000 excess." },
          why: "Carrying amount before = $2,500,000 − 10 x $50,000 = $2,000,000; surplus = $800,000. New depreciation $2,800,000 ÷ 40 = $70,000; excess $20,000 is transferred: $780,000.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b1-01-5", type: "match", marks: 2, diff: 2,
          stem: "Are these statements about the warehouse in Wilvura's statements for 20X6 true or false?",
          rows: ["It is first recognised at $3,060,000", "A gain of $340,000 is recognised in other comprehensive income", "It is carried at $3,400,000 at 31 December 20X6", "Depreciation is charged on the warehouse for 20X6"],
          cols: ["True", "False"],
          answer: [0, 1, 0, 1],
          why: "Investment property is first measured at cost with transaction costs, $3,060,000, then at fair value, $3,400,000. The $340,000 gain goes to profit or loss, and no depreciation is charged under the fair value model.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-b1-02", area: "b", o: ["b1a", "b1b", "b1c", "b1d"],
      scenario: "Hexworth Co prepares its financial statements to 31 December 20X7. It uses the revaluation model for land and buildings and transfers the excess depreciation on revalued buildings to retained earnings each year; all its other assets are held at cost less depreciation. Its head office had always been held at cost until it was revalued for the first time on 1 January 20X7, when its remaining useful life was 25 years. On 1 October 20X7 Hexworth spent $90,000 repainting the head office. On 1 January 20X7 Hexworth bought and installed a production machine; the amounts it paid are in the table. The machine has two significant parts: a control unit, $240,000 of the machine's cost, which must be replaced every 4 years, and a frame, the rest of the cost, with a life of 10 years. Neither part has a residual value. On 1 July 20X7 Hexworth sold a fleet of delivery lorries for $520,000. The lorries had cost $1,600,000 on 1 January 20X3 and were depreciated straight-line over 8 years with no residual value, month by month.",
      table: { caption: "Hexworth Co: head office and new machine", head: ["Item", "$"], rows: [
        ["Head office: carrying amount at 31 December 20X6 (cost model)", 3200000],
        ["Head office: fair value at 1 January 20X7", 4500000],
        ["Machine: purchase price after trade discount", 1080000],
        ["Machine: delivery and installation", 120000],
        ["Machine: training staff to use it", 30000],
        ["Machine: share of general administration overheads", 20000]
      ] },
      items: [
        {
          id: "mtq-b1-02-1", type: "num", marks: 2, diff: 1,
          stem: "What revaluation gain on the head office is recognised in other comprehensive income for 20X7? Give your answer to the nearest $.",
          answer: { value: 1300000, dp: 0, unit: "$" },
          steps: [
            "Fair value at 1 January 20X7 = $4,500,000.",
            "Carrying amount before revaluation = $3,200,000.",
            "Revaluation gain = $4,500,000 - $3,200,000 = $1,300,000, to OCI and the revaluation surplus."
          ],
          why: "A first revaluation increase, with no earlier decrease on the asset in profit or loss, goes to other comprehensive income and builds up the revaluation surplus.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b1-02-2", type: "mc", marks: 2, diff: 2,
          stem: "How much excess depreciation on the head office is transferred from the revaluation surplus to retained earnings for 20X7?",
          options: ["$52,000", "$180,000", "$128,000", "$1,300,000"],
          answer: 0,
          wrong: { 1: "This is the whole depreciation charge on the revalued amount, not the excess over the charge on the old carrying amount.", 2: "This is the depreciation the building would have had at cost, not the excess.", 3: "This moves the whole surplus; only the year's excess depreciation is transferred as the building is used." },
          why: "Depreciation on the revalued amount = $4,500,000 / 25 = $180,000; on the old carrying amount = $3,200,000 / 25 = $128,000. The excess, $52,000, is moved within equity each year.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b1-02-3", type: "num", marks: 2, diff: 3,
          stem: "What is the depreciation charge on the production machine for 20X7? Give your answer to the nearest $.",
          answer: { value: 156000, dp: 0, unit: "$" },
          steps: [
            "Cost = $1,080,000 + $120,000 = $1,200,000; training and general overheads are expenses, not cost.",
            "Control unit: $240,000 / 4 = $60,000.",
            "Frame: ($1,200,000 - $240,000) / 10 = $96,000.",
            "Total = $60,000 + $96,000 = $156,000."
          ],
          why: "Cost includes the purchase price after discounts and the costs of bringing the asset to working condition, not training or general overheads. Significant parts with different lives are depreciated separately.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b1-02-4", type: "num", marks: 2, diff: 2,
          stem: "What is the loss on disposal of the delivery lorries in 20X7? Give the loss as a positive number, to the nearest $.",
          answer: { value: 180000, dp: 0, unit: "$" },
          steps: [
            "Depreciation = $1,600,000 / 8 = $200,000 a year.",
            "From 1 January 20X3 to 1 July 20X7 is 4.5 years: accumulated depreciation $900,000.",
            "Carrying amount = $1,600,000 - $900,000 = $700,000.",
            "Loss = $700,000 - $520,000 = $180,000."
          ],
          why: "The gain or loss on disposal is the proceeds less the carrying amount at the date of disposal, after depreciation up to that date.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b1-02-5", type: "match", marks: 2, diff: 2,
          stem: "Is each statement about Hexworth's property, plant and equipment for 20X7 true or false?",
          rows: [
            "The $90,000 repainting is added to the head office's carrying amount",
            "Hexworth's other land and buildings must also be held at revalued amounts",
            "The cost of training staff to use the machine is an expense of 20X7",
            "The revaluation surplus will be in Hexworth's equity at 31 December 20X7"
          ],
          cols: ["True", "False"],
          answer: [1, 0, 0, 0],
          why: "Repainting maintains the building and is an expense. IAS 16 revalues a whole class, so all land and buildings are revalued. Training is not a cost of the asset. The surplus is part of equity until it is transferred to retained earnings.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: []
};
