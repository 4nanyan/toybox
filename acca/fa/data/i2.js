// ACCA FA part I2: Ratios. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FA_DATA = window.ACCA_FA_DATA || {}).i2 = {
  lessons: {
    i2a: {
      cap: "Profitability ratios",
      tldr: "Profitability ratios compare profit with revenue (margins) or with the capital used to earn it (ROCE).",
      icon: "growth",
      points: [
        { h: "Gross profit margin", t: "**Gross profit ÷ revenue x 100.** It shows how much of each $1 of sales is left after the cost of the goods sold: it moves with selling prices, purchase costs and the sales mix." },
        { h: "Mark-up", t: "**Gross profit ÷ cost of sales x 100.** Mark-up is profit as a percentage of cost, margin is profit as a percentage of selling price, so the mark-up is always the higher of the two." },
        { h: "Operating profit margin", t: "**Profit before interest and tax ÷ revenue x 100.** It also takes in distribution and administrative expenses, so it shows how well all operating costs are controlled." },
        { h: "Return on capital employed", t: "**ROCE = profit before interest and tax ÷ capital employed x 100**, where capital employed = **equity + non-current liabilities** (the same as total assets less current liabilities)." },
        { h: "Why profit before interest", t: "Capital employed includes long-term debt, and interest is the lenders' return on it. Profit **before** interest is the return earned for all long-term providers of finance, so it matches that capital." },
        { h: "Equity includes reserves", t: "Equity is share capital plus **all reserves**: share premium, retained earnings and any revaluation surplus. Leaving out a reserve understates capital employed and overstates ROCE." },
        { h: "State the definition", t: "Definitions vary between textbooks and companies, so always use the one a question gives, and use the **same definition** for every year or company being compared." }
      ],
      visual: {
        kind: "compare", title: "Profitability ratios",
        cols: ["Formula", "Shows"],
        rows: [
          { h: "Gross profit margin", cells: ["Gross profit ÷ revenue x 100", "Pricing and cost of goods"] },
          { h: "Mark-up", cells: ["Gross profit ÷ cost of sales x 100", "Profit added to cost"] },
          { h: "Operating profit margin", cells: ["PBIT ÷ revenue x 100", "Control of all operating costs"] },
          { h: "ROCE", cells: ["PBIT ÷ capital employed x 100", "Return on long-term finance"] }
        ]
      },
      terms: [
        { t: "Gross profit margin", d: "Gross profit as a percentage of revenue." },
        { t: "Mark-up", d: "Gross profit as a percentage of cost of sales." },
        { t: "Operating profit margin", d: "Profit before interest and tax as a percentage of revenue." },
        { t: "Capital employed", d: "Equity plus non-current liabilities, which equals total assets less current liabilities." },
        { t: "ROCE", d: "Profit before interest and tax as a percentage of capital employed." }
      ],
      example: {
        scenario: "Westfield Ceramics has revenue of $800,000, cost of sales $520,000, distribution costs $60,000, administrative expenses $92,000 and finance costs $14,000. Equity is $640,000 and a long-term loan is $160,000.",
        steps: [
          "Gross profit = $800,000 - $520,000 = $280,000.",
          "Gross profit margin = $280,000 ÷ $800,000 x 100 = 35.0%.",
          "Mark-up = $280,000 ÷ $520,000 x 100 = 53.8%.",
          "Profit before interest and tax = $280,000 - $60,000 - $92,000 = $128,000 (finance costs are not deducted).",
          "Operating profit margin = $128,000 ÷ $800,000 x 100 = 16.0%.",
          "Capital employed = $640,000 + $160,000 = $800,000.",
          "ROCE = $128,000 ÷ $800,000 x 100 = 16.0%."
        ],
        answer: "Gross margin 35.0%, mark-up 53.8%, operating margin 16.0% and ROCE 16.0%."
      },
      traps: [
        { wrong: "ROCE uses profit after interest.", right: "It uses profit before interest and tax, to match capital that includes debt." },
        { wrong: "Capital employed is total assets.", right: "It is equity plus non-current liabilities: total assets less current liabilities." },
        { wrong: "Margin and mark-up are the same.", right: "Margin divides by revenue, mark-up by cost of sales." },
        { wrong: "Finance costs reduce operating profit.", right: "Operating profit is before interest; finance costs come after it." }
      ],
      check: {
        q: "Revenue is $200,000 and gross profit is $50,000. What is the gross profit margin?",
        options: ["25%", "33%", "40%"],
        answer: 0,
        why: "Gross profit margin = gross profit ÷ revenue x 100 = $50,000 ÷ $200,000 x 100 = 25%."
      }
    },
    i2b: {
      cap: "Liquidity and position",
      tldr: "Liquidity ratios test short-term solvency, working capital days test efficiency, gearing and interest cover test long-term risk.",
      icon: "scale",
      points: [
        { h: "Current ratio", t: "**Current assets ÷ current liabilities**, written as x:1. It shows whether short-term assets cover short-term debts. Too low warns of trouble paying; too high can mean idle cash or slow inventory." },
        { h: "Quick ratio", t: "**(Current assets - inventory) ÷ current liabilities**, also called the acid test. Inventory is left out because it is the least liquid current asset: it must be sold and then collected." },
        { h: "Receivables collection period", t: "**Trade receivables ÷ credit sales x 365 days** (use revenue if credit sales are not given). It shows how long customers take to pay on average." },
        { h: "Payables payment period", t: "**Trade payables ÷ credit purchases x 365 days** (use cost of sales if purchases are not given). It shows how long the business takes to pay its suppliers." },
        { h: "Inventory holding period", t: "**Inventory ÷ cost of sales x 365 days**, using closing or average inventory as stated. **Inventory turnover = cost of sales ÷ inventory**, in times a year. Both are measured at cost, not selling price." },
        { h: "Asset turnover", t: "**Revenue ÷ capital employed**, in times. It shows how much revenue each $1 of long-term capital produces: how hard the business works its assets." },
        { h: "Gearing", t: "Either **debt ÷ (debt + equity)** or **debt ÷ equity**, x 100, where debt is long-term interest-bearing borrowing. High gearing means higher risk for shareholders, as interest must be paid whatever profits are." },
        { h: "Interest cover", t: "**Profit before interest and tax ÷ finance costs**, in times. It shows how many times the year's interest could be paid out of operating profit." }
      ],
      visual: {
        kind: "compare", title: "Liquidity, efficiency and position",
        cols: ["Formula", "Measured in"],
        rows: [
          { h: "Current ratio", cells: ["Current assets ÷ current liabilities", "x:1"] },
          { h: "Quick ratio", cells: ["(CA - inventory) ÷ current liabilities", "x:1"] },
          { h: "Receivables days", cells: ["Receivables ÷ credit sales x 365", "Days"] },
          { h: "Payables days", cells: ["Payables ÷ credit purchases x 365", "Days"] },
          { h: "Inventory days", cells: ["Inventory ÷ cost of sales x 365", "Days"] },
          { h: "Gearing", cells: ["Debt ÷ (debt + equity) x 100", "%"] },
          { h: "Interest cover", cells: ["PBIT ÷ finance costs", "Times"] }
        ]
      },
      terms: [
        { t: "Liquidity", d: "The ability to pay debts as they fall due out of cash and assets soon turned into cash." },
        { t: "Quick ratio", d: "Current assets other than inventory divided by current liabilities; also called the acid test ratio." },
        { t: "Inventory turnover", d: "Cost of sales divided by inventory: how many times inventory is sold and replaced in a year." },
        { t: "Gearing", d: "The share of long-term finance that comes from interest-bearing debt rather than equity." },
        { t: "Interest cover", d: "Profit before interest and tax divided by finance costs." }
      ],
      example: {
        scenario: "Kestrel Hardware has inventory $52,000, trade receivables $47,000, cash $6,000 and current liabilities $70,000 (trade payables $39,000). Credit sales are $429,000, cost of sales $312,000 and credit purchases $316,000. Use a year of 365 days and closing figures.",
        steps: [
          "Current ratio = ($52,000 + $47,000 + $6,000) ÷ $70,000 = $105,000 ÷ $70,000 = 1.5:1.",
          "Quick ratio = ($105,000 - $52,000) ÷ $70,000 = $53,000 ÷ $70,000 = 0.76:1.",
          "Receivables days = $47,000 ÷ $429,000 x 365 = 40 days.",
          "Inventory days = $52,000 ÷ $312,000 x 365 = 61 days.",
          "Payables days = $39,000 ÷ $316,000 x 365 = 45 days."
        ],
        answer: "Current ratio 1.5:1, quick ratio 0.76:1; customers pay in about 40 days, inventory is held about 61 days and suppliers are paid in about 45 days."
      },
      traps: [
        { wrong: "Inventory days use revenue.", right: "Inventory is at cost, so divide by cost of sales." },
        { wrong: "The quick ratio leaves out receivables.", right: "It leaves out inventory only." },
        { wrong: "Gearing counts trade payables as debt.", right: "Debt means long-term interest-bearing borrowing, not current liabilities." },
        { wrong: "Interest cover uses profit before tax.", right: "It uses profit before interest and tax, since interest is what it covers." }
      ],
      check: {
        q: "Current assets are $90,000, of which inventory is $30,000. Current liabilities are $60,000. What is the quick ratio?",
        options: ["1.5:1", "1.0:1", "0.5:1"],
        answer: 1,
        why: "Quick ratio = (current assets - inventory) ÷ current liabilities = $60,000 ÷ $60,000 = 1.0:1."
      }
    },
    i2c: {
      cap: "How ratios connect",
      tldr: "ROCE is operating margin times asset turnover; the working capital days make one cycle; gearing and interest cover move together.",
      icon: "arrows",
      points: [
        { h: "ROCE splits in two", t: "**ROCE = operating profit margin x asset turnover**: PBIT/revenue x revenue/capital employed. A business earns its return through high margins, through heavy use of its assets, or both." },
        { h: "Two routes to one return", t: "A discount store with a thin margin and fast asset turnover can earn the same ROCE as a luxury maker with a wide margin and slow turnover." },
        { h: "Margin and mark-up", t: "**Margin = mark-up ÷ (100 + mark-up)** and **mark-up = margin ÷ (100 - margin)**, all in %. A mark-up of 25% is a margin of 20%; a margin of 25% is a mark-up of 33.3%." },
        { h: "Current and quick", t: "The gap between the current ratio and the quick ratio is **inventory**. A wide gap means much of the liquidity depends on selling inventory first." },
        { h: "Working capital cycle", t: "**Inventory days + receivables days - payables days** is the cash operating cycle: how long cash is tied up between paying suppliers and receiving cash from customers." },
        { h: "Days move liquidity", t: "Slower-paying customers or slower-selling inventory raise current assets and the current ratio, so a rising current ratio is **not always good news**." },
        { h: "Gearing and interest cover", t: "More debt brings more interest. Higher gearing usually goes with **lower interest cover**, and both point to more risk for lenders and shareholders." }
      ],
      visual: {
        kind: "flow", title: "ROCE from margin and turnover",
        steps: [
          { h: "Operating margin", t: "PBIT ÷ revenue" },
          { h: "x Asset turnover", t: "Revenue ÷ capital employed" },
          { h: "= ROCE", t: "PBIT ÷ capital employed" }
        ]
      },
      terms: [
        { t: "Asset turnover", d: "Revenue divided by capital employed, in times." },
        { t: "Working capital cycle", d: "Inventory days plus receivables days less payables days; also called the cash operating cycle." },
        { t: "Primary ratio", d: "ROCE, the ratio that the margin and asset turnover combine to give." },
        { t: "Secondary ratios", d: "Operating profit margin and asset turnover, the two parts that explain ROCE." }
      ],
      example: {
        scenario: "Two shops each have capital employed of $500,000. Larch Interiors has revenue $450,000 and PBIT $90,000. Bramble Discount has revenue $1,500,000 and PBIT $90,000.",
        steps: [
          "Larch margin = $90,000 ÷ $450,000 = 20%; asset turnover = $450,000 ÷ $500,000 = 0.9 times.",
          "Larch ROCE = 20% x 0.9 = 18%.",
          "Bramble margin = $90,000 ÷ $1,500,000 = 6%; asset turnover = $1,500,000 ÷ $500,000 = 3.0 times.",
          "Bramble ROCE = 6% x 3.0 = 18%.",
          "Check: $90,000 ÷ $500,000 = 18% for both."
        ],
        answer: "Both earn 18%: Larch through a wide margin, Bramble through high asset turnover."
      },
      traps: [
        { wrong: "Equal ROCE means equal margins.", right: "The same ROCE can come from very different mixes of margin and turnover." },
        { wrong: "A higher current ratio is always better.", right: "It may come from slow-moving inventory or slow-paying customers." },
        { wrong: "The cash cycle adds payables days.", right: "Payables days are deducted: supplier credit shortens the time cash is tied up." },
        { wrong: "A 25% margin means a 25% mark-up.", right: "A 25% margin is a 33.3% mark-up." }
      ],
      check: {
        q: "Operating profit margin is 10% and asset turnover is 2 times. What is ROCE?",
        options: ["5%", "12%", "20%"],
        answer: 2,
        why: "ROCE = operating profit margin x asset turnover = 10% x 2 = 20%."
      }
    }
  },
  questions: [
    // i2a: profitability ratios
    {
      id: "i2a-01", o: "i2a", type: "num", marks: 2, diff: 1,
      stem: "Ashby Textiles has revenue of $480,000 and cost of sales of $331,200 for the year. What is its gross profit margin? Give your answer as a percentage to one decimal place.",
      answer: { value: 31, dp: 1, unit: "%" },
      steps: [
        "Gross profit = $480,000 - $331,200 = $148,800.",
        "Gross profit margin = $148,800 ÷ $480,000 x 100 = 31.0%."
      ],
      why: "Gross profit margin is gross profit as a percentage of revenue.",
      rev: ['solve', 'fact']
    },
    {
      id: "i2a-02", o: "i2a", type: "mc", marks: 2, diff: 2,
      stem: "Using profit before interest and tax, what is the operating profit margin of Cobden Electrical for the year?",
      table: { caption: "Cobden Electrical: statement of profit or loss extract", head: ["Item", "$"], rows: [["Revenue", "900,000"], ["Cost of sales", "(540,000)"], ["Distribution costs", "(72,000)"], ["Administrative expenses", "(96,000)"], ["Finance costs", "(18,000)"], ["Income tax", "(30,000)"]] },
      options: ["19.3%", "40.0%", "21.3%", "16.0%"],
      answer: 2,
      wrong: { 0: "This deducts finance costs: $174,000 ÷ $900,000. Operating profit is before interest.", 1: "This is the gross profit margin: $360,000 ÷ $900,000.", 3: "This uses profit after interest and tax: $144,000 ÷ $900,000." },
      why: "PBIT = $900,000 - $540,000 - $72,000 - $96,000 = $192,000. Operating margin = $192,000 ÷ $900,000 x 100 = 21.3%.",
      rev: ['solve', 'fact']
    },
    {
      id: "i2a-03", o: "i2a", type: "num", marks: 2, diff: 2,
      stem: "Dalby Freight made a profit before interest and tax of $84,000. Capital employed is equity plus non-current liabilities. What is its return on capital employed? Give your answer as a percentage to one decimal place.",
      table: { caption: "Dalby Freight: statement of financial position extract at the year end", head: ["Item", "$"], rows: [["Share capital", "200,000"], ["Retained earnings", "150,000"], ["Loan notes (repayable in 6 years)", "250,000"], ["Current liabilities", "90,000"]] },
      answer: { value: 14, dp: 1, unit: "%" },
      steps: [
        "Equity = $200,000 + $150,000 = $350,000.",
        "Capital employed = $350,000 + $250,000 = $600,000 (current liabilities are left out).",
        "ROCE = $84,000 ÷ $600,000 x 100 = 14.0%."
      ],
      why: "ROCE compares profit before interest and tax with the long-term capital that earned it: equity plus non-current liabilities.",
      rev: ['solve', 'fact']
    },
    {
      id: "i2a-04", o: "i2a", type: "mc", marks: 2, diff: 2,
      stem: "Ellery Print has profit before interest and tax of $66,000 and finance costs of $11,000. Equity is $300,000, a non-current bank loan is $140,000 and current liabilities are $60,000. Capital employed is equity plus non-current liabilities. What is its ROCE?",
      options: ["13.2%", "15.0%", "22.0%", "12.5%"],
      answer: 1,
      wrong: { 0: "This adds current liabilities to capital employed: $66,000 ÷ $500,000.", 2: "This uses equity alone as capital employed: $66,000 ÷ $300,000.", 3: "This deducts the finance costs first: $55,000 ÷ $440,000." },
      why: "Capital employed = $300,000 + $140,000 = $440,000. ROCE = $66,000 ÷ $440,000 x 100 = 15.0%.",
      rev: ['solve', 'fact']
    },
    {
      id: "i2a-05", o: "i2a", type: "mc", marks: 2, diff: 1,
      stem: "Fenwick Gifts prices all its goods at cost plus a mark-up of 25%. What is its gross profit margin?",
      options: ["25.0%", "33.3%", "80.0%", "20.0%"],
      answer: 3,
      wrong: { 0: "This treats the mark-up on cost as if it were the margin on sales.", 1: "This converts the wrong way: 33.3% is the mark-up that gives a 25% margin.", 2: "This is cost of sales as a percentage of revenue: $100 ÷ $125." },
      why: "Goods costing $100 sell for $125, giving gross profit of $25. Margin = $25 ÷ $125 x 100 = 20%.",
      rev: ['solve', 'fact']
    },
    {
      id: "i2a-06", o: "i2a", type: "num", marks: 2, diff: 2,
      stem: "Garside Bakery has revenue of $300,000 and a gross profit margin of 40%. What is its mark-up on cost? Give your answer as a percentage to one decimal place.",
      answer: { value: 66.7, dp: 1, unit: "%" },
      steps: [
        "Gross profit = 40% x $300,000 = $120,000.",
        "Cost of sales = $300,000 - $120,000 = $180,000.",
        "Mark-up = $120,000 ÷ $180,000 x 100 = 66.7%."
      ],
      why: "Mark-up divides gross profit by cost of sales, not by revenue, so it is higher than the margin.",
      rev: ['solve', 'fact']
    },
    {
      id: "i2a-07", o: "i2a", type: "match", marks: 2, diff: 1,
      stem: "Which ratio does each formula give?",
      rows: ["Gross profit ÷ revenue x 100", "Profit before interest and tax ÷ capital employed x 100", "Gross profit ÷ cost of sales x 100", "Profit before interest and tax ÷ revenue x 100"],
      cols: ["Gross profit margin", "Mark-up", "Operating profit margin", "ROCE"],
      answer: [0, 3, 1, 2],
      why: "Margins divide a profit by revenue; mark-up divides gross profit by cost of sales; ROCE divides profit before interest and tax by capital employed.",
      rev: ['solve', 'fact']
    },
    {
      id: "i2a-08", o: "i2a", type: "mc", marks: 2, diff: 1,
      stem: "For calculating ROCE, capital employed is usually taken as ________. Which words correctly complete this sentence?",
      options: ["equity only", "equity plus non-current liabilities", "total assets", "current assets less current liabilities"],
      answer: 1,
      wrong: { 0: "Equity alone leaves out long-term debt, which also finances the assets earning the profit.", 2: "Total assets include assets financed by current liabilities, which are not long-term capital.", 3: "That is net current assets (working capital), only part of the capital used." },
      why: "Capital employed is the long-term finance of the business: equity plus non-current liabilities, which equals total assets less current liabilities.",
      rev: ['solve', 'fact']
    },
    {
      id: "i2a-09", o: "i2a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about profitability ratios true or false?",
      rows: [
        "A fall in finance costs raises the operating profit margin.",
        "A higher selling price with no change in cost per unit raises the gross profit margin.",
        "A revaluation surplus is part of capital employed.",
        "Mark-up on cost is always higher than gross profit margin for a profitable trader."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 0],
      why: "Finance costs come after operating profit, so they do not affect it. A price rise widens gross profit per $1 of sales. A revaluation surplus is a reserve within equity. Mark-up divides the same gross profit by a smaller figure, cost of sales.",
      rev: ['solve', 'fact']
    },
    {
      id: "i2a-10", o: "i2a", type: "mc", marks: 2, diff: 2,
      stem: "Why is profit before interest and tax, rather than profit after interest, used to calculate ROCE?",
      options: [
        "Capital employed includes debt, and interest is the return paid to that debt",
        "Interest is a non-cash expense that does not reduce profit",
        "IFRS requires finance costs to be shown below income tax",
        "Profit after interest is not shown in the statement of profit or loss"
      ],
      answer: 0,
      wrong: { 1: "Interest is a real cost, usually paid in cash, and it does reduce profit.", 2: "Finance costs are shown before profit before tax, and tax comes after them.", 3: "Profit before tax, which is after interest, is shown in the statement." },
      why: "Capital employed is the finance provided by both shareholders and long-term lenders, so the profit compared with it must be the profit available to both: before interest and tax.",
      rev: ['solve', 'fact']
    },
    {
      id: "i2a-11", o: "i2a", type: "num", marks: 2, diff: 1,
      stem: "Hexham Joinery has revenue of $750,000 and gross profit of $270,000. Distribution costs are $45,000, administrative expenses $81,000 and finance costs $12,000. What is its operating profit margin, using profit before interest and tax? Give your answer as a percentage to one decimal place.",
      answer: { value: 19.2, dp: 1, unit: "%" },
      steps: [
        "Profit before interest and tax = $270,000 - $45,000 - $81,000 = $144,000.",
        "Finance costs are not deducted.",
        "Operating profit margin = $144,000 ÷ $750,000 x 100 = 19.2%."
      ],
      why: "Operating profit margin uses profit after all operating expenses but before finance costs and tax.",
      rev: ['solve', 'fact']
    },
    {
      id: "i2a-12", o: "i2a", type: "mc", marks: 2, diff: 3,
      stem: "Islip Packaging has a ROCE of 12.5%, where capital employed is equity plus non-current liabilities. What was its profit before interest and tax?",
      table: { caption: "Islip Packaging: year-end extract", head: ["Item", "$"], rows: [["Equity", "480,000"], ["Non-current bank loan", "240,000"], ["Current liabilities", "80,000"]] },
      options: ["$100,000", "$60,000", "$57,600", "$90,000"],
      answer: 3,
      wrong: { 0: "This includes current liabilities in capital employed: 12.5% x $800,000.", 1: "This uses equity alone as capital employed: 12.5% x $480,000.", 2: "This divides capital employed by 12.5 instead of multiplying by 12.5%." },
      why: "Capital employed = $480,000 + $240,000 = $720,000. PBIT = 12.5% x $720,000 = $90,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "i2a-13", o: "i2a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following would increase a retailer's gross profit margin, all else being equal?",
      options: [
        "Raising selling prices while purchase costs stay the same",
        "Moving to a cheaper office with lower rent",
        "Selling more units at the same price and cost per unit",
        "Getting a larger trade discount from its main supplier",
        "Paying a lower rate of interest on its overdraft"
      ],
      answer: [0, 3],
      wrong: { 1: "Rent is an operating expense below gross profit; it affects operating margin, not gross margin.", 2: "With the same price and cost per unit, gross profit and revenue rise in proportion, so the margin is unchanged.", 4: "Interest is a finance cost, far below gross profit." },
      why: "Gross profit margin changes only when selling price or cost of sales per $1 of revenue changes: a price rise or a cheaper purchase price does that.",
      rev: ['solve', 'fact']
    },
    {
      id: "i2a-14", o: "i2a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following would NOT change a company's operating profit margin, using profit before interest and tax?",
      options: [
        "A rise in administrative salaries",
        "A cut in selling prices",
        "A rise in the interest rate on its loan notes",
        "An irrecoverable debt written off"
      ],
      answer: 2,
      wrong: { 0: "Administrative expenses are deducted before PBIT, so a rise lowers the margin.", 1: "Lower prices reduce revenue and gross profit, changing the margin.", 3: "An irrecoverable debt is an operating expense, deducted before PBIT." },
      why: "Interest on loan notes is a finance cost, deducted after profit before interest and tax, so it leaves the operating margin unchanged.",
      rev: ['solve', 'fact']
    },
    {
      id: "i2a-15", o: "i2a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: A trader with a mark-up of 50% on cost has a gross profit margin of 33.3%. 2: A trader's gross profit margin can be higher than its mark-up on cost. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: margin divides gross profit by revenue, which is larger than cost of sales, so margin is the lower figure.", 2: "Only statement 1 is true; margin cannot exceed mark-up for a profitable trader.", 3: "Statement 1 is true: $50 ÷ $150 = 33.3%." },
      why: "Goods costing $100 sell for $150 at a 50% mark-up: margin = $50 ÷ $150 = 33.3%. Margin always divides by the larger figure, so it is below the mark-up.",
      rev: ['solve', 'fact']
    },

    // i2b: liquidity, efficiency and financial position ratios
    {
      id: "i2b-01", o: "i2b", type: "num", marks: 2, diff: 1,
      stem: "What is the current ratio of Jarrow Fabrics? Give your answer to two decimal places (as x:1).",
      table: { caption: "Jarrow Fabrics: current assets and liabilities at the year end", head: ["Item", "$"], rows: [["Inventory", "46,000"], ["Trade receivables", "38,000"], ["Cash at bank", "8,000"], ["Trade payables", "52,000"], ["Bank overdraft", "6,000"], ["Income tax payable", "2,000"]] },
      answer: { value: 1.53, dp: 2, unit: ":1" },
      steps: [
        "Current assets = $46,000 + $38,000 + $8,000 = $92,000.",
        "Current liabilities = $52,000 + $6,000 + $2,000 = $60,000.",
        "Current ratio = $92,000 ÷ $60,000 = 1.53:1."
      ],
      why: "The current ratio divides all current assets by all current liabilities, including the overdraft and tax payable.",
      rev: ['solve', 'fact']
    },
    {
      id: "i2b-02", o: "i2b", type: "mc", marks: 2, diff: 2,
      stem: "Kirkby Tyres has inventory of $70,000, trade receivables of $54,000, cash of $11,000 and current liabilities of $75,000. What is its quick ratio?",
      options: ["1.80:1", "0.87:1", "1.15:1", "0.15:1"],
      answer: 1,
      wrong: { 0: "This is the current ratio: inventory has not been taken out.", 2: "This divides current liabilities by the quick assets: the ratio upside down.", 3: "This leaves out receivables as well as inventory: $11,000 ÷ $75,000." },
      why: "Quick assets = $54,000 + $11,000 = $65,000. Quick ratio = $65,000 ÷ $75,000 = 0.87:1.",
      rev: ['solve', 'fact']
    },
    {
      id: "i2b-03", o: "i2b", type: "num", marks: 2, diff: 1,
      stem: "Lydney Office Supplies has year-end trade receivables of $61,000 and credit sales of $445,000 for the year. Using a year of 365 days, what is its receivables collection period? Give your answer to the nearest whole day.",
      answer: { value: 50, dp: 0, unit: "days" },
      steps: [
        "Receivables collection period = trade receivables ÷ credit sales x 365.",
        "$61,000 ÷ $445,000 x 365 = 50.03 days, which is 50 days to the nearest day."
      ],
      why: "The collection period compares what customers owe with a year's credit sales, giving the average number of days they take to pay.",
      rev: ['solve', 'fact']
    },
    {
      id: "i2b-04", o: "i2b", type: "mc", marks: 2, diff: 2,
      stem: "Based on credit purchases and a year of 365 days, what is Morley Garden Supplies' payables payment period, to the nearest day?",
      table: { caption: "Morley Garden Supplies: extracts for the year", head: ["Item", "$"], rows: [["Revenue", "520,000"], ["Cost of sales", "330,000"], ["Credit purchases", "312,000"], ["Trade payables at the year end", "39,000"]] },
      options: ["43 days", "27 days", "8 days", "46 days"],
      answer: 3,
      wrong: { 0: "This uses cost of sales instead of credit purchases: $39,000 ÷ $330,000 x 365.", 1: "This uses revenue: payables are measured at cost, against purchases.", 2: "This is credit purchases ÷ payables, a turnover in times, not days." },
      why: "Payables payment period = $39,000 ÷ $312,000 x 365 = 45.6, which is 46 days.",
      rev: ['solve', 'fact']
    },
    {
      id: "i2b-05", o: "i2b", type: "num", marks: 2, diff: 2,
      stem: "Newby Bikes had inventory of $34,000 at the start of the year and $42,000 at the end. Cost of sales for the year was $287,000. Using average inventory and a year of 365 days, what is its inventory holding period? Give your answer to the nearest whole day.",
      answer: { value: 48, dp: 0, unit: "days" },
      steps: [
        "Average inventory = ($34,000 + $42,000) ÷ 2 = $38,000.",
        "Inventory holding period = $38,000 ÷ $287,000 x 365 = 48.3 days, which is 48 days."
      ],
      why: "Inventory is held at cost, so it is compared with cost of sales; the question asks for average inventory, not the closing figure.",
      rev: ['solve', 'fact']
    },
    {
      id: "i2b-06", o: "i2b", type: "mc", marks: 2, diff: 2,
      stem: "Oakham Hardware's revenue was $480,000 and cost of sales $360,000. Inventory was $35,000 at the start of the year and $45,000 at the end. Using average inventory, what is its inventory turnover?",
      options: ["8.0 times", "9.0 times", "12.0 times", "10.3 times"],
      answer: 1,
      wrong: { 0: "This uses closing inventory: $360,000 ÷ $45,000.", 2: "This uses revenue: $480,000 ÷ $40,000. Inventory is at cost, so use cost of sales.", 3: "This uses opening inventory: $360,000 ÷ $35,000." },
      why: "Average inventory = ($35,000 + $45,000) ÷ 2 = $40,000. Inventory turnover = $360,000 ÷ $40,000 = 9.0 times.",
      rev: ['solve', 'fact']
    },
    {
      id: "i2b-07", o: "i2b", type: "num", marks: 2, diff: 2,
      stem: "Using gearing = long-term debt ÷ (long-term debt + equity) x 100, what is the gearing of Pelham Instruments? Give your answer as a percentage to one decimal place.",
      table: { caption: "Pelham Instruments: statement of financial position extract", head: ["Item", "$"], rows: [["Share capital", "150,000"], ["Share premium", "30,000"], ["Retained earnings", "220,000"], ["8% loan notes (non-current)", "160,000"], ["Current liabilities", "70,000"]] },
      answer: { value: 28.6, dp: 1, unit: "%" },
      steps: [
        "Equity = $150,000 + $30,000 + $220,000 = $400,000.",
        "Long-term debt = $160,000 (current liabilities are not included).",
        "Gearing = $160,000 ÷ ($160,000 + $400,000) x 100 = 28.6%."
      ],
      why: "Gearing compares interest-bearing long-term debt with total long-term finance; all reserves belong in equity.",
      rev: ['solve', 'fact']
    },
    {
      id: "i2b-08", o: "i2b", type: "mc", marks: 2, diff: 3,
      stem: "Using gearing = long-term debt ÷ equity x 100, what is the gearing of Quorn Engineering?",
      table: { caption: "Quorn Engineering: statement of financial position extract", head: ["Item", "$"], rows: [["Share capital and retained earnings", "250,000"], ["Revaluation surplus", "50,000"], ["Long-term bank loan", "120,000"], ["Trade payables", "45,000"]] },
      options: ["28.6%", "48.0%", "40.0%", "55.0%"],
      answer: 2,
      wrong: { 0: "This uses debt ÷ (debt + equity), not the definition given: $120,000 ÷ $420,000.", 1: "This leaves the revaluation surplus out of equity: $120,000 ÷ $250,000.", 3: "This counts trade payables as debt: $165,000 ÷ $300,000." },
      why: "Equity = $250,000 + $50,000 = $300,000. Gearing = $120,000 ÷ $300,000 x 100 = 40.0%.",
      rev: ['solve', 'fact']
    },
    {
      id: "i2b-09", o: "i2b", type: "num", marks: 2, diff: 1,
      stem: "Redcar Tiles has profit before interest and tax of $96,000 and finance costs of $15,000. What is its interest cover? Give your answer to one decimal place.",
      answer: { value: 6.4, dp: 1, unit: "times" },
      steps: [
        "Interest cover = profit before interest and tax ÷ finance costs.",
        "$96,000 ÷ $15,000 = 6.4 times."
      ],
      why: "Interest cover shows how many times the year's interest could be paid from operating profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "i2b-10", o: "i2b", type: "mc", marks: 2, diff: 2,
      stem: "Selby Printers has profit before tax of $54,000, after finance costs of $9,000. Income tax is $12,000. What is its interest cover?",
      options: ["6.0 times", "4.7 times", "0.14 times", "7.0 times"],
      answer: 3,
      wrong: { 0: "This uses profit before tax, which is already after interest: $54,000 ÷ $9,000.", 1: "This uses profit after tax: $42,000 ÷ $9,000.", 2: "This is the ratio upside down: $9,000 ÷ $63,000." },
      why: "Profit before interest and tax = $54,000 + $9,000 = $63,000. Interest cover = $63,000 ÷ $9,000 = 7.0 times.",
      rev: ['solve', 'fact']
    },
    {
      id: "i2b-11", o: "i2b", type: "num", marks: 2, diff: 2,
      stem: "Thirsk Logistics has revenue of $1,260,000, equity of $520,000, non-current liabilities of $180,000 and current liabilities of $95,000. Capital employed is equity plus non-current liabilities. What is its asset turnover? Give your answer to one decimal place.",
      answer: { value: 1.8, dp: 1, unit: "times" },
      steps: [
        "Capital employed = $520,000 + $180,000 = $700,000.",
        "Asset turnover = $1,260,000 ÷ $700,000 = 1.8 times."
      ],
      why: "Asset turnover divides revenue by capital employed; current liabilities are not part of capital employed.",
      rev: ['solve', 'fact']
    },
    {
      id: "i2b-12", o: "i2b", type: "match", marks: 2, diff: 1,
      stem: "Which kind of ratio is each of the following?",
      rows: ["Quick ratio", "Interest cover", "Inventory holding period", "Receivables collection period"],
      cols: ["Liquidity", "Efficiency", "Financial position"],
      answer: [0, 2, 1, 1],
      why: "The quick ratio tests short-term liquidity; working capital periods measure how efficiently inventory and receivables are managed; interest cover, like gearing, describes long-term financial position and risk.",
      rev: ['solve', 'fact']
    },
    {
      id: "i2b-13", o: "i2b", type: "mc", marks: 2, diff: 1,
      stem: "The quick ratio leaves out ________, because it is the current asset furthest from being turned into cash. Which word(s) correctly complete this sentence?",
      options: ["trade receivables", "cash at bank", "the bank overdraft", "inventory"],
      answer: 3,
      wrong: { 0: "Receivables are included: they become cash when customers pay.", 1: "Cash is the most liquid asset of all and is always included.", 2: "An overdraft is a current liability, and it stays in the denominator." },
      why: "Inventory must first be sold and then the cash collected, so the quick (acid test) ratio leaves it out.",
      rev: ['solve', 'fact']
    },
    {
      id: "i2b-14", o: "i2b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following would lengthen a company's receivables collection period, all else being equal?",
      options: [
        "Allowing customers 60 days' credit instead of 30",
        "Offering a discount to customers who pay early",
        "Writing off a large irrecoverable debt",
        "Customers paying more slowly in a recession",
        "A rise in cash sales, with credit sales unchanged"
      ],
      answer: [0, 3],
      wrong: { 1: "An early settlement discount encourages faster payment, shortening the period.", 2: "Writing off a debt lowers receivables, shortening the period.", 4: "The period uses credit sales, so more cash sales do not change it." },
      why: "The collection period lengthens when receivables grow relative to credit sales: longer credit terms or slower payers both do that.",
      rev: ['solve', 'fact']
    },
    {
      id: "i2b-15", o: "i2b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about liquidity and position ratios true or false?",
      rows: [
        "A bank overdraft is included in current liabilities for the current ratio.",
        "Inventory days are calculated using revenue.",
        "Interest cover uses profit before tax.",
        "Gearing measures the share of long-term finance provided by debt."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "An overdraft is repayable on demand, so it is current. Inventory is at cost, so it is compared with cost of sales. Interest cover uses profit before interest and tax. Gearing compares debt with total long-term finance or equity.",
      rev: ['solve', 'fact']
    },

    // i2c: how ratios relate to one another
    {
      id: "i2c-01", o: "i2c", type: "num", marks: 2, diff: 1,
      stem: "Ulverston Foods has an operating profit margin of 12% and an asset turnover of 1.5 times, both using capital employed of equity plus non-current liabilities. What is its ROCE? Give your answer as a percentage to one decimal place.",
      answer: { value: 18, dp: 1, unit: "%" },
      steps: [
        "ROCE = operating profit margin x asset turnover.",
        "12% x 1.5 = 18.0%."
      ],
      why: "PBIT/revenue x revenue/capital employed = PBIT/capital employed, so the margin times the asset turnover gives ROCE.",
      rev: ['solve', 'fact']
    },
    {
      id: "i2c-02", o: "i2c", type: "mc", marks: 2, diff: 2,
      stem: "Varley Homeware has a ROCE of 15% and an operating profit margin of 6%. What is its asset turnover?",
      options: ["0.4 times", "2.5 times", "9.0 times", "0.9 times"],
      answer: 1,
      wrong: { 0: "This divides the margin by ROCE: the relationship upside down.", 2: "This subtracts the margin from ROCE; the two are multiplied, not added.", 3: "This multiplies the two figures together instead of dividing ROCE by the margin." },
      why: "ROCE = margin x asset turnover, so asset turnover = 15% ÷ 6% = 2.5 times.",
      rev: ['solve', 'fact']
    },
    {
      id: "i2c-03", o: "i2c", type: "num", marks: 2, diff: 2,
      stem: "Wetherby Supplies holds inventory for 48 days, collects from customers in 41 days and pays suppliers in 37 days. How long is its working capital (cash operating) cycle, in days?",
      answer: { value: 52, dp: 0, unit: "days" },
      steps: [
        "Working capital cycle = inventory days + receivables days - payables days.",
        "48 + 41 - 37 = 52 days."
      ],
      why: "Cash is tied up while goods are held and while customers owe money, less the time suppliers wait to be paid.",
      rev: ['solve', 'fact']
    },
    {
      id: "i2c-04", o: "i2c", type: "mc", marks: 2, diff: 2,
      stem: "Yeadon Furniture has a current ratio of 2.2:1 but a quick ratio of 0.5:1. What does the difference between the two ratios show?",
      options: [
        "Most of its current assets are inventory",
        "Most of its current assets are trade receivables",
        "Its current liabilities are mostly a bank overdraft",
        "It has more long-term debt than equity"
      ],
      answer: 0,
      wrong: { 1: "Receivables are in both ratios, so they cannot explain the gap.", 2: "Current liabilities are the denominator of both ratios, so their make-up does not create the gap.", 3: "Long-term debt is in neither ratio." },
      why: "The only difference between the two ratios is inventory, which the quick ratio leaves out; a wide gap means liquidity depends on selling inventory.",
      rev: ['solve', 'fact']
    },
    {
      id: "i2c-05", o: "i2c", type: "match", marks: 2, diff: 3,
      stem: "Zennor Marine has a current ratio of 1.6:1. What effect would each transaction have on that ratio?",
      rows: ["Paying a trade payable from the bank balance", "Buying inventory on credit", "Receiving cash from a credit customer", "Buying inventory for cash"],
      cols: ["Increase", "Decrease", "No change"],
      answer: [0, 1, 2, 2],
      why: "With a ratio above 1, taking the same amount off both sides raises it, and adding to both lowers it. Collecting a receivable or buying inventory for cash swaps one current asset for another.",
      rev: ['solve', 'fact']
    },
    {
      id: "i2c-06", o: "i2c", type: "match", marks: 2, diff: 3,
      stem: "Abbotsley Crafts has a quick ratio of 0.8:1. What effect would each transaction have on that ratio?",
      rows: ["Buying inventory for cash", "Selling inventory on credit at a profit", "Receiving cash from a credit customer", "Paying a trade payable from the bank balance"],
      cols: ["Increase", "Decrease", "No change"],
      answer: [1, 0, 2, 1],
      why: "Cash spent on inventory leaves the quick assets. A sale at a profit adds receivables worth more than the inventory given up. A collection swaps one quick asset for another. With a ratio below 1, taking the same amount off both sides lowers it.",
      rev: ['solve', 'fact']
    },
    {
      id: "i2c-07", o: "i2c", type: "mc", marks: 2, diff: 2,
      stem: "Bexley Opticians earns a gross profit margin of 37.5%. What is its mark-up on cost?",
      options: ["37.5%", "27.3%", "60.0%", "62.5%"],
      answer: 2,
      wrong: { 0: "This treats the margin as if it were the mark-up.", 1: "This applies the margin formula to the margin: 37.5 ÷ 137.5, the wrong direction.", 3: "This is cost of sales as a percentage of revenue: 100% - 37.5%." },
      why: "Mark-up = margin ÷ (100 - margin) = 37.5 ÷ 62.5 = 60%. Revenue of $100 has cost of $62.50 and profit of $37.50.",
      rev: ['solve', 'fact']
    },
    {
      id: "i2c-08", o: "i2c", type: "mc", marks: 2, diff: 2,
      stem: "Carlton Bus Company takes out a large new long-term loan to buy vehicles. Its operating profit does not change in the year. What would you expect to happen to its gearing and interest cover?",
      options: [
        "Gearing rises and interest cover falls",
        "Gearing rises and interest cover rises",
        "Gearing falls and interest cover falls",
        "Gearing falls and interest cover rises"
      ],
      answer: 0,
      wrong: { 1: "More debt brings more interest, so with operating profit unchanged, cover falls.", 2: "More long-term debt raises gearing, not lowers it.", 3: "Both effects are the wrong way round." },
      why: "Extra debt raises the debt share of long-term finance. The interest on it raises finance costs, so the same PBIT covers them fewer times.",
      rev: ['solve', 'fact']
    },
    {
      id: "i2c-09", o: "i2c", type: "mr", marks: 2, diff: 3,
      stem: "Denby Pottery's ROCE fell this year, but its operating profit margin did not change. Which TWO of the following could explain this?",
      options: [
        "A new kiln bought just before the year end with a new long-term loan, not yet in use",
        "A higher interest rate on its bank loan",
        "A 5% cut in selling prices with costs unchanged",
        "A revaluation of its freehold premises at the year end",
        "Higher revenue from the same assets"
      ],
      answer: [0, 3],
      wrong: { 1: "ROCE uses profit before interest, and interest alone does not change capital employed.", 2: "A price cut with unchanged costs would lower the margin, which did not change.", 4: "More revenue from the same assets raises asset turnover and so ROCE." },
      why: "With the margin unchanged, ROCE falls only if asset turnover falls: capital employed grew without more revenue, as with an idle new asset financed by new long-term debt or a revaluation that raises equity.",
      rev: ['solve', 'fact']
    },
    {
      id: "i2c-10", o: "i2c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: Two companies with the same ROCE must have the same operating profit margin. 2: A company can raise its ROCE by making more sales from the same capital employed at the same margin. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false: the same ROCE can come from a high margin with low turnover or the reverse.", 2: "Statement 1 is false, so both cannot be correct.", 3: "Statement 2 is true: higher asset turnover at the same margin raises ROCE." },
      why: "ROCE = margin x asset turnover. Many mixes give the same ROCE, and raising turnover while the margin holds raises ROCE.",
      rev: ['solve', 'fact']
    },
    {
      id: "i2c-11", o: "i2c", type: "mc", marks: 2, diff: 2,
      stem: "Eastleigh Fabrics' current ratio rose from 1.4:1 to 1.9:1. Its receivables collection period rose from 35 to 62 days and its cash balance fell. What is the most reasonable conclusion?",
      options: [
        "Its liquidity has clearly improved",
        "The rise reflects slower collection, not better liquidity",
        "It has repaid most of its trade payables",
        "Its inventory has been sold more quickly"
      ],
      answer: 1,
      wrong: { 0: "The higher ratio comes from money stuck with customers while cash fell, which is not better liquidity.", 2: "Nothing in the facts points to lower payables; the rise is explained by higher receivables.", 3: "Faster inventory sales would lower inventory; the facts point to receivables." },
      why: "Slower collection builds up receivables, which raises current assets and the current ratio even as cash falls. A higher current ratio is not always good news.",
      rev: ['solve', 'fact']
    },
    {
      id: "i2c-12", o: "i2c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about how ratios relate true or false?",
      rows: [
        "Operating profit margin multiplied by asset turnover gives ROCE.",
        "The gap between the current and quick ratios is caused by receivables.",
        "Longer payables days shorten the working capital cycle.",
        "Higher gearing usually goes with higher interest cover."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "PBIT/revenue x revenue/capital employed = ROCE. Inventory, not receivables, separates the two liquidity ratios. Payables days are deducted in the cycle. More debt means more interest, so cover usually falls.",
      rev: ['solve', 'fact']
    },
    {
      id: "i2c-13", o: "i2c", type: "num", marks: 2, diff: 2,
      stem: "Fairford Gyms has a ROCE of 21% and an asset turnover of 1.4 times, both using capital employed of equity plus non-current liabilities. What is its operating profit margin? Give your answer as a percentage to one decimal place.",
      answer: { value: 15, dp: 1, unit: "%" },
      steps: [
        "ROCE = operating profit margin x asset turnover, so margin = ROCE ÷ asset turnover.",
        "21% ÷ 1.4 = 15.0%."
      ],
      why: "Rearranging ROCE = margin x asset turnover gives margin = ROCE ÷ asset turnover.",
      rev: ['solve', 'fact']
    },
    {
      id: "i2c-14", o: "i2c", type: "mc", marks: 2, diff: 1,
      stem: "If a company's payables payment period lengthens while its inventory and receivables periods stay the same, its working capital cycle ________. Which word(s) correctly complete this sentence?",
      options: ["lengthens", "stays the same", "shortens", "doubles"],
      answer: 2,
      wrong: { 0: "Payables days are deducted, so more of them shortens the cycle.", 1: "One of the three periods has changed, so the cycle changes.", 3: "The cycle falls by the extra payables days; nothing doubles it." },
      why: "Working capital cycle = inventory days + receivables days - payables days, so longer supplier credit shortens it.",
      rev: ['solve', 'fact']
    },
    {
      id: "i2c-15", o: "i2c", type: "mc", marks: 2, diff: 3,
      stem: "Glenrothes Outdoor's ROCE is 16%. Its revenue is $1,200,000 and capital employed, equity plus non-current liabilities, is $600,000. What is its operating profit margin?",
      options: ["32.0%", "8.0%", "16.0%", "50.0%"],
      answer: 1,
      wrong: { 0: "This multiplies ROCE by the asset turnover instead of dividing.", 2: "This takes ROCE as the margin, as if asset turnover were 1.", 3: "This is capital employed ÷ revenue, the inverse of asset turnover, not a margin." },
      why: "Asset turnover = $1,200,000 ÷ $600,000 = 2 times. Margin = ROCE ÷ asset turnover = 16% ÷ 2 = 8.0%. Check: PBIT = 16% x $600,000 = $96,000, and $96,000 ÷ $1,200,000 = 8%.",
      rev: ['solve', 'fact']
    },
    {
      id: "i2b-16", o: "i2b", type: "num", marks: 2, diff: 1,
      stem: "Ines Calloway, the credit controller of Harlow Cables Ltd, wants to know how long customers are taking to pay. In the year to 31 December 20X8 Harlow's credit sales were $730,000, and its trade receivables at 31 December 20X8 were $96,000. All sales are on credit. What is Harlow's receivables collection period for 20X8, using a 365-day year? Give your answer in days to the nearest whole day.",
      answer: { value: 48, dp: 0, unit: "days" },
      steps: [
        "Receivables collection period = trade receivables / credit sales x 365.",
        "$96,000 / $730,000 = 0.13151.",
        "0.13151 x 365 = 48.0 days."
      ],
      why: "The receivables collection period measures how many days of credit sales are still unpaid at the year end: receivables divided by credit sales, times 365.",
      rev: ["solve", "fact"]
    },
    {
      id: "i2a-16", o: "i2a", type: "num", marks: 2, diff: 2,
      stem: "Penwith Ltd's directors are comparing the return the company earns on its long-term funds with the 12% interest rate on a new loan they have been offered. For the year to 31 March 20X9 its profit from operations was $84,000. At 31 March 20X9 its equity was $310,000, its long-term loan $110,000 and its current liabilities $45,000. What is Penwith Ltd's return on capital employed? Give your answer as a percentage to one decimal place.",
      answer: { value: 20, dp: 1, unit: "%" },
      steps: [
        "Capital employed = equity + non-current liabilities = $310,000 + $110,000 = $420,000.",
        "ROCE = profit from operations / capital employed = $84,000 / $420,000 = 0.200.",
        "0.200 x 100 = 20.0%.",
        "Current liabilities are not part of capital employed: adding them would give $84,000 / $465,000 = 18.1%."
      ],
      why: "ROCE compares profit before interest and tax with the long-term capital that earns it: equity plus non-current liabilities. Current liabilities are left out.",
      rev: ["solve", "fact"]
    },
    {
      id: "i2c-16", o: "i2c", type: "mc", marks: 2, diff: 2,
      stem: "Kelso Ltd's managing director, Rowan, notices that its return on capital employed fell from 18% in 20X7 to 15% in 20X8, although its operating profit margin was 10% in both years. She wants to know how hard the company's capital was working in 20X8. What was Kelso Ltd's asset turnover for 20X8?",
      options: [
        "1.8 times",
        "0.67 times",
        "5.0 times",
        "1.5 times"
      ],
      answer: 3,
      wrong: { 0: "This is the 20X7 asset turnover (18% / 10%), not 20X8's.", 1: "This divides the margin by ROCE; asset turnover is ROCE divided by the margin.", 2: "This subtracts the margin from ROCE; the ratios multiply, they do not add." },
      why: "ROCE = operating profit margin x asset turnover, so asset turnover = ROCE / margin = 15% / 10% = 1.5 times. With the margin unchanged, the fall in ROCE came from capital producing less revenue.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: []
};
