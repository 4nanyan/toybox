// ACCA FR part B4: Inventories (IAS 2) and agriculture (IAS 41). Original content (see acca/tools/FORMAT.md).
(window.ACCA_FR_DATA = window.ACCA_FR_DATA || {}).b4 = {
  lessons: {
    b4a: {
      cap: "Cost or NRV",
      tldr: "Inventory is carried at the lower of cost and net realisable value, item by item; cost is what it took to get it here and ready.",
      icon: "layers",
      points: [
        { h: "The rule", t: "Inventories are measured at the **lower of cost and net realisable value** (NRV), item by item or in groups of similar items, never on the total." },
        { h: "Cost of purchase", t: "Purchase price, **import duties**, non-recoverable taxes, transport and handling in, less trade discounts and rebates. Recoverable sales tax is left out." },
        { h: "Cost of conversion", t: "Direct labour and **production overheads**: variable ones as incurred, fixed ones spread on the **normal capacity** of the factory." },
        { h: "Low and high output", t: "When output is low, overhead per unit is not raised: the **unallocated** part is an expense. When output is unusually high, the rate per unit is cut so inventory stays at cost." },
        { h: "Costs left out", t: "**Abnormal waste**, storage (unless needed between production stages), administration that does not help production, and **selling costs** are expenses." },
        { h: "Net realisable value", t: "Expected **selling price** less the costs to complete the item and the costs to sell it. Evidence after the year end, such as a sale price, helps measure it." },
        { h: "Cost formulas", t: "**Specific identification** for items not normally interchangeable; otherwise **FIFO** or **weighted average**. LIFO is not allowed." },
        { h: "Write-downs", t: "A write-down to NRV is an expense. If NRV later rises, it is reversed, but never above the original cost." }
      ],
      visual: {
        kind: "compare", title: "What goes into cost",
        cols: ["In cost", "Expense"],
        rows: [
          { h: "Buying", cells: ["Price, duties, carriage in", "Recoverable sales tax"] },
          { h: "Making", cells: ["Direct labour, production overheads", "Abnormal waste"] },
          { h: "Fixed overheads", cells: ["Spread on normal capacity", "Unallocated part when output is low"] },
          { h: "Holding", cells: ["Storage needed between stages", "Storage of finished goods"] },
          { h: "After making", cells: ["Nothing", "Selling and general admin costs"] }
        ]
      },
      terms: [
        { t: "Net realisable value", d: "The estimated selling price in the ordinary course of business less the estimated costs of completion and the costs needed to make the sale." },
        { t: "Normal capacity", d: "The output a factory is expected to achieve on average over several periods in normal conditions." },
        { t: "FIFO", d: "First in, first out: the items bought or made first are treated as sold first, so closing inventory is the most recent costs." },
        { t: "Weighted average cost", d: "Each item is valued at the average cost of similar items held, weighted by quantity." },
        { t: "Specific identification", d: "Each item is valued at its own actual cost; used for items that are not interchangeable." }
      ],
      example: {
        scenario: "Morven Co makes garden benches. Materials $40 and direct labour $25 a bench; variable overhead $5. Fixed production overhead is $120,000 a year and normal output is 8,000 benches, but only 6,000 were made. 900 benches are in inventory; they sell for $95, with selling costs of $6 each.",
        steps: [
          "Fixed overhead rate on normal capacity = $120,000 / 8,000 = $15 a bench.",
          "Cost per bench = $40 + $25 + $5 + $15 = $85.",
          "The overhead not absorbed (2,000 x $15 = $30,000) is an expense of the year.",
          "NRV per bench = $95 - $6 = $89, above cost.",
          "Inventory = 900 x $85 = $76,500."
        ],
        answer: "The benches are carried at cost of $85 each, $76,500 in all; using actual output would wrongly give $90 a bench."
      },
      traps: [
        { wrong: "Compare total cost with total NRV.", right: "Compare item by item (or similar groups), so a loss on one line is not hidden by gains on another." },
        { wrong: "Spread fixed overhead over actual output in a poor year.", right: "Use normal capacity; the unabsorbed overhead is an expense." },
        { wrong: "Include selling costs in cost.", right: "Selling costs are deducted in NRV, not added to cost." },
        { wrong: "LIFO is one of the allowed formulas.", right: "IAS 2 allows FIFO and weighted average; LIFO is banned." }
      ],
      check: {
        q: "An item cost $50 and can be sold for $54 after selling costs of $7. At what amount is it carried?",
        options: ["$50", "$47", "$54"],
        answer: 1,
        why: "NRV = $54 - $7 = $47, below cost, so the item is carried at $47."
      }
    },
    b4b: {
      cap: "Farming assets",
      tldr: "Living animals and plants are carried at fair value less costs to sell, with changes in profit or loss; produce is measured so at harvest.",
      icon: "leaf",
      points: [
        { h: "What IAS 41 covers", t: "**Agricultural activity**: managing the growth of living animals and plants (biological assets) for sale or for produce. A fish farm is agriculture; catching wild fish is not." },
        { h: "Biological assets", t: "Measured at **fair value less costs to sell** when first recognised and at every reporting date." },
        { h: "Gains and losses", t: "Changes in fair value less costs to sell go to **profit or loss**. A loss can arise on first recognition, as costs to sell are deducted." },
        { h: "Fair value and costs to sell", t: "**Fair value** is the market price less the cost of transport to that market; **costs to sell** (commissions, levies, transfer taxes) are then deducted." },
        { h: "Produce at harvest", t: "**Agricultural produce** (milk, wool, grapes) is measured at fair value less costs to sell at the point of harvest. That amount is its cost under IAS 2 afterwards." },
        { h: "Bearer plants", t: "Plants used only to bear produce for many years, such as **fruit trees** and vines, are property, plant and equipment under IAS 16. Their fruit stays in IAS 41." },
        { h: "Cost when no fair value", t: "Only if fair value **cannot be measured reliably** on first recognition is a biological asset carried at cost less depreciation and impairment." },
        { h: "Government grants", t: "An unconditional grant for a biological asset at fair value less costs to sell is income when it becomes receivable; a conditional one when its conditions are met." }
      ],
      visual: {
        kind: "flow", title: "From the farm to the shelf",
        steps: [
          { h: "Biological asset", t: "Cow, vine fruit, sheep: IAS 41 at fair value less costs to sell" },
          { h: "Harvest", t: "Produce measured at fair value less costs to sell at that moment" },
          { h: "Inventory", t: "That amount becomes cost under IAS 2" },
          { h: "Processed product", t: "Cheese, wine: IAS 2, lower of cost and NRV" }
        ]
      },
      terms: [
        { t: "Biological asset", d: "A living animal or plant." },
        { t: "Agricultural produce", d: "The harvested product of an entity's biological assets, such as milk, wool or picked fruit." },
        { t: "Bearer plant", d: "A living plant used to grow produce over more than one period and unlikely to be sold as produce itself, such as a fruit tree." },
        { t: "Costs to sell", d: "The extra costs directly due to selling an asset, such as commissions and levies, excluding finance costs, income tax and transport to market." },
        { t: "Agricultural activity", d: "Managing the biological change and harvest of biological assets for sale or to turn into produce or more biological assets." }
      ],
      example: {
        scenario: "Glenfield Farm holds 80 sheep. At 1 January their fair value less costs to sell was $150 each. At 31 December the market price is $172 a sheep, transport to market costs $4 a sheep and auction fees are $6 a sheep. No sheep were bought or sold.",
        steps: [
          "Opening value = 80 x $150 = $12,000.",
          "Fair value at 31 December = $172 - $4 transport = $168 a sheep.",
          "Fair value less costs to sell = $168 - $6 = $162 a sheep.",
          "Closing value = 80 x $162 = $12,960.",
          "Gain = $12,960 - $12,000 = $960, in profit or loss."
        ],
        answer: "The flock is carried at $12,960 and a gain of $960 is recognised in profit or loss."
      },
      traps: [
        { wrong: "Biological assets are carried at cost and depreciated.", right: "They are at fair value less costs to sell, unless fair value cannot be measured reliably at first." },
        { wrong: "Fair value changes go to OCI.", right: "IAS 41 gains and losses go to profit or loss." },
        { wrong: "Fruit trees are biological assets under IAS 41.", right: "Bearer plants are IAS 16 assets; only their fruit is IAS 41." },
        { wrong: "Transport to market is a cost to sell.", right: "It is deducted to reach fair value; costs to sell are deducted after." },
        { wrong: "Harvesting costs are costs to sell.", right: "Picking, shearing or felling are expenses of the period; costs to sell are only the extra costs of selling, such as commissions and levies." }
      ],
      check: {
        q: "Where is a gain from the change in fair value less costs to sell of a dairy herd recognised?",
        options: ["Other comprehensive income", "Profit or loss", "Revaluation surplus"],
        answer: 1,
        why: "IAS 41 requires gains and losses on biological assets to be recognised in profit or loss."
      }
    }
  },
  questions: [
    {
      id: "b4a-01", o: "b4a", type: "num", marks: 2, diff: 2,
      stem: "Petrie Co imports 1,000 units of a component. What is the cost of the 1,000 units under IAS 2? Give your answer to the nearest $.",
      table: { caption: "Petrie Co: costs per unit", head: ["Item", "$ per unit"], rows: [["List price", "20.00"], ["Trade discount (5% of list price)", "(1.00)"], ["Import duty", "2.00"], ["Transport to Petrie's warehouse", "1.50"], ["Sales tax, recoverable from the tax authority", "4.00"], ["Storage after arrival, before sale", "0.80"]] },
      answer: { value: 22500, dp: 0, unit: "$" },
      steps: [
        "Cost per unit = $20.00 - $1.00 + $2.00 + $1.50 = $22.50.",
        "Recoverable sales tax and storage after arrival are left out.",
        "Cost of 1,000 units = 1,000 x $22.50 = $22,500."
      ],
      why: "Cost of purchase is the price less trade discounts plus duties and transport in. Recoverable tax is not a cost, and storage of goods awaiting sale is an expense.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-02", o: "b4a", type: "mc", marks: 2, diff: 2,
      stem: "An item of work in progress cost $85 to date. Once finished, for a further $12, it will sell for $100, with a sales commission of 5% of the selling price. At what amount should it be carried?",
      options: ["$85", "$88", "$83", "$95"],
      answer: 2,
      wrong: { 0: "Cost is higher than NRV, so the item must be written down.", 1: "This leaves out the $5 commission, a cost to sell.", 3: "This deducts the commission but not the $12 cost to complete." },
      why: "NRV = $100 - $12 - $5 = $83, below cost of $85, so the item is carried at $83.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-03", o: "b4a", type: "num", marks: 2, diff: 2,
      stem: "Ormond Co holds three product lines at its year end. At what total amount should inventory be shown? Give your answer to the nearest $.",
      table: { caption: "Ormond Co: inventory at the year end", head: ["Line", "Cost $", "Net realisable value $"], rows: [["A", "12,000", "15,000"], ["B", "8,000", "6,500"], ["C", "9,500", "9,800"], ["Total", "29,500", "31,300"]] },
      answer: { value: 28000, dp: 0, unit: "$" },
      steps: [
        "Line A: lower of $12,000 and $15,000 = $12,000.",
        "Line B: lower of $8,000 and $6,500 = $6,500.",
        "Line C: lower of $9,500 and $9,800 = $9,500.",
        "Total = $12,000 + $6,500 + $9,500 = $28,000."
      ],
      why: "IAS 2 compares cost and NRV item by item (or by groups of similar items), so the loss on line B is not hidden by gains on the other lines.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-04", o: "b4a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following must be excluded from the cost of inventories under IAS 2?",
      options: ["Abnormal wastage of materials", "Import duties on raw materials", "Depreciation of factory machinery", "Commission paid to sales agents", "Wages of production staff"],
      answer: [0, 3],
      wrong: { 1: "Import duties are part of the cost of purchase.", 2: "Factory depreciation is a production overhead, part of the cost of conversion.", 4: "Production wages are direct labour, part of the cost of conversion." },
      why: "Abnormal waste is an expense of the period, and selling costs such as agents' commission are expenses; neither brings the inventory to its present location and condition.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-05", o: "b4a", type: "num", marks: 2, diff: 2,
      stem: "Calloway Co's fixed production overhead for the year is $480,000. Its normal capacity is 60,000 units, but a strike cut output to 48,000 units. Variable production cost is $12 a unit. What is the cost of 10,000 units of finished goods in inventory at the year end? Give your answer to the nearest $.",
      answer: { value: 200000, dp: 0, unit: "$" },
      steps: [
        "Fixed overhead rate on normal capacity = $480,000 / 60,000 = $8 a unit.",
        "Cost per unit = $12 + $8 = $20.",
        "Inventory = 10,000 x $20 = $200,000.",
        "The overhead not absorbed, 12,000 x $8 = $96,000, is an expense of the year."
      ],
      why: "Fixed production overhead is absorbed on normal capacity. Low output does not raise the cost per unit; the unallocated overhead is expensed.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-06", o: "b4a", type: "mc", marks: 2, diff: 1,
      stem: "Which cost formula is NOT permitted by IAS 2?",
      options: ["First in, first out", "Weighted average cost", "Specific identification", "Last in, first out"],
      answer: 3,
      wrong: { 0: "FIFO is permitted for interchangeable items.", 1: "Weighted average cost is permitted for interchangeable items.", 2: "Specific identification is required for items that are not interchangeable." },
      why: "IAS 2 does not allow LIFO, which can leave inventory at old costs far from current prices.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-07", o: "b4a", type: "num", marks: 2, diff: 2,
      stem: "Dunmore Co's records for a product in the year are below. It uses FIFO. What is the cost of closing inventory? Give your answer to the nearest $.",
      table: { caption: "Dunmore Co: movements in the year", head: ["Item", "Units", "$ per unit"], rows: [["Opening inventory", "200", "10"], ["Purchase 1", "300", "12"], ["Purchase 2", "500", "13"], ["Sales", "600", ""]] },
      answer: { value: 5200, dp: 0, unit: "$" },
      steps: [
        "Units held at the end = 200 + 300 + 500 - 600 = 400.",
        "Under FIFO the oldest units are sold first, so the 400 left come from Purchase 2.",
        "Closing inventory = 400 x $13 = $5,200."
      ],
      why: "FIFO treats the items bought first as sold first, so closing inventory is valued at the most recent costs.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-08", o: "b4a", type: "mc", marks: 2, diff: 2,
      stem: "Lisburn Co started the year with 200 units at $10, bought 300 units at $12 and then 500 units at $13, and sold 600 units. It uses the weighted average cost formula, calculated at the year end. What is the cost of closing inventory?",
      options: ["$4,840", "$5,200", "$4,400", "$4,000"],
      answer: 0,
      wrong: { 1: "This is the FIFO cost: 400 units at the latest price of $13.", 2: "This is LIFO, which IAS 2 does not allow: 200 at $10 and 200 at $12.", 3: "This values all 400 units at the opening price of $10." },
      why: "Total cost = $2,000 + $3,600 + $6,500 = $12,100 for 1,000 units, an average of $12.10. Closing inventory = 400 x $12.10 = $4,840.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-09", o: "b4a", type: "match", marks: 2, diff: 1,
      stem: "Should each cost be included in the cost of a manufacturer's inventory?",
      rows: ["Carriage inwards on raw materials", "Storage of finished goods awaiting sale", "Salary of the factory supervisor", "Advertising of the finished product"],
      cols: ["Include", "Exclude"],
      answer: [0, 1, 0, 1],
      why: "Carriage inwards and factory supervision bring inventory to its present location and condition. Storing finished goods and advertising are expenses: they arise after production.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-10", o: "b4a", type: "mc", marks: 2, diff: 2,
      stem: "At 31 December 20X5 Ferris Co holds a line of jackets that cost $46,000. In January 20X6, before the statements are approved, the whole line is sold for $38,000, with selling costs of $1,500. At what amount should the jackets be shown at 31 December 20X5?",
      options: ["$38,000", "$46,000", "$44,500", "$36,500"],
      answer: 3,
      wrong: { 0: "This leaves out the selling costs that reduce NRV.", 1: "The sale after the year end gives evidence of NRV at the year end: an adjusting event.", 2: "This deducts the selling costs from cost instead of comparing cost with NRV." },
      why: "The sale is evidence of NRV at the year end: $38,000 - $1,500 = $36,500, below cost, so the jackets are written down to $36,500.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-11", o: "b4a", type: "num", marks: 2, diff: 3,
      stem: "Hamblin Co holds 500 units of a product that cost $30 each. 80 of them were damaged in a flood; after repairs costing $4 a unit they can be sold for $22 each, less a commission of 10% of the selling price. The other 420 units sell for $45 each. What is the total value of the 500 units? Give your answer to the nearest $.",
      answer: { value: 13864, dp: 0, unit: "$" },
      steps: [
        "Undamaged units: NRV $45 is above cost, so 420 x $30 = $12,600.",
        "Damaged units: NRV = $22 - $4 - (10% x $22 = $2.20) = $15.80 a unit.",
        "$15.80 is below cost, so 80 x $15.80 = $1,264.",
        "Total = $12,600 + $1,264 = $13,864."
      ],
      why: "Each group is carried at the lower of cost and NRV; for the damaged units NRV deducts both the cost to repair them and the commission to sell them.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-12", o: "b4a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about IAS 2. 1. Inventories are usually written down to NRV item by item, or by groups of similar items. 2. If NRV rises after a write-down, the write-down is reversed, but not above original cost. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: IAS 2 requires the reversal, capped at cost.", 1: "Statement 1 is also correct: the comparison is not made on total inventory.", 3: "Both statements describe IAS 2 correctly." },
      why: "IAS 2 compares cost and NRV item by item or by similar groups, and reverses a write-down when NRV recovers, limited to the original cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-13", o: "b4a", type: "mc", marks: 2, diff: 1,
      stem: "Marlowe Co builds luxury yachts to each customer's design. Which cost formula should it use for the yachts in inventory?",
      options: ["First in, first out", "Weighted average cost", "Specific identification", "Last in, first out"],
      answer: 2,
      wrong: { 0: "FIFO is for large numbers of interchangeable items; each yacht is unique.", 1: "Averaging makes no sense for items that differ from one another.", 3: "LIFO is not permitted by IAS 2." },
      why: "Items that are not ordinarily interchangeable, such as goods made for a specific customer, are valued by specific identification of their own costs.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-14", o: "b4a", type: "num", marks: 2, diff: 3,
      stem: "Renshaw Co's costs per unit are: materials $14, direct labour $9 and variable production overhead $3. Fixed production overhead is $150,000 a year and normal output is 25,000 units, but this year, unusually, 30,000 units were made. Selling costs are $2 a unit. What is the cost of 3,500 units in closing inventory? Give your answer to the nearest $.",
      answer: { value: 108500, dp: 0, unit: "$" },
      steps: [
        "Output was unusually high, so fixed overhead is spread on actual output: $150,000 / 30,000 = $5 a unit.",
        "Cost per unit = $14 + $9 + $3 + $5 = $31 (selling costs are left out).",
        "Inventory = 3,500 x $31 = $108,500."
      ],
      why: "In a period of abnormally high production the fixed overhead rate per unit is reduced so that inventory is not measured above cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-15", o: "b4a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT included in the cost of inventories under IAS 2?",
      options: ["Storage needed between two production stages", "Sales tax paid on purchases and recoverable from the tax authority", "Import duties on raw materials", "Fixed production overheads based on normal capacity"],
      answer: 1,
      wrong: { 0: "Storage that the production process needs is part of cost.", 2: "Import duties are part of the cost of purchase.", 3: "Fixed production overheads are absorbed on normal capacity." },
      why: "Taxes the entity can recover are not a cost to it, so they are left out of the cost of purchase.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4b-01", o: "b4b", type: "mc", marks: 2, diff: 1,
      stem: "How does IAS 41 require a biological asset to be measured at each reporting date?",
      options: ["At cost less depreciation", "At fair value less costs to sell", "At the lower of cost and net realisable value", "At fair value, with no deduction"],
      answer: 1,
      wrong: { 0: "Cost less depreciation is used only when fair value cannot be measured reliably at first.", 2: "The lower of cost and NRV is the IAS 2 rule for inventories.", 3: "Costs to sell are deducted from fair value." },
      why: "IAS 41 measures biological assets at fair value less costs to sell, on first recognition and at each reporting date.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4b-02", o: "b4b", type: "num", marks: 2, diff: 2,
      stem: "Highcroft Farm holds 100 sheep. At 1 January 20X4 their fair value less costs to sell was $140 a sheep. At 31 December 20X4 the market price is $160 a sheep; transport to market costs $5 a sheep and auction costs are $3 a sheep. No sheep were bought or sold. What gain is recognised in profit or loss for 20X4? Give your answer to the nearest $.",
      answer: { value: 1200, dp: 0, unit: "$" },
      steps: [
        "Fair value at 31 December = $160 - $5 transport = $155.",
        "Fair value less costs to sell = $155 - $3 = $152.",
        "Closing value = 100 x $152 = $15,200; opening = 100 x $140 = $14,000.",
        "Gain = $15,200 - $14,000 = $1,200."
      ],
      why: "Fair value is the market price less transport to market; costs to sell are then deducted. The change in the year goes to profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4b-03", o: "b4b", type: "mc", marks: 2, diff: 1,
      stem: "Where is a gain from a change in the fair value less costs to sell of a biological asset recognised?",
      options: ["In profit or loss", "In other comprehensive income", "In a revaluation surplus", "Deferred until the asset is sold"],
      answer: 0,
      wrong: { 1: "IAS 41 does not use OCI for these gains.", 2: "A revaluation surplus belongs to the IAS 16 revaluation model.", 3: "IAS 41 recognises the gain as it arises, not on sale." },
      why: "IAS 41 recognises gains and losses on biological assets in profit or loss for the period in which they arise.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4b-04", o: "b4b", type: "match", marks: 2, diff: 2,
      stem: "Brookfold Co runs a dairy farm and an orchard. Which standard applies to each item it holds at the year end?",
      rows: ["Dairy cows", "Apple trees in the orchard", "Apples on the trees, not yet picked", "Cheese made from the farm's milk"],
      cols: ["IAS 41", "IAS 16", "IAS 2"],
      answer: [0, 1, 0, 2],
      why: "Animals are IAS 41 biological assets. Fruit trees are bearer plants under IAS 16, but fruit growing on them is IAS 41 produce. Cheese is a product of processing after harvest: IAS 2.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4b-05", o: "b4b", type: "num", marks: 2, diff: 2,
      stem: "Rushby Farm buys 40 calves at auction for $500 each, their fair value. If sold, each calf would carry auction costs of $25. What loss is recognised in profit or loss when the calves are first recognised? Give your answer to the nearest $.",
      answer: { value: 1000, dp: 0, unit: "$" },
      steps: [
        "Fair value less costs to sell = $500 - $25 = $475 a calf.",
        "Cost = 40 x $500 = $20,000; first recognised at 40 x $475 = $19,000.",
        "Loss on first recognition = $20,000 - $19,000 = $1,000."
      ],
      why: "A biological asset is first recognised at fair value less costs to sell. As costs to sell are deducted, buying at fair value gives a loss in profit or loss at once.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4b-06", o: "b4b", type: "mc", marks: 2, diff: 2,
      stem: "How is agricultural produce measured when it is harvested?",
      options: ["At the cost of growing it", "At its expected selling price", "At fair value less costs to sell at the point of harvest", "At the lower of cost and net realisable value"],
      answer: 2,
      wrong: { 0: "IAS 41 does not use the growing cost for produce.", 1: "Costs to sell are deducted, and the value is taken at harvest.", 3: "The lower of cost and NRV applies after harvest, under IAS 2." },
      why: "Produce is measured at fair value less costs to sell at the point of harvest; that amount becomes its cost for IAS 2.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4b-07", o: "b4b", type: "num", marks: 2, diff: 1,
      stem: "Vallance Vineyards harvests 120 tonnes of grapes. At the time of harvest the fair value of grapes is $800 a tonne and costs to sell are $30 a tonne. At what amount are the grapes first recognised as inventory? Give your answer to the nearest $.",
      answer: { value: 92400, dp: 0, unit: "$" },
      steps: [
        "Fair value less costs to sell = $800 - $30 = $770 a tonne.",
        "Amount recognised = 120 x $770 = $92,400."
      ],
      why: "Harvested produce is measured at fair value less costs to sell at harvest, and that amount is its cost under IAS 2 from then on.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4b-08", o: "b4b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about IAS 41 are correct?",
      options: ["Fruit trees used to grow fruit for many years are measured under IAS 41", "A loss may arise when a biological asset is first recognised", "Changes in fair value less costs to sell of biological assets go to OCI", "Transport costs to market are deducted in arriving at fair value", "Biological assets are always measured at cost"],
      answer: [1, 3],
      wrong: { 0: "Bearer plants such as fruit trees are measured under IAS 16.", 2: "IAS 41 gains and losses are recognised in profit or loss.", 4: "Cost is used only when fair value cannot be measured reliably on first recognition." },
      why: "Costs to sell are deducted on first recognition, which can give a loss at once. Fair value is the price in the market less the cost of getting the asset there.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4b-09", o: "b4b", type: "mc", marks: 2, diff: 2,
      stem: "Tarrant Farm receives an unconditional government grant of $15,000 for its herd of goats, which is measured at fair value less costs to sell. When is the grant recognised in profit or loss?",
      options: ["When the grant becomes receivable", "Over the expected lives of the goats", "When the goats are sold", "It is deducted from the herd's carrying amount"],
      answer: 0,
      wrong: { 1: "Spreading over the asset's life is the IAS 20 approach for assets at cost, not for IAS 41 assets at fair value.", 2: "An unconditional grant is not held back until the animals are sold.", 3: "The herd is at fair value less costs to sell; the grant is not deducted from it." },
      why: "Under IAS 41 an unconditional grant for a biological asset at fair value less costs to sell is income when it becomes receivable; a conditional one when the conditions are met.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4b-10", o: "b4b", type: "mc", marks: 2, diff: 2,
      stem: "Kilbride Co obtains a rare breed of animal for which there is no market and no reliable way to estimate fair value. How is it measured on first recognition?",
      options: ["At nil until a market appears", "At cost less depreciation and impairment", "At an estimated fair value, however unreliable", "At the price of a similar common breed"],
      answer: 1,
      wrong: { 0: "The asset exists and has a cost, so it is recognised.", 2: "IAS 41 allows cost where fair value cannot be measured reliably.", 3: "A different breed's price is not a reliable fair value for this one." },
      why: "Where fair value cannot be measured reliably on first recognition, IAS 41 allows cost less accumulated depreciation and impairment until fair value becomes reliable.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4b-11", o: "b4b", type: "num", marks: 2, diff: 3,
      stem: "Ashgrove Farm's herd and its fair values less costs to sell are shown. On 1 July 20X5 it bought 10 animals for $320 each, their fair value; costs to sell are $10 an animal. No animals were sold or died. What is the total net gain from the herd in profit or loss for 20X5, including any gain or loss on first recognising the new animals? Give your answer to the nearest $.",
      table: { caption: "Ashgrove Farm: the herd", head: ["Date", "Animals", "Fair value less costs to sell per animal $"], rows: [["1 January 20X5", "50", "300"], ["31 December 20X5", "60", "340"]] },
      answer: { value: 2200, dp: 0, unit: "$" },
      steps: [
        "Opening value = 50 x $300 = $15,000.",
        "Cash paid for new animals = 10 x $320 = $3,200 (first recognised at $310 each, a loss of $100).",
        "Closing value = 60 x $340 = $20,400.",
        "Net gain = $20,400 - $15,000 - $3,200 = $2,200."
      ],
      why: "The net gain is the change in the herd's fair value less costs to sell, after taking out what was paid for new animals; it includes the $100 loss on first recognition.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4b-12", o: "b4b", type: "mc", marks: 2, diff: 2,
      stem: "Deverell Co grows pine trees to fell and sell as timber. The trees' fair value less costs to sell was $2.0 million last year end. This year end their fair value is $2.4 million and costs to sell are $0.1 million. What gain is recognised in profit or loss this year?",
      options: ["$0.4 million", "$2.3 million", "Nil, as the trees are bearer plants", "$0.3 million"],
      answer: 3,
      wrong: { 0: "This leaves out the costs to sell of $0.1 million.", 1: "This is the closing value, not the change in the year.", 2: "Trees grown to be sold as timber are not bearer plants: they are IAS 41 biological assets." },
      why: "Closing fair value less costs to sell = $2.4m - $0.1m = $2.3m; the gain is $2.3m - $2.0m = $0.3m, in profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4b-13", o: "b4b", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about IAS 41 true or false?",
      rows: ["Bearer plants are measured at fair value less costs to sell", "Grapes growing on a vine are biological assets under IAS 41", "A gain on first recognising harvested produce goes to profit or loss", "Wine made from harvested grapes is measured under IAS 41"],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Bearer plants follow IAS 16, but produce growing on them is IAS 41. Gains on first recognising produce go to profit or loss. Products of processing after harvest, such as wine, are IAS 2 inventory.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4b-14", o: "b4b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is agricultural activity within IAS 41?",
      options: ["Catching wild fish at sea", "Logging in an unmanaged natural forest", "Raising salmon in a fish farm", "Bottling spring water"],
      answer: 2,
      wrong: { 0: "Catching wild fish involves no management of their growth.", 1: "Harvesting a forest no one manages is not agricultural activity.", 3: "Water is not a living animal or plant." },
      why: "Agricultural activity is the management by an entity of the biological change of living animals or plants; a fish farm manages the growth of its salmon.",
      rev: ['solve', 'fact']
    },
    // Added 2026-11-24: harvesting costs are not costs to sell (examiner's report, Mar/Jun 2025), and a case on NRV
    {
      id: "b4b-15", o: "b4b", type: "num", marks: 2, diff: 3,
      stem: "Calder Vineyards harvested 150 tonnes of grapes in September 20X6. At the time of harvest the price of grapes in the main market for them was $900 a tonne. Taking the grapes to that market costs $40 a tonne, picking them cost $60 a tonne, and the broker who sells them charges a commission of $20 a tonne. At what amount is the harvested produce first measured under IAS 41? Give your answer to the nearest $.",
      answer: { value: 126000, dp: 0, unit: "$" },
      steps: [
        "Fair value = market price less transport to market = $900 - $40 = $860 a tonne.",
        "Costs to sell = the broker's commission, $20 a tonne: $860 - $20 = $840 a tonne.",
        "Picking is a cost of harvesting, an expense of the period, and is not deducted.",
        "Produce = 150 x $840 = $126,000."
      ],
      why: "Agricultural produce is measured at fair value less costs to sell at the point of harvest. Costs to sell are the incremental costs of disposal; the costs of harvesting are expenses, not costs to sell.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4a-16", o: "b4a", type: "mc", marks: 2, diff: 2,
      stem: "At 31 December 20X6 Rydal Co holds 500 units of a garden heater that cost $40 each. In January 20X7 the heaters were sold at $45 each, with a sales agent taking a commission of 10% of the selling price. Before they could be sold, each heater had to be repackaged at a cost of $3. At what amount should the heaters be included in inventory at 31 December 20X6?",
      options: ["$18,750", "$20,250", "$20,000", "$22,500"],
      answer: 0,
      wrong: { 1: "This leaves out the repackaging cost from net realisable value and then uses NRV though it is above cost.", 2: "This is cost, but net realisable value ($37.50 a unit) is lower.", 3: "This is the selling price before the costs of selling and of making ready for sale." },
      why: "NRV = $45 - $4.50 commission - $3 repackaging = $37.50 a unit, below cost of $40. Inventory is held at the lower of cost and NRV: 500 x $37.50 = $18,750.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-b4-01", area: "b", o: ["b4a", "b4b"],
      scenario: "Brackenmoor Farm Co keeps a dairy herd, sells some of its milk and makes the rest into cheese in its own dairy. Its year ends on 31 December 20X6. The herd of 200 cows did not change in the year. At 1 January 20X6 each cow had a fair value of $1,050 and costs to sell of $30. At 31 December 20X6 the market price is $1,130 a cow, transport to market costs $20 a cow and costs to sell are $30 a cow. At the year end 30,000 litres of milk are in the tank; at harvest milk had a fair value of $0.40 a litre and costs to sell of $0.02 a litre, and it cost $0.25 a litre to produce. Cheese in the store cost $18,000 (milk at its harvest value of $11,000 plus processing of $7,000); it is expected to sell for $20,000 with selling costs of $3,500. The cheese dairy's fixed production overhead is $60,000 a year for a normal output of 40,000 kg, but only 30,000 kg were made after a breakdown.",
      items: [
        {
          id: "mtq-b4-01-1", type: "num", marks: 2, diff: 2,
          stem: "What gain on the dairy herd is recognised in profit or loss for 20X6? Give your answer to the nearest $.",
          answer: { value: 12000, dp: 0, unit: "$" },
          steps: [
            "Opening: ($1,050 - $30) x 200 = $204,000.",
            "Closing fair value = $1,130 - $20 transport = $1,110; less costs to sell $30 = $1,080.",
            "Closing: $1,080 x 200 = $216,000.",
            "Gain = $216,000 - $204,000 = $12,000."
          ],
          why: "The herd is measured at fair value less costs to sell at each reporting date; fair value is after transport to market, and the change goes to profit or loss.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b4-01-2", type: "mc", marks: 2, diff: 2,
          stem: "At what amount is the milk in the tank carried at 31 December 20X6?",
          options: ["$12,000", "$11,400", "$7,500", "$570,000"],
          answer: 1,
          wrong: { 0: "This uses fair value at harvest without deducting costs to sell.", 2: "This uses the cost of producing the milk; IAS 41 uses fair value less costs to sell at harvest.", 3: "This values far more milk than the 30,000 litres in the tank." },
          why: "Milk is produce, measured at harvest at fair value less costs to sell: 30,000 x ($0.40 - $0.02) = $11,400, which is then its cost under IAS 2.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b4-01-3", type: "num", marks: 2, diff: 2,
          stem: "At what amount is the cheese in the store shown at 31 December 20X6? Give your answer to the nearest $.",
          answer: { value: 16500, dp: 0, unit: "$" },
          steps: [
            "Cost = $11,000 + $7,000 = $18,000.",
            "NRV = $20,000 - $3,500 = $16,500.",
            "Lower of cost and NRV = $16,500."
          ],
          why: "Cheese is a product of processing after harvest, so it is IAS 2 inventory at the lower of cost and net realisable value.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b4-01-4", type: "match", marks: 2, diff: 2,
          stem: "Which standard sets how each of Brackenmoor's items is measured at 31 December 20X6?",
          rows: ["The dairy cows", "The milk in the tank", "The cheese in the store", "The cheese-making machinery"],
          cols: ["IAS 41", "IAS 2", "IAS 16"],
          answer: [0, 1, 1, 2],
          why: "Living animals are IAS 41 biological assets. Once harvested, milk is IAS 2 inventory at its harvest value as cost; cheese is IAS 2 inventory. Machinery is property, plant and equipment.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b4-01-5", type: "mc", marks: 2, diff: 3,
          stem: "How is the dairy's fixed production overhead treated in 20X6?",
          options: ["$2.00 a kg is absorbed into cheese and nothing is expensed", "$1.50 a kg is absorbed into cheese and $15,000 is expensed", "$1.50 a kg is absorbed and $15,000 is added to inventory", "The whole $60,000 is expensed and none is absorbed"],
          answer: 1,
          wrong: { 0: "This spreads the overhead over the low actual output of 30,000 kg, raising the cost per kg.", 2: "Unabsorbed overhead is an expense, not an addition to inventory.", 3: "Fixed production overhead is part of the cost of conversion and is absorbed on normal capacity." },
          why: "Fixed overhead is absorbed on normal capacity: $60,000 / 40,000 kg = $1.50 a kg. The 10,000 kg shortfall leaves $15,000 unabsorbed, an expense of the year.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
