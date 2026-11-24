// ACCA FA part F2: Correction of errors. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FA_DATA = window.ACCA_FA_DATA || {}).f2 = {
  lessons: {
    f2a: {
      cap: "Kinds of error",
      tldr: "Six kinds of error leave the trial balance agreeing; one-sided, unequal, miscast or misplaced balances make it disagree.",
      icon: "search",
      points: [
        { h: "What a trial balance tests", t: "A trial balance only checks that **total debits equal total credits**. An error that keeps both sides equal goes unnoticed; an error that upsets the equality shows as a difference." },
        { h: "Omission", t: "An **error of omission** leaves a transaction out completely: neither the debit nor the credit is recorded, for example an invoice lost before it reached the day book." },
        { h: "Commission", t: "An **error of commission** posts to the **right kind** of account but the **wrong account** within it: electricity debited to rates, or a sale posted to the wrong customer's account." },
        { h: "Principle", t: "An **error of principle** posts to the **wrong kind** of account: a new machine debited to repairs (capital treated as revenue), or the owner's private bills debited to an expense instead of drawings." },
        { h: "Original entry", t: "An **error of original entry** puts the wrong amount in the **book of prime entry**. Both sides are posted from it, so both carry the same wrong figure, even if it is a transposition." },
        { h: "Reversal and compensating", t: "**Reversal of entries**: right accounts and amount, but debit and credit swapped. **Compensating errors**: two or more separate errors whose effects on the totals cancel out." },
        { h: "Errors the trial balance shows", t: "A **single-sided entry**, two debits or two credits, different amounts on each side (a **transposition** in one posting), a **casting** error in one account, or a balance left out or put on the wrong side." },
        { h: "The rule of nine", t: "Swapping two digits in **one** posting gives a difference **exactly divisible by 9** ($865 posted as $856: $9). It is a clue, not proof: other errors can also give multiples of 9." }
      ],
      visual: {
        kind: "compare", title: "Does the trial balance still agree?",
        cols: ["What went wrong", "Totals agree?"],
        rows: [
          { h: "Omission", cells: ["Nothing recorded at all", "Yes"] },
          { h: "Commission", cells: ["Wrong account of the right kind", "Yes"] },
          { h: "Principle", cells: ["Wrong kind of account", "Yes"] },
          { h: "Original entry", cells: ["Wrong amount in the day book", "Yes"] },
          { h: "Reversal", cells: ["Debit and credit swapped", "Yes"] },
          { h: "Compensating", cells: ["Two errors that cancel", "Yes"] },
          { h: "One-sided or unequal", cells: ["One side missing, doubled or different", "No"] }
        ]
      },
      terms: [
        { t: "Error of omission", d: "A transaction left out of the records completely, so neither side is posted." },
        { t: "Error of commission", d: "An entry posted to the wrong account of the right kind, such as one expense account instead of another." },
        { t: "Error of principle", d: "An entry posted to the wrong kind of account, such as capital expenditure treated as an expense." },
        { t: "Error of original entry", d: "A wrong amount written in the book of prime entry and posted from there to both accounts." },
        { t: "Reversal of entries", d: "An entry made to the correct accounts with the correct amount, but with debit and credit the wrong way round." },
        { t: "Compensating errors", d: "Separate errors whose effects on the debit and credit totals cancel each other out." },
        { t: "Transposition error", d: "Two digits written the wrong way round, such as $5,270 written as $5,720." },
        { t: "Casting error", d: "A mistake in adding up a column of figures; overcasting gives too high a total, undercasting too low." }
      ],
      example: {
        scenario: "Kirkby Fasteners finds five errors in its records: (1) a new forklift debited to repairs; (2) a credit note sent to a customer never recorded; (3) a payment of $4,370 credited to bank but debited to rent as $4,730; (4) postage debited to stationery; (5) the total of the wages account added up $100 too high.",
        steps: [
          "(1) The forklift is a non-current asset posted to an expense: an error of principle; the totals still agree.",
          "(2) Nothing was recorded: an error of omission; the totals still agree.",
          "(3) The debit and credit differ by $4,730 - $4,370 = $360: a transposition in one posting; debits exceed credits by $360 (360 / 9 = 40).",
          "(4) One expense posted to another expense: an error of commission; the totals still agree.",
          "(5) An overcast in one account: debits exceed credits by $100."
        ],
        answer: "Only errors (3) and (5) show in the trial balance, as a $460 excess of debits. Errors (1), (2) and (4) must be found some other way."
      },
      traps: [
        { wrong: "An agreed trial balance proves the records are right.", right: "Six kinds of error leave the totals equal; agreement only shows debits equal credits." },
        { wrong: "Every transposition makes the trial balance disagree.", right: "Only a transposition in one posting does. A transposed figure in a day book goes to both sides, so it is an error of original entry." },
        { wrong: "Drawings debited to an expense is an error of commission.", right: "Drawings reduce capital, a different kind of account from an expense, so it is an error of principle." },
        { wrong: "A reversal makes the totals differ by twice the amount.", right: "A reversal posts one debit and one credit of the same amount, so the totals still agree." }
      ],
      check: {
        q: "Office rent is debited to the insurance account. Which kind of error is this?",
        options: ["Error of commission", "Error of principle", "Error of omission"],
        answer: 0,
        why: "Rent and insurance are both expenses, so the entry is in the right kind of account but the wrong one: an error of commission."
      }
    },
    f2b: {
      cap: "Correcting journals",
      tldr: "Compare what was recorded with what should have been, then journal the difference; a reversal needs twice the amount.",
      icon: "arrows",
      points: [
        { h: "Three questions", t: "For each error ask: **what was recorded**, **what should have been recorded**, and what entry turns the first into the second. The correcting journal is that **difference**." },
        { h: "Commission and principle", t: "The amount sits in the wrong account: **debit the right account and credit the wrong one** (or the reverse for a credit). Machine in repairs: Dr Machinery, Cr Repairs." },
        { h: "Omission", t: "Nothing was recorded, so the journal posts the **whole transaction**, as it should have been entered in the first place." },
        { h: "Original entry", t: "Both sides carry the wrong amount, so the journal posts **only the difference** between the right and the wrong figure, on the side that fixes it." },
        { h: "Reversal", t: "The entry sits on the wrong sides. One journal of **twice the amount** on the correct sides cancels the wrong entry and posts the right one." },
        { h: "Compensating errors", t: "Each error is **corrected on its own** with its own journal, even though together they left the totals equal." },
        { h: "Personal accounts", t: "A posting to the **wrong customer or supplier** is corrected between the two personal accounts. The control account in the general ledger was already right, so it is not changed." },
        { h: "Narrative", t: "Every correcting journal carries a **narrative**: what the error was and why the entry is made, so anyone checking can follow it." }
      ],
      visual: {
        kind: "flow", title: "Building a correcting journal",
        steps: [
          { h: "What was recorded", t: "The entries actually made, with their amounts and sides" },
          { h: "What should have been", t: "The entries the transaction needed" },
          { h: "The difference", t: "The entry that turns the first into the second" },
          { h: "Journal and narrative", t: "Post the difference and explain the error" }
        ]
      },
      terms: [
        { t: "Correcting journal", d: "A journal entry made to put right an error already posted to the ledger." },
        { t: "Narrative", d: "The short explanation written under a journal entry, saying what it records and why." },
        { t: "Capital expenditure", d: "Spending on non-current assets, including costs of getting them ready for use; it goes to the statement of financial position." },
        { t: "Revenue expenditure", d: "Spending on running the business, such as repairs and wages; it goes to the statement of profit or loss." },
        { t: "Control account", d: "A general ledger account holding the total of the personal accounts in the receivables or payables ledger." }
      ],
      example: {
        scenario: "Rowan Florists paid rent of $450 by bank transfer. The bookkeeper recorded Dr Bank $450, Cr Rent $450.",
        steps: [
          "What was recorded: Dr Bank $450, Cr Rent $450.",
          "What should have been: Dr Rent $450, Cr Bank $450.",
          "To cancel the wrong entry: Dr Rent $450, Cr Bank $450.",
          "To post the right entry: Dr Rent $450, Cr Bank $450 again.",
          "Together: Dr Rent $900, Cr Bank $900.",
          "Check: rent moves from a $450 credit to a $450 debit, and the bank from a $450 debit to a $450 credit."
        ],
        answer: "Journal: Dr Rent $900, Cr Bank $900, narrative: correction of rent payment posted to the wrong sides."
      },
      traps: [
        { wrong: "A reversal is corrected with the original amount.", right: "That only cancels the wrong entry; the right entry is still missing, so twice the amount is needed." },
        { wrong: "Every correcting journal goes through a suspense account.", right: "Errors that left the totals equal are corrected between the ledger accounts themselves." },
        { wrong: "An error of original entry is corrected in full.", right: "Both sides already hold the wrong figure; only the difference is posted." },
        { wrong: "A wrong personal account also needs a change to the control account.", right: "The control account took the right total; only the two personal accounts change." }
      ],
      check: {
        q: "Motor repairs of $300 were debited to the motor vehicles (cost) account. Which journal corrects this?",
        options: ["Dr Motor repairs $300, Cr Motor vehicles $300", "Dr Motor vehicles $300, Cr Motor repairs $300", "Dr Motor repairs $600, Cr Motor vehicles $600"],
        answer: 0,
        why: "The repair is an expense wrongly shown as an asset: debit the expense and credit the asset account to move it."
      }
    },
    f2c: {
      cap: "Effect on profit",
      tldr: "Errors in income or expense accounts change profit; errors in assets and liabilities change the statement of financial position.",
      icon: "chart",
      points: [
        { h: "Where the error sits", t: "An error that touches **income or expense** accounts changes **profit**. One that touches **assets, liabilities or capital** changes the **statement of financial position**. Many touch both." },
        { h: "Within one statement", t: "An error of **commission** between two expenses (or two incomes) leaves **profit unchanged**: one line is too high, the other too low by the same amount." },
        { h: "Capital treated as revenue", t: "An asset debited to an expense **understates profit** and **non-current assets**. Correcting it adds back the cost, then deducts the **depreciation** the asset should carry." },
        { h: "Reversals count twice", t: "A sale or expense on the wrong sides misstates profit by **twice** the amount: the wrong entry has to be undone and the right one made." },
        { h: "Omissions", t: "A missing **sale** understates profit; a missing **expense or purchase** overstates it. The matching receivable or payable is missing from the statement of financial position too." },
        { h: "Drawings as expenses", t: "Owner's private costs charged as expenses **understate profit**. Correcting them raises profit and drawings by the same amount, so **closing capital is unchanged**." },
        { h: "Corrected profit", t: "Start from **draft profit**, add each correction that raises profit, deduct each that lowers it, and ignore those with no effect. Show each line." }
      ],
      visual: {
        kind: "compare", title: "Common errors and their effect before correction",
        cols: ["Error", "Profit", "Statement of financial position"],
        rows: [
          { h: "Machine debited to repairs", cells: ["Repairs too high", "Understated", "Non-current assets too low"] },
          { h: "Credit sale left out", cells: ["Sales too low", "Understated", "Receivables too low"] },
          { h: "Supplier invoice left out", cells: ["Expense too low", "Overstated", "Payables too low"] },
          { h: "Rent debited to rates", cells: ["Two expenses wrong", "No effect", "No effect"] },
          { h: "Drawings debited to wages", cells: ["Wages too high", "Understated", "Closing capital unchanged"] }
        ]
      },
      terms: [
        { t: "Draft profit", d: "The profit worked out from the records before errors and year-end adjustments are put right." },
        { t: "Overstated", d: "Shown at more than the correct figure." },
        { t: "Understated", d: "Shown at less than the correct figure." },
        { t: "Depreciation", d: "The share of a non-current asset's cost charged as an expense in each period of its useful life." },
        { t: "Drawings", d: "Cash or goods the owner takes for personal use; they reduce capital but are not an expense." }
      ],
      example: {
        scenario: "Lindale Pottery's draft profit is $25,000. Errors: (1) a kiln costing $4,000, bought on the first day of the year, was debited to repairs; depreciation is 10% a year straight-line; (2) a cash sale of $300 was recorded as Dr Sales, Cr Bank; (3) the owner's drawings of $1,000 were debited to wages; (4) wages of $250 were debited to rent.",
        steps: [
          "Draft profit: $25,000.",
          "(1) Remove the kiln from repairs: + $4,000; charge depreciation 10% x $4,000: - $400. Net + $3,600.",
          "(2) The sale was debited instead of credited: sales are $600 too low. + $600.",
          "(3) Wages include $1,000 of drawings: + $1,000.",
          "(4) Two expense accounts: no effect on profit.",
          "Corrected profit: $25,000 + $3,600 + $600 + $1,000 = $30,200."
        ],
        answer: "Corrected profit is $30,200, and non-current assets rise by the kiln's carrying amount of $3,600."
      },
      traps: [
        { wrong: "Capital expenditure expensed: add back the cost and stop.", right: "Depreciation for the period must then be charged on the asset." },
        { wrong: "A reversal changes profit by the amount of the transaction.", right: "It changes profit by twice the amount." },
        { wrong: "If the trial balance agrees, profit is right.", right: "Errors of principle, omission, original entry and reversal all leave the totals equal yet misstate profit." },
        { wrong: "Moving drawings out of expenses raises closing capital.", right: "Profit rises, but drawings rise by the same amount, so closing capital is unchanged." }
      ],
      check: {
        q: "An invoice for a credit sale of $700 was never recorded. What is the effect on draft profit?",
        options: ["Understated by $700", "Overstated by $700", "No effect"],
        answer: 0,
        why: "The sale is missing from income, so draft profit is $700 too low (and receivables $700 too low)."
      }
    }
  },
  questions: [
    // f2a: kinds of error and whether the trial balance reveals them
    {
      id: "f2a-01", o: "f2a", type: "match", marks: 2, diff: 1,
      stem: "The bookkeeper of Ossory Joinery made the errors below. Which kind of error is each?",
      rows: [
        "Electricity of $210 was debited to the telephone account",
        "Cash paid for rent was debited to the bank and credited to rent",
        "An invoice for $640 of goods sold on credit was lost and never recorded",
        "A new delivery van was debited to motor expenses"
      ],
      cols: ["Omission", "Commission", "Principle", "Reversal of entries"],
      answer: [1, 3, 0, 2],
      why: "Two expenses mixed up is commission; debit and credit swapped is a reversal; nothing recorded is omission; a non-current asset posted to an expense is the wrong kind of account, an error of principle.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2a-02", o: "f2a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following errors would be revealed by a trial balance?",
      options: [
        "An invoice for a credit sale left out of the sales day book",
        "Telephone costs debited to the heat and light account",
        "A payment of $865 credited to bank but debited to rent as $856",
        "Two errors of $200, one overstating debits and one overstating credits"
      ],
      answer: 2,
      wrong: { 0: "Neither side was recorded (omission), so the totals still agree.", 1: "One expense posted to another (commission) keeps debits and credits equal.", 3: "The two errors cancel out (compensating errors), so the totals still agree." },
      why: "The debit ($856) and credit ($865) differ, so the totals differ by $9: a transposition in one posting. The other errors keep debits equal to credits.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2a-03", o: "f2a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of these errors would leave the trial balance in agreement?",
      options: [
        "A new delivery van debited to motor expenses",
        "A receipt from a customer posted to the receivables account only",
        "The rent account undercast by $100",
        "A purchase of $1,500 entered in the purchases day book as $1,050",
        "A discount received credited to both payables and discount received"
      ],
      answer: [0, 3],
      wrong: { 1: "A single-sided entry: credits exceed debits by the receipt.", 2: "A casting error in one account makes debits lower than credits by $100.", 4: "Two credits and no debit make credits exceed debits by twice the discount." },
      why: "The van is an error of principle and the day book error is an error of original entry: in both, the debit and credit are equal, so the trial balance still agrees.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2a-04", o: "f2a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the trial balance true or false?",
      rows: [
        "A trial balance that agrees proves every transaction was recorded.",
        "An error of principle leaves the debit and credit totals equal.",
        "A balance written on the wrong side of the trial balance makes the totals differ by twice that balance.",
        "An error of original entry makes the trial balance disagree."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Omissions and other errors can hide in an agreed trial balance. An error of principle posts equal debits and credits. A balance on the wrong side is taken from one total and added to the other, a difference of twice its size. Original entry errors carry the same wrong figure to both sides.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2a-05", o: "f2a", type: "mc", marks: 2, diff: 1,
      stem: "When an entry is posted to the right kind of account but the wrong account within it, such as rent debited to rates, it is an error of ________. Which word(s) correctly complete this sentence?",
      options: ["omission", "principle", "original entry", "commission"],
      answer: 3,
      wrong: { 0: "Omission means nothing was recorded at all.", 1: "Principle means the wrong kind of account, such as an asset treated as an expense.", 2: "Original entry means the wrong amount was written in the book of prime entry." },
      why: "Rent and rates are both expenses: the entry went to the right kind of account but the wrong one, an error of commission.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2a-06", o: "f2a", type: "mc", marks: 2, diff: 2,
      stem: "Hamid Shah's bookkeeper entered a supplier's invoice for $2,370 in the purchases day book as $2,730. The purchases and payables accounts were then posted from the day book total. Which describes this error?",
      options: [
        "Transposition in one posting; the trial balance disagrees by $360",
        "Error of original entry; the trial balance still agrees",
        "Error of commission; the trial balance still agrees",
        "Error of original entry; the trial balance disagrees by $360"
      ],
      answer: 1,
      wrong: { 0: "The digits are transposed, but in the day book, so both accounts take the same wrong figure and the totals agree.", 2: "The invoice went to the right accounts; only its amount is wrong.", 3: "Both purchases and payables carry $2,730, so debits still equal credits." },
      why: "The wrong amount was written in the book of prime entry, so both sides of the double entry carry it: an error of original entry, which a trial balance cannot reveal.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2a-07", o: "f2a", type: "mc", marks: 2, diff: 3,
      stem: "The trial balance of Ossett Glazing does not agree: total credits exceed total debits by $180. Which of these errors could explain the difference on its own?",
      options: [
        "A credit sale of $1,240 debited to receivables at $1,240 and credited to sales at $1,420",
        "A credit sale of $1,240 debited to receivables at $1,420 and credited to sales at $1,240",
        "A purchase invoice of $1,240 entered in the purchases day book as $1,420",
        "Rent of $180 debited to the rates account"
      ],
      answer: 0,
      wrong: { 1: "This makes debits, not credits, exceed by $180.", 2: "An error of original entry posts $1,420 to both sides, so the totals agree.", 3: "An error of commission between two expenses keeps the totals equal." },
      why: "The credit to sales is $180 more than the debit to receivables ($1,420 - $1,240), so credits exceed debits by $180, a transposition in one posting (180 / 9 = 20).",
      rev: ['solve', 'fact']
    },
    {
      id: "f2a-08", o: "f2a", type: "mc", marks: 2, diff: 1,
      stem: "Consider these two statements. 1: A trial balance that agrees proves the ledger is free of errors. 2: An error of commission leaves the trial balance in agreement. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false: omission, commission, principle, original entry, reversal and compensating errors all leave the totals equal.", 2: "Statement 1 is false, as several kinds of error hide in an agreed trial balance.", 3: "Statement 2 is true: commission posts an equal debit and credit, just to the wrong account." },
      why: "A trial balance only tests that debits equal credits, so statement 1 is false. An error of commission posts the right amounts on both sides to the wrong account, so statement 2 is true.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2a-09", o: "f2a", type: "mc", marks: 2, diff: 2,
      stem: "Netherby Plumbing keeps a receivables control account in its general ledger. Which of the following errors would NOT make its trial balance disagree?",
      options: [
        "A receipt from a customer debited to both the bank and receivables",
        "The wages account overcast by $1,000",
        "A credit sale posted to the personal account of the wrong customer",
        "A payment to a supplier posted to the bank account only"
      ],
      answer: 2,
      wrong: { 0: "Two debits and no credit make debits exceed credits.", 1: "A casting error in one account makes debits exceed credits by $1,000.", 3: "A single-sided entry leaves credits greater than debits." },
      why: "The control account took the right total and sales were credited correctly; only the personal account is wrong. This error of commission keeps the trial balance in agreement.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2a-10", o: "f2a", type: "match", marks: 2, diff: 2,
      stem: "Would each of these errors at Calder Print leave the trial balance agreeing or make it disagree?",
      rows: [
        "A receipt of $520 entered in the cash book as $250 and posted from there to receivables",
        "Carriage inwards of $95 debited to carriage inwards and also debited to bank",
        "A printer for office use debited to purchases",
        "The loan balance copied into the trial balance as a debit"
      ],
      cols: ["Trial balance agrees", "Trial balance disagrees"],
      answer: [0, 1, 0, 1],
      why: "The cash book error is original entry ($250 both sides) and the printer is an error of principle: both keep totals equal. Two debits, or a credit balance listed as a debit, make the totals differ.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2a-11", o: "f2a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following describes compensating errors?",
      options: [
        "Separate errors whose effects on the debit and credit totals cancel out",
        "An error put right with an entry of twice the original amount",
        "An error made in the book of prime entry, so both sides carry it",
        "An error in which an expense is posted to an asset account"
      ],
      answer: 0,
      wrong: { 1: "This is how a reversal of entries is corrected.", 2: "This is an error of original entry.", 3: "Posting to the wrong kind of account is an error of principle." },
      why: "Compensating errors are two or more mistakes that happen to offset each other, for example a debit overstated by $50 and a credit elsewhere overstated by $50, so the totals still agree.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2a-12", o: "f2a", type: "mc", marks: 2, diff: 2,
      stem: "Reza Karimi runs a hardware shop as a sole trader. He paid for his family's holiday of $2,300 from the business bank account, and his bookkeeper debited the amount to the travel expenses account. Which kind of error is this?",
      options: ["Error of omission", "Error of commission", "Error of original entry", "Error of principle"],
      answer: 3,
      wrong: { 0: "The payment was recorded; it was just posted to the wrong account.", 1: "Commission means the wrong account of the same kind. Drawings reduce capital; they are not an expense.", 2: "The amount, $2,300, is right." },
      why: "Private spending is drawings, which reduce capital. Posting it to an expense account puts it in the wrong kind of account, an error of principle.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2a-13", o: "f2a", type: "mr", marks: 2, diff: 3,
      stem: "Bracken Tools keeps receivables and payables control accounts in its general ledger. Which TWO of these errors would be revealed by its trial balance?",
      options: [
        "Discount allowed of $60 debited to discount allowed but not posted to receivables",
        "The sales day book total undercast by $100 and posted from there",
        "The insurance balance of $1,900 left out of the trial balance",
        "A purchase invoice never entered in the purchases day book",
        "A credit sale posted as Dr Sales, Cr Receivables"
      ],
      answer: [0, 2],
      wrong: { 1: "Sales and receivables are both posted from the wrong total, so the totals still agree.", 3: "Neither side was recorded: an error of omission.", 4: "A reversal posts an equal debit and credit, so the totals agree." },
      why: "A debit with no matching credit, and a balance left out of the list, both make the debit and credit totals differ. The other errors keep them equal.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2a-14", o: "f2a", type: "mc", marks: 2, diff: 1,
      stem: "If the debit and credit of a transaction are posted to the right accounts but the wrong way round, the trial balance ________. Which words correctly complete this sentence?",
      options: [
        "disagrees by the amount of the transaction",
        "still agrees",
        "disagrees by twice the amount of the transaction",
        "shows a debit total that is too high"
      ],
      answer: 1,
      wrong: { 0: "One debit and one credit of the same amount were still posted.", 2: "The profit or balances are wrong by twice the amount, but the totals still match.", 3: "The debit and credit totals both include the amount once." },
      why: "A reversal of entries posts an equal debit and credit, only on the wrong sides, so the totals still agree and the error must be found another way.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2a-15", o: "f2a", type: "match", marks: 2, diff: 2,
      stem: "A business keeps receivables and payables control accounts in its general ledger. Are the following statements about errors in its records true or false?",
      rows: [
        "When one posting has two digits swapped, the trial balance difference is exactly divisible by 9.",
        "If a day book total is added up wrongly and posted, the trial balance will not agree.",
        "Posting both sides of a transaction as debits makes the trial balance disagree.",
        "Forgetting to record a credit purchase makes the trial balance disagree."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Swapping two digits always changes a figure by a multiple of 9. A wrong day book total goes to both sides. Two debits upset the totals. An omission records nothing, so the totals agree.",
      rev: ['solve', 'fact']
    },

    // f2b: correcting journals
    {
      id: "f2b-01", o: "f2b", type: "mc", marks: 2, diff: 1,
      stem: "Brannock Signs paid an electricity bill of $430, but the bookkeeper debited it to the rates account. Which journal corrects the error?",
      options: [
        "Dr Rates $430, Cr Electricity $430",
        "Dr Electricity $430, Cr Suspense $430",
        "Dr Electricity $860, Cr Rates $860",
        "Dr Electricity $430, Cr Rates $430"
      ],
      answer: 3,
      wrong: { 0: "Debit and credit are swapped: this adds a further $430 to rates.", 1: "The trial balance still agrees after an error of commission, so no suspense account is involved.", 2: "Twice the amount corrects a reversal; here the debit was only made to the wrong account." },
      why: "An error of commission: the $430 sits as a debit in rates. Debit electricity, where it belongs, and credit rates to remove it.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2b-02", o: "f2b", type: "match", marks: 2, diff: 1,
      stem: "Quarrybank Press bought a machine for $12,000 by bank transfer. The bookkeeper debited the repairs account and credited the bank. How does the correcting journal affect each account?",
      rows: ["Plant and machinery", "Repairs", "Bank", "Purchases"],
      cols: ["Debit", "Credit", "No entry"],
      answer: [0, 1, 2, 2],
      why: "An error of principle: the machine is a non-current asset. Debit plant and machinery and credit repairs. The bank was credited correctly, and purchases are only for goods for resale.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2b-03", o: "f2b", type: "num", marks: 2, diff: 2,
      stem: "Fellside Bakery made a cash sale of $750, paid straight into the bank. The bookkeeper recorded it as Dr Sales $750, Cr Bank $750. What amount is debited to the bank account in the single journal that corrects this error? Give your answer to the nearest $.",
      answer: { value: 1500, dp: 0, unit: "$" },
      steps: [
        "Recorded: Dr Sales $750, Cr Bank $750. Should be: Dr Bank $750, Cr Sales $750.",
        "Cancelling the wrong entry needs Dr Bank $750, Cr Sales $750.",
        "Posting the right entry needs Dr Bank $750, Cr Sales $750 again.",
        "One journal: Dr Bank $1,500, Cr Sales $1,500."
      ],
      why: "A reversal of entries is corrected with twice the amount on the correct sides: half cancels the wrong entry, half records the sale properly.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2b-04", o: "f2b", type: "mc", marks: 2, diff: 2,
      stem: "Wexcombe Tiles sent a customer an invoice for $3,150, but it was entered in the sales day book as $3,510 and posted from there. Which journal corrects the error?",
      options: [
        "Dr Sales $360, Cr Receivables $360",
        "Dr Receivables $360, Cr Sales $360",
        "Dr Sales $3,150, Cr Receivables $3,150",
        "Dr Sales $360, Cr Suspense $360"
      ],
      answer: 0,
      wrong: { 1: "Debit and credit are swapped: this makes sales and receivables $720 too high.", 2: "Only the excess was wrongly recorded; removing $3,150 would leave the sale at $360.", 3: "Both sides carry $3,510, so the trial balance agrees and no suspense account arises." },
      why: "An error of original entry: sales and receivables are both $360 too high ($3,510 - $3,150). Debit sales and credit receivables with the difference.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2b-05", o: "f2b", type: "mc", marks: 2, diff: 2,
      stem: "Lucia Ferreira, a sole trader, paid her private car insurance of $640 from the business bank account. Her bookkeeper debited the business insurance expense account. Which journal corrects this?",
      options: [
        "Dr Insurance $640, Cr Drawings $640",
        "Dr Drawings $640, Cr Insurance $640",
        "Dr Drawings $640, Cr Bank $640",
        "Dr Capital $640, Cr Bank $640"
      ],
      answer: 1,
      wrong: { 0: "Debit and credit are swapped: drawings rise with a debit.", 2: "The bank was already credited when the payment was made; this would take $640 off it twice.", 3: "The bank was already credited, and private spending is recorded in drawings, not directly in capital." },
      why: "An error of principle: a private payment is drawings, not an expense. Debit drawings and credit insurance to move the $640.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2b-06", o: "f2b", type: "match", marks: 2, diff: 2,
      stem: "The owner of Pennard Crafts took home goods that cost the business $400. Nothing was recorded. How does the correcting journal affect each account?",
      rows: ["Drawings", "Purchases", "Sales", "Inventory"],
      cols: ["Debit", "Credit", "No entry"],
      answer: [0, 1, 2, 2],
      why: "An error of omission is corrected by posting the whole transaction: goods taken by the owner are drawings at cost (Dr Drawings, Cr Purchases). No sale took place, and the inventory account only changes at the year end.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2b-07", o: "f2b", type: "mc", marks: 2, diff: 2,
      stem: "Hollins Timber paid a supplier $1,980 by bank transfer. The bookkeeper recorded Dr Bank $1,980, Cr Payables $1,980. Which single journal corrects this?",
      options: [
        "Dr Payables $1,980, Cr Bank $1,980",
        "Dr Bank $3,960, Cr Payables $3,960",
        "Dr Payables $3,960, Cr Bank $3,960",
        "Dr Payables $3,960, Cr Suspense $3,960"
      ],
      answer: 2,
      wrong: { 0: "This only cancels the wrong entry; the payment itself is still not recorded.", 1: "Debit and credit are swapped: this doubles the error.", 3: "A reversal posts equal debits and credits, so the trial balance agrees and no suspense account is needed." },
      why: "A reversal of entries: the payment should reduce payables (Dr) and the bank (Cr). Twice the amount on the correct sides cancels the wrong entry and posts the right one.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2b-08", o: "f2b", type: "mc", marks: 2, diff: 3,
      stem: "Carrow Electrical received an invoice for $820 from its supplier Harlow Ltd. The payables control account was posted correctly, but in the payables ledger the invoice was credited to the account of another supplier, Harding Ltd. Which entry corrects this?",
      options: [
        "Dr Harlow Ltd $820, Cr Harding Ltd $820 in the payables ledger; no change to the control account",
        "Dr Payables control $820, Cr Harlow Ltd $820",
        "Dr Purchases $820, Cr Harlow Ltd $820",
        "Dr Harding Ltd $820, Cr Harlow Ltd $820 in the payables ledger; no change to the control account"
      ],
      answer: 3,
      wrong: { 0: "Debit and credit are swapped: Harding's account was wrongly credited, so it must be debited.", 1: "The control account already holds the right total; changing it would make it disagree with the ledger.", 2: "Purchases were already recorded; this would record the invoice a second time." },
      why: "An error of commission between personal accounts: remove the credit from Harding Ltd (debit) and put it in Harlow Ltd (credit). The control account was right all along.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2b-09", o: "f2b", type: "mc", marks: 2, diff: 2,
      stem: "Tamsin Rowe's courier business sold an old van for $3,000, received by bank transfer. The bookkeeper credited the $3,000 to sales. The business uses a disposal account for every sale of a non-current asset. Which journal corrects the error?",
      options: [
        "Dr Sales $3,000, Cr Bank $3,000",
        "Dr Sales $3,000, Cr Disposal account $3,000",
        "Dr Disposal account $3,000, Cr Sales $3,000",
        "Dr Bank $3,000, Cr Disposal account $3,000"
      ],
      answer: 1,
      wrong: { 0: "The bank was debited correctly when the money came in; this would remove it.", 2: "Debit and credit are swapped: sales would rise further.", 3: "The bank was already debited; this would record the receipt twice." },
      why: "An error of principle: proceeds from selling a non-current asset are not revenue. Debit sales to remove them and credit the disposal account, where the gain or loss is worked out.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2b-10", o: "f2b", type: "mr", marks: 2, diff: 3,
      stem: "Glenholm Supplies finds the errors below. Which TWO are corrected by a journal that debits the receivables (control) account?",
      options: [
        "A receipt of $300 from a customer recorded as Dr Receivables, Cr Bank",
        "A credit sale of $500 never recorded",
        "A sales return of $200 entered in the sales day book as a sale",
        "A credit sale of $1,450 entered in the sales day book as $1,045",
        "An irrecoverable debt of $90 never written off"
      ],
      answer: [1, 3],
      wrong: { 0: "Receivables were wrongly debited; the correction is Dr Bank $600, Cr Receivables $600.", 2: "Receivables were debited instead of credited; the correction credits receivables $400.", 4: "Writing off a debt credits receivables (Dr Irrecoverable debts)." },
      why: "Both sales are missing from receivables, in full or in part: Dr Receivables $500, Cr Sales $500, and Dr Receivables $405, Cr Sales $405.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2b-11", o: "f2b", type: "mc", marks: 2, diff: 1,
      stem: "Pryor Garden Centre sublets part of its site. Rent of $900 received from the tenant was credited to the sales account. Which journal corrects the error?",
      options: [
        "Dr Rent received $900, Cr Sales $900",
        "Dr Sales $1,800, Cr Rent received $1,800",
        "Dr Sales $900, Cr Rent received $900",
        "Dr Bank $900, Cr Rent received $900"
      ],
      answer: 2,
      wrong: { 0: "Debit and credit are swapped: sales would rise further.", 1: "Twice the amount corrects a reversal, but the credit was on the right side, only in the wrong income account.", 3: "The bank was already debited when the rent came in." },
      why: "An error of commission between two income accounts: remove the credit from sales (debit) and put it in rent received (credit).",
      rev: ['solve', 'fact']
    },
    {
      id: "f2b-12", o: "f2b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: The journal that corrects an error of commission changes only the two accounts involved. 2: A reversal of entries can be corrected by one journal of twice the original amount. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also true: twice the amount cancels the wrong entry and posts the right one.", 1: "Statement 1 is also true: the amount simply moves from the wrong account to the right one.", 3: "Both statements describe correct methods." },
      why: "Commission is corrected by moving the amount from the wrong account to the right one, two accounts only. A reversal needs the amount once to cancel the error and once to post it correctly.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2b-13", o: "f2b", type: "num", marks: 2, diff: 2,
      stem: "Ashby Paints bought goods for resale on credit for $2,400, but the invoice was entered in the purchases day book as $4,200 and posted from there. What amount is debited to payables in the journal that corrects this error? Give your answer to the nearest $.",
      answer: { value: 1800, dp: 0, unit: "$" },
      steps: [
        "Recorded: Dr Purchases $4,200, Cr Payables $4,200.",
        "Should be: Dr Purchases $2,400, Cr Payables $2,400.",
        "Both accounts are overstated by $4,200 - $2,400 = $1,800.",
        "Correction: Dr Payables $1,800, Cr Purchases $1,800."
      ],
      why: "An error of original entry puts the same wrong figure on both sides, so only the difference is reversed: payables and purchases each come down by $1,800.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2b-14", o: "f2b", type: "mc", marks: 2, diff: 3,
      stem: "Morven Engineering paid its own staff $5,600 to install a new machine in the factory. The bookkeeper debited the wages account. Which journal corrects this?",
      options: [
        "Dr Machinery $5,600, Cr Wages $5,600",
        "Dr Wages $5,600, Cr Machinery $5,600",
        "No entry, as wages paid to staff are always an expense",
        "Dr Machinery $5,600, Cr Bank $5,600"
      ],
      answer: 0,
      wrong: { 1: "Debit and credit are swapped: wages would rise further.", 2: "Under IAS 16, costs needed to bring an asset into working condition, such as installation, are part of its cost.", 3: "The bank was already credited when the wages were paid." },
      why: "Installation costs are directly attributable to the machine (IAS 16), so they are capital expenditure. Debiting wages was an error of principle: move the $5,600 to machinery.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2b-15", o: "f2b", type: "match", marks: 2, diff: 3,
      stem: "Larchfield Office Supplies returned goods costing $380 to a supplier. The credit note was entered in the purchases day book as if it were an invoice, and posted from there. How does the single correcting journal affect each account?",
      rows: ["Payables", "Purchases", "Purchase returns", "Bank"],
      cols: ["Debit", "Credit", "No entry"],
      answer: [0, 1, 1, 2],
      why: "Recorded: Dr Purchases, Cr Payables $380. Should be: Dr Payables, Cr Purchase returns $380. Correction: Dr Payables $760, Cr Purchases $380, Cr Purchase returns $380. No money moved.",
      rev: ['solve', 'fact']
    },

    // f2c: the effect of errors on profit and the statement of financial position
    {
      id: "f2c-01", o: "f2c", type: "num", marks: 2, diff: 2,
      stem: "Cresswell Fabrication's draft profit for the year is $48,200. The errors below are then found. The business charges no depreciation in the year an asset is bought. What is the corrected profit? Give your answer to the nearest $.",
      table: { caption: "Cresswell Fabrication: errors found", head: ["Error", "$"], rows: [["A new welding machine, bought in the last week of the year, debited to repairs", "6,000"], ["A credit sale never recorded", "1,350"], ["An electricity bill debited to the rates account", "420"]] },
      answer: { value: 55550, dp: 0, unit: "$" },
      steps: [
        "Draft profit: $48,200.",
        "The machine is removed from repairs, with no depreciation this year: + $6,000.",
        "The missing sale is added to revenue: + $1,350.",
        "Electricity and rates are both expenses: no effect on profit.",
        "Corrected profit = $48,200 + $6,000 + $1,350 = $55,550."
      ],
      why: "Errors that wrongly raise expenses or leave out income understate profit, so correcting them adds to it. Moving an amount between two expenses leaves profit unchanged.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2c-02", o: "f2c", type: "mc", marks: 2, diff: 2,
      stem: "On the first day of its financial year, Tanfield Dairy bought a machine for $9,000 and debited it to repairs. Machinery is depreciated at 20% a year on the straight-line basis, with a full year's charge in the year of purchase. By how much is the draft profit wrong?",
      options: ["Understated by $9,000", "Understated by $7,200", "Overstated by $7,200", "Understated by $10,800"],
      answer: 1,
      wrong: { 0: "This adds back the cost but leaves out the $1,800 depreciation the machine should carry.", 2: "The direction is wrong: an extra $9,000 expense makes profit too low.", 3: "Depreciation of $1,800 must be deducted from the $9,000 added back, not added to it." },
      why: "Repairs are $9,000 too high, but depreciation of 20% x $9,000 = $1,800 should have been charged. Profit is understated by $9,000 - $1,800 = $7,200.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2c-03", o: "f2c", type: "match", marks: 2, diff: 2,
      stem: "Before correction, what is the effect of each error on the draft profit of Ivybridge Joinery?",
      rows: [
        "Insurance paid was debited to the repairs account",
        "A credit sale was never recorded",
        "An invoice for cleaning services was never recorded",
        "The owner's private phone bill was debited to telephone expense"
      ],
      cols: ["Overstated", "Understated", "No effect"],
      answer: [2, 1, 0, 1],
      why: "Two expenses mixed up leave profit unchanged. A missing sale understates profit, a missing expense overstates it, and drawings charged as an expense understate it.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2c-04", o: "f2c", type: "num", marks: 2, diff: 2,
      stem: "Belmont Storage's draft profit is $30,000. Rent of $1,200 received from a tenant by bank transfer was recorded as Dr Rent received $1,200, Cr Bank $1,200. What is the corrected profit? Give your answer to the nearest $.",
      answer: { value: 32400, dp: 0, unit: "$" },
      steps: [
        "Recorded: rent received debited $1,200, which reduced income by $1,200.",
        "Should be: rent received credited $1,200.",
        "The correction credits rent received with $2,400 (twice the amount).",
        "Corrected profit = $30,000 + $2,400 = $32,400."
      ],
      why: "A reversal misstates income by twice the amount: $1,200 to cancel the wrong debit and $1,200 to record the rent.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2c-05", o: "f2c", type: "mc", marks: 2, diff: 1,
      stem: "Ferrybridge Motors bought a machine for $6,000 at the end of its year and debited it to repairs. It charges no depreciation in the year of purchase. Before correction, which describes the draft financial statements?",
      options: [
        "Profit understated; non-current assets overstated",
        "Profit overstated; non-current assets understated",
        "Profit understated; statement of financial position unaffected",
        "Profit understated; non-current assets understated"
      ],
      answer: 3,
      wrong: { 0: "The machine is missing from non-current assets, so they are too low, not too high.", 1: "An extra $6,000 of repairs makes profit too low, not too high.", 2: "The machine should appear as a non-current asset, so the statement of financial position is wrong too." },
      why: "An error of principle: repairs are $6,000 too high, so profit is understated, and the machine is missing from non-current assets, which are understated by $6,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2c-06", o: "f2c", type: "mc", marks: 2, diff: 2,
      stem: "An invoice for a credit sale of $2,500 was entered twice in the sales day book of Sandbach Linens, and the totals were posted. Before correction, which is correct?",
      options: [
        "Profit overstated by $2,500; receivables overstated by $2,500",
        "Profit overstated by $2,500; receivables unaffected",
        "Profit understated by $2,500; receivables understated by $2,500",
        "Profit overstated by $5,000; receivables overstated by $5,000"
      ],
      answer: 0,
      wrong: { 1: "Receivables are posted from the same day book total, so they carry the extra $2,500 too.", 2: "The direction is wrong: sales were recorded twice, so they are too high.", 3: "Only the second entry is wrong; the first records the real sale." },
      why: "The duplicate adds $2,500 to sales and to receivables, so profit and receivables are both overstated by $2,500.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2c-07", o: "f2c", type: "num", marks: 2, diff: 3,
      stem: "The draft statement of financial position of Oakhurst Seeds shows trade receivables of $18,600. The errors below are then found. What is the corrected trade receivables figure? Give your answer to the nearest $.",
      table: { caption: "Oakhurst Seeds: errors found", head: ["Error", "$"], rows: [["A credit sale never recorded", "940"], ["A receipt from a customer recorded as Dr Receivables, Cr Bank", "310"], ["A credit sale posted to the wrong customer's personal account", "500"]] },
      answer: { value: 18920, dp: 0, unit: "$" },
      steps: [
        "Draft receivables: $18,600.",
        "The missing sale adds $940.",
        "The receipt was debited instead of credited: receivables are $310 x 2 = $620 too high, so deduct $620.",
        "The wrong personal account does not change the total.",
        "Corrected receivables = $18,600 + $940 - $620 = $18,920."
      ],
      why: "Total receivables change only for errors in the control total. A reversal is out by twice the amount; a posting to the wrong customer leaves the total unchanged.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2c-08", o: "f2c", type: "mc", marks: 2, diff: 1,
      stem: "Consider these two statements. 1: An error of commission between two expense accounts changes profit. 2: An error of principle between an asset and an expense changes both profit and the statement of financial position. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false: one expense is too high and the other too low by the same amount.", 2: "Statement 1 is false, as total expenses are unchanged.", 3: "Statement 2 is true: an asset treated as an expense misstates both statements." },
      why: "Moving an amount between two expenses leaves total expenses, and so profit, unchanged. Treating an asset as an expense lowers profit and leaves the asset out of the statement of financial position.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2c-09", o: "f2c", type: "mc", marks: 2, diff: 3,
      stem: "Gwen Pryce, a sole trader, took $2,000 from the business bank account for personal use. Her bookkeeper recorded it as Dr Wages, Cr Bank. What is the effect of correcting this error on profit and on her closing capital?",
      options: [
        "Profit up $2,000; closing capital up $2,000",
        "Profit down $2,000; closing capital down $2,000",
        "Profit up $2,000; closing capital unchanged",
        "Profit unchanged; closing capital down $2,000"
      ],
      answer: 2,
      wrong: { 0: "Drawings also rise by $2,000 and are deducted from capital, cancelling the higher profit.", 1: "Removing $2,000 from wages raises profit, not lowers it.", 3: "Wages fall by $2,000, so profit does change." },
      why: "Correction: Dr Drawings, Cr Wages $2,000. Profit rises by $2,000, but drawings, deducted in the capital account, rise by the same amount, so closing capital is unchanged.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2c-10", o: "f2c", type: "num", marks: 2, diff: 3,
      stem: "Rydal Signs has a draft profit of $72,400. The errors below are then found. The business charges no depreciation in the year an asset is bought. What is the corrected profit? Give your answer to the nearest $.",
      table: { caption: "Rydal Signs: errors found", head: ["Error", "$"], rows: [["A cash sale recorded as Dr Sales, Cr Bank", "1,600"], ["Delivery charge on a new cutting machine debited to carriage outwards", "350"], ["A supplier's invoice for goods, all sold by the year end, never recorded", "2,100"]] },
      answer: { value: 73850, dp: 0, unit: "$" },
      steps: [
        "Draft profit: $72,400.",
        "Reversed cash sale: sales are $1,600 x 2 = $3,200 too low: + $3,200.",
        "Delivery of the machine is part of its cost (no depreciation this year): + $350.",
        "Missing purchase of goods already sold: - $2,100.",
        "Corrected profit = $72,400 + $3,200 + $350 - $2,100 = $73,850."
      ],
      why: "A reversal is out by twice the amount; delivery costs of a non-current asset are capitalised (IAS 16); an omitted purchase of goods already sold overstates profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2c-11", o: "f2c", type: "mc", marks: 2, diff: 2,
      stem: "An invoice from a supplier of goods for $4,860 was entered in the purchases day book of Kenmare Foods as $4,680, and posted from there. Before correction, which is correct?",
      options: [
        "Profit understated by $180; payables overstated by $180",
        "Profit overstated by $180; payables overstated by $180",
        "No effect on profit, as the trial balance still agrees",
        "Profit overstated by $180; payables understated by $180"
      ],
      answer: 3,
      wrong: { 0: "The direction is wrong: purchases and payables were recorded $180 too low.", 1: "Payables were posted from the same low figure, so they are too low, not too high.", 2: "An agreed trial balance does not mean profit is right: purchases are $180 too low." },
      why: "Both purchases and payables carry $4,680 instead of $4,860. Purchases $180 too low make profit $180 too high, and payables are $180 too low.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2c-12", o: "f2c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of these errors, once corrected, will increase the draft profit of Moorfoot Kitchens?",
      options: [
        "Repairs to a van debited to the motor vehicles (cost) account",
        "A credit sale left out of the records",
        "Telephone costs debited to the postage account",
        "An invoice for stationery never recorded",
        "The owner's drawings debited to the wages account"
      ],
      answer: [1, 4],
      wrong: { 0: "The repair must be moved from the asset to an expense, which lowers profit.", 2: "Both are expenses, so total expenses and profit do not change.", 3: "Recording the missing expense lowers profit." },
      why: "Recording the missing sale adds income, and moving drawings out of wages cuts expenses: both raise profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2c-13", o: "f2c", type: "mc", marks: 2, diff: 2,
      stem: "At the year-end count of Thornaby Hardware, goods costing $1,500 were counted twice and included twice in closing inventory. Before correction, which is correct?",
      options: [
        "Profit understated by $1,500; current assets overstated by $1,500",
        "No effect on profit, as no cash moved; current assets overstated by $1,500",
        "Profit overstated by $1,500; current assets overstated by $1,500",
        "Profit overstated by $3,000; current assets overstated by $3,000"
      ],
      answer: 2,
      wrong: { 0: "Higher closing inventory lowers cost of sales, so profit is too high, not too low.", 1: "Closing inventory is deducted in cost of sales, so it changes profit whether or not cash moves.", 3: "Only the second count is wrong: the excess is $1,500." },
      why: "Closing inventory $1,500 too high makes cost of sales $1,500 too low, so profit is overstated by $1,500, and inventory in current assets is overstated by the same amount.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2c-14", o: "f2c", type: "num", marks: 2, diff: 3,
      stem: "Holt Couriers' draft profit is $41,000. On the first day of the year it bought a van for $15,000 and debited it to motor expenses. Vans are depreciated at 25% a year on the reducing balance basis. What is the corrected profit? Give your answer to the nearest $.",
      answer: { value: 52250, dp: 0, unit: "$" },
      steps: [
        "Remove the van from motor expenses: + $15,000.",
        "Depreciation for the first year: 25% x $15,000 = $3,750.",
        "Corrected profit = $41,000 + $15,000 - $3,750 = $52,250."
      ],
      why: "Capital expenditure wrongly expensed is added back, then the depreciation the asset should carry is charged. In the first year the reducing balance is the cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2c-15", o: "f2c", type: "match", marks: 2, diff: 3,
      stem: "Selkirk Paper bought goods for resale on credit for $800. The bookkeeper recorded Dr Payables $800, Cr Purchases $800. Before correction, are these statements true or false?",
      rows: [
        "Profit is overstated by $1,600.",
        "Payables are understated by $1,600.",
        "Purchases are overstated by $800.",
        "The trial balance does not agree."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Purchases show a $800 credit instead of an $800 debit, $1,600 too low, so profit is $1,600 too high. Payables show a $800 debit instead of an $800 credit, $1,600 too low. A reversal keeps the totals equal.",
      rev: ['solve', 'fact']
    },
    {
      id: "f2c-16", o: "f2c", type: "mc", marks: 2, diff: 2,
      stem: "Lowri keeps the books of Penrose Cafe. She posted an invoice of $1,800 for repairs to the coffee machine to the electricity expense account. Separately, she posted $650 of staff wages, paid from the bank, to the owner's drawings account. The draft profit for the year is $38,400. What is the profit after both errors are corrected?",
      options: [
        "$36,600",
        "$39,050",
        "$37,750",
        "$35,950"
      ],
      answer: 2,
      wrong: { 0: "This deducts the $1,800, but moving a cost between two expense accounts does not change total expenses or profit.", 1: "This adds the wages; moving them out of drawings into wages increases expenses, so profit falls.", 3: "This deducts both amounts; only the wages change profit, as the repairs were already in an expense account." },
      why: "Repairs posted to electricity leaves total expenses the same, so profit is unchanged. Wages put in drawings left an expense out of profit, so correcting it lowers profit by $650: $38,400 - $650 = $37,750.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2c-17", o: "f2c", type: "match", marks: 2, diff: 2,
      stem: "After preparing a draft statement of profit or loss, the bookkeeper of Hexham Signs, Gareth, finds the four errors below. Each was posted to the wrong account but with the right amount and the right side. Would correcting each error change the profit for the year?",
      rows: [
        "Rent of $2,000 posted to the insurance account",
        "Motor repairs of $450 posted to the motor vehicles cost account",
        "Postage of $90 posted to the stationery account",
        "Discount received of $120 credited to the sales account"
      ],
      cols: ["Yes","No"],
      answer: [1,0,1,1],
      why: "Moving an amount between two expense accounts, or between two income accounts, leaves profit as it was. Repairs posted to an asset account left an expense out of profit, so its correction lowers profit by $450.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2b-16", o: "f2b", type: "mc", marks: 2, diff: 2,
      stem: "Oriel Garden Supplies paid $3,600 by bank transfer for a year's insurance on its delivery van. Its bookkeeper, Sion, debited the motor vehicles cost account and credited the bank account. The error is found before the year end, and all of the insurance relates to the current year. Which journal corrects the error?",
      options: [
        "Dr Motor vehicles $3,600; Cr Insurance $3,600",
        "Dr Insurance $3,600; Cr Bank $3,600",
        "Dr Insurance $3,600; Cr Motor vehicles $3,600",
        "Dr Insurance $7,200; Cr Motor vehicles $7,200"
      ],
      answer: 2,
      wrong: { 0: "This reverses the correction and moves more of the cost into the asset account.", 1: "The bank entry was right; crediting bank again would record the payment twice.", 3: "Only $3,600 was posted to the wrong account, so the correction is $3,600, not double." },
      why: "The bank credit was right; only the debit went to the wrong account. The correction moves $3,600 out of motor vehicles (credit) and into insurance expense (debit).",
      rev: ["solve", "fact"]
    },
    {
      id: "f2a-16", o: "f2a", type: "mc", marks: 2, diff: 2,
      stem: "Cerys Bowen runs a florist's shop. One morning a customer paid $540 in cash for a wedding order. Cerys's bookkeeper misread the till slip and entered the sale as $340 in both the cash account and the sales account. No other mistake was made. What kind of error is this, and would the trial balance reveal it?",
      options: [
        "Error of original entry; not revealed",
        "Error of commission; not revealed",
        "Error of original entry; revealed",
        "Single-sided error; revealed"
      ],
      answer: 0,
      wrong: { 1: "An error of commission posts the right amount to the wrong account of the same type; here the accounts are right and the amount is wrong.", 2: "Both entries use the same wrong amount, so debits still equal credits and the totals agree.", 3: "Both sides were posted, so this is not a single-sided error." },
      why: "When a wrong amount is used for both the debit and the credit, it is an error of original entry. Debits still equal credits, so the trial balance agrees and the error is not revealed.",
      rev: ["solve", "fact"]
    },
    {
      id: "f2a-17", o: "f2a", type: "match", marks: 2, diff: 1,
      stem: "Would the trial balance reveal each of these errors, by its totals failing to agree?",
      rows: [
        "A credit sale recorded nowhere",
        "A gas bill debited to the electricity account",
        "Machinery debited to the repairs account",
        "A payment debited to bank and credited to the expense account"
      ],
      cols: ["Yes","No"],
      answer: [1,1,1,1],
      why: "None of them would. Errors of omission, commission and principle and a complete reversal of entries all keep debits equal to credits.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: []
};
