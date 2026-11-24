// ACCA FA part A5: Governance and directors' duties. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FA_DATA = window.ACCA_FA_DATA || {}).a5 = {
  lessons: {
    a5a: {
      cap: "Governance",
      tldr: "Governance is how a company is directed and controlled; for reporting it means a board, independent checks and controls users can trust.",
      icon: "shield",
      points: [
        { h: "What governance is", t: "**Corporate governance** is the set of rules, relationships and processes through which a company is **directed, controlled and held to account** to its owners and other stakeholders." },
        { h: "Why it matters here", t: "Shareholders own the company but directors run it (**separation of ownership and control**). Shareholders judge the directors' **stewardship** mainly through the financial statements, which the directors themselves prepare." },
        { h: "The board", t: "The **board of directors** is responsible for the financial statements. Good practice: a board with **independent non-executive directors**, and the roles of **chair** and **chief executive** held by different people." },
        { h: "Audit committee", t: "Usually made up of **independent non-executive directors**. It monitors the integrity of the financial statements, reviews **internal controls** and internal audit, and oversees the relationship with the **external auditor**." },
        { h: "External audit", t: "An independent auditor gives an **opinion** on whether the statements give a **true and fair view**. The auditor does not prepare the statements or guarantee they are free from error." },
        { h: "Internal controls", t: "Controls such as **segregation of duties**, authorisation of journals and regular **reconciliations** help prevent and detect fraud and error, so the figures can be relied on." },
        { h: "Size changes the picture", t: "In an **owner-managed** company the owners are the directors, so the gap between owners and managers is small. In a **listed** company with many distant shareholders, governance codes ask for much more." }
      ],
      visual: {
        kind: "compare", title: "Who does what in reporting",
        cols: ["Who", "Role"],
        rows: [
          { h: "Directors", cells: ["Board, executives and non-executives", "Prepare and approve the statements"] },
          { h: "Audit committee", cells: ["Independent non-executive directors", "Monitor reporting, controls and the auditor"] },
          { h: "Internal audit", cells: ["Employees or an outsourced team", "Test controls and report to the committee"] },
          { h: "External auditor", cells: ["Independent firm", "Opinion on whether the view is true and fair"] },
          { h: "Shareholders", cells: ["Owners, at the general meeting", "Appoint directors and the auditor"] }
        ]
      },
      terms: [
        { t: "Corporate governance", d: "The rules, relationships and processes by which a company is directed, controlled and held to account." },
        { t: "Stewardship", d: "Directors' care of the resources entrusted to them by the owners, reported through the financial statements." },
        { t: "Non-executive director", d: "A board member who is not part of day-to-day management and brings independent scrutiny." },
        { t: "Audit committee", d: "A board committee of independent non-executives that oversees reporting, internal control and the external audit." },
        { t: "Internal control", d: "A procedure that helps the business run in an orderly way, protect its assets and keep reliable records." }
      ],
      example: {
        scenario: "At Hollis plc the chief executive also chairs the board, and the audit committee is made up of the finance director and the sales director. Last year a large overstatement of inventory went unnoticed.",
        steps: [
          "One person holding both the chair and chief executive roles concentrates power and weakens scrutiny of management.",
          "An audit committee of executive directors is checking its own work: it lacks independence.",
          "With weak oversight, errors or deliberate misstatement in the statements are less likely to be found.",
          "Fix: split the two roles and fill the audit committee with independent non-executive directors."
        ],
        answer: "Hollis lacks independent oversight of its reporting; splitting roles and an independent audit committee would strengthen governance."
      },
      traps: [
        { wrong: "The external auditor prepares the financial statements.", right: "The directors prepare them; the auditor gives an independent opinion on them." },
        { wrong: "An audit guarantees the statements are correct.", right: "It gives reasonable assurance, expressed as an opinion, not a guarantee." },
        { wrong: "The audit committee is made up of the finance team.", right: "It should be independent non-executive directors, to check management's work." },
        { wrong: "Good governance removes the need for an audit.", right: "Governance and audit work together; one does not replace the other." }
      ],
      check: {
        q: "Who is responsible for preparing a company's financial statements?",
        options: ["The external auditor", "The directors", "The shareholders"],
        answer: 1,
        why: "The board of directors prepares and approves the financial statements; the auditor reports on them and the shareholders receive them."
      }
    },
    a5b: {
      cap: "Directors' duties",
      tldr: "Directors keep proper records and prepare true and fair statements, with sound policies, estimates and controls.",
      icon: "people",
      points: [
        { h: "Keep proper records", t: "Directors must make sure the company keeps **adequate accounting records**, enough to show and explain its transactions and its financial position at any time." },
        { h: "A true and fair view", t: "They must prepare financial statements that give a **true and fair view** of the company's position and performance, following the applicable framework such as IFRS." },
        { h: "Policies and estimates", t: "Choose **suitable accounting policies** and apply them **consistently**; make judgements and estimates that are **reasonable and prudent**; say whether standards have been followed and explain any material departure." },
        { h: "Going concern", t: "Assess whether the **going concern** basis is appropriate, and disclose any **material uncertainty** about it. If the company is to be wound up, the going concern basis must not be used." },
        { h: "Controls and assets", t: "Set up **internal controls** that help prevent and detect **fraud and error**, and take reasonable steps to **safeguard the company's assets**." },
        { h: "Approve and file", t: "The board **approves** the statements and a director signs them; they are then sent to shareholders and filed within the **legal deadlines**. Help from accountants or auditors does not move the responsibility." },
        { h: "General duties", t: "Company law also expects directors to act within their powers, promote the company's success, use **reasonable care, skill and diligence**, judge independently and **avoid conflicts of interest**." }
      ],
      visual: {
        kind: "flow", title: "From records to filed statements",
        steps: [
          { h: "Keep records", t: "Adequate records, protected by internal controls" },
          { h: "Choose policies", t: "Suitable, consistent policies; reasonable, prudent estimates" },
          { h: "Check going concern", t: "Is the basis appropriate? Disclose material uncertainties" },
          { h: "Prepare and approve", t: "A true and fair view; board approves and a director signs" },
          { h: "Audit and file", t: "Auditor reports; statements go to shareholders and are filed" }
        ]
      },
      terms: [
        { t: "True and fair view", d: "Financial statements that are free from material misstatement and faithfully show the company's position and performance." },
        { t: "Adequate accounting records", d: "Records that show and explain transactions and the financial position with reasonable accuracy at any time." },
        { t: "Accounting policy", d: "The principles, bases and rules a company uses in preparing and presenting its statements." },
        { t: "Material uncertainty", d: "An uncertainty about events that may cast significant doubt on the company's ability to continue as a going concern." },
        { t: "Duty of care", d: "A director's duty to act with the care, skill and diligence reasonably expected of someone in that role." }
      ],
      example: {
        scenario: "The directors of Fenwick Ltd ask their auditor to choose the accounting policies and draft the statements, saying that the auditor will then be responsible if anything is wrong.",
        steps: [
          "Preparing the statements is a duty the law places on the directors.",
          "Directors may use help from accountants, but the responsibility does not pass with the work.",
          "An auditor who drafted the statements would also be reviewing its own work, which threatens independence.",
          "The directors must still review the draft, approve it and sign it as their own."
        ],
        answer: "The directors of Fenwick remain responsible for the statements whoever drafts them; the auditor's role is to report on them."
      },
      traps: [
        { wrong: "Directors can pass responsibility to the auditor.", right: "Responsibility for the statements stays with the directors." },
        { wrong: "Prudent estimates mean the lowest possible profit.", right: "Estimates must be reasonable and prudent, not deliberately biased." },
        { wrong: "Going concern is the auditor's question only.", right: "Directors must assess it and disclose material uncertainties." },
        { wrong: "Policies may change each year to meet targets.", right: "Policies are applied consistently and changed only for a good reason." }
      ],
      check: {
        q: "Which is a duty of directors in preparing financial statements?",
        options: ["Give an independent audit opinion", "Ensure adequate accounting records are kept", "Guarantee a dividend each year"],
        answer: 1,
        why: "Directors must make sure adequate accounting records are kept; the audit opinion comes from the auditor, and no dividend is guaranteed."
      }
    }
  },
  questions: [
    // a5a: governance in financial reporting
    {
      id: "a5a-01", o: "a5a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following best describes corporate governance?",
      options: [
        "The rules for measuring items in the financial statements",
        "The way a company is directed, controlled and held to account",
        "The annual audit of the financial statements",
        "The process of setting the annual budget"
      ],
      answer: 1,
      wrong: { 0: "Measurement rules come from accounting standards.", 2: "Audit is one part of governance, not the whole of it.", 3: "Budgeting is a management task, not governance itself." },
      why: "Corporate governance covers the structures and processes by which a company is directed and controlled and by which its directors are held to account to the owners and other stakeholders.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5a-02", o: "a5a", type: "mc", marks: 2, diff: 1,
      stem: "Who is ultimately responsible for a company's financial statements?",
      options: ["The external auditors", "The shareholders", "The tax authority", "The board of directors"],
      answer: 3,
      wrong: { 0: "Auditors report on the statements; they do not prepare them or answer for them.", 1: "Shareholders receive the statements and rely on them.", 2: "The tax authority uses the figures but has no responsibility for them." },
      why: "The board of directors is responsible for preparing financial statements that give a true and fair view, and for approving them.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5a-03", o: "a5a", type: "match", marks: 2, diff: 2,
      stem: "Is each statement about governance and financial reporting true or false?",
      rows: [
        "The external auditor prepares the financial statements",
        "An audit committee is usually made up of independent non-executive directors",
        "Good governance helps make financial statements reliable",
        "Shareholders approve each entry in the accounting records"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Directors prepare the statements; the auditor reports on them. Audit committees should be independent non-executives. Sound governance supports reliable reporting. Shareholders do not approve individual entries.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5a-04", o: "a5a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are usual roles of an audit committee?",
      options: [
        "Preparing the monthly payroll",
        "Monitoring the integrity of the financial statements",
        "Setting the sales targets for each region",
        "Overseeing the relationship with the external auditor",
        "Deciding the price of the company's products"
      ],
      answer: [1, 3],
      wrong: { 0: "Payroll is an operational task for management.", 2: "Sales targets are set by executive management.", 4: "Pricing is a management decision, not oversight." },
      why: "The audit committee oversees financial reporting, internal control and internal audit, and the appointment, independence and work of the external auditor.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5a-05", o: "a5a", type: "mc", marks: 2, diff: 2,
      stem: "What is the main contribution of non-executive directors to good governance?",
      options: [
        "They run the company's day-to-day operations",
        "They audit the financial statements",
        "They bring independent scrutiny of the executives",
        "They represent the company's suppliers on the board"
      ],
      answer: 2,
      wrong: { 0: "Running the business day to day is the executive directors' job.", 1: "The audit is carried out by an independent external firm.", 3: "Non-executives serve the company as a whole, not one stakeholder group." },
      why: "Non-executive directors are not part of management, so they can challenge and monitor the executives, including through the audit committee.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5a-06", o: "a5a", type: "mc", marks: 2, diff: 2,
      stem: "Why is governance especially important for the financial statements of a large listed company?",
      options: [
        "Its shareholders run the business and prepare the statements themselves",
        "Its shareholders rely on statements prepared by the directors",
        "Listed companies are not required to have an audit",
        "Its directors are not allowed to own any shares"
      ],
      answer: 1,
      wrong: { 0: "In a large listed company the shareholders do not run the business.", 2: "Listed companies must be audited.", 3: "Directors may own shares in their company." },
      why: "Ownership and control are separated: shareholders judge the directors' stewardship through statements those same directors prepare, so independent checks and controls are needed.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5a-07", o: "a5a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. Good governance removes the need for an external audit.\n2. Internal controls help prevent and detect fraud and error.\nWhich is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: governance and audit work together, and statement 2 is right.", 2: "Statement 1 is wrong: an audit is still needed where law requires it.", 3: "Statement 2 is right: preventing and detecting fraud and error is a purpose of internal controls." },
      why: "Internal controls are a key part of governance, but they do not replace the independent external audit.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5a-08", o: "a5a", type: "mc", marks: 2, diff: 3,
      stem: "At Pardoe plc the chief executive also chairs the board, and the audit committee consists of the finance director and the operations director. Which weakness in governance does this most clearly show?",
      options: [
        "Too many independent directors on the board",
        "A lack of independent oversight of management",
        "Excessive involvement of shareholders in daily operations",
        "An audit committee with too much independence"
      ],
      answer: 1,
      wrong: { 0: "The case shows too few independent directors, not too many.", 2: "Nothing suggests shareholders are involved in daily operations.", 3: "Executives on the audit committee mean too little independence." },
      why: "Combining the chair and chief executive roles concentrates power, and an audit committee of executives checks its own work, so management faces little independent scrutiny.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5a-09", o: "a5a", type: "mc", marks: 2, diff: 1,
      stem: "The role of the external auditor is to ________ the financial statements.\nWhich words correctly complete this sentence?",
      options: ["prepare and approve", "guarantee the accuracy of", "express an independent opinion on", "set the accounting policies for"],
      answer: 2,
      wrong: { 0: "Preparing and approving the statements is the directors' job.", 1: "An audit gives reasonable assurance, not a guarantee.", 3: "Accounting policies are chosen by the directors." },
      why: "The external auditor gives an independent opinion on whether the statements give a true and fair view; responsibility for them stays with the directors.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5a-10", o: "a5a", type: "match", marks: 2, diff: 2,
      stem: "Who usually carries out each task?",
      rows: [
        "Reports whether the statements give a true and fair view",
        "Prepares and approves the financial statements",
        "Appoints the directors at the general meeting"
      ],
      cols: ["Directors", "External auditor", "Shareholders"],
      answer: [1, 0, 2],
      why: "The directors prepare and approve the statements, the external auditor reports on them, and the shareholders appoint the directors (and usually the auditor) at the general meeting.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5a-11", o: "a5a", type: "mc", marks: 2, diff: 2,
      stem: "Which statement best describes the role of an internal audit function?",
      options: [
        "It tests internal controls and reports on them internally",
        "It gives the statutory opinion to shareholders on the statements",
        "It prepares the financial statements in place of the directors",
        "It sets the accounting standards the company follows"
      ],
      answer: 0,
      wrong: { 1: "The statutory opinion is given by the independent external auditor.", 2: "Directors remain responsible for preparing the statements.", 3: "Accounting standards come from the standard-setter, such as the IASB." },
      why: "Internal audit works inside the company, testing whether controls and records work, and reports its findings to management and the audit committee.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5a-12", o: "a5a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following would NOT usually be seen as good governance practice?",
      options: [
        "An audit committee of independent non-executive directors",
        "Segregation of duties in the accounts department",
        "One person acting as both chair and chief executive",
        "Regular reconciliation of bank and control accounts"
      ],
      answer: 2,
      wrong: { 0: "An independent audit committee is good practice.", 1: "Separating duties makes fraud and error harder.", 3: "Regular reconciliations help detect errors early." },
      why: "Combining the roles of chair and chief executive gives one person too much power and weakens the board's ability to scrutinise management.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5a-13", o: "a5a", type: "mc", marks: 2, diff: 1,
      stem: "Financial statements help shareholders judge the directors' ________, that is, how well they have looked after the resources entrusted to them.\nWhich word correctly completes this sentence?",
      options: ["stewardship", "liquidity", "materiality", "solvency"],
      answer: 0,
      wrong: { 1: "Liquidity is the ability to meet short-term debts.", 2: "Materiality is about whether information would affect decisions.", 3: "Solvency is the ability to meet debts as they fall due over time." },
      why: "Stewardship is the directors' care of the owners' resources; the financial statements are the main way the directors account for it.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5a-14", o: "a5a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO internal controls most directly help make the figures in the financial statements reliable?",
      options: [
        "Letting any employee post journals without approval",
        "Segregating the recording and the payment of invoices",
        "Reconciling the bank statement with the cash book each month",
        "Keeping no copies of sales invoices",
        "Paying all suppliers in cash"
      ],
      answer: [1, 2],
      wrong: { 0: "Unauthorised journals make errors and fraud more likely.", 3: "Without invoices, sales cannot be checked.", 4: "Cash payments are harder to control and trace." },
      why: "Splitting duties means no one person controls a whole transaction, and regular bank reconciliations detect errors and omissions, so both support reliable figures.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5a-15", o: "a5a", type: "mc", marks: 2, diff: 2,
      stem: "Jonas and Ewa own all the shares of Torvik Ltd and are its only directors. Compared with a listed company, why are governance needs over its financial statements smaller?",
      options: [
        "Small companies are exempt from all accounting rules",
        "Owner-managers never make errors in their records",
        "The owners are also the people who manage the company",
        "Their auditor takes responsibility for the statements"
      ],
      answer: 2,
      wrong: { 0: "Small companies still follow company law and accounting rules, sometimes simplified.", 1: "Owner-managers can make errors like anyone else.", 3: "Responsibility stays with the directors, not the auditor." },
      why: "Governance mainly protects owners who do not run the business. When the owners are the directors, the separation of ownership and control is small.",
      rev: ["solve", "fact"]
    },

    // a5b: directors' duties in preparing the financial statements
    {
      id: "a5b-01", o: "a5b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are duties of directors in relation to the financial statements?",
      options: [
        "Ensuring adequate accounting records are kept",
        "Auditing the financial statements themselves",
        "Guaranteeing that the company makes a profit",
        "Publishing the company's budget for next year",
        "Preparing statements that give a true and fair view"
      ],
      answer: [0, 4],
      wrong: { 1: "The audit is done by an independent auditor, not the directors.", 2: "No one can guarantee profit; directors report results faithfully.", 3: "Budgets are internal plans and need not be published." },
      why: "Directors must make sure the company keeps adequate accounting records and must prepare financial statements that give a true and fair view.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5b-02", o: "a5b", type: "mc", marks: 2, diff: 2,
      stem: "What must the directors do about the going concern basis when preparing the financial statements?",
      options: [
        "Assume it always applies, as only auditors may question it",
        "Use it only if the company made a profit this year",
        "Leave the matter to the shareholders to decide",
        "Assess it and disclose any material uncertainties"
      ],
      answer: 3,
      wrong: { 0: "Directors must make their own assessment; it is not left to auditors.", 1: "A loss-making company may still be a going concern; profit is not the test.", 2: "Preparing the statements, including this judgement, is the directors' duty." },
      why: "Directors must assess whether the company can continue for the foreseeable future and disclose any material uncertainties that cast significant doubt on that.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5b-03", o: "a5b", type: "match", marks: 2, diff: 2,
      stem: "Is each of the following a responsibility of the directors?",
      rows: [
        "Selecting suitable accounting policies and applying them consistently",
        "Giving the independent opinion on the statements",
        "Making judgements and estimates that are reasonable and prudent",
        "Taking reasonable steps to safeguard the company's assets"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 0],
      why: "Choosing policies, making estimates and safeguarding assets are all directors' responsibilities. The independent opinion is the external auditor's.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5b-04", o: "a5b", type: "mc", marks: 2, diff: 2,
      stem: "The directors of Ashby Ltd ask their auditor to draft the financial statements, saying the auditor will then be responsible for any errors. Which is correct?",
      options: [
        "The auditor becomes responsible for the statements once it drafts them",
        "Responsibility is shared equally between the directors and the auditor",
        "The directors remain responsible for the statements",
        "No one is responsible, as the statements are drafted by an outside firm"
      ],
      answer: 2,
      wrong: { 0: "Drafting help does not move the legal duty from the directors.", 1: "The law places responsibility for the statements on the directors alone.", 3: "Someone is always responsible: the directors." },
      why: "Directors may get help in preparing the statements, but the duty to prepare, approve and sign them stays with them; the auditor's role is to report on them.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5b-05", o: "a5b", type: "mc", marks: 2, diff: 1,
      stem: "Directors must prepare financial statements that give a ________ view of the company's position and performance.\nWhich words correctly complete this sentence?",
      options: ["complete and certain", "true and fair", "favourable and stable", "cautious and low"],
      answer: 1,
      wrong: { 0: "Statements contain estimates, so they cannot be certain.", 2: "Statements must be neutral, not favourable.", 3: "Deliberately low figures would be biased, not fair." },
      why: "The legal requirement is a true and fair view: statements free from material misstatement that faithfully show the company's affairs.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5b-06", o: "a5b", type: "mc", marks: 2, diff: 2,
      stem: "Who is responsible for setting up internal controls to prevent and detect fraud and error in a company?",
      options: ["The directors", "The external auditor", "The shareholders", "The tax authority"],
      answer: 0,
      wrong: { 1: "The auditor considers controls in its work but does not set them up.", 2: "Shareholders do not run the company's systems.", 3: "The tax authority has no role in a company's internal controls." },
      why: "Directors are responsible for the systems and controls of the company, including those that help prevent and detect fraud and error and safeguard assets.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5b-07", o: "a5b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. Directors should state whether applicable accounting standards have been followed and explain any material departure.\n2. Directors should disclose any material uncertainty about the company's ability to continue as a going concern.\nWhich is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also right: material going concern uncertainties must be disclosed.", 1: "Statement 1 is also right: compliance with standards and departures must be explained.", 3: "Both are duties of directors." },
      why: "Users need to know whether standards were followed and whether there is doubt about the company continuing, so directors must disclose both.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5b-08", o: "a5b", type: "mc", marks: 2, diff: 2,
      stem: "Kurt, a director of Lomond Ltd, signs the financial statements on behalf of the board without reading them or asking any questions. Which duty has he most clearly failed?",
      options: [
        "The duty to avoid conflicts of interest",
        "The duty to act within his powers",
        "The duty to declare an interest in a proposed contract",
        "The duty to use reasonable care, skill and diligence"
      ],
      answer: 3,
      wrong: { 0: "Nothing suggests his own interests conflict with the company's.", 1: "Signing for the board is within his authority.", 2: "No contract in which he has an interest is involved." },
      why: "A director must act with the care, skill and diligence reasonably expected of someone in the role; approving statements without reading them falls short.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5b-09", o: "a5b", type: "match", marks: 2, diff: 2,
      stem: "Is each task the responsibility of the directors or of the external auditor?",
      rows: [
        "Keeping the accounting records",
        "Reporting whether the statements give a true and fair view",
        "Designing internal controls",
        "Choosing the accounting policies"
      ],
      cols: ["Directors", "External auditor"],
      answer: [0, 1, 0, 0],
      why: "Records, controls and policies are the directors' responsibility. The auditor's job is to report independently on whether the statements give a true and fair view.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5b-10", o: "a5b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a responsibility of the directors?",
      options: [
        "Approving the financial statements",
        "Giving an independent opinion on the statements",
        "Keeping adequate accounting records",
        "Assessing whether the company is a going concern"
      ],
      answer: 1,
      wrong: { 0: "The board approves the statements.", 2: "Keeping adequate records is a legal duty of directors.", 3: "Directors must assess going concern." },
      why: "The independent opinion is given by the external auditor; directors cannot give an independent opinion on their own statements.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5b-11", o: "a5b", type: "mc", marks: 2, diff: 3,
      stem: "In March the directors of Selby Ltd decide to close the company and sell off its assets in the next few months. They are preparing statements for the year ended 31 December. What should they do?",
      options: [
        "Prepare the statements on the going concern basis as usual",
        "Not prepare any statements, as the company is closing",
        "Prepare on the going concern basis but omit the decision",
        "Not use the going concern basis, and disclose the basis used"
      ],
      answer: 3,
      wrong: { 0: "Once directors intend to liquidate, the going concern basis is inappropriate.", 1: "The legal duty to prepare statements continues.", 2: "Omitting the decision would mislead users and the basis would still be wrong." },
      why: "If, before the statements are approved, directors decide to liquidate or cease trading, the going concern basis must not be used; they use another basis and disclose it.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5b-12", o: "a5b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO actions by the directors of Lindqvist Ltd would breach their duties in preparing the financial statements?",
      options: [
        "Changing depreciation estimates each year to hit a profit target",
        "Asking the auditor how a new standard might affect them",
        "Leaving out a large legal claim against the company because it looks bad",
        "Applying the revaluation model consistently to all land and buildings",
        "Keeping sales invoices for the period the law requires"
      ],
      answer: [0, 2],
      wrong: { 1: "Seeking advice is sensible; responsibility still stays with the directors.", 3: "Consistent use of an allowed model is proper.", 4: "Keeping records as the law requires is a duty met, not breached." },
      why: "Estimates must be reasonable and unbiased, not set to reach a target, and leaving out a material item stops the statements giving a true and fair view.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5b-13", o: "a5b", type: "mc", marks: 2, diff: 1,
      stem: "Why does a director sign the statement of financial position?",
      options: [
        "To show that the auditor has agreed the figures",
        "To confirm each shareholder has read the statements",
        "To show that the board has approved the statements",
        "To transfer responsibility to the signing director alone"
      ],
      answer: 2,
      wrong: { 0: "The auditor gives a separate report; the signature is the board's.", 1: "Shareholders' reading is not confirmed by a director's signature.", 3: "The whole board remains responsible." },
      why: "The signature records that the board has approved the financial statements and accepts responsibility for them.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5b-14", o: "a5b", type: "mc", marks: 2, diff: 2,
      stem: "Rhea is a director of Calder Ltd and secretly owns the firm that supplies most of Calder's raw materials. Which duty does this situation most directly concern?",
      options: [
        "The duty to keep adequate accounting records",
        "The duty to avoid conflicts of interest",
        "The duty to prepare statements on time",
        "The duty to use consistent accounting policies"
      ],
      answer: 1,
      wrong: { 0: "Record keeping is not the issue raised by her ownership.", 2: "Timing of the statements is not affected by her ownership.", 3: "Accounting policies are not the issue here." },
      why: "Directors must avoid situations where their own interests conflict with the company's, and must declare such interests to the board.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5b-15", o: "a5b", type: "mc", marks: 2, diff: 2,
      stem: "When making accounting estimates, such as the useful life of machinery, directors must make judgements that are ________.\nWhich words correctly complete this sentence?",
      options: ["as low as possible", "the same as last year whatever happens", "chosen by the auditor", "reasonable and prudent"],
      answer: 3,
      wrong: { 0: "Deliberately low figures would be biased.", 1: "Estimates should be revised when circumstances change.", 2: "Estimates are the directors' responsibility." },
      why: "Estimates need care under uncertainty: reasonable, prudent and unbiased, and revised when new information shows the old estimate no longer holds.",
      rev: ["solve", "fact"]
    },
    {
      id: "a5b-16", o: "a5b", type: "match", marks: 2, diff: 1,
      stem: "Are these statements about the directors of a limited liability company true or false?",
      rows: [
        "They are responsible for preparing the financial statements",
        "They must keep adequate accounting records",
        "They must choose suitable accounting policies and apply them consistently",
        "They stay responsible for the statements when an auditor has reported on them"
      ],
      cols: ["True","False"],
      answer: [0,0,0,0],
      why: "All four are true. Preparing statements that give a true and fair view, keeping records and choosing policies are the directors' duties; the auditor gives an opinion but does not take over their responsibility.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: []
};
