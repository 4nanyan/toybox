// ACCA AA part C6: What internal audit does. Original content (see acca/tools/FORMAT.md).
(window.ACCA_AA_DATA = window.ACCA_AA_DATA || {}).c6 = {
  lessons: {
    c6a: {
      cap: "Scope and limits",
      tldr: "Internal audit can review risk, control, governance and operations anywhere but is limited by independence, resources and its advisory role.",
      icon: "target",
      points: [
        { h: "Controls", t: "Internal audit **monitors internal controls**: it tests whether they are designed well and work, and recommends improvements. **Management** stays responsible for the controls themselves." },
        { h: "Risk and governance", t: "It reviews how the organisation **identifies and manages risk** and how well its **governance** works, giving the board independent assurance." },
        { h: "Information and assets", t: "It examines **financial and operating information** for reliability and checks that **assets are safeguarded**." },
        { h: "Value and compliance", t: "It reviews **economy, efficiency and effectiveness** of operations and **compliance** with laws, regulations and internal policies." },
        { h: "Special work", t: "It carries out **special investigations**, such as into suspected **fraud**, at the request of the board or audit committee." },
        { h: "Limits: independence", t: "Internal auditors are usually **employees**, so their **independence** can be weaker than an external auditor's, especially if they report to managers they audit." },
        { h: "Limits: resources and scope", t: "A small team with a fixed **budget** cannot cover every area every year, may lack **specialist skills**, and may have its **scope restricted** by management." },
        { h: "Limits: advisory role", t: "Internal audit **recommends** but does not decide: management may **not act** on findings, and auditors must not take on management decisions." }
      ],
      visual: {
        kind: "forces", title: "What internal audit reaches",
        centre: { h: "Internal audit", t: "Independent assurance and advice to the board" },
        around: [
          { h: "Control", t: "Tests design and operation of controls" },
          { h: "Risk and governance", t: "Reviews risk management and oversight" },
          { h: "Value for money", t: "Economy, efficiency, effectiveness" },
          { h: "Compliance and fraud", t: "Laws, policies, special investigations" }
        ]
      },
      terms: [
        { t: "Scope of internal audit", d: "The range of areas and activities internal audit may examine, set out in its charter." },
        { t: "Safeguarding assets", d: "Protecting an organisation's property and resources from loss, theft or misuse." },
        { t: "Special investigation", d: "A one-off review, often into suspected fraud, carried out at the request of those charged with governance." },
        { t: "Management responsibility", d: "Decisions about running the business, which belong to management and must not be taken by internal auditors." }
      ],
      example: {
        scenario: "Quorrel Co's three-person internal audit team is asked by the chief executive to cover all 70 shops each year, to approve new suppliers, and to leave the head office directors' expenses out of its plan.",
        steps: [
          "70 shops a year is too much for three staff: plan a risk-based rotation instead.",
          "Approving suppliers is a management decision; auditors should review the approval process, not make it.",
          "Excluding directors' expenses is a scope limitation; raise it with the audit committee.",
          "Each point shows a limit: resources, the advisory role, and restricted scope."
        ],
        answer: "The team should rotate shops by risk, decline supplier approval, and report the scope restriction to the audit committee."
      },
      traps: [
        { wrong: "Internal audit is responsible for the company's controls.", right: "Management is; internal audit tests and recommends." },
        { wrong: "Internal audit looks only at financial records.", right: "Its scope covers operations, compliance, risk and governance too." },
        { wrong: "Internal audit can make managers act on its findings.", right: "It can only recommend; management decides." }
      ],
      check: {
        q: "Who is responsible for designing and operating a company's internal controls?",
        options: ["Internal audit", "Management", "The external auditor"],
        answer: 1,
        why: "Management designs and runs controls; internal audit tests them and recommends improvements."
      }
    },
    c6b: {
      cap: "Outsourcing it",
      tldr: "Outsourcing internal audit buys skills and flexibility without a permanent team, but costs business knowledge, control and may conflict.",
      icon: "handshake",
      points: [
        { h: "What it means", t: "**Outsourcing** internal audit means paying an outside firm, often an accountancy firm, to carry out some or all of the internal audit work." },
        { h: "Skills on demand", t: "The provider brings **specialist skills** (IT, fraud, treasury) and **up-to-date practice** that a small in-house team may lack." },
        { h: "Flexibility and cost", t: "Work can be bought **when needed**; there is **no cost of recruiting, training** or keeping a permanent team, and set-up is quick." },
        { h: "Objectivity", t: "Outsiders are **not employees** and are less tied to managers, which can make them **more objective**." },
        { h: "Drawbacks: knowledge", t: "Provider staff **lack knowledge of the company's own systems and controls at first**, so early visits take longer, and **staff may change** from visit to visit, losing continuity." },
        { h: "Drawbacks: control, cost, people", t: "The company has **less control** over timing and staff; fees may **rise**; any in-house auditors may face **redundancy**, hurting **morale**, and internal audit **skills are lost** to the company." },
        { h: "If it is the external auditor", t: "Buying internal audit from the **external audit firm** creates a **self-review threat**. For a **public interest entity**, the current IESBA Code bars internal audit services that might create one." },
        { h: "Keep responsibility in-house", t: "Management must stay **responsible** for internal control and appoint a **competent person** to oversee the provider and act on its findings." }
      ],
      visual: {
        kind: "compare", title: "Outsourcing weighed",
        cols: ["Advantages", "Drawbacks"],
        rows: [
          { h: "Skills", cells: ["Specialists when needed", "Must learn the systems first"] },
          { h: "Cost", cells: ["No recruiting or training", "Fees may rise over time"] },
          { h: "Staff", cells: ["Quick to start, flexible", "Changing staff, little continuity"] },
          { h: "Independence", cells: ["Outsiders more objective", "Conflict if external auditor provides it"] },
          { h: "Control", cells: ["Management time freed", "Less control; redundancies, lost skills"] }
        ]
      },
      terms: [
        { t: "Outsourcing", d: "Paying an outside organisation to carry out an activity instead of doing it with one's own staff." },
        { t: "Co-sourcing", d: "An arrangement where an in-house internal audit team works alongside an outside provider." },
        { t: "Self-review threat", d: "The risk that a professional will not properly judge work they or their firm did earlier." },
        { t: "Public interest entity", d: "An entity, such as a listed company, whose wide public importance means stricter independence rules for its auditor." }
      ],
      example: {
        scenario: "Velloran Co, a private company, has no internal audit and wants a review of its new treasury system. Its external auditor, Ambermill & Co, offers to do it, as does an unrelated firm, Cressgate LLP.",
        steps: [
          "Outsourcing suits a one-off specialist need: treasury skills without hiring.",
          "Ambermill would later audit figures that come from a system it reviewed: a self-review threat.",
          "Velloran is not a public interest entity, so Ambermill could act only with safeguards and with management keeping responsibility.",
          "Cressgate brings the skills without the conflict."
        ],
        answer: "Outsource, preferably to Cressgate; if Ambermill is used, separate teams and management ownership of decisions are needed."
      },
      traps: [
        { wrong: "Outsourcing always costs less.", right: "It avoids fixed staff costs, but daily fees can be high and may rise." },
        { wrong: "An outsourced provider takes responsibility for controls.", right: "Management keeps responsibility and must oversee the provider." },
        { wrong: "The external auditor can always do internal audit.", right: "It creates a self-review threat and is barred for public interest entities where that threat arises." },
        { wrong: "Confidentiality and lack of industry knowledge are its main drawbacks.", right: "Providers are bound by confidentiality and often know the industry well; what they lack at first is knowledge of this company's systems." }
      ],
      check: {
        q: "Which is an advantage of outsourcing internal audit?",
        options: ["Deeper knowledge of the company's culture", "Access to specialist skills when needed", "Full control over the auditors' timetable"],
        answer: 1,
        why: "Providers bring specialists on demand; in-house teams usually know the business better and are easier to schedule."
      }
    },
    c6c: {
      cap: "Kinds of assignment",
      tldr: "Internal audit assignments include value for money, IT, financial, compliance, fraud investigation and customer experience reviews.",
      icon: "layers",
      points: [
        { h: "Value for money", t: "Reviews the **3Es**: **economy** (resources of the right quality at the lowest cost), **efficiency** (most output for the input) and **effectiveness** (whether objectives are met)." },
        { h: "IT audit", t: "Reviews **IT controls**: access security, data backup, systems development and change control, and whether systems process data **completely and accurately**." },
        { h: "Financial audit", t: "Tests **financial records and controls** in detail, such as reconciliations, payroll or receivables, much as an external auditor would but for management." },
        { h: "Compliance audit", t: "Checks that the organisation follows **laws, regulations** (health and safety, data protection) and its own **policies and procedures**." },
        { h: "Fraud investigation", t: "Investigates suspected **fraud**: finds out how it happened, **quantifies the loss**, gathers evidence that could support action, and recommends controls to **prevent** a repeat." },
        { h: "Customer experience", t: "Reviews how customers are treated: **complaints**, satisfaction **surveys**, response times and **mystery shopping**, and whether service standards are met." },
        { h: "Fraud prevention", t: "Internal audit can also help **deter** fraud by assessing fraud risk and the controls against it, though **management** remains responsible for preventing and detecting fraud." }
      ],
      visual: {
        kind: "compare", title: "Assignments and their questions",
        cols: ["Asks", "Example test"],
        rows: [
          { h: "Value for money", cells: ["Are resources used well?", "Compare supplier prices and output per hour"] },
          { h: "IT", cells: ["Are systems secure and accurate?", "Review user access rights"] },
          { h: "Financial", cells: ["Are records right?", "Reperform bank reconciliation"] },
          { h: "Compliance", cells: ["Are rules followed?", "Check safety inspections were done"] },
          { h: "Fraud", cells: ["What happened and how much?", "Trace false invoices to bank payments"] },
          { h: "Customer", cells: ["Are customers served well?", "Analyse complaints and mystery-shop visits"] }
        ]
      },
      terms: [
        { t: "Value for money audit", d: "A review of whether an organisation obtains and uses its resources with economy, efficiency and effectiveness." },
        { t: "Economy", d: "Obtaining resources of the right quality and quantity at the lowest cost." },
        { t: "Efficiency", d: "Getting the greatest output from a given input, or using the least input for a given output." },
        { t: "Effectiveness", d: "The extent to which an activity achieves its objectives." },
        { t: "Mystery shopping", d: "Using a person posing as an ordinary customer to test and report on the service given." }
      ],
      example: {
        scenario: "The council-owned Tarnbridge Leisure Trust runs four swimming pools. The board asks internal audit whether the chemicals contract gives value for money.",
        steps: [
          "Economy: compare the price paid per litre with quotes from other suppliers.",
          "Efficiency: compare chemicals used per thousand swimmers across the four pools.",
          "Effectiveness: check whether water quality met the safety targets every month.",
          "Report findings and recommend, for example, a tender or dosing training at the worst pool."
        ],
        answer: "A value for money review tests price (economy), use (efficiency) and results (effectiveness)."
      },
      traps: [
        { wrong: "Economy and efficiency are the same.", right: "Economy is buying cheaply; efficiency is getting more out of what is used." },
        { wrong: "A fraud investigation only names the culprit.", right: "It also quantifies the loss and recommends controls to prevent recurrence." },
        { wrong: "Compliance audit is only about laws.", right: "It covers internal policies and procedures too." }
      ],
      check: {
        q: "In a value for money review, which E asks whether objectives were achieved?",
        options: ["Economy", "Efficiency", "Effectiveness"],
        answer: 2,
        why: "Effectiveness measures whether an activity achieved what it set out to do."
      }
    },
    c6d: {
      cap: "Operational audits",
      tldr: "Operational audits review how a function such as procurement, HR or treasury works, to improve its efficiency, effectiveness and control.",
      icon: "factory",
      points: [
        { h: "What they are", t: "An **operational audit** reviews the **operations of a function or process** (not just its financial records) and the **management controls** over it." },
        { h: "Aims", t: "To check that **policies are suitable and followed**, that operations are **efficient and effective**, and to recommend **improvements** that cut cost or risk." },
        { h: "Procurement", t: "Reviews how **suppliers are chosen** (tenders, approved lists), whether orders are **authorised**, prices are competitive and goods meet specification." },
        { h: "Marketing", t: "Reviews whether **campaigns** are approved, measured against targets and give a return on what they cost, and whether **pricing** decisions follow policy." },
        { h: "Treasury", t: "Reviews cash forecasting, **borrowing and investing** within limits, approval of **dealing**, and segregation between dealing and settling." },
        { h: "Human resources", t: "Reviews **recruitment, training, appraisal** and leaving procedures, staffing levels and compliance with employment law." },
        { h: "How it is done", t: "Understand the function's **objectives**, map the **process**, test that **controls and policies** work, compare **performance** with targets or benchmarks, then report and recommend." }
      ],
      visual: {
        kind: "flow", title: "An operational audit",
        steps: [
          { h: "Objectives", t: "What the function is meant to achieve" },
          { h: "Process", t: "Map how it works now" },
          { h: "Test", t: "Do policies and controls work?" },
          { h: "Measure", t: "Performance against targets and benchmarks" },
          { h: "Recommend", t: "Practical improvements, agreed actions" }
        ]
      },
      terms: [
        { t: "Operational audit", d: "A review of how well a function or process works, aimed at improving its efficiency, effectiveness and control." },
        { t: "Procurement", d: "The process of choosing suppliers and buying goods and services." },
        { t: "Treasury function", d: "The part of a business that manages its cash, borrowing, investments and financial risks." },
        { t: "Benchmarking", d: "Comparing performance with that of other units, organisations or best practice." }
      ],
      example: {
        scenario: "Internal audit at Hollowfern Co reviews procurement and finds that 40% of orders by value go to suppliers not on the approved list, and no tenders were held for contracts over $50,000.",
        steps: [
          "Policy: approved suppliers and tenders above $50,000.",
          "Finding: the policy is not followed, so prices may be higher and quality unchecked.",
          "Risk: overpaying, poor goods, or orders to connected parties.",
          "Recommend: block orders to unapproved suppliers in the system and require tender evidence before large contracts are signed."
        ],
        answer: "The operational audit finds a policy breach and recommends controls to enforce it."
      },
      traps: [
        { wrong: "Operational audits test the financial statements.", right: "They review how functions work, for efficiency, effectiveness and control." },
        { wrong: "Operational audits are only about cost cutting.", right: "They also cover policy compliance, risk and effectiveness." },
        { wrong: "Internal audit should run the function it improves.", right: "It recommends; management carries out the changes." }
      ],
      check: {
        q: "The main aim of an operational audit is to:",
        options: ["give an opinion on the financial statements", "improve how a function works", "calculate the company's tax"],
        answer: 1,
        why: "Operational audits review functions to improve efficiency, effectiveness and control."
      }
    },
    c6e: {
      cap: "Reporting findings",
      tldr: "An internal audit report sets out its scope, a summary, findings with implications and practical recommendations, and an agreed action plan.",
      icon: "book",
      points: [
        { h: "Who it is for", t: "Internal audit reports go to **management** of the area and to **those charged with governance**, usually the **audit committee**. They are private, not published." },
        { h: "Terms of reference", t: "States the **objectives and scope** of the assignment: what was reviewed, the period and any limits." },
        { h: "Executive summary", t: "A short overview of the **key findings**, overall conclusion and the most important **recommendations**, for busy readers." },
        { h: "Findings", t: "The body sets out each **deficiency**, its **implication** (what could go wrong and why it matters) and a **recommendation**." },
        { h: "Good recommendations", t: "**Practical**, **specific** and **cost-effective**: say what should be done, by whom and by when, and fix the cause, not just the symptom." },
        { h: "Management response", t: "Management's **response** and an **action plan** with an owner and a deadline for each point; internal audit **follows up** later." },
        { h: "Appendices", t: "Detailed **supporting data**: test results, samples, process maps, so the body stays readable." }
      ],
      visual: {
        kind: "flow", title: "Layout of the report",
        steps: [
          { h: "Terms of reference", t: "Objectives and scope" },
          { h: "Executive summary", t: "Key findings and conclusion" },
          { h: "Findings", t: "Deficiency, implication, recommendation" },
          { h: "Action plan", t: "Response, owner, deadline" },
          { h: "Appendices", t: "Detailed results and data" }
        ]
      },
      terms: [
        { t: "Terms of reference", d: "The section of a report that states what the assignment set out to do and what it covered." },
        { t: "Executive summary", d: "A short opening section giving the main findings and conclusions for senior readers." },
        { t: "Implication", d: "What could happen to the organisation because of a deficiency, such as loss, error or a breach of law." },
        { t: "Action plan", d: "A list of agreed actions, each with a person responsible and a date for completion." }
      ],
      example: {
        scenario: "Internal audit at Brackwater Co finds that goods received are not checked against orders at the main warehouse, and suppliers have been paid for goods never delivered.",
        steps: [
          "Deficiency: goods are not matched to orders on receipt.",
          "Implication: the company pays for goods not received or not ordered, and inventory is overstated.",
          "Recommendation: the warehouse supervisor checks each delivery against the order and signs a goods received note.",
          "Action plan: the warehouse manager to introduce the check by the end of next month; internal audit to follow up."
        ],
        answer: "Each finding links the deficiency to its consequence and a specific, owned, dated recommendation."
      },
      traps: [
        { wrong: "Recommendations can be general, such as 'improve controls'.", right: "They must say what to do, who does it and when." },
        { wrong: "The executive summary lists every finding in detail.", right: "It gives the key points; detail goes in the body and appendices." },
        { wrong: "Internal audit reports go to shareholders.", right: "They go to management and the audit committee." }
      ],
      check: {
        q: "Which section of an internal audit report states the assignment's objectives and scope?",
        options: ["Terms of reference", "Appendices", "Action plan"],
        answer: 0,
        why: "The terms of reference set out what the assignment aimed to do and what it covered."
      }
    }
  },
  questions: [
    // c6a: scope and limitations
    {
      id: "c6a-01", o: "c6a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following fall within the usual scope of internal audit?",
      options: [
        "Reviewing whether the company complies with health and safety law",
        "Signing the auditor's report on the financial statements",
        "Approving the annual budget",
        "Testing whether purchase controls operate as designed",
        "Setting the sales prices for next year"
      ],
      answer: [0, 3],
      wrong: { 1: "The auditor's report is the external auditor's.", 2: "Approving the budget is a management decision.", 4: "Setting prices is a management decision." },
      why: "Compliance reviews and tests of controls are core internal audit work. Approving budgets or setting prices would mean taking management decisions.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6a-02", o: "c6a", type: "mc", marks: 2, diff: 1,
      stem: "Responsibility for designing and operating effective internal controls lies with ________.\nWhich word(s) correctly complete this sentence?",
      options: ["the internal auditors", "the external auditors", "the shareholders", "management"],
      answer: 3,
      wrong: { 0: "Internal auditors test controls and recommend; they do not own them.", 1: "External auditors assess controls for their audit only.", 2: "Shareholders own the company but do not run its controls." },
      why: "Management, overseen by the board, is responsible for internal control. Internal audit monitors and advises, which keeps it independent of what it tests.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6a-03", o: "c6a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is a limitation of internal audit compared with external audit?",
      options: [
        "Internal audit is not allowed to review operational areas of the business",
        "Internal auditors are usually employees of the organisation",
        "Internal audit cannot investigate suspected fraud",
        "Internal audit must follow the ISAs on every assignment"
      ],
      answer: 1,
      wrong: { 0: "Internal audit can review any area, including operations.", 2: "Fraud investigation is a common internal audit task.", 3: "Internal audit follows its own professional standards, not the ISAs." },
      why: "Being employed and paid by the organisation can weaken internal auditors' independence, especially if they report to managers whose areas they review.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6a-04", o: "c6a", type: "match", marks: 2, diff: 1,
      stem: "Is each of the following an activity internal audit would normally carry out?",
      rows: [
        "Checking that assets are protected from theft",
        "Reviewing how the company identifies and manages risk",
        "Deciding which staff should be dismissed",
        "Examining the reliability of operating information"
      ],
      cols: ["Yes", "No"],
      answer: [0, 0, 1, 0],
      why: "Safeguarding assets, risk management and the reliability of information are within internal audit's scope. Dismissing staff is a management decision.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6a-05", o: "c6a", type: "mc", marks: 2, diff: 2,
      stem: "The internal audit team at Fenwarde Co has two staff for 45 sites. Which limitation does this mainly illustrate?",
      options: ["Lack of independence", "Limited resources", "Management override", "Self-review"],
      answer: 1,
      wrong: { 0: "Nothing in the facts concerns reporting lines or relationships.", 2: "Management override is about managers bypassing controls.", 3: "Self-review is about auditing one's own work." },
      why: "Two staff cannot visit 45 sites often, so coverage is limited by resources. A risk-based rotation helps make the best use of the time.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6a-06", o: "c6a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. Management may decide not to act on internal audit's recommendations.\n2. Internal audit may approve transactions to speed up the business.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: approving transactions is a management task and would compromise objectivity.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: internal audit advises, it cannot compel." },
      why: "Internal audit's role is advisory, so management may reject its advice. If auditors approved transactions they would take on management responsibilities and later review their own decisions.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6a-07", o: "c6a", type: "mc", marks: 2, diff: 3,
      stem: "The chief executive of Ombrey Co tells internal audit not to look at the sales director's travel expenses this year. What should the head of internal audit do?",
      options: [
        "Accept the instruction, as the chief executive sets the scope",
        "Audit the expenses in secret without telling anyone",
        "Ask the external auditor to audit the expenses instead",
        "Report the scope restriction to the audit committee"
      ],
      answer: 3,
      wrong: { 0: "Scope is agreed with the audit committee under the charter, not set by one executive.", 1: "Secret work bypasses proper governance and the charter.", 2: "The external auditor does not take over internal audit's plan." },
      why: "A restriction on scope by management is a limit on internal audit's work and its independence. The audit committee, which oversees internal audit, must be told.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6a-08", o: "c6a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are limitations on the work of an internal audit function?",
      options: [
        "Its budget is set each year and may be cut",
        "It may review any area in its charter",
        "Its staff may lack specialist skills, such as in IT",
        "It reports to the audit committee",
        "It has unrestricted access to records"
      ],
      answer: [0, 2],
      wrong: { 1: "A wide charter scope is a strength, not a limit.", 3: "Reporting to the audit committee supports independence.", 4: "Unrestricted access is good practice, not a limitation." },
      why: "Budget cuts and gaps in skills limit what internal audit can cover and how well. The other features strengthen the function.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6a-09", o: "c6a", type: "mc", marks: 2, diff: 1,
      stem: "Internal audit reviewing whether the warehouse is secure and stock is protected from theft is an example of checking the ________ of assets.\nWhich word correctly completes this sentence?",
      options: ["valuation", "safeguarding", "classification", "depreciation"],
      answer: 1,
      wrong: { 0: "Valuation is about the amount at which assets are recorded.", 2: "Classification is about which account an item goes in.", 3: "Depreciation is the allocation of an asset's cost." },
      why: "Safeguarding assets means protecting them from loss, theft or misuse, a core area of internal audit work.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6a-10", o: "c6a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following would be NOT appropriate for internal audit to do?",
      options: [
        "Recommend a new control over refunds",
        "Test that refunds are authorised",
        "Investigate a suspected refund fraud",
        "Authorise refunds"
      ],
      answer: 3,
      wrong: { 0: "Recommending controls is part of the advisory role.", 1: "Testing controls is core internal audit work.", 2: "Fraud investigations are a common special assignment." },
      why: "Authorising refunds would make internal auditors part of the control they test, a management responsibility that impairs their objectivity.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6a-11", o: "c6a", type: "match", marks: 2, diff: 2,
      stem: "Is each of the following a limitation on internal audit's effectiveness?",
      rows: [
        "Managers ignore its recommendations",
        "It follows a risk-based annual plan",
        "The head of internal audit reports to the managers being audited",
        "It meets the audit committee privately"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "Ignored recommendations and a reporting line to audited managers limit effectiveness. A risk-based plan and private meetings with the committee are good practice.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6a-12", o: "c6a", type: "mc", marks: 2, diff: 3,
      stem: "Consider these statements.\n1. Internal audit can give the board assurance on the effectiveness of risk management.\n2. Internal audit's scope is limited to areas that affect the financial statements.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: internal audit can review operational and compliance areas.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: assurance on risk management is a key role." },
      why: "Internal audit gives assurance on risk management, control and governance. Its scope reaches beyond the financial statements into operations, compliance and value for money.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6a-13", o: "c6a", type: "mc", marks: 2, diff: 2,
      stem: "Pellwick Co's audit committee asks internal audit to review whether board meetings receive timely and complete risk reports. This assignment is mainly a review of ________.\nWhich word correctly completes this sentence?",
      options: ["procurement", "payroll", "governance", "inventory"],
      answer: 2,
      wrong: { 0: "Procurement concerns buying from suppliers.", 1: "Payroll concerns paying staff.", 3: "Inventory concerns stock." },
      why: "How the board is informed and oversees risk is a governance matter, which falls within internal audit's scope.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6a-14", o: "c6a", type: "mr", marks: 2, diff: 3,
      stem: "Saltrake Co's internal audit team of four is asked to cover all its 30 factories every year, as well as run the new payroll system. Which TWO responses are most appropriate?",
      options: [
        "Agree a risk-based plan that rotates factories over several years",
        "Run the payroll system, as internal audit understands controls",
        "Decline to run payroll, as it would compromise objectivity",
        "Visit every factory briefly to tick a box for each",
        "Stop reporting to the audit committee to save time"
      ],
      answer: [0, 2],
      wrong: { 1: "Operating a system internal audit later reviews creates a self-review threat.", 3: "Brief box-ticking visits give little real assurance.", 4: "The reporting line protects independence and must stay." },
      why: "Limited resources are best used by risk-based rotation. Operating payroll would be a management task and a self-review threat, so it should be declined.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6a-15", o: "c6a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is a typical special investigation carried out by internal audit?",
      options: [
        "Preparing the annual financial statements",
        "Investigating suspected theft at a branch",
        "Negotiating a new bank loan",
        "Setting staff pay rises"
      ],
      answer: 1,
      wrong: { 0: "Preparing financial statements is management's duty.", 2: "Negotiating finance is a treasury management task.", 3: "Pay decisions belong to management." },
      why: "Special investigations, often into suspected fraud or theft, are carried out at the request of the board or audit committee.",
      rev: ['solve', 'fact']
    },
    // c6b: outsourcing
    {
      id: "c6b-01", o: "c6b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are advantages of outsourcing internal audit?",
      options: [
        "Access to specialist skills when needed",
        "Better knowledge of the company's culture",
        "No need to recruit and train a permanent team",
        "Full control over which staff carry out the work",
        "The same auditors return on every visit"
      ],
      answer: [0, 2],
      wrong: { 1: "Outsiders usually know less about the company's culture.", 3: "The provider chooses its own staff, so control is reduced.", 4: "Provider staff often change, which is a drawback." },
      why: "An outside provider brings specialists on demand and removes the cost of building and keeping an in-house team.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6b-02", o: "c6b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are disadvantages of outsourcing internal audit?",
      options: [
        "Provider staff must first learn the company's own systems",
        "The work can be bought only when needed",
        "In-house internal audit staff may be made redundant",
        "Outside staff may be more objective",
        "The provider may bring current best practice"
      ],
      answer: [0, 2],
      wrong: { 1: "Flexibility is an advantage.", 3: "Greater objectivity is an advantage.", 4: "Up-to-date practice is an advantage." },
      why: "Provider staff start without knowledge of the company's own systems and controls, and any in-house team may face redundancy, hurting morale and losing skills. The other three are benefits.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6b-03", o: "c6b", type: "mc", marks: 2, diff: 2,
      stem: "Draymoor Co's external audit firm offers to provide its internal audit service too. Which threat to the external auditor's independence does this mainly create?",
      options: ["Advocacy", "Intimidation", "Familiarity", "Self-review"],
      answer: 3,
      wrong: { 0: "Advocacy arises from promoting the client's position.", 1: "Intimidation arises from pressure on the auditor.", 2: "Familiarity can arise but the main threat is reviewing one's own work." },
      why: "The external audit team would rely on controls and figures the same firm reviewed as internal auditor, so it would be reviewing its own work.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6b-04", o: "c6b", type: "mc", marks: 2, diff: 3,
      stem: "Under the current IESBA Code (with its 2022 rules on non-assurance services), which of the following is correct about an audit firm giving internal audit services to an audit client that is a listed company?",
      options: [
        "It may do so freely, as listed clients have audit committees",
        "It may do so if the internal audit fee is lower than the audit fee",
        "It must not give services that might create a self-review threat",
        "It may do so if it tells the shareholders in the auditor's report each year that it has done so"
      ],
      answer: 2,
      wrong: { 0: "An audit committee does not remove the self-review threat.", 1: "Fee levels do not make a prohibited service acceptable.", 3: "Disclosure is not a safeguard that permits a prohibited service." },
      why: "A listed company is a public interest entity. The current Code bars a firm from providing a non-assurance service, including internal audit, to such an audit client if it might create a self-review threat; safeguards cannot make it acceptable.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6b-05", o: "c6b", type: "match", marks: 2, diff: 1,
      stem: "Is each of the following an advantage or a disadvantage of outsourcing internal audit?",
      rows: [
        "Quick to set up",
        "Less continuity of staff",
        "Fees may rise over the years",
        "Specialists available for one-off reviews"
      ],
      cols: ["Advantage", "Disadvantage"],
      answer: [0, 1, 1, 0],
      why: "Speed and specialist skills are advantages. Changing staff and rising fees are disadvantages.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6b-06", o: "c6b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. When internal audit is outsourced, responsibility for internal control passes to the provider.\n2. An outsourced provider may be more objective than in-house staff.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: management keeps responsibility for internal control.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: outsiders are not employees tied to managers." },
      why: "Outsourcing moves the work, not the responsibility: management still owns internal control. Outsiders are not employees, which can make them more objective.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6b-07", o: "c6b", type: "mc", marks: 2, diff: 2,
      stem: "Cobbledene Co, a small private company, needs one review a year of its controls and cannot justify a full-time team. Which arrangement suits it best?",
      options: [
        "Outsource internal audit to a firm that is not its external auditor",
        "Recruit a team of three full-time internal auditors",
        "Ask the finance director to audit his own department",
        "Drop all monitoring of its controls and rely on the external audit alone"
      ],
      answer: 0,
      wrong: { 1: "A full team would cost far more than one review a year justifies.", 2: "Self-review gives no independent assurance.", 3: "Some monitoring is still needed to manage control risk." },
      why: "Outsourcing buys the skills for the occasional work needed without fixed staff costs, and an unrelated firm avoids a conflict with the external audit.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6b-08", o: "c6b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is a reason a company may keep internal audit in-house rather than outsource it?",
      options: [
        "In-house staff build deep knowledge of the business over time",
        "In-house staff are always more independent",
        "In-house teams never need training",
        "In-house teams cost the company nothing when they have no audit work to do"
      ],
      answer: 0,
      wrong: { 1: "In-house staff are employees, so they are often less independent.", 2: "In-house staff need ongoing training.", 3: "A permanent team is paid whether or not it is busy." },
      why: "Knowledge of the business and its culture, and continuity of staff, are the main strengths of an in-house team.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6b-09", o: "c6b", type: "mr", marks: 2, diff: 3,
      stem: "Glenmarrow Co, a private company, outsources internal audit to its external audit firm. Which TWO safeguards would best reduce the threats this creates?",
      options: [
        "Different teams and partners carry out the internal and external audit work",
        "Management takes all decisions on the provider's recommendations",
        "The firm's internal audit staff also prepare the year-end accounts",
        "The external audit team relies fully on the internal audit work",
        "The firm's fee is linked to cost savings it identifies"
      ],
      answer: [0, 1],
      wrong: { 2: "Preparing the accounts adds a further self-review threat.", 3: "Full reliance deepens the self-review threat.", 4: "A savings-linked fee creates a self-interest threat." },
      why: "Separate teams reduce self-review, and management owning decisions stops the firm taking on management responsibility. For a non-public-interest client these safeguards can make the service acceptable.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6b-10", o: "c6b", type: "mc", marks: 2, diff: 1,
      stem: "Paying an outside firm to carry out some or all of an organisation's internal audit work is called ________.\nWhich word correctly completes this sentence?",
      options: ["insourcing", "outsourcing", "delegating", "subcontracting"],
      answer: 1,
      wrong: { 0: "Insourcing is bringing work back in-house.", 2: "Delegating is passing tasks to one's own staff.", 3: "Subcontracting is a general term; the internal audit term is outsourcing." },
      why: "Outsourcing means engaging an external provider to carry out an activity instead of doing it with one's own staff.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6b-11", o: "c6b", type: "mc", marks: 2, diff: 2,
      stem: "Lynchgrove Co has outsourced internal audit, and each visit is staffed by different people who need time to learn its systems. Which drawback of outsourcing does this show?",
      options: ["Higher objectivity", "Loss of in-house skills", "Lack of continuity", "Conflict of interest"],
      answer: 2,
      wrong: { 0: "Objectivity is an advantage, not a drawback.", 1: "Loss of in-house skills concerns the company's own staff, not the provider's changing staff.", 3: "A conflict needs a competing interest, which the facts do not show." },
      why: "Changing provider staff lose knowledge between visits, so each visit starts again and work takes longer: a lack of continuity.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6b-12", o: "c6b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about outsourcing internal audit true or false?",
      rows: [
        "It can give access to IT specialists for a single review",
        "It removes the need for any oversight by management",
        "It may cost more per day than in-house staff",
        "The company has more say over the provider's staffing"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Specialists for one-off reviews and higher daily rates are both true. Management must still oversee the provider, and the provider, not the company, chooses its staff.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6b-13", o: "c6b", type: "mc", marks: 2, diff: 3,
      stem: "An audit firm gives internal audit services to a non-listed audit client. To avoid the firm assuming a management responsibility, the firm must be satisfied that the client does which of the following?",
      options: [
        "Let the firm decide which recommendations to implement",
        "Appoint a competent employee to be responsible for internal audit and its findings",
        "Pay the firm a fee that depends on the savings found",
        "Allow the firm to set the client's internal control policies"
      ],
      answer: 1,
      wrong: { 0: "Deciding on implementation is a management responsibility.", 2: "A contingent fee creates a self-interest threat.", 3: "Setting policies is a management responsibility." },
      why: "The Code requires the firm to be satisfied that the client designates a competent person, preferably in senior management, who is responsible for internal audit, so that management, not the firm, makes the decisions.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6b-14", o: "c6b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is the LEAST likely reason for a company to outsource internal audit?",
      options: [
        "It needs a fraud specialist for one investigation",
        "It wants auditors who know its culture",
        "It cannot afford to recruit a full team",
        "It wants work done quickly while a team is built"
      ],
      answer: 1,
      wrong: { 0: "Access to specialists is a common reason to outsource.", 2: "Avoiding the cost of a full team is a common reason.", 3: "Speed of set-up is a common reason." },
      why: "Deep knowledge of the culture is a strength of an in-house team, so wanting it argues against outsourcing.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6b-15", o: "c6b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. An outsourced internal audit provider must be given access to confidential company data.\n2. Outsourcing can reduce the company's control over when internal audit work is done.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: the provider's availability affects timing.", 1: "Statement 1 is also correct: the work needs access to records.", 3: "Both statements are correct." },
      why: "The provider needs access to records to do its work, and the work is done when the provider's own staff are available, so timing is less in the company's control.",
      rev: ['solve', 'fact']
    },
    // c6c: kinds of assignment
    {
      id: "c6c-01", o: "c6c", type: "match", marks: 2, diff: 1,
      stem: "Match each finding of a value for money review to the E it relates to.",
      rows: [
        "Paper is bought at 20% above the market price",
        "One office processes twice as many claims per clerk as another",
        "The scheme reached only half of its target number of patients"
      ],
      cols: ["Economy", "Efficiency", "Effectiveness"],
      answer: [0, 1, 2],
      why: "Price paid for inputs is economy; output per unit of input is efficiency; whether the target was met is effectiveness.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-02", o: "c6c", type: "mc", marks: 2, diff: 1,
      stem: "Getting the greatest output from a given set of resources is described as ________.\nWhich word correctly completes this sentence?",
      options: ["economy", "efficiency", "effectiveness", "equity"],
      answer: 1,
      wrong: { 0: "Economy is about buying inputs at the lowest cost.", 2: "Effectiveness is about achieving objectives.", 3: "Equity is not one of the three Es of value for money." },
      why: "Efficiency is the relationship between inputs and outputs: the most output for the input, or the least input for the output.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-03", o: "c6c", type: "mc", marks: 2, diff: 2,
      stem: "Internal audit at Marlstead Co reviews who can change prices on the sales system, how passwords are managed and whether data is backed up nightly. What type of assignment is this?",
      options: ["Value for money audit", "Customer experience audit", "Compliance audit", "IT audit"],
      answer: 3,
      wrong: { 0: "Value for money is about economy, efficiency and effectiveness.", 1: "Customer experience reviews service to customers.", 2: "Compliance reviews adherence to laws and policies; the focus here is system controls." },
      why: "Access rights, password control and backups are IT general controls, the subject of an IT audit.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-04", o: "c6c", type: "mr", marks: 2, diff: 2,
      stem: "Internal audit is asked to investigate suspected fraud in Calderby Co's expenses claims. Which TWO are aims of the investigation?",
      options: [
        "To quantify the loss suffered",
        "To give an opinion on the financial statements",
        "To recommend controls that prevent a repeat",
        "To set the salaries of the staff involved",
        "To prepare the company's tax return"
      ],
      answer: [0, 2],
      wrong: { 1: "The opinion on the financial statements is the external auditor's.", 3: "Pay decisions are for management.", 4: "Tax returns are unrelated to the investigation." },
      why: "A fraud investigation finds out what happened, how much was lost and who was involved, and recommends controls to stop it happening again.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-05", o: "c6c", type: "mc", marks: 2, diff: 1,
      stem: "A review of whether a hospital's food outlets follow the national food hygiene regulations is a ________ audit.\nWhich word correctly completes this sentence?",
      options: ["compliance", "financial", "value for money", "IT"],
      answer: 0,
      wrong: { 1: "Financial audits test records and financial controls.", 2: "Value for money looks at economy, efficiency and effectiveness.", 3: "IT audits look at system controls." },
      why: "Checking adherence to laws and regulations is a compliance audit.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-06", o: "c6c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following procedures would be used in a customer experience review?",
      options: [
        "Reperforming the bank reconciliation",
        "Testing system passwords",
        "Analysing complaints by type",
        "Recalculating depreciation"
      ],
      answer: 2,
      wrong: { 0: "Reperforming reconciliations belongs to a financial audit.", 1: "Password testing belongs to an IT audit.", 3: "Recalculating depreciation belongs to a financial audit." },
      why: "Customer experience reviews look at how customers are treated, for example through complaints analysis, surveys and mystery shopping.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-07", o: "c6c", type: "match", marks: 2, diff: 2,
      stem: "Match each internal audit procedure to the assignment it most likely belongs to.",
      rows: [
        "Posing as a customer to test staff service",
        "Checking that data protection rules are followed",
        "Testing payroll calculations against contracts",
        "Reviewing changes to the sales software"
      ],
      cols: ["Customer experience", "Compliance", "Financial", "IT"],
      answer: [0, 1, 2, 3],
      why: "Mystery shopping is customer experience; data protection is compliance with law; payroll recalculation is financial; software change control is IT.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-08", o: "c6c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. Economy means buying resources of the right quality at the lowest cost.\n2. Effectiveness means getting more output from the same input.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: it describes efficiency.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: it is the definition of economy." },
      why: "Economy is about the cost of inputs of suitable quality. More output for the same input is efficiency; effectiveness is achieving objectives.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-09", o: "c6c", type: "mc", marks: 2, diff: 3,
      stem: "Rookhaven Council's road crews complete 30% more repairs per crew-day than crews at similar councils, but a third of their repairs fail within a month and the council has missed its target for safe roads. Which conclusion is best supported?",
      options: [
        "The crews are effective but not efficient",
        "The crews are efficient but not effective",
        "The crews are neither efficient nor effective",
        "The crews are both efficient and effective"
      ],
      answer: 1,
      wrong: { 0: "Missing the safe-roads target shows the work is not effective.", 2: "High output per crew-day is evidence of efficiency.", 3: "The missed target shows the work is not effective." },
      why: "Output per crew-day measures efficiency, which is high. Effectiveness asks whether objectives are met, and the target for safe roads was missed.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-10", o: "c6c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are typical procedures in an IT audit?",
      options: [
        "Reviewing whether staff who leave have their system access removed",
        "Comparing the price of office supplies with other suppliers",
        "Checking that program changes are tested and approved before use",
        "Surveying customers on delivery times",
        "Counting cash in the tills"
      ],
      answer: [0, 2],
      wrong: { 1: "Comparing prices is a value for money (economy) test.", 3: "Customer surveys belong to a customer experience review.", 4: "Cash counts belong to a financial audit." },
      why: "Removing leavers' access and controlling program changes are IT general controls, so testing them is IT audit work.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-11", o: "c6c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements about fraud and internal audit is correct?",
      options: [
        "Internal audit is mainly responsible for preventing fraud",
        "Internal audit can help deter fraud; management must prevent it",
        "Internal audit must find every fraud in the organisation",
        "Internal audit may not investigate any fraud, only report it to the police"
      ],
      answer: 1,
      wrong: { 0: "Prevention and detection of fraud are management's and those charged with governance's responsibility.", 2: "No audit can guarantee to find every fraud.", 3: "Internal audit often carries out fraud investigations." },
      why: "Management and those charged with governance are responsible for preventing and detecting fraud. Internal audit helps by assessing fraud risk, testing controls and investigating.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-12", o: "c6c", type: "mc", marks: 2, diff: 1,
      stem: "Internal audit tests the accuracy of the receivables ledger and agrees balances to customer statements. This is an example of a ________ audit.\nWhich word correctly completes this sentence?",
      options: ["customer experience", "compliance", "IT", "financial"],
      answer: 3,
      wrong: { 0: "Customer experience looks at service, not ledger accuracy.", 1: "Compliance looks at laws and policies.", 2: "IT looks at system controls." },
      why: "Detailed testing of financial records and balances is a financial audit assignment.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-13", o: "c6c", type: "match", marks: 2, diff: 3,
      stem: "Kestrelby Library Service is under a value for money review. Does each measure test economy?",
      rows: [
        "Cost per book bought compared with other libraries",
        "Books issued per member of staff",
        "Rent per square metre compared with nearby offices",
        "Share of members who rate the service good"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "Cost per book and rent per square metre measure the cost of inputs: economy. Issues per staff member is efficiency; member ratings test effectiveness.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-14", o: "c6c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following would NOT normally form part of a fraud investigation by internal audit?",
      options: [
        "Gathering evidence that could support legal action",
        "Identifying how controls were bypassed",
        "Quantifying the amount stolen",
        "Approving the dismissal of the staff involved"
      ],
      answer: 3,
      wrong: { 0: "Evidence gathering is central to an investigation.", 1: "Finding how controls failed is needed to recommend fixes.", 2: "Quantifying the loss is a key aim." },
      why: "Disciplinary decisions belong to management. Internal audit investigates, quantifies and recommends.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-15", o: "c6c", type: "mc", marks: 2, diff: 3,
      stem: "Thistlebury Co's board wants to know whether its new mobile app has improved how quickly customer queries are resolved and how satisfied customers are. Which assignment fits best?",
      options: ["Financial audit", "Customer experience review", "Regulatory compliance audit", "Fraud investigation"],
      answer: 1,
      wrong: { 0: "A financial audit tests records and balances.", 2: "Compliance checks rules are followed, not satisfaction.", 3: "There is no suspicion of fraud." },
      why: "Query resolution times and customer satisfaction are the measures a customer experience review examines.",
      rev: ['solve', 'fact']
    },
    // c6d: operational audits
    {
      id: "c6d-01", o: "c6d", type: "mc", marks: 2, diff: 1,
      stem: "What is the main aim of an operational internal audit assignment?",
      options: [
        "To give an opinion on the financial statements",
        "To prepare management accounts",
        "To improve how well a function works",
        "To agree the tax charge with the authorities"
      ],
      answer: 2,
      wrong: { 0: "That is the external auditor's role.", 1: "Preparing accounts is a management task.", 3: "Tax agreement is a tax function task." },
      why: "Operational audits review how a function or process works, aiming to improve its efficiency, effectiveness and control.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6d-02", o: "c6d", type: "mr", marks: 2, diff: 2,
      stem: "Internal audit is carrying out an operational audit of procurement at Wendlecombe Co. Which TWO procedures are most relevant?",
      options: [
        "Check that contracts above the limit were put out to tender",
        "Recalculate the depreciation on delivery vans",
        "Compare prices paid with quotes from other suppliers",
        "Review the marketing campaign's results",
        "Check staff holiday records"
      ],
      answer: [0, 2],
      wrong: { 1: "Depreciation is a financial audit matter, not procurement.", 3: "Campaign results belong to a marketing audit.", 4: "Holiday records belong to an HR review." },
      why: "A procurement audit checks how suppliers are chosen and whether prices are competitive: tendering and price comparison test both.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6d-03", o: "c6d", type: "match", marks: 2, diff: 1,
      stem: "Match each procedure to the operational audit it belongs to.",
      rows: [
        "Check that borrowing stays within board-approved limits",
        "Check that new staff were interviewed against a job description",
        "Check that orders are placed only with approved suppliers",
        "Check that each campaign is measured against its sales target"
      ],
      cols: ["Treasury", "Human resources", "Procurement", "Marketing"],
      answer: [0, 1, 2, 3],
      why: "Borrowing limits are treasury; recruitment is HR; approved suppliers is procurement; campaign targets are marketing.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6d-04", o: "c6d", type: "mc", marks: 2, diff: 2,
      stem: "In a treasury operational audit, which control would internal audit most expect to find?",
      options: [
        "The dealer who arranges a deposit also confirms and settles it",
        "Separation between staff who deal and staff who settle and record",
        "Deals approved after the event by the dealer",
        "No limits at all on the amounts that dealers may borrow or invest"
      ],
      answer: 1,
      wrong: { 0: "One person dealing and settling is a lack of segregation.", 2: "Self-approval after the event is no control.", 3: "Missing limits is a deficiency." },
      why: "Segregating dealing from confirming, settling and recording stops one person committing the company to deals and hiding them.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6d-05", o: "c6d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. Operational audits review whether a function's policies are followed.\n2. Operational audits look only for ways to cut costs.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: they also cover effectiveness, risk and policy compliance.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: policy compliance is a key focus." },
      why: "Operational audits check that policies are suitable and followed and that operations are efficient and effective, not only that costs are low.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6d-06", o: "c6d", type: "mc", marks: 2, diff: 3,
      stem: "Internal audit at Larkspire Co finds that marketing spent $400,000 on a campaign with no target set and no measure of results. What is the main implication?",
      options: [
        "The financial statements will be misstated",
        "The campaign breached employment law",
        "No one can tell if the spend gave a return",
        "The tax charge will be overstated"
      ],
      answer: 2,
      wrong: { 0: "The cost can still be recorded correctly; the issue is value.", 1: "Nothing suggests an employment law issue.", 3: "Nothing suggests a tax effect." },
      why: "Without targets or measures, management cannot judge whether the campaign was effective or worth repeating: a value and effectiveness issue for the marketing function.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6d-07", o: "c6d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are likely findings of an HR operational audit?",
      options: [
        "Exit interviews are not held, so reasons for high staff turnover are unknown",
        "Bank reconciliations are not reviewed",
        "Appraisals have not been carried out for two years",
        "Suppliers are paid late",
        "Customer complaints are not logged"
      ],
      answer: [0, 2],
      wrong: { 1: "Bank reconciliations are a finance matter.", 3: "Supplier payments belong to purchases or treasury.", 4: "Complaints belong to a customer experience review." },
      why: "Leaving procedures and appraisals are HR processes, so weaknesses in them are HR operational audit findings.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6d-08", o: "c6d", type: "mc", marks: 2, diff: 1,
      stem: "Comparing a branch's performance with other branches or with best practice in the industry is called ________.\nWhich word correctly completes this sentence?",
      options: ["benchmarking", "budgeting", "forecasting", "reconciling"],
      answer: 0,
      wrong: { 1: "Budgeting is setting plans in money terms.", 2: "Forecasting predicts future results.", 3: "Reconciling agrees two sets of records." },
      why: "Benchmarking compares performance with others or with best practice, a common step in operational audits.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6d-09", o: "c6d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is usually the FIRST step in an operational audit of a function?",
      options: [
        "Writing the recommendations",
        "Understanding the function's objectives",
        "Testing a sample of transactions",
        "Agreeing the action plan"
      ],
      answer: 1,
      wrong: { 0: "Recommendations come after testing.", 2: "Testing follows understanding the objectives and the process.", 3: "The action plan comes at the end." },
      why: "Internal audit must first know what the function is meant to achieve before it can map the process, test controls and judge performance.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6d-10", o: "c6d", type: "match", marks: 2, diff: 2,
      stem: "Is each of the following a valid aim of an operational audit of the purchasing department?",
      rows: [
        "Find out whether better prices could be obtained",
        "Check that buyers follow the department's policy on authorisation limits for orders",
        "Express a true and fair opinion on payables",
        "Assess whether goods meet the required quality"
      ],
      cols: ["Yes", "No"],
      answer: [0, 0, 1, 0],
      why: "Prices, whether the department's own policies are followed, and quality are operational aims for purchasing. A true and fair opinion is the external auditor's aim.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6d-11", o: "c6d", type: "mc", marks: 2, diff: 3,
      stem: "During a procurement audit at Fallowmere Co, internal audit finds that the buyer awarded a $90,000 contract to a firm owned by his brother without a tender. Which recommendation is best?",
      options: [
        "Ask the buyer to promise in writing that he will not do it again in future",
        "Cancel all contracts with every supplier",
        "Require declarations of interest and second-manager approval of tenders",
        "Move the buyer to the marketing department"
      ],
      answer: 2,
      wrong: { 0: "A promise is not a control.", 1: "Cancelling every contract is disproportionate and impractical.", 3: "Moving the buyer does not fix the process for the next buyer." },
      why: "Declarations of interest bring conflicts to light and independent approval of tenders stops one person awarding large contracts alone: it fixes the cause.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6d-12", o: "c6d", type: "mc", marks: 2, diff: 2,
      stem: "An operational audit focuses mainly on ________.\nWhich words correctly complete this sentence?",
      options: [
        "how processes and functions work",
        "the closing balances in the ledger",
        "the format of the annual report",
        "the shareholders' voting rights"
      ],
      answer: 0,
      wrong: { 1: "Closing balances are the focus of financial audits.", 2: "The annual report format is a reporting matter.", 3: "Voting rights are a company law matter." },
      why: "Operational audits examine how processes and functions operate and are controlled, looking for improvements.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6d-13", o: "c6d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about an operational audit of Quillfield Co's warehouse.\n1. Comparing orders picked per hour with other warehouses tests efficiency.\n2. Internal audit should take over running the warehouse if it finds problems.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: management acts on findings; internal audit recommends.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: output per hour is an efficiency measure." },
      why: "Output per hour compared with other sites measures efficiency. Running the warehouse would be a management responsibility.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6d-14", o: "c6d", type: "mr", marks: 2, diff: 3,
      stem: "Internal audit reviews Barnsvale Co's treasury function. Which TWO findings are deficiencies?",
      options: [
        "Surplus cash is invested only with banks on a board-approved list",
        "One dealer arranges, confirms and records all deals",
        "Cash forecasts are prepared monthly and compared with actual",
        "Borrowing above $1m has no requirement for board approval",
        "Deal confirmations from banks go to a settlements clerk"
      ],
      answer: [1, 3],
      wrong: { 0: "An approved list is a good control.", 2: "Regular forecasting and review is good practice.", 4: "Confirmations to an independent clerk are a good control." },
      why: "One person doing every step of a deal lacks segregation, and no approval for large borrowing leaves the company exposed to unauthorised commitments.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6d-15", o: "c6d", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is an operational area that internal audit might review?",
      options: ["Marketing", "The external auditor's fee", "Shareholders' dividends received", "Statutory audit opinion"],
      answer: 0,
      wrong: { 1: "The external fee is a matter for the audit committee and shareholders.", 2: "Dividends received by shareholders are outside the company.", 3: "The statutory opinion is the external auditor's." },
      why: "Marketing is a business function whose operations, controls and effectiveness internal audit can review in an operational audit.",
      rev: ['solve', 'fact']
    },
    // c6e: reports and recommendations
    {
      id: "c6e-01", o: "c6e", type: "match", marks: 2, diff: 1,
      stem: "Match each part of an internal audit report to what it contains.",
      rows: [
        "Objectives and scope of the assignment",
        "A short overview of the key findings",
        "Detailed test results and data"
      ],
      cols: ["Terms of reference", "Executive summary", "Appendices"],
      answer: [0, 1, 2],
      why: "Terms of reference set the objectives and scope, the executive summary gives the main points, and appendices hold the detail.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6e-02", o: "c6e", type: "mc", marks: 2, diff: 1,
      stem: "To whom is an internal audit report normally addressed?",
      options: [
        "The shareholders",
        "Management and the audit committee",
        "The company's customers",
        "The tax authority"
      ],
      answer: 1,
      wrong: { 0: "Shareholders receive the external auditor's report.", 2: "Customers do not receive internal audit reports.", 3: "Internal audit reports are private to the organisation." },
      why: "Internal audit reports to the management of the area reviewed and to those charged with governance, usually through the audit committee.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6e-03", o: "c6e", type: "mc", marks: 2, diff: 2,
      stem: "Internal audit finds that Corrigan Mews Co's petty cash box is left unlocked in an open office. Which is the best recommendation?",
      options: [
        "Improve petty cash controls",
        "Stop using petty cash altogether and pay all expenses by card",
        "Ask staff to be more careful",
        "Keep the box locked, with the office manager holding the key"
      ],
      answer: 3,
      wrong: { 0: "Too vague: it does not say what to do or who does it.", 1: "Probably impractical and more than the problem needs.", 2: "Asking for care is not a control." },
      why: "A good recommendation is specific and practical: it says exactly what to do and who is responsible, and it addresses the risk of theft.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6e-04", o: "c6e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO features make an internal audit recommendation useful?",
      options: [
        "It names who should act and by when",
        "It is general enough to fit any company",
        "Its cost is reasonable compared with the risk",
        "It is written only in the appendices",
        "It avoids mentioning what could go wrong"
      ],
      answer: [0, 2],
      wrong: { 1: "General advice is hard to act on; recommendations should fit the facts.", 3: "Recommendations belong in the body and action plan.", 4: "Linking to the implication explains why action is needed." },
      why: "Useful recommendations are specific, owned, dated and cost-effective, so management can act on them and the benefit outweighs the cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6e-05", o: "c6e", type: "mc", marks: 2, diff: 2,
      stem: "In the findings section, internal audit sets out each deficiency, its ________ and a recommendation.\nWhich word correctly completes this sentence?",
      options: ["implication", "auditor", "cost centre", "account code"],
      answer: 0,
      wrong: { 1: "The auditor's name is not the link between deficiency and recommendation.", 2: "The cost centre may be relevant but is not the standard element.", 3: "An account code is a detail, not a key element." },
      why: "Each finding explains the deficiency, what it could lead to (its implication), and what should be done about it.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6e-06", o: "c6e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. The executive summary should give the key findings and conclusions in brief.\n2. Management's responses to the recommendations should be left out of the report.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: management's responses and an action plan are usually included.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: the summary serves busy readers." },
      why: "The executive summary gives senior readers the key points. Including management's responses and an action plan records what was agreed so internal audit can follow up.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6e-07", o: "c6e", type: "mc", marks: 2, diff: 2,
      stem: "Internal audit at Ellerbrae Co finds that supplier bank details can be changed by any accounts clerk without a check. What is the main implication?",
      options: [
        "Sales may be recorded in the wrong period",
        "Payments may be diverted to a fraudster's account",
        "Inventory may be valued too high",
        "Staff may be paid the wrong overtime"
      ],
      answer: 1,
      wrong: { 0: "Supplier details do not affect sales cut-off.", 2: "Supplier bank details do not affect inventory value.", 3: "Overtime is a payroll matter." },
      why: "If anyone can change supplier bank details unchecked, a clerk or fraudster can redirect genuine payments to their own account.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6e-08", o: "c6e", type: "mc", marks: 2, diff: 3,
      stem: "Which recommendation best addresses the deficiency that supplier bank details can be changed by any clerk without a check?",
      options: [
        "Remind clerks that changes must be accurate",
        "Ask the external auditor to review all of the changes each year at the final audit",
        "Let only a supervisor make changes, after a call-back to the supplier",
        "Stop paying suppliers by bank transfer"
      ],
      answer: 2,
      wrong: { 0: "A reminder does not prevent fraudulent changes.", 1: "A yearly review by outsiders comes too late and is not the company's control.", 3: "Stopping bank transfers is impractical." },
      why: "Restricting changes to a supervisor and confirming them independently with the supplier prevents unauthorised changes, the cause of the risk.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6e-09", o: "c6e", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about internal audit reports true or false?",
      rows: [
        "Each recommendation should have a named owner",
        "Reports are published with the financial statements",
        "Detailed working may be placed in appendices",
        "The executive summary should include every test result"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Named owners and appendices for detail are good practice. Internal audit reports are private, and the summary gives key points only.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6e-10", o: "c6e", type: "mc", marks: 2, diff: 1,
      stem: "What is the purpose of an action plan in an internal audit report?",
      options: [
        "To record agreed actions with an owner and deadline",
        "To list the auditors who worked on the review",
        "To set out the external auditor's opinion",
        "To describe the history of the company"
      ],
      answer: 0,
      wrong: { 1: "The team list is not the action plan.", 2: "The external opinion is not part of internal audit reports.", 3: "Company history is not needed." },
      why: "The action plan turns recommendations into commitments: what will be done, by whom and by when, which internal audit follows up.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6e-11", o: "c6e", type: "mr", marks: 2, diff: 3,
      stem: "Internal audit at Draycombe Co finds that overtime is paid without any approval. Which TWO recommendations are most appropriate?",
      options: [
        "Department heads approve overtime before it is worked, and payroll pays only approved hours",
        "Payroll stops paying any overtime",
        "Remind staff that overtime should be fair",
        "Payroll staff approve their own overtime",
        "Monthly overtime reports by department are reviewed by the finance manager"
      ],
      answer: [0, 4],
      wrong: { 1: "Stopping overtime is disproportionate and may be unlawful or unworkable.", 2: "A reminder is not a control.", 3: "Self-approval is no control at all." },
      why: "Prior approval prevents unauthorised overtime, and a manager's review of departmental reports detects unusual amounts.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6e-12", o: "c6e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is the LEAST suitable content for the executive summary of an internal audit report?",
      options: [
        "The overall conclusion of the review",
        "The most important recommendations",
        "A full listing of every sample item tested",
        "The key deficiencies found"
      ],
      answer: 2,
      wrong: { 0: "The overall conclusion belongs in the summary.", 1: "The main recommendations belong in the summary.", 3: "The key deficiencies belong in the summary." },
      why: "Full sample listings are detail for the appendices; the executive summary gives busy readers only the key points.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6e-13", o: "c6e", type: "mc", marks: 2, diff: 3,
      stem: "Internal audit finds that Harbelle Lane Co's warehouse staff can adjust stock records without approval. Which statement of the implication is best?",
      options: [
        "Stock records could be wrong at any time",
        "Theft could be hidden by writing down the records",
        "The warehouse needs more staff",
        "The company should buy a new system"
      ],
      answer: 1,
      wrong: { 0: "True but vague: it does not say why or what it costs the company.", 2: "This is a suggestion, not an implication.", 3: "This is a recommendation, not an implication." },
      why: "A good implication explains the specific consequence: unapproved adjustments let theft be concealed, so losses go undetected.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6e-14", o: "c6e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. Internal audit should follow up its recommendations to check they have been implemented.\n2. Recommendations should address the cause of a deficiency, not just its symptom.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: fixing the cause prevents recurrence.", 1: "Statement 1 is also correct: follow-up is good practice.", 3: "Both statements are correct." },
      why: "Follow-up tells the audit committee whether risks remain open, and tackling the cause stops the same problem returning.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6e-15", o: "c6e", type: "mc", marks: 2, diff: 1,
      stem: "Which section of an internal audit report gives the detailed findings, implications and recommendations?",
      options: ["Terms of reference", "Executive summary", "Appendices", "Body of the report"],
      answer: 3,
      wrong: { 0: "Terms of reference state objectives and scope.", 1: "The summary gives only the key points.", 2: "Appendices hold supporting data, not the main findings." },
      why: "The body of the report sets out each finding in full: the deficiency, its implication and the recommendation.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-c6-01", area: "c", o: ["c6a", "c6b", "c6c", "c6e"],
      scenario: "Sunderlade Co runs 25 garden centres. Its in-house internal audit team of two is to be replaced by an outsourced provider. Two firms have bid: Pykeward & Co, Sunderlade's external auditor, and Morvane Hythe LLP, an unrelated firm. Sunderlade is a private company, not a public interest entity. The audit committee wants three reviews this year: whether the plant-buying contract gives value for money; whether staff follow the company's customer refund policy; and a review of a suspected theft of $30,000 of tools from one centre. The finance director wants the provider to approve all refunds over $200 while it is on site.",
      items: [
        {
          id: "mtq-c6-01-1", type: "mr", marks: 2, diff: 1,
          stem: "Which TWO are advantages to Sunderlade of outsourcing internal audit?",
          options: [
            "Access to specialist fraud skills for the theft review",
            "Greater knowledge of Sunderlade's culture",
            "No need to recruit and train its own larger team",
            "More control over the timing of each visit",
            "The same staff on every visit"
          ],
          answer: [0, 2],
          wrong: { 1: "Outsiders usually know less about the culture.", 3: "The provider controls its own staffing and timing.", 4: "Provider staff often change between visits." },
          why: "A provider can supply specialists for one-off work and saves the cost of building a team. Culture, timing and continuity are where in-house teams are stronger.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c6-01-2", type: "mc", marks: 2, diff: 2,
          stem: "What is the main concern with choosing Pykeward & Co?",
          options: [
            "It would lack the skills to review refunds and the theft",
            "It is prohibited from all non-audit work for every one of its audit clients",
            "It would face a self-review threat when auditing the financial statements",
            "Its fees must be lower than Morvane Hythe's"
          ],
          answer: 2,
          wrong: { 0: "Nothing suggests a lack of skills.", 1: "For a non-public-interest client, the service may be given with safeguards.", 3: "Fee level is not the independence issue." },
          why: "As external auditor, Pykeward would later rely on controls and figures it reviewed as internal auditor. For a private client this is allowed only with safeguards, such as separate teams.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c6-01-3", type: "match", marks: 2, diff: 2,
          stem: "Match each review the audit committee wants to the type of assignment.",
          rows: [
            "Whether the plant-buying contract gives value for money",
            "Whether staff follow the refund policy",
            "The suspected theft of tools"
          ],
          cols: ["Value for money", "Compliance", "Fraud investigation"],
          answer: [0, 1, 2],
          why: "A contract's cost, efficiency and results are value for money; following internal policy is compliance; a suspected theft calls for a fraud investigation.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c6-01-4", type: "mc", marks: 2, diff: 2,
          stem: "How should the audit committee respond to the finance director's wish that the provider approve refunds over $200?",
          options: [
            "Agree, as the provider understands controls best",
            "Refuse, as approving refunds is a management task that would impair objectivity",
            "Agree, provided the provider charges a separate fee",
            "Refuse, as refunds are outside the scope of any internal audit"
          ],
          answer: 1,
          wrong: { 0: "Understanding controls does not make operating them appropriate.", 2: "A fee does not remove the threat.", 3: "Internal audit can review refunds; it should not approve them." },
          why: "Approving refunds would make the auditors part of a control they are about to review for compliance, a management responsibility and a self-review threat.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c6-01-5", type: "mc", marks: 2, diff: 3,
          stem: "The theft review finds that tools are kept in an unlocked shed and no stock counts are done. Which recommendation is best for the report?",
          options: [
            "Improve security at garden centres",
            "Ask staff to report to head office any thefts that they happen to see",
            "Stop selling tools at that centre",
            "Lock the shed, give keys to the duty manager, count monthly"
          ],
          answer: 3,
          wrong: { 0: "Too vague to act on.", 1: "Relying on staff reports does not prevent theft.", 2: "Disproportionate: it ends a line of business instead of fixing the control." },
          why: "Specific physical security and regular counts against records prevent theft and detect losses quickly; the recommendation is practical and names who is responsible.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-c6-02",
      area: "c",
      o: ["c6b", "c5b", "c5c"],
      scenario: "Brannock Co is an unlisted company that owns 35 hotels. It has a two-person internal audit department that reports to the finance director, Leo Kaye. The audit committee is reviewing the department after the following events.\n\n(1) Both internal auditors are leaving next month, and the human resources director expects recruiting replacements to take at least six months.\n\n(2) Internal audit has never reviewed the new online booking and payment system, because neither internal auditor has IT skills.\n\n(3) Last year Leo Kaye cancelled a planned internal audit review of cash handling at the hotels because 'the hotels were too busy'.\n\n(4) Brannock's external auditor, Pemberton Sayle, has offered to provide the internal audit service.\n\nThe committee is also considering outsourcing internal audit to Cordell Advisory, an accountancy firm that does not audit Brannock and has a team that works only with hotel and leisure clients. Cordell would send whichever of its staff are free for each visit, and would charge a daily rate that it reviews each year. The hotels are busiest from June to September, when their managers have little time for audit visits. The audit committee chair, Hana Wells, has asked you to help her understand the choices before the next committee meeting.",
      items: [
        {
          id: "mtq-c6-02-1",
          type: "mr",
          marks: 2,
          diff: 1,
          stem: "Which TWO advantages of outsourcing internal audit to Cordell Advisory are most relevant to facts (1) and (2)?",
          options: [
            "The service can start without waiting six months to recruit",
            "Cordell's staff will know Brannock's own systems from the first visit",
            "IT specialists can be brought in to review the booking system",
            "Brannock's guest and payment data need not be seen by outsiders"
          ],
          answer: [0, 2],
          wrong: { "1": "Provider staff must first learn the company's own systems and controls; that is a drawback, not an advantage.", "3": "An outsourced provider needs access to the records it reviews." },
          why: "An outside provider can start at once, filling the gap while staff leave, and can supply specialist IT skills that the in-house team lacked.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c6-02-2",
          type: "mc",
          marks: 2,
          diff: 2,
          stem: "Consider these possible disadvantages of outsourcing Brannock's internal audit to Cordell Advisory.\n(1) Cordell's staff will need time at first to learn Brannock's own systems and controls.\n(2) Cordell cannot be trusted with confidential guest data.\n(3) Brannock will have less control over when reviews happen and which staff carry them out.\n(4) Cordell will have no knowledge of the hotel industry.\nWhich of these are valid disadvantages?",
          options: ["1 and 2 only", "1 and 3 only", "2 and 4 only", "3 and 4 only"],
          answer: 1,
          wrong: {
            0: "Cordell is an accountancy firm bound by confidentiality, so statement 2 is not a valid disadvantage.",
            2: "Neither is valid: Cordell is bound by confidentiality and has a hotel and leisure team.",
            3: "Statement 4 is contradicted by the scenario: Cordell has a team that works only with hotel clients."
          },
          why: "The provider starts without knowledge of the company's own systems, and Brannock loses control of timing and staffing as Cordell sends whoever is free. Confidentiality and industry knowledge are not valid drawbacks here.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c6-02-3",
          type: "mc",
          marks: 2,
          diff: 2,
          stem: "Which change would best deal with the weakness shown by fact (3)?",
          options: [
            "Internal audit should report to the audit committee, which approves its plan",
            "The finance director should review and approve the internal audit plan more carefully",
            "Cash handling should be left out of future internal audit plans",
            "The external auditor should review hotel cash handling instead"
          ],
          answer: 0,
          wrong: {
            1: "The weakness is that the finance director can cancel work on his own area; more of his approval does not fix it.",
            2: "Cash handling at 35 hotels is a high-risk area that internal audit should review.",
            3: "The external auditor's work is aimed at the financial statements, and doing internal audit work creates a self-review threat."
          },
          why: "Internal audit is independent only if it reports to the audit committee, which approves its plan and scope, so that no executive can block reviews of the areas they run.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c6-02-4",
          type: "mc",
          marks: 2,
          diff: 2,
          stem: "Which words correctly complete this sentence?\nIf Pemberton Sayle provides the internal audit service, a ________ threat arises; because Brannock is not a public interest entity, the service ________.",
          options: [
            "self-review / may be provided with safeguards, such as a separate team",
            "self-review / is banned in all cases",
            "intimidation / may be provided with safeguards, such as a separate team",
            "familiarity / is banned in all cases"
          ],
          answer: 0,
          wrong: {
            1: "The ban applies to public interest entities; for other clients the service may be given with safeguards and management taking responsibility.",
            2: "Intimidation means pressure from the client; providing internal audit brings a self-review threat.",
            3: "The main threat is self-review, and the service is not banned for an entity that is not a public interest entity."
          },
          why: "The external auditor would later rely on controls and work it reviewed itself: a self-review threat. For a non-public interest entity, safeguards such as a separate team and management owning the decisions can reduce it.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c6-02-5",
          type: "match",
          marks: 2,
          diff: 1,
          stem: "Does each statement describe Brannock's internal audit or its external audit?",
          rows: [
            "Reports its opinion to Brannock's shareholders",
            "Has its scope set by management and the audit committee",
            "Gives an opinion on whether the financial statements are true and fair",
            "Can review how efficiently the hotels are run"
          ],
          cols: ["Internal audit", "External audit"],
          answer: [1, 0, 1, 0],
          why: "External audit is required by law, reports to shareholders and gives an opinion on the statements. Internal audit serves management and the audit committee, which set its scope, and can review operations.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: [
    {
      id: "cr-c6-01",
      area: "c",
      o: ["c6b", "c5c", "c3f", "c4b"],
      scenario: "Ravensby Co runs 46 pharmacies. Its internal audit department of four staff reports to the audit committee, but three of the four are leaving after the company decided to close its head office in the north and move to a new office 200 miles away. The audit committee is considering whether to outsource internal audit to Halbury Advisory, an accountancy firm that does not audit Ravensby. Halbury has offered a team led by a former head of internal audit of a pharmacy chain, with IT and fraud specialists available when needed, at a daily rate.\n\nBefore leaving, the internal audit team completed a review of the inventory system at the pharmacies, and its draft findings are summarised below.\n\n(1) Each pharmacy counts its inventory every six months. The count is carried out by the pharmacy manager, who is also responsible for ordering and receiving its inventory, and the manager enters any differences into the inventory system.\n\n(2) Pharmacies regularly transfer goods between themselves to meet customer demand. Transfers are recorded on handwritten forms that are not numbered, and the receiving pharmacy does not confirm receipt.\n\n(3) All pharmacy staff use a shared log-in for the inventory system, and any of them can change the selling price or quantity held of any item.\n\n(4) Medicines past their expiry date are removed from the shelves when staff notice them, but no report of goods near expiry is produced and expired goods are thrown away without being recorded.\n\n(5) The pharmacy stock rooms are left unlocked during opening hours so that staff can restock quickly.",
      items: [
        {
          id: "cr-c6-01-1",
          type: "write",
          marks: 4,
          diff: 1,
          stem: "Explain TWO advantages and TWO disadvantages to Ravensby Co of outsourcing its internal audit function to Halbury Advisory.",
          guide: [
            { p: "Advantage: Halbury can provide the service at once, avoiding the time and cost of recruiting and training a new team after the move.", m: 1 },
            { p: "Advantage: access to specialist skills, such as IT and fraud specialists, only when needed, which a small in-house team would lack.", m: 1 },
            { p: "Advantage: Halbury's staff are not employees of Ravensby and are less tied to its managers, so they may be more objective.", m: 1 },
            { p: "Advantage: flexibility and cost: work is bought as needed at a daily rate rather than paying a permanent team.", m: 1 },
            { p: "Disadvantage: Halbury's staff will at first lack knowledge of Ravensby's own systems and controls, so early assignments may take longer.", m: 1 },
            { p: "Disadvantage: Ravensby has less control over the timing of the work and the staff Halbury sends, and staff may change between visits.", m: 1 },
            { p: "Disadvantage: the remaining in-house internal auditor may face redundancy, affecting morale, and the company loses internal audit skills of its own.", m: 1 },
            { p: "Disadvantage: daily fees may be high and may rise over time, so the cost may exceed that of an in-house team.", m: 1 }
          ],
          model: "Outsourcing would let Ravensby have an internal audit service straight away, instead of waiting months to recruit and train a new team after the office move. It would also give access to specialists, such as IT and fraud specialists, only when they are needed, which a team of four could not provide.\n\nHowever, Halbury's staff would at first lack knowledge of Ravensby's own systems and controls, so early assignments would take longer and cost more. Ravensby would also have less control over the timing of the work and over which staff Halbury sends, and the change may lead to the redundancy of the remaining internal auditor, harming morale and losing the company's own internal audit skills.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-c6-01-2",
          type: "write",
          marks: 4,
          diff: 1,
          stem: "Explain FOUR differences between internal audit and external audit.",
          guide: [
            { p: "Objective: external audit gives an opinion on whether the financial statements give a true and fair view; internal audit helps management and the audit committee by reviewing risk management, controls and operations.", m: 1 },
            { p: "Reporting: the external auditor reports to the shareholders; internal audit reports to management and the audit committee.", m: 1 },
            { p: "Scope: external audit's scope is set by law and ISAs and covers the financial statements; internal audit's scope is set by management and the audit committee and can cover any area, including operations.", m: 1 },
            { p: "Status: the external auditor must be independent of the company; internal auditors are often employees (or an outsourced provider).", m: 1 },
            { p: "Requirement: external audit is required by law for most companies; internal audit is usually voluntary, though recommended for larger or listed companies.", m: 1 },
            { p: "Report: the external auditor's report is public; internal audit reports are private to the company.", m: 1 }
          ],
          model: "The external audit exists to give an opinion on whether the financial statements give a true and fair view, whereas internal audit helps management and the audit committee by reviewing risk management, controls and operations. The external auditor reports to the shareholders, while internal audit reports to management and the audit committee. The scope of an external audit is set by law and ISAs, while internal audit's scope is set by the company and can cover any area, such as the efficiency of the pharmacies. Finally, the external auditor must be independent of the company, while internal auditors are often its employees; and external audit is required by law, while internal audit is usually voluntary.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-c6-01-3",
          type: "write",
          marks: 12,
          diff: 2,
          stem: "For FOUR of the findings (1) to (5), explain the control deficiency, recommend a control to address it, and describe a test of control the auditor would perform to assess whether the recommended control, if put in place, is operating effectively. Use three columns: control deficiency, control recommendation and test of control. (1 mark for each.)",
          guide: [
            { p: "Deficiency (1): the pharmacy manager, who orders and receives inventory, counts it alone and enters the differences, so losses or theft could be hidden and inventory misstated.", m: 1 },
            { p: "Recommendation: counts are carried out by staff independent of the pharmacy (for example an area manager or internal audit), and count differences are reviewed and approved by the area manager before they are entered.", m: 1 },
            { p: "Test of control: inspect a sample of count sheets for the names and signatures of independent counters, and inspect count difference reports for the area manager's approval.", m: 1 },
            { p: "Deficiency (2): transfers are on unnumbered forms with no confirmation of receipt, so goods could be lost or stolen in transit, and inventory at each pharmacy misstated.", m: 1 },
            { p: "Recommendation: transfers are recorded on the system with a sequential number; the receiving pharmacy confirms receipt on the system, and unconfirmed transfers are reported weekly to the area manager. (Transfers are needed, so they are controlled, not stopped.)", m: 1 },
            { p: "Test of control: inspect the weekly report of unconfirmed transfers for evidence of the area manager's follow-up, and review the transfer sequence for gaps.", m: 1 },
            { p: "Deficiency (3): a shared log-in lets any staff member change prices or quantities with no record of who did it, so inventory and revenue could be misstated or theft hidden.", m: 1 },
            { p: "Recommendation: each user has a personal log-in and password; only the pharmacy manager can change quantities and only head office can change prices, with a report of changes reviewed weekly.", m: 1 },
            { p: "Test of control: inspect the system's user access list to confirm personal log-ins and restricted rights, and inspect a sample of weekly change reports for evidence of review.", m: 1 },
            { p: "Deficiency (4): no report of goods near expiry, and expired goods are thrown away unrecorded, so inventory includes worthless items and losses are not recognised.", m: 1 },
            { p: "Recommendation: the system produces a monthly report of items expiring in the next three months; expired goods are recorded on a disposal form signed by the pharmacist and removed from the system.", m: 1 },
            { p: "Test of control: inspect a sample of monthly expiry reports for evidence of action, and agree disposal forms to the system adjustments.", m: 1 },
            { p: "Deficiency (5): unlocked stock rooms allow anyone to take goods, including high-value or controlled medicines, so inventory may be lost or stolen.", m: 1 },
            { p: "Recommendation: stock rooms are locked, with keys or key codes held by named senior staff, and controlled drugs kept in a locked cabinet.", m: 1 },
            { p: "Test of control: inspect the key-holder list and, on a visit, check that the stock room is locked during opening hours.", m: 1 }
          ],
          model: "1 Deficiency: the pharmacy manager, who orders and receives inventory, counts it alone and enters the differences, so theft or errors could be hidden and inventory misstated. Recommendation: counts should be carried out by staff from outside the pharmacy, such as the area manager, and the area manager should approve count differences before they are entered. Test of control: inspect a sample of count sheets for the signatures of independent counters, and the difference reports for the area manager's approval.\n\n2 Deficiency: transfers are recorded on unnumbered forms and the receiving pharmacy does not confirm receipt, so goods could go missing in transit unnoticed. Recommendation: as transfers are needed, they should be recorded on the system with sequential numbers and confirmed by the receiving pharmacy, with a weekly report of unconfirmed transfers followed up by the area manager. Test of control: inspect a sample of weekly reports of unconfirmed transfers for evidence of follow-up, and review the sequence for gaps.\n\n3 Deficiency: staff share a log-in and any of them can change prices and quantities, so changes cannot be traced and theft or errors can be hidden. Recommendation: each user should have a personal log-in, with rights to change quantities limited to the pharmacy manager and price changes made only by head office; a weekly report of changes should be reviewed. Test of control: inspect the user access list for personal log-ins and restricted rights, and a sample of change reports for evidence of review.\n\n4 Deficiency: there is no report of goods near expiry and expired goods are thrown away without record, so inventory includes items of no value. Recommendation: the system should produce a monthly report of items near expiry, and expired goods should be recorded on a disposal form signed by the pharmacist and removed from the system. Test of control: inspect a sample of expiry reports for evidence of action and agree disposal forms to system adjustments.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
