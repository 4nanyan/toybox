// ACCA FA part C2: Ledger accounts and journal entries. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FA_DATA = window.ACCA_FA_DATA || {}).c2 = {
  lessons: {
    c2a: {
      cap: "Ledgers and day books",
      tldr: "Each ledger account is an asset, liability, capital, income or expense; transactions enter first through a book of prime entry.",
      icon: "book",
      points: [
        { h: "Five kinds of account", t: "Every general ledger account is an **asset**, a **liability**, **capital** (equity), **income** or an **expense**. Drawings, the owner's withdrawals, reduce capital and sit with it." },
        { h: "Which side increases", t: "**Debit** increases assets, expenses and drawings. **Credit** increases liabilities, capital and income. A decrease goes on the opposite side." },
        { h: "Normal balances", t: "Assets, expenses and drawings normally show a **debit balance**; liabilities, capital and income a **credit balance**. A bank account that is overdrawn shows a credit balance: it has become a liability." },
        { h: "Two statements, two fates", t: "Asset, liability and capital accounts feed the **statement of financial position** and carry their balances forward. Income and expense accounts feed the **statement of profit or loss** and start each year at nil." },
        { h: "Books of prime entry", t: "Transactions are **first recorded** in a book of prime entry, then posted to the ledger. Day books are **memorandum lists**, not ledger accounts; only the cash book (sometimes petty cash too) may also serve as a ledger account." },
        { h: "The day books", t: "**Sales day book**: invoices sent for credit sales. **Purchases day book**: invoices received for credit purchases. **Sales returns** and **purchase returns day books**: credit notes sent and received." },
        { h: "Cash book, petty cash, journal", t: "The **cash book** lists receipts and payments through the bank; the **petty cash book** small payments in notes and coins. The **journal** takes everything else: corrections, year-end adjustments, non-current assets bought on credit." },
        { h: "Totals and individual lines", t: "A day book's **period total** is posted to the general ledger (credit sales: Dr Receivables, Cr Sales). Each **individual line** is posted to the customer's or supplier's personal account in the receivables or payables ledger." }
      ],
      visual: {
        kind: "compare", title: "The five kinds of account",
        cols: ["Increased by", "Normal balance", "At the year end"],
        rows: [
          { h: "Assets", cells: ["Debit", "Debit", "Balance carried down"] },
          { h: "Expenses", cells: ["Debit", "Debit", "Closed to profit or loss"] },
          { h: "Drawings", cells: ["Debit", "Debit", "Closed to capital"] },
          { h: "Liabilities", cells: ["Credit", "Credit", "Balance carried down"] },
          { h: "Capital", cells: ["Credit", "Credit", "Balance carried down"] },
          { h: "Income", cells: ["Credit", "Credit", "Closed to profit or loss"] }
        ]
      },
      terms: [
        { t: "General ledger", d: "The set of accounts (assets, liabilities, capital, income and expenses) from which the trial balance and financial statements are drawn; also called the nominal ledger." },
        { t: "Receivables ledger", d: "A ledger of personal accounts, one for each credit customer, showing what each owes." },
        { t: "Payables ledger", d: "A ledger of personal accounts, one for each credit supplier, showing what is owed to each." },
        { t: "Book of prime entry", d: "A book or list in which transactions of one kind are first recorded before being posted to the ledger." },
        { t: "Sales day book", d: "The book of prime entry for invoices sent to credit customers." },
        { t: "Purchases day book", d: "The book of prime entry for invoices received from credit suppliers." },
        { t: "Journal", d: "The book of prime entry for transactions no other book records, such as corrections and year-end adjustments." },
        { t: "Drawings", d: "Cash or goods the owner of an unincorporated business takes out for personal use; they reduce capital." }
      ],
      example: {
        scenario: "In one week Fenwick Garden Supplies sends a credit invoice to a customer, receives an invoice for compost bought on credit, banks a customer's payment, pays a window cleaner $15 from the till float, and buys a ride-on mower on credit from a dealer.",
        steps: [
          "Invoice sent to a credit customer: sales day book.",
          "Invoice received for compost (goods for resale) bought on credit: purchases day book.",
          "Customer's payment banked: cash book (receipts side).",
          "$15 paid from the float: petty cash book.",
          "Mower bought on credit is a non-current asset, not goods for resale: journal.",
          "At the end of the week the day book totals are posted to the general ledger, and each invoice to its personal account."
        ],
        answer: "Each document goes to the book of prime entry for its kind of transaction; the ledger is written up from those books, never straight from the documents."
      },
      traps: [
        { wrong: "The sales day book records all sales.", right: "It records credit sales only; cash sales go through the cash book." },
        { wrong: "The receivables ledger is a book of prime entry.", right: "It is a ledger of personal accounts, written up from the sales day book, sales returns day book and cash book." },
        { wrong: "Every individual invoice is posted to the sales account.", right: "The sales account takes the day book's total; individual invoices go to customers' personal accounts." },
        { wrong: "A credit balance on the bank account is an error.", right: "It means the account is overdrawn: the business owes the bank." },
        { wrong: "Income and expense accounts carry their balances into next year.", right: "They are closed to profit or loss at the year end and start the new year at nil." }
      ],
      check: {
        q: "In which book of prime entry is an invoice received from a supplier of goods bought on credit first recorded?",
        options: ["Purchases day book", "Sales day book", "Cash book"],
        answer: 0,
        why: "Invoices received for credit purchases are listed in the purchases day book, whose total is later posted to purchases and payables."
      }
    },
    c2b: {
      cap: "Journal entries",
      tldr: "Name the two (or more) accounts a transaction touches, decide whether each rises or falls, and debit and credit equal amounts.",
      icon: "arrows",
      points: [
        { h: "Every entry balances", t: "Each transaction is recorded with **total debits equal to total credits**. Most touch two accounts; a **compound** entry may debit or credit several, as long as the totals agree." },
        { h: "Four questions", t: "For each transaction ask: which **accounts** change; what **kind** each is (asset, liability, capital, income, expense); does each **rise or fall**; so which is the **debit** and which the **credit**?" },
        { h: "Sales and purchases", t: "Cash sale: **Dr Bank, Cr Sales**. Credit sale: **Dr Receivables, Cr Sales**. Goods for resale bought on credit: **Dr Purchases, Cr Payables**. The customer pays: **Dr Bank, Cr Receivables**. Pay the supplier: **Dr Payables, Cr Bank**." },
        { h: "Assets and finance", t: "Non-current asset bought: **Dr** the asset account (never purchases), **Cr Bank** or, on credit, **Cr Other payables**. Loan received: **Dr Bank, Cr Loan**. Expense paid: **Dr** the expense, **Cr Bank**." },
        { h: "The owner", t: "Capital paid in: **Dr Bank, Cr Capital**. Cash taken out: **Dr Drawings, Cr Bank**. Goods taken for personal use: **Dr Drawings, Cr Purchases**, **at cost**, as the goods were never sold." },
        { h: "Writing a journal", t: "A journal shows the **date**, the account **debited** with its amount first, the account **credited** below it, and a short **narrative** explaining the entry and its authority, so it can be checked later." },
        { h: "Posting to the ledger", t: "Each amount goes to its side of its account, **labelled with the other account's name**: the rent account shows 'Bank' on its debit side, and the bank account 'Rent' on its credit side." }
      ],
      visual: {
        kind: "flow", title: "From a narrative to the ledger",
        steps: [
          { h: "Read the narrative", t: "What happened, for how much, paid now or later?" },
          { h: "Name the accounts", t: "At least two; more for a part-paid purchase" },
          { h: "Type and direction", t: "Asset, liability, capital, income or expense; rising or falling" },
          { h: "Debit and credit", t: "Debit raises assets, expenses, drawings; credit raises the rest" },
          { h: "Post both sides", t: "Each entry labelled with the other account's name" }
        ]
      },
      terms: [
        { t: "Double entry", d: "Recording every transaction with equal debits and credits, so the accounting equation always holds." },
        { t: "Journal entry", d: "A written instruction naming the accounts to debit and credit, with amounts and a narrative." },
        { t: "Compound journal", d: "A journal entry with more than one debit or more than one credit." },
        { t: "Narrative", d: "The short explanation under a journal entry of what it records and why." },
        { t: "Other payables", d: "Amounts owed for things other than goods and services for resale, such as a non-current asset bought on credit." },
        { t: "Posting", d: "Copying an entry from a book of prime entry to the ledger accounts it names." }
      ],
      example: {
        scenario: "Imogen Barr starts a framing business. On 1 June she pays $8,000 of her savings into a business bank account; on 3 June she buys a cutting machine for $3,500, paying $1,000 now and owing the rest; on 5 June she sells frames for $900 on credit; on 9 June she takes $200 from the bank for herself.",
        steps: [
          "1 June: Dr Bank $8,000, Cr Capital $8,000 (asset up, capital up).",
          "3 June: Dr Machinery $3,500; Cr Bank $1,000; Cr Other payables $2,500 (compound: debits $3,500 = credits $3,500).",
          "5 June: Dr Receivables $900, Cr Sales $900 (asset up, income up).",
          "9 June: Dr Drawings $200, Cr Bank $200 (drawings up, asset down).",
          "Posting: bank shows debit 'Capital' $8,000, credits 'Machinery' $1,000 and 'Drawings' $200.",
          "Bank balance: $8,000 - $1,000 - $200 = $6,800 debit."
        ],
        answer: "Debits and credits agree on every date, and the bank account ends with a debit balance of $6,800."
      },
      traps: [
        { wrong: "Goods taken by the owner are a sale.", right: "Dr Drawings, Cr Purchases at cost: no sale took place." },
        { wrong: "A van bought on credit goes through purchases and trade payables.", right: "It is a non-current asset: Dr Motor vehicles, Cr Other payables." },
        { wrong: "Money received is always income.", right: "A loan or capital paid in is not income: credit the liability or capital." },
        { wrong: "The rent account's debit entry is labelled 'Rent'.", right: "Each entry carries the other account's name: 'Bank'." },
        { wrong: "A journal can have only one debit and one credit.", right: "A compound journal has several lines, with total debits equal to total credits." }
      ],
      check: {
        q: "A business pays its electricity bill of $420 by bank transfer. Which is the journal?",
        options: ["Dr Electricity $420, Cr Bank $420", "Dr Bank $420, Cr Electricity $420", "Dr Electricity $420, Cr Payables $420"],
        answer: 0,
        why: "An expense rises (debit) and the bank asset falls (credit). Nothing is owed, as the bill is paid at once."
      }
    },
    c2c: {
      cap: "Balancing off",
      tldr: "Balance c/d goes on the smaller side and comes down opposite; income and expenses are closed to profit or loss.",
      icon: "scale",
      points: [
        { h: "Why balance off", t: "At the end of a period each account is **balanced off** to find what it holds: what is owed, owned or earned. The balances feed the trial balance and then the financial statements." },
        { h: "The steps", t: "Add each side. Enter the **difference** on the side with the **smaller total** as **balance c/d** (carried down). Both sides now show the **same total**. Bring the balance down on the **opposite side** as **balance b/d**." },
        { h: "Reading the balance", t: "A **debit balance b/d** means debits exceeded credits: an asset, an expense or drawings. A **credit balance b/d** means credits exceeded debits: a liability, capital or income." },
        { h: "Position accounts", t: "Assets, liabilities and capital are **balanced off**; the balance b/d is the opening balance of the next period and goes into the opening trial balance." },
        { h: "Profit or loss accounts", t: "Income and expense accounts are **closed**: each balance moves to the **profit or loss account** (expense: Dr Profit or loss, Cr Expense; income: Dr Income, Cr Profit or loss), leaving nil." },
        { h: "Profit to capital", t: "The profit or loss account's balance is the **profit** (credit) or **loss** (debit). A sole trader moves it to **capital** (profit: Dr Profit or loss, Cr Capital; loss: Dr Capital, Cr Profit or loss); a company to **retained earnings**." },
        { h: "Drawings", t: "Drawings are not an expense: a sole trader closes them to **capital** (Dr Capital, Cr Drawings). Closing capital = opening capital + capital introduced + profit - drawings." }
      ],
      visual: {
        kind: "compare", title: "A receivables account balanced off",
        cols: ["Debit", "Credit"],
        rows: [
          { h: "Opening", cells: ["Balance b/d $2,000", "Bank $6,500"] },
          { h: "In the month", cells: ["Sales $7,000", "Sales returns $300"] },
          { h: "Closing", cells: ["(smaller side gets the difference)", "Balance c/d $2,200"] },
          { h: "Totals", cells: ["$9,000", "$9,000"] },
          { h: "Next month", cells: ["Balance b/d $2,200", "-"] }
        ]
      },
      terms: [
        { t: "Balance c/d", d: "Balance carried down: the difference entered on the smaller side so both sides total the same." },
        { t: "Balance b/d", d: "Balance brought down: the same amount entered on the opposite side to open the next period." },
        { t: "Debit balance", d: "The result when an account's debits exceed its credits." },
        { t: "Credit balance", d: "The result when an account's credits exceed its debits." },
        { t: "Profit or loss account", d: "The ledger account to which income and expense balances are closed at the year end; its balance is the profit or loss." },
        { t: "Closing entry", d: "A journal that moves a balance out of an account at the year end, leaving it at nil." }
      ],
      example: {
        scenario: "Hollis Print's trade receivables account for the year shows a debit balance b/d of $4,000, credit sales of $31,000, cash received from customers of $28,500 and sales returns of $700. Its sales account shows a credit balance of $45,000 (cash and credit sales).",
        steps: [
          "Debit side: $4,000 + $31,000 = $35,000.",
          "Credit side: $28,500 + $700 = $29,200.",
          "Credit side is smaller: balance c/d = $35,000 - $29,200 = $5,800, entered on the credit side.",
          "Both sides now total $35,000; the balance b/d of $5,800 opens the next year on the debit side.",
          "Sales is income, so it is closed: Dr Sales $45,000, Cr Profit or loss $45,000.",
          "The sales account now has a nil balance and starts next year empty."
        ],
        answer: "Receivables carries a debit balance of $5,800 into next year; sales of $45,000 go to the profit or loss account."
      },
      traps: [
        { wrong: "The balance c/d goes on the larger side.", right: "It goes on the smaller side, so both sides reach the same total." },
        { wrong: "The balance b/d sits on the same side as the balance c/d.", right: "It is brought down on the opposite side." },
        { wrong: "Expense accounts are balanced off and carried into next year.", right: "They are closed to the profit or loss account and restart at nil." },
        { wrong: "Drawings are closed to profit or loss.", right: "They are not an expense: they are closed to capital." },
        { wrong: "A company moves its profit to share capital.", right: "Profit goes to retained earnings." }
      ],
      check: {
        q: "An account's debits total $5,000 and its credits total $3,200. What is its balance?",
        options: ["$1,800 debit", "$1,800 credit", "$8,200 debit"],
        answer: 0,
        why: "Debits exceed credits by $1,800, so the account has a debit balance: $1,800 c/d on the credit side, brought down on the debit side."
      }
    }
  },
  questions: [
    // c2a: kinds of ledger account and books of prime entry
    {
      id: "c2a-01", o: "c2a", type: "match", marks: 2, diff: 1,
      stem: "Which balance would each of these general ledger accounts normally have?",
      rows: ["Rent expense", "Loan from the bank", "Drawings", "Sales revenue"],
      cols: ["Debit balance", "Credit balance"],
      answer: [0, 1, 0, 1],
      why: "Expenses and drawings are increased by debits and normally show debit balances. A loan is a liability and sales are income: both are increased by credits and normally show credit balances.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2a-02", o: "c2a", type: "mc", marks: 2, diff: 1,
      stem: "Ravensby Tiles sends a credit note to a customer who returned faulty tiles bought on credit. In which book of prime entry is the credit note first recorded?",
      options: ["Sales day book", "Purchase returns day book", "Sales returns day book", "Cash book"],
      answer: 2,
      wrong: { 0: "The sales day book lists invoices sent for credit sales, not credit notes sent for returns.", 1: "This book records credit notes received from suppliers, when the business returns goods it bought.", 3: "No money moves: the customer's debt is reduced, so the cash book is not used." },
      why: "Credit notes sent to customers for goods they return are first listed in the sales returns day book, then posted to sales returns and to the customer's account.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2a-03", o: "c2a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following transactions would be recorded first in the journal?",
      options: [
        "A delivery van bought on credit from a garage",
        "An invoice sent to a customer for goods sold on credit",
        "Correcting an amount posted to the wrong expense account",
        "A bank transfer paid to a supplier of goods",
        "Postage stamps bought with notes from the float"
      ],
      answer: [0, 2],
      wrong: { 1: "Invoices for credit sales are first recorded in the sales day book.", 3: "Payments through the bank are first recorded in the cash book.", 4: "Small payments in notes and coins go in the petty cash book." },
      why: "The journal records transactions no other book of prime entry covers, such as non-current assets bought on credit and corrections of errors.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2a-04", o: "c2a", type: "match", marks: 2, diff: 1,
      stem: "In which financial statement does the year-end balance of each of these accounts appear?",
      rows: ["Trade payables", "Electricity expense", "Machinery", "Commission received"],
      cols: ["Statement of financial position", "Statement of profit or loss"],
      answer: [0, 1, 0, 1],
      why: "Liabilities and assets (payables, machinery) belong in the statement of financial position. Expenses and income (electricity, commission received) belong in the statement of profit or loss.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2a-05", o: "c2a", type: "mc", marks: 2, diff: 1,
      stem: "At the year end, balances on income and expense accounts are ________, while balances on asset and liability accounts are ________. Which words correctly complete this sentence?",
      options: [
        "carried down; transferred to profit or loss",
        "transferred to profit or loss; carried down",
        "carried down; carried down",
        "transferred to capital; transferred to profit or loss"
      ],
      answer: 1,
      wrong: { 0: "This swaps the two: income and expenses belong to one year, while assets and liabilities continue.", 2: "Income and expense accounts measure one year's profit, so they start each year at nil.", 3: "Income and expenses go to the profit or loss account, and assets and liabilities are never closed to profit or loss." },
      why: "Income and expenses are closed to the profit or loss account so each year's profit is measured afresh; assets and liabilities still exist, so their balances are carried down.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2a-06", o: "c2a", type: "mc", marks: 2, diff: 2,
      stem: "The sales day book of Corrie Crafts totals $14,600 for May. How is this total posted to the general ledger?",
      options: [
        "Dr Sales $14,600, Cr Receivables $14,600",
        "Dr Bank $14,600, Cr Sales $14,600",
        "Dr Receivables $14,600, Cr Inventory $14,600",
        "Dr Receivables $14,600, Cr Sales $14,600"
      ],
      answer: 3,
      wrong: { 0: "Debit and credit are swapped: credit sales increase receivables (an asset, debit) and sales (income, credit).", 1: "The sales day book lists credit sales, so no cash has been received yet.", 2: "Sales are credited to the sales account; the inventory account is not used for each sale." },
      why: "The sales day book lists invoices for credit sales. Its total increases what customers owe (Dr Receivables) and income (Cr Sales).",
      rev: ["solve", "fact"]
    },
    {
      id: "c2a-07", o: "c2a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about books of prime entry. 1: Every book of prime entry is itself part of the double-entry system. 2: The total of a day book for the period, not each line, is posted to the general ledger. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Day books are lists from which the double entry is made; they are not themselves ledger accounts.", 2: "Statement 1 is false: only the cash book (and sometimes petty cash) may be kept as part of the double entry.", 3: "Statement 2 is true: individual lines go to personal accounts, the period total to the general ledger." },
      why: "Day books are memorandum lists, not ledger accounts, so statement 1 is false; only the cash book, and sometimes the petty cash book, may also serve as ledger accounts. Statement 2 is true: the general ledger takes each period total, and each line goes to a personal account.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2a-08", o: "c2a", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about accounting records true or false?",
      rows: [
        "The receivables ledger holds an account for each credit customer.",
        "The petty cash book records payments made by bank transfer.",
        "The sales day book records cash sales made in the shop.",
        "An invoice for goods bought on credit is first recorded in the purchases day book."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "Personal accounts for customers form the receivables ledger, and credit purchase invoices start in the purchases day book. Petty cash records small payments in notes and coins, and cash sales go through the cash book, not the sales day book.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2a-09", o: "c2a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a book of prime entry?",
      options: ["Petty cash book", "Journal", "Purchase returns day book", "Receivables ledger"],
      answer: 3,
      wrong: { 0: "Small cash payments are first recorded in the petty cash book, so it is a book of prime entry.", 1: "The journal is the book of prime entry for transactions no other book records.", 2: "Credit notes received from suppliers are first recorded here." },
      why: "The receivables ledger holds customers' personal accounts. It is written up from books of prime entry (sales day book, sales returns day book, cash book); nothing is recorded in it first.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2a-10", o: "c2a", type: "mc", marks: 2, diff: 1,
      stem: "An increase in which of the following accounts is recorded as a credit?",
      options: ["Inventory", "Capital", "Drawings", "Wages expense"],
      answer: 1,
      wrong: { 0: "Inventory is an asset: an increase is a debit.", 2: "Drawings reduce capital, so an increase in drawings is a debit.", 3: "Wages are an expense: an increase is a debit." },
      why: "Capital is what the business owes its owner, so like liabilities and income it is increased by a credit.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2a-11", o: "c2a", type: "num", marks: 2, diff: 2,
      stem: "Lowther Joinery dealt with the documents below in one week. What is the total of its sales day book for the week? Give your answer to the nearest $.",
      table: { caption: "Lowther Joinery: documents for the week", head: ["Document", "$"], rows: [["Invoice sent to Brack Homes for doors sold on credit", "2,450"], ["Till receipt for a cash sale of shelving", "380"], ["Invoice sent to Pell Builders for windows sold on credit", "3,900"], ["Credit note sent to Brack Homes for a returned door", "310"], ["Invoice received from a timber supplier", "1,700"]] },
      answer: { value: 6350, dp: 0, unit: "$" },
      steps: [
        "The sales day book lists only invoices sent for credit sales.",
        "Credit sales invoices: $2,450 + $3,900 = $6,350.",
        "The cash sale ($380) goes in the cash book, the credit note ($310) in the sales returns day book, and the supplier's invoice ($1,700) in the purchases day book."
      ],
      why: "Each book of prime entry holds one kind of document. The sales day book takes invoices sent to credit customers only.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2a-12", o: "c2a", type: "mc", marks: 2, diff: 1,
      stem: "Each invoice listed in a sales day book is posted individually to which account?",
      options: [
        "The customer's account in the receivables ledger",
        "The sales account in the general ledger",
        "The supplier's account in the payables ledger",
        "The bank account in the cash book"
      ],
      answer: 0,
      wrong: { 1: "The sales account takes only the day book's total for the period, not each invoice.", 2: "The payables ledger holds suppliers' accounts; a sales invoice concerns a customer.", 3: "A credit sale brings no money in yet, so nothing is posted to the bank." },
      why: "Each invoice is posted to the customer's personal account, so the business knows what each customer owes; the general ledger takes the total.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2a-13", o: "c2a", type: "match", marks: 2, diff: 2,
      stem: "Mossgate Stationers uses the books of prime entry below. In which is each item first recorded?",
      rows: [
        "An invoice received for paper bought on credit for resale",
        "A bank transfer received from a credit customer",
        "Moving an amount posted to the wrong expense account",
        "An invoice sent to a school for pens sold on credit"
      ],
      cols: ["Sales day book", "Purchases day book", "Cash book", "Journal"],
      answer: [1, 2, 3, 0],
      why: "Credit purchase invoices start in the purchases day book and credit sales invoices in the sales day book. Money through the bank goes in the cash book. Corrections have no other book, so they go in the journal.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2a-14", o: "c2a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following accounts would normally have a credit balance?",
      options: ["Trade receivables", "Bank account that is overdrawn", "Drawings", "Motor expenses"],
      answer: 1,
      wrong: { 0: "Receivables are an asset, so they normally show a debit balance.", 2: "Drawings reduce capital and normally show a debit balance.", 3: "Expenses normally show a debit balance." },
      why: "When a bank account is overdrawn, more has been paid out than paid in: the business owes the bank, a liability, so the account shows a credit balance.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2a-15", o: "c2a", type: "mc", marks: 2, diff: 2,
      stem: "The purchases day book of Tarnbrook Fabrics totals $18,400 for March. Which entry posts this total to the general ledger?",
      options: [
        "Dr Payables $18,400, Cr Purchases $18,400",
        "Dr Purchases $18,400, Cr Bank $18,400",
        "Dr Purchases $18,400, Cr Payables $18,400",
        "Dr Inventory $18,400, Cr Bank $18,400"
      ],
      answer: 2,
      wrong: { 0: "Debit and credit are swapped: purchases (an expense) rise with a debit and payables (a liability) with a credit.", 1: "The purchases day book lists credit purchases, so nothing has been paid yet.", 3: "Goods for resale are debited to purchases, and nothing has been paid yet." },
      why: "The purchases day book lists invoices for goods bought on credit. Its total increases purchases (Dr) and what is owed to suppliers (Cr Payables).",
      rev: ["solve", "fact"]
    },

    // c2b: journal entries from narrative, posting to the ledger
    {
      id: "c2b-01", o: "c2b", type: "mc", marks: 2, diff: 1,
      stem: "Pemberton Supplies sells goods for $2,600 to a customer, who will pay next month. Which journal records the sale?",
      options: [
        "Dr Sales $2,600, Cr Receivables $2,600",
        "Dr Receivables $2,600, Cr Sales $2,600",
        "Dr Bank $2,600, Cr Sales $2,600",
        "Dr Receivables $2,600, Cr Inventory $2,600"
      ],
      answer: 1,
      wrong: { 0: "Debit and credit are swapped: the receivable (an asset) rises with a debit and sales (income) with a credit.", 2: "This records a cash sale, but the customer has not paid yet.", 3: "The sale is income, credited to sales, not to inventory." },
      why: "A credit sale creates an asset, the amount the customer owes (Dr Receivables), and income (Cr Sales).",
      rev: ["solve", "fact"]
    },
    {
      id: "c2b-02", o: "c2b", type: "match", marks: 2, diff: 1,
      stem: "Thornbury Bakes buys a new oven for $3,000 for use in its bakery, paying at once by bank transfer. How is each account affected?",
      rows: ["Ovens (non-current assets)", "Bank", "Purchases", "Payables"],
      cols: ["Debit", "Credit", "No entry"],
      answer: [0, 1, 2, 2],
      why: "The oven is a non-current asset, so its account is debited; paying by bank transfer reduces the bank asset, a credit. It is not goods for resale, so purchases is not used, and nothing is owed.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2b-03", o: "c2b", type: "num", marks: 2, diff: 2,
      stem: "Lyndhurst Cycles had the transactions below in May. What is the total of the debit entries to its bank account for May? Give your answer to the nearest $.",
      table: { caption: "Lyndhurst Cycles: May", head: ["Transaction", "$"], rows: [["Cash sales paid into the bank", "4,200"], ["Received from credit customers by bank transfer", "3,100"], ["Paid to suppliers by bank transfer", "2,500"], ["Owner paid extra capital into the bank", "5,000"], ["Bikes sold on credit", "1,800"], ["Bank loan received", "6,000"]] },
      answer: { value: 18300, dp: 0, unit: "$" },
      steps: [
        "Money into the bank is a debit to the bank account: cash sales $4,200, receipts from customers $3,100, capital $5,000, loan $6,000.",
        "Payments to suppliers ($2,500) are credits to the bank; credit sales ($1,800) do not touch the bank.",
        "Total debits = $4,200 + $3,100 + $5,000 + $6,000 = $18,300."
      ],
      why: "Every receipt into the bank, whether income, a customer's payment, capital or a loan, is a debit to the bank asset. Payments are credits, and credit sales are posted to receivables.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2b-04", o: "c2b", type: "mc", marks: 2, diff: 2,
      stem: "Nadia Okafor runs a gift shop. She takes home goods that cost the shop $300 and normally sell for $500. Which journal records this?",
      options: [
        "Dr Drawings $500, Cr Sales $500",
        "Dr Purchases $300, Cr Drawings $300",
        "Dr Drawings $300, Cr Bank $300",
        "Dr Drawings $300, Cr Purchases $300"
      ],
      answer: 3,
      wrong: { 0: "No sale took place, so sales are not credited, and the goods are taken at cost, not selling price.", 1: "Debit and credit are swapped: drawings rise with a debit.", 2: "No money left the bank; the shop gave up goods, not cash." },
      why: "Goods taken by the owner increase drawings (Dr) and reduce the cost of goods bought for resale (Cr Purchases), at cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2b-05", o: "c2b", type: "mc", marks: 2, diff: 2,
      stem: "Kestrel Couriers buys a delivery van for $24,000 from a garage, to be paid for in 60 days. Which journal records the purchase?",
      options: [
        "Dr Motor vehicles $24,000, Cr Other payables $24,000",
        "Dr Motor expenses $24,000, Cr Other payables $24,000",
        "Dr Purchases $24,000, Cr Trade payables $24,000",
        "Dr Other payables $24,000, Cr Motor vehicles $24,000"
      ],
      answer: 0,
      wrong: { 1: "The van will be used for years, so it is a non-current asset, not an expense of this period.", 2: "Purchases and trade payables are for goods bought for resale; Kestrel will use the van, not sell it.", 3: "Debit and credit are swapped: the asset rises with a debit and the liability with a credit." },
      why: "A van for use in the business is a non-current asset (Dr Motor vehicles); bought on credit, it creates a liability that is not a trade payable (Cr Other payables).",
      rev: ["solve", "fact"]
    },
    {
      id: "c2b-06", o: "c2b", type: "match", marks: 2, diff: 1,
      stem: "Granby Dental borrows $20,000 from its bank, which pays the money into Granby's bank account. How is each account affected?",
      rows: ["Bank", "Bank loan", "Capital", "Interest expense"],
      cols: ["Debit", "Credit", "No entry"],
      answer: [0, 1, 2, 2],
      why: "Cash at bank (an asset) rises: debit. The loan is a liability that rises: credit. A loan is not capital from the owner, and no interest has yet been charged.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2b-07", o: "c2b", type: "num", marks: 2, diff: 2,
      stem: "In a 13-week quarter the owner of Ashdown Deli took $200 in cash from the business each week. She also took home goods that cost the deli $650 and would have sold for $900. What total is debited to drawings for the quarter? Give your answer to the nearest $.",
      answer: { value: 3250, dp: 0, unit: "$" },
      steps: [
        "Cash drawings: 13 x $200 = $2,600.",
        "Goods taken are recorded at cost: $650 (not the $900 selling price).",
        "Total drawings = $2,600 + $650 = $3,250."
      ],
      why: "Both cash and goods taken for personal use are drawings. Goods are recorded at cost (Dr Drawings, Cr Purchases), as no sale took place.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2b-08", o: "c2b", type: "mc", marks: 2, diff: 1,
      stem: "Why is each entry in the journal followed by a narrative?",
      options: [
        "To give the totals posted from the day books",
        "To show the balance on each account after posting",
        "To explain what the entry records and on whose authority",
        "To show which side of each account is the larger"
      ],
      answer: 2,
      wrong: { 0: "Day book totals are posted from the day books themselves, without a narrative.", 1: "Balances are found by balancing off the ledger accounts, not from the journal.", 3: "The narrative explains the entry; balances and their sides come from the ledger." },
      why: "Journal entries are often unusual (corrections, adjustments), so a narrative explains the transaction and its authority, leaving a trail anyone checking can follow.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2b-09", o: "c2b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following transactions are recorded with a debit to the bank account?",
      options: [
        "A credit customer pays what it owes by bank transfer",
        "The owner pays more capital into the business account",
        "Rent for the shop is paid by standing order",
        "Goods for resale are bought and paid for by debit card",
        "Goods are sold to a customer on 30 days' credit"
      ],
      answer: [0, 1],
      wrong: { 2: "Paying rent reduces the bank asset: a credit to the bank.", 3: "Paying for goods reduces the bank asset: a credit to the bank.", 4: "A credit sale is Dr Receivables, Cr Sales; no money comes in yet." },
      why: "Money received into the bank increases an asset, so it is debited to the bank account, whatever the source.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2b-10", o: "c2b", type: "mc", marks: 2, diff: 2,
      stem: "The journal 'Dr Rent $1,500, Cr Bank $1,500' is posted to the ledger. Which entry appears in the rent account?",
      options: [
        "Debit side: Rent $1,500",
        "Credit side: Bank $1,500",
        "Debit side: Bank $1,500",
        "Credit side: Rent $1,500"
      ],
      answer: 2,
      wrong: { 0: "Each ledger entry is labelled with the other account's name, so the rent account shows 'Bank'.", 1: "Rent is debited in the journal, so the entry goes on the debit side.", 3: "This is the entry in the bank account (credit side, labelled 'Rent'), not the one in the rent account." },
      why: "Rent is debited, so the entry goes on the debit side of the rent account, labelled with the account that takes the other half of the entry: Bank.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2b-11", o: "c2b", type: "mc", marks: 2, diff: 1,
      stem: "Selwood Flooring pays a supplier $4,000 by bank transfer to settle an invoice recorded last month. Which journal records the payment?",
      options: [
        "Dr Bank $4,000, Cr Payables $4,000",
        "Dr Purchases $4,000, Cr Bank $4,000",
        "Dr Payables $4,000, Cr Purchases $4,000",
        "Dr Payables $4,000, Cr Bank $4,000"
      ],
      answer: 3,
      wrong: { 0: "Debit and credit are swapped: the payment reduces both the liability and the bank asset.", 1: "The purchase was recorded last month; debiting purchases again would count it twice.", 2: "Purchases do not fall when a supplier is paid; the bank does." },
      why: "Paying a supplier reduces the liability (Dr Payables) and the bank asset (Cr Bank). The purchase itself was recorded when the invoice arrived.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2b-12", o: "c2b", type: "num", marks: 2, diff: 2,
      stem: "Hartwell Hardware's transactions for June are shown below. What total is credited to its sales account for June? Give your answer to the nearest $.",
      table: { caption: "Hartwell Hardware: June", head: ["Transaction", "$"], rows: [["Cash sales banked", "3,400"], ["Goods sold on credit", "7,900"], ["Received from credit customers", "5,200"], ["Goods bought on credit for resale", "6,100"], ["Owner took goods for personal use, at cost", "250"]] },
      answer: { value: 11300, dp: 0, unit: "$" },
      steps: [
        "Sales are credited whether paid at once or on credit: $3,400 + $7,900 = $11,300.",
        "Receipts from credit customers ($5,200) are credited to receivables, not sales: the sale was recorded earlier.",
        "Purchases ($6,100) and goods taken by the owner ($250, Cr Purchases) do not touch sales."
      ],
      why: "Income is recorded when goods are sold, so cash and credit sales are both credited to sales. A later receipt only clears the receivable.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2b-13", o: "c2b", type: "match", marks: 2, diff: 2,
      stem: "The owner of Brightwater Florist, a sole trader, pays her own home gas bill of $250 from the business bank account. How is each account affected?",
      rows: ["Drawings", "Bank", "Heat and light expense", "Capital"],
      cols: ["Debit", "Credit", "No entry"],
      answer: [0, 1, 2, 2],
      why: "A personal bill paid with business money is drawings (Dr Drawings, Cr Bank). It is not a business expense, and drawings are kept in their own account until closed to capital at the year end.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2b-14", o: "c2b", type: "mc", marks: 2, diff: 1,
      stem: "Consider these two statements about double entry. 1: Every transaction is recorded with total debits equal to total credits. 2: One journal entry may debit or credit more than one account. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also true: a compound journal has several lines.", 1: "Statement 1 is also true: it is the rule that keeps the accounting equation in balance.", 3: "Both describe double entry correctly." },
      why: "Double entry always records equal debits and credits; a compound journal spreads them over several accounts, as long as the totals agree.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2b-15", o: "c2b", type: "mc", marks: 2, diff: 3,
      stem: "Quarry Lane Printers buys a guillotine for $9,000. It pays $2,000 by bank transfer and will pay the remainder in three months. Which journal records the purchase?",
      options: [
        "Dr Machinery $9,000; Cr Bank $9,000",
        "Dr Machinery $9,000; Cr Bank $7,000; Cr Other payables $2,000",
        "Dr Machinery $2,000; Cr Bank $2,000",
        "Dr Machinery $9,000; Cr Bank $2,000; Cr Other payables $7,000"
      ],
      answer: 3,
      wrong: { 0: "Only $2,000 has been paid; the other $7,000 is still owed.", 1: "The amounts are swapped: $2,000 left the bank and $7,000 is owed.", 2: "The machine costs $9,000 whether or not it is fully paid for, and the amount owed is left out." },
      why: "The asset is recorded at its full cost. The credits split between what was paid (Cr Bank $2,000) and what is owed (Cr Other payables $7,000); debits and credits both total $9,000.",
      rev: ["solve", "fact"]
    },

    // c2c: balancing off and closing accounts
    {
      id: "c2c-01", o: "c2c", type: "num", marks: 2, diff: 1,
      stem: "The trade receivables account of Dunmere Ceramics for March is shown below. What is the balance carried down at 31 March? Give your answer to the nearest $.",
      table: { caption: "Trade receivables account: March", head: ["Debit", "$", "Credit", "$"], rows: [["1 March: Balance b/d", "3,600", "Bank", "10,900"], ["Sales", "12,400", "Sales returns", "300"]] },
      answer: { value: 4800, dp: 0, unit: "$" },
      steps: [
        "Debit side: $3,600 + $12,400 = $16,000.",
        "Credit side: $10,900 + $300 = $11,200.",
        "Balance c/d (entered on the smaller, credit side) = $16,000 - $11,200 = $4,800.",
        "It is brought down on 1 April as a debit balance of $4,800."
      ],
      why: "The balance c/d is the difference between the two sides, entered on the smaller side so both total $16,000. Customers owe $4,800, a debit balance.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2c-02", o: "c2c", type: "mc", marks: 2, diff: 2,
      stem: "The bank loan account of Ferrby Logistics for the year is shown below. What is the balance brought down at the start of the next year?",
      table: { caption: "Bank loan account: year", head: ["Debit", "$", "Credit", "$"], rows: [["Bank (repayments)", "4,800", "Balance b/d", "15,000"], ["", "", "Bank (new loan)", "5,000"]] },
      options: ["$15,200 debit", "$10,200 credit", "$15,200 credit", "$24,800 credit"],
      answer: 2,
      wrong: { 0: "Credits exceed debits, so the balance is a credit: the loan is a liability.", 1: "This leaves out the new loan of $5,000 received in the year.", 3: "This adds the repayments instead of deducting them." },
      why: "Credits $15,000 + $5,000 = $20,000; debits $4,800. The balance c/d of $15,200 is entered on the debit side and brought down as a credit balance: $15,200 is still owed.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2c-03", o: "c2c", type: "mc", marks: 2, diff: 1,
      stem: "When an account is balanced off, the balance c/d is entered on the side with the ________ total, and the balance b/d on the ________ side at the start of the next period. Which words correctly complete this sentence?",
      options: ["larger; same", "smaller; same", "larger; opposite", "smaller; opposite"],
      answer: 3,
      wrong: { 0: "Adding the difference to the larger side would widen the gap rather than close it, and b/d goes opposite c/d.", 1: "The side is right, but the balance b/d is brought down on the opposite side.", 2: "The balance c/d makes the smaller side equal to the larger, so it goes on the smaller side." },
      why: "The difference is added to the smaller side so both sides total the same; it is then brought down on the opposite side, the side where the balance really lies.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2c-04", o: "c2c", type: "match", marks: 2, diff: 1,
      stem: "What happens to the balance on each of these accounts at the year end?",
      rows: ["Rent expense", "Sales revenue", "Trade receivables", "Bank loan"],
      cols: ["Balance carried down", "Closed to profit or loss"],
      answer: [1, 1, 0, 0],
      why: "Income and expense accounts measure one year's profit, so they are closed to the profit or loss account. Assets and liabilities still exist at the year end, so their balances are carried down.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2c-05", o: "c2c", type: "mc", marks: 2, diff: 1,
      stem: "At the year end, the electricity account of Pinfold Laundry has a debit balance of $2,300. Which journal closes it?",
      options: [
        "Dr Profit or loss $2,300, Cr Electricity $2,300",
        "Dr Electricity $2,300, Cr Profit or loss $2,300",
        "Dr Capital $2,300, Cr Electricity $2,300",
        "Dr Electricity $2,300, Cr Bank $2,300"
      ],
      answer: 0,
      wrong: { 1: "Debit and credit are swapped: this would double the expense instead of clearing it.", 2: "Expenses are closed to the profit or loss account, not directly to capital.", 3: "The bills have already been paid; this records another payment." },
      why: "A credit of $2,300 clears the debit balance, and the expense is debited to the profit or loss account, where it reduces profit.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2c-06", o: "c2c", type: "mc", marks: 2, diff: 2,
      stem: "At the year end, the drawings account of Owen Pryce, a sole trader, has a debit balance of $14,000. Which journal closes it?",
      options: [
        "Dr Profit or loss $14,000, Cr Drawings $14,000",
        "Dr Drawings $14,000, Cr Capital $14,000",
        "Dr Capital $14,000, Cr Drawings $14,000",
        "Dr Capital $14,000, Cr Bank $14,000"
      ],
      answer: 2,
      wrong: { 0: "Drawings are not an expense of the business, so they do not reduce profit.", 1: "Debit and credit are swapped: this would increase capital.", 3: "The cash was taken when the drawings were made; this records a second payment." },
      why: "Drawings reduce what the business owes its owner, so they are closed to capital: Dr Capital, Cr Drawings, leaving drawings at nil.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2c-07", o: "c2c", type: "num", marks: 2, diff: 2,
      stem: "The figures for Corinne Vale, a sole trader, for the year are shown below. What is the balance on her capital account at the year end? Give your answer to the nearest $.",
      table: { caption: "Corinne Vale: year", head: ["Item", "$"], rows: [["Capital at the start of the year", "40,000"], ["Extra capital paid in during the year", "5,000"], ["Profit for the year", "18,500"], ["Drawings", "12,000"]] },
      answer: { value: 51500, dp: 0, unit: "$" },
      steps: [
        "Credits to capital: opening $40,000 + capital introduced $5,000 + profit $18,500 = $63,500.",
        "Debit to capital: drawings $12,000.",
        "Closing capital = $63,500 - $12,000 = $51,500 (a credit balance)."
      ],
      why: "Profit (Dr Profit or loss, Cr Capital) and new capital increase capital; drawings are closed to it (Dr Capital, Cr Drawings) and reduce it.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2c-08", o: "c2c", type: "mc", marks: 2, diff: 2,
      stem: "The bank account of Selby Bakery for July is shown below. What is the balance at 31 July?",
      table: { caption: "Bank account: July", head: ["Debit", "$", "Credit", "$"], rows: [["1 July: Balance b/d", "1,200", "Purchases", "6,350"], ["Sales", "5,100", "Wages", "2,800"], ["Receivables", "3,300", "Rent", "800"]] },
      options: ["$350 debit", "$350 credit", "$2,750 credit", "$19,550 debit"],
      answer: 1,
      wrong: { 0: "Credits exceed debits, so the balance is a credit: the account is overdrawn.", 2: "This treats the opening debit balance of $1,200 as a payment instead of money already held.", 3: "This adds both sides together instead of finding the difference." },
      why: "Debits $1,200 + $5,100 + $3,300 = $9,600; credits $6,350 + $2,800 + $800 = $9,950. Credits exceed debits by $350, so the account is overdrawn: a credit balance.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2c-09", o: "c2c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about balancing off ledger accounts are correct?",
      options: [
        "Once balanced, both sides of an account show the same total",
        "The balance c/d is always entered on the credit side",
        "A debit balance b/d on an asset account shows the asset held at the start of the period",
        "Income accounts are balanced off and carried into the next year",
        "A credit balance on a trade receivables account is the normal result"
      ],
      answer: [0, 2],
      wrong: { 1: "It goes on whichever side has the smaller total, which may be either.", 3: "Income accounts are closed to the profit or loss account and restart at nil.", 4: "Receivables are an asset and normally show a debit balance; a credit balance means customers have overpaid." },
      why: "The balance c/d makes both sides equal; brought down on the opposite side, it is the opening balance: a debit for an asset held.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2c-10", o: "c2c", type: "num", marks: 2, diff: 2,
      stem: "Before the closing entries, the ledger of Tamsin Reed, a sole trader, shows the balances below. What profit is transferred from the profit or loss account to her capital account? Give your answer to the nearest $.",
      table: { caption: "Tamsin Reed: balances before closing", head: ["Account", "Balance $", "Side"], rows: [["Sales", "64,000", "Credit"], ["Commission received", "1,500", "Credit"], ["Cost of sales", "38,200", "Debit"], ["Wages", "11,600", "Debit"], ["Rent", "6,000", "Debit"], ["Drawings", "7,000", "Debit"], ["Trade receivables", "4,200", "Debit"]] },
      answer: { value: 9700, dp: 0, unit: "$" },
      steps: [
        "Income closed to profit or loss: $64,000 + $1,500 = $65,500.",
        "Expenses closed to profit or loss: $38,200 + $11,600 + $6,000 = $55,800.",
        "Profit = $65,500 - $55,800 = $9,700 (a credit balance, moved by Dr Profit or loss, Cr Capital).",
        "Drawings are closed to capital and receivables are carried down, so neither affects profit."
      ],
      why: "Only income and expense accounts are closed to the profit or loss account; its balance is the profit. Drawings go to capital and assets are carried down.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2c-11", o: "c2c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about year-end closing true or false?",
      rows: [
        "After it is closed, an expense account has a nil balance.",
        "The bank balance b/d on the first day of the new year equals the balance c/d on the last day of the old one.",
        "Drawings are closed to the profit or loss account.",
        "A non-current asset account is closed to profit or loss at the year end."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Closing moves an expense's whole balance to profit or loss, and the balance c/d is brought down unchanged. Drawings are closed to capital, not profit or loss, and asset balances are carried down.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2c-12", o: "c2c", type: "mc", marks: 2, diff: 2,
      stem: "The profit or loss account of Halden Lighting Ltd, a company, shows a credit balance of $86,000 after all income and expenses have been closed to it. Which journal transfers this balance?",
      options: [
        "Dr Profit or loss $86,000, Cr Retained earnings $86,000",
        "Dr Retained earnings $86,000, Cr Profit or loss $86,000",
        "Dr Profit or loss $86,000, Cr Share capital $86,000",
        "Dr Profit or loss $86,000, Cr Capital $86,000"
      ],
      answer: 0,
      wrong: { 1: "Debit and credit are swapped: this would treat the profit as a loss.", 2: "Share capital changes only when shares are issued; profit is not share capital.", 3: "A capital account is a sole trader's; a company keeps its profits in retained earnings." },
      why: "A credit balance on the profit or loss account is a profit. A company adds it to equity as retained earnings, leaving the profit or loss account at nil.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2c-13", o: "c2c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about year-end closing. 1: After the closing entries, only statement of financial position accounts still have balances. 2: The year-end balances of income accounts are carried down as next year's opening balances. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: income accounts are closed to profit or loss and start next year at nil.", 2: "Statement 2 is false, so both cannot be correct.", 3: "Statement 1 is true: income, expense and drawings accounts are all at nil after closing." },
      why: "Closing empties the income, expense and drawings accounts, so only assets, liabilities and capital (or equity) keep balances, which are brought down into the next year.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2c-14", o: "c2c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following accounts of a sole trader is NOT closed to the profit or loss account at the year end?",
      options: ["Drawings", "Wages", "Interest received", "Telephone"],
      answer: 0,
      wrong: { 1: "Wages are an expense, so they are closed to profit or loss.", 2: "Interest received is income, so it is closed to profit or loss.", 3: "Telephone is an expense, so it is closed to profit or loss." },
      why: "Drawings are withdrawals by the owner, not an expense of the business, so they are closed to capital (Dr Capital, Cr Drawings).",
      rev: ["solve", "fact"]
    },
    {
      id: "c2c-15", o: "c2c", type: "num", marks: 2, diff: 2,
      stem: "The trade payables account of Wexcombe Joinery for the year is shown below. What is the size of the balance carried down at the year end? Give your answer to the nearest $.",
      table: { caption: "Trade payables account: year", head: ["Debit", "$", "Credit", "$"], rows: [["Bank", "19,650", "Balance b/d", "5,800"], ["Purchase returns", "450", "Purchases", "21,300"]] },
      answer: { value: 7000, dp: 0, unit: "$" },
      steps: [
        "Credit side: $5,800 + $21,300 = $27,100.",
        "Debit side: $19,650 + $450 = $20,100.",
        "Balance c/d (entered on the smaller, debit side) = $27,100 - $20,100 = $7,000.",
        "It is brought down as a credit balance: $7,000 is owed to suppliers."
      ],
      why: "Credits exceed debits, so the difference of $7,000 is carried down on the debit side and brought down as a credit balance, the liability to suppliers.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2c-16", o: "c2c", type: "match", marks: 2, diff: 3,
      stem: "After closing all income and expense accounts, the profit or loss account of Jasper Lund, a sole trader, has a debit balance of $3,400. How is each account affected by the entry that transfers it?",
      rows: ["Capital", "Profit or loss account", "Drawings", "Retained earnings"],
      cols: ["Debit", "Credit", "No entry"],
      answer: [0, 1, 2, 2],
      why: "A debit balance on the profit or loss account is a loss, which reduces the owner's capital: Dr Capital, Cr Profit or loss $3,400. Drawings are closed separately, and a sole trader has no retained earnings account.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2b-16", o: "c2b", type: "mc", marks: 2, diff: 2,
      stem: "Moira Penhale's courier business, which is not registered for sales tax, buys a delivery van from Calder Motors for $18,000. She pays $5,000 by bank transfer on delivery and agrees to pay the rest in three months' time. The van will be used in the business for about five years. Which journal records the purchase of the van?",
      options: [
        "Dr Motor expenses $18,000; Cr Bank $5,000; Cr Other payables $13,000",
        "Dr Motor vehicles $5,000; Cr Bank $5,000",
        "Dr Motor vehicles $18,000; Cr Bank $18,000",
        "Dr Motor vehicles $18,000; Cr Bank $5,000; Cr Other payables $13,000"
      ],
      answer: 3,
      wrong: { 0: "The van will be used for years, so it is a non-current asset, not an expense of this period.", 1: "This records only the cash paid; the $13,000 still owed is a liability that must be recorded now.", 2: "Only $5,000 has left the bank; crediting bank with $18,000 overstates the payment." },
      why: "The asset is recorded at its full cost of $18,000. The credit is split between the bank, for the $5,000 paid, and a payable for the $13,000 owed. The van is not bought for resale, so it is an other payable, not a trade payable.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2c-17", o: "c2c", type: "mc", marks: 2, diff: 2,
      stem: "Tamsin Leigh balances the trade payables account of her bookshop at the end of April. The balance on 1 April was $6,400. During April she bought books on credit for $9,300, returned books costing $600 to suppliers, paid suppliers $7,800 by bank transfer and received a discount of $150 for paying one supplier early. What is the balance brought down on the trade payables account on 1 May?",
      options: [
        "$7,450 credit",
        "$7,150 debit",
        "$8,350 credit",
        "$7,150 credit"
      ],
      answer: 3,
      wrong: { 0: "This adds the discount received; a discount reduces the amount owed, so it is a debit to payables.", 1: "The figure is right but the side is wrong: amounts owed to suppliers are a credit balance.", 2: "This adds the returns; goods sent back reduce what is owed, so they are debited to payables." },
      why: "Payables: $6,400 + $9,300 credit purchases - $600 returns - $7,800 paid - $150 discount = $7,150. It is a liability, so the balance brought down is on the credit side.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2a-16", o: "c2a", type: "mr", marks: 2, diff: 1,
      stem: "Eluned Price runs a print studio and closes her general ledger at 31 March 20X6, the last day of her financial year. Her bookkeeper, Ianto, has listed the balances and must decide which to carry down into the new year and which to close off at the year end. Which TWO of these accounts are closed off to the statement of profit or loss?",
      options: [
        "Rent paid",
        "Trade receivables",
        "Sales returns",
        "Bank loan"
      ],
      answer: [0,2],
      wrong: { 1: "Trade receivables are an asset: the balance is carried down and is still owed to the business next year.", 3: "A bank loan is a liability: the balance is carried down until the loan is repaid." },
      why: "Income and expense accounts, such as rent paid and sales returns (which reduce income), are closed off to the statement of profit or loss each year. Asset, liability and capital balances are carried down.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: []
};
