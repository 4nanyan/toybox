// ACCA AA part A1: Audit and other assurance work. Original content (see acca/tools/FORMAT.md).
(window.ACCA_AA_DATA = window.ACCA_AA_DATA || {}).a1 = {
  lessons: {
    a1a: {
      cap: "Audit objective",
      tldr: "An external audit gives reasonable assurance that the financial statements are free from material misstatement, then reports an opinion.",
      icon: "search",
      points: [
        { h: "The overall objective", t: "The auditor obtains **reasonable assurance** about whether the financial statements **as a whole** are free from **material misstatement**, whether caused by **fraud or error**, and then **reports an opinion** on them." },
        { h: "What the opinion says", t: "Whether the statements are prepared, **in all material respects**, in line with the **applicable financial reporting framework** (for example IFRS): in most countries, whether they give a **true and fair view**." },
        { h: "Who does what", t: "**Management**, overseen by those charged with governance, **prepares** the financial statements, runs internal control and has the main duty to **prevent and detect fraud**. The auditor **examines and reports**; the audit does not lift those duties." },
        { h: "Material", t: "A misstatement is **material** if, alone or added to others, it could reasonably be expected to **influence the economic decisions** users take on the statements. Size and nature both count." },
        { h: "Professional scepticism", t: "An attitude with a **questioning mind**: alert to signs of misstatement, and **critically assessing** evidence. The auditor neither assumes management is dishonest nor takes its honesty for granted." },
        { h: "Professional judgement", t: "Applying training, knowledge and experience to decide what to do: **materiality**, **audit risk**, the **nature, timing and extent** of procedures, and whether the evidence is enough to conclude." },
        { h: "Sufficient appropriate evidence", t: "**Sufficient** is the **quantity** of evidence; **appropriate** is its **quality**: relevance and reliability. Evidence persuades rather than proves, so the auditor needs enough of good quality to support the opinion." },
        { h: "Rules the auditor follows", t: "Comply with the **relevant ethical requirements**, including **independence**, and with **every ISA relevant** to the audit. Plan and perform the audit with scepticism and judgement throughout." }
      ],
      visual: {
        kind: "flow",
        title: "From engagement to opinion",
        steps: [
          { h: "Accept and plan", t: "Check ethics, agree terms, set materiality, assess risks" },
          { h: "Gather evidence", t: "Tests of controls and substantive procedures on the risks" },
          { h: "Evaluate", t: "Is the evidence sufficient and appropriate? Are misstatements material?" },
          { h: "Report", t: "An opinion on whether the statements are free from material misstatement" }
        ]
      },
      terms: [
        { t: "External audit", d: "An independent examination of an entity's financial statements, ending in an opinion on whether they are free from material misstatement." },
        { t: "Reasonable assurance", d: "A high, but not absolute, level of assurance, obtained by reducing audit risk to an acceptably low level." },
        { t: "Material misstatement", d: "A misstatement, alone or with others, that could reasonably be expected to influence users' economic decisions." },
        { t: "Professional scepticism", d: "An attitude with a questioning mind, alert to signs of misstatement, that critically assesses audit evidence." },
        { t: "Professional judgement", d: "Using relevant training, knowledge and experience to make informed decisions during an audit." },
        { t: "Sufficient appropriate evidence", d: "Evidence enough in quantity and good enough in quality (relevant and reliable) to support the auditor's opinion." }
      ],
      example: {
        scenario: "Corran Pumps Co's finance director tells the audit senior that a $90,000 credit note issued after the year end relates to goods returned in the new year, so no adjustment is needed. Materiality is $60,000.",
        steps: [
          "Objective: the auditor must decide whether revenue and receivables could be materially misstated at the year end.",
          "Scepticism: the explanation is plausible, but it comes from management and the amount is above materiality.",
          "Judgement: the senior decides corroboration is needed, not just the director's word.",
          "Evidence: inspect the goods returned notes and their dates, and the customer correspondence.",
          "Conclusion: if the returns relate to pre-year-end sales disputes, revenue is overstated by a material amount."
        ],
        answer: "The auditor tests the explanation against independent evidence before accepting it, because a material item cannot rest on management's word alone."
      },
      traps: [
        { wrong: "The auditor prepares the financial statements.", right: "Management prepares them; the auditor gives an opinion on them." },
        { wrong: "An audit gives absolute assurance.", right: "It gives reasonable assurance: high, but not a guarantee." },
        { wrong: "The auditor must find every fraud.", right: "The auditor looks for material misstatement from fraud; preventing and detecting fraud is mainly management's job." },
        { wrong: "Scepticism means assuming management lies.", right: "It means a questioning mind: neither assuming dishonesty nor assuming honesty." },
        { wrong: "An unmodified opinion says the company is well run.", right: "It speaks only about the financial statements, not about efficiency or future success." }
      ],
      check: {
        q: "Who prepares a company's financial statements?",
        options: ["The external auditor", "Management", "The shareholders"],
        answer: 1,
        why: "Management prepares the financial statements, under the oversight of those charged with governance. The auditor reports an opinion on them."
      }
    },
    a1b: {
      cap: "Why audits exist",
      tldr: "Audit grew from owners checking stewards; law now requires it for most companies, and assurance has spread to other information.",
      icon: "book",
      points: [
        { h: "An independent check", t: "An audit is an **independent examination** of financial statements that ends in an **opinion**. Its value comes from the auditor being **independent** of the people who prepared them." },
        { h: "Where it began", t: "Owners who left their wealth in others' hands, from estates to trading ventures, had stewards' accounts **checked**. As companies grew, **owners and managers became different people**, and the check became essential." },
        { h: "Limited liability", t: "Once shareholders' liability was limited, **lenders and suppliers** could look only to the company's assets. They needed reliable accounts, so company law came to **require** an audit." },
        { h: "Statutory and exempt", t: "Most countries make audit **compulsory** for companies, but **exempt small companies** under size tests (revenue, assets, employees). Exempt companies may still choose a **voluntary audit**, for instance when a bank asks for one." },
        { h: "What it adds", t: "Audited statements carry **more credibility**: users face less **information risk**. Audit also **deters** error and fraud, and the auditor reports **control deficiencies** to management as a by-product." },
        { h: "Who relies on it", t: "Shareholders above all, but also **lenders**, **suppliers**, **tax authorities**, **employees** and **potential investors**, who use the statements for their own decisions." },
        { h: "Beyond the accounts", t: "Users now want comfort on **other information**: sustainability and emissions reports, internal controls, forecasts, interim results. Practitioners give **assurance** on these too, under other standards." },
        { h: "Costs too", t: "An audit costs **fees** and **management time**. For an owner-managed company, where owners already see everything, the benefit may not justify the cost: one reason small companies are exempt." }
      ],
      visual: {
        kind: "flow",
        title: "How the demand for audit grew",
        steps: [
          { h: "Stewards", t: "Owners hand resources to others and want their accounts checked" },
          { h: "Ownership split", t: "Companies grow; owners and managers become different people" },
          { h: "Limited liability", t: "Creditors rely on company accounts alone" },
          { h: "Statutory audit", t: "Law requires most companies to be audited" },
          { h: "Wider assurance", t: "Comfort wanted on sustainability, controls, forecasts" }
        ]
      },
      terms: [
        { t: "Statutory audit", d: "An audit that the law requires a company to have." },
        { t: "Audit exemption", d: "A rule letting companies below set size limits choose not to have an audit." },
        { t: "Voluntary audit", d: "An audit a company chooses to have though the law does not require it." },
        { t: "Information risk", d: "The risk that information users rely on is wrong; independent assurance reduces it." }
      ],
      example: {
        scenario: "Pelling Bakes Ltd is small enough to be exempt from audit. Its two owners run it. It wants a $400,000 bank loan to open a second shop, and the bank asks for audited accounts.",
        steps: [
          "Exempt: the law does not require Pelling to be audited.",
          "Owners: they manage the business themselves, so they need no audit to watch a manager.",
          "Bank: an outside lender relies on the accounts and wants independent assurance on them.",
          "Benefits of a voluntary audit: the loan, more credible accounts, and advice on controls.",
          "Costs: the audit fee and time spent with the auditors."
        ],
        answer: "Pelling should weigh the fee against the loan it unlocks; here a voluntary audit is likely worth it."
      },
      traps: [
        { wrong: "Every company in every country must be audited.", right: "Most countries exempt small companies under size tests." },
        { wrong: "An exempt company may not have an audit.", right: "It may choose a voluntary audit, often because a lender asks." },
        { wrong: "Audits are only for shareholders.", right: "Lenders, suppliers, tax authorities and others also rely on audited statements." },
        { wrong: "The audit's purpose is to give business advice.", right: "Its purpose is an opinion on the statements; control points are a by-product." }
      ],
      check: {
        q: "Why did limited liability increase the need for audit?",
        options: [
          "Creditors could look only to the company's assets",
          "Shareholders became personally liable for debts",
          "Managers became owners of the company"
        ],
        answer: 0,
        why: "With limited liability, creditors cannot claim from shareholders, so they rely on the company's accounts and want them checked."
      }
    },
    a1c: {
      cap: "Stewardship and agency",
      tldr: "Directors are stewards and agents of shareholders who cannot watch them; an audit is a check that makes directors accountable.",
      icon: "handshake",
      points: [
        { h: "Stewardship", t: "Directors look after resources that belong to **someone else**, the shareholders. Stewards must use them well and **give an account** of what they have done with them." },
        { h: "Accountability", t: "**Accountability** is the duty to **explain and justify** actions to those who gave the power. For directors, the main account is the **annual financial statements** laid before shareholders." },
        { h: "Principal and agent", t: "Shareholders (**principals**) appoint directors (**agents**) to run the company for them. Ownership and control are **separated**." },
        { h: "The agency problem", t: "Directors may pursue **their own interests**: high pay, bonuses on reported profit, an easy life, empire building. They also **know more** than shareholders: **information asymmetry**." },
        { h: "Why audit helps", t: "Shareholders cannot check the accounts themselves. An **independent auditor** reports on whether the directors' account of their stewardship is free from material misstatement, so it can be **trusted**." },
        { h: "Agency costs", t: "The audit fee is a **monitoring cost** borne by the company for its owners. Other controls are **governance** (independent non-executive directors, audit committees) and **pay linked** to long-term performance." },
        { h: "Beyond companies", t: "The same need arises wherever someone manages resources for others: **charities** for donors, **public bodies** for taxpayers, **pension schemes** for members." }
      ],
      visual: {
        kind: "flow",
        title: "Why the agency gap calls for audit",
        steps: [
          { h: "Owners appoint", t: "Shareholders hand control to directors" },
          { h: "Interests differ", t: "Directors may serve themselves, e.g. a profit bonus" },
          { h: "Information gap", t: "Directors know more than shareholders can see" },
          { h: "Directors report", t: "Financial statements are their account of stewardship" },
          { h: "Auditor checks", t: "An independent opinion makes the account trustworthy" }
        ]
      },
      terms: [
        { t: "Stewardship", d: "Looking after resources on behalf of their owners and accounting for how they were used." },
        { t: "Accountability", d: "The duty to explain and justify one's actions to those who gave the authority to act." },
        { t: "Agency problem", d: "The risk that agents, such as directors, act in their own interests instead of those of the principals they act for." },
        { t: "Information asymmetry", d: "A situation in which one party, such as management, knows more than another, such as shareholders." },
        { t: "Monitoring cost", d: "A cost borne to check that agents act in the principals' interests, such as the audit fee." }
      ],
      example: {
        scenario: "Ormsby Freight Co is owned by 2,000 shareholders. Its directors earn a bonus equal to 5% of reported profit above $3m. This year reported profit is $3.2m.",
        steps: [
          "Principals: the shareholders, who own the company but do not run it.",
          "Agents: the directors, who control the business and prepare the accounts.",
          "Conflict: the bonus gives directors a reason to push profit just over $3m.",
          "Information gap: shareholders cannot see the judgements behind the profit figure.",
          "Audit response: the auditor gives an independent opinion and treats the bonus as a fraud risk factor when planning."
        ],
        answer: "The audit lets Ormsby's shareholders rely on the profit figure the directors report, despite the directors' incentive to overstate it."
      },
      traps: [
        { wrong: "Shareholders are the agents.", right: "Shareholders are the principals; directors are their agents." },
        { wrong: "The agency problem needs dishonest directors.", right: "It comes from differing interests and the information gap, even with honest directors." },
        { wrong: "The auditor is accountable to the directors.", right: "The auditor reports to the shareholders on the directors' account." },
        { wrong: "Stewardship applies only to companies.", right: "Charities, public bodies and pension schemes have stewards too." }
      ],
      check: {
        q: "In a company, who are the agents in the agency relationship?",
        options: ["The shareholders", "The auditors", "The directors"],
        answer: 2,
        why: "Shareholders (principals) appoint directors (agents) to run the company for them."
      }
    },
    a1d: {
      cap: "Five elements",
      tldr: "An assurance engagement raises users' confidence in information; it needs three parties, subject matter, criteria, evidence and a report.",
      icon: "layers",
      points: [
        { h: "What it is", t: "An engagement in which a practitioner gathers **sufficient appropriate evidence** to express a **conclusion** that raises the **confidence of intended users** (other than the responsible party) in information about a subject matter." },
        { h: "1 Three parties", t: "The **practitioner** (independent, gives the conclusion), the **responsible party** (usually management) and the **intended users** (who rely on the report). The responsible party may be **one** of the users, **never the only one**." },
        { h: "2 Subject matter", t: "What is reported on: financial performance, emissions, internal control. It must be **identifiable** and able to be **measured consistently** against criteria, so evidence can be gathered on it." },
        { h: "3 Suitable criteria", t: "The **benchmarks** used to measure the subject matter, such as IFRS for financial statements. Suitable criteria are **relevant, complete, reliable, neutral and understandable**." },
        { h: "4 Evidence", t: "**Sufficient appropriate evidence** to support the conclusion, gathered with **scepticism**. Without enough evidence the practitioner cannot give the conclusion." },
        { h: "5 Written report", t: "A **written assurance report** with the conclusion, in the form that matches the assurance obtained: reasonable or limited." },
        { h: "The aim", t: "To **enhance credibility**: users can trust the information more than if the responsible party reported alone. A financial statement audit is the best-known assurance engagement." }
      ],
      visual: {
        kind: "compare",
        title: "The five elements in a financial statement audit",
        cols: ["Element", "In an audit"],
        rows: [
          {
            h: "Three parties",
            cells: ["Practitioner, responsible party, intended users", "Auditor, management, shareholders"]
          },
          { h: "Subject matter", cells: ["What is measured", "Financial position and performance"] },
          { h: "Criteria", cells: ["The benchmark", "The financial reporting framework, e.g. IFRS"] },
          { h: "Evidence", cells: ["Sufficient and appropriate", "Tests of controls and substantive procedures"] },
          { h: "Report", cells: ["Written conclusion", "The auditor's report and opinion"] }
        ]
      },
      terms: [
        { t: "Assurance engagement", d: "An engagement in which a practitioner gathers evidence to express a conclusion that raises intended users' confidence in information about a subject matter." },
        { t: "Responsible party", d: "The party responsible for the subject matter, usually the entity's management." },
        { t: "Intended users", d: "The people for whom the practitioner prepares the assurance report." },
        { t: "Subject matter", d: "The thing measured or evaluated in an assurance engagement, such as financial performance." },
        { t: "Suitable criteria", d: "Benchmarks for measuring the subject matter that are relevant, complete, reliable, neutral and understandable." }
      ],
      example: {
        scenario: "Thistlefield Water Co asks Varden & Co to give assurance on its report of leaks fixed in the year, for the water regulator. The regulator sets out exactly how leaks must be counted.",
        steps: [
          "Practitioner: Varden & Co. Responsible party: Thistlefield's management. Intended user: the regulator.",
          "Subject matter: the number of leaks fixed in the year.",
          "Criteria: the regulator's counting rules.",
          "Evidence: Varden tests repair records against job sheets and site visits.",
          "Report: a written conclusion addressed to the regulator."
        ],
        answer: "All five elements are present, so this can be run as an assurance engagement."
      },
      traps: [
        { wrong: "A report read only by the responsible party is still assurance.", right: "There must be intended users other than the responsible party; it may be one of them, but not the only one." },
        { wrong: "Any information can be assured.", right: "Without suitable criteria and an identifiable subject matter there is nothing to measure against." },
        { wrong: "An oral conclusion is enough.", right: "An assurance engagement ends in a written report." },
        { wrong: "The criteria are chosen by the practitioner afterwards.", right: "Criteria must be suitable and known so users can understand the conclusion." }
      ],
      check: {
        q: "In a financial statement audit, which are the suitable criteria?",
        options: ["The auditor's working papers", "The applicable financial reporting framework", "The audit fee agreement"],
        answer: 1,
        why: "The financial statements are measured against the applicable framework, such as IFRS."
      }
    },
    a1e: {
      cap: "Kinds of engagement",
      tldr: "Audits give reasonable assurance, reviews limited assurance, and agreed-upon procedures and compilations give none.",
      icon: "layers",
      points: [
        { h: "External audit", t: "An examination of the financial statements giving **reasonable assurance** and a **positive** opinion. Done under the **ISAs**." },
        { h: "Review engagement", t: "A **review** of financial statements (annual or interim) gives **limited assurance**: mainly **inquiry and analytical procedures**, far less work than an audit, and a conclusion in **negative** form." },
        { h: "Other assurance", t: "Assurance on **non-financial** or forward-looking information: sustainability or greenhouse gas reports, internal controls at a service organisation, **prospective financial information**. Done under assurance standards other than the ISAs." },
        { h: "Attestation or direct", t: "In an **attestation** engagement the responsible party measures the subject matter and the practitioner reports on that information. In a **direct** engagement the **practitioner** does the measuring." },
        { h: "No assurance", t: "**Agreed-upon procedures**: the practitioner performs procedures the client chose and reports **factual findings**; users draw their own conclusions. **Compilation**: helping management **prepare** financial information. Neither gives assurance." },
        { h: "Choosing", t: "The client picks by **need and cost**: an audit where law or a lender demands it; a review where less comfort will do at lower cost; agreed-upon procedures where a user wants specific checks." }
      ],
      visual: {
        kind: "compare",
        title: "Engagements and the assurance they give",
        cols: ["Assurance", "Work", "Report"],
        rows: [
          { h: "External audit", cells: ["Reasonable", "Full range of procedures", "Positive opinion"] },
          { h: "Review", cells: ["Limited", "Mainly inquiry and analytical procedures", "Negative conclusion"] },
          { h: "Agreed-upon procedures", cells: ["None", "Procedures the client chose", "Factual findings"] },
          { h: "Compilation", cells: ["None", "Helping prepare the information", "States what was compiled"] }
        ]
      },
      terms: [
        { t: "Review engagement", d: "An engagement giving limited assurance on financial information, mainly through inquiry and analytical procedures." },
        { t: "Attestation engagement", d: "An assurance engagement in which the responsible party measures the subject matter and the practitioner reports on that information." },
        { t: "Direct engagement", d: "An assurance engagement in which the practitioner measures or evaluates the subject matter." },
        { t: "Agreed-upon procedures", d: "An engagement in which the practitioner performs procedures agreed with the client and reports factual findings, giving no assurance." },
        { t: "Compilation engagement", d: "An engagement in which the practitioner helps management prepare financial information, giving no assurance." }
      ],
      example: {
        scenario: "Mardale Leisure Ltd is exempt from audit. Its bank wants comfort on the annual accounts, but less than an audit would give. A franchisor separately wants someone to check that each site's till totals match the royalty returns.",
        steps: [
          "Bank: moderate comfort at lower cost suits a review, giving limited assurance.",
          "Review work: inquiry of management and analytical procedures on the accounts.",
          "Franchisor: wants specific checks, not an overall conclusion.",
          "That fits agreed-upon procedures: report the matches and differences found.",
          "Neither is an audit, so neither gives reasonable assurance."
        ],
        answer: "A review for the bank, and agreed-upon procedures for the franchisor."
      },
      traps: [
        { wrong: "A review gives the same assurance as an audit, more cheaply.", right: "A review gives limited assurance; it does much less work." },
        { wrong: "Agreed-upon procedures give limited assurance.", right: "They give no assurance: only factual findings." },
        { wrong: "In an attestation engagement the practitioner measures the subject matter.", right: "That is a direct engagement; in attestation the responsible party measures it." },
        { wrong: "Assurance is only ever on financial statements.", right: "It can cover emissions, controls, forecasts and more." }
      ],
      check: {
        q: "Which engagement gives no assurance?",
        options: ["A review of interim financial statements", "An external audit", "A compilation engagement"],
        answer: 2,
        why: "A compilation helps management prepare information and gives no assurance; a review gives limited and an audit reasonable assurance."
      }
    },
    a1f: {
      cap: "Levels of assurance",
      tldr: "Reasonable assurance (audit) is high and stated positively; limited assurance (review) is lower and stated negatively.",
      icon: "scale",
      points: [
        { h: "Reasonable assurance", t: "A **high but not absolute** level, reached by bringing assurance engagement risk down to an **acceptably low** level. It is the level of an **external audit**." },
        { h: "Positive form", t: "Reasonable assurance is expressed **positively**: \"In our opinion, the financial statements give a true and fair view...\"" },
        { h: "Limited assurance", t: "A **meaningful** level, lower than reasonable, from **fewer procedures**, mostly inquiry and analytical procedures. It is the level of a **review**." },
        { h: "Negative form", t: "Limited assurance is expressed **negatively**: \"Nothing has come to our attention that causes us to believe the information is not prepared, in all material respects, in accordance with...\"" },
        { h: "Why never absolute", t: "Testing uses **samples**, evidence **persuades** rather than proves, many figures rest on **judgement and estimates**, and fraud may be **concealed** or involve collusion." },
        { h: "True", t: "**True**: the information is **factually correct**, matches the underlying records, and follows the framework, with no material misstatement." },
        { h: "Fair", t: "**Fair**: the information is presented **without bias** and reflects the **substance** of transactions. Some frameworks say **\"presents fairly, in all material respects\"**, which means the same." }
      ],
      visual: {
        kind: "scale",
        title: "How much assurance?",
        left: { h: "No assurance", t: "Agreed-upon procedures, compilation" },
        right: { h: "Absolute", t: "Never possible" },
        marks: [{ at: 45, h: "Limited: review" }, { at: 85, h: "Reasonable: audit" }]
      },
      terms: [
        { t: "Limited assurance", d: "A meaningful but lower level of assurance than reasonable assurance, from fewer procedures, expressed in negative form." },
        { t: "Positive form", d: "A conclusion stated directly, such as 'in our opinion the statements give a true and fair view'." },
        { t: "Negative form", d: "A conclusion stating that nothing has come to the practitioner's attention suggesting the information is misstated." },
        { t: "True and fair view", d: "Financial statements that are factually correct, follow the framework and present transactions without bias, free from material misstatement." }
      ],
      example: {
        scenario: "Brisgate Outdoor Co's interim results were reviewed by Haldon & Co, and its annual statements are audited by the same firm. A shareholder asks why the two reports are worded differently.",
        steps: [
          "Interim review: mainly inquiry and analytical procedures, so limited assurance.",
          "Wording: negative form, nothing has come to our attention.",
          "Annual audit: the full range of procedures on the risks, so reasonable assurance.",
          "Wording: positive form, in our opinion the statements give a true and fair view.",
          "Neither is absolute: both rest on testing and judgement."
        ],
        answer: "The wording follows the work: less work gives limited assurance in negative form; an audit gives reasonable assurance in positive form."
      },
      traps: [
        { wrong: "Limited assurance means no assurance.", right: "It is a meaningful level, just lower than reasonable." },
        { wrong: "Reasonable assurance is a guarantee.", right: "It is high but never absolute." },
        { wrong: "A review opinion is stated positively.", right: "A review conclusion is in negative form." },
        { wrong: "True and fair means every figure is exactly right.", right: "It means free from material misstatement and without bias, not perfect precision." }
      ],
      check: {
        q: "Which wording expresses limited assurance?",
        options: [
          "In our opinion, the statements give a true and fair view",
          "Nothing has come to our attention that causes us to believe...",
          "We certify that the statements are correct"
        ],
        answer: 1,
        why: "Limited assurance uses negative form: nothing has come to the practitioner's attention."
      }
    }
  },
  questions: [
    // a1a
    {
      id: "a1a-01", o: "a1a", type: "mc", marks: 2, diff: 1,
      stem: "What is the overall objective of the auditor in an audit of financial statements?",
      options: [
        "To certify that every figure in the financial statements is correct",
        "To obtain reasonable assurance about material misstatement and report an opinion",
        "To prepare financial statements that comply with the reporting framework",
        "To find and report every fraud committed by employees and directors during the year"
      ],
      answer: 1,
      wrong: { 0: "An audit gives reasonable, not absolute, assurance and works to materiality.", 2: "Preparing the statements is management's responsibility.", 3: "The auditor looks for material misstatement, including from fraud, but cannot find every fraud." },
      why: "Under ISA 200 the auditor obtains reasonable assurance about whether the financial statements as a whole are free from material misstatement, whether due to fraud or error, and reports an opinion on them.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-02", o: "a1a", type: "mc", marks: 2, diff: 1,
      stem: "Who is responsible for preparing a company's financial statements?",
      options: [
        "The external auditor",
        "The audit committee, acting without the rest of the board",
        "The shareholders in general meeting",
        "Management, overseen by those charged with governance"
      ],
      answer: 3,
      wrong: { 0: "The auditor gives an opinion on the statements but does not prepare them.", 1: "The audit committee oversees reporting but the directors as a whole are responsible for the statements.", 2: "Shareholders receive the statements; they do not prepare them." },
      why: "Management, with oversight from those charged with governance, prepares the financial statements in line with the framework. The audit is carried out on the premise that management accepts this responsibility.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-03", o: "a1a", type: "match", marks: 2, diff: 1,
      stem: "Who has the main responsibility for each of the following?",
      rows: [
        "Designing and running internal control",
        "Expressing an opinion on the financial statements",
        "Preventing and detecting fraud",
        "Keeping adequate accounting records"
      ],
      cols: ["Management", "External auditor"],
      answer: [0, 1, 0, 0],
      why: "Management runs internal control, keeps the records and has the primary duty to prevent and detect fraud. The auditor's job is to express an opinion on the statements.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-04", o: "a1a", type: "mc", marks: 2, diff: 1,
      stem: "An attitude that includes a questioning mind, being alert to signs of possible misstatement and critically assessing evidence is called ________.\nWhich words correctly complete this sentence?",
      options: ["professional judgement", "professional scepticism", "due professional care and diligence", "objectivity"],
      answer: 1,
      wrong: { 0: "Judgement is applying knowledge and experience to make decisions; it is not the questioning attitude itself.", 2: "Due care is about acting diligently and in line with standards.", 3: "Objectivity is freedom from bias and undue influence, an ethical principle." },
      why: "ISA 200 describes professional scepticism as an attitude with a questioning mind, alert to conditions that may indicate misstatement, and a critical assessment of audit evidence.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-05", o: "a1a", type: "mc", marks: 2, diff: 2,
      stem: "Femi, an audit senior at Larchway Foods Co, is told by the sales director that a large year-end sale was genuine. Femi records the explanation and moves on without seeing any delivery records. Which requirement has Femi most clearly failed to meet?",
      options: ["Confidentiality of client information", "Professional behaviour", "Independence", "Professional scepticism"],
      answer: 3,
      wrong: { 0: "Nothing has been disclosed to anyone outside the engagement.", 1: "Femi has not discredited the profession or broken a law.", 2: "Femi has no interest or relationship that affects independence." },
      why: "Accepting management's word for a material item without corroboration shows a lack of professional scepticism: evidence should be critically assessed, not taken on trust.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-06", o: "a1a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about sufficient appropriate audit evidence are correct?",
      options: [
        "Sufficiency is the quantity of evidence",
        "Appropriateness is the quantity of evidence",
        "Appropriateness covers relevance and reliability",
        "Evidence must prove each figure beyond doubt",
        "Sufficiency depends only on the size of the client"
      ],
      answer: [0, 2],
      wrong: { 1: "Appropriateness is quality, not quantity.", 3: "Evidence is mostly persuasive rather than conclusive.", 4: "How much evidence is needed depends on the assessed risk and the quality of the evidence, not only size." },
      why: "Sufficiency measures how much evidence there is; appropriateness measures its quality, meaning its relevance and reliability. The two interact: better evidence means less may be needed.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-07", o: "a1a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a requirement placed on the auditor by the ISAs?",
      options: [
        "Comply with the relevant ethical requirements, including independence",
        "Plan and perform the audit with professional scepticism",
        "Test every transaction recorded in the year",
        "Obtain sufficient appropriate evidence to reduce audit risk to an acceptably low level"
      ],
      answer: 2,
      wrong: { 0: "Compliance with ethical requirements, including independence, is required.", 1: "Professional scepticism is required throughout the audit.", 3: "This is how the auditor reaches reasonable assurance." },
      why: "The ISAs do not require every transaction to be tested; the auditor uses risk assessment, materiality and sampling to gather enough evidence for reasonable assurance.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-08", o: "a1a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about an unmodified audit opinion.\n1 It confirms that the company will continue trading for at least the next year.\n2 It states that the financial statements are prepared, in all material respects, in line with the applicable framework.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "The opinion is not a guarantee of the company's future.", 2: "Statement 1 is wrong: the opinion does not guarantee future survival.", 3: "Statement 2 describes what the opinion says." },
      why: "An opinion speaks about the financial statements and whether they follow the framework in all material respects. It does not assure the entity's future viability or the efficiency of management.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-09", o: "a1a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the auditor and fraud true or false?",
      rows: [
        "The auditor must obtain reasonable assurance that the statements are free from material misstatement caused by fraud",
        "The audit is designed to detect all fraud, however small",
        "The primary responsibility for preventing fraud lies with management and those charged with governance",
        "An audit relieves management of its duty to detect fraud"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "The auditor looks for material misstatement whether due to fraud or error. Preventing and detecting fraud stays with management and those charged with governance; the audit does not take that duty from them.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-10", o: "a1a", type: "mc", marks: 2, diff: 1,
      stem: "When is a misstatement material?",
      options: [
        "When it is larger than 1% of revenue",
        "When management agrees that it should be corrected before the report is signed",
        "When it could reasonably be expected to influence users' economic decisions",
        "When it was caused deliberately"
      ],
      answer: 2,
      wrong: { 0: "Benchmarks guide the figure but there is no fixed percentage that defines materiality.", 1: "Management's view does not decide materiality; the auditor's judgement does.", 3: "Fraud matters, but an error can be material too, and a small fraud may not be." },
      why: "A misstatement is material if, alone or with others, it could reasonably be expected to influence the economic decisions of users taken on the basis of the financial statements. Both size and nature count.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-11", o: "a1a", type: "mc", marks: 2, diff: 2,
      stem: "The audit of Quillon Paints Co has found three uncorrected misstatements in different balances: $15,000, $12,000 and $18,000, all overstating profit. Overall materiality is $40,000. The managing director says no adjustment is needed because each is below materiality. How should the auditor view them?",
      options: [
        "None needs correcting, as each one is below materiality",
        "Together they exceed materiality, so may be material",
        "Only the $18,000 item matters, as it is the largest",
        "They are material only if any was caused by fraud"
      ],
      answer: 1,
      wrong: { 0: "Materiality is judged on misstatements alone and in aggregate, not only one by one.", 2: "The largest item alone is still below materiality; the issue is the total.", 3: "Errors can be material too; the test is the effect on users' decisions." },
      why: "A misstatement is material if, alone or added to others, it could influence users. The three total $45,000 ($15,000 + $12,000 + $18,000), above the $40,000 materiality, so together they are material unless corrected.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-12", o: "a1a", type: "mc", marks: 2, diff: 3,
      stem: "During the audit of Danbury Glass Co, the audit junior notices that the date on a supplier invoice seems to have been altered. What does professional scepticism require?",
      options: [
        "Investigate further and consider the effect on other evidence",
        "Accept the invoice, as auditors are not trained in spotting forgery",
        "Report the matter to the police at once",
        "Exclude the invoice and select another one from the same supplier"
      ],
      answer: 0,
      wrong: { 1: "The auditor may accept documents as genuine only when there is no reason to doubt them; here there is.", 2: "The first step is to investigate and assess; reporting outside the firm needs careful consideration of law and confidentiality.", 3: "Swapping the sample item ignores the warning sign." },
      why: "The auditor may treat records as genuine unless there is reason to believe otherwise. When a document may not be authentic, the auditor investigates further and considers whether other evidence is affected.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-13", o: "a1a", type: "match", marks: 2, diff: 2,
      stem: "Match each description to the concept it describes.",
      rows: [
        "Deciding the level of materiality for the audit",
        "Questioning whether a document is genuine",
        "A high but not absolute level of comfort"
      ],
      cols: ["Professional judgement", "Professional scepticism", "Reasonable assurance"],
      answer: [0, 1, 2],
      why: "Setting materiality is a judgement applied from experience; doubting a document is scepticism; reasonable assurance is the high but not absolute comfort an audit gives.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-14", o: "a1a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are areas where the auditor must apply professional judgement?",
      options: [
        "Setting materiality",
        "Deciding whether the client keeps accounting records",
        "Choosing the nature, timing and extent of procedures",
        "Deciding whether to follow the ISAs",
        "Choosing which ethical rules apply"
      ],
      answer: [0, 2],
      wrong: { 1: "The duty to keep records is set by law; the auditor reports if they are inadequate, but the duty itself is not a judgement.", 3: "Compliance with every relevant ISA is required, not optional.", 4: "The relevant ethical requirements apply; the auditor does not choose among them." },
      why: "ISA 200 expects judgement in materiality, audit risk, the nature, timing and extent of procedures and in evaluating evidence. Compliance with ISAs and ethics is not a matter of choice.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-15", o: "a1a", type: "mc", marks: 2, diff: 3,
      stem: "Ashgrove Mills Co's statements contain an undisclosed $8,000 loan to a director. Overall materiality is $50,000. How should the auditor view the omission?",
      options: [
        "It can be ignored, as it is well below materiality",
        "It may be material by its nature, despite its small size",
        "It is material only if the director refuses to repay it",
        "It matters only if the shareholders already know of it"
      ],
      answer: 1,
      wrong: { 0: "Materiality considers nature as well as size.", 2: "Whether it is repaid does not decide whether users would want it disclosed.", 3: "If shareholders already knew, disclosure would matter less, not more." },
      why: "Materiality has a qualitative side. Transactions with directors are sensitive to users, so a small undisclosed loan to a director may be material by nature even when its amount is below the numeric level.",
      rev: ['solve', 'fact']
    },
    // a1b
    {
      id: "a1b-01", o: "a1b", type: "mc", marks: 2, diff: 1,
      stem: "An external audit is best described as ________.\nWhich words correctly complete this sentence?",
      options: [
        "an independent examination of financial statements ending in an opinion",
        "a review of the efficiency of management carried out by the board itself",
        "the preparation of accounts by a qualified accountant",
        "an inspection of a company by the tax authority"
      ],
      answer: 0,
      wrong: { 1: "An audit is independent of the board and reports on the statements, not on efficiency.", 2: "Preparing accounts is a compilation, not an audit.", 3: "A tax inspection is a government check for tax purposes." },
      why: "An external audit is an independent examination of, and expression of opinion on, an entity's financial statements. Independence is what gives it value.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-02", o: "a1b", type: "mc", marks: 2, diff: 2,
      stem: "Why did limited liability make audited accounts matter more to a company's lenders and suppliers?",
      options: [
        "Directors became personally liable for company debts",
        "Shareholders took over the day-to-day running of the business",
        "Taxes on profits had to be calculated by the auditor",
        "They could recover their money only from the company's assets"
      ],
      answer: 3,
      wrong: { 0: "Limited liability protects members; it did not make directors liable for debts.", 1: "Growth separated ownership from management, the opposite.", 2: "Tax calculation is not the reason for an audit." },
      why: "With limited liability, members are not liable for the company's debts, so lenders and suppliers depend on the company's assets and on reliable accounts. This made an independent check of the accounts valuable and then legally required.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-03", o: "a1b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are benefits of an external audit to the audited company?",
      options: [
        "The financial statements carry more credibility with lenders",
        "The auditor takes over responsibility for the accounts",
        "The auditor may report weaknesses in internal control",
        "The company no longer needs internal controls",
        "The company's future profits are guaranteed"
      ],
      answer: [0, 2],
      wrong: { 1: "Responsibility for the accounts stays with management.", 3: "An audit does not replace internal control; the auditor relies on it.", 4: "An audit gives no guarantee about the future." },
      why: "Audited statements are more credible to lenders and investors, which can make finance easier to raise. Deficiencies in control found during the audit are reported to management, a useful by-product.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-04", o: "a1b", type: "mc", marks: 2, diff: 2,
      stem: "Hartwell Joinery Ltd is below the size limits for audit exemption. Its owner-managers are the only shareholders. Which of the following is the strongest reason for it to have a voluntary audit?",
      options: [
        "The owners want to know how the business is doing",
        "The tax authority asks for its accounts each year",
        "Its bank requires audited accounts before renewing a loan",
        "The owners want to reduce their accounting fees"
      ],
      answer: 2,
      wrong: { 0: "Owner-managers already know the business; they do not need an audit for that.", 1: "Submitting accounts to the tax authority does not, in itself, require an audit.", 3: "An audit adds to fees rather than reducing them." },
      why: "Where owners manage the business there is no agency gap to cover, but an outside lender relies on the accounts and may require audited figures. That makes a voluntary audit worthwhile.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-05", o: "a1b", type: "mc", marks: 2, diff: 1,
      stem: "Why are small companies commonly exempt from audit?",
      options: [
        "Their accounts are never relied on by anyone outside the company itself",
        "The cost of an audit may outweigh its benefit where owners also manage",
        "Small companies are not allowed to appoint auditors",
        "Auditors may not accept clients below a certain size"
      ],
      answer: 1,
      wrong: { 0: "Lenders and suppliers may rely on them, which is why some choose an audit.", 2: "Exempt companies may still appoint auditors voluntarily.", 3: "No such rule exists; firms audit small clients." },
      why: "In many small companies the owners run the business, so the agency problem is small, and an audit fee is a heavy cost relative to size. Exemption lets them decide whether the benefit is worth it.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-06", o: "a1b", type: "match", marks: 2, diff: 2,
      stem: "Would each of the following normally rely on a company's audited financial statements?",
      rows: [
        "A bank considering a loan",
        "A supplier deciding on credit terms",
        "A potential investor",
        "A shopper buying a kettle in one of the company's stores"
      ],
      cols: ["Yes", "No"],
      answer: [0, 0, 0, 1],
      why: "Audited statements are used by many groups beyond shareholders: lenders, suppliers and potential investors all draw on them for decisions that depend on the company's finances. A shopper making a small one-off purchase has no such decision to make and does not normally look at them.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-07", o: "a1b", type: "mc", marks: 2, diff: 2,
      stem: "The risk that users rely on information that turns out to be wrong is called ________.\nWhich words correctly complete this sentence?",
      options: ["audit risk", "detection risk", "information risk", "business risk"],
      answer: 2,
      wrong: { 0: "Audit risk is the risk the auditor gives the wrong opinion on materially misstated statements.", 1: "Detection risk is the part of audit risk the auditor's procedures do not catch.", 3: "Business risk arises from the entity's operations and objectives." },
      why: "Independent assurance exists to reduce information risk: the risk that information prepared by others, which users rely on, is wrong.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-08", o: "a1b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1 A company exempt from audit may choose to be audited.\n2 Assurance work is limited by law to historical financial statements.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: assurance covers sustainability reports, controls, forecasts and more.", 2: "Only statement 1 is correct.", 3: "Statement 1 is correct: exemption is a choice, not a ban." },
      why: "An exempt company may have a voluntary audit. Assurance has spread well beyond historical financial statements, for example to emissions data, internal controls and prospective information.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-09", o: "a1b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are drawbacks of a voluntary audit for a small owner-managed company?",
      options: [
        "The audit fee",
        "Less credible accounts",
        "Time staff spend helping the auditors",
        "Loss of the right to appoint directors",
        "Lenders become less willing to lend"
      ],
      answer: [0, 2],
      wrong: { 1: "An audit makes accounts more credible, not less.", 3: "An audit has no effect on the members' right to appoint directors.", 4: "Lenders are usually more willing to lend with audited accounts." },
      why: "The costs of an audit are the fee and the disruption: management and staff time spent answering questions and finding documents. Credibility with lenders is a benefit, not a drawback.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-10", o: "a1b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following best explains why owners first wanted the accounts of their stewards checked?",
      options: [
        "Laws required every business to file audited accounts",
        "They had placed their resources in the hands of others",
        "Stewards asked to be audited to raise their own pay",
        "Tax authorities refused to accept unchecked accounts"
      ],
      answer: 1,
      wrong: { 0: "The legal requirement came much later than the need.", 2: "The demand came from the owners, not from the stewards.", 3: "The roots of audit lie in owners' needs, not tax rules." },
      why: "Audit grew from stewardship: whenever owners entrusted resources to others, they wanted an independent check on the account those others gave.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-11", o: "a1b", type: "match", marks: 2, diff: 2,
      stem: "Is each of the following an example of assurance work beyond the audit of annual financial statements?",
      rows: [
        "A conclusion on a company's greenhouse gas report",
        "A report on controls at a payroll service organisation",
        "Preparing the monthly management accounts",
        "A review of half-year financial statements"
      ],
      cols: ["Yes", "No"],
      answer: [0, 0, 1, 0],
      why: "Emissions reports, service organisation controls and interim reviews are assurance engagements beyond the annual audit. Preparing management accounts is accounting work with no conclusion, so it gives no assurance.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-12", o: "a1b", type: "mc", marks: 2, diff: 1,
      stem: "What gives an external audit its value to users?",
      options: [
        "The auditor approves the directors' business plans",
        "The auditor is employed by the company",
        "The auditor checks every single transaction recorded during the year",
        "The auditor is independent of those who prepared the statements"
      ],
      answer: 3,
      wrong: { 0: "Approving plans is not part of an audit.", 1: "An employee of the company cannot act as its auditor; independence would be lost.", 2: "Auditors test on a sample basis, guided by risk." },
      why: "Users trust an audit opinion because it comes from someone independent of management. Without independence the opinion would add little to the directors' own account.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-13", o: "a1b", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following is the LEAST likely reason for a company to commission assurance on its sustainability report?",
      options: [
        "Investors want to rely on its emissions figures when choosing where to invest",
        "It wants to show its claims are not greenwashing",
        "A lender links its interest rate to emissions targets",
        "It wants to transfer responsibility for the report to the practitioner"
      ],
      answer: 3,
      wrong: { 0: "Investor reliance is a common reason for assurance.", 1: "Independent assurance supports the credibility of sustainability claims.", 2: "A lender relying on emissions figures is a strong reason for assurance." },
      why: "Assurance raises users' confidence but never moves responsibility for the information from the responsible party to the practitioner. The other options are typical reasons to seek it.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-14", o: "a1b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO factors are commonly used as size tests for audit exemption?",
      options: ["Revenue", "Number of shareholders", "Total assets", "Age of the company", "Number of directors"],
      answer: [0, 2],
      wrong: { 1: "The number of shareholders is not a usual size test.", 3: "How long the company has traded does not decide exemption.", 4: "The number of directors is not a size test." },
      why: "Exemption thresholds are usually based on revenue (turnover), total assets and number of employees. The exact limits differ by country.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-15", o: "a1b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following describes the deterrent effect of an audit?",
      options: [
        "Staff are less likely to commit fraud if they know the accounts will be examined",
        "The audit report prevents competitors from copying the company's products or designs",
        "The auditor can dismiss staff found to be careless",
        "Shareholders cannot sell their shares until the audit is finished"
      ],
      answer: 0,
      wrong: { 1: "An audit has nothing to do with protecting products.", 2: "The auditor has no power to dismiss the client's staff.", 3: "An audit places no limit on share sales." },
      why: "Knowing that an independent auditor will examine the records discourages error and fraud. This deterrent effect is one benefit of audit beyond the opinion itself.",
      rev: ['solve', 'fact']
    },
    // a1c
    {
      id: "a1c-01", o: "a1c", type: "mc", marks: 2, diff: 1,
      stem: "In the agency relationship in a company, the shareholders are the ________.\nWhich word correctly completes this sentence?",
      options: ["principals", "agents", "stewards", "auditors"],
      answer: 0,
      wrong: { 1: "The directors are the agents, acting for the shareholders.", 2: "The directors act as stewards of the shareholders' resources.", 3: "The auditor is a third party who reports on the directors' account." },
      why: "Shareholders own the company and appoint directors to run it on their behalf. The shareholders are principals and the directors their agents.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-02", o: "a1c", type: "mc", marks: 2, diff: 1,
      stem: "What does accountability mean for a company's directors?",
      options: [
        "Keeping the accounting records up to date and in good order every month",
        "Being liable for all of the company's debts",
        "Having to explain and justify their actions to the shareholders",
        "Being free to run the company as they choose"
      ],
      answer: 2,
      wrong: { 0: "Keeping records is a duty, but accountability is wider: answering for how power was used.", 1: "Directors are not normally liable for company debts.", 3: "Accountability limits that freedom by requiring them to answer for it." },
      why: "Accountability is the duty to explain and justify one's use of authority to those who gave it. Directors give an account of their stewardship through the annual financial statements.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-03", o: "a1c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following create the agency problem between shareholders and directors?",
      options: [
        "Directors may have interests that differ from the shareholders'",
        "Shareholders run the company day to day",
        "Directors know more about the company than shareholders",
        "Auditors are appointed by the shareholders",
        "Directors are paid a salary"
      ],
      answer: [0, 2],
      wrong: { 1: "In the agency setting, directors run the company and shareholders do not.", 3: "Appointing auditors is a response to the problem, not its cause.", 4: "A salary alone does not create the problem; differing interests do." },
      why: "The agency problem comes from differing interests and information asymmetry: directors may serve themselves, and shareholders cannot easily see what they do.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-04", o: "a1c", type: "mc", marks: 2, diff: 2,
      stem: "The directors of Fenwick Cables Co receive a bonus based on reported profit for the year. Which risk does this create for the shareholders?",
      options: [
        "The directors may overstate profit to raise their bonus",
        "The directors may understate profit to cut the tax bill",
        "The auditor may refuse to attend the general meeting",
        "Shareholders may be unable to sell their shares"
      ],
      answer: 0,
      wrong: { 1: "A profit-based bonus pushes directors to report more profit, not less.", 2: "The bonus has no bearing on the auditor's attendance.", 3: "The bonus does not restrict share sales." },
      why: "Linking pay to reported profit gives directors a personal reason to overstate profit: an agency conflict. The auditor treats such incentives as a fraud risk factor.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-05", o: "a1c", type: "mc", marks: 2, diff: 2,
      stem: "How does an external audit reduce the agency problem?",
      options: [
        "It lets shareholders vote on each management decision",
        "It aligns the directors' pay with share performance",
        "It removes the information gap between directors and shareholders entirely",
        "It gives shareholders an independent opinion on the directors' account"
      ],
      answer: 3,
      wrong: { 0: "Audit gives no vote on management decisions.", 1: "Pay design is a separate control, set by the board or remuneration committee.", 2: "Audit narrows the gap but cannot remove it: it gives reasonable assurance only." },
      why: "Shareholders cannot check the directors' figures themselves. An independent opinion on whether the statements are free from material misstatement lets them rely on the directors' account of stewardship.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-06", o: "a1c", type: "match", marks: 2, diff: 2,
      stem: "Match each party at Gorsedale Housing, a charity, to its role.",
      rows: ["The donors who fund the charity", "The trustees who run it", "The independent examiner of its accounts"],
      cols: ["Principal", "Agent", "Independent check"],
      answer: [0, 1, 2],
      why: "Donors give resources and are the principals; trustees manage those resources for them and are agents and stewards; the independent examiner checks the trustees' account.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-07", o: "a1c", type: "mc", marks: 2, diff: 2,
      stem: "The audit fee is an example of which type of agency cost?",
      options: ["A bonding cost", "A residual loss", "A monitoring cost", "A sunk cost"],
      answer: 2,
      wrong: { 0: "A bonding cost is taken on by agents to show they can be trusted.", 1: "Residual loss is what principals still lose after monitoring and bonding.", 3: "A sunk cost is a past cost that cannot be recovered; it is not an agency term." },
      why: "Monitoring costs are borne to check what agents do. An external audit checks the directors' account for the shareholders, so its fee is a monitoring cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-08", o: "a1c", type: "mc", marks: 2, diff: 1,
      stem: "Through which document do directors chiefly give an account of their stewardship to shareholders?",
      options: [
        "The board minutes",
        "The annual financial statements",
        "The auditor's audit working papers",
        "The company's budget"
      ],
      answer: 1,
      wrong: { 0: "Board minutes are internal and not given to shareholders.", 2: "Working papers belong to the auditor and are confidential.", 3: "A budget looks forward and is not normally given to shareholders." },
      why: "The annual financial statements, laid before the shareholders, are the directors' main account of how they have used the resources entrusted to them.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-09", o: "a1c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1 The agency problem can arise even when directors are honest.\n2 The agency problem is greatest where owners also manage the company.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: owner-managers have no gap between owner and manager.", 2: "Statement 2 is wrong.", 3: "Statement 1 is correct." },
      why: "Differing interests and the information gap exist whatever directors' honesty. Where owners manage, principal and agent are the same people, so the problem is smallest, not greatest.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-10", o: "a1c", type: "mr", marks: 2, diff: 2,
      stem: "Besides the external audit, which TWO of the following help control the agency problem in a listed company?",
      options: [
        "Independent non-executive directors",
        "Letting the chief executive set all directors' pay",
        "Pay linked to long-term performance",
        "Combining the roles of chair and chief executive",
        "Reducing the information given to shareholders"
      ],
      answer: [0, 2],
      wrong: { 1: "A chief executive setting directors' pay creates a conflict; independent committees should do it.", 3: "Combining the roles concentrates power and weakens oversight.", 4: "Less information widens the gap rather than narrowing it." },
      why: "Independent non-executives monitor the executives, and long-term performance pay aligns directors' interests with shareholders'. Both are standard governance responses to agency.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-11", o: "a1c", type: "mc", marks: 2, diff: 3,
      stem: "Tamsin owns 60% of Ridley Ovens Ltd and is its only director. The other 40% is held by 30 investors who take no part in running it. Why does an audit still matter here?",
      options: [
        "Tamsin is the agent of the auditor",
        "Tamsin cannot read her own company's accounts",
        "The law forbids a majority owner from also acting as the company's director",
        "The minority investors depend on Tamsin's account of the business"
      ],
      answer: 3,
      wrong: { 0: "The auditor is not a principal; the investors are.", 1: "The issue is the investors' need for assurance, not Tamsin's ability.", 2: "A majority owner may be a director." },
      why: "Tamsin controls the company, while the 30 investors own part of it but cannot see inside. For them she is an agent and steward, so an independent check on her account still has value.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-12", o: "a1c", type: "match", marks: 2, diff: 2,
      stem: "Are the following true or false?",
      rows: [
        "Stewardship means looking after resources that belong to others",
        "Information asymmetry means shareholders know more than directors",
        "The auditor reports to the shareholders",
        "Directors are the principals in a company"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Stewards manage others' resources. In a company, directors know more than shareholders, not the reverse. The auditor reports to the shareholders, who are the principals; directors are their agents.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-13", o: "a1c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is a bonding cost?",
      options: [
        "A director agreeing to extra reporting to the board",
        "The fee paid for the external audit",
        "Profit lost because directors avoided a good project",
        "The pay of independent non-executive directors"
      ],
      answer: 0,
      wrong: { 1: "The audit fee is a monitoring cost.", 2: "That is residual loss, which remains despite controls.", 3: "Non-executives monitor the executives; their pay is a monitoring cost." },
      why: "Bonding costs are taken on by agents to show principals they can be trusted, such as accepting extra reporting or contract terms that bind them.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-14", o: "a1c", type: "mc", marks: 2, diff: 3,
      stem: "The council of Brennock, a town, spends taxpayers' money on public services. Who are the principals?",
      options: ["The council's managers", "The taxpayers", "The council's suppliers", "The council's auditor"],
      answer: 1,
      wrong: { 0: "Managers act for the council and, through it, for taxpayers: they are agents.", 2: "Suppliers trade with the council; they are not principals in the agency chain.", 3: "The auditor checks the account; it is not a principal." },
      why: "Public bodies manage resources on behalf of taxpayers, who are the principals. Councillors and managers are agents and must account for their stewardship, often through a public audit.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-15", o: "a1c", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following would MOST increase the agency problem at a listed company?",
      options: [
        "Shares held by many small investors with no board seat",
        "A large shareholder that meets the board each quarter",
        "Directors who also own most of the shares",
        "A strong independent audit committee"
      ],
      answer: 0,
      wrong: { 1: "An active large shareholder monitors the board and narrows the gap.", 2: "Directors who own most of the shares have interests close to the owners'.", 3: "An independent audit committee is a control that reduces the problem." },
      why: "The agency problem is greatest where owners are many, dispersed and poorly informed, so no one shareholder can monitor the directors closely.",
      rev: ['solve', 'fact']
    },
    // a1d
    {
      id: "a1d-01", o: "a1d", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are elements of an assurance engagement?",
      options: ["Suitable criteria", "A fixed fee", "A written assurance report", "An audit committee", "A management letter"],
      answer: [0, 2],
      wrong: { 1: "Fees are agreed in the engagement letter but are not an element of assurance.", 3: "Many clients have no audit committee.", 4: "A letter on control deficiencies is a by-product, not an element." },
      why: "The five elements are a three-party relationship, an appropriate subject matter, suitable criteria, sufficient appropriate evidence and a written assurance report.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-02", o: "a1d", type: "mc", marks: 2, diff: 1,
      stem: "In a three-party relationship, the party responsible for the subject matter is the ________.\nWhich words correctly complete this sentence?",
      options: ["practitioner", "intended user", "regulator", "responsible party"],
      answer: 3,
      wrong: { 0: "The practitioner gathers evidence and reports a conclusion.", 1: "The intended user relies on the report.", 2: "A regulator may be an intended user, but it is not the responsible party." },
      why: "The responsible party, usually management, is responsible for the subject matter. The practitioner reports to intended users on information about it.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-03", o: "a1d", type: "match", marks: 2, diff: 2,
      stem: "Kestrel Ferries Co engages Baines & Co to report to its lenders on its punctuality statistics. Match each to its role.",
      rows: ["Baines & Co", "Kestrel Ferries Co's management", "The lenders"],
      cols: ["Practitioner", "Responsible party", "Intended user"],
      answer: [0, 1, 2],
      why: "Baines gathers evidence and reports (practitioner); Kestrel's management is responsible for the statistics (responsible party); the lenders rely on the report (intended users).",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-04", o: "a1d", type: "mc", marks: 2, diff: 2,
      stem: "What is the main purpose of an assurance engagement?",
      options: [
        "To raise intended users' confidence in information",
        "To transfer responsibility for information to the practitioner",
        "To prepare information for the responsible party",
        "To guarantee that information is free from all error"
      ],
      answer: 0,
      wrong: { 1: "Responsibility stays with the responsible party.", 2: "Preparing information is not assurance.", 3: "No assurance engagement gives a guarantee." },
      why: "An assurance engagement is designed to enhance the degree of confidence of intended users, other than the responsible party, in information about a subject matter.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-05", o: "a1d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO are characteristics of suitable criteria?",
      options: ["Neutrality", "Flexibility", "Reliability", "Secrecy", "Profitability"],
      answer: [0, 2],
      wrong: { 1: "Criteria that can bend to suit the result would not give consistent measurement.", 3: "Criteria must be available to users so they understand the conclusion.", 4: "Profitability is a measure of the business, not a quality of criteria." },
      why: "Suitable criteria are relevant, complete, reliable, neutral and understandable, so the subject matter can be measured consistently and users understand the result.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-06", o: "a1d", type: "mc", marks: 2, diff: 2,
      stem: "In the audit of a company's financial statements, what are the criteria?",
      options: [
        "The auditor's own personal view of good practice",
        "The company's internal policies alone",
        "The applicable financial reporting framework",
        "The shareholders' expectations of profit"
      ],
      answer: 2,
      wrong: { 0: "The auditor measures against an accepted framework, not personal preference.", 1: "Internal policies must themselves follow the framework.", 3: "Expectations of profit are not a benchmark for measurement." },
      why: "The financial statements are measured against the applicable financial reporting framework, such as IFRS. It is the benchmark that makes the opinion meaningful.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-07", o: "a1d", type: "mc", marks: 2, diff: 3,
      stem: "Morvah Farms Co asks Pendle & Co for assurance on its claim to be 'kind to the countryside'. No measure of this has been defined. Which element is missing?",
      options: ["A three-party relationship", "A written report", "Suitable criteria", "A practitioner"],
      answer: 2,
      wrong: { 0: "Pendle, Morvah's management and its customers could form the three parties.", 1: "A report could be written, but there would be nothing to measure against.", 3: "Pendle & Co is the practitioner." },
      why: "Without a defined benchmark there are no suitable criteria, so the subject matter cannot be measured consistently and evidence cannot support a conclusion. Pendle should not accept it as an assurance engagement.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-08", o: "a1d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about assurance engagements true or false?",
      rows: [
        "The criteria must be available to the intended users",
        "The practitioner may give an oral conclusion instead of a written report",
        "Evidence must be sufficient and appropriate",
        "Subject matter must be capable of consistent measurement"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Users must be able to see the criteria to understand the conclusion, and the engagement ends in a written report. Evidence must be sufficient and appropriate, and the subject matter measurable against criteria.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-09", o: "a1d", type: "mc", marks: 2, diff: 1,
      stem: "In an audit of a company's financial statements, who are the main intended users?",
      options: ["The directors", "The audit firm's partners", "The finance staff", "The shareholders"],
      answer: 3,
      wrong: { 0: "The directors are the responsible party.", 1: "The partners form the practitioner side.", 2: "Finance staff work for the responsible party." },
      why: "The auditor's report is addressed to the shareholders, the main intended users. Management is the responsible party; it may read the report too, but the report exists for users other than management.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-10", o: "a1d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following subject matters is LEAST suitable for an assurance engagement?",
      options: [
        "The number of customer complaints received in a year",
        "Carbon emissions measured under a published protocol",
        "Whether the chief executive is a good leader",
        "Revenue for the year under IFRS"
      ],
      answer: 2,
      wrong: { 0: "Complaints can be counted against a clear definition.", 1: "A published protocol gives suitable criteria.", 3: "IFRS gives criteria for measuring revenue." },
      why: "Subject matter must be identifiable and capable of consistent measurement against criteria. 'A good leader' is a personal judgement with no agreed benchmark.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-11", o: "a1d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1 In an audit, management is the responsible party.\n2 The practitioner must be independent of the responsible party.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: independence is required.", 1: "Statement 1 is also correct.", 3: "Both statements are correct." },
      why: "Management is responsible for the financial statements, so it is the responsible party. The practitioner must be independent of it, otherwise the conclusion would not raise users' confidence.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-12", o: "a1d", type: "mc", marks: 2, diff: 2,
      stem: "Which element of an assurance engagement requires the practitioner to stay sceptical while gathering information to support the conclusion?",
      options: [
        "Suitable criteria",
        "Sufficient appropriate evidence",
        "The subject matter",
        "The written assurance report and its wording"
      ],
      answer: 1,
      wrong: { 0: "Criteria are the benchmark, not the information gathered.", 2: "The subject matter is what is measured.", 3: "The report communicates the conclusion once the evidence is in." },
      why: "The practitioner plans and performs the engagement with scepticism to obtain sufficient appropriate evidence about the subject matter information, which supports the conclusion.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-13", o: "a1d", type: "mr", marks: 2, diff: 3,
      stem: "Ellery Hotels Co asks its auditor for assurance on its 'guest satisfaction score'. Which TWO matters must the auditor confirm before accepting?",
      options: [
        "The score is measured under clear, consistent rules",
        "The score is higher than last year",
        "There are intended users other than Ellery's management",
        "Ellery's management will sign the report",
        "The auditor will design the survey questions"
      ],
      answer: [0, 2],
      wrong: { 1: "Assurance is about reliability of the score, not whether it improved.", 3: "The practitioner signs the assurance report, not management.", 4: "If the practitioner designed the measure, independence and the attestation basis would be compromised." },
      why: "Before accepting, the practitioner confirms the elements are present: suitable criteria for measuring the score and intended users beyond the responsible party.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-14", o: "a1d", type: "mc", marks: 2, diff: 1,
      stem: "How many elements does an assurance engagement have?",
      options: ["Three", "Four", "Five", "Six"],
      answer: 2,
      wrong: { 0: "Three is the number of parties, which is only one element.", 1: "Four leaves out one of the elements.", 3: "There is no sixth element." },
      why: "The five elements are a three-party relationship, an appropriate subject matter, suitable criteria, sufficient appropriate evidence and a written assurance report.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-15", o: "a1d", type: "mc", marks: 2, diff: 3,
      stem: "Saltmarsh Co's managing director asks for an assurance report on its budget, to be read only by himself. Why is this not an assurance engagement?",
      options: [
        "A budget can never be measured against criteria",
        "The report would be oral",
        "There is no practitioner",
        "The only user is the responsible party"
      ],
      answer: 3,
      wrong: { 0: "Prospective information can be the subject of assurance against suitable assumptions and criteria.", 1: "Nothing suggests the report would be oral.", 2: "A practitioner has been asked to act." },
      why: "An assurance engagement raises the confidence of intended users other than the responsible party. If the only reader is management itself, the three-party relationship is missing.",
      rev: ['solve', 'fact']
    },
    // a1e
    {
      id: "a1e-01", o: "a1e", type: "match", marks: 2, diff: 1,
      stem: "What level of assurance does each engagement give?",
      rows: [
        "External audit",
        "Review of interim financial statements",
        "Agreed-upon procedures",
        "Compilation of accounts"
      ],
      cols: ["Reasonable", "Limited", "None"],
      answer: [0, 1, 2, 2],
      why: "An audit gives reasonable assurance and a review limited assurance. Agreed-upon procedures report factual findings and compilations help prepare information: neither gives assurance.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1e-02", o: "a1e", type: "mc", marks: 2, diff: 1,
      stem: "Which procedures does a review engagement mainly rely on?",
      options: [
        "Inspection of every document",
        "Tests of controls over every system",
        "External confirmations and stock counts",
        "Inquiry and analytical procedures"
      ],
      answer: 3,
      wrong: { 0: "Not even an audit inspects every document.", 1: "A review does not normally test controls.", 2: "These are typical audit procedures, used in a review only if needed." },
      why: "A review gives limited assurance, mostly from inquiry of management and analytical procedures, so it involves far less work than an audit.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1e-03", o: "a1e", type: "mc", marks: 2, diff: 2,
      stem: "In which engagement does the practitioner measure or evaluate the subject matter?",
      options: [
        "An attestation engagement",
        "A direct engagement",
        "An agreed-upon procedures engagement",
        "A compilation engagement"
      ],
      answer: 1,
      wrong: { 0: "In attestation the responsible party measures the subject matter and the practitioner reports on that information.", 2: "Agreed-upon procedures report factual findings without measuring against criteria.", 3: "A compilation helps prepare information and gives no assurance." },
      why: "In a direct engagement the practitioner measures or evaluates the underlying subject matter against the criteria. In an attestation engagement the responsible party does the measuring.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1e-04", o: "a1e", type: "mc", marks: 2, diff: 2,
      stem: "Mossbank Tyres Ltd's franchisor asks an accountant to check that each branch's sales returns agree to its till records, and to list any differences without giving an overall conclusion. Which engagement is this?",
      options: [
        "A review engagement",
        "An external audit",
        "An agreed-upon procedures engagement",
        "A direct assurance engagement on sales"
      ],
      answer: 2,
      wrong: { 0: "A review ends in a limited assurance conclusion, which is not wanted here.", 1: "An audit gives an opinion on the financial statements as a whole.", 3: "A direct engagement still ends in a conclusion against criteria." },
      why: "Performing specified procedures and reporting factual findings, leaving users to draw their own conclusions, is an agreed-upon procedures engagement. It gives no assurance.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1e-05", o: "a1e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are assurance engagements?",
      options: [
        "A review of half-year financial statements",
        "Preparing a client's tax return",
        "Assurance on a greenhouse gas statement",
        "Compiling a client's annual accounts",
        "Performing agreed-upon procedures"
      ],
      answer: [0, 2],
      wrong: { 1: "Tax work is a non-assurance service.", 3: "A compilation gives no assurance.", 4: "Agreed-upon procedures report factual findings, with no assurance." },
      why: "A review of interim statements gives limited assurance, and assurance on emissions gives reasonable or limited assurance. Tax work, compilations and agreed-upon procedures give none.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1e-06", o: "a1e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is a reason a company might choose a review rather than an audit, where the law does not require an audit?",
      options: [
        "A review gives the same assurance as an audit",
        "A review costs less and gives enough comfort for its users",
        "A review means management is no longer responsible for the accounts",
        "A review needs no evidence at all"
      ],
      answer: 1,
      wrong: { 0: "A review gives limited, not reasonable, assurance.", 2: "Management keeps responsibility in every engagement.", 3: "A review needs evidence, mainly from inquiry and analytical procedures." },
      why: "A review involves less work and so a lower fee, and limited assurance may be enough for users such as a lender of a small, exempt company.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1e-07", o: "a1e", type: "match", marks: 2, diff: 2,
      stem: "Is each engagement an attestation engagement or a direct engagement?",
      rows: [
        "Management prepares an emissions report and the practitioner reports on it",
        "The practitioner measures a client's water use against agreed criteria and reports the result",
        "The auditor reports on management's financial statements"
      ],
      cols: ["Attestation", "Direct"],
      answer: [0, 1, 0],
      why: "Where the responsible party measures the subject matter and the practitioner reports on that information, it is attestation (as in an audit). Where the practitioner measures, it is direct.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1e-08", o: "a1e", type: "mc", marks: 2, diff: 1,
      stem: "Under which standards is an external audit of financial statements carried out?",
      options: [
        "International Standards on Auditing",
        "International Financial Reporting Standards",
        "The company's articles of association",
        "The tax authority's guidance"
      ],
      answer: 0,
      wrong: { 1: "IFRS are the criteria the statements are prepared under, not the auditing standards.", 2: "The articles govern the company's internal affairs.", 3: "Tax guidance does not govern the audit." },
      why: "Audits of historical financial statements are carried out under the International Standards on Auditing, or national standards based on them.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1e-09", o: "a1e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1 A compilation engagement gives limited assurance.\n2 Agreed-upon procedures end in a report of factual findings.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: a compilation gives no assurance.", 2: "Statement 1 is wrong.", 3: "Statement 2 is correct." },
      why: "A compilation helps management prepare financial information and gives no assurance. Agreed-upon procedures report factual findings for users to judge.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1e-10", o: "a1e", type: "mc", marks: 2, diff: 2,
      stem: "Brightwell Energy Co asks a practitioner for assurance on its forecast for the next two years, for a bank. What kind of information is the subject matter?",
      options: [
        "Historical financial information",
        "Prospective financial information",
        "Non-financial historical information",
        "Internal control information"
      ],
      answer: 1,
      wrong: { 0: "A forecast looks forward, so it is not historical.", 2: "A forecast is financial and forward-looking.", 3: "The subject matter is the forecast, not controls." },
      why: "Forecasts and projections are prospective financial information. Assurance on them is limited, as they rest on assumptions about the future, and it is given under a separate assurance standard.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1e-11", o: "a1e", type: "mr", marks: 2, diff: 3,
      stem: "Which TWO statements about a review of financial statements are correct?",
      options: [
        "It gives a conclusion in negative form",
        "It involves the same procedures as an audit, done faster",
        "It mainly uses inquiry and analytical procedures",
        "It gives no assurance",
        "It is required by law for every listed company's annual accounts"
      ],
      answer: [0, 2],
      wrong: { 1: "A review involves far fewer procedures than an audit.", 3: "A review gives limited assurance, which is meaningful.", 4: "Listed companies' annual accounts need a full audit." },
      why: "A review gives limited assurance from inquiry and analytical procedures and states its conclusion negatively: nothing has come to the practitioner's attention.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1e-12", o: "a1e", type: "mc", marks: 2, diff: 1,
      stem: "Which engagement involves a practitioner helping management to prepare financial information, giving no assurance?",
      options: ["A review engagement", "A compilation engagement", "An external audit", "An attestation engagement"],
      answer: 1,
      wrong: { 0: "A review gives limited assurance.", 2: "An audit gives reasonable assurance.", 3: "An attestation engagement is a type of assurance engagement." },
      why: "In a compilation, the practitioner uses accounting expertise to help management prepare and present financial information. No evidence is gathered for a conclusion, so no assurance is given.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1e-13", o: "a1e", type: "match", marks: 2, diff: 2,
      stem: "Match each user need to the engagement that best meets it.",
      rows: [
        "A law requires an opinion on the annual accounts",
        "A lender wants some comfort on an exempt company's accounts at low cost",
        "A licensor wants specific royalty figures checked, drawing its own conclusions"
      ],
      cols: ["External audit", "Review", "Agreed-upon procedures"],
      answer: [0, 1, 2],
      why: "A legal requirement for an opinion calls for an audit. Some comfort at lower cost fits a review. Specific checks with the user drawing conclusions fit agreed-upon procedures.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1e-14", o: "a1e", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following is NOT usually a subject matter of an assurance engagement?",
      options: [
        "Controls at a service organisation",
        "A sustainability report",
        "Interim financial statements",
        "A company's choice of marketing slogan"
      ],
      answer: 3,
      wrong: { 0: "Reports on controls at service organisations are common assurance work.", 1: "Sustainability reports are increasingly assured.", 2: "Interim statements are often reviewed." },
      why: "A marketing slogan is a creative choice with no criteria to measure it against. The others are identifiable subject matters that can be measured consistently.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1e-15", o: "a1e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following best describes an attestation engagement?",
      options: [
        "The practitioner prepares the information and signs it",
        "The practitioner reports on information the responsible party has measured",
        "The practitioner performs procedures chosen by the user and reports findings",
        "The practitioner measures the subject matter and reports the result"
      ],
      answer: 1,
      wrong: { 0: "Preparing the information would be a compilation and would break independence for assurance.", 2: "That describes agreed-upon procedures.", 3: "That describes a direct engagement." },
      why: "In attestation the responsible party measures the subject matter against the criteria, and the practitioner gathers evidence and reports on that subject matter information. A financial statement audit is an example.",
      rev: ['solve', 'fact']
    },
    // a1f
    {
      id: "a1f-01", o: "a1f", type: "mc", marks: 2, diff: 1,
      stem: "Reasonable assurance is ________.\nWhich words correctly complete this sentence?",
      options: [
        "a guarantee that statements are correct",
        "the same as limited assurance",
        "a moderate level from inquiry alone",
        "a high but not absolute level of assurance"
      ],
      answer: 3,
      wrong: { 0: "No audit gives a guarantee.", 1: "Limited assurance is a lower level.", 2: "That is closer to limited assurance." },
      why: "Reasonable assurance is high but not absolute, obtained by reducing audit risk to an acceptably low level. It is the assurance an audit gives.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1f-02", o: "a1f", type: "match", marks: 2, diff: 1,
      stem: "Match each feature to the level of assurance it belongs to.",
      rows: [
        "Expressed in positive form",
        "Expressed in negative form",
        "Given by an external audit",
        "Given by a review engagement"
      ],
      cols: ["Reasonable assurance", "Limited assurance"],
      answer: [0, 1, 0, 1],
      why: "An audit gives reasonable assurance in positive form ('in our opinion...'). A review gives limited assurance in negative form ('nothing has come to our attention...').",
      rev: ['solve', 'fact']
    },
    {
      id: "a1f-03", o: "a1f", type: "mc", marks: 2, diff: 1,
      stem: "Which wording expresses reasonable assurance?",
      options: [
        "Nothing has come to our attention that the statements are misstated",
        "We have compiled these statements from the records provided",
        "In our opinion, the statements give a true and fair view",
        "We found the following differences in the records checked"
      ],
      answer: 2,
      wrong: { 0: "Negative form expresses limited assurance.", 1: "This is a compilation report, with no assurance.", 3: "Factual findings come from agreed-upon procedures." },
      why: "Reasonable assurance is stated positively, as a direct opinion: the financial statements give a true and fair view (or present fairly, in all material respects).",
      rev: ['solve', 'fact']
    },
    {
      id: "a1f-04", o: "a1f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are reasons why an audit cannot give absolute assurance?",
      options: [
        "Auditors test samples rather than every item",
        "Auditors are not independent of the client",
        "Many figures depend on estimates and judgement",
        "Auditors are not allowed to inspect documents",
        "The ISAs forbid auditors from asking questions"
      ],
      answer: [0, 2],
      wrong: { 1: "Auditors must be independent; that is a requirement, not a limitation.", 3: "Auditors may and do inspect documents.", 4: "Inquiry is a standard audit procedure." },
      why: "Sampling, the judgement in estimates, the persuasive nature of evidence and the chance of concealed fraud all mean an audit gives reasonable, never absolute, assurance.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1f-05", o: "a1f", type: "mc", marks: 2, diff: 2,
      stem: "In a true and fair view, what does 'fair' mean?",
      options: [
        "The figures agree exactly with the bank statements and the ledgers",
        "The statements are presented without bias and reflect substance",
        "The auditor's fee was fair",
        "Every shareholder is treated equally in dividends"
      ],
      answer: 1,
      wrong: { 0: "Agreement to records is closer to 'true', and exact agreement is not required.", 2: "The fee is not part of the view given.", 3: "Dividend policy is not what 'fair' refers to." },
      why: "'Fair' means the information is presented impartially, without bias, and reflects the commercial substance of transactions. 'True' means factually correct and in line with the framework.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1f-06", o: "a1f", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1 Limited assurance is a meaningful level of assurance.\n2 Limited assurance requires more evidence than reasonable assurance.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: limited assurance needs less evidence.", 2: "Statement 2 is wrong.", 3: "Statement 1 is correct." },
      why: "Limited assurance is meaningful but lower than reasonable assurance, so it is obtained from fewer procedures and less evidence.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1f-07", o: "a1f", type: "mc", marks: 2, diff: 2,
      stem: "Dawlish Signs Co's chairman reads the review report on its half-year results: 'nothing has come to our attention...'. He asks if the reviewer has checked everything. What is the best reply?",
      options: [
        "Yes, the wording means every balance was tested",
        "Yes, as the review was carried out under the ISAs for audits",
        "No, the reviewer gives only an opinion on internal controls",
        "No, a review mainly uses inquiry and analytical procedures"
      ],
      answer: 3,
      wrong: { 0: "Negative wording reflects fewer procedures, not complete testing.", 1: "A review is not an audit and does not give reasonable assurance.", 2: "The review covered the half-year results, not controls." },
      why: "A review is based mostly on inquiry and analytical procedures. It gives limited assurance, which is why the conclusion is in negative form.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1f-08", o: "a1f", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements true or false?",
      rows: [
        "'Presents fairly, in all material respects' means the same as 'gives a true and fair view'",
        "True and fair means every figure is exactly right",
        "A true and fair view can contain immaterial misstatements",
        "Reasonable assurance can become absolute if more staff are used"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "The two opinion phrases are treated as equivalent. A true and fair view allows immaterial misstatement; it does not mean perfect precision. Limitations of audit mean no amount of work gives absolute assurance.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1f-09", o: "a1f", type: "mc", marks: 2, diff: 1,
      stem: "Which engagement gives limited assurance?",
      options: [
        "A compilation",
        "An external audit of the annual accounts",
        "Agreed-upon procedures",
        "A review of financial statements"
      ],
      answer: 3,
      wrong: { 0: "A compilation gives no assurance.", 1: "An audit gives reasonable assurance.", 2: "Agreed-upon procedures give no assurance." },
      why: "A review of financial statements gives limited assurance, based mainly on inquiry and analytical procedures, and expressed in negative form.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1f-10", o: "a1f", type: "mc", marks: 2, diff: 3,
      stem: "Why do audits of financial statements use the positive form of conclusion?",
      options: [
        "The auditor has done enough work to give a direct opinion",
        "The auditor prepared the statements and can vouch for them",
        "Negative form is not allowed by company law",
        "Users prefer shorter reports"
      ],
      answer: 0,
      wrong: { 1: "The auditor does not prepare the statements.", 2: "The choice of form follows the assurance obtained, not a legal ban.", 3: "Report length does not decide the form." },
      why: "Positive form is used when the practitioner has obtained reasonable assurance, through enough work to state a direct opinion. Limited assurance supports only the weaker negative form.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1f-11", o: "a1f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO features make a set of financial statements 'true'?",
      options: [
        "They are factually correct",
        "They comply with the applicable framework",
        "They have been approved by the shareholders",
        "They show a profit",
        "They have been prepared by the auditor"
      ],
      answer: [0, 1],
      wrong: { 2: "Approval by shareholders does not make statements true.", 3: "A loss can be shown truly too.", 4: "The auditor does not prepare the statements." },
      why: "'True' means the information is factually correct, agrees with the underlying records and complies with the framework. 'Fair' adds freedom from bias and faithful presentation of substance.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1f-12", o: "a1f", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is a limitation of audit that comes from the nature of evidence?",
      options: [
        "The auditor must be independent",
        "Most evidence persuades rather than proves",
        "The auditor reports to the shareholders",
        "The audit must follow the ISAs"
      ],
      answer: 1,
      wrong: { 0: "Independence is a requirement, not a limitation.", 2: "Reporting to shareholders is a feature, not a limitation.", 3: "Following the ISAs supports quality; it is not a limitation of evidence." },
      why: "Audit evidence is mostly persuasive rather than conclusive, so the auditor can reach reasonable but not absolute assurance.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1f-13", o: "a1f", type: "mc", marks: 2, diff: 3,
      stem: "Linhope Coaches Co's statements contain a $3,000 error in prepayments. Materiality is $40,000. There are no other errors. Can the statements still give a true and fair view?",
      options: [
        "No, any error stops a true and fair view",
        "No, unless the shareholders agree to accept it",
        "Yes, as an error found by the auditor is always ignored",
        "Yes, as the error is immaterial and has no special nature"
      ],
      answer: 3,
      wrong: { 0: "A true and fair view allows immaterial misstatements.", 1: "Shareholder agreement is not the test.", 2: "Errors found are not always ignored; material ones must be corrected or the opinion modified." },
      why: "A true and fair view means free from material misstatement. A $3,000 error in prepayments, well below materiality and with no sensitive nature, does not stop the view being true and fair.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1f-14", o: "a1f", type: "match", marks: 2, diff: 3,
      stem: "Match each conclusion to the engagement it comes from.",
      rows: [
        "In our opinion, the statements present fairly, in all material respects...",
        "Nothing has come to our attention that causes us to believe...",
        "We agreed the totals on the schedule to the ledger and found two differences"
      ],
      cols: ["Audit", "Review", "Agreed-upon procedures"],
      answer: [0, 1, 2],
      why: "Positive form with 'in our opinion' is an audit; negative form is a review; a list of factual findings comes from agreed-upon procedures.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1f-15", o: "a1f", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is the main reason limited assurance costs less than reasonable assurance?",
      options: [
        "Fewer and less detailed procedures are carried out",
        "No evidence is gathered",
        "The client's staff do the testing",
        "The report is given orally and not written down at all"
      ],
      answer: 0,
      wrong: { 1: "Limited assurance still needs evidence, mainly from inquiry and analytical procedures.", 2: "The practitioner gathers the evidence, not the client.", 3: "A limited assurance conclusion is still a written report." },
      why: "Limited assurance comes from a narrower set of procedures, mostly inquiry and analytical procedures, so less time is spent and the fee is lower.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1f-16",
      o: "a1f",
      type: "match",
      marks: 2,
      diff: 2,
      stem: "Are the following statements about limited assurance true or false?",
      rows: [
        "A review of interim financial information usually gives limited assurance",
        "Limited assurance is usually expressed in a negative form, such as 'nothing has come to our attention'",
        "A review relies mainly on enquiry and analytical procedures",
        "An audit gives a higher level of assurance than a review"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 0, 0],
      why: "All four are true: a review gives limited assurance, reported in negative form, from mainly enquiry and analytical procedures, so it gives less assurance than an audit's reasonable assurance.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-a1-01", area: "a", o: ["a1a", "a1b", "a1c"],
      scenario: "Wendlebury Kitchens Co makes kitchen units and has about 400 shareholders, few of whom attend meetings. Its five directors run the business and receive a bonus of 10% of reported profit above $2m. Last year the company only just passed that level. Asher & Co has audited Wendlebury for three years. At a planning meeting the finance director, Imogen Vale, said: 'Your audit should catch every error in our accounts, as you have been here long enough to know them inside out. And since you check everything, we can relax our own controls.' Imogen also asked whether Wendlebury could stop having an audit to save the fee. The company is well above the size limits for audit exemption, and it has a large bank loan whose terms require audited accounts each year.",
      items: [
        {
          id: "mtq-a1-01-1", type: "mc", marks: 2, diff: 2,
          stem: "Which statement best describes the responsibility for preventing and detecting errors and fraud at Wendlebury?",
          options: [
            "It rests mainly with Asher & Co, as the auditor",
            "It is shared equally between Asher & Co and Wendlebury's five directors",
            "It rests mainly with the directors and those charged with governance",
            "It rests with the shareholders, who appoint the directors"
          ],
          answer: 2,
          wrong: { 0: "The auditor looks for material misstatement but does not carry the main duty.", 1: "The duty is not shared equally; the auditor's role is to report an opinion.", 3: "Shareholders do not run the company's controls." },
          why: "Management and those charged with governance have the primary responsibility for preventing and detecting fraud and error, through internal control. The audit does not relieve them of it.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a1-01-2", type: "mc", marks: 2, diff: 2,
          stem: "Imogen expects the audit to catch every error. What is Asher & Co's audit designed to find?",
          options: [
            "Every error, given three years' knowledge of the accounts",
            "Misstatements that are material, alone or together",
            "Only frauds committed by the five directors",
            "Only the figures the directors ask it to check"
          ],
          answer: 1,
          wrong: { 0: "Knowing the client well does not change the aim: the audit works to materiality and gives reasonable assurance.", 2: "The audit covers material misstatement from fraud or error, by anyone.", 3: "The auditor decides the scope of its work, not the directors." },
          why: "The auditor seeks reasonable assurance that the statements as a whole are free from material misstatement, alone or in aggregate, from fraud or error. Small errors may go unfound, so the audit cannot catch every one.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a1-01-3", type: "mc", marks: 2, diff: 2,
          stem: "In the agency relationship at Wendlebury, what role do the directors play?",
          options: ["Principals", "Agents", "Intended users", "Practitioners"],
          answer: 1,
          wrong: { 0: "The 400 shareholders are the principals.", 2: "The shareholders are the intended users of the audit report.", 3: "Asher & Co is the practitioner." },
          why: "The shareholders own Wendlebury and the directors run it for them, so the directors are agents who must account for their stewardship.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a1-01-4", type: "mc", marks: 2, diff: 3,
          stem: "How should the directors' profit bonus affect Asher & Co's audit?",
          options: [
            "It should be ignored, as directors' pay is a matter for the board and shareholders",
            "Asher & Co should set the bonus for the directors",
            "It means Asher & Co must test every sale in the year",
            "It is an incentive to overstate profit that raises the risk of misstatement"
          ],
          answer: 3,
          wrong: { 0: "Incentives that could lead to misstatement are relevant to audit risk.", 1: "The auditor has no role in setting directors' pay.", 2: "The response is focused procedures and scepticism, not testing every item." },
          why: "A bonus tied to reported profit, near the threshold, gives directors a reason to overstate profit. The auditor treats it as a fraud risk factor and plans with heightened scepticism.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a1-01-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about stopping the audit true or false?",
          rows: [
            "Wendlebury may stop having an audit to save the fee",
            "The bank's loan terms give a reason to keep the audit even apart from the law",
            "An audit makes Wendlebury's accounts more credible to its 400 shareholders",
            "Dropping the audit would remove the agency problem"
          ],
          cols: ["True", "False"],
          answer: [1, 0, 0, 1],
          why: "Wendlebury is above the exemption limits, so the law requires an audit, and its bank requires one too. Audit adds credibility for owners who cannot watch the directors; dropping it would leave the agency problem unchecked.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-a1-02", area: "a", o: ["a1d", "a1e", "a1f"],
      scenario: "Carrow Rail Co runs regional train services. Its annual financial statements are audited by Tennant & Co. This year Carrow has asked Tennant for three more pieces of work. First, a review of its half-year financial statements, to be published for investors. Second, assurance on its punctuality report, which Carrow's management prepares using the transport regulator's published definition of a late train; the report goes to the regulator. Third, the regional transport authority wants Tennant to check that the passenger numbers on 20 selected routes agree to ticket machine records, and to list any differences without drawing a conclusion. Carrow's chief executive, Gideon Platt, has also suggested that Tennant should 'decide for itself what punctuality means' if it disagrees with the regulator's definition.",
      items: [
        {
          id: "mtq-a1-02-1", type: "mc", marks: 2, diff: 2,
          stem: "What level of assurance will the review of the half-year statements give?",
          options: ["Reasonable assurance", "Limited assurance", "No assurance", "Absolute assurance"],
          answer: 1,
          wrong: { 0: "Reasonable assurance comes from a full audit.", 2: "A review is an assurance engagement and gives limited assurance.", 3: "No engagement gives absolute assurance." },
          why: "A review of interim financial statements relies mainly on inquiry and analytical procedures and gives limited assurance, stated in negative form.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a1-02-2", type: "match", marks: 2, diff: 2,
          stem: "In the punctuality engagement, match each to its role.",
          rows: [
            "Tennant & Co",
            "Carrow's management",
            "The transport regulator",
            "The regulator's definition of a late train"
          ],
          cols: ["Practitioner", "Responsible party", "Intended user", "Criteria"],
          answer: [0, 1, 2, 3],
          why: "Tennant reports (practitioner); Carrow's management prepares the report (responsible party); the regulator relies on it (intended user); the published definition is the benchmark (criteria).",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a1-02-3", type: "mc", marks: 2, diff: 2,
          stem: "What type of engagement is the work for the regional transport authority on passenger numbers?",
          options: [
            "A review engagement",
            "An attestation engagement",
            "A compilation engagement",
            "An agreed-upon procedures engagement"
          ],
          answer: 3,
          wrong: { 0: "A review gives a limited assurance conclusion, which is not wanted.", 1: "An attestation engagement ends in an assurance conclusion.", 2: "Tennant is not helping to prepare the figures." },
          why: "Tennant performs procedures the user specified and reports factual findings, leaving the authority to draw its own conclusions. This is agreed-upon procedures, which gives no assurance.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a1-02-4", type: "mc", marks: 2, diff: 3,
          stem: "Is the punctuality engagement an attestation or a direct engagement, and why?",
          options: [
            "Attestation, as Carrow's management measures punctuality",
            "Direct, as Tennant measures punctuality itself against the definition",
            "Attestation, as the regulator measures punctuality",
            "Direct, as the regulator set the criteria"
          ],
          answer: 0,
          wrong: { 1: "Carrow's management prepares the report; Tennant does not measure it.", 2: "The regulator is the user, not the party measuring.", 3: "Who sets the criteria does not decide the type of engagement." },
          why: "In attestation the responsible party measures the subject matter against the criteria and the practitioner reports on that information. Carrow's management prepares the punctuality report, so this is attestation.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a1-02-5", type: "mc", marks: 2, diff: 3,
          stem: "How should Tennant respond to Gideon's suggestion about the meaning of punctuality?",
          options: [
            "Agree, as the practitioner chooses the criteria",
            "Agree, provided Carrow's directors approve Tennant's own definition first",
            "Decline: the regulator's published definition is the suitable criteria",
            "Decline the whole audit, as the suggestion breaks independence"
          ],
          answer: 2,
          wrong: { 0: "Criteria must be suitable and known to users, not chosen by the practitioner to suit itself.", 1: "Directors' approval does not make a private definition suitable for the regulator.", 3: "The suggestion is unhelpful but does not by itself require resigning from the audit." },
          why: "Suitable criteria must be relevant, reliable, neutral and understandable to the intended user. The regulator's published definition meets this; a definition Tennant invents would not be what the regulator relies on.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: []
};
