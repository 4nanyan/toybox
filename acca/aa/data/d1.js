// ACCA AA part D1: Assertions and audit evidence. Original content (see acca/tools/FORMAT.md).
(window.ACCA_AA_DATA = window.ACCA_AA_DATA || {}).d1 = {
  lessons: {
    d1a: {
      cap: "The assertions",
      tldr: "Management asserts that transactions occurred, are complete, accurate, in the right period and account, and balances exist and are owned.",
      icon: "flag",
      points: [
        { h: "What an assertion is", t: "By preparing the financial statements, management makes **claims** (assertions) about each figure. The auditor uses them to think about **what could go wrong** and to choose tests." },
        { h: "Transactions: did it happen?", t: "**Occurrence**: recorded transactions really happened and relate to the entity. **Completeness**: every transaction that should be recorded is recorded." },
        { h: "Transactions: right amount, period, place", t: "**Accuracy**: amounts are recorded correctly. **Cut-off**: in the right period. **Classification**: in the right accounts. **Presentation**: suitably grouped and described, with clear disclosures." },
        { h: "Balances: is it there?", t: "**Existence**: assets, liabilities and equity at the year end exist. **Rights and obligations**: the entity owns or controls the assets, and the liabilities are its obligations." },
        { h: "Balances: whole and right value", t: "**Completeness**: all balances that should be recorded are. **Accuracy, valuation and allocation**: balances are at appropriate amounts, with any valuation adjustments properly recorded." },
        { h: "Balances: account and disclosure", t: "**Classification**: balances are in the proper accounts. **Presentation**: they are suitably grouped and described, and the related disclosures are relevant and understandable." },
        { h: "Direction of testing", t: "To test **overstatement** (existence, occurrence) start from the **records** and go to the evidence. To test **understatement** (completeness) start from the **source** (documents, the asset itself) and trace into the records." }
      ],
      visual: {
        kind: "compare", title: "Assertions in two groups",
        cols: ["Transactions and events", "Balances at the year end"],
        rows: [
          { h: "Real?", cells: ["Occurrence", "Existence"] },
          { h: "Everything there?", cells: ["Completeness", "Completeness"] },
          { h: "Right amount?", cells: ["Accuracy", "Accuracy, valuation and allocation"] },
          { h: "Right period?", cells: ["Cut-off", "Not a separate balance assertion"] },
          { h: "Owned or owed?", cells: ["Within occurrence", "Rights and obligations"] },
          { h: "Right place and disclosure?", cells: ["Classification, presentation", "Classification, presentation"] }
        ]
      },
      terms: [
        { t: "Assertion", d: "A claim made by management, explicitly or not, about the recognition, measurement, presentation and disclosure of items in the financial statements." },
        { t: "Occurrence", d: "The assertion that recorded transactions and events took place and relate to the entity." },
        { t: "Existence", d: "The assertion that assets, liabilities and equity interests recorded at the year end exist." },
        { t: "Completeness", d: "The assertion that everything that should have been recorded has been recorded." },
        { t: "Cut-off", d: "The assertion that transactions are recorded in the correct accounting period." },
        { t: "Rights and obligations", d: "The assertion that the entity holds or controls the rights to its assets, and that its liabilities are its obligations." }
      ],
      example: {
        scenario: "Ardvane Co sells machine parts. Its year end is 31 March. The auditor picks a sample of goods despatched notes dated 28 March to 3 April and checks which period each sale was recorded in.",
        steps: [
          "The test looks at when goods left and when the sale was recorded.",
          "A note dated 30 March whose sale was recorded in April means March sales are understated.",
          "A note dated 2 April whose sale was recorded in March means March sales are overstated.",
          "So the test addresses whether sales are in the right period."
        ],
        answer: "The test gives evidence on the cut-off assertion for revenue."
      },
      traps: [
        { wrong: "Inspecting an asset proves the company owns it.", right: "Seeing it proves existence; ownership (rights) needs documents such as title deeds or purchase invoices." },
        { wrong: "Tracing from the ledger to documents tests completeness.", right: "Ledger to documents tests occurrence or existence; documents to ledger tests completeness." },
        { wrong: "Existence applies to transactions.", right: "Existence is for balances; occurrence is its partner for transactions." }
      ],
      check: {
        q: "Which assertion says that recorded sales really took place?",
        options: ["Occurrence", "Completeness", "Classification"],
        answer: 0,
        why: "Occurrence is the assertion that recorded transactions happened and relate to the entity."
      }
    },
    d1b: {
      cap: "Ways to get evidence",
      tldr: "Evidence comes from inspection, observation, external confirmation, recalculation, reperformance, analytical procedures and enquiry.",
      icon: "search",
      points: [
        { h: "Inspection", t: "Examining **records or documents** (paper or electronic, internal or external) or physically examining a **tangible asset**, such as counting a sample of inventory." },
        { h: "Observation", t: "Watching a **process or procedure** being performed by others, such as the client's inventory count. It shows only what happened **at that time**, and people may act differently when watched." },
        { h: "External confirmation", t: "A **direct written reply** to the auditor from a **third party**, such as a bank confirmation letter or a receivables circularisation." },
        { h: "Recalculation", t: "Checking the **mathematical accuracy** of documents or records, such as recalculating depreciation or adding up the receivables ledger." },
        { h: "Reperformance", t: "The auditor **independently carries out** procedures or controls that the entity performed, such as reperforming the bank reconciliation or an ageing of receivables." },
        { h: "Analytical procedures", t: "Evaluating financial information by studying **plausible relationships** among financial and non-financial data, and investigating **unexpected** changes or differences." },
        { h: "Enquiry", t: "Seeking information from knowledgeable people, inside or outside the entity, in writing or orally. Enquiry alone is **not sufficient** evidence: it must be **corroborated**." }
      ],
      visual: {
        kind: "compare", title: "Procedures with an example",
        cols: ["What the auditor does", "Example"],
        rows: [
          { h: "Inspection", cells: ["Examines documents or assets", "Inspect title deeds for a property"] },
          { h: "Observation", cells: ["Watches a process", "Watch staff follow count instructions"] },
          { h: "External confirmation", cells: ["Gets a direct third-party reply", "Bank confirms balances to the auditor"] },
          { h: "Recalculation", cells: ["Checks arithmetic", "Recompute depreciation charge"] },
          { h: "Reperformance", cells: ["Redoes a procedure or control", "Redo the bank reconciliation"] },
          { h: "Analytical procedures", cells: ["Studies relationships in data", "Compare gross margin with last year"] },
          { h: "Enquiry", cells: ["Asks knowledgeable people", "Ask credit controller about old debts"] }
        ]
      },
      terms: [
        { t: "Inspection", d: "Examining records, documents or tangible assets." },
        { t: "Observation", d: "Watching a process or procedure being carried out by others." },
        { t: "External confirmation", d: "Audit evidence obtained as a direct written response to the auditor from a third party." },
        { t: "Recalculation", d: "Checking the mathematical accuracy of documents or records." },
        { t: "Reperformance", d: "The auditor's own independent execution of procedures or controls the entity originally performed." },
        { t: "Analytical procedures", d: "Evaluations of financial information through analysis of plausible relationships among financial and non-financial data." },
        { t: "Enquiry", d: "Seeking information, financial or non-financial, from knowledgeable persons within or outside the entity." }
      ],
      example: {
        scenario: "At Cinderfell Co's year-end audit, the auditor wants evidence over trade receivables of $2.4m.",
        steps: [
          "External confirmation: send letters to a sample of customers asking them to confirm their balance directly to the auditor.",
          "Inspection: inspect cash received after the year end for those balances.",
          "Recalculation: add up the aged receivables listing and agree it to the ledger.",
          "Enquiry, corroborated: ask the credit controller about old debts, then check correspondence."
        ],
        answer: "Different procedures each give part of the evidence; together they cover existence, valuation and accuracy."
      },
      traps: [
        { wrong: "Recalculation and reperformance are the same.", right: "Recalculation checks arithmetic; reperformance redoes a procedure or control." },
        { wrong: "A manager's answer is enough evidence.", right: "Enquiry must be corroborated by other procedures." },
        { wrong: "Observing the count proves inventory is valued correctly.", right: "Observation shows how the count was done at that time, not valuation." }
      ],
      check: {
        q: "A bank replying directly to the auditor about the client's balances is an example of:",
        options: ["enquiry", "external confirmation", "observation"],
        answer: 1,
        why: "A direct written response from a third party to the auditor is an external confirmation."
      }
    },
    d1c: {
      cap: "Good enough evidence",
      tldr: "Evidence must be sufficient (enough of it) and appropriate (relevant to the assertion and reliable), judged against risk and its source.",
      icon: "scale",
      points: [
        { h: "Sufficient and appropriate", t: "**Sufficiency** is the **quantity** of evidence. **Appropriateness** is its **quality**: how **relevant** and **reliable** it is. More good evidence does not make up for poor-quality evidence." },
        { h: "What drives sufficiency", t: "More evidence is needed where the **risk of material misstatement** is higher, where **materiality** is lower, or where the evidence available is of **lower quality**." },
        { h: "Relevance", t: "Evidence is relevant when it addresses the **assertion** being tested and the right **direction** (overstatement or understatement). Evidence for one assertion does not cover another." },
        { h: "Source", t: "Evidence from **independent sources outside** the entity is more reliable than evidence from inside it. Internal evidence is more reliable when **controls** over it are **effective**." },
        { h: "How obtained", t: "Evidence the auditor obtains **directly** (observing, recalculating) is more reliable than evidence obtained **indirectly** or by inference (asking how a control works)." },
        { h: "Form", t: "**Documentary** evidence, on paper or electronic, is more reliable than **oral** evidence. **Original** documents are more reliable than photocopies or scans." },
        { h: "Consistency", t: "Consistent evidence from **different sources** gives more assurance. If evidence **conflicts** or seems doubtful, the auditor must do more work to resolve it." }
      ],
      visual: {
        kind: "scale", title: "From weaker to stronger evidence",
        left: { h: "Weaker", t: "Oral, internal, copied, obtained indirectly" },
        right: { h: "Stronger", t: "Written, external, original, obtained by the auditor" },
        marks: [{ at: 10, h: "Manager's verbal answer" }, { at: 40, h: "Client-made schedule" }, { at: 70, h: "Supplier invoice in client files" }, { at: 95, h: "Bank letter sent to auditor" }]
      },
      terms: [
        { t: "Sufficiency", d: "The measure of the quantity of audit evidence." },
        { t: "Appropriateness", d: "The measure of the quality of audit evidence: its relevance and reliability." },
        { t: "Relevance", d: "How well evidence relates to the purpose of the procedure and the assertion being tested." },
        { t: "Reliability", d: "How far evidence can be trusted, depending on its source, nature and how it was obtained." }
      ],
      example: {
        scenario: "For Emberlyn Co's payables, the auditor holds: a supplier statement sent by the supplier directly to the auditor; a copy of the same statement from the client's file; and the purchase ledger clerk's word that the balance is right.",
        steps: [
          "Statement sent directly by the supplier: external, written, original, obtained directly: the most reliable.",
          "Copy from the client's file: external in origin but held by the client and copied: less reliable.",
          "The clerk's word: oral and internal: the least reliable; it needs corroboration.",
          "Relevance: a supplier statement helps test completeness of payables, which matters most for liabilities."
        ],
        answer: "Rank: direct supplier statement, then client-held copy, then the clerk's oral assurance."
      },
      traps: [
        { wrong: "More evidence always fixes doubtful evidence.", right: "Quantity cannot make up for poor quality." },
        { wrong: "External evidence is always reliable.", right: "It is generally more reliable, but the auditor still considers the source's knowledge and independence." },
        { wrong: "Evidence on existence also proves completeness.", right: "Each assertion needs relevant evidence; direction matters." }
      ],
      check: {
        q: "Which is generally the most reliable evidence?",
        options: ["A manager's verbal explanation", "A photocopy of a supplier invoice", "A confirmation sent by a bank to the auditor"],
        answer: 2,
        why: "Written evidence from an independent third party sent directly to the auditor is the most reliable."
      }
    }
  },
  questions: [
    // d1a: assertions
    {
      id: "d1a-01", o: "d1a", type: "match", marks: 2, diff: 1,
      stem: "Match each description to the assertion it describes.",
      rows: [
        "Recorded transactions took place and relate to the entity",
        "Transactions are recorded in the correct accounting period",
        "The entity owns or controls the assets recorded"
      ],
      cols: ["Occurrence", "Cut-off", "Rights and obligations"],
      answer: [0, 1, 2],
      why: "Occurrence is about whether transactions happened; cut-off is about the period; rights and obligations is about ownership of assets and the entity's own liabilities.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-02", o: "d1a", type: "mc", marks: 2, diff: 1,
      stem: "The auditor of Gildercrest Co selects machines from the non-current asset register and inspects each one on the factory floor. Which assertion does this test mainly address?",
      options: ["Completeness", "Existence", "Rights and obligations", "Classification"],
      answer: 1,
      wrong: { 0: "Completeness would need testing from the floor to the register.", 2: "Seeing a machine does not show who owns it.", 3: "Classification is about which account an item is in." },
      why: "Starting from the register and finding the asset tests whether recorded assets exist: the existence assertion.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-03", o: "d1a", type: "mc", marks: 2, diff: 2,
      stem: "The auditor selects machines on the factory floor and checks that each is recorded in the non-current asset register. Which assertion does this test?",
      options: ["Existence", "Valuation", "Completeness", "Occurrence of sales"],
      answer: 2,
      wrong: { 0: "Existence is tested from the register to the asset.", 1: "Finding the asset in the register does not test its value.", 3: "Occurrence relates to transactions, not year-end assets." },
      why: "Starting from the physical asset and tracing it into the records checks that everything that exists is recorded: completeness.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-04", o: "d1a", type: "mc", marks: 2, diff: 1,
      stem: "Inspecting the title deeds of a warehouse shown in the statement of financial position gives evidence mainly about ________.\nWhich words correctly complete this sentence?",
      options: ["cut-off of transactions", "completeness of balances", "classification of balances", "rights and obligations"],
      answer: 3,
      wrong: { 0: "Cut-off concerns the period in which transactions are recorded.", 1: "Completeness would need a test from the source into the records.", 2: "Classification concerns the account used." },
      why: "Title deeds show who legally owns the property, so they address the rights and obligations assertion.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-05", o: "d1a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are assertions about account balances at the period end?",
      options: ["Existence", "Occurrence", "Cut-off", "Rights and obligations", "Authorisation"],
      answer: [0, 3],
      wrong: { 1: "Occurrence is an assertion about transactions and events.", 2: "Cut-off is an assertion about transactions and events.", 4: "Authorisation is a control objective, not a financial statement assertion." },
      why: "Balance assertions are existence, rights and obligations, completeness, accuracy valuation and allocation, classification and presentation.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-06", o: "d1a", type: "mc", marks: 2, diff: 2,
      stem: "Ivorstone Co recorded the purchase of office furniture as repairs expense. Which assertion has failed?",
      options: ["Occurrence", "Classification", "Cut-off", "Existence"],
      answer: 1,
      wrong: { 0: "The purchase did happen, so occurrence holds.", 2: "Nothing suggests the wrong period.", 3: "Existence is a balance assertion, and the furniture exists." },
      why: "The transaction is real and in the right period but recorded in the wrong account: a failure of the classification assertion.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-07", o: "d1a", type: "mc", marks: 2, diff: 2,
      stem: "The auditor of Jasperleigh Co traces a sample of goods despatched notes to sales invoices and then to the sales ledger. Which assertion is this test designed to address?",
      options: ["Completeness of sales", "Occurrence of sales", "Existence of receivables", "Rights over receivables"],
      answer: 0,
      wrong: { 1: "Occurrence is tested from the ledger back to despatch notes.", 2: "Existence of receivables is usually tested by confirmation or after-date cash.", 3: "Rights are not tested by tracing despatch notes." },
      why: "Starting from evidence that goods went out and tracing into the ledger checks that every sale made was recorded: completeness.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-08", o: "d1a", type: "match", marks: 2, diff: 2,
      stem: "Kelderby Co's auditor plans these tests. Does each test the completeness assertion?",
      rows: [
        "Review payments made after the year end for unrecorded liabilities",
        "Vouch a sample of sales ledger entries to despatch notes",
        "Reconcile supplier statements to purchase ledger balances",
        "Agree a sample of register assets to the physical asset"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "After-date payments and supplier statements reveal liabilities that were left out: completeness. Ledger to despatch notes tests occurrence, and register to asset tests existence.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-09", o: "d1a", type: "mc", marks: 2, diff: 3,
      stem: "Mossgrave Co's inventory includes slow-moving lines that may now sell for less than cost. The auditor compares cost with prices achieved after the year end. Which assertion is being tested?",
      options: ["Existence", "Completeness", "Accuracy, valuation and allocation", "Rights and obligations"],
      answer: 2,
      wrong: { 0: "Post year-end prices do not show whether items exist.", 1: "The test does not search for unrecorded items.", 3: "Selling prices say nothing about ownership." },
      why: "Inventory is valued at the lower of cost and net realisable value. Comparing cost with later selling prices tests whether it is at an appropriate amount.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-10", o: "d1a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. Testing from the accounting records to source documents gives evidence on occurrence or existence.\n2. Testing from source documents to the accounting records gives evidence on completeness.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: tracing from the source finds omissions.", 1: "Statement 1 is also correct: vouching from records finds items that should not be there.", 3: "Both statements describe directional testing correctly." },
      why: "Vouching from records to evidence tests for overstatement (occurrence, existence); tracing from source to records tests for understatement (completeness).",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-11", o: "d1a", type: "mc", marks: 2, diff: 1,
      stem: "Which assertion is concerned with whether amounts relating to recorded transactions have been recorded correctly?",
      options: ["Accuracy", "Occurrence", "Classification", "Presentation"],
      answer: 0,
      wrong: { 1: "Occurrence is whether the transaction happened.", 2: "Classification is whether it is in the right account.", 3: "Presentation is about grouping, description and disclosure." },
      why: "Accuracy is the assertion that amounts and other data for recorded transactions have been recorded appropriately.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-12", o: "d1a", type: "mc", marks: 2, diff: 3,
      stem: "Orvinth Co has included in its year-end inventory $60,000 of goods that it holds on consignment from a supplier, which still owns them until Orvinth sells them. Which assertion for inventory has failed?",
      options: ["Existence", "Cut-off", "Rights and obligations", "Completeness"],
      answer: 2,
      wrong: { 0: "The goods are physically in Orvinth's warehouse, so they exist.", 1: "No movement of goods across the year end is described.", 3: "Too much is included, not too little." },
      why: "Inventory should include only goods the entity owns or controls. Consignment goods still belong to the supplier, so including them breaks the rights and obligations assertion.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-13", o: "d1a", type: "mc", marks: 2, diff: 2,
      stem: "The financial statements of Pellwin Co combine a material bank loan due in two months with non-current loans, and the note on loan terms is unclear. Which assertion has failed?",
      options: ["Existence", "Completeness", "Rights and obligations", "Classification"],
      answer: 3,
      wrong: { 0: "The loan exists.", 1: "The loan has been recorded.", 2: "The loan is the company's own obligation." },
      why: "A loan due within a year should be classified as current. Recording it with non-current loans is a classification failure; the unclear note also raises a presentation issue.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-14", o: "d1a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT an assertion about classes of transactions and events?",
      options: ["Occurrence", "Cut-off", "Existence", "Accuracy"],
      answer: 2,
      wrong: { 0: "Occurrence is a transactions assertion.", 1: "Cut-off is a transactions assertion.", 3: "Accuracy is a transactions assertion." },
      why: "Existence is an assertion about account balances at the period end. The matching transactions assertion is occurrence.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-15", o: "d1a", type: "mc", marks: 2, diff: 3,
      stem: "Quenby Mills Co ordered $45,000 of goods in December, but they were delivered and invoiced on 2 January. It recorded them as a December purchase and liability. Its year end is 31 December. Which assertion for purchases is affected?",
      options: ["Cut-off", "Completeness", "Classification", "Rights and obligations"],
      answer: 0,
      wrong: { 1: "The purchase is not missing; it is in the wrong period.", 2: "It is in the right account, purchases.", 3: "The liability will be the company's obligation in January." },
      why: "The purchase is real, but it took place in January. Recording it in December puts it in the wrong period, overstating the year's purchases and payables: cut-off.",
      rev: ['solve', 'fact']
    },
    // d1b: procedures
    {
      id: "d1b-01", o: "d1b", type: "match", marks: 2, diff: 1,
      stem: "Match each procedure to its type.",
      rows: [
        "Recompute the depreciation charge for the year",
        "Watch warehouse staff carry out the year-end count",
        "Receive a letter from the bank confirming balances",
        "Ask the sales manager about returns after the year end"
      ],
      cols: ["Recalculation", "Observation", "External confirmation", "Enquiry"],
      answer: [0, 1, 2, 3],
      why: "Recomputing figures is recalculation; watching a process is observation; a third party's direct written reply is external confirmation; asking people is enquiry.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-02", o: "d1b", type: "mc", marks: 2, diff: 1,
      stem: "The auditor independently carries out the client's bank reconciliation to see whether the same result is reached. This procedure is called ________.\nWhich word correctly completes this sentence?",
      options: ["recalculation", "inspection", "reperformance", "observation"],
      answer: 2,
      wrong: { 0: "Recalculation checks the arithmetic of a document, not the whole procedure.", 1: "Inspection examines documents or assets.", 3: "Observation watches others perform a process." },
      why: "Reperformance is the auditor's independent execution of a procedure or control the entity performed, such as a bank reconciliation.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-03", o: "d1b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is a limitation of observation as an audit procedure?",
      options: [
        "It gives no evidence about how a process is performed",
        "Its evidence relates only to the time it was made",
        "It may be used only for inventory counts",
        "It is always less reliable than enquiry"
      ],
      answer: 1,
      wrong: { 0: "Observation does show how a process was performed while watched.", 2: "It can be used for any process, such as cash handling.", 3: "Seeing for oneself is generally more reliable than being told." },
      why: "Observation shows what happened while the auditor watched; staff may behave differently when observed, and it says nothing about other times.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-04", o: "d1b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are examples of inspection?",
      options: [
        "Examining a lease agreement for its terms",
        "Watching the payroll clerk distribute pay slips",
        "Physically examining a sample of motor vehicles",
        "Asking the finance director about legal claims",
        "Comparing this year's gross margin with last year's"
      ],
      answer: [0, 2],
      wrong: { 1: "Watching a process is observation.", 3: "Asking is enquiry.", 4: "Comparing ratios is an analytical procedure." },
      why: "Inspection covers examining records and documents, such as a lease, and physically examining tangible assets, such as vehicles.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-05", o: "d1b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. Enquiry alone does not normally give sufficient appropriate evidence.\n2. A written reply from management is an external confirmation.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: management is not a third party.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: enquiry must be corroborated." },
      why: "Enquiry is used throughout the audit but must be backed by other procedures. An external confirmation comes from a third party outside the entity, not from management.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-06", o: "d1b", type: "mc", marks: 2, diff: 1,
      stem: "Comparing this year's payroll cost with last year's, allowing for pay rises and staff numbers, is an example of ________.\nWhich words correctly complete this sentence?",
      options: ["external confirmation", "reperformance", "inspection", "analytical procedures"],
      answer: 3,
      wrong: { 0: "No third party is involved.", 1: "Reperformance redoes a procedure or control.", 2: "Inspection examines documents or assets." },
      why: "Analytical procedures evaluate financial information through plausible relationships between financial and non-financial data, such as staff numbers and pay rates.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-07", o: "d1b", type: "mc", marks: 2, diff: 2,
      stem: "The auditor of Rothwyn Co sends letters to a sample of customers asking them to reply directly to the auditor with their balance at the year end. Which procedure is this?",
      options: ["Enquiry", "Inspection", "External confirmation", "Recalculation"],
      answer: 2,
      wrong: { 0: "Enquiry seeks information but is not a direct written third-party reply.", 1: "Inspection examines documents already held.", 3: "Recalculation checks arithmetic." },
      why: "A receivables circularisation asks third parties to reply in writing directly to the auditor: external confirmation.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-08", o: "d1b", type: "match", marks: 2, diff: 2,
      stem: "Is each of the following an example of recalculation?",
      rows: [
        "Adding up the aged receivables listing",
        "Checking the interest charge equals loan times rate",
        "Watching cash being banked",
        "Asking the accountant how accruals were calculated"
      ],
      cols: ["Yes", "No"],
      answer: [0, 0, 1, 1],
      why: "Casting a listing and recomputing interest check mathematical accuracy: recalculation. Watching is observation and asking is enquiry.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-09", o: "d1b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is the best description of reperformance?",
      options: [
        "Checking the arithmetic of a schedule",
        "Watching staff perform a control",
        "Asking staff how a control works",
        "Independently executing a control the entity performed"
      ],
      answer: 3,
      wrong: { 0: "That is recalculation.", 1: "That is observation.", 2: "That is enquiry." },
      why: "Reperformance means the auditor carries out the procedure or control again, independently, such as reperforming a credit check on a sample of orders.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-10", o: "d1b", type: "mc", marks: 2, diff: 3,
      stem: "Sarnford Co's auditor attends the inventory count and test-counts a sample of items from the count sheets to the shelves. Which procedure and assertion are involved?",
      options: [
        "Inspection, for existence of inventory",
        "Observation, for valuation of inventory",
        "Inspection, for completeness of inventory",
        "Enquiry, for existence of inventory"
      ],
      answer: 0,
      wrong: { 1: "Counting items is inspection, and counting does not test valuation.", 2: "Sheets to shelves tests existence; shelves to sheets would test completeness.", 3: "Test-counting is not asking anyone." },
      why: "Physically examining items is inspection of tangible assets. Starting from the count sheets and finding the items tests that recorded inventory exists.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-11", o: "d1b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following procedures involve getting information from a party outside the entity?",
      options: [
        "A bank confirmation letter",
        "Recalculating the tax charge",
        "A reply from a solicitor about a legal claim, sent to the auditor",
        "Reperforming the receivables ageing",
        "Observing the inventory count"
      ],
      answer: [0, 2],
      wrong: { 1: "Recalculation uses the client's own figures.", 3: "Reperformance uses the client's own records.", 4: "Observation watches the client's staff." },
      why: "Banks and solicitors are third parties; their direct replies to the auditor are external confirmations.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-12", o: "d1b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is an example of enquiry?",
      options: [
        "Asking the credit controller about doubtful debts",
        "Reading the minutes of board meetings held in the year",
        "Recomputing the payroll for one employee",
        "Counting petty cash"
      ],
      answer: 0,
      wrong: { 1: "Reading minutes is inspection of a document.", 2: "Recomputing payroll is recalculation.", 3: "Counting cash is inspection of an asset." },
      why: "Enquiry is seeking information from knowledgeable people, such as asking the credit controller about doubtful debts.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-13", o: "d1b", type: "mc", marks: 2, diff: 3,
      stem: "Consider these statements.\n1. Physically inspecting a vehicle gives good evidence that the company owns it.\n2. Analytical procedures can be used as substantive procedures.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: inspecting the vehicle shows existence, not ownership.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: substantive analytical procedures are a recognised test." },
      why: "Seeing an asset proves it exists; ownership needs documents such as registration or purchase invoices. Analytical procedures are used at planning, as substantive tests and at the end of the audit.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-14", o: "d1b", type: "mc", marks: 2, diff: 2,
      stem: "Which procedure would the auditor of Tamberlyn Co use to test the arithmetical accuracy of the year-end accruals schedule?",
      options: ["Observation", "Recalculation", "External confirmation", "Enquiry"],
      answer: 1,
      wrong: { 0: "Observation watches a process.", 2: "Confirmation asks third parties, not the arithmetic.", 3: "Asking does not check the arithmetic." },
      why: "Recalculation, such as casting the schedule and recomputing each accrual, checks mathematical accuracy.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-15", o: "d1b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following procedures is LEAST likely to give sufficient appropriate evidence on its own?",
      options: [
        "A bank confirmation letter",
        "Inspecting a signed contract",
        "Recalculating the depreciation charge for the year on each asset",
        "Asking the managing director about legal claims"
      ],
      answer: 3,
      wrong: { 0: "A bank letter is strong, external, written evidence.", 1: "A signed contract is documentary evidence.", 2: "Recalculation is evidence the auditor generates directly." },
      why: "Enquiry of management alone is not sufficient evidence: the answer must be corroborated, for example by inspecting legal correspondence and board minutes.",
      rev: ['solve', 'fact']
    },
    // d1c: sufficient and appropriate evidence
    {
      id: "d1c-01", o: "d1c", type: "match", marks: 2, diff: 1,
      stem: "Match each term to what it measures.",
      rows: ["Sufficiency", "Appropriateness"],
      cols: ["Quantity of evidence", "Quality of evidence"],
      answer: [0, 1],
      why: "Sufficiency is the quantity of evidence; appropriateness is its quality, meaning its relevance and reliability.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-02", o: "d1c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is generally the most reliable audit evidence?",
      options: [
        "A photocopy of a supplier invoice from the client's file",
        "A verbal explanation from the purchasing manager",
        "A list of balances printed by the client",
        "A statement sent directly to the auditor by the supplier"
      ],
      answer: 3,
      wrong: { 0: "A copy held by the client is less reliable than an original sent directly.", 1: "Oral internal evidence is the weakest form.", 2: "An internal printout depends on the client's controls." },
      why: "Written evidence from an independent third party, sent directly to the auditor, is the most reliable: external, documentary, original and obtained directly.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-03", o: "d1c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following would increase the amount of evidence the auditor needs for an area?",
      options: [
        "A higher assessed risk of material misstatement",
        "Strong controls that tests show work well",
        "A lower materiality level for the area",
        "Evidence mainly from independent third parties",
        "A small, simple balance"
      ],
      answer: [0, 2],
      wrong: { 1: "Effective controls reduce the substantive evidence needed.", 3: "High-quality evidence reduces the quantity needed.", 4: "A small, simple balance needs less evidence." },
      why: "Higher risk and lower materiality both mean smaller errors matter or are more likely, so more evidence is needed to reduce audit risk.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-04", o: "d1c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. Obtaining more evidence can make up for evidence of poor quality.\n2. Evidence from within the entity is more reliable when its controls are effective.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: quantity does not compensate for poor quality.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: good controls make internal records more trustworthy." },
      why: "More of a poor kind of evidence is still poor. Internal evidence is more reliable where the controls over its preparation and keeping are effective.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-05", o: "d1c", type: "mc", marks: 2, diff: 2,
      stem: "The auditor of Ulverdale Co confirms a sample of receivables balances. Which assertion does this evidence NOT give good support for?",
      options: [
        "Existence of receivables",
        "Rights over receivables",
        "Recoverability of receivables",
        "Accuracy of the balances confirmed"
      ],
      answer: 2,
      wrong: { 0: "A customer confirming a balance supports existence.", 1: "Confirming the debt is owed to the entity supports rights.", 3: "Agreeing the amount supports accuracy." },
      why: "A customer may agree it owes the amount but still be unable to pay. Recoverability needs other evidence, such as cash received after the year end.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-06", o: "d1c", type: "mc", marks: 2, diff: 1,
      stem: "Evidence is ________ when it relates to the assertion being tested and the direction of the test.\nWhich word correctly completes this sentence?",
      options: ["sufficient", "relevant", "reliable", "material"],
      answer: 1,
      wrong: { 0: "Sufficiency is about quantity.", 2: "Reliability is about how far evidence can be trusted.", 3: "Materiality is about the size or nature of misstatements." },
      why: "Relevance is about whether evidence addresses the purpose of the test: the right assertion and the right direction.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-07", o: "d1c", type: "match", marks: 2, diff: 2,
      stem: "For each pair, is the first item generally more reliable than the second?",
      rows: [
        "An original contract / a scanned copy of it",
        "The finance director's spoken assurance / a written bank letter",
        "The auditor's own recalculation / the client's calculation",
        "A client-prepared schedule / an external supplier statement"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "Originals beat copies and the auditor's own work beats the client's. Oral internal assurance and client schedules are weaker than written external evidence.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-08", o: "d1c", type: "mc", marks: 2, diff: 3,
      stem: "To test the completeness of Vantrell Co's trade payables, which source of evidence is most relevant?",
      options: [
        "A sample of balances on the purchase ledger, vouched to invoices",
        "Supplier statements reconciled to the purchase ledger",
        "A list of payables printed by the client",
        "The finance director's written statement that payables are complete"
      ],
      answer: 1,
      wrong: { 0: "Ledger to invoices tests existence, not completeness.", 2: "A client listing does not show what was left out.", 3: "A written representation cannot replace other evidence that is available." },
      why: "Supplier statements come from outside and show what suppliers say is owed, including items missing from the ledger, so they test completeness.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-09", o: "d1c", type: "mc", marks: 2, diff: 2,
      stem: "Why is evidence the auditor obtains directly more reliable than evidence obtained indirectly?",
      options: [
        "It is always cheaper to obtain",
        "It is never wrong",
        "Others cannot bias or alter it",
        "It always covers every assertion"
      ],
      answer: 2,
      wrong: { 0: "Cost does not affect reliability.", 1: "No evidence is certain; audit gives reasonable assurance.", 3: "Each piece of evidence covers particular assertions only." },
      why: "Evidence that passes through other people can be changed, mistaken or biased. Evidence the auditor gathers personally avoids that step.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-10", o: "d1c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following make audit evidence more reliable?",
      options: [
        "It comes from an independent source outside the entity",
        "It is oral rather than written",
        "It is an original document rather than a copy",
        "It is prepared by the staff whose work is being tested",
        "It is obtained by inference rather than directly"
      ],
      answer: [0, 2],
      wrong: { 1: "Written evidence is more reliable than oral.", 3: "Evidence prepared by those being tested is less reliable.", 4: "Direct evidence is more reliable than inference." },
      why: "Independent external sources and original documents are both generally more reliable forms of evidence.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-11", o: "d1c", type: "mc", marks: 2, diff: 3,
      stem: "The sales director of Wrenhurst Co tells the auditor that a major customer has paid its year-end balance in full, but the bank statements after the year end show no such receipt. What should the auditor do?",
      options: [
        "Accept the director's explanation, as he knows the customer",
        "Ignore the bank statements, as they are dated after the year end",
        "Report a qualified opinion straight away",
        "Investigate the conflict and obtain further evidence"
      ],
      answer: 3,
      wrong: { 0: "Oral internal evidence is weaker than bank statements and conflicts with them.", 1: "Post year-end evidence is relevant to recoverability.", 2: "It is too early to modify the opinion before investigating." },
      why: "When evidence from different sources conflicts, the auditor must resolve it with more procedures, such as confirming with the customer, before reaching a conclusion.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-12", o: "d1c", type: "mc", marks: 2, diff: 2,
      stem: "Which factor would allow the auditor to obtain less substantive evidence in an area?",
      options: [
        "Management has a history of aggressive accounting",
        "Its controls were tested and work",
        "The balance is close to materiality",
        "The area involves complex estimates"
      ],
      answer: 1,
      wrong: { 0: "Aggressive accounting raises risk and the evidence needed.", 2: "Being close to materiality means less room for error.", 3: "Complex estimates raise risk." },
      why: "Evidence that controls work lowers the assessed risk of material misstatement, so less substantive evidence is needed.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-13", o: "d1c", type: "mc", marks: 2, diff: 3,
      stem: "Consider these statements.\n1. Evidence that inventory exists also shows that it is complete.\n2. Consistent evidence from different sources gives more assurance than one item alone.\nWhich of the statements is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: existence and completeness are tested in opposite directions.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: corroboration strengthens evidence." },
      why: "Evidence must be relevant to the assertion; existence tests do not find unrecorded items. Agreement between independent sources raises assurance.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-14", o: "d1c", type: "match", marks: 2, diff: 2,
      stem: "Does each feature affect the sufficiency or the appropriateness of evidence?",
      rows: [
        "The number of items in a sample",
        "Whether evidence comes from a third party",
        "Whether evidence addresses the assertion tested",
        "How many months' bank statements are checked"
      ],
      cols: ["Sufficiency", "Appropriateness"],
      answer: [0, 1, 1, 0],
      why: "Sample size and months checked concern how much evidence there is. Source and relevance to the assertion concern its quality.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1c-15", o: "d1c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is the LEAST reliable source of evidence on the existence of a bank balance?",
      options: [
        "A bank confirmation letter sent to the auditor",
        "The client's own bank reconciliation",
        "Original bank statements received by the client",
        "Online banking records viewed by the auditor with the client"
      ],
      answer: 1,
      wrong: { 0: "A direct third-party confirmation is the strongest evidence.", 2: "Bank statements originate from the bank, an external source.", 3: "Viewing the bank's own records directly is strong evidence." },
      why: "The reconciliation is prepared internally by the client and depends on its controls, so it is weaker than evidence that comes from the bank.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-d1-01", area: "d", o: ["d1a", "d1b", "d1c"],
      scenario: "Xandor Tiles Co makes ceramic tiles and has a year end of 30 June. Its inventory is $3.1m and trade receivables $2.2m. The audit manager, Priya Lanchester, has planned the following work. At the year-end count the team will test-count items from the count sheets to the warehouse and from the warehouse to the sheets. Goods despatched notes from the last five days of June and the first five of July will be matched to the period in which the sales were recorded. A sample of customers will be asked to confirm their balances directly to the audit firm, and cash received after the year end will be inspected. The finance director has said that all slow-moving tiles have been written down; Priya plans to compare the cost of a sample of lines with their July selling prices.",
      items: [
        {
          id: "mtq-d1-01-1", type: "match", marks: 2, diff: 2,
          stem: "Match each count procedure to the assertion it mainly tests.",
          rows: [
            "Count sheets to warehouse",
            "Warehouse to count sheets"
          ],
          cols: ["Existence", "Completeness"],
          answer: [0, 1],
          why: "Starting from the records and finding the item tests existence; starting from the physical item and finding it in the records tests completeness.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d1-01-2", type: "mc", marks: 2, diff: 1,
          stem: "Which assertion does matching despatch notes from either side of 30 June to the period of the sale test?",
          options: ["Occurrence", "Cut-off", "Classification", "Rights and obligations"],
          answer: 1,
          wrong: { 0: "Occurrence asks whether recorded sales happened at all.", 2: "Classification asks about the account, not the period.", 3: "Rights and obligations is a balance assertion about ownership." },
          why: "Checking that sales are recorded in the period in which goods left the warehouse tests cut-off.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d1-01-3", type: "mc", marks: 2, diff: 2,
          stem: "Customers' replies to the auditor about their balances are an example of which procedure?",
          options: ["Enquiry", "Inspection of documents", "Reperformance", "External confirmation"],
          answer: 3,
          wrong: { 0: "Enquiry is not a direct written reply from a third party.", 1: "Inspection examines documents the client holds.", 2: "Reperformance redoes a procedure the entity performed." },
          why: "A direct written reply to the auditor from a third party is an external confirmation.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d1-01-4", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO statements about the receivables work are correct?",
          options: [
            "Confirmations give good evidence that the balances exist",
            "Confirmations alone prove the balances will be paid",
            "Cash received after the year end supports the recoverability of balances",
            "Confirmations are less reliable than the client's own listing",
            "After-date cash is irrelevant because it falls in the next year"
          ],
          answer: [0, 2],
          wrong: { 1: "A customer can confirm a debt it cannot pay.", 3: "Direct third-party replies are more reliable than client listings.", 4: "Later receipts are evidence about year-end recoverability." },
          why: "Confirmations support existence and rights; recoverability is better shown by cash received after the year end.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d1-01-5", type: "mc", marks: 2, diff: 3,
          stem: "Why is Priya right not to rely only on the finance director's statement about slow-moving tiles?",
          options: [
            "Oral evidence from management needs corroborating",
            "The finance director is not allowed to speak to the auditor",
            "Slow-moving inventory need not be written down",
            "Selling prices after the year end cannot be used"
          ],
          answer: 0,
          wrong: { 1: "Management is a normal source of enquiry.", 2: "Inventory must be at the lower of cost and net realisable value.", 3: "Post year-end prices are good evidence of net realisable value." },
          why: "Enquiry of management is internal and oral, so it needs corroboration; comparing cost with later selling prices tests valuation directly.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
