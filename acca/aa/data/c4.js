// ACCA AA part C4: Reporting control weaknesses. Original content (see acca/tools/FORMAT.md).
(window.ACCA_AA_DATA = window.ACCA_AA_DATA || {}).c4 = {
  lessons: {
    c4a: {
      cap: "Reporting deficiencies",
      tldr: "Significant control deficiencies go in writing to those charged with governance in good time; lesser ones go to management.",
      icon: "flag",
      points: [
        { h: "What a deficiency is", t: "A **deficiency in internal control** exists when a control is designed, put in place or operated so that it cannot prevent, or detect and correct, misstatements in time, or when a **needed control is missing**." },
        { h: "Significant deficiency", t: "A **significant deficiency** is one, or a group of them, that in the auditor's **professional judgement** is important enough to deserve the attention of **those charged with governance** (TCWG)." },
        { h: "Judging significance", t: "Factors include how **likely** it is to lead to a **material misstatement**, the **amounts exposed**, how open the asset is to **fraud**, how **subjective** the area is, and how important the control is." },
        { h: "In writing to TCWG", t: "Under **ISA 265**, significant deficiencies must be reported **in writing** to TCWG on a **timely basis**, often after the interim audit and again at the end, not only when the audit is finished." },
        { h: "To management too", t: "Management at the right level is also told of significant deficiencies, unless that would be **inappropriate** (for example if management may be involved in fraud), and of **other deficiencies** important enough to merit their attention, in writing or orally." },
        { h: "What the letter explains", t: "The written report describes each deficiency and its **possible effects**, and explains that the audit aimed to give an **opinion on the financial statements**, not on the controls, so it reports **only what the audit found**." },
        { h: "Not a public report", t: "The report is for the client: firms usually add a note that it is **for management and TCWG only** and that the firm accepts no responsibility to third parties. Deficiencies alone do **not** change the audit opinion." }
      ],
      visual: {
        kind: "flow", title: "From a weakness to the report",
        steps: [
          { h: "Find", t: "A deficiency found during the audit" },
          { h: "Judge", t: "Is it significant? Likelihood, amounts, fraud risk" },
          { h: "Significant", t: "In writing to TCWG, in good time; management told" },
          { h: "Other", t: "To management, in writing or orally" },
          { h: "Follow up", t: "Management responds; checked next audit" }
        ]
      },
      terms: [
        { t: "Deficiency in internal control", d: "A control that cannot prevent, or detect and correct, misstatements on time, or a needed control that is missing." },
        { t: "Significant deficiency", d: "A deficiency, or group of deficiencies, that the auditor judges important enough for those charged with governance to see." },
        { t: "Those charged with governance", d: "The people who oversee the strategy and accountability of the entity, including its financial reporting, such as the board or audit committee." },
        { t: "Report to management", d: "The auditor's written report of control deficiencies found, their possible effects and recommendations, often called a management letter." }
      ],
      example: {
        scenario: "The auditor of Rookhaven Co finds that anyone in the finance team can change supplier bank details without approval, and that petty cash vouchers are sometimes unsigned. Petty cash totals $300 a month; supplier payments total $40 million a year.",
        steps: [
          "Both are deficiencies: a needed control is missing or not operated.",
          "Bank details: large sums are exposed and the risk of fraud is high, so the auditor judges it significant.",
          "Petty cash: tiny amounts and little risk of material misstatement, so not significant.",
          "Bank details: report in writing to the audit committee promptly, and to the finance director.",
          "Petty cash: report to the finance manager, in the letter or orally."
        ],
        answer: "The bank details weakness goes in writing to those charged with governance; the petty cash point goes to management."
      },
      traps: [
        { wrong: "The auditor must search for every control weakness.", right: "The auditor reports the deficiencies it finds; the audit is not designed to find them all." },
        { wrong: "Significant deficiencies can be mentioned orally.", right: "ISA 265 requires them in writing to those charged with governance." },
        { wrong: "A deficiency needs an actual misstatement first.", right: "A missing or weak control is a deficiency even if no error has yet occurred." },
        { wrong: "Control weaknesses lead to a modified opinion.", right: "The opinion is modified only for a material misstatement or a lack of evidence." }
      ],
      check: {
        q: "How must the auditor report a significant deficiency to those charged with governance?",
        options: ["Orally at the closing meeting", "In writing, on a timely basis", "In the auditor's report"],
        answer: 1,
        why: "ISA 265 requires significant deficiencies to be communicated in writing to those charged with governance on a timely basis."
      }
    },
    c4b: {
      cap: "Writing up a weakness",
      tldr: "Each point in the report states the weakness, what it could lead to, and a practical, specific control to fix it.",
      icon: "book",
      points: [
        { h: "Three parts", t: "Each point has three parts: the **deficiency** (what is wrong), the **implication** (what could go wrong because of it) and the **recommendation** (the control that would fix it)." },
        { h: "Deficiency: be specific", t: "Say exactly what happens, taken from the facts: 'overtime is paid without a supervisor's approval', not 'payroll controls are weak'." },
        { h: "Implication: the effect", t: "Explain the **consequence**: a misstatement in the financial statements (overstated wages), a loss to the business (cash stolen, goods given away), or a breach of law." },
        { h: "Recommendation: practical", t: "Say **who** should do **what** and **when**: 'the credit controller should approve every new customer after a credit check'. It must fit the client's size and cost no more than the risk." },
        { h: "Answers the deficiency", t: "The recommendation must deal with the **cause** of the weakness, not restate it. 'Improve controls' or 'be more careful' earns nothing." },
        { h: "Management's response", t: "The report usually leaves room for **management's response** and a timetable; the auditor follows up next year and reports again any point still not fixed." },
        { h: "The exam's three columns", t: "In the exam, a table of **deficiency, implication, recommendation** keeps each point together and makes sure none of the three parts is left out." }
      ],
      visual: {
        kind: "compare", title: "One point, three columns",
        cols: ["Deficiency", "Implication", "Recommendation"],
        rows: [
          { h: "Credit", cells: ["Sales staff set credit limits", "Bad debts; receivables overstated", "Credit controller sets limits after checks"] },
          { h: "Purchases", cells: ["Invoices posted without GRN match", "Paying for goods never received", "Match invoice to order and GRN"] },
          { h: "Payroll", cells: ["Overtime paid without approval", "Wages overstated; pay for no work", "Supervisor approves overtime before payment"] },
          { h: "Cash", cells: ["Bank reconciliation not reviewed", "Errors and fraud go unnoticed", "Financial controller reviews and signs monthly"] }
        ]
      },
      terms: [
        { t: "Implication", d: "What could go wrong because of a deficiency: a misstatement, a loss to the business or a breach of rules." },
        { t: "Recommendation", d: "A specific, practical control the auditor suggests to deal with a deficiency." },
        { t: "Management response", d: "Management's reply to each point in the report, saying whether it agrees and what it will do by when." }
      ],
      example: {
        scenario: "At Dunmarren Co, a shop with five staff, the till takings are counted each evening by the cashier who worked that day. No one checks the count against the till roll, and takings are banked once a week.",
        steps: [
          "Deficiency 1: the cashier counts their own takings and no one checks the count against the till record.",
          "Implication: a cashier could take cash and record a lower count, so revenue and cash are lost and understated.",
          "Recommendation: the shop manager counts the takings with the cashier each evening, agrees them to the till total and signs the record.",
          "Deficiency 2: takings are banked weekly.",
          "Implication and recommendation: cash on site is at risk of theft; bank daily and keep cash in a safe until banked."
        ],
        answer: "Each point names the weakness, its effect and a control a five-person shop can actually run; an internal audit team would not be practical."
      },
      traps: [
        { wrong: "'Controls should be improved' is a recommendation.", right: "A recommendation says who does what, so that it can be put in place." },
        { wrong: "The implication is the deficiency in other words.", right: "The implication is the consequence: a misstatement, a loss or a breach." },
        { wrong: "The best recommendation is the strongest possible control.", right: "It must be practical for the client and cost no more than the risk." },
        { wrong: "Any recommendation for the same system will do.", right: "It must deal with the specific deficiency described." }
      ],
      check: {
        q: "Which part of a report point explains what could go wrong?",
        options: ["The deficiency", "The implication", "The recommendation"],
        answer: 1,
        why: "The implication sets out the consequence of the weakness, such as a misstatement or a loss to the business."
      }
    },
    c4c: {
      cap: "Talking to governance",
      tldr: "Under ISA 260 the auditor and those charged with governance talk both ways: scope and timing, significant findings and independence.",
      icon: "handshake",
      points: [
        { h: "Who they are", t: "**Those charged with governance** oversee the entity's strategy and accountability, including financial reporting: usually the **board**, and in larger companies its **audit committee**." },
        { h: "Why talk", t: "**ISA 260** wants a **two-way** exchange: the auditor explains the audit and its findings; TCWG help it understand the entity, point to risks and oversee financial reporting." },
        { h: "Responsibilities", t: "The auditor explains that it forms and expresses an **opinion on the financial statements**, and that the audit does **not** relieve management or TCWG of **their** responsibilities." },
        { h: "Scope and timing", t: "An overview of the **planned scope and timing**, including significant risks, without detail that would make procedures predictable and so less effective." },
        { h: "Significant findings", t: "The auditor's views on **accounting policies, estimates and disclosures**; **significant difficulties** met; significant matters discussed with management; **written representations** requested; matters affecting the **auditor's report**." },
        { h: "Independence", t: "For **listed entities**, a statement that the team and firm have met **independence** requirements, with relationships and fees that may bear on it and the **safeguards** applied." },
        { h: "Form and timing", t: "Significant findings in **writing** when talking would not be enough; independence for listed entities in writing. Communication must be **timely**, and oral points are **documented**." },
        { h: "If it does not work", t: "If the two-way communication is **not adequate**, the auditor weighs the effect on its risk assessment and evidence and may modify the opinion, take legal advice or **withdraw**." }
      ],
      visual: {
        kind: "compare", title: "What ISA 260 asks the auditor to tell",
        cols: ["What", "When and how"],
        rows: [
          { h: "Responsibilities", cells: ["Opinion on the financial statements only", "Early; often in the engagement letter"] },
          { h: "Scope and timing", cells: ["Overview and significant risks", "At planning"] },
          { h: "Significant findings", cells: ["Policies, difficulties, representations, report", "In writing if oral not enough"] },
          { h: "Independence", cells: ["Compliance, relationships, safeguards", "Listed entities, in writing"] }
        ]
      },
      terms: [
        { t: "Audit committee", d: "A committee of the board, mainly of independent non-executive directors, that oversees financial reporting, controls and the audit." },
        { t: "Significant findings", d: "The important matters arising from the audit that the auditor must tell those charged with governance about." },
        { t: "Two-way communication", d: "An exchange in which the auditor informs those charged with governance and also gets information and views from them." }
      ],
      example: {
        scenario: "During the audit of Elverith Co, a listed company, the finance director refused for three weeks to provide the workings for the warranty provision, and the auditor disagrees with how long the development costs are being written off over.",
        steps: [
          "Identify who: the audit committee, as those charged with governance of a listed company.",
          "The refusal is a significant difficulty met during the audit: a significant finding.",
          "The view on the amortisation period is a qualitative aspect of accounting estimates: a significant finding.",
          "Form: in writing, as these matters may affect the auditor's report and talking would not be enough.",
          "Also: as a listed company, a written statement on independence."
        ],
        answer: "The auditor tells the audit committee in writing about the difficulty and the estimate, and confirms its independence in writing."
      },
      traps: [
        { wrong: "Everything said to TCWG must be in writing.", right: "Significant findings go in writing when oral is not enough; independence is in writing for listed entities." },
        { wrong: "The auditor gives TCWG its detailed procedures and samples.", right: "Only an overview of scope and timing, so tests do not become predictable." },
        { wrong: "Communication with TCWG only goes one way.", right: "ISA 260 seeks a two-way exchange that also informs the auditor." },
        { wrong: "TCWG are always a separate group from management.", right: "In a small company the same people may manage and govern." }
      ],
      check: {
        q: "In a listed company, who are usually those charged with governance for audit matters?",
        options: ["The audit committee", "The finance team", "The external shareholders"],
        answer: 0,
        why: "In a listed company the board oversees governance, and its audit committee is usually where the auditor communicates audit matters."
      }
    }
  },
