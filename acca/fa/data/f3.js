// ACCA FA part F3: Suspense accounts. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FA_DATA = window.ACCA_FA_DATA || {}).f3 = {
  lessons: {
    f3a: {
      cap: "Why suspense opens",
      tldr: "A suspense account holds a trial balance difference, or an entry whose other side is unknown, until the errors are found.",
      icon: "search",
      points: [
        { h: "A temporary home", t: "When the trial balance does not agree, the difference is put into a **suspense account** so the columns balance while the errors are traced. It is never a real asset or liability." },
        { h: "Which side", t: "Suspense goes on the side that is **short**. If debits are smaller than credits, suspense opens with a **debit** balance equal to the difference; if credits are smaller, a **credit** balance." },
        { h: "Unknown postings", t: "A suspense account is also used when a bookkeeper knows one side of an entry but not the other, such as a receipt from an **unidentified payer**: Dr Bank, Cr Suspense until it is identified." },
        { h: "Errors that create it", t: "Errors that make debits and credits unequal: a **one-sided** entry, **unequal** amounts, **two debits or two credits**, an addition error in one account, a balance **left out** of the list or in the **wrong column**." },
        { h: "Errors that do not", t: "Errors with equal debits and credits never pass through suspense: **omission**, **commission**, **principle**, **original entry**, **reversal** and **compensating** errors. Journals between ledger accounts correct them." },
        { h: "Cleared before the accounts", t: "Every error behind the difference is found and corrected until the suspense balance is **nil**. Suspense should not appear in the financial statements." }
      ],
      visual: {
        kind: "flow", title: "The life of a suspense account",
        steps: [
          { h: "Totals differ", t: "The trial balance columns do not agree" },
          { h: "Open suspense", t: "Enter the difference on the short side" },
          { h: "Trace the errors", t: "Only those with unequal debits and credits" },
          { h: "Journal each one", t: "Suspense is one side of each correction" },
          { h: "Balance is nil", t: "Then prepare the financial statements" }
        ]
      },
      terms: [
        { t: "Suspense account", d: "A temporary ledger account holding a trial balance difference, or an amount whose correct account is not yet known." },
        { t: "Single-sided entry", d: "An entry posted to one account only, with no matching entry on the other side." },
        { t: "Transposition error", d: "Digits swapped in a figure, such as $1,560 written as $1,650; it creates a difference only if one side is affected." },
        { t: "Extraction error", d: "A ledger balance copied wrongly into the trial balance, or left out of it, while the ledger itself is right." },
        { t: "Casting error", d: "A mistake in adding up an account or a book of prime entry." }
      ],
      example: {
        scenario: "The trial balance of Ashworth Tyres totals $96,140 debit and $96,820 credit. The cause, found later, is a $680 gas bill credited to the bank but never debited to the gas account.",
        steps: [
          "Difference: $96,820 - $96,140 = $680.",
          "The debit column is short, so suspense opens with a debit balance of $680.",
          "With suspense listed, both columns total $96,820.",
          "The error is a one-sided entry: the missing debit belongs to gas.",
          "Correction: Dr Gas $680, Cr Suspense $680, which leaves suspense at nil."
        ],
        answer: "The suspense debit of $680 stood in for the missing gas debit; the correcting journal moves it to the right account."
      },
      traps: [
        { wrong: "Every error is corrected through suspense.", right: "Only errors that made debits and credits unequal; the others are corrected between ledger accounts." },
        { wrong: "Suspense goes on the side with the larger total.", right: "It goes on the side that is short, to make the columns agree." },
        { wrong: "A suspense balance is reported as an asset or liability.", right: "It is cleared before the financial statements are prepared." },
        { wrong: "A transposition always creates a difference.", right: "Only when one side carries the swapped figure; in both sides the totals agree." }
      ],
      check: {
        q: "Which kind of error creates an entry in a suspense account?",
        options: ["A transaction left out of the books entirely", "An entry posted to one side of the ledger only", "An amount posted to the wrong expense account"],
        answer: 1,
        why: "A one-sided entry makes debits and credits unequal. Omissions and postings to the wrong account keep them equal, so they never reach suspense."
      }
    },
    f3b: {
      cap: "Clearing suspense",
      tldr: "Correct each error with a journal whose other side is suspense, until suspense is nil, and track what each correction does to profit.",
      icon: "arrows",
      points: [
        { h: "Ask three questions", t: "For each error ask: what **was** posted, what **should** have been posted, and what entry turns one into the other. If the error made the totals unequal, one side of that entry is **suspense**." },
        { h: "Missing side", t: "A debit never made (an expense credited to bank only): **Dr** the account, **Cr Suspense**. A credit never made (income debited to bank only): **Dr Suspense**, **Cr** the account." },
        { h: "Wrong amount on one side", t: "Correct only the **difference**. Payables credited correctly with $3,840 but purchases debited $3,480: Dr Purchases $360, Cr Suspense $360." },
        { h: "Same side twice", t: "A credit posted as a debit must be reversed and posted properly, so the correction is **twice** the amount: a $240 credit sale debited to receivables and also debited to sales needs Cr Sales $480, Dr Suspense $480." },
        { h: "Extraction errors", t: "A balance left out of, or miscopied into, the trial balance is fixed by correcting the list. Only **suspense** changes; no other ledger account does, as the ledger was right." },
        { h: "Suspense ledger account", t: "Post the opening difference as **Balance b/d**, then each correction on its side. When every error has been corrected, the account **balances to nil**." },
        { h: "Effect on profit", t: "A correction changes profit only if it touches **income or expenses**: more expense or less income lowers profit. Corrections between assets, liabilities, capital or drawings leave profit unchanged." },
        { h: "Effect on the SFP", t: "Corrections touching assets or liabilities change the **statement of financial position**; a change in profit also changes **capital or retained earnings**. Suspense itself disappears." }
      ],
      visual: {
        kind: "compare", title: "Common corrections through suspense",
        cols: ["Error", "Correcting journal", "Profit"],
        rows: [
          { h: "Expense credited to bank only", cells: ["Debit missing", "Dr Expense, Cr Suspense", "Falls"] },
          { h: "Income debited to bank only", cells: ["Credit missing", "Dr Suspense, Cr Income", "Rises"] },
          { h: "Loan repaid, bank only", cells: ["Debit missing", "Dr Loan, Cr Suspense", "No effect"] },
          { h: "Sale debited to sales", cells: ["Two debits", "Dr Suspense, Cr Sales (twice)", "Rises"] },
          { h: "Balance left off the list", cells: ["Extraction error", "Suspense only; correct the list", "No effect"] }
        ]
      },
      terms: [
        { t: "Correcting journal", d: "A journal entry that moves an amount from where it was wrongly posted to where it belongs." },
        { t: "Draft profit", d: "The profit worked out before errors and adjustments are corrected." },
        { t: "Balance b/d", d: "The balance brought down at the start of an account, here the original trial balance difference." },
        { t: "Clearing the suspense account", d: "Posting corrections until its balance is nil." }
      ],
      example: {
        scenario: "The trial balance of Rowan Textiles shows credits $1,380 above debits, so suspense opens with a $1,380 debit. Errors found: insurance of $1,050 credited to the bank only; purchase returns of $270 debited to payables but not credited to purchase returns; the petty cash balance of $600 left out of the trial balance. Draft profit is $41,500.",
        steps: [
          "Insurance: Dr Insurance $1,050, Cr Suspense $1,050. Profit falls by $1,050.",
          "Purchase returns: Dr Suspense $270, Cr Purchase returns $270. Profit rises by $270, as net purchases fall.",
          "Petty cash: add the $600 debit to the trial balance and credit suspense $600. No other account and no profit effect.",
          "Suspense: debits $1,380 + $270 = $1,650; credits $1,050 + $600 = $1,650; balance nil.",
          "Corrected profit = $41,500 - $1,050 + $270 = $40,720."
        ],
        answer: "Suspense is cleared to nil, and the corrected profit is $40,720."
      },
      traps: [
        { wrong: "Each correction takes the full amount of the transaction.", right: "Correct only what is wrong: the difference, or twice the amount when a side was reversed." },
        { wrong: "An extraction error needs a journal to the ledger account.", right: "The ledger was right; only the list and suspense change." },
        { wrong: "Every suspense correction changes profit.", right: "Only those touching income or expense accounts do." },
        { wrong: "Repaying a loan through suspense lowers profit.", right: "A loan is a liability: its correction changes the statement of financial position only." }
      ],
      check: {
        q: "Rent paid was credited to the bank but not debited to rent. Which journal corrects it?",
        options: ["Dr Suspense, Cr Rent", "Dr Rent, Cr Suspense", "Dr Rent, Cr Bank"],
        answer: 1,
        why: "The missing side is the debit to rent; suspense has held it, so suspense is credited to clear it. The bank was already credited correctly."
      }
    }
  },
  questions: [
    // f3a: what a suspense account is for and which errors create one
    {
      id: "f3a-01", o: "f3a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following best describes a suspense account?",
      options: [
        "An account for amounts disputed with customers or suppliers",
        "A permanent account shown in the statement of financial position",
        "An account used to correct every kind of bookkeeping error",
        "A temporary account holding a difference until errors are found"
      ],
      answer: 3,
      wrong: { 0: "Disputed amounts stay in the receivables or payables accounts; suspense is about errors in the double entry.", 1: "Suspense is cleared before the financial statements are prepared; it is not a real asset or liability.", 2: "Errors that keep debits equal to credits are corrected between ledger accounts, without suspense." },
      why: "A suspense account temporarily holds a trial balance difference, or an entry whose other side is not yet known, until the cause is found and corrected.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-02", o: "f3a", type: "mc", marks: 2, diff: 1,
      stem: "The trial balance of Corbin & Sons totals $58,240 debit and $57,670 credit. Which balance is entered in a suspense account?",
      options: ["$570 debit", "$570 credit", "$1,140 credit", "$57,670 credit"],
      answer: 1,
      wrong: { 0: "The side is wrong: the credit column is the short one, so suspense goes there.", 2: "This doubles the difference; only $570 is needed to make the columns agree.", 3: "Suspense holds only the difference, not a column total." },
      why: "Debits exceed credits by $58,240 - $57,670 = $570. The credit column is short, so suspense opens with a credit balance of $570.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-03", o: "f3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following errors would lead to an entry in a suspense account?",
      options: [
        "A rent payment of $400 credited to the bank with no other entry",
        "A credit sale of $250 left out of the books entirely",
        "The cost of a new van debited to motor expenses",
        "A receivables balance of $3,100 listed in the trial balance as $1,300",
        "Wages posted to the debit of the rent account"
      ],
      answer: [0, 3],
      wrong: { 1: "An omission records nothing on either side, so the totals still agree.", 2: "An error of principle: equal debit and credit, to the wrong kind of account.", 4: "An error of commission: equal debit and credit, to the wrong expense account." },
      why: "A one-sided entry and a balance miscopied into the trial balance both leave debits and credits unequal, so the difference goes to suspense.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-04", o: "f3a", type: "match", marks: 2, diff: 2,
      stem: "Would each of these errors lead to an entry in a suspense account?",
      rows: [
        "An invoice for $650 was entered in the purchases day book as $560.",
        "A telephone bill was debited to telephone as $230 and credited to the bank as $320.",
        "Insurance paid of $900 was debited to the bank and credited to insurance.",
        "Electricity of $180 was debited to electricity and also debited to the bank."
      ],
      cols: ["Yes", "No"],
      answer: [1, 0, 1, 0],
      why: "An error of original entry and a reversal both post equal debits and credits, so suspense is not needed. Unequal amounts and two debits make the totals differ, so suspense is used.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-05", o: "f3a", type: "mc", marks: 2, diff: 1,
      stem: "When the debit column of a trial balance totals less than the credit column, the suspense account opens with a ________ balance and is listed in the ________ column. Which words correctly complete this sentence?",
      options: ["credit; credit", "debit; credit", "debit; debit", "credit; debit"],
      answer: 2,
      wrong: { 0: "Adding to the credit column would widen the gap; suspense goes on the short side.", 1: "A debit balance is always listed in the debit column.", 3: "A credit balance is listed in the credit column, and here the debit side is short." },
      why: "Suspense makes up the short side. If debits are smaller, suspense has a debit balance and is listed in the debit column, bringing it up to the credit total.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-06", o: "f3a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: A suspense balance is a normal asset or liability reported in the statement of financial position. 2: A suspense account can be used for a receipt whose purpose is not yet known. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false: suspense is temporary and is cleared before the financial statements.", 2: "Statement 1 is false: a suspense balance is not a real asset or liability.", 3: "Statement 2 is true: an unidentified receipt can be credited to suspense until it is traced." },
      why: "Suspense is a temporary holding account, cleared before the accounts are prepared. Besides trial balance differences, it can hold one side of an entry whose correct account is not yet known.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-07", o: "f3a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following errors would NOT lead to an entry in a suspense account?",
      options: [
        "A cash sale debited to the bank but not credited to sales",
        "Wages of $1,560 credited to the bank correctly but debited to wages as $1,650",
        "Rates debited to the rent account and credited to the bank",
        "The trade payables balance left out of the trial balance"
      ],
      answer: 2,
      wrong: { 0: "A one-sided entry: debits exceed credits, so suspense is used.", 1: "Only one side carries the wrong figure, so debits exceed credits by $90.", 3: "Leaving a credit balance off the list makes the credit column short." },
      why: "Posting rates to the rent account is an error of commission: an equal debit and credit were made, so the trial balance agrees and suspense is not involved.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-08", o: "f3a", type: "mc", marks: 2, diff: 2,
      stem: "Mei Tanaka, bookkeeper at Bellamy Glass, finds $750 paid into the bank by bank transfer with no reference, and cannot tell which customer sent it. How should she record it until the payer is identified?",
      options: [
        "Dr Suspense $750, Cr Bank $750",
        "Dr Bank $750, Cr Sales $750",
        "Dr Bank $750, Cr Suspense $750",
        "Dr Receivables $750, Cr Bank $750"
      ],
      answer: 2,
      wrong: { 0: "Debit and credit are swapped: money received increases the bank, a debit.", 1: "Crediting sales assumes a new sale, which may double count a sale already recorded.", 3: "This reduces the bank and raises receivables, the opposite of a receipt." },
      why: "The bank side is known, so the bank is debited. The credit is held in suspense until the customer is found, then moved to receivables.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-09", o: "f3a", type: "num", marks: 2, diff: 1,
      stem: "The trial balance of Quarry Hill Ltd totals $214,380 debit and $216,930 credit. What is the size of the balance on the suspense account? Give your answer to the nearest $.",
      answer: { value: 2550, dp: 0, unit: "$" },
      steps: [
        "Difference = $216,930 - $214,380 = $2,550.",
        "The debit column is short, so suspense opens with a debit balance of $2,550."
      ],
      why: "Suspense holds exactly the difference between the two columns, on the short side, so that the trial balance agrees.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-10", o: "f3a", type: "mc", marks: 2, diff: 2,
      stem: "The rent expense balance of $3,200 was left out of the trial balance of Fenby Electrical. There are no other errors. Which suspense balance results?",
      options: ["$3,200 credit", "$6,400 debit", "Nil", "$3,200 debit"],
      answer: 3,
      wrong: { 0: "The side is wrong: a missing debit balance leaves the debit column short.", 1: "Only one balance is missing, so the difference is $3,200, not double.", 2: "Leaving a balance out makes the columns differ, so a suspense balance is needed." },
      why: "Rent is a debit balance. Without it the debit column is $3,200 short, so suspense opens with a $3,200 debit.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-11", o: "f3a", type: "mc", marks: 2, diff: 3,
      stem: "The trade payables balance of $5,400 was listed in the debit column of the trial balance of Marlow Pottery. There are no other errors. Which suspense balance results?",
      options: ["$10,800 credit", "$5,400 credit", "$10,800 debit", "$5,400 debit"],
      answer: 0,
      wrong: { 1: "This counts only one effect: the debit column gains $5,400 and the credit column also loses $5,400.", 2: "The side is wrong: the debit column is overstated, so the credit column is short.", 3: "Both the size and the side are wrong." },
      why: "The debit column is $5,400 too high and the credit column $5,400 too low, so debits exceed credits by $10,800. Suspense opens with a credit of $10,800.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-12", o: "f3a", type: "mc", marks: 2, diff: 2,
      stem: "Wages of $1,560 were credited to the bank correctly but debited to the wages account as $1,650. There are no other errors. Which suspense balance results?",
      options: ["$90 debit", "$180 credit", "$90 credit", "Nil"],
      answer: 2,
      wrong: { 0: "The side is wrong: the debit is too large, so the credit column is the short one.", 1: "Only one side is wrong, so the difference is $1,650 - $1,560 = $90, not double.", 3: "The two sides carry different amounts, so the totals differ." },
      why: "Debits exceed credits by $1,650 - $1,560 = $90, a transposition on one side only. Suspense opens with a credit of $90.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-13", o: "f3a", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about suspense accounts true or false?",
      rows: [
        "A suspense account is opened when the trial balance does not agree.",
        "Every error in the ledger is corrected through the suspense account.",
        "The suspense balance should be nil once all errors are corrected.",
        "An error of original entry is corrected through the suspense account."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Suspense holds a trial balance difference and is cleared to nil. Errors that leave debits equal to credits, such as errors of original entry, never pass through it.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-14", o: "f3a", type: "mr", marks: 2, diff: 3,
      stem: "Which TWO of the following errors would make the debit column of a trial balance exceed the credit column?",
      options: [
        "A cash sale debited to the bank, with no entry to sales",
        "A payment to a supplier credited to the bank, with no entry to payables",
        "The purchases day book overcast, and the total posted to both accounts",
        "A trade payables balance listed in the debit column",
        "Drawings debited as $500 and credited to the bank as $5,000"
      ],
      answer: [0, 3],
      wrong: { 1: "Only a credit was posted, so credits exceed debits.", 2: "The same wrong total went to both sides, so the columns agree.", 4: "The credit is $4,500 larger than the debit, so credits exceed debits." },
      why: "A debit with no matching credit, and a credit balance moved into the debit column, both leave the debit total higher than the credit total.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-15", o: "f3a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements about suspense accounts is FALSE?",
      options: [
        "It is a temporary account, cleared once the errors are found",
        "When first opened, its balance equals the trial balance difference",
        "Correcting an error of principle requires an entry to it",
        "It should be cleared before the financial statements are prepared"
      ],
      answer: 2,
      wrong: { 0: "True: suspense only holds the difference while errors are traced.", 1: "True: it is opened with exactly the amount needed to make the columns agree.", 3: "True: suspense is not a real asset or liability, so it should not remain in the accounts." },
      why: "An error of principle posts an equal debit and credit to the wrong kind of account. The trial balance agrees, so the correction is between ledger accounts alone, without suspense.",
      rev: ['solve', 'fact']
    },

    // f3b: entries in the suspense account, clearing journals and their effect
    {
      id: "f3b-01", o: "f3b", type: "match", marks: 2, diff: 1,
      stem: "Strand Foods paid rent of $1,200. The payment was credited to the bank, but no other entry was made, and the difference went to suspense. How is each account affected by the correcting journal?",
      rows: ["Rent", "Suspense", "Bank", "Payables"],
      cols: ["Debit", "Credit", "No entry"],
      answer: [0, 1, 2, 2],
      why: "The missing entry is the debit to rent. Suspense has held that debit, so it is credited to clear it: Dr Rent $1,200, Cr Suspense $1,200. The bank was right.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-02", o: "f3b", type: "mc", marks: 2, diff: 2,
      stem: "Goods returned by a customer of Okoro Builders' Merchants for $340 were credited to receivables, but no entry was made in sales returns. Which journal clears the resulting suspense entry?",
      options: [
        "Dr Suspense $340, Cr Sales returns $340",
        "Dr Sales returns $340, Cr Receivables $340",
        "Dr Sales returns $680, Cr Suspense $680",
        "Dr Sales returns $340, Cr Suspense $340"
      ],
      answer: 3,
      wrong: { 0: "Debit and credit are swapped: sales returns need the missing debit.", 1: "Receivables were already credited correctly; crediting them again would double the reduction.", 2: "Only one side is missing, so the correction is $340, not double." },
      why: "Only the credit to receivables was posted, so suspense holds a $340 debit. The missing debit belongs to sales returns: Dr Sales returns, Cr Suspense.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-03", o: "f3b", type: "mc", marks: 2, diff: 2,
      stem: "A credit purchase of $2,970 was correctly credited to payables but debited to purchases as $2,790. Which journal corrects the error?",
      options: [
        "Dr Purchases $180, Cr Suspense $180",
        "Dr Suspense $180, Cr Purchases $180",
        "Dr Purchases $2,970, Cr Suspense $2,970",
        "Dr Purchases $180, Cr Payables $180"
      ],
      answer: 0,
      wrong: { 1: "Debit and credit are swapped: purchases are understated, so they need a further debit.", 2: "Only the $180 difference is wrong; $2,790 is already in purchases.", 3: "Payables were already credited with the right $2,970, so they need no change." },
      why: "Purchases are $2,970 - $2,790 = $180 too low, and the debit column is $180 short, held in suspense. Dr Purchases $180, Cr Suspense $180 corrects both.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-04", o: "f3b", type: "num", marks: 2, diff: 3,
      stem: "The trial balance of Harcastle Ltd did not agree, and the difference was put to suspense. These errors, found later, explain the whole difference. What was the size of the suspense balance? Give your answer to the nearest $.",
      table: { caption: "Harcastle Ltd: errors found", head: ["Error"], rows: [["Wages of $860 were credited to the bank but not debited to wages"], ["A sale of $4,500 was debited to receivables correctly but credited to sales as $4,050"], ["The bank balance of $1,830 (in funds) was left out of the trial balance"]] },
      answer: { value: 2240, dp: 0, unit: "$" },
      steps: [
        "Wages: debits short by $860.",
        "Sales: credits short by $4,500 - $4,050 = $450.",
        "Bank balance omitted: debits short by $1,830.",
        "Net: debits short by $860 + $1,830 - $450 = $2,240.",
        "Suspense opened as a debit balance of $2,240."
      ],
      why: "Each error made one column short. Netting them gives the difference that suspense was opened with: the debit column was $2,240 short.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-05", o: "f3b", type: "mc", marks: 2, diff: 3,
      stem: "Draft profit of Tiller & Moss is $48,200. These corrections are then made: Dr Suspense, Cr Interest received $700; Dr Suspense, Cr Purchase returns $250; Dr Loan, Cr Suspense $2,000. What is the corrected profit?",
      options: ["$47,150", "$49,150", "$47,250", "$48,650"],
      answer: 1,
      wrong: { 0: "The loan repayment is treated as an expense; a loan is a liability, so profit is not affected.", 2: "The direction is reversed: more income and more purchase returns raise profit.", 3: "Purchase returns are treated as an expense; they reduce purchases and so raise profit." },
      why: "Interest received (income) rises by $700 and purchase returns, which reduce cost of sales, rise by $250: $48,200 + $700 + $250 = $49,150. The loan correction touches only the statement of financial position.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-06", o: "f3b", type: "num", marks: 2, diff: 3,
      stem: "Draft profit of Kingsmead Leisure is $36,500. The errors below are then found. What is the corrected profit? Give your answer to the nearest $.",
      table: { caption: "Kingsmead Leisure: errors found", head: ["Error"], rows: [["The sales day book total of $12,300 was debited to receivables correctly but credited to sales as $13,200"], ["Rent paid of $2,400 was credited to the bank with no other entry"], ["Cash of $600 taken by the owner was debited to wages instead of drawings"]] },
      answer: { value: 33800, dp: 0, unit: "$" },
      steps: [
        "Sales overstated by $13,200 - $12,300 = $900: Dr Sales $900, Cr Suspense $900. Profit falls by $900.",
        "Rent missing: Dr Rent $2,400, Cr Suspense $2,400. Profit falls by $2,400.",
        "Drawings in wages: Dr Drawings $600, Cr Wages $600. Wages fall, so profit rises by $600.",
        "Corrected profit = $36,500 - $900 - $2,400 + $600 = $33,800."
      ],
      why: "Corrections that reduce income or add expenses lower profit; moving drawings out of wages removes an expense and raises it. Drawings do not affect profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-07", o: "f3b", type: "match", marks: 2, diff: 2,
      stem: "What effect does each of these correcting journals have on profit?",
      rows: [
        "Dr Suspense, Cr Sales",
        "Dr Electricity, Cr Suspense",
        "Dr Suspense, Cr Payables",
        "Dr Drawings, Cr Suspense"
      ],
      cols: ["Increase", "Decrease", "No effect"],
      answer: [0, 1, 2, 2],
      why: "Crediting sales adds income and debiting electricity adds an expense. Payables are a liability and drawings reduce capital, so neither touches profit; suspense never does.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-08", o: "f3b", type: "mc", marks: 2, diff: 3,
      stem: "The receivables control account balance of $4,710 was correctly worked out in the ledger but copied into the trial balance as $4,170. The difference went to suspense. How is the error corrected?",
      options: [
        "Dr Receivables $540, Cr Suspense $540",
        "Dr Suspense $540, Cr Receivables $540",
        "Correct the list and credit suspense $540; no other account changes",
        "Correct the list and debit suspense $1,080; no other account changes"
      ],
      answer: 2,
      wrong: { 0: "The ledger balance of $4,710 is already right; debiting receivables would overstate it.", 1: "This would reduce a ledger balance that was right, and it is on the wrong side of suspense.", 3: "The debit column was $540 short, so suspense holds a $540 debit, cleared by a credit, not a further debit." },
      why: "This is an extraction error: the ledger is right, only the list is wrong. The debit column was $540 short, so suspense holds a $540 debit; correcting the list and crediting suspense $540 clears it.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-09", o: "f3b", type: "mc", marks: 2, diff: 3,
      stem: "A receipt of $350 from a credit customer was debited to the bank and also debited to receivables. Which journal corrects the error?",
      options: [
        "Dr Suspense $350, Cr Receivables $350",
        "Dr Receivables $700, Cr Suspense $700",
        "Dr Bank $350, Cr Receivables $350",
        "Dr Suspense $700, Cr Receivables $700"
      ],
      answer: 3,
      wrong: { 0: "This only cancels the wrong debit; receivables still need the $350 credit that was never made.", 1: "Debit and credit are swapped: receivables are too high and need a credit.", 2: "The bank was debited correctly already; debiting it again would overstate it." },
      why: "Receivables were debited $350 when they should have been credited $350, a swing of $700. Debits exceeded credits by $700, held as a credit in suspense, so Dr Suspense $700, Cr Receivables $700.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-10", o: "f3b", type: "num", marks: 2, diff: 2,
      stem: "The suspense account of Ferris Wheelwrights, after all corrections, is shown below and balances to nil. What was the size of the opening balance brought down? Give your answer to the nearest $.",
      table: { caption: "Suspense account", head: ["Debit", "$", "Credit", "$"], rows: [["Balance b/d", "?", "Wages", "1,300"], ["Sales", "520", "Purchases", "90"], ["Interest received", "180", "", ""]] },
      answer: { value: 690, dp: 0, unit: "$" },
      steps: [
        "Credits: $1,300 + $90 = $1,390.",
        "Debits other than the opening balance: $520 + $180 = $700.",
        "The account balances to nil, so the opening debit = $1,390 - $700 = $690."
      ],
      why: "Once every error is corrected suspense is nil, so the opening balance is whatever makes the two sides equal.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-11", o: "f3b", type: "mc", marks: 2, diff: 2,
      stem: "A payment of $1,520 to a supplier was credited to the bank correctly but debited to payables as $1,250. Which journal corrects the error?",
      options: [
        "Dr Suspense $270, Cr Payables $270",
        "Dr Payables $270, Cr Bank $270",
        "Dr Payables $1,520, Cr Suspense $1,520",
        "Dr Payables $270, Cr Suspense $270"
      ],
      answer: 3,
      wrong: { 0: "Debit and credit are swapped: payables are too high, so they need a further debit.", 1: "The bank was credited with the right $1,520 and needs no change.", 2: "$1,250 is already debited; only the $270 difference is missing." },
      why: "Payables were debited $270 too little ($1,520 - $1,250), so the debit column was $270 short and suspense holds a $270 debit. Dr Payables, Cr Suspense $270 fixes both.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-12", o: "f3b", type: "match", marks: 2, diff: 3,
      stem: "For each error, which entry to the suspense account does the correction need?",
      rows: [
        "Rates of $780 were debited to the rent account.",
        "The purchase returns day book total of $430 was debited to payables only.",
        "A telephone bill of $310 was credited to the bank only.",
        "A credit sale of $260 was debited to receivables and also debited to sales."
      ],
      cols: ["Debit suspense", "Credit suspense", "No suspense entry"],
      answer: [2, 0, 1, 0],
      why: "Rates in rent is an error of commission, corrected between the two accounts. The missing purchase returns credit needs Dr Suspense, Cr Purchase returns; the missing telephone debit needs Dr Telephone, Cr Suspense; the sale needs Dr Suspense, Cr Sales $520.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-13", o: "f3b", type: "num", marks: 2, diff: 3,
      stem: "The draft statement of financial position of Varley Books shows trade receivables of $18,600. The errors below are then found. What is the corrected trade receivables figure? Give your answer to the nearest $.",
      table: { caption: "Varley Books: errors found", head: ["Error"], rows: [["A credit sale of $940 was credited to sales correctly but debited to receivables as $490"], ["A payment of $620 from a credit customer was debited to the bank and credited to sales"]] },
      answer: { value: 18430, dp: 0, unit: "$" },
      steps: [
        "Credit sale: receivables $450 too low ($940 - $490): Dr Receivables $450, Cr Suspense $450.",
        "Customer's payment: Dr Sales $620, Cr Receivables $620, so receivables fall by $620.",
        "Corrected receivables = $18,600 + $450 - $620 = $18,430."
      ],
      why: "Both corrections change receivables: one through suspense (a one-sided difference) and one between ledger accounts (an error of principle that kept the totals equal).",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-14", o: "f3b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: Clearing a suspense account always changes the profit for the year. 2: Once every error behind the difference is corrected, the suspense balance is nil. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false: corrections to assets, liabilities, capital or drawings leave profit unchanged.", 2: "Statement 1 is false: only corrections touching income or expenses change profit.", 3: "Statement 2 is true: suspense held only the difference those errors caused." },
      why: "Profit changes only when a correction touches an income or expense account. Suspense held exactly the effect of the errors, so correcting all of them leaves it at nil.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-15", o: "f3b", type: "mc", marks: 2, diff: 2,
      stem: "Tamsin Ellery's draft profit is $27,350. Sundry income of $1,200 had been debited to the bank with no other entry, and the difference put to suspense. What is her profit once the error is corrected?",
      options: ["$27,350", "$26,150", "$29,750", "$28,550"],
      answer: 3,
      wrong: { 0: "The correction credits an income account, so profit does change.", 1: "The direction is reversed: crediting income raises profit.", 2: "This adds the $1,200 twice; only the missing credit is posted." },
      why: "The missing entry is the credit to sundry income: Dr Suspense $1,200, Cr Sundry income $1,200. Income rises, so profit becomes $27,350 + $1,200 = $28,550.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-16", o: "f3b", type: "mc", marks: 2, diff: 3,
      stem: "The trial balance of Tregaron Ltd did not agree, so the difference was put to a suspense account. The accountant, Elin, then finds three errors: (1) a discount received of $260 was debited to payables but not posted to the discount received account; (2) a credit sale of $1,500 was debited to receivables and also debited to sales; (3) the rent expense balance of $4,800 was left out of the trial balance. What was the balance on the suspense account before any correction?",
      options: [
        "$1,540 credit",
        "$3,040 debit",
        "$1,540 debit",
        "$2,060 debit"
      ],
      answer: 2,
      wrong: { 0: "The figure is right but the side is wrong: the credit column was the larger, so the suspense balance was a debit.", 1: "This counts the sales error at $1,500; posting a credit as a debit misstates the difference by twice the amount, $3,000.", 3: "This treats the missing discount entry as a shortfall of debits; a debit posted without its credit makes debits the larger." },
      why: "Error (1) makes debits $260 too high, error (2) $3,000 too high, and error (3) leaves debits $4,800 short. Net, debits are $4,800 - $3,260 = $1,540 short, so a $1,540 debit balance was needed in suspense.",
      rev: ["solve", "fact"]
    },
    {
      id: "f3a-16", o: "f3a", type: "mr", marks: 2, diff: 2,
      stem: "Annika Strand's bookkeeper extracts a trial balance for her pottery business, and the two columns do not agree. Before opening a suspense account, Annika asks which mistakes could have caused the difference. Which TWO of the following errors would cause the trial balance to disagree, and so create an entry in a suspense account?",
      options: [
        "Credit purchases of $700 debited to purchases and also debited to payables",
        "A cheque for $300 received from a customer left out of the records altogether",
        "The sales day book total of $12,400 posted to sales as $14,200, with receivables posted correctly",
        "Wages of $900 debited to the rent account instead of the wages account"
      ],
      answer: [0,2],
      wrong: { 1: "An omission leaves out both sides, so debits still equal credits.", 3: "An error of commission posts both sides with the right amount, so the totals still agree." },
      why: "Two debits for one transaction, or different amounts on the two sides, make the trial balance totals differ; the difference goes to suspense. Omissions and errors of commission keep the totals equal.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: []
};
