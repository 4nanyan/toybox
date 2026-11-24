// ACCA AA part E5: The auditor's report. Original content (see acca/tools/FORMAT.md).
(window.ACCA_AA_DATA = window.ACCA_AA_DATA || {}).e5 = {
  lessons: {
    e5a: {
      cap: "Parts of the report",
      tldr: "The report opens with the opinion and its basis, then any extra sections, other information, responsibilities, signature and date.",
      icon: "book",
      points: [
        { h: "Title and addressee", t: "A title saying it is the report of an **independent auditor**, addressed as the engagement requires, usually to the **shareholders**." },
        { h: "Opinion first", t: "The **Opinion** section comes first: it names the entity and the statements audited, the period, and gives the opinion, such as a **true and fair view**." },
        { h: "Basis for opinion", t: "Next, **Basis for Opinion**: the audit was done under **ISAs**, the auditor is **independent** and met its ethical duties, and the evidence is **sufficient and appropriate**." },
        { h: "Sections when needed", t: "Then, where they apply: **Material Uncertainty Related to Going Concern**, **Key Audit Matters** (required for listed entities), **Emphasis of Matter** and **Other Matter**." },
        { h: "Other information", t: "An **Other Information** section, where there is an annual report, says what the auditor did with it and whether there is anything to report." },
        { h: "Responsibilities", t: "Sections on the responsibilities of **management** (preparing the statements, internal control, going concern) and those charged with governance, then of the **auditor**." },
        { h: "Auditor's responsibilities", t: "The auditor aims for **reasonable assurance**, a high level but **not a guarantee**; it exercises judgement and **professional scepticism**, and assesses risks, policies, going concern and presentation." },
        { h: "Sign-off", t: "Any **other reporting** duties under law, the engagement partner's **name** (listed entities), the auditor's **signature**, **address** and the **date**, no earlier than when sufficient evidence was obtained." }
      ],
      visual: {
        kind: "flow", title: "The order of an auditor's report",
        steps: [
          { h: "Opinion", t: "What was audited and the conclusion" },
          { h: "Basis for opinion", t: "ISAs, independence, evidence sufficient" },
          { h: "When needed", t: "Going concern uncertainty, key audit matters, other paragraphs" },
          { h: "Other information", t: "Annual report read for inconsistencies" },
          { h: "Responsibilities", t: "Management and those charged with governance, then auditor" },
          { h: "Sign-off", t: "Partner's name, signature, address, date" }
        ]
      },
      terms: [
        { t: "Auditor's report", d: "The auditor's written report giving its opinion on whether the financial statements are prepared, in all material respects, under the framework." },
        { t: "Reasonable assurance", d: "A high, but not absolute, level of assurance that the financial statements are free from material misstatement." },
        { t: "Basis for Opinion section", d: "The section stating the audit followed ISAs, the auditor was independent, and the evidence supports the opinion." }
      ],
      example: {
        scenario: "The draft report for Langthorne plc, a listed company, puts the auditor's responsibilities first, then the opinion, and leaves out the engagement partner's name and any key audit matters. It is dated a week before the directors approve the statements.",
        steps: [
          "Order: the Opinion section must come first, followed by the Basis for Opinion.",
          "Listed entity: key audit matters must be communicated, and the engagement partner named.",
          "Date: the report cannot be dated before the statements are approved and evidence is complete.",
          "So the order, the missing sections and the date all need correcting."
        ],
        answer: "Reorder with the opinion first, add key audit matters and the partner's name, and date the report on or after approval of the statements."
      },
      traps: [
        { wrong: "The opinion goes at the end of the report.", right: "Since the revised ISA 700, the Opinion section comes first." },
        { wrong: "The report can be dated before the directors approve the statements.", right: "It is dated no earlier than when evidence, including approval, is complete." },
        { wrong: "Every report must include key audit matters.", right: "They are required for listed entities, or by law, or voluntarily." }
      ],
      check: {
        q: "Which section comes first in an auditor's report under ISA 700?",
        options: ["Basis for Opinion", "Opinion", "Key Audit Matters"],
        answer: 1,
        why: "ISA 700 puts the Opinion section first, followed directly by the Basis for Opinion section."
      }
    },
    e5b: {
      cap: "Unmodified opinion",
      tldr: "An unmodified opinion says the statements give a true and fair view: there is enough evidence and no material misstatement remains.",
      icon: "flag",
      points: [
        { h: "What it says", t: "An **unmodified opinion** states that the statements **give a true and fair view** (or present fairly, in all material respects) under the applicable framework." },
        { h: "When it is given", t: "When the auditor concludes, on **sufficient appropriate evidence**, that the statements as a whole are **free from material misstatement**, whether due to fraud or error." },
        { h: "What it rests on", t: "The auditor evaluates that policies are appropriate and disclosed, **estimates** are reasonable, information is relevant, reliable and understandable, and **disclosures** are adequate." },
        { h: "Not a clean bill of health", t: "It does not say the entity is **well run**, will **survive**, or is free of **all** errors or fraud: only that the statements are not materially misstated." },
        { h: "Paragraphs can be added", t: "A report can be unmodified and still include a **going concern uncertainty** section, **key audit matters**, an **emphasis of matter** or an **other matter** paragraph." },
        { h: "True and fair", t: "**True**: factually accurate and in line with the framework. **Fair**: free from bias and presented clearly. Both are judged in **all material respects**." }
      ],
      visual: {
        kind: "flow", title: "Reaching an unmodified opinion",
        steps: [
          { h: "Evidence", t: "Sufficient and appropriate across the statements" },
          { h: "Misstatements", t: "Uncorrected ones immaterial, alone and together" },
          { h: "Presentation", t: "Policies, estimates and disclosures appropriate" },
          { h: "Opinion", t: "True and fair view: unmodified" }
        ]
      },
      terms: [
        { t: "Unmodified opinion", d: "The opinion given when the auditor concludes the financial statements are prepared, in all material respects, in line with the framework." },
        { t: "True and fair view", d: "Financial statements that are factually accurate, free from bias and clearly presented, in all material respects." }
      ],
      example: {
        scenario: "At Wilmcote Co the auditor obtained enough evidence on every material area. Two small misstatements totalling $8,000 remain uncorrected; materiality is $120,000. The company made a loss this year, but the going concern basis is appropriate with no material uncertainty.",
        steps: [
          "Evidence: sufficient and appropriate, so no limitation.",
          "Misstatements: $8,000 is far below $120,000 and harmless in nature.",
          "A loss does not affect the opinion if the statements show it fairly.",
          "Going concern: appropriate with no uncertainty, so nothing is added."
        ],
        answer: "The auditor gives an unmodified opinion: the statements give a true and fair view."
      },
      traps: [
        { wrong: "An unmodified opinion means the company is doing well.", right: "It is about fair presentation, not performance or survival." },
        { wrong: "Any uncorrected misstatement prevents an unmodified opinion.", right: "Only material ones do; immaterial ones can remain." },
        { wrong: "Adding an emphasis of matter modifies the opinion.", right: "The opinion stays unmodified; the paragraph only draws attention." },
        { wrong: "A clean opinion is an 'unqualified' opinion.", right: "ISA 700's term is 'unmodified'; the exam gives no credit for 'unqualified'." }
      ],
      check: {
        q: "An unmodified opinion means the financial statements:",
        options: ["contain no errors at all", "give a true and fair view", "show a profit"],
        answer: 1,
        why: "An unmodified opinion states that the statements give a true and fair view in all material respects; small errors may remain."
      }
    },
    e5c: {
      cap: "When to modify",
      tldr: "The opinion is modified when the statements are materially misstated, or when the auditor cannot get enough evidence to know.",
      icon: "warning",
      points: [
        { h: "Two triggers", t: "ISA 705: modify when the statements as a whole are **materially misstated**, or when the auditor is **unable to obtain sufficient appropriate evidence** to conclude they are not." },
        { h: "Kinds of misstatement", t: "A misstatement may concern **wrong policies**, wrong **application** of policies, wrong **amounts** or **classification**, or missing or inadequate **disclosures**." },
        { h: "Causes beyond control", t: "Evidence may be unavailable through **circumstances beyond the entity's control**, such as records destroyed in a fire or seized by authorities." },
        { h: "Nature or timing", t: "Or through the **nature or timing** of the work, such as the auditor being appointed too late to attend the inventory count." },
        { h: "Limits from management", t: "Or because **management limits** the scope, such as refusing access to records or forbidding a confirmation request." },
        { h: "Try alternatives first", t: "The auditor first seeks **alternative procedures**. If management imposed a limit, it asks for it to be **removed**, and tells **those charged with governance** if refused." },
        { h: "Severe limits", t: "If a limit by management has possible effects that are material and **pervasive**, the auditor **disclaims**, or **withdraws** where practicable and legally permitted." },
        { h: "Discuss first", t: "Before modifying, the auditor gives management the chance to **correct** the misstatement or provide the **evidence**, and tells those charged with governance what it expects to say." }
      ],
      visual: {
        kind: "compare", title: "Why an opinion is modified",
        cols: ["Trigger", "Examples"],
        rows: [
          { h: "Material misstatement", cells: ["Statements are wrong", "Unwritten-off debt, missing provision, poor disclosure"] },
          { h: "Outside control", cells: ["Evidence lost", "Records destroyed by fire or flood"] },
          { h: "Nature or timing", cells: ["Evidence not obtainable", "Appointed after the inventory count"] },
          { h: "Management's limit", cells: ["Evidence withheld", "Access to records refused"] }
        ]
      },
      terms: [
        { t: "Modified opinion", d: "A qualified opinion, an adverse opinion or a disclaimer of opinion." },
        { t: "Limitation on scope", d: "An inability to obtain sufficient appropriate evidence, from circumstances, the timing of the work or management's restrictions." },
        { t: "Alternative procedures", d: "Other audit procedures that can give the evidence the planned procedure could not." }
      ],
      example: {
        scenario: "The auditor of Ellingham Co was appointed in February, after the 31 December inventory count. Inventory is material. No count records can be relied on, and no later count could be rolled back reliably.",
        steps: [
          "Trigger: the auditor cannot obtain sufficient appropriate evidence on inventory quantities.",
          "Cause: the timing of the appointment, not a misstatement.",
          "Alternative procedures, such as a later count rolled back, have been tried and failed.",
          "So the opinion must be modified for an inability to obtain evidence."
        ],
        answer: "The opinion on Ellingham Co is modified: qualified, or a disclaimer if the possible effects are pervasive."
      },
      traps: [
        { wrong: "Any error leads to a modified opinion.", right: "Only material misstatements, or material gaps in evidence, do." },
        { wrong: "A limitation means the statements are wrong.", right: "It means the auditor cannot tell; the statements may be right." },
        { wrong: "The auditor modifies without telling management.", right: "It first asks management to correct or provide evidence, and informs those charged with governance." }
      ],
      check: {
        q: "Which of these leads to a modified opinion?",
        options: ["A material misstatement management will not correct", "A trivial error in the cash book", "A drop in profit"],
        answer: 0,
        why: "A material misstatement that remains uncorrected is one of the two triggers for modifying the opinion under ISA 705."
      }
    },
    e5d: {
      cap: "Which modification",
      tldr: "Material, not pervasive: qualified. Material and pervasive: adverse for misstatement, disclaimer for missing evidence.",
      icon: "layers",
      points: [
        { h: "Two questions", t: "Ask: is the problem a **misstatement** or **missing evidence**? Then: is its effect, or possible effect, **material but not pervasive**, or **material and pervasive**?" },
        { h: "What pervasive means", t: "Effects are **pervasive** if not confined to particular items, or, if confined, a **substantial part** of the statements, or if they concern disclosures **fundamental** to understanding them." },
        { h: "Qualified opinion", t: "Material, not pervasive, either cause: **qualified**. The opinion says the statements give a true and fair view **except for** the effects (or possible effects) of the matter." },
        { h: "Adverse opinion", t: "Misstatement, material and pervasive: **adverse**. The opinion says the statements **do not** give a true and fair view." },
        { h: "Disclaimer", t: "Missing evidence, possible effects material and pervasive: **disclaimer**. The auditor says it **does not express** an opinion." },
        { h: "Headings change", t: "The headings become **Qualified Opinion**, **Adverse Opinion** or **Disclaimer of Opinion**, with a matching **Basis for** section." },
        { h: "The basis section", t: "It **describes** the matter and **quantifies** its financial effect where practicable. For a disclaimer, it does not say the evidence is sufficient, and the auditor's responsibilities section is amended." },
        { h: "Disclaimer limits", t: "With a disclaimer, the report has **no Key Audit Matters** section and **no Other Information** section, unless law requires them." }
      ],
      visual: {
        kind: "matrix", title: "Choosing the modified opinion",
        x: { label: "Effect", low: "Material, not pervasive", high: "Material and pervasive" },
        y: { label: "Cause", low: "Evidence not obtained", high: "Material misstatement" },
        cells: {
          tl: { h: "Qualified", t: "Except for the misstatement" },
          tr: { h: "Adverse", t: "Statements do not give a true and fair view" },
          bl: { h: "Qualified", t: "Except for the possible effects" },
          br: { h: "Disclaimer", t: "No opinion expressed" }
        }
      },
      terms: [
        { t: "Qualified opinion", d: "An opinion that the statements give a true and fair view except for the effects of a matter that is material but not pervasive." },
        { t: "Pervasive", d: "Effects not confined to particular items, or that are a substantial part of the statements, or that concern disclosures fundamental to understanding them." },
        { t: "Basis for Qualified Opinion", d: "The section of a modified report that describes the matter causing the modification and quantifies its effect where practicable." }
      ],
      example: {
        scenario: "Hartcliffe Co's profit before tax is $3.0m and total assets $25m. The directors refuse to provide for a $480,000 legal claim that its lawyers say will probably succeed. Nothing else is wrong.",
        steps: [
          "Cause: a misstatement, a missing provision.",
          "Size: 480 ÷ 3,000 = 16% of profit before tax, 1.9% of total assets: material.",
          "Spread: it affects provisions and profit only and is not fundamental: not pervasive.",
          "So the opinion is qualified 'except for', with a Basis for Qualified Opinion quantifying the $480,000."
        ],
        answer: "Qualified opinion: except for the omitted provision of $480,000, the statements give a true and fair view."
      },
      traps: [
        { wrong: "A disclaimer is given when the statements are badly wrong.", right: "Badly wrong is adverse; a disclaimer is for missing evidence." },
        { wrong: "A large amount is always pervasive.", right: "Pervasive is about spread and how fundamental the matter is, not just size." },
        { wrong: "A qualified opinion means the statements are unreliable throughout.", right: "Only the matter named is affected; the rest is fairly stated." }
      ],
      check: {
        q: "The auditor cannot obtain evidence, and the possible effects are material and pervasive. What opinion is given?",
        options: ["Adverse", "Qualified", "Disclaimer"],
        answer: 2,
        why: "Where missing evidence has possible effects that are material and pervasive, the auditor disclaims an opinion."
      }
    },
    e5e: {
      cap: "Extra paragraphs",
      tldr: "Key audit matters show what mattered most; emphasis of matter points to a disclosed item; other matter covers what is not disclosed.",
      icon: "flag",
      points: [
        { h: "Key audit matters", t: "**Key audit matters** (ISA 701) are the matters of **most significance** in the audit, chosen from those **communicated to those charged with governance**. Required for **listed** entities." },
        { h: "Choosing them", t: "The auditor considers areas of **higher assessed or significant risk**, areas of significant **judgement** such as estimates with high uncertainty, and **significant events** in the period." },
        { h: "What each says", t: "Each key audit matter explains **why** it was most significant, **how** the audit addressed it, and refers to the related **disclosure**." },
        { h: "Not a substitute", t: "A key audit matter is **not** a substitute for a **modified opinion** or for management's **disclosures**, and is not a separate opinion on that item." },
        { h: "Emphasis of matter", t: "An **emphasis of matter** paragraph (ISA 706) draws attention to a matter **properly presented or disclosed** that is **fundamental** to users' understanding, such as a major uncertain lawsuit or a disaster after the year end." },
        { h: "Emphasis of matter rules", t: "It has its own heading, refers to the **note**, and says the opinion is **not modified**. It is used only if the matter is not a key audit matter and does not need a modification." },
        { h: "Other matter", t: "An **other matter** paragraph covers something **not presented or disclosed** in the statements that is relevant to users' understanding of the **audit**, the auditor's **responsibilities** or the **report**." },
        { h: "Other matter examples", t: "Examples: prior year statements audited by **another auditor** or not audited; a restriction on **who may rely** on the report; reporting on more than one set of statements." }
      ],
      visual: {
        kind: "compare", title: "Three kinds of added paragraph",
        cols: ["Refers to", "Used for", "Opinion"],
        rows: [
          { h: "Key audit matter", cells: ["Matters of most significance in the audit", "Listed entities, or voluntarily", "Unaffected"] },
          { h: "Emphasis of matter", cells: ["A matter disclosed in the statements", "Fundamental to users' understanding", "Not modified"] },
          { h: "Other matter", cells: ["A matter not disclosed in the statements", "Relevant to the audit or report", "Not modified"] }
        ]
      },
      terms: [
        { t: "Key audit matters", d: "Those matters that, in the auditor's judgement, were of most significance in the audit of the current period." },
        { t: "Emphasis of Matter paragraph", d: "A paragraph drawing attention to a matter properly presented or disclosed in the statements that is fundamental to users' understanding." },
        { t: "Other Matter paragraph", d: "A paragraph about a matter not presented or disclosed in the statements that is relevant to users' understanding of the audit or the report." }
      ],
      example: {
        scenario: "After the year end, a flood destroyed the main warehouse of Northam Co, a private company. The directors disclose the flood, its effect and their plans in note 28. The auditor agrees the disclosure is adequate and the matter does not need a modified opinion. Last year's statements were audited by another firm.",
        steps: [
          "The flood is properly disclosed and fundamental to understanding the statements.",
          "Northam is not listed, so no key audit matters are required: an emphasis of matter paragraph referring to note 28 fits, saying the opinion is not modified.",
          "The prior year audit by another firm is not disclosed in the statements but is relevant to users' understanding of the audit.",
          "So an other matter paragraph explains that another auditor audited the comparatives."
        ],
        answer: "Unmodified opinion with an emphasis of matter on the flood (note 28) and an other matter paragraph on the prior year auditor."
      },
      traps: [
        { wrong: "An emphasis of matter modifies the opinion.", right: "It states that the opinion is not modified." },
        { wrong: "A key audit matter can replace a qualified opinion.", right: "It is never a substitute for a modified opinion." },
        { wrong: "Emphasis of matter and other matter are the same.", right: "Emphasis refers to matters disclosed; other matter to matters not disclosed." }
      ],
      check: {
        q: "An emphasis of matter paragraph refers to a matter that is:",
        options: ["misstated in the statements", "properly disclosed in the statements", "not mentioned in the statements"],
        answer: 1,
        why: "Emphasis of matter draws attention to a matter properly presented or disclosed that is fundamental to users' understanding."
      }
    }
  },
  questions: [
    // e5a: the sections of the auditor's report
    {
      id: "e5a-01", o: "e5a", type: "mc", marks: 2, diff: 1,
      stem: "Under ISA 700, which section immediately follows the Opinion section of the auditor's report?",
      options: ["Key Audit Matters", "Basis for Opinion", "Other Information", "Responsibilities of Management"],
      answer: 1,
      wrong: { 0: "Key audit matters come after the basis for opinion, and any going concern uncertainty section.", 2: "Other information comes later in the report.", 3: "The responsibilities sections come after the opinion, basis and any extra sections." },
      why: "ISA 700 requires the Opinion section first, directly followed by the Basis for Opinion section.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5a-02", o: "e5a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements are included in the Basis for Opinion section of an unmodified auditor's report?",
      options: ["The audit was conducted in accordance with ISAs", "The auditor is independent of the entity and has met its other ethical responsibilities", "The directors are responsible for preparing the financial statements", "The engagement partner's name", "A description of the key audit matters"],
      answer: [0, 1],
      wrong: { 2: "Management's responsibilities have their own section.", 3: "The partner's name appears near the signature, for listed entities.", 4: "Key audit matters have their own section." },
      why: "The Basis for Opinion states that the audit followed ISAs, that the auditor is independent and met ethical duties, and that the evidence is sufficient and appropriate.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5a-03", o: "e5a", type: "mc", marks: 2, diff: 2,
      stem: "The auditor's report on Marlowe Fields plc, a listed company, must include the name of ________.\nWhich words correctly complete this sentence?",
      options: ["every member of the audit team", "the engagement partner", "the company's finance director", "the audit committee chair"],
      answer: 1,
      wrong: { 0: "Only the engagement partner is named, not the whole team.", 2: "Client staff are not named in the auditor's report.", 3: "The audit committee chair is not named in the report." },
      why: "ISA 700 requires the auditor's report on the statements of a listed entity to include the name of the engagement partner.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5a-04", o: "e5a", type: "mc", marks: 2, diff: 2,
      stem: "What is the earliest date on which the auditor's report on Tolland Co may be dated?",
      options: ["When enough evidence, including approval, is obtained", "The year end", "The date fieldwork ended", "The date of the annual general meeting at which the accounts are laid"],
      answer: 0,
      wrong: { 1: "No evidence after the year end would then be covered.", 2: "Approval of the statements and later evidence may come after fieldwork.", 3: "The meeting is usually later; the report must exist before it." },
      why: "ISA 700 requires the report to be dated no earlier than the date on which sufficient appropriate evidence was obtained, including that the statements were prepared and approved.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5a-05", o: "e5a", type: "match", marks: 2, diff: 2,
      stem: "Which section of the auditor's report contains each statement?",
      rows: ["The directors are responsible for assessing the company's ability to continue as a going concern", "Reasonable assurance is a high level of assurance but is not a guarantee", "We conducted our audit in accordance with ISAs"],
      cols: ["Responsibilities of management", "Auditor's responsibilities", "Basis for Opinion"],
      answer: [0, 1, 2],
      why: "Management's going concern duty sits in its responsibilities section; reasonable assurance in the auditor's responsibilities section; compliance with ISAs in the Basis for Opinion.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5a-06", o: "e5a", type: "mc", marks: 2, diff: 1,
      stem: "To whom is the auditor's report on a company's financial statements normally addressed?",
      options: ["The directors", "The company's bank", "The shareholders", "The tax authority"],
      answer: 2,
      wrong: { 0: "The directors prepare the statements; the report is made to the owners.", 1: "Banks may use the statements but are not the addressees.", 3: "The tax authority is not the addressee." },
      why: "The statutory audit is carried out for the members, so the report is normally addressed to the shareholders.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5a-07", o: "e5a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about the Auditor's Responsibilities section.\n1. It explains that the auditor obtains an understanding of internal control relevant to the audit, but not to express an opinion on its effectiveness.\n2. It states that the auditor guarantees the statements are free from fraud.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: the audit gives reasonable assurance, not a guarantee.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: the report says so." },
      why: "The section explains that the auditor considers internal control to design procedures, not to give an opinion on it, and that reasonable assurance is not a guarantee.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5a-08", o: "e5a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are described in the Responsibilities of Management section of the auditor's report?",
      options: ["Preparing financial statements that give a true and fair view", "Such internal control as management determines is necessary", "Obtaining reasonable assurance about material misstatement", "Exercising professional scepticism", "Identifying key audit matters"],
      answer: [0, 1],
      wrong: { 2: "This is the auditor's responsibility.", 3: "Professional scepticism is the auditor's.", 4: "The auditor chooses key audit matters." },
      why: "Management is responsible for preparing the statements, for the internal control it needs to do so, and for assessing going concern.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5a-09", o: "e5a", type: "mc", marks: 2, diff: 2,
      stem: "Where does the auditor report on the annual report's other information, such as the strategic report?",
      options: ["In the Opinion section", "In the Basis for Opinion section", "In a separate Other Information section", "It is never mentioned in the report"],
      answer: 2,
      wrong: { 0: "The opinion covers only the financial statements.", 1: "The basis section covers ISAs, ethics and evidence.", 3: "ISA 720 requires an Other Information section where there is other information." },
      why: "ISA 720 requires a separate Other Information section, saying the opinion does not cover it and whether the auditor has anything to report.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5a-10", o: "e5a", type: "match", marks: 2, diff: 2,
      stem: "Are the following required in every auditor's report on a listed company?",
      rows: ["A Key Audit Matters section", "The engagement partner's name", "An Emphasis of Matter paragraph", "A Basis for Opinion section"],
      cols: ["Yes", "No"],
      answer: [0, 0, 1, 0],
      why: "Listed entity reports need key audit matters, the partner's name and a basis for opinion. An emphasis of matter is added only when a fundamental disclosed matter needs it.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5a-11", o: "e5a", type: "mc", marks: 2, diff: 1,
      stem: "The auditor's report has a title that clearly states it is the report of ________.\nWhich words correctly complete this sentence?",
      options: ["the board of directors", "an independent auditor", "the audit committee", "the company secretary"],
      answer: 1,
      wrong: { 0: "The directors' report is a separate document.", 2: "The audit committee does not issue the auditor's report.", 3: "The company secretary does not report on the audit." },
      why: "ISA 700 requires a title that clearly indicates it is the report of an independent auditor, which sets it apart from reports by others.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5a-12", o: "e5a", type: "mc", marks: 2, diff: 3,
      stem: "The draft auditor's report on Broadmeadow plc, a listed company, lists: Opinion; Basis for Opinion; Material Uncertainty Related to Going Concern; Key Audit Matters; Other Information; Responsibilities sections; partner's name and signature. Which of the following is the BEST assessment?",
      options: ["The order is wrong: key audit matters must come first", "The order is acceptable", "The going concern section must come after the responsibilities", "The partner's name should be left out"],
      answer: 1,
      wrong: { 0: "The opinion comes first, not key audit matters.", 2: "The going concern section sits right after the basis for opinion.", 3: "Listed entity reports must name the engagement partner." },
      why: "This follows the order ISA 700 sets: opinion, basis, any going concern section, key audit matters, other information, responsibilities, then sign-off with the partner's name.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5a-13", o: "e5a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is described in the Auditor's Responsibilities section of the report?",
      options: ["Approving the dividend", "Preparing the statements", "Keeping the accounting records and the asset register up to date", "Concluding on the use of the going concern basis"],
      answer: 3,
      wrong: { 0: "Dividends are approved by the directors and shareholders.", 1: "Preparation is management's responsibility.", 2: "Keeping records is management's responsibility." },
      why: "The auditor's responsibilities include concluding on management's use of the going concern basis and whether a material uncertainty exists.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5a-14", o: "e5a", type: "mc", marks: 2, diff: 2,
      stem: "Where an auditor has other reporting duties under local law, such as on whether proper records were kept, where are they reported?",
      options: ["In the Opinion section", "In the Key Audit Matters section, after the going concern section", "In the Basis for Opinion section", "In a separate legal and regulatory section"],
      answer: 3,
      wrong: { 0: "The opinion section deals with the statements only.", 1: "Key audit matters concern the audit of the statements.", 2: "The basis covers ISAs, ethics and evidence only." },
      why: "ISA 700 places other reporting responsibilities in a separate section of the report, after the report on the financial statements.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5a-15", o: "e5a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements about the Opinion section is NOT correct?",
      options: ["It names the entity whose statements were audited", "It identifies each statement and the period covered", "It refers to the notes, including significant accounting policies", "It states that the audit gives absolute assurance"],
      answer: 3,
      wrong: { 0: "The Opinion section does name the entity.", 1: "It does identify the statements and the period.", 2: "It does refer to the notes and policies." },
      why: "An audit gives reasonable, not absolute, assurance; the Opinion section identifies the entity, statements, period and notes before giving the opinion.",
      rev: ['solve', 'fact']
    },
    // e5b: the unmodified opinion
    {
      id: "e5b-01", o: "e5b", type: "mc", marks: 2, diff: 1,
      stem: "An auditor gives an unmodified opinion when it concludes that the financial statements ________.\nWhich words correctly complete this sentence?",
      options: ["contain no errors of any size", "show the company is profitable", "have been prepared by qualified accountants and approved by the board", "are prepared, in all material respects, under the framework"],
      answer: 3,
      wrong: { 0: "Immaterial errors may remain under an unmodified opinion.", 1: "A loss-making company can receive an unmodified opinion.", 2: "Who prepared them is not the test." },
      why: "ISA 700: an unmodified opinion is given when the auditor concludes the statements are prepared, in all material respects, in accordance with the applicable framework.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5b-02", o: "e5b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO conditions must be met for the auditor of Coldridge Co to give an unmodified opinion?",
      options: ["Sufficient appropriate evidence has been obtained", "Uncorrected misstatements are not material, alone or in aggregate", "The company has made a profit", "No misstatements of any size were found", "The company has no going concern doubts at all"],
      answer: [0, 1],
      wrong: { 2: "Profit is irrelevant to the opinion.", 3: "Immaterial misstatements can remain.", 4: "A disclosed going concern uncertainty still allows an unmodified opinion." },
      why: "An unmodified opinion needs enough evidence and statements free from material misstatement; performance and immaterial errors do not prevent it.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5b-03", o: "e5b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following does an unmodified opinion on Wenlock Edge Co's financial statements tell users?",
      options: ["That the company will survive the next year", "That management runs the company efficiently and well", "That no fraud has occurred", "That the statements give a true and fair view"],
      answer: 3,
      wrong: { 0: "The auditor cannot predict survival.", 1: "The opinion is not on management's efficiency.", 2: "Reasonable assurance cannot rule out all fraud." },
      why: "The opinion is on whether the statements give a true and fair view; it is not a statement about efficiency, survival or the absence of all fraud.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5b-04", o: "e5b", type: "mc", marks: 2, diff: 2,
      stem: "The auditor of Burnham Co adds an Emphasis of Matter paragraph about a major lawsuit that is properly disclosed. What kind of opinion is given?",
      options: ["Qualified", "Unmodified", "Adverse", "Disclaimer"],
      answer: 1,
      wrong: { 0: "There is no misstatement or missing evidence to qualify.", 2: "There is no pervasive misstatement.", 3: "There is no lack of evidence." },
      why: "An emphasis of matter paragraph draws attention to a disclosed matter; the opinion itself remains unmodified, as the paragraph says.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5b-05", o: "e5b", type: "match", marks: 2, diff: 2,
      stem: "Can an unmodified opinion be given in each of these situations?",
      rows: ["The company made a large loss, properly reported", "A material uncertainty about going concern is adequately disclosed", "A material provision is omitted and the directors refuse to correct it", "Uncorrected misstatements total 1% of materiality"],
      cols: ["Yes", "No"],
      answer: [0, 0, 1, 0],
      why: "Losses fairly reported, an adequately disclosed uncertainty and trivial errors all allow an unmodified opinion. A material omitted provision is a misstatement that requires modification.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5b-06", o: "e5b", type: "mc", marks: 2, diff: 1,
      stem: "In the phrase 'true and fair view', the word 'fair' is usually taken to mean ________.\nWhich words correctly complete this sentence?",
      options: ["free from bias and clearly presented", "approved by the tax authority", "showing the highest possible profit", "audited by two firms"],
      answer: 0,
      wrong: { 1: "Tax approval has nothing to do with a fair view.", 2: "Bias towards high profit is the opposite of fair.", 3: "Joint audits are not what 'fair' means." },
      why: "'True' means factually accurate and in line with the framework; 'fair' means free from bias and presented clearly, in all material respects.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5b-07", o: "e5b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. An unmodified report may include a Key Audit Matters section.\n2. An unmodified opinion means the auditor has found no misstatements during the audit.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: misstatements may have been found and corrected, or be immaterial.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: listed entity reports include key audit matters." },
      why: "Key audit matters appear in unmodified reports, especially for listed entities. An unmodified opinion allows misstatements that were corrected or are immaterial.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5b-08", o: "e5b", type: "mc", marks: 2, diff: 2,
      stem: "Before giving an unmodified opinion, the auditor of Kingsway Co must evaluate whether the financial statements ________.\nWhich words correctly complete this sentence?",
      options: ["include a forecast of profit and cash flow for the next year", "have been reviewed by the bank", "disclose the significant accounting policies adequately", "show figures rounded to the nearest $1m"],
      answer: 2,
      wrong: { 0: "Forecasts are not part of the financial statements.", 1: "A bank review is not part of forming the opinion.", 3: "The level of rounding is a presentation choice, not the test." },
      why: "ISA 700 requires the auditor to evaluate whether the statements adequately disclose the significant accounting policies, and whether estimates and disclosures are reasonable and adequate.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5b-09", o: "e5b", type: "mc", marks: 2, diff: 3,
      stem: "The auditor gives an unmodified opinion on the financial statements of Hexworthy Co. Which of the following does that opinion cover?",
      options: ["The notes, including the significant accounting policies", "The chair's statement in the annual report", "The directors' profit forecast for next year", "The effectiveness of the company's internal control"],
      answer: 0,
      wrong: { 1: "The chair's statement is other information: the auditor reads it, but the opinion does not cover it.", 2: "A forecast is not part of the financial statements.", 3: "The auditor considers internal control to design procedures, not to give an opinion on it." },
      why: "The opinion covers the complete set of financial statements, including the notes and significant accounting policies; it does not extend to the other information, forecasts or the effectiveness of internal control.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5b-10", o: "e5b", type: "mc", marks: 2, diff: 1,
      stem: "An unmodified opinion is also known informally as a ________ opinion.\nWhich word correctly completes this sentence?",
      options: ["qualified", "clean", "adverse", "limited"],
      answer: 1,
      wrong: { 0: "A qualified opinion is a modified opinion.", 2: "An adverse opinion is the most severe misstatement opinion.", 3: "Limited assurance belongs to reviews, not audits." },
      why: "An unmodified opinion is often called a clean opinion because the auditor has nothing to modify.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5b-11", o: "e5b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO matters would NOT prevent an unmodified opinion on the statements of Oakhanger Co?",
      options: ["Revenue fell by 30%, accurately reported", "An Other Matter paragraph about the prior year being audited by another firm", "A material receivable that is irrecoverable but not written off", "Records of half the sales destroyed, with no other evidence", "A material liability left out of the statements"],
      answer: [0, 1],
      wrong: { 2: "A material overstated receivable is a misstatement.", 3: "Lost records with no alternative evidence are a limitation.", 4: "An omitted material liability is a misstatement." },
      why: "Fairly reported results and other matter paragraphs leave the opinion unmodified; material misstatements or missing evidence require modification.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5b-12", o: "e5b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT part of the auditor's evaluation before giving an unmodified opinion?",
      options: ["Whether accounting estimates are reasonable", "Whether the terminology used is appropriate", "Whether the directors' pay is good value", "Whether the information presented is relevant and reliable"],
      answer: 2,
      wrong: { 0: "Estimates are evaluated under ISA 700.", 1: "Terminology, including titles of statements, is evaluated.", 3: "Relevance, reliability and understandability are evaluated." },
      why: "The auditor evaluates fair presentation, not whether management's pay represents value; the others are part of ISA 700's evaluation.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5b-13", o: "e5b", type: "mc", marks: 2, diff: 3,
      stem: "Thornhill Co's financial statements are fairly stated, and the auditor has added a Material Uncertainty Related to Going Concern section. A director says this means the opinion is 'qualified for going concern'. Which response is correct?",
      options: ["Agree: any going concern section in the report qualifies the opinion", "Agree, but only for listed companies", "Disagree: it is an adverse opinion", "Disagree: the opinion is unmodified, as the section itself says"],
      answer: 3,
      wrong: { 0: "The section states the opinion is not modified in respect of the matter.", 1: "Listing has no bearing on whether the opinion is modified.", 2: "Adverse is for pervasive misstatement." },
      why: "With adequate disclosure, the opinion stays unmodified; the separate section draws attention to the note and says the opinion is not modified.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5b-14", o: "e5b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about an unmodified opinion true or false?",
      rows: ["It is given when the statements are free from material misstatement", "It may be accompanied by an Emphasis of Matter paragraph", "It certifies that the entity has complied with every law", "It is expressed in terms of 'true and fair' or 'present fairly'"],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "An unmodified opinion says the statements give a true and fair view, or present fairly; it can carry an emphasis of matter. It does not certify compliance with every law.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5b-15", o: "e5b", type: "mc", marks: 2, diff: 2,
      stem: "Which phrase is used in an unmodified opinion under a fair presentation framework such as IFRS?",
      options: ["'except for the effects of the matter'", "'do not give a true and fair view'", "'give a true and fair view'", "'we do not express an opinion'"],
      answer: 2,
      wrong: { 0: "'Except for' is the wording of a qualified opinion.", 1: "This is the wording of an adverse opinion.", 3: "This is the wording of a disclaimer." },
      why: "Under a fair presentation framework, an unmodified opinion says the statements give a true and fair view (or present fairly, in all material respects).",
      rev: ['solve', 'fact']
    },
    // e5c: when the opinion must be modified
    {
      id: "e5c-01", o: "e5c", type: "mr", marks: 2, diff: 1,
      stem: "Under ISA 705, which TWO circumstances require the auditor to modify the opinion?",
      options: ["The statements as a whole are materially misstated", "The auditor cannot obtain sufficient appropriate evidence to conclude they are free from material misstatement", "The company has made a loss", "A disclosed matter is fundamental to users' understanding", "The auditor has found a clearly trivial error"],
      answer: [0, 1],
      wrong: { 2: "A loss fairly reported needs no modification.", 3: "A fundamental disclosed matter calls for an emphasis of matter, not a modification.", 4: "Clearly trivial errors do not affect the opinion." },
      why: "ISA 705 requires a modified opinion when the statements are materially misstated or the auditor cannot obtain sufficient appropriate evidence.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5c-02", o: "e5c", type: "match", marks: 2, diff: 2,
      stem: "Is each situation a material misstatement or an inability to obtain sufficient appropriate evidence?",
      rows: ["Directors refuse to write down obsolete inventory found by the auditor", "A flood destroyed the purchase records for the year", "Management refuses to let the auditor contact a major customer", "A required disclosure about a related party is omitted"],
      cols: ["Material misstatement", "Inability to obtain evidence"],
      answer: [0, 1, 1, 0],
      why: "Unadjusted obsolete inventory and missing disclosures are misstatements. Destroyed records and a management ban on confirmation are limitations on evidence.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5c-03", o: "e5c", type: "mc", marks: 2, diff: 2,
      stem: "The directors of Loxley Co refuse to let the auditor send confirmation requests to receivables. What should the auditor do FIRST?",
      options: ["Disclaim an opinion", "Give an adverse opinion", "Report the directors to the police for obstructing the audit", "Ask why and try alternative procedures"],
      answer: 3,
      wrong: { 0: "A disclaimer comes only if no alternative evidence exists and effects are pervasive.", 1: "Adverse is for misstatement, not a refusal.", 2: "A refusal to allow confirmations is not a crime." },
      why: "ISA 505 asks the auditor to consider management's reasons, assess their effect on risk and perform alternative procedures, such as testing cash received after the year end.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5c-04", o: "e5c", type: "mc", marks: 2, diff: 2,
      stem: "The auditor of Grantley Co was appointed after the year end inventory count and cannot verify the quantities by other means. What kind of problem is this?",
      options: ["An inability caused by the timing of the work", "A material misstatement", "A matter for an emphasis of matter paragraph in the report", "A limitation imposed by management"],
      answer: 0,
      wrong: { 1: "Nothing has been shown to be wrong; the evidence is missing.", 2: "Emphasis of matter cannot deal with missing evidence.", 3: "Management did not impose it; the timing of the appointment caused it." },
      why: "ISA 705 recognises that the timing of the auditor's work, such as a late appointment, can make evidence unobtainable, which is a limitation on scope.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5c-05", o: "e5c", type: "mc", marks: 2, diff: 3,
      stem: "After accepting the audit of Pickering Moor Co, the auditor finds management has imposed a limitation whose possible effects are material and pervasive. Management refuses to lift it. What may the auditor do?",
      options: ["Disclaim, or withdraw if practicable and lawful", "Give a qualified opinion", "Give an unmodified opinion with an other matter paragraph", "Give an adverse opinion"],
      answer: 0,
      wrong: { 1: "Qualified fits possible effects that are not pervasive.", 2: "An unmodified opinion is impossible without the evidence.", 3: "Adverse is for misstatement found, not missing evidence." },
      why: "ISA 705: where a management limitation's possible effects are material and pervasive, the auditor disclaims, or withdraws from the engagement where practicable and legally possible.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5c-06", o: "e5c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is a misstatement arising from an inadequate disclosure?",
      options: ["A required contingent liability note omitted", "Revenue recorded in the wrong year", "Inventory counted twice", "Depreciation calculated at the wrong rate for the asset"],
      answer: 0,
      wrong: { 1: "This is a misstatement of an amount (cut-off).", 2: "This is a misstatement of an amount.", 3: "This is a wrong application of a policy to an amount." },
      why: "Leaving out a required disclosure, such as a contingent liability, is a misstatement through inadequate disclosure under ISA 705.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5c-07", o: "e5c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. A limitation on scope means the financial statements are misstated.\n2. Before modifying, the auditor gives management the chance to correct misstatements.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: a limitation means the auditor cannot tell, not that the statements are wrong.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: misstatements are first raised with management." },
      why: "A limitation leaves the auditor unable to conclude; the statements may be right. Misstatements are always raised with management for correction before any modification.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5c-08", o: "e5c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO are examples of circumstances beyond the entity's control that may prevent the auditor obtaining evidence?",
      options: ["Accounting records destroyed in a fire", "Records seized indefinitely by a government authority", "Management refusing access to the board minutes", "The auditor choosing not to attend the count", "Management forbidding a bank confirmation"],
      answer: [0, 1],
      wrong: { 2: "This is a limitation imposed by management.", 3: "This is a failure of the auditor, not a circumstance beyond control.", 4: "This is a limitation imposed by management." },
      why: "Fire damage and seizure by authorities are outside the entity's control; refusals by management are limitations it imposes.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5c-09", o: "e5c", type: "mc", marks: 2, diff: 2,
      stem: "If management imposes a limitation on scope after the audit begins and will not remove it, whom must the auditor tell?",
      options: ["The shareholders, by letter, at once", "Those charged with governance", "The entity's customers", "The tax authority"],
      answer: 1,
      wrong: { 0: "Shareholders learn of it through the auditor's report, not by letter.", 2: "Customers have no role.", 3: "The tax authority has no role here." },
      why: "ISA 705 requires the auditor to communicate the matter to those charged with governance, unless all of them manage the entity, and then try alternative procedures.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5c-10", o: "e5c", type: "mc", marks: 2, diff: 3,
      stem: "Before accepting the audit of Haverigg Co, the auditor learns that management will forbid it to attend the inventory count, which is material, and the auditor expects that this would lead to a disclaimer. What should the auditor do?",
      options: ["Accept and give a qualified opinion", "Accept and rely on written representations", "Accept and try to persuade management to change its mind later", "Not accept the engagement, unless required by law"],
      answer: 3,
      wrong: { 0: "The expected outcome is a disclaimer, not a qualification.", 1: "Representations cannot replace attendance at a material count.", 2: "ISA 210 says not to accept if the limitation would lead to a disclaimer." },
      why: "ISA 210 says the auditor should not accept an engagement where management imposes a limitation that is expected to lead to a disclaimer, unless law requires it.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5c-11", o: "e5c", type: "match", marks: 2, diff: 2,
      stem: "For each cause of missing evidence, classify it.",
      rows: ["The auditor was appointed after the count", "Management refuses access to a subsidiary's records", "A cyber attack wiped the sales ledger with no backup"],
      cols: ["Beyond the entity's control", "Nature or timing of the work", "Imposed by management"],
      answer: [1, 2, 0],
      why: "A late appointment is about timing; a refusal of access is imposed by management; destruction by a cyber attack is beyond the entity's control.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5c-12", o: "e5c", type: "mc", marks: 2, diff: 2,
      stem: "The directors of Aysgarth Co have used a depreciation method not allowed by the framework, and the effect is material. What kind of problem is this?",
      options: ["A limitation imposed by management", "A matter for an other matter paragraph in the auditor's report", "A key audit matter only", "A misstatement from a wrong accounting policy"],
      answer: 3,
      wrong: { 0: "The auditor has the evidence; the policy itself is wrong.", 1: "Other matter paragraphs cover matters outside the statements.", 2: "A key audit matter is never a substitute for a modification." },
      why: "ISA 705 includes inappropriate selection or application of accounting policies as a cause of material misstatement.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5c-13", o: "e5c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following would NOT on its own lead the auditor of Rydal Co to modify the opinion?",
      options: ["A material provision omitted", "Material records lost with no alternatives", "A significant risk that was fully addressed by audit work", "Management refusing access to material records"],
      answer: 2,
      wrong: { 0: "An omitted material provision is a material misstatement.", 1: "Lost records with no alternatives are a limitation.", 3: "A refusal of access to material records is a limitation." },
      why: "A significant risk that the audit work has fully addressed leaves no misstatement or gap in evidence; it may be a key audit matter, but it does not modify the opinion.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5c-14", o: "e5c", type: "mc", marks: 2, diff: 3,
      stem: "The auditor of Marrick Co could not attend the count, but performed a later count and reconciled it back to the year end reliably. What does this mean for the opinion?",
      options: ["No modification is needed for this", "It must be qualified for the missed count", "It must be a disclaimer", "It must be adverse"],
      answer: 0,
      wrong: { 1: "Reliable alternative evidence removes the limitation.", 2: "A disclaimer needs pervasive possible effects of missing evidence.", 3: "There is no misstatement." },
      why: "Where alternative procedures provide sufficient appropriate evidence, there is no inability to obtain evidence and the opinion need not be modified for it.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5c-15", o: "e5c", type: "mc", marks: 2, diff: 1,
      stem: "A modified opinion is a qualified opinion, an adverse opinion or a ________.\nWhich words correctly complete this sentence?",
      options: ["emphasis of matter", "disclaimer of opinion", "key audit matter", "other matter paragraph"],
      answer: 1,
      wrong: { 0: "Emphasis of matter paragraphs leave the opinion unmodified.", 2: "Key audit matters do not modify the opinion.", 3: "Other matter paragraphs do not modify the opinion." },
      why: "ISA 705 recognises three modified opinions: qualified, adverse and disclaimer.",
      rev: ['solve', 'fact']
    },
    // e5d: choosing the modified opinion and how the report changes
    {
      id: "e5d-01", o: "e5d", type: "match", marks: 2, diff: 1,
      stem: "Match each situation to the opinion ISA 705 requires.",
      rows: ["Misstatement, material but not pervasive", "Misstatement, material and pervasive", "Evidence missing, possible effects material but not pervasive", "Evidence missing, possible effects material and pervasive"],
      cols: ["Qualified", "Adverse", "Disclaimer"],
      answer: [0, 1, 0, 2],
      why: "Either cause gives a qualified opinion when not pervasive. When pervasive, a misstatement gives an adverse opinion and missing evidence a disclaimer.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5d-02", o: "e5d", type: "mc", marks: 2, diff: 2,
      stem: "Larchfield Co's directors refuse to provide for a legal claim of $350,000 that will probably succeed. Profit before tax is $2.5m and total assets $30m. Nothing else is wrong. What opinion should the auditor give?",
      options: ["Unmodified", "Adverse", "Qualified", "Disclaimer"],
      answer: 2,
      wrong: { 0: "At 14% of profit before tax the omission is material.", 1: "It affects provisions and profit only, so it is not pervasive.", 3: "The auditor has the evidence; the problem is a misstatement." },
      why: "350 ÷ 2,500 = 14% of profit before tax, so material; it is confined to one provision, so not pervasive: a qualified 'except for' opinion.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5d-03", o: "e5d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following matters is MOST likely to be pervasive?",
      options: ["An omitted accrual of 8% of profit", "Overstated inventory of 12% of profit", "An undisclosed related party sale of 1% of revenue", "Going concern basis used though closing"],
      answer: 3,
      wrong: { 0: "An accrual affects one balance and is not fundamental.", 1: "Inventory is a single area, however material.", 2: "This is a single disclosure of modest size." },
      why: "A wrong going concern basis affects how almost every item is measured and classified, so its effect on the statements is pervasive.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5d-04", o: "e5d", type: "mc", marks: 2, diff: 1,
      stem: "In a qualified opinion for a material misstatement, the auditor states that the financial statements give a true and fair view ________.\nWhich words correctly complete this sentence?",
      options: ["in every respect", "except for the effects of the matter described", "only for the current year", "subject to approval by the shareholders at the meeting"],
      answer: 1,
      wrong: { 0: "This would be an unmodified opinion, and overstated at that.", 2: "The qualification is about a matter, not a period.", 3: "Shareholder approval has no place in the opinion." },
      why: "A qualified opinion uses 'except for' wording, limiting the exception to the matter in the Basis for Qualified Opinion section.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5d-05", o: "e5d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO changes are made to the auditor's report when the opinion is qualified for a material misstatement?",
      options: ["The Opinion heading becomes 'Qualified Opinion'", "A Basis for Qualified Opinion section describes and quantifies the misstatement", "The Key Audit Matters section is removed", "The report is addressed to the directors instead", "The auditor stops naming the period audited"],
      answer: [0, 1],
      wrong: { 2: "Key audit matters stay in a qualified report (only a disclaimer removes them).", 3: "The addressee does not change.", 4: "The period is still identified." },
      why: "A qualified report retitles the opinion and replaces the basis with a Basis for Qualified Opinion that describes the matter and quantifies its effect where practicable.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5d-06", o: "e5d", type: "mc", marks: 2, diff: 3,
      stem: "When the auditor disclaims an opinion on Fellbeck Co, which of the following is TRUE of the report?",
      options: ["It still states that the evidence obtained is sufficient and appropriate", "It contains no Key Audit Matters section, unless law requires one", "It includes an Other Information section as usual", "It states that the statements do not give a true and fair view"],
      answer: 1,
      wrong: { 0: "With a disclaimer the auditor cannot say the evidence is sufficient.", 2: "An Other Information section is left out with a disclaimer.", 3: "That is adverse wording; a disclaimer expresses no opinion." },
      why: "ISA 705: with a disclaimer the report includes no key audit matters or other information section, does not claim sufficient evidence, and amends the auditor's responsibilities section.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5d-07", o: "e5d", type: "mc", marks: 2, diff: 2,
      stem: "Records of most of Tarnbrook Co's transactions were lost in a cyber attack, and no alternative evidence exists for revenue, purchases, receivables or payables. What opinion follows?",
      options: ["Qualified", "Adverse", "Unmodified", "Disclaimer"],
      answer: 3,
      wrong: { 0: "Possible effects across most areas are pervasive, not confined.", 1: "Adverse is for misstatement found, not missing evidence.", 2: "Without evidence on most areas an unmodified opinion is impossible." },
      why: "Missing evidence across most of the statements has possible effects that are material and pervasive, so the auditor disclaims an opinion.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5d-08", o: "e5d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. In a qualified opinion for missing evidence, the wording refers to the 'possible effects' of the matter.\n2. An adverse opinion is given when evidence is missing and the possible effects are pervasive.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: pervasive missing evidence gives a disclaimer.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: 'possible effects' is used for missing evidence." },
      why: "Where evidence is missing, the auditor cannot know the actual effect, so a qualification refers to possible effects; if pervasive, the result is a disclaimer, not adverse.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5d-09", o: "e5d", type: "mc", marks: 2, diff: 2,
      stem: "What does the Basis for Qualified Opinion section of a report contain when the qualification is for a material misstatement of a balance?",
      options: ["The matter and its effect, quantified where practicable", "Only the heading", "The directors' full explanation for refusing to adjust the figures", "A list of every misstatement found"],
      answer: 0,
      wrong: { 1: "The section must explain the matter, not just carry a heading.", 2: "The auditor describes the matter; management's reasons are not required.", 3: "Only the matter causing the modification is described." },
      why: "ISA 705 requires the basis section to describe the matter and quantify its financial effects where practicable, so users understand the qualification.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5d-10", o: "e5d", type: "num", marks: 2, diff: 2,
      stem: "Skelwith Co's profit before tax is $1,600,000. The directors refuse to write down inventory by $136,000 to its net realisable value. Calculate the write-down as a percentage of profit before tax. Give your answer to one decimal place.",
      answer: { value: 8.5, dp: 1, unit: "%" },
      steps: [
        "Write-down not made = $136,000, which overstates profit.",
        "136,000 ÷ 1,600,000 x 100 = 8.5%."
      ],
      why: "At 8.5% of profit before tax the item is within the 5%-10% range, so the auditor uses judgement, taking nature into account, to decide if it is material.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5d-11", o: "e5d", type: "match", marks: 2, diff: 3,
      stem: "For each modified report, which wording is used in the opinion?",
      rows: ["Adverse opinion", "Disclaimer of opinion", "Qualified opinion for missing evidence"],
      cols: ["'do not give a true and fair view'", "'we do not express an opinion'", "'except for the possible effects'"],
      answer: [0, 1, 2],
      why: "An adverse opinion says the statements do not give a true and fair view; a disclaimer says no opinion is expressed; a qualification for missing evidence refers to possible effects.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5d-12", o: "e5d", type: "mc", marks: 2, diff: 3,
      stem: "Dunsop Co omitted disclosure of a material uncertainty about going concern, a disclosure the auditor judges fundamental to users' understanding, so the effect of the omission is pervasive. The directors refuse to add it. What opinion is MOST appropriate?",
      options: ["Adverse", "Qualified", "Disclaimer", "Unmodified with emphasis of matter"],
      answer: 0,
      wrong: { 1: "A qualified opinion fits where the effect is not pervasive; here the disclosure is fundamental.", 2: "The auditor has the evidence; the issue is misstatement.", 3: "Emphasis of matter needs the matter to be properly disclosed." },
      why: "An omitted disclosure fundamental to understanding the statements is pervasive by ISA 705's definition, so the misstatement leads to an adverse opinion.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5d-13", o: "e5d", type: "mc", marks: 2, diff: 2,
      stem: "The auditor of Grisedale Co cannot obtain evidence on a $90,000 cash balance. Materiality is $250,000 and there are no other problems. What opinion follows?",
      options: ["Disclaimer", "Qualified", "Adverse", "Unmodified"],
      answer: 3,
      wrong: { 0: "A disclaimer needs material and pervasive possible effects.", 1: "The possible effect is well below materiality, so no qualification.", 2: "There is no misstatement, and nothing material." },
      why: "A limitation whose possible effect is not material does not require a modified opinion; $90,000 is well below materiality of $250,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5d-14", o: "e5d", type: "mr", marks: 2, diff: 3,
      stem: "Which TWO statements about an adverse opinion are correct?",
      options: ["It is given for misstatements that are material and pervasive", "Its basis section describes and quantifies the misstatements where practicable", "It is given when the auditor cannot obtain evidence", "It states that no opinion is expressed", "It is the same as a qualified opinion"],
      answer: [0, 1],
      wrong: { 2: "Missing evidence gives a qualified opinion or a disclaimer.", 3: "That is the wording of a disclaimer.", 4: "A qualified opinion is less severe and uses 'except for'." },
      why: "An adverse opinion responds to material and pervasive misstatement, with a Basis for Adverse Opinion section describing and quantifying the misstatements.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5d-15", o: "e5d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following describes a pervasive effect, as ISA 705 defines it?",
      options: ["Any misstatement above materiality", "An effect confined to a particular balance", "Any misstatement caused by fraud, whatever its size or spread", "An effect not confined to particular items"],
      answer: 3,
      wrong: { 0: "Above materiality means material, not necessarily pervasive.", 1: "Confined effects are usually not pervasive.", 2: "The cause does not decide pervasiveness." },
      why: "Pervasive effects are not confined to particular items, or are a substantial part of the statements, or concern disclosures fundamental to users' understanding.",
      rev: ['solve', 'fact']
    },
    // e5e: key audit matters, emphasis of matter and other matter
    {
      id: "e5e-01", o: "e5e", type: "mc", marks: 2, diff: 1,
      stem: "Key audit matters are those matters that, in the auditor's professional judgement, were of most significance in the audit of the financial statements of ________.\nWhich words correctly complete this sentence?",
      options: ["the current period", "the next period", "all past periods", "the parent company only"],
      answer: 0,
      wrong: { 1: "The auditor reports on the period audited, not the next one.", 2: "Key audit matters relate to this audit, not earlier ones.", 3: "Key audit matters apply to whatever statements are audited." },
      why: "ISA 701 defines key audit matters as those of most significance in the audit of the current period's financial statements.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5e-02", o: "e5e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO must each key audit matter description in the auditor's report include?",
      options: ["Why the matter was considered one of most significance", "How the matter was addressed in the audit", "A separate opinion on the matter", "The audit fee for the work on it", "A statement that the opinion is modified"],
      answer: [0, 1],
      wrong: { 2: "Key audit matters do not give separate opinions on items.", 3: "Fees are not disclosed in key audit matters.", 4: "Key audit matters do not modify the opinion." },
      why: "ISA 701 requires each description to say why the matter was among the most significant and how the audit addressed it, with a reference to any related disclosure.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5e-03", o: "e5e", type: "mc", marks: 2, diff: 2,
      stem: "For which entities must the auditor communicate key audit matters in the auditor's report?",
      options: ["All companies, whatever their size", "Charities only", "Only companies with doubts about their going concern status", "Listed entities, and others by law or choice"],
      answer: 3,
      wrong: { 0: "They are not required for every entity.", 1: "Charities are not singled out.", 2: "Going concern has its own section, not a rule for key audit matters." },
      why: "ISA 701 applies to audits of listed entities, and to others where law or regulation requires it or the auditor chooses to communicate key audit matters.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5e-04", o: "e5e", type: "mc", marks: 2, diff: 2,
      stem: "A major lawsuit against Wraysbury Co is properly disclosed and fundamental to users' understanding. Wraysbury is not listed and the auditor does not report key audit matters. What should the auditor add?",
      options: ["An Emphasis of Matter paragraph", "An Other Matter paragraph about the lawsuit", "A qualified opinion", "A disclaimer"],
      answer: 0,
      wrong: { 1: "Other matter paragraphs are for matters not disclosed in the statements.", 2: "The matter is properly disclosed, so there is no misstatement.", 3: "There is no lack of evidence." },
      why: "An emphasis of matter draws attention to a matter properly disclosed that is fundamental to users' understanding, saying the opinion is not modified.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5e-05", o: "e5e", type: "match", marks: 2, diff: 2,
      stem: "Which paragraph, if any, suits each matter? Assume none needs a modified opinion and no key audit matters are reported.",
      rows: ["A fire after the year end destroyed a factory, properly disclosed and fundamental", "The prior year statements were audited by another firm", "The report is restricted to use by a specific lender"],
      cols: ["Emphasis of Matter", "Other Matter"],
      answer: [0, 1, 1],
      why: "A disclosed, fundamental event suits an emphasis of matter. A predecessor auditor and a restriction on use are not disclosed in the statements but relevant to the audit or report: other matter.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5e-06", o: "e5e", type: "mc", marks: 2, diff: 3,
      stem: "The auditor of Clayhanger plc, a listed company, has a matter that would suit an emphasis of matter paragraph, but it has already been chosen as a key audit matter. What should the auditor do?",
      options: ["Include it in both sections", "Report it only as a key audit matter", "Report it only as an emphasis of matter", "Qualify the opinion"],
      answer: 1,
      wrong: { 0: "ISA 706 does not use an emphasis of matter for a matter already a key audit matter.", 2: "Where ISA 701 applies and it is a key audit matter, it is reported as one.", 3: "There is no misstatement or missing evidence." },
      why: "ISA 706 uses an emphasis of matter only for matters not determined to be key audit matters; a key audit matter is reported in that section instead.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5e-07", o: "e5e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. A key audit matter can be used instead of qualifying the opinion.\n2. An Emphasis of Matter paragraph states that the opinion is not modified in respect of the matter.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: a key audit matter is never a substitute for a modification.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: the paragraph must say so." },
      why: "ISA 701 forbids using a key audit matter in place of a modified opinion. ISA 706 requires an emphasis of matter to state that the opinion is not modified.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5e-08", o: "e5e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO factors does ISA 701 ask the auditor to consider when deciding which matters were of most significance?",
      options: ["Areas of higher assessed risk of material misstatement or significant risks", "Significant judgements on estimates with high estimation uncertainty", "Which matters the directors would like mentioned", "The length of the report", "Matters that were not discussed with those charged with governance"],
      answer: [0, 1],
      wrong: { 2: "The choice is the auditor's judgement, not the directors' preference.", 3: "Length is not a factor in choosing key audit matters.", 4: "Key audit matters come from matters communicated to those charged with governance." },
      why: "ISA 701 points to higher or significant risks, significant judgements about uncertain estimates, and the effect of significant events, among matters communicated to those charged with governance.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5e-09", o: "e5e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following would MOST likely be a key audit matter for Brantwood plc, a listed company?",
      options: ["The valuation of goodwill, based on uncertain forecasts", "Petty cash of $500", "The arithmetic of the payroll", "The address of head office"],
      answer: 0,
      wrong: { 1: "Petty cash of $500 is trivial.", 2: "Routine arithmetic is low risk and needs little judgement.", 3: "An address is not an audit matter." },
      why: "Goodwill valuation depends on uncertain forecasts and significant judgement, the kind of area ISA 701 points to as most significant.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5e-10", o: "e5e", type: "mc", marks: 2, diff: 1,
      stem: "An Other Matter paragraph refers to a matter that is ________ in the financial statements.\nWhich words correctly complete this sentence?",
      options: ["properly disclosed", "materially misstated", "not presented or disclosed", "pervasively misstated"],
      answer: 2,
      wrong: { 0: "A matter properly disclosed suits an emphasis of matter.", 1: "A misstatement requires a modified opinion.", 3: "A pervasive misstatement requires an adverse opinion." },
      why: "ISA 706: an other matter paragraph covers a matter not presented or disclosed in the statements that is relevant to understanding the audit, the auditor's responsibilities or the report.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5e-11", o: "e5e", type: "mc", marks: 2, diff: 3,
      stem: "Harrowgate Co adopted a new accounting standard early, with a pervasive effect on its statements, and disclosed this fully. The auditor agrees the treatment is appropriate. Harrowgate is not listed. What may the auditor include?",
      options: ["A qualified opinion", "An Other Matter paragraph", "An adverse opinion", "An Emphasis of Matter paragraph"],
      answer: 3,
      wrong: { 0: "The treatment is appropriate and disclosed, so there is no misstatement.", 1: "The matter is disclosed in the statements, so other matter does not fit.", 2: "There is no misstatement." },
      why: "ISA 706 gives early adoption of a new standard with a pervasive effect as an example where an emphasis of matter may be needed, drawing attention to the disclosed matter.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5e-12", o: "e5e", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about added paragraphs true or false?",
      rows: ["An emphasis of matter has its own heading in the report", "An other matter paragraph may cover information management must disclose but has not", "Key audit matters are chosen from matters communicated to those charged with governance", "An emphasis of matter refers to the note where the matter is disclosed"],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Emphasis of matter has its own heading and refers to the note; key audit matters come from matters communicated to those charged with governance. Missing required disclosure is a misstatement, not an other matter.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5e-13", o: "e5e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a purpose of communicating key audit matters?",
      options: ["Making the audit more transparent to users", "Helping users understand the areas of significant judgement", "Giving a separate opinion on each matter", "Pointing users to related disclosures"],
      answer: 2,
      wrong: { 0: "Transparency about the audit is a main aim.", 1: "Helping users see judgements is an aim.", 3: "Each key audit matter refers to related disclosures." },
      why: "ISA 701 states that key audit matters are not separate opinions on individual matters; they add transparency about the audit performed.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5e-14", o: "e5e", type: "mc", marks: 2, diff: 2,
      stem: "The prior year statements of Withernsea Co were not audited. Where does the auditor of the current year say so?",
      options: ["In the Opinion section, as a qualification", "In an Emphasis of Matter paragraph", "In a Key Audit Matters section", "In an Other Matter paragraph"],
      answer: 3,
      wrong: { 0: "The fact alone does not modify the opinion.", 1: "It is not a matter disclosed in the statements.", 2: "It is not a matter of most significance in this audit." },
      why: "ISA 710 requires the auditor to state in an other matter paragraph that the corresponding figures are unaudited, as this is relevant to users' understanding of the audit.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5e-15", o: "e5e", type: "mc", marks: 2, diff: 3,
      stem: "The auditor of Ingleby plc, a listed company, disclaims an opinion. Which of the following should the report include?",
      options: ["A Key Audit Matters section", "No Key Audit Matters section", "An Emphasis of Matter on every risk", "An unmodified opinion on the notes"],
      answer: 1,
      wrong: { 0: "Key audit matters are not reported with a disclaimer, unless law requires.", 2: "Emphasis of matter does not apply to risks in general.", 3: "No opinion is expressed on any part of the statements." },
      why: "ISA 705 states that when the auditor disclaims an opinion, the report shall not include a Key Audit Matters section, unless law or regulation requires it.",
      rev: ['solve', 'fact']
    },
    // added 2026-11-24: the purpose of each element of the report
    {
      id: "e5a-16", o: "e5a", type: "mc", marks: 2, diff: 1,
      stem: "What is the purpose of the addressee in the auditor's report on Renfrew Co?",
      options: ["It names the people who prepared the statements", "It names the people the report is written for", "It names the people who approved the audit fee", "It names the people liable for any misstatement"],
      answer: 1,
      wrong: { 0: "Management prepares the statements, and that is set out in the Responsibilities of Management section.", 2: "The fee is not part of the report.", 3: "The addressee shows whom the auditor reports to, not who is liable for errors." },
      why: "The addressee identifies the intended users the auditor reports to, usually the shareholders, who appoint the auditor; it shows to whom the auditor owes its duty.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5a-17", o: "e5a", type: "match", marks: 2, diff: 2,
      stem: "Match each element of Strathy Co's auditor's report to its purpose.",
      rows: ["Addressee", "Date of the report", "Auditor's Responsibilities section", "Opinion section"],
      cols: ["Gives the auditor's conclusion on the statements", "Shows whom the report is for", "Shows how far in time the auditor's work goes", "Explains what an audit does and cannot do"],
      answer: [1, 2, 3, 0],
      why: "The addressee shows the users reported to; the date tells readers that events up to it have been considered; the responsibilities section explains reasonable assurance and its limits; the opinion gives the conclusion.",
      rev: ['solve', 'fact']
    },
    {
      id: "e5a-18", o: "e5a", type: "mc", marks: 2, diff: 2,
      stem: "What is the main purpose of the Auditor's Responsibilities section of the auditor's report on Tolvane Co?",
      options: ["To list the misstatements found during the audit", "To set out management's duty to prepare the statements, keep internal control and assess going concern", "To state the audit fee and any other services provided", "To explain what the audit involves, and that it gives reasonable, not absolute, assurance"],
      answer: 3,
      wrong: { 0: "Misstatements are reported to those charged with governance, not listed in the report.", 1: "That is the purpose of the Responsibilities of Management section.", 2: "Fees are not part of the auditor's report." },
      why: "The section tells users what an audit is: reasonable assurance, a high level but not a guarantee, judgement and scepticism, risk assessment and the evaluation of policies, going concern and presentation. It helps narrow the expectation gap.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-e5-01", area: "e", o: ["e5a", "e5c", "e5d", "e5e"],
      scenario: "You are the audit manager on Fenmarsh plc, a listed retailer, for the year ended 31 January 20X7. Draft profit before tax is $5.0m and total assets $48m. A customer that owes Fenmarsh $650,000 went into administration in December 20X6; the administrator has said unsecured creditors will receive nothing. The directors refuse to write the balance off. The audit team spent much of its time on the impairment review of goodwill of $9m, which rests on uncertain forecasts; the team agrees with management's conclusion and the disclosures. The prior year's statements were audited by another firm, which gave an unmodified opinion.",
      items: [
        {
          id: "mtq-e5-01-1", type: "num", marks: 2, diff: 1,
          stem: "Calculate the unadjusted receivable as a percentage of draft profit before tax. Give your answer to one decimal place.",
          answer: { value: 13, dp: 1, unit: "%" },
          steps: [
            "Overstatement of receivables and profit = $650,000.",
            "650,000 ÷ 5,000,000 x 100 = 13.0%."
          ],
          why: "The balance will not be recovered, so not writing it off overstates profit and assets by $650,000, which is then compared with profit before tax.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e5-01-2", type: "mc", marks: 2, diff: 2,
          stem: "The directors still refuse to write off the receivable. Under ISA 705, what kind of matter is this for the auditor's report?",
          options: ["A misstatement of the financial statements", "An inability to obtain sufficient appropriate evidence", "A matter for an Emphasis of Matter paragraph", "A key audit matter in place of a modification"],
          answer: 0,
          wrong: { 1: "The administrator's statement is the evidence: the balance will not be recovered.", 2: "Emphasis of matter is for matters properly presented or disclosed, not for misstatements.", 3: "A key audit matter is never a substitute for a modified opinion." },
          why: "The administrator has said unsecured creditors will receive nothing, so the auditor has evidence that receivables and profit are overstated by $650,000: a misstatement, which modifies the opinion if material.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e5-01-3", type: "mc", marks: 2, diff: 2,
          stem: "How should the goodwill impairment review be dealt with in the auditor's report?",
          options: ["As a key audit matter", "As a qualification", "As an Other Matter paragraph", "It should not be mentioned"],
          answer: 0,
          wrong: { 1: "The team agrees with the treatment, so there is no misstatement.", 2: "Other matter paragraphs are for matters not disclosed in the statements.", 3: "As a listed entity Fenmarsh's report must include key audit matters, and this was a main focus." },
          why: "Goodwill impairment with uncertain forecasts took much audit effort and significant judgement; Fenmarsh is listed, so it is reported as a key audit matter.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e5-01-4", type: "mc", marks: 2, diff: 2,
          stem: "How should the fact that the prior year was audited by another firm be reported?",
          options: ["In an Emphasis of Matter paragraph", "In the Basis for Opinion as a limitation", "In an Other Matter paragraph", "As a key audit matter"],
          answer: 2,
          wrong: { 0: "The predecessor audit is not a matter disclosed in the statements.", 1: "The prior audit is not a limitation on this year's evidence.", 3: "It is not a matter of most significance in this year's audit." },
          why: "Where the corresponding figures were audited by a predecessor, the auditor may say so in an other matter paragraph, as it helps users understand the audit.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e5-01-5", type: "match", marks: 2, diff: 3,
          stem: "If the opinion is qualified for the receivable, are the following true of Fenmarsh plc's auditor's report?",
          rows: ["The opinion is headed 'Qualified Opinion'", "The Key Audit Matters section is left out", "The basis section quantifies the $650,000 effect", "The engagement partner is named"],
          cols: ["True", "False"],
          answer: [0, 1, 0, 0],
          why: "A qualified report retitles the opinion, quantifies the misstatement in its basis section and, for a listed entity, still includes key audit matters and names the partner.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: [
    {
      id: "cr-e5-01", area: "e", o: ["e5c", "e5d", "e5e"],
      scenario: "You are an audit manager at Haverton Lyle & Co, auditing Quarrendon Co, a maker of kitchen units, for the year ended 31 March 20X7. Quarrendon is not listed. The draft financial statements show revenue of $52.0m, profit before tax of $6.4m and total assets of $38.0m. The audit is nearly complete and the audit senior has left three matters for you to review. Development of a new range: during the year Quarrendon spent $1.15m on a new range of modular units. From April to September 20X6 it spent $0.70m testing different materials and joints to find out which might be strong enough for the range. In October 20X6 the board approved a final design, supported by a costed business plan showing the range will be profitable, and the remaining $0.45m was spent building and testing prototypes of that design. The finance director has capitalised the whole $1.15m as an intangible asset; no amortisation has been charged, as sales of the range begin in July 20X7. Inventory at Leaholme: the audit team attended the year end inventory counts at three of Quarrendon's four warehouses. The fourth, at Leaholme, was flooded on 29 March 20X7 and could not be counted. Inventory damaged by the flood has been written off. The directors have included the remaining Leaholme inventory at $0.78m, taken from the perpetual inventory records; during the year internal audit found differences of up to 15% between those records and physical counts. Legal claim: in February 20X7 a competitor, Brightline Co, started legal action claiming $3.2m, saying the new range copies its patented hinge design. Quarrendon's lawyers think it possible, but not probable, that the claim will succeed. The directors have disclosed the claim as a contingent liability in note 24 and have made no provision. The audit engagement partner believes the claim is so large that users need to have their attention drawn to it.",
      table: {
        caption: "Quarrendon Co: draft figures, year ended 31 March 20X7",
        head: ["Item", "$m"],
        rows: [["Revenue", "52.0"], ["Profit before tax", "6.4"], ["Total assets", "38.0"], ["Development costs capitalised", "1.15"], ["Leaholme inventory (from perpetual records)", "0.78"], ["Brightline claim", "3.2"]]
      },
      items: [
        {
          id: "cr-e5-01-1", type: "write", marks: 7, diff: 2,
          stem: "For the development costs: discuss the issue, including an assessment of materiality; describe the audit procedures you should perform; and describe the impact on the auditor's report if the issue remains unresolved.",
          guide: [
            { p: "Under IAS 38, research costs must be expensed; development costs are capitalised only when all the criteria are met (technical feasibility, intention and ability to complete and use or sell, probable future benefits, resources, reliable measurement).", m: 1 },
            { p: "The $0.70m spent testing materials before a design was chosen is research and should have been expensed.", m: 1 },
            { p: "The $0.45m spent on prototypes after the design and business plan were approved appears to meet the criteria and can be capitalised.", m: 1 },
            { p: "Intangible assets and profit are overstated by $0.70m: 10.9% of profit before tax and 1.8% of total assets, so material.", m: 1 },
            { p: "No amortisation is correct as the range is not yet available for use; amortisation should begin from July 20X7.", m: 1 },
            { p: "An intangible asset not yet available for use must be tested for impairment every year (IAS 36), so the recoverability of the $0.45m must be supported.", m: 1 },
            { p: "Procedure: obtain a breakdown of the $1.15m and agree a sample of costs to invoices and timesheets, checking the date each was incurred against the October approval.", m: 1 },
            { p: "Procedure: read the board minutes approving the design and review the business plan for evidence of feasibility, resources and future profits.", m: 1 },
            { p: "Procedure: discuss with the finance director why the April-September costs were capitalised and request that the $0.70m be expensed.", m: 1 },
            { p: "Procedure: review orders or market research for the range to support probable future economic benefits.", m: 1 },
            { p: "Procedure: inspect the prototype test results and discuss them with the project staff for evidence of technical feasibility.", m: 1 },
            { p: "Procedure: check that only directly attributable costs, not general overheads or training, have been capitalised.", m: 1 },
            { p: "Report: if not adjusted, the misstatement is material but confined to intangible assets and profit, so not pervasive: a qualified 'except for' opinion.", m: 1 },
            { p: "Report: a Basis for Qualified Opinion section, placed after the opinion, describes the matter and quantifies the $0.70m overstatement.", m: 1 }
          ],
          model: "IAS 38 requires research costs to be expensed, while development costs are capitalised only once all its criteria are met, including technical feasibility, the intention and ability to complete and sell the product, probable future economic benefits and adequate resources. The $0.70m spent from April to September 20X6 testing materials, before any design was chosen, is research and should have been expensed. The $0.45m spent on prototypes after the board approved a design supported by a business plan appears to meet the criteria and can be capitalised. Intangible assets and profit are therefore overstated by $0.70m, which is 10.9% of profit before tax and 1.8% of total assets, so the misstatement is material. Not amortising the asset is correct, as the range is not yet available for use; amortisation should begin in July 20X7, and until then the asset must be tested for impairment each year. I would obtain an analysis of the $1.15m and agree a sample of costs to invoices and timesheets, checking when each was incurred against the October approval date and that only directly attributable costs were included. I would inspect the prototype test results, read the board minutes approving the design and review the business plan and any orders for evidence of feasibility, resources and future profits, and I would ask the finance director to expense the $0.70m. If the directors refuse, the misstatement is material but confined to intangible assets and profit, so not pervasive. The opinion would be qualified 'except for', with a Basis for Qualified Opinion section describing the matter and quantifying the $0.70m overstatement.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-e5-01-2", type: "write", marks: 7, diff: 3,
          stem: "For the inventory at Leaholme: discuss the issue, including an assessment of materiality; describe the audit procedures you should perform; and describe the impact on the auditor's report if the issue remains unresolved.",
          guide: [
            { p: "No count took place at Leaholme, so the auditor has no direct evidence of the existence and condition of $0.78m of inventory (ISA 501 expects attendance at the count where inventory is material).", m: 1 },
            { p: "The perpetual records cannot be relied on alone: differences of up to 15% suggest a likely error of about $0.117m, 1.8% of profit before tax, which alone would not be material.", m: 1 },
            { p: "But none of the $0.78m has been verified, so the possible effect is the whole balance: 12.2% of profit before tax and 2.1% of total assets, so material.", m: 1 },
            { p: "Valuation risk: inventory affected by the flood may be damaged or worth less than cost; check the write-off was complete.", m: 1 },
            { p: "Procedure: perform a count at Leaholme now and reconcile it back to 31 March, using goods received and dispatched records since the year end.", m: 1 },
            { p: "Procedure: review sales after the year end of Leaholme inventory, agreeing to invoices and cash received, for evidence of existence and net realisable value.", m: 1 },
            { p: "Procedure: inspect the insurance claim and any loss adjuster's report for the quantities and condition of inventory at the date of the flood.", m: 1 },
            { p: "Procedure: compare the Leaholme figure with prior counts and the levels at the other sites, review internal audit's findings, and test the perpetual records against the counts at the other three sites.", m: 1 },
            { p: "Procedure: obtain a written representation on the Leaholme inventory, as support only.", m: 1 },
            { p: "Report: if the later count and other procedures give sufficient evidence, no modification is needed; if not, this is an inability to obtain evidence whose possible effect is material but not pervasive, so a qualified opinion 'except for the possible effects'.", m: 1 },
            { p: "Report: the Basis for Qualified Opinion section explains that the auditor could not obtain evidence on inventory of $0.78m at Leaholme.", m: 1 }
          ],
          model: "Because the flood prevented a count at Leaholme, the auditor has no direct evidence of the existence or condition of $0.78m of inventory. The figure comes from perpetual records that internal audit found to differ from physical counts by up to 15%, which suggests a likely error of about $0.117m, 1.8% of profit before tax and not material on its own. However, none of the $0.78m has been verified, so the possible effect is the whole balance, 12.2% of profit before tax and 2.1% of total assets, which is material. There is also a valuation risk, as some stock may have been damaged by the flood beyond what has been written off. I would ask for a count at Leaholme now and reconcile it back to 31 March using records of goods received and dispatched since the year end. I would review sales of Leaholme inventory after the year end, agreeing them to invoices and cash received, which supports both existence and net realisable value. I would inspect the insurance claim and any loss adjuster's report for the quantities and condition of goods at the time of the flood, and compare the figure with earlier counts and stock levels at the other sites, testing the perpetual records against the counts there. A written representation on the inventory would support, but not replace, this evidence. If these procedures give sufficient appropriate evidence, no modification is needed. If not, the auditor is unable to obtain evidence on a material balance. The possible effect is material but not pervasive, so the opinion would be qualified 'except for the possible effects', with a Basis for Qualified Opinion section explaining that evidence over the $0.78m could not be obtained.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-e5-01-3", type: "write", marks: 6, diff: 2,
          stem: "For the legal claim: discuss the issue, including an assessment of materiality; describe the audit procedures you should perform; and describe the impact on the auditor's report, assuming the auditor agrees with the treatment and disclosure.",
          guide: [
            { p: "Under IAS 37 a claim that is possible but not probable is a contingent liability: no provision, but disclosure of its nature and estimated effect.", m: 1 },
            { p: "The treatment appears correct if the lawyers' view is supported; if success became probable, a provision would be needed.", m: 1 },
            { p: "$3.2m is 50% of profit before tax and 8.4% of total assets, so very material.", m: 1 },
            { p: "The claim concerns the new range, so if it succeeded the capitalised development costs could be impaired; the two matters should be considered together.", m: 1 },
            { p: "Procedure: with the directors' permission, write to Quarrendon's lawyers asking for their assessment of the likely outcome and the possible amount.", m: 1 },
            { p: "Procedure: read correspondence with Brightline and its lawyers, and board minutes, for the latest position and any offer to settle.", m: 1 },
            { p: "Procedure: review note 24 against IAS 37 for adequate disclosure of the nature, estimated effect and uncertainties, and obtain a written representation that all claims are disclosed.", m: 1 },
            { p: "Report: the treatment and disclosure are appropriate, so there is no misstatement and the opinion is unmodified.", m: 1 },
            { p: "Report: as the claim is fundamental to users' understanding, an Emphasis of Matter paragraph is added, with its own heading, referring to note 24.", m: 1 },
            { p: "Report: the paragraph states that the opinion is not modified in respect of this matter; Quarrendon is not listed, so key audit matters are not required.", m: 1 }
          ],
          model: "As the lawyers think success is possible but not probable, IAS 37 treats the claim as a contingent liability: no provision is made, but its nature, an estimate of its financial effect and the uncertainties must be disclosed. The directors' treatment therefore appears correct, provided the lawyers' view is supported; if success became probable a provision would be needed. The claim of $3.2m is 50% of profit before tax and 8.4% of total assets, so it is highly material. As the claim concerns the new range, its outcome could also affect the recoverability of the capitalised development costs. With the directors' permission I would write to Quarrendon's lawyers for their view of the likely outcome and amount, and read correspondence with Brightline and the board minutes for the latest position or any settlement offer. I would check note 24 against IAS 37's disclosure requirements and obtain a written representation that all known claims have been disclosed. As the treatment and disclosure are appropriate, the opinion would be unmodified. Because the partner judges the claim fundamental to users' understanding, an Emphasis of Matter paragraph would be included under its own heading, referring to note 24 and stating that the opinion is not modified in respect of the matter. Quarrendon is not listed, so no key audit matters section is required.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "cr-e5-02", area: "e", o: ["e5a", "e5c", "e5d", "e5e"],
      scenario: "You are an audit manager at Corran Whitby & Co, finishing the audit of Ambergate plc, a listed chain of home furnishing stores, for the year ended 30 June 20X7. The draft financial statements show revenue of $210m, profit before tax of $18.0m and total assets of $160m. The auditor's report is due to be signed on 22 September 20X7. Store fit-outs: on 1 July 20X6 the directors increased the useful life of store fit-outs (shelving, lighting and displays) from five to ten years, saying 'the fit-outs last longer than we thought'. This reduced the depreciation charge for the year by $2.4m. The audit team found that Ambergate has refitted every store roughly every five or six years for the past decade, and its budget for 20X8 includes refits of 30 stores whose fit-outs are only four or five years old. Fire at the distribution centre: on 16 August 20X7 a fire destroyed Ambergate's main distribution centre, which had a carrying amount of $22m at the year end. The building was insured, but the insurers have not yet said how much they will pay, and deliveries to stores are now running from a temporary site at higher cost. The directors have disclosed the fire as a non-adjusting event in note 31, with an estimate of its financial effect. The audit team agrees that the disclosure is adequate. Customer confirmation: Ambergate's largest trade customer, Halloway Hotels, owed $5.1m at the year end for furniture supplied under a contract. The directors refused to let the auditor send a confirmation request to Halloway, saying the relationship is 'at a delicate stage'. The audit team has not yet been able to obtain other evidence on the balance.",
      table: {
        caption: "Ambergate plc: draft figures, year ended 30 June 20X7",
        head: ["Item", "$m"],
        rows: [["Revenue", "210.0"], ["Profit before tax", "18.0"], ["Total assets", "160.0"], ["Reduction in depreciation from the change in useful life", "2.4"], ["Carrying amount of the distribution centre at 30 June 20X7", "22.0"], ["Receivable from Halloway Hotels", "5.1"]]
      },
      items: [
        {
          id: "cr-e5-02-1", type: "write", marks: 5, diff: 1,
          stem: "Explain what key audit matters are, how the auditor of Ambergate plc decides which matters are key audit matters, and what the description of each key audit matter in the auditor's report should include.",
          guide: [
            { p: "Key audit matters are those matters that, in the auditor's professional judgement, were of most significance in the audit of the current period's statements.", m: 1 },
            { p: "They must be communicated in the report of a listed entity such as Ambergate, in a separate Key Audit Matters section (ISA 701).", m: 1 },
            { p: "They are selected from the matters communicated to those charged with governance: first those that required significant auditor attention, then those of most significance.", m: 1 },
            { p: "The auditor considers areas of higher assessed risk of material misstatement or significant risks.", m: 1 },
            { p: "The auditor considers significant judgements, including accounting estimates with high estimation uncertainty, such as the useful life of fit-outs.", m: 1 },
            { p: "The auditor considers the effect of significant events or transactions in the period, such as the fire.", m: 1 },
            { p: "Each description explains why the matter was considered one of most significance and how it was addressed in the audit.", m: 1 },
            { p: "Each description refers to the related disclosure in the financial statements, where there is one.", m: 1 },
            { p: "Key audit matters are not a substitute for a modified opinion or for required disclosures, and are not separate opinions on individual matters.", m: 1 },
            { p: "A matter that leads to a modified opinion, or a material uncertainty about going concern, is reported in its own section, not described as a key audit matter.", m: 1 }
          ],
          model: "Key audit matters are the matters that, in the auditor's professional judgement, were of most significance in the audit of the current period's financial statements. ISA 701 requires them to be communicated in a separate Key Audit Matters section of the report of a listed entity such as Ambergate. The auditor selects them from the matters communicated to those charged with governance, first deciding which required significant auditor attention, considering areas of higher assessed risk of material misstatement or significant risks; areas of significant auditor judgement about areas of significant management judgement, including estimates with high uncertainty, such as the useful life of the fit-outs; and the effect on the audit of significant events or transactions in the period. From those, it chooses the matters of most significance. Each key audit matter is described under its own heading, explaining why it was one of the most significant matters and how the audit addressed it, with a reference to any related disclosure in the statements. Key audit matters are not a substitute for a modified opinion or for disclosures the framework requires, and they are not a separate opinion on individual matters. A matter that leads to a modified opinion, or a material uncertainty about going concern, is reported in its own section instead.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-e5-02-2", type: "write", marks: 6, diff: 2,
          stem: "For the store fit-outs: discuss the issue, including an assessment of materiality; describe the audit procedures you should perform; and describe the impact on the auditor's report if the issue remains unresolved.",
          guide: [
            { p: "Under IAS 16 useful lives must be reviewed each year and should reflect the period the assets are expected to be used; a change is a change in accounting estimate, applied from the date of change.", m: 1 },
            { p: "The ten-year life is not supported: stores are refitted every five or six years and the 20X8 budget plans refits of fit-outs only four or five years old.", m: 1 },
            { p: "Depreciation is understated and property, plant and equipment and profit overstated by up to $2.4m: 13.3% of profit before tax and 1.5% of total assets, so material.", m: 1 },
            { p: "There is a risk the change was made to boost profit, so professional scepticism is needed.", m: 1 },
            { p: "Procedure: discuss with the directors the evidence for the longer life and obtain any technical or surveyor reports supporting it.", m: 1 },
            { p: "Procedure: review the history of refits and the 20X8 budget and board minutes, comparing actual fit-out lives with the new estimate.", m: 1 },
            { p: "Procedure: recalculate depreciation on a five- or six-year life to quantify the misstatement, and check disclosure of the change in estimate.", m: 1 },
            { p: "Procedure: compare the useful lives used by similar retailers.", m: 1 },
            { p: "Procedure: inspect fit-outs at a sample of stores to judge their condition and remaining life.", m: 1 },
            { p: "The 30 stores due for refit in 20X8 suggest their fit-outs need a shorter remaining life or an impairment review.", m: 1 },
            { p: "Report: if the directors will not revert to a supportable life, the misstatement is material but confined to non-current assets and depreciation, so not pervasive: a qualified 'except for' opinion.", m: 1 },
            { p: "Report: a Basis for Qualified Opinion section describes the misstatement and quantifies it; as Ambergate is listed, this matter is explained there rather than as a key audit matter.", m: 1 }
          ],
          model: "IAS 16 requires useful lives to be reviewed each year so that they reflect the period over which the assets are expected to be used; a change is a change in accounting estimate applied from the date of change. The directors' new ten-year life is not supported by the evidence: Ambergate has refitted stores every five or six years, and its 20X8 budget plans refits of fit-outs only four or five years old. Depreciation is therefore understated, and both property, plant and equipment and profit overstated, by up to $2.4m, which is 13.3% of profit before tax and 1.5% of total assets, so the matter is material. As the change boosts profit, the team should apply professional scepticism. I would discuss the basis for the change with the directors and obtain any technical evidence they hold, review the history of refits, the 20X8 budget and board minutes, and compare the new life with that used by similar retailers, and inspect fit-outs at a sample of stores. The fit-outs of the 30 stores due for refit in 20X8 may need a shorter remaining life or an impairment review. I would recalculate depreciation on a five- or six-year life to quantify the misstatement and check how the change has been disclosed. If the directors refuse to revert to a supportable life, the misstatement is material but confined to non-current assets and the depreciation charge, so it is not pervasive. The opinion would be qualified 'except for', with a Basis for Qualified Opinion section describing and quantifying the misstatement.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-e5-02-3", type: "write", marks: 5, diff: 2,
          stem: "For the fire at the distribution centre: discuss the issue, describe the audit procedures you should perform, and describe the impact on the auditor's report.",
          guide: [
            { p: "The fire happened after the year end and gives no evidence of conditions at 30 June, so under IAS 10 it is a non-adjusting event: no change to the figures, but disclosure of its nature and estimated effect.", m: 1 },
            { p: "The centre's carrying amount of $22m is 13.8% of total assets and the loss could be large against profit of $18.0m, so it is material.", m: 1 },
            { p: "Consider whether the fire, the uncertain insurance and higher costs cast doubt on going concern, using cash flow forecasts; if not, no further effect.", m: 1 },
            { p: "Procedure: inspect the insurance policy and correspondence with the insurers to assess the likely recovery.", m: 1 },
            { p: "Procedure: review board minutes and post year end management accounts for the effect on operations and costs of the temporary site.", m: 1 },
            { p: "Procedure: check note 31 against IAS 10 and obtain a written representation that all subsequent events have been disclosed.", m: 1 },
            { p: "Procedure: review the basis of the estimate in note 31 and continue the subsequent events review up to the report date of 22 September 20X7.", m: 1 },
            { p: "Report: as the event is properly disclosed, the opinion is not modified for it.", m: 1 },
            { p: "Report: either answer is credited with a reason: as Ambergate is listed and the fire is a significant event, it may be a key audit matter, described in that section; if it is not one but is fundamental to users' understanding, an Emphasis of Matter paragraph refers to note 31 and states the opinion is not modified.", m: 1 }
          ],
          model: "The fire took place after the year end and does not give evidence of conditions at 30 June 20X7, so under IAS 10 it is a non-adjusting event: the figures are not changed, but its nature and an estimate of its financial effect must be disclosed. The distribution centre's carrying amount of $22m is 13.8% of total assets, and the loss could be large against profit of $18.0m, so the matter is material. The auditor should also consider whether the fire, together with the uncertain insurance recovery and higher delivery costs, casts doubt on going concern, reviewing cash flow forecasts. I would inspect the insurance policy and correspondence with the insurers to judge the likely recovery, review board minutes and management accounts since the year end for the effect on operations and costs, check note 31 and the basis of its estimate against IAS 10, continue the subsequent events review up to 22 September 20X7, and obtain a written representation that all subsequent events have been disclosed. As the event is properly disclosed, the opinion is not modified. If the auditor judges the fire fundamental to users' understanding, it should be highlighted: as Ambergate is listed, it would be described in the Key Audit Matters section if chosen as one; otherwise an Emphasis of Matter paragraph would refer to note 31 and state that the opinion is not modified.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-e5-02-4", type: "write", marks: 4, diff: 3,
          stem: "For the Halloway Hotels receivable: explain the issue, including materiality, the alternative procedures the auditor should attempt, and the impact on the auditor's report if no sufficient appropriate evidence can be obtained.",
          guide: [
            { p: "The refusal is a limitation imposed by management: the auditor considers whether the reason is valid and whether it suggests a risk such as fraud or a dispute.", m: 1 },
            { p: "$5.1m is 28.3% of profit before tax and 3.2% of total assets, so the balance is material.", m: 1 },
            { p: "Alternative procedure: agree cash received from Halloway after the year end to bank statements and remittances.", m: 1 },
            { p: "Alternative procedure: agree the balance to the contract, sales invoices and signed delivery notes for the furniture supplied.", m: 1 },
            { p: "Alternative procedure: review correspondence with Halloway and credit notes issued after the year end for any dispute, and assess recoverability.", m: 1 },
            { p: "Communicate the refusal to those charged with governance, the audit committee.", m: 1 },
            { p: "Report: if no other evidence is obtained, the possible effect is material but not pervasive: a qualified opinion 'except for the possible effects', with a Basis for Qualified Opinion section explaining the limitation.", m: 1 }
          ],
          model: "The directors' refusal to allow a confirmation is a limitation imposed by management. The auditor must consider whether the reason given is valid and whether it points to a risk such as a dispute or fraud. The receivable of $5.1m is 28.3% of profit before tax and 3.2% of total assets, so it is material. The auditor should attempt alternative procedures: agreeing cash received from Halloway after the year end to bank statements and remittance advices, and agreeing the balance to the contract, sales invoices and signed delivery notes. The refusal should be communicated to the audit committee. If sufficient appropriate evidence still cannot be obtained, the possible effect is material but confined to receivables, so not pervasive. The opinion would be qualified 'except for the possible effects', with a Basis for Qualified Opinion section explaining that the auditor could not obtain evidence about the $5.1m balance.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
