// ACCA BT part C5: Financial systems and technology. Original content (see acca/tools/FORMAT.md).
(window.ACCA_BT_DATA = window.ACCA_BT_DATA || {}).c5 = {
  lessons: {
    c5a: {
      cap: "Financial systems",
      tldr: "Sales, purchases, payroll, credit control and cash systems turn daily transactions into records, payments and control of working capital.",
      icon: "layers",
      points: [
        { h: "Start from the needs", t: "A system is built around what its **users need**: accurate, timely and complete information, the **volume** of transactions, **legal** record-keeping, sound **controls** and a **cost** that its benefits justify.", e: "A small online shop needs a system to record its sales. Before choosing one, it asks what the **users need**. The information must be accurate, on time and complete. The system must handle the **volume** of transactions: 10 orders a day is different from 10,000. It must keep the records the law requires (**legal** record-keeping). It needs **controls**, checks that stop mistakes and fraud. And its **cost** must be justified by its benefits: a $50,000 system for a $20,000 business makes no sense." },
        { h: "Sales and invoicing", t: "Customer order, **credit check**, sales order, **despatch note**, **sales invoice**, entry in the **receivables ledger**, monthly **statement**, then cash received and recorded. A **credit note** reduces what a customer owes.", e: "A building supplier receives an order from a shop. First it runs a **credit check**: will this shop pay? Then it writes a **sales order**. When the goods leave, a **despatch note** goes with them, listing what was sent. Next comes the **sales invoice**, the bill. The amount owed is entered in the **receivables ledger**, the record of what each customer owes. Each month the shop gets a **statement** listing what it owes. When cash arrives, it is recorded.\nIf goods are returned, a **credit note** reduces what the customer owes." },
        { h: "Purchases", t: "**Purchase requisition**, authorised **purchase order**, **goods received note** (GRN) on arrival, supplier invoice, then the **three-way match** (order, GRN, invoice) before payment is approved and the **payables ledger** updated.", e: "A school canteen needs more rice. The cook fills in a **purchase requisition**, an internal request. A manager approves it and the buyer sends a **purchase order** to the supplier. When the rice arrives, staff count it and write a **goods received note** (GRN). Then the supplier's invoice, the bill, arrives.\nBefore paying, a clerk compares the three documents: order, GRN and invoice. This is the **three-way match**. If they agree, payment is approved, and the **payables ledger**, the record of what the canteen owes each supplier, is updated." },
        { h: "Payroll", t: "**Standing data** (rates, tax codes, bank details) plus **transaction data** (hours, overtime) give **gross pay**. Employee tax, social security and pension deductions give **net pay**. Deductions are paid over to the authorities; employer contributions are an extra cost.", e: "A café pays a waiter. The payroll system holds **standing data**, facts that rarely change: his hourly rate of $12, his **tax code** (which tells how much tax to take) and his bank details. Each week it adds **transaction data**: 40 hours worked. Together they give **gross pay**: $480.\nThen **deductions** are taken out: income tax, **social security** (a state insurance contribution) and pension. What is left is **net pay**, the amount he receives.\nThe café pays the deductions over to the authorities. Its own employer contributions are an extra cost." },
        { h: "Credit control", t: "Decide **who gets credit** (references, credit agencies), set **credit limits and terms**, watch the **aged receivables analysis**, send reminders, **stop supply** to bad payers and, last, pass debts for collection.", e: "A wholesaler lets shops pay later. Its **credit control** team decides **who gets credit**, using references and **credit agencies** (firms that rate whether businesses pay their bills). It sets a **credit limit**, the most a customer may owe, and **terms**, such as 30 days to pay.\nIt watches the **aged receivables analysis**, a list of who owes what and for how long: 0-30 days, 31-60 days, over 60. It sends reminders, **stops supply** to customers who do not pay and, as a last step, passes debts to a collection agency." },
        { h: "Cash management", t: "A **cash budget** forecasts receipts and payments by period. Plan an **overdraft** before a deficit; invest a **surplus** short term. Bank takings promptly and keep petty cash on an **imprest** system.", e: "A **cash budget** forecasts money in and money out, month by month. A garden centre expects cash to run short in winter, when few people buy plants. Knowing this early, it can arrange an **overdraft** (permission to borrow on its bank account) before the gap, not in a panic. In spring, when cash builds up, it can put the **surplus** into a short-term savings deposit.\nGood habits help too: bank each day's takings quickly, and run petty cash (small office cash) on an **imprest** system, topping it back up to a fixed amount, such as $100." },
        { h: "Working capital", t: "**Current assets less current liabilities**: inventory, receivables and cash less payables. Too little risks running out of cash; too much ties up money that earns nothing. Growth without enough of it is **overtrading**.", e: "A shop has stock of $30,000, customers owing $10,000 and cash of $5,000: these are **current assets**, which turn into cash within about a year. It owes suppliers $15,000, a **current liability**. **Working capital** = current assets less current liabilities = $45,000 − $15,000 = $30,000.\nToo little working capital, and the shop may not pay its bills. Too much, and money sits in stock and unpaid bills, earning nothing.\nA business that grows fast without enough working capital to support it is **overtrading**." },
        { h: "Cash operating cycle", t: "**Inventory days + receivables days − payables days**: how long cash is tied up. Faster collection, leaner inventory or (within terms) slower payment of suppliers shortens it.", e: "A furniture shop holds its sofas for 60 days before selling them (**inventory days**). Customers then take 30 days to pay (**receivables days**). But the shop pays its supplier after 40 days (**payables days**).\nSo cash is tied up for 60 + 30 − 40 = 50 days. This is the **cash operating cycle**: how long the business waits between paying for goods and being paid for them.\nTo shorten it: collect from customers faster, hold less stock, or pay suppliers a little later, but only within the agreed terms." }
      ],
      visual: {
        kind: "compare", title: "The main financial systems",
        cols: ["Starts with", "Key documents", "Ends with"],
        rows: [
          { h: "Sales", cells: ["A customer order", "Despatch note, invoice, statement", "Cash received and recorded"] },
          { h: "Purchases", cells: ["A purchase requisition", "Purchase order, goods received note (GRN), supplier invoice", "Supplier paid after three-way match"] },
          { h: "Payroll", cells: ["Hours and standing data", "Timesheets, payslips, payroll summary", "Staff and tax authority paid"] },
          { h: "Credit control", cells: ["A request for credit", "References, aged receivables analysis, reminders", "Debts collected or stopped"] }
        ]
      },
      terms: [
        { t: "Three-way match", d: "Checking a supplier invoice against the purchase order and the goods received note before it is approved for payment." },
        { t: "Goods received note", d: "A record made when goods arrive, showing what was received and its condition." },
        { t: "Standing data", d: "Data that changes rarely, such as an employee's pay rate or a supplier's bank details." },
        { t: "Aged receivables analysis", d: "A list of customer balances split by how long each amount has been owed." },
        { t: "Credit limit", d: "The most a customer may owe at any time." },
        { t: "Working capital", d: "Current assets less current liabilities." },
        { t: "Cash operating cycle", d: "Inventory days plus receivables days less payables days: how long cash is tied up in operations." },
        { t: "Overtrading", d: "Growing sales faster than the working capital available can support, so the business runs short of cash." }
      ],
      example: {
        scenario: "Millbrook Bakery needs 200 kg of flour. The production manager asks the buyer for it, and the supplier delivers a week later with an invoice.",
        steps: [
          "The production manager raises a purchase requisition.",
          "The buyer issues an authorised purchase order to the supplier.",
          "Stores count the flour on arrival and raise a goods received note.",
          "Accounts match the invoice with the order and the goods received note (GRN): quantity, price and terms agree.",
          "A manager approves payment; the invoice is posted to the payables ledger and paid within terms."
        ],
        answer: "Each document proves one step, so Millbrook pays only for goods it ordered and received, at the agreed price."
      },
      traps: [
        { wrong: "Employer social security is deducted from staff pay.", right: "Employer contributions are an extra cost to the employer; only employee deductions come off gross pay." },
        { wrong: "A delivery note from the supplier is enough proof.", right: "The buyer's own goods received note records what was actually counted on arrival." },
        { wrong: "More working capital is always safer.", right: "Too much ties up cash that could earn a return; the aim is a balance." },
        { wrong: "Credit control means refusing credit.", right: "It means giving credit to the right customers, within limits, and collecting on time." },
        { wrong: "Paying suppliers late has no cost.", right: "It shortens the cycle but can lose discounts, goodwill and supply." }
      ],
      check: {
        q: "Which document is raised when goods ordered from a supplier arrive and are counted?",
        options: ["Despatch note", "Goods received note", "Sales invoice"],
        answer: 1,
        why: "The buyer records goods received on a goods received note; a despatch note goes out with goods the business sends to its own customers."
      }
    },
    c5c: {
      cap: "Spot the weak points",
      tldr: "Weak controls and clumsy processes cause errors, fraud and waste, seen in complaints, backlogs and figures that do not agree.",
      icon: "warning",
      points: [
        { h: "Weakness, error, inefficiency", t: "A **weakness** is a gap in controls that lets things go wrong. An **error** is a wrong record. An **inefficiency** wastes time or money even when the records are right.", e: "Three different problems can affect a business's systems. A **weakness** is a gap in the checks: for example, nobody checks invoices before paying them. Nothing may have gone wrong yet, but it could.\nAn **error** is a wrong record: an invoice for $500 entered as $50. An **inefficiency** wastes time or money even when every record is right: for example, three staff each typing the same order into three systems.\nA good review looks for all three." },
        { h: "Control weaknesses", t: "**No segregation of duties** (one person orders, records and pays), **no authorisation**, open access to **standing data** such as bank details, no **reconciliations** and no **audit trail**.", e: "In a small firm, one clerk orders goods, records them and pays for them. Nobody else is involved, so she could pay a fake supplier unseen. This is **no segregation of duties**: the work is not split between people.\nOther control weaknesses: spending without anyone approving it (**no authorisation**); anyone can change **standing data**, the fixed facts in the system such as a supplier's bank details; records are never compared with the bank (**no reconciliations**); and nobody can trace who did what (**no audit trail**, a record of each step)." },
        { h: "People and documents", t: "Poor **training**, no written **procedures**, reliance on **one key person**, missing or unnumbered documents and no checks on **starters and leavers** in payroll.", e: "Many weaknesses come from people and paperwork. Staff with poor **training** make mistakes. Without written **procedures** (step-by-step instructions), each person works differently. If only **one key person** knows how payroll works, the business is stuck when she is ill or leaves.\nDocuments go missing, or have no numbers, so nobody notices one is gone. And in payroll, nobody checks **starters and leavers**: a worker who left in March may still be paid in June." },
        { h: "Common errors", t: "**Omission** (never recorded), **transposition** (digits swapped, 72 for 27), **duplication** (posted or paid twice), wrong account or customer, wrong rate or price. An omission leaves the trial balance agreeing.", e: "Common errors have names. **Omission**: a sale is never recorded. **Transposition**: two digits are swapped, such as $72 entered as $27. **Duplication**: the same invoice is recorded or paid twice. A cost goes to the wrong account, or a sale to the wrong customer. The wrong rate or price is used.\nSome errors are hidden. If a $500 invoice is omitted completely, neither side of the double entry is made, so the **trial balance** (the list of all account balances, debits equal to credits) still agrees." },
        { h: "Signs in the figures", t: "Unreconciled **bank** or **control account** differences, a growing **suspense account**, rising **receivables days** and **irrecoverable debts**, **lost discounts**, duplicate payments, stock-outs or obsolete inventory.", e: "The figures themselves can show a problem. The firm's cash book does not agree with the bank statement, or a **control account** (the total of all customer or supplier balances) does not match the detail. A **suspense account**, a temporary home for amounts nobody can place, keeps growing.\nCustomers take longer to pay (rising **receivables days**), and more debts are never paid (**irrecoverable debts**). The firm misses discounts for paying early (**lost discounts**), pays some bills twice, runs out of stock, or holds stock nobody wants (**obsolete inventory**)." },
        { h: "Signs in the office", t: "Customer and supplier **complaints**, suppliers **chasing payment**, **late reports**, **backlogs** and regular **overtime**, staff building their own spreadsheets to work round the system.", e: "Problems also show in daily office life. Customers and suppliers **complain**. Suppliers ring to **chase payment** that is overdue. Monthly reports are **late**. Work piles up unfinished (**backlogs**), and staff work **overtime** every week just to keep up. Staff build their own spreadsheets because the main system does not give them what they need.\nEach of these signs suggests the system or its controls are not working well." },
        { h: "Inefficiencies", t: "**Re-keying** the same data into systems that do not talk to each other, needless paper, manual work that could be automated, **bottlenecks** and checks that add nothing.", e: "An office takes an order by email, types it into the sales system, then types it again into the warehouse system, and again into the accounts. This is **re-keying**: entering the same data more than once because the systems do not share it. It wastes time and creates errors.\nOther **inefficiencies**: printing papers nobody reads; doing by hand what a computer could do; **bottlenecks**, points where work waits, such as one manager who must sign everything; and checks that add nothing, such as three people approving a $5 purchase." },
        { h: "Why it matters", t: "Weak systems lead to **fraud**, **misstated accounts**, **poor decisions** from bad information, penalties for late or wrong returns and harm to **reputation**.", e: "Why does this matter? Weak systems make **fraud** easier. They lead to **misstated accounts**: reports with wrong figures. Managers who rely on bad information make **poor decisions**, such as pricing a product below its true cost. Tax returns that are late or wrong bring **penalties**. And when customers and suppliers see mistakes and late payments, the business's **reputation**, its good name, suffers." }
      ],
      visual: {
        kind: "compare", title: "From weakness to warning sign",
        cols: ["Weakness", "Sign you may see"],
        rows: [
          { h: "Sales and credit", cells: ["Balances not reviewed, limits ignored", "Rising receivables days and bad debts"] },
          { h: "Purchases", cells: ["No three-way match before paying", "Duplicate payments, paying for goods not received"] },
          { h: "Payroll", cells: ["Leavers not reported to payroll", "Pay to people who have left"] },
          { h: "Cash", cells: ["Bank not reconciled each month", "Unexplained differences, cash going missing"] },
          { h: "Systems", cells: ["Data typed into separate systems", "Backlogs, overtime, figures that disagree"] }
        ]
      },
      terms: [
        { t: "Segregation of duties", d: "Splitting a task among different people so that no one person controls a whole transaction." },
        { t: "Audit trail", d: "A record that lets a figure be traced back to the transactions and documents behind it." },
        { t: "Reconciliation", d: "Agreeing two records of the same thing, such as the cash book and the bank statement, and explaining any difference." },
        { t: "Transposition error", d: "An error in which digits are swapped, such as 563 recorded as 536." },
        { t: "Error of omission", d: "A transaction left out of the records altogether." },
        { t: "Key-person dependency", d: "Reliance on one member of staff who alone understands or runs a process." }
      ],
      example: {
        scenario: "At Corrin Tiles Ltd one clerk sets up suppliers, posts their invoices and makes payments. Month-end accounts are always late, and a supplier says it was paid twice for the same invoice.",
        steps: [
          "Weakness: no segregation of duties, so one person could add a false supplier and pay it.",
          "Weakness: no check that an invoice has not already been paid.",
          "Sign: the duplicate payment and the late month-end.",
          "Fix: split set-up, posting and payment; match invoices to orders and goods received notes (GRNs); block duplicate invoice numbers."
        ],
        answer: "The duplicate payment is a symptom; the cause is a system in which one person controls everything and nothing is matched."
      },
      traps: [
        { wrong: "No errors found means the system is sound.", right: "Weak controls may simply be hiding errors or fraud." },
        { wrong: "An inefficiency is the same as an error.", right: "An inefficient process can give correct records, just slowly or at high cost." },
        { wrong: "A trial balance that agrees proves the books are right.", right: "Omissions and many other errors leave it agreeing." },
        { wrong: "More manual checks always help.", right: "Checks that add nothing are themselves an inefficiency; fix the cause instead." }
      ],
      check: {
        q: "A supplier invoice for $450 is posted as $540. What kind of error is this?",
        options: ["Omission", "Duplication", "Transposition"],
        answer: 2,
        why: "The digits 4 and 5 have been swapped, which is a transposition error."
      }
    },
    c5d: {
      cap: "Software for finance",
      tldr: "Spreadsheets model and analyse, databases store shared data for queries, and accounting packages process the books with built-in controls.",
      icon: "cpu",
      points: [
        { h: "Spreadsheets: uses", t: "A grid of cells with **formulas**: **budgets**, **forecasts**, **'what if' analysis**, cash flow models, variance reports and **charts**. Change one input and every linked figure updates.", e: "A **spreadsheet** is a grid of boxes, called **cells**, on a computer. A cell can hold a number or a **formula**, a calculation that uses other cells.\nA shop owner builds next year's **budget** in one. Sales are in one cell, and costs and profit are calculated from it. She asks, 'What if sales fall 10%?' and changes one number: every linked figure updates at once. This is **'what if' analysis**.\nSpreadsheets are used for **budgets**, **forecasts**, cash flow models, variance reports and **charts**." },
        { h: "Spreadsheets: limits", t: "**Formula errors** are easy to make and hard to spot, there is little **audit trail** or access control, copies multiply (**version control**) and they suit neither **high volumes** nor many users at once.", e: "Spreadsheets have limits. A small **formula error**, such as adding the wrong range of cells, is easy to make and hard to spot. There is little **audit trail**, so nobody can see who changed what. Anyone with the file can change it, so there is little access control. Copies are emailed around, and soon nobody knows which is the latest; this is a **version control** problem.\nThey also suit neither **high volumes**, such as a million sales, nor many users working at the same time." },
        { h: "Databases: uses", t: "A structured store of **related data** (customers, products, staff) held **once** and **shared** by many users and applications. A **database management system (DBMS)** controls access; **queries** and **reports** pull out what is needed.", e: "A **database** stores **related data**, such as customers, products and staff, in an organised way. Each fact is held **once** and **shared**: the sales team, the warehouse and accounts all use the same customer record.\nA **database management system** (DBMS) is the software that runs the database and controls who may see or change what.\nTo get information out, users run **queries**, questions such as 'which customers bought over $1,000 last month?', and **reports**, ready-made summaries." },
        { h: "Databases: strengths", t: "Less **duplication** of data, so records stay **consistent**: one change of address updates everywhere. Data can be combined across records for analysis, and access can be limited by user.", e: "A gym keeps its members' details in a database. When a member moves house, staff change her address once, and every part of the system shows the new one. There is less **duplication** (the same data stored many times), so records stay **consistent**: they agree with each other.\nData can be combined across records, for example linking members with classes to see which classes keep members longest. And access can be limited by user: the trainer sees class lists but not bank details." },
        { h: "Databases: limits", t: "**Cost** and **complexity** to design and run, a need for specialist skills, and a **single point of failure**: if the central data is lost or breached, every user is affected.", e: "Databases also have drawbacks. They **cost** money to design and run, and they are **complex**: the business needs specialists who know how to build and maintain them.\nThey are also a **single point of failure**. All the data sits in one central place. If it is lost, for example in a fire with no backup, or **breached**, meaning hackers break in and steal it, every user is affected at once." },
        { h: "Accounting packages", t: "Ready-made software with **modules**: sales, purchases, general ledger, payroll, inventory. It posts **double entry** automatically and produces trial balances, **aged receivables** lists and tax returns.", e: "Many small firms buy an **accounting package**, ready-made software for keeping the books. It has parts called **modules**: sales, purchases, the **general ledger** (the main set of accounts), payroll and inventory.\nWhen a clerk enters a sales invoice, the package makes both sides of the **double entry** (the debit and the equal credit) automatically. It can then produce a **trial balance**, a list of who owes what and for how long (**aged receivables**) and tax returns." },
        { h: "Integration and controls", t: "In an **integrated** package one entry updates every ledger it affects, so nothing is re-keyed. Built-in **validation**, **passwords** and an **audit trail** make it more reliable than a spreadsheet for the books.", e: "In an **integrated** package, the modules are linked. A clerk enters one sales invoice, and it updates the customer's account, the sales total and the general ledger at once. Nothing is typed twice (**re-keyed**).\nBuilt-in **validation** checks entries: it may reject a date like 31 February or an unknown customer code. **Passwords** limit who can do what. An **audit trail** records who entered or changed each item.\nThese make it more reliable than a spreadsheet for keeping the books." },
        { h: "Off-the-shelf or bespoke", t: "**Off-the-shelf**: cheaper, quick to install, tested by many users, but may not fit unusual processes. **Bespoke**: fits exactly, but costs more, takes longer and may have more faults at first.", e: "A shop needs new accounting software. It can buy **off-the-shelf** software, a standard package sold to many businesses. It is cheaper and quick to install, and many users have already found and fixed its faults. But it may not fit unusual ways of working.\nOr it can have **bespoke** software, written just for it. This fits exactly, like a tailor-made suit. But it costs more, takes longer to build, and, being new, may have more faults at first." }
      ],
      visual: {
        kind: "compare", title: "Three tools compared",
        cols: ["Spreadsheet", "Database", "Accounting package"],
        rows: [
          { h: "Best for", cells: ["Budgets, forecasts, what-if models", "Shared records and queries", "Recording transactions and keeping ledgers"] },
          { h: "Strength", cells: ["Flexible, quick, cheap", "Data held once, consistent, shared", "Automatic double entry, standard reports"] },
          { h: "Limit", cells: ["Hidden formula errors, weak controls", "Costly, complex, single point of failure", "Less flexible, may not fit needs"] }
        ]
      },
      terms: [
        { t: "What if analysis", d: "Changing inputs in a model to see the effect on the results." },
        { t: "Database management system (DBMS)", d: "Software that controls how the data in a database is stored, reached and updated." },
        { t: "Query", d: "A request that picks out data meeting set conditions from a database." },
        { t: "Data redundancy", d: "The same data held in more than one place, which risks the copies disagreeing." },
        { t: "Integrated package", d: "Accounting software whose modules share data, so one entry updates every ledger it affects." },
        { t: "Off-the-shelf software", d: "Ready-made software sold to many users." },
        { t: "Bespoke software", d: "Software written to one organisation's own needs." }
      ],
      example: {
        scenario: "Tamsin runs Greyling Garden Supplies. She keeps the books in a spreadsheet, the customer list in three separate files and her budget in another spreadsheet.",
        steps: [
          "Bookkeeping: move to an accounting package for automatic double entry, an audit trail and aged receivables reports.",
          "Customer data: hold it once in a database so one change updates every use, and query it for marketing.",
          "Budget: keep the spreadsheet, where 'what if' changes are quick."
        ],
        answer: "Each tool does the job it suits: a package for the books, a database for shared records, a spreadsheet for modelling."
      },
      traps: [
        { wrong: "A spreadsheet is fine for all the books.", right: "It lacks the controls, audit trail and volume handling of an accounting package." },
        { wrong: "A database is just a big spreadsheet.", right: "It holds related data once, shared by many users, under a database management system (DBMS) that controls access." },
        { wrong: "Bespoke software is always better.", right: "It fits exactly but costs more, takes longer and is less tested." },
        { wrong: "Software stops errors in the data typed in.", right: "Validation helps, but wrong input still gives wrong output." }
      ],
      check: {
        q: "Which tool is best for testing how profit changes if sales fall by 10%?",
        options: ["A spreadsheet model", "A payroll module", "A customer database"],
        answer: 0,
        why: "A spreadsheet recalculates linked formulas when an input changes, which is what 'what if' analysis needs."
      }
    }
  },
  questions: [
    // c5a: system needs and the main financial systems
    {
      id: "c5a-01", o: "c5a", type: "mc", marks: 1, diff: 1,
      stem: "When goods arrive from a supplier and are counted, the buyer records them on a ________.\nWhich words correctly complete this sentence?",
      options: ["purchase requisition", "goods received note", "remittance advice"],
      answer: 1,
      wrong: { 0: "A purchase requisition is an internal request to buy, raised before any order.", 2: "A remittance advice goes with a payment to say what is being paid." },
      why: "The goods received note records what actually arrived and its condition. It is later matched with the purchase order and the supplier's invoice.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5a-02", o: "c5a", type: "mc", marks: 1, diff: 1,
      stem: "Before a supplier's invoice is approved for payment, it should be matched with which documents?",
      options: ["The purchase order and goods received note", "The sales order and the customer's despatch note", "The credit note and the customer's statement"],
      answer: 0,
      wrong: { 1: "Sales orders and despatch notes belong to the sales system, not to buying.", 2: "These are sales documents sent to customers." },
      why: "The three-way match checks that the goods invoiced were ordered (purchase order) and received (goods received note) at the agreed price before payment is approved.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5a-03", o: "c5a", type: "match", marks: 2, diff: 1,
      stem: "Match each document to the system it belongs to.",
      rows: ["Despatch note", "Purchase requisition", "Payslip", "Customer statement"],
      cols: ["Sales", "Purchases", "Payroll"],
      answer: [0, 1, 2, 0],
      why: "Despatch notes and customer statements are part of selling and invoicing. A purchase requisition starts the buying process. A payslip shows an employee's gross pay, deductions and net pay.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5a-04", o: "c5a", type: "mc", marks: 2, diff: 2,
      stem: "Rhiannon runs the payroll at Fernhill Joinery Ltd. Which of the following is standing data in her payroll system?",
      options: ["The hours each employee worked this week", "An employee's hourly rate of pay", "The overtime claimed for March", "A one-off bonus approved in June"],
      answer: 1,
      wrong: { 0: "Hours worked change every period, so they are transaction data.", 2: "Overtime claims are entered each period as transaction data.", 3: "A one-off bonus is a single transaction, not data held from period to period." },
      why: "Standing data is held on file and changes rarely, such as pay rates, tax codes and bank details. Transaction data, such as hours and overtime, is entered each period.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5a-05", o: "c5a", type: "mr", marks: 1, diff: 2,
      stem: "Which TWO of the following are deducted from an employee's gross pay to arrive at net pay?",
      options: ["Income tax on the employee's earnings", "The employer's social security contributions", "The employee's own pension contributions"],
      answer: [0, 2],
      wrong: { 1: "Employer contributions are an extra cost to the employer, paid on top of gross pay, not taken from it." },
      why: "Net pay is gross pay less the employee's deductions: income tax, employee social security and the employee's own pension or other agreed deductions. Employer contributions add to the cost of employment.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5a-06", o: "c5a", type: "mc", marks: 1, diff: 1,
      stem: "Working capital is ________.\nWhich words correctly complete this sentence?",
      options: ["non-current assets less long-term borrowings", "revenue less the cost of sales", "current assets less current liabilities"],
      answer: 2,
      wrong: { 0: "This mixes long-term items; working capital is about short-term assets and liabilities.", 1: "This is gross profit." },
      why: "Working capital is inventory, receivables and cash less payables and other current liabilities: the funds tied up in day-to-day trading.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5a-07", o: "c5a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following would shorten a company's cash operating cycle?",
      options: ["Holding inventory for longer before sale", "Allowing customers longer to pay", "Taking longer to pay suppliers", "Paying suppliers sooner to build goodwill"],
      answer: 2,
      wrong: { 0: "More inventory days lengthen the cycle.", 1: "More receivables days lengthen the cycle.", 3: "Fewer payables days lengthen the cycle." },
      why: "The cash operating cycle is inventory days plus receivables days less payables days. Taking longer to pay suppliers (within agreed terms) raises payables days and so shortens the cycle.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5a-08", o: "c5a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about credit control true or false?",
      rows: [
        "Credit limits should be set once and never reviewed",
        "An aged receivables analysis shows how long each balance has been owed",
        "A new customer's creditworthiness can be checked through references",
        "Tighter credit control always increases sales"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Limits should be reviewed as customers' circumstances change. The aged analysis shows overdue amounts to chase. Trade and bank references and credit agencies help judge new customers. Tighter credit may lose some sales: it reduces bad debts, not always revenue.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5a-09", o: "c5a", type: "mc", marks: 2, diff: 2,
      stem: "Kwame, the credit controller at Delmora Supplies, sees that Ashgrove Ltd is over its credit limit and has an invoice 90 days overdue. Ashgrove has just placed another order. What is the most appropriate action?",
      options: [
        "Write off Ashgrove's balance as irrecoverable at once",
        "Hold the new order and ask Ashgrove to pay",
        "Raise Ashgrove's credit limit so the order can be met",
        "Start court action without contacting Ashgrove first"
      ],
      answer: 1,
      wrong: { 0: "Nothing shows the debt cannot be collected; writing it off gives up too early.", 2: "Raising the limit adds to the risk on a customer already paying late.", 3: "Legal action is a last resort after reminders and contact have failed." },
      why: "Good credit control stops further supply to a customer over its limit and chases the overdue amount. Collection agencies or legal action follow only if this fails.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5a-10", o: "c5a", type: "mc", marks: 1, diff: 1,
      stem: "A ________ forecasts cash receipts and payments period by period, showing when an overdraft may be needed.\nWhich words correctly complete this sentence?",
      options: ["cash budget", "statement of profit or loss", "aged receivables analysis"],
      answer: 0,
      wrong: { 1: "This shows profit, which includes non-cash items and ignores timing of cash.", 2: "This lists what customers owe by age; it does not forecast payments." },
      why: "A cash budget sets out expected receipts and payments for each period, so a business can arrange finance before a deficit or invest a surplus.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5a-11", o: "c5a", type: "mr", marks: 2, diff: 2,
      stem: "Feng is setting out the requirements for a new invoicing system at Larkspur Ltd. Which TWO factors should shape those requirements?",
      options: [
        "The information users need and when they need it",
        "The number of features, whatever they cost",
        "The volume of invoices the system must handle",
        "Whichever system a competitor happens to use",
        "The software seller's own recommended setup"
      ],
      answer: [0, 2],
      wrong: { 1: "Features must justify their cost; system needs are weighed against cost.", 3: "A rival's needs may differ from Larkspur's.", 4: "The seller's setup may not match how Larkspur works." },
      why: "System needs come from the users' information requirements (content, accuracy, timing) and from the work the system must do, such as the volume of transactions, balanced against cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5a-12", o: "c5a", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following statements is/are correct?\n(1) Overtrading is growing sales faster than the available working capital can support.\n(2) A short-term cash surplus can be invested so it earns a return while staying available.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: idle cash can be placed in short-term, easily withdrawn investments.", 1: "Statement 1 is also correct: it defines overtrading.", 3: "Both statements are correct." },
      why: "A fast-growing business can run out of cash because inventory and receivables grow before cash comes in: overtrading. Cash management also puts surpluses to work in short-term, liquid investments.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5a-13", o: "c5a", type: "mc", marks: 1, diff: 1,
      stem: "Which document does a business send to a customer to reduce the amount the customer owes, for example after goods are returned?",
      options: ["A credit note", "A debit note", "A customer statement"],
      answer: 0,
      wrong: { 1: "A debit note is raised by a buyer to ask its supplier for a credit.", 2: "A statement lists what is owed; it does not change the amount." },
      why: "A credit note cancels all or part of a sales invoice, for returns, faults or overcharges, and reduces the customer's balance in the receivables ledger.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5a-14", o: "c5a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT usually part of a sales system?",
      options: [
        "Checking a customer's credit before accepting an order",
        "Raising a goods received note when stock arrives",
        "Sending the customer a monthly statement",
        "Posting the sales invoice to the receivables ledger"
      ],
      answer: 1,
      wrong: { 0: "Credit checks are an early step in accepting sales orders.", 2: "Statements remind customers of their balance and are part of selling on credit.", 3: "Sales invoices are recorded in the receivables ledger." },
      why: "A goods received note records goods coming in from suppliers, so it belongs to the purchases system. The sales system runs from order and credit check to invoice, statement and cash received.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5a-15", o: "c5a", type: "match", marks: 2, diff: 2,
      stem: "What effect would each change have on the cash operating cycle?",
      rows: ["Customers pay more quickly", "Inventory is held for longer", "Suppliers are paid sooner"],
      cols: ["Shorter", "Longer"],
      answer: [0, 1, 1],
      why: "Cycle = inventory days + receivables days − payables days. Faster customer payment cuts receivables days (shorter). Longer inventory holding adds days (longer). Paying suppliers sooner cuts payables days, which are subtracted, so the cycle lengthens.",
      rev: ['solve', 'fact']
    },

    // c5c: weaknesses, errors and inefficiencies
    {
      id: "c5c-01", o: "c5c", type: "mc", marks: 1, diff: 1,
      stem: "An error in which digits are swapped, such as $72 entered as $27, is a(n) ________ error.\nWhich word correctly completes this sentence?",
      options: ["omission", "transposition", "principle"],
      answer: 1,
      wrong: { 0: "An omission is a transaction left out altogether.", 2: "An error of principle posts an item to the wrong type of account." },
      why: "Swapping the order of digits is a transposition error. It is a common keying mistake and a typical sign of manual data entry.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5c-02", o: "c5c", type: "mc", marks: 2, diff: 2,
      stem: "At Brackley Foods Ltd, Siân raises purchase orders, records supplier invoices and approves payments to suppliers. What is the main weakness?",
      options: ["Lack of segregation of duties", "Too much reliance on computer controls", "Too many checks slowing down payments", "Weak credit control over customers"],
      answer: 0,
      wrong: { 1: "Nothing suggests computer controls are involved.", 2: "The problem is too few checks, not too many.", 3: "Credit control concerns customers; Siân's work is on the purchases side." },
      why: "One person controls ordering, recording and payment, so she could order or pay for goods that were never needed without anyone noticing. Splitting these duties is a basic control.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5c-03", o: "c5c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are signs of weaknesses in a purchases system?",
      options: [
        "Suppliers often chase overdue payments",
        "Each invoice is matched to an order and a goods received note",
        "Prompt-payment discounts are regularly lost",
        "Payables days are in line with agreed terms",
        "The payables ledger agrees with its control account"
      ],
      answer: [0, 2],
      wrong: { 1: "The three-way match is a control, a sign of strength.", 3: "Paying within terms is what a sound system achieves.", 4: "An agreed reconciliation suggests the records are reliable." },
      why: "Suppliers chasing payment and lost discounts show invoices are being approved or paid late, which points to backlogs, lost documents or poor processing in purchases.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5c-04", o: "c5c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about accounting systems true or false?",
      rows: [
        "Keying the same data into two separate systems is an inefficiency",
        "An unexplained difference on a bank reconciliation suggests a weakness",
        "A system that reports no errors needs no controls",
        "Poor matching of invoices can lead to duplicate payments"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "Re-keying wastes time and invites errors. Unexplained bank differences point to errors or missing cash. Errors may be hidden, so controls are still needed. Without matching, the same invoice can be paid twice.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5c-05", o: "c5c", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is an inefficiency rather than an error?",
      options: ["A sales invoice posted to the wrong customer", "A payslip calculated at the wrong rate", "Typing each order into two systems"],
      answer: 2,
      wrong: { 0: "Posting to the wrong account gives a wrong record, so it is an error.", 1: "Paying at the wrong rate gives a wrong figure, so it is an error." },
      why: "Typing the same data twice may give correct records but wastes staff time and raises the risk of mistakes: an inefficiency caused by systems that are not integrated.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5c-06", o: "c5c", type: "mc", marks: 2, diff: 2,
      stem: "A review at Tolland Ltd finds that wages are still being paid into the bank account of a person who left the company eight months ago. Which weakness most likely allowed this?",
      options: ["Payslips printed on plain paper", "Overtime approved by line managers", "Pay rates reviewed once a year", "Leavers not reported to payroll"],
      answer: 3,
      wrong: { 0: "The format of payslips does not affect who is paid.", 1: "Approving overtime is a control, unrelated to leavers.", 2: "Rate reviews do not remove people from the payroll." },
      why: "Payroll relies on prompt, authorised notice of starters and leavers. Without it, pay continues to people who have gone, which can be an error or a 'ghost employee' fraud.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5c-07", o: "c5c", type: "mc", marks: 1, diff: 1,
      stem: "A system with no ________ cannot trace a figure in the accounts back to the transactions behind it.\nWhich words correctly complete this sentence?",
      options: ["audit trail", "credit limit", "imprest float"],
      answer: 0,
      wrong: { 1: "A credit limit caps what a customer may owe.", 2: "An imprest float is a fixed petty cash balance." },
      why: "An audit trail links each figure to its source records and documents. Without one, errors and fraud are hard to find and the accounts are hard to check.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5c-08", o: "c5c", type: "mr", marks: 1, diff: 1,
      stem: "Which TWO of the following suggest that a credit control system is weak?",
      options: ["Receivables days rising each quarter", "Customers paying within agreed terms", "Irrecoverable debts growing year by year"],
      answer: [0, 2],
      wrong: { 1: "Payment within terms is what good credit control aims for." },
      why: "Rising receivables days show customers are taking longer to pay, and growing irrecoverable debts show credit is given to the wrong customers or not chased in time.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5c-09", o: "c5c", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following statements is/are correct?\n(1) Even good controls cannot remove every error from an accounting system.\n(2) A weakness in a system exists only once it has caused a loss.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 1 is correct and statement 2 is not, so the answer is the reverse.", 2: "Statement 2 is false: a weakness is a gap in control whether or not anything has gone wrong yet.", 3: "Statement 1 is correct: controls reduce errors but human mistakes, collusion and override remain." },
      why: "Controls give reasonable, not complete, assurance. A weakness is the gap that allows errors or fraud to happen; it exists before any loss, which is why reviews look for weaknesses, not only for losses.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5c-10", o: "c5c", type: "mc", marks: 2, diff: 2,
      stem: "Ola, finance manager of Pinecroft Ltd, finds that month-end accounts take three weeks because figures are copied by hand from the sales system into spreadsheets. Which change best tackles the cause?",
      options: [
        "Hire temporary staff to copy figures at month end",
        "Add a second manual check of each spreadsheet",
        "Link the systems so data flows automatically",
        "Produce the accounts once a quarter instead"
      ],
      answer: 2,
      wrong: { 0: "This adds cost but keeps the slow, error-prone copying.", 1: "Extra checking adds time without removing the cause.", 3: "Less frequent reporting gives managers worse, later information." },
      why: "The cause is re-keying between systems that are not integrated. Linking them removes the manual step, which saves time and removes a source of errors.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5c-11", o: "c5c", type: "match", marks: 2, diff: 2,
      stem: "Match each finding to the kind of problem it shows.",
      rows: [
        "Two clerks enter the same invoices into separate systems",
        "One clerk can both pay suppliers and record the payments",
        "An invoice for $380 is entered as $830"
      ],
      cols: ["Error", "Control weakness", "Inefficiency"],
      answer: [2, 1, 0],
      why: "Double entry of the same data wastes effort: inefficiency. One person paying and recording breaks segregation of duties: a control weakness. A swapped figure is a wrong record: an error (transposition).",
      rev: ['solve', 'fact']
    },
    {
      id: "c5c-12", o: "c5c", type: "mc", marks: 1, diff: 2,
      stem: "Not reconciling the receivables ledger with its control account mainly increases the risk that ________.\nWhich words correctly complete this sentence?",
      options: ["selling prices are set too low", "errors go undetected", "inventory runs out"],
      answer: 1,
      wrong: { 0: "Prices are set by management; the reconciliation does not affect them.", 2: "Inventory levels are unrelated to this reconciliation." },
      why: "A reconciliation compares two records of the same balances. If it is not done, posting errors, omissions or misappropriated receipts can go unnoticed.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5c-13", o: "c5c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is LEAST likely to point to a weakness in an accounting system?",
      options: [
        "Reports issued on the agreed day each month",
        "A suspense account balance growing month by month",
        "Frequent customer complaints about wrong invoices",
        "Regular overtime needed to clear processing backlogs"
      ],
      answer: 0,
      wrong: { 1: "A growing suspense balance shows errors not being cleared.", 2: "Complaints point to errors in invoicing.", 3: "Backlogs and overtime point to an inefficient or overloaded system." },
      why: "Timely reporting is what a working system delivers. Suspense balances, complaints and backlogs are typical signs of errors and inefficiency.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5c-14", o: "c5c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are likely results of poor control over inventory?",
      options: ["Stock-outs that delay customer orders", "Lower insurance premiums", "Obsolete items building up unnoticed", "Faster month-end closing"],
      answer: [0, 2],
      wrong: { 1: "Poor control does not lower insurance costs; losses may raise them.", 3: "Poor inventory records usually slow the month end, as counts and adjustments are needed." },
      why: "Without reliable inventory records and reorder levels, items run out while others sit unused and become obsolete, tying up working capital.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5c-15", o: "c5c", type: "mc", marks: 2, diff: 3,
      stem: "A sales invoice is never recorded in the books at all. Which statement is correct?",
      options: [
        "It is a transposition error, which the trial balance reveals",
        "It is an error of omission; the trial balance agrees",
        "It is an error of principle, which affects only payables",
        "It is a compensating error that cancels out another one"
      ],
      answer: 1,
      wrong: { 0: "No digits were swapped: nothing was recorded.", 2: "An error of principle records an item, but in the wrong type of account.", 3: "A compensating error is two errors that offset; here one item is missing." },
      why: "Leaving a transaction out entirely is an error of omission. Neither the debit nor the credit is posted, so the trial balance still agrees and the error must be found by other means, such as statements or reconciliations.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5c-16", o: "c5c", type: "mc", marks: 1, diff: 1,
      stem: "Only one member of staff at Rookwood Ltd knows how to run its month-end routine. Is this a weakness in the accounting system?",
      options: ["Yes", "No"],
      answer: 0,
      wrong: { 1: "If that person is absent or leaves, the routine cannot be run, and nobody else can check their work." },
      why: "Key-person dependency is a weakness: it risks delays when the person is away and makes errors or fraud by that person harder to detect.",
      rev: ['solve', 'fact']
    },

    // c5d: spreadsheets, databases and accounting packages
    {
      id: "c5d-01", o: "c5d", type: "mc", marks: 1, diff: 1,
      stem: "A ________ is best suited to 'what if' analysis of next year's budget.\nWhich word correctly completes this sentence?",
      options: ["database", "spreadsheet", "payroll module"],
      answer: 1,
      wrong: { 0: "A database stores and retrieves records; it is not built for modelling.", 2: "A payroll module calculates pay, not budgets." },
      why: "In a spreadsheet, changing an input such as sales volume recalculates every linked formula at once, so many scenarios can be tested quickly.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5d-02", o: "c5d", type: "mc", marks: 1, diff: 2,
      stem: "What does a database management system (DBMS) do?",
      options: [
        "Controls how data in a database is stored and reached",
        "Recalculates formulas in a grid of cells when inputs change",
        "Posts double entries to the general ledger automatically"
      ],
      answer: 0,
      wrong: { 1: "That describes a spreadsheet.", 2: "That describes an accounting package." },
      why: "The database management system (DBMS) is the software layer between users and the data: it organises storage, lets users query and update records, and controls who may see or change what.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5d-03", o: "c5d", type: "match", marks: 2, diff: 2,
      stem: "Match each task to the tool best suited to it.",
      rows: [
        "Posting the day's sales invoices to the ledgers",
        "Modelling three possible sales forecasts",
        "Finding all customers in one region who bought last month"
      ],
      cols: ["Spreadsheet", "Database", "Accounting package"],
      answer: [2, 0, 1],
      why: "Recording transactions with double entry and controls is an accounting package's job. Testing scenarios suits a spreadsheet. Picking out records that meet conditions is a database query.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5d-04", o: "c5d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are limitations of spreadsheets?",
      options: [
        "They cannot present results as charts",
        "Errors in formulas can be hard to spot",
        "They cannot recalculate when inputs change",
        "They keep a weak record of who changed what",
        "They are costly to set up for a simple model"
      ],
      answer: [1, 3],
      wrong: { 0: "Spreadsheets draw charts easily.", 2: "Automatic recalculation is their main strength.", 4: "A simple model is cheap and quick to build." },
      why: "Spreadsheet formulas are easy to get wrong and errors are often hidden, and there is little audit trail or access control, so models used for decisions need careful checking.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5d-05", o: "c5d", type: "mc", marks: 2, diff: 2,
      stem: "Lukas keeps the accounts of Marwood Ltd on an integrated accounting package. What happens when he posts a sales invoice?",
      options: [
        "He must enter it again in the general ledger by hand",
        "Only a spreadsheet copy is updated until month end",
        "Nothing is recorded until the customer pays",
        "One entry updates every ledger it affects"
      ],
      answer: 3,
      wrong: { 0: "Re-keying is what integration avoids.", 1: "The package updates its own ledgers; no spreadsheet is involved.", 2: "Credit sales are recorded when invoiced, not when paid." },
      why: "In an integrated package the modules share data, so posting the invoice updates the receivables ledger, sales, sales tax and the receivables control account together.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5d-06", o: "c5d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about databases true or false?",
      rows: [
        "A database removes the need for access controls",
        "Holding data once reduces the risk of copies disagreeing",
        "Data can be shared by many users and applications",
        "A failure of the central database can affect every user"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 0],
      why: "Central, shared data needs access controls more, not less. Holding data once cuts redundancy and keeps records consistent. Many users and applications share it, so a failure or breach affects all of them.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5d-07", o: "c5d", type: "mc", marks: 1, diff: 1,
      stem: "Ready-made accounting software sold to many businesses is called ________ software.\nWhich word correctly completes this sentence?",
      options: ["bespoke", "off-the-shelf", "in-house"],
      answer: 1,
      wrong: { 0: "Bespoke software is written for one organisation's needs.", 2: "In-house software is written by the organisation's own staff." },
      why: "Off-the-shelf packages are designed for many users with similar needs, which keeps their cost down and means they are widely tested.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5d-08", o: "c5d", type: "mc", marks: 2, diff: 2,
      stem: "Which is an advantage of off-the-shelf accounting software over bespoke software?",
      options: [
        "It is tailored exactly to the firm's own processes",
        "The firm owns the code and can change it freely",
        "It will never need to be updated",
        "It is usually cheaper and quicker to put in place"
      ],
      answer: 3,
      wrong: { 0: "A close fit is the advantage of bespoke software.", 1: "Bespoke software may give the firm control of the code; off-the-shelf does not.", 2: "Packages are updated regularly, for example for tax changes." },
      why: "Development costs are shared among many buyers, the product already exists and has been tested by many users, so it costs less and can be installed quickly.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5d-09", o: "c5d", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following statements is/are correct?\n(1) Spreadsheets are well suited to processing high volumes of transactions by many users at once.\n(2) Accounting packages usually produce standard reports such as an aged receivables analysis.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false and statement 2 is correct, so the answer is the reverse.", 2: "Statement 1 is false: spreadsheets lack the controls and capacity for high-volume, multi-user processing.", 3: "Statement 2 is correct: standard reports are a key feature of packages." },
      why: "Spreadsheets suit modelling and analysis, not heavy transaction processing. Accounting packages are built for it and produce standard reports, such as trial balances and aged receivables, from the ledgers.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5d-10", o: "c5d", type: "mr", marks: 1, diff: 2,
      stem: "Which TWO are strengths of an accounting package compared with a spreadsheet for keeping the books?",
      options: ["A built-in audit trail of postings", "Freedom to design any layout of model", "Double entry made automatically"],
      answer: [0, 2],
      wrong: { 1: "Freedom of layout is a strength of spreadsheets, not packages." },
      why: "Accounting packages complete the double entry for each posting and record who posted what and when, giving accuracy and an audit trail a spreadsheet lacks.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5d-11", o: "c5d", type: "mc", marks: 1, diff: 2,
      stem: "Grace needs a list of every supplier in her firm's database owed more than $5,000 for over 60 days. Which feature does she use?",
      options: ["A query", "A cell reference", "A backup"],
      answer: 0,
      wrong: { 1: "Cell references link formulas in a spreadsheet.", 2: "A backup is a copy kept in case data is lost." },
      why: "A query picks out the records that meet stated conditions (amount and age) and can be saved and run again or turned into a report.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5d-12", o: "c5d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements about spreadsheets is FALSE?",
      options: [
        "They allow quick 'what if' analysis",
        "Changing one input updates every linked formula",
        "They record clearly who changed each figure",
        "They can present results as charts"
      ],
      answer: 2,
      wrong: { 0: "This is true: testing scenarios is a main use.", 1: "This is true: automatic recalculation is a key feature.", 3: "This is true: charts are easy to produce." },
      why: "Spreadsheets are flexible but weak on control: anyone with the file can usually change formulas or data, and there is little record of who did so.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5d-13", o: "c5d", type: "mc", marks: 1, diff: 1,
      stem: "In a relational database, data is held in related ________.\nWhich word correctly completes this sentence?",
      options: ["worksheets", "macros", "tables"],
      answer: 2,
      wrong: { 0: "Worksheets are the pages of a spreadsheet.", 1: "Macros are recorded sets of instructions, not stores of data." },
      why: "A relational database holds data in tables (for example customers and orders) linked by common fields, so related records can be combined in queries.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5d-14", o: "c5d", type: "mc", marks: 2, diff: 2,
      stem: "Danielle's firm, Oakhurst Ltd, keeps customer details separately in its sales ledger, its marketing list and its delivery system. A customer moves and only one record is updated. Which feature of a database would most help?",
      options: [
        "Formulas that recalculate automatically",
        "Charts drawn from the data",
        "Printing of standard invoices",
        "Data held once and shared by every use"
      ],
      answer: 3,
      wrong: { 0: "Recalculation is a spreadsheet feature and does not link records.", 1: "Charts present data; they do not keep it consistent.", 2: "Invoice printing does not stop copies disagreeing." },
      why: "A database holds each fact once and shares it with every application, so one change of address updates the ledger, the marketing list and deliveries together: less redundancy, more consistency.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5d-15", o: "c5d", type: "match", marks: 2, diff: 3,
      stem: "Match each limitation to the tool it most applies to.",
      rows: [
        "Costly to design and needs a specialist to run",
        "May not fit an unusual business process",
        "Formula errors may go unnoticed"
      ],
      cols: ["Spreadsheet", "Database", "Accounting package"],
      answer: [1, 2, 0],
      why: "Databases are complex and need design and administration skills. A ready-made accounting package is built for typical needs, so unusual processes may not fit. Spreadsheets depend on formulas that users write and rarely check.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5a-16", o: "c5a", type: "mc", marks: 2, diff: 2,
      stem: "A supplier's invoice for 200 hinges at $3 each arrives at Brightling Joinery. The authorised purchase order was for 200 hinges at $3 each, but the goods received note signed by the stores shows that only 150 hinges were delivered. The payables clerk, Dafydd, must decide what to do before the payment run.\nWhat should Dafydd do?",
      options: [
        "Pay the full $600, as the order and invoice agree",
        "Pay for the 150 received and query the rest",
        "Cancel the order and return every hinge",
        "Pay the $600 and write off 50 hinges"
      ],
      answer: 1,
      wrong: { 0: "The three-way match fails: the goods received note shows fewer hinges than invoiced.", 2: "The 150 hinges received match the order; only the shortfall needs querying.", 3: "Paying for goods never received loses $150; the supplier should credit or deliver them." },
      why: "Before payment, the order, goods received note and invoice are matched. Here the GRN shows a shortfall, so only goods received are paid for and the rest is queried with the supplier.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5a-17", o: "c5a", type: "match", marks: 2, diff: 2,
      stem: "Carrick Care Homes runs its payroll every month. Before this month's run, the payroll clerk, Moira, receives the four changes below from managers and staff. Some must be entered as standing data and some as transaction data.\nMatch each change to the type of payroll data it is.",
      rows: [
        "A care worker's hourly rate rises from $12.00 to $12.50",
        "A worker did 14 hours of overtime this month",
        "A worker asks for her pay to go to a new bank account",
        "A worker took three days of unpaid leave this month"
      ],
      cols: ["Standing data", "Transaction data"],
      answer: [0, 1, 0, 1],
      why: "Standing data, such as pay rates and bank details, stays the same from one run to the next until changed. Transaction data, such as overtime and unpaid leave, belongs to this period only.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5c-17", o: "c5c", type: "mr", marks: 2, diff: 3,
      stem: "Owain, the new finance manager at Linnet Supplies, reviews the accounts office. He finds that one clerk can change supplier bank details, enter invoices and release payments; that payments of any size go out without a manager's approval; that trade payables rose by 10% as purchases grew; and that $1,800 of early payment discounts were missed last quarter.\nWhich TWO findings are control weaknesses?",
      options: [
        "Payables up 10% as purchases grew",
        "One clerk changes, enters and pays",
        "The missed payment discounts",
        "No approval of payments of any size"
      ],
      answer: [1, 3],
      wrong: { 0: "Payables rising in step with purchases is a normal result of growth, not a gap in controls.", 2: "Missed discounts are an inefficiency: money wasted even if the records are right." },
      why: "A weakness is a gap in controls. One person handling standing data, recording and payment breaks segregation of duties, and unapproved payments lack authorisation.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5d-16", o: "c5d", type: "mc", marks: 2, diff: 2,
      stem: "Fallow Events holds details of its 4,000 customers in three separate spreadsheets, one kept by sales, one by bookings and one by accounts. When a customer moves house, usually only one sheet is updated, so invoices and tickets go to old addresses. The managing director wants each customer's details held once and kept up to date everywhere.\nWhich software best meets this need?",
      options: [
        "A fourth spreadsheet that merges all three",
        "A 'what if' model of customer numbers",
        "A database shared by all three teams",
        "Bespoke software for each of the teams"
      ],
      answer: 2,
      wrong: { 0: "Another copy adds to the duplication rather than removing it.", 1: "'What if' analysis tests forecasts; it does not hold shared records.", 3: "Separate systems for each team keep three copies of the data." },
      why: "A database holds related data once and shares it between users and applications, so one change of address updates every use and records stay consistent.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5c-18", o: "c5c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following suggest a weakness in a company's credit control?",
      options: [
        "Receivables days have risen from 35 to 62 over the year",
        "An aged receivables listing is reviewed every month",
        "No credit checks are made before new customers are given credit",
        "Overdue accounts are chased once they pass the due date"
      ],
      answer: [0, 2],
      wrong: { 1: "Reviewing an aged listing monthly is good credit control practice, not a weakness.", 3: "Chasing overdue debts promptly is a sign of good credit control." },
      why: "Rising receivables days show customers are paying more slowly, and giving credit without checks lets in customers who may not pay: both are weaknesses in credit control.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-c5-01", area: "c", o: ["c5a", "c5c"],
      scenario: "Harrowgate Hire Ltd rents out building equipment. A review of its finance team notes the following. Joe, a clerk, orders supplies by phone without raising purchase orders, and also approves suppliers' invoices for payment. Goods arriving at the depot are not checked against anything. The payroll clerk adds new starters and changes pay rates herself, with no one approving the changes. Customer balances are looked at only when a customer asks for a statement, and receivables days have risen from 40 to 65 in a year. Several suppliers have recently complained about late payment.",
      items: [
        {
          id: "mtq-c5-01-1", type: "match", marks: 2, diff: 2,
          stem: "Match each weakness found to the system in which it lies.",
          rows: ["No purchase orders are raised", "Starters are added without approval", "Balances are reviewed only on request", "Goods are not checked on arrival"],
          cols: ["Purchases", "Payroll", "Credit control"],
          answer: [0, 1, 2, 0],
          why: "Ordering and receiving goods are purchases steps. Adding starters and changing rates is payroll standing data. Reviewing customer balances is credit control.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c5-01-2", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO actions would best address the weaknesses in Harrowgate's purchases system?",
          options: [
            "Raise customers' credit limits",
            "Raise authorised purchase orders and match invoices to orders and goods received notes",
            "Send customers statements every month",
            "Pay all suppliers as soon as invoices arrive",
            "Have someone other than Joe approve invoices for payment",
            "Wait until the year end to record purchase invoices"
          ],
          answer: [1, 4],
          wrong: { 0: "Credit limits concern customers and would worsen receivables days.", 2: "Monthly statements help credit control, not purchases.", 3: "Paying at once, without matching, risks paying for goods not ordered or received.", 5: "Delaying recording would make the records less reliable and payments later." },
          why: "Authorised orders and a three-way match make sure Harrowgate pays only for goods ordered and received. Separating ordering from approving payment restores segregation of duties.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-c5-02", area: "c", o: ["c5d", "c5c"],
      scenario: "Bryony owns Tarnfield Crafts Ltd, which has grown from 50 to 600 customers in two years. She records every sales invoice and supplier bill in one large spreadsheet. Two staff each keep their own copy of it, and the copies no longer agree. Last quarter a formula that left out one column overstated profit by $8,000, and nobody noticed for six weeks. Customer addresses are held in the spreadsheet, in an email list and in the courier's booking system. Bryony also uses a separate spreadsheet to test next year's budget under different sales levels.",
      items: [
        {
          id: "mtq-c5-02-1", type: "match", marks: 2, diff: 2,
          stem: "For each of Tarnfield's needs, which tool is most suitable?",
          rows: ["Recording sales invoices and supplier bills", "Holding customer addresses for every use", "Testing the budget under different sales levels", "Producing an aged list of customer balances"],
          cols: ["Spreadsheet", "Database", "Accounting package"],
          answer: [2, 1, 0, 2],
          why: "Transaction recording and standard reports such as aged receivables belong in an accounting package. Customer details held once and shared suit a database. 'What if' budgeting suits a spreadsheet.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c5-02-2", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Tarnfield's current system true or false?",
          rows: [
            "The two copies of the spreadsheet show a version control weakness",
            "The undetected formula error is a typical limitation of spreadsheets",
            "Keeping addresses in three places reduces the risk of errors",
            "A spreadsheet is well suited to Tarnfield's growing volume of transactions"
          ],
          cols: ["True", "False"],
          answer: [0, 0, 1, 1],
          why: "Separate copies drift apart, a version control weakness, and hidden formula errors are a classic spreadsheet limit. Holding data in three places invites copies that disagree. Spreadsheets lack the controls and capacity for growing transaction volumes.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
