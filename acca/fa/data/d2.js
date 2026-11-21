// ACCA FA part D2: Cash. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FA_DATA = window.ACCA_FA_DATA || {}).d2 = {
  lessons: {
    d2a: {
      cap: "The bank account",
      tldr: "Money in is debited to the bank account and money out credited; a debit balance is cash at bank, a credit balance an overdraft.",
      icon: "money",
      points: [
        { h: "Receipts are debits", t: "Money coming in is **debited** to bank: cash sales, receipts from credit customers, capital paid in by the owner, loans received, proceeds of selling assets." },
        { h: "Payments are credits", t: "Money going out is **credited** to bank: payments to suppliers, wages, rent, drawings, loan repayments, assets bought, bank charges and interest." },
        { h: "The other side", t: "Each entry names the other account: a receipt from a customer is **Dr Bank, Cr Receivables**; paying a supplier is **Dr Payables, Cr Bank**; paying rent is **Dr Rent, Cr Bank**." },
        { h: "Only money moving", t: "A credit sale, a credit purchase or depreciation moves no money, so the bank account is untouched until the customer pays or the supplier is paid." },
        { h: "Cash book", t: "The **cash book** is the book of prime entry for bank receipts and payments and is often kept as the bank ledger account itself. Its totals are posted to receivables, payables and other accounts." },
        { h: "Balancing it", t: "Opening balance plus receipts less payments gives the closing balance. A **debit balance** is cash at bank, a current asset; a **credit balance** is an **overdraft**, a current liability." }
      ],
      visual: {
        kind: "compare", title: "Bank account",
        cols: ["Debit: money in", "Credit: money out"],
        rows: [
          { h: "Trading", cells: ["Cash sales, receipts from receivables", "Cash purchases, payments to payables"] },
          { h: "Expenses", cells: ["Refunds received", "Wages, rent, bank charges, interest"] },
          { h: "Owner and lenders", cells: ["Capital paid in, loans received", "Drawings, loan repayments"] },
          { h: "Assets", cells: ["Proceeds of assets sold", "Assets bought"] },
          { h: "Balance means", cells: ["Cash at bank: an asset", "Overdraft: a liability"] }
        ]
      },
      terms: [
        { t: "Cash book", d: "The book of prime entry for receipts and payments through the bank, often also used as the bank ledger account." },
        { t: "Receipt", d: "Money received by the business, debited to the bank account." },
        { t: "Payment", d: "Money paid out by the business, credited to the bank account." },
        { t: "Overdraft", d: "A credit balance on the bank account: the business owes the bank, a current liability." }
      ],
      example: {
        scenario: "Kestle Bakery starts June with $2,400 in the bank. It banks cash sales of $6,800 and $9,300 from credit customers, pays suppliers $11,200 and wages $4,100, and the owner draws $1,500.",
        steps: [
          "Debits: balance b/d $2,400 + cash sales $6,800 + receivables $9,300 = $18,500.",
          "Credits: payables $11,200 + wages $4,100 + drawings $1,500 = $16,800.",
          "Balance = $18,500 - $16,800 = $1,700, carried down on the credit side.",
          "Brought down on the debit side on 1 July: $1,700 cash at bank.",
          "Other entries: Cr Sales $6,800, Cr Receivables $9,300, Dr Payables $11,200, Dr Wages $4,100, Dr Drawings $1,500."
        ],
        answer: "Kestle ends June with $1,700 in the bank, a debit balance and a current asset."
      },
      traps: [
        { wrong: "A credit sale is entered in the bank account.", right: "Only when the customer pays; the sale itself is Dr Receivables, Cr Sales." },
        { wrong: "A credit balance on the bank account is cash.", right: "It is an overdraft, money owed to the bank." },
        { wrong: "Drawings are a debit in the bank account.", right: "Money leaves the bank, so bank is credited and drawings debited." },
        { wrong: "Depreciation is paid from the bank.", right: "Depreciation moves no money and never touches the bank account." }
      ],
      check: {
        q: "A business pays its electricity bill by bank transfer. Which side of the bank account records it?",
        options: ["Credit", "Debit", "Neither"],
        answer: 0,
        why: "Money leaves the business, so bank is credited; electricity, an expense, is debited."
      }
    },
    d2b: {
      cap: "Petty cash",
      tldr: "Small cash payments are kept apart in a petty cash book under an imprest system, with a voucher for each and a float topped up.",
      icon: "lock",
      points: [
        { h: "Why its own record", t: "Small notes-and-coins payments (postage, taxis, milk) are **many and small**. Keeping them in a **petty cash book** stops them cluttering the main cash book and puts **one person** in charge of a set sum." },
        { h: "The imprest system", t: "The petty cashier holds a fixed **float** (the imprest). At the end of each period the float is **topped up by the amount spent**, so it starts every period at the same figure." },
        { h: "Vouchers", t: "Every payment needs a **petty cash voucher**, authorised and supported by a receipt where possible. Vouchers plus cash in the tin should always equal the imprest." },
        { h: "Petty cash book", t: "It lists payments with **analysis columns** (postage, travel, sundries, sales tax). Column totals are posted to the expense accounts: **Dr Expenses, Cr Petty cash**." },
        { h: "Topping up", t: "Top-up = imprest - cash remaining, equal to vouchers if nothing is missing: **Dr Petty cash, Cr Bank**. Raising the float adds the increase to the top-up." },
        { h: "Control", t: "Spot counts by someone independent, a limit per payment and checking vouchers before each top-up reveal **missing cash**: imprest - vouchers - cash counted. Petty cash is a **current asset**." }
      ],
      visual: {
        kind: "cycle", title: "The imprest cycle",
        steps: [
          { h: "Float set", t: "A fixed sum, say $200, given to the petty cashier" },
          { h: "Payments made", t: "Each one on an authorised voucher" },
          { h: "Book written up", t: "Vouchers analysed by type of expense" },
          { h: "Totals posted", t: "Dr expenses, Cr petty cash" },
          { h: "Float topped up", t: "Dr petty cash, Cr bank, by the amount spent" }
        ]
      },
      terms: [
        { t: "Petty cash", d: "A small amount of notes and coins kept for minor business payments." },
        { t: "Imprest system", d: "A system in which the petty cash float is restored to a fixed amount at the end of each period by reimbursing what was spent." },
        { t: "Petty cash voucher", d: "A signed record of one petty cash payment, with its amount, purpose and authorisation." },
        { t: "Petty cash book", d: "The book of prime entry for petty cash, with analysis columns for each kind of expense." }
      ],
      example: {
        scenario: "Morvah Design keeps a petty cash imprest of $200. In March vouchers total $143: postage $38, travel $65, sundries $40. The cash counted at the month end is $57.",
        steps: [
          "Check: vouchers $143 + cash $57 = $200, so nothing is missing.",
          "Post the totals: Dr Postage $38, Dr Travel $65, Dr Sundries $40, Cr Petty cash $143.",
          "Top-up = $200 - $57 = $143.",
          "Dr Petty cash $143, Cr Bank $143.",
          "The float starts April at $200 again."
        ],
        answer: "Morvah's expenses rise by $143, the bank falls by $143 and the petty cash float is back to $200."
      },
      traps: [
        { wrong: "The top-up is the cash left in the tin.", right: "It is the amount spent: imprest less the cash left." },
        { wrong: "Petty cash payments need no records because they are small.", right: "Each needs an authorised voucher; that is the point of the separate record." },
        { wrong: "The petty cash balance is a liability.", right: "Cash held is an asset." },
        { wrong: "Petty cash spending goes straight into the main cash book.", right: "It is recorded in the petty cash book; only the top-up passes through the main bank account." }
      ],
      check: {
        q: "A petty cash imprest is $150 and $42 is left at the month end. How much is needed to restore the float?",
        options: ["$42", "$108", "$150"],
        answer: 1,
        why: "Under an imprest system the top-up is the amount spent: $150 - $42 = $108."
      }
    }
  },
  questions: [
    // d2a: the bank account
    {
      id: "d2a-01", o: "d2a", type: "num", marks: 2, diff: 1,
      stem: "Ambrose Florists' bank account for August is shown below. What is the balance at 31 August? Give its size to the nearest $.",
      table: { caption: "Bank account: August", head: ["Debit", "$", "Credit", "$"], rows: [["1 August: Balance b/d", "2,900", "Payables", "10,600"], ["Cash sales", "5,700", "Wages", "3,800"], ["Receivables", "8,100", "Drawings", "1,250"]] },
      answer: { value: 1050, dp: 0, unit: "$" },
      steps: [
        "Debits = $2,900 + $5,700 + $8,100 = $16,700.",
        "Credits = $10,600 + $3,800 + $1,250 = $15,650.",
        "Balance = $16,700 - $15,650 = $1,050, a debit balance: cash at bank."
      ],
      why: "Opening cash plus receipts less payments gives the closing balance. Debits exceed credits, so the business has money in the bank.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-02", o: "d2a", type: "mc", marks: 2, diff: 3,
      stem: "Bruton Ltd began the month with an overdraft of $3,000. During the month it received $5,400 and paid out $4,100 through the bank. What is the bank account balance at the month end?",
      options: ["$1,700 debit", "$4,300 debit", "$1,700 credit", "$4,300 credit"],
      answer: 2,
      wrong: { 0: "The size is right but the account is still overdrawn, a credit balance.", 1: "This treats the opening overdraft as cash at bank.", 3: "This puts the receipts on the credit side and the payments on the debit side." },
      why: "An overdraft is a credit balance: $3,000 + $4,100 payments = $7,100 credit, less $5,400 receipts = $1,700 credit. Bruton is still overdrawn.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-03", o: "d2a", type: "match", marks: 2, diff: 1,
      stem: "On which side of Cranmore Ltd's bank account is each item entered?",
      rows: ["Cash sales paid into the bank", "Rent paid by standing order", "A bank loan received", "Cash taken by the owner for personal use"],
      cols: ["Debit", "Credit"],
      answer: [0, 1, 0, 1],
      why: "Money coming in (cash sales, a loan) is debited to bank; money going out (rent, drawings) is credited.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-04", o: "d2a", type: "mc", marks: 2, diff: 1,
      stem: "Dowrick Ltd pays a credit supplier $1,800 by bank transfer. Which journal records the payment?",
      options: ["Dr Payables $1,800, Cr Bank $1,800", "Dr Bank $1,800, Cr Payables $1,800", "Dr Payables $1,800, Cr Purchases $1,800", "Dr Purchases $1,800, Cr Bank $1,800"],
      answer: 0,
      wrong: { 1: "Debit and credit are swapped.", 2: "No money would leave the bank, and purchases would be wrongly reduced.", 3: "The purchase was recorded when the goods arrived; debiting purchases again would count it twice." },
      why: "Paying settles the debt, so payables are debited, and money leaves the bank, so bank is credited.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-05", o: "d2a", type: "mc", marks: 2, diff: 1,
      stem: "At the year end Eckford Ltd's bank account has a credit balance of $2,600. How is this shown in the statement of financial position?",
      options: ["As a current asset", "As a current liability", "As income", "As a non-current asset"],
      answer: 1,
      wrong: { 0: "A debit balance would be cash at bank, an asset; a credit balance is not.", 2: "A balance on the bank account is not income.", 3: "Bank balances are current items, and this one is owed, not owned." },
      why: "A credit balance on the bank account means the business has paid out more than it had: an overdraft, owed to the bank and repayable on demand, so a current liability.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-06", o: "d2a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are credited to the bank account?",
      options: ["Bank charges deducted by the bank", "Interest received on a deposit", "A payment from a credit customer", "A machine bought by bank transfer", "A refund received from a supplier"],
      answer: [0, 3],
      wrong: { 1: "Interest received is money in, a debit.", 2: "A customer's payment is money in, a debit.", 4: "A refund is money in, a debit." },
      why: "Bank charges and paying for a machine both take money out of the bank, so the bank is credited; the other side is the expense or the asset.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-07", o: "d2a", type: "num", marks: 2, diff: 2,
      stem: "Fernhill Garage's transactions for October are shown below. What is the total of the debits entered in the bank account in October (excluding the opening balance)? Give your answer to the nearest $.",
      table: { caption: "Fernhill Garage: October", head: ["Transaction", "$"], rows: [["Cash sales banked", "3,200"], ["Received from credit customers", "7,450"], ["Owner paid in extra capital", "2,000"], ["Repairs invoiced to customers, not yet paid", "4,000"], ["Bank loan received", "5,000"], ["Paid to suppliers", "6,100"]] },
      answer: { value: 17650, dp: 0, unit: "$" },
      steps: [
        "Receipts: $3,200 + $7,450 + $2,000 + $5,000 = $17,650.",
        "The unpaid invoices are credit sales: no money yet, so no bank entry.",
        "Paid to suppliers is a payment, a credit."
      ],
      why: "Only money actually received is debited to the bank. Credit sales enter receivables, not the bank, until the customer pays.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-08", o: "d2a", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about the bank account true or false?",
      rows: ["The cash book can be both a book of prime entry and the bank ledger account.", "A credit sale is entered in the bank account when the invoice is sent.", "A debit balance on the bank account is an asset.", "Depreciation is credited to the bank account."],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "The cash book often doubles as the ledger account. A credit sale reaches the bank only when paid. A debit balance is cash at bank. Depreciation moves no money.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-09", o: "d2a", type: "mc", marks: 2, diff: 1,
      stem: "Gail, a sole trader, transfers $600 from the business bank account to her personal account. Which journal records this?",
      options: ["Dr Drawings $600, Cr Bank $600", "Dr Bank $600, Cr Drawings $600", "Dr Wages $600, Cr Bank $600", "Dr Capital $600, Cr Drawings $600"],
      answer: 0,
      wrong: { 1: "Debit and credit are swapped: money left the business.", 2: "A sole trader's withdrawals are drawings, not wages.", 3: "Money left the bank, so the bank must be credited; closing drawings to capital happens at the year end." },
      why: "Money taken by the owner is drawings, debited, and it leaves the bank, which is credited.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-10", o: "d2a", type: "mc", marks: 2, diff: 3,
      stem: "Harrowby Ltd received $750 from a credit customer. Its bookkeeper entered it on the credit side of the bank account and on the credit side of receivables. What is the effect on the bank balance?",
      options: ["Understated by $750", "Overstated by $1,500", "Overstated by $750", "Understated by $1,500"],
      answer: 3,
      wrong: { 0: "The receipt was left out and a payment recorded instead, so the effect is doubled.", 1: "Crediting bank lowers the balance; it is too low, not too high.", 2: "The balance is too low, and by twice the receipt." },
      why: "The bank should have been debited $750 but was credited $750, so the balance is $1,500 too low. (The entry also fails to balance, so the trial balance will not agree.)",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-11", o: "d2a", type: "num", marks: 2, diff: 2,
      stem: "Islip Traders' bank account had a debit balance of $2,300 at 30 June. In June receipts were $15,600 and payments $17,100. The opening balance at 1 June was also a debit balance. What was its size? Give your answer to the nearest $.",
      answer: { value: 3800, dp: 0, unit: "$" },
      steps: [
        "Opening + receipts - payments = closing.",
        "Opening = $2,300 - $15,600 + $17,100 = $3,800."
      ],
      why: "Working back from the closing balance: payments exceeded receipts by $1,500, so the opening balance was $1,500 higher than the closing one.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-12", o: "d2a", type: "mc", marks: 2, diff: 1,
      stem: "The receipts side of Jardine Ltd's cash book shows $12,300 received from credit customers in May. When this total is posted, which account takes the other side of the entry?",
      options: ["Debit sales", "Credit receivables", "Credit sales", "Debit receivables"],
      answer: 1,
      wrong: { 0: "The sales were recorded when they were made; a receipt does not change sales.", 2: "Crediting sales again would count the sales twice.", 3: "Customers now owe less, so receivables fall: a credit, not a debit." },
      why: "A receipt from a customer is Dr Bank, Cr Receivables: the asset moves from receivables to cash.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-13", o: "d2a", type: "match", marks: 2, diff: 1,
      stem: "Each item below was received into Kenmore Ltd's bank account. Which account is credited for each?",
      rows: ["The owner paid in her savings", "A bank lent the business $10,000", "A credit customer paid an invoice", "A supplier refunded an overpayment"],
      cols: ["Receivables", "Payables", "Capital", "Loan"],
      answer: [2, 3, 0, 1],
      why: "Owner's money is capital; a loan is a liability; a customer's payment reduces receivables; a supplier's refund of an overpayment restores the payables balance.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-14", o: "d2a", type: "mc", marks: 2, diff: 2,
      stem: "Lindow Crafts' bank transactions for the month are shown below. What is the closing balance on the bank account?",
      table: { caption: "Lindow Crafts: month", head: ["Item", "$"], rows: [["Opening balance (debit)", "1,200"], ["Cash sales banked", "4,600"], ["Received from credit customers", "3,900"], ["Paid to suppliers", "6,300"], ["Rent paid", "1,100"], ["New computer paid for", "2,000"]] },
      options: ["$300 credit", "$2,100 credit", "$2,300 debit", "$300 debit"],
      answer: 3,
      wrong: { 0: "The size is right but the side is wrong: receipts and the opening balance exceed payments.", 1: "This puts the opening balance on the credit side.", 2: "This leaves out the computer; buying an asset still takes money from the bank." },
      why: "Debits $1,200 + $4,600 + $3,900 = $9,700; credits $6,300 + $1,100 + $2,000 = $9,400; balance $300 debit, cash at bank.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-15", o: "d2a", type: "mc", marks: 2, diff: 2,
      stem: "Morland Ltd's bank charges it $85 interest on its overdraft for the quarter, taken straight from the account. Which journal records it?",
      options: ["Dr Interest expense $85, Cr Bank $85", "Dr Bank $85, Cr Interest payable $85", "Dr Interest expense $85, Cr Loan $85", "Dr Bank $85, Cr Interest received $85"],
      answer: 0,
      wrong: { 1: "Debit and credit are swapped, and the interest has already been paid.", 2: "The interest was taken from the bank account, not added to a loan.", 3: "Morland pays this interest; it does not receive it." },
      why: "Interest on an overdraft is an expense of the business, debited, and the bank takes it from the account, so the bank is credited (the overdraft grows).",
      rev: ['solve', 'fact']
    },

    // d2b: petty cash
    {
      id: "d2b-01", o: "d2b", type: "mc", marks: 2, diff: 1,
      stem: "What is the main reason a business records small cash payments in a separate petty cash book?",
      options: ["Petty cash payments are not business expenses", "Petty cash is excluded from the financial statements", "Many small payments would clutter the main cash book", "Petty cash payments need no supporting evidence"],
      answer: 2,
      wrong: { 0: "They are business expenses, posted to expense accounts.", 1: "Petty cash spending and the float are both in the statements.", 3: "Each payment needs a voucher, ideally with a receipt." },
      why: "Small notes-and-coins payments are frequent. Keeping them in their own book, under one petty cashier, keeps the main cash book clear and makes the float easy to control.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-02", o: "d2b", type: "num", marks: 2, diff: 1,
      stem: "Nanstallon Ltd keeps a petty cash imprest of $250. At the month end the tin holds $67 and the vouchers total $183. How much must be transferred from the bank to restore the float? Give your answer to the nearest $.",
      answer: { value: 183, dp: 0, unit: "$" },
      steps: [
        "Check: $183 + $67 = $250, so no cash is missing.",
        "Top-up = imprest - cash remaining = $250 - $67 = $183."
      ],
      why: "Under an imprest system the float is restored by the amount spent, so it begins each period at $250.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-03", o: "d2b", type: "mc", marks: 2, diff: 3,
      stem: "Otterham Ltd has a petty cash imprest of $300. At the month end the vouchers total $214 and the cash counted is $79. How much must be paid in to bring the float back to $300?",
      options: ["$221", "$214", "$86", "$7"],
      answer: 0,
      wrong: { 1: "This restores only what the vouchers show; $7 is missing, so the float would stay $7 short.", 2: "This is the imprest less the vouchers, the cash that should be in the tin.", 3: "This is the cash missing, not the top-up." },
      why: "The top-up is the imprest less the cash actually there: $300 - $79 = $221. It covers the $214 of vouchers and the $7 that cannot be explained.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-04", o: "d2b", type: "num", marks: 2, diff: 2,
      stem: "Pendower Ltd's petty cash imprest is $150. At the end of the week the vouchers total $96.40 and the cash in the tin is $51.10. How much cash is missing? Give your answer to two decimal places.",
      answer: { value: 2.5, dp: 2, unit: "$" },
      steps: [
        "Cash that should be held = $150.00 - $96.40 = $53.60.",
        "Missing = $53.60 - $51.10 = $2.50."
      ],
      why: "Under an imprest system vouchers plus cash should equal the float. A shortfall shows cash spent without a voucher, or lost, and should be investigated.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-05", o: "d2b", type: "mc", marks: 2, diff: 1,
      stem: "Quintrell Ltd tops up its petty cash float with $183 drawn from the business bank account. Which journal records this?",
      options: ["Dr Bank $183, Cr Petty cash $183", "Dr Sundry expenses $183, Cr Bank $183", "Dr Petty cash $183, Cr Bank $183", "Dr Petty cash $183, Cr Sundry expenses $183"],
      answer: 2,
      wrong: { 0: "Debit and credit are swapped: money moves from the bank into petty cash.", 1: "The expenses are posted from the petty cash book; this would count them twice.", 3: "The bank must be credited, as the money comes from it." },
      why: "The top-up moves cash from one asset to another: petty cash rises (debit) and the bank falls (credit).",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-06", o: "d2b", type: "match", marks: 2, diff: 2,
      stem: "Rosecare Ltd posts its petty cash book totals for the month: stationery $46 and postage $28. For each account, which entry is made?",
      rows: ["Stationery", "Postage", "Petty cash", "Bank"],
      cols: ["Debit", "Credit", "No entry"],
      answer: [0, 0, 1, 2],
      why: "The expenses are debited and petty cash, which paid them, is credited. The bank is touched only when the float is topped up.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-07", o: "d2b", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about an imprest petty cash system true or false?",
      rows: ["The float is restored to the same amount each period.", "Each payment should be supported by a voucher.", "The petty cash balance is a liability.", "The top-up equals the cash remaining in the tin."],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "An imprest is a fixed float restored by the amount spent, each payment on a voucher. Cash held is an asset, and the top-up is what was spent, not what is left.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-08", o: "d2b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO are reasons for keeping petty cash spending in a record of its own?",
      options: ["It keeps many small payments out of the main cash book.", "It makes one person answerable for a set float.", "It lets petty cash be left out of the financial statements.", "It removes the need for receipts.", "It means small payments need no authorisation."],
      answer: [0, 1],
      wrong: { 2: "Petty cash expenses and the float are included in the statements.", 3: "Receipts are still kept with each voucher.", 4: "Each voucher should be authorised." },
      why: "A separate petty cash book handles many small payments in one place and, under an imprest, gives one petty cashier responsibility for a known sum that can be checked at any time.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-09", o: "d2b", type: "num", marks: 2, diff: 3,
      stem: "Sennen Ltd is registered for sales tax at 20%. This month its petty cash vouchers total $144, all for items that include sales tax at 20% that can be reclaimed. How much is debited to the sales tax account? Give your answer to the nearest $.",
      answer: { value: 24, dp: 0, unit: "$" },
      steps: [
        "The vouchers are gross amounts.",
        "Sales tax = $144 x 20 ÷ 120 = $24.",
        "Expenses are debited with the net $120, sales tax with $24, and petty cash credited with $144."
      ],
      why: "A registered business reclaims input tax on petty cash purchases too. The tax is one sixth of the gross amount at 20%, not 20% of it ($28.80).",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-10", o: "d2b", type: "mc", marks: 2, diff: 1,
      stem: "Where does the petty cash balance held at the year end appear in the financial statements?",
      options: ["As an expense in the statement of profit or loss", "As a current liability", "As a deduction from capital", "As a current asset, with cash"],
      answer: 3,
      wrong: { 0: "The expenses paid are in profit or loss; the cash still held is not.", 1: "Cash held belongs to the business; it is not owed.", 2: "Petty cash is an asset, not a reduction in the owner's interest." },
      why: "The float still held is cash owned by the business, so it is part of cash, a current asset, in the statement of financial position.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-11", o: "d2b", type: "mc", marks: 2, diff: 2,
      stem: "Trewint Ltd's petty cash book has a travel column totalling $65 for the month. Which journal posts this total to the general ledger?",
      options: ["Dr Travel $65, Cr Petty cash $65", "Dr Petty cash $65, Cr Travel $65", "Dr Travel $65, Cr Bank $65", "Dr Petty cash $65, Cr Bank $65"],
      answer: 0,
      wrong: { 1: "Debit and credit are swapped.", 2: "The travel was paid from petty cash, not from the bank.", 3: "This is a top-up of the float, not the posting of an expense." },
      why: "The analysis column total is an expense paid out of petty cash: debit the expense, credit petty cash.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-12", o: "d2b", type: "mc", marks: 2, diff: 3,
      stem: "Upton Ltd's petty cash imprest has been $200. At the month end vouchers total $160 and $40 is in the tin. The manager decides to raise the imprest to $300 from now on. How much is transferred from the bank?",
      options: ["$160", "$100", "$260", "$300"],
      answer: 2,
      wrong: { 0: "This restores the old $200 float but does not raise it.", 1: "This is only the increase, leaving the float at $140.", 3: "This ignores the $40 already in the tin." },
      why: "The float must reach $300 and $40 is already held, so $260 is transferred: $160 to replace what was spent plus $100 to raise the imprest.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-13", o: "d2b", type: "match", marks: 2, diff: 1,
      stem: "Match each part of a petty cash system to what it does.",
      rows: ["Petty cash voucher", "Petty cash book", "Imprest amount"],
      cols: ["Lists payments, analysed by type", "A fixed float restored each period", "Records one payment, signed for"],
      answer: [2, 0, 1],
      why: "The voucher evidences each payment; the petty cash book lists and analyses them; the imprest is the float the cashier starts each period with.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-14", o: "d2b", type: "mc", marks: 2, diff: 2,
      stem: "Vellanoweth Ltd's petty cashier also authorises every payment from the float and nobody else ever counts it. Which control would MOST improve this?",
      options: ["Raising the imprest so it runs out less often", "Surprise counts by someone independent", "Topping up the float every week instead of monthly", "Keeping receipts but stopping vouchers"],
      answer: 1,
      wrong: { 0: "A larger float puts more cash at risk and checks nothing.", 2: "More frequent top-ups do not check the cashier's work.", 3: "Vouchers are the record of each authorised payment; dropping them weakens control." },
      why: "An independent count, matching cash plus vouchers to the imprest, checks the one person who now controls everything and reveals any missing cash.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-15", o: "d2b", type: "num", marks: 2, diff: 2,
      stem: "Wadebridge Ltd keeps a petty cash imprest of $120. This month's vouchers are shown below and no cash is missing. How much cash should be in the tin at the month end? Give your answer to two decimal places.",
      table: { caption: "Wadebridge Ltd: petty cash vouchers", head: ["Voucher", "$"], rows: [["Postage", "12.40"], ["Window cleaning", "35.00"], ["Stationery", "18.60"], ["Taxi", "22.00"]] },
      answer: { value: 32, dp: 2, unit: "$" },
      steps: [
        "Vouchers = $12.40 + $35.00 + $18.60 + $22.00 = $88.00.",
        "Cash = imprest - vouchers = $120.00 - $88.00 = $32.00."
      ],
      why: "Under an imprest system cash plus vouchers equals the float at all times, so the cash left is the float less what the vouchers show was spent.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: []
};
