// ACCA FA part D3: Inventories. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FA_DATA = window.ACCA_FA_DATA || {}).d3 = {
  lessons: {
    d3a: {
      cap: "Closing inventory",
      tldr: "Goods unsold at the year end are taken out of cost of sales and carried forward as an asset, matching costs to the sales they earn.",
      icon: "layers",
      points: [
        { h: "Why adjust at all", t: "In a period-end system purchases are expensed as bought. Goods still unsold at the year end will earn revenue **next** period, so under the **accruals (matching) concept** their cost is carried forward." },
        { h: "Cost of sales", t: "**Opening inventory + purchases - closing inventory**. Carriage inwards is added to purchases; purchase returns and goods taken by the owner are deducted." },
        { h: "Not in cost of sales", t: "**Carriage outwards** (delivering to customers) is a distribution expense, not part of cost of sales. Discounts received are other income." },
        { h: "Opening inventory out", t: "The inventory account holds last year's closing figure all year. At the year end it is cleared: **Dr Cost of sales, Cr Inventory** with the opening amount." },
        { h: "Closing inventory in", t: "The counted value is recorded: **Dr Inventory** (statement of financial position), **Cr Cost of sales** (statement of profit or loss). It becomes a **current asset** and next year's opening inventory." },
        { h: "Trial balance figure", t: "In a trial balance extracted **before** year-end adjustments, the inventory balance is **opening** inventory. Closing inventory is usually given as a note and needs both entries." },
        { h: "Errors carry over", t: "Closing inventory overstated by $X overstates this year's profit and assets by $X. As it becomes next year's opening inventory, next year's profit is **understated** by $X." }
      ],
      visual: {
        kind: "compare", title: "Cost of sales in the statement of profit or loss",
        cols: ["Item", "Effect on cost of sales"],
        rows: [
          { h: "Opening inventory", cells: ["Brought forward from last year", "Added"] },
          { h: "Purchases", cells: ["Goods bought for resale", "Added"] },
          { h: "Carriage inwards", cells: ["Delivery of goods bought", "Added"] },
          { h: "Purchase returns", cells: ["Goods sent back to suppliers", "Deducted"] },
          { h: "Closing inventory", cells: ["Counted unsold goods at cost", "Deducted"] },
          { h: "Carriage outwards", cells: ["Delivery to customers", "Not included: an expense"] }
        ]
      },
      terms: [
        { t: "Inventory", d: "Goods held for sale, being produced for sale, or materials to be used in production." },
        { t: "Cost of sales", d: "The cost of the goods actually sold in the period: opening inventory plus purchases less closing inventory." },
        { t: "Opening inventory", d: "Goods held at the start of the period, valued as last year's closing inventory." },
        { t: "Closing inventory", d: "Goods unsold at the end of the period, recorded as a current asset and deducted in cost of sales." },
        { t: "Carriage inwards", d: "The cost of delivering goods bought to the business; part of cost of sales." },
        { t: "Carriage outwards", d: "The cost of delivering goods to customers; a distribution expense." }
      ],
      example: {
        scenario: "Briarwood Stationers had opening inventory of $7,000. In the year it bought goods for $48,000, returned $1,000 to suppliers and paid carriage inwards of $600 and carriage outwards of $900. Sales were $70,000 and closing inventory was counted at $8,200.",
        steps: [
          "Purchases net of returns plus carriage inwards: $48,000 - $1,000 + $600 = $47,600.",
          "Goods available for sale: $7,000 + $47,600 = $54,600.",
          "Cost of sales: $54,600 - $8,200 = $46,400.",
          "Carriage outwards ($900) is left out: it is a distribution expense.",
          "Gross profit: $70,000 - $46,400 = $23,600.",
          "Journals: Dr Cost of sales $7,000, Cr Inventory $7,000; then Dr Inventory $8,200, Cr Cost of sales $8,200."
        ],
        answer: "Cost of sales is $46,400, gross profit $23,600, and inventory of $8,200 is a current asset."
      },
      traps: [
        { wrong: "Closing inventory is added in cost of sales.", right: "It is deducted: those goods have not been sold yet." },
        { wrong: "Carriage outwards belongs in cost of sales.", right: "It is a distribution expense; only carriage inwards goes in cost of sales." },
        { wrong: "The trial balance inventory figure is closing inventory.", right: "Before adjustments it is opening inventory; closing inventory is given separately." },
        { wrong: "Overstated closing inventory only affects this year.", right: "It also understates next year's profit, as it becomes opening inventory." },
        { wrong: "Closing inventory is recorded by Cr Inventory.", right: "Dr Inventory (asset up), Cr Cost of sales (cost down)." }
      ],
      check: {
        q: "Opening inventory $2,000, purchases $15,000, closing inventory $3,000. What is cost of sales?",
        options: ["$14,000", "$16,000", "$20,000"],
        answer: 0,
        why: "Cost of sales = opening inventory + purchases - closing inventory = $2,000 + $15,000 - $3,000 = $14,000."
      }
    },
    d3b: {
      cap: "Cost or NRV",
      tldr: "Inventory is held at the lower of cost and NRV, item by item; cost covers getting goods to their present place and state.",
      icon: "scale",
      points: [
        { h: "The rule", t: "IAS 2 measures inventory at the **lower of cost and net realisable value (NRV)**. An asset is never carried at more than it will bring in." },
        { h: "Net realisable value", t: "**Estimated selling price less costs to complete less costs to sell** (commission, delivery to customers, repairs needed before sale)." },
        { h: "Item by item", t: "Compare cost and NRV for **each item** (or group of similar items), not for inventory in total, so gains on one line do not hide losses on another." },
        { h: "Costs of purchase", t: "Cost includes the **purchase price** less trade discounts, **import duties**, non-recoverable taxes, and **carriage inwards** and handling to bring goods to their present location and condition." },
        { h: "Costs of conversion", t: "For goods a business makes: **direct materials, direct labour** and **production overheads**, fixed overheads absorbed on **normal** production capacity." },
        { h: "Costs left out", t: "**Abnormal wastage**, storage of finished goods, **administrative overheads** not linked to production, **selling costs** and **recoverable sales tax** are expensed, never added to inventory." },
        { h: "A write-down", t: "When NRV falls below cost the difference is an **expense** of the period (in cost of sales). Profit and the inventory asset both fall by that amount." }
      ],
      visual: {
        kind: "compare", title: "Which costs go into inventory",
        cols: ["Included in cost", "Excluded: expensed"],
        rows: [
          { h: "Buying", cells: ["Price less trade discount, import duty", "Recoverable sales tax"] },
          { h: "Getting it there", cells: ["Carriage inwards, handling", "Carriage outwards to customers"] },
          { h: "Making it", cells: ["Direct materials and labour", "Abnormal wastage of materials"] },
          { h: "Overheads", cells: ["Production overheads at normal capacity", "Administration and selling overheads"] },
          { h: "Holding it", cells: ["Storage needed during production", "Storing finished goods awaiting sale"] }
        ]
      },
      terms: [
        { t: "IAS 2", d: "The international standard on inventories: how they are measured and which costs they include." },
        { t: "Net realisable value", d: "The estimated selling price less the estimated costs to complete and to sell the item." },
        { t: "Costs of purchase", d: "Purchase price, import duties, non-recoverable taxes, transport and handling, less trade discounts." },
        { t: "Costs of conversion", d: "Direct labour and production overheads that turn materials into finished goods." },
        { t: "Normal capacity", d: "The production expected on average over several periods; fixed production overheads are absorbed on it." },
        { t: "Write-down", d: "Reducing an item of inventory from cost to its lower net realisable value, charged as an expense." }
      ],
      example: {
        scenario: "Corran Lighting holds three lines at the year end. Lamps: cost $3,000, expected selling price $4,500, selling costs $300. Shades: cost $1,800, selling price $1,700, selling costs $200. Bulbs: cost $900, selling price $1,000 after repackaging costing $50, selling costs $40.",
        steps: [
          "Lamps: NRV = $4,500 - $300 = $4,200; cost $3,000 is lower: $3,000.",
          "Shades: NRV = $1,700 - $200 = $1,500; below cost $1,800: $1,500.",
          "Bulbs: NRV = $1,000 - $50 - $40 = $910; cost $900 is lower: $900.",
          "Inventory = $3,000 + $1,500 + $900 = $5,400.",
          "Check in total (wrong method): cost $5,700, NRV $6,610, giving $5,700 and hiding the $300 loss on shades."
        ],
        answer: "Inventory is $5,400, after a $300 write-down of shades charged to profit."
      },
      traps: [
        { wrong: "Compare total cost with total NRV.", right: "Compare each item (or group of similar items) separately." },
        { wrong: "NRV is the selling price.", right: "It is the selling price less costs to complete and costs to sell." },
        { wrong: "Inventory can be raised to NRV when NRV is higher.", right: "Inventory is never carried above cost." },
        { wrong: "Every cost of the business goes into inventory.", right: "Only costs of purchase and conversion that bring goods to their present place and state." },
        { wrong: "Recoverable sales tax is part of cost.", right: "It is reclaimed from the tax authority, so it is excluded." }
      ],
      check: {
        q: "An item cost $500. It can be sold for $560, with selling costs of $90. At what amount is it valued?",
        options: ["$470", "$500", "$560"],
        answer: 0,
        why: "NRV = $560 - $90 = $470, which is below cost of $500, so the item is valued at $470."
      }
    },
    d3c: {
      cap: "Inventory records",
      tldr: "Continuous records update inventory with every movement; a period-end system counts goods and finds cost of sales by difference.",
      icon: "cycle",
      points: [
        { h: "Period-end (periodic)", t: "Goods bought are debited to **purchases**. The inventory account is untouched all year. At the year end goods are **counted**, valued, and **cost of sales** is found as opening inventory + purchases - closing inventory." },
        { h: "Continuous (perpetual)", t: "Every receipt is debited to **inventory** and every issue recorded at cost: **Dr Cost of sales, Cr Inventory**. The records show the quantity and value on hand **at any time**." },
        { h: "What each gives", t: "Continuous records support **reordering**, interim accounts and control, but cost more to keep. A periodic system is cheap but gives no figure between counts." },
        { h: "Counting still matters", t: "Even with continuous records, goods are **physically counted** (at the year end or in a rolling programme) to find **theft, damage and recording errors**." },
        { h: "Losses found", t: "Under continuous records, a shortfall found on a count is written off: **Dr Cost of sales** (or an inventory losses expense), **Cr Inventory**. In a periodic system losses are hidden inside cost of sales." },
        { h: "Counting on another day", t: "A count after the year end is adjusted back: **add** the cost of goods sold since the year end and **deduct** goods received since. A count before the year end does the reverse." },
        { h: "Selling price to cost", t: "Sales are often given at selling price. Mark-up is a % **of cost** (cost = price / (1 + mark-up)); margin is a % **of selling price** (cost = price x (1 - margin))." }
      ],
      visual: {
        kind: "compare", title: "Two ways to keep inventory",
        cols: ["Period-end count", "Continuous records"],
        rows: [
          { h: "Goods bought", cells: ["Dr Purchases", "Dr Inventory"] },
          { h: "Goods sold", cells: ["Only the sale is recorded", "Dr Cost of sales, Cr Inventory too"] },
          { h: "Cost of sales", cells: ["A balancing figure at the year end", "Built up sale by sale"] },
          { h: "Inventory on hand", cells: ["Known only after a count", "Known at any time"] },
          { h: "Losses and theft", cells: ["Hidden inside cost of sales", "Shown by count versus records"] }
        ]
      },
      terms: [
        { t: "Periodic inventory system", d: "Purchases are recorded in a purchases account and inventory is found by counting at the period end." },
        { t: "Perpetual inventory system", d: "Inventory records are updated for every receipt and issue, giving a running balance; also called continuous inventory." },
        { t: "Inventory count", d: "Physically counting goods held so they can be valued and records checked." },
        { t: "Continuous stocktaking", d: "Counting some lines each week or month so every line is checked during the year." },
        { t: "Shrinkage", d: "Goods lost through theft, damage or error: the shortfall of counted goods against the records." },
        { t: "Mark-up", d: "Profit expressed as a percentage of cost." }
      ],
      example: {
        scenario: "Tallow Lane Gifts has a 31 December year end but counts on 4 January, valuing goods at $26,400 at cost. From 1 to 4 January it sold goods for $1,950 at a mark-up of 30% on cost and received goods costing $700.",
        steps: [
          "Cost of goods sold after the year end: $1,950 / 1.30 = $1,500.",
          "These were held at 31 December, so add them back: $26,400 + $1,500 = $27,900.",
          "Goods received after the year end were not held at 31 December: $27,900 - $700 = $27,200."
        ],
        answer: "Inventory at 31 December is $27,200."
      },
      traps: [
        { wrong: "Continuous records remove the need to count.", right: "Counts are still needed to find theft, damage and errors." },
        { wrong: "Sales after a later count are deducted.", right: "They were on hand at the year end, so they are added back, at cost." },
        { wrong: "Add back sales at selling price.", right: "Inventory is at cost: strip out the mark-up or margin first." },
        { wrong: "Continuous records debit purchases.", right: "Goods received are debited straight to inventory." },
        { wrong: "Mark-up and margin are the same.", right: "Mark-up is on cost; margin is on selling price." }
      ],
      check: {
        q: "Under continuous inventory records, which entry records the cost of goods sold?",
        options: ["Dr Cost of sales, Cr Inventory", "Dr Inventory, Cr Cost of sales", "Dr Purchases, Cr Inventory"],
        answer: 0,
        why: "Each sale moves the cost of the goods out of the inventory asset into cost of sales: Dr Cost of sales, Cr Inventory."
      }
    },
    d3d: {
      cap: "FIFO and AVCO",
      tldr: "FIFO prices issues at the oldest costs; weighted average uses one average per period or a new average after every receipt.",
      icon: "arrows",
      points: [
        { h: "Why a formula", t: "Identical items are bought at different prices. IAS 2 lets a business assign cost by **FIFO** or **weighted average cost (AVCO)**; LIFO is **not allowed**. Unique items use their actual (specific) cost." },
        { h: "FIFO", t: "**First in, first out**: issues come from the **oldest** batches first, so closing inventory is valued at the **most recent** purchase prices." },
        { h: "Periodic AVCO", t: "One average for the whole period: **(opening inventory value + all purchases) / (opening units + units bought)**. Every unit sold and every unit left uses that one average." },
        { h: "Continuous AVCO", t: "A **new average after every receipt**: (value held + value received) / (units held + units received). Each issue is costed at the average **at that date**; issues do not change the average." },
        { h: "Keep a running table", t: "For continuous AVCO set out date, units, cost per unit and total value. After each issue, value held = value before - units issued x current average." },
        { h: "Cost of sales check", t: "For every method: **cost of sales = opening value + purchases - closing value**. Goods available for sale are shared between what was sold and what is left." },
        { h: "Specific cost", t: "Items not ordinarily interchangeable (a one-off sculpture, a made-to-order machine) are valued at their own **actual cost**, not by a formula." }
      ],
      visual: {
        kind: "compare", title: "Three cost formulas, rising prices",
        cols: ["Issues priced at", "Closing inventory"],
        rows: [
          { h: "FIFO", cells: ["Oldest batch costs", "Newest prices: highest"] },
          { h: "Continuous AVCO", cells: ["Average at the issue date", "In between"] },
          { h: "Periodic AVCO", cells: ["One period average", "Average of all costs"] },
          { h: "LIFO", cells: ["Newest costs", "Not allowed by IAS 2"] }
        ]
      },
      terms: [
        { t: "FIFO", d: "First in, first out: goods issued are assumed to be the earliest bought, so closing inventory is at the latest costs." },
        { t: "Periodic weighted average", d: "One average cost per unit for the period: total cost of opening inventory and purchases over total units." },
        { t: "Continuous weighted average", d: "An average cost per unit recalculated after each receipt and used for issues until the next receipt." },
        { t: "LIFO", d: "Last in, first out: a cost formula IAS 2 does not permit." },
        { t: "Specific identification", d: "Valuing items that are not interchangeable at their own actual cost." }
      ],
      example: {
        scenario: "Pellow Tools starts March with 400 drills at $5. 4 Mar: buys 600 at $6. 12 Mar: sells 800. 21 Mar: buys 400 at $7. 29 Mar: sells 300. 300 drills are left.",
        steps: [
          "FIFO: the 300 left come from the newest batch: 300 x $7 = $2,100.",
          "Periodic AVCO: total cost $2,000 + $3,600 + $2,800 = $8,400 for 1,400 units = $6.00 a unit.",
          "Periodic AVCO closing: 300 x $6.00 = $1,800.",
          "Continuous AVCO, 4 Mar: ($2,000 + $3,600) / 1,000 = $5.60; 12 Mar issue 800 x $5.60 = $4,480, leaving 200 units worth $1,120.",
          "21 Mar: ($1,120 + $2,800) / 600 = $6.5333; 29 Mar issue 300 at that average, leaving 300 units worth $1,960.",
          "Cost of sales = $8,400 less closing: FIFO $6,300; periodic $6,600; continuous $6,440."
        ],
        answer: "Closing inventory: FIFO $2,100, continuous AVCO $1,960, periodic AVCO $1,800."
      },
      traps: [
        { wrong: "FIFO values closing inventory at the oldest prices.", right: "The oldest goods are sold first, so what is left is at the newest prices." },
        { wrong: "Periodic AVCO averages the purchase prices.", right: "It weights each price by units, and includes opening inventory." },
        { wrong: "Continuous AVCO recalculates the average after each sale.", right: "Only receipts change the average; issues are taken out at it." },
        { wrong: "LIFO is an acceptable alternative.", right: "IAS 2 does not allow LIFO." }
      ],
      check: {
        q: "Under FIFO, closing inventory is valued at the cost of which goods?",
        options: ["The most recently bought", "The earliest bought", "An average of all goods"],
        answer: 0,
        why: "FIFO assumes the earliest goods are sold first, so the goods left are the latest bought, at their costs."
      }
    },
    d3e: {
      cap: "Profit and assets",
      tldr: "The method that gives a higher closing inventory gives a lower cost of sales, so higher profit and higher assets in that period.",
      icon: "chart",
      points: [
        { h: "One link", t: "Closing inventory is **deducted** in cost of sales and **shown** as a current asset. A higher closing value means **lower cost of sales, higher gross profit and higher assets**, by the same amount." },
        { h: "Rising prices", t: "FIFO leaves the newest, dearer costs in inventory: **higher closing inventory and profit** than AVCO. Cost of sales under FIFO uses older, cheaper costs." },
        { h: "Falling prices", t: "The effect reverses: FIFO leaves the newest, **cheaper** costs in inventory, so FIFO gives **lower** closing inventory and profit than AVCO." },
        { h: "Only timing", t: "Once all the inventory has been sold, total profit over the years is the same: cost is only moved between periods. This year's closing inventory is next year's opening inventory." },
        { h: "Cash is unchanged", t: "The method changes how cost is split between profit or loss and the asset. It does not change what was paid to suppliers, so **cash is the same**." },
        { h: "Consistency", t: "A method is applied **consistently** from year to year. It is changed only if the change gives more reliable and relevant information, never to raise profit." },
        { h: "Errors", t: "Closing inventory overstated: profit, current assets and equity overstated. Opening inventory overstated: cost of sales overstated, profit **understated**." }
      ],
      visual: {
        kind: "flow", title: "From closing inventory to the statements",
        steps: [
          { h: "Closing inventory higher", t: "By method choice or an error" },
          { h: "Cost of sales lower", t: "Closing inventory is deducted" },
          { h: "Gross profit higher", t: "And net profit, by the same amount" },
          { h: "Assets and equity higher", t: "Inventory up, retained earnings or capital up" },
          { h: "Next year reverses", t: "Higher opening inventory lowers next year's profit" }
        ]
      },
      terms: [
        { t: "Consistency concept", d: "Using the same accounting methods from one period to the next so results can be compared." },
        { t: "Gross profit", d: "Revenue less cost of sales." },
        { t: "Net assets", d: "Total assets less total liabilities; equal to equity." },
        { t: "Inflation", d: "A general rise in prices, which makes newer purchases dearer than older ones." }
      ],
      example: {
        scenario: "Pellow Tools (the FIFO and AVCO example) had sales of $9,800 in March. Its cost of sales was $6,300 under FIFO and $6,600 under periodic AVCO; closing inventory $2,100 and $1,800. Prices rose during the month.",
        steps: [
          "Gross profit under FIFO: $9,800 - $6,300 = $3,500.",
          "Gross profit under periodic AVCO: $9,800 - $6,600 = $3,200.",
          "Difference in profit: $300, the same as the difference in closing inventory ($2,100 - $1,800).",
          "Current assets are also $300 higher under FIFO, and so is equity.",
          "Cash paid to suppliers is identical under both methods."
        ],
        answer: "With rising prices FIFO gives $300 more profit and $300 more inventory than periodic AVCO; next month's opening inventory is $300 higher, reversing the gap."
      },
      traps: [
        { wrong: "FIFO always gives the highest profit.", right: "Only while prices rise; with falling prices AVCO gives more." },
        { wrong: "A higher closing inventory raises cost of sales.", right: "Closing inventory is deducted, so cost of sales falls." },
        { wrong: "The choice of method changes cash.", right: "Cash paid is the same; only the split of cost between periods changes." },
        { wrong: "An overstated opening inventory overstates profit.", right: "Opening inventory is added in cost of sales, so profit is understated." }
      ],
      check: {
        q: "Closing inventory rises by $500 when another method is used. What happens to gross profit?",
        options: ["It rises by $500", "It falls by $500", "It does not change"],
        answer: 0,
        why: "Closing inventory is deducted in cost of sales, so cost of sales falls by $500 and gross profit rises by $500."
      }
    }
  },
  questions: [
    // d3a: period-end adjustment, cost of sales and closing inventory
    {
      id: "d3a-01", o: "d3a", type: "num", marks: 2, diff: 1,
      stem: "Halloran Crafts has the figures below for the year. What is its cost of sales? Give your answer to the nearest $.",
      table: { caption: "Halloran Crafts: year to 31 December", head: ["Item", "$"], rows: [["Inventory at 1 January", "8,400"], ["Purchases", "52,600"], ["Inventory at 31 December", "9,900"]] },
      answer: { value: 51100, dp: 0, unit: "$" },
      steps: [
        "Cost of sales = opening inventory + purchases - closing inventory.",
        "$8,400 + $52,600 = $61,000 of goods available for sale.",
        "$61,000 - $9,900 = $51,100."
      ],
      why: "Goods available for sale are opening inventory plus purchases. Those still held at the year end have not been sold, so their cost is deducted to leave the cost of goods sold.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-02", o: "d3a", type: "mc", marks: 2, diff: 1,
      stem: "Quarrington Books counts and values its closing inventory at $6,750. Which journal records it?",
      options: ["Dr Cost of sales $6,750, Cr Inventory $6,750", "Dr Purchases $6,750, Cr Inventory $6,750", "Dr Inventory $6,750, Cr Purchases $6,750", "Dr Inventory $6,750, Cr Cost of sales $6,750"],
      answer: 3,
      wrong: { 0: "Debit and credit are swapped: this is the entry that clears opening inventory into cost of sales.", 1: "Closing inventory is an asset to be recognised, so inventory is debited, and the purchases account is left as it is.", 2: "Purchases record what was bought in the year; closing inventory is taken out of cost of sales, not out of purchases." },
      why: "Closing inventory is an asset (debit inventory in the statement of financial position) and reduces the cost of goods sold (credit cost of sales in the statement of profit or loss).",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-03", o: "d3a", type: "match", marks: 2, diff: 2,
      stem: "At the year end Wexcombe Traders clears its opening inventory of $4,100 to cost of sales. How does this entry affect each account?",
      rows: ["Inventory", "Cost of sales", "Purchases", "Trade payables"],
      cols: ["Debit", "Credit", "No entry"],
      answer: [1, 0, 2, 2],
      why: "Opening inventory was sold or used during the year, so its cost moves into cost of sales: Dr Cost of sales, Cr Inventory. Purchases and payables are not touched.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-04", o: "d3a", type: "mc", marks: 2, diff: 2,
      stem: "What is Ingleby Hardware's cost of sales for the year?",
      table: { caption: "Ingleby Hardware: year to 30 June", head: ["Item", "$"], rows: [["Opening inventory", "6,000"], ["Purchases", "40,000"], ["Purchase returns", "1,500"], ["Carriage inwards", "800"], ["Carriage outwards", "1,200"], ["Closing inventory", "7,300"]] },
      options: ["$38,000", "$39,200", "$37,200", "$40,600"],
      answer: 0,
      wrong: { 1: "This includes carriage outwards, which is a distribution expense, not part of cost of sales.", 2: "This leaves out carriage inwards, which is a cost of buying the goods and belongs in cost of sales.", 3: "Opening and closing inventory are swapped: opening is added and closing deducted." },
      why: "$6,000 + $40,000 - $1,500 + $800 - $7,300 = $38,000. Carriage inwards is part of the cost of goods; carriage outwards is a selling and distribution expense.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-05", o: "d3a", type: "mc", marks: 2, diff: 1,
      stem: "Why is the cost of goods unsold at the year end deducted in arriving at cost of sales?",
      options: ["To show the inventory at what it would sell for", "To match the cost of goods with the revenue they earn", "To reduce profit as a precaution against falling prices", "To record the cash paid to suppliers in the right year"],
      answer: 1,
      wrong: { 0: "Inventory is held at cost (or NRV if lower), never at selling price.", 2: "The adjustment moves cost to the period of sale; it raises profit compared with expensing all purchases, rather than reducing it.", 3: "Cash paid is irrelevant: cost of sales follows the accruals concept, not cash flows." },
      why: "Under the accruals (matching) concept, the cost of goods is charged in the period they are sold. Unsold goods will earn revenue later, so their cost is carried forward as an asset.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-06", o: "d3a", type: "num", marks: 2, diff: 2,
      stem: "Mostyn Garden Centre had sales of $90,000, opening inventory of $5,000, purchases of $61,000 and closing inventory of $7,500 for the year. What is its gross profit? Give your answer to the nearest $.",
      answer: { value: 31500, dp: 0, unit: "$" },
      steps: [
        "Cost of sales = $5,000 + $61,000 - $7,500 = $58,500.",
        "Gross profit = sales - cost of sales = $90,000 - $58,500 = $31,500."
      ],
      why: "Gross profit is revenue less cost of sales, and cost of sales is opening inventory plus purchases less closing inventory.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-07", o: "d3a", type: "mc", marks: 2, diff: 2,
      stem: "Rhosneigr Surf's closing inventory at 31 March 20X5 was overstated by $2,000 and the error was never found. What is the effect on its profit?",
      options: ["Year to March 20X5 overstated by $2,000; next year correct", "Year to March 20X5 understated by $2,000; next year overstated by $2,000", "Year to March 20X5 overstated by $2,000; next year understated by $2,000", "Both years overstated by $2,000"],
      answer: 2,
      wrong: { 0: "The overstated closing figure becomes next year's opening inventory, so next year is affected too.", 1: "The directions are reversed: too high a closing inventory lowers cost of sales and raises profit.", 3: "Next year the opening inventory is too high, which raises cost of sales and lowers profit." },
      why: "Overstated closing inventory cuts cost of sales, overstating profit by $2,000. It becomes next year's opening inventory, raising next year's cost of sales and understating that profit by $2,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-08", o: "d3a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO items are ADDED in calculating cost of sales?",
      options: ["Closing inventory", "Opening inventory", "Carriage outwards", "Carriage inwards", "Purchase returns"],
      answer: [1, 3],
      wrong: { 0: "Closing inventory is deducted: those goods have not been sold.", 2: "Carriage outwards is a distribution expense, outside cost of sales.", 4: "Goods returned to suppliers reduce purchases, so they are deducted." },
      why: "Cost of sales starts with opening inventory, adds purchases and carriage inwards (a cost of getting the goods), deducts purchase returns and finally deducts closing inventory.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-09", o: "d3a", type: "num", marks: 2, diff: 2,
      stem: "Tarrant Foods had opening inventory of $12,000 and purchases of $70,000. Its cost of sales for the year was $74,800. What was its closing inventory? Give your answer to the nearest $.",
      answer: { value: 7200, dp: 0, unit: "$" },
      steps: [
        "Goods available for sale = $12,000 + $70,000 = $82,000.",
        "Closing inventory = goods available - cost of sales = $82,000 - $74,800 = $7,200."
      ],
      why: "Goods available for sale are either sold (cost of sales) or still held (closing inventory), so closing inventory is the difference.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-10", o: "d3a", type: "match", marks: 2, diff: 1,
      stem: "Are these statements about inventory at the period end true or false?",
      rows: ["Closing inventory is shown as a current asset", "This year's opening inventory is last year's closing inventory", "Closing inventory is added in calculating cost of sales", "A trial balance before adjustments shows closing inventory"],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Closing inventory is a current asset and carries forward as next year's opening inventory. It is deducted in cost of sales. Before adjustments the trial balance shows opening inventory.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-11", o: "d3a", type: "mc", marks: 2, diff: 1,
      stem: "At the year end, closing inventory is recorded by debiting ________ and crediting ________. Which words correctly complete this sentence?",
      options: ["purchases; inventory", "inventory; cost of sales", "cost of sales; inventory", "inventory; trade payables"],
      answer: 1,
      wrong: { 0: "Purchases are not adjusted for closing inventory, and inventory is debited, not credited.", 2: "This is reversed: it is the entry that clears opening inventory.", 3: "No new liability arises: the goods were already bought and recorded." },
      why: "The unsold goods become an asset (debit inventory) and their cost is taken out of this year's expense (credit cost of sales).",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-12", o: "d3a", type: "mc", marks: 2, diff: 2,
      stem: "Felbrigg Toys uses a period-end system. Its inventory account for the year is shown below. What is the balance on the account at 31 December, before it is carried down?",
      table: { caption: "Inventory account", head: ["Debit", "$", "Credit", "$"], rows: [["1 Jan: Balance b/d", "6,200", "31 Dec: Cost of sales", "6,200"], ["31 Dec: Cost of sales", "7,100", "", ""]] },
      options: ["$900 debit", "$7,100 credit", "$13,300 debit", "$7,100 debit"],
      answer: 3,
      wrong: { 0: "This nets closing against opening inventory; opening inventory has already been cleared to cost of sales.", 1: "Inventory is an asset: debits ($13,300) exceed credits ($6,200), so the balance is a debit.", 2: "This ignores the credit that removed opening inventory." },
      why: "Debits $13,300 less credits $6,200 leave $7,100: the closing inventory, a debit balance and current asset that opens next year.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3a-13", o: "d3a", type: "mc", marks: 2, diff: 3,
      stem: "Nell Ashby, a sole trader, took goods costing $600 for her own use; no entry has yet been made. Opening inventory was $3,000, purchases $25,000 and closing inventory $4,200. What is cost of sales once the goods taken are recorded?",
      options: ["$23,800", "$24,400", "$25,600", "$23,200"],
      answer: 3,
      wrong: { 0: "This ignores the goods taken; they were not sold, so they must come out of purchases.", 1: "The goods taken have been added instead of deducted.", 2: "Opening and closing inventory are swapped." },
      why: "Goods taken by the owner are drawings (Dr Drawings, Cr Purchases at cost). Cost of sales = $3,000 + ($25,000 - $600) - $4,200 = $23,200.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-14", o: "d3a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about closing inventory. 1: Recording closing inventory reduces cost of sales. 2: Closing inventory is shown as income in the statement of profit or loss. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: closing inventory is deducted within cost of sales and shown as an asset, never as income.", 2: "Statement 2 is false: inventory is not income.", 3: "Statement 1 is true: closing inventory is deducted in cost of sales." },
      why: "Closing inventory is credited to cost of sales, reducing it, and debited to inventory as a current asset. It is not revenue or other income.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-15", o: "d3a", type: "mc", marks: 2, diff: 1,
      stem: "Which of these is NOT part of cost of sales?",
      options: ["Carriage inwards", "Opening inventory", "Carriage outwards", "Purchases of goods for resale"],
      answer: 2,
      wrong: { 0: "Carriage inwards is a cost of getting purchases to the business and belongs in cost of sales.", 1: "Opening inventory is added in cost of sales.", 3: "Purchases of goods for resale are the main element of cost of sales." },
      why: "Carriage outwards is the cost of delivering goods to customers, a distribution expense shown below gross profit.",
      rev: ["solve", "fact"]
    },
    // d3b: lower of cost and NRV; costs included
    {
      id: "d3b-01", o: "d3b", type: "num", marks: 2, diff: 2,
      stem: "Garside Electrical holds 100 faulty kettles that cost $40 each. Each can be sold for $45 after a repair costing $8, and a selling commission of $2 a kettle is paid. At what amount should the kettles be valued? Give your answer to the nearest $.",
      answer: { value: 3500, dp: 0, unit: "$" },
      steps: [
        "NRV per kettle = $45 - $8 - $2 = $35.",
        "Cost $40 is higher than NRV $35, so use NRV.",
        "100 x $35 = $3,500."
      ],
      why: "IAS 2 values inventory at the lower of cost and NRV. NRV is the selling price less costs to complete (the repair) and costs to sell (the commission).",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-02", o: "d3b", type: "mc", marks: 2, diff: 2,
      stem: "Lindqvist Interiors holds three lines at the year end. At what amount should inventory be shown?",
      table: { caption: "Lindqvist Interiors: inventory", head: ["Line", "Cost $", "NRV $"], rows: [["Rugs", "1,200", "1,500"], ["Mirrors", "2,000", "1,600"], ["Lamps", "900", "1,100"]] },
      options: ["$3,700", "$4,100", "$4,200", "$4,600"],
      answer: 0,
      wrong: { 1: "This compares cost and NRV in total ($4,100 against $4,200) instead of item by item, hiding the loss on mirrors.", 2: "This uses NRV for every line, valuing rugs and lamps above cost.", 3: "This takes the higher of cost and NRV for each line." },
      why: "Item by item: rugs $1,200 (cost), mirrors $1,600 (NRV), lamps $900 (cost); total $3,700.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-03", o: "d3b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO costs are included in the cost of inventory under IAS 2?",
      options: ["Storage of finished goods awaiting sale", "Import duty on goods bought", "Sales commission", "Carriage inwards on goods bought", "General administration overheads"],
      answer: [1, 3],
      wrong: { 0: "Storage after production is complete does not bring goods to their present condition; it is expensed.", 2: "Selling costs are deducted in arriving at NRV, never added to cost.", 4: "Administration overheads not related to production are expensed." },
      why: "Cost of purchase includes the price, import duties and transport and handling to bring goods to their present location and condition.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-04", o: "d3b", type: "match", marks: 2, diff: 2,
      stem: "Fairlie Joinery makes tables. Should each cost be included in the cost of its inventory of finished tables?",
      rows: ["Wages of the joiners making tables", "Factory overheads absorbed at normal capacity", "Timber spoiled by an unusual flood in the workshop", "Delivery of tables to customers"],
      cols: ["Include", "Exclude"],
      answer: [0, 0, 1, 1],
      why: "Costs of conversion (direct labour and production overheads at normal capacity) are included. Abnormal wastage and selling or delivery costs are expensed.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-05", o: "d3b", type: "num", marks: 2, diff: 3,
      stem: "Okafor Imports, registered for sales tax, buys goods for resale. The costs are shown below. What is the cost of the goods for inventory purposes? Give your answer to the nearest $.",
      table: { caption: "Okafor Imports: one consignment", head: ["Item", "$"], rows: [["List price", "6,000"], ["Trade discount", "10% of list price"], ["Import duty", "320"], ["Carriage inwards", "250"], ["Sales tax (recoverable)", "1,080"], ["Storage in the shop's warehouse after arrival", "180"]] },
      answer: { value: 5970, dp: 0, unit: "$" },
      steps: [
        "Price after trade discount: $6,000 - 10% = $5,400.",
        "Add import duty $320 and carriage inwards $250: $5,400 + $320 + $250 = $5,970.",
        "Recoverable sales tax ($1,080) is reclaimed, and storage of goods ready for sale ($180) is expensed."
      ],
      why: "Cost of purchase is the price less trade discount plus duties and transport to bring goods to their present location. Recoverable taxes and later storage are excluded.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-06", o: "d3b", type: "mc", marks: 2, diff: 2,
      stem: "Draper & Lowe's inventory at cost is $18,000. It includes a line costing $2,500 that was damaged; it can be sold for $1,900 after repairs costing $300. At what amount should total inventory be shown?",
      options: ["$17,400", "$15,500", "$16,400", "$17,100"],
      answer: 3,
      wrong: { 0: "This ignores the repair cost: NRV is $1,900 - $300 = $1,600, not $1,900.", 1: "This writes the line off completely, but it still has an NRV of $1,600.", 2: "This deducts the line's NRV ($1,600) instead of its write-down ($900)." },
      why: "NRV = $1,900 - $300 = $1,600, below cost of $2,500, so the line is written down by $900. Inventory = $18,000 - $900 = $17,100.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-07", o: "d3b", type: "mc", marks: 2, diff: 1,
      stem: "Which concept best explains why inventory is valued at the lower of cost and net realisable value?",
      options: ["Going concern", "Prudence", "Consistency", "Materiality"],
      answer: 1,
      wrong: { 0: "Going concern explains using cost rather than break-up values, not the cap at NRV.", 2: "Consistency requires the same method each year; it does not set the cap.", 3: "Materiality decides what is significant enough to report, not how inventory is measured." },
      why: "Prudence: assets are not overstated, so an expected loss on inventory is recognised as soon as NRV falls below cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-08", o: "d3b", type: "mc", marks: 2, diff: 1,
      stem: "Net realisable value is the estimated selling price less ________. Which words correctly complete this sentence?",
      options: ["the cost of buying the goods", "costs to complete and sell", "the cost of replacing the goods", "a normal profit margin"],
      answer: 1,
      wrong: { 0: "Deducting cost would give the profit on the item, not its NRV.", 2: "Replacement cost is a different measure, not used by IAS 2 for NRV.", 3: "No profit margin is deducted: NRV is what the business will receive net of costs still to be paid." },
      why: "NRV is what the item will bring in: the expected selling price less any costs to finish it and the costs of selling it.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-09", o: "d3b", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about IAS 2 Inventories true or false?",
      rows: ["Selling costs are included in the cost of inventory", "An item whose NRV exceeds its cost stays at cost", "Administration overheads not related to production are excluded from cost", "Recoverable sales tax is part of the cost of inventory"],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Selling costs reduce NRV and are never part of cost. Inventory is never carried above cost. Non-production administration is expensed, and recoverable sales tax is reclaimed, so it is not a cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-10", o: "d3b", type: "mc", marks: 2, diff: 2,
      stem: "Bramwell Ceramics has 200 finished vases in inventory. Per vase: materials $12, direct labour $8, production overheads absorbed at normal capacity $5, selling costs $3 and an administration overhead share of $2. Each sells for $40. At what amount should the vases be valued?",
      options: ["$5,000", "$5,600", "$4,000", "$5,400"],
      answer: 0,
      wrong: { 1: "This includes selling costs, which are never part of cost.", 2: "This leaves out production overheads, which are costs of conversion.", 3: "This includes the administration share, which is not a production cost." },
      why: "Cost = $12 + $8 + $5 = $25 a vase, below NRV of $37 ($40 - $3). 200 x $25 = $5,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-11", o: "d3b", type: "num", marks: 2, diff: 3,
      stem: "Kestrel Outdoor values inventory item by item. At what total amount should its inventory be shown? Give your answer to the nearest $.",
      table: { caption: "Kestrel Outdoor: inventory per line", head: ["Line", "Units", "Cost per unit $", "Selling price per unit $", "Selling cost per unit $"], rows: [["Tents", 100, 20, 30, 2], ["Stoves", 50, 40, 42, 5], ["Lanterns", 80, 15, 14, 1]] },
      answer: { value: 4890, dp: 0, unit: "$" },
      steps: [
        "Tents: NRV $30 - $2 = $28, above cost $20: 100 x $20 = $2,000.",
        "Stoves: NRV $42 - $5 = $37, below cost $40: 50 x $37 = $1,850.",
        "Lanterns: NRV $14 - $1 = $13, below cost $15: 80 x $13 = $1,040.",
        "Total: $2,000 + $1,850 + $1,040 = $4,890."
      ],
      why: "Each line is measured at the lower of its cost and its NRV (selling price less selling costs), and the results are added.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-12", o: "d3b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: Inventory may be carried above cost when its NRV is higher. 2: Cost and NRV are compared for inventory in total, not item by item. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 3,
      wrong: { 0: "Statement 1 is false: inventory is never carried above cost.", 1: "Statement 2 is false: IAS 2 compares item by item, or by groups of similar items.", 2: "Both statements are false." },
      why: "IAS 2 measures each item (or group of similar items) at the lower of cost and NRV, so inventory is never written up above cost and losses are not netted against gains.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-13", o: "d3b", type: "mc", marks: 2, diff: 2,
      stem: "Hester Quayle runs a gift shop. She holds a batch of goods that cost $3,000. She expects to sell it for $4,200 after repackaging costing $500, and pays her agent 10% of the selling price. At what amount should the batch be valued?",
      options: ["$3,280", "$3,000", "$3,700", "$4,200"],
      answer: 1,
      wrong: { 0: "This is NRV; it is above cost, and inventory is held at the lower of the two.", 2: "This is NRV without the agent's commission, and it is still above cost.", 3: "This is the selling price; inventory is never valued at selling price." },
      why: "NRV = $4,200 - $500 - $420 = $3,280, which is more than cost of $3,000, so the batch stays at cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-14", o: "d3b", type: "mc", marks: 2, diff: 1,
      stem: "Which of these is NOT included in the cost of inventory under IAS 2?",
      options: ["Import duties on raw materials", "Fixed production overheads at normal capacity", "Transport of raw materials to the factory", "Storage of finished goods awaiting sale"],
      answer: 3,
      wrong: { 0: "Import duties are a cost of purchase and are included.", 1: "Fixed production overheads absorbed at normal capacity are a cost of conversion.", 2: "Transport to bring materials to the factory is a cost of purchase." },
      why: "Costs incurred after goods are finished and before sale, such as storage, do not bring the goods to their present location and condition, so they are expensed.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-15", o: "d3b", type: "mc", marks: 2, diff: 2,
      stem: "Ellery Sports writes inventory down by $700 from cost to net realisable value. What is the effect on its financial statements?",
      options: ["Profit lower by $700 and current assets lower by $700", "Profit lower by $700; current assets unchanged", "Profit unchanged; current assets lower by $700", "Profit higher by $700 and current assets lower by $700"],
      answer: 0,
      wrong: { 1: "The write-down reduces the inventory asset as well as profit.", 2: "The write-down is an expense, so profit falls too.", 3: "A lower closing inventory raises cost of sales, so profit falls." },
      why: "The write-down lowers closing inventory, so cost of sales rises by $700 and profit falls by $700; the inventory asset falls by the same amount.",
      rev: ["solve", "fact"]
    },
    // d3c: continuous records and period-end counts
    {
      id: "d3c-01", o: "d3c", type: "match", marks: 2, diff: 1,
      stem: "Which inventory system does each feature describe?",
      rows: ["The quantity on hand is known after every movement", "Cost of sales is found as a balancing figure at the year end", "Each issue is recorded at cost when it happens", "Unrecorded losses are hidden within cost of sales"],
      cols: ["Continuous records", "Period-end count"],
      answer: [0, 1, 0, 1],
      why: "Continuous records update inventory and cost of sales for every movement. A period-end system counts goods once and finds cost of sales by difference, so losses disappear into it.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-02", o: "d3c", type: "mc", marks: 2, diff: 2,
      stem: "Wyndham Pets keeps continuous inventory records. It sells, on credit for $800, goods that cost it $500. Besides Dr Receivables $800, Cr Sales $800, which entry is made?",
      options: ["Dr Inventory $500, Cr Cost of sales $500", "Dr Cost of sales $500, Cr Purchases $500", "Dr Cost of sales $500, Cr Inventory $500", "Dr Cost of sales $800, Cr Inventory $800"],
      answer: 2,
      wrong: { 0: "Debit and credit are swapped: the inventory asset falls when goods leave.", 1: "Continuous records do not use a purchases account; the goods leave the inventory account.", 3: "Inventory is held at cost, so the goods leave at $500, not at their selling price." },
      why: "Under continuous records each sale also moves the goods' cost out of inventory into cost of sales: Dr Cost of sales, Cr Inventory, at cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-03", o: "d3c", type: "num", marks: 2, diff: 3,
      stem: "Stroud Valley Hardware's year ends on 31 December. It counted inventory on 4 January, valuing it at $50,000 at cost. From 1 to 4 January it sold goods for $2,600 at a mark-up of 30% on cost and received goods from suppliers costing $1,500. What was inventory at 31 December? Give your answer to the nearest $.",
      answer: { value: 50500, dp: 0, unit: "$" },
      steps: [
        "Cost of goods sold after the year end: $2,600 / 1.30 = $2,000.",
        "They were held at 31 December, so add them: $50,000 + $2,000 = $52,000.",
        "Goods received after the year end were not held at 31 December: $52,000 - $1,500 = $50,500."
      ],
      why: "A count after the year end is rolled back: goods sold since then are added back at cost, and goods received since then are taken out.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-04", o: "d3c", type: "mc", marks: 2, diff: 1,
      stem: "Thornaby Tiles keeps continuous inventory records. Why does it still count its inventory?",
      options: ["To find the cost of sales for the year", "To find theft, damage and recording errors", "Because purchases are only recorded at the year end", "Because IAS 2 bans continuous records"],
      answer: 1,
      wrong: { 0: "Continuous records already build up cost of sales sale by sale.", 2: "Under continuous records every receipt is recorded when it happens.", 3: "IAS 2 sets measurement rules; it does not ban any record-keeping system." },
      why: "Records show what should be held; only a physical count shows what is held. Differences reveal theft, damage and errors, and the records are corrected.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-05", o: "d3c", type: "mc", marks: 2, diff: 3,
      stem: "Penhallow Books counted inventory on 26 December, valuing it at $30,000 at cost. Its year ends on 31 December. From 27 to 31 December it received goods costing $2,400 and sold goods for $3,000 at a gross margin of 25%. What was inventory at 31 December?",
      options: ["$30,150", "$29,400", "$30,000", "$29,850"],
      answer: 0,
      wrong: { 1: "This deducts the sales at selling price ($3,000) instead of at cost.", 2: "This treats 25% as a mark-up on cost ($3,000 / 1.25 = $2,400) instead of a margin on selling price.", 3: "The adjustments run the wrong way: for a count before the year end, receipts are added and sales deducted." },
      why: "Cost of sales = $3,000 x 75% = $2,250. Rolling forward to the year end: $30,000 + $2,400 - $2,250 = $30,150.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-06", o: "d3c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO are advantages of keeping continuous inventory records over relying on a period-end count?",
      options: ["No physical count of inventory is ever needed", "Up-to-date quantities help decide when to reorder", "The records cost less to maintain", "Shortfalls can be found by comparing counts with the records", "Cost of sales becomes a balancing figure"],
      answer: [1, 3],
      wrong: { 0: "Counts are still needed to check the records against what is held.", 2: "Recording every movement costs more, not less.", 4: "That is a feature of the period-end system; continuous records build cost of sales up sale by sale." },
      why: "Continuous records give the balance on hand at any time, useful for ordering and control, and comparing them with counts exposes theft, damage and errors.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-07", o: "d3c", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about inventory systems true or false?",
      rows: ["In a period-end system goods bought are debited to purchases", "In a continuous system the inventory account changes only at the year end", "A count taken after the year end adds back goods sold since the year end", "Losses are visible in a period-end system without continuous records"],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "A periodic system debits purchases; it is the periodic inventory account that changes only at the year end. A later count adds back goods sold since. Without records to compare, losses stay hidden in cost of sales.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-08", o: "d3c", type: "mc", marks: 2, diff: 1,
      stem: "Under a period-end count system, goods bought for resale on credit are debited to the ________ account. Which word correctly completes this sentence?",
      options: ["inventory", "cost of sales", "purchases", "trade payables"],
      answer: 2,
      wrong: { 0: "Debiting inventory is the continuous-records entry; in a periodic system the inventory account is adjusted only at the year end.", 1: "Cost of sales is built from opening inventory, purchases and closing inventory at the year end.", 3: "Trade payables are credited, as the business owes the supplier." },
      why: "In a period-end system the entry is Dr Purchases, Cr Trade payables; inventory is adjusted only once the count is valued.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-09", o: "d3c", type: "mc", marks: 2, diff: 2,
      stem: "Larkspur Cycles keeps continuous inventory records. They show 1,240 inner tubes, but a count finds 1,205. Each tube cost $8 and sells for $11. Which journal records the shortfall?",
      options: ["Dr Inventory $280, Cr Cost of sales $280", "Dr Cost of sales $385, Cr Inventory $385", "Dr Purchases $280, Cr Inventory $280", "Dr Cost of sales $280, Cr Inventory $280"],
      answer: 3,
      wrong: { 0: "Debit and credit are swapped: the inventory asset must fall.", 1: "Inventory is held at cost, so the 35 missing tubes are written off at $8, not at the $11 selling price.", 2: "A continuous system does not use a purchases account for goods held." },
      why: "35 tubes x $8 = $280 are missing. The inventory asset is reduced (credit) and the loss is charged to cost of sales (debit).",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-10", o: "d3c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about continuous inventory records. 1: Goods received are debited to the inventory account. 2: A physical count is still needed at least once a year to confirm the records. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also true: records must be checked against what is actually held.", 1: "Statement 1 is also true: continuous records debit inventory, not purchases.", 3: "Both statements are true." },
      why: "Continuous records post receipts to inventory and issues to cost of sales; counts (at the year end or rolling through the year) confirm the records.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-11", o: "d3c", type: "mc", marks: 2, diff: 1,
      stem: "Ottilie Marsh counts the stock in her craft shop once a year. She now wants to know each week which items are running low, without counting. What does she need?",
      options: ["Continuous inventory records", "A change from FIFO to weighted average", "A year-end count after the year end", "A purchases day book"],
      answer: 0,
      wrong: { 1: "The cost formula sets values, not how often quantities are known.", 2: "Moving the count date still gives a figure only once a year.", 3: "A purchases day book lists credit invoices received; it does not track goods sold." },
      why: "Continuous (perpetual) records update quantities with every receipt and sale, so balances on hand can be read at any time.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-12", o: "d3c", type: "mc", marks: 2, diff: 2,
      stem: "A business counts its inventory a week after its year end. Which adjustments give the year-end figure?",
      options: ["Add goods received in the week; deduct goods sold, at cost", "Deduct goods received in the week; add goods sold, at cost", "Deduct goods received in the week; add goods sold, at selling price", "Add both goods received and goods sold in the week, at cost"],
      answer: 1,
      wrong: { 0: "The directions are reversed: goods received after the year end were not held then, and goods sold after it were.", 2: "Inventory is valued at cost, so sales must be reduced to cost first.", 3: "Goods received after the year end were not held at the year end and must be taken out." },
      why: "At the year end the business held the goods it later sold, but not the goods it later received. Sales are converted to cost before adding them back.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-13", o: "d3c", type: "mc", marks: 2, diff: 2,
      stem: "Grenfell Stores uses a period-end system. Its trial balance, extracted before any year-end adjustments, includes an inventory balance of $9,300. What does this figure represent?",
      options: ["Closing inventory at the year end", "Purchases made in the year", "Inventory at the start of the year", "The cost of goods sold in the year"],
      answer: 2,
      wrong: { 0: "Closing inventory is only recorded once the count is valued, after the trial balance is drawn up.", 1: "Purchases have their own account in a period-end system.", 3: "Cost of sales is calculated later from opening inventory, purchases and closing inventory." },
      why: "In a periodic system the inventory account is not touched during the year, so before adjustments it still holds last year's closing (this year's opening) inventory.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-14", o: "d3c", type: "mc", marks: 2, diff: 2,
      stem: "Which of these is NOT a feature of continuous inventory records?",
      options: ["A balance on hand is available at any time", "Each issue is costed when it is made", "Cost of sales is found by a count", "Goods received are debited to inventory"],
      answer: 2,
      wrong: { 0: "Continuous records do give the balance on hand at any time.", 1: "Each issue is costed and recorded as it happens.", 3: "Receipts go straight to the inventory account." },
      why: "Finding cost of sales by difference after a count is the period-end method; continuous records build cost of sales up with every issue.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-15", o: "d3c", type: "match", marks: 2, diff: 2,
      stem: "Morvah Electrical keeps continuous inventory records. A supplier delivers goods costing $900 on credit. How does the entry affect each account?",
      rows: ["Inventory", "Trade payables", "Purchases", "Cost of sales"],
      cols: ["Debit", "Credit", "No entry"],
      answer: [0, 1, 2, 2],
      why: "Under continuous records goods received go straight into the inventory asset (debit), and the amount owed to the supplier is a payable (credit). Cost of sales changes only when goods are sold.",
      rev: ["solve", "fact"]
    },
    // d3d: FIFO, periodic and continuous weighted average
    {
      id: "d3d-01", o: "d3d", type: "num", marks: 2, diff: 2,
      stem: "Arkwright Valves uses FIFO. Its movements of one valve for May are shown below. What is the value of closing inventory at 31 May? Give your answer to the nearest $.",
      table: { caption: "Arkwright Valves: May", head: ["Date", "Movement", "Units", "Cost per unit $"], rows: [["1 May", "Opening inventory", 100, 10], ["6 May", "Bought", 300, 12], ["14 May", "Sold", 200, ""], ["20 May", "Bought", 200, 13], ["27 May", "Sold", 250, ""]] },
      answer: { value: 1950, dp: 0, unit: "$" },
      steps: [
        "Units left: 100 + 300 - 200 + 200 - 250 = 150.",
        "Sales take the oldest units: 14 May uses 100 at $10 and 100 at $12; 27 May uses 200 at $12 and 50 at $13.",
        "Left: 150 units from the 20 May batch at $13.",
        "Closing inventory = 150 x $13 = $1,950."
      ],
      why: "Under FIFO the earliest units are issued first, so closing inventory consists of the most recent purchases at their cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-02", o: "d3d", type: "mc", marks: 2, diff: 2,
      stem: "Beaumont Paints uses the periodic weighted average cost method. What is the value of its closing inventory at 30 September?",
      table: { caption: "Beaumont Paints: September", head: ["Date", "Movement", "Units", "Cost per unit $"], rows: [["1 Sep", "Opening inventory", 120, 15], ["8 Sep", "Bought", 180, 17], ["16 Sep", "Sold", 200, ""], ["25 Sep", "Bought", 100, 18]] },
      options: ["$3,500", "$3,420", "$3,471", "$3,330"],
      answer: 3,
      wrong: { 0: "This is the FIFO value: the 200 units left at the latest costs.", 1: "This is the continuous weighted average, recalculated after each purchase.", 2: "This averages the purchases only, leaving out opening inventory." },
      why: "Total cost $1,800 + $3,060 + $1,800 = $6,660 for 400 units: $16.65 a unit. 200 units left x $16.65 = $3,330.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-03", o: "d3d", type: "num", marks: 2, diff: 3,
      stem: "Cardew Electronics uses the continuous weighted average cost method. What is the value of closing inventory at 31 July? Give your answer to the nearest $.",
      table: { caption: "Cardew Electronics: July", head: ["Date", "Movement", "Units", "Cost per unit $"], rows: [["1 Jul", "Opening inventory", 150, 40], ["5 Jul", "Bought", 250, 36], ["11 Jul", "Sold", 300, ""], ["19 Jul", "Bought", 200, 33], ["28 Jul", "Sold", 100, ""]] },
      answer: { value: 6900, dp: 0, unit: "$" },
      steps: [
        "5 Jul: $6,000 + $9,000 = $15,000 for 400 units: $37.50 a unit.",
        "11 Jul: 300 x $37.50 = $11,250 issued, leaving 100 units worth $3,750.",
        "19 Jul: $3,750 + $6,600 = $10,350 for 300 units: $34.50 a unit.",
        "28 Jul: 100 x $34.50 = $3,450 issued, leaving 200 units worth $6,900."
      ],
      why: "Continuous AVCO works out a new average after each receipt and costs each issue at the average on that date.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-04", o: "d3d", type: "mc", marks: 2, diff: 3,
      stem: "Dunmore Glass uses FIFO. What is its cost of sales for April?",
      table: { caption: "Dunmore Glass: April", head: ["Date", "Movement", "Units", "Cost per unit $"], rows: [["1 Apr", "Opening inventory", 200, 9], ["7 Apr", "Bought", 300, 8], ["15 Apr", "Sold", 400, ""], ["22 Apr", "Bought", 400, 7.5], ["29 Apr", "Sold", 200, ""]] },
      options: ["$4,950", "$4,800", "$4,896", "$2,250"],
      answer: 0,
      wrong: { 1: "This uses the periodic weighted average ($8.00 a unit) for the 600 units sold.", 2: "This is the continuous weighted average cost of sales.", 3: "This is the FIFO value of closing inventory, not cost of sales." },
      why: "15 Apr: 200 at $9 + 200 at $8 = $3,400. 29 Apr: 100 at $8 + 100 at $7.50 = $1,550. Cost of sales = $4,950 (total cost $7,200 less closing $2,250).",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-05", o: "d3d", type: "mc", marks: 2, diff: 1,
      stem: "What does the FIFO method assume?",
      options: ["The goods bought most recently are sold first", "The goods bought earliest are sold first", "All goods sold cost the average for the period", "Each item is valued at its own actual cost"],
      answer: 1,
      wrong: { 0: "That is LIFO, which IAS 2 does not permit.", 2: "That describes the periodic weighted average method.", 3: "That is specific identification, for items not ordinarily interchangeable." },
      why: "First in, first out: issues come from the oldest batches, so closing inventory is valued at the most recent costs.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-06", o: "d3d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about the continuous weighted average cost method are correct?",
      options: ["The average is recalculated after each receipt of goods", "The average is recalculated after each sale", "Issues are costed at the average at the date of issue", "One average is used for the whole period", "Closing inventory is valued at the latest purchase price"],
      answer: [0, 2],
      wrong: { 1: "Issues leave at the current average and do not change it; only receipts do.", 3: "One average per period is the periodic method.", 4: "Valuing at the latest prices is closer to FIFO." },
      why: "Continuous AVCO keeps a running average: each receipt changes it, and each issue is taken out at the average then in force.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-07", o: "d3d", type: "match", marks: 2, diff: 2,
      stem: "Which cost formula does each description match?",
      rows: ["Closing inventory is valued at the latest purchase costs", "One average cost per unit is calculated for the whole period", "A new average is worked out after every delivery", "A one-off commissioned painting held for sale"],
      cols: ["FIFO", "Periodic weighted average", "Continuous weighted average", "Specific identification"],
      answer: [0, 1, 2, 3],
      why: "FIFO leaves the newest costs in inventory; periodic AVCO uses one period average; continuous AVCO updates after each receipt; items that are not interchangeable use their own cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-08", o: "d3d", type: "mc", marks: 2, diff: 2,
      stem: "Under the periodic weighted average method, the average cost per unit is calculated ________. Which words correctly complete this sentence?",
      options: ["after every purchase, from the goods held at that time", "once a period, from opening inventory plus purchases", "once for the period, from purchases only", "after every sale, from the goods left"],
      answer: 1,
      wrong: { 0: "Recalculating after each purchase is the continuous method.", 2: "Opening inventory must be included in the average.", 3: "Sales never change the average cost." },
      why: "Periodic AVCO divides the total cost of opening inventory and all the period's purchases by the total units, giving one average for every unit.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-09", o: "d3d", type: "num", marks: 2, diff: 2,
      stem: "Elphick Supplies uses the periodic weighted average cost method. What is the average cost per unit for August? Give your answer to two decimal places.",
      table: { caption: "Elphick Supplies: August", head: ["Date", "Movement", "Units", "Cost per unit $"], rows: [["1 Aug", "Opening inventory", 80, 30], ["9 Aug", "Bought", 120, 32], ["17 Aug", "Sold", 150, ""], ["24 Aug", "Bought", 100, 35], ["30 Aug", "Sold", 50, ""]] },
      answer: { value: 32.47, dp: 2, unit: "$" },
      steps: [
        "Total cost: 80 x $30 + 120 x $32 + 100 x $35 = $2,400 + $3,840 + $3,500 = $9,740.",
        "Total units: 80 + 120 + 100 = 300.",
        "Average: $9,740 / 300 = $32.4667, or $32.47 to two decimal places."
      ],
      why: "The periodic average weights each cost by its units and includes opening inventory. Sales are ignored in the calculation.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-10", o: "d3d", type: "mc", marks: 2, diff: 2,
      stem: "Fairbank Seeds uses the continuous weighted average cost method. It held 500 bags at $2.00, bought 500 at $2.40 on 3 October and sold 600 on 10 October. It then bought 600 at $2.60 on 18 October. What cost is charged for the 600 bags sold on 10 October?",
      options: ["$1,240", "$1,410", "$1,320", "$1,440"],
      answer: 2,
      wrong: { 0: "This is the FIFO cost: 500 at $2.00 and 100 at $2.40.", 1: "This uses the period average including the 18 October purchase, which had not happened yet.", 3: "This uses the latest purchase price of $2.40." },
      why: "After 3 October: ($1,000 + $1,200) / 1,000 = $2.20 a bag. The 600 bags sold are costed at $2.20: $1,320.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-11", o: "d3d", type: "mc", marks: 2, diff: 1,
      stem: "Which of these is NOT a cost formula allowed by IAS 2 for interchangeable items?",
      options: ["First in, first out", "Weighted average cost", "Last in, first out", "Continuous weighted average"],
      answer: 2,
      wrong: { 0: "FIFO is allowed by IAS 2.", 1: "Weighted average cost is allowed by IAS 2.", 3: "A continuous weighted average is one way of applying the allowed weighted average formula." },
      why: "IAS 2 permits FIFO and weighted average cost for interchangeable items; LIFO is not allowed.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-12", o: "d3d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: IAS 2 allows inventory to be valued using LIFO. 2: Under FIFO, closing inventory reflects the most recent purchase prices. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false: LIFO is not allowed, and statement 2 is true.", 2: "Statement 1 is false: IAS 2 does not permit LIFO.", 3: "Statement 2 is true: FIFO issues the oldest goods first." },
      why: "IAS 2 permits FIFO and weighted average only. Under FIFO the oldest goods are issued first, so those left are valued at the latest costs.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-13", o: "d3d", type: "mc", marks: 2, diff: 2,
      stem: "Gilchrist Feeds uses FIFO. In June it held 400 sacks at $8, bought 600 at $7, sold 700, bought 500 at $6 and sold 300. What is closing inventory at 30 June?",
      options: ["$3,467", "$4,000", "$3,000", "$3,500"],
      answer: 2,
      wrong: { 0: "This is the periodic weighted average: 500 x $6.9333.", 1: "This values the 500 sacks at the opening cost of $8, as if the newest goods were sold first.", 3: "This values the 500 sacks at $7, the price of the first purchase, not the latest cost of $6." },
      why: "The 1,000 sacks sold come from the oldest batches (400 at $8, 600 at $7), so the 500 left are the last batch at $6: $3,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-14", o: "d3d", type: "mc", marks: 2, diff: 3,
      stem: "Harcourt Brushes uses the continuous weighted average cost method. What is closing inventory at 30 November, to the nearest $?",
      table: { caption: "Harcourt Brushes: November", head: ["Date", "Movement", "Units", "Cost per unit $"], rows: [["1 Nov", "Opening inventory", 300, 3], ["9 Nov", "Bought", 200, 4], ["17 Nov", "Sold", 400, ""], ["24 Nov", "Bought", 500, 3.6], ["30 Nov", "Sold", 250, ""]] },
      options: ["$1,225", "$1,260", "$1,190", "$1,248"],
      answer: 3,
      wrong: { 0: "This is the periodic weighted average: 350 x $3.50.", 1: "This is FIFO: 350 units from the last batch at $3.60.", 2: "This values the 350 units at $3.40, the average before the 24 November purchase, which should have updated it." },
      why: "9 Nov: $1,700 / 500 = $3.40; the 17 Nov issue leaves 100 units worth $340. 24 Nov: $2,140 / 600 = $3.5667; the 30 Nov issue leaves 350 units worth $1,248.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-15", o: "d3d", type: "num", marks: 2, diff: 3,
      stem: "Ivybridge Fabrics uses FIFO. It held 50 rolls at $20 on 1 March, bought 150 at $24 on 6 March, sold 120 on 12 March, bought 100 at $25 on 19 March and sold 80 on 26 March. What is cost of sales for March? Give your answer to the nearest $.",
      answer: { value: 4600, dp: 0, unit: "$" },
      steps: [
        "12 March: 50 at $20 + 70 at $24 = $1,000 + $1,680 = $2,680.",
        "26 March: 80 at $24 = $1,920 (80 rolls of the 6 March batch were left).",
        "Cost of sales = $2,680 + $1,920 = $4,600.",
        "Check: total cost $1,000 + $3,600 + $2,500 = $7,100, less closing 100 at $25 = $2,500, gives $4,600."
      ],
      why: "FIFO issues the oldest rolls first. Cost of sales is also goods available for sale less closing inventory.",
      rev: ["solve", "fact"]
    },
    // d3e: effect of the method on profit and assets
    {
      id: "d3e-01", o: "d3e", type: "mc", marks: 2, diff: 1,
      stem: "Prices of Jarrow Fittings' goods rose steadily during the year. Compared with weighted average cost, what does FIFO give?",
      options: ["Lower closing inventory and lower profit", "Higher closing inventory and lower profit", "Lower closing inventory and higher profit", "Higher closing inventory and higher profit"],
      answer: 3,
      wrong: { 0: "This is the result when prices are falling.", 1: "Higher closing inventory lowers cost of sales, so profit rises, not falls.", 2: "With rising prices FIFO leaves the newer, dearer goods in inventory." },
      why: "FIFO values closing inventory at the latest, higher costs and charges older, cheaper costs to cost of sales, so inventory and profit are both higher.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3e-02", o: "d3e", type: "num", marks: 2, diff: 3,
      stem: "Kilburn Optics had the movements below in its first month of trading. By how much is gross profit under FIFO higher than under the periodic weighted average method? Give your answer to the nearest $.",
      table: { caption: "Kilburn Optics: first month", head: ["Date", "Movement", "Units", "Cost per unit $"], rows: [["1st", "Opening inventory", 60, 50], ["4th", "Bought", 140, 55], ["12th", "Sold", 150, ""], ["20th", "Bought", 100, 58], ["27th", "Sold", 70, ""]] },
      answer: { value: 240, dp: 0, unit: "$" },
      steps: [
        "Units left: 60 + 140 + 100 - 150 - 70 = 80.",
        "FIFO closing: 80 units from the 20th batch at $58 = $4,640.",
        "Periodic average: ($3,000 + $7,700 + $5,800) / 300 = $16,500 / 300 = $55.00; closing 80 x $55 = $4,400.",
        "Sales and goods available are the same, so the profit gap equals the closing inventory gap: $4,640 - $4,400 = $240."
      ],
      why: "Revenue and total cost are identical under both methods; only the split between cost of sales and closing inventory differs, so profit differs by the difference in closing inventory.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3e-03", o: "d3e", type: "mc", marks: 2, diff: 2,
      stem: "Lavington Pharmacy's closing inventory was overstated by $3,000. What is the effect on this year's financial statements?",
      options: ["Profit overstated by $3,000; current assets overstated by $3,000", "Profit understated by $3,000; current assets overstated by $3,000", "Profit overstated by $3,000; current assets understated by $3,000", "Profit unaffected; current assets overstated by $3,000"],
      answer: 0,
      wrong: { 1: "Higher closing inventory reduces cost of sales, so profit is overstated, not understated.", 2: "Inventory is a current asset, so overstating it overstates current assets.", 3: "Closing inventory is deducted in cost of sales, so profit is affected." },
      why: "Too high a closing inventory lowers cost of sales by $3,000, overstating profit by $3,000, and the inventory asset is overstated by the same amount.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3e-04", o: "d3e", type: "match", marks: 2, diff: 2,
      stem: "Prices rose during Moreton Paper's year. For each item, which method gives the higher figure, or is it the same under both?",
      rows: ["Gross profit for the year", "Inventory in the statement of financial position", "Cash at bank", "Cost of sales for the year"],
      cols: ["Higher under FIFO", "Higher under AVCO", "Same under both"],
      answer: [0, 0, 2, 1],
      why: "With rising prices FIFO leaves newer, dearer costs in inventory, so cost of sales is lower (AVCO's is higher) and profit higher. The cash paid to suppliers is the same either way.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3e-05", o: "d3e", type: "mc", marks: 2, diff: 2,
      stem: "The cost of the components Northam Robotics buys fell throughout the year. Which method gives the higher gross profit?",
      options: ["FIFO, because it charges the newest, cheapest costs to cost of sales", "AVCO, because FIFO leaves the cheapest goods in inventory", "FIFO, because it always values inventory at the highest prices", "Neither: profit is the same under every method"],
      answer: 1,
      wrong: { 0: "FIFO charges the oldest costs to cost of sales, not the newest.", 2: "FIFO values inventory at the latest prices, which are the lowest when prices fall.", 3: "Profit for a period differs; only the total once all inventory is sold is the same." },
      why: "With falling prices FIFO leaves the latest, cheaper costs in closing inventory and charges older, dearer costs to cost of sales, so AVCO gives the higher profit.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3e-06", o: "d3e", type: "num", marks: 2, diff: 3,
      stem: "Oakhurst Bakery's draft profit is $42,000. Closing inventory was valued at $15,600, but it includes goods costing $1,800 whose NRV is $1,100, and it leaves out goods costing $900 that were held at the year end. What is the corrected profit? Give your answer to the nearest $.",
      answer: { value: 42200, dp: 0, unit: "$" },
      steps: [
        "Write-down of the damaged goods: $1,800 - $1,100 = $700, reducing profit.",
        "Goods left out raise closing inventory by $900, increasing profit.",
        "Corrected profit = $42,000 - $700 + $900 = $42,200."
      ],
      why: "Each change in closing inventory changes profit by the same amount: a write-down lowers it and omitted goods raise it.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3e-07", o: "d3e", type: "mc", marks: 2, diff: 3,
      stem: "Pemberton Toys' opening inventory for this year was understated by $1,200 (last year's closing count missed some goods). Closing inventory this year is correct. What is the effect on this year's profit?",
      options: ["Overstated by $1,200", "Understated by $1,200", "No effect", "Overstated by $2,400"],
      answer: 0,
      wrong: { 1: "Opening inventory is added in cost of sales; too low a figure lowers cost of sales and raises profit.", 2: "Opening inventory feeds cost of sales, so this year's profit is affected.", 3: "Only opening inventory is wrong, so the error counts once." },
      why: "Understated opening inventory understates cost of sales by $1,200, so this year's profit is overstated by $1,200 (last year's was understated by the same amount).",
      rev: ["solve", "fact"]
    },
    {
      id: "d3e-08", o: "d3e", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about the choice of inventory valuation method true or false?",
      rows: ["Once all inventory has been sold, total profit over the years is the same under FIFO and AVCO", "A business may switch method each year to report the higher profit", "The method chosen changes the cash the business pays to suppliers", "With all other figures unchanged, a higher closing inventory gives a higher gross profit"],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "The method only moves cost between periods, so once all goods are sold the totals agree. Consistency forbids switching to raise profit. Cash paid is unaffected. Closing inventory is deducted in cost of sales, so a higher figure raises profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3e-09", o: "d3e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about a period of rising prices. 1: FIFO gives a lower cost of sales than weighted average cost. 2: FIFO gives a higher figure for net assets than weighted average cost. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also true: higher inventory means higher net assets.", 1: "Statement 1 is also true: FIFO charges older, cheaper costs to cost of sales.", 3: "Both statements are true while prices rise." },
      why: "With rising prices FIFO charges older, cheaper costs to cost of sales and leaves newer, dearer costs in inventory, raising both profit and net assets.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3e-10", o: "d3e", type: "mc", marks: 2, diff: 1,
      stem: "In a period of rising prices, FIFO gives a ________ closing inventory and a ________ gross profit than weighted average cost. Which words correctly complete this sentence?",
      options: ["lower; higher", "higher; lower", "higher; higher", "lower; lower"],
      answer: 2,
      wrong: { 0: "FIFO leaves the newest, dearer goods in inventory, so inventory is higher.", 1: "A higher closing inventory lowers cost of sales, so profit is higher, not lower.", 3: "This is the result when prices are falling." },
      why: "FIFO values closing inventory at the latest (higher) prices, so cost of sales is lower and gross profit higher.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3e-11", o: "d3e", type: "mc", marks: 2, diff: 2,
      stem: "Marguerite Ilsley has always used weighted average cost. Prices are rising and she plans to switch to FIFO this year only, to show a higher profit to her bank, then switch back. Which concept does this break?",
      options: ["Going concern", "Consistency", "Accruals", "Business entity"],
      answer: 1,
      wrong: { 0: "Going concern assumes the business will continue; it says nothing about changing methods.", 2: "Accruals matches income and costs to periods; it does not stop a change of method.", 3: "Business entity separates the owner from the business; it is not the issue here." },
      why: "Consistency requires the same methods from year to year so results are comparable. A change is made only to give more reliable and relevant information.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3e-12", o: "d3e", type: "mc", marks: 2, diff: 3,
      stem: "Rookwood Garden Tools sold 400 units at $40 each in a month and uses the continuous weighted average method. What is its gross profit for the month?",
      table: { caption: "Rookwood Garden Tools: the month", head: ["Date", "Movement", "Units", "Cost per unit $"], rows: [["1st", "Opening inventory", 100, 20], ["5th", "Bought", 300, 22], ["13th", "Sold", 250, ""], ["21st", "Bought", 200, 25], ["28th", "Sold", 150, ""]] },
      options: ["$7,100", "$7,400", "$6,933", "$4,400"],
      answer: 0,
      wrong: { 1: "This uses FIFO cost of sales ($8,600).", 2: "This uses the periodic weighted average cost of sales ($9,067).", 3: "This deducts purchases ($11,600) from sales and ignores inventory." },
      why: "5th: $8,600 / 400 = $21.50; 250 sold cost $5,375. 21st: ($3,225 + $5,000) / 350 = $23.50; 150 sold cost $3,525. Cost of sales $8,900; gross profit $16,000 - $8,900 = $7,100.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3e-13", o: "d3e", type: "mr", marks: 2, diff: 2,
      stem: "Closing inventory at Selsey Marine was overstated. Which TWO of these are overstated as a result?",
      options: ["Cost of sales for the year", "Gross profit for the year", "Next year's profit", "Current assets at the year end", "Cash at bank at the year end"],
      answer: [1, 3],
      wrong: { 0: "Closing inventory is deducted in cost of sales, so cost of sales is understated.", 2: "Next year's opening inventory is too high, so next year's profit is understated.", 4: "Inventory valuation does not affect cash." },
      why: "An overstated closing inventory understates cost of sales, overstating gross profit, and overstates the inventory included in current assets.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3e-14", o: "d3e", type: "mc", marks: 2, diff: 1,
      stem: "Which of these is NOT affected by the choice between FIFO and weighted average cost?",
      options: ["Cost of sales", "Closing inventory", "Gross profit", "Cash paid to suppliers"],
      answer: 3,
      wrong: { 0: "Cost of sales depends on which costs are treated as sold.", 1: "Closing inventory depends on which costs are treated as left.", 2: "Gross profit changes with cost of sales." },
      why: "The method decides how the cost of goods is split between cost of sales and inventory. The amount actually paid to suppliers is the same.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3e-15", o: "d3e", type: "mc", marks: 2, diff: 2,
      stem: "Tidewell Ltd's closing inventory is $1,500 higher under FIFO than under weighted average cost. If it uses FIFO, what is the effect compared with AVCO?",
      options: ["Net assets and retained earnings both $1,500 higher", "Net assets $1,500 higher; retained earnings unchanged", "Net assets unchanged; retained earnings $1,500 higher", "Net assets $1,500 lower; retained earnings $1,500 higher"],
      answer: 0,
      wrong: { 1: "Higher profit flows into retained earnings, so equity rises too.", 2: "Higher inventory is a higher asset, so net assets rise.", 3: "Higher inventory raises net assets; it cannot lower them." },
      why: "Higher closing inventory raises current assets (net assets) by $1,500 and lowers cost of sales, raising profit and so retained earnings by $1,500; the statement still balances.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-16", o: "d3b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following costs are included in the cost of inventory of a manufacturer under IAS 2 Inventories?",
      options: [
        "Carriage inwards on raw materials",
        "Salaries of the sales team",
        "Wages of the staff who make the products",
        "Storage of finished goods awaiting sale"
      ],
      answer: [0,2],
      wrong: { 1: "Selling costs are excluded from the cost of inventory and charged as expenses.", 3: "Storage of finished goods is excluded unless it is needed in the production process." },
      why: "Cost includes the purchase price with carriage inwards, and the costs of conversion, such as direct labour, needed to bring inventory to its present location and condition.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-17", o: "d3b", type: "match", marks: 2, diff: 2,
      stem: "Lantern Furniture Ltd makes tables. Is each of these costs included in the cost of its inventory under IAS 2?",
      rows: [
        "Commission paid to its sales agents",
        "Storing finished tables until they are sold",
        "Timber wasted through an abnormal machine fault",
        "Head office administration not related to production"
      ],
      cols: ["Yes","No"],
      answer: [1,1,1,1],
      why: "None is included. IAS 2 excludes selling costs, storage not needed in the production process, abnormal wastage and administrative overheads that do not help bring inventory to its present location and condition.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: []
};
