// ACCA MA part F1: Performance measurement overview. Original content (see acca/tools/FORMAT.md).
(window.ACCA_MA_DATA = window.ACCA_MA_DATA || {}).f1 = {
  lessons: {
    f1a: {
      cap: "Mission to measures",
      tldr: "A mission states why the organisation exists; strategic, tactical and operational objectives turn it into targets that can be measured.",
      icon: "flag",
      points: [
        { h: "What a mission statement is", t: "A **mission statement** sets out the organisation's **purpose**, the business it is in, its **values** and the standards of behaviour it expects. It is broad, long-lasting and rarely quantified." },
        { h: "Its part in measurement", t: "A mission gives **direction**: every performance measure should support it. Because it is broad and unquantified, it cannot be measured directly; it has to be **translated into objectives** first." },
        { h: "Strategic objectives", t: "Set by **senior management** for the **whole organisation**, over the **long term** (often 3-5 years): for example, raise return on capital employed to 15% or reach a 20% market share." },
        { h: "Tactical objectives", t: "Set by **middle managers** for a **division or function**, over the **medium term** (often a year): for example, cut purchasing costs by 4% or open two new branches this year." },
        { h: "Operational objectives", t: "Set for **day-to-day work** by **front-line managers and supervisors**, over the **short term**: for example, answer every call within 30 seconds or dispatch orders on the day received." },
        { h: "A cascade", t: "Each level should **support the one above**: operational targets add up to tactical ones, which deliver the strategy, which serves the mission. Measures that pull against the level above break **goal congruence**." },
        { h: "SMART objectives", t: "An objective can be measured only if it is **SMART**: specific, measurable, achievable, relevant and time-bound. 'Delight customers' is a mission phrase; 'cut complaints by 10% by June' is measurable." },
        { h: "Measures by level", t: "Strategic measures are **summarised, long-term and often external** (ROCE, market share). Operational measures are **detailed, frequent and often non-financial** (orders per hour, defects per batch)." }
      ],
      visual: {
        kind: "compare", title: "Three levels of objective",
        cols: ["Strategic", "Tactical", "Operational"],
        rows: [
          { h: "Set by", cells: ["Board and senior managers", "Middle managers", "Front-line managers and supervisors"] },
          { h: "Time span", cells: ["Long term, several years", "Medium term, about a year", "Short term, days to weeks"] },
          { h: "Scope", cells: ["Whole organisation", "A division or function", "A team, task or shift"] },
          { h: "Typical measure", cells: ["ROCE, market share", "Department costs against budget", "Orders dispatched per shift"] }
        ]
      },
      terms: [
        { t: "Mission statement", d: "A short statement of an organisation's purpose, scope and values that guides all its plans." },
        { t: "Strategic objective", d: "A long-term target for the organisation as a whole, set by senior management." },
        { t: "Tactical objective", d: "A medium-term target for a division or function that helps deliver the strategy." },
        { t: "Operational objective", d: "A short-term target for day-to-day activities, set at the front line." },
        { t: "SMART", d: "Specific, measurable, achievable, relevant and time-bound: the tests an objective must pass to be measured." },
        { t: "Goal congruence", d: "The state in which targets at each level, and the people pursuing them, serve the organisation's overall aims." }
      ],
      example: {
        scenario: "Fernway Rail's mission is 'to give every passenger a safe, punctual and comfortable journey'. The board wants to turn it into targets that can be measured at each level.",
        steps: [
          "Mission: broad and unquantified, so it cannot be measured as it stands.",
          "Strategic objective (board, five years): raise the share of trains arriving within five minutes of schedule from 84% to 92%.",
          "Tactical objective (operations director, this year): replace signalling on the two busiest routes by December.",
          "Operational objective (depot supervisor, each day): every train leaves the depot cleaned and checked by 05:30.",
          "Check the cascade: daily depot readiness and new signalling both raise punctuality, which serves the mission."
        ],
        answer: "Each level has a SMART target that supports the level above, so measuring performance at the front line also measures progress towards the mission."
      },
      traps: [
        { wrong: "A mission statement is a measurable target.", right: "It is broad and unquantified; objectives derived from it are what get measured." },
        { wrong: "Tactical objectives are set by the board.", right: "Strategic objectives come from the board; tactical ones are set by middle managers for their functions." },
        { wrong: "Operational objectives are mainly financial.", right: "Day-to-day targets are often non-financial: times, volumes, defects, complaints." },
        { wrong: "More targets always mean better control.", right: "Targets that pull against the level above cause dysfunctional behaviour; they must cascade from the mission." }
      ],
      check: {
        q: "A supermarket sets a target that every checkout queue has no more than three customers. What kind of objective is this?",
        options: ["Strategic", "Tactical", "Operational"],
        answer: 2,
        why: "It is a short-term, detailed target for day-to-day work in a store, set at the front line, so it is operational."
      }
    },
    f1b: {
      cap: "The world outside",
      tldr: "The economy, markets, regulation and sustainability shape results: fair measures remove inflation, use rivals and go beyond profit.",
      icon: "globe",
      points: [
        { h: "Economic conditions", t: "**Recession, inflation, interest rates and exchange rates** move results whatever managers do. A sales fall in a recession may hide good management; a rise in a boom may hide poor management." },
        { h: "Real terms", t: "In inflation, compare figures at **constant prices**: restate this year's figure at last year's prices with a price index (x old index / new index). **Real growth** is what is left after inflation." },
        { h: "Market conditions", t: "Competitors, new entrants, changing tastes and the **size of the market** all shape results. **Market share** (own sales / market sales) shows performance **relative to rivals**, which sales growth alone cannot." },
        { h: "Fair judgement", t: "Judge managers on what they **control**: compare with competitors or industry **benchmarks**, revise targets when conditions change and separate the effect of outside factors from managers' own performance." },
        { h: "Government regulation", t: "Laws on wages, safety, the environment, competition and tax add **costs and limits**. Regulators of monopolies may **cap prices** (inflation minus X) and set **service targets**, which become key measures." },
        { h: "Regulated industries", t: "Where prices are capped, **profit** shows mainly how well costs are controlled, not market success. Measures such as supply interruptions, leakage or punctuality show whether the regulator's standards are met." },
        { h: "Sustainability", t: "Investors, customers and governments expect firms to report on **environmental, social and governance (ESG)** matters. Elkington's **triple bottom line** measures **people, planet and profit**, not profit alone." },
        { h: "Measuring sustainability", t: "Measures are mostly **non-financial**: carbon emissions per unit, energy and water used, waste recycled, staff turnover, injuries, diversity. Benefits are often **long-term**, while costs fall now." }
      ],
      visual: {
        kind: "forces", title: "Outside forces on performance measures",
        centre: { h: "Performance measures", t: "Must separate managers' own results from outside effects" },
        around: [
          { h: "Economic conditions", t: "Inflation, recession, interest and exchange rates: measure in real terms" },
          { h: "Market conditions", t: "Rivals and market size: use market share and benchmarks" },
          { h: "Government regulation", t: "Price caps, service targets and compliance costs" },
          { h: "Sustainability", t: "ESG and the triple bottom line: people, planet, profit" }
        ]
      },
      terms: [
        { t: "Real terms", d: "Figures restated at the prices of one base period, so that changes caused by inflation are removed." },
        { t: "Price index", d: "A number showing the general level of prices in a period relative to a base period." },
        { t: "Market share", d: "An organisation's sales as a percentage of the total sales of its market." },
        { t: "Benchmarking", d: "Comparing performance with competitors, industry averages or best practice." },
        { t: "Price cap", d: "A regulator's limit on how much a monopoly may raise its prices, often inflation minus a set percentage." },
        { t: "ESG", d: "Environmental, social and governance matters, used to judge how sustainably an organisation operates." },
        { t: "Triple bottom line", d: "Elkington's idea that performance should be reported for people, planet and profit." }
      ],
      example: {
        scenario: "Ostrey Ltd's revenue rose from $3,600,000 in 20X1 to $3,960,000 in 20X2. A general price index stood at 150 in 20X1 and 162 in 20X2. Did revenue grow in real terms?",
        steps: [
          "Money growth: $3,960,000 / $3,600,000 - 1 = 10.0%.",
          "Restate 20X2 at 20X1 prices: $3,960,000 x 150 / 162 = $3,666,667.",
          "Real growth: $3,666,667 / $3,600,000 - 1 = 1.85%, about 1.9%.",
          "Check: prices rose by 162 / 150 - 1 = 8%, and 1.10 / 1.08 - 1 = 1.85% gives the same answer.",
          "Note: 10% - 8% = 2% is only an approximation; divide, do not subtract."
        ],
        answer: "Revenue grew by 10% in money terms but by only about 1.9% in real terms: most of the rise came from higher prices."
      },
      traps: [
        { wrong: "Revenue up 10% means sales grew 10%.", right: "In inflation, part of the rise is prices; restate at constant prices to find real growth." },
        { wrong: "Real growth = money growth minus inflation.", right: "That is only an approximation: divide (1 + money growth) by (1 + inflation) and take 1 away." },
        { wrong: "Rising sales prove a manager did well.", right: "If the market grew faster, market share fell: compare with rivals and the market." },
        { wrong: "Sustainability can be measured in profit.", right: "Most ESG measures are non-financial, and their benefits arrive over the long term." },
        { wrong: "Every tax change alters operating costs.", right: "Taxes on inputs (energy, fuel, wages) do; corporation tax falls on profit after costs, and an unclaimed subsidy changes nothing." }
      ],
      check: {
        q: "A firm's sales rose by 6% in a year when its market grew by 15%. What happened to its market share?",
        options: ["It rose", "It fell", "It stayed the same"],
        answer: 1,
        why: "Market share is own sales divided by market sales. Sales grew more slowly than the market, so the share fell even though sales rose."
      }
    }
  },
  questions: [
    // f1a: mission statements and levels of objective
    {
      id: "f1a-01", o: "f1a", type: "mc", marks: 2, diff: 1,
      stem: "A ________ sets out an organisation's overall purpose, the business it is in and the values it holds.\nWhich words correctly complete this sentence?",
      options: ["critical success factor", "mission statement", "strategic plan", "operating budget"],
      answer: 1,
      wrong: { 0: "A critical success factor is an area where the organisation must do well to succeed, not a statement of purpose and values.", 2: "A strategic plan sets out how long-term objectives will be reached; it follows from the mission.", 3: "An operating budget is a short-term financial plan in figures." },
      why: "A mission statement states why the organisation exists, what it does and the values it holds. It is broad and long-lasting and guides the objectives set below it.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1a-02", o: "f1a", type: "match", marks: 2, diff: 1,
      stem: "Ravel Hotels has set the following objectives. Match each to its level.",
      rows: [
        "Earn a return on capital employed of 14% within four years",
        "Reduce the marketing department's spending by 5% this year",
        "Have every guest room cleaned by 14:00 each day"
      ],
      cols: ["Strategic", "Tactical", "Operational"],
      answer: [0, 1, 2],
      why: "A group-wide return over several years is strategic. A one-year target for a single function is tactical. A daily target for front-line work is operational.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1a-03", o: "f1a", type: "mc", marks: 2, diff: 1,
      stem: "Who usually sets tactical objectives, and what do they cover?",
      options: [
        "The board, for the whole organisation over several years",
        "Front-line supervisors, for each day's tasks",
        "Middle managers, for a division or function over about a year",
        "Shareholders, for the dividends they expect each year"
      ],
      answer: 2,
      wrong: { 0: "Organisation-wide, long-term objectives set by the board are strategic.", 1: "Daily targets set by supervisors are operational.", 3: "Shareholders' expectations shape the strategy but they do not set tactical objectives." },
      why: "Tactical objectives sit between strategy and operations: middle managers set them for their division or function, usually over the budget year, to deliver the strategic objectives.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1a-04", o: "f1a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following would you normally expect to find in a mission statement?",
      options: [
        "The organisation's purpose",
        "Next month's sales target for each region",
        "The values the organisation holds",
        "The standard cost of each product",
        "The budgeted cash balance at the year end"
      ],
      answer: [0, 2],
      wrong: { 1: "Monthly regional targets are operational detail, far below the level of a mission.", 3: "Standard costs are detailed figures used for control, not part of a statement of purpose.", 4: "A cash balance belongs in the cash budget, not the mission." },
      why: "A mission statement is broad: it states the organisation's purpose and the values it holds, often with its scope and expected standards of behaviour. Detailed figures come later, in objectives and budgets.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1a-05", o: "f1a", type: "mc", marks: 2, diff: 2,
      stem: "Why can an organisation's performance not usually be measured against its mission statement directly?",
      options: [
        "The mission changes every year",
        "The mission is broad and not quantified",
        "The mission is kept secret from managers",
        "The mission covers only financial results"
      ],
      answer: 1,
      wrong: { 0: "A mission is meant to last for many years; frequent change is not the reason.", 2: "Missions are usually published to staff and others so that they guide behaviour.", 3: "Missions usually cover purpose and values, not financial results alone." },
      why: "A mission states purpose and values in general words with no figures or deadlines. It has to be translated into SMART objectives before performance can be measured against it.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1a-06", o: "f1a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about objectives true or false?",
      rows: [
        "Operational objectives are usually short term and detailed",
        "Strategic objectives normally cover the whole organisation",
        "Tactical objectives are normally set for a single day's work",
        "Lower-level objectives should support those above them"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "Operational objectives are short term and detailed; strategic ones cover the whole organisation. Tactical objectives are medium term, usually about a year, so the third is false. Objectives should cascade, each level supporting the one above.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1a-07", o: "f1a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements.\n1. Strategic objectives are usually set by front-line supervisors.\n2. Operational performance measures are often non-financial.\nWhich statement(s) are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: strategic objectives are set by the board and senior managers.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: day-to-day measures such as times, volumes and defects are often non-financial." },
      why: "Strategic objectives come from the top of the organisation. Operational measures track day-to-day activity and are often in non-financial units such as minutes, units or complaints.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1a-08", o: "f1a", type: "mc", marks: 2, diff: 2,
      stem: "Imran supervises the packing team at a warehouse run by Delmore Logistics. His manager wants a measure of how well Imran's team performs each shift. Which measure is most suitable?",
      options: [
        "Delmore's return on capital employed",
        "Delmore's share of the logistics market",
        "Orders packed per hour in each shift",
        "The warehouse's annual profit"
      ],
      answer: 2,
      wrong: { 0: "ROCE is a strategic measure for the whole company, far beyond Imran's control.", 1: "Market share is a strategic measure of the company against its rivals.", 3: "Annual warehouse profit is a tactical measure and depends on much more than one team's shifts." },
      why: "An operational team needs a detailed, frequent measure of the work it controls. Orders packed per hour measures each shift directly and is something the team can influence.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1a-09", o: "f1a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following objectives are SMART?",
      options: [
        "Be the best-loved bakery in the region",
        "Increase online sales from $2m to $2.5m by 31 December 20X8",
        "Improve staff morale as far as possible",
        "Cut average delivery time from four days to two by the end of June",
        "Become more environmentally friendly"
      ],
      answer: [1, 3],
      wrong: { 0: "'Best-loved' cannot be measured and there is no deadline.", 2: "'As far as possible' sets no measurable target and no deadline.", 4: "'More environmentally friendly' names no measure and no date." },
      why: "SMART objectives are specific, measurable, achievable, relevant and time-bound. Only the online sales and delivery time objectives state a figure to reach and a date to reach it by.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1a-10", o: "f1a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a role a mission statement plays in performance measurement?",
      options: [
        "It gives the direction that objectives are derived from",
        "It helps test whether performance measures fit the organisation's purpose",
        "It provides the monthly targets against which variances are calculated",
        "It communicates the values that managers' behaviour should reflect"
      ],
      answer: 2,
      wrong: { 0: "Objectives are derived from the mission, so this is a role it plays.", 1: "Measures should support the mission, so it is a test of whether they fit.", 3: "A mission communicates values, which guide how targets are pursued." },
      why: "A mission statement is broad and unquantified. Monthly targets and variances come from budgets and standards set much lower down, not from the mission itself.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1a-11", o: "f1a", type: "match", marks: 2, diff: 2,
      stem: "Kestrel Foods uses the following performance measures. Match each measure to the level of management it mainly serves.",
      rows: [
        "Group market share compared with the three largest rivals",
        "Production department costs compared with this year's budget",
        "Number of faulty packs found on each production line per shift",
        "Five-year growth in earnings per share"
      ],
      cols: ["Strategic", "Tactical", "Operational"],
      answer: [0, 1, 2, 0],
      why: "Market share against rivals and five-year earnings growth are long-term, organisation-wide measures: strategic. A department's costs against the annual budget are tactical. Faults per line per shift are detailed and frequent: operational.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1a-12", o: "f1a", type: "mc", marks: 2, diff: 3,
      stem: "Larkspur Insurance's mission promises 'help that leaves every customer feeling looked after'. Its call centre staff are now judged only on keeping each call under three minutes, and many customers complain that calls are cut short. What does this situation show?",
      options: [
        "The strategic objective is not SMART",
        "Too many tactical objectives have been set",
        "The mission statement should be replaced by the call target",
        "An operational target is not congruent with the mission"
      ],
      answer: 3,
      wrong: { 0: "The problem lies with the call target, which is measurable; it simply pulls the wrong way.", 1: "The issue is the conflict between levels, not the number of tactical objectives.", 2: "A call-time target is far too narrow to replace a statement of purpose." },
      why: "Objectives should cascade so that each level supports the one above. A call-time target that leads staff to cut customers off works against the mission's promise of care: a lack of goal congruence.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1a-13", o: "f1a", type: "mc", marks: 2, diff: 2,
      stem: "Which description best fits the information used to measure performance against strategic objectives?",
      options: [
        "Summarised, long-term and drawn partly from outside sources",
        "Detailed, produced daily and drawn from internal records",
        "Precise, covering one task and reported each shift",
        "Historic only, covering a single department's costs"
      ],
      answer: 0,
      wrong: { 1: "Detailed, daily, internal information suits operational measures.", 2: "Task-level, shift-by-shift reporting serves operational control.", 3: "One department's costs are tactical, and strategic information also looks ahead." },
      why: "Strategic measures look at the whole organisation over years and against its environment, so their information is summarised, long term and often external (rivals, markets) as well as internal.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1a-14", o: "f1a", type: "mc", marks: 2, diff: 1,
      stem: "In which order are an organisation's statements of direction normally derived, from the most general to the most detailed?",
      options: [
        "Strategic objectives, mission, tactical objectives, operational objectives",
        "Mission, strategic objectives, tactical objectives, operational objectives",
        "Mission, tactical objectives, strategic objectives, operational objectives",
        "Operational objectives, tactical objectives, strategic objectives, mission"
      ],
      answer: 1,
      wrong: { 0: "The mission comes first: strategic objectives are derived from it.", 2: "Tactical objectives deliver strategic ones, so they come after them.", 3: "This runs from the most detailed to the most general, the reverse of how they are derived." },
      why: "The mission states the purpose; strategic objectives turn it into long-term targets; tactical objectives set the medium-term steps for each function; operational objectives set the day-to-day tasks.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1a-15", o: "f1a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are common criticisms of mission statements?",
      options: [
        "They are often too vague to guide decisions",
        "They contain too many detailed figures",
        "They may be written for public relations and then ignored",
        "They must be revised every month",
        "They can only be used by companies that make a profit"
      ],
      answer: [0, 2],
      wrong: { 1: "Missions are criticised for having too little detail, not too much.", 3: "Missions are meant to last for years; monthly revision is not expected.", 4: "Charities, public bodies and clubs also use mission statements." },
      why: "Missions are often written in general words that could fit any organisation, and some exist mainly for image, with no effect on how managers actually behave or are measured.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1a-16", o: "f1a", type: "mc", marks: 2, diff: 3,
      stem: "Thornbury Council's mission is 'to keep our district clean, safe and green'. Which of the following is a tactical objective that follows from it?",
      options: [
        "Be recognised as the cleanest district in the country",
        "Empty every household bin on its scheduled day",
        "Halve the district's carbon emissions within ten years",
        "Replace a quarter of the refuse lorry fleet with electric lorries this year"
      ],
      answer: 3,
      wrong: { 0: "This is a broad aim close to the mission, with no measure or deadline.", 1: "Emptying bins on the scheduled day is a day-to-day operational target.", 2: "A ten-year, district-wide target is strategic." },
      why: "Replacing part of the fleet within a year is a medium-term step for one service (waste collection) that helps deliver the strategic emissions target, so it is tactical.",
      rev: ["solve", "fact"]
    },

    // f1b: economic and market conditions, regulation, sustainability
    {
      id: "f1b-01", o: "f1b", type: "num", marks: 2, diff: 2,
      stem: "Ostrey Ltd's revenue and a general price index for two years are given below. By what percentage did Ostrey's revenue grow in real terms in 20X2? Give your answer to one decimal place.",
      table: { caption: "Ostrey Ltd", head: ["Year", "Revenue $", "Price index"], rows: [["20X1", "3,600,000", 150], ["20X2", "3,960,000", 162]] },
      answer: { value: 1.9, dp: 1, unit: "%" },
      steps: [
        "Restate 20X2 revenue at 20X1 prices: $3,960,000 x 150 / 162 = $3,666,667.",
        "Real growth = $3,666,667 / $3,600,000 - 1 = 0.0185.",
        "As a percentage to one decimal place: 1.9%."
      ],
      why: "Real growth removes the effect of inflation: restate the later year's revenue at the earlier year's prices by multiplying by old index / new index, then compare. Money growth was 10%, but prices rose 8%.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1b-02", o: "f1b", type: "mc", marks: 2, diff: 2,
      stem: "Pemberton Ltd's administration costs rose from $500,000 last year to $540,000 this year. General inflation over the year was 5%. By how much did administration costs rise in real terms?",
      options: ["3.0%", "8.0%", "2.9%", "13.4%"],
      answer: 2,
      wrong: { 0: "3.0% subtracts inflation from the money rise (8% - 5%), which is only an approximation.", 1: "8.0% is the rise in money terms, with no adjustment for inflation.", 3: "13.4% inflates this year's cost by 5% instead of deflating it." },
      why: "This year's cost at last year's prices = $540,000 / 1.05 = $514,286. Real rise = $514,286 / $500,000 - 1 = 2.9%.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1b-03", o: "f1b", type: "mc", marks: 2, diff: 2,
      stem: "Selby Cycles' sales and the total sales of its market are given below. What was Selby's market share in Year 2, to one decimal place?",
      table: { caption: "Sales $m", head: ["Year", "Selby Cycles", "Whole market"], rows: [["Year 1", 4.2, 28.0], ["Year 2", 4.6, 34.5]] },
      options: ["15.0%", "16.4%", "9.5%", "13.3%"],
      answer: 3,
      wrong: { 0: "15.0% is Selby's market share in Year 1.", 1: "16.4% divides Year 2 sales by the Year 1 market size.", 2: "9.5% is the growth in Selby's own sales, not its share of the market." },
      why: "Market share = own sales / market sales = $4.6m / $34.5m = 13.3%. Selby's sales grew by 9.5%, but the market grew by about 23%, so its share fell from 15.0%.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1b-04", o: "f1b", type: "mc", marks: 2, diff: 2,
      stem: "A regulator limits the yearly rise in a gas supplier's standing charge to inflation minus 3%. The charge is now $40.00 a month and inflation for the coming year is 5%. What is the highest monthly charge allowed for the coming year?",
      options: ["$43.20", "$40.80", "$38.80", "$42.00"],
      answer: 1,
      wrong: { 0: "$43.20 adds the 3% to inflation instead of taking it away.", 2: "$38.80 cuts the charge by 3% and ignores inflation.", 3: "$42.00 allows the full 5% inflation and ignores the 3% deduction." },
      why: "Inflation minus 3% = 5% - 3% = 2%. The allowed charge = $40.00 x 1.02 = $40.80.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1b-05", o: "f1b", type: "num", marks: 2, diff: 2,
      stem: "Halden Packaging measures carbon emissions per $1m of revenue. Last year it emitted 12,000 tonnes on revenue of $40m; this year it emitted 12,600 tonnes on revenue of $48m. By what percentage did emissions per $1m of revenue fall? Give the size of the fall as a percentage to one decimal place.",
      answer: { value: 12.5, dp: 1, unit: "%" },
      steps: [
        "Last year: 12,000 / 40 = 300 tonnes per $1m.",
        "This year: 12,600 / 48 = 262.5 tonnes per $1m.",
        "Change: 262.5 / 300 - 1 = -0.125, a fall of 12.5%."
      ],
      why: "Total emissions rose by 5%, but revenue rose by 20%, so emissions per $1m of revenue fell. Relating emissions to output shows carbon efficiency, which a total alone hides.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1b-06", o: "f1b", type: "mc", marks: 2, diff: 2,
      stem: "During a national recession, sales in Ottilie's region fell by 8%, against a budget that assumed 3% growth. Sales of the three main rivals in the region fell by 15% on average. What is the fairest conclusion about Ottilie's performance?",
      options: [
        "She performed poorly because sales growth was 11 percentage points below budget",
        "Her performance cannot be judged because the recession affected everyone",
        "She performed relatively well: her sales held up better than her rivals'",
        "She performed well because her budget was too easy to meet"
      ],
      answer: 2,
      wrong: { 0: "This judges her against a budget the recession made out of date, blaming her for conditions outside her control.", 1: "Comparison with rivals in the same conditions does allow a judgement.", 3: "She missed the budget, so it was not too easy; the point is that conditions changed." },
      why: "Economic conditions outside a manager's control should be separated from her own performance. Benchmarking against rivals facing the same recession shows she lost much less than they did.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1b-07", o: "f1b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following help an organisation allow for economic conditions when it measures managers' performance?",
      options: [
        "Restating results at constant prices using a price index",
        "Comparing only this year's money figures with last year's",
        "Benchmarking results against competitors in the same market",
        "Keeping the original budget unchanged however conditions change",
        "Judging managers only on profit after interest and tax"
      ],
      answer: [0, 2],
      wrong: { 1: "Money figures include inflation, so the comparison overstates growth in rising prices.", 3: "An out-of-date budget blames managers for changes they could not control.", 4: "Interest and tax are largely outside an operating manager's control, so this measure includes more outside effects, not fewer." },
      why: "Constant prices remove inflation, and comparison with rivals facing the same conditions separates outside effects from the manager's own performance.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1b-08", o: "f1b", type: "match", marks: 2, diff: 2,
      stem: "Match each event affecting Corran Freight to the kind of outside factor it is.",
      rows: [
        "Interest rates rise, raising the cost of its loans",
        "A rival cuts its prices by 15%",
        "A new law limits the hours its drivers may work",
        "Its investors ask it to report its fleet's carbon emissions each year"
      ],
      cols: ["Economic conditions", "Market conditions", "Government regulation", "Sustainability"],
      answer: [0, 1, 2, 3],
      why: "Interest rates are part of the economy. A rival's price cut is a change in the market. A legal limit on hours is regulation. Investors asking for emissions reports is outside pressure on sustainability (ESG).",
      rev: ['solve', 'fact']
    },
    {
      id: "f1b-09", o: "f1b", type: "mc", marks: 2, diff: 1,
      stem: "The triple bottom line, put forward by Elkington, measures an organisation's performance in terms of ________.\nWhich words correctly complete this sentence?",
      options: ["people, planet and profit", "price, product and place", "profit, liquidity and gearing", "planet, profit and prices"],
      answer: 0,
      wrong: { 1: "Price, product and place are elements of the marketing mix.", 2: "Profit, liquidity and gearing are financial ratio groups; two of them are not about sustainability.", 3: "Prices replaces people: the social dimension is missing." },
      why: "The triple bottom line asks organisations to report social (people), environmental (planet) and economic (profit) performance, not profit alone.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1b-10", o: "f1b", type: "mc", marks: 2, diff: 3,
      stem: "Dunmere Water is the only water supplier in its area. A regulator caps its prices and sets targets for leakage and supply interruptions. Why is profit on its own a poor measure of Dunmere's performance?",
      options: [
        "Profit cannot be calculated for a regulated company",
        "Capped prices mean profit mainly shows cost control, not service to customers",
        "Regulated companies are not allowed to make a profit",
        "Profit rises automatically each year with the price cap"
      ],
      answer: 1,
      wrong: { 0: "A regulated company prepares accounts and has a profit like any other.", 2: "Regulated companies may make profits; the cap limits prices, not profit as such.", 3: "The cap limits price rises; profit still depends on costs and volumes." },
      why: "With no competition and prices set by the regulator, profit says little about how well customers are served. Non-financial measures such as leakage and interruptions show whether the regulator's standards are met.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1b-11", o: "f1b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about measuring sustainability true or false?",
      rows: [
        "Most sustainability measures are non-financial",
        "The benefits of sustainability spending usually arrive within the same year",
        "Carbon emissions per unit made is an environmental measure",
        "Staff turnover and injury rates can measure social performance"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Emissions, water, waste, turnover and injuries are counted in non-financial units. The costs of sustainability usually fall now while the benefits arrive over many years, so the second statement is false.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1b-12", o: "f1b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements.\n1. When prices are rising, comparing this year's revenue in money terms with last year's overstates real growth.\n2. Market share shows an organisation's performance relative to its competitors.\nWhich statement(s) are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: share compares own sales with the whole market's.", 1: "Statement 1 is also correct: money growth includes the effect of higher prices.", 3: "Both statements are correct." },
      why: "In inflation, part of any rise in money revenue comes from higher prices, so real growth is lower. Market share relates own sales to total market sales, so it shows performance against rivals.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1b-13", o: "f1b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following performance measures is LEAST affected by general inflation?",
      options: [
        "Revenue in $",
        "Gross profit in $",
        "Average wage cost per employee in $",
        "Number of customer complaints"
      ],
      answer: 3,
      wrong: { 0: "Revenue in $ rises as selling prices rise with inflation.", 1: "Gross profit in $ is affected by inflation in both prices and costs.", 2: "Wage costs in $ rise as pay rises with inflation." },
      why: "Inflation changes money values. A count of complaints is a non-financial measure, so a rise in the general price level does not change it.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1b-14", o: "f1b", type: "mc", marks: 2, diff: 3,
      stem: "Kerrow Ltd sells all its goods abroad at prices set in euros and reports in $. Over the year the $ weakened so that each euro is worth 10% more in $. Kerrow's revenue in $ rose by 9%. What does this show about its sales in euro terms?",
      options: [
        "They rose by about 19%",
        "They rose by 9%",
        "They rose by about 1%",
        "They fell by about 1%"
      ],
      answer: 3,
      wrong: { 0: "This adds the exchange rate effect to the $ rise instead of removing it.", 1: "9% is the rise in $, which includes the effect of the weaker $.", 2: "The exchange rate rise (10%) is larger than the $ revenue rise (9%), so euro sales fell, not rose." },
      why: "Revenue in $ = euro revenue x exchange rate. Euro revenue changed by 1.09 / 1.10 - 1 = -0.9%. The whole $ rise came from the exchange rate, which managers do not control.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1b-15", o: "f1b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following make sustainability performance hard to measure?",
      options: [
        "Many of its benefits are long-term and not financial",
        "It affects only an organisation's costs, not its revenue",
        "There is no single agreed measure covering people and planet",
        "It can be ignored by organisations that are profitable",
        "Its effects can always be shown exactly in $"
      ],
      answer: [0, 2],
      wrong: { 1: "Sustainability can affect revenue too, for example through customers' choices and reputation.", 3: "Profitable organisations still face expectations from investors, customers and regulators.", 4: "If it could always be shown exactly in $, it would be easy to measure; most effects cannot." },
      why: "Benefits such as reputation or lower future risk are long-term and hard to value, and social and environmental performance needs many separate measures with no single agreed total.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1b-16", o: "f1b", type: "mc", marks: 2, diff: 2,
      stem: "Ffion manages a factory for Treloar plc. A new law requires extra safety guarding on every machine, costing $60,000 this year. Head office approved the work and set her budget before the law was announced. How should the cost be treated when judging Ffion's performance?",
      options: [
        "Include it, as she is responsible for all factory costs",
        "Exclude it, or revise her budget, as it arose from a law she could not control",
        "Include it, but halve it to share the blame with head office",
        "Exclude all safety costs from her report in future"
      ],
      answer: 1,
      wrong: { 0: "The cost comes from regulation outside her control, so judging her on it is unfair.", 2: "Halving is arbitrary; the issue is controllability, not sharing blame.", 3: "Safety costs she can influence, such as the running of her own checks, should stay in her report." },
      why: "Regulation can impose costs that managers cannot avoid. Under the controllability principle, the budget should be revised for the new law, or the cost shown separately, so Ffion is judged on what she controls.",
      rev: ["solve", "fact"]
    },
    {
      id: "f1b-17", o: "f1b", type: "mr", marks: 2, diff: 2,
      stem: "Corby Ltd, a manufacturer, is reviewing changes the government has announced for next year. Which TWO of the following will change Corby's operating profit?",
      options: ["A new tax on the energy used by factories","A rise in the payroll tax employers pay on wages","A rise in the rate of corporation tax","A grant for installing solar panels, which Corby does not plan to do"],
      answer: [0,1],
      wrong: {"2":"Corporation tax is charged on profit after operating costs, so operating profit is unchanged.","3":"A grant Corby will not claim changes none of its costs or income."},
      why: "Taxes on inputs Corby uses, such as energy and labour, raise its operating costs; a tax on profit or a subsidy it does not take up leaves operating profit as it was.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1b-18", o: "f1b", type: "mc", marks: 2, diff: 2,
      stem: "The government raises the rate of corporation tax from 20% to 25%. Which of the following measures of Westra Ltd's performance will change as a direct result?",
      options: ["Return on capital employed based on operating profit","Gross profit margin","Operating profit margin","Profit after tax"],
      answer: 3,
      wrong: {"0":"ROCE uses profit before interest and tax, which tax on profit does not reach.","1":"Gross profit is struck before any tax on profit.","2":"Operating profit is before interest and tax."},
      why: "Corporation tax is a tax on profit, charged after operating costs and interest, so only measures after tax are affected.",
      rev: ['solve', 'fact']
    },
    {
      id: "f1b-19", o: "f1b", type: "match", marks: 2, diff: 1,
      stem: "Would each of the following government measures raise the operating costs of a road haulage firm that runs a fleet of diesel lorries?",
      rows: ["A higher duty on diesel fuel","A rise in the national minimum wage for its drivers","A new tax on waste sent to landfill from its depots"],
      cols: ["Yes","No"],
      answer: [0,0,0],
      why: "All three would: each is a tax or rule on something the firm uses or does in running its business (fuel, labour, waste disposal), so its operating costs rise.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-f1-01", area: "f", o: ["f1a", "f1b"],
      scenario: "Hollin Outdoor Ltd makes walking and climbing clothing. Its mission is 'to equip everyone to enjoy the outdoors safely, while protecting the places they explore'. The board has set objectives at several levels and is now reviewing 20X5. The sales director says revenue growth of 10% shows an excellent year. The finance director points out that prices in general rose by 6% and that the market for outdoor clothing grew strongly.",
      table: {
        caption: "Hollin Outdoor Ltd",
        head: ["", "20X4", "20X5"],
        rows: [["Revenue ($000)", "18,000", "19,800"], ["Total market sales ($000)", "120,000", "144,000"], ["General price index", 200, 212]]
      },
      items: [
        {
          id: "mtq-f1-01-1", type: "match", marks: 2, diff: 1,
          stem: "Match each of Hollin's objectives to its level.",
          rows: [
            "Become one of the three largest outdoor clothing brands within five years",
            "Reduce the design department's sample costs by 8% this year",
            "Dispatch every online order within 24 hours of receipt",
            "Raise return on capital employed to 18% by 20X9"
          ],
          cols: ["Strategic", "Tactical", "Operational"],
          answer: [0, 1, 2, 0],
          why: "Long-term targets for the whole company (brand ranking, ROCE) are strategic. A one-year target for a single department is tactical. A target for each day's order handling is operational.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-f1-01-2", type: "num", marks: 2, diff: 2,
          stem: "Using the price index, by what percentage did Hollin's revenue grow in real terms in 20X5? Give your answer to one decimal place.",
          answer: { value: 3.8, dp: 1, unit: "%" },
          steps: [
            "Restate 20X5 revenue at 20X4 prices: $19,800,000 x 200 / 212 = $18,679,245.",
            "Real growth = $18,679,245 / $18,000,000 - 1 = 0.0377.",
            "As a percentage to one decimal place: 3.8%."
          ],
          why: "Multiplying by old index / new index removes the 6% rise in prices. Real growth is 1.10 / 1.06 - 1 = 3.8%, not 10% - 6% = 4%.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-f1-01-3", type: "mc", marks: 2, diff: 2,
          stem: "What was Hollin's market share in 20X5?",
          options: ["15.00%", "13.75%", "16.50%", "12.97%"],
          answer: 1,
          wrong: { 0: "15.00% is the share in 20X4 ($18,000 / $120,000).", 2: "16.50% divides 20X5 revenue by the 20X4 market size.", 3: "12.97% divides real revenue by market sales in money terms, mixing two price bases." },
          why: "Market share = own sales / market sales = $19,800 / $144,000 = 13.75%. Both figures are in 20X5 money terms, so no adjustment for inflation is needed.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-f1-01-4", type: "mr", marks: 2, diff: 3,
          stem: "Which TWO of the following conclusions about Hollin's 20X5 performance are supported by the data?",
          options: [
            "Revenue grew faster than the market, so Hollin gained share",
            "Most of the 10% rise in revenue came from higher prices",
            "Hollin lost ground to its rivals even though its revenue rose",
            "Revenue fell in real terms",
            "The sales director's view is correct because revenue met the market's growth"
          ],
          answer: [1, 2],
          wrong: { 0: "The market grew by 20% and Hollin by 10%, so its share fell.", 3: "Real growth was about 3.8%, so revenue rose in real terms.", 4: "Revenue grew by 10% against market growth of 20%, so it did not match the market." },
          why: "Of the 10% money growth, about 6 points came from inflation, leaving 3.8% real growth. The market grew by 20%, so Hollin's share fell from 15% to 13.75%: it lost ground to rivals.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-f1-01-5", type: "mc", marks: 2, diff: 2,
          stem: "Hollin's mission refers to 'protecting the places they explore'. Which performance measure would best show progress on this part of the mission?",
          options: [
            "Revenue per square metre of shop space",
            "Return on capital employed",
            "Percentage of products made from recycled materials",
            "Number of new stores opened"
          ],
          answer: 2,
          wrong: { 0: "Sales density is a financial measure of store efficiency, not of environmental protection.", 1: "ROCE measures financial return, not the effect on the environment.", 3: "Opening stores measures growth, not care for the outdoors." },
          why: "Measures should reflect every part of the mission. Using recycled materials reduces the environmental harm of Hollin's products, a sustainability (planet) measure tied directly to protecting the places customers explore.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    },
    {
      id: "mtq-f1-02", area: "f", o: ["f1a", "f1b"],
      scenario: "Bryndale Water supplies water to a region where it has no competitors. A regulator limits its yearly price rise to inflation (CPI) minus 1.5% and publishes targets for leakage and supply interruptions. Bryndale's mission is 'to supply clean, reliable water at a fair price while caring for the environment'. Its board also reports carbon emissions to investors. Its price for 20X7 is $2.40 per cubic metre, and CPI for 20X8 is forecast at 3.5%. Data for the last two years are below.",
      table: {
        caption: "Bryndale Water",
        head: ["", "20X6", "20X7"],
        rows: [["Water supplied (million cubic metres)", 600, 690], ["Carbon emissions (tonnes)", "54,000", "55,200"], ["Water lost to leakage", "21%", "18%"]]
      },
      items: [
        {
          id: "mtq-f1-02-1", type: "mc", marks: 2, diff: 2,
          stem: "What is the highest price per cubic metre the regulator allows for 20X8, to the nearest cent?",
          options: ["$2.52", "$2.48", "$2.45", "$2.36"],
          answer: 2,
          wrong: { 0: "$2.52 adds the 1.5% to CPI (3.5% + 1.5% = 5%) instead of deducting it.", 1: "$2.48 allows the full CPI rise and ignores the 1.5% deduction.", 3: "$2.36 cuts the price by 1.5% and ignores CPI." },
          why: "Allowed rise = CPI - 1.5% = 3.5% - 1.5% = 2%. Price = $2.40 x 1.02 = $2.448, which is $2.45 to the nearest cent.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-f1-02-2", type: "num", marks: 2, diff: 2,
          stem: "Bryndale measures carbon emissions per million cubic metres of water supplied. By what percentage did this measure fall from 20X6 to 20X7? Give the size of the fall as a percentage to one decimal place.",
          answer: { value: 11.1, dp: 1, unit: "%" },
          steps: [
            "20X6: 54,000 / 600 = 90 tonnes per million cubic metres.",
            "20X7: 55,200 / 690 = 80 tonnes per million cubic metres.",
            "Change: 80 / 90 - 1 = -0.1111, a fall of 11.1%."
          ],
          why: "Total emissions rose by about 2.2%, but output rose by 15%, so emissions per unit of water fell. Relating emissions to output measures carbon efficiency.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-f1-02-3", type: "match", marks: 2, diff: 2,
          stem: "Match each of Bryndale's measures to the part of the triple bottom line it mainly reports on.",
          rows: [
            "Carbon emissions per million cubic metres",
            "Days lost to injuries among field staff",
            "Operating profit margin",
            "Tonnes of treatment waste sent to landfill"
          ],
          cols: ["People", "Planet", "Profit"],
          answer: [1, 0, 2, 1],
          why: "Emissions and waste sent to landfill report on the planet. Injuries to staff report on people. The operating margin reports on profit.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-f1-02-4", type: "mr", marks: 2, diff: 3,
          stem: "Which TWO statements describe how regulation affects the measurement of Bryndale's performance?",
          options: [
            "The regulator's leakage and interruption targets are key measures of performance",
            "Market share is the best measure of Bryndale's success",
            "With prices capped, profit growth depends mainly on controlling costs",
            "Regulation makes non-financial measures unnecessary",
            "Bryndale can raise profit freely by raising its prices"
          ],
          answer: [0, 2],
          wrong: { 1: "Bryndale has no competitors in its region, so market share tells us nothing.", 3: "The regulator's own targets are non-financial, so regulation makes such measures more important.", 4: "The price cap stops Bryndale raising prices freely." },
          why: "A regulated monopoly is judged against the regulator's service standards, and because its prices are capped, profit rises mainly through efficiency, so cost measures matter.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-f1-02-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Bryndale's objectives true or false?",
          rows: [
            "Its mission can be measured directly without setting objectives",
            "'Cut leakage to 15% of water supplied by 20X9' is a SMART objective",
            "Repairing reported leaks within 48 hours is an operational objective",
            "Bryndale's strategic objectives should be set by its repair teams"
          ],
          cols: ["True", "False"],
          answer: [1, 0, 0, 1],
          why: "A mission is broad and must be turned into objectives before it can be measured. The leakage target names a figure and a date, so it is SMART. Repairing leaks quickly is day-to-day work. Strategic objectives are set by the board, not front-line teams.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
