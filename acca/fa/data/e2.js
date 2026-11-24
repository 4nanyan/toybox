// ACCA FA part E2: Payables account reconciliations. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FA_DATA = window.ACCA_FA_DATA || {}).e2 = {
  lessons: {
    e2a: {
      cap: "Payables control",
      tldr: "The payables control account holds the total owed to all suppliers in the general ledger; the supplier accounts are a memorandum check.",
      icon: "layers",
      points: [
        { h: "One total", t: "The **payables control account** is a single general ledger account holding the **total** owed to all credit suppliers. Its balance should equal the total of the individual supplier accounts." },
        { h: "Two records", t: "The **payables ledger** keeps one account per supplier. Where the control account is **part of the double entry**, the supplier accounts are **memorandum** records, so nothing is counted twice." },
        { h: "Credit side", t: "The opening balance, **credit purchases** (the purchase day book total, including sales tax) and **refunds received** from suppliers who were overpaid." },
        { h: "Debit side", t: "**Payments** to suppliers (cash book), **purchase returns** (returns day book), **discounts received** and **contras** with the receivables ledger; the closing balance is carried down." },
        { h: "What stays out", t: "**Cash purchases** never pass through it; **trade discounts** are taken off before the invoice; customer items such as irrecoverable debts and discounts allowed belong to receivables." },
        { h: "Why keep one", t: "It gives the payables total for the trial balance at once, its reconciliation with the supplier accounts finds errors, and different staff can keep the two records, a check against fraud." },
        { h: "Checked outside", t: "Each supplier account can be agreed to the **supplier's statement**, outside evidence of what is owed; agreeing the list of balances to the control account carries that evidence to the total." },
        { h: "Receivables twin", t: "The **receivables control account** works the same way for customers: credit sales on the debit side; receipts, sales returns, irrecoverable debts and contras on the credit side." }
      ],
      visual: {
        kind: "compare",
        title: "What goes into the payables control account",
        cols: ["Side", "Comes from"],
        rows: [
          { h: "Credit purchases", cells: ["Credit", "Purchase day book total"] },
          { h: "Payments to suppliers", cells: ["Debit", "Cash book"] },
          { h: "Purchase returns", cells: ["Debit", "Purchase returns day book"] },
          { h: "Discounts received", cells: ["Debit", "Cash book or journal"] },
          { h: "Contra with receivables", cells: ["Debit", "Journal"] },
          { h: "Cash purchases", cells: ["Not entered", "No supplier balance arises"] }
        ]
      },
      terms: [
        { t: "Control account", d: "A general ledger account holding the total of many individual accounts kept in a subsidiary ledger." },
        { t: "Payables ledger", d: "The record of each credit supplier's account; a memorandum record when the control account is in the double entry." },
        { t: "List of payables balances", d: "The balances on all the supplier accounts listed and added up, to compare with the control account." },
        { t: "Discount received", d: "A reduction a supplier allows for paying early; recorded as income when the discount is taken." }
      ],
      example: {
        scenario: "Brackley Joinery's payables control account opens the year at $14,600 (credit). In the year: credit purchases $52,300, cash purchases $3,100, payments to credit suppliers $47,900, purchase returns $1,850, discounts received $620 and a contra with the receivables ledger of $940.",
        steps: [
          "Credit side: opening balance $14,600 + credit purchases $52,300 = $66,900.",
          "Cash purchases of $3,100 are left out: they never create a payable.",
          "Debit side: $47,900 + $1,850 + $620 + $940 = $51,310.",
          "Closing balance: $66,900 - $51,310 = $15,590, carried down on the debit side and brought down as a credit."
        ],
        answer: "The payables control account closes with a credit balance of $15,590."
      },
      traps: [
        { wrong: "Cash purchases go in the control account.", right: "Only credit transactions with suppliers pass through it." },
        { wrong: "Supplier accounts and control account are both double entry.", right: "Only one of them is; the other is a memorandum check, or every purchase would be counted twice." },
        { wrong: "Discounts received are credited to payables.", right: "They reduce what is owed: Dr Payables control, Cr Discounts received." }
      ],
      check: {
        q: "On which side of the payables control account are payments to suppliers entered?",
        options: ["Debit", "Credit", "They are not entered"],
        answer: 0,
        why: "A payment reduces the liability to suppliers, so it is debited to the payables control account and credited to the bank."
      }
    },

    e2b: {
      cap: "The reconciliation",
      tldr: "Correct the control account by journal and the list of supplier balances directly, until both show the same corrected payables total.",
      icon: "search",
      points: [
        { h: "Two figures", t: "The reconciliation compares the **control account balance** (general ledger) with the **total of the list of supplier balances** (payables ledger). If both were kept without error they would agree." },
        { h: "Two columns", t: "Start each figure from its record. Adjust the control account for **errors in the control account**; adjust the list for **errors in the supplier accounts or in the listing**. Never move an error across." },
        { h: "Control account errors", t: "Wrong **day book totals**, totals posted wrongly or not at all (returns, discounts, contras). They are put right by a **journal** in the general ledger." },
        { h: "List errors", t: "A supplier invoice, payment or credit note **posted wrongly** to the supplier's account, a balance **left off**, **copied wrongly** or listed on the wrong side, or the list **added up wrongly**. The list is simply corrected." },
        { h: "Debit balances", t: "A supplier overpaid has a **debit balance**. In the list it is **deducted**, so the net list total compares with the net control account balance." },
        { h: "Supplier statements", t: "Agreeing each supplier account to its statement finds what both records missed, such as an **invoice never recorded**. Timing items on a statement, such as a **payment in transit**, are not adjustments." },
        { h: "Must agree", t: "After every correction the two figures **must agree**. Any difference left is **investigated**, not ignored." }
      ],
      visual: {
        kind: "compare",
        title: "Layout of the reconciliation",
        cols: ["Control account", "List of balances"],
        rows: [
          { h: "Start", cells: ["Balance per general ledger", "Total of supplier balances"] },
          { h: "Adjust for", cells: ["Day book and posting totals", "Postings to supplier accounts, listing errors"] },
          { h: "How corrected", cells: ["Journal entry", "Change the list"] },
          { h: "End", cells: ["Corrected balance", "Corrected total, the same figure"] }
        ]
      },
      terms: [
        { t: "Control account reconciliation", d: "A working that corrects the control account and the list of balances until the two agree." },
        { t: "Casting error", d: "A mistake in adding up a column, such as a day book total that is too high (overcast) or too low (undercast)." },
        { t: "Debit balance on a supplier account", d: "An amount the supplier owes back, usually after an overpayment or a credit note received after payment." },
        { t: "Corrected balance", d: "The control account balance after the journals the reconciliation calls for." }
      ],
      example: {
        scenario: "Tenby Ceramics' payables control account shows $38,460 (credit); its list of supplier balances adds up to $37,215. Errors found: the purchase day book was undercast by $900; a supplier's balance of $1,245 was left off the list; a discount received of $120 was entered in the supplier's account but not in the control account; a supplier invoice of $390 was posted to the debit side of the supplier's account.",
        steps: [
          "Control account: $38,460 + $900 (day book undercast) - $120 (discount not yet debited) = $39,240.",
          "List: $37,215 + $1,245 (balance left off) = $38,460.",
          "The invoice on the wrong side made the supplier's balance $390 too low instead of $390 too high: add 2 x $390 = $780.",
          "List: $38,460 + $780 = $39,240.",
          "Both corrected figures are $39,240, so every difference is explained."
        ],
        answer: "Corrected payables are $39,240; the control account needs journals for the day book and the discount."
      },
      traps: [
        { wrong: "Fix every error in the control account.", right: "Errors in supplier accounts or the list are corrected in the list; only control account errors need a journal." },
        { wrong: "A wrong-side posting is adjusted once.", right: "It must be reversed and posted again: twice the amount." },
        { wrong: "Agreement proves the records are right.", right: "An error made in both, such as an invoice never recorded, leaves them agreeing." }
      ],
      check: {
        q: "In a payables reconciliation, which figure is adjusted for a supplier balance left off the list?",
        options: ["The list of balances", "The control account", "Both of them"],
        answer: 0,
        why: "Leaving a balance off the list is a listing error; the control account is unaffected, so only the list total is corrected."
      }
    },

    e2c: {
      cap: "Finding the errors",
      tldr: "Sort each error by the record it hits, then correct it: a journal for the control account, a change for supplier accounts or the list.",
      icon: "warning",
      points: [
        { h: "Control only", t: "**Day book totals** cast wrongly, and totals posted to the control account wrongly or not at all. The supplier accounts were posted item by item, so they are right." },
        { h: "List only", t: "One item **posted wrongly to a supplier's account** (wrong amount, wrong side, twice, missed), or a balance **left off, miscopied or miscast** in the list. The control account is right." },
        { h: "Both, equally", t: "An invoice **left out of the books** or entered in the day book at the **wrong amount** (an error of original entry) passes to both. No difference arises, so only outside evidence, such as a **supplier statement**, finds it." },
        { h: "Neither total", t: "An item posted to the **wrong supplier's account** (an error of commission) leaves both totals right. It is corrected between the two supplier accounts." },
        { h: "Journals", t: "A day book cast wrongly is wrong on both sides of the general ledger: **Dr Purchases, Cr Payables control** for an undercast. An amount wrong on one side only is corrected against **suspense**." },
        { h: "Wrong side", t: "An item on the **wrong side** of an account is out by **twice** its amount: the correction removes it and posts it again." }
      ],
      visual: {
        kind: "compare",
        title: "Which record does the error affect?",
        cols: ["Control account", "Supplier accounts and list"],
        rows: [
          { h: "Day book total cast wrongly", cells: ["Wrong", "Right"] },
          { h: "Item posted wrongly to supplier", cells: ["Right", "Wrong"] },
          { h: "Balance left off the list", cells: ["Right", "Wrong"] },
          { h: "Invoice never recorded", cells: ["Wrong", "Wrong by the same amount"] },
          { h: "Posted to the wrong supplier", cells: ["Right", "Total right, two accounts wrong"] }
        ]
      },
      terms: [
        { t: "Undercast", d: "A column added up too low; an overcast is added up too high." },
        { t: "Error of original entry", d: "A wrong amount entered in the book of prime entry and carried correctly to every account from there." },
        { t: "Error of commission", d: "An amount posted to the wrong account of the same kind, such as another supplier's account." },
        { t: "Suspense account", d: "A temporary account holding a trial balance difference until the one-sided error behind it is corrected." }
      ],
      example: {
        scenario: "Reconciling Medway Print's payables, the accountant finds: the purchase day book for May was undercast by $1,000; discounts received of $240 were entered in supplier accounts but not anywhere in the general ledger; and a supplier invoice of $360 was posted to the debit side of the supplier's account.",
        steps: [
          "Day book undercast: purchases and the control account are both $1,000 too low. Journal: Dr Purchases $1,000, Cr Payables control $1,000.",
          "Discounts received missing from the general ledger: Dr Payables control $240, Cr Discounts received $240.",
          "Control account net change: + $1,000 - $240 = + $760.",
          "Wrong-side invoice: an error in a supplier account only. No journal; the list total rises by 2 x $360 = $720."
        ],
        answer: "Two journals correct the control account (up $760 net); the list is increased by $720."
      },
      traps: [
        { wrong: "Every error shows up as a difference.", right: "Errors made in both records, or between two supplier accounts, leave the totals agreeing." },
        { wrong: "A day book casting error needs suspense.", right: "The same wrong total went to both sides, so the journal is between purchases and the control account." },
        { wrong: "List errors need a journal.", right: "The supplier accounts are memorandum records: they are simply corrected." }
      ],
      check: {
        q: "An invoice is posted to the account of the wrong supplier. Which totals does this affect?",
        options: ["Neither the control account nor the list total", "The control account only", "The list total only"],
        answer: 0,
        why: "One supplier's balance is too high and another's too low by the same amount, so the list total and the control account stay right."
      }
    },

    e2d: {
      cap: "Payables reported",
      tldr: "Trade payables in the statement of financial position are the corrected control account credit balances; supplier debit balances are assets.",
      icon: "money",
      points: [
        { h: "The figure", t: "Trade payables start from the **control account balance after the reconciliation's journals**, which agrees with the corrected list of supplier balances." },
        { h: "Where", t: "Trade payables due within twelve months are **current liabilities** in the statement of financial position." },
        { h: "Debit balances", t: "Suppliers with **debit balances** owe the business money. They are not netted off: total credit balances are shown as payables and debit balances as **receivables** (current assets)." },
        { h: "Not changed by", t: "**Timing differences** on supplier statements, a **supplier's own error**, and errors only in the list or between supplier accounts do not change the control account figure." },
        { h: "Changed by", t: "Errors in the control account, and anything both records missed, such as an **invoice for goods received before the year end** found from a supplier's statement." },
        { h: "Sales tax and discounts", t: "Payables include the **sales tax** on suppliers' invoices. A settlement discount is recorded only **when taken**, so a discount that may be taken later does not reduce the year-end figure." },
        { h: "Profit too", t: "Correcting the control account usually changes profit as well: a purchase added raises payables and **lowers profit**; a discount received added lowers payables and **raises profit**." }
      ],
      visual: {
        kind: "flow",
        title: "From the ledger to the statement",
        steps: [
          { h: "Control account balance", t: "Before the reconciliation" },
          { h: "Journals for its errors", t: "Day book totals, missing postings, unrecorded invoices" },
          { h: "Corrected net balance", t: "Agrees with the corrected list" },
          { h: "Split by side", t: "Credit balances payables; debit balances receivables" },
          { h: "Statement of financial position", t: "Trade payables under current liabilities" }
        ]
      },
      terms: [
        { t: "Trade payables", d: "Amounts owed to suppliers for goods and services bought on credit for the trade." },
        { t: "Current liability", d: "A liability due to be settled within twelve months of the reporting date." },
        { t: "Supplier debit balance", d: "An amount a supplier owes back; reported as a current asset, not deducted from payables." }
      ],
      example: {
        scenario: "At 30 June Selby Outdoor's payables control account shows $41,750 (credit). The reconciliation finds the purchase day book overcast by $450, and a supplier invoice of $1,300 for goods received on 28 June that was never recorded. The corrected supplier accounts include two debit balances totalling $800.",
        steps: [
          "Overcast day book: Dr Payables control $450, Cr Purchases $450. Balance: $41,750 - $450 = $41,300.",
          "Unrecorded invoice: Dr Purchases $1,300, Cr Payables control $1,300. Balance: $41,300 + $1,300 = $42,600.",
          "The net balance of $42,600 is credit balances less the debit balances of $800.",
          "Credit balances: $42,600 + $800 = $43,400."
        ],
        answer: "Trade payables of $43,400 under current liabilities; $800 shown within receivables under current assets."
      },
      traps: [
        { wrong: "Report the control account balance as it stands.", right: "Use it only after the reconciliation's journals." },
        { wrong: "Net supplier debit balances off payables.", right: "Show them separately as current assets." },
        { wrong: "Add payments in transit back to payables.", right: "The business has paid; the payable is already reduced." }
      ],
      check: {
        q: "Under which heading are trade payables due within twelve months shown?",
        options: ["Current liabilities", "Non-current liabilities", "Current assets"],
        answer: 0,
        why: "Trade payables are normally settled within the operating cycle or twelve months, so they are current liabilities."
      }
    }
  },

  questions: [
    // e2a: purpose of the payables control account and preparing it
    {
      id: "e2a-01", o: "e2a", type: "mc", marks: 2, diff: 1,
      stem: "What is the main purpose of a payables control account?",
      options: ["To record each supplier's invoices and payments in detail", "To hold the total owed to all credit suppliers", "To record goods bought for cash", "To show how much each customer owes the business"],
      answer: 1,
      wrong: { 0: "That is the job of the individual supplier accounts in the payables ledger.", 2: "Cash purchases create no payable and never pass through the control account.", 3: "Customer balances are in the receivables ledger and its control account." },
      why: "A control account summarises in one general ledger account the totals of all transactions with credit suppliers, so its balance can be checked against the total of the supplier accounts.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-02", o: "e2a", type: "match", marks: 2, diff: 1,
      stem: "Where is each of these items of Lindale Upholstery entered in its payables control account?",
      rows: ["Payments to credit suppliers", "Credit purchases for the month", "Goods bought for cash", "Discounts received when paying suppliers"],
      cols: ["Debit", "Credit", "Not entered"],
      answer: [0, 1, 2, 0],
      why: "Payments and discounts received reduce the amount owed, so they are debits. Credit purchases increase it, a credit. A cash purchase never creates a payable, so it is not in the control account.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-03", o: "e2a", type: "num", marks: 2, diff: 2,
      stem: "The table shows Corran Electrical's transactions with suppliers for the year. What is the closing balance on its payables control account? Give your answer to the nearest $.",
      table: { caption: "Corran Electrical: year to 31 December", head: ["Item", "$"], rows: [["Opening balance (credit)", "22,400"], ["Credit purchases", "86,500"], ["Cash purchases", "9,200"], ["Payments to credit suppliers", "78,300"], ["Purchase returns", "2,740"], ["Discounts received", "1,160"], ["Contra with the receivables ledger", "830"]] },
      answer: { value: 25870, dp: 0, unit: "$" },
      steps: [
        "Credit side: opening balance $22,400 + credit purchases $86,500 = $108,900.",
        "Cash purchases of $9,200 are left out: they create no payable.",
        "Debit side: $78,300 + $2,740 + $1,160 + $830 = $83,030.",
        "Closing credit balance: $108,900 - $83,030 = $25,870."
      ],
      why: "The control account is credited with what increases the amount owed to suppliers and debited with payments, returns, discounts received and contras; cash purchases do not enter it.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-04", o: "e2a", type: "mc", marks: 2, diff: 2,
      stem: "The table shows Harlow Florists' transactions for March. What is the closing balance on its payables control account?",
      table: { caption: "Harlow Florists: March", head: ["Item", "$"], rows: [["Opening balance (credit)", "9,850"], ["Credit purchases", "41,200"], ["Payments to suppliers", "37,600"], ["Purchase returns", "1,450"], ["Discounts received", "480"], ["Irrecoverable debts written off", "700"]] },
      options: ["$10,820", "$14,420", "$11,520", "$12,000"],
      answer: 2,
      wrong: { 0: "This deducts the irrecoverable debts, which are customer balances and belong to the receivables control account.", 1: "This adds the purchase returns instead of deducting them; returns reduce what is owed.", 3: "This leaves out the discounts received, which reduce the amount owed." },
      why: "$9,850 + $41,200 - $37,600 - $1,450 - $480 = $11,520 credit. Irrecoverable debts relate to customers, not suppliers.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-05", o: "e2a", type: "mc", marks: 2, diff: 2,
      stem: "Kieran keeps the payables control account in the general ledger, which is where his trial balance comes from, and an account for each supplier in a separate payables ledger. Which statement describes how these records fit the double entry?",
      options: ["The supplier accounts are in the double entry; the control account is a memorandum record", "Both are in the double entry, so each credit purchase is credited twice", "The control account is in the double entry; the supplier accounts are memorandum records", "Neither is in the double entry; only the day books are"],
      answer: 2,
      wrong: { 0: "The control account sits in the general ledger, the source of the trial balance, so it is the one in the double entry.", 1: "Crediting both would count every purchase twice and the trial balance would not balance.", 3: "Day books are books of prime entry; their totals are posted to ledger accounts, which form the double entry." },
      why: "With the control account in the general ledger, it carries the double entry and the supplier accounts are a memorandum record of the detail, used to check the control account.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-06", o: "e2a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are entered on the debit side of a payables control account?",
      options: ["Purchase returns", "Credit purchases", "A contra against a receivables ledger balance", "Discounts allowed", "A refund received from a supplier"],
      answer: [0, 2],
      wrong: { 1: "Credit purchases increase the amount owed, a credit.", 3: "Discounts allowed are given to customers and go to the receivables control account.", 4: "A refund restores a supplier balance that had gone into debit: Dr Bank, Cr Payables control." },
      why: "Returns and contras both reduce the amount owed to suppliers, so they are debited to the payables control account.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-07", o: "e2a", type: "mc", marks: 2, diff: 1,
      stem: "The monthly total of the purchase day book is debited to purchases and credited to the ________. Which words correctly complete this sentence?",
      options: ["receivables control account", "cash book", "payables control account", "purchase returns account"],
      answer: 2,
      wrong: { 0: "The receivables control account records sales on credit to customers.", 1: "The purchase day book records credit purchases, so no cash moves yet.", 3: "Returns are recorded from the purchase returns day book, on the other side." },
      why: "The purchase day book lists credit purchase invoices; its total increases what is owed to suppliers, so it is credited to the payables control account.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-08", o: "e2a", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about payables control accounts true or false?",
      rows: ["The control account balance should equal the total of the supplier balances in the payables ledger.", "Cash purchases are credited to the payables control account.", "A payables control account normally has a credit balance.", "Trade discounts are debited to the payables control account."],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "The control account totals the supplier accounts and, as a liability, normally has a credit balance. Cash purchases create no payable, and trade discounts are deducted on the invoice, so neither is entered.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-09", o: "e2a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: A payables control account lets a trial balance be drawn up without adding up every supplier balance. 2: Reconciling the control account with the supplier balances reveals every error made in the payables ledger. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: an item posted to the wrong supplier's account leaves both totals right, so it is not revealed.", 2: "Statement 2 is wrong: some errors, such as posting to the wrong supplier, cause no difference.", 3: "Statement 1 is right: the control account gives the payables total directly." },
      why: "The control account gives the total for the trial balance at once, but the reconciliation only reveals errors that make the two totals differ.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-10", o: "e2a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a reason for keeping a payables control account?",
      options: ["It gives the total owed to suppliers quickly for the trial balance", "It helps to find errors in the supplier accounts", "It lets different staff keep the two records, a check against fraud", "It removes the need to keep an account for each supplier"],
      answer: 3,
      wrong: { 0: "This is a reason: the control account balance is the payables total.", 1: "This is a reason: comparing the two records brings errors to light.", 2: "This is a reason: splitting the records between staff makes fraud harder to hide." },
      why: "The business still needs an account for each supplier to know whom to pay and how much; the control account is a total that checks those accounts, not a substitute for them.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-11", o: "e2a", type: "mc", marks: 2, diff: 2,
      stem: "Control accounts are also kept for customers. Which of the following is credited to the receivables control account?",
      options: ["Credit sales", "Irrecoverable debts written off", "Refunds paid to customers", "A customer's cheque returned unpaid by the bank"],
      answer: 1,
      wrong: { 0: "Credit sales increase what customers owe, a debit.", 2: "A refund paid to a customer restores the receivable: Dr Receivables control, Cr Bank.", 3: "A dishonoured cheque reverses the receipt, so the receivable is debited again." },
      why: "Writing off an irrecoverable debt removes a receivable: Dr Irrecoverable debts expense, Cr Receivables control.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-12", o: "e2a", type: "num", marks: 2, diff: 2,
      stem: "The table shows Quarry Lane Bakery's transactions with customers for the year. What is the closing balance on its receivables control account? Give your answer to the nearest $.",
      table: { caption: "Quarry Lane Bakery: year to 30 September", head: ["Item", "$"], rows: [["Opening balance (debit)", "18,300"], ["Credit sales", "95,400"], ["Cash sales", "12,600"], ["Receipts from credit customers", "88,750"], ["Sales returns", "2,150"], ["Irrecoverable debts written off", "1,300"], ["Contra with the payables ledger", "900"], ["Increase in the allowance for receivables", "500"]] },
      answer: { value: 20600, dp: 0, unit: "$" },
      steps: [
        "Debit side: opening balance $18,300 + credit sales $95,400 = $113,700.",
        "Cash sales create no receivable; the allowance is a separate account and is not entered.",
        "Credit side: $88,750 + $2,150 + $1,300 + $900 = $93,100.",
        "Closing debit balance: $113,700 - $93,100 = $20,600."
      ],
      why: "The receivables control account holds credit sales less receipts, returns, irrecoverable debts and contras. The allowance for receivables is kept in its own account, not in the control account.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-13", o: "e2a", type: "mc", marks: 2, diff: 1,
      stem: "Ellery Ltd pays a supplier $4,850 to settle an invoice of $5,000, taking a settlement discount of $150 for paying early. Which entry records the discount in the general ledger?",
      options: ["Dr Discounts received $150, Cr Payables control $150", "Dr Payables control $150, Cr Discounts received $150", "Dr Discounts allowed $150, Cr Payables control $150", "Dr Payables control $4,850, Cr Discounts received $4,850"],
      answer: 1,
      wrong: { 0: "Debit and credit are swapped: this would increase the amount owed.", 2: "Discounts allowed are given to customers, an expense; this is a discount received.", 3: "$4,850 is the payment, debited to payables and credited to the bank; the discount is $150." },
      why: "The discount clears the last $150 owed and is income: Dr Payables control $150, Cr Discounts received $150.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-14", o: "e2a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following would leave a supplier's account in the payables ledger with a debit balance?",
      options: ["Receiving an invoice that has not yet been paid", "Taking a settlement discount when settling an invoice", "Buying goods from the supplier for cash", "Paying the supplier more than the amount owed"],
      answer: 3,
      wrong: { 0: "An unpaid invoice is a credit balance: the business owes the supplier.", 1: "The payment and the discount together clear the invoice to nil.", 2: "A cash purchase is not entered in the supplier's account at all." },
      why: "An overpayment debits the supplier's account by more than the credits on it, so the supplier owes the business the difference.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-15", o: "e2a", type: "mc", marks: 2, diff: 3,
      stem: "The table shows Wexcombe Signs' transactions with suppliers for April, including a refund from a supplier it had overpaid in March. What is the closing balance on the payables control account?",
      table: { caption: "Wexcombe Signs: April", head: ["Item", "$"], rows: [["Opening balance (credit)", "12,300"], ["Credit purchases", "58,000"], ["Payments to suppliers", "54,200"], ["Refund received from a supplier", "350"], ["Discounts received", "900"]] },
      options: ["$15,550", "$14,850", "$15,200", "$17,350"],
      answer: 0,
      wrong: { 1: "This debits the refund. A refund is Dr Bank, Cr Payables control, so it adds to the credit side.", 2: "This leaves the refund out of the control account.", 3: "This credits the discounts received; they reduce the amount owed, a debit." },
      why: "$12,300 + $58,000 + $350 - $54,200 - $900 = $15,550 credit. The refund cancels part of an earlier overpayment, so it is credited.",
      rev: ['solve', 'fact']
    },

    // e2b: reconciling the control account with the supplier balances
    {
      id: "e2b-01", o: "e2b", type: "mc", marks: 2, diff: 1,
      stem: "What does a payables control account reconciliation compare?",
      options: ["Each supplier's statement with the purchase day book", "The control account balance with the bank statement", "The payables control account with the receivables control account", "The control account balance with the total of the supplier balances"],
      answer: 3,
      wrong: { 0: "The day book lists invoices; it is not the payables ledger balance.", 1: "That is a bank reconciliation.", 2: "The two control accounts record different parties and are not expected to agree." },
      why: "The reconciliation agrees the general ledger total with the total of the individual supplier accounts, correcting each for its own errors.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-02", o: "e2b", type: "num", marks: 2, diff: 2,
      stem: "Arbroath Tiles' list of supplier balances adds up to $27,640. The reconciliation finds the errors in the table. What is the corrected total of the list of balances? Give your answer to the nearest $.",
      table: { caption: "Arbroath Tiles: errors found", head: ["Error"], rows: [["A supplier's credit balance of $1,380 was left off the list"], ["A supplier's balance of $2,450 was copied to the list as $2,540"], ["The purchase day book was overcast by $500"]] },
      answer: { value: 28930, dp: 0, unit: "$" },
      steps: [
        "Balance left off: add $1,380.",
        "Balance copied as $2,540 instead of $2,450: deduct $90.",
        "The day book overcast affects the control account only, not the list.",
        "Corrected list: $27,640 + $1,380 - $90 = $28,930."
      ],
      why: "Only errors in the supplier accounts or in the listing change the list; a day book casting error is corrected in the control account.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-03", o: "e2b", type: "num", marks: 2, diff: 2,
      stem: "Bramhall Cycles' payables control account shows a credit balance of $44,180. The reconciliation finds the errors in the table. What is the corrected balance on the control account? Give your answer to the nearest $.",
      table: { caption: "Bramhall Cycles: errors found", head: ["Error"], rows: [["The purchase returns day book total of $1,260 was not posted to the control account"], ["A payment of $3,000 to a supplier was debited to the control account as $300"], ["An invoice of $650 was posted to the account of the wrong supplier"]] },
      answer: { value: 40220, dp: 0, unit: "$" },
      steps: [
        "Returns not posted: debit $1,260, reducing the balance.",
        "Payment debited as $300 instead of $3,000: debit a further $2,700.",
        "The invoice posted to the wrong supplier affects the supplier accounts only, and not their total.",
        "Corrected balance: $44,180 - $1,260 - $2,700 = $40,220."
      ],
      why: "Both control account errors left too little on the debit side, so the credit balance is reduced; an error of commission between supplier accounts leaves the control account unchanged.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-04", o: "e2b", type: "mc", marks: 2, diff: 3,
      stem: "Craigend Pottery's payables control account shows $19,750 (credit) and its list of supplier balances adds up to $19,020. Three errors are found: the purchase day book was undercast by $600; a supplier's debit balance of $65 was listed as a credit balance; and a supplier's credit balance of $1,460 was left off the list. What is the corrected payables figure on which both records agree?",
      options: ["$19,150", "$20,350", "$20,610", "$19,750"],
      answer: 1,
      wrong: { 0: "This deducts the undercast; a total cast too low must be increased.", 2: "This is the list with the $130 added; a debit balance listed as a credit makes the list too high, so it is deducted.", 3: "The control account itself was wrong: the day book undercast must be corrected." },
      why: "Control account: $19,750 + $600 = $20,350. List: $19,020 - (2 x $65) + $1,460 = $20,350. The two agree.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-05", o: "e2b", type: "mc", marks: 2, diff: 1,
      stem: "A payables reconciliation finds an error in the payables control account. How is the error put right?",
      options: ["By a journal entry in the general ledger", "By changing the list of supplier balances", "By asking the supplier for a credit note", "By changing the opening balance of the control account"],
      answer: 0,
      wrong: { 1: "The list is changed only for errors in the supplier accounts or in the listing.", 2: "A credit note is for errors the supplier made, not errors in the business's own ledger.", 3: "Opening balances are not rewritten; the error is corrected by an entry now." },
      why: "The control account is part of the double entry, so its errors are corrected by journal entries, each with a matching entry in another account.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-06", o: "e2b", type: "mc", marks: 2, diff: 1,
      stem: "Errors made in posting items to individual supplier accounts, or in listing their balances, are corrected by adjusting the ________. Which words correctly complete this sentence?",
      options: ["purchases account", "trial balance", "list of balances", "cash book"],
      answer: 2,
      wrong: { 0: "Purchases was posted from the day book total, which is not wrong here.", 1: "The trial balance takes the control account, which these errors do not affect.", 3: "The cash book records payments; these errors are in the payables ledger." },
      why: "Supplier accounts are memorandum records outside the double entry, so their errors are put right by correcting the accounts and the list, with no journal.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-07", o: "e2b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about payables control account reconciliations true or false?",
      rows: ["After every error is corrected, the control account balance and the list total should agree.", "An error made equally in the control account and in a supplier's account creates a difference between them.", "The corrected control account balance is the payables figure taken to the trial balance.", "Any difference between the two totals proves the control account is wrong."],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Both records should show the same corrected total, which the control account carries to the trial balance. An error made equally in both causes no difference, and a difference may come from either record.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-08", o: "e2b", type: "num", marks: 2, diff: 3,
      stem: "Pearl Interiors checks each supplier account against its supplier's statement before reconciling. Its list of supplier balances adds up to $15,300. The checks find the items in the table. What is the corrected total of the list of balances? Give your answer to the nearest $.",
      table: { caption: "Pearl Interiors: items found from supplier statements", head: ["Item"], rows: [["An invoice from Clarke Ltd for $480 was entered correctly in the purchase day book but posted to Clarke's account as $840"], ["A payment of $2,000 to Dunn Ltd was posted to the account of Dunwell Ltd, another supplier"], ["Fenn Ltd's statement does not yet show a payment of $700 that Pearl sent on the last day of the month"]] },
      answer: { value: 14940, dp: 0, unit: "$" },
      steps: [
        "Clarke's account is $360 too high ($840 - $480): deduct $360.",
        "The Dunn payment is in the wrong supplier's account: Dunn is too high and Dunwell too low by $2,000, so the total does not change.",
        "The $700 payment in transit is a timing difference: Pearl's records are right.",
        "Corrected list: $15,300 - $360 = $14,940."
      ],
      why: "Only the Clarke posting error changes the list total. A misposting between suppliers is corrected in both accounts with no change in total, and a timing difference needs no correction.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-09", o: "e2b", type: "mc", marks: 2, diff: 2,
      stem: "Checking supplier statements, Rowan Fabrics finds several differences. Which of them requires a correction to the payables control account as well as to the supplier's account?",
      options: ["A payment sent on the last day of the month, not yet on the statement", "An invoice that was never entered in the purchase day book", "An invoice posted to the account of the wrong supplier", "An invoice on the statement for goods Rowan never received"],
      answer: 1,
      wrong: { 0: "A payment in transit is a timing difference; Rowan's records are already right.", 2: "This is corrected between two supplier accounts; the control account total is right.", 3: "This is the supplier's error; Rowan asks for a credit note and changes nothing." },
      why: "An invoice never entered in the day book is missing from both the control account (through the day book total) and the supplier's account, so both must be corrected.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-10", o: "e2b", type: "mc", marks: 2, diff: 3,
      stem: "After correction, Hollis Ltd's list of supplier balances totals $26,940, and the control account must agree with it. The only errors in the control account were a contra of $560 that was not entered, and discounts received of $310 entered on the credit side instead of the debit side. What was the control account balance before it was corrected?",
      options: ["$27,810", "$25,760", "$28,120", "$27,500"],
      answer: 2,
      wrong: { 0: "This corrects the discounts by $310 only; an item on the wrong side is out by twice its amount.", 1: "This reverses the direction: both errors left the credit balance too high, not too low.", 3: "This corrects the contra but leaves out the discounts." },
      why: "Corrected balance = original - $560 (contra debited) - $620 (2 x $310 for the wrong-side discounts). So original = $26,940 + $560 + $620 = $28,120.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-11", o: "e2b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: Each supplier's balance in the list can be checked against that supplier's statement. 2: Timing differences shown by supplier statements are adjustments in the control account reconciliation. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: a timing difference is not an error, so neither record is adjusted.", 2: "Statement 2 is wrong: items in transit need no adjustment in the business's own records.", 3: "Statement 1 is right: supplier statements are outside evidence for each balance." },
      why: "Supplier statements give outside evidence for each supplier balance, but timing differences are items the supplier has not yet recorded, so they do not change the business's records.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-12", o: "e2b", type: "mc", marks: 2, diff: 2,
      stem: "The table shows the balances on Thornby Garden Supplies' payables ledger. What total of the list should be compared with the payables control account balance?",
      table: { caption: "Thornby Garden Supplies: payables ledger balances", head: ["Supplier", "$", "Side"], rows: [["Alder Ltd", "4,250", "Credit"], ["Birch & Co", "1,980", "Credit"], ["Cedar Tools", "310", "Debit"], ["Damson plc", "6,400", "Credit"], ["Elm Trading", "2,775", "Credit"]] },
      options: ["$15,715", "$15,405", "$15,095", "$14,785"],
      answer: 2,
      wrong: { 0: "This adds the debit balance as though it were owed to Cedar; it is owed by Cedar.", 1: "This leaves the debit balance out; the control account nets it off, so the list must too.", 3: "This deducts the debit balance twice." },
      why: "Credit balances $15,405 less the debit balance $310 = $15,095 net, the figure the control account balance should equal.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-13", o: "e2b", type: "mc", marks: 2, diff: 2,
      stem: "Nadia finds that her company's payables control account balance is $2,400 higher than the total of the supplier balances. She then finds that the purchase day book for June was overcast by $1,200. What follows?",
      options: ["Reduce the control account by $2,400, which clears the difference", "Increase the control account by $1,200, which widens the difference to $3,600", "Reduce the control account by $1,200, leaving $1,200 still to explain", "Increase the list by $1,200, which clears the difference"],
      answer: 2,
      wrong: { 0: "The overcast is $1,200; correcting it removes $1,200 of the difference, not $2,400.", 1: "An overcast total is too high, so the control account is reduced, not increased.", 3: "A day book casting error affects the control account, not the supplier accounts." },
      why: "Overcasting the day book credited $1,200 too much to the control account. Reducing it by $1,200 halves the difference; the other $1,200 must still be found.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-14", o: "e2b", type: "num", marks: 2, diff: 3,
      stem: "Kilbride Joinery's payables control account shows a credit balance of $52,840. The reconciliation finds the errors in the table. What is the corrected balance on the control account? Give your answer to the nearest $.",
      table: { caption: "Kilbride Joinery: errors found", head: ["Error"], rows: [["The purchase day book was overcast by $1,500"], ["A contra of $720 with the receivables ledger was entered in the two supplier and customer accounts but not in either control account"], ["The purchase returns day book total of $430 was posted to the credit side of the control account"]] },
      answer: { value: 49760, dp: 0, unit: "$" },
      steps: [
        "Day book overcast: reduce the balance by $1,500.",
        "Contra not entered: debit the control account with $720.",
        "Returns on the wrong side: remove the $430 credit and debit $430, a change of 2 x $430 = $860.",
        "Corrected balance: $52,840 - $1,500 - $720 - $860 = $49,760."
      ],
      why: "Each error left the credit balance too high; the wrong-side posting is corrected by twice its amount.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-15", o: "e2b", type: "mc", marks: 2, diff: 2,
      stem: "Martha's payables control account and list of supplier balances agree. Why does she still check the supplier accounts against the suppliers' statements?",
      options: ["The statements replace the need for a control account", "An error made in both records causes no difference", "The statements show the amounts customers owe", "The statements give the sales tax due to the tax authority"],
      answer: 1,
      wrong: { 0: "Statements come from outside and check balances; the business still keeps its own records.", 2: "Supplier statements show what the business owes suppliers, not what customers owe.", 3: "Sales tax due is worked out from the sales tax account, not supplier statements." },
      why: "An error made in both records, such as an invoice left out of the day book, causes no difference; only outside evidence such as a supplier statement brings it to light.",
      rev: ['solve', 'fact']
    },

    // e2c: identifying and correcting the errors
    {
      id: "e2c-01", o: "e2c", type: "match", marks: 2, diff: 2,
      stem: "Which record does each of these errors at Penrose Optics affect?",
      rows: ["The purchase day book total was undercast", "A supplier's balance was copied to the list as $1,250 instead of $1,520", "An invoice was left out of the purchase day book altogether", "A credit note was posted to the credit side of the supplier's account"],
      cols: ["Control account only", "Supplier accounts or list only", "Both, by the same amount"],
      answer: [0, 1, 2, 1],
      why: "A day book total goes to the control account; supplier accounts are posted item by item. A listing or posting error affects the supplier side only. An invoice never entered reaches neither, so both are understated by the same amount and no difference arises.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-02", o: "e2c", type: "mc", marks: 2, diff: 2,
      stem: "Halton Bikes' purchase day book total for March was undercast by $2,000. The individual invoices were posted correctly to the supplier accounts. Which journal corrects the error?",
      options: ["Dr Payables control $2,000, Cr Purchases $2,000", "Dr Purchases $2,000, Cr Payables control $2,000", "Dr Suspense $2,000, Cr Payables control $2,000", "No journal: increase the list of balances by $2,000"],
      answer: 1,
      wrong: { 0: "Debit and credit are swapped: this would make both accounts $4,000 wrong.", 2: "The same wrong total went to purchases and the control account, so the trial balance agreed and no suspense account arose.", 3: "The supplier accounts are right; the error is in the control account." },
      why: "Both purchases (debit) and the payables control account (credit) received $2,000 too little, so both are increased: Dr Purchases, Cr Payables control.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-03", o: "e2c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following errors would NOT cause a difference between the payables control account balance and the total of the supplier balances?",
      options: ["The purchase day book was overcast", "A supplier's balance was left off the list", "An invoice was posted to the account of the wrong supplier", "A payment was posted to a supplier's account twice"],
      answer: 2,
      wrong: { 0: "The overcast total goes to the control account only, so the two differ.", 1: "The list total is too low, so the two differ.", 3: "The supplier account is debited twice, so the list is too low." },
      why: "Posting to the wrong supplier's account makes one balance too high and another too low by the same amount, so the list total still agrees with the control account.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-04", o: "e2c", type: "num", marks: 2, diff: 2,
      stem: "A supplier invoice of $725 was correctly entered in Orkney Crafts' purchase day book but posted to the debit side of the supplier's account. By how much must the total of the list of supplier balances be increased to correct this? Give your answer to the nearest $.",
      answer: { value: 1450, dp: 0, unit: "$" },
      steps: [
        "The invoice should have been credited $725, raising the balance owed.",
        "It was debited $725, lowering the balance owed by $725.",
        "The balance is too low by $725 + $725 = $1,450."
      ],
      why: "An item on the wrong side of an account is out by twice its amount: the wrong debit is cancelled and the right credit added.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-05", o: "e2c", type: "match", marks: 2, diff: 2,
      stem: "Discounts received of $380 were entered in Nairn Stationers' supplier accounts but left out of the general ledger altogether. Which entry corrects this in each of these accounts?",
      rows: ["Payables control", "Discounts received", "Purchases", "Suspense"],
      cols: ["Debit", "Credit", "No entry"],
      answer: [0, 1, 2, 2],
      why: "Neither side of the discount was recorded, so the trial balance still agreed: Dr Payables control $380, Cr Discounts received $380. Purchases and suspense are untouched.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-06", o: "e2c", type: "mc", marks: 2, diff: 1,
      stem: "An invoice posted to the account of the wrong supplier is an error of ________; it does not change the total of the supplier balances. Which word correctly completes this sentence?",
      options: ["omission", "commission", "principle", "original entry"],
      answer: 1,
      wrong: { 0: "An error of omission leaves a transaction out of the books entirely.", 2: "An error of principle posts to the wrong kind of account, such as an asset to an expense.", 3: "An error of original entry is a wrong amount in the book of prime entry." },
      why: "An error of commission posts the right amount to the wrong account of the same kind, here another supplier's account.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-07", o: "e2c", type: "mc", marks: 2, diff: 3,
      stem: "Discounts received of $260 for the month were posted to Tolland Pumps' general ledger as Dr Discounts received $260, Cr Payables control $260. Which journal corrects the error?",
      options: ["Dr Payables control $260, Cr Discounts received $260", "Dr Discounts received $520, Cr Payables control $520", "Dr Payables control $520, Cr Suspense $520", "Dr Payables control $520, Cr Discounts received $520"],
      answer: 3,
      wrong: { 0: "This only cancels the wrong entry; the right entry must also be made.", 1: "This repeats the wrong entry instead of reversing it.", 2: "Both sides were posted, so the trial balance agreed and no suspense account is involved." },
      why: "The entry was made the wrong way round, so each account is out by twice $260: Dr Payables control $520, Cr Discounts received $520.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-08", o: "e2c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about errors in a payables reconciliation true or false?",
      rows: ["A casting error in the purchase day book affects the control account but not the supplier accounts.", "Correcting an error found only in the list of balances needs a journal entry.", "An invoice left out of the books altogether is found by comparing the control account with the list.", "A supplier's statement can bring to light an invoice that was never recorded."],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "Day book totals go to the control account; supplier accounts are posted item by item. List errors are outside the double entry, so no journal. An invoice missing from both records causes no difference; only outside evidence, such as a statement, finds it.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-09", o: "e2c", type: "mc", marks: 2, diff: 3,
      stem: "Consider these two statements about Gaskell Ltd, whose purchase returns day book total of $3,410 was credited correctly to purchase returns but posted to the payables control account as $3,140. 1: The control account balance is too high by $270. 2: The correction is Dr Purchase returns $270, Cr Payables control $270. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 1 is right: the control account was debited $270 too little, so its credit balance is $270 too high.", 2: "Statement 2 is wrong: purchase returns is already right; the debits and credits differed, so the other side is suspense.", 3: "Statement 1 is right: too small a debit leaves the credit balance too high." },
      why: "Only the control account is wrong, so the trial balance did not agree: the correction is Dr Payables control $270, Cr Suspense $270.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-10", o: "e2c", type: "mc", marks: 2, diff: 2,
      stem: "Lorne Bakery's payables control account shows a credit balance of $33,900. The reconciliation finds the errors in the table. What is the corrected control account balance?",
      table: { caption: "Lorne Bakery: errors found", head: ["Error"], rows: [["The purchase day book was overcast by $900"], ["A payment of $1,750 to a supplier was debited to the control account as $1,570"], ["An invoice of $410 was posted to the supplier's account as $140"]] },
      options: ["$34,980", "$32,820", "$33,090", "$33,000"],
      answer: 1,
      wrong: { 0: "This adds both corrections; an overcast and a short debit both leave the credit balance too high.", 2: "This also adds the $270 invoice error, which is in the supplier account only.", 3: "This corrects the overcast but leaves out the $180 still to be debited for the payment." },
      why: "$33,900 - $900 (overcast) - $180 ($1,750 - $1,570 not yet debited) = $32,820. The invoice error is corrected in the list.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-11", o: "e2c", type: "mc", marks: 2, diff: 2,
      stem: "Gareth's statement from Lowther Ltd shows a credit note of $300 for faulty goods returned. Gareth received the credit note but it was never entered in any of his books. How is this corrected?",
      options: ["Reduce Lowther's account only; the control account is already right", "Increase both the control account and Lowther's account by $300", "Make no entry: it is a timing difference", "Enter it in the returns day book, reducing both records by $300"],
      answer: 3,
      wrong: { 0: "The credit note never reached the returns day book, so the control account is wrong too.", 1: "A credit note reduces what is owed; this moves both the wrong way.", 2: "Gareth has the credit note; leaving it out is his own error, not a timing difference." },
      why: "An unrecorded credit note is missing from both records. Entering it in the returns day book debits the control account (through the total) and Lowther's account.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-12", o: "e2c", type: "mr", marks: 2, diff: 3,
      stem: "Which TWO of the following errors would make the total of the list of supplier balances lower than the payables control account balance?",
      options: ["A supplier's credit balance of $600 was left off the list", "The purchase day book was overcast by $500", "An invoice was posted to the credit side of a supplier's account twice", "Discounts received were posted to the control account but not to the supplier accounts", "A payment was credited to the supplier's account instead of debited"],
      answer: [0, 1],
      wrong: { 2: "Posting an invoice twice makes the supplier's balance, and the list, too high.", 3: "The control account is lowered by the discounts while the supplier accounts are not, so the list is higher.", 4: "Crediting a payment raises the supplier's balance, so the list is too high." },
      why: "A credit balance left off makes the list too low; an overcast day book makes the control account too high. Either leaves the list below the control account.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-13", o: "e2c", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following errors, found in a payables reconciliation, is corrected with an entry in a suspense account? (Where only one account is named, nothing was posted to the other.)",
      options: ["The purchase day book was undercast by $200", "Discounts received of $200 posted to the discounts account only", "An invoice of $200 was left out of the books entirely", "An invoice of $200 was posted to the wrong supplier's account"],
      answer: 1,
      wrong: { 0: "The undercast total went to both purchases and the control account, so the trial balance agreed.", 2: "Nothing was posted on either side, so the trial balance agreed.", 3: "Supplier accounts are memorandum records; this does not touch the general ledger." },
      why: "Only one side of the discount was posted, so the trial balance did not agree and a suspense balance arose. The correction is Dr Payables control $200, Cr Suspense $200.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-14", o: "e2c", type: "num", marks: 2, diff: 3,
      stem: "Sedgefield Motors' list of supplier balances adds up to $21,460. The reconciliation finds the errors in the table. What is the corrected total of the list? Give your answer to the nearest $.",
      table: { caption: "Sedgefield Motors: errors found", head: ["Error"], rows: [["A supplier's credit balance of $1,090 was listed twice"], ["A supplier's debit balance of $250 was listed as a credit balance"], ["A payment of $900 was posted to the supplier's account but not to the control account"]] },
      answer: { value: 19870, dp: 0, unit: "$" },
      steps: [
        "Balance listed twice: deduct $1,090.",
        "Debit balance listed as credit: it was added $250 when it should be deducted $250, so deduct 2 x $250 = $500.",
        "The $900 payment is missing from the control account, not the list: no change to the list.",
        "Corrected list: $21,460 - $1,090 - $500 = $19,870."
      ],
      why: "Listing errors are corrected in the list only; the missing payment is a control account error corrected by journal.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-15", o: "e2c", type: "mc", marks: 2, diff: 2,
      stem: "Ivy finds that a supplier invoice of $5,400 was entered in the purchase day book as $4,500 and posted from there to every account. How should it be corrected?",
      options: ["Increase both the control account and the supplier's account by $900", "Increase the control account only by $900", "Increase both the control account and the supplier's account by $4,500", "Make no correction, as the control account and the list agree"],
      answer: 0,
      wrong: { 1: "The supplier's account was posted from the same wrong figure, so it is also $900 too low.", 2: "$4,500 was recorded; only the $900 shortfall is missing.", 3: "The two records agree only because both carry the same error; the payable is still understated." },
      why: "An error of original entry flows to every record. Purchases, the control account (Dr Purchases, Cr Payables control $900) and the supplier's account are all raised by $900.",
      rev: ['solve', 'fact']
    },

    // e2d: the payables figure in the financial statements
    {
      id: "e2d-01", o: "e2d", type: "mc", marks: 2, diff: 1,
      stem: "Which figure is reported as trade payables in the statement of financial position?",
      options: ["The total of the supplier statements received at the year end", "The control account balance before the reconciliation", "The payables control account balance after correcting its errors", "The list of supplier balances before any correction"],
      answer: 2,
      wrong: { 0: "Statements can include timing items and suppliers' errors; they check the figure but are not it.", 1: "Errors the reconciliation finds must be corrected first.", 3: "The list may contain listing and posting errors." },
      why: "The reconciliation's journals correct the control account, whose balance then agrees with the corrected list and is the payables figure reported.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-02", o: "e2d", type: "num", marks: 2, diff: 2,
      stem: "Westray Kitchens' payables control account shows a credit balance of $36,250 at its year end. The reconciliation finds the items in the table. No supplier has a debit balance. What figure for trade payables should appear in the statement of financial position? Give your answer to the nearest $.",
      table: { caption: "Westray Kitchens: reconciliation items", head: ["Item"], rows: [["The purchase day book was undercast by $1,100"], ["A contra of $480 with the receivables ledger was not entered in the control accounts"], ["A supplier's statement does not yet show a payment of $2,000 sent on the last day of the year"]] },
      answer: { value: 36870, dp: 0, unit: "$" },
      steps: [
        "Undercast day book: add $1,100.",
        "Contra not entered: deduct $480.",
        "The payment in transit is a timing difference: no change.",
        "Trade payables: $36,250 + $1,100 - $480 = $36,870."
      ],
      why: "Payables are the corrected control account balance. The payment has been made and recorded, so the supplier's later recording of it changes nothing.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-03", o: "e2d", type: "mc", marks: 2, diff: 2,
      stem: "After the reconciliation, Fairlie Tools' payables control account has a net credit balance of $28,400. The supplier accounts include two debit balances totalling $1,150. How should these be shown in the statement of financial position?",
      options: ["Payables $28,400 and no receivable", "Payables $27,250 and receivables include $1,150", "Payables $29,550 and no receivable", "Payables $29,550 and receivables include $1,150"],
      answer: 3,
      wrong: { 0: "This nets the debit balances off payables; they are amounts owed to the business.", 1: "This deducts the debit balances a second time; the net figure already has them deducted.", 2: "This grosses up payables but leaves out the asset owed by the suppliers." },
      why: "The net $28,400 is credit balances less debit balances, so credit balances are $28,400 + $1,150 = $29,550. The $1,150 owed back by suppliers is a current asset.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-04", o: "e2d", type: "mc", marks: 2, diff: 1,
      stem: "A debit balance on a supplier's account at the year end is shown in the statement of financial position as a ________. Which words correctly complete this sentence?",
      options: ["current liability", "current asset", "non-current asset", "reduction of purchases"],
      answer: 1,
      wrong: { 0: "A debit balance is owed to the business, not by it.", 2: "It will be refunded or used against the next invoices soon, so it is current.", 3: "Purchases is an expense in profit or loss; the balance is an amount due at the year end." },
      why: "A supplier with a debit balance owes the business money, usually settled soon, so it is a current asset (an other receivable).",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-05", o: "e2d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the payables figure in the financial statements true or false?",
      rows: ["Where no supplier has a debit balance, trade payables are the payables control account balance after the reconciliation's corrections.", "A supplier's own error found on its statement changes the payables figure.", "Trade payables due within twelve months are current liabilities.", "Payments in transit shown by supplier statements are added back to payables."],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "The corrected control account gives the payables figure, a current liability. A supplier's error is corrected by the supplier, and a payment already made has reduced the payable, so neither changes the figure.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-06", o: "e2d", type: "mc", marks: 2, diff: 1,
      stem: "Under which heading in the statement of financial position are trade payables normally reported?",
      options: ["Non-current liabilities", "Equity", "Current assets", "Current liabilities"],
      answer: 3,
      wrong: { 0: "Trade credit is usually paid within weeks, not after more than twelve months.", 1: "Equity is the owners' interest, not amounts owed to suppliers.", 2: "Payables are owed by the business, so they are liabilities." },
      why: "Trade payables are due within twelve months of the reporting date, so they are current liabilities.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-07", o: "e2d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about Ryedale Ltd, which is registered for sales tax. 1: Its trade payables include the sales tax charged on suppliers' invoices. 2: Settlement discounts it may take next year are deducted from trade payables at this year end. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 1 is right: the supplier is owed the full invoice, sales tax included.", 2: "Statement 2 is wrong: a discount received is recorded only when it is taken.", 3: "Statement 1 is right: payables are recorded at the gross invoice amount." },
      why: "The amount owed to a supplier is the full invoice, sales tax included. A settlement discount is recognised only when the business pays early and takes it.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-08", o: "e2d", type: "num", marks: 2, diff: 2,
      stem: "After the reconciliation, Brodie Lighting's supplier accounts show credit balances of $47,300 and debit balances of $1,260; the corrected control account shows a net credit balance of $46,040. What figure is reported as trade payables? Give your answer to the nearest $.",
      answer: { value: 47300, dp: 0, unit: "$" },
      steps: [
        "Check: $47,300 - $1,260 = $46,040, which agrees with the control account.",
        "Debit balances are not netted off payables; they are shown as a current asset.",
        "Trade payables: the credit balances of $47,300."
      ],
      why: "The statement of financial position shows amounts owed to suppliers and amounts owed by suppliers separately, so payables are the total credit balances.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-09", o: "e2d", type: "mc", marks: 2, diff: 3,
      stem: "Ola is preparing Vance Ltd's statement of financial position at 31 December. The payables control account shows $18,950 (credit). The reconciliation finds: the purchase day book was overcast by $350; a supplier's invoice of $1,200 for goods received on 30 December was never recorded; and a payment of $2,500 sent on 31 December is not yet on the supplier's statement. No supplier has a debit balance. What figure should Ola report for trade payables?",
      options: ["$22,300", "$18,600", "$19,800", "$20,500"],
      answer: 2,
      wrong: { 0: "This adds back the payment in transit; the payment was made, so the payable is already reduced.", 1: "This leaves out the unrecorded invoice for goods received before the year end.", 3: "This adds the overcast instead of deducting it." },
      why: "$18,950 - $350 + $1,200 = $19,800. The unrecorded invoice is a liability at the year end; the payment in transit needs no adjustment.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-10", o: "e2d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following items, found during a year-end payables reconciliation, would change the trade payables figure in the statement of financial position?",
      options: ["An invoice posted to the wrong supplier's account", "An unrecorded invoice for goods already received", "A supplier's balance left off the list of balances", "A payment in transit shown on a supplier's statement"],
      answer: 1,
      wrong: { 0: "The total of the supplier accounts, and the control account, are unchanged.", 2: "This is a listing error; the control account, the source of the figure, is right.", 3: "A timing difference: the business's records already show the payment." },
      why: "An unrecorded invoice for goods already received is a liability missing from both records, so recording it raises the control account and the payables reported.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-11", o: "e2d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following correctly describe the trade payables figure reported in the statement of financial position?",
      options: ["It agrees with the total of the corrected supplier credit balances", "It is the total of the supplier statements received at the year end", "It comes from the general ledger, after the reconciliation's journals", "It is net of any debit balances on supplier accounts", "It excludes the sales tax on suppliers' invoices"],
      answer: [0, 2],
      wrong: { 1: "Statements check the figure but include timing items and suppliers' errors.", 3: "Debit balances are shown separately as a current asset, not netted off.", 4: "The amount owed includes the sales tax charged on the invoices." },
      why: "Trade payables are the corrected control account (general ledger) figure, which agrees with the corrected supplier credit balances; debit balances are reported separately.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-12", o: "e2d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements about the trade payables figure in the financial statements is FALSE?",
      options: ["It is taken from the control account before the reconciliation is finished", "It is normally a current liability", "It reflects the journals the reconciliation calls for", "Supplier debit balances are shown separately as assets"],
      answer: 0,
      wrong: { 1: "True: trade payables are normally due within twelve months.", 2: "True: the control account is corrected before its balance is used.", 3: "True: amounts owed by suppliers are not netted off payables." },
      why: "The figure must be the corrected one, so the reconciliation is finished and its journals made before the payables figure is taken.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-13", o: "e2d", type: "num", marks: 2, diff: 3,
      stem: "Arnside Pet Supplies' payables control account shows a net credit balance of $24,600. The reconciliation finds that discounts received of $420 were posted to the supplier accounts but not to the control account, and that the purchase returns day book was undercast by $150. After correction, the supplier accounts include debit balances of $700. What figure is reported as trade payables? Give your answer to the nearest $.",
      answer: { value: 24730, dp: 0, unit: "$" },
      steps: [
        "Discounts received not posted: debit the control account, $24,600 - $420 = $24,180.",
        "Returns day book undercast: debit a further $150, $24,180 - $150 = $24,030.",
        "The corrected net balance is credit balances less the $700 of debit balances.",
        "Trade payables (credit balances): $24,030 + $700 = $24,730."
      ],
      why: "Correct the control account first, then gross up for supplier debit balances, which are shown as a current asset rather than netted off payables.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-14", o: "e2d", type: "mc", marks: 2, diff: 2,
      stem: "Before preparing its financial statements, Coldstream Ltd corrects a purchase day book undercast of $800 found in its payables reconciliation. What is the effect of the correction?",
      options: ["Payables up $800, profit unchanged", "Payables up $800, profit down $800", "Payables down $800, profit up $800", "Payables unchanged, profit down $800"],
      answer: 1,
      wrong: { 0: "The other side of the journal is purchases, an expense, so profit falls.", 2: "An undercast total was too low, so both payables and purchases rise.", 3: "The control account, which gives payables, is credited $800." },
      why: "Dr Purchases $800 raises cost of sales and lowers profit; Cr Payables control $800 raises the liability.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-15", o: "e2d", type: "mc", marks: 2, diff: 2,
      stem: "Pell Ltd, registered for sales tax at 20%, finds from a supplier's statement an invoice for goods received before the year end that it never recorded: $2,000 plus sales tax of $400. By how much do trade payables rise when the invoice is recorded?",
      options: ["$2,000", "$1,600", "$400", "$2,400"],
      answer: 3,
      wrong: { 0: "This leaves out the sales tax; the supplier is owed the full invoice.", 1: "This deducts the sales tax instead of adding it.", 2: "This is only the sales tax, which is recoverable from the tax authority but still owed to the supplier." },
      why: "Pell owes the supplier the gross amount, $2,400. The $400 is debited to the sales tax account and $2,000 to purchases.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-16", o: "e2a", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about the payables ledger control account true or false?",
      rows: [
        "Its balance should equal the total of the balances in the payables ledger",
        "Credit purchases from the purchases day book are credited to it",
        "Payments to suppliers are debited to it",
        "Checking it against the list of supplier balances helps find errors"
      ],
      cols: ["True","False"],
      answer: [0,0,0,0],
      why: "All four are true. The control account summarises the supplier accounts: credit purchases are credited, payments and returns debited, and agreeing it with the list of balances helps find errors.",
      rev: ["solve", "fact"]
    }
  ],

  mtq: []
};
