// ACCA AA part E2: Going concern. Original content (see acca/tools/FORMAT.md).
(window.ACCA_AA_DATA = window.ACCA_AA_DATA || {}).e2 = {
  lessons: {
    e2a: {
      cap: "Going concern basis",
      tldr: "Accounts assume the business carries on; if that is wrong, values change, so the auditor must test the assumption on every audit.",
      icon: "growth",
      points: [
        { h: "What the basis means", t: "Under the **going concern basis** the entity is treated as carrying on in business for the **foreseeable future**, with no need or intention to liquidate or stop trading." },
        { h: "Why values depend on it", t: "Assets are carried at amounts the business expects to **recover by using them** in the normal course of business, and liabilities are shown as falling due in the **normal course**." },
        { h: "When it fails", t: "If the business will not carry on, a **break-up basis** may be needed: assets at what a quick sale would bring, extra liabilities such as redundancy, and long-term debt reclassified as current." },
        { h: "The usual case", t: "Most financial statements are prepared on the going concern basis. IFRS requires it **unless management intends to liquidate** the entity or stop trading, or has **no realistic alternative** but to do so." },
        { h: "Why the auditor reviews it", t: "A wrong basis can misstate **every figure** in the statements, so the error would be **pervasive**. The auditor must therefore consider going concern on **every audit**, not only when trouble shows." },
        { h: "Users rely on it", t: "Lenders, suppliers and investors read accounts assuming the business will carry on. A hidden doubt about its survival would **mislead** them badly." },
        { h: "Throughout the audit", t: "The auditor watches for doubts at **planning**, during **risk assessment** and fieldwork, and again at the **final review**, because evidence of trouble can appear at any stage." }
      ],
      visual: {
        kind: "compare", title: "Going concern or break-up",
        cols: ["Going concern basis", "Break-up basis"],
        rows: [
          { h: "Assumes", cells: ["Business carries on", "Business will stop"] },
          { h: "Non-current assets", cells: ["Cost or value in use", "Forced-sale value"] },
          { h: "Long-term loans", cells: ["Non-current where due later", "All current"] },
          { h: "Closure costs", cells: ["Not provided", "Provided, such as redundancy"] }
        ]
      },
      terms: [
        { t: "Going concern basis", d: "The basis of preparing financial statements that assumes the entity will carry on in business for the foreseeable future." },
        { t: "Foreseeable future", d: "The period ahead over which management assesses going concern: under IFRS at least twelve months from the end of the reporting period." },
        { t: "Break-up basis", d: "A basis that values assets and liabilities on the footing that the business will be wound up or stop trading." }
      ],
      example: {
        scenario: "Hollinmere Co makes specialist moulds. Its main machine is carried at $2.4m, its depreciated cost. A dealer would pay only $0.6m for it in a quick sale. Its bank loan of $3m is repayable in four years.",
        steps: [
          "On the going concern basis the machine stays at $2.4m, as the business will use it to earn income.",
          "The loan is shown as non-current, as it is not due within twelve months.",
          "If Hollinmere were to stop trading, the machine would be written down towards $0.6m.",
          "The loan would become payable now and be shown as current, and closure costs would be provided."
        ],
        answer: "The choice of basis changes asset values, the split of liabilities and the provisions, which is why the auditor must test it."
      },
      traps: [
        { wrong: "Going concern is only checked when a client is in trouble.", right: "The auditor considers it on every audit." },
        { wrong: "The going concern basis means profits are expected.", right: "It means the business is expected to carry on, profitable or not." },
        { wrong: "A wrong basis affects only a few balances.", right: "It can change almost every figure, so its effect is pervasive." }
      ],
      check: {
        q: "Under the going concern basis, the entity is assumed to:",
        options: ["carry on trading for the foreseeable future", "make a profit every year", "be sold within twelve months"],
        answer: 0,
        why: "The going concern basis assumes the entity will carry on in business for the foreseeable future, with no need or intention to stop trading."
      }
    },
    e2b: {
      cap: "Who does what",
      tldr: "Management assesses going concern and discloses doubts; the auditor tests and concludes on it, but cannot promise survival.",
      icon: "people",
      points: [
        { h: "Management assesses", t: "**Management** must assess whether the entity can carry on as a going concern and so whether the going concern basis is appropriate. IFRS asks it to look **at least twelve months** from the end of the reporting period." },
        { h: "Management discloses", t: "Management must **disclose** any material uncertainties about events or conditions that may cast significant doubt on the entity's ability to carry on." },
        { h: "Auditor's first duty", t: "The **auditor** must obtain **sufficient appropriate evidence** on whether management's use of the going concern basis is **appropriate**." },
        { h: "Auditor's second duty", t: "The auditor must also **conclude** whether a **material uncertainty** exists about the entity's ability to carry on, and report as the ISAs require." },
        { h: "The same period", t: "The auditor's evaluation covers the **same period** as management's assessment. If management looked less than **twelve months** ahead from the year end, the auditor asks it to **extend** its assessment." },
        { h: "Beyond the period", t: "The auditor also **enquires** of management whether it knows of events or conditions **beyond** the assessment period that may cast doubt on going concern." },
        { h: "No guarantee", t: "The auditor **cannot predict** the future. A report that says nothing about going concern is **not a guarantee** that the entity will carry on: an inherent limit of an audit." },
        { h: "No assessment made", t: "In a small entity management may have made **no formal assessment**. The auditor then discusses its basis for the assumption and its plans; the auditor does **not** make the assessment for it." }
      ],
      visual: {
        kind: "compare", title: "Going concern: two roles",
        cols: ["Management", "Auditor"],
        rows: [
          { h: "Assessment", cells: ["Makes it, at least twelve months", "Evaluates it, same period"] },
          { h: "Basis", cells: ["Uses it unless it intends, or has, to stop", "Concludes whether basis is appropriate"] },
          { h: "Uncertainty", cells: ["Discloses any material uncertainty", "Concludes whether one exists"] },
          { h: "Report", cells: ["Approves financial statements", "Reports on them under ISA 570"] }
        ]
      },
      terms: [
        { t: "Material uncertainty (going concern)", d: "An uncertainty about events or conditions that may cast significant doubt on an entity's ability to carry on, so large that clear disclosure is needed." },
        { t: "Significant doubt", d: "A real question, based on events or conditions, about whether the entity can carry on in business." },
        { t: "ISA 570", d: "The auditing standard on going concern, setting out the auditor's duties and how findings affect the auditor's report." }
      ],
      example: {
        scenario: "The directors of Ravensholt Co prepared a going concern assessment covering the nine months after its year end of 31 March. The auditor is due to sign the report in June.",
        steps: [
          "Management's duty: assess going concern for at least twelve months from the end of the reporting period.",
          "Nine months from 31 March falls short of twelve months.",
          "The auditor's duty: evaluate the assessment over the same period, so the auditor asks the directors to extend it.",
          "The auditor also asks whether they know of events beyond the period that could matter."
        ],
        answer: "The auditor requests that the directors extend their assessment to at least twelve months from 31 March, and does not do it for them."
      },
      traps: [
        { wrong: "The auditor prepares the going concern assessment.", right: "Management makes it; the auditor evaluates it." },
        { wrong: "A clean report guarantees the company will survive.", right: "The auditor cannot predict the future; no mention is not a guarantee." },
        { wrong: "Twelve months from the date of the auditor's report is what IFRS requires.", right: "IFRS asks for at least twelve months from the end of the reporting period." }
      ],
      check: {
        q: "Who is responsible for assessing whether the entity can carry on as a going concern?",
        options: ["The external auditor", "Management", "The entity's bank"],
        answer: 1,
        why: "Management prepares the financial statements and must assess the entity's ability to carry on; the auditor evaluates that assessment."
      }
    },
    e2c: {
      cap: "Signs of trouble",
      tldr: "Financial, operating and other signs, such as net liabilities, a lost key customer or a big lawsuit, may cast doubt on going concern.",
      icon: "warning",
      points: [
        { h: "Financial signs: position", t: "**Net liabilities** or **net current liabilities**; loans **due soon** with no realistic prospect of renewal; long-term assets financed by **short-term** borrowing such as an overdraft." },
        { h: "Financial signs: cash", t: "**Negative operating cash flows**, heavy **operating losses**, falling value of assets that generate cash, and **dividends** paid late or stopped." },
        { h: "Financial signs: creditors", t: "Unable to **pay suppliers** on time; suppliers moving from credit to **cash on delivery**; **loan covenants** breached; the bank or others **withdrawing** support; no finance for new products." },
        { h: "Operating signs", t: "Loss of **key managers** without replacement; loss of a **major market, key customer, licence or main supplier**; labour unrest; **shortages** of key supplies; a strong new **competitor**." },
        { h: "Other signs", t: "Breach of **capital or legal** requirements; **legal claims** the entity could not meet if lost; adverse **changes in law** or policy; **uninsured** disasters." },
        { h: "Read the scenario", t: "In the exam, link each sign to the facts and **explain why** it threatens survival: say what it does to cash, finance or trade, not just name it." },
        { h: "Weigh them together", t: "One sign alone may not mean doubt, and **mitigating factors** count: a lost customer may be replaced, a parent may promise support. Signs together build the picture." }
      ],
      visual: {
        kind: "compare", title: "Three kinds of sign",
        cols: ["Kind", "Examples"],
        rows: [
          { h: "Financial", cells: ["Money and finance", "Net liabilities, overdue loans, covenant breach"] },
          { h: "Operating", cells: ["Running the business", "Lost key customer, supplier or managers"] },
          { h: "Other", cells: ["Law and outside events", "Big lawsuit, new law, uninsured loss"] }
        ]
      },
      terms: [
        { t: "Loan covenant", d: "A condition in a loan agreement, such as a minimum interest cover, which if breached may let the lender demand repayment." },
        { t: "Net current liabilities", d: "Current liabilities greater than current assets, so short-term debts cannot be met from short-term assets." },
        { t: "Mitigating factor", d: "A fact that lessens the threat from an event or condition, such as a new customer or a promise of finance." }
      ],
      example: {
        scenario: "Tarnwick Co's overdraft has grown from $0.2m to $1.9m this year and it is now at its limit. Its largest customer, 35% of revenue, has gone to a rival, and two suppliers now insist on cash on delivery. A $4m loan falls due for repayment four months after the year end.",
        steps: [
          "Overdraft at its limit: no headroom left to pay suppliers or wages.",
          "Lost customer: revenue and cash inflows will fall by about a third unless replaced.",
          "Cash on delivery: suppliers doubt Tarnwick can pay, so cash is needed sooner.",
          "Loan due soon: $4m must be repaid or renewed; with weaker trading, the bank may refuse."
        ],
        answer: "Together these signs may cast significant doubt on Tarnwick's ability to carry on, so the auditor must review going concern in depth."
      },
      traps: [
        { wrong: "Only financial ratios can signal going concern doubt.", right: "Operating and other signs, such as losing key staff or a lawsuit, count too." },
        { wrong: "A loss for one year means the business is not a going concern.", right: "A loss is a sign to weigh, not proof; mitigating factors count." },
        { wrong: "Naming the sign is enough in the exam.", right: "Explain why each sign threatens the business's survival." },
        { wrong: "A bonus issue of shares, or a decision to pay no dividend, signals going concern doubt.", right: "A bonus issue moves no cash, and choosing not to pay a dividend can be prudent. Only dividends in arrears, or stopped because cash has run out, point to doubt." }
      ],
      check: {
        q: "Which of these is an operating sign of going concern doubt?",
        options: ["Breach of a loan covenant", "Loss of the main supplier", "Net current liabilities"],
        answer: 1,
        why: "Losing the main supplier affects how the business runs, so it is an operating sign; the other two are financial."
      }
    },
    e2d: {
      cap: "Testing going concern",
      tldr: "The auditor tests the cash flow forecast, reads loan and finance papers, minutes and legal letters, and gets plans in writing.",
      icon: "search",
      points: [
        { h: "Cash flow forecast", t: "Obtain management's **cash flow forecast** for at least twelve months; **recalculate** it and **discuss** its key assumptions, such as sales growth and payment terms, with management." },
        { h: "Test the assumptions", t: "Compare assumptions with **past results**, the **order book**, signed contracts and the auditor's own knowledge. Check last year's forecast against **actual** results to see how reliable forecasting is." },
        { h: "Results after the year end", t: "Review **post year end** management accounts, cash book and bank statements and compare them with the forecast, to see whether it is being met." },
        { h: "Finance and loans", t: "Read **loan agreements** for repayment dates and **covenants**, recalculate covenant measures, and inspect **bank correspondence** about renewal or new facilities." },
        { h: "Support from others", t: "Where a parent or owner promises support, obtain the **written letter of support** and check that the supporter can **afford** to give it." },
        { h: "Minutes and lawyers", t: "Read **board minutes** for plans and problems; ask the entity's **lawyers** about claims that could not be paid if lost." },
        { h: "Management's plans", t: "Discuss management's **plans** to deal with the doubt (sell assets, cut costs, raise finance) and judge whether they are **feasible** and likely to improve matters." },
        { h: "Write it down", t: "Obtain **written representations** from management on its plans for future action and their feasibility, and review the **going concern disclosures** for adequacy." }
      ],
      visual: {
        kind: "flow", title: "A going concern review",
        steps: [
          { h: "Spot signs", t: "Events or conditions that may cast doubt" },
          { h: "Get the forecast", t: "Cash flows for at least twelve months" },
          { h: "Test it", t: "Assumptions, past accuracy, results since year end" },
          { h: "Finance and plans", t: "Loans, covenants, support letters, feasibility" },
          { h: "Conclude", t: "Basis appropriate? Material uncertainty? Disclosure adequate?" }
        ]
      },
      terms: [
        { t: "Cash flow forecast", d: "Management's estimate of cash coming in and going out over a future period, showing whether the entity can pay its debts." },
        { t: "Letter of support", d: "A written promise, usually from a parent company or owner, to provide finance so the entity can meet its debts." },
        { t: "Order book", d: "The orders a business has received from customers but not yet supplied, a guide to future revenue." }
      ],
      example: {
        scenario: "Pellbrook Co's cash flow forecast shows the overdraft back within its limit in eight months, assuming sales grow by 20% and a new $2m loan is agreed. Last year's forecast assumed 15% growth; actual growth was 3%.",
        steps: [
          "Recalculate the forecast to check its arithmetic.",
          "Compare the 20% growth with the order book and results since the year end.",
          "Note last year's forecast overstated growth by 12 points, so this one needs more scepticism.",
          "Inspect correspondence with the bank on the new $2m loan; obtain any agreement in principle.",
          "Obtain written representations on the plans and their feasibility."
        ],
        answer: "The forecast rests on optimistic growth and an unagreed loan, so the auditor needs firm evidence on both before relying on it."
      },
      traps: [
        { wrong: "Management's forecast is good evidence on its own.", right: "It is a projection by management: test the assumptions and past accuracy." },
        { wrong: "A written representation can replace testing the forecast.", right: "Representations support other evidence; they cannot replace it." },
        { wrong: "A parent's verbal promise of support is enough.", right: "Get the support in writing and check the parent can afford it." }
      ],
      check: {
        q: "Why compare last year's cash flow forecast with what actually happened?",
        options: ["To test the accuracy of last year's audit", "To judge how reliable management's forecasting is", "To calculate this year's profit"],
        answer: 1,
        why: "If past forecasts proved accurate, the current one is more likely to be reliable; if they were optimistic, the auditor needs more scepticism."
      }
    },
    e2e: {
      cap: "Disclosing the doubt",
      tldr: "Where a material uncertainty exists, the notes must describe the events, management's plans and say clearly that an uncertainty exists.",
      icon: "book",
      points: [
        { h: "When disclosure is needed", t: "If events or conditions cast significant doubt and a **material uncertainty** exists, the financial statements must **disclose** it, even though the going concern basis is still used." },
        { h: "What to describe", t: "The disclosure describes the **principal events or conditions** that cast the doubt, and **management's plans** for dealing with them." },
        { h: "A clear statement", t: "It **states plainly** that a material uncertainty exists that may cast significant doubt on the entity's ability to carry on, so it may be unable to realise its assets and pay its debts in the normal course of business." },
        { h: "Close calls", t: "Where events or conditions were found but management concludes **no material uncertainty** exists, the framework may still require disclosure of the events and of management's **significant judgements**." },
        { h: "Not a going concern", t: "If management concludes the entity is **not a going concern**, the going concern basis cannot be used; the statements are prepared on another basis and that basis is **disclosed**." },
        { h: "The auditor checks", t: "The auditor reviews the **going concern note** against the evidence: is it complete, clear and consistent with the forecasts, the loans and the plans the auditor has seen?" },
        { h: "Why it matters", t: "Adequate disclosure lets users see the risk. Whether it is adequate decides **which kind of auditor's report** is given." }
      ],
      visual: {
        kind: "flow", title: "What the going concern note says",
        steps: [
          { h: "Events or conditions", t: "What casts the doubt, such as a loan due" },
          { h: "Management's plans", t: "How management intends to deal with them" },
          { h: "Clear statement", t: "A material uncertainty exists that may cast significant doubt" },
          { h: "Consequence", t: "May be unable to realise assets and pay debts normally" }
        ]
      },
      terms: [
        { t: "Adequate disclosure", d: "Disclosure in the notes that is complete and clear enough for users to understand the uncertainty and its possible effects." },
        { t: "Close call", d: "A case where events or conditions cast doubt but management judges, and the auditor agrees, that no material uncertainty exists." }
      ],
      example: {
        scenario: "Stonecrake Co's $6m loan is due two months after the year end. The bank has not yet agreed to renew it. The directors' note says only: 'The directors are confident the loan will be renewed.'",
        steps: [
          "The loan due with no agreed renewal is an event that casts significant doubt.",
          "The uncertainty is material: without renewal Stonecrake cannot repay $6m.",
          "Required disclosure: the loan and its due date, the plan to renew, and a clear statement that a material uncertainty exists.",
          "The note gives only the directors' confidence and no clear statement of uncertainty."
        ],
        answer: "The disclosure is inadequate; the directors should expand the note, or the auditor's opinion will be modified."
      },
      traps: [
        { wrong: "A material uncertainty means the break-up basis must be used.", right: "The going concern basis can still be appropriate, with clear disclosure of the uncertainty." },
        { wrong: "Disclosing the directors' confidence is enough.", right: "The note must state clearly that a material uncertainty exists." },
        { wrong: "No material uncertainty means nothing need be said.", right: "In a close call, the events and significant judgements may still need disclosing." }
      ],
      check: {
        q: "Where a material uncertainty exists, the going concern note should describe the events, management's plans, and:",
        options: ["the auditor's opinion", "a clear statement that a material uncertainty exists", "the break-up value of every asset"],
        answer: 1,
        why: "The framework requires a clear statement that a material uncertainty exists that may cast significant doubt on the ability to carry on."
      }
    },
    e2f: {
      cap: "Effect on the report",
      tldr: "Disclosed uncertainty: unmodified with a separate section; undisclosed: qualified or adverse; wrong basis: adverse; no evidence: limitation.",
      icon: "flag",
      points: [
        { h: "All clear", t: "Basis appropriate and **no material uncertainty**: an **unmodified** opinion with nothing added about going concern." },
        { h: "Uncertainty, well disclosed", t: "Basis appropriate, a material uncertainty exists and is **adequately disclosed**: an **unmodified** opinion plus a separate section headed **Material Uncertainty Related to Going Concern**." },
        { h: "What that section says", t: "It draws attention to the **note** that discloses the matter and states that the **opinion is not modified** in respect of it. It is not an emphasis of matter paragraph." },
        { h: "Uncertainty, poorly disclosed", t: "A material uncertainty that is **not adequately disclosed** is a material misstatement: a **qualified** or **adverse** opinion, with the basis for opinion saying an uncertainty exists that the statements do not adequately disclose." },
        { h: "Basis wrong", t: "If the statements use the going concern basis when the entity **is not a going concern**, the error is pervasive: an **adverse** opinion, whatever is disclosed." },
        { h: "No assessment", t: "If management **will not make or extend** its assessment when asked, the auditor may lack evidence: a **qualified** opinion or a **disclaimer**, depending on how pervasive the effect is." },
        { h: "Tell those charged with governance", t: "The auditor tells **those charged with governance** about events or conditions found that may cast significant doubt, unless all of them are involved in managing the entity." }
      ],
      visual: {
        kind: "compare", title: "Going concern findings and the report",
        cols: ["Finding", "Opinion", "Added to report"],
        rows: [
          { h: "No uncertainty", cells: ["Basis appropriate", "Unmodified", "Nothing"] },
          { h: "Disclosed", cells: ["Uncertainty adequately disclosed", "Unmodified", "Material uncertainty section"] },
          { h: "Not disclosed", cells: ["Uncertainty poorly disclosed", "Qualified or adverse", "Basis for opinion explains"] },
          { h: "Wrong basis", cells: ["Not a going concern", "Adverse", "Basis for adverse opinion"] },
          { h: "No assessment", cells: ["Evidence not available", "Qualified or disclaimer", "Basis explains limitation"] }
        ]
      },
      terms: [
        { t: "Material Uncertainty Related to Going Concern section", d: "A separate section of the auditor's report that points users to the note disclosing a going concern uncertainty and says the opinion is not modified." },
        { t: "Adverse opinion", d: "An opinion that the financial statements do not give a true and fair view, given for misstatements that are material and pervasive." }
      ],
      example: {
        scenario: "Brackwater Co's main loan is due soon and the bank's decision on renewal is not yet known. The auditor agrees the going concern basis is appropriate but a material uncertainty exists. Note 2 describes the loan, the directors' plans and states that a material uncertainty exists.",
        steps: [
          "Basis: appropriate, so no adverse opinion on that ground.",
          "Uncertainty: exists, and note 2 discloses it adequately.",
          "So the financial statements are not misstated: the opinion is unmodified.",
          "Add a Material Uncertainty Related to Going Concern section referring to note 2, saying the opinion is not modified."
        ],
        answer: "Unmodified opinion with a Material Uncertainty Related to Going Concern section; had note 2 been inadequate, the opinion would be qualified or adverse."
      },
      traps: [
        { wrong: "A material uncertainty always leads to a modified opinion.", right: "If adequately disclosed, the opinion is unmodified, with a separate section." },
        { wrong: "The going concern uncertainty goes in an emphasis of matter paragraph.", right: "It has its own section: Material Uncertainty Related to Going Concern." },
        { wrong: "Disclosing that the entity is not a going concern makes the going concern basis acceptable.", right: "Using the basis when the entity is not a going concern gives an adverse opinion." }
      ],
      check: {
        q: "A material uncertainty about going concern is adequately disclosed. What opinion does the auditor give?",
        options: ["Qualified", "Unmodified", "Disclaimer"],
        answer: 1,
        why: "Adequate disclosure means no misstatement, so the opinion is unmodified; a Material Uncertainty Related to Going Concern section is added."
      }
    }
  },
  questions: [
    // e2a: the going concern basis
    {
      id: "e2a-01", o: "e2a", type: "mc", marks: 2, diff: 1,
      stem: "Under the going concern basis of accounting, an entity is assumed to ________.\nWhich words correctly complete this sentence?",
      options: ["carry on in business for the foreseeable future", "be profitable in the coming year", "be able to raise new finance from its bank whenever needed", "have no liabilities due within twelve months"],
      answer: 0,
      wrong: { 1: "The basis concerns survival, not profit: a loss-making business can still be a going concern.", 2: "Access to finance may support the assumption but is not what the basis means.", 3: "Current liabilities are normal; the basis assumes they are paid in the normal course." },
      why: "The going concern basis treats the entity as continuing in business for the foreseeable future, with neither the intention nor the need to liquidate or stop trading.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-02", o: "e2a", type: "mc", marks: 2, diff: 1,
      stem: "IFRS requires financial statements to be prepared on the going concern basis unless management ________.\nWhich words correctly complete this sentence?",
      options: ["expects a loss in the next year", "has breached a loan covenant and the lender has not yet granted a waiver", "cannot pay a dividend", "intends to liquidate or stop trading, or has no realistic alternative"],
      answer: 3,
      wrong: { 0: "An expected loss is a sign to weigh, not a reason to abandon the basis.", 1: "A covenant breach may cast doubt, but the basis is still used if the entity can carry on.", 2: "Not paying a dividend may be a warning sign, but it does not by itself rule out the basis." },
      why: "The basis is used unless management intends to liquidate the entity or cease trading, or has no realistic alternative but to do so.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-03", o: "e2a", type: "mr", marks: 2, diff: 2,
      stem: "Kestrelby Co is to be wound up, so its financial statements are prepared on a break-up basis instead of the going concern basis. Which TWO changes would you expect?",
      options: ["Non-current assets written down to the amounts a quick sale would bring", "Long-term loans reclassified as current liabilities", "Inventory revalued above cost to its expected selling price", "Depreciation rates halved to reflect shorter use", "Provisions for future closure costs removed"],
      answer: [0, 1],
      wrong: { 2: "Prudence still applies: inventory is not written up above cost; a forced sale usually lowers its value.", 3: "Assets are valued at realisable amounts, not depreciated over a longer or shorter life.", 4: "Closure costs such as redundancy are provided for, not removed, on a break-up basis." },
      why: "On a break-up basis assets are valued at what can be realised, often in a forced sale, and liabilities fall due now, so long-term debt becomes current.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-04", o: "e2a", type: "mc", marks: 2, diff: 2,
      stem: "Why is a wrongly applied going concern basis usually regarded as a pervasive matter for the financial statements?",
      options: ["It always arises from fraud by management, which must be reported", "It affects how nearly every balance is measured and classified", "It affects only the disclosure notes", "It must be reported to a regulator"],
      answer: 1,
      wrong: { 0: "A wrong basis can come from error or over-optimism, not only fraud.", 2: "The basis drives measurement and classification, not just the notes.", 3: "Reporting to regulators is not why the effect is pervasive." },
      why: "The basis decides how assets are valued and how liabilities are classified, so an inappropriate basis affects the financial statements as a whole.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-05", o: "e2a", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about the going concern basis true or false?",
      rows: ["Assets are measured on the expectation that they will be used in the normal course of business", "A loss-making entity can never use the going concern basis", "The auditor considers going concern only where there are signs of difficulty", "A wrong going concern basis can affect almost every figure in the financial statements"],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "The basis assumes assets are recovered through use in the normal course. A loss does not rule it out. The auditor considers going concern on every audit, because a wrong basis would misstate the statements as a whole.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-06", o: "e2a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. The auditor must consider going concern on every audit, whatever the client's results.\n2. The auditor's going concern work is done only at the final review stage.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: going concern is considered at planning and during the audit as well.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: ISA 570 applies to every audit." },
      why: "ISA 570 applies to every audit. The auditor considers going concern when assessing risk at planning, stays alert during fieldwork and evaluates it again at completion.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-07", o: "e2a", type: "mc", marks: 2, diff: 2,
      stem: "Fernhallow Co owns a factory carried at $5.2m, its depreciated cost. A forced sale would raise $2.1m. The going concern basis is appropriate. At what amount should the factory be carried, assuming no impairment?",
      options: ["$2.1m, the forced-sale value", "$3.65m, the average of the two", "$5.2m, its depreciated cost", "Nil, until a buyer is found"],
      answer: 2,
      wrong: { 0: "A forced-sale value applies on a break-up basis, not where the business will keep using the asset.", 1: "No standard averages the two measures.", 3: "The asset is in use and earning income; it is not written off." },
      why: "On the going concern basis the factory is expected to be used in the business, so it stays at depreciated cost unless impaired.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-08", o: "e2a", type: "mc", marks: 2, diff: 1,
      stem: "For how long, at least, must management look ahead when assessing going concern under IFRS?",
      options: ["Six months from the end of the reporting period", "Twelve months from the end of the reporting period", "Twelve months from the date of the last board meeting", "Until the next loan repayment date"],
      answer: 1,
      wrong: { 0: "Six months is too short for the framework's requirement.", 2: "The period runs from the end of the reporting period, not a board meeting.", 3: "A loan date may fall inside or outside the period; it does not set it." },
      why: "IFRS asks management to consider all available information about the future for at least, but not limited to, twelve months from the end of the reporting period.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-09", o: "e2a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO explain why users of financial statements need the auditor to review the going concern basis?",
      options: ["Lenders and suppliers decide whether to give credit assuming the business will carry on", "A hidden doubt about survival could make the statements seriously misleading", "The review tells users how much profit the entity will make next year", "The review lets the auditor approve management's business plan", "Users need to know the auditor will pay creditors if the entity fails"],
      answer: [0, 1],
      wrong: { 2: "The auditor does not forecast profit for users.", 3: "The auditor evaluates management's assessment but does not approve its plans.", 4: "The auditor has no duty to pay the entity's debts." },
      why: "Users rely on the statements assuming the entity will continue; an undisclosed doubt about its survival would mislead their decisions to lend, supply or invest.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-10", o: "e2a", type: "mc", marks: 2, diff: 3,
      stem: "Gorsedale Co's directors decided in the last week of the year to close the business within three months. The financial statements have been prepared on the going concern basis. Which of the following is the MOST appropriate view?",
      options: ["The going concern basis is not appropriate because management intends to stop trading", "The going concern basis is appropriate because the closure falls after the year end date", "The going concern basis is appropriate if the closure is disclosed", "The basis can be chosen freely by the directors"],
      answer: 0,
      wrong: { 1: "The basis looks ahead from the year end; a decision to close within the period rules it out.", 2: "Disclosure cannot cure a basis that is wrong when management intends to stop trading.", 3: "IFRS sets the basis by management's intentions and realistic alternatives, not free choice." },
      why: "Where management intends to cease trading, the going concern basis is not appropriate; the statements need another basis, disclosed as such.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-11", o: "e2a", type: "mc", marks: 2, diff: 2,
      stem: "On a break-up basis, how would a bank loan repayable in five years usually be presented?",
      options: ["As a non-current liability, as before", "As a contingent liability in the notes only", "Netted off against non-current assets", "As a current liability, due now"],
      answer: 3,
      wrong: { 0: "If the business is ending, the lender will expect repayment now, not in five years.", 1: "The loan is a present obligation, not a contingency.", 2: "Liabilities are not offset against assets in this way." },
      why: "When the entity will not carry on, its debts fall due in the short term, so long-term loans are reclassified as current.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-12", o: "e2a", type: "match", marks: 2, diff: 2,
      stem: "For each balance, say how it is normally treated under each basis.",
      rows: ["Plant carried at cost less depreciation", "Redundancy costs of closing the business", "Inventory at the amount a quick forced sale would raise"],
      cols: ["Going concern basis", "Break-up basis"],
      answer: [0, 1, 1],
      why: "Plant at depreciated cost assumes continued use, so it belongs to the going concern basis. Closure costs and forced-sale values arise only when the business will stop, the break-up basis.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-13", o: "e2a", type: "mc", marks: 2, diff: 2,
      stem: "At which stage of an audit does the auditor FIRST consider whether there are events or conditions that may cast doubt on going concern?",
      options: ["When signing the auditor's report", "When performing risk assessment procedures at planning", "When obtaining written representations", "Only after management itself raises a concern about going concern"],
      answer: 1,
      wrong: { 0: "The report is the end of the process, far too late to plan the work.", 2: "Written representations come at completion.", 3: "The auditor must consider going concern whether or not management raises it." },
      why: "ISA 570 requires the auditor, when performing risk assessment procedures, to consider whether events or conditions exist that may cast significant doubt on going concern, then remain alert throughout.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-14", o: "e2a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a reason why going concern matters to the auditor?",
      options: ["A wrong basis can misstate the statements as a whole", "Users base lending and supply decisions on the statements", "The auditor must report on the appropriateness of the basis", "The auditor guarantees the entity's survival"],
      answer: 3,
      wrong: { 0: "This is a reason: the basis affects measurement throughout.", 1: "This is a reason: users rely on the statements.", 2: "This is a reason: ISA 570 requires a conclusion on the basis." },
      why: "The auditor concludes on management's use of the basis but cannot predict the future, so the audit gives no guarantee of survival.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-15", o: "e2a", type: "mc", marks: 2, diff: 3,
      stem: "Lindenholt Co is a going concern. A director suggests the accounts 'should show assets at what they would sell for tomorrow, to be prudent'. What is the correct response?",
      options: ["Agree, since prudence overrides the going concern basis", "Disagree, since assets in use are not measured at sale values", "Agree, but only for non-current assets", "Disagree, since all assets must always be measured at fair value instead"],
      answer: 1,
      wrong: { 0: "Prudence does not replace the going concern basis where the business will carry on.", 2: "No part of the statements moves to sale values just because of prudence.", 3: "Many assets are at cost, not fair value; the basis concerns use in the business." },
      why: "Forced-sale values belong to a break-up basis. For a going concern, assets are carried on the footing that they will be used to earn income in the normal course.",
      rev: ['solve', 'fact']
    },
    // e2b: who is responsible
    {
      id: "e2b-01", o: "e2b", type: "mc", marks: 2, diff: 1,
      stem: "Under ISA 570, the auditor's responsibility for going concern is to ________.\nWhich words correctly complete this sentence?",
      options: ["evaluate management's use of the basis and conclude on any material uncertainty", "prepare the going concern assessment for management", "guarantee to users that the entity will carry on trading for at least twelve months", "approve the directors' business plans"],
      answer: 0,
      wrong: { 1: "Management prepares the assessment; the auditor evaluates it.", 2: "The auditor cannot predict the future, so gives no guarantee.", 3: "The auditor judges whether plans are feasible but does not approve them." },
      why: "The auditor must obtain sufficient appropriate evidence on whether management's use of the going concern basis is appropriate and conclude whether a material uncertainty exists.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-02", o: "e2b", type: "match", marks: 2, diff: 1,
      stem: "Who is responsible for each of these going concern tasks?",
      rows: ["Assessing the entity's ability to carry on", "Disclosing material uncertainties in the notes", "Concluding whether management's use of the basis is appropriate", "Asking management to extend an assessment that is too short"],
      cols: ["Management", "Auditor"],
      answer: [0, 0, 1, 1],
      why: "Management makes the assessment and the disclosures. The auditor evaluates them, concludes on the basis and any uncertainty, and asks for a longer assessment when needed.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-03", o: "e2b", type: "mc", marks: 2, diff: 2,
      stem: "Management of Quorran Co assessed going concern for the eight months after its year end. What should the auditor do?",
      options: ["Accept it, as any period chosen by management is acceptable", "Extend the assessment personally to twelve months", "Issue a disclaimer of opinion at once", "Ask management to extend its assessment"],
      answer: 3,
      wrong: { 0: "Eight months is below the twelve months IFRS asks for.", 1: "The auditor does not make the assessment; that would threaten objectivity and is management's job.", 2: "The first step is to ask management to extend; a modification comes only if it refuses and evidence is lacking." },
      why: "Where management's assessment covers less than twelve months from the end of the reporting period, ISA 570 requires the auditor to ask management to extend it.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-04", o: "e2b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. An auditor's report that does not mention going concern guarantees that the entity will carry on.\n2. The auditor should ask management about events beyond its assessment period that may cast doubt on going concern.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: the auditor cannot predict the future.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: ISA 570 requires that enquiry." },
      why: "No mention of going concern is not a guarantee: future events may change things. ISA 570 requires the auditor to enquire about known events or conditions beyond the assessment period.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-05", o: "e2b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO are responsibilities of the management of an entity in relation to going concern?",
      options: ["Assessing whether the entity can carry on for at least twelve months from the year end", "Concluding whether a material uncertainty exists for the auditor's report", "Disclosing material uncertainties that may cast significant doubt", "Deciding what goes in the Material Uncertainty Related to Going Concern section", "Obtaining sufficient appropriate audit evidence"],
      answer: [0, 2],
      wrong: { 1: "The auditor concludes for the report; management makes its own assessment for the statements.", 3: "The auditor writes that section of the auditor's report.", 4: "Gathering audit evidence is the auditor's job." },
      why: "Management assesses the entity's ability to carry on and makes the disclosures in the financial statements; the auditor evaluates them and reports.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-06", o: "e2b", type: "mc", marks: 2, diff: 2,
      stem: "The owner-manager of Wythcombe Ltd, a small company, has made no formal going concern assessment. Which response by the auditor is MOST appropriate?",
      options: ["Discuss the owner's basis and plans and test them against evidence", "Prepare a formal assessment on the owner's behalf", "Issue a qualified opinion automatically", "Ignore going concern entirely, as small companies are exempt from ISA 570"],
      answer: 0,
      wrong: { 1: "The auditor does not make management's assessment.", 2: "A lack of formal assessment does not by itself require a modification; the auditor seeks other evidence first.", 3: "ISA 570 applies to every audit, whatever the size." },
      why: "In a small entity the auditor may discuss management's basis for the assumption and its plans, and corroborate them, rather than expecting a detailed formal assessment.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-07", o: "e2b", type: "mc", marks: 2, diff: 1,
      stem: "The auditor's evaluation of management's going concern assessment should cover ________.\nWhich words correctly complete this sentence?",
      options: ["the same period as management's assessment", "only the period up to the auditor's report", "the next five years", "the period chosen by the audit committee"],
      answer: 0,
      wrong: { 1: "The evaluation looks at least as far ahead as management's assessment, which runs at least twelve months from the year end.", 2: "Five years is not required; it would rarely be supportable.", 3: "The audit committee does not set the period." },
      why: "ISA 570 requires the auditor's evaluation to cover the same period as that used by management, extended where that is less than twelve months.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-08", o: "e2b", type: "mc", marks: 2, diff: 2,
      stem: "Why can an audit never give complete assurance that an entity will continue as a going concern?",
      options: ["Auditors are not allowed to look at forecasts", "Future events may end the business, and they cannot be predicted", "Going concern is outside the scope of the audit", "The auditor reviews only a sample of the entity's loan agreements and contracts"],
      answer: 1,
      wrong: { 0: "Reviewing forecasts is a key going concern procedure.", 2: "Going concern is within the audit under ISA 570.", 3: "Sampling is not the reason; the future itself is uncertain." },
      why: "Going concern judgements are about the future. Events after the report may cause failure, so the absence of a reference to uncertainty cannot guarantee survival.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-09", o: "e2b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about responsibilities for going concern true or false?",
      rows: ["Management assesses whether the going concern basis is appropriate for its financial statements", "The auditor must perform the going concern assessment if management does not", "The auditor reports events that cast significant doubt to those charged with governance", "Management's assessment should look at least twelve months beyond the year end"],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Management assesses whether the basis is appropriate, looking at least twelve months ahead. The auditor never makes the assessment for management but does communicate significant doubts to those charged with governance.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-10", o: "e2b", type: "mc", marks: 2, diff: 3,
      stem: "The auditor of Ashgrove Co has identified events that may cast significant doubt on going concern. Which of the following must the auditor do next?",
      options: ["Perform further procedures, including evaluating management's plans", "Resign from the engagement", "Report the matter immediately to the entity's bank", "Issue a Material Uncertainty Related to Going Concern section without further work"],
      answer: 0,
      wrong: { 1: "Doubt about going concern is no reason to resign; the auditor must complete the work.", 2: "Confidentiality forbids telling the bank without consent or legal duty.", 3: "The auditor must first gather evidence to conclude whether a material uncertainty exists." },
      why: "When doubt is identified, ISA 570 requires additional procedures, including evaluating management's plans and their feasibility, to conclude whether a material uncertainty exists.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-11", o: "e2b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is a responsibility of those charged with governance, rather than of the auditor, in relation to going concern?",
      options: ["Overseeing management's going concern assessment and the related disclosures", "Concluding on the appropriateness of the going concern basis in the auditor's report", "Testing the cash flow forecast", "Deciding whether to add a Material Uncertainty Related to Going Concern section"],
      answer: 0,
      wrong: { 1: "That conclusion is the auditor's.", 2: "Testing the forecast is an audit procedure.", 3: "The auditor decides what goes in the auditor's report." },
      why: "Those charged with governance oversee the financial reporting process, including management's going concern assessment; the auditor tests and reports on it.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-12", o: "e2b", type: "mc", marks: 2, diff: 2,
      stem: "Management of Dunmarrow Co refuses the auditor's request to extend its six-month going concern assessment. What should the auditor consider FIRST?",
      options: ["Whether to report the directors to the police", "The effect on the auditor's report of the missing evidence", "Whether to extend the assessment to twelve months personally", "Whether to withdraw the audit fee"],
      answer: 1,
      wrong: { 0: "A refusal is not a crime.", 2: "The auditor must not take on management's responsibility.", 3: "The fee is not the issue." },
      why: "If management will not extend its assessment, the auditor considers the implications for the report: the lack of evidence may require a qualified opinion or a disclaimer.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-13", o: "e2b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about the auditor's going concern responsibilities are correct?",
      options: ["The auditor must stay alert to going concern doubts throughout the audit", "The auditor must conclude whether a material uncertainty exists", "The auditor must prepare the going concern note in the financial statements", "The auditor is responsible only for the period up to the year end", "The auditor needs to consider going concern only for listed entities"],
      answer: [0, 1],
      wrong: { 2: "The note is management's disclosure.", 3: "Going concern looks ahead at least twelve months from the year end.", 4: "ISA 570 applies to every audit." },
      why: "The auditor remains alert to events and conditions throughout the audit and must conclude on the basis and on whether a material uncertainty exists.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-14", o: "e2b", type: "mc", marks: 2, diff: 3,
      stem: "Management of Calloway Co assessed going concern for twelve months from its year end. It knows that a $9m loan falls due fourteen months after the year end. What should the auditor do about this loan?",
      options: ["Ignore it, as it is outside the twelve-month period", "Ask management about it and consider whether it casts doubt on going concern", "Require management to restate the year end figures to show the loan as current", "Treat it as an adjusting event"],
      answer: 1,
      wrong: { 0: "The auditor must enquire about known events beyond the period.", 2: "The loan is correctly classified; no restatement follows from its due date.", 3: "It is not an event after the reporting period; it is a known future repayment." },
      why: "ISA 570 requires the auditor to enquire about events or conditions beyond management's assessment period that may cast significant doubt, such as a large loan falling due soon after it.",
      rev: ['solve', 'fact']
    },
    // e2c: signs of going concern doubt
    {
      id: "e2c-01", o: "e2c", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are financial indicators that may cast doubt on an entity's ability to continue as a going concern?",
      options: ["Net current liabilities at the year end", "Loss of the managing director with no successor", "Suppliers insisting on cash on delivery", "A strike by production staff", "A new competitor entering the market"],
      answer: [0, 2],
      wrong: { 1: "Losing key management is an operating indicator.", 3: "Labour difficulties are an operating indicator.", 4: "A strong new competitor is an operating indicator." },
      why: "Net current liabilities and suppliers withdrawing credit concern the entity's finances and cash, so they are financial indicators; the others are operating ones.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-02", o: "e2c", type: "match", marks: 2, diff: 1,
      stem: "Classify each going concern indicator.",
      rows: ["Breach of a loan covenant", "Loss of the franchise licence for its main product", "A legal claim the entity could not pay if lost", "Persistent negative operating cash flows"],
      cols: ["Financial", "Operating", "Other"],
      answer: [0, 1, 2, 0],
      why: "Covenant breaches and negative cash flows are financial. Losing a franchise or licence affects how the business runs, so ISA 570 treats it as operating. Pending legal proceedings fall under other indicators.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-03", o: "e2c", type: "mc", marks: 2, diff: 2,
      stem: "Bramling Co has financed the purchase of a new warehouse, expected to be used for 25 years, by drawing on its bank overdraft, which is repayable on demand. Why does this cast doubt on going concern?",
      options: ["Overdrafts carry no interest, so the bank earns nothing and may withdraw it", "Warehouses cannot be depreciated", "The bank could recall it at any time, but the asset pays back slowly", "The purchase must be shown as an expense"],
      answer: 2,
      wrong: { 0: "Overdrafts usually carry interest; this is not the concern.", 1: "Warehouses are depreciated over their useful life.", 3: "The warehouse is a non-current asset, not an expense." },
      why: "Financing long-term assets with short-term borrowing is a financial indicator: if the bank withdraws the overdraft, the entity cannot repay from an asset that yields cash slowly.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-04", o: "e2c", type: "num", marks: 2, diff: 1,
      stem: "At its year end Corrabeg Co had inventory of $1,400,000, trade receivables of $1,150,000 and no cash. Its trade payables were $2,100,000 and its bank overdraft $900,000. What is its current ratio? Give your answer to two decimal places.",
      answer: { value: 0.85, dp: 2, unit: ":1" },
      steps: [
        "Current assets = 1,400,000 + 1,150,000 = $2,550,000.",
        "Current liabilities = 2,100,000 + 900,000 = $3,000,000.",
        "Current ratio = 2,550,000 ÷ 3,000,000 = 0.85:1."
      ],
      why: "A current ratio below 1 means net current liabilities: short-term debts exceed short-term assets, a financial indicator that may cast doubt on going concern.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-05", o: "e2c", type: "mc", marks: 2, diff: 2,
      stem: "Halvergate Co's finance director and production director both left in the year and have not been replaced. How would the auditor classify this going concern indicator?",
      options: ["A financial indicator", "An operating indicator", "An other indicator", "Not a going concern indicator"],
      answer: 1,
      wrong: { 0: "It does not arise from finances, though it may affect them later.", 2: "Other indicators are matters such as legal claims or changes in law.", 3: "Loss of key management without replacement is a recognised indicator." },
      why: "Loss of key management without replacement affects the entity's ability to run its business, so it is an operating indicator of going concern doubt.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-06", o: "e2c", type: "mr", marks: 2, diff: 2,
      stem: "Selbourne Co sells software. In the year: its main product's patent expired and a strong rival launched a cheaper copy; it made a heavy operating loss and its operating cash flow was negative; it replaced its retiring sales director with an experienced successor; and the bank renewed its overdraft for two more years. Which TWO facts are going concern indicators?",
      options: ["The patent expired and a strong rival launched a cheaper copy", "A heavy operating loss and negative operating cash flow", "The retiring sales director was replaced by an experienced successor", "The bank renewed its overdraft for two more years", "It sells software"],
      answer: [0, 1],
      wrong: { 2: "Losing key management is an indicator only where they are not replaced; here a successor is in post.", 3: "Renewal of the overdraft is a mitigating factor: finance is secure.", 4: "The line of business is not itself an indicator." },
      why: "A strong new competitor is an operating indicator, and heavy operating losses with negative operating cash flow are financial indicators. Renewed bank finance tends to lessen, not raise, the doubt.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-07", o: "e2c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is LEAST likely to cast doubt on an entity's ability to continue as a going concern?",
      options: ["A key customer providing 40% of revenue has gone into liquidation", "A fixed-term loan is due in three months with no agreement to renew", "The entity has raised its dividend after a profitable year", "The entity has been unable to pay its tax on time"],
      answer: 2,
      wrong: { 0: "Losing a key customer is an operating indicator and may also leave a bad debt.", 1: "A loan near maturity with no prospect of renewal is a financial indicator.", 3: "Failing to pay creditors on time, including the tax authority, is a financial indicator." },
      why: "A higher dividend after a profitable year suggests strength; arrears or stopping of dividends would be the warning sign.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-08", o: "e2c", type: "mc", marks: 2, diff: 3,
      stem: "Osterley Co's loan agreement requires interest cover of at least 3 times. This year operating profit was $1.1m and interest $0.5m. Why is this a going concern indicator?",
      options: ["Cover of 4.5 times is too high, so the bank may raise the rate", "The covenant is met, so there is no doubt", "Interest cover affects only the auditor's fee", "Cover of 2.2 times breaches the covenant"],
      answer: 3,
      wrong: { 0: "Interest cover is 1.1 ÷ 0.5 = 2.2 times, not 4.5.", 1: "2.2 times is below the required 3 times, so the covenant is breached.", 2: "Interest cover matters to lenders, not the fee." },
      why: "Interest cover = 1.1 ÷ 0.5 = 2.2 times, below the covenant's 3 times. A breach may let the bank demand immediate repayment, a financial indicator.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-09", o: "e2c", type: "match", marks: 2, diff: 2,
      stem: "Tilbrook Co makes car parts. Is each fact below a sign that may cast doubt on going concern?",
      rows: ["New laws will ban the engines its parts are for within two years", "Its factory was destroyed by a fire that was not insured", "It has a signed five-year contract with a major car maker", "It has net current liabilities for the third year running"],
      cols: ["Yes", "No"],
      answer: [0, 0, 1, 0],
      why: "Adverse changes in law and uninsured catastrophes are other indicators; net current liabilities is financial. A long signed contract is a mitigating factor that supports going concern.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-10", o: "e2c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. A single going concern indicator always means a material uncertainty exists.\n2. Mitigating factors, such as a parent's promise of finance, can reduce the significance of an indicator.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: an indicator must be weighed with other evidence.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: mitigating factors count." },
      why: "An indicator is not proof of a material uncertainty. Its significance is often lessened by other factors, such as new finance, asset sales or new customers.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-11", o: "e2c", type: "mc", marks: 2, diff: 1,
      stem: "Several suppliers of Mardale Co have stopped giving it credit and now demand payment before delivery. What does this MOST likely show?",
      options: ["Suppliers expect Mardale to grow fast", "Mardale has negotiated better prices with them", "Suppliers doubt Mardale's ability to pay", "Mardale's inventory is overvalued"],
      answer: 2,
      wrong: { 0: "Suppliers give more credit, not less, to customers they expect to thrive.", 1: "Withdrawn credit is not a price negotiation.", 3: "Supplier terms say nothing directly about inventory values." },
      why: "Moving from credit to cash on delivery shows suppliers fear non-payment, and it drains Mardale's cash faster: a financial indicator.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-12", o: "e2c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is an 'other' indicator of going concern doubt, rather than a financial or operating one?",
      options: ["Inability to obtain finance for an essential new product", "Shortage of an important raw material", "Non-compliance with capital requirements set by law", "Heavy operating losses"],
      answer: 2,
      wrong: { 0: "Lack of finance is a financial indicator.", 1: "Shortage of important supplies is an operating indicator.", 3: "Operating losses are a financial indicator." },
      why: "Breach of capital or other statutory requirements falls among the other indicators, with pending legal claims, changes in law and uninsured catastrophes.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-13", o: "e2c", type: "mr", marks: 2, diff: 3,
      stem: "Rookhurst Co's revenue grew 5% this year. Its $3m loan is due for repayment two months after the year end; the bank has said it will not renew. A customer is suing Rookhurst for $2.5m; its lawyers think the claim is likely to succeed, and Rookhurst's net assets are $1.8m. Its new product won an award. Which TWO matters are the strongest indicators of going concern doubt?",
      options: ["Revenue growth of 5%", "The loan due with no renewal", "The likely $2.5m legal claim", "The award for the new product", "The two-month gap to the loan date"],
      answer: [1, 2],
      wrong: { 0: "Growth is favourable, not a warning sign.", 3: "An award may help sales; it is not a warning.", 4: "The timing is part of the loan indicator, not a separate one." },
      why: "A loan due soon that the bank will not renew is a financial indicator; a likely claim larger than net assets is an other indicator the entity could not meet.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-14", o: "e2c", type: "mc", marks: 2, diff: 2,
      stem: "Kilverstone Co's quick ratio has fallen from 1.1:1 to 0.4:1 and its payables payment period has risen from 40 to 95 days. What does this MOST suggest?",
      options: ["Kilverstone is struggling to pay suppliers from its liquid assets", "Kilverstone has improved its management of working capital this year", "Kilverstone's inventory has been written down", "Kilverstone has repaid a long-term loan early"],
      answer: 0,
      wrong: { 1: "A collapse in liquidity and longer supplier delays signal stress, not better management.", 2: "The quick ratio excludes inventory, so a write-down would not explain the fall.", 3: "Repaying a long-term loan would not lengthen supplier payment periods." },
      why: "Fewer liquid assets against current liabilities and much slower payment of suppliers suggest Kilverstone cannot pay debts when due, a financial indicator.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-15", o: "e2c", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following facts about Alnwood Co is a mitigating factor rather than a going concern indicator?",
      options: ["Its overdraft is at its limit", "Its main supplier has gone out of business and cannot be replaced", "Its dividends have been stopped", "Its parent has promised in writing to fund it for 18 months"],
      answer: 3,
      wrong: { 0: "No headroom on borrowing is a financial indicator.", 1: "Losing a principal supplier is an operating indicator.", 2: "Stopping dividends is a financial indicator." },
      why: "A written promise of finance from a parent able to give it lessens doubt about going concern, so it mitigates the other indicators.",
      rev: ['solve', 'fact']
    },
    // e2d: going concern procedures
    {
      id: "e2d-01", o: "e2d", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO procedures would give the auditor evidence on whether Wrexley Co's cash flow forecast is reliable?",
      options: ["Compare last year's forecast with the actual results for the year", "Compare the forecast sales with the order book and results since the year end", "Agree the year end cash balance to the bank confirmation", "Count the inventory at the year end", "Vouch last year's purchases to invoices"],
      answer: [0, 1],
      wrong: { 2: "The year end balance is a historical fact; it does not test the forecast.", 3: "The count gives evidence on existence of inventory, not the forecast.", 4: "Last year's purchases do not test assumptions about the future." },
      why: "Past accuracy of forecasting and agreement of assumptions with orders and post year end results both test whether the forecast can be relied on.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-02", o: "e2d", type: "mc", marks: 2, diff: 2,
      stem: "Fallowfield Co's going concern depends on its bank renewing a loan due after the year end. Which procedure gives the MOST reliable evidence on renewal?",
      options: ["A signed offer to renew from the bank", "A discussion with the finance director", "Reading the board minutes where the renewal was discussed", "A written representation that the loan will be renewed"],
      answer: 0,
      wrong: { 1: "Oral evidence from management is the least reliable here.", 2: "Minutes show management's view, not the bank's decision.", 3: "A representation is management's own statement and cannot replace evidence from the bank." },
      why: "Evidence from an independent third party, the bank, in writing, is more reliable than management's own statements about whether the loan will be renewed.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-03", o: "e2d", type: "mc", marks: 2, diff: 2,
      stem: "Quenby Co's loan agreement contains covenants on gearing and interest cover. What is the PURPOSE of recalculating the covenant measures at the year end?",
      options: ["To confirm the loan's interest rate", "To test whether the loan is correctly classified as a non-current asset", "To see whether a breach could let the lender demand repayment", "To value the loan at fair value"],
      answer: 2,
      wrong: { 0: "The rate is read from the agreement; covenants concern limits on ratios.", 1: "A loan is a liability; recalculating covenants does not test that.", 3: "Covenant tests do not measure fair value." },
      why: "A covenant breach may make the loan repayable on demand, a significant going concern risk, so the auditor checks compliance at the year end and in the forecast period.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-04", o: "e2d", type: "match", marks: 2, diff: 2,
      stem: "Would each procedure give evidence on Pennock Co's ability to continue as a going concern?",
      rows: ["Reviewing post year end management accounts against the forecast", "Enquiring of the company's lawyers about a large claim against it", "Testing the depreciation rates on office furniture", "Obtaining the parent's letter of support and its latest accounts"],
      cols: ["Yes", "No"],
      answer: [0, 0, 1, 0],
      why: "Results since the year end, legal claims and the parent's support and ability to pay all bear on survival. Depreciation rates on furniture do not.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-05", o: "e2d", type: "mc", marks: 2, diff: 2,
      stem: "Hesketh Co's parent has given a letter promising to support it financially for the next 18 months. What further procedure is MOST important?",
      options: ["Ask Hesketh's directors to sign the letter too", "Obtain evidence that the parent can afford the support", "Check that the letter is addressed to the auditor and dated", "Ask the parent to pay the audit fee"],
      answer: 1,
      wrong: { 0: "Hesketh's own signature adds nothing to the parent's promise.", 2: "The address matters little; the parent's ability to pay matters most.", 3: "The fee is irrelevant to going concern evidence." },
      why: "A promise of support is worthless if the supporter cannot afford it, so the auditor checks the parent's own position, for example from its financial statements or forecasts.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-06", o: "e2d", type: "mc", marks: 2, diff: 1,
      stem: "The auditor reads the board minutes of Ormesby Co for the year and since the year end. What is this procedure mainly looking for in a going concern review?",
      options: ["Evidence of approval of the audit fee", "The directors' attendance record at board meetings during the year", "The number of shares in issue", "Problems or plans bearing on survival, such as finance talks"],
      answer: 3,
      wrong: { 0: "Fee approval does not bear on going concern.", 1: "Attendance is a governance matter, not a going concern one.", 2: "Share numbers are checked elsewhere." },
      why: "Minutes may reveal problems such as lost customers, finance difficulties or legal claims, and management's plans, which the auditor must consider.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-07", o: "e2d", type: "mr", marks: 2, diff: 2,
      stem: "Management of Lowestead Co plans to sell a warehouse to raise cash and ease going concern doubt. Which TWO procedures best assess whether this plan is feasible?",
      options: ["Inspect any sale agreement or offer from a buyer", "Check whether the warehouse is pledged as security for a loan", "Agree the warehouse's cost to the original purchase invoice", "Recalculate depreciation on the warehouse for the year", "Inspect the warehouse to confirm it exists"],
      answer: [0, 1],
      wrong: { 2: "Original cost does not show whether a sale is achievable now.", 3: "Depreciation does not bear on the feasibility of a sale.", 4: "Existence is a balance-sheet test, not a test of the plan." },
      why: "A plan is feasible only if a buyer is likely to pay and the entity is free to sell; a charge held by a lender could block or absorb the proceeds.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-08", o: "e2d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is the BEST description of why the auditor obtains written representations on management's plans for dealing with going concern doubts?",
      options: ["They replace the need to test the cash flow forecast", "They transfer responsibility for going concern to the auditor", "They are needed only for listed companies", "They support other evidence, especially about intentions"],
      answer: 3,
      wrong: { 0: "Representations cannot replace other evidence that is available.", 1: "Responsibility stays with management; that is part of the point.", 2: "ISA 570 asks for them wherever doubts exist, listed or not." },
      why: "ISA 570 requires written representations on plans for future action and their feasibility when doubts exist; they support, not replace, other audit evidence.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-09", o: "e2d", type: "mc", marks: 2, diff: 3,
      stem: "Pellingham Co's forecast assumes customers will pay in 30 days. Its receivables collection period was 64 days at the year end and has not changed since. What should the auditor conclude about this assumption?",
      options: ["It is reasonable, as forecasts may assume targets", "It needs no testing, as it is management's judgement", "It is optimistic, as it brings cash in too early", "It understates cash inflows"],
      answer: 2,
      wrong: { 0: "A forecast must be based on supportable assumptions, not targets.", 1: "The auditor must test the reasonableness of management's assumptions.", 3: "Assuming faster payment than reality brings cash in earlier, which overstates inflows." },
      why: "Assuming payment in 30 days when customers actually take 64 days brings cash in sooner than is likely, so the forecast flatters the cash position.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-10", o: "e2d", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following procedures is NOT normally part of a going concern review?",
      options: ["Recalculating the cash flow forecast", "Reviewing loan agreements for repayment dates and covenants", "Reviewing the going concern disclosures", "Circularising suppliers for balances at the year end"],
      answer: 3,
      wrong: { 0: "Checking the forecast's arithmetic is a standard going concern procedure.", 1: "Repayment dates show when finance must be repaid or renewed.", 2: "The auditor must judge whether disclosures are adequate." },
      why: "Supplier confirmations test the completeness of payables at the year end, not whether the entity can carry on.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-11", o: "e2d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about the going concern review of Stavely Co.\n1. Checking cash receipts from customers after the year end helps test the forecast's inflows.\n2. Asking the company's lawyers about pending claims helps judge whether an outflow could threaten survival.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: legal claims can threaten survival.", 1: "Statement 1 is also correct: actual receipts test forecast inflows.", 3: "Both statements describe useful going concern procedures." },
      why: "Post year end receipts show whether inflows are coming as forecast, and lawyers' views show whether a claim could bring an outflow the entity could not meet.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-12", o: "e2d", type: "mc", marks: 2, diff: 2,
      stem: "Trentvale Co's cash flow forecast shows it staying within its $2m overdraft limit for the next twelve months. Which additional procedure is MOST relevant?",
      options: ["Confirm the limit and renewal date from bank correspondence", "Count the petty cash", "Check the overdraft's interest charge for last year", "Vouch the year end overdraft balance to the cash book and bank letter"],
      answer: 0,
      wrong: { 1: "Petty cash is trivial to going concern.", 2: "Last year's interest is history, not evidence on future facilities.", 3: "The year end balance does not show whether the facility will remain available." },
      why: "Staying within the limit matters only if the facility stays available; the auditor checks the limit and whether it is due for renewal within the forecast period.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-13", o: "e2d", type: "match", marks: 2, diff: 2,
      stem: "Match each going concern concern at Ellerton Co to the procedure that best addresses it.",
      rows: ["A major customer may stop ordering", "A bank loan may be called in", "A product liability claim may succeed"],
      cols: ["Review the order book and post year end sales", "Review the loan agreement and covenant calculations", "Enquire of the company's lawyers"],
      answer: [0, 1, 2],
      why: "Orders and sales after the year end show whether revenue is holding up; the loan agreement shows if covenants allow the bank to call in the loan; lawyers can assess the claim.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-14", o: "e2d", type: "mc", marks: 2, diff: 3,
      stem: "Last year, Garside Co forecast an operating cash inflow of $1.2m; the actual result was an outflow of $0.3m. This year's forecast shows an inflow of $1.5m. How should this history affect the auditor's work?",
      options: ["It should be ignored, as each year is separate", "It shows the forecast is reliable, as figures are similar", "It requires the auditor to prepare a new forecast for the directors", "It lowers reliance on the forecast, so more evidence is needed"],
      answer: 3,
      wrong: { 0: "Past accuracy is a key guide to the reliability of a new forecast.", 1: "The forecast missed by $1.5m last year, which shows it was unreliable.", 2: "The auditor does not prepare management's forecast." },
      why: "A poor record of forecasting means the auditor must apply more scepticism and seek stronger evidence for each key assumption.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-15", o: "e2d", type: "mc", marks: 2, diff: 2,
      stem: "Which procedure provides evidence that Blyborough Co will be able to meet its loan repayment due six months after the year end?",
      options: ["Agreeing the loan balance to the year end bank letter", "Recalculating the interest accrual at the year end", "Reviewing forecast cash at the repayment date and any refinancing", "Checking that the loan is correctly split between current and non-current"],
      answer: 2,
      wrong: { 0: "The bank letter confirms the balance, not the ability to repay.", 1: "The accrual tests a year end figure, not future repayment.", 3: "Classification is a presentation test, not evidence of ability to repay." },
      why: "Whether the repayment can be met depends on the cash available then or on refinancing, which the forecast and bank correspondence show.",
      rev: ['solve', 'fact']
    },
    // e2e: going concern disclosures
    {
      id: "e2e-01", o: "e2e", type: "mr", marks: 2, diff: 1,
      stem: "A material uncertainty about going concern exists at Hartsholme Co. Which TWO matters must its going concern disclosure include?",
      options: ["The principal events or conditions that cast significant doubt", "A clear statement that a material uncertainty exists", "The auditor's opinion on the forecast", "The break-up value of each asset", "A guarantee from the directors that the entity will survive"],
      answer: [0, 1],
      wrong: { 2: "The auditor's views are in the auditor's report, not the notes.", 3: "Break-up values are not required where the going concern basis is still used.", 4: "No one can guarantee survival; the note discloses uncertainty." },
      why: "The disclosure describes the events or conditions and management's plans, and states clearly that a material uncertainty exists that may cast significant doubt.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-02", o: "e2e", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following BEST describes when going concern disclosures about a material uncertainty are required?",
      options: ["Only when the entity is listed", "Whenever a loss is made", "Whenever a material uncertainty exists", "Only when the auditor asks the directors for them"],
      answer: 2,
      wrong: { 0: "The requirement applies to all entities using IFRS.", 1: "A loss alone does not require disclosure of a material uncertainty.", 3: "The requirement comes from the framework, not the auditor's request." },
      why: "The framework requires disclosure when management is aware of material uncertainties related to events or conditions that may cast significant doubt on the ability to carry on.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-03", o: "e2e", type: "mc", marks: 2, diff: 2,
      stem: "Thursby Co's going concern note says: 'The company's loan of $4m is due in March. The directors are negotiating its renewal.' A material uncertainty exists. What is missing?",
      options: ["The loan's interest rate", "The name of the bank's manager", "The auditor's own assessment of the bank negotiations so far", "A clear statement that a material uncertainty exists"],
      answer: 3,
      wrong: { 0: "The rate may be disclosed elsewhere; it is not the key going concern disclosure.", 1: "Individuals at the bank are not disclosed.", 2: "The auditor's views go in the auditor's report." },
      why: "The note gives the event and the plan but not the required clear statement that a material uncertainty exists, so the disclosure is inadequate.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-04", o: "e2e", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about going concern disclosures true or false?",
      rows: ["A material uncertainty means the going concern basis cannot be used", "Management's plans for dealing with the doubt should be described", "In a close call with no material uncertainty, disclosures about the events may still be needed", "If the entity is not a going concern, the basis used must be disclosed"],
      cols: ["True", "False"],
      answer: [1, 0, 0, 0],
      why: "The going concern basis can still be used despite a material uncertainty, with disclosure of the events, plans and a clear statement. Close calls may need disclosure of judgements; another basis must be disclosed.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-05", o: "e2e", type: "mc", marks: 2, diff: 2,
      stem: "The auditor of Corsley Co believes a material uncertainty exists. The directors refuse to mention it, saying it will alarm the bank. What does the refusal mean for the financial statements?",
      options: ["They are materially misstated through inadequate disclosure", "They are free from misstatement, as the decision is the directors'", "They must be prepared on a break-up basis", "They need no change if the auditor adds a note to the report"],
      answer: 0,
      wrong: { 1: "Disclosure is required by the framework, not a free choice.", 2: "The basis is still appropriate; only the disclosure is missing.", 3: "The auditor's report cannot make up for missing disclosure in the statements." },
      why: "Omitting a required material uncertainty disclosure is a misstatement in the financial statements, which affects the auditor's opinion.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-06", o: "e2e", type: "mc", marks: 2, diff: 2,
      stem: "Kelstern Co had events that cast doubt on going concern, but after new finance was agreed the directors and auditor concluded no material uncertainty exists. What disclosure, if any, may still be required?",
      options: ["None, as there is no uncertainty", "A statement that a material uncertainty about going concern exists", "The events and management's significant judgements", "A full break-up balance sheet"],
      answer: 2,
      wrong: { 0: "Even without a material uncertainty, the framework may require disclosure of significant judgements.", 1: "Stating that a material uncertainty exists would be wrong here.", 3: "The entity is a going concern, so no break-up figures are needed." },
      why: "In a close call, the framework may require disclosure of the events or conditions and the judgements management made in concluding no material uncertainty exists.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-07", o: "e2e", type: "mc", marks: 2, diff: 1,
      stem: "A going concern disclosure explains that because of the uncertainty the entity may be unable to ________ in the normal course of business.\nWhich words correctly complete this sentence?",
      options: ["realise its assets and discharge its liabilities", "pay its auditor", "increase its revenue above last year's level each year", "issue new shares"],
      answer: 0,
      wrong: { 1: "The audit fee is not the point of the disclosure.", 2: "Revenue growth is not what the disclosure addresses.", 3: "Share issues may be a plan, not the consequence disclosed." },
      why: "The disclosure tells users that, because of the uncertainty, the entity may be unable to realise its assets and discharge its liabilities in the normal course of business.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-08", o: "e2e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO procedures help the auditor judge whether Ruxley Co's going concern disclosure is adequate?",
      options: ["Compare the note with the forecast, loan terms and plans the auditor has evidence for", "Check the note includes a clear statement that a material uncertainty exists", "Confirm the note was typed by the finance director", "Check that the note appears before the statement of financial position", "Ask the bank to approve the wording of the note"],
      answer: [0, 1],
      wrong: { 2: "Who typed the note does not affect its adequacy.", 3: "Notes follow the primary statements; position is not the test.", 4: "The bank has no role in approving the entity's disclosures." },
      why: "Adequate disclosure must be consistent with the audit evidence and contain the required elements, including the clear statement of material uncertainty.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-09", o: "e2e", type: "mc", marks: 2, diff: 3,
      stem: "Netherby Co's directors have decided to stop trading after the year end and have prepared the financial statements on a basis other than going concern. What should the notes disclose?",
      options: ["That another basis is used, what it is and why", "Nothing, as the auditor's report will explain the basis instead", "Only the date of closure", "A statement that a material uncertainty exists"],
      answer: 0,
      wrong: { 1: "The statements themselves must disclose the basis.", 2: "The closure date alone does not tell users how figures were measured.", 3: "There is no uncertainty to disclose: closure has been decided." },
      why: "When the going concern basis is not used, the framework requires disclosure of that fact, the basis on which the statements are prepared and the reason.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-10", o: "e2e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. Disclosure of a material uncertainty means the auditor's opinion must be modified.\n2. A going concern note should describe management's plans for dealing with the events or conditions.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: adequate disclosure leads to an unmodified opinion.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: plans are part of the disclosure." },
      why: "If a material uncertainty is adequately disclosed, the statements are not misstated and the opinion is unmodified; management's plans form part of that disclosure.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-11", o: "e2e", type: "mc", marks: 2, diff: 2,
      stem: "Who is responsible for the going concern disclosures in the financial statements of Ambleside Co?",
      options: ["The external auditor", "The entity's bank", "Management of Ambleside Co", "The audit committee of the auditor's firm"],
      answer: 2,
      wrong: { 0: "The auditor evaluates the disclosures but does not make them.", 1: "The bank is a user, not a preparer, of the statements.", 3: "The audit firm has no role in preparing client disclosures." },
      why: "Management prepares the financial statements, including the going concern disclosures; the auditor evaluates whether they are adequate.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-12", o: "e2e", type: "match", marks: 2, diff: 2,
      stem: "For each going concern note at a different client, say whether it is adequate where a material uncertainty exists.",
      rows: ["Describes the loan default, the plan to refinance, and states a material uncertainty exists", "States only that the directors are confident of refinancing", "Describes the events and plans but leaves out the clear statement of uncertainty"],
      cols: ["Adequate", "Not adequate"],
      answer: [0, 1, 1],
      why: "Only the first gives the events, the plans and the clear statement that a material uncertainty exists; confidence alone, or no clear statement, is inadequate.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-13", o: "e2e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following would be LEAST relevant to include in a going concern note describing a material uncertainty?",
      options: ["The loan facility that expires soon", "Management's plan to sell a division to raise cash", "That a material uncertainty exists", "A list of the company's office locations"],
      answer: 3,
      wrong: { 0: "The expiring facility is an event or condition causing the doubt.", 1: "Management's plans are a required part of the disclosure.", 2: "The clear statement of uncertainty is required." },
      why: "The note covers the events or conditions, management's plans and the clear statement of uncertainty; office locations have nothing to do with going concern.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-14", o: "e2e", type: "mc", marks: 2, diff: 3,
      stem: "Chalbury Co's note describes a material uncertainty in full, but the note sits after 40 pages of other notes and is not referred to elsewhere. The auditor considers it complete and clear. What is the MOST appropriate view?",
      options: ["The disclosure is inadequate because it is not the first note to the statements", "The disclosure is adequate; the auditor's report will draw attention to it", "The disclosure must be moved into the directors' report", "The disclosure must be repeated on every page"],
      answer: 1,
      wrong: { 0: "Adequacy depends on content and clarity, not on being first.", 2: "The disclosure belongs in the financial statements.", 3: "No framework requires repetition on every page." },
      why: "A complete and clear note is adequate wherever it sits; the Material Uncertainty Related to Going Concern section of the auditor's report then points users to it.",
      rev: ['solve', 'fact']
    },
    // e2f: going concern and the auditor's report
    {
      id: "e2f-01", o: "e2f", type: "mc", marks: 2, diff: 1,
      stem: "The going concern basis is appropriate for Sudbourne Co and a material uncertainty exists, which is adequately disclosed. What opinion should the auditor give?",
      options: ["Qualified opinion, 'except for' the going concern uncertainty", "Adverse opinion", "Disclaimer of opinion", "Unmodified, with a material uncertainty section"],
      answer: 3,
      wrong: { 0: "There is no misstatement, so no qualification.", 1: "An adverse opinion is for material and pervasive misstatement.", 2: "A disclaimer is for an inability to obtain evidence that is material and pervasive." },
      why: "Adequate disclosure means the statements are not misstated, so the opinion is unmodified, and a separate section draws attention to the uncertainty.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-02", o: "e2f", type: "mc", marks: 2, diff: 2,
      stem: "Larkhill Co is not a going concern, but its directors have prepared the financial statements on the going concern basis. What opinion should the auditor give?",
      options: ["Unmodified, with an emphasis of matter", "Qualified 'except for'", "Adverse", "Disclaimer"],
      answer: 2,
      wrong: { 0: "The statements are misstated, so the opinion cannot be unmodified.", 1: "A wrong basis affects the statements as a whole, so it is pervasive, not just material.", 3: "The auditor has evidence; the problem is misstatement, not a lack of evidence." },
      why: "Using the going concern basis when it is inappropriate is a material and pervasive misstatement, which requires an adverse opinion.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-03", o: "e2f", type: "match", marks: 2, diff: 2,
      stem: "Match each finding to the auditor's opinion.",
      rows: ["Basis appropriate, no material uncertainty", "Material uncertainty adequately disclosed", "Material uncertainty not disclosed, material but not pervasive", "Going concern basis used but entity is not a going concern"],
      cols: ["Unmodified", "Qualified", "Adverse"],
      answer: [0, 0, 1, 2],
      why: "No uncertainty or adequate disclosure leaves the opinion unmodified. Inadequate disclosure is a misstatement: qualified if not pervasive. A wrong basis is pervasive: adverse.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-04", o: "e2f", type: "mr", marks: 2, diff: 2,
      stem: "Under ISA 570 (Revised) Going Concern, which TWO statements about the Material Uncertainty Related to Going Concern section of the auditor's report are correct?",
      options: ["It draws attention to the note that discloses the uncertainty", "It states that the auditor's opinion is not modified in respect of the matter", "It is a form of emphasis of matter paragraph", "It replaces the opinion paragraph", "It is used when the uncertainty is not disclosed"],
      answer: [0, 1],
      wrong: { 2: "Under ISA 570 (Revised) it is a separate section with its own heading, not an emphasis of matter paragraph.", 3: "The opinion stays; the section is added to the report.", 4: "If the uncertainty is not adequately disclosed, the opinion is modified instead." },
      why: "The section refers users to the disclosure note and says the opinion is not modified; it applies only where the uncertainty is adequately disclosed.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-05", o: "e2f", type: "mc", marks: 2, diff: 2,
      stem: "A material uncertainty exists at Draycott Co and the directors refuse to disclose it. The auditor judges the effect material but not pervasive. What opinion is given?",
      options: ["Unmodified with a Material Uncertainty Related to Going Concern section", "Disclaimer of opinion", "Adverse", "Qualified, with the basis explaining the omission"],
      answer: 3,
      wrong: { 0: "That section applies only where the uncertainty is adequately disclosed.", 1: "The auditor has evidence; the issue is a misstatement, not a limitation.", 2: "Adverse is for a misstatement that is also pervasive." },
      why: "Failing to disclose a material uncertainty is a material misstatement. Not pervasive, so a qualified opinion, with the basis for qualified opinion stating the uncertainty exists and is not disclosed.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-06", o: "e2f", type: "mc", marks: 2, diff: 3,
      stem: "The directors of Fenwick Co will not extend their going concern assessment beyond six months, and the auditor cannot obtain other evidence about the following six months. The possible effects are judged material and pervasive. What opinion is MOST likely?",
      options: ["Adverse", "Qualified 'except for'", "Unmodified with emphasis of matter", "Disclaimer of opinion"],
      answer: 3,
      wrong: { 0: "Adverse is for a misstatement found, not for missing evidence.", 1: "A qualification is for effects that are material but not pervasive.", 2: "A lack of evidence cannot be dealt with by emphasis of matter." },
      why: "Management's refusal limits the evidence. Where the possible effects are material and pervasive, the auditor cannot form an opinion and disclaims.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-07", o: "e2f", type: "mc", marks: 2, diff: 1,
      stem: "Where a material uncertainty is adequately disclosed, the Material Uncertainty Related to Going Concern section is placed ________.\nWhich words correctly complete this sentence?",
      options: ["before the opinion section", "after the Basis for Opinion section", "inside the auditor's responsibilities section", "in the directors' report"],
      answer: 1,
      wrong: { 0: "The opinion comes first in the auditor's report.", 2: "It is a separate section, not part of the description of responsibilities.", 3: "It is part of the auditor's report, not the directors' report." },
      why: "As in the illustrative reports in ISA 570 (Revised), and as ACCA teaches, the separate section comes directly after the Basis for Opinion section, near the opinion so users see it.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-08", o: "e2f", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. If the going concern basis is appropriate and no material uncertainty exists, the auditor's report says nothing extra about going concern.\n2. A material uncertainty that is adequately disclosed leads to a qualified opinion.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: adequate disclosure leads to an unmodified opinion.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct for the usual case." },
      why: "With no material uncertainty the report needs no going concern section. With adequate disclosure the opinion stays unmodified and a separate section is added.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-09", o: "e2f", type: "mc", marks: 2, diff: 2,
      stem: "Wendlebury Co's material uncertainty is disclosed, but the note leaves out the clear statement that a material uncertainty exists. The directors refuse to change it. The auditor judges the effect material and pervasive. What opinion should be given?",
      options: ["Adverse", "Qualified", "Unmodified with a Material Uncertainty Related to Going Concern section", "Disclaimer"],
      answer: 0,
      wrong: { 1: "A qualified opinion fits a material misstatement that is not pervasive.", 2: "That section needs adequate disclosure; here it is inadequate.", 3: "The problem is misstatement, not a lack of evidence." },
      why: "Inadequate disclosure of a material uncertainty is a misstatement; where it is material and pervasive, the opinion is adverse.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-10", o: "e2f", type: "mr", marks: 2, diff: 2,
      stem: "The auditor of Hambleton Co has found events that may cast significant doubt on going concern. Which TWO matters should be communicated to those charged with governance?",
      options: ["Whether the events constitute a material uncertainty", "The adequacy of the related disclosures", "The auditor's forecast of next year's profit", "The audit firm's internal fee budget", "Names of other clients in the same industry"],
      answer: [0, 1],
      wrong: { 2: "The auditor does not forecast profit.", 3: "The firm's budgets are not communicated to the client.", 4: "Confidentiality forbids naming other clients." },
      why: "ISA 570 requires the auditor to tell those charged with governance whether the events constitute a material uncertainty, whether the basis is appropriate and whether disclosures are adequate.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-11", o: "e2f", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a possible outcome of a going concern review for the auditor's report?",
      options: ["An unmodified opinion with no going concern section", "An unmodified opinion with a Material Uncertainty Related to Going Concern section", "An adverse opinion because the basis is wrong", "An unmodified opinion where a material uncertainty is not disclosed"],
      answer: 3,
      wrong: { 0: "This is the usual outcome when no doubt remains.", 1: "This follows adequate disclosure of a material uncertainty.", 2: "This follows use of an inappropriate basis." },
      why: "An undisclosed material uncertainty is a misstatement, so the opinion must be modified; it cannot be unmodified.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-12", o: "e2f", type: "mc", marks: 2, diff: 3,
      stem: "Rennick Co will be wound up, and its directors have properly prepared its financial statements on a break-up basis with full disclosure. What should the auditor's report MOST likely contain?",
      options: ["Unmodified, perhaps with an emphasis of matter on the basis", "An adverse opinion, as the entity is not a going concern at all", "A disclaimer, as the future is uncertain", "A qualified opinion"],
      answer: 0,
      wrong: { 1: "The basis used is appropriate, so the statements are not misstated.", 2: "The auditor can obtain evidence on a break-up basis.", 3: "There is no misstatement to qualify." },
      why: "Where an alternative basis is appropriate and properly disclosed, the opinion can be unmodified; an emphasis of matter may draw users' attention to the basis.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-13", o: "e2f", type: "match", marks: 2, diff: 3,
      stem: "For each going concern finding, which section of the auditor's report describes it?",
      rows: ["A material uncertainty, adequately disclosed", "A material uncertainty, not adequately disclosed", "Going concern basis used though the entity will close"],
      cols: ["Material Uncertainty Related to Going Concern section", "Basis for modified opinion section"],
      answer: [0, 1, 1],
      why: "Adequate disclosure is pointed out in the separate material uncertainty section, with the opinion unmodified. Inadequate disclosure and a wrong basis are misstatements, explained in the basis for the qualified or adverse opinion.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-14", o: "e2f", type: "mc", marks: 2, diff: 2,
      stem: "In which case would the auditor of Pickmere Co give a qualified opinion on going concern grounds?",
      options: ["A material uncertainty is adequately disclosed", "The going concern basis is appropriate and there is no uncertainty at all", "The going concern basis is used when the entity will close", "An uncertainty is not adequately disclosed; material, not pervasive"],
      answer: 3,
      wrong: { 0: "Adequate disclosure gives an unmodified opinion.", 1: "No uncertainty gives an unmodified opinion.", 2: "A wrong basis gives an adverse opinion." },
      why: "A qualified opinion fits a material misstatement that is not pervasive, such as inadequate disclosure of a material uncertainty that does not affect the statements as a whole.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-15", o: "e2f", type: "mc", marks: 2, diff: 2,
      stem: "The auditor of Scorton Co concludes that a material uncertainty exists and is adequately disclosed. The audit partner suggests putting it in the Key Audit Matters section instead of a separate section. Is this appropriate?",
      options: ["Yes, key audit matters replace the going concern section", "Yes, if the client is listed", "No, it has its own separate section", "No, it must go in an Other Matter paragraph"],
      answer: 2,
      wrong: { 0: "A key audit matter section cannot replace the required material uncertainty section.", 1: "Listing makes key audit matters required but does not change where a material uncertainty goes.", 3: "Other Matter paragraphs cover matters not disclosed in the statements." },
      why: "A material uncertainty related to going concern is reported in its own section under ISA 570; it is not described as a key audit matter in the Key Audit Matters section.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-e2-01", area: "e", o: ["e2a", "e2b", "e2c"],
      scenario: "You are the audit senior on Corvane Co, a furniture retailer, for the year ended 31 March 20X6. Corvane made a loss for the first time and has net current liabilities of $1.3m. A $5m bank loan is due for repayment on 31 July 20X6; the bank has not yet said whether it will renew it. Corvane's two largest trade customers, which bought 30% of its goods, moved to a rival in January. The finance director resigned in February and has not been replaced, and three suppliers now insist on payment before delivery. The directors' going concern assessment covers the nine months to 31 December 20X6. They say the auditor should 'take over the assessment if it is not long enough', as they are busy finding a new finance director.",
      items: [
        {
          id: "mtq-e2-01-1", type: "mc", marks: 2, diff: 1,
          stem: "Which of the facts about Corvane Co is an operating indicator, rather than a financial one, of going concern doubt?",
          options: ["Net current liabilities of $1.3m", "The $5m loan due on 31 July 20X6", "Suppliers insisting on payment before delivery", "The finance director's resignation"],
          answer: 3,
          wrong: { 0: "Net current liabilities is a financial indicator.", 1: "A loan due with no agreed renewal is a financial indicator.", 2: "Loss of supplier credit is a financial indicator." },
          why: "Loss of key management without replacement affects how the business is run, so it is an operating indicator.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e2-01-2", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO facts about Corvane Co MOST directly threaten its ability to pay its debts in the next few months?",
          options: ["The $5m loan due on 31 July 20X6 with renewal not yet agreed", "The loss of customers buying 30% of its goods", "The directors being busy recruiting", "That Corvane is a furniture retailer", "That this is the first year Corvane has made a loss"],
          answer: [0, 1],
          wrong: { 2: "Recruitment activity is not a threat to cash in itself.", 3: "The line of business is not an indicator.", 4: "A first loss is a sign to weigh but less direct than the loan and lost sales." },
          why: "Without renewal Corvane must find $5m within four months, and losing 30% of sales cuts the cash inflows it would need to pay its debts.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e2-01-3", type: "mc", marks: 2, diff: 2,
          stem: "The directors' assessment runs to 31 December 20X6. Under IFRS, what is the EARLIEST date to which it could run and still cover the minimum period?",
          options: ["31 December 20X6, as the directors chose", "31 March 20X7", "31 July 20X7", "31 March 20X8"],
          answer: 1,
          wrong: { 0: "Nine months from the year end falls short of the twelve months IFRS requires.", 2: "The period runs from the end of the reporting period, not from the loan's due date.", 3: "Two years would cover the period, but it is not the earliest date that does." },
          why: "IFRS asks management to look at least twelve months from the end of the reporting period: twelve months from 31 March 20X6 is 31 March 20X7.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e2-01-4", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about going concern at Corvane Co true or false?",
          rows: ["The directors must disclose any material uncertainty in the financial statements", "If the auditor says nothing about going concern, Corvane is sure to survive", "The auditor must ask about events after 31 December 20X6 that may cast doubt", "Corvane's loss alone proves it is not a going concern"],
          cols: ["True", "False"],
          answer: [0, 1, 0, 1],
          why: "Management makes the disclosure. The auditor cannot guarantee survival and must enquire about events beyond the assessment period. One loss is a sign to weigh, not proof.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e2-01-5", type: "mc", marks: 2, diff: 3,
          stem: "If Corvane Co were found not to be a going concern, how would the $5m loan be presented in financial statements prepared on the correct basis?",
          options: ["As a current liability", "As a non-current liability", "As a contingent liability in the notes", "Removed from the statements"],
          answer: 0,
          wrong: { 1: "On a break-up basis long-term debts fall due now.", 2: "The loan is a present obligation, not a contingency.", 3: "The loan remains owed and must be shown." },
          why: "On a break-up basis liabilities fall due immediately; the loan is already due within four months, so it is current in any case.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-e2-02", area: "e", o: ["e2d", "e2e", "e2f"],
      scenario: "Ludgrove Co makes packaging and has a year end of 30 September 20X6. Its overdraft is at its $3m limit, and its operating cash flows were negative this year. The directors' cash flow forecast for the year to 30 September 20X7 shows the overdraft falling to $1m, assuming revenue grows 15% and a new $2m loan from Ashfell Bank is received in January 20X7. Revenue grew 2% in 20X6, and last year's forecast had predicted 12% growth. The directors have drafted a going concern note, which describes the overdraft and the planned loan and says the directors 'are confident the company will continue to trade'. The auditor has concluded that a material uncertainty exists.",
      items: [
        {
          id: "mtq-e2-02-1", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO procedures would best test the revenue growth assumption in Ludgrove Co's forecast?",
          options: ["Compare forecast revenue with the order book and sales since the year end", "Compare last year's forecast growth with the actual growth achieved", "Agree the overdraft balance to the bank confirmation", "Recalculate depreciation for the year", "Check the overdraft limit in the facility letter"],
          answer: [0, 1],
          wrong: { 2: "The year end overdraft balance does not test future revenue.", 3: "Depreciation does not bear on revenue growth.", 4: "The facility limit is relevant to finance, not to revenue growth." },
          why: "Orders and recent sales show whether 15% growth is happening, and last year's 12% forecast against 2% actual shows how optimistic management's forecasts have been.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e2-02-2", type: "mc", marks: 2, diff: 2,
          stem: "Which evidence would be MOST reliable on whether the new $2m loan will be received?",
          options: ["A written representation from the directors", "Board minutes approving the loan application", "A signed offer from Ashfell Bank", "The forecast showing the loan in January 20X7"],
          answer: 2,
          wrong: { 0: "A representation is management's own statement and cannot replace third-party evidence.", 1: "Minutes show the directors' intentions, not the bank's decision.", 3: "The forecast is management's assumption, the very thing being tested." },
          why: "Written evidence from the lender itself, an independent third party, is the most reliable evidence that the loan will be provided.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e2-02-3", type: "mc", marks: 2, diff: 2,
          stem: "A director of Ludgrove Co suggests that, because a material uncertainty exists, the financial statements should now be prepared on a break-up basis. Which response is MOST appropriate?",
          options: ["Agree, as a material uncertainty rules out the going concern basis", "Agree, but only for the overdraft and the planned loan", "Disagree, as the basis can never change once it has been used", "Disagree: the going concern basis remains appropriate, with the uncertainty adequately disclosed"],
          answer: 3,
          wrong: { 0: "A material uncertainty is a doubt, not a decision or need to stop trading, so the going concern basis can still be used.", 1: "The basis applies to the statements as a whole, not to selected balances.", 2: "The basis must change if the entity is no longer a going concern; it is not fixed." },
          why: "The going concern basis is set aside only if management intends to liquidate or stop trading, or has no realistic alternative. Where it is still appropriate, a material uncertainty is dealt with by clear disclosure.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e2-02-4", type: "mc", marks: 2, diff: 2,
          stem: "The directors amend the note so that it is adequate. They then ask that the auditor's report refer to the matter in an emphasis of matter paragraph, which they think sounds less alarming. How should the auditor respond?",
          options: ["Agree, as an emphasis of matter paragraph has the same effect", "Agree, provided the opinion is qualified", "Refuse: the matter is reported in a Material Uncertainty Related to Going Concern section", "Refuse, and give an adverse opinion instead"],
          answer: 2,
          wrong: { 0: "ISA 570 (Revised) requires the separate section; an emphasis of matter paragraph is not used for this.", 1: "With adequate disclosure there is no misstatement to qualify.", 3: "The basis is appropriate and the note adequate, so there is no ground for an adverse opinion." },
          why: "With adequate disclosure the opinion is unmodified, and ISA 570 (Revised) requires a separate section headed Material Uncertainty Related to Going Concern that refers to the note; the directors cannot choose a different form.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e2-02-5", type: "match", marks: 2, diff: 3,
          stem: "Suppose events at Ludgrove Co had turned out differently. Match each case to the auditor's opinion.",
          rows: ["Ashfell Bank signs the $2m loan, and the auditor agrees no material uncertainty remains", "The forecast covers only the six months to March 20X7, the directors refuse to extend it and no other evidence exists; possible effects material but not pervasive", "The directors refuse to provide any forecast and no other evidence exists; possible effects material and pervasive"],
          cols: ["Unmodified", "Qualified", "Disclaimer"],
          answer: [0, 1, 2],
          why: "With the doubt resolved the opinion is unmodified. A refusal to extend or provide the assessment limits the evidence: qualified if the possible effects are material but not pervasive, a disclaimer if pervasive.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: [
    {
      id: "cr-e2-01", area: "e", o: ["e2b", "e2c", "e2d", "e2f"],
      scenario: "You are an audit manager at Pembury Ashworth & Co and are completing the audit of Tidewell Co for the year ended 30 June 20X6. Tidewell makes electric bicycles and sells them through independent cycle shops and one national chain, Spokeway, which bought 40% of its output in 20X5. In April 20X6 Spokeway stopped buying from Tidewell and now sells its own brand, imported at lower prices; a second rival brand was launched in May. Tidewell cut prices to keep its other customers. Tidewell's main battery supplier went into administration in March 20X6. A replacement supplier was found, but it charges 18% more and requires payment in advance. Tidewell has a $6.0m bank loan repayable in instalments of $1.5m every six months; the next instalment is due on 31 October 20X6. The loan agreement requires interest cover of at least 2.5 times and current assets of at least 1.2 times current liabilities. The overdraft, which has a limit of $3.0m, is repayable on demand and is due for review by the bank in September 20X6. Payroll taxes for May and June 20X6 were paid late, and the tax authority has charged a penalty. A former customer has started a legal claim of $1.2m for injuries from a faulty battery; Tidewell's lawyers think the claim may succeed, and Tidewell's insurer has refused to cover it. The directors have not proposed a dividend for 20X6, having paid $0.8m in 20X5. The directors' cash flow forecast for the year to 30 June 20X7 shows the overdraft staying below its limit, assuming revenue grows 12%, that Tidewell's new folding bicycle is launched in January 20X7, and that the bank lends a further $2.0m to pay for the launch. The directors have told you that the bank has been 'supportive' but nothing has been agreed. The finance director believes a material uncertainty exists but the board does not want to say so in the financial statements, for fear of alarming customers and the bank. Extracts from the draft financial statements are below.",
      table: {
        caption: "Tidewell Co: extracts from the draft financial statements, years ended 30 June ($'000)",
        head: ["Item", "20X6 (draft)", "20X5 (actual)"],
        rows: [
          ["Revenue", "21,600", "29,400"],
          ["Gross profit", "3,900", "7,950"],
          ["Profit/(loss) before interest", "(650)", "3,100"],
          ["Interest", "(520)", "(480)"],
          ["Net cash from operating activities", "(1,450)", "2,600"],
          ["Current assets", "7,300", "8,900"],
          ["Current liabilities (including overdraft)", "8,100", "5,600"],
          ["Bank overdraft", "2,750", "300"]
        ]
      },
      items: [
        {
          id: "cr-e2-01-1", type: "write", marks: 4, diff: 1,
          stem: "Explain the respective responsibilities of the directors and of the auditor in relation to going concern.",
          guide: [
            { p: "Directors: assess whether Tidewell can continue as a going concern and whether the going concern basis is appropriate.", m: 1 },
            { p: "Directors: the assessment should cover at least twelve months from the year end (30 June 20X6), as IFRS requires.", m: 1 },
            { p: "Directors: disclose in the financial statements any material uncertainty that may cast significant doubt on the ability to carry on.", m: 1 },
            { p: "Directors: if they conclude Tidewell is not a going concern, use another basis and disclose that fact, the basis and the reason.", m: 1 },
            { p: "Auditor: obtain sufficient appropriate evidence on whether the directors' use of the going concern basis is appropriate.", m: 1 },
            { p: "Auditor: conclude whether a material uncertainty exists and whether disclosures are adequate, and report as ISA 570 requires.", m: 1 },
            { p: "Auditor: evaluate the directors' assessment over the same period and ask them to extend it if it is under twelve months; ask about events beyond it.", m: 1 },
            { p: "Auditor: remain alert throughout the audit for events or conditions that may cast doubt, and tell those charged with governance of any found.", m: 1 },
            { p: "Auditor: cannot predict the future, so the report is no guarantee that the company will continue.", m: 1 }
          ],
          model: "The directors of Tidewell are responsible for assessing whether the company can continue as a going concern and so whether the going concern basis of preparation is appropriate. IFRS requires that assessment to look at least twelve months ahead from the year end of 30 June 20X6, using all information available. Where events or conditions cast significant doubt and a material uncertainty exists, the directors must disclose it clearly in the financial statements. The auditor's responsibility under ISA 570 is to obtain sufficient appropriate evidence about whether the directors' use of the going concern basis is appropriate and to conclude whether a material uncertainty exists, then report accordingly. The auditor evaluates the directors' assessment over the same period, asks them to extend it if it covers less than twelve months, and enquires about events beyond it. The auditor cannot predict future events, so an auditor's report with no reference to going concern is not a guarantee that Tidewell will survive.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-e2-01-2", type: "write", marks: 6, diff: 2,
          stem: "Identify and explain SIX potential indicators that Tidewell Co may not be a going concern.",
          guide: [
            { p: "Loss of Spokeway (40% of output) and new rival brands: revenue fell 27% to $21.6m and price cuts squeeze margins, cutting future cash inflows.", m: 1 },
            { p: "Gross margin fell from 27.0% to 18.1% and a loss before interest of $650,000 against a profit of $3.1m: the business is not covering its costs.", m: 1 },
            { p: "Negative operating cash flow of $1.45m: the business is consuming cash rather than generating it to repay debt.", m: 1 },
            { p: "Net current liabilities of $0.8m (current ratio 0.90): short-term debts cannot be met from current assets, and the 1.2 times covenant is breached.", m: 1 },
            { p: "Interest cover is negative (loss of $650,000 against interest of $520,000), below the 2.5 times covenant: the bank may demand repayment of the $6.0m loan.", m: 1 },
            { p: "Overdraft of $2.75m close to its $3.0m limit, repayable on demand and due for review in September: little headroom and a risk it is withdrawn.", m: 1 },
            { p: "$1.5m loan instalment due 31 October 20X6 with limited cash and a full overdraft: it may not be payable.", m: 1 },
            { p: "Loss of main battery supplier; the new supplier costs 18% more and demands payment in advance, increasing costs and cash needed.", m: 1 },
            { p: "Late payment of payroll taxes and a penalty: shows Tidewell cannot pay creditors when due, and the tax authority may take action.", m: 1 },
            { p: "Uninsured legal claim of $1.2m that may succeed: an outflow Tidewell could not easily fund.", m: 1 },
            { p: "Forecast relies on a further $2.0m bank loan not yet agreed, an unproven January launch and 12% growth despite a 27% fall: without the loan, finance for the new product may be unavailable.", m: 1 },
            { p: "No dividend proposed after $0.8m last year: suggests the directors are short of cash.", m: 1 }
          ],
          model: "Tidewell has lost Spokeway, which took 40% of its output, and faces two cheaper rival brands. Revenue has fallen by 27% to $21.6m and price cuts will keep squeezing margins, so future cash inflows are likely to fall further. Gross margin dropped from 27.0% to 18.1%, and the company made a loss before interest of $650,000 against a profit of $3.1m last year, so it is not covering its costs. Operating cash flow was negative at $1.45m, so the business is using cash rather than generating it. Current assets of $7.3m are below current liabilities of $8.1m, giving a current ratio of 0.90, so short-term debts cannot be met from current assets; this also breaches the covenant of 1.2 times. Interest is not covered at all, against a covenant of 2.5 times; both breaches may let the bank demand repayment of the whole $6.0m loan. The overdraft of $2.75m is close to its $3.0m limit, repayable on demand and due for review in September, so the bank could withdraw it, and the $1.5m instalment due on 31 October may not be payable. The main battery supplier has failed and its replacement charges 18% more and demands payment in advance, which raises costs and the cash needed. Payroll taxes were paid late, showing Tidewell cannot pay its debts as they fall due. Finally, the uninsured $1.2m legal claim may succeed, an outflow the company could not easily fund.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-e2-01-3", type: "write", marks: 6, diff: 2,
          stem: "Describe the audit procedures you should perform in assessing whether Tidewell Co is a going concern.",
          guide: [
            { p: "Obtain the cash flow forecast for the year to 30 June 20X7, recalculate it, and discuss the key assumptions with the directors.", m: 1 },
            { p: "Compare the 12% revenue growth assumption with the order book, post year end sales and the effect of losing Spokeway; challenge it given the 27% fall.", m: 1 },
            { p: "Compare last year's forecast with actual results to judge how reliable the directors' forecasting is.", m: 1 },
            { p: "Inspect correspondence with the bank on the further $2.0m loan and on the overdraft review; obtain any written agreement or offer.", m: 1 },
            { p: "Review the loan agreement, recalculate the covenants at the year end and in the forecast, and ask whether the bank has been told of breaches or has waived them.", m: 1 },
            { p: "Review post year end management accounts, cash book and bank statements against the forecast, and check the 31 October instalment can be paid.", m: 1 },
            { p: "Enquire of Tidewell's lawyers about the $1.2m claim, its likely outcome and timing, and read correspondence with the insurer.", m: 1 },
            { p: "Review board minutes after the year end for plans, finance talks and further problems such as lost customers.", m: 1 },
            { p: "Check the launch plan for the folding bicycle: costs, timetable and any customer orders, to judge whether it is feasible.", m: 1 },
            { p: "Perform sensitivity analysis on the key assumptions (growth, margin, timing of the $2.0m loan) to see how much headroom remains under the $3.0m overdraft limit.", m: 1 },
            { p: "Discuss the directors' other plans to deal with the doubts, such as cost cuts or asset sales, and assess whether they are feasible.", m: 1 },
            { p: "Check the new battery supplier's terms (18% higher, payment in advance) are reflected in the forecast.", m: 1 },
            { p: "Review correspondence with the tax authority about the late payments and penalty, and any further action threatened.", m: 1 },
            { p: "Obtain a written representation on the directors' plans for future action and their feasibility.", m: 1 },
            { p: "Review the going concern disclosures for adequacy against the evidence obtained.", m: 1 }
          ],
          model: "I would obtain the directors' cash flow forecast for the year to 30 June 20X7, recalculate it to check its arithmetic, and discuss the key assumptions with the directors. The 12% revenue growth looks optimistic after a 27% fall, so I would compare it with the order book, sales since the year end and the loss of Spokeway, and I would compare last year's forecast with the actual results to judge how reliable the directors' forecasts are. I would check that the forecast includes the new supplier's higher prices and payment in advance. I would inspect correspondence with the bank about the further $2.0m loan and the September overdraft review, seeking a written offer or agreement, and I would review the loan agreement, recalculate both covenants and ask whether the bank has been told of the breaches or has waived them. I would review post year end management accounts and bank statements against the forecast and check that the $1.5m instalment due on 31 October can be met. I would ask Tidewell's lawyers about the $1.2m claim, its likely outcome and timing. I would read board minutes since the year end for finance talks or new problems, and review the launch plan for the folding bicycle to judge whether it is feasible. Finally, I would obtain written representations on the directors' plans and their feasibility, and review the going concern disclosures for adequacy.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-e2-01-4", type: "write", marks: 4, diff: 3,
          stem: "Assume the audit team concludes that a material uncertainty exists, but the directors refuse to disclose it in the financial statements. Discuss the implications for the auditor's report, assuming the effect is judged material but not pervasive.",
          guide: [
            { p: "First, discuss with the directors and those charged with governance and ask them to include the disclosure; explain the effect on the report.", m: 1 },
            { p: "Without disclosure, the financial statements are materially misstated, since the framework requires a material uncertainty to be disclosed.", m: 1 },
            { p: "As the effect is material but not pervasive, the opinion is qualified: 'except for' the omission of the disclosure.", m: 1 },
            { p: "The Basis for Qualified Opinion section states that a material uncertainty exists that may cast significant doubt and that the statements do not adequately disclose it.", m: 1 },
            { p: "No separate Material Uncertainty Related to Going Concern section is used, as that section applies only when disclosure is adequate.", m: 1 },
            { p: "If the auditor judged the omission pervasive, the opinion would be adverse instead.", m: 1 }
          ],
          model: "The auditor should first discuss the matter with the directors and those charged with governance, explain that the framework requires a material uncertainty to be disclosed, and set out the effect on the auditor's report if they refuse. If they still refuse, the financial statements are materially misstated because a required disclosure is missing. As the effect is judged material but not pervasive, the auditor will give a qualified opinion, stating that except for the omission the financial statements give a true and fair view. The Basis for Qualified Opinion section will explain that a material uncertainty exists that may cast significant doubt on Tidewell's ability to continue as a going concern, and that the financial statements do not adequately disclose it. The separate Material Uncertainty Related to Going Concern section is not used, because it applies only where disclosure is adequate. Had the omission been judged pervasive, the opinion would have been adverse.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
