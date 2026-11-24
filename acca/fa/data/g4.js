// ACCA FA part G4: Events after the reporting period (IAS 10). Original content (see acca/tools/FORMAT.md).
(window.ACCA_FA_DATA = window.ACCA_FA_DATA || {}).g4 = {
  lessons: {
    g4a: {
      cap: "After the year end",
      tldr: "Events after the reporting period happen between the year end and the date the statements are authorised for issue.",
      icon: "flag",
      points: [
        { h: "The window", t: "IAS 10 covers events, **favourable and unfavourable**, that happen **between the end of the reporting period and the date the statements are authorised for issue**." },
        { h: "When it closes", t: "The window closes when the **board authorises** the statements for issue. If shareholders approve them later, at the annual general meeting, the board's date still ends the window." },
        { h: "Date disclosed", t: "The entity discloses the **date of authorisation** and **who gave it**, so users know that nothing after that date is reflected." },
        { h: "Outside the window", t: "Events **during** the year are recorded in the normal way. Events **after authorisation** are outside IAS 10: the statements already issued are not changed." },
        { h: "Announcements", t: "An event still counts if it happens after the entity has **announced its profit** or other figures, as long as it is before authorisation." },
        { h: "Two kinds", t: "**Adjusting** events give evidence of conditions that **existed at the reporting date**. **Non-adjusting** events show conditions that **arose after** it. G4(b) sorts and reports them." }
      ],
      visual: {
        kind: "flow", title: "The IAS 10 window",
        steps: [
          { h: "Reporting date", t: "The year end: the position the statements show" },
          { h: "Events after", t: "Inside the window: may change the figures or need a note" },
          { h: "Authorised for issue", t: "The board approves the statements: the window closes" },
          { h: "Later events", t: "Outside IAS 10: the statements are not changed" }
        ]
      },
      terms: [
        { t: "Event after the reporting period", d: "An event, favourable or unfavourable, between the end of the reporting period and the date the statements are authorised for issue." },
        { t: "End of the reporting period", d: "The last day of the period the statements cover, also called the reporting date or year end." },
        { t: "Date of authorisation for issue", d: "The date the board (or other governing body) approves the statements for issue; it closes the IAS 10 window." },
        { t: "Adjusting event", d: "An event that gives evidence of conditions that existed at the end of the reporting period." },
        { t: "Non-adjusting event", d: "An event that shows conditions that arose after the end of the reporting period." }
      ],
      example: {
        scenario: "Westbourne Fabrics Ltd's year ends on 31 December 20X5. The board authorises the statements for issue on 16 March 20X6, and shareholders approve them at the meeting on 28 April 20X6. Events: a customer fails on 9 February 20X6; a storm damages the roof on 2 April 20X6.",
        steps: [
          "The window runs from 31 December 20X5 to 16 March 20X6, the board's date, not the meeting's.",
          "9 February 20X6 is inside the window: the customer's failure is an event after the reporting period.",
          "2 April 20X6 is after authorisation: the storm is outside IAS 10.",
          "The note gives 16 March 20X6 as the date of authorisation and says the board gave it."
        ],
        answer: "Only the customer's failure is an IAS 10 event; whether it adjusts the figures is decided next (G4(b))."
      },
      traps: [
        { wrong: "The window ends at the annual general meeting.", right: "It ends when the statements are authorised for issue by the board." },
        { wrong: "Only bad news counts.", right: "Favourable events are events after the reporting period too." },
        { wrong: "Every event after the year end changes the figures.", right: "Only adjusting events do; material non-adjusting events are disclosed in a note." },
        { wrong: "Events after authorisation must be added to the issued statements.", right: "They are outside IAS 10; the statements are not changed." }
      ],
      check: {
        q: "A company's year ends on 30 June and its statements are authorised for issue on 20 September. Which date falls in the IAS 10 window?",
        options: ["15 August", "25 June", "1 October"],
        answer: 0,
        why: "15 August is after the year end and before authorisation. 25 June is in the year itself; 1 October is after authorisation."
      }
    },
    g4b: {
      cap: "Adjust or disclose?",
      tldr: "Adjusting events change the figures because they show year-end conditions; material non-adjusting events go in a note only.",
      icon: "scale",
      points: [
        { h: "Adjusting events", t: "They give evidence of a condition **at the reporting date**, so the amounts in the statements are **changed** to reflect it." },
        { h: "Typical adjusting events", t: "A court case confirming a **year-end obligation**; a customer's **insolvency** showing a debt was already bad; inventory **sold below cost**; the final cost or proceeds of assets bought or sold **before** the year end; **fraud or errors** found." },
        { h: "Non-adjusting events", t: "They show conditions that **arose after** the reporting date, so the figures are **not changed**. A note is given if the event is **material**." },
        { h: "Typical non-adjusting", t: "A **fire or flood**; a fall in **investment values**; a major **acquisition or disposal**; a **share issue**; a **restructuring** or closure announced; large **exchange rate** changes; new claims arising from later events." },
        { h: "What the note says", t: "For each material non-adjusting event: its **nature** and an **estimate of its financial effect**, or a statement that **no estimate can be made**." },
        { h: "Dividends", t: "Equity dividends **declared after** the reporting date are **not a liability** at that date. They are disclosed in a note." },
        { h: "Going concern", t: "If after the year end management decides to **liquidate or stop trading**, or has no realistic alternative, the statements are **not prepared on a going concern basis**, even though the cause arose later." },
        { h: "The one question", t: "Ask **when the condition began**. Already there at the year end: **adjust**. Arose afterwards: **disclose** if material." }
      ],
      visual: {
        kind: "compare", title: "Adjusting and non-adjusting events",
        cols: ["Adjusting", "Non-adjusting"],
        rows: [
          { h: "Condition", cells: ["Existed at the reporting date", "Arose after the reporting date"] },
          { h: "Figures", cells: ["Changed to reflect the evidence", "Not changed"] },
          { h: "Note", cells: ["Disclosures updated where they relate", "Nature and effect, if material"] },
          { h: "Example", cells: ["Year-end customer found insolvent", "Warehouse destroyed by fire"] },
          { h: "Example", cells: ["Year-end inventory sold below cost", "New shares issued"] }
        ]
      },
      terms: [
        { t: "Adjusting event", d: "An event after the reporting period giving evidence of a condition at the reporting date; the figures are changed." },
        { t: "Non-adjusting event", d: "An event after the reporting period showing a condition that arose later; disclosed in a note if material." },
        { t: "Net realisable value", d: "The estimated selling price less the costs of completing and selling an item; a sale below cost after the year end gives evidence of it." },
        { t: "Going concern basis", d: "Preparing the statements on the assumption that the entity will continue trading for the foreseeable future." }
      ],
      example: {
        scenario: "Holloway Brothers Ltd's year ends on 31 December 20X6; draft profit is $480,000 and the statements are authorised on 20 March 20X7. On 15 February a customer owing $12,000 at the year end goes into liquidation and will pay nothing. In January, inventory costing $30,000 is sold for $22,000, with selling costs of $1,000. On 1 March a fire destroys plant with a carrying amount of $50,000.",
        steps: [
          "Customer: the debt was already bad at the year end, so adjust: write off $12,000.",
          "Inventory: net realisable value is $22,000 - $1,000 = $21,000, below cost of $30,000, so adjust: write down $9,000.",
          "Fire: the condition arose on 1 March, so do not adjust; the loss is material, so disclose it in a note.",
          "Revised profit: $480,000 - $12,000 - $9,000 = $459,000."
        ],
        answer: "Profit is $459,000; the fire appears only in a note, with an estimate of its effect of $50,000."
      },
      traps: [
        { wrong: "A customer failing after the year end is non-adjusting.", right: "The insolvency usually confirms the debt was already bad at the year end, so it adjusts." },
        { wrong: "A dividend declared after the year end is a year-end liability.", right: "There was no obligation at the year end; it is disclosed in a note only." },
        { wrong: "A fire after the year end reduces the asset at the year end.", right: "The asset was intact at the year end; the fire is non-adjusting." },
        { wrong: "Every non-adjusting event is disclosed.", right: "Only material ones need a note." }
      ],
      check: {
        q: "Inventory held at the year end is sold soon after for less than its cost. How is this treated under IAS 10?",
        options: ["As an adjusting event", "As a non-adjusting event", "As outside IAS 10"],
        answer: 0,
        why: "The sale gives evidence of the inventory's net realisable value at the year end, so the inventory is written down."
      }
    }
  },
  questions: [
    // g4a: the definition of an event after the reporting period
    {
      id: "g4a-01", o: "g4a", type: "mc", marks: 2, diff: 1,
      stem: "Under IAS 10, events after the reporting period are events that occur between the end of the reporting period and ________.\nWhich words correctly complete this sentence?",
      options: [
        "the date the statements are authorised for issue",
        "the date the statements are filed",
        "the date of the annual general meeting",
        "the date the auditors start their work"
      ],
      answer: 0,
      wrong: { 1: "Filing with a registrar comes after authorisation and is not the IAS 10 cut-off.", 2: "Shareholders may approve the statements later, but the window closes when they are authorised for issue.", 3: "When the audit starts has no bearing on the IAS 10 window." },
      why: "IAS 10 defines events after the reporting period as those between the end of the reporting period and the date the financial statements are authorised for issue.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4a-02", o: "g4a", type: "mc", marks: 2, diff: 1,
      stem: "Thornbury Glass Ltd's year ends on 31 December 20X6. Its board authorises the statements for issue on 18 March 20X7, shareholders approve them on 28 April 20X7 and they are filed on 30 May 20X7. What is the last date on which an event falls within IAS 10?",
      options: ["31 December 20X6", "18 March 20X7", "28 April 20X7", "30 May 20X7"],
      answer: 1,
      wrong: { 0: "This is the reporting date, where the window opens, not where it closes.", 2: "Shareholders' approval comes after authorisation; IAS 10 uses the board's date.", 3: "Filing comes after authorisation and does not extend the window." },
      why: "The window closes on the date the statements are authorised for issue: 18 March 20X7, even though shareholders approve them later.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4a-03", o: "g4a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following statements about events after the reporting period are correct?",
      options: [
        "They include only events that reduce profit",
        "They may be favourable or unfavourable to the entity",
        "They end on the date of the annual general meeting",
        "They end on the date the statements are authorised for issue",
        "They all change the amounts in the statements"
      ],
      answer: [1, 3],
      wrong: { 0: "Favourable events, such as a debt recovered, count as well.", 2: "The window closes at authorisation, which usually comes before the meeting.", 4: "Non-adjusting events do not change the amounts; material ones are disclosed." },
      why: "IAS 10 covers favourable and unfavourable events between the reporting date and the date the statements are authorised for issue.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4a-04", o: "g4a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about IAS 10 true or false?",
      rows: [
        "An event after the reporting period may be favourable to the entity.",
        "IAS 10 applies to events after the statements have been authorised for issue.",
        "An event still counts if it occurs after the profit was announced but before authorisation.",
        "The entity discloses the date its statements were authorised for issue."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "The window covers good and bad events up to authorisation, even after a profit announcement. Events after authorisation fall outside it. The date of authorisation is disclosed so users know where the window ended.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4a-05", o: "g4a", type: "mc", marks: 2, diff: 1,
      stem: "An event after the reporting period that gives evidence of conditions that existed at the end of the reporting period is called ________.\nWhich words correctly complete this sentence?",
      options: ["an adjusting event", "a non-adjusting event", "a contingent liability", "a prior period error"],
      answer: 0,
      wrong: { 1: "A non-adjusting event shows conditions that arose after the reporting date.", 2: "A contingent liability is a possible obligation, a term from IAS 37, not a kind of event.", 3: "A prior period error relates to statements already issued for earlier periods." },
      why: "IAS 10 calls events that give evidence of conditions at the reporting date adjusting events, because the figures are adjusted for them.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4a-06", o: "g4a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following describes a non-adjusting event after the reporting period?",
      options: [
        "An event giving evidence of a condition at the year end",
        "An event in the year, discovered only after the year end",
        "An event occurring after the statements are authorised",
        "An event showing a condition that arose after the year end"
      ],
      answer: 3,
      wrong: { 0: "Evidence of a condition at the year end makes an event adjusting.", 1: "A condition already present in the year, found later, is adjusting.", 2: "Events after authorisation fall outside IAS 10 altogether." },
      why: "A non-adjusting event is one that indicates conditions that arose after the reporting period, so the year-end figures are not changed.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4a-07", o: "g4a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: The notes disclose the date the statements were authorised for issue and who authorised them. 2: If shareholders must approve the statements after the board, the IAS 10 window ends on the shareholders' approval. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: the window ends when the board authorises the statements, even if shareholders approve them later.", 2: "Statement 2 is false, so both cannot be correct.", 3: "Statement 1 is true: IAS 10 requires the date and who gave the authorisation." },
      why: "IAS 10 requires disclosure of the date of authorisation and who gave it. The window ends at the board's authorisation, not at a later approval by shareholders.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4a-08", o: "g4a", type: "mc", marks: 2, diff: 2,
      stem: "Priya Rawal is finance director of Kestrel Bay Ltd, whose year ends on 31 March 20X7. The board authorised the statements for issue on 12 June 20X7 and they were sent to shareholders on 1 July. On 20 June a fire destroyed the company's main warehouse. How does IAS 10 treat the fire in these statements?",
      options: [
        "As an adjusting event: the warehouse is written off",
        "As a non-adjusting event disclosed in a note",
        "As outside IAS 10: the statements are not changed",
        "As a contingent liability disclosed in a note"
      ],
      answer: 2,
      wrong: { 0: "The warehouse was intact at the year end, and the fire is after authorisation anyway.", 1: "A note is needed only for events up to authorisation; this fire came after it.", 3: "A fire loss is not a possible obligation, and the event is outside the window." },
      why: "The window closed when the board authorised the statements on 12 June. A fire on 20 June falls outside IAS 10, so the authorised statements are not changed.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4a-09", o: "g4a", type: "mc", marks: 2, diff: 2,
      stem: "Larchfield Ltd's year ends on 31 December 20X5 and its statements are authorised for issue on 10 March 20X6. Which of the following is NOT an event after the reporting period?",
      options: [
        "A customer's liquidation on 14 January 20X6",
        "An issue of new shares on 2 March 20X6",
        "A warehouse flood on 20 March 20X6",
        "A fall in its investments' value on 8 February 20X6"
      ],
      answer: 2,
      wrong: { 0: "14 January falls between the year end and authorisation, so it is in the window.", 1: "2 March is before authorisation on 10 March, so it is in the window.", 3: "8 February is inside the window, even though it does not change the figures." },
      why: "Only events between 31 December 20X5 and 10 March 20X6 are events after the reporting period. The flood on 20 March came after authorisation.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4a-10", o: "g4a", type: "mc", marks: 2, diff: 2,
      stem: "Why does IAS 10 require an entity to disclose the date its financial statements were authorised for issue?",
      options: [
        "It sets the date on which dividends become payable",
        "It tells users events after that date are not reflected",
        "It fixes the exchange rate used to translate balances",
        "It is the date on which income tax becomes payable"
      ],
      answer: 1,
      wrong: { 0: "Dividend payment dates are set when dividends are declared, not by authorisation.", 2: "Year-end balances are translated at the reporting date rate, not the authorisation date.", 3: "Tax due dates are set by tax law, not by authorisation of the statements." },
      why: "The statements reflect nothing after authorisation, so users need that date to know how far the information on later events goes.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4a-11", o: "g4a", type: "match", marks: 2, diff: 2,
      stem: "Ravensworth Ltd's year ends on 30 September 20X8. Its board authorises the statements for issue on 5 December 20X8, and the annual general meeting is on 20 January 20X9. Is each event an event after the reporting period?",
      rows: ["An event on 28 September 20X8", "An event on 14 November 20X8", "An event on 10 December 20X8", "An event on 2 October 20X8"],
      cols: ["Yes", "No"],
      answer: [1, 0, 1, 0],
      why: "Only events from 1 October to 5 December 20X8 are in the window. 28 September is in the year itself, recorded in the normal way; 10 December is after authorisation, so outside IAS 10 even though it is before the meeting.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4a-12", o: "g4a", type: "mc", marks: 2, diff: 1,
      stem: "An adjusting event gives evidence of conditions that existed ________, while a non-adjusting event shows conditions that arose ________.\nWhich words correctly complete this sentence?",
      options: [
        "after the reporting date; at the reporting date",
        "at the start of the year; at the reporting date",
        "at the authorisation date; after authorisation",
        "at the reporting date; after the reporting date"
      ],
      answer: 3,
      wrong: { 0: "The two are swapped: adjusting events relate to conditions already present at the year end.", 1: "The test looks at the reporting date, not the start of the year.", 2: "The test is the reporting date; authorisation only closes the window." },
      why: "IAS 10 sorts events by when the condition existed: at the reporting date (adjusting) or only after it (non-adjusting).",
      rev: ["solve", "fact"]
    },
    {
      id: "g4a-13", o: "g4a", type: "mr", marks: 2, diff: 2,
      stem: "Ashgrove Ltd's year ends on 31 December 20X4 and its statements are authorised for issue on 3 April 20X5. Which TWO of the following are events after the reporting period?",
      options: [
        "A customer default on 15 December 20X4",
        "A large new order won on 20 February 20X5",
        "A machine breakdown on 10 April 20X5",
        "A legal claim settled on 12 March 20X5",
        "A rent payment made on 30 December 20X4"
      ],
      answer: [1, 3],
      wrong: { 0: "15 December is within the year, so it is recorded in the normal way.", 2: "10 April is after authorisation, so it falls outside IAS 10.", 4: "30 December is within the year, so it is an ordinary transaction." },
      why: "Events after the reporting period fall between 31 December 20X4 and 3 April 20X5. The order and the settlement both fall in that window.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4a-14", o: "g4a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following statements about events after the reporting period is correct?",
      options: [
        "Some change the figures and some need only a note",
        "All of them change the figures in the statements",
        "None affect the statements, as they follow the year end",
        "All of them are disclosed, however small they are"
      ],
      answer: 0,
      wrong: { 1: "Non-adjusting events do not change the figures.", 2: "Adjusting events change the figures, and material non-adjusting events are disclosed.", 3: "Only material non-adjusting events need a note." },
      why: "IAS 10 splits events into adjusting events, which change the amounts recognised, and non-adjusting events, which are disclosed in a note if material.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4a-15", o: "g4a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements about IAS 10 is FALSE?",
      options: [
        "Material non-adjusting events are disclosed in a note",
        "An adjusting event changes the amounts recognised",
        "The window ends on the annual general meeting date",
        "An event after the reporting period may raise profit"
      ],
      answer: 2,
      wrong: { 0: "This is true: the note gives the nature and estimated effect.", 1: "This is true: adjusting events change the figures.", 3: "This is true: an adjusting event can be favourable, such as a debt later paid in full." },
      why: "The IAS 10 window ends when the statements are authorised for issue, usually by the board, not at the shareholders' meeting.",
      rev: ["solve", "fact"]
    },
    // g4b: adjusting and non-adjusting events and how each is reported
    {
      id: "g4b-01", o: "g4b", type: "match", marks: 2, diff: 1,
      stem: "Fenwick Instruments Ltd's year ends on 31 December. Before its statements are authorised for issue, the following happen. Classify each event.",
      rows: [
        "A customer owing money at the year end is declared insolvent in February",
        "A warehouse is destroyed by fire in January",
        "Inventory held at the year end is sold in January for less than cost",
        "The company issues new shares in February"
      ],
      cols: ["Adjusting", "Non-adjusting"],
      answer: [0, 1, 0, 1],
      why: "The insolvency and the sale below cost give evidence of year-end conditions (a bad debt, a lower net realisable value), so they adjust. The fire and the share issue arose after the year end.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4b-02", o: "g4b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is an adjusting event for Brindle Logistics Ltd, whose year ends on 31 December?",
      options: [
        "A fall in the market value of its investments in January",
        "A court ruling in February on damages for a November accident",
        "The announcement in February of a plan to close a depot",
        "A final dividend declared by the directors in March"
      ],
      answer: 1,
      wrong: { 0: "The fall reflects market conditions after the year end, so it is non-adjusting.", 2: "The closure plan was made after the year end, so it is non-adjusting.", 3: "A dividend declared after the year end is not a year-end liability; it is disclosed." },
      why: "The accident happened before the year end, so the obligation existed then. The court ruling gives evidence of its amount, so the provision is adjusted.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4b-03", o: "g4b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are non-adjusting events for a company with a 31 December year end?",
      options: [
        "The purchase of another company in February",
        "The discovery in January of a fraud that overstated year-end receivables",
        "A sharp fall in a foreign exchange rate in February",
        "Agreeing in January the final price of a machine bought in December",
        "The sale in January of year-end inventory for less than cost"
      ],
      answer: [0, 2],
      wrong: { 1: "The fraud shows the year-end figures were wrong, so it is adjusting.", 3: "Settling the cost of an asset bought before the year end is adjusting.", 4: "The sale gives evidence of net realisable value at the year end, so it is adjusting." },
      why: "A business acquisition and an exchange rate movement after the year end reflect conditions that arose later, so they are non-adjusting and disclosed if material.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4b-04", o: "g4b", type: "num", marks: 2, diff: 2,
      stem: "Pembury Traders Ltd's year ends on 30 June 20X7 and its statements are authorised for issue on 15 September 20X7. The table gives the draft profit and the events found after the year end. What is the revised profit for the year? Give your answer to the nearest $.",
      table: { caption: "Pembury Traders Ltd", head: ["Item", "$"], rows: [["Draft profit for the year", "214,600"], ["Year-end inventory included at cost", "18,400"], ["July: that inventory sold for", "15,900"], ["Selling costs on that sale", "600"], ["August: year-end customer balance now irrecoverable", "4,250"], ["August: equipment destroyed by flood (carrying amount)", "26,000"]] },
      answer: { value: 207250, dp: 0, unit: "$" },
      steps: [
        "Inventory: net realisable value $15,900 - $600 = $15,300; write-down $18,400 - $15,300 = $3,100 (adjusting).",
        "Customer: the debt was bad at the year end; write off $4,250 (adjusting).",
        "Flood: the condition arose after the year end; no adjustment (a note if material).",
        "Revised profit: $214,600 - $3,100 - $4,250 = $207,250."
      ],
      why: "The inventory sale and the customer's failure give evidence of year-end conditions, so they adjust profit. The flood arose after the year end and is non-adjusting.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4b-05", o: "g4b", type: "mc", marks: 2, diff: 2,
      stem: "Tilbury Paints Ltd's draft profit for the year is $96,000. Before authorisation, it finds that inventory included at cost of $7,500 was sold after the year end for $6,800, less a 5% sales commission. The directors also declared a dividend of $10,000 after the year end. What is the revised profit?",
      options: ["$95,300", "$84,960", "$96,000", "$94,960"],
      answer: 3,
      wrong: { 0: "This leaves out the commission: net realisable value is $6,800 - $340 = $6,460, not $6,800.", 1: "This also deducts the dividend, which is not a year-end liability and is never an expense.", 2: "This ignores the sale, which gives evidence of a lower net realisable value at the year end." },
      why: "Commission is 5% x $6,800 = $340, so net realisable value is $6,460 and the write-down $7,500 - $6,460 = $1,040. Profit: $96,000 - $1,040 = $94,960. The dividend is only disclosed.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4b-06", o: "g4b", type: "mc", marks: 2, diff: 1,
      stem: "On 15 February 20X8, the directors of Ashdown Packaging Ltd declare a final dividend of $40,000 for the year to 31 December 20X7. How is it treated in the statements for the year to 31 December 20X7?",
      options: [
        "Recognised as a liability and deducted from retained earnings",
        "Disclosed in a note, with no liability recognised",
        "Charged as an expense in the statement of profit or loss",
        "Left out entirely, as it happened after the year end"
      ],
      answer: 1,
      wrong: { 0: "There was no obligation to pay at the year end, so no liability exists then.", 2: "Dividends are distributions of profit, never an expense.", 3: "IAS 10 requires a dividend declared after the reporting period to be disclosed." },
      why: "Under IAS 10 a dividend declared after the reporting period is not a liability at the reporting date. It is disclosed in the notes.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4b-07", o: "g4b", type: "mc", marks: 2, diff: 3,
      stem: "Two months after its year end, and before its statements are authorised, the directors of Ferncliff Hosiery Ltd decide to cease trading, as they have no realistic alternative. How must this be reflected?",
      options: [
        "Prepared as usual on a going concern basis, with a note",
        "Only the assets affected are written down at the year end",
        "Ignored, because the decision came after the year end",
        "Not prepared on a going concern basis"
      ],
      answer: 3,
      wrong: { 0: "IAS 10 does not allow the going concern basis once management has no realistic alternative to ceasing to trade.", 1: "The whole basis of preparation changes, not just a few assets.", 2: "IAS 10 makes this an exception: the decision affects the statements even though it came later." },
      why: "IAS 10 says statements are not prepared on a going concern basis if, after the reporting period, management decides to liquidate or cease trading, or has no realistic alternative.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4b-08", o: "g4b", type: "mc", marks: 2, diff: 1,
      stem: "What must be disclosed for each material non-adjusting event after the reporting period?",
      options: [
        "Its date and the names of the parties involved",
        "Its effect, adjusted into the figures and explained",
        "Its nature and an estimate of its financial effect",
        "Its nature only, with no figures given"
      ],
      answer: 2,
      wrong: { 0: "Names and dates alone do not tell users what the event means for the entity.", 1: "Non-adjusting events never change the figures.", 3: "An estimate of the effect is required, or a statement that one cannot be made." },
      why: "IAS 10 requires the nature of the event and an estimate of its financial effect, or a statement that such an estimate cannot be made.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4b-09", o: "g4b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: A fall in the market value of investments between the year end and authorisation is an adjusting event. 2: Discovering after the year end that the year's statements contain a material error is an adjusting event. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false: market values after the year end reflect later conditions.", 2: "Statement 1 is false, so both cannot be correct.", 3: "Statement 2 is true: an error shows the year-end figures were wrong." },
      why: "A later fall in market value is non-adjusting, as the value at the year end was different. An error found after the year end shows the statements are wrong, so it is adjusting.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4b-10", o: "g4b", type: "match", marks: 2, diff: 3,
      stem: "Morland Hotels Ltd's year ends on 31 March. Do the following events, all before authorisation, require the figures at 31 March to be adjusted?",
      rows: [
        "The amount of a staff bonus, which the company was obliged at the year end to pay, is fixed in May",
        "A major restructuring is announced in May",
        "The sale price of a vehicle sold in March, left open until checks were done, is agreed in April",
        "A customer starts a legal claim in May over an accident in April"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "Fixing a bonus owed at the year end and agreeing the proceeds of an asset sold before the year end both give evidence about year-end conditions. The restructuring and the claim arise from events after the year end.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4b-11", o: "g4b", type: "num", marks: 2, diff: 2,
      stem: "At its year end, 31 March, Cowley Joinery Ltd is owed $9,600 by a customer. On 20 May, before the statements are authorised, the customer's liquidator announces that creditors will receive 25 cents for every $1 owed. By how much should receivables at 31 March be reduced? Give your answer to the nearest $.",
      answer: { value: 7200, dp: 0, unit: "$" },
      steps: [
        "The liquidation gives evidence that the debt was impaired at the year end: an adjusting event.",
        "Amount recoverable: $9,600 x 0.25 = $2,400.",
        "Reduction: $9,600 - $2,400 = $7,200."
      ],
      why: "The customer's failure confirms the year-end debt was not fully recoverable, so receivables are reduced to the $2,400 expected and $7,200 is written off.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4b-12", o: "g4b", type: "mc", marks: 2, diff: 2,
      stem: "Tomasz Nowak, accountant at Redwing Ceramics Ltd (year end 31 October), learns that the company's kiln, carrying amount $60,000, was destroyed in a fire on 2 December. The loss is material and uninsured, and the statements are not yet authorised. What should Redwing do?",
      options: [
        "Disclose the fire and its estimated effect in a note",
        "Provide for the loss as a liability at 31 October",
        "Write the kiln down to nil at 31 October",
        "Take no action, as the fire was after the year end"
      ],
      answer: 0,
      wrong: { 1: "There was no obligation at the year end; a loss of an asset is not a liability.", 2: "The kiln was in working order at 31 October, so its year-end amount stands.", 3: "The event is material and inside the window, so it must be disclosed." },
      why: "The fire created a new condition after the year end, so it is non-adjusting. Being material, its nature and estimated effect of $60,000 are disclosed.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4b-13", o: "g4b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT an adjusting event for a company whose year ends on 31 March?",
      options: [
        "Evidence in May that inventory was damaged before 31 March",
        "Settlement in April of a claim for a breach in February",
        "A fall in April in the price of its quoted investments",
        "News in May that a customer was insolvent before 31 March"
      ],
      answer: 2,
      wrong: { 0: "The damage existed at the year end, so the inventory is written down.", 1: "The breach before the year end created the obligation; the settlement fixes its amount.", 3: "The insolvency existed at the year end, so the receivable is written off." },
      why: "Investment prices after the year end reflect market conditions that arose later, so the fall is non-adjusting, disclosed if material.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4b-14", o: "g4b", type: "mc", marks: 2, diff: 1,
      stem: "Inventory held by Calloway Sports Ltd at the year end cost $12,000. Soon after the year end it was sold for $11,200, paying a $500 commission on the sale. At what amount should this inventory be shown at the year end?",
      options: ["$11,500", "$12,000", "$11,200", "$10,700"],
      answer: 3,
      wrong: { 0: "This deducts the commission from cost; inventory is at the lower of cost and net realisable value.", 1: "Cost is higher than net realisable value, so cost cannot be used.", 2: "This leaves out the commission, a cost of selling." },
      why: "The sale is an adjusting event giving evidence of net realisable value: $11,200 - $500 = $10,700. This is below cost, so inventory is shown at $10,700.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4b-15", o: "g4b", type: "match", marks: 2, diff: 2,
      stem: "Pellow Furnishings Ltd's year ends on 31 December. How should each event, all before authorisation, be dealt with?",
      rows: [
        "A fire in February destroys a material part of its plant",
        "A customer owing a material sum at the year end is found insolvent in January",
        "A small order, immaterial to the company, is cancelled in January",
        "The board announces in February a plan to close a major division"
      ],
      cols: ["Adjust the figures", "Note only", "Neither"],
      answer: [1, 0, 2, 1],
      why: "The insolvency confirms a year-end bad debt, so the figures change. The fire and the closure plan arose later and are material, so a note is given. An immaterial non-adjusting event needs neither.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4b-16", o: "g4b", type: "mr", marks: 2, diff: 2,
      stem: "Halberd Ltd's year ends on 31 December 20X8. Which FOUR of these eight events, all occurring after the year end but before the statements are authorised for issue, are adjusting events?",
      options: [
        "Inventory held at the year end is sold below its cost",
        "A fire destroys one of the company's warehouses",
        "A customer owing money at the year end is declared bankrupt",
        "The company issues new ordinary shares",
        "A court case in progress at the year end is settled",
        "The market value of its investments falls sharply",
        "A fraud is found that shows the statements are wrong",
        "The board announces plans to close a division"
      ],
      answer: [0,2,4,6],
      wrong: { 1: "The fire is a new condition arising after the year end: a non-adjusting event, disclosed if material.", 3: "A share issue after the year end is a non-adjusting event.", 5: "A fall in market value after the year end reflects conditions that arose later: non-adjusting.", 7: "A plan announced after the year end is a non-adjusting event." },
      why: "Adjusting events give evidence of conditions that existed at the year end: the inventory's net realisable value, the customer's inability to pay, the obligation in the court case and the errors found by the fraud.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4a-16", o: "g4a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following does IAS 10 require an entity to disclose about the authorisation of its financial statements?",
      options: [
        "The date the statements were authorised for issue",
        "The date the auditors began their work",
        "Who gave the authorisation for issue",
        "The date the statements will be filed"
      ],
      answer: [0,2],
      wrong: { 1: "The start of the audit is not an IAS 10 disclosure.", 3: "The filing date is not required; the window for events after the reporting period ends at authorisation." },
      why: "IAS 10 asks for the date of authorisation for issue and who gave it, because events after that date are not reflected in the statements.",
      rev: ["solve", "fact"]
    },
    {
      id: "g4b-17", o: "g4b", type: "match", marks: 2, diff: 2,
      stem: "Corwen Ltd's year ends on 31 December 20X8 and its statements are authorised for issue on 20 March 20X9. Each event below occurs in between. Is each an adjusting event?",
      rows: [
        "A flood destroys inventory at its warehouse in February",
        "It issues 100,000 new ordinary shares in January",
        "The market value of its investments falls sharply in March",
        "It buys a rival company in February"
      ],
      cols: ["Yes","No"],
      answer: [1,1,1,1],
      why: "None is adjusting. Each reflects conditions that arose after the year end, so each is non-adjusting and, if material, disclosed with its nature and estimated effect.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: []
};
