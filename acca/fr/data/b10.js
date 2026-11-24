// ACCA FR part B10: Revenue (IFRS 15). Original content (see acca/tools/FORMAT.md).
(window.ACCA_FR_DATA = window.ACCA_FR_DATA || {}).b10 = {
  lessons: {
    b10a: {
      cap: "The five steps",
      tldr: "IFRS 15: identify the contract and its obligations, set the price, share it by standalone prices, recognise as each is satisfied.",
      icon: "layers",
      points: [
        { h: "1 The contract", t: "An agreement, written, oral or implied, that is **approved**, sets out each party's rights and the **payment terms**, has commercial substance, and whose payment is **probable** to be collected." },
        { h: "2 Obligations", t: "Each promise to transfer a **distinct** good or service is a performance obligation: the customer can benefit from it on its own and it is separate from the other promises." },
        { h: "3 The price", t: "What the entity expects to be entitled to, **excluding** amounts collected for others such as sales tax. Discount for a **significant financing component**; non-cash consideration at fair value." },
        { h: "Variable consideration", t: "Estimate it by the **expected value** or the **most likely amount**, and include it only so far as it is **highly probable** that a significant reversal will not occur." },
        { h: "4 Allocate", t: "Share the price between the obligations in proportion to their **standalone selling prices**, so a bundle discount falls on every part." },
        { h: "5 Recognise", t: "Recognise revenue when, or as, each obligation is satisfied: when **control** passes, the customer can direct the use of the asset and obtain its remaining benefits." },
        { h: "Deferred payment", t: "Payment due more than a year after delivery is discounted: revenue at **present value**, with the unwinding of the discount as **finance income** over time." }
      ],
      visual: {
        kind: "flow", title: "IFRS 15 in five steps",
        steps: [
          { h: "Identify the contract", t: "Approved, rights and terms clear, payment probable" },
          { h: "Find the obligations", t: "Each distinct good or service" },
          { h: "Set the price", t: "Variable, financing, non-cash, net of sales tax" },
          { h: "Allocate the price", t: "By relative standalone selling prices" },
          { h: "Recognise revenue", t: "When or as control passes" }
        ]
      },
      terms: [
        { t: "Performance obligation", d: "A promise in a contract to transfer a distinct good or service, or a series of them, to the customer." },
        { t: "Transaction price", d: "The consideration the entity expects to be entitled to for transferring the promised goods or services, excluding amounts collected for third parties." },
        { t: "Standalone selling price", d: "The price at which the entity would sell a promised good or service separately to a customer." },
        { t: "Variable consideration", d: "Part of the price that depends on future events, such as bonuses, rebates, discounts or penalties." },
        { t: "Control", d: "The ability to direct the use of an asset and obtain substantially all of its remaining benefits." }
      ],
      example: {
        scenario: "On 1 September 20X5 Merrow Co sells equipment with 12 months of maintenance for $120,000. Sold separately, the equipment is $105,000 and the maintenance $45,000. The equipment is delivered on 1 September and maintenance runs from that date. The year ends on 31 December.",
        steps: [
          "Contract: approved, terms clear, payment probable.",
          "Obligations: the equipment and the maintenance, each distinct.",
          "Price: $120,000, a $30,000 discount on standalone prices of $150,000.",
          "Allocate: equipment $120,000 x 105/150 = $84,000; maintenance $120,000 x 45/150 = $36,000.",
          "Recognise: equipment at delivery, $84,000; maintenance over time, $36,000 x 4/12 = $12,000.",
          "Revenue for 20X5 = $84,000 + $12,000 = $96,000; the other $24,000 is a contract liability if paid."
        ],
        answer: "Merrow recognises $96,000 of revenue in 20X5 and $24,000 in 20X6."
      },
      traps: [
        { wrong: "A contract must be in writing.", right: "It can be written, oral or implied by business practice." },
        { wrong: "Sales tax is part of revenue.", right: "Amounts collected for third parties are excluded from the price." },
        { wrong: "A bundle discount goes on the cheapest item.", right: "It is allocated over all obligations by standalone selling prices." },
        { wrong: "Include every expected bonus.", right: "Variable consideration is constrained: only what is highly probable not to reverse." }
      ],
      check: {
        q: "In IFRS 15, how is the transaction price shared between performance obligations?",
        options: ["Equally between them", "In proportion to their standalone selling prices", "In proportion to their costs"],
        answer: 1,
        why: "Step 4 allocates the price by relative standalone selling prices."
      }
    },
    b10b: {
      cap: "Over time or not",
      tldr: "An obligation is satisfied over time if one of three tests is met; otherwise at a point in time. Progress uses an output or input method.",
      icon: "growth",
      points: [
        { h: "Test 1", t: "The customer **receives and consumes** the benefit as the entity performs, as with cleaning, payroll or transport services." },
        { h: "Test 2", t: "The entity's work **creates or enhances an asset the customer controls** as it is built, such as a building on the customer's land." },
        { h: "Test 3", t: "The asset has **no alternative use** to the entity, and the entity has an **enforceable right to payment** for the work done to date." },
        { h: "Otherwise a point in time", t: "Look for when control passes: a present **right to payment**, **legal title**, **physical possession**, the significant risks and rewards, and **acceptance** by the customer." },
        { h: "Measuring progress", t: "**Output** methods use value to the customer: surveys of work done, milestones, work certified. **Input** methods use effort: costs incurred, hours worked, compared with the total." },
        { h: "Cumulative approach", t: "Revenue to date = progress x total price; this year's revenue is that less revenue recognised in earlier years. Remeasure progress at each reporting date." },
        { h: "Unclear outcome", t: "If progress cannot be measured reasonably but costs will be recovered, recognise revenue only **to the extent of costs incurred**: no profit yet." },
        { h: "Expected loss", t: "If the whole contract is expected to make a loss, recognise **the whole loss at once**, however far the work has gone." }
      ],
      visual: {
        kind: "flow", title: "Over time or at a point in time?",
        steps: [
          { h: "Consumed as performed?", t: "Yes: over time" },
          { h: "Customer controls the work?", t: "Yes: over time" },
          { h: "No other use, right to pay?", t: "Yes: over time" },
          { h: "None met", t: "Point in time, when control passes" }
        ]
      },
      terms: [
        { t: "Satisfied over time", d: "A performance obligation whose revenue is recognised as the work progresses, because one of the three IFRS 15 tests is met." },
        { t: "Satisfied at a point in time", d: "A performance obligation whose revenue is recognised when control passes to the customer." },
        { t: "Output method", d: "Measuring progress by the value transferred to the customer, such as work certified or milestones reached." },
        { t: "Input method", d: "Measuring progress by the entity's efforts, such as costs incurred or hours worked against the total expected." },
        { t: "Enforceable right to payment", d: "A right, under the contract or law, to be paid for work done to date if the customer ends the contract." }
      ],
      example: {
        scenario: "Hesket Co is building a road for a council, on council land, for $8,000,000. Progress is measured by costs. At 31 December 20X4 costs were $1,500,000 of an expected $6,000,000. At 31 December 20X5 costs were $3,900,000 of an expected $6,500,000.",
        steps: [
          "The council controls the road as it is built: satisfied over time.",
          "Progress at 20X4: $1,500,000 / $6,000,000 = 25%; revenue $2,000,000.",
          "Progress at 20X5: $3,900,000 / $6,500,000 = 60%; revenue to date $4,800,000.",
          "Revenue for 20X5 = $4,800,000 - $2,000,000 = $2,800,000.",
          "Profit to date = 60% x ($8,000,000 - $6,500,000) = $900,000; 20X4 had 25% x $2,000,000 = $500,000, so 20X5 has $400,000."
        ],
        answer: "Hesket recognises revenue of $2,800,000 and profit of $400,000 in 20X5."
      },
      traps: [
        { wrong: "A contract over a year is satisfied over time.", right: "Length is not a test; one of the three IFRS 15 tests must be met." },
        { wrong: "This year's revenue is progress x price.", right: "That is revenue to date: deduct what earlier years recognised." },
        { wrong: "Recognise a loss as the work progresses.", right: "An expected loss is recognised in full at once." },
        { wrong: "Wasted materials count as progress.", right: "Costs that do not reflect progress are left out of an input measure." }
      ],
      check: {
        q: "Which shows that an obligation is satisfied over time?",
        options: ["The contract lasts more than one year", "The customer controls the asset as it is built", "The customer has paid a deposit"],
        answer: 1,
        why: "Work that creates or enhances an asset the customer controls is one of the three over-time tests."
      }
    },
    b10c: {
      cap: "Contract costs",
      tldr: "Incremental costs of winning a contract and costs that set up future performance become an asset if recovered; others are expensed.",
      icon: "coins",
      points: [
        { h: "Costs to obtain", t: "**Incremental** costs of obtaining a contract, ones that would not have arisen without it, such as a **sales commission** on signing, are an asset if expected to be recovered." },
        { h: "Expensed anyway", t: "Costs incurred **whether or not** the contract is won, such as tender legal fees or travel to a pitch, are expensed, unless explicitly chargeable to the customer." },
        { h: "Practical expedient", t: "If the asset would be amortised over **one year or less**, the entity may expense the incremental cost when incurred." },
        { h: "Costs to fulfil", t: "Not in another standard (inventory, PPE, intangibles), they become an asset if they **relate directly** to a contract, **create resources** for future obligations, and are **expected to be recovered**." },
        { h: "Always expensed", t: "General and administrative costs not chargeable to the customer, **wasted** materials and labour, and costs relating to obligations **already satisfied**." },
        { h: "Amortise and test", t: "Amortise the asset on a systematic basis matching the **transfer of the goods or services**. Impair it if its carrying amount exceeds the remaining consideration less costs still to come." }
      ],
      visual: {
        kind: "compare", title: "Asset or expense?",
        cols: ["Cost", "Treatment"],
        rows: [
          { h: "Commission on signing", cells: ["Incremental to obtain", "Asset, amortised"] },
          { h: "Tender legal fees", cells: ["Incurred win or lose", "Expense"] },
          { h: "Set-up of systems for the contract", cells: ["Fulfils future obligations", "Asset, amortised"] },
          { h: "Head office administration", cells: ["Not chargeable", "Expense"] },
          { h: "Materials wasted", cells: ["No progress", "Expense"] }
        ]
      },
      terms: [
        { t: "Incremental costs of obtaining a contract", d: "Costs an entity would not have incurred if it had not obtained the contract, such as a sales commission." },
        { t: "Costs to fulfil a contract", d: "Costs that relate directly to a contract and generate resources used to satisfy its obligations in future." },
        { t: "Contract cost asset", d: "An asset recognised for costs of obtaining or fulfilling a contract, amortised as the goods or services transfer." }
      ],
      example: {
        scenario: "Kirkby IT Co wins a 5-year outsourcing contract, with the service delivered evenly from 1 March 20X5. It pays a $30,000 commission on signing, spends $9,000 on legal fees for its bid (payable win or lose), and $270,000 setting up systems used to deliver the service. All costs will be recovered. The year ends on 31 December.",
        steps: [
          "Commission: incremental to obtaining the contract: asset of $30,000.",
          "Legal fees: incurred whether or not the contract was won: expense $9,000.",
          "Set-up: relates directly, creates resources for future service, recoverable: asset of $270,000.",
          "Amortise over the 60 months of service: ($30,000 + $270,000) x 10/60 = $50,000 for 20X5.",
          "Contract cost assets at 31 December 20X5 = $300,000 - $50,000 = $250,000."
        ],
        answer: "20X5 expenses are $9,000 + $50,000 = $59,000; contract cost assets are $250,000."
      },
      traps: [
        { wrong: "Every cost of a bid is an asset.", right: "Only incremental costs; costs incurred win or lose are expensed." },
        { wrong: "Wasted materials are a cost to fulfil.", right: "They are expensed as incurred." },
        { wrong: "Equipment bought for a contract is a contract cost asset.", right: "It is property, plant and equipment under IAS 16." },
        { wrong: "The asset is amortised over a fixed five years.", right: "Over the transfer of the goods or services it relates to." }
      ],
      check: {
        q: "Which cost of winning a contract is capitalised under IFRS 15?",
        options: ["Travel to present the bid", "A commission payable only on signing", "Legal fees payable win or lose"],
        answer: 1,
        why: "Only costs that arise because the contract was obtained are incremental and capitalised."
      }
    },
    b10d: {
      cap: "Agents and repurchase",
      tldr: "A principal controls goods before transfer and shows gross revenue; an agent shows its fee. A repurchase deal can be a loan, not a sale.",
      icon: "handshake",
      points: [
        { h: "Principal or agent", t: "The question is whether the entity **controls** the good or service before it passes to the customer." },
        { h: "Signs of a principal", t: "It is **primarily responsible** for fulfilling the promise, bears **inventory risk** before or after transfer, and has **discretion over the price**." },
        { h: "Revenue", t: "A **principal** recognises the gross amount it is entitled to, with the cost in cost of sales. An **agent** recognises only its **fee or commission**." },
        { h: "Repurchase agreements", t: "If the seller **must** (a forward) or **may** (a call option) buy the asset back, the customer has not obtained control, so there is no sale." },
        { h: "At or above the price", t: "Repurchase at **the original price or more**: a **financing arrangement**. Keep the asset, record the cash as a **liability**, and charge the difference as interest." },
        { h: "Below the price", t: "Repurchase at **less than** the original selling price: the deal is a **lease**, accounted for under IFRS 16." }
      ],
      visual: {
        kind: "compare", title: "Who records what",
        cols: ["Revenue", "Statement of financial position"],
        rows: [
          { h: "Principal", cells: ["Gross price", "Inventory until sold"] },
          { h: "Agent", cells: ["Commission only", "No inventory; owes the principal"] },
          { h: "Repurchase at a higher price", cells: ["None; interest expense", "Asset kept, loan liability"] },
          { h: "Repurchase at a lower price", cells: ["Lease under IFRS 16", "As IFRS 16 requires"] }
        ]
      },
      terms: [
        { t: "Principal", d: "An entity that controls a good or service before it is transferred to the customer and recognises revenue gross." },
        { t: "Agent", d: "An entity that arranges for another party to provide goods or services and recognises only its fee or commission." },
        { t: "Repurchase agreement", d: "A contract to sell an asset in which the seller promises, or has an option, to buy it back." },
        { t: "Financing arrangement", d: "A deal that is in substance a loan secured on an asset: the asset stays, the cash is a liability and interest is charged." }
      ],
      example: {
        scenario: "On 1 January 20X5 Glenrock Co sells maturing whisky with a carrying amount of $2,800,000 to a bank for $4,000,000. Glenrock must buy it back on 31 December 20X6 for $4,840,000, an interest rate of 10% a year.",
        steps: [
          "Glenrock must repurchase at more than the selling price: a financing arrangement.",
          "Keep the whisky in inventory at $2,800,000; no revenue.",
          "Record the $4,000,000 received as a loan liability.",
          "Finance cost for 20X5 = 10% x $4,000,000 = $400,000; liability $4,400,000.",
          "Finance cost for 20X6 = 10% x $4,400,000 = $440,000; liability $4,840,000, then repaid."
        ],
        answer: "No sale: a liability of $4,400,000 at 31 December 20X5 and a finance cost of $400,000 in 20X5."
      },
      traps: [
        { wrong: "Cash collected from the customer is revenue.", right: "An agent's revenue is only its commission, whatever cash it handles." },
        { wrong: "A sale to a bank is always a sale.", right: "An obligation to buy back at a higher price makes it a loan." },
        { wrong: "Repurchase below the price is a financing deal.", right: "Below the original price it is a lease." },
        { wrong: "Show the repurchase premium as a loss on sale.", right: "It is interest, charged over the period of the arrangement." }
      ],
      check: {
        q: "What revenue does an agent recognise?",
        options: ["The gross price the customer pays", "Its fee or commission", "Nothing until the principal pays it"],
        answer: 1,
        why: "An agent does not control the goods, so its revenue is the net amount it keeps."
      }
    },
    b10e: {
      cap: "Bill-and-hold",
      tldr: "Bill-and-hold is a sale once the customer controls goods the seller holds; a consignor keeps control until the dealer sells.",
      icon: "lock",
      points: [
        { h: "Bill-and-hold", t: "The entity bills the customer but keeps the goods. Revenue is recognised only when the **customer has obtained control**, though the goods are not yet delivered." },
        { h: "All four must hold", t: "A **substantive reason** (the customer asked), the goods **identified** as the customer's, **ready** for physical transfer, and the entity **cannot use or redirect** them." },
        { h: "Custody", t: "If those hold, storing the goods may be a **separate obligation** for custody, with part of the price allocated to it over the storage period." },
        { h: "Consignment", t: "Goods sent to a dealer who sells them on. If the **supplier keeps control**, there is no sale on delivery: revenue arises when the dealer sells to the end customer." },
        { h: "Signs of consignment", t: "The supplier controls the goods until a set event, can **require their return** or send them to another dealer, and the dealer has **no unconditional obligation to pay**." },
        { h: "In the accounts", t: "Unsold consignment goods stay in the **supplier's inventory** at cost. The dealer does not recognise them, and earns a commission if it acts as agent." }
      ],
      visual: {
        kind: "compare", title: "Who controls the goods?",
        cols: ["Goods held by", "Revenue when"],
        rows: [
          { h: "Bill-and-hold, tests met", cells: ["Seller, for the customer", "Customer obtains control"] },
          { h: "Bill-and-hold, goods can be redirected", cells: ["Seller, still its own", "On delivery"] },
          { h: "Consignment", cells: ["Dealer, for the supplier", "Dealer sells to end customer"] },
          { h: "Dealer must pay on delivery", cells: ["Dealer, as owner", "On delivery to the dealer"] }
        ]
      },
      terms: [
        { t: "Bill-and-hold arrangement", d: "A contract under which an entity bills a customer for a product but keeps physical possession until a later date." },
        { t: "Consignment arrangement", d: "An arrangement in which goods are delivered to a dealer who sells them on, while the supplier keeps control until then." },
        { t: "Consignor", d: "The supplier that sends goods on consignment and keeps control of them until they are sold on." },
        { t: "Consignee", d: "The dealer that holds and sells goods on consignment for the supplier." }
      ],
      example: {
        scenario: "Penrith Mills Co sends cloth with a cost of $320,000 to a dealer on consignment. The dealer sells it at prices Penrith sets, pays Penrith $480,000 for the full quantity only as it sells it, and can return unsold cloth. By the year end the dealer has sold 75% of it.",
        steps: [
          "Penrith keeps control: it sets prices and the dealer can return goods and need not pay until it sells.",
          "Revenue only on the dealer's sales: 75% x $480,000 = $360,000.",
          "Cost of sales: 75% x $320,000 = $240,000.",
          "Unsold cloth stays in Penrith's inventory at cost: 25% x $320,000 = $80,000."
        ],
        answer: "Penrith recognises revenue of $360,000 and keeps inventory of $80,000; the dealer recognises no inventory."
      },
      traps: [
        { wrong: "Billing the customer is enough for revenue.", right: "Bill-and-hold needs all four tests: control must have passed." },
        { wrong: "Goods at a dealer are the dealer's inventory.", right: "On consignment the supplier keeps control and the inventory." },
        { wrong: "Bill-and-hold requires payment in full.", right: "Payment is not one of the tests." },
        { wrong: "Consignment revenue arises on delivery to the dealer.", right: "It arises when the dealer sells to the end customer." }
      ],
      check: {
        q: "When does a supplier recognise revenue on goods sent on consignment?",
        options: ["When the goods are sent to the dealer", "When the dealer sells them to an end customer", "When the dealer's year ends"],
        answer: 1,
        why: "The supplier keeps control until the dealer sells, so revenue arises then."
      }
    },
    b10f: {
      cap: "Contract extracts",
      tldr: "For a contract over time: revenue and cost of sales by progress, any loss at once, and a contract asset or liability against billings.",
      icon: "chart",
      points: [
        { h: "Revenue", t: "Revenue to date = progress x total price. This year's **revenue** = revenue to date less revenue recognised in earlier years." },
        { h: "Cost of sales", t: "On the input method, costs incurred to date are matched with progress. This year's **cost of sales** = cost to date less cost recognised before." },
        { h: "Profit", t: "Profit to date = progress x expected total profit. Expected total profit = price less costs to date less **estimated costs to complete**." },
        { h: "Loss-making contract", t: "If total costs exceed the price, recognise the **whole expected loss** now; cost of sales becomes revenue recognised plus the loss not yet charged." },
        { h: "Contract asset", t: "**Costs to date + profit recognised (less losses) - amounts billed**. Positive: a **contract asset**, in current assets. Negative: a **contract liability**." },
        { h: "Receivables", t: "Amounts **billed** but not yet paid are **trade receivables**: the right to payment is unconditional once billed." },
        { h: "Point in time", t: "A sale at a point in time shows revenue and cost of sales when control passes; cash received before that is a **contract liability**." }
      ],
      visual: {
        kind: "compare", title: "Contract working, step by step",
        cols: ["Working", "Goes to"],
        rows: [
          { h: "Progress x price, less earlier years", cells: ["Revenue for the year", "Profit or loss"] },
          { h: "Matching cost, less earlier years", cells: ["Cost of sales", "Profit or loss"] },
          { h: "Costs + profit - billed", cells: ["Contract asset or liability", "Financial position"] },
          { h: "Billed - cash received", cells: ["Trade receivable", "Financial position"] }
        ]
      },
      terms: [
        { t: "Contract asset", d: "An entity's right to consideration for work done that depends on something other than the passing of time, such as further performance." },
        { t: "Contract liability", d: "An entity's obligation to transfer goods or services for which it has received, or billed, consideration." },
        { t: "Trade receivable", d: "An unconditional right to consideration: only the passing of time is needed before payment is due." },
        { t: "Progress billings", d: "Amounts invoiced to the customer as the work goes on, whether or not yet paid." }
      ],
      example: {
        scenario: "Thursby Co's contract, satisfied over time with progress measured by costs, has a price of $12,000,000. At 31 December 20X5 (its first year) costs to date are $4,500,000 and further costs are estimated at $4,500,000. It has billed $5,100,000, of which $4,350,000 has been paid.",
        steps: [
          "Progress = $4,500,000 / $9,000,000 = 50%.",
          "Revenue = 50% x $12,000,000 = $6,000,000; cost of sales = $4,500,000.",
          "Profit = 50% x ($12,000,000 - $9,000,000) = $1,500,000.",
          "Contract asset = $4,500,000 + $1,500,000 - $5,100,000 = $900,000.",
          "Trade receivable = $5,100,000 - $4,350,000 = $750,000."
        ],
        answer: "Profit or loss: revenue $6,000,000, cost of sales $4,500,000. Financial position: contract asset $900,000, receivable $750,000."
      },
      traps: [
        { wrong: "The contract asset is costs to date.", right: "Add profit recognised and deduct amounts billed." },
        { wrong: "Billings are the year's revenue.", right: "Revenue follows progress, not invoices." },
        { wrong: "Billed but unpaid is a contract asset.", right: "Billed amounts are trade receivables." },
        { wrong: "Spread an expected loss over the work.", right: "The whole expected loss is recognised at once." }
      ],
      check: {
        q: "If amounts billed exceed costs to date plus profit recognised, what is shown?",
        options: ["A contract asset", "A contract liability", "A trade receivable"],
        answer: 1,
        why: "The customer has been billed for more than the work recognised: a contract liability."
      }
    }
  },
  questions: [
    // b10a: the five steps
    {
      id: "b10a-01", o: "b10a", type: "mc", marks: 2, diff: 1,
      stem: "In what order does IFRS 15 apply its five steps?",
      options: [
        "Contract, price, obligations, recognition, allocation",
        "Obligations, contract, price, allocation, recognition",
        "Contract, obligations, price, allocation, recognition",
        "Price, contract, allocation, obligations, recognition"
      ],
      answer: 2,
      wrong: { 0: "The obligations are found before the price, and allocation comes before recognition.", 1: "The contract must be identified first.", 3: "The price cannot be allocated before the obligations are known." },
      why: "IFRS 15: identify the contract, identify the performance obligations, determine the transaction price, allocate it to the obligations, and recognise revenue as each is satisfied.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10a-02", o: "b10a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are among the IFRS 15 criteria for a contract with a customer?",
      options: [
        "The contract is in writing and signed",
        "The parties have approved the contract and are committed to it",
        "The price is fixed and not variable",
        "It is probable that the entity will collect the consideration",
        "The goods have been delivered"
      ],
      answer: [1, 3],
      wrong: { 0: "A contract may be written, oral or implied by customary business practice.", 2: "Variable consideration is allowed and is estimated in step 3.", 4: "Delivery concerns step 5, not whether a contract exists." },
      why: "IFRS 15 requires approval and commitment, identifiable rights and payment terms, commercial substance, and probable collection of the consideration.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10a-03", o: "b10a", type: "num", marks: 2, diff: 2,
      stem: "Nesfield Telecom Co sells a handset with a 24-month airtime plan for a total of $1,200. Sold separately, the handset costs $600 and the plan $900. Both are distinct. What revenue is allocated to the handset? Give your answer to the nearest $.",
      answer: { value: 480, dp: 0, unit: "$" },
      steps: [
        "Total standalone selling prices = $600 + $900 = $1,500.",
        "Handset share = $1,200 x 600/1,500 = $480."
      ],
      why: "IFRS 15 allocates the transaction price to each performance obligation in proportion to its standalone selling price, so the bundle discount is shared.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10a-04", o: "b10a", type: "mc", marks: 2, diff: 2,
      stem: "Ormsby Software Co sells a licence, installation and two years of support together for $64,000. Their standalone selling prices are $50,000, $10,000 and $20,000. What revenue is allocated to the licence?",
      options: ["$50,000", "$34,000", "$21,333", "$40,000"],
      answer: 3,
      wrong: { 0: "This is the standalone price; the $16,000 bundle discount must be shared.", 1: "This puts the whole discount on the licence, as a residual.", 2: "This splits the price equally, ignoring standalone selling prices." },
      why: "Licence = $64,000 x 50,000 / 80,000 = $40,000, allocating the price by relative standalone selling prices.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10a-05", o: "b10a", type: "num", marks: 2, diff: 2,
      stem: "On 1 January 20X5 Pardoe Co delivered goods to a customer, who will pay $2,420,000 on 31 December 20X6. The appropriate discount rate is 10% a year. What revenue is recognised on 1 January 20X5? Give your answer to the nearest $.",
      answer: { value: 2000000, dp: 0, unit: "$" },
      steps: [
        "Payment is two years after delivery: a significant financing component.",
        "Present value = $2,420,000 / 1.10^2 = $2,420,000 / 1.21 = $2,000,000."
      ],
      why: "When payment is deferred beyond a year, the transaction price is the present value; the rest is finance income recognised as the discount unwinds.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10a-06", o: "b10a", type: "mc", marks: 2, diff: 2,
      stem: "Quenby Co will earn a fixed bonus of $50,000 if it finishes a project by a set date; otherwise it earns nothing extra. Which method should it use to estimate this variable consideration?",
      options: [
        "The expected value method",
        "The most likely amount method",
        "Ignore the bonus until it is received",
        "Include the full bonus at the start"
      ],
      answer: 1,
      wrong: { 0: "Expected value suits many possible outcomes or many similar contracts, not a single yes-or-no bonus.", 2: "IFRS 15 estimates variable consideration; it is not ignored until received.", 3: "The bonus is included only if highly probable not to reverse." },
      why: "With only two possible outcomes, the most likely amount best predicts the consideration, subject to the constraint that a significant reversal must be highly improbable.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10a-07", o: "b10a", type: "num", marks: 2, diff: 2,
      stem: "Rookhope Co sells parts at $100 each, with a 10% rebate on all the year's purchases if a customer buys more than 1,000 units in the year. In the first quarter one customer bought 200 units, and Rookhope considers it highly probable that the customer will exceed 1,000 units. What revenue is recognised for the quarter? Give your answer to the nearest $.",
      answer: { value: 18000, dp: 0, unit: "$" },
      steps: [
        "The rebate is expected to be earned, so the expected price is $100 x 90% = $90 a unit.",
        "Revenue = 200 x $90 = $18,000."
      ],
      why: "A volume rebate is variable consideration. Revenue reflects the amount the entity expects to be entitled to, so the expected rebate is deducted now.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10a-08", o: "b10a", type: "mc", marks: 2, diff: 1,
      stem: "Selby Retail Co sells goods for $1,200 including sales tax of $200, which it passes to the tax authority. What is the transaction price?",
      options: ["$1,000", "$1,400", "$200", "$1,200"],
      answer: 0,
      wrong: { 1: "This adds the tax again, counting it twice.", 2: "This is the tax, which is not Selby's revenue at all.", 3: "This includes the sales tax, which is collected on behalf of a third party." },
      why: "The transaction price excludes amounts collected on behalf of third parties, such as sales tax.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10a-09", o: "b10a", type: "match", marks: 2, diff: 2,
      stem: "Thurlow Appliances Co sells washing machines. Is each of the following a separate performance obligation?",
      rows: [
        "A one-year assurance warranty that the machine works as agreed",
        "A three-year extended warranty the customer can buy separately",
        "The washing machine itself",
        "Its own quality checks before the machine leaves the factory"
      ],
      cols: ["Separate performance obligation", "Not a separate performance obligation"],
      answer: [1, 0, 0, 1],
      why: "An assurance warranty only confirms the product works and is not a service sold; an extended warranty sold separately is. The machine is distinct. Internal checks transfer nothing to the customer.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10a-10", o: "b10a", type: "mc", marks: 2, diff: 1,
      stem: "Under IFRS 15, when has a customer obtained control of an asset?",
      options: [
        "When it can direct the asset's use and obtain substantially all its remaining benefits",
        "When it has signed a contract that names it as the buyer of the asset at an agreed price",
        "When the seller has issued an invoice",
        "When it has paid in full"
      ],
      answer: 0,
      wrong: { 1: "Signing creates the contract but does not transfer the asset.", 2: "An invoice may show a right to payment but is not control in itself.", 3: "Control can pass before or after payment." },
      why: "Control is the ability to direct the use of, and obtain substantially all of the remaining benefits from, the asset, including preventing others from doing so.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10a-11", o: "b10a", type: "num", marks: 2, diff: 3,
      stem: "On 1 October 20X5 Upwood Co sold equipment with 12 months of maintenance for $90,000. Standalone selling prices are $80,000 for the equipment and $20,000 for the maintenance. The equipment was delivered on 1 October and maintenance runs from that date. What revenue is recognised in the year to 31 December 20X5? Give your answer to the nearest $.",
      answer: { value: 76500, dp: 0, unit: "$" },
      steps: [
        "Allocate: equipment $90,000 x 80/100 = $72,000; maintenance $90,000 x 20/100 = $18,000.",
        "Equipment: recognised on delivery, $72,000.",
        "Maintenance: recognised over time, $18,000 x 3/12 = $4,500.",
        "Revenue = $72,000 + $4,500 = $76,500."
      ],
      why: "The price is allocated by standalone selling prices; each obligation is then recognised as it is satisfied, the equipment at a point in time and the service over time.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10a-12", o: "b10a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT one of the five steps of IFRS 15?",
      options: [
        "Identify the performance obligations",
        "Allocate the transaction price to the obligations",
        "Recognise revenue when each obligation is satisfied",
        "Estimate the costs to fulfil the contract"
      ],
      answer: 3,
      wrong: { 0: "This is step 2.", 1: "This is step 4.", 2: "This is step 5." },
      why: "The five steps are the contract, the performance obligations, the transaction price, its allocation and recognition. Costs are dealt with separately.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10a-13", o: "b10a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about IFRS 15. 1: A contract can be agreed orally. 2: Variable consideration is included only to the extent it is highly probable that a significant reversal will not occur. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: it states the constraint on variable consideration.", 1: "Statement 1 is also correct: contracts can be oral or implied.", 3: "Both statements describe IFRS 15 correctly." },
      why: "IFRS 15 accepts written, oral and implied contracts, and constrains variable consideration to amounts highly probable not to reverse.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10a-14", o: "b10a", type: "mc", marks: 2, diff: 2,
      stem: "Vardon Co supplies a customer with machinery and is paid with 10,000 shares in the customer, worth $4.50 each when the machinery is delivered. The machinery's list price is $48,000. What is the transaction price?",
      options: ["$48,000", "$45,000", "$93,000", "Nothing, as no cash is received"],
      answer: 1,
      wrong: { 0: "Non-cash consideration is measured at its fair value, not the list price of the goods.", 2: "This adds the list price and the shares, counting the consideration twice.", 3: "Non-cash consideration is still revenue." },
      why: "Non-cash consideration is measured at fair value: 10,000 x $4.50 = $45,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10a-15", o: "b10a", type: "mc", marks: 2, diff: 3,
      stem: "On 1 January 20X5 Wilby Co delivered goods to a customer, who will pay $1,815,000 on 31 December 20X6. The appropriate discount rate is 10% a year. What finance income does Wilby recognise in the year to 31 December 20X6?",
      options: ["$150,000", "$157,500", "$315,000", "$165,000"],
      answer: 3,
      wrong: { 0: "This is the finance income for 20X5; the receivable has grown since.", 1: "This spreads the $315,000 discount straight-line, but interest compounds on the growing balance.", 2: "This is the total discount over two years, not one year's income." },
      why: "Revenue and the receivable start at $1,815,000 / 1.21 = $1,500,000. The receivable is $1,500,000 x 1.10 = $1,650,000 at 31 December 20X5, so finance income for 20X6 = 10% x $1,650,000 = $165,000.",
      rev: ['solve', 'fact']
    },
    // b10b: over time or at a point in time; measuring progress
    {
      id: "b10b-01", o: "b10b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following mean a performance obligation is satisfied over time?",
      options: [
        "The contract lasts for more than one year",
        "The customer receives and consumes the benefits as the entity performs",
        "The customer has paid a large deposit",
        "The entity's work creates an asset that the customer controls as it is created",
        "The entity measures its progress using costs"
      ],
      answer: [1, 3],
      wrong: { 0: "The length of a contract is not one of the tests.", 2: "A deposit does not transfer control of anything.", 4: "The way progress is measured follows from over-time recognition; it is not a test for it." },
      why: "IFRS 15's tests are: the customer receives and consumes the benefit as the entity performs; the work creates or enhances an asset the customer controls; or the asset has no alternative use and there is a right to payment for work to date.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10b-02", o: "b10b", type: "mc", marks: 2, diff: 2,
      stem: "Wraxall Engineering Co builds a machine to a customer's unique design in its own factory. Which further condition would make the obligation satisfied over time?",
      options: [
        "The customer pays a deposit of 10% when the contract is signed",
        "The contract lasts for 18 months",
        "Wraxall uses costs incurred to measure its progress",
        "Wraxall has an enforceable right to payment for the work done to date"
      ],
      answer: 3,
      wrong: { 0: "A deposit is not a right to be paid for the work done at each point.", 1: "Contract length is not a test.", 2: "How progress is measured does not decide whether the obligation is over time." },
      why: "A machine to a unique design has no alternative use to Wraxall. With an enforceable right to payment for performance to date, the third over-time test is met.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10b-03", o: "b10b", type: "num", marks: 2, diff: 2,
      stem: "Yeadon Co measures progress on a contract satisfied over time by work certified. The price is $8,000,000. Work certified to 31 December 20X5 totals $3,000,000, and revenue of $1,200,000 was recognised in 20X4. What revenue is recognised in 20X5? Give your answer to the nearest $.",
      answer: { value: 1800000, dp: 0, unit: "$" },
      steps: [
        "Revenue to date = work certified = $3,000,000.",
        "Less revenue recognised in 20X4: $3,000,000 - $1,200,000 = $1,800,000."
      ],
      why: "Revenue is cumulative: the amount to date on the output measure, less what earlier years have already recognised.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10b-04", o: "b10b", type: "num", marks: 2, diff: 2,
      stem: "Zeals Co started a contract in 20X5 with a price of $12,000,000, satisfied over time, with progress measured by costs. At 31 December 20X5 costs to date are $3,600,000 and further costs are estimated at $5,400,000. What revenue is recognised in 20X5? Give your answer to the nearest $.",
      answer: { value: 4800000, dp: 0, unit: "$" },
      steps: [
        "Total costs = $3,600,000 + $5,400,000 = $9,000,000.",
        "Progress = $3,600,000 / $9,000,000 = 40%.",
        "Revenue = 40% x $12,000,000 = $4,800,000."
      ],
      why: "On an input method progress is costs to date as a share of total expected costs, applied to the price.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10b-05", o: "b10b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following indicate that control of goods has passed to the customer at a point in time?",
      options: [
        "The customer has formally accepted the goods",
        "The entity has incurred most of the costs of making the goods",
        "The customer has legal title to the goods",
        "The contract has been signed",
        "The customer has paid a deposit"
      ],
      answer: [0, 2],
      wrong: { 1: "The entity's costs say nothing about whether the customer controls the goods.", 3: "Signing creates the contract but transfers nothing.", 4: "A deposit can be paid long before control passes." },
      why: "IFRS 15's indicators are a present right to payment, legal title, physical possession, the significant risks and rewards of ownership, and customer acceptance.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10b-06", o: "b10b", type: "mc", marks: 2, diff: 2,
      stem: "Early in a contract satisfied over time, Abbotsley Co cannot yet measure its progress reasonably, but expects to recover the $400,000 of costs incurred. What does it recognise?",
      options: [
        "Revenue of $400,000 and cost of sales of $400,000",
        "No revenue and no cost of sales until progress can be measured",
        "Revenue for the expected profit share on the costs incurred",
        "Revenue of nil, and the $400,000 charged as a loss"
      ],
      answer: 0,
      wrong: { 1: "Costs incurred still go to cost of sales; revenue covers them because they will be recovered.", 2: "No profit can be recognised until the outcome can be measured reasonably.", 3: "The costs are expected to be recovered, so there is no loss." },
      why: "When progress cannot be measured reasonably but costs will be recovered, IFRS 15 recognises revenue only to the extent of costs incurred, so no profit arises yet.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10b-07", o: "b10b", type: "mc", marks: 2, diff: 2,
      stem: "Barlow Co's contract has a price of $5,000,000 and total expected costs of $5,600,000. At the year end it is 30% complete. What loss is recognised in the year?",
      options: ["$180,000", "$420,000", "$600,000", "Nil"],
      answer: 2,
      wrong: { 0: "This takes only 30% of the loss; an expected loss is recognised in full at once.", 1: "This is the 70% of the loss still to come, not the whole loss.", 3: "A loss is expected, so it cannot be ignored." },
      why: "The expected loss on the whole contract, $5,600,000 - $5,000,000 = $600,000, is recognised immediately, however far the work has gone.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10b-08", o: "b10b", type: "match", marks: 2, diff: 2,
      stem: "Is each obligation satisfied over time or at a point in time?",
      rows: [
        "A monthly office cleaning service",
        "A car sold from a showroom's stock",
        "An extension built on the customer's own house",
        "A custom machine with no right to payment until delivery"
      ],
      cols: ["Over time", "At a point in time"],
      answer: [0, 1, 0, 1],
      why: "Cleaning is consumed as performed and an extension on the customer's land is controlled by the customer as it is built. A standard car passes at delivery; a custom machine without a right to payment for work to date fails the third test.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10b-09", o: "b10b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is an input method of measuring progress?",
      options: [
        "Milestones reached",
        "Surveys of work performed",
        "Labour hours worked against total expected hours",
        "Units delivered to the customer"
      ],
      answer: 2,
      wrong: { 0: "Milestones measure what is delivered to the customer: an output method.", 1: "Surveys of work performed are an output method.", 3: "Units delivered are an output method." },
      why: "Input methods measure the entity's efforts, such as costs incurred or labour hours used, against the total expected; output methods measure value transferred.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10b-10", o: "b10b", type: "num", marks: 2, diff: 3,
      stem: "Cleator Co's contract, price $6,000,000, is satisfied over time with progress measured by costs. At 31 December 20X4 costs to date were $1,350,000 and total expected costs $4,500,000. At 31 December 20X5 costs to date were $3,360,000 and total expected costs $4,800,000. What revenue is recognised in 20X5? Give your answer to the nearest $.",
      answer: { value: 2400000, dp: 0, unit: "$" },
      steps: [
        "Progress at 20X4 = $1,350,000 / $4,500,000 = 30%; revenue to date $1,800,000.",
        "Progress at 20X5 = $3,360,000 / $4,800,000 = 70%; revenue to date $4,200,000.",
        "Revenue for 20X5 = $4,200,000 - $1,800,000 = $2,400,000."
      ],
      why: "Progress is remeasured with the latest cost estimate at each reporting date; this year's revenue is cumulative revenue less what was recognised before.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10b-11", o: "b10b", type: "mc", marks: 2, diff: 3,
      stem: "Dalston Co measures progress by costs incurred. This year it scrapped $90,000 of materials ruined by a flood; the price of the contract does not change. How are these costs treated?",
      options: [
        "Included in costs to date, raising the measured progress",
        "Excluded from the progress measure and expensed as incurred",
        "Capitalised as a cost to fulfil the contract",
        "Added to the contract price"
      ],
      answer: 1,
      wrong: { 0: "Wasted materials transfer nothing to the customer, so they must not raise measured progress.", 2: "Wasted costs cannot be an asset; they create no resources for future performance.", 3: "The price is fixed by the contract; the entity's waste does not change it." },
      why: "An input method excludes costs that do not show progress, such as significant wasted materials, and those costs are expensed when incurred.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10b-12", o: "b10b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about measuring progress. 1: One method is applied consistently to similar performance obligations. 2: Progress is remeasured at each reporting date. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: estimates are updated at each reporting date.", 1: "Statement 1 is also correct: IFRS 15 requires consistency.", 3: "Both statements describe IFRS 15 correctly." },
      why: "IFRS 15 requires a single method for each obligation, applied consistently to similar ones, and progress to be remeasured at the end of each reporting period.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10b-13", o: "b10b", type: "mc", marks: 2, diff: 3,
      stem: "Elmore Co's contract has a price of $9,000,000 and expected total costs of $7,200,000, unchanged since it began. It was 25% complete at the end of 20X4 and 60% complete at the end of 20X5. What profit is recognised in 20X5?",
      options: ["$1,080,000", "$450,000", "$1,800,000", "$630,000"],
      answer: 3,
      wrong: { 0: "This is the profit to date at 60%, without deducting what 20X4 recognised.", 1: "This is the profit recognised in 20X4.", 2: "This is the total profit on the whole contract." },
      why: "Expected profit = $9,000,000 - $7,200,000 = $1,800,000. Profit to date: 60% = $1,080,000; less 25% = $450,000 in 20X4; 20X5 profit = $630,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10b-14", o: "b10b", type: "mc", marks: 2, diff: 2,
      stem: "Fenby Systems Co is building software on a customer's own servers; the customer owns the code as it is written. Which statement is correct?",
      options: [
        "Revenue is recognised only when the system goes live",
        "Revenue is recognised over time, because the customer controls the work as it is created",
        "Revenue is recognised when the customer pays the final bill",
        "Revenue is recognised over time, but only if the contract is expected to last for more than one year"
      ],
      answer: 1,
      wrong: { 0: "The customer already controls the work in progress, so waiting for go-live is wrong.", 2: "Payment timing does not decide when control passes.", 3: "Contract length is not a test." },
      why: "Work that creates or enhances an asset the customer controls as it is created is satisfied over time.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10b-15", o: "b10b", type: "num", marks: 2, diff: 3,
      stem: "Hesleden Co's contract, satisfied over time, has a price of $6,000,000. At 31 December 20X5, its first year end, costs to date are $2,100,000 and further costs are estimated at $4,900,000. What is the total amount charged to profit or loss as cost of sales for the contract in 20X5? Give your answer to the nearest $.",
      answer: { value: 2800000, dp: 0, unit: "$" },
      steps: [
        "Total costs = $2,100,000 + $4,900,000 = $7,000,000: an expected loss of $1,000,000.",
        "Progress = $2,100,000 / $7,000,000 = 30%; revenue = 30% x $6,000,000 = $1,800,000.",
        "The whole loss is recognised now, so cost of sales = revenue $1,800,000 + loss $1,000,000 = $2,800,000."
      ],
      why: "An expected loss is recognised in full immediately: cost of sales is set so that revenue less cost of sales equals the whole expected loss.",
      rev: ["solve", "fact"]
    },
    // b10c: costs of obtaining and fulfilling a contract
    {
      id: "b10c-01", o: "b10c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is an incremental cost of obtaining a contract?",
      options: [
        "A commission paid to a salesperson only if the contract is signed",
        "Legal fees for preparing a bid, paid whether or not it succeeds",
        "The cost of travelling to present a tender",
        "The salary of the sales manager"
      ],
      answer: 0,
      wrong: { 1: "These fees are incurred win or lose, so they are not incremental.", 2: "Travel costs arise whether or not the contract is won.", 3: "A salary is paid regardless of any one contract." },
      why: "An incremental cost would not have arisen if the contract had not been obtained, such as a commission payable on signing.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10c-02", o: "b10c", type: "mr", marks: 2, diff: 2,
      stem: "Gilcrux Co won a 3-year service contract this year. Which TWO of its costs are expensed as incurred?",
      options: [
        "A commission paid on signing the contract",
        "Legal fees for its bid, payable whether or not it won",
        "Costs of setting up systems that will deliver the service",
        "Travel costs to present its proposal",
        "Design costs that will be recovered and used to deliver future services"
      ],
      answer: [1, 3],
      wrong: { 0: "A commission payable only on winning is incremental and is capitalised if recoverable.", 2: "Set-up costs that create resources for future service are costs to fulfil, capitalised if recoverable.", 4: "Recoverable costs that create resources for future performance are capitalised." },
      why: "Costs incurred whether or not the contract is obtained are expensed. Incremental costs of obtaining it and qualifying costs to fulfil it are capitalised.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10c-03", o: "b10c", type: "mc", marks: 2, diff: 2,
      stem: "Hawkshead Co pays a $5,000 commission on signing a 6-month contract. What does IFRS 15 allow?",
      options: [
        "The commission must be capitalised and amortised over the 6 months of the contract, as it is incremental",
        "The commission must be added to the contract's revenue",
        "The commission may be expensed when incurred, because the amortisation period is one year or less",
        "The commission must be deducted from the transaction price"
      ],
      answer: 2,
      wrong: { 0: "Capitalising is allowed but not required: the practical expedient lets the entity expense it.", 1: "A cost is never added to revenue.", 3: "A commission paid to the entity's own staff is a cost, not a reduction in what the customer pays." },
      why: "IFRS 15's practical expedient lets an entity expense incremental costs of obtaining a contract when the asset would be amortised over one year or less.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10c-04", o: "b10c", type: "num", marks: 2, diff: 2,
      stem: "On 1 April 20X5 Ireby Co paid a $36,000 commission on signing a 3-year contract to provide services evenly. The commission will be recovered. What is the carrying amount of the contract cost asset at 31 December 20X5? Give your answer to the nearest $.",
      answer: { value: 27000, dp: 0, unit: "$" },
      steps: [
        "The commission is an incremental cost of obtaining the contract: capitalise $36,000.",
        "Amortise over the 36 months of service: 9 months in 20X5 = $36,000 x 9/36 = $9,000.",
        "Carrying amount = $36,000 - $9,000 = $27,000."
      ],
      why: "The asset is amortised on a systematic basis that matches the transfer of the services, here evenly over the contract.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10c-05", o: "b10c", type: "match", marks: 2, diff: 2,
      stem: "Jenkin Logistics Co incurs these costs on a long service contract it has won. Is each an asset or an expense?",
      rows: [
        "Set-up costs creating resources it will use to deliver future services",
        "Head office administration not chargeable to the customer",
        "Fuel wasted when a lorry broke down",
        "Design work directly for the contract that will be recovered and used later"
      ],
      cols: ["Asset", "Expense"],
      answer: [0, 1, 1, 0],
      why: "Costs that relate directly to the contract, create resources for future performance and will be recovered are assets. General administration and wasted resources are expensed.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10c-06", o: "b10c", type: "mc", marks: 2, diff: 2,
      stem: "Kelsall Co buys a $200,000 machine that will be used only to make goods for one customer contract. How is the machine accounted for?",
      options: [
        "As a cost to fulfil the contract under IFRS 15",
        "As an expense when bought",
        "As property, plant and equipment under IAS 16",
        "As a reduction of the contract's revenue"
      ],
      answer: 2,
      wrong: { 0: "IFRS 15's cost rules apply only to costs not covered by another standard.", 1: "The machine has a future benefit, so it is not expensed.", 3: "A purchase of equipment does not reduce revenue." },
      why: "Costs within the scope of another standard, such as IAS 16 for equipment, IAS 2 for inventory and IAS 38 for intangibles, follow that standard, not IFRS 15.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10c-07", o: "b10c", type: "mc", marks: 2, diff: 1,
      stem: "How is a contract cost asset amortised?",
      options: [
        "On a systematic basis consistent with the transfer of the related goods or services",
        "Always over five years, or over the contract term if that is shorter than five years",
        "In full in the year the contract is signed",
        "Only when the contract ends"
      ],
      answer: 0,
      wrong: { 1: "No fixed period applies; the pattern of transfer decides.", 2: "Expensing at once is the expedient for periods of one year or less, not amortisation.", 3: "Amortising at the end would not match the cost with the revenue earned over time." },
      why: "IFRS 15 amortises the asset on a systematic basis that matches the transfer to the customer of the goods or services to which it relates.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10c-08", o: "b10c", type: "num", marks: 2, diff: 3,
      stem: "Lowick IT Co won a 4-year contract to provide services evenly from 1 July 20X5. It spent $240,000 setting up systems used to deliver the service, which will be recovered, and $12,000 on legal fees for its bid, payable whether or not it won. What is the total expense for these costs in the year to 31 December 20X5? Give your answer to the nearest $.",
      answer: { value: 42000, dp: 0, unit: "$" },
      steps: [
        "Set-up costs: a cost to fulfil, capitalised at $240,000.",
        "Amortisation for 6 of 48 months = $240,000 x 6/48 = $30,000.",
        "Legal fees: incurred win or lose, expensed $12,000.",
        "Total expense = $30,000 + $12,000 = $42,000."
      ],
      why: "Set-up costs that create resources for future service are capitalised and amortised as the service is delivered; bid costs incurred regardless are expensed.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10c-09", o: "b10c", type: "mc", marks: 2, diff: 3,
      stem: "Mardale Co holds a contract cost asset of $80,000. The remaining consideration it expects under the contract is $300,000, and it expects to incur $250,000 of further costs to provide the services. What impairment loss is recognised?",
      options: ["Nil", "$80,000", "$50,000", "$30,000"],
      answer: 3,
      wrong: { 0: "The asset is higher than the $50,000 still to be earned net of costs, so it must be impaired.", 1: "This writes off the whole asset, though $50,000 will still be recovered.", 2: "This is the recoverable amount, not the impairment loss." },
      why: "An impairment loss arises when the asset exceeds the remaining consideration less the costs still to be incurred: $80,000 - ($300,000 - $250,000) = $30,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10c-10", o: "b10c", type: "mc", marks: 2, diff: 3,
      stem: "Consider these statements. 1: A bonus paid to sales staff for meeting an annual sales target across all customers is an incremental cost of obtaining a contract. 2: A cost that the contract makes explicitly chargeable to the customer relates directly to that contract. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: a bonus based on overall sales is not caused by any one contract.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: costs explicitly chargeable to the customer relate directly to the contract." },
      why: "A cost is incremental only if it would not exist without the specific contract. IFRS 15 lists costs explicitly chargeable to the customer among those relating directly to a contract.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10c-11", o: "b10c", type: "mc", marks: 2, diff: 2,
      stem: "Nibthwaite Co won a contract. It paid a $20,000 commission on signing, $8,000 of bid legal fees payable win or lose, $50,000 of recoverable set-up costs that create resources for the future service, and $6,000 of general administration. What is the total contract cost asset before amortisation?",
      options: ["$70,000", "$84,000", "$50,000", "$78,000"],
      answer: 0,
      wrong: { 1: "This includes every cost, though legal fees and general administration are expensed.", 2: "This leaves out the commission, which is an incremental cost of obtaining the contract.", 3: "This includes the legal fees, which arise win or lose and are expensed." },
      why: "Asset = commission $20,000 (incremental cost of obtaining) + set-up $50,000 (cost to fulfil) = $70,000. Bid fees and administration are expensed.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10c-12", o: "b10c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are conditions for capitalising a cost to fulfil a contract?",
      options: [
        "The cost relates directly to a contract or a specifically anticipated contract",
        "The cost is paid in cash",
        "The cost generates or enhances resources that will be used to satisfy future performance obligations",
        "The contract lasts more than three years",
        "The cost is within the scope of IAS 2 Inventories"
      ],
      answer: [0, 2],
      wrong: { 1: "How a cost is paid does not matter.", 3: "No minimum contract length applies.", 4: "Costs within another standard follow that standard, not IFRS 15." },
      why: "A cost to fulfil is capitalised if it relates directly to a contract, generates or enhances resources used in future performance, and is expected to be recovered, and no other standard applies.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10c-13", o: "b10c", type: "match", marks: 2, diff: 2,
      stem: "Is each statement about contract costs under IFRS 15 true or false?",
      rows: [
        "Costs of wasted labour on a contract are expensed",
        "Costs relating to obligations already satisfied are capitalised",
        "An incremental cost of obtaining a contract must be expected to be recovered to be capitalised",
        "A contract cost asset can be impaired"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Wasted resources are expensed; costs of obligations already satisfied relate to past performance, so they are expensed. Capitalised costs must be recoverable, and an asset is impaired when it exceeds what is left to earn.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10c-14", o: "b10c", type: "mc", marks: 2, diff: 2,
      stem: "Ormside Co pays $3,000 for staff to travel to a client's offices to pitch for a contract, which it then wins. How is the $3,000 treated?",
      options: [
        "Capitalised as an incremental cost of obtaining the contract, because the contract was won",
        "Capitalised as a cost to fulfil the contract",
        "Deducted from the revenue on the contract",
        "Expensed, because it would have been incurred even if the contract had been lost"
      ],
      answer: 3,
      wrong: { 0: "The cost arose before the outcome was known, so it is not caused by winning.", 1: "Pitch travel creates no resources for performing the contract.", 2: "A cost of selling is an expense, not a reduction in revenue." },
      why: "Costs incurred whether or not a contract is obtained are expensed, unless they are explicitly chargeable to the customer regardless of the outcome.",
      rev: ["solve", "fact"]
    },
    // b10d: principal or agent; repurchase agreements
    {
      id: "b10d-01", o: "b10d", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following indicates that an entity is a principal rather than an agent?",
      options: [
        "It earns a fixed commission on each sale",
        "It has discretion in setting the price for the goods",
        "Another party is responsible for providing the goods",
        "It never holds the goods at any point"
      ],
      answer: 1,
      wrong: { 0: "A commission is typical of an agent.", 2: "If another party fulfils the promise, the entity is likely an agent.", 3: "Never bearing inventory risk points to an agent." },
      why: "IFRS 15's indicators of a principal are primary responsibility for fulfilling the promise, inventory risk, and discretion in setting the price, all signs that it controls the goods.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10d-02", o: "b10d", type: "num", marks: 2, diff: 1,
      stem: "Pateley Travel Co sells holidays run by tour operators, who are responsible for the holidays and set the prices. It sold holidays worth $500,000 in the year and keeps 8% commission. What revenue does Pateley recognise? Give your answer to the nearest $.",
      answer: { value: 40000, dp: 0, unit: "$" },
      steps: [
        "Pateley does not control the holidays: it is an agent.",
        "Revenue = 8% x $500,000 = $40,000."
      ],
      why: "An agent recognises revenue for its fee or commission only, not the gross value of the goods or services it arranges.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10d-03", o: "b10d", type: "mc", marks: 2, diff: 2,
      stem: "Quarry Lane Co runs an online marketplace. Sellers set their own prices and ship goods directly; Quarry Lane collects $2,000,000 from buyers and pays $1,700,000 to sellers. What revenue does Quarry Lane recognise?",
      options: ["$300,000", "$2,000,000", "$1,700,000", "$3,700,000"],
      answer: 0,
      wrong: { 1: "This is the gross amount collected; Quarry Lane never controls the goods.", 2: "This is what the sellers receive, not Quarry Lane's revenue.", 3: "This adds what was collected and paid, which has no meaning." },
      why: "Quarry Lane is an agent: it does not control the goods, set prices or bear inventory risk, so its revenue is the $300,000 it keeps.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10d-04", o: "b10d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following indicate that an entity is acting as an agent?",
      options: [
        "It bears no inventory risk at any time",
        "It is primarily responsible to the customer for the goods",
        "Its consideration is a commission set as a percentage of each sale",
        "It sets the selling price freely",
        "It holds the goods in its own warehouse before sale"
      ],
      answer: [0, 2],
      wrong: { 1: "Primary responsibility for fulfilment points to a principal.", 3: "Pricing discretion points to a principal.", 4: "Holding goods before sale means bearing inventory risk, a sign of a principal." },
      why: "An agent does not control the goods: it bears no inventory risk, is not primarily responsible for them, and is paid a commission.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10d-05", o: "b10d", type: "mc", marks: 2, diff: 2,
      stem: "Redmire Co sells inventory to a finance company and must buy it back in a year for more than the sale price. How is this accounted for?",
      options: [
        "As a sale, with revenue for the price received",
        "As a lease under IFRS 16",
        "As a sale, with a provision for the expected cost of buying the inventory back next year",
        "As a financing arrangement: the inventory stays and the cash is a liability"
      ],
      answer: 3,
      wrong: { 0: "The customer never obtains control, as Redmire must take the goods back.", 1: "A lease arises when the repurchase price is below the original selling price.", 2: "There is no sale to provide against." },
      why: "With an obligation to repurchase at or above the selling price, IFRS 15 treats the deal as a financing arrangement: the asset stays, the cash is a liability and the difference is interest.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10d-06", o: "b10d", type: "num", marks: 2, diff: 2,
      stem: "On 1 January 20X5 Sedbergh Co sold inventory to a bank for $3,000,000 and must buy it back on 31 December 20X6 for $3,630,000, giving an interest rate of 10% a year. What liability is shown at 31 December 20X5? Give your answer to the nearest $.",
      answer: { value: 3300000, dp: 0, unit: "$" },
      steps: [
        "Repurchase above the selling price: a financing arrangement.",
        "Opening liability = $3,000,000.",
        "Finance cost for 20X5 = 10% x $3,000,000 = $300,000.",
        "Liability at 31 December 20X5 = $3,300,000."
      ],
      why: "The cash received is a loan; interest at the implied rate is added to the liability each year until it reaches the repurchase price.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10d-07", o: "b10d", type: "mc", marks: 2, diff: 2,
      stem: "Thornby Co sells a crane to a customer and has an option to buy it back in two years at less than the original selling price. How is the deal accounted for?",
      options: [
        "As a lease under IFRS 16",
        "As a financing arrangement",
        "As an outright sale",
        "As a sale with a right of return"
      ],
      answer: 0,
      wrong: { 1: "A financing arrangement arises when the repurchase price is at or above the selling price.", 2: "Thornby's call option means the customer does not obtain control.", 3: "A right of return is held by the customer; here the seller holds the option." },
      why: "Under IFRS 15, a call option or forward to repurchase at less than the original selling price makes the arrangement a lease under IFRS 16.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10d-08", o: "b10d", type: "match", marks: 2, diff: 3,
      stem: "Classify each arrangement made by Uldale Co when it sells an asset.",
      rows: [
        "Uldale must buy the asset back at above the selling price",
        "Uldale may buy the asset back at below the selling price",
        "Uldale may buy the asset back at above the selling price",
        "Uldale has no right or obligation to buy the asset back"
      ],
      cols: ["Sale", "Financing arrangement", "Lease"],
      answer: [1, 2, 1, 0],
      why: "A forward or call option to repurchase at or above the selling price is a financing arrangement; below it, a lease. With no repurchase right or obligation, control passes and it is a sale.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10d-09", o: "b10d", type: "mc", marks: 2, diff: 1,
      stem: "Vinehall Co buys goods from a supplier, holds them in its own warehouse, sets the selling price and is responsible to customers for them. How does it report a sale for $800?",
      options: [
        "Revenue of the margin it earns only",
        "No revenue, only a receivable",
        "Revenue of $800, with the cost of the goods in cost of sales",
        "Revenue of $800 less the supplier's price, as a commission"
      ],
      answer: 2,
      wrong: { 0: "Reporting only the margin is for an agent, which Vinehall is not.", 1: "A sale of goods it controls is revenue.", 3: "A commission is how an agent reports; Vinehall controls the goods." },
      why: "Vinehall controls the goods: it bears inventory risk, sets the price and is primarily responsible. As principal it reports gross revenue and the cost in cost of sales.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10d-10", o: "b10d", type: "num", marks: 2, diff: 2,
      stem: "Wigton Agencies Co sells goods on behalf of a manufacturer, which controls them and sets prices. Customers paid Wigton $600,000 in the year; Wigton keeps 15% and passes the rest to the manufacturer. What revenue does Wigton recognise? Give your answer to the nearest $.",
      answer: { value: 90000, dp: 0, unit: "$" },
      steps: [
        "Wigton is an agent: it does not control the goods.",
        "Revenue = 15% x $600,000 = $90,000; the other $510,000 is owed to the manufacturer."
      ],
      why: "An agent recognises its commission as revenue; cash collected for the principal is a liability until passed on.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10d-11", o: "b10d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: An agent's revenue is its net fee or commission. 2: An entity that controls a good before it passes to the customer is an agent. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: control before transfer makes the entity a principal.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: an agent reports its fee or commission." },
      why: "Control of the good or service before transfer is the IFRS 15 test of a principal. An agent arranges the sale and reports only its fee or commission.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10d-12", o: "b10d", type: "mc", marks: 2, diff: 3,
      stem: "On 1 January 20X5 Yanwath Distillers Co sold maturing spirits to a bank for $5,000,000 and must buy them back on 31 December 20X7 for $6,655,000, an interest rate of 10% a year. What finance cost is charged in 20X6?",
      options: ["$550,000", "$551,667", "$605,000", "$500,000"],
      answer: 0,
      wrong: { 1: "This spreads the $1,655,000 straight-line, but interest compounds.", 2: "This is the 20X7 finance cost, on a liability of $6,050,000.", 3: "This is the 20X5 finance cost; the liability has grown since." },
      why: "The liability is $5,000,000 x 1.10 = $5,500,000 at the end of 20X5, so the 20X6 finance cost is 10% x $5,500,000 = $550,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10d-13", o: "b10d", type: "mc", marks: 2, diff: 2,
      stem: "In a sale and repurchase treated as a financing arrangement, what does the seller show in the statement of profit or loss over the term?",
      options: [
        "Revenue for the sale price and a cost for the asset",
        "A gain on sale for the difference between the sale price and the asset's carrying amount, recognised at once",
        "A finance cost for the difference between the repurchase price and the cash received",
        "Nothing until the asset is bought back"
      ],
      answer: 2,
      wrong: { 0: "No sale has taken place, so there is no revenue.", 1: "No gain arises, as the asset is not derecognised.", 3: "The premium is interest, charged as it accrues over the term." },
      why: "The deal is a secured loan. The asset stays in the statements, and the excess of the repurchase price over the cash received is charged as a finance cost over the period.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10d-14", o: "b10d", type: "mc", marks: 2, diff: 2,
      stem: "Askham Co sold inventory with a carrying amount of $1,400,000 to a bank for $2,000,000, and must buy it back in two years for $2,420,000. What is shown in its statement of financial position immediately after the deal?",
      options: [
        "Cash of $2,000,000 and a receivable of $420,000",
        "Inventory of $1,400,000 and a liability of $2,000,000",
        "No inventory and a gain of $600,000 in equity",
        "Inventory of $2,000,000 and a liability of $2,420,000"
      ],
      answer: 1,
      wrong: { 0: "The $420,000 is interest Askham will pay, not an amount owed to it.", 2: "The inventory has not been sold, so it is not removed and no gain arises.", 3: "The inventory stays at its carrying amount, and the liability starts at the cash received." },
      why: "As a financing arrangement, the inventory stays at $1,400,000 and the $2,000,000 received is a liability, growing to $2,420,000 as interest accrues.",
      rev: ["solve", "fact"]
    },
    // b10e: bill-and-hold and consignment
    {
      id: "b10e-01", o: "b10e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are among the conditions for recognising revenue on a bill-and-hold arrangement?",
      options: [
        "The customer has paid in full",
        "The product is identified separately as belonging to the customer",
        "The entity has insured the product",
        "The entity cannot use the product or direct it to another customer",
        "The product will be delivered within one month"
      ],
      answer: [1, 3],
      wrong: { 0: "Payment is not one of the conditions.", 2: "Insurance does not show who controls the product.", 4: "No delivery deadline is set; the product must be ready for transfer." },
      why: "IFRS 15 requires a substantive reason, the product identified as the customer's, the product ready for physical transfer, and the entity unable to use it or direct it to another customer.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10e-02", o: "b10e", type: "mc", marks: 2, diff: 1,
      stem: "When does a supplier recognise revenue on goods held by a dealer on consignment?",
      options: [
        "When the goods are dispatched to the dealer",
        "When the dealer invoices the supplier",
        "At the supplier's year end, for all goods at the dealer",
        "When the dealer sells the goods to an end customer"
      ],
      answer: 3,
      wrong: { 0: "On consignment the supplier keeps control after dispatch.", 1: "The dealer's invoice does not transfer the goods.", 2: "The year end does not move control." },
      why: "The supplier keeps control of consigned goods until the dealer sells them on, so revenue is recognised then.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10e-03", o: "b10e", type: "match", marks: 2, diff: 2,
      stem: "Bassenthwaite Motors Co supplies cars to dealers. Does each term point to a consignment or to a sale to the dealer?",
      rows: [
        "Bassenthwaite can recall unsold cars or move them to another dealer",
        "The dealer must pay for each car 30 days after delivery, sold or not",
        "The dealer can return unsold cars at no cost",
        "Bassenthwaite sets the retail price and bears the risk of cars becoming obsolete"
      ],
      cols: ["Consignment", "Sale to the dealer"],
      answer: [0, 1, 0, 0],
      why: "The supplier's right to recall goods, the dealer's freedom to return them, and the supplier setting prices and bearing obsolescence show the supplier keeps control. An unconditional obligation to pay means the dealer has bought the car.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10e-04", o: "b10e", type: "num", marks: 2, diff: 2,
      stem: "Crosby Mills Co sent cloth costing $450,000 to a dealer on consignment. The dealer will pay Crosby $600,000 for all of it, but only as it sells to its own customers, and can return what it does not sell. By the year end the dealer has sold 70% of the cloth. What revenue does Crosby recognise? Give your answer to the nearest $.",
      answer: { value: 420000, dp: 0, unit: "$" },
      steps: [
        "Crosby keeps control until the dealer sells: a consignment.",
        "Revenue = 70% x $600,000 = $420,000."
      ],
      why: "A consignor recognises revenue only on the goods the consignee has sold to end customers.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10e-05", o: "b10e", type: "mc", marks: 2, diff: 2,
      stem: "Dacre Co sent goods costing $280,000 to a dealer on consignment, at a price to the dealer of $400,000. At the year end the dealer has sold 60% of them. What inventory does Dacre show for these goods?",
      options: ["$160,000", "Nil", "$112,000", "$168,000"],
      answer: 2,
      wrong: { 0: "This values the unsold goods at the price to the dealer; inventory is at cost.", 1: "Unsold goods on consignment are still Dacre's.", 3: "This is the cost of the goods sold, which is cost of sales." },
      why: "Unsold consigned goods stay in the consignor's inventory at cost: 40% x $280,000 = $112,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b10e-06", o: "b10e", type: "mc", marks: 2, diff: 2,
      stem: "On 20 December Eamont Co finished an order of $60,000 of fittings. The customer, short of space, asked Eamont to keep them until February. The fittings are labelled with the customer's name, ready to ship, and Eamont cannot sell them to anyone else. When is the revenue recognised?",
      options: [
        "In February, on delivery",
        "On 20 December, as the customer has obtained control",
        "When the customer pays",
        "Half in December and half in February"
      ],
      answer: 1,
      wrong: { 0: "Physical delivery is not needed when all the bill-and-hold conditions are met.", 2: "Payment is not a condition for control passing.", 3: "Control of the fittings passes at one point, not in parts." },
      why: "All four bill-and-hold conditions are met: a substantive reason, goods identified as the customer's, ready for transfer, and not usable by Eamont. Control has passed, so revenue is recognised.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10e-07", o: "b10e", type: "mc", marks: 2, diff: 2,
      stem: "Fellside Co bills a customer for standard parts it is holding in its warehouse at the customer's request. The parts are mixed with Fellside's other stock and could be sent to any customer. What does Fellside recognise?",
      options: [
        "Revenue now, as the customer has been billed",
        "Revenue now, with a provision for delivery",
        "Revenue now for half the order",
        "No revenue until control passes; the parts stay in inventory"
      ],
      answer: 3,
      wrong: { 0: "Billing alone does not transfer control.", 1: "No provision can make revenue arise before control passes.", 2: "No part of the order has passed to the customer." },
      why: "The parts are not identified as the customer's and could be redirected to others, so the bill-and-hold conditions fail and control has not passed.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10e-08", o: "b10e", type: "mc", marks: 2, diff: 3,
      stem: "Gosforth Co meets all the bill-and-hold conditions for a machine it is storing for a customer, and has also promised to store it for 12 months. What does IFRS 15 require?",
      options: [
        "Recognise the whole price when storage ends",
        "Consider whether storage is a separate obligation and allocate part of the price to it",
        "Treat the storage cost as a reduction of revenue",
        "Recognise no revenue for the machine until it is delivered at the end of the storage period"
      ],
      answer: 1,
      wrong: { 0: "Control of the machine has already passed, so its revenue is not deferred.", 2: "Storage is a service the customer receives, not a deduction from the price.", 3: "With the conditions met, the machine's revenue is recognised before delivery." },
      why: "In a bill-and-hold arrangement the custodial service may be a separate performance obligation; part of the price is allocated to it and recognised over the storage period.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10e-09", o: "b10e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: A consignee recognises consigned goods as its inventory when it receives them. 2: A dealer with an unconditional obligation to pay for goods on delivery has bought them. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: the consignor keeps control, so the goods are not the consignee's inventory.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: an unconditional obligation to pay shows a sale." },
      why: "On consignment the supplier controls the goods, so the consignee does not recognise them. Where the dealer must pay on delivery whatever happens, control has passed and it is a sale.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10e-10", o: "b10e", type: "num", marks: 2, diff: 3,
      stem: "On 1 October 20X5 Haltcliffe Co agreed to sell a machine for $200,000 and to store it for the customer for 12 months for a further $10,000; these are the standalone prices. All bill-and-hold conditions were met on 1 October. What revenue does Haltcliffe recognise in the year to 31 December 20X5? Give your answer to the nearest $.",
      answer: { value: 202500, dp: 0, unit: "$" },
      steps: [
        "Machine: control passed on 1 October, revenue $200,000.",
        "Storage: a separate obligation satisfied over time: $10,000 x 3/12 = $2,500.",
        "Revenue = $200,000 + $2,500 = $202,500."
      ],
      why: "The machine's revenue is recognised when control passes under the bill-and-hold conditions; the custodial service is recognised over the storage period.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10e-11", o: "b10e", type: "mc", marks: 2, diff: 2,
      stem: "Irton Stores Co holds goods on consignment for a supplier, which controls them until sold. Irton sells them for $50,000 and keeps a 20% commission. What revenue does Irton recognise?",
      options: ["$50,000", "$10,000", "$40,000", "$60,000"],
      answer: 1,
      wrong: { 0: "This is the gross sale price, but Irton never controlled the goods.", 2: "This is the amount Irton passes to the supplier.", 3: "This adds the commission to the sale price, which has no meaning." },
      why: "As the goods were never under Irton's control, it acts as agent and recognises only its commission: 20% x $50,000 = $10,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10e-12", o: "b10e", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a condition for recognising revenue on a bill-and-hold arrangement?",
      options: [
        "There is a substantive reason for the arrangement",
        "The customer has paid the full price",
        "The product is currently ready for physical transfer",
        "The entity cannot use the product or redirect it"
      ],
      answer: 1,
      wrong: { 0: "A substantive reason, such as the customer's request, is a condition.", 2: "The product must be ready for transfer.", 3: "The entity must be unable to use or redirect it." },
      why: "The four conditions are a substantive reason, separate identification, readiness for transfer, and inability to use or redirect the product. Payment is not among them.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10e-13", o: "b10e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following indicate that goods delivered to a dealer are held on consignment?",
      options: [
        "The supplier can require the dealer to return the goods",
        "The dealer has paid for the goods on delivery",
        "The dealer must pay for the goods within 60 days whether or not it sells them",
        "The dealer has no unconditional obligation to pay for the goods",
        "The dealer sets its own prices and bears all losses on the goods"
      ],
      answer: [0, 3],
      wrong: { 1: "Paying on delivery suggests the dealer has bought the goods.", 2: "An unconditional obligation to pay points to a sale.", 4: "Setting prices and bearing the losses are signs the dealer controls the goods." },
      why: "IFRS 15's consignment indicators are: the supplier controls the goods until a set event, can require their return or transfer, and the dealer has no unconditional obligation to pay.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10e-14", o: "b10e", type: "match", marks: 2, diff: 2,
      stem: "Is each statement about bill-and-hold and consignment true or false?",
      rows: [
        "In a bill-and-hold sale, the goods are excluded from the seller's inventory once control has passed",
        "A consignor removes goods from inventory when they reach the dealer",
        "Revenue on a bill-and-hold sale can be recognised before delivery",
        "The consignee recognises the full sale price as revenue when acting as agent"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Once the customer controls bill-and-hold goods they are not the seller's inventory, even in its warehouse, and revenue precedes delivery. Consigned goods stay in the consignor's inventory, and an agent consignee reports its commission only.",
      rev: ["solve", "fact"]
    },
    // b10f: statement extracts for contracts
    {
      id: "b10f-01", o: "b10f", type: "num", marks: 2, diff: 1,
      stem: "Kentmere Co began a contract in 20X5 with a price of $20,000,000, satisfied over time with progress measured by costs. At 31 December 20X5 costs to date are $6,000,000 and further costs are estimated at $9,000,000. What revenue is shown in the statement of profit or loss for 20X5? Give your answer to the nearest $.",
      answer: { value: 8000000, dp: 0, unit: "$" },
      steps: [
        "Total costs = $6,000,000 + $9,000,000 = $15,000,000.",
        "Progress = $6,000,000 / $15,000,000 = 40%.",
        "Revenue = 40% x $20,000,000 = $8,000,000."
      ],
      why: "Revenue to date is progress times the price; in the first year it is all this year's revenue.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10f-02", o: "b10f", type: "num", marks: 2, diff: 2,
      stem: "Lambrigg Co's contract has a price of $15,000,000, with progress measured by costs. At the end of 20X4 it was 15% complete and cost of sales of $1,800,000 had been recognised. At 31 December 20X5 costs to date are $5,400,000 and further costs are estimated at $6,600,000. What cost of sales is recognised for 20X5? Give your answer to the nearest $.",
      answer: { value: 3600000, dp: 0, unit: "$" },
      steps: [
        "Total costs = $5,400,000 + $6,600,000 = $12,000,000; progress = 45%.",
        "Cost of sales to date = 45% x $12,000,000 = $5,400,000.",
        "Cost of sales for 20X5 = $5,400,000 - $1,800,000 = $3,600,000."
      ],
      why: "Cost of sales is cumulative too: the cost matched with progress to date, less the cost recognised in earlier years.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10f-03", o: "b10f", type: "num", marks: 2, diff: 2,
      stem: "Mallerstang Co's contract, in its first year, has a price of $10,000,000 and progress measured by costs. At 31 December 20X5 costs to date are $3,000,000 and further costs are estimated at $5,000,000. It has billed the customer $3,200,000. What contract asset is shown at 31 December 20X5? Give your answer to the nearest $.",
      answer: { value: 550000, dp: 0, unit: "$" },
      steps: [
        "Progress = $3,000,000 / $8,000,000 = 37.5%.",
        "Profit to date = 37.5% x ($10,000,000 - $8,000,000) = $750,000.",
        "Contract asset = costs $3,000,000 + profit $750,000 - billed $3,200,000 = $550,000."
      ],
      why: "A contract asset is the work recognised (costs to date plus profit recognised) not yet billed to the customer.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10f-04", o: "b10f", type: "mc", marks: 2, diff: 2,
      stem: "On Natland Co's contract, costs to date are $3,500,000 and profit recognised to date is $700,000. It has billed the customer $5,000,000, of which $4,600,000 has been paid. What is shown for the contract, apart from receivables?",
      options: [
        "A contract asset of $800,000",
        "A contract asset of $4,200,000",
        "A contract liability of $800,000",
        "A contract liability of $400,000"
      ],
      answer: 2,
      wrong: { 0: "The figure is right, but billings exceed the work recognised, so it is a liability.", 1: "This is the work recognised, before deducting the amounts billed.", 3: "This is the unpaid part of the billings, the trade receivable." },
      why: "Costs $3,500,000 + profit $700,000 - billed $5,000,000 = -$800,000. Billing ahead of the work gives a contract liability of $800,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10f-05", o: "b10f", type: "num", marks: 2, diff: 1,
      stem: "Orton Co has billed a customer $4,500,000 to date on a contract satisfied over time, and has received $3,800,000. Its contract asset is $600,000. What trade receivable is shown for the contract? Give your answer to the nearest $.",
      answer: { value: 700000, dp: 0, unit: "$" },
      steps: [
        "Trade receivable = amounts billed - cash received.",
        "$4,500,000 - $3,800,000 = $700,000."
      ],
      why: "Once billed, the right to payment is unconditional: the unpaid amount is a trade receivable, separate from the contract asset.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10f-06", o: "b10f", type: "mc", marks: 2, diff: 3,
      stem: "Patterdale Co's contract has a price of $9,000,000. In its first year costs to date are $3,000,000 and further costs are estimated at $7,000,000; progress is measured by costs. What cost of sales is shown for the year?",
      options: ["$3,700,000", "$2,700,000", "$10,000,000", "$3,000,000"],
      answer: 0,
      wrong: { 1: "This sets cost of sales equal to revenue, recognising no loss.", 2: "This charges every cost of the contract, past and future.", 3: "This matches costs with progress but leaves out the 70% of the loss still to come." },
      why: "Progress = $3,000,000 / $10,000,000 = 30%, so revenue = 30% x $9,000,000 = $2,700,000. The whole expected loss of $1,000,000 is recognised now, so cost of sales = $2,700,000 + $1,000,000 = $3,700,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b10f-07", o: "b10f", type: "mc", marks: 2, diff: 2,
      stem: "Ravenglass Co's contract has a price of $8,000,000 and expected total costs of $8,500,000. It is 40% complete at the end of its first year. What is the effect on profit for the year?",
      options: ["A loss of $200,000", "A loss of $500,000", "A loss of $300,000", "A profit of $3,200,000"],
      answer: 1,
      wrong: { 0: "This takes only 40% of the expected loss.", 2: "This is the part of the loss relating to work still to come.", 3: "This is the revenue recognised, not the profit or loss." },
      why: "Total expected costs exceed the price by $500,000; the whole expected loss is recognised immediately.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10f-08", o: "b10f", type: "match", marks: 2, diff: 1,
      stem: "Where does each item for a contract satisfied over time appear?",
      rows: [
        "Revenue recognised for the year",
        "A contract asset",
        "Amounts billed but not yet paid",
        "An expected loss on the contract"
      ],
      cols: ["Statement of profit or loss", "Statement of financial position"],
      answer: [0, 1, 1, 0],
      why: "Revenue and losses are performance for the year, in profit or loss. A contract asset and trade receivables are rights to consideration at the reporting date.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10f-09", o: "b10f", type: "num", marks: 2, diff: 3,
      stem: "Satterthwaite Co's contract has a price of $12,000,000. At the end of 20X4 it was 30% complete with expected total costs of $9,000,000. At the end of 20X5 it is 80% complete, and expected total costs have risen to $9,600,000. What profit is recognised in 20X5? Give your answer to the nearest $.",
      answer: { value: 1020000, dp: 0, unit: "$" },
      steps: [
        "20X4 profit = 30% x ($12,000,000 - $9,000,000) = $900,000.",
        "Profit to date at 20X5 = 80% x ($12,000,000 - $9,600,000) = $1,920,000.",
        "20X5 profit = $1,920,000 - $900,000 = $1,020,000."
      ],
      why: "Profit is cumulative: progress to date times the latest expected profit, less the profit recognised in earlier years.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10f-10", o: "b10f", type: "mc", marks: 2, diff: 2,
      stem: "Troutbeck Co measures progress on a $4,000,000 contract by work certified. Work certified to date is $2,600,000, and revenue of $1,000,000 was recognised last year. What revenue is recognised this year?",
      options: ["$2,600,000", "$1,600,000", "$1,400,000", "$3,600,000"],
      answer: 1,
      wrong: { 0: "This is revenue to date, without deducting last year's revenue.", 2: "This is the price still to be earned.", 3: "This adds last year's revenue instead of deducting it." },
      why: "Revenue to date on the output measure is $2,600,000; less $1,000,000 recognised last year gives $1,600,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10f-11", o: "b10f", type: "mc", marks: 2, diff: 2,
      stem: "What distinguishes a contract asset from a trade receivable?",
      options: [
        "A contract asset is always a non-current asset",
        "A contract asset is measured at fair value",
        "A contract asset arises only on contracts that are making a loss",
        "A contract asset depends on something other than time, such as further performance"
      ],
      answer: 3,
      wrong: { 0: "Contract assets are normally current assets.", 1: "Neither is measured at fair value under IFRS 15.", 2: "Contract assets arise on profitable contracts too." },
      why: "A receivable is an unconditional right to payment, needing only the passing of time. A contract asset is a right that still depends on something else, such as completing more work or billing.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10f-12", o: "b10f", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: A contract liability arises when amounts billed exceed the work recognised to date. 2: A trade receivable is recognised when the right to payment becomes unconditional. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: billing makes the right unconditional.", 1: "Statement 1 is also correct: billing ahead of the work creates a liability.", 3: "Both statements describe IFRS 15 correctly." },
      why: "Billing ahead of the work recognised gives a contract liability; an unconditional right to payment, usually once billed, is a trade receivable.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10f-13", o: "b10f", type: "mc", marks: 2, diff: 2,
      stem: "Underbarrow Co's contract is satisfied at a point in time, on delivery in February. In December the customer paid a $10,000 deposit, and the goods, costing $32,000, are in Underbarrow's warehouse at its 31 December year end. What is shown at 31 December?",
      options: [
        "Revenue of $10,000 and a receivable for the rest",
        "A contract liability of $10,000 and inventory of $32,000",
        "A contract asset of $10,000 and inventory of $32,000",
        "Revenue of $10,000 and cost of sales of $32,000"
      ],
      answer: 1,
      wrong: { 0: "Control has not passed, so no revenue is recognised and nothing is yet receivable.", 2: "Cash received before performance is a liability, not an asset.", 3: "No revenue arises before delivery, and the goods are still inventory." },
      why: "Revenue is recognised on delivery. Until then the goods stay in inventory and the deposit is a contract liability, an obligation to deliver.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10f-14", o: "b10f", type: "num", marks: 2, diff: 3,
      stem: "Wasdale Co's contract has a price of $8,000,000, with progress measured by costs. At 31 December 20X5 costs to date are $4,000,000 and further costs are estimated at $2,400,000. Profit of $300,000 was recognised in earlier years. The customer has been billed $4,600,000 in total and has paid $4,000,000. What contract asset is shown at 31 December 20X5? Give your answer to the nearest $.",
      answer: { value: 400000, dp: 0, unit: "$" },
      steps: [
        "Total costs = $6,400,000; progress = $4,000,000 / $6,400,000 = 62.5%.",
        "Profit to date = 62.5% x ($8,000,000 - $6,400,000) = $1,000,000.",
        "Contract asset = $4,000,000 + $1,000,000 - $4,600,000 = $400,000."
      ],
      why: "The contract asset uses cumulative figures: costs to date plus all profit recognised to date, less all amounts billed. Earlier years' profit is part of the $1,000,000, not added again.",
      rev: ["solve", "fact"]
    },
    {
      id: "b10f-15", o: "b10f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about the extracts for a contract satisfied over time are correct?",
      options: [
        "Revenue for the year equals the amounts billed in the year",
        "An expected loss on the whole contract is recognised in the year it is foreseen",
        "Revenue for the year is revenue to date less revenue recognised in earlier years",
        "A contract liability is shown in non-current assets",
        "Cash received from the customer is deducted from the contract asset"
      ],
      answer: [1, 2],
      wrong: { 0: "Revenue follows progress, not invoicing.", 3: "A liability is never shown in assets.", 4: "Amounts billed are deducted in the contract asset; cash received reduces receivables." },
      why: "Revenue is cumulative and follows progress, and a foreseen loss is recognised in full at once. Billings, not cash, are deducted to find the contract asset.",
      rev: ["solve", "fact"]
    },
    // Added 2026-11-24: calculation cases in the specimen's style
    {
      id: "b10a-16", o: "b10a", type: "mc", marks: 2, diff: 2,
      stem: "On 1 July 20X6 Medway Co sold a packaging machine to a customer together with two years of servicing, for a single price of $50,000. The machine was delivered and accepted that day; the servicing is given evenly over the two years from 1 July 20X6. Medway sells the machine alone for $45,000 and the two-year service alone for $15,000. What revenue does Medway recognise from the contract for the year ended 31 December 20X6?",
      options: ["$37,500", "$40,625", "$50,000", "$48,750"],
      answer: 1,
      wrong: { 0: "This recognises the machine's share but none of the servicing done in the six months.", 2: "This recognises the whole price on delivery, though the servicing is still to be given.", 3: "This uses the stand-alone prices instead of sharing the $50,000 price between the two obligations." },
      why: "The price is allocated by stand-alone selling prices: machine $50,000 x 45/60 = $37,500 on delivery; servicing $12,500 over 24 months, of which 6 months = $3,125. Total $40,625.",
      rev: ['solve', 'fact']
    },
    {
      id: "b10d-15", o: "b10d", type: "num", marks: 2, diff: 2,
      stem: "Newburn Co runs a travel website. Customers pay Newburn $200 for a night in a partner hotel; Newburn keeps $30 and passes $170 to the hotel. The hotel sets its own room prices, is responsible for the stay and bears the risk of empty rooms; Newburn never controls the rooms. In the year ended 31 March 20X7 Newburn took 10,000 bookings, and every stay was completed in the year. What revenue does Newburn recognise for the year? Give your answer to the nearest $.",
      answer: { value: 300000, dp: 0, unit: "$" },
      steps: [
        "Newburn does not control the rooms before they pass to the customer, so it is an agent.",
        "An agent's revenue is its fee or commission: $200 - $170 = $30 a booking.",
        "Revenue = 10,000 x $30 = $300,000."
      ],
      why: "Under IFRS 15 an agent arranges for another party to provide the goods or services and recognises only the net amount it keeps, not the gross amount the customer pays.",
      rev: ['solve', 'fact']
    },
    {
      id: "b10f-16", o: "b10f", type: "num", marks: 2, diff: 3,
      stem: "Larkhill Co is building a bridge under a contract priced at $10,000,000, a performance obligation satisfied over time. Progress is measured by the costs incurred to date as a proportion of total expected costs. At 31 December 20X6, the end of the first year, costs incurred were $3,000,000 and further costs to complete were expected to be $4,500,000. Larkhill had invoiced the customer $3,500,000, of which $3,000,000 had been paid. What contract asset does Larkhill show at 31 December 20X6? Give your answer to the nearest $.",
      answer: { value: 500000, dp: 0, unit: "$" },
      steps: [
        "Total expected costs = $3,000,000 + $4,500,000 = $7,500,000; progress = 3,000 / 7,500 = 40%.",
        "Revenue to date = 40% x $10,000,000 = $4,000,000.",
        "Contract asset = revenue recognised $4,000,000 - amounts invoiced $3,500,000 = $500,000.",
        "(The $500,000 invoiced but unpaid is a trade receivable, shown separately.)"
      ],
      why: "A contract asset is the right to payment for work done that has not yet been invoiced: revenue recognised to date less amounts billed. Billed but unpaid amounts are receivables.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-b10-01", area: "b", o: ["b10b", "b10c", "b10f"],
      scenario: "On 1 January 20X5 Alderbank Co agreed to build a warehouse on land owned by its customer for a fixed price of $24,000,000. The obligation is satisfied over time, and Alderbank measures progress by costs incurred as a share of total expected costs. To win the contract Alderbank paid its sales director a commission of $240,000, payable only because the contract was signed, and spent $60,000 on legal fees for its bid, payable whether or not it won. Both are expected to be recovered. Figures for the year to 31 December 20X5 are below.",
      table: { caption: "Alderbank Co: warehouse contract at 31 December 20X5", head: ["Item", "$'000"], rows: [["Contract price", 24000], ["Costs incurred to date", 6300], ["Estimated costs to complete", 11700], ["Amounts billed to date", 7000], ["Cash received to date", 6000]] },
      items: [
        {
          id: "mtq-b10-01-1", type: "mc", marks: 2, diff: 1,
          stem: "Why is the warehouse contract satisfied over time?",
          options: [
            "Because it runs for more than one year at a fixed price",
            "Because Alderbank bills the customer as the work progresses",
            "Because the customer controls the warehouse as it is built",
            "Because the customer receives and consumes the benefit of the work as Alderbank performs"
          ],
          answer: 2,
          wrong: { 0: "Neither the length of a contract nor a fixed price is one of the IFRS 15 tests.", 1: "Billing as work goes on does not show who controls the work.", 3: "That test fits services used up as they are given, such as cleaning; a warehouse is an asset that lasts, so the test that applies is control of the asset as it is built." },
          why: "The warehouse is built on the customer's land, so the customer controls it as it is created: one of the three over-time tests.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b10-01-2", type: "num", marks: 2, diff: 2,
          stem: "What revenue is recognised on the contract in 20X5? Give your answer in $'000.",
          answer: { value: 8400, dp: 0, unit: "$'000" },
          steps: [
            "Total expected costs = 6,300 + 11,700 = 18,000.",
            "Progress = 6,300 / 18,000 = 35%.",
            "Revenue = 35% x 24,000 = 8,400."
          ],
          why: "On an input method, progress is costs to date over total expected costs, applied to the price.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b10-01-3", type: "num", marks: 2, diff: 3,
          stem: "What contract asset is shown at 31 December 20X5? Give your answer in $'000.",
          answer: { value: 1400, dp: 0, unit: "$'000" },
          steps: [
            "Progress = 6,300 / 18,000 = 35%; expected total profit = 24,000 - 18,000 = 6,000.",
            "Profit to date = 35% x 6,000 = 2,100.",
            "Contract asset = costs 6,300 + profit 2,100 - billed 7,000 = 1,400."
          ],
          why: "The contract asset is costs to date plus profit recognised, less amounts billed; cash received affects only receivables.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b10-01-4", type: "mc", marks: 2, diff: 2,
          stem: "How are the commission and the bid legal fees treated in 20X5?",
          options: [
            "Both are capitalised as contract cost assets, as both were spent to win the contract",
            "Both are expensed when incurred",
            "The commission is expensed; the legal fees are capitalised",
            "The commission is capitalised and amortised with progress; the legal fees are expensed"
          ],
          answer: 3,
          wrong: { 0: "The legal fees arose whether or not the contract was won, so they are not incremental.", 1: "The commission is incremental and recoverable, and the contract runs beyond a year, so it is capitalised.", 2: "This reverses the rules: the incremental cost is the commission." },
          why: "Only incremental costs of obtaining a contract are capitalised. The commission was payable because the contract was signed; the bid fees were payable win or lose.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b10-01-5", type: "mc", marks: 2, diff: 3,
          stem: "Suppose instead that at 31 December 20X5 the estimated costs to complete were $18,700,000, with everything else as in the table. What would be recognised in profit or loss for the contract in 20X5?",
          options: [
            "A profit of $2,100,000",
            "A loss of $252,000",
            "A loss of $1,000,000",
            "Nil, until the contract is complete"
          ],
          answer: 2,
          wrong: { 0: "This is the profit on the original estimates; the contract is now loss-making.", 1: "This takes only the 25.2% of the loss matching progress; the whole loss is recognised at once.", 3: "An expected loss cannot wait for completion." },
          why: "Total costs would be $6,300,000 + $18,700,000 = $25,000,000, an expected loss of $1,000,000 on the $24,000,000 price, recognised in full immediately.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-b10-02", area: "b", o: ["b10a", "b10d", "b10e"],
      scenario: "Tremont Co makes and sells industrial equipment and prepares its statements to 31 December 20X6. On 1 October 20X6 it sold a machine with two years of servicing for $150,000; sold separately, the machine is $140,000 and the servicing $35,000. The machine was delivered on 1 October and servicing runs evenly from that date. Tremont's website also sells spare parts made by other suppliers: the suppliers set the prices and ship the parts direct, and Tremont keeps 12% of each sale; such sales totalled $900,000. On 1 January 20X6 Tremont sold inventory with a carrying amount of $2,000,000 to a bank for $2,500,000, and must buy it back on 31 December 20X8 for $3,327,500, an interest rate of 10% a year. On 20 December 20X6 a customer asked Tremont to hold a finished, separately labelled $60,000 order until February; Tremont cannot sell those goods to anyone else.",
      items: [
        {
          id: "mtq-b10-02-1", type: "num", marks: 2, diff: 2,
          stem: "What revenue does Tremont recognise in 20X6 for the machine and servicing contract? Give your answer to the nearest $.",
          answer: { value: 123750, dp: 0, unit: "$" },
          steps: [
            "Standalone prices total $140,000 + $35,000 = $175,000.",
            "Machine = $150,000 x 140/175 = $120,000, recognised on delivery.",
            "Servicing = $150,000 x 35/175 = $30,000, over 24 months: $30,000 x 3/24 = $3,750.",
            "Revenue = $120,000 + $3,750 = $123,750."
          ],
          why: "The price is allocated by relative standalone selling prices; the machine is recognised at a point in time and the servicing over time.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b10-02-2", type: "mc", marks: 2, diff: 1,
          stem: "What revenue does Tremont recognise in 20X6 for the website sales of other suppliers' spare parts?",
          options: ["$900,000", "$792,000", "$108,000", "Nil"],
          answer: 2,
          wrong: { 0: "This is the gross value of the sales, but Tremont never controls the parts.", 1: "This is the amount passed to the suppliers.", 3: "Tremont earns its commission, which is revenue." },
          why: "Tremont is an agent: it neither sets prices nor holds the parts. Its revenue is its commission, 12% x $900,000 = $108,000.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b10-02-3", type: "num", marks: 2, diff: 2,
          stem: "What liability does Tremont show at 31 December 20X6 for the arrangement with the bank? Give your answer to the nearest $.",
          answer: { value: 2750000, dp: 0, unit: "$" },
          steps: [
            "Repurchase above the selling price: a financing arrangement, not a sale.",
            "Opening liability = $2,500,000; finance cost for 20X6 = 10% x $2,500,000 = $250,000.",
            "Liability at 31 December 20X6 = $2,750,000."
          ],
          why: "The cash received is a loan; interest at the implied 10% is added to the liability until it reaches the repurchase price.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b10-02-4", type: "match", marks: 2, diff: 2,
          stem: "Is each statement about Tremont's 20X6 statements true or false?",
          rows: [
            "Revenue of $2,500,000 is recognised on the sale to the bank",
            "The inventory sold to the bank remains in Tremont's statement of financial position",
            "Revenue of $60,000 is recognised for the order held at the customer's request",
            "The goods held at the customer's request are Tremont's inventory at 31 December"
          ],
          cols: ["True", "False"],
          answer: [1, 0, 0, 1],
          why: "The bank deal is a financing arrangement: no revenue, and the inventory stays. The held order meets the bill-and-hold conditions, so control has passed: revenue is recognised and the goods are no longer Tremont's inventory.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b10-02-5", type: "mr", marks: 2, diff: 2,
          stem: "Tremont is also planning to supply equipment to dealers. Which TWO of the following terms would mean Tremont keeps control of the equipment at a dealer, so that it is on consignment?",
          options: [
            "The dealer must pay for each item 30 days after delivery, whether or not it is sold",
            "Tremont can require the dealer to return unsold items or pass them to another dealer",
            "The dealer pays for each item only when it sells it to its own customer",
            "The dealer sets its own selling prices and bears any loss if prices fall",
            "Legal title passes to the dealer on delivery and the dealer cannot return items"
          ],
          answer: [1, 2],
          wrong: { 0: "An unconditional obligation to pay means the dealer has bought the items.", 3: "Pricing freedom and bearing the price risk show that the dealer controls the items.", 4: "Title on delivery with no right of return points to a sale to the dealer." },
          why: "A supplier keeps control when it can require the return or transfer of the goods and the dealer has no unconditional obligation to pay until it sells them.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    },
    {
      id: "mtq-b10-03", area: "b", o: ["b10a", "b10b", "b10f"],
      scenario: "Marrick Co, a building contractor, prepares its financial statements to 31 December 20X7. It has two contracts with customers in progress, and each is a single performance obligation satisfied over time, because the customer controls the building as it is put up on the customer's own land. Marrick measures progress by the costs incurred to date as a proportion of the total expected costs, and it recognises an expected loss on a contract in full as soon as the loss is foreseen. Contract A, an office block, began on 1 April 20X7; Contract B, a school extension, began on 1 June 20X7. The figures at 31 December 20X7 are in the table. All the costs incurred reflect work done to date, and neither contract has any variations, claims or penalties. Marrick's finance director, Isla Brannigan, is reviewing the draft statements. She wants to know how each contract affects them, and how Contract A would have been treated if Marrick had been unable to measure its progress reliably.",
      table: { caption: "Marrick Co: contracts at 31 December 20X7", head: ["", "Contract A ($)", "Contract B ($)"], rows: [
        ["Contract price", 12000000, 5000000],
        ["Costs incurred to date", 4000000, 2200000],
        ["Further costs expected to complete", 6000000, 3300000],
        ["Amounts invoiced to date", 5200000, 1800000],
        ["Cash received from the customer", 4500000, 1800000]
      ] },
      items: [
        {
          id: "mtq-b10-03-1", type: "num", marks: 2, diff: 1,
          stem: "What revenue does Marrick recognise for Contract A in 20X7? Give your answer in $'000.",
          answer: { value: 4800, dp: 0, unit: "$'000" },
          steps: [
            "Total expected costs = $4,000,000 + $6,000,000 = $10,000,000.",
            "Progress = $4,000,000 / $10,000,000 = 40%.",
            "Revenue = 40% x $12,000,000 = $4,800,000, or 4,800 in $'000."
          ],
          why: "For an obligation satisfied over time, revenue is the contract price times the progress to date, here measured by an input method (costs incurred over total costs).",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b10-03-2", type: "mc", marks: 2, diff: 2,
          stem: "Apart from the trade receivable, what balance for Contract A appears in Marrick's statement of financial position at 31 December 20X7?",
          options: ["A contract asset of $400,000", "A contract liability of $700,000", "A contract asset of $300,000", "A contract liability of $400,000"],
          answer: 3,
          wrong: { 0: "Marrick has invoiced more than the revenue it has earned, so it owes the customer work: a liability, not an asset.", 2: "This compares revenue with cash received; the contract balance compares revenue with amounts invoiced.", 1: "$700,000 is the invoiced amount not yet paid, which is the trade receivable." },
          why: "Revenue recognised $4,800,000 less amounts invoiced $5,200,000 = $400,000 billed ahead of the work: a contract liability. The $700,000 invoiced but unpaid is a trade receivable.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b10-03-3", type: "num", marks: 2, diff: 3,
          stem: "What cost of sales does Marrick recognise for Contract B in 20X7? Give your answer in $'000.",
          answer: { value: 2500, dp: 0, unit: "$'000" },
          steps: [
            "Total expected costs = $2,200,000 + $3,300,000 = $5,500,000, above the price of $5,000,000: an expected loss of $500,000.",
            "Progress = $2,200,000 / $5,500,000 = 40%; revenue = 40% x $5,000,000 = $2,000,000.",
            "The whole loss is recognised now, so profit or loss shows a loss of $500,000.",
            "Cost of sales = revenue $2,000,000 + loss $500,000 = $2,500,000 (costs incurred $2,200,000 plus $300,000 for the future loss), or 2,500 in $'000."
          ],
          why: "When a contract is expected to make a loss, the whole loss is recognised as soon as it is foreseen, not only the part matching progress to date.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b10-03-4", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO of the following would each, on its own, make a performance obligation such as Marrick's satisfied over time under IFRS 15?",
          options: [
            "The contract lasts more than 12 months",
            "The customer controls the asset as it is created or enhanced",
            "The customer pays in instalments as the work proceeds",
            "The asset has no alternative use to the seller, which has an enforceable right to payment for work done to date"
          ],
          answer: [1, 3],
          wrong: { 0: "The length of a contract does not decide whether control passes over time.", 2: "How the customer pays does not decide when control passes." },
          why: "IFRS 15 treats an obligation as satisfied over time if the customer receives the benefits as the work is done, controls the asset as it is created or enhanced, or the asset has no alternative use and there is an enforceable right to payment to date.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b10-03-5", type: "mc", marks: 2, diff: 3,
          stem: "If Marrick could not reasonably measure its progress on Contract A, but expected to recover the costs it had incurred, what would it recognise for Contract A in 20X7?",
          options: [
            "No revenue until the office block is complete",
            "Revenue of $4,800,000 and a profit of $800,000",
            "Revenue of $4,000,000 and no profit",
            "Revenue of $5,200,000, the amount invoiced"
          ],
          answer: 2,
          wrong: { 0: "The obligation is still satisfied over time; revenue is recognised as far as costs are expected to be recovered.", 1: "This needs a reasonable measure of progress, which by assumption Marrick does not have.", 3: "Invoicing does not measure what has been earned." },
          why: "IFRS 15: when progress cannot be reasonably measured but the costs incurred are expected to be recovered, revenue is recognised only to the extent of those costs, so no profit is shown until progress can be measured.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
