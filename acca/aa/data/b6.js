// ACCA AA part B6: Audit planning and documentation. Original content (see acca/tools/FORMAT.md).
(window.ACCA_AA_DATA = window.ACCA_AA_DATA || {}).b6 = {
  lessons: {
    b6a: {
      cap: "Why plan an audit",
      tldr: "Planning points the team at the risky areas, spots problems early and organises people and time so the audit is effective and efficient.",
      icon: "target",
      points: [
        { h: "The aim of planning", t: "ISA 300 asks the auditor to plan the audit so that it is performed in an **effective manner**: enough of the right evidence, gathered without waste." },
        { h: "Attention where it matters", t: "Planning makes sure **important areas** of the financial statements, the ones most likely to be materially misstated, get proper attention." },
        { h: "Problems found early", t: "Good planning helps the auditor **identify and resolve potential problems on a timely basis**, before they threaten the reporting deadline." },
        { h: "The right team", t: "It helps the partner **select team members** with the right skills and experience, and **assign work** to them in line with the risks." },
        { h: "Direction and review", t: "A clear plan makes it easier to **direct and supervise** the team and **review** their work, and to coordinate work done by **experts** or other auditors." },
        { h: "Never finished", t: "Planning is **not a single phase**. It is a continuous process that starts after the previous audit and is **updated** whenever new facts come to light." },
        { h: "Who plans", t: "The **engagement partner** and other **key team members** take part in planning, including the team's discussion of where the statements could be materially misstated." },
        { h: "Scaled to the client", t: "The **nature and extent** of planning vary with the size and complexity of the entity, but even a small, simple audit must be planned." }
      ],
      visual: {
        kind: "flow", title: "What planning brings",
        steps: [
          { h: "Know the risks", t: "Understand the client and where it could go wrong" },
          { h: "Focus the work", t: "Put effort on the risky, material areas" },
          { h: "Organise people", t: "Choose the team, experts and timetable" },
          { h: "Supervise and review", t: "Direct the team against a clear plan" },
          { h: "Effective audit", t: "Enough evidence, on time, without waste" }
        ]
      },
      terms: [
        { t: "Audit planning", d: "Setting the overall strategy for an audit and developing the detailed plan of work, kept up to date as the audit goes on." },
        { t: "Effective audit", d: "An audit that gathers sufficient appropriate evidence to reduce audit risk to an acceptably low level." },
        { t: "Engagement team discussion", d: "A meeting of the partner and key team members, during planning, about how and where the financial statements could be materially misstated." }
      ],
      example: {
        scenario: "Last year the audit of Harlow Brickworks Co ran three weeks late: nobody noticed until fieldwork that the client had a complex new pension scheme, and an actuarial expert had to be found at short notice.",
        steps: [
          "Planning would have included updating the understanding of the client, which should have found the new pension scheme.",
          "A pension scheme is a complex, judgemental area, so it would have been flagged as a risk needing focused work.",
          "The need for an expert would have been spotted early, and one booked to fit the timetable.",
          "The team could then have been given clear tasks and deadlines, with review planned in."
        ],
        answer: "Proper planning would have found the issue early, arranged the expert and kept the audit on time: the benefits ISA 300 describes."
      },
      traps: [
        { wrong: "Planning is done once, before fieldwork.", right: "Planning is continuous and is revised whenever new information arises." },
        { wrong: "Small or repeat audits need no plan.", right: "Every audit is planned; only the extent varies with size and complexity." },
        { wrong: "Planning removes audit risk.", right: "Planning helps reduce audit risk to an acceptably low level; it can never remove it." }
      ],
      check: {
        q: "According to ISA 300, the auditor plans an audit so that it is performed:",
        options: ["at the lowest possible fee", "in an effective manner", "without any change after fieldwork starts"],
        answer: 1,
        why: "ISA 300's objective is to plan the audit so that it will be performed in an effective manner."
      }
    },
    b6b: {
      cap: "Strategy and plan",
      tldr: "The overall audit strategy sets the scope, timing and direction of the audit; the audit plan turns it into detailed procedures.",
      icon: "layers",
      points: [
        { h: "Overall audit strategy", t: "Sets the **scope, timing and direction** of the audit and guides the development of the detailed audit plan." },
        { h: "Scope", t: "The strategy records the **characteristics of the engagement**: the financial reporting framework, any industry reporting rules, the locations and components to be covered." },
        { h: "Reporting and timing", t: "It sets the **reporting objectives and key dates**: the deadline for the auditor's report and when the auditor will communicate with management and those charged with governance." },
        { h: "Significant factors", t: "It notes the factors that **direct the team's effort**: materiality, preliminary areas of higher risk, significant changes at the client and lessons from the previous audit." },
        { h: "Resources", t: "It decides the **nature, timing and extent of resources**: who is on the team, whether experts are needed, when they will work and the time budget for each area." },
        { h: "Audit plan", t: "More detailed than the strategy, it sets out the **nature, timing and extent** of planned **risk assessment procedures** and **further audit procedures at assertion level**, and other procedures the ISAs require." },
        { h: "Two-way link", t: "The strategy comes first, but the two are **interrelated**: findings while drafting or doing the plan can change the strategy. Both are updated as the audit goes on." },
        { h: "Documented", t: "The auditor documents the strategy, the plan and any **significant changes** to them during the audit, with the **reasons** for the changes." }
      ],
      visual: {
        kind: "compare", title: "Strategy and plan side by side",
        cols: ["Overall audit strategy", "Audit plan"],
        rows: [
          { h: "Purpose", cells: ["Scope, timing and direction", "Detailed procedures to carry it out"] },
          { h: "Level", cells: ["Financial statements as a whole", "Each assertion and area"] },
          { h: "Typical content", cells: ["Materiality, risk areas, team, deadlines", "Tests, sample sizes, timing of each test"] },
          { h: "Order", cells: ["Set first", "Developed from the strategy"] },
          { h: "Changes", cells: ["Updated and reasons documented", "Updated and reasons documented"] }
        ]
      },
      terms: [
        { t: "Overall audit strategy", d: "The document that sets the scope, timing and direction of an audit and guides the detailed audit plan." },
        { t: "Audit plan", d: "The detailed list of the nature, timing and extent of the risk assessment procedures and further audit procedures to be carried out." },
        { t: "Further audit procedures", d: "Tests of controls and substantive procedures performed in response to the assessed risks of material misstatement." },
        { t: "Preliminary engagement activities", d: "Work done at the start of an audit: checking continuance, independence and ethics, and agreeing the terms of engagement." }
      ],
      example: {
        scenario: "Kestrel Ridge Co, a builders' merchant, has opened four branches this year and bought a stake in an overseas supplier. The board wants the auditor's report signed within eight weeks of the year end.",
        steps: [
          "Scope: the strategy records that the new branches and the overseas investment fall within the audit.",
          "Timing: the eight-week deadline and the dates for meeting the audit committee go in the strategy.",
          "Significant factors: inventory at the new branches and the accounting for the investment are preliminary higher-risk areas.",
          "Resources: the strategy decides that extra staff attend branch inventory counts and that an interim visit is needed.",
          "Plan: the audit plan then lists the detailed tests, such as test counts at each branch and how the investment's cost will be checked."
        ],
        answer: "The strategy decides what, when and with whom; the plan lists the procedures that carry the strategy out."
      },
      traps: [
        { wrong: "The plan is the summary and the strategy the detail.", right: "It is the other way round: the plan is the more detailed document." },
        { wrong: "Once set, the strategy is fixed.", right: "Strategy and plan are updated during the audit, and significant changes are documented with reasons." },
        { wrong: "A small entity needs no written plan.", right: "The strategy may be a short memo for a small entity, but an audit plan is still needed." }
      ],
      check: {
        q: "Which document lists the sample sizes for tests of trade payables?",
        options: ["The overall audit strategy", "The audit plan", "The engagement letter"],
        answer: 1,
        why: "The audit plan sets out the nature, timing and extent of further audit procedures, which include the sample sizes."
      }
    },
    b6c: {
      cap: "Interim and final",
      tldr: "Interim work, during the year, covers systems and transactions so far; final work, after the year end, covers balances and completion.",
      icon: "cycle",
      points: [
        { h: "Interim audit", t: "A visit **during the financial year**, before the year end. It concentrates on **understanding the entity**, **systems and controls** and **transactions to date**." },
        { h: "Final audit", t: "A visit **after the year end**, once draft financial statements exist. It concentrates on **year-end balances**, disclosure and **completing the audit**." },
        { h: "Not always both", t: "The ISAs do not require an interim audit. **Larger** entities with tight deadlines often have one; many **small** entities are audited in a single visit after the year end." },
        { h: "Interim work", t: "Typical interim work: updating **systems notes**, **walk-through tests**, **tests of controls**, and **substantive tests of transactions** for the months so far." },
        { h: "Final work", t: "Typical final work: **substantive procedures on year-end balances**, cut-off, **events after the reporting period**, **going concern**, **written representations**, final **analytical review** and forming the **opinion**." },
        { h: "Why timing matters", t: "Some evidence exists **only after the year end**: final balances, later events and the finished statements. So that work cannot be done at an interim visit." }
      ],
      visual: {
        kind: "compare", title: "Two visits compared",
        cols: ["Interim audit", "Final audit"],
        rows: [
          { h: "When", cells: ["During the year", "After the year end"] },
          { h: "Main focus", cells: ["Systems, controls, transactions to date", "Year-end balances and completion"] },
          { h: "Typical work", cells: ["Walk-throughs, tests of controls", "Balances, cut-off, subsequent events"] },
          { h: "Outcome", cells: ["Risks updated, deficiencies reported", "Opinion formed, report signed"] },
          { h: "Required?", cells: ["No, a choice", "Yes, every audit"] }
        ]
      },
      terms: [
        { t: "Interim audit", d: "Audit work carried out during the financial year, before the year end, mainly on systems, controls and transactions to date." },
        { t: "Final audit", d: "Audit work carried out after the year end, mainly on year-end balances, disclosures and completing the audit." },
        { t: "Walk-through test", d: "Following a few transactions through a system from start to end to confirm the auditor's record of the system and its controls." }
      ],
      example: {
        scenario: "Brightwater Mills Co has a 30 June year end. Its auditor visits in March and again in August.",
        steps: [
          "March is before the year end, so it is the interim visit.",
          "In March the team updates the systems notes, walks through the purchases system and tests controls over purchases from July to February.",
          "August is after the year end, so it is the final visit.",
          "In August the team tests year-end receivables and payables, checks cut-off at 30 June, reviews events after the year end and obtains written representations."
        ],
        answer: "The interim visit covers systems and transactions to date; the final visit covers the 30 June balances and completes the audit."
      },
      traps: [
        { wrong: "Every audit has an interim visit.", right: "An interim audit is a choice, common for larger clients; many small audits have only a final visit." },
        { wrong: "Controls are tested only at the final audit.", right: "Tests of controls are usually done at the interim visit, though they can be done later." },
        { wrong: "The opinion can be formed at the interim.", right: "The opinion needs the year-end evidence and completion work done at the final audit." }
      ],
      check: {
        q: "Reviewing events after the reporting period is part of which visit?",
        options: ["The interim audit", "The final audit", "The acceptance visit"],
        answer: 1,
        why: "Events after the reporting period can only be reviewed after the year end, so the work belongs to the final audit."
      }
    },
    b6d: {
      cap: "The interim visit",
      tldr: "The interim visit updates the auditor's understanding, records and tests controls, tests transactions so far and flags risks early.",
      icon: "search",
      points: [
        { h: "Update the understanding", t: "The team updates its knowledge of the **entity and its environment**, reading management accounts and minutes and asking about changes." },
        { h: "Record systems", t: "It **documents or updates** the accounting systems and controls and confirms them with **walk-through tests**, which show whether controls are **implemented**." },
        { h: "Test controls", t: "Where the auditor plans to rely on controls, **tests of controls** are done on transactions from the start of the year to the interim date." },
        { h: "Test transactions so far", t: "Some **substantive testing** of transactions to date can be done early, for example vouching non-current asset additions or payroll for the first months." },
        { h: "Spot risks early", t: "**Analytical procedures** on management accounts and discussion with management reveal **risk areas** and accounting issues to plan for at the final audit." },
        { h: "Report deficiencies early", t: "Control **deficiencies** found are reported to management soon after the visit, so they can be **fixed before the year end**." },
        { h: "Some balances early", t: "Where controls are strong, a balance such as receivables may be **confirmed before the year end** and then **rolled forward** to the year-end figure at the final audit." },
        { h: "The benefit", t: "Work moved forward **eases the pressure** after the year end and helps meet tight reporting deadlines." }
      ],
      visual: {
        kind: "flow", title: "Work at the interim visit",
        steps: [
          { h: "Update understanding", t: "Changes, management accounts, minutes" },
          { h: "Record systems", t: "Notes, flowcharts, walk-throughs" },
          { h: "Test controls", t: "Transactions from the start of the year" },
          { h: "Early substantive tests", t: "Transactions to date" },
          { h: "Report and replan", t: "Deficiencies to management; risks into the final plan" }
        ]
      },
      terms: [
        { t: "Test of control", d: "An audit procedure that checks whether a control operated effectively throughout the period tested." },
        { t: "Substantive procedure", d: "An audit procedure that looks directly for material misstatement in transactions, balances or disclosures." },
        { t: "Report to management", d: "A letter from the auditor to the client describing deficiencies in internal control, their possible effects and recommendations." },
        { t: "Roll-forward", d: "Work at the final audit that carries evidence obtained before the year end through to the year-end figure." }
      ],
      example: {
        scenario: "At the October interim visit to Ashcombe Hotels Co (year end 31 December), the team reads the monthly management accounts and sees that room revenue is up 4% but receivables have nearly doubled. It also learns that a new booking system went live in July.",
        steps: [
          "Understanding: the new booking system is a significant change, so it is recorded and walked through.",
          "Controls: controls over both the old and the new systems are tested, as each operated for part of the year.",
          "Analytical review: receivables rising far faster than revenue points to a risk over recoverability or cut-off.",
          "Planning: more year-end work on receivables is put into the final audit plan.",
          "Reporting: any control deficiency found in the new system is reported to management now."
        ],
        answer: "The interim visit records the new system, tests controls over both systems, flags receivables as a risk for the final audit and reports deficiencies early."
      },
      traps: [
        { wrong: "Interim work is only about controls.", right: "Substantive tests of transactions to date and analytical review are also done at the interim." },
        { wrong: "A walk-through proves a control works all year.", right: "A walk-through confirms the system and that a control is implemented; operating effectiveness needs tests of controls." },
        { wrong: "Deficiencies are reported only with the auditor's report.", right: "They are reported to management soon after the interim so they can be fixed in time." }
      ],
      check: {
        q: "Which procedure would usually be done at an interim visit?",
        options: ["Testing controls over purchases to date", "Obtaining written representations", "Reviewing the final draft statements"],
        answer: 0,
        why: "Tests of controls on transactions so far are typical interim work; the other two need the year end to have passed."
      }
    },
    b6e: {
      cap: "From interim to final",
      tldr: "Good interim results allow less substantive work at the final audit; deficiencies mean more, and all evidence must reach the year end.",
      icon: "arrows",
      points: [
        { h: "Effective controls", t: "If tests of controls show controls **operated effectively**, the auditor can **rely** on them and **reduce** substantive work at the final audit, for example with smaller samples." },
        { h: "Deficient controls", t: "If controls failed, the auditor cannot rely on them: control risk is high, so **more substantive work** follows: **larger samples**, more work **at the year end** and less reliance on analytical evidence." },
        { h: "Always some substantive work", t: "However good the controls, the auditor still performs **substantive procedures for each material** class of transactions, balance and disclosure." },
        { h: "Rolling forward controls", t: "Controls tested at the interim give evidence only **up to the test date**. For the rest of the year the auditor asks about **changes** and obtains **further evidence**, more as the period left grows longer." },
        { h: "Rolling forward balances", t: "Substantive work done before the year end needs **further procedures for the remaining period**, such as cut-off tests and analysis of movements, to link it to the year-end figure." },
        { h: "Misstatements found", t: "Errors found at the interim make the auditor **reassess the risks**: they may show a wider control failure and lead to more testing at the final audit." },
        { h: "Update the plan", t: "Interim results feed back into the **strategy and plan**, and may even change **materiality**. Changes are documented with reasons." }
      ],
      visual: {
        kind: "flow", title: "How the interim changes the final",
        steps: [
          { h: "Interim tests", t: "Controls and transactions to date" },
          { h: "Evaluate results", t: "Effective, or deficiencies and errors found" },
          { h: "Reassess risk", t: "Control risk low or high" },
          { h: "Revise the plan", t: "Less or more substantive work, timing set" },
          { h: "Roll forward", t: "Cover interim date to year end" }
        ]
      },
      terms: [
        { t: "Control risk", d: "The risk that a material misstatement would not be prevented, or detected and corrected, on time by the entity's internal control." },
        { t: "Reliance on controls", d: "Using evidence that controls operated effectively to reduce the amount of substantive testing." },
        { t: "Intervening period", d: "The time between the date of interim testing and the year end." }
      ],
      example: {
        scenario: "At the August interim of Dunmore Freight Co (year end 31 December), purchase invoices were all matched to goods received notes and approved. But a third of sales credit notes tested had no approval.",
        steps: [
          "Purchases: controls operated effectively, so the auditor can rely on them and reduce substantive testing of purchases and payables.",
          "Roll-forward: at the final audit the auditor asks whether purchase controls changed after August and tests them for September to December if reliance is to cover the whole year.",
          "Credit notes: the control failed, so control risk over revenue and receivables is high.",
          "Response: more substantive work on credit notes and receivables at the year end, with larger samples, including credit notes issued after the year end.",
          "Reporting: the deficiency is reported to management, and the plan is updated with reasons."
        ],
        answer: "Less substantive work on purchases (with roll-forward of the controls), more on revenue and receivables, and an updated plan."
      },
      traps: [
        { wrong: "Strong controls mean no substantive testing.", right: "Each material area still needs some substantive procedures." },
        { wrong: "Interim tests cover the whole year.", right: "They cover the period to the test date; the remaining period needs further evidence." },
        { wrong: "A deficiency means the audit must be refused.", right: "It usually means more substantive work and a report to management." }
      ],
      check: {
        q: "Tests of controls at the interim show a control failed. What usually follows at the final audit?",
        options: ["Smaller samples", "More substantive testing", "No change to the plan"],
        answer: 1,
        why: "A failed control means control risk is high and the auditor cannot rely on it, so more substantive work is needed."
      }
    },
    b6f: {
      cap: "Working papers",
      tldr: "Working papers record the evidence for the opinion and show the ISAs were followed, clearly enough for an outside auditor to follow.",
      icon: "book",
      points: [
        { h: "Why document", t: "ISA 230: documentation is evidence of the **basis for the auditor's conclusions** and evidence that the audit was **planned and performed in line with the ISAs** and the law." },
        { h: "Other uses", t: "It helps the team **plan and perform** the audit, lets seniors **direct, supervise and review**, makes the team **accountable**, records matters for **future audits**, and supports **quality reviews and inspections**." },
        { h: "The test", t: "Documentation should let an **experienced auditor with no previous connection** to the audit understand what was done, the **results and evidence**, and the **significant matters and judgements**." },
        { h: "On every working paper", t: "Client name, **period end**, subject, an **index reference**, the **objective** of the work, who **prepared** it and when, who **reviewed** it and when." },
        { h: "The work itself", t: "The **work done** and its source, the **identifying characteristics** of items tested (such as invoice numbers), the **results**, a **conclusion** and **cross-references**." },
        { h: "Significant matters", t: "Record **significant matters**, discussions of them with management or those charged with governance (what, when, with whom), any inconsistency with a final conclusion and how it was resolved, and any departure from an ISA requirement." },
        { h: "Permanent and current file", t: "The **permanent file** holds matters of continuing importance (engagement letter, constitution, loan agreements, systems notes). The **current file** holds this year's work (strategy, plan, tests, representations)." },
        { h: "Form", t: "Working papers may be on **paper or electronic**. Superseded drafts, notes of preliminary thinking and duplicate documents **need not** be kept." }
      ],
      visual: {
        kind: "compare", title: "The two audit files",
        cols: ["Permanent file", "Current file"],
        rows: [
          { h: "Holds", cells: ["Matters of continuing importance", "This year's audit work"] },
          { h: "Examples", cells: ["Engagement letter, constitution, leases", "Strategy, plan, tests, representations"] },
          { h: "Also", cells: ["Loan agreements, systems notes", "Draft statements, review notes cleared"] },
          { h: "Updated", cells: ["When something changes", "Every year, new file"] }
        ]
      },
      terms: [
        { t: "Audit documentation", d: "The record of the audit procedures performed, the evidence obtained and the conclusions the auditor reached." },
        { t: "Working paper", d: "One document within the audit file, recording a piece of audit work." },
        { t: "Permanent audit file", d: "The file of matters that stay relevant from one audit to the next." },
        { t: "Current audit file", d: "The file of documentation for this year's audit only." },
        { t: "Experienced auditor", d: "A person with practical audit experience and a reasonable understanding of audit processes, the ISAs and the client's industry, used as the test for documentation." }
      ],
      example: {
        scenario: "A trainee at Varley Ashby & Co writes a working paper: 'Checked sales invoices, all fine.' It has no date, no sign-off and no reference.",
        steps: [
          "Objective missing: what was the test meant to show, for example occurrence of revenue?",
          "Identifying characteristics missing: which invoices, by number, and how were they chosen?",
          "Work and results missing: what each invoice was agreed to, and any exceptions found.",
          "Conclusion missing: was the objective met?",
          "Header missing: client, period end, index reference, preparer and date, reviewer and date."
        ],
        answer: "The paper fails the experienced auditor test; it must show objective, items tested, work, results, conclusion and sign-offs."
      },
      traps: [
        { wrong: "Working papers are the client's records.", right: "They belong to the audit firm and are no substitute for the client's accounting records." },
        { wrong: "Oral explanations can stand in for documentation.", right: "Oral explanations alone are not enough support; they may clarify what is written." },
        { wrong: "Every draft must be kept.", right: "Superseded drafts and preliminary notes need not be kept." }
      ],
      check: {
        q: "Which file would normally hold the client's long-term loan agreement?",
        options: ["The current file", "The permanent file", "The engagement partner's personal file"],
        answer: 1,
        why: "A loan agreement stays relevant for several years, so it is kept on the permanent file."
      }
    },
    b6g: {
      cap: "Keeping files safe",
      tldr: "Files are assembled within 60 days of the report, then kept safe, unchanged and retrievable for at least five years.",
      icon: "lock",
      points: [
        { h: "The firm's property", t: "Audit working papers **belong to the audit firm**. It may share parts with the client at its **discretion**, as long as this does not harm its independence or the validity of the work." },
        { h: "Assembly", t: "The final audit file is assembled **on a timely basis**: ISQM 1 sets this as ordinarily **no more than 60 days** after the date of the auditor's report." },
        { h: "No deletion after assembly", t: "Once the file is assembled, **nothing is deleted or discarded** before the end of the retention period." },
        { h: "Later changes", t: "If something must be **added or changed** after assembly, the auditor records the **reasons**, **who** made it and **when**, and who reviewed it." },
        { h: "Retention", t: "Files are kept for **no shorter than five years** from the date of the auditor's report, or the later **group auditor's report**. Local **law** may require longer." },
        { h: "Five aims", t: "The firm's policies protect the documentation's **confidentiality**, **safe custody**, **integrity**, **accessibility** and **retrievability**." },
        { h: "Electronic files", t: "**Passwords** and access rights limited to the team, **encryption** of laptops and transfers, regular **back-ups** and locking of papers once **signed off**." },
        { h: "Paper files", t: "Kept in **locked** storage, never left unattended at the client, with sign-out records; destroyed **securely** once the retention period ends." }
      ],
      visual: {
        kind: "flow", title: "The life of an audit file",
        steps: [
          { h: "Report signed", t: "The date of the auditor's report starts the clock" },
          { h: "Assemble", t: "File completed within about 60 days" },
          { h: "Lock", t: "No deletion; any change recorded with reasons" },
          { h: "Retain", t: "At least five years, longer if law says" },
          { h: "Destroy securely", t: "Only after the retention period" }
        ]
      },
      terms: [
        { t: "Assembly of the final audit file", d: "Putting the completed audit documentation in order after the auditor's report, an administrative step that adds no new audit work." },
        { t: "Retention period", d: "The time for which audit documentation must be kept, ordinarily at least five years from the date of the auditor's report." },
        { t: "Confidentiality", d: "Keeping client information private and using it only for the purpose it was given." }
      ],
      example: {
        scenario: "The audit report of Saffron Lane Bakeries Co was signed on 10 April 2026. On 20 May the manager finds a missing sign-off and a draft memo she no longer needs.",
        steps: [
          "Assembly deadline: 60 days after 10 April is 9 June 2026 (20 days left in April, 31 in May, 9 in June).",
          "On 20 May the file is still being assembled, so the superseded draft may be discarded and the missing sign-off added as an administrative change.",
          "After assembly nothing may be deleted, and any addition must record who made it, when and why.",
          "Retention: the file is kept until at least 10 April 2031, five years after the report date."
        ],
        answer: "Assemble by 9 June 2026; keep the file safe, unchanged and retrievable until at least 10 April 2031."
      },
      traps: [
        { wrong: "Retention runs from the year end.", right: "It runs from the date of the auditor's report (or the later group auditor's report)." },
        { wrong: "Assembly is a chance to do missing tests.", right: "Assembly is administrative; new audit work after the report needs its own documentation of reasons." },
        { wrong: "The client owns the working papers.", right: "They are the audit firm's property." }
      ],
      check: {
        q: "For how long, at least, must audit documentation ordinarily be kept?",
        options: ["Two years from the year end", "Five years from the date of the auditor's report", "Ten years from the date of the engagement letter"],
        answer: 1,
        why: "ISQM 1 sets a retention period of ordinarily no shorter than five years from the date of the auditor's report."
      }
    }
  },
  questions: [
    // b6a: why plan
    {
      id: "b6a-01", o: "b6a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is a benefit of audit planning described in ISA 300 Planning an Audit of Financial Statements?",
      options: [
        "It guarantees that any fraud at the client will be found during fieldwork",
        "It makes later changes to the audit unnecessary",
        "It helps the auditor give proper attention to important areas",
        "It allows the client to decide which areas are tested"
      ],
      answer: 2,
      wrong: { 0: "No audit can guarantee finding fraud; planning only helps reduce audit risk.", 1: "Planning is continuous and the plan is updated when new facts arise.", 3: "The auditor, not the client, decides the scope and focus of testing." },
      why: "ISA 300 lists benefits of planning: proper attention to important areas, timely identification of problems, a well-organised audit, a suitable team and effective direction and review.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6a-02", o: "b6a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are benefits of adequate audit planning?",
      options: [
        "Potential problems are identified and resolved on a timely basis",
        "Audit risk is reduced to zero",
        "Team members with suitable skills are assigned to the work",
        "Risk assessment can be skipped for repeat clients",
        "The audit fee cannot change once agreed"
      ],
      answer: [0, 2],
      wrong: { 1: "Audit risk can only be reduced to an acceptably low level, never to zero.", 3: "Risk assessment is required on every audit, new or repeat.", 4: "Planning helps control cost but does not fix the fee." },
      why: "ISA 300 says planning helps identify and resolve problems in time and helps the partner select and assign team members with suitable capabilities.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6a-03", o: "b6a", type: "mc", marks: 2, diff: 1,
      stem: "Consider these statements about audit planning.\n1. Planning is a separate phase that is finished before any testing begins.\n2. Planning continues throughout the audit and is revised when new information arises.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: planning is not a discrete phase.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: planning is continuous and iterative." },
      why: "ISA 300 describes planning as a continual and iterative process that starts after the previous audit and continues until the current one is complete.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6a-04", o: "b6a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about audit planning true or false?",
      rows: [
        "Planning is needed only for audits of listed companies",
        "The engagement partner should take part in planning",
        "The extent of planning depends on the size and complexity of the entity",
        "Planning includes a team discussion of where the statements could be materially misstated"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 0],
      why: "Every audit is planned, with the extent scaled to the entity. The partner and key team members are involved, and the engagement team discussion of susceptibility to material misstatement takes place during planning.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6a-05", o: "b6a", type: "mc", marks: 2, diff: 2,
      stem: "Tobias Wren, an audit junior, says: 'Fenmoor Dairies Co is small and nothing has changed since last year, so we can skip planning and just repeat last year's tests.' Which reply is correct?",
      options: [
        "He is right: repeat audits of small entities need no planning",
        "He is right, as long as the partner signs and dates last year's plan again",
        "Planning is still needed, though it may be simpler for a small client",
        "Planning is needed only if the client asks for a new approach"
      ],
      answer: 2,
      wrong: { 0: "ISA 300 applies to every audit; only its extent varies.", 1: "Re-signing an old plan skips updating the understanding, risks and materiality for this year.", 3: "Planning is the auditor's duty, not something the client chooses." },
      why: "ISA 300 requires every audit to be planned. For a small, unchanged client the strategy and plan can be brief, but they must reflect this year's facts and risks.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6a-06", o: "b6a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a benefit of audit planning?",
      options: [
        "It helps the audit to be properly organised and managed",
        "It ensures the auditor's report will be unmodified",
        "It helps the direction and supervision of the team",
        "It helps coordinate work done by auditor's experts"
      ],
      answer: 1,
      wrong: { 0: "A well-organised and managed audit is a benefit ISA 300 names.", 2: "Planning helps the partner direct and supervise the team.", 3: "Coordinating experts and other auditors is a planning benefit." },
      why: "Planning makes the audit effective; it cannot decide the outcome. The opinion depends on the evidence, which may show material misstatement and lead to a modified report.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6a-07", o: "b6a", type: "mc", marks: 2, diff: 1,
      stem: "Adequate planning helps the engagement partner with the ________ of engagement team members and the review of their work.\nWhich words correctly complete this sentence?",
      options: ["appointment and dismissal", "pay and appraisal", "recruitment and training", "direction and supervision"],
      answer: 3,
      wrong: { 0: "Appointing and dismissing staff is a firm's personnel matter, not a planning benefit.", 1: "Pay and appraisal are human resources matters outside ISA 300.", 2: "Recruitment and training belong to the firm's quality management, not to planning one audit." },
      why: "ISA 300 says planning assists the proper direction and supervision of team members and the review of their work.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6a-08", o: "b6a", type: "mc", marks: 2, diff: 2,
      stem: "Last year the audit of Pemberton Tiles Co overran because a property valuer was booked only after fieldwork had started. Which planning benefit would most directly have prevented this?",
      options: [
        "Coordinating the work of experts in good time",
        "Agreeing the audit fee before fieldwork",
        "Obtaining written representations early",
        "Lowering materiality for property"
      ],
      answer: 0,
      wrong: { 1: "The fee does not decide when an expert is available.", 2: "Written representations are obtained near the end of the audit and do not involve experts.", 3: "A lower materiality would increase work, not book the valuer earlier." },
      why: "Planning decides the resources needed, including experts, and when they will be used, so the valuer would have been arranged before fieldwork.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6a-09", o: "b6a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are likely results of poor audit planning?",
      options: [
        "Time is wasted on areas with little risk",
        "Detection risk becomes lower",
        "High-risk areas get too little audit work",
        "Inherent risk at the client rises",
        "The directors lose responsibility for the statements"
      ],
      answer: [0, 2],
      wrong: { 1: "Poor planning raises detection risk, as work may miss misstatements.", 3: "Inherent risk belongs to the client's business; the auditor's planning does not change it.", 4: "The directors are always responsible for the financial statements." },
      why: "Without planning, effort is spread without regard to risk: low-risk areas are over-audited and risky areas under-audited, so the audit is both inefficient and less effective.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6a-10", o: "b6a", type: "mc", marks: 2, diff: 1,
      stem: "Who should be involved in planning an audit?",
      options: [
        "The client's finance director and the audit junior",
        "The audit committee alone",
        "The engagement partner and other key team members",
        "The firm's most junior staff, to save cost"
      ],
      answer: 2,
      wrong: { 0: "The client's staff do not plan the audit, and a junior lacks the experience to lead it.", 1: "The audit committee oversees the auditor but does not plan the audit.", 3: "Planning needs experienced judgement, so seniors must take part." },
      why: "ISA 300 requires the engagement partner and other key members of the team to be involved in planning, drawing on their experience.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6a-11", o: "b6a", type: "mc", marks: 2, diff: 2,
      stem: "During fieldwork at Quillan Chemicals Co, the audit senior learns that the company has lost its largest customer. What should happen to the audit planning?",
      options: [
        "Nothing, as planning was completed before fieldwork",
        "The strategy and plan are updated, with the changes and reasons recorded",
        "The plan is updated quietly, but the change need not be documented on file",
        "The audit stops until next year's planning meeting"
      ],
      answer: 1,
      wrong: { 0: "Planning is continuous; new facts must be reflected.", 2: "ISA 300 requires significant changes, and the reasons, to be documented.", 3: "There is no reason to stop; the auditor replans and continues." },
      why: "Losing a major customer may raise going concern and other risks. ISA 300 requires the strategy and plan to be updated and significant changes documented with the reasons.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6a-12", o: "b6a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. Planning helps the auditor perform the audit in an effective manner.\n2. Planning helps the auditor keep the cost of the audit under control.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: focusing on risk avoids wasted time.", 1: "Statement 1 is also correct: it is ISA 300's objective.", 3: "Both statements are correct." },
      why: "Planning makes the audit effective (the right evidence) and efficient (no wasted effort), which also keeps cost under control.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6a-13", o: "b6a", type: "match", marks: 2, diff: 2,
      stem: "Match each problem on an audit to the planning step that would best prevent it.",
      rows: [
        "No one on the team understands the client's new IT system",
        "The audit committee meeting is missed because work is late",
        "Revenue, the riskiest area, receives very little testing"
      ],
      cols: ["Choosing the team", "Setting the timetable", "Focusing on risk areas"],
      answer: [0, 1, 2],
      why: "Planning matches skills to the client (team), sets deadlines and reporting dates (timetable) and directs effort to areas with higher risk of material misstatement.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6a-14", o: "b6a", type: "mc", marks: 2, diff: 3,
      stem: "Ollerton Print Co has the same auditor as last year, and the terms of engagement and independence have already been confirmed for this year. Which of the following should the auditor carry out first?",
      options: [
        "Agreeing samples of year-end receivables",
        "Signing the auditor's report",
        "Testing controls over the sales system for the year so far",
        "Updating the understanding of the entity and its risks"
      ],
      answer: 3,
      wrong: { 0: "Testing year-end balances comes after planning and the year end.", 1: "The report is signed at the very end of the audit.", 2: "Tests of controls are further audit procedures chosen after the risks are assessed." },
      why: "Once the preliminary engagement activities (continuance, ethics and terms) are done, planning updates the auditor's understanding of the entity and assesses risks; the strategy, plan and further procedures follow from that.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6a-15", o: "b6a", type: "mc", marks: 2, diff: 3,
      stem: "Why is planning described as an iterative process?",
      options: [
        "Because it is done by many people at once",
        "Because it is repeated in exactly the same way each year, using the same tests",
        "Because later findings can send the auditor back to change earlier plans",
        "Because the client reviews each stage of the plan"
      ],
      answer: 2,
      wrong: { 0: "Several people may plan, but iterative refers to revisiting the plan.", 1: "Each year's plan reflects that year's risks; it is not a copy.", 3: "The client does not review the auditor's plan." },
      why: "Unexpected events, changed conditions or evidence found during the audit can lead the auditor to revise the strategy and plan, so planning loops back on itself.",
      rev: ['solve', 'fact']
    },

    // b6b: strategy and plan
    {
      id: "b6b-01", o: "b6b", type: "match", marks: 2, diff: 2,
      stem: "Would each item normally be set out in the overall audit strategy or in the audit plan?",
      rows: [
        "Materiality for the financial statements as a whole",
        "The substantive procedures to test that receivables exist",
        "The deadline for reporting to the audit committee",
        "Sample sizes for testing purchase invoices"
      ],
      cols: ["Overall audit strategy", "Audit plan"],
      answer: [0, 1, 0, 1],
      why: "The strategy sets scope, timing and direction, including materiality and reporting dates. The plan sets the nature, timing and extent of procedures, including tests and sample sizes.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6b-02", o: "b6b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is set out in the audit plan rather than the overall audit strategy?",
      options: [
        "The financial reporting framework the client uses to prepare its statements",
        "Whether an IT specialist joins the team",
        "The date the auditor's report is due",
        "The nature, timing and extent of further audit procedures"
      ],
      answer: 3,
      wrong: { 0: "The reporting framework is part of the engagement's characteristics in the strategy.", 1: "Resources, including specialists, are decided in the strategy.", 2: "Reporting deadlines are part of the strategy's reporting objectives and timing." },
      why: "ISA 300: the audit plan includes the nature, timing and extent of risk assessment procedures and of further audit procedures at assertion level.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6b-03", o: "b6b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are matters about resources that belong in the overall audit strategy?",
      options: [
        "The detailed steps of the cut-off test",
        "Whether a valuation expert is needed",
        "The results of last week's tests of controls",
        "The budgeted hours for each audit area",
        "The client's list of year-end receivables"
      ],
      answer: [1, 3],
      wrong: { 0: "Detailed test steps belong in the audit plan.", 2: "Results of tests are recorded in working papers, not set in the strategy.", 4: "A client list is audit evidence or a population to test, not a resource decision." },
      why: "The strategy decides the nature, timing and extent of resources: which specialists, how many hours and how resources are managed and supervised.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6b-04", o: "b6b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. The overall audit strategy is normally set before the detailed audit plan.\n2. Work on the audit plan may lead the auditor to change the overall audit strategy.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: the two are interrelated.", 1: "Statement 1 is also correct: the strategy guides the plan.", 3: "Both statements are correct." },
      why: "The strategy guides the development of the plan, but the two are closely interrelated, so a change in one may lead to a change in the other.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6b-05", o: "b6b", type: "mc", marks: 2, diff: 1,
      stem: "The audit plan is ________ than the overall audit strategy.\nWhich words correctly complete this sentence?",
      options: ["less detailed", "more detailed", "broader in scope", "fixed earlier"],
      answer: 1,
      wrong: { 0: "The strategy is the high-level document; the plan adds detail.", 2: "The strategy sets the scope; the plan works within it.", 3: "The strategy is normally set first, and both are updated." },
      why: "The audit plan is more detailed than the strategy: it sets out each procedure to be performed by the team.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6b-06", o: "b6b", type: "mc", marks: 2, diff: 2,
      stem: "Rookwood Toys Co has bought two subsidiaries abroad during the year. Under which heading of the overall audit strategy does this fact first belong?",
      options: [
        "The scope of the engagement: locations and components",
        "The sample sizes for tests of detail",
        "The written representations to be requested",
        "The wording of the auditor's report"
      ],
      answer: 0,
      wrong: { 1: "Sample sizes are in the audit plan, not the strategy.", 2: "Representations are obtained near completion and are not a strategy heading.", 3: "The report's wording depends on the findings, not on planning headings." },
      why: "The strategy identifies the characteristics of the engagement that define its scope, such as the locations and components to be included.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6b-07", o: "b6b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following would NOT normally be set out in the overall audit strategy?",
      options: [
        "Preliminary areas of higher risk",
        "The numbers of the invoices to be vouched",
        "Materiality for the financial statements",
        "Dates for communicating with management and the board"
      ],
      answer: 1,
      wrong: { 0: "Preliminary higher-risk areas are significant factors directing the team's effort.", 2: "Materiality is set in the strategy.", 3: "Key dates for communications are part of the strategy's reporting and timing." },
      why: "Selecting specific items to test is detailed work at assertion level, recorded in the audit plan and working papers, not in the strategy.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6b-08", o: "b6b", type: "mc", marks: 2, diff: 2,
      stem: "During the audit of Marsh Hollow Co, the team finds the purchases system changed mid-year, and revises the audit plan. What does ISA 300 require?",
      options: [
        "The old plan is deleted so only one version exists",
        "The partner's approval is enough; nothing more need be written on the file",
        "The client confirms the change to the plan in writing",
        "Significant changes and the reasons for them are documented"
      ],
      answer: 3,
      wrong: { 0: "The record of the change and its reasons must be kept, not wiped out.", 1: "ISA 300 requires the changes to be documented.", 2: "The plan is the auditor's own document; the client does not approve it." },
      why: "ISA 300 requires documentation of significant changes made during the audit to the strategy or plan, and the reasons for those changes.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6b-09", o: "b6b", type: "match", marks: 2, diff: 3,
      stem: "Match each item to the part of the overall audit strategy it belongs to.",
      rows: [
        "The need for a property valuation expert",
        "The financial reporting framework used",
        "The areas assessed as higher risk",
        "The deadline for signing the auditor's report"
      ],
      cols: ["Scope", "Reporting and timing", "Significant factors", "Resources"],
      answer: [3, 0, 2, 1],
      why: "The framework defines scope; the report deadline is a reporting and timing matter; higher-risk areas are significant factors directing effort; an expert is a resource.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6b-10", o: "b6b", type: "mc", marks: 2, diff: 1,
      stem: "What is the main role of the overall audit strategy?",
      options: [
        "To guide the development of the detailed audit plan",
        "To record the results of each test",
        "To set the terms of the engagement with the client",
        "To give the auditor's opinion on the statements"
      ],
      answer: 0,
      wrong: { 1: "Results are recorded in working papers.", 2: "The terms of engagement are in the engagement letter.", 3: "The opinion is given in the auditor's report." },
      why: "ISA 300: the overall audit strategy sets the scope, timing and direction of the audit and guides the development of the audit plan.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6b-11", o: "b6b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are included in the audit plan?",
      options: [
        "The planned risk assessment procedures",
        "Materiality for the financial statements as a whole",
        "The overall timetable for reporting",
        "The planned further audit procedures at assertion level",
        "The terms of the engagement letter"
      ],
      answer: [0, 3],
      wrong: { 1: "Overall materiality is set in the strategy.", 2: "The reporting timetable is part of the strategy.", 4: "Engagement terms are agreed before planning, in the engagement letter." },
      why: "ISA 300 says the audit plan describes the planned risk assessment procedures, the planned further audit procedures at assertion level and other procedures required by the ISAs.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6b-12", o: "b6b", type: "mc", marks: 2, diff: 2,
      stem: "Before developing the overall audit strategy for Tarnwell Foods Co, which activity must the auditor have completed?",
      options: [
        "Testing year-end inventory",
        "Obtaining the bank confirmation",
        "Checking independence and agreeing the terms of engagement",
        "Drafting the report to management on internal control deficiencies"
      ],
      answer: 2,
      wrong: { 0: "Year-end testing is part of the further audit procedures that follow planning.", 1: "A bank confirmation is year-end evidence, gathered after planning.", 3: "The report to management follows the testing of controls." },
      why: "Preliminary engagement activities come at the start: continuance procedures, compliance with ethics including independence, and agreeing the terms of engagement.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6b-13", o: "b6b", type: "mc", marks: 2, diff: 3,
      stem: "Consider these statements about the audit of a small owner-managed company.\n1. The overall audit strategy may be a short memorandum.\n2. No audit plan is needed, provided the strategy is written.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: an audit plan is still required.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: a brief memo can serve as the strategy." },
      why: "ISA 300 accepts that for a small entity the strategy can be a brief memorandum, but the auditor still needs an audit plan setting out the procedures.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6b-14", o: "b6b", type: "mc", marks: 2, diff: 2,
      stem: "The audit manager of Glenholm Seeds Co decides that the team will attend the inventory count at two of the five warehouses, chosen for their size. Which part of the planning does this decision belong to?",
      options: [
        "The engagement letter terms",
        "The client's internal control",
        "The written representations",
        "The overall audit strategy"
      ],
      answer: 3,
      wrong: { 0: "The engagement letter sets the terms of the audit, not where staff are sent.", 1: "Internal control is the client's, not part of the auditor's planning.", 2: "Representations are obtained at the end of the audit." },
      why: "Deciding where and when team members are deployed, such as attendance at inventory counts, is a resource decision in the overall audit strategy.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6b-15", o: "b6b", type: "mc", marks: 2, diff: 3,
      stem: "Which statement best describes the link between the overall audit strategy and the audit plan?",
      options: [
        "The plan sets the scope; the strategy lists the tests",
        "The strategy sets scope, timing and direction; the plan sets the procedures",
        "They are the same document under two names",
        "The strategy is written for the client; the plan is written for the audit team"
      ],
      answer: 1,
      wrong: { 0: "This reverses the two documents' roles.", 2: "ISA 300 requires both, with different content.", 3: "Both are the auditor's own documents, not shared with the client as such." },
      why: "ISA 300: the strategy sets the scope, timing and direction of the audit; the plan sets out the nature, timing and extent of the procedures to carry that strategy out.",
      rev: ['solve', 'fact']
    },

    // b6c: interim and final
    {
      id: "b6c-01", o: "b6c", type: "match", marks: 2, diff: 1,
      stem: "Would each procedure normally be carried out at the interim audit or at the final audit?",
      rows: [
        "Testing controls over purchase orders for the first eight months",
        "Reviewing events after the reporting period",
        "Obtaining written representations from management",
        "Updating the notes of the sales system"
      ],
      cols: ["Interim audit", "Final audit"],
      answer: [0, 1, 1, 0],
      why: "Systems and tests of controls on transactions to date suit the interim visit. Subsequent events and written representations need the year end to have passed and belong to the final audit.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6c-02", o: "b6c", type: "mc", marks: 2, diff: 1,
      stem: "When does an interim audit take place?",
      options: [
        "During the financial year, before the year end",
        "After the auditor's report has been signed",
        "Only after the draft financial statements exist",
        "Before the engagement is accepted"
      ],
      answer: 0,
      wrong: { 1: "Work after the report is signed is not an interim audit.", 2: "Draft statements are prepared after the year end, for the final audit.", 3: "Work before acceptance is acceptance work, not an audit visit." },
      why: "An interim audit is a visit during the year, before the year end, concentrating on systems, controls and transactions to date.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6c-03", o: "b6c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following procedures can be carried out only at the final audit?",
      options: [
        "Documenting the payroll system",
        "Walk-through tests of the purchases system",
        "Tests of controls over sales orders",
        "Checking the final statements agree with the records"
      ],
      answer: 3,
      wrong: { 0: "Systems can be documented during the year at an interim visit.", 1: "Walk-throughs are usually done at the interim visit.", 2: "Controls over sales orders can be tested on transactions to date." },
      why: "The final financial statements exist only after the year end, so agreeing them to the accounting records is final audit work.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6c-04", o: "b6c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. The ISAs require an interim audit on every engagement.\n2. Small entities are often audited in a single visit after the year end.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: an interim audit is a choice, not a requirement.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: one visit is common for small entities." },
      why: "Interim audits are common for larger entities with tight deadlines. The ISAs do not require one, and many small audits have only a final visit.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6c-05", o: "b6c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are reasons why an audit firm may hold an interim audit?",
      options: [
        "It spreads the work so the final audit is quicker",
        "It removes the need for any year-end work",
        "It lets the auditor sign the report before the year end",
        "Problems are found early, before deadlines press",
        "It allows the client to skip its year-end close"
      ],
      answer: [0, 3],
      wrong: { 1: "Year-end balances and completion work are still needed.", 2: "The report covers the full year and is signed after the final audit.", 4: "The client must still close its books and prepare statements." },
      why: "Moving systems and transaction work forward eases the final audit, and early discovery of problems gives time to resolve them before the reporting deadline.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6c-06", o: "b6c", type: "mc", marks: 2, diff: 2,
      stem: "Garnet Leisure Co is listed and must publish its audited statements six weeks after its year end. Why is an interim audit especially useful here?",
      options: [
        "It replaces the year-end inventory count",
        "It lets the audit start after the publication date",
        "It moves work forward so the tight deadline can be met",
        "It allows the auditor to give an opinion on interim figures only"
      ],
      answer: 2,
      wrong: { 0: "An inventory count is still needed at or near the year end.", 1: "The audit must be finished before publication.", 3: "The opinion is on the full year's statements." },
      why: "With little time after the year end, doing systems, controls and transaction work before the year end leaves only balances and completion for the final visit.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6c-07", o: "b6c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following can NOT be carried out at an interim audit visit?",
      options: [
        "Tests of controls over purchases",
        "Updating notes of the payroll system",
        "Reviewing subsequent events to the report date",
        "Substantive testing of additions to date"
      ],
      answer: 2,
      wrong: { 0: "Tests of controls on transactions so far are typical interim work.", 1: "System notes are usually updated at the interim.", 3: "Additions made so far can be vouched at the interim." },
      why: "Events after the reporting period happen after the year end, up to the date of the auditor's report, so they can only be reviewed at the final audit.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6c-08", o: "b6c", type: "mc", marks: 2, diff: 1,
      stem: "The ________ audit concentrates on the balances in the statement of financial position at the year end and on completing the audit.\nWhich word correctly completes this sentence?",
      options: ["interim", "continuous", "final", "preliminary"],
      answer: 2,
      wrong: { 0: "The interim audit happens before the year end and focuses on systems.", 1: "A continuous audit spreads visits through the year; it is not the year-end visit.", 3: "Preliminary work comes at the start of the engagement." },
      why: "The final audit, after the year end, tests year-end balances and disclosures and completes the audit with subsequent events, going concern and representations.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6c-09", o: "b6c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about interim and final audits true or false?",
      rows: [
        "Interim audit work usually takes place before the year end",
        "Final audit work takes place after the year end",
        "Risk assessment happens only at the interim audit",
        "Going concern is assessed at the final audit"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "Interim work is before and final work after the year end. Risk assessment continues throughout the audit, and the going concern review is part of the final audit's completion work.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6c-10", o: "b6c", type: "mc", marks: 2, diff: 2,
      stem: "Which pairing of work to visit is normally correct?",
      options: [
        "Interim: review of subsequent events; final: walk-through tests",
        "Interim: tests of controls; final: tests of year-end balances",
        "Interim: written representations; final: systems notes",
        "Interim: signing the report; final: tests of controls"
      ],
      answer: 1,
      wrong: { 0: "This reverses the visits: subsequent events are final work and walk-throughs interim.", 2: "Representations are obtained at the final audit; systems notes are updated at the interim.", 3: "The report is signed after the final audit, never at the interim." },
      why: "The interim visit focuses on systems and controls; the final visit on year-end balances and completion.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6c-11", o: "b6c", type: "mc", marks: 2, diff: 1,
      stem: "At which point is the auditor's report signed?",
      options: [
        "At the end of the interim audit",
        "Before the year end, once all the controls have been tested",
        "When the engagement letter is signed",
        "After the final audit, once enough evidence is obtained"
      ],
      answer: 3,
      wrong: { 0: "The interim audit gives no evidence on year-end balances.", 1: "The report covers the full year and cannot be signed before it ends.", 2: "The engagement letter is signed at the start of the engagement." },
      why: "The auditor dates the report no earlier than the date on which sufficient appropriate evidence for the opinion has been obtained, which is at the end of the final audit.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6c-12", o: "b6c", type: "mc", marks: 2, diff: 2,
      stem: "At which visit can the auditor first test sales cut-off at the year end?",
      options: ["The final audit", "The interim audit", "The acceptance stage", "The planning meeting"],
      answer: 0,
      wrong: { 1: "Cut-off looks at transactions on both sides of the year end, which have not happened at the interim.", 2: "Acceptance comes before any audit work.", 3: "Planning decides on the test; it does not perform it." },
      why: "Cut-off testing examines transactions just before and after the year end, so it can only be done once the year end has passed, at the final audit.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6c-13", o: "b6c", type: "mc", marks: 2, diff: 2,
      stem: "Lantern Quay Marine Co has a 30 June year end; its auditor visits in March. Which work is most suitable for the March visit?",
      options: [
        "Testing approval of purchase orders raised from July to February",
        "Circularising suppliers for their 30 June balances",
        "Reviewing the minutes of the board meeting that approves the statements",
        "Checking the 30 June bank reconciliation"
      ],
      answer: 0,
      wrong: { 1: "Year-end balances do not yet exist in March.", 2: "That meeting is held after the year end, near completion.", 3: "The 30 June reconciliation is prepared after the year end." },
      why: "March is an interim visit, so controls over transactions already made, from July to February, can be tested.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6c-14", o: "b6c", type: "mc", marks: 2, diff: 3,
      stem: "Which statement best describes the difference between interim and final audits?",
      options: [
        "The interim covers the whole year; the final covers only the last month of it",
        "The interim gives the opinion; the final confirms it",
        "Interim: controls and transactions so far; final: balances and completion",
        "The interim is done by the client; the final by the auditor"
      ],
      answer: 2,
      wrong: { 0: "Neither visit is limited to one month; the final audit covers the full year's statements.", 1: "Only the final audit leads to the opinion.", 3: "The auditor performs both visits." },
      why: "The interim visit looks at systems, controls and transactions to date; the final visit tests year-end balances, disclosures and completion matters and leads to the opinion.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6c-15", o: "b6c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are typical final audit procedures?",
      options: [
        "Walk-through of the sales system",
        "Final analytical review of the draft statements",
        "Testing controls over goods received for the first half-year",
        "Reviewing the going concern assessment",
        "Recording a new payroll system"
      ],
      answer: [1, 3],
      wrong: { 0: "Walk-throughs are normally interim work.", 2: "Tests of controls on transactions to date suit the interim visit.", 4: "Recording systems is usually done at the interim visit." },
      why: "The final audit includes the overall analytical review of the draft statements and the going concern review, which need year-end information.",
      rev: ['solve', 'fact']
    },

    // b6d: the interim visit
    {
      id: "b6d-01", o: "b6d", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are typical interim audit procedures?",
      options: [
        "Walk-through tests to confirm the recorded systems",
        "Obtaining the final written representation letter",
        "Tests of controls on transactions to date",
        "Reviewing events after the reporting period",
        "Agreeing the final statements to the trial balance"
      ],
      answer: [0, 2],
      wrong: { 1: "Representations are dated near the auditor's report, at the final audit.", 3: "Subsequent events follow the year end.", 4: "The final statements and trial balance exist only after the year end." },
      why: "Interim work concentrates on systems and controls: walk-throughs confirm the record of the system and tests of controls cover transactions from the start of the year.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6d-02", o: "b6d", type: "mc", marks: 2, diff: 1,
      stem: "Why does the auditor report control deficiencies to management soon after the interim visit?",
      options: [
        "So that the auditor's report can be modified early",
        "So that management can fix them before the year end",
        "Because the ISAs require the report to be published",
        "So that the auditor can stop testing those areas"
      ],
      answer: 1,
      wrong: { 0: "A control deficiency alone does not lead to a modified opinion.", 2: "A report to management is private to the client.", 3: "A deficiency usually leads to more testing, not less." },
      why: "Reporting deficiencies early gives management time to put the weaknesses right before the year end, which helps both the client and the final audit.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6d-03", o: "b6d", type: "mc", marks: 2, diff: 2,
      stem: "At the interim visit to Corbel Engineering Co, Hana Okafor reads the monthly management accounts and sees gross margin fall from 32% to 24% since the start of the year. What is the main purpose of this work?",
      options: [
        "To give an opinion on the management accounts",
        "To test the controls over sales",
        "To replace the year-end analytical review",
        "To spot risk areas to target at the final audit"
      ],
      answer: 3,
      wrong: { 0: "The auditor does not give an opinion on management accounts.", 1: "Analytical review is not a test of controls.", 2: "A final analytical review of the draft statements is still required." },
      why: "Analytical procedures at the interim highlight unusual changes, such as a falling margin, which may point to misstatement of inventory, cost of sales or revenue, to be addressed in the final plan.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6d-04", o: "b6d", type: "match", marks: 2, diff: 2,
      stem: "Is each procedure suitable for an interim audit visit?",
      rows: [
        "Walk-through tests to confirm the recorded systems",
        "Obtaining written representations on the final statements",
        "Tests of controls over payroll to date",
        "Final analytical review of the draft statements"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "Walk-throughs and tests of controls on transactions to date suit the interim. Written representations and the final analytical review need the draft statements, after the year end.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6d-05", o: "b6d", type: "mc", marks: 2, diff: 2,
      stem: "What does a walk-through test at the interim visit mainly show?",
      options: [
        "That the controls operated effectively throughout the whole year",
        "That year-end balances are fairly stated",
        "That the recorded system is in use and its controls implemented",
        "That the client has no deficiencies in control"
      ],
      answer: 2,
      wrong: { 0: "Operating effectiveness over a period needs tests of controls on a sample.", 1: "Balances are tested substantively at the final audit.", 3: "One or two transactions cannot prove there are no deficiencies." },
      why: "Following a transaction through the system confirms the auditor's understanding of it and that the controls described have been implemented.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6d-06", o: "b6d", type: "mc", marks: 2, diff: 3,
      stem: "When is it most appropriate to confirm trade receivables with customers before the year end, at the interim visit?",
      options: [
        "When controls are strong and the balance can be rolled forward",
        "When the client has many disputed balances with large customers",
        "When the year-end deadline is long",
        "When receivables are the highest-risk area"
      ],
      answer: 0,
      wrong: { 1: "Disputed balances raise risk, which calls for year-end confirmation.", 2: "A long deadline removes the need to move work forward.", 3: "High risk calls for work closer to, or at, the year end." },
      why: "Early confirmation relies on good controls to make the movements between the confirmation date and the year end reliable, so the balance can be rolled forward.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6d-07", o: "b6d", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a purpose of an interim audit?",
      options: [
        "To update the understanding of the entity",
        "To express the audit opinion on the year's statements",
        "To test controls the auditor plans to rely on",
        "To identify risks for the final audit"
      ],
      answer: 1,
      wrong: { 0: "Updating the understanding is a main purpose of the interim.", 2: "Tests of controls are usually done at the interim.", 3: "Flagging risks for the final audit is a key benefit." },
      why: "The opinion covers the whole year and needs year-end evidence, so it is formed after the final audit, never at the interim.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6d-08", o: "b6d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. Substantive testing of transactions to date can be done at the interim visit.\n2. The interim visit lets the auditor update the understanding of the entity.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct.", 1: "Statement 1 is also correct: transactions so far can be tested substantively.", 3: "Both statements are correct." },
      why: "Interim work includes updating the understanding of the entity and some substantive tests of transactions so far, such as additions or payroll.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6d-09", o: "b6d", type: "mc", marks: 2, diff: 3,
      stem: "At the October interim visit to Wexcombe Laundries Co (year end 31 December), the team learns that a new inventory system went live in June. What should the team do?",
      options: [
        "Test only the old system, as it ran for most of the year",
        "Test only the new system, as it is in use at the year end",
        "Ignore both, as inventory is tested at the year end",
        "Record the new system and plan work covering both systems"
      ],
      answer: 3,
      wrong: { 0: "The new system processed transactions for half the year and holds the year-end data.", 1: "The old system processed transactions for half the year too.", 2: "Systems and controls still need to be understood, and reliance needs tests of controls." },
      why: "Each system operated for part of the year, so the auditor must understand both, including the transfer of data between them, and plan tests covering the full year.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6d-10", o: "b6d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are benefits to the client of an interim audit?",
      options: [
        "Lower inherent risk in its business",
        "Earlier notice of control deficiencies",
        "No need to keep accounting records",
        "Less disruption after the year end",
        "A guarantee that its statements are correct"
      ],
      answer: [1, 3],
      wrong: { 0: "Inherent risk depends on the business, not on audit timing.", 2: "Records must be kept regardless of the audit.", 4: "No audit can guarantee the statements are correct." },
      why: "Deficiencies are reported in time to fix them, and with work moved forward the final audit is shorter, so staff are less tied up after the year end.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6d-11", o: "b6d", type: "mc", marks: 2, diff: 1,
      stem: "Which document is usually sent to management after an interim visit to describe control deficiencies?",
      options: [
        "The auditor's report",
        "The engagement letter",
        "A report to management on internal control",
        "The written representation letter"
      ],
      answer: 2,
      wrong: { 0: "The auditor's report gives the opinion on the full year's statements.", 1: "The engagement letter sets the terms of the audit.", 3: "Representations are written by management to the auditor." },
      why: "A report to management, sometimes called a management letter, sets out deficiencies, their possible effects and recommendations.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6d-12", o: "b6d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is a substantive procedure that could be performed at the interim visit?",
      options: [
        "Vouching the first nine months' additions to equipment",
        "Observing the year-end inventory count",
        "Testing cut-off at the year end",
        "Reviewing cash received from customers in the weeks after the year end"
      ],
      answer: 0,
      wrong: { 1: "The year-end count takes place at the year end.", 2: "Year-end cut-off needs transactions on both sides of the year end.", 3: "Receipts after the year end have not yet happened." },
      why: "Transactions already made, such as additions so far, can be vouched early; balances and cut-off around the year end must wait.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6d-13", o: "b6d", type: "match", marks: 2, diff: 2,
      stem: "Match each interim task to its main aim.",
      rows: [
        "Updating the systems notes",
        "Testing approval of overtime payments",
        "Vouching nine months of additions to invoices"
      ],
      cols: ["Understanding the entity", "Testing controls", "Substantive testing"],
      answer: [0, 1, 2],
      why: "Systems notes record the understanding; checking approval tests a control; vouching additions to invoices tests the amounts directly, which is substantive.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6d-14", o: "b6d", type: "mc", marks: 2, diff: 2,
      stem: "At the interim visit, Ivo Brandt learns that Kelso Outdoor Co plans to change how it recognises revenue on service contracts. Why is it useful to discuss this now?",
      options: [
        "So the auditor can agree to any treatment the client chooses",
        "So the auditor can prepare the statements for the client",
        "Because accounting policies are not audited at the final",
        "So the treatment can be agreed before the year-end deadline"
      ],
      answer: 3,
      wrong: { 0: "The auditor must judge whether the treatment follows the framework, not just accept it.", 1: "Preparing the statements is management's job; doing it would threaten independence.", 2: "Accounting policies are part of the final audit." },
      why: "Raising accounting issues at the interim gives time to resolve them before the final audit and the reporting deadline.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6d-15", o: "b6d", type: "num", marks: 2, diff: 2,
      stem: "At the interim visit to Pellow Garden Supplies Co, trade receivables are $480,000 and revenue for the twelve months to that date is $3,650,000. Using a 365-day year, what is the receivables collection period, to the nearest day?",
      answer: { value: 48, dp: 0, unit: "days" },
      steps: ["Receivables collection period = receivables ÷ revenue x 365", "= 480,000 ÷ 3,650,000 x 365", "= 48 days"],
      why: "Receivables days compare receivables with credit sales. A rise against last year would point to a recoverability risk to plan for at the final audit.",
      rev: ['solve', 'fact']
    },

    // b6e: from interim to final
    {
      id: "b6e-01", o: "b6e", type: "mc", marks: 2, diff: 1,
      stem: "At the interim visit to Thornbury Glass Co, controls over purchases operated effectively throughout the eight months tested. What is the likely effect on the final audit?",
      options: [
        "No work on purchases is needed at all",
        "Substantive testing of purchases can be reduced",
        "Substantive testing of purchases must be increased",
        "Purchases controls must be tested again in full for the whole year"
      ],
      answer: 1,
      wrong: { 0: "Material areas always need some substantive procedures.", 2: "Effective controls lower control risk, so less substantive work is needed.", 3: "Only the period after the interim needs further evidence, not a full retest." },
      why: "Effective controls reduce control risk, so the auditor can rely on them and perform less substantive testing, for example with smaller samples.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6e-02", o: "b6e", type: "mc", marks: 2, diff: 1,
      stem: "At the interim visit to Brackley Vending Co, the team finds that credit checks on new customers were not carried out in a third of cases. What is the most likely response at the final audit?",
      options: [
        "Reduce testing of receivables",
        "Rely on the credit control for the rest of the year as planned",
        "Increase substantive testing of receivables' recoverability",
        "Remove receivables from the audit plan"
      ],
      answer: 2,
      wrong: { 0: "A failed control raises the risk, so testing should rise.", 1: "A control that failed cannot be relied on.", 3: "Receivables are material and the risk is higher, so they stay in the plan." },
      why: "Without credit checks, bad debts are more likely. Control risk is high, so the auditor extends substantive work on recoverability, such as reviewing after-date cash and the allowance.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6e-03", o: "b6e", type: "mr", marks: 2, diff: 2,
      stem: "Controls over payroll were tested at the interim visit and found effective. Which TWO procedures should the auditor carry out at the final audit to rely on them for the whole year?",
      options: [
        "Ask whether the payroll controls changed after the interim visit",
        "Assume the controls continued as before without asking",
        "Obtain further evidence on the controls for the months after the interim",
        "Rely on last year's tests for the months after the interim",
        "Ask the client to confirm the controls worked, with no other evidence"
      ],
      answer: [0, 2],
      wrong: { 1: "ISA 330 requires evidence about changes in the remaining period.", 3: "Last year's tests say nothing about this year's later months.", 4: "A confirmation by the client alone is not enough evidence." },
      why: "For controls tested at an interim date, the auditor obtains evidence about significant changes after the interim and decides what further evidence the remaining period needs.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6e-04", o: "b6e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. If controls tested at the interim are effective, no substantive procedures are needed at the final audit for material balances.\n2. Where substantive testing is done at the interim, further procedures must cover the period to the year end.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: each material area needs some substantive procedures.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: the intervening period must be covered." },
      why: "ISA 330 requires substantive procedures for each material class, balance and disclosure whatever the control risk, and work done before the year end must be linked to the year end.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6e-05", o: "b6e", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about using interim results at the final audit true or false?",
      rows: [
        "Material balances always need some substantive procedures",
        "A deficiency found at the interim may lead to larger samples at the final audit",
        "Misstatements found at the interim never affect the risk assessment",
        "Interim results may lead the auditor to revise the audit plan"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "Substantive work on material areas is always required. Deficiencies and misstatements found at the interim can raise the assessed risk and change the plan, often with larger samples.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6e-06", o: "b6e", type: "mc", marks: 2, diff: 1,
      stem: "Tests of controls at an interim visit give evidence of how the controls operated only up to ________.\nWhich words correctly complete this sentence?",
      options: ["the year end", "the date of the tests", "the date of the auditor's report", "the end of the next year"],
      answer: 1,
      wrong: { 0: "The months between the tests and the year end are not covered.", 2: "The tests do not even reach the year end, let alone the report date.", 3: "Tests cannot give evidence about periods that have not happened." },
      why: "A test of controls covers the transactions tested. For the remaining period to the year end, further evidence is needed.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6e-07", o: "b6e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT an appropriate response at the final audit to a significant control deficiency found at the interim visit?",
      options: [
        "Increasing sample sizes for related balances",
        "Moving more testing to the year end",
        "Reducing the sample size for the related balances",
        "Reporting the deficiency to those charged with governance"
      ],
      answer: 2,
      wrong: { 0: "Larger samples are a normal response to higher risk.", 1: "Testing at or near the year end gives better evidence when controls are weak.", 3: "Significant deficiencies must be reported in writing to those charged with governance." },
      why: "A deficiency increases control risk, so the auditor needs more, not less, substantive evidence; reducing samples would raise detection risk.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6e-08", o: "b6e", type: "mc", marks: 2, diff: 3,
      stem: "Which factor most affects how much further evidence the auditor needs for controls tested at an interim visit?",
      options: [
        "Whether the client's year end is a month end",
        "Whether the auditor's report will be modified",
        "The number of staff in the client's finance team",
        "The length of the period between the interim visit and the year end"
      ],
      answer: 3,
      wrong: { 0: "The calendar position of the year end does not affect reliance.", 1: "The report's form is decided at the end, not in setting roll-forward work.", 2: "Staff numbers may affect controls but not, as such, the roll-forward needed." },
      why: "ISA 330 says the longer the remaining period, the more further evidence the auditor needs; reliance placed on the controls and changes to them also matter.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6e-09", o: "b6e", type: "mc", marks: 2, diff: 3,
      stem: "At the interim visit to Haverlock Plastics Co, payroll testing finds a $14,000 error: one employee was paid twice for three months because a payroll change was not checked. What should the auditor do?",
      options: [
        "Ignore it, as the error is well below materiality",
        "Consider if it shows a wider control failure and adjust final work",
        "Correct the payroll records and the employee's pay for the client",
        "Qualify the opinion at once"
      ],
      answer: 1,
      wrong: { 0: "An error shows a control failed; its cause matters even when it is small.", 2: "Correcting client records is management's job and would threaten independence.", 3: "The opinion is formed at the end, and an uncorrected immaterial error would not modify it." },
      why: "A misstatement found at the interim may signal a control deficiency affecting other items, so the auditor reassesses the risk and extends final testing as needed.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6e-10", o: "b6e", type: "mr", marks: 2, diff: 2,
      stem: "Controls over sales were found ineffective at the interim visit. Which TWO changes would the auditor make at the final audit?",
      options: [
        "Larger samples for tests of year-end receivables",
        "More reliance on the sales controls",
        "More substantive testing at or after the year end",
        "Dropping the receivables confirmation",
        "Not telling management about the weakness"
      ],
      answer: [0, 2],
      wrong: { 1: "Ineffective controls cannot be relied on.", 3: "With weak controls, external confirmations become more, not less, useful.", 4: "Deficiencies should be communicated to management." },
      why: "With control risk high, the auditor gathers more substantive evidence, with larger samples and work timed closer to the year end.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6e-11", o: "b6e", type: "match", marks: 2, diff: 2,
      stem: "For each interim finding, what is the most likely change to substantive work at the final audit?",
      rows: [
        "Every purchase order tested was properly approved",
        "Goods received notes were missing for a fifth of the purchases tested",
        "Bank reconciliations were not reviewed for four months"
      ],
      cols: ["Reduce substantive work", "Increase substantive work"],
      answer: [0, 1, 1],
      why: "An effective control allows reliance and less substantive work. Missing goods received notes and unreviewed reconciliations are deficiencies, so more substantive work follows.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6e-12", o: "b6e", type: "mc", marks: 2, diff: 2,
      stem: "Trade receivables of Calloway Seating Co were confirmed with customers at the interim visit, and controls over sales and cash are strong. Which work links the confirmed balances to the year-end figure?",
      options: [
        "Confirming the same balances a second time with every customer at the year end",
        "Accepting the interim balance as the year-end balance",
        "Asking the directors to sign off the interim balance",
        "Testing sales and receipts between the two dates, and cut-off at the year end"
      ],
      answer: 3,
      wrong: { 0: "A second full confirmation would make the early work pointless.", 1: "The balance changes between the two dates and must be rolled forward.", 2: "A directors' sign-off is not evidence of the movement." },
      why: "Substantive work before the year end needs further procedures for the intervening period, such as testing the movements and cut-off, to give evidence at the year end.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6e-13", o: "b6e", type: "mc", marks: 2, diff: 3,
      stem: "After the interim visit to Morven Packaging Co, a new finance director replaced the system for approving supplier payments. What does this mean for the controls tested at the interim?",
      options: [
        "Reliance can continue for the whole year without any more audit work",
        "They cannot be relied on for later months without more evidence",
        "The interim tests are now invalid for the earlier months too",
        "The auditor must resign from the engagement"
      ],
      answer: 1,
      wrong: { 0: "A change in controls means the earlier evidence does not cover the later period.", 2: "The earlier tests still give evidence for the months they covered.", 3: "A change in controls is normal and no reason to resign." },
      why: "Evidence from the interim tests covers the old controls. The new controls must be understood and, if reliance is planned, tested; otherwise more substantive work covers the later months.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6e-14", o: "b6e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about the effect of interim findings.\n1. They may lead the auditor to revise materiality.\n2. They may lead the auditor to update the overall audit strategy.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: the strategy is updated as needed.", 1: "Statement 1 is also correct: materiality is revised for new information.", 3: "Both statements are correct." },
      why: "ISA 320 requires materiality to be revised for new information, and ISA 300 requires the strategy and plan to be updated during the audit.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6e-15", o: "b6e", type: "mc", marks: 2, diff: 2,
      stem: "Why can relying on controls tested at the interim make the audit more efficient?",
      options: [
        "It allows the auditor to skip the final audit",
        "It transfers responsibility for any errors in the statements to the client",
        "It means the opinion can be given earlier",
        "Testing a control on a sample can reduce detailed testing of balances"
      ],
      answer: 3,
      wrong: { 0: "A final audit is always needed for the year-end balances and completion.", 1: "Management is always responsible for the statements; reliance does not shift this.", 2: "The opinion still depends on the year-end evidence." },
      why: "Evidence that controls work lowers control risk, so the auditor can accept higher detection risk and do less substantive testing of the related balances.",
      rev: ['solve', 'fact']
    },

    // b6f: working papers
    {
      id: "b6f-01", o: "b6f", type: "mr", marks: 2, diff: 1,
      stem: "According to ISA 230 Audit Documentation, which TWO of the following are purposes of audit documentation?",
      options: [
        "To give evidence of the basis for the auditor's conclusions",
        "To replace the client's accounting records",
        "To show the audit was planned and performed in line with the ISAs",
        "To be published with the financial statements",
        "To prove the client has no fraud"
      ],
      answer: [0, 2],
      wrong: { 1: "Working papers are the auditor's record, never a substitute for the client's records.", 3: "Documentation is private to the audit firm.", 4: "Documentation records evidence; it cannot prove fraud is absent." },
      why: "ISA 230 says documentation gives evidence of the basis for the auditor's conclusion on the overall objective and that the audit was planned and performed under the ISAs and the law.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6f-02", o: "b6f", type: "mc", marks: 2, diff: 1,
      stem: "Audit documentation should be enough for which person to understand the work done, the evidence and the conclusions?",
      options: [
        "An experienced auditor with no previous connection to the audit",
        "The client's finance director",
        "A member of the public with no audit knowledge",
        "The audit junior who did the work"
      ],
      answer: 0,
      wrong: { 1: "The test is set for an auditor, not for the client.", 2: "The test assumes audit experience and knowledge.", 3: "The person who did the work knows it already; the test is about an outsider." },
      why: "ISA 230's test is an experienced auditor with no previous connection with the audit, who should understand the nature, timing and extent of work, the results and significant judgements.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6f-03", o: "b6f", type: "match", marks: 2, diff: 1,
      stem: "Would each document normally be kept on the permanent audit file or the current audit file?",
      rows: [
        "The standing engagement letter, which covers each year's audit until it is revised",
        "The bank confirmation at this year end",
        "A copy of the company's constitution",
        "The audit strategy for this year"
      ],
      cols: ["Permanent file", "Current file"],
      answer: [0, 1, 0, 1],
      why: "A standing engagement letter and the constitution stay relevant for years, so they go on the permanent file. This year's bank confirmation and strategy belong to the current file.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6f-04", o: "b6f", type: "mc", marks: 2, diff: 2,
      stem: "Lena Price tested 25 sales invoices at Varne Textiles Co for occurrence. What should her working paper record to show which items she tested?",
      options: [
        "The total value of all sales in the year",
        "The name of the client's sales director",
        "The numbers of the invoices tested",
        "A copy of every sales invoice in the year"
      ],
      answer: 2,
      wrong: { 0: "The total value describes the population, not the items tested.", 1: "A person's name does not identify the items tested.", 3: "Copying the whole population is unnecessary; only the items tested need identifying." },
      why: "ISA 230 requires the identifying characteristics of the specific items tested, such as invoice numbers, so the work could be repeated or checked.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6f-05", o: "b6f", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following should appear on every audit working paper?",
      options: [
        "Who prepared it and when",
        "The full text of the ISA followed",
        "Who reviewed it and when",
        "A copy of every document in the population",
        "The signature of the client's chief executive"
      ],
      answer: [0, 2],
      wrong: { 1: "The ISA need not be copied; the work and its objective must be recorded.", 3: "Only the items tested need identifying, not the whole population.", 4: "Working papers are the auditor's; the client does not sign them." },
      why: "ISA 230 requires the working papers to record who performed the work and when it was completed, and who reviewed it and the date and extent of review.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6f-06", o: "b6f", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. Audit working papers may be kept in electronic form.\n2. Superseded drafts of working papers must be kept on the audit file.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: superseded drafts need not be kept.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: documentation may be paper or electronic." },
      why: "ISA 230 allows documentation on paper or electronic media, and does not require superseded drafts, preliminary notes or duplicates to be kept.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6f-07", o: "b6f", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a purpose of audit documentation?",
      options: [
        "Helping the team plan and perform the audit",
        "Serving as the client's accounting records",
        "Allowing seniors to review the work done",
        "Supporting quality reviews and inspections"
      ],
      answer: 1,
      wrong: { 0: "ISA 230 names assisting the team to plan and perform the audit.", 2: "Documentation lets supervisors direct, supervise and review the work.", 3: "Documentation allows internal and external quality reviews." },
      why: "Working papers are the auditor's record of the audit. The client must keep its own accounting records; working papers cannot replace them.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6f-08", o: "b6f", type: "mc", marks: 2, diff: 2,
      stem: "Reviewing a working paper on inventory, the audit manager finds the objective, the items tested, the work done and the results, all signed and dated. What is still missing?",
      options: [
        "The client's approval of the paper",
        "A copy of the engagement letter",
        "A conclusion on whether the objective was met",
        "The audit fee for the inventory work"
      ],
      answer: 2,
      wrong: { 0: "The client does not approve the auditor's working papers.", 1: "The engagement letter belongs on the permanent file, not each working paper.", 3: "Fees are not recorded on working papers." },
      why: "A working paper should end with a conclusion stating whether the work met its objective; without it the reviewer cannot see what the evidence shows.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6f-09", o: "b6f", type: "mc", marks: 2, diff: 2,
      stem: "The audit partner discusses a significant valuation issue with the finance director of Ember Valley Co. What should the documentation record?",
      options: [
        "Nothing, as the discussion was oral",
        "Only the partner's final view",
        "A full audio recording of the whole meeting",
        "The matter discussed, when, and with whom"
      ],
      answer: 3,
      wrong: { 0: "Significant discussions must be documented even when oral.", 1: "The discussion itself, its date and the people involved must also be recorded.", 2: "ISA 230 does not require recordings, only a record of the key facts." },
      why: "ISA 230 requires discussions of significant matters with management and others to be documented, including the nature of the matters, when and with whom they took place.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6f-10", o: "b6f", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about audit documentation true or false?",
      rows: [
        "An experienced auditor with no link to the audit should be able to understand it",
        "Every trivial matter discussed with the client must be documented",
        "A departure from a relevant ISA requirement must be explained with the alternative work done",
        "Oral explanations alone are enough support for work done"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "ISA 230 sets the experienced auditor test and requires departures to be explained. It requires significant, not trivial, matters, and oral explanations alone do not support work.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6f-11", o: "b6f", type: "mc", marks: 2, diff: 1,
      stem: "Documents of continuing importance to the audit, such as the client's leases and loan agreements, are kept on the ________ audit file.\nWhich word correctly completes this sentence?",
      options: ["current", "interim", "permanent", "review"],
      answer: 2,
      wrong: { 0: "The current file holds this year's work only.", 1: "There is no separate interim file for long-term documents.", 3: "Review notes are part of the current file." },
      why: "The permanent file holds matters of continuing importance from year to year, such as constitutions, leases and loan agreements.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6f-12", o: "b6f", type: "mc", marks: 2, diff: 2,
      stem: "Why does each working paper show who reviewed it and when?",
      options: [
        "So the client knows whom to contact",
        "To evidence the review that quality rules require",
        "To work out the time cost of each part of the audit",
        "So the reviewer can be paid for the work"
      ],
      answer: 1,
      wrong: { 0: "Working papers are not a contact list for the client.", 2: "Time records are kept separately, not through review sign-offs.", 3: "Pay is not the reason for review sign-offs." },
      why: "ISA 230 requires the reviewer and the date and extent of review to be recorded, evidencing the review that ISA 220 and quality management require.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6f-13", o: "b6f", type: "mc", marks: 2, diff: 3,
      stem: "The auditor of Calder Marine Co finds information that does not fit the final conclusion on a significant matter. What does ISA 230 require?",
      options: [
        "Remove the inconsistent information from the file",
        "Ignore it if the partner is satisfied",
        "Ask the client to delete the information",
        "Document how the inconsistency was addressed"
      ],
      answer: 3,
      wrong: { 0: "Removing inconsistent evidence would hide how the conclusion was reached.", 1: "The partner's satisfaction must rest on documented work.", 2: "The auditor deals with the inconsistency; it does not ask the client to remove evidence." },
      why: "ISA 230 requires the auditor to document how it addressed information inconsistent with its final conclusion on a significant matter.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6f-14", o: "b6f", type: "mc", marks: 2, diff: 2,
      stem: "Why should each working paper state the objective of the work?",
      options: [
        "So that a reader can see what the work was meant to show",
        "Because the client must approve each objective",
        "So that the working paper can be published",
        "Because the objective sets the audit fee"
      ],
      answer: 0,
      wrong: { 1: "The client does not approve the auditor's objectives.", 2: "Working papers are confidential and not published.", 3: "Fees are not set by individual objectives." },
      why: "Stating the objective, such as testing the existence of receivables, lets the reviewer judge whether the work done and the conclusion fit what was being tested.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6f-15", o: "b6f", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following would NOT normally be kept on the current audit file?",
      options: [
        "This year's representation letter",
        "Results of this year's tests of controls",
        "The client's long-term loan agreement",
        "This year's materiality calculation"
      ],
      answer: 2,
      wrong: { 0: "This year's representation letter belongs to the current file.", 1: "This year's tests are current file work.", 3: "Materiality for this year is in the current file." },
      why: "A long-term loan agreement stays relevant over several years, so it is kept on the permanent file; the others are this year's work.",
      rev: ['solve', 'fact']
    },

    // b6g: keeping files safe
    {
      id: "b6g-01", o: "b6g", type: "mc", marks: 2, diff: 1,
      stem: "For how long must audit documentation ordinarily be kept under ISQM 1?",
      options: [
        "At least three years from the year end",
        "At least five years from the date of the auditor's report",
        "At least five years from the year end",
        "At least seven years from the engagement letter"
      ],
      answer: 1,
      wrong: { 0: "The period is five years, and it runs from the report date.", 2: "The period runs from the date of the auditor's report, not the year end.", 3: "ISQM 1 does not count from the engagement letter." },
      why: "ISQM 1 says the retention period is ordinarily no shorter than five years from the date of the auditor's report, or the later group auditor's report.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6g-02", o: "b6g", type: "mc", marks: 2, diff: 1,
      stem: "The final audit file should ordinarily be assembled no later than ________ after the date of the auditor's report.\nWhich words correctly complete this sentence?",
      options: ["14 days", "30 days", "60 days", "one year"],
      answer: 2,
      wrong: { 0: "14 days is far shorter than the limit ISQM 1 sets.", 1: "30 days is not the period set; the limit is longer.", 3: "A year would leave the file open far too long." },
      why: "ISQM 1 says an appropriate time limit for assembling the final audit file is ordinarily not more than 60 days after the date of the auditor's report.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6g-03", o: "b6g", type: "mc", marks: 2, diff: 2,
      stem: "The auditor's report of Alder Brook Farms Co is dated 10 April 2026. By which date should the final audit file ordinarily be assembled?",
      options: ["10 May 2026", "9 June 2026", "30 June 2026", "10 April 2027"],
      answer: 1,
      wrong: { 0: "10 May is only 30 days after the report.", 2: "30 June is more than 60 days after the report.", 3: "A year after the report is far beyond the 60-day limit." },
      why: "60 days after 10 April: 20 days remain in April, 31 in May (51), and 9 in June (60), so 9 June 2026.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6g-04", o: "b6g", type: "mc", marks: 2, diff: 2,
      stem: "Bramwell Cycles Co has a 31 December 2025 year end, and its auditor's report is dated 10 April 2026. Assuming no longer legal period applies, until at least which date must the audit file be kept?",
      options: ["31 December 2030", "9 June 2031", "10 April 2031", "10 April 2029"],
      answer: 2,
      wrong: { 0: "This counts five years from the year end, not from the report date.", 1: "This counts from the assembly deadline, not from the report date.", 3: "This is only three years after the report." },
      why: "The retention period is ordinarily at least five years from the date of the auditor's report: 10 April 2026 plus five years is 10 April 2031.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6g-05", o: "b6g", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are suitable safeguards for electronic audit files?",
      options: [
        "Password access limited to the engagement team",
        "Sending files to staff members' personal email accounts",
        "Regular back-ups stored securely",
        "Sharing one login among the whole office",
        "Leaving laptops unlocked at the client's premises"
      ],
      answer: [0, 2],
      wrong: { 1: "Personal email accounts lie outside the firm's controls and risk confidentiality.", 3: "A shared login removes accountability and access control.", 4: "Unlocked laptops risk unauthorised access." },
      why: "Restricting access protects confidentiality and integrity; secure back-ups protect accessibility and retrievability.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6g-06", o: "b6g", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. Audit working papers belong to the client because it paid for the audit.\n2. The audit firm may give the client extracts of its working papers at its discretion.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: working papers are the firm's property.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: extracts may be shared at the firm's discretion." },
      why: "Working papers are the property of the audit firm. It may share parts with the client if this does not harm the validity of the work or its independence.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6g-07", o: "b6g", type: "mc", marks: 2, diff: 3,
      stem: "Three months after the audit file of Inchcape Tools Co was assembled, the manager wants to add a memo explaining a judgement more fully. What is required?",
      options: [
        "The memo cannot be added once the file is assembled",
        "The memo replaces the original working paper, which is deleted",
        "The memo is added with the reasons, who added it and when",
        "The memo is added only with the client's written consent"
      ],
      answer: 2,
      wrong: { 0: "Additions after assembly are allowed if properly documented.", 1: "Nothing may be deleted after assembly.", 3: "The working papers are the firm's; the client's consent is not needed." },
      why: "ISA 230 allows documentation to be added after assembly if the auditor records the specific reasons, when and by whom it was made and reviewed; nothing may be deleted.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6g-08", o: "b6g", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about keeping audit files true or false?",
      rows: [
        "Files must be stored so they can be retrieved when needed",
        "Once assembled, documentation may be deleted if the partner agrees",
        "Local law may require a retention period longer than five years",
        "The retention period runs from the client's year end"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Files must be retrievable, may not be deleted after assembly, and are kept at least five years from the report date, or longer where the law requires.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6g-09", o: "b6g", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT an appropriate safeguard over audit working papers?",
      options: [
        "Locking signed-off papers against any further editing",
        "Encrypting laptops that hold client files",
        "Keeping paper files in locked storage",
        "Letting client staff edit papers to correct errors"
      ],
      answer: 3,
      wrong: { 0: "Locking signed-off work protects its integrity.", 1: "Encryption protects confidentiality if a laptop is lost.", 2: "Locked storage protects paper files." },
      why: "The working papers are the auditor's independent record. Letting client staff change them would destroy their integrity and threaten independence.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6g-10", o: "b6g", type: "mc", marks: 2, diff: 3,
      stem: "A subsidiary's auditor's report is dated 2 March 2026; the group auditor's report is dated 20 March 2026. From which date does the five-year retention period for the subsidiary audit file run?",
      options: ["2 March 2026", "The subsidiary's year end", "20 March 2026", "The date the file is assembled"],
      answer: 2,
      wrong: { 0: "Where the group auditor's report is later, its date applies.", 1: "The period never runs from the year end.", 3: "Assembly date is not the starting point." },
      why: "ISQM 1: the period is ordinarily no shorter than five years from the auditor's report or, if later, the group auditor's report.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6g-11", o: "b6g", type: "mc", marks: 2, diff: 2,
      stem: "A former client's new auditor asks Penrose Hale & Co for copies of last year's working papers on Wickham Opticians Co. What should Penrose Hale do?",
      options: [
        "Release the papers at once, as auditors always share files with each other",
        "Release them only with the client's consent or where the law requires",
        "Destroy the papers, as the engagement has ended",
        "Send the papers to the client to pass on"
      ],
      answer: 1,
      wrong: { 0: "Confidentiality forbids release without authority.", 2: "The retention period still applies after the engagement ends.", 3: "Sending them to the client does not remove the need for consent and is not required." },
      why: "Client information is confidential. It may be disclosed only with the client's permission or where there is a legal or professional duty or right to do so.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6g-12", o: "b6g", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are aims that ISQM 1 sets for a firm's policies on engagement documentation?",
      options: [
        "Confidentiality",
        "Public availability",
        "Integrity",
        "Immediate destruction",
        "Client ownership"
      ],
      answer: [0, 2],
      wrong: { 1: "Documentation is private, not public.", 3: "Files must be retained, not destroyed quickly.", 4: "The firm owns its working papers." },
      why: "ISQM 1 requires policies that maintain the confidentiality, safe custody, integrity, accessibility and retrievability of engagement documentation.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6g-13", o: "b6g", type: "mc", marks: 2, diff: 2,
      stem: "Why should the final audit file be assembled promptly after the auditor's report?",
      options: [
        "To complete the record and reduce the risk of later unrecorded change",
        "So the client can review the file",
        "So the audit fee can be invoiced",
        "Because the auditor's report is not legally valid until the file is assembled"
      ],
      answer: 0,
      wrong: { 1: "The file is not assembled for the client's review.", 2: "Billing is unrelated to file assembly.", 3: "The report is valid when signed; assembly is administrative." },
      why: "Assembling the file within a time limit closes the record while the work is fresh and stops it being changed later without proper records.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6g-14", o: "b6g", type: "mc", marks: 2, diff: 1,
      stem: "An audit senior's unencrypted laptop holding client files is stolen from a car. Which aim of the firm's documentation policies is most directly at risk?",
      options: ["Objectivity", "Independence", "Professional competence", "Confidentiality"],
      answer: 3,
      wrong: { 0: "Objectivity concerns bias in judgement, not the loss of files.", 1: "Independence concerns relationships with the client.", 2: "Competence concerns skill and knowledge." },
      why: "Unprotected client information in the wrong hands breaches confidentiality; encryption is the safeguard that would have protected it.",
      rev: ['solve', 'fact']
    },
    {
      id: "b6g-15", o: "b6g", type: "match", marks: 2, diff: 2,
      stem: "Match each safeguard to the aim it most directly protects.",
      rows: [
        "Encrypting laptops and file transfers",
        "Locking working papers once signed off",
        "Keeping secure back-up copies"
      ],
      cols: ["Confidentiality", "Integrity", "Retrievability"],
      answer: [0, 1, 2],
      why: "Encryption keeps information private; locking signed-off work stops unrecorded changes; back-ups make sure files can still be found and read.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-b6-01", area: "b", o: ["b6a", "b6b", "b6c", "b6d", "b6e"],
      scenario: "Hollis Tern & Co audits Wrenfield Garden Centres Co, which has a 31 March 2027 year end. This year Wrenfield opened three new stores and in September moved its payroll to a new computer system. The board wants the auditor's report signed within eight weeks of the year end, so the audit partner, Maeve Lorrimer, has planned an interim visit in December and a final visit in May. She has added a senior with experience of payroll systems to the team. At the December visit the team found that purchase invoices had been matched to goods received notes and approved in every case tested from April to November. In the new payroll system, however, overtime had been paid without a manager's approval in six of the 25 cases tested.",
      items: [
        {
          id: "mtq-b6-01-1", type: "mc", marks: 2, diff: 2,
          stem: "Which of the following would be set out in Hollis Tern's overall audit strategy rather than in the audit plan?",
          options: [
            "The sample size for testing payroll overtime",
            "Holding an interim visit in December and a final one in May",
            "The detailed steps for testing cut-off of purchases at 31 March 2027",
            "The invoice numbers chosen for testing approval"
          ],
          answer: 1,
          wrong: { 0: "Sample sizes are part of the nature and extent of procedures in the audit plan.", 2: "Detailed test steps belong in the audit plan.", 3: "The items selected are recorded in the plan and working papers." },
          why: "When and how resources are deployed, such as interim and final visits, is part of the nature, timing and extent of resources set in the overall audit strategy.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b6-01-2", type: "mc", marks: 2, diff: 1,
          stem: "Adding a senior experienced in payroll systems to the team is an example of which benefit of planning?",
          options: [
            "Assigning team members with suitable skills",
            "Removing the need for tests of controls",
            "Reducing the inherent risk of payroll",
            "Allowing the client to choose the audit team"
          ],
          answer: 0,
          wrong: { 1: "Skilled staff carry out tests of controls; they do not remove the need for them.", 2: "Inherent risk belongs to the client's business and is not changed by staffing.", 3: "The firm, not the client, selects the team." },
          why: "ISA 300 says planning helps the partner select team members with appropriate capabilities and competence and assign work to them; the new payroll system called for such skills.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b6-01-3", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO of the following procedures could the team carry out at the December interim visit?",
          options: [
            "A walk-through of the new payroll system",
            "Attending the inventory count at 31 March",
            "Vouching fixtures bought for the new stores so far to invoices",
            "Reviewing events after the reporting period",
            "Obtaining written representations on the final statements"
          ],
          answer: [0, 2],
          wrong: { 1: "The 31 March count takes place at the year end, after the interim.", 3: "Events after the reporting period cannot be reviewed before the year end.", 4: "Representations relate to the final statements and are obtained at completion." },
          why: "A walk-through confirms the understanding of the new system, and additions made so far can be tested substantively before the year end.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b6-01-4", type: "match", marks: 2, diff: 2,
          stem: "Given the December findings, are the following statements about the final audit correct?",
          rows: [
            "Substantive testing of purchases can be reduced",
            "The payroll overtime control can be relied on",
            "The overtime deficiency should be reported to Wrenfield's management",
            "No substantive testing of purchases is needed at all"
          ],
          cols: ["Yes", "No"],
          answer: [0, 1, 0, 1],
          why: "Effective purchase controls allow less substantive testing, but material areas still need some substantive work. The overtime control failed, so it cannot be relied on and the deficiency is reported to management.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b6-01-5", type: "mc", marks: 2, diff: 2,
          stem: "Which of the following procedures can only be done at the May final visit?",
          options: [
            "Testing approval of overtime for October and November",
            "Updating the notes of the purchases system",
            "Testing controls over store takings for the months April to November",
            "Checking that 31 March payables are recorded in the right period"
          ],
          answer: 3,
          wrong: { 0: "Overtime already paid can be tested at the interim.", 1: "System notes can be updated during the year.", 2: "Takings for months already passed can be tested at the interim." },
          why: "Cut-off of year-end payables needs transactions either side of 31 March, which exist only after the year end.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-b6-02", area: "b", o: ["b6f", "b6g"],
      scenario: "Quarrington Bell & Co signed its auditor's report on Ferncastle Brewing Co on 15 May 2026. Reviewing the file, the manager, Oskar Delamere, finds this working paper by a trainee: 'Objective: to confirm that purchase invoices are approved before payment. Twenty invoices tested; all approved. Conclusion: the control operated effectively. Prepared by R. Sato, 3 March 2026.' During the year Ferncastle signed a ten-year lease on a new brewery. Ferncastle's finance director has asked for a full copy of the audit file so that her staff can use it in place of their own records. The firm keeps electronic files on laptops.",
      items: [
        {
          id: "mtq-b6-02-1", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO details are missing from the trainee's working paper?",
          options: [
            "The numbers of the invoices tested",
            "The client's approval of the working paper",
            "Who reviewed the paper and when",
            "Copies of all purchase invoices for the year",
            "The name of the person who prepared it"
          ],
          answer: [0, 2],
          wrong: { 1: "The client does not approve the auditor's working papers.", 3: "Only the items tested need to be identified, not the whole population.", 4: "The preparer, R. Sato, and the date are already shown." },
          why: "ISA 230 requires the identifying characteristics of the items tested and a record of who reviewed the work, when and to what extent.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b6-02-2", type: "mc", marks: 2, diff: 2,
          stem: "By which date should the final audit file of Ferncastle ordinarily be assembled?",
          options: ["14 June 2026", "30 June 2026", "14 July 2026", "15 May 2027"],
          answer: 2,
          wrong: { 0: "14 June is only 30 days after the report.", 1: "30 June is 46 days after the report, short of the 60-day limit.", 3: "A year later is well beyond the time limit." },
          why: "Ordinarily within 60 days of the report: 16 days remain in May, 30 in June (46) and 14 in July (60), giving 14 July 2026.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b6-02-3", type: "mc", marks: 2, diff: 1,
          stem: "On which audit file should a copy of the new ten-year lease be kept?",
          options: [
            "The permanent file, as it stays relevant for future audits",
            "The current file only, as it was signed this year",
            "Neither, as leases are the client's records",
            "The firm's marketing file"
          ],
          answer: 0,
          wrong: { 1: "Although signed this year, the lease matters for ten years of audits.", 2: "Key contracts are kept on the audit file as evidence and for future audits.", 3: "Client documents are not kept on marketing files." },
          why: "Documents of continuing importance, such as long leases, loan agreements and the constitution, are kept on the permanent file.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b6-02-4", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements correct?",
          rows: [
            "The audit file belongs to Quarrington Bell & Co",
            "The firm must give Ferncastle the full file so its staff can use it as their records",
            "The firm's laptops holding the file should be encrypted",
            "After assembly, the trainee's paper may be deleted and redone without any record"
          ],
          cols: ["Yes", "No"],
          answer: [0, 1, 0, 1],
          why: "Working papers are the firm's property and are no substitute for the client's records. Encryption protects confidentiality, and nothing may be deleted after assembly; changes must be recorded.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b6-02-5", type: "mc", marks: 2, diff: 2,
          stem: "Assuming no longer legal period applies, until at least which date must the firm keep the Ferncastle audit file?",
          options: ["31 December 2030", "15 May 2031", "14 July 2031", "15 May 2028"],
          answer: 1,
          wrong: { 0: "The period runs from the report date, not a year end.", 2: "The period runs from the report date, not the assembly deadline.", 3: "That is only two years after the report." },
          why: "Audit documentation is ordinarily kept for no shorter than five years from the date of the auditor's report: 15 May 2026 plus five years.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-b6-03",
      area: "b",
      o: ["b6b", "b6e", "b6f", "b5b"],
      scenario: "You are an audit senior at Gorsefield & Co, planning the audit of Ellerby Co, a wholesaler of building materials, for the year ending 31 December 20X7. This is the firm's second year as auditor. The audit manager, Nadia Brook, has given you these notes from the planning meeting.\n\n(1) An interim audit will take place in October. The team will update the systems notes and test the controls over purchases and payroll, which the firm plans to rely on.\n\n(2) Last year, a junior's working papers on payroll did not record which employees had been tested, and the reviewer's sign-off was missing from two files.\n\n(3) Ellerby's managing director, Ravi Sandhu, suspects that warehouse staff are stealing goods. He has asked the audit team to 'find out who is doing it' during the audit.\n\n(4) Ellerby wants the auditor's report signed by 15 February 20X8, three weeks earlier than last year, because its bank needs the audited financial statements sooner.\n\nNadia has asked you to draft the overall audit strategy, to set up the current audit file, and to brief the team on what to record. The firm's policy is to keep audit files for at least five years after the report date.",
      items: [
        {
          id: "mtq-b6-03-1",
          type: "mr",
          marks: 2,
          diff: 1,
          stem: "Which TWO of the following are purposes of audit documentation?",
          options: [
            "To give evidence that the audit was planned and performed in line with ISAs",
            "To stand in for Ellerby's own records of the items the auditor tested",
            "To help the engagement team be directed, supervised and reviewed",
            "To show Ellerby's management how it should correct its controls"
          ],
          answer: [0, 2],
          wrong: { "1": "Working papers belong to the firm and are no substitute for the client's accounting records.", "3": "Advice on controls goes in the report to management; it is not why audit work is documented." },
          why: "Documentation is evidence of the basis for the auditor's conclusions and of compliance with ISAs, and it lets seniors direct, supervise and review the work.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b6-03-2",
          type: "mc",
          marks: 2,
          diff: 2,
          stem: "In the light of fact (2), which of the following should every payroll working paper this year include?\n(1) The identifying characteristics of the items tested, such as employee numbers\n(2) Who reviewed the work, and when\n(3) Every superseded draft of the working paper\n(4) The client's original payroll records for the months tested\nWhich of the items are required?",
          options: ["1 and 2 only", "1 and 3 only", "2 and 4 only", "3 and 4 only"],
          answer: 0,
          wrong: {
            1: "Superseded drafts need not be kept.",
            2: "The client's original records stay with the client; the paper records what was inspected.",
            3: "Neither drafts nor the client's original records are required on the file."
          },
          why: "ISA 230 requires the identifying characteristics of items tested, who did the work and when, and who reviewed it and when, so that an experienced auditor can follow what was done.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b6-03-3",
          type: "mc",
          marks: 2,
          diff: 2,
          stem: "Which words correctly complete this sentence?\nIf the October tests show the purchases controls operated effectively, the final audit may use ________ substantive testing of purchases, after ________.",
          options: [
            "no / confirming the controls by asking staff at the year end",
            "more / testing the same controls again for the whole year",
            "less / no further work, as the interim tests already cover the year",
            "less / obtaining evidence on the controls for the remaining months"
          ],
          answer: 3,
          wrong: {
            0: "Effective controls reduce substantive work but never remove it, and enquiry alone is not enough evidence.",
            1: "Effective controls allow less substantive work, not more; the controls need not be retested for the months already covered.",
            2: "Interim tests cover only the months tested; evidence is needed for the period from October to the year end."
          },
          why: "Controls found effective at the interim audit allow reduced substantive work, but the auditor must obtain evidence that they continued to operate, and about any changes, for the rest of the year.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b6-03-4",
          type: "mc",
          marks: 2,
          diff: 2,
          stem: "How should Gorsefield & Co respond to Ravi Sandhu's request in fact (3)?",
          options: [
            "Agree, as ISA 240 requires the auditor to find every fraud",
            "Refuse to consider fraud at all, as fraud is management's job",
            "Agree, and add the work to the audit at no extra fee",
            "Explain the auditor's duty, and offer a separate engagement"
          ],
          answer: 3,
          wrong: {
            0: "The auditor seeks reasonable assurance that the statements are free from material misstatement, including by fraud; it is not required to find every fraud.",
            1: "The auditor must still consider the risk of material misstatement due to fraud, such as theft of inventory.",
            2: "An investigation is outside the audit and needs its own terms; doing it free affects scope and fees."
          },
          why: "Preventing and detecting fraud is the responsibility of management and those charged with governance. The auditor explains its own limited duty under ISA 240 and can offer a fraud investigation as a separate engagement.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b6-03-5",
          type: "mr",
          marks: 2,
          diff: 2,
          stem: "Fact (4) will most directly change which TWO matters set out in the overall audit strategy?",
          options: [
            "The financial reporting framework Ellerby applies",
            "The timing of the audit work and of reporting",
            "Materiality for the financial statements as a whole",
            "The team members assigned and when they are needed"
          ],
          answer: [1, 3],
          wrong: { "0": "An earlier deadline does not change the framework the statements are prepared under.", "2": "Materiality depends on the figures and users, not on the reporting date." },
          why: "An earlier report date changes the reporting timetable and when work is done, and means more staff, or staff available earlier, must be planned for.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: [
    {
      id: "cr-b6-01",
      area: "b",
      o: ["b6b", "b6c", "b6e", "b6f", "b3b"],
      scenario: "Oakhurst Lewin & Co has just been appointed auditor of Pellbridge Co, a chain of 28 garden and home stores, for the year ending 31 January 20X8. You are the audit senior and have been asked to help the audit manager, Tom Eardley, plan the audit. Pellbridge's previous auditor gave an unmodified opinion last year.\n\nFrom a meeting with the finance director, Lena Morrow, you have noted the following.\n\nPellbridge's year end falls just after its busiest period for indoor goods, and inventory is counted at every store on 31 January by store staff. The company's internal audit team of three attends the counts at six stores each year and reports to the audit committee.\n\nIn September 20X7 Pellbridge opened four new stores, two of them on sites bought for $6.2m in total. The fitting-out of the new stores cost a further $1.9m, which has been capitalised.\n\nPellbridge introduced a loyalty scheme in March 20X7: customers earn points worth 2% of what they spend, which they can use against future purchases. Lena expects about 70% of points to be used.\n\nThe board wants the audited financial statements published by 31 March 20X8, a month earlier than last year, ahead of a planned share issue to raise funds for more stores.\n\nTom intends to carry out an interim audit in November 20X7, testing controls over purchases and payroll, and the final audit in February and March 20X8. He has reminded the team that last year the firm's internal review of another client's file found working papers with no record of who had reviewed them.",
      items: [
        {
          id: "cr-b6-01-1",
          type: "write",
          marks: 3,
          diff: 1,
          stem: "Explain THREE purposes of audit documentation.",
          guide: [
            { p: "It gives evidence of the auditor's basis for its conclusions on the overall objectives, and so supports the opinion.", m: 1 },
            { p: "It gives evidence that the audit was planned and performed in line with ISAs and legal and regulatory requirements.", m: 1 },
            { p: "It helps the engagement team plan and perform the audit, and helps seniors direct, supervise and review the work.", m: 1 },
            { p: "It makes the team accountable for its work, and lets quality reviews and external inspections be carried out.", m: 1 },
            { p: "It keeps a record of matters of continuing importance for future audits.", m: 1 }
          ],
          model: "Audit documentation provides evidence of the basis for the auditor's conclusions, so that the opinion is supported by the work recorded. It provides evidence that the audit was planned and performed in accordance with ISAs and the law, which matters if the work is later challenged or inspected. It also helps the team plan and perform the audit and allows the manager and partner to direct, supervise and review the work, as recording who reviewed each paper shows; and it lets the firm carry out quality reviews and keeps a record of matters of continuing importance for later audits.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-b6-01-2",
          type: "write",
          marks: 5,
          diff: 2,
          stem: "Describe FIVE matters that should be set out in the overall audit strategy for Pellbridge Co, using the information above where relevant.",
          guide: [
            { p: "The characteristics of the engagement that define its scope: the financial reporting framework (for example IFRS), the 28 stores and locations to visit, and the need to audit opening balances as a new client.", m: 1 },
            { p: "The reporting objectives and timing: the deadline of 31 March 20X8, a month earlier than last year, the dates of the interim (November) and final audits, and key meetings with management and the audit committee.", m: 1 },
            { p: "Significant factors that direct the team's work: materiality, the areas of higher risk identified (new stores, loyalty scheme, inventory counts), and the planned share issue.", m: 1 },
            { p: "The results of preliminary engagement activities, such as communication with the previous auditor and knowledge gained on accepting the client.", m: 1 },
            { p: "The nature, timing and extent of resources: experienced staff for risky areas, numbers of staff to attend counts at selected stores, and any experts (for example for property valuation).", m: 1 },
            { p: "The planned approach: reliance on controls over purchases and payroll tested at the interim audit, and whether the work of internal audit will be used.", m: 1 }
          ],
          model: "The overall audit strategy should set out the scope of the engagement: the reporting framework, the 28 stores and which will be visited, and the extra work on opening balances because this is the firm's first year. It should record the reporting timetable, including the deadline of 31 March 20X8, a month earlier than before, the timing of the November interim audit and the final audit, and when the team will meet management and the audit committee. It should set out the significant factors that direct the work, including materiality and the areas of higher risk such as the new stores, the loyalty scheme and the inventory counts. It should describe the resources needed, such as experienced staff for the risky areas and enough staff to attend counts at a sample of stores on 31 January. Finally, it should set out the approach, including reliance on controls over purchases and payroll and whether internal audit's count work will be used.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-b6-01-3",
          type: "write",
          marks: 4,
          diff: 2,
          stem: "Explain how the results of the tests of controls at the November interim audit will affect the final audit of Pellbridge Co.",
          guide: [
            { p: "If the controls over purchases and payroll are found to operate effectively, control risk is assessed as lower and the extent of substantive procedures at the final audit can be reduced (for example smaller samples, more analytical procedures).", m: 1 },
            { p: "If deviations are found, the controls cannot be relied on: control risk is higher, so substantive testing at the final audit must be increased.", m: 1 },
            { p: "Deficiencies found at the interim audit should be reported to management and those charged with governance, and the final audit should check whether they have been put right.", m: 1 },
            { p: "The interim tests cover only part of the year, so at the final audit the auditor must obtain evidence that the controls continued to operate from November to 31 January, and about any changes.", m: 1 },
            { p: "Some substantive procedures are always needed for material balances, whatever the results of the tests of controls.", m: 1 }
          ],
          model: "If the interim tests show that the purchases and payroll controls operated effectively, the auditor can assess control risk as lower and reduce the extent of substantive work at the final audit, for example by using smaller samples or more substantive analytical procedures. However, the interim tests cover only the months to November, so at the final audit the team must obtain evidence that the controls kept operating to 31 January and find out whether they changed. If the tests found deviations, the auditor cannot rely on the controls and must carry out more substantive testing at the final audit, and the deficiencies should be reported to management and the audit committee. Even with effective controls, substantive procedures are still needed on each material balance.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-b6-01-4",
          type: "write",
          marks: 8,
          diff: 2,
          stem: "Describe FOUR audit risks and explain the auditor's response to each in planning the audit of Pellbridge Co. (1 mark for each risk and 1 mark for each response.)",
          guide: [
            { p: "Risk: this is a first-year audit, so opening balances may be misstated and comparatives wrong, with less knowledge of the client.", m: 1 },
            { p: "Response: contact the previous auditor and, with permission, review its working papers on opening balances; perform extra procedures on opening balances such as after-date receipts and payments.", m: 1 },
            { p: "Risk: inventory is counted at 28 stores by store staff at the busy year end, so inventory may be misstated (existence) if counts are inaccurate.", m: 1 },
            { p: "Response: review the count instructions, attend counts at a sample of stores, chosen by risk, performing test counts in both directions and cut-off checks.", m: 1 },
            { p: "Risk: relying on internal audit's attendance at six stores is a detection risk, as its work may not be adequate.", m: 1 },
            { p: "Response: evaluate internal audit's objectivity and competence, review its count reports and reperform some of its work before using it.", m: 1 },
            { p: "Risk: $1.9m of fitting-out costs have been capitalised, which may include repairs or other costs that are not capital, so PPE may be overstated; the new sites also need correct split of land and buildings for depreciation.", m: 1 },
            { p: "Response: agree a sample of capitalised costs to invoices and check each is directly attributable to bringing the stores into use; agree the purchase of the sites to completion documents and check the split of land and buildings.", m: 1 },
            { p: "Risk: under IFRS 15 part of the revenue on sales earning loyalty points should be deferred for points expected to be used; if all is recognised, revenue is overstated and contract liabilities understated.", m: 1 },
            { p: "Response: discuss the accounting with Lena Morrow, recalculate the deferred revenue using points issued and the 70% expected use, and compare the 70% with actual use of points so far.", m: 1 },
            { p: "Risk: the planned share issue and earlier deadline give management a reason to overstate profit and less time to prepare and audit the statements, increasing the risk of error.", m: 1 },
            { p: "Response: plan the timetable with management early, assign enough experienced staff, and pay particular attention to judgements that increase profit.", m: 1 }
          ],
          model: "1 First-year audit. As this is the firm's first audit of Pellbridge, opening balances may be misstated and the team has less knowledge of the client. Response: contact the previous auditor and, with permission, review its files on opening balances, and carry out extra procedures such as reviewing cash received and paid after last year end.\n\n2 Inventory counts. Inventory is counted at 28 stores by store staff just after the busiest season, so counting errors may misstate inventory. Response: review the count instructions, attend counts at a sample of higher-risk stores, and make test counts from the floor to the sheets and from the sheets to the floor, recording cut-off details.\n\n3 Fitting-out costs. $1.9m of fitting-out costs have been capitalised, and some, such as repairs or opening events, may not be capital, overstating PPE. Response: agree a sample of costs to invoices and confirm that each is directly attributable to bringing the stores into use; any other cost should be expensed.\n\n4 Loyalty scheme. Revenue relating to points expected to be used should be deferred. If all revenue has been recognised at the point of sale, revenue is overstated and liabilities understated. Response: discuss the accounting with the finance director, recalculate the deferral using points issued and the 70% expected redemption, and compare that rate with actual redemptions to date.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
