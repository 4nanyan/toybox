// ACCA AA part D6: Relying on the work of others. Original content (see acca/tools/FORMAT.md).
(window.ACCA_AA_DATA = window.ACCA_AA_DATA || {}).d6 = {
  lessons: {
    d6a: {
      cap: "Why use others",
      tldr: "Auditors use experts, internal audit and service organisations for skills or efficiency, but keep sole responsibility for the opinion.",
      icon: "people",
      points: [
        { h: "Skills the team lacks", t: "Some figures need knowledge **outside accounting and auditing**: valuing land or specialist assets, actuarial pension figures, mineral reserves, complex financial instruments. An **auditor's expert** supplies it." },
        { h: "Auditor's expert", t: "An individual or firm with expertise in a field other than accounting or auditing, whose work the **auditor** uses to obtain evidence. May be **internal** (a specialist in the audit firm) or **external** (engaged by the firm)." },
        { h: "Management's expert", t: "An expert engaged by the **client** to help prepare the financial statements, such as a valuer. Their work is client evidence, evaluated as audit evidence under **ISA 500**, not ISA 620." },
        { h: "Internal audit", t: "The client's **internal audit function** may already test controls or balances. Using its work, or its staff in **direct assistance**, can make the audit more **efficient** (ISA 610)." },
        { h: "Service organisations", t: "When a client **outsources** a function, such as payroll, to a third party, records and controls sit outside the client. The auditor must understand them (**ISA 402**)." },
        { h: "Responsibility stays", t: "Whatever others do, the external auditor has **sole responsibility** for the audit opinion. Using others' work never reduces or shares it." }
      ],
      visual: {
        kind: "compare", title: "Whose work, and which ISA",
        cols: ["Engaged by", "Why used", "ISA"],
        rows: [
          { h: "Auditor's expert", cells: ["The audit firm", "Skills outside accounting", "ISA 620"] },
          { h: "Management's expert", cells: ["The client", "Helps prepare the figures", "ISA 500"] },
          { h: "Internal audit", cells: ["The client", "Efficiency: work already done", "ISA 610"] },
          { h: "Service organisation", cells: ["The client", "Function is outsourced", "ISA 402"] }
        ]
      },
      terms: [
        { t: "Auditor's expert", d: "A person or firm with expertise outside accounting or auditing whose work the auditor uses as audit evidence." },
        { t: "Management's expert", d: "A person or firm with expertise outside accounting whose work the client uses to prepare its financial statements." },
        { t: "Internal audit function", d: "A part of the entity that gives assurance and advice on its governance, risk management and internal control." },
        { t: "Service organisation", d: "A third party that carries out a function, such as payroll, for the client that affects its financial reporting." }
      ],
      example: {
        scenario: "Pomfret Estates Ltd holds investment property at fair value. It has an internal audit team that tests rent collection controls, and it pays its staff through an outside payroll bureau. The audit team of Pomfret has no property valuation skills.",
        steps: [
          "Property: fair value needs valuation skills the team lacks, so the firm may use an auditor's expert (ISA 620).",
          "If Pomfret's own valuer produced the figure, that valuer is a management's expert, assessed under ISA 500.",
          "Rent controls: internal audit's tests may cut the external auditor's own testing (ISA 610).",
          "Payroll: the bureau is a service organisation, so the auditor must understand its controls (ISA 402)."
        ],
        answer: "The auditor may use all three sources of work, but remains solely responsible for the opinion on Pomfret's financial statements."
      },
      traps: [
        { wrong: "Using an expert shares the responsibility.", right: "The auditor has sole responsibility for the opinion whatever others did." },
        { wrong: "The client's valuer is the auditor's expert.", right: "An expert engaged by the client is a management's expert." },
        { wrong: "An auditor's expert must be external.", right: "An auditor's expert may be a specialist inside the audit firm." }
      ],
      check: {
        q: "Who is responsible for the audit opinion when an auditor's expert has been used?",
        options: ["The expert and the auditor jointly", "The auditor alone", "The expert, for the part they valued"],
        answer: 1,
        why: "The auditor has sole responsibility for the opinion; using an expert does not reduce it."
      }
    },
    d6b: {
      cap: "Checking others' work",
      tldr: "Before using an expert or internal audit, the auditor checks competence and objectivity, agrees the work and evaluates what is produced.",
      icon: "search",
      points: [
        { h: "Expert: check first", t: "Evaluate the expert's **competence**, **capabilities** and **objectivity**: qualifications, experience, reputation, and any interest in or relationship with the client that could threaten objectivity." },
        { h: "Expert: understand and agree", t: "Understand the expert's field well enough to judge the work. Agree, in writing where appropriate, the **nature, scope and objectives** of the work, roles, the form and timing of reporting, and **confidentiality**." },
        { h: "Expert: evaluate the work", t: "Judge whether findings are **relevant and reasonable** and consistent with other evidence; test significant **assumptions and methods**; test the **source data** the expert used. If not adequate, agree further work or do more procedures." },
        { h: "Internal audit: three tests", t: "Use internal audit's work only if its **organisational status and policies** support objectivity, its staff are **competent**, and it works in a **systematic and disciplined** way, including quality control." },
        { h: "How much to use", t: "Use less of internal audit's work where there is **more judgement**, a **higher assessed risk**, or weaker objectivity and competence. Significant judgements stay with the external auditor." },
        { h: "Checking the work used", t: "Check the work was properly **planned, performed, supervised, reviewed and documented**, the evidence supports the conclusions, and **reperform** some of it." },
        { h: "Detection risk", t: "Using internal audit's work never reduces the external auditor's **responsibility**. Relying on work that proves weak raises **detection risk**: the risk that the auditor's own procedures miss a material misstatement." },
        { h: "Direct assistance", t: "Internal auditors may do procedures **under the external auditor's direction**, where law allows. Not for **significant judgements**, high-risk areas, or work they were involved in; written agreements on confidentiality and non-interference are needed." }
      ],
      visual: {
        kind: "flow", title: "Using internal audit's work",
        steps: [
          { h: "Objectivity", t: "Status and policies support it: reports to the audit committee" },
          { h: "Competence", t: "Qualified, trained, well resourced" },
          { h: "Systematic approach", t: "Planned, documented, quality controlled" },
          { h: "Decide extent", t: "Less where judgement or risk is high" },
          { h: "Evaluate and reperform", t: "Check the work and redo some of it" }
        ]
      },
      terms: [
        { t: "Objectivity", d: "Doing work without bias, conflict of interest or undue influence from others." },
        { t: "Competence", d: "Having the knowledge, skills and experience to do the work to the standard needed." },
        { t: "Direct assistance", d: "Internal auditors carrying out audit procedures under the direction, supervision and review of the external auditor." },
        { t: "Reperformance", d: "The auditor independently carrying out again a procedure or control that someone else performed." }
      ],
      example: {
        scenario: "Kestrel Mills plc's internal audit team reports to the audit committee and is staffed by qualified accountants. It tested controls over purchases at the ten branches during the year and also prepared the warranty provision.",
        steps: [
          "Objectivity: reporting to the audit committee supports it, but internal audit prepared the warranty provision, so its view on that area is not objective.",
          "Competence: qualified staff support using its work.",
          "Branch purchases controls: routine, lower judgement, so their work can be used after evaluating and reperforming a sample.",
          "Warranty provision: a significant judgement the function prepared, so the external auditor audits it directly."
        ],
        answer: "The auditor may use internal audit's branch controls work after evaluating it, but must audit the warranty provision itself."
      },
      traps: [
        { wrong: "Competent staff make up for weak objectivity.", right: "All three conditions must be met; failing any one means the work is not used." },
        { wrong: "Internal audit's conclusions can be accepted as they stand.", right: "The external auditor evaluates the work and reperforms some of it." },
        { wrong: "Direct assistance may cover any area.", right: "Not significant judgements, high-risk areas or work the staff were involved in." },
        { wrong: "An expert's figure needs no testing.", right: "Assumptions, methods and source data are evaluated." }
      ],
      check: {
        q: "Which reporting line best supports the objectivity of an internal audit function?",
        options: ["To the finance director", "To the audit committee", "To the head of operations"],
        answer: 1,
        why: "Reporting to the audit committee keeps internal audit independent of the managers whose areas it reviews."
      }
    },
    d6c: {
      cap: "Service organisations",
      tldr: "When a client outsources work, the auditor must understand the service organisation's controls, often through a type 1 or type 2 report.",
      icon: "handshake",
      points: [
        { h: "What it is", t: "A **service organisation** is a third party providing services, such as payroll, IT hosting or investment custody, that form part of the client's **information system** for financial reporting." },
        { h: "User entity and auditors", t: "The client is the **user entity** and its auditor the **user auditor**. The **service auditor** reports on controls at the service organisation." },
        { h: "Understand first", t: "Understand the **nature and significance** of the services, the **nature and materiality** of transactions processed, how the client and service organisation interact, and the **client's own controls** over what is outsourced." },
        { h: "Ways to get evidence", t: "Obtain a **type 1 or type 2 report**; contact the service organisation through the client; **visit** it and perform procedures; or use another auditor to perform them." },
        { h: "Type 1 and type 2", t: "A **type 1** report covers the description and **design** of controls **at a date**. A **type 2** report adds their **operating effectiveness over a period**, so only a type 2 supports reliance on controls." },
        { h: "Using a report", t: "Check the service auditor's **competence and independence**, the **period** covered against the client's year, the tests done and any **exceptions**. Gaps in the period need other evidence." },
        { h: "Other matters", t: "Ask the client whether the service organisation has reported **fraud**, non-compliance or uncorrected misstatements affecting it. Outsourcing may limit **access** to records." }
      ],
      visual: {
        kind: "compare", title: "Service auditor's reports",
        cols: ["Type 1", "Type 2"],
        rows: [
          { h: "Describes the system", cells: ["Yes", "Yes"] },
          { h: "Design of controls", cells: ["Yes", "Yes"] },
          { h: "Operating effectiveness", cells: ["No", "Yes, tested"] },
          { h: "Timing", cells: ["At a specified date", "Over a specified period"] },
          { h: "Supports reliance on controls", cells: ["No, understanding only", "Yes, if period fits"] }
        ]
      },
      terms: [
        { t: "User entity", d: "The client that uses a service organisation and whose financial statements are audited." },
        { t: "User auditor", d: "The auditor who audits and reports on the financial statements of the user entity." },
        { t: "Service auditor", d: "The auditor who reports, at the service organisation's request, on its controls." },
        { t: "Type 1 report", d: "A service auditor's report on the description and design of controls at a specified date." },
        { t: "Type 2 report", d: "A service auditor's report on the description, design and operating effectiveness of controls over a period." }
      ],
      example: {
        scenario: "Arden Leisure Ltd, with a 31 December year end, uses Paywise Bureau to run its payroll. The auditor of Arden wants to rely on Paywise's controls. Paywise offers a type 2 report covering 1 January to 30 September.",
        steps: [
          "Understand: payroll is material and Paywise processes all of it, so its controls matter.",
          "Report type: a type 2 report tests operating effectiveness, so it can support reliance.",
          "Service auditor: consider its competence and independence from Paywise.",
          "Gap: October to December is not covered, so ask about changes and test Arden's own controls, such as its review of payroll reports."
        ],
        answer: "The auditor can use the type 2 report for nine months but needs other evidence for the last three months of Arden's year."
      },
      traps: [
        { wrong: "A type 1 report shows controls worked all year.", right: "Type 1 covers design at a date; only type 2 tests operation over a period." },
        { wrong: "Outsourcing moves the risk out of the audit.", right: "The transactions are still the client's and must be audited." },
        { wrong: "A type 2 report covers any period.", right: "Check its period against the client's year and fill any gap." }
      ],
      check: {
        q: "Which report gives evidence that a service organisation's controls operated effectively over a period?",
        options: ["A type 1 report", "A type 2 report", "The user entity's management letter"],
        answer: 1,
        why: "A type 2 report includes the service auditor's tests of operating effectiveness over a specified period."
      }
    },
    d6d: {
      cap: "Mentioning others",
      tldr: "Unmodified reports name no expert or service auditor unless law requires; any mention says responsibility is not reduced.",
      icon: "flag",
      points: [
        { h: "Normal rule", t: "In an **unmodified** auditor's report, the auditor does **not refer** to the work of an auditor's expert or a service auditor, unless **law or regulation** requires it." },
        { h: "Why not", t: "A mention could suggest that **responsibility is shared** or that the auditor's opinion is qualified in some way. The auditor has **sole responsibility** for the opinion." },
        { h: "When the law requires it", t: "If law or regulation requires a reference, the report must say that the reference **does not reduce** the auditor's responsibility for the opinion." },
        { h: "Modified opinions", t: "If mentioning the expert or service auditor helps users **understand a modification**, the auditor may refer to it, usually in the **basis for opinion** section that explains the modification, again saying it **does not reduce** the auditor's responsibility." },
        { h: "Internal audit", t: "The use of the **internal audit function's** work is **not** mentioned in the auditor's report: the external auditor alone is responsible." }
      ],
      visual: {
        kind: "flow", title: "Should the report mention the expert?",
        steps: [
          { h: "Opinion unmodified?", t: "Then no reference, unless the law requires it" },
          { h: "Law requires it?", t: "Refer, saying responsibility is not reduced" },
          { h: "Opinion modified?", t: "Refer only if it helps explain the modification" },
          { h: "Any reference", t: "Always says the auditor keeps full responsibility" }
        ]
      },
      terms: [
        { t: "Unmodified opinion", d: "The opinion given when the auditor concludes the financial statements are prepared, in all material respects, in line with the framework." },
        { t: "Modified opinion", d: "A qualified opinion, an adverse opinion or a disclaimer of opinion." }
      ],
      example: {
        scenario: "The auditor of Velling Homes Ltd used an external surveyor to value its land bank. The audit is finished and the opinion is unmodified. Velling's finance director asks for the surveyor to be named in the auditor's report to reassure the bank.",
        steps: [
          "Opinion: unmodified.",
          "Rule: an unmodified report does not refer to the auditor's expert unless law or regulation requires it.",
          "Here no law requires it; the request is the client's wish.",
          "A reference could suggest the surveyor shares responsibility for the opinion."
        ],
        answer: "The auditor should decline: the report will not mention the surveyor."
      },
      traps: [
        { wrong: "Naming the expert adds credibility.", right: "It could imply shared responsibility, so it is not done unless required." },
        { wrong: "References are banned in all cases.", right: "Law may require one, or it may help explain a modification." },
        { wrong: "Internal audit's help is disclosed in the report.", right: "The report does not mention internal audit's work." }
      ],
      check: {
        q: "In an unmodified auditor's report, when may the auditor refer to an auditor's expert?",
        options: ["Whenever the client asks", "Only when law or regulation requires it", "Whenever the expert's work was material"],
        answer: 1,
        why: "An unmodified report refers to an auditor's expert only where law or regulation requires it, and then says responsibility is not reduced."
      }
    }
  },
  questions: [
    // d6a: why an auditor uses the work of others
    {
      id: "d6a-01", o: "d6a", type: "mc", marks: 2, diff: 1,
      stem: "What is the main reason an external auditor uses an auditor's expert?",
      options: [
        "To obtain evidence in a field outside accounting and auditing",
        "To share responsibility for the audit opinion with a specialist",
        "To reduce the audit fee charged to the client",
        "To replace the work of the engagement partner"
      ],
      answer: 0,
      wrong: { 1: "The auditor keeps sole responsibility for the opinion.", 2: "Using an expert often adds cost; the reason is the evidence needed.", 3: "The engagement partner still directs and reviews the audit." },
      why: "An auditor's expert has skills in a field other than accounting or auditing, such as valuation or actuarial work, so the auditor can obtain sufficient appropriate evidence on figures it could not judge alone.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6a-02", o: "d6a", type: "mr", marks: 2, diff: 2,
      stem: "For which TWO of the following is an auditor's expert most likely to be needed?",
      options: [
        "The defined benefit pension obligation",
        "The bank reconciliation at the year end",
        "The fair value of specialised industrial property",
        "The casting of the purchase day book",
        "The cut-off of sales at the year end"
      ],
      answer: [0, 2],
      wrong: { 1: "Bank reconciliations are within normal audit skills.", 3: "Casting is simple arithmetic.", 4: "Cut-off is tested with despatch and invoice records." },
      why: "Pension obligations need actuarial skills and specialised property needs valuation skills, both outside accounting and auditing. The other areas are routine audit work.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6a-03", o: "d6a", type: "match", marks: 2, diff: 2,
      stem: "Match each party to how ISA terms it in the audit of Larchwood Ltd.",
      rows: [
        "A surveyor engaged by the audit firm to value Larchwood's land",
        "An actuary engaged by Larchwood to calculate its pension figures",
        "Larchwood's own team that tests branch controls",
        "An outside firm that runs Larchwood's payroll"
      ],
      cols: ["Auditor's expert", "Management's expert", "Internal audit function", "Service organisation"],
      answer: [0, 1, 2, 3],
      why: "An expert engaged by the audit firm is an auditor's expert; one engaged by the client to prepare figures is a management's expert. The client's in-house assurance team is internal audit, and an outsourced payroll provider is a service organisation.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6a-04", o: "d6a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. Using an auditor's expert reduces the auditor's responsibility for the opinion.\n2. An auditor's expert may be a partner or member of staff of the audit firm.\nWhich statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: responsibility is never reduced.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: an auditor's expert may be internal to the firm." },
      why: "An auditor's expert may be internal (in the firm or its network) or external. Either way, the auditor keeps sole responsibility for the opinion.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6a-05", o: "d6a", type: "mc", marks: 2, diff: 2,
      stem: "Hamza, auditor of Wrenfield plc, plans to use the work of Wrenfield's internal audit team on inventory controls. What is the main benefit to the audit?",
      options: [
        "Hamza can sign the report without reviewing that area",
        "Responsibility for inventory passes to the internal auditors",
        "The inventory figure no longer needs to be audited",
        "He can do less of his own testing in that area"
      ],
      answer: 3,
      wrong: { 0: "The work used must still be evaluated and some reperformed.", 1: "Responsibility stays with the external auditor.", 2: "The figure is still audited; only the extent of work may change." },
      why: "Using suitable internal audit work is mainly about efficiency: the external auditor can do less of its own testing, while still evaluating the work and keeping sole responsibility.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6a-06", o: "d6a", type: "mc", marks: 2, diff: 2,
      stem: "Rookhaven Ltd's directors engaged a valuer to value its investment properties for the financial statements. Under which ISA does the auditor evaluate the valuer's work?",
      options: ["ISA 620 Using the work of an auditor's expert", "ISA 500 Audit evidence", "ISA 610 Using the work of internal auditors", "ISA 402 Service organisations"],
      answer: 1,
      wrong: { 0: "ISA 620 covers experts engaged by the auditor, not by the client.", 2: "The valuer is not part of the internal audit function.", 3: "A one-off valuation is not an outsourced part of the information system." },
      why: "A valuer engaged by the client is a management's expert. ISA 500 requires the auditor to evaluate that expert's competence, capabilities and objectivity and the work produced, as for any audit evidence.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6a-07", o: "d6a", type: "mc", marks: 2, diff: 1,
      stem: "An auditor's expert is a person or firm with expertise in a field other than ________, whose work the auditor uses to obtain evidence.\nWhich words correctly complete this sentence?",
      options: ["law and taxation", "financial reporting only", "the client's industry", "accounting or auditing"],
      answer: 3,
      wrong: { 0: "Tax and legal specialists can be auditor's experts.", 1: "Auditing as well as accounting is excluded.", 2: "Industry knowledge alone does not define an expert." },
      why: "ISA 620 defines expertise as skills, knowledge and experience in a particular field outside accounting and auditing, such as valuation, engineering, actuarial science or law.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6a-08", o: "d6a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a valid reason for an auditor to use the work of others?",
      options: [
        "To obtain evidence on a specialist valuation",
        "To avoid liability if a figure is wrong",
        "To use controls testing already done by internal audit",
        "To understand a function the client has outsourced"
      ],
      answer: 1,
      wrong: { 0: "Specialist skills are a valid reason (ISA 620).", 2: "Efficiency from internal audit's work is valid (ISA 610).", 3: "Outsourced functions must be understood (ISA 402)." },
      why: "Liability for the opinion cannot be passed on: the auditor has sole responsibility. Skills, efficiency and outsourcing are the genuine reasons for using others' work.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6a-09", o: "d6a", type: "mc", marks: 2, diff: 2,
      stem: "Tilda audits Cragside Ltd, which pays its 400 staff through an outside payroll bureau. Why must Tilda consider the bureau?",
      options: [
        "Payroll records and controls are held outside Cragside",
        "The bureau is responsible for Cragside's financial statements",
        "The bureau's own auditor will sign Cragside's report",
        "Payroll need not be audited when a bureau runs it"
      ],
      answer: 0,
      wrong: { 1: "Cragside's directors remain responsible for its statements.", 2: "Only Cragside's auditor reports on Cragside.", 3: "Payroll is still Cragside's cost and must be audited." },
      why: "The bureau is a service organisation forming part of Cragside's information system. Its records and controls affect a material cost, so Tilda must understand them under ISA 402.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6a-10", o: "d6a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following could be an auditor's expert on the audit of Fallow Ltd?",
      options: [
        "A tax specialist in the audit firm's tax department",
        "Fallow's finance director, a qualified accountant",
        "An engineer engaged by the audit firm to assess plant condition",
        "Fallow's head of internal audit",
        "Fallow's own property valuer"
      ],
      answer: [0, 2],
      wrong: { 1: "The finance director is management and his field is accounting.", 3: "Internal auditors are dealt with under ISA 610.", 4: "A valuer used by Fallow is a management's expert." },
      why: "An auditor's expert works for the auditor, either inside the firm, like a tax specialist, or engaged by it, like the engineer, in a field other than accounting or auditing.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6a-11", o: "d6a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about using the work of others true or false?",
      rows: [
        "An auditor's expert may be engaged by the audit firm from outside it",
        "The work of a management's expert is evaluated as audit evidence",
        "Using internal audit's work removes the need for external testing in that area"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1],
      why: "An auditor's expert may be external. A management's expert's work is client evidence evaluated under ISA 500. Internal audit's work may reduce, but never wholly replace, the external auditor's own work.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6a-12", o: "d6a", type: "mc", marks: 2, diff: 2,
      stem: "Embury Wines Ltd holds fine wines worth $3m. The audit team cannot tell vintages apart or judge their market value. What should the auditor do?",
      options: [
        "Consider using a wine expert to identify and value them",
        "Accept the directors' valuation as a written representation",
        "Value the wines at their original cost instead",
        "Issue a disclaimer of opinion straight away"
      ],
      answer: 0,
      wrong: { 1: "Representations cannot replace evidence the auditor could obtain.", 2: "The auditor does not choose the valuation basis.", 3: "A disclaimer is a last resort if evidence cannot be obtained." },
      why: "Identifying and valuing specialist inventory needs expertise the team lacks, so using an auditor's expert is the way to obtain sufficient appropriate evidence on a material figure.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6a-13", o: "d6a", type: "mc", marks: 2, diff: 1,
      stem: "An internal audit function is a part of the entity that gives assurance and advice to evaluate and improve the entity's governance, risk management and ________.\nWhich words correctly complete this sentence?",
      options: ["external reporting", "internal control", "tax compliance", "sales strategy"],
      answer: 1,
      wrong: { 0: "External reporting is management's job, audited by the external auditor.", 2: "Tax may be reviewed, but it is not part of the definition.", 3: "Strategy is set by the board." },
      why: "Internal audit's role is to evaluate and improve governance, risk management and internal control. Its controls work is what the external auditor may use.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6a-14", o: "d6a", type: "mc", marks: 2, diff: 3,
      stem: "Brackley Mining plc reports mineral reserves that drive its depreciation and impairment figures. Which statement about the audit of the reserves is correct?",
      options: [
        "The reserves are outside the scope of the audit",
        "The auditor may use a geologist as its expert, evaluating the work",
        "A geologist's report means the auditor need do no further work",
        "The auditor must estimate the reserves itself without any outside help"
      ],
      answer: 1,
      wrong: { 0: "They affect material figures, so they are within the audit.", 2: "The expert's work must be evaluated for adequacy.", 3: "ISA 620 allows experts where skills are needed." },
      why: "Reserve estimates need geological skills. ISA 620 allows an auditor's expert, but the auditor must check competence and objectivity and evaluate whether the work is adequate for audit purposes.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6a-15", o: "d6a", type: "mc", marks: 2, diff: 2,
      stem: "Which ISA deals mainly with a client that outsources part of its accounting to a third party?",
      options: ["ISA 402", "ISA 500", "ISA 610", "ISA 620"],
      answer: 0,
      wrong: { 1: "ISA 500 is about audit evidence generally and management's experts.", 2: "ISA 610 covers internal auditors.", 3: "ISA 620 covers auditor's experts." },
      why: "ISA 402 sets out what the user auditor must consider when the client uses a service organisation, such as a payroll or bookkeeping provider.",
      rev: ['solve', 'fact']
    },
    // d6b: relying on experts and internal audit
    {
      id: "d6b-01", o: "d6b", type: "mr", marks: 2, diff: 1,
      stem: "Before using an auditor's expert, which TWO matters must the auditor evaluate about the expert?",
      options: [
        "Competence and capabilities",
        "Whether the client's directors approve of the expert",
        "Objectivity",
        "Whether the expert holds an audit qualification",
        "Whether the expert is the cheapest available"
      ],
      answer: [0, 2],
      wrong: { 1: "The client's approval says nothing about the quality of the work.", 3: "The expert's field is not auditing, so an audit qualification is not needed.", 4: "Cost does not show the work will be reliable." },
      why: "ISA 620 requires the auditor to evaluate whether the expert has the necessary competence, capabilities and objectivity. These decide how far the work can be relied on.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6b-02", o: "d6b", type: "mc", marks: 2, diff: 2,
      stem: "The audit firm of Sandal Hotels Ltd plans to engage Imogen Rhys to value Sandal's hotels. Imogen is the sister of Sandal's managing director. What is the main concern?",
      options: [
        "Imogen's objectivity",
        "Imogen's competence as a valuer",
        "The confidentiality of the valuation",
        "The cost of the valuation"
      ],
      answer: 0,
      wrong: { 1: "The family link says nothing about her valuation skills.", 2: "Confidentiality is agreed with any expert; it is not the issue raised.", 3: "Cost is not the threat created by the relationship." },
      why: "A close family relationship with the client's managing director threatens the expert's objectivity. The auditor should consider using another valuer.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6b-03", o: "d6b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO matters should the auditor agree with an auditor's expert?",
      options: [
        "The nature, scope and objectives of the expert's work",
        "The audit opinion to be given",
        "Confidentiality of the information used",
        "The materiality level for the whole audit",
        "The engagement partner's fee"
      ],
      answer: [0, 2],
      wrong: { 1: "The opinion is the auditor's decision alone.", 3: "Overall materiality is set by the auditor and need not be agreed with the expert.", 4: "The partner's fee is not part of the expert's terms." },
      why: "ISA 620 requires agreement, in writing where appropriate, on the work's nature, scope and objectives, roles and responsibilities, communication and reporting, and confidentiality.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6b-04", o: "d6b", type: "mc", marks: 2, diff: 2,
      stem: "Ferris, an auditor's expert, values Gale Ltd's pension obligation at $8.6m. Which procedure best evaluates the adequacy of his work?",
      options: [
        "Agree the $8.6m to the figure in the draft financial statements only",
        "Ask Gale's directors whether they agree with the valuation",
        "Obtain a written representation from Ferris",
        "Assess his assumptions and test the employee data he used"
      ],
      answer: 3,
      wrong: { 0: "Agreeing figures does not test whether the valuation is reasonable.", 1: "The directors' view is not independent evidence.", 2: "Representations from the expert add little to the evidence." },
      why: "The auditor evaluates whether the expert's significant assumptions and methods are reasonable and whether the source data, here Gale's employee records, are relevant, complete and accurate.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6b-05", o: "d6b", type: "match", marks: 2, diff: 2,
      stem: "Which of ISA 610's conditions for using internal audit does each fact about Quill plc's internal audit function relate to?",
      rows: [
        "The head of internal audit reports to the audit committee",
        "Its staff are qualified and receive regular training",
        "Its work follows a manual and is reviewed before reports are issued"
      ],
      cols: ["Objectivity", "Competence", "Systematic and disciplined approach"],
      answer: [0, 1, 2],
      why: "Reporting to the audit committee is about organisational status, which supports objectivity. Qualifications and training show competence. A manual and review show a systematic and disciplined approach with quality control.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6b-06", o: "d6b", type: "mc", marks: 2, diff: 2,
      stem: "Vellum Ltd's internal audit manager reports to the finance director, who also sets her pay, and internal audit reviews the finance function. What should the external auditor conclude?",
      options: [
        "The competence of the function's staff is in doubt, so none of its work is usable",
        "Its work can be used without evaluation because it reviews finance",
        "Direct assistance is the only way to use the function",
        "Its objectivity may not be adequately supported, limiting use of its work"
      ],
      answer: 3,
      wrong: { 0: "The reporting line says nothing about the staff's skills.", 1: "All work used must be evaluated.", 2: "Direct assistance also depends on objectivity." },
      why: "If internal audit reports to, and is paid by, the director whose area it reviews, its status does not support objectivity. If objectivity is not adequately supported, its work should not be used.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6b-07", o: "d6b", type: "mc", marks: 2, diff: 3,
      stem: "Internal auditors of Thorley plc will give direct assistance to the external audit team. Which task is LEAST appropriate for them?",
      options: [
        "Test-counting inventory at branch counts",
        "Matching a sample of purchase invoices to goods received notes",
        "Judging whether the legal claims provision is reasonable",
        "Casting the sales day book for the year"
      ],
      answer: 2,
      wrong: { 0: "Test counts are routine procedures that can be directed and reviewed.", 1: "Matching documents involves little judgement.", 3: "Casting is mechanical and low risk." },
      why: "Direct assistance may not be used for procedures that involve significant judgement, such as assessing an estimate like a legal provision, or for areas of higher assessed risk.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6b-08", o: "d6b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about using internal audit's work.\n1. The external auditor must reperform some of the work it plans to use.\n2. The more judgement an area needs, the less the auditor should use internal audit's work there.\nWhich statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct.", 1: "Statement 1 is also correct: ISA 610 requires some reperformance.", 3: "Both statements reflect ISA 610." },
      why: "ISA 610 requires the external auditor to perform procedures on the work it uses, including reperformance of some of it, and to plan to use less of it where judgement and assessed risk are higher.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6b-09", o: "d6b", type: "mc", marks: 2, diff: 2,
      stem: "When evaluating internal audit work it plans to use, which question should the external auditor ask?",
      options: [
        "Was it properly planned, performed, supervised, reviewed and documented?",
        "Did the internal auditors charge the client a separate fee for doing the work?",
        "Did the directors agree with internal audit's findings and recommendations?",
        "Was the work carried out before the year end?"
      ],
      answer: 0,
      wrong: { 1: "Internal auditors are employees; charging is irrelevant.", 2: "Management's agreement does not show the work is sound.", 3: "Timing matters only in relation to the period covered." },
      why: "ISA 610 asks whether the work was properly planned, performed, supervised, reviewed and documented, whether sufficient evidence was obtained, and whether conclusions are appropriate.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6b-10", o: "d6b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO procedures give the best evidence of the competence of Holt Ltd's internal audit staff?",
      options: [
        "Review their professional qualifications and experience",
        "Confirm the function reports to the audit committee",
        "Review training records and how staff are assigned to work",
        "Check internal auditors have no operational duties",
        "Inspect the board's approval of the internal audit budget"
      ],
      answer: [0, 2],
      wrong: { 1: "Reporting lines relate to objectivity.", 3: "Freedom from operational duties relates to objectivity.", 4: "Budget approval shows resourcing, not the staff's own skills." },
      why: "Competence is about the staff's knowledge and skills: their qualifications, experience and training, and whether work is given to people able to do it.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6b-11", o: "d6b", type: "mc", marks: 2, diff: 3,
      stem: "An auditor's expert values Moss Ltd's head office at $4.2m. Three similar buildings nearby sold recently for between $3.0m and $3.3m. What should the auditor do?",
      options: [
        "Agree further work with the expert or perform additional procedures",
        "Accept $4.2m because the expert is qualified",
        "Replace the figure with $3.15m, the average of the three recent sales",
        "Withdraw from the engagement"
      ],
      answer: 0,
      wrong: { 1: "Findings inconsistent with other evidence cannot simply be accepted.", 2: "The auditor does not substitute its own figure without evidence.", 3: "Withdrawal is far beyond what the issue needs." },
      why: "The valuation is not consistent with other evidence. If the expert's work is not adequate, ISA 620 requires the auditor to agree further work with the expert or perform further procedures.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6b-12", o: "d6b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about using internal audit's work true or false?",
      rows: [
        "If objectivity is weak, the work can still be used if staff are highly competent",
        "Using internal audit's work may reduce the external auditor's own procedures",
        "Significant judgements in the audit remain with the external auditor"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0],
      why: "All of ISA 610's conditions must be met: competence cannot make up for a lack of supported objectivity. Where the work can be used it reduces the external auditor's procedures, but significant judgements stay with the external auditor.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6b-13", o: "d6b", type: "mc", marks: 2, diff: 2,
      stem: "An actuary engaged by the auditor of Brune Ltd uses Brune's payroll data on salaries and ages. What should the auditor do about this data?",
      options: [
        "Nothing, because the actuary is responsible for it",
        "Ask Brune's HR manager to confirm the data verbally",
        "Accept it because it comes from the client's own system",
        "Test the data for completeness and accuracy"
      ],
      answer: 3,
      wrong: { 0: "The auditor must evaluate source data used by its expert.", 1: "A verbal confirmation is weak evidence.", 2: "Client data must be tested before it is relied on." },
      why: "Where an expert uses source data that is significant to the work, the auditor evaluates its relevance, completeness and accuracy, for example by agreeing a sample of records to payroll and HR files.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6b-14", o: "d6b", type: "mc", marks: 2, diff: 2,
      stem: "The external auditor shall not use the work of an internal audit function if ________.\nWhich words correctly complete this sentence?",
      options: [
        "the function reports to the audit committee",
        "its staff are not members of ACCA",
        "it lacks a systematic and disciplined approach",
        "it has tested the same area as the external auditor"
      ],
      answer: 2,
      wrong: { 0: "Reporting to the audit committee supports objectivity.", 1: "Competence can come from other qualifications and experience.", 3: "Work on the same area is exactly what may be used." },
      why: "ISA 610 makes three conditions: status and policies that support objectivity, competence, and a systematic and disciplined approach with quality control. Failing any one rules out use of the function's work.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6b-15", o: "d6b", type: "mc", marks: 2, diff: 3,
      stem: "Before internal auditors of Penhale plc give direct assistance, what must the external auditor obtain?",
      options: [
        "A written agreement from the internal auditors' trade union to the extra duties",
        "Written agreements on non-interference and on confidentiality",
        "The audit committee's written agreement that the external audit fee will fall",
        "A legal opinion that the internal auditors are fully independent of Penhale plc"
      ],
      answer: 1,
      wrong: { 0: "No trade union agreement is needed.", 2: "Fees are not a condition of direct assistance.", 3: "Internal auditors are employees and cannot be independent of Penhale." },
      why: "ISA 610 requires written agreement from an authorised representative that the internal auditors may follow the external auditor's instructions without intervention, and from the internal auditors that they will keep matters confidential.",
      rev: ['solve', 'fact']
    },
    // d6c: service organisations
    {
      id: "d6c-01", o: "d6c", type: "mc", marks: 2, diff: 1,
      stem: "A service auditor's type 2 report covers:",
      options: [
        "the description and the design of controls at one specified date",
        "the user entity's financial statements for the year",
        "the description, design and operation of controls over a period",
        "the service organisation's own financial statements"
      ],
      answer: 2,
      wrong: { 0: "This describes a type 1 report.", 1: "The user auditor reports on the user entity's statements.", 3: "A type 2 report is about controls, not financial statements." },
      why: "A type 2 report adds the service auditor's tests of whether controls operated effectively throughout a specified period, which is what the user auditor needs to rely on them.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6c-02", o: "d6c", type: "match", marks: 2, diff: 2,
      stem: "Which type of service auditor's report does each feature describe?",
      rows: [
        "Reports on controls at a single date",
        "Includes tests of how controls operated over a period",
        "Can support the user auditor's reliance on controls"
      ],
      cols: ["Type 1", "Type 2"],
      answer: [0, 1, 1],
      why: "A type 1 report covers the description and design of controls at a date. Only a type 2 report tests their operation over a period, so only it can support the user auditor's reliance on them.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6c-03", o: "d6c", type: "mr", marks: 2, diff: 2,
      stem: "Lowfield Ltd outsources its payroll to Cashpay Bureau. Which TWO are ways the auditor of Lowfield may gain an understanding of Cashpay's controls?",
      options: [
        "Obtain a type 1 or type 2 report from Cashpay's auditor",
        "Accept the statement of Lowfield's directors that Cashpay is reliable",
        "Visit Cashpay, with Lowfield's agreement, and perform procedures",
        "Ask other customers of Cashpay about its service",
        "Ignore payroll because Cashpay processes it"
      ],
      answer: [0, 2],
      wrong: { 1: "Directors' assurances are not evidence of controls.", 3: "Other customers' views are informal and unreliable.", 4: "Payroll is Lowfield's expense and must be audited." },
      why: "ISA 402 allows the user auditor to obtain a type 1 or type 2 report, contact or visit the service organisation through the client, or use another auditor to perform procedures there.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6c-04", o: "d6c", type: "mc", marks: 2, diff: 2,
      stem: "Saskia, auditor of Brightwater Ltd, wants to rely on the controls at Brightwater's payroll bureau to reduce her substantive testing. Which evidence does she need?",
      options: [
        "A type 2 report covering Brightwater's year",
        "A type 1 report on the bureau's controls",
        "The bureau's audited financial statements",
        "A copy of the contract between Brightwater and the bureau"
      ],
      answer: 0,
      wrong: { 1: "A type 1 report does not test whether controls operated.", 2: "The bureau's financial statements say nothing about its controls.", 3: "The contract sets out duties, not whether controls worked." },
      why: "Relying on controls needs evidence that they operated effectively during the period. A type 2 report tests operating effectiveness over a period, which should match Brightwater's year.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6c-05", o: "d6c", type: "mc", marks: 2, diff: 2,
      stem: "Before using a service auditor's report, the user auditor should be satisfied about the service auditor's ________.\nWhich words correctly complete this sentence?",
      options: [
        "fee level and location",
        "relationship with the user auditor's firm",
        "number of other clients",
        "professional competence and independence"
      ],
      answer: 3,
      wrong: { 0: "Fees and location do not show the report is reliable.", 1: "A relationship with the user auditor is not the test.", 2: "The size of its client base is not the test." },
      why: "ISA 402 requires the user auditor to be satisfied about the service auditor's professional competence and independence from the service organisation, and that the report is adequate for its purpose.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6c-06", o: "d6c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. A type 1 report on its own is evidence that controls operated throughout the client's year.\n2. The user auditor should check whether the period of a type 2 report matches the client's year.\nWhich statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: type 1 covers design at a date.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct." },
      why: "A type 1 report tests nothing about operation over time. A type 2 report does, but only for its own period, so any gap between that period and the client's year needs other evidence.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6c-07", o: "d6c", type: "mc", marks: 2, diff: 2,
      stem: "Each month, Cobham Ltd compares the payroll report from its bureau with its HR records of joiners and leavers. How might the auditor of Cobham use this?",
      options: [
        "Test this control at Cobham as evidence over the bureau's processing",
        "Treat the bureau as audited because Cobham checks it",
        "Ignore it, because only the bureau's controls matter",
        "Use it to replace all substantive work on wages and salaries for the year"
      ],
      answer: 0,
      wrong: { 1: "The bureau is not audited by Cobham's checks.", 2: "The user entity's own controls are relevant under ISA 402.", 3: "Some substantive work on a material cost is always needed." },
      why: "ISA 402 asks the auditor to understand the user entity's controls over the service. If Cobham's review is effective, testing it can give evidence over the bureau's processing.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6c-08", o: "d6c", type: "mr", marks: 2, diff: 2,
      stem: "When obtaining an understanding of a service organisation used by a client, which TWO matters does ISA 402 expect the user auditor to consider?",
      options: [
        "The nature and significance of the services to the client",
        "The service organisation's profit margin",
        "The nature and materiality of the transactions it processes",
        "The location of the service organisation's head office",
        "The service organisation's dividend policy"
      ],
      answer: [0, 2],
      wrong: { 1: "Profitability does not affect the client's figures.", 3: "Location is not a factor ISA 402 names.", 4: "Dividends are irrelevant to the client's audit." },
      why: "The user auditor needs to know what the service is, how much it matters to the client's internal control, and what transactions it handles and how material they are.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6c-09", o: "d6c", type: "mc", marks: 2, diff: 3,
      stem: "Harbury Ltd has a 31 December year end. Its bureau's type 2 report covers 1 January to 30 September. What should the auditor of Harbury do?",
      options: [
        "Rely on the report for the whole year",
        "Reject the report because it is incomplete",
        "Ask the bureau to change Harbury's year end to match",
        "Obtain other evidence for October to December"
      ],
      answer: 3,
      wrong: { 0: "The report gives no evidence for the last three months.", 1: "The report is still useful for nine months.", 2: "The client's year end is not changed for the audit." },
      why: "The type 2 report gives evidence for its own period only. For the gap, the auditor can ask about changes in controls, test Harbury's own controls, or do more substantive work.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6c-10", o: "d6c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a substantive procedure on wages processed by a payroll bureau?",
      options: [
        "A proof in total using staff numbers and average pay",
        "Agreeing the bureau's payroll totals to the general ledger",
        "Obtaining a type 2 report on the bureau's controls",
        "Agreeing net pay totals to the bank statements"
      ],
      answer: 2,
      wrong: { 0: "A proof in total is a substantive analytical procedure.", 1: "Agreeing totals to the ledger is a test of detail.", 3: "Agreeing payments to the bank is a test of detail." },
      why: "A type 2 report is evidence about the operation of controls, used in assessing control risk. The other three test the wages figures directly, so they are substantive procedures.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6c-11", o: "d6c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about service organisations true or false?",
      rows: [
        "The user auditor reports on the service organisation's controls",
        "Outsourcing may limit the auditor's access to records",
        "The client's directors stay responsible for the outsourced figures",
        "The service auditor reports on the user entity's financial statements"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "The service auditor reports on the service organisation's controls and the user auditor on the client's statements. Outsourcing can restrict access to records, but the client's directors remain responsible for its financial statements.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6c-12", o: "d6c", type: "mc", marks: 2, diff: 2,
      stem: "ISA 402 requires the user auditor to ask the client's management whether the service organisation has reported which of the following?",
      options: [
        "Fraud, non-compliance or uncorrected misstatements",
        "Any change in its fees for the coming financial year",
        "The names of its other clients",
        "Its plans to open new offices"
      ],
      answer: 0,
      wrong: { 1: "Fee changes do not affect the client's figures.", 2: "Other clients' names are confidential and irrelevant.", 3: "Expansion plans do not affect the client's figures." },
      why: "Fraud, non-compliance with laws and uncorrected misstatements at the service organisation could affect the client's financial statements, so the auditor must ask about them and consider their effect.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6c-13", o: "d6c", type: "mc", marks: 2, diff: 1,
      stem: "The auditor who audits and reports on the financial statements of a client that uses a service organisation is the ________.\nWhich words correctly complete this sentence?",
      options: ["user auditor", "service auditor", "internal auditor", "component auditor"],
      answer: 0,
      wrong: { 1: "The service auditor reports on the service organisation's controls.", 2: "Internal auditors are the client's employees.", 3: "A component auditor audits part of a group." },
      why: "In ISA 402, the client is the user entity and its auditor the user auditor; the service auditor reports on controls at the service organisation.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6c-14", o: "d6c", type: "mc", marks: 2, diff: 3,
      stem: "A type 2 report on Duxford Ltd's payroll bureau lists exceptions: leavers stayed on the payroll for up to two months. How should the auditor of Duxford respond?",
      options: [
        "Ignore it because the exceptions are at the bureau",
        "Rely on the bureau's controls as planned",
        "Ask the bureau's auditor to reissue the report without the exceptions",
        "Increase substantive testing of payroll, such as leavers' final pay"
      ],
      answer: 3,
      wrong: { 0: "Exceptions at the bureau affect Duxford's payroll.", 1: "The exceptions show the control did not operate effectively.", 2: "The report must reflect what was found." },
      why: "Exceptions show the leavers control did not operate effectively, so payments to people who had left may be overstated. The auditor reassesses control risk and does more substantive work.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6c-15", o: "d6c", type: "mc", marks: 2, diff: 2,
      stem: "Which risk is most directly created when Ashby Ltd moves its bookkeeping to an outside provider?",
      options: [
        "The auditor may have less direct access to records and controls",
        "Ashby's directors are no longer responsible for the accounts it keeps",
        "The audit must be carried out by the provider's auditor",
        "Ashby no longer needs an external audit"
      ],
      answer: 0,
      wrong: { 1: "Directors remain responsible for the financial statements.", 2: "Ashby's own auditor still audits Ashby.", 3: "Outsourcing does not change the audit requirement." },
      why: "With records and controls held by a third party, the auditor may find it harder to obtain evidence directly, which is why ISA 402 requires an understanding of the provider and its controls.",
      rev: ['solve', 'fact']
    },
    // d6d: referring to others in the auditor's report
    {
      id: "d6d-01", o: "d6d", type: "mc", marks: 2, diff: 1,
      stem: "The auditor of Garth Ltd used an auditor's expert and gives an unmodified opinion. No law requires any reference. What should the report say about the expert?",
      options: [
        "Name the expert and the work done",
        "State that the expert shares responsibility",
        "Refer to the expert in an Other Matter paragraph",
        "Make no reference to the expert"
      ],
      answer: 3,
      wrong: { 0: "Naming the expert is not permitted in this case.", 1: "Responsibility is never shared.", 2: "An Other Matter paragraph is not used to mention experts." },
      why: "An unmodified auditor's report does not refer to an auditor's expert unless law or regulation requires it, as a reference could suggest that responsibility for the opinion is shared.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6d-02", o: "d6d", type: "mc", marks: 2, diff: 2,
      stem: "Local law requires the auditor of Inchcape Ltd to name the actuary it used. What else must the report say?",
      options: [
        "That the actuary is responsible for the pension figures in the accounts",
        "That the opinion is qualified as a result",
        "That the directors approved the actuary",
        "That the reference does not reduce the auditor's responsibility"
      ],
      answer: 3,
      wrong: { 0: "The auditor has sole responsibility for the opinion.", 1: "A required reference does not modify the opinion.", 2: "Directors' approval is not relevant to the report." },
      why: "Where law or regulation requires a reference to an auditor's expert, the report must state that the reference does not reduce the auditor's responsibility for the opinion.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6d-03", o: "d6d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. The auditor may refer to an auditor's expert in a modified report if it helps users understand the modification.\n2. Any such reference must state that it does not reduce the auditor's responsibility.\nWhich statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct.", 1: "Statement 1 is also correct.", 3: "Both reflect ISA 620." },
      why: "ISA 620 allows a reference where it is relevant to understanding a modification, and then requires the report to say the reference does not reduce the auditor's responsibility.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6d-04", o: "d6d", type: "mc", marks: 2, diff: 2,
      stem: "The auditor of Merrow plc used much of the internal audit function's work on controls. How should this appear in the auditor's report?",
      options: [
        "It should not be mentioned",
        "In a separate paragraph thanking internal audit",
        "In the opinion paragraph, as shared work",
        "In an Emphasis of Matter paragraph"
      ],
      answer: 0,
      wrong: { 1: "Reports do not thank or credit internal audit.", 2: "The opinion is the external auditor's alone.", 3: "Emphasis of Matter draws attention to matters in the financial statements, not to audit methods." },
      why: "The external auditor has sole responsibility for the opinion and it is not reduced by using internal audit's work, so the report does not mention that work.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6d-05", o: "d6d", type: "mc", marks: 2, diff: 2,
      stem: "Why does an unmodified auditor's report normally not refer to the work of an auditor's expert?",
      options: [
        "Experts ask for their work to remain confidential",
        "The ISAs forbid the use of experts on most audits",
        "A reference could suggest responsibility for the opinion is shared",
        "The client's directors decide what the auditor's report should include"
      ],
      answer: 2,
      wrong: { 0: "Confidentiality is not the reason given by the ISAs.", 1: "ISA 620 permits experts.", 3: "The auditor alone decides the report's content." },
      why: "Users might read a reference as dividing responsibility or as a hint that the opinion is less certain, so ISA 620 permits one only when law requires it or it explains a modification.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6d-06", o: "d6d", type: "match", marks: 2, diff: 2,
      stem: "Is the auditor allowed to refer to the other party's work in each situation?",
      rows: [
        "An unmodified report, where law requires the expert to be named",
        "An unmodified report, where the client asks for its valuer to be thanked",
        "A qualified opinion where the expert's work explains the modification",
        "An unmodified report, to show internal audit tested controls"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "A reference is allowed where law requires it or where it helps explain a modified opinion, always stating responsibility is not reduced. A client's wish is not enough, and internal audit's work is not mentioned.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6d-07", o: "d6d", type: "mc", marks: 2, diff: 2,
      stem: "The auditor of Calder Ltd relied on a type 2 report from the auditor of Calder's payroll bureau. The opinion is unmodified and no law requires a reference. What should the report say?",
      options: [
        "Name the service auditor and the type 2 report",
        "Make no reference to the service auditor",
        "State that payroll was audited by another firm",
        "Exclude payroll from the scope of the opinion"
      ],
      answer: 1,
      wrong: { 0: "Naming the service auditor is not permitted here.", 2: "This would wrongly suggest shared responsibility.", 3: "Payroll is within the scope of the audit." },
      why: "ISA 402 does not allow an unmodified report to refer to the service auditor's work unless law or regulation requires it; the user auditor is solely responsible.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6d-08", o: "d6d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about referring to the work of others in the auditor's report are correct?",
      options: [
        "A reference may be made where law or regulation requires it",
        "A reference transfers part of the responsibility to the expert",
        "Any reference must say it does not reduce the auditor's responsibility",
        "An unmodified report must name every expert used",
        "A service auditor must always be named"
      ],
      answer: [0, 2],
      wrong: { 1: "Responsibility is never transferred.", 3: "Experts are not named in an unmodified report unless required.", 4: "A service auditor is mentioned only if law requires or a modification calls for it." },
      why: "References are exceptions, allowed where required by law or relevant to a modification, and they must state that the auditor's responsibility is not reduced.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6d-09", o: "d6d", type: "mc", marks: 2, diff: 3,
      stem: "Hexley Ltd's payroll is run by a bureau. The service auditor's type 2 report states that the bureau's controls over leavers did not operate for most of the year, and the auditor of Hexley, unable to obtain enough other evidence, qualifies the opinion on wages and salaries. Which statement about referring to the service auditor's report is correct?",
      options: [
        "It may be referred to if this helps users understand the qualification",
        "It must be referred to, because it is the source of the modification",
        "It may not be referred to, because the opinion is modified",
        "It may be referred to only if Hexley's directors agree"
      ],
      answer: 0,
      wrong: { 1: "ISA 402 permits a reference that helps explain a modification; it does not require one.", 2: "A modified opinion is exactly the case in which a reference may be made.", 3: "The content of the auditor's report is the auditor's decision, not the directors'." },
      why: "ISA 402 allows the user auditor to refer to the service auditor's work where this is relevant to understanding a modified opinion. The report then states that the reference does not reduce the user auditor's responsibility.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6d-10", o: "d6d", type: "mc", marks: 2, diff: 2,
      stem: "The auditor of Ormsby Ltd qualifies the opinion because the inventory figure differs materially from the valuation by its auditor's expert, and names the expert to explain the qualification. In which section of the auditor's report is the reference most likely to appear?",
      options: ["Key Audit Matters", "Basis for Qualified Opinion", "Other Information", "Report on Other Legal and Regulatory Requirements"],
      answer: 1,
      wrong: { 0: "Key audit matters are reported for listed entities, and a matter giving rise to a modification is not described there.", 2: "Other information is the rest of the annual report, which the auditor reads but does not audit.", 3: "That section covers duties set by local law, not the reason for the modification." },
      why: "The Basis for Qualified Opinion section describes the matter that gives rise to the modification, so a reference that helps users understand it belongs there, together with the statement that it does not reduce the auditor's responsibility.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6d-11", o: "d6d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT permitted in an unmodified auditor's report where no law requires a reference?",
      options: [
        "Stating the auditor's responsibilities for the audit of the statements",
        "Describing key audit matters, for a listed company",
        "Referring to the expert who valued the investment properties",
        "Stating the opinion on the financial statements"
      ],
      answer: 2,
      wrong: { 0: "The auditor's responsibilities are a required section.", 1: "Key audit matters are required for listed entities.", 3: "The opinion is the report's core." },
      why: "Without a legal requirement, an unmodified report does not refer to an auditor's expert. The other items are normal parts of the auditor's report.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6d-12", o: "d6d", type: "mc", marks: 2, diff: 2,
      stem: "After Inglis Ltd's report was issued, its auditor's expert was found to have made an error in valuing inventory. Who is responsible to shareholders for the audit opinion?",
      options: [
        "The expert alone, for the inventory figure",
        "The expert and the auditor jointly",
        "The client's directors alone",
        "The auditor, who alone is responsible"
      ],
      answer: 3,
      wrong: { 0: "Using an expert does not pass responsibility to the expert.", 1: "Responsibility is not shared.", 2: "Directors are responsible for the statements, but the opinion is the auditor's." },
      why: "The auditor has sole responsibility for the opinion expressed, and using an expert does not reduce it. The auditor may have its own claim against the expert, but that does not change its duty.",
      rev: ['solve', 'fact']
    },
    {
      id: "d6b-16", o: "d6b", type: "mc", marks: 2, diff: 2,
      stem: "The external auditor of Brantwood plc plans to use internal audit's tests of payroll controls and reduce its own testing. If internal audit's work turns out to be poor, which component of audit risk increases?",
      options: ["Inherent risk", "Control risk", "Detection risk", "Engagement risk"],
      answer: 2,
      wrong: { 0: "Inherent risk belongs to the balance itself and does not change with how the auditor tests it.", 1: "Control risk depends on Brantwood's controls, not on the quality of the testing.", 3: "Engagement risk is the audit firm's risk of loss or damage from the engagement, not a component of audit risk." },
      why: "Detection risk is the risk that the auditor's procedures fail to find a material misstatement. Relying on weak internal audit work makes the evidence behind the auditor's conclusions less effective.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-d6-01", area: "d", o: ["d6a", "d6b", "d6c", "d6d"],
      scenario: "Fernhill Distribution plc has a 31 March year end. It owns specialised cold-storage warehouses carried at fair value, and for the first time this year the audit firm plans to engage Rowan Teague, an external surveyor, to value them. Rowan's firm also manages two of Fernhill's warehouses for a fee. Fernhill's internal audit team, which reports to the audit committee and is staffed by qualified accountants, has tested controls over goods inwards at all depots. Fernhill outsources its payroll to Paycrest Ltd, whose auditor has issued a type 1 report on Paycrest's controls at 31 December. The finance director has asked that the auditor's report thank internal audit and name Rowan Teague, to show investors that the audit was thorough.",
      items: [
        {
          id: "mtq-d6-01-1", type: "mc", marks: 2, diff: 2,
          stem: "Which matter is the main threat to relying on Rowan Teague's valuation?",
          options: [
            "Rowan is engaged by the audit firm, not by Fernhill",
            "This is the first year Rowan has been used on the Fernhill audit",
            "Rowan's firm earns fees from managing Fernhill warehouses",
            "Rowan's field is surveying, not accounting"
          ],
          answer: 2,
          wrong: { 0: "Being engaged by the auditor is what makes Rowan an auditor's expert.", 1: "A first engagement is not in itself a threat.", 3: "Expertise outside accounting is the point of using an expert." },
          why: "A business relationship with the client, here fees for managing warehouses, threatens the expert's objectivity. ISA 620 requires the auditor to evaluate objectivity and consider another expert.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d6-01-2", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO procedures should the auditor carry out on the valuation once it is received?",
          options: [
            "Evaluate the reasonableness of Rowan's significant assumptions",
            "Accept the valuation because Rowan is professionally qualified",
            "Check the floor areas Rowan used against Fernhill's property records",
            "Ask Fernhill's finance director to approve the valuation",
            "Agree the valuation fee to Rowan's invoice"
          ],
          answer: [0, 2],
          wrong: { 1: "Qualification does not remove the need to evaluate the work.", 3: "The finance director's approval is not evidence of reasonableness.", 4: "The fee says nothing about the valuation." },
          why: "ISA 620 requires the auditor to evaluate the expert's assumptions and methods and the relevance, completeness and accuracy of source data such as floor areas.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d6-01-3", type: "match", marks: 2, diff: 2,
          stem: "Does each fact support the external auditor using internal audit's goods inwards work?",
          rows: [
            "Internal audit reports to the audit committee",
            "Its staff are qualified accountants",
            "Its work on depots was routine testing of controls",
            "Its conclusions will be accepted without reperformance"
          ],
          cols: ["Yes", "No"],
          answer: [0, 0, 0, 1],
          why: "The reporting line supports objectivity, qualifications show competence, and routine controls testing involves little judgement. ISA 610, however, requires the auditor to evaluate the work and reperform some of it.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d6-01-4", type: "mc", marks: 2, diff: 3,
          stem: "What does the Paycrest type 1 report give the auditor?",
          options: [
            "Evidence that payroll controls operated all year",
            "An understanding of the design of controls at 31 December",
            "Evidence that payroll costs are not misstated",
            "Grounds to rely on Paycrest's controls for the whole of the year"
          ],
          answer: 1,
          wrong: { 0: "A type 1 report does not test operation over a period.", 2: "The report is about controls, not the payroll figures.", 3: "Reliance needs a type 2 report covering the year." },
          why: "A type 1 report covers the description and design of controls at a date. It helps understanding, but reliance on controls needs a type 2 report, or other tests, covering Fernhill's year.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d6-01-5", type: "mc", marks: 2, diff: 2,
          stem: "Assuming the opinion is unmodified and no law requires it, how should the auditor respond to the finance director's request?",
          options: [
            "Name Rowan but not internal audit",
            "Thank internal audit but not name Rowan",
            "Name both, adding that responsibility is shared",
            "Mention neither in the auditor's report"
          ],
          answer: 3,
          wrong: { 0: "An unmodified report does not name an auditor's expert unless law requires it.", 1: "Internal audit's work is not mentioned in the report.", 2: "Responsibility is never shared." },
          why: "An unmodified report refers to neither the auditor's expert nor internal audit: the auditor alone is responsible for the opinion, and mentioning others could suggest otherwise.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-d6-02", area: "d", o: ["d6a", "d6b", "d6d"],
      scenario: "You are the audit senior at Quarry & Fell, planning the final audit of Glenholme Leisure plc, a listed company running 40 gyms, for the year ended 31 December 20X6. Revenue is $74m, almost all of it membership fees collected by direct debit, and materiality is $1.2m. This is the second year your firm has audited Glenholme. You have learned:\n(1) Glenholme has an internal audit department of six staff, headed by Priya Banerjee, a qualified accountant, which reports to the audit committee. This year it tested controls over membership income at 25 gyms and found few exceptions. The audit manager proposes to use this work and reduce the external team's tests of controls at those gyms.\n(2) Internal audit's staff also prepared, for the finance director, the year-end impairment review of the gyms, which relies on forecasts of membership numbers.\n(3) Glenholme's properties, with a carrying amount of $86m, were revalued at the year end by Hartwell Surveyors, a firm engaged and paid a fixed fee by Glenholme.\n(4) Glenholme has a defined benefit pension scheme. No one in the audit team has actuarial skills, so Quarry & Fell will engage an independent actuary, Lomax Actuarial, to evaluate the pension liability.",
      items: [
        {
          id: "mtq-d6-02-1", type: "mc", marks: 2, diff: 2,
          stem: "Consider these statements about fact (1).\n1. Internal audit reporting to the audit committee supports its objectivity.\n2. If the external auditor relies on internal audit's work and that work is poor, detection risk increases.\n3. Once ISA 610's conditions are met, the external auditor need not reperform any of internal audit's work.\nWhich of the statements are correct?",
          options: ["1 only", "1 and 2 only", "2 and 3 only", "1, 2 and 3"],
          answer: 1,
          wrong: { 0: "Statement 2 is also correct: weak work relied on makes the auditor's own procedures less likely to find misstatements.", 2: "Statement 3 is wrong, and statement 1 is correct.", 3: "Statement 3 is wrong: the external auditor must reperform some of the work it plans to use." },
          why: "Reporting to the audit committee protects internal audit's independence from management. Relying on poor work raises detection risk, and ISA 610 requires the external auditor to reperform some of the work it uses.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d6-02-2", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO procedures should the external auditor perform before using internal audit's tests of membership income controls?",
          options: ["Ask Priya Banerjee to confirm in writing that the work was adequate", "Review internal audit's working papers for planning, supervision and review, and check the conclusions fit the evidence", "Extend the reliance to the impairment review internal audit prepared", "Reperform a sample of the tests internal audit carried out at the 25 gyms"],
          answer: [1, 3],
          wrong: { 0: "A statement from the head of internal audit is not evidence that the work is adequate; the auditor evaluates it.", 2: "The impairment review is a significant judgement prepared for management, not work the auditor can rely on." },
          why: "ISA 610 requires the external auditor to evaluate whether the work used was properly planned, performed, supervised, reviewed and documented, with conclusions that fit the evidence, and to reperform some of it.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d6-02-3", type: "mc", marks: 2, diff: 3,
          stem: "What is the main issue with internal audit's work on the impairment review in fact (2)?",
          options: ["None, as Priya Banerjee reviewed the work", "None, as internal audit reports to the audit committee", "The review must be described in the auditor's report", "It is a significant judgement prepared for management, so the external auditor must do its own work"],
          answer: 3,
          wrong: { 0: "Review by the head of internal audit does not make management's judgement the auditor's evidence.", 1: "Reporting lines help objectivity in general, but internal audit prepared this work itself, for the finance director.", 2: "The auditor's report does not describe the client's impairment review." },
          why: "Using internal audit's work is limited where significant judgement is needed, and internal audit prepared this review for management, so it is management's estimate. The external auditor audits it as it would any estimate.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d6-02-4", type: "mc", marks: 2, diff: 1,
          stem: "Hartwell Surveyors is a management's expert. Before using its valuation as evidence, the auditor must evaluate Hartwell's ________.\nWhich words correctly complete this sentence?",
          options: ["fee, location and other clients", "registration with the national audit regulator", "competence, capabilities and objectivity", "insurance cover and number of staff"],
          answer: 2,
          wrong: { 0: "A fixed fee is relevant only as part of objectivity; location and other clients are not the test.", 1: "Surveyors are not audit firms; the test is their own expertise and independence.", 3: "These do not show whether the valuation can be relied on." },
          why: "ISA 500 requires the auditor to evaluate a management's expert's competence, capabilities and objectivity, understand its work, and evaluate that work as evidence for the relevant assertion.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d6-02-5", type: "mc", marks: 2, diff: 2,
          stem: "Lomax Actuarial's work supports the pension liability and the auditor's opinion is unmodified. What may the auditor's report say about Lomax?",
          options: ["It must name Lomax, as an auditor's expert was used", "It may name Lomax, sharing responsibility for the pension figure", "It must not refer to Lomax's work", "It must include Lomax's report as an appendix"],
          answer: 2,
          wrong: { 0: "Using an expert is no reason to mention it; the auditor keeps sole responsibility.", 1: "The auditor cannot share responsibility for its opinion with an expert.", 3: "The expert's report is part of the audit file, not of the auditor's report." },
          why: "Under ISA 620 an unmodified report does not refer to the auditor's expert, as that could suggest shared responsibility. A reference is made only if relevant to explaining a modified opinion, and then it does not reduce the auditor's responsibility.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
