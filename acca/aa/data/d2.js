// ACCA AA part D2: Substantive procedures. Original content (see acca/tools/FORMAT.md).
(window.ACCA_AA_DATA = window.ACCA_AA_DATA || {}).d2 = {
  lessons: {
    d2a: {
      cap: "Substantive procedures",
      tldr: "Substantive procedures, tests of details and substantive analytics, look for material misstatement in each assertion and are always needed.",
      icon: "search",
      points: [
        { h: "What they are", t: "**Substantive procedures** are designed to **detect material misstatement** at the assertion level. There are two kinds: **tests of details** and **substantive analytical procedures**." },
        { h: "Always required", t: "Whatever the risk assessment says, the auditor must perform substantive procedures for **each material** class of transactions, account balance and disclosure. Controls can never remove that need entirely." },
        { h: "Significant risks", t: "For a **significant risk**, substantive procedures must respond **specifically** to it. If the auditor relies on substantive procedures alone for it, they must include **tests of details**." },
        { h: "Start from the assertion", t: "Choose a test by asking **what could go wrong** with the assertion, then where reliable evidence of that is. Existence: from records to evidence. Completeness: from source to records." },
        { h: "Nature, timing, extent", t: "**Nature** is the type of test; **timing** is when (at the interim stage, work must be rolled forward to the year end); **extent** is how much, which grows with the assessed risk." },
        { h: "Closing the books", t: "Substantive work always includes **agreeing the financial statements to the accounting records** and examining **material journal entries** and adjustments made in preparing them." },
        { h: "Describing a procedure", t: "A good written procedure names the **action** (inspect, agree, recalculate), the **document**, and the **purpose**: 'Agree a sample of ledger balances to after-date cash receipts to confirm recoverability.'" }
      ],
      visual: {
        kind: "flow", title: "Choosing a substantive test",
        steps: [
          { h: "Assertion at risk", t: "What could be wrong, which way?" },
          { h: "Evidence available", t: "Documents, third parties, assets, data" },
          { h: "Direction", t: "Records to source, or source to records" },
          { h: "Test", t: "Test of details or analytical procedure" },
          { h: "Extent", t: "More items where risk is higher" }
        ]
      },
      terms: [
        { t: "Substantive procedure", d: "An audit procedure designed to detect material misstatements at the assertion level: a test of details or a substantive analytical procedure." },
        { t: "Test of details", d: "A substantive procedure that examines individual transactions, balances or disclosures against supporting evidence." },
        { t: "Significant risk", d: "An identified risk of material misstatement that the auditor judges needs special audit consideration." },
        { t: "Roll-forward procedures", d: "Work that covers the period between an interim audit date and the year end." }
      ],
      example: {
        scenario: "Bramblecote Co has trade payables of $1.8m. The auditor judges that the main risk is that payables are understated, as the company is under pressure to show strong profits.",
        steps: [
          "Assertion at risk: completeness of payables (understatement).",
          "Direction: start outside the ledger, from evidence of what is owed.",
          "Test 1: reconcile supplier statements for a sample of suppliers, including those with small or nil balances, to the ledger.",
          "Test 2: review payments made and invoices received after the year end for liabilities that relate to the year."
        ],
        answer: "Tests of details that start from external or later evidence find unrecorded payables."
      },
      traps: [
        { wrong: "Good controls mean no substantive tests.", right: "Substantive procedures are required for every material area." },
        { wrong: "Analytics alone are enough for a significant risk.", right: "If only substantive work is done, it must include tests of details." },
        { wrong: "Testing payables from the ledger finds omissions.", right: "Omissions are found only by starting from sources outside the ledger." }
      ],
      check: {
        q: "Which two kinds of substantive procedure are there?",
        options: ["Tests of controls and walk-throughs", "Tests of details and substantive analytical procedures", "Enquiry and observation"],
        answer: 1,
        why: "Substantive procedures are tests of details and substantive analytical procedures."
      }
    },
    d2b: {
      cap: "Analytics as evidence",
      tldr: "A substantive analytical procedure builds a precise expectation from reliable data, compares it with the figure and probes big gaps.",
      icon: "chart",
      points: [
        { h: "What it is", t: "A **substantive analytical procedure** uses **plausible relationships** in data to give evidence that a figure is not materially misstated, instead of checking every item." },
        { h: "When it suits", t: "Best for **large volumes** of transactions that are **predictable** over time, such as payroll, rent, interest and depreciation. Less suited to one-off or highly variable items." },
        { h: "Four steps", t: "**1** Judge whether the procedure suits the assertion. **2** Check the **data** used is **reliable**. **3** Build an **expectation** precise enough to show a material error. **4** Set the **acceptable difference**, compare and investigate." },
        { h: "Reliable data", t: "Data is more reliable when it is **external** or **independent** of the figure tested, comes from a source with **good controls**, and has itself been **tested**." },
        { h: "Investigating differences", t: "If the difference is above the threshold, **ask management** and **corroborate** the answer with evidence, then do **other procedures** if needed. An explanation alone is not enough." },
        { h: "Proofs in total", t: "Examples: payroll = **staff × average pay × pay rise**; interest = **loan × rate × time**; depreciation = **cost × rate**; rental income = **units let × rent**." },
        { h: "Ratios", t: "Compare **gross margin**, **receivables days** (receivables ÷ revenue × 365), **inventory days** (inventory ÷ cost of sales × 365) and **payables days** (payables ÷ purchases × 365) with last year, budget or industry." },
        { h: "Other uses", t: "Analytical procedures are also **required at planning** (risk assessment) and **near the end** of the audit, to check the statements make sense overall." }
      ],
      visual: {
        kind: "flow", title: "A substantive analytical procedure",
        steps: [
          { h: "Suitability", t: "Is the relationship predictable for this assertion?" },
          { h: "Data", t: "Is the input data reliable?" },
          { h: "Expectation", t: "Build a precise expected figure" },
          { h: "Threshold", t: "Set the difference that needs no investigation" },
          { h: "Investigate", t: "Enquire, corroborate, test further" }
        ]
      },
      terms: [
        { t: "Substantive analytical procedure", d: "An analytical procedure used to obtain evidence that an amount is not materially misstated, by comparing it with an expectation." },
        { t: "Expectation", d: "The auditor's own estimate of what a recorded figure should be, built from reliable data." },
        { t: "Acceptable difference", d: "The largest gap between the expected and recorded figure that the auditor will accept without further investigation." },
        { t: "Proof in total", d: "An estimate of a whole balance or class of transactions from a simple relationship, such as payroll from staff numbers and pay rates." }
      ],
      example: {
        scenario: "Copperlane Co had 50 staff all year on an average salary of $32,000 last year, and gave a 5% pay rise from the start of this year. Payroll is $1.74m. The acceptable difference is $40,000.",
        steps: [
          "Data: staff numbers from HR records, pay rise from board minutes; both tested.",
          "Expectation: 50 × $32,000 × 1.05 = $1,680,000.",
          "Difference: $1,740,000 − $1,680,000 = $60,000, above the $40,000 threshold.",
          "Investigate: ask payroll, then corroborate, for example with overtime records or new joiners."
        ],
        answer: "The $60,000 gap must be explained and corroborated before payroll can be accepted."
      },
      traps: [
        { wrong: "Any difference must be investigated.", right: "Only differences above the acceptable difference need investigation." },
        { wrong: "Management's explanation settles a difference.", right: "The explanation must be corroborated with evidence." },
        { wrong: "Analytics suit every balance.", right: "They need predictable relationships and reliable data." }
      ],
      check: {
        q: "Which area best suits a substantive analytical procedure?",
        options: ["A one-off sale of land", "Monthly rent on 20 identical units", "A legal claim against the company"],
        answer: 1,
        why: "Rent on identical units is stable and predictable, so a precise expectation can be built."
      }
    },
    d2c: {
      cap: "Auditing estimates",
      tldr: "Estimates are uncertain, subjective and open to bias, so the auditor tests management's method, uses later events or makes its own estimate.",
      icon: "warning",
      points: [
        { h: "What an estimate is", t: "An **accounting estimate** is an amount measured under **estimation uncertainty**: for example allowances for receivables, inventory write-downs, warranty provisions, useful lives, fair values and impairment." },
        { h: "Why they are hard", t: "There is often **no exact answer**: they depend on **judgement** about the **future**, may use **complex** models, and leave room for **management bias** to push profit up or down." },
        { h: "Inherent risk factors", t: "The auditor considers **estimation uncertainty**, **complexity** and **subjectivity** in assessing the risk; higher levels mean more persuasive evidence is needed." },
        { h: "Look back", t: "At planning, the auditor **reviews the outcome** of last year's estimates to understand how reliable management's process is and to spot bias. The aim is not to criticise reasonable past judgements." },
        { h: "Three ways to respond", t: "**1** Use **events after the year end** up to the auditor's report (for example cash received on debts). **2** **Test how management made** the estimate: method, assumptions and data. **3** **Develop an auditor's point estimate or range**." },
        { h: "An auditor's range", t: "If management's figure falls **outside** the auditor's reasonable range, the misstatement is **at least** the difference between management's figure and the **nearest end** of the range." },
        { h: "Other steps", t: "Consider using an **auditor's expert** for specialist estimates, look for **indicators of bias**, check the **disclosures** of uncertainty, and get **written representations** that assumptions are reasonable." }
      ],
      visual: {
        kind: "cycle", title: "Responding to an estimate",
        steps: [
          { h: "Understand", t: "How management makes it; last year's outcome" },
          { h: "Assess risk", t: "Uncertainty, complexity, subjectivity, bias" },
          { h: "Respond", t: "Later events, test method, or own estimate" },
          { h: "Evaluate", t: "Reasonable? Bias? Disclosures adequate?" }
        ]
      },
      terms: [
        { t: "Accounting estimate", d: "A monetary amount whose measurement is subject to estimation uncertainty." },
        { t: "Estimation uncertainty", d: "The lack of precision in measuring an amount because the outcome depends on future events or judgement." },
        { t: "Management bias", d: "A lack of neutrality by management in preparing information, such as pushing estimates to reach a profit target." },
        { t: "Auditor's range", d: "The range of amounts the auditor judges reasonable for an estimate, based on the evidence." },
        { t: "Auditor's expert", d: "A person with expertise outside accounting or auditing whose work the auditor uses to obtain evidence." }
      ],
      example: {
        scenario: "Dewmarsh Co provides $150,000 for warranty claims on appliances sold. From claims history and sales the auditor sets a reasonable range of $190,000 to $230,000.",
        steps: [
          "Management's figure is outside the auditor's range.",
          "The misstatement is at least the gap to the nearest end of the range: $190,000 − $150,000.",
          "Misstatement: at least $40,000 understated, so profit is overstated.",
          "Consider whether this shows bias and ask management to adjust."
        ],
        answer: "The provision is understated by at least $40,000; management should be asked to correct it."
      },
      traps: [
        { wrong: "If an estimate later proves wrong, last year's audit failed.", right: "Estimates can differ from outcomes; the look-back is to judge process and bias." },
        { wrong: "The misstatement is the gap to the middle of the range.", right: "It is at least the gap to the nearest end of the range." },
        { wrong: "Written representations are enough for an estimate.", right: "They support, but cannot replace, other evidence." }
      ],
      check: {
        q: "Which feature makes accounting estimates hard to audit?",
        options: ["They are always small", "They depend on judgement about uncertain future events", "They are prepared by the auditor"],
        answer: 1,
        why: "Estimates rely on judgements about the future, so there is no exact figure to check and room for bias."
      }
    },
    d2d: {
      cap: "Small businesses",
      tldr: "Small businesses have few staff and a dominant owner, so controls are weak and the audit is mainly substantive, with limited records.",
      icon: "people",
      points: [
        { h: "Why controls are weak", t: "With **few staff**, duties cannot be **segregated**. Controls are often **informal** and undocumented, and there is little money for control systems." },
        { h: "The owner-manager", t: "An owner who is **closely involved** can be a strong control: they see every transaction. But the owner can also **override** controls, mix personal and business spending, or suppress income." },
        { h: "Effect on approach", t: "Tests of controls are often not **efficient** or possible, so the auditor usually takes a **substantive approach**, testing transactions and balances directly." },
        { h: "Evidence that exists", t: "**Third-party** documents (bank statements, supplier invoices and statements, customer remittances, tax correspondence) and **after-date** events are often the best evidence." },
        { h: "Completeness risk", t: "Where sales are in **cash**, completeness of income is a key risk; the auditor may use analytical procedures, such as margins, and test from source records." },
        { h: "Owner's word", t: "Enquiry of the owner and **written representations** are useful but must be **corroborated**; they cannot replace evidence that should exist." },
        { h: "Limits", t: "If records are so poor that **sufficient appropriate evidence** cannot be obtained, the auditor faces a **limitation on scope**, which may lead to a modified opinion." }
      ],
      visual: {
        kind: "compare", title: "Small business: control and evidence",
        cols: ["Feature", "Audit effect"],
        rows: [
          { h: "Few staff", cells: ["No segregation of duties", "Little reliance on controls"] },
          { h: "Owner involved", cells: ["Oversight, but override risk", "Corroborate owner's assertions"] },
          { h: "Informal records", cells: ["Little documentation", "Use third-party evidence"] },
          { h: "Cash sales", cells: ["Income may be incomplete", "Margins, tests from source"] },
          { h: "Poor records", cells: ["Evidence may not exist", "Possible scope limitation"] }
        ]
      },
      terms: [
        { t: "Owner-manager", d: "A person who both owns a business and runs it day to day." },
        { t: "Segregation of duties", d: "Splitting the steps of a transaction between different people so that one person cannot both make and hide an error or fraud." },
        { t: "Management override", d: "Management bypassing or overruling controls, often to commit or conceal fraud or error." },
        { t: "Substantive approach", d: "An audit approach that relies on substantive procedures rather than on testing controls." }
      ],
      example: {
        scenario: "Elmscar Bakery Co has four staff. The owner, Rosalind Tey, banks the takings, keeps the books and pays suppliers. Most sales are in cash.",
        steps: [
          "Controls: no segregation; Rosalind can override everything.",
          "Approach: substantive; tests of controls would give little assurance.",
          "Revenue completeness: compare gross margin with last year and similar bakeries; agree till rolls to bankings.",
          "Corroborate: use bank statements and supplier invoices; get written representations as support only."
        ],
        answer: "A substantive audit using third-party and analytical evidence, with care over completeness of cash sales."
      },
      traps: [
        { wrong: "A small client means less risk.", right: "Weak segregation and owner override can raise risk." },
        { wrong: "The owner's written statement is enough evidence.", right: "Representations support but do not replace other evidence." },
        { wrong: "Owner involvement is always a weakness.", right: "It can be a strong detective control, but carries override risk." }
      ],
      check: {
        q: "Why do small businesses usually have weak internal controls?",
        options: ["They have too few staff to segregate duties", "They are not allowed controls by law", "Their auditors design their controls"],
        answer: 0,
        why: "With few people, one person often does every stage of a transaction, so duties cannot be split."
      }
    },
    d2e: {
      cap: "Controls vs substance",
      tldr: "Tests of controls check that controls work; substantive procedures check figures. Test controls only to rely on them; substance always.",
      icon: "arrows",
      points: [
        { h: "Test of control", t: "Evaluates the **operating effectiveness** of a control in **preventing, or detecting and correcting**, material misstatement. It asks: **did the control work** through the period?" },
        { h: "Substantive procedure", t: "Tests the **figures themselves** for material misstatement: **is the amount right**? It covers tests of details and substantive analytics." },
        { h: "Tell them apart", t: "Look at the **purpose**: checking a **signature** or other evidence that a check was done is a test of control; checking an invoice **amount** against the order and goods received note is substantive." },
        { h: "When to test controls", t: "When the auditor **expects controls to work** and plans to **rely** on them to cut substantive work (a combined approach), or when **substantive procedures alone** cannot give enough evidence, as in highly automated systems." },
        { h: "When not to", t: "If controls are **weak** or testing them would cost more than the substantive work saved, the auditor uses a **substantive approach**." },
        { h: "Deviations", t: "If tests find **deviations**, the auditor considers why, may **revise** the risk assessment and **increase** substantive work." },
        { h: "Earlier audits", t: "An **unchanged** control may rely on earlier audits' evidence, but must be retested **at least once in every third audit**. A control over a **significant risk** must be tested in the **current** period if relied on." }
      ],
      visual: {
        kind: "compare", title: "Two kinds of test",
        cols: ["Test of control", "Substantive procedure"],
        rows: [
          { h: "Asks", cells: ["Did the control work?", "Is the figure right?"] },
          { h: "Example", cells: ["Inspect invoice for approval signature", "Agree invoice amount to order and GRN"] },
          { h: "Needed", cells: ["Only if relying on controls", "Always, for material areas"] },
          { h: "Finding", cells: ["Deviation from the control", "Misstatement in the amount"] },
          { h: "Effect", cells: ["Can reduce substantive work", "Gives direct evidence on assertions"] }
        ]
      },
      terms: [
        { t: "Test of control", d: "An audit procedure that evaluates whether a control operated effectively in preventing, or detecting and correcting, material misstatements." },
        { t: "Operating effectiveness", d: "Whether a control worked as designed, consistently, throughout the period." },
        { t: "Combined approach", d: "An audit approach that uses both tests of controls and substantive procedures." },
        { t: "Deviation", d: "A case where a control was not performed as it should have been." }
      ],
      example: {
        scenario: "At Foxglen Co, purchase invoices must be matched to an order and goods received note, then signed by the purchasing manager before payment. The auditor picks 40 paid invoices.",
        steps: [
          "Test of control: inspect each invoice for the manager's signature showing the match was done.",
          "Substantive test: agree each invoice amount, quantity and price to the order and goods received note, and to the ledger.",
          "If signatures are missing on several invoices, the control cannot be relied on.",
          "Then increase substantive work on purchases and payables."
        ],
        answer: "The same invoices can be used for both tests, but each test has a different purpose."
      },
      traps: [
        { wrong: "Testing controls means no substantive work.", right: "Material areas always need substantive procedures." },
        { wrong: "A signature check tests the amount.", right: "It tests that the control was done, not that the figure is right." },
        { wrong: "Controls tested last year never need testing again.", right: "Each relied-on control is tested at least every third audit, and significant-risk controls every year." },
        { wrong: "Reading board minutes for approval of a purchase is a substantive procedure.", right: "Checking that approval happened tests a control. Substantive work tests the amount itself, for example by vouching the purchase to the supplier's invoice." }
      ],
      check: {
        q: "Inspecting purchase invoices for evidence of approval is:",
        options: ["a substantive procedure", "a test of control", "an analytical procedure"],
        answer: 1,
        why: "Evidence that an approval check was performed shows whether the control worked: a test of control."
      }
    }
  },
  questions: [
    // d2a: substantive procedures and choosing them
    {
      id: "d2a-01", o: "d2a", type: "mc", marks: 2, diff: 1,
      stem: "What is the purpose of a substantive procedure?",
      options: [
        "To test whether controls operated throughout the year",
        "To detect material misstatement at the assertion level",
        "To document the client's accounting system in the file",
        "To assess whether to accept the engagement"
      ],
      answer: 1,
      wrong: { 0: "That is the purpose of a test of control.", 2: "Documenting systems is part of understanding the entity.", 3: "Acceptance is decided before the audit begins." },
      why: "Substantive procedures, tests of details and substantive analytical procedures, are designed to detect material misstatements in the assertions.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-02", o: "d2a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. The auditor must perform substantive procedures for each material class of transactions, balance and disclosure.\n2. If controls are tested and found effective, no substantive procedures are needed.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: effective controls reduce, but never remove, substantive work.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: it is an ISA requirement." },
      why: "Controls have inherent limitations, so the auditor must always perform some substantive procedures on each material area, whatever the risk assessment.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-03", o: "d2a", type: "mc", marks: 2, diff: 2,
      stem: "Which procedure best tests the completeness of Hazelvane Co's trade payables?",
      options: [
        "Vouch a sample of ledger balances to supplier invoices",
        "Recalculate the total of the purchase ledger",
        "Review after-date invoices and payments for unrecorded items",
        "Inspect the purchase ledger for credit balances"
      ],
      answer: 2,
      wrong: { 0: "Ledger to invoices tests existence, not completeness.", 1: "Casting the ledger tests arithmetic, not omissions.", 3: "Looking only at the ledger cannot reveal what is missing from it." },
      why: "Liabilities left out of the ledger are found by starting outside it: invoices received and payments made after the year end that relate to the year.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-04", o: "d2a", type: "match", marks: 2, diff: 1,
      stem: "Is each of the following a substantive procedure?",
      rows: [
        "Agree a sample of receivables balances to after-date cash receipts",
        "Inspect purchase orders for evidence of authorisation",
        "Compare this year's gross margin with last year's and investigate changes",
        "Observe the cashier opening the post with a second person"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "After-date cash and margin analysis test the figures. Evidence of authorisation and watching a control in action test whether controls work.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-05", o: "d2a", type: "mc", marks: 2, diff: 3,
      stem: "The auditor of Inkwell Press Co has identified revenue recognition as a significant risk and plans to rely only on substantive procedures for it. What must those procedures include?",
      options: ["Tests of details", "Tests of controls", "Only analytical procedures", "A walk-through test"],
      answer: 0,
      wrong: { 1: "Tests of controls are not substantive procedures.", 2: "Analytics alone are not enough for a significant risk addressed only substantively.", 3: "A walk-through confirms understanding of a system; it is not a substantive test." },
      why: "Where the response to a significant risk is substantive procedures only, those procedures must include tests of details.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-06", o: "d2a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO substantive procedures give evidence on the existence of Juniper Path Co's trade receivables?",
      options: [
        "Send confirmation requests to a sample of customers",
        "Trace goods despatched notes to sales invoices",
        "Agree balances to cash received after the year end",
        "Review the sales ledger for credit balances",
        "Compare receivables days with last year"
      ],
      answer: [0, 2],
      wrong: { 1: "Despatch notes to invoices tests completeness of sales.", 3: "Credit balances on the sales ledger are a classification matter, not evidence of existence.", 4: "A ratio comparison gives indirect support, not direct evidence of existence." },
      why: "A customer confirming its balance, or later paying it, shows the debt was real at the year end.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-07", o: "d2a", type: "mc", marks: 2, diff: 2,
      stem: "The auditor performs substantive tests of receivables at an interim date two months before the year end. What else must the auditor do?",
      options: [
        "Nothing more, as interim work covers the year",
        "Repeat every interim test at the year end",
        "Perform roll-forward procedures to the year end",
        "Rely only on management's written representation for the last two months"
      ],
      answer: 2,
      wrong: { 0: "Interim work does not cover changes in the final two months.", 1: "Full repetition is not required; roll-forward procedures are.", 3: "Representations alone are not sufficient." },
      why: "When substantive work is done at an interim date, the auditor performs roll-forward procedures to cover the remaining period up to the year end.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-08", o: "d2a", type: "mc", marks: 2, diff: 1,
      stem: "Agreeing the financial statements to the underlying accounting records is a substantive procedure that relates to the ________ process.\nWhich words correctly complete this sentence?",
      options: ["financial statement closing", "purchases and payables", "payroll and wages", "audit planning"],
      answer: 0,
      wrong: { 1: "Purchases is a transaction cycle, not the closing process.", 2: "Payroll is a transaction cycle.", 3: "Planning is a stage of the audit, not a client process." },
      why: "Substantive procedures always include agreeing the statements to the records and examining material journal entries made in preparing them.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-09", o: "d2a", type: "mc", marks: 2, diff: 2,
      stem: "Which substantive procedure tests the rights and obligations assertion for Kittering Co's motor vehicles?",
      options: [
        "Physically inspect a sample of vehicles",
        "Inspect registration documents in the company's name",
        "Recalculate the depreciation charge",
        "Trace vehicles seen in the yard to the asset register"
      ],
      answer: 1,
      wrong: { 0: "Seeing a vehicle shows existence, not ownership.", 2: "Depreciation tests valuation.", 3: "Yard to register tests completeness." },
      why: "Registration documents in the company's name show that Kittering owns or controls the vehicles.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-10", o: "d2a", type: "match", marks: 2, diff: 2,
      stem: "Match each substantive procedure on inventory to the assertion it mainly tests.",
      rows: [
        "Compare cost with selling prices after the year end",
        "Trace items counted on the floor to the final inventory listing",
        "Check goods received just before the year end are in inventory and payables"
      ],
      cols: ["Valuation", "Completeness", "Cut-off"],
      answer: [0, 1, 2],
      why: "Lower of cost and NRV is valuation; floor to listing is completeness; goods received around the year end test cut-off.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-11", o: "d2a", type: "mc", marks: 2, diff: 3,
      stem: "The auditor assesses the risk of material misstatement in Loamfield Co's inventory as high. Which change to substantive procedures is most appropriate?",
      options: [
        "Reduce the sample size to save time",
        "Do the tests earlier at an interim date",
        "Use only enquiry of management and the warehouse staff",
        "Test more items, using more persuasive evidence"
      ],
      answer: 3,
      wrong: { 0: "Higher risk requires more evidence, not less.", 1: "Higher risk usually calls for testing nearer to the year end.", 2: "Enquiry alone is never sufficient." },
      why: "The higher the assessed risk, the more persuasive the evidence needed: larger samples, tests closer to the year end and more reliable sources.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-12", o: "d2a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are well-described substantive procedures for Mirefold Co's bank balance?",
      options: [
        "Obtain a bank confirmation letter sent directly to the auditor and agree balances to the cash book",
        "Check the bank",
        "Reperform the year-end bank reconciliation and agree reconciling items to after-date bank statements",
        "Ask the cashier if the bank balance is correct",
        "Look at cash"
      ],
      answer: [0, 2],
      wrong: { 1: "Too vague: it does not say what is done or why.", 3: "Enquiry alone is not sufficient evidence.", 4: "Too vague to be performed or assessed." },
      why: "Good procedures state the action, the source and the purpose. A bank letter and reperformance of the reconciliation give strong evidence on the year-end balance.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-13", o: "d2a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a substantive procedure for trade receivables?",
      options: [
        "Agree balances to after-date cash receipts",
        "Review the aged listing for old balances and discuss with credit control",
        "Inspect evidence that credit limits were checked",
        "Circularise a sample of customers"
      ],
      answer: 2,
      wrong: { 0: "After-date cash is a substantive test of existence and valuation.", 1: "Reviewing aged balances tests valuation.", 3: "Circularisation tests existence." },
      why: "Inspecting evidence of credit checks tests whether a control operated, so it is a test of control, not a substantive procedure.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-14", o: "d2a", type: "mc", marks: 2, diff: 3,
      stem: "Northvane Co's directors are under pressure to meet a profit target. Which assertion for revenue is the auditor most likely to focus substantive testing on?",
      options: ["Occurrence", "Completeness", "Classification", "Presentation"],
      answer: 0,
      wrong: { 1: "Pressure to meet a profit target points to overstatement, not omission.", 2: "Misclassification within revenue would not raise profit.", 3: "Presentation does not change the profit figure." },
      why: "A profit target creates an incentive to overstate revenue, for example with fictitious sales, so testing focuses on whether recorded sales occurred.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2a-15", o: "d2a", type: "mc", marks: 2, diff: 1,
      stem: "The extent of a substantive procedure refers to ________.\nWhich words correctly complete this sentence?",
      options: [
        "the type of test performed",
        "when the test is done",
        "how much testing is done",
        "who performs the test"
      ],
      answer: 2,
      wrong: { 0: "The type of test is its nature.", 1: "When it is done is its timing.", 3: "Who performs it is a staffing matter." },
      why: "Procedures are planned by nature (type), timing (when) and extent (how much, such as the number of items tested).",
      rev: ['solve', 'fact']
    },
    // d2b: substantive analytical procedures
    {
      id: "d2b-01", o: "d2b", type: "num", marks: 2, diff: 1,
      stem: "Oakhollow Co's trade receivables at the year end are $540,000 and its revenue for the year is $3,942,000, all on credit. Using a 365-day year, what are its receivables collection days? Give your answer to the nearest whole day.",
      answer: { value: 50, dp: 0, unit: "days" },
      steps: [
        "Receivables days = receivables ÷ credit revenue × 365.",
        "540,000 ÷ 3,942,000 × 365 = 50.0 days."
      ],
      why: "Receivables days compare the year-end balance with credit sales. A rise against last year may signal recoverability problems or overstatement.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-02", o: "d2b", type: "mc", marks: 2, diff: 2,
      stem: "Peregrine Lofts Co had 40 staff all year last year on an average salary of $30,000. This year staff numbers were unchanged and a 4% pay rise applied for the whole year. What is the auditor's expected payroll cost for this year?",
      options: ["$1,200,000", "$1,248,000", "$1,152,000", "$1,296,000"],
      answer: 1,
      wrong: { 0: "This leaves out the 4% pay rise.", 2: "This deducts the pay rise instead of adding it.", 3: "This applies the rise twice: 40 × 30,000 × 1.08." },
      why: "Expected payroll = 40 × $30,000 × 1.04 = $1,248,000. The auditor compares this with the recorded cost and investigates a difference above the threshold.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-03", o: "d2b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following areas is MOST suited to a substantive analytical procedure?",
      options: [
        "A one-off gain on selling a factory",
        "A material legal claim against the company",
        "Interest on a fixed-rate loan outstanding all year",
        "Directors' bonuses decided at the year end"
      ],
      answer: 2,
      wrong: { 0: "A one-off event has no stable relationship to predict.", 1: "A legal claim depends on uncertain judgement, not a predictable relationship.", 3: "Discretionary bonuses are not predictable from other data." },
      why: "Interest on a fixed loan follows a precise relationship (loan × rate × time), so a reliable expectation can be built.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-04", o: "d2b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are steps the auditor takes when performing a substantive analytical procedure?",
      options: [
        "Evaluate the reliability of the data used to build the expectation",
        "Accept management's explanation of any difference without further work",
        "Set the amount of difference that is acceptable without investigation",
        "Test every transaction in the balance",
        "Use only last year's unaudited figures as the expectation"
      ],
      answer: [0, 2],
      wrong: { 1: "Explanations must be corroborated with evidence.", 3: "Testing every item defeats the purpose of an analytical procedure.", 4: "Expectations should use reliable, preferably audited or independent data." },
      why: "The auditor checks the data is reliable, builds an expectation, sets an acceptable difference, and investigates and corroborates larger differences.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-05", o: "d2b", type: "mc", marks: 2, diff: 2,
      stem: "Quayle Brothers Co's revenue is $6,000,000 and cost of sales $4,500,000. Last year its gross margin was 30%. What is this year's gross margin?",
      options: ["33%", "75%", "30%", "25%"],
      answer: 3,
      wrong: { 0: "This divides gross profit by cost of sales: 1.5m ÷ 4.5m.", 1: "This is cost of sales as a share of revenue.", 2: "This is last year's margin, not this year's." },
      why: "Gross margin = (6,000,000 − 4,500,000) ÷ 6,000,000 = 25%. A fall from 30% may point to overstated cost of sales, understated revenue or errors in inventory.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-06", o: "d2b", type: "mc", marks: 2, diff: 3,
      stem: "Ravenmoor Co's inventory days rose from 40 to 75 while sales were flat. Which risk does this most suggest?",
      options: [
        "Inventory may be overstated by obsolete items",
        "Revenue may be overstated by fictitious sales",
        "Payables may be overstated",
        "Cash may be understated"
      ],
      answer: 0,
      wrong: { 1: "Fictitious sales would not explain more inventory held with flat sales.", 2: "Inventory days do not measure payables.", 3: "Inventory days do not directly indicate cash errors." },
      why: "Holding much more inventory for the same sales suggests slow-moving or obsolete stock that may need writing down to net realisable value, or an overstated count.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-07", o: "d2b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. A difference between the expectation and the recorded figure must always be investigated, however small.\n2. Management's explanation of a significant difference must be corroborated.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: only differences above the acceptable amount need investigating.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: explanations need evidence." },
      why: "The auditor sets an acceptable difference; only larger gaps are investigated. Explanations of those must be backed by evidence, not simply accepted.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-08", o: "d2b", type: "num", marks: 2, diff: 2,
      stem: "Silverbeck Co has a $2,400,000 loan at 5% a year, taken out on 1 April. Its year end is 31 December. What finance cost does the auditor expect for the year? Give your answer to the nearest $.",
      answer: { value: 90000, dp: 0, unit: "$" },
      steps: [
        "The loan was outstanding from 1 April to 31 December: 9 months.",
        "Expected interest = 2,400,000 × 5% × 9 ÷ 12 = 90,000."
      ],
      why: "A proof in total for interest multiplies the loan by the rate and the time outstanding. The recorded charge is compared with $90,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-09", o: "d2b", type: "match", marks: 2, diff: 2,
      stem: "Is each data source suitable for building a precise expectation in a substantive analytical procedure?",
      rows: [
        "Staff numbers from tested HR records",
        "A rent figure read from signed lease agreements",
        "A rough guess of sales given by the sales director",
        "Interest rates in the loan agreement"
      ],
      cols: ["Yes", "No"],
      answer: [0, 0, 1, 0],
      why: "Tested records and signed agreements give reliable data. An informal guess from a director is unreliable and may be biased.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-10", o: "d2b", type: "mc", marks: 2, diff: 1,
      stem: "At which stages of the audit do the ISAs require analytical procedures to be performed?",
      options: [
        "Only as substantive procedures",
        "Only at the final review",
        "At planning and near the end",
        "Only when controls are weak"
      ],
      answer: 2,
      wrong: { 0: "Substantive analytics are optional; planning and final analytics are required.", 1: "They are also required at planning for risk assessment.", 3: "Their use does not depend on controls." },
      why: "Analytical procedures are required as risk assessment procedures at planning and near the end of the audit to form an overall conclusion; as substantive tests they are a choice.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-11", o: "d2b", type: "mc", marks: 2, diff: 3,
      stem: "Tollgarth Co's payables days fell from 60 to 32, though purchases and supplier terms were unchanged and the bank balance fell. Which risk does this most suggest?",
      options: [
        "Payables may be overstated",
        "Payables may be understated",
        "Revenue may be overstated",
        "Inventory may be understated"
      ],
      answer: 1,
      wrong: { 0: "Fewer days outstanding suggests a lower, not higher, balance.", 2: "Payables days measure purchases, not sales.", 3: "Payables days do not directly measure inventory." },
      why: "With unchanged terms and falling cash, paying faster is unlikely, so the low balance points to unrecorded liabilities: a completeness risk.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-12", o: "d2b", type: "mc", marks: 2, diff: 2,
      stem: "Umberfield Co lets 20 identical flats at $1,200 a month each. All were let for the whole year. Recorded rental income is $252,000. What difference should the auditor consider?",
      options: ["$36,000 above expectation", "$12,000 below expectation", "$36,000 below expectation", "No difference"],
      answer: 2,
      wrong: { 0: "Recorded income is lower than the $288,000 expected, not higher.", 1: "This uses 11 months instead of 12: 20 × 1,200 × 11 = 264,000.", 3: "This takes the recorded figure as the expectation." },
      why: "Expected income = 20 × $1,200 × 12 = $288,000. Recorded income of $252,000 is $36,000 lower, which may mean unrecorded rent or flats not let, so it must be investigated.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-13", o: "d2b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following makes the data used in a substantive analytical procedure more reliable?",
      options: [
        "It was prepared by the staff responsible for the figure being tested",
        "It comes from an independent external source",
        "It has not been tested by the auditor",
        "It was produced under weak controls"
      ],
      answer: 1,
      wrong: { 0: "Data prepared by those responsible for the figure is less independent.", 2: "Untested data is less reliable.", 3: "Weak controls reduce reliability." },
      why: "Data from independent external sources, or from internal sources with good controls that have been tested, gives a more reliable expectation.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-14", o: "d2b", type: "mr", marks: 2, diff: 3,
      stem: "Vintners Row Co's depreciation charge on equipment costing $800,000, depreciated at 20% straight line, is recorded at $140,000. The acceptable difference is $10,000. Which TWO conclusions are correct?",
      options: [
        "The expected charge is $160,000",
        "The difference of $20,000 is within the acceptable amount",
        "The difference should be investigated and explanations corroborated",
        "The charge must be correct because the rate is unchanged",
        "The expected charge is $140,000"
      ],
      answer: [0, 2],
      wrong: { 1: "$20,000 exceeds the $10,000 threshold.", 3: "An unchanged rate does not prove the recorded figure is right.", 4: "20% of $800,000 is $160,000." },
      why: "Expected depreciation = $800,000 × 20% = $160,000. The $20,000 gap is above the threshold, so it needs investigation, for example fully depreciated or disposed assets.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2b-15", o: "d2b", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following is a reason a substantive analytical procedure might give little assurance?",
      options: [
        "The relationship between the figures is stable and predictable over time",
        "The data is external and tested",
        "The expectation is too imprecise to reveal a material error",
        "The acceptable difference is below materiality"
      ],
      answer: 2,
      wrong: { 0: "A stable relationship increases assurance.", 1: "Reliable data increases assurance.", 3: "A threshold below materiality is appropriate." },
      why: "If the expectation is too rough, a material misstatement could hide within the gap, so the procedure would not give the evidence needed.",
      rev: ['solve', 'fact']
    },
    // d2c: accounting estimates
    {
      id: "d2c-01", o: "d2c", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are accounting estimates?",
      options: [
        "An allowance for receivables that may not be collected",
        "Cash held at the bank at the year end",
        "A provision for warranty claims",
        "Share capital issued in the year",
        "The amount paid for a new van"
      ],
      answer: [0, 2],
      wrong: { 1: "A bank balance can be confirmed exactly.", 3: "Share capital is a fact recorded in documents.", 4: "The price paid is known from the invoice." },
      why: "Allowances and provisions depend on judgements about uncertain future outcomes, so they are measured with estimation uncertainty.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2c-02", o: "d2c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is the main reason accounting estimates are difficult to audit?",
      options: [
        "They are always immaterial to the financial statements as a whole",
        "They depend on judgement about uncertain future events",
        "They are prepared by the external auditor for management",
        "They never appear in the financial statements"
      ],
      answer: 1,
      wrong: { 0: "Estimates are often material.", 2: "Management, not the auditor, prepares estimates.", 3: "Estimates appear throughout the financial statements." },
      why: "Estimates rely on management's judgement about the future, so there is no exact figure to verify and room for error and bias.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2c-03", o: "d2c", type: "mc", marks: 2, diff: 2,
      stem: "Yarrowby Co provides $120,000 for warranty claims. The auditor's reasonable range is $150,000 to $180,000. What is the minimum misstatement?",
      options: ["$30,000", "$45,000", "$60,000", "$0"],
      answer: 0,
      wrong: { 1: "This uses the midpoint of the range ($165,000).", 2: "This uses the top of the range.", 3: "Management's figure is outside the range, so there is a misstatement." },
      why: "When management's figure is outside the auditor's range, the misstatement is at least the gap to the nearest end of the range: $150,000 − $120,000 = $30,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2c-04", o: "d2c", type: "match", marks: 2, diff: 2,
      stem: "Is each of the following one of the auditor's ways of responding to the risk in an accounting estimate?",
      rows: [
        "Obtain evidence from events after the year end up to the auditor's report",
        "Test how management made the estimate",
        "Accept the estimate if management is experienced",
        "Develop the auditor's own point estimate or range"
      ],
      cols: ["Yes", "No"],
      answer: [0, 0, 1, 0],
      why: "The ISA responses are later events, testing management's method, assumptions and data, and developing an auditor's estimate. Experience is no substitute for evidence.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2c-05", o: "d2c", type: "mc", marks: 2, diff: 2,
      stem: "Why does the auditor review the outcome of the previous year's accounting estimates?",
      options: [
        "To correct last year's financial statements",
        "To criticise management's past judgements",
        "To judge management's process and spot bias",
        "To decide the audit fee"
      ],
      answer: 2,
      wrong: { 0: "The review informs risk assessment; it does not reopen last year's statements.", 1: "A reasonable estimate can differ from the outcome; the aim is not to criticise.", 3: "The fee is not set this way." },
      why: "Comparing last year's estimates with what happened helps the auditor judge how reliable management's estimating is and whether there are signs of bias.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2c-06", o: "d2c", type: "mc", marks: 2, diff: 2,
      stem: "Zephyr Kitchens Co estimates its allowance for receivables at the year end. Which evidence from after the year end is most useful?",
      options: [
        "Cash received from customers after the year end",
        "The sales budget for next year",
        "Sales made to new customers after the year end",
        "The directors' plans to expand"
      ],
      answer: 0,
      wrong: { 1: "Budgets are forecasts, not evidence of recovery.", 2: "New sales say nothing about year-end debts.", 3: "Expansion plans are not relevant to recoverability." },
      why: "Cash received after the year end from year-end debtors shows which balances were recoverable, giving direct evidence on the allowance.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2c-07", o: "d2c", type: "mc", marks: 2, diff: 1,
      stem: "The lack of precision in measuring an amount because it depends on future events is called ________.\nWhich words correctly complete this sentence?",
      options: ["sampling risk", "estimation uncertainty", "detection risk", "control risk"],
      answer: 1,
      wrong: { 0: "Sampling risk arises from testing a sample, not the whole population.", 2: "Detection risk is the risk the auditor's procedures miss a misstatement.", 3: "Control risk is the risk controls fail to prevent or detect misstatement." },
      why: "Estimation uncertainty is the susceptibility of an estimate to an inherent lack of precision in its measurement.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2c-08", o: "d2c", type: "mr", marks: 2, diff: 3,
      stem: "Alcove Draper Co's directors receive a bonus if profit exceeds $5m. This year they cut the inventory write-down from 10% to 2% of slow-moving lines and lengthened machine useful lives. Which TWO responses are most appropriate?",
      options: [
        "Treat the changes as possible indicators of management bias",
        "Accept the changes because the directors know the business best",
        "Compare the assumptions with post year-end sales of slow-moving lines and with how long similar machines have lasted",
        "Ignore the bonus scheme as it is not part of the financial statements",
        "Rely on a written representation alone"
      ],
      answer: [0, 2],
      wrong: { 1: "Knowledge of the business does not remove the need for evidence.", 3: "Incentives are relevant to the risk of bias.", 4: "Representations cannot replace other evidence." },
      why: "Both changes raise profit and the directors have an incentive, so bias is a risk. The auditor tests the assumptions against evidence such as later sales and asset histories.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2c-09", o: "d2c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. The auditor may use an auditor's expert to help evaluate a specialist estimate such as a property valuation.\n2. Written representations from management are sufficient evidence for an accounting estimate.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: representations support but cannot replace other evidence.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: experts help where special skills are needed." },
      why: "Where an estimate needs expertise outside accounting, the auditor may use an expert. Written representations are supporting evidence only.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2c-10", o: "d2c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is a procedure to test how management made its estimate of a warranty provision?",
      options: [
        "Circularise the company's customers",
        "Recalculate the total of the sales ledger",
        "Count the inventory at the year end",
        "Compare the claim rate with past claims"
      ],
      answer: 3,
      wrong: { 0: "Customers confirm debts owed, not warranty claims to come.", 1: "Casting the sales ledger tests receivables arithmetic.", 2: "An inventory count does not test the warranty assumptions." },
      why: "Testing management's method means checking its assumptions and data, such as whether the expected claim rate matches the company's actual history.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2c-11", o: "d2c", type: "match", marks: 2, diff: 2,
      stem: "Match each feature to the inherent risk factor it describes for an estimate.",
      rows: [
        "The model has many inputs and difficult calculations",
        "The outcome depends on a court case not yet decided",
        "Management must choose between several reasonable assumptions"
      ],
      cols: ["Complexity", "Estimation uncertainty", "Subjectivity"],
      answer: [0, 1, 2],
      why: "Complex models are complexity; dependence on an uncertain future outcome is estimation uncertainty; choosing among reasonable assumptions is subjectivity.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2c-12", o: "d2c", type: "mc", marks: 2, diff: 3,
      stem: "Bracewyn Co's provision for a legal claim is $300,000. The auditor's range is $250,000 to $350,000. What should the auditor conclude?",
      options: [
        "The provision is misstated by $50,000",
        "The provision is misstated by $100,000",
        "The provision must be adjusted up to $350,000, the top of the range",
        "No misstatement arises, as it is in the range"
      ],
      answer: 3,
      wrong: { 0: "$50,000 is the gap to an end of the range, but the figure is inside it.", 1: "$100,000 is the width of the range, not a misstatement.", 2: "There is no need to move to the top of a reasonable range." },
      why: "A figure within the auditor's reasonable range is not misstated, though the auditor still considers disclosure of the uncertainty and signs of bias.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2c-13", o: "d2c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is the LEAST likely indicator of management bias in accounting estimates?",
      options: [
        "Estimates change each year in the direction that meets profit targets",
        "Assumptions are chosen that are all at the optimistic end",
        "Management changes a method without a clear reason",
        "An estimate is based on a consistent method applied to updated data"
      ],
      answer: 3,
      wrong: { 0: "Changes that always help targets suggest bias.", 1: "Consistently optimistic assumptions suggest bias.", 2: "Unexplained changes in method may indicate bias." },
      why: "Applying the same method to updated data is what a neutral process looks like; the other features are common signs of bias.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2c-14", o: "d2c", type: "mc", marks: 2, diff: 1,
      stem: "When might an auditor need an auditor's expert for an estimate?",
      options: [
        "When it needs skills outside accounting",
        "Whenever the client has a small audit",
        "When management refuses to make any estimate",
        "When the estimate is a simple depreciation charge"
      ],
      answer: 0,
      wrong: { 1: "Size alone does not create a need for an expert.", 2: "Refusal is a separate issue, not a need for expertise.", 3: "Straightforward depreciation needs no specialist." },
      why: "An auditor's expert helps where evidence needs expertise in a field other than accounting or auditing, such as property, actuarial or engineering matters.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2c-15", o: "d2c", type: "mc", marks: 2, diff: 3,
      stem: "Consider these statements.\n1. If last year's estimate turned out very different from the outcome, last year's auditor must have failed.\n2. Disclosures about estimation uncertainty are part of the auditor's evaluation of an estimate.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: a reasonable estimate can differ from the outcome.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: the auditor evaluates the disclosures." },
      why: "Estimates are judgements under uncertainty, so outcomes can differ without anyone failing. The auditor evaluates whether the uncertainty is properly disclosed.",
      rev: ['solve', 'fact']
    },
    // d2d: small businesses
    {
      id: "d2d-01", o: "d2d", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is the main reason small businesses often have weak internal controls?",
      options: [
        "Too few staff to separate incompatible duties",
        "A legal ban on controls in small companies",
        "Auditors design their controls",
        "They have too many transactions"
      ],
      answer: 0,
      wrong: { 1: "There is no such ban.", 2: "Auditors do not design client controls.", 3: "Small businesses usually have fewer transactions." },
      why: "With few staff, one person often handles every stage of a transaction, so segregation of duties is not possible.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2d-02", o: "d2d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. An owner-manager closely involved in the business can provide a strong control.\n2. An owner-manager can override controls.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: the owner can bypass controls.", 1: "Statement 1 is also correct: close oversight detects errors.", 3: "Both statements are correct." },
      why: "An involved owner sees most transactions, which can detect errors, but the same power lets the owner bypass or overrule controls.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2d-03", o: "d2d", type: "mc", marks: 2, diff: 2,
      stem: "Bettismore Florists Co has three staff and the owner does all the bookkeeping. What audit approach is most likely to be used?",
      options: [
        "A controls-based approach with little substantive work",
        "A mainly substantive approach",
        "No audit work, as the business is small",
        "Reliance on the owner's word alone"
      ],
      answer: 1,
      wrong: { 0: "Weak controls make reliance on them inefficient.", 2: "An audit still needs sufficient appropriate evidence.", 3: "The owner's word must be corroborated." },
      why: "With few controls to rely on, testing them is rarely efficient, so the auditor tests the transactions and balances directly.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2d-04", o: "d2d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO sources of evidence are likely to be most useful in the audit of a small business with informal records?",
      options: [
        "Bank statements received from the bank",
        "Detailed documentation of internal controls",
        "Supplier invoices and statements",
        "Internal audit reports",
        "Minutes of a formal audit committee"
      ],
      answer: [0, 2],
      wrong: { 1: "Small businesses rarely document controls in detail.", 3: "Small businesses rarely have internal audit.", 4: "Small businesses rarely have audit committees." },
      why: "Third-party documents such as bank statements and supplier invoices usually exist even where internal records are informal.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2d-05", o: "d2d", type: "mc", marks: 2, diff: 2,
      stem: "Copsemere Café Co takes most of its sales in cash. Which assertion for revenue is at greatest risk?",
      options: ["Occurrence", "Classification", "Cut-off", "Completeness"],
      answer: 3,
      wrong: { 0: "The risk with cash is income not recorded, not fictitious income.", 1: "Cash sales are unlikely to be misclassified.", 2: "Period errors are possible but less of a risk than omission." },
      why: "Cash can be taken without being recorded, so the key risk is that not all sales are recorded: completeness.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2d-06", o: "d2d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about auditing small businesses true or false?",
      rows: [
        "Third-party documents are often good evidence",
        "Written representations can replace missing records",
        "Tests of controls are often not efficient",
        "Owner involvement removes all risk of fraud"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Third-party evidence and a substantive approach suit small businesses. Representations cannot replace evidence that should exist, and the owner can commit fraud.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2d-07", o: "d2d", type: "mc", marks: 2, diff: 3,
      stem: "The records of Dunholt Joinery Co are so incomplete that the auditor cannot obtain sufficient appropriate evidence over material sales. What does this represent?",
      options: [
        "An inherent limitation that needs no further action",
        "A matter to note only in the management letter",
        "A scope limitation that may modify the opinion",
        "A reason to rely on the owner's estimate"
      ],
      answer: 2,
      wrong: { 0: "Lack of evidence over a material area must be considered for the opinion.", 1: "A management letter does not deal with the opinion.", 3: "An unsupported estimate is not sufficient evidence." },
      why: "If sufficient appropriate evidence cannot be obtained, the auditor considers the effect on the opinion: a qualified opinion or a disclaimer, depending on pervasiveness.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2d-08", o: "d2d", type: "mc", marks: 2, diff: 1,
      stem: "When managers bypass or overrule controls, often to commit or hide fraud, this is called ________.\nWhich words correctly complete this sentence?",
      options: ["segregation of duties", "management override", "internal audit", "a walk-through"],
      answer: 1,
      wrong: { 0: "Segregation of duties is a control, not a way around controls.", 2: "Internal audit monitors controls.", 3: "A walk-through traces a transaction to understand a system." },
      why: "Management override is the risk that those in charge bypass controls, which is high where one owner controls everything.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2d-09", o: "d2d", type: "mc", marks: 2, diff: 2,
      stem: "Elmbrae Grocers Co is a small shop with no till: the owner writes each day's cash takings in a book. Which of the following gives the best evidence on the completeness of its cash sales?",
      options: [
        "Ask the owner if all sales were recorded",
        "Vouch the takings book totals to the cash book",
        "Obtain a written representation that sales are complete",
        "Compare gross margin with prior years and similar shops"
      ],
      answer: 3,
      wrong: { 0: "Enquiry alone is not sufficient.", 1: "Both records come from the owner's own figures, so a sale left out of one is left out of both.", 2: "A representation alone cannot prove completeness." },
      why: "With no till, there is no source record of each sale. Purchases are supported by supplier invoices, so a margin below what purchases and the usual mark-up imply, or below similar shops, points to unrecorded takings.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2d-10", o: "d2d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are typical features of small businesses that affect the audit?",
      options: [
        "Ownership and management concentrated in a few people",
        "A large internal audit department",
        "Few staff, so limited segregation of duties",
        "Many layers of management",
        "Complex group structures"
      ],
      answer: [0, 2],
      wrong: { 1: "Small businesses rarely have internal audit.", 3: "They usually have few levels of management.", 4: "They usually have simple structures." },
      why: "Small businesses usually have owners who manage and few staff, which limits segregation and raises the risk of override.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2d-11", o: "d2d", type: "mc", marks: 2, diff: 3,
      stem: "The owner of Fennick Motors Co tells the auditor that a $25,000 payment to a building firm was for repairs to the garage. Which is the best further procedure?",
      options: [
        "Accept the explanation, as the owner knows the business",
        "Obtain a written representation and do nothing else",
        "Inspect the invoice and see the work done",
        "Treat the payment as personal drawings without evidence"
      ],
      answer: 2,
      wrong: { 0: "The owner's word must be corroborated, especially as personal spending may be mixed in.", 1: "A representation alone is not sufficient.", 3: "The auditor should not conclude without evidence either way." },
      why: "Inspecting the invoice and seeing the work corroborates that the cost is a business repair, not the owner's personal spending.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2d-12", o: "d2d", type: "mc", marks: 2, diff: 2,
      stem: "Why may analytical procedures give less assurance in the audit of a small business?",
      options: [
        "Analytical procedures are not allowed for small businesses",
        "The records the expectations rely on may be unreliable",
        "Small businesses have too much data",
        "Analytical procedures need an internal audit function"
      ],
      answer: 1,
      wrong: { 0: "They are allowed and often useful.", 2: "Small businesses usually have less data.", 3: "No internal audit function is needed." },
      why: "Analytical procedures depend on reliable data. Informal or incomplete records weaken the expectation, though margins can still help on completeness.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2d-13", o: "d2d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. In a small business the auditor may find that owner review is the main control.\n2. Small businesses never need audit evidence from third parties.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: third-party evidence is especially valuable in small businesses.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: owner review is often the key control." },
      why: "Where formal controls are few, the owner's review of transactions is often the main control. Third-party documents are among the best evidence available.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2d-14", o: "d2d", type: "match", marks: 2, diff: 3,
      stem: "Gorsemoor Garden Co is a small business. Does each fact increase the risk of material misstatement?",
      rows: [
        "The owner pays some personal bills from the business account",
        "All supplier invoices are kept and filed by date",
        "The owner alone records and banks cash takings",
        "The bank sends monthly statements directly to the owner"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "Personal bills paid by the business and one person handling cash raise the risk of misstatement. Filed invoices and bank statements are evidence, not risks.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2d-15", o: "d2d", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a typical reason for weak controls in a small business?",
      options: [
        "Few staff to divide duties between",
        "Limited money to spend on control systems",
        "Informal procedures with little documentation",
        "A requirement to have an audit committee"
      ],
      answer: 3,
      wrong: { 0: "Few staff is a typical reason.", 1: "Limited resources is a typical reason.", 2: "Informal procedures are typical." },
      why: "Small businesses are not usually required to have audit committees; few staff, limited resources and informality are what weaken their controls.",
      rev: ['solve', 'fact']
    },
    // d2e: tests of control vs substantive procedures
    {
      id: "d2e-01", o: "d2e", type: "match", marks: 2, diff: 1,
      stem: "Is each procedure a test of control or a substantive procedure?",
      rows: [
        "Inspect purchase invoices for the manager's approval signature",
        "Agree invoice amounts to orders and goods received notes",
        "Observe two staff opening the post together",
        "Confirm year-end balances with customers"
      ],
      cols: ["Test of control", "Substantive procedure"],
      answer: [0, 1, 0, 1],
      why: "Checking for approval and watching a control operate test controls. Agreeing amounts and confirming balances test the figures themselves.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2e-02", o: "d2e", type: "mc", marks: 2, diff: 1,
      stem: "What does a test of control evaluate?",
      options: [
        "Whether a balance is correctly valued",
        "Whether a control operated effectively",
        "Whether the financial statements are complete",
        "Whether the client should be accepted"
      ],
      answer: 1,
      wrong: { 0: "Valuation of a balance is tested substantively.", 2: "Completeness of figures is tested substantively.", 3: "Acceptance is a decision before the audit." },
      why: "A test of control looks at operating effectiveness: did the control work as designed throughout the period?",
      rev: ['solve', 'fact']
    },
    {
      id: "d2e-03", o: "d2e", type: "mr", marks: 2, diff: 2,
      stem: "In which TWO situations must or should the auditor test controls?",
      options: [
        "The auditor expects controls to work and plans to rely on them",
        "Controls are known to be weak",
        "Substantive procedures alone cannot provide sufficient appropriate evidence",
        "Testing controls would cost more than the substantive work saved",
        "The client has no controls over the area"
      ],
      answer: [0, 2],
      wrong: { 1: "Weak controls cannot be relied on, so testing them is pointless.", 3: "If it is not efficient, the auditor uses a substantive approach.", 4: "Absent controls cannot be tested." },
      why: "Controls are tested when the auditor plans to rely on them, or when substantive procedures alone cannot give enough evidence, as in highly automated systems.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2e-04", o: "d2e", type: "mc", marks: 2, diff: 2,
      stem: "Tests of controls at Greywater Logistics Co show the approval control over purchase invoices was missed on many items. What should the auditor do?",
      options: [
        "Increase substantive procedures on purchases and payables",
        "Reduce substantive procedures, as the deviation is now known",
        "Ignore the deviations if the total purchases look reasonable",
        "Rely on the control anyway"
      ],
      answer: 0,
      wrong: { 1: "Finding deviations increases, not decreases, risk.", 2: "Deviations must be evaluated, not ignored.", 3: "A control that failed cannot be relied on." },
      why: "Deviations mean the control cannot be relied on, so the auditor revises the risk assessment and obtains more substantive evidence.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2e-05", o: "d2e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. If controls are relied on, the auditor still needs substantive procedures on material areas.\n2. If the auditor uses evidence from an earlier audit for an unchanged control that does not address a significant risk, the control must still be tested at least once in every third audit.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: ISA 330 requires such a control to be tested at least once in every third audit.", 1: "Statement 1 is also correct: substantive work is always required on material areas.", 3: "Both statements are correct." },
      why: "Substantive procedures are always required on material items. Evidence on unchanged controls can be carried forward, but each relied-on control must be tested at least every third audit.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2e-06", o: "d2e", type: "mc", marks: 2, diff: 3,
      stem: "Hartsoll Pharma Co's auditor plans to rely on controls over a significant risk in revenue. Those controls were tested last year and have not changed. What must the auditor do?",
      options: [
        "Use last year's results with no further work",
        "Test the controls again this year",
        "Test them next year instead",
        "Replace the tests with enquiry of management"
      ],
      answer: 1,
      wrong: { 0: "Controls over significant risks cannot rely on earlier audit evidence.", 2: "Waiting a year breaks the rule for significant risks.", 3: "Enquiry alone is not sufficient evidence of operating effectiveness." },
      why: "Where the auditor relies on controls over a significant risk, it must test them in the current period, whatever earlier audits found.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2e-07", o: "d2e", type: "mc", marks: 2, diff: 1,
      stem: "An audit approach that uses both tests of controls and substantive procedures is called a ________ approach.\nWhich word correctly completes this sentence?",
      options: ["substantive", "combined", "systems-only", "analytical"],
      answer: 1,
      wrong: { 0: "A substantive approach does not rely on controls.", 2: "There is no approach that uses controls tests alone.", 3: "Analytics are one kind of substantive procedure, not an approach." },
      why: "A combined approach tests controls to reduce, but not remove, the substantive work needed.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2e-08", o: "d2e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is a substantive procedure for Ivystone Hotels Co's payroll?",
      options: [
        "Observe the wages clerk handing out pay slips",
        "Inspect evidence that the HR manager approved new joiners",
        "Recalculate gross and net pay for a sample of employees",
        "Check that payroll access needs a password"
      ],
      answer: 2,
      wrong: { 0: "Watching pay slips handed out tests a control.", 1: "Evidence of approval tests a control.", 3: "Password checks test an IT control." },
      why: "Recalculating pay tests whether the payroll figures are accurate, so it is a substantive test of details.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2e-09", o: "d2e", type: "mc", marks: 2, diff: 3,
      stem: "Jessamy Textiles Co runs a highly automated online sales system with no paper records. Why might the auditor have to test controls?",
      options: [
        "Tests of controls are always cheaper than substantive tests",
        "Substantive procedures alone may not be enough",
        "The ISAs ban substantive procedures for online sales",
        "Automated systems never contain errors"
      ],
      answer: 1,
      wrong: { 0: "Cost varies; it is not always cheaper.", 2: "Substantive procedures are always required for material areas.", 3: "Automated systems can still contain errors." },
      why: "Where transactions are processed and recorded only electronically, evidence of their accuracy may depend on the controls over the system working.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2e-10", o: "d2e", type: "match", marks: 2, diff: 2,
      stem: "Match each procedure on Kilnbrae Ceramics Co's sales to its type.",
      rows: [
        "Test that the system blocks orders above a customer's credit limit",
        "Trace despatch notes to sales invoices and the ledger",
        "Compare monthly sales with last year and investigate differences"
      ],
      cols: ["Test of control", "Test of details", "Analytical procedure"],
      answer: [0, 1, 2],
      why: "Testing that the credit-limit block works is a test of control; tracing documents is a test of details; comparing sales trends is a substantive analytical procedure.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2e-11", o: "d2e", type: "mc", marks: 2, diff: 2,
      stem: "When might an auditor choose not to test controls at all?",
      options: [
        "When controls are expected to work well and testing is efficient",
        "When the risk is significant and controls are relied on",
        "When controls are weak or testing them would not be efficient",
        "When substantive procedures alone cannot give enough evidence"
      ],
      answer: 2,
      wrong: { 0: "This is when testing controls is worthwhile.", 1: "Relied-on controls over a significant risk must be tested.", 3: "This is when controls must be tested." },
      why: "If controls are weak or testing them costs more than it saves, the auditor uses a substantive approach.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2e-12", o: "d2e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are tests of control?",
      options: [
        "Reperform a sample of credit checks made before orders were accepted",
        "Agree the cash book balance to the bank confirmation",
        "Inspect bank reconciliations for evidence of review by the finance manager",
        "Recalculate the depreciation charge",
        "Count a sample of inventory items"
      ],
      answer: [0, 2],
      wrong: { 1: "Agreeing a balance tests the figure.", 3: "Recalculating depreciation tests the figure.", 4: "Counting items tests existence of inventory." },
      why: "Reperforming a control and inspecting evidence that a review took place test whether controls worked, not the figures.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2e-13", o: "d2e", type: "mc", marks: 2, diff: 3,
      stem: "The auditor of Lowenna Foods Co inspects 30 purchase invoices for a stamp showing the price was checked to the order, and also checks the price on each invoice to the order. Which statement is correct?",
      options: [
        "Both are tests of control over purchases",
        "Both are substantive procedures",
        "Neither is useful, as the same invoices are used",
        "The stamp check tests a control; the price check is substantive"
      ],
      answer: 3,
      wrong: { 0: "Checking the price itself tests the figure.", 1: "Checking for the stamp tests the control.", 2: "Using the same items for both tests (a dual-purpose test) is efficient and valid." },
      why: "Evidence that the check was done tests the control; verifying the price tests the amount. The same sample can serve both purposes.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2e-14", o: "d2e", type: "mc", marks: 2, diff: 2,
      stem: "A case where a control was not performed as it should have been is called a ________.\nWhich word correctly completes this sentence?",
      options: ["misstatement", "deviation", "anomaly", "limitation"],
      answer: 1,
      wrong: { 0: "A misstatement is an error in a figure, found by substantive tests.", 2: "An anomaly is a misstatement shown not to represent the population.", 3: "A limitation relates to scope or evidence." },
      why: "In tests of controls, a failure of the control to operate is a deviation; in substantive tests, an error in the amount is a misstatement.",
      rev: ['solve', 'fact']
    },
    {
      id: "d2e-15", o: "d2e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is the LEAST appropriate statement about tests of controls?",
      options: [
        "They can reduce the substantive work needed",
        "They test operating effectiveness over the period",
        "They give direct evidence that a balance is right",
        "They are used when the auditor plans to rely on controls"
      ],
      answer: 2,
      wrong: { 0: "This is correct: reliance on controls reduces substantive work.", 1: "This is correct: tests cover operation through the period.", 3: "This is correct: reliance is the reason to test." },
      why: "Tests of controls give indirect evidence by showing controls worked; direct evidence on a balance comes from substantive procedures.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-d2-01", area: "d", o: ["d2a", "d2b", "d2c", "d2e"],
      scenario: "Mardrake Pine Co makes wooden furniture. Its year end is 31 October. The audit senior, Tobias Wrenfield, has the extracts below. The company has 60 production staff all year; last year their average wage was $25,000 and a 4% rise applied from 1 November. The directors earn a bonus if profit before tax rises by 10%. This year they reduced the warranty provision to 1% of sales, from 3% last year, saying quality has improved. Tobias plans to rely on controls over purchases, which were tested last year and have not changed.",
      table: {
        caption: "Mardrake Pine Co: extracts ($'000)",
        head: ["Item", "20X6", "20X5"],
        rows: [
          ["Revenue", "8,000", "7,500"],
          ["Cost of sales", "5,200", "5,250"],
          ["Production wages", "1,620", "1,500"],
          ["Trade receivables", "1,315", "925"],
          ["Warranty provision", "80", "225"]
        ]
      },
      items: [
        {
          id: "mtq-d2-01-1", type: "mc", marks: 2, diff: 1,
          stem: "What is Mardrake Pine Co's gross margin for 20X6?",
          options: ["30%", "35%", "54%", "65%"],
          answer: 1,
          wrong: { 0: "This is last year's margin: (7,500 − 5,250) ÷ 7,500.", 2: "This divides gross profit by cost of sales: 2,800 ÷ 5,200.", 3: "This is cost of sales as a share of revenue." },
          why: "Gross margin = (8,000 − 5,200) ÷ 8,000 = 35%, up from 30%, a rise the auditor should investigate given the bonus incentive.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d2-01-2", type: "mc", marks: 2, diff: 2,
          stem: "What is Tobias's expected figure for production wages, and how does it compare with the recorded figure?",
          options: [
            "$1,500,000, so recorded wages are $120,000 too high",
            "$1,560,000, so recorded wages are $60,000 above expectation",
            "$1,620,000, so recorded wages match the expectation",
            "$1,622,400, so recorded wages are close to expectation"
          ],
          answer: 1,
          wrong: { 0: "This leaves out the 4% rise.", 2: "This takes the recorded figure as the expectation.", 3: "This applies the 4% rise twice." },
          why: "Expected wages = 60 × $25,000 × 1.04 = $1,560,000. Recorded wages of $1,620,000 are $60,000 higher, so the gap needs explaining and corroborating.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d2-01-3", type: "mr", marks: 2, diff: 2,
          stem: "Receivables days rose from 45 to 60 days. Which TWO substantive procedures best respond to this?",
          options: [
            "Agree a sample of year-end balances to cash received after the year end",
            "Inspect evidence that credit limits were approved",
            "Review the aged receivables listing for old balances and discuss them with credit control",
            "Reduce the sample of receivables tested",
            "Observe the sales clerk raising invoices"
          ],
          answer: [0, 2],
          wrong: { 1: "Inspecting approval is a test of control, not substantive.", 3: "A rise in risk calls for more, not less, testing.", 4: "Observing a process tests a control." },
          why: "Longer collection suggests recoverability problems or overstated receivables. After-date cash and a review of old balances test existence and valuation directly.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d2-01-4", type: "mc", marks: 2, diff: 3,
          stem: "Which is the most appropriate response to the cut in the warranty provision?",
          options: [
            "Accept it, as the directors say quality has improved",
            "Rely on a written representation from the directors",
            "Test the 1% rate against actual claims and consider bias",
            "Ignore it, as the provision is smaller this year"
          ],
          answer: 2,
          wrong: { 0: "The directors' view needs evidence, especially given the bonus.", 1: "Representations cannot replace other evidence.", 3: "A large fall in an estimate that raises profit is a risk, not a reason to ignore it." },
          why: "The cut raises profit when directors have a bonus incentive, a sign of possible bias. The auditor tests the assumption against actual claims experience.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d2-01-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Tobias's plan to rely on purchase controls true or false?",
          rows: [
            "As the controls are unchanged and do not address a significant risk, he may use last year's results if each is tested at least once in every third audit",
            "Relying on the controls removes the need for substantive work on purchases",
            "If tests find deviations, he should increase substantive testing",
            "Inspecting invoices for evidence of approval is a test of control"
          ],
          cols: ["True", "False"],
          answer: [0, 1, 0, 0],
          why: "Unchanged controls may be carried forward but tested at least every third audit; deviations call for more substantive work; approval evidence tests a control. Material areas always need substantive procedures.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
