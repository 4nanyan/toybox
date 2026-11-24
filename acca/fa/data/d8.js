// ACCA FA part D8: Receivables and payables. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FA_DATA = window.ACCA_FA_DATA || {}).d8 = {
  lessons: {
    d8a: {
      cap: "Receivables, payables",
      tldr: "Receivables are amounts others owe the business, an asset; payables are amounts it owes others, a liability; both usually current.",
      icon: "handshake",
      points: [
        { h: "Receivables", t: "Amounts **owed to** the business. **Trade receivables** come from selling goods or services on credit; **other receivables** from anything else, such as selling an old machine on credit or a tax refund due." },
        { h: "Payables", t: "Amounts the business **owes**. **Trade payables** come from buying goods or services for the trade on credit; **other payables** include sales tax due to the tax authority and non-current assets bought on credit." },
        { h: "Where they appear", t: "Receivables are **current assets** and payables **current liabilities** when they are due within twelve months, as trade balances normally are." },
        { h: "Two sides of one deal", t: "One credit sale is a **receivable for the seller** and a **payable for the buyer**. The same invoice sits in the seller's receivables ledger and the buyer's payables ledger." },
        { h: "Gross of sales tax", t: "A customer owes the **whole invoice**, sales tax included: a $1,000 sale with 20% sales tax gives a receivable of **$1,200**, sales of $1,000 and sales tax payable of $200." },
        { h: "How they move", t: "Receivables rise with **credit sales** and fall with **receipts**, sales returns, write-offs and contras. Payables rise with **credit purchases** and fall with **payments**, purchase returns and contras." }
      ],
      visual: {
        kind: "compare", title: "Receivables and payables",
        cols: ["Receivables", "Payables"],
        rows: [
          { h: "What it is", cells: ["Owed to the business", "Owed by the business"] },
          { h: "Kind of balance", cells: ["Asset, debit", "Liability, credit"] },
          { h: "Trade example", cells: ["Customer's unpaid sales invoice", "Supplier's unpaid purchase invoice"] },
          { h: "Other example", cells: ["Old van sold on credit", "Sales tax due to the authority"] },
          { h: "Rises with", cells: ["Credit sales", "Credit purchases"] },
          { h: "Falls with", cells: ["Receipts, returns, write-offs", "Payments, returns"] }
        ]
      },
      terms: [
        { t: "Trade receivable", d: "An amount a customer owes for goods or services the business sold on credit in its normal trade." },
        { t: "Other receivable", d: "An amount owed to the business that does not arise from its normal sales, such as proceeds of an asset sold on credit." },
        { t: "Trade payable", d: "An amount the business owes a supplier for goods or services bought on credit for its trade." },
        { t: "Other payable", d: "An amount owed by the business outside its normal purchases, such as sales tax due or equipment bought on credit." },
        { t: "Credit sale", d: "A sale where the customer takes the goods now and pays later, creating a receivable." }
      ],
      example: {
        scenario: "Brightwater Cycles sells bikes for $2,500 plus 20% sales tax on credit, buys parts for resale for $900 on credit, and sells an old workshop lathe for $400 on credit.",
        steps: [
          "Sales tax on the bikes: $2,500 x 20% = $500.",
          "Trade receivable: the customer owes the whole invoice, $2,500 + $500 = $3,000.",
          "Sales tax payable (an other payable): $500, owed to the tax authority.",
          "Trade payable: $900, owed to the parts supplier.",
          "Other receivable: $400, owed by the buyer of the lathe, as it is not a sale of the trade."
        ],
        answer: "Current assets show trade receivables $3,000 and other receivables $400; current liabilities show trade payables $900 and sales tax payable $500."
      },
      traps: [
        { wrong: "A receivable is money the business owes.", right: "A receivable is owed to the business; what it owes is a payable." },
        { wrong: "The receivable is the sale before sales tax.", right: "The customer owes the full invoice, sales tax included." },
        { wrong: "An asset sold on credit is a trade receivable.", right: "It is an other receivable: it does not come from the business's normal sales." },
        { wrong: "Rent paid in advance is a receivable from the landlord.", right: "It is a prepayment, shown as a current asset in its own right, not money the landlord owes back." }
      ],
      check: {
        q: "A supplier's invoice for goods bought on credit and not yet paid is which of the following?",
        options: ["A trade payable", "A trade receivable", "Revenue"],
        answer: 0,
        why: "The business owes the supplier for goods bought for its trade on credit, so the unpaid invoice is a trade payable."
      }
    },
    d8b: {
      cap: "Credit control",
      tldr: "Credit can win sales but costs money and risks bad debts, so firms set credit limits and watch an aged receivables analysis.",
      icon: "shield",
      points: [
        { h: "Why give credit", t: "Offering credit can **attract customers** who would otherwise buy elsewhere, **raise sales** and keep the business **competitive** where rivals offer credit." },
        { h: "What credit costs", t: "Cash arrives **later**, so the business may need an **overdraft** (interest); some customers **never pay** (irrecoverable debts); chasing debts costs **staff time** and administration." },
        { h: "Before giving credit", t: "Check a new customer's creditworthiness: **trade references** from its other suppliers, a **bank reference**, a **credit agency report** and its published financial statements." },
        { h: "Credit limit", t: "The **highest balance** a customer may owe at any time. An order that would take the balance above the limit is **held** until the customer pays or the limit is formally reviewed." },
        { h: "Credit period", t: "The **number of days** a customer is allowed before payment is due, such as 30 days from the invoice date. It is not the same as the limit." },
        { h: "Aged receivables analysis", t: "A list of each customer's balance **split by how long it has been owed** (for example 0-30, 31-60, 61-90 and over 90 days). It shows who is late and which debts may not be recovered." },
        { h: "Using the analysis", t: "Old balances are **chased** (reminders, calls, stopping supplies), reviewed for **write-off** and considered when setting the **allowance for receivables**." }
      ],
      visual: {
        kind: "flow", title: "Credit control from first order to collection",
        steps: [
          { h: "Check the customer", t: "References, credit agency report, accounts" },
          { h: "Set terms", t: "Credit limit and credit period" },
          { h: "Check each order", t: "Hold orders that break the limit" },
          { h: "Age the balances", t: "Aged receivables analysis each month" },
          { h: "Chase or write off", t: "Reminders, stop supplies, write off" }
        ]
      },
      terms: [
        { t: "Credit limit", d: "The maximum balance a customer is allowed to owe the business at any one time." },
        { t: "Credit period", d: "The time a customer is allowed between the invoice and payment." },
        { t: "Aged receivables analysis", d: "A report splitting each customer's balance by the length of time each part has been outstanding." },
        { t: "Trade reference", d: "A statement from another supplier of a customer about how reliably the customer pays." },
        { t: "Credit control", d: "The policies and work that decide who gets credit, on what terms, and how debts are collected." }
      ],
      example: {
        scenario: "Corran Supplies gives Delph Cafe a credit limit of $6,000 and 30 days to pay. Delph owes $4,700, of which $1,100 is 45 days old. Delph orders goods worth $1,800.",
        steps: [
          "Balance if the order is accepted: $4,700 + $1,800 = $6,500.",
          "Excess over the limit: $6,500 - $6,000 = $500.",
          "The aged analysis shows $1,100 in the 31-60 day band: past the 30-day credit period.",
          "Corran holds the order and asks Delph to pay the overdue $1,100.",
          "Once paid, the balance would be $4,700 - $1,100 + $1,800 = $5,400, within the limit."
        ],
        answer: "The order breaks the limit by $500 and part of the balance is overdue, so it waits until Delph pays the $1,100."
      },
      traps: [
        { wrong: "The credit limit is the days a customer has to pay.", right: "That is the credit period; the limit is a maximum balance in $." },
        { wrong: "Longer credit periods reduce receivables.", right: "Customers pay later, so receivables and the risk of non-payment rise." },
        { wrong: "A long-standing customer can always exceed its limit.", right: "An order over the limit is held until payment or a formal review of the limit." },
        { wrong: "An aged analysis lists customers by total balance.", right: "It splits each balance by how long it has been owed." }
      ],
      check: {
        q: "What does an aged receivables analysis show?",
        options: ["Each customer's balance split by how long it has been owed", "The sales made to each customer in the year", "Each supplier's balance and its due date"],
        answer: 0,
        why: "The analysis splits receivables into age bands so the business can see which customers are late and chase them."
      }
    },
    d8c: {
      cap: "Irrecoverable debts",
      tldr: "A debt that will not be paid is written off: Dr Irrecoverable debts expense, Cr Receivables; cash later recovered reduces the expense.",
      icon: "warning",
      points: [
        { h: "When to write off", t: "A debt is written off when there is **no reasonable expectation** of recovering it: the customer is bankrupt, has vanished, or the cost of chasing exceeds the amount." },
        { h: "The entry", t: "**Dr Irrecoverable debts expense, Cr Receivables** (the control account), and credit the customer's personal account. The asset is removed and an expense charged." },
        { h: "Effect on the statements", t: "Profit **falls** by the amount written off and receivables (current assets) fall by the same amount. Cash is **unchanged**: no money moves." },
        { h: "Part payment", t: "If a customer pays part in final settlement, only the **unpaid remainder** is written off." },
        { h: "Debt recovered later", t: "Cash received for a debt written off in an earlier period: reinstate it (**Dr Receivables, Cr Irrecoverable debts expense**), then record the receipt (**Dr Bank, Cr Receivables**)." },
        { h: "Net effect of a recovery", t: "Overall **Dr Bank, Cr Irrecoverable debts expense**: cash rises, this year's expense falls. Receivables end unchanged, and last year's statements are not reopened." },
        { h: "Order at the year end", t: "Write off irrecoverable debts **first**, then work out the allowance for receivables on the balance that is left." }
      ],
      visual: {
        kind: "compare", title: "Writing off and recovering a debt",
        cols: ["Debit", "Credit", "Profit"],
        rows: [
          { h: "Debt written off", cells: ["Irrecoverable debts expense", "Receivables", "Down"] },
          { h: "Recovered: reinstate", cells: ["Receivables", "Irrecoverable debts expense", "Up"] },
          { h: "Recovered: cash in", cells: ["Bank", "Receivables", "No effect"] },
          { h: "Recovery, net", cells: ["Bank", "Irrecoverable debts expense", "Up"] }
        ]
      },
      terms: [
        { t: "Irrecoverable debt", d: "A receivable the business has no reasonable expectation of collecting, so it is removed from the books." },
        { t: "Irrecoverable debts expense", d: "The expense account in profit or loss charged with debts written off and with changes in the allowance for receivables." },
        { t: "Write off", d: "To remove a balance from the accounts because it no longer represents a recoverable asset." },
        { t: "Debt recovered", d: "Cash received from a customer whose debt was written off in an earlier period." }
      ],
      example: {
        scenario: "Ashgrove Print has receivables of $36,400 at 31 December. Customer Pell, owing $1,250, has gone bankrupt with nothing to pay. In the year Ashgrove also received $380 from a customer whose debt it wrote off two years ago.",
        steps: [
          "Write off Pell: Dr Irrecoverable debts expense $1,250, Cr Receivables $1,250.",
          "Receivables after the write-off: $36,400 - $1,250 = $35,150.",
          "Recovery, net entry: Dr Bank $380, Cr Irrecoverable debts expense $380.",
          "The recovery does not change the closing receivables: it was reinstated and paid in the same step.",
          "Irrecoverable debts expense: $1,250 - $380 = $870."
        ],
        answer: "Receivables in the statement of financial position are $35,150 (before any allowance) and the irrecoverable debts expense is $870."
      },
      traps: [
        { wrong: "Writing off a debt reduces cash.", right: "No cash moves; receivables and profit fall." },
        { wrong: "A recovered debt is added to sales.", right: "It is credited to the irrecoverable debts expense, reducing the expense." },
        { wrong: "A recovery reopens last year's accounts.", right: "It is recorded in the period the cash is received." },
        { wrong: "The whole balance is written off after a part payment.", right: "Only the part that will not be paid is written off." }
      ],
      check: {
        q: "Which entry writes off an irrecoverable debt?",
        options: ["Dr Irrecoverable debts expense, Cr Receivables", "Dr Receivables, Cr Irrecoverable debts expense", "Dr Irrecoverable debts expense, Cr Bank"],
        answer: 0,
        why: "Writing off charges an expense (debit) and removes the asset (credit receivables); no cash is paid."
      }
    },
    d8d: {
      cap: "Receivables allowance",
      tldr: "The allowance cuts receivables to what is expected to be collected; only its increase or decrease goes to profit or loss.",
      icon: "layers",
      points: [
        { h: "Why an allowance", t: "Some debts may not be collected though none is certain yet. An **allowance for receivables** reduces receivables to the amount the business expects to collect." },
        { h: "Work it out last", t: "First write off irrecoverable debts. Then the **closing allowance** is the required percentage (or estimate) of the **receivables that remain**." },
        { h: "Only the movement", t: "Profit or loss takes the **change** in the allowance: closing allowance less opening allowance, not the closing balance itself." },
        { h: "An increase", t: "**Dr Irrecoverable debts expense, Cr Allowance for receivables** with the increase. Profit falls." },
        { h: "A decrease", t: "**Dr Allowance for receivables, Cr Irrecoverable debts expense** with the decrease. The expense falls, so profit rises (it may even leave a credit on the expense account)." },
        { h: "A credit balance", t: "The allowance account carries a **credit balance** from year to year. It is not a liability: it is set against receivables." },
        { h: "In the statement of financial position", t: "Current assets show **receivables less the allowance**, the net amount: for example $50,000 - $2,500 = $47,500." }
      ],
      visual: {
        kind: "flow", title: "Year-end receivables, step by step",
        steps: [
          { h: "Receivables per ledger", t: "Balance before adjustments" },
          { h: "Write off bad debts", t: "Dr Irrecoverable debts expense, Cr Receivables" },
          { h: "Closing allowance", t: "Required % of what remains" },
          { h: "Movement to P or L", t: "Closing less opening allowance" },
          { h: "Net receivables", t: "Receivables less closing allowance" }
        ]
      },
      terms: [
        { t: "Allowance for receivables", d: "An amount set against receivables for debts that may not be collected, carried as a credit balance." },
        { t: "Movement in the allowance", d: "The closing allowance less the opening allowance; the only part charged or credited to profit or loss." },
        { t: "Net receivables", d: "Receivables less the allowance, the figure shown in current assets." },
        { t: "Irrecoverable debts expense", d: "The profit or loss account charged with write-offs and the movement in the allowance, and credited with recoveries." }
      ],
      example: {
        scenario: "Kilbride Ltd has receivables of $72,000 before adjustments. A debt of $2,000 is to be written off. The allowance should be 3% of receivables; the opening allowance is $1,900.",
        steps: [
          "Write off: $72,000 - $2,000 = $70,000 receivables remaining.",
          "Closing allowance: $70,000 x 3% = $2,100.",
          "Movement: $2,100 - $1,900 = $200 increase: Dr Irrecoverable debts expense $200, Cr Allowance $200.",
          "Irrecoverable debts expense for the year: $2,000 + $200 = $2,200.",
          "Net receivables: $70,000 - $2,100 = $67,900."
        ],
        answer: "Profit or loss is charged $2,200 and current assets show receivables of $67,900 net of the allowance."
      },
      traps: [
        { wrong: "Charge the whole closing allowance to profit or loss.", right: "Only the movement from the opening allowance is charged or credited." },
        { wrong: "Take the percentage before writing off bad debts.", right: "Write off first, then apply the percentage to the remaining receivables." },
        { wrong: "The allowance is a current liability.", right: "It is deducted from receivables in current assets." },
        { wrong: "A fall in the allowance is an expense.", right: "A decrease is credited to the expense account and raises profit." },
        { wrong: "Post the allowance to the receivables ledger control account.", right: "It has its own account; customer accounts and the control account change only for debts written off." }
      ],
      check: {
        q: "The allowance for receivables rises from $800 to $1,000. What is charged to profit or loss for the allowance?",
        options: ["$200", "$1,000", "$1,800"],
        answer: 0,
        why: "Only the movement in the allowance, $1,000 - $800 = $200, is charged to profit or loss."
      }
    },
    d8e: {
      cap: "Contras",
      tldr: "When a firm both buys from and sells to one party, the smaller balance is set off: Dr Payables, Cr Receivables.",
      icon: "arrows",
      points: [
        { h: "When it arises", t: "A business may **sell to** and **buy from** the same party, so it is owed money by them (a receivable) and owes them money (a payable)." },
        { h: "Setting off", t: "With the other party's **agreement**, the two balances are set off against each other so only the **difference** is paid. This set-off is a **contra**." },
        { h: "How much", t: "The contra is at most the **smaller** of the two balances. After it, one balance is nil and the other shows only the difference." },
        { h: "The entry", t: "**Dr Payables control, Cr Receivables control**. In the personal ledgers: debit the party's account in the payables ledger, credit its account in the receivables ledger." },
        { h: "Where it starts", t: "A contra is first recorded in the **journal**, as no other book of prime entry covers it." },
        { h: "Effect", t: "Receivables (current assets) and payables (current liabilities) fall by the **same amount**. Cash, profit and net assets are **unchanged**." }
      ],
      visual: {
        kind: "compare", title: "A contra of $600 with one party",
        cols: ["Before", "Contra", "After"],
        rows: [
          { h: "Receivable (they owe us)", cells: ["$600", "Cr $600", "$0"] },
          { h: "Payable (we owe them)", cells: ["$1,000", "Dr $600", "$400"] },
          { h: "Cash to settle", cells: ["Two payments", "None", "We pay $400"] }
        ]
      },
      terms: [
        { t: "Contra", d: "An entry that sets off what a party owes the business against what the business owes that party." },
        { t: "Receivables control account", d: "The general ledger account showing the total owed by all credit customers." },
        { t: "Payables control account", d: "The general ledger account showing the total owed to all credit suppliers." },
        { t: "Set-off", d: "Settling two opposite debts between the same parties by cancelling the smaller against the larger." }
      ],
      example: {
        scenario: "Rennick Joinery sells offcuts to Strand Timber and buys timber from it. At 30 June Strand owes Rennick $1,450 and Rennick owes Strand $3,200. They agree a contra.",
        steps: [
          "The contra is the smaller balance: $1,450.",
          "Journal: Dr Payables control $1,450, Cr Receivables control $1,450.",
          "Strand's account in the receivables ledger: $1,450 - $1,450 = nil.",
          "Strand's account in the payables ledger: $3,200 - $1,450 = $1,750.",
          "Rennick pays Strand $1,750 to settle both balances."
        ],
        answer: "Receivables and payables both fall by $1,450, and Rennick owes Strand $1,750."
      },
      traps: [
        { wrong: "The contra is the larger balance.", right: "It can be no more than the smaller balance, or one side would turn negative." },
        { wrong: "Dr Receivables, Cr Payables.", right: "The entry reduces both: Dr Payables, Cr Receivables." },
        { wrong: "A contra changes profit.", right: "It only cancels an asset against a liability; profit is unchanged." }
      ],
      check: {
        q: "A customer owes $300 and the business owes the same party $500. They agree a contra. What does the business then owe?",
        options: ["$200", "$500", "$800"],
        answer: 0,
        why: "The contra is the smaller balance, $300, so the business still owes $500 - $300 = $200."
      }
    },
    d8f: {
      cap: "Supplier statements",
      tldr: "A supplier statement lists what the supplier thinks it is owed; reconcile it to the payables ledger, correcting only real errors.",
      icon: "search",
      points: [
        { h: "What it is", t: "A **supplier statement** is sent by the supplier, usually monthly. It lists invoices, credit notes and payments on the account and the **balance the supplier says is owed**." },
        { h: "Why reconcile", t: "It is **outside evidence** of the payable. Comparing it with the supplier's account in the payables ledger finds **errors** before payment and supports the year-end payables figure." },
        { h: "Timing differences", t: "Items recorded by one side but not yet by the other at the statement date: a **payment in transit** or **goods and invoice in transit**. They clear by themselves and need **no correction**." },
        { h: "Errors to correct", t: "Mistakes in the **business's own ledger** (an invoice posted twice, a wrong amount, a supplier credit note held but not recorded) are corrected there first." },
        { h: "Which way", t: "Payment in transit: the **statement is higher**. Supplier's invoice not yet received: **statement higher**. Goods returned and recorded by the business, not yet credited by the supplier: **statement higher**." },
        { h: "Supplier's errors", t: "If the statement is wrong (an invoice for goods never delivered), the business **does not change its ledger**: it asks the supplier for a **credit note** or correction." },
        { h: "Statements you send", t: "A business sends its own customers statements too; to each customer that is a supplier statement to reconcile with its payables ledger." }
      ],
      visual: {
        kind: "flow", title: "Reconciling a supplier statement",
        steps: [
          { h: "Ledger balance", t: "Supplier's account in the payables ledger" },
          { h: "Correct own errors", t: "Wrong amounts, omissions, double postings" },
          { h: "Add timing items", t: "Payments and invoices in transit" },
          { h: "Agree to statement", t: "Any difference left is investigated" }
        ]
      },
      terms: [
        { t: "Supplier statement", d: "A document from a supplier listing transactions on the account and the balance it says is owed." },
        { t: "Supplier statement reconciliation", d: "A working that explains every difference between the supplier's statement and the supplier's account in the payables ledger." },
        { t: "Timing difference", d: "An item recorded by one party before the other at the statement date; it needs no correction." },
        { t: "Payment in transit", d: "A payment sent by the business but not yet received or recorded by the supplier at the statement date." }
      ],
      example: {
        scenario: "At 31 March Hollin Bakery's payables ledger shows $4,180 owed to Mere Mills. Mere's statement shows $5,820. Hollin finds an invoice of $920 posted as $290; a $1,200 payment sent on 30 March, not on the statement; and a $190 credit note from Mere, received and not recorded.",
        steps: [
          "Correct Hollin's own errors: $4,180 + ($920 - $290) - $190 = $4,620.",
          "The corrected ledger balance is $4,620.",
          "Add the payment in transit, which Mere has not yet recorded: $4,620 + $1,200 = $5,820.",
          "Compare with the statement: $5,820 agrees with Mere's $5,820, so every difference is explained."
        ],
        answer: "Hollin's corrected payable is $4,620; the $1,200 payment in transit explains the rest of the difference, and needs no entry."
      },
      traps: [
        { wrong: "Change the ledger to match the statement.", right: "Only the business's own errors are corrected; timing items and supplier errors are not." },
        { wrong: "A payment in transit makes the ledger higher.", right: "The business has recorded it and the supplier not yet, so the statement is higher." },
        { wrong: "The business prepares the supplier statement.", right: "The supplier sends it; the business reconciles it to its payables ledger." }
      ],
      check: {
        q: "Who sends a supplier statement?",
        options: ["The supplier, to its customer", "The customer, to its supplier", "The bank, to the business"],
        answer: 0,
        why: "A supplier sends its credit customer a statement of the account; the customer reconciles it with its payables ledger."
      }
    }
  },
  questions: [
    // d8a: examples of receivables and payables
    {
      id: "d8a-01", o: "d8a", type: "match", marks: 2, diff: 1,
      stem: "How should each of these items of Tarrant Fabrics be classified at its year end?",
      rows: ["Amount owed by a customer for curtains sold on credit", "Unpaid invoice from a supplier of cloth for resale", "Rolls of cloth held in the warehouse", "Sales tax collected and due to the tax authority"],
      cols: ["Receivable", "Payable", "Neither"],
      answer: [0, 1, 2, 1],
      why: "What customers owe is a receivable; what the business owes a supplier or the tax authority is a payable. Cloth held is inventory, an asset but not a receivable.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8a-02", o: "d8a", type: "mc", marks: 2, diff: 2,
      stem: "Fairholm Dairies sells an old delivery van to a dealer for $3,000, to be paid next month. How is the $3,000 owed by the dealer classified at the year end?",
      options: ["Trade receivable", "Other receivable", "Trade payable", "Revenue"],
      answer: 1,
      wrong: { 0: "Trade receivables arise from the dairy's normal sales of goods; selling a van is not its trade.", 2: "The dealer owes Fairholm, so this is an asset, not an amount Fairholm owes.", 3: "Disposal proceeds are not revenue from the business's trade; the amount owed is an asset." },
      why: "An amount owed to the business from outside its normal sales, such as proceeds of a non-current asset sold on credit, is an other receivable.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8a-03", o: "d8a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are payables of Marlow Ltd at its year end?",
      options: ["Stationery bought on credit and not yet paid for", "Cash held in the office till", "Sales tax owed to the tax authority", "Amount owed by a customer", "Rent paid in advance to the landlord"],
      answer: [0, 2],
      wrong: { 1: "Cash is an asset held by the business, not an amount it owes.", 3: "A customer's debt is owed to Marlow: a receivable.", 4: "Rent paid in advance is a prepayment, an asset." },
      why: "Payables are amounts the business owes: the unpaid stationery supplier and the sales tax due to the authority.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8a-04", o: "d8a", type: "mc", marks: 2, diff: 1,
      stem: "Trade receivables due within the business's normal 30-day credit terms are shown in the statement of financial position as which of the following?",
      options: ["Non-current assets", "Current liabilities", "Current assets", "Equity"],
      answer: 2,
      wrong: { 0: "Non-current assets are held for use over more than a year; trade debts are collected within months.", 1: "Receivables are owed to the business: an asset, not a liability.", 3: "Equity is the owners' interest, not an amount owed by customers." },
      why: "Trade receivables are assets expected to be collected within twelve months, so they are current assets.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8a-05", o: "d8a", type: "mc", marks: 2, diff: 1,
      stem: "A trade payable arises when a business ________. Which words correctly complete this sentence?",
      options: ["sells goods to a customer on credit", "buys goods for resale from a supplier on credit", "pays a supplier in advance", "receives a loan from its bank"],
      answer: 1,
      wrong: { 0: "Selling on credit creates a receivable, not a payable.", 2: "Paying in advance creates an asset (a prepayment), not an amount owed.", 3: "A bank loan is a liability, but it is a loan, not a trade payable." },
      why: "A trade payable is an amount owed to a supplier for goods or services bought on credit for the business's trade.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8a-06", o: "d8a", type: "num", marks: 2, diff: 2,
      stem: "The balances below were extracted from the ledgers of Ingleby Garden Centre at its year end. What figure should be shown for trade receivables? Give your answer to the nearest $.",
      table: { caption: "Ingleby Garden Centre: balances at the year end", head: ["Balance", "$"], rows: [["Bourne Landscapes (customer)", "4,200"], ["Castle Nurseries (supplier of plants)", "2,750"], ["Delve Hotels (customer)", "1,850"], ["Loan to an employee, repayable next month", "600"], ["Ewart Parks (customer)", "3,300"]] },
      answer: { value: 9350, dp: 0, unit: "$" },
      steps: [
        "Trade receivables are amounts owed by credit customers: Bourne, Delve and Ewart.",
        "$4,200 + $1,850 + $3,300 = $9,350.",
        "Castle Nurseries is a supplier (a trade payable) and the employee loan is an other receivable, so both are left out."
      ],
      why: "Only customers' balances from the trade are trade receivables. Amounts owed to suppliers are payables, and an employee loan is an other receivable.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8a-07", o: "d8a", type: "mc", marks: 2, diff: 2,
      stem: "Orrin Tools sells goods with a list price of $2,000 on credit. Sales tax at 20% is charged on the invoice. What amount does the customer owe Orrin?",
      options: ["$1,600", "$2,000", "$2,400", "$400"],
      answer: 2,
      wrong: { 0: "Sales tax has been deducted from the price instead of added to it.", 1: "Sales tax has been left out: the customer owes the whole invoice, tax included.", 3: "This is only the sales tax, which Orrin owes the tax authority." },
      why: "The receivable is the gross invoice: $2,000 + 20% sales tax of $400 = $2,400. Sales are $2,000 and $400 is a payable to the tax authority.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8a-08", o: "d8a", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about receivables and payables true or false?",
      rows: ["A receivable is an asset of the business.", "A payable is an amount the business is owed.", "Sales tax a business must pay to the tax authority is a payable.", "A supplier's invoice paid in full is still a payable."],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Receivables are amounts owed to the business, assets. Payables are amounts it owes, including sales tax due. Once an invoice is paid in full nothing is owed, so it is no longer a payable.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8a-09", o: "d8a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a receivable of Penrose Opticians?",
      options: ["An insurance claim agreed by the insurer and not yet paid", "A loan to an employee repayable next month", "An amount due to the landlord for last month's rent", "Fees owed by a patient for glasses supplied"],
      answer: 2,
      wrong: { 0: "The insurer owes Penrose the agreed claim, so it is an other receivable.", 1: "The employee owes Penrose the loan: an other receivable.", 3: "The patient owes Penrose for goods supplied: a trade receivable." },
      why: "Rent owed to the landlord is an amount Penrose must pay, a payable. The other three are amounts owed to Penrose.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8a-10", o: "d8a", type: "mc", marks: 2, diff: 1,
      stem: "Kestrel Ltd buys goods on credit from Lark Ltd. How does the unpaid invoice appear in each company's books?",
      options: ["Receivable for Kestrel; payable for Lark", "Payable for Kestrel; receivable for Lark", "Payable for both companies", "Receivable for both companies"],
      answer: 1,
      wrong: { 0: "This reverses the two: the buyer owes the money, the seller is owed it.", 2: "Lark is owed the money, so for Lark it is an asset, not a liability.", 3: "Kestrel owes the money, so for Kestrel it is a liability." },
      why: "One credit sale gives the buyer a payable and the seller a receivable: Kestrel owes Lark.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8a-11", o: "d8a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: Trade payables due within twelve months are current liabilities. 2: Receivables include amounts a business owes its suppliers. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: amounts owed to suppliers are payables.", 2: "Statement 2 is false: receivables are amounts owed to the business, not by it.", 3: "Statement 1 is true: trade payables are normally settled within a year." },
      why: "Trade payables are normally due within a year, so they are current liabilities. Amounts owed to suppliers are payables, never receivables.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8a-12", o: "d8a", type: "match", marks: 2, diff: 2,
      stem: "Selby Hardware is a retailer. How should each of these year-end balances be classified?",
      rows: ["Invoice sent to a builder for tools sold on credit", "Sales tax charged to customers and due to the tax authority", "Paint for resale bought on credit", "Proceeds due from selling an old forklift"],
      cols: ["Trade receivable", "Other receivable", "Trade payable", "Other payable"],
      answer: [0, 3, 2, 1],
      why: "Selling tools is Selby's trade (trade receivable) and buying paint for resale its trade purchases (trade payable). Sales tax due to the tax authority is owed outside Selby's trade purchases (other payable); the forklift's proceeds are an other receivable.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8a-13", o: "d8a", type: "mc", marks: 2, diff: 1,
      stem: "A customer of Wexley Florists pays $800 it owed by bank transfer. Which entry does Wexley make?",
      options: ["Dr Receivables $800, Cr Bank $800", "Dr Bank $800, Cr Sales $800", "Dr Bank $800, Cr Receivables $800", "Dr Payables $800, Cr Bank $800"],
      answer: 2,
      wrong: { 0: "Debit and credit are swapped: cash rises (debit) and the debt falls (credit).", 1: "The sale was recorded when the goods were sold on credit; crediting sales again counts it twice.", 3: "This records a payment to a supplier, not a receipt from a customer." },
      why: "The receipt increases the bank balance (debit) and clears what the customer owed (credit receivables).",
      rev: ['solve', 'fact']
    },
    {
      id: "d8a-14", o: "d8a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following transactions reduces the trade payables of Cardew Bakers?",
      options: ["Buying flour on credit", "Receiving cash from a café that owes for bread", "Paying a supplier's invoice by bank transfer", "Selling bread to a hotel on credit"],
      answer: 2,
      wrong: { 0: "A credit purchase increases trade payables.", 1: "A receipt from a customer reduces receivables, not payables.", 3: "A credit sale increases receivables." },
      why: "Paying a supplier settles an amount owed, so trade payables fall (Dr Payables, Cr Bank).",
      rev: ['solve', 'fact']
    },
    {
      id: "d8a-15", o: "d8a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are receivables of Quarry Lane Consulting at its year end?",
      options: ["Fees billed to a client and not yet paid", "A bank overdraft", "A sales tax refund due from the tax authority", "An amount owed to an office cleaning firm", "Capital paid in by the owner"],
      answer: [0, 2],
      wrong: { 1: "An overdraft is owed to the bank, a liability.", 3: "Quarry Lane owes the cleaning firm: a payable.", 4: "Capital is the owner's interest in the business, not an amount owed to it." },
      why: "The client owes billed fees (a trade receivable) and the tax authority owes the refund (an other receivable); both are amounts owed to the business.",
      rev: ['solve', 'fact']
    },

    // d8b: credit, credit limits and aged receivables
    {
      id: "d8b-01", o: "d8b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are benefits to a business of selling on credit?",
      options: ["More customers may buy, raising sales", "Cash is received sooner than from cash sales", "Some customers may never pay", "It can compete with rivals that offer credit", "Less administration is needed to collect money"],
      answer: [0, 3],
      wrong: { 1: "Credit delays cash: it arrives after the credit period, not sooner.", 2: "Non-payment is a cost of credit, not a benefit.", 4: "Credit adds work: invoicing, monitoring and chasing debts." },
      why: "Credit attracts customers who would otherwise buy elsewhere and keeps the business in line with competitors that offer it, so sales can rise.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8b-02", o: "d8b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are costs or risks of selling on credit?",
      options: ["Higher sales volumes", "Irrecoverable debts from customers who do not pay", "Interest on an overdraft needed while cash is awaited", "Customers paying at the time of sale"],
      answer: [1, 2],
      wrong: { 0: "Higher sales are a benefit of credit, not a cost.", 3: "Paying at the time of sale is a cash sale, which carries no credit risk." },
      why: "Credit delays cash, which may have to be financed by borrowing, and some customers may never pay, giving irrecoverable debts.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8b-03", o: "d8b", type: "mc", marks: 2, diff: 1,
      stem: "What is a customer's credit limit?",
      options: ["The number of days the customer has to pay", "The largest single invoice the customer may receive", "The discount offered for paying early", "The highest balance the customer may owe at any time"],
      answer: 3,
      wrong: { 0: "That is the credit period, not the limit.", 1: "The limit applies to the whole balance owed, not to one invoice.", 2: "That is a settlement discount, an incentive to pay early." },
      why: "A credit limit caps the total a customer may owe at any one time; orders that would take the balance above it are held.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8b-04", o: "d8b", type: "num", marks: 2, diff: 2,
      stem: "Halston Paper gives its customer Ivo Print a credit limit of $12,000. Ivo owes $9,450 and places an order for goods worth $3,800 on credit. By how much would Ivo's balance exceed its credit limit if the order were accepted? Give your answer to the nearest $.",
      answer: { value: 1250, dp: 0, unit: "$" },
      steps: [
        "Balance after the order: $9,450 + $3,800 = $13,250.",
        "Excess over the limit: $13,250 - $12,000 = $1,250."
      ],
      why: "The credit limit applies to the whole balance owed, so the new order is added to the existing balance and compared with the limit.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8b-05", o: "d8b", type: "mc", marks: 2, diff: 1,
      stem: "An aged receivables analysis shows which of the following?",
      options: ["Each customer's balance split by how long it has been owed", "Each customer's credit limit and total sales for the year", "Amounts owed to suppliers by due date", "Receivables ranked from largest to smallest balance"],
      answer: 0,
      wrong: { 1: "Limits and sales may be shown alongside, but the analysis is about the age of balances.", 2: "Amounts owed to suppliers are payables; the analysis covers receivables.", 3: "Ranking by size ignores age, which is the point of the analysis." },
      why: "An aged receivables analysis splits each balance into age bands, such as 0-30 or over 90 days, to show which debts are overdue.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8b-06", o: "d8b", type: "mc", marks: 2, diff: 1,
      stem: "The time a customer is allowed between receiving an invoice and paying it is the ________. Which words correctly complete this sentence?",
      options: ["credit limit", "credit period", "aged analysis", "settlement discount"],
      answer: 1,
      wrong: { 0: "The credit limit is a maximum balance in $, not a time.", 2: "An aged analysis is a report of balances by age.", 3: "A settlement discount is a price reduction for paying early." },
      why: "The credit period, such as 30 days, is the time allowed before payment falls due.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8b-07", o: "d8b", type: "num", marks: 2, diff: 2,
      stem: "Below is an extract from Garvie Electrical's aged receivables analysis at 30 September. What is the total of balances that have been owed for more than 60 days? Give your answer to the nearest $.",
      table: { caption: "Garvie Electrical: aged receivables at 30 September ($)", head: ["Customer", "0-30 days", "31-60 days", "61-90 days", "Over 90 days"], rows: [["Abbot Homes", "1,200", "800", "0", "0"], ["Brannigan Ltd", "0", "650", "400", "300"], ["Coyle Lettings", "2,100", "0", "0", "0"], ["Dunmore Builders", "500", "0", "900", "1,150"]] },
      answer: { value: 2750, dp: 0, unit: "$" },
      steps: [
        "More than 60 days means the 61-90 and over 90 columns.",
        "61-90 days: $400 + $900 = $1,300.",
        "Over 90 days: $300 + $1,150 = $1,450.",
        "Total: $1,300 + $1,450 = $2,750."
      ],
      why: "An aged analysis is read by its bands: balances older than 60 days are the 61-90 and over 90 day columns added together.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8b-08", o: "d8b", type: "mc", marks: 2, diff: 2,
      stem: "Lomond Office Supplies gives 30 days' credit. From the aged analysis below, which customer's balance gives the MOST cause for concern about recovery?",
      table: { caption: "Lomond Office Supplies: aged receivables ($)", head: ["Customer", "Total", "0-30 days", "31-60 days", "Over 60 days"], rows: [["Arden Ltd", "9,000", "9,000", "0", "0"], ["Birk & Co", "3,400", "600", "300", "2,500"], ["Cairn plc", "5,200", "2,700", "2,500", "0"], ["Dee Studio", "700", "0", "700", "0"]] },
      options: ["Arden Ltd", "Birk & Co", "Cairn plc", "Dee Studio"],
      answer: 1,
      wrong: { 0: "Arden has the largest balance, but all of it is within the 30-day credit period.", 2: "Part of Cairn's balance is a little late, but none is over 60 days.", 3: "Dee's balance is a little overdue and small, with nothing over 60 days." },
      why: "The older a debt, the less likely it is to be paid. Birk owes $2,500 that is more than 60 days old, over twice the credit period, the oldest debt in the list.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8b-09", o: "d8b", type: "match", marks: 2, diff: 1,
      stem: "When would a credit controller normally take each of these actions?",
      rows: ["Taking up trade references", "Sending reminder letters", "Obtaining a credit agency report", "Stopping further supplies to a slow payer"],
      cols: ["Before credit is first given", "Once a debt is overdue"],
      answer: [0, 1, 0, 1],
      why: "References and agency reports test creditworthiness before credit is granted. Reminders and stopping supplies are used to collect debts that are already late.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8b-10", o: "d8b", type: "mc", marks: 2, diff: 2,
      stem: "Priya is the credit controller at Tanfield Steel. A new customer she knows nothing about asks to buy on credit and wants a balance of up to $20,000. Which is the MOST appropriate first step for Priya?",
      options: ["Accept the order, as a large first order shows commitment", "Refuse all credit, as the customer is new", "Obtain references and a credit report, then set a limit", "Grant $20,000 and review it after a year"],
      answer: 2,
      wrong: { 0: "The size of an order says nothing about the customer's ability to pay.", 1: "Refusing outright may lose a good customer; creditworthiness should be checked first.", 3: "A year of unchecked credit risks a large irrecoverable debt." },
      why: "Creditworthiness is checked before credit is given, through trade and bank references and a credit agency report, and the limit is set from the results.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8b-11", o: "d8b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about credit control true or false?",
      rows: ["An aged receivables analysis helps to identify debts that may not be recovered.", "A credit limit is the number of days a customer has to pay.", "Offering customers longer to pay usually reduces the receivables balance.", "Trade references are obtained from a customer's other suppliers."],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "Old balances in an aged analysis signal doubtful debts, and trade references come from other suppliers. The limit is a maximum balance, not a period, and longer credit increases receivables.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8b-12", o: "d8b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: Selling on credit lengthens the time between making a sale and receiving the cash. 2: A business that sells only for cash cannot have irrecoverable debts from its customers. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also true: a cash sale leaves no balance owed.", 1: "Statement 1 is also true: cash arrives only after the credit period.", 3: "Both statements are true." },
      why: "Credit delays cash until the customer pays. With cash sales no customer owes anything, so no customer debt can become irrecoverable.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8b-13", o: "d8b", type: "mc", marks: 2, diff: 2,
      stem: "Rowan Textiles gives 30 days' credit. Its aged analysis at 31 May is below. What total of these balances is still within the credit period?",
      table: { caption: "Rowan Textiles: aged receivables at 31 May ($)", head: ["Customer", "0-30 days", "31-60 days", "Over 60 days"], rows: [["Faber Ltd", "3,600", "1,400", "0"], ["Gwent Mills", "2,250", "0", "500"], ["Hale & Son", "0", "1,900", "750"]] },
      options: ["$4,550", "$10,400", "$9,150", "$5,850"],
      answer: 3,
      wrong: { 0: "This adds the overdue bands (31-60 and over 60 days) instead of the current one.", 1: "This is the whole balance, overdue amounts included.", 2: "This also counts the 31-60 day band, which is past the 30-day credit period." },
      why: "With 30 days' credit, only the 0-30 day band is within the credit period: $3,600 + $2,250 + $0 = $5,850.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8b-14", o: "d8b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is LEAST likely to reduce a business's irrecoverable debts?",
      options: ["Checking creditworthiness before giving credit", "Setting a credit limit for every customer", "Chasing overdue balances promptly", "Giving all customers longer to pay"],
      answer: 3,
      wrong: { 0: "Checking customers first keeps credit away from poor payers.", 1: "Limits cap how much any one customer can fail to pay.", 2: "Prompt chasing collects debts before customers get into difficulty." },
      why: "Longer credit leaves debts outstanding for longer and raises the balance at risk, so it does nothing to reduce irrecoverable debts.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8b-15", o: "d8b", type: "mc", marks: 2, diff: 2,
      stem: "Saltney Foods' customer Mercer Deli has a credit limit of $7,000 and owes $5,600, of which $1,500 is overdue. Mercer orders goods worth $2,000. Under a normal credit policy, what should Saltney do?",
      options: ["Accept the order, as Mercer is a long-standing customer", "Hold the order until Mercer pays or the limit is reviewed", "Write off Mercer's overdue $1,500", "Accept the order and raise the limit to $8,000 itself"],
      answer: 1,
      wrong: { 0: "Accepting would take Mercer to $7,600, over its limit, while part of its debt is overdue.", 2: "An overdue debt is chased; it is written off only when it is not expected to be recovered.", 3: "A limit is changed only by a formal review, not raised to fit an order." },
      why: "The order would take the balance to $7,600, above the $7,000 limit, so it is held until Mercer pays the overdue amount or the limit is formally reviewed.",
      rev: ['solve', 'fact']
    },

    // d8c: irrecoverable debts written off and recovered
    {
      id: "d8c-01", o: "d8c", type: "mc", marks: 2, diff: 1,
      stem: "Bracken Hire learns that a customer owing $640 has been declared bankrupt and nothing will be paid. Which entry writes off the debt?",
      options: ["Dr Receivables $640, Cr Irrecoverable debts expense $640", "Dr Irrecoverable debts expense $640, Cr Receivables $640", "Dr Sales $640, Cr Receivables $640", "Dr Irrecoverable debts expense $640, Cr Bank $640"],
      answer: 1,
      wrong: { 0: "Debit and credit are swapped: this increases receivables and reduces the expense.", 2: "The sale did happen; the loss is an expense, not a reduction of sales revenue.", 3: "No cash is paid when a debt is written off; it is the receivable that is removed." },
      why: "Writing off charges the loss to profit or loss (Dr Irrecoverable debts expense) and removes the asset (Cr Receivables).",
      rev: ['solve', 'fact']
    },
    {
      id: "d8c-02", o: "d8c", type: "match", marks: 2, diff: 2,
      stem: "Cleve Traders receives $450 from a customer whose debt it wrote off two years ago. What is the net effect of the entries on each account?",
      rows: ["Bank", "Irrecoverable debts expense", "Receivables", "Sales"],
      cols: ["Debit", "Credit", "No entry"],
      answer: [0, 1, 2, 2],
      why: "The debt is reinstated (Dr Receivables, Cr Irrecoverable debts expense) and the cash recorded (Dr Bank, Cr Receivables). Receivables net to nil, leaving Dr Bank, Cr Irrecoverable debts expense; sales are untouched.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8c-03", o: "d8c", type: "num", marks: 2, diff: 1,
      stem: "Before year-end adjustments, Dalby Ltd's receivables total $48,300. Two customer debts, of $750 and $1,150, are to be written off as irrecoverable. There is no allowance for receivables. What figure is shown for receivables in the statement of financial position? Give your answer to the nearest $.",
      answer: { value: 46400, dp: 0, unit: "$" },
      steps: [
        "Debts written off: $750 + $1,150 = $1,900.",
        "Receivables: $48,300 - $1,900 = $46,400."
      ],
      why: "Writing off credits receivables, so the debts are removed from the asset before it is reported.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8c-04", o: "d8c", type: "mc", marks: 2, diff: 2,
      stem: "In the year Eskdale Ltd wrote off debts totalling $1,900 and received $300 from a customer whose debt was written off in an earlier year. There is no allowance for receivables. What is the irrecoverable debts expense for the year?",
      options: ["$2,200", "$1,900", "$300", "$1,600"],
      answer: 3,
      wrong: { 0: "The recovery has been added to the expense instead of deducted from it.", 1: "The $300 recovery has been ignored; it reduces the expense.", 2: "This is only the recovery, without the write-offs." },
      why: "Write-offs are charged and the recovery credited to the same expense account: $1,900 - $300 = $1,600.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8c-05", o: "d8c", type: "mc", marks: 2, diff: 1,
      stem: "Fenby Crafts writes off a debt of $500 as irrecoverable. What is the effect on its financial statements?",
      options: ["Profit down $500; net assets down $500", "Profit down $500; net assets unchanged", "Profit unchanged; net assets down $500", "Profit down $500; cash down $500"],
      answer: 0,
      wrong: { 1: "Receivables, an asset, fall, so net assets fall too.", 2: "The write-off is an expense, so profit falls.", 3: "No cash moves when a debt is written off." },
      why: "Dr Irrecoverable debts expense cuts profit by $500 and Cr Receivables cuts assets, and so net assets, by $500.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8c-06", o: "d8c", type: "mc", marks: 2, diff: 1,
      stem: "A debt is written off as irrecoverable when ________. Which words correctly complete this sentence?",
      options: ["it is one day past its due date", "the customer asks for more time to pay", "it is included in the allowance for receivables", "there is no reasonable expectation of recovering it"],
      answer: 3,
      wrong: { 0: "A late debt is chased; being overdue alone does not make it irrecoverable.", 1: "A request for time suggests delay, not that the debt will never be paid.", 2: "Doubtful debts covered by the allowance are still expected to be pursued; they are not written off." },
      why: "A debt is written off when the business no longer reasonably expects to collect it, for example because the customer is bankrupt or cannot be traced.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8c-07", o: "d8c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about irrecoverable debts true or false?",
      rows: ["Writing off a debt reduces the business's cash.", "Writing off a debt reduces current assets.", "A debt recovered after being written off reduces that year's irrecoverable debts expense.", "A debt recovered after being written off is added to sales revenue."],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "A write-off removes a receivable (a current asset) but moves no cash. A later recovery is credited to the irrecoverable debts expense in the year the cash arrives, not to sales.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8c-08", o: "d8c", type: "num", marks: 2, diff: 2,
      stem: "Gilmour Plumbing's receivables control account shows $27,850 before adjustments. Customer Hart, owing $920, has emigrated and cannot be traced. During the year Gilmour also received and recorded $410 from a customer whose debt it wrote off last year. What are Gilmour's receivables after writing off Hart's debt? Give your answer to the nearest $.",
      answer: { value: 26930, dp: 0, unit: "$" },
      steps: [
        "Write off Hart: $27,850 - $920 = $26,930.",
        "The $410 recovery was reinstated and paid within the year, so it has no effect on the closing receivables."
      ],
      why: "Only the new write-off reduces receivables. A recovered debt is reinstated and cleared by the cash received, so it leaves receivables unchanged.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8c-09", o: "d8c", type: "mc", marks: 2, diff: 2,
      stem: "How is cash received from a debt written off in an earlier year treated in the current year's statement of profit or loss?",
      options: ["It is credited to sales revenue", "It is credited to the irrecoverable debts expense", "It is ignored, as it relates to an earlier year", "It is credited to the allowance for receivables"],
      answer: 1,
      wrong: { 0: "The sale was recorded when it was made; this is the recovery of a loss, not a new sale.", 2: "The cash arrives this year, so it is recorded this year; earlier statements are not reopened.", 3: "The allowance covers doubtful debts still owed; this debt was already written off." },
      why: "The debt is reinstated with a credit to the irrecoverable debts expense and then cleared by the cash, so the recovery reduces this year's expense.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8c-10", o: "d8c", type: "mc", marks: 2, diff: 2,
      stem: "Hulme Packaging's customer Ionis owes $2,000. Ionis goes into liquidation and the liquidator pays $600 in full and final settlement. What amount should Hulme write off?",
      options: ["$600", "$2,000", "$1,400", "$2,600"],
      answer: 2,
      wrong: { 0: "This is the amount received, which is recorded as a receipt, not written off.", 1: "The $600 received reduces the debt; only the rest is lost.", 3: "The payment has been added to the debt instead of deducted." },
      why: "The cash received clears $600 of the debt (Dr Bank, Cr Receivables); the unpaid $2,000 - $600 = $1,400 is written off.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8c-11", o: "d8c", type: "num", marks: 2, diff: 2,
      stem: "The transactions below affected Jessop Ltd's irrecoverable debts in the year. There is no allowance for receivables. What is the irrecoverable debts expense in the statement of profit or loss? Give your answer to the nearest $.",
      table: { caption: "Jessop Ltd: irrecoverable debts in the year", head: ["Item", "$"], rows: [["Debt of Kemble Ltd written off", "1,350"], ["Debt of Lacey & Co written off", "870"], ["Cash received from a debt written off two years ago", "240"]] },
      answer: { value: 1980, dp: 0, unit: "$" },
      steps: [
        "Write-offs: $1,350 + $870 = $2,220.",
        "Less the recovery credited to the expense: $2,220 - $240 = $1,980."
      ],
      why: "Write-offs are debited to the irrecoverable debts expense, and a recovery of a debt written off earlier is credited to it.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8c-12", o: "d8c", type: "mc", marks: 2, diff: 1,
      stem: "Consider these two statements about writing off an irrecoverable debt. 1: It reduces current assets. 2: It reduces the bank balance. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 1 is true and statement 2 false: no cash moves.", 2: "Statement 2 is false: the write-off is a book entry with no payment.", 3: "Statement 1 is true: receivables, a current asset, fall." },
      why: "Dr Irrecoverable debts expense, Cr Receivables reduces receivables, a current asset; the bank account is not touched.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8c-13", o: "d8c", type: "mc", marks: 2, diff: 3,
      stem: "Kirkby Ltd's bookkeeper recorded a $300 irrecoverable debt write-off as Dr Receivables $300, Cr Irrecoverable debts expense $300. What is the effect of this error on profit?",
      options: ["Overstated by $300", "Understated by $600", "Overstated by $600", "No effect"],
      answer: 2,
      wrong: { 0: "Reversing the sides doubles the error: the $300 expense is missing and $300 has been credited instead.", 1: "The expense has been reduced, not increased, so profit is too high, not too low.", 3: "The expense account was used, so profit is affected." },
      why: "The expense should be debited $300 but was credited $300, a $600 swing, so the expense is $600 too low and profit $600 too high.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8c-14", o: "d8c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about a debt recovered after it was written off in an earlier year are correct?",
      options: ["The debt may first be reinstated in receivables, then the cash recorded against it", "The earlier year's financial statements are reopened to reverse the write-off", "The net effect is to increase cash and reduce the irrecoverable debts expense", "The recovery increases sales revenue for the year"],
      answer: [0, 2],
      wrong: { 1: "The recovery is recorded in the year the cash is received; earlier statements are not changed.", 3: "No new sale has been made; the credit goes to the irrecoverable debts expense." },
      why: "Reinstating (Dr Receivables, Cr Irrecoverable debts expense) then recording the receipt (Dr Bank, Cr Receivables) nets to Dr Bank, Cr Irrecoverable debts expense.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8c-15", o: "d8c", type: "mc", marks: 2, diff: 2,
      stem: "Lyne Motors' irrecoverable debts expense account for the year is shown below. There is no allowance for receivables. What is the balance transferred to profit or loss?",
      table: { caption: "Irrecoverable debts expense account", head: ["Debit", "$", "Credit", "$"], rows: [["Receivables (Ng)", "1,560", "Bank (debt recovered)", "350"], ["Receivables (Oduya)", "420", "", ""]] },
      options: ["$1,630 credit", "$2,330 debit", "$1,980 debit", "$1,630 debit"],
      answer: 3,
      wrong: { 0: "The size is right but the side is wrong: debits exceed credits, so it is a debit balance (an expense).", 1: "The recovery has been added to the write-offs instead of deducted.", 2: "The recovery on the credit side has been left out." },
      why: "Debits $1,560 + $420 = $1,980 less the credit of $350 leaves a debit balance of $1,630, the expense charged to profit or loss.",
      rev: ['solve', 'fact']
    },

    // d8d: allowance for receivables
    {
      id: "d8d-01", o: "d8d", type: "num", marks: 2, diff: 2,
      stem: "At its year end Marston Ltd has receivables of $60,000, after writing off irrecoverable debts. The allowance for receivables is to be 5% of receivables. The allowance brought forward is $2,200. What is the charge to profit or loss for the change in the allowance? Give your answer to the nearest $.",
      answer: { value: 800, dp: 0, unit: "$" },
      steps: [
        "Closing allowance: $60,000 x 5% = $3,000.",
        "Increase: $3,000 - $2,200 = $800, charged to the irrecoverable debts expense."
      ],
      why: "Only the movement in the allowance, closing less opening, goes to profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8d-02", o: "d8d", type: "mc", marks: 2, diff: 2,
      stem: "Norbury Ltd's receivables are $84,500 before adjustments. A debt of $2,500 is to be written off, and an allowance of 4% of receivables is required. What is the net receivables figure in the statement of financial position?",
      options: ["$81,120", "$78,720", "$82,000", "$78,620"],
      answer: 1,
      wrong: { 0: "The $2,500 debt has not been written off: $84,500 less 4% of $84,500.", 2: "The allowance has not been deducted from receivables.", 3: "The allowance has been worked out on the balance before the write-off ($3,380)." },
      why: "Write off first: $84,500 - $2,500 = $82,000. Allowance $82,000 x 4% = $3,280. Net receivables $82,000 - $3,280 = $78,720.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8d-03", o: "d8d", type: "mc", marks: 2, diff: 1,
      stem: "Orme Textiles needs to increase its allowance for receivables by $450. Which entry records this?",
      options: ["Dr Allowance for receivables $450, Cr Irrecoverable debts expense $450", "Dr Irrecoverable debts expense $450, Cr Receivables $450", "Dr Irrecoverable debts expense $450, Cr Allowance for receivables $450", "Dr Receivables $450, Cr Allowance for receivables $450"],
      answer: 2,
      wrong: { 0: "Debit and credit are swapped: this records a decrease in the allowance.", 1: "This writes off a debt; an allowance is kept in its own account and receivables are untouched.", 3: "Receivables are not increased; the allowance is set against them." },
      why: "An increase in the allowance is an extra expense (debit) and a larger credit balance on the allowance account.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8d-04", o: "d8d", type: "match", marks: 2, diff: 2,
      stem: "Pelham Ltd's allowance for receivables is to fall by $600. Which entry is made in each account?",
      rows: ["Allowance for receivables", "Irrecoverable debts expense", "Receivables", "Bank"],
      cols: ["Debit", "Credit", "No entry"],
      answer: [0, 1, 2, 2],
      why: "A decrease reduces the allowance's credit balance (debit it) and is credited to the irrecoverable debts expense, raising profit. Receivables and cash do not change.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8d-05", o: "d8d", type: "num", marks: 2, diff: 3,
      stem: "Quinton Ltd wrote off irrecoverable debts of $1,800 in the year. Its receivables after the write-offs are $52,000, and the allowance for receivables is to be 5% of them. The allowance brought forward is $3,500. What is the total irrecoverable debts expense for the year? Give your answer to the nearest $.",
      answer: { value: 900, dp: 0, unit: "$" },
      steps: [
        "Closing allowance: $52,000 x 5% = $2,600.",
        "Movement: $2,600 - $3,500 = $900 decrease, credited to the expense.",
        "Total expense: $1,800 write-offs - $900 = $900."
      ],
      why: "The expense account takes the write-offs and the movement in the allowance; a fall in the allowance is credited, reducing the expense.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8d-06", o: "d8d", type: "mc", marks: 2, diff: 1,
      stem: "How is the allowance for receivables presented in the statement of financial position?",
      options: ["Deducted from receivables in current assets", "As a current liability", "As a non-current liability", "Added to receivables in current assets"],
      answer: 0,
      wrong: { 1: "The allowance is not owed to anyone; it reduces the value of an asset.", 2: "It is not a liability of any kind.", 3: "Adding it would overstate what customers are expected to pay." },
      why: "The allowance reduces receivables to the amount expected to be collected, so receivables are shown net of it in current assets.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8d-07", o: "d8d", type: "mc", marks: 2, diff: 1,
      stem: "Profit or loss is charged or credited with ________ of the allowance for receivables. Which words correctly complete this sentence?",
      options: ["the closing balance", "the opening balance", "the movement in the balance", "the opening and closing balances added together"],
      answer: 2,
      wrong: { 0: "Charging the whole closing balance would count again the part charged in earlier years.", 1: "The opening balance was charged in earlier years.", 3: "Adding the balances has no meaning; only the change belongs to this year." },
      why: "The opening allowance was charged in earlier years, so only this year's increase or decrease goes to profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8d-08", o: "d8d", type: "num", marks: 2, diff: 2,
      stem: "Rydal Ltd's receivables are $38,400 before writing off a debt of $1,400. The allowance for receivables is to be 3% of receivables. What is the closing allowance for receivables? Give your answer to the nearest $.",
      answer: { value: 1110, dp: 0, unit: "$" },
      steps: [
        "Receivables after the write-off: $38,400 - $1,400 = $37,000.",
        "Closing allowance: $37,000 x 3% = $1,110."
      ],
      why: "The allowance is worked out on receivables after irrecoverable debts are written off, as the written-off debt is no longer owed.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8d-09", o: "d8d", type: "mc", marks: 2, diff: 2,
      stem: "Selwood Ltd's allowance for receivables was $4,000 last year end and is to be $3,250 this year end. What is the effect on this year's irrecoverable debts expense?",
      options: ["Increased by $750", "Increased by $3,250", "Reduced by $750", "Reduced by $4,000"],
      answer: 2,
      wrong: { 0: "The direction is wrong: the allowance falls, so the expense falls.", 1: "The closing balance has been charged instead of the movement.", 3: "The opening balance has been reversed without setting up the closing one." },
      why: "The allowance falls by $4,000 - $3,250 = $750: Dr Allowance, Cr Irrecoverable debts expense, so the expense falls by $750.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8d-10", o: "d8d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the allowance for receivables true or false?",
      rows: ["The allowance account normally has a credit balance.", "A decrease in the allowance increases profit.", "The allowance is worked out before irrecoverable debts are written off.", "Setting up an allowance reduces the amount customers legally owe."],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "The allowance is a credit set against receivables, and a decrease is credited to the expense, raising profit. It is worked out after write-offs, and it is only an estimate: customers still owe the full amount.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8d-11", o: "d8d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: The allowance for receivables is calculated after irrecoverable debts have been written off. 2: The allowance for receivables account normally has a debit balance. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: the allowance carries a credit balance; statement 1 is true.", 2: "Statement 2 is false: the allowance reduces an asset, so it has a credit balance.", 3: "Statement 1 is true: debts written off are no longer in receivables." },
      why: "Debts are written off first and the allowance taken on what remains. The allowance is credited when set up, so it has a credit balance.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8d-12", o: "d8d", type: "num", marks: 2, diff: 2,
      stem: "Tilford Ltd keeps an allowance for receivables of 5% of year-end receivables. Its receivables, after writing off irrecoverable debts, are shown below. What is the charge to profit or loss for the change in the allowance in year 2? Give your answer to the nearest $.",
      table: { caption: "Tilford Ltd: year-end receivables", head: ["Year end", "Receivables $"], rows: [["Year 1", "40,000"], ["Year 2", "46,000"]] },
      answer: { value: 300, dp: 0, unit: "$" },
      steps: [
        "Allowance at the end of year 1: $40,000 x 5% = $2,000.",
        "Allowance at the end of year 2: $46,000 x 5% = $2,300.",
        "Increase charged in year 2: $2,300 - $2,000 = $300."
      ],
      why: "Each year profit or loss takes only the change in the allowance; the year 1 allowance was charged in year 1.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8d-13", o: "d8d", type: "mc", marks: 2, diff: 3,
      stem: "Tobias, a sole trader, has year-end receivables of $25,600, including $600 owed by a customer in liquidation who will pay nothing. The allowance for receivables is to be 2.5% of receivables; the opening allowance is $520. What is the total irrecoverable debts expense for the year?",
      options: ["$720", "$1,225", "$105", "$705"],
      answer: 3,
      wrong: { 0: "The allowance has been taken on $25,600, before the $600 was written off.", 1: "The whole closing allowance ($625) has been charged instead of the movement.", 2: "The $600 write-off has been left out of the expense." },
      why: "Write off $600, leaving $25,000. Closing allowance $25,000 x 2.5% = $625, an increase of $105. Expense $600 + $105 = $705.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8d-14", o: "d8d", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following increase the irrecoverable debts expense for the year?",
      options: ["Writing off a debt", "An increase in the allowance for receivables", "A decrease in the allowance for receivables", "Recovering a debt written off last year", "A customer paying on time"],
      answer: [0, 1],
      wrong: { 2: "A decrease in the allowance is credited to the expense, reducing it.", 3: "A recovery is credited to the expense, reducing it.", 4: "A customer paying reduces receivables and does not touch the expense." },
      why: "Write-offs and increases in the allowance are both debited to the irrecoverable debts expense.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8d-15", o: "d8d", type: "mc", marks: 2, diff: 1,
      stem: "Uplands Ltd's allowance for receivables is lower at this year end than at the last. What is the effect of the change in the allowance on this year's profit?",
      options: ["Profit is reduced", "Profit is unchanged, as only receivables change", "Profit is unchanged, as the allowance is a liability", "Profit is increased"],
      answer: 3,
      wrong: { 0: "A fall in the allowance is credited to the expense; it is an increase that reduces profit.", 1: "The movement in the allowance goes through the irrecoverable debts expense, so profit changes.", 2: "The allowance is not a liability, and its movement is taken to profit or loss." },
      why: "A decrease in the allowance is debited to the allowance and credited to the irrecoverable debts expense, so the expense falls and profit rises.",
      rev: ['solve', 'fact']
    },

    // d8e: contras
    {
      id: "d8e-01", o: "d8e", type: "mc", marks: 2, diff: 1,
      stem: "Vernon Ltd agrees with Wold Ltd, which is both a customer and a supplier, to set off $700 of their balances. Which entry records the contra in Vernon's general ledger?",
      options: ["Dr Receivables $700, Cr Payables $700", "Dr Payables $700, Cr Bank $700", "Dr Sales $700, Cr Purchases $700", "Dr Payables $700, Cr Receivables $700"],
      answer: 3,
      wrong: { 0: "Debit and credit are swapped: this would increase both balances.", 1: "No cash is paid for the set-off part; that is what the contra avoids.", 2: "The sales and purchases were recorded when they happened; the contra settles balances." },
      why: "A contra reduces both what Wold owes Vernon (Cr Receivables) and what Vernon owes Wold (Dr Payables).",
      rev: ['solve', 'fact']
    },
    {
      id: "d8e-02", o: "d8e", type: "num", marks: 2, diff: 1,
      stem: "Yarrow Kitchens sells to and buys from Quill Fittings. Quill owes Yarrow $1,850 and Yarrow owes Quill $2,300. They agree to set off the largest amount possible. What is the amount of the contra? Give your answer to the nearest $.",
      answer: { value: 1850, dp: 0, unit: "$" },
      steps: [
        "The contra can be no more than the smaller of the two balances.",
        "Smaller balance: $1,850 (what Quill owes Yarrow)."
      ],
      why: "Setting off more than the smaller balance would turn that balance the other way, so the contra is the smaller of the two.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8e-03", o: "d8e", type: "mc", marks: 2, diff: 2,
      stem: "After the contra between Yarrow Kitchens and Quill Fittings (Quill owed $1,850; Yarrow owed $2,300; the largest possible amount set off), what is the balance between them in Yarrow's books?",
      options: ["$450 receivable from Quill", "$450 payable to Quill", "$4,150 payable to Quill", "$2,300 payable to Quill"],
      answer: 1,
      wrong: { 0: "The size is right but the side is wrong: Yarrow owed the larger amount, so Yarrow still owes Quill.", 2: "The two balances have been added instead of set off.", 3: "This ignores the contra altogether." },
      why: "$1,850 is set off, clearing Quill's debt and leaving Yarrow owing $2,300 - $1,850 = $450, a payable.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8e-04", o: "d8e", type: "match", marks: 2, diff: 1,
      stem: "Which entry does a contra make in each of these general ledger accounts?",
      rows: ["Receivables control", "Payables control", "Bank", "Sales revenue"],
      cols: ["Debit", "Credit", "No entry"],
      answer: [1, 0, 2, 2],
      why: "A contra is Dr Payables control, Cr Receivables control. No money moves and no income is earned, so bank and sales are untouched.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8e-05", o: "d8e", type: "mc", marks: 2, diff: 1,
      stem: "A contra entry is made when ________. Which words correctly complete this sentence?",
      options: ["a customer cannot pay and its debt is written off", "a business sells to and buys from the same party and both agree to set off balances", "a supplier sends a credit note for returned goods", "a customer pays more than it owes"],
      answer: 1,
      wrong: { 0: "That is an irrecoverable debt write-off.", 2: "A credit note for returns is a purchase return, recorded through the purchase returns day book.", 3: "An overpayment leaves a credit on the customer's account; nothing is set off." },
      why: "A contra sets a receivable off against a payable of the same party, by agreement, so only the difference is paid.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8e-06", o: "d8e", type: "mc", marks: 2, diff: 2,
      stem: "Whitby Glass records a contra of $1,200. What is the effect on its statement of financial position?",
      options: ["Current assets and current liabilities both fall by $1,200; net assets unchanged", "Current assets fall by $1,200; net assets fall by $1,200", "Current liabilities fall by $1,200; net assets rise by $1,200", "Current assets and current liabilities both rise by $1,200"],
      answer: 0,
      wrong: { 1: "Payables fall by the same amount, so net assets do not change.", 2: "Receivables fall by the same amount, so net assets do not change.", 3: "A contra reduces both balances; it never increases them." },
      why: "Dr Payables, Cr Receivables reduces a liability and an asset by the same amount, leaving net assets and profit unchanged.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8e-07", o: "d8e", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about contras true or false?",
      rows: ["A contra changes the business's profit.", "A contra reduces both receivables and payables.", "A contra needs the agreement of the other party.", "A contra may be larger than the smaller of the two balances."],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "A contra cancels an asset against a liability, so profit is unchanged and both balances fall. It needs the other party's agreement and cannot exceed the smaller balance.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8e-08", o: "d8e", type: "num", marks: 2, diff: 2,
      stem: "Before contras, Arkwright Ltd's receivables control account shows a debit balance of $41,200. Contras are agreed with two parties that are both customers and suppliers: $1,300 with Baird Ltd and $560 with Corby & Co. What is the balance on the receivables control account after the contras? Give your answer to the nearest $.",
      answer: { value: 39340, dp: 0, unit: "$" },
      steps: [
        "Total contras: $1,300 + $560 = $1,860.",
        "Each contra is credited to receivables control: $41,200 - $1,860 = $39,340."
      ],
      why: "A contra is credited to the receivables control account, reducing what customers owe.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8e-09", o: "d8e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: A contra is recorded in the party's accounts in both the receivables ledger and the payables ledger. 2: A contra is first recorded in the journal. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also true: no day book covers a contra, so the journal is used.", 1: "Statement 1 is also true: both personal accounts of the party change.", 3: "Both statements are true." },
      why: "The contra changes both personal accounts of the party (credit its receivables account, debit its payables account), and its book of prime entry is the journal.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8e-10", o: "d8e", type: "mc", marks: 2, diff: 3,
      stem: "Denholm Ltd's bookkeeper recorded a $500 contra as Dr Receivables control $500, Cr Payables control $500. What is the effect of this error on the two control accounts?",
      options: ["Both overstated by $500", "Both understated by $1,000", "Both correct; only the ledgers differ", "Both overstated by $1,000"],
      answer: 3,
      wrong: { 0: "Each balance was increased by $500 instead of reduced by $500: a $1,000 difference.", 1: "The balances were increased, so they are too high, not too low.", 2: "Both control accounts were posted on the wrong side, so both are wrong." },
      why: "Each control account should have fallen by $500 but rose by $500, so receivables and payables are each overstated by $1,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8e-11", o: "d8e", type: "mc", marks: 2, diff: 1,
      stem: "Hamid runs a bakery. He buys flour on credit from Glenrise Mills and sells bread on credit to its staff canteen. Glenrise owes Hamid $640 and Hamid owes Glenrise $1,020. They agree a contra. How much must Hamid then pay Glenrise to settle?",
      options: ["$1,020", "$380", "$640", "$1,660"],
      answer: 1,
      wrong: { 0: "This ignores the contra: $640 of the payable is settled by set-off.", 2: "This is the amount set off, not what is left to pay.", 3: "The balances have been added instead of set off." },
      why: "The contra is the smaller balance, $640, so Hamid pays the difference: $1,020 - $640 = $380.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8e-12", o: "d8e", type: "mc", marks: 2, diff: 2,
      stem: "The transactions on Ellwood Ltd's payables control account in March are below. What is the closing balance?",
      table: { caption: "Ellwood Ltd: payables in March", head: ["Item", "$"], rows: [["Balance at 1 March", "18,750"], ["Credit purchases", "6,400"], ["Payments to suppliers", "7,100"], ["Contra with receivables control", "920"]] },
      options: ["$18,530", "$17,130", "$18,970", "$18,050"],
      answer: 1,
      wrong: { 0: "Purchases and payments are on the wrong sides: purchases increase payables and payments reduce them.", 2: "The contra has been added to payables instead of deducted.", 3: "The contra has been left out." },
      why: "Payables rise with purchases and fall with payments and contras: $18,750 + $6,400 - $7,100 - $920 = $17,130, a credit balance.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8e-13", o: "d8e", type: "mc", marks: 2, diff: 1,
      stem: "What is the main reason for two businesses to agree a contra?",
      options: ["To raise both businesses' profits", "To remove a debt that will never be paid", "To avoid each paying the other the overlapping amount", "To increase the credit limit each gives the other"],
      answer: 2,
      wrong: { 0: "A contra settles balances; it does not change profit.", 1: "A debt that will not be paid is written off, not set off.", 3: "Credit limits are set by credit control, not by a contra." },
      why: "Setting off the balances means only the difference is paid, saving two payments for the same amount.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8e-14", o: "d8e", type: "mr", marks: 2, diff: 2,
      stem: "Fulton Ltd agrees a contra with Garth Ltd, which is both its customer and its supplier. Which TWO entries does Fulton make in its personal ledgers?",
      options: ["Credit Garth's account in the receivables ledger", "Debit Garth's account in the payables ledger", "Debit Garth's account in the receivables ledger", "Credit Garth's account in the payables ledger"],
      answer: [0, 1],
      wrong: { 2: "Debiting the receivables account would increase what Garth owes.", 3: "Crediting the payables account would increase what Fulton owes." },
      why: "Both balances fall: Garth's receivables account (a debit balance) is credited and its payables account (a credit balance) is debited.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8e-15", o: "d8e", type: "mc", marks: 2, diff: 2,
      stem: "Hexham Ltd's customer Vane Ltd owes it $2,950, and Hexham owes Vane $2,180 for supplies. What is the largest contra that can be made?",
      options: ["$2,950", "$770", "$2,180", "$5,130"],
      answer: 2,
      wrong: { 0: "This is the larger balance; setting it off would leave a debit on Hexham's payable to Vane.", 1: "This is the difference left after the contra, not the contra itself.", 3: "The two balances have been added." },
      why: "A contra can be no more than the smaller balance, here $2,180, which clears the payable and leaves Vane owing $770.",
      rev: ['solve', 'fact']
    },

    // d8f: supplier statements and their reconciliation
    {
      id: "d8f-01", o: "d8f", type: "mc", marks: 2, diff: 1,
      stem: "What is a supplier statement?",
      options: ["A list of a supplier's invoices, credit notes and payments with the balance it says is owed", "The supplier's account in the business's payables ledger", "An invoice sent by a supplier for goods delivered", "A list of all suppliers' balances at the year end"],
      answer: 0,
      wrong: { 1: "That is the business's own record; the statement comes from the supplier.", 2: "An invoice covers one sale; the statement summarises the account.", 3: "A list of all balances is drawn from the payables ledger, not sent by a supplier." },
      why: "A supplier statement is the supplier's own summary of the account, sent to the customer, showing the balance it believes is owed.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8f-02", o: "d8f", type: "mc", marks: 2, diff: 1,
      stem: "Why does a business reconcile supplier statements with its payables ledger?",
      options: ["To decide which suppliers to stop using", "To work out the allowance for payables", "To set credit limits for its suppliers", "To find errors and confirm the amount owed before paying"],
      answer: 3,
      wrong: { 0: "The reconciliation checks balances; choosing suppliers is a buying decision.", 1: "There is no allowance for payables; an allowance applies to receivables.", 2: "Credit limits are set by the supplier for its customers, not by the customer." },
      why: "The statement is outside evidence of the payable; reconciling it finds errors on either side and confirms what is owed before payment.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8f-03", o: "d8f", type: "num", marks: 2, diff: 2,
      stem: "At 30 June Cobb Ltd's statement to Ardley Ltd shows a balance owed of $8,420. On checking, Ardley finds two differences: a payment of $1,500 it sent on 30 June does not appear on the statement, and an invoice of $640 on the statement, for goods delivered on 30 June, has not yet been received by Ardley. Both are timing differences. What is the balance on Cobb's account in Ardley's payables ledger? Give your answer to the nearest $.",
      answer: { value: 6280, dp: 0, unit: "$" },
      steps: [
        "Ardley has recorded the $1,500 payment but Cobb has not: Ardley's ledger is $1,500 lower.",
        "Cobb has recorded the $640 invoice but Ardley has not: Ardley's ledger is $640 lower.",
        "Ledger balance: $8,420 - $1,500 - $640 = $6,280."
      ],
      why: "Each timing difference is an item one side has recorded and the other not yet; both items here make the supplier's statement higher than the ledger.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8f-04", o: "d8f", type: "mc", marks: 2, diff: 2,
      stem: "Dowling Ltd's supplier statement shows a higher balance than the supplier's account in Dowling's payables ledger. Which of the following could explain this?",
      options: ["A credit note issued by the supplier and not yet recorded by Dowling", "A purchase invoice posted twice in Dowling's ledger", "A payment sent by Dowling just before the statement date", "An invoice the supplier cancelled but Dowling still holds in its ledger"],
      answer: 2,
      wrong: { 0: "A credit note only the supplier has recorded makes the statement lower, not higher.", 1: "A double posting makes Dowling's ledger higher, not the statement.", 3: "An invoice only Dowling still records makes the ledger higher." },
      why: "Dowling has deducted the payment in its ledger, but the supplier has not yet received it, so the statement still shows the higher balance.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8f-05", o: "d8f", type: "match", marks: 2, diff: 2,
      stem: "For each item, which balance is higher: the supplier's statement or the supplier's account in the business's payables ledger?",
      rows: ["Payment sent by the business, not yet received by the supplier", "Credit note issued by the supplier, not yet received by the business", "Purchase invoice posted twice in the business's ledger", "Supplier's invoice for goods dispatched on the statement date, not yet received"],
      cols: ["Statement higher", "Ledger higher"],
      answer: [0, 1, 1, 0],
      why: "Whichever side has recorded a reduction the other has not shows the lower balance; whichever has recorded an extra charge shows the higher one.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8f-06", o: "d8f", type: "mc", marks: 2, diff: 2,
      stem: "At 31 March Hollins Ltd's payables ledger shows $3,960 owed to Esk Supplies. Hollins sent a $1,200 payment on 31 March that Esk received on 3 April, and Esk invoiced $410 for goods dispatched on 31 March that Hollins received on 2 April. Both ledgers are otherwise correct. What balance does Esk's statement at 31 March show?",
      options: ["$5,570", "$4,750", "$3,170", "$2,350"],
      answer: 0,
      wrong: { 1: "The payment has been added, but the invoice has been deducted instead of added.", 2: "The payment has been deducted instead of added.", 3: "Both items have been deducted instead of added." },
      why: "Esk has not yet recorded the payment and has recorded the invoice, so its statement is higher: $3,960 + $1,200 + $410 = $5,570.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8f-07", o: "d8f", type: "mc", marks: 2, diff: 2,
      stem: "When reconciling a supplier statement, which of the following differences requires an adjustment to the business's own payables ledger?",
      options: ["A payment in transit at the statement date", "An invoice posted as $830 instead of $380", "Goods and their invoice in transit at the statement date", "An invoice on the statement for goods never delivered"],
      answer: 1,
      wrong: { 0: "A payment in transit is a timing difference; it clears when the supplier receives it.", 2: "Goods in transit are a timing difference; the invoice is recorded when it arrives.", 3: "This is the supplier's error: the business asks for a credit note and does not change its ledger." },
      why: "Only the business's own errors are corrected in its ledger. Posting $830 instead of $380 overstates the payable by $450.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8f-08", o: "d8f", type: "mc", marks: 2, diff: 1,
      stem: "Differences caused by payments or invoices in transit at the statement date are ________ differences and need no correction. Which word correctly completes this sentence?",
      options: ["timing", "posting", "casting", "transposition"],
      answer: 0,
      wrong: { 1: "Posting errors are mistakes in the ledger and must be corrected.", 2: "Casting errors are adding mistakes and must be corrected.", 3: "Transposition errors swap digits and must be corrected." },
      why: "Items recorded by one party before the other are timing differences: they clear when the other side records them.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8f-09", o: "d8f", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about supplier statements true or false?",
      rows: ["A supplier statement is sent by the supplier to its customer.", "Every difference found must be corrected in the business's payables ledger.", "A supplier statement is useful outside evidence of the amount owed.", "A payment in transit makes the ledger balance higher than the statement."],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "The supplier sends the statement, and as outside evidence it supports the payables figure. Timing differences and supplier errors are not corrected in the ledger, and a payment in transit makes the statement higher.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8f-10", o: "d8f", type: "num", marks: 2, diff: 3,
      stem: "Ibbotson Ltd's payables ledger shows $7,350 owed to Jarrow Ltd. Reconciling Jarrow's statement, Ibbotson finds that a Jarrow invoice for $860 was posted as $680, and that a Jarrow credit note for $240, received last week, has not been recorded. A payment of $1,000 is in transit. What is the corrected balance on Jarrow's account in Ibbotson's payables ledger? Give your answer to the nearest $.",
      answer: { value: 7290, dp: 0, unit: "$" },
      steps: [
        "The invoice was understated by $860 - $680 = $180: add $180.",
        "The credit note received but not recorded reduces the payable: deduct $240.",
        "The payment in transit is a timing difference: no change to the ledger.",
        "Corrected balance: $7,350 + $180 - $240 = $7,290."
      ],
      why: "Only the business's own errors and omissions change its ledger; a payment in transit is a timing difference shown in the reconciliation.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8f-11", o: "d8f", type: "mc", marks: 2, diff: 2,
      stem: "Kenmore Ltd's statement shows $12,640 owed by Lister Ltd. The only differences are a $1,500 payment by Lister in transit and a $325 Kenmore invoice for goods in transit that Lister has not yet received. What balance should Kenmore's account show in Lister's payables ledger?",
      options: ["$14,465", "$11,465", "$10,815", "$11,140"],
      answer: 2,
      wrong: { 0: "Both items have been added instead of deducted.", 1: "The invoice has been added instead of deducted.", 3: "The invoice in transit has been left out." },
      why: "Lister has recorded the payment and not the invoice, so its ledger is lower than the statement by both: $12,640 - $1,500 - $325 = $10,815.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8f-12", o: "d8f", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: A supplier statement provides evidence from outside the business of the amount owed. 2: A business should always change its ledger to agree with the supplier statement. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 1 is true and statement 2 false.", 2: "Statement 2 is false: timing differences and supplier errors are not entered in the ledger.", 3: "Statement 1 is true: the statement comes from a third party." },
      why: "The statement is third-party evidence, but only the business's own errors are corrected; timing differences and supplier errors are not.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8f-13", o: "d8f", type: "mc", marks: 2, diff: 2,
      stem: "Lucia, an accounts clerk at Ravel Ltd, finds an invoice of $560 on a supplier's statement that is not in Ravel's ledger. Ravel's records show the goods were never ordered or delivered. What should Lucia do?",
      options: ["Record the invoice so the ledger agrees with the statement", "Ask the supplier to correct the statement with a credit note", "Treat it as a timing difference and wait", "Pay the $560 and claim it back later"],
      answer: 1,
      wrong: { 0: "Recording a charge for goods never received would put a supplier's error into Ravel's books.", 2: "It is not timing: no goods are on their way, so it will never clear by itself.", 3: "Paying for goods not received is wrong; the error is corrected by the supplier first." },
      why: "The error is the supplier's, so Ravel's ledger is left unchanged and the supplier is asked to cancel the invoice with a credit note.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8f-14", o: "d8f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following differences found when reconciling a supplier statement require a correction in the business's own payables ledger?",
      options: ["A purchase invoice posted twice in the ledger", "A supplier's credit note received and not yet recorded", "A payment sent on the statement date, not yet received by the supplier", "Goods dispatched on the statement date, invoice not yet received"],
      answer: [0, 1],
      wrong: { 2: "A payment in transit is a timing difference that clears when the supplier receives it.", 3: "Goods and an invoice in transit are a timing difference: the invoice is recorded when it arrives." },
      why: "A double posting and an unrecorded credit note the business holds are its own errors, so its ledger is corrected; items in transit are timing differences.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8f-15", o: "d8f", type: "mc", marks: 2, diff: 1,
      stem: "Ferncliffe Ltd sends each credit customer a monthly statement. In a customer's books, which account should the statement be reconciled with?",
      options: ["Ferncliffe's account in the customer's receivables ledger", "The customer's sales account", "Ferncliffe's account in the customer's payables ledger", "The customer's bank account"],
      answer: 2,
      wrong: { 0: "Ferncliffe is the customer's supplier, so it is in the payables ledger, not the receivables ledger.", 1: "The statement concerns purchases from Ferncliffe, not the customer's own sales.", 3: "The bank account shows payments, not the full balance owed to Ferncliffe." },
      why: "To the customer, Ferncliffe's statement is a supplier statement, so it is reconciled with Ferncliffe's account in the customer's payables ledger.",
      rev: ['solve', 'fact']
    },
    {
      id: "d8d-16", o: "d8d", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about Brecon Ltd's allowance for receivables true or false?",
      rows: [
        "The allowance is credited to the receivables ledger control account",
        "Each customer's account in the receivables ledger is reduced by the allowance",
        "An increase in the allowance is credited to profit or loss",
        "The allowance is shown under current liabilities"
      ],
      cols: ["True","False"],
      answer: [1,1,1,1],
      why: "All four are false. The allowance is a separate credit balance, never posted to the control account or customer accounts; it is deducted from receivables under current assets, and an increase is an expense.",
      rev: ["solve", "fact"]
    },
    {
      id: "d8d-17", o: "d8d", type: "mc", marks: 2, diff: 2,
      stem: "Brigg Ltd's receivables ledger control account shows a balance of $64,300 before its year-end adjustments. A debt of $1,300 is to be written off as irrecoverable, and the allowance for receivables is to be increased from $2,400 to $3,150. What is the balance on the receivables ledger control account after these adjustments?",
      options: [
        "$63,000",
        "$62,250",
        "$59,850",
        "$64,300"
      ],
      answer: 0,
      wrong: { 1: "This also deducts the $750 increase in the allowance, which is posted to the allowance account, not to receivables.", 2: "This deducts the whole allowance; it is shown against receivables in the statement of financial position, not posted to the control account.", 3: "This leaves out the write-off, which is credited to receivables because the debt is removed." },
      why: "Only the irrecoverable debt is written off against receivables: $64,300 - $1,300 = $63,000. The allowance has its own account, and is deducted only on the face of the statement.",
      rev: ["solve", "fact"]
    },
    {
      id: "d8d-18", o: "d8d", type: "mc", marks: 2, diff: 3,
      stem: "Hafren Ltd's allowance for receivables is to rise by $600 at the year end. Its bookkeeper, Owain, posted Dr Irrecoverable debts expense $600, Cr Receivables ledger control $600, and left the allowance account unchanged. What is the effect of his entry compared with the correct one?",
      options: [
        "Profit is overstated by $600, and net receivables are right",
        "Net receivables are understated by $1,200, and profit is right",
        "Profit is understated by $600, and net receivables are right",
        "Profit and net receivables are right, but the control account is not"
      ],
      answer: 3,
      wrong: { 0: "The expense of $600 was charged, as it should be, so profit is right.", 1: "The $600 credit went to receivables instead of the allowance; net receivables (receivables less allowance) are the same either way.", 2: "Only one expense of $600 was charged, the right amount." },
      why: "The debit is right. The credit should go to the allowance; posted to the control account it leaves net receivables the same, but the control account no longer agrees with the total of customer balances.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: []
};
