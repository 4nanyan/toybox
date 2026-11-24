// ACCA FM part A2: Financial objectives and the relationship with corporate strategy. Original content (see
// acca/tools/FORMAT.md).
(window.ACCA_FM_DATA = window.ACCA_FM_DATA || {}).a2 = {
  lessons: {
    a2a: {
      cap: "Objectives, strategy",
      tldr: "Corporate objectives say where the company is going, financial objectives put numbers on it, and strategy is how it gets there.",
      icon: "target",
      points: [
        { h: "From mission to plans", t: "A **mission** states the organisation's purpose. **Corporate objectives** turn it into aims for the whole business. **Strategy** is the route to them, worked out in plans at each level." },
        { h: "Financial objectives", t: "Quantified targets in money terms, such as growth in earnings per share, a return on capital, a dividend growth rate or a gearing ceiling. They show whether the strategy is delivering." },
        { h: "Primary objective", t: "For a company the **primary financial objective** is assumed to be maximising **shareholder wealth**. Other financial targets are steps towards it or limits on how it is pursued." },
        { h: "Levels of strategy", t: "**Corporate strategy**: which businesses and markets to be in. **Business strategy**: how to compete in each. **Functional strategy**: how each function, finance included, supports them." },
        { h: "Financial strategy", t: "The investment, financing and dividend decisions taken to support the corporate strategy: which projects to fund, from which sources, and what to return to shareholders." },
        { h: "Targets as constraints", t: "A gearing ceiling or a minimum dividend cover limits which strategies can be followed. A plan that breaks one must be changed, or the target revisited by the board." },
        { h: "Non-financial objectives", t: "Customer satisfaction, product quality, staff welfare, environmental aims. In a company they often support long-term wealth, or act as constraints on how it is pursued." },
        { h: "Short term and long term", t: "Hitting this year's profit target by cutting research or maintenance can harm long-term wealth. A useful objective is **quantified** and has a **time frame**, so that progress can be measured." }
      ],
      visual: {
        kind: "flow", title: "How objectives and strategy connect",
        steps: [
          { h: "Mission", t: "Why the organisation exists" },
          { h: "Corporate objectives", t: "Aims for the whole business, financial and non-financial" },
          { h: "Strategy", t: "Corporate, business and functional: how the aims will be met" },
          { h: "Financial strategy", t: "Investment, financing and dividend decisions that support it" },
          { h: "Targets and review", t: "Quantified financial objectives measure progress" }
        ]
      },
      terms: [
        { t: "Mission statement", d: "A short statement of an organisation's purpose and values, usually without numbers." },
        { t: "Corporate objectives", d: "Aims for the organisation as a whole, set by the board to carry out its mission." },
        { t: "Financial objectives", d: "Objectives expressed in money or financial ratios, such as EPS growth, return on capital or a gearing limit." },
        { t: "Corporate strategy", d: "Decisions about the scope of the business: which markets and industries to compete in." },
        { t: "Financial strategy", d: "The investment, financing and dividend decisions that support the corporate strategy." }
      ],
      example: {
        scenario: "Hollicott Co's mission is to be the most trusted maker of garden tools. Its board sets a corporate objective of doubling market share within five years, and financial targets of 8% a year EPS growth and gearing no higher than 40%.",
        steps: [
          "Corporate strategy: enter two new export markets and add a power-tool range.",
          "Financial strategy: fund new plant partly with debt, keeping gearing at or below 40%.",
          "Dividend decision: hold the dividend steady so more earnings are retained for growth.",
          "Review: compare EPS growth and gearing each year with the targets; if borrowing would breach 40%, issue shares or slow the plan."
        ],
        answer: "The financial targets measure progress towards the corporate objective and set limits on how the strategy is financed."
      },
      traps: [
        { wrong: "A mission statement sets the targets.", right: "A mission states purpose; objectives and targets put numbers on it." },
        { wrong: "Financial objectives concern only the finance department.", right: "They measure whether the whole strategy is creating value." },
        { wrong: "Non-financial objectives conflict with shareholder wealth.", right: "Many support it in the long run, such as loyal customers and skilled staff." },
        { wrong: "Meeting this year's profit target always serves shareholders.", right: "Short-term cuts can destroy long-term value." }
      ],
      check: {
        q: "Which of the following is a financial objective?",
        options: ["Be the customer's first choice", "Keep gearing below 40%", "Reduce staff turnover to 5%"],
        answer: 1,
        why: "A gearing limit is a quantified financial target; the others are a mission-style aim and a non-financial objective."
      }
    },
    a2b: {
      cap: "Wealth, profit, EPS",
      tldr: "Shareholder wealth is the main objective; profit and EPS are easier to measure but ignore risk and timing and can rise while value falls.",
      icon: "growth",
      points: [
        { h: "Shareholder wealth", t: "For a listed company, **shareholder wealth = share price + dividends received**. It reflects the cash flows investors expect, their **timing** and their **risk**, so it is the primary financial objective." },
        { h: "Unlisted companies", t: "With no market price, wealth must be estimated, for example as the present value of expected future cash flows or dividends." },
        { h: "Profit maximisation", t: "Easy to understand, but **accounting profit** depends on accounting policies, ignores the **risk** and **timing** of returns, and can be raised in the short term at the expense of the long term." },
        { h: "EPS growth", t: "**EPS = earnings attributable to ordinary shareholders ÷ number of ordinary shares.** A popular target, but EPS ignores risk and can rise with no value created." },
        { h: "How EPS can mislead", t: "A **share buyback** cuts the number of shares and raises EPS. A project financed by cheap debt can lift EPS even if its return is below what shareholders require for the risk." },
        { h: "Other targets", t: "Dividend growth, a target return on capital employed, a gearing ceiling, interest cover. They are useful steps, but none is a substitute for value." },
        { h: "Satisficing", t: "Managers may aim for **satisfactory** results that keep several stakeholder groups content rather than the maximum for shareholders." }
      ],
      visual: {
        kind: "compare", title: "Three financial objectives compared",
        cols: ["Shareholder wealth", "Profit", "EPS growth"],
        rows: [
          { h: "Measured by", cells: ["Share price plus dividends", "Accounting profit", "Earnings per share"] },
          { h: "Allows for risk", cells: ["Yes, through the share price", "No", "No"] },
          { h: "Allows for timing", cells: ["Yes", "No, one period only", "No, one period only"] },
          { h: "Can be manipulated", cells: ["Hard to manipulate", "By accounting policies", "By buybacks and policies"] },
          { h: "Easy to measure", cells: ["If listed; estimated if not", "Yes", "Yes"] }
        ]
      },
      terms: [
        { t: "Shareholder wealth maximisation", d: "Running the company to give the greatest possible combined value of share price and dividends to its owners." },
        { t: "Profit maximisation", d: "Running the company to earn the highest accounting profit, usually period by period." },
        { t: "Earnings per share", d: "Profit attributable to ordinary shareholders divided by the number of ordinary shares." },
        { t: "Share buyback", d: "A company buying its own shares from investors, which reduces the number of shares in issue." },
        { t: "Satisficing", d: "Aiming for results that are good enough to satisfy several groups rather than the best for one." }
      ],
      example: {
        scenario: "Gennick Co has earnings of $12m and 50m shares. Next year earnings will be $15.6m, but it will issue 10m new shares to fund growth.",
        steps: [
          "EPS this year = $12m ÷ 50m = 24.0 cents.",
          "EPS next year = $15.6m ÷ 60m = 26.0 cents.",
          "EPS growth = (26.0 - 24.0) ÷ 24.0 x 100 = 8.3%.",
          "Earnings growth = ($15.6m - $12m) ÷ $12m x 100 = 30%: much higher, because the new shares share the earnings.",
          "Neither figure says whether the growth was worth its risk: that shows in the share price."
        ],
        answer: "EPS grows by 8.3%, not 30%; and only the market value of the shares shows whether shareholders are better off."
      },
      traps: [
        { wrong: "EPS growth means shareholders are better off.", right: "EPS ignores risk and the return shareholders require; it can rise while value falls." },
        { wrong: "Earnings growth equals EPS growth.", right: "Not if the number of shares changes." },
        { wrong: "Profit maximisation allows for risk.", right: "Profit takes no account of how risky the returns are or when they arrive." },
        { wrong: "Wealth means the share price only.", right: "Dividends received are part of shareholders' wealth too." }
      ],
      check: {
        q: "Which objective takes account of both the timing and the risk of returns?",
        options: ["Profit maximisation", "EPS growth", "Shareholder wealth maximisation"],
        answer: 2,
        why: "The share price reflects investors' view of the size, timing and risk of future cash flows; profit and EPS do not."
      }
    }
  },
  questions: [
    // a2a: financial objectives, corporate objectives and corporate strategy
    {
      id: "a2a-01", o: "a2a", type: "mc", marks: 2, diff: 1,
      stem: "Dunmorrow Co's mission is to be the most trusted maker of outdoor furniture. Its board has set a corporate objective of doubling market share within five years. Which of the following is a financial objective consistent with this?",
      options: [
        "Grow revenue by 15% a year while keeping gearing below 40%",
        "Become the first name every garden centre thinks of for outdoor furniture",
        "Design a new logo for the export range",
        "Recruit twenty extra designers next year"
      ],
      answer: 0,
      wrong: { 1: "This restates the mission; it has no figures.", 2: "A logo is a marketing task, not a financial objective.", 3: "A recruitment target is non-financial and operational." },
      why: "A financial objective is a quantified target in money or ratio terms. Revenue growth supports a bigger market share, and the gearing limit keeps the growth's financing within the board's risk appetite.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-02", o: "a2a", type: "mc", marks: 2, diff: 1,
      stem: "In what order are an organisation's mission, corporate objectives, strategy and operational plans usually set?",
      options: [
        "Strategy, mission, corporate objectives, operational plans",
        "Corporate objectives, mission, operational plans, strategy",
        "Operational plans, strategy, corporate objectives, mission",
        "Mission, corporate objectives, strategy, operational plans"
      ],
      answer: 3,
      wrong: { 0: "A strategy cannot be chosen before it is known what it must achieve.", 1: "Objectives carry out the mission, so the mission comes first.", 2: "This is the reverse of the usual order." },
      why: "The mission states the purpose; objectives turn it into aims; strategy is how they will be reached; operational plans carry out the strategy day to day.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-03", o: "a2a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are financial objectives?",
      options: [
        "Achieve a return on capital employed of at least 18%",
        "Reduce staff turnover to 5% a year",
        "Keep dividend cover above two times",
        "Cut carbon emissions by 30% by 2030",
        "Raise the customer satisfaction score to 90%"
      ],
      answer: [0, 2],
      wrong: { 1: "Staff turnover is a non-financial objective.", 3: "An emissions target is an environmental, non-financial objective.", 4: "Customer satisfaction is a non-financial objective." },
      why: "Financial objectives are expressed in money or financial ratios: a return on capital and a dividend cover target. The others are quantified but non-financial.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-04", o: "a2a", type: "match", marks: 2, diff: 2,
      stem: "Match each decision at Farvellin Co to the level of strategy it belongs to.",
      rows: [
        "Entering the private healthcare market",
        "Competing on lower prices than rivals in its existing market",
        "Funding expansion with a bond issue rather than new shares",
        "Selling its loss-making printing division"
      ],
      cols: ["Corporate strategy", "Business strategy", "Functional strategy"],
      answer: [0, 1, 2, 0],
      why: "Which markets and businesses to be in is corporate strategy; how to compete within one is business strategy; how finance supports them is functional (financial) strategy.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-05", o: "a2a", type: "mc", marks: 2, diff: 2,
      stem: "What is the main purpose of setting financial objectives alongside a company's corporate strategy?",
      options: [
        "To replace the corporate strategy with figures",
        "To quantify what the strategy must deliver, so progress can be measured",
        "To meet the disclosure rules that accounting standards set for listed companies",
        "To ensure the finance function has its own goals"
      ],
      answer: 1,
      wrong: { 0: "Objectives measure the strategy; they do not replace it.", 2: "Accounting standards do not require companies to set financial objectives.", 3: "Financial objectives apply to the whole company, not only one function." },
      why: "Financial objectives turn aims into measurable targets, so the board can see whether the strategy is creating value and change course if not.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-06", o: "a2a", type: "mc", marks: 2, diff: 1,
      stem: "Consider these statements. 1: A company's financial strategy should support its corporate strategy. 2: Once set, financial objectives override all of the company's other objectives. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: non-financial objectives and constraints also shape decisions.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: financial strategy serves the corporate strategy." },
      why: "Financial strategy (investment, financing and dividends) exists to support the corporate strategy. Financial objectives sit alongside non-financial ones; they do not automatically override them.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-07", o: "a2a", type: "mc", marks: 2, diff: 2,
      stem: "Rennick Co aims to maximise shareholder wealth and has a target of keeping its gearing below 30%. An attractive acquisition would need borrowing that takes gearing to 45%. What role is the gearing target playing in this decision?",
      options: [
        "It is the company's primary financial objective, ranking above all others",
        "It is a non-financial objective",
        "It is a constraint on how the strategy can be financed",
        "It is a measure of the acquisition's value"
      ],
      answer: 2,
      wrong: { 0: "The primary objective is shareholder wealth; the gearing target serves it.", 1: "A gearing ratio is a financial target.", 3: "Gearing measures financial risk, not the value an acquisition adds." },
      why: "The gearing ceiling limits the financial risk the board accepts. The acquisition must be financed differently, for example partly with shares, or the board must revisit the target.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-08", o: "a2a", type: "mc", marks: 2, diff: 2,
      stem: "Selwyn is a director of Tarnhill Co, which aims to maximise shareholder wealth. He argues that its targets for customer satisfaction and staff training are a distraction. Which response is the best one?",
      options: [
        "Agree: a company should pursue only financial objectives",
        "Disagree: these objectives replace shareholder wealth as the aim",
        "Agree: non-financial objectives belong only to charities and other not-for-profit bodies",
        "Disagree: satisfied customers and skilled staff support future cash flows"
      ],
      answer: 3,
      wrong: { 0: "Companies have non-financial objectives too, many of them supporting value.", 1: "Shareholder wealth remains the primary objective.", 2: "Companies set non-financial objectives as well." },
      why: "Non-financial objectives often lead to long-term wealth: loyal customers bring repeat sales and skilled staff raise productivity. They can also act as constraints on how wealth is pursued.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-09", o: "a2a", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about objectives and strategy true or false?",
      rows: [
        "Financial objectives are usually expressed in figures.",
        "A mission statement normally sets quantified targets.",
        "Corporate strategy decides which businesses the organisation should be in.",
        "Financial objectives are relevant only to the finance function."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Financial objectives are quantified; a mission states purpose without numbers; corporate strategy sets the scope of the business; financial objectives measure the whole company's progress.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-10", o: "a2a", type: "mc", marks: 2, diff: 2,
      stem: "To meet this year's profit target, the directors of Stannet Co have cut spending on research by 40% and delayed the maintenance of key machines. Which problem does this most clearly illustrate?",
      options: [
        "A short-term target being met at the expense of long-term value",
        "A conflict between corporate and business strategy",
        "A financing decision taken without regard to the company's gearing target",
        "A mission statement that is not specific enough"
      ],
      answer: 0,
      wrong: { 1: "No conflict between strategy levels is described.", 2: "No funding choice is involved.", 3: "The problem lies in how a financial target is being met." },
      why: "Cutting research and maintenance raises this year's profit but harms future products and output. This short-termism can reduce shareholder wealth even while the profit target is hit.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-11", o: "a2a", type: "mc", marks: 2, diff: 1,
      stem: "The investment, financing and dividend decisions a company takes to support its corporate objectives make up its ________ strategy. Which word correctly completes this sentence?",
      options: ["competitive", "marketing", "financial", "operational"],
      answer: 2,
      wrong: { 0: "Competitive strategy is how a business competes in its market.", 1: "Marketing strategy deals with products, prices, promotion and place.", 3: "Operational strategy concerns how goods and services are produced." },
      why: "Financial strategy is the functional strategy of finance: raising funds, investing them and deciding distributions so that the corporate objectives are met.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-12", o: "a2a", type: "mr", marks: 2, diff: 2,
      stem: "The board of Ulverby Co has set the objective: 'We aim to grow.' Which TWO weaknesses make this a poorly set objective?",
      options: [
        "It cannot be measured",
        "It has no time frame",
        "It is too specific",
        "It is expressed in figures",
        "It has too short a time frame"
      ],
      answer: [0, 1],
      wrong: { 2: "It is vague, not too specific.", 3: "It contains no figures at all.", 4: "It has no time frame of any length." },
      why: "A useful objective is quantified and has a time frame. 'Grow' says neither what is to grow, by how much, nor by when, so progress cannot be measured.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-13", o: "a2a", type: "mc", marks: 2, diff: 2,
      stem: "Kilverant Co's corporate objective is to become the lowest-cost supplier of office paper in its region. Which financial objective fits this best?",
      options: [
        "Raise average selling prices by 8% a year",
        "Grow the dividend by 10% a year",
        "Cut operating costs to 70% of revenue within three years",
        "Buy luxury stationery brands to raise its average gross margin"
      ],
      answer: 2,
      wrong: { 0: "Raising prices works against being the low-cost supplier.", 1: "A dividend target says nothing about cost leadership.", 3: "Moving into luxury brands is a different strategy." },
      why: "A cost-leadership aim is measured by cost targets. A ratio of operating costs to revenue, with a deadline, quantifies the objective and lets progress be checked.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-14", o: "a2a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT normally a financial objective of a listed company?",
      options: [
        "Maximise the number of people it employs",
        "Grow earnings per share by 5% a year",
        "Maximise shareholder wealth",
        "Keep gearing within the board's target range"
      ],
      answer: 0,
      wrong: { 1: "EPS growth is a common financial objective.", 2: "Shareholder wealth is the primary financial objective.", 3: "A gearing range is a financial target." },
      why: "Employment is a non-financial matter, and maximising headcount would raise costs without adding value. The others are financial objectives.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-15", o: "a2a", type: "mc", marks: 2, diff: 2,
      stem: "Wendlow Co has two financial objectives: to grow its dividend by 10% a year, and to fund all its expansion from retained earnings. Earnings are expected to grow by only 4% a year. What is the most likely problem?",
      options: [
        "The objectives conflict: more dividend leaves less to retain",
        "Both objectives are non-financial",
        "Retained earnings cannot legally be used to fund expansion projects",
        "Dividend growth is not a measurable objective"
      ],
      answer: 0,
      wrong: { 1: "Both are financial targets.", 2: "Retained earnings are the main source of finance for many companies.", 3: "A 10% growth rate is measurable." },
      why: "With earnings growing more slowly than the dividend, a rising share of earnings is paid out and less is retained, so the funding target becomes harder to meet. The board must rank the objectives.",
      rev: ['solve', 'fact']
    },
    // a2b: shareholder wealth, profit and EPS growth as financial objectives
    {
      id: "a2b-01", o: "a2b", type: "mc", marks: 2, diff: 1,
      stem: "Why is maximising shareholder wealth usually preferred to maximising profit as a company's primary financial objective?",
      options: [
        "It is easier to measure from the accounts",
        "It allows for the timing and risk of future returns",
        "It can be calculated separately for each of the company's divisions",
        "It ignores the interests of shareholders"
      ],
      answer: 1,
      wrong: { 0: "Profit is easier to read from the accounts; wealth needs market prices or estimates.", 2: "Divisions have no share price of their own.", 3: "It is built on shareholders' interests." },
      why: "The share price reflects investors' expectations of all future cash flows, when they will arrive and how risky they are. Accounting profit covers one period and ignores risk.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-02", o: "a2b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO are weaknesses of profit maximisation as a financial objective?",
      options: [
        "Profit can be changed by choice of accounting policies",
        "Profit is not reported to shareholders",
        "Profit ignores the risk of the returns",
        "Profit allows for the time value of money",
        "Profit cannot be measured"
      ],
      answer: [0, 2],
      wrong: { 1: "Profit is reported in the published accounts.", 3: "Profit makes no allowance for the time value of money; that is a weakness.", 4: "Profit is measured every period." },
      why: "Profit depends on accounting policies such as depreciation, and two plans with the same profit can carry very different risk, which profit does not show.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-03", o: "a2b", type: "num", marks: 2, diff: 2,
      stem: "Tellwick Co had earnings of $8.4m last year with 40m ordinary shares in issue. This year its earnings are $10.5m, after it issued 5m new shares at the start of the year. What is the percentage growth in earnings per share? Give your answer to one decimal place.",
      answer: { value: 11.1, dp: 1, unit: "%" },
      steps: [
        "EPS last year = $8.4m ÷ 40m = 21.0 cents.",
        "EPS this year = $10.5m ÷ 45m = 23.33 cents.",
        "Growth = (23.33 - 21.0) ÷ 21.0 x 100 = 11.1%."
      ],
      why: "EPS growth allows for the new shares. Earnings grew by 25%, but the 5m extra shares share those earnings, so EPS grew by only 11.1%.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-04", o: "a2b", type: "mc", marks: 2, diff: 3,
      stem: "Palvessa Co has earnings of $20m and 100m shares. It uses $60m of cash, which was earning 5% a year after tax, to buy back 20m of its own shares. Its other earnings are unchanged. What will its earnings per share be after the buyback?",
      options: ["25.00 cents", "21.25 cents", "17.00 cents", "20.00 cents"],
      answer: 1,
      wrong: { 0: "This ignores the $3m of after-tax interest lost on the cash spent.", 2: "This divides the new earnings by the old 100m shares, ignoring the buyback.", 3: "This is the EPS before the buyback." },
      why: "Lost income = $60m x 5% = $3m, so earnings fall to $17m; shares fall to 80m. EPS = $17m ÷ 80m = 21.25 cents, up from 20 cents, though no value has been created.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-05", o: "a2b", type: "mc", marks: 2, diff: 3,
      stem: "Quorvelle Co can invest in a project expected to return 8% a year after tax, financed by debt costing 5% after tax. Its shareholders require 12% for the risk of such a project. Which statement is correct?",
      options: [
        "EPS will fall, and shareholder wealth will rise",
        "EPS will rise, and shareholder wealth will rise",
        "EPS will fall, and shareholder wealth will fall",
        "EPS will rise, but shareholder wealth may fall"
      ],
      answer: 3,
      wrong: { 0: "The project earns more than the debt costs, so EPS rises.", 1: "A return below the 12% shareholders require for the risk does not add to their wealth.", 2: "EPS rises because earnings grow by more than the interest cost." },
      why: "EPS rises because the project earns more than the interest. But EPS ignores the higher risk and the return shareholders require; at 8% against 12%, the project can reduce wealth.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-06", o: "a2b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about financial objectives true or false?",
      rows: [
        "For a listed company, shareholder wealth comes from the share price and dividends.",
        "Growth in EPS always means shareholder wealth has risen.",
        "A company can raise its EPS by buying back its own shares.",
        "Profit maximisation takes account of the risk of returns."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Wealth is capital growth plus dividends. EPS ignores risk, so it can rise while value falls; a buyback cuts the number of shares and lifts EPS; profit ignores risk.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-07", o: "a2b", type: "mc", marks: 2, diff: 1,
      stem: "Tobias, chief executive of Gallowvane Co, says the company aims to earn enough profit to keep shareholders content while also meeting the wishes of staff and customers. This approach is called ________. Which word correctly completes this sentence?",
      options: ["empire building", "maximising", "satisficing", "short-termism"],
      answer: 2,
      wrong: { 0: "Empire building is growth for managers' own status.", 1: "Maximising seeks the best result for one objective, not an adequate one for several.", 3: "Short-termism favours this year's results over the future." },
      why: "Satisficing means aiming for satisfactory results across several stakeholder groups rather than the maximum for shareholders.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-08", o: "a2b", type: "num", marks: 2, diff: 2,
      stem: "Over the year, the share price of Mordavel Co rose from $3.60 to $3.84 and it paid a dividend of $0.15 a share. It has 25m shares in issue. By how much did its shareholders' wealth increase over the year? Give your answer in $m to two decimal places.",
      answer: { value: 9.75, dp: 2, unit: "$m" },
      steps: [
        "Gain per share = ($3.84 - $3.60) + $0.15 = $0.39.",
        "Total increase = $0.39 x 25m = $9.75m."
      ],
      why: "Shareholders' wealth rises by the increase in the value of their shares plus the dividends they receive.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-09", o: "a2b", type: "mc", marks: 2, diff: 2,
      stem: "Rossmerin Co's earnings per share is 50 cents. Its objective is to grow EPS by 6% a year. What EPS must it report in three years' time to meet the objective?",
      options: ["59.0 cents", "56.2 cents", "63.1 cents", "59.6 cents"],
      answer: 3,
      wrong: { 0: "This adds 6% three times to the original 50 cents, ignoring compounding.", 1: "This compounds for two years instead of three.", 2: "This compounds for four years instead of three." },
      why: "Growth compounds: 50 x 1.06 x 1.06 x 1.06 = 50 x 1.191 = 59.6 cents.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-10", o: "a2b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO are problems with using growth in earnings per share as a company's main financial objective?",
      options: [
        "EPS can be raised by actions that add no value",
        "EPS cannot be compared from one year to the next",
        "EPS takes no account of the risk taken to earn profits",
        "EPS is not affected by the company's profit",
        "EPS includes the effect of share price changes"
      ],
      answer: [0, 2],
      wrong: { 1: "EPS is designed to be compared over time.", 3: "EPS is based directly on profit.", 4: "EPS uses earnings and the number of shares, not the share price." },
      why: "Buybacks and cheap debt can lift EPS without creating value, and a riskier strategy can raise EPS while lowering the share price.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-11", o: "a2b", type: "mc", marks: 2, diff: 1,
      stem: "Why does financial management assume that a company's primary objective is to maximise the wealth of its shareholders?",
      options: [
        "Shareholders are the only stakeholders the law protects",
        "Shareholders own the company and bear its residual risk",
        "Shareholders receive a fixed return each year",
        "Shareholders decide the company's day-to-day operations"
      ],
      answer: 1,
      wrong: { 0: "The law protects many stakeholders, such as employees and creditors.", 2: "Lenders receive a fixed return; shareholders receive what is left.", 3: "Directors and managers run the company day to day." },
      why: "Shareholders own the company, take what is left after everyone else is paid, and so carry the most risk; maximising their wealth is the objective financial management assumes.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-12", o: "a2b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: The wealth of the shareholders of an unlisted company cannot be read from a share price, so it must be estimated. 2: Maximising shareholder wealth means the directors can ignore other stakeholders. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: other stakeholders' needs act as constraints and many support value.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: without a market price, value must be estimated." },
      why: "An unlisted company's value is estimated, for example from the present value of expected cash flows. Pursuing shareholder wealth still means meeting the needs of other stakeholders.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-13", o: "a2b", type: "mc", marks: 2, diff: 2,
      stem: "Hartsey Co can choose one of two projects of equal cost. Project X raises profit sooner. Project Y raises profit later, but its cash flows have the higher net present value at the company's cost of capital. Which objective would lead the company to choose Project Y?",
      options: [
        "Maximising this year's profit",
        "Maximising next year's EPS",
        "Maximising sales revenue",
        "Maximising shareholder wealth"
      ],
      answer: 3,
      wrong: { 0: "Project X gives more profit sooner.", 1: "Project X lifts earnings sooner.", 2: "Revenue is not what the NPV measures." },
      why: "NPV measures the increase in shareholder wealth, allowing for the timing and risk of cash flows. Short-term profit or EPS targets would favour Project X.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-14", o: "a2b", type: "num", marks: 2, diff: 3,
      stem: "Brankovel Co's objective is steady dividend growth. Four years ago it paid a dividend of 20 cents a share; this year it paid 26 cents. What is its average annual dividend growth rate over the four years? Give your answer as a percentage to one decimal place.",
      answer: { value: 6.8, dp: 1, unit: "%" },
      steps: [
        "Total growth factor = 26 ÷ 20 = 1.30.",
        "Annual growth = 1.30 to the power 1/4 - 1 = 1.0678 - 1.",
        "Average annual growth = 6.8%."
      ],
      why: "Growth compounds, so take the fourth root of the total growth factor. A simple average (30% ÷ 4 = 7.5%) overstates the rate.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-15", o: "a2b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements about profit maximisation as a company's objective is FALSE?",
      options: [
        "It may lead managers to take short-term decisions",
        "It ignores the timing of returns",
        "It reflects the return shareholders require for risk",
        "The profit figure depends on the accounting policies chosen"
      ],
      answer: 2,
      wrong: { 0: "This is true: profit targets can encourage short-term cuts.", 1: "This is true: profit covers one period.", 3: "This is true: depreciation and other policies change profit." },
      why: "Accounting profit deducts no charge for the return shareholders require and says nothing about how risky the profits are, so the third statement is false.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-16", o: "a2a", type: "mc", marks: 2, diff: 2,
      stem: "Olvera Foods Co's mission is to become the leading maker of organic baby food in its home market. Its corporate objective is to double market share to 30% within five years, and its corporate strategy is to buy smaller organic producers and build one national brand. The board wants a financial objective that supports this strategy. Which of the following is a financial objective?",
      options: [
        "Win a 30% share of the organic baby food market",
        "Buy two regional organic producers each year",
        "Grow earnings per share by 6% a year with gearing under 40%",
        "Launch a single national brand within three years"
      ],
      answer: 2,
      wrong: { 0: "Market share is the corporate objective, not a financial objective.", 1: "Buying producers is the corporate strategy itself, not a financial target.", 3: "Building a brand is a marketing aim within the strategy." },
      why: "A financial objective is stated in financial terms (earnings, returns, gearing) and supports the corporate objective. Growing EPS while capping gearing limits the risk of funding the acquisitions with debt.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-16", o: "a2b", type: "mr", marks: 2, diff: 2,
      stem: "The directors of Holvane Co receive a bonus if earnings per share grow by at least 8% this year. To reach the target they plan to fund an expansion entirely with new borrowing rather than new shares, and to cut spending on research and staff training, which would only pay off in later years. Which TWO of the following are weaknesses of EPS growth as Holvane's main financial objective?",
      options: [
        "It can be raised by cutting spending that creates value in later years",
        "It ignores the extra risk to shareholders that higher gearing brings",
        "It is not affected by the number of shares in issue",
        "It cannot be compared from one year to the next"
      ],
      answer: [0, 1],
      wrong: { 2: "EPS is earnings divided by the number of shares, so issuing shares lowers it: that is why the directors prefer borrowing.", 3: "EPS is easy to compare over time; that is one reason it is popular." },
      why: "EPS is an accounting, short-term measure: it can rise while long-term value falls, and it says nothing about risk. Shareholder wealth depends on future cash flows and their risk, which is why EPS growth is a weaker objective.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-a2-01", area: "a", o: ["a2a", "a2b"],
      scenario: "Morvale Co is a listed maker of bicycles whose mission is 'to get more people cycling'. Its corporate objective is to become the largest seller of electric bicycles in its home market within five years. The board has set these financial objectives: maximise shareholder wealth, grow earnings per share (EPS) by at least 5% a year, and keep gearing (debt to equity, at book value) below 40%; gearing is now 30%. At the start of Year 3 Morvale issued 15m new shares to build an electric bicycle factory, which will reach full output in Year 5. Figures for the last three years are below.",
      table: { caption: "Morvale Co", head: ["", "Year 1", "Year 2", "Year 3"], rows: [["Earnings ($m)", "30.0", "33.0", "34.5"], ["Shares in issue (m)", "100", "100", "115"], ["Dividend per share (cents)", "12", "13", "14"], ["Share price at year end ($)", "4.80", "5.10", "5.40"]] },
      items: [
        {
          id: "mtq-a2-01-1", type: "num", marks: 2, diff: 2,
          stem: "By what percentage did Morvale's EPS fall from Year 2 to Year 3? Give your answer to one decimal place.",
          answer: { value: 9.1, dp: 1, unit: "%" },
          steps: [
            "EPS Year 2 = $33.0m ÷ 100m = 33.0 cents.",
            "EPS Year 3 = $34.5m ÷ 115m = 30.0 cents.",
            "Fall = (33.0 - 30.0) ÷ 33.0 x 100 = 9.1%."
          ],
          why: "Earnings rose by 4.5%, but the 15m new shares share them, so EPS fell.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a2-01-2", type: "mc", marks: 2, diff: 2,
          stem: "What is the best explanation of the fall in EPS in Year 3?",
          options: [
            "The company's profits fell during the year",
            "New shares were issued before the factory they funded could earn",
            "The higher dividend reduced the company's earnings",
            "Gearing rose above the board's target"
          ],
          answer: 1,
          wrong: { 0: "Earnings rose from $33.0m to $34.5m.", 2: "Dividends are paid out of earnings; they do not reduce them.", 3: "The factory was funded by shares, which lowers gearing." },
          why: "The share issue added 15% more shares in Year 3, but the factory does not reach full output until Year 5, so earnings per share fell for now.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a2-01-3", type: "mr", marks: 2, diff: 1,
          stem: "Which TWO of the following are financial objectives of Morvale?",
          options: [
            "Grow EPS by at least 5% a year",
            "Get more people cycling",
            "Keep gearing below 40%",
            "Become the largest seller of electric bicycles",
            "Build an electric bicycle factory"
          ],
          answer: [0, 2],
          wrong: { 1: "This is the mission, with no figures.", 3: "This is the corporate objective, measured in market position.", 4: "This is part of the strategy, not an objective." },
          why: "Financial objectives are targets in financial terms: EPS growth and a gearing ceiling.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a2-01-4", type: "mc", marks: 2, diff: 2,
          stem: "A director proposes funding a second factory entirely with a bank loan, which would take gearing to 48%. How should the board view the gearing objective in deciding on this proposal?",
          options: [
            "As irrelevant, because the factory supports the corporate objective",
            "As the primary objective, overriding shareholder wealth",
            "As a constraint the loan would breach, so the financing should change",
            "As a non-financial objective that can be traded off freely"
          ],
          answer: 2,
          wrong: { 0: "Supporting the corporate objective does not remove limits on financial risk.", 1: "The primary objective remains shareholder wealth.", 3: "A gearing ratio is a financial target." },
          why: "The 40% ceiling limits financial risk. The second factory could still go ahead with a mix of debt and equity, or the board could consciously revise the target.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a2-01-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Morvale true or false?",
          rows: [
            "Shareholders' wealth fell in Year 3 because EPS fell.",
            "The Year 3 share issue supports Morvale's corporate objective.",
            "The EPS growth target may tempt directors to avoid projects that pay off slowly.",
            "Morvale's mission statement is a financial objective."
          ],
          cols: ["True", "False"],
          answer: [1, 0, 0, 1],
          why: "In Year 3 the share price rose by 30 cents and a 14 cent dividend was paid, so wealth rose despite lower EPS. The factory serves the e-bike objective. A yearly EPS target can deter slow-paying projects. The mission has no figures.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
