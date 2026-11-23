// ACCA AA part D5: Data analytics and audit software. Original content (see acca/tools/FORMAT.md).
(window.ACCA_AA_DATA = window.ACCA_AA_DATA || {}).d5 = {
  lessons: {
    d5a: {
      cap: "CAATs and analytics",
      tldr: "Audit software analyses the client's data for substantive testing; test data runs dummy items through its system to test controls.",
      icon: "cpu",
      points: [
        { h: "CAATs", t: "**Computer-assisted audit techniques** use computers to carry out audit work. The two classic kinds are **audit software** and **test data**; modern **data analytics** tools grow out of audit software." },
        { h: "Audit software", t: "Programs the auditor runs on a **copy of the client's data** to analyse it. Used mainly for **substantive procedures**: recalculating, extracting, sorting and comparing records." },
        { h: "What it can do", t: "Cast and **recalculate** ledgers, ageing and depreciation; **select samples**; **stratify** a population; find **gaps and duplicates** in sequences; list items over credit limits or with no movement; match two files." },
        { h: "Test data", t: "The auditor enters **dummy transactions**, valid and invalid, into the client's system and checks the results. It is a **test of controls**: does the system reject an order over the credit limit or an unknown supplier code?" },
        { h: "Live or dead", t: "**Live** test data goes through the client's normal processing run, so it must be agreed in advance and **reversed** afterwards. **Dead** test data runs outside normal processing, on a copy of the programs." },
        { h: "Data analytics", t: "Software that examines **whole populations** and shows patterns, trends and outliers, often as charts. Common uses: **journal testing** for management override, three-way matching of orders, deliveries and invoices, and analytical review." },
        { h: "Direction matters", t: "Audit software still follows the assertion. Matching **despatch notes to invoices** finds unbilled sales (**completeness**); matching **invoices to despatch notes** finds invoices with no delivery (**occurrence**)." },
        { h: "Judgement stays human", t: "Software produces **exceptions**; the auditor still investigates them and judges matters such as whether an allowance or a provision is reasonable." }
      ],
      visual: {
        kind: "compare", title: "The two classic CAATs",
        cols: ["Audit software", "Test data"],
        rows: [
          { h: "What it uses", cells: ["The client's real data", "Dummy transactions"] },
          { h: "Kind of test", cells: ["Mainly substantive procedures", "Tests of controls"] },
          { h: "Where it runs", cells: ["On a copy of the files", "Through the client's system"] },
          { h: "Example", cells: ["List debts over 90 days old", "Enter an order over the limit"] },
          { h: "Main care", cells: ["Data extracted is complete", "Reverse any live entries"] }
        ]
      },
      terms: [
        { t: "Computer-assisted audit techniques (CAATs)", d: "Ways of using a computer to carry out audit procedures, mainly audit software and test data." },
        { t: "Audit software", d: "Programs the auditor uses to read, analyse and test the client's computer data." },
        { t: "Test data", d: "Dummy transactions the auditor puts through the client's system to see whether its controls work." },
        { t: "Data analytics", d: "Analysing whole sets of data to find patterns, trends and unusual items, often shown as charts." },
        { t: "Stratification", d: "Splitting a population into groups, such as by value, so each group can be tested in its own way." }
      ],
      example: {
        scenario: "Ellerby Ltd has 6,000 customer accounts. The auditor of Ellerby obtains a copy of its year-end receivables file and wants evidence on valuation, and on whether the credit limit control worked during the year.",
        steps: [
          "Valuation: run audit software to age every balance and list those over 90 days old for review of after-date cash.",
          "Also use the software to list every balance above its credit limit: a sign the control failed and a debt may be doubtful.",
          "Control: with the client's agreement, enter a dummy order that breaks a customer's limit and see whether the system blocks it.",
          "Reverse the dummy order afterwards if it went through a live run."
        ],
        answer: "Audit software gives substantive evidence on valuation across all 6,000 accounts; test data tests the credit limit control itself."
      },
      traps: [
        { wrong: "Test data analyses the client's real records.", right: "Test data is made-up transactions put through the system; audit software analyses real records." },
        { wrong: "Audit software only tests controls.", right: "It is mainly used for substantive procedures, such as recalculation and extraction." },
        { wrong: "Software output needs no follow-up.", right: "Every exception it lists still has to be investigated by the auditor." },
        { wrong: "Any matching test proves completeness.", right: "The direction of the match decides the assertion, as with manual tests." }
      ],
      check: {
        q: "An auditor enters a dummy purchase invoice with an invalid supplier code to see if it is rejected. This is:",
        options: ["audit software", "test data", "an analytical procedure"],
        answer: 1,
        why: "Dummy transactions put through the client's system to see whether a control works are test data, a test of controls."
      }
    },
    d5b: {
      cap: "Weighing up the tools",
      tldr: "Automated tools test whole populations fast and cheaply once set up, but cost time, skills and care with data at the start.",
      icon: "scale",
      points: [
        { h: "Whole populations", t: "Software can test **100%** of transactions, not a sample, so sampling risk falls and **unusual items** are less likely to be missed." },
        { h: "Speed and cost", t: "Once written, routines run **quickly** and can be **reused** in later years, so a high first-year cost can pay back over time." },
        { h: "Testing the system", t: "The auditor can test controls **inside** the computer system rather than only around it, and test a large volume of processing **consistently**." },
        { h: "Independence", t: "The auditor runs the work on its own copy of the data, so it relies less on **client staff** and frees audit time for **judgement** areas." },
        { h: "Set-up cost", t: "Designing and testing routines takes **time and money**, especially in the first year or when the client's system is **bespoke** or **changes**." },
        { h: "Skills and access", t: "The team may need **IT specialists** and training. The client must allow **access** to its systems and data in a usable form." },
        { h: "Data quality", t: "Results are only as good as the data. The auditor checks the extract is **complete and accurate**, for example by reconciling its total to the general ledger." },
        { h: "Security and exceptions", t: "Client data held by the firm must be kept **confidential and secure**. Testing every item can produce **many exceptions** to follow up, and live test data risks **corrupting** records." }
      ],
      visual: {
        kind: "scale", title: "Is an automated tool worth it?",
        left: { h: "Benefits", t: "Whole population, speed, reuse, independence from staff" },
        right: { h: "Challenges", t: "Set-up cost, skills, access, data quality, security" },
        marks: [
          { at: 20, h: "Large, stable, computerised client" },
          { at: 80, h: "Small client with few records" }
        ]
      },
      terms: [
        { t: "Data integrity", d: "Whether data is complete and accurate, so that results drawn from it can be trusted." },
        { t: "Sampling risk", d: "The risk that the auditor's conclusion from a sample differs from the one testing every item would give." },
        { t: "Exception", d: "An item that a test shows as not meeting the condition set, which the auditor must look into." }
      ],
      example: {
        scenario: "Corley Cycles Ltd is a new audit client with a large online sales system written for it alone. The audit manager of Corley is deciding whether to use data analytics on sales this year.",
        steps: [
          "Benefit: sales are high volume, so testing every order for price, despatch and invoicing would give strong evidence.",
          "Challenge: a bespoke system means routines must be designed from scratch, costing time in year one.",
          "Challenge: the team must check the extract is complete by agreeing its total to the sales ledger and general ledger.",
          "Weigh: the routines can be reused next year if the system stays the same, spreading the cost."
        ],
        answer: "Using analytics is likely worthwhile if Corley's system is stable, but the first-year cost, skills and data checks must be planned for."
      },
      traps: [
        { wrong: "Software removes the need for scepticism.", right: "The auditor still judges the results and must question unusual items." },
        { wrong: "CAATs are always cheaper.", right: "Set-up can be costly; they pay off for large, stable systems used over several years." },
        { wrong: "Testing 100% means no risk left.", right: "Results depend on complete, accurate data and on following up every exception." }
      ],
      check: {
        q: "Which is a challenge, rather than a benefit, of using audit software?",
        options: ["It can test every transaction", "It can be reused in later years", "It is costly to set up for a new system"],
        answer: 2,
        why: "Designing routines for a new or bespoke system takes time and money, mainly in the first year."
      }
    }
  },
  questions: [
    // d5a: audit software, test data and data analytics
    {
      id: "d5a-01", o: "d5a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following computer-assisted audit techniques is mainly a test of controls?",
      options: ["Test data", "Audit software that ages receivables", "A routine that casts the sales ledger", "Software that extracts a random sample"],
      answer: 0,
      wrong: { 1: "Ageing receivables gives substantive evidence on valuation.", 2: "Casting a ledger is a substantive check of its arithmetic.", 3: "Selecting a sample supports later substantive work." },
      why: "Test data puts dummy transactions through the client's system to see whether controls, such as edit checks and limits, reject or process them correctly. Audit software is used mainly for substantive procedures.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5a-02", o: "d5a", type: "match", marks: 2, diff: 2,
      stem: "Classify each procedure as a use of audit software or of test data.",
      rows: [
        "Listing all payroll records with the same bank account number",
        "Entering a timesheet for 90 hours in a week to see if it is flagged",
        "Recalculating depreciation for every asset in the register",
        "Keying in a sales order for a customer code that does not exist"
      ],
      cols: ["Audit software", "Test data"],
      answer: [0, 1, 0, 1],
      why: "Audit software analyses the client's real records: searching for duplicates and recalculating. Test data enters made-up items, such as an excessive timesheet or an invalid code, to see if the system's controls catch them.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5a-03", o: "d5a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following could the auditor of Brindle Ltd carry out on receivables using audit software?",
      options: [
        "List every customer balance that is above its credit limit",
        "Enter a dummy order over a customer's limit to see if it is blocked",
        "Recalculate the aged analysis of the whole receivables ledger",
        "Send confirmation requests to customers by post",
        "Discuss doubtful debts with the credit controller"
      ],
      answer: [0, 2],
      wrong: { 1: "Entering a dummy order is test data, a test of the credit control.", 3: "Posting confirmations is an external confirmation, not a software routine.", 4: "A discussion is an inquiry of management." },
      why: "Audit software works on a copy of the client's data: it can extract balances over their limits and re-age every balance to check the aged analysis used for the allowance.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5a-04", o: "d5a", type: "mc", marks: 2, diff: 2,
      stem: "Nadia, auditor of Fenwick Ltd, wants to know whether Fenwick's purchase system pays an invoice twice. Which procedure gives the best evidence over the whole year?",
      options: [
        "Inspect a sample of 30 paid invoices from the year for a 'paid' stamp and a signature",
        "Ask the accounts payable clerk how duplicates are prevented",
        "Use audit software to list payments with the same supplier, amount and reference",
        "Enter a dummy invoice into the purchase system during the normal live processing run"
      ],
      answer: 2,
      wrong: { 0: "A sample of 30 covers a small part of the year and may miss duplicates.", 1: "Inquiry alone is weak evidence and tests nothing.", 3: "One dummy invoice tests a control at one moment, not actual duplicates paid." },
      why: "Audit software can compare every payment in the year and list matches on supplier, amount and reference, so actual duplicate payments are found across the whole population.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5a-05", o: "d5a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about test data.\n1. Live test data is processed during the client's normal processing run.\n2. Dead test data is processed outside the normal run, for example on a copy of the client's programs.\nWhich statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: dead test data runs outside normal processing.", 1: "Statement 1 is also correct: live test data goes through the real run.", 3: "Both describe the two kinds of test data correctly." },
      why: "Live test data is put through the client's actual processing, so it tests the real system but must be agreed and reversed. Dead test data is run separately, often on a copy of the programs, so it cannot affect the real records.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5a-06", o: "d5a", type: "mc", marks: 2, diff: 2,
      stem: "What is the main risk of using live test data, and how is it dealt with?",
      options: [
        "Dummy items may reach the real records, so they are agreed and reversed",
        "The software may be unable to read the client's files, so a copy of the files is used instead",
        "The test covers only a sample, so the sample size is increased",
        "The client may change its programs, so the test is repeated each month"
      ],
      answer: 0,
      wrong: { 1: "Reading files is an issue for audit software, not the main risk of live test data.", 2: "Test data does not rely on a sample of real items.", 3: "Program changes matter, but the main risk of live data is corrupting records." },
      why: "Live test data runs through the client's normal processing, so dummy transactions can end up in real ledgers. The auditor agrees the test with the client beforehand and makes sure every dummy entry is reversed.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5a-07", o: "d5a", type: "mc", marks: 2, diff: 1,
      stem: "Using audit software to pick every invoice over $20,000 for testing, and a random sample of the rest, is an example of ________.\nWhich word correctly completes this sentence?",
      options: ["recalculation", "stratification", "reperformance", "external confirmation"],
      answer: 1,
      wrong: { 0: "Recalculation checks the arithmetic of figures.", 2: "Reperformance repeats a control the client carried out.", 3: "Confirmation is evidence sent directly by a third party." },
      why: "Stratification splits a population into groups, here by value, so the high-value group can be tested in full and the rest sampled. Audit software can do this split quickly across the whole file.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5a-08", o: "d5a", type: "mc", marks: 2, diff: 2,
      stem: "The auditor of Tallis plc uses data analytics to list every journal posted at weekends, by directors, or to rarely used accounts. Which risk does this mainly respond to?",
      options: [
        "Cut-off errors in sales",
        "Errors in the casting of the payroll",
        "Overstatement of the allowance for receivables",
        "Management override of controls"
      ],
      answer: 3,
      wrong: { 0: "Cut-off is tested around the year end with despatch and invoice records.", 1: "Payroll casting is checked by recalculating the payroll.", 2: "The allowance is tested by ageing and after-date cash." },
      why: "Management can override controls by posting unusual journals. Testing journals with unusual features, such as odd timing, senior posters or rare accounts, is a standard response to the risk of management override.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5a-09", o: "d5a", type: "match", marks: 2, diff: 2,
      stem: "Could audit software, on its own, carry out each of the following?",
      rows: [
        "Find gaps in the sequence of goods despatched notes",
        "Recalculate the year's depreciation charge for each asset",
        "Confirm that the machines in the register physically exist",
        "Decide whether the warranty provision is reasonable"
      ],
      cols: ["Yes", "No"],
      answer: [0, 0, 1, 1],
      why: "Software can scan sequences and redo calculations on data. It cannot see an asset, which needs physical inspection, and it cannot make a judgement about an estimate: it can only supply data for the auditor to judge.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5a-10", o: "d5a", type: "num", marks: 2, diff: 2,
      stem: "The payables ledger of Orchard Foods Ltd holds 2,400 invoices with a total value of $3,600,000. Audit software extracts the 45 invoices over $20,000, which total $1,350,000, and the auditor tests all of them. What percentage of the population's value is covered by this test? Give your answer to one decimal place.",
      answer: { value: 37.5, dp: 1, unit: "%" },
      steps: ["Value tested: $1,350,000", "Population value: $3,600,000", "Coverage = 1,350,000 / 3,600,000 × 100 = 37.5%"],
      why: "Coverage by value is the value tested divided by the population's total value. Testing the high-value stratum in full covers 37.5% of the value with only 45 of 2,400 items.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5a-11", o: "d5a", type: "mc", marks: 2, diff: 3,
      stem: "The auditor of Garnet Ltd uses audit software to match every goods despatched note in the year to a sales invoice and lists the notes with no invoice. Which assertion does this mainly test?",
      options: ["Occurrence of revenue", "Completeness of revenue", "Accuracy of receivables", "Classification of revenue"],
      answer: 1,
      wrong: { 0: "Occurrence is tested from invoices back to despatch notes.", 2: "Accuracy is tested by checking prices and calculations on invoices.", 3: "Classification asks whether sales are posted to the right accounts." },
      why: "Starting from despatches and looking for the invoice finds goods sent out but never billed, so it tests that revenue is complete. The direction of the test, not the software, decides the assertion.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5a-12", o: "d5a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are examples of test data?",
      options: [
        "Submitting a pay claim for an employee number that is not on the payroll",
        "Extracting all inventory lines with no movement in 12 months",
        "Entering a sales order for 10,000 units when the system limit is 1,000",
        "Recalculating sales tax on every invoice in the year",
        "Sorting supplier balances by size"
      ],
      answer: [0, 2],
      wrong: { 1: "Extracting slow-moving lines from real data is audit software.", 3: "Recalculating tax on real invoices is audit software.", 4: "Sorting real balances is audit software." },
      why: "Test data is made-up input designed to see whether the system's controls reject it: an unknown employee number and an order over a set limit should both be refused.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5a-13", o: "d5a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a use of audit software?",
      options: [
        "Selecting a monetary unit sample from the receivables ledger",
        "Casting the purchase day book for the year",
        "Putting fictitious items through the edit checks",
        "Comparing the prices on every sales invoice with the master price list"
      ],
      answer: 2,
      wrong: { 0: "Software can select a sample from the client's data.", 1: "Software can add up a ledger or day book.", 3: "Software can match two files and list differences." },
      why: "Putting made-up transactions through the client's system to test its edit checks is test data. The other three analyse the client's real data, which is what audit software does.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5a-14", o: "d5a", type: "mc", marks: 2, diff: 2,
      stem: "The auditor of Wexcombe Ltd runs a routine on a copy of the year-end inventory file to list every product line with no sales in the last 12 months. This gives evidence mainly about the ________ of inventory.\nWhich word correctly completes this sentence?",
      options: ["existence", "completeness", "valuation", "rights"],
      answer: 2,
      wrong: { 0: "Existence is tested by inspecting the goods at the count.", 1: "Completeness asks whether all inventory held is recorded.", 3: "Rights asks whether the company owns the goods." },
      why: "Lines that have not sold for a year may be obsolete, so their net realisable value may be below cost. The list directs the auditor to items that may need writing down: valuation.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5a-15", o: "d5a", type: "mc", marks: 2, diff: 3,
      stem: "Leon, auditor of Hartfield Ltd, wants to test whether every goods received note was matched to an order and an invoice before payment. Which tool fits best?",
      options: [
        "A haphazard sample of ten payments picked from the cash book",
        "Analytics that match every order, delivery and invoice",
        "A confirmation request sent to the main supplier at the year end",
        "An inquiry of the purchasing manager"
      ],
      answer: 1,
      wrong: { 0: "Ten payments give limited evidence over a whole year.", 2: "A supplier confirmation tests the balance owed, not matching before payment.", 3: "Inquiry alone does not show the matching was done." },
      why: "Data analytics can match all three documents for every purchase and list payments that lacked an order or a delivery, giving evidence on the whole population rather than a sample.",
      rev: ['solve', 'fact']
    },
    // d5b: benefits and challenges of automated tools
    {
      id: "d5b-01", o: "d5b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are benefits of using audit software?",
      options: [
        "It can test every item in a population",
        "It removes the need for the auditor's judgement",
        "Routines can be reused in later years at little cost",
        "It guarantees that any fraud will be found",
        "It never needs the client's cooperation"
      ],
      answer: [0, 2],
      wrong: { 1: "The auditor must still judge the results and investigate exceptions.", 3: "No audit technique guarantees finding fraud.", 4: "The client must give access to its data." },
      why: "Audit software can examine 100% of a population, lowering sampling risk, and once routines are written they can be run again in later years if the system does not change.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5b-02", o: "d5b", type: "match", marks: 2, diff: 2,
      stem: "Is each of the following a benefit or a challenge of using automated audit tools?",
      rows: [
        "The auditor can test controls inside the computer system",
        "The client's system is changed in the middle of the year",
        "Large volumes of data are processed quickly",
        "The team needs specialist IT skills"
      ],
      cols: ["Benefit", "Challenge"],
      answer: [0, 1, 0, 1],
      why: "Testing within the system and speed with large volumes are benefits. A change of system can mean routines must be rewritten, and the need for IT specialists adds cost and training: both are challenges.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5b-03", o: "d5b", type: "mc", marks: 2, diff: 2,
      stem: "Hollin Ltd is a new client whose sales system was written for it alone. For this year's audit, which is the most likely challenge of using audit software on sales?",
      options: [
        "The software cannot test more than a sample of the sales made",
        "Routines must be built from scratch, at high cost",
        "Results cannot be used as audit evidence",
        "The software makes cut-off testing at the year end impossible"
      ],
      answer: 1,
      wrong: { 0: "Audit software can test the whole population.", 2: "Properly run, its results are valid audit evidence.", 3: "Software can help with cut-off by listing items near the year end." },
      why: "A bespoke system means no ready-made routines exist, so the first year needs time and money to design and test them. The cost may pay back if the system stays the same in later years.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5b-04", o: "d5b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. Computer-assisted techniques let the auditor test controls in the system itself, not just around it.\n2. Because software tests every item, the auditor need not apply professional scepticism to the results.\nWhich statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: the results still need sceptical review.", 2: "Statement 2 is wrong, so both cannot be right.", 3: "Statement 1 is correct: test data tests the system's own controls." },
      why: "Test data and similar tools test the programmed controls directly. Scepticism is still needed: exceptions must be investigated and the data's reliability questioned.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5b-05", o: "d5b", type: "mc", marks: 2, diff: 2,
      stem: "Before relying on a data file it has extracted from the client's system, what should the auditor do first?",
      options: [
        "Ask the client's IT manager to sign a statement that the file is correct and complete",
        "Run the analytics and investigate only the largest exceptions",
        "Check the file is complete, for example by agreeing its total to the ledger",
        "Delete the client's original records to avoid duplication"
      ],
      answer: 2,
      wrong: { 0: "A signature is weak evidence compared with the auditor's own check.", 1: "Analysis of an incomplete file could miss whole areas.", 3: "The auditor must never alter or delete client records." },
      why: "Results are only as reliable as the data. Reconciling the extract to the ledger's totals gives evidence that the population tested is complete and accurate.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5b-06", o: "d5b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a challenge of using data analytics on an audit?",
      options: [
        "Keeping client data secure on the firm's systems",
        "The cost of setting up routines in the first year",
        "Obtaining access to the client's data in a usable form",
        "Being able to examine the whole population"
      ],
      answer: 3,
      wrong: { 0: "Data security is a real challenge for the firm.", 1: "Set-up cost is a common challenge.", 2: "Access and file formats are common challenges." },
      why: "Being able to examine every item is a benefit of data analytics, since it lowers sampling risk. Security, set-up cost and access are all challenges the firm must manage.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5b-07", o: "d5b", type: "mc", marks: 2, diff: 2,
      stem: "Petra audits Lowmoor Tearooms, a small business that keeps handwritten records and has about 200 transactions a year. Why are automated tools unlikely to be used?",
      options: [
        "Paper records cannot be read by software, and testing by hand is cheaper",
        "By law, small businesses may not be audited with computer-assisted techniques",
        "Automated tools can only be used on listed companies",
        "Small populations always carry no audit risk"
      ],
      answer: 0,
      wrong: { 1: "No such legal rule exists.", 2: "Tools may be used on any client where they are cost-effective.", 3: "Small clients still carry audit risk." },
      why: "With paper records and few transactions, there is no data for software to read and testing by hand is quick, so the cost of automated tools would not be justified.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5b-08", o: "d5b", type: "mr", marks: 2, diff: 2,
      stem: "The audit team of Saltire Ltd plans to put live test data through Saltire's sales system. Which TWO steps should it take?",
      options: [
        "Agree the test with Saltire's management in advance",
        "Make sure every dummy transaction is reversed afterwards",
        "Run the test without telling the client so the result is fair",
        "Choose the busiest trading day so more items are processed",
        "Leave the dummy sales in the ledger as evidence of the test"
      ],
      answer: [0, 1],
      wrong: { 2: "Live testing without the client's agreement could corrupt its records.", 3: "A busy day raises the risk of disrupting real processing.", 4: "Dummy sales left in the ledger would misstate the records." },
      why: "Live test data runs through real processing. Agreeing it in advance and reversing every dummy item stop the test from corrupting the client's records or disrupting its business.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5b-09", o: "d5b", type: "mc", marks: 2, diff: 2,
      stem: "A data analytics routine run on all 80,000 sales invoices of Bracken Ltd lists 2,300 exceptions. Which challenge does this show?",
      options: [
        "The routine cannot have tested the whole population",
        "Following up many exceptions takes time and judgement",
        "The results cannot be used as audit evidence",
        "The client's sales data must be inaccurate and unreliable"
      ],
      answer: 1,
      wrong: { 0: "Exceptions show the routine did read the population.", 2: "The results are evidence once the exceptions are understood.", 3: "Many exceptions may be explained items, not errors." },
      why: "Testing every item can produce many exceptions, many of them false alarms. The auditor must plan time to investigate them, perhaps refining the routine, before drawing conclusions.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5b-10", o: "d5b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about automated audit tools true or false?",
      rows: [
        "They let the auditor rely less on client staff to produce analyses",
        "Their set-up cost is always recovered in the first year",
        "They can free audit time for areas needing judgement"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0],
      why: "The auditor runs its own analyses on the data, so it depends less on client staff, and time saved can go on judgement areas. Set-up costs are often recovered only over several years of reuse.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5b-11", o: "d5b", type: "mc", marks: 2, diff: 1,
      stem: "Because the auditor runs audit software on its own copy of the data, its testing is ________ of the client's staff.\nWhich word correctly completes this sentence?",
      options: ["dependent", "independent", "the responsibility", "a review"],
      answer: 1,
      wrong: { 0: "The point is that the auditor does not depend on staff to produce the results.", 2: "The work is the auditor's own, not the responsibility of client staff.", 3: "The auditor is not reviewing the staff's work but producing its own." },
      why: "Running its own routines means the auditor produces the evidence itself rather than relying on reports prepared by the client, which makes the evidence more reliable.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5b-12", o: "d5b", type: "mc", marks: 2, diff: 2,
      stem: "The audit firm of Dunmore plc downloads Dunmore's customer data, including names and bank details, to staff laptops. Which risk is this, and what is the best safeguard?",
      options: [
        "Sampling risk; increase the size of every sample that is tested",
        "Detection risk; use a more senior and experienced audit team on the job",
        "Loss of confidentiality; encrypt and secure the data",
        "Self-review threat; use a separate engagement partner"
      ],
      answer: 2,
      wrong: { 0: "Sampling risk concerns conclusions from a sample, not data held.", 1: "Detection risk is about failing to find misstatements.", 3: "Self-review arises when the firm audits its own work." },
      why: "Holding a client's personal and financial data on the firm's devices risks a breach of confidentiality and of data protection law. Encryption, secure transfer and limited access reduce that risk.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5b-13", o: "d5b", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following best explains how data analytics can raise audit quality?",
      options: [
        "It shifts responsibility for the opinion to the software provider",
        "It means the auditor no longer needs to understand the client",
        "It allows the auditor to test only those items that the client chooses for it",
        "It shows outliers in the whole population, so work targets risky items"
      ],
      answer: 3,
      wrong: { 0: "The auditor alone is responsible for the opinion.", 1: "Understanding the client is still needed to design routines and judge results.", 2: "Letting the client choose items would weaken the evidence." },
      why: "By analysing every item, analytics can show unusual patterns and outliers that a sample might miss, so the auditor can direct testing to where the risk of misstatement is highest.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5b-14", o: "d5b", type: "mc", marks: 2, diff: 2,
      stem: "Midway through the year, Pellow Ltd moved its purchases to a new accounting system. What does this mean for the auditor's use of audit software?",
      options: [
        "Data from both systems may need separate routines, adding cost",
        "Audit software can no longer be used for that year",
        "Only the old system's data needs to be tested",
        "The auditor must rely on the client's own reports instead"
      ],
      answer: 0,
      wrong: { 1: "Software can still be used, with routines for each system.", 2: "Both parts of the year are in the financial statements.", 3: "The auditor may still run its own routines on each system." },
      why: "A system change means two sets of data in different formats, so routines may need rewriting, and the auditor must also check the transfer of balances. This raises the cost of using software.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5b-15", o: "d5b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following make audit software more likely to be cost-effective for a client?",
      options: [
        "A high volume of computerised transactions",
        "A system that stays the same from year to year",
        "Records kept mainly on paper",
        "A client that refuses access to its files",
        "A first-year audit with a one-off engagement"
      ],
      answer: [0, 1],
      wrong: { 2: "Paper records cannot be read by software.", 3: "Without access the software cannot be used.", 4: "A one-off engagement gives no later years to spread set-up cost." },
      why: "Software pays off when there is a lot of computer data to test and when routines can be reused in later years because the system has not changed.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-d5-01", area: "d", o: ["d5a", "d5b"],
      scenario: "Quenby Wholesale Ltd sells catering supplies to 3,500 business customers. Its sales, receivables and inventory are held in a computerised system it bought off the shelf five years ago and has not changed since. Your firm has audited Quenby for four years and wrote audit software routines for it in the first year. The audit manager, Marisa Kell, plans to make more use of computer-assisted techniques this year. She wants to use the routines to test receivables and inventory, and to test the system's credit limit control with test data. Quenby's finance director is happy to give the team a copy of the year-end data files, and has asked whether running the routines means the auditor can do less work on the allowance for receivables.",
      items: [
        {
          id: "mtq-d5-01-1", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO procedures could the team carry out with audit software on Quenby's data files?",
          options: [
            "List all receivable balances that exceed the customer's credit limit",
            "Enter a dummy sales order over a customer's credit limit",
            "Identify inventory lines with no sales in the last 12 months",
            "Attend the inventory count and test-count items",
            "Ask the credit controller which debts are doubtful"
          ],
          answer: [0, 2],
          wrong: { 1: "A dummy order is test data, not audit software.", 3: "Attending the count is physical observation and inspection.", 4: "Asking staff is an inquiry." },
          why: "Audit software analyses the copy of Quenby's real data: it can extract balances over their limits and list slow-moving lines, both useful for valuation.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d5-01-2", type: "mc", marks: 2, diff: 2,
          stem: "The team enters a dummy order for a customer that would take the account over its credit limit. What kind of procedure is this?",
          options: [
            "A substantive test of detail of receivables",
            "An analytical procedure on revenue",
            "A test of controls using test data",
            "An external confirmation of the balance"
          ],
          answer: 2,
          wrong: { 0: "No real balance is being tested.", 1: "No relationships between figures are being compared.", 3: "No third party is asked to confirm anything." },
          why: "Putting a made-up transaction through the system to see whether it is blocked tests whether the credit limit control operates: it is test data, a test of controls.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d5-01-3", type: "mc", marks: 2, diff: 2,
          stem: "The team agrees the receivables file Quenby provides to the general ledger and finds that the file's total is $36,500 lower than the ledger's receivables balance. What should the team do?",
          options: [
            "Run the routines anyway, since they test every item in the file",
            "Add $36,500 to the allowance for receivables",
            "Find out why the totals differ and obtain a complete file before relying on the results",
            "Ask the finance director to change the general ledger so that it agrees with the file"
          ],
          answer: 2,
          wrong: { 0: "The routines test every item in the file, but the file is not the whole population, so balances could be missed.", 1: "A difference between the file and the ledger is not evidence that debts are doubtful.", 3: "The ledger is not changed to fit an extract whose completeness is in doubt." },
          why: "Results are only as good as the data. A file that does not agree to the ledger may leave out balances, so the auditor finds the cause and obtains a complete extract before drawing conclusions from the routines.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d5-01-4", type: "match", marks: 2, diff: 2,
          stem: "Does each feature of Quenby make audit software more cost-effective this year?",
          rows: [
            "The routines were written in the first year of the audit",
            "The system has not changed in five years",
            "Quenby has 3,500 customer accounts",
            "None of this year's team has used the routines before"
          ],
          cols: ["Yes", "No"],
          answer: [0, 0, 0, 1],
          why: "Existing routines can be reused because the system is unchanged, so set-up cost is already spent, and a large population makes testing every item worthwhile. A team new to the routines needs training or specialist help, which adds cost.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d5-01-5", type: "mc", marks: 2, diff: 3,
          stem: "How should Marisa answer the finance director's question about the allowance for receivables?",
          options: [
            "Yes: the routines replace all other work on the allowance",
            "Yes: the software will calculate the right allowance",
            "No: the allowance is not audited when software is used",
            "No: the routines give data, but the auditor must still judge the allowance"
          ],
          answer: 3,
          wrong: { 0: "Software output does not replace work such as after-date cash testing and discussion.", 1: "Software cannot judge which debts will not be paid.", 2: "The allowance is a material estimate and is always audited." },
          why: "The routines can age balances and flag accounts over their limits, but whether the allowance is reasonable is a judgement: the auditor still reviews after-date cash, correspondence and the client's method.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
