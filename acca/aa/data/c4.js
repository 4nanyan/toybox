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
        { h: "Warning signs", t: "Signs of a significant deficiency include **fraud by senior management**, a **misstatement the auditor found that the controls missed**, and **deficiencies reported before but not fixed**." },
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
        { h: "The exam's three columns", t: "The exam's table is **control deficiency, control recommendation, test of control**. Explain the **implication inside the deficiency column**; the test of control gives evidence that the **recommended** control works." },
        { h: "Who, and how it is found", t: "Name **who** acts and **what record** shows the problem: 'the credit controller reviews the aged receivables listing monthly'. Do not just write the **converse** of the deficiency, or stop a movement the business needs." }
      ],
      visual: {
        kind: "compare", title: "One point, three parts",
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
          "Recommendation: the shop manager counts the takings with the cashier each evening, agrees them to the till total, and both sign the record.",
          "Deficiency 2: takings are banked weekly.",
          "Implication and recommendation: cash on site is at risk of theft; bank daily and keep cash in a safe until banked.",
          "In the exam's three columns, deficiency 1 reads: deficiency (with its implication) / the manager counts with the cashier and both sign the record / inspect a sample of daily cash records for both signatures."
        ],
        answer: "Each point names the weakness, its effect and a control a five-person shop can actually run; an internal audit team would not be practical."
      },
      traps: [
        { wrong: "'Controls should be improved' is a recommendation.", right: "A recommendation says who does what, so that it can be put in place." },
        { wrong: "The implication is the deficiency in other words.", right: "The implication is the consequence: a misstatement, a loss or a breach." },
        { wrong: "The best recommendation is the strongest possible control.", right: "It must be practical for the client and cost no more than the risk." },
        { wrong: "Any recommendation for the same system will do.", right: "It must deal with the specific deficiency described." },
        { wrong: "The converse of the deficiency is a recommendation.", right: "'Overtime should be approved' earns little; say who approves it, on what document, before payment." },
        { wrong: "Ban the risky activity.", right: "If the scenario says the movement is needed (such as stock transfers between shops), control it rather than stop it." }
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
  questions: [
    {
      id: "c4a-01", o: "c4a", type: "mc", marks: 2, diff: 1,
      stem: "Under ISA 265, how must the auditor communicate significant deficiencies in internal control?",
      options: [
        "Orally to the finance director at the end of the audit",
        "In writing to those charged with governance, on a timely basis",
        "In a paragraph of the auditor's report to the shareholders",
        "Only if management asks for a report on its internal controls"
      ],
      answer: 1,
      wrong: { 0: "Significant deficiencies must be reported in writing, and to those charged with governance.", 2: "The auditor's report gives an opinion on the financial statements; it does not list control deficiencies.", 3: "The duty to report significant deficiencies applies whether or not management asks." },
      why: "ISA 265 requires the auditor to communicate significant deficiencies identified during the audit in writing to those charged with governance on a timely basis.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4a-02", o: "c4a", type: "mc", marks: 2, diff: 1,
      stem: "A deficiency, or a group of deficiencies, that in the auditor's professional judgement is important enough to deserve the attention of those charged with governance is ________.\nWhich words correctly complete this sentence?",
      options: ["a material misstatement", "a key audit matter", "a significant deficiency", "a material uncertainty"],
      answer: 2,
      wrong: { 0: "A material misstatement is an error in the financial statements, not a weakness in a control.", 1: "Key audit matters are reported in the auditor's report of listed entities; they are not control deficiencies.", 3: "A material uncertainty relates to going concern." },
      why: "ISA 265 defines a significant deficiency by its importance: one the auditor judges worth the attention of those charged with governance.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4a-03", o: "c4a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following must the auditor's written communication of significant deficiencies contain?",
      options: [
        "A description of each deficiency and an explanation of its possible effects",
        "An opinion on whether the company's internal control is effective",
        "A statement that the matters reported are limited to those the audit found",
        "A list of every misstatement the audit found, corrected or not",
        "The names of the staff whose work showed the deficiencies"
      ],
      answer: [0, 2],
      wrong: { 1: "The audit gives no opinion on the effectiveness of internal control, and the letter says so.", 3: "Misstatements are dealt with under ISA 450, not in the deficiency letter.", 4: "The letter is about controls, not about blaming individuals." },
      why: "The letter describes each significant deficiency and its potential effects, and explains that the audit's purpose was an opinion on the financial statements, so the matters reported are only those found.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4a-04", o: "c4a", type: "mc", marks: 2, diff: 2,
      stem: "The auditor of Merrowdale Co finds a deficiency that is not significant but is important enough to deserve management's attention. What should it do?",
      options: [
        "Report it in writing to the members at the annual general meeting",
        "Ignore it, as only significant deficiencies are reported",
        "Tell management at the right level, in writing or orally",
        "Modify the audit opinion to draw attention to it"
      ],
      answer: 2,
      wrong: { 0: "Deficiencies are reported to the client's management and governance, not to the members.", 1: "ISA 265 also requires other deficiencies of sufficient importance to be communicated to management.", 3: "Control deficiencies alone never modify the opinion." },
      why: "Other deficiencies that merit management's attention are communicated to management at the right level; this may be in writing or, where suitable, orally and documented.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4a-05", o: "c4a", type: "match", marks: 2, diff: 2,
      stem: "Is each of the following a factor the auditor weighs in judging whether a deficiency is significant?",
      rows: [
        "How likely it is to lead to a material misstatement",
        "The amounts exposed to the deficiency",
        "The size of the audit fee",
        "How easily the assets involved could be stolen"
      ],
      cols: ["Yes", "No"],
      answer: [0, 0, 1, 0],
      why: "Likelihood of material misstatement, the amounts exposed and how open the assets are to fraud all bear on significance. The audit fee has nothing to do with it.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4a-06", o: "c4a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about reporting control deficiencies.\n1 The auditor is required to search for every control deficiency in the client's systems.\n2 Deficiencies found at the interim audit can be reported before the final audit, so that management can act sooner.\nWhich statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: the audit is not designed to find every deficiency.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: timely reporting often follows the interim visit." },
      why: "The auditor reports the deficiencies it finds while gaining an understanding and testing controls; it does not search for all of them. Reporting after the interim visit lets weaknesses be fixed earlier.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4a-07", o: "c4a", type: "mc", marks: 2, diff: 3,
      stem: "The auditor of Stannerby Co, with materiality of $400,000, finds a $640,000 overstatement of revenue that the company's controls did not prevent, or detect and correct. Management has agreed to correct it. How should the auditor treat the control failure under ISA 265?",
      options: [
        "As an indicator that there may be a significant deficiency in the controls over revenue",
        "As proof that no controls over revenue were ever put in place",
        "As no longer relevant, because management will correct the misstatement",
        "As a matter for ISA 450 only, as it concerns a misstatement"
      ],
      answer: 0,
      wrong: { 1: "A misstatement shows that controls did not work; it does not prove that none existed.", 2: "Correcting the figure does not remove the weakness that let it through.", 3: "ISA 450 deals with the misstatement itself; the control failure behind it is weighed under ISA 265." },
      why: "ISA 265 lists, among the indicators of significant deficiencies, a misstatement found by the auditor that the entity's controls did not prevent, or detect and correct. The auditor judges whether it is significant and, if so, reports it in writing.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-08", o: "c4a", type: "mc", marks: 2, diff: 1,
      stem: "When must the written communication of significant deficiencies be made?",
      options: [
        "Only after the auditor's report has been signed",
        "Within one week of the deficiency being found",
        "Only at the shareholders' annual general meeting",
        "On a timely basis, which may be during the audit"
      ],
      answer: 3,
      wrong: { 0: "Waiting until after signing could delay action; the standard asks for timely communication.", 1: "ISA 265 sets no fixed number of days.", 2: "The report goes to the client's governance, not to the AGM." },
      why: "ISA 265 requires timely communication; this is often after the interim audit and at the end of the audit, and an urgent matter may be raised at once.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4a-09", o: "c4a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a purpose of the auditor's report on control deficiencies?",
      options: [
        "To give management the chance to fix weaknesses",
        "To tell those charged with governance of significant deficiencies",
        "To assure shareholders that the controls are working well",
        "To record that the deficiencies were communicated"
      ],
      answer: 2,
      wrong: { 0: "Helping management put weaknesses right is a main purpose.", 1: "Informing those charged with governance is what ISA 265 requires.", 3: "The letter is evidence that the communication was made." },
      why: "The report goes to the client, not the shareholders, and it gives no assurance on internal control: it lists the deficiencies the audit happened to find.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4a-10", o: "c4a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO are benefits of including management's responses in the report on deficiencies?",
      options: [
        "It shows whether management accepts each point and when it will act",
        "It removes the deficiency from the auditor's working papers",
        "It means the auditor need not consider that area next year",
        "It helps the auditor follow up the points at the next audit",
        "It makes the report a public document"
      ],
      answer: [0, 3],
      wrong: { 1: "Working papers still record the deficiency and its effect on the audit.", 2: "The auditor still assesses the area next year and checks the response was carried out.", 4: "The report stays private to the client." },
      why: "Management's response records agreement and a timetable for action, which the auditor can then follow up at the next audit.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4a-11", o: "c4a", type: "mc", marks: 2, diff: 2,
      stem: "Why do audit firms usually state that their report on deficiencies is for the use of management and those charged with governance only?",
      options: [
        "To meet a rule that the report is filed with the regulator",
        "To make the report a substitute for the auditor's report",
        "To reduce the auditor's liability if third parties rely on it",
        "To stop management from acting on the recommendations it contains"
      ],
      answer: 2,
      wrong: { 0: "The report is not filed with a regulator.", 1: "The report on deficiencies never replaces the auditor's report.", 3: "The firm wants management to act; the note only limits who may rely on it." },
      why: "The report is prepared for the client; making clear it is not for third parties, and that the firm accepts no responsibility to them, limits the firm's exposure.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4a-12", o: "c4a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about deficiencies in internal control true or false?",
      rows: [
        "A deficiency exists when a control needed to prevent or detect a misstatement is missing",
        "A deficiency exists only once a misstatement has actually occurred",
        "Significant deficiencies must be communicated in writing",
        "Only those charged with governance, never management, receive these communications"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "A missing or ineffective control is a deficiency whether or not an error has happened. Significant ones are reported in writing, and management is told as well as those charged with governance.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4a-13", o: "c4a", type: "mc", marks: 2, diff: 3,
      stem: "Last year the auditor of Hessilwood Co reported in writing that bank reconciliations were not reviewed. This year nothing has changed. What should the auditor do?",
      options: [
        "Nothing, as the point was reported last year",
        "Report it again, perhaps referring to last year's report",
        "Resign, as management has ignored the recommendation",
        "Modify this year's audit opinion because of the repeated deficiency"
      ],
      answer: 1,
      wrong: { 0: "A significant deficiency still present is reported again in the current year.", 2: "Not acting on a recommendation is not, by itself, a reason to resign.", 3: "The opinion is about the financial statements, not the controls." },
      why: "A significant deficiency that remains is communicated again in the current year's written communication; the auditor may repeat or refer to the earlier description.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4a-14", o: "c4a", type: "mc", marks: 2, diff: 2,
      stem: "The auditor of Brimwater Co has reported several significant deficiencies, but has found no material misstatement and has enough evidence. What opinion should it give?",
      options: [
        "A qualified opinion, because of the deficiencies",
        "An adverse opinion, if the deficiencies are pervasive",
        "A disclaimer of opinion, as the controls cannot be relied on",
        "An unmodified opinion"
      ],
      answer: 3,
      wrong: { 0: "Deficiencies alone are not a reason to qualify.", 1: "An adverse opinion is for material and pervasive misstatement of the financial statements.", 2: "A disclaimer needs an inability to obtain evidence; here there is enough evidence from other work." },
      why: "The opinion is modified only if the financial statements are materially misstated or enough evidence cannot be obtained. Weak controls usually mean more substantive work, not a modified opinion.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4a-15", o: "c4a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is a deficiency in internal control as ISA 265 describes it?",
      options: [
        "A control that works but costs more than the business would like",
        "A control that was never put in place, although one was needed",
        "A control that management plans to automate next year",
        "A control performed by a junior member of staff"
      ],
      answer: 1,
      wrong: { 0: "Cost alone does not make a working control deficient.", 2: "A plan to automate a working control is not a deficiency.", 3: "Seniority does not matter if the control works." },
      why: "A deficiency exists when a control cannot prevent, or detect and correct, misstatements on time, or when a needed control is missing altogether.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4b-01", o: "c4b", type: "mc", marks: 2, diff: 1,
      stem: "At Ambrell Co, goods are sent to new customers without any credit check. Which is the best recommendation?",
      options: [
        "The sales team should be more careful about new customers",
        "New customers should pay in cash for every order until they have traded for a year",
        "The credit controller should approve each new customer after a credit check",
        "The auditor should confirm all new customers' balances"
      ],
      answer: 2,
      wrong: { 0: "'Be more careful' is not a control that can be put in place or tested.", 1: "Refusing credit to everyone would lose business; credit checks are the practical answer.", 3: "A confirmation is an audit procedure, not a control for the company." },
      why: "A good recommendation is specific and practical: an independent credit controller checks and approves new customers, with a limit, before orders are accepted.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4b-02", o: "c4b", type: "mc", marks: 2, diff: 2,
      stem: "At Ketterby Co, purchase invoices are posted and paid without being matched with goods received notes. What is the best statement of the implication?",
      options: [
        "Goods received notes are not matched with invoices",
        "Goods never received may be paid for, overstating purchases",
        "The audit will take longer to complete",
        "The finance team should match every invoice to a goods received note"
      ],
      answer: 1,
      wrong: { 0: "This only restates the deficiency.", 2: "The implication concerns the business and its financial statements, not the auditor's time.", 3: "This is the recommendation, not the implication." },
      why: "The implication is the consequence: without a match, invoices for goods not received, or not received in full, can be paid and recorded as purchases.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4b-03", o: "c4b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO are features of a good recommendation in a report on control deficiencies?",
      options: [
        "It says who should do what, and when",
        "It is worded in general terms so it applies to any client",
        "Its cost is in proportion to the risk it reduces",
        "It always involves buying new software",
        "It always involves hiring more staff"
      ],
      answer: [0, 2],
      wrong: { 1: "General wording, such as 'improve controls', cannot be acted on.", 3: "New software is only sometimes the right answer.", 4: "More staff is often impractical, especially for a small client." },
      why: "Recommendations should be specific, naming who does what and when, and practical: they should cost no more than the risk they address.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4b-04", o: "c4b", type: "match", marks: 2, diff: 1,
      stem: "For a point in a report to management, match each sentence to the column it belongs in.",
      rows: [
        "Goods may be sold to customers who cannot pay, increasing irrecoverable debts",
        "Only the credit controller should change limits, with a monthly change report reviewed",
        "The sales ledger clerk can change customer credit limits"
      ],
      cols: ["Deficiency", "Implication", "Recommendation"],
      answer: [1, 2, 0],
      why: "The deficiency states what is wrong (the clerk can change limits); the implication its effect (sales to bad payers); the recommendation the fix (limits changed only by the credit controller, with review).",
      rev: ["solve", "fact"]
    },
    {
      id: "c4b-05", o: "c4b", type: "mc", marks: 2, diff: 2,
      stem: "Tollvane Florists Co has three office staff. The owner-manager signs all cheques. Which recommendation would be LEAST practical for its report?",
      options: [
        "The owner should review the bank reconciliation each month",
        "Two staff should open the post together",
        "An internal audit department should be set up to test controls",
        "Supplier invoices should be checked to delivery notes before payment"
      ],
      answer: 2,
      wrong: { 0: "An owner's monthly review is cheap and effective in a small business.", 1: "Two of three staff opening the post is achievable.", 3: "Checking invoices to delivery notes needs no extra staff." },
      why: "Recommendations must suit the client's size. An internal audit department would cost far more than the risk in a three-person office, so it is impractical.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4b-06", o: "c4b", type: "mc", marks: 2, diff: 1,
      stem: "At Lisvarra Bakeries Co, the monthly bank reconciliation is prepared but never reviewed. What is the implication?",
      options: [
        "The bank will charge higher fees",
        "Errors or fraud in the cash book may not be found promptly",
        "The reconciliation will take longer to prepare",
        "The auditor cannot obtain a bank confirmation"
      ],
      answer: 1,
      wrong: { 0: "Bank fees are not affected by internal reviews.", 2: "Review does not affect preparation time.", 3: "A bank confirmation can still be obtained." },
      why: "Without review, mistakes or a manipulated reconciliation hiding missing cash may go unnoticed, so cash could be misstated or lost.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4b-07", o: "c4b", type: "mc", marks: 2, diff: 1,
      stem: "Consider these statements about writing up control deficiencies.\n1 An implication should explain how the weakness could affect the business or the financial statements.\n2 A recommendation should restate the deficiency in different words.\nWhich statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: a recommendation proposes a control that fixes the weakness.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: the implication is the consequence of the weakness." },
      why: "The implication explains the effect of the weakness; the recommendation gives a specific control that would remove its cause, not a rewording of it.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4b-08", o: "c4b", type: "mc", marks: 2, diff: 1,
      stem: "At Fernhallow Co, the petty cash tin is left unlocked on a desk during the day. What is the best recommendation?",
      options: [
        "Petty cash should be abolished and all costs paid by the finance director personally",
        "Staff should be reminded not to take money from the tin",
        "Keep the tin locked in a safe, with one named custodian holding the key",
        "The auditor should count petty cash every month"
      ],
      answer: 2,
      wrong: { 0: "Abolishing petty cash this way is impractical for small office costs.", 1: "A reminder is not a control.", 3: "The auditor's counts are not a client control." },
      why: "Locked storage with one responsible custodian protects the cash and makes it clear who is accountable for any shortfall.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4b-09", o: "c4b", type: "mc", marks: 2, diff: 2,
      stem: "Which is the best-written description of a deficiency for a report to management?",
      options: [
        "Payroll controls are weak and should be improved",
        "Overtime hours are paid without a supervisor's authorisation",
        "There may be problems in the payroll area",
        "Staff in payroll are not careful enough with their work"
      ],
      answer: 1,
      wrong: { 0: "This is vague: it does not say what is wrong.", 2: "This is vague and does not identify a weakness.", 3: "This blames people rather than describing a control weakness." },
      why: "A good deficiency is specific and factual, saying exactly which control is missing or not working, so the implication and recommendation can follow from it.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4b-10", o: "c4b", type: "mr", marks: 2, diff: 2,
      stem: "Cragmere Co never checks that the non-current assets in its register physically exist. Which TWO are implications of this deficiency?",
      options: [
        "Assets in the register may no longer exist, so assets are overstated",
        "Revenue may be understated",
        "Thefts or losses of equipment may go unnoticed",
        "Payables may be overstated",
        "Share capital may be misstated"
      ],
      answer: [0, 2],
      wrong: { 1: "Revenue is not affected by a lack of asset checks.", 3: "Payables are not affected by asset verification.", 4: "Share capital is not affected." },
      why: "Without physical checks, assets that have been scrapped, lost or stolen stay in the register, overstating assets and depreciation, and losses are never found.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4b-11", o: "c4b", type: "mc", marks: 2, diff: 2,
      stem: "At Orrinsford Co, the payroll clerk can add new employees to the payroll without any other approval. What is the main implication?",
      options: [
        "Tax deductions will be paid to the tax authority late",
        "Fictitious employees could be added and paid",
        "Employees will be paid at the wrong rates",
        "Overtime will not be recorded"
      ],
      answer: 1,
      wrong: { 0: "Late tax payment is a different weakness.", 2: "Wrong rates relate to control over rate changes.", 3: "Recording overtime relates to timekeeping." },
      why: "If one person can set up employees and process pay, a made-up employee can be added and paid into an account the clerk controls.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4b-12", o: "c4b", type: "match", marks: 2, diff: 2,
      stem: "Match each deficiency to the recommendation that best addresses it.",
      rows: [
        "Credit notes are issued by sales staff without approval",
        "Supplier bank details can be changed by any finance clerk",
        "Inventory counts are done by the storekeepers"
      ],
      cols: ["Counts by staff independent of the stores", "Changes approved by a senior manager and a change report reviewed", "Credit notes authorised by the sales manager and numbered"],
      answer: [2, 1, 0],
      why: "Each recommendation deals with the cause: authorised, numbered credit notes; approved bank detail changes with a reviewed report; and counts by staff who do not look after the stock.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4b-13", o: "c4b", type: "mc", marks: 2, diff: 2,
      stem: "Before recommending a new control, the auditor should consider whether ________.\nWhich words correctly complete this sentence?",
      options: [
        "the client's competitors use the same control",
        "the benefit of the control justifies its cost",
        "the control would reduce the audit fee",
        "the control is required by the ISAs"
      ],
      answer: 1,
      wrong: { 0: "What competitors do does not decide whether a control suits this client.", 2: "The recommendation is for the client's benefit, not the fee.", 3: "ISAs set rules for auditors, not the controls a client must have." },
      why: "A practical recommendation weighs the cost of the control against the risk it reduces, so that the client will actually put it in place.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4b-14", o: "c4b", type: "mc", marks: 2, diff: 2,
      stem: "Welsby Outdoor Co's website accepts orders without checking whether the goods are in stock. Which is the best statement of the implication?",
      options: [
        "Orders that cannot be met may be accepted, losing customers",
        "The website does not check stock levels before accepting orders",
        "The website should be linked to the inventory system in real time",
        "Inventory will be overstated at the year end"
      ],
      answer: 0,
      wrong: { 1: "This restates the deficiency.", 2: "This is the recommendation.", 3: "Accepting orders does not change the inventory recorded." },
      why: "Implications may be for the business as well as the financial statements: accepting orders that cannot be filled damages customer goodwill and future sales.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4b-15", o: "c4b", type: "mc", marks: 2, diff: 2,
      stem: "At Penmorrow Co, sales staff issue credit notes without authorisation. Which of the following is NOT a sound recommendation?",
      options: [
        "Credit notes should be authorised by the sales manager",
        "Credit notes should be numbered and the sequence reviewed",
        "Credit notes should be matched to records of goods returned",
        "Credit notes should no longer be issued to any customer"
      ],
      answer: 3,
      wrong: { 0: "Authorisation by a manager directly addresses the weakness.", 1: "Numbering and reviewing the sequence shows all credit notes are accounted for.", 2: "Matching to returns shows each credit note is genuine." },
      why: "Refusing all credit notes is impractical: genuine returns and errors need them. The weakness is fixed by authorising, numbering and supporting each one.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4c-01", o: "c4c", type: "mc", marks: 2, diff: 1,
      stem: "Under ISA 260, who are those charged with governance?",
      options: [
        "The finance staff who prepare the financial statements each year",
        "The shareholders who appoint the auditor",
        "Those who oversee the entity's strategy and accountability",
        "The regulator that inspects the audit firm"
      ],
      answer: 2,
      wrong: { 0: "Those who prepare the statements are management or staff; governance oversees them.", 1: "Shareholders own the company but do not oversee it day to day.", 3: "A regulator is outside the entity." },
      why: "Those charged with governance oversee strategic direction and accountability, including the financial reporting process: usually the board or its audit committee.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4c-02", o: "c4c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following must the auditor communicate to those charged with governance under ISA 260?",
      options: [
        "The auditor's responsibilities in relation to the audit of the financial statements",
        "The exact items it will select for testing",
        "Significant findings from the audit",
        "Its opinion on the competence of each director",
        "The fees it charges its other clients"
      ],
      answer: [0, 2],
      wrong: { 1: "Detail of the items to be tested would make procedures predictable and less effective.", 3: "The auditor does not report on the competence of directors.", 4: "Other clients' fees are confidential and irrelevant." },
      why: "ISA 260 requires communication of the auditor's responsibilities, an overview of planned scope and timing, significant findings and, for listed entities, independence.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4c-03", o: "c4c", type: "mc", marks: 2, diff: 1,
      stem: "What is the main aim of the communication required by ISA 260?",
      options: [
        "To replace the auditor's report with a private letter",
        "To pass some of the auditor's responsibilities to the board of directors",
        "A good two-way exchange with those charged with governance",
        "To agree the audit fee each year"
      ],
      answer: 2,
      wrong: { 0: "The communication supplements the auditor's report; it never replaces it.", 1: "The audit does not shift responsibilities; each party keeps its own.", 3: "Fees are agreed in the engagement process, not the aim of ISA 260." },
      why: "ISA 260 seeks a two-way exchange: the auditor shares its approach and findings, and those charged with governance share knowledge that helps the audit and their oversight.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4c-04", o: "c4c", type: "match", marks: 2, diff: 2,
      stem: "Would the auditor communicate each matter to those charged with governance?",
      rows: [
        "Significant difficulties met during the audit",
        "The written representations it is requesting",
        "Uncorrected misstatements and their effect",
        "Its fee negotiations with other clients"
      ],
      cols: ["Yes", "No"],
      answer: [0, 0, 0, 1],
      why: "Significant difficulties and requested representations are significant findings under ISA 260, and ISA 450 requires uncorrected misstatements to be communicated. Other clients' affairs are confidential.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4c-05", o: "c4c", type: "mc", marks: 2, diff: 2,
      stem: "For a listed entity, what must the auditor communicate about independence?",
      options: [
        "Nothing, as independence is already covered by the firm's own internal procedures",
        "Only the total audit fee",
        "A list of every partner of the firm",
        "That it has met independence rules, with relationships and safeguards"
      ],
      answer: 3,
      wrong: { 0: "ISA 260 requires an independence statement for listed entities.", 1: "Fees are part of it, but the statement covers compliance, relationships and safeguards.", 2: "A list of partners is not what the standard asks for." },
      why: "For listed entities the auditor confirms that the team and firm have complied with relevant ethical requirements on independence, and sets out relationships that may bear on it and the safeguards applied.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4c-06", o: "c4c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about communication with those charged with governance.\n1 Communicating with those charged with governance relieves management of its responsibility for the financial statements.\n2 Significant findings must be in writing when the auditor judges that oral communication would not be adequate.\nWhich statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: management keeps its responsibilities.", 2: "Statement 1 is wrong, so both cannot be right.", 3: "Statement 2 correctly describes the form of communication." },
      why: "The audit and its communications do not relieve management or those charged with governance of their responsibilities. Significant findings go in writing where talking about them would not be enough.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4c-07", o: "c4c", type: "mc", marks: 2, diff: 2,
      stem: "During the audit of Thornavel Co, the managing director refused for a month to let the auditor see the board minutes. How should the auditor treat this under ISA 260?",
      options: [
        "As a significant difficulty for those charged with governance",
        "As a private matter between the auditor and the managing director",
        "As an independence threat to disclose in the auditor's report",
        "As a matter for the shareholders' meeting only"
      ],
      answer: 0,
      wrong: { 1: "A serious restriction must go to those charged with governance.", 2: "It is a restriction on the audit, not an independence threat.", 3: "It is raised with those charged with governance first." },
      why: "Significant difficulties, such as delays by management or refusal of information, are significant findings that the auditor communicates to those charged with governance.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4c-08", o: "c4c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following would the auditor NOT give those charged with governance as part of ISA 260 communication?",
      options: [
        "An overview of the planned scope and timing of the audit",
        "Its views on significant accounting estimates",
        "A promise that the audit will detect any fraud",
        "The matters that will affect the form of its report"
      ],
      answer: 2,
      wrong: { 0: "An overview of scope and timing is required.", 1: "Views on accounting estimates are significant findings.", 3: "Circumstances affecting the report are significant findings." },
      why: "An audit gives reasonable, not absolute, assurance, so no auditor can promise to detect all fraud; the other matters are required communications.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4c-09", o: "c4c", type: "mc", marks: 2, diff: 2,
      stem: "The auditor's view on the client's choice of accounting policies, its estimates and its disclosures is communicated to those charged with governance as part of ________.\nWhich words correctly complete this sentence?",
      options: [
        "the planned scope and timing",
        "the terms of the engagement",
        "significant findings from the audit",
        "the statement on independence"
      ],
      answer: 2,
      wrong: { 0: "Scope and timing describe the plan, not views on accounting practice.", 1: "The terms of engagement are agreed before the audit starts.", 3: "Independence is a separate matter." },
      why: "The auditor's views on significant qualitative aspects of accounting practices, including policies, estimates and disclosures, are among the significant findings ISA 260 requires.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4c-10", o: "c4c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO are reasons why the auditor tells those charged with governance about the planned scope and timing of the audit?",
      options: [
        "It helps them understand the audit and discuss risks with the auditor",
        "It allows them to choose the auditor's opinion",
        "It lets them point the auditor to areas they think need more attention",
        "It lets management prepare for the exact tests to be done",
        "It replaces the need for an engagement letter"
      ],
      answer: [0, 2],
      wrong: { 1: "The opinion is the auditor's alone.", 3: "Detailed tests are kept from management so they stay unpredictable.", 4: "The engagement letter is still needed." },
      why: "Sharing an overview of scope and timing helps those charged with governance understand the audit and its risks, and invites them to share matters the auditor should consider.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4c-11", o: "c4c", type: "mc", marks: 2, diff: 1,
      stem: "When should the auditor communicate planning matters to those charged with governance?",
      options: [
        "After the auditor's report has been signed",
        "Only when asked by the shareholders",
        "Early in the engagement, in time for them to act on it",
        "At the next audit"
      ],
      answer: 2,
      wrong: { 0: "Planning matters after the report would be useless.", 1: "The duty does not depend on a request from shareholders.", 3: "Waiting a year would not be timely." },
      why: "ISA 260 requires timely communication: planning matters early in the engagement, and other matters, such as significant difficulties, as soon as practicable.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4c-12", o: "c4c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about ISA 260 true or false?",
      rows: [
        "Matters discussed orally with those charged with governance should be documented",
        "The auditor must give them every detail of its planned procedures",
        "In a listed company the audit committee is usually where audit matters are discussed",
        "Communication with them only flows from the auditor"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Oral communications are documented, and in listed companies the audit committee usually acts for the board. Detailed procedures are not shared, and the communication is meant to be two-way.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4c-13", o: "c4c", type: "mc", marks: 2, diff: 3,
      stem: "Hamish Corrie owns and runs Corrie Signs Co; he is its only director and manages everything. The auditor discussed its significant findings with him as manager. What else does ISA 260 require?",
      options: [
        "The same matters must be repeated to him in writing as director",
        "Nothing more, as he holds both roles",
        "The matters must be sent to the shareholders' meeting",
        "An audit committee must be appointed to receive them"
      ],
      answer: 1,
      wrong: { 0: "Where all those charged with governance manage the entity, matters need not be communicated again to the same person.", 2: "The members' meeting is not the route for these matters.", 3: "A small company need not have an audit committee." },
      why: "When everyone charged with governance is also involved in managing the entity, matters already communicated to them as management need not be communicated again in their governance role.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4c-14", o: "c4c", type: "mc", marks: 2, diff: 3,
      stem: "The auditor of Grisvanne Co finds that the board does not reply to its questions or respond to its findings. What should the auditor do?",
      options: [
        "Ignore it, as replies are optional",
        "Report the board to the police",
        "Hand the audit over to another firm at once, without telling anyone at the client",
        "Weigh the effect on its evidence, and perhaps modify the opinion or withdraw"
      ],
      answer: 3,
      wrong: { 0: "Inadequate two-way communication must be evaluated and acted on.", 1: "Not replying is not a crime to report.", 2: "Leaving needs proper steps, and would not be done without telling the client." },
      why: "If the two-way communication is not adequate, the auditor evaluates its effect on the risk assessment and its ability to obtain evidence, and may modify the opinion, take legal advice or withdraw.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4c-15", o: "c4c", type: "mc", marks: 2, diff: 1,
      stem: "The audit partner tells the audit committee of Abbotmerrin Co about a significant matter at a meeting. What should be documented?",
      options: [
        "Nothing, as the matter was dealt with orally",
        "Only the time the meeting started",
        "What was said, when and to whom",
        "The private opinions of each committee member"
      ],
      answer: 2,
      wrong: { 0: "Oral communications must still be documented.", 1: "The time alone does not show what was communicated.", 3: "The record covers the communication, not private views." },
      why: "ISA 260 requires matters communicated orally to be included in the audit documentation, recording when and to whom they were communicated.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: [
    {
      id: "mtq-c4-01", area: "c", o: ["c4a", "c4b", "c4c"],
      scenario: "Calderwyn Co, a listed company, runs a chain of fitness clubs. Its auditor, Hartwell Noone & Co, has just finished the interim audit for the year ending 31 December 20X6, and has set materiality at $1.1 million. The audit team found the following. (1) Club managers can refund membership fees without approval; refunds so far this year total $2.4 million. (2) The finance director, Simone Achterberg, has three times overridden the purchase approval limits to pay a supplier owned by her brother. (3) Club staff sometimes forget to sign the daily cash sheet; cash takings are small, as almost all members pay by card. The chair of the audit committee, Martin Oyelaran, has asked when and how the committee will hear about the findings.",
      items: [
        {
          id: "mtq-c4-01-1", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO of the findings are most likely to be significant deficiencies?",
          options: [
            "Refunds made by club managers without approval",
            "The unsigned daily cash sheets",
            "The finance director overriding approval limits to pay her brother's company",
            "The chair asking when the committee will hear the findings",
            "Members paying mostly by card"
          ],
          answer: [0, 2],
          wrong: { 1: "Cash takings are small, so the unsigned sheets are unlikely to lead to a material misstatement.", 3: "The chair's question is not a control deficiency.", 4: "Card payments are not a weakness; they reduce cash risk." },
          why: "Unapproved refunds already exceed materiality, and override by a director to benefit a related party points to fraud risk and a weak control environment; both merit the audit committee's attention.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c4-01-2", type: "mc", marks: 2, diff: 2,
          stem: "To whom should Hartwell Noone & Co report the finance director's override?",
          options: [
            "To Simone Achterberg, so that she can explain it to the board",
            "To the audit committee directly",
            "To the club managers",
            "To the shareholders at the annual general meeting"
          ],
          answer: 1,
          wrong: { 0: "Reporting through the person involved would be inappropriate when her conduct is in question.", 2: "Club managers are not the right level and have no authority over the director.", 3: "Deficiencies are reported to the client's governance, not to shareholders." },
          why: "Communicating to management may be inappropriate when management's integrity is in doubt, so the matter goes straight to those charged with governance, the audit committee.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c4-01-3", type: "mc", marks: 2, diff: 1,
          stem: "What is the best answer to Martin Oyelaran's question about significant deficiencies?",
          options: [
            "Orally at the end of the audit, after the report is signed",
            "In the auditor's report, under a separate heading",
            "Only if the deficiencies lead to a modified opinion",
            "In writing and in good time, perhaps now"
          ],
          answer: 3,
          wrong: { 0: "Significant deficiencies must be in writing and timely.", 1: "The auditor's report does not set out control deficiencies.", 2: "They are reported whatever the opinion." },
          why: "ISA 265 requires significant deficiencies to be reported in writing to those charged with governance on a timely basis; reporting after the interim audit lets the company act sooner.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c4-01-4", type: "match", marks: 2, diff: 1,
          stem: "For the refunds point in the report, match each sentence to its column.",
          rows: [
            "Refunds should be approved by the area manager and checked against cancelled memberships",
            "Club managers can refund membership fees without approval",
            "Refunds could be made in error or to friends, overstating refunds and losing cash"
          ],
          cols: ["Deficiency", "Implication", "Recommendation"],
          answer: [2, 0, 1],
          why: "The deficiency states the weakness (no approval), the implication its effect (invalid refunds and lost cash) and the recommendation a practical control (approval checked to cancellations).",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c4-01-5", type: "mc", marks: 2, diff: 2,
          stem: "As Calderwyn Co is listed, which further matter must the auditor communicate to the audit committee in writing under ISA 260?",
          options: [
            "A statement on independence, relationships and safeguards",
            "Details of the samples it will select for testing at the final audit",
            "A guarantee that no other fraud has occurred",
            "The salaries of the audit team"
          ],
          answer: 0,
          wrong: { 1: "Detailed samples would make tests predictable and are not shared.", 2: "An audit gives reasonable assurance and cannot guarantee that fraud is absent.", 3: "Staff salaries are not a matter for the client." },
          why: "For listed entities ISA 260 requires a written statement that the firm and team have complied with independence requirements, with relationships that bear on independence and the safeguards applied.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ],
  cr: [
    {
      id: "cr-c4-01", area: "c", o: ["c4a", "c4b", "c4c"],
      scenario: "Greymarch Co distributes building materials, such as bricks, timber and roofing sheets, from four depots to builders' merchants and construction firms. Its year ends on 31 October 20X6. You are an audit senior at Pennick Ashdown & Co. The interim audit has just finished, and the audit manager has asked you to prepare the points for the report to management. The team noted the following.\n\nPurchasing. Depot managers order goods by phone from suppliers they choose, without raising a purchase order. When goods arrive, yard staff unload them and sign the supplier's delivery note, but they do not count the goods or record them on a goods received note. The accounts clerk posts supplier invoices to the payables ledger as they arrive, and they are paid when due.\n\nSupplier details. New suppliers and changes to supplier bank details are set up by any of the four accounts clerks when a depot manager asks. In September a clerk changed the bank details of a major supplier after receiving an email that appeared to come from that supplier; $186,000 was paid into the new account before the supplier complained that it had not been paid.\n\nPayments. Supplier payments are made by bank transfer each Friday. The payments clerk prepares the payment list and releases it in the banking system using the finance director's log-in details, which he gave her so that payments are not delayed when he is away.\n\nInventory. Each depot holds about $1.5 million of inventory in yards. The yards are fenced, but the gates stay open during working hours and customers' drivers often load their own vehicles. Inventory is counted only at the year end.\n\nSupplier statements. Statements received from suppliers each month are filed without being reconciled with the payables ledger.\n\nGovernance. Greymarch has just formed an audit committee of three non-executive directors. Its chair, Adaeze Morrow, has asked the audit firm what it will tell the committee about control weaknesses, and what else it will communicate.",
      items: [
        {
          id: "cr-c4-01-1", type: "write", marks: 4, diff: 1,
          stem: "Explain to Adaeze Morrow what a significant deficiency in internal control is, and how, when and to whom the auditor will report significant deficiencies.",
          guide: [
            { p: "A deficiency is a control that cannot prevent, or detect and correct, misstatements on time, or a needed control that is missing.", m: 1 },
            { p: "A significant deficiency is one (or a group) that, in the auditor's professional judgement, is important enough to merit the attention of those charged with governance.", m: 1 },
            { p: "Significance depends on factors such as the likelihood of material misstatement, the amounts exposed and the risk of fraud, as with the $186,000 payment.", m: 1 },
            { p: "Significant deficiencies are reported in writing to those charged with governance, here the audit committee.", m: 1 },
            { p: "They are reported on a timely basis, for example now, after the interim audit, rather than waiting for the end of the audit.", m: 1 },
            { p: "Management at an appropriate level is also told, unless that would be inappropriate; other deficiencies of sufficient importance go to management, in writing or orally.", m: 1 },
            { p: "The letter explains each deficiency and its possible effects, and that the audit aims at an opinion on the financial statements, so it reports only the deficiencies the audit found.", m: 1 }
          ],
          model: "A deficiency in internal control exists when a control is designed, put in place or operated in a way that means it cannot prevent, or detect and correct, misstatements on a timely basis, or when a control that is needed is missing. A significant deficiency is a deficiency, or a combination of deficiencies, that in the auditor's professional judgement is important enough to merit the attention of those charged with governance. In judging this, the auditor considers how likely the weakness is to lead to a material misstatement, the amounts exposed and the risk of fraud; the weakness that allowed $186,000 to be paid to a fraudster is an obvious example. Under ISA 265 the auditor must report significant deficiencies in writing to those charged with governance, which at Greymarch is the audit committee, on a timely basis, so we will report now, after the interim audit, rather than at the end. Management will also be told, and less serious deficiencies will be raised with management. The letter will describe each deficiency and its possible effects, and explain that our audit is designed to give an opinion on the financial statements, so it reports only the deficiencies we found.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-c4-01-2", type: "write", marks: 12, diff: 2,
          stem: "For the report to management, identify and explain FOUR deficiencies in Greymarch Co's controls and recommend a control to address each. Use three columns: deficiency, implication and recommendation. (1 mark for each deficiency, 1 for each implication and 1 for each recommendation.)",
          guide: [
            { p: "Deficiency: depot managers order by phone from suppliers they choose, with no purchase order.", m: 1 },
            { p: "Implication: goods may be bought that are not needed, at poor prices or from unsuitable or connected suppliers, and there is nothing to check invoices against.", m: 1 },
            { p: "Recommendation: all purchases on sequentially numbered purchase orders, authorised within limits, from an approved supplier list.", m: 1 },
            { p: "Deficiency: goods received are not counted or recorded on a goods received note.", m: 1 },
            { p: "Implication: short or faulty deliveries are not found, so Greymarch pays for goods it did not receive; and liabilities for goods received may be left out at the year end.", m: 1 },
            { p: "Recommendation: yard staff count and inspect goods on arrival and record them on a numbered GRN; invoices are matched with the order and GRN before posting, and unmatched GRNs are accrued.", m: 1 },
            { p: "Deficiency: any accounts clerk can set up suppliers or change bank details on request, with no check, as the $186,000 fraud showed.", m: 1 },
            { p: "Implication: payments can be diverted to fraudsters or to fictitious suppliers, causing losses such as the $186,000 already lost.", m: 1 },
            { p: "Recommendation: changes to supplier details are made only by one authorised person after phoning the supplier on a number already held; a change report is reviewed by the financial controller.", m: 1 },
            { p: "Deficiency: the payments clerk releases payments using the finance director's log-in, so there is no independent authorisation.", m: 1 },
            { p: "Implication: the clerk can make any payment, including to herself, and the bank's record wrongly shows the director approved it.", m: 1 },
            { p: "Recommendation: the director keeps his log-in private; payments are released by a second authorised person (with a named deputy when he is away) after reviewing the list against approved invoices.", m: 1 },
            { p: "Deficiency: yard gates stay open and customers' drivers load their own vehicles.", m: 1 },
            { p: "Implication: inventory can be taken without being invoiced, so goods are stolen or given away, inventory is overstated and revenue is lost.", m: 1 },
            { p: "Recommendation: control the gate, with goods loaded by yard staff and checked against the dispatch note before a vehicle leaves.", m: 1 },
            { p: "Deficiency: inventory is counted only at the year end.", m: 1 },
            { p: "Implication: losses from the open yards are found only once a year, and the records cannot be relied on for management information during the year.", m: 1 },
            { p: "Recommendation: regular counts during the year on a rota, by staff independent of the depot, with differences investigated.", m: 1 },
            { p: "Deficiency: supplier statements are filed without being reconciled with the payables ledger.", m: 1 },
            { p: "Implication: errors and missing invoices are not found, so payables may be misstated, and the unpaid $186,000 might have been noticed sooner.", m: 1 },
            { p: "Recommendation: statements for all major suppliers are reconciled with the ledger each month, differences investigated and the reconciliation reviewed.", m: 1 },
            { p: "Deficiency: the accounts clerk posts invoices as they arrive, with no approval or matching.", m: 1 },
            { p: "Implication: invoices for goods not ordered or received, or duplicated, are posted and paid, overstating purchases.", m: 1 },
            { p: "Recommendation: each invoice is approved for posting only after a three-way match, and stamped or flagged once paid.", m: 1 }
          ],
          model: "1 Deficiency: any of the four accounts clerks can set up a supplier or change its bank details when a depot manager asks, without checking with the supplier. Implication: payments can be diverted to a fraudster's account, as happened when $186,000 was paid away in September, or to a fictitious supplier. Recommendation: only one authorised person should change supplier details, and only after phoning the supplier on a number already on file to confirm the change; the financial controller should review a weekly report of all changes.\n\n2 Deficiency: the payments clerk prepares the payment list and releases it with the finance director's log-in. Implication: there is no independent authorisation, so the clerk could make any payment, even to herself, and the bank's records would wrongly show the director as approving it. Recommendation: the director should keep his log-in private and change his password now; payments should be released by a second authorised person, with a named deputy when he is away, after checking the list against approved invoices.\n\n3 Deficiency: goods are not counted on arrival or recorded on a goods received note, and invoices are posted without being matched to anything. Implication: Greymarch may pay for goods that were short, faulty or never delivered, overstating purchases and losing cash, and liabilities for goods received may be missed at the year end. Recommendation: yard staff should count and inspect goods and record them on a numbered GRN; the accounts clerk should post an invoice only after matching it with the order and GRN, and unmatched GRNs should be accrued at the month end.\n\n4 Deficiency: the yard gates stay open in working hours and customers' drivers load their own vehicles. Implication: goods can leave without being invoiced, so inventory is lost or overstated and revenue is not collected. Recommendation: the gate should be controlled, with yard staff loading goods and checking each load against the dispatch note before the vehicle leaves.\n\nOther points could be made on the lack of purchase orders (orders should be authorised, numbered and placed with approved suppliers), counting only at the year end (counts on a rota through the year by independent staff) and supplier statements not being reconciled (major suppliers reconciled monthly and reviewed).",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-c4-01-3", type: "write", marks: 4, diff: 2,
          stem: "Apart from control deficiencies, describe FOUR matters the auditor should communicate to Greymarch Co's audit committee under ISA 260.",
          guide: [
            { p: "The auditor's responsibilities: forming and expressing an opinion on the financial statements, which does not relieve management or the committee of their own responsibilities.", m: 1 },
            { p: "An overview of the planned scope and timing of the audit, including the significant risks identified, such as the risk of fraud in supplier payments.", m: 1 },
            { p: "The auditor's views on significant qualitative aspects of accounting practices: policies, estimates (such as inventory valuation) and disclosures.", m: 1 },
            { p: "Significant difficulties met during the audit, such as delays or information not provided.", m: 1 },
            { p: "Significant matters discussed with management, and the written representations the auditor is requesting.", m: 1 },
            { p: "Uncorrected misstatements and their effect, with a request that they be corrected (ISA 450).", m: 1 },
            { p: "Circumstances that affect the form and content of the auditor's report, such as a modification or an emphasis of matter.", m: 1 },
            { p: "Matters of independence: required in writing for listed entities and useful for the committee to know in any case.", m: 1 },
            { p: "Fraud or suspected fraud found, such as the $186,000 payment diversion, and any non-compliance with laws and regulations.", m: 1 }
          ],
          model: "First, the auditor will explain its responsibilities: it forms and expresses an opinion on the financial statements prepared by management, and the audit does not relieve management or the committee of their own responsibilities. Second, it will give an overview of the planned scope and timing of the audit, including the significant risks it has identified, such as the risk of fraud in supplier payments, without detail that would make its tests predictable. Third, it will report significant findings, including its views on Greymarch's accounting policies, estimates such as the valuation of inventory, and disclosures, and any significant difficulties it met, for example if information was provided late. Fourth, it will tell the committee about uncorrected misstatements and ask for them to be corrected, set out the written representations it is requesting, and explain any circumstances that will affect the form of its report, such as a modified opinion.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    },
    {
      id: "cr-c4-02",
      area: "c",
      o: ["c1a", "c2a", "c3b", "c3d", "c4b"],
      scenario: "Marlcombe Co wholesales tools and hardware to builders' merchants from one large warehouse. Its year ends on 31 December 20X7. You are an audit senior at Fenwick Dorey & Co and are preparing for the interim audit. The audit manager intends to rely on the controls over purchases and payables if they are working, and you have recorded the system as follows.\n\nOrdering. Any of the eight warehouse supervisors may raise a purchase order on the system for any amount when they see that stock of a line is low. Orders are not reviewed by anyone else before they are sent to the supplier.\n\nReceiving goods. When goods arrive, a warehouse assistant checks the number of boxes against the supplier's delivery note, signs the note and files it. No goods received note is raised, and the goods are not checked against the purchase order or for damage.\n\nSuppliers. New suppliers are set up on the system by the purchase ledger clerk, Josh Merrin, who also processes invoices and prepares the weekly payment run. Requests from suppliers to change their bank details are received by email and actioned by Josh on the same day.\n\nInvoices. Josh matches each invoice over $1,000 with the purchase order before posting it; invoices under $1,000 are posted without matching. Each day he counts the invoices in the batch he has input and agrees the count with the number of invoices shown by the system, to make sure the amounts have been input correctly.\n\nPayments. Each Friday Josh prepares a list of invoices to be paid, and the finance director, Maria Penn, authorises the bank transfer by signing the list. She does not see the invoices.\n\nPayables. The payables ledger is not reconciled with supplier statements, which are filed when they arrive. The payables ledger control account is reconciled with the ledger each month by Josh.",
      items: [
        {
          id: "cr-c4-02-1",
          type: "write",
          marks: 5,
          diff: 1,
          stem: "(i) Explain why the auditor must obtain an understanding of Marlcombe Co's internal control (2 marks); and (ii) describe THREE methods the auditor could use to document the purchases system, giving one advantage of each (3 marks).",
          guide: [
            { p: "ISA 315 requires an understanding of internal control relevant to the financial statements, to identify and assess the risks of material misstatement (including control risk).", m: 1 },
            { p: "The understanding lets the auditor design further procedures: whether to rely on and test controls or take a substantive approach, and the nature, timing and extent of testing.", m: 1 },
            { p: "It helps the auditor identify deficiencies to report to management and those charged with governance.", m: 1 },
            { p: "Narrative notes: a written description of the system; quick and simple to prepare and easy to update for a small system.", m: 1 },
            { p: "Flowcharts: a diagram of the flow of documents and controls; shows the system at a glance and makes missing controls or poor segregation easy to spot.", m: 1 },
            { p: "Internal control questionnaire (or evaluation questionnaire): standard yes/no questions for each control objective; quick to complete and helps ensure no key control is overlooked.", m: 1 }
          ],
          model: "(i) ISA 315 requires the auditor to understand the parts of Marlcombe's internal control that are relevant to the financial statements so that it can identify and assess the risks of material misstatement, including control risk. That understanding tells the auditor whether it can plan to rely on controls, such as those over purchases, and test them, or must take a mainly substantive approach, and so shapes the nature, timing and extent of its further procedures.\n\n(ii) Narrative notes describe the system in words; they are quick to prepare and easy to update for a simple system like Marlcombe's. A flowchart shows the documents, processes and controls as a diagram; it shows the flow at a glance and makes gaps, such as the lack of a goods received note, easy to see. An internal control questionnaire asks a standard set of yes/no questions about controls for each objective; it is quick to complete and makes sure no key control is overlooked.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-c4-02-2",
          type: "write",
          marks: 15,
          diff: 2,
          stem: "Identify and explain FIVE deficiencies in Marlcombe Co's purchases and payables system, recommend a control to address each, and describe a test of control the auditor would perform to assess whether each recommended control, if put in place, is operating effectively. Set out your answer in three columns: control deficiency, control recommendation and test of control. (1 mark for each.)",
          guide: [
            { p: "Deficiency: supervisors raise orders for any amount with no authorisation, so goods not needed, or at poor prices, may be bought, and orders could be raised for personal use.", m: 1 },
            { p: "Recommendation: set authorisation limits; orders above a set amount (for example $5,000) are approved on the system by the purchasing manager before they are sent.", m: 1 },
            { p: "Test of control: for a sample of orders above the limit, inspect the system record for the purchasing manager's approval before the order date.", m: 1 },
            { p: "Deficiency: goods are checked only against the supplier's delivery note, not the order or for damage, and no GRN is raised, so Marlcombe may accept and pay for wrong or faulty goods, and goods received but not invoiced cannot be identified for accruals.", m: 1 },
            { p: "Recommendation: on arrival the goods are counted and checked to the purchase order and for condition, and recorded on a sequentially numbered GRN signed by the assistant.", m: 1 },
            { p: "Test of control: for a sample of deliveries, inspect the GRN for a signature and agreement to the order; review the GRN sequence for gaps and follow them up.", m: 1 },
            { p: "Deficiency: Josh sets up suppliers and changes bank details from emails, and also processes invoices and payments, so he could create a fictitious supplier and pay it, or fraudsters could redirect payments.", m: 1 },
            { p: "Recommendation: changes to supplier details are authorised by the financial controller, who does not process payments, after confirming bank detail changes by phone to a known contact; a monthly report of changes is reviewed.", m: 1 },
            { p: "Test of control: inspect the system report of master file changes and agree a sample to authorised change forms and evidence of call-backs.", m: 1 },
            { p: "Deficiency: invoices under $1,000 are posted without matching to an order or GRN, so Marlcombe may pay for goods never ordered or received, overstating purchases.", m: 1 },
            { p: "Recommendation: every invoice is matched to its purchase order and GRN (a three-way match, by the system where possible) before posting, with differences investigated.", m: 1 },
            { p: "Test of control: for a sample of posted invoices of all sizes, inspect for evidence of the three-way match, such as the clerk's stamp or the system match record.", m: 1 },
            { p: "Deficiency: the daily invoice count only proves that all invoices were input (completeness), not that the amounts are accurate, so input errors in amounts would not be found.", m: 1 },
            { p: "Recommendation: a batch total of invoice values is prepared before input and agreed to the total posted by the system, with differences investigated and signed off.", m: 1 },
            { p: "Test of control: inspect a sample of batch control sheets for the value total agreed to the system report and a signature.", m: 1 },
            { p: "Deficiency: Maria Penn signs the payment list without seeing the invoices, so payments for invalid or duplicated invoices could be authorised.", m: 1 },
            { p: "Recommendation: the payment list is sent to Maria with the matched invoices and GRNs; she reviews them, and paid invoices are stamped 'paid' to prevent paying twice.", m: 1 },
            { p: "Test of control: for a sample of payment runs, inspect the list for Maria's signature and agree a sample of payments to approved, matched invoices stamped paid.", m: 1 },
            { p: "Deficiency: supplier statements are not reconciled, and Josh reconciles the control account he posts himself, so errors and omissions in payables go unnoticed.", m: 1 },
            { p: "Recommendation: someone independent of Josh, such as the financial controller, reconciles statements for major suppliers each month and reviews and signs the control account reconciliation.", m: 1 },
            { p: "Test of control: inspect a sample of monthly supplier statement reconciliations and control account reconciliations for evidence of independent preparation and review.", m: 1 }
          ],
          model: "1 Deficiency: any supervisor can order goods of any value without approval, so goods that are not needed, or are bought at high prices or for personal use, could be ordered. Recommendation: orders above $5,000 should be approved on the system by the purchasing manager before they are sent. Test of control: for a sample of orders above $5,000, inspect the system for the purchasing manager's approval dated before the order was sent.\n\n2 Deficiency: goods are checked only to the supplier's delivery note, not to the order or for damage, and no goods received note is raised. Marlcombe may accept wrong or faulty goods, and goods received but not yet invoiced cannot be identified, so payables may be understated. Recommendation: the warehouse assistant should count and inspect goods, check them to the purchase order and record them on a sequentially numbered GRN that they sign. Test of control: inspect a sample of GRNs for a signature and agreement to the order, and review the sequence for gaps.\n\n3 Deficiency: Josh sets up suppliers and acts on emailed bank detail changes, as well as processing invoices and payments. He could set up a fictitious supplier and pay it, or a fraudster could redirect payments. Recommendation: supplier changes should be authorised by the financial controller, who does not process payments, after a call to a known contact at the supplier. Test of control: inspect the monthly report of master file changes and agree a sample to authorised forms with evidence of the call-back.\n\n4 Deficiency: invoices under $1,000 are posted without being matched. Marlcombe could pay for goods never ordered or received. Recommendation: all invoices should be matched to an order and GRN before posting. Test of control: inspect a sample of posted invoices, including small ones, for evidence of the three-way match.\n\n5 Deficiency: the daily count of invoices proves only that all invoices were input, not that their amounts were input correctly. Recommendation: Josh should prepare a value total of each batch before input and agree it to the total posted, and a supervisor should sign the batch sheet. Test of control: inspect a sample of batch sheets for the agreed value total and the supervisor's signature.\n\nOther deficiencies: the finance director authorises payments without seeing the invoices, and supplier statements are not reconciled while Josh reconciles his own control account.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
