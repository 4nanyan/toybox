// ACCA AA part B3: Audit risk and materiality. Original content (see acca/tools/FORMAT.md).
(window.ACCA_AA_DATA = window.ACCA_AA_DATA || {}).b3 = {
  lessons: {
    b3a: {
      cap: "The audit risk model",
      tldr: "Audit risk is inherent risk times control risk times detection risk; the auditor controls only detection risk, by the work it does.",
      icon: "layers",
      points: [
        { h: "What audit risk is", t: "**Audit risk** is the risk that the auditor gives an **inappropriate opinion** when the financial statements are **materially misstated**. An audit aims to bring it down to an **acceptably low level**, never to nil." },
        { h: "Two families of risk", t: "Audit risk = **risk of material misstatement** x **detection risk**. The risk of material misstatement belongs to the **entity** and exists whether or not there is an audit; detection risk belongs to the **auditor**." },
        { h: "Inherent risk", t: "**Inherent risk** is how open an assertion is to a material misstatement **before** any controls. ISA 315 names factors: **complexity**, **subjectivity**, **change**, **uncertainty**, and openness to **management bias or fraud**." },
        { h: "Control risk", t: "**Control risk** is the risk that the entity's **internal control** fails to prevent, or detect and correct, a material misstatement in time. It is never nil, as every control system has **inherent limitations**." },
        { h: "Assessed separately", t: "The auditor assesses **inherent risk and control risk separately**. If it does not plan to test controls, the risk of material misstatement is assessed as equal to **inherent risk**." },
        { h: "Detection risk", t: "**Detection risk** is the risk that the auditor's own procedures **fail to find** a material misstatement: **sampling** or **non-sampling** risk (wrong procedures, misread evidence). **Relying on internal audit's work** is a detection risk too." },
        { h: "The inverse link", t: "The higher the risk of material misstatement, the **lower** detection risk must be: so **more** substantive work, more reliable evidence, larger samples and work **closer to the year end**." },
        { h: "Two levels", t: "Risks are assessed at the **financial statement level** (pervasive, such as weak management) and at the **assertion level** (one balance, class of transactions or disclosure). A risk near the top of the inherent risk spectrum is a **significant risk**." }
      ],
      visual: {
        kind: "flow", title: "How audit risk builds up",
        steps: [
          { h: "Inherent risk", t: "Is the item open to misstatement before controls?" },
          { h: "Control risk", t: "Will internal control fail to stop or catch it?" },
          { h: "Risk of material misstatement", t: "The entity's risk: inherent and control risk together" },
          { h: "Detection risk", t: "Set by the auditor: the lower it must be, the more work" },
          { h: "Audit risk", t: "Kept acceptably low: the chance of a wrong opinion" }
        ]
      },
      terms: [
        { t: "Audit risk", d: "The risk that the auditor gives an inappropriate opinion on financial statements that are materially misstated." },
        { t: "Inherent risk", d: "How open an assertion is to a material misstatement before considering any related controls." },
        { t: "Control risk", d: "The risk that the entity's internal control will not prevent, or detect and correct, a material misstatement in time." },
        { t: "Detection risk", d: "The risk that the auditor's procedures do not find a material misstatement that exists." },
        { t: "Risk of material misstatement", d: "The risk, before the audit, that the financial statements are materially misstated: inherent and control risk together." },
        { t: "Significant risk", d: "An identified risk whose inherent risk is assessed near the top of the spectrum, or that another ISA says to treat as one." }
      ],
      example: {
        scenario: "Gorrimer Co sells handmade jewellery and keeps $2.1m of gold and silver stock. This year it moved its inventory records to a new system, and the stock clerk who counts the goods also updates the records. The audit senior is deciding how much work to do on inventory.",
        steps: [
          "Inherent risk: gold and silver are small and valuable, so they are easy to steal, and their value moves with metal prices: inherent risk is high.",
          "Control risk: the new system is a change, and one person both counts and records stock, a lack of segregation of duties: control risk is high.",
          "So the risk of material misstatement for inventory is high.",
          "To keep audit risk low, detection risk must be low.",
          "Response: attend the year-end count, take larger samples from records to floor and floor to records, and check values to metal prices at the year end."
        ],
        answer: "With high inherent and control risk, the auditor lowers detection risk by doing more, and more reliable, substantive work on inventory at the year end."
      },
      traps: [
        { wrong: "The auditor can lower inherent risk.", right: "Inherent and control risk are the entity's; the auditor changes only detection risk, through its procedures." },
        { wrong: "Good controls make control risk nil.", right: "Every control can fail, through error, collusion or override, so control risk is never nil." },
        { wrong: "High risk means less work is needed.", right: "High risk of material misstatement means detection risk must be low, so more work." },
        { wrong: "Audit risk can be removed entirely.", right: "An audit gives reasonable assurance; some audit risk always remains." }
      ],
      check: {
        q: "Which part of audit risk does the auditor control directly?",
        options: ["Inherent risk", "Control risk", "Detection risk"],
        answer: 2,
        why: "Detection risk depends on the nature, timing and extent of the auditor's own procedures, so the auditor sets it; the other two belong to the entity."
      }
    },
    b3b: {
      cap: "Spotting audit risks",
      tldr: "An audit risk says what fact could misstate which balance and how; the response says what the auditor will do about it.",
      icon: "search",
      points: [
        { h: "Audit risk, not business risk", t: "A **business risk** threatens the entity's goals (a rival, a price war). It becomes an **audit risk** only when it could **misstate** the financial statements, such as inventory valued above net realisable value." },
        { h: "Explain the misstatement", t: "For each risk, name the **fact**, the **accounting rule** at stake, the **balance** affected and the **direction**: overstated or understated, or wrongly disclosed." },
        { h: "Name the assertion", t: "Link the risk to an **assertion**: existence, completeness, accuracy, valuation, cut-off, classification, rights and obligations, or presentation. This shows exactly what the evidence must prove." },
        { h: "A response for each risk", t: "The **response** is what the auditor will do: a specific procedure (discuss, inspect, recalculate, confirm, attend), not a recommendation to the client to improve its controls." },
        { h: "Common risks: judgement", t: "Look for **estimates** (provisions, allowances, useful lives, fair values), **new standards or policies**, **capitalised spending** and **revaluations**: each relies on judgement and can be biased." },
        { h: "Common risks: change", t: "**New systems**, **new staff**, **acquisitions**, **new products** and **a first-year audit** (opening balances) all raise the chance of error." },
        { h: "Common risks: pressure", t: "**Bonuses on targets**, **loan covenants**, **a planned sale or listing** and **tight deadlines** give management a reason to make results look better, or less time to get them right." },
        { h: "Overall responses", t: "For risks at the financial statement level, ISA 330 calls for overall responses: **more experienced staff**, **closer supervision**, **more scepticism** and **unpredictable** procedures." }
      ],
      visual: {
        kind: "compare", title: "Writing up an audit risk",
        cols: ["The fact", "The risk", "The response"],
        rows: [
          { h: "Estimate", cells: ["New warranty with no history", "Provision may be understated", "Compare estimate with claims after year end"] },
          { h: "Change", cells: ["New payroll system mid-year", "Data lost or wrong at changeover", "Test transfer of balances and controls"] },
          { h: "Pressure", cells: ["Directors' bonus on revenue", "Revenue overstated, cut-off wrong", "Extend cut-off testing around year end"] },
          { h: "First year", cells: ["New audit client", "Opening balances misstated", "Review predecessor's files, extra work"] }
        ]
      },
      terms: [
        { t: "Business risk", d: "A risk that the entity will not reach its objectives, from conditions, events or actions inside or outside it." },
        { t: "Assertion", d: "A claim management makes, openly or not, about the recognition, measurement or presentation of items in the financial statements." },
        { t: "Overall response", d: "A change to the whole audit, such as more senior staff or more supervision, to deal with a risk at the financial statement level." },
        { t: "Opening balances", d: "The balances at the start of the period, which come from the previous period's closing figures." }
      ],
      example: {
        scenario: "Quillmarsh Co makes industrial pumps. In the year it began paying its sales director a bonus of 2% of revenue above $20m, and it started to capitalise the salaries of engineers working on a new pump design.",
        steps: [
          "Bonus fact: the director gains if revenue looks higher, so revenue may be overstated, for example by recording next year's sales early (cut-off, occurrence).",
          "Response: test sales either side of the year end to delivery notes, and review credit notes issued after the year end.",
          "Capitalisation fact: IAS 38 allows development costs to be capitalised only when all its criteria are met; research must be expensed.",
          "Risk: intangible assets may be overstated and expenses understated if salaries are capitalised for work that fails the criteria.",
          "Response: obtain the costing of capitalised salaries, agree them to payroll, and review project plans and budgets for evidence that each criterion is met."
        ],
        answer: "Each risk names a fact, the rule, the balance and the direction, and has its own specific audit procedure."
      },
      traps: [
        { wrong: "Every business risk is an audit risk.", right: "Only one that could misstate the financial statements is an audit risk." },
        { wrong: "Tell the client to fix its controls.", right: "An audit response is the auditor's own procedure; advice to the client is not a response." },
        { wrong: "A vague 'more testing' or 'discuss with management' is enough.", right: "A response names what will be done, to what evidence, for which balance: what is asked of whom, and the document that backs the answer." },
        { wrong: "More professional scepticism is a response.", right: "Scepticism alone earns half a mark at most; give a specific procedure." },
        { wrong: "'Assets may be misstated' or 'over or under'.", right: "Name the exact line (PPE, depreciation expense) and the direction; 'misstated' only when the direction is truly unclear." },
        { wrong: "A bonus issue, or no dividend, is a going concern risk.", right: "Neither uses cash the business needs, so neither points to going concern doubt." },
        { wrong: "A first-year audit needs no extra work.", right: "Opening balances must be checked, as no prior year audit work of the firm supports them." }
      ],
      check: {
        q: "Which is an audit risk rather than only a business risk?",
        options: ["A rival has opened a shop nearby", "Slow-selling stock may be valued above net realisable value", "Interest rates may rise next year"],
        answer: 1,
        why: "Inventory above net realisable value would overstate a balance in the financial statements, so it is an audit risk."
      }
    },
    b3c: {
      cap: "What materiality means",
      tldr: "A misstatement is material if it could change users' decisions; performance materiality, set lower, leaves room for the errors not found.",
      icon: "scale",
      points: [
        { h: "Material", t: "A misstatement is **material** if, alone or with others, it could reasonably be expected to **influence the economic decisions** of users taken on the basis of the financial statements." },
        { h: "Size and nature", t: "Materiality depends on **size**, **nature**, or both, judged in the **circumstances**. Some items matter at any size: **directors' pay**, **related party** dealings, an error turning a **profit into a loss**." },
        { h: "Users as a group", t: "The auditor thinks of **users as a group** with reasonable business knowledge who study the statements with care, not of the needs of one particular user." },
        { h: "Overall materiality", t: "At planning the auditor sets **materiality for the financial statements as a whole**, using a **benchmark** (profit before tax, revenue, total assets) and **professional judgement**." },
        { h: "Specific materiality", t: "A **lower** materiality may be set for particular items where smaller misstatements would still sway users, such as **directors' remuneration** or a key disclosure." },
        { h: "Performance materiality", t: "**Performance materiality** is set **below** overall materiality, so that the chance that **uncorrected and undetected** misstatements together exceed materiality is kept appropriately low. It drives sample sizes and the scope of work." },
        { h: "Revising it", t: "Materiality is **revised** when new information would have led to a different figure at planning, such as **actual results** far from the draft. If it falls, the auditor checks the work done is still **enough**." },
        { h: "Misstatements found", t: "Under ISA 450 every misstatement above the **clearly trivial** amount is **accumulated** and reported to management for correction. Material uncorrected misstatements lead to a **modified opinion**." }
      ],
      visual: {
        kind: "scale", title: "From trivial to material",
        left: { h: "Clearly trivial", t: "Need not be accumulated" },
        right: { h: "Material", t: "Could change users' decisions" },
        marks: [
          { at: 10, h: "Trivial threshold" },
          { at: 60, h: "Performance materiality" },
          { at: 90, h: "Overall materiality" }
        ]
      },
      terms: [
        { t: "Materiality", d: "The size or nature of a misstatement at which it could reasonably be expected to influence users' economic decisions." },
        { t: "Performance materiality", d: "An amount set below overall materiality to keep low the chance that uncorrected and undetected misstatements together exceed it." },
        { t: "Clearly trivial", d: "So small, alone or together, that a misstatement plainly does not matter and need not be accumulated." },
        { t: "Uncorrected misstatement", d: "A misstatement the auditor has found and collected that management has not corrected." }
      ],
      example: {
        scenario: "Tavistrel Co's draft profit before tax at planning was $3.0m, and materiality was set at $210,000. The final accounts show profit before tax of $1.6m, because of a large late write-down. The audit team has nearly finished its work.",
        steps: [
          "The new figure would have led to a lower materiality at planning: 7% of $1.6m is $112,000.",
          "So materiality, and performance materiality, are revised downwards.",
          "The auditor checks whether samples and procedures based on the old figure are still enough at the lower level.",
          "Where they are not, more work is done, for example larger samples on receivables and payables.",
          "Uncorrected misstatements are judged against the revised materiality."
        ],
        answer: "Materiality falls to about $112,000, and the auditor extends work wherever the earlier procedures no longer give enough evidence."
      },
      traps: [
        { wrong: "Materiality is a fixed percentage.", right: "Percentages are starting points; the figure is a matter of professional judgement." },
        { wrong: "Below materiality means it does not matter.", right: "Small items can be material by nature, and small errors add up." },
        { wrong: "Materiality is set once at planning.", right: "It is revised whenever new information would have changed it." },
        { wrong: "Performance materiality equals materiality.", right: "It is set lower, to leave a margin for misstatements not found." }
      ],
      check: {
        q: "Why is performance materiality set below materiality?",
        options: ["To reduce the audit fee", "To allow for misstatements not found and small errors adding up", "Because ISA 320 sets it at half of materiality"],
        answer: 1,
        why: "A margin below materiality keeps low the chance that uncorrected and undetected misstatements together exceed materiality."
      }
    },
    b3d: {
      cap: "Setting materiality",
      tldr: "Materiality starts from a benchmark: 5-10% of profit before tax, 0.5-1% of revenue or 1-2% of total assets, then judgement.",
      icon: "coins",
      points: [
        { h: "Pick a benchmark", t: "Choose the figure users focus on: usually **profit before tax** for a profit-seeking company; **revenue** or **total assets** where profit is low, volatile or not the aim (a charity, a start-up)." },
        { h: "The usual ranges", t: "Common starting points: **5-10% of profit before tax**, **0.5-1% of revenue**, **1-2% of total assets**. Each gives a range, not a single answer." },
        { h: "Use the right figures", t: "At planning the auditor uses **draft or forecast** figures, adjusted for unusual items, and **updates** materiality when the final figures differ." },
        { h: "Where in the range", t: "Go to the **lower end** where risk is high: a first-year audit, weak controls, many past errors, a listed company, a bank or a covenant close to breach." },
        { h: "Performance materiality", t: "Often set at about **50-75%** of materiality (common practice, not an ISA figure): lower where many misstatements are expected." },
        { h: "Is an item material?", t: "Compare the misstatement with **materiality**: work out its percentage of the benchmark. Then consider its **nature**, and **add it to** other uncorrected misstatements: several small ones can be material together." }
      ],
      visual: {
        kind: "compare", title: "Benchmarks for materiality",
        cols: ["Range", "Use when"],
        rows: [
          { h: "Profit before tax", cells: ["5-10%", "Profit is stable and the users' focus"] },
          { h: "Revenue", cells: ["0.5-1%", "Profit is low, volatile or a loss"] },
          { h: "Total assets", cells: ["1-2%", "Asset-heavy entity, or profit not the aim"] }
        ]
      },
      terms: [
        { t: "Benchmark", d: "A figure in the financial statements, such as profit before tax, from which materiality is first worked out." },
        { t: "Aggregate", d: "Taken together: the total of several misstatements, judged against materiality." }
      ],
      example: {
        scenario: "Ostergill Co's draft figures show profit before tax of $4.2m, revenue of $56m and total assets of $38m. It is a stable company with good controls. The audit team finds an unrecorded liability of $180,000 and an inventory overstatement of $150,000, both increasing profit.",
        steps: [
          "Profit before tax: 5% x $4.2m = $210,000; 10% x $4.2m = $420,000.",
          "Revenue: 0.5% x $56m = $280,000; 1% x $56m = $560,000.",
          "Total assets: 1% x $38m = $380,000; 2% x $38m = $760,000.",
          "Profit is stable, so the team uses profit before tax and, with good controls, sets materiality at $300,000.",
          "Each misstatement alone is below $300,000, but together they are $330,000 (7.9% of profit before tax), above materiality."
        ],
        answer: "Together the two misstatements are material: if management does not correct them, the opinion must be modified."
      },
      traps: [
        { wrong: "Use 5-10% of revenue.", right: "5-10% is for profit before tax; revenue uses 0.5-1%." },
        { wrong: "A loss gives a tiny materiality.", right: "When profit is near nil or a loss, use revenue or total assets instead." },
        { wrong: "Judge each misstatement on its own.", right: "Uncorrected misstatements are also judged in aggregate." },
        { wrong: "The calculation gives the answer.", right: "It gives a range; judgement picks the figure." }
      ],
      check: {
        q: "A company's revenue is $30m. What is the usual materiality range based on revenue?",
        options: ["$150,000 to $300,000", "$1.5m to $3.0m", "$300,000 to $600,000"],
        answer: 0,
        why: "0.5% to 1% of $30m gives $150,000 to $300,000."
      }
    }
  },
  questions: [
    // b3a: the audit risk model
    {
      id: "b3a-01", o: "b3a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following best describes audit risk?",
      options: [
        "The risk that the audit firm suffers a loss or bad publicity from its link with the client",
        "The risk of an inappropriate opinion on materially misstated financial statements",
        "The risk that any fraud by employees in the year goes undetected by the auditor",
        "The risk that the client's internal controls fail to prevent or detect errors in time"
      ],
      answer: 1,
      wrong: { 0: "That is the firm's own business or engagement risk, not audit risk.", 2: "An audit looks for material misstatement, not every fraud by employees.", 3: "That is control risk, only one part of audit risk." },
      why: "ISA 200 defines audit risk as the risk of giving an inappropriate opinion when the financial statements are materially misstated. It is a function of the risk of material misstatement and detection risk.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-02", o: "b3a", type: "match", marks: 2, diff: 2,
      stem: "Classify each fact found at Pellacombe Co as inherent, control or detection risk.",
      rows: [
        "Its fashion clothing goes out of style within a season",
        "The same clerk raises and approves purchase orders",
        "The audit team picks a sample too small for the population",
        "Nobody reviews the monthly bank reconciliations"
      ],
      cols: ["Inherent risk", "Control risk", "Detection risk"],
      answer: [0, 1, 2, 1],
      why: "Fast-changing fashion stock is open to misstatement before any controls (inherent). No segregation and no review are control failures (control). An undersized sample is the auditor's own risk (detection).",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-03", o: "b3a", type: "mc", marks: 2, diff: 1,
      stem: "The risk of material misstatement at Lindquarry Co is assessed as high. What does this mean for detection risk?",
      options: [
        "It may be set higher, so less substantive work is needed",
        "It stays the same, as it does not depend on the other risks",
        "It must be set lower, so more substantive work is needed",
        "It is removed by testing the client's controls"
      ],
      answer: 2,
      wrong: { 0: "Higher detection risk on top of a high risk of misstatement would make audit risk too high.", 1: "Detection risk is set in response to the risk of material misstatement: the two are inversely linked.", 3: "Testing controls affects the assessment of control risk; detection risk can never be removed." },
      why: "To keep audit risk acceptably low, the higher the risk of material misstatement, the lower detection risk must be. The auditor lowers it with more, more reliable and later substantive procedures.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-04", o: "b3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are inherent risk factors named in ISA 315?",
      options: [
        "The auditor's sample size",
        "Complexity",
        "The absence of segregation of duties",
        "The timing of the auditor's procedures",
        "Subjectivity"
      ],
      answer: [1, 4],
      wrong: { 0: "Sample size affects detection risk, which belongs to the auditor.", 2: "A missing segregation of duties is a control weakness, so it raises control risk.", 3: "Timing of procedures is part of the auditor's response and affects detection risk." },
      why: "ISA 315 lists complexity, subjectivity, change, uncertainty and susceptibility to misstatement from management bias or fraud as inherent risk factors: they make an item open to misstatement before controls.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-05", o: "b3a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements:\n1. Control risk can be reduced to nil if controls are well designed and tested.\n2. Inherent risk and control risk are the entity's risks and exist whether or not there is an audit.\nWhich statement(s) is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: controls have inherent limitations, such as human error, collusion and override, so control risk is never nil.", 2: "Statement 1 is wrong, as control risk can never be nil.", 3: "Statement 2 is correct: both risks arise from the entity and its control system." },
      why: "Inherent and control risk make up the risk of material misstatement, which belongs to the entity. Control risk always remains to some degree because of the inherent limitations of internal control.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-06", o: "b3a", type: "mc", marks: 2, diff: 1,
      stem: "The risk of material misstatement is made up of ________.\nWhich words correctly complete this sentence?",
      options: ["detection risk and sampling risk", "inherent risk and detection risk", "control risk and detection risk", "inherent risk and control risk"],
      answer: 3,
      wrong: { 0: "Both of these are the auditor's risks; sampling risk is part of detection risk.", 1: "Detection risk is the auditor's risk and is not part of the risk of material misstatement.", 2: "Detection risk is not part of the risk of material misstatement." },
      why: "The risk of material misstatement is the entity's risk before the audit: inherent risk combined with control risk. Detection risk is the separate risk the auditor sets by its procedures.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-07", o: "b3a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the audit risk model true or false?",
      rows: [
        "Detection risk can be reduced but never removed",
        "An auditor who does not test controls must treat control risk as low",
        "Sampling risk is one part of detection risk",
        "Inherent risk is assessed before considering related controls"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Audit procedures have limits, so detection risk remains. Without tests of controls the auditor cannot rely on them: the risk of material misstatement is taken as equal to inherent risk, not lowered. Sampling risk is part of detection risk, and inherent risk is assessed before controls.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-08", o: "b3a", type: "mc", marks: 2, diff: 2,
      stem: "Ravi Desmond audits Brindlewick Co. This year, for the first time, Brindlewick has entered into foreign currency forward contracts, whose fair values at the year end must be estimated with a valuation model. Which part of audit risk does this fact raise most directly?",
      options: ["Inherent risk", "Control risk", "Detection risk", "Sampling risk"],
      answer: 0,
      wrong: { 1: "The fact concerns the nature of the item, not a failure of the client's controls.", 2: "Detection risk is set by the auditor's procedures, not by the client's transactions.", 3: "Sampling risk is part of detection risk and arises from the auditor's sampling." },
      why: "New, complex instruments valued with a model are open to misstatement before any controls: complexity, change and estimation uncertainty are inherent risk factors.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-09", o: "b3a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following describes detection risk?",
      options: [
        "The risk that the auditor's procedures fail to find a material misstatement",
        "The risk that a balance is materially misstated before any related controls are considered",
        "The risk that the client's controls fail to find a misstatement",
        "The risk that the client's business fails to meet its objectives during the year"
      ],
      answer: 0,
      wrong: { 1: "That describes inherent risk.", 2: "That describes control risk.", 3: "That is a business risk of the client." },
      why: "Detection risk is the auditor's own risk: that procedures designed to bring audit risk down do not find a misstatement that exists and could be material.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-10", o: "b3a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is an example of non-sampling risk?",
      options: [
        "A properly chosen random sample happens not to include any of the misstated items",
        "The client's credit controller does not chase overdue debts",
        "Revenue includes complex contracts with several separate parts to account for",
        "The audit junior misreads a supplier statement and wrongly concludes it agrees"
      ],
      answer: 3,
      wrong: { 0: "A sample that is not representative of its population is sampling risk.", 1: "A weak credit control process is control risk.", 2: "Complex contracts raise inherent risk." },
      why: "Non-sampling risk is the part of detection risk that arises for any reason other than sampling, such as using an unsuitable procedure or misreading evidence.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-11", o: "b3a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following responses most directly lowers detection risk on trade receivables?",
      options: [
        "Recommending that the client improve its credit checks",
        "Raising materiality for receivables",
        "Increasing the sample of balances sent for confirmation",
        "Relying more on the client's own aged analysis"
      ],
      answer: 2,
      wrong: { 0: "A recommendation may improve future controls but is not audit evidence and does not change this year's detection risk.", 1: "Raising materiality would mean less work, so more detection risk.", 3: "Relying more on client-produced data without testing it raises detection risk." },
      why: "Detection risk is lowered by changing the nature, timing or extent of substantive procedures. A larger confirmation sample gives more evidence from an external source.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-12", o: "b3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following facts about Pennoch Co would increase control risk?",
      options: [
        "The financial controller can post and approve her own journals",
        "Inventory is perishable food with a short shelf life",
        "Credit limits are not checked before orders are accepted",
        "The auditor plans to use a smaller sample this year",
        "Revenue includes complex contracts with several deliverables"
      ],
      answer: [0, 2],
      wrong: { 1: "Perishable inventory raises inherent risk over its valuation.", 3: "The auditor's sample size affects detection risk.", 4: "Complex contracts raise inherent risk over revenue." },
      why: "Control risk rises when the entity's controls would fail to prevent or catch misstatements: a person approving her own journals and orders accepted without credit checks are both control weaknesses.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-13", o: "b3a", type: "mc", marks: 2, diff: 2,
      stem: "At which level or levels does the auditor identify and assess risks of material misstatement?",
      options: [
        "The assertion level only, for each balance and class of transactions",
        "The financial statement level only, as risks are judged for the whole",
        "Both the financial statement level and the assertion level",
        "The account balance level only, never for disclosures"
      ],
      answer: 2,
      wrong: { 0: "Some risks, such as a dominant and dishonest director, affect the statements as a whole.", 1: "Most risks relate to particular balances, transactions or disclosures, so they are assessed at assertion level too.", 3: "Disclosures are assessed as well as balances and classes of transactions." },
      why: "ISA 315 asks for risks to be assessed at the financial statement level, which calls for overall responses, and at the assertion level for classes of transactions, balances and disclosures.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-14", o: "b3a", type: "mc", marks: 2, diff: 1,
      stem: "A risk whose inherent risk is assessed close to the upper end of the spectrum of inherent risk is a ________.\nWhich words correctly complete this sentence?",
      options: ["business risk", "significant risk", "control deficiency", "detection risk"],
      answer: 1,
      wrong: { 0: "A business risk threatens the entity's objectives; it is not defined by the inherent risk spectrum.", 2: "A control deficiency is a weakness in a control, not a level of inherent risk.", 3: "Detection risk is the auditor's risk of not finding a misstatement." },
      why: "Under ISA 315 a significant risk is one assessed near the top of the inherent risk spectrum, or one another ISA requires to be treated as such. It needs a specific response.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-15", o: "b3a", type: "mc", marks: 2, diff: 3,
      stem: "The finance director of Hallowmere Co is new, inexperienced and under pressure from the owners to report higher profits. At which level does this risk mainly arise, and what kind of response does it need?",
      options: [
        "Assertion level: a larger test of details on one balance, such as revenue",
        "Financial statement level: an overall response such as more senior staff and supervision",
        "Assertion level: a single test of controls over payroll",
        "Financial statement level: no response is needed, as it is only a business risk of the client"
      ],
      answer: 1,
      wrong: { 0: "A weak, pressured finance director could affect many balances, so one test of details is not enough.", 2: "The risk is pervasive, not limited to payroll.", 3: "Pressure to report higher profit could misstate the statements, so it is an audit risk that needs a response." },
      why: "A risk tied to management's competence and pressure affects the statements as a whole. ISA 330 calls for overall responses: more experienced staff, closer supervision, more scepticism and unpredictable procedures.",
      rev: ['solve', 'fact']
    },

    // b3b: identifying audit risks and responses
    {
      id: "b3b-01", o: "b3b", type: "mc", marks: 2, diff: 2,
      stem: "Corvane Co is developing a new IT system for its own use and has started to capitalise the salaries of the staff building it. Which audit risk arises?",
      options: [
        "Revenue may be overstated because the new system will be sold to customers for a profit",
        "Payables may be understated because the staff salaries are unpaid",
        "Intangible assets may be overstated if costs that fail IAS 38's criteria are capitalised",
        "Intangible assets may be understated because research costs are being capitalised as well"
      ],
      answer: 2,
      wrong: { 0: "The system is for Corvane's own use, so it brings no revenue.", 1: "Nothing suggests the salaries are unpaid; the issue is where they are recorded.", 3: "Capitalising research costs would overstate, not understate, intangible assets." },
      why: "IAS 38 allows development costs to be capitalised only when all its criteria are met. Capitalising costs that fail them overstates intangible assets and understates expenses.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-02", o: "b3b", type: "mc", marks: 2, diff: 2,
      stem: "Thrensby Co holds inventory at 14 sites and will count all of them at the year end. The audit team cannot attend every count. What is the most suitable response to the risk over the existence of inventory?",
      options: [
        "Rely on the client's count sheets for all 14 sites, as the counting staff are experienced",
        "Ask the directors to confirm in writing that every count at every site was accurate",
        "Attend only the head office count, as it is nearest the audit office",
        "Review the count instructions and attend sites with material or higher-risk inventory"
      ],
      answer: 3,
      wrong: { 0: "Client documents alone, with no attendance, are weak evidence for a material balance.", 1: "Written representations cannot replace evidence the auditor can obtain by attending.", 2: "Sites should be chosen by risk and size, not by convenience." },
      why: "ISA 501 requires attendance at the count where inventory is material. With many sites, the auditor reviews instructions and attends those with material or higher-risk inventory, perhaps visiting others unannounced.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-03", o: "b3b", type: "mr", marks: 2, diff: 2,
      stem: "Marrowby Co has revalued its land and buildings this year, using an independent valuer. Which TWO are appropriate auditor responses?",
      options: [
        "Agree that depreciation after the revaluation is based on the old carrying amount",
        "Assess the valuer's competence, capabilities and objectivity",
        "Agree that the revaluation surplus is taken to profit for the year",
        "Confirm the properties' fair values directly with the client's bank",
        "Agree that the surplus is recorded in other comprehensive income and the revaluation surplus"
      ],
      answer: [1, 4],
      wrong: { 0: "From the date of the revaluation, depreciation is based on the revalued amount.", 2: "Under IAS 16 a revaluation gain normally goes to other comprehensive income, not profit.", 3: "A bank is not an independent source of property valuations." },
      why: "The auditor must judge whether it can rely on the valuer, as management's expert, and check that IAS 16 is applied: the surplus goes through other comprehensive income to the revaluation surplus.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-04", o: "b3b", type: "mc", marks: 2, diff: 1,
      stem: "This year the sales director of Lowmarsh Co earns a bonus based on total revenue for the year. Which audit risk does this create?",
      options: [
        "Revenue may be overstated, for example by recording next year's sales early",
        "Revenue may be understated, as sales are held back to next year",
        "Receivables may be understated, as cash is collected early",
        "Payroll may be overstated, as the bonus is paid twice"
      ],
      answer: 0,
      wrong: { 1: "The bonus rewards high revenue this year, so the pressure is to overstate, not understate.", 2: "A revenue bonus gives no reason to collect cash early.", 3: "Nothing suggests the bonus is paid twice." },
      why: "A bonus tied to revenue gives an incentive to make revenue look higher. The risk is over the occurrence and cut-off of sales near the year end.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-05", o: "b3b", type: "match", marks: 2, diff: 2,
      stem: "Match each audit risk at Sallowfield Co with the best response.",
      rows: [
        "A customer owing a material balance has gone into administration",
        "A new payroll system went live in the middle of the year",
        "The company is being sued by a former customer",
        "Inventory includes some lines that have not sold for months"
      ],
      cols: [
        "Review the lawyers' letters and assess any provision",
        "Compare cost with selling prices after the year end",
        "Review after-date cash and the allowance for receivables",
        "Test the transfer of data and controls at the changeover"
      ],
      answer: [2, 3, 0, 1],
      why: "Each response targets the assertion at risk: the valuation of the receivable, the accuracy of payroll data moved to the new system, the completeness of provisions, and inventory at the lower of cost and net realisable value.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-06", o: "b3b", type: "mc", marks: 2, diff: 2,
      stem: "Thistledon Co is a new audit client; its previous auditor resigned. What is the main audit risk, and the right response?",
      options: [
        "Opening balances may be misstated; review the predecessor's files and test them",
        "The audit fee may be too low for the extra work; agree a higher fee before starting",
        "The previous auditor may sue; take legal advice before planning",
        "Closing inventory may be understated; attend the next year's count"
      ],
      answer: 0,
      wrong: { 1: "The fee is a commercial matter for the firm, not an audit risk in the financial statements.", 2: "This is not a risk of misstatement in the financial statements.", 3: "Nothing suggests closing inventory is understated, and next year's count does not test this year." },
      why: "In a first-year audit, ISA 510 requires evidence that opening balances are free from material misstatement, for example by reviewing the predecessor's files or testing the balances directly.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-07", o: "b3b", type: "mc", marks: 2, diff: 3,
      stem: "Kelvedge Co has a bank loan repayable in five years. A covenant requires interest cover of at least four times; this year's draft interest cover is 3.8 times. Which audit risk arises?",
      options: [
        "The loan may be overstated, as the bank will cancel it",
        "Finance costs may be overstated, as interest has been charged twice in the year",
        "The loan may be shown as non-current when a breach makes it repayable on demand",
        "Cash may be understated, as the bank holds some of the deposits as security for the loan"
      ],
      answer: 2,
      wrong: { 0: "A breach does not cancel the debt; the amount owed is unchanged.", 1: "Nothing suggests interest has been double-counted.", 3: "No security deposits are mentioned." },
      why: "If a covenant is breached at the year end and the lender can demand repayment, IAS 1 requires the loan to be classified as current. A breach also raises going concern questions.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-08", o: "b3b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are audit risks rather than business risks only?",
      options: [
        "A competitor has cut prices and may take market share",
        "Key staff may leave to join a rival",
        "A bonus tied to profit may tempt directors to overstate profit",
        "Interest rates may rise next year",
        "Inventory may be valued above net realisable value as selling prices fall"
      ],
      answer: [2, 4],
      wrong: { 0: "Lost market share is a business risk; it becomes an audit risk only if it causes a misstatement.", 1: "Staff turnover is a business risk unless it leads to errors in the records.", 3: "A future rise in rates does not itself misstate this year's statements." },
      why: "An audit risk is a risk of material misstatement in the financial statements. A profit-linked bonus and falling selling prices both threaten particular balances: profit and inventory.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-09", o: "b3b", type: "mc", marks: 2, diff: 2,
      stem: "The directors of Fallowden Co want the audit signed four weeks earlier than last year. What is the best response to the resulting audit risk?",
      options: [
        "Cut sample sizes across the audit so that the work fits the shorter time",
        "Plan more interim work and agree a realistic timetable with management",
        "Accept management's draft figures without testing",
        "Leave out the review of events after the reporting period"
      ],
      answer: 1,
      wrong: { 0: "Smaller samples would raise detection risk at a time when errors are more likely.", 2: "Untested figures give no audit evidence.", 3: "The review of subsequent events is required and is still needed under time pressure." },
      why: "A tight deadline leaves less time for the client to prepare accurate figures and for the audit, so detection risk rises. Doing more at the interim visit and agreeing a timetable keeps the work complete.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-10", o: "b3b", type: "mc", marks: 2, diff: 2,
      stem: "This year Eskwith Co changed the useful life of its machinery from 10 years to 20 years. Which audit risk arises?",
      options: [
        "Depreciation may be overstated and the machinery understated in the statement of financial position",
        "Revenue may be overstated, as the machines produce more",
        "Machinery may be overstated and depreciation understated if the new lives are unrealistic",
        "The machinery may not exist, as it was bought long ago"
      ],
      answer: 2,
      wrong: { 0: "Longer lives lower the depreciation charge, so the risk runs the other way.", 1: "A change in useful lives does not affect revenue.", 3: "The change concerns valuation, not existence." },
      why: "Doubling useful lives halves the yearly charge. If the new lives are not supported, depreciation is understated and the carrying amount of the machinery is overstated.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-11", o: "b3b", type: "mc", marks: 2, diff: 2,
      stem: "Graylode Co received large deliveries from suppliers in the last week of the year, but many purchase invoices arrived after the year end. What is the best response to the resulting risk?",
      options: [
        "Confirm the year-end cash and overdraft balances directly with the bank",
        "Test sales invoices raised in the last week of the year to delivery notes",
        "Recalculate the depreciation charge on new machinery",
        "Test goods received notes either side of the year end to the purchase ledger"
      ],
      answer: 3,
      wrong: { 0: "Bank confirmation tests cash, not the completeness of payables.", 1: "That tests sales cut-off, not purchases.", 2: "Depreciation is not linked to the risk over unrecorded purchases." },
      why: "Goods received before the year end but not yet invoiced may be left out, understating purchases and payables (completeness, cut-off). Testing goods received notes around the year end to the ledger addresses it.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-12", o: "b3b", type: "match", marks: 2, diff: 2,
      stem: "For each fact about Elverhay Co, does the fact raise an audit risk that inventory is misstated as to existence or valuation?",
      rows: [
        "Part of the inventory is held by a third-party warehouse",
        "Some lines have not sold for eight months",
        "All inventory is counted on the last day of the year, with the auditor attending",
        "Every line of the new season's goods has sold above cost since the year end"
      ],
      cols: ["Yes", "No"],
      answer: [0, 0, 1, 1],
      why: "Goods held by a third party are not seen by the client, a risk to existence. Slow-moving goods may be worth less than cost. A year-end count attended by the auditor supports existence, and sales above cost since the year end support the valuation, so neither raises a risk.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-13", o: "b3b", type: "mc", marks: 2, diff: 2,
      stem: "During the year Ashvane Co bought goods worth $400,000 from a company owned by its managing director, at prices below market rates. Which audit risk arises?",
      options: [
        "Revenue may be overstated, as the goods were sold on at a large profit to customers",
        "The transactions may not be disclosed as related party transactions under IAS 24",
        "Inventory may be understated, as the goods were not counted",
        "Payables may be overstated, as the prices were too high"
      ],
      answer: 1,
      wrong: { 0: "The transactions are purchases, and nothing points to overstated revenue.", 2: "Nothing suggests the goods were left out of the count.", 3: "The prices were below market, not above it." },
      why: "A company owned by a director is a related party. Related party transactions must be disclosed and are material by nature, and they are easily hidden, so completeness of disclosure is at risk.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-14", o: "b3b", type: "mc", marks: 2, diff: 3,
      stem: "Morrowgate Co buys components from overseas suppliers, invoiced in their currency, and many invoices are unpaid at the year end. Which is the most suitable audit response?",
      options: [
        "Agree that the payables stay at the rate on the date of purchase",
        "Agree that exchange differences on payables go to other comprehensive income",
        "Retranslate a sample of year-end foreign currency payables at the closing rate",
        "Confirm that inventory bought from overseas is retranslated at the closing rate"
      ],
      answer: 2,
      wrong: { 0: "IAS 21 requires monetary items, such as payables, to be retranslated at the closing rate.", 1: "Exchange differences on monetary items go to profit or loss.", 3: "Inventory is a non-monetary item and stays at the historical rate." },
      why: "Under IAS 21, unpaid foreign currency payables are monetary items retranslated at the year-end rate, with differences in profit or loss. Retranslating a sample tests their accuracy and valuation.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-15", o: "b3b", type: "mc", marks: 2, diff: 1,
      stem: "Consider these statements:\n1. An audit risk is a risk of material misstatement in the financial statements.\n2. Recommending better controls to the client is a suitable response to an audit risk.\nWhich statement(s) is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 1 is correct, and statement 2 is not: an audit response is the auditor's own procedure.", 2: "Statement 2 is wrong: recommendations help the client but give no evidence about this year's figures.", 3: "Statement 1 is correct." },
      why: "An audit risk is a risk that the statements are materially misstated. The response is the audit work that will obtain evidence about it, not advice to the client.",
      rev: ['solve', 'fact']
    },

    // b3c: materiality and performance materiality
    {
      id: "b3c-01", o: "b3c", type: "mc", marks: 2, diff: 1,
      stem: "According to ISA 320, in what circumstances is a misstatement treated as material?",
      options: [
        "When it exceeds 5% of profit before tax, whatever its nature or the circumstances",
        "When it could reasonably be expected to influence users' economic decisions",
        "When management agrees that it is important enough to correct",
        "When it arises from fraud rather than error"
      ],
      answer: 1,
      wrong: { 0: "A percentage is only a starting point; materiality is a matter of judgement.", 2: "Materiality is judged by the auditor with users in mind, not by management's view.", 3: "Fraud can make a small amount material, but an error can also be material." },
      why: "ISA 320 treats a misstatement as material if, alone or with others, it could reasonably be expected to influence the economic decisions users make on the basis of the financial statements.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-02", o: "b3c", type: "mc", marks: 2, diff: 2,
      stem: "What is the purpose of performance materiality?",
      options: [
        "To set the level above which the auditor reports misstatements to the shareholders",
        "To set the threshold below which misstatements need not be collected",
        "To keep low the risk that undetected and uncorrected errors together exceed materiality",
        "To replace materiality for the financial statements as a whole once the audit work starts"
      ],
      answer: 2,
      wrong: { 0: "Performance materiality is a planning tool, not a reporting threshold.", 1: "That describes the clearly trivial threshold.", 3: "It is used alongside overall materiality, not instead of it." },
      why: "Performance materiality is set below overall materiality to leave a margin for misstatements the audit does not find and for small errors adding up, so the total stays below materiality.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-03", o: "b3c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following could be material by nature even though they are small?",
      options: [
        "Directors' remuneration",
        "A rounding difference in the cash balance",
        "A small error in petty cash",
        "A misstatement that turns a small profit into a loss",
        "A minor misclassification between two expense lines"
      ],
      answer: [0, 3],
      wrong: { 1: "A rounding difference does not matter to users.", 2: "A small petty cash error has no special interest for users.", 4: "Moving a small amount between expenses changes no total users rely on." },
      why: "Some items matter to users whatever their size: directors' pay is of particular interest, and an error that changes a profit into a loss changes how users read the results.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-04", o: "b3c", type: "mc", marks: 2, diff: 1,
      stem: "Performance materiality is normally set ________ materiality for the financial statements as a whole.\nWhich words correctly complete this sentence?",
      options: ["equal to", "above", "at twice", "below"],
      answer: 3,
      wrong: { 0: "Setting it equal would leave no margin for undetected misstatements.", 1: "A higher figure would mean less work and more risk.", 2: "Twice materiality would make misstatements more likely to go unnoticed." },
      why: "Performance materiality is a lower amount than overall materiality, so that misstatements not found, or many small ones, do not take the total above materiality.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-05", o: "b3c", type: "mc", marks: 2, diff: 2,
      stem: "In which situation should the auditor revise materiality during the audit?",
      options: [
        "The client asks for a lower audit fee than in the previous year",
        "Actual results differ greatly from the draft figures used at planning",
        "A junior member of the audit team leaves the firm",
        "The client moves its accounts to a different bank part way through the year"
      ],
      answer: 1,
      wrong: { 0: "The fee does not affect what is material to users.", 2: "A staff change affects the team, not materiality.", 3: "A change of bank does not change the figures materiality is based on." },
      why: "ISA 320 requires materiality to be revised if information comes to light that would have led to a different amount at planning, such as final results very different from the draft.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-06", o: "b3c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about materiality true or false?",
      rows: [
        "Materiality is a matter of professional judgement",
        "A misstatement below materiality is never reported to management",
        "A lower materiality may be set for particular items",
        "Once set at planning, materiality cannot be changed"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Materiality rests on judgement and may be set lower for items such as directors' pay. All misstatements above the clearly trivial level are reported to management, and materiality is revised when new information arises.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-07", o: "b3c", type: "mc", marks: 2, diff: 2,
      stem: "For which item is the auditor most likely to set a specific materiality lower than overall materiality?",
      options: [
        "Remuneration paid to the directors",
        "Trade payables",
        "Depreciation of office furniture",
        "Revenue from cash sales"
      ],
      answer: 0,
      wrong: { 1: "Payables are a normal balance judged against overall materiality.", 2: "Depreciation of furniture has no special interest for users.", 3: "Cash sales are part of revenue, judged against overall materiality, though fraud risk may need more work." },
      why: "Users take particular interest in what directors are paid, and the law often requires it to be disclosed, so smaller misstatements in it could sway them. A lower specific materiality reflects that.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-08", o: "b3c", type: "mc", marks: 2, diff: 2,
      stem: "Why does the auditor not simply use overall materiality when choosing sample sizes?",
      options: [
        "Because several misstatements, each below materiality, may together exceed it",
        "Because the ISAs require every material balance to be tested in full, item by item",
        "Because overall materiality is known only at the end of the audit",
        "Because management sets overall materiality and the auditor cannot use it"
      ],
      answer: 0,
      wrong: { 1: "The ISAs permit sampling; full testing is not required.", 2: "Overall materiality is set at planning.", 3: "The auditor, not management, sets materiality." },
      why: "Testing each area to overall materiality leaves no room for errors in other areas or errors not found. Performance materiality, set lower, makes the total misstatement less likely to reach materiality.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-09", o: "b3c", type: "mc", marks: 2, diff: 2,
      stem: "Under ISA 450, what is true of misstatements below the clearly trivial threshold?",
      options: [
        "They must be corrected by management before the report is signed",
        "They are always material by nature",
        "They need not be accumulated by the auditor",
        "They must be disclosed in the auditor's report"
      ],
      answer: 2,
      wrong: { 0: "Clearly trivial items are not even accumulated, so the auditor does not ask for them to be corrected.", 1: "Clearly trivial means plainly inconsequential; an item material by nature is not clearly trivial.", 3: "The auditor's report does not list misstatements." },
      why: "ISA 450 requires the auditor to accumulate all misstatements found except those that are clearly trivial: amounts so small that they plainly do not matter, alone or together.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-10", o: "b3c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements:\n1. Materiality is judged in the light of the surrounding circumstances.\n2. Materiality is affected by the size or the nature of a misstatement, or both.\nWhich statement(s) is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: nature can make a small item material.", 1: "Statement 1 is also correct: the same amount can matter in one entity and not another.", 3: "Both statements reflect how ISA 320 describes materiality." },
      why: "Judgements about materiality are made in the circumstances of the entity and depend on the size of a misstatement, its nature, or both.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-11", o: "b3c", type: "mc", marks: 2, diff: 1,
      stem: "What is the effect on the audit of setting a lower materiality?",
      options: [
        "Less audit work, as fewer items are material",
        "More audit work, with larger samples",
        "No change, as materiality affects only the report",
        "A lower audit risk with no extra work"
      ],
      answer: 1,
      wrong: { 0: "A lower threshold means smaller misstatements matter, so more work, not less.", 2: "Materiality shapes the nature, timing and extent of procedures.", 3: "Lower materiality calls for more work to reach the same audit risk." },
      why: "With a lower materiality, smaller misstatements must be found, so the auditor needs more evidence: larger samples and more items tested.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-12", o: "b3c", type: "mc", marks: 2, diff: 3,
      stem: "Near the end of the audit of Gilchrest Co, the auditor lowers materiality because final profit is much lower than the draft. What must the auditor now do?",
      options: [
        "Nothing more, as the work was planned on the earlier figure",
        "Start the audit again from the beginning",
        "Ask management to restore the profit to the draft figure",
        "Consider whether the further procedures done are still enough"
      ],
      answer: 3,
      wrong: { 0: "Work planned on a higher materiality may not give enough evidence at the lower level.", 1: "Only the work affected needs to be extended, not the whole audit redone.", 2: "The auditor does not ask management to change correct figures." },
      why: "When materiality is revised downwards, ISA 320 requires the auditor to decide whether performance materiality, and the nature, timing and extent of further procedures, still fit.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-13", o: "b3c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO factors would lead the auditor to set performance materiality towards the lower end of its usual range?",
      options: [
        "Strong controls with few errors found in the past",
        "Many misstatements were found in previous audits",
        "The business is stable, with no changes in the year",
        "It is the firm's first audit of the client",
        "Management has always corrected every error found"
      ],
      answer: [1, 3],
      wrong: { 0: "Strong controls and few past errors support a higher performance materiality.", 2: "A stable business suggests fewer errors, so a higher figure.", 4: "Whether management corrects errors does not change how many are expected, so it gives no reason for a lower figure." },
      why: "Performance materiality is lower where more misstatements are expected: a history of errors, or a first-year audit with no past knowledge of the client.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-14", o: "b3c", type: "mc", marks: 2, diff: 2,
      stem: "Management of Foxbourne Co refuses to correct misstatements that are material in total but not pervasive. What will this mean for the auditor's opinion?",
      options: [
        "An unmodified opinion with an emphasis of matter paragraph",
        "A disclaimer of opinion, as evidence is lacking",
        "A qualified opinion",
        "An unmodified opinion, as management is responsible for the statements"
      ],
      answer: 2,
      wrong: { 0: "An emphasis of matter cannot be used for a material misstatement.", 1: "A disclaimer arises when evidence cannot be obtained; here the misstatement is known.", 3: "The auditor must modify its opinion when material misstatements remain uncorrected." },
      why: "Uncorrected misstatements that are material but not pervasive lead to a qualified opinion; if they were pervasive, the opinion would be adverse.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3c-15", o: "b3c", type: "mc", marks: 2, diff: 2,
      stem: "Whose decisions does the auditor have in mind when judging materiality?",
      options: [
        "Users as a group, with reasonable knowledge, who study the statements with care",
        "The directors, who prepare the financial statements and know the business best",
        "The single user with the least knowledge of business and accounting",
        "The audit firm's own partners"
      ],
      answer: 0,
      wrong: { 1: "The directors are not the users the auditor's opinion is aimed at.", 2: "The auditor does not plan for the least informed individual.", 3: "The firm's partners are not users of the financial statements." },
      why: "ISA 320 asks the auditor to consider the common needs of users as a group, assuming they have reasonable knowledge of business and study the information with care.",
      rev: ['solve', 'fact']
    },

    // b3d: calculating materiality
    {
      id: "b3d-01", o: "b3d", type: "num", marks: 2, diff: 1,
      stem: "Rookhaven Co's draft profit before tax is $3,600,000. What is the upper end of the usual materiality range based on profit before tax? Give your answer to the nearest $.",
      answer: { value: 360000, dp: 0, unit: "$" },
      steps: ["The usual range is 5% to 10% of profit before tax.", "Upper end = 10% x $3,600,000 = $360,000."],
      why: "Profit before tax is the usual benchmark for a profit-seeking company, with a range of 5% to 10%.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-02", o: "b3d", type: "mc", marks: 2, diff: 1,
      stem: "Wendlebury Co's revenue is $24m. What is the usual materiality range based on revenue?",
      options: ["$1.2m to $2.4m", "$120,000 to $240,000", "$240,000 to $480,000", "$12,000 to $24,000"],
      answer: 1,
      wrong: { 0: "This uses 5-10%, the range for profit before tax, not revenue.", 2: "This uses 1-2%, the range for total assets.", 3: "This uses 0.05-0.1%, a tenth of the usual revenue range." },
      why: "The usual revenue range is 0.5% to 1%: 0.5% x $24m = $120,000 and 1% x $24m = $240,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-03", o: "b3d", type: "num", marks: 2, diff: 1,
      stem: "Dunmallow Co's total assets are $15,500,000. What is the lower end of the usual materiality range based on total assets? Give your answer to the nearest $.",
      answer: { value: 155000, dp: 0, unit: "$" },
      steps: ["The usual range is 1% to 2% of total assets.", "Lower end = 1% x $15,500,000 = $155,000."],
      why: "Total assets are a common benchmark for asset-heavy entities, with a range of 1% to 2%.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-04", o: "b3d", type: "mc", marks: 2, diff: 2,
      stem: "The Hesketh Trust is a charity whose income each year is close to its spending, so its surplus is small and varies. Which benchmark is most suitable for materiality?",
      options: ["Surplus for the year", "Total income or total expenditure", "Dividends paid", "Profit after tax"],
      answer: 1,
      wrong: { 0: "A small, varying surplus would give an unstable and very low materiality.", 2: "A charity pays no dividends.", 3: "A charity does not aim for profit, and its result is small and varies." },
      why: "Where the result is near nil or not the users' focus, a stable measure such as total income, total expenditure or total assets is a better benchmark.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-05", o: "b3d", type: "mc", marks: 2, diff: 2,
      stem: "Materiality for Ellingham Co is $200,000 and performance materiality $140,000. The team finds an unrecorded liability of $95,000. What is the correct conclusion?",
      options: [
        "It is material, as any unrecorded liability is material by its nature, whatever its size",
        "It is immaterial and can be ignored",
        "It is material, as it exceeds the clearly trivial amount set for the audit",
        "It is not material alone, but must be added to the other uncorrected misstatements"
      ],
      answer: 3,
      wrong: { 0: "An unrecorded liability is not material by nature in every case.", 1: "A misstatement above the clearly trivial level must be accumulated, not ignored.", 2: "Exceeding the clearly trivial amount means it is collected, not that it is material." },
      why: "$95,000 is below materiality, so not material by size alone. ISA 450 requires it to be accumulated and judged together with other uncorrected misstatements.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-06", o: "b3d", type: "num", marks: 2, diff: 1,
      stem: "An inventory overstatement of $84,000 is found at Calderwyn Co, whose profit before tax is $1,400,000. What is the misstatement as a percentage of profit before tax? Give your answer to one decimal place.",
      answer: { value: 6, dp: 1, unit: "%" },
      steps: ["$84,000 ÷ $1,400,000 x 100 = 6.0%."],
      why: "6.0% lies within the usual 5-10% range of profit before tax, so the item is likely to be material, subject to judgement.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-07", o: "b3d", type: "num", marks: 2, diff: 1,
      stem: "Materiality for Fenwold Co is $250,000. The auditor sets performance materiality at 70% of materiality. What is performance materiality? Give your answer to the nearest $.",
      answer: { value: 175000, dp: 0, unit: "$" },
      steps: ["Performance materiality = 70% x $250,000 = $175,000."],
      why: "Performance materiality is a percentage of overall materiality chosen by judgement; 50-75% is common practice.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-08", o: "b3d", type: "mc", marks: 2, diff: 2,
      stem: "Hartsgill Co made a loss before tax of $50,000 this year, after several years of steady profits; its revenue is $12m. Which is the most suitable materiality range?",
      options: ["$2,500 to $5,000", "$600,000 to $1,200,000", "$60,000 to $120,000", "$120,000 to $240,000"],
      answer: 2,
      wrong: { 0: "This is 5-10% of the loss: a near-nil result gives an unsuitable benchmark.", 1: "This applies 5-10%, the profit range, to revenue.", 3: "This applies 1-2%, the total assets range, to revenue." },
      why: "With a small loss, profit is not a suitable benchmark, so revenue is used: 0.5% x $12m = $60,000 to 1% x $12m = $120,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-09", o: "b3d", type: "num", marks: 2, diff: 1,
      stem: "Ambrel Co's total assets are $8,400,000. What is the upper end of the usual materiality range based on total assets? Give your answer to the nearest $.",
      answer: { value: 168000, dp: 0, unit: "$" },
      steps: ["The usual range is 1% to 2% of total assets.", "Upper end = 2% x $8,400,000 = $168,000."],
      why: "The total assets range runs from 1% to 2%, so the upper end is 2%.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-10", o: "b3d", type: "mc", marks: 2, diff: 2,
      stem: "Materiality for Ostrava Co is $160,000. The team finds three uncorrected misstatements of $40,000, $65,000 and $70,000, all overstating profit. What is the correct conclusion?",
      options: [
        "They are material in aggregate, as together they total $175,000",
        "None is material, as each is below $160,000",
        "They are material only if one exceeds performance materiality",
        "They are not material, as they partly offset one another"
      ],
      answer: 0,
      wrong: { 1: "Misstatements are judged together as well as one by one.", 2: "Performance materiality guides the work; uncorrected misstatements are judged against materiality.", 3: "All three overstate profit, so they add up rather than offset." },
      why: "$40,000 + $65,000 + $70,000 = $175,000, above materiality of $160,000. ISA 450 requires uncorrected misstatements to be judged in aggregate.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-11", o: "b3d", type: "match", marks: 2, diff: 2,
      stem: "Materiality for Bramwick Co is $300,000. Is each of these uncorrected items material on its own?",
      rows: [
        "An overstatement of inventory of $420,000",
        "An error of $12,000 in one supplier's balance",
        "A loan of $9,000 to a director, left out of the notes although the law requires its disclosure",
        "A sales cut-off error of $180,000"
      ],
      cols: ["Material", "Not material"],
      answer: [0, 1, 0, 1],
      why: "$420,000 exceeds materiality. $12,000 and $180,000 are below it on their own, though they are still added to other misstatements. A loan to a director is material by nature, whatever its size.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-12", o: "b3d", type: "num", marks: 2, diff: 1,
      stem: "Kilnmere Co's revenue is $46,200,000. What is the lower end of the usual materiality range based on revenue? Give your answer to the nearest $.",
      answer: { value: 231000, dp: 0, unit: "$" },
      steps: ["The usual range is 0.5% to 1% of revenue.", "Lower end = 0.5% x $46,200,000 = $231,000."],
      why: "The revenue range is 0.5% to 1%, so the lower end is 0.5%.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-13", o: "b3d", type: "mc", marks: 2, diff: 2,
      stem: "Profit before tax at Yarrowby Co is $2.0m, and materiality is set at 8% of it. The team finds a misstatement of $230,000 that overstates profit. Which conclusion is correct?",
      options: [
        "Not material, as it is under 2% of total assets",
        "Material only if management refuses to correct it",
        "Not material, as performance materiality is set higher",
        "Material, as it exceeds materiality of $160,000"
      ],
      answer: 3,
      wrong: { 0: "Once materiality is set on profit before tax, a different benchmark is not used to excuse an item.", 1: "Whether an item is material does not depend on management's reaction; correction only removes the misstatement.", 2: "Performance materiality is set below materiality, never above it." },
      why: "Materiality = 8% x $2.0m = $160,000. A misstatement of $230,000 (11.5% of profit before tax) exceeds it, so it is material.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-14", o: "b3d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following make profit before tax an unsuitable benchmark for materiality?",
      options: [
        "Profit is close to break-even this year",
        "Users mainly judge the company on its profit",
        "The company is listed on a stock exchange",
        "Profit swings widely from one year to the next",
        "Revenue has grown steadily for five years"
      ],
      answer: [0, 3],
      wrong: { 1: "If users focus on profit, that supports profit before tax as the benchmark.", 2: "A listing may call for a lower percentage, not a different benchmark.", 4: "Steady revenue says nothing against using profit." },
      why: "A benchmark should be stable and relevant to users. A profit near nil, or one that swings widely, gives an unreliable materiality, so revenue or total assets would be used instead.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3d-15", o: "b3d", type: "num", marks: 2, diff: 2,
      stem: "Saltmere Co's revenue is $18,000,000. The auditor sets materiality at 1% of revenue and performance materiality at 60% of materiality. What is performance materiality? Give your answer to the nearest $.",
      answer: { value: 108000, dp: 0, unit: "$" },
      steps: ["Materiality = 1% x $18,000,000 = $180,000.", "Performance materiality = 60% x $180,000 = $108,000."],
      why: "Performance materiality is worked out from overall materiality, which is first set from the benchmark.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3a-16",
      o: "b3a",
      type: "mc",
      marks: 2,
      diff: 2,
      stem: "Harlow & Pike plans to use the work of Fenmoor Co's internal audit team, which test-counted inventory at four of Fenmoor's branches, to reduce its own inventory testing. Which component of audit risk does this plan mainly affect?",
      options: ["Inherent risk", "Control risk", "Detection risk", "Engagement risk"],
      answer: 2,
      wrong: {
        0: "Inherent risk is how open a balance is to misstatement before controls; it does not change with the auditor's plans.",
        1: "Control risk concerns the entity's own controls; the plan concerns the evidence the auditor relies on.",
        3: "Engagement risk is the risk to the audit firm of loss or harm to its reputation from the client, not a component of audit risk."
      },
      why: "Relying on another party's work instead of the auditor's own procedures raises the risk that a material misstatement is not found: a detection risk, met by evaluating and reperforming some of the work.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-b3-01", area: "b", o: ["b3a", "b3b", "b3c", "b3d"],
      scenario: "Orrindale Co makes office furniture and has been an audit client of Tensley & Marr for five years. Draft figures for the year ended 31 December 20X6 show revenue of $32m, profit before tax of $2.8m and total assets of $21m. In July the company moved to a new accounting system, and balances were transferred from the old one. Inventory is held at three warehouses, which will all be counted on 31 December. The managing director's bonus is 5% of profit before tax. A customer is suing Orrindale for $450,000 over faulty chairs, and the directors believe the claim will fail. Orrindale's new bank loan has a covenant requiring profit before tax of at least $2.5m.",
      items: [
        {
          id: "mtq-b3-01-1", type: "num", marks: 2, diff: 1,
          stem: "What is the lower end of the usual materiality range based on Orrindale's revenue? Give your answer to the nearest $.",
          answer: { value: 160000, dp: 0, unit: "$" },
          steps: ["The usual revenue range is 0.5% to 1%.", "Lower end = 0.5% x $32,000,000 = $160,000."],
          why: "Revenue materiality is usually 0.5% to 1% of revenue.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b3-01-2", type: "mc", marks: 2, diff: 2,
          stem: "Which audit risk arises from the new accounting system?",
          options: [
            "Revenue may be understated, as the new system records sales more slowly than the old one",
            "Balances may be misstated if data was lost or changed when moved from the old system",
            "Inventory may not exist, as it is held at three separate warehouses this year",
            "The bonus may be overstated, as the system calculates it"
          ],
          answer: 1,
          wrong: { 0: "Nothing suggests the system records sales more slowly.", 2: "That risk comes from the warehouses, not the system.", 3: "Nothing links the system to the bonus calculation." },
          why: "A changeover mid-year risks errors in the transfer of balances and in the new system's controls, so the auditor tests the transfer and the controls in both periods.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b3-01-3", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO procedures best respond to the risk created by the managing director's bonus and the loan covenant?",
          options: [
            "Test sales either side of the year end to despatch notes",
            "Review the year-end journals for unusual entries that increase profit",
            "Confirm the outstanding loan balance directly with the bank",
            "Recalculate the managing director's bonus at 5% of draft profit",
            "Trace a sample of purchase invoices to goods received notes"
          ],
          answer: [0, 1],
          wrong: { 2: "A bank confirmation supports the loan balance, but not whether profit, which the covenant tests, is overstated.", 3: "Recalculating the bonus checks its arithmetic, not whether the profit it is based on is overstated.", 4: "Tracing recorded invoices tests whether expenses are overstated; the pressure is to understate them." },
          why: "Both the bonus and the covenant give management a reason to overstate profit. Cut-off testing and a review of journals and estimates near the year end target the ways it could be done.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b3-01-4", type: "mc", marks: 2, diff: 2,
          stem: "The auditor sets materiality at $210,000. How should the $450,000 legal claim be treated in the planning?",
          options: [
            "As an audit risk: a provision or disclosure may be missing",
            "As immaterial, as the directors believe the customer's claim will fail in court",
            "As a business risk only, with no audit work needed",
            "As a matter for next year's audit, when the court has decided the case"
          ],
          answer: 0,
          wrong: { 1: "The claim is more than twice materiality; the directors' view must be tested, not accepted.", 2: "A missing provision or contingent liability disclosure would misstate the statements.", 3: "IAS 37 requires the position at the year end to be reflected now." },
          why: "The claim exceeds materiality. Under IAS 37 it needs a provision if an outflow is probable, or disclosure if possible, so the auditor seeks evidence such as the lawyers' view.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b3-01-5", type: "match", marks: 2, diff: 2,
          stem: "Classify each fact about Orrindale as mainly raising inherent risk or control risk.",
          rows: [
            "The pressure of the bonus on profit",
            "Weak controls over the new system during the changeover",
            "The judgement needed over the legal claim",
            "Warehouse staff count goods they also record"
          ],
          cols: ["Inherent risk", "Control risk"],
          answer: [0, 1, 0, 1],
          why: "Pressure from a bonus and the judgement in an estimate make items open to misstatement before controls: inherent risk. Weak system controls and a lack of segregation are control risks.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-b3-02",
      area: "b",
      o: ["b3a", "b3b", "b3d", "b4c"],
      scenario: "Fernhallow Co makes kitchen appliances and sells them on credit to retailers. You are planning the audit for the year ended 31 March 20X7 at Quill & Hatton. An extract from the draft financial statements is below; all revenue is on credit.\n\nFrom your planning meeting with the finance director, you have noted the following.\n\n(1) Inventory is valued at standard cost. The standards were last updated eighteen months ago, and since then the prices of the steel and electronic parts Fernhallow buys have risen sharply. No adjustment is made to inventory for cost variances.\n\n(2) In January 20X7, to win new orders, Fernhallow extended its credit terms for all customers from 30 days to 60 days.\n\n(3) A new bonus scheme for the sales director and the managing director pays 1% of revenue above $45m.\n\n(4) Inventory is held at five warehouses. Quill & Hatton will attend the year-end counts at three of them and plans to use the test counts made by Fernhallow's internal audit team at the other two.\n\nThe audit manager wants materiality set at 5% of profit before tax, and has asked you to compare the receivables collection period with last year as part of the planning analytical procedures.",
      table: {
        caption: "Fernhallow Co: draft extract ($'000)",
        head: ["", "20X7 (draft)", "20X6 (actual)"],
        rows: [
          ["Revenue", "48,600", "45,200"],
          ["Profit before tax", "3,240", "3,900"],
          ["Inventory", "6,850", "4,120"],
          ["Trade receivables", "7,990", "6,190"],
          ["Total assets", "29,500", "26,800"]
        ]
      },
      items: [
        {
          id: "mtq-b3-02-1",
          type: "num",
          marks: 2,
          diff: 1,
          stem: "What is materiality for Fernhallow's financial statements as a whole, using the audit manager's benchmark? Give your answer in $'000 to the nearest $'000.",
          answer: { value: 162, dp: 0, unit: "$'000" },
          steps: [
            "Benchmark: 5% of this year's draft profit before tax.",
            "5% x $3,240,000 = $162,000, so 162 ($'000).",
            "Check: $162,000 ÷ $3,240,000 = 0.05. Using last year's profit ($3,900,000) would wrongly give 195."
          ],
          why: "Materiality is set on the current year's figures: 5% of draft profit before tax of $3,240,000 is $162,000.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b3-02-2",
          type: "num",
          marks: 2,
          diff: 2,
          stem: "What is Fernhallow's receivables collection period for 20X7? Use a 365-day year and give your answer to the nearest day.",
          answer: { value: 60, dp: 0, unit: "days" },
          steps: [
            "Receivables collection period = trade receivables ÷ credit revenue x 365.",
            "7,990 ÷ 48,600 = 0.16440; 0.16440 x 365 = 60.0, so 60 days.",
            "For comparison, 20X6: 6,190 ÷ 45,200 x 365 = 50.0 days."
          ],
          why: "The period has risen from 50 to 60 days, in line with longer credit terms, and raises a risk that some receivables will not be recovered.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b3-02-3",
          type: "mr",
          marks: 2,
          diff: 2,
          stem: "Which TWO of the following are properly described audit risks arising from facts (2) and (3)?",
          options: [
            "Assets may be over or under stated because credit terms have changed",
            "Trade receivables may be overstated, as longer terms make it more likely that some debts are never paid",
            "The bonus may cause cash flow problems and make Fernhallow less profitable",
            "Revenue may be overstated, as the directors' bonus rises with revenue, so sales may be recorded early"
          ],
          answer: [1, 3],
          wrong: { "0": "This names neither the line ('assets', not receivables) nor the direction; the risk is that receivables are overstated.", "2": "This is a business risk to cash and profit, not a way the financial statements could be misstated." },
          why: "Each risk names the fact, the exact line and the direction: receivables overstated (valuation, as more debts may go bad) and revenue overstated (occurrence and cut-off, as the bonus rewards revenue).",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b3-02-4",
          type: "mc",
          marks: 2,
          diff: 3,
          stem: "Which of the following describes the audit risk arising from fact (1)?",
          options: [
            "Inventory is fairly stated, as IAS 2 allows standard cost in all cases",
            "Inventory may be understated, as the old standards are below actual cost",
            "Inventory may be overstated, as standard cost is always above net realisable value",
            "Cost of sales may be understated, as the standards are above actual cost"
          ],
          answer: 1,
          wrong: {
            0: "IAS 2 allows standard cost only if it approximates actual cost and the standards are reviewed regularly.",
            2: "Nothing suggests selling prices have fallen below cost; the facts point to costs rising above the standards.",
            3: "Costs have risen since the standards were set, so the standards are below actual cost, not above it."
          },
          why: "Standard cost may be used only when it approximates actual cost. Out-of-date standards set before costs rose, with no variance adjustment, value inventory below actual cost, so it may be understated.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b3-02-5",
          type: "mc",
          marks: 2,
          diff: 2,
          stem: "Which of the following correctly identifies the audit risk in fact (4) and gives a suitable response?",
          options: [
            "Detection risk; assess its competence and objectivity and reperform some counts",
            "Control risk; ask internal audit to count at all five warehouses this year",
            "Inherent risk; apply greater professional scepticism to the inventory figure",
            "Detection risk; accept the counts, as internal audit reports to the audit committee"
          ],
          answer: 0,
          wrong: {
            1: "The risk lies in the auditor relying on others' work, a detection risk; more internal audit counting does not test that work.",
            2: "More scepticism on its own is not a response; a specific procedure is needed.",
            3: "Reporting lines help objectivity, but the auditor must still evaluate the work and reperform some of it before using it."
          },
          why: "Using internal audit's counts instead of attending raises the risk that the auditor misses a misstatement (detection risk). ISA 610 requires the auditor to evaluate the function and perform procedures on the work used.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: [
    {
      id: "cr-b3-01", area: "b", o: ["b3b", "b3d", "d2a", "d6b"],
      scenario: "Kestrelmoor Co makes bicycles and electric bicycles. It sells mainly to retail chains and, since January 20X6, also direct to the public through its own website. Your firm, Halvane & Crisp, has audited Kestrelmoor for three years, and you are planning the audit for the year ending 31 March 20X6. At a planning meeting in March the finance director gave you the following information.\n\nIn the year Kestrelmoor installed a new automated assembly line, recorded in property, plant and equipment at $3.2m. The cost includes $0.4m of salaries of Kestrelmoor's own engineers who installed the line and $0.25m for a three-year maintenance contract with the line's supplier.\n\nKestrelmoor keeps perpetual inventory records and will not hold a full count at the year end. Warehouse staff count lines on a rolling basis through the year, but the finance director admits that some lines in the overflow warehouse have not been counted since last summer. Sales of ordinary bicycles have slowed as customers turn to electric ones.\n\nIn October 20X5 Kestrelmoor launched its first electric bicycle, sold with a three-year warranty on the battery. The directors plan a warranty provision of $180,000 based on the battery supplier's estimate of failure rates, as the company has no claims history of its own.\n\nGrenmore Stores, a retail chain that owes Kestrelmoor $1.1m, has been paying more slowly: at the end of February $0.7m of its balance was more than 90 days overdue. The directors do not intend to make any allowance, as Grenmore has been a customer for ten years.\n\nOnline customers may return a bicycle within 60 days of delivery for a full refund. Online sales are recorded as revenue when the customer pays for the order, which is usually a week before delivery.\n\nOn 1 April 20X5 Kestrelmoor took out a $5m bank loan, repayable in five equal annual instalments starting on 1 April 20X6. The whole loan is shown as non-current in the management accounts.\n\nThe board has approved a bonus for the directors if revenue for the year exceeds $48m.\n\nBattery packs are bought from an overseas supplier, invoiced in the supplier's own currency on 60 days' credit.\n\nKestrelmoor set up an internal audit department of two staff in June 20X5. It reports to the finance director and has so far reviewed the controls over purchases and payroll. The audit manager would like to use its work on purchases to reduce the audit team's own testing.",
      table: {
        caption: "Kestrelmoor Co: figures for the year ending 31 March ($'000)",
        head: ["Item", "20X6 (forecast)", "20X5 (actual)"],
        rows: [
          ["Revenue", "48,600", "41,200"],
          ["Profit before tax", "3,900", "3,400"],
          ["Total assets", "36,800", "30,500"],
          ["Inventory", "7,900", "6,100"],
          ["Trade receivables", "9,400", "6,800"],
          ["Warranty provision", "180", "–"],
          ["Bank loan", "5,000", "–"]
        ]
      },
      items: [
        {
          id: "cr-b3-01-1", type: "fill", marks: 2, diff: 1, unit: "$'000",
          stem: "Using the 20X6 forecast figures, calculate the range of materiality for Kestrelmoor Co based on profit before tax and on revenue. Give each figure to the nearest $'000.",
          lines: [
            { t: "Profit before tax: lower end (5%)", gap: { value: 195, dp: 0 } },
            { t: "Profit before tax: upper end (10%)", gap: { value: 390, dp: 0 } },
            { t: "Revenue: lower end (0.5%)", gap: { value: 243, dp: 0 } },
            { t: "Revenue: upper end (1%)", gap: { value: 486, dp: 0 } }
          ],
          steps: [
            "5% x 3,900 = 195; 10% x 3,900 = 390.",
            "0.5% x 48,600 = 243; 1% x 48,600 = 486."
          ],
          why: "The usual starting points are 5-10% of profit before tax and 0.5-1% of revenue; judgement then picks a figure within or between the ranges.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-b3-01-2", type: "write", marks: 16, diff: 2,
          stem: "Describe EIGHT audit risks, and explain the auditor's response to each risk, in planning the audit of Kestrelmoor Co. Do not include the use of internal audit's work, which a later task covers.",
          guide: [
            { p: "Assembly line: the $0.25m maintenance contract is a service for future years, not part of the asset's cost, and the $0.4m of engineers' salaries may be capitalised only if directly attributable to installing the line: property, plant and equipment may be overstated and expenses understated.", m: 1 },
            { p: "Response: obtain a breakdown of the $3.2m, agree costs to invoices and payroll records, check timesheets for the engineers' time on installation, check that the maintenance contract is expensed or prepaid over its three years, and that depreciation starts when the line is available for use.", m: 1 },
            { p: "Inventory: no year-end count and some lines not counted since last summer, so the perpetual records may be wrong: inventory may be over- or understated (existence, completeness).", m: 1 },
            { p: "Response: review the results of the rolling counts and the adjustments made, attend a rolling count to observe it, and ask for the overflow warehouse to be counted at or near the year end, with the team attending.", m: 1 },
            { p: "Slow sales of ordinary bicycles, with inventory up 30% against revenue up 18%: some ordinary bicycles may be worth less than cost, so inventory may be overstated (valuation at the lower of cost and net realisable value).", m: 1 },
            { p: "Response: review an aged inventory report for slow-moving lines, and compare cost with selling prices after the year end for a sample of ordinary bicycles; discuss any write-down needed with management.", m: 1 },
            { p: "Warranty provision: a new product with no claims history, based on the supplier's figures, so the estimate is uncertain and open to bias: the provision may be under- or overstated.", m: 1 },
            { p: "Response: discuss the basis of the estimate, assess the supplier's data, compare it with actual claims since October and after the year end, and recalculate the provision.", m: 1 },
            { p: "Grenmore: $0.7m more than 90 days overdue and no allowance planned; the amount is above materiality, so receivables may be overstated (valuation).", m: 1 },
            { p: "Response: review cash received from Grenmore after the year end, its correspondence and any credit reports, discuss recoverability with the credit controller, and consider whether an allowance is needed.", m: 1 },
            { p: "Online sales: revenue is recorded on payment, before delivery, and refunds are allowed for 60 days: under IFRS 15 revenue may be recognised too early and without allowing for expected returns, so revenue may be overstated (cut-off, occurrence).", m: 1 },
            { p: "Response: review the revenue policy against IFRS 15, test online orders paid before the year end to delivery dates, and assess the refund liability using returns after the year end.", m: 1 },
            { p: "Bank loan: the first $1m instalment is due on 1 April 20X6, within 12 months, yet the whole loan is shown as non-current: liabilities may be misclassified.", m: 1 },
            { p: "Response: agree the terms to the loan agreement and a bank confirmation, check the $1m is shown as current, and recalculate the interest charge and any accrual.", m: 1 },
            { p: "Directors' bonus if revenue exceeds $48m, with forecast revenue of $48.6m just above it: an incentive to overstate revenue, for example by recording sales early.", m: 1 },
            { p: "Response: extend sales cut-off testing either side of the year end, review credit notes issued after the year end, and keep professional scepticism over revenue.", m: 1 },
            { p: "Battery packs bought in a foreign currency: purchases should be recorded at the rate on the transaction date and unpaid payables retranslated at the closing rate under IAS 21, so payables may be misstated.", m: 1 },
            { p: "Response: agree the rates used for a sample of purchases to an independent source, and retranslate year-end foreign currency payables at the closing rate, checking the differences go to profit or loss.", m: 1 },
            { p: "Receivables days rose from about 60 to 71 days (receivables up 38% against revenue up 18%): receivables may contain balances that will not be recovered, beyond Grenmore.", m: 1 },
            { p: "Response: review the aged receivables listing for other old balances, test after-date cash on a sample of balances and assess the overall allowance for receivables.", m: 1 }
          ],
          model: "1. Assembly line. The $3.2m capitalised includes $0.25m for a three-year maintenance contract. Maintenance is a service for future periods, not a cost of bringing the asset into use, so IAS 16 does not allow it to be capitalised. The $0.4m of engineers' salaries can be capitalised only to the extent that it is directly attributable to installing the line. Property, plant and equipment may therefore be overstated and expenses understated. Response: obtain a breakdown of the $3.2m and agree it to invoices and payroll records; inspect engineers' timesheets to confirm the time capitalised relates to the installation; and check that the maintenance contract is treated as a prepayment and expensed over three years.\n\n2. Inventory counting. There will be no full count at the year end and some lines have not been counted since last summer, so errors in the perpetual records may go undetected. Inventory could be over- or understated. Response: review the results of the rolling counts during the year and the adjustments made to the records; attend at least one rolling count to observe the procedures; and ask management to count the overflow warehouse at or near the year end, with the audit team attending and performing test counts.\n\n3. Inventory valuation. Sales of ordinary bicycles have slowed, and inventory has risen by about 30% while revenue rose by 18%. Some ordinary bicycles may now be worth less than cost, so inventory may be overstated. Response: review an aged inventory report for slow-moving lines, compare cost with selling prices achieved after the year end for a sample of ordinary bicycles, and discuss with management whether a write-down is needed.\n\n4. Warranty provision. The electric bicycle is new and Kestrelmoor has no claims history, so the $180,000 provision depends on the supplier's estimates. The estimate is uncertain and could be under- or overstated. Response: discuss the basis of the estimate with the directors, consider how reliable the supplier's failure data is, compare the provision with the claims received since October and after the year end, and recalculate it.\n\n5. Grenmore Stores. $0.7m of Grenmore's balance is over 90 days overdue, which is above materiality, and the directors plan no allowance. Receivables may be overstated. Response: review cash received from Grenmore after the year end, its correspondence with Kestrelmoor and any credit agency reports, and discuss recoverability with the credit controller; if recovery is doubtful, ask for an allowance.\n\n6. Online sales. Revenue is recorded when customers pay, about a week before delivery, but under IFRS 15 revenue is recognised when control passes, normally on delivery. Customers can also return bicycles for 60 days, so a refund liability is needed for expected returns. Revenue may be overstated. Response: review the policy against IFRS 15, test a sample of online orders paid shortly before the year end to delivery records to check they are in the right period, and use returns received after the year end to assess the refund liability.\n\n7. Bank loan. The first instalment of $1m is due on 1 April 20X6, within twelve months of the year end, but the whole loan is shown as non-current. Current liabilities would be understated. Response: agree the loan terms to the agreement and to a bank confirmation, check that $1m is shown as current and $4m as non-current, and recalculate the interest charged for the year.\n\n8. Directors' bonus. The directors earn a bonus if revenue exceeds $48m, and forecast revenue is only $0.6m above that, so they have an incentive to overstate revenue, for example by recording April sales in March. Response: extend cut-off testing of despatches and invoices either side of the year end, review credit notes issued after the year end, and approach revenue with professional scepticism.\n\n9. Foreign currency purchases. Under IAS 21, purchases from the overseas supplier should be recorded at the rate on the date of each transaction, and unpaid balances retranslated at the closing rate. Payables and cost of sales may be misstated. Response: agree the rates used for a sample of purchases to an independent source and retranslate the year-end payables to the supplier at the closing rate, checking that the differences are taken to profit or loss.\n\n10. Receivables generally. Receivables days have risen from about 60 to 71 days, so other balances besides Grenmore's may not be recovered. Response: review the aged listing for other overdue balances and test after-date cash for a sample of customers.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-b3-01-3", type: "write", marks: 8, diff: 2,
          stem: "Describe substantive procedures the auditor should perform to obtain sufficient and appropriate audit evidence over Kestrelmoor Co's trade receivables.",
          guide: [
            { p: "Obtain the aged receivables listing at 31 March, cast it and agree its total to the general ledger and the financial statements.", m: 1 },
            { p: "With the client's permission, send positive confirmation requests to a sample of customers, chosen from the listing and including Grenmore Stores.", m: 1 },
            { p: "Investigate differences in replies, such as cash or goods in transit or disputed amounts; for non-replies, perform alternative procedures such as checking after-date cash or invoices and despatch notes.", m: 1 },
            { p: "For a sample of year-end balances, agree cash received after the year end to the bank statements and remittances.", m: 1 },
            { p: "Review the aged listing for balances that are old or overdue and discuss their recoverability with the credit controller.", m: 1 },
            { p: "For Grenmore, review correspondence, payments since the year end and credit agency reports, and judge whether an allowance is needed.", m: 1 },
            { p: "Review credit notes issued after the year end for sales that should be reversed, or returns that relate to the year.", m: 1 },
            { p: "Test sales cut-off: select despatch notes either side of the year end and check the invoices are recorded in the right period.", m: 1 },
            { p: "Review the listing for credit balances and, if material, reclassify them as payables.", m: 1 },
            { p: "Recalculate any allowance for receivables and compare it with past write-offs to judge whether it is reasonable.", m: 1 },
            { p: "Check that receivables are shown as current assets and that the disclosures required by the financial reporting framework are complete.", m: 1 },
            { p: "Analytical review: compare receivables days (about 71 against 60 last year) and the aged profile with the prior year, and investigate the rise in receivables of 38% against revenue up 18%.", m: 1 }
          ],
          model: "Obtain the aged trade receivables listing at 31 March 20X6, cast it, and agree its total to the general ledger and to the draft financial statements.\n\nWith the directors' permission, send positive confirmation requests to a sample of customers selected from the listing, including Grenmore Stores because of its size and age. Where a customer replies with a different balance, investigate the reconciling items, such as cash or goods in transit or amounts in dispute. Where no reply is received, perform alternative procedures: agree the balance to cash received after the year end or to the invoices and despatch notes behind it.\n\nFor a further sample of balances, trace cash received after the year end to the bank statements and remittance advices, as this gives evidence that the debts existed and are recoverable.\n\nReview the aged listing for old and overdue balances and discuss their recoverability with the credit controller. For Grenmore in particular, review its correspondence with Kestrelmoor, the payments it has made since the year end and any credit agency reports, and consider whether an allowance is needed against the $0.7m overdue.\n\nReview credit notes raised after the year end to find any sales recorded in the year that should be reversed, such as goods returned by customers.\n\nTest cut-off by selecting despatch notes from the last few days before and the first few days after the year end and checking that the related invoices are recorded in the correct period.\n\nReview the listing for credit balances and, where material, ask for them to be reclassified as payables. Finally, recalculate any allowance for receivables, compare it with past write-offs, and check that receivables are properly presented and disclosed.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-b3-01-4", type: "write", marks: 4, diff: 2,
          stem: "Explain the factors the auditor should consider before using the work of Kestrelmoor Co's internal audit department on purchases.",
          guide: [
            { p: "Objectivity: the department reports to the finance director, who runs the accounting systems it reviews and stands to earn the bonus, so its objectivity is threatened; reporting to the board or an audit committee would be better.", m: 1 },
            { p: "Competence: with only two staff and set up in June 20X5, the auditor should consider their qualifications, training and experience in audit work.", m: 1 },
            { p: "Whether the department follows a systematic and disciplined approach: planning, documenting and reviewing its work, as a new department may not yet do so.", m: 1 },
            { p: "Relevance and timing: whether its work on purchases covers the risks and assertions the auditor needs, and the whole year, as April to June 20X5 came before the department existed.", m: 1 },
            { p: "The risk and judgement involved: the higher the assessed risk over purchases and the more judgement the work needs, the less the auditor can use internal audit's work.", m: 1 },
            { p: "The auditor must evaluate the work it plans to use, including re-performing some of it, and check the conclusions are supported by the work done.", m: 1 },
            { p: "The external auditor keeps sole responsibility for the opinion and makes all significant judgements itself, so internal audit's work can reduce, not replace, its own testing.", m: 1 }
          ],
          model: "Under ISA 610 the auditor must first judge whether the internal audit function can be relied on. Its objectivity is doubtful: it reports to the finance director, who is responsible for the purchases system it reviewed and who would benefit from the directors' bonus. Reliance is easier to justify where internal audit reports to the board or an audit committee. The auditor must also consider the competence of its two staff, such as their qualifications and audit experience, and whether a department set up only in June 20X5 already applies a systematic and disciplined approach, with planned, documented and reviewed work.\n\nThe auditor must then consider whether the work on purchases is relevant to its own risk assessment and covers the whole year; April to June 20X5 was before the department existed. The higher the risk over purchases, and the more judgement the work needs, the less of it the auditor can use. Before using the work, the auditor must evaluate it and re-perform some of it to check that the conclusions are supported. The external auditor keeps sole responsibility for the opinion, so the work can reduce its own testing but not replace its judgement.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "cr-b3-02", area: "b", o: ["b3b", "b3d", "d2a", "d6b"],
      scenario: "Larkspire Co is a wholesaler of chilled and frozen food, supplying restaurants, hotels and schools from five depots. Your firm, Pellow & Strand, was appointed auditor in May 20X6, after Larkspire's previous auditor resigned, and you are planning the audit for the year ending 30 June 20X6. The following information comes from a meeting with the directors in early June.\n\nLarkspire will count its inventory at all five depots on 30 June 20X6. Most of its food carries a use-by date and must be sold within a few weeks. Some frozen goods are kept at a cold store run by Orvell Logistics, an independent company.\n\nIn April a freezer at the eastern depot broke down, and frozen food costing $600,000 had to be thrown away. Larkspire has claimed $600,000 from its insurer and has recorded a receivable for that amount; the insurer has not yet said whether it will pay.\n\nLarkspire gives its largest customers a rebate of up to 3% of their purchases if they buy more than a set amount in the calendar year. The rebates are paid each January, and Larkspire records them only when it pays them.\n\nIn July 20X5 Larkspire replaced its own delivery vans with 40 vans leased for four years. The management accounts show right-of-use assets and lease liabilities of about $3.3m.\n\nIn April 20X6 the board decided to close the northern depot in September 20X6, and in May it told the staff, who will be made redundant, and the depot's customers. No provision for the closure has been made, as the directors say that the costs will fall in the next year.\n\nThe directors have asked Brightledge Valuers to revalue Larkspire's freehold depots at 30 June 20X6, and expect values to rise by about $2.4m. Brightledge has valued the properties before; the partner in charge is the brother of Larkspire's finance director.\n\nThe chief accountant left in March 20X6 and the post is still vacant; since then the purchase ledger clerk has prepared the monthly accounts.\n\nLarkspire's overdraft has grown during the year, and the bank will review the facility in October 20X6.",
      table: {
        caption: "Larkspire Co: figures for the year ending 30 June ($'000)",
        head: ["Item", "20X6 (forecast)", "20X5 (actual)"],
        rows: [
          ["Revenue", "62,500", "58,900"],
          ["Profit before tax", "2,150", "2,600"],
          ["Total assets", "28,400", "21,700"],
          ["Inventory", "4,820", "3,950"],
          ["Insurance receivable", "600", "–"],
          ["Lease liabilities", "3,300", "–"],
          ["Bank overdraft", "1,750", "420"]
        ]
      },
      items: [
        {
          id: "cr-b3-02-1", type: "fill", marks: 3, diff: 1, unit: "$'000",
          stem: "Using the 20X6 forecast figures, calculate the range of materiality for Larkspire Co based on profit before tax and on total assets, and say whether the insurance receivable is above the upper end of both ranges.",
          lines: [
            { t: "Profit before tax: lower end (5%, one decimal place)", gap: { value: 107.5, dp: 1 } },
            { t: "Profit before tax: upper end (10%)", gap: { value: 215, dp: 0 } },
            { t: "Total assets: lower end (1%)", gap: { value: 284, dp: 0 } },
            { t: "Total assets: upper end (2%)", gap: { value: 568, dp: 0 } },
            { t: "Is the $600,000 receivable above the upper end of both ranges?", gap: { choose: ["Yes", "No"], answer: 0 } }
          ],
          steps: [
            "5% x 2,150 = 107.5; 10% x 2,150 = 215.",
            "1% x 28,400 = 284; 2% x 28,400 = 568.",
            "600 is above both 215 and 568, so the receivable is material on either basis."
          ],
          why: "Profit before tax uses 5-10% and total assets 1-2%. A single item above the upper end of every range is material by size whichever benchmark is chosen.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-b3-02-2", type: "write", marks: 14, diff: 2,
          stem: "Describe SEVEN audit risks, and explain the auditor's response to each risk, in planning the audit of Larkspire Co.",
          guide: [
            { p: "New client: the firm has no past knowledge of Larkspire and has not audited the opening balances, so opening balances may be misstated and detection risk is higher.", m: 1 },
            { p: "Response: review the previous auditor's working papers if allowed, perform extra procedures on opening balances, and plan more time to understand the business.", m: 1 },
            { p: "Perishable food with use-by dates: some inventory may be out of date or sell below cost, so inventory may be overstated (valuation).", m: 1 },
            { p: "Response: attend the count and note short-dated or out-of-date goods, review a use-by report, and compare cost with selling prices after the year end.", m: 1 },
            { p: "Goods at Orvell's cold store are not counted by Larkspire, so inventory there may not exist or not belong to Larkspire (existence, rights).", m: 1 },
            { p: "Response: obtain a direct confirmation of the goods held from Orvell Logistics, and consider attending a count there if the amount is material.", m: 1 },
            { p: "Insurance receivable: the insurer has not agreed the claim, so it is at most a contingent asset; IAS 37 allows recognition only when recovery is virtually certain, so receivables and profit may be overstated.", m: 1 },
            { p: "Response: review the policy terms and correspondence with the insurer, and any reply after the year end; if recovery is not virtually certain, ask for the receivable to be removed, with disclosure if it is probable; check the lost inventory is written off.", m: 1 },
            { p: "Rebates: recorded only when paid in January, yet half the calendar year's purchases have been made by 30 June; under IFRS 15 expected rebates reduce revenue, so revenue is overstated and liabilities understated.", m: 1 },
            { p: "Response: obtain the rebate agreements and customers' purchases to 30 June, estimate which customers will reach the thresholds, and recalculate the accrual needed.", m: 1 },
            { p: "Leases: the first year of applying IFRS 16 to the vans; the right-of-use assets and lease liabilities may be wrongly measured, depreciated or split between current and non-current.", m: 1 },
            { p: "Response: obtain the lease agreements, recalculate the present value of payments and the depreciation over four years, and check the current and non-current split of the liability.", m: 1 },
            { p: "Depot closure: the decision and its announcement to staff and customers before the year end create a constructive obligation, so IAS 37 requires a provision for direct costs such as redundancy: provisions may be understated; the depot's assets may also be impaired.", m: 1 },
            { p: "Response: review the board minutes and the announcement, obtain the cost estimates, recalculate the provision, and consider an impairment review of the depot's assets.", m: 1 },
            { p: "Revaluation: the valuer's partner is the finance director's brother, so the valuation may lack objectivity and property may be overstated; the surplus must also go to other comprehensive income and depreciation be based on the new values.", m: 1 },
            { p: "Response: assess the valuer's objectivity and competence, consider using an auditor's expert, and check that the whole class is revalued and the entries follow IAS 16.", m: 1 },
            { p: "No chief accountant since March, with a clerk preparing the accounts: errors are more likely and controls weaker for the rest of the year (control risk).", m: 1 },
            { p: "Response: increase substantive testing of transactions from March to the year end, review journals and adjustments for errors, and use more experienced audit staff.", m: 1 },
            { p: "Going concern: falling profit, a growing overdraft and a facility review in October may cast doubt on going concern, and disclosures may be needed.", m: 1 },
            { p: "Response: review cash flow forecasts, discuss the bank's review with the directors, read correspondence with the bank, and check the adequacy of any going concern disclosure.", m: 1 }
          ],
          model: "1. New client. Pellow & Strand has not audited Larkspire before, so it has no past knowledge of the business and has not audited the opening balances. Opening balances could be misstated, carrying errors into this year, and detection risk is higher. Response: with permission, review the previous auditor's working papers; perform extra procedures on opening balances, such as checking that last year's inventory and payables were realised or settled; and allow more time to understand the business.\n\n2. Inventory valuation. Most food carries a use-by date, so some goods at the year end may be out of date or have to be sold cheaply. Inventory, which has risen by 22%, may be overstated if it is not written down to net realisable value. Response: at the count, record short-dated and out-of-date goods and check they are written down; review a use-by date report; and compare cost with selling prices after the year end for a sample of lines.\n\n3. Inventory at Orvell. Goods at the third-party cold store will not be counted by Larkspire's own staff, so they may not exist or may not belong to Larkspire. Response: obtain a direct confirmation from Orvell Logistics of the goods held for Larkspire at 30 June and, if the amount is material, consider attending a count there.\n\n4. Insurance receivable. The insurer has not agreed to pay, so the $600,000 is at most a contingent asset. IAS 37 allows it to be recognised only when recovery is virtually certain. Receivables and profit may be overstated by an amount well above materiality. Response: review the policy terms and correspondence with the insurer, including anything received after the year end. If recovery is not virtually certain, ask for the receivable to be removed and disclosed if recovery is probable. Also check the destroyed food has been written off.\n\n5. Customer rebates. Rebates are recorded only when paid in January, but by 30 June half of the calendar year's purchases have been made. Under IFRS 15 expected rebates reduce revenue, so revenue is overstated and a liability is missing. Response: obtain the rebate agreements and each customer's purchases to 30 June, estimate which customers will reach their thresholds, and recalculate the accrual required.\n\n6. Leases. This is the first year the vans are leased, and IFRS 16 requires a right-of-use asset and a lease liability at the present value of the payments. They may be wrongly measured or the liability not split correctly. Response: obtain the lease agreements, recalculate the present value, the interest and the depreciation over four years, and check the current and non-current split.\n\n7. Depot closure. The board decided on the closure and told staff and customers before the year end, which creates a constructive obligation. IAS 37 requires a provision for the direct costs, such as redundancy pay, even though they will be paid next year, so provisions may be understated. Response: review the board minutes and the announcement, obtain the cost estimates and recalculate the provision; also consider whether the depot's assets are impaired.\n\n8. Revaluation. The valuer's partner is the finance director's brother, so the valuation may not be objective and the depots may be overstated. Response: assess the valuer's objectivity and competence, and consider engaging an auditor's expert; check that the whole class of property is revalued, the surplus goes to other comprehensive income and next year's depreciation is based on the new values.\n\n9. Accounting staff. Since March the monthly accounts have been prepared by a purchase ledger clerk without a chief accountant to review them, so errors are more likely. Response: increase substantive testing of the period from March and review journals and year-end adjustments closely.\n\n10. Going concern. Profit is forecast to fall by 17%, the overdraft has grown fourfold and the bank will review the facility in October. Response: review cash flow forecasts and correspondence with the bank, and check any going concern disclosure.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-b3-02-3", type: "write", marks: 7, diff: 2,
          stem: "Describe substantive procedures the auditor should perform to obtain sufficient and appropriate audit evidence over the existence and valuation of Larkspire Co's inventory.",
          guide: [
            { p: "Review the count instructions before the count, attend the count at one or more depots, chosen for size and risk, and observe that the instructions are followed.", m: 1 },
            { p: "Perform test counts from the inventory records to the goods (existence) and from the goods to the records (completeness).", m: 1 },
            { p: "At the count, note goods that are damaged, short-dated or past their use-by date, and check that they are identified for write-down.", m: 1 },
            { p: "Record the last goods received and despatch notes at the count and check that receipts and despatches are in the right period (cut-off).", m: 1 },
            { p: "Obtain the final inventory listing, agree the test counts to it, cast it and agree the total to the general ledger.", m: 1 },
            { p: "Obtain a direct confirmation from Orvell Logistics of the quantities held for Larkspire at 30 June.", m: 1 },
            { p: "For a sample of lines, agree cost to recent purchase invoices.", m: 1 },
            { p: "For a sample of lines, especially short-dated ones, compare cost with selling prices after the year end to check net realisable value.", m: 1 },
            { p: "Check that the food destroyed in the freezer breakdown has been removed from inventory and written off.", m: 1 },
            { p: "Discuss with management any write-down for slow-moving or out-of-date lines, and recalculate it.", m: 1 },
            { p: "Analytical review: compare inventory days with last year and investigate why inventory rose by 22% while revenue rose by about 6%.", m: 1 }
          ],
          model: "Attend the inventory count at 30 June 20X6 at the depots holding the most inventory, or with the highest risk, and observe whether the count instructions are followed, for example that areas are counted twice and goods are not moved during the count. Perform test counts both from the inventory records to the goods, to test existence, and from the goods to the records, to test completeness. During the count, note any goods that are damaged, short-dated or past their use-by date and check that they are marked for write-down. Record the last goods received and despatch notes and use them later to check cut-off.\n\nAfter the count, obtain the final inventory listing, agree the test counts to it, cast it and agree the total to the general ledger. Obtain a direct confirmation from Orvell Logistics of the quantity of goods it held for Larkspire at 30 June.\n\nFor valuation, agree the cost of a sample of lines to recent purchase invoices, and compare cost with selling prices achieved after the year end, concentrating on short-dated goods, to check that inventory is held at the lower of cost and net realisable value. Discuss with management any write-down needed for out-of-date lines and recalculate it. Finally, check that the food destroyed in the April freezer breakdown has been removed from inventory and charged as an expense.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-b3-02-4", type: "write", marks: 6, diff: 2,
          stem: "Explain the matters the auditor should consider in deciding whether Brightledge Valuers' work can be used as audit evidence for the value of Larkspire Co's depots.",
          guide: [
            { p: "Competence: whether Brightledge and its partner hold a recognised professional qualification or membership of a valuation body.", m: 1 },
            { p: "Capabilities: whether it has experience valuing similar depots and commercial property in the same areas, and the resources to do the work.", m: 1 },
            { p: "Objectivity: the partner is the finance director's brother, a family relationship that creates self-interest and familiarity threats; the auditor should ask about any other interests and how they are managed.", m: 1 },
            { p: "If objectivity cannot be shown, the auditor should consider engaging its own expert to value the depots or review the valuation.", m: 1 },
            { p: "Understand the work: the terms of Brightledge's instructions from Larkspire, including any limits on its scope set by the directors.", m: 1 },
            { p: "Evaluate the methods and assumptions (for example rental yields and market evidence) for reasonableness and consistency with IFRS 13 fair value and with past valuations.", m: 1 },
            { p: "Check that the source data the valuer used, such as floor areas and leases, agrees to Larkspire's records.", m: 1 },
            { p: "Evaluate whether the findings, a rise of about $2.4m, are consistent with other evidence and the auditor's knowledge of local property prices, and that all depots are valued at 30 June.", m: 1 },
            { p: "Consider whether the value of the northern depot reflects its planned closure in September 20X6, and so whether it is impaired.", m: 1 }
          ],
          model: "Brightledge is management's expert, so ISA 500 requires the auditor to evaluate its competence, capabilities and objectivity, to understand its work and to judge whether that work is adequate evidence for the value of the depots.\n\nOn competence, the auditor should check that Brightledge and the partner in charge hold recognised qualifications and belong to a professional valuation body. On capabilities, it should consider whether the firm has experience of valuing depots and commercial property in the areas where Larkspire operates, and the resources to do the work properly.\n\nObjectivity is the main concern. The partner in charge is the finance director's brother, a close family link that creates self-interest and familiarity threats, and the directors want a higher value. The auditor should ask about any other interests and safeguards; if objectivity cannot be shown, it should engage its own expert to value the depots or review Brightledge's work.\n\nThe auditor should then read Brightledge's instructions to see whether the directors limited the scope of the work. It should evaluate the methods and assumptions used, such as rental yields and comparable sales, for consistency with IFRS 13 and with earlier valuations, and check that the data used, such as floor areas, agrees to Larkspire's records. Finally, it should consider whether a rise of about $2.4m fits its own knowledge of local property prices, and confirm that every depot is valued at 30 June 20X6, with the northern depot's value reflecting its planned closure.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "cr-b3-03",
      area: "b",
      o: ["b3a", "b3b", "b4c", "b5b", "b6c"],
      scenario: "Corriebrook Co makes bicycles, including electric bicycles (e-bikes), and sells them on credit to retailers. Its financial year ended on 30 September 20X7. You are an audit senior at Drummond Haig & Co, which has audited Corriebrook for several years, and you are planning this year's final audit. Extracts from the draft financial statements are shown below, with the audited figures for last year.\n\nAt a planning meeting, the managing director, Fiona Strang, gave you the following information.\n\nInventory. Corriebrook values finished bicycles at standard cost. The standard costs were set in 20X5 and have not been updated, although the price of aluminium frames has risen by about 20% since then. In July Corriebrook launched a new e-bike model; about 900 of the old model remain in the warehouse and are being offered to retailers at a discount of 40% on the normal selling price.\n\nCustomers. Since February, credit terms have been extended from 45 to 60 days for all retailers. Corriebrook's largest customer, Spokeline Co, has been reported in the press to be in financial difficulty, and owes $1.1m at the year end.\n\nSystems. A new inventory and warehouse system went live in June. Balances were transferred from the old system, and for two weeks both systems ran side by side.\n\nFactory. Corriebrook is building an extension to its factory using its own staff. Costs of $1.4m have been capitalised, including $160,000 for training staff to use the new machinery and the wages of the construction team.\n\nWarranties. From 1 October 20X6, every e-bike is sold with a three-year warranty instead of one year. The draft financial statements include no change to the warranty provision, which is the same as last year.\n\nFinance. Corriebrook's bank loan has a covenant requiring the operating profit margin to stay above 5%. The finance director left in August and has not yet been replaced; the financial controller has prepared the draft financial statements.\n\nSales bonus. The sales director's bonus is based on revenue for the year.\n\nIn addition, the audit manager plans to use the test counts made by Corriebrook's internal audit team at the two smaller warehouses, instead of attending the counts there.",
      table: {
        caption: "Corriebrook Co: extracts ($'000)",
        head: ["", "20X7 (draft)", "20X6 (actual)"],
        rows: [
          ["Revenue", "36,500", "32,850"],
          ["Cost of sales", "25,550", "22,338"],
          ["Operating profit", "2,190", "2,628"],
          ["Inventory", "5,200", "3,980"],
          ["Trade receivables", "6,000", "4,050"],
          ["Trade payables", "3,500", "2,754"]
        ]
      },
      items: [
        {
          id: "cr-b3-03-1",
          type: "write",
          marks: 4,
          diff: 1,
          stem: "Explain audit risk and each of its components: inherent risk, control risk and detection risk.",
          guide: [
            { p: "Audit risk: the risk that the auditor expresses an inappropriate opinion when the financial statements are materially misstated; it is a function of the risk of material misstatement and detection risk.", m: 1 },
            { p: "Inherent risk: how susceptible an assertion is to a material misstatement before considering any controls, for example because of complexity, judgement or change.", m: 1 },
            { p: "Control risk: the risk that a material misstatement is not prevented, or detected and corrected, on time by the entity's internal control.", m: 1 },
            { p: "Detection risk: the risk that the auditor's procedures do not detect a material misstatement; it is the only component the auditor controls, by the nature, timing and extent of its work.", m: 1 }
          ],
          model: "Audit risk is the risk that the auditor gives an inappropriate opinion, such as an unmodified opinion, when the financial statements are materially misstated. It is made up of the risk of material misstatement, which belongs to the entity, and detection risk. Inherent risk is the susceptibility of an assertion to material misstatement before any controls are considered, for example where a balance is complex or depends on judgement. Control risk is the risk that a material misstatement would not be prevented, or detected and corrected, by the entity's internal control. Detection risk is the risk that the auditor's own procedures fail to detect a material misstatement; the auditor manages it by changing the nature, timing and extent of its procedures.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-b3-03-2",
          type: "fill",
          marks: 3,
          diff: 1,
          stem: "Calculate the following ratios for both years, as part of the planning analytical procedures. Use a 365-day year, give margins to one decimal place and periods to the nearest day, and base the payables payment period on cost of sales.",
          lines: [
            { t: "Operating profit margin (%)", head: true },
            {
              t: "20X7",
              gap: { value: 6, dp: 1 }
            },
            {
              t: "20X6",
              gap: { value: 8, dp: 1 }
            },
            { t: "Receivables collection period (days)", head: true },
            {
              t: "20X7",
              gap: { value: 60, dp: 0 }
            },
            {
              t: "20X6",
              gap: { value: 45, dp: 0 }
            },
            { t: "Payables payment period (days)", head: true },
            {
              t: "20X7",
              gap: { value: 50, dp: 0 }
            },
            {
              t: "20X6",
              gap: { value: 45, dp: 0 }
            }
          ],
          steps: [
            "Operating profit margin = operating profit ÷ revenue x 100: 20X7 2,190 ÷ 36,500 = 6.0%; 20X6 2,628 ÷ 32,850 = 8.0%.",
            "Receivables collection period = trade receivables ÷ revenue x 365: 20X7 6,000 ÷ 36,500 x 365 = 60.0 days; 20X6 4,050 ÷ 32,850 x 365 = 45.0 days.",
            "Payables payment period = trade payables ÷ cost of sales x 365: 20X7 3,500 ÷ 25,550 x 365 = 50.0 days; 20X6 2,754 ÷ 22,338 x 365 = 45.0 days.",
            "Check: 36,500 ÷ 365 = 100 a day, so 6,000 is 60 days; 25,550 ÷ 365 = 70 a day, so 3,500 is 50 days."
          ],
          why: "The margin has fallen to 6.0%, close to the 5% covenant, and receivables now take 60 days to collect, in line with the new terms but raising the risk of irrecoverable debts.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-b3-03-3",
          type: "write",
          marks: 16,
          diff: 2,
          stem: "Using the information above and your calculations, describe EIGHT audit risks and explain the auditor's response to each in planning the audit of Corriebrook Co. (1 mark for each risk and 1 mark for each response.)",
          guide: [
            { p: "Risk: standard costs set in 20X5 have not been updated though frame prices rose by 20%; IAS 2 allows standard cost only if it approximates actual cost, so inventory may be understated (and cost of sales overstated).", m: 1 },
            { p: "Response: obtain the standard cost cards and compare a sample with current actual costs (recent purchase invoices and payroll records); discuss with the financial controller adjusting the standards or the inventory value.", m: 1 },
            { p: "Risk: about 900 old-model e-bikes are being sold at a 40% discount, possibly below cost; IAS 2 requires the lower of cost and NRV, so inventory may be overstated.", m: 1 },
            { p: "Response: compare the cost of the old model with prices achieved on sales after the year end, less selling costs, and check that any shortfall has been written off.", m: 1 },
            { p: "Risk: the receivables collection period has risen from 45 to 60 days and Spokeline, owing $1.1m, is in financial difficulty, so trade receivables may be overstated (valuation) if no allowance is made.", m: 1 },
            { p: "Response: review the aged receivables listing and after-date cash received from Spokeline and other large balances; discuss with the financial controller whether an allowance against Spokeline's debt is needed.", m: 1 },
            { p: "Risk: the new inventory system went live in June and balances were transferred, so inventory may be misstated if the transfer was incomplete or inaccurate.", m: 1 },
            { p: "Response: agree the closing balances on the old system to the opening balances on the new one, review the parallel-running reconciliation, and test the controls over the new system.", m: 1 },
            { p: "Risk: $160,000 of training costs have been capitalised in the factory extension; IAS 16 does not allow training to be capitalised, so PPE is overstated and operating expenses understated.", m: 1 },
            { p: "Response: obtain a breakdown of the $1.4m, agree a sample to invoices and payroll, check that only directly attributable costs are capitalised, and discuss removing the training costs.", m: 1 },
            { p: "Risk: the warranty period for e-bikes has risen from one to three years but the provision is unchanged, so the warranty provision may be understated (IAS 37).", m: 1 },
            { p: "Response: discuss with the financial controller how the provision was calculated, recalculate it using e-bike sales and past claim rates for the longer period, and review claims after the year end.", m: 1 },
            { p: "Risk: the margin has fallen to 6.0% against a covenant of 5%, so management has a reason to overstate profit (for example revenue or inventory); if the covenant is breached, the loan may be repayable and its classification and going concern affected.", m: 1 },
            { p: "Response: obtain the loan agreement and recalculate the covenant; be alert to judgements that increase profit; review correspondence with the bank and, if breached, assess going concern and the loan's classification.", m: 1 },
            { p: "Risk: the finance director left in August and the financial controller prepared the statements, so errors are more likely as the controller may lack experience of year-end judgements.", m: 1 },
            { p: "Response: assign more experienced staff, increase review of the controller's work and judgements, and plan for more testing of the year-end adjustments.", m: 1 },
            { p: "Risk: the sales director's bonus depends on revenue, so revenue may be overstated, for example by recording sales before goods are dispatched (cut-off, occurrence).", m: 1 },
            { p: "Response: perform cut-off testing on dispatches around the year end, agreeing goods dispatched notes to invoices and the period recorded, and review credit notes issued after the year end.", m: 1 },
            { p: "Risk: relying on internal audit's test counts at two warehouses is a detection risk, as their work may not be adequate for audit purposes.", m: 1 },
            { p: "Response: evaluate internal audit's competence and objectivity under ISA 610, review its count instructions and results, and reperform some of its counts or attend one warehouse.", m: 1 }
          ],
          model: "1 Inventory standard costs. Standard costs were set in 20X5 and frame prices have risen by about 20%. IAS 2 allows standard cost only where it approximates actual cost, so inventory is likely to be understated and cost of sales overstated. Response: compare a sample of standard cost cards with current purchase invoices and wage rates, and ask the financial controller to update the standards or adjust the inventory value.\n\n2 Old e-bike model. 900 old e-bikes are offered at a 40% discount, which may take their selling price below cost. Inventory must be at the lower of cost and NRV, so it may be overstated. Response: compare the cost of the old model with prices achieved on sales after the year end, less selling costs, and check that any shortfall has been written down.\n\n3 Receivables. The collection period has risen from 45 to 60 days and Spokeline, which owes $1.1m, is in financial difficulty. Receivables may be overstated if no allowance is made. Response: review the aged receivables listing and cash received after the year end, especially from Spokeline, and discuss with the financial controller whether an allowance is needed.\n\n4 New inventory system. Balances were transferred to the new system in June, so inventory may be misstated if the transfer was incomplete or inaccurate. Response: agree the closing balances on the old system to the opening balances on the new one and review the reconciliation made during parallel running.\n\n5 Factory extension. Training costs of $160,000 have been capitalised, but IAS 16 does not allow this, so PPE is overstated and expenses understated. Response: obtain a breakdown of the $1.4m, agree a sample of costs to invoices and payroll, and ask for the training costs to be expensed.\n\n6 Warranties. E-bike warranties now run for three years but the provision is unchanged, so it is likely to be understated. Response: recalculate the provision using e-bike sales and past claim rates over three years, and review claims made after the year end.\n\n7 Covenant. The operating profit margin has fallen to 6.0%, close to the 5% covenant, so management has a reason to overstate profit. Response: recalculate the covenant from the loan agreement and pay particular attention to judgements that increase profit, such as inventory and provisions.\n\n8 Loss of the finance director. The financial controller, who may lack experience of year-end judgements, prepared the statements, so errors are more likely. Response: assign experienced staff to the audit and increase the testing and review of year-end adjustments and estimates.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-b3-03-4",
          type: "write",
          marks: 4,
          diff: 1,
          stem: "Explain the responsibilities of Drummond Haig & Co, as external auditor, in relation to fraud under ISA 240 The Auditor's Responsibilities Relating to Fraud in an Audit of Financial Statements.",
          guide: [
            { p: "To obtain reasonable assurance that the financial statements as a whole are free from material misstatement, whether caused by fraud or error; the primary responsibility to prevent and detect fraud is management's and those charged with governance.", m: 1 },
            { p: "To identify and assess the risks of material misstatement due to fraud, including discussion within the engagement team and enquiries of management and those charged with governance.", m: 1 },
            { p: "To obtain sufficient appropriate evidence on the assessed fraud risks by designing and performing suitable responses, including procedures on management override (journals, estimates, unusual transactions).", m: 1 },
            { p: "To keep professional scepticism throughout the audit, recognising that fraud may exist despite past experience of management's honesty.", m: 1 },
            { p: "To respond appropriately to fraud or suspected fraud found: report it promptly to the right level of management and those charged with governance, consider reporting to an authority, and obtain written representations.", m: 1 }
          ],
          model: "Under ISA 240 the auditor must obtain reasonable assurance that the financial statements as a whole are free from material misstatement, whether caused by fraud or error; the primary responsibility for preventing and detecting fraud rests with management and those charged with governance. The auditor must identify and assess the risks of material misstatement due to fraud, discussing them within the team and making enquiries of management. It must then design and perform procedures that respond to those risks, including procedures on the risk of management override, such as testing journals and reviewing estimates for bias. It must maintain professional scepticism throughout, and if it finds or suspects fraud it must communicate it promptly to the appropriate level of management and to those charged with governance, and consider whether it must report to an outside authority.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-b3-03-5",
          type: "write",
          marks: 3,
          diff: 1,
          stem: "Explain THREE differences between an interim audit and a final audit.",
          guide: [
            { p: "Timing: the interim audit takes place during the year, before the year end; the final audit after the year end, once draft financial statements are prepared.", m: 1 },
            { p: "Focus: the interim audit mainly documents systems, assesses risks and tests controls; the final audit mainly performs substantive procedures on year-end balances.", m: 1 },
            { p: "Final audit work includes procedures only possible after the year end: subsequent events review, going concern review, overall review of the statements and written representations, leading to the auditor's report.", m: 1 },
            { p: "Results of the interim audit shape the final audit: effective controls allow less substantive testing, deficiencies require more, and evidence is needed for the period between the two.", m: 1 }
          ],
          model: "An interim audit takes place during the financial year, whereas the final audit takes place after the year end when draft financial statements are available. The interim audit focuses on recording and evaluating systems, assessing risks and testing controls, sometimes with early substantive work on transactions to date; the final audit focuses on substantive procedures on year-end balances such as inventory, receivables and provisions. Only the final audit includes the work that must be done once the year has ended: the review of subsequent events and going concern, the overall review of the financial statements and written representations, after which the auditor's report is signed.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
