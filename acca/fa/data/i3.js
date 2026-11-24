// ACCA FA part I3: Analysis of financial statements. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FA_DATA = window.ACCA_FA_DATA || {}).i3 = {
  lessons: {
    i3a: {
      cap: "Reading the ratios",
      tldr: "Work out the ratios for each year, compare them, then explain each change from what happened in the business.",
      icon: "search",
      points: [
        { h: "Calculate, then compare", t: "A ratio means little alone. Compare it with **the previous year**, with **similar businesses** or an **industry average**, and with any target or budget, using the same definitions each time." },
        { h: "Gross margin changes", t: "A gross margin moves with **selling prices**, **purchase costs**, the **sales mix** and inventory errors. Price cuts to win sales or supplier rises not passed on lower it." },
        { h: "Operating margin changes", t: "If the operating margin falls more than the gross margin, **operating expenses** grew faster than revenue: new staff, higher rent, more irrecoverable debts or heavier depreciation." },
        { h: "Capital employed changes", t: "ROCE and asset turnover fall when capital grows without profit yet: **assets bought late in the year**, a **revaluation** that raises equity, or new finance not yet invested." },
        { h: "Working capital changes", t: "Longer receivables days may mean **looser credit control** or new terms; longer inventory days may mean **slow-moving or obsolete** lines; longer payables days may mean **cash shortage**." },
        { h: "Financing changes", t: "A new loan raises **gearing** and finance costs and lowers **interest cover**; a share issue or retained profits lower gearing. Check the statements for new debt or shares." },
        { h: "Link the ratios", t: "Read ratios together: rising inventory days with a falling gross margin hints at discounting old stock; a rising current ratio with longer receivables days is not better liquidity." }
      ],
      visual: {
        kind: "flow", title: "From figures to findings",
        steps: [
          { h: "Calculate", t: "The same ratios, same definitions, each year" },
          { h: "Compare", t: "Prior year, industry average, competitors" },
          { h: "Explain", t: "Link each change to events in the business" },
          { h: "Conclude", t: "What it means for the user" }
        ]
      },
      terms: [
        { t: "Trend analysis", d: "Comparing a business's ratios over several years to see the direction of change." },
        { t: "Industry average", d: "Typical ratios of businesses in the same sector, used as a benchmark." },
        { t: "Overtrading", d: "Growing sales faster than the working capital available can support, leading to a cash shortage." },
        { t: "Percentage point", d: "The difference between two percentages, such as 14% to 16% being a change of 2 points." }
      ],
      example: {
        scenario: "Holbrook Cycles: revenue rose from $500,000 to $650,000 and gross profit from $175,000 to $195,000. Trade receivables rose from $41,000 to $71,000. All sales are on credit; use a year of 365 days.",
        steps: [
          "Gross margin 20X7 = $175,000 ÷ $500,000 = 35.0%; 20X8 = $195,000 ÷ $650,000 = 30.0%.",
          "Receivables days 20X7 = $41,000 ÷ $500,000 x 365 = 30 days; 20X8 = $71,000 ÷ $650,000 x 365 = 40 days.",
          "Revenue grew 30%, but each $1 of sales earned less gross profit: prices may have been cut to win the growth.",
          "Customers are also taking 10 days longer to pay: longer credit may have been offered to new customers.",
          "Together: growth bought with lower prices and easier credit, which squeezes both profit and cash."
        ],
        answer: "Sales growth came at a cost: a gross margin down 5 points and a collection period 10 days longer."
      },
      traps: [
        { wrong: "Higher revenue means better results.", right: "Check margins and working capital: growth can lower profit per $1 and drain cash." },
        { wrong: "Delivery costs affect gross margin.", right: "Distribution costs are below gross profit; they affect the operating margin." },
        { wrong: "A lower ROCE always means worse management.", right: "New assets bought late in the year, or a revaluation, raise capital before profit follows." },
        { wrong: "A ratio change explains itself.", right: "Say what caused it, using what you know about the business." }
      ],
      check: {
        q: "A company's receivables collection period rose from 30 to 45 days. Which is the most likely reading?",
        options: ["Customers are paying more slowly", "Customers are paying more quickly", "Suppliers are being paid more slowly"],
        answer: 0,
        why: "A longer collection period means receivables are higher relative to credit sales: customers take longer to pay."
      }
    },
    i3b: {
      cap: "Sound conclusions",
      tldr: "Draw conclusions that fit the user's decision, back them with ratios and causes, and say where the figures may mislead.",
      icon: "flag",
      points: [
        { h: "Know the user", t: "A **lender** looks at gearing, interest cover and liquidity; a **supplier** at liquidity and payment periods; an **investor** at profitability and returns. Aim the conclusion at the decision they face." },
        { h: "Shape of a good report", t: "State the main findings first, give the **ratios that support them**, explain the **likely causes**, and end with what the user should do or check. Use plain words, not jargon." },
        { h: "One date only", t: "The statement of financial position shows **one day**. A seasonal business or a year end chosen when inventory is low may give ratios that are not typical of the year." },
        { h: "Window dressing", t: "Transactions timed around the year end, such as paying suppliers just before it or chasing customers hard, can **flatter ratios** without changing the business." },
        { h: "Different policies", t: "Businesses may use **different accounting policies** and estimates: one revalues property and another uses cost; depreciation lives differ. Their ratios are then not like for like." },
        { h: "Historical cost and inflation", t: "Assets at old historical cost make capital employed look small and ROCE look high. Inflation also distorts comparisons between years." },
        { h: "Different businesses", t: "Ratios differ by **industry** and business model: a supermarket's low current ratio is normal, and a cash-only trader has almost no receivables. Compare like with like." },
        { h: "Ratios raise questions", t: "Ratios point to **where to look**; they rarely prove a cause alone. Non-financial facts, such as a new competitor or a strike, complete the picture." }
      ],
      visual: {
        kind: "compare", title: "Limits of ratio analysis",
        cols: ["Why it misleads", "What to do"],
        rows: [
          { h: "One year-end date", cells: ["Seasonal peaks or troughs", "Use averages, ask about seasons"] },
          { h: "Accounting policies", cells: ["Revaluation or depreciation choices differ", "Read the policies note"] },
          { h: "Historical cost", cells: ["Old assets make ROCE look high", "Allow for asset age"] },
          { h: "Industry differences", cells: ["Normal ratios vary by sector", "Compare with similar businesses"] },
          { h: "Window dressing", cells: ["Year-end timing flatters ratios", "Look at events after year end"] }
        ]
      },
      terms: [
        { t: "Window dressing", d: "Arranging transactions around the year end so the financial statements look better than the usual position." },
        { t: "Benchmark", d: "A standard to compare ratios with, such as last year, a competitor or an industry average." },
        { t: "Like-for-like comparison", d: "A comparison between figures prepared on the same basis, so differences reflect performance rather than accounting choices." }
      ],
      example: {
        scenario: "A bank is asked for a five-year loan by Ironbridge Signs. Gearing (debt ÷ (debt + equity)) has risen from 20% to 45%, interest cover has fallen from 9 times to 3 times, and the quick ratio is 0.6:1 against 1.1:1 last year.",
        steps: [
          "Identify the user and decision: a lender judging whether it will be repaid with interest.",
          "Gearing up from 20% to 45%: much more of the finance is already debt.",
          "Interest cover down from 9 to 3 times: profit gives far less room to pay interest.",
          "Quick ratio down from 1.1 to 0.6: less cash and receivables to meet short-term debts.",
          "Caveat: a single year end; ask for cash flow forecasts and the reason for the extra borrowing.",
          "Conclusion: the risk to a new lender has risen sharply; any loan would need security or tighter terms."
        ],
        answer: "Tell the bank plainly that the company's ability to carry more debt has weakened, show the three ratios, and name what to ask for before lending."
      },
      traps: [
        { wrong: "The ratios prove what caused a change.", right: "They point to possible causes that need other evidence." },
        { wrong: "Any two companies can be compared directly.", right: "Industry, size, policies and year ends must be similar." },
        { wrong: "A report should list every ratio.", right: "It should pick the ratios that matter to the user's decision." },
        { wrong: "Year-end figures show the whole year.", right: "They show one date, which may be untypical." }
      ],
      check: {
        q: "Which user would be MOST interested in a company's interest cover and gearing?",
        options: ["A customer buying one product", "A bank considering a loan", "An employee choosing a holiday date"],
        answer: 1,
        why: "A lender needs to know whether the business can carry and pay for more debt, which gearing and interest cover show."
      }
    }
  },
  questions: [
    // i3a: calculating and interpreting
    {
      id: "i3a-01", o: "i3a", type: "mr", marks: 2, diff: 2,
      stem: "Jesmond Wines' gross profit margin fell from 34% to 29%. Which TWO of the following could explain the fall?",
      options: [
        "Selling prices were cut to win market share",
        "Delivery costs to customers rose sharply",
        "A supplier price rise was not passed on to customers",
        "More customer debts were written off as irrecoverable",
        "Closing inventory was overvalued in error"
      ],
      answer: [0, 2],
      wrong: { 1: "Delivery costs are distribution costs, deducted after gross profit.", 3: "Irrecoverable debts are an operating expense below gross profit.", 4: "Overstated closing inventory lowers cost of sales and so raises the gross margin." },
      why: "Gross margin falls when selling prices fall relative to the cost of goods sold, or when that cost rises without a matching price rise.",
      rev: ['solve', 'fact']
    },
    {
      id: "i3a-02", o: "i3a", type: "mc", marks: 2, diff: 2,
      stem: "Using year-end receivables, credit sales and a year of 365 days, which statement about Kelso Timber's receivables collection period is correct?",
      table: { caption: "Kelso Timber: extracts", head: ["Item", "20X7 ($)", "20X8 ($)"], rows: [["Credit sales", "365,000", "438,000"], ["Trade receivables at the year end", "40,000", "60,000"]] },
      options: [
        "It fell from 50 to 40 days, so credit control has improved",
        "It is unchanged, as receivables rose in line with sales",
        "It rose from 40 to 50 days, so customers are paying faster",
        "It rose from 40 to 50 days, so customers are paying slower"
      ],
      answer: 3,
      wrong: { 0: "This swaps the two years: 20X8 is the later, longer period.", 1: "Receivables rose by 50% but sales by only 20%, so the period lengthened.", 2: "The figures are right, but a longer period means customers take longer to pay." },
      why: "20X7: $40,000 ÷ $365,000 x 365 = 40 days. 20X8: $60,000 ÷ $438,000 x 365 = 50 days. Customers now take 10 days longer to pay on average.",
      rev: ['solve', 'fact']
    },
    {
      id: "i3a-03", o: "i3a", type: "num", marks: 2, diff: 3,
      stem: "Using capital employed of equity plus non-current liabilities, by how many percentage points did Lindley Glass's ROCE fall from 20X7 to 20X8? Give your answer to one decimal place.",
      table: { caption: "Lindley Glass: extracts", head: ["Item", "20X7 ($)", "20X8 ($)"], rows: [["Profit before interest and tax", "96,000", "109,200"], ["Equity", "480,000", "560,000"], ["Non-current liabilities", "120,000", "220,000"], ["Current liabilities", "75,000", "88,000"]] },
      answer: { value: 2, dp: 1, unit: "points" },
      steps: [
        "20X7: capital employed = $480,000 + $120,000 = $600,000; ROCE = $96,000 ÷ $600,000 = 16.0%.",
        "20X8: capital employed = $560,000 + $220,000 = $780,000; ROCE = $109,200 ÷ $780,000 = 14.0%.",
        "Fall = 16.0 - 14.0 = 2.0 percentage points."
      ],
      why: "Profit rose 13.75%, but capital employed rose 30%, so the return on each $1 of capital fell, perhaps because new finance has not yet earned a full year's profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "i3a-04", o: "i3a", type: "mc", marks: 2, diff: 2,
      stem: "After taking out a large bank loan, Morden Studios' interest cover fell from 8 times to 3 times, while its operating profit stayed about the same. What is the most reasonable interpretation?",
      options: [
        "Its operating performance has got much worse than last year",
        "Its liquidity has improved because of the loan cash",
        "Its profit now leaves little room to pay interest",
        "Its gross profit margin must have fallen"
      ],
      answer: 2,
      wrong: { 0: "Operating profit is about the same; the change comes from finance costs, not operations.", 1: "Interest cover says nothing about liquidity, and the loan cash may already be spent.", 3: "Interest cover uses profit before interest; nothing shows a change in gross margin." },
      why: "With PBIT unchanged, a fall in cover means finance costs have risen sharply: a fall in profit would now put interest payments at risk, so lenders and shareholders face more risk.",
      rev: ['solve', 'fact']
    },
    {
      id: "i3a-05", o: "i3a", type: "match", marks: 2, diff: 2,
      stem: "For each change in Nairn Foods' ratios, does it point to an improvement or a concern?",
      rows: [
        "Inventory days on its fresh produce rose from 6 to 15",
        "Payables days rose from 30 to 75, where supplier terms are 30 days",
        "Interest cover rose from 3 times to 7 times",
        "Gross profit margin rose with no change in pricing policy, after a cheaper supplier was found"
      ],
      cols: ["Improvement", "Concern"],
      answer: [1, 1, 0, 0],
      why: "Perishable goods held longer risk spoiling. Paying well beyond terms risks losing supply and suggests a cash shortage. Higher cover means interest is safer. Cheaper purchases widen the gross margin.",
      rev: ['solve', 'fact']
    },
    {
      id: "i3a-06", o: "i3a", type: "mc", marks: 2, diff: 2,
      stem: "Oxley Supermarkets has a current ratio of 0.6:1 that has been steady for five years. What is the best interpretation?",
      options: [
        "It is about to fail and cannot pay its debts",
        "It is normal for its type of business",
        "It shows inventory is held far too long",
        "It means the company is highly geared"
      ],
      answer: 1,
      wrong: { 0: "A steady ratio over years, in a business paid in cash daily, does not point to failure.", 2: "Fast-selling inventory gives a low current ratio, not a sign of slow stock.", 3: "Gearing concerns long-term debt, which the current ratio does not measure." },
      why: "A supermarket is paid in cash at once, sells inventory quickly and buys on credit, so its current liabilities can exceed its current assets safely. Ratios must be judged against the industry.",
      rev: ['solve', 'fact']
    },
    {
      id: "i3a-07", o: "i3a", type: "num", marks: 2, diff: 2,
      stem: "Using gearing = long-term debt ÷ (long-term debt + equity) x 100, what is Pinner Coaches' gearing at the end of 20X8? Give your answer as a percentage to one decimal place.",
      table: { caption: "Pinner Coaches: statement of financial position extract, 20X8", head: ["Item", "$"], rows: [["Share capital", "100,000"], ["Retained earnings", "275,000"], ["Bank loan repayable in 20Y3", "240,000"], ["Trade payables", "36,000"], ["Bank overdraft", "14,000"]] },
      answer: { value: 39, dp: 1, unit: "%" },
      steps: [
        "Equity = $100,000 + $275,000 = $375,000.",
        "Long-term debt = $240,000 (payables and the overdraft are current liabilities).",
        "Gearing = $240,000 ÷ ($240,000 + $375,000) x 100 = 39.0%."
      ],
      why: "Under the definition given, only long-term debt is counted, compared with total long-term finance.",
      rev: ['solve', 'fact']
    },
    {
      id: "i3a-08", o: "i3a", type: "mc", marks: 2, diff: 3,
      stem: "On the last day of the year, Quarry Bank Hotels revalued its land upwards. ROCE uses capital employed of equity plus non-current liabilities, and gearing is long-term debt ÷ equity. What is the effect on this year's ratios?",
      options: [
        "ROCE falls and gearing falls",
        "ROCE falls and gearing rises",
        "ROCE rises and gearing falls",
        "ROCE is unchanged and gearing falls"
      ],
      answer: 0,
      wrong: { 1: "The surplus raises equity, the denominator of gearing, so gearing falls.", 2: "Profit is unchanged while capital employed rises, so ROCE falls.", 3: "The revaluation surplus is part of equity and so of capital employed, so ROCE changes." },
      why: "The revaluation surplus adds to equity. Capital employed rises with profit unchanged, so ROCE falls; debt is now a smaller share of equity, so gearing falls.",
      rev: ['solve', 'fact']
    },
    {
      id: "i3a-09", o: "i3a", type: "mc", marks: 2, diff: 2,
      stem: "Rothley Mills issued new shares for cash at its year end and used all the cash to repay a long-term bank loan. What effect will this have on its gearing now and on its interest cover next year, if operating profit stays the same?",
      options: [
        "Gearing rises; interest cover falls",
        "Gearing falls; interest cover falls",
        "Gearing falls; interest cover rises",
        "Gearing is unchanged; interest cover rises"
      ],
      answer: 2,
      wrong: { 0: "Debt has been replaced by equity, so gearing falls and interest cover rises.", 1: "With less debt there is less interest next year, so cover rises.", 3: "Debt fell and equity rose, so gearing changes." },
      why: "Replacing debt with equity lowers gearing. Next year there is less interest to pay from the same profit, so interest cover rises.",
      rev: ['solve', 'fact']
    },
    {
      id: "i3a-10", o: "i3a", type: "match", marks: 2, diff: 3,
      stem: "On the last day of its year, Sandown Packaging bought new machinery financed by a new loan, repayable in one sum in five years and paid straight to the supplier. The machine made nothing this year. Capital employed is equity plus non-current liabilities. What is the effect on each of this year's ratios?",
      rows: ["ROCE", "Gearing", "Current ratio", "Asset turnover"],
      cols: ["Increase", "Decrease", "No change"],
      answer: [1, 0, 2, 1],
      why: "Profit and revenue are unchanged but capital employed rises by the new loan, so ROCE and asset turnover fall. More long-term debt raises gearing. No cash or current item moved, so the current ratio is unchanged.",
      rev: ['solve', 'fact']
    },
    {
      id: "i3a-11", o: "i3a", type: "mc", marks: 2, diff: 2,
      stem: "Tilbury Paints' receivables collection period fell from 52 days to 38 days, while credit sales were steady through the year. What is the MOST likely explanation?",
      options: [
        "Credit terms were extended from 30 to 60 days",
        "Large credit sales were made in the last month of the year",
        "The allowance for receivables was reduced",
        "A discount was offered for payment within 10 days"
      ],
      answer: 3,
      wrong: { 0: "Longer credit terms would lengthen the period, not shorten it.", 1: "Heavy sales just before the year end raise year-end receivables and lengthen the period.", 2: "A lower allowance raises net receivables, which lengthens the period." },
      why: "An early settlement discount encourages customers to pay sooner, so less is owed at the year end relative to credit sales.",
      rev: ['solve', 'fact']
    },
    {
      id: "i3a-12", o: "i3a", type: "mc", marks: 2, diff: 3,
      stem: "Uffington Fashions' inventory holding period rose from 45 to 80 days while its gross profit margin fell from 48% to 39%. What does this combination MOST suggest?",
      options: [
        "Slow lines are being sold off cheaply",
        "Suppliers have raised prices, so less inventory is being bought",
        "Customers are paying more slowly than before",
        "The company has repaid a large part of its long-term debt"
      ],
      answer: 0,
      wrong: { 1: "Buying less would lower inventory and shorten the holding period.", 2: "Customer payment is shown by receivables days, not by inventory or margin.", 3: "Debt repayment affects gearing, not inventory days or gross margin." },
      why: "Inventory piling up while margins shrink points to goods that do not sell at full price; such items may be worth less than cost and need writing down to net realisable value.",
      rev: ['solve', 'fact']
    },
    {
      id: "i3a-13", o: "i3a", type: "num", marks: 2, diff: 1,
      stem: "Ventnor Toys has closing inventory of $58,000 and cost of sales of $412,000 for the year. Using closing inventory and a year of 365 days, what is its inventory holding period? Give your answer to the nearest whole day.",
      answer: { value: 51, dp: 0, unit: "days" },
      steps: [
        "Inventory holding period = inventory ÷ cost of sales x 365.",
        "$58,000 ÷ $412,000 x 365 = 51.4 days, which is 51 days."
      ],
      why: "Inventory is compared with cost of sales, both at cost, to give the average number of days goods are held before sale.",
      rev: ['solve', 'fact']
    },
    {
      id: "i3a-14", o: "i3a", type: "mc", marks: 2, diff: 2,
      stem: "Which statement about Wexford Tools' liquidity is correct?",
      table: { caption: "Wexford Tools: extracts", head: ["Item", "20X7 ($)", "20X8 ($)"], rows: [["Inventory", "80,000", "130,000"], ["Total current assets", "180,000", "210,000"], ["Current liabilities", "100,000", "140,000"]] },
      options: [
        "The current ratio rose and the quick ratio fell",
        "Both ratios fell, the quick ratio by more",
        "The current ratio fell and the quick ratio was unchanged",
        "Both ratios rose as current assets grew"
      ],
      answer: 1,
      wrong: { 0: "The current ratio fell, from 1.80:1 to 1.50:1.", 2: "The quick ratio fell from 1.00:1 to 0.57:1.", 3: "Current liabilities grew faster than current assets, so both ratios fell." },
      why: "Current ratio: 180 ÷ 100 = 1.80 to 210 ÷ 140 = 1.50. Quick ratio: 100 ÷ 100 = 1.00 to 80 ÷ 140 = 0.57. The growth in current assets was nearly all inventory.",
      rev: ['solve', 'fact']
    },
    {
      id: "i3a-15", o: "i3a", type: "mc", marks: 2, diff: 3,
      stem: "Which statement correctly compares the two companies? Capital employed is equity plus non-current liabilities.",
      table: { caption: "Two retailers: extracts for the year", head: ["Item", "Yarrow Stores ($)", "Zeal Jewellers ($)"], rows: [["Revenue", "1,200,000", "450,000"], ["Profit before interest and tax", "60,000", "90,000"], ["Capital employed", "400,000", "750,000"]] },
      options: [
        "Zeal has the higher ROCE because its margin is higher",
        "Both have the same ROCE but different margins",
        "Yarrow has the higher ROCE despite its lower margin",
        "Yarrow has the lower ROCE because its margin is lower"
      ],
      answer: 2,
      wrong: { 0: "Zeal's margin is higher (20% against 5%), but its ROCE is lower: 12% against 15%.", 1: "ROCE differs: 15% for Yarrow and 12% for Zeal.", 3: "Yarrow's margin is lower, but its ROCE is higher thanks to asset turnover." },
      why: "Yarrow: margin 5%, asset turnover 3.0, ROCE 15%. Zeal: margin 20%, asset turnover 0.6, ROCE 12%. Yarrow works its capital much harder.",
      rev: ['solve', 'fact']
    },

    // i3b: drawing and presenting conclusions
    {
      id: "i3b-01", o: "i3b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are limitations of using ratios to compare two companies?",
      options: [
        "One may revalue its property while the other uses cost",
        "Ratios cannot be calculated for unincorporated businesses",
        "Assets bought years ago are shown at old historical costs",
        "Ratios can only be worked out from audited statements",
        "Ratios cannot compare businesses of different sizes"
      ],
      answer: [0, 2],
      wrong: { 1: "Ratios can be worked out for sole traders and partnerships from their own statements.", 3: "Ratios can be calculated from any statements, audited or not.", 4: "Comparing businesses of different sizes is a main benefit of ratios." },
      why: "Different accounting policies and old historical costs both change the figures without any change in performance, so the companies are not compared like for like.",
      rev: ['solve', 'fact']
    },
    {
      id: "i3b-02", o: "i3b", type: "mc", marks: 2, diff: 2,
      stem: "Abbeydale Toys sells most of its goods before Christmas and has a year end of 31 January. What is the MOST likely effect on its year-end ratios?",
      options: [
        "Inventory days will look unusually long",
        "Its gearing will look higher than usual",
        "Its gross margin will be overstated",
        "Liquidity will look unusually strong"
      ],
      answer: 3,
      wrong: { 0: "Inventory is at its lowest just after the selling season, so inventory days look short.", 1: "Gearing compares long-term debt and equity, which seasonal trade does not change at the year end.", 2: "The margin covers the whole year's trade, so the choice of year end does not overstate it." },
      why: "Just after its peak season, inventory is low and cash from Christmas sales is high, so the one-day position flatters liquidity compared with the rest of the year.",
      rev: ['solve', 'fact']
    },
    {
      id: "i3b-03", o: "i3b", type: "match", marks: 2, diff: 1,
      stem: "Which group of ratios would each user look at first?",
      rows: ["A bank deciding whether to lend for five years", "A supplier deciding whether to give 30 days' credit", "An investor deciding whether to buy shares"],
      cols: ["Gearing and interest cover", "Liquidity ratios", "Profitability ratios"],
      answer: [0, 1, 2],
      why: "A long-term lender asks whether more debt can be carried and its interest paid; a supplier asks whether the bill will be paid soon; an investor asks what return the business earns.",
      rev: ['solve', 'fact']
    },
    {
      id: "i3b-04", o: "i3b", type: "mc", marks: 2, diff: 1,
      stem: "Barnet Kitchens' gross profit margin is 28%. Which comparison would tell its directors MOST about whether this is a good result?",
      options: [
        "The margin of a national supermarket chain",
        "Similar kitchen fitters' margins this year",
        "The rate of inflation for the year",
        "Its own ROCE for the same year"
      ],
      answer: 1,
      wrong: { 0: "A supermarket is a different business with different normal margins.", 2: "Inflation is not a benchmark for a margin, which is already a percentage of sales.", 3: "ROCE is a different ratio; comparing it with a margin says nothing about whether the margin is good." },
      why: "A ratio is judged against a benchmark prepared on a similar basis: businesses in the same industry in the same period.",
      rev: ['solve', 'fact']
    },
    {
      id: "i3b-05", o: "i3b", type: "mc", marks: 2, diff: 1,
      stem: "Carys Bevan owns a florist's shop and is not an accountant. Her adviser has worked out ten ratios for two years. How should the adviser present the findings?",
      options: [
        "List all ten ratios for both years with no comment",
        "Show only the ratios that improved",
        "Explain the key changes, causes and actions",
        "Give the formulas for each ratio so she can check them"
      ],
      answer: 2,
      wrong: { 0: "Numbers without explanation leave a non-accountant unable to act.", 1: "Leaving out the bad news gives a misleading picture.", 3: "Formulas do not tell her what the results mean for her shop." },
      why: "A useful report is aimed at the user: it picks the changes that matter, explains them in plain words with likely causes, and says what to do or check next.",
      rev: ['solve', 'fact']
    },
    {
      id: "i3b-06", o: "i3b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the limits of ratio analysis true or false?",
      rows: [
        "Year-end figures may not be typical of the year as a whole.",
        "Ratios on their own prove why a change has happened.",
        "Different depreciation policies can make two companies' ROCE hard to compare.",
        "Comparing with the prior year removes the effect of inflation."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "A statement of financial position shows one date. Ratios show what changed, not why. Policy choices change profit and carrying amounts. Inflation changes figures between years, so it distorts year-on-year comparison.",
      rev: ['solve', 'fact']
    },
    {
      id: "i3b-07", o: "i3b", type: "mc", marks: 2, diff: 3,
      stem: "Consider these two statements. 1: A company that revalues its properties upwards will usually show a lower ROCE than an identical company using the cost model. 2: A company that bought its assets many years ago will tend to show a lower ROCE than a similar company with new assets. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: old assets at low historical cost make capital employed small and ROCE high.", 2: "Statement 2 is false, so both cannot be correct.", 3: "Statement 1 is true: the revaluation surplus raises capital employed and extra depreciation lowers profit." },
      why: "Revaluation raises capital employed and usually depreciation, lowering ROCE. Old, largely depreciated assets at historical cost make capital employed small, so ROCE tends to look higher, not lower.",
      rev: ['solve', 'fact']
    },
    {
      id: "i3b-08", o: "i3b", type: "mc", marks: 2, diff: 1,
      stem: "Dunbar Electrics has a current ratio of 1.2:1. Why is this hard to judge on its own?",
      options: [
        "It needs a trend or industry benchmark",
        "A current ratio must always be exactly 2:1",
        "The current ratio is not a liquidity ratio",
        "It can only be judged alongside the share price"
      ],
      answer: 0,
      wrong: { 1: "There is no single right figure; normal ratios differ by industry.", 2: "The current ratio is the main liquidity ratio.", 3: "The share price says nothing about whether short-term debts can be paid." },
      why: "A ratio becomes meaningful when compared with a benchmark: the trend over past years, competitors or an industry average.",
      rev: ['solve', 'fact']
    },
    {
      id: "i3b-09", o: "i3b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a limitation of ratio analysis?",
      options: [
        "Businesses may use different accounting policies",
        "Year-end figures may be affected by seasonal trade",
        "Ratios let businesses of different sizes be compared",
        "Historical costs may be well out of date by now"
      ],
      answer: 2,
      wrong: { 0: "Different policies make figures not like for like: a limitation.", 1: "A seasonal year end can give untypical figures: a limitation.", 3: "Old historical costs distort capital employed and ROCE: a limitation." },
      why: "Expressing results as ratios removes the effect of size, which is a main benefit of ratio analysis, not a limitation.",
      rev: ['solve', 'fact']
    },
    {
      id: "i3b-10", o: "i3b", type: "mc", marks: 2, diff: 2,
      stem: "Ravi Menon runs a wholesaler and is asked to give 60 days' credit to Eskdale Pianos. Eskdale's current ratio is 2.5:1, its quick ratio 0.4:1 and its inventory holding period 150 days. What should Ravi conclude?",
      options: [
        "Eskdale is very liquid and will pay on time",
        "Eskdale holds too little inventory to trade",
        "Eskdale's gearing is too high to give credit",
        "Payment depends on selling its inventory"
      ],
      answer: 3,
      wrong: { 0: "The high current ratio is mostly inventory that takes about five months to sell.", 1: "A 150-day holding period means a lot of inventory, not too little.", 2: "Gearing is not given; none of these ratios measures it." },
      why: "With a quick ratio of 0.4:1, most current assets are inventory. Held for 150 days, it turns into cash slowly, so payment to Ravi depends on those sales.",
      rev: ['solve', 'fact']
    },
    {
      id: "i3b-11", o: "i3b", type: "mc", marks: 2, diff: 2,
      stem: "Fernhill Cafes sells almost all its meals for cash over the counter and has a receivables collection period of 2 days. Its rival, Glaisdale Catering, sells to businesses on credit and has 45 days. What is the soundest conclusion?",
      options: [
        "Fernhill's credit control is far better than Glaisdale's",
        "Glaisdale should be lending to its customers less",
        "The gap mainly reflects their different ways of selling",
        "Glaisdale's receivables need a large allowance"
      ],
      answer: 2,
      wrong: { 0: "Fernhill gives almost no credit, so its low figure says little about credit control.", 1: "Nothing shows Glaisdale's 45 days is poor for a business selling on credit.", 3: "Nothing points to customers who will not pay; 45 days may be within its terms." },
      why: "Ratios must be compared like with like. A trader selling almost entirely for cash has very few receivables by nature, so the difference comes from the business model, not from management skill.",
      rev: ['solve', 'fact']
    },
    {
      id: "i3b-12", o: "i3b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are signs that Hartfield Plastics may struggle to pay its debts as they fall due?",
      options: [
        "Its quick ratio has fallen to 0.4:1 while its overdraft grows",
        "Its gross profit margin has risen from 30% to 33%",
        "Its payables days are now 85, where supplier terms are 30",
        "Its interest cover has risen from 4 times to 6 times",
        "Its inventory days have fallen from 60 to 45"
      ],
      answer: [0, 2],
      wrong: { 1: "A wider margin is a sign of stronger trading, not of cash strain.", 3: "Higher interest cover means interest is easier to pay.", 4: "Inventory turning into sales faster frees up cash." },
      why: "Few liquid assets against a growing overdraft, and paying suppliers almost three times later than agreed, both point to a business short of cash.",
      rev: ['solve', 'fact']
    },
    {
      id: "i3b-13", o: "i3b", type: "mc", marks: 2, diff: 3,
      stem: "Ivybridge Solar's revenue grew by 60% this year. Inventory and receivables both doubled, its overdraft trebled and its current ratio fell from 1.6:1 to 0.9:1. Which conclusion fits these facts BEST?",
      options: [
        "It is overtrading",
        "It is highly profitable, so liquidity is no concern",
        "Its gearing has fallen because revenue has grown",
        "It is holding too little inventory for its sales"
      ],
      answer: 0,
      wrong: { 1: "Profit does not pay the bills if cash is tied up in inventory and receivables.", 2: "Revenue does not affect gearing, and a growing overdraft adds borrowing.", 3: "Inventory doubled while sales grew by 60%, so it rose faster than sales." },
      why: "Fast growth financed by an overdraft, with working capital growing faster than sales and liquidity falling, is the typical pattern of overtrading.",
      rev: ['solve', 'fact']
    },
    {
      id: "i3b-14", o: "i3b", type: "mc", marks: 2, diff: 3,
      stem: "Just before its year end, Jedburgh Trading, whose current ratio was 1.5:1, used most of its cash to pay off trade payables. Its current ratio at the year end rose. How should an analyst view the rise?",
      options: [
        "As proof that the company's trading has improved",
        "As a timing effect, not a lasting change",
        "As a sign that the company has more cash than before",
        "As an error, since paying payables cannot change the ratio"
      ],
      answer: 1,
      wrong: { 0: "Paying suppliers changes no trading result; profit is unchanged.", 2: "Cash fell, as it was used to pay the suppliers.", 3: "With a ratio above 1, taking the same amount off both sides raises it." },
      why: "Paying payables just before the year end lowers current assets and liabilities by the same amount, raising a ratio above 1. Year-end timing can flatter ratios without changing the business.",
      rev: ['solve', 'fact']
    },
    {
      id: "i3b-15", o: "i3b", type: "mc", marks: 2, diff: 1,
      stem: "Ratios worked out from a statement of financial position show the position at ________, which may not be typical of the year. Which words correctly complete this sentence?",
      options: ["the average for the year", "current market values", "the start of the next year", "a single date"],
      answer: 3,
      wrong: { 0: "The statement shows balances at the reporting date, not averages.", 1: "Most assets are at historical cost or carrying amount, not market value.", 2: "It shows the position at the reporting date, the end of the year." },
      why: "The statement of financial position is a snapshot at the reporting date, so seasonal swings or year-end timing can make its ratios untypical.",
      rev: ['solve', 'fact']
    },
    {
      id: "i3a-16", o: "i3a", type: "mc", marks: 2, diff: 2,
      stem: "Corran Ltd, a furniture retailer, cut its selling prices in 20X8 to win market share, and its revenue rose. Its finance director, Huw Pryce, tells the board the strategy has worked because profit from operations has held steady. Extracts from its statements of profit or loss are shown below. Which conclusion do the figures support?",
      table: {caption: "Corran Ltd: extracts",head: ["","20X7 $","20X8 $"],rows: [["Revenue",800000,960000],["Gross profit",240000,268800],["Profit from operations",96000,96000]]},
      options: [
        "Gross margin was unchanged at 30% as gross profit rose",
        "Gross margin fell from 30% to 28% while revenue rose by 20%",
        "Operating margin stayed at 12% as profit from operations held",
        "Gross margin fell from 30% to 25% as selling prices were cut"
      ],
      answer: 1,
      wrong: { 0: "Gross profit rose by 12%, more slowly than revenue's 20%, so the margin fell.", 2: "The same profit on higher revenue is a lower margin: $96,000 / $960,000 = 10%.", 3: "This divides last year's gross profit by this year's revenue; 20X8's margin is $268,800 / $960,000 = 28%." },
      why: "Gross margin = gross profit / revenue: 20X7 $240,000 / $800,000 = 30%, 20X8 $268,800 / $960,000 = 28%. Revenue rose by $160,000 / $800,000 = 20%. The price cut thinned every margin.",
      rev: ["solve", "fact"]
    },
    {
      id: "i3a-17", o: "i3a", type: "mc", marks: 2, diff: 2,
      stem: "Brisco Ltd builds garden sheds. During 20X8 it bought in large stocks of timber ahead of an expected price rise, and its cash balance fell. Its credit controller, Alys, has the extracts below and is asked whether the company's ability to pay its short-term debts has changed. Which statement is correct?",
      table: {caption: "Brisco Ltd: current assets and liabilities at 31 December",head: ["","20X7 $","20X8 $"],rows: [["Inventory",40000,70000],["Trade receivables",30000,32000],["Cash",10000,2000],["Current liabilities",50000,65000]]},
      options: [
        "Current ratio 1.6 both years, so liquidity is unchanged",
        "Current ratio up and quick ratio up, as current assets grew",
        "Current ratio 1.6 both years; quick ratio down from 0.8 to 0.52",
        "Current ratio 1.6 both years; quick ratio down from 0.8 to 0.49"
      ],
      answer: 2,
      wrong: { 0: "The current ratio hides the change in its make-up: far more of the current assets are now inventory.", 1: "Current liabilities grew as fast as current assets, so the current ratio stayed at 1.6, and the quick ratio fell.", 3: "This leaves cash out of the quick ratio; cash is included, giving ($32,000 + $2,000) / $65,000 = 0.52." },
      why: "Current ratio: $80,000 / $50,000 = 1.6 and $104,000 / $65,000 = 1.6. Quick ratio (without inventory): $40,000 / $50,000 = 0.8 and $34,000 / $65,000 = 0.52. Liquidity has worsened, as the extra assets are timber, not cash.",
      rev: ["solve", "fact"]
    },
    {
      id: "i3b-16", o: "i3b", type: "mc", marks: 2, diff: 2,
      stem: "Morwen Ltd's profit for the year rose by 25%, yet its bank balance went from $40,000 in hand to an overdraft of $15,000. During the year its receivables collection period rose from 40 to 75 days, and it bought new machinery, paying cash. A shareholder, Ifor Jenkins, asks how profit can rise while cash falls. Which explanation do these facts best support?",
      options: [
        "Profit must be overstated, as profit and cash should move together",
        "The overdraft arose because most of the profit was paid out as tax",
        "The higher profit must have come from selling non-current assets",
        "Cash was tied up in slower-paying customers and spent on machinery"
      ],
      answer: 3,
      wrong: { 0: "Profit and cash often differ: profit is earned when sales are made, cash comes when customers pay.", 1: "Nothing in the facts mentions tax; the receivables and the machinery explain the fall.", 2: "The facts show machinery being bought, not sold; nothing suggests a gain on disposal." },
      why: "Profit is measured on an accruals basis. Customers taking 75 days rather than 40 left more of the year's sales unpaid, and the machinery used cash without being an expense in full, so cash fell as profit rose.",
      rev: ["solve", "fact"]
    },
    {
      id: "i3a-18", o: "i3a", type: "mc", marks: 2, diff: 2,
      stem: "Garrow Ltd took out a new loan of $200,000 in 20X8 to buy larger premises. At 31 December 20X7 its equity was $600,000 and its loans $100,000; at 31 December 20X8 its equity was $650,000 and its loans $300,000. Its bank measures gearing as debt / (debt + equity). How has Garrow Ltd's gearing changed?",
      options: [
        "Rose from 17% to 46%",
        "Rose from 14% to 32%",
        "Rose from 14% to 21%",
        "Fell, as equity rose by $50,000"
      ],
      answer: 1,
      wrong: { 0: "This divides debt by equity alone; the bank's measure divides debt by debt plus equity.", 2: "This uses only the new loan of $200,000; gearing uses all the debt, $300,000.", 3: "Equity rose, but debt trebled, so the share of funding from debt rose." },
      why: "20X7: $100,000 / ($100,000 + $600,000) = 14%. 20X8: $300,000 / ($300,000 + $650,000) = 32%. More of Garrow's long-term funding now comes from debt, so the financial risk is higher.",
      rev: ["solve", "fact"]
    },
    {
      id: "i3a-19", o: "i3a", type: "mr", marks: 2, diff: 3,
      stem: "Kirkby Ltd's closing inventory has been overstated by $10,000. Which FOUR of these eight ratios are higher than they should be as a result?",
      options: [
        "Gross profit margin",
        "Quick ratio",
        "Operating profit margin",
        "Receivables collection period",
        "Current ratio",
        "Gearing",
        "Inventory holding period",
        "Asset turnover"
      ],
      answer: [0,2,4,6],
      wrong: { 1: "The quick ratio leaves inventory out, so it is unchanged.", 3: "Receivables and revenue are not affected, so the collection period is unchanged.", 5: "Overstated profit raises equity, so debt is a smaller share of funding: gearing is lower.", 7: "Capital employed is higher with revenue unchanged, so asset turnover is lower." },
      why: "Overstated closing inventory lowers cost of sales, so gross and operating profit and both margins are too high. Current assets rise, so the current ratio rises, and higher inventory over lower cost of sales lengthens the holding period.",
      rev: ["solve", "fact"]
    },
    {
      id: "i3a-20", o: "i3a", type: "mr", marks: 2, diff: 2,
      stem: "Which FOUR of these eight changes, each on its own, would raise a company's gross profit margin?",
      options: [
        "Selling prices rise while unit costs stay the same",
        "Distribution costs fall",
        "A supplier cuts the purchase price of goods",
        "Interest on a bank loan falls",
        "Sales move towards higher-margin products",
        "Selling prices fall to win more customers",
        "Less inventory is lost to theft and damage",
        "Sales volume rises at unchanged prices and costs"
      ],
      answer: [0,2,4,6],
      wrong: { 1: "Distribution costs are charged below gross profit, so they do not change the gross margin.", 3: "Interest is a finance cost, below gross profit.", 5: "Lower prices with unchanged costs reduce gross profit per $1 of sales.", 7: "More sales at the same price and cost raise gross profit and revenue in proportion, so the margin is unchanged." },
      why: "Gross margin is gross profit / revenue. It rises when prices rise faster than costs, when the cost of goods falls (cheaper purchases, less loss of inventory) or when the mix moves to higher-margin lines.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: []
};
