// ACCA AA part C5: Internal audit and external audit. Original content (see acca/tools/FORMAT.md).
(window.ACCA_AA_DATA = window.ACCA_AA_DATA || {}).c5 = {
  lessons: {
    c5a: {
      cap: "Need internal audit?",
      tldr: "Whether to have internal audit is a cost-benefit judgement driven by size, complexity, risk, control problems and governance expectations.",
      icon: "scale",
      points: [
        { h: "Usually not required by law", t: "Most companies are **not legally required** to have internal audit. The directors decide, weighing what it would **cost** against the **assurance and savings** it could bring." },
        { h: "Size and complexity", t: "The **larger** the business, the more **employees**, **sites** and **transactions** it has, the harder it is for directors to watch controls themselves, so the case for internal audit grows." },
        { h: "Systems and change", t: "**Complex** or newly changed **IT systems**, new products, acquisitions and **decentralised** operations raise the risk that controls fail unseen." },
        { h: "Problems already seen", t: "**Unexplained losses**, **frauds**, errors, poor results at branches or known **control deficiencies** are strong signs that independent monitoring is needed." },
        { h: "Governance codes", t: "Corporate governance codes expect a **listed** company's **audit committee** to monitor internal audit or, where there is none, to **review the need for one every year** and explain any decision not to have one." },
        { h: "Regulation and stakeholders", t: "Regulated sectors (banks, insurers, charities) and lenders or investors may expect **strong monitoring**. Internal audit helps the board show it manages **risk** properly." },
        { h: "Alternatives", t: "A small business may get enough assurance from **owner oversight**, the **external auditor's** management letter or a one-off review, so a full function would cost more than it saves." }
      ],
      visual: {
        kind: "scale", title: "Weighing the need",
        left: { h: "Against", t: "Small, simple, owner closely involved, cost exceeds benefit" },
        right: { h: "For", t: "Large, complex, many sites, frauds or losses, listed" },
        marks: [{ at: 15, h: "Sole trader" }, { at: 50, h: "Growing group" }, { at: 90, h: "Listed company" }]
      },
      terms: [
        { t: "Internal audit function", d: "A part of an organisation, or a provider it engages, that gives independent assurance and advice on governance, risk management and internal control." },
        { t: "Cost-benefit analysis", d: "Comparing what an activity costs with the value it brings, to decide whether it is worth doing." },
        { t: "Audit committee", d: "A committee of the board, mainly of independent non-executive directors, that oversees financial reporting, internal control and audit." },
        { t: "Decentralised operation", d: "A business whose decisions and records are spread across many sites or units rather than run from one centre." }
      ],
      example: {
        scenario: "Brinlow Co runs one shop with six staff and the owner works there every day. Its rival Caskvale Co has 80 branches, a new stock system and had a $90,000 till fraud last year.",
        steps: [
          "Brinlow: small, simple and under the owner's daily eye; a function would cost more than it saves.",
          "Caskvale: many sites the directors cannot watch, a new system and a recent fraud.",
          "Caskvale's directors need independent monitoring of controls across branches.",
          "Weigh the cost of a function against losses prevented and assurance gained."
        ],
        answer: "Brinlow does not need internal audit; Caskvale has a strong case for one."
      },
      traps: [
        { wrong: "Every company must have internal audit.", right: "It is usually a choice; codes ask listed companies to review the need yearly." },
        { wrong: "The external auditor makes internal audit unnecessary.", right: "External audit serves shareholders and looks at the financial statements, not day-to-day controls for management." },
        { wrong: "Only fraud justifies internal audit.", right: "Size, complexity, change, regulation and governance all count too." }
      ],
      check: {
        q: "Which feature most strengthens the case for an internal audit function?",
        options: ["A single site run by its owner", "Many branches and a recent fraud", "A small number of simple transactions"],
        answer: 1,
        why: "Spread-out operations and a fraud show that directors cannot watch controls alone, so independent monitoring is worth its cost."
      }
    },
    c5b: {
      cap: "Running it well",
      tldr: "Good internal audit is independent of what it audits, reports to the audit committee, and has full access, skilled staff and a plan.",
      icon: "shield",
      points: [
        { h: "Reporting line", t: "The head of internal audit should report **functionally to the audit committee**, not to the finance director or other managers whose areas are audited. Day-to-day admin may go to a senior executive." },
        { h: "Appointment and pay", t: "The **audit committee** should approve the appointment, removal and pay of the head of internal audit, so managers cannot punish critical findings." },
        { h: "No operational duties", t: "Internal auditors should not run, design or **operate** the controls or systems they review, and should not audit an area they **recently worked in**: that would be reviewing their own work." },
        { h: "Charter and scope", t: "A written **internal audit charter**, approved by the board or audit committee, sets out purpose, authority and responsibility. Internal audit, not the managers audited, decides **scope** within it." },
        { h: "Full access", t: "Auditors need **unrestricted access** to records, assets, staff and the audit committee, and must be free to report findings without changes by management." },
        { h: "Resources and skills", t: "The function needs enough **budget**, staff and the right **skills** (IT, fraud, operations), with training and supervision. Rotation of staff between areas limits **familiarity**." },
        { h: "Risk-based plan", t: "Work follows a **risk-based plan** agreed by the audit committee, covering the riskiest areas most often, with time kept for special requests." },
        { h: "Quality and follow-up", t: "Work is documented, reviewed and measured against **professional standards** (such as the Institute of Internal Auditors' standards). Recommendations are **followed up** until acted on." }
      ],
      visual: {
        kind: "flow", title: "Lines of an independent function",
        steps: [
          { h: "Board", t: "Approves the charter" },
          { h: "Audit committee", t: "Appoints head, agrees plan, receives reports" },
          { h: "Head of internal audit", t: "Sets scope, staffs the work" },
          { h: "Audited areas", t: "Give full access, act on findings" }
        ]
      },
      terms: [
        { t: "Internal audit charter", d: "A formal document approved by the board that sets out internal audit's purpose, authority and responsibility." },
        { t: "Functional reporting", d: "The line through which internal audit reports its findings and is overseen, which should be to the audit committee." },
        { t: "Objectivity", d: "An unbiased attitude that lets auditors judge without letting others or their own interests sway them." },
        { t: "Risk-based audit plan", d: "A plan that directs audit work to the areas with the greatest risk to the organisation." }
      ],
      example: {
        scenario: "At Dunmarrow Co the head of internal audit reports to the finance director, who sets her pay and has asked her team to design the new purchase controls they will later review.",
        steps: [
          "Reporting to the finance director: findings on finance areas may be suppressed.",
          "Pay set by the finance director: an intimidation and self-interest threat.",
          "Designing controls they will review: a self-review threat.",
          "Fix: report to the audit committee, which sets her pay; advise on controls but leave design to management."
        ],
        answer: "Dunmarrow's internal audit lacks independence; the lines and duties should change as above."
      },
      traps: [
        { wrong: "Reporting to the finance director is fine.", right: "The finance director runs areas internal audit reviews; report to the audit committee." },
        { wrong: "Internal auditors should run the controls they know best.", right: "Operating or designing controls creates a self-review threat." },
        { wrong: "Managers audited decide what is looked at.", right: "Internal audit sets scope under its charter and an agreed plan." }
      ],
      check: {
        q: "To whom should the head of internal audit report functionally?",
        options: ["The finance director", "The audit committee", "The external auditor"],
        answer: 1,
        why: "Reporting to the audit committee, mostly independent non-executives, keeps internal audit independent of the managers it reviews."
      }
    },
    c5c: {
      cap: "Internal vs external",
      tldr: "External audit gives shareholders an opinion on the accounts; internal audit helps management improve risk, control and operations.",
      icon: "arrows",
      points: [
        { h: "Why each exists", t: "**External audit** gives an independent **opinion** on whether the financial statements give a true and fair view. **Internal audit** helps the organisation **improve** governance, risk management, control and operations." },
        { h: "Who they report to", t: "External auditors report to the **shareholders** in a **public** auditor's report. Internal auditors report **privately** to **management** and the **audit committee**." },
        { h: "What they look at", t: "External audit looks at the **financial statements**. Internal audit can look at **any** part of the business, financial or **operational**." },
        { h: "Who sets the scope", t: "External audit's scope is set by **law** and the **ISAs**. Internal audit's scope is set by the **board and audit committee** in its charter and plan." },
        { h: "Relationship to the entity", t: "External auditors are **independent** of the company and appointed by the **shareholders**. Internal auditors are usually **employees** (or an outsourced provider) appointed by the company." },
        { h: "Required or not", t: "External audit is a **statutory** requirement for most companies above a size limit. Internal audit is usually **voluntary**." },
        { h: "Using internal audit's work", t: "The external auditor may **use** internal audit's work after judging its **objectivity**, **competence** and **systematic, disciplined approach**, but keeps **sole responsibility** for the audit opinion." }
      ],
      visual: {
        kind: "compare", title: "Two kinds of audit",
        cols: ["External audit", "Internal audit"],
        rows: [
          { h: "Purpose", cells: ["Opinion on financial statements", "Improve risk, control, operations"] },
          { h: "Reports to", cells: ["Shareholders, publicly", "Management and audit committee, privately"] },
          { h: "Scope set by", cells: ["Law and ISAs", "Board and audit committee"] },
          { h: "Covers", cells: ["Financial statements", "Any area, including operations"] },
          { h: "Who they are", cells: ["Independent firm", "Employees or outsourced provider"] },
          { h: "Required", cells: ["By law, most companies", "Usually voluntary"] }
        ]
      },
      terms: [
        { t: "External audit", d: "An independent examination of financial statements leading to an opinion on whether they give a true and fair view." },
        { t: "Internal audit", d: "An independent, objective assurance and advisory activity within an organisation that aims to improve its operations, risk management and control." },
        { t: "Auditor's report", d: "The external auditor's public written opinion on the financial statements, addressed to the shareholders." },
        { t: "Statutory audit", d: "An external audit that the law requires a company to have." }
      ],
      example: {
        scenario: "The board of Fernhollow Co asks whether, now it has a strong internal audit team, it still needs an external audit and whether the external auditor can simply sign off on internal audit's work.",
        steps: [
          "External audit is required by law for a company of Fernhollow's size; internal audit cannot replace it.",
          "Internal audit reports to management, not shareholders, and is not independent of the company.",
          "The external auditor may use internal audit's work after evaluating it.",
          "The external auditor still decides the opinion alone and does its own work on key judgements."
        ],
        answer: "Fernhollow still needs an external audit; internal audit's work may reduce, not replace, the external auditor's work."
      },
      traps: [
        { wrong: "Internal auditors report to shareholders.", right: "They report to management and the audit committee; external auditors report to shareholders." },
        { wrong: "Using internal audit's work shares responsibility for the opinion.", right: "The external auditor keeps sole responsibility for its opinion." },
        { wrong: "Internal audit looks only at financial matters.", right: "It can review any area, including operations, compliance and value for money." }
      ],
      check: {
        q: "To whom is the external auditor's report addressed?",
        options: ["The audit committee", "The shareholders", "The head of internal audit"],
        answer: 1,
        why: "The external auditor is appointed by and reports to the shareholders on the financial statements."
      }
    }
  },
  questions: [
    // c5a: deciding whether internal audit is needed
    {
      id: "c5a-01", o: "c5a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is the main question directors ask when deciding whether to set up an internal audit function?",
      options: [
        "Whether the external auditor will then charge a lower fee",
        "Whether the benefits it brings outweigh what it costs",
        "Whether the law requires every company to have one",
        "Whether the finance director wishes to run it"
      ],
      answer: 1,
      wrong: { 0: "A lower external fee may be one benefit, but it is not the deciding question.", 2: "Internal audit is generally not a legal requirement for companies.", 3: "The finance director's wishes are irrelevant; internal audit should not report to the finance director." },
      why: "Internal audit is usually voluntary, so the decision is a cost-benefit judgement: the cost of staff and work against the assurance, savings and losses prevented.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5a-02", o: "c5a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following would increase the need for an internal audit function?",
      options: [
        "The company has opened 40 new branches in two years",
        "The owner personally approves every payment",
        "A payroll fraud was found last year",
        "The company trades from a single office",
        "Transactions are few and simple"
      ],
      answer: [0, 2],
      wrong: { 1: "Close owner oversight is a strong control that lowers the need.", 3: "A single site is easy for directors to supervise.", 4: "Few, simple transactions carry less risk of undetected error." },
      why: "Rapid growth across many sites makes direct supervision hard, and a fraud shows controls have failed. Both point to a need for independent monitoring of controls.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5a-03", o: "c5a", type: "mc", marks: 2, diff: 2,
      stem: "Under typical corporate governance codes, what should the audit committee of a listed company do if the company has no internal audit function?",
      options: [
        "Ask the external auditor to act as internal auditor",
        "Report the matter to the stock exchange regulator",
        "Consider each year whether one is needed",
        "Set one up within three months of listing"
      ],
      answer: 2,
      wrong: { 0: "External auditors face self-review threats if they do internal audit for a listed client.", 1: "No such report is expected; the board explains its decision in the annual report.", 3: "Codes do not set a deadline; they ask for a yearly review of the need." },
      why: "Governance codes expect the audit committee to review annually whether an internal audit function is needed and to explain in the annual report why there is none.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5a-04", o: "c5a", type: "match", marks: 2, diff: 1,
      stem: "Would each of the following features of a business, taken alone, make an internal audit function more likely to be worth its cost?",
      rows: [
        "A new and complex IT system has just gone live",
        "The business is run and closely watched by its two owners",
        "Several branches have reported unexplained stock losses",
        "The company operates in a heavily regulated industry"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 0],
      why: "New complex systems, unexplained losses and regulation all raise the risk or the expectation of strong monitoring. Close owner oversight already provides much of the assurance internal audit would give.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5a-05", o: "c5a", type: "mc", marks: 2, diff: 2,
      stem: "Halvern Co has five staff, one site and an owner-manager who reviews every transaction. A consultant says it should set up an internal audit department. Which of the following is the best response?",
      options: [
        "Agree, because every company needs internal audit",
        "Agree, because it would remove the need for an external audit",
        "Disagree, because internal audit only investigates fraud",
        "Disagree, because the cost would exceed the benefit"
      ],
      answer: 3,
      wrong: { 0: "Internal audit is not needed in every business; it depends on cost and benefit.", 1: "Internal audit never replaces a statutory external audit.", 2: "Internal audit covers far more than fraud." },
      why: "In a tiny, simple business the owner's direct review already gives strong control. The cost of a dedicated function would very likely outweigh what it adds.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5a-06", o: "c5a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. A company that has suffered significant losses from errors may benefit from an internal audit function.\n2. The more employees a company has, the less useful internal audit becomes.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: more employees make direct oversight harder, so internal audit becomes more useful.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: losses from errors show controls need monitoring." },
      why: "Losses from errors show weak control, which internal audit can help find and fix. More staff means more people the directors cannot watch, so the need grows, not shrinks.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5a-07", o: "c5a", type: "mc", marks: 2, diff: 1,
      stem: "The board of Pembervale Co wants assurance that controls at its 25 overseas subsidiaries work as intended. The need for internal audit here arises mainly from the business being ________.\nWhich word correctly completes this sentence?",
      options: ["profitable", "decentralised", "unregulated", "owner-managed"],
      answer: 1,
      wrong: { 0: "Profitability does not by itself create a need for monitoring.", 2: "Being unregulated would, if anything, reduce outside pressure for internal audit.", 3: "Owner-management usually lowers the need, as owners watch the business closely." },
      why: "When operations are spread over many units, head office cannot see how controls work locally, so independent monitoring through internal audit is valuable.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5a-08", o: "c5a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following could give a small company enough assurance that it does not need its own internal audit function?",
      options: [
        "Close day-to-day supervision by the owner-directors",
        "A management letter from the external auditor on control deficiencies",
        "Having the cashier also keep the sales ledger",
        "Growing quickly through acquisitions",
        "Letting each manager check their own work"
      ],
      answer: [0, 1],
      wrong: { 2: "Combining these duties is a lack of segregation, a weakness, not assurance.", 3: "Acquisitions raise risk and the need for internal audit.", 4: "Self-checking gives no independent assurance." },
      why: "Owners who watch the business closely, plus the external auditor's report on deficiencies found, can give a small company enough comfort without the cost of a function.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5a-09", o: "c5a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following factors is LEAST relevant to whether a company needs an internal audit function?",
      options: [
        "The complexity of its accounting systems",
        "The cost of employing internal auditors",
        "The number of shareholders voting at its last meeting",
        "Recent changes to its organisation structure or its accounting systems"
      ],
      answer: 2,
      wrong: { 0: "Complex systems raise the risk of undetected error, which is relevant.", 1: "Cost is central to the cost-benefit decision.", 3: "Change brings new risks and makes monitoring more valuable." },
      why: "The decision turns on risk, complexity, change and cost. How many shareholders voted at a meeting says nothing about the control environment.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5a-10", o: "c5a", type: "match", marks: 2, diff: 2,
      stem: "Grosvale Co is reviewing whether it needs internal audit. Does each factor point towards needing a function or against it?",
      rows: [
        "Branch managers can override head-office controls",
        "All sales are made by one salesperson to three customers",
        "The bank requires regular assurance on stock controls",
        "The cost of a function equals twice the losses it might prevent"
      ],
      cols: ["Towards", "Against"],
      answer: [0, 1, 0, 1],
      why: "Management override and lenders' demands raise the need. A tiny, simple sales flow and a cost far above the benefit point against setting one up.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5a-11", o: "c5a", type: "mc", marks: 2, diff: 3,
      stem: "Tellisbrae Co's directors say they need no internal audit because their external auditor already reports on the financial statements. Why is this reasoning weak?",
      options: [
        "External auditors report to the directors, not the shareholders",
        "External audit covers only the risks of fraud, not of error",
        "External audit must test every single control the company operates during the year",
        "External audit does not aim to give management ongoing assurance on controls"
      ],
      answer: 3,
      wrong: { 0: "External auditors report to the shareholders.", 1: "External audit covers material misstatement from fraud and error.", 2: "External auditors test controls only where they plan to rely on them." },
      why: "External audit gives shareholders an opinion on the financial statements. It does not monitor controls or operations for management through the year, which is what internal audit does.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5a-12", o: "c5a", type: "mc", marks: 2, diff: 1,
      stem: "Which type of organisation is MOST likely to be expected by its regulator or stakeholders to have an internal audit function?",
      options: [
        "A two-person design partnership",
        "A family-run bakery with one shop",
        "A sole trader selling at local markets",
        "A bank with branches across a country"
      ],
      answer: 3,
      wrong: { 0: "A two-person firm can be supervised directly by its partners.", 1: "A single shop with family oversight rarely needs it.", 2: "A sole trader runs everything personally." },
      why: "Banks are large, complex, regulated and hold others' money, so regulators and stakeholders expect strong independent monitoring of risk and control.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5a-13", o: "c5a", type: "mr", marks: 2, diff: 2,
      stem: "Orrinvale Co is a listed company with no internal audit function. Which TWO actions would its audit committee be expected to take?",
      options: [
        "Review each year whether an internal audit function is needed",
        "Ask the external auditor to stop testing controls",
        "Explain in the annual report why there is no function",
        "Appoint the finance director as head of internal audit",
        "Close the audit committee until a function exists"
      ],
      answer: [0, 2],
      wrong: { 1: "The external auditor decides its own approach; this is not the committee's role.", 3: "The finance director runs areas internal audit would review, so this harms independence.", 4: "The committee remains essential to governance." },
      why: "Codes ask the audit committee of a listed company without internal audit to review the need annually and to explain the absence of a function in the annual report.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5a-14", o: "c5a", type: "mc", marks: 2, diff: 3,
      stem: "Consider these statements.\n1. A company with strong owner oversight may still need internal audit if it has many sites the owners rarely visit.\n2. Internal audit is worth having only if it will find more fraud than it costs.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: benefits also include better controls, efficiency and assurance, not just fraud found.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: owners cannot watch sites they do not visit." },
      why: "Owner oversight only works where the owners can see the business. The benefits of internal audit are wider than fraud detection: assurance, improved controls and efficiency savings.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5a-15", o: "c5a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following events would MOST directly prompt the directors of a company to reconsider the need for internal audit?",
      options: [
        "A rise in the share price after good results",
        "The merger of two accounting systems after an acquisition",
        "A change in the company's registered office address",
        "The reappointment of the same external auditor"
      ],
      answer: 1,
      wrong: { 0: "A share-price rise does not change the control risks.", 2: "An address change has no effect on control risk.", 3: "Reappointing the same auditor changes nothing about internal control." },
      why: "Merging systems after an acquisition is a major change that brings new control risks, a classic trigger for reviewing whether internal audit is needed.",
      rev: ['solve', 'fact']
    },
    // c5b: good practice and independence
    {
      id: "c5b-01", o: "c5b", type: "mc", marks: 2, diff: 1,
      stem: "To protect its independence, the head of internal audit should report functionally to the ________.\nWhich words correctly complete this sentence?",
      options: ["finance director", "audit committee", "external auditor", "chief operating officer"],
      answer: 1,
      wrong: { 0: "The finance director runs areas internal audit reviews, so findings could be suppressed.", 2: "The external auditor is outside the company and does not oversee internal audit.", 3: "An operating executive also runs areas internal audit reviews." },
      why: "The audit committee is made up mainly of independent non-executive directors, so reporting to it keeps internal audit free of the managers it audits.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5b-02", o: "c5b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following would strengthen the independence of an internal audit function?",
      options: [
        "The audit committee approves the head of internal audit's pay",
        "Internal auditors operate the payroll system between audits",
        "Internal audit has unrestricted access to records and staff",
        "The sales director decides which branches are visited",
        "Internal auditors' bonuses depend on the profits of areas audited"
      ],
      answer: [0, 2],
      wrong: { 1: "Operating a system they then review creates a self-review threat.", 3: "Letting managers choose the scope allows them to steer auditors away from problems.", 4: "Linking pay to audited areas creates a self-interest threat." },
      why: "Audit committee control of pay removes managers' power to punish findings, and full access lets auditors examine anything they need without obstruction.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5b-03", o: "c5b", type: "mc", marks: 2, diff: 2,
      stem: "At Wexmoor Co, the internal audit team helped design the new inventory control system and has now been asked to review how well it works. What threat to objectivity does this create?",
      options: ["Self-review", "Advocacy", "Intimidation", "Self-interest"],
      answer: 0,
      wrong: { 1: "Advocacy means promoting a position for someone, which is not what happened here.", 2: "Intimidation involves pressure or threats from others.", 3: "Self-interest involves a financial or other personal interest." },
      why: "Reviewing a system they designed means the auditors judge their own work and are unlikely to criticise it: a self-review threat.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5b-04", o: "c5b", type: "match", marks: 2, diff: 2,
      stem: "Are the following practices good practice for an internal audit function?",
      rows: [
        "A charter approved by the board sets out internal audit's authority",
        "Auditors review the department they managed until last month",
        "The annual work plan is based on an assessment of risk",
        "Managers may edit audit reports before they reach the audit committee"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "A charter and a risk-based plan are good practice. Auditing an area one recently managed is a self-review threat, and letting managers edit reports undermines independence.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5b-05", o: "c5b", type: "mc", marks: 2, diff: 2,
      stem: "What is the main purpose of an internal audit charter?",
      options: [
        "To list and describe every internal control the company operates",
        "To set out internal audit's purpose, authority and responsibility",
        "To report internal audit findings each year to shareholders and lenders",
        "To set the external auditor's fee"
      ],
      answer: 1,
      wrong: { 0: "Controls are documented by management in system records, not in the charter.", 2: "Internal audit reports privately within the organisation, not to shareholders.", 3: "The external fee is agreed in the external engagement, not the charter." },
      why: "The charter is the formal mandate, approved by the board, that defines internal audit's purpose, authority (including access) and responsibilities.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5b-06", o: "c5b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. Internal auditors should be rotated between areas to limit familiarity.\n2. Internal audit should take responsibility for putting its recommendations into effect.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: management implements recommendations; internal audit follows them up.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: rotation reduces familiarity threats." },
      why: "Rotation stops auditors becoming too close to the staff they audit. Implementing recommendations is management's job; if auditors did it they would later review their own work.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5b-07", o: "c5b", type: "mc", marks: 2, diff: 2,
      stem: "The head of internal audit at Lockwyn Co is told by the managing director that she will lose her job if her report on the sales department is critical. Which threat does this describe?",
      options: ["Self-review", "Familiarity", "Advocacy", "Intimidation"],
      answer: 3,
      wrong: { 0: "Self-review arises when auditors review their own work.", 1: "Familiarity arises from close or long relationships.", 2: "Advocacy arises from promoting a position." },
      why: "A threat of dismissal is pressure designed to stop her reporting objectively: an intimidation threat. Audit committee control over her appointment and removal is the safeguard.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5b-08", o: "c5b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following should be approved by the audit committee rather than by executive management?",
      options: [
        "The appointment and removal of the head of internal audit",
        "The day-to-day booking of internal auditors' travel",
        "The internal audit plan for the year",
        "The choice of stationery for audit reports",
        "Which staff a branch manager hires"
      ],
      answer: [0, 2],
      wrong: { 1: "Routine admin can be handled by an executive without harming independence.", 3: "Stationery is a trivial admin matter.", 4: "Branch hiring is an operational decision for management." },
      why: "Control over who leads internal audit and what it looks at protects independence, so both sit with the audit committee. Routine admin can go to an executive.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5b-09", o: "c5b", type: "mc", marks: 2, diff: 3,
      stem: "Kenfold Co's internal audit team has three staff, none with IT skills, and is asked to review a new cloud-based ordering system. Which aspect of good practice is most at risk?",
      options: [
        "Independent reporting lines",
        "Freedom from operational duties",
        "Adequate competence and resources",
        "Approval of the charter by the board"
      ],
      answer: 2,
      wrong: { 0: "Nothing suggests the reporting line is wrong.", 1: "The staff are not said to run any operations.", 3: "The charter's approval is not in question here." },
      why: "Good practice requires the function to have staff with the skills its work needs. Without IT expertise, the review may miss key risks; training or a specialist is needed.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5b-10", o: "c5b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following would be a self-interest threat to an internal auditor's objectivity?",
      options: [
        "Her bonus depends on cost savings in the department she audits",
        "She audits the team she worked in last year",
        "She has audited the same branch for eight years",
        "She is asked to argue the company's case in a tax dispute"
      ],
      answer: 0,
      wrong: { 1: "Auditing her former team's work is a self-review threat.", 2: "Long association with one branch is a familiarity threat.", 3: "Arguing the company's case is an advocacy threat." },
      why: "A bonus tied to results in the audited department gives her a financial interest in how she reports it, which is a self-interest threat.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5b-11", o: "c5b", type: "match", marks: 2, diff: 3,
      stem: "Match each weakness at an internal audit function to the threat it creates.",
      rows: [
        "The auditor reviews controls she set up last year",
        "The auditor has reviewed the same depot with the same manager for years",
        "The auditor holds shares in a supplier whose contract she reviews"
      ],
      cols: ["Self-review", "Familiarity", "Self-interest"],
      answer: [0, 1, 2],
      why: "Reviewing one's own controls is self-review; years with the same manager is familiarity; a shareholding in a party being reviewed is self-interest.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5b-12", o: "c5b", type: "mc", marks: 2, diff: 2,
      stem: "Why should internal audit follow up its earlier recommendations?",
      options: [
        "To find out whether management has acted on them",
        "To take over the management of the area concerned",
        "To give the shareholders an opinion on the controls",
        "To change the financial statements directly"
      ],
      answer: 0,
      wrong: { 1: "Internal audit must not take on management responsibilities.", 2: "Internal audit reports to management and the audit committee, not shareholders.", 3: "Internal audit does not prepare or change the financial statements." },
      why: "Follow-up checks whether agreed actions were taken and whether risks remain, so the audit committee knows if deficiencies are still open.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5b-13", o: "c5b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following arrangements is NOT consistent with good practice for an internal audit function?",
      options: [
        "The head of internal audit meets the audit committee without managers present",
        "Internal audit reports administratively to the chief executive",
        "Internal audit chooses its scope within an agreed plan",
        "The production manager approves internal audit's budget"
      ],
      answer: 3,
      wrong: { 0: "Private meetings with the committee are good practice.", 1: "An administrative (not functional) line to a senior executive is acceptable.", 2: "Setting its own scope within the plan supports independence." },
      why: "A manager whose area may be audited should not control internal audit's budget: he could starve the function of resources to avoid scrutiny.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5b-14", o: "c5b", type: "mr", marks: 2, diff: 3,
      stem: "Ashvenne Co's internal auditors report to the finance director, who also asks them to prepare the monthly management accounts. Which TWO changes would best improve the function's independence?",
      options: [
        "Move the functional reporting line to the audit committee",
        "Stop internal auditors preparing the management accounts",
        "Ask the finance director to review audit reports in more detail",
        "Increase the number of internal auditors who report to the finance director",
        "Require internal auditors to sign the management accounts"
      ],
      answer: [0, 1],
      wrong: { 2: "More review by the finance director increases his control over findings.", 3: "More staff under the same line keeps the same problem.", 4: "Signing them deepens the self-review threat." },
      why: "Reporting to the audit committee removes the finance director's control over findings, and ending the accounts work removes a self-review threat.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5b-15", o: "c5b", type: "mc", marks: 2, diff: 1,
      stem: "Internal audit should give the most frequent attention to the areas of the business that carry the greatest ________.\nWhich word correctly completes this sentence?",
      options: ["revenue", "headcount", "risk", "profit"],
      answer: 2,
      wrong: { 0: "A large but low-risk revenue stream may need little attention.", 1: "Many staff do not by themselves mean high risk.", 3: "High profit does not mean high risk to control." },
      why: "Good practice is a risk-based plan: the riskiest areas are audited most often, so internal audit's limited time goes where it adds most value.",
      rev: ['solve', 'fact']
    },
    // c5c: internal vs external audit
    {
      id: "c5c-01", o: "c5c", type: "match", marks: 2, diff: 1,
      stem: "Do the following describe internal audit or external audit?",
      rows: [
        "Reports to shareholders in a public report",
        "Its scope is set by the board and audit committee",
        "Is required by law for most companies above a size limit",
        "May review the efficiency of the warehouse"
      ],
      cols: ["Internal audit", "External audit"],
      answer: [1, 0, 1, 0],
      why: "External audit is statutory and reports publicly to shareholders. Internal audit's scope comes from the board and audit committee and can include operational efficiency.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5c-02", o: "c5c", type: "mc", marks: 2, diff: 1,
      stem: "What is the main objective of an external audit?",
      options: [
        "To improve the efficiency and effectiveness of the company's day-to-day trading operations",
        "To detect every fraud in the company",
        "To express an opinion on whether the financial statements give a true and fair view",
        "To design the company's internal controls"
      ],
      answer: 2,
      wrong: { 0: "Improving operations is an aim of internal audit.", 1: "External auditors look for material misstatement, not every fraud.", 3: "Designing controls is management's responsibility." },
      why: "External audit exists to give an independent opinion on the financial statements so that shareholders can rely on them.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5c-03", o: "c5c", type: "mc", marks: 2, diff: 1,
      stem: "To whom does an internal audit function normally report its findings?",
      options: [
        "The company's shareholders at the general meeting",
        "The tax authority",
        "The company's main lender",
        "Management and the audit committee"
      ],
      answer: 3,
      wrong: { 0: "Shareholders receive the external auditor's report, not internal audit's.", 1: "Internal audit reports are private to the organisation.", 2: "Lenders do not receive internal audit reports as a matter of course." },
      why: "Internal audit serves the organisation itself, so it reports privately to management and those charged with governance, usually through the audit committee.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5c-04", o: "c5c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are true of external audit but NOT of internal audit?",
      options: [
        "It is required by law for most larger companies",
        "It may review any area of the business",
        "Its opinion is addressed to the shareholders",
        "It is usually carried out by the company's employees",
        "Its reports are private to the company"
      ],
      answer: [0, 2],
      wrong: { 1: "Reviewing any area is a feature of internal audit.", 3: "Internal auditors are usually employees; external auditors are independent.", 4: "Private reports are a feature of internal audit." },
      why: "External audit is statutory and addressed to the shareholders. Internal audit is usually voluntary, staffed by employees and reports privately on any area.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5c-05", o: "c5c", type: "mc", marks: 2, diff: 2,
      stem: "The external auditor of Rossaway Co plans to use some of the internal audit function's work on inventory controls. Which of the following must the external auditor evaluate first?",
      options: [
        "Internal audit's objectivity, competence and systematic approach",
        "Whether internal audit staff hold shares in the company",
        "The salary of the head of internal audit",
        "Whether internal audit agrees with the planned opinion"
      ],
      answer: 0,
      wrong: { 1: "Shareholdings may bear on objectivity but are only one part of the wider evaluation.", 2: "Salary is not something the auditor needs to evaluate.", 3: "Internal audit's view on the opinion is irrelevant: the opinion is the external auditor's alone." },
      why: "Before using internal audit's work, the external auditor evaluates its objectivity, the competence of its staff, and whether it works in a systematic and disciplined way.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5c-06", o: "c5c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. When the external auditor uses internal audit's work, responsibility for the audit opinion is shared with internal audit.\n2. External auditors are appointed by the shareholders.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: the external auditor keeps sole responsibility for its opinion.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: shareholders appoint the external auditor, usually at the general meeting." },
      why: "Using internal audit's work never reduces the external auditor's responsibility for its opinion. The shareholders appoint the external auditor.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5c-07", o: "c5c", type: "mc", marks: 2, diff: 1,
      stem: "Which body of rules governs how an external audit of financial statements is carried out?",
      options: [
        "The company's internal audit charter",
        "The International Standards on Auditing",
        "The audit committee's terms of reference",
        "The company's articles of association"
      ],
      answer: 1,
      wrong: { 0: "The charter governs internal audit, not external audit.", 2: "The committee's terms govern the committee, not the external audit.", 3: "The articles govern the company's internal rules." },
      why: "External audits are carried out under the International Standards on Auditing (as adopted locally), alongside company law.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5c-08", o: "c5c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about internal and external audit true or false?",
      rows: [
        "Internal auditors can be employees of the company they audit",
        "External auditors look mainly at the efficiency of operations",
        "Both may test the company's internal controls",
        "Internal audit's work can replace the statutory external audit"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Internal auditors are often employees, and both kinds of auditor test controls. External audit focuses on the financial statements, and internal audit never replaces a statutory audit.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5c-09", o: "c5c", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following explains why external auditors are more independent of a company than its internal auditors?",
      options: [
        "External auditors are not employed by the company and are appointed by its shareholders",
        "External auditors have more years of training than internal auditors",
        "External auditors look at a wider range of the company's operations",
        "External auditors spend more time at the company each year and see many more of its records"
      ],
      answer: 0,
      wrong: { 1: "Training affects competence, not independence.", 2: "External auditors look at a narrower range: the financial statements.", 3: "Time spent says nothing about independence." },
      why: "Independence comes from the relationship: external auditors are outsiders appointed by shareholders, while internal auditors are usually employees paid by the company they review.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5c-10", o: "c5c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are aims of internal audit rather than of external audit?",
      options: [
        "Recommending improvements to the efficiency of purchasing",
        "Giving an opinion on the truth and fairness of the financial statements",
        "Helping the board monitor risk management",
        "Reporting to shareholders at the annual general meeting",
        "Meeting a statutory requirement to have the accounts audited"
      ],
      answer: [0, 2],
      wrong: { 1: "The true and fair opinion is external audit's aim.", 3: "Reporting to shareholders is external audit's role.", 4: "The statutory requirement is met by external audit." },
      why: "Internal audit aims to add value: improving operations and helping the board oversee risk and control. The other three describe external audit.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5c-11", o: "c5c", type: "mc", marks: 2, diff: 2,
      stem: "The scope of an external audit is determined mainly by ________.\nWhich words correctly complete this sentence?",
      options: [
        "the wishes of the finance director",
        "the internal audit plan",
        "law and auditing standards",
        "the audit committee's annual budget"
      ],
      answer: 2,
      wrong: { 0: "Management cannot restrict the scope of a statutory audit.", 1: "The internal audit plan sets internal audit's scope, not external audit's.", 3: "The committee's budget does not set what external audit must cover." },
      why: "External audit's scope is fixed by company law and the ISAs: enough work to give an opinion on the financial statements, whatever management would prefer.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5c-12", o: "c5c", type: "mc", marks: 2, diff: 3,
      stem: "Hollimore Co's internal audit team reviewed customer credit checks during the year. The external auditor wants to use this work. Which statement is correct?",
      options: [
        "The external auditor may use the work after evaluating it and reperforming some of it",
        "The external auditor may rely on the work without any evaluation",
        "The external auditor may never use internal audit's work",
        "Using the work transfers responsibility for that area to internal audit"
      ],
      answer: 0,
      wrong: { 1: "The work must first be evaluated for adequacy.", 2: "ISAs allow the external auditor to use internal audit's work.", 3: "The external auditor keeps sole responsibility for the opinion." },
      why: "The external auditor may use internal audit's work if it is adequate for the audit's purposes, which involves evaluating it and performing procedures on it, such as reperforming some items.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5c-13", o: "c5c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements about internal and external audit reports is FALSE?",
      options: [
        "External auditor's reports on listed companies are publicly available",
        "Internal audit reports follow a form required by the ISAs",
        "Internal audit reports often include detailed recommendations",
        "The external auditor's report expresses an opinion"
      ],
      answer: 1,
      wrong: { 0: "This is true: the auditor's report is published with the financial statements.", 2: "This is true: recommendations are a core part of internal audit reports.", 3: "This is true: the report gives an opinion on the financial statements." },
      why: "The ISAs prescribe the form of the external auditor's report, not internal audit reports, whose format is set by the organisation and its function.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5c-14", o: "c5c", type: "match", marks: 2, diff: 2,
      stem: "Match each feature to the kind of audit it describes.",
      rows: [
        "Appointed by the shareholders",
        "Free to review value for money in any department",
        "Opinion on the financial statements as a whole"
      ],
      cols: ["Internal audit", "External audit"],
      answer: [1, 0, 1],
      why: "Shareholders appoint the external auditor, which gives an opinion on the financial statements. Internal audit's wider scope lets it review value for money anywhere.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5c-15", o: "c5c", type: "mc", marks: 2, diff: 3,
      stem: "Consider these statements.\n1. Internal audit can look at areas that have no effect on the financial statements.\n2. External audit is designed to give management advice on running the business better.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: advice to management is a by-product, not the purpose, of external audit.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: internal audit can review operations such as customer service." },
      why: "Internal audit's scope reaches operational areas outside the financial statements. External audit exists to report on the financial statements; any management letter points are a by-product.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5b-16",
      o: "c5b",
      type: "match",
      marks: 2,
      diff: 2,
      stem: "Are the following statements about good practice for an internal audit function true or false?",
      rows: [
        "Internal audit should report to the finance director",
        "Internal auditors may review systems they designed without any threat to objectivity",
        "Management, rather than the audit committee, should approve the internal audit plan",
        "Internal audit should see only the records management chooses to give it"
      ],
      cols: ["True", "False"],
      answer: [1, 1, 1, 1],
      why: "All four are false: internal audit should report to the audit committee, which approves its plan; reviewing its own work creates a self-review threat; and it needs unrestricted access to records.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-c5-01", area: "c", o: ["c5a", "c5b", "c5c"],
      scenario: "Marrowby Co sells building supplies from 60 depots and has grown quickly by buying smaller firms. Last year a depot manager stole $120,000 by recording false refunds. The company has no internal audit function. The board now plans to set one up of four staff. The finance director, Gail Penhaligon, proposes that the team report to her, that she set its pay, and that between assignments the team help prepare the monthly management accounts. She also suggests that once the team is in place the external audit can be dropped to save fees. Marrowby is not listed, but it is well above the size at which the law requires a company to have an audit. Its external auditor, Thurlecroft & Co, has said it may use the new team's work where it can.",
      items: [
        {
          id: "mtq-c5-01-1", type: "mr", marks: 2, diff: 1,
          stem: "Which TWO features of Marrowby most strongly support setting up an internal audit function?",
          options: [
            "It operates from 60 depots and has made several acquisitions",
            "It is not a listed company",
            "A depot manager carried out a $120,000 fraud",
            "It already has an external auditor",
            "The function would have four staff"
          ],
          answer: [0, 2],
          wrong: { 1: "Being unlisted reduces, not increases, governance pressure for a function.", 3: "Having an external auditor does not create a need for internal audit.", 4: "The team's size is a design choice, not a reason for the need." },
          why: "Many sites and acquisitions make direct oversight hard, and the fraud shows controls have failed. Both point to a need for independent monitoring.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c5-01-2", type: "mc", marks: 2, diff: 2,
          stem: "To whom should the new internal audit team report functionally?",
          options: [
            "Gail Penhaligon, the finance director",
            "The depot managers whose sites are visited",
            "An audit committee or, if none, the board's independent non-executives",
            "Thurlecroft & Co, the external auditor"
          ],
          answer: 2,
          wrong: { 0: "Finance areas will be audited, so the finance director could suppress findings.", 1: "Managers being audited cannot oversee their own auditors.", 3: "The external auditor is outside the company and cannot direct internal audit." },
          why: "Functional reporting to those charged with governance, ideally an audit committee of independent non-executives, keeps internal audit free from the managers it reviews.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c5-01-3", type: "match", marks: 2, diff: 2,
          stem: "Does each of Gail's proposals create a threat to the team's objectivity?",
          rows: [
            "The finance director sets the team's pay",
            "The team helps prepare the management accounts",
            "The team is given a written charter approved by the board",
            "The team reports its findings through the finance director"
          ],
          cols: ["Yes", "No"],
          answer: [0, 0, 1, 0],
          why: "Pay set by a manager under review, preparing figures the team may later review, and a line through that manager all threaten objectivity. A board-approved charter supports independence.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c5-01-4", type: "mc", marks: 2, diff: 1,
          stem: "Why is Gail wrong that the external audit could be dropped once internal audit is in place?",
          options: [
            "Internal audit is not allowed to test the company's internal controls",
            "External audit is required by law and gives shareholders an independent opinion",
            "Internal audit may only work on fraud",
            "External audit must check every transaction"
          ],
          answer: 1,
          wrong: { 0: "Testing controls is a core internal audit task.", 2: "Internal audit's scope is much wider than fraud.", 3: "External audit tests samples, not every transaction." },
          why: "Marrowby is above the size limit, so the law requires a statutory audit. Internal auditors are employees reporting to management and cannot give shareholders an independent opinion.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c5-01-5", type: "mc", marks: 2, diff: 3,
          stem: "Consider these statements about Thurlecroft & Co using the new team's work.\n1. Thurlecroft must evaluate the team's objectivity and competence before using its work.\n2. If Thurlecroft uses the team's work, the team shares responsibility for the audit opinion.\nWhich of the statements is/are correct?",
          options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
          answer: 0,
          wrong: { 1: "Statement 2 is wrong: the external auditor keeps sole responsibility for its opinion.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: evaluation comes before any use of the work." },
          why: "The external auditor may use internal audit's work only after evaluating its objectivity, competence and approach, and remains solely responsible for the opinion.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
