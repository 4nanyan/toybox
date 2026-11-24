// ACCA FA part D4: Tangible non-current assets. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FA_DATA = window.ACCA_FA_DATA || {}).d4 = {
  lessons: {
    d4a: {
      cap: "Non-current or current",
      tldr: "A non-current asset is held for use over more than one year, not for resale; current assets turn into cash within the year.",
      icon: "building",
      points: [
        { h: "Held for use", t: "A **non-current asset** is held to be **used** in the business, not to be sold, and is expected to bring benefits for **more than one year**: buildings, machines, vehicles, furniture, computers." },
        { h: "Current assets", t: "A **current asset** is expected to be **realised, sold or used up within twelve months** (or the normal operating cycle): inventory, receivables, prepayments, cash and bank balances." },
        { h: "Purpose decides", t: "The **same item** can be either. A car is a non-current asset of a firm that drives it, but **inventory** of a car dealer that holds it for sale." },
        { h: "Tangible or intangible", t: "**Tangible** non-current assets have physical substance. IAS 16 calls them **property, plant and equipment**. Intangibles such as patents, licences and purchased goodwill have no physical form and are dealt with in D6." },
        { h: "IAS 16's definition", t: "Property, plant and equipment are tangible items **held for use** in producing or supplying goods or services, for rental to others or for administration, and **expected to be used during more than one period**." },
        { h: "When to recognise", t: "An item is recognised as an asset only when it is **probable** that future economic benefits will flow to the business and its **cost can be measured reliably**." },
        { h: "Why it matters", t: "A non-current asset's cost is **not** expensed at once: it sits in the statement of financial position and is **depreciated** over the years it is used, matching cost with the benefits it brings." }
      ],
      visual: {
        kind: "compare", title: "Two kinds of asset",
        cols: ["Non-current asset", "Current asset"],
        rows: [
          { h: "Why held", cells: ["To use in the business", "To sell, collect or use up"] },
          { h: "Time frame", cells: ["Benefits over more than one year", "Realised within twelve months"] },
          { h: "Examples", cells: ["Buildings, machinery, vans, computers", "Inventory, receivables, prepayments, cash"] },
          { h: "Cost goes to profit", cells: ["Gradually, as depreciation", "When sold or used up"] }
        ]
      },
      terms: [
        { t: "Non-current asset", d: "An asset held for use in the business over more than one year rather than for resale." },
        { t: "Current asset", d: "An asset expected to be sold, collected or used up within twelve months or the normal operating cycle." },
        { t: "Property, plant and equipment", d: "IAS 16's name for tangible items held for use, for rental or for administration and used over more than one period." },
        { t: "Tangible asset", d: "An asset with physical substance, which can be seen and touched." },
        { t: "Intangible asset", d: "An identifiable asset without physical substance, such as a patent or a purchased licence." }
      ],
      traps: [
        { wrong: "Anything that lasts a long time is a non-current asset.", right: "Purpose decides: vans held for sale by a van dealer are inventory, however durable." },
        { wrong: "Expensive items are always non-current assets.", right: "Price does not decide; use over more than one period, not for resale, does." },
        { wrong: "Inventory is a non-current asset because it is always there.", right: "Inventory is held for sale and turns over within the operating cycle: a current asset." },
        { wrong: "A patent is tangible because it is written down.", right: "A patent is a legal right with no physical substance: an intangible asset." }
      ],
      check: {
        q: "A furniture shop owns display shelving and holds sofas for sale. How are they classified?",
        options: ["Shelving non-current, sofas current", "Both non-current assets", "Shelving current, sofas non-current"],
        answer: 0,
        why: "The shelving is used in the business over several years; the sofas are held for sale, so they are inventory, a current asset."
      }
    },
    d4b: {
      cap: "Capital or revenue",
      tldr: "Spending that buys or improves a non-current asset is capital; spending that runs or maintains the business is revenue and is expensed.",
      icon: "coins",
      points: [
        { h: "Capital expenditure", t: "Spending to **acquire** a non-current asset or to **improve** one beyond its earlier standard (more capacity, a longer life, better output). It is added to the asset's cost in the statement of financial position." },
        { h: "Revenue expenditure", t: "Spending on **running** the business or **maintaining** assets at their existing standard: repairs, servicing, fuel, insurance, wages. It is an **expense** in profit or loss for the period." },
        { h: "What cost includes", t: "**Purchase price** (after trade discounts), **import duties** and taxes that cannot be recovered, and costs **directly attributable** to bringing the asset to working condition: delivery, site preparation, installation, testing, professional fees." },
        { h: "What cost leaves out", t: "**Recoverable sales tax**, staff **training**, general **administration**, **advertising**, opening ceremonies, and running costs such as insurance, maintenance contracts and road tax after the asset is ready." },
        { h: "Sales tax", t: "A business **registered** for sales tax reclaims it, so it is **left out** of cost. A business **not registered** cannot reclaim it, so the tax is **part of cost**." },
        { h: "Repair or improvement", t: "Restoring an asset to how it was is a **repair** (revenue). Adding something new, such as an extension or a fitting that raises capacity, is an **improvement** (capital)." },
        { h: "Getting it wrong", t: "Capitalising revenue spending **overstates** profit and assets. Expensing capital spending **understates** profit and assets, and depreciation is then missing in later years." }
      ],
      visual: {
        kind: "compare", title: "Where each cost goes",
        cols: ["Capital: asset's cost", "Revenue: expense"],
        rows: [
          { h: "Buying", cells: ["Price less trade discount, import duty", "Recoverable sales tax (reclaimed instead)"] },
          { h: "Getting ready", cells: ["Delivery, site work, installation, testing", "Staff training, opening event"] },
          { h: "Fees", cells: ["Legal, architect's and surveyor's fees", "General administration costs"] },
          { h: "Later spending", cells: ["Extensions and upgrades adding capacity", "Repairs, servicing, insurance, fuel"] }
        ]
      },
      terms: [
        { t: "Capital expenditure", d: "Spending to acquire a non-current asset or improve one beyond its earlier standard, recorded as part of the asset's cost." },
        { t: "Revenue expenditure", d: "Spending on running the business or keeping assets at their existing standard, charged as an expense." },
        { t: "Directly attributable cost", d: "A cost needed to bring an asset to the place and condition in which it can work as intended." },
        { t: "Trade discount", d: "A reduction from the list price agreed with the supplier, deducted in arriving at cost." }
      ],
      example: {
        scenario: "Quillan Packaging, registered for sales tax, buys a machine with a list price of $50,000 less a 10% trade discount, plus sales tax at 20%. It also pays delivery $1,200, installation $2,300, testing $500, staff training $800 and a first-year maintenance contract $1,500.",
        steps: [
          "Price after trade discount: $50,000 x 90% = $45,000.",
          "Sales tax of $45,000 x 20% = $9,000 is recoverable, so it is left out.",
          "Add directly attributable costs: delivery $1,200, installation $2,300, testing $500.",
          "Cost = $45,000 + $1,200 + $2,300 + $500 = $49,000.",
          "Training ($800) and the maintenance contract ($1,500) are expenses in profit or loss."
        ],
        answer: "The machine is capitalised at $49,000; training and the maintenance contract, $2,300 in all, are revenue expenditure."
      },
      traps: [
        { wrong: "Staff training on a new machine is part of its cost.", right: "Training is an expense: it does not bring the machine itself to working condition." },
        { wrong: "Sales tax is always part of an asset's cost.", right: "Only when the business cannot reclaim it; a registered business leaves it out." },
        { wrong: "A large repair bill is capital expenditure.", right: "Size does not matter: a repair keeps the asset at its existing standard, so it is revenue." },
        { wrong: "Capitalising an expense makes no difference to profit.", right: "It overstates this year's profit and the asset's carrying amount." }
      ],
      check: {
        q: "Which of these is capital expenditure for a haulage business?",
        options: ["Building a second loading bay", "Repainting the office", "Servicing the lorries"],
        answer: 0,
        why: "A new loading bay adds capacity, so it is capitalised. Repainting and servicing keep assets as they were: revenue expenditure."
      }
    },
    d4c: {
      cap: "Buying and disposing",
      tldr: "Debit the asset's cost account when buying; on a sale, gather cost, depreciation and proceeds in a disposal account.",
      icon: "arrows",
      points: [
        { h: "Buying an asset", t: "**Dr** the non-current asset cost account (never purchases), **Cr Bank** if paid, or **Cr Other payables** if bought on credit. Purchases is kept for goods bought for resale." },
        { h: "Sales tax on assets", t: "A registered business debits the asset with the **net** price and debits **sales tax** (recoverable) with the tax: Dr Asset, Dr Sales tax, Cr Bank or Other payables for the gross amount." },
        { h: "Disposal account", t: "When an asset is sold or scrapped, a **disposal account** collects everything about it. Its balance at the end is the **gain or loss on disposal**." },
        { h: "Step 1: cost", t: "Remove the asset's cost: **Dr Disposal, Cr** the asset's **cost** account." },
        { h: "Step 2: depreciation", t: "Remove the depreciation built up on it: **Dr Accumulated depreciation, Cr Disposal**." },
        { h: "Step 3: proceeds", t: "Record what was received: **Dr Bank** (or Dr Other receivables if sold on credit), **Cr Disposal**. Selling or dismantling costs paid are **Dr Disposal, Cr Bank**." },
        { h: "Step 4: the balance", t: "If the disposal account's credits exceed its debits, there is a **gain**: Dr Disposal, Cr Profit or loss. If debits exceed credits, a **loss**: Dr Profit or loss, Cr Disposal." },
        { h: "Not sales revenue", t: "Proceeds from selling a non-current asset are **never** credited to sales revenue: only the gain or loss reaches profit or loss, and it is not part of revenue." }
      ],
      visual: {
        kind: "compare", title: "The disposal account",
        cols: ["Debit side", "Credit side"],
        rows: [
          { h: "Step 1", cells: ["Cost of the asset", "-"] },
          { h: "Step 2", cells: ["-", "Accumulated depreciation on it"] },
          { h: "Step 3", cells: ["Selling costs paid", "Proceeds (cash or part-exchange allowance)"] },
          { h: "Step 4", cells: ["Gain to profit or loss", "Loss to profit or loss"] }
        ]
      },
      terms: [
        { t: "Disposal account", d: "A temporary ledger account that gathers an asset's cost, accumulated depreciation and proceeds to find the gain or loss on disposal." },
        { t: "Accumulated depreciation", d: "The total depreciation charged on an asset since it was acquired, held in a separate credit-balance account." },
        { t: "Carrying amount", d: "Cost (or valuation) less accumulated depreciation: the amount at which an asset is carried." },
        { t: "Other payables", d: "Amounts owed for things other than goods for resale, such as a non-current asset bought on credit." }
      ],
      example: {
        scenario: "Brindle Couriers sells a van for $9,500 cash. The van cost $30,000 and its accumulated depreciation is $18,000.",
        steps: [
          "Dr Disposal $30,000, Cr Vans cost $30,000: the cost is removed.",
          "Dr Accumulated depreciation $18,000, Cr Disposal $18,000: the depreciation is removed.",
          "Dr Bank $9,500, Cr Disposal $9,500: the proceeds are recorded.",
          "Disposal account: debits $30,000, credits $18,000 + $9,500 = $27,500.",
          "Debits exceed credits by $2,500: Dr Profit or loss $2,500, Cr Disposal $2,500."
        ],
        answer: "The van leaves both the cost and depreciation accounts, and a loss on disposal of $2,500 is charged to profit or loss."
      },
      traps: [
        { wrong: "An asset bought on credit is credited to trade payables.", right: "Trade payables are for goods for resale; the asset is credited to other payables." },
        { wrong: "Sale proceeds of an old machine are sales revenue.", right: "They go to the disposal account; only the gain or loss reaches profit or loss." },
        { wrong: "Only the carrying amount is moved to the disposal account.", right: "Cost and accumulated depreciation are moved separately, so both accounts are cleared." },
        { wrong: "A debit balance left on the disposal account is a gain.", right: "Debits above credits mean the asset gave back less than its carrying amount: a loss." }
      ],
      check: {
        q: "Which entry records the cost of a machine being sold?",
        options: ["Dr Disposal, Cr Machinery cost", "Dr Machinery cost, Cr Disposal", "Dr Disposal, Cr Bank"],
        answer: 0,
        why: "The machine's cost leaves its cost account (a credit) and moves into the disposal account (a debit)."
      }
    },
    d4d: {
      cap: "Gains and losses",
      tldr: "Gain or loss on disposal = proceeds less carrying amount; in a part exchange, the trade-in allowance is the proceeds.",
      icon: "money",
      points: [
        { h: "The formula", t: "**Gain or loss = disposal proceeds - carrying amount at the date of disposal.** Proceeds above the carrying amount give a gain; below it, a loss." },
        { h: "Carrying amount", t: "Carrying amount = **cost - accumulated depreciation** to the date of disposal. Use the business's policy for depreciation in the year of disposal (for example, none in the year of sale)." },
        { h: "Net proceeds", t: "Costs of selling or removing the asset **reduce** the proceeds: subtract them before comparing with the carrying amount." },
        { h: "What it means", t: "A gain or loss often shows that the asset was **over-** or **under-depreciated**, though a price above or below its value plays a part too. Either way it is shown in profit or loss, not in sales revenue." },
        { h: "Part exchange", t: "When an old asset is traded in for a new one, the **trade-in allowance** is the old asset's **proceeds**. The new asset is recorded at its **full price**, not the cash paid." },
        { h: "Part-exchange entries", t: "**Dr New asset cost** (full price), **Cr Disposal** (allowance), **Cr Bank** or Other payables (the balance paid). The old asset's cost and depreciation go through the disposal account as usual." }
      ],
      visual: {
        kind: "flow", title: "Part exchange in four moves",
        steps: [
          { h: "Clear old asset", t: "Cost and accumulated depreciation into the disposal account" },
          { h: "Allowance is proceeds", t: "Dr New asset, Cr Disposal with the trade-in allowance" },
          { h: "Pay the balance", t: "Dr New asset, Cr Bank with price less allowance" },
          { h: "Close disposal", t: "Allowance less carrying amount: gain or loss to profit" }
        ]
      },
      terms: [
        { t: "Gain on disposal", d: "The amount by which net proceeds exceed an asset's carrying amount when it is disposed of." },
        { t: "Loss on disposal", d: "The amount by which an asset's carrying amount exceeds the net proceeds of its disposal." },
        { t: "Part exchange", d: "Trading in an old asset as part payment for a new one." },
        { t: "Trade-in allowance", d: "The amount the seller of the new asset allows for the old one; it is treated as the old asset's sale proceeds." }
      ],
      example: {
        scenario: "Tamsin Bakeries trades in an old oven (cost $40,000, accumulated depreciation $31,000) for a new oven priced at $52,000. The dealer allows $7,000 for the old oven and Tamsin pays $45,000 by bank transfer.",
        steps: [
          "Carrying amount of the old oven: $40,000 - $31,000 = $9,000.",
          "Proceeds are the trade-in allowance: $7,000.",
          "Loss on disposal: $7,000 - $9,000 = -$2,000, a loss of $2,000.",
          "New oven: Dr Ovens cost $52,000; Cr Disposal $7,000; Cr Bank $45,000.",
          "Old oven: Dr Disposal $40,000, Cr Ovens cost $40,000; Dr Accumulated depreciation $31,000, Cr Disposal $31,000.",
          "Disposal account: debits $40,000, credits $38,000, so Dr Profit or loss $2,000."
        ],
        answer: "The new oven is recorded at $52,000 and a loss on disposal of $2,000 is charged to profit or loss."
      },
      traps: [
        { wrong: "The gain is proceeds less the asset's original cost.", right: "Compare proceeds with the carrying amount, after accumulated depreciation." },
        { wrong: "A part-exchanged new asset is recorded at the cash paid.", right: "It is recorded at its full price; the allowance is the old asset's proceeds." },
        { wrong: "Costs of selling the asset are an expense, apart from the disposal.", right: "They reduce the net proceeds and so the gain (or add to the loss)." },
        { wrong: "A gain on disposal is part of sales revenue.", right: "It is shown in profit or loss separately, as other income or against depreciation." }
      ],
      check: {
        q: "An asset with a carrying amount of $6,000 is sold for $7,500. What is the result?",
        options: ["Gain of $1,500", "Loss of $1,500", "Gain of $7,500"],
        answer: 0,
        why: "Proceeds of $7,500 exceed the carrying amount of $6,000 by $1,500, so there is a gain of $1,500."
      }
    },
    d4e: {
      cap: "Revaluation",
      tldr: "A revaluation lifts the asset to fair value, clears its depreciation and credits the rise to the revaluation surplus through OCI.",
      icon: "growth",
      points: [
        { h: "Cost or revaluation", t: "IAS 16 lets a business carry a class of property, plant and equipment at **cost** or at a **revalued amount**: fair value at the revaluation date less later depreciation." },
        { h: "Whole class, kept current", t: "If one item is revalued, **every item in its class** is revalued, and revaluations are made **often enough** that carrying amounts stay close to fair value." },
        { h: "The surplus", t: "**Revaluation surplus = valuation - carrying amount** just before the revaluation (cost less accumulated depreciation), not valuation less cost." },
        { h: "The entries", t: "**Dr Asset cost/valuation** (valuation less cost), **Dr Accumulated depreciation** (to clear it), **Cr Revaluation surplus** (the gain). The asset then stands at its valuation with nil depreciation." },
        { h: "Where it shows", t: "The gain is **other comprehensive income** in the statement of profit or loss and other comprehensive income, **not** profit for the year. The surplus sits in **equity** in the statement of financial position." },
        { h: "A fall in value", t: "A decrease is first set against any **surplus** on the **same asset** (through OCI); any fall beyond that is an **expense in profit or loss**." },
        { h: "Afterwards", t: "The revalued asset is still **depreciated**, now on its revalued amount over its remaining life (see D5). Revaluation brings in no cash." }
      ],
      visual: {
        kind: "flow", title: "From cost to valuation",
        steps: [
          { h: "Find carrying amount", t: "Cost less accumulated depreciation before revaluing" },
          { h: "Raise the asset", t: "Dr Asset with valuation less cost" },
          { h: "Clear depreciation", t: "Dr Accumulated depreciation with its whole balance" },
          { h: "Credit the surplus", t: "Cr Revaluation surplus: valuation less carrying amount" },
          { h: "Report it", t: "Gain in OCI; surplus in equity in the statement of financial position" }
        ]
      },
      terms: [
        { t: "Revaluation model", d: "Carrying a class of assets at fair value at the revaluation date less later depreciation." },
        { t: "Fair value", d: "The price that would be received to sell an asset in an orderly transaction between market participants." },
        { t: "Revaluation surplus", d: "A reserve in equity holding gains on revaluation not yet transferred to retained earnings." },
        { t: "Other comprehensive income", d: "Gains and losses reported outside profit for the year, such as a revaluation gain." },
        { t: "Total comprehensive income", d: "Profit for the year plus other comprehensive income." }
      ],
      example: {
        scenario: "Corran Leisure's sports hall cost $400,000 and has accumulated depreciation of $80,000. On 1 January it is revalued to $500,000.",
        steps: [
          "Carrying amount before revaluation: $400,000 - $80,000 = $320,000.",
          "Revaluation surplus: $500,000 - $320,000 = $180,000.",
          "Dr Buildings cost/valuation $100,000 ($500,000 - $400,000).",
          "Dr Accumulated depreciation $80,000 (cleared to nil).",
          "Cr Revaluation surplus $180,000.",
          "Report $180,000 as other comprehensive income; the hall stands at $500,000 in the statement of financial position."
        ],
        answer: "The surplus is $180,000, shown in other comprehensive income and held in equity; profit for the year is unchanged."
      },
      traps: [
        { wrong: "The surplus is valuation less original cost.", right: "It is valuation less carrying amount, because accumulated depreciation is cleared too." },
        { wrong: "A revaluation gain is profit for the year.", right: "It is other comprehensive income, held in the revaluation surplus in equity." },
        { wrong: "A business may revalue only the buildings that have risen in value.", right: "The whole class must be revalued, and kept up to date." },
        { wrong: "Every fall in value goes to profit or loss.", right: "It first reduces any surplus already held for that same asset." }
      ],
      check: {
        q: "A building with a carrying amount of $150,000 is revalued to $190,000. Where is the $40,000 gain reported?",
        options: ["Other comprehensive income", "Profit for the year", "Sales revenue"],
        answer: 0,
        why: "A revaluation gain is other comprehensive income and is accumulated in the revaluation surplus within equity."
      }
    },
    d4f: {
      cap: "Revalued disposals",
      tldr: "On selling a revalued asset, the gain is proceeds less its revalued carrying amount; its surplus moves straight to retained earnings.",
      icon: "cycle",
      points: [
        { h: "Same formula", t: "Gain or loss = **proceeds - carrying amount**, where the carrying amount is the **valuation less depreciation since the revaluation**, not the old cost-based figure." },
        { h: "Through the disposal account", t: "Dr Disposal with the asset's **valuation**, Dr Accumulated depreciation with depreciation **since** the revaluation, Cr Disposal with the proceeds; the balance is the gain or loss." },
        { h: "In profit or loss", t: "The gain or loss on disposal is reported in **profit or loss** for the year, like any other disposal." },
        { h: "The surplus left over", t: "Whatever remains in the revaluation surplus for that asset is **transferred to retained earnings**: Dr Revaluation surplus, Cr Retained earnings." },
        { h: "Not recycled", t: "The surplus transfer goes **directly within equity**, shown in the statement of changes in equity. It does **not** pass through profit or loss and is not reported in OCI again." }
      ],
      visual: {
        kind: "compare", title: "Two amounts, two routes",
        cols: ["Gain or loss on disposal", "Revaluation surplus left"],
        rows: [
          { h: "Worked out as", cells: ["Proceeds less revalued carrying amount", "Surplus not yet transferred"] },
          { h: "Entry", cells: ["Disposal account to profit or loss", "Dr Revaluation surplus, Cr Retained earnings"] },
          { h: "Reported in", cells: ["Profit or loss for the year", "Statement of changes in equity"] },
          { h: "Touches OCI?", cells: ["No", "No"] }
        ]
      },
      terms: [
        { t: "Revalued carrying amount", d: "An asset's valuation less the depreciation charged since that valuation." },
        { t: "Retained earnings", d: "Accumulated profits kept in the business, part of equity." },
        { t: "Statement of changes in equity", d: "The statement showing movements in each component of equity, including transfers between reserves." },
        { t: "Reclassification", d: "Moving an amount from OCI into profit or loss later; IAS 16 does not allow this for revaluation surpluses." }
      ],
      example: {
        scenario: "Harrowgate Mills revalued a warehouse to $600,000 on 1 January 20X2, creating a surplus of $180,000. It is depreciated over its remaining 40 years, and the company makes no yearly transfer from the surplus. On 31 December 20X4, after three years' depreciation, it is sold for $590,000.",
        steps: [
          "Yearly depreciation after revaluation: $600,000 / 40 = $15,000.",
          "Depreciation since revaluation: 3 x $15,000 = $45,000.",
          "Carrying amount at sale: $600,000 - $45,000 = $555,000.",
          "Gain on disposal: $590,000 - $555,000 = $35,000, in profit or loss.",
          "Surplus of $180,000: Dr Revaluation surplus, Cr Retained earnings, in the statement of changes in equity."
        ],
        answer: "Profit includes a $35,000 gain; the $180,000 surplus moves straight to retained earnings without touching profit or loss."
      },
      traps: [
        { wrong: "The gain is worked out from the asset's original cost.", right: "It is worked out from the revalued carrying amount at the date of sale." },
        { wrong: "The surplus is added to the gain in profit or loss.", right: "It goes straight to retained earnings, within equity." },
        { wrong: "The surplus stays in equity after the asset has gone.", right: "It is transferred to retained earnings once the asset is disposed of." }
      ],
      check: {
        q: "When a revalued building is sold, where does its remaining revaluation surplus go?",
        options: ["To retained earnings", "To profit or loss", "To sales revenue"],
        answer: 0,
        why: "IAS 16 moves the surplus directly to retained earnings when the asset is derecognised; it never passes through profit or loss."
      }
    },
    d4g: {
      cap: "Notes and register",
      tldr: "The asset note reconciles opening to closing cost, depreciation and carrying amount; the asset register controls each asset.",
      icon: "book",
      points: [
        { h: "In the statement", t: "Property, plant and equipment appear under **non-current assets** at **carrying amount**: cost or valuation less accumulated depreciation." },
        { h: "The movements note", t: "For each class, the note shows **cost or valuation**: opening, **additions**, **revaluation**, **disposals**, closing; and **accumulated depreciation**: opening, **charge for the year**, **on disposals**, closing." },
        { h: "Carrying amounts", t: "The note ends with the **carrying amount** at the start and end of the year: closing cost or valuation less closing accumulated depreciation." },
        { h: "Policies and estimates", t: "Disclose the **measurement basis** (cost or revaluation), the **depreciation methods** and the **useful lives or rates** used for each class." },
        { h: "Revalued classes", t: "For revalued assets also disclose the **date** of the revaluation and **whether an independent valuer** was involved, and the carrying amount had the cost model been used." },
        { h: "Missing figures", t: "The note balances, so a missing figure can be found: **opening + additions + revaluation - disposals = closing** for cost, and the same pattern for depreciation." },
        { h: "The asset register", t: "A **list of each asset** kept outside the double entry: description, location, serial number, date and cost, depreciation and carrying amount, and the person responsible." },
        { h: "Why keep one", t: "It supports **control**: totals are **reconciled** with the general ledger, and assets are **physically checked** against it to find assets lost, stolen, scrapped or not recorded." }
      ],
      visual: {
        kind: "compare", title: "Property, plant and equipment note",
        cols: ["Cost or valuation", "Accumulated depreciation"],
        rows: [
          { h: "At start of year", cells: ["Opening balance", "Opening balance"] },
          { h: "Add", cells: ["Additions; revaluation increase", "Charge for the year"] },
          { h: "Less", cells: ["Disposals at cost", "Depreciation on disposals"] },
          { h: "At end of year", cells: ["Closing balance", "Closing balance"] },
          { h: "Carrying amount", cells: ["Closing cost or valuation", "Less closing depreciation"] }
        ]
      },
      terms: [
        { t: "Additions", d: "The cost of non-current assets acquired during the year." },
        { t: "Non-current asset register", d: "A detailed list of each non-current asset, kept outside the double entry to help control them." },
        { t: "Physical verification", d: "Inspecting assets to confirm that those in the register exist and are in use." },
        { t: "Reconciliation", d: "Agreeing the register's totals with the general ledger and explaining any difference." }
      ],
      example: {
        scenario: "Pentlow Engineering's machinery: cost at the start $600,000, additions $90,000, disposals at cost $50,000. Accumulated depreciation at the start $210,000, charge $64,000, on disposals $38,000.",
        steps: [
          "Closing cost: $600,000 + $90,000 - $50,000 = $640,000.",
          "Closing accumulated depreciation: $210,000 + $64,000 - $38,000 = $236,000.",
          "Opening carrying amount: $600,000 - $210,000 = $390,000.",
          "Closing carrying amount: $640,000 - $236,000 = $404,000.",
          "Check: $390,000 + $90,000 - ($50,000 - $38,000) - $64,000 = $404,000."
        ],
        answer: "Machinery is shown at a carrying amount of $404,000, with the movements set out in the note."
      },
      traps: [
        { wrong: "The asset register is part of the double entry.", right: "It is a memorandum record, reconciled with the ledger but outside it." },
        { wrong: "Disposals are taken out of cost only.", right: "Their cost leaves the cost column and their depreciation leaves the depreciation column." },
        { wrong: "The note shows assets at market value.", right: "It shows cost or valuation less accumulated depreciation." }
      ],
      check: {
        q: "What does a non-current asset register help a business do?",
        options: ["Check that recorded assets exist", "Record sales of inventory", "Replace the general ledger"],
        answer: 0,
        why: "Assets are physically checked against the register, and its totals reconciled with the ledger, to find assets lost or not recorded."
      }
    }
  },
  questions: [
    // d4a: non-current and current assets
    {
      id: "d4a-01", o: "d4a", type: "mc", marks: 2, diff: 1,
      stem: "Kelso Bakery makes bread and delivers it to cafés. Which of the following is a non-current asset of the bakery?",
      options: ["Flour held in the store room", "Amounts owed by cafés for bread", "The van used for deliveries", "The balance on its bank account"],
      answer: 2,
      wrong: { 0: "Flour is held to be used up in production within the operating cycle: inventory, a current asset.", 1: "Amounts owed by customers are receivables, collected within the year: a current asset.", 3: "Cash at bank is a current asset." },
      why: "The van is held for use in the business over several years, not for resale, so it is a tangible non-current asset (property, plant and equipment).",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-02", o: "d4a", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about non-current assets true or false?",
      rows: [
        "A non-current asset is expected to be used by the business for more than one year.",
        "An item bought with the intention of reselling it is a non-current asset if it is expensive.",
        "Tangible non-current assets have physical substance.",
        "Property, plant and equipment are held for use, for rental to others or for administration."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Non-current assets are held for use over more than one period; tangible ones have physical form, and IAS 16 includes items held for production, rental or administration. Items held for resale are inventory whatever their price.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-03", o: "d4a", type: "mc", marks: 2, diff: 2,
      stem: "Dorrit Motors is a car dealer. It has 40 new cars on its forecourt waiting to be sold and uses two cars of its own to take customers on test drives. How should Dorrit classify the cars?",
      options: [
        "All 42 cars are non-current assets",
        "All 42 cars are inventory",
        "The 40 cars for sale are non-current assets; the 2 test-drive cars are inventory",
        "The 40 cars for sale are inventory; the 2 test-drive cars are non-current assets"
      ],
      answer: 3,
      wrong: { 0: "The forecourt cars are held for sale in the ordinary course of business, so they are inventory.", 1: "The two test-drive cars are used in the business over time, not held for sale.", 2: "This swaps the two: purpose decides, and the cars for sale are held to be sold." },
      why: "Classification depends on why an asset is held. Cars held for sale are inventory (current assets); cars kept for use in the business are non-current assets.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-04", o: "d4a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are part of IAS 16's definition of property, plant and equipment?",
      options: [
        "Held for use in producing or supplying goods or services",
        "Held for sale in the ordinary course of business",
        "Expected to be used during more than one period",
        "Costing more than a set minimum amount",
        "Paid for in full at the reporting date"
      ],
      answer: [0, 2],
      wrong: { 1: "Items held for sale in the ordinary course of business are inventory.", 3: "A business may set a minimum for convenience, but cost is not part of the definition.", 4: "An asset bought on credit is still property, plant and equipment; payment is not part of the definition." },
      why: "IAS 16 defines property, plant and equipment as tangible items held for use in production or supply, for rental or for administration, and expected to be used during more than one period.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-05", o: "d4a", type: "match", marks: 2, diff: 1,
      stem: "How should Ferrin Printers classify each of these items in its statement of financial position?",
      rows: ["Printing presses used in the works", "Paper held for jobs next month", "Amounts owed by customers", "The freehold land under the works"],
      cols: ["Non-current asset", "Current asset"],
      answer: [0, 1, 1, 0],
      why: "The presses and the land are held for use over many years: non-current. Paper is inventory to be used within the operating cycle and amounts owed by customers are receivables: both current.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-06", o: "d4a", type: "mc", marks: 2, diff: 1,
      stem: "An asset is normally classified as current if it is expected to be realised within ________ after the reporting date. Which words correctly complete this sentence?",
      options: ["six months", "twelve months", "two years", "five years"],
      answer: 1,
      wrong: { 0: "Six months is too short: the test is twelve months (or the normal operating cycle).", 2: "Two years is too long; an asset realised in two years is non-current.", 3: "Five years is far beyond the twelve-month test." },
      why: "Current assets are expected to be realised, sold or used up within twelve months after the reporting date, or within the normal operating cycle.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-07", o: "d4a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: A tangible non-current asset has physical substance. 2: A purchased patent is a tangible non-current asset. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: a patent is a legal right without physical substance.", 2: "Statement 2 is false, so both cannot be correct.", 3: "Statement 1 is true: tangible means having physical form." },
      why: "Tangible assets can be touched: buildings, machines, vehicles. A patent is a right with no physical form, so it is an intangible non-current asset.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-08", o: "d4a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a current asset of a firm of architects?",
      options: ["Insurance paid in advance", "The office building it occupies", "Fees owed by clients", "Cash in the office safe"],
      answer: 1,
      wrong: { 0: "A prepayment is used up within the year: a current asset.", 2: "Fees owed are receivables, collected within the year: a current asset.", 3: "Cash is a current asset." },
      why: "The office building is held for use over many years and not for sale, so it is a non-current asset (property, plant and equipment).",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-09", o: "d4a", type: "match", marks: 2, diff: 2,
      stem: "How should Glenmore Logistics classify each of these items?",
      rows: ["Delivery lorries", "A patent it bought for a tracking device", "Spare fuel held for resale to other hauliers", "Warehouse racking"],
      cols: ["Tangible non-current asset", "Intangible non-current asset", "Current asset"],
      answer: [0, 1, 2, 0],
      why: "Lorries and racking are physical items used over years: tangible non-current assets. The patent is a right without physical form: intangible. Fuel held for resale is inventory: a current asset.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-10", o: "d4a", type: "mc", marks: 2, diff: 2,
      stem: "Under IAS 16, when should the cost of an item of property, plant and equipment be recognised as an asset?",
      options: [
        "When legal title has passed and the full price has been paid",
        "When benefits are probable and cost can be measured reliably",
        "When it costs more than $1,000 and will last at least five years",
        "When it has been insured and entered in the asset register"
      ],
      answer: 1,
      wrong: { 0: "Neither legal title nor payment is a recognition criterion; assets bought on credit are recognised.", 2: "A cost limit is a business's own convenience, and IAS 16 asks for use over more than one period, not five years.", 3: "Insurance and the register are controls, not recognition criteria." },
      why: "IAS 16 recognises an item when it is probable that future economic benefits will flow to the business and its cost can be measured reliably.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-11", o: "d4a", type: "mc", marks: 2, diff: 2,
      stem: "Byte Shack sells laptops to the public. Harcourt Accountants buys laptops from Byte Shack for its staff to use. How does each business classify the laptops it holds?",
      options: [
        "Both hold them as non-current assets",
        "Byte Shack holds them as inventory; Harcourt as non-current assets",
        "Byte Shack holds them as non-current assets; Harcourt as inventory",
        "Both hold them as inventory"
      ],
      answer: 1,
      wrong: { 0: "Byte Shack holds its laptops for sale, so they are inventory.", 2: "This swaps the two: the seller holds inventory, the user holds non-current assets.", 3: "Harcourt uses its laptops in the business over several years, so they are non-current assets." },
      why: "The same item is classified by the purpose it serves: held for sale it is inventory; held for use over more than one period it is a non-current asset.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-12", o: "d4a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are tangible non-current assets of Harlow Dental Practice?",
      options: ["Dental treatment chairs", "Fees owed by patients", "An X-ray machine", "Cash in the till", "Toothbrushes held for sale to patients"],
      answer: [0, 2],
      wrong: { 1: "Fees owed are receivables: a current asset.", 3: "Cash is a current asset.", 4: "Goods held for sale are inventory: a current asset." },
      why: "The chairs and the X-ray machine are physical items used in the practice over several years, so they are tangible non-current assets.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-13", o: "d4a", type: "mc", marks: 2, diff: 2,
      stem: "Why is the cost of a new machine not charged in full to profit or loss in the year it is bought?",
      options: [
        "Because the machine could later be sold for more than it cost",
        "Because the machine was bought with cash rather than on credit",
        "Because its benefits come over several years, so its cost is spread over them",
        "Because only expenses below a set amount may be charged to profit or loss"
      ],
      answer: 2,
      wrong: { 0: "A possible later sale is not the reason; most machines are used until worn out.", 1: "How the machine was paid for does not affect whether it is an asset.", 3: "There is no such rule; large expenses are still charged to profit or loss." },
      why: "Under the accruals concept, a non-current asset's cost is matched with the periods that benefit from it, through depreciation, rather than expensed at once.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-14", o: "d4a", type: "match", marks: 2, diff: 1,
      stem: "Is each of the following a tangible non-current asset of Penhallow Hotel?",
      rows: ["The kitchen ovens", "Food held for guests' meals this week", "The land under the car park", "Unpaid bills of guests who have checked out"],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "Ovens and land are physical items used over years: tangible non-current assets. Food is inventory used up within days, and unpaid bills are receivables: both current assets.",
      rev: ['solve', 'fact']
    },

    // d4b: capital and revenue expenditure
    {
      id: "d4b-01", o: "d4b", type: "match", marks: 2, diff: 1,
      stem: "Ashby Mouldings incurred the following spending. Is each item capital or revenue expenditure?",
      rows: ["Building an extension to the factory", "Repainting the offices", "Installing a new moulding machine", "The yearly service of the vans"],
      cols: ["Capital expenditure", "Revenue expenditure"],
      answer: [0, 1, 0, 1],
      why: "An extension and the installation of a new machine create or improve non-current assets: capital. Repainting and servicing keep existing assets at their present standard: revenue.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-02", o: "d4b", type: "num", marks: 2, diff: 2,
      stem: "Lindley Cartons, registered for sales tax, buys a cutting machine. The costs are in the table. At what amount should the machine be capitalised? Give your answer to the nearest $.",
      table: { caption: "Lindley Cartons: costs of the cutting machine", head: ["Item", "$"], rows: [["List price", "80,000"], ["Trade discount", "5% of list price"], ["Sales tax at 20% on the discounted price (recoverable)", "15,200"], ["Delivery", "1,400"], ["Installation", "3,600"], ["Training the operators", "900"], ["Insurance for the first year", "1,100"]] },
      answer: { value: 81000, dp: 0, unit: "$" },
      steps: [
        "Price after trade discount: $80,000 x 95% = $76,000.",
        "Sales tax is recoverable, so it is left out.",
        "Add delivery $1,400 and installation $3,600: directly attributable.",
        "Cost = $76,000 + $1,400 + $3,600 = $81,000.",
        "Training ($900) and insurance ($1,100) are expenses."
      ],
      why: "Cost under IAS 16 is the purchase price less trade discount plus costs needed to bring the asset to working condition. Recoverable sales tax, training and running costs are excluded.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-03", o: "d4b", type: "mc", marks: 2, diff: 2,
      stem: "Grimsdale Print, registered for sales tax, buys a press. What is the cost of the press to be capitalised?",
      table: { caption: "Grimsdale Print: costs of the press", head: ["Item", "$"], rows: [["Purchase price", "60,000"], ["Sales tax at 20% (recoverable)", "12,000"], ["Delivery", "2,000"], ["Preparing the floor to take the press", "3,000"], ["Two-year maintenance contract", "4,000"]] },
      options: ["$77,000", "$69,000", "$65,000", "$60,000"],
      answer: 2,
      wrong: { 0: "Recoverable sales tax of $12,000 has been included; a registered business reclaims it.", 1: "The maintenance contract ($4,000) is a running cost, charged to profit or loss over the two years.", 3: "Delivery and site preparation are directly attributable and belong in cost." },
      why: "Cost = price $60,000 + delivery $2,000 + site preparation $3,000 = $65,000. Recoverable sales tax and the maintenance contract are left out.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-04", o: "d4b", type: "mc", marks: 2, diff: 2,
      stem: "Nell Lomax runs a gardening business that is not registered for sales tax. She buys a van for $20,000 plus sales tax of $4,000, pays $400 for delivery and $300 for a year's road tax. At what amount should the van be capitalised?",
      options: ["$20,400", "$24,400", "$24,700", "$24,000"],
      answer: 1,
      wrong: { 0: "Nell is not registered, so she cannot reclaim the $4,000 tax; it is part of cost.", 2: "Road tax is a running cost of using the van, charged as an expense.", 3: "Delivery ($400) is directly attributable and belongs in cost." },
      why: "For a business that cannot reclaim sales tax, the tax is part of cost: $20,000 + $4,000 + $400 delivery = $24,400. Road tax is an expense.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-05", o: "d4b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are revenue expenditure?",
      options: [
        "Replacing worn tyres on a delivery van",
        "Legal fees for buying a plot of land",
        "Repairing a roof damaged in a storm",
        "An architect's fee for designing a new warehouse",
        "Buying a new computer server"
      ],
      answer: [0, 2],
      wrong: { 1: "Legal fees on buying land are directly attributable to acquiring it: capital.", 3: "The architect's fee is part of the cost of building the warehouse: capital.", 4: "A new server is a non-current asset acquired: capital." },
      why: "New tyres and a roof repair keep existing assets at their existing standard, so they are revenue expenditure charged to profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-06", o: "d4b", type: "mc", marks: 2, diff: 2,
      stem: "Ottery Foods recorded a $6,000 repair to a refrigeration unit by debiting the refrigeration equipment cost account. What is the effect of this error, before any depreciation?",
      options: [
        "Profit is understated and non-current assets are understated",
        "Profit is overstated and non-current assets are understated",
        "Profit is understated and non-current assets are overstated",
        "Profit is overstated and non-current assets are overstated"
      ],
      answer: 3,
      wrong: { 0: "This is the effect of expensing capital spending, the opposite error.", 1: "The repair was added to the asset, so assets are too high, not too low.", 2: "The expense is missing from profit or loss, so profit is too high." },
      why: "A repair is revenue expenditure. Capitalising it leaves $6,000 out of expenses (profit overstated) and adds it to the asset's cost (non-current assets overstated).",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-07", o: "d4b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: Capital expenditure is shown in the statement of financial position and charged to profit or loss over time through depreciation. 2: A repair becomes capital expenditure if its cost is large. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: the nature of the spending, not its size, decides.", 2: "Statement 2 is false, so both cannot be correct.", 3: "Statement 1 is true: capitalised cost reaches profit or loss through depreciation." },
      why: "Capital spending is carried as an asset and depreciated. A repair keeps an asset at its existing standard, so it is revenue expenditure however much it costs.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-08", o: "d4b", type: "mc", marks: 2, diff: 1,
      stem: "Spending that improves a non-current asset beyond its earlier standard, such as adding a floor to a building, is ________ expenditure. Which word correctly completes this sentence?",
      options: ["revenue", "deferred", "capital", "operating"],
      answer: 2,
      wrong: { 0: "Revenue expenditure keeps assets at their existing standard; an extra floor improves the asset.", 1: "Deferred is not the term used for spending that improves an asset.", 3: "Operating costs run the business; they are revenue expenditure." },
      why: "An improvement that adds capacity or extends the asset's life is capital expenditure, added to the asset's cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-09", o: "d4b", type: "mc", marks: 2, diff: 3,
      stem: "Harbury Glass charged $12,000 to repairs for an extension to its warehouse. Profit before correcting this is $90,000. Its policy is to depreciate buildings at 10% a year on cost with a full charge in the year of acquisition. What is profit after the correction?",
      options: ["$100,800", "$102,000", "$78,000", "$76,800"],
      answer: 0,
      wrong: { 1: "The extension must now be depreciated: $1,200 for the year is missing.", 2: "The $12,000 should be added back to profit, not deducted again.", 3: "The repair charge is removed, so profit rises; here both amounts were deducted." },
      why: "The extension is capital. Remove it from repairs (+$12,000) and charge depreciation of 10% x $12,000 = $1,200: $90,000 + $12,000 - $1,200 = $100,800.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-10", o: "d4b", type: "mc", marks: 2, diff: 1,
      stem: "Morden Estates buys a plot of land for a new depot. Which of these costs is included in the cost of the land?",
      options: [
        "The surveyor's fee for the purchase",
        "A party to mark the start of building",
        "Training staff who will work at the depot",
        "A share of the head office's running costs"
      ],
      answer: 0,
      wrong: { 1: "An opening event does not bring the asset to working condition; it is an expense.", 2: "Training is always an expense.", 3: "General overheads are not directly attributable to the asset." },
      why: "Professional fees for acquiring an asset are directly attributable costs, so they are capitalised as part of its cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-11", o: "d4b", type: "mr", marks: 2, diff: 2,
      stem: "Kestrel Drinks installs a new bottling line. Which TWO of these costs are charged to profit or loss rather than included in the cost of the line?",
      options: [
        "Running tests to check that the line works properly",
        "Training staff to operate the line",
        "Delivering the line to the factory",
        "Advertising the drink the line will bottle",
        "Import duty paid on the line"
      ],
      answer: [1, 3],
      wrong: { 0: "Testing that the asset works is directly attributable: capital.", 2: "Delivery is directly attributable: capital.", 4: "Import duty that cannot be recovered is part of the purchase price: capital." },
      why: "Training and advertising do not bring the line itself to working condition, so IAS 16 excludes them from cost; they are expenses.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-12", o: "d4b", type: "match", marks: 2, diff: 2,
      stem: "Bellwood Transport incurred the following spending. Is each item capital or revenue expenditure?",
      rows: ["A new lorry", "Diesel for the lorries", "Fitting a tail-lift to an old lorry so it can carry heavier loads", "Drivers' wages"],
      cols: ["Capital expenditure", "Revenue expenditure"],
      answer: [0, 1, 0, 1],
      why: "A new lorry is acquired and a tail-lift improves an existing lorry's capacity: capital. Fuel and wages are costs of running the business: revenue.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-13", o: "d4b", type: "mc", marks: 2, diff: 2,
      stem: "Sorrel Crafts charged the $8,000 cost of a new kiln to its repairs expense account. What is the effect of this error, before any depreciation?",
      options: [
        "Profit is understated and non-current assets are understated",
        "Profit is overstated and non-current assets are overstated",
        "Profit is understated and non-current assets are overstated",
        "Profit is overstated and non-current assets are understated"
      ],
      answer: 0,
      wrong: { 1: "This is the effect of capitalising a repair, the opposite error.", 2: "The kiln is missing from non-current assets, so they are too low.", 3: "An extra $8,000 expense has been charged, so profit is too low." },
      why: "The kiln is capital expenditure. Expensing it charges $8,000 too much to profit (understated) and leaves it out of non-current assets (understated).",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-14", o: "d4b", type: "num", marks: 2, diff: 2,
      stem: "Thornbury Garden Centre spent the amounts in the table during the year. What is its total capital expenditure for the year? Give your answer to the nearest $.",
      table: { caption: "Thornbury Garden Centre: spending in the year", head: ["Item", "$"], rows: [["New shelving for the warehouse", "8,500"], ["Delivery of the shelving", "300"], ["Redecorating the shop", "2,200"], ["Replacing a broken window", "450"], ["A plot of land for a car park", "60,000"], ["Legal fees on buying the land", "1,800"], ["Insurance of the buildings", "1,200"]] },
      answer: { value: 70600, dp: 0, unit: "$" },
      steps: [
        "Capital: shelving $8,500 + its delivery $300 = $8,800.",
        "Capital: land $60,000 + legal fees $1,800 = $61,800.",
        "Total capital expenditure = $8,800 + $61,800 = $70,600.",
        "Redecorating, the window and insurance ($3,850) are revenue expenditure."
      ],
      why: "Acquiring assets and costs directly attributable to them are capital. Redecorating, repairs and insurance keep the business running and are expenses.",
      rev: ['solve', 'fact']
    },

    // d4c: recording acquisitions and disposals
    {
      id: "d4c-01", o: "d4c", type: "mc", marks: 2, diff: 1,
      stem: "Pryor Joinery buys a sanding machine on credit for $25,000 from an equipment dealer. Which journal records the purchase?",
      options: [
        "Dr Purchases $25,000, Cr Trade payables $25,000",
        "Dr Other payables $25,000, Cr Machinery $25,000",
        "Dr Machinery $25,000, Cr Bank $25,000",
        "Dr Machinery $25,000, Cr Other payables $25,000"
      ],
      answer: 3,
      wrong: { 0: "Purchases is for goods bought for resale; a machine for use is debited to its asset account.", 1: "Debit and credit are swapped: the asset rises (debit) and the amount owed rises (credit).", 2: "The machine was bought on credit, so no money has left the bank yet." },
      why: "A non-current asset bought on credit increases the asset (Dr Machinery) and a liability for something other than goods for resale (Cr Other payables).",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-02", o: "d4c", type: "match", marks: 2, diff: 1,
      stem: "Selby Foods is selling a mixer. Which entry, if any, is made in each account to remove the mixer's cost of $14,000?",
      rows: ["Disposal account", "Plant and machinery cost", "Accumulated depreciation"],
      cols: ["Debit", "Credit", "No entry"],
      answer: [0, 1, 2],
      why: "The cost leaves the asset account (Cr Plant and machinery cost) and enters the disposal account (Dr Disposal). Accumulated depreciation is moved by a separate entry.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-03", o: "d4c", type: "match", marks: 2, diff: 2,
      stem: "Rook Haulage is selling a lorry with accumulated depreciation of $41,000. Which entry, if any, is made in each account to transfer this depreciation?",
      rows: ["Accumulated depreciation", "Disposal account", "Profit or loss"],
      cols: ["Debit", "Credit", "No entry"],
      answer: [0, 1, 2],
      why: "Accumulated depreciation has a credit balance, so it is cleared by a debit; the matching credit goes to the disposal account. Profit or loss is touched only by the final balance.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-04", o: "d4c", type: "mc", marks: 2, diff: 1,
      stem: "Weald Printers sells an old guillotine and receives $1,800 by bank transfer. Which journal records the proceeds?",
      options: [
        "Dr Bank $1,800, Cr Disposal $1,800",
        "Dr Bank $1,800, Cr Sales revenue $1,800",
        "Dr Disposal $1,800, Cr Bank $1,800",
        "Dr Bank $1,800, Cr Machinery cost $1,800"
      ],
      answer: 0,
      wrong: { 1: "Proceeds from selling a non-current asset are not sales revenue.", 2: "Debit and credit are swapped: money has come in, so the bank is debited.", 3: "The cost account is cleared with the asset's cost, not with the proceeds." },
      why: "Cash in is a debit to the bank. The proceeds are credited to the disposal account, where they are compared with the asset's carrying amount.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-05", o: "d4c", type: "num", marks: 2, diff: 2,
      stem: "Marlow Cleaning sold a vehicle. Its disposal account so far is shown below. What balancing figure is needed to close the account? Give your answer to the nearest $.",
      table: { caption: "Disposal account", head: ["Debit", "$", "Credit", "$"], rows: [["Vehicles cost", "18,000", "Accumulated depreciation", "11,500"], ["", "", "Bank", "5,200"]] },
      answer: { value: 1300, dp: 0, unit: "$" },
      steps: [
        "Debits: $18,000.",
        "Credits: $11,500 + $5,200 = $16,700.",
        "Balancing figure: $18,000 - $16,700 = $1,300.",
        "It is a credit to the disposal account, a loss charged to profit or loss."
      ],
      why: "The disposal account's balance is the gain or loss on disposal. Here debits exceed credits, so a $1,300 credit closes the account: a loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-06", o: "d4c", type: "mc", marks: 2, diff: 2,
      stem: "Tilney Dental's disposal account for a scanner is shown below. Which entry closes the account?",
      table: { caption: "Disposal account", head: ["Debit", "$", "Credit", "$"], rows: [["Equipment cost", "9,600", "Accumulated depreciation", "7,200"], ["", "", "Other receivables", "3,100"]] },
      options: [
        "A loss of $700: Dr Profit or loss, Cr Disposal",
        "A gain of $700: Dr Disposal, Cr Profit or loss",
        "A loss of $700: Dr Disposal, Cr Profit or loss",
        "A gain of $700: Dr Profit or loss, Cr Disposal"
      ],
      answer: 1,
      wrong: { 0: "Credits ($10,300) exceed debits ($9,600), so the result is a gain, not a loss.", 2: "The entry is the one that closes a gain: credits exceed debits, so this is not a loss.", 3: "A gain is credited to profit or loss; this entry would charge it as an expense." },
      why: "Credits of $7,200 + $3,100 = $10,300 exceed the cost of $9,600 by $700: a gain. It is closed by Dr Disposal $700, Cr Profit or loss $700.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-07", o: "d4c", type: "mc", marks: 2, diff: 2,
      stem: "Cressing Bakery, registered for sales tax, buys an oven for $40,000 plus sales tax at 20% and pays by bank transfer. Which journal records the purchase?",
      options: [
        "Dr Ovens $48,000, Cr Bank $48,000",
        "Dr Ovens $40,000, Cr Bank $40,000",
        "Dr Ovens $40,000, Dr Sales tax $8,000, Cr Bank $48,000",
        "Dr Bank $48,000, Cr Ovens $40,000, Cr Sales tax $8,000"
      ],
      answer: 2,
      wrong: { 0: "A registered business reclaims the tax, so it is not part of the oven's cost.", 1: "The bank paid $48,000 including tax; the tax is a separate debit, not left out.", 3: "Debits and credits are swapped: the business paid money out." },
      why: "The oven is recorded at its net cost of $40,000; the recoverable tax of $8,000 is debited to the sales tax account; the bank is credited with the $48,000 paid.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-08", o: "d4c", type: "mc", marks: 2, diff: 1,
      stem: "The money received for an old delivery van that a business has sold should be credited to ________. Which words correctly complete this sentence?",
      options: ["sales revenue", "the vans cost account", "the disposal account", "retained earnings"],
      answer: 2,
      wrong: { 0: "Only goods or services the business trades in are sales revenue.", 1: "The cost account is cleared with the van's cost, not its proceeds.", 3: "Proceeds are not taken straight to equity; only the gain or loss reaches profit." },
      why: "Proceeds go to the disposal account, which also holds the van's cost and accumulated depreciation; its balance is the gain or loss on disposal.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-09", o: "d4c", type: "num", marks: 2, diff: 2,
      stem: "Hexton Engineering's machinery cost account for the year is shown below. What is the closing balance carried down? Give your answer to the nearest $.",
      table: { caption: "Machinery cost account", head: ["Debit", "$", "Credit", "$"], rows: [["Balance b/d", "120,000", "Disposal", "28,000"], ["Bank (new lathe)", "35,000", "Balance c/d", "?"]] },
      answer: { value: 127000, dp: 0, unit: "$" },
      steps: [
        "Debits: $120,000 + $35,000 = $155,000.",
        "Credits before the balance: $28,000.",
        "Balance c/d = $155,000 - $28,000 = $127,000 (a debit balance brought down)."
      ],
      why: "An asset cost account rises with additions (debits) and falls by the cost of assets disposed of (credits); the balance carried down is the difference.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-10", o: "d4c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about recording non-current assets true or false?",
      rows: [
        "Only the carrying amount of an asset sold is transferred to the disposal account.",
        "A machine bought on credit is credited to other payables.",
        "Accumulated depreciation on an asset sold is debited to the accumulated depreciation account.",
        "A loss on disposal is a debit balance left on the disposal account before it is closed."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 0],
      why: "Cost and accumulated depreciation are transferred separately, so the first statement is false. Assets bought on credit go to other payables; depreciation is cleared by a debit; debits above credits show a loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-11", o: "d4c", type: "mc", marks: 2, diff: 2,
      stem: "Ashdown Studios buys lighting equipment for $14,000. It pays $4,000 by bank transfer now and will pay the rest in 60 days. Which journal records the purchase?",
      options: [
        "Dr Equipment $14,000, Cr Bank $4,000, Cr Other payables $10,000",
        "Dr Equipment $4,000, Cr Bank $4,000",
        "Dr Equipment $14,000, Cr Bank $14,000",
        "Dr Equipment $10,000, Dr Bank $4,000, Cr Other payables $14,000"
      ],
      answer: 0,
      wrong: { 1: "The asset is recorded at its full cost when acquired, not only the part paid.", 2: "Only $4,000 has been paid; $10,000 is still owed.", 3: "The bank paid money out, so it is credited, and the equipment's cost is $14,000." },
      why: "The equipment is recorded at its full cost of $14,000; the bank falls by the $4,000 paid and other payables rise by the $10,000 still owed.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-12", o: "d4c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are posted to the debit side of a disposal account?",
      options: [
        "The cost of the asset disposed of",
        "Accumulated depreciation on the asset",
        "Sale proceeds received",
        "Costs paid to dismantle and remove the asset",
        "Insurance money received for the asset"
      ],
      answer: [0, 3],
      wrong: { 1: "Accumulated depreciation is credited to the disposal account.", 2: "Proceeds are credited to the disposal account.", 4: "Insurance compensation is a form of proceeds, credited to the disposal account." },
      why: "The asset's cost and any costs of disposing of it are debits in the disposal account; depreciation and anything received are credits.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-13", o: "d4c", type: "num", marks: 2, diff: 2,
      stem: "The accumulated depreciation account for Calder Freight's vehicles is shown below. What is the balance carried down? Give your answer to the nearest $.",
      table: { caption: "Accumulated depreciation: vehicles", head: ["Debit", "$", "Credit", "$"], rows: [["Disposal", "22,000", "Balance b/d", "64,000"], ["Balance c/d", "?", "Depreciation charge for the year", "15,000"]] },
      answer: { value: 57000, dp: 0, unit: "$" },
      steps: [
        "Credits: $64,000 + $15,000 = $79,000.",
        "Debits before the balance: $22,000 (depreciation on the vehicle sold).",
        "Balance c/d = $79,000 - $22,000 = $57,000, brought down as a credit balance."
      ],
      why: "Accumulated depreciation grows with each year's charge (credit) and falls by the depreciation on assets disposed of (debit to the account, credit to disposal).",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-14", o: "d4c", type: "mc", marks: 2, diff: 2,
      stem: "Lund Signs sells a cutting table on credit to another company for $2,500. Which journal records the amount receivable?",
      options: [
        "Dr Trade receivables $2,500, Cr Sales revenue $2,500",
        "Dr Disposal $2,500, Cr Other receivables $2,500",
        "Dr Other receivables $2,500, Cr Disposal $2,500",
        "Dr Bank $2,500, Cr Disposal $2,500"
      ],
      answer: 2,
      wrong: { 0: "The table is not stock in trade: the proceeds are not sales revenue.", 1: "Debit and credit are swapped: the amount owed to Lund is an asset, a debit.", 3: "No cash has been received yet; the buyer owes the money." },
      why: "Proceeds owed on a non-current asset sold on credit are an asset (Dr Other receivables) and are credited to the disposal account.",
      rev: ['solve', 'fact']
    },

    // d4d: gain or loss on disposal, part exchange
    {
      id: "d4d-01", o: "d4d", type: "num", marks: 2, diff: 1,
      stem: "Burwell Plastics sold a moulding machine for $15,500. It had cost $45,000 and its accumulated depreciation at the date of sale was $27,000. What is the loss on disposal? Give your answer to the nearest $.",
      answer: { value: 2500, dp: 0, unit: "$" },
      steps: [
        "Carrying amount: $45,000 - $27,000 = $18,000.",
        "Loss: $18,000 - $15,500 = $2,500."
      ],
      why: "The loss is the amount by which the carrying amount (cost less accumulated depreciation) exceeds the proceeds.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4d-02", o: "d4d", type: "mc", marks: 2, diff: 2,
      stem: "Hallam Brewing sold a bottling machine that cost $60,000 and had accumulated depreciation of $38,000. The buyer paid $25,000, and Hallam paid $1,200 to dismantle and remove the machine. What is the result of the disposal?",
      options: ["A gain of $3,000", "A loss of $36,200", "A gain of $1,800", "A gain of $4,200"],
      answer: 2,
      wrong: { 0: "The removal costs of $1,200 have been left out; they reduce net proceeds.", 1: "Proceeds have been compared with cost; accumulated depreciation must be deducted first.", 3: "The removal costs have been added to proceeds instead of deducted." },
      why: "Carrying amount: $60,000 - $38,000 = $22,000. Net proceeds: $25,000 - $1,200 = $23,800. Gain: $23,800 - $22,000 = $1,800.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4d-03", o: "d4d", type: "num", marks: 2, diff: 2,
      stem: "Orwell Press part-exchanged an old press for a new one with a price of $70,000. The dealer allowed $12,000 for the old press and Orwell paid $58,000 by bank transfer. The old press cost $50,000 and had accumulated depreciation of $35,000. What is the loss on disposal of the old press? Give your answer to the nearest $.",
      answer: { value: 3000, dp: 0, unit: "$" },
      steps: [
        "Carrying amount of the old press: $50,000 - $35,000 = $15,000.",
        "Proceeds are the trade-in allowance: $12,000.",
        "Loss: $15,000 - $12,000 = $3,000."
      ],
      why: "In a part exchange the trade-in allowance is the old asset's proceeds; comparing it with the carrying amount gives the gain or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4d-04", o: "d4d", type: "mc", marks: 2, diff: 2,
      stem: "Fenby Florists buys a new van with a list price of $32,000. The garage allows $6,500 for Fenby's old van, which has a carrying amount of $5,000, and Fenby pays $25,500. At what cost is the new van recorded?",
      options: ["$32,000", "$25,500", "$38,500", "$30,500"],
      answer: 0,
      wrong: { 1: "Only the cash paid has been recorded; the allowance is also part of the price paid.", 2: "The allowance has been added on top of the full price, counting it twice.", 3: "The old van's carrying amount has been added to the cash; the allowance, not the carrying amount, is what was given." },
      why: "The new asset is recorded at its full price of $32,000: cash of $25,500 plus the old van given in part exchange at its allowance of $6,500.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4d-05", o: "d4d", type: "match", marks: 2, diff: 2,
      stem: "Fenby Florists receives a trade-in allowance of $6,500 for its old van against a new van. Which entry, if any, records the allowance in each account?",
      rows: ["Vans cost (new van)", "Disposal account", "Bank"],
      cols: ["Debit", "Credit", "No entry"],
      answer: [0, 1, 2],
      why: "The allowance is part of the new van's cost (Dr Vans cost) and the old van's proceeds (Cr Disposal). No money moves for the allowance itself.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4d-06", o: "d4d", type: "mc", marks: 2, diff: 3,
      stem: "Grainger Farms part-exchanged an old tractor (cost $24,000, accumulated depreciation $15,600) for a new tractor priced at $40,000. The dealer allowed $9,000 for the old tractor and Grainger paid $31,000. What is the result of the disposal?",
      options: ["A loss of $15,000", "A gain of $9,000", "A loss of $600", "A gain of $600"],
      answer: 3,
      wrong: { 0: "The allowance has been compared with cost instead of carrying amount.", 1: "The whole allowance has been treated as a gain, ignoring the old tractor's carrying amount.", 2: "The sign is reversed: the allowance exceeds the carrying amount, so it is a gain." },
      why: "Carrying amount: $24,000 - $15,600 = $8,400. Proceeds (allowance) $9,000 exceed it by $600, so there is a gain of $600.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4d-07", o: "d4d", type: "num", marks: 2, diff: 3,
      stem: "Petra Voss bought a machine on 1 January 20X1 for $20,000. She depreciates machinery at 20% a year on cost, with a full year's charge in the year of purchase and none in the year of disposal. She sold the machine on 1 March 20X4 for $9,000. What is the gain on disposal? Give your answer to the nearest $.",
      answer: { value: 1000, dp: 0, unit: "$" },
      steps: [
        "Yearly charge: $20,000 x 20% = $4,000.",
        "Years charged: 20X1, 20X2 and 20X3 (none in 20X4) = 3 x $4,000 = $12,000.",
        "Carrying amount: $20,000 - $12,000 = $8,000.",
        "Gain: $9,000 - $8,000 = $1,000."
      ],
      why: "Accumulated depreciation to the disposal date follows the business's policy; the gain is proceeds less the carrying amount at that date.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4d-08", o: "d4d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: A gain on disposal of a non-current asset is included in sales revenue. 2: A loss on disposal means that the net proceeds were less than the asset's carrying amount. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false: revenue is income from ordinary trading, and a gain on disposal is shown separately.", 2: "Statement 1 is false, so both cannot be correct.", 3: "Statement 2 is true: a loss arises when net proceeds fall short of the carrying amount." },
      why: "A gain or loss on disposal is net proceeds less carrying amount, and it is shown in profit or loss apart from revenue. Proceeds below the carrying amount give a loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4d-09", o: "d4d", type: "num", marks: 2, diff: 3,
      stem: "Iona Kerr sold some office furniture that cost $30,000 and had accumulated depreciation of $21,000. The disposal gave a loss of $1,750. What were the sale proceeds? Give your answer to the nearest $.",
      answer: { value: 7250, dp: 0, unit: "$" },
      steps: [
        "Carrying amount: $30,000 - $21,000 = $9,000.",
        "A loss means proceeds were below the carrying amount.",
        "Proceeds: $9,000 - $1,750 = $7,250."
      ],
      why: "Proceeds less carrying amount gives the gain or loss, so proceeds are the carrying amount less the loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4d-10", o: "d4d", type: "mc", marks: 2, diff: 1,
      stem: "When a non-current asset is sold, which amount is reported in profit or loss for the year?",
      options: [
        "The sale proceeds received for the asset",
        "The asset's carrying amount at the date of sale",
        "The asset's original cost less the proceeds",
        "Proceeds less the asset's carrying amount"
      ],
      answer: 3,
      wrong: { 0: "Proceeds go to the disposal account, not straight to profit or loss.", 1: "The carrying amount is removed from the statement of financial position, not expensed whole.", 2: "Comparing with cost ignores the depreciation already charged on the asset." },
      why: "Only the gain or loss on disposal, proceeds less carrying amount, reaches profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4d-11", o: "d4d", type: "num", marks: 2, diff: 3,
      stem: "Wexcombe Café part-exchanged an old coffee machine for a new one priced at $48,000 and paid the balance in cash. The old machine had a carrying amount of $7,000, and the part exchange gave a gain on disposal of $1,500. How much cash did the café pay? Give your answer to the nearest $.",
      answer: { value: 39500, dp: 0, unit: "$" },
      steps: [
        "Gain = allowance - carrying amount, so allowance = $7,000 + $1,500 = $8,500.",
        "Cash paid = price - allowance = $48,000 - $8,500 = $39,500."
      ],
      why: "The trade-in allowance is the old asset's proceeds. The new asset's price is met partly by the allowance and partly by cash.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4d-12", o: "d4d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about part exchange true or false?",
      rows: [
        "The trade-in allowance is treated as the proceeds of the old asset.",
        "The new asset is recorded at the cash paid only.",
        "The old asset's cost and accumulated depreciation pass through the disposal account.",
        "A part exchange never gives a gain or loss on disposal."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "The allowance is the old asset's proceeds and the old asset is cleared through the disposal account as usual. The new asset is recorded at its full price, and a gain or loss arises whenever the allowance differs from the carrying amount.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4d-13", o: "d4d", type: "mc", marks: 2, diff: 1,
      stem: "The gain or loss on disposal is the difference between the disposal proceeds and the asset's ________ at the date of disposal. Which words correctly complete this sentence?",
      options: ["original cost", "carrying amount", "accumulated depreciation", "replacement cost"],
      answer: 1,
      wrong: { 0: "Comparing with cost ignores the depreciation already charged.", 2: "Accumulated depreciation is only part of the carrying amount calculation.", 3: "Replacement cost of a new asset plays no part in the gain or loss." },
      why: "Gain or loss on disposal = proceeds - carrying amount, where carrying amount is cost (or valuation) less accumulated depreciation.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4d-14", o: "d4d", type: "mc", marks: 2, diff: 2,
      stem: "Kingsley Labels part-exchanged a printer. Its disposal account so far is shown below. What does the account show?",
      table: { caption: "Disposal account", head: ["Debit", "$", "Credit", "$"], rows: [["Machinery cost", "36,000", "Accumulated depreciation", "22,500"], ["", "", "Machinery cost (trade-in allowance)", "11,000"]] },
      options: ["A gain of $2,500", "A loss of $13,500", "A loss of $2,500", "A loss of $25,000"],
      answer: 2,
      wrong: { 0: "Debits ($36,000) exceed credits ($33,500), which is a loss, not a gain.", 1: "The trade-in allowance has been left out; it is the printer's proceeds.", 3: "Accumulated depreciation has been left out: cost less allowance is not the loss." },
      why: "Carrying amount $36,000 - $22,500 = $13,500; allowance $11,000. Debits exceed credits by $2,500: a loss on disposal of $2,500.",
      rev: ['solve', 'fact']
    },

    // d4e: revaluation
    {
      id: "d4e-01", o: "d4e", type: "num", marks: 2, diff: 1,
      stem: "Marsh Lane Ltd's office building cost $250,000 and has accumulated depreciation of $50,000. It is revalued to $320,000. What is the revaluation surplus? Give your answer to the nearest $.",
      answer: { value: 120000, dp: 0, unit: "$" },
      steps: [
        "Carrying amount before revaluation: $250,000 - $50,000 = $200,000.",
        "Surplus: $320,000 - $200,000 = $120,000."
      ],
      why: "The revaluation surplus is the valuation less the carrying amount just before the revaluation, because accumulated depreciation is cleared as well.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4e-02", o: "d4e", type: "mc", marks: 2, diff: 2,
      stem: "Crest Hotels Ltd revalues a hotel building that cost $180,000 and has accumulated depreciation of $36,000. The valuation is $210,000. What is the credit to the revaluation surplus?",
      options: ["$30,000", "$174,000", "$36,000", "$66,000"],
      answer: 3,
      wrong: { 0: "Valuation has been compared with cost; accumulated depreciation is also cleared.", 1: "Accumulated depreciation has been deducted from the valuation instead of from cost.", 2: "Only the accumulated depreciation has been counted, not the rise above cost." },
      why: "Carrying amount: $180,000 - $36,000 = $144,000. Surplus: $210,000 - $144,000 = $66,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4e-03", o: "d4e", type: "match", marks: 2, diff: 2,
      stem: "Arden Ltd's warehouse cost $300,000 and has accumulated depreciation of $60,000. It is revalued to $400,000. Which entry, if any, is made in each account?",
      rows: ["Warehouse cost/valuation", "Accumulated depreciation", "Revaluation surplus", "Retained earnings"],
      cols: ["Debit", "Credit", "No entry"],
      answer: [0, 0, 1, 2],
      why: "Dr Warehouse $100,000 (to raise it to $400,000), Dr Accumulated depreciation $60,000 (to clear it), Cr Revaluation surplus $160,000. Retained earnings are not affected.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4e-04", o: "d4e", type: "mc", marks: 2, diff: 1,
      stem: "How is a gain on the upward revaluation of land shown in a company's financial statements?",
      options: [
        "As other income included within profit for the year",
        "In other comprehensive income and the revaluation surplus",
        "As a direct addition to retained earnings",
        "As a non-current liability until the land is eventually sold"
      ],
      answer: 1,
      wrong: { 0: "A revaluation gain is unrealised and is not part of profit for the year.", 2: "The gain is held in a separate reserve, the revaluation surplus, not in retained earnings.", 3: "A surplus is part of equity, not an amount owed to anyone." },
      why: "Under IAS 16 an upward revaluation is reported in other comprehensive income and accumulated in equity as the revaluation surplus.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4e-05", o: "d4e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about revaluing property, plant and equipment under IAS 16 are correct?",
      options: [
        "If one building is revalued, all buildings in that class must be revalued",
        "A revaluation gain is credited to profit or loss for the year",
        "Revaluations must be frequent enough that carrying amounts stay close to fair value",
        "Once revalued, an asset is no longer depreciated",
        "Only increases in value may be recorded"
      ],
      answer: [0, 2],
      wrong: { 1: "Gains go to other comprehensive income and the revaluation surplus, not profit for the year.", 3: "A revalued asset is still depreciated, on its revalued amount.", 4: "Decreases are recorded too, against any surplus first and then in profit or loss." },
      why: "IAS 16 requires the whole class to be revalued, so the business cannot pick only assets that have risen, and the valuations to be kept up to date.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4e-06", o: "d4e", type: "mc", marks: 2, diff: 2,
      stem: "Lowfield Ltd's depot cost $250,000 and has accumulated depreciation of $40,000. It is revalued to $300,000. At what amount is the depot shown in the statement of financial position immediately after the revaluation?",
      options: ["$250,000", "$210,000", "$340,000", "$300,000"],
      answer: 3,
      wrong: { 0: "Cost is replaced by the valuation under the revaluation model.", 1: "This is the carrying amount before the revaluation.", 2: "The surplus of $90,000 has been added to cost; the depot is carried at its valuation instead." },
      why: "After revaluation the depot is carried at its valuation of $300,000, with accumulated depreciation cleared to nil.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4e-07", o: "d4e", type: "match", marks: 2, diff: 2,
      stem: "Where does each of these items appear in Corbel Ltd's financial statements?",
      rows: [
        "A gain on revaluing a building in the year",
        "The balance on the revaluation surplus at the year end",
        "A fall in value of a building that has no revaluation surplus"
      ],
      cols: ["Profit or loss for the year", "Other comprehensive income", "Equity in the statement of financial position"],
      answer: [1, 2, 0],
      why: "A revaluation gain is other comprehensive income and builds up the revaluation surplus in equity. A fall in value with no surplus on that asset to absorb it is an expense in profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4e-08", o: "d4e", type: "mc", marks: 2, diff: 2,
      stem: "Bramley Ltd uses the revaluation model. A building with a carrying amount of $220,000 is revalued to $190,000. The building has never been revalued before. Which journal records the revaluation?",
      options: [
        "Dr Revaluation surplus $30,000, Cr Buildings $30,000",
        "Dr Profit or loss $30,000, Cr Buildings $30,000",
        "Dr Buildings $30,000, Cr Profit or loss $30,000",
        "Dr Retained earnings $30,000, Cr Buildings $30,000"
      ],
      answer: 1,
      wrong: { 0: "There is no surplus on this building to absorb the fall; a decrease can only be set against a surplus on the same asset.", 2: "Debit and credit are swapped: the asset falls in value.", 3: "A fall in value is not taken straight to retained earnings; it passes through profit or loss." },
      why: "With no earlier surplus on the building, the whole $30,000 fall is an expense in profit or loss, and the building's carrying amount is reduced.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4e-09", o: "d4e", type: "mc", marks: 2, diff: 3,
      stem: "Sefton Ltd's factory was revalued upwards three years ago, creating a surplus of $20,000 that is still in full. Its carrying amount is now $150,000 and it is revalued down to $115,000. How is the fall in value recorded?",
      options: [
        "$35,000 as an expense in profit or loss",
        "$35,000 against the revaluation surplus",
        "$20,000 against the revaluation surplus and $15,000 in profit or loss",
        "$15,000 against the revaluation surplus and $20,000 in profit or loss"
      ],
      answer: 2,
      wrong: { 0: "The surplus held for the same asset must be used first.", 1: "The surplus is only $20,000; it cannot go below nil, so the rest is an expense.", 3: "The split is the wrong way round: the whole $20,000 surplus is used first." },
      why: "The $35,000 fall is set first against the $20,000 surplus for that factory (through other comprehensive income); the remaining $15,000 is an expense in profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4e-10", o: "d4e", type: "mc", marks: 2, diff: 1,
      stem: "A revaluation gain is reported as other comprehensive income and accumulated in the ________, part of equity. Which words correctly complete this sentence?",
      options: ["retained earnings", "share premium", "revaluation surplus", "non-current liabilities"],
      answer: 2,
      wrong: { 0: "Retained earnings hold accumulated profits; an unrealised revaluation gain is kept separately.", 1: "Share premium arises when shares are issued above nominal value.", 3: "Liabilities are amounts owed, not equity reserves." },
      why: "Revaluation gains are held in the revaluation surplus, a reserve within equity, until transferred to retained earnings.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4e-11", o: "d4e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about an upward revaluation. 1: It increases profit for the year. 2: It increases total comprehensive income for the year. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false: the gain is other comprehensive income, not profit.", 2: "Statement 1 is false, so both cannot be correct.", 3: "Statement 2 is true: total comprehensive income includes other comprehensive income." },
      why: "An upward revaluation is other comprehensive income, so it raises total comprehensive income but leaves profit for the year unchanged.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4e-12", o: "d4e", type: "match", marks: 2, diff: 1,
      stem: "Hollin Ltd revalues its head office upwards. Does the revaluation have each of these effects?",
      rows: ["Non-current assets increase", "Cash at bank increases", "Equity increases", "Profit for the year increases"],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "The building's carrying amount rises and the revaluation surplus in equity rises by the same amount. No cash is received, and the gain is other comprehensive income, not profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4e-13", o: "d4e", type: "num", marks: 2, diff: 2,
      stem: "Rydal Ltd's revaluation surplus at the start of the year is $40,000. During the year it revalues land, with a gain of $75,000, and transfers $2,500 from the surplus to retained earnings. What is the revaluation surplus at the year end? Give your answer to the nearest $.",
      answer: { value: 112500, dp: 0, unit: "$" },
      steps: [
        "Opening surplus: $40,000.",
        "Add the revaluation gain: $40,000 + $75,000 = $115,000.",
        "Less the transfer to retained earnings: $115,000 - $2,500 = $112,500."
      ],
      why: "The revaluation surplus rises with gains reported in other comprehensive income and falls with transfers to retained earnings.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4e-14", o: "d4e", type: "mc", marks: 2, diff: 2,
      stem: "Tanton Ltd's profit for the year is $84,000. During the year it revalued its buildings, giving a gain of $30,000, and paid dividends of $20,000. What is its total comprehensive income for the year?",
      options: ["$94,000", "$114,000", "$84,000", "$64,000"],
      answer: 1,
      wrong: { 0: "Dividends are paid to owners and are not deducted in arriving at comprehensive income.", 2: "The revaluation gain of $30,000 is other comprehensive income and must be added.", 3: "Dividends have been deducted and the revaluation gain left out." },
      why: "Total comprehensive income = profit $84,000 + other comprehensive income $30,000 = $114,000. Dividends appear in the statement of changes in equity.",
      rev: ['solve', 'fact']
    },

    // d4f: disposal of a revalued asset
    {
      id: "d4f-01", o: "d4f", type: "num", marks: 2, diff: 2,
      stem: "Harrowby Ltd revalued a warehouse to $600,000 on 1 January 20X2 and depreciates it over its remaining life of 40 years. It sold the warehouse on 31 December 20X4, after charging three years' depreciation, for $590,000. What gain on disposal is reported in profit or loss? Give your answer to the nearest $.",
      answer: { value: 35000, dp: 0, unit: "$" },
      steps: [
        "Yearly depreciation: $600,000 / 40 = $15,000.",
        "Depreciation since revaluation: 3 x $15,000 = $45,000.",
        "Carrying amount: $600,000 - $45,000 = $555,000.",
        "Gain: $590,000 - $555,000 = $35,000."
      ],
      why: "The gain on disposal of a revalued asset is proceeds less its carrying amount based on the valuation, less depreciation since the revaluation.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-02", o: "d4f", type: "mc", marks: 2, diff: 2,
      stem: "Ellery Ltd bought land for $150,000 and later revalued it to $230,000. It has now sold the land for $260,000. Land is not depreciated. What gain on disposal is reported in profit or loss?",
      options: ["$110,000", "$80,000", "$30,000", "$260,000"],
      answer: 2,
      wrong: { 0: "This compares proceeds with the original cost; the carrying amount is the valuation of $230,000.", 1: "This is the revaluation surplus, which goes to retained earnings, not profit.", 3: "The land's carrying amount must be deducted from the proceeds." },
      why: "Gain = proceeds $260,000 - carrying amount $230,000 = $30,000. The $80,000 surplus is moved to retained earnings without passing through profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-03", o: "d4f", type: "mc", marks: 2, diff: 1,
      stem: "When a revalued asset is sold, what happens to the revaluation surplus that relates to it?",
      options: [
        "It is added to the gain on disposal in profit or loss",
        "It stays in the revaluation surplus permanently",
        "It is deducted from the sale proceeds",
        "It is transferred directly to retained earnings"
      ],
      answer: 3,
      wrong: { 0: "IAS 16 does not allow the surplus to pass through profit or loss.", 1: "Once the asset has gone, its surplus is realised and moved to retained earnings.", 2: "The surplus has nothing to do with the proceeds in the disposal account." },
      why: "On disposal the surplus for that asset is transferred within equity to retained earnings, shown in the statement of changes in equity.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-04", o: "d4f", type: "match", marks: 2, diff: 2,
      stem: "Penrose Ltd sells a revalued building whose revaluation surplus is $90,000. Which entry, if any, is made in each account to deal with the surplus?",
      rows: ["Revaluation surplus", "Retained earnings", "Profit or loss"],
      cols: ["Debit", "Credit", "No entry"],
      answer: [0, 1, 2],
      why: "Dr Revaluation surplus $90,000, Cr Retained earnings $90,000: a transfer within equity. Profit or loss is not used.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-05", o: "d4f", type: "num", marks: 2, diff: 3,
      stem: "Alder Ltd revalued a building five years ago, creating a surplus of $96,000. It has transferred $4,000 of excess depreciation from the surplus to retained earnings in each of those five years, including this year's transfer, made before the building was sold at the end of the year. How much of the surplus is transferred to retained earnings on the sale? Give your answer to the nearest $.",
      answer: { value: 76000, dp: 0, unit: "$" },
      steps: [
        "Transfers already made: 5 x $4,000 = $20,000.",
        "Surplus left: $96,000 - $20,000 = $76,000.",
        "On disposal the remaining $76,000 is transferred to retained earnings."
      ],
      why: "Only what is left of the surplus for that asset is moved on disposal; earlier yearly transfers have already reached retained earnings.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-06", o: "d4f", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about selling a revalued asset. 1: The gain or loss is worked out from the asset's revalued carrying amount. 2: The remaining revaluation surplus is reclassified to profit or loss. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: IAS 16 transfers the surplus to retained earnings, not to profit or loss.", 2: "Statement 2 is false, so both cannot be correct.", 3: "Statement 1 is true: the carrying amount is based on the valuation." },
      why: "The gain or loss compares proceeds with the revalued carrying amount. The surplus moves directly to retained earnings and is never reclassified to profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-07", o: "d4f", type: "mc", marks: 2, diff: 3,
      stem: "Kilbride Ltd sold a revalued building. Its disposal account so far is shown below. What does the account show?",
      table: { caption: "Disposal account", head: ["Debit", "$", "Credit", "$"], rows: [["Buildings valuation", "420,000", "Accumulated depreciation", "21,000"], ["", "", "Bank", "380,000"]] },
      options: ["A loss of $19,000", "A gain of $19,000", "A loss of $40,000", "A loss of $61,000"],
      answer: 0,
      wrong: { 1: "Debits ($420,000) exceed credits ($401,000): a loss, not a gain.", 2: "Accumulated depreciation since the revaluation has been left out.", 3: "Accumulated depreciation has been treated as a debit instead of a credit." },
      why: "Carrying amount: $420,000 - $21,000 = $399,000. Proceeds $380,000 fall short by $19,000: a loss on disposal of $19,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-08", o: "d4f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are correct when a company sells an asset it carries under the revaluation model?",
      options: [
        "The gain or loss is proceeds less the carrying amount based on the valuation",
        "The revaluation surplus for the asset is added to the gain in profit or loss",
        "The revaluation surplus for the asset is transferred to retained earnings",
        "The gain is worked out from the asset's original cost",
        "The surplus is reported again in other comprehensive income"
      ],
      answer: [0, 2],
      wrong: { 1: "The surplus does not pass through profit or loss.", 3: "The asset is carried at its valuation, so cost no longer sets the carrying amount.", 4: "The surplus was reported in other comprehensive income when the revaluation happened; it is not reported twice." },
      why: "The gain or loss uses the revalued carrying amount, and the surplus is transferred to retained earnings within equity.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-09", o: "d4f", type: "num", marks: 2, diff: 3,
      stem: "Morvah Ltd bought land for $140,000, later revalued it to $200,000, and has now sold it for $225,000. Ignoring tax, by how much does the sale increase retained earnings in total? Give your answer to the nearest $.",
      answer: { value: 85000, dp: 0, unit: "$" },
      steps: [
        "Gain on disposal: $225,000 - $200,000 = $25,000, which reaches retained earnings through profit.",
        "Surplus transferred: $200,000 - $140,000 = $60,000.",
        "Total increase: $25,000 + $60,000 = $85,000."
      ],
      why: "Retained earnings rise by the gain on disposal (through profit for the year) and by the surplus transferred directly from the revaluation surplus.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-10", o: "d4f", type: "mc", marks: 2, diff: 1,
      stem: "Where is a gain on the sale of a revalued building reported?",
      options: [
        "In profit or loss for the year",
        "In other comprehensive income",
        "Directly in the revaluation surplus",
        "As part of sales revenue"
      ],
      answer: 0,
      wrong: { 1: "Other comprehensive income takes the revaluation gain, not the gain on sale.", 2: "The surplus is being cleared on disposal, not increased.", 3: "A gain on disposal is not revenue from trading." },
      why: "A gain on disposal, proceeds less revalued carrying amount, is reported in profit or loss for the year, like any disposal gain.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-11", o: "d4f", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about disposing of a revalued asset true or false?",
      rows: [
        "Depreciation charged since the revaluation reduces the carrying amount used.",
        "The surplus transfer appears in the statement of changes in equity.",
        "The surplus is credited to the disposal account.",
        "A loss on disposal is set against the surplus before profit or loss."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Carrying amount is valuation less depreciation since; the surplus transfer is a movement within equity. The surplus never enters the disposal account, and a loss on disposal goes to profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-12", o: "d4f", type: "mc", marks: 2, diff: 1,
      stem: "When a revalued asset is sold, the balance on its revaluation surplus is transferred to ________. Which words correctly complete this sentence?",
      options: ["profit or loss", "retained earnings", "share capital", "the disposal account"],
      answer: 1,
      wrong: { 0: "IAS 16 does not allow the surplus to be reclassified to profit or loss.", 2: "Share capital changes only when shares are issued or bought back.", 3: "The disposal account holds the asset's valuation, depreciation and proceeds, not the surplus." },
      why: "The surplus becomes realised on disposal and is moved within equity to retained earnings.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-13", o: "d4f", type: "mc", marks: 2, diff: 3,
      stem: "Callow Ltd's office cost $300,000 and was depreciated at $9,000 a year. When accumulated depreciation was $90,000, the office was revalued to $360,000, with 30 years of life left. Two years later it was sold for $350,000. What is the result reported in profit or loss?",
      options: ["A gain of $158,000", "A loss of $10,000", "A gain of $164,000", "A gain of $14,000"],
      answer: 3,
      wrong: { 0: "The carrying amount has been worked out from the original cost ($300,000 - $108,000 = $192,000), not the valuation.", 1: "Depreciation of $24,000 charged since the revaluation has been left out of the carrying amount.", 2: "The $150,000 revaluation surplus has been added to the gain; it goes to retained earnings instead." },
      why: "Depreciation after revaluation: $360,000 / 30 = $12,000 a year. Carrying amount after two years: $360,000 - $24,000 = $336,000. Gain: $350,000 - $336,000 = $14,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4f-14", o: "d4f", type: "mc", marks: 2, diff: 2,
      stem: "Stannard Ltd sells a revalued building at a gain. Which of the following is NOT a result of the sale?",
      options: [
        "A gain on disposal is reported in profit or loss",
        "The building's surplus is transferred to retained earnings",
        "The building's balance in the revaluation surplus falls to nil",
        "The surplus is reported as a gain in other comprehensive income again"
      ],
      answer: 3,
      wrong: { 0: "This does happen: the gain on disposal goes to profit or loss.", 1: "This does happen: the surplus is moved within equity.", 2: "This does happen: the transfer clears the building's surplus." },
      why: "The surplus was reported in other comprehensive income when it arose. On sale it is moved to retained earnings without being reported again.",
      rev: ['solve', 'fact']
    },

    // d4g: disclosure and the asset register
    {
      id: "d4g-01", o: "d4g", type: "num", marks: 2, diff: 2,
      stem: "Use the figures for Vane Ltd's property, plant and equipment below. What is the carrying amount at the end of the year? Give your answer to the nearest $.",
      table: { caption: "Vane Ltd: property, plant and equipment for the year", head: ["Item", "$"], rows: [["Carrying amount at start of year", "410,000"], ["Additions at cost", "75,000"], ["Revaluation gain", "40,000"], ["Carrying amount of disposals", "18,000"], ["Depreciation charge for the year", "52,000"]] },
      answer: { value: 455000, dp: 0, unit: "$" },
      steps: [
        "Start: $410,000.",
        "Add additions and the revaluation gain: $410,000 + $75,000 + $40,000 = $525,000.",
        "Less disposals and depreciation: $525,000 - $18,000 - $52,000 = $455,000."
      ],
      why: "Carrying amount rises with additions and revaluation gains, and falls with the carrying amount of disposals and the year's depreciation.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4g-02", o: "d4g", type: "mc", marks: 2, diff: 2,
      stem: "Lyle Ltd's note shows equipment at cost of $500,000 at the start of the year and $585,000 at the end. Equipment that cost $60,000 was sold in the year and there were no revaluations. What were the additions in the year?",
      options: ["$25,000", "$85,000", "$145,000", "$645,000"],
      answer: 2,
      wrong: { 0: "Disposals have been deducted from the increase instead of added to it.", 1: "Disposals have been left out: some of the year's additions replaced equipment sold.", 3: "The opening balance has been left out of the working." },
      why: "Opening + additions - disposals = closing, so additions = $585,000 - $500,000 + $60,000 = $145,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4g-03", o: "d4g", type: "num", marks: 2, diff: 2,
      stem: "Ferris Ltd's accumulated depreciation on plant was $180,000 at the start of the year and $201,000 at the end. Plant sold in the year had accumulated depreciation of $34,000. What was the depreciation charge for the year? Give your answer to the nearest $.",
      answer: { value: 55000, dp: 0, unit: "$" },
      steps: [
        "Opening + charge - disposals = closing.",
        "Charge = $201,000 - $180,000 + $34,000 = $55,000."
      ],
      why: "Accumulated depreciation rises by the year's charge and falls by the depreciation on assets disposed of, so the charge is the missing figure.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4g-04", o: "d4g", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are purposes of a non-current asset register?",
      options: [
        "To allow assets to be physically checked to confirm they exist",
        "To replace the non-current asset accounts in the general ledger",
        "To provide a detailed record to reconcile with the general ledger",
        "To record movements of inventory",
        "To be published with the financial statements"
      ],
      answer: [0, 2],
      wrong: { 1: "The register sits alongside the ledger; it does not replace it.", 3: "Inventory is controlled through inventory records, not the asset register.", 4: "The register is an internal record; the published note gives totals by class." },
      why: "The register lists each asset so that assets can be inspected against it and its totals agreed with the ledger, helping to control them.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4g-05", o: "d4g", type: "match", marks: 2, diff: 2,
      stem: "Does IAS 16 require Tormead Ltd's property, plant and equipment note to disclose each of the following for each class of asset?",
      rows: ["The measurement basis used", "The depreciation methods used", "The serial number and location of each machine", "The useful lives or depreciation rates used"],
      cols: ["Yes", "No"],
      answer: [0, 0, 1, 0],
      why: "IAS 16 asks for the measurement basis, depreciation methods and useful lives or rates for each class. Serial numbers and locations belong in the internal asset register.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4g-06", o: "d4g", type: "mc", marks: 2, diff: 2,
      stem: "Quarry Ltd carries its land and buildings at revalued amounts. Which of these must it disclose about the revaluation?",
      options: [
        "The name of the valuer who carried it out and the fee charged",
        "The revaluation date and whether an independent valuer was involved",
        "The price at which the buildings are expected to be sold",
        "The revalued amounts of other companies' buildings in the same industry"
      ],
      answer: 1,
      wrong: { 0: "IAS 16 asks whether an independent valuer was involved, not the valuer's name or fee.", 2: "A revaluation measures fair value; no expected selling price is disclosed.", 3: "Disclosures cover the company's own assets only." },
      why: "For revalued classes IAS 16 requires the effective date of the revaluation and whether an independent valuer was involved, among other details.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4g-07", o: "d4g", type: "mc", marks: 2, diff: 3,
      stem: "Wynn Ltd's non-current asset register shows a total carrying amount of $312,000, but the general ledger shows $318,500. Which of the following could explain the difference?",
      options: [
        "A new asset was entered in the register but not in the ledger",
        "A disposal was recorded in the ledger but not in the register",
        "A scrapped asset left the register but not the ledger",
        "Depreciation was charged in the ledger but not in the register"
      ],
      answer: 2,
      wrong: { 0: "This would make the register higher than the ledger, not lower.", 1: "This would leave the asset in the register only, making the register higher.", 3: "Missing depreciation in the register would make the register higher." },
      why: "If the scrapped asset is still in the ledger but gone from the register, the ledger's carrying amount is higher, as here.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4g-08", o: "d4g", type: "num", marks: 2, diff: 2,
      stem: "Gatley Ltd's property, plant and equipment note shows disposals of $72,000 in the cost column and $49,500 in the accumulated depreciation column. What was the carrying amount of the assets disposed of? Give your answer to the nearest $.",
      answer: { value: 22500, dp: 0, unit: "$" },
      steps: [
        "Carrying amount = cost - accumulated depreciation.",
        "$72,000 - $49,500 = $22,500."
      ],
      why: "Disposals leave both columns of the note; the carrying amount removed is the cost less the depreciation on those assets.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4g-09", o: "d4g", type: "mc", marks: 2, diff: 1,
      stem: "Consider these two statements. 1: The non-current asset register is part of the double-entry system. 2: The register helps a business find assets that have been lost or stolen. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false: the register is a memorandum record outside the double entry.", 2: "Statement 1 is false, so both cannot be correct.", 3: "Statement 2 is true: physical checks against the register reveal missing assets." },
      why: "The register is kept outside the double entry and reconciled with the ledger; checking assets against it reveals any that are missing.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4g-10", o: "d4g", type: "mc", marks: 2, diff: 3,
      stem: "Use the figures for Bexley Ltd's plant below. What is the carrying amount of plant at the end of the year?",
      table: { caption: "Bexley Ltd: plant", head: ["Item", "Cost $", "Accumulated depreciation $"], rows: [["At start of year", "840,000", "310,000"], ["Additions", "120,000", "-"], ["Charge for the year", "-", "84,000"], ["Disposals", "(95,000)", "(70,000)"]] },
      options: ["$471,000", "$636,000", "$541,000", "$625,000"],
      answer: 2,
      wrong: { 0: "Depreciation on the disposals has not been removed from accumulated depreciation.", 1: "The cost of disposals has not been removed from the cost column.", 3: "The charge for the year has been left out of accumulated depreciation." },
      why: "Closing cost: $840,000 + $120,000 - $95,000 = $865,000. Closing depreciation: $310,000 + $84,000 - $70,000 = $324,000. Carrying amount: $541,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4g-11", o: "d4g", type: "mc", marks: 2, diff: 1,
      stem: "At what amount is property, plant and equipment shown in the statement of financial position?",
      options: [
        "Original cost, with depreciation shown only in the notes",
        "The price it could be sold for at the reporting date",
        "Original cost plus any revaluation surplus",
        "Cost or valuation less accumulated depreciation"
      ],
      answer: 3,
      wrong: { 0: "Depreciation is deducted in arriving at the amount shown.", 1: "Assets under the cost model are not shown at selling price.", 2: "A revalued asset is shown at valuation less depreciation since, not cost plus surplus." },
      why: "Property, plant and equipment is shown at carrying amount: cost (or valuation) less accumulated depreciation.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4g-12", o: "d4g", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the non-current asset register true or false?",
      rows: [
        "It records each asset's location and the person responsible for it.",
        "Its totals should agree with the general ledger.",
        "It is a book of prime entry for asset purchases.",
        "It removes the need for a physical check of assets."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "The register holds details of each asset and is reconciled with the ledger. Purchases are first recorded in the journal or cash book, and the register supports physical checks rather than replacing them.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4g-13", o: "d4g", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following best describes a non-current asset register?",
      options: [
        "A list of each asset, kept outside the double entry and checked against the ledger",
        "The general ledger account in which asset purchases are posted",
        "A book of prime entry in which disposals are first recorded",
        "A note to the financial statements listing every asset owned"
      ],
      answer: 0,
      wrong: { 1: "Purchases are posted to the asset cost accounts in the general ledger, not to the register.", 2: "Disposals are first recorded in the journal or cash book.", 3: "The published note gives totals by class, not each asset." },
      why: "The register is a detailed memorandum record of each asset, used to control assets and reconciled with the general ledger.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4g-14", o: "d4g", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following movements appear in the cost or valuation section of a property, plant and equipment note?",
      options: [
        "Additions in the year",
        "The depreciation charge for the year",
        "Disposals at cost",
        "The proceeds of assets sold"
      ],
      answer: [0, 2],
      wrong: { 1: "The charge for the year appears in the accumulated depreciation section.", 3: "Proceeds go to the disposal account; the note shows the cost removed, not the money received." },
      why: "The cost or valuation section moves from opening to closing balance through additions, revaluations and disposals at cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-15", o: "d4b", type: "match", marks: 2, diff: 2,
      stem: "Kerrow Ltd, which is registered for sales tax, buys a new packing machine. Is each of these costs included in the amount capitalised?",
      rows: [
        "Sales tax on the supplier's invoice",
        "The first year's maintenance contract",
        "Training staff to use the machine",
        "Repairs after a breakdown in the third month"
      ],
      cols: ["Yes","No"],
      answer: [1,1,1,1],
      why: "None is capitalised. Recoverable sales tax is reclaimed, not a cost; maintenance, training and repairs are running costs charged to profit or loss. Cost includes only what brings the asset to working condition for its use.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4b-16", o: "d4b", type: "num", marks: 2, diff: 2,
      stem: "Pentland Bakeries Ltd, registered for sales tax, buys an oven with a list price of $40,000. The supplier gives a 5% trade discount and charges sales tax at 20% on the discounted price. Pentland also pays $800 for delivery, $1,400 for installation and $2,000 for a two-year maintenance contract. At what amount should the oven be capitalised? Give your answer to the nearest $.",
      answer: { value: 40200, dp: 0, unit: "$" },
      steps: [
        "Price after trade discount = $40,000 x 95% = $38,000.",
        "Sales tax of $38,000 x 20% = $7,600 is recoverable, so it is left out.",
        "Add delivery $800 and installation $1,400: $38,000 + $800 + $1,400 = $40,200.",
        "The maintenance contract of $2,000 is a running cost, charged to profit or loss over the two years."
      ],
      why: "Cost is the purchase price after trade discounts plus costs to bring the asset to working condition, such as delivery and installation. Recoverable sales tax and maintenance are excluded.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4b-17", o: "d4b", type: "mc", marks: 2, diff: 2,
      stem: "Garnock Ltd, registered for sales tax, buys a delivery van for $25,000 plus sales tax of $5,000. It also pays $450 to have the van delivered to its depot, $600 for the first year's road tax and $1,200 for a three-year service plan. At what amount is the van capitalised?",
      options: [
        "$25,450",
        "$30,450",
        "$26,650",
        "$26,050"
      ],
      answer: 0,
      wrong: { 1: "This includes the sales tax, which Garnock reclaims because it is registered.", 2: "This includes the service plan, a running cost spread over the three years.", 3: "This includes the road tax, an annual running cost of using the van." },
      why: "Cost is the price before recoverable sales tax plus costs of bringing the van to where it will be used: $25,000 + $450 = $25,450. Road tax and servicing are expenses.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: []
};
