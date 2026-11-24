// ACCA AA part C1: The five parts of internal control. Original content (see acca/tools/FORMAT.md).
(window.ACCA_AA_DATA = window.ACCA_AA_DATA || {}).c1 = {
  lessons: {
    c1a: {
      cap: "Why study controls",
      tldr: "The auditor must understand the client's internal control to assess the risks of material misstatement and choose the right tests.",
      icon: "search",
      points: [
        { h: "Internal control", t: "The process that **those charged with governance, management and other staff** design, put in place and maintain to give **reasonable assurance** about reliable financial reporting, effective and efficient operations, and compliance with laws." },
        { h: "A duty under ISA 315", t: "The auditor must understand the **system of internal control relevant to preparing the financial statements**, on every audit, even where it plans to test only substantively." },
        { h: "Why it matters", t: "The understanding helps the auditor see **what could go wrong**, assess the **risks of material misstatement** (including **control risk**), and design the **nature, timing and extent** of further procedures." },
        { h: "Choosing the approach", t: "If controls look well designed, the auditor may plan to **rely on them** and test them. If they are weak, it plans a mainly **substantive** approach. Where substantive work alone cannot give enough evidence, controls **must** be tested." },
        { h: "Design and implementation", t: "For relevant controls, the auditor **evaluates the design** (could it prevent, or detect and correct, a material misstatement?) and checks it has been **implemented** (does it exist and is it used?)." },
        { h: "How it checks", t: "By **enquiry** of staff **plus** observation, inspection of documents or a **walk-through**. Enquiry alone is not enough to show a control is implemented." },
        { h: "Not a test of controls", t: "Understanding a control is **not** evidence that it **operated effectively** all year; that needs **tests of controls** on a sample over the period." },
        { h: "Not every control", t: "Only controls that bear on **financial reporting** matter. Controls aimed at operational efficiency, such as route planning, usually do not, unless they affect amounts in the statements." }
      ],
      visual: {
        kind: "flow", title: "From understanding to audit approach",
        steps: [
          { h: "Understand the system", t: "The five components, through enquiry and documents" },
          { h: "Evaluate design", t: "Could the control stop or catch a material error?" },
          { h: "Check implementation", t: "Walk-through, observation or inspection" },
          { h: "Assess control risk", t: "Low if well designed and relied on" },
          { h: "Choose further procedures", t: "Tests of controls, substantive work or both" }
        ]
      },
      terms: [
        { t: "Internal control", d: "The process set up by those charged with governance, management and staff to give reasonable assurance that the entity meets its reporting, operating and compliance objectives." },
        { t: "System of internal control", d: "The whole set of an entity's internal control, made up of five interrelated components." },
        { t: "Design and implementation", d: "Whether a control could, by its design, prevent or detect and correct a material misstatement, and whether it actually exists and is in use." },
        { t: "Operating effectiveness", d: "Whether a control worked as designed, consistently, throughout the period." }
      ],
      example: {
        scenario: "Drummond Feeds Co sells animal feed on credit. Its credit controller says that every new customer is credit-checked before the first order is accepted.",
        steps: [
          "Relevance: the credit check affects whether receivables are recoverable, so it bears on the financial statements.",
          "Design: a check before the first order could stop sales to customers unlikely to pay, so the design looks suitable.",
          "Implementation: the auditor follows one new customer's order through the system and inspects the signed credit check, rather than relying on what the controller said.",
          "Approach: as the control is well designed and implemented, the auditor may plan to rely on it and test its operation over the year."
        ],
        answer: "The understanding supports a plan to test the credit control and, if it works, reduce substantive testing of receivables' recoverability."
      },
      traps: [
        { wrong: "Understanding controls is optional with a substantive approach.", right: "ISA 315 requires it on every audit, to assess the risks of material misstatement." },
        { wrong: "Asking staff is enough to show a control is used.", right: "Enquiry must be combined with observation, inspection or a walk-through." },
        { wrong: "A walk-through proves a control worked all year.", right: "It shows implementation at a point in time; tests of controls show operation over the period." }
      ],
      check: {
        q: "Internal control gives what level of assurance that the entity's objectives are met?",
        options: ["Absolute", "Reasonable", "None"],
        answer: 1,
        why: "Because of its inherent limitations, internal control can only give reasonable assurance."
      }
    },
    c1b: {
      cap: "Tone, risk, monitoring",
      tldr: "The control environment sets the tone; the risk assessment process spots business risks; monitoring checks that controls keep working.",
      icon: "people",
      points: [
        { h: "Five components", t: "ISA 315 groups internal control into five parts: the **control environment**, the **risk assessment process**, the **process to monitor** controls, the **information system and communication**, and **control activities**." },
        { h: "Control environment", t: "The **attitudes, awareness and actions** of management and those charged with governance: the **tone at the top** and the foundation for every other component." },
        { h: "What it includes", t: "**Integrity and ethical values** communicated and enforced, **independent oversight** by those charged with governance, a clear **structure** with **authority and responsibility** assigned, **competent** staff, and holding people **accountable**." },
        { h: "Why it matters", t: "A weak environment, such as a dominant chief executive who overrides controls, can **undermine** every other control. A strong one helps but cannot by itself **prevent** misstatement." },
        { h: "Risk assessment process", t: "How the entity **identifies business risks** relevant to financial reporting, **assesses** their significance and likelihood, and **decides** how to respond." },
        { h: "When the process misses", t: "If the auditor finds a risk of material misstatement that management's process should have caught, it considers **why** the process failed and whether this is a **significant deficiency**." },
        { h: "Monitoring of controls", t: "**Ongoing** checks built into normal management work and **separate evaluations** such as internal audit reviews, using information from outsiders such as customer complaints and regulators, with deficiencies **corrected** on time." },
        { h: "Indirect controls", t: "These three components are mostly **indirect**: they rarely stop a single error themselves but affect how well the **direct** controls work." }
      ],
      visual: {
        kind: "compare", title: "The five components of internal control",
        cols: ["Kind", "Example"],
        rows: [
          { h: "Control environment", cells: ["Indirect", "Board enforces a code of conduct"] },
          { h: "Risk assessment process", cells: ["Indirect", "Finance team reviews new reporting risks"] },
          { h: "Monitoring of controls", cells: ["Indirect", "Internal audit tests branch controls"] },
          { h: "Information system and communication", cells: ["Mostly direct", "Ledgers, journals, policy manuals"] },
          { h: "Control activities", cells: ["Direct", "Approvals, reconciliations, segregation"] }
        ]
      },
      terms: [
        { t: "Control environment", d: "The attitudes, awareness and actions of management and those charged with governance about internal control, which set the tone of the organisation." },
        { t: "Those charged with governance", d: "The people responsible for overseeing the strategic direction and accountability of the entity, such as the board of directors." },
        { t: "Risk assessment process", d: "The entity's process for identifying business risks relevant to financial reporting, assessing them and deciding how to respond." },
        { t: "Monitoring of controls", d: "The entity's process for checking, over time, that its internal controls are working and for correcting deficiencies." }
      ],
      example: {
        scenario: "At Holbeck Joinery Co the founder is chief executive and chairs a board of family members who never question him. He often tells the accounts team to post journals without support. There is no internal audit, and nobody reviews whether controls work.",
        steps: [
          "Control environment: a dominant chief executive and a board that gives no independent oversight make the environment weak.",
          "Override: journals posted on his instruction without support show management override of controls.",
          "Monitoring: with no internal audit and no reviews, failures in controls would not be found or fixed.",
          "Effect on the audit: the weak environment undermines other controls, so the auditor assesses a higher risk of material misstatement, including fraud, and tests journals substantively."
        ],
        answer: "The control environment and monitoring are weak, so the auditor plans little reliance on controls and more substantive work, especially on journals."
      },
      traps: [
        { wrong: "A good control environment prevents all errors.", right: "It is a foundation; errors are prevented or caught by direct controls." },
        { wrong: "Monitoring is the external auditor's job.", right: "Monitoring is the entity's own process, by management and internal audit." },
        { wrong: "Small entities have no risk assessment process to understand.", right: "It may be informal, so the auditor asks management how it identifies and handles business risks." }
      ],
      check: {
        q: "Which component is often called the tone at the top?",
        options: ["Control activities", "The control environment", "The information system"],
        answer: 1,
        why: "The control environment reflects the attitudes and actions of management and those charged with governance, which set the tone of the organisation."
      }
    },
    c1c: {
      cap: "Systems and checks",
      tldr: "The information system records and reports transactions; control activities such as approvals and reconciliations stop or catch errors.",
      icon: "cpu",
      points: [
        { h: "Information system", t: "The policies, records and IT through which transactions are **initiated, recorded, processed and reported**, including the **general ledger**, standard and **non-standard journals** and the process for preparing the statements and disclosures." },
        { h: "Communication", t: "How the entity makes **roles and responsibilities** clear: policy manuals, reporting lines, communication between management and **those charged with governance**, and with outsiders such as **regulators**." },
        { h: "Control activities", t: "The actions that carry out management's policies to **prevent**, or **detect and correct**, misstatements. Preventive controls stop an error; detective controls find it afterwards." },
        { h: "Authorisation and verification", t: "**Authorisation**: a proper person approves a transaction before it happens. **Verification**: comparing two items, such as an invoice with a goods received note." },
        { h: "Reconciliations", t: "**Reconciliations** compare two sets of records and investigate differences, such as the bank statement with the cash book, or a control account with its ledger." },
        { h: "Physical and logical controls", t: "**Physical** controls protect assets: locked stores, safes, counts. **Logical** controls restrict access to programs and data, such as passwords and user rights." },
        { h: "Segregation of duties", t: "Different people **authorise** transactions, **record** them and have **custody** of the assets, so one person cannot both commit and hide an error or fraud." },
        { h: "IT controls", t: "**General IT controls** cover the whole IT environment: access security, program change management, back-ups. **Application controls** work within one process: input checks, batch totals, sequence checks, exception reports." }
      ],
      visual: {
        kind: "compare", title: "Types of control activity",
        cols: ["What it does", "Example"],
        rows: [
          { h: "Authorisation", cells: ["Approval before a transaction happens", "Manager signs orders over $5,000"] },
          { h: "Reconciliation", cells: ["Compares two records, explains differences", "Monthly bank reconciliation"] },
          { h: "Verification", cells: ["Compares two items for agreement", "Invoice matched to goods received note"] },
          { h: "Physical or logical", cells: ["Restricts access to assets or data", "Locked store; passwords"] },
          { h: "Segregation of duties", cells: ["Splits authorising, recording and custody", "Different staff order and pay"] }
        ]
      },
      terms: [
        { t: "Information system", d: "The procedures and records, manual and computerised, that initiate, record, process and report an entity's transactions." },
        { t: "Control activities", d: "The actions, such as approvals, reconciliations and segregation of duties, that help make sure management's instructions to prevent or catch errors are carried out." },
        { t: "Segregation of duties", d: "Giving the tasks of authorising, recording and holding assets to different people." },
        { t: "General IT controls", d: "Controls over the IT environment as a whole, such as access security, program changes and back-ups." },
        { t: "Application controls", d: "Controls within a single computer application that check the input, processing and output of its data." }
      ],
      example: {
        scenario: "At Ravensby Kitchens Co, one clerk, Petra Lunn, opens the post, records cheques received in the cash book and takes them to the bank. Nobody reconciles the cash book to the bank statement.",
        steps: [
          "Segregation: Petra handles custody (receiving and banking) and recording, so she could keep a cheque and leave it unrecorded.",
          "Reconciliation: with no bank reconciliation, differences between the cash book and the bank would not be detected.",
          "Risk: receipts could be stolen and the theft hidden, and cash or receivables misstated.",
          "Controls needed: two people open the post and list receipts; a different person records them; a manager reviews a monthly bank reconciliation."
        ],
        answer: "The missing control activities are segregation of duties and a reviewed bank reconciliation."
      },
      traps: [
        { wrong: "Authorisation can follow the transaction.", right: "Authorisation is approval before the transaction; a later check is a review or verification." },
        { wrong: "Passwords are an application control.", right: "Access security is a general IT control over the whole environment." },
        { wrong: "A reconciliation prevents errors.", right: "It is a detective control: it finds differences after they arise." }
      ],
      check: {
        q: "A monthly bank reconciliation is which kind of control?",
        options: ["Detective", "Preventive", "Monitoring by internal audit"],
        answer: 0,
        why: "A reconciliation finds and explains differences after transactions are recorded, so it detects rather than prevents errors."
      }
    }
  },
  questions: [
    // c1a: why the auditor studies internal control
    {
      id: "c1a-01", o: "c1a", type: "mc", marks: 2, diff: 1,
      stem: "Why does ISA 315 require the auditor to understand the entity's system of internal control?",
      options: [
        "To give a separate opinion on the controls",
        "To assess the risks of material misstatement",
        "To take over responsibility for the controls from management",
        "To set the audit fee"
      ],
      answer: 1,
      wrong: { 0: "A financial statement audit gives no opinion on the effectiveness of internal control.", 2: "Management and those charged with governance stay responsible for internal control.", 3: "The fee is not the purpose of the understanding." },
      why: "The understanding helps the auditor identify and assess risks of material misstatement and design the nature, timing and extent of further audit procedures.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-02", o: "c1a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are objectives that internal control is designed to help an entity achieve?",
      options: [
        "Reliable financial reporting",
        "A guaranteed level of profit",
        "Compliance with applicable laws and regulations",
        "The prevention of every possible error",
        "A lower external audit fee"
      ],
      answer: [0, 2],
      wrong: { 1: "No control can guarantee profits.", 3: "Internal control gives reasonable, not absolute, assurance.", 4: "A lower fee may follow, but it is not an objective of internal control." },
      why: "Internal control gives reasonable assurance about reliable financial reporting, effective and efficient operations and compliance with applicable laws and regulations.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-03", o: "c1a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. The auditor must understand internal control even when it plans a wholly substantive approach.\n2. Understanding a control is the same as testing its operating effectiveness.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: operating effectiveness needs tests of controls over the period.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: the understanding is always required." },
      why: "ISA 315 requires the understanding on every audit to assess risk. Evaluating design and implementation is not evidence that the control operated effectively throughout the period.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-04", o: "c1a", type: "mc", marks: 2, diff: 2,
      stem: "Which procedure is NOT enough on its own to show that a control has been implemented?",
      options: [
        "Observing the control being carried out",
        "A walk-through of a transaction",
        "Inspecting a signed approval",
        "Asking the staff who run the control"
      ],
      answer: 3,
      wrong: { 0: "Observation is a valid way to see a control in use.", 1: "A walk-through shows the control applied to a real transaction.", 2: "Inspection of evidence shows the control was performed." },
      why: "Enquiry alone is not sufficient to evaluate design or determine implementation; it must be combined with observation, inspection or a walk-through.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-05", o: "c1a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about internal control true or false?",
      rows: [
        "Management is responsible for designing internal control",
        "All of an entity's controls are relevant to the audit",
        "Understanding controls helps the auditor decide whether to test them",
        "A walk-through can show whether a control has been implemented"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Management designs internal control. Only controls bearing on financial reporting matter to the audit. The understanding guides the choice of tests, and a walk-through can confirm implementation.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-06", o: "c1a", type: "mc", marks: 2, diff: 2,
      stem: "Skylark Couriers Co runs several systems. Which control is LEAST likely to be relevant to the audit of its financial statements?",
      options: [
        "Approval by the sales manager of all credit notes over $500",
        "A system that plans the shortest routes for its drivers",
        "Monthly reconciliation of the payroll to the ledger",
        "Password access to the sales ledger"
      ],
      answer: 1,
      wrong: { 0: "Credit notes reduce revenue and receivables, so their approval bears on the statements.", 2: "The payroll reconciliation helps make staff costs complete and accurate.", 3: "Access controls protect the integrity of ledger data." },
      why: "Route planning concerns operational efficiency. Controls of that kind are usually not relevant to the audit unless they affect amounts in the financial statements.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-07", o: "c1a", type: "mc", marks: 2, diff: 1,
      stem: "Internal control is designed to provide ________ assurance that the entity's objectives will be achieved.\nWhich word correctly completes this sentence?",
      options: ["absolute", "limited", "reasonable", "negative"],
      answer: 2,
      wrong: { 0: "Inherent limitations mean no system gives absolute assurance.", 1: "Limited assurance is the term for review engagements, not internal control.", 3: "Negative assurance is a form of review conclusion, not a feature of controls." },
      why: "Internal control can give only reasonable assurance because of inherent limitations such as human error, collusion and management override.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-08", o: "c1a", type: "mc", marks: 2, diff: 1,
      stem: "Who designs, implements and maintains an entity's internal control?",
      options: [
        "Those charged with governance, management and other staff",
        "The external auditor",
        "The shareholders, voting on them in general meeting each year",
        "The tax authorities"
      ],
      answer: 0,
      wrong: { 1: "Designing the client's controls would make the auditor review its own work.", 2: "Shareholders own the entity but do not run its controls.", 3: "Tax authorities regulate tax, not the entity's controls." },
      why: "Internal control is the process designed, implemented and maintained by those charged with governance, management and other personnel.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-09", o: "c1a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following does an understanding of internal control help the auditor to do?",
      options: [
        "Express an opinion on the effectiveness of internal control",
        "Identify the types of misstatement that could occur",
        "Remove the need for any substantive procedures",
        "Design the nature, timing and extent of further procedures",
        "Transfer responsibility for fraud prevention to the auditor"
      ],
      answer: [1, 3],
      wrong: { 0: "The audit opinion is on the financial statements, not on controls.", 2: "Each material area still needs substantive procedures.", 4: "Preventing fraud stays with management and those charged with governance." },
      why: "ISA 315 says the understanding helps identify the types of potential misstatement and the factors affecting risk, and design further audit procedures.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-10", o: "c1a", type: "mc", marks: 2, diff: 3,
      stem: "Tamsin Vale Co sells online. Thousands of orders a day are taken, invoiced and paid by card entirely within its IT system, with no paper records. What is the best approach for revenue?",
      options: [
        "Test only the year-end receivables balance",
        "Rely on enquiry of the IT manager",
        "Avoid looking at the IT system, as it is too complex to understand",
        "Test the controls, as substantive work alone may not suffice"
      ],
      answer: 3,
      wrong: { 0: "Card sales leave little in receivables; revenue itself needs evidence.", 1: "Enquiry alone does not give enough evidence about controls.", 2: "The auditor must understand the IT system and may need specialists." },
      why: "Where transactions are processed automatically with no paper trail, substantive procedures alone may not give sufficient appropriate evidence, so the auditor must test the relevant controls.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-11", o: "c1a", type: "mc", marks: 2, diff: 2,
      stem: "What does it mean to evaluate the design of a control?",
      options: [
        "To check that the control worked on every single transaction in the year",
        "To ask management whether it likes the control",
        "To judge if it could prevent, or detect and correct, a material error",
        "To compare its cost with that of other controls"
      ],
      answer: 2,
      wrong: { 0: "That is testing operating effectiveness, not evaluating design.", 1: "Management's preference says nothing about design.", 3: "Cost matters to management, not to the auditor's evaluation of design." },
      why: "Evaluating design means judging whether the control, alone or with others, is capable of preventing, or detecting and correcting, material misstatements.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-12", o: "c1a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. If controls are poorly designed, the auditor may decide not to test them.\n2. Weak controls lead to a higher assessment of control risk.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct.", 1: "Statement 1 is also correct: testing a poorly designed control is pointless.", 3: "Both statements are correct." },
      why: "There is no point testing a control that could not work, so the auditor goes substantive. Weak controls mean control risk is assessed as high.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-13", o: "c1a", type: "match", marks: 2, diff: 3,
      stem: "For each procedure on the credit control at Brannock Fuels Co, what does it give evidence of?",
      rows: [
        "Reading the credit policy manual",
        "Following one new order through to see the credit check done",
        "Re-performing the credit check on 40 orders across the year"
      ],
      cols: ["Design", "Implementation", "Operating effectiveness"],
      answer: [0, 1, 2],
      why: "The manual shows what the control is meant to do (design); one walk-through shows it is in use (implementation); a sample across the year tests that it worked consistently (operating effectiveness).",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-14", o: "c1a", type: "mc", marks: 2, diff: 1,
      stem: "Control risk is the risk that a material misstatement will not be prevented, or detected and corrected, on time by ________.\nWhich words correctly complete this sentence?",
      options: ["the auditor's procedures", "the entity's internal control", "the audit committee's review", "the tax authorities"],
      answer: 1,
      wrong: { 0: "The risk that the auditor's procedures miss a misstatement is detection risk.", 2: "The audit committee is part of governance, but control risk covers the whole system.", 3: "Tax authorities are not part of the entity's controls." },
      why: "Control risk relates to the entity's internal control; detection risk relates to the auditor's procedures.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-15", o: "c1a", type: "mr", marks: 2, diff: 3,
      stem: "The auditor of Calderwood Mills Co finds that its controls over purchases are poorly designed. Which TWO actions should follow?",
      options: [
        "Plan a mainly substantive approach to purchases and payables",
        "Test the purchase controls on a large sample to rely on them",
        "Communicate the deficiency to the appropriate people",
        "Give an adverse opinion because of the weak controls",
        "Redesign the client's purchase controls as part of the audit"
      ],
      answer: [0, 2],
      wrong: { 1: "A control that is poorly designed cannot be relied on, however big the sample.", 3: "The opinion depends on misstatement in the statements, not on weak controls as such.", 4: "Designing client controls is management's job and would threaten independence." },
      why: "Poor design means no reliance, so the auditor relies on substantive work, and deficiencies found are communicated to management and, if significant, to those charged with governance.",
      rev: ['solve', 'fact']
    },

    // c1b: control environment, risk assessment process, monitoring
    {
      id: "c1b-01", o: "c1b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is part of the control environment?",
      options: [
        "Matching supplier invoices to goods received notes",
        "A monthly bank reconciliation",
        "Independent oversight of management by the board",
        "A sequence check on sales invoice numbers"
      ],
      answer: 2,
      wrong: { 0: "Matching documents is a control activity (verification).", 1: "A reconciliation is a control activity.", 3: "A sequence check is an application control within control activities." },
      why: "The control environment includes the oversight given by those charged with governance, independent of management.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-02", o: "c1b", type: "match", marks: 2, diff: 2,
      stem: "Match each item to the component of internal control it belongs to.",
      rows: [
        "Internal audit reviews the controls at each branch",
        "The board's code of conduct, enforced by disciplinary action",
        "The finance director assesses how a new tax rule could affect the statements"
      ],
      cols: ["Control environment", "Risk assessment process", "Monitoring of controls"],
      answer: [2, 0, 1],
      why: "Internal audit reviews are separate evaluations within monitoring; an enforced code of conduct shows commitment to integrity in the control environment; assessing a new business risk is the risk assessment process.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-03", o: "c1b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following suggest a strong control environment?",
      options: [
        "A chief executive who often overrides agreed procedures",
        "Ethical values that are communicated and enforced",
        "A board that rarely questions management",
        "Clear lines of authority and responsibility",
        "Finance staff hired without checking their skills"
      ],
      answer: [1, 3],
      wrong: { 0: "Override by management is a sign of a weak environment.", 2: "A board that does not challenge gives no independent oversight.", 4: "This shows a lack of commitment to competence." },
      why: "A strong control environment includes integrity and ethical values that are communicated and enforced, and a clear structure with authority and responsibility assigned.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-04", o: "c1b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. A strong control environment on its own prevents material misstatement.\n2. A weak control environment can undermine other controls.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: the environment is a foundation, not a direct control.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct." },
      why: "A strong environment supports other controls but does not by itself prevent or detect misstatement. A weak one, such as management override, can undermine every other control.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-05", o: "c1b", type: "mc", marks: 2, diff: 2,
      stem: "At Corwen Dyeworks Co, the chief executive owns 60% of the shares and decides all significant matters alone. The other directors approve his proposals without discussion. Which component of internal control is most clearly weak?",
      options: [
        "The information system",
        "Control activities",
        "Monitoring of controls",
        "The control environment"
      ],
      answer: 3,
      wrong: { 0: "Nothing is said about how transactions are recorded.", 1: "No approval, reconciliation or segregation weakness is described.", 2: "Nothing is said about reviews of controls." },
      why: "Domination by one person and a board that gives no independent oversight are weaknesses in the control environment, raising the risk of management override.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-06", o: "c1b", type: "mc", marks: 2, diff: 1,
      stem: "The control environment is often described as setting the ________ of an organisation.\nWhich word correctly completes this sentence?",
      options: ["tone", "budget", "prices", "timetable"],
      answer: 0,
      wrong: { 1: "Budgets are set by management's planning, not by the control environment.", 2: "Prices are commercial decisions.", 3: "A timetable is an operational matter." },
      why: "The control environment reflects the attitudes and actions of management and those charged with governance and is often called the tone at the top.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-07", o: "c1b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following best describes the entity's risk assessment process?",
      options: [
        "The external auditor's own assessment of audit risk at the client",
        "Internal audit's testing of controls",
        "Identifying and responding to business risks to reporting",
        "Matching invoices to orders"
      ],
      answer: 2,
      wrong: { 0: "That is the auditor's own risk assessment, not the entity's process.", 1: "Testing controls is part of monitoring.", 3: "Matching documents is a control activity." },
      why: "The entity's risk assessment process identifies business risks relevant to financial reporting, assesses their significance and likelihood, and decides how to address them.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-08", o: "c1b", type: "mc", marks: 2, diff: 3,
      stem: "The auditor of Fallowfield Rugs Co identifies a risk of material misstatement that management's risk assessment process should have identified but did not. What should the auditor do?",
      options: [
        "Ignore it, as risk assessment is management's job",
        "Consider why the process failed and whether this is a significant deficiency",
        "Resign, as management is not competent",
        "Ask management to add the risk to its records and take no further action at all"
      ],
      answer: 1,
      wrong: { 0: "The auditor must respond to the risk and to what it says about the process.", 2: "One missed risk is not, on its own, a reason to resign.", 3: "Adding the risk to a list does not address the weakness in the process." },
      why: "ISA 315 asks the auditor to understand why the process failed to identify such a risk and to consider whether this indicates a significant deficiency in internal control.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-09", o: "c1b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is a separate evaluation within the monitoring of controls?",
      options: [
        "A warehouse manager's daily review of the dispatches made that day",
        "A planned review by internal audit of controls at a warehouse",
        "The chief executive's approval of the budget",
        "A clerk's matching of delivery notes to invoices"
      ],
      answer: 1,
      wrong: { 0: "A daily review built into normal work is ongoing monitoring, not a separate evaluation.", 2: "Approving a budget is a management activity, not monitoring of controls.", 3: "Matching documents is a control activity." },
      why: "Separate evaluations, such as internal audit reviews, are carried out periodically; ongoing monitoring is built into normal management activity.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-10", o: "c1b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about monitoring of controls true or false?",
      rows: [
        "Customer complaints can show that a control has failed",
        "Monitoring is done only by the external auditor",
        "Ongoing monitoring is built into normal management activity",
        "Deficiencies found by monitoring should be corrected on time"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Monitoring is the entity's own process. It uses internal and outside information, such as complaints, includes ongoing and separate checks, and leads to timely correction of deficiencies.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-11", o: "c1b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT part of the control environment?",
      options: [
        "The board's commitment to ethical values",
        "Assignment of authority and responsibility",
        "Matching invoices to goods received notes",
        "Commitment to competent staff"
      ],
      answer: 2,
      wrong: { 0: "Integrity and ethical values are at the heart of the control environment.", 1: "How authority and responsibility are assigned is part of it.", 3: "Attracting, developing and keeping competent people is part of it." },
      why: "Matching documents is a verification, which is a control activity, not part of the control environment.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-12", o: "c1b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are elements of the control environment?",
      options: [
        "Bank reconciliations",
        "How the entity attracts, develops and keeps competent staff",
        "Sequence checks on invoices",
        "Daily back-up of data",
        "How the entity holds people accountable for their control duties"
      ],
      answer: [1, 4],
      wrong: { 0: "A reconciliation is a control activity.", 2: "A sequence check is an application control.", 3: "Back-ups are general IT controls." },
      why: "ISA 315's control environment includes commitment to competence and holding individuals accountable for their internal control responsibilities.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-13", o: "c1b", type: "mc", marks: 2, diff: 3,
      stem: "Juno Pottery Co is run by its owner with two staff and has no formal process for assessing business risks. What should the auditor do about this component?",
      options: [
        "Report that the company has broken the law",
        "Skip the risk assessment component entirely",
        "Draw up a formal risk register for the company to use in future years",
        "Discuss with the owner how business risks are identified and handled"
      ],
      answer: 3,
      wrong: { 0: "There is no general legal requirement for a formal process in a small entity.", 1: "The auditor must still understand how the entity deals with risk.", 2: "Preparing the client's risk register would be a management task." },
      why: "In a small entity the process may be informal. The auditor discusses with management how it identifies business risks relevant to reporting and responds to them.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-14", o: "c1b", type: "match", marks: 2, diff: 3,
      stem: "Is each of the following mostly a direct or an indirect control?",
      rows: [
        "The control environment",
        "Control activities",
        "Monitoring of controls",
        "The entity's risk assessment process"
      ],
      cols: ["Direct", "Indirect"],
      answer: [1, 0, 1, 1],
      why: "ISA 315 treats the control environment, the risk assessment process and monitoring as mostly indirect: they shape how well other controls work. Control activities act directly on misstatements.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-15", o: "c1b", type: "mc", marks: 2, diff: 2,
      stem: "At Wendlebury Optics Co, finance staff are hired without checking their skills, receive no training and seldom stay a year. Which element of the control environment is weak?",
      options: [
        "Commitment to competence",
        "Independent oversight by the board",
        "Monitoring by internal audit",
        "Segregation of duties"
      ],
      answer: 0,
      wrong: { 1: "Nothing is said about the board's oversight.", 2: "Internal audit is part of monitoring, not this element.", 3: "Segregation is a control activity, not part of the control environment." },
      why: "How the entity attracts, develops and keeps competent individuals is part of the control environment; unskilled, untrained, short-stay staff show it is weak.",
      rev: ['solve', 'fact']
    },

    // c1c: information system, communication and control activities
    {
      id: "c1c-01", o: "c1c", type: "match", marks: 2, diff: 1,
      stem: "Match each control to the type of control activity it is.",
      rows: [
        "A manager signs purchase orders over $5,000 before they are sent",
        "Each month the cash book is agreed to the bank statement",
        "Inventory is kept in a locked store with a key log",
        "Different staff raise orders and pay suppliers"
      ],
      cols: ["Authorisation", "Reconciliation", "Physical control", "Segregation of duties"],
      answer: [0, 1, 2, 3],
      why: "Approval before ordering is authorisation; agreeing two records is a reconciliation; locked storage is physical; splitting ordering from paying is segregation of duties.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-02", o: "c1c", type: "mc", marks: 2, diff: 1,
      stem: "Segregation of duties means that different people:",
      options: [
        "work in different offices",
        "authorise, record and hold custody of assets",
        "check each other's arithmetic",
        "report to different directors"
      ],
      answer: 1,
      wrong: { 0: "Location does not split the key duties.", 2: "Checking arithmetic is a verification, not segregation.", 3: "Separate reporting lines do not of themselves split authorising, recording and custody." },
      why: "Segregation separates authorising transactions, recording them and having custody of the related assets, so one person cannot both make and hide an error or fraud.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-03", o: "c1c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are application controls?",
      options: [
        "Passwords for access to the network",
        "A check digit on customer account codes",
        "Off-site back-ups of all data",
        "A sequence check on sales invoice numbers",
        "Approval of program changes before they go live"
      ],
      answer: [1, 3],
      wrong: { 0: "Network access security is a general IT control.", 2: "Back-ups cover the whole IT environment, so they are general IT controls.", 4: "Program change management is a general IT control." },
      why: "Application controls work within one process on its data, such as input validation (check digits) and completeness checks (sequence checks).",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-04", o: "c1c", type: "match", marks: 2, diff: 2,
      stem: "Is each control a general IT control or an application control?",
      rows: [
        "Passwords must be changed every 60 days",
        "The payroll system rejects more than 60 hours a week for one employee",
        "Program changes are tested before they go live",
        "Batch totals are agreed for sales invoices input"
      ],
      cols: ["General IT control", "Application control"],
      answer: [0, 1, 0, 1],
      why: "Password rules and change management protect the whole IT environment (general). A range check and batch totals work on the data of one application.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-05", o: "c1c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is a detective control?",
      options: [
        "Approval of a purchase order before it is sent",
        "A credit check on every new customer before its first order is accepted",
        "Monthly reconciliation of supplier statements to the payables ledger",
        "Password access to the payments system"
      ],
      answer: 2,
      wrong: { 0: "Approval before the event prevents an unauthorised purchase.", 1: "A credit check before the order prevents sales to poor credit risks.", 3: "Restricting access prevents unauthorised payments." },
      why: "A reconciliation finds differences after transactions have been recorded, so it detects errors rather than preventing them.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-06", o: "c1c", type: "mc", marks: 2, diff: 2,
      stem: "At Brockhurst Leisure Co, one cashier takes cash from customers, records the takings and banks them. Which control activity is missing?",
      options: [
        "Authorisation",
        "Physical control",
        "Verification",
        "Segregation of duties"
      ],
      answer: 3,
      wrong: { 0: "No transaction is described as needing approval in advance.", 1: "The problem is not access to the cash but who does what.", 2: "Comparison of records would help, but the core gap is one person doing every task." },
      why: "With custody and recording in one person's hands, cash could be taken and the records changed to hide it, so segregation of duties is missing.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-07", o: "c1c", type: "mc", marks: 2, diff: 3,
      stem: "Consider these statements.\n1. The information system includes the process used to prepare the financial statements and their disclosures.\n2. Communication includes communication with outsiders such as regulators.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: external communication is included.", 1: "Statement 1 is also correct: the reporting process is part of the information system.", 3: "Both statements are correct." },
      why: "ISA 315 includes the financial reporting process in the information system, and communication covers internal roles as well as communication with external parties such as regulators.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-08", o: "c1c", type: "mc", marks: 2, diff: 2,
      stem: "Among the types of control activity described in ISA 315, comparing the quantity on a supplier's invoice with the goods received note is an example of ________.\nWhich word correctly completes this sentence?",
      options: ["authorisation", "verification", "monitoring", "risk assessment"],
      answer: 1,
      wrong: { 0: "Authorisation is approval before a transaction takes place.", 2: "Monitoring checks whether controls are working over time.", 3: "Risk assessment identifies business risks, not document differences." },
      why: "ISA 315 describes verifications as comparing two or more items with each other, or an item with a policy, and following up differences; matching an invoice to a goods received note is the classic case.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-09", o: "c1c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is part of the information system?",
      options: [
        "The procedures for recording non-standard journal entries",
        "The board's code of ethics",
        "Internal audit's review of branch controls",
        "The entity's assessment of the new business risks it now faces"
      ],
      answer: 0,
      wrong: { 1: "A code of ethics is part of the control environment.", 2: "Internal audit reviews are monitoring of controls.", 3: "Assessing business risks is the risk assessment process." },
      why: "The information system covers how transactions are recorded and processed, including standard and non-standard journal entries posted to the general ledger.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-10", o: "c1c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a control activity?",
      options: [
        "Authorisation of credit notes",
        "Monthly bank reconciliation",
        "The board's code of conduct",
        "Locked storage for inventory"
      ],
      answer: 2,
      wrong: { 0: "Approval of transactions is a control activity.", 1: "A reconciliation is a control activity.", 3: "A physical control is a control activity." },
      why: "A code of conduct shows the entity's commitment to integrity and ethical values, which is part of the control environment.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-11", o: "c1c", type: "mc", marks: 2, diff: 2,
      stem: "At Penhallow Freight Co, the payroll clerk can add new employees to the payroll and also runs and approves each month's payment. What is the main risk?",
      options: [
        "Payments to employees who do not exist",
        "Late filing of the tax return",
        "Overstatement of revenue",
        "Inventory being stolen"
      ],
      answer: 0,
      wrong: { 1: "Filing deadlines are not affected by who adds staff to the payroll.", 2: "Payroll does not affect revenue.", 3: "Payroll duties give no access to inventory." },
      why: "One person who can add employees and approve payments could add a fictitious employee and pay them, so the duties should be split.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-12", o: "c1c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about control activities true or false?",
      rows: [
        "Physical controls include restricting access to inventory",
        "Logical access controls restrict who can use programs and data",
        "Authorisation means recording a transaction after it occurs",
        "Reconciliations can detect errors after they happen"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "Physical and logical controls restrict access to assets and data. Authorisation is approval before the transaction, not recording. Reconciliations detect differences after the event.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-13", o: "c1c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is an example of communication within internal control?",
      options: [
        "A count of petty cash",
        "A manual that sets out each person's role in the purchases system",
        "A check digit built into the supplier account codes in the ledger",
        "Locked storage of blank cheques"
      ],
      answer: 1,
      wrong: { 0: "A cash count is a physical control activity.", 2: "A check digit is an application control.", 3: "Locked storage is a physical control." },
      why: "Communication makes roles and responsibilities over financial reporting clear, for example through policy and procedure manuals.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-14", o: "c1c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO controls help make sure that all goods sent to customers are invoiced?",
      options: [
        "Setting a credit limit for each customer",
        "A sequence check on dispatch note numbers",
        "Locks on the warehouse doors",
        "Matching each dispatch note to a sales invoice",
        "A board review of the ethics policy"
      ],
      answer: [1, 3],
      wrong: { 0: "Credit limits address recoverability, not completeness of invoicing.", 2: "Locks protect inventory but do not show every dispatch was invoiced.", 4: "An ethics review is part of the control environment and does not test invoicing." },
      why: "Accounting for every dispatch note in sequence and matching each to an invoice shows that every dispatch was billed, supporting completeness of revenue.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-15", o: "c1c", type: "mc", marks: 2, diff: 3,
      stem: "Lark Rise Florists Co has only two finance staff, so duties cannot be fully segregated. Which control would best make up for this?",
      options: [
        "The two staff swap duties every month",
        "The auditor checks every transaction",
        "The two staff check each other's work once a year, at the year end",
        "The owner reviews the bank reconciliations and approves payments"
      ],
      answer: 3,
      wrong: { 0: "Swapping duties still leaves one person doing incompatible tasks at a time.", 1: "The auditor is not part of the client's controls and must not take on management tasks.", 2: "A year-end check comes too late and is between the same two people." },
      why: "In a small entity, review and approval by an owner who is not involved in the recording is a common compensating control for limited segregation.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-16",
      o: "c1c",
      type: "match",
      marks: 2,
      diff: 1,
      stem: "Is each of the following a control activity?",
      rows: [
        "A manager authorises purchase orders above $5,000",
        "The financial controller reviews and signs the monthly bank reconciliation",
        "The store room is locked and only named staff hold keys",
        "The person who banks cash does not post receipts to the ledger"
      ],
      cols: ["Yes", "No"],
      answer: [0, 0, 0, 0],
      why: "All four are control activities: authorisation, a review of a reconciliation, a physical control over assets, and segregation of duties.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-c1-01", area: "c", o: ["c1a", "c1b", "c1c"],
      scenario: "Ostler Pike & Co is planning the audit of Glaisdale Fabrics Co, a textile maker with a 31 October year end. Glaisdale's board has five directors, two of them non-executive, who meet monthly and challenge management's reports. Staff sign a code of conduct each year, and two breaches last year led to dismissals. A small internal audit team reviews the controls at each site on a rotating plan and reports to the board. The finance director meets the board each quarter to discuss risks such as new reporting rules. In the sales system, orders are entered by sales staff; the system rejects any order that would take a customer over its credit limit, and invoices are numbered automatically. Users log in with personal passwords. In the purchases department, however, one buyer raises purchase orders, records supplier invoices and approves payments.",
      items: [
        {
          id: "mtq-c1-01-1", type: "match", marks: 2, diff: 2,
          stem: "Match each feature of Glaisdale's internal control to its component.",
          rows: [
            "Staff sign a code of conduct and breaches lead to dismissal",
            "Internal audit reviews site controls on a rotating plan",
            "The finance director discusses risks such as new reporting rules with the board",
            "The system rejects orders over a customer's credit limit"
          ],
          cols: ["Control environment", "Risk assessment process", "Monitoring of controls", "Control activities"],
          answer: [0, 2, 1, 3],
          why: "An enforced code shows integrity in the control environment; internal audit reviews are monitoring; assessing reporting risks is the risk assessment process; the credit limit check is a control activity.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c1-01-2", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO features show a strong control environment at Glaisdale?",
          options: [
            "Non-executive directors who challenge management's reports",
            "Automatic numbering of invoices",
            "Breaches of the code of conduct lead to action",
            "Personal passwords for users",
            "One buyer handling all purchase tasks"
          ],
          answer: [0, 2],
          wrong: { 1: "Invoice numbering is an application control, not the control environment.", 3: "Passwords are a general IT control.", 4: "This is a weakness in control activities, not a strength of the environment." },
          why: "Independent oversight by the board and ethical values that are enforced are elements of a strong control environment.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c1-01-3", type: "match", marks: 2, diff: 2,
          stem: "Is each control a general IT control or an application control?",
          rows: [
            "Orders over the credit limit are rejected",
            "Invoices are numbered automatically",
            "Users log in with personal passwords"
          ],
          cols: ["General IT control", "Application control"],
          answer: [1, 1, 0],
          why: "The credit limit check and automatic numbering work on the sales application's data. Personal passwords control access to the IT environment, a general IT control.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c1-01-4", type: "mc", marks: 2, diff: 2,
          stem: "What is the main risk from the way the buyer works in the purchases department?",
          options: [
            "Sales revenue may be recorded in the wrong accounting period",
            "Customers may exceed their credit limits",
            "Payments may be made for goods never ordered or received",
            "Users may share passwords"
          ],
          answer: 2,
          wrong: { 0: "Purchases duties do not affect revenue cut-off.", 1: "Credit limits relate to sales, which are separately controlled.", 3: "Password sharing is not linked to the buyer's duties." },
          why: "One person who orders, records and approves payment could create and pay false or inflated invoices, for example to a supplier they control, because segregation of duties is missing.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c1-01-5", type: "mc", marks: 2, diff: 3,
          stem: "Ostler Pike plans to rely on the credit limit control. How should it confirm that the control has been implemented?",
          options: [
            "Ask the sales director whether it works",
            "Read last year's audit file only",
            "Ask the internal auditors for their opinion and accept it as enough",
            "Watch an order above a customer's limit being entered and rejected"
          ],
          answer: 3,
          wrong: { 0: "Enquiry alone is not enough to show implementation.", 1: "Last year's file does not show the control is in place now.", 2: "Internal audit's opinion is a form of enquiry and is not enough alone." },
          why: "Implementation is confirmed by observation, inspection or re-performing the control, here by watching the system reject an over-limit order, not by enquiry alone.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: []
};
