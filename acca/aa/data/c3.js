// ACCA AA part C3: Tests of controls in each system. Original content (see acca/tools/FORMAT.md).
(window.ACCA_AA_DATA = window.ACCA_AA_DATA || {}).c3 = {
  lessons: {
    c3a: {
      cap: "IT controls",
      tldr: "General IT controls protect the whole IT environment; application controls check each transaction's input, processing and output.",
      icon: "cpu",
      points: [
        { h: "Two layers", t: "Controls in a computer system come in two layers: **general IT controls** over the whole IT environment, and **application controls** over one system's transactions, such as sales or payroll." },
        { h: "General controls", t: "They cover **developing and changing programs** (testing, approval), **access** (passwords, access rights, locked server rooms), **back-up and recovery**, running the computer operations and **segregating IT duties**." },
        { h: "Why general controls matter", t: "Application controls only work if the programs are the ones that were tested and only authorised people can use them. **Weak general controls** can undermine every application control." },
        { h: "Input controls", t: "Validation checks stop bad data getting in: **format** checks, **range** or limit checks, **existence** checks against master files, **check digits**, and **missing data** checks that every required field is filled in." },
        { h: "Batch and sequence checks", t: "**Batch totals** (a total of values) and **hash totals** (a total of a field with no meaning, such as account codes) prove a batch was input in full; **sequence checks** find missing or repeated document numbers." },
        { h: "Processing and output", t: "**Run-to-run** and control totals prove a file was updated completely. Output controls: **exception reports** reviewed and acted on, output checked against input totals, and reports sent only to the right people." },
        { h: "Master file data", t: "Standing data, such as prices, pay rates and supplier bank details, is used again and again. Changes need **authorisation**, and a **report of changes** should be reviewed by someone independent." }
      ],
      visual: {
        kind: "compare", title: "General and application controls",
        cols: ["General IT controls", "Application controls"],
        rows: [
          { h: "Scope", cells: ["The whole IT environment", "One system's transactions"] },
          { h: "Examples", cells: ["Passwords, back-ups, program change testing", "Range checks, batch totals, exception reports"] },
          { h: "Who runs them", cells: ["IT department and management", "Users and the software itself"] },
          { h: "If weak", cells: ["Every application is at risk", "Errors in that system get through"] }
        ]
      },
      terms: [
        { t: "General IT controls", d: "Controls over the whole computer environment, such as access, program changes and back-ups, that help every application work properly." },
        { t: "Application controls", d: "Manual or automated controls over the input, processing and output of the transactions in one system." },
        { t: "Validation check", d: "A check made by the software on data as it is input, rejecting data that breaks a set rule." },
        { t: "Hash total", d: "A total of a field that means nothing in itself, such as account numbers, used to prove that every item was input." },
        { t: "Exception report", d: "A report listing transactions that break set rules, so that someone can review and follow them up." }
      ],
      example: {
        scenario: "At Ashvenna Co, the IT manager writes changes to the sales program and puts them straight into use. The sales program has a range check that rejects any order over 400 units.",
        steps: [
          "Classify: the range check is an application control over input.",
          "Classify: putting changed programs into use without testing or approval is a weakness in general controls.",
          "Link: a program changed without testing could switch off or alter the range check, and no one would know.",
          "Conclude: the auditor cannot simply rely on the range check until program change controls are sound or the check is tested directly."
        ],
        answer: "The weak general control over program changes undermines the application control, so Ashvenna needs independent testing and approval of program changes."
      },
      traps: [
        { wrong: "Passwords are application controls.", right: "Access controls over the IT environment are general controls." },
        { wrong: "A range check proves data is correct.", right: "It only proves data is within limits; a wrong figure inside the limits gets through." },
        { wrong: "Application controls are always automated.", right: "They may be manual, such as a clerk reviewing an exception report." },
        { wrong: "Strong application controls make general controls unimportant.", right: "Application controls rely on sound general controls to keep working as designed." },
        { wrong: "A document count or batch count proves accuracy.", right: "Counts show every document was input (completeness); only a total of values checks the amounts." }
      ],
      check: {
        q: "Which of these is a general IT control?",
        options: ["A check digit on account codes", "Daily back-ups kept off site", "A batch total of invoices"],
        answer: 1,
        why: "Back-up and recovery protect the whole IT environment, so they are general controls; the other two check transactions in one system."
      }
    },
    c3b: {
      cap: "Controls and tests",
      tldr: "A control objective states what could go wrong; a control activity stops it; a test of controls checks the control really worked all period.",
      icon: "target",
      points: [
        { h: "Control objective", t: "A **control objective** says what a system must achieve to stop a misstatement, such as 'all goods dispatched are invoiced'. It comes from the risk of what could go wrong." },
        { h: "Control activity", t: "A **control activity** is the action that meets the objective, such as matching every dispatch note to an invoice and following up gaps." },
        { h: "Direct and indirect", t: "**Direct controls** are precise enough to stop or catch a misstatement in an assertion, such as a three-way match. **Indirect controls**, such as the control environment and monitoring, support them." },
        { h: "Test of controls", t: "A **test of controls** is an audit procedure designed to evaluate whether a control **operated effectively** throughout the period in preventing, or detecting and correcting, material misstatements." },
        { h: "When to test", t: "The auditor must test controls when it **plans to rely** on them to reduce substantive work, or when **substantive procedures alone** cannot give enough evidence, as in a highly automated system." },
        { h: "How to test", t: "Use **inspection** of documents for evidence of the control, **observation** of it being done, **reperformance** by the auditor, and use of test data. **Enquiry alone is never enough.**" },
        { h: "Walkthrough first", t: "A **walkthrough** follows a few transactions through the system to confirm the auditor's understanding and that controls are in place. It does not prove they worked all year." },
        { h: "What results mean", t: "If deviations exceed what the auditor can tolerate, the control cannot be relied on: **substantive work increases** and the deficiency is reported. Effective controls reduce substantive work but never remove it." }
      ],
      visual: {
        kind: "flow", title: "From risk to test",
        steps: [
          { h: "Risk", t: "What could go wrong in the system" },
          { h: "Control objective", t: "What the system must achieve" },
          { h: "Control activity", t: "The check that meets the objective" },
          { h: "Test of controls", t: "Evidence the check worked all period" },
          { h: "Conclusion", t: "Rely and reduce substantive work, or not" }
        ]
      },
      terms: [
        { t: "Control objective", d: "What a control is meant to achieve, stated as the risk it must prevent or detect." },
        { t: "Control activity", d: "A policy or procedure that meets a control objective, such as an authorisation or a reconciliation." },
        { t: "Direct control", d: "A control precise enough to prevent, or detect and correct, a misstatement in an assertion." },
        { t: "Indirect control", d: "A control, such as the control environment or monitoring, that supports direct controls but is not precise enough to stop a misstatement on its own." },
        { t: "Test of controls", d: "An audit procedure to evaluate whether a control operated effectively in preventing, or detecting and correcting, material misstatements." },
        { t: "Walkthrough", d: "Following a few transactions through a system to confirm the auditor's record of it and that its controls are in place." },
        { t: "Deviation", d: "A case found in testing where a control was not carried out as designed." }
      ],
      example: {
        scenario: "Fenrowe Co's purchase invoices should carry a manager's initials as proof that they were matched to an order and a goods received note. The auditor plans to rely on this control and inspects 60 invoices from across the year. Five have no initials; the auditor can tolerate a deviation rate of 3%.",
        steps: [
          "Objective: only invoices for goods ordered and received are recorded.",
          "Test: inspection of a sample from the whole year, because reliance needs evidence for the whole period.",
          "Result: 5 ÷ 60 = 8.3% deviations, above the 3% tolerable rate.",
          "Conclusion: the control did not operate effectively and cannot be relied on.",
          "Response: increase substantive procedures on purchases and payables, and report the deficiency to management."
        ],
        answer: "The auditor does not rely on the matching control, does more substantive work, and reports the weakness."
      },
      traps: [
        { wrong: "Asking staff is enough to test a control.", right: "Enquiry must be combined with inspection, observation or reperformance." },
        { wrong: "A walkthrough proves a control worked all year.", right: "It confirms design and implementation, not operating effectiveness over the period." },
        { wrong: "Effective controls mean no substantive work.", right: "Some substantive procedures are always needed for each material class, balance and disclosure." },
        { wrong: "A control objective is the check itself.", right: "The objective is what must be achieved; the activity is the check that achieves it." },
        { wrong: "'Check the control' or observation is the best test.", right: "Say what is inspected for what evidence; inspection of signed records beats observation, and the test must evidence the control recommended." }
      ],
      check: {
        q: "What does a test of controls give evidence about?",
        options: ["Whether a balance is correctly stated", "Whether a control operated effectively", "Whether the client will continue trading"],
        answer: 1,
        why: "Tests of controls look at the operating effectiveness of controls; substantive procedures look at the figures themselves."
      }
    },
    c3c: {
      cap: "Sales system",
      tldr: "Sales controls sell only to good payers, invoice every dispatch at the right price, and record receivables correctly.",
      icon: "coins",
      points: [
        { h: "Order and credit", t: "Objective: sell only to customers likely to pay. Controls: **credit checks** on new customers, **credit limits** set by a credit controller, and the system **blocking orders** over the limit." },
        { h: "Orders fulfilled", t: "Objective: every order is recorded and met. Controls: **sequentially numbered** order forms, orders matched to dispatches, and a regular review of **unfulfilled orders**." },
        { h: "Every dispatch invoiced", t: "Objective: all goods dispatched are invoiced (completeness). Controls: numbered **goods dispatched notes** matched to invoices, with **sequence gaps** investigated." },
        { h: "Right price, right period", t: "Invoices use prices from an **authorised price file**, with changes reviewed. Dispatch notes and invoices are dated so sales fall in the **right period**." },
        { h: "Receivables recorded", t: "Monthly **customer statements**, a **receivables ledger control account reconciliation** reviewed by a manager, and an **aged receivables report** used to chase overdue debts." },
        { h: "Credit notes", t: "Credit notes are numbered, need **authorisation** by someone senior and are matched to returned goods, so they cannot hide theft or errors." },
        { h: "Segregation", t: "Order taking, credit control, dispatch, invoicing and receiving cash should be done by **different people**, so no one can make and hide a fraud alone." },
        { h: "Testing these controls", t: "Inspect orders for evidence of credit checks; use **test data** to enter an order over a limit; inspect reconciliations for review signatures; inspect price-file change reports for approval; observe dispatch." }
      ],
      visual: {
        kind: "flow", title: "The sales cycle and its key controls",
        steps: [
          { h: "Order", t: "Numbered order; credit limit checked" },
          { h: "Dispatch", t: "Numbered dispatch note matched to order" },
          { h: "Invoice", t: "Matched to dispatch note; prices from authorised file" },
          { h: "Record", t: "Posted to ledger; control account reconciled" },
          { h: "Collect", t: "Aged receivables reviewed; statements sent" }
        ]
      },
      terms: [
        { t: "Credit limit", d: "The most a customer may owe at any time, set by the credit controller after a credit check." },
        { t: "Goods dispatched note", d: "A document, usually numbered, that records the goods sent to a customer." },
        { t: "Receivables ledger control account reconciliation", d: "A check that the total of the individual customer balances agrees with the control account in the general ledger." },
        { t: "Aged receivables report", d: "A list of customer balances by how long they have been owed, used to chase late payers." },
        { t: "Test data", d: "Made-up transactions entered by the auditor to see whether the client's system handles them as its controls say it should." }
      ],
      example: {
        scenario: "At Larchwell Co, sales staff take phone orders and type them straight into the system. The system checks each order against the customer's credit limit and holds any order that would take the customer over it. Only the credit controller can release held orders or change limits.",
        steps: [
          "Objective: goods are sold only to customers likely to pay.",
          "Control: an automated credit limit check, with release and changes restricted to the credit controller.",
          "Test 1: using test data, enter an order that exceeds a customer's limit and confirm the system holds it.",
          "Test 2: try to change a limit using a sales clerk's log-in and confirm the system refuses.",
          "Test 3: inspect a sample of released orders for evidence the credit controller approved each one."
        ],
        answer: "Three tests of controls give evidence that the credit control works; if they pass, the auditor may reduce substantive work on the valuation of receivables."
      },
      traps: [
        { wrong: "Circularising receivables tests the credit control.", right: "A confirmation is a substantive procedure on the balance, not a test of the control." },
        { wrong: "Matching dispatch notes to invoices protects against overstatement only.", right: "Starting from dispatch notes tests completeness: every dispatch is invoiced." },
        { wrong: "Credit notes are too small to need control.", right: "Unauthorised credit notes can hide theft of cash receipts and understate receivables." },
        { wrong: "One clerk can safely run the whole sales cycle if trusted.", right: "Without segregation, errors and fraud can be made and hidden by one person." }
      ],
      check: {
        q: "Which control best ensures that every dispatch is invoiced?",
        options: ["Monthly customer statements", "Matching numbered dispatch notes to invoices", "Credit checks on new customers"],
        answer: 1,
        why: "Matching every numbered dispatch note to an invoice, and following up gaps, shows that no dispatch is left uninvoiced."
      }
    },
    c3d: {
      cap: "Purchases system",
      tldr: "Purchases controls make sure only authorised goods are bought, every receipt is recorded as a liability, and only genuine invoices are paid.",
      icon: "factory",
      points: [
        { h: "Authorised buying", t: "Objective: only goods the business needs are bought. Controls: **purchase requisitions** and **orders authorised** within set limits, and buying only from an **approved supplier list**." },
        { h: "Goods received", t: "Objective: goods received match the order. Controls: goods counted, checked to the **order** and for **quality** on arrival, and recorded on a numbered **GRN**. Checking only to the delivery note is a deficiency." },
        { h: "Three-way match", t: "Each supplier invoice is matched with its **purchase order** and **GRN** before it is approved for posting, so only goods ordered and received are paid for, at the agreed price." },
        { h: "Every liability recorded", t: "Objective: completeness of payables. Controls: GRNs checked for **sequence**, **unmatched GRNs** reviewed at the period end and accrued, and **supplier statements reconciled** to the ledger." },
        { h: "Supplier master file", t: "Adding suppliers or changing their bank details needs **authorisation** by someone outside the buying and payments team, with a change report reviewed." },
        { h: "Payments", t: "Payments are made only for approved invoices; the payment list is **authorised by a senior person** (often two for online payments) and paid invoices are marked to stop **paying twice**." },
        { h: "Segregation", t: "Ordering, receiving goods, recording invoices and making payments should be split, so no one can create and pay a **fictitious supplier**." },
        { h: "Testing these controls", t: "Inspect orders for authorisation; inspect invoices for evidence of matching; review the GRN sequence for gaps; inspect supplier statement and payables control account reconciliations for review." }
      ],
      visual: {
        kind: "flow", title: "The purchases cycle and its key controls",
        steps: [
          { h: "Requisition", t: "Need raised and authorised" },
          { h: "Order", t: "Numbered order, approved supplier, within limits" },
          { h: "Receive", t: "Goods checked; numbered GRN" },
          { h: "Invoice", t: "Matched to order and GRN, then approved" },
          { h: "Pay", t: "Payment list authorised; invoice marked paid" }
        ]
      },
      terms: [
        { t: "Purchase requisition", d: "An internal request from a department for goods or services to be bought." },
        { t: "Goods received note", d: "A document, usually numbered, recording the goods that arrived and their condition." },
        { t: "Three-way match", d: "Checking a supplier invoice against its purchase order and goods received note before it is approved." },
        { t: "Approved supplier list", d: "A list of suppliers the business has checked and allows its buyers to order from." },
        { t: "Supplier statement reconciliation", d: "A check that a supplier's statement agrees with the payables ledger, with any differences explained." }
      ],
      example: {
        scenario: "At Quillon Co, the finance clerk who posts supplier invoices can also add new suppliers to the system and prepares the weekly payment run, which the finance director signs without looking at invoices.",
        steps: [
          "Deficiency: one person can set up a supplier, post its invoice and include it in a payment.",
          "Risk: a fictitious supplier, with the clerk's own bank account, could be paid for goods never received.",
          "Financial statement effect: purchases overstated and cash lost through fraud.",
          "Recommendation: supplier set-up and bank detail changes by a separate person, with a change report reviewed by the finance director.",
          "Recommendation: the payment list reviewed against matched invoices before it is authorised."
        ],
        answer: "Quillon should split supplier set-up from posting and payments, and the director should check payments against approved invoices."
      },
      traps: [
        { wrong: "Matching invoices to orders alone proves the goods arrived.", right: "Only the GRN shows goods were received; the match needs all three documents." },
        { wrong: "Reviewing paid invoices tests the completeness of payables.", right: "Completeness starts from GRNs and supplier statements, which show what is owed but not yet recorded." },
        { wrong: "The director's signature on a payment list is enough.", right: "It is weak if the director does not see that each payment is backed by an approved invoice." },
        { wrong: "Anyone may add a supplier if purchases are small.", right: "Supplier set-up needs independent control, or fictitious suppliers can be paid." }
      ],
      check: {
        q: "What does the goods received note add to a three-way match?",
        options: ["Evidence the goods arrived", "The agreed price", "The supplier's bank details"],
        answer: 0,
        why: "The order shows what was agreed, the invoice what is charged and the GRN that the goods actually arrived."
      }
    },
    c3e: {
      cap: "Payroll system",
      tldr: "Payroll controls make sure only real employees are paid, for work actually done, at authorised rates, with deductions correct and paid over.",
      icon: "people",
      points: [
        { h: "Genuine employees", t: "Objective: only real employees are paid. Controls: **joiners and leavers** set up only on forms authorised by **HR**, which is separate from the payroll team, and leavers removed promptly." },
        { h: "Authorised rates", t: "Pay rates and **changes to rates** are authorised in writing by HR or a senior manager; a **report of changes** to payroll standing data is reviewed each month." },
        { h: "Work done", t: "Hours are recorded by **clocking in** under supervision or on timesheets approved by a supervisor; **overtime** needs prior authorisation." },
        { h: "Correct calculation", t: "Payroll software calculates pay and deductions; **exception reports** (pay above a limit, two employees with one bank account) are reviewed before payment." },
        { h: "Review before payment", t: "A senior person independent of payroll **reviews and authorises** the payroll, comparing it with the previous month and budget and explaining changes, before payment is released." },
        { h: "Deductions paid over", t: "Tax and other deductions are **reconciled** each month to the amounts paid to the authorities, and paid on time, so liabilities are complete and penalties avoided." },
        { h: "Segregation", t: "HR (joiners, rates), timekeeping, payroll processing and payment should be **separate**, so no one can create a **fictitious employee** and collect the pay." },
        { h: "Testing these controls", t: "Inspect joiner and leaver forms and rate changes for HR authorisation; observe clocking in; inspect overtime approvals; inspect the payroll for the reviewer's signature and exception reports for follow-up." }
      ],
      visual: {
        kind: "compare", title: "Payroll: objective, control, test",
        cols: ["Control", "Test of control"],
        rows: [
          { h: "Real employees", cells: ["HR-authorised joiner and leaver forms", "Inspect forms for HR signature"] },
          { h: "Right rates", cells: ["Authorised rate changes; change report", "Inspect change report for review"] },
          { h: "Hours worked", cells: ["Supervised clocking; overtime approved", "Observe clocking; inspect approvals"] },
          { h: "Payroll accurate", cells: ["Independent review before payment", "Inspect payroll for reviewer's signature"] },
          { h: "Deductions paid", cells: ["Monthly reconciliation to tax payments", "Inspect reconciliations for review"] }
        ]
      },
      terms: [
        { t: "Joiners and leavers", d: "Employees starting and leaving, whose details must be added to or removed from the payroll on proper authority." },
        { t: "Fictitious employee", d: "A made-up or former employee kept on the payroll so that someone can take the pay." },
        { t: "Payroll standing data", d: "Details used every pay run, such as employee names, pay rates and bank accounts." },
        { t: "Overtime authorisation", d: "Approval by a supervisor, usually in advance, of hours worked beyond the normal week." }
      ],
      example: {
        scenario: "At Hartsell Co, the payroll supervisor sets up new starters from emails sent by department heads, processes the monthly payroll and releases the bank payment herself.",
        steps: [
          "Deficiency 1: joiners are set up from informal emails, not HR-authorised forms.",
          "Deficiency 2: the same person sets up employees, processes pay and releases payment.",
          "Risk: a fictitious employee could be added and paid, with no one independent seeing it.",
          "Recommendations: HR authorises all joiners on standard forms; the finance director reviews the payroll and an exception report and releases the payment.",
          "Test (once fixed): inspect a sample of new starters for HR forms, and payrolls for the director's signature."
        ],
        answer: "Hartsell must separate setting up employees from processing and paying, and put an independent review before payment."
      },
      traps: [
        { wrong: "Recalculating gross pay tests the payroll controls.", right: "Recalculation is a substantive procedure on the figures; a test of controls looks for evidence the control operated." },
        { wrong: "Department heads can add starters to payroll directly.", right: "Joiners should come only through HR on authorised forms." },
        { wrong: "Observing clocking in proves hours were right all year.", right: "Observation shows the control on that day only; other tests cover the rest of the period." },
        { wrong: "Paying staff by bank transfer removes payroll risk.", right: "Fictitious employees and wrong rates can still be paid by transfer." }
      ],
      check: {
        q: "Who should authorise a new employee being added to the payroll?",
        options: ["The payroll clerk", "The human resources department", "The employee's colleagues"],
        answer: 1,
        why: "HR, independent of the payroll team, authorises joiners, so payroll cannot add made-up employees."
      }
    },
    c3f: {
      cap: "Inventory system",
      tldr: "Inventory controls keep goods safe, keep records right by independent counts, and value inventory at the lower of cost and NRV.",
      icon: "layers",
      points: [
        { h: "Safe custody", t: "Objective: inventory is protected from theft and damage. Controls: **locked stores**, **restricted access**, CCTV, and goods moved only on authorised documents." },
        { h: "Accurate records", t: "Perpetual records are updated from GRNs and dispatch notes. Staff **independent of the stores** count inventory and compare it with the records; differences are **investigated** and adjustments **authorised**." },
        { h: "Continuous counting", t: "Under **continuous counting**, every line is counted at least once a year on a planned rota, valuable lines more often. Reliable records can then replace a full year-end count." },
        { h: "Year-end count", t: "Good counts have written **instructions**, counters in **pairs**, **numbered count sheets** all returned, counted areas marked, **no movements** (or controlled ones) and **blind counts** without system quantities." },
        { h: "Cut-off", t: "The last GRN and dispatch note numbers before the count are recorded, and goods received or sent after it are kept apart, so inventory and purchases or sales fall in the same period." },
        { h: "Valuation", t: "Damaged and **slow-moving** items are noted at counts; an **aged inventory report** is reviewed and write-downs authorised; **standard costs** are reviewed against actual costs." },
        { h: "Testing these controls", t: "Observe access restrictions; inspect continuous count records for coverage and for authorised adjustments; attend the count and observe instructions being followed; inspect slow-moving reviews for sign-off." }
      ],
      visual: {
        kind: "compare", title: "Inventory controls by objective",
        cols: ["Control", "Test of control"],
        rows: [
          { h: "Safe custody", cells: ["Locked stores, restricted access", "Observe access restrictions in use"] },
          { h: "Records accurate", cells: ["Independent counts; differences investigated", "Inspect count records and authorised adjustments"] },
          { h: "Count reliable", cells: ["Instructions, pairs, blind counts", "Observe the count being done"] },
          { h: "Right period", cells: ["Last document numbers recorded", "Inspect cut-off records from the count"] },
          { h: "Valued correctly", cells: ["Slow-moving report reviewed", "Inspect review and write-down approvals"] }
        ]
      },
      terms: [
        { t: "Perpetual inventory records", d: "Records that are updated with every receipt and issue, so they show the quantity held at any time." },
        { t: "Continuous counting", d: "Counting different lines of inventory through the year on a rota and comparing them with the records, instead of one full count." },
        { t: "Blind count", d: "A count made without being told the quantity the records show, so the counter is not influenced." },
        { t: "Slow-moving inventory", d: "Goods that have not sold or been used for a long time and may be worth less than they cost." },
        { t: "Net realisable value", d: "The expected selling price of inventory less the costs to complete and sell it." }
      ],
      example: {
        scenario: "Tamberly Co uses continuous counting instead of a year-end count. Its count records show 30% of lines were not counted during the year, and the stores manager adjusts the records for differences without anyone else checking.",
        steps: [
          "Objective: the perpetual records are accurate enough to give the year-end quantity.",
          "Deficiency 1: not every line is counted in the year, so errors in those lines are never found.",
          "Deficiency 2: the person with custody of the goods adjusts the records alone, so theft could be written off unseen.",
          "Audit effect: the records cannot be relied on, so the auditor may need a full count at or near the year end.",
          "Recommendations: a rota covering every line; counts by staff independent of stores; adjustments authorised by the financial controller."
        ],
        answer: "Tamberly's continuous counting is not reliable as it stands; the auditor reports the weaknesses and plans more year-end work on quantities."
      },
      traps: [
        { wrong: "Counters should be given the system quantities to save time.", right: "Blind counts stop counters simply agreeing with the records." },
        { wrong: "Storekeepers are best placed to count their own stores.", right: "Counters should be independent of custody, so they cannot hide losses." },
        { wrong: "Continuous counting removes the need to test controls.", right: "The auditor must test the counting and recording controls before relying on the records." },
        { wrong: "Valuation needs no controls if counts are accurate.", right: "Accurate quantities can still be valued above net realisable value." }
      ],
      check: {
        q: "Why should inventory counters be independent of the stores staff?",
        options: ["So they count faster", "So losses cannot be hidden", "So they can value the goods"],
        answer: 1,
        why: "Staff with custody of goods could hide a theft by miscounting; independent counters make that much harder."
      }
    },
    c3g: {
      cap: "Cash and fixed assets",
      tldr: "Cash controls guard receipts and payments; asset controls authorise spending, keep a register and check that assets exist.",
      icon: "lock",
      points: [
        { h: "Receipts", t: "Two people **open the post** and list receipts; receipts are **banked promptly**, ideally daily, by someone who does not post the receivables ledger; tills are reconciled to cash each day." },
        { h: "Payments", t: "Payments only for approved invoices; **authorised signatories** within limits; **two authorisers** for online payments; payee bank details changed only with independent approval." },
        { h: "Bank reconciliation", t: "A **monthly bank reconciliation** by someone independent of cash handling, **reviewed and signed** by a manager, with reconciling items followed up." },
        { h: "Petty cash", t: "An **imprest system** with a small float, kept **locked** with one custodian; vouchers authorised and receipted; float counted by someone independent from time to time." },
        { h: "Capital spending", t: "For non-current assets: capital expenditure **authorised** in advance (the board above a limit, with minutes) and a written **capitalisation policy** to tell assets from repairs." },
        { h: "Asset register", t: "A **non-current asset register** with each asset's tag, location and cost, **reconciled** with the general ledger regularly, and **physically verified** by staff independent of the users." },
        { h: "Disposals and depreciation", t: "Disposals **authorised** in writing and removed from the register; **depreciation rates and useful lives** reviewed each year by a senior accountant." },
        { h: "Testing these controls", t: "Observe post opening; inspect bank reconciliations for review; inspect board minutes for capital approvals; inspect register reconciliations and records of physical checks; inspect disposal authorisations." }
      ],
      visual: {
        kind: "compare", title: "Cash and non-current assets",
        cols: ["Control objective", "Key control"],
        rows: [
          { h: "Receipts", cells: ["All receipts recorded and banked", "Two open post; daily banking"] },
          { h: "Payments", cells: ["Only valid, authorised payments", "Dual authorisation of payment lists"] },
          { h: "Bank", cells: ["Errors and fraud found promptly", "Reviewed monthly bank reconciliation"] },
          { h: "Capital spend", cells: ["Only authorised assets bought", "Board approval above a limit"] },
          { h: "Assets", cells: ["Assets exist and are recorded", "Register reconciled and assets verified"] }
        ]
      },
      terms: [
        { t: "Imprest system", d: "A petty cash system in which the float is topped up to a fixed amount by the total of the vouchers spent." },
        { t: "Bank reconciliation", d: "A statement explaining the difference between the cash book balance and the bank statement balance." },
        { t: "Non-current asset register", d: "A detailed list of each non-current asset, with its cost, depreciation, location and identifying tag." },
        { t: "Capitalisation policy", d: "A written rule saying which spending is recorded as an asset rather than as an expense." },
        { t: "Teeming and lading", d: "A fraud in which a receipt from one customer is stolen and hidden by posting the next customer's receipt to that account." }
      ],
      example: {
        scenario: "At Orvelle Co, the cashier opens the post alone, records receipts in the cash book, banks them twice a week and prepares the monthly bank reconciliation, which no one reviews.",
        steps: [
          "Deficiency: one person receives, records and banks cash and reconciles the bank.",
          "Risk: the cashier could steal receipts and hide it, for example by teeming and lading.",
          "Deficiency: banking twice a week leaves cash on the premises and delays finding missing receipts.",
          "Recommendations: two people open the post and list receipts; daily banking; the reconciliation reviewed and signed by the financial controller.",
          "Tests once fixed: observe post opening; inspect remittance lists for two signatures; inspect reconciliations for review."
        ],
        answer: "Orvelle needs segregation in receiving cash and an independent review of the bank reconciliation."
      },
      traps: [
        { wrong: "Physically inspecting assets is always a test of controls.", right: "The auditor's own inspection of assets is substantive; inspecting the client's verification records tests the control." },
        { wrong: "The cashier is best placed to do the bank reconciliation.", right: "It should be done or reviewed by someone independent of handling cash." },
        { wrong: "Petty cash is too small to need control.", right: "Weak petty cash control invites small, repeated theft." },
        { wrong: "Capitalisation is only an accounting choice.", right: "Without a policy, repairs and assets get mixed, misstating profit and assets." }
      ],
      check: {
        q: "What is the purpose of reconciling the asset register with the general ledger?",
        options: ["To find assets not yet paid for", "To show the records agree and catch errors", "To set depreciation rates"],
        answer: 1,
        why: "Agreeing the register with the ledger shows both records are complete and accurate, and finds posting errors."
      }
    }
  },
  questions: [
    {
      id: "c3a-01", o: "c3a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is a general IT control?",
      options: ["A range check on hours entered", "Regular back-ups of data kept off site", "A batch total of invoices input", "A check digit on customer account codes"],
      answer: 1,
      wrong: { 0: "A range check validates input in one application, so it is an application control.", 2: "A batch total checks the completeness of one batch of input: an application control.", 3: "A check digit validates a field as it is input: an application control." },
      why: "Back-up and recovery protect the data of every application in the IT environment, so they are general IT controls.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3a-02", o: "c3a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is an application control over input?",
      options: ["A disaster recovery plan", "Testing program changes before use", "A format check on a quantity field", "Training for IT staff"],
      answer: 2,
      wrong: { 0: "Disaster recovery protects the whole IT environment: a general control.", 1: "Program change controls are general controls over systems development and maintenance.", 3: "Staff training supports the IT environment generally; it does not check transactions." },
      why: "A format check is a validation check made as data is entered into one application, so it is an input application control.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3a-03", o: "c3a", type: "match", marks: 2, diff: 2,
      stem: "Classify each control as a general IT control or an application control.",
      rows: ["Anti-virus software on every computer", "A sequence check on dispatch note numbers", "Testing new software before it goes live", "An exception report of overtime above 10 hours a week"],
      cols: ["General control", "Application control"],
      answer: [0, 1, 0, 1],
      why: "Anti-virus protection and testing new software protect the IT environment as a whole. A sequence check and an exception report work on the transactions of one system, so they are application controls.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3a-04", o: "c3a", type: "mc", marks: 2, diff: 1,
      stem: "A control in which the last digit of an account code is calculated from the other digits, so that a mistyped code is rejected, is a ________.\nWhich words correctly complete this sentence?",
      options: ["check digit", "hash total", "range check", "control total"],
      answer: 0,
      wrong: { 1: "A hash total adds up a field across a batch; it does not test a single code.", 2: "A range check tests whether a value lies within limits, not whether a code is valid.", 3: "A control total adds up the values in a batch to prove completeness." },
      why: "A check digit is derived from the other digits by a formula; when a code is mistyped the digit no longer fits, and the system rejects it.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3a-05", o: "c3a", type: "mc", marks: 2, diff: 2,
      stem: "Before a batch of supplier invoices is input, a clerk adds up the supplier account numbers on them. The system adds up the same field after input, and the two totals are compared. The figure has no meaning in itself. What is this control?",
      options: ["A sequence check", "A missing data check", "A hash total", "An existence check"],
      answer: 2,
      wrong: { 0: "A sequence check looks for gaps or repeats in document numbers.", 1: "A missing data check makes sure every required field of a record is filled in.", 3: "An existence check compares a code with the master file to see that it exists." },
      why: "A hash total is a total of a field with no meaning, such as account numbers; agreeing it before and after input shows every item was input correctly.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3a-06", o: "c3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are controls over master file (standing) data?",
      options: [
        "Changes to supplier bank details authorised by a senior manager",
        "A range check on the quantities on sales invoices",
        "A report of all changes to the price file, reviewed by the sales director",
        "Batch totals of cash receipts input",
        "Daily back-up of the day's transaction files"
      ],
      answer: [0, 2],
      wrong: { 1: "A range check validates transaction data as it is input, not standing data.", 3: "Batch totals control the input of transactions, not master file data.", 4: "Back-ups are a general control protecting all data, not a control over changes to standing data." },
      why: "Standing data such as bank details and prices is used for many transactions, so changes must be authorised and a report of changes reviewed by someone independent.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3a-07", o: "c3a", type: "mc", marks: 2, diff: 2,
      stem: "At Jorvane Co the IT manager writes changes to the payroll program and puts them into use the same day. No one else tests or approves the changes. Which type of control is deficient?",
      options: ["Application controls over input", "Output controls over payroll reports", "Processing controls over the payroll run", "General controls over program changes"],
      answer: 3,
      wrong: { 0: "Nothing is said about how pay data is entered; the weakness is in how programs are changed.", 1: "Output controls concern the review and distribution of reports, which is not described.", 2: "Processing controls check that a run is complete and accurate, which is not described." },
      why: "Developing and changing programs is an area of general IT controls: changes should be tested and approved by someone independent before they go live.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3a-08", o: "c3a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about IT controls.\n1 General IT controls apply across the applications that run in an IT environment.\n2 Application controls are always performed manually by users.\nWhich statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: many application controls, such as validation checks, are automated.", 2: "Statement 2 is wrong, as application controls may be automated or manual.", 3: "Statement 1 is right: general controls support every application in the environment." },
      why: "General controls cover the whole IT environment. Application controls may be automated, such as a check digit, or manual, such as a clerk reviewing an exception report.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3a-09", o: "c3a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a general IT control?",
      options: ["Locks on the server room door", "Off-site storage of back-ups", "Review of an exception report of credit notes", "Separating programmers from computer operators"],
      answer: 2,
      wrong: { 0: "Physical security of the IT environment is a general control.", 1: "Back-up and recovery is a general control.", 3: "Segregating IT duties is a general control." },
      why: "Reviewing an exception report of credit notes checks the transactions of the sales system, so it is an application control, not a general control.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3a-10", o: "c3a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about IT controls true or false?",
      rows: [
        "If general controls are weak, the auditor may be unable to rely on application controls",
        "A check that rejects any record with a required field left blank is an input control",
        "A range check proves that an input figure is correct",
        "Back-up and recovery procedures are application controls"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Application controls depend on sound general controls. A check for blank fields validates data as it is input. A range check only proves a figure is within limits, and back-ups are general controls.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3a-11", o: "c3a", type: "mc", marks: 2, diff: 1,
      stem: "Pellmore Co's order system refuses any order for more than 500 units of one product, as no customer has ever ordered more. What type of check is this?",
      options: ["Existence check", "Range (limit) check", "Check digit", "Sequence check"],
      answer: 1,
      wrong: { 0: "An existence check compares a code with a master file; it does not test quantities.", 2: "A check digit validates a code, not a quantity.", 3: "A sequence check looks for gaps in document numbers." },
      why: "A range or limit check rejects a value outside set limits, here any quantity above 500 units.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3a-12", o: "c3a", type: "mc", marks: 2, diff: 1,
      stem: "When a clerk enters a product code that is not on the product master file, the system rejects the line. This is ________.\nWhich words correctly complete this sentence?",
      options: ["a format check", "a hash total", "a range check", "an existence check"],
      answer: 3,
      wrong: { 0: "A format check tests the type of characters entered, not whether the code is on file.", 1: "A hash total is a batch total of a meaningless field.", 2: "A range check tests whether a value lies between limits." },
      why: "An existence check compares the code entered with the master file and rejects any code that does not exist on it.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3a-13", o: "c3a", type: "mc", marks: 2, diff: 2,
      stem: "Comparing the total of a file before an update run, plus the transactions processed, with the total after the run is an example of ________.\nWhich words correctly complete this sentence?",
      options: ["an input control", "an access control", "a processing control", "a general control"],
      answer: 2,
      wrong: { 0: "Input controls work as data is entered, before processing.", 1: "Access controls restrict who can use the system.", 3: "The check works on one application's update run, so it is an application control." },
      why: "Run-to-run control totals show that a file was updated completely and accurately during processing, so they are processing controls.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3a-14", o: "c3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO controls would best reduce the risk that unauthorised staff change payroll data?",
      options: [
        "Unique passwords for each user, changed regularly",
        "Batch totals of hours input",
        "Access rights limited by job role, with most staff read-only",
        "A range check on hours worked",
        "Weekly back-ups stored off site"
      ],
      answer: [0, 2],
      wrong: { 1: "Batch totals prove input is complete; they do not stop unauthorised users.", 3: "A range check catches unusual hours but not who made the entry.", 4: "Back-ups help recovery after loss, not prevention of unauthorised changes." },
      why: "Access controls, unique passwords and rights limited to what each job needs, stop people without authority from changing data.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3a-15", o: "c3a", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following is an output control?",
      options: [
        "Testing a new program before it is used",
        "Agreeing output totals to input totals",
        "A check digit on product codes",
        "Fire detectors in the server room"
      ],
      answer: 1,
      wrong: { 0: "Testing new programs is a general control over systems development.", 2: "A check digit is an input validation check.", 3: "Fire detection protects the IT environment: a general control." },
      why: "Output controls check that output is complete and reasonable before it is used, for example by agreeing report totals with input totals, and limit who receives it.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3b-01", o: "c3b", type: "mc", marks: 2, diff: 1,
      stem: "A test of controls is an audit procedure designed to evaluate ________.\nWhich words correctly complete this sentence?",
      options: [
        "whether account balances and transactions in the financial statements are misstated",
        "the design of controls only",
        "how well controls operated in stopping or catching misstatements",
        "whether the accounting system is computerised"
      ],
      answer: 2,
      wrong: { 0: "Testing balances for misstatement is the job of substantive procedures.", 1: "Design and implementation are assessed in obtaining an understanding, for example by a walkthrough.", 3: "Whether a system is computerised is part of understanding it, not what a test of controls evaluates." },
      why: "Under ISA 330, tests of controls evaluate the operating effectiveness of controls in preventing, or detecting and correcting, material misstatements at the assertion level.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3b-02", o: "c3b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is a test of controls?",
      options: [
        "Obtaining confirmations of balances from customers",
        "Recalculating the depreciation charge",
        "Vouching additions to non-current assets to invoices",
        "Inspecting purchase orders for an authorised signature"
      ],
      answer: 3,
      wrong: { 0: "A confirmation gives evidence about the balance itself: a substantive procedure.", 1: "Recalculating a figure tests its accuracy: a substantive procedure.", 2: "Vouching additions to invoices tests the existence and cost of assets: a substantive procedure." },
      why: "Looking for the signature that shows an order was authorised gives evidence that the authorisation control operated, so it is a test of controls.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3b-03", o: "c3b", type: "match", marks: 2, diff: 2,
      stem: "Is each procedure a test of controls or a substantive procedure?",
      rows: [
        "Observing two staff open the post and list receipts",
        "Agreeing the year-end bank balance to the bank's confirmation",
        "Inspecting the bank reconciliation for the reviewer's signature",
        "Recalculating the accrual for electricity"
      ],
      cols: ["Test of controls", "Substantive procedure"],
      answer: [0, 1, 0, 1],
      why: "Observing post opening and inspecting for a review signature give evidence that controls operated. Agreeing a balance to a confirmation and recalculating an accrual test the figures themselves.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3b-04", o: "c3b", type: "mc", marks: 2, diff: 1,
      stem: "'Goods are sold only to customers who are likely to pay' is ________.\nWhich words correctly complete this sentence?",
      options: ["a control activity", "a test of controls", "a substantive procedure", "a control objective"],
      answer: 3,
      wrong: { 0: "A control activity is the check itself, such as a credit check; this sentence states the aim.", 1: "A test of controls is done by the auditor to see whether a control worked.", 2: "A substantive procedure tests a figure in the financial statements." },
      why: "A control objective states what the system must achieve to stop a misstatement; a credit check would be the control activity that meets it.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3b-05", o: "c3b", type: "mc", marks: 2, diff: 3,
      stem: "Consider these statements.\n1 Indirect controls, such as the control environment, support other controls but are not usually precise enough on their own to stop a misstatement in an assertion.\n2 Matching each invoice with its order and goods received note before posting is an indirect control.\nWhich statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: a three-way match is precise enough to catch a misstated invoice, so it is a direct control.", 2: "Statement 2 is wrong, so both cannot be right.", 3: "Statement 1 correctly describes indirect controls." },
      why: "Direct controls address a risk at the assertion level, as a three-way match does. Indirect controls, such as the control environment and monitoring, support them.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3b-06", o: "c3b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is an indirect control?",
      options: [
        "Matching dispatch notes to sales invoices",
        "Authorisation of each credit note by the sales manager",
        "A check digit on customer account codes",
        "A code of conduct backed by the board's example"
      ],
      answer: 3,
      wrong: { 0: "Matching dispatch notes to invoices catches unbilled sales: a direct control.", 1: "Authorising each credit note prevents invalid credits: a direct control.", 2: "A check digit stops a wrong account code: a direct control." },
      why: "A code of conduct is part of the control environment. It supports other controls but cannot by itself prevent or catch a specific misstatement, so it is indirect.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3b-07", o: "c3b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about enquiry as a test of controls are correct?",
      options: [
        "Enquiry gives the most reliable evidence about a control",
        "Enquiry alone is not enough to show a control operated effectively",
        "Enquiry is never used when testing controls",
        "Enquiry should be combined with inspection, observation or reperformance",
        "Enquiry of staff makes reperformance unnecessary"
      ],
      answer: [1, 3],
      wrong: { 0: "Oral answers from staff are among the least reliable evidence.", 2: "Enquiry is used, but it must be supported by other procedures.", 4: "Staff saying a control works does not show that it did." },
      why: "ISA 330 says enquiry alone is not sufficient to test operating effectiveness; it is combined with inspection, observation or reperformance.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3b-08", o: "c3b", type: "num", marks: 2, diff: 1,
      stem: "The auditor of Brantwick Co tests 80 purchase invoices for a manager's initials showing they were approved. Two invoices have no initials. What is the deviation rate found? Give your answer as a percentage to one decimal place.",
      answer: { value: 2.5, dp: 1, unit: "%" },
      steps: ["Deviation rate = deviations ÷ sample size x 100.", "2 ÷ 80 x 100 = 2.5%."],
      why: "The deviation rate is the share of items tested in which the control was not carried out; it is compared with the rate the auditor can tolerate.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3b-09", o: "c3b", type: "mc", marks: 2, diff: 2,
      stem: "The auditor planned to rely on Drewsby Co's credit checks and could tolerate a deviation rate of 3%. In a sample of 60 orders, six had no credit check. What should the auditor do?",
      options: [
        "Rely on the control as planned, as the sample is small",
        "Conclude the control is not effective and do more substantive work",
        "Ask management to adjust receivables by the six orders",
        "Test the same 60 orders a second time to confirm that the result is right"
      ],
      answer: 1,
      wrong: { 0: "A 10% deviation rate is far above the 3% tolerable rate, so reliance is not justified.", 2: "A deviation is a failure of a control, not a misstatement to be adjusted.", 3: "Retesting the same items cannot change the result; a wider or different response is needed." },
      why: "Six in 60 is 10%, above the tolerable rate, so the control did not operate effectively. The auditor cannot rely on it, increases substantive procedures and reports the deficiency.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3b-10", o: "c3b", type: "mc", marks: 2, diff: 1,
      stem: "Following a few transactions through a system from start to finish to confirm the auditor's record of it, and that its controls are in place, is ________.\nWhich words correctly complete this sentence?",
      options: ["a dual-purpose test", "a substantive analytical procedure", "a test of the whole year's controls", "a walkthrough"],
      answer: 3,
      wrong: { 0: "A dual-purpose test gives evidence on a control and a figure from the same items.", 1: "Analytical procedures compare figures and relationships, not documents in a system.", 2: "A few transactions cannot show that controls worked throughout the year." },
      why: "A walkthrough confirms the auditor's understanding of a system and that its controls have been implemented; it does not test operating effectiveness over the period.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3b-11", o: "c3b", type: "mc", marks: 2, diff: 2,
      stem: "In which situation must the auditor perform tests of controls?",
      options: [
        "Whenever the client's directors ask for them",
        "On every control in every system of every client, whatever the risks found",
        "When it plans to rely on them, or substantive work alone is not enough",
        "Only when the client is a listed company"
      ],
      answer: 2,
      wrong: { 0: "The auditor decides its own approach; the directors cannot require tests of controls.", 1: "The auditor tests only the controls it intends to rely on or must test.", 3: "The requirement applies to every audit under ISA 330, listed or not." },
      why: "ISA 330 requires tests of controls when the risk assessment assumes controls operate effectively, or when substantive procedures alone cannot provide sufficient appropriate evidence.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3b-12", o: "c3b", type: "mc", marks: 2, diff: 3,
      stem: "The auditor of Sellarby Co tested sales controls at an interim visit covering the first eight months of the year and found them effective. What should it do about the last four months?",
      options: [
        "Nothing: controls found effective at interim can be assumed for the year",
        "Find out about changes to the controls since then and decide on further tests",
        "Rely on a written representation that the controls did not change",
        "Abandon reliance on controls and test the period by substantive work only"
      ],
      answer: 1,
      wrong: { 0: "Evidence about eight months does not cover the remaining four months of the period of reliance.", 2: "A representation alone is not enough evidence that controls kept working.", 3: "There is no reason to drop reliance; the auditor needs evidence for the rest of the period." },
      why: "When controls are tested at an interim date, the auditor obtains evidence about significant changes in the remaining period and decides what further evidence about those months is needed.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3b-13", o: "c3b", type: "match", marks: 2, diff: 1,
      stem: "Match each test of controls to the method it uses.",
      rows: ["Watching the cashier lock the safe at the end of the day", "Looking for the manager's signature on approved orders", "Preparing the bank reconciliation again and comparing it with the client's"],
      cols: ["Observation", "Inspection", "Reperformance"],
      answer: [0, 1, 2],
      why: "Watching a control being done is observation; examining documents for evidence of it is inspection; doing the control again independently is reperformance.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3b-14", o: "c3b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following gives the LEAST reliable evidence that a control operated during the year?",
      options: [
        "Reperforming the control for a sample of items",
        "Inspecting signed documents from across the year",
        "Asking the clerk who performs the control",
        "Using test data to see whether the system rejects invalid items"
      ],
      answer: 2,
      wrong: { 0: "Reperformance is generated by the auditor itself and is highly reliable.", 1: "Documentary evidence from the whole year is more reliable than a spoken answer.", 3: "Test data shows directly how the system's controls respond." },
      why: "Enquiry of the person who performs a control is oral evidence from inside the client and may be biased or mistaken, so on its own it is the least reliable.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3b-15", o: "c3b", type: "mc", marks: 2, diff: 2,
      stem: "If tests of controls show that controls operated effectively, the auditor may ________.\nWhich words correctly complete this sentence?",
      options: [
        "carry out no substantive procedures at all",
        "reduce, but not remove, substantive procedures",
        "issue a separate report on the controls",
        "increase the sample sizes for substantive tests"
      ],
      answer: 1,
      wrong: { 0: "Substantive procedures are always needed for each material class of transactions, balance and disclosure.", 2: "An audit of financial statements does not report on the effectiveness of controls.", 3: "Effective controls lower control risk, so substantive samples can be smaller, not larger." },
      why: "Effective controls lower the risk of material misstatement, so less substantive evidence is needed; but ISA 330 still requires substantive procedures for each material area.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3c-01", o: "c3c", type: "mc", marks: 2, diff: 1,
      stem: "Which control best meets the objective that all goods dispatched are invoiced?",
      options: [
        "Credit checks on all new customers",
        "Monthly statements sent to customers",
        "An authorised price list held on the system and used for every invoice",
        "Numbered dispatch notes matched to invoices, with gaps followed up"
      ],
      answer: 3,
      wrong: { 0: "Credit checks address the risk of selling to customers who will not pay.", 1: "Customers rarely complain about not being billed, so statements do not reveal unbilled dispatches.", 2: "A price list ensures invoices use the right prices, not that every dispatch is invoiced." },
      why: "Starting from a complete, numbered set of dispatch notes and matching each to an invoice shows that every dispatch has been billed: a completeness control.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3c-02", o: "c3c", type: "mc", marks: 2, diff: 1,
      stem: "Which control best reduces the risk of selling goods on credit to customers who will not pay?",
      options: [
        "Credit limits, set by a credit controller, checked before orders are accepted",
        "Sequentially numbered sales invoices",
        "A monthly reconciliation of the receivables ledger with its control account, reviewed",
        "Matching dispatch notes with orders"
      ],
      answer: 0,
      wrong: { 1: "Numbering invoices helps completeness of recording, not the quality of customers.", 2: "The reconciliation checks the accuracy of the ledger, not whether customers can pay.", 3: "Matching dispatches with orders shows goods were ordered, not that the customer is creditworthy." },
      why: "Credit checks and limits, set by someone independent of sales and checked before acceptance, stop orders from customers who are a poor credit risk.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3c-03", o: "c3c", type: "mr", marks: 2, diff: 2,
      stem: "Kelbrine Co's system should block any order that takes a customer over its credit limit. Which TWO are tests of this control?",
      options: [
        "Send confirmation requests to a sample of customers",
        "Using test data, enter an order that exceeds a customer's limit and see whether it is blocked",
        "Recalculate the allowance for irrecoverable receivables",
        "Inspect a sample of released orders for the credit controller's approval",
        "Agree year-end receivables to cash received after the year end"
      ],
      answer: [1, 3],
      wrong: { 0: "Confirmations test the existence of receivables: a substantive procedure.", 2: "Recalculating the allowance tests valuation: a substantive procedure.", 4: "After-date cash testing is a substantive procedure on existence and valuation." },
      why: "Test data shows whether the automated block works, and inspecting released orders for approval shows that overrides were authorised: both give evidence that the control operated.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3c-04", o: "c3c", type: "match", marks: 2, diff: 2,
      stem: "Match each risk in a sales system with the control that best addresses it.",
      rows: ["Goods sent out but never billed", "Invoices charged at out-of-date prices", "Credit notes raised to hide stolen receipts", "Customer balances posted to the wrong accounts"],
      cols: ["Price file changes authorised and reviewed", "Credit notes authorised by a manager", "Customer statements sent each month", "Dispatch notes matched to invoices"],
      answer: [3, 0, 1, 2],
      why: "Matching dispatches to invoices finds unbilled goods; controlled price files keep prices right; authorised credit notes stop false credits; customers who receive statements query wrong balances.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3c-05", o: "c3c", type: "num", marks: 2, diff: 1,
      stem: "Varden Co's sales invoices for March should be numbered 7001 to 7240 without gaps. The auditor finds 236 invoices in the sales day book for March, with no number repeated. How many invoice numbers are missing?",
      answer: { value: 4, dp: 0, unit: "invoices" },
      steps: ["Numbers in the range = 7240 − 7001 + 1 = 240.", "Missing = 240 − 236 = 4."],
      why: "A sequence check counts the numbers in the range, including both ends, and compares them with the documents found; gaps should be explained, for example as cancelled invoices.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3c-06", o: "c3c", type: "mc", marks: 2, diff: 2,
      stem: "At Rosvane Co, the sales clerks who take orders can also raise a customer's credit limit when an order would exceed it. What is the best recommendation?",
      options: [
        "Clerks should record the reason each time they raise a customer's credit limit",
        "Credit limits should be removed so orders are not delayed",
        "Only the credit controller should change limits, with a change report reviewed",
        "The auditor should circularise all customers whose limits changed"
      ],
      answer: 2,
      wrong: { 0: "Recording a reason does not stop clerks overriding the control to win sales.", 1: "Removing limits increases the risk of irrecoverable debts.", 3: "Circularisation is an audit procedure, not a control the company can introduce." },
      why: "Changing limits should be segregated from selling: the credit controller alone changes them, and a report of changes is reviewed, so limits cannot be raised to push through risky sales.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3c-07", o: "c3c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about controls in a sales system.\n1 Sending monthly statements to customers helps to reveal errors in the receivables ledger.\n2 A monthly reconciliation of the receivables ledger with the control account, reviewed by a manager, helps to find posting errors.\nWhich statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: the reconciliation finds differences between the ledger and the control account.", 1: "Statement 1 is also correct: customers query balances that look wrong.", 3: "Both statements describe valid sales controls." },
      why: "Customers who receive statements query wrong balances, and reconciling the ledger to the control account finds posting errors; both are controls over recording receivables.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3c-08", o: "c3c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a control objective of the sales system?",
      options: [
        "Goods are supplied only to customers with acceptable credit",
        "Sales are recorded in the period in which goods are dispatched",
        "Supplier invoices are matched with goods received notes",
        "Credit notes are issued only for valid reasons"
      ],
      answer: 2,
      wrong: { 0: "Selling only to good credit risks is a sales objective.", 1: "Recording sales in the right period (cut-off) is a sales objective.", 3: "Controlling credit notes is part of the sales system." },
      why: "Matching supplier invoices with goods received notes belongs to the purchases system, not to sales.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3c-09", o: "c3c", type: "mc", marks: 2, diff: 2,
      stem: "Selmondie Co's sales invoices take prices from a price file that only the sales director may change. Each month a report of changes is printed for her to review. Which is a test of this control?",
      options: [
        "Recalculate the totals on a sample of invoices",
        "Agree a sample of year-end receivables to cash received after the year end",
        "Compare this year's revenue with last year's",
        "Inspect the change reports for evidence of the sales director's review"
      ],
      answer: 3,
      wrong: { 0: "Recalculating invoice totals tests accuracy of the figures: substantive.", 1: "After-date cash testing is a substantive procedure on receivables.", 2: "Comparing revenue with last year is a substantive analytical procedure." },
      why: "Inspecting the change reports for signs of review gives evidence that the control over price changes operated during the year.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3c-10", o: "c3c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO controls best help to ensure that every customer order is recorded and met?",
      options: [
        "Sequentially numbered order forms, with a regular review of unfulfilled orders",
        "A report of changes to customer details",
        "Orders matched to dispatch notes, with outstanding orders followed up",
        "A credit check on new customers",
        "An aged receivables report reviewed monthly"
      ],
      answer: [0, 2],
      wrong: { 1: "A change report controls standing data, not whether orders are met.", 3: "Credit checks decide whether to accept an order, not whether it is fulfilled.", 4: "An aged receivables report helps collect debts after invoicing." },
      why: "Numbered orders show none are lost, and matching orders to dispatches with follow-up of outstanding ones shows each accepted order is met.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3c-11", o: "c3c", type: "mc", marks: 2, diff: 2,
      stem: "The auditor observes that goods leave the warehouse only when the gate keeper has a dispatch note approved for an accepted order. This tests a control over which objective?",
      options: [
        "Receivables are valued at the amount that will be collected",
        "Goods are dispatched only for authorised orders",
        "Revenue is recorded in the right period",
        "Cash receipts are banked promptly"
      ],
      answer: 1,
      wrong: { 0: "Valuation of receivables is addressed by credit control and aged debt review.", 2: "Cut-off is addressed by dating dispatch notes and invoices.", 3: "Banking receipts belongs to the cash system." },
      why: "Releasing goods only against an approved dispatch note for an accepted order stops goods leaving without authority.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3c-12", o: "c3c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the sales system true or false?",
      rows: [
        "Separating order taking, dispatch, invoicing and cash receipt reduces the risk of fraud",
        "Credit notes need no authorisation if they are below materiality",
        "Reviewing an aged receivables report helps identify debts that may not be paid",
        "A test of the credit check control gives direct evidence that receivables exist"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Segregation and aged debt review are sound controls. Small credit notes can still hide theft, so all need authorisation. A test of controls gives evidence about the control, not direct evidence of a balance.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3c-13", o: "c3c", type: "mc", marks: 2, diff: 2,
      stem: "At Hollinder Co, a clerk types sales invoices from dispatch notes by hand. No one checks the invoices, and the dispatch notes are not numbered. What is the main risk?",
      options: [
        "Goods may be dispatched to customers who are unlikely to pay for them",
        "Purchases may be recorded twice",
        "Payroll may include fictitious employees",
        "Some dispatches may not be invoiced, and invoices may contain errors"
      ],
      answer: 3,
      wrong: { 0: "The weakness is in invoicing, not in credit control.", 1: "Purchases are a different system.", 2: "Payroll is a different system." },
      why: "Without numbered dispatch notes, missing invoices cannot be found, and unchecked manual invoices may contain errors, so revenue and receivables may be understated or misstated.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3c-14", o: "c3c", type: "mc", marks: 2, diff: 3,
      stem: "To test whether Tarnmoor Co's control 'every dispatch is invoiced' works, from which population should the auditor select its sample?",
      options: [
        "Sales invoices in the sales day book",
        "Customer balances in the receivables ledger",
        "Goods dispatched notes in the dispatch file",
        "Cash receipts in the cash book"
      ],
      answer: 2,
      wrong: { 0: "Starting from invoices cannot find dispatches that were never invoiced.", 1: "Balances do not show dispatches that were never recorded.", 3: "Cash receipts relate to collection, not to invoicing." },
      why: "Completeness is tested in the direction from the source of the transaction: picking dispatch notes and tracing each to an invoice shows whether any dispatch was missed.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3c-15", o: "c3c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is a test of controls over sales cut-off?",
      options: [
        "Inspect the client's year-end cut-off checks for evidence of review",
        "Agree a sample of revenue transactions to signed customer orders",
        "Compare gross margin with last year",
        "Send confirmation requests to the largest customers at the year end"
      ],
      answer: 0,
      wrong: { 1: "Agreeing revenue to orders is a substantive test of occurrence.", 2: "Comparing margins is a substantive analytical procedure.", 3: "Confirmations test receivables balances substantively." },
      why: "Inspecting for evidence that dispatch notes are dated and that the client checked the last dispatches against invoices tests the cut-off control itself.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3d-01", o: "c3d", type: "mc", marks: 2, diff: 1,
      stem: "What is the main purpose of matching each supplier invoice with its purchase order and goods received note before approval?",
      options: [
        "To make sure suppliers are paid early enough to earn prompt-payment discounts",
        "To make sure only goods ordered and received are recorded and paid for",
        "To find suppliers who are not on the approved list",
        "To work out the year-end accrual for goods received"
      ],
      answer: 1,
      wrong: { 0: "Paying promptly depends on payment scheduling, not matching.", 2: "The approved list is checked when the order is placed.", 3: "Accruals come from unmatched GRNs at the year end, not from matching each invoice." },
      why: "The three-way match shows that an invoice is for goods the business ordered, that arrived, at the agreed price and quantity, so only valid liabilities are recorded and paid.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3d-02", o: "c3d", type: "mc", marks: 2, diff: 1,
      stem: "Which control best ensures that only purchases the business needs are made?",
      options: [
        "Supplier statements reconciled each month",
        "Goods received notes numbered in sequence",
        "Purchase orders authorised by a manager within set limits",
        "Paid invoices stamped 'paid'"
      ],
      answer: 2,
      wrong: { 0: "Statement reconciliations check the payables ledger after purchases are made.", 1: "Numbered GRNs help record all goods received, not decide whether to buy.", 3: "Stamping invoices stops paying twice, not unnecessary buying." },
      why: "Authorisation of orders by a manager with authority, within limits, means goods are bought only when there is a genuine business need.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3d-03", o: "c3d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO are tests of controls over the recording of goods received?",
      options: [
        "Inspect a sample of goods received notes for evidence of matching with orders and invoices",
        "Obtain supplier statements and reconcile them to the payables ledger",
        "Review the sequence of goods received notes and ask how any gaps were dealt with",
        "Agree year-end payables to payments after the year end",
        "Recalculate the accrual for goods received not invoiced"
      ],
      answer: [0, 2],
      wrong: { 1: "When the auditor reconciles supplier statements itself, it is a substantive procedure on payables.", 3: "After-date payment testing is a substantive procedure for completeness.", 4: "Recalculating an accrual tests a figure: substantive." },
      why: "Inspecting GRNs for evidence of matching and reviewing the client's handling of sequence gaps give evidence that the controls over recording receipts operated.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3d-04", o: "c3d", type: "match", marks: 2, diff: 2,
      stem: "Match each risk in a purchases system with the control that best addresses it.",
      rows: ["Paying a supplier twice for the same invoice", "Goods received but no liability recorded at the year end", "Payments to a fictitious supplier", "Buying from suppliers who charge too much"],
      cols: ["Approved supplier list", "Unmatched GRNs reviewed and accrued", "Invoices marked 'paid' when paid", "Independent set-up of new suppliers"],
      answer: [2, 1, 3, 0],
      why: "Marking invoices paid stops duplicates; reviewing unmatched GRNs captures unrecorded liabilities; independent supplier set-up stops fictitious suppliers; an approved list keeps buying to vetted suppliers.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3d-05", o: "c3d", type: "mc", marks: 2, diff: 2,
      stem: "Draymont Co's buyers may order from any supplier they choose, and anyone in the purchasing team can add a supplier to the system. What is the best recommendation?",
      options: [
        "Buyers should get three written quotes for every order, however small it is",
        "Only staff outside purchasing should add suppliers, from an approved list",
        "All orders should be paid in cash on delivery",
        "The finance director should place every order personally"
      ],
      answer: 1,
      wrong: { 0: "Three quotes for every small order is costly and does not stop fictitious suppliers.", 2: "Paying in cash on delivery adds risk and does not control who suppliers are.", 3: "The director placing every order is impractical and removes segregation." },
      why: "An approved supplier list, maintained by someone independent of buying, keeps buying to vetted suppliers and stops buyers setting up fictitious ones.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3d-06", o: "c3d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about controls in a purchases system.\n1 Only staff independent of purchasing should add new suppliers to the master file.\n2 Supplier statement reconciliations performed each month by the client help ensure payables are complete.\nWhich statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also right: reconciling to supplier statements reveals invoices not yet recorded.", 1: "Statement 1 is also right: independent set-up prevents fictitious suppliers.", 3: "Both are sound purchases controls." },
      why: "Independent supplier set-up guards against fictitious suppliers, and reconciling supplier statements to the ledger reveals unrecorded invoices, supporting completeness.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3d-07", o: "c3d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a test of controls over purchases?",
      options: [
        "Inspect purchase orders for an authorised signature",
        "Inspect invoices for the stamp showing they were matched",
        "Using test data, try to post an invoice with no matching order",
        "Agree year-end payables balances to supplier statements"
      ],
      answer: 3,
      wrong: { 0: "Inspecting for authorisation gives evidence the control operated.", 1: "Inspecting for evidence of matching tests the three-way match.", 2: "Test data tests whether the system rejects unmatched invoices." },
      why: "Agreeing balances to supplier statements tests the figure for payables, so it is a substantive procedure, not a test of controls.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3d-08", o: "c3d", type: "mc", marks: 2, diff: 2,
      stem: "Which control best ensures that liabilities for goods received just before the year end are recorded?",
      options: [
        "Unmatched goods received notes reviewed at the period end and accrued",
        "Authorisation of purchase orders by a manager",
        "Two senior authorisers for every supplier payment run in the final month",
        "An approved supplier list"
      ],
      answer: 0,
      wrong: { 1: "Order authorisation controls whether to buy, not whether liabilities are recorded.", 2: "Payment authorisation controls cash out, not completeness of liabilities.", 3: "An approved list controls who is used, not recording." },
      why: "Goods received but not yet invoiced are a liability; reviewing unmatched GRNs at the period end and accruing them makes payables complete.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3d-09", o: "c3d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO are controls over payments to suppliers?",
      options: [
        "Credit checks on new customers",
        "Weekly back-ups of the payables ledger",
        "The payment list authorised by a second senior person before release",
        "Supporting invoices marked 'paid' to prevent paying twice",
        "A range check on sales quantities"
      ],
      answer: [2, 3],
      wrong: { 0: "Credit checks belong to the sales system.", 1: "Back-ups are a general IT control, not a payment control.", 4: "A range check on sales is an application control in the sales system." },
      why: "A second authoriser reviews payments against approved invoices before release, and marking invoices 'paid' stops the same invoice being paid again.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3d-10", o: "c3d", type: "mc", marks: 2, diff: 1,
      stem: "Which control meets the objective that goods received are of the quality and quantity ordered?",
      options: [
        "A monthly payables control account reconciliation",
        "Goods counted and inspected on arrival and recorded on a goods received note",
        "Purchase orders numbered in sequence",
        "Approval of the payment list by the finance director"
      ],
      answer: 1,
      wrong: { 0: "The reconciliation checks ledger accuracy, not the goods.", 2: "Numbering orders helps track them, not check what arrives.", 3: "Payment approval happens later and does not check the goods." },
      why: "Checking goods on arrival and recording what came in, and its condition, on a GRN means faulty or short deliveries are found before the invoice is paid.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3d-11", o: "c3d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the purchases system true or false?",
      rows: [
        "Matching an invoice to the order alone proves the goods arrived",
        "Unmatched goods received notes at the year end may show unrecorded liabilities",
        "Segregating ordering, receiving and paying reduces the risk of fraud",
        "Inspecting paid invoices is the best test of the completeness of payables"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Only a GRN shows goods arrived. Unmatched GRNs point to liabilities not yet recorded, and segregation reduces fraud. Paid invoices are already recorded, so they cannot show what is missing.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3d-12", o: "c3d", type: "mc", marks: 2, diff: 2,
      stem: "At Penvarra Co, Lorna Haskett sets up new suppliers, posts their invoices and prepares the payment run, which the director signs without seeing the invoices. What is the main risk?",
      options: [
        "Customers may be given too much credit",
        "Inventory may be valued above net realisable value",
        "Payments may be made to fictitious suppliers",
        "Revenue may be recorded in the wrong period"
      ],
      answer: 2,
      wrong: { 0: "Customer credit belongs to the sales system.", 1: "Inventory valuation is not affected by these duties.", 3: "Revenue cut-off is a sales matter." },
      why: "One person can create a supplier, post a false invoice and include it in a payment the director signs blindly, so cash could be paid to a fictitious supplier.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3d-13", o: "c3d", type: "mc", marks: 2, diff: 2,
      stem: "Which is a test of the control that the payables ledger is reconciled each month with the control account?",
      options: [
        "Inspect a sample of the client's monthly reconciliations for evidence of review",
        "Prepare a reconciliation at the year end yourself and agree it to the trial balance",
        "Agree a sample of balances to supplier statements",
        "Compare total purchases with the prior year"
      ],
      answer: 0,
      wrong: { 1: "The auditor reconciling the year-end figure itself is a substantive procedure.", 2: "Agreeing to supplier statements is a substantive procedure.", 3: "Comparing purchases with last year is a substantive analytical procedure." },
      why: "Inspecting the client's reconciliations from across the year for evidence of preparation and review shows whether the control operated throughout the period.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3d-14", o: "c3d", type: "mc", marks: 2, diff: 3,
      stem: "The auditor tests Morrowby Co's control that every purchase order over $5,000 is approved by the operations director. In a sample of 50 such orders, 4 had no approval. The tolerable deviation rate is 5%. What should the auditor conclude?",
      options: [
        "The control is effective, as 4 is a small number",
        "The deviation rate of 8% is above tolerable, so the control cannot be relied on",
        "The deviation rate of 4% is within the tolerable rate, so the control can be relied on",
        "The four orders must be cancelled before the audit can continue"
      ],
      answer: 1,
      wrong: { 0: "The count must be compared with the sample size: 4 in 50 is 8%.", 2: "4% wrongly treats the four deviations as a percentage without dividing by the sample of 50.", 3: "The auditor does not require transactions to be cancelled; it changes its audit approach." },
      why: "4 ÷ 50 = 8%, above the tolerable 5%, so the control did not operate effectively; the auditor increases substantive work on purchases and reports the deficiency.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3d-15", o: "c3d", type: "mc", marks: 2, diff: 2,
      stem: "At the year end, Ellwarren Co has goods received notes for goods that arrived in the last week but whose invoices have not been posted. If no accrual is made, which assertion about payables is at risk?",
      options: ["Existence", "Completeness", "Rights and obligations", "Occurrence"],
      answer: 1,
      wrong: { 0: "Existence is about recorded liabilities that are not real; here real liabilities are missing.", 2: "Rights and obligations concern whether the entity owes the amounts recorded.", 3: "Occurrence is an assertion about transactions, not the risk of omission here." },
      why: "Goods received create a liability whether or not the invoice has arrived; leaving it out understates payables, a risk to completeness.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3e-01", o: "c3e", type: "mc", marks: 2, diff: 1,
      stem: "Which control best ensures that only genuine employees are paid?",
      options: [
        "Overtime approved by a supervisor",
        "Joiners added only on forms authorised by human resources",
        "A range check on hours entered",
        "Monthly reconciliation of tax deducted with tax paid"
      ],
      answer: 1,
      wrong: { 0: "Overtime approval controls hours worked, not whether employees exist.", 2: "A range check catches unusual hours, not made-up employees.", 3: "The tax reconciliation controls deductions, not the existence of employees." },
      why: "If only HR, independent of payroll, can authorise joiners, payroll staff cannot add made-up employees and collect their pay.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3e-02", o: "c3e", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is a test of controls over joiners at Coldrenna Co?",
      options: [
        "Recalculate gross pay for a sample of new employees",
        "Compare total wages with last year, adjusted for the pay rise",
        "Agree the tax liability to the payment made after the year end",
        "Inspect a sample of joiner forms for the HR manager's authorisation"
      ],
      answer: 3,
      wrong: { 0: "Recalculating pay tests the accuracy of the figures: substantive.", 1: "A proof in total is a substantive analytical procedure.", 2: "Agreeing the liability to payment is a substantive procedure." },
      why: "Looking for the HR manager's authorisation on joiner forms gives evidence that the control over adding employees operated.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3e-03", o: "c3e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO controls best reduce the risk that employees are paid for overtime they did not work?",
      options: [
        "Overtime authorised in advance by the employee's supervisor",
        "Payslips sent to employees' home addresses",
        "An exception report of overtime above a set limit, reviewed by a manager",
        "Pay rates set by human resources",
        "Annual review of the payroll software licence"
      ],
      answer: [0, 2],
      wrong: { 1: "Sending payslips home does not check hours.", 3: "Authorised rates control the rate, not the hours worked.", 4: "The licence has no effect on overtime claims." },
      why: "Prior authorisation by a supervisor and review of unusually high overtime on an exception report stop or catch claims for hours not worked.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3e-04", o: "c3e", type: "match", marks: 2, diff: 2,
      stem: "Match each payroll risk with the control that best addresses it.",
      rows: ["A leaver kept on the payroll", "An employee paid at a rate above the one agreed", "Tax deducted but not paid over", "Hours recorded for a colleague who is absent"],
      cols: ["Supervised clocking in", "Leavers removed promptly on HR notice", "Authorised rate changes with a change report reviewed", "Monthly reconciliation of tax deducted with tax paid"],
      answer: [1, 2, 3, 0],
      why: "Prompt removal of leavers on HR notice stops ghost pay; controlled rate changes stop unauthorised rates; reconciling deductions to payments shows tax is paid; supervision stops staff clocking in for others.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3e-05", o: "c3e", type: "mc", marks: 2, diff: 2,
      stem: "At Kesterton Co, leavers are removed from the payroll only when the payroll clerk remembers. Department heads tell her about leavers by phone. What is the best recommendation?",
      options: [
        "HR sends an authorised leaver form, and payroll removes the leaver at once",
        "The payroll clerk should keep a written note of every phone call she receives",
        "Leavers should be paid until the year end to keep the records simple",
        "Department heads should process leavers themselves"
      ],
      answer: 0,
      wrong: { 1: "A note of calls does not make removal prompt or independently authorised.", 2: "Paying leavers wastes cash and invites fraud.", 3: "Department heads processing leavers removes segregation from payroll." },
      why: "A formal, HR-authorised leaver form, actioned promptly, means leavers stop being paid on time and cannot be kept on as ghost employees.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3e-06", o: "c3e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about payroll.\n1 Observing employees clocking in is a substantive procedure on wages.\n2 Reviewing the payroll against the previous month and explaining changes helps a manager spot errors.\nWhich statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: observing clocking in tests a control.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is right: a comparison with last month is a useful review control." },
      why: "Observing clocking in gives evidence that the timekeeping control operates, so it is a test of controls. Comparing payrolls month to month is a sound management review.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3e-07", o: "c3e", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a control objective of the payroll system?",
      options: [
        "Employees are paid only for work done",
        "Deductions are correct and paid to the authorities on time",
        "Employees are paid at authorised rates",
        "Employees are paid at the rates of the best-paying competitor"
      ],
      answer: 3,
      wrong: { 0: "Paying only for work done is a payroll objective.", 1: "Correct deductions, paid on time, are a payroll objective.", 2: "Authorised rates are a payroll objective." },
      why: "Pay policy is a business decision. The control objectives concern paying genuine employees, at authorised rates, for work done, with correct deductions.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3e-08", o: "c3e", type: "mc", marks: 2, diff: 2,
      stem: "Which is a test of controls over changes to pay rates?",
      options: [
        "Recalculate net pay for a sample of employees using their authorised pay rates",
        "Inspect the change reports for review and agree changes to authorised forms",
        "Compare average pay per head with last year",
        "Agree the payroll total to the bank statement"
      ],
      answer: 1,
      wrong: { 0: "Recalculating net pay is substantive.", 2: "Comparing average pay is a substantive analytical procedure.", 3: "Agreeing the total to the bank is substantive evidence of payment." },
      why: "Inspecting the change report for review and agreeing changes to authorised forms gives evidence that rate changes were controlled.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3e-09", o: "c3e", type: "mc", marks: 2, diff: 2,
      stem: "Arnvelle Farm Co still pays seasonal workers in cash. Which control best reduces the risk that pay packets are taken by people who are not employees?",
      options: [
        "Making up pay packets a week early",
        "Leaving any unclaimed packets with the supervisor until they are collected",
        "Two staff hand out pay, and each worker shows identification and signs",
        "Paying everyone the same amount"
      ],
      answer: 2,
      wrong: { 0: "Making up packets early leaves cash at risk for longer.", 1: "Unclaimed packets should be returned and recorded, not left with one person.", 3: "A flat amount ignores hours worked and does not stop theft." },
      why: "Two people distributing cash, with proof of identity and a signature, makes it hard for anyone to collect pay for a person who is not there.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3e-10", o: "c3e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO are tests of controls over the authorisation of the monthly payroll?",
      options: [
        "Inspect the payroll for the finance director's signature before payment",
        "Recalculate gross pay for a sample of employees",
        "Inspect the bank payment for evidence that a second person released it",
        "Agree the year-end tax liability to the payment in the next month",
        "Compare wages with budget and investigate differences"
      ],
      answer: [0, 2],
      wrong: { 1: "Recalculation tests the figures: substantive.", 3: "Agreeing the liability to later payment is substantive.", 4: "Comparison with budget is a substantive analytical procedure when the auditor does it." },
      why: "A signature on the payroll and evidence of a second person releasing the payment show that authorisation controls operated.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3e-11", o: "c3e", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about payroll controls true or false?",
      rows: [
        "Human resources should be separate from the team that processes payroll",
        "An exception report can highlight two employees paid into one bank account",
        "Observing clocking in on one day proves the control worked all year",
        "Paying by bank transfer removes the risk of fictitious employees"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Segregating HR from payroll and exception reports are sound controls. Observation covers only the day observed, and fictitious employees can be paid by transfer as easily as in cash.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3e-12", o: "c3e", type: "mc", marks: 2, diff: 1,
      stem: "A supervisor is present while factory staff clock in, to stop staff clocking in for absent colleagues. Which objective does this control meet?",
      options: [
        "Employees are paid only for hours actually worked",
        "Deductions are paid over on time",
        "Pay rates are authorised",
        "Payroll costs are recorded in the right accounts"
      ],
      answer: 0,
      wrong: { 1: "Supervising clocking in has no effect on paying over deductions.", 2: "Rates are controlled by HR authorisation.", 3: "Coding of payroll costs is a recording control." },
      why: "Supervision stops one worker recording hours for another, so pay is based only on hours worked.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3e-13", o: "c3e", type: "mc", marks: 2, diff: 2,
      stem: "Each month the financial controller reconciles tax deducted per the payroll with the amount paid to the tax authority, and a manager reviews it. This control mainly helps ensure that ________.\nWhich words correctly complete this sentence?",
      options: [
        "only real employees are paid, and leavers are removed on time",
        "overtime is authorised",
        "deductions are paid over and the liability is complete",
        "pay rates are those agreed"
      ],
      answer: 2,
      wrong: { 0: "Real employees are controlled by HR authorisation of joiners.", 1: "Overtime is controlled by supervisor approval.", 3: "Rates are controlled by authorised changes." },
      why: "Reconciling deductions to payments shows that tax deducted has been paid over or is recorded as owing, so the liability is complete and penalties are avoided.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3e-14", o: "c3e", type: "mc", marks: 2, diff: 2,
      stem: "At Fendrick Co, Dmitri Vasko, the payroll manager, prepares the monthly payroll and approves it for payment himself. What is the best recommendation?",
      options: [
        "Dmitri should check his own work twice",
        "The payroll should be outsourced, with a new provider chosen at the start of every year",
        "Payroll should be run quarterly to reduce the work",
        "An independent senior person should review it, with exception reports, and approve it"
      ],
      answer: 3,
      wrong: { 0: "Checking his own work gives no independent review.", 1: "Changing provider every year is costly and does not give review.", 2: "Running payroll less often breaks employment terms and adds no control." },
      why: "An independent review before payment, supported by an exception report and comparison with the prior month, would catch errors or fraud by the person who prepares the payroll.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3e-15", o: "c3e", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following would the auditor of Garvesse Co treat as a test of controls rather than a substantive procedure?",
      options: [
        "Agreeing the gross pay of a sample of employees to their contracts",
        "Recalculating deductions for a sample of payslips",
        "Inspecting a sample of timesheets for the supervisor's approval",
        "Agreeing total net pay to the bank statement"
      ],
      answer: 2,
      wrong: { 0: "Agreeing pay to contracts tests the accuracy of the expense.", 1: "Recalculating deductions tests the figures.", 3: "Agreeing net pay to the bank tests the amount paid." },
      why: "A supervisor's approval on a timesheet is evidence that a control operated, so inspecting for it is a test of controls; the other procedures test amounts.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3f-01", o: "c3f", type: "mc", marks: 2, diff: 1,
      stem: "Which control best protects inventory from theft?",
      options: [
        "A regular review of slow-moving items",
        "Standard costs reviewed against actual costs",
        "Locked stores with access limited to stores staff",
        "Recording the last goods received note before the count"
      ],
      answer: 2,
      wrong: { 0: "A slow-moving review addresses valuation.", 1: "Reviewing standard costs addresses valuation.", 3: "Recording the last GRN supports cut-off." },
      why: "Physical security, locked stores and restricted access, safeguards inventory against theft.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3f-02", o: "c3f", type: "mc", marks: 2, diff: 1,
      stem: "Which is a test of controls over access to Brockenfield Co's warehouse?",
      options: [
        "Observe that entry needs a key card and that visitors sign in",
        "Test count a sample of items from the floor to the inventory records",
        "Compare inventory days with last year",
        "Agree the cost of items to purchase invoices"
      ],
      answer: 0,
      wrong: { 1: "Test counting is a substantive procedure on quantities.", 2: "Comparing inventory days is a substantive analytical procedure.", 3: "Agreeing cost to invoices tests valuation substantively." },
      why: "Observing the key card system and visitor sign-in gives evidence that access controls are in operation.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3f-03", o: "c3f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO features make continuous (perpetual) inventory counting a reliable control?",
      options: [
        "Every line is counted at least once a year on a planned rota",
        "Counts are made by the storekeeper responsible for each area",
        "Differences are investigated and adjustments authorised by someone independent",
        "Counters are given the record quantities to confirm",
        "Valuable lines are counted only at the year end"
      ],
      answer: [0, 2],
      wrong: { 1: "Counters should be independent of custody, or losses can be hidden.", 3: "Giving counters the record quantities undermines the count.", 4: "Valuable lines should be counted more often, not less." },
      why: "Full coverage on a rota, and independent investigation and authorisation of differences, make the perpetual records accurate enough to rely on.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3f-04", o: "c3f", type: "match", marks: 2, diff: 2,
      stem: "Match each inventory risk with the control that best addresses it.",
      rows: ["Damaged goods valued at full cost", "Goods received after the count included in it", "Losses hidden by stores staff", "Counted items counted again"],
      cols: ["Counts by staff independent of stores", "Counted items tagged or marked", "Damaged items noted on count sheets for review", "Last GRN number recorded and later goods kept apart"],
      answer: [2, 3, 0, 1],
      why: "Noting damaged items lets them be written down; recording the last GRN keeps cut-off; independent counters stop hidden losses; marking counted items prevents double counting.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3f-05", o: "c3f", type: "mc", marks: 2, diff: 2,
      stem: "Each quarter, Ostley Co's financial controller reviews an aged inventory report and authorises write-downs of slow-moving lines. This control mainly supports which assertion about inventory?",
      options: ["Existence", "Completeness", "Rights and obligations", "Valuation"],
      answer: 3,
      wrong: { 0: "Existence is supported by counts and physical security.", 1: "Completeness is supported by cut-off and recording controls.", 2: "Rights and obligations concern ownership of the goods." },
      why: "Slow-moving items may be worth less than cost; reviewing them and authorising write-downs keeps inventory at the lower of cost and net realisable value.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3f-06", o: "c3f", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about a year-end inventory count.\n1 Count staff should be independent of the custody of the inventory.\n2 Goods received during the count should be moved freely into areas being counted.\nWhich statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: movements during a count must be stopped or controlled.", 2: "Statement 2 is wrong, so both cannot be right.", 3: "Statement 1 is right: independent counters cannot hide losses." },
      why: "Counters independent of custody give an honest count, and movements during the count must be stopped or kept apart, or items may be missed or counted twice.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3f-07", o: "c3f", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a good control over a year-end inventory count?",
      options: [
        "Count sheets are numbered in sequence and all are returned",
        "Areas are marked once they have been counted",
        "Counters work in pairs, one counting and one recording",
        "Counters are told the system quantity before they count"
      ],
      answer: 3,
      wrong: { 0: "Numbered, returned sheets show no count is lost.", 1: "Marking areas stops double counting or missed areas.", 2: "Working in pairs gives a check on each count." },
      why: "Counts should be blind: telling counters the record quantity tempts them to agree with it rather than count.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3f-08", o: "c3f", type: "mc", marks: 2, diff: 1,
      stem: "At the year-end count, the auditor watches the count teams and checks that they follow the instructions, for example by tagging items once counted. This is ________.\nWhich words correctly complete this sentence?",
      options: [
        "a substantive test of valuation",
        "a test of controls over the count",
        "an analytical procedure",
        "an external confirmation"
      ],
      answer: 1,
      wrong: { 0: "Watching teams says nothing about the cost or net realisable value of items.", 2: "No figures are being compared.", 3: "No third party is giving evidence." },
      why: "Observing whether the count instructions are followed gives evidence that the client's count controls operate, so the count result can be relied on.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3f-09", o: "c3f", type: "mc", marks: 2, diff: 2,
      stem: "At Vexcombe Co, stores staff record goods out of the stores and also carry out the continuous counts. When counts differ from the records, they adjust the records themselves. What is the main implication?",
      options: [
        "Thefts could be hidden by adjusting the records",
        "Revenue would be recorded in the wrong accounting period",
        "Payables would be understated",
        "Depreciation would be miscalculated"
      ],
      answer: 0,
      wrong: { 1: "Revenue cut-off is not affected by who counts inventory.", 2: "Payables depend on recording purchases, not on counts.", 3: "Depreciation relates to non-current assets." },
      why: "Staff with custody who also count and adjust the records can write off goods they have taken, so losses go unnoticed and the records cannot be relied on.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3f-10", o: "c3f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO are tests of controls over continuous inventory counting?",
      options: [
        "Inspect the count schedule and records to see that all lines were counted during the year",
        "Test count items from the floor to the records at the year end",
        "Obtain confirmation of goods held by a third-party warehouse",
        "Inspect evidence that differences were investigated and adjustments authorised",
        "Compare the cost of items with recent purchase invoices"
      ],
      answer: [0, 3],
      wrong: { 1: "Test counting by the auditor is a substantive procedure on quantities.", 2: "A third-party confirmation is substantive evidence of existence.", 4: "Comparing cost with invoices tests valuation substantively." },
      why: "Checking that the rota covered every line and that differences were investigated and authorised gives evidence that the counting controls operated.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3f-11", o: "c3f", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about inventory controls true or false?",
      rows: [
        "Blind counts reduce the risk that counters simply agree with the records",
        "Continuous counting means the auditor need not test controls",
        "Accurate quantities guarantee that inventory is correctly valued",
        "Recording the last dispatch note before the count supports cut-off"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "Blind counts and recorded document numbers are sound controls. To rely on perpetual records the auditor must test the controls, and correct quantities can still be valued above net realisable value.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3f-12", o: "c3f", type: "mc", marks: 2, diff: 3,
      stem: "Rudvanne Co uses continuous counting and will not count all its inventory at the year end. When can the auditor use the perpetual records for the year-end quantities?",
      options: [
        "Whenever the directors confirm in writing that the records are accurate",
        "Only if the records were set up within the last year",
        "Only if tests show the counting and recording controls are effective",
        "Only if the auditor counts every line at the year end"
      ],
      answer: 2,
      wrong: { 0: "A written representation cannot replace evidence that the records are reliable.", 1: "The age of the records is not the test; their reliability is.", 3: "If every line were counted there would be no need to rely on the records." },
      why: "The perpetual records can stand in for a full count only if the auditor has evidence, from tests of controls such as attending some counts, that counting and recording work.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3f-13", o: "c3f", type: "mc", marks: 2, diff: 2,
      stem: "Before its count, Farvendale Co records the numbers of the last goods received note and dispatch note, and keeps goods that arrive later in a separate area. This control mainly meets which objective?",
      options: [
        "Inventory is valued at the lower of cost and net realisable value",
        "Inventory is protected from theft",
        "Receipts and dispatches are recorded in the same period as the count",
        "Slow-moving items are identified"
      ],
      answer: 2,
      wrong: { 0: "Valuation is addressed by slow-moving reviews and cost checks.", 1: "Theft is addressed by physical security.", 3: "Slow-moving items are noted by counters and in aged reports." },
      why: "Recording the last documents and separating later goods gives cut-off: goods counted match the purchases and sales recorded before the year end.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3f-14", o: "c3f", type: "mc", marks: 2, diff: 2,
      stem: "A manufacturer values inventory at standard cost. Which control best helps keep the standards close to actual cost?",
      options: [
        "Counting all finished goods lines at least twice a year",
        "Locking the finished goods store",
        "Numbering count sheets",
        "Regular review of standards against actual costs"
      ],
      answer: 3,
      wrong: { 0: "Counting checks quantities, not cost.", 1: "Physical security protects goods, not their cost.", 2: "Numbering count sheets controls the count, not cost." },
      why: "Standard costs become out of date as prices change; comparing them with actual costs and approving updates keeps the valuation reasonable.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3f-15", o: "c3f", type: "mc", marks: 2, diff: 1,
      stem: "Each month Kilnworth Co's financial controller reviews a report of inventory lines with no movement for six months, and signs to approve any write-downs. Which is a test of this control?",
      options: [
        "Inspect a sample of the monthly reports for the controller's signature and approved write-downs",
        "Compare the cost of a sample of lines with their selling prices after the year end",
        "Compare inventory holding days with last year",
        "Agree the total year-end write-down to the general ledger"
      ],
      answer: 0,
      wrong: { 1: "Comparing cost with later selling prices tests net realisable value: a substantive procedure.", 2: "Comparing holding days with last year is a substantive analytical procedure.", 3: "Agreeing the write-down to the ledger tests the recorded figure: a substantive procedure." },
      why: "Inspecting reports from across the year for the controller's signature and approved write-downs gives evidence that the review of slow-moving lines operated throughout the period.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3g-01", o: "c3g", type: "mc", marks: 2, diff: 1,
      stem: "Which control best reduces the risk that cheques received by post are stolen before they are recorded?",
      options: [
        "A monthly bank reconciliation",
        "Two people open the post together and list all receipts",
        "Authorised signatories for payments",
        "An imprest petty cash system"
      ],
      answer: 1,
      wrong: { 0: "A reconciliation may find a problem weeks later but does not protect receipts on arrival.", 2: "Signatories control payments, not receipts.", 3: "Imprest controls petty cash." },
      why: "Having two people open the post and list receipts at once means no one person can take a cheque before it is recorded.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3g-02", o: "c3g", type: "mc", marks: 2, diff: 1,
      stem: "Which is a test of controls over Hadderley Mill Co's monthly bank reconciliations?",
      options: [
        "Obtain a bank confirmation letter at the year end",
        "Count the petty cash at the year end",
        "Agree the year-end cash book balance to the trial balance and ledger",
        "Inspect a sample of reconciliations for evidence of review"
      ],
      answer: 3,
      wrong: { 0: "A bank confirmation is substantive evidence of the balance.", 1: "Counting cash is a substantive procedure.", 2: "Agreeing a balance to the trial balance tests the figure." },
      why: "Evidence across the year that reconciliations were prepared, reviewed and their items followed up shows that the control operated.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3g-03", o: "c3g", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO are good controls over petty cash?",
      options: [
        "An imprest float topped up by the total of authorised vouchers",
        "Large supplier payments made from petty cash to save bank charges",
        "The cash kept in a locked box with a single named custodian",
        "Petty cash counted only by the auditor at the year end",
        "Vouchers needed only for payments over $500"
      ],
      answer: [0, 2],
      wrong: { 1: "Large payments should go through the bank with proper authorisation.", 3: "The client should count it itself from time to time; the auditor's count is not a control.", 4: "Every payment needs a voucher, or small thefts go unnoticed." },
      why: "An imprest system limits the cash at risk and makes every payment evidenced by a voucher, and locked storage with one custodian makes responsibility clear.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3g-04", o: "c3g", type: "match", marks: 2, diff: 2,
      stem: "Match each risk with the control that best addresses it.",
      rows: ["Payment made to a fraudster's bank account", "Cash receipts kept on the premises for days", "Errors in the cash book left undetected", "Assets in the register that no longer exist"],
      cols: ["Monthly bank reconciliation, reviewed", "Daily banking of receipts", "Physical verification of assets", "Two authorisers for online payments"],
      answer: [3, 1, 0, 2],
      why: "Dual authorisation checks each payee; daily banking limits cash on site; a reviewed bank reconciliation finds cash book errors; physically checking assets finds ones that are gone.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3g-05", o: "c3g", type: "mc", marks: 2, diff: 2,
      stem: "At Callendre Co, one finance assistant can both set up and release online payments to suppliers. What is the best recommendation?",
      options: [
        "A second, senior person should authorise each payment before release",
        "The assistant should print the payment list at the end of each month for filing",
        "Online banking should be replaced by cash payments",
        "The assistant's password should be changed once a year"
      ],
      answer: 0,
      wrong: { 1: "Printing a list after payment does not stop a wrong payment.", 2: "Cash payments are less secure.", 3: "Changing the password does not stop the assistant acting alone." },
      why: "Dual authorisation means one person cannot alone make a payment; the second person checks it against approved invoices before release.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3g-06", o: "c3g", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about cash controls.\n1 Cash receipts should be banked weekly to save staff time.\n2 The person who keeps the cash book should also prepare and approve the bank reconciliation.\nWhich statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 3,
      wrong: { 0: "Statement 1 is wrong: receipts should be banked promptly, ideally daily.", 1: "Statement 2 is wrong: the reconciliation should be reviewed by someone independent.", 2: "Both statements describe weaknesses, not controls." },
      why: "Weekly banking leaves cash at risk and delays finding missing receipts, and the person keeping the cash book should not be the only one checking it.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3g-07", o: "c3g", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a good control over non-current assets?",
      options: [
        "A register recording each asset's tag number and location",
        "Physical checks of assets by staff independent of their users",
        "Board approval of capital spending above a set limit",
        "Depreciation rates chosen each year by each department manager"
      ],
      answer: 3,
      wrong: { 0: "A detailed register is a key control.", 1: "Independent physical checks confirm assets exist.", 2: "Board approval of large spending is a key control." },
      why: "Depreciation policies and useful lives should be set and reviewed centrally by a senior accountant, not left to each manager, or they will be inconsistent and open to manipulation.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3g-08", o: "c3g", type: "mc", marks: 2, diff: 1,
      stem: "Quarvelle Co's policy is that the board approves capital spending over $50,000. Which is a test of this control?",
      options: [
        "Inspect board minutes for approval of large additions",
        "Recalculate depreciation on additions",
        "Physically inspect a sample of additions",
        "Agree a sample of additions to supplier invoices and contracts"
      ],
      answer: 0,
      wrong: { 1: "Recalculating depreciation is substantive.", 2: "The auditor inspecting assets is substantive evidence of existence.", 3: "Vouching additions to invoices tests cost: substantive." },
      why: "Finding the board's approval in the minutes for large additions gives evidence that the authorisation control operated.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3g-09", o: "c3g", type: "mc", marks: 2, diff: 2,
      stem: "At Lindqvist Hire Co, the cashier receives customer payments, posts them to the receivables ledger and banks them. What fraud does this arrangement make easiest?",
      options: [
        "Inflating the value of inventory",
        "Paying fictitious employees",
        "Stealing receipts and hiding it by teeming and lading",
        "Capitalising repairs"
      ],
      answer: 2,
      wrong: { 0: "Inventory valuation is unrelated to these duties.", 1: "Payroll fraud needs access to payroll.", 3: "Capitalising repairs is an accounting misstatement, not linked to handling cash." },
      why: "A person who both handles receipts and posts the ledger can steal a receipt and cover it with later receipts from other customers: teeming and lading.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3g-10", o: "c3g", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO are tests of controls over cash received by post?",
      options: [
        "Observe the post being opened and receipts listed by two staff",
        "Obtain a bank confirmation at the year end",
        "Inspect a sample of daily remittance lists for the signatures of both staff",
        "Count the cash in the safe at the year end",
        "Review the cash book after the year end for unusual receipts"
      ],
      answer: [0, 2],
      wrong: { 1: "A bank confirmation is substantive evidence of the balance.", 3: "A cash count is substantive.", 4: "Reviewing the cash book after the year end is substantive." },
      why: "Watching the post being opened and inspecting remittance lists for both signatures give evidence that the two-person control operated.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3g-11", o: "c3g", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about controls over non-current assets true or false?",
      rows: [
        "The asset register should be reconciled regularly with the general ledger",
        "Disposals need no authorisation because they bring in cash",
        "The auditor's own inspection of assets is a test of controls",
        "A capitalisation policy helps separate assets from repairs"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "Reconciling the register and a capitalisation policy are sound controls. Disposals need authorisation, as assets could be sold cheaply or stolen, and the auditor inspecting assets is a substantive procedure.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3g-12", o: "c3g", type: "mc", marks: 2, diff: 1,
      stem: "Wexcarran Co's internal auditors check a sample of assets in the register to the factory floor each year. This control mainly addresses which assertion?",
      options: ["Completeness", "Existence", "Classification", "Presentation"],
      answer: 1,
      wrong: { 0: "Register to floor tests whether recorded assets exist; completeness would need tracing from floor to register.", 2: "Classification concerns the accounts used.", 3: "Presentation concerns how items are shown and described." },
      why: "Starting from the register and finding each asset shows that the assets recorded really exist.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3g-13", o: "c3g", type: "mc", marks: 2, diff: 2,
      stem: "Which control best ensures that a disposal of plant is properly recorded?",
      options: [
        "Board approval of the original purchase",
        "Annual review of depreciation rates",
        "Insurance of all plant at its full replacement cost, renewed yearly",
        "Written authorisation of each disposal, with the register updated"
      ],
      answer: 3,
      wrong: { 0: "Approving the purchase does not control its later disposal.", 1: "Reviewing rates affects depreciation, not disposals.", 2: "Insurance protects value but does not record disposals." },
      why: "Authorising each disposal and updating the register means the asset is removed, the proceeds are checked and the gain or loss is calculated correctly.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3g-14", o: "c3g", type: "mc", marks: 2, diff: 2,
      stem: "Which control best reduces the risk that capital spending is wrongly recorded as repairs, or repairs as assets?",
      options: [
        "A capitalisation policy, with coding reviewed by a senior accountant",
        "Physical security of the assets, such as locks, alarms and asset tags",
        "A monthly bank reconciliation",
        "Two people opening the post"
      ],
      answer: 0,
      wrong: { 1: "Security protects assets from theft, not from misclassification.", 2: "The bank reconciliation checks cash, not coding.", 3: "Opening post controls receipts." },
      why: "A clear policy and senior review of coding make sure spending that creates an asset is capitalised and repairs are expensed.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3g-15", o: "c3g", type: "mc", marks: 2, diff: 1,
      stem: "A petty cash system in which the float is topped up to a fixed amount by the total of the vouchers spent is ________ system.\nWhich words correctly complete this sentence?",
      options: ["a perpetual", "an imprest", "an accruals", "a batch"],
      answer: 1,
      wrong: { 0: "Perpetual describes inventory records updated continuously.", 2: "Accruals is an accounting basis, not a cash control.", 3: "Batch describes a way of processing transactions." },
      why: "Under an imprest system, cash plus vouchers always equals the fixed float, so a shortfall shows at once.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: [
    {
      id: "mtq-c3-01", area: "c", o: ["c3a", "c3b", "c3c"],
      scenario: "Brindleford Co sells office furniture to businesses on credit. Orders arrive through its website or by phone, and sales staff type phone orders into the sales system. The system checks every order against the customer's credit limit and holds any order that would take the customer over it, until the credit controller, Nadia Fairweather, releases it. Nadia also sets credit limits for new customers after a credit check. Goods are sent out with a sequentially numbered dispatch note, and each night the system raises invoices from the day's dispatch notes, using prices from the price file. Any sales assistant can change the prices on the price file. Customer statements are sent each month. The receivables ledger is reconciled with the control account only at the year end. The sales system is backed up each night and website upgrades are tested before release. The auditor, Ruskett Lowe & Co, plans to rely on the controls over sales.",
      items: [
        {
          id: "mtq-c3-01-1", type: "mr", marks: 2, diff: 1,
          stem: "Which TWO of the following are strengths in Brindleford Co's sales system?",
          options: [
            "Orders over the credit limit are held until the credit controller releases them",
            "Any sales assistant can change the price file",
            "Invoices are raised automatically from numbered dispatch notes",
            "The receivables ledger is reconciled with the control account only at the year end",
            "Sales staff type phone orders into the system"
          ],
          answer: [0, 2],
          wrong: { 1: "Unrestricted price changes are a deficiency: prices could be wrong or set to favour a customer.", 3: "A year-end-only reconciliation leaves errors undetected for most of the year.", 4: "Typing in orders is simply how input happens; it is not a control." },
          why: "The automated credit block with release by an independent credit controller, and invoices raised from every numbered dispatch note, are controls over credit risk and completeness.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c3-01-2", type: "mc", marks: 2, diff: 2,
          stem: "Which is the best test of controls over the credit limit check?",
          options: [
            "Send confirmation requests to all customers with large balances at the year end",
            "Using test data, enter an order over a customer's limit and see if it is held",
            "Review the aged receivables listing for old balances",
            "Recalculate the allowance for irrecoverable receivables"
          ],
          answer: 1,
          wrong: { 0: "Confirmations are a substantive procedure on the existence of receivables.", 2: "Reviewing old balances is a substantive procedure on valuation.", 3: "Recalculating the allowance is substantive." },
          why: "Test data shows directly whether the automated control holds orders over the limit, so it tests the control's operation.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c3-01-3", type: "mc", marks: 2, diff: 2,
          stem: "What is the best recommendation for the control over the price file?",
          options: [
            "Sales assistants should email the finance team after each change",
            "Prices should be typed onto each invoice by hand instead",
            "The price file should be printed and filed each year",
            "Only a senior manager should change prices, with a change report reviewed"
          ],
          answer: 3,
          wrong: { 0: "An email after the event does not stop unauthorised changes being made.", 1: "Manual pricing would add errors and remove the benefit of the system.", 2: "A yearly printout does not control changes during the year." },
          why: "Restricting changes to an authorised senior person by access rights, and reviewing a report of changes, stops wrong or favourable prices being set without approval.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c3-01-4", type: "match", marks: 2, diff: 2,
          stem: "Classify each of Brindleford Co's controls as a general IT control or an application control.",
          rows: ["Nightly back-up of the sales system", "Holding orders above the credit limit", "Invoices raised from every numbered dispatch note", "Testing website upgrades before release"],
          cols: ["General IT control", "Application control"],
          answer: [0, 1, 1, 0],
          why: "Back-ups and testing of upgrades protect the IT environment as a whole; the credit hold and invoicing from dispatch notes control the transactions of the sales application.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c3-01-5", type: "mc", marks: 2, diff: 2,
          stem: "Consider these statements about the receivables ledger reconciliation.\n1 Reconciling only at the year end means posting errors during the year may go unnoticed for months.\n2 The auditor can rely on the reconciliation as a control for the whole year.\nWhich statements are correct?",
          options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
          answer: 0,
          wrong: { 1: "Statement 2 is wrong: a single year-end reconciliation gives no control during the year.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: errors may sit undetected until the year end." },
          why: "A reconciliation done once a year cannot prevent or catch errors as they happen, so the auditor cannot rely on it for the year and should recommend monthly reconciliation with review.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    },
    {
      id: "mtq-c3-02", area: "c", o: ["c3b", "c3d", "c3e"],
      scenario: "Sallowmere Co runs a chain of garden centres. Store managers raise purchase orders on the system for up to $2,000; larger orders need the approval of the purchasing director, Owen Brackett. Goods are checked on arrival and recorded on sequentially numbered goods received notes (GRNs). An accounts clerk matches each invoice with its order and GRN before posting it, but GRNs still unmatched at the year end are not reviewed. The finance director authorises each payment run after looking at the supporting invoices. For payroll, store managers email the payroll clerk, Tilda Marsh, the names and pay rates of new seasonal staff, and she sets them up on the payroll. Staff record their hours on timesheets signed by the store manager. Tilda processes the payroll, and it is paid by bank transfer after the finance director reviews a report comparing it with the previous month.",
      items: [
        {
          id: "mtq-c3-02-1", type: "mr", marks: 2, diff: 1,
          stem: "Which TWO of the following are deficiencies in Sallowmere Co's systems?",
          options: [
            "Orders over $2,000 need the purchasing director's approval",
            "GRNs unmatched at the year end are not reviewed",
            "New staff are set up from store managers' emails by the payroll clerk",
            "Timesheets are signed by the store manager",
            "Invoices are matched with orders and GRNs before posting"
          ],
          answer: [1, 2],
          wrong: { 0: "Approval of large orders by a director is a strength.", 3: "A manager's signature on timesheets is a strength over hours worked.", 4: "The three-way match is a strength." },
          why: "Without a review of unmatched GRNs, liabilities can be left out; and setting up staff from informal emails, with no independent authorisation, lets fictitious employees be added.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c3-02-2", type: "mc", marks: 2, diff: 2,
          stem: "What is the most likely effect on the financial statements of not reviewing unmatched GRNs at the year end?",
          options: [
            "Revenue overstated",
            "Payables and purchases understated",
            "Inventory written down too far",
            "Payroll costs overstated"
          ],
          answer: 1,
          wrong: { 0: "Unmatched GRNs relate to purchases, not sales.", 2: "Missing purchase invoices do not cause a write-down of inventory.", 3: "Payroll is not affected by goods received." },
          why: "Goods received before the year end but not invoiced create a liability; if no accrual is made, payables and purchases are understated.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c3-02-3", type: "mc", marks: 2, diff: 1,
          stem: "Which is a test of the control over orders above $2,000?",
          options: [
            "Inspect orders above $2,000 for Owen Brackett's approval",
            "Agree a sample of purchases to supplier invoices and delivery notes",
            "Compare purchases with last year by store",
            "Obtain supplier statements for major suppliers"
          ],
          answer: 0,
          wrong: { 1: "Agreeing purchases to invoices tests the figures: substantive.", 2: "Comparing purchases by store is a substantive analytical procedure.", 3: "Supplier statements are substantive evidence about payables." },
          why: "Inspecting large orders for the director's approval gives evidence that the authorisation control operated.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c3-02-4", type: "match", marks: 2, diff: 2,
          stem: "Is each procedure a test of controls or a substantive procedure?",
          rows: [
            "Inspect timesheets for the store manager's signature",
            "Recalculate gross pay for a sample of staff",
            "Inspect payment runs for the finance director's signature",
            "Agree year-end payables to supplier statements"
          ],
          cols: ["Test of controls", "Substantive procedure"],
          answer: [0, 1, 0, 1],
          why: "Signatures on timesheets and payment runs are evidence that controls operated; recalculating pay and agreeing payables to statements test the amounts.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c3-02-5", type: "mc", marks: 2, diff: 2,
          stem: "What is the best recommendation for setting up new seasonal staff?",
          options: [
            "Tilda should telephone each store manager to confirm each email before she acts",
            "Store managers should set up staff on the payroll themselves",
            "Add staff only on a form authorised at head office, and review a change report",
            "Seasonal staff should be paid in cash so they are easier to track"
          ],
          answer: 2,
          wrong: { 0: "A phone call still relies on the same informal request, with no independent authorisation.", 1: "Store managers setting up staff would remove segregation from payroll.", 3: "Cash pay adds risk and does not authorise joiners." },
          why: "A standard form authorised by someone independent of the stores and payroll, and a reviewed report of new employees, stops fictitious staff being added.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    },
    {
      id: "mtq-c3-03",
      area: "c",
      o: ["c3b", "c3g", "c2b", "c4b"],
      scenario: "Hollinbrook Co runs a fleet of about 60 delivery vans from three depots. You are carrying out the interim audit for the year ending 30 June 20X7 and have recorded the following about the controls over vans, which are held as property, plant and equipment.\n\n(1) A depot manager may order a replacement van costing up to $40,000. Larger purchases need the approval of the board, recorded in the board minutes with a minute reference.\n\n(2) The assistant accountant, Bea Lunt, keeps the non-current asset register. She also posts all purchase invoices and prepares and makes the supplier payments.\n\n(3) The register is never compared with the vans actually held at the depots. The last physical check was made three years ago.\n\n(4) A van that is sold is removed from the register when the sale proceeds are received. Vans that are scrapped bring in no proceeds.\n\nVans are often moved between depots to meet demand. The finance director, Rhys Olawale, believes the controls are adequate because every van is fully insured. You have selected four vans bought this year and noted the approval recorded for each, as shown in the extract below.",
      table: {
        caption: "Vans bought in the year: extract from the register and approvals",
        head: ["Van", "Cost ($)", "Approved by", "Board minute ref"],
        rows: [
          ["V-212", "38,900", "Depot manager", "None"],
          ["V-215", "46,500", "Depot manager", "None"],
          ["V-219", "52,000", "Board", "BM 14/3"],
          ["V-223", "44,800", "Board", "None"]
        ]
      },
      items: [
        {
          id: "mtq-c3-03-1",
          type: "match",
          marks: 2,
          diff: 2,
          stem: "For each van in the extract, did the authorisation control in fact (1) operate, or is there an exception?",
          rows: ["V-212", "V-215", "V-219", "V-223"],
          cols: ["Control operated", "Exception"],
          answer: [0, 1, 0, 1],
          why: "V-212 is under $40,000, so a depot manager may approve it; V-219 has board approval with a minute reference. V-215 is over the limit with no board approval, and V-223 claims board approval but has no minute to show it.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c3-03-2",
          type: "mc",
          marks: 2,
          diff: 2,
          stem: "Which of the facts numbered (1) to (4) describe deficiencies in Hollinbrook's controls?",
          options: ["1 and 2 only", "1, 3 and 4 only", "2 and 3 only", "2, 3 and 4 only"],
          answer: 3,
          wrong: {
            0: "Fact (1) describes a control (authorisation limits); fact (3) and fact (4) are deficiencies that are missed.",
            1: "Fact (1) is a control, not a deficiency, and fact (2) is a deficiency: one person keeps the register and makes payments.",
            2: "Fact (4) is also a deficiency: scrapped vans, with no proceeds, are never removed from the register."
          },
          why: "Fact (1) sets authorisation limits, a control. Facts (2) to (4) are deficiencies: no segregation of duties, no physical check of the register, and disposals recorded only when cash arrives.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c3-03-3",
          type: "mc",
          marks: 2,
          diff: 3,
          stem: "In a three-column answer (control deficiency, control recommendation, test of control), which entry is best for fact (3)?",
          options: [
            "Recommendation: vans should be checked to the register regularly. Test: observe staff checking vans.",
            "Recommendation: stop moving vans between depots so that the register stays right. Test: inspect transfers.",
            "Recommendation: someone outside finance checks vans to the register quarterly and signs. Test: inspect the signed checks.",
            "Recommendation: the external auditor counts every van at the year end. Test: attend the count and trace every van to the register."
          ],
          answer: 2,
          wrong: {
            0: "This only restates the deficiency, with no who or when, and observation gives weaker evidence than inspecting a signed record.",
            1: "The scenario says moving vans is needed; the movement should be controlled, not stopped.",
            3: "The recommendation must be a control the client runs; the auditor's own count is a substantive procedure."
          },
          why: "A good recommendation names who does what and when; the test of control gives evidence that the recommended control operated, here by inspecting the signed quarterly checks and the follow-up of differences.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c3-03-4",
          type: "mr",
          marks: 2,
          diff: 2,
          stem: "Which TWO of the following could result from the deficiency in fact (4)?",
          options: [
            "Scrapped vans stay in the register, overstating property, plant and equipment",
            "Revenue is overstated by the proceeds of vans sold",
            "Depreciation is charged on vans already sold, overstating the depreciation expense",
            "Trade payables are understated by the cost of vans bought"
          ],
          answer: [0, 2],
          wrong: { "1": "Sale proceeds affect the profit or loss on disposal, not revenue, and the fact is about when vans leave the register.", "3": "The fact concerns disposals, not purchases, so payables are not affected." },
          why: "Vans that bring no proceeds are never removed, so PPE is overstated, and vans sold stay in the register until cash arrives, so depreciation continues to be charged on them.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c3-03-5",
          type: "mc",
          marks: 2,
          diff: 1,
          stem: "Which is the best test of the authorisation control in fact (1)?",
          options: [
            "Ask Bea Lunt whether all large van purchases are approved by the board",
            "For vans over $40,000, inspect the board minutes for their approval",
            "Observe a depot manager placing an order for a replacement van",
            "Agree a sample of vans in the register to their purchase invoices"
          ],
          answer: 1,
          wrong: {
            0: "Enquiry alone is never enough evidence that a control operated.",
            2: "Watching one order shows little, and a manager may act differently when observed; it does not test board approval.",
            3: "Agreeing cost to invoices tests the amounts: a substantive procedure, not a test of the approval."
          },
          why: "Inspecting the board minutes for each van over the limit gives documentary evidence that the authorisation control operated over the period.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: [
    {
      id: "cr-c3-01", area: "c", o: ["c3b", "c3c", "c3g"],
      scenario: "Mardenshaw Co supplies catering equipment, such as ovens, dishwashers and fridges, to restaurants and hotels. Its year ends on 31 March 20X6. You are an audit senior at Askew Merrin & Co, preparing for the interim audit, and you have recorded the sales and cash receipts system as follows.\n\nOrders. Customers order by phone or email, and sales staff enter the orders onto the sales system. The system checks each order against the customer's credit limit and blocks any order that would take the customer over it. Sales staff can override the block with a shared password when a regular customer needs goods urgently. New customers are set up by the member of the sales team who takes their first order, with a credit limit of $15,000 and no credit check, so that the sale is not lost.\n\nDispatch. For each accepted order the system prints a sequentially numbered goods dispatched note (GDN). Warehouse staff pick the goods, and the courier or the customer's driver signs the GDN when the goods are collected. A copy of each signed GDN goes to the accounts department.\n\nInvoicing. Each morning an accounts clerk, Ines Marwood, matches the GDN copies received with the orders on the system, and the system then raises an invoice using prices from the price file. The sales manager updates the price file whenever supplier prices change, and no one else reviews the changes. GDN copies that cannot be matched with an order are kept in a tray until the order is found; there are 48 in the tray at present, some from December.\n\nCredit notes. Sales staff may issue credit notes of up to $2,000 for faulty goods without approval. Credit notes are not numbered.\n\nReceivables. Statements are sent to all customers each month. The receivables ledger is reconciled with the control account each month by the credit controller, Ruth Abaye, and the financial controller reviews and signs each reconciliation. An aged receivables report is produced monthly, but overdue debts are not chased until they are 120 days old.\n\nCash receipts. Most customers pay by bank transfer, but about 15% of receipts are cheques sent by post. The receptionist opens the post alone, lists the cheques and passes them to the cashier, who banks them twice a week. The cashier also posts all receipts to the receivables ledger and prepares the monthly bank reconciliation, which the financial controller reviews and signs.\n\nThe audit manager intends to rely on the controls over sales and receivables if tests show they are working.",
      items: [
        {
          id: "cr-c3-01-1", type: "write", marks: 18, diff: 2,
          stem: "Identify and explain SIX deficiencies in Mardenshaw Co's sales and cash receipts system, and recommend a control to address each. Set out your answer in three columns: deficiency, implication and recommendation. (1 mark for each deficiency, 1 for each implication and 1 for each recommendation.)",
          guide: [
            { p: "Deficiency: sales staff can override the credit limit block using a shared password.", m: 1 },
            { p: "Implication: goods are sold to customers over their limits, who may not pay, so irrecoverable debts rise and receivables may be overstated; a shared password means no one can tell who overrode the block.", m: 1 },
            { p: "Recommendation: only the credit controller can release blocked orders, with a personal log-in; a report of overrides is reviewed by the financial controller.", m: 1 },
            { p: "Deficiency: new customers are set up by sales staff with a $15,000 limit and no credit check.", m: 1 },
            { p: "Implication: sales staff, wanting sales, may accept customers who cannot pay, giving irrecoverable debts and lost cash.", m: 1 },
            { p: "Recommendation: the credit controller sets up new customers only after a credit check (such as a credit agency report or bank reference) and sets a limit based on it.", m: 1 },
            { p: "Deficiency: 48 GDNs cannot be matched with orders, some since December, so goods have left without being invoiced.", m: 1 },
            { p: "Implication: revenue and receivables are understated and cash is never collected for these goods; cut-off may be wrong.", m: 1 },
            { p: "Recommendation: unmatched GDNs are reviewed weekly by a senior accounts person, investigated and invoiced at once; goods are dispatched only against an accepted order on the system.", m: 1 },
            { p: "Deficiency: the sales manager changes the price file with no independent review.", m: 1 },
            { p: "Implication: wrong prices, by error or to favour a customer, go on every invoice, misstating revenue and receivables.", m: 1 },
            { p: "Recommendation: price changes are authorised by the sales director in writing; the system prints a report of changes each month, checked to the authorisations by someone independent.", m: 1 },
            { p: "Deficiency: sales staff issue credit notes up to $2,000 without approval, and credit notes are not numbered.", m: 1 },
            { p: "Implication: credit notes could be issued wrongly or to hide theft of receipts, understating revenue; unnumbered notes cannot be checked for completeness.", m: 1 },
            { p: "Recommendation: all credit notes are numbered by the system, approved by the sales manager and matched to a record of goods returned, with the sequence reviewed.", m: 1 },
            { p: "Deficiency: overdue debts are not chased until they are 120 days old.", m: 1 },
            { p: "Implication: the longer debts are left, the less likely they are to be paid, so cash flow suffers and the allowance for irrecoverable receivables may be understated.", m: 1 },
            { p: "Recommendation: the credit controller chases debts as soon as they pass their terms (for example at 30 days), and stops further orders from customers with old debts.", m: 1 },
            { p: "Deficiency: the receptionist opens the post alone.", m: 1 },
            { p: "Implication: cheques could be stolen before they are recorded, and no one would know.", m: 1 },
            { p: "Recommendation: two people open the post together, list all cheques received and both sign the list, which is later agreed to the bank paying-in record.", m: 1 },
            { p: "Deficiency: cheques are banked only twice a week.", m: 1 },
            { p: "Implication: cheques are kept on the premises at risk of loss or theft, and cash reaches the bank later.", m: 1 },
            { p: "Recommendation: cheques are banked daily and kept in the safe until banked.", m: 1 },
            { p: "Deficiency: the cashier handles cheques, posts receipts to the receivables ledger and prepares the bank reconciliation.", m: 1 },
            { p: "Implication: the cashier could steal receipts and hide it by teeming and lading, or by adjusting the reconciliation.", m: 1 },
            { p: "Recommendation: receipts are posted to the ledger by someone who does not handle cash, and the bank reconciliation is prepared by someone other than the cashier.", m: 1 }
          ],
          model: "1 Deficiency: sales staff can override the credit limit block with a shared password. Implication: goods can be sold to customers who are already over their limits and may not pay, raising irrecoverable debts and overstating receivables; because the password is shared, no one can tell who made an override. Recommendation: only the credit controller should be able to release blocked orders, using a personal log-in, and the system should print a weekly report of releases for the financial controller to review.\n\n2 Deficiency: new customers are set up by the sales staff who take their first order, with a $15,000 limit and no credit check. Implication: staff who are rewarded for sales are deciding whether to give credit, so customers who cannot pay may be accepted, leading to irrecoverable debts. Recommendation: new customer accounts should be set up only by the credit controller, after a credit check such as a credit agency report, with a limit based on the result.\n\n3 Deficiency: 48 GDNs, some from December, have not been matched with orders, so the goods they cover have not been invoiced. Implication: goods have been dispatched without billing, so revenue and receivables are understated and the cash may never be collected. Recommendation: a senior accounts clerk should review unmatched GDNs weekly, find the customer and raise an invoice at once; goods should leave the warehouse only against an accepted order on the system.\n\n4 Deficiency: the sales manager changes the price file without anyone reviewing the changes. Implication: an error, or a price set low to favour a customer, would be used on every invoice, misstating revenue. Recommendation: price changes should be authorised in writing by the sales director, and a monthly system report of changes should be checked to the authorisations by someone outside sales.\n\n5 Deficiency: sales staff can issue unnumbered credit notes of up to $2,000 without approval. Implication: credit notes could be raised wrongly, or to hide the theft of a customer's payment, understating revenue and receivables, and missing notes cannot be identified. Recommendation: the system should number all credit notes; each should be approved by the sales manager and matched to a record of the goods returned, and the sequence reviewed monthly.\n\n6 Deficiency: the cashier handles cheques, posts receipts to the receivables ledger and prepares the bank reconciliation. Implication: the cashier could steal cheques and hide the theft by teeming and lading, posting later receipts to the account of the customer whose cheque was taken. Recommendation: receipts should be posted to the ledger by an accounts clerk who does not handle cash, and the bank reconciliation should be prepared by someone other than the cashier before the financial controller reviews it.\n\nOther deficiencies that could be given: the receptionist opens the post alone (two people should open it and list cheques); cheques are banked only twice a week (they should be banked daily); and overdue debts are not chased until 120 days (they should be chased as soon as they pass their terms).",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-c3-01-2", type: "write", marks: 6, diff: 2,
          stem: "Describe TWO tests of controls the auditor should perform on each of the following strengths in Mardenshaw Co's system: (i) the monthly receivables ledger control account reconciliation; (ii) the monthly bank reconciliation; (iii) the sequentially numbered GDNs signed on collection.",
          guide: [
            { p: "(i) Inspect a sample of monthly receivables reconciliations from across the year for evidence that Ruth Abaye prepared them and the financial controller signed them as reviewed.", m: 1 },
            { p: "(i) Reperform a sample of the reconciliations and check that reconciling items were investigated and cleared promptly.", m: 1 },
            { p: "(i) Discuss with the financial controller what the review involves and how differences are followed up, supported by inspection of the corrections made.", m: 1 },
            { p: "(ii) Inspect a sample of bank reconciliations for the financial controller's signature and date, showing review soon after the month end.", m: 1 },
            { p: "(ii) Reperform a sample of bank reconciliations, agreeing balances to the cash book and bank statements, and check that old reconciling items were followed up.", m: 1 },
            { p: "(iii) Inspect the GDN file (or system report) for the sequence of numbers and enquire into any gaps or cancelled GDNs.", m: 1 },
            { p: "(iii) Select a sample of GDNs and inspect them for the collector's signature.", m: 1 },
            { p: "(iii) Observe goods being collected at the warehouse to see that the driver or courier signs the GDN before the goods leave.", m: 1 },
            { p: "(iii) Trace a sample of signed GDNs to the related invoice to confirm that the GDN led to an invoice.", m: 1 }
          ],
          model: "(i) Receivables reconciliation. I would inspect a sample of the monthly reconciliations from across the year to see that each was prepared by Ruth Abaye and signed and dated by the financial controller as evidence of review. I would also reperform a sample of them, agreeing the ledger total and the control account balance, and check that any reconciling items were investigated and cleared in the following month.\n\n(ii) Bank reconciliation. I would inspect a sample of bank reconciliations for the financial controller's signature and a date shortly after the month end. I would reperform a sample, agreeing the balances to the cash book and the bank statement, and check that reconciling items, such as uncleared lodgements, cleared soon afterwards and were not carried forward for months.\n\n(iii) GDNs. I would inspect the sequence of GDN numbers on the system for gaps and ask about any missing or cancelled numbers, inspecting the cancelled GDNs. I would also select a sample of GDNs and inspect each for the signature of the courier or driver, and observe a collection at the warehouse to see that the signature is obtained before the goods leave.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-c3-01-3", type: "write", marks: 6, diff: 2,
          stem: "Explain the difference between a test of controls and a substantive procedure, giving an example of each for Mardenshaw Co's receivables, and explain why the auditor must still perform substantive procedures on receivables even if the controls tested prove effective.",
          guide: [
            { p: "A test of controls evaluates whether a control operated effectively throughout the period in preventing, or detecting and correcting, material misstatements.", m: 1 },
            { p: "Example of a test of controls: inspecting the receivables reconciliations for the financial controller's signature, or using test data to check the credit limit block.", m: 1 },
            { p: "A substantive procedure is designed to detect material misstatement in the figures at the assertion level, by tests of detail or substantive analytical procedures.", m: 1 },
            { p: "Example of a substantive procedure: confirming a sample of year-end balances with customers, or agreeing balances to cash received after the year end.", m: 1 },
            { p: "ISA 330 requires substantive procedures for each material class of transactions, account balance and disclosure, whatever the assessed risk; receivables will be material.", m: 1 },
            { p: "Controls have inherent limitations, such as human error, collusion and management override, so effective controls reduce but do not remove the risk of material misstatement.", m: 1 },
            { p: "The auditor's risk assessment is a judgement and may understate the risk, so some substantive evidence is always needed.", m: 1 },
            { p: "Tests of controls cover only a sample of items, often only up to the interim date, so they give no direct evidence about items not tested or the rest of the period.", m: 1 },
            { p: "Some assertions, such as the valuation (recoverability) of receivables at the year end, are best tested by substantive work such as after-date cash testing and reviewing old debts.", m: 1 }
          ],
          model: "A test of controls is an audit procedure designed to evaluate whether a control operated effectively throughout the period in preventing, or detecting and correcting, material misstatements. At Mardenshaw, an example is inspecting a sample of the monthly receivables reconciliations for the financial controller's signature, or using test data to check that the system blocks orders over a customer's credit limit. A substantive procedure is designed to detect material misstatement in the figures themselves, at the assertion level, through tests of detail or substantive analytical procedures. An example is sending confirmation requests to a sample of customers with year-end balances, or agreeing balances to cash received after the year end.\n\nEven if the controls prove effective, substantive procedures are still needed. ISA 330 requires the auditor to design and perform substantive procedures for each material class of transactions, account balance and disclosure, and receivables are material to Mardenshaw. Internal controls have inherent limitations: they can fail through human error or misunderstanding, be bypassed by collusion, or be overridden by management, so effective controls reduce but never remove the risk. The auditor's assessment of risk is also a judgement that may be wrong. Finally, controls give little evidence about some assertions at the year end, such as whether receivables will actually be collected, which the auditor must test directly by reviewing old debts and cash received after the year end.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    },
    {
      id: "cr-c3-02", area: "c", o: ["c3a", "c3e", "c3f"],
      scenario: "Ulverdine Co makes kitchen cabinets in one factory and employs 420 staff: 360 factory workers paid weekly and 60 salaried staff paid monthly. Its year ends on 30 June 20X6. You are an audit senior at Tovey Lark & Co, documenting the payroll and inventory systems at the interim audit.\n\nPayroll. Factory workers clock in and out at the factory gate with personal swipe cards. A supervisor watches the gate on day shifts, but not on the night shift. The clocking data feeds the payroll software, which Ulverdine bought from a software supplier this year. In busy weeks workers often do overtime: they write the extra hours on a sheet kept by the gate, and the hours are paid without approval. Joiners and leavers are notified to the payroll department on standard forms signed by the human resources manager, Petra Okonkwo, who also sets and changes pay rates. The software produces an exception report of employees whose weekly pay is above $1,200; the report is printed and filed without being reviewed. Each week the payroll supervisor, Glen Arbery, processes the payroll; after the finance director has reviewed and signed a summary comparing the payroll with the previous week and explaining changes, Glen transfers the net pay to employees. The payroll staff share one log-in to the software, and its password has not been changed since installation. The software supplier sends updates, which Glen installs as soon as they arrive.\n\nInventory. Raw materials (timber, hinges and handles) and finished cabinets are kept in separate warehouses. The raw materials store is open to anyone in the factory during the day, so that workers can collect what they need; they are meant to complete a requisition, but often do not. Finished cabinets are kept in a locked warehouse, which only warehouse staff can enter, with their key cards. Ulverdine uses continuous counting for finished goods: a team from the finance department counts lines on a rota so that every line is counted three times a year. The team investigates differences, and adjustments over $500 are approved by the financial controller. Raw materials are counted only once, at the year end, by the storekeepers. Cabinets returned by customers as damaged are put back in the finished goods warehouse and recorded at full cost. Finished goods are valued at standard cost, and the standards have not been updated for two years, although the price of timber has risen by 18% in that time.",
      items: [
        {
          id: "cr-c3-02-1", type: "write", marks: 16, diff: 2,
          stem: "Identify and explain EIGHT deficiencies in Ulverdine Co's payroll and inventory systems, and recommend a control to address each. (1 mark for each deficiency with its implication explained and 1 mark for each recommendation.)",
          guide: [
            { p: "The night shift gate is unsupervised, so workers could swipe in absent colleagues and be paid for hours not worked.", m: 1 },
            { p: "Recommendation: supervise clocking on every shift, for example by a night supervisor or CCTV at the gate, with shift attendance checked by the shift manager.", m: 1 },
            { p: "Overtime is self-recorded on a sheet and paid without approval, so workers may be paid for overtime not worked, overstating wages.", m: 1 },
            { p: "Recommendation: overtime authorised in advance by the shift supervisor and signed off on the weekly overtime record before payroll processes it.", m: 1 },
            { p: "The exception report of pay above $1,200 is filed without review, so errors or fraud in high payments go undetected.", m: 1 },
            { p: "Recommendation: the exception report is reviewed each week by the finance director or financial controller before payment, items investigated and the report signed.", m: 1 },
            { p: "Payroll staff share one log-in and the password is never changed, so changes cannot be traced to a person and anyone who learns it can change pay data.", m: 1 },
            { p: "Recommendation: each user has a personal log-in with access rights limited to their role, and passwords changed regularly and kept secret.", m: 1 },
            { p: "Glen installs software updates as they arrive without testing, so an update could corrupt the calculations or change controls without anyone knowing.", m: 1 },
            { p: "Recommendation: updates are tested (for example on a copy of the system) and approved by the IT or finance manager before being installed.", m: 1 },
            { p: "The raw materials store is open to anyone and requisitions are often skipped, so materials may be stolen or used without record, misstating inventory and costs.", m: 1 },
            { p: "Recommendation: the store is locked, with issues only by stores staff against an authorised requisition.", m: 1 },
            { p: "Raw materials are counted only at the year end, by the storekeepers who look after them, so losses are found late and could be hidden by the people responsible.", m: 1 },
            { p: "Recommendation: raw materials are counted regularly, or added to the continuous counting rota, by staff independent of the stores.", m: 1 },
            { p: "Damaged returned cabinets are put back into inventory at full cost, so inventory may be valued above net realisable value and damaged goods may be sold to customers.", m: 1 },
            { p: "Recommendation: returns are inspected on arrival, kept apart, and written down to net realisable value or scrapped with the financial controller's approval.", m: 1 },
            { p: "Standard costs are two years old while timber has risen by 18%, so inventory may be undervalued at cost and the cost of sales and margins misstated, harming pricing decisions too.", m: 1 },
            { p: "Recommendation: standard costs are reviewed at least once a year against actual costs, and updates approved by the financial controller.", m: 1 },
            { p: "The HR manager both authorises joiners and leavers and sets and changes pay rates, with no independent check of her changes, so she could add a fictitious employee or raise a rate unnoticed.", m: 1 },
            { p: "Recommendation: pay rate changes and joiners are approved by a second senior person, such as the finance director, who also reviews a report of standing data changes each month.", m: 1 }
          ],
          model: "1 Night shift clocking is unsupervised. Workers could swipe in colleagues who are absent and be paid for hours not worked, overstating wages. Ulverdine should supervise the gate on every shift, for example with a night supervisor or CCTV, and the shift manager should check attendance.\n\n2 Overtime is written on a sheet by the workers and paid without approval. Workers could claim hours they did not work. Overtime should be authorised in advance by the supervisor, who should sign the weekly overtime record before payroll processes it.\n\n3 The exception report of pay above $1,200 is filed without review. Unusually high payments, whether errors or fraud, are not investigated. The finance director should review the report each week before payment, investigate items and sign it.\n\n4 The payroll staff share one log-in, and the password has never been changed. Changes cannot be traced to anyone, and anyone who learns the password could change rates or add employees. Each user should have a personal log-in with access limited to their role, and passwords should be changed regularly.\n\n5 Software updates are installed as soon as they arrive, without testing. An update could change the pay calculations or remove controls without anyone knowing. Updates should be tested on a copy of the system and approved by the finance or IT manager before they go live.\n\n6 The raw materials store is open to anyone, and requisitions are often skipped. Materials could be stolen or used without a record, so inventory and cost of sales are misstated. The store should be locked, and materials issued only by stores staff against authorised requisitions.\n\n7 Raw materials are counted only at the year end, by the storekeepers. Losses are found only once a year, and the people who look after the materials could hide them. Raw materials should be added to the continuous counting rota and counted by the finance team.\n\n8 Damaged cabinets returned by customers are put back into inventory at full cost. Inventory may be valued above net realisable value, and damaged goods may be sent to other customers. Returns should be inspected, kept apart and written down or scrapped with the financial controller's approval.\n\nA further deficiency is that the standard costs have not been updated for two years despite an 18% rise in timber prices, so inventory and margins are misstated; standards should be reviewed against actual costs at least once a year. A candidate could also note that Petra Okonkwo both authorises joiners and sets pay rates with no independent check, so a second senior person should approve her changes.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-c3-02-2", type: "write", marks: 6, diff: 2,
          stem: "Describe TWO tests of controls the auditor should perform on each of the following strengths: (i) joiners, leavers and pay rates authorised by the human resources manager; (ii) the finance director's review of the weekly payroll summary; (iii) the continuous counting of finished goods.",
          guide: [
            { p: "(i) Select a sample of joiners and leavers during the year from the payroll records and inspect the standard forms for Petra Okonkwo's signature, dated before the change.", m: 1 },
            { p: "(i) Select a sample of pay rate changes from the software's change history, or a sample of employees' current rates, and agree them to forms authorised by the HR manager.", m: 1 },
            { p: "(i) Agree a sample of leavers' last pay dates to the leaver forms to see they were removed promptly.", m: 1 },
            { p: "(ii) Inspect a sample of weekly payroll summaries for the finance director's signature and evidence that changes were explained.", m: 1 },
            { p: "(ii) Inspect the bank payment records to confirm that each transfer was made after the date of the director's signature.", m: 1 },
            { p: "(ii) Reperform the comparison for a sample of weeks and check that significant changes were explained and the explanations are reasonable.", m: 1 },
            { p: "(ii) Discuss with the finance director what the review covers and how queries are resolved, and inspect evidence of queries raised.", m: 1 },
            { p: "(iii) Inspect the counting rota and count records to confirm every finished goods line was counted three times during the year.", m: 1 },
            { p: "(iii) Inspect a sample of count differences for evidence of investigation, and adjustments over $500 for the financial controller's approval.", m: 1 },
            { p: "(iii) Attend one or more continuous counts and observe that the finance team counts independently and follows instructions.", m: 1 }
          ],
          model: "(i) From the payroll records I would select a sample of joiners, leavers and pay rate changes made during the year. For each joiner and leaver I would inspect the standard form for Petra Okonkwo's signature, dated before the change was made, and for rate changes I would agree the change in the software's history to a form authorised by her. I would also compare leavers' last pay dates with their leaving dates to see they were removed promptly.\n\n(ii) I would inspect a sample of weekly payroll summaries for the finance director's signature and his explanations of changes from the previous week. I would then compare the date of each signature with the date of the bank transfer to confirm that pay was released only after the review.\n\n(iii) I would inspect the counting rota and count records to confirm that every finished goods line was counted three times in the year. I would select a sample of count differences and inspect the evidence that they were investigated, and check that adjustments over $500 were approved by the financial controller. I would also attend a continuous count to observe the finance team counting and following the count instructions.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-c3-02-3", type: "write", marks: 8, diff: 2,
          stem: "Ulverdine Co's payroll software is new this year. Describe FOUR general IT controls and FOUR application controls that Ulverdine should have over the payroll system.",
          guide: [
            { p: "General: personal user names and strong passwords, changed regularly, with access rights limited to each person's role.", m: 1 },
            { p: "General: software updates and program changes tested and approved before they are installed, with a record kept.", m: 1 },
            { p: "General: regular back-ups of payroll data, kept securely off site or in the cloud, with recovery tested.", m: 1 },
            { p: "General: physical security of the hardware, such as a locked server room, and anti-virus and firewall protection.", m: 1 },
            { p: "General: a disaster recovery plan so that staff can still be paid if the system fails.", m: 1 },
            { p: "General: training for payroll staff on the new software, and support agreed with the supplier.", m: 1 },
            { p: "General: controls over bringing in the new software, such as parallel running with the old system and checks that standing data was transferred completely and accurately.", m: 1 },
            { p: "Application: validation checks on input, such as range checks on hours (for example over 60 a week rejected) and existence checks on employee numbers.", m: 1 },
            { p: "Application: batch or control totals of hours from the clocking system agreed to the hours processed.", m: 1 },
            { p: "Application: exception reports (high pay, duplicate bank accounts, employees with no hours) reviewed before payment.", m: 1 },
            { p: "Application: a report of changes to standing data (rates, bank details, joiners and leavers) checked by HR to the authorised forms.", m: 1 },
            { p: "Application: processing controls, such as run-to-run totals and checks of the system's tax and deduction calculations on a sample of employees.", m: 1 },
            { p: "Application: output checks, such as the payroll total compared with the previous week and payslips sent only to the employee.", m: 1 }
          ],
          model: "General IT controls. First, each user should have a personal user name and a strong password, changed regularly, with access rights limited to what their job needs, so that only authorised staff can change payroll data and every change can be traced. Second, updates and program changes should be tested on a copy of the system and approved by a manager before they are installed, so that pay calculations are not altered by mistake. Third, payroll data should be backed up regularly and the back-ups kept off site, with recovery tested, so that pay records can be restored after a failure. Fourth, the hardware should be physically secure, for example in a locked room, and protected by anti-virus software and a firewall. A disaster recovery plan and training for staff on the new software would also help.\n\nApplication controls. First, the software should validate input, for example rejecting more than 60 hours in a week (a range check) and employee numbers not on the master file (an existence check). Second, total hours transferred from the clocking system should be agreed with the hours processed, as a control total. Third, exception reports, such as pay above $1,200, two employees paid into one bank account or employees paid with no hours recorded, should be reviewed before payment. Fourth, a report of all changes to standing data, such as new employees, pay rates and bank details, should be printed each week and checked by HR to the authorised forms.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ]
};
