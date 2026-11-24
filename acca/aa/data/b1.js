// ACCA AA part B1: Taking on an audit client. Original content (see acca/tools/FORMAT.md).
(window.ACCA_AA_DATA = window.ACCA_AA_DATA || {}).b1 = {
  lessons: {
    b1a: {
      cap: "Accept or not?",
      tldr: "Before taking on or keeping an audit, a firm checks ethics, competence and resources, the client's integrity and the risk it brings.",
      icon: "search",
      points: [
        { h: "Why check first", t: "Quality management (ISQM 1 and ISA 220) requires the firm to accept or continue a client only if it can do the work **properly**, **ethically** and without taking on **risk** it cannot manage." },
        { h: "Ethics and independence", t: "Can the firm comply with the **Code**? Look for **independence threats** (shares, family links, other services, fee levels) and **conflicts of interest** with existing clients." },
        { h: "Competence and resources", t: "Does the firm have staff with the right **skills and industry knowledge**, enough **time** to meet the client's **deadline**, and access to **experts** if needed?" },
        { h: "Integrity of the client", t: "What is known about the **integrity** of the owners, directors and those charged with governance? Sources: the **outgoing auditor**, press and public registers, banks and lawyers, background checks." },
        { h: "Risk and fee", t: "Weigh the **engagement risk**: financial trouble, a high-risk industry, aggressive management. Check the **fee** is enough to do a quality audit; a low fee is allowed only if quality does not suffer." },
        { h: "Identity checks", t: "Anti-money laundering rules require **customer due diligence** before the relationship starts: verify the client's **identity** and its **beneficial owners** from reliable sources, and keep records." },
        { h: "Continuance", t: "Each year, and whenever something significant changes, the firm decides again whether to **continue**: new integrity doubts, **unpaid fees**, a scope limitation last year, new threats to independence." }
      ],
      visual: {
        kind: "flow", title: "Accepting a new audit client",
        steps: [
          { h: "Ethics", t: "Independence, conflicts with existing clients" },
          { h: "Competence", t: "Skills, industry knowledge, time and staff" },
          { h: "Integrity and risk", t: "Who runs it, how risky it is, is the fee enough" },
          { h: "Clearance", t: "Professional enquiry of the outgoing auditor" },
          { h: "Preconditions", t: "Acceptable framework; management accepts its duties" },
          { h: "Decide", t: "Accept and agree terms, or decline" }
        ]
      },
      terms: [
        { t: "Client acceptance", d: "The firm's procedures for deciding whether to take on a new client or engagement." },
        { t: "Client continuance", d: "The firm's procedures for deciding whether to keep an existing client for another year." },
        { t: "Customer due diligence", d: "Anti-money laundering checks that verify a client's identity and who owns and controls it." },
        { t: "Beneficial owner", d: "The individual who ultimately owns or controls a client, directly or through other entities." },
        { t: "Engagement risk", d: "The risk to the firm of taking on an engagement, including loss of reputation or a claim against it." }
      ],
      example: {
        scenario: "Saltrowe Brewing Co asks Merrivane Lyle & Co to be its auditor. Saltrowe's chairman owns 60% of it through a company registered overseas. Saltrowe wants the audit finished within three weeks of its year end, in the firm's busiest month. One of Merrivane Lyle's managers is married to Saltrowe's sales director.",
        steps: [
          "Ethics: the manager's spouse is a director of the prospective client, so the manager could not work on the audit; check for any other links.",
          "Resources: can the firm staff a three-week audit in its busiest month without cutting quality?",
          "Identity: customer due diligence must identify the chairman as beneficial owner behind the overseas company.",
          "Integrity and risk: make background enquiries about the chairman and directors, and ask the outgoing auditor for clearance."
        ],
        answer: "Merrivane Lyle may accept only if it can keep the manager off the team, staff the audit properly, verify the owners and is satisfied about the client's integrity."
      },
      traps: [
        { wrong: "Acceptance checks are for new clients only.", right: "Continuance is reconsidered every year and when things change." },
        { wrong: "A low fee must be refused.", right: "It is allowed if the firm can still do the audit to the required standard." },
        { wrong: "A risky client must always be declined.", right: "The firm may accept if it can manage the risk with suitable staff and procedures." },
        { wrong: "Identity checks can wait until the audit starts.", right: "Customer due diligence is done before the relationship begins." }
      ],
      check: {
        q: "Which of these is a resource matter in deciding whether to accept an audit?",
        options: ["The client's share price", "Having staff free to meet the deadline", "The directors' hobbies"],
        answer: 1,
        why: "The firm must have enough suitably skilled staff, and time, to complete the audit properly by the client's deadline."
      }
    },
    b1b: {
      cap: "Preconditions",
      tldr: "An audit can start only if management uses an acceptable framework and accepts its responsibilities for the statements, controls and access.",
      icon: "layers",
      points: [
        { h: "What ISA 210 asks", t: "Before accepting, the auditor confirms the **preconditions for an audit** are present: an **acceptable financial reporting framework**, and management's **agreement** that it understands its responsibilities." },
        { h: "An acceptable framework", t: "The auditor judges whether the framework (such as IFRS) is acceptable, considering the **nature of the entity**, the **purpose** of the financial statements, the framework itself and what the **law** requires." },
        { h: "Responsibility one", t: "Management is responsible for **preparing the financial statements** in line with the framework, including fair presentation where that applies." },
        { h: "Responsibility two", t: "Management is responsible for the **internal control** it decides is needed to prepare statements free from material misstatement, whether due to **fraud or error**." },
        { h: "Responsibility three", t: "Management must give the auditor **access** to all relevant information, any **additional information** requested, and **unrestricted access** to people in the entity." },
        { h: "Why it matters", t: "An audit is carried out on the **premise** that management accepts these responsibilities. The auditor gives an opinion; it does **not** take over management's duties." },
        { h: "If they are missing", t: "The auditor discusses it with management and does **not accept** unless law or regulation requires it. Nor does it accept if management imposes a **scope limitation** that would lead to a **disclaimer** of opinion." }
      ],
      visual: {
        kind: "compare", title: "The preconditions for an audit",
        cols: ["What is needed", "If missing"],
        rows: [
          { h: "Framework", cells: ["An acceptable financial reporting framework", "Do not accept, unless law requires"] },
          { h: "Preparing statements", cells: ["Management accepts it prepares them", "Do not accept, unless law requires"] },
          { h: "Internal control", cells: ["Management accepts it runs controls", "Do not accept, unless law requires"] },
          { h: "Access", cells: ["Information and people, without restriction", "Do not accept, unless law requires"] }
        ]
      },
      terms: [
        { t: "Preconditions for an audit", d: "An acceptable financial reporting framework and management's agreement to the premise on which an audit is carried out." },
        { t: "Financial reporting framework", d: "The set of rules used to prepare financial statements, such as IFRS Accounting Standards." },
        { t: "Scope limitation", d: "A restriction that stops the auditor from obtaining the evidence it needs." },
        { t: "Disclaimer of opinion", d: "A report in which the auditor states it does not express an opinion because it could not obtain enough evidence." }
      ],
      example: {
        scenario: "The owner-manager of Fernhollow Kitchens Co asks Abbott Quayle LLP to audit it. He wants the statements prepared 'on whatever basis gives the bank the best picture' and says the auditors may not speak to the warehouse staff.",
        steps: [
          "Framework: a basis chosen to impress the bank is not an acceptable financial reporting framework.",
          "Access: barring the auditors from staff denies the unrestricted access to people that management must give.",
          "Two preconditions are missing; the firm discusses them with the owner-manager.",
          "Unless he agrees to use an acceptable framework and give full access, the firm does not accept."
        ],
        answer: "The preconditions are not present, so Abbott Quayle should decline unless they are put right."
      },
      traps: [
        { wrong: "The auditor takes on responsibility for the statements.", right: "Management prepares them; the auditor only gives an opinion." },
        { wrong: "Preconditions are checked after the audit starts.", right: "They are confirmed before the engagement is accepted." },
        { wrong: "A going concern doubt means the preconditions fail.", right: "Preconditions are about the framework and management's responsibilities, not trading results." },
        { wrong: "Restricted access can be left to the audit report.", right: "A restriction that would force a disclaimer means the audit is not accepted." }
      ],
      check: {
        q: "Which of these is a precondition for an audit under ISA 210?",
        options: ["A profitable year", "An acceptable financial reporting framework", "An internal audit function"],
        answer: 1,
        why: "ISA 210 requires an acceptable financial reporting framework and management's agreement to its responsibilities."
      }
    },
    b1c: {
      cap: "Winning the audit",
      tldr: "A firm tenders, runs acceptance checks with clearance from the outgoing auditor, then confirms its appointment and agrees terms.",
      icon: "handshake",
      points: [
        { h: "Tendering", t: "A company often invites firms to **tender**. A proposal sets out the firm's **experience**, the **team**, the **audit approach**, the **timetable** and the **fee** and how it is worked out." },
        { h: "Low fees", t: "**Lowballing** is quoting a very low fee to win the work. It is not banned, but it threatens **due care**: the firm must still give the audit enough time and skill, and be open about the basis of the fee." },
        { h: "Ask the client first", t: "The prospective auditor asks the client's **permission** to contact the outgoing auditor. If the client **refuses**, the firm should **decline** the appointment." },
        { h: "Professional clearance", t: "The prospective auditor writes to the outgoing auditor asking whether there are any **professional reasons** it should not accept. The outgoing auditor first asks the client's **permission** to reply." },
        { h: "The reply", t: "With permission, the outgoing auditor **honestly** tells the new firm of matters such as disagreements or integrity doubts. If permission is refused it **says so**, and the new firm normally **declines**. With no reply, it writes again, setting a deadline." },
        { h: "After accepting", t: "The new auditor checks that the outgoing auditor's **removal or resignation** was proper and that its own **appointment is valid** (usually by the members), completes identity checks and sends an **engagement letter**." },
        { h: "No handover of files", t: "The outgoing auditor is **not required** to hand over its working papers, though it should give reasonable help, such as answering enquiries on opening balances." }
      ],
      visual: {
        kind: "flow", title: "From invitation to appointment",
        steps: [
          { h: "Tender", t: "Proposal: team, approach, timetable, fee" },
          { h: "Client permission", t: "To contact the outgoing auditor; refusal means decline" },
          { h: "Clearance letter", t: "Any professional reason not to accept?" },
          { h: "Decide", t: "Weigh the reply with the other acceptance checks" },
          { h: "Appointment", t: "Check removal and appointment are valid" },
          { h: "Engagement letter", t: "Agree the terms before work starts" }
        ]
      },
      terms: [
        { t: "Tender", d: "A formal proposal by an audit firm, in competition with others, to win an engagement." },
        { t: "Lowballing", d: "Quoting a fee well below the market rate to win an engagement." },
        { t: "Professional clearance", d: "The prospective auditor's enquiry of the outgoing auditor about any reason it should not accept the appointment." },
        { t: "Outgoing auditor", d: "The auditor who is being replaced." }
      ],
      example: {
        scenario: "Harcourt Venn & Co is invited to replace the auditor of Mossquill Paints Co. Mossquill's directors gave permission to contact the outgoing auditor, whose reply says it resigned because the directors refused to let it see the board minutes.",
        steps: [
          "Harcourt Venn had the client's permission, so it was right to write for clearance.",
          "The reply reveals a past restriction on access to key records.",
          "That suggests management may not give the unrestricted access a precondition needs, and raises integrity doubts.",
          "Harcourt Venn should raise the matter with the directors and accept only if it is satisfied that full access will be given."
        ],
        answer: "The clearance reply is a serious warning; unless the access problem is resolved, Harcourt Venn should decline."
      },
      traps: [
        { wrong: "The new firm may contact the old auditor without asking.", right: "It needs the client's permission first; a refusal means decline." },
        { wrong: "The old auditor must hand over its files.", right: "It need not hand over working papers, though it should help reasonably." },
        { wrong: "Lowballing is prohibited.", right: "It is allowed if quality is not harmed and the fee basis is clear." },
        { wrong: "Once clearance is received, the audit can start.", right: "The firm still checks its appointment is valid and agrees an engagement letter." }
      ],
      check: {
        q: "A prospective client refuses permission for the firm to contact its outgoing auditor. The firm should:",
        options: ["accept anyway", "decline the appointment", "contact the auditor in secret"],
        answer: 1,
        why: "Without permission the firm cannot make the professional enquiry, and the refusal itself is a warning sign, so it should decline."
      }
    },
    b1d: {
      cap: "Engagement letter",
      tldr: "The engagement letter records the agreed terms of the audit, so client and auditor agree on its scope and on who is responsible for what.",
      icon: "book",
      points: [
        { h: "Why a letter", t: "ISA 210 requires the terms to be **agreed in writing** before work starts, usually in an **engagement letter**. It avoids **misunderstanding**, narrows the **expectation gap**, and forms the **contract** between firm and client." },
        { h: "Who agrees it", t: "The auditor agrees the terms with **management or those charged with governance**, as appropriate, before the audit begins." },
        { h: "Must include", t: "The **objective and scope** of the audit; the **auditor's responsibilities**; **management's responsibilities**; the **financial reporting framework**; the expected **form and content of reports**, noting they may differ in some cases." },
        { h: "Often includes", t: "The **fee** and how it is billed; the **timetable** and planning arrangements; the **inherent limitations** of an audit; expected **written representations**; the involvement of **experts** or other auditors; any limit on liability." },
        { h: "Recurring audits", t: "Each year the auditor considers whether the terms need **revising** or the client **reminding**: for example after a change in **senior management** or **ownership**, in the **size or nature** of the business, or in the law or framework." },
        { h: "Requests to change", t: "If the client asks to change to a **lower level of assurance**, the auditor agrees only with a **reasonable justification**, such as a change in the client's needs. A wish to avoid an **adverse finding** is not one." },
        { h: "If change is refused", t: "If the auditor will not agree a change and management will not let the audit continue, the auditor **withdraws** where the law allows and considers any duty to **report** the circumstances." }
      ],
      visual: {
        kind: "compare", title: "What the engagement letter covers",
        cols: ["Required by ISA 210", "Often added"],
        rows: [
          { h: "Scope", cells: ["Objective and scope of the audit", "Timetable and planning arrangements"] },
          { h: "Responsibilities", cells: ["The auditor's and management's", "Written representations expected"] },
          { h: "Reporting", cells: ["Framework; form and content of reports", "Inherent limitations of an audit"] },
          { h: "Money", cells: ["Not required", "Fee and billing basis"] }
        ]
      },
      terms: [
        { t: "Engagement letter", d: "A written record of the agreed terms of an audit engagement." },
        { t: "Expectation gap", d: "The difference between what users think an audit does and what it actually does." },
        { t: "Recurring audit", d: "An audit of a client the firm audited the year before." },
        { t: "Inherent limitations", d: "Features of an audit, such as testing samples and using judgement, that mean it cannot give absolute assurance." }
      ],
      example: {
        scenario: "Wyncroft Tools Co has been audited by Penrallow Dorsey LLP for five years under the same engagement letter. This year a private equity investor bought 70% of Wyncroft and appointed a new finance director.",
        steps: [
          "Recurring audit: ISA 210 asks whether circumstances require the terms to be revised or the client reminded.",
          "A change in ownership and in senior management are signs that the terms should be revisited.",
          "The new finance director may not know what the audit covers or what management is responsible for.",
          "Penrallow Dorsey sends a revised engagement letter and agrees it with Wyncroft before the audit starts."
        ],
        answer: "Issue a revised engagement letter this year, agreed before work begins."
      },
      traps: [
        { wrong: "The fee must be stated by ISA 210.", right: "Fees are usually included but are not one of the required contents." },
        { wrong: "A new letter is needed every year.", right: "The auditor considers each year whether to revise the terms or remind the client." },
        { wrong: "The client can always switch to a review.", right: "Only with a reasonable justification; avoiding a bad finding is not one." },
        { wrong: "The letter is agreed once the audit is under way.", right: "Terms are agreed before the audit begins." }
      ],
      check: {
        q: "When should the terms of an audit engagement be agreed?",
        options: ["After the audit report is signed", "Before the audit work begins", "At the final review"],
        answer: 1,
        why: "ISA 210 requires the terms to be agreed, usually in an engagement letter, before the audit work starts."
      }
    }
  },
  questions: [
    // b1a: acceptance and continuance checks
    {
      id: "b1a-01", o: "b1a", type: "mc", marks: 2, diff: 1,
      stem: "What is the main purpose of a firm's client acceptance procedures?",
      options: [
        "To agree the audit fee with the client's directors",
        "To set materiality for the audit before any work starts",
        "To test the client's internal controls early",
        "To take on only work it can do well and ethically"
      ],
      answer: 3,
      wrong: { 0: "Fees are agreed later, in the engagement terms.", 1: "Materiality is set during planning, after acceptance.", 2: "Tests of controls are part of the audit, not acceptance." },
      why: "Quality management requires a firm to accept or continue only engagements it is competent to do, can do ethically, and where it has considered the client's integrity and the risk involved.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-02", o: "b1a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are ethical matters a firm considers before accepting a new audit client?",
      options: [
        "Agreeing materiality with the directors",
        "Threats to independence from existing links with the client",
        "Choosing the sample sizes for receivables",
        "Conflicts of interest with the firm's existing clients",
        "Drafting the detailed audit plan"
      ],
      answer: [1, 3],
      wrong: { 0: "Materiality is set by the auditor during planning, not agreed at acceptance.", 2: "Sample sizes are decided during the audit.", 4: "The audit plan follows acceptance." },
      why: "Before accepting, the firm checks it can comply with the Code: independence threats such as shares, family links or other services, and conflicts with clients it already acts for.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-03", o: "b1a", type: "mc", marks: 2, diff: 2,
      stem: "Ravelsey & Pike has been asked to audit an insurance company. None of its staff has worked on insurance clients, and the audit would fall in its busiest month. What should the firm do?",
      options: [
        "Accept, as audit skills are the same in every industry",
        "Accept, and let the junior staff learn as they go",
        "Accept only if it can obtain the skills and staff",
        "Decline every engagement in an unfamiliar industry"
      ],
      answer: 2,
      wrong: { 0: "Specialised industries need specific knowledge to identify their risks.", 1: "Relying on inexperienced staff to learn on the job falls short of competence and due care.", 3: "The firm need not decline if it can obtain the expertise and resources, for example by hiring or using an expert." },
      why: "A firm accepts an engagement only if it has, or can obtain, the competence, capabilities and resources to do it properly and on time.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-04", o: "b1a", type: "mc", marks: 2, diff: 2,
      stem: "Background checks on the prospective audit client Hexworth Leisure Co show that its managing director was disqualified as a director of another company for fraudulent trading. What does this mainly bear on?",
      options: [
        "The firm's independence from the client",
        "The competence of the audit team",
        "The acceptability of the reporting framework",
        "The integrity of the client's management"
      ],
      answer: 3,
      wrong: { 0: "The disqualification says nothing about the firm's own relationships with the client.", 1: "It concerns the client's director, not the audit team.", 2: "The framework is a separate precondition." },
      why: "A firm must consider the integrity of a client's owners and management before accepting. A history of fraud greatly raises the risk of misstatement and to the firm's reputation.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-05", o: "b1a", type: "mc", marks: 2, diff: 1,
      stem: "Under anti-money laundering rules, customer due diligence on a new audit client requires the firm to ________.\nWhich words correctly complete this sentence?",
      options: [
        "verify the identity of the client and its beneficial owners",
        "obtain a reference from the client's bank manager",
        "check the client's tax returns for each of the last five years",
        "confirm that the client has no outstanding debts"
      ],
      answer: 0,
      wrong: { 1: "A bank reference does not verify identity or beneficial ownership.", 2: "Tax returns are not part of identity checks.", 3: "Clients may have debts; that is not a due diligence test." },
      why: "Customer due diligence means identifying the client and the individuals who ultimately own or control it, and verifying this from reliable, independent sources before the relationship begins.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-06", o: "b1a", type: "match", marks: 2, diff: 2,
      stem: "Match each fact about a prospective audit client to the acceptance matter it mainly raises.",
      rows: [
        "The firm's audit partner's sister owns 30% of the client",
        "The client wants the audit finished in three weeks, in the firm's busiest period",
        "Press reports allege the client's chairman has bribed officials",
        "The client sells crypto-assets, which none of the firm's staff understands"
      ],
      cols: ["Ethics and independence", "Competence and resources", "Integrity of management"],
      answer: [0, 1, 2, 1],
      why: "A relative's large shareholding threatens independence; a tight deadline and an unfamiliar specialism are questions of resources and competence; bribery allegations go to the integrity of management.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-07", o: "b1a", type: "mc", marks: 2, diff: 2,
      stem: "Which statement about quoting an audit fee below the usual market rate is correct?",
      options: [
        "It is never allowed under the Code",
        "It is allowed only for clients that are not companies",
        "It is allowed if the client signs a waiver",
        "It is allowed if audit quality does not suffer"
      ],
      answer: 3,
      wrong: { 0: "The Code does not ban low fees as such.", 1: "The type of client does not decide whether a low fee is allowed.", 2: "A waiver cannot protect audit quality." },
      why: "A low fee creates a self-interest threat to professional competence and due care. It is acceptable only if the firm still gives the audit enough time and skill to meet the ISAs.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-08", o: "b1a", type: "mc", marks: 2, diff: 1,
      stem: "When should a firm consider whether to continue with an existing audit client?",
      options: [
        "Only when the client asks for a new fee",
        "Only once every five years",
        "Every year, and on significant changes",
        "Only when the engagement partner changes"
      ],
      answer: 2,
      wrong: { 0: "A fee request is only one possible trigger.", 1: "There is no five-year cycle: continuance is considered every year.", 3: "A partner change is only one possible trigger." },
      why: "Continuance is evaluated for every recurring engagement and again whenever new information arises that might have led the firm to decline it at the start.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-09", o: "b1a", type: "mr", marks: 2, diff: 2,
      stem: "The firm is deciding whether to continue as auditor of Tolhurst Cables Co. Which TWO facts most call continuance into question?",
      options: [
        "Management refused access to key records during last year's audit",
        "Revenue grew by 5%, in line with the budget",
        "The company moved to a larger office in the same town",
        "Fees from the last two audits are still unpaid",
        "The finance director asked for the audit to start a week earlier"
      ],
      answer: [0, 3],
      wrong: { 1: "Growth in line with budget raises no concern about continuing.", 2: "Moving office is not a continuance matter.", 4: "A small change to the timetable can normally be managed." },
      why: "A past restriction on access raises doubts about management's integrity and the preconditions, and unpaid fees create a self-interest threat. Both must be weighed before continuing.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-10", o: "b1a", type: "mc", marks: 2, diff: 3,
      stem: "Kinsella Marine Co, a prospective audit client, has made losses for two years and its bank loan is due for renewal. Which statement is correct?",
      options: [
        "The firm may accept if it can manage the higher risk",
        "The firm must decline, as the client may not be a going concern",
        "The firm may accept only if the bank guarantees the audit fee",
        "The firm may accept only if the directors promise an unmodified opinion"
      ],
      answer: 0,
      wrong: { 1: "Financial difficulty raises risk but does not by itself require the firm to decline.", 2: "A bank guarantee of fees is not a requirement and would not manage audit risk.", 3: "No opinion can be promised in advance; that would breach objectivity." },
      why: "Financial difficulty increases engagement risk. The firm weighs that risk and may accept if it can respond to it, for example with experienced staff and extra work on going concern.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-11", o: "b1a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct?\n(1) Acceptance procedures apply only to new clients, not to existing ones.\n(2) Before accepting, the firm must consider whether it can comply with ethical requirements, including independence.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false: existing clients are reconsidered each year under continuance procedures.", 2: "Statement 1 is false, so both cannot be correct.", 3: "Statement 2 is correct: ethics is a core acceptance check." },
      why: "Quality management covers both acceptance of new clients and continuance of existing ones, and in both the firm considers whether it can meet the ethical requirements, including independence.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-12", o: "b1a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT normally considered before accepting a new audit client?",
      options: [
        "The integrity of the client's directors",
        "Whether the firm has staff with the right skills",
        "The political views of the client's directors",
        "Any threats to the firm's independence"
      ],
      answer: 2,
      wrong: { 0: "Management's integrity is a key acceptance matter.", 1: "Competence and resources are a key acceptance matter.", 3: "Independence is a key acceptance matter." },
      why: "Acceptance looks at ethics and independence, competence and resources, and the client's integrity and risk. Directors' personal political views are not relevant.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-13", o: "b1a", type: "mc", marks: 2, diff: 1,
      stem: "Which source is best placed to tell a prospective auditor whether there are professional reasons why it should not accept the appointment?",
      options: [
        "The client's own directors",
        "The client's largest customer",
        "The client's published annual report",
        "The outgoing auditor"
      ],
      answer: 3,
      wrong: { 0: "Directors may not disclose disputes or problems that reflect badly on them.", 1: "A customer has no knowledge of the audit relationship.", 2: "The annual report does not explain why the auditor is changing." },
      why: "The outgoing auditor knows the client and the history of the audit, so the prospective auditor asks it, with the client's permission, about any professional reason not to accept.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-14", o: "b1a", type: "mc", marks: 2, diff: 2,
      stem: "After its acceptance checks, Brackwyn Ogden LLP concludes that it cannot comply with the independence rules for a prospective client, and no safeguard would help. What should it do?",
      options: [
        "Decline the engagement",
        "Accept, and disclose the threat in the audit report",
        "Accept, and ask the client to sign a waiver",
        "Accept, using only junior staff on the audit"
      ],
      answer: 0,
      wrong: { 1: "Disclosure does not make an unacceptable threat acceptable.", 2: "A client cannot waive the firm's independence.", 3: "Changing staff levels does not deal with a threat to the firm itself." },
      why: "If threats to independence cannot be eliminated or reduced to an acceptable level, the firm must decline the engagement.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1a-15", o: "b1a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about accepting audit clients true or false?",
      rows: [
        "Identity evidence on the client is obtained before the relationship starts",
        "A firm may accept a client it believes lacks integrity if the fee is high enough",
        "Resources include having enough time to finish by the client's deadline",
        "A firm need not check for conflicts with existing clients before accepting"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Customer due diligence comes before the relationship, and resources include time. A high fee never justifies a client lacking integrity, and conflicts with existing clients must be checked first.",
      rev: ['solve', 'fact']
    },
    // b1b: preconditions for an audit
    {
      id: "b1b-01", o: "b1b", type: "mc", marks: 2, diff: 1,
      stem: "Under ISA 210, the preconditions for an audit are that management uses an acceptable financial reporting framework and ________.\nWhich words correctly complete this sentence?",
      options: [
        "has an internal audit function",
        "accepts its responsibilities",
        "has made a profit for the year",
        "has paid last year's audit fee"
      ],
      answer: 1,
      wrong: { 0: "An internal audit function is not a precondition.", 2: "A loss-making company can be audited.", 3: "Fees are a commercial matter, not a precondition." },
      why: "The two preconditions are an acceptable framework and management's agreement that it acknowledges and understands its responsibilities, on which the audit is based.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1b-02", o: "b1b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are responsibilities management must acknowledge before an audit is accepted?",
      options: [
        "Preparing the financial statements in line with the framework",
        "Detecting every fraud in the business",
        "Setting the materiality level for the audit",
        "The internal control needed for statements free from material misstatement",
        "Designing the auditor's procedures"
      ],
      answer: [0, 3],
      wrong: { 1: "No one can detect every fraud; management's duty is to have suitable controls.", 2: "Materiality is set by the auditor.", 4: "Audit procedures are the auditor's responsibility." },
      why: "Management acknowledges responsibility for preparing the statements, for the internal control it needs to prepare them free from material misstatement, and for giving the auditor access.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1b-03", o: "b1b", type: "mc", marks: 2, diff: 1,
      stem: "Management must agree to give the auditor access to all relevant information, any additional information requested, and ________.\nWhich words correctly complete this sentence?",
      options: [
        "a copy of next year's budget",
        "a seat at board meetings",
        "access to the directors' personal bank accounts",
        "unrestricted access to people in the entity"
      ],
      answer: 3,
      wrong: { 0: "A budget may be requested as information, but it is not the third element named.", 1: "The auditor does not need a seat on the board.", 2: "Directors' personal accounts are outside the entity's records." },
      why: "The third responsibility is to give the auditor access to information, additional information requested, and unrestricted access to people within the entity from whom evidence is needed.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1b-04", o: "b1b", type: "mc", marks: 2, diff: 2,
      stem: "The preconditions for an audit are not present for a prospective client, and no law requires the firm to act. What should the auditor do?",
      options: [
        "Accept, and qualify the opinion",
        "Accept, and explain the problem in the engagement letter",
        "Not accept unless it is put right",
        "Accept, but do extra work on internal controls"
      ],
      answer: 2,
      wrong: { 0: "The audit should not be accepted in the first place.", 1: "Recording the problem does not make the audit possible.", 3: "Extra work cannot replace management's acceptance of its responsibilities." },
      why: "ISA 210 requires the auditor to discuss missing preconditions with management and not to accept the engagement unless required to by law or regulation.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1b-05", o: "b1b", type: "mc", marks: 2, diff: 2,
      stem: "A prospective client says it will not let the auditor see any records of its overseas branch, which holds most of its assets. The auditor expects this would lead to a disclaimer of opinion. What does ISA 210 require?",
      options: [
        "Accept, and plan to disclaim the opinion",
        "Accept, and rely on management's word for the branch",
        "Accept, and test only the head office records",
        "Not accept, unless law or regulation requires it"
      ],
      answer: 3,
      wrong: { 0: "The auditor should not knowingly accept an audit it expects to disclaim.", 1: "Management's word is not sufficient evidence for most of the assets.", 2: "Testing only part of the business would not support an opinion." },
      why: "If management imposes a limitation on scope in the proposed terms that would lead to a disclaimer, the auditor does not accept the engagement unless required to by law or regulation.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1b-06", o: "b1b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is relevant when the auditor decides whether a financial reporting framework is acceptable?",
      options: [
        "The audit fee",
        "The purpose of the financial statements",
        "The location of the head office",
        "The auditor's own preferred accounting standards"
      ],
      answer: 1,
      wrong: { 0: "The fee does not affect whether a framework is acceptable.", 2: "Location is not one of the factors.", 3: "Acceptability depends on the entity and users, not the auditor's preference." },
      why: "The auditor considers the nature of the entity, the purpose of the financial statements, the nature of the framework and whether law or regulation prescribes it.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1b-07", o: "b1b", type: "match", marks: 2, diff: 2,
      stem: "Is each of the following a precondition for an audit under ISA 210?",
      rows: [
        "Management uses an acceptable financial reporting framework",
        "Management agrees to give the auditor unrestricted access to staff",
        "Management agrees to pay the audit fee in advance",
        "The auditor has already tested the internal controls"
      ],
      cols: ["Yes", "No"],
      answer: [0, 0, 1, 1],
      why: "The preconditions are an acceptable framework and management's acknowledgement of its responsibilities, including access to people. Payment terms and audit testing are not preconditions.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1b-08", o: "b1b", type: "mc", marks: 2, diff: 2,
      stem: "During acceptance talks, the managing director of Pellbury Optics Co tells Ashworth Teal LLP that its auditors will not be allowed to speak to the sales team. Which precondition is affected?",
      options: [
        "An acceptable financial reporting framework",
        "Management's responsibility for preparing the statements",
        "Management's responsibility for internal control",
        "Management's agreement to give access to people"
      ],
      answer: 3,
      wrong: { 0: "Nothing suggests the framework is unacceptable.", 1: "The restriction is not about preparing the statements.", 2: "The restriction is not about internal control." },
      why: "Management must give the auditor unrestricted access to people in the entity from whom evidence is needed. Barring the sales team breaks that precondition.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1b-09", o: "b1b", type: "mc", marks: 2, diff: 1,
      stem: "Where is management's agreement to its responsibilities normally recorded?",
      options: [
        "In the auditor's report",
        "In the minutes of the general meeting",
        "In the audit working papers only",
        "In the audit engagement letter"
      ],
      answer: 3,
      wrong: { 0: "The auditor's report describes responsibilities but is not where management agrees to them.", 1: "Shareholders do not record management's agreement.", 2: "Working papers record the auditor's work, not the agreed terms." },
      why: "The agreed terms of the engagement, including management's responsibilities, are recorded in writing, normally in an engagement letter.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1b-10", o: "b1b", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following statements is/are correct?\n(1) If law requires the audit, the auditor may have to accept it even if a precondition is missing.\n(2) Once the audit is accepted, responsibility for the financial statements passes to the auditor.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: management stays responsible for the statements.", 2: "Statement 2 is false, so both cannot be correct.", 3: "Statement 1 is correct: ISA 210 makes an exception where law or regulation requires acceptance." },
      why: "ISA 210 lets law or regulation override the bar on accepting. Management is always responsible for the statements; the auditor only gives an opinion on them.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1b-11", o: "b1b", type: "mc", marks: 2, diff: 2,
      stem: "Why does ISA 210 require management to acknowledge its responsibilities before the audit is accepted?",
      options: [
        "So the auditor can prepare the statements for management",
        "Because the auditor is responsible for internal control",
        "Because the audit is based on that premise",
        "So that management can decide the scope of the audit"
      ],
      answer: 2,
      wrong: { 0: "The auditor does not prepare the statements.", 1: "Internal control is management's responsibility.", 3: "The auditor, not management, decides the scope needed." },
      why: "An audit in line with the ISAs is conducted on the premise that management has acknowledged its responsibilities; without that, the opinion has no proper basis.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1b-12", o: "b1b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT one of the responsibilities management acknowledges under ISA 210?",
      options: [
        "Designing the audit procedures",
        "Preparing the financial statements",
        "Internal control over financial reporting",
        "Giving the auditor access to information"
      ],
      answer: 0,
      wrong: { 1: "Preparing the statements is management's responsibility.", 2: "Internal control is management's responsibility.", 3: "Giving access is management's responsibility." },
      why: "Management acknowledges responsibility for the statements, internal control and access. Designing audit procedures is the auditor's job.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1b-13", o: "b1b", type: "mc", marks: 2, diff: 2,
      stem: "The owner of Grindwell Bikes Co wants its financial statements prepared 'on whatever basis looks best to the bank'. What follows for the audit?",
      options: [
        "The framework precondition is not met, so the firm should not accept unless it is put right",
        "The access precondition is not met, so the firm should not accept unless it is put right",
        "The preconditions are met, provided the bank agrees to the basis",
        "The preconditions are met, but the opinion will need to be modified"
      ],
      answer: 0,
      wrong: { 1: "Nothing in the owner's request restricts the auditor's access to information or people.", 2: "The bank's agreement does not make a basis chosen to impress it an acceptable framework.", 3: "The problem must be solved before acceptance, not left to the report." },
      why: "A basis chosen to give the best impression is not an acceptable financial reporting framework, so one of the preconditions for an audit is not present.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1b-14", o: "b1b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following mean that the preconditions for an audit are NOT present?",
      options: [
        "The directors refuse to accept responsibility for internal control",
        "The client has a weak internal audit function",
        "The client made a loss this year",
        "Management will not let the auditor see the board minutes",
        "The client's year end is 31 December"
      ],
      answer: [0, 3],
      wrong: { 1: "A weak internal audit function affects risk, not the preconditions.", 2: "A loss does not stop an audit.", 4: "The year end has no bearing on the preconditions." },
      why: "Refusing responsibility for internal control and restricting access to records are failures of management's acknowledged responsibilities, so the preconditions are not met.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1b-15", o: "b1b", type: "match", marks: 2, diff: 3,
      stem: "Are the following statements about the preconditions for an audit true or false?",
      rows: [
        "They are confirmed before the engagement is accepted",
        "A doubt about going concern means they are not present",
        "Management's responsibility covers the internal control it decides is needed",
        "A scope limitation that would force a disclaimer is acceptable if the fee is high"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Preconditions are confirmed at acceptance and include the internal control management decides it needs. Going concern doubts do not remove them, and no fee justifies accepting a disclaimer-forcing limitation.",
      rev: ['solve', 'fact']
    },
    // b1c: steps to winning and taking up an appointment
    {
      id: "b1c-01", o: "b1c", type: "mc", marks: 2, diff: 1,
      stem: "What should a prospective auditor do before contacting the outgoing auditor?",
      options: [
        "Agree the audit fee with the client",
        "Ask the client's permission to make contact",
        "Send the client an engagement letter",
        "Start planning the audit"
      ],
      answer: 1,
      wrong: { 0: "Fees are agreed only once the firm decides to accept.", 2: "The engagement letter follows acceptance.", 3: "Planning starts after acceptance." },
      why: "The outgoing auditor owes the client confidentiality, so the prospective auditor first asks the client's permission to contact it.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-02", o: "b1c", type: "mc", marks: 2, diff: 1,
      stem: "The directors of Ambrose Lacey Co refuse to let a prospective auditor contact their outgoing auditor. What should the prospective auditor do?",
      options: [
        "Contact the outgoing auditor anyway",
        "Accept, and ask again after appointment",
        "Decline the appointment",
        "Accept, with a higher fee for the risk"
      ],
      answer: 2,
      wrong: { 0: "Contacting it without permission would breach confidentiality expectations.", 1: "The enquiry is needed before deciding, not after.", 3: "A higher fee does not remove the warning sign." },
      why: "Without permission the firm cannot find out whether there are professional reasons not to accept, and the refusal itself suggests something may be hidden, so it should decline.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-03", o: "b1c", type: "mc", marks: 2, diff: 2,
      stem: "The outgoing auditor of Ivell Ceramics Co receives a letter of professional enquiry from a prospective auditor. What should it do first?",
      options: [
        "Reply in full at once",
        "Send its working papers to the new firm",
        "Ignore the letter until its own unpaid fees are settled",
        "Ask the client's permission to discuss its affairs"
      ],
      answer: 3,
      wrong: { 0: "It needs the client's permission before disclosing the client's affairs.", 1: "It is not required to hand over working papers.", 2: "Unpaid fees do not justify ignoring a professional enquiry." },
      why: "The outgoing auditor's duty of confidentiality means it must obtain the client's permission before discussing the client's affairs with the proposed auditor.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-04", o: "b1c", type: "mc", marks: 2, diff: 2,
      stem: "The client refuses to let its outgoing auditor reply to a prospective auditor's enquiry. What should the outgoing auditor do?",
      options: [
        "Reply anyway, as the profession comes first",
        "Say nothing at all to the prospective auditor about the matter",
        "Tell the prospective auditor that permission was refused",
        "Report the client to ACCA"
      ],
      answer: 2,
      wrong: { 0: "Replying in detail without permission would breach confidentiality.", 1: "Silence leaves the new firm without the warning it needs.", 3: "Refusing permission is not misconduct for ACCA to act on." },
      why: "The outgoing auditor tells the prospective auditor that permission has been refused, without giving details. The refusal is a serious warning, and the new firm would normally decline.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-05", o: "b1c", type: "mr", marks: 2, diff: 2,
      stem: "With the client's permission, what should the outgoing auditor's reply to a professional enquiry contain? Select TWO.",
      options: [
        "Any matters the new firm should know before deciding",
        "A copy of all its working papers",
        "Whether there are professional reasons not to accept",
        "Its view of the fee the new firm should charge",
        "The client's budget for next year"
      ],
      answer: [0, 2],
      wrong: { 1: "Working papers belong to the outgoing auditor and need not be handed over.", 3: "Fees are for the new firm to decide.", 4: "The client's budget is not relevant to clearance." },
      why: "The reply honestly sets out any professional reasons against accepting and any matters, such as disagreements or doubts about integrity, the new firm should know.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-06", o: "b1c", type: "mc", marks: 2, diff: 2,
      stem: "Having decided to accept, what should a new auditor check about the change of auditor?",
      options: [
        "That the change of auditor was valid",
        "That the client's share price has not fallen",
        "That the outgoing auditor's fee was higher",
        "That the outgoing auditor has written off its fees"
      ],
      answer: 0,
      wrong: { 1: "The share price has no bearing on the appointment.", 2: "The old fee does not affect whether the appointment is valid.", 3: "Unpaid fees of the old auditor do not make the appointment invalid." },
      why: "The new auditor checks that the outgoing auditor's removal or resignation followed the proper procedures and that its own appointment, usually by the members, is valid.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-07", o: "b1c", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following would usually appear in an audit firm's tender proposal?",
      options: [
        "The audit opinion the firm expects to give",
        "The proposed fee and how it is worked out",
        "A promise that no matter will be reported",
        "The audit approach and the team who will do it",
        "Materiality agreed with the directors"
      ],
      answer: [1, 3],
      wrong: { 0: "No opinion can be promised before the audit is done.", 2: "Promising not to report matters would breach the auditor's duties.", 4: "Materiality is the auditor's judgement, not agreed with directors." },
      why: "A tender sets out the firm's experience, the team, its audit approach, the timetable and the fee and its basis, so the client can compare firms.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-08", o: "b1c", type: "match", marks: 2, diff: 2,
      stem: "Does each step happen before or after the firm decides to accept the audit?",
      rows: [
        "Ask the client's permission to contact the outgoing auditor",
        "Write to the outgoing auditor for professional clearance",
        "Check that the outgoing auditor's removal was valid",
        "Send the engagement letter"
      ],
      cols: ["Before accepting", "After accepting"],
      answer: [0, 0, 1, 1],
      why: "Permission and clearance inform the decision to accept. Confirming the validity of the change and agreeing terms in an engagement letter follow the decision, before work starts.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-09", o: "b1c", type: "mc", marks: 2, diff: 1,
      stem: "Quoting an audit fee well below the market rate in order to win the work is called ________.\nWhich word correctly completes this sentence?",
      options: ["fee dependence", "lowballing", "contingent pricing", "tendering"],
      answer: 1,
      wrong: { 0: "Fee dependence is reliance on one client's fees.", 2: "A contingent fee depends on the result of the work.", 3: "Tendering is competing for work, not the low fee itself." },
      why: "Lowballing is quoting a very low fee to win an engagement. It is allowed only if the firm still does the work to the required standard.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-10", o: "b1c", type: "mc", marks: 2, diff: 1,
      stem: "Why does a prospective auditor contact the outgoing auditor?",
      options: [
        "To learn of any reason not to accept",
        "To agree how to split the audit fee",
        "To obtain the client's financial statements",
        "To ask the outgoing auditor to stay on"
      ],
      answer: 0,
      wrong: { 1: "The outgoing auditor has no share in the new fee.", 2: "The statements come from the client, not the old auditor.", 3: "The purpose is to inform the new firm's decision, not to reverse the change." },
      why: "Professional clearance lets the prospective auditor learn of any matters, such as disputes or doubts about management, that might mean it should not accept.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-11", o: "b1c", type: "mc", marks: 2, diff: 3,
      stem: "Hollimer Marsh LLP receives a clearance reply saying the outgoing auditor resigned because the directors of Tarvelle Croft Co would not let it see the board minutes. Tarvelle Croft's directors now say they will give the new auditor full access. Which response by Hollimer Marsh is appropriate?",
      options: [
        "Accept, as the problem was with the old auditor",
        "Accept, and plan to qualify the opinion",
        "Accept only if enquiries satisfy it that full access will be given",
        "Ignore the reply, as it may be biased"
      ],
      answer: 2,
      wrong: { 0: "The restriction was imposed by the client, so it is likely to recur.", 1: "Knowingly accepting a restricted audit is not acceptable.", 3: "The reply is exactly the information the clearance process seeks." },
      why: "A past refusal of access to key records raises doubts about management's integrity and the preconditions for an audit. The directors' promise is not enough on its own: the firm accepts only if satisfied it will have unrestricted access, and declines if not.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-12", o: "b1c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct?\n(1) The prospective auditor must ask the client's permission before contacting the outgoing auditor.\n(2) The outgoing auditor needs the client's permission before discussing the client's affairs with the prospective auditor.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: the outgoing auditor owes the client confidentiality.", 1: "Statement 1 is also correct: permission is sought before any contact.", 3: "Both statements are correct." },
      why: "Both firms respect client confidentiality: the prospective auditor asks permission to make contact, and the outgoing auditor asks permission before replying.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-13", o: "b1c", type: "mc", marks: 2, diff: 1,
      stem: "Who normally appoints the auditor of a company?",
      options: [
        "The finance director",
        "The members (shareholders)",
        "The company's bank",
        "The outgoing auditor"
      ],
      answer: 1,
      wrong: { 0: "Management does not appoint the auditor who reports on it.", 2: "A bank is a user of the statements, not the appointing body.", 3: "The outgoing auditor has no power to appoint its successor." },
      why: "The auditor reports to the members, so the members normally appoint it, usually by ordinary resolution in general meeting; directors may fill a casual vacancy.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-14", o: "b1c", type: "mc", marks: 2, diff: 2,
      stem: "With the client's permission, Gaskell Thorne LLP wrote to the outgoing auditor of Wendle Stoves Co asking whether there is any professional reason it should not accept the audit. Several weeks later it has had no reply. What should Gaskell Thorne do?",
      options: [
        "Decline, as clearance can only be given in a written reply",
        "Write again, saying it will accept unless it hears by a set date",
        "Ask Wendle Stoves to send it the outgoing auditor's working papers",
        "Report the outgoing auditor to ACCA before taking any other step"
      ],
      answer: 1,
      wrong: { 0: "Silence does not block the appointment; the firm first tries again and sets a deadline.", 2: "The working papers belong to the outgoing auditor, and they are not a substitute for clearance.", 3: "The first step is to try again for a reply, not to complain." },
      why: "If the outgoing auditor does not reply, the prospective auditor tries again, for example by recorded letter, stating that it will accept unless it hears within a set time. It may then accept, weighing the silence with its other acceptance checks.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1c-15", o: "b1c", type: "mc", marks: 2, diff: 2,
      stem: "Rookvale Signs Co has changed its auditor every year for four years, each time after a dispute over fees. What should a firm invited to audit it do?",
      options: [
        "Accept, as frequent changes are normal",
        "Decline at once without enquiry",
        "Accept, and charge a fee in advance",
        "Find out why and weigh the risk"
      ],
      answer: 3,
      wrong: { 0: "Annual changes after disputes are unusual and a warning sign.", 1: "The firm should make enquiries rather than decide without facts.", 2: "Payment in advance does not address the possible integrity issue or pressure." },
      why: "Repeated changes after disputes may point to fee pressure or opinion shopping. The firm should find out why, through clearance and enquiry, and weigh the risk before accepting.",
      rev: ['solve', 'fact']
    },
    // b1d: the engagement letter
    {
      id: "b1d-01", o: "b1d", type: "mc", marks: 2, diff: 1,
      stem: "What is the main purpose of an audit engagement letter?",
      options: [
        "To report the audit opinion to the company's members",
        "To list the control deficiencies found",
        "To record the audit evidence obtained",
        "To agree the terms and avoid misunderstanding"
      ],
      answer: 3,
      wrong: { 0: "The opinion is given in the auditor's report.", 1: "Deficiencies are reported to management in a separate letter.", 2: "Evidence is recorded in working papers." },
      why: "The engagement letter records the agreed terms, including the scope and each side's responsibilities, so that client and auditor understand the engagement the same way.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1d-02", o: "b1d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following must the agreed terms of an audit engagement include under ISA 210?",
      options: [
        "The objective and scope of the audit",
        "The level of materiality",
        "The names of the audit team",
        "The responsibilities of the auditor",
        "The sample sizes to be used"
      ],
      answer: [0, 3],
      wrong: { 1: "Materiality is the auditor's judgement and is not set out in the letter.", 2: "Team names are not a required content.", 4: "Sample sizes are decided during the audit." },
      why: "ISA 210 requires the objective and scope of the audit, the auditor's and management's responsibilities, the framework, and the expected form and content of reports.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1d-03", o: "b1d", type: "match", marks: 2, diff: 2,
      stem: "Is each of the following required by ISA 210 to be in the agreed terms of the audit?",
      rows: [
        "The applicable financial reporting framework",
        "The expected form and content of the auditor's reports",
        "The basis on which fees are charged",
        "The responsibilities of management"
      ],
      cols: ["Yes", "No"],
      answer: [0, 0, 1, 0],
      why: "The framework, the expected reports and management's responsibilities are required content. The fee basis is commonly included but is not one of the required items.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1d-04", o: "b1d", type: "mc", marks: 2, diff: 1,
      stem: "When must the terms of an audit engagement be agreed?",
      options: [
        "Before the audit work begins",
        "When the audit report is signed",
        "At the annual general meeting",
        "After the interim audit"
      ],
      answer: 0,
      wrong: { 1: "Agreeing terms at the end defeats their purpose.", 2: "Terms are agreed with management or those charged with governance, not at the meeting.", 3: "Work would already have started." },
      why: "ISA 210 requires the terms to be agreed before the audit is carried out, so both sides are clear from the start.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1d-05", o: "b1d", type: "mc", marks: 2, diff: 2,
      stem: "With whom does the auditor agree the terms of the audit engagement?",
      options: [
        "The company's bank",
        "Management or those charged with governance",
        "Each shareholder separately",
        "The tax authority"
      ],
      answer: 1,
      wrong: { 0: "The bank is a user of the statements, not party to the terms.", 2: "Shareholders appoint the auditor but terms are agreed with management or governance.", 3: "The tax authority has no part in the terms." },
      why: "ISA 210 requires the auditor to agree the terms with management or those charged with governance, as appropriate.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1d-06", o: "b1d", type: "mc", marks: 2, diff: 2,
      stem: "On a recurring audit, what does ISA 210 require the auditor to do about the terms of the engagement?",
      options: [
        "Send a new engagement letter every year",
        "Leave the original letter unchanged for the life of the client",
        "Agree new terms only when the fee changes",
        "Assess whether the terms need revising or the client reminding"
      ],
      answer: 3,
      wrong: { 0: "A new letter each year is common practice but not required.", 1: "The terms must be reconsidered each year.", 2: "Many changes other than the fee can require revised terms." },
      why: "For a recurring audit the auditor assesses whether circumstances require the terms to be revised and whether the client needs reminding of the existing terms.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1d-07", o: "b1d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO events would most suggest that the engagement letter of a recurring audit should be revised?",
      options: [
        "A recent change in the client's senior management",
        "New junior staff joining the audit team",
        "A significant change in the client's ownership",
        "The audit fee being paid on time",
        "The year end staying the same"
      ],
      answer: [0, 2],
      wrong: { 1: "Changes in the audit team's juniors do not affect the terms with the client.", 3: "Prompt payment does not call for new terms.", 4: "An unchanged year end gives no reason to revise." },
      why: "Changes in senior management or ownership may mean the client's understanding of the terms has changed, so the terms should be revised or confirmed.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1d-08", o: "b1d", type: "mc", marks: 2, diff: 3,
      stem: "Halfway through the audit, after the auditor has found errors in revenue, the directors of Corrigan Tolley Co ask to change the engagement to a review. No reason is given. What should the auditor do?",
      options: [
        "Agree, and issue a review report",
        "Agree, if the directors confirm in writing",
        "Agree, and mention the errors in the review report",
        "Refuse, as there is no good reason"
      ],
      answer: 3,
      wrong: { 0: "A change to avoid an adverse finding has no reasonable justification.", 1: "Written confirmation does not supply a justification.", 2: "The problem is the change itself, not what is reported." },
      why: "The auditor agrees to a change to lower assurance only with a reasonable justification. A request made to avoid the effect of errors found is not one; if the audit cannot continue, the auditor withdraws where possible.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1d-09", o: "b1d", type: "mc", marks: 2, diff: 1,
      stem: "Stating in the engagement letter that an audit may not detect every material misstatement helps to ________.\nWhich words correctly complete this sentence?",
      options: [
        "lower the audit fee",
        "reduce the expectation gap",
        "raise the materiality level",
        "shorten the audit timetable"
      ],
      answer: 1,
      wrong: { 0: "The statement does not change the fee.", 2: "Materiality is not set by the engagement letter.", 3: "The timetable is unaffected." },
      why: "Explaining the inherent limitations of an audit corrects the belief that an audit finds every error or fraud, narrowing the expectation gap.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1d-10", o: "b1d", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following would NOT normally be included in an audit engagement letter?",
      options: [
        "The sample sizes the team will use",
        "The objective and scope of the audit",
        "The basis on which fees are charged",
        "Management's responsibilities"
      ],
      answer: 0,
      wrong: { 1: "Objective and scope are required content.", 2: "The fee basis is commonly included.", 3: "Management's responsibilities are required content." },
      why: "Sample sizes are detailed audit decisions made during the work. The letter sets out the terms, scope and responsibilities, not the audit plan.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1d-11", o: "b1d", type: "match", marks: 2, diff: 2,
      stem: "Is each item required content of the engagement letter under ISA 210, or another matter often included?",
      rows: [
        "The objective and scope of the audit",
        "The basis on which fees are charged",
        "Arrangements for planning and the timetable",
        "The responsibilities of management"
      ],
      cols: ["Required content", "Often included"],
      answer: [0, 1, 1, 0],
      why: "Objective and scope and management's responsibilities are required. Fees and the timetable are matters the letter commonly covers but ISA 210 does not require.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1d-12", o: "b1d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct?\n(1) The engagement letter forms part of the contract between the firm and the client.\n(2) Once signed, an engagement letter can never be changed.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: terms can be revised when circumstances change.", 2: "Statement 2 is false, so both cannot be correct.", 3: "Statement 1 is correct: the letter sets out the contractual terms." },
      why: "The engagement letter sets out the contractual terms. ISA 210 expects the terms to be revisited and revised when circumstances such as ownership or management change.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1d-13", o: "b1d", type: "mc", marks: 2, diff: 3,
      stem: "Tessaly Prints Ltd is below the size at which law requires an audit, but it had one because its bank asked. The bank has now withdrawn that request. The directors ask to switch from an audit to a review. Which statement is correct?",
      options: [
        "This is not a reasonable justification, so the auditor must refuse",
        "This change in the client's needs may justify the switch",
        "The auditor may agree only if the review finds no errors",
        "The auditor must resign before any change is made"
      ],
      answer: 1,
      wrong: { 0: "A change in the circumstances affecting the need for an audit can be a reasonable justification.", 2: "The justification does not depend on the review's results.", 3: "Resignation is not needed for a justified change." },
      why: "A change in circumstances that affects the client's need for the service, such as no longer needing an audit, can be a reasonable justification. A wish to avoid a finding cannot.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1d-14", o: "b1d", type: "mc", marks: 2, diff: 2,
      stem: "The new finance director of Peregrine Hollis Co thinks the auditor will check every invoice. Which part of the engagement letter addresses this?",
      options: [
        "The fee and billing arrangements",
        "The timetable for the audit",
        "The objective and scope of the audit, and its limitations",
        "The names of the engagement partner and audit manager in charge"
      ],
      answer: 2,
      wrong: { 0: "Fees do not explain what the audit covers.", 1: "The timetable does not explain the extent of testing.", 3: "Names of the team do not explain the audit's scope." },
      why: "Setting out the objective and scope of the audit, with its inherent limitations such as testing on a sample basis, corrects the belief that every transaction is checked.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1d-15", o: "b1d", type: "mc", marks: 2, diff: 2,
      stem: "Why does the engagement letter set out management's responsibilities?",
      options: [
        "So the auditor can take them over if needed",
        "To allow management to decide the audit procedures",
        "To make management liable for the audit fee",
        "To confirm what management must do"
      ],
      answer: 3,
      wrong: { 0: "The auditor never takes over management's responsibilities.", 1: "Audit procedures are the auditor's decision.", 2: "Fee liability is a separate commercial term." },
      why: "Recording management's responsibilities for the statements, internal control and access confirms the premise of the audit and makes clear the auditor does not take them on.",
      rev: ['solve', 'fact']
    },
    {
      id: "b1d-16",
      o: "b1d",
      type: "match",
      marks: 2,
      diff: 1,
      stem: "Is each of the following normally set out in an audit engagement letter?",
      rows: [
        "The objective and scope of the audit",
        "The auditor's responsibilities",
        "Management's responsibilities, such as for preparing the financial statements",
        "The expected form and content of the auditor's report"
      ],
      cols: ["Yes", "No"],
      answer: [0, 0, 0, 0],
      why: "ISA 210 requires the agreed terms to include the objective and scope of the audit, the auditor's and management's responsibilities, the reporting framework and the expected form of the report.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-b1-01", area: "b", o: ["b1a", "b1b", "b1c", "b1d"],
      scenario: "Orrin Petch & Co has been invited to become auditor of Venmoor Freight Co, a road haulage company, for the year ending 31 March 20X7. Venmoor's directors gave permission for Orrin Petch to contact the outgoing auditor, Coulter Ibbs LLP. Coulter Ibbs replied that it had disagreed with the directors last year over when revenue on long contracts should be recognised. Venmoor's largest shareholder is Tallis Holdings, a company registered overseas, and the people who own Tallis are not named in any document seen so far. Venmoor has offered a fee 40% below Coulter Ibbs' last fee and wants the audit completed within four weeks of the year end. Venmoor's managing director has also said the auditors may not see the board minutes, which he describes as 'private'.",
      items: [
        {
          id: "mtq-b1-01-1", type: "mc", marks: 2, diff: 2,
          stem: "How should Orrin Petch treat Coulter Ibbs' reply about the disagreement over revenue?",
          options: [
            "Ignore it, as Coulter Ibbs may be biased",
            "Weigh it in judging integrity and risk",
            "Accept the audit and adopt Coulter Ibbs' view on revenue",
            "Ask Coulter Ibbs for its working papers before deciding"
          ],
          answer: 1,
          wrong: { 0: "The reply is the very information clearance is meant to provide.", 2: "The firm must form its own view and first decide whether to accept.", 3: "The outgoing auditor is not required to hand over its working papers." },
          why: "A past disagreement over a key judgement points to a risk of aggressive accounting and possible integrity issues, so Orrin Petch weighs it in deciding whether to accept.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b1-01-2", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO actions does customer due diligence require of Orrin Petch?",
          options: [
            "Identify the individuals who ultimately own or control Tallis Holdings",
            "Ask Tallis Holdings to guarantee the audit fee",
            "Verify Venmoor's identity from reliable, independent sources",
            "Wait until the audit is complete before checking ownership",
            "Rely on Venmoor's directors' word about who owns Tallis"
          ],
          answer: [0, 2],
          wrong: { 1: "A fee guarantee has nothing to do with due diligence.", 3: "Checks are completed before the business relationship begins.", 4: "Identity and ownership must be verified, not taken on trust." },
          why: "Customer due diligence identifies the client and its beneficial owners, and verifies them from reliable, independent sources before the relationship starts.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b1-01-3", type: "mc", marks: 2, diff: 2,
          stem: "What is the effect of the managing director's refusal to let the auditors see the board minutes?",
          options: [
            "A precondition is missing, so do not accept",
            "None, as board minutes are not audit evidence",
            "The firm can accept and rely on written representations instead",
            "The firm can accept and mention the matter in the engagement letter"
          ],
          answer: 0,
          wrong: { 1: "Board minutes are a key source of evidence on significant decisions and events.", 2: "Representations cannot replace access to records the auditor needs.", 3: "Recording the restriction does not make the audit possible." },
          why: "Management must give the auditor access to all relevant information. Restricting access to board minutes breaks that precondition, so the firm should not accept unless it is put right.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b1-01-4", type: "match", marks: 2, diff: 2,
          stem: "If Orrin Petch accepts, must each item appear in the agreed terms of the engagement under ISA 210?",
          rows: [
            "The objective and scope of the audit",
            "The fee of 40% below Coulter Ibbs' last fee",
            "The responsibilities of Venmoor's management",
            "The four-week completion timetable"
          ],
          cols: ["Yes", "No"],
          answer: [0, 1, 0, 1],
          why: "ISA 210 requires the objective and scope and management's responsibilities. The fee and timetable are usually included but are not required items.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b1-01-5", type: "mc", marks: 2, diff: 3,
          stem: "Which statement about the proposed fee is correct?",
          options: [
            "It must be refused because it is lower than the outgoing auditor's",
            "It creates a contingent fee, which is prohibited",
            "It is acceptable if quality is kept",
            "It removes the need for any acceptance procedures"
          ],
          answer: 2,
          wrong: { 0: "A lower fee is not banned in itself.", 1: "The fee does not depend on the outcome of the audit, so it is not contingent.", 3: "Acceptance procedures are needed whatever the fee." },
          why: "A much lower fee with a tight deadline threatens professional competence and due care. It is acceptable only if the firm can still give the audit enough time and skill to meet the ISAs.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
