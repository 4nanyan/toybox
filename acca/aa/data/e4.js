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
        { h: "Collect them all", t: "The auditor **accumulates** every misstatement found, except those **clearly trivial**, and asks management to **correct** them." },
        { h: "If management will not", t: "The auditor asks **why**, considers the reasons, and evaluates whether the uncorrected misstatements are **material**, alone or together." },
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
        { wrong: "Only factual misstatements count.", right: "Judgemental and projected misstatements are evaluated too." }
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
      rev: []
    },
    {
      id: "e4a-02", o: "e4a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO are reasons for performing an overall review of the financial statements at the end of an audit?",
      options: ["To check the statements as a whole are consistent with the auditor's understanding of the entity", "To identify risks of material misstatement that were not recognised earlier", "To set the audit fee for the next year", "To replace the detailed testing of balances", "To agree the timetable for the interim audit"],
      answer: [0, 1],
      wrong: { 2: "Fees are not the purpose of the review.", 3: "The review complements detailed testing; it does not replace it.", 4: "The interim audit has already happened, and timetables are not the purpose." },
      why: "The overall review checks that the statements make sense as a whole and may reveal risks not recognised earlier, which then need more work.",
      rev: []
    },
    {
      id: "e4a-03", o: "e4a", type: "mc", marks: 2, diff: 2,
      stem: "At the final review of Brayford Co, analytical procedures reveal a risk of material misstatement in payroll that was not identified at planning. What must the auditor do?",
      options: ["Note it for next year's audit", "Revise the risk assessment and perform further procedures", "Sign the report, as payroll was already tested", "Ask management to sign a representation instead"],
      answer: 1,
      wrong: { 0: "A risk found now affects this year's opinion and must be dealt with now.", 2: "Earlier testing did not address the newly found risk.", 3: "A representation cannot replace the evidence needed." },
      why: "ISA 520 says that if final analytical procedures identify a previously unrecognised risk, the auditor revises the risk assessment and modifies the planned procedures.",
      rev: []
    },
    {
      id: "e4a-04", o: "e4a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. If every balance has been tested, the financial statements cannot be misleading as a whole.\n2. The overall review helps the auditor form an opinion on the statements as a whole.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: presentation and disclosure can mislead even if balances are right.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: that is the review's purpose." },
      why: "Correct balances can still be presented or disclosed in a misleading way, so the auditor reviews the statements as a whole before forming the opinion.",
      rev: []
    },
    {
      id: "e4a-05", o: "e4a", type: "mc", marks: 2, diff: 3,
      stem: "At the final review, the auditor of Cotterill Co concludes that evidence on a material inventory balance is not sufficient, and no further evidence can be obtained. The possible effect is not pervasive. What opinion follows?",
      options: ["Unmodified", "Adverse", "Qualified, for an inability to obtain evidence", "Disclaimer of opinion"],
      answer: 2,
      wrong: { 0: "Without sufficient evidence on a material item, an unmodified opinion is not possible.", 1: "Adverse is for misstatement found, not missing evidence.", 3: "A disclaimer is for possible effects that are pervasive." },
      why: "If sufficient appropriate evidence cannot be obtained, the opinion is modified. Material but not pervasive possible effects lead to a qualified opinion.",
      rev: []
    },
    {
      id: "e4a-06", o: "e4a", type: "mc", marks: 2, diff: 1,
      stem: "Which ISA requires the auditor to perform analytical procedures near the end of the audit to help form an overall conclusion?",
      options: ["ISA 315", "ISA 520", "ISA 530", "ISA 580"],
      answer: 1,
      wrong: { 0: "ISA 315 covers identifying and assessing risks.", 2: "ISA 530 covers audit sampling.", 3: "ISA 580 covers written representations." },
      why: "ISA 520 Analytical Procedures requires them near the end of the audit to help decide whether the statements are consistent with the auditor's understanding.",
      rev: []
    },
    {
      id: "e4a-07", o: "e4a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the overall review true or false?",
      rows: ["It may lead to more audit work before the report is signed", "It is done only on audits of listed companies", "It considers whether the statements fit the auditor's knowledge of the business", "It is performed before planning begins"],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "The overall review is required on every audit, at the end, and checks the statements against the auditor's knowledge; it may reveal gaps that need more work.",
      rev: []
    },
    {
      id: "e4a-08", o: "e4a", type: "mc", marks: 2, diff: 2,
      stem: "Who must be satisfied, through review of the audit documentation and discussion with the team, that sufficient appropriate evidence supports the report before it is dated?",
      options: ["The audit senior", "The client's finance director", "The engagement partner", "The audit committee chair"],
      answer: 2,
      wrong: { 0: "The senior reviews assistants' work but does not take responsibility for the report.", 1: "The finance director is client management, not part of the audit.", 3: "The audit committee oversees reporting but does not sign off the audit." },
      why: "ISA 220 makes the engagement partner responsible for being satisfied, through review, that the evidence supports the conclusions and the report before it is dated.",
      rev: []
    },
    {
      id: "e4a-09", o: "e4a", type: "mc", marks: 2, diff: 2,
      stem: "Gross margin at Pendlebury Co rose from 22% to 31% this year, while the business and its prices stayed much the same. Why does this matter at the final review?",
      options: ["It shows the business is doing well", "It is a change the auditor did not expect, which may point to misstatement", "It means materiality must be halved", "It proves inventory has been counted correctly"],
      answer: 1,
      wrong: { 0: "An unexplained jump is a warning sign, not proof of good performance.", 2: "Materiality is not set by changes in margin.", 3: "A margin rise may point to overstated inventory, the opposite of proof." },
      why: "Final analytical review looks for changes that do not fit the auditor's understanding. An unexplained margin rise may mean overstated inventory or understated costs.",
      rev: []
    },
    {
      id: "e4a-10", o: "e4a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a purpose of the overall review at the end of the audit?",
      options: ["Deciding whether the evidence obtained is sufficient and appropriate", "Checking the statements make sense as a whole", "Considering whether risk assessments need revising", "Designing the tests of controls for the interim audit"],
      answer: 3,
      wrong: { 0: "This is the review's central purpose.", 1: "This is a purpose: the statements are seen as a whole.", 2: "This is a purpose: new risks lead to more work." },
      why: "Tests of controls are designed at planning and done at the interim audit; the overall review comes at completion.",
      rev: []
    },
    {
      id: "e4a-11", o: "e4a", type: "mr", marks: 2, diff: 3,
      stem: "The audit manager of Swaledale Co is reviewing the file before the partner sees it. Which TWO matters should the manager be checking?",
      options: ["Whether the conclusions reached are supported by the work done", "Whether significant matters have been followed up and resolved", "Whether the client's share price has risen", "Whether the client's staff enjoyed the audit", "Whether the audit was finished under budget"],
      answer: [0, 1],
      wrong: { 2: "Share price movements are not a review matter.", 3: "Staff satisfaction does not bear on the evidence.", 4: "Budget matters to the firm but not to whether the evidence is sufficient." },
      why: "File reviews check that work supports conclusions and that significant matters are resolved, so the evidence is sufficient before the report is signed.",
      rev: []
    },
    {
      id: "e4a-12", o: "e4a", type: "mc", marks: 2, diff: 1,
      stem: "The overall review is carried out ________.\nWhich words correctly complete this sentence?",
      options: ["at the end of the audit, before the report is signed", "before the engagement is accepted", "after the report has been issued", "only if the client asks for it"],
      answer: 0,
      wrong: { 1: "Acceptance comes long before any evidence exists.", 2: "After the report it is too late to affect the opinion.", 3: "It is a requirement of the ISAs, not a client option." },
      why: "The overall review is a completion procedure, performed once fieldwork is done and before the auditor's report is signed.",
      rev: []
    },
    {
      id: "e4a-13", o: "e4a", type: "mc", marks: 2, diff: 3,
      stem: "Errors found in a sample of purchases at Wetherall Co suggest a control failed for six months. What should the overall review consider?",
      options: ["Nothing, if the sample errors were corrected", "Whether more misstatements may exist, so the evidence may not be sufficient", "Only the errors in the sample", "Whether to lower the audit fee"],
      answer: 1,
      wrong: { 0: "Correcting the sample errors does not deal with others that may exist.", 2: "A control failure suggests errors beyond the sample.", 3: "The fee is irrelevant to the evidence." },
      why: "Misstatements that point to a control failure may mean others remain undetected; the auditor considers whether more evidence is needed.",
      rev: []
    },
    {
      id: "e4a-14", o: "e4a", type: "match", marks: 2, diff: 2,
      stem: "For each result of the overall review of Lanchester Co, what should the auditor do?",
      rows: ["All evidence sufficient; statements consistent with knowledge", "A new risk found; more evidence can be obtained", "Evidence on a material balance cannot be obtained"],
      cols: ["Proceed to the report", "Perform further procedures", "Modify the opinion"],
      answer: [0, 1, 2],
      why: "Sufficient evidence allows the report to proceed. A new risk calls for more procedures. If evidence cannot be obtained on a material matter, the opinion is modified.",
      rev: []
    },
    {
      id: "e4a-15", o: "e4a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following BEST describes how the overall review reduces audit risk?",
      options: ["It makes the client's controls stronger", "It lowers inherent risk", "It may catch misstatements or gaps in evidence missed in detailed testing", "It removes the need for materiality"],
      answer: 2,
      wrong: { 0: "Controls are the client's; the review does not change them.", 1: "Inherent risk belongs to the client's business and is not lowered by audit work.", 3: "Materiality is still needed to judge the findings." },
      why: "The review is a final check that lowers detection risk: it may reveal misstatements or gaps that detailed work did not, before the opinion is given.",
      rev: []
    },
