// ACCA FA part I1: Why financial statements are analysed. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FA_DATA = window.ACCA_FA_DATA || {}).i1 = {
  lessons: {
    i1a: {
      cap: "Why analyse",
      tldr: "Ratios turn raw figures into comparable measures that point users to strengths, weaknesses and questions worth asking.",
      icon: "search",
      points: [
        { h: "Raw figures mislead", t: "A profit of $50,000 means little alone. Expressing figures **in relation to each other** (profit to revenue, current assets to current liabilities) removes the effect of size." },
        { h: "Compare to give meaning", t: "A ratio means something only when **compared**: with **previous periods** (trend), with **other businesses** or the **industry average**, or with a **budget or target**." },
        { h: "Four questions", t: "**Profitability**: is it earning enough? **Liquidity**: can it pay its debts soon? **Efficiency**: how well does it manage assets and working capital? **Position**: how is it financed, how risky is its debt?" },
        { h: "Different users", t: "Investors look at **return and profit**; lenders at **gearing and interest cover**; suppliers at **liquidity**; employees at **stability and profit**; managers at **all of them** against targets." },
        { h: "Inside the business", t: "Managers analyse results to **spot problems early**, compare divisions, set targets and check performance against **budgets**, then act on what they find." },
        { h: "Questions, not answers", t: "Ratios **show where** something has changed; they rarely **explain why**. They point to areas to investigate with more information." },
        { h: "Limits", t: "Figures are **historical**; businesses use **different policies** (depreciation, inventory, revaluation); **one-off events**, **seasonal** trade and **window dressing** distort a year-end picture; inflation clouds trends." }
      ],
      visual: {
        kind: "compare", title: "What each group of ratios reveals",
        cols: ["Asks", "Example ratio", "Most interested"],
        rows: [
          { h: "Profitability", cells: ["Is it earning enough?", "Gross profit margin", "Investors, managers"] },
          { h: "Liquidity", cells: ["Can it pay debts due soon?", "Current ratio", "Suppliers, short-term lenders"] },
          { h: "Efficiency", cells: ["How well are assets managed?", "Receivables collection period", "Managers"] },
          { h: "Financial position", cells: ["How risky is its funding?", "Gearing", "Long-term lenders, investors"] }
        ]
      },
      terms: [
        { t: "Ratio analysis", d: "Comparing figures in the financial statements as ratios, percentages or periods to judge performance and position." },
        { t: "Trend analysis", d: "Comparing a business's ratios over several periods to see the direction of change." },
        { t: "Inter-firm comparison", d: "Comparing a business's ratios with those of similar businesses or an industry average." },
        { t: "Window dressing", d: "Arranging transactions around the year end so the statements look better than usual." },
        { t: "Liquidity", d: "A business's ability to meet its debts as they fall due in the short term." },
        { t: "Gearing", d: "How far a business is financed by debt rather than equity, a measure of financial risk." }
      ],
      example: {
        scenario: "Harwick Ltd's revenue rose from $400,000 to $600,000 and gross profit from $120,000 to $150,000. The owner says the business is doing better on every count.",
        steps: [
          "Last year's gross profit margin: $120,000 / $400,000 = 30%.",
          "This year's gross profit margin: $150,000 / $600,000 = 25%.",
          "In money gross profit rose by $30,000, but each $1 of sales now earns 5 cents less.",
          "The ratio points to questions: were prices cut to win sales, or did purchase costs rise?",
          "The answer needs information beyond the ratio, such as price lists and supplier invoices."
        ],
        answer: "Sales and gross profit grew, but the margin fell from 30% to 25%: the ratio shows a change worth investigating that the raw figures hid."
      },
      traps: [
        { wrong: "A ratio tells you what is wrong.", right: "It shows where to look; finding the cause needs more information." },
        { wrong: "Ratios cannot compare businesses of different sizes.", right: "Removing size is exactly what ratios do; other differences, such as policies, still matter." },
        { wrong: "One year's ratio is enough.", right: "A ratio needs a comparison: past years, similar businesses or a target." },
        { wrong: "Ratios from published statements show the current position.", right: "They are historical and may be distorted by year-end timing." }
      ],
      check: {
        q: "To give a business's current ratio meaning, what should it be compared with?",
        options: ["Its revenue for the year", "Its current ratio in earlier years", "Its share capital"],
        answer: 1,
        why: "A ratio is given meaning by comparison: with the same ratio in earlier periods, for similar businesses or against a target."
      }
    }
  },
  questions: [
    {
      id: "i1a-01", o: "i1a", type: "mc", marks: 2, diff: 1,
      stem: "What is the main purpose of calculating ratios from a business's financial statements?",
      options: [
        "To prove that the financial statements are free from error",
        "To work out the tax payable on the year's profit",
        "To replace the figures in the statements with simpler ones for users",
        "To make figures comparable and show what to look into"
      ],
      answer: 3,
      wrong: { 0: "Checking for errors is the job of controls and audit; a ratio cannot prove figures are right.", 1: "Tax is computed under tax rules, not by ratio analysis.", 2: "Ratios add to the statements; they do not replace the figures." },
      why: "Ratios relate figures to each other so they can be compared across periods and businesses of different sizes, pointing users to strengths, weaknesses and matters to look into.",
      rev: ['solve', 'fact']
    },
    {
      id: "i1a-02", o: "i1a", type: "match", marks: 2, diff: 1,
      stem: "Which group does each ratio belong to?",
      rows: ["Gross profit margin", "Current ratio", "Receivables collection period", "Gearing"],
      cols: ["Profitability", "Liquidity", "Efficiency", "Financial position"],
      answer: [0, 1, 2, 3],
      why: "Gross margin measures profit earned on sales; the current ratio short-term ability to pay; the collection period how well credit is managed; gearing how far the business is financed by debt.",
      rev: ['solve', 'fact']
    },
    {
      id: "i1a-03", o: "i1a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are limitations of ratio analysis based on published financial statements?",
      options: [
        "The figures are historical and may not show the current position",
        "Ratios cannot compare a large business with a small one",
        "Businesses may use different accounting policies",
        "Ratios are not affected by one-off transactions",
        "Ratios always explain the cause of a change"
      ],
      answer: [0, 2],
      wrong: { 1: "Ratios remove the effect of size, which is one of their main uses.", 3: "One-off transactions do distort ratios; that is a limitation, but the statement says the opposite.", 4: "Ratios show that something changed, rarely why; the statement overstates what they do." },
      why: "Published statements describe the past, and differences in policies (depreciation, inventory valuation, revaluation) make comparisons between businesses less reliable.",
      rev: ['solve', 'fact']
    },
    {
      id: "i1a-04", o: "i1a", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about ratio analysis true or false?",
      rows: [
        "A ratio with nothing to compare it to says little on its own",
        "Ratios explain why a business's performance changed",
        "An industry average shows whether a business is doing better or worse than similar businesses",
        "The ratios of businesses of different sizes cannot be compared"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "A ratio gains meaning from comparison, for example with an industry average. Ratios show where change happened, not why. Because they relate figures to each other, they allow businesses of different sizes to be compared.",
      rev: ['solve', 'fact']
    },
    {
      id: "i1a-05", o: "i1a", type: "mc", marks: 2, diff: 1,
      stem: "Ratio analysis helps the reader of financial statements to ________ rather than giving final answers. Which words correctly complete this sentence?",
      options: ["identify questions to ask", "audit the figures fully", "prepare the tax return", "prove the profit figure"],
      answer: 0,
      wrong: { 1: "Auditing is an independent examination of the records, not something ratios do.", 2: "The tax return follows tax rules; ratios play no part in it.", 3: "Ratios use the profit figure; they cannot prove it is right." },
      why: "Ratios highlight changes and differences; explaining them needs further information, so their value is in pointing to the right questions.",
      rev: ['solve', 'fact']
    },
    {
      id: "i1a-06", o: "i1a", type: "mc", marks: 2, diff: 2,
      stem: "Nadia Osei works for a bank and is deciding whether to lend Pexley Ltd $500,000 for five years. Which pair of ratios is most relevant to her decision?",
      options: [
        "Inventory holding period and payables payment period",
        "Gross profit margin and mark-up",
        "Interest cover and gearing",
        "Revenue growth and dividend paid per share"
      ],
      answer: 2,
      wrong: { 0: "These measure working capital management, of more interest to managers and suppliers than to a long-term lender.", 1: "Margins show trading profitability but not whether interest and the loan can be covered.", 3: "Dividends go to shareholders; a lender wants to know the business can pay interest and is not over-borrowed." },
      why: "A long-term lender wants to know the business can meet interest from profit (interest cover) and how much debt it already carries (gearing).",
      rev: ['solve', 'fact']
    },
    {
      id: "i1a-07", o: "i1a", type: "mc", marks: 2, diff: 2,
      stem: "Tomas Brandt supplies timber and is asked to give a new customer 30 days' credit. Which ratios will tell him most about whether he will be paid on time?",
      options: ["Return on capital employed", "Gross profit margin", "Non-current asset turnover", "Liquidity ratios"],
      answer: 3,
      wrong: { 0: "Return on capital employed measures overall profitability, not the ability to pay debts due soon.", 1: "A business can have a good margin and still be short of cash to pay suppliers.", 2: "This shows how well non-current assets generate sales, not short-term solvency." },
      why: "A supplier giving short credit cares about the customer's ability to pay debts as they fall due, which liquidity ratios such as the current ratio and quick ratio measure.",
      rev: ['solve', 'fact']
    },
    {
      id: "i1a-08", o: "i1a", type: "mc", marks: 2, diff: 2,
      stem: "Statement 1: Window dressing at the year end can make liquidity ratios look better than usual. Statement 2: Seasonal trade can mean that year-end ratios are not typical of the whole year. Which statements are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: a seasonal business may have unusual inventory and receivables at the year end.", 1: "Statement 1 is also correct: for example, paying suppliers just before the year end can change the current ratio.", 3: "Both are recognised limitations of ratios based on year-end figures." },
      why: "Ratios use figures at one date. Transactions timed around that date, or a year end at a busy or quiet season, can give a picture that is not typical.",
      rev: ['solve', 'fact']
    },
    {
      id: "i1a-09", o: "i1a", type: "mc", marks: 2, diff: 3,
      stem: "When comparing the ratios of two businesses in the same industry, which of the following is LEAST likely to limit the comparison?",
      options: [
        "One revalues its property while the other holds it at cost",
        "One has revenue three times as large as the other",
        "Their year ends fall in different seasons of a seasonal trade",
        "They define capital employed in different ways"
      ],
      answer: 1,
      wrong: { 0: "Revaluation raises assets and depreciation, changing return and gearing ratios, so it does limit comparison.", 2: "Year ends in different seasons give different levels of inventory and receivables, so it limits comparison.", 3: "Ratios worked out on different bases cannot be compared like for like." },
      why: "Ratios relate figures to each other, which removes the effect of size. Differences in policies, timing and definitions remain and do limit comparison.",
      rev: ['solve', 'fact']
    },
    {
      id: "i1a-10", o: "i1a", type: "mc", marks: 2, diff: 1,
      stem: "How do managers inside a business most often use the analysis of its financial statements?",
      options: [
        "To decide the legal form the business should take",
        "To replace the need for an external audit",
        "To compare results with budgets and act on differences",
        "To fix the rate of sales tax charged to customers"
      ],
      answer: 2,
      wrong: { 0: "Legal form is a decision about ownership and liability, not a use of ratio analysis.", 1: "An audit is an independent check required by law for many companies; analysis cannot replace it.", 3: "Sales tax rates are set by the tax authority, not by the business." },
      why: "Managers compare actual ratios with budgets, targets and earlier periods to find areas that need action, such as falling margins or slow-paying customers.",
      rev: ['solve', 'fact']
    },
    {
      id: "i1a-11", o: "i1a", type: "mc", marks: 2, diff: 2,
      stem: "Selwyn Ltd's receivables collection period has fallen from 60 days to 45 days. Which explanation is most consistent with this change?",
      options: [
        "Customers are paying sooner, perhaps after tighter credit control",
        "Selwyn is giving its credit customers longer to pay before chasing",
        "Selwyn's inventory is taking longer to sell",
        "Selwyn is taking longer to pay its own suppliers"
      ],
      answer: 0,
      wrong: { 1: "Longer credit terms would raise the collection period, not lower it.", 2: "Inventory holding is measured by a different ratio and does not change the collection period.", 3: "Paying suppliers later changes the payables payment period, not the receivables collection period." },
      why: "The collection period shows on average how long credit customers take to pay. A fall means cash is collected sooner, which often follows better credit control.",
      rev: ['solve', 'fact']
    },
    {
      id: "i1a-12", o: "i1a", type: "mc", marks: 2, diff: 1,
      stem: "Comparing a business's own ratios over several years to see the direction of change is known as ________. Which words correctly complete this sentence?",
      options: ["inter-firm comparison", "trend analysis", "variance analysis", "sensitivity analysis"],
      answer: 1,
      wrong: { 0: "Inter-firm comparison sets a business against others, not against its own past.", 2: "Variance analysis compares actual results with a budget or standard for one period.", 3: "Sensitivity analysis tests how a result changes when one input changes." },
      why: "Trend analysis follows the same ratios over time to show whether performance and position are improving or getting worse.",
      rev: ['solve', 'fact']
    },
    {
      id: "i1a-13", o: "i1a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following help give meaning to a ratio calculated for a business?",
      options: [
        "Comparing it with the same ratio for earlier years",
        "Working it out to more decimal places",
        "Comparing it with the average for its industry",
        "Comparing it with an unrelated ratio of the same year",
        "Working it out from figures including sales tax"
      ],
      answer: [0, 2],
      wrong: { 1: "More decimal places add precision but no context.", 3: "Two unrelated ratios measure different things, so setting one against the other says little.", 4: "Including sales tax distorts the figures, as it is collected for the tax authority and is not the business's income." },
      why: "A ratio gains meaning from comparison with a benchmark: the business's own past (trend) or similar businesses (industry average).",
      rev: ['solve', 'fact']
    },
    {
      id: "i1a-14", o: "i1a", type: "match", marks: 2, diff: 2,
      stem: "Ardley Ltd and Bexton Ltd trade in the same industry. Would each difference between them limit a comparison of their ratios?",
      rows: [
        "Ardley revalues its buildings; Bexton holds them at cost",
        "Ardley uses FIFO for inventory; Bexton uses weighted average cost",
        "Ardley's revenue is twice Bexton's",
        "Ardley depreciates machines over 5 years; Bexton over 10 years"
      ],
      cols: ["Yes", "No"],
      answer: [0, 0, 1, 0],
      why: "Different policies for valuation, inventory and depreciation change profit and asset figures, so ratios are not like for like. Size alone does not limit the comparison, because ratios remove its effect.",
      rev: ['solve', 'fact']
    },
    {
      id: "i1a-15", o: "i1a", type: "mc", marks: 2, diff: 2,
      stem: "Which business earns more gross profit on each $1 of sales?",
      table: { caption: "Year to 31 March", head: ["Item", "Abbot Ltd $", "Beckford Ltd $"], rows: [["Revenue", "200,000", "600,000"], ["Gross profit", "40,000", "90,000"]] },
      options: [
        "Beckford, as its gross profit is $50,000 higher",
        "Neither can be judged, as the businesses differ in size",
        "Beckford, as its revenue is three times Abbot's",
        "Abbot, as its gross profit margin is 20% against 15%"
      ],
      answer: 3,
      wrong: { 0: "This compares gross profit in money, which reflects size, not profit on each $1 of sales.", 1: "A margin removes the effect of size, so the two can be compared.", 2: "Higher revenue says nothing about the profit earned on each $1 of it." },
      why: "Gross profit margin = gross profit / revenue: Abbot $40,000 / $200,000 = 20%; Beckford $90,000 / $600,000 = 15%. Abbot earns 20 cents per $1 of sales, Beckford 15 cents.",
      rev: ['solve', 'fact']
    },
    {
      id: "i1a-16", o: "i1a", type: "mc", marks: 2, diff: 2,
      stem: "Ashton Ltd's current ratio rose from 1.5 to 3.2 during the year, mainly because cash has built up in a deposit account and inventory has grown well beyond what its sales need. Its managing director, Gwen, tells the bank that the rise shows the business is now far stronger. Which comment on her claim is most appropriate?",
      options: [
        "A higher current ratio always means better liquidity and management",
        "The rise may show idle cash and excess inventory, not only strength",
        "The rise shows the company cannot now pay its current liabilities",
        "The current ratio says nothing about the ability to pay debts"
      ],
      answer: 1,
      wrong: { 0: "A ratio that rises is not always an improvement: idle cash and surplus inventory earn little and cost money to hold.", 2: "A ratio of 3.2 means current assets cover current liabilities more than three times over.", 3: "The current ratio is a measure of short-term liquidity; the point is that a very high one can signal waste." },
      why: "A ratio has to be read in context. Liquidity has risen, but cash left idle and inventory beyond need tie up funds that could earn a return, so a very high current ratio can show poor management of working capital.",
      rev: ["solve", "fact"]
    },
    {
      id: "i1a-17", o: "i1a", type: "match", marks: 2, diff: 2,
      stem: "Rhian Morgan, a lender, is reviewing Talgarth Ltd. Each of the ratios below has risen since last year, and Talgarth's directors describe every rise as good news. Could the rise in each ratio point to a problem?",
      rows: [
        "Current ratio",
        "Inventory holding period",
        "Receivables collection period",
        "Gearing"
      ],
      cols: ["Yes","No"],
      answer: [0,0,0,0],
      why: "Every one could. A much higher current ratio can mean idle resources; longer inventory and receivables periods tie up cash; higher gearing means more risk. An increase in a ratio is not always an improvement.",
      rev: ["solve", "fact"]
    },
    {
      id: "i1a-18", o: "i1a", type: "mr", marks: 2, diff: 2,
      stem: "Which FOUR of these eight are limitations of ratio analysis based on a company's published financial statements?",
      options: [
        "The figures are historical and may be out of date",
        "Ratios remove the effect of a business's size",
        "Different accounting policies reduce comparability",
        "Ratios can be compared with an industry average",
        "Year-end figures may not be typical of the year",
        "Trends can be seen over several years",
        "Inflation distorts comparisons between years",
        "Ratios turn large figures into simple measures"
      ],
      answer: [0,2,4,6],
      wrong: { 1: "Removing the effect of size is a benefit of ratios: businesses of different sizes can be compared.", 3: "Comparison with an industry average is a use of ratios, not a limitation.", 5: "Seeing trends over time is a benefit of ratio analysis.", 7: "Simplifying large figures into measures is what makes ratios useful." },
      why: "Published figures describe the past, may be distorted by seasonal trade or window dressing at the year end, are affected by the policies chosen, and are not adjusted for inflation. These limit what ratios can show.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: []
};
