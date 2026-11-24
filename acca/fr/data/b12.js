// ACCA FR part B12: Foreign currency transactions (IAS 21, a single entity). Original content (see acca/tools/FORMAT.md).
(window.ACCA_FR_DATA = window.ACCA_FR_DATA || {}).b12 = {
  lessons: {
    b12a: {
      cap: "Which currency?",
      tldr: "The functional currency is the one of the economy an entity operates in; the presentation currency is the one it reports in.",
      icon: "globe",
      points: [
        { h: "Functional currency", t: "The currency of the **primary economic environment** in which the entity operates: normally the one in which it mainly earns and spends cash. It is a matter of fact, not choice." },
        { h: "Primary indicators", t: "The currency that mainly influences **sales prices** (often the one prices are set and settled in); the currency of the country whose competition and rules set those prices; the currency that mainly influences **labour, material and other costs**." },
        { h: "Secondary indicators", t: "Where the primary ones are mixed: the currency in which **finance** is raised (loans, shares) and the currency in which receipts from operations are usually kept." },
        { h: "Presentation currency", t: "The currency in which the financial statements are **presented**. An entity may choose any; if it differs from the functional currency, the results are translated into it." },
        { h: "Foreign currency", t: "Any currency other than the entity's **functional currency**. A transaction in it is recorded in the functional currency at the spot rate on the transaction date." },
        { h: "Why adjust", t: "Exchange rates move. An amount still to be paid or received in a foreign currency will be settled at a different value, so **monetary items** are retranslated and the difference is a gain or loss." },
        { h: "Changing it", t: "The functional currency changes only when the underlying circumstances change, and the change is applied **prospectively** from that date." }
      ],
      visual: {
        kind: "compare", title: "Functional or presentation currency",
        cols: ["Functional currency", "Presentation currency"],
        rows: [
          { h: "What it is", cells: ["Currency of the main economic environment", "Currency the statements are shown in"] },
          { h: "Chosen?", cells: ["No: decided by the facts", "Yes: any currency"] },
          { h: "Decided by", cells: ["Sales prices, costs, then finance", "The entity's reporting needs"] },
          { h: "Transactions", cells: ["Recorded in it first", "Translated into it if different"] },
          { h: "Can it change?", cells: ["Only if circumstances change, prospectively", "Yes, by choice"] }
        ]
      },
      terms: [
        { t: "Functional currency", d: "The currency of the primary economic environment in which an entity operates." },
        { t: "Presentation currency", d: "The currency in which the financial statements are presented." },
        { t: "Foreign currency", d: "A currency other than the entity's functional currency." },
        { t: "Spot exchange rate", d: "The exchange rate for immediate delivery, used to record a transaction on the day it happens." },
        { t: "Exchange difference", d: "The difference that arises when the same number of foreign currency units is translated at different exchange rates." }
      ],
      example: {
        scenario: "Corwen Co is based in a country that uses the dinar. It sells machine parts worldwide at prices set in dollars, buys most materials in dollars and pays its engineers in dollars; its office rent and local taxes are in dinars, and its bank loan is in dinars.",
        steps: [
          "Sales prices: set and settled mainly in dollars, a primary indicator for the dollar.",
          "Costs: materials and labour mainly in dollars, a second primary indicator for the dollar.",
          "Rent and local taxes in dinars are small beside these and do not outweigh them.",
          "The dinar loan is a secondary indicator, looked at only if the primary ones were mixed."
        ],
        answer: "Corwen's functional currency is the dollar. Its dinar transactions are foreign currency transactions, and it may still choose to present its statements in dinars."
      },
      traps: [
        { wrong: "The functional currency is the local currency.", right: "It is the currency of the main economic environment, which may differ from the country's own currency." },
        { wrong: "An entity chooses its functional currency.", right: "It is decided by the facts; only the presentation currency is a choice." },
        { wrong: "Finance currency comes first.", right: "Sales prices and costs are the primary indicators; finance is secondary." },
        { wrong: "A change is applied retrospectively.", right: "A change of functional currency is applied prospectively from the date of change." }
      ],
      check: {
        q: "Which currency may an entity freely choose?",
        options: ["Its functional currency", "Its presentation currency", "The currency of its sales"],
        answer: 1,
        why: "The presentation currency is a choice; the functional currency is decided by the entity's economic environment."
      }
    },
    b12b: {
      cap: "Translating items",
      tldr: "Record at the spot rate; at the year end retranslate monetary items at the closing rate and take the difference to profit or loss.",
      icon: "arrows",
      points: [
        { h: "First record", t: "A foreign currency transaction is recorded at the **spot rate** on the date it happens. An **average rate** for a week or month may be used if rates do not move much." },
        { h: "Monetary items", t: "Cash, receivables, payables and loans: amounts to be received or paid in a fixed number of currency units. At the reporting date they are retranslated at the **closing rate**." },
        { h: "Non-monetary at cost", t: "Property, plant and equipment, inventory and non-refundable prepayments are **not retranslated**: they stay at the historical rate on the transaction date." },
        { h: "Non-monetary at fair value", t: "An item measured at fair value, such as investment property under the fair value model, is translated at the rate on the date the **fair value was measured**." },
        { h: "Inventory", t: "Compare cost at the historical rate with **net realisable value at the closing rate**, and carry the lower." },
        { h: "Exchange differences", t: "Differences on **settling** a monetary item, or on retranslating one at the year end, go to **profit or loss**, even before any cash moves." },
        { h: "Which IFRS 18 category", t: "An exchange difference goes in the same category of the statement of profit or loss as the item behind it: a trade payable's in **operating**, a loan's in **financing**." },
        { h: "Which way?", t: "For a $ entity, a dinar payable falls in $ when the dinar weakens (a gain) and rises when it strengthens (a loss); a receivable moves the other way." }
      ],
      visual: {
        kind: "compare", title: "Which rate at the reporting date?",
        cols: ["Kind", "Rate used", "Difference goes to"],
        rows: [
          { h: "Receivable, payable, loan, cash", cells: ["Monetary", "Closing rate", "Profit or loss"] },
          { h: "Plant, equipment, inventory at cost", cells: ["Non-monetary", "Historical rate", "None"] },
          { h: "Non-refundable deposit paid", cells: ["Non-monetary", "Historical rate", "None"] },
          { h: "Property at fair value", cells: ["Non-monetary", "Rate when fair value set", "With the fair value gain"] },
          { h: "Settled in the year", cells: ["Monetary", "Rate on settlement", "Profit or loss"] }
        ]
      },
      terms: [
        { t: "Monetary item", d: "Units of currency held, and assets and liabilities to be received or paid in a fixed or determinable number of currency units." },
        { t: "Non-monetary item", d: "An asset or liability with no right to receive or duty to pay a fixed number of currency units, such as plant or inventory." },
        { t: "Closing rate", d: "The spot exchange rate at the end of the reporting period." },
        { t: "Historical rate", d: "The exchange rate on the date of the original transaction." },
        { t: "Settlement", d: "Paying or receiving the amount owed, which ends a monetary item." }
      ],
      example: {
        scenario: "Wexcombe Co (functional currency $) bought goods for D 360,000 on credit on 1 October 20X4 when D 4.0 = $1. At its year end, 31 December 20X4, the goods are unsold, their net realisable value is above cost and the supplier is unpaid; D 4.5 = $1. It paid the supplier on 15 February 20X5 when D 3.6 = $1.",
        steps: [
          "1 October: record purchases and a payable of D 360,000 / 4.0 = $90,000.",
          "31 December: the payable is monetary: D 360,000 / 4.5 = $80,000. It fell by $10,000: an exchange gain in profit or loss for 20X4.",
          "The inventory is non-monetary at cost: it stays at $90,000 (its net realisable value is higher).",
          "15 February: paying D 360,000 costs D 360,000 / 3.6 = $100,000.",
          "The payable was $80,000, so the extra $20,000 is an exchange loss in profit or loss for 20X5."
        ],
        answer: "20X4: gain of $10,000, payable $80,000, inventory $90,000. 20X5: loss of $20,000 on settlement."
      },
      traps: [
        { wrong: "Retranslate plant at the closing rate.", right: "Plant held at cost is non-monetary and stays at the historical rate." },
        { wrong: "No gain until the cash moves.", right: "Retranslating a monetary item at the year end gives a gain or loss in profit or loss at once." },
        { wrong: "Exchange differences go to equity.", right: "On monetary items of a single entity they go to profit or loss." },
        { wrong: "Divide or multiply: either will do.", right: "With D 4.0 = $1, dollars = dinars / 4.0. Check: a weaker dinar (more per $) gives fewer dollars." }
      ],
      check: {
        q: "At the year end, which item is retranslated at the closing rate?",
        options: ["A machine bought in dinars", "A trade receivable in dinars", "Inventory bought in dinars"],
        answer: 1,
        why: "A receivable is a monetary item; plant and inventory at cost are non-monetary and stay at the historical rate."
      }
    }
  },
  questions: [
    // b12a: functional and presentation currency; why transactions need adjusting
    {
      id: "b12a-01", o: "b12a", type: "mc", marks: 2, diff: 1,
      stem: "How does IAS 21 The Effects of Changes in Foreign Exchange Rates define an entity's functional currency?",
      options: [
        "The currency in which the entity presents its financial statements",
        "The currency of the country where the entity is registered",
        "The currency of the primary economic environment in which it operates",
        "The currency in which the entity's shares are traded"
      ],
      answer: 2,
      wrong: { 0: "That is the presentation currency, which the entity may choose.", 1: "Registration alone does not decide it; the economic environment does, which may use another currency.", 3: "The currency of a share listing is not an indicator in IAS 21." },
      why: "The functional currency is the currency of the primary economic environment in which the entity operates, normally the one in which it mainly generates and spends cash.",
      rev: ['solve', 'fact']
    },
    {
      id: "b12a-02", o: "b12a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are primary indicators of an entity's functional currency under IAS 21?",
      options: [
        "The currency that mainly influences the entity's sales prices",
        "The currency in which the entity raises its loans",
        "The currency that mainly influences its labour and material costs",
        "The currency in which it keeps its receipts from operations",
        "The currency of the stock exchange where its shares are listed"
      ],
      answer: [0, 2],
      wrong: { 1: "The currency of finance is a secondary indicator, used when the primary ones are mixed.", 3: "The currency in which receipts are kept is also a secondary indicator.", 4: "A listing's currency is not one of IAS 21's indicators." },
      why: "IAS 21's primary indicators are the currency that mainly influences sales prices (and the country whose competition and rules set them) and the currency that mainly influences costs.",
      rev: ['solve', 'fact']
    },
    {
      id: "b12a-03", o: "b12a", type: "mc", marks: 2, diff: 2,
      stem: "Halberd Co is registered in a country whose currency is the crown. It sells oil worldwide at prices set and settled in dollars, and most of its drilling costs and staff are paid in dollars. Its head office costs and a small bank loan are in crowns. What is Halberd's functional currency?",
      options: [
        "The crown, because it is registered in that country",
        "The crown, because its bank loan is in crowns",
        "Whichever currency it chooses to report in",
        "The dollar, because it mainly sets its prices and costs"
      ],
      answer: 3,
      wrong: { 0: "Registration does not decide the functional currency; the economic environment does.", 1: "Finance is only a secondary indicator, and here the primary indicators clearly point to the dollar.", 2: "That is the presentation currency; the functional currency is not a choice." },
      why: "Sales prices and the main costs are in dollars, both primary indicators, so the dollar is the currency of Halberd's primary economic environment.",
      rev: ['solve', 'fact']
    },
    {
      id: "b12a-04", o: "b12a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following best describes an entity's presentation currency?",
      options: [
        "The currency it is required to use because of where it operates",
        "The currency in which it chooses to present its statements",
        "The currency in which most of its sales are made",
        "The currency of its largest foreign supplier"
      ],
      answer: 1,
      wrong: { 0: "That describes the functional currency, decided by the economic environment.", 2: "The currency of sales is an indicator of the functional currency, not the presentation currency.", 3: "A supplier's currency is at most a sign of a cost currency; it does not set the presentation currency." },
      why: "IAS 21 lets an entity present its financial statements in any currency; that chosen currency is its presentation currency.",
      rev: ['solve', 'fact']
    },
    {
      id: "b12a-05", o: "b12a", type: "match", marks: 2, diff: 2,
      stem: "For each factor, state how IAS 21 treats it in deciding an entity's functional currency.",
      rows: [
        "The currency in which its competitors' prices are set and its sales prices are regulated",
        "The currency in which it issued its bonds",
        "The currency in which its wages are mainly paid",
        "The currency in which it keeps the cash it collects from customers"
      ],
      cols: ["Primary indicator", "Secondary indicator"],
      answer: [0, 1, 0, 1],
      why: "Prices (and the country whose competition and rules set them) and the main costs are primary indicators. The currency of finance raised and of receipts kept are secondary indicators.",
      rev: ['solve', 'fact']
    },
    {
      id: "b12a-06", o: "b12a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: An entity may present its financial statements in a currency other than its functional currency. 2: An entity may choose its functional currency, provided it applies it consistently. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: the functional currency is decided by the economic environment, not chosen.", 2: "Statement 2 is false: consistency does not make the functional currency a choice.", 3: "Statement 1 is true: any presentation currency may be used." },
      why: "The presentation currency is a free choice, but the functional currency follows the facts of the entity's primary economic environment.",
      rev: ['solve', 'fact']
    },
    {
      id: "b12a-07", o: "b12a", type: "mc", marks: 2, diff: 2,
      stem: "Why does IAS 21 require a trade payable in a foreign currency to be retranslated at the reporting date?",
      options: [
        "Because the amount in the functional currency needed to settle it has changed",
        "Because all assets and liabilities are restated to current values",
        "Because the supplier may change the invoice price",
        "Because foreign transactions are first recorded at an estimate"
      ],
      answer: 0,
      wrong: { 1: "Non-monetary items such as plant are not restated; only monetary items are retranslated.", 2: "The number of foreign currency units owed is fixed; only the exchange rate has moved.", 3: "The transaction is recorded at the actual spot rate on the day, not an estimate." },
      why: "A payable is a monetary item: a fixed number of currency units to be paid. When the rate moves, the functional currency cost of settling it changes, so it is retranslated at the closing rate.",
      rev: ['solve', 'fact']
    },
    {
      id: "b12a-08", o: "b12a", type: "mc", marks: 2, diff: 1,
      stem: "A foreign currency transaction is first recorded in the functional currency at the ________. Which words correctly complete this sentence?",
      options: [
        "closing rate at the end of the reporting period",
        "average rate for the whole of the previous year",
        "spot exchange rate on the date of the transaction",
        "exchange rate on the date the cash is paid or received"
      ],
      answer: 2,
      wrong: { 0: "The closing rate is used later, to retranslate monetary items at the reporting date.", 1: "An average rate for a short period may be used if rates are stable, but not last year's average.", 3: "The settlement rate is used when the item is settled, not to record the transaction first." },
      why: "IAS 21 records a transaction on initial recognition at the spot rate between the functional and the foreign currency on the date of the transaction.",
      rev: ['solve', 'fact']
    },
    {
      id: "b12a-09", o: "b12a", type: "mc", marks: 2, diff: 2,
      stem: "Inver Co's functional currency is the dollar and it presents its statements in dollars. Which of its transactions is a foreign currency transaction under IAS 21?",
      options: [
        "A sale priced and invoiced in dollars to a customer abroad",
        "A loan in dollars taken from a bank in another country",
        "A purchase of materials invoiced and paid in euros",
        "A dividend paid in dollars to an overseas shareholder"
      ],
      answer: 2,
      wrong: { 0: "The sale is in dollars, Inver's functional currency; the customer's location does not matter.", 1: "The loan is in dollars, so no foreign currency is involved.", 3: "The dividend is paid in dollars, the functional currency." },
      why: "A foreign currency transaction is one denominated in a currency other than the functional currency. Where the other party is based is irrelevant.",
      rev: ['solve', 'fact']
    },
    {
      id: "b12a-10", o: "b12a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are monetary items?",
      options: [
        "A trade receivable to be settled in euros",
        "Inventory bought from a supplier abroad",
        "A loan payable in a foreign currency",
        "Rent paid in advance for the next six months",
        "Equipment bought from an overseas maker"
      ],
      answer: [0, 2],
      wrong: { 1: "Inventory gives no right to a fixed number of currency units: it is non-monetary.", 3: "A prepayment will be used up as a service, not repaid in cash: it is non-monetary.", 4: "Equipment is a non-monetary asset." },
      why: "Monetary items are rights to receive, or duties to pay, a fixed or determinable number of currency units: receivables, payables, loans and cash.",
      rev: ['solve', 'fact']
    },
    {
      id: "b12a-11", o: "b12a", type: "mc", marks: 2, diff: 3,
      stem: "During the year, Jessop Co's main market moved: it now sets and settles most of its prices, and pays most of its costs, in euros instead of dollars. How does IAS 21 deal with this?",
      options: [
        "The entity keeps the dollar, as a functional currency cannot change",
        "The change is applied retrospectively, restating prior years in euros",
        "The euro becomes the presentation currency, but the dollar stays functional",
        "The change is applied prospectively from the date the circumstances changed"
      ],
      answer: 3,
      wrong: { 0: "A functional currency changes when the underlying circumstances change, as here.", 1: "IAS 21 applies a change of functional currency prospectively, not retrospectively.", 2: "The presentation currency is a separate choice; the facts have changed the functional currency itself." },
      why: "The functional currency reflects the underlying circumstances; when they change, the new functional currency is used from the date of change, translating all items at the rate on that date.",
      rev: ['solve', 'fact']
    },
    {
      id: "b12a-12", o: "b12a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about IAS 21 true or false?",
      rows: [
        "An entity's functional currency is always the currency of the country in which it is based.",
        "An average rate for a period may be used to record transactions if exchange rates do not change much.",
        "A currency other than the functional currency is a foreign currency, even if it is the local currency.",
        "Exchange differences arise only when foreign currency is actually paid or received."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "The functional currency follows the economic environment, which may not be local. An average rate is a practical shortcut for stable rates. Any non-functional currency is foreign. Retranslation at the year end also creates differences.",
      rev: ['solve', 'fact']
    },
    {
      id: "b12a-13", o: "b12a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a monetary item?",
      options: [
        "Cash held in a foreign currency bank account",
        "A non-refundable deposit paid for a machine",
        "A trade payable due to an overseas supplier",
        "Interest owed on a foreign currency loan"
      ],
      answer: 1,
      wrong: { 0: "Cash is the clearest monetary item.", 2: "A payable is a fixed number of currency units to pay: monetary.", 3: "Interest owed is an amount to be paid in currency: monetary." },
      why: "A non-refundable deposit will be settled by receiving a machine, not cash, so it is non-monetary and is not retranslated.",
      rev: ['solve', 'fact']
    },
    {
      id: "b12a-14", o: "b12a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: The currency in which an entity raises its finance is a secondary indicator of its functional currency. 2: If an entity's functional currency differs from its presentation currency, its results are translated into the presentation currency. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also true: results are translated when the presentation currency differs.", 1: "Statement 1 is also true: finance currency is a secondary indicator.", 3: "Both statements are true under IAS 21." },
      why: "IAS 21 lists finance currency among the secondary indicators, and an entity presenting in a different currency translates its results into that currency.",
      rev: ['solve', 'fact']
    },
    // b12b: translating transactions and items at the reporting date
    {
      id: "b12b-01", o: "b12b", type: "num", marks: 2, diff: 2,
      stem: "Anstey Co (functional currency $) bought goods on credit for D 360,000 on 1 November 20X5, when D 4.0 = $1. At its year end, 31 December 20X5, the supplier is unpaid and D 4.5 = $1. What is the size of the exchange difference in profit or loss for 20X5? Give your answer to the nearest $.",
      answer: { value: 10000, dp: 0, unit: "$" },
      steps: [
        "Payable recorded on 1 November: D 360,000 / 4.0 = $90,000.",
        "Payable at the closing rate: D 360,000 / 4.5 = $80,000.",
        "Exchange difference = $90,000 - $80,000 = $10,000 (a gain: less is owed in $)."
      ],
      why: "The payable is a monetary item, retranslated at the closing rate; the difference goes to profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "b12b-02", o: "b12b", type: "mc", marks: 2, diff: 2,
      stem: "Bampton Co (functional currency $) sold goods to an overseas customer for D 250,000 on 1 March 20X6, when D 2.5 = $1. The customer paid on 30 April 20X6, when D 2.0 = $1. How is the exchange difference recognised?",
      options: [
        "A loss of $25,000 in profit or loss",
        "A gain of $25,000 in other comprehensive income",
        "A gain of $25,000 in profit or loss",
        "Nothing: the sale is recorded at the rate when cash is received"
      ],
      answer: 2,
      wrong: { 0: "The dinar strengthened, so the D 250,000 received is worth more dollars: a gain, not a loss.", 1: "Exchange differences on settling monetary items go to profit or loss.", 3: "The sale is recorded at the spot rate on the sale date; settlement at another rate gives a difference." },
      why: "Receivable recorded: D 250,000 / 2.5 = $100,000. Cash received: D 250,000 / 2.0 = $125,000. The $25,000 gain on settlement goes to profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "b12b-03", o: "b12b", type: "mc", marks: 2, diff: 2,
      stem: "Carhampton Co (functional currency $) bought a machine for D 900,000 on 1 January 20X6, when D 3.0 = $1, and paid for it at once. The machine has a ten-year life and no residual value. At 31 December 20X6, D 3.6 = $1. What is the machine's carrying amount at 31 December 20X6?",
      options: ["$225,000", "$300,000", "$250,000", "$270,000"],
      answer: 3,
      wrong: { 0: "This retranslates the machine at the closing rate; plant at cost is non-monetary and is not retranslated.", 1: "This leaves out the year's depreciation of $30,000.", 2: "This is the cost retranslated at the closing rate, with no depreciation." },
      why: "Cost = D 900,000 / 3.0 = $300,000 at the historical rate, never retranslated. Depreciation $30,000 leaves $270,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b12b-04", o: "b12b", type: "num", marks: 2, diff: 2,
      stem: "Dunster Co (functional currency $) borrowed D 1,200,000 on 1 January 20X7, when D 6.0 = $1. The loan is repayable in 20Y0. At 31 December 20X7, D 5.0 = $1. At what amount is the loan shown in Dunster's statement of financial position at 31 December 20X7? Give your answer to the nearest $.",
      answer: { value: 240000, dp: 0, unit: "$" },
      steps: [
        "Loan recorded on 1 January: D 1,200,000 / 6.0 = $200,000.",
        "The loan is monetary, so it is retranslated: D 1,200,000 / 5.0 = $240,000.",
        "The $40,000 increase is an exchange loss in profit or loss."
      ],
      why: "A foreign currency loan is a monetary item, retranslated at the closing rate at each reporting date.",
      rev: ['solve', 'fact']
    },
    {
      id: "b12b-05", o: "b12b", type: "mc", marks: 2, diff: 3,
      stem: "Elworthy Co (functional currency $) bought goods for D 48,000 when D 4.0 = $1. At its year end the goods are unsold; their net realisable value is D 44,000 and the closing rate is D 4.4 = $1. At what amount is the inventory shown?",
      options: ["$12,000", "$10,000", "$10,909", "$11,000"],
      answer: 1,
      wrong: { 0: "This is cost at the historical rate, but net realisable value is lower.", 2: "This retranslates the cost at the closing rate; cost stays at the historical rate.", 3: "This translates net realisable value at the historical rate instead of the closing rate." },
      why: "Compare cost at the historical rate (D 48,000 / 4.0 = $12,000) with net realisable value at the closing rate (D 44,000 / 4.4 = $10,000), and carry the lower: $10,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b12b-06", o: "b12b", type: "match", marks: 2, diff: 1,
      stem: "Fenmore Co's functional currency is the dollar. At which rate is each of its dinar items shown at the reporting date?",
      rows: [
        "A trade payable to a supplier abroad",
        "A delivery van bought abroad, held at cost",
        "A bank loan from a lender abroad",
        "Inventory bought abroad, held at cost"
      ],
      cols: ["Closing rate", "Historical rate"],
      answer: [0, 1, 0, 1],
      why: "Payables and loans are monetary and use the closing rate. Vans and inventory held at cost are non-monetary and stay at the historical rate.",
      rev: ['solve', 'fact']
    },
    {
      id: "b12b-07", o: "b12b", type: "num", marks: 2, diff: 3,
      stem: "Filleigh Co (functional currency $) bought goods on credit for D 600,000 on 1 October 20X8, when D 3.0 = $1. It paid D 300,000 on 30 November 20X8, when D 2.5 = $1. The rest was unpaid at its year end, 31 December 20X8, when D 2.4 = $1. What is the total exchange loss in profit or loss for 20X8? Give your answer to the nearest $.",
      answer: { value: 45000, dp: 0, unit: "$" },
      steps: [
        "Payable recorded: D 600,000 / 3.0 = $200,000, of which each half is $100,000.",
        "Paid half: D 300,000 / 2.5 = $120,000, a loss of $20,000 on settlement.",
        "Unpaid half at the closing rate: D 300,000 / 2.4 = $125,000, a loss of $25,000 on retranslation.",
        "Total loss = $20,000 + $25,000 = $45,000."
      ],
      why: "Differences on the part settled and on the part retranslated at the closing rate both go to profit or loss in the year.",
      rev: ['solve', 'fact']
    },
    {
      id: "b12b-08", o: "b12b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: An exchange gain on retranslating a foreign currency loan at the year end is recognised in profit or loss, though no cash has moved. 2: Equipment bought in a foreign currency is retranslated at the closing rate at each year end. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: equipment at cost is non-monetary and stays at the historical rate.", 2: "Statement 2 is false: only monetary items are retranslated at the closing rate.", 3: "Statement 1 is true: retranslation differences go to profit or loss at once." },
      why: "IAS 21 retranslates monetary items such as loans at the closing rate, taking the difference to profit or loss; non-monetary items at cost are left at the historical rate.",
      rev: ['solve', 'fact']
    },
    {
      id: "b12b-09", o: "b12b", type: "num", marks: 2, diff: 3,
      stem: "Goathurst Co (functional currency $, year end 31 December) sold goods on credit for D 480,000 on 1 December 20X1, when D 8.0 = $1. At 31 December 20X1, D 7.5 = $1. The customer paid in full on 31 January 20X2, when D 7.68 = $1. What is the size of the exchange difference recognised in profit or loss for 20X2? Give your answer to the nearest $.",
      answer: { value: 1500, dp: 0, unit: "$" },
      steps: [
        "Receivable at 31 December 20X1 (closing rate): D 480,000 / 7.5 = $64,000.",
        "Cash received on 31 January 20X2: D 480,000 / 7.68 = $62,500.",
        "Difference in 20X2 = $64,000 - $62,500 = $1,500 (a loss)."
      ],
      why: "The receivable was retranslated to $64,000 at the 20X1 year end; the 20X2 difference is measured from that amount, not from the original $60,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b12b-10", o: "b12b", type: "mc", marks: 2, diff: 3,
      stem: "Halse Co (functional currency $) bought an investment property abroad for D 1,600,000 on 1 January 20X3, when D 8.0 = $1. It uses the fair value model. At 31 December 20X3 the property's fair value is D 1,800,000 and D 7.5 = $1. At what amount is the property shown at 31 December 20X3?",
      options: ["$225,000", "$213,333", "$200,000", "$240,000"],
      answer: 3,
      wrong: { 0: "This translates the new fair value at the historical rate; it uses the rate when fair value was measured.", 1: "This retranslates the original cost at the closing rate, ignoring the fair value change.", 2: "This is the original cost; under the fair value model the property is remeasured." },
      why: "A non-monetary item at fair value is translated at the rate on the date the fair value is measured: D 1,800,000 / 7.5 = $240,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b12b-11", o: "b12b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about exchange differences in a single entity's financial statements are correct?",
      options: [
        "A difference on settling a foreign currency payable goes to profit or loss",
        "A difference on retranslating a receivable at the year end goes to other comprehensive income",
        "No exchange difference arises on plant held at cost after the date of purchase",
        "A difference on a foreign currency loan is deferred until the loan is repaid",
        "Inventory held at cost is retranslated at the closing rate, with the difference in cost of sales"
      ],
      answer: [0, 2],
      wrong: { 1: "Differences on monetary items of a single entity go to profit or loss, not other comprehensive income.", 3: "The loan is retranslated at each year end and the difference recognised at once.", 4: "Inventory at cost is non-monetary and stays at the historical rate (compared with net realisable value at the closing rate)." },
      why: "Monetary items create differences in profit or loss on settlement and on retranslation; non-monetary items at cost are not retranslated, so give no difference.",
      rev: ['solve', 'fact']
    },
    {
      id: "b12b-12", o: "b12b", type: "num", marks: 2, diff: 3,
      stem: "Ilfracombe Co (functional currency $) borrowed D 2,880,000 on 1 January 20X1, when D 4.0 = $1. At 31 December 20X1, D 4.8 = $1, and at 31 December 20X2, D 4.5 = $1. What is the size of the exchange difference on the loan recognised in profit or loss for 20X2? Give your answer to the nearest $.",
      answer: { value: 40000, dp: 0, unit: "$" },
      steps: [
        "Loan at 31 December 20X1: D 2,880,000 / 4.8 = $600,000.",
        "Loan at 31 December 20X2: D 2,880,000 / 4.5 = $640,000.",
        "Difference in 20X2 = $640,000 - $600,000 = $40,000, a loss."
      ],
      why: "Each year's difference runs from the previous closing amount to the new one; the dinar strengthened in 20X2, so more dollars are owed.",
      rev: ['solve', 'fact']
    },
    {
      id: "b12b-13", o: "b12b", type: "mc", marks: 2, diff: 1,
      stem: "Kilve Co makes hundreds of small purchases from overseas suppliers each month and records them at the month's average exchange rate. When does IAS 21 allow this?",
      options: [
        "Always, provided the method is disclosed",
        "When exchange rates do not change much in the period",
        "Only for purchases paid in cash on the same day",
        "Only if the presentation currency is the foreign currency"
      ],
      answer: 1,
      wrong: { 0: "Disclosure does not make it acceptable: the average must be a fair stand-in for the actual rates.", 2: "Cash purchases are recorded at the spot rate on the day in any case; the shortcut is for many transactions in a period.", 3: "The presentation currency has nothing to do with how transactions are recorded." },
      why: "IAS 21 allows an average rate for a week or month as a practical stand-in for the spot rate, but not if rates fluctuate significantly in that period.",
      rev: ['solve', 'fact']
    },
    {
      id: "b12b-14", o: "b12b", type: "mc", marks: 2, diff: 3,
      stem: "Kentisbury Co (functional currency $) paid a non-refundable deposit of D 50,000 on 1 November 20X4, when D 5.0 = $1, for a machine to be delivered in February 20X5. At its year end, 31 December 20X4, D 4.0 = $1. How is the deposit shown at 31 December 20X4?",
      options: [
        "$12,500, with a gain of $2,500 in profit or loss",
        "$10,000, with no exchange difference",
        "$12,500, with a gain of $2,500 in other comprehensive income",
        "Nil, as the deposit is only recorded when the machine arrives"
      ],
      answer: 1,
      wrong: { 0: "The deposit will be settled by delivery of a machine, not cash: it is non-monetary and not retranslated.", 2: "Being non-monetary, the deposit is not retranslated at all, so there is no gain anywhere.", 3: "The cash has been paid: the deposit is a prepayment, an asset now." },
      why: "A non-refundable deposit is a non-monetary prepayment, kept at the historical rate: D 50,000 / 5.0 = $10,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b12b-15", o: "b12b", type: "match", marks: 2, diff: 2,
      stem: "Lydford Co's functional currency is the dollar. For each dinar item it held through the year, does the change in the exchange rate give a gain or a loss?",
      rows: [
        "A trade payable, while the dinar weakened against the dollar",
        "A trade receivable, while the dinar weakened against the dollar",
        "A loan payable, while the dinar strengthened against the dollar",
        "A trade receivable, while the dinar strengthened against the dollar"
      ],
      cols: ["Gain", "Loss"],
      answer: [0, 1, 1, 0],
      why: "A weaker dinar makes dinar amounts worth fewer dollars: a gain on what is owed, a loss on what is due. A stronger dinar does the reverse.",
      rev: ['solve', 'fact']
    },
    // Added 2026-11-24: a calculation case in the specimen's style
    {
      id: "b12b-16", o: "b12b", type: "mc", marks: 2, diff: 2,
      stem: "Pelton Co, whose functional currency is the dollar, bought goods from an overseas supplier for 240,000 dinars on 1 November 20X6, when the rate was 2.0 dinars to $1. It paid 120,000 dinars on 30 November 20X6, when the rate was 2.4 dinars to $1. The rest was unpaid at the year end, 31 December 20X6, when the rate was 1.6 dinars to $1. The goods were all still in inventory. What is the net exchange difference in profit or loss for 20X6?",
      options: ["Loss of $15,000", "Gain of $10,000", "Loss of $25,000", "Loss of $5,000"],
      answer: 3,
      wrong: { 0: "This counts only the loss on retranslating the unpaid balance and leaves out the gain on the part paid.", 1: "This counts only the gain on the part paid and leaves out the loss on the unpaid balance.", 2: "This treats the gain on the part paid as a loss as well." },
      why: "Purchase recorded at $120,000. Half paid: 120,000 / 2.4 = $50,000 against $60,000, a gain of $10,000. The unpaid payable is retranslated: 120,000 / 1.6 = $75,000 against $60,000, a loss of $15,000. Net loss $5,000; the inventory is not retranslated.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-b12-01", area: "b", o: ["b12a", "b12b"],
      scenario: "Lynmouth Co makes furniture and sells it in its home market at prices set in dollars; its staff and most materials are paid in dollars. Its year ends on 30 September 20X7. In the year it had these dinar transactions: (1) On 1 October 20X6 it borrowed D 1,500,000, repayable in 20Y1. (2) On 1 June 20X7 it bought timber on credit for D 240,000 and paid the supplier in full on 31 August 20X7. Half of the timber was still in inventory at 30 September 20X7, with a net realisable value well above cost. (3) On 1 July 20X7 it sold goods to an overseas customer for D 420,000 on credit; the customer had not paid by 30 September 20X7.",
      table: {
        caption: "Exchange rates (dinars to $1)",
        head: ["Date", "D to $1"],
        rows: [
          ["1 October 20X6", "3.0"],
          ["1 June 20X7", "3.0"],
          ["1 July 20X7", "3.5"],
          ["31 August 20X7", "3.2"],
          ["30 September 20X7", "4.0"]
        ]
      },
      items: [
        {
          id: "mtq-b12-01-1", type: "mc", marks: 2, diff: 1,
          stem: "Which factor most clearly shows that Lynmouth's functional currency is the dollar?",
          options: [
            "Its loan is in dinars",
            "Its prices and its main costs are set in dollars",
            "It chooses to present its statements in dollars",
            "Some of its customers and suppliers are abroad"
          ],
          answer: 1,
          wrong: { 0: "The dinar loan is a secondary indicator, and points to the dinar, not the dollar.", 2: "The presentation currency is a choice and does not decide the functional currency.", 3: "Where the other parties are based is not an indicator; the currency of prices and costs is." },
          why: "IAS 21's primary indicators are the currency that mainly influences sales prices and the one that mainly influences costs: both are the dollar.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b12-01-2", type: "num", marks: 2, diff: 2,
          stem: "What is the size of the exchange difference on settling the timber payable? Give your answer to the nearest $.",
          answer: { value: 5000, dp: 0, unit: "$" },
          steps: [
            "Payable recorded on 1 June: D 240,000 / 3.0 = $80,000.",
            "Paid on 31 August: D 240,000 / 3.2 = $75,000.",
            "Difference = $80,000 - $75,000 = $5,000, a gain."
          ],
          why: "The payable is recorded at the spot rate on the purchase date; paying it at a different rate gives a difference in profit or loss.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b12-01-3", type: "mc", marks: 2, diff: 2,
          stem: "How is the receivable from the overseas customer shown at 30 September 20X7?",
          options: [
            "$120,000, with no exchange difference",
            "$105,000, with a gain of $15,000",
            "$140,000, with a gain of $20,000",
            "$105,000, with a loss of $15,000"
          ],
          answer: 3,
          wrong: { 0: "The receivable is monetary and must be retranslated at the closing rate.", 1: "The dinar weakened, so the receivable is worth fewer dollars: a loss, not a gain.", 2: "This multiplies by the rate instead of dividing: dollars = dinars / rate." },
          why: "Recorded: D 420,000 / 3.5 = $120,000. Closing: D 420,000 / 4.0 = $105,000. The fall of $15,000 is a loss in profit or loss.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b12-01-4", type: "num", marks: 2, diff: 2,
          stem: "At what amount is the dinar loan shown in the statement of financial position at 30 September 20X7? Give your answer to the nearest $.",
          answer: { value: 375000, dp: 0, unit: "$" },
          steps: [
            "Loan recorded on 1 October 20X6: D 1,500,000 / 3.0 = $500,000.",
            "Retranslated at the closing rate: D 1,500,000 / 4.0 = $375,000.",
            "The $125,000 fall is an exchange gain in profit or loss."
          ],
          why: "A loan is a monetary item and is shown at the closing rate at the reporting date.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b12-01-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Lynmouth's financial statements for the year correct?",
          rows: [
            "The timber still held is carried at $40,000.",
            "The gain on the loan is recognised in profit or loss although the loan has not been repaid.",
            "The timber still held is retranslated to $30,000 at the closing rate.",
            "The loss on the receivable is deferred until the customer pays."
          ],
          cols: ["Yes", "No"],
          answer: [0, 0, 1, 1],
          why: "Inventory is non-monetary: half of the $80,000 cost stays at $40,000, as net realisable value is higher. Differences on monetary items such as the loan and the receivable go to profit or loss at the year end, without waiting for cash.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
