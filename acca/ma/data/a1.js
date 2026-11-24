// ACCA MA part A1: Accounting for management. Original content (see acca/tools/FORMAT.md).
(window.ACCA_MA_DATA = window.ACCA_MA_DATA || {}).a1 = {
  lessons: {
    a1a: {
      cap: "Management accounting",
      tldr: "Management accounting gives managers information to plan, control and decide; financial accounting reports the past to outsiders.",
      icon: "chart",
      points: [
        { h: "What it is", t: "**Management accounting** prepares financial and non-financial information for **managers inside** the organisation, to help them **plan**, **control** and **make decisions**." },
        { h: "Cost accounting", t: "**Cost accounting** works out the cost of products, services, departments and activities. It values **inventory** and feeds pricing and budgets: it is the base that management accounting builds on." },
        { h: "Financial accounting", t: "**Financial accounting** records transactions and reports the results and position of the **whole** organisation to **outsiders** (shareholders, lenders, tax authorities), mainly in annual financial statements." },
        { h: "Rules and format", t: "Companies **must** publish financial statements in a set form under company law and accounting standards. Management accounts are **not required by law**: their content and layout are whatever managers find useful." },
        { h: "Time and detail", t: "Financial accounts look **back** over a year or half-year. Management accounts look back **and forward** (budgets, forecasts), often weekly or monthly, and break results down by product, department or region." },
        { h: "Money and more", t: "Financial statements are in money. Management information may also be **non-financial**: units made, hours worked, defects, delivery times, customer complaints." },
        { h: "Same source records", t: "Both draw on the same **transaction records**. Management accounting adds plans, estimates and analysis aimed at what each manager has to decide." }
      ],
      visual: {
        kind: "compare", title: "Financial and management accounting",
        cols: ["Financial accounting", "Management accounting"],
        rows: [
          { h: "Users", cells: ["Shareholders, lenders, tax authorities", "Managers inside the organisation"] },
          { h: "Required?", cells: ["Yes, by law for companies", "No, it is optional"] },
          { h: "Format", cells: ["Set by law and accounting standards", "Whatever managers find useful"] },
          { h: "Time", cells: ["Mainly historic, yearly", "Past and future, as often as needed"] },
          { h: "Scope", cells: ["The whole organisation", "Products, departments, regions"] },
          { h: "Content", cells: ["Mostly financial", "Financial and non-financial"] }
        ]
      },
      terms: [
        { t: "Management accounting", d: "Preparing information that helps managers plan, control and make decisions." },
        { t: "Cost accounting", d: "Establishing the cost of products, services, departments and activities, for example to value inventory and set prices." },
        { t: "Financial accounting", d: "Recording transactions and reporting an organisation's results and position to external users." },
        { t: "Non-financial information", d: "Measures not stated in money, such as units produced, hours worked or customer complaints." }
      ],
      example: {
        scenario: "Fernhill Bakeries Ltd has 12 shops. Its finance team prepares the annual financial statements and a weekly report for the operations director showing, for each shop, sales, wasted loaves and staff hours against budget.",
        steps: [
          "Annual financial statements: required by law, follow accounting standards, cover the whole company, go to shareholders, lenders and the tax authority: financial accounting.",
          "Weekly shop report: no legal format, prepared for a manager, broken down by shop, compares with a budget: management accounting.",
          "Wasted loaves and staff hours are non-financial measures: allowed, and useful, in management accounts.",
          "Working out the cost of a loaf to value closing inventory and set prices is cost accounting, which feeds both."
        ],
        answer: "The same records feed both, but the weekly report is shaped by what the operations director needs to control the shops."
      },
      traps: [
        { wrong: "Management accounts must follow accounting standards.", right: "No law or standard sets their content: they follow what managers need." },
        { wrong: "Management accounting looks only at the past.", right: "It covers budgets, forecasts and plans as well as actual results." },
        { wrong: "Management accounting deals only with money.", right: "Non-financial measures such as defects or delivery times are part of it." },
        { wrong: "Management accounts are mainly for shareholders.", right: "They are for managers inside the organisation; shareholders get the financial statements." }
      ],
      check: {
        q: "Who are the main users of management accounting information?",
        options: ["Managers inside the organisation", "Shareholders and lenders", "The tax authorities"],
        answer: 0,
        why: "Management accounting serves internal managers in planning, control and decision-making. Shareholders, lenders and tax authorities rely on financial accounting."
      }
    },
    a1b: {
      cap: "Plan, decide, control",
      tldr: "Managers plan, decide and control; planning runs at three levels: strategic (long term), tactical and operational (day to day).",
      icon: "target",
      points: [
        { h: "Planning", t: "**Planning** sets objectives and chooses how to reach them: what the organisation wants to achieve, and the strategies, budgets and targets that will get it there." },
        { h: "Decision-making", t: "**Decision-making** is choosing between alternatives. It runs through planning and control: set the objective, find the options, gather information, compare them, choose, act, then review." },
        { h: "Control", t: "**Control** compares **actual results with the plan**, finds the differences (**variances**) and acts on them: correcting operations or, if the plan proves unrealistic, revising it. Acting on actual results is **feedback** control." },
        { h: "Feedforward", t: "**Feedforward control** compares the plan with a **forecast** of what will happen, so managers act **before** the problem shows up in actual results." },
        { h: "Strategic", t: "**Strategic** planning: long-term objectives and direction for the **whole organisation**, set by **senior management**, using much **external**, summarised and uncertain information. E.g. entering a new market." },
        { h: "Tactical", t: "**Tactical** planning: how resources will be used efficiently to meet strategic aims over the **medium term**, by **middle managers**. E.g. next year's budgets, pricing, staffing a department." },
        { h: "Operational", t: "**Operational** planning: **day-to-day** tasks by **front-line managers and supervisors**, using detailed, precise, mainly internal information. E.g. scheduling shifts, ordering stock, chasing a late order." },
        { h: "How the levels differ", t: "Higher levels look further ahead, cover more of the organisation and face more uncertainty. Lower levels are more detailed, more frequent and more certain. The three-level view follows Robert Anthony." }
      ],
      visual: {
        kind: "compare", title: "Three levels of planning",
        cols: ["Strategic", "Tactical", "Operational"],
        rows: [
          { h: "Who", cells: ["Senior management", "Middle managers", "Supervisors, front-line managers"] },
          { h: "Time", cells: ["Long term (years)", "Medium term (about a year)", "Short term (days, weeks)"] },
          { h: "Scope", cells: ["Whole organisation", "Departments, functions", "Specific tasks"] },
          { h: "Information", cells: ["External, summarised, uncertain", "Mainly internal, summarised", "Internal, detailed, precise"] },
          { h: "Example", cells: ["Enter a new country", "Set next year's budget", "Plan this week's rota"] }
        ]
      },
      terms: [
        { t: "Planning", d: "Setting objectives and deciding how they will be achieved." },
        { t: "Control", d: "Comparing actual performance with the plan and acting on the differences." },
        { t: "Feedback control", d: "Control that acts on differences between actual results and the plan, after they have arisen." },
        { t: "Feedforward control", d: "Control that compares the plan with a forecast, so action can be taken before results go wrong." },
        { t: "Strategic planning", d: "Long-term planning of the objectives and direction of the whole organisation by senior management." },
        { t: "Tactical planning", d: "Medium-term planning of how resources will be used to meet strategic aims, mainly by middle managers." },
        { t: "Operational planning", d: "Short-term planning of day-to-day tasks by front-line managers and supervisors." }
      ],
      example: {
        scenario: "Brookside Dairies plc decides to supply organic milk nationally within five years. Planning and control then run at every level.",
        steps: [
          "Strategic: the board sets the five-year aim of a national organic range, using market and competitor data.",
          "Tactical: the production manager prepares next year's budget for the organic line and the regional managers set its prices.",
          "Operational: tomorrow, the transport supervisor schedules tanker collections from the organic farms.",
          "Feedback control: each month actual organic volumes are compared with budget; a shortfall leads to talks with farms.",
          "Feedforward control: in May a forecast shows summer volumes will fall short, so extra farms are signed up before it happens."
        ],
        answer: "Each level plans and controls, over a different time span, with different information."
      },
      traps: [
        { wrong: "Tactical means short term.", right: "Tactical is medium term; day-to-day planning is operational." },
        { wrong: "Control just means checking results.", right: "It also means acting on the differences: correcting operations or revising the plan." },
        { wrong: "Strategic plans rest mainly on detailed internal data.", right: "They use much external, summarised and uncertain information." },
        { wrong: "Feedforward control uses actual results.", right: "It uses forecasts, so action comes before the problem appears." }
      ],
      check: {
        q: "A supervisor allocates today's deliveries to drivers. Which level of planning is this?",
        options: ["Operational", "Tactical", "Strategic"],
        answer: 0,
        why: "Allocating today's work is a short-term, detailed task done by a front-line manager: operational planning."
      }
    },
    a1c: {
      cap: "Data to information",
      tldr: "Data are raw facts; information is data processed so it means something to a user. Good information is accurate, relevant and timely.",
      icon: "bulb",
      points: [
        { h: "Data", t: "**Data** are raw, unprocessed facts and figures: till receipts, clock-in times, sensor readings. On their own they tell a manager little." },
        { h: "Information", t: "**Information** is data that has been **processed** (sorted, summarised, analysed, compared) so that it has **meaning** for the person using it, e.g. this week's sales by product against budget." },
        { h: "It depends on the user", t: "One user's information can be another's data: a branch's sales total is information for the branch manager and raw input to the sales director's company-wide report." },
        { h: "ACCURATE checklist", t: "Good information is **A**ccurate, **C**omplete, **C**ost-beneficial, **U**ser-targeted, **R**elevant, **A**uthoritative, **T**imely and **E**asy to use." },
        { h: "Accurate and complete", t: "Accurate **enough for its purpose**: a five-year forecast can be rounded; a payroll cannot. Complete enough to cover what matters, without so much detail that the point is lost." },
        { h: "Cost-beneficial", t: "The **value** of information comes from the better decisions and actions it allows. It should cost **less** to produce than that benefit." },
        { h: "User-targeted and relevant", t: "Suited to the user's level (a director wants a summary, a supervisor the detail) and **relevant** to the decision: irrelevant detail wastes time and hides what matters." },
        { h: "Authoritative, timely, easy", t: "From a **reliable source**; available **in time** to act on; **clear** to read, and sent by a suitable channel to the person who needs it." }
      ],
      visual: {
        kind: "flow", title: "From data to value",
        steps: [
          { h: "Data", t: "Raw facts: transactions, readings, times" },
          { h: "Processing", t: "Sort, summarise, analyse, compare with plan" },
          { h: "Information", t: "Meaningful to a particular user" },
          { h: "Decision", t: "The user acts on it" },
          { h: "Value", t: "Benefit of the better decision, less the cost" }
        ]
      },
      terms: [
        { t: "Data", d: "Raw, unprocessed facts and figures." },
        { t: "Information", d: "Data processed so that it has meaning and use for the person receiving it." },
        { t: "Timely", d: "Available while it can still be acted on." },
        { t: "Cost-beneficial", d: "Worth more, through better decisions, than it costs to produce." },
        { t: "Authoritative", d: "Coming from a source the user can rely on." }
      ],
      example: {
        scenario: "Riverside Cinemas' tills record every ticket sold: film, screen, time and price. The manager chooses each Monday which films to show the following week.",
        steps: [
          "The list of tickets is data: thousands of lines with no meaning for the decision.",
          "Processing: tickets are grouped by film and showing time and divided by seats available, giving the average seats filled per showing.",
          "Relevant and user-targeted: one page ranking films by seats filled, not every ticket.",
          "Timely: ready by Monday morning, before the booking decision.",
          "Cost-beneficial: built from the existing till system at little cost, and it helps fill screens."
        ],
        answer: "The same till records become information once processed into what this manager needs, when she needs it."
      },
      traps: [
        { wrong: "More information is always better.", right: "Too much detail hides the point and costs money; give the user what the decision needs." },
        { wrong: "Information must be exact to the cent.", right: "It must be accurate enough for its purpose; rounding suits higher-level decisions." },
        { wrong: "Data and information are the same thing.", right: "Information is data processed so it has meaning for a user." },
        { wrong: "Accurate information is worth any cost.", right: "Its benefit must exceed the cost of producing it." }
      ],
      check: {
        q: "Which of these is information rather than data?",
        options: ["Monthly sales by region against budget", "Every till transaction from yesterday", "Raw readings from a thermometer"],
        answer: 0,
        why: "Sales summarised by region and compared with budget have been processed so they mean something to a manager. The other two are raw data."
      }
    },
    a1d: {
      cap: "Limits of information",
      tldr: "Management information helps but cannot decide alone: it misses what is hard to measure, rests on estimates and may be late or wrong.",
      icon: "warning",
      points: [
        { h: "An aid, not a decision", t: "Information supports managers' **judgement**; it does not replace it. Managers still weigh what the figures leave out." },
        { h: "Qualitative factors", t: "Many factors are hard to put in numbers: staff morale, customer goodwill, reputation, quality, the environment, ethics. Reports built on cost and profit can make them look unimportant." },
        { h: "Internal focus", t: "Most management information comes from **inside** the organisation. It may say little about competitors, customers, the economy or new technology, which often matter most." },
        { h: "Past data and estimates", t: "Much of it is **historic**, and the past may not repeat. Budgets and forecasts rest on **estimates and assumptions** that may prove wrong." },
        { h: "Quality problems", t: "Information may be **late**, **inaccurate**, **incomplete** or **biased** (managers may shape figures that are used to judge them). Too many reports cause **information overload**." },
        { h: "Cost and use", t: "Better information **costs** more, sometimes more than it is worth. It helps only if managers **understand** it and **act** on it." },
        { h: "Short-term focus", t: "Measures such as monthly profit can push managers to cut training, maintenance or research that would pay off later." }
      ],
      visual: {
        kind: "compare", title: "Limits and what helps",
        cols: ["Limit", "Example", "What helps"],
        rows: [
          { h: "Qualitative factors", cells: ["Leaves out", "Staff morale after closing a site", "Weigh judgement beside the figures"] },
          { h: "Internal focus", cells: ["Misses the outside world", "Nothing on a rival's new product", "Add market and competitor data"] },
          { h: "Historic data", cells: ["Past may not repeat", "Last year's costs before a fuel rise", "Adjust for expected changes"] },
          { h: "Estimates", cells: ["Assumptions may be wrong", "Sales forecast for a new product", "Test what happens if they change"] },
          { h: "Quality", cells: ["Late, wrong, biased or too much", "Report arrives after the decision", "Faster, checked, targeted reporting"] },
          { h: "Short-term focus", cells: ["Today's profit over tomorrow's", "Cutting maintenance to hit a target", "Balance short and long-term measures"] }
        ]
      },
      terms: [
        { t: "Qualitative factor", d: "A factor relevant to a decision that cannot easily be measured in numbers, such as morale or reputation." },
        { t: "Historic information", d: "Information about what has already happened." },
        { t: "Information overload", d: "Receiving so much information that the important parts are missed." },
        { t: "Bias", d: "A slant in information, often from those who prepare it, that makes it less objective." }
      ],
      example: {
        scenario: "Ashby Print Ltd's report shows its Leeds branch lost $40,000 last year, and the board considers closing it.",
        steps: [
          "Historic: the figures are last year's; a large contract won for next year is not in them.",
          "Estimates: the saving from closure depends on how many Leeds customers would move to another branch, which is a guess.",
          "Qualitative: 25 jobs, morale in other branches and the firm's name in Leeds are not in the figures.",
          "External: the report says nothing about a rival opening near the Leeds branch.",
          "Judgement: the board uses the report as a starting point and weighs these factors before deciding."
        ],
        answer: "The loss figure is useful, but on its own it is not a safe basis for closing the branch."
      },
      traps: [
        { wrong: "If the numbers say yes, the decision is made.", right: "Managers must also weigh qualitative factors and use judgement." },
        { wrong: "Accurate past figures predict the future.", right: "Conditions change; past results may not repeat." },
        { wrong: "Internal reports cover all a decision needs.", right: "External information on markets and rivals is often missing." },
        { wrong: "More reports mean better decisions.", right: "Overload hides key facts; information must be targeted." }
      ],
      check: {
        q: "Which of these is a qualitative factor in a decision to close a factory?",
        options: ["Effect on staff morale elsewhere", "Redundancy pay due", "Rent saved each year"],
        answer: 0,
        why: "Morale cannot easily be measured in money. Redundancy pay and rent saved are financial figures."
      }
    }
  },
  questions: [
    // a1a: management, cost and financial accounting
    {
      id: "a1a-01", o: "a1a", type: "mc", marks: 2, diff: 1,
      stem: "Harlow Tiles Ltd files a statement of profit or loss each year and also prepares a monthly report of profit by product line for its directors. Which statement about the monthly report is correct?",
      options: [
        "It must follow the format set by accounting standards",
        "It may be laid out however the directors find useful",
        "It must be audited before the directors receive it",
        "It is prepared mainly for the company's shareholders"
      ],
      answer: 1,
      wrong: { 0: "Accounting standards govern published financial statements, not internal reports.", 2: "Internal management reports have no legal audit requirement.", 3: "Management reports are for managers; shareholders receive the financial statements." },
      why: "Management accounting is not required by law, so its content and layout are whatever helps managers plan, control and decide.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-02", o: "a1a", type: "match", marks: 2, diff: 1,
      stem: "Does each feature describe financial accounting or management accounting?",
      rows: ["Required by law for limited companies", "Includes forecasts for the next twelve months", "Reports results to shareholders and lenders", "Shows the profit of each sales region monthly"],
      cols: ["Financial accounting", "Management accounting"],
      answer: [0, 1, 0, 1],
      why: "Financial accounting is a legal duty for companies and reports to external users. Management accounting looks forward as well as back and breaks results down as often and as finely as managers need.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-03", o: "a1a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are main purposes of management accounting?",
      options: [
        "Helping managers plan the use of resources",
        "Meeting the filing duties of company law",
        "Giving managers figures to control operations",
        "Reporting the year's results to shareholders",
        "Working out the tax payable to the authorities"
      ],
      answer: [0, 2],
      wrong: { 1: "Filing accounts under company law is a financial accounting duty.", 3: "Reporting to shareholders is the role of the financial statements.", 4: "Tax computations are based on the financial accounts, for an external user." },
      why: "Management accounting provides information for planning, control and decision-making by managers inside the organisation.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-04", o: "a1a", type: "mc", marks: 2, diff: 2,
      stem: "Thornbury Ltd, a private company, decides to stop preparing monthly management accounts to save money. Which statement is correct?",
      options: [
        "This breaks company law on internal reporting",
        "It is allowed, as management accounts are optional",
        "It must then also stop its annual financial statements",
        "Its external auditors must approve the change first"
      ],
      answer: 1,
      wrong: { 0: "No law requires a company to prepare management accounts.", 2: "Annual financial statements remain a legal duty whatever happens to internal reports.", 3: "Auditors report on the financial statements; they do not approve internal reporting choices." },
      why: "Management accounting is prepared because managers find it useful, not because the law requires it. A company may change or stop it, though managers then lose information for control.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-05", o: "a1a", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about management accounting true or false?",
      rows: ["It may include non-financial measures such as units produced", "Its content is set by international accounting standards", "It can be prepared for a single department", "It is prepared only once a year"],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Management accounting includes any useful measure, financial or not, for any part of the organisation and as often as needed. Accounting standards apply to published financial statements.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-06", o: "a1a", type: "mc", marks: 2, diff: 1,
      stem: "Priya runs the finance team at Oakvale Garden Centres. The managing director asks her for a weekly report of hours worked, plant sales by category and customer numbers at each centre. What kind of information is this mainly?",
      options: [
        "Financial accounting for external users",
        "Statutory information required by law",
        "Management information for internal use",
        "Audit evidence for the external auditors"
      ],
      answer: 2,
      wrong: { 0: "The report goes to the managing director, an internal user.", 1: "No law requires a weekly report of this kind.", 3: "It is prepared to help run the business, not for the audit." },
      why: "A weekly, detailed report for a manager, mixing financial and non-financial measures by location, is management accounting information used for control and decisions.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-07", o: "a1a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements:\n1. Financial accounting looks mainly at the past.\n2. Management accounting looks only at the future.\nWhich statement(s) is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: management accounts compare past results with plans as well as forecasting.", 2: "Statement 2 is wrong because of the word only.", 3: "Statement 1 is correct: financial statements report past periods." },
      why: "Financial accounting reports what has happened. Management accounting looks both back (actual results, variances) and forward (budgets, forecasts).",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-08", o: "a1a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT usually a feature of management accounting?",
      options: [
        "Figures prepared as often as managers need",
        "Detail by product or by department",
        "Estimates of future costs and revenues",
        "A layout fixed by company law"
      ],
      answer: 3,
      wrong: { 0: "Management accounts can be weekly, monthly or on request.", 1: "Breaking results down by product or department is typical.", 2: "Budgets and forecasts are a large part of management accounting." },
      why: "Company law and accounting standards fix the layout of published financial statements. Management accounts have no required format.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-09", o: "a1a", type: "match", marks: 2, diff: 2,
      stem: "Match each user to the kind of accounting information it mainly relies on.",
      rows: ["A factory manager scheduling overtime", "The tax authority assessing corporation tax", "A shareholder judging the year's results", "A sales director setting regional targets"],
      cols: ["Financial accounting", "Management accounting"],
      answer: [1, 0, 0, 1],
      why: "Managers inside the business (factory manager, sales director) use management accounting. External users such as the tax authority and shareholders rely on the published financial accounts.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-10", o: "a1a", type: "mc", marks: 2, diff: 1,
      stem: "Cost accounting is mainly concerned with ________.\nWhich words correctly complete this sentence?",
      options: [
        "finding the cost of products, services and activities",
        "preparing the published statement of financial position",
        "raising finance from banks and shareholders",
        "checking that the published accounts are true and fair"
      ],
      answer: 0,
      wrong: { 1: "The published statement of financial position is financial accounting.", 2: "Raising finance is a treasury or financial management task.", 3: "Giving an opinion on the published accounts is the external auditor's job." },
      why: "Cost accounting establishes what products, services, departments and activities cost, for inventory valuation, pricing, budgets and control.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-11", o: "a1a", type: "mr", marks: 2, diff: 2,
      stem: "Ayesha is listing differences between her company's published accounts and its internal management reports. Which TWO of her points are correct?",
      options: [
        "Published accounts must follow accounting standards",
        "Management reports are sent mainly to shareholders",
        "Management reports may include forecasts and budgets",
        "Published accounts are usually produced every week",
        "Management reports must be audited each year"
      ],
      answer: [0, 2],
      wrong: { 1: "Management reports go to managers inside the company.", 3: "Published accounts are normally annual, sometimes half-yearly.", 4: "There is no legal requirement to audit management reports." },
      why: "Published financial statements must follow law and accounting standards. Management reports are internal and may cover the future as well as the past.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-12", o: "a1a", type: "mc", marks: 2, diff: 1,
      stem: "The board of Glenmore Hotels wants to know whether its spa makes a profit on its own, separately from its rooms. Which report would show this?",
      options: [
        "A management report of profit by department",
        "The audited statement of profit or loss",
        "The published statement of financial position",
        "The annual corporation tax computation"
      ],
      answer: 0,
      wrong: { 1: "The published statement of profit or loss shows the hotel's result as a whole.", 2: "The statement of financial position shows assets and liabilities, not departmental profit.", 3: "The tax computation works out tax for the whole company." },
      why: "Management accounting can break results down by department, product or location, which published financial statements do not.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-13", o: "a1a", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about financial accounting true or false?",
      rows: ["Its main users are outside the organisation", "It mainly sets out plans for coming years", "Limited companies are required to prepare it"],
      cols: ["True", "False"],
      answer: [0, 1, 0],
      why: "Financial accounting reports past results and financial position to external users, and companies must prepare it by law. Plans for coming years belong to management accounting.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-14", o: "a1a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is the best example of non-financial management information?",
      options: [
        "Gross profit for the month by branch",
        "Cost of materials used per unit",
        "Overtime pay for the quarter",
        "Number of late deliveries per week"
      ],
      answer: 3,
      wrong: { 0: "Gross profit is measured in money.", 1: "Material cost per unit is measured in money.", 2: "Overtime pay is measured in money." },
      why: "Non-financial information is not stated in money. A count of late deliveries measures service quality, which management accounting may report beside financial figures.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-15", o: "a1a", type: "mc", marks: 2, diff: 2,
      stem: "The management accountant of Larkspur Ltd is asked to compare the running costs of two new machines so the board can choose one. Which role of management accounting does this mainly show?",
      options: [
        "Meeting statutory reporting duties",
        "Recording transactions in the ledgers",
        "Supporting decision-making",
        "Providing evidence for the external audit"
      ],
      answer: 2,
      wrong: { 0: "No law requires this comparison.", 1: "Recording transactions is bookkeeping; this looks ahead at options.", 3: "The analysis serves the board, not the auditors." },
      why: "Comparing the costs of alternatives so managers can choose between them is decision-making support, one of the three purposes of management accounting with planning and control.",
      rev: ['solve', 'fact']
    },

    // a1b: planning, decision-making and control; strategic, tactical and operational
    {
      id: "a1b-01", o: "a1b", type: "match", marks: 2, diff: 2,
      stem: "Classify each decision at Kestrel Airways by level of planning.",
      rows: ["Whether to start flights to Asia within five years", "Next year's budget for cabin crew training", "Swapping two pilots' shifts for tomorrow", "Allocating its aircraft between existing routes for next year"],
      cols: ["Strategic", "Tactical", "Operational"],
      answer: [0, 1, 2, 1],
      why: "Long-term direction for the whole airline is strategic. Next year's budget and the allocation of aircraft between existing routes, using resources to meet strategic aims over the medium term, are tactical. Tomorrow's rota is operational.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-02", o: "a1b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following best describes control in management accounting?",
      options: [
        "Setting the long-term aims of the organisation",
        "Comparing results with plans and acting on gaps",
        "Recording transactions accurately in the ledgers",
        "Choosing which of several projects to invest in"
      ],
      answer: 1,
      wrong: { 0: "Setting long-term aims is strategic planning.", 2: "Recording transactions is bookkeeping, not control.", 3: "Choosing between projects is decision-making." },
      why: "Control compares actual performance with the plan, finds the differences and takes action: correcting operations or revising the plan.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-03", o: "a1b", type: "mc", marks: 2, diff: 2,
      stem: "Marcus, production manager at Dunmore Foods, finds that June's material cost was $8,000 over budget because of waste on one line. He arranges retraining for that line's operators. Which activity is Marcus carrying out?",
      options: ["Strategic planning", "Feedforward control", "Feedback control", "Tactical planning"],
      answer: 2,
      wrong: { 0: "Retraining one line is not about the organisation's long-term direction.", 1: "Feedforward control acts on a forecast before results arrive; Marcus acts on June's actual results.", 3: "He is correcting a variance, not planning resource use for the coming period." },
      why: "Feedback control compares actual results with the plan after the event and acts to correct the difference, as Marcus does with June's material variance.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-04", o: "a1b", type: "mc", marks: 2, diff: 2,
      stem: "In March, Halberd Ltd forecasts that at current spending its marketing costs for the year will exceed budget by $20,000, so it cuts the advertising planned for the autumn. This is an example of:",
      options: ["feedback control", "feedforward control", "operational planning", "strategic planning"],
      answer: 1,
      wrong: { 0: "Feedback control reacts to actual results; here no overspend has yet happened.", 2: "The action concerns the year's budget, not day-to-day tasks.", 3: "Trimming one cost budget does not change the organisation's long-term direction." },
      why: "Feedforward control compares the plan with a forecast of the outcome and acts before the problem arises.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-05", o: "a1b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO features are typical of strategic planning?",
      options: [
        "It covers the whole organisation",
        "It deals with day-to-day tasks",
        "It uses much external information",
        "It is done mainly by supervisors",
        "It relies on precise, detailed data"
      ],
      answer: [0, 2],
      wrong: { 1: "Day-to-day tasks are operational.", 3: "Strategic planning is done by senior management.", 4: "Strategic information is summarised and uncertain; precise detail suits operational planning." },
      why: "Strategic planning sets long-term direction for the whole organisation and depends heavily on information about markets, rivals and the economy.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-06", o: "a1b", type: "mc", marks: 2, diff: 1,
      stem: "Information for ________ planning is usually detailed, precise, internal and needed often.\nWhich word correctly completes this sentence?",
      options: ["strategic", "tactical", "operational", "corporate"],
      answer: 2,
      wrong: { 0: "Strategic planning uses summarised, often external and uncertain information.", 1: "Tactical planning uses mainly internal but summarised information, less often.", 3: "Corporate planning is another name for planning at the strategic level." },
      why: "Operational planning concerns day-to-day tasks, so it needs frequent, detailed and precise information, mostly from inside the organisation.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-07", o: "a1b", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about levels of planning true or false?",
      rows: ["Operational plans usually cover several years", "Tactical planning is done mainly by middle managers", "Strategic plans face more uncertainty than operational plans", "Only senior management makes plans"],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Operational plans are short term. Middle managers do tactical planning. Strategic plans look further ahead, so face more uncertainty. Every level of management plans, over different horizons.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-08", o: "a1b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is a planning activity rather than a control activity?",
      options: [
        "Setting a 5% cut in defects for next year",
        "Investigating why labour cost exceeded budget",
        "Comparing actual sales with budgeted sales",
        "Retraining staff after a rise in errors"
      ],
      answer: 0,
      wrong: { 1: "Investigating a variance is part of control.", 2: "Comparing actual with budget is the heart of control.", 3: "Correcting a problem shown by results is control action." },
      why: "Planning sets objectives and targets for the future. Control compares what happened with those targets and acts on the differences.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-09", o: "a1b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements:\n1. Tactical planning turns strategic aims into plans for using resources.\n2. Control may lead managers to revise the plan itself.\nWhich statement(s) is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: an unrealistic plan should be revised.", 1: "Statement 1 is also correct: it describes tactical planning.", 3: "Both statements describe standard planning and control." },
      why: "Tactical planning decides how resources will be used to meet strategic aims. Control acts on variances, either by correcting operations or, where the plan was unrealistic, by revising it.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-10", o: "a1b", type: "mc", marks: 2, diff: 2,
      stem: "Sofia is managing director of Velo Bikes. She must decide whether to stop making children's bikes, 30% of sales, and focus on electric bikes. What kind of decision is this?",
      options: [
        "Operational, as it affects production",
        "Tactical, as it involves one product range",
        "Routine, as one person makes it",
        "Strategic, as it changes the firm's direction"
      ],
      answer: 3,
      wrong: { 0: "Operational decisions concern day-to-day tasks, not which markets to serve.", 1: "Dropping a range that is 30% of sales reshapes the whole business, beyond tactical resource use.", 2: "Who makes a decision does not make it routine; this one is rare and far-reaching." },
      why: "Choosing which products and markets the business will be in, for the long term, is a strategic decision taken by senior management.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-11", o: "a1b", type: "mr", marks: 2, diff: 2,
      stem: "Kirkby Retail's regional manager for the North is preparing next year's staffing budget for the 20 shops in her region. Which TWO statements about this task are correct?",
      options: [
        "It sets the objectives of the whole company",
        "It is tactical planning",
        "It is a feedback control",
        "It mostly uses internal information",
        "It is strategic planning"
      ],
      answer: [1, 3],
      wrong: { 0: "A region's staffing budget does not set company objectives.", 2: "Feedback control compares actual with plan; a budget is a plan.", 4: "Strategic planning concerns the long-term direction of the whole company." },
      why: "A middle manager budgeting resources for the coming year to meet company aims is tactical planning, and it relies mainly on internal information such as staff costs and hours.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-12", o: "a1b", type: "match", marks: 2, diff: 2,
      stem: "Match each activity at Pinewood Clinic to the management task it mainly shows.",
      rows: ["Setting a target to cut waiting times by 10% next year", "Comparing each month's waiting times with the target", "Choosing between two booking systems after comparing them"],
      cols: ["Planning", "Decision-making", "Control"],
      answer: [0, 2, 1],
      why: "Setting targets is planning. Comparing actual results with the target is control. Comparing alternatives and choosing one is decision-making.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-13", o: "a1b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a feature of operational planning?",
      options: [
        "A short time horizon",
        "Covering the whole organisation",
        "Detailed, precise information",
        "Done by front-line managers"
      ],
      answer: 1,
      wrong: { 0: "Operational planning covers days and weeks.", 2: "Day-to-day tasks need detailed and precise information.", 3: "Supervisors and front-line managers do operational planning." },
      why: "Operational planning deals with specific tasks in one area. Plans for the whole organisation are strategic.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-14", o: "a1b", type: "mc", marks: 2, diff: 2,
      stem: "Why is information for strategic planning usually less certain than information for operational planning?",
      options: [
        "It looks further ahead and depends on outside events",
        "It is usually prepared by junior, less experienced staff",
        "It is based only on past internal records",
        "It is never expressed in terms of money"
      ],
      answer: 0,
      wrong: { 1: "Strategic information is usually prepared for, and by, senior people.", 2: "Strategic planning relies heavily on external and forward-looking information.", 3: "Strategic plans include financial targets and forecasts." },
      why: "Strategic planning covers years ahead and depends on markets, competitors and the economy, which are hard to predict. Operational planning deals with the near future.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1b-15", o: "a1b", type: "mc", marks: 2, diff: 1,
      stem: "Which of these activities at Lowther Builders is tactical planning?",
      options: [
        "Deciding to move into the commercial property market",
        "Setting the North region's budget for next year",
        "Allocating site labourers to tasks today",
        "Ordering sand for tomorrow's work"
      ],
      answer: 1,
      wrong: { 0: "A move into a new market changes the firm's direction: strategic.", 2: "Today's allocation of labour is operational.", 3: "Ordering tomorrow's materials is operational." },
      why: "Tactical planning sets how resources will be used over the medium term, such as a region's budget for the coming year, by middle managers.",
      rev: ['solve', 'fact']
    },

    // a1c: data and information; qualities of good information
    {
      id: "a1c-01", o: "a1c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following best describes information?",
      options: [
        "Raw facts collected from transactions",
        "Data processed so it has meaning for a user",
        "Any figures stored in a computer system",
        "Facts that have been checked by an external auditor"
      ],
      answer: 1,
      wrong: { 0: "Raw, unprocessed facts are data.", 2: "Stored figures may still be unprocessed data.", 3: "Checking by an auditor does not turn data into information." },
      why: "Information is data that has been processed (sorted, summarised, analysed) so that it means something to the person who uses it.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-02", o: "a1c", type: "match", marks: 2, diff: 1,
      stem: "For the operations manager of a chain of gyms, is each of the following data or information?",
      rows: ["Average visits per member per week, by site, against target", "A list of every member's swipe-in time today", "Sensor readings from each treadmill's motor", "Monthly cancellations by site, with reasons ranked"],
      cols: ["Data", "Information"],
      answer: [1, 0, 0, 1],
      why: "Averages compared with a target and ranked summaries have been processed so they mean something to the manager. Lists of swipe times and raw sensor readings are unprocessed data.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-03", o: "a1c", type: "mc", marks: 2, diff: 2,
      stem: "Owen, a sales director, receives a 90-page printout of every invoice raised last month, on the day after month end. He only needs sales by region against budget. Which quality of good information is most clearly lacking?",
      options: ["Authoritative", "Timely", "Accurate", "User-targeted"],
      answer: 3,
      wrong: { 0: "Nothing suggests the invoice records come from an unreliable source.", 1: "It arrives the day after month end, in good time.", 2: "Nothing suggests the invoices contain errors." },
      why: "Good information is targeted at its user. A director needs a summary relevant to his decisions, not every transaction.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-04", o: "a1c", type: "mc", marks: 2, diff: 1,
      stem: "Monthly cost reports at Fieldgate Ltd reach managers six weeks after month end, by which time the problems they show have grown. Which quality of good information is lacking?",
      options: ["Relevance", "Completeness", "Timeliness", "A reliable source"],
      answer: 2,
      wrong: { 0: "Cost reports are relevant to controlling costs; the problem is when they arrive.", 1: "Nothing suggests costs are missing from the reports.", 3: "Nothing suggests the figures come from an unreliable source." },
      why: "Information must be available in time for managers to act on it. Reports that arrive six weeks late cannot support prompt control action.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-05", o: "a1c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about the cost and value of information are correct?",
      options: [
        "It should cost less to produce than the benefit it gives",
        "Its value equals the cost of producing it",
        "Its value comes from the better decisions it allows",
        "It is always worth producing if it is accurate",
        "Doubling the detail in a report doubles its value"
      ],
      answer: [0, 2],
      wrong: { 1: "Cost and value differ: value is the benefit of better decisions.", 3: "Accurate information can still cost more than it is worth.", 4: "Extra detail adds cost and can hide the point, so value may fall." },
      why: "Information has value through the improved decisions and actions it makes possible, and it is worth producing only while that benefit exceeds its cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-06", o: "a1c", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about good information true or false?",
      rows: ["It must be accurate to the nearest cent for every user", "It should come from a source the user can rely on", "It should reach the user in time to act on it"],
      cols: ["True", "False"],
      answer: [1, 0, 0],
      why: "Information needs to be accurate enough for its purpose, not exact for every user. It should be authoritative (from a reliable source) and timely.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-07", o: "a1c", type: "mc", marks: 2, diff: 1,
      stem: "Facts that have been sorted, summarised and analysed so that they mean something to a manager are called ________.\nWhich word(s) correctly complete this sentence?",
      options: ["source documents", "information", "raw data", "records"],
      answer: 1,
      wrong: { 0: "Source documents, such as invoices, are where data comes from.", 2: "Raw data are the facts before processing.", 3: "Records hold data; they are not themselves processed for a user." },
      why: "Processing turns data into information: something with meaning and use for the person who receives it.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-08", o: "a1c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements:\n1. The same figure can be information for one manager and data for another.\n2. A report that is accurate is always useful.\nWhich statement(s) is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: an accurate report can be late, irrelevant or too detailed.", 2: "Statement 2 is wrong because accuracy alone does not make a report useful.", 3: "Statement 1 is correct: one user's output can be another's input." },
      why: "Whether something is data or information depends on the user. Accuracy is one quality among several; a report also needs to be relevant, timely and clear to be useful.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-09", o: "a1c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a quality of good information?",
      options: [
        "Relevant to the decision",
        "As detailed as possible for every user",
        "Clear to the person using it",
        "Available in time to act on"
      ],
      answer: 1,
      wrong: { 0: "Relevance is a quality of good information.", 2: "Information should be easy to use and understand.", 3: "Timeliness is a quality of good information." },
      why: "Good information is targeted at the user: a director needs a summary, a supervisor more detail. Maximum detail for everyone causes overload and adds cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-10", o: "a1c", type: "mc", marks: 2, diff: 2,
      stem: "Zara, finance director of Bellmont Hotels, is preparing forecasts for the group's five-year expansion plan. Her assistant offers to work every figure out to the nearest dollar. What should Zara reply?",
      options: [
        "Yes: long-term plans need exact figures throughout",
        "No: rounding to thousands is accurate enough",
        "Yes: rounded forecasts are unreliable",
        "No: forecasts are data, not information"
      ],
      answer: 1,
      wrong: { 0: "Five-year forecasts are uncertain, so exact figures give false precision.", 2: "Rounding suits the level of certainty; it does not make forecasts less reliable.", 3: "Forecasts prepared for a decision are information." },
      why: "Information should be accurate enough for its purpose. Strategic forecasts are uncertain, so rounded figures serve the decision and cost less to produce.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-11", o: "a1c", type: "mr", marks: 2, diff: 2,
      stem: "Ravi's weekly report to the operations director of Tollgate Ltd has the features below. Which TWO are weaknesses?",
      options: [
        "It reaches the director before the Monday meeting",
        "It lists all 4,000 orders line by line",
        "It compares output with the week's target",
        "It uses figures from a spreadsheet nobody checks",
        "It puts a one-page summary at the front"
      ],
      answer: [1, 3],
      wrong: { 0: "Arriving before the meeting makes the report timely.", 2: "Comparing with a target makes the figures relevant for control.", 4: "A short summary suits a director." },
      why: "Listing every order is not targeted at a director and hides the key points. Figures from an unchecked source are not authoritative, so they may not be relied on.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-12", o: "a1c", type: "match", marks: 2, diff: 2,
      stem: "Match each problem in a report to the quality of good information it fails.",
      rows: ["It is full of jargon the reader does not understand", "It arrives after the decision has been made", "It leaves out the costs of one of the three factories"],
      cols: ["Timely", "Complete", "Easy to use"],
      answer: [2, 0, 1],
      why: "Jargon makes a report hard to use. Arriving after the decision fails timeliness. Missing one factory's costs makes the report incomplete.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-13", o: "a1c", type: "mc", marks: 2, diff: 2,
      stem: "A reporting system costs Marlow Ltd $30,000 a year to run. It gives managers information that cuts waste by about $12,000 a year, with no other benefit. Which statement is correct?",
      options: [
        "It is worth having because the information is accurate",
        "It costs more than the benefit it brings",
        "Its information is worth $30,000 a year",
        "Its information is worth $42,000 a year"
      ],
      answer: 1,
      wrong: { 0: "Accuracy does not make information worth more than its cost.", 2: "Value is the benefit ($12,000), not the cost of the system.", 3: "This adds cost and benefit together; the cost reduces net value." },
      why: "Information should be cost-beneficial. Here the benefit of $12,000 is below the cost of $30,000, so the system costs $18,000 a year more than it gives.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-14", o: "a1c", type: "mc", marks: 2, diff: 1,
      stem: "For a factory manager, which of these is data rather than information?",
      options: [
        "Labour cost per unit this month against budget",
        "Profit by product line for the quarter",
        "Sales growth by region compared with last year",
        "Clock-in and clock-out times of each worker today"
      ],
      answer: 3,
      wrong: { 0: "Cost per unit against budget has been calculated and compared: information.", 1: "Profit by product line is a processed summary: information.", 2: "Growth compared with last year is analysed: information." },
      why: "Clock times are raw facts that have not been processed; they become information once summarised, for example as hours worked against plan.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-15", o: "a1c", type: "mc", marks: 2, diff: 1,
      stem: "A shift supervisor and a director at Quarry Lane Ltd both need information on production. Which statement about what they need is correct?",
      options: [
        "The director needs a summary; the supervisor, detail",
        "Both need the same detailed daily report",
        "The supervisor needs a summary; the director, the detail",
        "Both need only figures from outside the company"
      ],
      answer: 0,
      wrong: { 1: "One report for both is not targeted at either user.", 2: "This reverses the usual needs of the two levels.", 3: "Production information comes mainly from inside the company." },
      why: "Good information is user-targeted. Senior managers need summaries for wider decisions; supervisors need detail to run day-to-day operations.",
      rev: ['solve', 'fact']
    },

    // a1d: limits of management information
    {
      id: "a1d-01", o: "a1d", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are limits of management information as a guide to decisions?",
      options: [
        "It can be laid out as managers wish",
        "It often leaves out qualitative factors",
        "It can include non-financial measures",
        "It can be prepared at any interval",
        "It is often based on past results"
      ],
      answer: [1, 4],
      wrong: { 0: "A flexible layout is a strength of management information.", 2: "Including non-financial measures is a strength.", 3: "Being able to report as often as needed is a strength." },
      why: "Management information often misses factors that are hard to measure, and much of it is historic, while decisions concern the future.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-02", o: "a1d", type: "mc", marks: 2, diff: 2,
      stem: "Hollis Engineering's figures show that buying a part from an overseas supplier, instead of making it, would save $50,000 a year. Which of the following is most likely to be left out of the figures?",
      options: [
        "The purchase price per part",
        "The supplier's record of on-time delivery",
        "The cost of materials now used",
        "The labour cost now paid to make the part in-house"
      ],
      answer: 1,
      wrong: { 0: "The purchase price is the main figure in the comparison.", 2: "Material cost saved is part of the $50,000 calculation.", 3: "Labour cost saved is part of the $50,000 calculation." },
      why: "Cost comparisons usually leave out qualitative factors such as a supplier's reliability, quality and the risk of depending on it, which managers must weigh beside the figures.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-03", o: "a1d", type: "mc", marks: 2, diff: 2,
      stem: "Kelso Ltd judges its branch managers mainly on monthly profit. Some have put off repairs to their buildings to meet their targets. This shows that management information can:",
      options: [
        "encourage a short-term focus",
        "be too detailed for managers",
        "rely mainly on external data",
        "ignore all financial measures"
      ],
      answer: 0,
      wrong: { 1: "The problem is what is measured, not how much detail is shown.", 2: "Branch profit comes from internal data.", 3: "Profit is a financial measure; the problem is relying on it alone." },
      why: "Measuring short-term profit can push managers to cut spending, such as repairs, that protects long-term performance.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-04", o: "a1d", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about management information true or false?",
      rows: ["It can replace managers' judgement in most decisions", "Forecasts in it rest on assumptions that may prove wrong", "It may say little about competitors' plans", "Figures prepared for one purpose suit every other purpose"],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Information supports judgement but cannot replace it. Forecasts rest on assumptions, internal reports often miss the outside world, and figures prepared for one use may mislead in another.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-05", o: "a1d", type: "mc", marks: 2, diff: 1,
      stem: "A manager who receives so many reports that she cannot pick out what matters is suffering from ________.\nWhich words correctly complete this sentence?",
      options: ["information overload", "data processing", "goal congruence", "feedforward control"],
      answer: 0,
      wrong: { 1: "Data processing turns data into information; it is not a problem in itself.", 2: "Goal congruence means managers' aims match the organisation's.", 3: "Feedforward control acts on forecasts; it is not about too many reports." },
      why: "Information overload happens when the volume of information hides what is important, so decisions get worse rather than better.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-06", o: "a1d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements:\n1. Budget figures rest on estimates that may prove wrong.\n2. Managers may present figures in a way that flatters their own results.\nWhich statement(s) is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: bias is a known limit.", 1: "Statement 1 is also correct: budgets are estimates.", 3: "Both statements describe real limits of management information." },
      why: "Budgets and forecasts depend on assumptions about the future, and figures can be biased when those who prepare them are judged on them.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-07", o: "a1d", type: "mc", marks: 2, diff: 1,
      stem: "Tarn Valley Council's report on a rural bus route shows only its cost per passenger. It says nothing about how far elderly residents depend on the service. This is an example of:",
      options: [
        "information that is not timely",
        "data that has not been processed",
        "a qualitative factor left out",
        "an error in the cost figures"
      ],
      answer: 2,
      wrong: { 0: "Nothing suggests the report arrives too late.", 1: "Cost per passenger has been calculated, so it is processed.", 3: "The cost figures may be right; the problem is what is missing." },
      why: "The value of the service to residents is hard to measure in money, so a cost report leaves it out. Managers must weigh such qualitative factors beside the figures.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-08", o: "a1d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following would best reduce the problem of an internal focus in management information?",
      options: [
        "Producing the internal reports more often",
        "Adding more detail to the cost reports",
        "Rounding all figures to the nearest $1,000",
        "Adding data on competitors' prices"
      ],
      answer: 3,
      wrong: { 0: "More frequent internal reports are still internal.", 1: "More cost detail is still internal data.", 2: "Rounding changes the precision, not the source." },
      why: "Internal focus means the information says little about the outside world. Adding external data, such as competitors' prices, fills that gap.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-09", o: "a1d", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a limit of management information?",
      options: [
        "It may be based on uncertain estimates",
        "It can be tailored to each user's needs",
        "It may arrive too late to be acted on",
        "It may be slanted by those who prepare it"
      ],
      answer: 1,
      wrong: { 0: "Reliance on estimates is a limit.", 2: "Late information is a limit.", 3: "Bias is a limit." },
      why: "Being tailored to each user is a strength of management information, since it has no fixed format. Uncertain estimates, lateness and bias all limit its use.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-10", o: "a1d", type: "mr", marks: 2, diff: 2,
      stem: "Grafton Stores plans to close a loss-making shop. Which TWO of the following are qualitative factors the board should weigh beside the figures?",
      options: [
        "Rent saved after closure",
        "Redundancy pay due to the shop's staff",
        "Morale of staff in the other shops",
        "Sales lost from the closed shop",
        "Harm to the company's name in the town"
      ],
      answer: [2, 4],
      wrong: { 0: "Rent saved is a financial figure.", 1: "Redundancy pay is a financial figure.", 3: "Lost sales can be estimated in money." },
      why: "Qualitative factors are hard to measure in money, such as morale and reputation. Rent, redundancy pay and lost sales can all be put into the financial figures.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-11", o: "a1d", type: "match", marks: 2, diff: 2,
      stem: "Match each situation to the limit of management information it shows.",
      rows: ["A sales forecast for a new product proves 40% too high", "A product profit report ignores harm to the local river", "A cost report uses last year's prices just after a big rise in fuel costs"],
      cols: ["Based on past data", "Based on uncertain estimates", "Leaves out qualitative factors"],
      answer: [1, 2, 0],
      why: "A new product's sales can only be estimated. Environmental harm is hard to measure in money. Last year's prices are historic and no longer hold after the fuel rise.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-12", o: "a1d", type: "mc", marks: 2, diff: 2,
      stem: "Why may the figures a department manager reports about her own department be biased?",
      options: [
        "She is judged on the results they show",
        "Accounting standards require her to round them",
        "Internal figures are never checked by anyone",
        "Non-financial data cannot be measured"
      ],
      answer: 0,
      wrong: { 1: "Accounting standards do not govern internal management reports.", 2: "Internal figures are often checked, for example by internal audit.", 3: "Non-financial data such as units or hours can be measured." },
      why: "When managers prepare figures used to judge them, they have a reason to present results favourably, so management information can be biased.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-13", o: "a1d", type: "mc", marks: 2, diff: 1,
      stem: "The information system at Penrose Ltd sends every manager 60 reports a month, most of which nobody reads. Which statement is correct?",
      options: [
        "Managers are better informed than with fewer, shorter reports",
        "The reports are useful because they are complete",
        "The cost may exceed the benefit and key facts be missed",
        "The main problem is that the data are historic"
      ],
      answer: 2,
      wrong: { 0: "Unread reports inform no one and can hide key facts.", 1: "Completeness does not help if the reports are not used.", 3: "Nothing suggests the age of the data is the problem; the volume is." },
      why: "Information overload hides what matters, and reports that are not used cost money without benefit.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-14", o: "a1d", type: "mc", marks: 2, diff: 1,
      stem: "Imogen, a management accountant, presents a forecast showing that a planned café will make a profit of $35,000 in its first year. What is the best advice to the board?",
      options: [
        "Accept it as certain, as an accountant prepared it",
        "Reject it, as forecasts should never guide decisions",
        "Ignore it, as only actual results have any value",
        "Use it as a guide, as it rests on assumptions"
      ],
      answer: 3,
      wrong: { 0: "Forecasts are uncertain whoever prepares them.", 1: "Forecasts are an essential input to decisions, despite their limits.", 2: "Decisions concern the future, so forecasts are needed." },
      why: "Forecasts depend on estimates and assumptions that may prove wrong, so managers use them as a guide, test them, and add their own judgement.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-15", o: "a1d", type: "match", marks: 2, diff: 2,
      stem: "Would each of these help managers allow for the limits of management information?",
      rows: ["Weighing qualitative factors beside the figures", "Using only last year's results to set next year's prices", "Testing how a forecast changes if sales fall 10%"],
      cols: ["Yes", "No"],
      answer: [0, 1, 0],
      why: "Weighing qualitative factors and testing how forecasts change both allow for limits of the figures. Relying only on last year's results ignores that the past may not repeat.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-16", o: "a1a", type: "mc", marks: 2, diff: 1,
      stem: "Benedetta, the management accountant at Corvo Ltd, is asked by the sales director for a monthly report on the margin earned by each product line, with a forecast for the next quarter. Which feature of this report shows that it is management accounting rather than financial accounting?",
      options: ["It records only transactions that have already happened","It must follow International Financial Reporting Standards","It is published to shareholders once a year","It is made for managers, in a form they choose"],
      answer: 3,
      wrong: {"0":"The report includes a forecast; management accounting looks forward as well as back.","1":"Accounting standards bind financial statements, not internal reports.","2":"Publication to shareholders is the purpose of financial accounts."},
      why: "Management accounting serves internal users: it has no required format, may include forecasts and non-financial data, and is prepared as often as managers need it.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1c-16", o: "a1c", type: "mc", marks: 2, diff: 1,
      stem: "Every Monday, Owain, the production manager at Glyncoed Ltd, receives a report of machine breakdowns. The figures in it are correct and cover every machine, but each report describes the week that ended three weeks before. By then he has already had to reschedule work without it. Which quality does the information lack?",
      options: ["Accuracy","Timeliness","Completeness","Understandability"],
      answer: 1,
      wrong: {"0":"The figures are said to be correct.","2":"The report covers every machine.","3":"Nothing suggests Owain cannot follow the report."},
      why: "Information must arrive in time for the decision it serves. A report three weeks late is accurate and complete but cannot help Owain schedule work.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-16", o: "a1d", type: "mc", marks: 2, diff: 2,
      stem: "Ffion, operations director of Penarth Logistics, is deciding whether to close a small depot. Her report shows that closing it would save $85,000 a year. It says nothing about the effect on drivers' morale or on two long-standing customers who value the depot's local service. Which limit of management information does this show?",
      options: ["It cannot be checked for accuracy","It is always out of date by the time it is read","It may leave out qualitative factors","It always costs more than it is worth"],
      answer: 2,
      wrong: {"0":"The saving can be checked; the problem is what the report omits.","1":"Nothing suggests the figures are late; and 'always' overstates the limit.","3":"Cost against benefit is not the issue raised here."},
      why: "Management information is mostly financial and quantified. Morale and customer goodwill are hard to put in figures, so they are often missing, though they may decide the outcome.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1a-17", o: "a1a", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about management and financial accounting true or false?",
      rows: ["Management accounting information is mainly for internal users","Management accounts need not follow accounting standards","Management accounting looks forward as well as back","Limited companies are required by law to prepare financial statements"],
      cols: ["True","False"],
      answer: [0,0,0,0],
      why: "All four are true. Management accounts serve managers, in any format, with forecasts as well as history; financial statements are a legal duty and follow standards.",
      rev: ['solve', 'fact']
    },
    {
      id: "a1d-17", o: "a1d", type: "mr", marks: 2, diff: 1,
      stem: "Jonas, a new manager at Strathy Ltd, bases his decisions on the monthly management report. Which TWO of the following are limits of such a report as a guide to his decisions?",
      options: ["It often rests on estimates of the future that may prove wrong","It can be prepared only once a year","It must be prepared under accounting standards","It may leave out qualitative factors such as staff morale"],
      answer: [0,3],
      wrong: {"1":"It can be prepared as often as managers need it.","2":"Management information has no required standards; that is a feature of financial statements."},
      why: "Management information is largely quantified and forward-looking, so it may omit qualitative factors and depends on forecasts that can be wrong.",
      rev: ['solve', 'fact']
    }
  ]
};
