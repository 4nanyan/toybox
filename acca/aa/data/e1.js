// ACCA AA part E1: Events after the year end. Original content (see acca/tools/FORMAT.md).
(window.ACCA_AA_DATA = window.ACCA_AA_DATA || {}).e1 = {
  lessons: {
    e1a: {
      cap: "Subsequent events",
      tldr: "Up to the report date the auditor actively looks for later events; after it, the auditor acts only on facts that come to light.",
      icon: "flag",
      points: [
        { h: "Why it matters", t: "Events after the year end can show the statements are **wrong** (an adjusting event) or need **disclosure** (a material non-adjusting event). The auditor checks they are dealt with as **IAS 10** requires (ISA 560)." },
        { h: "Adjusting events", t: "Give evidence of **conditions that existed at the year end**: a customer owing money at the year end goes into liquidation, inventory sells below cost, a court case is settled, a fraud or error is found. The figures are **adjusted**." },
        { h: "Non-adjusting events", t: "Arise from **conditions after the year end**: a fire, a fall in investment values, a share issue, an acquisition, a dividend declared. If material, **disclose** the nature and estimated effect. If going concern fails, the basis changes." },
        { h: "Period 1: active duty", t: "From the year end to the **date of the auditor's report**, the auditor must **perform procedures** to find all events needing adjustment or disclosure, as close to the report date as practicable." },
        { h: "Period 2: facts become known", t: "After the report date but **before the statements are issued**, there is **no duty to search**. If a fact comes to light, **discuss** it with management, decide whether amendment is needed, and ask how they plan to deal with it." },
        { h: "If amended or not", t: "If amended: extend procedures and give a **new report**, dated no earlier than the amended statements' approval. If not amended: **modify** the opinion, or, if the report is out, tell management not to issue and act to **prevent reliance**." },
        { h: "Period 3: after issue", t: "Again **no duty to search**. If a fact emerges and the statements are amended, review how management tells recipients and give a **new report** with an **Emphasis of Matter or Other Matter** paragraph. If not, act to prevent reliance." },
        { h: "Date of the report", t: "The report is dated no earlier than the date the auditor has **sufficient appropriate evidence**, including that the statements are complete and those with authority have **taken responsibility** for them." }
      ],
      visual: {
        kind: "flow", title: "The auditor's duties over time",
        steps: [
          { h: "Year end", t: "Statements drawn up to this date" },
          { h: "To report date", t: "Active duty: perform procedures to find events" },
          { h: "Report signed", t: "Duty to search ends" },
          { h: "To issue", t: "No search; act on facts that come to light" },
          { h: "After issue", t: "No search; new report if statements are amended" }
        ]
      },
      terms: [
        { t: "Subsequent events", d: "Events between the date of the financial statements and the date of the auditor's report, and facts found after the report." },
        { t: "Adjusting event", d: "An event after the year end that gives evidence of conditions that existed at the year end." },
        { t: "Non-adjusting event", d: "An event after the year end that arises from conditions that came about after the year end." },
        { t: "Date of the auditor's report", d: "The date the auditor signs the report, no earlier than when sufficient appropriate evidence has been obtained." }
      ],
      example: {
        scenario: "Tollgate Ltd's year end is 31 December. The auditor's report is signed on 20 March and the statements are issued on 5 April. On 28 March the auditor learns that a major customer, which owed Tollgate $150,000 at the year end, went into liquidation on 10 January. Materiality is $40,000.",
        steps: [
          "Classify: the customer's debt existed at the year end and the liquidation shows it was not recoverable, so it is an adjusting event.",
          "Timing: 28 March is after the report date but before issue, so there is no duty to search, but the auditor must act on the fact.",
          "Discuss with management and decide that the receivable must be written down, as $150,000 is material.",
          "If management amends: extend procedures to the new date and sign a new report. If not, tell management not to issue, and prevent reliance if they do."
        ],
        answer: "The auditor must discuss the liquidation with Tollgate and require an amendment; otherwise a new, modified report or action to prevent reliance follows."
      },
      traps: [
        { wrong: "An event after the year end is never adjusted.", right: "It is adjusted if it gives evidence of conditions at the year end." },
        { wrong: "The auditor must keep searching until the statements are issued.", right: "The active duty ends at the report date; after it the auditor acts only on facts that come to light." },
        { wrong: "A dividend declared after the year end is a year-end liability.", right: "It is non-adjusting: disclosed, not recognised." },
        { wrong: "A new report can keep the old date.", right: "It is dated no earlier than the approval of the amended statements." },
        { wrong: "A claim disclosed as contingent at the year end and settled afterwards needs no change.", right: "Settlement confirms the obligation existed at the year end: an adjusting event. Recognise a provision, judging materiality on the amount not yet recognised." }
      ],
      check: {
        q: "Up to which date must the auditor actively perform procedures on subsequent events?",
        options: ["The year end", "The date of the auditor's report", "The date the statements are issued"],
        answer: 1,
        why: "The active duty runs from the date of the financial statements to the date of the auditor's report."
      }
    },
    e1b: {
      cap: "Reviewing later events",
      tldr: "The review uses inquiries, minutes, later accounts, cash records and legal letters, ending with a written representation.",
      icon: "search",
      points: [
        { h: "Start with management", t: "Obtain an **understanding of the procedures management** has set up to identify events after the year end." },
        { h: "Inquiries", t: "Ask management and those charged with governance about **new commitments, borrowings or guarantees**, **sales or purchases of assets**, **share or loan issues**, assets lost to **fire or flood**, developments in **contingencies** and **unusual adjustments**." },
        { h: "Minutes", t: "**Read the minutes** of shareholders', board and audit committee meetings held after the year end, and ask about matters discussed at meetings with no minutes yet." },
        { h: "Later accounts", t: "Read the latest **interim financial statements**, **management accounts**, **budgets and cash forecasts** for signs of losses, breaches of loan terms or trouble ahead." },
        { h: "Cash and prices", t: "Review **after-date cash receipts** (are year-end debts being paid?), **payments** (unrecorded liabilities) and **selling prices** of inventory (net realisable value)." },
        { h: "Legal matters", t: "Review **correspondence with lawyers** and, where needed, ask them directly about **claims and their outcome**." },
        { h: "Written representation", t: "Obtain written confirmation that **all events** after the date of the statements that require **adjustment or disclosure** have been adjusted or disclosed." },
        { h: "Timing", t: "Perform the review **as close as practicable** to the date of the auditor's report, so it covers the whole period." }
      ],
      visual: {
        kind: "compare", title: "Subsequent events procedures",
        cols: ["Procedure", "What it may show"],
        rows: [
          { h: "Inquiry of management", cells: ["Ask about new events", "Loans, disposals, disasters, claims"] },
          { h: "Minutes", cells: ["Read post year-end meetings", "Decisions, claims, closures"] },
          { h: "Management accounts", cells: ["Read latest results", "Losses, going concern doubts"] },
          { h: "After-date cash", cells: ["Receipts and payments", "Bad debts, missed liabilities"] },
          { h: "Lawyers' letters", cells: ["Correspondence and inquiry", "Outcome of claims"] },
          { h: "Written representation", cells: ["From management", "All events adjusted or disclosed"] }
        ]
      },
      terms: [
        { t: "Interim financial statements", d: "Financial statements for part of a year, such as a quarter, prepared after the year end." },
        { t: "After-date cash testing", d: "Checking cash received or paid after the year end to test year-end balances." },
        { t: "Written representation", d: "A written statement from management confirming certain matters to the auditor." }
      ],
      example: {
        scenario: "The year end of Penrose Tiles Ltd is 30 June and the report is due to be signed on 15 September. In August the auditor reads the July board minutes, which mention that a customer claim of $90,000 over faulty tiles supplied in May has been settled for $70,000. Penrose has no provision for it.",
        steps: [
          "Source: reading post year-end minutes found the matter.",
          "Classify: the tiles were supplied and faulty before the year end, so the settlement is evidence of a condition at the year end: adjusting.",
          "Evidence: inspect the settlement agreement and correspondence with lawyers; agree the payment to the bank after date.",
          "Ask management to provide $70,000 in the statements and include the matter in the written representation."
        ],
        answer: "Penrose should recognise a $70,000 provision; the auditor confirms it from the settlement and the after-date payment."
      },
      traps: [
        { wrong: "Year-end procedures cover later events.", right: "The review is a separate set of procedures performed close to the report date." },
        { wrong: "A written representation is enough on its own.", right: "It supports, but cannot replace, the other procedures." },
        { wrong: "Only the board minutes need reading.", right: "Read minutes of shareholders', board and audit committee meetings, and ask about unminuted ones." }
      ],
      check: {
        q: "Which procedure helps show whether year-end receivables were recoverable?",
        options: ["Attending the inventory count", "Reviewing cash received after the year end", "Reading the prior year's file"],
        answer: 1,
        why: "Cash received from customers after the year end shows that their year-end balances were collectable."
      }
    }
  },
  questions: [
    // e1a: why subsequent events are reviewed, and the auditor's duties
    {
      id: "e1a-01", o: "e1a", type: "mc", marks: 2, diff: 1,
      stem: "Why does the auditor review events after the year end?",
      options: [
        "To find events needing adjustment or disclosure",
        "To prepare the next year's budget for the client",
        "To confirm the client's tax payments for the next year",
        "To decide the dividend the directors should pay"
      ],
      answer: 0,
      wrong: { 1: "Budgets are management's job and not part of the audit.", 2: "Next year's tax is not the purpose.", 3: "Dividends are the directors' decision." },
      why: "ISA 560 requires the auditor to obtain evidence that events between the year end and the report date that need adjustment or disclosure under IAS 10 are properly reflected.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-02", o: "e1a", type: "match", marks: 2, diff: 2,
      stem: "Hanley Ltd's year end is 31 March. Classify each event in April and May.",
      rows: [
        "A customer who owed $80,000 at 31 March goes into liquidation",
        "A warehouse is destroyed by fire",
        "Inventory held at 31 March is sold below its cost",
        "Hanley issues new shares to raise cash"
      ],
      cols: ["Adjusting", "Non-adjusting"],
      answer: [0, 1, 0, 1],
      why: "A liquidation of a year-end debtor and a sale below cost give evidence of conditions at the year end, so they are adjusting. A fire and a share issue arise from conditions after the year end, so they are non-adjusting.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-03", o: "e1a", type: "mc", marks: 2, diff: 2,
      stem: "What is the auditor's duty between the date of the financial statements and the date of the auditor's report?",
      options: [
        "To perform procedures to find all such events",
        "To act only on facts that happen to come to light",
        "To rely entirely on the directors to report any events",
        "None, since the year end has passed"
      ],
      answer: 0,
      wrong: { 1: "This is the position after the report date.", 2: "Directors' assurances alone are not enough.", 3: "This period is when the active duty applies." },
      why: "Up to the report date, the auditor has an active duty to perform procedures designed to find all events that require adjustment or disclosure.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-04", o: "e1a", type: "mc", marks: 2, diff: 2,
      stem: "After signing the report of Ruthin Ltd but before the statements are issued, the auditor hears of a major event. What should the auditor do first?",
      options: [
        "Nothing, since the report has been signed",
        "Withdraw the report and resign",
        "Write to the shareholders at once",
        "Discuss it with management first"
      ],
      answer: 3,
      wrong: { 0: "The auditor must act on facts that come to light before issue.", 1: "Withdrawal is not the first step.", 2: "Management must be approached first." },
      why: "After the report date there is no duty to search, but if a fact becomes known that might have changed the report, the auditor discusses it with management and decides whether the statements need amending.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-05", o: "e1a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. After the report date, the auditor must keep performing procedures until the statements are issued.\n2. If the statements are amended after the report date, the auditor extends procedures and provides a new report.\nWhich statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: the active duty ends at the report date.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct." },
      why: "There is no duty to search after the report date. If the statements are amended, the auditor extends procedures to the new report date and gives a new report, dated no earlier than approval of the amended statements.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-06", o: "e1a", type: "mc", marks: 2, diff: 3,
      stem: "Before the report of Seaton Ltd is signed, the auditor finds a material adjusting event. Management refuses to adjust. What should the auditor do?",
      options: [
        "Modify the opinion",
        "Sign an unmodified report and mention the event in an Other Matter paragraph",
        "Adjust the statements without management's consent",
        "Ignore it because it happened after the year end"
      ],
      answer: 0,
      wrong: { 1: "A material misstatement cannot be cured by an Other Matter paragraph.", 2: "The statements are management's, not the auditor's.", 3: "Adjusting events must be reflected, whenever they occur." },
      why: "An unadjusted adjusting event is a misstatement. If it is material and management will not correct it, the auditor gives a qualified or, if pervasive, an adverse opinion.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-07", o: "e1a", type: "mc", marks: 2, diff: 3,
      stem: "The auditor's report on Wyvern Ltd has been given to the company, but the statements are not yet issued. A fact comes to light that needs amendment, and management refuses. What should the auditor do?",
      options: [
        "Nothing, as the report has been given",
        "Tell management and those charged with governance not to issue",
        "Tell the company's customers directly",
        "Issue a second report without telling management or the board"
      ],
      answer: 1,
      wrong: { 0: "The auditor must act to stop reliance on a report now wrong.", 2: "Customers are not the people to notify.", 3: "Management must be told." },
      why: "ISA 560 requires the auditor to notify management and those charged with governance not to issue the statements to third parties before amendment. If they are issued anyway, the auditor acts to prevent reliance on the report.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-08", o: "e1a", type: "mc", marks: 2, diff: 3,
      stem: "After Crane plc's statements were issued, a material error came to light and management amended them. What should the auditor's new report include?",
      options: [
        "A paragraph referring to the note on the amendment",
        "A disclaimer of opinion",
        "No reference at all to the earlier report",
        "The original date of the earlier report on the statements"
      ],
      answer: 0,
      wrong: { 1: "A disclaimer is for when evidence cannot be obtained.", 2: "The new report refers to the earlier one through the paragraph.", 3: "The new report carries a new date." },
      why: "The new report includes an Emphasis of Matter or Other Matter paragraph referring to the note that explains why the statements were amended and to the earlier report.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-09", o: "e1a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about facts that come to light after the statements of Delph Ltd have been issued are correct?",
      options: [
        "The auditor has no duty to perform procedures after issue",
        "The auditor must keep searching for events for a year after issue",
        "If the statements are amended, the auditor reviews how management tells those who received them",
        "The auditor may amend the statements if management refuses",
        "The original report stays valid whatever is found"
      ],
      answer: [0, 2],
      wrong: { 1: "No such duty to search exists.", 3: "Only management can amend its statements.", 4: "A report on wrong statements cannot be relied on." },
      why: "After issue there is no duty to search. If a fact is found and management amends, the auditor reviews the steps taken to inform those who received the old statements and gives a new report.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-10", o: "e1a", type: "num", marks: 2, diff: 2,
      stem: "At its 31 December year end, Kestle Ltd held inventory costing $64,000. In January it sold all of it for $55,000, paying selling costs of $3,000. By how much should the inventory be written down, to the nearest $?",
      answer: { value: 12000, dp: 0, unit: "$" },
      steps: ["Net realisable value = $55,000 − $3,000 = $52,000", "Cost = $64,000", "Write-down = $64,000 − $52,000 = $12,000"],
      why: "A sale after the year end below cost is an adjusting event: it shows net realisable value at the year end. Inventory is held at the lower of cost and NRV.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-11", o: "e1a", type: "mc", marks: 2, diff: 2,
      stem: "Lyle Ltd's customer owed $36,000 at the year end and went into liquidation in February. The liquidator expects to pay 20 cents per $. What adjustment is needed to the receivable?",
      options: ["$7,200 write-down", "$36,000 write-down", "No adjustment, only disclosure", "$28,800 write-down"],
      answer: 3,
      wrong: { 0: "$7,200 is the amount expected to be recovered, not the loss.", 1: "This ignores the 20 cents per $ expected from the liquidator.", 2: "The liquidation is evidence of a year-end condition, so it is adjusting." },
      why: "The debt existed at the year end and the liquidation shows it was impaired, so it is an adjusting event. Recovery is 20% × $36,000 = $7,200, so the write-down is $36,000 − $7,200 = $28,800.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-12", o: "e1a", type: "mc", marks: 2, diff: 2,
      stem: "A month after Burwell Ltd's year end, a flood destroys inventory worth 15% of its total assets. Burwell can still continue trading. How should it be treated?",
      options: [
        "Write the inventory off in the year-end statements",
        "Ignore it because it occurred after the year end",
        "Disclose the event and an estimate of its effect",
        "Prepare the statements on a break-up basis"
      ],
      answer: 2,
      wrong: { 0: "The flood arose after the year end, so the year-end figure is not adjusted.", 1: "A material non-adjusting event must be disclosed.", 3: "The business can continue, so the going concern basis stays." },
      why: "The flood is a non-adjusting event because the condition arose after the year end. It is material, so IAS 10 requires disclosure of its nature and an estimate of its financial effect.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-13", o: "e1a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT an adjusting event after the reporting period?",
      options: [
        "Settlement of a court case about an injury before the year end",
        "Discovery of a fraud that inflated year-end receivables",
        "A fall in the market value of investments after the year end",
        "Confirming the price of an asset bought before the year end"
      ],
      answer: 2,
      wrong: { 0: "The settlement confirms an obligation that existed at the year end.", 1: "A fraud affecting year-end figures shows they were wrong.", 3: "It settles the cost of a year-end asset." },
      why: "A fall in market value after the year end reflects conditions after that date, so it is non-adjusting. The others give evidence about conditions that existed at the year end.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-14", o: "e1a", type: "mc", marks: 2, diff: 2,
      stem: "The auditor's report is dated no earlier than the date on which the auditor has obtained ________.\nWhich words correctly complete this sentence?",
      options: [
        "the directors' dividend proposal",
        "sufficient appropriate evidence for the opinion",
        "the client's payment of the audit fee",
        "the filing of the statements with the registrar"
      ],
      answer: 1,
      wrong: { 0: "Dividend proposals do not date the report.", 2: "Fee payment has nothing to do with the report date.", 3: "Filing happens after the report." },
      why: "The report date must be no earlier than when the auditor has sufficient appropriate evidence, including evidence that the statements are complete and that those with authority have taken responsibility for them.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-15", o: "e1a", type: "match", marks: 2, diff: 3,
      stem: "Are the following statements about events after the reporting period true or false?",
      rows: [
        "A dividend declared after the year end is a liability at the year end",
        "A court ruling after the year end confirming a year-end obligation is adjusting",
        "If management decides after the year end to liquidate, the going concern basis is not used"
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0],
      why: "A dividend declared after the year end is not a year-end obligation, so it is disclosed. A ruling confirming a year-end obligation is adjusting. A decision to liquidate means the statements are not prepared on a going concern basis.",
      rev: ['solve', 'fact']
    },
    // e1b: procedures for reviewing subsequent events
    {
      id: "e1b-01", o: "e1b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO are procedures for reviewing events after the year end?",
      options: [
        "Read the minutes of board meetings held after the year end",
        "Attend the year-end inventory count",
        "Ask management whether new loans or guarantees have been arranged",
        "Review last year's audit working papers",
        "Confirm year-end bank balances with the bank"
      ],
      answer: [0, 2],
      wrong: { 1: "The count tests existence at the year end, not later events.", 3: "Last year's file does not show events after this year end.", 4: "A bank confirmation tests balances at the year end." },
      why: "Subsequent events procedures look at the period after the year end: reading later minutes and asking about new commitments, borrowings or guarantees are two of the main ones.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-02", o: "e1b", type: "mc", marks: 2, diff: 1,
      stem: "Reviewing cash received from customers after the year end mainly gives evidence on the ________ of year-end receivables.\nWhich word correctly completes this sentence?",
      options: ["classification", "presentation", "valuation", "cut-off"],
      answer: 2,
      wrong: { 0: "Classification asks whether items are in the right accounts.", 1: "Presentation is about how items are shown.", 3: "Cut-off is tested with despatch records around the year end." },
      why: "Cash received later shows the year-end balance was collectable; balances not paid may need an allowance, so the test is about valuation.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-03", o: "e1b", type: "mc", marks: 2, diff: 2,
      stem: "Why does the auditor of Fairlight Fashions review selling prices achieved after the year end?",
      options: [
        "To check inventory is not above its NRV",
        "To confirm the existence of the inventory",
        "To test the completeness of sales",
        "To set next year's materiality"
      ],
      answer: 0,
      wrong: { 1: "Existence is tested at the count.", 2: "Completeness of sales is tested from despatch records.", 3: "Materiality is set from the current statements." },
      why: "If goods sell after the year end for less than cost plus selling costs, their net realisable value was below cost at the year end and they must be written down.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-04", o: "e1b", type: "mc", marks: 2, diff: 2,
      stem: "Which written representation does ISA 560 require about subsequent events?",
      options: [
        "That no events have happened since the year end",
        "That the auditor has been told of every board meeting",
        "That events needing adjustment or disclosure are dealt with",
        "That the company will continue trading for the next five years"
      ],
      answer: 2,
      wrong: { 0: "Events always happen; the point is how they are reflected.", 1: "This is not the representation ISA 560 requires.", 3: "No five-year promise is required." },
      why: "Management confirms in writing that all events after the date of the statements for which the framework requires adjustment or disclosure have been adjusted or disclosed.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-05", o: "e1b", type: "mc", marks: 2, diff: 2,
      stem: "When should the auditor of Granby plc perform the subsequent events review?",
      options: [
        "Straight after the year end, as part of interim work",
        "At the planning stage",
        "As close as practicable to the report date",
        "After the statements have been issued"
      ],
      answer: 2,
      wrong: { 0: "Work done early would miss events up to the report date.", 1: "Planning is too early to cover the period.", 3: "The active duty ends at the report date." },
      why: "The review must cover the period up to the report date, so it is done as close as practicable to that date, with any gap updated by inquiry.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-06", o: "e1b", type: "match", marks: 2, diff: 2,
      stem: "Match each procedure to what it is most likely to reveal.",
      rows: [
        "Reading the latest monthly management accounts",
        "Reviewing correspondence with the company's lawyers",
        "Reviewing payments made after the year end"
      ],
      cols: ["Poor trading since the year end", "The outcome of legal claims", "Liabilities missing at the year end"],
      answer: [0, 1, 2],
      why: "Management accounts show results since the year end. Lawyers' letters show how claims are going. Payments after the year end for goods or services received before it may point to unrecorded liabilities.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-07", o: "e1b", type: "mc", marks: 2, diff: 3,
      stem: "Board minutes of Oxley Ltd for February say a claim by a former employee, for an accident in November, was settled for $200,000. Oxley's year end is 31 December and it provided $50,000. Materiality is $60,000. What should the auditor do?",
      options: [
        "Ask Oxley to disclose the settlement only",
        "Accept $50,000 because the settlement came after the year end",
        "Ask Oxley to increase the provision to $200,000",
        "Ask Oxley to remove the provision"
      ],
      answer: 2,
      wrong: { 0: "The settlement confirms a year-end obligation, so it is adjusted, not only disclosed.", 1: "Adjusting events after the year end must be reflected.", 3: "An obligation existed at the year end." },
      why: "The accident happened before the year end, so the settlement is evidence of the obligation at that date: an adjusting event. The $150,000 shortfall is material, so the provision should be $200,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-08", o: "e1b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO inquiries should the auditor of Merton Ltd make of management about events since the year end?",
      options: [
        "Whether any assets have been destroyed, for example by fire or flood",
        "What audit fee management expects next year",
        "Whether any new commitments or borrowings have been entered into",
        "How many staff took holiday in January",
        "Which audit firm a competitor uses"
      ],
      answer: [0, 2],
      wrong: { 1: "Next year's fee is not a subsequent event.", 3: "Holiday taken does not affect the statements.", 4: "A competitor's auditor is irrelevant." },
      why: "ISA 560's inquiries include whether assets have been destroyed and whether new commitments, borrowings or guarantees have been entered into, as these may need adjustment or disclosure.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-09", o: "e1b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a procedure for reviewing subsequent events?",
      options: [
        "Reading interim financial statements prepared after the year end",
        "Reviewing lawyers' correspondence on claims",
        "Reading minutes of meetings held after the year end",
        "Observing the inventory count on the last day of the year"
      ],
      answer: 3,
      wrong: { 0: "Interim statements show trading after the year end.", 1: "Lawyers' letters show the outcome of claims.", 2: "Later minutes show decisions and events." },
      why: "Observing the year-end count is a procedure on the existence of inventory at the year end. The others look at what happened between the year end and the report date.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-10", o: "e1b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about the subsequent events review.\n1. The auditor should obtain an understanding of management's procedures for identifying events after the year end.\n2. The auditor should read the latest available interim financial statements.\nWhich statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also a required procedure.", 1: "Statement 1 is also a required procedure.", 3: "Both are procedures ISA 560 describes." },
      why: "ISA 560 lists both: understanding management's own procedures for finding subsequent events and reading the latest interim statements, together with inquiries and reading minutes.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-11", o: "e1b", type: "mc", marks: 2, diff: 2,
      stem: "Halsey Ltd faces a customer's claim that was still open at the year end. Which procedure gives the most reliable evidence of its likely outcome?",
      options: [
        "Ask the sales director whether the claim will succeed",
        "Read Halsey's press releases",
        "Review the claim in the prior year's file",
        "Review letters from Halsey's lawyers and ask them"
      ],
      answer: 3,
      wrong: { 0: "The sales director's view is not independent or expert.", 1: "Press releases are not evidence on the claim's outcome.", 2: "Last year's file cannot show later developments." },
      why: "The lawyers handling the claim are best placed to assess it. Their letters and a direct inquiry give more reliable evidence than management's opinion.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-12", o: "e1b", type: "mc", marks: 2, diff: 1,
      stem: "The auditor's active review of subsequent events covers the period from the date of the financial statements to the date of ________.\nWhich words correctly complete this sentence?",
      options: ["the annual general meeting", "the auditor's report", "issue of the statements", "the next year end"],
      answer: 1,
      wrong: { 0: "The AGM is usually after the report date.", 2: "After the report date the auditor only acts on facts that come to light.", 3: "The review does not run for a year." },
      why: "ISA 560's active duty to perform procedures runs up to the date of the auditor's report.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-13", o: "e1b", type: "mc", marks: 2, diff: 3,
      stem: "In March, Bexley Ltd's largest customer, 40% of revenue, ended its contract. Bexley's year end was 31 December. Which response is most appropriate?",
      options: [
        "Review forecasts and discuss going concern",
        "Reduce year-end revenue by 40%",
        "Take no action as the event is after the year end",
        "Ask the customer to confirm in writing that the contract continues"
      ],
      answer: 0,
      wrong: { 1: "Revenue earned before the year end is not affected.", 2: "A material event may need disclosure and may affect going concern.", 3: "The contract has already ended." },
      why: "Losing a major customer after the year end is non-adjusting, but it may be disclosed and could threaten going concern. The auditor reviews forecasts and discusses management's plans.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-14", o: "e1b", type: "mc", marks: 2, diff: 2,
      stem: "Reviewing payments made after the year end, the auditor of Calloway Ltd finds a $45,000 payment for goods received in December, not included in payables at 31 December. What does this suggest?",
      options: [
        "Payables are understated",
        "Revenue is overstated",
        "Inventory is overstated",
        "Cash is understated"
      ],
      answer: 0,
      wrong: { 1: "The payment relates to purchases, not sales.", 2: "If goods were received and counted, inventory is right but the liability is missing.", 3: "The payment was made after the year end, so year-end cash is unaffected." },
      why: "Goods received before the year end create a liability at that date. If it was not recorded, payables are understated: after-date payments are a key test of completeness of liabilities.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-15", o: "e1b", type: "match", marks: 2, diff: 2,
      stem: "Stanway plc's year end is 31 December and the auditor's report is due in March. Does each of the following give evidence about events between the year end and the report date?",
      rows: [
        "Reading the audit committee's minutes for February",
        "Agreeing the year-end bank balance to the bank confirmation",
        "Asking management about developments in a disputed claim",
        "Recalculating the depreciation charge for the year"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "February minutes and inquiries about a claim look at what has happened since the year end. The bank confirmation tests the balance at the year end itself, and recalculating depreciation tests the year's charge, so neither covers later events.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-e1-01", area: "e", o: ["e1a", "e1b"],
      scenario: "Ravensworth Engineering Ltd's year end is 30 September 20X5. The audit is near completion and the auditor's report is due to be signed on 10 December 20X5. Materiality is $50,000. The audit senior, Anya Drummond, has noted five matters. First, on 2 November a customer, Hollis Builders, which owed $120,000 at the year end, entered liquidation; the liquidator expects to pay nothing. Second, on 20 November a fire at one depot destroyed machinery with a carrying amount of $300,000; the machinery is insured for $180,000 and the business can continue. Third, the board minutes for October record a decision to buy a rival business for $2m. Fourth, in October Ravensworth sold, for net proceeds of $40,000, finished goods that it held at the year end at their cost of $55,000. Fifth, on 1 December it issued 500,000 new shares for cash.",
      items: [
        {
          id: "mtq-e1-01-1", type: "match", marks: 2, diff: 2,
          stem: "Classify each of the third, fourth and fifth matters at Ravensworth.",
          rows: ["Purchase of the rival business", "Sale of finished goods for $40,000", "Issue of new shares"],
          cols: ["Adjusting", "Non-adjusting"],
          answer: [1, 0, 1],
          why: "The sale below cost shows that the goods' net realisable value at the year end was below cost: adjusting. The acquisition and the share issue arise from decisions after the year end: non-adjusting.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e1-01-2", type: "mc", marks: 2, diff: 2,
          stem: "What adjustment, if any, is needed for Hollis Builders?",
          options: [
            "Disclose the liquidation; no adjustment",
            "Write down the receivable by $60,000",
            "No adjustment or disclosure",
            "Write off the receivable of $120,000"
          ],
          answer: 3,
          wrong: { 0: "The liquidation is adjusting, so the figure is changed.", 1: "Nothing is expected from the liquidator, so the whole debt is lost.", 2: "$120,000 exceeds materiality of $50,000." },
          why: "The debt existed at 30 September and nothing will be recovered, so the full $120,000 is written off. It is above materiality, so it must be adjusted.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e1-01-3", type: "mc", marks: 2, diff: 2,
          stem: "How should the fire be reflected in the statements for the year to 30 September 20X5?",
          options: [
            "Write down machinery by $300,000",
            "Write down machinery by $120,000",
            "Disclose the event and its effect",
            "Prepare the statements on a break-up basis"
          ],
          answer: 2,
          wrong: { 0: "The fire was after the year end; the year-end carrying amount is not changed.", 1: "This is the uninsured loss, but the event is still non-adjusting.", 3: "The business can continue, so the going concern basis stays." },
          why: "The fire is a non-adjusting event. The uninsured loss of $120,000 is material, so the nature of the event and an estimate of its financial effect are disclosed.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e1-01-4", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO procedures should Anya carry out before 10 December on these matters?",
          options: [
            "Inspect the liquidator's letter about Hollis Builders",
            "Re-perform the inventory count at the depot",
            "Inspect the insurance policy and correspondence with the insurer about the fire",
            "Confirm the year-end bank balance again",
            "Review the prior year's minutes"
          ],
          answer: [0, 2],
          wrong: { 1: "A count now does not address these events.", 3: "The year-end bank balance is not affected by these matters.", 4: "Last year's minutes cannot show events after this year end." },
          why: "The liquidator's letter shows how much, if anything, will be recovered. The insurance policy and the insurer's letters show the expected claim, so the uninsured loss in the disclosure can be checked.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e1-01-5", type: "mc", marks: 2, diff: 3,
          stem: "On 15 December, after the report is signed but before the statements are issued, Anya learns of a material event. Which statement about the auditor's duty is correct?",
          options: [
            "The auditor need do nothing because the report is signed",
            "The auditor must perform a full new subsequent events review at once",
            "The auditor must discuss it with management and consider amendment",
            "The auditor must withdraw from the engagement"
          ],
          answer: 2,
          wrong: { 0: "Facts that come to light before issue must be acted on.", 1: "There is no duty to search after the report date; extending procedures follows only if the statements are amended.", 3: "Withdrawal is not the required response." },
          why: "After the report date there is no duty to search, but a fact that might have changed the report must be discussed with management, and the auditor decides whether the statements need amending.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
