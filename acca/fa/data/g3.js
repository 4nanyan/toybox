// ACCA FA part G3: Disclosure notes. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FA_DATA = window.ACCA_FA_DATA || {}).g3 = {
  lessons: {
    g3a: {
      cap: "Why notes?",
      tldr: "Notes are part of the statements: they state the policies, break down totals on the face and give facts the face cannot show.",
      icon: "book",
      points: [
        { h: "Part of the statements", t: "Under IAS 1 a complete set is the statement of financial position, the statement of profit or loss and other comprehensive income, changes in equity, cash flows **and the notes**, with comparatives." },
        { h: "Basis and policies", t: "Notes state that the statements **comply with IFRS Accounting Standards**, the **basis of preparation** and the **significant accounting policies**, such as cost or revaluation, depreciation methods and the inventory cost formula." },
        { h: "Totals broken down", t: "The face shows **one figure per line**. Notes show what lies behind it: property, plant and equipment by class and movement, inventory by type, provisions by class." },
        { h: "Items not on the face", t: "Some matters are **not recognised** but users need them: **contingent liabilities**, material **non-adjusting events** after the reporting period, commitments. Notes are their only place." },
        { h: "Judgements explained", t: "Notes disclose the significant **judgements** made in applying accounting policies and the main **sources of estimation uncertainty**, such as assumptions about useful lives or the outcome of a claim." },
        { h: "Helping users", t: "Notes make the statements **understandable** and **comparable** between years and entities, and help them **represent faithfully** what happened." },
        { h: "Material items only", t: "A disclosure a standard lists need not be given if the information is **not material**; too much detail can hide what matters." },
        { h: "No cure for wrong figures", t: "An **inappropriate accounting treatment is not put right by disclosing it**. Notes run in order: **compliance statement, policies, line-item detail, other disclosures**, each **cross-referenced** from the face." }
      ],
      visual: {
        kind: "compare", title: "The face and the notes",
        cols: ["Face of the statements", "Notes"],
        rows: [
          { h: "Shows", cells: ["Totals, one per line item", "Detail, policies and explanations"] },
          { h: "Property, plant and equipment", cells: ["One carrying amount", "Classes, movements, depreciation methods"] },
          { h: "Inventory", cells: ["One figure", "Classes, cost formula, write-downs"] },
          { h: "Contingent liability", cells: ["Not shown", "Described, with its estimated effect"] },
          { h: "Fire after the year end", cells: ["Not shown", "Nature and estimated effect"] }
        ]
      },
      terms: [
        { t: "Notes", d: "The part of the financial statements that gives policies, detail behind line items and other information users need." },
        { t: "Accounting policies", d: "The principles, bases and rules an entity uses in preparing its statements, such as its depreciation methods." },
        { t: "Contingent liability", d: "A possible obligation, or one that cannot be measured or is not probable; disclosed in a note unless remote." },
        { t: "Material", d: "Information is material if leaving it out, misstating it or obscuring it could influence users' decisions." },
        { t: "Comparative information", d: "The figures and narrative for the previous period, shown beside the current ones." }
      ],
      example: {
        scenario: "Wexcombe Engineering Ltd's statement of financial position shows property, plant and equipment of $840,000. A bank considering a loan wants to know what this figure contains.",
        steps: [
          "Policies note: land and buildings at revaluation, plant at cost; plant depreciated at 20% reducing balance.",
          "Property, plant and equipment note: cost or valuation and accumulated depreciation by class, from start to end of the year.",
          "Movements: additions of $120,000, a disposal and the depreciation charge, each shown separately.",
          "Other notes: a contingent liability for a disputed claim, and a fire after the year end."
        ],
        answer: "The single figure of $840,000 becomes information the bank can judge: what the assets are, how they are measured and what may affect them."
      },
      traps: [
        { wrong: "Notes are an optional extra.", right: "They are part of a complete set of financial statements under IAS 1." },
        { wrong: "A note can correct a wrong accounting treatment.", right: "Disclosure does not put right an inappropriate policy; the figures must be right." },
        { wrong: "Notes only repeat the figures on the face.", right: "They add policies, detail and items that are not recognised at all." },
        { wrong: "Every listed disclosure must be given.", right: "Information that is not material may be left out." }
      ],
      check: {
        q: "Which of the following is part of a complete set of financial statements under IAS 1?",
        options: ["The notes", "The chair's statement", "The auditor's report"],
        answer: 0,
        why: "A complete set comprises the primary statements and the notes. The chair's statement and the auditor's report are published with them but are not part of them."
      }
    },
    g3b: {
      cap: "Drafting the notes",
      tldr: "Notes reconcile assets and provisions from start to end, describe material later events, and show inventory by class and cost formula.",
      icon: "layers",
      points: [
        { h: "Property, plant, equipment", t: "For each class (IAS 16): the **measurement basis**, the **depreciation method**, the **useful lives or rates**, and a **reconciliation** of the carrying amount from the start to the end of the period." },
        { h: "The movements", t: "Cost: b/f **+ additions - disposals +/- revaluation** = c/f. Accumulated depreciation: b/f **+ charge - disposals** (and any eliminated on revaluation) = c/f. Carrying amount = cost - accumulated depreciation." },
        { h: "Revalued assets", t: "Also the **date of the revaluation**, whether an **independent valuer** was involved, and the carrying amount had the **cost model** been used." },
        { h: "Intangible assets", t: "IAS 38, per class: useful lives **finite or indefinite**, the **lives or rates** and **amortisation methods**, a **reconciliation** (additions, amortisation, **impairment losses**, disposals) and, for an indefinite life, **the reasons** for that judgement." },
        { h: "Provisions", t: "For each class (IAS 37): opening balance **+ new provisions - amounts used - unused amounts reversed** = closing balance, with the nature, the expected timing and the uncertainties. No comparatives are needed for this reconciliation." },
        { h: "Contingencies", t: "Contingent liabilities: a brief description and, where practicable, the estimated effect, **unless the outflow is remote**. Contingent assets: only when an inflow is **probable**." },
        { h: "Events after the period", t: "The **date of authorisation** and who gave it; for each **material non-adjusting** event, its **nature** and an **estimate of its financial effect**, or a statement that none can be made." },
        { h: "Inventories", t: "IAS 2: the policy and **cost formula** (FIFO or weighted average), the carrying amount **in total and by class**, the amount **expensed**, **write-downs** and reversals, and inventory **pledged as security**." }
      ],
      visual: {
        kind: "compare", title: "A property, plant and equipment note in outline ($)",
        cols: ["Buildings", "Plant", "Total"],
        rows: [
          { h: "Cost at 1 January", cells: ["500,000", "120,000", "620,000"] },
          { h: "Additions", cells: ["-", "30,000", "30,000"] },
          { h: "Disposals", cells: ["-", "(20,000)", "(20,000)"] },
          { h: "Cost at 31 December", cells: ["500,000", "130,000", "630,000"] },
          { h: "Depreciation at 31 December", cells: ["(60,000)", "(70,000)", "(130,000)"] },
          { h: "Carrying amount at 31 December", cells: ["440,000", "60,000", "500,000"] }
        ]
      },
      terms: [
        { t: "Carrying amount", d: "Cost or valuation less accumulated depreciation (and impairment): the figure on the statement of financial position." },
        { t: "Reconciliation", d: "A table taking a balance from the start of the period to the end, showing each movement." },
        { t: "Cost formula", d: "The method of assigning cost to inventory: first in, first out (FIFO) or weighted average cost." },
        { t: "Provision", d: "A liability of uncertain timing or amount, recognised when an outflow is probable and can be reliably estimated." },
        { t: "Contingent liability", d: "A possible obligation, or a present one not recognised because an outflow is not probable or cannot be measured reliably." }
      ],
      example: {
        scenario: "Fairhaven Printers Ltd's machinery cost $240,000 at 1 January, with accumulated depreciation of $96,000. In the year it buys machinery for $45,000 and sells a machine that cost $30,000, with accumulated depreciation of $22,000. The depreciation charge for the year is $25,500.",
        steps: [
          "Cost c/f: $240,000 + $45,000 - $30,000 = $255,000.",
          "Accumulated depreciation c/f: $96,000 + $25,500 - $22,000 = $99,500.",
          "Carrying amount b/f: $240,000 - $96,000 = $144,000.",
          "Carrying amount c/f: $255,000 - $99,500 = $155,500."
        ],
        answer: "The note shows machinery moving from a carrying amount of $144,000 to $155,500, with every movement on its own line."
      },
      traps: [
        { wrong: "A disposal removes only its cost.", right: "Its accumulated depreciation is removed too." },
        { wrong: "Amounts used and reversed can be netted.", right: "The provisions note shows them on separate lines." },
        { wrong: "A probable obligation goes in the contingent liabilities note.", right: "A probable, measurable outflow is provided for; contingent liabilities are only possible ones." },
        { wrong: "The inventories note gives one total.", right: "It gives the total and the amount by class, with the cost formula." }
      ],
      check: {
        q: "Which of the following belongs in the inventories note?",
        options: ["The cost formula used", "A list of the main suppliers", "Next year's selling prices"],
        answer: 0,
        why: "IAS 2 requires the accounting policy for inventories, including the cost formula, such as FIFO or weighted average cost."
      }
    }
  },
  questions: [
    // g3a: why financial statements carry notes
    {
      id: "g3a-01", o: "g3a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is a purpose of the notes to the financial statements?",
      options: [
        "To show the detail behind totals on the face of the statements",
        "To replace the statement of cash flows for small entities",
        "To correct accounting treatments that do not follow IFRS",
        "To record transactions that were left out of the ledger"
      ],
      answer: 0,
      wrong: { 1: "The notes are added to the primary statements; they replace none of them.", 2: "A wrong treatment is not put right by disclosing it; the figures must be corrected.", 3: "Omitted transactions are recorded in the ledger and the figures, not added in a note." },
      why: "Notes give information behind the line items on the face, such as the classes and movements of property, plant and equipment, so users can understand the totals.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3a-02", o: "g3a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are part of a complete set of financial statements under IAS 1?",
      options: [
        "The chair's statement",
        "The notes, including the accounting policies",
        "The auditor's report",
        "The statement of changes in equity",
        "A five-year summary of results"
      ],
      answer: [1, 3],
      wrong: { 0: "The chair's statement is published alongside, but is not part of the statements.", 2: "The auditor's report gives an opinion on the statements; it is not part of them.", 4: "A five-year summary is extra information, not required by IAS 1." },
      why: "IAS 1 lists the primary statements (including the statement of changes in equity) and the notes, with the accounting policies, as the complete set.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3a-03", o: "g3a", type: "mc", marks: 2, diff: 1,
      stem: "Information about a contingent liability is given ________, because the item is not recognised.\nWhich words correctly complete this sentence?",
      options: [
        "on the face of the statement of financial position",
        "in the statement of profit or loss",
        "in the notes to the financial statements",
        "in the statement of changes in equity"
      ],
      answer: 2,
      wrong: { 0: "A contingent liability is not recognised, so it has no line on the face.", 1: "Nothing is charged to profit or loss for an item that is not recognised.", 3: "Changes in equity show owners' items, not possible obligations." },
      why: "Contingent liabilities are not recognised, so the notes are the only place users can learn of them, unless the outflow is remote.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3a-04", o: "g3a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: Using an inappropriate accounting policy is put right by explaining it in the notes. 2: The notes include a statement that the financial statements comply with IFRS Accounting Standards, where they do. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false: IAS 1 says an inappropriate policy is not rectified by disclosure.", 2: "Statement 1 is false, so both cannot be correct.", 3: "Statement 2 is true: an explicit statement of compliance is required." },
      why: "IAS 1 requires an explicit statement of compliance with IFRS Accounting Standards, and says inappropriate policies are not rectified by disclosure or explanatory notes.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3a-05", o: "g3a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about notes to the financial statements true or false?",
      rows: [
        "Notes are part of the financial statements.",
        "A disclosure a standard lists must be given even if the information is not material.",
        "Notes help users compare one entity with another.",
        "Notes are needed only when the entity has made an error."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Notes are part of a complete set and aid comparability. IAS 1 allows a listed disclosure to be left out if the information is not material, and notes are needed every year, not only after errors.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3a-06", o: "g3a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following would Dunmore Ltd disclose in its accounting policies note?",
      options: [
        "The names of its five largest customers",
        "The directors' price plans for next year",
        "The total wages paid in each month",
        "The cost formula used to measure inventory"
      ],
      answer: 3,
      wrong: { 0: "Customer names are commercial details, not accounting policies.", 1: "Future plans are not accounting policies and do not belong in the statements.", 2: "Monthly wages are a breakdown of a cost, not a policy, and are not required." },
      why: "Accounting policies are the bases used in preparing the statements, such as the inventory cost formula (FIFO or weighted average) and depreciation methods.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3a-07", o: "g3a", type: "mc", marks: 2, diff: 1,
      stem: "Amira Haddad works for a bank considering a loan to Corvane Ltd. She sees property, plant and equipment of $1.2 million on the statement of financial position and wants to know how much depreciation was charged on vehicles. Where should she look?",
      options: [
        "The statement of changes in equity",
        "The auditor's report",
        "The face of the statement of financial position",
        "The property, plant and equipment note"
      ],
      answer: 3,
      wrong: { 0: "Changes in equity show owners' items; depreciation by class is not there.", 1: "The auditor's report gives an opinion, not figures by asset class.", 2: "The face shows one carrying amount for all classes together." },
      why: "The property, plant and equipment note gives each class's cost, accumulated depreciation and movements, including the charge for the year.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3a-08", o: "g3a", type: "mc", marks: 2, diff: 2,
      stem: "In what order are the notes normally presented under IAS 1?",
      options: [
        "Compliance statement, accounting policies, detail for line items, other disclosures",
        "Accounting policies, compliance statement, other disclosures, detail for line items",
        "Detail for line items, accounting policies, other disclosures, compliance statement",
        "Other disclosures, detail for line items, compliance statement, accounting policies"
      ],
      answer: 0,
      wrong: { 1: "The statement of compliance comes first, and line-item detail before other disclosures.", 2: "Users need the compliance statement and policies before the detail they explain.", 3: "Other disclosures, such as contingent liabilities, come last." },
      why: "IAS 1's usual order: the statement of compliance, the significant accounting policies, supporting detail for line items in the order they appear, then other disclosures.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3a-09", o: "g3a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a reason why financial statements carry notes?",
      options: [
        "To explain the accounting policies that were used",
        "To disclose unrecognised items such as contingent liabilities",
        "To let the entity leave material items off the face",
        "To show how the totals on the face are made up"
      ],
      answer: 2,
      wrong: { 0: "Explaining policies is a main purpose of the notes.", 1: "Items that are not recognised can only be disclosed in the notes.", 3: "Breaking down totals is a main purpose of the notes." },
      why: "Notes add to the face; they do not replace it. IAS 1 requires material line items to be presented on the face, and a note does not excuse leaving them off.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3a-10", o: "g3a", type: "match", marks: 2, diff: 2,
      stem: "Where does each item of information appear in a set of financial statements?",
      rows: [
        "Total inventory at the year end",
        "The cost formula used for inventory",
        "A possible legal claim that is not probable",
        "Revenue for the year"
      ],
      cols: ["Face of the statements", "Notes only"],
      answer: [0, 1, 1, 0],
      why: "Inventory and revenue are line items on the face. The cost formula is an accounting policy, and a possible claim is a contingent liability: both appear only in the notes.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3a-11", o: "g3a", type: "mc", marks: 2, diff: 2,
      stem: "Lindqvist Ltd leaves out a disclosure that a standard asks for, because the amount involved is tiny compared with its results and could not affect users' decisions. Is this acceptable?",
      options: [
        "No, every disclosure a standard lists must be given",
        "Yes, information that is not material need not be disclosed",
        "Yes, but only if the auditors agree to the omission in writing",
        "No, unless the amount is shown on the face instead"
      ],
      answer: 1,
      wrong: { 0: "IAS 1 says a specific disclosure need not be given if the information is not material.", 2: "Materiality is the entity's judgement under IAS 1; no written agreement is needed.", 3: "Immaterial items do not need to be shown anywhere." },
      why: "Under IAS 1 an entity need not give a specific disclosure required by a standard if the information is not material.",
      rev: ['solve', 'fact']
    },
    {
      id: "g3a-12", o: "g3a", type: "mc", marks: 2, diff: 1,
      stem: "A note states that Halberd Ltd's buildings are carried at revalued amounts and that land is not depreciated. Which purpose of notes does this serve?",
      options: [
        "Breaking down a total into its classes",
        "Disclosing an item that is not recognised",
        "Reporting a non-adjusting event after the reporting period",
        "Stating the measurement bases and policies used"
      ],
      answer: 3,
      wrong: { 0: "No total is analysed here; the note says how items are measured.", 1: "Buildings and land are recognised assets.", 2: "Nothing here happened after the year end." },
      why: "Measurement bases (revaluation or cost) and depreciation policies are accounting policies, which the notes must state so users understand the figures.",
      rev: ['solve', 'fact']
    },
    {
      id: "g3a-13", o: "g3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following would normally appear in the notes rather than on the face of the statement of financial position?",
      options: [
        "The total of current liabilities",
        "The gross cost and accumulated depreciation of each class of plant",
        "Total equity",
        "Total non-current assets",
        "The depreciation methods used"
      ],
      answer: [1, 4],
      wrong: { 0: "Total current liabilities is shown on the face.", 2: "Total equity is shown on the face.", 3: "Total non-current assets is shown on the face." },
      why: "The face shows totals and carrying amounts. Cost and accumulated depreciation by class, and the methods used, are given in the property, plant and equipment note.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3a-14", o: "g3a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements about notes is correct?",
      options: [
        "Notes may contradict the face if the auditors agree",
        "Notes are published later than the main statements",
        "Each line item with a note is cross-referenced to it",
        "Notes are needed only by companies with listed shares"
      ],
      answer: 2,
      wrong: { 0: "Notes explain the face; they must agree with it.", 1: "Notes are part of the same set of statements and are issued with them.", 3: "Any entity preparing statements under IFRS Accounting Standards gives notes." },
      why: "IAS 1 requires each item on the face of the statements to be cross-referenced to any related information in the notes.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3a-15", o: "g3a", type: "mc", marks: 2, diff: 2,
      stem: "IAS 1 requires the notes to disclose the significant ________ management has made in applying accounting policies, and the main sources of estimation uncertainty, such as the assumptions behind useful lives.\nWhich word correctly completes this sentence?",
      options: ["errors", "budgets", "dividends", "judgements"],
      answer: 3,
      wrong: { 0: "Prior period errors are corrected under IAS 8; they are not choices made in applying policies.", 1: "Budgets are internal plans and are not disclosed in the statements.", 2: "Dividends are distributions to owners, not choices made in applying policies." },
      why: "IAS 1 requires disclosure of the significant judgements made in applying accounting policies and of the main sources of estimation uncertainty, so users can see how far the figures depend on them.",
      rev: ['solve', 'fact']
    },
    // g3b: drafting the notes on non-current assets, provisions, events after the reporting period and inventories
    {
      id: "g3b-01", o: "g3b", type: "num", marks: 2, diff: 2,
      stem: "The table gives the movements on fixtures and fittings at Halsey Lane Interiors Ltd for the year. What carrying amount does the note show at the year end? Give your answer to the nearest $.",
      table: { caption: "Halsey Lane Interiors Ltd: fixtures and fittings", head: ["Item", "$"], rows: [["Cost at 1 January", "186,000"], ["Additions at cost", "34,000"], ["Disposal: cost", "22,000"], ["Accumulated depreciation at 1 January", "71,500"], ["Depreciation charge for the year", "19,800"], ["Disposal: accumulated depreciation", "16,500"]] },
      answer: { value: 123200, dp: 0, unit: "$" },
      steps: [
        "Cost c/f: $186,000 + $34,000 - $22,000 = $198,000.",
        "Accumulated depreciation c/f: $71,500 + $19,800 - $16,500 = $74,800.",
        "Carrying amount c/f: $198,000 - $74,800 = $123,200."
      ],
      why: "The note reconciles cost and accumulated depreciation separately; a disposal removes both its cost and its accumulated depreciation. The carrying amount is cost less accumulated depreciation.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3b-02", o: "g3b", type: "mc", marks: 2, diff: 2,
      stem: "Accumulated depreciation on Orchard Vale Ltd's vehicles was $54,000 at the start of the year. The charge for the year was $12,600, and vehicles sold in the year had accumulated depreciation of $8,100. What does the note show for accumulated depreciation at the end of the year?",
      options: ["$74,700", "$58,500", "$66,600", "$33,300"],
      answer: 1,
      wrong: { 0: "This adds the disposal's depreciation instead of removing it.", 2: "This leaves out the disposal: its depreciation leaves the account with the vehicle.", 3: "This deducts the charge for the year instead of adding it." },
      why: "Accumulated depreciation c/f = b/f + charge - disposals: $54,000 + $12,600 - $8,100 = $58,500.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3b-03", o: "g3b", type: "num", marks: 2, diff: 2,
      stem: "Plant at Gatley Moulding Ltd cost $412,000 at the start of the year and $455,500 at the end. Plant that cost $38,000 was sold in the year and there were no revaluations. What were the additions shown in the note? Give your answer to the nearest $.",
      answer: { value: 81500, dp: 0, unit: "$" },
      steps: [
        "Cost b/f + additions - disposals = cost c/f.",
        "Additions = $455,500 - $412,000 + $38,000.",
        "Additions = $81,500."
      ],
      why: "The cost column of the note reconciles from start to end; additions are the missing figure once the disposal at cost is added back.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3b-04", o: "g3b", type: "num", marks: 2, diff: 2,
      stem: "Selborne Appliances Ltd's warranty provision was $46,000 at the start of the year. In the year it provided $18,500 for new sales, used $21,300 on repairs and reversed $4,200 no longer needed. What closing balance does the provisions note show? Give your answer to the nearest $.",
      answer: { value: 39000, dp: 0, unit: "$" },
      steps: [
        "Opening $46,000 + new provisions $18,500 = $64,500.",
        "Less amounts used $21,300 = $43,200.",
        "Less unused amounts reversed $4,200 = $39,000."
      ],
      why: "IAS 37's reconciliation runs from the opening balance, adds new provisions, and deducts amounts used and unused amounts reversed, each on its own line.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3b-05", o: "g3b", type: "mc", marks: 2, diff: 3,
      stem: "Kenmore Retail Ltd's restructuring provision was $25,000 at the start of the year and $31,000 at the end. In the year $20,000 was provided and $9,500 was used. What amount of unused provision was reversed?",
      options: ["$4,500", "$23,500", "$14,000", "$6,000"],
      answer: 0,
      wrong: { 1: "This adds the amount used instead of deducting it.", 2: "This leaves out the $9,500 used in the year.", 3: "This is only the change in the balance, ignoring the movements." },
      why: "$25,000 + $20,000 - $9,500 - reversal = $31,000, so the reversal is $35,500 - $31,000 = $4,500.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3b-06", o: "g3b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following must be disclosed for each class of property, plant and equipment under IAS 16?",
      options: [
        "The market value of every individual asset",
        "The names of the suppliers of assets bought",
        "The depreciation methods used",
        "The insured value of the class",
        "A reconciliation of the carrying amount from start to end"
      ],
      answer: [2, 4],
      wrong: { 0: "Values of individual assets are not required; the cost model needs no market values at all.", 1: "Suppliers' names are not required.", 3: "Insured values are not required by IAS 16." },
      why: "IAS 16 requires, for each class, the measurement basis, the depreciation methods, useful lives or rates, and a reconciliation of the carrying amount from the start to the end of the period.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3b-07", o: "g3b", type: "mc", marks: 2, diff: 2,
      stem: "Marchmont Ltd carries its buildings at revalued amounts. Which of the following must it disclose about them?",
      options: [
        "Whether an independent valuer was involved",
        "The name and fee of the valuer used",
        "The amount for which they are insured",
        "The value the directors expect next year"
      ],
      answer: 0,
      wrong: { 1: "The valuer's name and fee are not required.", 2: "Insured values are not required.", 3: "Future values are not part of the statements." },
      why: "IAS 16 requires, for revalued assets, the date of the revaluation, whether an independent valuer was involved, and the carrying amount under the cost model.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3b-08", o: "g3b", type: "match", marks: 2, diff: 1,
      stem: "In which note does each item of information belong?",
      rows: [
        "Amounts used against the warranty obligation in the year",
        "The date the statements were authorised for issue",
        "The cost formula, such as first in, first out",
        "Useful lives or depreciation rates"
      ],
      cols: ["Property, plant and equipment", "Provisions", "Events after the reporting period", "Inventories"],
      answer: [1, 2, 3, 0],
      why: "Amounts used are part of the provisions reconciliation (IAS 37); the authorisation date is an IAS 10 disclosure; the cost formula is an IAS 2 policy; useful lives or rates are an IAS 16 disclosure.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3b-09", o: "g3b", type: "match", marks: 2, diff: 3,
      stem: "Are the following statements about the notes on provisions and contingencies true or false?",
      rows: [
        "A contingent liability whose outflow is remote need not be disclosed.",
        "The provisions note shows amounts used and unused amounts reversed separately.",
        "A contingent asset is disclosed when an inflow is merely possible.",
        "The provisions reconciliation must also be given for the previous year."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "IAS 37 needs no disclosure of remote contingent liabilities and shows used and reversed amounts separately. Contingent assets are disclosed only when an inflow is probable, and comparatives are not required for the reconciliation.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3b-10", o: "g3b", type: "num", marks: 2, diff: 2,
      stem: "The table shows Ridgeway Bakeries Ltd's inventory at cost at the year end. Finished goods include a batch costing $5,200 that can be sold for only $3,900. What total carrying amount does the inventories note show? Give your answer to the nearest $.",
      table: { caption: "Ridgeway Bakeries Ltd: inventory at cost", head: ["Class", "$"], rows: [["Raw materials", "42,300"], ["Work in progress", "18,750"], ["Finished goods", "61,400"]] },
      answer: { value: 121150, dp: 0, unit: "$" },
      steps: [
        "Total at cost: $42,300 + $18,750 + $61,400 = $122,450.",
        "Write-down of the batch to net realisable value: $5,200 - $3,900 = $1,300.",
        "Carrying amount: $122,450 - $1,300 = $121,150."
      ],
      why: "Inventory is measured at the lower of cost and net realisable value, item by item. The note shows the total carrying amount and the amount for each class, here finished goods at $60,100.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3b-11", o: "g3b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following appear in the note on events after the reporting period?",
      options: [
        "A list of every adjusting event and its amount",
        "The date the statements were authorised for issue",
        "The names of the auditors who signed their report",
        "The nature of each material non-adjusting event",
        "Events occurring after the statements were authorised"
      ],
      answer: [1, 3],
      wrong: { 0: "Adjusting events are dealt with by changing the figures, not by a list.", 2: "The auditors' names belong to their report, not to the IAS 10 note.", 4: "Events after authorisation are outside IAS 10." },
      why: "IAS 10 requires the date of authorisation (and who gave it) and, for each material non-adjusting event, its nature and an estimate of its financial effect.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3b-12", o: "g3b", type: "mc", marks: 2, diff: 2,
      stem: "If the financial effect of a material non-adjusting event cannot be estimated, the note ________.\nWhich words correctly complete this sentence?",
      options: [
        "is left out until an estimate exists",
        "shows a financial effect of nil",
        "is replaced by a provision",
        "says that no estimate can be made"
      ],
      answer: 3,
      wrong: { 0: "Material events must be disclosed; the lack of an estimate does not remove the note.", 1: "A nil figure would mislead users into thinking there is no effect.", 2: "A non-adjusting event never creates a provision at the year end." },
      why: "IAS 10 requires the nature of the event and an estimate of its financial effect, or a statement that such an estimate cannot be made.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3b-13", o: "g3b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: A contingent liability note gives a brief description and, where practicable, an estimate of its financial effect. 2: A probable outflow that can be measured reliably is disclosed as a contingent liability instead of being provided for. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: a probable, reliably measurable outflow is recognised as a provision.", 2: "Statement 2 is false, so both cannot be correct.", 3: "Statement 1 is true: IAS 37 requires a description and, where practicable, an estimate." },
      why: "IAS 37: contingent liabilities are disclosed with a description and estimated effect unless remote. A probable outflow that can be reliably estimated is a provision, recognised in the figures.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3b-14", o: "g3b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT required in the inventories note of Ollerton Crafts Ltd?",
      options: [
        "The amount of inventory expensed in the year",
        "Inventory pledged as security for loans",
        "The selling price of each product line",
        "Any write-down of inventory in the year"
      ],
      answer: 2,
      wrong: { 0: "IAS 2 requires the amount recognised as an expense.", 1: "IAS 2 requires the carrying amount pledged as security.", 3: "IAS 2 requires write-downs to be disclosed." },
      why: "IAS 2 requires policies and cost formula, carrying amounts by class, the amount expensed, write-downs and reversals, and inventory pledged as security; selling prices are not required.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3b-15", o: "g3b", type: "num", marks: 2, diff: 3,
      stem: "The carrying amount of Trentham Haulage Ltd's vehicles was $318,000 at the start of the year and $309,700 at the end. In the year it bought vehicles for $52,000 and sold vehicles with a carrying amount of $14,500. There were no revaluations or impairments. What depreciation charge does the note show? Give your answer to the nearest $.",
      answer: { value: 45800, dp: 0, unit: "$" },
      steps: [
        "Carrying amount b/f + additions - disposals - depreciation = carrying amount c/f.",
        "$318,000 + $52,000 - $14,500 = $355,500.",
        "Depreciation = $355,500 - $309,700 = $45,800."
      ],
      why: "The carrying amount moves only by additions, disposals at carrying amount and the depreciation charge here, so the charge is the missing figure.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3b-16", o: "g3b", type: "mr", marks: 2, diff: 2,
      stem: "Hollins Ltd capitalises development costs and amortises them over their useful lives. Which FOUR of these eight must its note on intangible assets disclose under IAS 38 Intangible Assets?",
      options: [
        "Whether each class has finite or indefinite useful lives",
        "The names of the staff who developed each asset",
        "The useful lives or amortisation rates used",
        "The expected future sales from each project",
        "The amortisation methods used",
        "Research costs the company plans to spend next year",
        "A reconciliation of the carrying amount from start to end of the year",
        "Internally generated brands, at their estimated value"
      ],
      answer: [0,2,4,6],
      wrong: { 1: "Who developed an asset is not an IAS 38 disclosure.", 3: "Forecast sales are not required; the note reports what has been capitalised and how it is amortised.", 5: "Planned future spending is not disclosed in the note.", 7: "Internally generated brands cannot be recognised under IAS 38, so they have no carrying amount to disclose." },
      why: "For each class IAS 38 asks whether lives are finite or indefinite, the useful lives or rates and methods of amortisation, and a reconciliation of the carrying amount showing additions, amortisation, impairment losses and disposals.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3b-17", o: "g3b", type: "num", marks: 2, diff: 2,
      stem: "Carrow Pharma Ltd is drafting the note on its capitalised development costs for the year to 31 December 20X8. The carrying amount at 1 January 20X8 was $240,000. In the year it capitalised $65,000 of development costs, charged amortisation of $48,000, and wrote off a project with a carrying amount of $22,000 as an impairment loss when it was abandoned. What carrying amount does the note show at 31 December 20X8? Give your answer to the nearest $.",
      answer: { value: 235000, dp: 0, unit: "$" },
      steps: [
        "Carrying amount b/f + additions - amortisation - impairment losses = carrying amount c/f.",
        "$240,000 + $65,000 = $305,000.",
        "$305,000 - $48,000 - $22,000 = $235,000."
      ],
      why: "The IAS 38 note reconciles the carrying amount from the start to the end of the year: additions are added, and amortisation and impairment losses are taken off.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3b-18", o: "g3b", type: "mc", marks: 2, diff: 2,
      stem: "Brenig Ltd owns a broadcasting licence that it can renew indefinitely at little cost, so it judges the licence to have an indefinite useful life and does not amortise it. What must its intangible assets note disclose about the licence?",
      options: [
        "The reasons for judging its useful life to be indefinite",
        "The annual amortisation rate applied to it",
        "The year in which it will be fully amortised",
        "Its useful life measured in years"
      ],
      answer: 0,
      wrong: { 1: "An asset with an indefinite useful life is not amortised, so there is no rate.", 2: "It is not amortised, so there is no year when amortisation ends.", 3: "An indefinite life cannot be stated in years; that is the point of the judgement." },
      why: "For an intangible asset with an indefinite useful life, IAS 38 requires its carrying amount and the reasons supporting that assessment, as the judgement has a large effect on profit.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3b-19", o: "g3b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are shown as movements in the reconciliation of the carrying amount of intangible assets in the notes?",
      options: [
        "Amortisation charged in the year",
        "Research costs expensed in the year",
        "Impairment losses recognised in the year",
        "Advertising spent on the products"
      ],
      answer: [0,2],
      wrong: { 1: "Research costs are never capitalised, so they never enter the carrying amount.", 3: "Advertising is an expense and is never part of an intangible asset's cost." },
      why: "The reconciliation starts with the opening carrying amount and shows additions, disposals, amortisation and impairment losses to reach the closing carrying amount.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3b-20", o: "g3b", type: "match", marks: 2, diff: 2,
      stem: "Halston Ltd carries its buildings at revalued amounts and revalued them during the year. Must its property, plant and equipment note disclose each of these?",
      rows: [
        "The effective date of the revaluation",
        "Whether an independent valuer was involved",
        "The carrying amount had the cost model been used",
        "A reconciliation of the carrying amount from the start to the end of the year"
      ],
      cols: ["Yes","No"],
      answer: [0,0,0,0],
      why: "All four are required. IAS 16 asks for the reconciliation for every class, and for revalued classes the date of revaluation, whether an independent valuer was involved, and the carrying amount under the cost model.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3b-21", o: "g3b", type: "num", marks: 2, diff: 3,
      stem: "Whitlow Ltd bought a building on 1 January 20X1 for $500,000. It is depreciated on the straight-line basis over 50 years with no residual value. On 31 December 20X8 it was revalued to $780,000 by an independent valuer. Its note must show the carrying amount the building would have had under the cost model. What is that carrying amount at 31 December 20X8? Give your answer to the nearest $.",
      answer: { value: 420000, dp: 0, unit: "$" },
      steps: [
        "Annual depreciation at cost = $500,000 / 50 = $10,000.",
        "Years from 1 January 20X1 to 31 December 20X8 = 8.",
        "Accumulated depreciation = 8 x $10,000 = $80,000.",
        "Carrying amount under the cost model = $500,000 - $80,000 = $420,000."
      ],
      why: "The cost-model figure shows users what the asset would be carried at without the revaluation: historical cost less the depreciation that cost would have borne.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3b-22", o: "g3b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of these must appear in the property, plant and equipment note of a company that carries its land at revalued amounts?",
      options: [
        "The effective date of the revaluation",
        "The price a buyer offered for the land after the year end",
        "Whether an independent valuer was involved",
        "The value the directors expect at the next revaluation"
      ],
      answer: [0,2],
      wrong: { 1: "An offer after the year end is not part of the IAS 16 note.", 3: "Expected future values are not disclosed; the note reports the revaluation made." },
      why: "IAS 16 asks, for revalued items, for the effective date of the revaluation, whether an independent valuer was involved, and the carrying amount under the cost model.",
      rev: ["solve", "fact"]
    },
    {
      id: "g3b-23", o: "g3b", type: "mc", marks: 2, diff: 2,
      stem: "Yelland Ltd's year ends on 31 March 20X9. Its auditors finished their work on 4 June 20X9, the board authorised the financial statements for issue on 18 June 20X9, and the shareholders approved them at the annual general meeting on 30 July 20X9. What must the notes say about the authorisation of the statements?",
      options: [
        "That the shareholders approved them on 30 July 20X9",
        "That the auditors completed their work on 4 June 20X9",
        "That they were authorised at the year end, 31 March 20X9",
        "That the board authorised them for issue on 18 June 20X9"
      ],
      answer: 3,
      wrong: { 0: "The disclosure is of authorisation for issue, which here is the board's on 18 June, even though shareholders approve later.", 1: "The end of the audit is not the date of authorisation.", 2: "Statements are authorised after the year end, once prepared; the year end is not that date." },
      why: "IAS 10 requires the date the statements were authorised for issue and who gave that authorisation, so users know which events up to that date have been reflected.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: []
};
