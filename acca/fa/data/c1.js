// ACCA FA part C1: Double entry and accounting records. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FA_DATA = window.ACCA_FA_DATA || {}).c1 = {
  lessons: {
    c1a: {
      cap: "Data and transactions",
      tldr: "An accounting system takes data from inside and outside the business and records sales, purchases, receipts and payments.",
      icon: "layers",
      points: [
        { h: "Where data comes from", t: "**Internal** sources are made inside the business: timesheets, goods received notes, copies of its own sales invoices, till records. **External** sources come from outside: supplier invoices, bank statements, customer orders and remittances." },
        { h: "Cash or credit", t: "A **cash** transaction is paid for at once, by notes, card or bank transfer. A **credit** transaction is paid for later, so it creates a **receivable** (money owed to the business) or a **payable** (money it owes)." },
        { h: "Sales", t: "A **cash sale** brings in money at once. A **credit sale** brings in a receivable: the customer pays later. Either way the business has earned income." },
        { h: "Purchases", t: "A **cash purchase** is paid on the spot. A **credit purchase** creates a payable to the supplier, settled later." },
        { h: "Receipts and payments", t: "A **receipt** is money coming in, for example a credit customer settling an invoice. A **payment** is money going out, for example paying a supplier, wages or rent. Settling a debt is not a new sale or purchase." },
        { h: "Returns", t: "Goods a customer sends back are **sales returns** (returns inwards). Goods the business sends back to a supplier are **purchase returns** (returns outwards). Both reduce the original sale or purchase." },
        { h: "Other transactions", t: "Money the owner puts in is **capital introduced**, not a sale. Cash or goods the owner takes out are **drawings**. A loan received is a liability. A mere enquiry or price request is not a transaction at all." }
      ],
      visual: {
        kind: "compare", title: "The main transactions",
        cols: ["Cash", "Credit"],
        rows: [
          { h: "Sale", cells: ["Money received at the time of sale", "A receivable, collected later"] },
          { h: "Purchase", cells: ["Money paid at the time of purchase", "A payable, paid later"] },
          { h: "Later settlement", cells: ["Nothing more to do", "A receipt or a payment"] },
          { h: "Typical source", cells: ["Till record, card terminal, bank statement", "Sales or purchase invoice"] }
        ]
      },
      terms: [
        { t: "Internal source", d: "Data created inside the business, such as a timesheet or a goods received note." },
        { t: "External source", d: "Data that comes from outside the business, such as a supplier's invoice or a bank statement." },
        { t: "Credit sale", d: "A sale for which the customer pays later, so the business has a receivable meanwhile." },
        { t: "Credit purchase", d: "A purchase paid for later, so the business has a payable meanwhile." },
        { t: "Receipt", d: "Money received by the business, such as a customer paying an invoice." },
        { t: "Payment", d: "Money paid out by the business, such as settling a supplier's invoice." }
      ],
      example: {
        scenario: "In one week Willow Signs sells a sign for cash, invoices a client for a sign payable in 30 days, buys vinyl on 14 days' credit, and later receives the client's payment.",
        steps: [
          "The cash sale: income earned and money received at once, from the till record.",
          "The invoiced sign: a credit sale, creating a receivable; source: the copy sales invoice.",
          "The vinyl: a credit purchase, creating a payable; source: the supplier's invoice.",
          "The client's money: a receipt that clears the receivable, not a second sale."
        ],
        answer: "Two sales (one cash, one credit), one credit purchase and one receipt: each from its own source document."
      },
      traps: [
        { wrong: "Cash means notes and coins only.", right: "Paying at once by card or bank transfer is still a cash transaction." },
        { wrong: "A customer settling an invoice is a sale.", right: "The sale was made when goods were supplied; the payment is a receipt." },
        { wrong: "Capital paid in by the owner is income.", right: "It is capital introduced, owed back to the owner, not a sale." },
        { wrong: "Returns outwards are goods customers return.", right: "Returns outwards are goods the business sends back to its suppliers." }
      ],
      check: {
        q: "A shop sells goods to a builder, who will pay in 30 days. What kind of transaction is this for the shop?",
        options: ["A cash sale", "A credit sale", "A credit purchase"],
        answer: 1,
        why: "Payment comes later, so the shop has made a credit sale and holds a receivable until the builder pays."
      }
    },
    c1b: {
      cap: "Business documents",
      tldr: "Each step of a trade has its document, from quotation and order to invoice, credit note, statement, remittance advice and receipt.",
      icon: "book",
      points: [
        { h: "Before the sale", t: "A **quotation** from the seller offers a price. The buyer then sends a **purchase order**; the seller may raise a **sales order** to confirm it internally. Neither is recorded in the ledgers: no exchange has happened yet." },
        { h: "Delivery", t: "A **delivery (despatch) note** goes with the goods. The buyer checks what arrived and records it on a **goods received note** (GRN), an internal document." },
        { h: "The invoice", t: "The seller's **invoice** asks for payment: parties, date, items, quantities, prices, any discount, **sales tax** and the total, and the payment terms. It is the source for recording a credit sale or purchase." },
        { h: "Credit and debit notes", t: "A **credit note** from the seller reduces what the customer owes, for returns or overcharges. A **debit note** from the buyer asks the seller for that reduction." },
        { h: "Statement of account", t: "The seller sends a **statement** listing invoices, credit notes and payments for the period and the **balance owed**, so both sides can check their records." },
        { h: "Paying", t: "The buyer sends a **remittance advice** with its payment, showing which invoices it settles. The seller may give a **receipt** to confirm money was received." },
        { h: "Checking before paying", t: "A buyer matches the supplier's invoice to its **purchase order** (right price and goods ordered) and its **GRN** (goods actually received) before approving payment." }
      ],
      visual: {
        kind: "flow", title: "Documents in a credit sale",
        steps: [
          { h: "Quotation", t: "Seller offers a price" },
          { h: "Purchase order", t: "Buyer orders the goods" },
          { h: "Delivery note and GRN", t: "Goods sent with a note; buyer records what arrived" },
          { h: "Invoice", t: "Seller asks for payment, with sales tax and terms" },
          { h: "Statement", t: "Seller lists what is still owed" },
          { h: "Remittance and receipt", t: "Buyer pays and says what for; seller confirms" }
        ]
      },
      terms: [
        { t: "Quotation", d: "A seller's offer of a price for goods or services before any order is placed." },
        { t: "Purchase order", d: "A buyer's written order stating the goods, quantities and agreed prices." },
        { t: "Goods received note", d: "The buyer's internal record of the goods that actually arrived." },
        { t: "Invoice", d: "The seller's demand for payment, showing items, prices, sales tax, total and terms." },
        { t: "Credit note", d: "A seller's document reducing the amount a customer owes, for example for returned goods." },
        { t: "Debit note", d: "A buyer's document asking the seller to reduce the amount owed." },
        { t: "Statement of account", d: "A seller's summary of the period's transactions with a customer and the balance owed." },
        { t: "Remittance advice", d: "A note sent by the buyer with a payment, showing which invoices it covers." }
      ],
      example: {
        scenario: "Penhale Cafés orders 20 urns from Trelawn Supplies at $50 each plus sales tax at 20%. Two arrive dented and are sent back.",
        steps: [
          "Trelawn's quotation offers $50 an urn; Penhale sends a purchase order for 20.",
          "The urns arrive with a delivery note; Penhale's GRN records 20 received, 2 dented.",
          "Trelawn invoices 20 x $50 = $1,000 plus sales tax $200 = $1,200.",
          "Penhale returns 2 urns and may send a debit note asking for credit.",
          "Trelawn issues a credit note: 2 x $50 = $100 plus sales tax $20 = $120.",
          "Penhale pays $1,200 - $120 = $1,080 with a remittance advice naming the invoice and credit note."
        ],
        answer: "Penhale owes and pays $1,080; the credit note, not the debit note, is what reduces the debt in Trelawn's books."
      },
      traps: [
        { wrong: "A purchase order is recorded in the ledgers.", right: "An order is a promise, not a transaction; the invoice is recorded." },
        { wrong: "The buyer issues the credit note.", right: "The seller issues a credit note; the buyer may send a debit note asking for one." },
        { wrong: "A remittance advice asks for payment.", right: "The buyer sends it with a payment; the invoice and statement ask for payment." },
        { wrong: "A credit note leaves out sales tax.", right: "It reverses the sales tax charged on the goods credited, as well as their price." }
      ],
      check: {
        q: "Which document would a buyer usually check first before agreeing to place an order?",
        options: ["A quotation", "A credit note", "A remittance advice"],
        answer: 0,
        why: "A quotation is the seller's offer of a price before any order; a credit note and a remittance advice come only after goods have been invoiced."
      }
    },
    c1c: {
      cap: "Accounting equation",
      tldr: "Assets = capital + liabilities. Every transaction changes at least two items, so the equation always balances.",
      icon: "scale",
      points: [
        { h: "The equation", t: "**Assets = capital + liabilities**. Rearranged: **capital = assets - liabilities = net assets**. What the business has is matched by who has a claim on it: the owner or outsiders." },
        { h: "Business entity", t: "The business is treated as separate from its owner, so **capital** is what the business owes the owner, just as liabilities are what it owes outsiders." },
        { h: "Changes in capital", t: "Closing capital = opening capital + **capital introduced** + **profit** - **drawings**. A loss reduces capital. Income raises capital; expenses lower it." },
        { h: "Finding profit", t: "Rearranged: profit = **increase in net assets** + drawings - capital introduced. Use it when only the opening and closing net assets are known." },
        { h: "Swaps inside assets", t: "Buying a van by bank transfer or collecting a receivable: one asset up, another down by the same amount. **Total assets do not change.**" },
        { h: "Both sides move", t: "Buying on credit or taking a loan: assets and liabilities **both rise**. Paying a supplier: both **fall**. Drawings and expenses paid: assets and capital both fall." },
        { h: "Sales at a profit", t: "Selling goods costing $600 for $900 on credit: inventory -$600, receivables +$900, so assets rise by $300 and capital rises by the $300 **profit**." }
      ],
      visual: {
        kind: "compare", title: "Effects on the equation",
        cols: ["Assets", "Liabilities", "Capital"],
        rows: [
          { h: "Owner pays in cash", cells: ["Up", "No change", "Up"] },
          { h: "Inventory bought on credit", cells: ["Up", "Up", "No change"] },
          { h: "Van bought, paid by bank", cells: ["No change in total", "No change", "No change"] },
          { h: "Supplier paid", cells: ["Down", "Down", "No change"] },
          { h: "Drawings or an expense paid", cells: ["Down", "No change", "Down"] },
          { h: "Goods sold at a profit", cells: ["Up by the profit", "No change", "Up by the profit"] }
        ]
      },
      terms: [
        { t: "Accounting equation", d: "Assets equal capital plus liabilities, at every moment." },
        { t: "Net assets", d: "Total assets less total liabilities; always equal to capital." },
        { t: "Capital", d: "The owner's claim on the business: what was put in plus profits kept, less drawings." },
        { t: "Capital introduced", d: "New money or other assets the owner puts into the business." },
        { t: "Drawings", d: "Cash, goods or other assets the owner takes out of the business for personal use." }
      ],
      example: {
        scenario: "Marta opened Larchfield Plants with $40,000 of capital. During the year she paid in a further $5,000, made a profit of $18,000 and took drawings of $7,500. At the year end liabilities are $12,000.",
        steps: [
          "Closing capital = $40,000 + $5,000 + $18,000 - $7,500.",
          "Closing capital = $55,500.",
          "Assets = capital + liabilities = $55,500 + $12,000.",
          "Total assets = $67,500.",
          "Check: net assets = $67,500 - $12,000 = $55,500 = capital."
        ],
        answer: "Closing capital is $55,500 and total assets are $67,500."
      },
      traps: [
        { wrong: "Drawings are an expense in profit.", right: "Drawings reduce capital directly; they are not deducted in arriving at profit." },
        { wrong: "Every transaction changes total assets.", right: "Swapping one asset for another leaves total assets the same." },
        { wrong: "A bank loan increases capital.", right: "A loan is a liability: assets and liabilities rise, capital does not." },
        { wrong: "Profit equals the increase in net assets.", right: "Add back drawings and take off capital introduced first." }
      ],
      check: {
        q: "A business has assets of $50,000 and liabilities of $20,000. What is its capital?",
        options: ["$70,000", "$30,000", "$20,000"],
        answer: 1,
        why: "Capital = assets - liabilities = $50,000 - $20,000 = $30,000."
      }
    },
    c1d: {
      cap: "Computers and cloud",
      tldr: "Computerised systems post double entry from one input and report fast; cloud systems keep the data on a provider's servers online.",
      icon: "cpu",
      points: [
        { h: "Modules that talk", t: "Software has **modules**: sales (receivables) ledger, purchase (payables) ledger, general (nominal) ledger, cash book, payroll, inventory. In an **integrated** system one input updates every module it touches." },
        { h: "Double entry done for you", t: "One input posts both sides, so debits always equal credits and the arithmetic is right. But a **wrong account, wrong amount or missed item** still goes through: output is only as good as input." },
        { h: "Information on demand", t: "Trial balance, aged receivables, sales tax totals and statements can be produced **at any time**, quickly and in large volumes." },
        { h: "Controls built in", t: "**Passwords and user rights** limit who can post or change entries; **input validation** rejects impossible data; an **audit trail** records each entry and who made it; **backups** let data be restored." },
        { h: "The cloud", t: "In **cloud accounting** the software and data sit on **servers run by an outside provider** and are reached over the internet, usually for a **subscription**." },
        { h: "Cloud benefits", t: "Access **from anywhere** by several authorised users at once; the provider runs **updates and backups**; little upfront cost; easy to add users; bank feeds and live data." },
        { h: "Cloud risks", t: "No access if the **internet or provider fails**; a breach at the provider could expose data; reliance on one provider; **data protection** duties stay with the business, so it must check how and where data is held." }
      ],
      visual: {
        kind: "compare", title: "Where the system lives",
        cols: ["On own computers", "In the cloud"],
        rows: [
          { h: "Data held", cells: ["On the business's own computers or server", "On the provider's servers"] },
          { h: "Access", cells: ["Mainly from the office", "Anywhere with an internet connection"] },
          { h: "Updates and backups", cells: ["Done by the business", "Done by the provider"] },
          { h: "Cost", cells: ["Licences and hardware up front", "Regular subscription"] },
          { h: "Main risk", cells: ["Hardware failure, local loss", "Internet outage, provider breach"] }
        ]
      },
      terms: [
        { t: "Integrated system", d: "Accounting software whose modules share data, so one input updates every ledger it affects." },
        { t: "Audit trail", d: "A record of each transaction and change, who made it and when, so entries can be traced." },
        { t: "Input validation", d: "Checks the software makes as data is entered, rejecting impossible or out-of-range items." },
        { t: "Backup", d: "A copy of the data kept apart from the main copy so it can be restored after a loss." },
        { t: "Cloud accounting", d: "Accounting software and data hosted on a provider's servers and used over the internet." }
      ],
      example: {
        scenario: "Brisa Ceramics enters one credit sale of $2,400 including sales tax into its integrated cloud system.",
        steps: [
          "The sales ledger adds $2,400 to the customer's account.",
          "The general ledger posts the receivables, sales and sales tax entries at once.",
          "The aged receivables report and the customer's statement now include the invoice.",
          "The audit trail records who entered it and when; the provider backs it up.",
          "If the clerk picked the wrong customer, every report would carry that error."
        ],
        answer: "One input updates every ledger and report, but the system cannot tell that the right customer was chosen."
      },
      traps: [
        { wrong: "A balanced computer trial balance means no errors.", right: "Errors of principle, wrong accounts and missed items still balance." },
        { wrong: "With cloud accounting, security is the provider's problem.", right: "The business stays responsible for its data and must check the provider." },
        { wrong: "Computerised systems need no source documents.", right: "Entries still need documents as evidence and for the audit trail." },
        { wrong: "The cloud means no internet risk.", right: "Without a connection, or if the provider fails, the records cannot be reached." }
      ],
      check: {
        q: "In an integrated accounting system, what happens when a credit sale is entered once?",
        options: ["Only the sales ledger is updated", "Every ledger it affects is updated", "The general ledger must be posted by hand"],
        answer: 1,
        why: "Integrated modules share data, so one input updates the receivables ledger, the general ledger and the reports at once."
      }
    },
    c1e: {
      cap: "Useful, on time",
      tldr: "A good accounting system turns transactions into accurate, timely reports, following the organisation's policies and meeting its deadlines.",
      icon: "target",
      points: [
        { h: "Record, process, report", t: "The system captures transactions from source documents, processes them into the ledgers and **reports**: trial balance, aged receivables, management accounts, sales tax returns, financial statements." },
        { h: "What makes it useful", t: "Information should be **relevant** to the decision, **accurate and complete**, **timely**, clear to its user and worth more than it costs to produce." },
        { h: "Policies built in", t: "Organisational policies set the rules: **credit limits** for customers, **authorisation limits** for spending, a **chart of account codes**, a threshold for capitalising assets, how long records are kept." },
        { h: "Who does what", t: "**Segregation of duties**: different people order, record, authorise and pay, so one person cannot both make and hide an error or fraud." },
        { h: "Complete and accurate", t: "Sequentially numbered documents with gaps checked, matching deliveries to invoices, **bank reconciliations** and **control account reconciliations** catch omissions and errors." },
        { h: "The right period", t: "**Cut-off** policies make sure transactions are recorded in the period they belong to, for example goods received before the year end." },
        { h: "Deadlines", t: "External: sales tax returns, payroll and tax payments, filing financial statements. Internal: a **month-end closing timetable** naming tasks, owners and dates. Posting regularly, not in a year-end rush, makes them achievable." }
      ],
      visual: {
        kind: "flow", title: "From transaction to report",
        steps: [
          { h: "Source documents", t: "Numbered, authorised under policy" },
          { h: "Recording", t: "Coded to the right account and period" },
          { h: "Checking", t: "Reconciliations and review catch errors" },
          { h: "Reporting", t: "Relevant, accurate reports to timetable" },
          { h: "Deadlines met", t: "Tax returns, payroll, filings, month end" }
        ]
      },
      terms: [
        { t: "Segregation of duties", d: "Splitting ordering, recording, authorising and paying between different people." },
        { t: "Authorisation limit", d: "The largest amount a person may approve under the organisation's policy." },
        { t: "Cut-off", d: "Recording each transaction in the accounting period in which it took place." },
        { t: "Closing timetable", d: "A plan of period-end tasks with owners and dates so reports are ready on time." },
        { t: "Exception report", d: "A report listing only items outside set limits, such as customers over their credit limit." }
      ],
      example: {
        scenario: "Glenmoor Ltd must give its board monthly accounts by the fifth working day. Its policy sets credit limits and requires director approval of purchases over $5,000.",
        steps: [
          "Sales orders that would take a customer over its credit limit are held by the system.",
          "Purchase orders over $5,000 wait for a director's online approval before release.",
          "Invoices are numbered in sequence; gaps are investigated weekly.",
          "Day 1-2: bank and control account reconciliations; day 3: cut-off and accruals.",
          "Day 4: review; day 5: accounts to the board."
        ],
        answer: "Policies are enforced as transactions happen and the timetable spreads the checks, so the board gets accurate accounts on time."
      },
      traps: [
        { wrong: "More detail makes a report more useful.", right: "Too much detail hides what matters; an exception report may serve better." },
        { wrong: "Late but exact information is just as useful.", right: "Information that arrives after the decision has lost most of its value." },
        { wrong: "One trusted clerk can order, record and pay.", right: "That breaks segregation of duties and lets errors or fraud go unseen." },
        { wrong: "A purchase belongs to the period of its invoice date.", right: "Under cut-off it belongs to the period in which the goods were received." }
      ],
      check: {
        q: "What is it called when ordering, recording and paying are given to different people?",
        options: ["Cut-off", "Segregation of duties", "An authorisation limit"],
        answer: 1,
        why: "Segregation of duties splits these tasks so that no one person can both make and hide an error or fraud."
      }
    }
  },
  questions: [
    // c1a: data sources and transaction types
    {
      id: "c1a-01", o: "c1a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is a credit transaction for the business named?",
      options: ["Delford Ltd buys stationery and pays for it by debit card at the till", "Arlo Shoes sells boots to a trade customer who will pay in 30 days", "A market stall sells vegetables to a passer-by for cash", "Rennick, a sole trader, pays $3,000 of his savings into the business bank account"],
      answer: 1,
      wrong: { 0: "Paying by debit card at the time of purchase settles it at once, so it is a cash purchase.", 2: "The customer pays at the time of sale: a cash sale.", 3: "Money a sole trader pays in is capital introduced, received at once; no receivable or payable arises." },
      why: "A credit transaction is paid for later. Arlo's customer pays in 30 days, so Arlo has made a credit sale and holds a receivable until then.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-02", o: "c1a", type: "match", marks: 2, diff: 1,
      stem: "Classify each transaction from the point of view of the business described.",
      rows: ["A furniture maker sells a table to a hotel, invoice payable in 30 days", "A café buys milk and pays by debit card at the till", "A garage receives parts from a supplier with an invoice due at the month end", "A florist sells a bouquet to a walk-in customer, who pays by card"],
      cols: ["Cash sale", "Credit sale", "Cash purchase", "Credit purchase"],
      answer: [1, 2, 3, 0],
      why: "Cash means paid at the time, whatever the method (notes, card or transfer); credit means paid later, creating a receivable for the seller or a payable for the buyer.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-03", o: "c1a", type: "mc", marks: 2, diff: 1,
      stem: "Brannock Ltd receives $2,000 from a customer, settling an invoice it sent last month for goods delivered then. How is this transaction best described for Brannock?",
      options: ["A credit sale", "A cash sale", "A receipt from a receivable", "A payment made to a payable"],
      answer: 2,
      wrong: { 0: "The credit sale was made last month, when the goods were delivered and invoiced; this is its settlement.", 1: "No goods are sold now; the money settles an earlier sale.", 3: "Money comes in to Brannock, so it is a receipt, not a payment." },
      why: "The sale was recorded when the goods were supplied. Money now coming in from that customer is a receipt that clears the receivable.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-04", o: "c1a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are external sources of accounting data for a business?",
      options: ["A supplier's invoice", "Employees' timesheets", "The bank statement", "A materials requisition from the factory", "The copy of a sales invoice the business issued"],
      answer: [0, 2],
      wrong: { 1: "Timesheets are completed inside the business, so they are internal.", 3: "A requisition is raised by the business's own production staff: internal.", 4: "The business prepares its own sales invoices, so its copy is an internal record." },
      why: "External data comes from outside the business: a supplier prepares its invoice and the bank prepares the statement.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-05", o: "c1a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following transactions creates a payable for the business?",
      options: ["Buying goods from a supplier on credit", "Paying a supplier by bank transfer", "Receiving money from a credit customer", "Selling goods to a customer on credit"],
      answer: 0,
      wrong: { 1: "Paying a supplier reduces a payable; it does not create one.", 2: "This clears a receivable; it creates nothing owed by the business.", 3: "A credit sale creates a receivable: the customer owes the business." },
      why: "A payable is an amount the business owes. Buying on credit means the supplier is paid later, so a payable arises until then.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-06", o: "c1a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about business transactions true or false?",
      rows: ["A cash sale gives rise to a receivable.", "Paying a supplier for an earlier credit purchase is a payment, not a new purchase.", "Goods a business sends back to its supplier are returns outwards.", "Money the owner pays into the business is a sale."],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "A cash sale is settled at once, so no receivable arises. Settling an earlier purchase is a payment. Goods sent back to suppliers are purchase returns (returns outwards). Money from the owner is capital introduced, not income.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-07", o: "c1a", type: "mc", marks: 2, diff: 1,
      stem: "Elena runs a bakery with six staff paid by the hour. Which source of data should she use to work out the gross wages for the week?",
      options: ["Clock cards or timesheets", "The bank statement", "The suppliers' invoices", "Customers' remittance advices"],
      answer: 0,
      wrong: { 1: "The bank statement shows wages only after they are paid, not the hours that make them up.", 2: "Supplier invoices record purchases, not hours worked.", 3: "Remittance advices come with customers' payments and have nothing to do with wages." },
      why: "Hours worked are recorded internally on clock cards or timesheets; multiplied by the hourly rates, they give gross pay.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-08", o: "c1a", type: "mc", marks: 2, diff: 1,
      stem: "What decides whether a sale is a cash sale or a credit sale?",
      options: ["Whether notes and coins change hands", "Whether payment is made at once or later", "Whether sales tax is charged on the sale", "Whether the goods were made or bought for resale"],
      answer: 1,
      wrong: { 0: "A sale paid at once by card or bank transfer is still a cash sale.", 2: "Sales tax may be charged on cash and credit sales alike.", 3: "Either kind of goods can be sold for cash or on credit." },
      why: "The difference is timing: paid at the time of sale is a cash sale; paid later is a credit sale, creating a receivable.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-09", o: "c1a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: A sale paid by debit card at the time of sale is a cash sale. 2: A purchase on credit is first recorded when the supplier is paid. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: a credit purchase is recorded when the goods are received and invoiced, creating a payable.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: paying at once by card makes it a cash sale." },
      why: "Cash means paid at the time, by any method. A credit purchase is recorded when it is made (from the supplier's invoice); the later payment then clears the payable.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-10", o: "c1a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following transactions reduce the business's bank balance?",
      options: ["Selling goods on credit", "Paying a supplier's invoice by bank transfer", "Receiving a loan from the bank", "The owner taking money from the business bank account for personal use", "Buying goods on credit"],
      answer: [1, 3],
      wrong: { 0: "No money moves until the customer pays.", 2: "A loan received increases the bank balance.", 4: "No money moves until the supplier is paid." },
      why: "Paying a supplier and drawings both take money out of the bank. Credit sales and credit purchases move no money until they are settled.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-11", o: "c1a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a transaction to be recorded in the accounting system?",
      options: ["A customer returns faulty goods and is given credit", "A customer phones to ask for a price list", "The owner takes goods from inventory for personal use", "A supplier refunds an overcharge by bank transfer"],
      answer: 1,
      wrong: { 0: "A sales return reduces sales and receivables, so it is recorded.", 2: "Goods taken by the owner are drawings and are recorded.", 3: "Money is received, so the refund is recorded." },
      why: "A transaction is an exchange that changes the business's assets, liabilities or capital. An enquiry changes none of them, so nothing is recorded.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-12", o: "c1a", type: "match", marks: 2, diff: 2,
      stem: "Match each source of data to the type of transaction it is mainly used to record.",
      rows: ["A bank statement line showing a direct debit for electricity", "The till record of the day's takings", "A supplier's invoice for goods received", "A customer's bank transfer notice with a remittance advice"],
      cols: ["Cash sales", "Credit purchases", "Receipts from customers", "Payments"],
      answer: [3, 0, 1, 2],
      why: "A direct debit is money paid out; till takings are cash sales; a supplier's invoice records a credit purchase; a customer's payment with a remittance advice is a receipt.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-13", o: "c1a", type: "mc", marks: 2, diff: 1,
      stem: "For Halston Tiles, which of the following is a sales return (return inwards)?",
      options: ["Halston sends cracked tiles back to its supplier", "A customer pays Halston early and takes a discount", "Halston's owner takes tiles home for her own kitchen", "A customer returns cracked tiles to Halston"],
      answer: 3,
      wrong: { 0: "Goods sent back to a supplier are a purchase return (return outwards).", 1: "An early-payment discount is not a return of goods.", 2: "Goods taken by the owner are drawings." },
      why: "Sales returns are goods customers send back to the business; they reduce sales and what the customer owes.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-14", o: "c1a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are internal sources of accounting data?",
      options: ["A supplier's statement of account", "A goods received note completed by the stores", "A customer's purchase order", "The business's own payroll records", "The bank statement"],
      answer: [1, 3],
      wrong: { 0: "The supplier prepares its statement, so it comes from outside.", 2: "The customer prepares its purchase order: external.", 4: "The bank prepares the statement: external." },
      why: "Internal sources are created within the business: the stores' goods received note and the payroll records.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-15", o: "c1a", type: "mc", marks: 2, diff: 3,
      stem: "Tomas, a decorator, has this week: paid rent by bank transfer; invoiced a client $800 payable in 14 days; bought paint on account from a merchant; received $300 from a client invoiced last month. How many of these create a new receivable or payable?",
      options: ["One", "Three", "Two", "Four"],
      answer: 2,
      wrong: { 0: "Both the invoice to the client (a receivable) and the paint bought on account (a payable) count.", 1: "The $300 received clears an existing receivable; it does not create one.", 3: "Rent paid at once and the receipt create nothing owed." },
      why: "The $800 invoice is a credit sale (new receivable) and paint on account is a credit purchase (new payable). The rent was paid at once and the $300 settles an old receivable.",
      rev: ['solve', 'fact']
    },

    // c1b: business documents
    {
      id: "c1b-01", o: "c1b", type: "match", marks: 2, diff: 1,
      stem: "Who normally issues each document in a credit sale?",
      rows: ["Purchase order", "Credit note", "Remittance advice", "Statement of account"],
      cols: ["The buyer (customer)", "The seller (supplier)"],
      answer: [0, 1, 0, 1],
      why: "The buyer orders and pays, so it issues the purchase order and the remittance advice. The seller reduces debts and reports balances, so it issues credit notes and statements.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-02", o: "c1b", type: "mc", marks: 2, diff: 1,
      stem: "Which document does a seller send a customer to summarise the period's invoices, credit notes and payments and show the balance owed?",
      options: ["A copy of the latest invoice", "A statement of account", "A remittance advice", "A debit note"],
      answer: 1,
      wrong: { 0: "An invoice covers one sale, not the whole period's dealings.", 2: "The buyer sends a remittance advice with a payment.", 3: "A buyer sends a debit note to ask for a reduction." },
      why: "A statement of account lists the period's transactions with a customer and the closing balance, so both sides can check their records.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-03", o: "c1b", type: "mc", marks: 2, diff: 1,
      stem: "Hannah orders 50 chairs on credit from Cobbe Furniture. Five arrive damaged and she sends them back. Which document should Cobbe issue to reduce the amount Hannah owes?",
      options: ["A goods received note", "A debit note", "A revised quotation", "A credit note"],
      answer: 3,
      wrong: { 0: "A goods received note is the buyer's internal record of what arrived.", 1: "Hannah, the buyer, might send a debit note to ask for credit; it is not issued by Cobbe.", 2: "A quotation offers a price before an order; it does not reduce a debt." },
      why: "The seller issues a credit note for returned goods. It reduces the customer's balance in the seller's records.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-04", o: "c1b", type: "mc", marks: 2, diff: 1,
      stem: "What is a goods received note for?",
      options: ["To record the goods that actually arrived", "To ask the customer to pay for the goods", "To list the goods the seller packed and sent", "To ask the seller to reduce the amount owed"],
      answer: 0,
      wrong: { 1: "That is an invoice.", 2: "That is the seller's delivery (despatch) note.", 3: "That is a debit note." },
      why: "The buyer completes a goods received note when goods arrive, recording what was received so it can be checked against the order and the invoice.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-05", o: "c1b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following documents are issued by the buyer?",
      options: ["Sales invoice", "Purchase order", "Quotation", "Debit note", "Receipt"],
      answer: [1, 3],
      wrong: { 0: "The seller issues the invoice.", 2: "The seller gives the quotation.", 4: "The party receiving money, the seller, issues the receipt." },
      why: "The buyer orders the goods with a purchase order and asks for a reduction with a debit note.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-06", o: "c1b", type: "mc", marks: 2, diff: 2,
      stem: "In what order do the following documents normally arise in a credit sale?",
      options: ["Purchase order, quotation, invoice, delivery note, remittance advice", "Quotation, invoice, purchase order, delivery note, remittance advice", "Quotation, purchase order, delivery note, invoice, remittance advice", "Quotation, purchase order, remittance advice, delivery note, invoice"],
      answer: 2,
      wrong: { 0: "A buyer orders after receiving a price, so the quotation comes before the order.", 1: "The seller does not invoice before the goods have been ordered.", 3: "The buyer pays (with a remittance advice) after delivery and invoicing, not before." },
      why: "Price offered (quotation), goods ordered (purchase order), goods sent (delivery note), payment asked for (invoice), payment made (remittance advice).",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-07", o: "c1b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about business documents true or false?",
      rows: ["An invoice shows the amount due and when it must be paid.", "A remittance advice is sent by the seller to ask for payment.", "A quotation is recorded in the ledger accounts.", "A credit note issued to a customer reduces the seller's receivables."],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "Invoices state amount and terms. The buyer sends a remittance advice with its payment. A quotation is only an offer, so nothing is recorded. A credit note reduces what the customer owes.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-08", o: "c1b", type: "mc", marks: 2, diff: 1,
      stem: "Which document is the source for recording a credit sale in the seller's sales day book?",
      options: ["The customer's purchase order", "The delivery note", "The statement of account", "The copy of the sales invoice"],
      answer: 3,
      wrong: { 0: "An order is a request; the sale is not recorded until it is invoiced.", 1: "A delivery note lists goods sent but carries no prices to record.", 2: "A statement summarises transactions already recorded." },
      why: "The seller records each credit sale from its copy of the sales invoice, which gives the customer, net amount, sales tax and total.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-09", o: "c1b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: A remittance advice tells the seller which invoices a payment covers. 2: A statement of account helps a customer check its records against its supplier's. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: the statement lets the customer compare balances.", 1: "Statement 1 is also correct: that is the purpose of a remittance advice.", 3: "Both statements describe the documents correctly." },
      why: "The remittance advice links a payment to the invoices it settles; the statement shows the supplier's view of the balance so the customer can reconcile it.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-10", o: "c1b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following would you expect to find on a sales invoice?",
      options: ["The customer's name and address", "The seller's bank balance", "The customer's credit rating", "The sales tax charged", "The buyer's internal budget code"],
      answer: [0, 3],
      wrong: { 1: "The seller's bank balance is private and has nothing to do with the sale.", 2: "A credit rating is the seller's internal information, not shown to the customer.", 4: "The buyer's own coding is added by the buyer, not the seller." },
      why: "An invoice identifies both parties and sets out the items, prices, sales tax and total due, with the payment terms.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-11", o: "c1b", type: "mc", marks: 2, diff: 1,
      stem: "Aziz Ltd pays three of its supplier's invoices with one bank transfer. Which document should Aziz send so the supplier can see which invoices the payment settles?",
      options: ["A credit note", "A remittance advice", "A statement of account", "A purchase order"],
      answer: 1,
      wrong: { 0: "A credit note is issued by a seller to reduce a debt.", 2: "A statement is sent by the seller to its customer.", 3: "A purchase order places an order; it does not accompany a payment." },
      why: "A remittance advice goes with a payment and lists the invoices (and any credit notes) it covers, so the supplier can match the money.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-12", o: "c1b", type: "match", marks: 2, diff: 1,
      stem: "Match each document to its purpose.",
      rows: ["Quotation", "Delivery note", "Debit note", "Receipt"],
      cols: ["Confirms money was received", "Offers a price before any order", "Asks the seller for a reduction", "Goes with the goods to the customer"],
      answer: [1, 3, 2, 0],
      why: "A quotation offers a price; a delivery note travels with the goods; a debit note from the buyer asks for credit; a receipt confirms payment received.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-13", o: "c1b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following documents does NOT lead to an entry in the accounting records of the business that issues or receives it?",
      options: ["A sales invoice issued to a customer", "A credit note received from a supplier", "A purchase order sent to a supplier", "A bank statement showing bank charges"],
      answer: 2,
      wrong: { 0: "A sales invoice records a sale and a receivable.", 1: "A credit note received reduces purchases and the payable.", 3: "Bank charges shown on the statement are an expense to record." },
      why: "A purchase order is only a request for goods. No asset, liability or expense arises until the goods are received and invoiced.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-14", o: "c1b", type: "mc", marks: 2, diff: 2,
      stem: "Rowan Ltd invoiced a customer for 10 lamps at $120 each plus sales tax at 20%. The customer returned 2 lamps. What is the total of the credit note Rowan should issue?",
      options: ["$240", "$1,152", "$288", "$48"],
      answer: 2,
      wrong: { 0: "$240 is 2 x $120 with the sales tax left out; the tax charged on the returned lamps is credited too.", 1: "$1,152 is what the customer still owes after the credit note, not the credit note itself.", 3: "$48 is only the sales tax on the returned lamps." },
      why: "Credit note = 2 x $120 = $240 plus sales tax at 20% of $48 = $288. A credit note reverses both the price and the sales tax charged on the goods returned.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-15", o: "c1b", type: "mr", marks: 2, diff: 2,
      stem: "Before approving a supplier's invoice for payment, which TWO documents should the buyer check it against?",
      options: ["The supplier's statement of account", "The purchase order", "The remittance advice", "The goods received note", "The supplier's quotation to another customer"],
      answer: [1, 3],
      wrong: { 0: "A statement summarises invoices; it does not show that the goods were ordered or received.", 2: "A remittance advice is sent after approval, with the payment.", 4: "Another customer's price says nothing about this order." },
      why: "Matching the invoice to the purchase order shows the goods and prices were agreed; matching it to the goods received note shows the goods actually arrived.",
      rev: ['solve', 'fact']
    },

    // c1c: the accounting equation
    {
      id: "c1c-01", o: "c1c", type: "num", marks: 2, diff: 1,
      stem: "Hartwell Bikes has total assets of $85,000 and total liabilities of $32,000. What is the owner's capital? Give your answer to the nearest $.",
      answer: { value: 53000, dp: 0, unit: "$" },
      steps: [
        "Assets = capital + liabilities, so capital = assets - liabilities.",
        "Capital = $85,000 - $32,000 = $53,000."
      ],
      why: "Capital equals net assets: total assets less total liabilities.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-02", o: "c1c", type: "mc", marks: 2, diff: 2,
      stem: "Marta's business had capital of $40,000 at the start of the year. During the year she paid in a further $5,000, the business made a profit of $18,000 and she took drawings of $7,500. What was her capital at the end of the year?",
      options: ["$50,500", "$70,500", "$55,500", "$19,500"],
      answer: 2,
      wrong: { 0: "$50,500 leaves out the $5,000 of capital introduced.", 1: "$70,500 adds the drawings instead of deducting them.", 3: "$19,500 deducts the profit as if it were a loss." },
      why: "Closing capital = opening capital + capital introduced + profit - drawings = $40,000 + $5,000 + $18,000 - $7,500 = $55,500.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-03", o: "c1c", type: "num", marks: 2, diff: 2,
      stem: "Sorrel Design's net assets were $62,000 at the start of the year and $71,000 at the end. During the year the owner took drawings of $14,000 and introduced capital of $3,000. What was the profit for the year? Give your answer to the nearest $.",
      answer: { value: 20000, dp: 0, unit: "$" },
      steps: [
        "Increase in net assets (= increase in capital) = $71,000 - $62,000 = $9,000.",
        "Add back drawings, which reduced capital: $9,000 + $14,000 = $23,000.",
        "Take off capital introduced, which raised capital without being profit: $23,000 - $3,000 = $20,000."
      ],
      why: "Closing capital = opening capital + capital introduced + profit - drawings, so profit = increase in net assets + drawings - capital introduced.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-04", o: "c1c", type: "match", marks: 2, diff: 2,
      stem: "Match each transaction to its effect on the accounting equation.",
      rows: ["Buying inventory on credit", "Buying a van and paying by bank transfer", "Paying a supplier for goods bought on credit", "The owner taking cash for personal use"],
      cols: ["Assets down, liabilities down", "Assets up, liabilities up", "Assets down, capital down", "One asset up, another down"],
      answer: [1, 3, 0, 2],
      why: "Credit purchases raise assets and liabilities; buying a van swaps bank for a van; paying a supplier lowers bank and payables; drawings lower bank and capital.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-05", o: "c1c", type: "mc", marks: 2, diff: 2,
      stem: "Kaya Ltd sells goods that cost it $600 to a customer on credit for $900. What is the effect on Kaya's accounting equation?",
      options: ["Assets +$900, capital +$900", "Assets +$300, capital +$300", "Assets +$300, liabilities +$300", "Assets unchanged, capital +$300"],
      answer: 1,
      wrong: { 0: "This ignores the $600 of inventory that leaves the business.", 2: "The customer owes Kaya; nothing is owed by Kaya, so liabilities do not change.", 3: "Receivables rise by $900 and inventory falls by $600, so assets rise by $300." },
      why: "Receivables +$900 and inventory -$600 give assets +$300; the $300 profit raises capital by the same amount, so the equation balances.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-06", o: "c1c", type: "num", marks: 2, diff: 2,
      stem: "Isla starts a business by paying $20,000 of her own money into a business bank account. The business then borrows $10,000 from a bank, buys equipment for $8,000 paid by bank transfer, and buys inventory of $4,000 on credit. What are the business's total assets after these transactions? Give your answer to the nearest $.",
      answer: { value: 34000, dp: 0, unit: "$" },
      steps: [
        "Bank = $20,000 + $10,000 - $8,000 = $22,000.",
        "Equipment = $8,000; inventory = $4,000.",
        "Total assets = $22,000 + $8,000 + $4,000 = $34,000.",
        "Check: capital $20,000 + liabilities ($10,000 loan + $4,000 payable) = $34,000."
      ],
      why: "The equipment purchase only swaps bank for equipment; the loan and the credit purchase add assets matched by liabilities.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-07", o: "c1c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following transactions leaves total assets unchanged?",
      options: ["Paying a supplier $500", "The owner paying $500 into the business", "Taking out a $500 bank loan", "Collecting $500 owed by a customer"],
      answer: 3,
      wrong: { 0: "Bank falls with no asset gained: assets and liabilities both fall.", 1: "Bank rises and capital rises: assets increase.", 2: "Bank rises and a liability rises: assets increase." },
      why: "Collecting a receivable swaps one asset (receivables) for another (bank) of the same amount, so total assets stay the same.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-08", o: "c1c", type: "num", marks: 2, diff: 2,
      stem: "The balances of Fenwick Joinery at its year end are shown below. What is the owner's capital at that date? Give your answer to the nearest $.",
      table: { caption: "Fenwick Joinery: balances at the year end", head: ["Item", "$"], rows: [["Non-current assets", "46,000"], ["Inventory", "9,500"], ["Receivables", "7,200"], ["Bank", "3,300"], ["Payables", "6,800"], ["Bank loan", "15,000"]] },
      answer: { value: 44200, dp: 0, unit: "$" },
      steps: [
        "Total assets = $46,000 + $9,500 + $7,200 + $3,300 = $66,000.",
        "Total liabilities = $6,800 + $15,000 = $21,800.",
        "Capital = $66,000 - $21,800 = $44,200."
      ],
      why: "Capital equals net assets: all the assets less all the liabilities, including the bank loan.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-09", o: "c1c", type: "mc", marks: 2, diff: 2,
      stem: "Jarrah's capital was $30,000 at the start of the year and $36,500 at the end. The business made a profit of $15,000 and he introduced no capital. What were his drawings for the year?",
      options: ["$6,500", "$45,000", "$21,500", "$8,500"],
      answer: 3,
      wrong: { 0: "$6,500 is the increase in capital, not the drawings.", 1: "$45,000 is opening capital plus profit, the capital before drawings.", 2: "$21,500 is closing capital less profit, which ignores the opening capital." },
      why: "Closing capital = opening capital + profit - drawings, so drawings = $30,000 + $15,000 - $36,500 = $8,500.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-10", o: "c1c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following transactions change the owner's capital?",
      options: ["Paying a supplier for goods bought on credit last month", "The owner taking $200 cash for personal use", "Buying a computer for the business on credit", "Receiving cash from a credit customer", "Paying the month's electricity bill"],
      answer: [1, 4],
      wrong: { 0: "Bank and payables both fall; capital is untouched.", 2: "Assets and liabilities both rise; capital is untouched.", 3: "One asset replaces another; capital is untouched." },
      why: "Drawings reduce capital directly. An expense such as electricity reduces profit, and so capital. The others only change assets and liabilities.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-11", o: "c1c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: Capital equals total assets less total liabilities. 2: A business that makes a profit must have a higher bank balance at the end of the year. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: profit may be held as receivables, inventory or other assets, or spent on drawings or loan repayments.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: it is the accounting equation rearranged." },
      why: "Capital = assets - liabilities is always true. Profit raises net assets in some form, not necessarily the bank balance.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-12", o: "c1c", type: "num", marks: 2, diff: 3,
      stem: "During the year Odile brought her own van, worth $6,000, into her courier business and took drawings of $9,000. The business's net assets rose from $50,000 to $58,500 over the year. What was the profit for the year? Give your answer to the nearest $.",
      answer: { value: 11500, dp: 0, unit: "$" },
      steps: [
        "Increase in net assets = $58,500 - $50,000 = $8,500.",
        "Add drawings: $8,500 + $9,000 = $17,500.",
        "Deduct capital introduced (the van): $17,500 - $6,000 = $11,500."
      ],
      why: "Profit = increase in net assets + drawings - capital introduced. A van brought in by the owner is capital introduced, just as cash would be.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-13", o: "c1c", type: "mc", marks: 2, diff: 1,
      stem: "Freya brings her own car, worth $7,000, into her catering business for business use. What is the effect on the business's accounting equation?",
      options: ["Assets +$7,000, capital +$7,000", "Assets +$7,000, liabilities +$7,000", "Assets unchanged, capital +$7,000", "Assets +$7,000, profit +$7,000"],
      answer: 0,
      wrong: { 1: "The business owes the owner capital, not a liability to an outsider.", 2: "The business gains a new asset, the car.", 3: "Capital introduced is not income, so it does not increase profit." },
      why: "The car is a new asset of the business, and the owner's claim (capital introduced) rises by the same $7,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-14", o: "c1c", type: "mc", marks: 2, diff: 2,
      stem: "Pellow Ltd has total assets of $95,000 and equity of $61,000. It then repays $8,000 of its bank loan from its bank account. What are its total liabilities after the repayment?",
      options: ["$34,000", "$26,000", "$42,000", "$87,000"],
      answer: 1,
      wrong: { 0: "$34,000 is the liabilities before the repayment.", 2: "$42,000 adds the repayment to liabilities instead of deducting it.", 3: "$87,000 is total assets after the repayment, not liabilities." },
      why: "Liabilities before = $95,000 - $61,000 = $34,000. The repayment reduces bank and the loan by $8,000, leaving liabilities of $26,000; equity is unchanged.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-15", o: "c1c", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about the accounting equation true or false?",
      rows: ["Net assets always equal capital.", "Buying inventory for cash increases total assets.", "A loss for the year reduces capital.", "Taking out a bank loan increases capital."],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Capital = assets - liabilities. Buying inventory for cash swaps bank for inventory. A loss reduces capital. A loan raises assets and liabilities, not capital.",
      rev: ['solve', 'fact']
    },

    // c1d: computerised and cloud systems
    {
      id: "c1d-01", o: "c1d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following errors can an integrated computerised accounting system NOT prevent?",
      options: ["Debit entries that do not equal credit entries", "Adding up a ledger account wrongly", "Posting an invoice to the wrong customer's account", "Updating the receivables ledger but not the general ledger"],
      answer: 2,
      wrong: { 0: "The software posts both sides from one input, so debits always equal credits.", 1: "The software does the arithmetic, so totals are added correctly.", 3: "An integrated system updates every ledger from the one entry." },
      why: "The system processes whatever is entered. If the clerk chooses the wrong customer, the error passes through every ledger and report.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1d-02", o: "c1d", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are advantages of cloud accounting for a small business?",
      options: ["Records can be reached from any device with an internet connection", "No internet connection is needed", "The business's data never leaves its own premises", "The provider looks after software updates and backups", "Passwords are no longer needed"],
      answer: [0, 3],
      wrong: { 1: "Cloud systems are reached over the internet, so a connection is essential.", 2: "The data sit on the provider's servers, outside the business.", 4: "Access still needs passwords and user rights; arguably more so." },
      why: "Cloud software and data sit on the provider's servers, so authorised users can work anywhere online, and the provider runs updates and backups.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1d-03", o: "c1d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are risks a business takes on by moving its accounting to the cloud?",
      options: ["Software must be installed and updated on each office computer", "Loss of access if the internet connection fails", "Large upfront spending on its own servers", "A security breach at the provider could expose the business's data", "Staff can no longer work from home"],
      answer: [1, 3],
      wrong: { 0: "The provider hosts and updates the software, so this burden falls away.", 2: "Cloud systems replace upfront server costs with a subscription.", 4: "Cloud access usually makes working from home easier." },
      why: "Cloud records depend on a working connection and on the provider's security, since the data are held on the provider's servers.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1d-04", o: "c1d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about computerised accounting systems true or false?",
      rows: ["In an integrated system, posting a sales invoice updates both the receivables ledger and the general ledger.", "A computerised trial balance that balances may still contain errors.", "A computerised system removes the need for any review by staff.", "Passwords and user rights limit who can post or change transactions."],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "Integration updates every ledger from one input. Wrong accounts, errors of principle and omissions still balance, so staff must still review the output. Access controls restrict posting and changes.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1d-05", o: "c1d", type: "mc", marks: 2, diff: 1,
      stem: "What is the purpose of an audit trail in a computerised accounting system?",
      options: ["To keep a copy of the data off site", "To trace each entry and change to who made it", "To list the customers who owe money", "To check that total debits equal total credits"],
      answer: 1,
      wrong: { 0: "That is a backup.", 2: "That is the receivables ledger or an aged receivables listing.", 3: "The software ensures this automatically; it is not the audit trail's job." },
      why: "An audit trail lets any figure be traced back to the entries behind it and shows who entered or changed them and when.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1d-06", o: "c1d", type: "mc", marks: 2, diff: 1,
      stem: "A clerk keys in an invoice dated 31 February and the software refuses it. Which control has worked?",
      options: ["Input validation check", "Backup", "Audit trail of changes", "Password"],
      answer: 0,
      wrong: { 1: "A backup protects data against loss; it does not check input.", 2: "An audit trail records entries after they are made; it does not reject them.", 3: "A password controls who can use the system, not what they enter." },
      why: "Input validation checks data as it is entered and rejects impossible items, such as a date that does not exist.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1d-07", o: "c1d", type: "mc", marks: 2, diff: 2,
      stem: "Priya runs an online shop. She wants her bookkeeper, who lives in another city, to work on the same up-to-date records as she does. Which feature of cloud accounting meets this need most directly?",
      options: ["Double entry is completed from one input", "Input is checked by validation rules", "Reports are produced in a standard layout", "Shared online access for authorised users"],
      answer: 3,
      wrong: { 0: "Automatic double entry is a feature of any computerised system and says nothing about remote access.", 1: "Validation improves accuracy but does not let anyone work remotely.", 2: "Standard reports do not give a distant user access to live records." },
      why: "Because the data sit on the provider's servers, any authorised user with an internet connection works on the same live records.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1d-08", o: "c1d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: With cloud accounting, the business no longer needs to think about the security of its data. 2: Cloud accounting software is usually paid for by subscription. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: the business stays responsible for its data and must check the provider's security.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: subscriptions are the usual way of paying." },
      why: "Cloud software is normally rented by subscription, but responsibility for keeping data secure and lawful stays with the business.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1d-09", o: "c1d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are advantages of a computerised accounting system over a manual one?",
      options: ["Every input error is found automatically", "No source documents are needed", "Double entry is completed from one input", "Staff no longer need training", "Reports such as an aged receivables listing can be produced at any time"],
      answer: [2, 4],
      wrong: { 0: "Many input errors, such as a wrong account or amount, are not detected.", 1: "Source documents are still needed as evidence for entries.", 3: "Staff must be trained to use the software correctly." },
      why: "The software posts both sides of each entry and can produce up-to-date reports quickly whenever they are wanted.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1d-10", o: "c1d", type: "mc", marks: 2, diff: 1,
      stem: "Why does a business keep backup copies of its accounting data away from its main system?",
      options: ["To stop unauthorised staff seeing the data", "To record who changed each entry", "So lost or damaged data can be restored", "To check data as it is entered"],
      answer: 2,
      wrong: { 0: "That is the job of passwords and user rights.", 1: "That is the job of the audit trail.", 3: "That is input validation." },
      why: "A backup kept apart from the main system survives a fire, theft, hardware failure or corruption, so the records can be restored.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1d-11", o: "c1d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements about a computerised accounting system is TRUE?",
      options: ["Wrong input still gives wrong output", "It cannot produce a wrong trial balance", "It removes the need for source documents", "It cannot be used by staff to commit fraud"],
      answer: 0,
      wrong: { 1: "The trial balance will balance but can still be wrong if entries were wrong.", 2: "Entries still need documents as evidence.", 3: "A user with access can still enter false transactions; controls reduce, not remove, the risk." },
      why: "The software processes whatever is entered: wrong input gives wrong output, however accurate the processing.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1d-12", o: "c1d", type: "match", marks: 2, diff: 2,
      stem: "Match each control in a computerised system to the risk it mainly addresses.",
      rows: ["Passwords and user rights", "Regular backups", "Input validation checks", "Audit trail"],
      cols: ["Data lost after a hardware failure", "Unauthorised access to records", "Impossible or invalid data entered", "Changes that cannot be traced"],
      answer: [1, 0, 2, 3],
      why: "Passwords limit access; backups allow recovery; validation rejects bad input; the audit trail shows who did what and when.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1d-13", o: "c1d", type: "mc", marks: 2, diff: 1,
      stem: "In cloud accounting, the software and data are held on ________ and reached over the internet. Which words correctly complete this sentence?",
      options: ["the hard drive of each user's computer", "a server in the business's own office", "servers run by an outside provider", "paper ledgers kept by the provider"],
      answer: 2,
      wrong: { 0: "Data on each user's own computer is a local system, not the cloud.", 1: "A server in the business's own office is an in-house network, not the cloud.", 3: "Cloud accounting is digital; there are no paper ledgers." },
      why: "Cloud accounting means the software and data are hosted on an outside provider's servers and used over the internet.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1d-14", o: "c1d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT an advantage of a computerised accounting system over a manual one?",
      options: ["Much faster processing of large volumes", "Fewer arithmetic errors", "Errors of principle become impossible", "Up-to-date reports on request"],
      answer: 2,
      wrong: { 0: "Speed with large volumes is a real advantage.", 1: "The software does the arithmetic, so it is a real advantage.", 3: "Reports can be produced whenever needed, a real advantage." },
      why: "An error of principle (for example, a non-current asset posted as an expense) is a wrong choice of account, which the software accepts.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1d-15", o: "c1d", type: "mc", marks: 2, diff: 3,
      stem: "Kestrel Ltd is moving its accounting to the cloud. Its finance director is concerned about data protection law, because customer details will be held by the provider. Which action best addresses her concern?",
      options: ["Stop keeping any copies of the data, as the provider holds them", "Let all finance staff share one login to keep access simple", "Keep a full paper copy of every ledger instead", "Check the provider's data security and agree it in the contract"],
      answer: 3,
      wrong: { 0: "This adds risk if the provider fails and does nothing for data protection.", 1: "A shared login weakens security and destroys the audit trail of who did what.", 2: "Paper copies duplicate the data; they do not make the provider's handling lawful." },
      why: "The business remains responsible for personal data it holds, so it must check the provider's security and data location and agree them contractually.",
      rev: ['solve', 'fact']
    },

    // c1e: useful information within policies and deadlines
    {
      id: "c1e-01", o: "c1e", type: "mc", marks: 2, diff: 1,
      stem: "Which report from the accounting system helps a credit controller decide which customers to chase first?",
      options: ["The trial balance", "The purchase day book", "The aged receivables listing", "The non-current asset register"],
      answer: 2,
      wrong: { 0: "The trial balance shows total receivables, not each customer's overdue amounts.", 1: "The purchase day book lists purchases from suppliers.", 3: "The asset register lists non-current assets." },
      why: "An aged receivables listing analyses each customer's balance by how long it has been owed, showing the oldest debts to chase.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1e-02", o: "c1e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO procedures help make sure that every sale made is recorded in the accounting system?",
      options: ["Two signatures required on large payments", "Sequentially numbered sales invoices, with gaps investigated", "Password protection on the payroll module", "Matching each despatch note to a sales invoice", "Rounding invoices to the nearest dollar"],
      answer: [1, 3],
      wrong: { 0: "This controls payments out, not the completeness of sales.", 2: "This protects payroll data, not sales records.", 4: "Rounding affects accuracy, not whether sales are recorded at all." },
      why: "A numbering sequence shows if any invoice is missing, and matching every despatch to an invoice shows that every delivery has been billed.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1e-03", o: "c1e", type: "mc", marks: 2, diff: 2,
      stem: "Oduya Ltd's directors want monthly management accounts by the fifth working day of the next month, but they are usually late. Which practice would best help the finance team meet this deadline?",
      options: ["Waiting for every supplier statement before posting anything", "Posting all transactions in one batch at the year end", "Leaving bank reconciliations until the auditors arrive", "A closing timetable setting out tasks, owners and dates"],
      answer: 3,
      wrong: { 0: "Waiting for statements delays the close; invoices should be posted as they arrive.", 1: "Year-end posting means no monthly accounts at all.", 2: "Reconciliations are needed every month for reliable figures." },
      why: "A closing timetable spreads the period-end work, makes each person responsible for a task and date, and shows early if the deadline is at risk.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1e-04", o: "c1e", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about accounting information and controls true or false?",
      rows: ["Information that arrives after a decision is made has lost most of its usefulness.", "Segregation of duties means one person orders, records and pays for the same purchase.", "A credit limit policy is enforced when the system holds orders that would take a customer over its limit.", "A consistent chart of account codes helps the system produce comparable reports."],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Timeliness matters for usefulness. Segregation means splitting those tasks between different people. System checks enforce credit limits. Consistent coding puts like items in like accounts each period.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1e-05", o: "c1e", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following arrangements breaches segregation of duties?",
      options: ["One clerk posts supplier invoices, approves and pays them", "A manager approves purchase orders raised by the buyer", "The cashier banks receipts and a separate clerk posts them", "A supervisor reviews the bank reconciliation prepared by a clerk"],
      answer: 0,
      wrong: { 1: "Ordering and approving are split between two people.", 2: "Handling cash and recording it are split.", 3: "Preparation and review are split." },
      why: "One clerk recording, approving and paying invoices could pay a false invoice and hide it; those duties should be held by different people.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1e-06", o: "c1e", type: "mc", marks: 2, diff: 1,
      stem: "Information is ________ when it reaches the person who needs it in time to act on it. Which word correctly completes this sentence?",
      options: ["relevant", "timely", "complete", "verifiable"],
      answer: 1,
      wrong: { 0: "Relevant information bears on the decision, whenever it arrives.", 2: "Complete information leaves nothing material out.", 3: "Verifiable information can be checked by others." },
      why: "Timeliness means information is available while it can still influence the decision.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1e-07", o: "c1e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are deadlines set for the accounting system from outside the organisation?",
      options: ["The internal month-end closing timetable", "Submitting the sales tax return to the tax authority", "The finance director's request for a weekly cash report", "Filing the annual financial statements as the law requires", "A department head's request for a budget report"],
      answer: [1, 3],
      wrong: { 0: "The organisation sets its own closing timetable.", 2: "This is an internal request.", 4: "This is an internal request." },
      why: "The tax authority sets sales tax return dates and company law sets filing dates; the others are set within the organisation.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1e-08", o: "c1e", type: "mc", marks: 2, diff: 2,
      stem: "Saxby Ltd's policy says that any purchase over $5,000 needs a director's approval. Which feature of its accounting system would best enforce this policy?",
      options: ["The auditors review a sample of purchases once a year", "The system holds orders over $5,000 until a director approves them", "A copy of the policy is pinned up in the finance office", "The clerk notes the director's name on large invoices after payment"],
      answer: 1,
      wrong: { 0: "An annual review finds breaches long after they happen; it does not prevent them.", 2: "A notice relies on staff following it and enforces nothing.", 3: "Noting a name after payment does not show approval was given first." },
      why: "Building the authorisation limit into the system stops large orders going ahead until approved, so the policy is applied to every transaction.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1e-09", o: "c1e", type: "mc", marks: 2, diff: 1,
      stem: "Why does a business reconcile its cash book with its bank statement each month?",
      options: ["To find and correct differences and errors", "To work out the sales tax owed for the month", "To decide which customers to give credit", "To calculate the depreciation charge"],
      answer: 0,
      wrong: { 1: "Sales tax is worked out from the sales and purchase records.", 2: "Credit decisions use customer histories and credit limits.", 3: "Depreciation comes from the non-current asset records." },
      why: "A bank reconciliation explains each difference between the two records, revealing errors and omissions so the information reported is accurate.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1e-10", o: "c1e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: Cut-off procedures make sure transactions are recorded in the period they belong to. 2: A coding policy lets the system post each transaction to the correct account. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: codes tell the system which account to post to.", 1: "Statement 1 is also correct: that is what cut-off is for.", 3: "Both statements describe the procedures correctly." },
      why: "Cut-off places each transaction in the right period; a chart of account codes places it in the right account. Both make reports accurate.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1e-11", o: "c1e", type: "match", marks: 2, diff: 2,
      stem: "Match each organisational policy to what it controls.",
      rows: ["Customer credit limits", "Purchase authorisation limits", "Document retention policy", "Capitalisation threshold"],
      cols: ["How long records are kept", "Who can approve spending", "How much a customer may owe", "Which costs are treated as non-current assets"],
      answer: [2, 1, 0, 3],
      why: "Credit limits cap customer balances; authorisation limits set who approves spending; retention sets how long records are kept; a capitalisation threshold decides which purchases are recorded as non-current assets.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1e-12", o: "c1e", type: "mc", marks: 2, diff: 2,
      stem: "Mirela, a sales director, says her monthly report lists every invoice and takes hours to read. She only needs to act on customers who are over their credit limit. Which report would serve her best?",
      options: ["A full listing of every invoice, sorted by date", "The trial balance", "The sales day book for the month", "An exception report on credit limits"],
      answer: 3,
      wrong: { 0: "Sorting the same detail does not remove what she does not need.", 1: "The trial balance shows totals by account, not which customers are over their limits.", 2: "The day book lists every invoice, the detail she wants to avoid." },
      why: "An exception report shows only the items outside a set limit, giving relevant information without burying it in detail.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1e-13", o: "c1e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following help an accounting system produce accurate information?",
      options: ["Letting any user edit entries already posted", "Reconciling control accounts with the ledgers", "Posting journals without supporting documents", "Reconciling the cash book with the bank statement", "Producing more copies of each report"],
      answer: [1, 3],
      wrong: { 0: "Unrestricted editing makes errors and fraud more likely.", 2: "Unsupported journals may be wrong or false.", 4: "More copies change nothing about accuracy." },
      why: "Reconciliations compare two independent records of the same figures, so differences reveal errors to correct.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1e-14", o: "c1e", type: "mc", marks: 2, diff: 2,
      stem: "Dunlin Ltd's year ends on 30 June. Goods were received from a supplier on 29 June; the supplier's invoice is dated 3 July and was paid in August. Under a proper cut-off policy, when should the purchase be recorded?",
      options: ["In the year to 30 June, on receipt of goods", "In the next year, the period of the invoice date", "In August, when the invoice was paid", "Half in each of the two years"],
      answer: 0,
      wrong: { 1: "The invoice date does not decide the period; the goods were received before the year end.", 2: "Recording on payment ignores accruals: the purchase and payable arose in June.", 3: "There is no basis for splitting one purchase between periods." },
      why: "Cut-off records each transaction in the period in which it happened. The goods arrived on 29 June, so the purchase and payable belong to the year ended 30 June.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1e-15", o: "c1e", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following does NOT help an accounting system produce timely information?",
      options: ["Posting transactions daily as they happen", "A month-end closing timetable", "Automatic bank feeds into the cash book", "Saving all postings until the year end"],
      answer: 3,
      wrong: { 0: "Daily posting keeps the records up to date.", 1: "A timetable plans the work so reports are ready on time.", 2: "Bank feeds bring in transactions quickly." },
      why: "Leaving postings until the year end means the records are out of date for most of the year and reports cannot be produced when needed.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-16", o: "c1c", type: "mc", marks: 2, diff: 2,
      stem: "Hollin Bakery started the month with assets of $84,000 and liabilities of $31,000. During the month it bought an oven for $6,000 on credit, paid a supplier $2,500 that it had owed since the month before, and its owner, Dara Quill, took $1,200 in cash for her own use. Nothing else happened in the month. What is the owner's capital at the end of the month?",
      options: [
        "$57,800",
        "$51,800",
        "$49,300",
        "$54,200"
      ],
      answer: 1,
      wrong: { 0: "This adds the oven to capital, but a purchase on credit raises assets and liabilities by the same $6,000, leaving capital unchanged.", 2: "This treats the payment to the supplier as an expense; it lowers cash and payables equally, so capital does not move.", 3: "This adds the drawings to capital; cash taken by the owner reduces capital." },
      why: "Capital = assets - liabilities = $84,000 - $31,000 = $53,000. The credit purchase and the payment to the supplier change assets and liabilities equally; only the drawings of $1,200 reduce capital, to $51,800.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c-17", o: "c1c", type: "num", marks: 2, diff: 2,
      stem: "At 1 June, Brynmor Tools had total assets of $142,000 and capital of $95,000. In June it sold goods that had cost $8,000 to a customer on credit for $11,000, repaid $5,000 of its bank loan, and paid June's rent of $1,500 from its bank account. There were no other transactions. What are Brynmor Tools' total liabilities at 30 June? Give your answer to the nearest $.",
      answer: { value: 42000, dp: 0, unit: "$" },
      steps: [
        "Liabilities at 1 June = assets - capital = $142,000 - $95,000 = $47,000.",
        "The credit sale changes assets (inventory down $8,000, receivables up $11,000) and capital (profit $3,000), not liabilities.",
        "Repaying the loan lowers liabilities by $5,000: $47,000 - $5,000 = $42,000.",
        "Paying rent lowers cash and capital; liabilities stay at $42,000."
      ],
      why: "In the accounting equation only transactions that create or settle an obligation move liabilities. Here that is the loan repayment alone; the sale and the rent change assets and capital.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1b-16", o: "c1b", type: "mc", marks: 2, diff: 2,
      stem: "Ffion Hale orders 40 chairs from Larkspur Furniture, which sends them with a delivery note. Two days later Larkspur's accounts team sends a document asking Ffion to pay $3,200 within 30 days. Ffion returns four damaged chairs, and Larkspur sends a document reducing what she owes by $320. At the month end Larkspur sends a document listing both of these and a balance due of $2,880. In order, which three documents did Larkspur send after the delivery note?",
      options: [
        "Invoice, debit note, remittance advice",
        "Statement, credit note, invoice",
        "Invoice, credit note, statement",
        "Invoice, debit note, statement"
      ],
      answer: 2,
      wrong: { 0: "A debit note is raised by the buyer, and a remittance advice is sent by the customer with a payment, not by the seller.", 1: "This reverses the order: the invoice asks for payment first, and the statement summarises the account at the month end.", 3: "The seller reduces a customer's debt with a credit note; a debit note is the buyer's own document." },
      why: "The seller's invoice asks for payment, its credit note reduces the amount owed after a return, and its statement of account lists the month's invoices, credit notes and the balance due.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1a-16", o: "c1a", type: "mc", marks: 2, diff: 1,
      stem: "Garth Ives runs a hardware shop. In one week he (1) sells paint to a walk-in customer who pays by debit card; (2) sells timber to a builder, who will pay at the end of next month; (3) buys a new till and pays for it at once by bank transfer; and (4) receives a bill for the shop's electricity, payable within 14 days. Which of these are credit transactions?",
      options: [
        "(2) only",
        "(2) and (4) only",
        "(1), (2) and (4)",
        "(2), (3) and (4)"
      ],
      answer: 1,
      wrong: { 0: "The electricity bill is also on credit: the supply has been received and payment is made later.", 2: "A card payment at the till is a cash sale for the shop: the money is received at once.", 3: "Paying at once by bank transfer is a cash transaction, whatever the method of payment." },
      why: "A credit transaction is one where payment comes later than the goods or service. The sale to the builder and the electricity bill are both settled later; the card sale and the till paid at once are cash transactions.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1d-16", o: "c1d", type: "match", marks: 2, diff: 1,
      stem: "Sabine Kroll's design firm moves its accounting to software that a provider runs on its own external servers and that staff reach through a web browser. Her finance manager, Theo, lists what the move means for the firm. Are his statements true or false?",
      rows: [
        "Staff can post entries from anywhere with an internet connection",
        "The provider usually installs the software's updates",
        "The firm relies on the provider to keep its data secure and available",
        "The firm stays responsible for the accuracy of its own accounting records"
      ],
      cols: ["True","False"],
      answer: [0,0,0,0],
      why: "All four are true. Software held on external servers can be reached from any connected device and is kept up to date by the provider, so the firm depends on the provider's security and uptime; but recording transactions correctly remains the firm's own duty.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: []
};
