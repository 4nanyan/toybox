// ACCA FR part C3: Limits of interpretation. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FR_DATA = window.ACCA_FR_DATA || {}).c3 = {
  lessons: {
    c3a: {
      cap: "What ratios miss",
      tldr: "Ratios point to questions, not answers: they rest on past figures, differing policies and definitions, and need benchmarks and context.",
      icon: "search",
      points: [
        { h: "Symptoms, not causes", t: "A ratio shows that something changed; it does not say **why**. A falling margin may come from price cuts, dearer materials or a new product mix." },
        { h: "Historical figures", t: "Ratios are only as good as the statements: **past** figures, often at historical cost, with inflation distorting trends over several years." },
        { h: "Different definitions", t: "ROCE, gearing and other ratios are calculated in **more than one way**. Check that compared ratios use the same formula." },
        { h: "Benchmarks", t: "A ratio means little alone. Compare it with last year, a **similar business** or an **industry average**, but averages mix businesses of different size, mix and policy." },
        { h: "Policies and dates", t: "Different accounting policies, estimates and **year ends** (especially in seasonal trades) make the same business look different." },
        { h: "One day's balances", t: "Statement of financial position ratios use year-end balances, which may be **untypical** or window dressed." },
        { h: "Not everything is in the numbers", t: "Quality of management, staff, brand, customer satisfaction, order books and market conditions need **non-financial** information." }
      ],
      visual: {
        kind: "compare", title: "Comparing ratios: what can go wrong",
        cols: ["Comparison", "Main risk"],
        rows: [
          { h: "With last year", cells: ["Same company", "Inflation, one-offs, policy changes"] },
          { h: "With a competitor", cells: ["Similar business", "Different policies, year ends, size"] },
          { h: "With an industry average", cells: ["Many businesses", "Mixed sizes, products and definitions"] },
          { h: "With a target", cells: ["Management's plan", "Targets may be set loosely"] }
        ]
      },
      terms: [
        { t: "Ratio analysis", d: "Working out relationships between figures in financial statements to judge performance and position." },
        { t: "Industry average", d: "The average value of a ratio across businesses in the same industry, used as a benchmark." },
        { t: "Benchmark", d: "A standard or figure against which a ratio is compared." },
        { t: "Non-financial information", d: "Information not expressed in money, such as customer numbers, quality, staff turnover or market share." }
      ],
      example: {
        scenario: "Ruthin Co's gross margin is 42%; the industry average is 30%. Ruthin sells only high-end products; the industry average includes discount sellers. Ruthin also classifies delivery costs in distribution costs, while many others put them in cost of sales.",
        steps: [
          "The gap of 12 points looks like a sign of strong performance.",
          "But high-end products carry higher margins: the product mix explains part of the gap.",
          "Putting delivery costs outside cost of sales also raises Ruthin's gross margin compared with others.",
          "Operating margin, after all costs, and more detail on the mix are needed before concluding."
        ],
        answer: "The ratio raises a question; the answer comes from understanding the business, its mix and its classifications."
      },
      traps: [
        { wrong: "A ratio better than average means good performance.", right: "Mix, size, policy and definitions may explain the difference." },
        { wrong: "Ratios explain why results changed.", right: "They show what changed; the reasons need further information." },
        { wrong: "All analysts calculate ROCE the same way.", right: "Definitions vary; check the formula behind any compared ratio." },
        { wrong: "A five-year trend is free of distortion.", right: "Inflation and policy changes over the years affect historical figures." }
      ],
      check: {
        q: "A company's current ratio is 3:1, well above its industry's 1.5:1. What is the safest conclusion?",
        options: ["Its liquidity is excellent", "It needs investigating: it may hold excess inventory or cash", "It is about to fail"],
        answer: 1,
        why: "A high current ratio may mean idle cash, slow-moving stock or uncollected debts: the ratio prompts questions, not a verdict."
      }
    },
    c3b: {
      cap: "Policies differ",
      tldr: "Different or changed accounting policies and estimates change the ratios without changing the business; adjust before comparing.",
      icon: "scale",
      points: [
        { h: "A change of policy", t: "Under IAS 8 a new accounting policy is applied **retrospectively**: comparatives are restated as if it had always applied, so the company's own trend stays comparable." },
        { h: "A change of estimate", t: "A new useful life or provision estimate is applied **prospectively**: earlier years are not restated, so the trend has a break." },
        { h: "Cost or revaluation", t: "Revaluing property raises equity and **capital employed**, raises depreciation, and so lowers ROCE and margins and lowers gearing." },
        { h: "Development costs", t: "Whether IAS 38's criteria are met is a judgement. Capitalising raises this year's profit and assets; expensing lowers them." },
        { h: "Inventory cost formula", t: "With rising prices, **FIFO** gives higher closing inventory and profit than weighted average cost." },
        { h: "Estimates between companies", t: "Different useful lives, residual values and allowances make depreciation and profit differ for identical assets." },
        { h: "Adjusting", t: "Use the notes to restate one company onto the other's basis: take out the revaluation surplus and its extra depreciation, or add back capitalised costs, then **recalculate**." }
      ],
      visual: {
        kind: "compare", title: "Revaluing property: effect on ratios",
        cols: ["Change", "Ratio effect"],
        rows: [
          { h: "Equity and capital employed", cells: ["Higher by the surplus", "Gearing lower"] },
          { h: "Depreciation", cells: ["Higher on the new amount", "Profit and margins lower"] },
          { h: "Return on capital employed", cells: ["Lower profit, higher capital", "ROCE lower"] },
          { h: "Asset turnover", cells: ["Higher assets", "Turnover lower"] },
          { h: "Cash", cells: ["No change", "Cash ratios unchanged"] }
        ]
      },
      terms: [
        { t: "Accounting policy", d: "The principles, bases and rules an entity uses in preparing its financial statements." },
        { t: "Accounting estimate", d: "A monetary amount in the statements that is uncertain and needs judgement, such as a useful life or an allowance." },
        { t: "Retrospective application", d: "Applying a new policy as if it had always been applied, restating the comparative figures." },
        { t: "Revaluation model", d: "Carrying property, plant and equipment at fair value at the revaluation date, less later depreciation and impairment." },
        { t: "Comparability", d: "The quality that lets users find similarities and differences between items over time or between entities." }
      ],
      example: {
        scenario: "Kenfig Co carries its property at cost: profit before financing and income taxes $3.3m (no investing income), capital employed $15.0m. Had it used the revaluation model, capital employed would be $3.8m higher (the surplus net of extra depreciation) and depreciation $0.2m higher.",
        steps: [
          "ROCE at cost = $3.3m / $15.0m = 22.0%.",
          "Revaluation basis: profit = $3.3m - $0.2m = $3.1m.",
          "Capital employed = $15.0m + $3.8m = $18.8m.",
          "ROCE = $3.1m / $18.8m = 16.5%."
        ],
        answer: "The same business shows ROCE of 22.0% or 16.5% depending on the policy: compare companies only on the same basis."
      },
      traps: [
        { wrong: "A change of policy breaks the company's trend.", right: "IAS 8 restates comparatives, so the company's own trend stays comparable." },
        { wrong: "Revaluing improves every ratio.", right: "Gearing improves, but ROCE, margins and asset turnover all fall." },
        { wrong: "IFRS makes all companies use the same policies.", right: "IFRS allows choices (cost or revaluation) and needs judgement (development costs, lives)." },
        { wrong: "Changes in estimates are restated.", right: "They are applied from now on; earlier years stay as reported." }
      ],
      check: {
        q: "Which policy choice lowers a company's gearing (debt to equity)?",
        options: ["Revaluing its property upwards", "Shortening asset lives", "Writing off development costs"],
        answer: 0,
        why: "A revaluation surplus raises equity; the other two lower profit and so lower equity, raising gearing."
      }
    },
    c3c: {
      cap: "Cash flow or profit?",
      tldr: "Profit measures performance on the accruals basis; the statement of cash flows shows where cash came from and went. Read them together.",
      icon: "money",
      points: [
        { h: "What profit shows", t: "**Accruals-based** performance: income earned and costs matched to it, giving margins and returns. It depends on policies and estimates." },
        { h: "What cash flow shows", t: "How cash was **generated and used**: from operations, on investment, and from or to lenders and shareholders." },
        { h: "Quality of profit", t: "Compare cash generated from operations with operating profit. Profit not turning into cash, year after year, is a **warning sign**." },
        { h: "Harder to bend", t: "Cash is a matter of fact, so cash flows are **less open to judgement** than profit. Timing around the year end can still flatter them." },
        { h: "Liquidity and funding", t: "The statement of cash flows shows whether operations pay for interest, tax, dividends and new assets, or whether the company **borrows** or sells assets to keep going." },
        { h: "Its limits", t: "It is historical and shows **no profit**. A cash surplus can come from selling assets or cutting investment, which may hurt the future." },
        { h: "Together", t: "Profit says whether the business earns more than it costs; cash says whether it can **pay its way**. Each answers a question the other cannot." }
      ],
      visual: {
        kind: "compare", title: "Two statements, two questions",
        cols: ["Statement of profit or loss", "Statement of cash flows"],
        rows: [
          { h: "Measures", cells: ["Performance on the accruals basis", "Cash in and out"] },
          { h: "Shows", cells: ["Margins, returns, earnings per share", "Operating, investing, financing cash"] },
          { h: "Judgement", cells: ["Many estimates and policies", "Little, but timing can be managed"] },
          { h: "Answers", cells: ["Is the business profitable?", "Can it pay its way?"] },
          { h: "Weakness", cells: ["Profit may not be cash", "One year's cash may mislead"] }
        ]
      },
      terms: [
        { t: "Cash generated from operations", d: "Operating cash flow before tax paid, worked out from operating profit by the indirect method." },
        { t: "Quality of profit", d: "How far reported profit is backed by cash generated from operations." },
        { t: "Accruals basis", d: "Income and expenses are recognised when earned or incurred, not when cash moves." },
        { t: "Cash flow ratio", d: "A ratio built from cash flows, such as cash generated from operations divided by operating profit." }
      ],
      example: {
        scenario: "Brecon Co reported operating profit of $4.5m, up 20%. Its statement of cash flows shows cash generated from operations of $3.15m, after receivables rose by $1.6m. Its cash fell, and it took a new bank loan.",
        steps: [
          "Cash generated from operations / operating profit = $3.15m / $4.5m = 70%.",
          "Much of the profit sits in receivables: customers are paying more slowly.",
          "The new loan, a financing inflow, is what kept the bank balance up.",
          "The profit rise needs checking against credit control and the risk of bad debts."
        ],
        answer: "Profit says Brecon is growing; the cash flow shows that growth is being funded by borrowing and slower collections."
      },
      traps: [
        { wrong: "A rising profit means rising cash.", right: "Profit can be tied up in receivables, inventory or new assets." },
        { wrong: "Cash flows cannot be influenced.", right: "Timing of payments and receipts around the year end can flatter them." },
        { wrong: "A cash increase is always good news.", right: "It may come from borrowing, selling assets or cutting needed investment." },
        { wrong: "Cash flow replaces profit as a measure.", right: "Each answers a different question; use both." }
      ],
      check: {
        q: "Which question does the statement of cash flows answer better than the statement of profit or loss?",
        options: ["What was the gross margin?", "How was the new plant paid for?", "What was earnings per share?"],
        answer: 1,
        why: "The statement of cash flows shows investing outflows and the financing or operating cash that paid for them."
      }
    },
    c3d: {
      cap: "Earnings per share",
      tldr: "EPS shows profit for each ordinary share, so its trend allows for new shares; markets watch it and the P/E ratio, but it has limits.",
      icon: "growth",
      points: [
        { h: "Why per share", t: "Profit can rise just because **more capital** was raised. EPS divides profit for ordinary shareholders by the weighted average number of shares, so growth must beat the new shares." },
        { h: "Restated comparatives", t: "After a bonus issue (or the bonus part of a rights issue), last year's EPS is **restated**, so the trend compares like with like." },
        { h: "Why markets watch it", t: "EPS links profit to what a shareholder owns. The **P/E ratio** (share price / EPS) shows how many years of earnings the market pays; a high P/E signals expected growth." },
        { h: "Diluted EPS", t: "Shows how EPS would fall if convertible debt or options became shares: a **warning** about future dilution." },
        { h: "Not comparable between companies", t: "The number of shares depends on each company's history and share price, so one company's EPS of 50c is not 'better' than another's 20c." },
        { h: "Built on profit", t: "EPS inherits every **policy and estimate** in profit, ignores cash and risk, and can be lifted by buying back shares without earning more." }
      ],
      visual: {
        kind: "chart", type: "bar", title: "Profit up 40%, EPS down",
        x: "Year", y: "Index (Year 1 = 100)",
        series: [
          { label: "Profit for ordinary shareholders", points: [["Year 1", 100], ["Year 2", 140]] },
          { label: "Earnings per share", points: [["Year 1", 100], ["Year 2", 93]] }
        ],
        note: "Shares rose from 10m to 15m at the start of Year 2: profit grew less than the capital raised."
      },
      terms: [
        { t: "Earnings per share", d: "Profit for the period attributable to ordinary shareholders divided by the weighted average number of ordinary shares." },
        { t: "Price/earnings ratio", d: "The market price of a share divided by its earnings per share." },
        { t: "Diluted earnings per share", d: "Earnings per share adjusted for shares that may be issued in future, such as on conversion or option exercise." },
        { t: "Bonus issue", d: "New shares given free to existing shareholders in proportion to their holdings, with no cash raised." },
        { t: "Share buyback", d: "A company buying back its own shares from shareholders, which reduces the number of shares." }
      ],
      example: {
        scenario: "Cardigan Co's profit for ordinary shareholders rose from $3.0m to $4.2m. It had 10m shares in Year 1 and issued 5m more at full market price on the first day of Year 2.",
        steps: [
          "Year 1 EPS = $3.0m / 10m = 30.0c.",
          "Year 2 EPS = $4.2m / 15m = 28.0c.",
          "Profit rose by 40%; EPS fell by (30.0 - 28.0) / 30.0 = 6.7%.",
          "With a share price of $4.20, the P/E ratio is 420c / 28.0c = 15.0."
        ],
        answer: "The 40% profit rise was bought with 50% more shares: each shareholder's share of earnings fell."
      },
      traps: [
        { wrong: "Higher profit means higher EPS.", right: "New shares can grow faster than profit." },
        { wrong: "A higher EPS than a rival means better performance.", right: "Share numbers differ between companies; compare EPS trends, not levels." },
        { wrong: "Last year's EPS never changes.", right: "After a bonus issue it is restated for comparison." },
        { wrong: "EPS shows the cash available for dividends.", right: "It is based on profit, not cash." }
      ],
      check: {
        q: "A company doubles its number of shares at full market price and its profit rises by 50%. What happens to EPS?",
        options: ["It rises", "It falls", "It stays the same"],
        answer: 1,
        why: "Profit rises by half while shares double, so profit per share falls (to 75% of the old figure if the issue was at the start of the year)."
      }
    }
  },
  questions: [
    // c3a: what ratio analysis cannot tell
    {
      id: "c3a-01", o: "c3a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is the main limitation of a ratio on its own?",
      options: [
        "It shows that something has changed, but not why",
        "It cannot be calculated from published statements",
        "It is always distorted by window dressing",
        "It can only be used by the company's managers"
      ],
      answer: 0,
      wrong: { 1: "Most ratios are calculated from published statements.", 2: "Window dressing may distort some ratios, but not always.", 3: "Investors, lenders and other users all use ratios." },
      why: "A ratio is an indicator: it points to an area to investigate. The causes behind it need further information about the business.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-02", o: "c3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following limit the usefulness of comparing a company's ratios with an industry average?",
      options: [
        "The businesses in the average may differ in size and product mix",
        "Industry averages are published for every industry",
        "The businesses in the average may use different accounting policies",
        "The company's ratios are calculated from audited statements",
        "The industry average is a single benchmark that is easy to read"
      ],
      answer: [0, 2],
      wrong: { 1: "Being widely available is a strength, not a limitation (and not every industry has one).", 3: "Audited figures make the company's ratios more reliable, not less.", 4: "Ease of reading is not a limitation of the comparison." },
      why: "An average blends many businesses of different size, mix and policy, so a gap from it may reflect those differences rather than performance.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-03", o: "c3a", type: "mc", marks: 2, diff: 2,
      stem: "An analyst compares Pembrey Co's ROCE of 18% with a competitor's published ROCE of 14%. Pembrey's ratio uses profit before interest and tax over equity plus long-term debt; the competitor's uses profit after tax over equity. What is the main problem?",
      options: [
        "ROCE should not be compared between companies",
        "The ratios are worked out on different definitions",
        "Profit after tax is always lower than profit before interest and tax",
        "Long-term debt should never be part of capital employed"
      ],
      answer: 1,
      wrong: { 0: "ROCE can be compared between companies if calculated the same way.", 2: "This is a symptom of the problem, not the problem: the formulas differ in several ways.", 3: "Long-term debt is commonly part of capital employed; the issue is consistency." },
      why: "Ratios have no single required formula. Comparing ratios built on different profits and different capital gives a misleading result.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-04", o: "c3a", type: "mc", marks: 2, diff: 2,
      stem: "Over ten years of high inflation, Neath Co's revenue rose by 80% and its non-current assets, carried at historical cost, barely changed. Which statement best describes its ten-year trend in asset turnover?",
      options: [
        "It shows a real and large improvement in the use of assets",
        "It shows that the assets have been revalued each year",
        "It shows a fall in efficiency, as revenue is at current prices",
        "It may overstate the gain, as assets are at old cost"
      ],
      answer: 3,
      wrong: { 0: "Much of the revenue rise may be price inflation, not more output from the assets.", 1: "The assets are at historical cost, so they have not been revalued.", 2: "Rising revenue over static assets raises asset turnover; it does not show a fall." },
      why: "Inflation lifts revenue while historical cost holds assets at old prices, so asset turnover can rise without any real gain in efficiency.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-05", o: "c3a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the limitations of ratio analysis true or false?",
      rows: [
        "Ratios calculated from year-end balances may not represent the year.",
        "Two companies in the same industry will always have similar ratios.",
        "Comparing companies with different year ends can mislead in a seasonal industry.",
        "Ratios give a complete picture without any non-financial information."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Year-end balances are one day's figures, and different year ends catch different points of a season. Companies in one industry differ in size, strategy and policy, and non-financial factors matter too.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-06", o: "c3a", type: "mc", marks: 2, diff: 1,
      stem: "Consider these two statements. 1: A ratio is most useful when compared with a benchmark, such as last year or a similar business. 2: A change in a ratio explains the reason for the change in performance. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: a ratio shows a change, not its cause.", 2: "Statement 2 is false: the reason needs further information.", 3: "Statement 1 is true: a ratio alone has little meaning." },
      why: "Ratios gain meaning from comparison, but a change in a ratio is a symptom: its cause must be found from other information.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-07", o: "c3a", type: "mc", marks: 2, diff: 2,
      stem: "Llandeilo Co's current ratio rose from 1.6:1 to 2.8:1 in the year, mainly because its inventory doubled while sales were flat. What is the best interpretation?",
      options: [
        "Its liquidity has improved and it is managing its working capital better",
        "It may be holding slow-moving or obsolete inventory, tying up cash",
        "Its profits must have risen, as current assets have grown",
        "Its payables must have risen sharply in the year"
      ],
      answer: 1,
      wrong: { 0: "A higher ratio from piling up stock with flat sales is not better working-capital management.", 2: "Current assets can grow without profit rising, for example by buying stock.", 3: "Higher payables would lower the current ratio, not raise it." },
      why: "A higher current ratio is not always better. Inventory doubling with flat sales suggests slow-moving stock, which ties up cash and may need writing down.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-08", o: "c3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are non-financial factors an investor might use alongside ratios when judging a retailer?",
      options: [
        "Customer satisfaction scores",
        "The gross profit margin",
        "Sales per square metre of floor space",
        "The receivables collection period",
        "The return on capital employed"
      ],
      answer: [0, 2],
      wrong: { 1: "The gross margin is a financial ratio.", 3: "The receivables collection period is a financial ratio.", 4: "ROCE is a financial ratio." },
      why: "Customer satisfaction and sales per square metre (a physical measure of space) add information about the business that the financial ratios do not show.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-09", o: "c3a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a limitation of ratio analysis?",
      options: [
        "Ratios are based on historical information",
        "Different companies may use different accounting policies",
        "Ratios allow the performance of companies of different sizes to be compared",
        "Year-end figures may not be typical of the year"
      ],
      answer: 2,
      wrong: { 0: "Past figures are a weak guide to the future: a real limitation.", 1: "Different policies make comparisons unreliable: a real limitation.", 3: "Untypical year-end balances distort ratios: a real limitation." },
      why: "Expressing figures as ratios lets businesses of different size be compared: that is a strength of ratio analysis, not a limitation.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-10", o: "c3a", type: "mc", marks: 2, diff: 2,
      stem: "Two toy makers are compared: Conwy Co's year ends on 31 January, after the Christmas peak, and Bala Co's on 30 September, as stock is built up for it. Which ratios are most likely to be distorted by the different year ends?",
      options: [
        "Gross and operating profit margins",
        "Working-capital days and the current ratio",
        "Earnings per share and the dividend per share",
        "Interest cover and the tax rate"
      ],
      answer: 1,
      wrong: { 0: "Margins are built from a whole year's income and costs, so the year end matters less.", 2: "These are based on a full year's profit, not year-end balances.", 3: "These come from a full year's figures in profit or loss." },
      why: "Working-capital ratios depend on balances on one day: Conwy's are taken at a low point, Bala's at a peak, so they cannot be compared directly.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-11", o: "c3a", type: "mc", marks: 2, diff: 2,
      stem: "Rhyl Co's gross margin is 38% and the industry average is 31%. Which further information would most help explain the difference?",
      options: [
        "Rhyl's dividend policy",
        "The number of Rhyl's shareholders and who they are",
        "Its product mix and its cost classification",
        "The date of Rhyl's last audit and its auditor's name"
      ],
      answer: 2,
      wrong: { 0: "Dividends are paid from profit after tax and do not affect gross margin.", 1: "The number of shareholders has no effect on margins.", 3: "The audit date does not change how margins are earned or calculated." },
      why: "Gross margin depends on what is sold and which costs are put in cost of sales; both can differ from the industry without any difference in efficiency.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-12", o: "c3a", type: "mc", marks: 2, diff: 1,
      stem: "Ratio analysis is limited because the figures it uses are ________, while users are interested in the future. Which word correctly completes this sentence?",
      options: ["audited", "estimated", "historical", "provisional"],
      answer: 2,
      wrong: { 0: "Being audited makes figures more reliable; it is not why they are a weak guide to the future.", 1: "Some figures are estimates, but the contrast with the future is that they are past figures.", 3: "Published statements are final, not provisional; the problem is that they describe the past." },
      why: "Ratios are calculated from historical financial statements; past performance and position may not continue.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-13", o: "c3a", type: "match", marks: 2, diff: 3,
      stem: "An analyst notices each of the following. Is it a sign that the ratios of the two companies being compared may not be like for like?",
      rows: [
        "One company carries its property at fair value, the other at cost",
        "Both companies prepare their statements under IFRS",
        "One company publishes gearing as debt to equity, the other as debt to debt plus equity",
        "Both companies have a 31 March year end"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "Valuation policy changes capital employed and depreciation, and a ratio worked out on two different formulas cannot be compared as it stands. Common standards and a common year end help comparability.",
      rev: ['solve', 'fact']
    },
    // c3b: changes in and differences between accounting policies
    {
      id: "c3b-01", o: "c3b", type: "mc", marks: 2, diff: 1,
      stem: "When a company changes an accounting policy, how does IAS 8 keep its figures comparable from year to year?",
      options: [
        "It applies the new policy only to future transactions",
        "It restates the comparative figures as if the new policy had always applied",
        "It shows the effect of the change as a separate line in profit or loss",
        "It keeps the old figures and explains the change in a note only"
      ],
      answer: 1,
      wrong: { 0: "Applying it only to the future is how a change of estimate is treated, not a change of policy.", 2: "The effect is not a profit or loss item for the year; earlier figures are restated.", 3: "A note alone would leave the years on different bases." },
      why: "A change of policy is applied retrospectively: opening equity and comparatives are restated, so the current and prior year are on the same basis.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-02", o: "c3b", type: "num", marks: 2, diff: 2,
      stem: "Kenfig Co carries its property at cost. It has no investing income; its profit before financing and income taxes is $3.3m and its capital employed $15.0m. Under the revaluation model, its capital employed would be $3.8m higher (the surplus net of the extra depreciation) and its depreciation $0.2m higher. What would its return on capital employed be under the revaluation model? Give your answer as a percentage to one decimal place.",
      answer: { value: 16.5, dp: 1, unit: "%" },
      steps: [
        "Profit before financing and income taxes = $3.3m - $0.2m = $3.1m.",
        "Capital employed = $15.0m + $3.8m = $18.8m.",
        "ROCE = $3.1m / $18.8m x 100 = 16.49%, or 16.5% to one decimal place."
      ],
      why: "Revaluing raises capital employed and depreciation together, so ROCE falls from 22.0% at cost to 16.5% without any change in the business.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-03", o: "c3b", type: "match", marks: 2, diff: 2,
      stem: "Morfa Co revalues its properties upwards for the first time at the start of the year. Compared with staying on the cost model, is each item higher or lower for the year?",
      rows: [
        "Return on capital employed",
        "Gearing (debt to equity)",
        "Total equity",
        "Operating profit margin"
      ],
      cols: ["Higher", "Lower"],
      answer: [1, 1, 0, 1],
      why: "The surplus raises equity and capital employed, lowering gearing. Depreciation on the higher amount lowers operating profit, so margin and ROCE fall.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-04", o: "c3b", type: "mc", marks: 2, diff: 2,
      stem: "Glyn Co capitalises its development spending as an intangible asset; Taff Co, with similar projects, judges that IAS 38's criteria are not met and expenses all of its spending. What effect does this have when comparing them this year?",
      options: [
        "Taff's operating profit and net assets look higher than Glyn's",
        "Their profits are the same, as both follow IAS 38",
        "Glyn's operating profit and net assets look higher than Taff's",
        "Glyn's gearing looks higher, as it has more assets"
      ],
      answer: 2,
      wrong: { 0: "Expensing reduces Taff's profit and leaves no asset, so its figures look lower.", 1: "Following the same standard with different judgements gives different results.", 3: "Capitalising raises Glyn's equity, so its gearing looks lower, not higher." },
      why: "Capitalising moves cost from this year's profit into an asset amortised later, so Glyn shows more profit and net assets now for the same spending.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-05", o: "c3b", type: "num", marks: 2, diff: 3,
      stem: "Usk Co reports operating profit of $5,000,000. In the year it capitalised development costs of $1,200,000 and charged amortisation of $300,000 on earlier capitalised costs. A competitor expenses all such costs. What would Usk's operating profit be if all development costs were expensed, so it can be compared with the competitor? Give your answer in $'000 to the nearest $'000.",
      answer: { value: 4100, dp: 0, unit: "$'000" },
      steps: [
        "Deduct the development costs capitalised in the year: $5,000,000 - $1,200,000 = $3,800,000.",
        "Add back the amortisation, which would not arise if costs were expensed: $3,800,000 + $300,000 = $4,100,000.",
        "In $'000: 4,100."
      ],
      why: "To put Usk on the competitor's basis, the year's capitalised spending becomes an expense and the amortisation of earlier capitalised costs is removed.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-06", o: "c3b", type: "mc", marks: 2, diff: 2,
      stem: "In a period of rising purchase prices, Mold Co values inventory on a first in, first out (FIFO) basis and Flint Co on a weighted average cost basis. Otherwise the two are identical. Which statement is correct?",
      options: [
        "Flint shows higher closing inventory and higher profit",
        "Mold shows higher closing inventory and higher profit",
        "Mold shows higher closing inventory but lower profit",
        "Both show the same profit, as the same goods were bought"
      ],
      answer: 1,
      wrong: { 0: "Weighted average mixes in older, cheaper costs, so Flint's closing inventory is lower.", 2: "Higher closing inventory means a lower cost of sales, so profit is higher, not lower.", 3: "The cost formula changes how cost is split between sales and closing stock, so profit differs." },
      why: "Under FIFO the latest, dearest purchases remain in closing inventory, so cost of sales is lower and profit higher than under weighted average.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-07", o: "c3b", type: "mc", marks: 2, diff: 3,
      stem: "A company with no opening inventory buys 100 units at $10 each, then 100 units at $14 each, and sells 120 units in the period. By how much is its closing inventory higher under FIFO than under the periodic weighted average cost method?",
      options: ["$1,120", "$960", "$320", "$160"],
      answer: 3,
      wrong: { 0: "This is the FIFO closing inventory itself (80 x $14), not the difference.", 1: "This is the weighted average closing inventory (80 x $12), not the difference.", 2: "This multiplies the 80 units by the $4 rise in price, but the average cost is only $2 below the latest price." },
      why: "FIFO: 80 units at $14 = $1,120. Weighted average cost = $2,400 / 200 = $12; 80 x $12 = $960. Difference = $160.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-08", o: "c3b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: A change of accounting policy is applied retrospectively, with the comparative figures restated. 2: A change in the estimated useful life of plant is applied retrospectively, with the comparative figures restated. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 1 is true and statement 2 false: estimates are changed prospectively.", 2: "Statement 2 is false: a change of estimate affects only the current and future periods.", 3: "Statement 1 is true: IAS 8 requires retrospective application of a new policy." },
      why: "IAS 8 restates comparatives for a change of policy, but a change of estimate is applied from now on, which breaks the trend for a user comparing years.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-09", o: "c3b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following differences between two companies make their profit margins hard to compare directly?",
      options: [
        "One uses the revaluation model for property, the other the cost model",
        "One presents its statements in a different currency's style of report",
        "One depreciates identical machines over 5 years, the other over 10",
        "One has more shareholders than the other",
        "One is audited by a larger firm than the other"
      ],
      answer: [0, 2],
      wrong: { 1: "The layout of a report does not change profit; the policies behind it do.", 3: "The number of shareholders does not affect profit margins.", 4: "The size of the audit firm does not change the figures." },
      why: "The revaluation model and shorter useful lives both raise depreciation, so margins differ even if the businesses perform the same.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-10", o: "c3b", type: "mc", marks: 2, diff: 2,
      stem: "Rhondda Co depreciates its delivery vans over 4 years; Cynon Co depreciates identical vans over 8 years. Both bought their vans at the same time for the same price. Which statement is correct for the first year?",
      options: [
        "Cynon shows higher profit and higher net assets",
        "Rhondda shows higher profit and higher net assets",
        "Both show the same profit, as their vans are identical",
        "Cynon shows higher profit but lower net assets"
      ],
      answer: 0,
      wrong: { 1: "A shorter life means a higher depreciation charge, so Rhondda's profit and net assets are lower.", 2: "The useful life is an estimate, and different estimates give different charges.", 3: "Lower depreciation leaves a higher carrying amount, so Cynon's net assets are higher too." },
      why: "Over 8 years, Cynon's annual depreciation is half of Rhondda's, so its profit and carrying amounts are higher: the estimate, not performance, makes the difference.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-11", o: "c3b", type: "mc", marks: 2, diff: 2,
      stem: "Why does IAS 8 require a company to disclose the nature of a change in accounting policy and its effect on each line item?",
      options: [
        "So that the auditors can approve the change",
        "So users can tell the policy's effect from real changes in performance",
        "So that the company can avoid having to restate its comparatives",
        "So that the tax for every earlier year affected can be worked out again"
      ],
      answer: 1,
      wrong: { 0: "The disclosure is for users of the statements, not for the auditors' approval.", 2: "Disclosure is in addition to restating the comparatives, not instead of it.", 3: "Tax rules are separate from IAS 8 disclosure." },
      why: "Disclosing the nature and effect of the change lets users separate the effect of the new policy from real changes in performance.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-12", o: "c3b", type: "num", marks: 2, diff: 2,
      stem: "Ogmore Co has debt of $7,200,000 and equity of $12,000,000, all on the cost model. If it revalued its property upwards by $4,000,000, what would its gearing (debt divided by equity) be? Give your answer as a percentage to the nearest whole number.",
      answer: { value: 45, dp: 0, unit: "%" },
      steps: [
        "Equity after revaluation = $12,000,000 + $4,000,000 = $16,000,000.",
        "Gearing = $7,200,000 / $16,000,000 x 100 = 45%."
      ],
      why: "The revaluation surplus raises equity while debt is unchanged, so gearing falls from 60% to 45% with no change in borrowing.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-13", o: "c3b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following would NOT make it harder to compare two companies' financial statements?",
      options: [
        "One capitalises development costs and the other expenses them",
        "One uses FIFO for inventory and the other weighted average cost",
        "One carries property at fair value and the other at cost",
        "Both apply the same accounting policies and similar estimates"
      ],
      answer: 3,
      wrong: { 0: "Capitalising and expensing give different profits and assets.", 1: "Different cost formulas give different inventory and profit when prices change.", 2: "Fair value and cost give different capital employed and depreciation." },
      why: "Comparisons are hardest when policies or estimates differ; the same policies and similar estimates make the figures more comparable.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-14", o: "c3b", type: "mc", marks: 2, diff: 3,
      stem: "An analyst wants to compare Barry Co, which revalues its property, with Penarth Co, which uses the cost model. What is the most appropriate adjustment to Barry's figures?",
      options: [
        "Add a revaluation surplus to Penarth's equity, using Barry's valuer",
        "Compare the ratios as they are, as both follow IFRS",
        "Deduct Barry's revaluation surplus from its equity and capital employed",
        "Remove the surplus and its extra depreciation, then recalculate"
      ],
      answer: 3,
      wrong: { 0: "The analyst has no fair values for Penarth's property; adjusting Barry to cost uses figures in its own notes.", 1: "Both follow IFRS, but different allowed policies make the ratios differ.", 2: "This is only half the adjustment: the extra depreciation also lowers Barry's profit." },
      why: "Restating Barry to cost needs both effects reversed: the surplus out of capital employed and the extra depreciation added back to profit.",
      rev: ['solve', 'fact']
    },
    // c3c: what the statement of cash flows shows beside the statement of profit or loss
    {
      id: "c3c-01", o: "c3c", type: "mc", marks: 2, diff: 1,
      stem: "Why can a company report a profit for the year and yet have less cash at the end of it?",
      options: [
        "Profit is measured on the accruals basis, not when cash moves",
        "Profit includes all cash raised from new shares",
        "Cash flows include the depreciation charge",
        "Profit is calculated after deducting the dividends paid in the year"
      ],
      answer: 0,
      wrong: { 1: "Share issues raise cash but are not income, so they are not in profit.", 2: "Depreciation is a non-cash expense: it is in profit, not in cash flows.", 3: "Dividends are a distribution of profit, not an expense in arriving at it." },
      why: "Profit counts income when earned and expenses when incurred. Credit sales, inventory build-up and asset purchases can use cash that profit does not show.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3c-02", o: "c3c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following does the statement of cash flows show that the statement of profit or loss does not?",
      options: [
        "How the purchase of new non-current assets was paid for",
        "The gross profit margin on sales",
        "Whether operations generated enough cash to pay the dividend",
        "The depreciation charge for the year as an expense",
        "The earnings per share for the year"
      ],
      answer: [0, 2],
      wrong: { 1: "The gross margin is calculated from the statement of profit or loss.", 3: "Depreciation is an expense in profit or loss; it is only added back in the cash flow.", 4: "Earnings per share is based on profit." },
      why: "The statement of cash flows sets investing outflows beside the financing and operating cash that paid for them, and shows operating cash beside dividends paid.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3c-03", o: "c3c", type: "mc", marks: 2, diff: 2,
      stem: "For three years, Brecon Co has reported rising operating profits but cash generated from operations well below operating profit, with receivables growing faster than revenue. What does this most suggest?",
      options: [
        "Its depreciation charges are too low",
        "Its profit is of good quality, as it is rising",
        "Its profit is not turning into cash, and credit control may be weak",
        "Its investing activities are too large for its size"
      ],
      answer: 2,
      wrong: { 0: "Depreciation is added back in the cash flow; its size does not explain the gap.", 1: "Rising profit that does not become cash is a sign of poor quality profit.", 3: "Investing cash flows are separate from cash generated from operations." },
      why: "Receivables growing faster than revenue keep profit in unpaid debts. Comparing operating cash with profit reveals this quality-of-profit problem.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3c-04", o: "c3c", type: "num", marks: 2, diff: 1,
      stem: "Tenby Co's operating profit for the year was $4,500,000 and its cash generated from operations was $3,150,000. What is its cash generated from operations as a percentage of operating profit? Give your answer to the nearest whole number.",
      answer: { value: 70, dp: 0, unit: "%" },
      steps: [
        "Cash generated from operations / operating profit x 100.",
        "= $3,150,000 / $4,500,000 x 100 = 70%."
      ],
      why: "The ratio shows how much of operating profit came in as cash; 70% means $1.35m of profit is tied up, often in working capital.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3c-05", o: "c3c", type: "mc", marks: 2, diff: 2,
      stem: "Narberth Co doubled its revenue this year and reported a record profit, but its net cash from operating activities was negative and its overdraft is near its limit. What is the most likely explanation?",
      options: [
        "It has been making losses that profit hides",
        "Its growth has tied up cash in inventory and receivables",
        "It has repaid its long-term loans early",
        "Its depreciation charge has risen with the growth"
      ],
      answer: 1,
      wrong: { 0: "The company is profitable; the problem is cash, not losses.", 2: "Loan repayments are financing, not operating, cash flows.", 3: "Depreciation moves no cash, so it cannot make operating cash negative." },
      why: "Fast growth needs more inventory and gives more receivables before cash comes in: the signs of overtrading, which profit alone does not show.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3c-06", o: "c3c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the statement of cash flows and the statement of profit or loss true or false?",
      rows: [
        "The statement of cash flows is less affected by accounting estimates than profit is.",
        "A large gain on selling a factory raises both profit and net cash from operating activities.",
        "Cash flows can be flattered by delaying payments to suppliers until after the year end.",
        "The statement of cash flows shows the profit margin on sales."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Cash involves little judgement but timing can be managed. A disposal gain is deducted from operating cash; the proceeds are investing. Margins come from profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3c-07", o: "c3c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following can the statement of profit or loss show that the statement of cash flows cannot?",
      options: [
        "The cash paid to buy new equipment in the year",
        "The cash received from issuing new shares in the year",
        "The dividends paid in cash to the shareholders in the year",
        "Performance matched to the period in which it was earned"
      ],
      answer: 3,
      wrong: { 0: "Cash paid for equipment is an investing cash flow.", 1: "Cash from a share issue is a financing cash flow.", 2: "Dividends paid are a cash flow, usually in financing." },
      why: "The accruals basis matches income and costs to the period in which they arise, showing performance and margins, which cash flows cannot.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3c-08", o: "c3c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: A company can show a large increase in cash in a year by selling non-current assets, even while losing money. 2: Operating profit can be raised by changing estimates such as useful lives, without any change in cash. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also true: estimates change profit but not cash.", 1: "Statement 1 is also true: disposal proceeds are a cash inflow whatever the profit.", 3: "Both statements are true." },
      why: "Each statement can mislead alone: cash can be raised by selling assets, and profit can be raised by estimates. Reading them together guards against both.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3c-09", o: "c3c", type: "mc", marks: 2, diff: 2,
      stem: "Cardiff Co's cash rose by $2m in the year. Its statement of cash flows shows net cash used in operating activities of $1m, net cash used in investing activities of $0.5m and net cash from financing activities of $3.5m. What should a lender conclude?",
      options: [
        "The business is generating strong cash from its trading",
        "The cash rise came from new finance, while operations used cash",
        "The cash rise came from selling non-current assets",
        "The company is reducing its borrowing"
      ],
      answer: 1,
      wrong: { 0: "Operating activities used $1m of cash; trading did not generate it.", 2: "Investing was a net outflow, so assets were not sold on balance.", 3: "Financing was a $3.5m inflow, so borrowing or equity rose." },
      why: "-$1m - $0.5m + $3.5m = +$2m: all of the rise and more came from financing. A business that cannot fund itself from operations is a higher lending risk.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3c-10", o: "c3c", type: "mc", marks: 2, diff: 2,
      stem: "Tywyn Co's profit for the year includes a $1.2m gain on selling a warehouse for $3.0m. How is the sale shown in its statement of cash flows, prepared by the indirect method?",
      options: [
        "The gain is added to operating cash; the $3.0m is not shown",
        "The gain is a financing inflow; the $3.0m is an investing inflow",
        "Only the $1.2m gain is shown, as an investing inflow",
        "The gain is deducted from operating cash; the $3.0m is an investing inflow"
      ],
      answer: 3,
      wrong: { 0: "The gain is not operating cash, so it is deducted, and the proceeds must be shown.", 1: "A gain on disposal is not a financing item; it is reversed out of profit.", 2: "The cash received is the whole $3.0m, shown in investing; the gain is not cash." },
      why: "The gain raised profit without operating cash, so it is deducted under the indirect method; the full proceeds are an investing inflow. Profit and cash tell different stories about the sale.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3c-11", o: "c3c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are limitations of relying on one year's statement of cash flows?",
      options: [
        "Cash flows can be timed around the year end",
        "It is distorted by the choice of depreciation method",
        "A cash surplus may come from cutting investment needed for the future",
        "It does not show dividends paid",
        "It ignores cash raised from loans"
      ],
      answer: [0, 2],
      wrong: { 1: "Depreciation moves no cash, so the method does not affect cash flows.", 3: "Dividends paid are shown, usually in financing activities.", 4: "Loans raised are shown as financing inflows." },
      why: "One year's cash can be flattered by timing, and a strong cash year may only reflect deferred investment that will have to be made later.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3c-12", o: "c3c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT an advantage of the statement of cash flows over the statement of profit or loss?",
      options: [
        "It is less open to manipulation by accounting estimates",
        "It shows how the business has financed its activities",
        "It is easier to compare between companies with different policies",
        "It shows the profit earned on each sale"
      ],
      answer: 3,
      wrong: { 0: "Cash involves fewer estimates: an advantage.", 1: "Financing cash flows show where funds came from: an advantage.", 2: "Cash flows do not depend on accounting policy choices: an advantage." },
      why: "Profit on sales, and margins, come from the statement of profit or loss. The statement of cash flows shows cash, not profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3c-13", o: "c3c", type: "num", marks: 2, diff: 2,
      stem: "Bridgend Co's operating profit was $2,000,000, after depreciation of $600,000. In the year receivables rose by $900,000, inventory rose by $500,000 and trade payables rose by $200,000. What was its cash generated from operations? Give your answer in $'000 to the nearest $'000.",
      answer: { value: 1400, dp: 0, unit: "$'000" },
      steps: [
        "Start from operating profit (the indirect method under IAS 7 as amended by IFRS 18): 2,000.",
        "Add back depreciation: 2,000 + 600 = 2,600.",
        "Deduct the rise in receivables (900) and inventory (500): 2,600 - 900 - 500 = 1,200.",
        "Add the rise in payables: 1,200 + 200 = 1,400."
      ],
      why: "Profit of $2.0m produced only $1.4m of cash because $1.4m went into receivables and inventory, partly offset by more credit taken from suppliers.",
      rev: ['solve', 'fact']
    },
    // c3d: earnings per share as a measure
    {
      id: "c3d-01", o: "c3d", type: "mc", marks: 2, diff: 1,
      stem: "Why can the trend in earnings per share be more useful to a shareholder than the trend in total profit?",
      options: [
        "EPS is based on cash, not profit",
        "EPS allows for new shares, so it shows growth in each share's earnings",
        "EPS leaves out tax, so it is not affected by tax rates",
        "EPS includes the profit attributable to the non-controlling interest too"
      ],
      answer: 1,
      wrong: { 0: "EPS is based on profit, not cash.", 2: "EPS uses profit after tax.", 3: "EPS uses profit attributable to the parent's ordinary shareholders only." },
      why: "Profit can grow just because more capital has been raised. Dividing by the weighted average number of shares shows whether each share's earnings have grown.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3d-02", o: "c3d", type: "num", marks: 2, diff: 2,
      stem: "Cardigan Co's profit for ordinary shareholders rose from $3.0m in Year 1 to $4.2m in Year 2. It had 10m shares in issue throughout Year 1 and issued 5m more at full market price on the first day of Year 2. What is its earnings per share for Year 2? Give your answer in cents to one decimal place.",
      answer: { value: 28, dp: 1, unit: "cents" },
      steps: [
        "Shares in issue throughout Year 2 = 10m + 5m = 15m.",
        "EPS = $4.2m / 15m = $0.28 = 28.0 cents."
      ],
      why: "EPS fell from 30.0c to 28.0c although profit rose by 40%: the new shares grew faster than the profit they helped earn.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3d-03", o: "c3d", type: "mc", marks: 2, diff: 2,
      stem: "A company's EPS was 30.0c last year and 28.0c this year, while its profit rose by 40% after a share issue. How should its EPS trend be described?",
      options: [
        "EPS rose by 40%",
        "EPS rose by 6.7%",
        "EPS fell by 2.0%",
        "EPS fell by 6.7%"
      ],
      answer: 3,
      wrong: { 0: "This is the growth in total profit, not in earnings per share.", 1: "EPS went down, from 30.0c to 28.0c, not up.", 2: "This is the fall in cents (2.0c), not as a percentage of last year's EPS." },
      why: "Change = (28.0 - 30.0) / 30.0 = -6.7%. Shareholders' earnings per share fell despite the profit rise.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3d-04", o: "c3d", type: "mc", marks: 2, diff: 1,
      stem: "What does a high price/earnings (P/E) ratio usually indicate?",
      options: [
        "The market expects the company's earnings to grow",
        "The company pays out most of its profit as dividends",
        "The company's earnings per share is unusually high",
        "The company has a large amount of debt"
      ],
      answer: 0,
      wrong: { 1: "Dividend payout is measured by dividend cover, not the P/E ratio.", 2: "A high EPS for a given price gives a low P/E, not a high one.", 3: "The P/E ratio does not measure debt." },
      why: "P/E = share price / EPS. Investors pay many times current earnings when they expect those earnings to grow, or see the company as low risk.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3d-05", o: "c3d", type: "num", marks: 2, diff: 1,
      stem: "Lampeter Co's earnings per share is 28.0 cents and its share price is $4.20. What is its price/earnings ratio? Give your answer to one decimal place.",
      answer: { value: 15, dp: 1, unit: "times" },
      steps: [
        "P/E ratio = share price / earnings per share.",
        "= 420c / 28.0c = 15.0."
      ],
      why: "The market price is 15 times the latest earnings per share; investors compare this with similar companies to judge expectations.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3d-06", o: "c3d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are limitations of earnings per share as a measure of performance?",
      options: [
        "It cannot be compared between companies, as their numbers of shares differ for historical reasons",
        "It ignores the number of shares in issue",
        "It is based on profit, so it is affected by accounting policies and estimates",
        "It cannot be calculated for a company that has issued shares in the year",
        "It is not disclosed by listed companies"
      ],
      answer: [0, 2],
      wrong: { 1: "EPS is profit divided by the number of shares, so it takes shares into account.", 3: "A weighted average number of shares is used when shares are issued in the year.", 4: "Listed companies must present EPS under IAS 33." },
      why: "The level of EPS depends on each company's share history, so levels are not comparable; and every policy or estimate in profit flows into EPS.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3d-07", o: "c3d", type: "mc", marks: 2, diff: 2,
      stem: "Why might an investor pay attention to a company's diluted EPS as well as its basic EPS?",
      options: [
        "Diluted EPS shows the EPS the company earned last year",
        "Diluted EPS shows the cash paid to shareholders for each share",
        "Diluted EPS warns how EPS could fall if options or convertibles become shares",
        "Diluted EPS is always higher than basic EPS"
      ],
      answer: 2,
      wrong: { 0: "Last year's EPS is the comparative figure, not diluted EPS.", 1: "Cash paid per share is the dividend per share.", 3: "Dilution can only lower EPS or leave it unchanged." },
      why: "Diluted EPS shows the effect of shares that may be issued in future under options or convertible debt, so investors can see the risk of their share of earnings falling.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3d-08", o: "c3d", type: "mc", marks: 2, diff: 2,
      stem: "Why is last year's EPS restated when a company makes a bonus issue this year?",
      options: [
        "Because the bonus issue raised cash that earned profit last year",
        "So that this year's and last year's EPS are on the same number of shares",
        "Because profit for last year changes after a bonus issue",
        "So that the bonus issue can be shown as a dividend"
      ],
      answer: 1,
      wrong: { 0: "A bonus issue raises no cash.", 2: "Last year's profit does not change; only the share number used is adjusted.", 3: "A bonus issue is not a dividend; it moves amounts within equity." },
      why: "A bonus issue increases the number of shares with no new resources. Restating last year's EPS for it keeps the trend comparable.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3d-09", o: "c3d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about earnings per share true or false?",
      rows: [
        "EPS is based on profit attributable to the ordinary shareholders of the parent.",
        "A company with an EPS of 50c is performing better than one with an EPS of 20c.",
        "A share buyback can raise EPS without any rise in profit.",
        "EPS shows the cash available to pay dividends."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "EPS uses profit for the parent's ordinary shareholders. Levels between companies depend on share numbers. Fewer shares raise EPS on the same profit. EPS is profit-based, not cash.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3d-10", o: "c3d", type: "mc", marks: 2, diff: 2,
      stem: "Aberaeron Co's profit was the same as last year, but it bought back and cancelled 20% of its shares at the start of the year. What happened to its EPS, and what does this show?",
      options: [
        "EPS fell, showing weaker performance",
        "EPS was unchanged, as profit did not change",
        "EPS rose, showing improved trading",
        "EPS rose, without any improvement in trading"
      ],
      answer: 3,
      wrong: { 0: "The same profit spread over fewer shares gives a higher EPS.", 1: "EPS depends on the number of shares as well as profit.", 2: "Profit was flat, so trading did not improve; only the share number fell." },
      why: "Same profit / 80% of the shares = EPS up by a quarter. A rising EPS can come from fewer shares, not better performance.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3d-11", o: "c3d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: The trend in a company's EPS is more useful than comparing its EPS with another company's. 2: EPS takes account of the risk that a company's earnings will fall. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: EPS measures earnings, not their risk.", 2: "Statement 2 is false: two companies can have the same EPS with very different risk.", 3: "Statement 1 is true: share numbers make EPS levels hard to compare between companies." },
      why: "EPS levels depend on each company's number of shares, so trends are more meaningful. EPS says nothing about how risky or certain the earnings are.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3d-12", o: "c3d", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a reason why investors and analysts watch earnings per share?",
      options: [
        "It shows the profit earned for each share they own",
        "It is used to work out the price/earnings ratio",
        "Its trend allows for new shares issued",
        "It shows the cash each share will receive"
      ],
      answer: 3,
      wrong: { 0: "Linking profit to each share is EPS's main purpose.", 1: "P/E is share price divided by EPS.", 2: "Using the weighted average number of shares lets the trend allow for issues." },
      why: "EPS is profit, not cash, and not all profit is paid out: the cash each share receives is the dividend per share.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3d-13", o: "c3d", type: "mc", marks: 2, diff: 2,
      stem: "Which profit figure is used as the numerator of basic earnings per share for a group?",
      options: [
        "Operating profit for the group",
        "Profit for the year attributable to the parent's ordinary shareholders",
        "Profit for the year attributable to the group's non-controlling interest",
        "Total comprehensive income for the year"
      ],
      answer: 1,
      wrong: { 0: "EPS uses profit after financing costs and tax, not operating profit.", 2: "The non-controlling interest's share is not earned for the parent's shareholders.", 3: "EPS is based on profit, not other comprehensive income." },
      why: "Basic EPS divides profit attributable to ordinary equity holders of the parent (after any preference dividends) by the weighted average number of ordinary shares.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3d-14", o: "c3d", type: "mc", marks: 2, diff: 3,
      stem: "Cilgerran Co reported EPS of 40c last year. This year it made a bonus issue of 1 new share for every 4 held. What is last year's EPS as restated in this year's financial statements?",
      options: ["40c", "50c", "30c", "32c"],
      answer: 3,
      wrong: { 0: "This is last year's EPS unrestated, which is not comparable with this year's.", 1: "This multiplies by 5/4 instead of 4/5: more shares mean a lower EPS.", 2: "This uses 3/4, treating the issue as 1 for every 3 held." },
      why: "A 1 for 4 bonus issue turns 4 shares into 5, so last year's EPS is restated as 40c x 4/5 = 32c.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-15", o: "c3b", type: "num", marks: 2, diff: 3,
      stem: "Ashby Co and Brindle Co run similar delivery businesses and each bought a fleet of vans for $12.0m at the start of the year ended 31 December 20X7. Ashby depreciates its fleet straight line over four years and Brindle over six, with no residual value. Ashby has no investing income; its profit before financing and income taxes is $3.0m and its capital employed at 31 December 20X7 is $25.0m. What would Ashby's return on capital employed be if it used Brindle's six-year life? Give your answer as a percentage to one decimal place.",
      answer: { value: 15.4, dp: 1, unit: "%" },
      steps: [
        "Depreciation: four years $12.0m / 4 = $3.0m; six years $12.0m / 6 = $2.0m; $1.0m less.",
        "Profit before financing and income taxes = $3.0m + $1.0m = $4.0m.",
        "The fleet's carrying amount, and so capital employed, is also $1.0m higher: $25.0m + $1.0m = $26.0m.",
        "ROCE = $4.0m / $26.0m x 100 = 15.38%, or 15.4% to one decimal place (against 12.0% as reported)."
      ],
      why: "A longer useful life lowers depreciation, raising both profit and the carrying amount of the assets. Comparing the two companies needs both put on the same policy first.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3c-14", o: "c3c", type: "mc", marks: 2, diff: 2,
      stem: "Merrow Co's operating profit rose by 25% to $5.0m in the year ended 30 June 20X7, and its directors call it a record year. Its depreciation was $1.0m. During the year its trade receivables rose by $2.4m and its inventory by $1.6m, while its trade payables did not change. There were no other non-cash items. What was Merrow's cash generated from operations for the year?",
      options: ["$2.0m", "$6.0m", "$10.0m", "Nil"],
      answer: 0,
      wrong: { 1: "This adds back depreciation but ignores the $4.0m of cash tied up in receivables and inventory.", 2: "This adds the rises in receivables and inventory instead of deducting them.", 3: "This deducts depreciation instead of adding it back: depreciation reduced profit but used no cash." },
      why: "Cash generated from operations = $5.0m + $1.0m depreciation - $2.4m - $1.6m = $2.0m: only 40% of the profit became cash, a warning the profit figure alone does not give.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-c3-01", area: "c", o: ["c3a", "c3b", "c3c", "c3d"],
      scenario: "An investor is comparing two similar engineering companies for the year ended 31 December 20X8. Brayford Co revalued its properties at the start of the year: its capital employed includes a revaluation surplus of $6,000,000, and its depreciation is $300,000 higher than it would be at cost. Cranwell Co uses the cost model. Under the cost model, Brayford's capital employed would be $5,700,000 lower (the surplus less the extra depreciation already charged) and its operating profit $300,000 higher. Cranwell's profit for ordinary shareholders rose from $2,000,000 in 20X7 to $2,400,000 in 20X8; it had 10,000,000 shares throughout 20X7 and issued 2,000,000 more at full market price on 1 January 20X8.",
      table: {
        caption: "Extracts for the year ended 31 December 20X8 ($'000)",
        head: ["Item", "Brayford Co", "Cranwell Co"],
        rows: [
          ["Revenue", "24,000", "22,000"],
          ["Operating profit", "3,700", "3,520"],
          ["Capital employed (equity plus long-term debt)", "30,000", "22,000"],
          ["Long-term debt", "9,000", "8,800"],
          ["Equity", "21,000", "13,200"],
          ["Cash generated from operations", "2,100", "3,700"]
        ]
      },
      items: [
        {
          id: "mtq-c3-01-1", type: "num", marks: 2, diff: 2,
          stem: "What would Brayford's return on capital employed be under the cost model? Neither company has investing income, so operating profit is the profit before financing and income taxes. Give your answer as a percentage to one decimal place.",
          answer: { value: 16.5, dp: 1, unit: "%" },
          steps: [
            "Operating profit at cost = 3,700 + 300 = 4,000.",
            "Capital employed at cost = 30,000 - 5,700 = 24,300.",
            "ROCE = 4,000 / 24,300 x 100 = 16.46%, or 16.5% to one decimal place."
          ],
          why: "Reported ROCE is 3,700 / 30,000 = 12.3%; on Cranwell's cost basis it is 16.5%, close to Cranwell's 3,520 / 22,000 = 16.0%. The policy, not performance, made most of the gap.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c3-01-2", type: "mc", marks: 2, diff: 3,
          stem: "What would Brayford's gearing (long-term debt divided by equity) be under the cost model?",
          options: ["42.9%", "58.8%", "37.0%", "60.0%"],
          answer: 1,
          wrong: { 0: "This is the reported gearing, with the revaluation still in equity.", 2: "This divides debt by capital employed at cost (24,300), a different definition from the one asked.", 3: "This removes the whole $6,000,000 surplus, but the extra depreciation has already reduced equity by $300,000." },
          why: "Equity at cost = 21,000 - 5,700 = 15,300. Gearing = 9,000 / 15,300 = 58.8%: the revaluation made Brayford look much less geared than it is on Cranwell's basis.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c3-01-3", type: "num", marks: 2, diff: 2,
          stem: "What is Cranwell's basic earnings per share for 20X8? Give your answer in cents to one decimal place.",
          answer: { value: 20, dp: 1, unit: "cents" },
          steps: [
            "Shares in issue throughout 20X8 = 10,000,000 + 2,000,000 = 12,000,000.",
            "EPS = $2,400,000 / 12,000,000 = $0.20 = 20.0 cents."
          ],
          why: "20X7 EPS was $2,000,000 / 10,000,000 = 20.0c. Profit rose by 20% but so did the shares, so each share earned the same.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c3-01-4", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO of the following conclusions can the investor fairly draw from the information?",
          options: [
            "Brayford turns much less of its operating profit into cash than Cranwell does",
            "Brayford is clearly the less efficient company, as its reported ROCE is lower",
            "Cranwell's 20% rise in profit gave its shareholders no growth in earnings per share",
            "Brayford's revaluation raised its operating profit for the year",
            "The two companies' ratios can be compared as reported, since both follow IFRS"
          ],
          answer: [0, 2],
          wrong: { 1: "Brayford's revaluation raised its capital employed and its depreciation while Cranwell uses cost, so the reported ROCEs are not on the same basis and cannot show which is more efficient.", 3: "The surplus went to equity, not profit; the $300,000 of extra depreciation lowered Brayford's operating profit.", 4: "IFRS allows both models, so the reported ratios are not like for like." },
          why: "Cash generated from operations is 2,100 / 3,700 = 57% of Brayford's operating profit against 3,700 / 3,520 = 105% for Cranwell. Cranwell's EPS stayed at 20.0c as shares rose with profit.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c3-01-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about the limits of this comparison correct?",
          rows: [
            "The investor still needs non-financial information, such as order books, to judge the two companies.",
            "Comparing the two companies' EPS levels shows which is the better investment.",
            "Brayford's revaluation surplus changed its cash flows for the year.",
            "Ratios from one year's figures may not show either company's long-term trend."
          ],
          cols: ["Yes", "No"],
          answer: [0, 1, 1, 0],
          why: "Ratios need non-financial context and more than one year. EPS levels depend on each company's share numbers, so they are not compared directly, and a revaluation moves no cash.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
