// ACCA FA part E1: Bank reconciliations. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FA_DATA = window.ACCA_FA_DATA || {}).e1 = {
  lessons: {
    e1a: {
      cap: "Why reconcile the bank",
      tldr: "The cash book and the bank statement record the same account from two sides, so they differ; reconciling explains every difference.",
      icon: "search",
      points: [
        { h: "Two records, one account", t: "The business keeps its own bank account in the ledger (the **cash book**). The bank keeps its own record and sends a copy: the **bank statement**. Both should describe the same money." },
        { h: "Mirror images", t: "Money in the bank is an **asset** to the business, so a **debit** in the cash book. To the bank it is money it owes the customer, so a **credit** on the statement. An overdraft is the reverse." },
        { h: "Timing differences", t: "Some items reach one record before the other. **Unpresented cheques** are in the cash book but not yet paid by the bank; **outstanding lodgements** are paid in and recorded but not yet credited by the bank." },
        { h: "Items the business learns late", t: "Bank charges, interest, standing orders, direct debits, direct credits and **dishonoured cheques** often appear on the statement first. The business must then enter them in its cash book." },
        { h: "Errors on either side", t: "The bookkeeper may post a wrong amount or forget an entry; the bank may put another customer's item on the account. Each error is corrected by the side that made it." },
        { h: "Why it matters", t: "A regular reconciliation checks the ledger against an **independent record**: it finds errors and omissions early, shows old cheques never cleared and helps to detect fraud." },
        { h: "Not part of the double entry", t: "The **bank reconciliation statement** is a working outside the ledger. Only the corrections to the cash book are posted; the reconciliation itself is not." }
      ],
      visual: {
        kind: "compare", title: "The same account seen from two sides",
        cols: ["Cash book", "Bank statement"],
        rows: [
          { h: "Kept by", cells: ["The business", "The bank"] },
          { h: "Money in the bank", cells: ["Debit balance (asset)", "Credit balance"] },
          { h: "Overdraft", cells: ["Credit balance (liability)", "Debit balance"] },
          { h: "Shows first", cells: ["Cheques written, takings paid in", "Charges, interest, direct debits"] },
          { h: "In the ledger", cells: ["Yes: an account", "No: a copy of the bank's record"] }
        ]
      },
      terms: [
        { t: "Cash book", d: "The business's own record of its bank account, used as the bank account in the general ledger." },
        { t: "Bank statement", d: "The bank's record of the customer's account, sent to the customer as a copy." },
        { t: "Unpresented cheque", d: "A cheque written and entered in the cash book that the bank has not yet paid." },
        { t: "Outstanding lodgement", d: "Money paid in and entered in the cash book that the bank has not yet credited." },
        { t: "Dishonoured cheque", d: "A cheque received from a customer that the customer's bank refuses to pay." },
        { t: "Bank reconciliation statement", d: "A working that explains the difference between the cash book and bank statement balances." }
      ],
      traps: [
        { wrong: "A credit balance on the bank statement means an overdraft.", right: "It means money in the account: the bank owes it to the customer." },
        { wrong: "Every difference is a mistake by someone.", right: "Most differences are timing: items one side has recorded and the other has not yet." },
        { wrong: "The reconciliation is posted to the ledger.", right: "It is a working only; just the corrections to the cash book are posted." },
        { wrong: "Reconciling once a year is enough.", right: "Errors are easier to find when recent, so businesses reconcile at least monthly." }
      ],
      check: {
        q: "A cheque paid to a supplier is in the cash book but not yet on the bank statement. What is it?",
        options: ["An unpresented cheque", "An outstanding lodgement", "A dishonoured cheque"],
        answer: 0,
        why: "The business has recorded the payment but the bank has not yet paid the cheque: it is unpresented."
      }
    },
    e1b: {
      cap: "Updating the cash book",
      tldr: "Enter what the bank shows but the cash book lacks, and fix the business's own errors; never the timing items or bank errors.",
      icon: "book",
      points: [
        { h: "Start with the cash book", t: "Before reconciling, update the cash book. Its corrected balance is the figure for the accounts, so every item that belongs in the business's own records goes in." },
        { h: "Credit the cash book", t: "Money that has left the account: **bank charges**, **overdraft interest**, **standing orders**, **direct debits** and **dishonoured cheques**. Each reduces the balance (or deepens an overdraft)." },
        { h: "Debit the cash book", t: "Money that has come in: **interest received**, **direct credits** (customers paying by transfer), dividends paid straight into the account." },
        { h: "Dishonoured cheques", t: "The receipt was recorded but the money never arrived: **Dr Receivables, Cr Bank**. The customer owes the debt again; it is written off only if it later proves irrecoverable." },
        { h: "The business's errors", t: "A payment over-recorded is put right by a **debit** of the excess; a receipt over-recorded by a **credit**. A wrongly added (cast) column is corrected by the amount of the error." },
        { h: "Left out of the cash book", t: "**Unpresented cheques**, **outstanding lodgements** and **errors made by the bank** are not entered: the cash book is already right about them. They go in the reconciliation." },
        { h: "The other side of each entry", t: "Charges and interest paid go to expense accounts, interest received to income, standing orders to the expense they pay (rent, insurance), direct credits to receivables." }
      ],
      visual: {
        kind: "compare", title: "What changes the cash book",
        cols: ["Cash book entry", "Other entry"],
        rows: [
          { h: "Bank charges, interest paid", cells: ["Credit", "Dr Expense"] },
          { h: "Standing order, direct debit", cells: ["Credit", "Dr Expense or payable"] },
          { h: "Dishonoured cheque", cells: ["Credit", "Dr Receivables"] },
          { h: "Direct credit from customer", cells: ["Debit", "Cr Receivables"] },
          { h: "Interest received", cells: ["Debit", "Cr Interest income"] },
          { h: "Unpresented cheque, lodgement", cells: ["None", "In the reconciliation"] },
          { h: "Bank's own error", cells: ["None", "In the reconciliation"] }
        ]
      },
      terms: [
        { t: "Standing order", d: "An instruction to the bank to pay a fixed amount to someone at regular intervals." },
        { t: "Direct debit", d: "An instruction letting a supplier take amounts, fixed or varying, from the account." },
        { t: "Direct credit", d: "Money paid straight into the account by electronic transfer, for example by a customer." },
        { t: "Bank charges", d: "Fees the bank takes from the account for running it; an expense." },
        { t: "Casting error", d: "A mistake in adding up a column, which puts the balance wrong by the error." }
      ],
      example: {
        scenario: "Corvane Ltd's cash book shows a debit balance of $4,820. The bank statement shows bank charges of $60, a direct debit for insurance of $350 and a customer's direct credit of $900, none recorded. A customer's cheque for $280 has been dishonoured, and a supplier payment of $1,530 was entered as $1,350.",
        steps: [
          "Start with the cash book balance: $4,820 debit.",
          "Bank charges: credit $60, balance $4,760.",
          "Direct debit: credit $350, balance $4,410.",
          "Direct credit: debit $900, balance $5,310.",
          "Dishonoured cheque: credit $280, balance $5,030.",
          "Payment under-recorded by $180: credit $180, balance $4,850."
        ],
        answer: "The corrected cash book shows a debit balance of $4,850 (money in the bank)."
      },
      traps: [
        { wrong: "Unpresented cheques are deducted from the cash book.", right: "They were deducted when written; adjusting again counts them twice." },
        { wrong: "A bank error is put right in the cash book.", right: "The cash book is correct; the bank's error goes in the reconciliation." },
        { wrong: "Interest received is credited to the cash book.", right: "Money came in, so the cash book is debited." },
        { wrong: "A dishonoured cheque is written off at once.", right: "The debt is reinstated (Dr Receivables) and written off only if irrecoverable." }
      ],
      check: {
        q: "The statement shows bank charges of $40 not in the cash book. What is the cash book entry?",
        options: ["Credit $40", "Debit $40", "No entry"],
        answer: 0,
        why: "Charges take money out of the account, so the cash book is credited and the expense debited."
      }
    },
    e1c: {
      cap: "The reconciliation",
      tldr: "Bank statement balance, add outstanding lodgements, deduct unpresented cheques, adjust bank errors: the result is the corrected cash book.",
      icon: "arrows",
      points: [
        { h: "The layout", t: "**Balance per bank statement**, add **outstanding lodgements**, less **unpresented cheques**, plus or minus **bank errors** = **balance per corrected cash book**." },
        { h: "Why lodgements are added", t: "The money is already in the cash book but not yet on the statement. Adding it brings the bank's figure up to the business's." },
        { h: "Why cheques are deducted", t: "The cash book has paid them out; the bank has not yet. Deducting them brings the bank's figure down to the business's." },
        { h: "Bank errors", t: "If the bank wrongly **took money out**, add it back to the statement balance; if it wrongly **put money in**, deduct it. The bank will correct its own records." },
        { h: "Overdrafts", t: "Treat an overdrawn balance as a **negative** number and keep the same signs. A negative answer means the corrected cash book shows an overdraft (a credit balance)." },
        { h: "Working either way", t: "Starting from the cash book, reverse every sign: deduct lodgements, add unpresented cheques. Either way the balance found is the other record's balance." },
        { h: "Next month", t: "Items that clear on the next statement drop out. Any still missing are listed again; a cheque unpresented for months should be investigated." }
      ],
      visual: {
        kind: "flow", title: "From bank statement to cash book",
        steps: [
          { h: "Bank statement", t: "Closing balance; overdraft negative" },
          { h: "Add lodgements", t: "Paid in, not yet credited" },
          { h: "Less cheques", t: "Written, not yet presented" },
          { h: "Bank errors", t: "Reverse what the bank did wrong" },
          { h: "Cash book", t: "Equals the corrected cash book" }
        ]
      },
      terms: [
        { t: "Balance per bank statement", d: "The closing balance shown on the bank statement at the reconciliation date." },
        { t: "Balance per cash book", d: "The ledger bank balance after all corrections to the cash book." },
        { t: "Reconciling item", d: "An item that explains a difference between the two balances without an entry in the cash book." },
        { t: "Bank error", d: "A mistake by the bank, such as putting another customer's item on the account." }
      ],
      example: {
        scenario: "At 31 May, Harland Glass's bank statement shows $5,260 in credit. Unpresented cheques total $2,140 and takings of $1,370 paid in on 31 May are not yet credited. The bank wrongly charged Harland with another firm's cheque of $230.",
        steps: [
          "Balance per bank statement: $5,260.",
          "Add outstanding lodgement: $5,260 + $1,370 = $6,630.",
          "Less unpresented cheques: $6,630 - $2,140 = $4,490.",
          "Add back the bank's wrong deduction: $4,490 + $230 = $4,720."
        ],
        answer: "The corrected cash book balance is $4,720 debit; if the cash book shows this, it is reconciled."
      },
      traps: [
        { wrong: "Unpresented cheques are added to the statement balance.", right: "They are deducted: the bank has not yet paid them out." },
        { wrong: "Bank charges go in the reconciliation.", right: "They are entered in the cash book first, so they are not reconciling items." },
        { wrong: "An overdraft is entered as a positive number.", right: "Treat it as negative and keep the same signs." },
        { wrong: "A lodgement credited on the next statement stays a reconciling item.", right: "Once cleared, it drops out of the reconciliation." }
      ],
      check: {
        q: "Starting from the bank statement balance, what is done with outstanding lodgements?",
        options: ["They are added", "They are deducted", "They are left out"],
        answer: 0,
        why: "The money is in the cash book already but not yet on the statement, so it is added to the bank's figure."
      }
    },
    e1d: {
      cap: "Bank in the accounts",
      tldr: "The statement of financial position shows the corrected cash book balance: a current asset, or a current liability if overdrawn.",
      icon: "coins",
      points: [
        { h: "The corrected cash book", t: "Cash at bank in the **statement of financial position** is the **cash book balance after all corrections**, not the figure on the bank statement." },
        { h: "Why not the statement", t: "The statement leaves out cheques already sent and money already paid in. The business's own corrected record is the complete one at the reporting date." },
        { h: "In funds", t: "A debit balance is a **current asset**, usually shown within cash and cash equivalents." },
        { h: "Overdrawn", t: "A credit balance (an overdraft) is a **current liability**. It is not shown as a negative asset." },
        { h: "Several accounts", t: "Balances at different accounts are shown separately (asset and liability) unless there is a legal right to set them off and an intention to settle net." },
        { h: "Profit too", t: "Bank charges, interest and other items entered when correcting the cash book also go to the **statement of profit or loss**, so they change profit as well as cash." }
      ],
      visual: {
        kind: "flow", title: "From the books to the statements",
        steps: [
          { h: "Cash book", t: "Balance before review" },
          { h: "Correct it", t: "Charges, interest, transfers, own errors" },
          { h: "Reconcile", t: "Proves the corrected balance" },
          { h: "Statement", t: "Asset if in funds, liability if overdrawn" }
        ]
      },
      terms: [
        { t: "Cash at bank", d: "Money held in bank accounts; a current asset in the statement of financial position." },
        { t: "Bank overdraft", d: "An amount owed to the bank on a current account; a current liability." },
        { t: "Set-off", d: "Showing an asset and a liability as one net figure, allowed only with a legal right and an intention to settle net." }
      ],
      example: {
        scenario: "At 30 June, Ottery Ltd's cash book shows $2,940 debit before review. The statement shows $3,710 in credit. Bank charges of $90 are not yet recorded; unpresented cheques total $1,620; a lodgement of $760 is not yet credited.",
        steps: [
          "Correct the cash book: $2,940 - $90 charges = $2,850 debit.",
          "Reconcile: $3,710 + $760 - $1,620 = $2,850.",
          "The two agree, so $2,850 is proved.",
          "It is a debit balance, so a current asset."
        ],
        answer: "Cash at bank of $2,850 is shown as a current asset; the $90 charges are an expense."
      },
      traps: [
        { wrong: "Use the bank statement balance in the accounts.", right: "Use the corrected cash book balance." },
        { wrong: "An overdraft is a negative current asset.", right: "It is a current liability." },
        { wrong: "Bank errors change cash at bank.", right: "They affect the bank's record only; the cash book figure stands." }
      ],
      check: {
        q: "A corrected cash book shows a credit balance of $800. How is it shown?",
        options: ["A current liability of $800", "A current asset of $800", "A current asset of -$800"],
        answer: 0,
        why: "A credit balance in the cash book is an overdraft, which is a current liability."
      }
    }
  },
  questions: [
    // e1a: why reconcile, and why the two records differ
    {
      id: "e1a-01", o: "e1a", type: "mc", marks: 2, diff: 1,
      stem: "What is the main purpose of preparing a bank reconciliation statement?",
      options: ["To change the bank statement so that it agrees with the ledger", "To check the ledger bank balance against the bank's own record", "To prove that the trial balance totals agree", "To count the notes and coins held in the till at the month end"],
      answer: 1,
      wrong: { 0: "The business cannot change the bank's record; the reconciliation explains the difference.", 2: "A trial balance proves debits equal credits; it says nothing about the bank's record.", 3: "That is a cash count, not a check of the bank account." },
      why: "A bank reconciliation compares the business's own bank account with an independent record, the bank statement, and explains every difference, showing up errors and missing entries.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-02", o: "e1a", type: "match", marks: 2, diff: 1,
      stem: "Are these statements about the cash book and the bank statement true or false?",
      rows: ["A debit balance in the cash book means the business has money in the bank.", "A credit balance on the bank statement means the account is overdrawn.", "Every difference between the two records is an error by one party.", "A regular bank reconciliation helps to detect fraud and errors."],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "Money in the bank is a debit (asset) to the business and a credit on the bank's statement. Most differences are timing, not errors. Comparing with an independent record helps detect fraud and errors.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-03", o: "e1a", type: "match", marks: 2, diff: 2,
      stem: "Halvard Ltd is comparing its cash book with its bank statement. What kind of difference is each item?",
      rows: ["A cheque paid to a supplier that the bank has not yet paid", "Monthly bank charges that appear only on the statement", "Another customer's lodgement credited to Halvard's account", "Takings paid in on the last day, credited by the bank next week"],
      cols: ["Timing difference", "Not yet in the cash book", "Bank error"],
      answer: [0, 1, 2, 0],
      why: "Unpresented cheques and outstanding lodgements are timing differences. Charges first appear on the statement, so the cash book must be updated. Another customer's item on the account is the bank's error.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-04", o: "e1a", type: "mc", marks: 2, diff: 1,
      stem: "A cheque that a business has written and entered in its cash book, but that the bank has not yet paid, is ________. Which words correctly complete this sentence?",
      options: ["an outstanding lodgement", "a dishonoured cheque", "an unpresented cheque", "a standing order"],
      answer: 2,
      wrong: { 0: "A lodgement is money paid in, not a cheque paid out.", 1: "A dishonoured cheque is one received from a customer that the customer's bank refuses to pay.", 3: "A standing order is a regular payment made by the bank on instruction, not a cheque." },
      why: "The cheque has been recorded by the business but not yet presented to and paid by the bank: an unpresented cheque, a timing difference.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-05", o: "e1a", type: "mc", marks: 2, diff: 1,
      stem: "Money paid into the bank and entered in the cash book, but not yet shown on the bank statement, is ________. Which words correctly complete this sentence?",
      options: ["an outstanding lodgement", "an unpresented cheque", "a direct credit", "a bank error"],
      answer: 0,
      wrong: { 1: "An unpresented cheque is a payment out that the bank has not yet made.", 2: "A direct credit is paid straight into the account and appears on the statement first.", 3: "Nothing is wrong: the bank simply has not yet processed the deposit." },
      why: "A deposit recorded by the business but not yet credited by the bank is an outstanding lodgement (a deposit in transit), a timing difference.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-06", o: "e1a", type: "mc", marks: 2, diff: 1,
      stem: "Mirren Crafts receives a bank statement showing a closing balance of $3,000 credit. What does this mean for Mirren?",
      options: ["Mirren owes the bank $3,000", "Mirren has $3,000 in the bank", "Mirren has $3,000 of cheques not yet presented", "The bank has charged Mirren $3,000 in fees"],
      answer: 1,
      wrong: { 0: "That would be a debit balance on the statement: an overdraft.", 2: "Unpresented cheques do not appear on the statement at all.", 3: "Fees are single entries on the statement, not its closing balance." },
      why: "The statement is prepared from the bank's side: money it holds for a customer is a liability of the bank, a credit. So a credit balance means money in the account.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-07", o: "e1a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct?\n1. The bank statement shows an overdraft as a credit balance.\n2. The cash book shows an overdraft as a credit balance.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: to the bank an overdraft is money owed to it, a debit.", 2: "Only statement 2 is correct; the two records show a balance on opposite sides.", 3: "Statement 2 is correct: an overdraft is a liability, a credit, in the business's books." },
      why: "The two records mirror each other. In the cash book an overdraft is a liability (credit); on the bank statement it is an amount the customer owes the bank (debit).",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-08", o: "e1a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO items cause the cash book and the bank statement to differ only because of timing?",
      options: ["A cheque sent to a supplier that has not yet cleared", "Bank charges not yet recorded in the cash book", "Takings paid in that the bank has not yet credited", "A customer's cheque returned unpaid by the bank", "A cheque payment entered in the cash book at the wrong amount"],
      answer: [0, 2],
      wrong: { 1: "Charges need an entry in the cash book; they are an omission to correct, not timing.", 3: "A dishonoured cheque must be entered in the cash book; it will not clear by itself.", 4: "This is the business's error and must be corrected in the cash book." },
      why: "Unpresented cheques and outstanding lodgements are already correct in the cash book and will clear by themselves. The other items need an entry in the cash book.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-09", o: "e1a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a reason why a bank statement balance may differ from the cash book balance?",
      options: ["Cheques sent to suppliers at the month end have not yet cleared", "The bank has charged interest on an overdraft", "Credit sales are recorded but customers have not yet paid", "A customer's cheque has been returned unpaid"],
      answer: 2,
      wrong: { 0: "Unpresented cheques are a common timing difference.", 1: "Interest appears on the statement before the cash book is updated.", 3: "A dishonoured cheque is on the statement before it is entered in the cash book." },
      why: "Unpaid credit sales sit in receivables; no money has passed through the bank, so neither the cash book nor the statement records them.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-10", o: "e1a", type: "mc", marks: 2, diff: 2,
      stem: "Hana runs a florist and receives a bank statement every month. Her accountant advises her to reconcile the bank account monthly rather than once a year. What is the best reason for this advice?",
      options: ["The bank needs a reconciliation before it sends statements", "Monthly reconciliations remove the need to keep a cash book", "The bank statement is only correct once it has been reconciled", "Errors and missing entries are found while they are recent"],
      answer: 3,
      wrong: { 0: "The bank sends statements whatever the customer does.", 1: "The reconciliation is built from the cash book; it does not replace it.", 2: "The statement is the bank's record; reconciling explains it, it does not correct it." },
      why: "Reconciling often means each difference is traced while the documents and memories are fresh, and errors or fraud are caught quickly.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-11", o: "e1a", type: "match", marks: 2, diff: 2,
      stem: "Selby Garage compares its records at the month end. For each item, which record usually shows it first?",
      rows: ["A cheque written to a parts supplier", "A standing order for rent", "Cash takings paid in on the last day", "Interest paid by the bank on the balance"],
      cols: ["Cash book first", "Bank statement first"],
      answer: [0, 1, 0, 1],
      why: "Cheques written and money paid in are recorded by the business when they happen. Standing orders and interest are made by the bank, so the business learns of them from the statement.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-12", o: "e1a", type: "mc", marks: 2, diff: 2,
      stem: "A bank statement is prepared from the ________ point of view, so money held in the account appears as a ________ balance. Which words correctly complete this sentence?",
      options: ["customer's / credit", "bank's / debit", "bank's / credit", "customer's / debit"],
      answer: 2,
      wrong: { 0: "The statement is the bank's record, not the customer's.", 1: "Money the bank holds for a customer is owed by the bank: a credit, not a debit.", 3: "From the customer's side money in the bank is a debit, but the statement is the bank's record." },
      why: "The statement copies the bank's own records. A customer's deposit is a liability of the bank, so it is a credit balance on the statement.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-13", o: "e1a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about reconciling the cash book with the bank statement are correct?",
      options: ["The reconciliation statement is posted as part of the double entry", "Comparing the two records shows statement items still to be entered in the cash book", "Reconciling changes the bank's own records", "Reconciling can reveal cheques recorded months ago that have never cleared", "Reconciling is needed only when the account is overdrawn"],
      answer: [1, 3],
      wrong: { 0: "The reconciliation is a working outside the ledger; only cash book corrections are posted.", 2: "The business cannot change the bank's records; it can only point out bank errors.", 4: "It is useful whatever the balance." },
      why: "Comparing the two records shows statement items missing from the cash book and old cheques still listed as unpresented, which should be investigated.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-14", o: "e1a", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about bank reconciliations true or false?",
      rows: ["The bank reconciliation statement is posted to the general ledger.", "The cash book is a ledger account; the bank statement is a copy of the bank's record.", "Bank charges are a timing difference needing no cash book entry.", "A difference caused by an unpresented cheque disappears once the cheque clears."],
      cols: ["True", "False"],
      answer: [1, 0, 1, 0],
      why: "The reconciliation is a working, not a ledger entry. Bank charges must be entered in the cash book. An unpresented cheque is a timing difference that clears by itself.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-15", o: "e1a", type: "mc", marks: 2, diff: 1,
      stem: "Osric's cash book shows a credit balance of $1,200 at the month end. What does this mean?",
      options: ["He has $1,200 in the bank", "His records show he is overdrawn by $1,200", "The bank owes him $1,200 of interest", "He has written $1,200 of cheques that are not yet presented"],
      answer: 1,
      wrong: { 0: "Money in the bank is a debit balance in the cash book.", 2: "Interest is a single entry, not the account's balance.", 3: "Unpresented cheques are part of the credit side, not the balance itself." },
      why: "In the business's own books the bank account is an asset when in funds (debit) and a liability when overdrawn (credit).",
      rev: ['solve', 'fact']
    },

    // e1b: correcting the cash book
    {
      id: "e1b-01", o: "e1b", type: "num", marks: 2, diff: 2,
      stem: "Bellamy Ltd's cash book shows a debit balance of $5,640. The bank statement shows the items below, none of which is in the cash book. What is the corrected cash book balance? Give its size to the nearest $.",
      table: { caption: "Items on Bellamy's bank statement only", head: ["Item", "$"], rows: [["Bank charges", "85"], ["Direct debit for insurance", "240"], ["Direct credit from a customer", "1,150"], ["Customer's cheque dishonoured", "310"]] },
      answer: { value: 6155, dp: 0, unit: "$" },
      steps: [
        "Start: $5,640 debit.",
        "Deduct charges, direct debit and dishonoured cheque: $85 + $240 + $310 = $635.",
        "Add the direct credit: $1,150.",
        "Corrected balance = $5,640 - $635 + $1,150 = $6,155 debit."
      ],
      why: "Money out (charges, direct debits, dishonoured cheques) is credited to the cash book; money in (direct credits) is debited.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-02", o: "e1b", type: "mc", marks: 2, diff: 2,
      stem: "Carrick Signs' cash book shows a debit balance of $2,400. A standing order of $180 is on the bank statement but not in the cash book, and a receipt from a customer of $1,270 was entered in the cash book as $1,720. What is the corrected cash book balance?",
      options: ["$2,670", "$1,950", "$1,770", "$2,130"],
      answer: 2,
      wrong: { 0: "This adds the $450 error instead of deducting it.", 1: "This leaves out the standing order.", 3: "This adds the standing order instead of deducting it." },
      why: "The standing order reduces the balance by $180. The receipt was over-recorded by $450, so the cash book is credited with $450: $2,400 - $180 - $450 = $1,770.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-03", o: "e1b", type: "match", marks: 2, diff: 1,
      stem: "Dunmore Ltd is updating its cash book from the bank statement. What entry, if any, does each item need in the cash book?",
      rows: ["Bank charges", "Interest received on the balance", "A cheque to a supplier not yet presented", "A customer's cheque dishonoured"],
      cols: ["Debit", "Credit", "No entry"],
      answer: [1, 0, 2, 1],
      why: "Charges and dishonoured cheques take money out (credit). Interest received brings money in (debit). An unpresented cheque is already in the cash book and only goes in the reconciliation.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-04", o: "e1b", type: "mc", marks: 2, diff: 2,
      stem: "A cheque for $520 received from Pell, a credit customer, was entered in Elstow Ltd's cash book. The bank statement now shows it was dishonoured. Which journal does Elstow make?",
      options: ["Dr Bank $520, Cr Receivables $520", "Dr Irrecoverable debts $520, Cr Bank $520", "Dr Sales $520, Cr Bank $520", "Dr Receivables $520, Cr Bank $520"],
      answer: 3,
      wrong: { 0: "Debit and credit are swapped: this records the receipt a second time.", 1: "The debt is not written off just because a cheque bounced; Pell still owes the money.", 2: "The sale did happen; it is the payment that failed." },
      why: "The receipt never arrived, so the bank entry is reversed (credit bank) and Pell owes the money again (debit receivables).",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-05", o: "e1b", type: "num", marks: 2, diff: 3,
      stem: "Fenwick Ltd's cash book shows an overdraft of $1,840. The bank statement shows bank charges of $65, overdraft interest of $120 and a dividend of $400 paid straight into the account, none recorded in the cash book. What is the size of the corrected overdraft? Give your answer to the nearest $.",
      answer: { value: 1625, dp: 0, unit: "$" },
      steps: [
        "Treat the overdraft as negative: -$1,840.",
        "Charges and interest take money out: -$1,840 - $65 - $120 = -$2,025.",
        "The dividend brings money in: -$2,025 + $400 = -$1,625.",
        "The corrected cash book shows an overdraft of $1,625."
      ],
      why: "Charges and interest deepen the overdraft (credit the cash book); the dividend received reduces it (debit the cash book).",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-06", o: "e1b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following items found on the bank statement does NOT need an entry in the cash book?",
      options: ["A standing order for rent", "Interest charged on the overdraft", "A lodgement of another company credited by mistake", "A customer's cheque returned unpaid by the customer's bank"],
      answer: 2,
      wrong: { 0: "The rent has been paid, so the cash book must be credited.", 1: "Interest has been taken from the account, so the cash book must be credited.", 3: "The receipt failed, so the cash book must be credited and the receivable reinstated." },
      why: "A bank error is the bank's to correct. The cash book is already right, so the error is shown only in the reconciliation.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-07", o: "e1b", type: "mc", marks: 2, diff: 1,
      stem: "When the bank statement shows a direct debit that the business has not recorded, the cash book is ________. Which words correctly complete this sentence?",
      options: ["debited with the amount", "left as it is until next month", "credited with twice the amount", "credited with the amount"],
      answer: 3,
      wrong: { 0: "A direct debit takes money out, so the cash book is credited, not debited.", 1: "The payment has happened and the cash book must show it now.", 2: "Nothing has been recorded yet, so a single entry is enough." },
      why: "A direct debit is a payment from the account: credit the cash book and debit the expense or payable it settles.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-08", o: "e1b", type: "num", marks: 2, diff: 2,
      stem: "Garside Ltd's cash book shows a debit balance of $3,250. The receipts column was undercast by $1,000, and bank charges of $45 are on the statement but not in the cash book. What is the corrected cash book balance? Give its size to the nearest $.",
      answer: { value: 4205, dp: 0, unit: "$" },
      steps: [
        "Receipts were added up $1,000 too low, so add $1,000: $3,250 + $1,000 = $4,250.",
        "Deduct the bank charges: $4,250 - $45 = $4,205.",
        "Corrected balance: $4,205 debit."
      ],
      why: "An undercast receipts (debit) column understates the balance by the error; charges reduce it.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-09", o: "e1b", type: "mc", marks: 2, diff: 2,
      stem: "Hesketh Ltd paid a supplier $2,460 by cheque but entered the payment in its cash book as $2,640. How is this corrected?",
      options: ["Debit the cash book with $180", "Credit the cash book with $180", "Debit the cash book with $2,460", "Adjust the bank statement balance instead"],
      answer: 0,
      wrong: { 1: "Crediting would take a further $180 off a balance that is already too low.", 2: "Only the excess is wrong; reversing the whole payment would remove a real payment.", 3: "The error is in Hesketh's own books, so the cash book is corrected." },
      why: "The payment was over-recorded by $180, so the balance is $180 too low. A debit of $180 to the cash book puts it right.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-10", o: "e1b", type: "mr", marks: 2, diff: 2,
      stem: "Ingram Ltd compares its cash book with its bank statement. Which TWO items should be entered in the cash book?",
      options: ["A cheque paid in on the last day, not yet on the statement", "Interest charged on the overdraft", "A cheque to a supplier not yet presented", "A customer's payment received by direct credit", "The bank's mistaken debit of another firm's cheque"],
      answer: [1, 3],
      wrong: { 0: "An outstanding lodgement is already in the cash book; it goes in the reconciliation.", 2: "An unpresented cheque is already in the cash book; it goes in the reconciliation.", 4: "A bank error is corrected by the bank and shown in the reconciliation." },
      why: "Items made by the bank that Ingram has not yet recorded (interest, direct credits) belong in the cash book. Timing items and bank errors do not.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-11", o: "e1b", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about correcting the cash book true or false?",
      rows: ["Corrections to the cash book are posted to the ledger, unlike the reconciliation.", "A bank error is corrected by an entry in the cash book.", "Unrecorded bank charges reduce profit once they are entered.", "Interest received shown only on the statement is credited to the cash book."],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Cash book corrections are double entries; the reconciliation is a working. Bank errors stay out of the cash book. Charges are an expense. Interest received is a debit in the cash book.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-12", o: "e1b", type: "num", marks: 2, diff: 3,
      stem: "Jessop Ltd's cash book shows a debit balance of $7,320. Comparing it with the bank statement reveals the items below. What is the corrected cash book balance? Give its size to the nearest $.",
      table: { caption: "Jessop Ltd: items found", head: ["Item", "$"], rows: [["Standing order for rent, not in the cash book", "600"], ["Customer's cheque dishonoured", "890"], ["Bank charges, not in the cash book", "55"], ["Cheque payment entered twice in the cash book", "1,140"], ["Direct credit from a customer, not in the cash book", "2,300"]] },
      answer: { value: 9215, dp: 0, unit: "$" },
      steps: [
        "Start: $7,320.",
        "Deduct standing order, dishonoured cheque and charges: $600 + $890 + $55 = $1,545.",
        "Add back the duplicated payment: $1,140.",
        "Add the direct credit: $2,300.",
        "Corrected balance = $7,320 - $1,545 + $1,140 + $2,300 = $9,215 debit."
      ],
      why: "A payment entered twice understates the balance by one payment, so it is debited back. Money out is credited; money in is debited.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-13", o: "e1b", type: "mc", marks: 2, diff: 2,
      stem: "Kilbride Ltd's cash book shows a debit balance of $4,100. The bank statement shows interest received of $75 and bank charges of $40, neither yet recorded. A cheque payment of $380 has not yet been presented. What is the corrected cash book balance?",
      options: ["$3,755", "$4,135", "$4,065", "$4,215"],
      answer: 1,
      wrong: { 0: "This also deducts the unpresented cheque, which is already in the cash book.", 2: "Debit and credit are swapped: interest is deducted and charges added.", 3: "This adds the bank charges instead of deducting them." },
      why: "$4,100 + $75 interest - $40 charges = $4,135. The unpresented cheque was deducted when written and is only a reconciling item.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-14", o: "e1b", type: "mc", marks: 2, diff: 1,
      stem: "Bridget runs a dog-grooming business. Her bank statement shows bank charges of $70 that she has not recorded. Which journal records them?",
      options: ["Dr Bank $70, Cr Bank charges $70", "Dr Bank charges $70, Cr Bank $70", "Dr Bank charges $70, Cr Payables $70", "Dr Suspense $70, Cr Bank $70"],
      answer: 1,
      wrong: { 0: "Debit and credit are swapped: this would increase the bank balance.", 2: "The bank has already taken the money, so nothing is owed.", 3: "The account is known; charges are an expense, not a suspense item." },
      why: "The charges are an expense (debit) and have already left the bank account (credit bank).",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-15", o: "e1b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct?\n1. A standing order shown on the bank statement but missing from the cash book must be credited to the cash book.\n2. An unpresented cheque is entered in the cash book when the bank finally pays it.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: the cheque was entered when written; entering it again would count it twice.", 2: "Only statement 1 is correct.", 3: "Statement 1 is correct: the standing order has paid money out." },
      why: "Standing orders are paid by the bank and must be added to the cash book. Unpresented cheques are already there; they clear by themselves.",
      rev: ['solve', 'fact']
    },

    // e1c: the reconciliation
    {
      id: "e1c-01", o: "e1c", type: "num", marks: 2, diff: 1,
      stem: "Lowther Ltd's bank statement shows a balance of $6,420 in credit. Unpresented cheques total $1,870 and outstanding lodgements total $930. What is the balance in the corrected cash book? Give its size to the nearest $.",
      answer: { value: 5480, dp: 0, unit: "$" },
      steps: [
        "Balance per bank statement: $6,420.",
        "Add outstanding lodgements: $6,420 + $930 = $7,350.",
        "Less unpresented cheques: $7,350 - $1,870 = $5,480.",
        "Balance per cash book: $5,480 debit."
      ],
      why: "Lodgements are in the cash book but not yet on the statement, so they are added; unpresented cheques are already deducted in the cash book, so they are deducted.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1c-02", o: "e1c", type: "mc", marks: 2, diff: 2,
      stem: "Marlow Ltd's corrected cash book shows a debit balance of $3,200. Unpresented cheques total $1,150 and an outstanding lodgement is $640. What balance does the bank statement show?",
      options: ["$2,690 in credit", "$4,990 in credit", "$1,410 in credit", "$3,710 in credit"],
      answer: 3,
      wrong: { 0: "This uses the signs for starting at the bank statement; from the cash book they are reversed.", 1: "This adds the lodgement too; the bank has not yet credited it, so it is deducted.", 2: "This deducts both items; unpresented cheques are added back from the cash book side." },
      why: "From the cash book: add back cheques the bank has not paid, deduct the lodgement it has not credited: $3,200 + $1,150 - $640 = $3,710.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1c-03", o: "e1c", type: "match", marks: 2, diff: 2,
      stem: "Nayland Ltd reconciles from the bank statement balance to the corrected cash book balance. How is each item treated?",
      rows: ["Cheques to suppliers not yet presented", "Takings paid in but not yet credited", "Bank charges, now entered in the cash book", "Another firm's cheque wrongly debited by the bank"],
      cols: ["Add", "Deduct", "Leave out"],
      answer: [1, 0, 2, 0],
      why: "Unpresented cheques are deducted and lodgements added. Charges entered in the cash book no longer differ. A wrong debit by the bank is added back to its balance.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1c-04", o: "e1c", type: "num", marks: 2, diff: 3,
      stem: "Pinfold Ltd's bank statement shows an overdraft of $2,350. Unpresented cheques total $780 and an outstanding lodgement is $1,600. What is the size of the balance in the corrected cash book? Give your answer to the nearest $.",
      answer: { value: 1530, dp: 0, unit: "$" },
      steps: [
        "Treat the overdraft as negative: -$2,350.",
        "Add the outstanding lodgement: -$2,350 + $1,600 = -$750.",
        "Deduct unpresented cheques: -$750 - $780 = -$1,530.",
        "The cash book shows an overdraft (credit balance) of $1,530."
      ],
      why: "With an overdraft, use negative numbers and keep the usual signs: add lodgements, deduct unpresented cheques.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1c-05", o: "e1c", type: "mc", marks: 2, diff: 3,
      stem: "Quarry Lane Ltd's bank statement shows an overdraft of $900. Outstanding lodgements are $1,400 and unpresented cheques $300. What balance should the corrected cash book show?",
      options: ["$200 debit", "$200 credit", "$2,000 debit", "$2,000 credit"],
      answer: 0,
      wrong: { 1: "The size is right but the side is wrong: a positive result is money in the bank, a debit.", 2: "This treats the overdraft as money in the bank.", 3: "This reverses the signs: lodgements are added and unpresented cheques deducted." },
      why: "-$900 + $1,400 - $300 = $200. A positive balance means money in the bank: a debit in the cash book.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1c-06", o: "e1c", type: "mc", marks: 2, diff: 2,
      stem: "Rowan Ltd's bank statement shows $4,000 in credit. It includes a lodgement of $500 that belongs to another customer, credited to Rowan by mistake. Unpresented cheques total $700. What is the corrected cash book balance?",
      options: ["$2,800", "$3,300", "$3,800", "$4,200"],
      answer: 0,
      wrong: { 2: "This adds the bank's error instead of deducting it.", 1: "This ignores the bank's error.", 3: "This adds the unpresented cheques instead of deducting them." },
      why: "Remove the wrong credit and deduct unpresented cheques: $4,000 - $500 - $700 = $2,800.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1c-07", o: "e1c", type: "mc", marks: 2, diff: 1,
      stem: "In a reconciliation that starts from the bank statement balance, unpresented cheques are ________. Which word correctly completes this sentence?",
      options: ["added", "deducted", "left out altogether", "doubled"],
      answer: 1,
      wrong: { 0: "Adding would move the bank's figure further from the cash book.", 2: "They are a real difference and must be listed.", 3: "Each cheque is a single amount." },
      why: "The cash book has already paid them out but the bank has not, so they are deducted from the statement balance.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1c-08", o: "e1c", type: "num", marks: 2, diff: 3,
      stem: "Sefton Ltd's cash book shows a debit balance of $3,460 before the items below were found. What balance does the bank statement show? Give its size to the nearest $.",
      table: { caption: "Sefton Ltd: items found", head: ["Item", "$"], rows: [["Bank charges, not in the cash book", "75"], ["Direct credit from a customer, not in the cash book", "1,200"], ["Unpresented cheques", "2,110"], ["Outstanding lodgement", "1,780"]] },
      answer: { value: 4915, dp: 0, unit: "$" },
      steps: [
        "Correct the cash book: $3,460 - $75 + $1,200 = $4,585 debit.",
        "From the corrected cash book, deduct the outstanding lodgement: $4,585 - $1,780 = $2,805.",
        "Add the unpresented cheques: $2,805 + $2,110 = $4,915.",
        "The bank statement shows $4,915 in credit."
      ],
      why: "First correct the cash book; then work back to the bank's figure, reversing the usual signs.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1c-09", o: "e1c", type: "mc", marks: 2, diff: 2,
      stem: "Imran's bank statement shows $12,300 in credit and his cash book shows $10,950 debit. A single item explains the whole difference. Which of these could it be?",
      options: ["Outstanding lodgements of $1,350", "Unpresented cheques of $1,350", "Bank charges of $1,350 not in the cash book", "A dishonoured cheque of $1,350 not in the cash book"],
      answer: 1,
      wrong: { 0: "Lodgements not yet credited make the statement lower, not higher.", 2: "Charges taken by the bank make the statement lower than the cash book.", 3: "A dishonoured cheque makes the statement lower than the cash book." },
      why: "The statement is $1,350 higher. Unpresented cheques have been deducted in the cash book but not yet by the bank, so they leave the statement higher.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1c-10", o: "e1c", type: "mr", marks: 2, diff: 3,
      stem: "Which TWO items make the bank statement balance higher than the cash book balance?",
      options: ["Outstanding lodgements", "Bank charges not yet recorded", "Unpresented cheques", "A standing order not yet recorded", "A direct credit not yet recorded"],
      answer: [2, 4],
      wrong: { 0: "The cash book has the money but the bank does not yet, so the statement is lower.", 1: "The bank has taken the charges, so the statement is lower.", 3: "The bank has paid it, so the statement is lower." },
      why: "Unpresented cheques are deducted only in the cash book; a direct credit is added only by the bank. Both leave the statement higher.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1c-11", o: "e1c", type: "num", marks: 2, diff: 3,
      stem: "Thurlow Ltd's corrected cash book shows a debit balance of $8,200. Outstanding lodgements total $2,450 and unpresented cheques $3,075. The bank also wrongly debited Thurlow's account with another firm's cheque for $160. What balance does the bank statement show? Give its size to the nearest $.",
      answer: { value: 8665, dp: 0, unit: "$" },
      steps: [
        "Start from the cash book: $8,200.",
        "Deduct outstanding lodgements: $8,200 - $2,450 = $5,750.",
        "Add unpresented cheques: $5,750 + $3,075 = $8,825.",
        "Deduct the bank's wrong debit, which lowers its balance: $8,825 - $160 = $8,665."
      ],
      why: "Working from the cash book reverses each sign. The bank's mistaken debit has reduced the statement balance, so it is deducted too.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1c-12", o: "e1c", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about preparing a bank reconciliation true or false?",
      rows: ["The reconciliation may start from either balance and work to the other.", "Outstanding lodgements are added to the bank statement balance.", "Unpresented cheques are added to the bank statement balance.", "Once reconciled, the bank statement balance goes into the accounts."],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Either starting point works if the signs are reversed. From the statement, lodgements are added and unpresented cheques deducted. The accounts use the corrected cash book balance.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1c-13", o: "e1c", type: "mc", marks: 2, diff: 3,
      stem: "Umber Ltd's bank statement shows $1,950 in credit. Outstanding lodgements are $820 and unpresented cheques $3,100. What balance should the corrected cash book show?",
      options: ["$330 debit", "$330 credit", "$4,230 debit", "$5,870 debit"],
      answer: 1,
      wrong: { 0: "The size is right but the result is negative: an overdraft, a credit balance.", 2: "This reverses the signs of both items.", 3: "This adds both items." },
      why: "$1,950 + $820 - $3,100 = -$330. A negative result means the cash book shows an overdraft: a credit balance.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1c-14", o: "e1c", type: "mc", marks: 2, diff: 2,
      stem: "Lena's March reconciliation listed an outstanding lodgement of $640. The April statement shows it credited on 2 April. How should Lena treat it in the April reconciliation?",
      options: ["Add it to the April statement balance", "Debit it again in the cash book", "Leave it out: it has now cleared", "Deduct it from the April statement balance"],
      answer: 2,
      wrong: { 0: "The April statement already includes it, so adding it would count it twice.", 1: "It was entered in March; entering it again would double the receipt.", 3: "Nothing needs reversing; the timing difference has simply ended." },
      why: "A timing difference ends once the bank records the item. It is then on both records and is no longer a reconciling item.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1c-15", o: "e1c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct?\n1. Bank charges found on the statement are listed in the reconciliation as an item to deduct.\n2. A bank error is corrected by an entry in the cash book.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 3,
      wrong: { 0: "Statement 1 is wrong: charges are entered in the cash book, so they no longer differ.", 1: "Statement 2 is wrong: the bank's error goes in the reconciliation only.", 2: "Both statements are wrong." },
      why: "Bank charges are entered in the cash book, so they are not reconciling items; bank errors go in the reconciliation, not the cash book.",
      rev: ['solve', 'fact']
    },

    // e1d: the bank balance in the financial statements
    {
      id: "e1d-01", o: "e1d", type: "mc", marks: 2, diff: 1,
      stem: "Which bank balance is shown in a company's statement of financial position?",
      options: ["The closing balance on the bank statement", "The corrected cash book balance", "The cash book balance before correction", "The bank statement balance plus unpresented cheques"],
      answer: 1,
      wrong: { 0: "The statement leaves out items the business has already recorded, such as cheques sent.", 2: "Items such as bank charges must be entered first.", 3: "Unpresented cheques are deducted from the statement balance, not added." },
      why: "The business's own record, once corrected for items it had missed, is the complete record at the reporting date.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1d-02", o: "e1d", type: "num", marks: 2, diff: 2,
      stem: "Vantry Ltd has the bank details below at its year end. What amount should be shown for cash at bank in its statement of financial position? Give your answer to the nearest $.",
      table: { caption: "Vantry Ltd: year end", head: ["Item", "$"], rows: [["Bank statement balance (in credit)", "9,100"], ["Cash book balance before correction (debit)", "7,890"], ["Bank charges not in the cash book", "250"], ["Unpresented cheques", "2,640"], ["Outstanding lodgement", "1,180"]] },
      answer: { value: 7640, dp: 0, unit: "$" },
      steps: [
        "Correct the cash book: $7,890 - $250 = $7,640.",
        "Check with the reconciliation: $9,100 + $1,180 - $2,640 = $7,640.",
        "The two agree, so cash at bank is $7,640."
      ],
      why: "The statement of financial position uses the corrected cash book balance, here proved by the reconciliation.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1d-03", o: "e1d", type: "mc", marks: 2, diff: 1,
      stem: "Wenlock Ltd's corrected cash book shows a credit balance of $2,300 at the year end. How is this shown in the statement of financial position?",
      options: ["A current asset of $2,300", "A non-current liability of $2,300", "A current liability of $2,300", "A deduction from equity of $2,300"],
      answer: 2,
      wrong: { 0: "A credit balance in the cash book is an overdraft, not money in the bank.", 1: "An overdraft is repayable on demand, so it is current.", 3: "An overdraft is owed to the bank; it is not part of equity." },
      why: "A credit balance in the cash book is a bank overdraft, an amount owed to the bank and repayable on demand: a current liability.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1d-04", o: "e1d", type: "mc", marks: 2, diff: 2,
      stem: "Yardley Ltd has the year-end bank details below. What figure for cash at bank should appear in its statement of financial position?",
      table: { caption: "Yardley Ltd: year end", head: ["Item", "$"], rows: [["Bank statement balance (in credit)", "5,600"], ["Cash book balance before correction (debit)", "4,700"], ["Direct debit not in the cash book", "300"], ["Unpresented cheques", "1,900"], ["Outstanding lodgements", "700"]] },
      options: ["$4,700", "$5,600", "$6,800", "$4,400"],
      answer: 3,
      wrong: { 0: "This is the cash book before the direct debit is entered.", 1: "This is the bank statement balance, which leaves out timing items.", 2: "This reverses the reconciling items: cheques added and lodgements deducted." },
      why: "Corrected cash book: $4,700 - $300 = $4,400. Check: $5,600 + $700 - $1,900 = $4,400.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1d-05", o: "e1d", type: "match", marks: 2, diff: 2,
      stem: "Abberley Ltd's cash book is being finalised at the year end. Does each item change the cash at bank figure from the cash book balance before correction?",
      rows: ["Bank charges not yet recorded", "Unpresented cheques", "An error made by the bank", "A customer's direct credit not yet recorded"],
      cols: ["Yes", "No"],
      answer: [0, 1, 1, 0],
      why: "Only items that need an entry in the cash book change the figure. Unpresented cheques and bank errors go in the reconciliation only.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1d-06", o: "e1d", type: "num", marks: 2, diff: 3,
      stem: "Brackley Ltd's year-end bank statement shows an overdraft of $3,400. Unpresented cheques total $1,250 and an outstanding lodgement is $2,050. The cash book needs no correction. What is the size of the bank overdraft in the statement of financial position? Give your answer to the nearest $.",
      answer: { value: 2600, dp: 0, unit: "$" },
      steps: [
        "Treat the overdraft as negative: -$3,400.",
        "Add the outstanding lodgement: -$3,400 + $2,050 = -$1,350.",
        "Deduct unpresented cheques: -$1,350 - $1,250 = -$2,600.",
        "The corrected cash book shows an overdraft of $2,600, a current liability."
      ],
      why: "The reconciliation gives the corrected cash book balance; a negative result is an overdraft shown as a current liability.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1d-07", o: "e1d", type: "mc", marks: 2, diff: 1,
      stem: "In the statement of financial position, money held in a bank current account is shown as ________. Which words correctly complete this sentence?",
      options: ["a non-current asset", "a current asset", "a current liability", "part of equity"],
      answer: 1,
      wrong: { 0: "Cash is available now; it is not held for use over several years.", 2: "Only an overdrawn account is a liability.", 3: "Equity is the owners' interest, not an asset." },
      why: "Cash at bank is available for immediate use, so it is a current asset, part of cash and cash equivalents.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1d-08", o: "e1d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about the bank figure in the statement of financial position are correct?",
      options: ["It equals the bank statement balance at the year end", "It is the cash book balance after all corrections", "Outstanding lodgements are shown as receivables", "An overdraft is shown as a current liability", "Unpresented cheques are added back to cash at bank"],
      answer: [1, 3],
      wrong: { 0: "The statement leaves out timing items already in the cash book.", 2: "The money has been paid in and belongs in cash at bank.", 4: "The cheques have been sent; the money is no longer the business's." },
      why: "The corrected cash book balance is used; when it is a credit balance (an overdraft) it is a current liability.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1d-09", o: "e1d", type: "mc", marks: 2, diff: 2,
      stem: "Pavel's bank statement shows $14,200 in credit at his year end. His cash book is fully up to date, there are no outstanding lodgements and unpresented cheques total $3,300. What should Pavel show as cash at bank?",
      options: ["$10,900", "$17,500", "$14,200", "$7,600"],
      answer: 0,
      wrong: { 2: "This is the bank statement balance, ignoring cheques already sent.", 1: "This adds the unpresented cheques instead of deducting them.", 3: "This deducts the unpresented cheques twice." },
      why: "The corrected cash book equals the statement balance less unpresented cheques: $14,200 - $3,300 = $10,900.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1d-10", o: "e1d", type: "num", marks: 2, diff: 3,
      stem: "Cotgrave Ltd's cash book shows a debit balance of $6,050 at the year end before the items below. What should be shown as cash at bank in the statement of financial position? Give your answer to the nearest $.",
      table: { caption: "Cotgrave Ltd: items found", head: ["Item", "$"], rows: [["Standing order not in the cash book", "420"], ["Interest received not in the cash book", "35"], ["Customer's cheque dishonoured", "560"], ["Unpresented cheques", "1,980"], ["Bank error: another firm's lodgement credited to Cotgrave", "200"]] },
      answer: { value: 5105, dp: 0, unit: "$" },
      steps: [
        "Start: $6,050.",
        "Deduct the standing order and the dishonoured cheque: $420 + $560 = $980.",
        "Add interest received: $35.",
        "Corrected balance = $6,050 - $980 + $35 = $5,105.",
        "Unpresented cheques and the bank error are reconciling items only."
      ],
      why: "Only items that belong in Cotgrave's own records change the cash book; timing items and bank errors do not.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1d-11", o: "e1d", type: "match", marks: 2, diff: 3,
      stem: "Are these statements about the year-end bank figure true or false?",
      rows: ["Cash at bank is reduced by cheques sent but not yet presented.", "Cash at bank includes money paid in but not yet credited by the bank.", "A bank error in the business's favour increases cash at bank.", "Bank charges entered in the corrected cash book are also an expense."],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "The corrected cash book already deducts cheques sent and includes lodgements. A bank error does not change it. Charges reduce both cash and profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1d-12", o: "e1d", type: "mc", marks: 2, diff: 2,
      stem: "Which statement about the bank figure in the statement of financial position is FALSE?",
      options: ["It includes lodgements not yet credited by the bank", "It is reduced by cheques sent but not yet presented", "It is the closing balance on the bank statement", "It reflects bank charges once entered in the cash book"],
      answer: 2,
      wrong: { 0: "True: lodgements are in the corrected cash book.", 1: "True: unpresented cheques were deducted in the cash book when written.", 3: "True: charges are part of the corrected cash book balance." },
      why: "The figure is the corrected cash book balance, which usually differs from the bank statement because of timing items and bank errors.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1d-13", o: "e1d", type: "mc", marks: 2, diff: 3,
      stem: "Denby Ltd's year-end bank statement shows $2,880 in credit. The bank wrongly debited Denby's account with $340 that belongs to another customer. Unpresented cheques total $1,460 and an outstanding lodgement is $590. What is cash at bank in the statement of financial position?",
      options: ["$1,670", "$2,350", "$4,090", "$2,880"],
      answer: 1,
      wrong: { 0: "This deducts the bank's wrong debit instead of adding it back.", 2: "This reverses the timing items: cheques added and the lodgement deducted.", 3: "This is the bank statement balance." },
      why: "$2,880 + $340 bank error + $590 lodgement - $1,460 cheques = $2,350, the corrected cash book balance.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1d-14", o: "e1d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct?\n1. The bank figure in the statement of financial position is not changed by errors made by the bank.\n2. Bank charges not yet recorded at the year end must be entered before the bank figure is taken.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: unrecorded charges must be entered first.", 1: "Statement 1 is also correct: bank errors do not change the cash book.", 3: "Both statements are correct." },
      why: "The bank figure is the corrected cash book: it includes items such as charges once entered, and is unaffected by the bank's own errors.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1d-15", o: "e1d", type: "mc", marks: 2, diff: 3,
      stem: "Elmore Ltd has two accounts at different banks. After correction, account A shows $4,500 in funds and account B is overdrawn by $1,200. There is no right to set one off against the other. How are they shown?",
      options: ["A current asset of $3,300", "A current asset of $5,700", "A current liability of $1,200, with account A left out of cash", "A current asset of $4,500 and a current liability of $1,200"],
      answer: 3,
      wrong: { 0: "Netting is not allowed without a legal right of set-off.", 1: "The overdraft is owed to a bank, so it cannot be added to the asset.", 2: "The money in account A is an asset and must be shown too." },
      why: "Without a legal right of set-off, the balance in funds is a current asset and the overdraft a current liability, shown separately.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-16", o: "e1a", type: "match", marks: 2, diff: 1,
      stem: "Gwenllian is reconciling the bank account of her shop. Could each of these items cause the balance in her ledger bank account to differ from the balance on the bank statement?",
      rows: [
        "A cheque paid to a supplier that the bank has not yet processed",
        "Cash paid in on the last day, not yet on the statement",
        "Bank charges not yet entered in the ledger",
        "An error made by the bank on the statement"
      ],
      cols: ["Yes","No"],
      answer: [0,0,0,0],
      why: "Each one can. Timing differences (unpresented cheques, outstanding lodgements), items the business has not yet recorded (bank charges) and errors by either party all make the two balances differ.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: []
};
