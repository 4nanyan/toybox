// ACCA AA part E4: Final review and uncorrected misstatements. Original content (see acca/tools/FORMAT.md).
(window.ACCA_AA_DATA = window.ACCA_AA_DATA || {}).e4 = {
  lessons: {
    e4a: {
      cap: "Why a final review",
      tldr: "Before signing, the auditor stands back to check the evidence is enough and the statements make sense as a whole.",
      icon: "search",
      points: [
        { h: "Standing back", t: "Fieldwork tests balances one by one. The **overall review** looks at the financial statements **as a whole**, to see whether they fit together and match what the auditor knows of the business." },
        { h: "Enough evidence?", t: "The auditor must conclude whether **sufficient appropriate evidence** has been obtained to reduce audit risk to an acceptably low level, before forming an opinion." },
        { h: "Risks may have changed", t: "Evidence gathered during the audit may show the **risk assessment** was wrong. If so, the auditor revises it and performs **more procedures** before signing." },
        { h: "Final analytical review", t: "ISA 520 requires **analytical procedures near the end** of the audit, to help the auditor decide whether the statements are consistent with its understanding of the entity." },
        { h: "Quality of the work", t: "Reviews of the working papers by **more senior staff** check that the work was done properly, conclusions are supported and the documentation is complete." },
        { h: "Not enough evidence", t: "If evidence is still not enough, the auditor tries to get more. If it **cannot**, it must **modify** the opinion: qualified or disclaimer." },
        { h: "The partner's sign-off", t: "The **engagement partner** must be satisfied, through review, that the evidence supports the conclusions and the report before **dating** it." }
      ],
      visual: {
        kind: "flow", title: "Why the overall review matters",
        steps: [
          { h: "Fieldwork done", t: "Each area tested on its own" },
          { h: "Stand back", t: "Do the statements fit together and fit the business?" },
          { h: "Gaps found?", t: "Revise risks, do more work" },
          { h: "Enough evidence", t: "Risk reduced to an acceptably low level" },
          { h: "Opinion", t: "Partner satisfied, report dated" }
        ]
      },
      terms: [
        { t: "Overall review", d: "The auditor's review at the end of the audit of the financial statements as a whole and of the evidence obtained." },
        { t: "Sufficient appropriate evidence", d: "Evidence that is enough in quantity (sufficient) and relevant and reliable in quality (appropriate) to support the opinion." },
        { t: "Audit risk", d: "The risk that the auditor gives an inappropriate opinion when the financial statements are materially misstated." }
      ],
      example: {
        scenario: "At the final review of Alderbank Co, revenue is up 4% but trade receivables are up 45%, and nobody has explained why. The receivables work was done on a sample before the year end.",
        steps: [
          "The overall review compares the figures with what the auditor knows of the business.",
          "Receivables growing far faster than revenue does not fit: it may point to overstated sales or bad debts.",
          "The original risk assessment did not flag this, so the auditor revises it.",
          "More procedures follow, such as testing cash received after the year end and sales cut-off."
        ],
        answer: "The final review has found a gap; the auditor must obtain more evidence on receivables before signing."
      },
      traps: [
        { wrong: "If each area is tested, no overall review is needed.", right: "Statements can be misleading as a whole even when each area looks fine." },
        { wrong: "The final review just checks spelling and totals.", right: "It tests whether the evidence is enough and the statements make sense." },
        { wrong: "Gaps found at the end are noted for next year.", right: "They must be resolved, or the opinion modified, before signing." }
      ],
      check: {
        q: "What is the main aim of the overall review at the end of an audit?",
        options: ["To plan next year's audit", "To check there is enough evidence for the opinion", "To agree the audit fee"],
        answer: 1,
        why: "The overall review confirms that sufficient appropriate evidence supports the opinion and that the statements make sense as a whole."
      }
    },
    e4b: {
      cap: "Final review steps",
      tldr: "The final review covers analytics, disclosures, policies, other information, later events, going concern, misstatements and file reviews.",
      icon: "layers",
      points: [
        { h: "Final analytical review", t: "Compare the final figures and **ratios** with last year, budgets and the auditor's expectations; investigate **unexpected** changes." },
        { h: "Disclosures and law", t: "Check that the statements comply with the **framework** and **law**, often with a **disclosure checklist**, and that disclosures are adequate." },
        { h: "Accounting policies", t: "Check that **accounting policies** are appropriate, consistently applied and properly disclosed, and that **estimates** are reasonable." },
        { h: "Other information", t: "Read the **other information** in the annual report, such as the chair's statement, for **material inconsistencies** with the statements or the auditor's knowledge (ISA 720)." },
        { h: "Later events and going concern", t: "Bring the **subsequent events** review up to the report date and finish the **going concern** assessment." },
        { h: "Misstatements and letter", t: "Evaluate **uncorrected misstatements** and obtain the **written representations**." },
        { h: "Reviewing the file", t: "Seniors, the **manager** and the **engagement partner** review the working papers; for listed clients an **engagement quality review** by someone independent of the team is done before the report is dated." },
        { h: "Agree to the records", t: "Check the final statements **agree** to the trial balance and the audited figures, and that agreed adjustments have been made." }
      ],
      visual: {
        kind: "flow", title: "The final review",
        steps: [
          { h: "Analytics", t: "Final ratios and trends against expectations" },
          { h: "Statements", t: "Framework, law, policies, disclosures" },
          { h: "Around them", t: "Other information, later events, going concern" },
          { h: "Misstatements", t: "Evaluate uncorrected ones; get representations" },
          { h: "File review", t: "Manager, partner and quality reviewer" }
        ]
      },
      terms: [
        { t: "Disclosure checklist", d: "A list of the disclosures a framework and law require, used to check that the statements include them all." },
        { t: "Other information", d: "Financial and non-financial information in the annual report, other than the financial statements and the auditor's report." },
        { t: "Engagement quality review", d: "An objective evaluation of the team's significant judgements by a reviewer outside the team, completed before the report is dated." }
      ],
      example: {
        scenario: "The chair's statement in Thornaby Co's annual report says 'revenue grew by 15%'. The audited statements show revenue growth of 5%.",
        steps: [
          "Rule: the auditor reads the other information for material inconsistencies with the statements.",
          "15% against 5% is a material inconsistency.",
          "The auditor asks management to correct the chair's statement.",
          "If it is not corrected, the auditor describes the uncorrected misstatement in the Other Information section of the report; the opinion on the statements is not modified."
        ],
        answer: "The chair's statement must be corrected, or the auditor's report will describe the inconsistency."
      },
      traps: [
        { wrong: "The auditor audits the chair's statement.", right: "The auditor reads it for inconsistencies; it is not audited." },
        { wrong: "The partner's review can be skipped on a small audit.", right: "The partner must be satisfied, through review, before dating the report." },
        { wrong: "The engagement quality review can follow the report.", right: "It must be completed before the report is dated." }
      ],
      check: {
        q: "Why does the auditor use a disclosure checklist at the final review?",
        options: ["To test internal controls", "To check required disclosures are all included", "To calculate materiality"],
        answer: 1,
        why: "A disclosure checklist helps confirm that the statements contain every disclosure the framework and law require."
      }
    },
    e4c: {
      cap: "Why errors left matter",
      tldr: "Misstatements management will not correct may, alone or together, make the statements materially wrong, so the auditor must weigh them.",
      icon: "warning",
      points: [
        { h: "What a misstatement is", t: "A **misstatement** is a difference between an item as reported and as the framework requires: in **amount**, **classification**, **presentation** or **disclosure**." },
        { h: "Three kinds", t: "**Factual**: no doubt about it. **Judgemental**: the auditor thinks management's estimate or policy unreasonable. **Projected**: the auditor's best estimate of errors in a population, from a sample." },
        { h: "Collect, ask, evaluate", t: "The auditor **accumulates** all misstatements except **clearly trivial** ones and asks management to **correct** them. If it will not, the auditor asks **why** and evaluates whether they are **material**, alone or together." },
        { h: "No offsetting", t: "An **individually material** misstatement is not cancelled by others going the other way: revenue overstated by a material amount stays misstated even if profit is right. The **written representation** has a summary of uncorrected misstatements **attached**." },
        { h: "They add up", t: "Small misstatements can **sum** to a material amount, so their **aggregate** effect matters, including uncorrected ones from **prior periods**." },
        { h: "Signs of more", t: "Misstatements may show **more are undetected**, for example a control failure. If the total nears materiality, the auditor may need **more work**." },
        { h: "Nature counts", t: "Some are material because of their **nature** even if small: they turn a profit into a loss, breach a **covenant**, affect **directors' pay** or suggest **fraud**." },
        { h: "Telling those in charge", t: "The auditor tells **those charged with governance** about uncorrected misstatements and their effect on the opinion, and asks them to correct them." }
      ],
      visual: {
        kind: "compare", title: "Kinds of misstatement",
        cols: ["Kind", "Example"],
        rows: [
          { h: "Factual", cells: ["No doubt", "Invoice posted twice"] },
          { h: "Judgemental", cells: ["Estimate or policy unreasonable", "Too small a warranty provision"] },
          { h: "Projected", cells: ["Estimated from a sample", "Sample error spread over the population"] }
        ]
      },
      terms: [
        { t: "Misstatement", d: "A difference between an item as reported and as the framework requires, in amount, classification, presentation or disclosure." },
        { t: "Clearly trivial", d: "So small, alone or together, that a misstatement is clearly of no consequence and need not be accumulated." },
        { t: "Projected misstatement", d: "The auditor's best estimate of the misstatement in a population, worked out from the errors found in a sample." }
      ],
      example: {
        scenario: "The auditor of Kirkbride Co found: a $40,000 sales invoice recorded twice; an allowance for receivables $60,000 lower than the auditor's estimate; and $15,000 of errors in a 10% sample of expense claims. Management refuses to correct any of them.",
        steps: [
          "The duplicated invoice is a factual misstatement of $40,000.",
          "The allowance gap is a judgemental misstatement of $60,000.",
          "The sample errors projected over the population give about $150,000 (15,000 ÷ 10%).",
          "The total, about $250,000, is compared with materiality, and the nature of each is considered."
        ],
        answer: "Together the misstatements may be material even though each alone looks small; the auditor must evaluate the aggregate."
      },
      traps: [
        { wrong: "Each misstatement is judged on its own.", right: "They are judged alone and in aggregate." },
        { wrong: "A small misstatement can never be material.", right: "Its nature, such as fraud or a covenant breach, can make it material." },
        { wrong: "Only factual misstatements count.", right: "Judgemental and projected misstatements are evaluated too." },
        { wrong: "A material overstatement is acceptable if other errors reduce profit by a similar amount.", right: "An individually material misstatement cannot be offset: it must be corrected, or the opinion is modified." }
      ],
      check: {
        q: "A misstatement the auditor estimates from errors found in a sample is a:",
        options: ["factual misstatement", "projected misstatement", "judgemental misstatement"],
        answer: 1,
        why: "A projected misstatement is the auditor's best estimate of the errors in a population, worked out from a sample."
      }
    },
    e4d: {
      cap: "Weighing what is left",
      tldr: "Compare uncorrected misstatements, one by one and in total, with materiality and their nature, then decide whether the opinion must change.",
      icon: "scale",
      points: [
        { h: "Reassess materiality", t: "Before evaluating, the auditor **reassesses materiality** using the **actual** final figures, since planning used estimates." },
        { h: "Size against benchmarks", t: "Compare each misstatement and the total with **materiality**. Common guides: **5%-10% of profit before tax**, **1%-2% of total assets**, **0.5%-1% of revenue**." },
        { h: "Judge the nature", t: "Ask whether it changes a **trend**, turns profit into **loss**, breaches a **covenant**, affects **directors' pay** or disclosures, or comes from **fraud**." },
        { h: "Work out the effect", t: "For each item find the effect on **profit** and on **assets**, then **add** them: an overstated asset usually overstates profit too." },
        { h: "Not material", t: "If uncorrected misstatements are **not material**, alone or together, the opinion is **unmodified**; they are still reported to those charged with governance." },
        { h: "Material, not pervasive", t: "If they are **material** but confined to particular items, the opinion is **qualified** ('except for')." },
        { h: "Material and pervasive", t: "If they are material and **pervasive**, affecting the statements as a whole, the opinion is **adverse**." },
        { h: "Writing it up", t: "In the exam: calculate the % of PBT and assets, say whether material, describe the evidence needed, then the effect on the report if **not corrected**." }
      ],
      visual: {
        kind: "compare", title: "From misstatement to opinion",
        cols: ["Uncorrected misstatements", "Opinion"],
        rows: [
          { h: "Immaterial", cells: ["Below materiality, nature harmless", "Unmodified"] },
          { h: "Material", cells: ["Confined to particular items", "Qualified, except for"] },
          { h: "Pervasive", cells: ["Affect the statements as a whole", "Adverse"] }
        ]
      },
      terms: [
        { t: "Materiality", d: "The size or nature of a misstatement that could reasonably be expected to influence the economic decisions of users." },
        { t: "Pervasive", d: "Effects not confined to particular items, or that are a substantial part of the statements, or that concern disclosures fundamental to understanding them." },
        { t: "Qualified opinion", d: "An opinion that the statements give a true and fair view except for the effects of a matter that is material but not pervasive." }
      ],
      example: {
        scenario: "Halberton Co's profit before tax is $5.0m and total assets $40m. The auditor found inventory overvalued by $560,000; management will not adjust it. No other misstatements remain.",
        steps: [
          "Effect: profit and assets are both overstated by $560,000.",
          "Against PBT: 560 ÷ 5,000 = 11.2%, above the 5%-10% range, so material.",
          "Against total assets: 560 ÷ 40,000 = 1.4%, within the 1%-2% range.",
          "It is material; it is confined to inventory, so it is not pervasive."
        ],
        answer: "If management will not adjust, the opinion is qualified: except for the overstatement of inventory."
      },
      traps: [
        { wrong: "Materiality set at planning is used unchanged at the end.", right: "It is reassessed on the actual figures before evaluation." },
        { wrong: "A material misstatement always gives an adverse opinion.", right: "Only if pervasive; otherwise the opinion is qualified." },
        { wrong: "Asset misstatements do not affect profit.", right: "Most overstated assets also overstate profit." }
      ],
      check: {
        q: "An uncorrected misstatement is material but affects only receivables. What opinion follows?",
        options: ["Adverse", "Qualified", "Disclaimer"],
        answer: 1,
        why: "A material misstatement confined to one area is not pervasive, so the opinion is qualified ('except for')."
      }
    }
  },
  questions: [
    // e4a: why an overall review is needed
    {
      id: "e4a-01", o: "e4a", type: "mc", marks: 2, diff: 1,
      stem: "Near the end of the audit, the auditor must conclude whether ________ has been obtained to reduce audit risk to an acceptably low level.\nWhich words correctly complete this sentence?",
      options: ["a signed engagement letter", "sufficient appropriate evidence", "a full set of management accounts for the year", "the agreement of every employee"],
      answer: 1,
      wrong: { 0: "The engagement letter is agreed at the start, not the test at the end.", 2: "Management accounts may help but are not the standard.", 3: "Employees' agreement has nothing to do with audit evidence." },
      why: "ISA 330 requires the auditor to conclude whether sufficient appropriate evidence has been obtained; the overall review is where that conclusion is reached.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4a-02", o: "e4a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO are reasons for performing an overall review of the financial statements at the end of an audit?",
      options: ["To check the statements as a whole are consistent with the auditor's understanding of the entity", "To identify risks of material misstatement that were not recognised earlier", "To set the audit fee for the next year", "To replace the detailed testing of balances", "To agree the timetable for the interim audit"],
      answer: [0, 1],
      wrong: { 2: "Fees are not the purpose of the review.", 3: "The review complements detailed testing; it does not replace it.", 4: "The interim audit has already happened, and timetables are not the purpose." },
      why: "The overall review checks that the statements make sense as a whole and may reveal risks not recognised earlier, which then need more work.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4a-03", o: "e4a", type: "mc", marks: 2, diff: 2,
      stem: "At the final review of Brayford Co, analytical procedures reveal a risk of material misstatement in payroll that was not identified at planning. What must the auditor do?",
      options: ["Revise the risk assessment and do more work", "Note it for next year's audit", "Sign the report, as payroll was already tested", "Ask management to sign a written representation on payroll instead"],
      answer: 0,
      wrong: { 1: "A risk found now affects this year's opinion and must be dealt with now.", 2: "Earlier testing did not address the newly found risk.", 3: "A representation cannot replace the evidence needed." },
      why: "ISA 520 says that if final analytical procedures identify a previously unrecognised risk, the auditor revises the risk assessment and modifies the planned procedures.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4a-04", o: "e4a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. If every balance has been tested, the financial statements cannot be misleading as a whole.\n2. The overall review helps the auditor form an opinion on the statements as a whole.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: presentation and disclosure can mislead even if balances are right.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: that is the review's purpose." },
      why: "Correct balances can still be presented or disclosed in a misleading way, so the auditor reviews the statements as a whole before forming the opinion.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4a-05", o: "e4a", type: "mc", marks: 2, diff: 3,
      stem: "At the final review, the auditor of Cotterill Co concludes that evidence on a material inventory balance is not sufficient, and no further evidence can be obtained. The possible effect is not pervasive. What opinion follows?",
      options: ["Unmodified", "Adverse", "Disclaimer of opinion", "Qualified"],
      answer: 3,
      wrong: { 0: "Without sufficient evidence on a material item, an unmodified opinion is not possible.", 1: "Adverse is for misstatement found, not missing evidence.", 2: "A disclaimer is for possible effects that are pervasive." },
      why: "If sufficient appropriate evidence cannot be obtained, the opinion is modified. Material but not pervasive possible effects lead to a qualified opinion.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4a-06", o: "e4a", type: "mc", marks: 2, diff: 1,
      stem: "Which ISA requires the auditor to perform analytical procedures near the end of the audit to help form an overall conclusion?",
      options: ["ISA 315", "ISA 520", "ISA 530", "ISA 580"],
      answer: 1,
      wrong: { 0: "ISA 315 covers identifying and assessing risks.", 2: "ISA 530 covers audit sampling.", 3: "ISA 580 covers written representations." },
      why: "ISA 520 Analytical Procedures requires them near the end of the audit to help decide whether the statements are consistent with the auditor's understanding.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4a-07", o: "e4a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the overall review true or false?",
      rows: ["It may lead to more audit work before the report is signed", "It is done only on audits of listed companies", "It considers whether the statements fit the auditor's knowledge of the business", "It is performed before planning begins"],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "The overall review is required on every audit, at the end, and checks the statements against the auditor's knowledge; it may reveal gaps that need more work.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4a-08", o: "e4a", type: "mc", marks: 2, diff: 2,
      stem: "Who must be satisfied, through review of the audit documentation and discussion with the team, that sufficient appropriate evidence supports the report before it is dated?",
      options: ["The audit senior", "The client's finance director", "The engagement partner", "The audit committee chair"],
      answer: 2,
      wrong: { 0: "The senior reviews assistants' work but does not take responsibility for the report.", 1: "The finance director is client management, not part of the audit.", 3: "The audit committee oversees reporting but does not sign off the audit." },
      why: "ISA 220 makes the engagement partner responsible for being satisfied, through review, that the evidence supports the conclusions and the report before it is dated.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4a-09", o: "e4a", type: "mc", marks: 2, diff: 2,
      stem: "Gross margin at Pendlebury Co rose from 22% to 31% this year, while the business and its prices stayed much the same. Why does this matter at the final review?",
      options: ["It shows the business is doing well", "It means materiality must be halved", "It proves inventory has been counted correctly at the year end", "It is unexpected and may point to misstatement"],
      answer: 3,
      wrong: { 0: "An unexplained jump is a warning sign, not proof of good performance.", 1: "Materiality is not set by changes in margin.", 2: "A margin rise may point to overstated inventory, the opposite of proof." },
      why: "Final analytical review looks for changes that do not fit the auditor's understanding. An unexplained margin rise may mean overstated inventory or understated costs.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4a-10", o: "e4a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a purpose of the overall review at the end of the audit?",
      options: ["Deciding whether the evidence obtained is sufficient and appropriate", "Checking the statements make sense as a whole", "Considering whether risk assessments need revising", "Designing the tests of controls for the interim audit"],
      answer: 3,
      wrong: { 0: "This is the review's central purpose.", 1: "This is a purpose: the statements are seen as a whole.", 2: "This is a purpose: new risks lead to more work." },
      why: "Tests of controls are designed at planning and done at the interim audit; the overall review comes at completion.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4a-11", o: "e4a", type: "mr", marks: 2, diff: 3,
      stem: "The audit manager of Swaledale Co is reviewing the file before the partner sees it. Which TWO matters should the manager be checking?",
      options: ["Whether the conclusions reached are supported by the work done", "Whether significant matters have been followed up and resolved", "Whether the client's share price has risen", "Whether the client's staff enjoyed the audit", "Whether the audit was finished under budget"],
      answer: [0, 1],
      wrong: { 2: "Share price movements are not a review matter.", 3: "Staff satisfaction does not bear on the evidence.", 4: "Budget matters to the firm but not to whether the evidence is sufficient." },
      why: "File reviews check that work supports conclusions and that significant matters are resolved, so the evidence is sufficient before the report is signed.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4a-12", o: "e4a", type: "mc", marks: 2, diff: 1,
      stem: "The overall review is carried out ________.\nWhich words correctly complete this sentence?",
      options: ["before the engagement is accepted", "at the end of the audit, before the report is signed", "after the report has been issued", "only if the client asks for it"],
      answer: 1,
      wrong: { 0: "Acceptance comes long before any evidence exists.", 2: "After the report it is too late to affect the opinion.", 3: "It is a requirement of the ISAs, not a client option." },
      why: "The overall review is a completion procedure, performed once fieldwork is done and before the auditor's report is signed.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4a-13", o: "e4a", type: "mc", marks: 2, diff: 3,
      stem: "Errors found in a sample of purchases at Wetherall Co suggest a control failed for six months. What should the overall review consider?",
      options: ["Whether other misstatements may exist", "Nothing more, provided the sample errors have been corrected", "Only the errors in the sample", "Whether to lower the audit fee"],
      answer: 0,
      wrong: { 1: "Correcting the sample errors does not deal with others that may exist.", 2: "A control failure suggests errors beyond the sample.", 3: "The fee is irrelevant to the evidence." },
      why: "Misstatements that point to a control failure may mean others remain undetected; the auditor considers whether more evidence is needed.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4a-14", o: "e4a", type: "match", marks: 2, diff: 2,
      stem: "For each result of the overall review of Lanchester Co, what should the auditor do?",
      rows: ["All evidence sufficient; statements consistent with knowledge", "A new risk found; more evidence can be obtained", "Evidence on a material balance cannot be obtained"],
      cols: ["Proceed to the report", "Perform further procedures", "Modify the opinion"],
      answer: [0, 1, 2],
      why: "Sufficient evidence allows the report to proceed. A new risk calls for more procedures. If evidence cannot be obtained on a material matter, the opinion is modified.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4a-15", o: "e4a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following BEST describes how the overall review reduces audit risk?",
      options: ["It makes the client's internal controls stronger for the future", "It lowers inherent risk", "It may catch misstatements missed earlier", "It removes the need for materiality"],
      answer: 2,
      wrong: { 0: "Controls are the client's; the review does not change them.", 1: "Inherent risk belongs to the client's business and is not lowered by audit work.", 3: "Materiality is still needed to judge the findings." },
      why: "The review is a final check that lowers detection risk: it may reveal misstatements or gaps that detailed work did not, before the opinion is given.",
      rev: ['solve', 'fact']
    },
    // e4b: final review procedures
    {
      id: "e4b-01", o: "e4b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are procedures in the final review of the financial statements?",
      options: ["Completing a disclosure checklist", "Reading the other information in the annual report", "Attending the year end inventory count", "Sending confirmation requests to receivables", "Documenting the understanding of the entity's controls"],
      answer: [0, 1],
      wrong: { 2: "The count is fieldwork done at the year end, not a final review step.", 3: "Confirmations are substantive fieldwork.", 4: "Documenting controls is done at planning." },
      why: "At completion the auditor checks disclosures, often with a checklist, and reads the other information for material inconsistencies.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4b-02", o: "e4b", type: "mc", marks: 2, diff: 2,
      stem: "Reading Fallodon Co's annual report, the auditor finds that the chair's statement says profit doubled, while the audited statements show a 10% rise. What should the auditor do FIRST?",
      options: ["Discuss it with management to decide which needs correcting", "Qualify the opinion on the financial statements", "Describe it at once in the Other Information section", "Ignore it, as the chair's statement is not audited"],
      answer: 0,
      wrong: { 1: "The opinion is not modified for a misstatement of the other information, and nothing has been concluded yet.", 2: "The report describes it only if a misstatement remains uncorrected after discussion with management.", 3: "ISA 720 requires the auditor to respond to a material inconsistency, even though the chair's statement is not audited." },
      why: "ISA 720 requires the auditor to discuss a material inconsistency with management, doing other procedures as needed, to conclude whether the statements or the other information are misstated before deciding how to report.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4b-03", o: "e4b", type: "mc", marks: 2, diff: 2,
      stem: "When must the engagement quality review for the audit of Haddington plc, a listed company, be completed?",
      options: ["Within 60 days after the report", "Before the auditor's report is dated", "At the next year's planning meeting", "Only if the partner requests it"],
      answer: 1,
      wrong: { 0: "Sixty days is the file assembly period, not the quality review deadline.", 2: "The review must affect this year's report, so it comes first.", 3: "It is required for listed entity audits, not optional." },
      why: "An engagement quality review is required for listed entities and must be completed before the auditor's report is dated.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4b-04", o: "e4b", type: "match", marks: 2, diff: 2,
      stem: "Match each final review procedure to what it is mainly for.",
      rows: ["Final analytical review", "Reading the other information", "Disclosure checklist"],
      cols: ["Statements fit the auditor's understanding", "Material inconsistencies in the annual report", "Required disclosures included"],
      answer: [0, 1, 2],
      why: "Analytics test whether figures make sense; reading the other information finds inconsistencies with the statements; the checklist confirms required disclosures.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4b-05", o: "e4b", type: "mc", marks: 2, diff: 1,
      stem: "At the final review, the auditor checks that accounting policies have been ________.\nWhich words correctly complete this sentence?",
      options: ["chosen to maximise profit", "agreed with the tax authority", "applied consistently and properly disclosed", "copied from a competitor"],
      answer: 2,
      wrong: { 0: "Policies should be appropriate under the framework, not chosen to inflate profit.", 1: "The tax authority does not approve accounting policies.", 3: "Policies must suit the entity, not be copied." },
      why: "The auditor checks that policies are appropriate under the framework, applied consistently and adequately disclosed.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4b-06", o: "e4b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about the final review.\n1. The subsequent events review is brought up to the date of the auditor's report.\n2. The auditor checks that agreed audit adjustments have been made in the final statements.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: adjustments must be put through.", 1: "Statement 1 is also correct: events up to the report date are covered.", 3: "Both are final review procedures." },
      why: "The auditor covers events up to the report date and checks that the final statements include the adjustments agreed with management.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4b-07", o: "e4b", type: "mc", marks: 2, diff: 2,
      stem: "Under ISA 720, which of the following is true of the other information in the annual report?",
      options: ["It is audited and given its own opinion", "It replaces the notes to the financial statements in the annual report", "It is prepared by the auditor", "The auditor reads it for material inconsistencies"],
      answer: 3,
      wrong: { 0: "The opinion does not cover the other information.", 1: "Notes are part of the financial statements; the other information is separate.", 2: "Management prepares the other information." },
      why: "ISA 720 requires the auditor to read the other information and consider whether it is materially inconsistent with the statements or with knowledge from the audit.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4b-08", o: "e4b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO checks would the auditor make on the final financial statements of Ainsty Co?",
      options: ["They agree to the trial balance and audited figures", "They comply with the framework and law", "They match the budget prepared at the start of the year", "They show a higher profit than last year", "They have been approved by the bank"],
      answer: [0, 1],
      wrong: { 2: "Budgets are a basis for comparison, not a figure the statements must match.", 3: "Profit may rise or fall; the auditor checks fair presentation.", 4: "The bank does not approve the statements." },
      why: "The auditor checks that final statements agree to the audited figures and records and comply with the framework and legal requirements.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4b-09", o: "e4b", type: "mc", marks: 2, diff: 2,
      stem: "In what order are the working papers usually reviewed on an audit?",
      options: ["Partner, then manager, then senior", "Client, then senior, then partner", "Senior, then manager, then engagement partner", "Only the partner reviews them"],
      answer: 2,
      wrong: { 0: "Review goes upward, from more junior to more senior.", 1: "The client does not review audit working papers.", 3: "The partner relies on earlier reviews by the senior and manager." },
      why: "Work is reviewed by more experienced staff in turn: the senior reviews assistants, the manager reviews the file and the engagement partner gives final sign-off.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4b-10", o: "e4b", type: "mc", marks: 2, diff: 3,
      stem: "The final analytical review of Mardon Co shows revenue up 3% but trade payables up 40%, with no change in supplier terms. Which of the following is the MOST likely concern?",
      options: ["Payables may be misstated, or cash is short", "Revenue is understated", "Inventory is understated", "The ratios prove that the statements are correct and complete"],
      answer: 0,
      wrong: { 1: "The analytics do not point to understated revenue.", 2: "Higher payables would more likely link to more inventory, not less.", 3: "Analytics flag unexpected relationships; they prove nothing." },
      why: "Payables rising far faster than activity, with unchanged terms, may mean misstatement or slower payment from cash strain, both of which need further work.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4b-11", o: "e4b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following procedures is NOT part of the final review?",
      options: ["Evaluating uncorrected misstatements", "Obtaining written representations", "Completing the going concern assessment", "Agreeing the audit strategy with the team"],
      answer: 3,
      wrong: { 0: "This is a completion procedure under ISA 450.", 1: "This is a completion procedure under ISA 580.", 2: "Going concern is concluded at completion." },
      why: "The audit strategy is set and communicated at planning; the other three are completion procedures.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4b-12", o: "e4b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about reviews at the end of the audit true or false?",
      rows: ["The engagement partner must review the file before dating the report", "An engagement quality reviewer is a member of the audit team", "Review notes must be cleared before the report is signed", "The client's finance director reviews the audit file"],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "The partner must be satisfied before dating the report, and review points must be resolved. The quality reviewer is independent of the team, and the client never reviews the auditor's file.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4b-13", o: "e4b", type: "mc", marks: 2, diff: 1,
      stem: "The auditor uses a ________ to confirm the financial statements include every disclosure the framework and law require.\nWhich words correctly complete this sentence?",
      options: ["sampling plan", "disclosure checklist", "bank confirmation", "engagement letter"],
      answer: 1,
      wrong: { 0: "A sampling plan selects items to test, not disclosures.", 2: "A bank confirmation gives evidence on bank balances.", 3: "The engagement letter sets the terms of the audit." },
      why: "A disclosure checklist lists the required disclosures, helping the auditor confirm none is missing.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4b-14", o: "e4b", type: "mc", marks: 2, diff: 3,
      stem: "At the final review of Stainmore Co the partner notices that a $2m legal claim mentioned in the board minutes is not disclosed in the notes. What should happen next?",
      options: ["Sign the report, as the board minutes are not part of the statements at all", "Ask the client to remove it from the minutes", "Add it to the auditor's report as a key audit matter only", "Investigate the claim and require provision or disclosure"],
      answer: 3,
      wrong: { 0: "A material undisclosed claim may misstate the statements.", 1: "Altering minutes would be improper.", 2: "A key audit matter cannot replace a required disclosure." },
      why: "The final review checks that disclosures are complete; an unexplained claim needs evidence on its likely outcome and then a provision or disclosure.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4b-15", o: "e4b", type: "mc", marks: 2, diff: 2,
      stem: "Why does the auditor read the minutes of board meetings held after the year end as part of completing the audit?",
      options: ["To check directors' attendance", "To find later events needing adjustment or disclosure", "To approve the directors' pay", "To test the payroll system and the directors' pay controls"],
      answer: 1,
      wrong: { 0: "Attendance is not the purpose.", 2: "The auditor does not approve directors' pay.", 3: "Minutes do not test payroll controls." },
      why: "Minutes may reveal subsequent events, such as a lost customer or a claim, that must be adjusted for or disclosed before the report is signed.",
      rev: ['solve', 'fact']
    },
    // e4c: why uncorrected misstatements matter
    {
      id: "e4c-01", o: "e4c", type: "match", marks: 2, diff: 2,
      stem: "Classify each misstatement found at Hebburn Co.",
      rows: ["A purchase invoice of $8,000 was posted twice", "The auditor considers the inventory obsolescence allowance $50,000 too low", "Errors of $3,000 in a sample of 5% of expenses suggest $60,000 across the population"],
      cols: ["Factual", "Judgemental", "Projected"],
      answer: [0, 1, 2],
      why: "A duplicate posting is beyond doubt, so factual. A disagreement over an allowance is judgemental. An error estimated from a sample is projected.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4c-02", o: "e4c", type: "mc", marks: 2, diff: 1,
      stem: "Under ISA 450, which misstatements need NOT be accumulated by the auditor?",
      options: ["Projected misstatements", "Misstatements below materiality", "Judgemental misstatements", "Clearly trivial misstatements"],
      answer: 3,
      wrong: { 0: "Projected misstatements are accumulated and evaluated.", 1: "Many misstatements below materiality can add up; they are accumulated.", 2: "Judgemental misstatements are accumulated too." },
      why: "ISA 450 requires the auditor to accumulate all misstatements identified except those that are clearly trivial.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4c-03", o: "e4c", type: "mc", marks: 2, diff: 2,
      stem: "Why must the auditor consider uncorrected misstatements in aggregate rather than only one by one?",
      options: ["Each one must be reported separately to a regulator of auditors", "The total sets next year's fee", "Aggregation removes judgemental misstatements", "Small misstatements can add up to a material amount"],
      answer: 3,
      wrong: { 0: "Misstatements are not reported to regulators as a rule.", 1: "Fees do not depend on misstatements.", 2: "Judgemental misstatements are included in the aggregate." },
      why: "Misstatements that are each immaterial may together make the statements materially misstated, so ISA 450 requires evaluation individually and in aggregate.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4c-04", o: "e4c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO circumstances could make a small uncorrected misstatement material by its nature?",
      options: ["It turns a reported profit into a loss", "It causes a breach of a loan covenant", "It is below the clearly trivial threshold and of no consequence", "It was found in a sample", "It relates to a routine expense account"],
      answer: [0, 1],
      wrong: { 2: "Clearly trivial items are by definition of no consequence.", 3: "How it was found does not make it material.", 4: "A routine account is not a qualitative reason for materiality." },
      why: "Materiality has a qualitative side: changing profit into loss or causing a covenant breach could influence users even if the amount is small.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4c-05", o: "e4c", type: "mc", marks: 2, diff: 2,
      stem: "Management of Ripponden Co refuses to correct misstatements the auditor has found. What must the auditor do under ISA 450?",
      options: ["Correct them in the client's ledgers on management's behalf", "Ignore them if each is below materiality", "Understand management's reasons and take them into account", "Resign immediately"],
      answer: 2,
      wrong: { 0: "The auditor does not post the client's entries.", 1: "They must still be evaluated, alone and in aggregate.", 3: "Resignation is not the required first step." },
      why: "ISA 450 requires the auditor to understand why management will not correct misstatements and to take that into account when evaluating whether the statements are materially misstated.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4c-06", o: "e4c", type: "mc", marks: 2, diff: 2,
      stem: "The uncorrected misstatements at Darnall Co total close to materiality. What should the auditor consider?",
      options: ["The risk that undetected errors push the total over", "Raising materiality so the total is safely below it", "Removing the smallest items from the list", "That no further action is ever needed while the total is below materiality"],
      answer: 0,
      wrong: { 1: "Materiality must not be raised just to avoid a problem.", 2: "Dropping items to stay under materiality is improper.", 3: "Approaching materiality is a warning that more work may be needed." },
      why: "If the total approaches materiality, there may be more than an acceptably low risk that undetected misstatements push it over, so more procedures may be needed.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4c-07", o: "e4c", type: "mc", marks: 2, diff: 1,
      stem: "A misstatement is a difference between a reported item and what the framework requires in its amount, classification, presentation or ________.\nWhich word correctly completes this sentence?",
      options: ["disclosure", "audit fee", "tax charge", "budget"],
      answer: 0,
      wrong: { 1: "The fee is the auditor's, not an item in the definition.", 2: "The tax charge is an amount, not a separate category.", 3: "Budgets are not reported items." },
      why: "ISA 450 defines a misstatement as a difference in the amount, classification, presentation or disclosure of an item from what the framework requires.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4c-08", o: "e4c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. The auditor communicates uncorrected misstatements to those charged with governance.\n2. Uncorrected misstatements from prior periods are ignored in the current year.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: prior period uncorrected misstatements are considered.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: ISA 450 requires the communication." },
      why: "ISA 450 requires communication of uncorrected misstatements to those charged with governance and consideration of the effect of prior period ones on the current statements.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4c-09", o: "e4c", type: "mc", marks: 2, diff: 3,
      stem: "A $12,000 misstatement at Elsdon Co arose because the finance director recorded a personal holiday as a business expense. Materiality is $150,000. How should the auditor view it?",
      options: ["Ignore it, as it is far below materiality and has no effect on the opinion", "Weigh its nature: a possible fraud by a director", "Treat it as clearly trivial", "Correct it personally in the ledger"],
      answer: 1,
      wrong: { 0: "Size alone does not decide materiality where fraud by management is suspected.", 2: "A possible fraud by a director is not of clearly no consequence.", 3: "The auditor does not post entries for the client." },
      why: "A misstatement from possible fraud by management is significant by nature: it raises questions about integrity and other evidence, whatever its size.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4c-10", o: "e4c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about uncorrected misstatements true or false?",
      rows: ["Management is asked to correct all accumulated misstatements", "Materiality is reassessed before uncorrected misstatements are evaluated", "Only factual misstatements are reported to those charged with governance", "A misstatement may indicate a control failure and more errors"],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "ISA 450 asks for all accumulated misstatements to be corrected, reassesses materiality on actual figures, and treats errors as possible signs of more. All uncorrected misstatements, not only factual ones, are communicated.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4c-11", o: "e4c", type: "mc", marks: 2, diff: 2,
      stem: "Why might the auditor still ask management to correct misstatements that are immaterial in total?",
      options: ["Immaterial items always become material next year", "The auditor's fee depends on it", "The law forbids any uncorrected misstatement, however small it is", "It improves accuracy and stops errors building up"],
      answer: 3,
      wrong: { 0: "They may or may not; it is not automatic.", 1: "The fee does not depend on corrections.", 2: "No law requires statements free of every immaterial error." },
      why: "ISA 450 asks for correction of all accumulated misstatements: correction improves accuracy and stops errors building up across periods.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4c-12", o: "e4c", type: "mc", marks: 2, diff: 2,
      stem: "The auditor tested 20% of Kexby Co's sales invoices and found overstatements totalling $9,000. What is the projected misstatement for the whole population, assuming errors are spread evenly?",
      options: ["$1,800", "$9,000", "$27,000", "$45,000"],
      answer: 3,
      wrong: { 0: "This takes 20% of the sample errors instead of scaling them up.", 1: "This is the error found in the sample only.", 2: "This scales up by three, not by five." },
      why: "A 20% sample represents one fifth of the population, so the projected misstatement is 9,000 ÷ 20% = $45,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4c-13", o: "e4c", type: "mr", marks: 2, diff: 3,
      stem: "Which TWO matters must the auditor document in relation to misstatements under ISA 450?",
      options: ["The amount below which misstatements are clearly trivial", "Whether uncorrected misstatements are material, alone or in aggregate, and why", "The names of the client's staff who made each error", "The auditor's fee for the time spent on misstatements", "A copy of every corrected invoice"],
      answer: [0, 1],
      wrong: { 2: "Names of staff are not a documentation requirement.", 3: "Fees are not part of the audit evidence.", 4: "Copies of every invoice are not required." },
      why: "ISA 450 requires documentation of the clearly trivial amount, all misstatements accumulated and whether corrected, and the conclusion on whether uncorrected ones are material, with the basis.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4c-14", o: "e4c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is a judgemental misstatement?",
      options: ["A sales invoice omitted from the ledger", "An addition error in the payroll", "A depreciation charge based on an unrealistic life", "Errors projected over the population from a sample of receivables"],
      answer: 2,
      wrong: { 0: "An omitted invoice is a factual misstatement.", 1: "An arithmetic error is factual.", 3: "Errors projected from a sample are projected misstatements." },
      why: "A judgemental misstatement arises when the auditor considers management's estimates or choice of policies unreasonable, such as an unrealistic useful life.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4c-15", o: "e4c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is the MAIN reason uncorrected misstatements matter to the auditor?",
      options: ["They may make the statements materially misstated", "They increase the audit fee", "They must all be disclosed in the notes to the financial statements", "They are always caused by fraud"],
      answer: 0,
      wrong: { 1: "Fees are not the concern.", 2: "Uncorrected misstatements are not disclosed in the notes as such.", 3: "Most arise from error or disagreement, not fraud." },
      why: "The opinion depends on whether the statements are free from material misstatement; uncorrected misstatements, alone or together, may mean they are not.",
      rev: ['solve', 'fact']
    },
    // e4d: evaluating uncorrected misstatements
    {
      id: "e4d-01", o: "e4d", type: "num", marks: 2, diff: 2,
      stem: "Pendower Co's draft profit before tax is $3,200,000. Management will not correct the misstatements below. Calculate their total effect on profit before tax as a percentage of draft profit before tax. Give your answer to one decimal place.",
      table: { caption: "Pendower Co: uncorrected misstatements", head: ["Misstatement", "$"], rows: [["Inventory overvalued", "110,000"], ["Accrual for electricity omitted", "75,000"], ["Projected overstatement of sales", "55,000"]] },
      answer: { value: 7.5, dp: 1, unit: "%" },
      steps: [
        "Each item overstates profit: 110,000 + 75,000 + 55,000 = $240,000.",
        "240,000 ÷ 3,200,000 x 100 = 7.5%."
      ],
      why: "All three overstate profit, so they add up. At 7.5% of profit before tax the total falls within the 5%-10% range, so the auditor must judge it, considering nature too.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4d-02", o: "e4d", type: "mc", marks: 2, diff: 1,
      stem: "Halsted Co's profit before tax is $4.8m. Using the common guide of 5%-10% of profit before tax, what is the range for materiality?",
      options: ["$24,000-$48,000", "$48,000-$96,000", "$240,000-$480,000", "$480,000-$960,000"],
      answer: 2,
      wrong: { 0: "This uses 0.5%-1%, the guide for revenue.", 1: "This uses 1%-2%, the guide for total assets.", 3: "This uses 10%-20%, double the guide." },
      why: "5% of $4.8m is $240,000 and 10% is $480,000, so the guide gives a range of $240,000 to $480,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4d-03", o: "e4d", type: "mc", marks: 2, diff: 2,
      stem: "Overall materiality for Cleator Co was set at $300,000. Uncorrected misstatements total $45,000, none is material by nature, and the risk of further undetected misstatement is low. What opinion should the auditor give?",
      options: ["Qualified", "Adverse", "Disclaimer", "Unmodified"],
      answer: 3,
      wrong: { 0: "The total is well below materiality and harmless in nature.", 1: "Adverse needs material and pervasive misstatement.", 2: "There is no lack of evidence." },
      why: "Uncorrected misstatements that are immaterial in total and in nature leave the statements free from material misstatement, so the opinion is unmodified.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4d-04", o: "e4d", type: "mc", marks: 2, diff: 2,
      stem: "Draycote Co has profit before tax of $2.0m and total assets of $18m. Receivables include a $260,000 balance from a customer that went into liquidation before the year end, with nothing expected. Management will not write it off. Which is the BEST assessment?",
      options: ["Immaterial: 1.4% of total assets", "Material: 13% of profit before tax", "Immaterial, as receivables are always estimates", "Pervasive, so an adverse opinion is required"],
      answer: 1,
      wrong: { 0: "At 13% of profit before tax it is material, whatever its share of assets.", 2: "A balance due from a customer in liquidation with nothing expected is a factual loss.", 3: "It is confined to receivables, so it is not pervasive." },
      why: "260 ÷ 2,000 = 13% of profit before tax, above the 10% upper guide, so the misstatement is material; it affects only receivables.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4d-05", o: "e4d", type: "mc", marks: 2, diff: 2,
      stem: "Ulpha Co's profit before tax is $2.0m and its total assets $18m. The directors refuse to accrue $240,000 for goods received and used before the year end. Nothing else is wrong. What opinion will the auditor give?",
      options: ["Qualified: except for the omitted accrual", "Unmodified, with an emphasis of matter paragraph on the accrual", "Adverse", "Disclaimer"],
      answer: 0,
      wrong: { 1: "Emphasis of matter cannot deal with a misstatement.", 2: "The misstatement is material but confined to payables and expenses, so not pervasive.", 3: "The auditor has the evidence; the problem is a misstatement." },
      why: "240 ÷ 2,000 = 12% of profit before tax, so material; it affects only payables and expenses, so not pervasive: a qualified 'except for' opinion, with a Basis for Qualified Opinion section.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4d-06", o: "e4d", type: "mc", marks: 2, diff: 1,
      stem: "Before evaluating uncorrected misstatements at the end of the audit, the auditor ________.\nWhich words correctly complete this sentence?",
      options: ["doubles materiality to allow for errors", "reassesses materiality using the actual figures", "asks the bank to set materiality", "uses last year's materiality unchanged"],
      answer: 1,
      wrong: { 0: "Doubling materiality has no basis and would hide errors.", 2: "Materiality is the auditor's judgement, not the bank's.", 3: "Materiality is based on this year's actual results." },
      why: "ISA 450 requires the auditor to reassess materiality on the entity's actual financial results before evaluating the effect of uncorrected misstatements.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4d-07", o: "e4d", type: "num", marks: 2, diff: 2,
      stem: "Bewcastle Co has total assets of $25,000,000. Non-current assets are overstated because depreciation of $350,000 was not charged. What is the misstatement as a percentage of total assets? Give your answer to one decimal place.",
      answer: { value: 1.4, dp: 1, unit: "%" },
      steps: [
        "Misstatement = $350,000 (assets and profit both overstated).",
        "350,000 ÷ 25,000,000 x 100 = 1.4%."
      ],
      why: "Total assets are compared using the 1%-2% guide; 1.4% falls within it, so the auditor also considers the effect on profit before deciding.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4d-08", o: "e4d", type: "mr", marks: 2, diff: 2,
      stem: "Maltby Co's profit before tax is $900,000. An uncorrected misstatement overstates profit by $40,000. Which TWO facts would make the auditor treat it as material despite its size?",
      options: ["Correcting it would breach a covenant that requires profit of at least $880,000", "It affects the bonus paid to the directors, which is based on profit", "It is a factual misstatement", "It was found during the final review", "It is less than 5% of profit before tax"],
      answer: [0, 1],
      wrong: { 2: "Being factual does not by itself make it material.", 3: "When it was found does not matter.", 4: "Being under 5% points to immaterial, not material." },
      why: "Qualitative factors can make a small misstatement material: here it decides a covenant breach and directors' pay, both of which matter to users.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4d-09", o: "e4d", type: "match", marks: 2, diff: 3,
      stem: "Profit before tax at Tanfield Co is $6.0m. For each separate uncorrected misstatement, is it material? (Use 5%-10% of profit before tax as the guide.)",
      rows: ["Revenue overstated by $90,000", "Inventory overstated by $720,000", "Accrued expenses understated by $660,000"],
      cols: ["Material", "Not material"],
      answer: [1, 0, 0],
      why: "$90,000 is 1.5% of profit, below 5%. $720,000 is 12% and $660,000 is 11%, both above 10%, so material.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4d-10", o: "e4d", type: "mc", marks: 2, diff: 3,
      stem: "Uncorrected misstatements at Lymington Co overstate inventory, receivables, property and revenue, and together turn a reported profit of $2m into a loss of $3m. Which opinion is MOST likely?",
      options: ["Unmodified", "Qualified", "Adverse", "Disclaimer"],
      answer: 2,
      wrong: { 0: "The misstatements are clearly material.", 1: "Effects across many areas that reverse the result are pervasive, not confined.", 3: "There is no lack of evidence; the misstatements are known." },
      why: "Misstatements spread across many items that turn profit into a large loss affect the statements as a whole, so they are pervasive: an adverse opinion.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4d-11", o: "e4d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about Ashby Parva Co, where overall materiality is $200,000.\n1. A single uncorrected misstatement of $230,000 in inventory is material.\n2. Five uncorrected misstatements of $50,000 each, all overstating profit, are immaterial because each is below $200,000.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: together they total $250,000, above materiality.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: $230,000 exceeds materiality." },
      why: "Misstatements are judged individually and in aggregate: $230,000 alone exceeds materiality, and five of $50,000 total $250,000, which also exceeds it.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4d-12", o: "e4d", type: "mc", marks: 2, diff: 2,
      stem: "Revenue at Corbridge Co is $40m. Using the common guide of 0.5%-1% of revenue, which misstatement of revenue would be material?",
      options: ["$60,000", "$120,000", "$180,000", "$450,000"],
      answer: 3,
      wrong: { 0: "This is 0.15% of revenue, well below the range.", 1: "This is 0.3% of revenue, below the range.", 2: "This is 0.45% of revenue, just below the range." },
      why: "0.5%-1% of $40m is $200,000-$400,000. Only $450,000, 1.1% of revenue, is above the range and so material.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4d-13", o: "e4d", type: "mc", marks: 2, diff: 2,
      stem: "An uncorrected misstatement at Felling Co is material and affects only the property figure. The directors refuse to adjust. What goes in the auditor's report?",
      options: ["An unmodified opinion, with the matter described in the Key Audit Matters section", "A Disclaimer of Opinion", "A qualified opinion and a basis section quantifying it", "An Emphasis of Matter paragraph only"],
      answer: 2,
      wrong: { 0: "A material misstatement cannot be dealt with as a key audit matter alone.", 1: "The auditor has the evidence; the issue is misstatement.", 3: "An emphasis of matter is for matters properly presented, not misstatements." },
      why: "A material, not pervasive misstatement leads to a qualified opinion; the basis section describes the matter and quantifies its effects where practicable.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4d-14", o: "e4d", type: "num", marks: 2, diff: 3,
      stem: "Rokeby Co's draft profit before tax is $1,500,000. Uncorrected misstatements are: closing inventory overstated by $45,000; an accrual of $30,000 for legal fees omitted; and an expense of $20,000 recorded twice. Calculate the profit before tax after correcting all three, to the nearest $.",
      answer: { value: 1445000, dp: 0, unit: "$" },
      steps: [
        "Inventory overstated: profit falls by $45,000.",
        "Omitted accrual: expenses rise and profit falls by $30,000.",
        "Expense recorded twice: profit rises by $20,000.",
        "1,500,000 − 45,000 − 30,000 + 20,000 = $1,445,000."
      ],
      why: "Corrections can move profit both ways: overstated inventory and a missing accrual reduce profit, while removing a duplicated expense increases it.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4d-15", o: "e4d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is the LEAST relevant factor when deciding whether an uncorrected misstatement is material?",
      options: ["Its size against profit before tax", "Whether it changes a profit into a loss", "Whether it affects a loan covenant", "The name of the employee who made the error"],
      answer: 3,
      wrong: { 0: "Size against a benchmark is the starting point.", 1: "Turning profit into loss is a key qualitative factor.", 2: "Covenant effects are a key qualitative factor." },
      why: "Materiality depends on size and nature as users see them; who made an ordinary error does not affect users' decisions.",
      rev: ['solve', 'fact']
    },
    // added 2026-11-24: offsetting and the written representation
    {
      id: "e4c-16", o: "e4c", type: "mc", marks: 2, diff: 3,
      stem: "At Morwick Co, materiality is $250,000. Two misstatements remain uncorrected: revenue is overstated by $400,000, and cost of sales is overstated by $180,000.\n1. As the net effect on profit, $220,000, is below materiality, no modification of the opinion is needed.\n2. The revenue misstatement is individually material, and is not offset by the cost of sales misstatement.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: an individually material misstatement cannot be netted off against another.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: $400,000 exceeds materiality on its own." },
      why: "ISA 450: an individually material misstatement is unlikely to be offset by others. Revenue is misstated by $400,000, above materiality, whatever the net effect on profit; uncorrected, it leads to a modified opinion.",
      rev: ['solve', 'fact']
    },
    {
      id: "e4c-17", o: "e4c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about the written representation on uncorrected misstatements are correct?",
      options: ["It states management's belief that their effects are immaterial, alone and in aggregate", "A summary of the uncorrected misstatements is included in it or attached to it", "It removes the need for the auditor to evaluate whether they are material", "It is needed only when the uncorrected misstatements are material", "It is signed by the audit engagement partner"],
      answer: [0, 1],
      wrong: { 2: "The auditor still evaluates the misstatements; the representation supports, not replaces, that judgement.", 3: "It is requested whenever uncorrected misstatements remain, to confirm management's view that they are immaterial.", 4: "Written representations are signed by management, not by the auditor." },
      why: "ISA 450 requires management's written representation that it believes the uncorrected misstatements are immaterial, alone and in aggregate, with a summary of them included in or attached to it.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-e4-01", area: "e", o: ["e4a", "e4b", "e4c", "e4d"],
      scenario: "You are completing the audit of Ravenglass Co for the year ended 30 September 20X6. Draft profit before tax is $2,500,000 and total assets $30m. Overall materiality, reassessed on the final figures, is $150,000. The directors have refused to correct three misstatements: depreciation on new machinery, which the auditor believes is undercharged by $110,000 because management's 25-year useful life is unrealistic; a $45,000 sales invoice for goods dispatched in October 20X6 recorded in September; and a projected overstatement of $40,000 from errors in a sample of trade receivables. Each overstates profit and assets. The chair's statement in the annual report says 'revenue grew by 12%'; the audited figures show growth of 4%.",
      items: [
        {
          id: "mtq-e4-01-1", type: "match", marks: 2, diff: 1,
          stem: "Classify each of Ravenglass Co's uncorrected misstatements.",
          rows: ["Undercharged depreciation of $110,000", "Sales invoice of $45,000 in the wrong period", "Overstatement of $40,000 from the receivables sample"],
          cols: ["Factual", "Judgemental", "Projected"],
          answer: [1, 0, 2],
          why: "The depreciation gap comes from disagreeing with management's estimate of useful life, so it is judgemental. The cut-off error is beyond doubt, factual. The sample-based figure is projected.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e4-01-2", type: "num", marks: 2, diff: 2,
          stem: "Calculate the total of the uncorrected misstatements as a percentage of draft profit before tax. Give your answer to one decimal place.",
          answer: { value: 7.8, dp: 1, unit: "%" },
          steps: [
            "Total = 110,000 + 45,000 + 40,000 = $195,000.",
            "195,000 ÷ 2,500,000 x 100 = 7.8%."
          ],
          why: "All three overstate profit, so they are added; the total is then compared with profit before tax.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e4-01-3", type: "mc", marks: 2, diff: 2,
          stem: "The three misstatements total $195,000. If the directors refuse to correct any of them, what opinion should the auditor give?",
          options: ["Qualified, as the total is material", "Unmodified, as each is below $150,000", "Adverse, as the total exceeds materiality by a large amount", "Disclaimer, as the depreciation is a judgement"],
          answer: 0,
          wrong: { 1: "Misstatements are judged in aggregate too, and together these are material.", 2: "The misstatements are confined to a few items, so not pervasive.", 3: "A disagreement over a judgement is a misstatement, not a lack of evidence." },
          why: "Uncorrected misstatements are judged alone and in aggregate; together these are material. They affect particular items only, so they are not pervasive and the opinion is qualified 'except for'.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e4-01-4", type: "mc", marks: 2, diff: 2,
          stem: "The directors refuse to correct the chair's statement. How does this affect the auditor's report?",
          options: ["The opinion is qualified", "The opinion is adverse", "The Other Information section describes the misstatement", "It has no effect, as the chair's statement is not audited"],
          answer: 2,
          wrong: { 0: "The financial statements show the right figure, so the opinion is not changed for this.", 1: "There is no pervasive misstatement in the statements.", 3: "The auditor must report a material misstatement of the other information." },
          why: "Under ISA 720 an uncorrected material misstatement of the other information is described in the Other Information section; the opinion on the statements is not modified for it.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e4-01-5", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO further procedures should be performed as part of completing the audit of Ravenglass Co?",
          options: ["Obtain a written representation that the directors believe the uncorrected misstatements are immaterial, with a list attached", "Communicate the uncorrected misstatements and their effect on the opinion to those charged with governance", "Correct the ledgers for the three misstatements", "Raise materiality to $200,000 so no modification is needed", "Send new confirmation requests to every receivable"],
          answer: [0, 1],
          wrong: { 2: "The auditor does not post the client's corrections.", 3: "Materiality must not be raised to avoid a modification.", 4: "The receivables work is done; projecting the sample errors is the right response." },
          why: "ISA 450 requires communication of uncorrected misstatements to those charged with governance and a written representation on management's view, with a summary attached.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-e4-02", area: "e", o: ["e4c", "e4d", "e3c"],
      scenario: "You are the audit senior on Penmore Co, which makes office furniture, for the year ended 31 March 20X7. The audit is almost complete and the auditor's report is due to be signed on 20 June 20X7. Draft profit before tax is $5.0m, revenue $62.0m and total assets $38.5m. Overall materiality, reassessed on the final figures, is $250,000 (5% of profit before tax).\n\nThe audit team has listed the misstatements found that the directors have not corrected (below). At the closing meeting the finance director, Ruth Ambler, told you:\n(1) Item A need not be corrected, because item B understates profit by a similar amount, so the two largely cancel out.\n(2) Item C is the directors' estimate of the allowance for receivables; they regard it as reasonable and will not change it.\n(3) Item D comes from the auditor's sample, so the directors do not accept it as an error.\n(4) The board will sign a letter stating that the uncorrected misstatements are immaterial, but it does not want any list attached, as the letter 'speaks for itself'.\n\nNo misstatements were left uncorrected in the prior year, and none of the four items involves fraud or affects a loan covenant.",
      table: {
        caption: "Penmore Co: uncorrected misstatements, year ended 31 March 20X7 ($'000; a positive figure overstates, brackets understate)",
        head: ["Item", "Misstatement", "Profit before tax", "Total assets"],
        rows: [
          ["A", "Sales invoice for $280,000 recorded twice in March", "280", "280"],
          ["B", "Accrual for consultancy fees recorded twice", "(220)", "0"],
          ["C", "Allowance for receivables below the auditor's estimate", "95", "95"],
          ["D", "Projected overstatement of inventory from errors in a sample", "60", "60"]
        ]
      },
      items: [
        {
          id: "mtq-e4-02-1", type: "num", marks: 2, diff: 2,
          stem: "Calculate the net effect of the four uncorrected misstatements on profit before tax, as a percentage of draft profit before tax. Give your answer to one decimal place.",
          answer: { value: 4.3, dp: 1, unit: "%" },
          steps: [
            "Net effect = 280 − 220 + 95 + 60 = $215,000 overstatement of profit.",
            "215 ÷ 5,000 x 100 = 4.3%."
          ],
          why: "Items A, C and D overstate profit and item B understates it, so the net effect is $215,000: below materiality in total, which is not the end of the evaluation.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e4-02-2", type: "mc", marks: 2, diff: 3,
          stem: "Consider these statements about item A.\n1. Item A is material on its own.\n2. Item A may be set off against item B, as both affect profit before tax.\n3. If only item A is corrected, the misstatements that remain are below materiality, alone and in aggregate.\nWhich of the statements are correct?",
          options: ["1 and 2 only", "1 and 3 only", "2 and 3 only", "1, 2 and 3"],
          answer: 1,
          wrong: { 0: "Statement 2 is wrong: an individually material misstatement is not offset by others in a different line.", 2: "Statement 2 is wrong, and statement 1 is right: $280,000 exceeds $250,000.", 3: "Statement 2 is wrong, so all three cannot be correct." },
          why: "Item A ($280,000) exceeds materiality on its own and overstates revenue and receivables whatever happens to costs (ISA 450). Without it, each of B ($220,000), C and D is below materiality, and together they understate profit by $65,000 and overstate assets by $155,000: below materiality.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e4-02-3", type: "mc", marks: 2, diff: 1,
          stem: "Item C arises because the auditor considers management's estimate unreasonable. Item C is a ________ misstatement.\nWhich word correctly completes this sentence?",
          options: ["judgemental", "factual", "projected", "clearly trivial"],
          answer: 0,
          wrong: { 1: "A factual misstatement is beyond doubt, such as item A's duplicated invoice.", 2: "A projected misstatement is estimated from a sample, as item D is.", 3: "At $95,000 it is far above any clearly trivial level." },
          why: "A judgemental misstatement is a difference arising from the auditor's view that management's estimate or choice of policy is unreasonable; the directors' disagreement does not remove it from the evaluation.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e4-02-4", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO are appropriate responses to the board's position in fact (4)?",
          options: ["Accept the letter without a list, as the misstatements are below materiality in total", "Require a summary of the uncorrected misstatements to be included in or attached to the letter", "Treat the letter as sufficient evidence for item C, as it is an estimate", "Tell those charged with governance about the uncorrected misstatements and their effect on the opinion"],
          answer: [1, 3],
          wrong: { 0: "ISA 450 requires the summary to be included or attached, and item A is material in any case.", 2: "A representation cannot replace evidence on an estimate; the auditor has already formed its own view of item C." },
          why: "ISA 450 requires a written representation on the uncorrected misstatements with a summary of them included or attached, and requires them and their effect on the opinion to be communicated to those charged with governance.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e4-02-5", type: "mc", marks: 2, diff: 2,
          stem: "If the directors correct none of the four misstatements, what opinion should the auditor give?",
          options: ["Unmodified, as the net effect on profit is below materiality", "Adverse, as item A is material", "Disclaimer, as items C and D are estimates", "Qualified, as item A is material but not pervasive"],
          answer: 3,
          wrong: { 0: "Item A is material on its own and cannot be netted off against item B.", 1: "Item A affects revenue and receivables only, so it is not pervasive.", 2: "Estimates and projections are misstatements the auditor has measured, not a lack of evidence." },
          why: "Item A is a material misstatement of revenue and receivables that is confined to those items, so the opinion is qualified: 'except for' its effects, explained in the Basis for Qualified Opinion section.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
