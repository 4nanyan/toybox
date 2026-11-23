// ACCA AA part B2: Scepticism and judgement. Original content (see acca/tools/FORMAT.md).
(window.ACCA_AA_DATA = window.ACCA_AA_DATA || {}).b2 = {
  lessons: {
    b2a: {
      cap: "The audit's aim",
      tldr: "Aim: reasonable assurance that the statements as a whole are free from material misstatement, following every relevant ISA.",
      icon: "target",
      points: [
        { h: "The first objective", t: "ISA 200: obtain **reasonable assurance** about whether the financial statements **as a whole** are free from **material misstatement**, whether due to **fraud or error**, so the auditor can give an **opinion**." },
        { h: "What the opinion covers", t: "The opinion says whether the statements are prepared, **in all material respects**, in line with the applicable **financial reporting framework**." },
        { h: "The second objective", t: "**Report** on the financial statements, and **communicate** as the ISAs require, in line with the auditor's findings." },
        { h: "Reasonable assurance", t: "A **high but not absolute** level of assurance. Sampling, judgement, evidence that persuades rather than proves, and the chance of concealed fraud mean no audit can give **certainty**." },
        { h: "Following the ISAs", t: "The auditor must comply with **all ISAs relevant** to the audit, and may not say the audit followed the ISAs unless it did. A requirement is skipped only if its ISA, or its condition, does not apply." },
        { h: "Objectives and departures", t: "Each ISA states an **objective**; the auditor uses it to judge whether **more work** is needed. In exceptional cases the auditor may depart from a requirement by doing **alternative procedures** that achieve its aim, and documents why." },
        { h: "Ethics and responsibilities", t: "The auditor follows **ethical requirements**, including independence. **Management** prepares the statements; the audit does not relieve it of that duty." },
        { h: "If the objective fails", t: "If reasonable assurance cannot be obtained, the auditor **modifies the opinion** or, where the law allows, **withdraws** from the engagement." }
      ],
      visual: {
        kind: "flow", title: "From the ISAs to the opinion",
        steps: [
          { h: "Ethics", t: "Independent, objective, following the Code" },
          { h: "Every relevant ISA", t: "Requirements met; each ISA's objective guides the work" },
          { h: "Evidence", t: "Sufficient and appropriate, judged with scepticism" },
          { h: "Reasonable assurance", t: "High, not absolute, on the statements as a whole" },
          { h: "Opinion and report", t: "In all material respects, under the framework" }
        ]
      },
      terms: [
        { t: "Reasonable assurance", d: "A high, but not absolute, level of assurance." },
        { t: "Material misstatement", d: "A misstatement, alone or with others, that could reasonably be expected to influence users' economic decisions." },
        { t: "International Standards on Auditing (ISAs)", d: "The standards, issued by the IAASB, that set out how an audit of financial statements is carried out." },
        { t: "Applicable financial reporting framework", d: "The framework management adopts to prepare the statements, which is acceptable for the entity and the purpose." }
      ],
      example: {
        scenario: "Quarrie Bell Co has no internal audit function. Its audit team asks whether it must follow ISA 610, the standard on using the work of internal auditors, and whether it can describe its audit as 'in accordance with ISAs'.",
        steps: [
          "The auditor must comply with every ISA relevant to the audit.",
          "An ISA is not relevant when the circumstances it deals with do not exist.",
          "With no internal audit function, ISA 610 does not apply to this audit.",
          "The team may still say the audit followed the ISAs, as long as it met every ISA that is relevant."
        ],
        answer: "ISA 610 is not relevant here, so not applying it does not stop the team stating compliance with the ISAs."
      },
      traps: [
        { wrong: "An audit proves the statements are correct.", right: "It gives reasonable assurance, a high but not absolute level." },
        { wrong: "The opinion covers every figure exactly.", right: "It covers the statements as a whole, in all material respects." },
        { wrong: "The auditor may choose which ISAs to follow.", right: "Every relevant ISA must be complied with to claim compliance." },
        { wrong: "The audit makes the auditor responsible for the statements.", right: "Management remains responsible for preparing them." }
      ],
      check: {
        q: "What level of assurance does an audit give?",
        options: ["Absolute", "Reasonable", "None"],
        answer: 1,
        why: "An audit gives reasonable assurance: a high, but not absolute, level of assurance."
      }
    },
    b2b: {
      cap: "Scepticism, judgement",
      tldr: "Scepticism is a questioning mind that critically weighs evidence; judgement is applying skill and experience to decide what to do.",
      icon: "bulb",
      points: [
        { h: "Professional scepticism", t: "An attitude that includes a **questioning mind**, being **alert** to conditions that may point to misstatement from error or fraud, and a **critical assessment** of audit evidence." },
        { h: "Scepticism in practice", t: "Be alert to **contradictory evidence**, to doubts about the **reliability** of documents and answers to enquiries, to signs of possible **fraud**, and to circumstances that call for **more procedures**." },
        { h: "Neither cynic nor believer", t: "The auditor does **not assume** management is dishonest, nor that it is unquestionably honest. Past experience of honest management does **not** reduce the need for scepticism." },
        { h: "Documents", t: "Records may be accepted as **genuine** unless there is reason to believe otherwise. If there are signs a document may be **altered or not authentic**, the auditor investigates further." },
        { h: "Professional judgement", t: "Applying relevant **training, knowledge and experience**, within the ISAs and accounting and ethical standards, to make **informed decisions** about the right course of action." },
        { h: "Where judgement is used", t: "**Materiality** and **audit risk**; the nature, timing and extent of **procedures**; whether evidence is **sufficient and appropriate**; evaluating management's **estimates** and policies; drawing **conclusions**." },
        { h: "Judgement must be supported", t: "Judgement is exercised by someone suitably **trained and experienced**, rests on the **facts**, and is **documented**. It is never an excuse for a decision the evidence does not support." },
        { h: "Through the whole audit", t: "Both shape **planning** (the team's discussion of how fraud could occur), **fieldwork** (challenging explanations, corroborating them) and **completion** (evaluating misstatements and the opinion)." }
      ],
      visual: {
        kind: "compare", title: "Scepticism and judgement side by side",
        cols: ["Professional scepticism", "Professional judgement"],
        rows: [
          { h: "What it is", cells: ["A questioning attitude", "Informed decisions on what to do"] },
          { h: "Built on", cells: ["Alertness and critical assessment", "Training, knowledge and experience"] },
          { h: "Planning", cells: ["Discuss how fraud could occur", "Set materiality and assess risk"] },
          { h: "Fieldwork", cells: ["Corroborate explanations; question documents", "Choose procedures and sample sizes"] },
          { h: "Completion", cells: ["Challenge management's estimates", "Is the evidence enough? Which opinion?"] }
        ]
      },
      terms: [
        { t: "Professional scepticism", d: "An attitude that includes a questioning mind, alertness to signs of possible misstatement, and a critical assessment of audit evidence." },
        { t: "Professional judgement", d: "Applying relevant training, knowledge and experience, within the standards, to decide on the appropriate course of action." },
        { t: "Corroborate", d: "To support an explanation or a piece of evidence with other, independent evidence." },
        { t: "Contradictory evidence", d: "Evidence that does not agree with other evidence or with management's explanations." }
      ],
      example: {
        scenario: "At the audit of Fenstock Garden Co, the gross margin has risen from 31% to 38%. The finance director, who has always been helpful, says it is 'just better buying'. Industry reports show suppliers' prices rose during the year.",
        steps: [
          "Scepticism: the explanation conflicts with outside evidence that costs rose.",
          "Past helpfulness does not reduce the need to question it.",
          "Corroborate: compare purchase prices on invoices with last year, test cut-off and inventory valuation, and look for omitted costs.",
          "Judgement: decide how much further testing is needed, and whether the margin points to a material misstatement."
        ],
        answer: "The team should not accept 'better buying' without evidence; it should test purchases, cut-off and inventory to explain the margin."
      },
      traps: [
        { wrong: "Scepticism means assuming management is lying.", right: "It means neither assuming dishonesty nor unquestioned honesty." },
        { wrong: "A trusted client needs less scepticism.", right: "Past honesty does not reduce the need for scepticism." },
        { wrong: "Judgement can justify any decision.", right: "It must rest on the facts and be documented." },
        { wrong: "Scepticism matters only when fraud is found.", right: "It applies throughout planning, fieldwork and completion." }
      ],
      check: {
        q: "Being alert to evidence that conflicts with other evidence is an example of:",
        options: ["professional scepticism", "materiality", "sampling"],
        answer: 0,
        why: "Professional scepticism includes being alert to contradictory evidence and assessing evidence critically."
      }
    }
  },
  questions: [
    // b2a: the overall objectives and compliance with the ISAs
    {
      id: "b2a-01", o: "b2a", type: "mc", marks: 2, diff: 1,
      stem: "Under ISA 200, the auditor's overall objective is to obtain reasonable assurance about whether the financial statements as a whole are free from ________, whether due to fraud or error.\nWhich words correctly complete this sentence?",
      options: ["any misstatement", "material misstatement", "breaches of law", "weak internal controls"],
      answer: 1,
      wrong: { 0: "The audit is planned around material misstatement, not every misstatement.", 2: "Compliance with law is considered, but it is not the overall objective.", 3: "Controls are assessed as part of the audit, not as its objective." },
      why: "The first overall objective is reasonable assurance that the statements as a whole are free from material misstatement, from fraud or error, so the auditor can express an opinion.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-02", o: "b2a", type: "mc", marks: 2, diff: 1,
      stem: "As well as forming an opinion, what is the auditor's second overall objective under ISA 200?",
      options: [
        "To prepare the financial statements for management",
        "To detect every fraud in the entity",
        "To advise management on how to grow the business",
        "To report and communicate as the ISAs require"
      ],
      answer: 3,
      wrong: { 0: "Management prepares the statements.", 1: "No audit can detect every fraud.", 2: "Business advice is not an audit objective." },
      why: "ISA 200's second objective is to report on the financial statements, and communicate as the ISAs require, in line with the auditor's findings.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-03", o: "b2a", type: "mc", marks: 2, diff: 1,
      stem: "Reasonable assurance, as used in the ISAs, means ________.\nWhich words correctly complete this sentence?",
      options: [
        "a high, but not absolute, level of assurance",
        "complete certainty that the figures are right",
        "a moderate level, as in a review",
        "assurance only on the cash figures"
      ],
      answer: 0,
      wrong: { 1: "Absolute assurance is not possible because of the inherent limitations of an audit.", 2: "A moderate level is limited assurance, as in a review.", 3: "The opinion covers the statements as a whole." },
      why: "Reasonable assurance is a high but not absolute level of assurance; testing samples, judgement and persuasive rather than conclusive evidence prevent certainty.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-04", o: "b2a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about compliance with the ISAs are correct?",
      options: [
        "The auditor may choose which ISAs to follow",
        "The auditor must comply with every ISA relevant to the audit",
        "ISAs apply only to the audits of listed companies",
        "Following the ISAs guarantees that any fraud is found",
        "The auditor may not claim compliance unless all relevant ISAs were met"
      ],
      answer: [1, 4],
      wrong: { 0: "Every relevant ISA must be followed.", 2: "ISAs apply to audits of all entities, adapted to their size.", 3: "Even a properly performed audit may not find a carefully concealed fraud." },
      why: "ISA 200 requires compliance with all ISAs relevant to the audit, and the auditor may not state that the audit followed the ISAs unless it met the requirements of every relevant one.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-05", o: "b2a", type: "mc", marks: 2, diff: 2,
      stem: "How should the auditor use the objective stated in each ISA?",
      options: [
        "To decide the audit fee",
        "To replace the ISA's requirements",
        "To agree the scope with management",
        "To judge if more work is needed"
      ],
      answer: 3,
      wrong: { 0: "The objectives do not set fees.", 1: "Objectives sit alongside the requirements; they do not replace them.", 2: "The auditor decides the procedures needed; management does not agree the scope of testing." },
      why: "The auditor uses each ISA's objective to plan and perform the audit and to judge whether procedures beyond those required are needed to achieve it.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-06", o: "b2a", type: "mc", marks: 2, diff: 2,
      stem: "Hathermoor Grain Co has no internal audit function. Does its auditor have to apply the ISA on using the work of internal auditors?",
      options: [
        "No, as that ISA is not relevant",
        "Yes, every ISA must be applied to every audit",
        "Yes, but only its documentation requirements",
        "No, because small audits are exempt from the ISAs"
      ],
      answer: 0,
      wrong: { 1: "Only relevant ISAs must be applied; an ISA is not relevant when its circumstances do not exist.", 2: "If the ISA is not relevant, none of its requirements apply.", 3: "There is no general exemption from the ISAs for small audits." },
      why: "An ISA is relevant when it is in effect and the circumstances it addresses exist. With no internal audit function, the ISA on using internal auditors' work is not relevant.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-07", o: "b2a", type: "mc", marks: 2, diff: 3,
      stem: "In exceptional circumstances, an auditor judges that a relevant ISA requirement would not achieve its aim. What does ISA 200 allow?",
      options: [
        "Ignoring the requirement without recording why",
        "Asking management to approve skipping it",
        "Alternative procedures that achieve its aim",
        "Stating in the report that the requirement was not met"
      ],
      answer: 2,
      wrong: { 0: "Any departure must be documented, with the reasons.", 1: "Management cannot approve departures from the ISAs.", 3: "The departure is handled by alternative procedures, not by reporting a failure." },
      why: "In exceptional cases the auditor may depart from a relevant requirement by performing alternative procedures to achieve its aim, and must document the reasons and how the aim was met.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-08", o: "b2a", type: "mc", marks: 2, diff: 2,
      stem: "The auditor cannot obtain reasonable assurance, and a qualified opinion would not be enough. What does ISA 200 require?",
      options: [
        "Issue an unmodified opinion with a note",
        "Disclaim an opinion, or withdraw where the law allows",
        "Ask management to accept responsibility for the figures instead",
        "Extend the deadline until the problem goes away"
      ],
      answer: 1,
      wrong: { 0: "An unmodified opinion needs reasonable assurance.", 2: "Management's acceptance cannot replace the auditor's evidence.", 3: "Delay does not change the fact that the objective cannot be achieved." },
      why: "If reasonable assurance cannot be obtained and a qualified opinion is not enough, the auditor disclaims an opinion or withdraws from the engagement where law or regulation allows.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-09", o: "b2a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the auditor's overall objectives true or false?",
      rows: [
        "The auditor gives absolute assurance on the statements",
        "The opinion is on the statements as a whole",
        "The objective covers misstatement from fraud as well as error",
        "The auditor need not follow ethical requirements if the ISAs are met"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Assurance is reasonable, not absolute, and the opinion covers the statements as a whole, including misstatement from fraud or error. ISA 200 also requires compliance with relevant ethical requirements.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-10", o: "b2a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct?\n(1) Reasonable assurance is a high level of assurance.\n(2) An unmodified opinion states that the statements are free from all misstatement.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: the opinion is about material misstatement, in all material respects.", 2: "Statement 2 is false, so both cannot be correct.", 3: "Statement 1 is correct: reasonable assurance is high, though not absolute." },
      why: "Reasonable assurance is high but not absolute. An unmodified opinion says the statements are prepared in all material respects in line with the framework, not that every figure is exact.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-11", o: "b2a", type: "mc", marks: 2, diff: 1,
      stem: "Why must audits be carried out in line with the ISAs?",
      options: [
        "So users can rely on a common standard",
        "So that auditors can charge higher fees",
        "So that management need not keep records",
        "So that every audit uses the same sample sizes"
      ],
      answer: 0,
      wrong: { 1: "The ISAs are about quality, not fees.", 2: "Management's duties are unchanged by the ISAs.", 3: "Sample sizes depend on judgement and risk, not a fixed rule." },
      why: "Applying the ISAs gives audits a consistent, recognised level of quality, so users can rely on the opinion whoever the auditor is.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-12", o: "b2a", type: "mc", marks: 2, diff: 1,
      stem: "The audit opinion states whether the financial statements are prepared, ________, in accordance with the applicable financial reporting framework.\nWhich words correctly complete this sentence?",
      options: ["to the nearest dollar", "with no errors of any kind", "in all material respects", "as management intended"],
      answer: 2,
      wrong: { 0: "The opinion is not about exact precision.", 1: "The opinion allows for immaterial errors.", 3: "Management's intentions are not the test of the opinion." },
      why: "The opinion is given on whether the statements are prepared in all material respects in line with the framework, reflecting reasonable assurance and materiality.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-13", o: "b2a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT one of the auditor's overall objectives under ISA 200?",
      options: [
        "Obtaining reasonable assurance on the statements",
        "Reporting on the financial statements",
        "Communicating as the ISAs require",
        "Preparing the financial statements"
      ],
      answer: 3,
      wrong: { 0: "This is the first overall objective.", 1: "Reporting is part of the second objective.", 2: "Communicating as the ISAs require is part of the second objective." },
      why: "Preparing the statements is management's responsibility. The auditor's objectives are to obtain reasonable assurance and to report and communicate on the statements.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-14", o: "b2a", type: "mc", marks: 2, diff: 2,
      stem: "The directors of Corvane Leather Co say that, because the company is audited, the auditor is responsible for any errors in its financial statements. Which response is correct?",
      options: [
        "The auditor and directors share responsibility equally",
        "The directors remain responsible for the statements",
        "The auditor is responsible once it signs the report",
        "No one is responsible for errors below materiality"
      ],
      answer: 1,
      wrong: { 0: "Responsibility for the statements is not shared: it is management's.", 2: "Signing the report gives an opinion; it does not transfer responsibility.", 3: "Management is responsible for the statements, including small errors." },
      why: "The audit does not relieve management or those charged with governance of their responsibility to prepare the statements; the auditor is responsible only for the opinion.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2a-15", o: "b2a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following explain why an audit cannot give absolute assurance?",
      options: [
        "Most audit evidence persuades rather than proves",
        "Auditors are never independent of their clients",
        "Auditors test samples rather than every transaction",
        "The ISAs forbid testing every item",
        "The audit fee is always fixed in advance"
      ],
      answer: [0, 2],
      wrong: { 1: "Auditors are required to be independent.", 3: "The ISAs do not forbid testing every item; it is usually just impractical.", 4: "How the fee is set is not a reason for the limitation." },
      why: "Inherent limitations, such as testing samples, using judgement and relying on evidence that is persuasive rather than conclusive, mean assurance is reasonable rather than absolute.",
      rev: ['solve', 'fact']
    },
    // b2b: professional scepticism and professional judgement
    {
      id: "b2b-01", o: "b2b", type: "mc", marks: 2, diff: 1,
      stem: "Professional scepticism is an attitude that includes a questioning mind, being alert to conditions that may indicate misstatement, and ________.\nWhich words correctly complete this sentence?",
      options: [
        "assuming management is dishonest",
        "testing every transaction",
        "accepting management's explanations as given",
        "a critical assessment of audit evidence"
      ],
      answer: 3,
      wrong: { 0: "Scepticism does not assume dishonesty.", 1: "Scepticism is an attitude, not a decision to test everything.", 2: "Accepting explanations without question is the opposite of scepticism." },
      why: "Professional scepticism combines a questioning mind, alertness to signs of possible misstatement from error or fraud, and a critical assessment of evidence.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-02", o: "b2b", type: "mc", marks: 2, diff: 1,
      stem: "Applying relevant training, knowledge and experience, within the standards, to make informed decisions about the course of action to take is called professional ________.\nWhich word correctly completes this sentence?",
      options: ["scepticism", "competence", "judgement", "behaviour"],
      answer: 2,
      wrong: { 0: "Scepticism is a questioning attitude, not the making of decisions.", 1: "Competence is having the skill; judgement is applying it to decisions.", 3: "Professional behaviour is an ethical principle about conduct." },
      why: "Professional judgement is applying relevant training, knowledge and experience, in the context of auditing, accounting and ethical standards, to decide on courses of action.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-03", o: "b2b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following show professional scepticism?",
      options: [
        "Assuming the finance director is hiding something",
        "Being alert to evidence that contradicts other evidence",
        "Accepting explanations because management was honest last year",
        "Questioning the reliability of a document that looks altered",
        "Relying on photocopies without asking for originals when doubts arise"
      ],
      answer: [1, 3],
      wrong: { 0: "Scepticism does not start from an assumption of dishonesty.", 2: "Past honesty does not reduce the need for scepticism.", 4: "When doubts arise, scepticism calls for better evidence, such as originals." },
      why: "Scepticism means being alert to contradictory evidence and questioning the reliability of documents and responses, while assuming neither dishonesty nor unquestioned honesty.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-04", o: "b2b", type: "mc", marks: 2, diff: 2,
      stem: "At the audit of Larchmont Kilns Co, the sales director says no customer has complained about faulty kilns this year. The board minutes, however, record a discussion of several warranty claims. What does professional scepticism require?",
      options: [
        "Accept the sales director's answer, as he is closest to the customers",
        "Rely on the board minutes and disregard the sales director's answer",
        "Investigate the inconsistency and consider its effect on other evidence",
        "Note both in the file without taking any further action"
      ],
      answer: 2,
      wrong: { 0: "An answer that conflicts with other evidence cannot simply be accepted.", 1: "The conflict must be resolved: it may also cast doubt on the director's other answers.", 3: "Recording a contradiction without following it up is not a critical assessment of evidence." },
      why: "Scepticism includes alertness to evidence that contradicts other evidence and doubts about the reliability of answers to enquiries. The auditor resolves the inconsistency, for example by reviewing the claims, and considers what it means for other evidence.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-05", o: "b2b", type: "mc", marks: 2, diff: 2,
      stem: "During the audit of Wexquill Rugs Co, the team is shown a scanned copy of a large sales contract. The date appears to have been changed, and the original is 'at the solicitor's'. What should the team do?",
      options: [
        "Accept the scan, as the client says the original document exists",
        "Seek the original or confirm the terms with the customer",
        "Record the contract as unaudited and move on",
        "Ask the finance director to sign the scan"
      ],
      answer: 1,
      wrong: { 0: "Signs of alteration call the scan's reliability into question.", 2: "A material contract cannot simply be left untested.", 3: "A signature from management does not prove the document is genuine." },
      why: "Records may be accepted as genuine unless there is reason to doubt them. Signs of alteration require the auditor to investigate further, for example by inspecting the original or confirming with the customer.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-06", o: "b2b", type: "match", marks: 2, diff: 2,
      stem: "Is each of the following mainly an example of professional scepticism or of professional judgement?",
      rows: [
        "Deciding the level of materiality",
        "Questioning why a key document is only available as a copy",
        "Deciding how large a sample to test",
        "Being alert to signs that management may override controls"
      ],
      cols: ["Professional scepticism", "Professional judgement"],
      answer: [1, 0, 1, 0],
      why: "Setting materiality and sample sizes are decisions that need judgement. Questioning a copy and staying alert to management override are a questioning, alert attitude: scepticism.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-07", o: "b2b", type: "mc", marks: 2, diff: 2,
      stem: "Which statement about professional judgement is correct?",
      options: [
        "It can justify any decision the partner prefers",
        "It needs no record, as it is the auditor's opinion",
        "It may be used by anyone on the team, trained or not",
        "It must rest on the facts and be documented"
      ],
      answer: 3,
      wrong: { 0: "Judgement is never a justification for decisions the facts do not support.", 1: "Significant judgements must be documented.", 2: "Judgement must be exercised by people with suitable training and experience." },
      why: "Professional judgement is exercised by suitably trained and experienced people, based on the facts and circumstances, and documented. It cannot justify unsupported decisions.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-08", o: "b2b", type: "mc", marks: 2, diff: 2,
      stem: "At Ferrowby Plastics Co the gross margin rose from 29% to 36%. The finance director says it is 'better buying', but industry data show supplier prices rose. What should the auditor do?",
      options: [
        "Accept the explanation, as the finance director knows the business",
        "Seek evidence to corroborate it, such as purchase invoices",
        "Record the explanation and close the matter",
        "Ask the finance director to confirm it in writing only"
      ],
      answer: 1,
      wrong: { 0: "An explanation that conflicts with outside evidence must be tested.", 2: "Recording an untested explanation is not enough.", 3: "A written statement from management is not corroboration." },
      why: "Scepticism means critically assessing explanations, especially when they conflict with other evidence. The auditor corroborates by testing purchase prices, cut-off and inventory valuation.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-09", o: "b2b", type: "mc", marks: 2, diff: 1,
      stem: "Professional scepticism means that the auditor ________.\nWhich words correctly complete this sentence?",
      options: [
        "assumes that management is dishonest",
        "assumes that management is always honest",
        "assumes neither dishonesty nor unquestioned honesty",
        "relies only on evidence from sources outside the entity"
      ],
      answer: 2,
      wrong: { 0: "Scepticism does not start from an assumption of dishonesty.", 1: "Scepticism does not take honesty for granted.", 3: "Internal evidence can be used; scepticism is about assessing it critically." },
      why: "The sceptical auditor keeps an open, questioning mind: neither assuming management is dishonest nor assuming it is unquestionably honest.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-10", o: "b2b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following call most for professional judgement?",
      options: [
        "Evaluating management's accounting estimates",
        "Adding up the trial balance",
        "Copying the client's list of balances",
        "Deciding whether the evidence is sufficient and appropriate",
        "Recording the date of a meeting"
      ],
      answer: [0, 3],
      wrong: { 1: "Casting a trial balance is a mechanical check.", 2: "Copying a list needs no judgement.", 4: "Recording a date is a clerical task." },
      why: "Judgement is central to evaluating estimates and policies and deciding whether evidence is sufficient and appropriate, as well as to materiality, risk and the procedures chosen.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-11", o: "b2b", type: "mc", marks: 2, diff: 2,
      stem: "Which statement about the documents an auditor examines is correct?",
      options: [
        "They may be taken as genuine unless doubts arise",
        "Every document must be checked by a forensic expert",
        "Copies are always as reliable as originals",
        "Documents from the client can never be used as evidence"
      ],
      answer: 0,
      wrong: { 1: "Auditors are not expected to authenticate every document.", 2: "Copies can be altered more easily and are generally less reliable.", 3: "Client documents are a normal source of evidence, assessed critically." },
      why: "An audit rarely involves authenticating documents. The auditor may accept records as genuine unless conditions suggest they may not be, in which case it investigates further.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-12", o: "b2b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct?\n(1) Professional scepticism reduces the risk of overlooking unusual circumstances.\n(2) Professional scepticism reduces the risk of using faulty assumptions when choosing procedures.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: scepticism challenges the assumptions behind the plan.", 1: "Statement 1 is also correct: an alert auditor notices unusual matters.", 3: "Both statements describe benefits of scepticism." },
      why: "Scepticism helps the auditor notice unusual circumstances, avoid over-generalising from limited observations, and avoid faulty assumptions in deciding the nature, timing and extent of procedures.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-13", o: "b2b", type: "mc", marks: 2, diff: 2,
      stem: "At the planning meeting for the audit of Brindlecote Toys Co, how does the team best apply professional scepticism?",
      options: [
        "Discuss openly how fraud could misstate the figures",
        "Agree to rely on management's explanations to save time",
        "Leave fraud to be considered only if it is found",
        "Decide that fraud is unlikely because the client is small"
      ],
      answer: 0,
      wrong: { 1: "Relying on explanations to save time abandons scepticism.", 2: "Fraud risk is considered from the start, not only once found.", 3: "Size does not rule out fraud; the team must keep an open mind." },
      why: "The team discussion at planning considers how and where the statements could be misstated by fraud, and the team sets aside any belief that management is honest when doing so.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-14", o: "b2b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following shows a LACK of professional scepticism?",
      options: [
        "Asking for an original document when a copy looks altered",
        "Using a valuer's report without checking her competence",
        "Following up a reply to a confirmation that disagrees with the records",
        "Comparing a management explanation with industry data"
      ],
      answer: 1,
      wrong: { 0: "Asking for the original is a sceptical response to doubt.", 2: "Following up a disagreement is sceptical.", 3: "Testing an explanation against outside data is sceptical." },
      why: "Using an expert's work without considering their competence, capabilities and objectivity accepts evidence uncritically, a failure of professional scepticism.",
      rev: ['solve', 'fact']
    },
    {
      id: "b2b-15", o: "b2b", type: "match", marks: 2, diff: 3,
      stem: "Are the following statements about scepticism and judgement true or false?",
      rows: [
        "Scepticism applies through planning, fieldwork and completion",
        "Judgement is needed to decide the nature, timing and extent of procedures",
        "Scepticism is needed only where fraud is suspected",
        "A judgement unsupported by the facts is acceptable if documented"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Scepticism and judgement run through the whole audit, including the choice of procedures. Scepticism is needed whether or not fraud is suspected, and documentation cannot rescue a judgement the facts do not support.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-b2-01", area: "b", o: ["b2a", "b2b"],
      scenario: "Yusra Pendleford is the audit senior on Marchetti Optics Co, an audit client for eight years whose finance director, Lionel Abernethy, has always been helpful. This year she notes the following. (1) Revenue rose by 25%, mostly in the last month of the year; Lionel says a new customer placed large orders. (2) The only evidence of the new customer's contract is a scanned copy; Lionel says the original is with the customer. (3) Several large journals were posted by Lionel himself on the last day of the year, with no supporting documents. (4) The audit manager, Toby Wrexley, has set materiality and plans larger sample sizes for revenue. (5) Another junior suggests the team 'take Lionel's word, as he has never let us down'.",
      items: [
        {
          id: "mtq-b2-01-1", type: "mc", marks: 2, diff: 2,
          stem: "How should Yusra respond to the scanned copy of the new customer's contract?",
          options: [
            "Accept it, as the client says the original exists",
            "Confirm the contract's terms directly with the customer",
            "Ask Lionel to sign the scanned copy to confirm it is genuine",
            "Treat it as reliable because it is in writing"
          ],
          answer: 1,
          wrong: { 0: "A copy, for a material and unusual contract, needs corroboration.", 2: "Management's signature does not prove the document is genuine.", 3: "Written form alone does not make a copy reliable." },
          why: "A copy is less reliable than the original, and a large late contract is unusual. Confirming the terms with the customer gives independent evidence, as scepticism requires.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b2-01-2", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO actions on the year-end journals best show professional scepticism?",
          options: [
            "Ignore them, as Lionel is the most senior accountant",
            "Ask for and inspect support for each large journal",
            "Accept them if Lionel explains them verbally",
            "Consider whether they could reflect management override of controls",
            "Test only journals posted by junior staff"
          ],
          answer: [1, 3],
          wrong: { 0: "Seniority increases, not reduces, the risk of override.", 2: "An unsupported verbal explanation is not enough for large unusual journals.", 4: "Journals by senior staff carry more risk of override, not less." },
          why: "Large journals posted by a senior manager at the year end without support are a classic sign of possible management override. The auditor obtains support and considers the fraud risk.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b2-01-3", type: "match", marks: 2, diff: 2,
          stem: "Is each of the following mainly an exercise of professional scepticism or of professional judgement?",
          rows: [
            "Toby setting materiality for the audit",
            "Yusra questioning why revenue rose mostly in the last month",
            "Toby deciding to enlarge the revenue samples",
            "Yusra doubting a copy offered in place of an original"
          ],
          cols: ["Professional scepticism", "Professional judgement"],
          answer: [1, 0, 1, 0],
          why: "Setting materiality and sample sizes are decisions requiring judgement. Questioning a late surge in revenue and doubting a copy are the questioning, alert attitude of scepticism.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b2-01-4", type: "mc", marks: 2, diff: 1,
          stem: "What is wrong with the junior's suggestion to take Lionel's word?",
          options: [
            "Nothing: eight years of honesty justify it",
            "Past honesty does not reduce the need for scepticism",
            "The team should instead assume that Lionel is dishonest",
            "Only the partner may accept a client's word"
          ],
          answer: 1,
          wrong: { 0: "The ISAs say past honesty does not relieve the need for scepticism.", 2: "Scepticism does not mean assuming dishonesty.", 3: "Rank does not make an unsupported explanation acceptable." },
          why: "A belief that management is honest does not relieve the auditor of the need to keep a sceptical mind or allow less persuasive evidence to be accepted.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b2-01-5", type: "mc", marks: 2, diff: 2,
          stem: "What is the auditor of Marchetti Optics ultimately aiming to obtain?",
          options: [
            "Certainty that every figure is correct",
            "Confirmation that no fraud has occurred",
            "Management's agreement with all of the audit findings",
            "Reasonable assurance on the statements"
          ],
          answer: 3,
          wrong: { 0: "Absolute certainty is not possible in an audit.", 1: "An audit cannot confirm that no fraud occurred.", 2: "Management's agreement is not the aim of the audit." },
          why: "ISA 200's objective is reasonable assurance that the statements as a whole are free from material misstatement, whether from fraud or error, to support the opinion.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
