// ACCA TX-UK part F3: VAT special schemes. Original content (see acca/tools/FORMAT.md).
(window.ACCA_TX_DATA = window.ACCA_TX_DATA || {}).f3 = {
  lessons: {
    f3a: {
      cap: "VAT special schemes",
      tldr: "Cash accounting follows cash, annual accounting means one return, and the flat rate scheme applies one percentage to gross turnover.",
      icon: "layers",
      points: [
        { h: "Cash accounting", t: "VAT is accounted for when cash is **received** from customers and **paid** to suppliers, not by tax point. Join if expected taxable turnover is up to **£1,350,000**; leave once it passes **£1,600,000**." },
        { h: "Who gains from cash", t: "Businesses whose customers pay **slowly** or default: output VAT waits for the cash, and bad debt relief is **automatic**. Input VAT also waits until suppliers are paid." },
        { h: "Annual accounting", t: "**One return a year**, due **2 months** after the year end, with nine interim payments of **10%** of last year's VAT (months 4 to 12) and a balance with the return. Limits as for cash accounting." },
        { h: "Who gains from annual", t: "Smaller businesses wanting **less administration** and even, known payments. Not for a repayment trader, which would wait a year for its money." },
        { h: "Flat rate scheme", t: "VAT payable = a **flat percentage** (set for the trade, given in questions) x **VAT-inclusive total turnover**, including exempt sales. No input VAT is reclaimed, except on capital goods costing over **£2,000** including VAT." },
        { h: "Flat rate limits", t: "Join if expected taxable turnover, excluding VAT, is up to **£150,000**; leave if total turnover for the year to an anniversary of joining, including VAT, passes **£230,000**. In the first year of registration the rate is **1% lower**." },
        { h: "Limited cost traders", t: "A business spending under **2%** of turnover (or under £1,000 a year) on goods is a **limited cost trader** and uses **16.5%**; questions say if this applies." },
        { h: "Who gains from flat rate", t: "Small businesses with **few purchases** carrying VAT, and less record-keeping. Customers are still charged VAT at 20% on normal invoices." }
      ],
      visual: {
        kind: "compare", title: "The three special schemes",
        cols: ["Cash accounting", "Annual accounting", "Flat rate"],
        rows: [
          { h: "Join up to", cells: ["£1,350,000", "£1,350,000", "£150,000 (excluding VAT)"] },
          { h: "Leave above", cells: ["£1,600,000", "£1,600,000", "£230,000 (including VAT)"] },
          { h: "How VAT is worked", cells: ["On cash received and paid", "Normal, over a year", "Flat % of gross turnover"] },
          { h: "Main benefit", cells: ["Cash flow; automatic bad debt relief", "One return; even payments", "Simple; may pay less"] }
        ]
      },
      terms: [
        { t: "Cash accounting scheme", d: "A scheme under which VAT is accounted for on the dates cash is received and paid, rather than by tax points." },
        { t: "Annual accounting scheme", d: "A scheme with one VAT return a year and interim payments on account based on the previous year's VAT." },
        { t: "Flat rate scheme", d: "A scheme for small businesses in which VAT payable is a set percentage of VAT-inclusive turnover, with no input VAT reclaimed." },
        { t: "Interim payment", d: "A payment on account of the year's VAT under the annual accounting scheme, normally 10% of last year's liability." }
      ],
      example: {
        scenario: "Mateo Lindgren, a consultant, has standard-rated sales of £70,000 a year, excluding VAT, and standard-rated expenses of £6,000, excluding VAT. The flat rate percentage for his trade is 11%, he is not a limited cost trader, and he has been registered for several years.",
        steps: [
          "Normal VAT: output £70,000 x 20% = £14,000; input £6,000 x 20% = £1,200; payable £12,800.",
          "Flat rate turnover, including VAT: £70,000 x 120% = £84,000.",
          "Flat rate VAT = £84,000 x 11% = £9,240.",
          "Saving = £12,800 - £9,240 = £3,560 a year, with simpler records."
        ],
        answer: "The flat rate scheme saves Mateo £3,560 a year; he still charges his customers 20%."
      },
      traps: [
        { wrong: "Apply the flat rate to VAT-exclusive turnover.", right: "Apply it to VAT-inclusive total turnover." },
        { wrong: "Customers pay the flat rate on their invoices.", right: "Customers are charged the normal 20%." },
        { wrong: "Annual accounting means paying once a year.", right: "There are nine interim payments and a balancing payment." },
        { wrong: "Cash accounting delays input VAT too, so it never helps.", right: "It helps when customers pay more slowly than the business pays its suppliers." },
        { wrong: "The flat rate scheme's limits are the same as cash accounting's.", right: "£150,000 to join and £230,000 to leave." }
      ],
      check: {
        q: "Under which scheme does bad debt relief happen automatically?",
        options: ["Cash accounting", "Annual accounting", "Flat rate"],
        answer: 0,
        why: "Under cash accounting, output VAT is due only when the customer pays, so no VAT is ever paid on a debt that is not received."
      }
    }
  },
  questions: [
    {
      id: "f3a-01", o: "f3a", type: "num", marks: 2, diff: 1,
      stem: "Isadora Venn uses the VAT flat rate scheme, at a rate of 14% for her trade; she has been registered for several years. Her standard-rated sales for the quarter are £60,000, excluding VAT. What VAT does she pay for the quarter? Give your answer to the nearest £.",
      answer: { value: 10080, dp: 0, unit: "£" },
      steps: [
        "VAT-inclusive turnover = £60,000 x 120% = £72,000.",
        "VAT payable = £72,000 x 14% = £10,080."
      ],
      why: "Under the flat rate scheme the percentage applies to VAT-inclusive turnover, and no input VAT is deducted.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-02", o: "f3a", type: "num", marks: 2, diff: 2,
      stem: "Harlan Lee has standard-rated sales of £80,000 a year and standard-rated expenses of £9,000 a year, both excluding VAT, with no capital goods. The flat rate percentage for his trade is 12%, he is not a limited cost trader, and he has been registered for several years. How much VAT a year would he save by using the flat rate scheme? Give your answer to the nearest £.",
      answer: { value: 2680, dp: 0, unit: "£" },
      steps: [
        "Normal VAT = £80,000 x 20% - £9,000 x 20% = £16,000 - £1,800 = £14,200.",
        "Flat rate VAT = £80,000 x 120% x 12% = £11,520.",
        "Saving = £14,200 - £11,520 = £2,680."
      ],
      why: "The flat rate scheme is worth joining when the flat percentage of gross turnover is less than output VAT less input VAT under the normal rules.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-03", o: "f3a", type: "mc", marks: 2, diff: 1,
      stem: "A business can join the VAT flat rate scheme if its expected taxable turnover for the next 12 months, excluding VAT, is not more than ________. Which amount correctly completes this sentence?",
      options: ["£230,000", "£90,000", "£1,350,000", "£150,000"],
      answer: 3,
      wrong: { 0: "£230,000 is the level of total turnover, including VAT, at which a business must leave.", 1: "£90,000 is the registration limit.", 2: "£1,350,000 is the joining limit for cash and annual accounting." },
      why: "The flat rate scheme is for businesses with expected taxable turnover of no more than £150,000, excluding VAT.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-04", o: "f3a", type: "mc", marks: 2, diff: 2,
      stem: "Jaya Rees has used the flat rate scheme for three years. Her business has grown: on the third anniversary of joining, her total turnover for the previous 12 months, including VAT, was £236,000, and she expects it to stay at about that level. Which statement is correct?",
      options: [
        "She must leave the scheme, as total turnover is over £230,000",
        "She may stay until turnover passes £1,600,000",
        "She must leave only if taxable turnover, excluding VAT, passes £150,000",
        "She may stay, as she joined when her turnover was lower"
      ],
      answer: 0,
      wrong: { 1: "£1,600,000 is the leaving limit for cash and annual accounting.", 2: "£150,000 is the joining test; the leaving test is £230,000 including VAT.", 3: "Having joined does not protect a business once it passes the leaving limit." },
      why: "A business must leave the flat rate scheme if, on an anniversary of joining, its total turnover, including VAT, for the previous 12 months exceeds £230,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-05", o: "f3a", type: "mc", marks: 2, diff: 1,
      stem: "Kesvaro Fabrications Ltd expects taxable turnover of £1,200,000, excluding VAT, in the next 12 months and is up to date with its returns and payments. Which schemes can it join?",
      options: [
        "The flat rate scheme only",
        "Annual accounting only",
        "None of them, as its turnover is too high",
        "Cash accounting and annual accounting"
      ],
      answer: 3,
      wrong: { 0: "The flat rate scheme's limit is £150,000.", 1: "Cash accounting has the same £1,350,000 limit as annual accounting.", 2: "£1,200,000 is within the £1,350,000 limit for cash and annual accounting." },
      why: "Cash accounting and annual accounting are both open to businesses with expected taxable turnover of up to £1,350,000; the flat rate scheme needs £150,000 or less.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-06", o: "f3a", type: "mc", marks: 2, diff: 2,
      stem: "Lomzavia Joinery uses the cash accounting scheme. In its quarter it issued invoices for standard-rated sales of £60,000, excluding VAT, and received £54,000 from customers, including VAT. What output VAT does it account for in the quarter?",
      options: ["£12,000", "£10,800", "£9,000", "£10,000"],
      answer: 2,
      wrong: { 0: "This uses invoices issued; under cash accounting only cash received counts.", 1: "This takes 20% of VAT-inclusive receipts; the VAT is 1/6.", 3: "This takes 1/6 of the invoices, which are VAT-exclusive, and invoices do not count." },
      why: "Under cash accounting output VAT follows cash received: £54,000 x 1/6 = £9,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-07", o: "f3a", type: "num", marks: 2, diff: 2,
      stem: "Morvazzi Ltd uses the annual accounting scheme. Its VAT liability for the previous year was £36,000, and for the year ended 31 December 2025 it is £40,800. It makes the standard nine interim payments. What balancing payment is due with its annual return? Give your answer to the nearest £.",
      answer: { value: 8400, dp: 0, unit: "£" },
      steps: [
        "Each interim payment = 10% x £36,000 = £3,600.",
        "Nine payments = £32,400.",
        "Balancing payment = £40,800 - £32,400 = £8,400."
      ],
      why: "Interim payments are based on the previous year's liability; the balance for the current year is paid with the annual return.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-08", o: "f3a", type: "mc", marks: 2, diff: 1,
      stem: "Nyvora Ltd uses the annual accounting scheme for the year ended 31 December 2025. By what date must it file its annual VAT return and pay the balance?",
      options: ["31 January 2026", "28 February 2026", "7 February 2026", "31 December 2026"],
      answer: 1,
      wrong: { 0: "This allows one month; the annual return is due two months after the year end.", 2: "One month and seven days is the deadline for ordinary returns.", 3: "This allows a whole year; the return is due two months after the year end." },
      why: "Under annual accounting the return and balancing payment are due within two months of the end of the year.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-09", o: "f3a", type: "mr", marks: 2, diff: 2,
      stem: "Orvazzo Wholesale Ltd's customers take three months to pay, and some never pay. Which TWO are advantages to it of the cash accounting scheme?",
      options: [
        "Output VAT is paid only when customers pay",
        "Input VAT can be reclaimed before suppliers are paid",
        "Bad debt relief is automatic",
        "Only one VAT return is needed each year",
        "VAT is a fixed percentage of turnover"
      ],
      answer: [0, 2],
      wrong: { 1: "Under cash accounting input VAT waits until suppliers are paid.", 3: "One return a year is the annual accounting scheme.", 4: "A fixed percentage is the flat rate scheme." },
      why: "Cash accounting ties output VAT to cash received, so slow payers do not cost cash flow and unpaid debts never bear VAT.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-10", o: "f3a", type: "match", marks: 2, diff: 2,
      stem: "Which scheme does each feature describe?",
      rows: [
        "VAT is paid as a percentage of VAT-inclusive turnover",
        "VAT is accounted for on payments received and made",
        "Nine interim payments based on the previous year",
        "Input VAT reclaimed only on capital goods over £2,000"
      ],
      cols: ["Cash accounting", "Annual accounting", "Flat rate"],
      answer: [2, 0, 1, 2],
      why: "The flat rate scheme uses a percentage of gross turnover and allows input VAT only on large capital purchases. Cash accounting follows cash. Annual accounting uses interim payments.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-11", o: "f3a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following businesses is most likely to benefit from the flat rate scheme?",
      options: [
        "A wholesaler with turnover of £1,000,000 and large purchases",
        "An exporter making only zero-rated sales",
        "A consultant with turnover of £70,000 and very few purchases",
        "A builder buying materials worth half of turnover"
      ],
      answer: 2,
      wrong: { 0: "Its turnover is far above the £150,000 limit.", 1: "An exporter is due repayments, which the flat rate scheme would remove.", 3: "With large purchases it loses valuable input VAT under the scheme." },
      why: "The flat rate scheme suits small businesses with little input VAT, whose flat percentage of turnover is close to or below their normal net VAT.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-12", o: "f3a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. (1) A business using the flat rate scheme still charges its customers VAT at 20% on its invoices. (2) A business must have been registered for at least a year before joining the annual accounting scheme. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: a new business may join annual accounting, with interim payments based on an estimate.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct." },
      why: "The flat rate scheme changes only how the business works out what it pays HMRC; invoices still show 20%. Annual accounting is open to new businesses too.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-13", o: "f3a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a feature of the annual accounting scheme?",
      options: [
        "One VAT return is made for the year",
        "Interim payments are based on the previous year's VAT",
        "The return is due two months after the year end",
        "VAT is accounted for only when customers pay"
      ],
      answer: 3,
      wrong: { 0: "A single annual return is the core of the scheme.", 1: "Interim payments are 10% of last year's liability.", 2: "The annual return and balance are due within two months." },
      why: "Accounting for VAT when customers pay is the cash accounting scheme; annual accounting uses the normal tax point rules.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-14", o: "f3a", type: "num", marks: 2, diff: 2,
      stem: "Pippa Yeo registered for VAT and joined the flat rate scheme on the same day. The flat rate percentage for her trade is 11%. In her first quarter her standard-rated sales, including VAT, were £72,000. What VAT does she pay for the quarter? Give your answer to the nearest £.",
      answer: { value: 7200, dp: 0, unit: "£" },
      steps: [
        "In the first year of VAT registration the percentage is reduced by 1%: 11% - 1% = 10%.",
        "VAT payable = £72,000 x 10% = £7,200."
      ],
      why: "A business in its first year of VAT registration uses its trade's flat rate less one percentage point, applied to VAT-inclusive turnover.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-15", o: "f3a", type: "mc", marks: 2, diff: 2,
      stem: "Quinzaro Studio uses the flat rate scheme. It buys a camera for £3,000, including VAT, and printer ink for £240, including VAT. How much input VAT can it reclaim?",
      options: ["£540", "£500", "Nil", "£40"],
      answer: 1,
      wrong: { 0: "Input VAT on ordinary purchases such as ink cannot be reclaimed under the scheme.", 2: "Capital goods costing over £2,000, including VAT, are the exception.", 3: "This reclaims the ink, which is not allowed, and misses the camera." },
      why: "Under the flat rate scheme only capital goods costing more than £2,000 including VAT give a reclaim: £3,000 x 1/6 = £500.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-16", o: "f3a", type: "mc", marks: 2, diff: 2,
      stem: "Rovenzi Exports Ltd makes only zero-rated sales and receives a VAT repayment every quarter. It is considering the annual accounting scheme. What is the main drawback?",
      options: [
        "It would be repaid only once a year",
        "It would have to pay VAT on its exports",
        "It could not reclaim input VAT at all",
        "Its interim payments would be 20% of turnover"
      ],
      answer: 0,
      wrong: { 1: "The scheme does not change the zero-rating of exports.", 2: "Input VAT is still reclaimed, but only on the annual return.", 3: "Interim payments are 10% of last year's liability, and a repayment trader has none to pay." },
      why: "With one return a year, a repayment trader would wait a whole year for its money; it is better on quarterly or monthly returns.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-17", o: "f3a", type: "mc", marks: 2, diff: 2,
      stem: "Sorvanta Bakery sells only to the public for cash, and pays its suppliers 60 days after invoice. Would the cash accounting scheme help it?",
      options: [
        "Yes, as all its sales are for cash",
        "Yes, as bad debt relief would be automatic",
        "No, as its turnover is too low",
        "No: only its input VAT would be delayed"
      ],
      answer: 3,
      wrong: { 0: "Cash sales are taxed at once whichever method is used, so there is no gain on output VAT.", 1: "A cash retailer has no bad debts to relieve.", 2: "There is no minimum turnover for the scheme." },
      why: "Cash accounting helps when customers pay late. Sorvanta is paid at once, so output VAT is unchanged, while it would reclaim input VAT only when it pays its suppliers, 60 days later.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-18",
      o: "f3a",
      type: "mc",
      marks: 2,
      diff: 2,
      stem: "Nerissa Oduya runs a bookkeeping service. She registered for VAT in 2021 and has used the flat rate scheme since then; the flat rate percentage for her trade is 12%. In the year ended 31 March 2026 her standard-rated sales were £60,000, excluding VAT, and she bought office supplies of £9,000 plus VAT of £1,800; none were capital goods. She is not a limited cost trader. What VAT is payable for the year under the flat rate scheme?",
      options: ["£7,200", "£6,840", "£12,000", "£8,640"],
      answer: 3,
      wrong: {
        "0": "This applies the flat rate to VAT-exclusive turnover; it is applied to VAT-inclusive turnover.",
        "1": "This also deducts the input VAT on supplies, which is not reclaimed under the flat rate scheme.",
        "2": "£12,000 is the output VAT she charges customers, not what she pays under the scheme."
      },
      why: "VAT-inclusive turnover = £60,000 x 120% = £72,000; VAT payable = £72,000 x 12% = £8,640, with no input VAT reclaimed.",
      rev: []
    },
    {
      id: "f3a-19",
      o: "f3a",
      type: "mc",
      marks: 2,
      diff: 2,
      stem: "Tamsin Okoro is a builder, registered for VAT, with taxable turnover of about £600,000 a year. Most of her customers are businesses that take about three months to pay, and every year a few fail to pay at all. She pays her suppliers within 30 days and buys a lot of materials carrying VAT. She wants a VAT scheme that improves her cash flow. Which scheme should she consider?",
      options: [
        "The annual accounting scheme",
        "The flat rate scheme",
        "The cash accounting scheme",
        "None, as her turnover is too high for any scheme"
      ],
      answer: 2,
      wrong: {
        "0": "Annual accounting cuts paperwork, but its interim payments are based on last year's VAT; it does not wait for customers' cash.",
        "1": "Her turnover is well above the £150,000 limit for joining the flat rate scheme, and she would lose her large input VAT.",
        "3": "Cash accounting can be joined with expected taxable turnover up to £1,350,000."
      },
      why: "Under cash accounting output VAT is paid only when customers pay, and relief for bad debts is automatic, which suits slow-paying customers.",
      rev: []
    }
  ],
  mtq: [
    {
      id: "mtq-f3-01", area: "f", o: ["f3a"],
      scenario: "Wren Oakes is a graphic designer who has been registered for VAT for three years. Her sales, all standard-rated and to business customers, are £96,000 a year, excluding VAT, and her standard-rated expenses are £6,000 a year, excluding VAT; she buys no capital goods. Her customers usually pay about 60 days after invoice, and she pays her own suppliers at once. The flat rate percentage for her trade is 13%, and she is not a limited cost trader. She files quarterly returns and is up to date with her returns and payments. She wants to simplify her VAT and is considering the special schemes.",
      items: [
        {
          id: "mtq-f3-01-1", type: "num", marks: 2, diff: 1,
          stem: "What VAT does Wren pay for a year under the normal rules? Give your answer to the nearest £.",
          answer: { value: 18000, dp: 0, unit: "£" },
          steps: [
            "Output VAT = £96,000 x 20% = £19,200.",
            "Input VAT = £6,000 x 20% = £1,200.",
            "VAT payable = £18,000."
          ],
          why: "Under the normal rules VAT payable is output VAT less input VAT.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-f3-01-2", type: "num", marks: 2, diff: 2,
          stem: "What VAT would Wren pay for a year under the flat rate scheme? Give your answer to the nearest £.",
          answer: { value: 14976, dp: 0, unit: "£" },
          steps: [
            "VAT-inclusive turnover = £96,000 x 120% = £115,200.",
            "Flat rate VAT = £115,200 x 13% = £14,976."
          ],
          why: "The flat rate applies to VAT-inclusive turnover, and no input VAT is reclaimed.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-f3-01-3", type: "mc", marks: 2, diff: 2,
          stem: "Under the flat rate scheme, what VAT would Wren show on an invoice for design work of £5,000, excluding VAT?",
          options: ["£650", "£780", "£1,000", "£1,200"],
          answer: 2,
          wrong: { 0: "The flat rate is used only to work out what Wren pays HMRC, not what she charges.", 1: "This applies 13% to a VAT-inclusive £6,000, which is a payment calculation, not an invoice figure.", 3: "This takes 20% of a VAT-inclusive £6,000; VAT is 20% of the VAT-exclusive £5,000." },
          why: "A flat rate trader still charges customers VAT at the standard rate: £5,000 x 20% = £1,000.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-f3-01-4", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO statements about Wren's choice of scheme are correct?",
          options: [
            "She can join the flat rate scheme, as her taxable turnover is under £150,000",
            "She cannot use cash accounting, as her turnover is below £150,000",
            "Cash accounting would delay her output VAT by about 60 days",
            "Annual accounting would let her stop charging VAT to customers",
            "The flat rate scheme would let her reclaim more input VAT"
          ],
          answer: [0, 2],
          wrong: { 1: "Cash accounting has no minimum turnover; its limit is £1,350,000.", 3: "No scheme stops a registered trader charging VAT.", 4: "The flat rate scheme gives no input VAT reclaim except on capital goods over £2,000." },
          why: "Wren's turnover of £96,000 is within the flat rate limit, and as her customers pay after 60 days, cash accounting would put her output VAT about 60 days later.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-f3-01-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Wren true or false?",
          rows: [
            "She would have to leave the flat rate scheme if her total turnover for the year to an anniversary of joining, including VAT, passed £230,000.",
            "Under annual accounting her interim payments would each be 10% of last year's VAT.",
            "Under the flat rate scheme she would reclaim the VAT on her £6,000 of expenses.",
            "Because she has been registered for three years, she would get the 1% first-year reduction."
          ],
          cols: ["True", "False"],
          answer: [0, 0, 1, 1],
          why: "The flat rate leaving limit is £230,000 including VAT. Annual accounting interim payments are 10% of the previous year's liability. Ordinary expenses give no reclaim under the flat rate scheme, and the 1% cut is only for the first year of registration.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: []
};
