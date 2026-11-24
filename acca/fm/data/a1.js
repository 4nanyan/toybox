// ACCA FM part A1: The nature and purpose of financial management. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FM_DATA = window.ACCA_FM_DATA || {}).a1 = {
  lessons: {
    a1a: {
      cap: "What FM is for",
      tldr: "Financial management raises funds, invests them and decides what to return to owners, so as to create value for shareholders.",
      icon: "coins",
      points: [
        { h: "The job", t: "**Financial management** is the planning, raising, use and control of an organisation's funds. For a company the aim it serves is to **maximise shareholder wealth**." },
        { h: "Investment decisions", t: "Which assets and projects to put money into: new plant, a new product, buying another business. Financial management judges them on future **cash flows**, their timing and their risk." },
        { h: "Financing decisions", t: "Where the money comes from: retained earnings, new shares, loans, bonds, leases. The choice affects the **cost of capital**, gearing and the company's risk." },
        { h: "Dividend decisions", t: "How much of each year's earnings to pay out and how much to **retain**. Retained earnings are the largest source of finance for many companies." },
        { h: "Decisions are linked", t: "A larger dividend leaves less retained cash, so more **external finance** may be needed for the same investment. A new project must be paid for. The three decisions are taken together." },
        { h: "Short term too", t: "**Working capital management** (inventory, receivables, payables and cash) is part of financial management: it keeps the business able to pay its debts as they fall due." },
        { h: "Strategic and operational", t: "**Strategic** financial decisions shape the business for years: major investments, the long-term mix of debt and equity, dividend policy. **Operational** ones are short-term and routine, such as which supplier invoices to pay this week." },
        { h: "Planning and control", t: "**Financial planning** makes sure funds are there when needed (forecasts, facilities arranged in advance). **Financial control** checks that funds are used as planned and well." }
      ],
      visual: {
        kind: "cycle", title: "The three decisions feed each other",
        steps: [
          { h: "Financing", t: "Raise funds from shares, debt or retained earnings" },
          { h: "Investment", t: "Put funds into projects that add value" },
          { h: "Returns", t: "Projects generate cash for the company" },
          { h: "Dividend", t: "Pay out part of earnings, retain the rest" }
        ]
      },
      terms: [
        { t: "Financial management", d: "The planning, raising, use and control of an organisation's funds to meet its objectives." },
        { t: "Investment decision", d: "A choice about which assets or projects to put the organisation's funds into." },
        { t: "Financing decision", d: "A choice about where the funds come from: equity, debt or retained earnings, and in what mix." },
        { t: "Dividend decision", d: "A choice about how much of earnings to pay to shareholders and how much to keep in the business." },
        { t: "Working capital management", d: "Managing inventory, receivables, payables and cash so the business can pay its short-term debts." }
      ],
      example: {
        scenario: "Brackvane Co plans a $12m new production line. It has $5m of cash from this year's earnings and usually pays a dividend of $3m.",
        steps: [
          "Investment decision: is the line worth $12m? Judge it on the present value of its future cash flows.",
          "Dividend decision: if the $3m dividend is paid, only $2m of this year's cash is left for the line.",
          "Financing decision: the remaining $10m must come from new shares or debt, which changes gearing and risk.",
          "Cutting the dividend to $1m would leave $4m retained, so only $8m of new finance would be needed."
        ],
        answer: "The three decisions cannot be taken one at a time: the dividend changes how much finance is needed for the investment."
      },
      traps: [
        { wrong: "Financial management is the same as keeping the books.", right: "It is about raising and using funds for the future; bookkeeping records the past." },
        { wrong: "The three decisions are independent.", right: "Dividends reduce retained earnings, so they change the finance needed for investment." },
        { wrong: "Only long-term decisions count.", right: "Working capital management is part of financial management too." },
        { wrong: "The aim is the highest profit this year.", right: "The aim is shareholder wealth, which depends on cash flows over time and their risk." }
      ],
      check: {
        q: "Deciding whether to fund a new warehouse with a bank loan or a share issue is which kind of decision?",
        options: ["An investment decision", "A financing decision", "A dividend decision"],
        answer: 1,
        why: "Choosing the source of funds is a financing decision; whether to build the warehouse at all is the investment decision."
      }
    },
    a1b: {
      cap: "FM and accounting",
      tldr: "Financial accounting reports the past, management accounting serves managers, and financial management uses both to raise and invest funds.",
      icon: "layers",
      points: [
        { h: "Financial accounting", t: "Records transactions and reports the **past** results and position to **external** users such as shareholders and lenders, in formats set by law and accounting standards." },
        { h: "Management accounting", t: "Gives **managers** information for planning, control and decisions: costs, budgets, variances, forecasts. No required format; it can cover products, departments or the future." },
        { h: "Financial management", t: "Decides how to **raise** funds, how to **invest** them and what to return to owners. It looks ahead, often many years, at cash flows, risk and market values." },
        { h: "Cash, not profit", t: "Financial management works with **cash flows** and their timing. Accounting profit includes non-cash items such as depreciation and depends on accounting policies." },
        { h: "Market values", t: "Shareholder wealth is shown by the **market value** of shares, not the book value of equity in the statement of financial position." },
        { h: "How they connect", t: "Financial accounts tell investors and lenders how the company has done, which affects the terms on which it can raise funds. Management accounting supplies the cost forecasts that investment appraisal needs." }
      ],
      visual: {
        kind: "compare", title: "Three disciplines side by side",
        cols: ["Financial accounting", "Management accounting", "Financial management"],
        rows: [
          { h: "Main users", cells: ["Shareholders, lenders, tax authorities", "Managers inside the business", "Directors deciding on funds"] },
          { h: "Time focus", cells: ["The past year", "Past, present and near future", "The future, often years ahead"] },
          { h: "Format", cells: ["Set by law and standards", "Whatever managers need", "No set format"] },
          { h: "Main measure", cells: ["Profit and book values", "Costs, budgets, variances", "Cash flows and market values"] },
          { h: "Question asked", cells: ["How did we do?", "How should we run it?", "Where to raise and invest funds?"] }
        ]
      },
      terms: [
        { t: "Financial accounting", d: "Recording transactions and reporting an entity's past results and position to external users, under law and accounting standards." },
        { t: "Management accounting", d: "Preparing information for managers to plan, control and take decisions, in whatever form is useful." },
        { t: "Book value of equity", d: "Shareholders' equity as shown in the statement of financial position, based on accounting figures." },
        { t: "Market value of equity", d: "The number of shares multiplied by the share price: what investors think the shares are worth." }
      ],
      example: {
        scenario: "Doverell Co is deciding whether to open a new store. Its published accounts show profit of $6m last year; its cost accountant forecasts the store's running costs.",
        steps: [
          "Financial accounting: last year's audited profit tells lenders how the company has done, which helps when it asks for a loan.",
          "Management accounting: the store's forecast costs and revenues are worked out for managers.",
          "Financial management: those forecasts are turned into incremental cash flows and discounted to an NPV.",
          "Financial management also decides how the store is financed and what that does to gearing."
        ],
        answer: "Each discipline supplies part of the picture; the decision itself is a financial management one, made on future cash flows."
      },
      traps: [
        { wrong: "Management accounting must follow accounting standards.", right: "Only financial accounting for external reporting must; management accounting has no required format." },
        { wrong: "Book value of equity measures shareholder wealth.", right: "For a listed company, shareholder wealth is the market value of the shares." },
        { wrong: "Financial managers can ignore the published accounts.", right: "Investors and lenders read them, so they affect the cost and availability of finance." },
        { wrong: "Projects are judged on accounting profit.", right: "Financial management judges them on future incremental cash flows and their timing." }
      ],
      check: {
        q: "Which discipline prepares the statement of financial position to accounting standards for shareholders?",
        options: ["Financial accounting", "Management accounting", "Financial management"],
        answer: 0,
        why: "Reporting the past to external users under law and accounting standards is financial accounting."
      }
    }
  },
  questions: [
    // a1a: what financial management is and what it is for
    {
      id: "a1a-01", o: "a1a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT one of the three main decisions of financial management?",
      options: ["The investment decision", "The financing decision", "The pricing decision", "The dividend decision"],
      answer: 2,
      wrong: { 0: "Choosing which assets and projects to fund is one of the three main decisions.", 1: "Choosing the sources of funds is one of the three main decisions.", 3: "Choosing how much of earnings to pay out is one of the three main decisions." },
      why: "Financial management is built on the investment, financing and dividend decisions. Setting selling prices is a marketing and management accounting matter.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-02", o: "a1a", type: "mr", marks: 2, diff: 1,
      stem: "The finance team of Halvery Co has listed its tasks for the coming year. Which TWO of them are investment decisions?",
      options: [
        "Buying a rival's factory to expand capacity",
        "Issuing five-year bonds to replace an overdraft",
        "Buying equipment for a new product range",
        "Cutting the interim dividend by a third",
        "Repaying a bank loan two years early"
      ],
      answer: [0, 2],
      wrong: { 1: "Changing the source of funds is a financing decision.", 3: "How much to pay out to shareholders is a dividend decision.", 4: "Repaying debt changes how the company is funded: a financing decision." },
      why: "Investment decisions are about which assets to put funds into: a factory and new equipment. Bonds and loan repayments are financing decisions; the dividend cut is a dividend decision.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-03", o: "a1a", type: "match", marks: 2, diff: 1,
      stem: "Match each matter being considered by the board of Morrant Co to the financial management decision it belongs to.",
      rows: [
        "Whether to raise new funds through a bank loan or a share issue",
        "Which of two machines to buy for the packing line",
        "How much of this year's profit to pay to shareholders",
        "What long-term mix of debt and equity to aim for"
      ],
      cols: ["Investment", "Financing", "Dividend"],
      answer: [1, 0, 2, 1],
      why: "The source and mix of funds are financing decisions, buying a machine is an investment decision, and the payout is the dividend decision.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-04", o: "a1a", type: "mc", marks: 2, diff: 2,
      stem: "Tesswick Co has decided to raise its dividend this year from $2m to $5m. It still plans to go ahead with a $9m expansion. What is the most direct effect of the dividend decision on its other financial decisions?",
      options: [
        "The expansion's net present value falls by $3m",
        "More of the expansion must be funded from outside the company",
        "The company's cost of debt falls because shareholders are paid more",
        "There is no effect, because dividends are paid out of profit, not cash"
      ],
      answer: 1,
      wrong: { 0: "The project's NPV depends on its own cash flows, not on how much dividend is paid.", 2: "A higher payout leaves less cash in the business; it does not make borrowing cheaper.", 3: "Dividends are paid in cash, so a larger dividend leaves less cash to invest." },
      why: "Retained earnings are a source of finance. Paying $3m more in dividends leaves $3m less retained, so that much more must be raised from new shares or debt: the dividend, financing and investment decisions are linked.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-05", o: "a1a", type: "mc", marks: 2, diff: 1,
      stem: "Quillon Co prepares a five-year forecast of its cash needs and arranges a committed loan facility a year before the money will be spent. Which part of financial management is this?",
      options: ["Financial control", "Financial reporting", "Dividend policy", "Financial planning"],
      answer: 3,
      wrong: { 0: "Financial control checks how funds are used once plans are in place.", 1: "Financial reporting presents past results to external users.", 2: "Dividend policy is about how much of earnings to pay out." },
      why: "Financial planning makes sure the organisation will have the funds it needs, when it needs them, by forecasting and arranging finance in advance.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-06", o: "a1a", type: "mc", marks: 2, diff: 1,
      stem: "Each month the finance manager of Brendle Co compares actual spending on a building project with its budget and investigates any overspend of more than 5%. Which part of financial management is this?",
      options: ["Financial control", "Financial planning", "The financing decision", "The dividend decision"],
      answer: 0,
      wrong: { 1: "Planning comes first: forecasting needs and arranging funds before they are spent.", 2: "No choice of funding source is being made.", 3: "Nothing here concerns payments to shareholders." },
      why: "Financial control monitors whether funds are being used as planned and efficiently, and acts on differences.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-07", o: "a1a", type: "mc", marks: 2, diff: 1,
      stem: "Consider these statements. 1: A company's financial management decisions should be judged by their effect on shareholder wealth. 2: Financial management covers only long-term decisions, leaving the management of cash and receivables to others. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: working capital management, including cash and receivables, is part of financial management.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: for a company, financial management serves the aim of maximising shareholder wealth." },
      why: "For a company, financial management aims to maximise shareholder wealth, and it covers the short term (working capital) as well as the long term (investment, financing, dividends).",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-08", o: "a1a", type: "mr", marks: 2, diff: 2,
      stem: "Vantrel Co must find $20m for a new distribution centre that its board has already approved. Which TWO matters will its financial manager weigh up in making the financing decision?",
      options: [
        "The cost of each possible source of funds",
        "The effect of each source on gearing and financial risk",
        "The net present value of the distribution centre",
        "The payback period of the distribution centre",
        "Whether the centre should be built in the north or the south"
      ],
      answer: [0, 1],
      wrong: { 2: "The NPV was part of the investment decision, already taken.", 3: "Payback is an investment appraisal measure, not a financing matter.", 4: "Where to build is part of the investment decision." },
      why: "The financing decision compares sources of funds on their cost and on what they do to the company's gearing and risk; whether and where to invest has already been decided.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-09", o: "a1a", type: "mc", marks: 2, diff: 1,
      stem: "Managing the levels of inventory, receivables, payables and cash so that a business can pay its debts as they fall due is called ________. Which words correctly complete this sentence?",
      options: ["working capital management", "investment appraisal", "capital structure planning", "dividend policy"],
      answer: 0,
      wrong: { 2: "Capital structure is the long-term mix of debt and equity.", 1: "Investment appraisal judges long-term projects.", 3: "Dividend policy is about payments to shareholders." },
      why: "Working capital management is the short-term side of financial management: current assets and current liabilities, and the cash cycle between them.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-10", o: "a1a", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about financial management true or false?",
      rows: [
        "Financial management covers decisions about obtaining funds and about using them.",
        "The investment, financing and dividend decisions can each be taken without affecting the others.",
        "Financial management is concerned with the timing of cash flows as well as their amount.",
        "Financial management is relevant only to companies listed on a stock exchange."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Financial management covers raising and using funds, and it judges decisions on future cash flows and when they arrive. The three decisions are linked through retained earnings, and every organisation that has funds needs to manage them.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-11", o: "a1a", type: "mc", marks: 2, diff: 2,
      stem: "The board of Corbisk Co has just approved a $40m new plant. Which question must its financial manager answer next?",
      options: [
        "Which depreciation method the plant should use",
        "Which audit firm should check the plant's accounts",
        "Whether the plant's products should be costed by activity",
        "How the $40m will be raised"
      ],
      answer: 3,
      wrong: { 0: "Depreciation policy is a financial accounting matter.", 2: "Product costing methods belong to management accounting.", 1: "Appointing auditors is a governance matter for shareholders and the board." },
      why: "Once an investment is approved, the financing decision follows: from which sources, at what cost and with what effect on gearing the funds will be raised.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-12", o: "a1a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is an operational, rather than a strategic, financial management decision?",
      options: [
        "Setting a target gearing ratio for the next ten years",
        "Deciding to buy a competitor for $60m",
        "Choosing which supplier invoices to pay this week",
        "Setting a dividend policy for the next five years"
      ],
      answer: 2,
      wrong: { 0: "A long-term target for the mix of debt and equity is a strategic decision.", 1: "A major acquisition shapes the whole business: strategic.", 3: "A dividend policy over several years is a long-term decision." },
      why: "Operational decisions are short-term and routine, such as day-to-day cash and payables management. Long-term gearing, acquisitions and dividend policy are strategic.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-13", o: "a1a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT usually part of the work of a company's financial manager?",
      options: [
        "Forecasting how much cash the company will need",
        "Raising long-term finance for new projects",
        "Appraising proposed capital projects",
        "Giving the independent audit opinion on the accounts"
      ],
      answer: 3,
      wrong: { 0: "Cash forecasting is central to financial planning.", 1: "Raising funds is the financing decision.", 2: "Judging projects is the investment decision." },
      why: "The audit opinion is given by independent external auditors, not by the company's own managers. Forecasting, raising funds and appraising projects are the financial manager's core work.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-14", o: "a1a", type: "mc", marks: 2, diff: 2,
      stem: "Pellavon Co has $15m of surplus cash. Its directors have searched hard and can find no project with a positive net present value, and expect none in the foreseeable future. What is the best use of the cash from a financial management point of view?",
      options: [
        "Invest in the best available projects, even with negative NPVs",
        "Return it to shareholders, for example by a special dividend",
        "Keep it in a current account paying no interest",
        "Use it to buy a business in an unrelated industry at any price"
      ],
      answer: 1,
      wrong: { 0: "Negative-NPV projects reduce shareholder wealth.", 2: "Idle cash earns nothing that shareholders could not earn better themselves.", 3: "Buying a business is worthwhile only if the price leaves a positive NPV." },
      why: "If the company cannot invest the funds at a return at least equal to what shareholders require, it adds most to their wealth by giving the cash back so they can invest it elsewhere.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-15", o: "a1a", type: "mc", marks: 2, diff: 2,
      stem: "Saltrove Co is profitable but has twice been late paying its suppliers this year, because its cash was tied up in slow-moving inventory. Which area of financial management has failed?",
      options: ["The dividend decision", "Working capital management", "Capital structure planning", "Investment appraisal"],
      answer: 1,
      wrong: { 0: "No problem with payments to shareholders is described.", 2: "The mix of long-term debt and equity is not the cause.", 3: "No long-term project is involved." },
      why: "Profit does not pay bills: cash does. Managing inventory, receivables, payables and cash so that debts can be paid on time is working capital management.",
      rev: ['solve', 'fact']
    },
    // a1b: financial management, financial accounting and management accounting
    {
      id: "a1b-01", o: "a1b", type: "match", marks: 2, diff: 1,
      stem: "Match each task carried out at Linvaret Co to the discipline it belongs to.",
      rows: [
        "Preparing the annual statement of financial position to IFRS",
        "Setting standard costs and analysing variances",
        "Deciding whether to fund a new factory with a bond issue",
        "Producing the published statement of cash flows"
      ],
      cols: ["Financial accounting", "Management accounting", "Financial management"],
      answer: [0, 1, 2, 0],
      why: "Published statements are financial accounting; standard costs and variances are management accounting; choosing how to finance an investment is financial management.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-02", o: "a1b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following best describes financial accounting?",
      options: [
        "Planning how to raise and invest funds for the future",
        "Recording transactions and reporting past results to external users",
        "Providing cost and budget information for managers' decisions",
        "Managing the company's relationships with its banks"
      ],
      answer: 1,
      wrong: { 0: "Raising and investing funds is financial management.", 2: "Information for managers' decisions is management accounting.", 3: "Bank relationships are part of treasury, within financial management." },
      why: "Financial accounting records transactions and reports the entity's past performance and position to shareholders, lenders and others outside it, following law and accounting standards.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-03", o: "a1b", type: "mc", marks: 2, diff: 2,
      stem: "Which feature do management accounting and financial management share, but financial accounting does not?",
      options: [
        "They are concerned with the organisation's money",
        "They use information about the organisation's past",
        "They have no format required by law or accounting standards",
        "They are used by the organisation's directors"
      ],
      answer: 2,
      wrong: { 0: "All three are concerned with money.", 1: "All three use past information to some extent.", 3: "Directors use all three, including the published accounts." },
      why: "Financial accounting for external reporting must follow law and accounting standards. Management accounting and financial management produce whatever information decisions need, in any form.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-04", o: "a1b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO are reasons why financial management judges decisions on cash flows rather than on accounting profit?",
      options: [
        "Profit includes non-cash items such as depreciation",
        "Shareholder wealth depends on the cash a company generates and when",
        "Profit is always higher than cash flow",
        "Cash flows are audited but profit is not",
        "Accounting profit already deducts a charge for the cost of equity"
      ],
      answer: [0, 1],
      wrong: { 2: "Profit can be higher or lower than cash flow in any year.", 3: "The published profit is audited; cash flow forecasts are not.", 4: "Profit deducts interest on debt but no charge for the cost of equity." },
      why: "Profit depends on accounting policies and non-cash items. The value of a business to its owners comes from the cash it generates, so financial management discounts future cash flows.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-05", o: "a1b", type: "mc", marks: 2, diff: 1,
      stem: "Jonas is studying Fenvarrow Co. Its statement of financial position shows equity of $50m. It has 40m shares in issue, trading at $3.00 each. For financial management purposes, what is the value of the shareholders' stake in the company?",
      options: ["$50m", "$40m", "$120m", "$170m"],
      answer: 2,
      wrong: { 0: "This is the book value of equity, based on accounting figures.", 1: "This is the number of shares, not their value.", 3: "This adds book value to market value, counting the stake twice." },
      why: "Financial management measures shareholder wealth at market value: 40m shares x $3.00 = $120m. Book value reflects historical accounting figures, not what investors think the shares are worth.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-06", o: "a1b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: Published financial statements are used by investors when deciding what a company's shares are worth. 2: Cost forecasts prepared by management accountants are used in investment appraisal. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: appraisal needs forecasts of costs and revenues.", 1: "Statement 1 is also correct: investors rely on published results.", 3: "Both statements describe how the disciplines connect." },
      why: "The disciplines feed each other: financial accounts inform investors and lenders, which affects the terms of finance, and management accounting supplies the forecasts that financial managers turn into cash flows.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-07", o: "a1b", type: "mc", marks: 2, diff: 1,
      stem: "Priya, finance director of Askerby Co, needs forecasts of the extra material, labour and overhead costs of a proposed new product so that she can appraise it. Which function is most likely to provide these?",
      options: ["Financial accounting", "Management accounting", "External audit", "Investor relations team"],
      answer: 1,
      wrong: { 0: "Financial accounting reports past results to outsiders.", 2: "External auditors give an opinion on published accounts.", 3: "Investor relations deals with communication with shareholders." },
      why: "Management accounting provides costing and forecasting information for managers' decisions; the financial manager then uses it in the investment appraisal.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-08", o: "a1b", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about the three disciplines true or false?",
      rows: [
        "Financial accounting is mainly concerned with past transactions.",
        "Management accounting reports must follow IFRS.",
        "Management accounting may report on a single product or department.",
        "Financial accounting information is of no use to a financial manager."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Financial accounting reports the past; management accounting has no required format and can cover any part of the business. Published accounts matter to financial managers because investors and lenders use them.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-09", o: "a1b", type: "mc", marks: 2, diff: 1,
      stem: "________ is mainly concerned with providing information to managers for planning, control and decision-making. Which words correctly complete this sentence?",
      options: ["Financial accounting", "Financial management", "Statutory external reporting", "Management accounting"],
      answer: 3,
      wrong: { 0: "Financial accounting reports to external users.", 1: "Financial management takes funding and investment decisions; it uses such information rather than providing it.", 2: "Statutory reporting is the legally required external reporting." },
      why: "Management accounting serves internal users: managers who plan, control and decide.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-10", o: "a1b", type: "mc", marks: 2, diff: 2,
      stem: "Rowtham Co's financial accountant reports a profit of $8m for the year. The financial manager says this figure is not the right basis for deciding whether to go ahead with a proposed new project. Why?",
      options: [
        "Reported profit has not been checked by the auditors",
        "Reported profit ignores the company's revenue",
        "The project should be judged on its own future cash flows",
        "Reported profit already deducts the return shareholders require"
      ],
      answer: 2,
      wrong: { 0: "Published profit is audited.", 1: "Profit is revenue less expenses, so it does not ignore revenue.", 3: "Profit deducts no charge for the cost of equity." },
      why: "Past profit describes the whole company's history. A project is judged on the extra cash flows it will cause in future, discounted for their timing and risk.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-11", o: "a1b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements about the differences between financial accounting and management accounting is FALSE?",
      options: [
        "Financial accounting is for external users; management accounting for internal users",
        "Financial accounting follows standards; management accounting has no required format",
        "Financial accounting covers the whole entity; management accounting may cover one product",
        "Financial accounting is in money; management accounting never uses money"
      ],
      answer: 3,
      wrong: { 0: "This is a true difference in users.", 1: "This is a true difference in rules.", 2: "This is a true difference in scope." },
      why: "Management accounting uses money measures heavily (costs, budgets, variances) as well as non-financial ones, so the last statement is false.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-12", o: "a1b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following best describes how financial management relates to financial accounting and management accounting?",
      options: [
        "It uses information from both to take funding and investment decisions",
        "It replaces both once a company is listed",
        "It checks that both have been prepared correctly",
        "It is a part of financial accounting dealing with cash"
      ],
      answer: 0,
      wrong: { 1: "Listed companies need all three.", 2: "Checking accounts is the work of auditors.", 3: "It is a separate discipline that looks forward, not part of reporting." },
      why: "Financial accounting and management accounting provide information; financial management uses it, with market information, to decide how to raise, invest and return funds.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-13", o: "a1b", type: "mc", marks: 2, diff: 1,
      stem: "What is the usual time focus of financial management?",
      options: [
        "The future, often years ahead",
        "The financial year just ended, as reported",
        "The current month's budget",
        "The company's history since it was formed"
      ],
      answer: 0,
      wrong: { 1: "Reporting the year just ended is financial accounting.", 2: "Monthly budgetary control is a management accounting focus.", 3: "Historical records are the domain of financial accounting." },
      why: "Financial management decides on investments, finance and dividends whose effects run for years, so it works with forecasts of future cash flows.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-14", o: "a1b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are financial accounting tasks?",
      options: [
        "Preparing the published annual report",
        "Recording sales invoices in the ledger",
        "Calculating the company's cost of capital",
        "Deciding the level of the final dividend",
        "Choosing between leasing and buying a machine"
      ],
      answer: [0, 1],
      wrong: { 2: "The cost of capital is used in investment and financing decisions: financial management.", 3: "The dividend decision is financial management.", 4: "Lease or buy is a financing decision: financial management." },
      why: "Recording transactions and preparing the published accounts are financial accounting. The cost of capital, dividends and lease or buy are financial management decisions.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-15", o: "a1b", type: "mc", marks: 2, diff: 2,
      stem: "Amara is the new treasurer of Wexalder Co. Her role is to raise funds from banks and bond investors, manage the company's cash and deal with its interest rate and currency risks. To which discipline does her role belong?",
      options: ["Financial accounting", "Management accounting", "Internal audit", "Financial management"],
      answer: 3,
      wrong: { 0: "She is not recording transactions or preparing reports for outsiders.", 1: "She is not providing cost or budget information for managers.", 2: "Internal audit reviews controls; it does not raise funds." },
      why: "Treasury raises and manages funds and their risks: it is part of financial management.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-16", o: "a1a", type: "mr", marks: 2, diff: 2,
      stem: "Last month the board of Pennacott Co approved the purchase of a rival chain of garden centres for $45m. At this week's meeting it agreed to pay for the purchase by issuing ten-year loan notes rather than new shares, and to hold the final dividend at last year's level so that more of this year's earnings stay in the business. Which TWO of the main financial management decisions did the board take at this week's meeting?",
      options: [
        "The investment decision",
        "The financing decision",
        "The dividend decision",
        "The working capital decision"
      ],
      answer: [1, 2],
      wrong: { 0: "The investment decision, buying the rival chain, was taken last month, not at this week's meeting.", 3: "Nothing at the meeting concerned inventory, receivables, payables or cash; and working capital is not one of the three main decisions." },
      why: "Choosing loan notes over shares is a financing decision; setting the dividend, and so how much of earnings is retained, is the dividend decision. The investment decision had already been made.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-16", o: "a1b", type: "mc", marks: 2, diff: 2,
      stem: "At Brackwell Co, Selma prepares the annual financial statements for shareholders, Ravi produces monthly cost reports and budgets for the factory managers, and Tomas is assessing whether to raise a $10m bank loan to build a new warehouse. Consider these statements. 1: Tomas's work will draw on information produced by both Selma and Ravi. 2: Tomas's work, like Selma's, is mainly concerned with recording and reporting past transactions. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: financial management looks forward, to decisions about investment, finance and dividends.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: the loan decision needs published figures (gearing, covenants) and internal forecasts (costs, cash flows)." },
      why: "Financial management uses the outputs of financial accounting (reported results and position) and management accounting (costs, budgets, forecasts) to make forward-looking decisions; it is not about recording the past.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-a1-01", area: "a", o: ["a1a", "a1b"],
      scenario: "Kestrova Co is a family-owned maker of kitchen appliances that plans to list its shares next year. Its new finance director, Ines, has reviewed the finance team's work. She found that the team spends most of its time recording transactions and preparing the year-end accounts. She wants more attention on future decisions: a $30m factory extension the board approved last month; whether to fund it with a bank loan, new shares or retained earnings; and how much dividend to pay once the shares are listed. She also notes that the company made a profit of $7m last year but had to extend its overdraft twice to pay suppliers.",
      items: [
        {
          id: "mtq-a1-01-1", type: "match", marks: 2, diff: 1,
          stem: "Match each piece of work at Kestrova to the discipline it belongs to.",
          rows: [
            "Preparing the year-end accounts",
            "Deciding how to fund the factory extension",
            "Forecasting the extension's running costs for managers",
            "Deciding the dividend after listing"
          ],
          cols: ["Financial accounting", "Management accounting", "Financial management"],
          answer: [0, 2, 1, 2],
          why: "Year-end accounts are financial accounting; cost forecasts for managers are management accounting; how to fund the extension and what dividend to pay are financial management decisions.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a1-01-2", type: "mc", marks: 2, diff: 1,
          stem: "Which kind of decision has the board already taken about the factory extension?",
          options: ["An investment decision", "A financing decision", "A dividend decision", "A working capital decision"],
          answer: 0,
          wrong: { 1: "How to fund the extension is still to be decided.", 2: "The dividend is still to be decided.", 3: "The extension is a long-term asset, not working capital." },
          why: "Approving the $30m extension is a decision to invest in an asset; the financing and dividend decisions are still open.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a1-01-3", type: "mc", marks: 2, diff: 2,
          stem: "Which of the following matters at Kestrova is an operational, rather than a strategic, financial decision?",
          options: [
            "Choosing between a bank loan and new shares for the extension",
            "Setting the dividend policy to follow after listing",
            "Deciding to build the $30m factory extension",
            "Arranging this month's overdraft so that suppliers are paid on time"
          ],
          answer: 3,
          wrong: { 0: "The long-term funding mix affects gearing for years: a strategic decision.", 1: "A dividend policy runs for years: a strategic decision.", 2: "A major long-term investment is a strategic decision." },
          why: "Operational decisions are short-term and routine, such as managing the overdraft and paying suppliers. The extension, how it is funded and the dividend policy shape the company for years.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a1-01-4", type: "mc", marks: 2, diff: 2,
          stem: "Consider these statements about Kestrova. 1: The overdraft problems show weak working capital management. 2: The $7m profit shows that Kestrova had enough cash during the year. Which is correct?",
          options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
          answer: 0,
          wrong: { 1: "Statement 2 is wrong: profit is not cash, as the overdraft extensions show.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: paying suppliers on time is a working capital matter." },
          why: "A profitable company can run short of cash. Managing cash, inventory, receivables and payables so that debts are paid on time is working capital management, part of financial management.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a1-01-5", type: "mr", marks: 2, diff: 2,
          stem: "Ines wants the team to measure the value created for shareholders once Kestrova is listed. Which TWO of the following should the team focus on?",
          options: [
            "The market value of Kestrova's shares",
            "The book value of equity in the statement of financial position",
            "The future cash flows the business will generate",
            "The profit reported in last year's accounts",
            "The number of transactions recorded each month"
          ],
          answer: [0, 2],
          wrong: { 1: "Book value is based on accounting figures, not on what investors think the shares are worth.", 3: "Past profit depends on accounting policies and looks backwards.", 4: "Volume of bookkeeping says nothing about value." },
          why: "Financial management judges value by market values and future cash flows, which is what shareholders' wealth depends on.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
