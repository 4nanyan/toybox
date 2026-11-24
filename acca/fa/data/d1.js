// ACCA FA part D1: Sales and purchases. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FA_DATA = window.ACCA_FA_DATA || {}).d1 = {
  lessons: {
    d1a: {
      cap: "Sales and purchases",
      tldr: "Sales are credited to sales, purchases debited to purchases; returns reverse them in their own returns accounts.",
      icon: "arrows",
      points: [
        { h: "Credit sales", t: "The sales day book total is posted **Dr Receivables, Cr Sales**. Revenue is earned when the goods are supplied, not when the customer pays." },
        { h: "Cash sales", t: "Money received at once: **Dr Bank (or Cash), Cr Sales**. No receivable arises, so the receivables account is not touched." },
        { h: "Purchases", t: "Goods bought **for resale**: **Dr Purchases**, Cr Payables (on credit) or Cr Bank (for cash). Inventory is not debited during the year; it is adjusted only at the period end." },
        { h: "Not goods for resale", t: "A van, a machine or office furniture is a **non-current asset**, not a purchase: debit the asset account. Expenses such as rent go to their own expense accounts." },
        { h: "Sales returns", t: "Goods a customer sends back (returns inwards): **Dr Sales returns, Cr Receivables** (or Cr Bank if refunded). Shown as a **deduction from revenue**." },
        { h: "Purchase returns", t: "Goods the business sends back (returns outwards): **Dr Payables, Cr Purchase returns**. They are **deducted from purchases** in cost of sales." },
        { h: "Net figures", t: "Revenue = credit sales + cash sales - sales returns. Purchases = credit purchases + cash purchases - purchase returns. Returns accounts keep the gross figures visible for control." }
      ],
      visual: {
        kind: "compare", title: "The five entries",
        cols: ["Debit", "Credit"],
        rows: [
          { h: "Credit sale", cells: ["Receivables", "Sales"] },
          { h: "Cash sale", cells: ["Bank", "Sales"] },
          { h: "Credit purchase", cells: ["Purchases", "Payables"] },
          { h: "Sales return", cells: ["Sales returns", "Receivables"] },
          { h: "Purchase return", cells: ["Payables", "Purchase returns"] }
        ]
      },
      terms: [
        { t: "Sales returns", d: "Goods sent back by customers, also called returns inwards; a deduction from revenue." },
        { t: "Purchase returns", d: "Goods sent back to suppliers, also called returns outwards; a deduction from purchases." },
        { t: "Receivables", d: "Amounts owed to the business by credit customers; an asset with a debit balance." },
        { t: "Payables", d: "Amounts the business owes to credit suppliers; a liability with a credit balance." },
        { t: "Purchases account", d: "The expense account for goods bought for resale, part of cost of sales." }
      ],
      example: {
        scenario: "In May, Corran Supplies sells goods on credit for $12,000 and for cash for $1,500, buys goods for resale on credit for $7,000, receives returns of $400 from credit customers and sends back $300 of goods to a supplier.",
        steps: [
          "Credit sales: Dr Receivables $12,000, Cr Sales $12,000.",
          "Cash sales: Dr Bank $1,500, Cr Sales $1,500.",
          "Credit purchases: Dr Purchases $7,000, Cr Payables $7,000.",
          "Sales returns: Dr Sales returns $400, Cr Receivables $400.",
          "Purchase returns: Dr Payables $300, Cr Purchase returns $300.",
          "Net revenue = $12,000 + $1,500 - $400 = $13,100; net purchases = $7,000 - $300 = $6,700."
        ],
        answer: "Revenue for May is $13,100 and purchases are $6,700; receivables rise by $11,600 and payables by $6,700."
      },
      traps: [
        { wrong: "Goods bought for resale are debited to inventory.", right: "They are debited to purchases; inventory is adjusted only at the period end." },
        { wrong: "A credit sale is recorded when the customer pays.", right: "It is recorded when the goods are supplied, as a receivable." },
        { wrong: "Sales returns are debited to sales.", right: "They go to a separate sales returns account, deducted from revenue in the statement." },
        { wrong: "A van bought for deliveries is a purchase.", right: "It is a non-current asset, debited to its own asset account." }
      ],
      check: {
        q: "A customer returns goods bought on credit. Which account is credited?",
        options: ["Receivables", "Sales returns", "Purchase returns"],
        answer: 0,
        why: "The customer now owes less, so receivables are credited; sales returns is the debit."
      }
    },
    d1b: {
      cap: "Sales tax",
      tldr: "A registered business adds output tax to sales, reclaims input tax on purchases and pays the difference to the tax authority.",
      icon: "money",
      points: [
        { h: "An indirect tax", t: "Sales tax is charged at each stage of supply but **borne by the final consumer**. A registered business only **collects** it for the tax authority, so it is neither income nor expense." },
        { h: "Output and input tax", t: "**Output tax** is charged on the business's sales. **Input tax** is charged to it on purchases and expenses. It pays **output less input** to the tax authority, or is refunded if input is larger." },
        { h: "Working it out", t: "From a net price: tax = net x rate. From a gross price: tax = gross x rate ÷ (100 + rate). At 20%, tax is **one sixth** of the gross amount, not 20% of it." },
        { h: "Posting a credit sale", t: "**Dr Receivables** with the gross amount, **Cr Sales** with the net amount, **Cr Sales tax** with the tax. Revenue never includes sales tax." },
        { h: "Posting a credit purchase", t: "**Dr Purchases** (net), **Dr Sales tax** (input tax), **Cr Payables** (gross). Returns reverse the tax as well as the price." },
        { h: "The sales tax account", t: "Credits: output tax. Debits: input tax and payments to the authority. A **credit balance** is a liability owed to the authority; a **debit balance** is a receivable (a refund due)." },
        { h: "When tax is a cost", t: "A business **not registered** cannot reclaim input tax, so it records purchases **gross**. Tax a registered business cannot reclaim (on some cars, say) is added to the cost of the item." }
      ],
      visual: {
        kind: "compare", title: "Sales tax account",
        cols: ["Debit", "Credit"],
        rows: [
          { h: "Entries", cells: ["Input tax on purchases and expenses", "Output tax on sales"] },
          { h: "Returns", cells: ["Tax on sales returns", "Tax on purchase returns"] },
          { h: "Settling up", cells: ["Payment to the tax authority", "Refund from the tax authority"] },
          { h: "Balance means", cells: ["Refund due: a current asset", "Tax owed: a current liability"] }
        ]
      },
      terms: [
        { t: "Output tax", d: "Sales tax a registered business charges on its sales and owes to the tax authority." },
        { t: "Input tax", d: "Sales tax charged to a registered business on its purchases, which it can usually reclaim." },
        { t: "Net amount", d: "The price before sales tax is added." },
        { t: "Gross amount", d: "The price including sales tax, which the customer pays." },
        { t: "Irrecoverable sales tax", d: "Input tax that cannot be reclaimed, so it is added to the cost of what was bought." }
      ],
      example: {
        scenario: "Brenmoor Ltd, registered for sales tax at 20%, sells goods on credit for $3,000 net and buys goods on credit for $1,440 including tax in the same quarter.",
        steps: [
          "Output tax on the sale = $3,000 x 20% = $600.",
          "Sale: Dr Receivables $3,600, Cr Sales $3,000, Cr Sales tax $600.",
          "Input tax on the purchase = $1,440 x 20 ÷ 120 = $240; net cost $1,200.",
          "Purchase: Dr Purchases $1,200, Dr Sales tax $240, Cr Payables $1,440.",
          "Sales tax account: credits $600, debits $240, so a credit balance of $360."
        ],
        answer: "Brenmoor owes the tax authority $360 for the quarter; revenue is $3,000 and purchases $1,200, both net of tax."
      },
      traps: [
        { wrong: "Tax in a gross price of $120 at 20% is $24.", right: "It is $120 x 20 ÷ 120 = $20; 20% applies to the net price." },
        { wrong: "Sales tax collected is income.", right: "It is owed to the tax authority, so it is a liability, not revenue." },
        { wrong: "Every business records purchases net of tax.", right: "Only a registered business that can reclaim the tax; others record them gross." },
        { wrong: "A debit balance on the sales tax account is owed to the authority.", right: "A debit balance means input exceeded output: a refund is due." }
      ],
      check: {
        q: "Goods cost $500 before sales tax at 20%. How much sales tax is charged?",
        options: ["$83", "$100", "$600"],
        answer: 1,
        why: "Tax on a net price is net x rate: $500 x 20% = $100. The gross price is $600."
      }
    },
    d1c: {
      cap: "Discounts received",
      tldr: "A settlement discount from a supplier is income, recorded only when the business pays in time; trade discounts are never recorded.",
      icon: "coins",
      points: [
        { h: "Trade discount", t: "A reduction from the supplier's list price, for trade or bulk buyers. The purchase is recorded at the **price after it**; a trade discount never appears in the ledger." },
        { h: "Settlement discount", t: "A reduction offered for **paying within a set time** (say 2% within 10 days). The purchase and payable are first recorded at the **full invoice amount**." },
        { h: "When it is taken", t: "If the business pays within the terms: **Dr Payables** (full amount), **Cr Bank** (amount paid), **Cr Discounts received** (the discount). The payable is cleared in full." },
        { h: "When it is not taken", t: "If the business pays late, it pays the full amount: Dr Payables, Cr Bank. Nothing is recorded as a discount." },
        { h: "In the statements", t: "**Discounts received** is **income** in the statement of profit or loss. It is not deducted from purchases or from the cost of inventory." },
        { h: "Both discounts together", t: "Take the trade discount off the list price first; the settlement discount is a percentage of the price **after** trade discount." }
      ],
      visual: {
        kind: "flow", title: "From list price to discount received",
        steps: [
          { h: "List price", t: "The supplier's catalogue price" },
          { h: "Less trade discount", t: "Deducted at once; the purchase is recorded at this price" },
          { h: "Invoice recorded", t: "Dr Purchases, Cr Payables with the full invoice amount" },
          { h: "Pay within terms?", t: "Yes: pay less, credit discounts received. No: pay in full" }
        ]
      },
      terms: [
        { t: "Trade discount", d: "A reduction in list price given to trade or bulk customers, deducted before the sale or purchase is recorded." },
        { t: "Settlement discount", d: "A reduction offered for paying within a stated period; also called an early settlement or cash discount." },
        { t: "Discounts received", d: "Settlement discounts the business takes from suppliers, shown as income in the statement of profit or loss." }
      ],
      example: {
        scenario: "Hollis Garden Centre buys plants with a list price of $5,000. The supplier gives a 10% trade discount and a 2% settlement discount for payment within 14 days. Hollis pays on day 9.",
        steps: [
          "Price after trade discount = $5,000 x 90% = $4,500.",
          "Record the invoice: Dr Purchases $4,500, Cr Payables $4,500.",
          "Settlement discount = $4,500 x 2% = $90.",
          "Payment within terms = $4,500 - $90 = $4,410.",
          "Dr Payables $4,500, Cr Bank $4,410, Cr Discounts received $90."
        ],
        answer: "Purchases are $4,500, the payable is cleared, and $90 of discounts received appears as income."
      },
      traps: [
        { wrong: "Trade discounts go to discounts received.", right: "They are taken off the price before anything is recorded." },
        { wrong: "Record purchases net of a settlement discount offered.", right: "The buyer records the full invoice amount and the discount only when taken." },
        { wrong: "Discounts received reduce cost of sales.", right: "They are shown as income in the statement of profit or loss." },
        { wrong: "Settlement discount is on the list price.", right: "It is a percentage of the price after trade discount." }
      ],
      check: {
        q: "A business pays a $1,000 invoice within the terms and takes a 3% discount. What is credited to discounts received?",
        options: ["$30", "$970", "$1,000"],
        answer: 0,
        why: "The discount is $1,000 x 3% = $30, credited to discounts received; the bank is credited with the $970 paid."
      }
    },
    d1d: {
      cap: "Discounts allowed",
      tldr: "Revenue is the amount the seller expects to receive: trade discounts are deducted, and expected settlement discounts too.",
      icon: "scale",
      points: [
        { h: "Revenue under IFRS 15", t: "Revenue is measured at the amount the seller **expects to be entitled to**. Discounts given to customers reduce that amount; there is no expense called discounts allowed." },
        { h: "Trade discount", t: "Deducted from list price before anything is recorded: revenue and the receivable are the **net price**. Nothing is adjusted later." },
        { h: "Settlement discount: variable", t: "A discount for paying early makes the amount **variable consideration**. At the sale the seller judges whether the customer **will take it**." },
        { h: "Expected to be taken", t: "Record revenue and the receivable **net of the discount**. If the customer then pays late, the extra cash is **more revenue**: Dr Bank (full), Cr Receivables (net), Cr Revenue (difference)." },
        { h: "Not expected to be taken", t: "Record revenue and the receivable at the **full price**. If the customer does take it: Dr Bank (amount paid), **Dr Revenue** (the discount), Cr Receivables (full)." },
        { h: "Either way", t: "Once the customer has paid, revenue equals the **cash finally due**. Only the timing of the adjustment differs, and it always goes through revenue." }
      ],
      visual: {
        kind: "compare", title: "Settlement discount offered to a customer",
        cols: ["Expected to be taken", "Not expected to be taken"],
        rows: [
          { h: "At the sale", cells: ["Revenue and receivable net of discount", "Revenue and receivable at full price"] },
          { h: "Customer pays early", cells: ["No adjustment", "Reduce revenue by the discount"] },
          { h: "Customer pays late", cells: ["Increase revenue by the discount", "No adjustment"] }
        ]
      },
      terms: [
        { t: "Trade discount", d: "A reduction in list price for trade or bulk customers, deducted before revenue is recorded." },
        { t: "Settlement discount", d: "A reduction offered to a customer for paying within a stated period." },
        { t: "Variable consideration", d: "Part of the price that may change, such as a discount the customer may or may not take; IFRS 15 makes the seller estimate it." },
        { t: "IFRS 15", d: "The standard on revenue from contracts with customers, which measures revenue at the amount the seller expects to be entitled to." }
      ],
      example: {
        scenario: "Tarrant Ltd sells goods with a list price of $8,000 to Ashby Stores, giving a 10% trade discount and offering 5% off for payment within 10 days. Ashby usually pays early, but this time pays after 30 days.",
        steps: [
          "Price after trade discount = $8,000 x 90% = $7,200.",
          "Ashby is expected to take the 5% discount: $7,200 x 5% = $360.",
          "At the sale: Dr Receivables $6,840, Cr Revenue $6,840.",
          "Ashby pays the full $7,200 after 30 days.",
          "Dr Bank $7,200, Cr Receivables $6,840, Cr Revenue $360."
        ],
        answer: "Total revenue ends at $7,200, the amount actually received; the trade discount was never recorded."
      },
      traps: [
        { wrong: "A discount allowed is an expense.", right: "Under IFRS 15 it reduces revenue; ACCA FA no longer uses a discounts allowed expense." },
        { wrong: "Settlement discounts are ignored until the customer pays.", right: "If the customer is expected to take one, revenue is recorded net from the start." },
        { wrong: "A customer who pays late after an expected discount owes a penalty.", right: "They simply pay the full price; the difference is extra revenue." },
        { wrong: "Trade discount is recorded, then deducted.", right: "Revenue is recorded at the price after trade discount; it never enters the ledger." }
      ],
      check: {
        q: "Goods are sold for $2,000 with 5% off for paying within 7 days, and the customer is expected to pay in time. What revenue is recorded at the sale?",
        options: ["$2,000", "$1,900", "$2,100"],
        answer: 1,
        why: "The seller expects to receive $2,000 less 5%, so revenue is recorded at $1,900."
      }
    }
  },
  questions: [
    // d1a: posting sales, purchases and returns
    {
      id: "d1a-01", o: "d1a", type: "match", marks: 2, diff: 1,
      stem: "Felton Hardware's sales day book for June totals $18,400. For each account, which entry is made when the total is posted to the general ledger?",
      rows: ["Receivables", "Sales", "Purchases", "Bank"],
      cols: ["Debit", "Credit", "No entry"],
      answer: [0, 1, 2, 2],
      why: "The sales day book lists credit sales, so its total is posted Dr Receivables, Cr Sales. No money has moved and nothing was bought, so bank and purchases are untouched.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-02", o: "d1a", type: "mc", marks: 2, diff: 1,
      stem: "A credit customer of Garrow Ltd returns faulty goods invoiced at $350. No sales tax is involved and no refund is paid. Which journal does Garrow make?",
      options: ["Dr Receivables $350, Cr Sales returns $350", "Dr Purchase returns $350, Cr Payables $350", "Dr Sales returns $350, Cr Receivables $350", "Dr Sales $350, Cr Bank $350"],
      answer: 2,
      wrong: { 0: "Debit and credit are swapped: this would increase what the customer owes.", 1: "Purchase returns are goods Garrow sends back to its own suppliers.", 3: "No refund was paid, so the bank is not touched; returns go to their own account, not to sales." },
      why: "A sales return reduces what the customer owes, so receivables are credited, and the returns account is debited so that it can be deducted from revenue.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-03", o: "d1a", type: "mc", marks: 2, diff: 1,
      stem: "Lantry Cycles sends back $600 of damaged parts to a supplier it buys from on credit. Which journal records this?",
      options: ["Dr Payables $600, Cr Purchase returns $600", "Dr Purchase returns $600, Cr Payables $600", "Dr Payables $600, Cr Sales returns $600", "Dr Inventory $600, Cr Payables $600"],
      answer: 0,
      wrong: { 1: "Debit and credit are swapped: this would raise the amount owed to the supplier.", 2: "Sales returns are goods sent back by customers, not to suppliers.", 3: "Inventory is not used for day-to-day purchases or returns, and the payable falls, not rises." },
      why: "Lantry owes the supplier less, so payables are debited; purchase returns (returns outwards) is credited and later deducted from purchases.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-04", o: "d1a", type: "num", marks: 2, diff: 2,
      stem: "Mabry Tiles' records for the year are shown below. What revenue should appear in Mabry's statement of profit or loss? Give your answer to the nearest $.",
      table: { caption: "Mabry Tiles: year", head: ["Item", "$"], rows: [["Sales day book total", "46,200"], ["Cash sales", "8,300"], ["Sales returns day book total", "1,900"], ["Purchase returns day book total", "1,100"]] },
      answer: { value: 52600, dp: 0, unit: "$" },
      steps: [
        "Gross sales = credit sales $46,200 + cash sales $8,300 = $54,500.",
        "Less sales returns $1,900.",
        "Revenue = $54,500 - $1,900 = $52,600.",
        "Purchase returns reduce purchases, not revenue, so they are ignored here."
      ],
      why: "Revenue is credit and cash sales less sales returns. Purchase returns belong in cost of sales.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-05", o: "d1a", type: "mc", marks: 2, diff: 2,
      stem: "Nesbit Foods bought goods for resale on credit for $31,500 and for cash for $2,400 in the year, and returned $1,200 of the credit purchases to suppliers. What figure for purchases, net of returns, is included in cost of sales?",
      options: ["$32,700", "$30,300", "$33,900", "$35,100"],
      answer: 0,
      wrong: { 1: "This leaves out the cash purchases.", 2: "This ignores the purchase returns.", 3: "This adds the purchase returns instead of deducting them." },
      why: "Net purchases = credit purchases + cash purchases - purchase returns = $31,500 + $2,400 - $1,200 = $32,700.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-06", o: "d1a", type: "match", marks: 2, diff: 1,
      stem: "Which account is debited for each of these transactions of Pellow Stationers?",
      rows: ["Goods returned to a supplier", "Goods sold to a school on 30 days' credit", "Goods returned by a credit customer", "Goods bought on credit for resale"],
      cols: ["Receivables", "Payables", "Sales returns", "Purchases"],
      answer: [1, 0, 2, 3],
      why: "A purchase return reduces the payable (Dr Payables); a credit sale creates a receivable (Dr Receivables); a sales return is debited to sales returns; goods for resale are debited to purchases.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-07", o: "d1a", type: "num", marks: 2, diff: 2,
      stem: "Quillon Ltd's payables account for March is shown below, before balancing. What is the balance carried down at 31 March? Give its size to the nearest $.",
      table: { caption: "Payables account: March", head: ["Debit", "$", "Credit", "$"], rows: [["Bank", "14,600", "1 March: Balance b/d", "5,200"], ["Purchase returns", "700", "Purchases", "16,300"]] },
      answer: { value: 6200, dp: 0, unit: "$" },
      steps: [
        "Credit side = $5,200 + $16,300 = $21,500.",
        "Debit side = $14,600 + $700 = $15,300.",
        "Balance = $21,500 - $15,300 = $6,200, carried down on the debit side to make the totals agree.",
        "It is a credit balance brought down: $6,200 owed to suppliers."
      ],
      why: "Payables is a liability: credit purchases increase it, payments and purchase returns reduce it. The excess of credits over debits is the amount still owed.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-08", o: "d1a", type: "mc", marks: 2, diff: 2,
      stem: "Rendle Joinery's receivables account for April is shown below. What is the closing balance?",
      table: { caption: "Receivables account: April", head: ["Debit", "$", "Credit", "$"], rows: [["1 April: Balance b/d", "4,100", "Bank", "19,800"], ["Sales", "22,600", "Sales returns", "900"]] },
      options: ["$6,000 credit", "$6,000 debit", "$7,800 debit", "$1,900 debit"],
      answer: 1,
      wrong: { 0: "The size is right but the side is wrong: receivables is an asset with a debit balance.", 2: "This adds the sales returns instead of deducting them.", 3: "This leaves out the opening balance." },
      why: "Debits $4,100 + $22,600 = $26,700; credits $19,800 + $900 = $20,700. The balance of $6,000 is a debit: customers owe Rendle money.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-09", o: "d1a", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about recording sales, purchases and returns true or false?",
      rows: ["Sales returns are deducted from sales to give revenue in the statement of profit or loss.", "Purchase returns are an expense in the statement of profit or loss.", "A credit sale is recorded only when the customer pays.", "Goods bought for resale are debited to purchases, not to inventory."],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "Sales returns reduce revenue; purchase returns reduce purchases, so they are not an expense. A credit sale is recorded when the goods are supplied. Goods for resale go to purchases; inventory is adjusted at the period end.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-10", o: "d1a", type: "mc", marks: 2, diff: 3,
      stem: "Sorrell Ltd sent a credit note for $420 to a credit customer for returned goods, but its bookkeeper posted Dr Receivables $420, Cr Sales returns $420. What is the effect of this error on the receivables balance?",
      options: ["Overstated by $420", "Understated by $840", "Overstated by $840", "Understated by $420"],
      answer: 2,
      wrong: { 0: "Reversing an entry doubles the effect: $420 was added when $420 should have been taken off.", 1: "The debit to receivables raises the balance, so it is too high, not too low.", 3: "The balance is too high, and by twice the credit note." },
      why: "Receivables should have been credited with $420; instead they were debited with $420, so the balance is $840 too high. A reversed entry misstates an account by twice the amount.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-11", o: "d1a", type: "mc", marks: 2, diff: 1,
      stem: "Tavy Couriers buys a delivery van for $24,000 on credit from a dealer. Which journal records it?",
      options: ["Dr Motor vehicles $24,000, Cr Payables $24,000", "Dr Purchases $24,000, Cr Payables $24,000", "Dr Payables $24,000, Cr Motor vehicles $24,000", "Dr Motor vehicles $24,000, Cr Sales $24,000"],
      answer: 0,
      wrong: { 1: "The purchases account is for goods bought for resale; a van used in the business is a non-current asset.", 2: "Debit and credit are swapped.", 3: "Nothing was sold; the dealer is owed money, a liability." },
      why: "A van kept for use in the business is a non-current asset, so the asset account is debited. It was bought on credit, so a payable is credited.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-12", o: "d1a", type: "mr", marks: 2, diff: 1,
      stem: "Ulla runs a gift shop and buys goods for resale for $500, paying at once by bank transfer. Which TWO entries record the purchase?",
      options: ["Debit purchases", "Credit bank", "Credit payables", "Debit inventory", "Debit bank"],
      answer: [0, 1],
      wrong: { 2: "She paid at once, so no payable arises.", 3: "Goods for resale are debited to purchases during the year, not to inventory.", 4: "Money left the business, so the bank is credited, not debited." },
      why: "A cash purchase of goods for resale is Dr Purchases, Cr Bank. Payables are used only for credit purchases.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-13", o: "d1a", type: "num", marks: 2, diff: 3,
      stem: "Vellan Traders owed its suppliers $3,800 at the start of the year and $4,500 at the end. In the year it paid suppliers $27,300 and returned goods costing $600 to them. All purchases were on credit. What were its purchases for the year? Give your answer to the nearest $.",
      answer: { value: 28600, dp: 0, unit: "$" },
      steps: [
        "Payables account: credits are the opening balance and purchases; debits are payments, returns and the closing balance.",
        "Debits = $27,300 + $600 + $4,500 = $32,400.",
        "Purchases = $32,400 - opening $3,800 = $28,600."
      ],
      why: "Credit purchases are the missing credit in the payables account: closing balance plus payments plus returns, less the opening balance.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-14", o: "d1a", type: "mc", marks: 2, diff: 2,
      stem: "Wexcombe Ltd sold goods on credit to Ferris for $1,250. Ferris later returned goods invoiced at $150 and paid the rest. How much do these transactions add to Wexcombe's revenue?",
      options: ["$1,250", "$1,100", "$1,400", "$950"],
      answer: 1,
      wrong: { 0: "This ignores the sales return, which is deducted from revenue.", 2: "This adds the return instead of deducting it.", 3: "This deducts the return twice: the payment settles the receivable and does not change revenue." },
      why: "Revenue is sales less sales returns: $1,250 - $150 = $1,100. Ferris's payment of $1,100 clears the receivable and does not change revenue.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-15", o: "d1a", type: "match", marks: 2, diff: 1,
      stem: "Yarrow Ltd sends back goods it bought on credit. For each account, which entry does Yarrow make?",
      rows: ["Inventory", "Payables", "Purchases", "Purchase returns"],
      cols: ["Debit", "Credit", "No entry"],
      answer: [2, 0, 2, 1],
      why: "A purchase return is Dr Payables, Cr Purchase returns. The original purchases figure stays as it is (the returns account is deducted from it in the statement), and inventory is adjusted only at the period end.",
      rev: ['solve', 'fact']
    },

    // d1b: sales tax
    {
      id: "d1b-01", o: "d1b", type: "mc", marks: 2, diff: 1,
      stem: "A manufacturer sells to a wholesaler, which sells to a retailer, which sells to a member of the public. All three businesses are registered for sales tax. Who bears the cost of the sales tax?",
      options: ["The manufacturer", "The member of the public", "Each business in the chain, in equal shares", "The retailer"],
      answer: 1,
      wrong: { 0: "The manufacturer collects output tax and pays it over; it bears none of it.", 2: "Each registered business reclaims its input tax, so none bears a share.", 3: "The retailer reclaims its input tax and passes the tax on in its prices." },
      why: "Sales tax is an indirect tax collected at each stage. Registered businesses reclaim input tax, so the whole tax falls on the final consumer, who cannot reclaim it.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-02", o: "d1b", type: "num", marks: 2, diff: 2,
      stem: "Arden Print receives an invoice for $4,320 including sales tax at 20%. How much of the invoice is sales tax? Give your answer to the nearest $.",
      answer: { value: 720, dp: 0, unit: "$" },
      steps: [
        "Gross = net x 120%, so tax = gross x 20 ÷ 120.",
        "Tax = $4,320 x 20 ÷ 120 = $720.",
        "Check: net = $4,320 - $720 = $3,600, and $3,600 x 20% = $720."
      ],
      why: "When the price includes tax, the tax is rate ÷ (100 + rate) of the gross amount: one sixth at 20%. Taking 20% of the gross ($864) overstates it.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-03", o: "d1b", type: "mc", marks: 2, diff: 1,
      stem: "Bascombe Ltd, registered for sales tax, sells goods on credit for $2,500 before sales tax at 20%. What amount is debited to receivables?",
      options: ["$2,500", "$3,125", "$3,000", "$2,000"],
      answer: 2,
      wrong: { 0: "This leaves out the sales tax, which the customer must also pay.", 1: "This treats the tax as 20% of the gross amount instead of 20% of the net price.", 3: "This deducts the tax instead of adding it." },
      why: "The customer owes the gross amount: $2,500 + 20% = $3,000. Sales is credited with $2,500 and sales tax with $500.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-04", o: "d1b", type: "match", marks: 2, diff: 1,
      stem: "Caddon Ltd, registered for sales tax, sells goods on credit for $1,500 plus sales tax of $300. For each account, which entry is made?",
      rows: ["Receivables", "Sales", "Sales tax", "Bank"],
      cols: ["Debit", "Credit", "No entry"],
      answer: [0, 1, 1, 2],
      why: "Dr Receivables $1,800 (gross), Cr Sales $1,500 (net), Cr Sales tax $300 (output tax owed to the authority). No money has been received yet.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-05", o: "d1b", type: "mc", marks: 2, diff: 2,
      stem: "Dunmore Ltd, registered for sales tax, buys goods for resale on credit for $800 plus sales tax at 20%. Which journal records the purchase?",
      options: ["Dr Purchases $800, Dr Sales tax $160, Cr Payables $960", "Dr Purchases $960, Cr Payables $960", "Dr Purchases $960, Cr Payables $800, Cr Sales tax $160", "Dr Payables $960, Cr Purchases $800, Cr Sales tax $160"],
      answer: 0,
      wrong: { 1: "This is right only for a business that cannot reclaim the tax; Dunmore is registered.", 2: "Input tax is reclaimable, so it is a debit to sales tax, not a credit, and purchases are recorded net.", 3: "Every side is reversed." },
      why: "A registered business records purchases net and debits the input tax to the sales tax account, reducing what it owes the authority. The supplier is owed the gross $960.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-06", o: "d1b", type: "mc", marks: 2, diff: 2,
      stem: "Elstow Ltd's sales tax account for the quarter is shown below. What does its closing balance represent?",
      table: { caption: "Sales tax account: quarter", head: ["Debit", "$", "Credit", "$"], rows: [["Purchases (input tax)", "5,100", "Balance b/d", "3,200"], ["Bank (last quarter's tax)", "3,200", "Sales (output tax)", "9,400"]] },
      options: ["$4,300 receivable from the tax authority", "$7,500 payable to the tax authority", "$4,300 payable to the tax authority", "$1,100 payable to the tax authority"],
      answer: 2,
      wrong: { 0: "Credits exceed debits, so this is a liability, not a refund due.", 1: "This ignores the payment of last quarter's tax.", 3: "This leaves out the opening balance that was owed." },
      why: "Credits $3,200 + $9,400 = $12,600; debits $5,100 + $3,200 = $8,300. The credit balance of $4,300 is owed to the tax authority: this quarter's output less input tax.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-07", o: "d1b", type: "mc", marks: 2, diff: 2,
      stem: "Fenwick, a sole trader who is not registered for sales tax, buys goods for resale for $600 plus sales tax at 20%. At what amount does Fenwick record the purchase?",
      options: ["$600", "$480", "$120", "$720"],
      answer: 3,
      wrong: { 0: "Only a registered business records purchases net, because it can reclaim the tax.", 1: "This deducts the tax from the net price.", 2: "This is the tax alone, not the cost of the goods." },
      why: "A business that is not registered cannot reclaim input tax, so the tax is part of its cost: $600 + $120 = $720.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-08", o: "d1b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about sales tax in a registered business are correct?",
      options: ["Output tax is an expense in the statement of profit or loss.", "The business collects tax on behalf of the tax authority.", "Revenue includes the sales tax charged to customers.", "Input tax is the tax charged to the business on its purchases.", "Reclaimable input tax is added to the cost of inventory."],
      answer: [1, 3],
      wrong: { 0: "Output tax is owed to the authority, a liability, not an expense.", 2: "Revenue is recorded net of sales tax.", 4: "Reclaimable tax is debited to the sales tax account, so it is not part of cost." },
      why: "A registered business acts as a collector: it charges output tax on sales, reclaims input tax on purchases and pays the difference. Neither tax goes to profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-09", o: "d1b", type: "num", marks: 2, diff: 3,
      stem: "In a quarter Gisborne Ltd made sales of $84,000 before sales tax and purchases of $48,000 including sales tax. All are standard-rated at 20%. How much must Gisborne pay the tax authority for the quarter? Give your answer to the nearest $.",
      answer: { value: 8800, dp: 0, unit: "$" },
      steps: [
        "Output tax = $84,000 x 20% = $16,800 (sales are net).",
        "Input tax = $48,000 x 20 ÷ 120 = $8,000 (purchases are gross).",
        "Payable = $16,800 - $8,000 = $8,800."
      ],
      why: "The business pays output tax less input tax. Note which figures are net and which gross: taking 20% of the gross purchases ($9,600) would give $7,200.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-10", o: "d1b", type: "mc", marks: 2, diff: 2,
      stem: "Harlech Ltd operates where sales tax is charged at 15%. A customer pays $2,760 including sales tax. How much of this is sales tax?",
      options: ["$360", "$414", "$460", "$552"],
      answer: 0,
      wrong: { 1: "This takes 15% of the gross amount instead of 15 ÷ 115 of it.", 2: "This takes one sixth, which is right only for a 20% rate.", 3: "This takes 20% of the gross amount: both the rate and the base are wrong." },
      why: "Tax in a gross amount = gross x rate ÷ (100 + rate) = $2,760 x 15 ÷ 115 = $360. Net is $2,400, and $2,400 x 15% = $360.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-11", o: "d1b", type: "mc", marks: 2, diff: 3,
      stem: "Inchmore Ltd, registered for sales tax, buys a car for its sales manager for $18,000 plus sales tax at 20%. The tax on this car cannot be reclaimed. At what cost is the car recorded as a non-current asset?",
      options: ["$18,000", "$14,400", "$21,600", "$3,600"],
      answer: 2,
      wrong: { 0: "This treats the tax as reclaimable, but it is not.", 1: "This deducts the tax instead of adding it.", 3: "This is the tax alone." },
      why: "Sales tax that cannot be reclaimed is part of the cost of what was bought: $18,000 + $3,600 = $21,600, all debited to the asset.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-12", o: "d1b", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about the sales tax account true or false?",
      rows: ["A credit balance is owed to the tax authority.", "Sales tax charged to customers is income of the business.", "If input tax exceeds output tax, a refund is due to the business.", "Tax on sales returns is credited to the sales tax account."],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Output tax (credits) beyond input tax is a liability; input beyond output is a refund due. Tax charged is collected for the authority, not income. A sales return reduces output tax, so it is debited.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-13", o: "d1b", type: "mc", marks: 2, diff: 2,
      stem: "A customer returns goods to Jesmond Ltd, registered for sales tax, that had been sold on credit for $250 plus $50 sales tax. Which journal does Jesmond make?",
      options: ["Dr Sales returns $300, Cr Receivables $300", "Dr Receivables $300, Cr Sales returns $250, Cr Sales tax $50", "Dr Sales returns $250, Cr Sales tax $50, Cr Receivables $200", "Dr Sales returns $250, Dr Sales tax $50, Cr Receivables $300"],
      answer: 3,
      wrong: { 0: "The tax is part of the return; it must be taken out of the sales tax account, not left in sales returns.", 1: "Every side is reversed.", 2: "The output tax falls, so sales tax is debited; and the customer's debt falls by the full $300." },
      why: "The return reverses the original sale: sales returns are debited net, the output tax is cancelled (Dr Sales tax), and the customer owes the gross $300 less.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-14", o: "d1b", type: "mc", marks: 2, diff: 3,
      stem: "Kelso Ltd sells goods with a list price of $5,000 to a trade customer, giving a 10% trade discount. Sales tax is 20%. What is the total of the invoice?",
      options: ["$5,400", "$4,500", "$5,500", "$6,000"],
      answer: 0,
      wrong: { 1: "This leaves out the sales tax.", 2: "This charges tax on the list price ($1,000) but deducts the discount.", 3: "This ignores the trade discount." },
      why: "Sales tax is charged on the price after trade discount: $5,000 x 90% = $4,500; tax $900; total $5,400.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-15", o: "d1b", type: "mc", marks: 2, diff: 2,
      stem: "In a quarter of heavy investment, Lomond Ltd charged output tax of $6,200 and paid input tax of $7,900, with no opening balance. What is the position on its sales tax account at the quarter end?",
      options: ["$1,700 payable to the tax authority", "$6,200 payable to the tax authority", "$14,100 payable to the tax authority", "$1,700 receivable from the tax authority"],
      answer: 3,
      wrong: { 0: "Input tax exceeds output tax, so the authority owes Lomond, not the other way round.", 1: "This ignores the input tax that can be reclaimed.", 2: "This adds input tax to output tax instead of deducting it." },
      why: "Debits (input $7,900) exceed credits (output $6,200) by $1,700, a debit balance: a refund due from the tax authority, shown as a current asset.",
      rev: ['solve', 'fact']
    },

    // d1c: discounts received
    {
      id: "d1c-01", o: "d1c", type: "mc", marks: 2, diff: 1,
      stem: "Marlow Ltd owes a supplier $2,000 and pays within 10 days, taking the 3% settlement discount offered. Which journal records the payment?",
      options: ["Dr Payables $2,000, Cr Bank $1,940, Cr Discounts received $60", "Dr Payables $1,940, Cr Bank $1,940", "Dr Payables $2,000, Dr Discounts received $60, Cr Bank $2,060", "Dr Payables $2,000, Cr Bank $2,000"],
      answer: 0,
      wrong: { 1: "This leaves $60 on the payables account, though the debt is settled in full.", 2: "The discount reduces what is paid; it is income, credited, not debited.", 3: "Marlow paid in time, so it pays only $1,940." },
      why: "The whole $2,000 debt is cleared: $1,940 by payment and $60 by the discount, which is credited to discounts received as income.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-02", o: "d1c", type: "num", marks: 2, diff: 1,
      stem: "Nantle Ltd owes a supplier $4,800 and is offered a 2.5% discount for paying within 14 days. It pays on day 10. How much does it pay? Give your answer to the nearest $.",
      answer: { value: 4680, dp: 0, unit: "$" },
      steps: [
        "Discount = $4,800 x 2.5% = $120.",
        "Payment = $4,800 - $120 = $4,680."
      ],
      why: "Paying within the terms earns the discount, so Nantle pays the invoice less 2.5%; the $120 is credited to discounts received.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-03", o: "d1c", type: "mc", marks: 2, diff: 2,
      stem: "Orrin Ltd buys goods with a list price of $10,000. The supplier gives a 15% trade discount and offers 2% off for payment within 14 days. Orrin pays after 30 days. At what amount are purchases recorded?",
      options: ["$8,330", "$10,000", "$8,500", "$8,300"],
      answer: 2,
      wrong: { 0: "This also deducts the settlement discount, which Orrin did not take.", 1: "This ignores the trade discount, which is deducted before recording.", 3: "This adds the two rates together; the discounts are not simply added, and the settlement one was not taken." },
      why: "Trade discount is deducted at once: $10,000 x 85% = $8,500. The settlement discount is recorded only if taken, and Orrin paid late.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-04", o: "d1c", type: "num", marks: 2, diff: 2,
      stem: "Pentire Ltd buys goods with a list price of $6,000, less a 20% trade discount, and is offered 2% off the invoice for payment within 10 days. It pays on day 6. How much is credited to discounts received? Give your answer to the nearest $.",
      answer: { value: 96, dp: 0, unit: "$" },
      steps: [
        "Invoice after trade discount = $6,000 x 80% = $4,800.",
        "Settlement discount = $4,800 x 2% = $96.",
        "Payment = $4,800 - $96 = $4,704."
      ],
      why: "Only the settlement discount is recorded as discounts received, worked out on the price after trade discount. The trade discount of $1,200 is never recorded.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-05", o: "d1c", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about discounts received true or false?",
      rows: ["Discounts received are income in the statement of profit or loss.", "A trade discount from a supplier is credited to discounts received.", "A purchase is recorded at the invoice amount before any settlement discount.", "A settlement discount is recorded when the invoice arrives, whether or not it is taken."],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Discounts received are income. Trade discounts are deducted before the purchase is recorded. The buyer records the full invoice and records a settlement discount only when it pays in time.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-06", o: "d1c", type: "num", marks: 2, diff: 2,
      stem: "Quarry Lane Ltd's payables account for the month is shown below. What is the balance owed to suppliers at the month end? Give your answer to the nearest $.",
      table: { caption: "Payables account: month", head: ["Debit", "$", "Credit", "$"], rows: [["Bank", "18,600", "Balance b/d", "6,300"], ["Discounts received", "400", "Purchases", "19,200"], ["Purchase returns", "900", "", ""]] },
      answer: { value: 5600, dp: 0, unit: "$" },
      steps: [
        "Credits = $6,300 + $19,200 = $25,500.",
        "Debits = $18,600 + $400 + $900 = $19,900.",
        "Balance = $25,500 - $19,900 = $5,600 credit."
      ],
      why: "Payments, discounts received and returns all reduce what is owed to suppliers, so all three are debits on the payables account.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-07", o: "d1c", type: "mc", marks: 2, diff: 3,
      stem: "Rossett Ltd paid a supplier within the terms and took a $90 settlement discount. Its bookkeeper recorded only the cash paid (Dr Payables, Cr Bank) and nothing for the discount. What is the effect of this omission?",
      options: ["Payables understated and profit overstated by $90", "Payables overstated by $90, profit unchanged", "No effect, as the bank entry was correct", "Payables overstated and profit understated by $90"],
      answer: 3,
      wrong: { 0: "The direction is reversed: a debit to payables and a credit to income were left out.", 1: "The missing credit is to discounts received, which is income, so profit is affected.", 2: "The bank entry is right, but the discount entry (Dr Payables, Cr Discounts received) is missing." },
      why: "The missing entry is Dr Payables $90, Cr Discounts received $90. Without it, payables are $90 too high and income, so profit, is $90 too low.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-08", o: "d1c", type: "mc", marks: 2, diff: 1,
      stem: "Where do discounts received appear in the financial statements of a business?",
      options: ["As income in the statement of profit or loss", "As a deduction from revenue", "As a liability in the statement of financial position", "As an addition to the cost of purchases"],
      answer: 0,
      wrong: { 1: "Revenue is reduced by discounts given to customers, not by discounts received from suppliers.", 2: "A discount taken removes a liability; it is not one.", 3: "A discount lowers what the business pays; it never adds to cost." },
      why: "A settlement discount taken from a supplier is a gain earned by paying early, so it is shown as income in the statement of profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-09", o: "d1c", type: "mc", marks: 2, diff: 2,
      stem: "Sefton Ltd receives a supplier's invoice dated 3 March for $3,600, offering 2% off for payment within 14 days of the invoice date. Sefton pays on 22 March. How much does it pay?",
      options: ["$3,528", "$72", "$3,672", "$3,600"],
      answer: 3,
      wrong: { 0: "The discount was available only to 17 March; Sefton paid later.", 1: "This is the discount that would have applied, not the payment.", 2: "Paying late does not add the discount to the bill." },
      why: "Sefton paid outside the 14-day period, so it pays the full invoice and nothing is recorded as a discount received.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-10", o: "d1c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are recorded as discounts received by Tarleton Ltd?",
      options: ["A supplier allows 2% off for paying within 10 days, and Tarleton pays on day 7.", "A supplier's list price is cut by 20% because Tarleton is a trade buyer.", "Tarleton allows a customer 3% off for paying promptly.", "Tarleton settles a $1,000 supplier invoice with $980 under the supplier's early-payment terms.", "A supplier gives Tarleton a bulk discount shown on the invoice."],
      answer: [0, 3],
      wrong: { 1: "A trade discount is deducted before the purchase is recorded.", 2: "This is a discount given by Tarleton, which reduces its revenue.", 4: "A bulk discount is a trade discount, deducted on the invoice." },
      why: "Discounts received are settlement discounts that Tarleton earns by paying suppliers within their terms. Trade and bulk discounts are never recorded separately.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-11", o: "d1c", type: "num", marks: 2, diff: 3,
      stem: "Ulverston Ltd paid three supplier invoices in May, as shown below. Each supplier's discount applies only if payment is made within the stated period. What total is credited to discounts received for May? Give your answer to the nearest $.",
      table: { caption: "Ulverston Ltd: invoices paid in May", head: ["Supplier", "Invoice $", "Terms", "Paid after"], rows: [["Avon Metals", "2,000", "2% within 10 days", "8 days"], ["Brook Plastics", "5,000", "3% within 14 days", "21 days"], ["Coldstream Paper", "1,500", "4% within 30 days", "25 days"]] },
      answer: { value: 100, dp: 0, unit: "$" },
      steps: [
        "Avon: paid in 8 days, within 10: $2,000 x 2% = $40.",
        "Brook: paid in 21 days, outside 14: no discount.",
        "Coldstream: paid in 25 days, within 30: $1,500 x 4% = $60.",
        "Total = $40 + $60 = $100."
      ],
      why: "A settlement discount is recorded only when payment is made within the terms; Brook's was missed, so its invoice was paid in full.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-12", o: "d1c", type: "mc", marks: 2, diff: 1,
      stem: "Vane Ltd's bookkeeper recorded a payment to a supplier but must now record the $60 settlement discount taken with it in a separate journal. Which journal is correct?",
      options: ["Dr Purchases $60, Cr Discounts received $60", "Dr Discounts received $60, Cr Payables $60", "Dr Payables $60, Cr Discounts received $60", "Dr Payables $60, Cr Purchases $60"],
      answer: 2,
      wrong: { 0: "The supplier's balance must be reduced, so payables, not purchases, is debited.", 1: "Debit and credit are swapped.", 3: "The discount is income in its own account; it is not deducted from purchases." },
      why: "The discount clears part of the debt (Dr Payables) and is income (Cr Discounts received).",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-13", o: "d1c", type: "mc", marks: 2, diff: 2,
      stem: "Why does a business record a supplier's invoice at its full amount even when a settlement discount is offered?",
      options: ["The discount is always taken later by the supplier", "The discount is earned only if it pays within the terms", "The tax authority forbids recording purchases net", "Trade discounts must be recorded first"],
      answer: 1,
      wrong: { 0: "The buyer takes the discount, by paying early; the supplier allows it.", 2: "Tax rules do not decide this; the timing of the payment does.", 3: "Trade discounts are never recorded at all." },
      why: "Until it pays within the terms, the business owes the full invoice. The discount is recorded as income only when it is actually earned by paying early.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-14", o: "d1c", type: "match", marks: 2, diff: 2,
      stem: "How does Wrenbury Ltd, a buyer, record each of these discounts from its suppliers?",
      rows: ["A trade discount on the list price", "A settlement discount it takes by paying early", "A settlement discount it misses by paying late", "A bulk discount for a large order, deducted on the invoice"],
      cols: ["Deducted before recording", "Discounts received", "No entry"],
      answer: [0, 1, 2, 0],
      why: "Trade and bulk discounts are deducted from the price before the purchase is recorded. A settlement discount taken is credited to discounts received; one that is missed is never recorded.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-15", o: "d1c", type: "num", marks: 2, diff: 2,
      stem: "Yelverton Ltd settled a supplier's invoice of $5,000 by paying $4,850 within the supplier's early-payment period. What percentage settlement discount did it receive? Give your answer to the nearest whole per cent.",
      answer: { value: 3, dp: 0, unit: "%" },
      steps: [
        "Discount = $5,000 - $4,850 = $150.",
        "Rate = $150 ÷ $5,000 x 100 = 3%."
      ],
      why: "The discount is the difference between the invoice and the amount paid, credited to discounts received; as a share of the invoice it is 3%.",
      rev: ['solve', 'fact']
    },

    // d1d: trade and settlement discounts given to customers
    {
      id: "d1d-01", o: "d1d", type: "mc", marks: 2, diff: 1,
      stem: "Abberley Ltd sells goods with a list price of $4,000 on credit to a trade customer, less a 10% trade discount. No settlement discount is offered. Which journal records the sale?",
      options: ["Dr Receivables $4,000, Cr Revenue $4,000", "Dr Receivables $3,600, Dr Discounts allowed $400, Cr Revenue $4,000", "Dr Receivables $3,600, Cr Revenue $3,600", "Dr Revenue $3,600, Cr Receivables $3,600"],
      answer: 2,
      wrong: { 0: "This ignores the trade discount; the customer owes only $3,600.", 1: "A trade discount is never recorded; revenue is the net price.", 3: "Debit and credit are swapped." },
      why: "Revenue is the amount the seller expects to receive. A trade discount is deducted from list price before recording: $4,000 x 90% = $3,600.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-02", o: "d1d", type: "num", marks: 2, diff: 1,
      stem: "Bickley Ltd sells goods on credit for $6,000, offering 5% off for payment within 10 days. The customer always pays early, so Bickley expects the discount to be taken. What revenue does Bickley record at the date of sale? Give your answer to the nearest $.",
      answer: { value: 5700, dp: 0, unit: "$" },
      steps: [
        "Expected discount = $6,000 x 5% = $300.",
        "Revenue = $6,000 - $300 = $5,700.",
        "Dr Receivables $5,700, Cr Revenue $5,700."
      ],
      why: "Under IFRS 15 a settlement discount is variable consideration. If the customer is expected to take it, revenue is recorded at the price net of the discount.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-03", o: "d1d", type: "mc", marks: 2, diff: 2,
      stem: "Carnoustie Ltd sold goods for $6,000, offering a 5% settlement discount, and recorded revenue of $5,700 because it expected the customer to take it. The customer pays the full $6,000 after the discount period. Which journal records the receipt?",
      options: ["Dr Bank $6,000, Cr Receivables $5,700, Cr Revenue $300", "Dr Bank $6,000, Cr Receivables $6,000", "Dr Bank $5,700, Cr Receivables $5,700", "Dr Bank $6,000, Cr Receivables $5,700, Cr Discounts received $300"],
      answer: 0,
      wrong: { 1: "The receivable is only $5,700; crediting $6,000 would leave a $300 credit balance.", 2: "The customer paid $6,000, not $5,700.", 3: "Discounts received relate to suppliers; the extra $300 is revenue from the sale." },
      why: "The receivable was $5,700. The customer missed the discount, so the extra $300 Carnoustie is now entitled to is recognised as revenue.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-04", o: "d1d", type: "match", marks: 2, diff: 2,
      stem: "Dalwhinnie Ltd sold goods for $8,000 offering 2% off for payment within 7 days. Dalwhinnie applies IFRS 15. It did not expect the customer to take the discount, so it recorded revenue of $8,000. The customer pays $7,840 on day 5. For each account, which entry records the receipt?",
      rows: ["Bank", "Revenue", "Receivables", "Discounts allowed (expense)"],
      cols: ["Debit", "Credit", "No entry"],
      answer: [0, 0, 1, 2],
      why: "Dr Bank $7,840, Dr Revenue $160, Cr Receivables $8,000. The discount taken reduces revenue under IFRS 15; no discounts allowed expense is used.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-05", o: "d1d", type: "num", marks: 2, diff: 3,
      stem: "Eskdale Ltd made the three credit sales below in its first month. Eskdale applies IFRS 15 and expects customers offered a settlement discount to take it. All the sales had been paid for by the month end. What is Eskdale's revenue for the month? Give your answer to the nearest $.",
      table: { caption: "Eskdale Ltd: sales in the month", head: ["Sale", "List price $", "Discounts", "How paid"], rows: [["A", "10,000", "20% trade", "In full"], ["B", "5,000", "4% if paid in 10 days", "Day 6, less 4%"], ["C", "3,000", "4% if paid in 10 days", "Day 25, in full"]] },
      answer: { value: 15800, dp: 0, unit: "$" },
      steps: [
        "Sale A: $10,000 x 80% = $8,000; no settlement discount.",
        "Sale B: recorded at $5,000 x 96% = $4,800; paid in time, no adjustment.",
        "Sale C: recorded at $3,000 x 96% = $2,880; paid late, so $120 more revenue: $3,000.",
        "Revenue = $8,000 + $4,800 + $3,000 = $15,800."
      ],
      why: "Once each sale is paid, revenue equals the amount finally received: trade discounts never enter revenue, and a settlement discount stays deducted only if the customer actually took it.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-06", o: "d1d", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about discounts given to customers under IFRS 15 true or false?",
      rows: ["Discounts allowed are shown as an expense.", "A trade discount is deducted before revenue is recorded.", "Revenue is measured at the amount the seller expects to be entitled to.", "If a customer expected to take a settlement discount pays in full, more revenue is recognised."],
      cols: ["True", "False"],
      answer: [1, 0, 0, 0],
      why: "Under IFRS 15 discounts reduce revenue rather than being an expense. Revenue is the amount the seller expects to receive, so trade discounts are deducted and an expected settlement discount is reversed into revenue if not taken.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-07", o: "d1d", type: "mc", marks: 2, diff: 2,
      stem: "A settlement discount offered to a customer makes part of the price uncertain at the date of sale. What does IFRS 15 call this?",
      options: ["A contingent liability", "Deferred income", "Variable consideration", "A trade discount"],
      answer: 2,
      wrong: { 0: "A contingent liability is a possible obligation, a different topic (IAS 37).", 1: "Deferred income is cash received before revenue is earned.", 3: "A trade discount is fixed when the price is agreed and is not uncertain." },
      why: "Consideration that may change, such as a discount the customer may or may not take, is variable consideration. The seller estimates it when recording revenue.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-08", o: "d1d", type: "mc", marks: 2, diff: 2,
      stem: "Fintry Ltd sells goods with a list price of $12,000 to a retailer, giving a 25% trade discount and offering 2% off for payment within 14 days. Fintry expects the retailer to pay in time. What revenue does it record at the date of sale?",
      options: ["$8,820", "$8,760", "$11,760", "$9,000"],
      answer: 0,
      wrong: { 1: "This adds the two rates (27% off list price); the 2% applies to the price after trade discount.", 2: "This ignores the trade discount.", 3: "This ignores the settlement discount, which is expected to be taken." },
      why: "Price after trade discount = $12,000 x 75% = $9,000; less the expected 2% = $180, giving revenue of $8,820.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-09", o: "d1d", type: "mc", marks: 2, diff: 2,
      stem: "Glenrose Ltd sold goods for $7,500 on 28 December, offering 4% off for payment within 14 days, and expects the customer to take it. At its year end, 31 December, the customer has not paid. At what amount is the receivable shown?",
      options: ["$7,500", "$7,200", "$300", "$7,800"],
      answer: 1,
      wrong: { 0: "The discount is expected to be taken, so the receivable is recorded net of it.", 2: "This is the expected discount, not the amount due.", 3: "This adds the discount instead of deducting it." },
      why: "The sale was recorded at $7,500 x 96% = $7,200, the amount Glenrose expects to receive; the customer is still within the discount period.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-10", o: "d1d", type: "mc", marks: 2, diff: 2,
      stem: "Harlow Ltd sells goods for $2,400 to Penn Ltd, offering 5% off for payment within 10 days. In three years Penn has never paid within a discount period. What revenue does Harlow record at the date of sale?",
      options: ["$2,280", "$2,400", "$2,520", "$120"],
      answer: 1,
      wrong: { 0: "This assumes the discount will be taken, which Penn's record makes unlikely.", 2: "This adds the discount to the price.", 3: "This is the discount, not the revenue." },
      why: "Revenue is the amount Harlow expects to be entitled to. Penn is not expected to take the discount, so revenue is the full $2,400; it is reduced only if Penn does pay early.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-11", o: "d1d", type: "num", marks: 2, diff: 2,
      stem: "Inverkip Ltd sold goods for $9,600, offering 2.5% off for payment within 7 days, and did not expect the customer to take it. The customer paid on day 4 and took the discount. What is the final revenue from this sale? Give your answer to the nearest $.",
      answer: { value: 9360, dp: 0, unit: "$" },
      steps: [
        "At the sale: revenue and receivable $9,600.",
        "Discount taken = $9,600 x 2.5% = $240.",
        "On receipt: Dr Bank $9,360, Dr Revenue $240, Cr Receivables $9,600.",
        "Final revenue = $9,600 - $240 = $9,360."
      ],
      why: "When a discount not expected is taken, revenue is reduced by it, so final revenue equals the cash received.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-12", o: "d1d", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO statements about trade discounts given to customers are correct?",
      options: ["It is a reduction in list price, often for trade or bulk buyers.", "It applies only if the customer pays within a set time.", "It is recorded as an expense called discounts allowed.", "It is never recorded separately in the ledger.", "It is added back to revenue if the customer pays late."],
      answer: [0, 3],
      wrong: { 1: "That describes a settlement discount, not a trade discount.", 2: "Revenue is simply recorded at the net price; there is no expense.", 4: "A trade discount does not depend on when the customer pays." },
      why: "A trade discount is a fixed price reduction agreed at the sale. Revenue is recorded at the net price, so the discount never appears in the ledger and is never reversed.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-13", o: "d1d", type: "match", marks: 2, diff: 2,
      stem: "How does a seller account for each of these discounts it gives?",
      rows: ["A trade discount", "A settlement discount the customer is expected to take", "A settlement discount the customer is not expected to take", "A discount for ordering in bulk, deducted on the invoice"],
      cols: ["Net, never adjusted", "Net, raised if not taken", "Full, reduced if taken"],
      answer: [0, 1, 2, 0],
      why: "Trade and bulk discounts are deducted for good. A settlement discount follows the seller's expectation at the sale, then revenue is corrected to what the customer actually pays.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-14", o: "d1d", type: "mc", marks: 2, diff: 3,
      stem: "Kirkby Ltd recorded a sale at the full price because it did not expect the customer to take a settlement discount. The customer paid early and took a $200 discount, which Kirkby debited to a discounts allowed expense account. What is the effect of this error?",
      options: ["Revenue and profit both overstated by $200", "Revenue overstated by $200, profit unchanged", "Revenue unchanged, profit understated by $200", "No effect on revenue or on profit"],
      answer: 1,
      wrong: { 0: "The expense cancels the extra revenue, so profit is right.", 2: "Revenue is too high, because the $200 should have reduced it.", 3: "Profit is right, but revenue and expenses are both $200 too high." },
      why: "Under IFRS 15 the $200 should be debited to revenue. Debiting an expense instead leaves revenue $200 too high and expenses $200 too high, so profit is unchanged.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1d-15", o: "d1d", type: "num", marks: 2, diff: 3,
      stem: "At its year end Lochan Ltd has two unpaid credit sales, both still within any discount period. Sale A was $5,000 with 5% off for paying within 14 days, a discount the customer is expected to take. Sale B was $3,000 with no discount offered. What total receivables does Lochan show? Give your answer to the nearest $.",
      answer: { value: 7750, dp: 0, unit: "$" },
      steps: [
        "Sale A: recorded net of the expected discount: $5,000 x 95% = $4,750.",
        "Sale B: $3,000.",
        "Receivables = $4,750 + $3,000 = $7,750."
      ],
      why: "A receivable is recorded at the amount the seller expects to collect, so an expected settlement discount is deducted from it.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-16", o: "d1b", type: "mr", marks: 2, diff: 2,
      stem: "Fenwick Ltd is registered for sales tax at 20%. Which TWO of the following statements about its sales tax are correct?",
      options: [
        "Sales tax charged to customers is left out of revenue",
        "Sales tax on purchases is added to the cost of goods bought",
        "A credit balance on the sales tax account is owed to the tax authority",
        "Sales tax collected from customers is income of the business"
      ],
      answer: [0,2],
      wrong: { 1: "A registered business recovers its input tax, so it records purchases net of sales tax.", 3: "The business collects output tax for the tax authority; it is a liability until paid over, not income." },
      why: "A registered business acts as a collector: output tax is a liability, input tax is reclaimed, so revenue and purchases are both shown net of sales tax, and a credit balance is owed to the tax authority.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1b-17", o: "d1b", type: "match", marks: 2, diff: 1,
      stem: "Coed Ltd is registered for sales tax. Are these statements about its sales tax true or false?",
      rows: [
        "Sales tax charged on its sales is owed to the tax authority",
        "Its expenses are recorded net of recoverable sales tax",
        "Its revenue is shown without sales tax",
        "A credit balance on its sales tax account is a liability"
      ],
      cols: ["True","False"],
      answer: [0,0,0,0],
      why: "All four are true. A registered business collects output tax for the tax authority and reclaims input tax, so revenue and expenses are net of sales tax, and a credit balance on the account is owed to the authority.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: []
};
