// ACCA FM part C3: Working capital needs and funding. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FM_DATA = window.ACCA_FM_DATA || {}).c3 = {
  lessons: {
    c3a: {
      cap: "How much to invest",
      tldr: "Investment = inventory + receivables - payables, each from its days; the cycle, terms of trade, policy and industry set it.",
      icon: "layers",
      points: [
        { h: "Working it out", t: "**Inventory = cost of sales x inventory days ÷ 365; receivables = credit sales x receivables days ÷ 365; payables = purchases (or cost of sales) x payables days ÷ 365.** Net investment = inventory + receivables - payables." },
        { h: "The cycle sets it", t: "The longer the **cash operating cycle**, the more working capital each $1 of sales needs. Growth in sales raises the investment in proportion unless the cycle shortens." },
        { h: "Terms of trade", t: "Credit terms are often set by the **industry**: if rivals give 60 days, a company must match them or lose customers. Suppliers' terms set how much they finance." },
        { h: "Policy", t: "An **aggressive** investment policy holds low inventory and receivables for the level of sales (higher return, more risk of stock-outs and lost sales); a **conservative** one holds more; a **moderate** one sits between." },
        { h: "Industry", t: "Industries differ: supermarkets need little or even negative working capital; builders and heavy engineers tie up large sums in work in progress; wholesalers in inventory and receivables." },
        { h: "Overtrading and growth", t: "Fast growth without new long-term finance strains working capital: inventory and receivables grow, the overdraft and payables are stretched, and liquidity ratios fall." },
        { h: "Cost of investment", t: "Every $1 tied up must be financed: **finance cost = investment x cost of finance**. Cutting the cycle frees cash and saves that cost." }
      ],
      visual: {
        kind: "compare", title: "Working capital investment policies",
        cols: ["Aggressive", "Moderate", "Conservative"],
        rows: [
          { h: "Current assets held", cells: ["Low for the sales level", "Industry norm", "High for the sales level"] },
          { h: "Return on capital", cells: ["Highest", "Middle", "Lowest"] },
          { h: "Risk", cells: ["Stock-outs, lost sales, cash shortages", "Middle", "Little shortage risk"] }
        ]
      },
      terms: [
        { t: "Aggressive investment policy", d: "Holding low levels of inventory, receivables and cash for the level of sales, for a higher return at more risk." },
        { t: "Conservative investment policy", d: "Holding high levels of current assets for the level of sales, for safety at the cost of a lower return." },
        { t: "Terms of trade", d: "The credit periods a business gives its customers and receives from its suppliers." }
      ],
      example: {
        scenario: "Corvessa Co expects revenue of $3,650,000 and cost of sales of $2,190,000 next year. It holds inventory for 40 days, gives customers 50 days and takes 35 days to pay suppliers, measured against cost of sales.",
        steps: [
          "Inventory = $2,190,000 x 40 ÷ 365 = $240,000.",
          "Receivables = $3,650,000 x 50 ÷ 365 = $500,000.",
          "Payables = $2,190,000 x 35 ÷ 365 = $210,000.",
          "Net investment in working capital = $240,000 + $500,000 - $210,000 = $530,000."
        ],
        answer: "Corvessa needs to finance $530,000 of working capital; if revenue grows, this grows with it."
      },
      traps: [
        { wrong: "Work receivables from cost of sales.", right: "Receivables are at selling price: use credit sales." },
        { wrong: "Add payables to the investment.", right: "Payables are finance from suppliers and are deducted." },
        { wrong: "Working capital needs stay the same as sales grow.", right: "With an unchanged cycle, they grow in proportion to sales." }
      ],
      check: {
        q: "Credit sales are $730,000 a year and customers take 30 days to pay. What are receivables?",
        options: ["$60,000", "$24,333", "$73,000"],
        answer: 0,
        why: "Receivables = $730,000 x 30 ÷ 365 = $60,000."
      }
    },
    c3b: {
      cap: "Funding policy",
      tldr: "Permanent assets need long-term funds; how much of the rest is funded short term makes a policy conservative, matching or aggressive.",
      icon: "scale",
      points: [
        { h: "Two kinds of current asset", t: "**Permanent current assets** are the core level always held; **fluctuating current assets** come and go with seasons and cycles. Non-current assets plus permanent current assets are the long-term need." },
        { h: "Short-term finance", t: "Overdrafts and short-term loans are usually **cheaper** (an upward-sloping yield curve) and flexible, but **riskier**: they can be withdrawn or not renewed, and their rates change." },
        { h: "Long-term finance", t: "Loans and equity cost **more** but are secure: no renewal risk and, for fixed-rate debt, no interest rate risk. Surplus long-term funds may sit idle in quiet periods." },
        { h: "Matching", t: "The **matching principle**: fund long-term assets (non-current and permanent current) with long-term finance and fluctuating current assets with short-term finance." },
        { h: "Conservative", t: "Long-term finance covers non-current assets, permanent current assets **and some fluctuating** ones. Safer, with spare cash at quiet times, but **less profitable**." },
        { h: "Aggressive", t: "Short-term finance covers fluctuating **and some permanent** current assets. Cheaper and more profitable, but exposed to the bank withdrawing facilities or rates rising." },
        { h: "What drives the choice", t: "Managers' **attitude to risk**, **past decisions** (existing loans and facilities), and **size**: small firms often cannot raise long-term funds and rely on overdrafts, so they end up aggressive." }
      ],
      visual: {
        kind: "compare", title: "Three funding policies",
        cols: ["Long-term funds cover", "Risk", "Return"],
        rows: [
          { h: "Conservative", cells: ["All permanent and some fluctuating needs", "Lowest", "Lowest"] },
          { h: "Matching", cells: ["Non-current and permanent current assets", "Middle", "Middle"] },
          { h: "Aggressive", cells: ["Less than the permanent need", "Highest", "Highest"] }
        ]
      },
      terms: [
        { t: "Permanent current assets", d: "The core level of inventory, receivables and cash that a business always holds." },
        { t: "Fluctuating current assets", d: "Current assets above the permanent level that rise and fall with seasonal or cyclical trade." },
        { t: "Matching principle", d: "Funding long-term needs with long-term finance and temporary needs with short-term finance." },
        { t: "Conservative funding policy", d: "Using long-term finance for non-current assets, permanent current assets and part of fluctuating current assets." },
        { t: "Aggressive funding policy", d: "Using short-term finance for fluctuating current assets and part of permanent current assets." }
      ],
      example: {
        scenario: "Amberlune Co has non-current assets of $3.0m and permanent current assets of $1.2m. Seasonal fluctuating current assets rise to $0.6m at the peak. It has long-term finance of $3.8m and uses an overdraft for the rest.",
        steps: [
          "Long-term need = $3.0m + $1.2m = $4.2m.",
          "Long-term finance is $3.8m, so $0.4m of permanent current assets is funded by the overdraft.",
          "At the low point the overdraft is $0.4m; at the peak $0.4m + $0.6m = $1.0m.",
          "Short-term finance funds all fluctuating and part of permanent current assets: an aggressive policy."
        ],
        answer: "Amberlune follows an aggressive policy: cheaper, but it needs the bank to keep a $1.0m facility in place."
      },
      traps: [
        { wrong: "A conservative policy is the most profitable.", right: "It is the safest; idle long-term funds and dearer finance make it the least profitable." },
        { wrong: "Permanent current assets can be funded short term without risk.", right: "They are a long-term need; funding them short term is aggressive and exposes the firm to withdrawal of facilities." },
        { wrong: "Short-term finance is always cheaper.", right: "Usually, with an upward-sloping yield curve; but its rate can rise and it may not be renewed." }
      ],
      check: {
        q: "Under the matching principle, how should permanent current assets be funded?",
        options: ["With an overdraft", "With long-term finance", "With trade credit only"],
        answer: 1,
        why: "Permanent current assets are always there, so they are a long-term need and are matched with long-term finance."
      }
    }
  },
  questions: [
    // c3a: the level of working capital investment
    {
      id: "c3a-01", o: "c3a", type: "num", marks: 2, diff: 2,
      stem: "Belvarra Co expects revenue of $5,110,000 and cost of sales of $3,285,000 next year. It holds inventory for 50 days, collects from customers in 40 days and pays suppliers in 30 days, with inventory and payables measured against cost of sales. What will its net investment in working capital be? Use a 365-day year and give your answer to the nearest $.",
      answer: { value: 740000, dp: 0, unit: "$" },
      steps: [
        "Inventory = $3,285,000 x 50 ÷ 365 = $450,000.",
        "Receivables = $5,110,000 x 40 ÷ 365 = $560,000.",
        "Payables = $3,285,000 x 30 ÷ 365 = $270,000.",
        "Net investment = $450,000 + $560,000 - $270,000 = $740,000."
      ],
      why: "Each balance is its annual flow times its days ÷ 365; payables are finance from suppliers, so they are deducted.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-02", o: "c3a", type: "mc", marks: 2, diff: 2,
      stem: "Tormelin Co plans revenue of $5,475,000 and cost of sales of $3,650,000. It expects inventory days of 60, receivables days of 45 and payables days of 30, with inventory and payables measured against cost of sales. Using a 365-day year, what is its planned net investment in working capital?",
      options: ["$1,125,000", "$975,000", "$1,575,000", "$1,275,000"],
      answer: 1,
      wrong: { 0: "This measures inventory and payables against revenue instead of cost of sales.", 2: "This adds payables instead of deducting them.", 3: "This leaves payables out." },
      why: "Inventory $3,650,000 x 60 ÷ 365 = $600,000; receivables $5,475,000 x 45 ÷ 365 = $675,000; payables $3,650,000 x 30 ÷ 365 = $300,000. Net = $975,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-03", o: "c3a", type: "num", marks: 2, diff: 1,
      stem: "Halvenor Co's net working capital is kept at 15% of revenue. Revenue is $6,000,000 this year and is expected to rise to $7,200,000 next year. How much extra working capital will it need to finance? Give your answer to the nearest $.",
      answer: { value: 180000, dp: 0, unit: "$" },
      steps: [
        "Working capital now = 15% x $6,000,000 = $900,000.",
        "Next year = 15% x $7,200,000 = $1,080,000.",
        "Extra = $1,080,000 - $900,000 = $180,000."
      ],
      why: "With an unchanged cycle, working capital grows in proportion to sales; growth must be financed.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-04", o: "c3a", type: "num", marks: 2, diff: 2,
      stem: "Querlani Co's cost of sales is $4,380,000 a year. It plans to cut inventory days from 75 to 60 without affecting sales. Its working capital is financed at 10% a year. How much finance cost will it save each year? Use a 365-day year and give your answer to the nearest $.",
      answer: { value: 18000, dp: 0, unit: "$" },
      steps: [
        "Fall in inventory = $4,380,000 x (75 - 60) ÷ 365 = $180,000.",
        "Saving = $180,000 x 10% = $18,000."
      ],
      why: "Fifteen fewer days of inventory at cost releases $180,000, and the saving is the cost of financing it.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-05", o: "c3a", type: "mc", marks: 2, diff: 1,
      stem: "A company that holds low levels of inventory, receivables and cash for its level of sales is following ________ working capital investment policy. Which word correctly completes this sentence?",
      options: ["an aggressive", "a conservative", "a moderate", "a matching"],
      answer: 0,
      wrong: { 1: "A conservative policy holds high current assets for safety.", 2: "A moderate policy holds about the industry norm.", 3: "Matching is a funding principle, not an investment level." },
      why: "An aggressive investment policy keeps current assets low, raising return on capital but risking stock-outs, lost sales and cash shortages.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-06", o: "c3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following would increase the amount a company must invest in working capital, all else equal?",
      options: [
        "Its industry moves to longer credit for customers",
        "Suppliers agree to give it longer credit",
        "It switches to just-in-time purchasing",
        "Its revenue grows with no change in its cycle",
        "It sells more of its goods for cash"
      ],
      answer: [0, 3],
      wrong: { 1: "Longer supplier credit cuts the net investment.", 2: "JIT cuts inventory and so the investment.", 4: "Cash sales reduce receivables." },
      why: "Longer customer credit lengthens the cycle; growth with an unchanged cycle raises every balance in proportion to sales.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-07", o: "c3a", type: "match", marks: 2, diff: 2,
      stem: "Match each business with the feature most likely to set its working capital needs.",
      rows: ["A food supermarket chain", "A shipbuilder", "A wholesaler selling to retailers on credit"],
      cols: ["Low or negative net working capital", "Large work in progress", "Large inventory and receivables"],
      answer: [0, 1, 2],
      why: "Supermarkets sell for cash and pay later; shipbuilders spend years on each vessel; wholesalers hold stock and give credit to retailers.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-08", o: "c3a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) A conservative working capital investment policy lowers the risk of stock-outs. (2) A conservative working capital investment policy raises return on capital employed. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: more current assets raise capital employed and lower the return.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: high inventory protects against running out." },
      why: "Holding more current assets buys safety (fewer stock-outs and cash shortages) at the cost of more capital tied up and so a lower return.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-09", o: "c3a", type: "mc", marks: 2, diff: 2,
      stem: "Jasmine, finance director of Ostrivo Co, wants to cut customer credit from 60 to 30 days to release cash. Every competitor in the industry gives 60 days. What is the main risk?",
      options: [
        "Customers may switch to competitors",
        "Its payables days will rise",
        "Its inventory days will fall",
        "Its bad debts will rise"
      ],
      answer: 0,
      wrong: { 1: "Customer terms do not change supplier terms.", 2: "Credit terms do not change how long stock is held; and lower inventory would not be a risk.", 3: "Tighter credit usually lowers bad debts." },
      why: "Terms of trade are often set by the industry; offering much less credit than rivals risks losing customers and sales.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-10", o: "c3a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following does NOT affect the level of a company's investment in working capital?",
      options: [
        "The length of its cash operating cycle",
        "The credit terms usual in its industry",
        "Its attitude to the risk of stock-outs",
        "Its depreciation method for machinery"
      ],
      answer: 3,
      wrong: { 0: "A longer cycle ties up more working capital.", 1: "Industry credit terms set receivables and payables.", 2: "Risk attitude sets how much buffer inventory and cash are held." },
      why: "Depreciation is an accounting allocation for non-current assets; it does not change inventory, receivables, payables or cash.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-11", o: "c3a", type: "num", marks: 2, diff: 1,
      stem: "Pellintor Co expects credit sales of $9,490,000 next year and aims for a receivables collection period of 40 days. What level of receivables should it budget for? Use a 365-day year and give your answer to the nearest $.",
      answer: { value: 1040000, dp: 0, unit: "$" },
      steps: [
        "Receivables = credit sales x days ÷ 365.",
        "= $9,490,000 x 40 ÷ 365 = $1,040,000."
      ],
      why: "Forty days of credit sales of $26,000 a day are outstanding at any time.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-12", o: "c3a", type: "mc", marks: 2, diff: 3,
      stem: "Maddox, a director of Venzaro Co, notes that revenue has risen 40% in a year with no new long-term finance. Inventory and receivables days have both lengthened, the overdraft has trebled and suppliers are paid later. What do these signs most suggest?",
      options: [
        "Over-capitalisation",
        "A conservative investment policy",
        "Overtrading",
        "A negative cash operating cycle"
      ],
      answer: 2,
      wrong: { 0: "Over-capitalisation means too much working capital and idle funds; here cash is short.", 1: "A conservative policy is a deliberate choice of high, well-funded current assets, not strain.", 3: "Longer inventory and receivables days lengthen the cycle." },
      why: "Fast growth funded by the overdraft and suppliers, with lengthening days and no new long-term capital, are the classic signs of overtrading.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-13", o: "c3a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about working capital investment true or false?",
      rows: [
        "With an unchanged cycle, working capital grows in proportion to sales.",
        "Longer credit from suppliers increases the net investment in working capital.",
        "An aggressive investment policy holds low current assets for the level of sales.",
        "The finance cost of working capital is the investment times the cost of finance."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Each balance is a number of days of sales or costs, so it grows with them. Supplier credit is deducted, so longer credit lowers the net investment. Aggressive means lean; finance cost is the amount tied up times its cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-14", o: "c3a", type: "mc", marks: 2, diff: 3,
      stem: "Drenwick Co expects revenue to rise from $8.0m to $10.0m, with its cash operating cycle unchanged. Its net working capital is now $1.6m. It has no new long-term finance. Which is the most likely result?",
      options: [
        "Working capital falls, because sales are more efficient",
        "Working capital is unchanged, because the cycle is unchanged",
        "Working capital doubles to $3.2m",
        "About $0.4m more is needed, likely on overdraft"
      ],
      answer: 3,
      wrong: { 0: "Nothing suggests faster turnover; the cycle is unchanged.", 1: "An unchanged cycle on higher sales means higher balances.", 2: "Sales rise by 25%, not 100%." },
      why: "Working capital is 20% of revenue ($1.6m ÷ $8.0m); at $10.0m it becomes $2.0m. Without new long-term finance the extra $0.4m will fall on the overdraft and suppliers.",
      rev: ['solve', 'fact']
    },
    // c3b: funding working capital
    {
      id: "c3b-01", o: "c3b", type: "mc", marks: 2, diff: 2,
      stem: "Kestrovan Co has non-current assets of $2.0m and permanent current assets of $0.8m. Fluctuating current assets range from nil to $0.5m during the year. It has long-term finance of $2.6m and uses an overdraft for the rest. Which funding policy does it follow?",
      options: ["Conservative", "Matching", "Aggressive", "Neutral"],
      answer: 2,
      wrong: { 0: "Conservative would need long-term finance above $2.8m, covering some fluctuating assets too.", 1: "Matching would need long-term finance of exactly $2.8m.", 3: "There is no 'neutral' policy; the three are conservative, matching and aggressive." },
      why: "Long-term finance of $2.6m is below the long-term need of $2.8m, so $0.2m of permanent current assets is funded by the overdraft: an aggressive policy.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-02", o: "c3b", type: "num", marks: 2, diff: 2,
      stem: "Ambravel Co has non-current assets of $4.5m, permanent current assets of $1.5m and fluctuating current assets that peak at $0.9m. Its long-term finance is $5.4m; any other need is met by overdraft. What is its overdraft at the peak? Give your answer in $'000, to the nearest $'000.",
      answer: { value: 1500, dp: 0, unit: "$'000" },
      steps: [
        "Total need at the peak = $4.5m + $1.5m + $0.9m = $6.9m.",
        "Overdraft at the peak = $6.9m - $5.4m = $1.5m = $1,500k."
      ],
      why: "Everything not covered by long-term finance falls on the overdraft. Here it funds all fluctuating and $0.6m of permanent current assets.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-03", o: "c3b", type: "num", marks: 2, diff: 3,
      stem: "Selvoria Co has non-current assets of $3.2m, permanent current assets of $1.0m and fluctuating current assets averaging $0.3m. Long-term finance costs 8% a year and the overdraft 5.5%. Under a matching policy it would have long-term finance of $4.2m; under an aggressive policy, $3.7m. Taking the overdraft at its average level, how much lower is the annual finance cost under the aggressive policy? Give your answer to the nearest $.",
      answer: { value: 12500, dp: 0, unit: "$" },
      steps: [
        "Matching: $4.2m x 8% = $336,000 + average overdraft $0.3m x 5.5% = $16,500; total $352,500.",
        "Aggressive: $3.7m x 8% = $296,000 + average overdraft ($0.5m + $0.3m) x 5.5% = $44,000; total $340,000.",
        "Saving = $352,500 - $340,000 = $12,500."
      ],
      why: "Replacing $0.5m of 8% long-term finance with 5.5% overdraft saves 2.5% on it: cheaper, but that $0.5m now depends on the bank renewing the overdraft.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-04", o: "c3b", type: "match", marks: 2, diff: 2,
      stem: "Match each funding policy with its description.",
      rows: ["Conservative", "Matching", "Aggressive"],
      cols: ["Long-term funds also cover some fluctuating current assets", "Long-term funds cover exactly the permanent need", "Short-term funds also cover some permanent current assets"],
      answer: [0, 1, 2],
      why: "The policies differ in where the line between long-term and short-term funding is drawn: above, at or below the permanent level of assets.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-05", o: "c3b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are risks of relying heavily on short-term finance?",
      options: [
        "The lender may not renew the facility",
        "It is usually dearer than long-term finance",
        "Interest rates may rise when it is renewed",
        "It cannot be repaid early",
        "It requires shareholders' approval"
      ],
      answer: [0, 2],
      wrong: { 1: "Short-term finance is usually cheaper, with a normal upward-sloping yield curve.", 3: "Overdrafts can be repaid at any time; that is a strength.", 4: "Borrowing on overdraft needs no shareholder approval." },
      why: "Short-term finance must be renewed often: the lender may refuse (renewal risk) or charge more (interest rate risk).",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-06", o: "c3b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Under the matching principle, permanent current assets are funded with long-term finance. (2) Under a conservative policy, a company may hold surplus cash at quiet times of the year. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: long-term funds raised for the peak sit idle when fluctuating assets fall.", 1: "Statement 1 is also correct: permanent current assets are a long-term need.", 3: "Both statements are correct." },
      why: "Matching funds the permanent need long term. A conservative policy funds part of the fluctuating need long term too, so in quiet months the spare funds are held as cash or short-term investments.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-07", o: "c3b", type: "mc", marks: 2, diff: 2,
      stem: "The board of Lorvanta Co is very cautious: it wants never to depend on the bank renewing facilities, and accepts that this will cost more. Which funding policy suits it?",
      options: ["Aggressive", "Conservative", "Matching", "Fully short-term"],
      answer: 1,
      wrong: { 0: "Aggressive relies most on short-term facilities.", 2: "Matching still funds all fluctuating assets short term.", 3: "Funding everything short term would be the riskiest choice." },
      why: "A conservative policy funds even part of the fluctuating need with long-term finance, so the company relies least on short-term renewal, at a higher cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-08", o: "c3b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a reason why short-term finance is usually cheaper than long-term finance?",
      options: [
        "Lenders usually want a higher return for lending for longer",
        "The yield curve normally slopes upwards",
        "Short-term loans can be recalled or not renewed",
        "Short-term lenders bear more risk than long-term lenders"
      ],
      answer: 3,
      wrong: { 0: "Liquidity preference: lenders want more to tie up funds for longer.", 1: "An upward-sloping yield curve means longer terms carry higher rates.", 2: "The lender's ability to recall the funds lowers its risk and so the rate." },
      why: "Lenders over longer periods bear more risk, so they demand more; short-term lenders bear less risk. That is why short-term rates are usually lower.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-09", o: "c3b", type: "mc", marks: 2, diff: 1,
      stem: "The core level of inventory, receivables and cash that a business always holds is called ________. Which words correctly complete this sentence?",
      options: [
        "permanent current assets",
        "fluctuating current assets",
        "net current liabilities",
        "buffer inventory"
      ],
      answer: 0,
      wrong: { 1: "Fluctuating current assets are the part above the core level that comes and goes.", 2: "Net current liabilities means current liabilities exceed current assets.", 3: "Buffer inventory is only the safety part of inventory." },
      why: "Permanent current assets never fall away, so they are a long-term need, like non-current assets.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-10", o: "c3b", type: "mc", marks: 2, diff: 3,
      stem: "Rhosvella is a small family company. Banks will lend to it only on overdraft, and its owners will not admit new shareholders. As a result it funds part of its permanent current assets on overdraft. Which influence on funding policy does this illustrate most clearly?",
      options: [
        "The size of the company",
        "A deliberate taste for risk",
        "The shape of the yield curve",
        "The matching principle"
      ],
      answer: 0,
      wrong: { 1: "The owners have no real choice; the policy is forced, not chosen for its return.", 2: "The yield curve affects relative costs, not whether long-term funds are available.", 3: "Funding permanent assets on overdraft breaks the matching principle." },
      why: "Small companies often cannot raise long-term debt or equity, so they rely on overdrafts and end up with an aggressive policy whether they want it or not.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-11", o: "c3b", type: "mc", marks: 2, diff: 2,
      stem: "Under a matching funding policy, a company with non-current assets of $5.0m, permanent current assets of $1.5m and fluctuating current assets of up to $0.9m would hold long-term finance of ________. Which amount correctly completes this sentence?",
      options: ["$5.0m", "$6.5m", "$7.4m", "$5.9m"],
      answer: 1,
      wrong: { 0: "This leaves out permanent current assets, which are a long-term need.", 2: "This also funds the peak fluctuating assets long term, which is conservative.", 3: "This adds fluctuating instead of permanent current assets." },
      why: "Matching funds non-current and permanent current assets long term: $5.0m + $1.5m = $6.5m; the fluctuating $0.9m is funded short term.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-12", o: "c3b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about working capital funding true or false?",
      rows: [
        "An aggressive funding policy is usually more profitable than a conservative one.",
        "Under a conservative policy, all fluctuating current assets are funded short term.",
        "Past decisions, such as existing long-term loans, shape a company's current funding policy.",
        "Trade credit is a source of short-term funding for current assets."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Cheaper short-term finance makes aggressive policies more profitable. A conservative policy funds part of the fluctuating need long term. Existing loans and facilities constrain choices. Suppliers' credit funds inventory.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-13", o: "c3b", type: "mc", marks: 2, diff: 3,
      stem: "Felix, treasurer of Brenquist Co, funds all its fluctuating and a third of its permanent current assets on overdraft. The bank has warned it may cut the facility next year, and interest rates are expected to rise. What should Felix recommend?",
      options: [
        "Raise long-term finance to move towards a matching policy",
        "Increase the overdraft to fund all current assets",
        "Keep the policy, since short-term finance is cheaper",
        "Lengthen credit to customers to grow sales"
      ],
      answer: 0,
      wrong: { 1: "Relying more on a facility that may be cut would add to the risk.", 2: "The cost saving is outweighed by the renewal and interest rate risks now facing it.", 3: "Longer credit raises receivables and the funding need." },
      why: "With renewal and interest rate risk rising, Brenquist should replace the overdraft funding of permanent assets with long-term finance, accepting a higher cost for security.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-14", o: "c3b", type: "mc", marks: 2, diff: 2,
      stem: "Compared with an aggressive funding policy, a conservative policy will usually give ________. Which words correctly complete this sentence?",
      options: [
        "higher profit and higher risk",
        "lower profit and higher risk",
        "lower profit and lower risk",
        "higher profit and lower risk"
      ],
      answer: 2,
      wrong: { 0: "This describes the aggressive policy, not the conservative one.", 1: "A conservative policy relies less on short-term renewals, so its risk is lower.", 3: "Lower risk comes at a cost: dearer long-term funds and idle balances cut profit." },
      why: "Long-term finance is dearer and may sit idle, cutting profit, but it removes renewal and rate risk.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-15", o: "c3b", type: "mc", marks: 2, diff: 2,
      stem: "Kembury Co has non-current assets of $12m and permanent current assets of $4m. Seasonal (fluctuating) current assets rise to $3m at the peak of the year. It is financed by equity and long-term loans totalling $14m, and uses its overdraft for everything else. Which working capital funding policy is Kembury following?",
      options: [
        "A conservative policy",
        "A matching policy",
        "A matching policy, as non-current assets use long-term funds",
        "An aggressive policy"
      ],
      answer: 3,
      wrong: { 0: "A conservative policy uses long-term funds for more than the permanent assets ($16m), covering some fluctuating assets too.", 1: "A matching policy would use exactly $16m of long-term funds, for non-current and permanent current assets.", 2: "Matching needs the permanent current assets funded long-term as well, not only the non-current assets." },
      why: "Permanent assets total $12m + $4m = $16m, but long-term finance is only $14m, so $2m of permanent current assets and all fluctuating ones are funded short-term. Using short-term funds for permanent assets is aggressive: cheaper but riskier.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-c3-01", area: "c", o: ["c3a", "c3b"],
      scenario: "Harnovex Co makes outdoor clothing. It expects revenue of $10,950,000 next year. Its customers take 60 days to pay. It has non-current assets of $6.0m and permanent current assets, net of trade credit, of $2.0m; seasonal fluctuating current assets rise to $0.8m in the autumn. Its long-term finance (equity and loans) totals $7.2m, and its overdraft covers everything else. The bank has said it will review the overdraft facility next year. The finance director, Rafael, is considering cutting the credit period to 45 days and raising more long-term finance.",
      items: [
        {
          id: "mtq-c3-01-1", type: "num", marks: 2, diff: 1,
          stem: "By how much would receivables fall if customers paid in 45 days instead of 60? Use a 365-day year and give your answer in $'000, to the nearest $'000.",
          answer: { value: 450, dp: 0, unit: "$'000" },
          steps: [
            "Fall = $10,950,000 x (60 - 45) ÷ 365 = $450,000 = $450k."
          ],
          why: "Fifteen days of credit sales of $30,000 a day would be released.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c3-01-2", type: "mc", marks: 2, diff: 2,
          stem: "Which funding policy does Harnovex follow at present?",
          options: ["Matching", "Conservative", "Aggressive", "It cannot be told from the figures"],
          answer: 2,
          wrong: { 0: "Matching would need long-term finance of $8.0m.", 1: "Conservative would need long-term finance above $8.0m.", 3: "Comparing long-term finance with the long-term need is enough." },
          why: "The long-term need is $6.0m + $2.0m = $8.0m, but long-term finance is only $7.2m, so $0.8m of permanent current assets rests on the overdraft.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c3-01-3", type: "num", marks: 2, diff: 2,
          stem: "What is Harnovex's overdraft at the autumn peak? Give your answer in $'000, to the nearest $'000.",
          answer: { value: 1600, dp: 0, unit: "$'000" },
          steps: [
            "Need at the peak = $6.0m + $2.0m + $0.8m = $8.8m.",
            "Overdraft = $8.8m - $7.2m = $1.6m = $1,600k."
          ],
          why: "The overdraft funds everything above long-term finance: $0.8m of permanent and $0.8m of fluctuating current assets at the peak.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c3-01-4", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Harnovex's position true or false?",
          rows: [
            "Its present policy is likely to have a lower finance cost than a matching policy.",
            "If the bank cut the facility, Harnovex might struggle to fund its core current assets.",
            "Raising $0.8m of long-term finance would move it to a matching policy.",
            "Cutting credit to 45 days would increase its need for short-term finance."
          ],
          cols: ["True", "False"],
          answer: [0, 0, 0, 1],
          why: "Short-term finance is usually cheaper. Part of the permanent need rests on the overdraft. $7.2m + $0.8m = $8.0m equals the long-term need. Faster collection lowers receivables and so the overdraft.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c3-01-5", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO of the following would reduce Harnovex's dependence on its overdraft?",
          options: [
            "Issuing new shares or a medium-term loan",
            "Giving customers 75 days' credit",
            "Paying suppliers sooner without a discount",
            "Collecting from customers in 45 days",
            "Building up inventory ahead of the season"
          ],
          answer: [0, 3],
          wrong: { 1: "Longer credit raises receivables and the overdraft.", 2: "Paying sooner uses cash and raises the overdraft.", 4: "More inventory must be financed, usually by the overdraft." },
          why: "New long-term finance replaces overdraft funding, and faster collection shrinks the receivables the overdraft must fund.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: [
    {
      id: "cr-c3-01", area: "c", o: ["c3a", "c3b"],
      scenario: "Quelbrin Co makes and sells garden furniture to retailers, all on credit. Revenue grew by 25% in the year to 31 December 20X6, after the company won several new retail customers by offering them longer credit. Extracts from its financial statements are shown below. During 20X6 Quelbrin repaid $1.2m of a long-term loan on schedule and did not replace it; the expansion was funded by its overdraft and by paying suppliers later. The bank's overdraft limit is $2.5m and is reviewed every year; the bank has told the company that it will review the facility in March 20X7. The overdraft costs 6% a year at present, and the bank has offered a seven-year loan at a fixed 7.5%. Quelbrin's sales are seasonal: retailers buy most of their stock between January and May, and current assets at that peak are about $1.0m above the year-end level. Some of Quelbrin's suppliers, who are small family firms, have complained about late payment, and one has asked for payment before delivery. The warehouse was extended in 20X6 to hold more finished stock for the new customers, and Quelbrin's main competitors give retailers 45 to 60 days' credit. The board expects revenue to grow by a further 15% in 20X7, and it must decide before the bank's review how to fund the company's working capital for the year. The directors have always preferred to keep borrowing low, and the managing director says the company's 'cash problems are only temporary while it grows'. Use a 365-day year, closing figures, and cost of sales for inventory and payables days.",
      table: { caption: "Quelbrin Co: extracts at 31 December ($'000)", head: ["Item", "20X6", "20X5"], rows: [["Revenue", "18,250", "14,600"], ["Cost of sales", "14,600", "10,950"], ["Non-current assets", "9,600", "9,000"], ["Inventory", "2,600", "1,500"], ["Trade receivables", "3,750", "2,400"], ["Cash", "0", "300"], ["Equity", "9,300", "8,650"], ["Long-term loans", "1,800", "3,000"], ["Trade payables", "2,400", "1,350"], ["Bank overdraft", "2,450", "200"]] },
      items: [
        {
          id: "cr-c3-01-1", type: "fill", marks: 8, diff: 2, unit: "20X5 and 20X6",
          stem: "Complete the following working capital measures for Quelbrin Co.",
          lines: [
            { t: "20X5 cash operating cycle (days, nearest day)", gap: { value: 65, dp: 0 } },
            { t: "20X6 inventory days (nearest day)", gap: { value: 65, dp: 0 } },
            { t: "20X6 receivables collection period (days, nearest day)", gap: { value: 75, dp: 0 } },
            { t: "20X6 payables payment period (days, nearest day)", gap: { value: 60, dp: 0 } },
            { t: "20X6 cash operating cycle (days, nearest day)", gap: { value: 80, dp: 0 } },
            { t: "20X5 current ratio (x:1, two decimal places)", gap: { value: 2.71, dp: 2 } },
            { t: "20X6 current ratio (x:1, two decimal places)", gap: { value: 1.31, dp: 2 } },
            { t: "20X5 quick ratio (x:1, two decimal places)", gap: { value: 1.74, dp: 2 } },
            { t: "20X6 quick ratio (x:1, two decimal places)", gap: { value: 0.77, dp: 2 } }
          ],
          steps: [
            "20X5: inventory 1,500 ÷ 10,950 x 365 = 50 days; receivables 2,400 ÷ 14,600 x 365 = 60 days; payables 1,350 ÷ 10,950 x 365 = 45 days; cycle = 50 + 60 - 45 = 65 days.",
            "20X6: inventory 2,600 ÷ 14,600 x 365 = 65 days; receivables 3,750 ÷ 18,250 x 365 = 75 days; payables 2,400 ÷ 14,600 x 365 = 60 days; cycle = 65 + 75 - 60 = 80 days.",
            "Current ratio 20X5 = (1,500 + 2,400 + 300) ÷ (1,350 + 200) = 4,200 ÷ 1,550 = 2.71:1; 20X6 = (2,600 + 3,750) ÷ (2,400 + 2,450) = 6,350 ÷ 4,850 = 1.31:1.",
            "Quick ratio 20X5 = 2,700 ÷ 1,550 = 1.74:1; 20X6 = 3,750 ÷ 4,850 = 0.77:1."
          ],
          why: "Inventory and payables days use cost of sales, receivables days use revenue; the cycle adds inventory and receivables days and deducts payables days; the liquidity ratios include the overdraft in current liabilities.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-c3-01-2", type: "write", marks: 6, diff: 2,
          stem: "Explain the conservative, matching and aggressive policies for funding working capital, and discuss which policy Quelbrin Co followed at the end of 20X6 and the risks it brings.",
          guide: [
            { p: "Distinguishes permanent current assets (the core level always held) from fluctuating current assets (seasonal peaks).", m: 1 },
            { p: "Matching: long-term finance funds non-current and permanent current assets; short-term finance funds fluctuating current assets.", m: 1 },
            { p: "Conservative: long-term finance also funds part of the fluctuating need; safer but dearer, with idle funds at quiet times.", m: 1 },
            { p: "Aggressive: short-term finance funds fluctuating and part of the permanent need; cheaper and more profitable, but riskier.", m: 1 },
            { p: "Quelbrin's long-term finance ($11.1m) barely exceeds non-current assets ($9.6m), leaving about $1.5m of a $6.35m year-end level of current assets funded long term; the rest relies on the overdraft and stretched payables: an aggressive policy.", m: 1 },
            { p: "The shift is recent: the $1.2m loan repayment was not replaced and growth was funded short term, against the directors' stated preference for caution.", m: 1 },
            { p: "Renewal risk: the overdraft of $2.45m is almost at the $2.5m limit at the year end, before the seasonal peak of about $1.0m more, and the bank reviews it in March, at the peak.", m: 1 },
            { p: "Interest rate risk: the overdraft rate is variable, so rising rates would raise costs.", m: 1 },
            { p: "Supplier risk: stretched payables are also short-term funding that may be withdrawn, as the supplier demanding payment before delivery shows.", m: 1 },
            { p: "Signs of overtrading: revenue up 25% with no new long-term funds, cash used up ($300,000 to nil), the overdraft up from $0.2m to $2.45m and payables up much faster than cost of sales; liquidity has weakened sharply.", m: 1 }
          ],
          model: "A company's current assets have a permanent part, the core level of inventory and receivables it always holds, and a fluctuating part that rises and falls with the season. Under a matching policy, long-term finance funds non-current assets and permanent current assets, and short-term finance such as an overdraft funds only the fluctuating part. A conservative policy uses long-term finance for some of the fluctuating need as well: it is safe, but long-term funds cost more and lie idle in quiet months, so profit is lower. An aggressive policy funds fluctuating and part of the permanent current assets short term; it is cheaper and more profitable, but depends on short-term lenders renewing their facilities. At the end of 20X6 Quelbrin's long-term finance of $11.1m (equity $9.3m and loans $1.8m) exceeded its non-current assets of $9.6m by only $1.5m, while current assets at the year end, the quiet time of year, were $6.35m. Most of its permanent current assets therefore rest on an overdraft of $2.45m and on stretched trade payables: an aggressive policy. This is a recent shift, caused by repaying $1.2m of loans without replacing them and funding rapid growth short term, and it sits badly with the directors' preference for caution. The risks are serious. The overdraft is already within $50,000 of its $2.5m limit, yet current assets rise by about $1.0m more at the spring peak, and the bank will review the facility in March, at the peak. If the bank reduced the limit, Quelbrin could not fund its core working capital. The overdraft rate is variable, so a rise in rates would raise costs. Suppliers are a further short-term source that is drying up: one already wants payment before delivery. Together, rapid growth with no new long-term funds, cash used up, an overdraft that has grown from $0.2m to $2.45m and payables rising far faster than cost of sales are the signs of overtrading.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-c3-01-3", type: "write", marks: 6, diff: 2,
          stem: "Advise the board of Quelbrin Co on how it should fund and manage its working capital in 20X7.",
          guide: [
            { p: "Take the seven-year loan (or raise equity) to fund the permanent increase in working capital and move towards a matching policy; growth in core current assets is a long-term need, not temporary.", m: 1 },
            { p: "Accept the higher cost (7.5% fixed against 6% variable, about 1.5% a year on the amount switched, e.g. $37,500 on $2.5m) as the price of security against the March review and of fixed interest; the managing director's view that the problems are temporary is not supported while growth continues.", m: 1 },
            { p: "Keep the overdraft for the seasonal peak only, and agree the facility size with the bank before the March review using a cash budget.", m: 1 },
            { p: "Further 15% growth will need roughly 15% more working capital (about $0.6m on the year-end $3.95m of current assets less payables); plan and fund it before it happens, or slow the growth if finance cannot be found, to avoid overtrading.", m: 1 },
            { p: "Tighten credit control: the receivables period has lengthened with the new customers; enforce terms, check new customers, chase overdue debts, perhaps offer a discount if its cost is below the finance cost.", m: 1 },
            { p: "Review inventory: inventory days have risen with growth; better forecasting, EOQ ordering or reduced safety stock could release cash, while keeping enough for the spring peak.", m: 1 },
            { p: "Repair supplier relations: pay within terms, especially small suppliers, to protect supply; consider taking discounts if their cost of refusal exceeds the borrowing rate.", m: 1 },
            { p: "Consider other finance for receivables, such as invoice discounting or factoring, which grows with sales.", m: 1 },
            { p: "Shows what tighter control releases: receivables at the competitors' 60 days would be $3.0m (18,250 x 60 ÷ 365), freeing about $750,000; inventory back to its 20X5 rate (1,500 ÷ 10,950 of cost of sales) would be $2.0m, freeing about $600,000.", m: 1 }
          ],
          model: "Quelbrin's growth has created a permanent need for more working capital, not a temporary one: its core levels of inventory and receivables have risen with revenue and will rise again with the further 15% growth expected in 20X7. The board should therefore fund that permanent need with long-term finance and move towards a matching policy. The bank's seven-year loan at a fixed 7.5% costs more than the 6% overdraft, about 1.5% a year on the amount switched ($37,500 on $2.5m), but it removes the risk of the facility being cut at the March review, at the seasonal peak, and fixes the interest rate. Equity is an alternative if the directors want to keep borrowing low. The overdraft should then be kept for the seasonal peak only, with its size agreed with the bank in advance on the basis of a monthly cash budget for 20X7 that includes the extra working capital growth will need: about $0.6m, 15% of the year-end $3.95m of current assets less payables. If that finance cannot be found, the board should slow the growth rather than overtrade. At the same time, Quelbrin should reduce the working capital it needs. The new customers were won with longer credit, and receivables have grown faster than sales, so credit control should be tightened: check new customers, enforce the agreed terms, chase overdue debts promptly, and consider an early settlement discount if it costs less than the finance it saves. Collecting in 60 days, the top of the competitors' range, would cut receivables to $3.0m and free about $750,000. Inventory has also grown faster than sales; holding it at the 20X5 rate against cost of sales would cut it to about $2.0m and free $600,000, while better forecasting and ordering keep enough stock for the spring peak. Suppliers, many of them small firms, should be paid within terms to protect supplies; the payables period cannot be stretched further. Finally, invoice discounting or factoring could provide finance that grows with sales, if the cost is acceptable.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
