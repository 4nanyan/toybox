// ACCA TX-UK part E1: Accounting periods and residence. Original content (see acca/tools/FORMAT.md); Finance Act 2025,
// financial year 2025 (1 April 2025 to 31 March 2026).
(window.ACCA_TX_DATA = window.ACCA_TX_DATA || {}).e1 = {
  lessons: {
    e1a: {
      cap: "Accounting periods",
      tldr: "Corporation tax is charged for accounting periods of at most 12 months; a longer period of account splits into 12 months and the rest.",
      icon: "flag",
      points: [
        { h: "Period of account", t: "The period for which a company **prepares its accounts**. It is usually 12 months but can be shorter or longer, for example when the year end changes." },
        { h: "Accounting period", t: "The period for which **corporation tax is charged**. It can never be longer than **12 months**, and the tax return and the tax due are worked out for each one." },
        { h: "Financial year", t: "The rates of corporation tax are set for financial years, which run from **1 April to 31 March**. The financial year 2025 (FY2025) runs from 1 April 2025 to 31 March 2026." },
        { h: "When a period starts", t: "When the company **starts to trade** or first gets a source of taxable income (such as opening an interest-earning bank account), and again straight after the previous accounting period ends." },
        { h: "When a period ends", t: "At the earliest of: **12 months** after it began; the end of the period of account; the company starting or ceasing to trade; ceasing to be UK resident; going into **winding up** or administration." },
        { h: "A long period of account", t: "It splits into the **first 12 months** and then the **remainder**. A period of 18 months gives one accounting period of 12 months and one of 6 months." },
        { h: "Sharing out the profits", t: "Trading profit **before capital allowances** and property income are time-apportioned; capital allowances are worked out **separately** for each period; a gain goes to the period of disposal; a donation to the period it is paid." },
        { h: "Short periods", t: "In a short accounting period the **annual investment allowance** and writing down allowances are cut in proportion, for example AIA of £1,000,000 x 6/12 for a 6-month period." }
      ],
      visual: {
        kind: "flow", title: "An 18-month period of account to 31 March 2026",
        steps: [
          { h: "Period of account", t: "1 October 2024 to 31 March 2026: one set of accounts, 18 months" },
          { h: "First accounting period", t: "1 October 2024 to 30 September 2025: the first 12 months" },
          { h: "Second accounting period", t: "1 October 2025 to 31 March 2026: the remaining 6 months" },
          { h: "Two computations", t: "Each period has its own profits, allowances, return and tax" }
        ]
      },
      terms: [
        { t: "Period of account", d: "The period for which a company prepares its financial statements, which may be shorter or longer than 12 months." },
        { t: "Accounting period", d: "The period, never longer than 12 months, for which a company's corporation tax is worked out and charged." },
        { t: "Financial year", d: "The year from 1 April to 31 March for which corporation tax rates are set, named after the calendar year in which it starts." },
        { t: "Time apportionment", d: "Sharing an amount between periods in proportion to the number of months in each." }
      ],
      example: {
        scenario: "Arderra Ltd prepares accounts for the 15 months from 1 January 2025 to 31 March 2026. Its trading profit before capital allowances is £450,000. On 10 February 2026 it buys second-hand machinery for £300,000. Its main pool was nil on 1 January 2025.",
        steps: [
          "Accounting periods: the first 12 months, 1 January 2025 to 31 December 2025, then the remaining 3 months, 1 January 2026 to 31 March 2026.",
          "Trading profit before capital allowances, time-apportioned: £450,000 x 12/15 = £360,000 and £450,000 x 3/15 = £90,000.",
          "The machinery is bought in the second period, so capital allowances are worked out for that period only.",
          "Second-hand plant gets no full expensing, but the AIA can cover it. The AIA limit for a 3-month period is £1,000,000 x 3/12 = £250,000.",
          "AIA £250,000; the other £50,000 goes to the main pool, with a WDA of £50,000 x 18% x 3/12 = £2,250.",
          "Trading profit of the second period = £90,000 − £250,000 − £2,250 = a trading loss of £162,250."
        ],
        answer: "Two accounting periods: trading profit of £360,000 for the year to 31 December 2025, and a loss of £162,250 for the three months to 31 March 2026."
      },
      traps: [
        { wrong: "An 18-month period is split 6 months then 12 months.", right: "The first accounting period is always the first 12 months; the short period comes last." },
        { wrong: "Capital allowances are time-apportioned like profit.", right: "They are worked out separately for each accounting period, on the spending in that period." },
        { wrong: "The financial year is the tax year from 6 April.", right: "Corporation tax uses financial years from 1 April to 31 March; 6 April is the tax year for individuals." },
        { wrong: "FY2025 ends on 31 March 2025.", right: "A financial year is named after the year in which it starts: FY2025 ends on 31 March 2026." }
      ],
      check: {
        q: "A company prepares accounts for 18 months. How many accounting periods does that period of account give?",
        options: ["One", "Two", "Three"],
        answer: 1,
        why: "An accounting period cannot exceed 12 months, so 18 months give the first 12 months and a second period of 6 months."
      }
    },
    e1b: {
      cap: "Company residence",
      tldr: "A company is UK resident if it is incorporated in the UK or, if incorporated abroad, its central management and control is in the UK.",
      icon: "globe",
      points: [
        { h: "Incorporated in the UK", t: "A company **incorporated in the UK** is UK resident, wherever its directors meet or its business is run." },
        { h: "Incorporated abroad", t: "A company incorporated overseas is UK resident if its **central management and control** is exercised in the UK." },
        { h: "Central management and control", t: "The place where the **board of directors** meets and makes the main strategic decisions, not where the day-to-day work is done or where the shareholders live." },
        { h: "Why it matters", t: "A UK-resident company pays corporation tax on its **worldwide profits**: its income and gains from the UK and from overseas." },
        { h: "Not UK resident", t: "A company that is not UK resident pays UK corporation tax only on **certain UK profits**, such as those of a trade carried on through a UK branch." },
        { h: "A change of residence", t: "A company that **ceases to be UK resident** comes to the end of an accounting period on that date." }
      ],
      visual: {
        kind: "flow", title: "Is the company UK resident?",
        steps: [
          { h: "Incorporated in the UK?", t: "Yes: UK resident, and the test stops here" },
          { h: "If not: where is control?", t: "Look at where the board meets and takes strategic decisions" },
          { h: "Control in the UK", t: "UK resident: taxed on worldwide profits" },
          { h: "Control abroad", t: "Not UK resident: taxed only on certain UK profits" }
        ]
      },
      terms: [
        { t: "UK resident company", d: "A company incorporated in the UK, or incorporated overseas with its central management and control in the UK." },
        { t: "Central management and control", d: "The highest level of control of a company's business, usually exercised where its board of directors meets and decides strategy." },
        { t: "Worldwide profits", d: "Income and gains from every country, on which a UK-resident company pays corporation tax." }
      ],
      example: {
        scenario: "Three companies: Obrira Ltd is incorporated in the UK but its board always meets in Country P. Falessa Inc is incorporated in Country Q, and its board meets in the UK to set strategy. Falunda SA is incorporated in Country R; its board meets there, but a manager in a UK office runs daily sales.",
        steps: [
          "Obrira Ltd: incorporated in the UK, so UK resident. Where the board meets does not matter.",
          "Falessa Inc: incorporated abroad, so look at central management and control. Strategy is set by the board in the UK, so it is UK resident.",
          "Falunda SA: incorporated abroad; the board meets and decides in Country R. Day-to-day management in the UK does not move control, so it is not UK resident.",
          "Obrira Ltd and Falessa Inc pay UK corporation tax on their worldwide profits; Falunda SA only on certain UK profits."
        ],
        answer: "Obrira Ltd and Falessa Inc are UK resident; Falunda SA is not."
      },
      traps: [
        { wrong: "A UK company run from abroad is not UK resident.", right: "UK incorporation alone makes a company UK resident." },
        { wrong: "UK shareholders make a company UK resident.", right: "Where the shareholders live does not decide residence; the board's control does." },
        { wrong: "Day-to-day management in the UK means UK residence.", right: "The test is central management and control: strategic decisions by the board." },
        { wrong: "A UK-resident company is taxed only on UK profits.", right: "It is taxed on its worldwide profits, including overseas income and gains." }
      ],
      check: {
        q: "A company is incorporated in the UK. Its board meets only overseas. Is it UK resident?",
        options: ["Yes, because it is incorporated in the UK", "No, because its board meets overseas", "Only if its shareholders live in the UK"],
        answer: 0,
        why: "Incorporation in the UK makes a company UK resident; central management and control matters only for a company incorporated abroad."
      }
    }
  },
  questions: [
    {
      id: "e1a-01", o: "e1a", type: "mc", marks: 2, diff: 1,
      stem: "Ravanta Ltd changed its year end and prepared one set of accounts for the 18 months from 1 July 2024 to 31 December 2025. What are its accounting periods?",
      options: [
        "1 July 2024 to 31 December 2024 and 1 January 2025 to 31 December 2025",
        "One accounting period of 18 months from 1 July 2024 to 31 December 2025",
        "1 July 2024 to 31 March 2025 and 1 April 2025 to 31 December 2025",
        "1 July 2024 to 30 June 2025 and 1 July 2025 to 31 December 2025"
      ],
      answer: 3,
      wrong: {
        0: "The short period comes last: the first accounting period is always the first 12 months.",
        1: "An accounting period can never be longer than 12 months.",
        2: "This splits at the financial year end on 31 March, which does not end an accounting period."
      },
      why: "A period of account over 12 months is split into the first 12 months and the remainder: 12 months to 30 June 2025, then 6 months to 31 December 2025.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-02", o: "e1a", type: "num", marks: 2, diff: 1,
      stem: "Heveno Ltd prepared accounts for the 16 months from 1 December 2024 to 31 March 2026. Its tax-adjusted trading profit before capital allowances for the 16 months is £640,000. What trading profit before capital allowances is allocated to its second accounting period? Give your answer to the nearest £.",
      answer: { value: 160000, dp: 0, unit: "£" },
      steps: [
        "Accounting periods: 1 December 2024 to 30 November 2025 (12 months), then 1 December 2025 to 31 March 2026 (4 months).",
        "Trading profit before capital allowances is time-apportioned: £640,000 x 4/16 = £160,000."
      ],
      why: "The first accounting period is the first 12 months; the remaining 4 months form the second. Trading profit before capital allowances is shared by months.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-03", o: "e1a", type: "num", marks: 2, diff: 2,
      stem: "Drenessa Ltd prepared accounts for the 16 months to 31 March 2026. In its second accounting period it bought second-hand machinery for £400,000; it bought no other plant in that period. What is the maximum annual investment allowance Drenessa Ltd can claim for its second accounting period? Give your answer to the nearest £.",
      answer: { value: 333333, dp: 0, unit: "£" },
      steps: [
        "The second accounting period is the last 4 months of the period of account (1 December 2025 to 31 March 2026).",
        "AIA limit for a 4-month period = £1,000,000 x 4/12 = £333,333.",
        "Spending of £400,000 is above the limit, so the maximum AIA is £333,333."
      ],
      why: "Capital allowances are worked out separately for each accounting period, and in a short period the AIA limit is reduced in proportion to its length.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-04", o: "e1a", type: "mc", marks: 2, diff: 1,
      stem: "A company's corporation tax rates are set for the financial year 2025. Which period is the financial year 2025?",
      options: [
        "6 April 2025 to 5 April 2026",
        "1 April 2024 to 31 March 2025",
        "1 April 2025 to 31 March 2026",
        "1 January 2025 to 31 December 2025"
      ],
      answer: 2,
      wrong: {
        0: "This is the tax year 2025/26 for individuals, not a financial year.",
        1: "This is the financial year 2024: a financial year is named after the year in which it starts.",
        3: "Financial years run from 1 April, not from 1 January."
      },
      why: "Financial years run from 1 April to 31 March and take the name of the calendar year in which they start, so FY2025 is 1 April 2025 to 31 March 2026.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-05", o: "e1a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following events bring a company's accounting period to an end?",
      options: [
        "The company goes into winding up",
        "The company appoints a new auditor",
        "The company ceases to be UK resident",
        "The company sells its main factory",
        "The company's managing director resigns"
      ],
      answer: [0, 2],
      wrong: {
        1: "A change of auditor has no effect on accounting periods.",
        3: "A disposal gives a chargeable gain in the period but does not end it.",
        4: "A change of director does not end an accounting period."
      },
      why: "An accounting period ends after 12 months, at the end of the period of account, when trading starts or stops, on ceasing to be UK resident, and on going into winding up or administration.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-06", o: "e1a", type: "match", marks: 2, diff: 2,
      stem: "Tarvessa Ltd prepared accounts for a period of 15 months. Match each item to the way it is allocated between its two accounting periods.",
      rows: [
        "Trading profit before capital allowances",
        "A chargeable gain on the sale of a warehouse",
        "A qualifying charitable donation",
        "Capital allowances on plant"
      ],
      cols: ["Time-apportioned by months", "To the period of the sale or payment", "Worked out separately for each period"],
      answer: [0, 1, 1, 2],
      why: "Trading profit before allowances is shared by months; a gain belongs to the period in which the disposal happens and a donation to the period in which it is paid; capital allowances are computed for each accounting period on its own spending.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-07", o: "e1a", type: "mc", marks: 2, diff: 2,
      stem: "Peldeno Ltd was incorporated on 1 March 2025. It opened an interest-earning bank account on 1 May 2025, began trading on 1 August 2025 and prepared its first accounts to 31 March 2026. On what date did its first accounting period begin?",
      options: ["1 March 2025", "1 April 2025", "1 May 2025", "1 August 2025"],
      answer: 2,
      wrong: {
        0: "Incorporation alone does not start an accounting period: the company had no taxable income yet.",
        1: "The start of the financial year does not start an accounting period.",
        3: "The company was already chargeable from 1 May, when it acquired a source of income."
      },
      why: "An accounting period starts when a company comes within the charge to corporation tax: when it starts to trade or first acquires a source of income, here the interest-earning account on 1 May 2025.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-08", o: "e1a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following does NOT end a company's accounting period?",
      options: [
        "The end of 12 months from its start",
        "The end of the company's period of account",
        "The company ceasing to trade",
        "The end of the financial year on 31 March"
      ],
      answer: 3,
      wrong: {
        0: "An accounting period can last no more than 12 months, so it ends after 12 months.",
        1: "An accounting period ends at the end of the period of account if that comes first.",
        2: "Ceasing to trade ends an accounting period."
      },
      why: "The financial year only sets the rates of tax; profits of a period that straddles 31 March are apportioned between financial years only if the rates differ, and the accounting period continues.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-09", o: "e1a", type: "mc", marks: 2, diff: 1,
      stem: "Consider these statements. 1: A company's accounting period can never be longer than 12 months. 2: A company's period of account can be longer than 12 months. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: {
        0: "Statement 2 is also true: a company may prepare accounts for more than 12 months, for example on changing its year end.",
        1: "Statement 1 is also true: corporation tax periods are capped at 12 months.",
        3: "Both statements are true."
      },
      why: "A company can choose the length of its accounts, but corporation tax is charged for accounting periods of 12 months at most, so a long period of account is split.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-10", o: "e1a", type: "num", marks: 2, diff: 2,
      stem: "Falerra Ltd prepared accounts for the 15 months from 1 October 2024 to 31 December 2025. Its property income for the 15 months is £84,000. How much property income is allocated to its first accounting period? Give your answer to the nearest £.",
      answer: { value: 67200, dp: 0, unit: "£" },
      steps: [
        "First accounting period: 1 October 2024 to 30 September 2025 (12 months).",
        "Property income is time-apportioned: £84,000 x 12/15 = £67,200."
      ],
      why: "The first accounting period is the first 12 months of the long period of account, and property income is shared between the periods by months.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-11", o: "e1a", type: "mc", marks: 2, diff: 3,
      stem: "Kavento Ltd prepared accounts for the 18 months from 1 April 2024 to 30 September 2025. Its tax-adjusted trading profit before capital allowances for the 18 months is £630,000. On 12 June 2025 it bought second-hand plant for £36,000, its only plant; its main pool was nil on 1 April 2024. It claims the maximum allowances. What is its taxable trading profit for its second accounting period?",
      options: ["£174,000", "£198,000", "£206,760", "£384,000"],
      answer: 0,
      wrong: {
        1: "This spreads the AIA over the whole 18 months; allowances belong to the period in which the plant was bought.",
        2: "This gives only a writing down allowance: the AIA covers second-hand plant in full.",
        3: "This uses the first 12 months' share of profit; the second period is the last 6 months."
      },
      why: "Second period: 1 April 2025 to 30 September 2025, 6 months, in which the plant was bought. Profit £630,000 x 6/18 = £210,000, less AIA of £36,000 (within the limit of £1,000,000 x 6/12) = £174,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-12", o: "e1a", type: "match", marks: 2, diff: 2,
      stem: "Match each period of account to the number of accounting periods it gives.",
      rows: [
        "9 months to 31 March 2026",
        "12 months to 31 March 2026",
        "20 months to 31 March 2026",
        "30 months to 31 March 2026"
      ],
      cols: ["One", "Two", "Three"],
      answer: [0, 0, 1, 2],
      why: "Accounting periods run in blocks of 12 months from the start of the period of account, with any remainder as a final short period: 9 and 12 months give one, 20 months give 12 + 8, and 30 months give 12 + 12 + 6.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-13", o: "e1a", type: "num", marks: 2, diff: 3,
      stem: "Yelvetto Ltd prepared accounts for the 18 months from 1 October 2024 to 31 March 2026. Its tax-adjusted trading profit before capital allowances for the 18 months is £270,000. Its capital allowances for its first accounting period are £20,000. On 10 May 2025 it made a chargeable gain of £45,000. It had no other income or gains. What are its total profits for its first accounting period? Give your answer to the nearest £.",
      answer: { value: 205000, dp: 0, unit: "£" },
      steps: [
        "First accounting period: 1 October 2024 to 30 September 2025, which includes the disposal on 10 May 2025.",
        "Trading profit before allowances: £270,000 x 12/18 = £180,000; less capital allowances £20,000 = £160,000.",
        "Total profits = £160,000 + chargeable gain £45,000 = £205,000."
      ],
      why: "Trading profit before allowances is time-apportioned, capital allowances are worked out for the period itself and a gain is taxed in the accounting period in which the disposal takes place.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-14", o: "e1a", type: "mc", marks: 2, diff: 2,
      stem: "Stravanta Ltd has an accounting period of 12 months ending on 31 December 2025. How many months of that accounting period fall in the financial year 2025?",
      options: ["3 months", "9 months", "12 months", "None"],
      answer: 1,
      wrong: {
        0: "January to March 2025 (3 months) fall in the financial year 2024.",
        2: "The period straddles 31 March 2025, so it falls partly in two financial years.",
        3: "FY2025 starts on 1 April 2025, so April to December 2025 fall in it."
      },
      why: "FY2025 runs from 1 April 2025 to 31 March 2026, so April to December 2025, 9 months, fall in it. As the rates and limits are the same for FY2024 and FY2025, no split of profits is needed.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-15", o: "e1a", type: "num", marks: 2, diff: 3,
      stem: "Ruskerra Ltd prepared accounts for the 15 months to 31 March 2026. In the last 3 months it bought a new car with zero CO2 emissions for £24,000 and second-hand plant for £16,000; its main pool for that period was nil. It claims the maximum allowances. What are its total capital allowances for its second accounting period? Give your answer to the nearest £.",
      answer: { value: 40000, dp: 0, unit: "£" },
      steps: [
        "Second accounting period: the last 3 months, 1 January 2026 to 31 March 2026.",
        "New zero-emission car: first-year allowance of 100% = £24,000 (not cut for a short period).",
        "Second-hand plant: AIA, limit £1,000,000 x 3/12 = £250,000, so £16,000 is covered in full.",
        "Total = £24,000 + £16,000 = £40,000."
      ],
      why: "A short period cuts the AIA limit and writing down allowances in proportion, but a first-year allowance is given in full; here every item is relieved in full in the period.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-01", o: "e1b", type: "mc", marks: 2, diff: 1,
      stem: "Corvanta Ltd is incorporated in the UK. All its directors live in Country T, where every board meeting is held and all strategic decisions are taken. Which statement about Corvanta Ltd is correct?",
      options: [
        "It is not UK resident, as its board meets in Country T",
        "It is UK resident only if its shareholders live in the UK",
        "It is UK resident only if most of its trade is in the UK",
        "It is UK resident, as it is incorporated in the UK"
      ],
      answer: 3,
      wrong: {
        0: "Where the board meets decides residence only for a company incorporated overseas.",
        1: "The shareholders' residence does not decide a company's residence.",
        2: "Where the trade takes place is not a residence test for companies."
      },
      why: "A company incorporated in the UK is UK resident, whatever the place of its central management and control.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-02", o: "e1b", type: "mc", marks: 2, diff: 1,
      stem: "Sevanta Inc is incorporated in Country V. Its board of directors meets each month in the UK, where it sets the company's strategy and approves major contracts. Is Sevanta Inc UK resident?",
      options: [
        "Yes, because its central management and control is in the UK",
        "No, because it is incorporated in Country V",
        "No, unless its accounts are prepared in pounds",
        "Yes, but only for the profits it earns from customers who are in the UK"
      ],
      answer: 0,
      wrong: {
        1: "Incorporation abroad does not stop a company being UK resident if it is controlled from the UK.",
        2: "The currency of the accounts is not a residence test.",
        3: "Residence is all or nothing: a resident company is taxed on its worldwide profits."
      },
      why: "A company incorporated abroad is UK resident if its central management and control, the board's strategic decision-making, is exercised in the UK.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-03", o: "e1b", type: "match", marks: 2, diff: 2,
      stem: "Is each of the following companies UK resident?",
      rows: [
        "Peldira Ltd: incorporated in the UK; board meets in Country W",
        "Zaveno SA: incorporated in Country W; board meets and decides in Country W; daily operations run from a UK office",
        "Marvamar Inc: incorporated in Country X; board meets and decides in the UK",
        "Kaverra AG: incorporated in Country X; board meets in Country X; all its shareholders live in the UK"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "UK incorporation makes a company resident. For a company incorporated abroad, residence follows central management and control, the board's strategic decisions, not day-to-day operations or where the shareholders live.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-04", o: "e1b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are used to decide whether a company is UK resident?",
      options: [
        "The country in which it is incorporated",
        "The country in which most of its customers live",
        "The place where its central management and control is exercised",
        "The currency in which it prepares its accounts",
        "The country in which its shareholders live"
      ],
      answer: [0, 2],
      wrong: {
        1: "The location of customers is not a residence test.",
        3: "The currency of the accounts has no effect on residence.",
        4: "The shareholders' residence does not decide the company's residence."
      },
      why: "A company is UK resident if it is incorporated in the UK or, if incorporated abroad, its central management and control is in the UK.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-05", o: "e1b", type: "num", marks: 2, diff: 2,
      stem: "Ilvamar Ltd is incorporated in the UK. For the year ended 31 March 2026 it has UK trading profit of £210,000, interest of £6,000 on a UK bank account and rental income of £14,000 from an office building it owns in the UK. It has no other income or gains. What are its total profits for the year? Give your answer to the nearest £.",
      answer: { value: 230000, dp: 0, unit: "£" },
      steps: [
        "Ilvamar Ltd is incorporated in the UK, so it is UK resident and within the charge to UK corporation tax.",
        "Total profits = trading profit £210,000 + interest £6,000 + property income £14,000 = £230,000."
      ],
      why: "Incorporation in the UK makes the company UK resident. Its total profits are all its income, trading profit, interest and rent alike, plus any chargeable gains.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-06", o: "e1b", type: "mc", marks: 2, diff: 2,
      stem: "Briskella BV is incorporated in Country Z. Its board meets in Country Z and takes all strategic decisions there. It has a sales office in the UK with a UK manager who runs the office day to day. Which statement is correct?",
      options: [
        "It is UK resident because its sales office is managed in the UK",
        "It is UK resident because it trades in the UK through a UK office and its staff",
        "It is not UK resident, as its central management and control is in Country Z",
        "It is UK resident for the months in which the UK manager works"
      ],
      answer: 2,
      wrong: {
        0: "Day-to-day management is not central management and control, which is the board's strategic control.",
        1: "Trading in the UK may bring some UK profits into charge but does not make the company UK resident.",
        3: "Residence does not change month by month with an employee's work."
      },
      why: "Incorporated abroad, the company is UK resident only if central management and control is in the UK; its board controls it from Country Z.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-07", o: "e1b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: A UK-resident company pays corporation tax on its overseas income as well as its UK income. 2: A company incorporated abroad can never be UK resident. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is false: a company incorporated abroad is UK resident if controlled from the UK.",
        2: "Statement 2 is false, so both cannot be correct.",
        3: "Statement 1 is true: a UK-resident company is taxed on its worldwide profits."
      },
      why: "UK residence brings worldwide profits into charge, and an overseas company becomes UK resident if its central management and control is exercised in the UK.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-08", o: "e1b", type: "mc", marks: 2, diff: 3,
      stem: "Jasterra Inc was incorporated in Country P and was managed and controlled there. On 1 November 2025 its board moved to the UK and from then on met and took all decisions in the UK. It had no UK income before that date. It prepares accounts to 31 March each year. Which is correct?",
      options: [
        "It becomes UK resident on 1 November 2025, and an accounting period begins then",
        "It becomes UK resident on 1 April 2026, at the start of its next period of account",
        "It never becomes UK resident, as it is incorporated in Country P",
        "It is treated as UK resident for the whole year to 31 March 2026"
      ],
      answer: 0,
      wrong: {
        1: "Residence follows the move of central management and control, not the period of account.",
        2: "An overseas company is UK resident while its central management and control is in the UK.",
        3: "Residence starts when control moves to the UK; the earlier months are not covered."
      },
      why: "From 1 November 2025 its central management and control is in the UK, so it is UK resident and comes within the charge to UK corporation tax, which starts an accounting period.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-09", o: "e1b", type: "match", marks: 2, diff: 2,
      stem: "For each fact about a company incorporated overseas, say whether it points to the company being UK resident.",
      rows: [
        "Its board of directors meets in the UK and decides strategy there",
        "Its largest shareholder is a UK-resident individual",
        "Its warehouse manager in the UK runs daily deliveries",
        "Its directors in the UK approve the budget and all major investments"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 1, 0],
      why: "Only facts about central management and control count: where the board meets and takes strategic decisions such as budgets and major investments. Shareholders and day-to-day managers do not decide residence.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-10", o: "e1b", type: "mr", marks: 2, diff: 2,
      stem: "Rusketto Ltd is incorporated in the UK and is controlled by a board that meets in Country Q. Which TWO of the following statements about Rusketto Ltd are correct?",
      options: [
        "It is UK resident",
        "It pays UK corporation tax only on its UK profits",
        "It pays UK corporation tax on its worldwide profits",
        "It would become non-UK resident if its board stayed abroad for 12 months",
        "Its residence depends on where its shareholders live"
      ],
      answer: [0, 2],
      wrong: {
        1: "A UK-resident company is taxed on worldwide profits, not only UK ones.",
        3: "No length of time abroad changes the residence of a company incorporated in the UK.",
        4: "Shareholders' residence does not decide company residence."
      },
      why: "Incorporation in the UK makes Rusketto Ltd UK resident, and a UK-resident company pays corporation tax on its income and gains wherever they arise.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-11", o: "e1b", type: "mc", marks: 2, diff: 2,
      stem: "Quellalto SA is incorporated in Country R. It is NOT UK resident in which of the following situations?",
      options: [
        "Its board meets in the UK and takes all strategic decisions there",
        "Its directors live in Country R but fly to the UK for every board meeting and decide there",
        "Its board meets in Country R; its main factory and most staff are in the UK",
        "Its directors moved to the UK and run the board from a UK office"
      ],
      answer: 2,
      wrong: {
        0: "The board controls the company from the UK, so it is UK resident.",
        1: "Board meetings, and so control, take place in the UK, wherever the directors live.",
        3: "The board now controls the company from the UK, so it is UK resident."
      },
      why: "For a company incorporated abroad, residence follows central management and control. A UK factory and staff are operations, not control, so with the board in Country R the company is not UK resident.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-12", o: "e1b", type: "num", marks: 2, diff: 3,
      stem: "Tolvarne Inc is incorporated in Country S and its board meets and decides strategy in the UK. For the year ended 31 March 2026 it has trading profit of £180,000 from its UK trade, interest of £5,000 on a UK bank account and a chargeable gain of £25,000 on the sale of a UK warehouse. What are its total profits chargeable to UK corporation tax? Give your answer to the nearest £.",
      answer: { value: 210000, dp: 0, unit: "£" },
      steps: [
        "Central management and control is in the UK, so Tolvarne Inc is UK resident and within the charge to UK corporation tax.",
        "Total profits = trading profit £180,000 + interest £5,000 + gain £25,000 = £210,000."
      ],
      why: "A company incorporated abroad but centrally managed and controlled from the UK is UK resident, so its income and chargeable gains together form its total profits chargeable to corporation tax.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-e1-01", area: "e", o: ["e1a", "e1b"],
      scenario: "Narvondo Inc was incorporated in Country K. Since it was formed, its board of directors has met in the UK, where all strategic decisions are taken. It trades only in the UK, from UK premises, and has no business outside the UK. To change its year end, it prepared accounts for the 15 months from 1 January 2025 to 31 March 2026. Figures for the 15 months are below. The new plant was second-hand and was bought on 15 February 2026; the company had no other plant.",
      table: {
        caption: "Narvondo Inc: 15 months to 31 March 2026",
        head: ["Item", "£"],
        rows: [
          ["Tax-adjusted trading profit before capital allowances (15 months)", "525,000"],
          ["Property income (15 months)", "45,000"],
          ["Chargeable gain on a disposal on 20 November 2025", "38,000"],
          ["Qualifying charitable donation paid on 5 March 2026", "8,000"],
          ["Second-hand plant bought on 15 February 2026", "290,000"]
        ]
      },
      items: [
        {
          id: "mtq-e1-01-1", type: "mc", marks: 2, diff: 1,
          stem: "Is Narvondo Inc UK resident, and why?",
          options: [
            "Yes, because its central management and control is in the UK",
            "No, because it is incorporated in Country K",
            "Yes, because it trades in the UK",
            "No, because a company incorporated abroad is UK resident only if it elects to be"
          ],
          answer: 0,
          wrong: {
            1: "A company incorporated abroad is UK resident if its central management and control is in the UK.",
            2: "Trading in the UK is not the residence test.",
            3: "Residence is not chosen by election: it follows from where central management and control is exercised."
          },
          why: "Incorporated abroad, the company is UK resident because its board meets and takes strategic decisions in the UK.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e1-01-2", type: "mc", marks: 2, diff: 1,
          stem: "What are Narvondo Inc's accounting periods for the 15-month period of account?",
          options: [
            "1 January 2025 to 31 March 2025 and 1 April 2025 to 31 March 2026",
            "1 January 2025 to 31 December 2025 and 1 January 2026 to 31 March 2026",
            "One accounting period of 15 months to 31 March 2026",
            "1 January 2025 to 30 June 2025 and 1 July 2025 to 31 March 2026"
          ],
          answer: 1,
          wrong: {
            0: "The short period comes last, not first; splitting at 31 March follows the financial year, which is not the rule.",
            2: "An accounting period can never be longer than 12 months.",
            3: "Neither part is the first 12 months, which the rule requires."
          },
          why: "A long period of account is split into the first 12 months and then the remainder: 12 months to 31 December 2025 and 3 months to 31 March 2026.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e1-01-3", type: "num", marks: 2, diff: 2,
          stem: "What are the total profits (trading profit, property income and gains, before the donation) for Narvondo Inc's first accounting period? No capital allowances arise in that period. Give your answer to the nearest £.",
          answer: { value: 494000, dp: 0, unit: "£" },
          steps: [
            "First accounting period: 1 January 2025 to 31 December 2025 (12 months).",
            "Trading profit: £525,000 x 12/15 = £420,000. Property income: £45,000 x 12/15 = £36,000.",
            "The gain on 20 November 2025 falls in this period: £38,000.",
            "Total profits = £420,000 + £36,000 + £38,000 = £494,000."
          ],
          why: "Trading profit and property income are time-apportioned, and a gain is taxed in the period of the disposal.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e1-01-4", type: "num", marks: 2, diff: 2,
          stem: "What is the maximum annual investment allowance Narvondo Inc can claim on the plant in its second accounting period? Give your answer to the nearest £.",
          answer: { value: 250000, dp: 0, unit: "£" },
          steps: [
            "The plant was bought on 15 February 2026, in the second accounting period of 3 months.",
            "AIA limit = £1,000,000 x 3/12 = £250,000, below the spending of £290,000.",
            "Maximum AIA = £250,000."
          ],
          why: "Capital allowances are worked out for each accounting period, and the AIA limit is reduced for a period of less than 12 months.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e1-01-5", type: "match", marks: 2, diff: 2,
          stem: "In which accounting period is each item dealt with?",
          rows: [
            "The chargeable gain of £38,000",
            "The qualifying charitable donation of £8,000",
            "The allowances on the plant bought on 15 February 2026",
            "A capital loss, had one arisen on a disposal on 14 December 2025"
          ],
          cols: ["First accounting period", "Second accounting period"],
          answer: [0, 1, 1, 0],
          why: "The first accounting period is the 12 months to 31 December 2025 and the second the 3 months to 31 March 2026. A gain or loss belongs to the period of disposal (November and December 2025: the first); the donation to the period in which it is paid (March 2026); allowances to the period in which the plant is bought (February 2026).",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
