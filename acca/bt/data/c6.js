// ACCA BT part C6: Internal controls. Original content (see acca/tools/FORMAT.md).
(window.ACCA_BT_DATA = window.ACCA_BT_DATA || {}).c6 = {
  lessons: {
    c6a: {
      cap: "Control and check",
      tldr: "Internal control is management's whole system for orderly running; internal check is the routine cross-checking of staff work within it.",
      icon: "shield",
      points: [
        { h: "Internal control", t: "Everything management puts in place, in finance and beyond, so the business is **run as planned**: work goes smoothly, rules are kept, **assets are protected** and the **records can be trusted**.", e: "A phone shop owner wants the shop to run as she planned. Sales should be rung up properly, staff should follow the rules, phones should not go missing, and her weekly sales figures should be true.\nEverything she sets up to make that happen is **internal control**. It includes staff rules, locks on the stock cupboard, till checks and the way the books are kept. It also covers how the shop runs day to day, not only money.\nSo internal control means all the ways management keeps the business **run as planned**, with **assets protected** and **records that can be trusted**." },
        { h: "Two parts", t: "The **control environment**: the attitude, awareness and actions of directors and managers towards control (the **tone at the top**). **Control procedures**: the specific policies and steps, such as reconciliations and authorisation limits.", e: "Picture two cafés with the same written rules. In the first, the owner checks the till every night and talks often about honesty. In the second, the owner never looks, and staff know it.\nThe owner's attitude and example is the **control environment**, often called the **tone at the top**. If the bosses take control seriously, staff do too. The written rules and steps are the **control procedures**. Examples are a rule that only the manager may approve refunds over $50 (an **authorisation limit**), or a monthly check that the bank statement agrees with the café's own cash book (a **reconciliation**). Internal control needs both parts." },
        { h: "Internal check", t: "Checks built into **everyday work** so that one person's work is **checked by someone else** or fits with theirs, catching errors and fraud **before they happen or soon after**. It is one part of internal control.", e: "In a small office, Amina types up supplier bills for payment. Before any money goes out, her colleague Tomás checks each bill against the goods that actually arrived. If Amina makes a typing mistake, or tries to pay a fake bill, Tomás is likely to notice.\nThis kind of check is built into the normal flow of work. No one has to plan a special review: the job is simply arranged so one person's work is checked by another, or must agree with another's.\nThat is **internal check**. It catches errors and fraud **before they happen or soon after**. It is only one part of the wider internal control system." },
        { h: "Why controls matter", t: "They **safeguard assets**, **prevent and detect fraud and error**, give **reliable financial information** for decisions and reports, help the business **comply with laws** and support **efficient operations** towards its objectives.", e: "Imagine a family-run hardware store. Why does it bother with controls at all?\nFirst, to **safeguard assets**: stop tools and cash from going missing. Second, to **prevent and detect fraud and error**, such as a wrong price or a dishonest worker. Third, to give **reliable financial information**, so the owners know their true profit and can make good decisions and correct reports. Fourth, to help them **comply with laws**, such as tax and safety rules. Fifth, to support **efficient operations**, so work flows smoothly.\nThese five aims together are why every business needs internal controls, not just large ones." },
        { h: "Weak controls", t: "Without them errors go uncorrected, fraud runs on for longer, the accounts may be **misstated** and managers decide on bad information. Losses and damage to **reputation** follow.", e: "Suppose a small restaurant has no controls. A waiter keeps some cash each night, and no one checks. A cook orders too much food, and no one notices. The owner's figures say the business made $10,000 profit, but the true figure is $4,000.\nBecause nothing is checked, errors are never fixed and the fraud goes on for months. The accounts are **misstated**, which means they show wrong figures. The owner decides to open a second restaurant based on false numbers.\nIn the end money is lost, and when the story gets out, customers trust the business less. That is the damage to **reputation** that weak controls can cause." },
        { h: "Effect on external audit", t: "An external auditor who finds controls well designed and working may **rely on them** and do **fewer detailed tests**. Good controls never remove the audit or the auditor's own judgement.", e: "A company's yearly accounts are checked by an **external auditor**, an independent accountant from outside the company. The auditor must decide how much checking to do.\nIf the auditor finds that the company's controls are well designed and really work, the auditor can **rely on them**. For example, if every invoice is already checked by two people, the auditor may test 30 invoices instead of 300. That means **fewer detailed tests**.\nBut good controls never remove the audit itself. The auditor still does some testing and still uses their own judgement before giving an opinion on the accounts." },
        { h: "Reasonable assurance only", t: "Even a good system gives **reasonable, not absolute**, assurance: people make mistakes, staff can collude and managers can override controls.", e: "Think of a shop where two people must sign every cheque. That is a good control. But what if the two people are friends and agree to steal together? This is called **collusion**. Or what if the owner tells staff to skip the check \"just this once\"? That is a manager overriding the control. And a tired clerk can still miss a mistake.\nSo even the best system cannot promise that nothing will ever go wrong. It gives a high level of confidence, but not total certainty.\nThat is what the exam means by **reasonable, not absolute**, assurance." },
        { h: "Wider than finance", t: "Internal control covers **operations and compliance** too, not only accounting. **Internal financial controls** are the part that protects assets and the accounting records.", e: "In a delivery company, controls are not only about money. There are rules that drivers check their vans before each trip, and rules that the company follows road-safety and employment laws. These are controls over **operations** (how the work is done) and **compliance** (keeping to laws and rules).\nThe part that deals with money and the books is narrower. Locking the cash box, matching the bank statement to the records, and approving payments are **internal financial controls**. They protect assets and keep the accounting records right.\nSo internal control is the whole picture, and internal financial controls are one piece of it." }
      ],
      visual: {
        kind: "compare", title: "Internal control and internal check",
        cols: ["Internal control", "Internal check"],
        rows: [
          { h: "Scope", cells: ["The whole system set by management", "One part: routine cross-checks between staff"] },
          { h: "Includes", cells: ["Control environment and control procedures", "Segregation and independent proof of work"] },
          { h: "Aim", cells: ["Orderly running, safe assets, reliable records", "Prevent or quickly detect errors and fraud"] },
          { h: "Example", cells: ["Board policy on approving all spending", "A second clerk checks invoice calculations"] }
        ]
      },
      terms: [
        { t: "Internal control", d: "All the controls management puts in place so the business runs as planned, its assets are protected and its records can be trusted." },
        { t: "Control environment", d: "The attitude, awareness and actions of directors and managers towards internal control." },
        { t: "Control procedures", d: "The specific policies and steps, such as authorisation and reconciliation, that carry out control." },
        { t: "Internal check", d: "Routine checks in everyday work in which one person's work is checked by, or must agree with, another person's." },
        { t: "Reasonable assurance", d: "A high but not total level of confidence that controls will achieve their aims." }
      ],
      example: {
        scenario: "At Thornbury Cycles one clerk, Gareth, takes customer payments, records them and banks them. Over a year he keeps back small sums and nobody notices.",
        steps: [
          "No internal check: no second person proves Gareth's work.",
          "Change: a second clerk records receipts and banks them, while Gareth only takes the cash.",
          "Each evening the till roll total is agreed to the cash counted and the banking slip.",
          "The owner reviews the bank reconciliation each month, showing staff that controls matter (control environment)."
        ],
        answer: "With duties split and each person's work checked by another, a shortage now shows up within a day, so assets and records are protected."
      },
      traps: [
        { wrong: "Internal check and internal control are the same.", right: "Internal check is one part of the wider system of internal control." },
        { wrong: "Good controls guarantee there is no fraud.", right: "They give reasonable assurance only; collusion and override can defeat them." },
        { wrong: "Internal control is only about the accounts.", right: "It covers operations and compliance too; financial controls are one part." },
        { wrong: "Strong controls remove the need for an external audit.", right: "The auditor may do fewer detailed tests, but the audit is still carried out." }
      ],
      check: {
        q: "Which is a main aim of internal financial control?",
        options: ["Keeping the organisation's assets safe", "Setting the price of the company's shares", "Choosing which markets to enter"],
        answer: 0,
        why: "Safeguarding assets, with complete and accurate records, is a core aim of internal financial control. Share prices and market choice are not control aims."
      }
    },
    c6c: {
      cap: "Effective controls",
      tldr: "Management owns internal control; good controls split duties, authorise, protect, check and supervise, yet collusion and override beat them.",
      icon: "lock",
      points: [
        { h: "Management is responsible", t: "The **board and management** design, run and maintain internal control and are responsible for **preventing and detecting fraud**. The board should **review the controls' effectiveness** regularly. Auditors report and advise; they do not own the controls.", e: "In a small manufacturing firm, who is in charge of making sure staff do not steal and records are correct? It is the owners and managers, not the outside accountant.\nThe **board** (the top group of directors) and managers design the controls, run them and keep them up to date. They are also responsible for **preventing and detecting fraud**. The board should look at the controls regularly and ask whether they still work.\nAuditors, internal or external, test the controls and give advice. But the controls belong to management. If the controls fail, management cannot blame the auditor." },
        { h: "Segregation and authorisation", t: "**Segregation of duties**: keep **authorising**, **recording** and **custody of assets** in different hands. **Authorisation and approval**: transactions are approved by someone with the right authority, often within set limits.", e: "In a busy shop, if one worker could order stock, record it in the books and also hold the keys to the stockroom, that worker could steal easily and hide it. So the jobs are split. One person approves orders, another records them, a third looks after the goods. That is **segregation of duties**: keeping **authorising**, **recording** and **custody of assets** apart.\n**Authorisation** means a person with the right power must approve a deal. For example, a team leader may approve spending up to $500, but anything above that needs the manager.\nBoth controls make it hard for one person to make or hide a mistake." },
        { h: "Physical and arithmetic", t: "**Physical controls**: locks, safes, restricted access and counts of cash and inventory. **Arithmetic and accounting**: checking calculations, control accounts, reconciliations and sequence checks on documents.", e: "A jewellery shop keeps rings in a locked safe, only two staff have the key, and every Friday someone counts the stock. Those are **physical controls**: locks, safes, limited access and counts of cash and goods.\nThe shop's bookkeeper also checks that sums on invoices add up, compares the bank statement with the shop's own records (a **reconciliation**), and makes sure invoice numbers run in order with none missing (a **sequence check**). These are **arithmetic and accounting** controls.\nOne kind protects the things themselves; the other checks that the figures are correct." },
        { h: "People and oversight", t: "**Supervision** of day-to-day work by a responsible official. **Personnel**: hiring staff with the right skills and character, training them. **Organisation**: clear structure and lines of responsibility. **Management controls**: budgets, reviews and internal audit.", e: "In a hotel, a duty manager walks around and watches how the front desk handles check-ins. That is **supervision**. When the hotel hires staff, it checks their references and trains them. That is a **personnel** control: the right people with the right skills.\nThe hotel has a clear chart showing who reports to whom and who is responsible for what. That is **organisation**. Finally, senior managers compare actual costs with the budget and use internal auditors to review the work. These are **management controls**.\nAll four rely on people overseeing people, rather than on locks or sums." },
        { h: "A memory aid", t: "The eight types are often remembered as **SPAMSOAP**: segregation, physical, authorisation, management, supervision, organisation, arithmetic and accounting, personnel.", e: "Eight types of control are hard to remember, so students use a made-up word: **SPAMSOAP**. Each letter starts one type.\nS is segregation of duties: split jobs between people. P is physical: locks and counts. A is authorisation: the right person approves. M is management: budgets and reviews. S is supervision: someone watches the work. O is organisation: clear structure. A is arithmetic and accounting: checking sums and reconciling. P is personnel: hiring and training good staff.\nIn the exam, if you can recall SPAMSOAP, you can list all eight control types." },
        { h: "Preventive and detective", t: "**Preventive** controls stop errors or fraud before they happen (authorisation, passwords, segregation). **Detective** controls find them afterwards (reconciliations, inventory counts, exception reports). **Corrective** controls put things right.", e: "Think about a home. A lock on the front door stops a thief getting in. That is a **preventive** control: it stops the problem before it happens. In a business, examples are needing a manager's approval or a password before a payment.\nA camera that records a break-in does not stop the thief, but it shows what happened. That is a **detective** control. In a business, examples are comparing the bank statement to the books, or counting the stock to find what is missing.\nFixing the broken window afterwards is a **corrective** control: it puts things right." },
        { h: "Features of good controls", t: "**Matched to the risk**, **worth their cost**, clearly **documented** and understood by staff, **built into** normal work, applied **consistently**, and **reviewed** and updated as the business changes.", e: "A small bakery wants good controls, but it is not a bank. It should not spend $5,000 a year on a security guard to protect $200 of flour. A good control is **matched to the risk** and **worth its cost**.\nThe rules should be written down (**documented**) so every worker understands them. They should be **built into** normal work, like a till that will not open without a sale. They should be applied **consistently**, every day, not just when the owner is watching.\nAnd when the bakery opens a second shop or starts selling online, the controls should be **reviewed** and updated." },
        { h: "Limits of control", t: "**Collusion** between staff defeats segregation; **management override** bypasses controls; **human error** and fatigue; controls designed for **routine** transactions miss unusual ones; and a control may **cost more** than it saves.", e: "A warehouse splits jobs so that one person orders goods and another receives them. But if those two people agree to cheat together, the split does not help. That is **collusion**. If the manager tells staff to skip the checks, the controls are bypassed. That is **management override**.\nPeople also make mistakes, especially when tired. Controls built for normal, daily orders (**routine** transactions) may miss a strange one-off deal.\nAnd some controls **cost more** than they save: checking every $1 stamp purchase is not worth it. These are the limits of any control system." }
      ],
      visual: {
        kind: "compare", title: "Preventive, detective, corrective",
        cols: ["What it does", "Examples"],
        rows: [
          { h: "Preventive", cells: ["Stops a problem before it happens", "Authorisation limits, passwords, segregation of duties"] },
          { h: "Detective", cells: ["Finds a problem after it happens", "Bank reconciliations, inventory counts, exception reports"] },
          { h: "Corrective", cells: ["Puts the problem right", "Correcting entries, restoring data, disciplinary action"] }
        ]
      },
      terms: [
        { t: "Segregation of duties", d: "Splitting the authorising, recording and custody of a transaction between different people." },
        { t: "Authorisation", d: "Approval of a transaction by a person with the right level of authority before it goes ahead." },
        { t: "Preventive control", d: "A control designed to stop an error or fraud happening." },
        { t: "Detective control", d: "A control designed to find an error or fraud that has already happened." },
        { t: "Collusion", d: "Two or more people acting together to get round a control." },
        { t: "Management override", d: "A manager bypassing or ignoring controls that others must follow." }
      ],
      example: {
        scenario: "At Pellham Office Supplies, Rhiannon orders stationery, signs for its delivery and approves the supplier's invoice for payment. Spare stock sits in an open corridor.",
        steps: [
          "Segregation: ordering, receiving and approving invoices are split between three people.",
          "Authorisation: orders above a set limit need the finance manager's signature.",
          "Physical: spare stock goes into a locked store with a key log.",
          "Detective: a monthly count compares stock with the records and differences are investigated."
        ],
        answer: "Pellham now has preventive controls (segregation, authorisation, locks) and a detective one (counts), though two staff working together could still get round them."
      },
      traps: [
        { wrong: "The external auditor is responsible for controls.", right: "The board and management are; the auditor reports on the accounts." },
        { wrong: "A bank reconciliation is a preventive control.", right: "It finds differences after the event, so it is detective." },
        { wrong: "Segregation of duties stops all fraud.", right: "Staff who collude can still defeat it." },
        { wrong: "More controls are always better.", right: "A control should be worth its cost and matched to the risk." }
      ],
      check: {
        q: "A locked safe for cash takings is which type of control?",
        options: ["Supervision", "Physical", "Personnel"],
        answer: 1,
        why: "Locks, safes and restricted access protect assets directly, so they are physical controls."
      }
    },
    c6e: {
      cap: "Computer controls",
      tldr: "General controls cover all information technology (IT); application controls check each system's input, processing, output and master files.",
      icon: "cpu",
      points: [
        { h: "Two kinds of IT control", t: "**General controls** apply to the **whole information technology (IT) environment** and every system in it. **Application controls** are built into **one application**, such as payroll or sales, and check its transactions.", e: "A school has many computer systems: one for pupil records, one for fees, one for staff pay. Some controls protect all of them at once, such as locking the server room and making every user log in. These are **general controls**: they cover the **whole information technology (IT) environment**.\nOther controls sit inside one program. The fees system might refuse a payment of a negative amount, or check that each pupil number exists. These are **application controls**: built into **one application** to check its own transactions.\nSo general controls protect everything; application controls check the data in one system." },
        { h: "General: access", t: "**Physical access**: locked server rooms, key cards. **Logical access**: user names, **passwords**, access rights matched to each job. **Firewalls and anti-virus** software keep out intruders and malware.", e: "In an accounting firm, the room with the computer servers is locked, and only information technology (IT) staff have a key card. That is **physical access** control. Each employee also has a user name and **password**, and can only open the files their job needs. A trainee can view client invoices but cannot change the pay rates. That is **logical access** control: control through the software, not doors.\nA **firewall** is software or equipment that blocks unwanted outside traffic, and **anti-virus** software finds harmful programs (malware). Both keep intruders out. Together these are general controls over access." },
        { h: "General: development", t: "New systems and program changes are **authorised, tested** and **documented** before they go live, and users are trained. This stops faulty or unauthorised programs reaching live data.", e: "A clothing company wants to change its online shop so it gives a 10% discount. If a programmer made the change straight on the live website without testing, a mistake could give away 100% instead.\nSo before any new system or program change goes live, a manager must **authorise** it, it is **tested** on sample data, and the change is **documented** (written down). Users are trained on the new version.\nThis general control stops faulty or unauthorised programs from touching the real, live data. It applies to all the company's systems, not just one." },
        { h: "General: back-up and continuity", t: "Regular **back-ups** held **off site** or in a separate location; a **disaster recovery** and **business continuity plan** setting out how systems and operations resume after fire, flood or attack.", e: "Imagine a small travel agency. One night a fire destroys its office and computers. If all the booking data was on those computers, the business could not recover.\nSo it makes regular **back-ups** (copies of its data) and keeps them **off site**, in another building or online, so a fire in one place does not destroy both.\nIt also writes a **disaster recovery** plan, explaining how to get the computers working again, and a **business continuity plan**, explaining how the business keeps serving customers in the meantime, after a fire, flood or cyber attack." },
        { h: "Application: input", t: "**Validation** checks: **range or limit**, **format**, **existence** (the code is on the file), **completeness**, **check digits**. **Batch totals** and **hash totals**. **Verification**: keying data twice or checking it to the source document.", e: "A payroll clerk keys in hours. **Validation** checks each: hours between 0 and 80 (a **range or limit check**); a date must be written in the right form, such as 06/12 (a **format check**). The employee number must be on the staff file (an **existence check**); no required box empty (a **completeness check**). A **check digit** is an extra digit that reveals typing errors.\nFor a batch of 20 timesheets, clerk and system each add the hours: the two **batch totals** must match. A **hash total** adds up a meaningless figure, like employee numbers, just to show nothing is missing. **Verification** means typing data twice, or comparing it with the original." },
        { h: "Validation is not correctness", t: "Validation checks data is **reasonable** and follows the rules; it cannot prove it is **right**. A valid but wrong customer code still passes. Verification compares data with its source.", e: "A shop's system checks that each customer code has six digits and exists on the customer list. A clerk means to type code 100234 but types 100243. That code also has six digits and belongs to a real customer. The system accepts it, and the bill goes to the wrong person.\n**Validation** only checks that data is **reasonable** and follows the rules. It cannot prove that the data is **right**.\nTo catch this kind of mistake, you need **verification**: comparing the entry with the original document, or having someone type it again and checking the two match." },
        { h: "Application: processing", t: "**Control totals** agreed before and after processing, **run-to-run totals** (one run's closing total is the next run's opening total) and checks that every record was processed once.", e: "A water company produces bills once a month. Before the billing run starts, it counts 1,000 customer records. After the run, it checks that exactly 1,000 bills were produced. If only 998 came out, something went wrong. These are **control totals**.\nAt the end of January, the total owed by all customers is $50,000. February's run must start from that same $50,000. This link from one run to the next is called a **run-to-run total**.\nThe system also checks that every record was processed once: no customer billed twice and none missed. These are application controls over processing." },
        { h: "Output and master files", t: "**Output**: reconcile output to input totals, review for reasonableness, send reports only to **named users**. **Master files** (standing data such as prices, pay rates, bank details): changes **authorised**, logged and **independently reviewed**.", e: "A payroll system prints the monthly pay report. Before it is sent out, someone checks that the total pay on the report matches the hours put in, and that the figures look sensible. The report goes only to **named users**, such as the finance manager, not to the whole office. These are **output** controls.\n**Master files** hold standing data: information that stays the same for a long time, such as each worker's pay rate and bank details. If someone changed a bank account to their own, every pay run would send money there. So changes must be **authorised**, logged and **independently reviewed**." }
      ],
      visual: {
        kind: "compare", title: "General and application controls",
        cols: ["General controls", "Application controls"],
        rows: [
          { h: "Scope", cells: ["The whole information technology (IT) environment", "One system, such as payroll"] },
          { h: "Protect", cells: ["Hardware, software and data generally", "Each system's transactions and records"] },
          { h: "Examples", cells: ["Passwords, testing new programs, back-ups", "Range checks, batch totals, distribution lists"] },
          { h: "Stages", cells: ["Access, development, back-up, continuity", "Input, processing, output, master files"] }
        ]
      },
      terms: [
        { t: "General controls", d: "Controls over the whole information technology (IT) environment, such as access, systems development and back-up." },
        { t: "Application controls", d: "Controls within one application over the input, processing and output of its data." },
        { t: "Check digit", d: "An extra digit calculated from a code, used to detect keying errors, such as two digits typed the wrong way round." },
        { t: "Hash total", d: "A total of a field with no meaning of its own, such as account numbers, used to check a batch is complete." },
        { t: "Verification", d: "Checking that data entered matches the source, for example by keying it twice." },
        { t: "Master file", d: "A file of standing data, such as customer details or pay rates, used again and again in processing." }
      ],
      example: {
        scenario: "Larkspur Dental keys supplier invoices into its purchase system. One clerk typed $9,000 for a $900 invoice, and last month the server failed, losing a day's work.",
        steps: [
          "Input: a limit check flags any invoice above the usual range for that supplier.",
          "Input: a batch total of invoice values is agreed after keying.",
          "Master file: changes to supplier bank details need a second person's approval.",
          "General: nightly back-ups are held off site so a failed server loses little data."
        ],
        answer: "Application controls catch keying errors in the purchase system, while the general control of back-up protects all of Larkspur's data."
      },
      traps: [
        { wrong: "Back-up is an application control.", right: "It protects the whole information technology (IT) environment, so it is a general control." },
        { wrong: "Validation proves data is correct.", right: "It shows data is reasonable; valid data can still be wrong." },
        { wrong: "A password only protects one application.", right: "Logical access control is a general control over the information technology (IT) environment." },
        { wrong: "Master file data needs little control because it rarely changes.", right: "It is used in every transaction, so one wrong change, such as bank details, affects many." }
      ],
      check: {
        q: "Keying every order into the system twice and comparing the two entries is called:",
        options: ["Encryption", "Back-up", "Verification"],
        answer: 2,
        why: "Double keying checks that the data entered matches the source, which is verification, an input control."
      }
    }
  },
  questions: [
    // c6a: internal control, internal checks and why they matter
    {
      id: "c6a-01", o: "c6a", type: "mc", marks: 1, diff: 1,
      stem: "Internal ________ is the routine arrangement in which one person's work is checked by, or must agree with, another person's.\nWhich word correctly completes this sentence?",
      options: ["control", "check", "audit"],
      answer: 1,
      wrong: { 0: "Internal control is the whole system set up by management, of which internal check is one part.", 2: "Internal audit is a function that reviews controls, not routine cross-checking within daily work." },
      why: "Internal check is built into everyday work: one person's work is checked by, or must agree with, another's, so errors and fraud are stopped or caught early. It is one part of internal control.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6a-02", o: "c6a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following best describes internal control?",
      options: [
        "Everything management puts in place so the business runs as planned",
        "The checks the external auditor makes on the year-end accounts",
        "A department that reviews controls and reports to the audit committee",
        "The checking of arithmetic in the sales ledger"
      ],
      answer: 0,
      wrong: { 1: "External audit is an independent check on the accounts, not management's own system.", 2: "This describes internal audit, which reviews the system rather than being it.", 3: "Arithmetic checks are only one control procedure within the system." },
      why: "Internal control is everything management puts in place, in finance and beyond, so the business runs as planned, its assets are protected and its records can be trusted.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6a-03", o: "c6a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are aims of an internal control system?",
      options: [
        "Safeguarding the organisation's assets",
        "Guaranteeing that no fraud can ever occur",
        "Removing the need for an external audit",
        "Keeping the accounting records complete and accurate",
        "Making the year's profit as large as possible"
      ],
      answer: [0, 3],
      wrong: { 1: "Controls give reasonable, not absolute, assurance: collusion and override can still defeat them.", 2: "An audit is still carried out; good controls may only reduce the detailed testing.", 4: "Profit is a business objective; controls support orderly running, not profit as such." },
      why: "Internal control is there so work runs smoothly, the rules are kept, assets are protected and the records can be trusted. No system can rule fraud out entirely, replace the external audit or set out to maximise profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6a-04", o: "c6a", type: "mc", marks: 1, diff: 1,
      stem: "Even a well-designed internal control system gives only ________ assurance that its aims will be met.\nWhich word correctly completes this sentence?",
      options: ["absolute", "reasonable", "independent"],
      answer: 1,
      wrong: { 0: "No system is perfect: human error, collusion and override mean assurance cannot be absolute.", 2: "Independent assurance comes from an outside check such as an audit; management's own controls are not independent of management." },
      why: "Controls can fail through mistakes, staff working together or managers overriding them, and their cost must be justified, so they give reasonable, not absolute, assurance.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6a-05", o: "c6a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about internal check true or false?",
      rows: [
        "Internal check is one part of the wider system of internal control",
        "Internal check is carried out by the external auditor",
        "Internal check aims to prevent, or detect early, errors and fraud",
        "Internal check only operates after the year-end accounts are drawn up"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Internal check is built into staff's daily work, where one person's work proves another's. It sits within internal control and works continuously to prevent or quickly find errors and fraud; the external auditor is independent of it.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6a-06", o: "c6a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct?\n(1) The control environment is the attitude, awareness and actions of directors and managers towards internal control.\n(2) Control procedures are the specific policies and steps, such as reconciliations and authorisation limits.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: it describes control procedures.", 1: "Statement 1 is also correct: it describes the control environment, the tone at the top.", 3: "Both statements describe the two parts of an internal control system correctly." },
      why: "An internal control system has two parts: the control environment (management's attitude and actions, the tone at the top) and control procedures (the specific steps that carry out control).",
      rev: ['solve', 'fact']
    },
    {
      id: "c6a-07", o: "c6a", type: "mc", marks: 1, diff: 1,
      stem: "At Kestrel Florists, one assistant takes cash from customers and a different assistant counts the till against the till roll every evening. Priya, the owner, finds that shortages are now spotted within a day. This is an example of:",
      options: ["internal check", "external audit", "management override"],
      answer: 0,
      wrong: { 1: "External audit is an independent review of the accounts, not a routine check by staff.", 2: "Override means a manager bypassing controls, the opposite of what is happening." },
      why: "One person's work (taking cash) is independently proved by another (counting the till), as part of the daily routine. That is internal check, which finds errors and fraud quickly.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6a-08", o: "c6a", type: "mc", marks: 2, diff: 2,
      stem: "Why does a strong system of internal financial control usually reduce the work of an external auditor?",
      options: [
        "The auditor may rely on tested controls and test less",
        "The law no longer requires an audit report on the accounts",
        "The directors take over responsibility for the audit opinion",
        "The auditor must accept the accounts as the directors present them"
      ],
      answer: 0,
      wrong: { 1: "Good controls do not change whether an audit is required.", 2: "The audit opinion remains the auditor's own responsibility.", 3: "The auditor still forms an independent opinion and may challenge the accounts." },
      why: "If the auditor tests controls and finds them well designed and working, there is less risk of misstatement, so fewer detailed (substantive) tests are needed. The audit itself still takes place.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6a-09", o: "c6a", type: "mr", marks: 1, diff: 1,
      stem: "Which TWO of the following are likely results of weak internal financial controls?",
      options: [
        "Fraud may continue undetected for longer",
        "The external audit will no longer be needed",
        "The financial statements may be misstated"
      ],
      answer: [0, 2],
      wrong: { 1: "Weak controls make the audit harder and may mean more testing, not less." },
      why: "Without checks, errors and fraud are not found quickly, so losses grow and the accounts may not show a true picture. Managers then decide on unreliable information.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6a-10", o: "c6a", type: "match", marks: 2, diff: 2,
      stem: "Match each control to the aim of internal control it most directly serves.",
      rows: [
        "Keeping finished goods in a locked warehouse",
        "Checking that every numbered sales invoice has been recorded",
        "Requiring staff to claim expenses under the approved expenses policy"
      ],
      cols: ["Safeguarding assets", "Complete and accurate records", "Following management policies"],
      answer: [0, 1, 2],
      why: "Locks protect physical assets. A sequence check on invoices shows that no sale is missing from the records. Making staff follow the expenses policy ensures adherence to management's policies.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6a-11", o: "c6a", type: "mc", marks: 1, diff: 2,
      stem: "The 'tone at the top' set by directors and senior managers forms part of the control ________.\nWhich word correctly completes this sentence?",
      options: ["procedures", "environment", "limits"],
      answer: 1,
      wrong: { 0: "Control procedures are specific steps such as reconciliations, not management's attitude.", 2: "Limits are the inherent weaknesses of controls, such as collusion." },
      why: "The control environment is the attitude, awareness and actions of those in charge towards control. If directors take controls seriously, staff are more likely to do so too.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6a-12", o: "c6a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT an aim of internal financial control?",
      options: [
        "Safeguarding the organisation's assets",
        "Guaranteeing that the accounts contain no errors",
        "Preventing and detecting fraud and error",
        "Producing reliable financial information for decisions"
      ],
      answer: 1,
      wrong: { 0: "Protecting assets is a central aim of financial control.", 2: "Preventing and detecting fraud and error is a central aim.", 3: "Reliable information for decisions and reports is a central aim." },
      why: "Internal financial controls aim to protect assets, prevent and detect fraud and error, and give reliable information. They give reasonable assurance only, so they cannot guarantee error-free accounts.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6a-13", o: "c6a", type: "mc", marks: 2, diff: 2,
      stem: "At Danforth Haulage, Omar is the only bookkeeper. He raises invoices, records receipts, banks the money and prepares the bank reconciliation. A fraud by him ran for two years before it was found. What does this case best show?",
      options: [
        "Controls matter only in listed companies, not in small firms",
        "Controls would have guaranteed that no fraud occurred",
        "The external auditor should have run the accounts",
        "Unchecked work lets one person's fraud go unnoticed"
      ],
      answer: 3,
      wrong: { 0: "Every organisation needs controls; small firms are often more exposed because duties are not split.", 1: "Controls give reasonable assurance, not a guarantee.", 2: "Running the accounts is management's job; an auditor must stay independent of it." },
      why: "With no segregation and no internal check, nobody proves Omar's work, so fraud can continue for a long time. This is why internal financial controls matter in every organisation.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6a-14", o: "c6a", type: "mc", marks: 1, diff: 1,
      stem: "Internal control covers an organisation's operations and its compliance with laws, as well as its financial records. Is this statement true or false?",
      options: ["True", "False"],
      answer: 0,
      wrong: { 1: "Internal control is wider than accounting: it supports orderly operations and compliance too." },
      why: "Internal control reaches beyond the accounts to operations and compliance. Internal financial controls are the part that protects assets and keeps the accounting records reliable.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6a-15", o: "c6a", type: "match", marks: 1, diff: 2,
      stem: "Is each of the following an example of internal check?",
      rows: [
        "A second clerk re-checks the first clerk's invoice calculations",
        "The board approves the five-year strategy"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1],
      why: "Internal check is routine cross-checking in daily work, where one person's work is proved by another's. Approving a strategy is a board decision, not a routine check of someone's work.",
      rev: ['solve', 'fact']
    },

    // c6c: management's responsibility and the features of effective controls
    {
      id: "c6c-01", o: "c6c", type: "mc", marks: 2, diff: 1,
      stem: "Who is responsible for an organisation's system of internal control?",
      options: [
        "The external auditors",
        "The internal auditors",
        "The shareholders in general meeting",
        "The board and management"
      ],
      answer: 3,
      wrong: { 0: "External auditors report on the accounts and may comment on controls, but do not own them.", 1: "Internal auditors review controls and advise, but management remains responsible.", 2: "Shareholders hold the board to account but do not run the controls." },
      why: "Management, led by the board, designs, runs and maintains internal control, including controls to prevent and detect fraud, and should review how well they work.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-02", o: "c6c", type: "match", marks: 2, diff: 2,
      stem: "Match each control to its type.",
      rows: [
        "Cash takings are kept in a locked safe",
        "Purchase orders above $5,000 must be signed by the finance manager",
        "Different staff record sales and receive customers' payments",
        "A senior clerk reviews the junior clerks' work each day"
      ],
      cols: ["Segregation of duties", "Physical", "Supervision", "Authorisation and approval"],
      answer: [1, 3, 0, 2],
      why: "Safes protect assets physically. Signing orders above a limit is authorisation. Splitting recording from receiving cash is segregation of duties. A senior person overseeing daily work is supervision.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-03", o: "c6c", type: "mc", marks: 1, diff: 1,
      stem: "A control designed to stop an error or fraud before it happens is a ________ control.\nWhich word correctly completes this sentence?",
      options: ["preventive", "detective", "corrective"],
      answer: 0,
      wrong: { 1: "Detective controls find errors or fraud after they have happened.", 2: "Corrective controls put things right once a problem has been found." },
      why: "Preventive controls, such as authorisation, passwords and segregation of duties, stop a problem occurring. Detective controls find it later; corrective controls fix it.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-04", o: "c6c", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is a detective control?",
      options: ["A monthly bank reconciliation", "A password on the payroll system", "A locked stock room"],
      answer: 0,
      wrong: { 1: "A password stops unauthorised people getting in, so it is preventive.", 2: "A lock stops theft happening, so it is preventive." },
      why: "A bank reconciliation compares the cash book with the bank statement after transactions have happened and reveals differences, so it detects errors or fraud.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-05", o: "c6c", type: "match", marks: 2, diff: 2,
      stem: "Is each control preventive or detective?",
      rows: [
        "Two signatures are needed on payments above a limit",
        "A manager reviews an exception report of unusual overtime claims",
        "Inventory is counted and compared with the stock records",
        "Only named staff can open the payroll system"
      ],
      cols: ["Preventive", "Detective"],
      answer: [0, 1, 1, 0],
      why: "Dual signatures and restricted access stop a problem before it happens, so they are preventive. Exception reports and inventory counts reveal problems after the event, so they are detective.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-06", o: "c6c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are limitations of internal control systems?",
      options: [
        "Staff may collude to get round segregation of duties",
        "Controls work equally well on unusual one-off transactions",
        "Senior managers may override controls",
        "Documented controls give absolute assurance",
        "Segregation of duties removes any chance of human error"
      ],
      answer: [0, 2],
      wrong: { 1: "Controls are usually designed for routine transactions, so unusual ones are a weakness, not a strength.", 3: "Controls give reasonable assurance only, however well documented.", 4: "People still make mistakes; segregation makes errors more likely to be found, not impossible." },
      why: "Collusion defeats segregation, because the people meant to check each other act together. Managers with authority can bypass controls. Both are inherent limits of any control system.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-07", o: "c6c", type: "mc", marks: 2, diff: 2,
      stem: "At Harlow Supplies, Ben orders goods from suppliers, signs for them when they arrive and approves the suppliers' invoices for payment. Which type of control is most clearly missing?",
      options: ["Physical", "Arithmetic and accounting", "Personnel", "Segregation of duties"],
      answer: 3,
      wrong: { 0: "Physical controls protect assets with locks and restricted access; the problem here is who does what.", 1: "Checking calculations would not stop Ben ordering and paying for goods that never came.", 2: "Personnel controls concern hiring and training; Ben's skills are not the issue." },
      why: "Ben authorises, takes custody of the goods and approves payment. With nobody checking him, he could pay for goods never delivered. Splitting these duties between people is the missing control.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-08", o: "c6c", type: "mc", marks: 1, diff: 2,
      stem: "Checking invoice calculations and agreeing ledger balances with control accounts are ________ controls.\nWhich words correctly complete this sentence?",
      options: ["organisation", "personnel", "arithmetic and accounting"],
      answer: 2,
      wrong: { 0: "Organisation controls concern structure and lines of responsibility.", 1: "Personnel controls concern hiring, training and the quality of staff." },
      why: "Arithmetic and accounting controls check that transactions are correctly calculated and recorded: recalculation, control accounts, reconciliations and sequence checks.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-09", o: "c6c", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following statements is/are correct?\n(1) Two employees acting together can defeat segregation of duties.\n(2) Management override is a limitation of control only in small companies.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 1 is correct and statement 2 is not, so the answer is the reverse.", 2: "Statement 2 is false: managers in organisations of any size can bypass controls.", 3: "Statement 1 is correct: collusion is a classic limit on segregation." },
      why: "Segregation relies on one person checking another, so collusion defeats it. Override is a risk wherever managers have authority over the people who run the controls, in large as well as small organisations.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-10", o: "c6c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about responsibility for internal control true or false?",
      rows: [
        "The directors are responsible for preventing and detecting fraud",
        "The external auditor designs the company's controls",
        "The board should review the effectiveness of controls regularly",
        "Once controls are in place they need no further review"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Management and the board own internal control, including fraud prevention and detection, and should review it as risks change. The external auditor reports independently and must not design or run the client's controls.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-11", o: "c6c", type: "mc", marks: 1, diff: 1,
      stem: "Taking up references and checking qualifications before hiring accounts staff is a ________ control.\nWhich word correctly completes this sentence?",
      options: ["physical", "supervision", "personnel"],
      answer: 2,
      wrong: { 0: "Physical controls protect assets with locks, safes and restricted access.", 1: "Supervision is the oversight of day-to-day work once staff are in post." },
      why: "Personnel controls make sure staff have the skills and character for their roles: careful recruitment, references, training and, where needed, rotation and holidays.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-12", o: "c6c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is a feature of an effective internal control?",
      options: [
        "It is applied only when staff have spare time",
        "Its cost is justified by the risk it reduces",
        "It is known only to the managers who designed it",
        "It is never changed once it has been introduced"
      ],
      answer: 1,
      wrong: { 0: "A control applied only now and then is unreliable; it must be applied consistently.", 2: "Staff who operate a control must know and understand it.", 3: "Controls should be reviewed and updated as the business and its risks change." },
      why: "Effective controls are matched to the risk and worth their cost, documented and understood, built into normal work, applied consistently and reviewed over time.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-13", o: "c6c", type: "mc", marks: 2, diff: 2,
      stem: "Lena, the managing director of Corran Textiles, tells the accounts clerk to pay a supplier at once, without the usual purchase order or goods received note. Which limitation of internal control does this show?",
      options: ["Collusion", "Human error", "Management override", "Cost exceeding benefit"],
      answer: 2,
      wrong: { 0: "Collusion is people secretly acting together to get round a control; here a manager simply orders it bypassed.", 1: "The control is bypassed on purpose, not by mistake.", 3: "The control is not too costly; it is being ignored." },
      why: "A senior manager using her authority to bypass a control that others must follow is management override, one of the inherent limits of any control system.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-14", o: "c6c", type: "mr", marks: 1, diff: 1,
      stem: "Which TWO of the following are physical controls?",
      options: [
        "A locked store for inventory",
        "Setting customers' credit limits",
        "Key-card entry to the server room"
      ],
      answer: [0, 2],
      wrong: { 1: "Setting credit limits is an authorisation control over sales." },
      why: "Physical controls protect assets directly by limiting access to them: locks, safes, key cards and secure stores.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-15", o: "c6c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT one of the duties usually kept apart under segregation of duties?",
      options: [
        "Authorising a transaction",
        "Recording the transaction",
        "Reporting results to shareholders",
        "Having custody of the related asset"
      ],
      answer: 2,
      wrong: { 0: "Authorisation is one of the three duties kept apart.", 1: "Recording is one of the three duties kept apart.", 3: "Custody of the asset is one of the three duties kept apart." },
      why: "Segregation keeps authorising, recording and custody in different hands, so no one person can both commit and hide an error or fraud. Reporting to shareholders is a board duty, not part of this split.",
      rev: ['solve', 'fact']
    },

    // c6e: general and application controls in IT systems
    {
      id: "c6e-01", o: "c6e", type: "mc", marks: 1, diff: 1,
      stem: "Controls that apply to the whole information technology (IT) environment, such as access controls and back-up, are ________ controls.\nWhich word correctly completes this sentence?",
      options: ["application", "general", "output"],
      answer: 1,
      wrong: { 0: "Application controls are built into one system, such as payroll.", 2: "Output controls are one kind of application control, over reports and results." },
      why: "General controls cover the whole information technology (IT) environment: physical and logical access, systems development, back-up and business continuity. Application controls apply within each system.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6e-02", o: "c6e", type: "match", marks: 2, diff: 2,
      stem: "Is each of the following a general control or an application control?",
      rows: [
        "Daily back-ups are held off site",
        "Every sales invoice must carry a customer code that is on the customer file",
        "New software is tested and approved before it goes live",
        "A batch total of invoice values is agreed after input"
      ],
      cols: ["General", "Application"],
      answer: [0, 1, 0, 1],
      why: "Back-up and the testing of new software protect the information technology (IT) environment as a whole, so they are general controls. Existence checks and batch totals check the transactions of one system, so they are application controls.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6e-03", o: "c6e", type: "mc", marks: 2, diff: 2,
      stem: "A check digit on a customer account number mainly helps to detect:",
      options: [
        "amounts above an approved limit",
        "records with a required field left blank",
        "an invoice that has been entered twice",
        "keying errors such as transposed digits"
      ],
      answer: 3,
      wrong: { 0: "Amounts above a limit are caught by a range or limit check.", 1: "Blank fields are caught by a completeness check.", 2: "Duplicates are caught by sequence or duplicate checks." },
      why: "A check digit is calculated from the other digits of a code. If a digit is mistyped or two are swapped, the check digit no longer fits and the system rejects the code.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6e-04", o: "c6e", type: "mc", marks: 1, diff: 2,
      stem: "Which input control adds up a field with no meaning of its own, such as supplier account numbers, to check that a batch is complete?",
      options: ["Range check", "Check digit", "Hash total"],
      answer: 2,
      wrong: { 0: "A range check tests that a value lies within set limits.", 1: "A check digit tests that a single code has been keyed correctly." },
      why: "A hash total is a total with no meaning in itself. Agreeing it before and after input shows that no record in the batch has been lost, added or changed.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6e-05", o: "c6e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are input controls?",
      options: [
        "A range check on hours worked",
        "Back-up copies held off site",
        "A distribution list for printed reports",
        "A disaster recovery plan",
        "Keying data twice and comparing the entries"
      ],
      answer: [0, 4],
      wrong: { 1: "Off-site back-up is a general control over the whole information technology (IT) environment.", 2: "A distribution list controls who receives output, so it is an output control.", 3: "Disaster recovery is a general control covering continuity." },
      why: "Input controls check data as it enters a system. A range check validates that values are reasonable, and double keying verifies that data matches its source.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6e-06", o: "c6e", type: "match", marks: 2, diff: 3,
      stem: "Match each application control to the stage it covers.",
      rows: [
        "Payroll reports are sent only to named managers",
        "The closing total of one run is agreed to the opening total of the next",
        "Changes to supplier bank details are approved and a printout of them reviewed",
        "A format check confirms that a date field holds a valid date"
      ],
      cols: ["Input", "Processing", "Output", "Master file"],
      answer: [2, 1, 3, 0],
      why: "Restricting who receives reports is an output control. Run-to-run totals check processing. Authorising and reviewing changes to standing data is a master file control. Format checks validate data at input.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6e-07", o: "c6e", type: "mc", marks: 2, diff: 2,
      stem: "Asif, a payroll clerk at Corbel Insurance, keys 400 hours instead of 40 for one employee in a week, and the system pays it. Asif is authorised to use the payroll system. Which control would most likely have stopped this?",
      options: [
        "A daily back-up of the payroll file",
        "A limit check on hours keyed",
        "A password on the payroll system",
        "A distribution list for payslips"
      ],
      answer: 1,
      wrong: { 0: "A back-up protects data from loss; it does not check what is keyed in.", 2: "Asif is an authorised user, so a password would let him in.", 3: "A distribution list controls who receives output, after the wrong pay has been worked out." },
      why: "A limit (range or reasonableness) check rejects or flags values outside expected bounds. No one works 400 hours in a week, so the entry would have been stopped at input.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6e-08", o: "c6e", type: "mc", marks: 1, diff: 1,
      stem: "Checking that data keyed into a system matches the source document, for example by keying it twice, is ________.\nWhich word correctly completes this sentence?",
      options: ["validation", "verification", "encryption"],
      answer: 1,
      wrong: { 0: "Validation checks data against rules, such as ranges and formats, not against the source document.", 2: "Encryption scrambles data so that outsiders cannot read it." },
      why: "Verification compares entered data with its source, for example by double keying or by a second person checking it. Validation only tests that data is reasonable.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6e-09", o: "c6e", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following statements is/are correct?\n(1) Validation checks can ensure that the data entered is correct.\n(2) Back-up and disaster recovery plans are application controls.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 3,
      wrong: { 0: "Statement 1 is false: valid data, such as a real but wrong customer code, can still be incorrect.", 1: "Statement 2 is false: back-up and disaster recovery cover the whole information technology (IT) environment, so they are general controls.", 2: "Neither statement is correct." },
      why: "Validation shows only that data is reasonable and follows the rules, not that it is right. Back-up and disaster recovery protect all systems and data, so they are general, not application, controls.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6e-10", o: "c6e", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about information technology (IT) controls true or false?",
      rows: [
        "Application controls apply to the information technology (IT) environment as a whole",
        "Logical access controls include user names and passwords",
        "A business continuity plan sets out how operations resume after a disaster",
        "Master file data rarely changes, so it needs no special control"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "General, not application, controls cover the whole information technology (IT) environment. User names and passwords are logical access controls. Continuity plans set out how to recover. Master file data is used in every transaction, so changes must be authorised and reviewed.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6e-11", o: "c6e", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is a general control?",
      options: ["A range check on order quantities", "Firewall and anti-virus software", "A sequence check on invoice numbers"],
      answer: 1,
      wrong: { 0: "A range check validates input to one system, so it is an application control.", 2: "A sequence check tests the transactions of one system, so it is an application control." },
      why: "Firewalls and anti-virus software protect every system and all data from intruders and malware, so they are general controls over the information technology (IT) environment.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6e-12", o: "c6e", type: "mc", marks: 2, diff: 3,
      stem: "Martha, an accounts assistant at Hampton Hotels, could pay herself by changing a supplier's bank details on the purchase system to her own account. Which control MOST directly guards against this?",
      options: [
        "Approval and review of supplier data changes",
        "A check digit on every supplier invoice number",
        "A daily back-up of the whole purchase ledger",
        "A format check on the date of each invoice"
      ],
      answer: 0,
      wrong: { 1: "A check digit catches keying errors in a code, not a deliberate change to bank details.", 2: "A back-up protects against loss of data, not against unauthorised changes.", 3: "A format check tests that a date is valid, which does nothing about bank details." },
      why: "Supplier bank details are standing data on the master file. Requiring a second person to authorise each change, and reviewing a report of changes, stops one person redirecting payments.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6e-13", o: "c6e", type: "mc", marks: 1, diff: 2,
      stem: "Comparing the closing total of one processing run with the opening total of the next is an example of a(n) ________ control.\nWhich word correctly completes this sentence?",
      options: ["processing", "input", "general"],
      answer: 0,
      wrong: { 1: "Input controls check data as it enters the system, before processing.", 2: "General controls cover the whole information technology (IT) environment, not the totals of one system's runs." },
      why: "Run-to-run totals check that nothing has been lost, added or changed between processing runs, so they are processing controls, a kind of application control.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6e-14", o: "c6e", type: "mr", marks: 1, diff: 2,
      stem: "Which TWO of the following are output controls?",
      options: [
        "Reconciling output totals with input totals",
        "Checking each product code exists on the master file",
        "Restricting who receives printed payroll reports"
      ],
      answer: [0, 2],
      wrong: { 1: "An existence check tests data as it is entered, so it is an input control." },
      why: "Output controls make sure output is complete, reasonable and goes only to the right people: reconciling it with input totals and using distribution lists are both output controls.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6e-15", o: "c6e", type: "mc", marks: 2, diff: 2,
      stem: "The server room at Dovecote Ltd floods overnight. By midday its systems are running again from the previous night's copy of the data, which was held at another site. Which control worked?",
      options: [
        "Back-up, a general control",
        "Input validation, an application control",
        "Output review, an application control",
        "Master file review, an application control"
      ],
      answer: 0,
      wrong: { 1: "Input validation checks data being keyed in; it does not recover lost data.", 2: "Output review checks results, not the recovery of systems.", 3: "Master file review checks changes to standing data, not recovery after a disaster." },
      why: "Regular back-ups held off site, with a recovery plan, are general controls: they protect the whole information technology (IT) environment, so systems can be restored after a disaster.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6a-16", o: "c6a", type: "mc", marks: 2, diff: 3,
      stem: "Written procedures at Harrowgate Pharmacies require two staff to count the controlled drugs in every branch each night and to reconcile the stock weekly. The managing director often tells branch staff to skip the counts when the shops are busy, and says openly that controls 'just slow us down'. Several branches have stopped counting.\nWhich part of internal control is weakest?",
      options: [
        "The written control procedures",
        "Internal check",
        "External audit",
        "The control environment"
      ],
      answer: 3,
      wrong: { 0: "The procedures are well designed; they fail because leaders undermine them.", 1: "The two-person count is an internal check, and it is sound when carried out.", 2: "External audit is not part of the company's internal control." },
      why: "The control environment is the attitude and actions of directors and managers towards control. A director who dismisses controls weakens it, and good procedures then go unused.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-16", o: "c6c", type: "match", marks: 2, diff: 2,
      stem: "After a small fraud, the directors of Wexley Motors, a car dealership, asked the finance manager to tighten controls. She brought in the four controls below and wants to show the board that they cover several different types of control.\nMatch each control to its type.",
      rows: [
        "The bank statement is reconciled to the cash book each month",
        "Cash from sales is locked in a safe until it is banked",
        "The person who records sales never handles the cash",
        "Purchases over $5,000 need the finance director's signature"
      ],
      cols: ["Physical", "Authorisation", "Segregation of duties", "Arithmetic and accounting"],
      answer: [3, 0, 2, 1],
      why: "A bank reconciliation is an arithmetic and accounting control. A safe is a physical control. Keeping recording apart from custody of cash is segregation of duties. A signature above a limit is authorisation.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-17", o: "c6c", type: "mc", marks: 2, diff: 2,
      stem: "At Orrin Logistics every journal entry over $10,000 must be approved by the financial controller. Near the year end the managing director, the controller's own manager, told her to post a $90,000 sale for goods not yet delivered, without the usual approval, so that the year's profit target would be met.\nWhich limit of internal control does this show?",
      options: ["Collusion", "Human error", "Cost exceeding benefit", "Management override"],
      answer: 3,
      wrong: { 0: "Collusion is staff acting together to defeat a control such as segregation; here a senior manager bypasses it by order.", 1: "The entry is deliberate, not a mistake.", 2: "The approval control is cheap to run; the problem is that it was bypassed." },
      why: "Management override is a senior person bypassing a control. Controls depend on managers respecting them, so they give only reasonable assurance.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6e-16", o: "c6e", type: "mc", marks: 2, diff: 3,
      stem: "A clerk at Wendle Plumbing keys a customer's order into the sales system, typing account 40217 instead of 40271. Both accounts exist, the quantity and price are within the allowed ranges, and every field is in the right format, so the system accepts the order. The goods are charged to the wrong customer.\nWhich control would most likely have caught this error?",
      options: ["An existence check", "A format check", "A range check", "Verification"],
      answer: 3,
      wrong: { 0: "Account 40217 exists, so an existence check passes it.", 1: "The number has the right format, so a format check passes it.", 2: "Quantity and price were within range, so a range check passes it." },
      why: "Validation checks only that data is reasonable and follows the rules; a valid but wrong code passes. Verification compares the input with its source document, so it catches the wrong account.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6e-17", o: "c6e", type: "match", marks: 2, diff: 2,
      stem: "Is each of the following an application control?",
      rows: [
        "Backing up all files each night and keeping the copies off site",
        "Fitting smoke detectors and fire extinguishers in the server room",
        "Making every new program pass a test plan before it goes live"
      ],
      cols: ["Yes", "No"],
      answer: [1, 1, 1],
      why: "None is an application control. All three are general controls, which cover the whole information technology (IT) environment: back-up, physical protection and systems development. Application controls work inside one application, such as input checks, batch totals and edit checks.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-18", o: "c6c", type: "mr", marks: 2, diff: 2,
      stem: "At Lindqvist Supplies, Omar orders goods from suppliers, records their invoices in the purchase ledger and signs the payment cheques. The finance director has found several suppliers on the ledger that cannot be traced to any real business. Which TWO of the following controls would best reduce the risk this shows?",
      options: [
        "Give ordering, recording and payment to different people",
        "Ask Omar to keep a personal log of every payment he signs",
        "Raise the limit on payments Omar may approve on his own",
        "Require a second signatory, not Omar, on every payment"
      ],
      answer: [0, 3],
      wrong: { 1: "A log kept by Omar himself is not an independent check; a fraudster records what he likes.", 2: "A higher limit gives Omar more scope to pay fictitious suppliers, increasing the risk." },
      why: "The risk is fictitious suppliers paid by one person who controls the whole cycle. Segregation of duties and independent authorisation of payments are the controls that break that control.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-c6-01", area: "c", o: ["c6a", "c6c"],
      scenario: "Jo owns Brightwater Garden Centre, which employs twelve staff. Sam, the buyer, orders plants from suppliers, signs for them on delivery and approves the suppliers' invoices for payment. Plants and tools are left in an unlocked yard overnight. Jo recently hired two till assistants without taking up references. Supplier invoices are paid without anyone checking their arithmetic. Each month Kezia, the manager, compares the cash book with the bank statement and follows up any difference. An external accountant prepares the year-end accounts.",
      items: [
        {
          id: "mtq-c6-01-1", type: "match", marks: 2, diff: 2,
          stem: "Match each weakness at Brightwater to the type of control that is missing.",
          rows: [
            "Sam orders goods, receives them and approves the invoices",
            "Plants and tools are left in an unlocked yard",
            "Till assistants are hired without references",
            "Invoices are paid without their arithmetic being checked"
          ],
          cols: ["Personnel", "Segregation of duties", "Arithmetic and accounting", "Physical"],
          answer: [1, 3, 0, 2],
          why: "One person ordering, receiving and approving needs segregation of duties. Unlocked assets need physical controls. Hiring without references is a weak personnel control. Unchecked calculations need arithmetic and accounting controls.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c6-01-2", type: "mr", marks: 2, diff: 3,
          stem: "Which TWO of the following statements about Brightwater are correct?",
          options: [
            "Kezia's monthly comparison of the cash book with the bank statement is a detective control",
            "Responsibility for Brightwater's controls passes to the external accountant who prepares the accounts",
            "Once Sam's duties are split, fraud in purchasing becomes impossible",
            "Even after Sam's duties are split, he and a colleague could collude to get round the controls",
            "Internal check has no place in a business with only twelve staff"
          ],
          answer: [0, 3],
          wrong: { 1: "Jo, as owner-manager, remains responsible for internal control.", 2: "Controls give reasonable assurance only; collusion or override can still defeat them.", 4: "Small businesses need internal check too, perhaps with more owner supervision where duties cannot all be split." },
          why: "A bank reconciliation finds differences after the event, so it is detective. Segregation relies on people checking each other, so collusion between two staff can defeat it: a limit of any control system.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-c6-02", area: "c", o: ["c6e"],
      scenario: "Fenwick Wholesale processes customer orders on its own sales system. Staff log on with their own user name and password. New versions of the order software are tested by the information technology (IT) team before they are used. Each order must carry a customer code that exists on the customer file, and order quantities above 500 units are rejected. Changes to the price list are approved by the sales director and a printout of the changes is checked. The closing total of each night's processing run is agreed to the opening total of the next. Daily sales reports go only to the named regional managers.",
      items: [
        {
          id: "mtq-c6-02-1", type: "match", marks: 2, diff: 2,
          stem: "Match each of Fenwick's application controls to the stage it covers.",
          rows: [
            "Each order must carry a customer code that exists on the customer file",
            "Price list changes are approved and a printout of them is checked",
            "Each night's closing total is agreed to the next run's opening total",
            "Daily sales reports go only to the named regional managers"
          ],
          cols: ["Input", "Processing", "Output", "Master file"],
          answer: [0, 3, 1, 2],
          why: "An existence check on customer codes validates input. The price list is standing data, so approving and reviewing changes is a master file control. Run-to-run totals check processing. Restricting who receives reports is an output control.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c6-02-2", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO of the following controls at Fenwick are general controls?",
          options: [
            "The existence check on customer codes",
            "Staff logging on with their own user name and password",
            "Rejecting order quantities above 500 units",
            "Approval of changes to the price list",
            "Testing new versions of the order software before use",
            "Sending daily sales reports only to named managers"
          ],
          answer: [1, 4],
          wrong: { 0: "An existence check validates input to the sales system, so it is an application control.", 2: "A limit check on quantities is an input control within the application.", 3: "Approving price list changes is a master file control within the application.", 5: "Restricting the distribution of reports is an output control within the application." },
          why: "Logical access controls (user names, passwords) and systems development controls (testing software before use) protect the information technology (IT) environment as a whole, so they are general controls.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
