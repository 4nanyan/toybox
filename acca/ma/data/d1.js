// ACCA MA part D1: Nature and purpose of budgeting. Original content (see acca/tools/FORMAT.md).
(window.ACCA_MA_DATA = window.ACCA_MA_DATA || {}).d1 = {
  lessons: {
    d1a: {
      cap: "Why budget",
      tldr: "A budget is a quantified plan for a period; it plans, coordinates, communicates, authorises, motivates and controls.",
      icon: "target",
      points: [
        { h: "What a budget is", t: "A **budget** is a quantified plan of action for a future period, usually a year, in money and quantities. It sets out what the organisation **intends** to achieve, not just what it expects." },
        { h: "Planning", t: "Budgeting makes managers **think ahead**: about demand, problems and how to **allocate** scarce resources, before the year starts. The annual budget puts the next year of the long-term plan into detailed, quantified form." },
        { h: "Coordination", t: "Each department's plan must fit the others: production must match sales, purchases must match production, and cash must cover all of it. Budgeting brings these **mismatches to light** early." },
        { h: "Communication", t: "The approved budget tells each manager what is expected of them and what resources they have. It passes the organisation's **targets down** and managers' knowledge **up**." },
        { h: "Authorisation", t: "An approved budget gives a manager **authority to spend** up to the amounts in it, so routine decisions need not go back to senior management each time." },
        { h: "Motivation and evaluation", t: "A target that managers accept as **reachable** can spur them on. Results compared with the budget also help **judge** managers, but only on the costs and revenues they can **control**." },
        { h: "Control", t: "During the year **actual results are compared with the budget**. Differences (variances) are investigated and acted on, so the organisation stays on course or the plan is revised." },
        { h: "Purposes can clash", t: "A stretching target that motivates may be a poor basis for **planning**; a budget used to judge managers may tempt them to build in **slack** (costs set too high, sales too low)." }
      ],
      visual: {
        kind: "cycle", title: "The planning and control cycle",
        steps: [
          { h: "Set objectives", t: "What the organisation wants to achieve" },
          { h: "Find strategies", t: "The possible ways of getting there" },
          { h: "Choose a strategy", t: "Evaluate the options and pick one" },
          { h: "Plan in detail", t: "Turn the long-term plan into budgets" },
          { h: "Compare results", t: "Measure actual results against the plan" },
          { h: "Respond", t: "Act on differences or revise the plan" }
        ]
      },
      terms: [
        { t: "Budget", d: "A quantified plan of action for a future period, set out in money and quantities." },
        { t: "Strategic planning", d: "Long-term planning by senior management about the organisation's direction and the resources it needs." },
        { t: "Tactical planning", d: "Medium-term planning by middle managers about using resources efficiently to meet strategic aims." },
        { t: "Operational planning", d: "Short-term, day-to-day planning of specific tasks by front-line managers." },
        { t: "Feedback control", d: "Comparing actual results with the plan after the event and acting on the differences." },
        { t: "Feedforward control", d: "Comparing a forecast of future results with the plan and acting before the differences arise." },
        { t: "Budgetary slack", d: "A margin deliberately built into a budget, such as costs set higher than needed, to make it easier to meet." }
      ],
      example: {
        scenario: "Harbury Bakeries plans to open two shops next year as part of a five-year plan to double in size. Its annual budget shows sales of 400,000 loaves, production of the same, flour purchases to match, and a monthly cash budget.",
        steps: [
          "Planning: the budget turns the first year of the five-year plan into figures for each month.",
          "Coordination: production is set to match the sales budget, and flour purchases to match production.",
          "Communication and authorisation: each shop manager receives the budget and may spend up to its limits.",
          "Control: each month actual sales and costs are compared with the budget and differences are investigated.",
          "Feedforward: if the forecast for the rest of the year shows a cash shortfall, the bakery can arrange finance now."
        ],
        answer: "One budget serves several purposes at once: it plans, coordinates, communicates, authorises and gives a basis for control."
      },
      traps: [
        { wrong: "A budget is a forecast.", right: "A forecast predicts what is likely to happen; a budget is the plan of what the organisation intends to achieve." },
        { wrong: "Control ends once the budget is approved.", right: "Control happens during the year, by comparing actual results with the budget and acting on differences." },
        { wrong: "A harder target always motivates more.", right: "A target seen as unreachable demotivates; one accepted as achievable works best." },
        { wrong: "Feedback control acts before problems happen.", right: "That is feedforward control; feedback control acts after comparing actual results with the plan." }
      ],
      check: {
        q: "A department head is allowed to spend up to $30,000 on equipment because that amount is in the approved budget. Which purpose of budgeting is this?",
        options: ["Coordination", "Authorisation", "Evaluation"],
        answer: 1,
        why: "An approved budget gives the manager authority to spend up to the amounts it contains."
      }
    },
    d1b: {
      cap: "Budget procedures",
      tldr: "A budget committee runs the process; it starts from the principal budget factor, builds functional budgets and uses forecasts as inputs.",
      icon: "layers",
      points: [
        { h: "Budget committee", t: "Senior managers from each function, often chaired by the chief executive. It **coordinates** the process, sets the timetable and **reviews** draft budgets, recommending the final version to the board." },
        { h: "Budget officer", t: "Usually an accountant who acts as **secretary** to the committee: issues instructions, collects the draft budgets, checks they fit together and chases late ones. The officer does not set the targets." },
        { h: "Budget manual", t: "A set of **instructions** on how the budget is prepared: its aims, the timetable, who is responsible for what, the forms and account codes to use, and the procedures to follow." },
        { h: "Budget period and holders", t: "The **budget period** is usually a year, split into **control periods** such as months. Each **budget holder** (manager of a budget centre) drafts and is answerable for their own budget." },
        { h: "Start from the limit", t: "The **principal budget factor** is what limits activity, most often **sales demand**. Its budget is prepared first, as every other budget depends on it." },
        { h: "The stages", t: "Communicate policy; find the principal budget factor; prepare the **sales budget**; prepare **functional budgets** (production, materials, labour, overheads); negotiate and revise; combine into the **master budget**; board approval; review during the year." },
        { h: "Master budget", t: "The functional budgets are combined into a **budgeted statement of profit or loss**, a **budgeted statement of financial position** and a **cash budget**." },
        { h: "Forecasts feed budgets", t: "A **forecast** is an estimate of what is likely to happen (sales, prices, costs), from time series, regression, market research or managers' views. Management then decides the budget, which may differ from it." }
      ],
      visual: {
        kind: "flow", title: "From forecast to master budget",
        steps: [
          { h: "Forecasts", t: "Likely demand, prices and costs" },
          { h: "Principal budget factor", t: "Usually sales demand: its budget comes first" },
          { h: "Sales budget", t: "Units and revenue the plan aims for" },
          { h: "Functional budgets", t: "Production, materials, labour, overheads" },
          { h: "Master budget", t: "Budgeted profit, financial position and cash" },
          { h: "Approve and review", t: "Board approves; results compared all year" }
        ]
      },
      terms: [
        { t: "Budget committee", d: "A group of senior managers that coordinates budget preparation and reviews draft budgets." },
        { t: "Budget officer", d: "The person, usually an accountant, who administers the budget process and acts as secretary to the committee." },
        { t: "Budget manual", d: "A document of instructions and information for everyone preparing budgets." },
        { t: "Principal budget factor", d: "The factor that limits an organisation's activity and so is budgeted for first; also called the key or limiting factor." },
        { t: "Functional budget", d: "A budget for one function or activity, such as production, materials or labour." },
        { t: "Master budget", d: "The summary budget: a budgeted statement of profit or loss, statement of financial position and cash budget." },
        { t: "Forecast", d: "An estimate of what is likely to happen in the future, used as an input to the budget." }
      ],
      example: {
        scenario: "Kirkby Paints is limited only by demand. Its forecast for next year is a regional market of 250,000 tins, of which Kirkby expects a 16% share. The board decides to budget for a selling price of $12 a tin.",
        steps: [
          "Principal budget factor: sales demand, so the sales budget is prepared first.",
          "Forecast volume = 250,000 x 16% = 40,000 tins.",
          "Budgeted sales revenue = 40,000 x $12 = $480,000.",
          "The 40,000 tins then drive the production budget, and production drives materials and labour.",
          "The committee reviews the drafts, the master budget is put together and the board approves it."
        ],
        answer: "The sales budget is 40,000 tins and $480,000 of revenue, and the other functional budgets are built from it."
      },
      traps: [
        { wrong: "The budget officer sets every target.", right: "The officer administers the process; budget holders draft, the committee reviews and the board approves." },
        { wrong: "The cash budget comes first.", right: "The budget for the principal budget factor comes first, usually sales; cash depends on all the others." },
        { wrong: "The budget equals the forecast.", right: "The forecast is an input; management may set the budget above or below it." },
        { wrong: "The budget manual holds the budget figures.", right: "It holds the instructions for preparing the budget, not the budget itself." }
      ],
      check: {
        q: "Which document sets out the timetable, responsibilities and forms to use when preparing budgets?",
        options: ["The master budget", "The cash budget", "The budget manual"],
        answer: 2,
        why: "The budget manual is the set of instructions and information for everyone taking part in budget preparation."
      }
    }
  },
  questions: [
    {
      id: "d1a-01", o: "d1a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are purposes of preparing a budget?",
      options: [
        "To guarantee that the profit target is reached",
        "To coordinate the plans of different departments",
        "To replace the long-term strategic plan",
        "To communicate targets to managers",
        "To record transactions for the published accounts"
      ],
      answer: [1, 3],
      wrong: {
        0: "A budget sets a target and helps control, but nothing guarantees results will match it.",
        2: "The annual budget puts the long-term plan into detail; it does not replace it.",
        4: "Recording transactions is the job of the accounting system, not the budget."
      },
      why: "Budgets help coordinate departments (production with sales, purchases with production) and communicate to each manager what is expected and what resources are available.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1a-02", o: "d1a", type: "mc", marks: 2, diff: 1,
      stem: "Comparing actual results with the budget each month and acting on the differences is the ________ purpose of budgeting. Which word correctly completes this sentence?",
      options: ["coordination", "authorisation", "control", "communication"],
      answer: 2,
      wrong: {
        0: "Coordination is making departments' plans fit together when the budget is prepared.",
        1: "Authorisation is giving managers authority to spend up to budgeted amounts.",
        3: "Communication is telling managers what is expected of them."
      },
      why: "Control means measuring actual performance against the plan, finding the differences and taking action to correct them or to revise the plan.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1a-03", o: "d1a", type: "match", marks: 2, diff: 2,
      stem: "Match each situation at Penrose Textiles to the purpose of budgeting it shows most clearly.",
      rows: [
        "The sales budget is given to the production manager so that output matches expected orders.",
        "A supervisor may spend up to $8,000 on overtime without asking, as it is in the approved budget.",
        "A monthly report shows overspending on dyes, and the manager changes supplier.",
        "A sales team works harder to reach a target it believes it can achieve."
      ],
      cols: ["Coordination", "Authorisation", "Control", "Motivation"],
      answer: [0, 1, 2, 3],
      why: "Matching production to sales is coordination. Spending within an approved limit is authorisation. Acting on a reported overspend is control. A reachable, accepted target spurs effort: motivation.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1a-04", o: "d1a", type: "mc", marks: 2, diff: 2,
      stem: "In the planning and control cycle, which step comes immediately after the organisation has evaluated its options and chosen a strategy?",
      options: [
        "Measure actual results and compare them with the plan",
        "Set the organisation's objectives and the targets that follow from them",
        "Respond to differences between actual results and the plan",
        "Put the long-term plan into short-term plans such as budgets"
      ],
      answer: 3,
      wrong: {
        0: "Results can only be measured once the plan has been put into action.",
        1: "Objectives are set first, before strategies are identified and chosen.",
        2: "Responding to differences is the last step, after results are compared."
      },
      why: "The cycle runs: set objectives, identify strategies, evaluate and choose one, implement it through short-term plans (budgets), measure and compare results, then respond to differences.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-05", o: "d1a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the planning and control cycle true or false?",
      rows: [
        "Control involves comparing actual results with the plan.",
        "Comparing results with the plan can lead to the plan itself being changed.",
        "The cycle ends once the budget has been approved.",
        "Strategies are chosen before the organisation's objectives are set."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Control compares actual with plan, and differences may show the plan was unrealistic, so it is revised. The cycle continues after approval, and objectives come before strategies, which are ways of meeting them.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1a-06", o: "d1a", type: "mc", marks: 2, diff: 2,
      stem: "Halima, the transport manager at Quarrybank Ltd, sees from the latest forecast that fuel costs for the rest of the year will exceed the budget. She renegotiates the fuel contract now, before the overspend happens. What kind of control is this?",
      options: ["Feedback control", "Feedforward control", "Negative feedback", "Positive feedback"],
      answer: 1,
      wrong: {
        0: "Feedback control compares actual results already achieved with the plan.",
        2: "Negative feedback is action taken after actual results have strayed from plan.",
        3: "Positive feedback reinforces a difference already seen in actual results; Halima acts on a forecast."
      },
      why: "Feedforward control compares forecast results with the plan and acts in advance, so the difference never arises. Halima uses a forecast, not actual results.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-07", o: "d1a", type: "match", marks: 2, diff: 1,
      stem: "Match each planning decision at Larchfield Foods to its level of planning.",
      rows: [
        "Enter the Scandinavian market over the next five years",
        "Decide how many staff the new regional depot needs next year",
        "Schedule this week's delivery routes"
      ],
      cols: ["Strategic", "Tactical", "Operational"],
      answer: [0, 1, 2],
      why: "Strategic planning sets the long-term direction. Tactical planning, by middle managers, organises resources for the medium term. Operational planning covers specific short-term tasks.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1a-08", o: "d1a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following best describes a budget?",
      options: [
        "A quantified plan of action for a future period",
        "A prediction of what is likely to happen, with no target",
        "A record of the actual results of the past year",
        "A statement of the organisation's long-term mission"
      ],
      answer: 0,
      wrong: {
        1: "That describes a forecast; a budget is what the organisation intends to achieve.",
        2: "A budget looks forward; past results are actuals.",
        3: "A mission statement is not quantified and covers no set period."
      },
      why: "A budget is a plan, expressed in money and quantities, for a set future period such as a year.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1a-09", o: "d1a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: A budget can motivate managers if they accept its targets as achievable. 2: A budget should hold each manager responsible for every cost in the department, whether the manager controls it or not. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is wrong: managers should answer only for costs they can control, and statement 1 is right.",
        2: "Statement 2 is wrong: holding managers to account for costs outside their control is unfair and demotivating.",
        3: "Statement 1 is right: accepted, achievable targets can motivate."
      },
      why: "Targets that managers accept as reachable motivate. Responsibility accounting holds managers answerable only for what they can control, so statement 2 is wrong.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1a-10", o: "d1a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a reason for preparing a budget?",
      options: [
        "To give managers authority to spend up to agreed limits",
        "To record transactions for the financial statements",
        "To allocate resources between departments",
        "To give a standard to compare actual results with"
      ],
      answer: 1,
      wrong: {
        0: "Authorisation is a purpose of budgeting.",
        2: "Allocating scarce resources is part of budget planning.",
        3: "A basis for control is a central purpose of budgeting."
      },
      why: "Budgets plan, authorise, allocate and give a basis for control. Recording actual transactions belongs to bookkeeping and financial accounting.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1a-11", o: "d1a", type: "mr", marks: 2, diff: 3,
      stem: "Which TWO of the following statements about conflicts between the purposes of a budget are correct?",
      options: [
        "A target set high to motivate may be a poor basis for planning",
        "Using a budget for control has no effect on how managers behave",
        "A budget used to judge managers may lead them to build in slack",
        "Slack in a budget makes it a more accurate plan",
        "A budget can serve only one purpose at a time"
      ],
      answer: [0, 2],
      wrong: {
        1: "Control and evaluation affect behaviour, for example managers protecting themselves against adverse variances.",
        3: "Slack overstates costs or understates revenue, so the plan is less accurate.",
        4: "One budget serves several purposes at once; that is why they can clash."
      },
      why: "A stretching motivational target is unlikely to be met, so plans built on it (cash, staffing) may be wrong. Managers judged against a budget may pad it to make it easier to beat.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1a-12", o: "d1a", type: "num", marks: 2, diff: 1,
      stem: "Oakwell Ltd budgeted overtime of $18,000 for the quarter. Actual overtime was $21,600 and activity was as budgeted. What is the size of the difference as a percentage of the budget? Give your answer to the nearest whole %.",
      answer: { value: 20, dp: 0, unit: "%" },
      steps: [
        "Difference = $21,600 - $18,000 = $3,600.",
        "As a percentage of the budget: $3,600 ÷ $18,000 = 0.20.",
        "Size of the difference = 20%."
      ],
      why: "Control compares actual with budget. The difference is measured against the budget, the planned figure, not against the actual.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1a-13", o: "d1a", type: "mc", marks: 2, diff: 1,
      stem: "Heddon Ltd budgeted materials costs of $50,000 for the month. Output was exactly as budgeted and actual materials costs were $46,000. How should the difference be described?",
      options: ["$4,000 adverse", "$46,000 favourable", "$4,000 favourable", "8.7% adverse"],
      answer: 2,
      wrong: {
        0: "Spending less than budget increases profit, so the difference is favourable.",
        1: "$46,000 is the actual cost, not the difference from budget.",
        3: "This divides by the actual cost and gets the direction wrong: spending less than budget is favourable."
      },
      why: "The difference is $50,000 - $46,000 = $4,000. A cost below budget raises profit, so it is favourable.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1a-14", o: "d1a", type: "mc", marks: 2, diff: 2,
      stem: "When Brindle Furniture drafts its budget, the sales manager plans to sell 12,000 chairs, but the factory can make only 10,000. Which purpose of budgeting brings this mismatch to light?",
      options: ["Authorisation", "Evaluation", "Motivation", "Coordination"],
      answer: 3,
      wrong: {
        0: "Authorisation is about giving managers authority to spend.",
        1: "Evaluation judges managers' performance after the event.",
        2: "Motivation concerns targets spurring effort, not fitting plans together."
      },
      why: "Coordination makes each department's plan fit the others. Drafting the sales and production budgets together shows that planned sales exceed what can be made.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1a-15", o: "d1a", type: "mc", marks: 2, diff: 2,
      stem: "How does an organisation's annual budget relate to its long-term plan?",
      options: [
        "It replaces the long-term plan each year",
        "It sets out the next year of the long-term plan in detail",
        "It covers the same years as the plan in less detail",
        "It is prepared separately and need not agree with the long-term plan"
      ],
      answer: 1,
      wrong: {
        0: "The long-term plan stays; the budget works within it.",
        2: "The budget usually covers one year, in more detail than the long-term plan.",
        3: "A budget that ignores the long-term plan would not move the organisation towards its objectives."
      },
      why: "In the planning and control cycle, the chosen strategy is put into action through short-term plans: the annual budget turns the coming year of the long-term plan into detailed figures.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-01", o: "d1b", type: "mc", marks: 2, diff: 1,
      stem: "What is the main role of a budget committee?",
      options: [
        "To prepare every functional budget itself",
        "To coordinate budget preparation and review the drafts",
        "To audit the actual results at the year end",
        "To give final approval to the master budget on the board's behalf"
      ],
      answer: 1,
      wrong: {
        0: "Budget holders draft their own budgets; the committee coordinates and reviews them.",
        2: "Auditing actual results is not part of budget preparation.",
        3: "The committee recommends the master budget; final approval is usually given by the board."
      },
      why: "The budget committee, made up of senior managers from each function, coordinates the process, sets the timetable and reviews draft budgets so that they fit together.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-02", o: "d1b", type: "match", marks: 2, diff: 2,
      stem: "Match each task in Wexcombe Ltd's budget process to who usually carries it out.",
      rows: [
        "Gives final approval to the master budget once the committee recommends it",
        "Reviews the draft budgets and sends back those that do not fit together",
        "Acts as secretary to the committee and collects the draft budgets",
        "Drafts the budget for the department they manage"
      ],
      cols: ["Board of directors", "Budget committee", "Budget officer", "Budget holder"],
      answer: [0, 1, 2, 3],
      why: "The board approves the master budget. The committee reviews and coordinates drafts. The budget officer administers the process as the committee's secretary. Each budget holder drafts their own budget.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1b-03", o: "d1b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following would you expect to find in a budget manual?",
      options: [
        "The actual results for the year",
        "The timetable for preparing the budget",
        "Competitors' expected market shares",
        "The forms and account codes to use"
      ],
      answer: [1, 3],
      wrong: {
        0: "The manual is written before the budget is prepared; actual results come later.",
        2: "Market information is an input to forecasts, not part of the instructions."
      },
      why: "A budget manual holds the instructions for preparing budgets: aims, timetable, responsibilities, forms, account codes and procedures.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1b-04", o: "d1b", type: "mc", marks: 2, diff: 1,
      stem: "The only limit on Kelsall Ltd's activity is the demand for its products. Which budget should it prepare first?",
      options: ["Production budget", "Cash budget", "Materials purchases budget", "Sales budget"],
      answer: 3,
      wrong: {
        0: "Production is planned to meet sales, so it follows the sales budget.",
        1: "The cash budget draws on all the other budgets, so it comes late.",
        2: "Purchases depend on materials usage, which depends on production."
      },
      why: "The budget for the principal budget factor comes first. When demand is the limit, that is the sales budget, and the other budgets are built from it.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1b-05", o: "d1b", type: "mc", marks: 2, diff: 2,
      stem: "Fenwick Electronics can sell every unit it makes, but a microchip it uses is in short supply worldwide. Labour, machine time and cash are all plentiful. What is Fenwick's principal budget factor?",
      options: ["Sales demand", "Supply of the microchip", "Labour hours", "Cash available"],
      answer: 1,
      wrong: {
        0: "Fenwick can sell all it makes, so demand does not limit it.",
        2: "Labour is plentiful, so it does not limit activity.",
        3: "Cash is plentiful, so it does not limit activity."
      },
      why: "The principal budget factor is whatever limits activity. Here output is held back only by the scarce microchip, so the budget starts from how many chips can be bought.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1b-06", o: "d1b", type: "match", marks: 2, diff: 2,
      stem: "Bramley Ltd is limited by sales demand. Put these budgeting stages in the order it should follow.",
      rows: [
        "Prepare the production, materials and labour budgets",
        "Identify the principal budget factor",
        "The board approves the master budget",
        "Prepare the sales budget"
      ],
      cols: ["First", "Second", "Third", "Fourth"],
      answer: [2, 0, 3, 1],
      why: "First find what limits activity (here demand), then prepare its budget (sales), then the functional budgets built from it, and finally combine them for the board to approve as the master budget.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1b-07", o: "d1b", type: "mc", marks: 2, diff: 1,
      stem: "Which statement correctly distinguishes a forecast from a budget?",
      options: [
        "A forecast is a plan; a budget predicts what will probably happen",
        "A forecast is in units only; a budget is in money only",
        "A forecast estimates what is likely; a budget sets what is intended",
        "A forecast covers only the next year; a budget always covers five years"
      ],
      answer: 2,
      wrong: {
        0: "This reverses the two: the forecast predicts, the budget plans.",
        1: "Both forecasts and budgets can be in units, money or both.",
        3: "Budgets usually cover a year; forecasts can cover any period."
      },
      why: "A forecast is a prediction of what is likely to happen. Management uses it to decide the budget, which is the plan of what the organisation aims to achieve.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-08", o: "d1b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following could Ravensby Ltd use to prepare its sales forecast?",
      options: [
        "Time series analysis of past monthly sales",
        "The account codes in the budget manual",
        "Regression of sales against advertising spend",
        "The closing balance of last year's cash budget",
        "The materials purchases budget"
      ],
      answer: [0, 2],
      wrong: {
        1: "Account codes tell managers how to record budgets; they predict nothing.",
        3: "A cash balance says nothing about likely future demand.",
        4: "The materials budget is built from the sales budget, not the other way round."
      },
      why: "Sales forecasts come from techniques such as time series (trend and seasonal variation) and regression (linking sales to a driver such as advertising), as well as market research.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1b-09", o: "d1b", type: "num", marks: 2, diff: 1,
      stem: "Haddon Bikes forecasts that the market for its type of bicycle will be 80,000 units next year and expects a 15% market share. It plans to sell at $250 a bicycle. What is its budgeted sales revenue? Give your answer to the nearest $.",
      answer: { value: 3000000, dp: 0, unit: "$" },
      steps: [
        "Budgeted sales volume = 80,000 x 15% = 12,000 bicycles.",
        "Budgeted sales revenue = 12,000 x $250 = $3,000,000."
      ],
      why: "The forecast of market size and share gives the expected volume; the sales budget multiplies that volume by the planned selling price.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1b-10", o: "d1b", type: "num", marks: 2, diff: 2,
      stem: "Selby Ltd sold 24,000 units last year at $13.50 each. Its forecast is that volume will grow by 6% next year, and it plans to raise the price to $14. What is the budgeted sales revenue for next year? Give your answer to the nearest $.",
      answer: { value: 356160, dp: 0, unit: "$" },
      steps: [
        "Budgeted volume = 24,000 x 1.06 = 25,440 units.",
        "Use the new price, not last year's: $14.",
        "Budgeted revenue = 25,440 x $14 = $356,160."
      ],
      why: "The sales budget applies the forecast change in volume to last year's units and then uses the price planned for the budget year.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1b-11", o: "d1b", type: "mc", marks: 2, diff: 2,
      stem: "Tarnbrook Ltd's sales forecast is 40,000 units at $20. To be prudent, the board budgets for 5% fewer units than the forecast, and it also plans a 10% price rise. What is the budgeted sales revenue?",
      options: ["$880,000", "$836,000", "$760,000", "$840,000"],
      answer: 1,
      wrong: {
        0: "This applies the price rise but leaves out the 5% cut in units.",
        2: "This cuts the units but leaves out the 10% price rise.",
        3: "This nets the two changes to +5% instead of applying each to its own figure."
      },
      why: "Budgeted units = 40,000 x 0.95 = 38,000. Budgeted price = $20 x 1.10 = $22. Revenue = 38,000 x $22 = $836,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1b-12", o: "d1b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about budget procedures true or false?",
      rows: [
        "The budget period is often a year, split into shorter control periods such as months.",
        "The functional budgets are combined to form the master budget.",
        "The cash budget is prepared before the sales budget.",
        "The budget manual contains the approved budget figures."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "A year split into months is usual, and functional budgets feed the master budget. The cash budget depends on the others, so it comes late, and the manual holds instructions, not figures.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1b-13", o: "d1b", type: "mc", marks: 2, diff: 1,
      stem: "The factor that limits an organisation's activities, and so sets the starting point of the budget, is the ________. Which words correctly complete this sentence?",
      options: ["budget centre", "control period", "principal budget factor", "budgetary slack"],
      answer: 2,
      wrong: {
        0: "A budget centre is a part of the organisation with its own budget.",
        1: "A control period is a part of the budget period, such as a month.",
        3: "Slack is a margin built into a budget to make it easier to meet."
      },
      why: "The principal budget factor (key or limiting factor) restricts activity, so its budget is prepared first and the others follow from it.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1b-14", o: "d1b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: Draft functional budgets are often sent back and revised before the master budget is agreed. 2: Once the master budget is approved, actual results should be compared with it during the year. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: {
        0: "Statement 2 is also right: review and comparison continue during the year.",
        1: "Statement 1 is also right: drafts are negotiated and revised so that they fit together.",
        3: "Both describe normal stages of the budget process."
      },
      why: "Budgeting includes negotiation and revision of drafts until they fit, then approval, then review during the year as actual results come in.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1b-15", o: "d1b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT part of a master budget?",
      options: [
        "Last year's audited statement of profit or loss",
        "The budgeted statement of financial position at the year end",
        "The budgeted statement of profit or loss",
        "The cash budget"
      ],
      answer: 0,
      wrong: {
        1: "The budgeted statement of financial position is part of the master budget.",
        2: "The budgeted statement of profit or loss is part of the master budget.",
        3: "The cash budget is part of the master budget."
      },
      why: "The master budget summarises the functional budgets as a budgeted statement of profit or loss, a budgeted statement of financial position and a cash budget. Last year's results are actuals, not a budget.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-16", o: "d1b", type: "mc", marks: 2, diff: 2,
      stem: "Morland Ltd's annual sales volume has followed the straight-line trend shown. It forecasts 2026 volume by continuing the trend and budgets a selling price of $15 a unit. What is the budgeted sales revenue for 2026?",
      chart: { kind: "line", title: "Morland Ltd: annual sales", x: "Year", y: "Units sold", series: [{ label: "Units", points: [[2022, 20000], [2023, 22000], [2024, 24000], [2025, 26000]] }] },
      options: ["$390,000", "$450,000", "$345,000", "$420,000"],
      answer: 3,
      wrong: {
        0: "This uses 2025's volume (26,000) instead of the trend for 2026.",
        1: "This takes the trend two years on (30,000 units), to 2027.",
        2: "This uses the average of past years (23,000 units) instead of the trend."
      },
      why: "Sales rise by 2,000 units a year, so the 2026 forecast is 26,000 + 2,000 = 28,000 units. Revenue = 28,000 x $15 = $420,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1a-16", o: "d1a", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about the purposes of budgets true or false?",
      rows: ["A budget can coordinate the plans of different departments","A budget gives a basis for comparing actual results","A budget can tell managers what is expected of them"],
      cols: ["True","False"],
      answer: [0,0,0],
      why: "All three are true: coordination, control (comparison with actual) and communication are among the purposes of budgeting, with planning, motivation and authorisation.",
      rev: ['solve', 'fact']
    },
    {
      id: "d1b-17", o: "d1b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are tasks of a budget committee?",
      options: ["Reviewing and approving the budgets submitted","Coordinating the preparation of the functional budgets","Setting each day's production schedule","Preparing every functional budget itself"],
      answer: [0,1],
      wrong: {"2":"Day-to-day scheduling is an operational task, not budgeting.","3":"Functional budgets are prepared by the managers responsible for them."},
      why: "The committee oversees the budget process: it coordinates, reviews, approves and monitors, while budget holders prepare their own budgets.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-d1-01", area: "d", o: ["d1a", "d1b"],
      scenario: "Marlow Kitchens Ltd designs and fits kitchens in one region and is introducing formal budgeting for the first time. The managing director has listed four aims for the new system: (1) make sure the workshop builds what the sales team can sell; (2) let each department head know what is expected of them; (3) give the purchasing manager a clear limit on what she may spend; (4) spot overspending each month and deal with it. A budget committee of the department heads has been formed, and Hamid, a management accountant, will run the process. The board says demand is the only thing limiting activity. The forecast for next year is shown below.",
      table: { caption: "Marlow Kitchens Ltd: forecast for next year", head: ["Item", "Figure"], rows: [["Kitchens fitted in the region", "6,000"], ["Marlow's expected market share", "12%"], ["Planned average price per kitchen", "$8,500"]] },
      items: [
        {
          id: "mtq-d1-01-1", type: "match", marks: 2, diff: 1,
          stem: "Match each of the managing director's aims to the purpose of budgeting it describes.",
          rows: ["Aim 1: the workshop builds what sales can sell", "Aim 2: department heads know what is expected", "Aim 3: a clear spending limit for purchasing", "Aim 4: spot and deal with overspending"],
          cols: ["Coordination", "Communication", "Authorisation", "Control"],
          answer: [0, 1, 2, 3],
          why: "Fitting production to sales is coordination. Telling managers their targets is communication. A spending limit gives authority to spend: authorisation. Comparing actual with budget and acting is control.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d1-01-2", type: "match", marks: 2, diff: 2,
          stem: "For each task in Marlow's budget process, who should carry it out?",
          rows: ["Hamid collects the draft budgets and chases late ones", "The workshop manager drafts the workshop's budget", "The department heads, meeting together, check the drafts fit and send back any that do not", "The master budget is given final approval"],
          cols: ["Board of directors", "Budget committee", "Budget officer", "Budget holder"],
          answer: [2, 3, 1, 0],
          why: "Hamid administers the process as budget officer. Each manager drafts their own budget as budget holder. The committee reviews and coordinates the drafts, and the board gives final approval.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d1-01-3", type: "mc", marks: 2, diff: 2,
          stem: "In which order should Marlow prepare these budgets?",
          options: [
            "Production, sales, materials usage, materials purchases",
            "Sales, production, materials usage, materials purchases",
            "Sales, materials purchases, materials usage, production",
            "Materials purchases, production, sales, materials usage"
          ],
          answer: 1,
          wrong: {
            0: "Demand is the principal budget factor, so sales must come before production.",
            2: "Purchases depend on usage, and usage on production, so this runs backwards after sales.",
            3: "This starts from materials, but materials are not the limiting factor."
          },
          why: "Demand limits activity, so the sales budget comes first. Production is set to meet sales, materials usage follows from production, and purchases follow from usage.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d1-01-4", type: "num", marks: 2, diff: 1,
          stem: "Using the forecast in the table, what is Marlow's budgeted sales revenue for next year? Give your answer to the nearest $.",
          answer: { value: 6120000, dp: 0, unit: "$" },
          steps: [
            "Budgeted kitchens = 6,000 x 12% = 720.",
            "Budgeted revenue = 720 x $8,500 = $6,120,000."
          ],
          why: "The forecast market size and share give the expected volume, and the sales budget multiplies it by the planned price.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d1-01-5", type: "mc", marks: 2, diff: 2,
          stem: "Marlow splits the sales budget equally over four quarters. In the first quarter actual revenue is $1,450,000. How should the difference from budget be described?",
          options: ["$80,000 favourable", "$80,000 adverse", "$4,670,000 adverse", "5.5% favourable"],
          answer: 1,
          wrong: {
            0: "Revenue below budget lowers profit, so the difference is adverse.",
            2: "This compares one quarter's actual revenue with the whole year's budget.",
            3: "This divides by the actual revenue and gets the direction wrong."
          },
          why: "Quarterly budget = $6,120,000 ÷ 4 = $1,530,000. Actual $1,450,000 is $80,000 below it; lower revenue than planned is adverse.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    },
    {
      id: "mtq-d1-02", area: "d", o: ["d1a", "d1b"],
      scenario: "Dunford Leisure runs a chain of gyms. Its budget officer, Ines, is preparing next year's budget and has issued a budget manual to the gym managers. A consultant has forecast the average number of members and the monthly fee, shown below. The finance director wants the membership budget set 5% above the forecast, to give the gym managers a stretching target. During the year, the managers will receive monthly reports comparing actual results with the budget.",
      table: { caption: "Dunford Leisure: forecast for next year", head: ["Item", "Figure"], rows: [["Average number of members", "4,800"], ["Monthly membership fee", "$35"], ["Months in the budget period", "12"]] },
      items: [
        {
          id: "mtq-d1-02-1", type: "match", marks: 2, diff: 1,
          stem: "Are the following statements about Ines's budget manual true or false?",
          rows: ["It should set out the timetable for preparing the budget.", "It should say who is responsible for each budget.", "It should contain each gym's actual results for the year.", "It is the same document as the master budget."],
          cols: ["True", "False"],
          answer: [0, 0, 1, 1],
          why: "A budget manual gives instructions: timetable, responsibilities, forms and codes. Actual results come later, and the master budget is the summary budget the process produces, not the instructions for it.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d1-02-2", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO of the following could the consultant have used to forecast membership?",
          options: ["A market survey of local residents", "The gyms' account codes", "A time series of past membership numbers", "Next year's approved cash budget", "The budget committee's meeting timetable"],
          answer: [0, 2],
          wrong: {
            1: "Account codes are for recording figures; they predict nothing.",
            3: "The cash budget is built from the membership budget, so it cannot feed the forecast.",
            4: "A meeting timetable says nothing about likely demand."
          },
          why: "Forecasts of demand draw on market research and on past data analysed with techniques such as time series.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d1-02-3", type: "num", marks: 2, diff: 2,
          stem: "If the finance director's wish is followed, what is the budgeted membership revenue for the year? Give your answer to the nearest $.",
          answer: { value: 2116800, dp: 0, unit: "$" },
          steps: [
            "Budgeted members = 4,800 x 1.05 = 5,040.",
            "Revenue per member for the year = $35 x 12 = $420.",
            "Budgeted revenue = 5,040 x $420 = $2,116,800."
          ],
          why: "The budget is set 5% above the forecast volume, then multiplied by the fee for every month of the budget period.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d1-02-4", type: "mc", marks: 2, diff: 3,
          stem: "Which statement about setting the membership budget 5% above the forecast is correct?",
          options: [
            "It makes the budget a more reliable basis for both the staffing and cash plans",
            "It turns the budget into a forecast of what will probably happen",
            "It may motivate managers but makes the budget a weaker basis for planning",
            "It removes the need to compare actual results with the budget"
          ],
          answer: 2,
          wrong: {
            0: "Revenue above the likely level overstates cash inflows, so plans built on it are less reliable.",
            1: "The budget moves away from the forecast; it is a target, not a prediction.",
            3: "Control still needs actual results compared with the budget."
          },
          why: "A stretching target can motivate if managers accept it, but planning and motivation can clash: cash and staffing plans built on revenue above the forecast may prove too optimistic.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d1-02-5", type: "match", marks: 2, diff: 2,
          stem: "Match each action by a gym manager to the kind of control it shows.",
          rows: ["After the March report shows staff costs over budget, the manager cuts overtime for April.", "A revised forecast shows autumn membership will fall short, so the manager starts a promotion now."],
          cols: ["Feedback control", "Feedforward control"],
          answer: [0, 1],
          why: "Acting on a comparison of actual results with the budget is feedback control. Acting now on a forecast that results will miss the budget is feedforward control.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ]
};
