// ACCA PM part D1: Budgetary systems and types of budget. Original content (see acca/tools/FORMAT.md).
(window.ACCA_PM_DATA = window.ACCA_PM_DATA || {}).d1 = {
  lessons: {
    d1a: {
      cap: "Budgets in the plan",
      tldr: "Budgets turn long-term strategy into a one-year plan in money, built from internal records and outside information.",
      icon: "layers",
      points: [
        { h: "The performance hierarchy", t: "Plans run from the **mission**, through **strategic** plans (long term, whole organisation, top management) and **tactical** plans (medium term, middle managers), down to **operational** plans (day to day, front-line staff)." },
        { h: "Where budgets sit", t: "A budget is mostly a **tactical** plan: it puts the next year of the strategy into figures, and its detail sets **operational** targets such as units per shift or cost per order." },
        { h: "Why it matters", t: "If budgets are not drawn from the strategy, managers can hit every budget and still move the organisation the wrong way. Each level's targets should **support the level above**." },
        { h: "What budgets do", t: "Plan, **co-ordinate** departments, **communicate** the plan, **authorise** spending, **motivate** staff, provide a yardstick for **control** and a basis for **evaluating** managers. Some aims pull against others." },
        { h: "Internal information", t: "Past sales and cost records, production and capacity data, staffing and pay records, the order book, and the knowledge of managers who run each activity." },
        { h: "External information", t: "Market research, economic forecasts (inflation, exchange and interest rates), competitors' actions, suppliers' price lists, government statistics and industry reports. Often less reliable and harder to check." },
        { h: "Judge the source", t: "Information for a budget must be **accurate enough**, **timely**, **relevant** and worth its cost. Past data needs adjusting for changes; outside forecasts need checking against several sources." }
      ],
      visual: {
        kind: "flow", title: "The performance hierarchy",
        steps: [
          { h: "Mission", t: "Why the organisation exists" },
          { h: "Strategic plans", t: "Long-term aims for the whole organisation" },
          { h: "Tactical plans", t: "Budgets: next year's plan in money" },
          { h: "Operational plans", t: "Daily targets for teams and processes" }
        ]
      },
      terms: [
        { t: "Performance hierarchy", d: "The levels of planning, from mission and strategy down to tactical and operational targets, each supporting the one above." },
        { t: "Strategic planning", d: "Setting long-term objectives for the whole organisation and how to reach them." },
        { t: "Tactical planning", d: "Planning how to use resources over the medium term to carry out the strategy; budgets are its main tool." },
        { t: "Operational planning", d: "Short-term planning of day-to-day tasks and targets." },
        { t: "Budget", d: "A quantified plan, usually for one year, of the resources an organisation expects to use and the results it expects." }
      ],
      example: {
        scenario: "Harrowvale Co's strategy is to become the lowest-cost supplier of office furniture within five years. Its production manager has budgeted a 10% rise in overtime to cut delivery times.",
        steps: [
          "Strategic level: the aim is lower cost over five years.",
          "Tactical level: next year's budget should show cost per unit falling.",
          "Operational level: overtime at premium rates raises cost per unit.",
          "So the production budget pulls against the strategy, even if it improves delivery.",
          "The budget should be revised, for example to target cost per unit and plan capacity without premium overtime."
        ],
        answer: "Harrowvale's production budget does not support the strategy above it, so it should be changed before it is approved."
      },
      traps: [
        { wrong: "Budgets are strategic plans.", right: "Budgets are mostly tactical: one-year plans in money that carry out the strategy." },
        { wrong: "Operational targets can be set apart from the budget.", right: "They should come from the budget, which in turn comes from the strategy." },
        { wrong: "Past figures are enough to budget from.", right: "Past data needs adjusting for known changes and checking against outside information." },
        { wrong: "External information is always more reliable.", right: "It is often less reliable and harder to check than the organisation's own records." }
      ],
      check: {
        q: "At which level of the performance hierarchy does the annual budget mainly sit?",
        options: ["Mission", "Tactical", "Operational"],
        answer: 1,
        why: "The budget turns the strategy into a one-year plan in money, which is tactical planning; its detail then sets operational targets."
      }
    },
    d1b: {
      cap: "Choosing a system",
      tldr: "Match the budgeting system to the organisation: its costs, its environment, its managers and how much control the top wants.",
      icon: "target",
      points: [
        { h: "Top-down or bottom-up", t: "**Top-down** (imposed): senior managers set the budget. **Bottom-up** (participative): budget holders draft it and it is negotiated upwards. Most firms mix the two." },
        { h: "Incremental", t: "Last period's budget or actual, plus adjustments for inflation and known changes. Quick and cheap; suits **stable** activities with costs that are well understood, such as rent or production wages." },
        { h: "Zero-based", t: "Every activity starts from **nil** and must justify its cost. Activities are described in **decision packages**, ranked, and funded in order. Suits **discretionary** costs: marketing, training, support functions and the public sector." },
        { h: "Rolling", t: "A budget kept a fixed length ahead (say 12 months): when a period ends, another is added and the rest updated. Suits **fast-changing**, uncertain environments where an annual plan soon goes stale." },
        { h: "Activity-based", t: "Budgets the **activities** that cause overheads, at activity level x cost per driver. Suits firms with large, varied overheads and many products, where volume-based budgets mislead." },
        { h: "Feed-forward control", t: "Compare the **forecast** outcome with the target **before** the period ends, and act now to close the gap. Feedback control compares actual with budget afterwards." },
        { h: "How to choose", t: "Ask: how stable is the environment? Are costs committed or discretionary? Are overheads large and activity-driven? Do managers know more than the top? How much time and skill is there?" }
      ],
      visual: {
        kind: "compare", title: "Which system fits",
        cols: ["Best when", "Main drawback"],
        rows: [
          { h: "Incremental", cells: ["Stable activities, well-known costs", "Carries past waste forward"] },
          { h: "Zero-based", cells: ["Discretionary costs, waste suspected", "Slow, costly, needs skills"] },
          { h: "Rolling", cells: ["Fast change, uncertain markets", "Repeated work every period"] },
          { h: "Activity-based", cells: ["Large overheads, many activities", "Needs activity data and systems"] },
          { h: "Top-down", cells: ["Crisis, small firm, inexperienced managers", "Little ownership, less local knowledge"] },
          { h: "Bottom-up", cells: ["Expert managers, decentralised firm", "Slack, time, may miss strategy"] }
        ]
      },
      terms: [
        { t: "Incremental budgeting", d: "Building a budget from the previous period's figures, adjusted for expected changes." },
        { t: "Zero-based budgeting", d: "Building a budget from nil, so that every activity must be justified and ranked before it is funded." },
        { t: "Decision package", d: "In zero-based budgeting, a description of an activity, its cost and benefits and the alternatives, used to rank it against others." },
        { t: "Rolling budget", d: "A budget kept up to date by adding a new period as each one ends, so it always covers the same length of time ahead." },
        { t: "Activity-based budgeting", d: "Budgeting overheads by the activities that cause them, using the expected level of each cost driver." },
        { t: "Feed-forward control", d: "Comparing forecast results with the plan in advance and acting to prevent a shortfall before it happens." }
      ],
      example: {
        scenario: "Tolhurst Co has three areas to budget: a stable assembly plant, a marketing team whose spend has grown for years with little review, and a new online service in a fast-moving market.",
        steps: [
          "Assembly plant: costs are stable and well understood, so incremental budgeting is quick and adequate.",
          "Marketing: spend is discretionary and has not been questioned, so zero-based budgeting will test each activity.",
          "Online service: the market changes quickly, so a quarterly rolling budget keeps plans current.",
          "Across all three, forecasts can be compared with targets each quarter (feed-forward) to act early."
        ],
        answer: "Tolhurst should use different systems for different areas: incremental for assembly, zero-based for marketing and rolling for the online service."
      },
      traps: [
        { wrong: "One budgeting system must be used across the whole organisation.", right: "Different systems suit different areas; many firms use several." },
        { wrong: "Zero-based budgeting suits committed production costs best.", right: "It adds most value for discretionary costs, where spend can be varied or cut." },
        { wrong: "Feed-forward control compares actual results with budget.", right: "That is feedback; feed-forward compares forecast results with the target before the event." },
        { wrong: "Rolling budgets mean the annual target is dropped.", right: "They keep a plan a fixed length ahead; many firms still keep an annual target alongside." }
      ],
      check: {
        q: "Which budgeting system makes every activity justify its cost from nil?",
        options: ["Incremental budgeting", "Zero-based budgeting", "Rolling budgeting"],
        answer: 1,
        why: "Zero-based budgeting starts each activity at nil; incremental builds on last period and rolling budgets add periods as time passes."
      }
    },
    d1c: {
      cap: "Types of budget",
      tldr: "Each type of budget has uses and problems: fixed or flexible, master or functional, and the systems used to build them.",
      icon: "book",
      points: [
        { h: "Fixed and flexible", t: "A **fixed** budget is set for one level of activity and not changed. A **flexible** budget recognises cost behaviour, so it can be **flexed** to the actual activity for fair comparison." },
        { h: "Master and functional", t: "**Functional** budgets cover one function (sales, production, labour). The **master** budget sums them up: budgeted statement of profit or loss, statement of financial position and cash budget." },
        { h: "Incremental: uses and problems", t: "Quick, cheap and easy to understand. But it **carries forward** past waste and slack, encourages **spend it or lose it**, and does not question whether an activity is needed." },
        { h: "Zero-based: uses and problems", t: "Removes waste, questions every activity and focuses on value. But it is **slow and costly**, needs skills, can threaten staff, and short-term ranking may cut long-term spending such as training." },
        { h: "Rolling: uses and problems", t: "Keeps plans **realistic** and always a year ahead, so managers think forward. But it repeats the work each period, needs good systems, and moving targets can **demotivate** or blur accountability." },
        { h: "Activity-based: uses and problems", t: "Links overheads to their **drivers** and helps control activities. But implementing it **costs** staff time and new data systems, so it must pass **cost-benefit**; drivers are hard to identify and some costs have none." },
        { h: "Top-down and bottom-up", t: "**Top-down** is quick and keeps to strategy but can demotivate and miss local knowledge. **Bottom-up** builds ownership and uses that knowledge but takes time and invites **budgetary slack**." }
      ],
      visual: {
        kind: "compare", title: "Fixed or flexible",
        cols: ["Fixed budget", "Flexible budget"],
        rows: [
          { h: "Activity level", cells: ["One level, set in advance", "Any level, from cost behaviour"] },
          { h: "Main use", cells: ["Planning and authorising spend", "Control: comparing like with like"] },
          { h: "Variances", cells: ["Mix volume and efficiency effects", "Show spending and efficiency fairly"] },
          { h: "Best for", cells: ["Fixed or discretionary costs", "Costs that vary with output"] }
        ]
      },
      terms: [
        { t: "Fixed budget", d: "A budget set for one level of activity, which does not change when actual activity differs." },
        { t: "Flexible budget", d: "A budget designed to change with the level of activity, because it recognises which costs are fixed and which vary." },
        { t: "Flexed budget", d: "A flexible budget recalculated for the actual level of activity, for comparison with actual results." },
        { t: "Master budget", d: "The summary budget: budgeted statement of profit or loss, statement of financial position and cash budget." },
        { t: "Functional budget", d: "A budget for one function of the business, such as sales, production or administration." },
        { t: "Budgetary slack", d: "The amount by which a manager deliberately overstates costs or understates revenue in a budget to make it easier to achieve." }
      ],
      example: {
        scenario: "Pendravel Co set a fixed budget for 10,000 units with variable costs of $60,000 and fixed costs of $40,000. It made 12,000 units at an actual cost of $108,000.",
        steps: [
          "Against the fixed budget, cost is $108,000 - $100,000 = $8,000 over: it looks adverse.",
          "Flexed budget for 12,000 units: variable $6 x 12,000 = $72,000, fixed $40,000, total $112,000.",
          "Against the flexed budget, cost is $112,000 - $108,000 = $4,000 under: favourable.",
          "The fixed budget compared costs for different volumes, which is unfair to the manager."
        ],
        answer: "Flexed to 12,000 units, Pendravel's costs were $4,000 below budget: the fixed budget made good cost control look poor."
      },
      traps: [
        { wrong: "A flexible budget is one that managers may change at will.", right: "It is flexed to actual activity using cost behaviour, not renegotiated." },
        { wrong: "Zero-based budgeting has no costs of its own.", right: "It takes much management time and skill, which is why it is often used every few years or for chosen areas." },
        { wrong: "Rolling budgets make targets more reliable for appraisal.", right: "Targets keep moving, which can blur accountability if appraisal is not designed for it." },
        { wrong: "The master budget is drawn up first.", right: "It sums up the functional budgets, so it comes last." },
        { wrong: "Writing 'ABB is costly' explains a problem.", right: "Explain it in context: implementing ABB takes staff time and new systems to record drivers, so its benefit must exceed that cost." }
      ],
      check: {
        q: "Which budget is most useful for judging cost control when actual output differs from the plan?",
        options: ["A fixed budget", "A flexed budget", "An incremental budget"],
        answer: 1,
        why: "A flexed budget shows what costs should have been at the actual output, so it compares like with like."
      }
    },
    d1d: {
      cap: "Preparing budgets",
      tldr: "Flex costs by behaviour, adjust last year for known changes, roll a period forward, or budget activities at cost per driver.",
      icon: "coins",
      points: [
        { h: "Flexing", t: "Variable costs: **cost per unit x actual units**. Fixed costs: **unchanged**. Semi-variable: split with the high-low method, then fixed part + variable rate x actual units. Revenue: price x actual units." },
        { h: "Stepped costs", t: "A stepped fixed cost rises only when activity passes a step. Work out **how many steps** the actual activity needs (round up) and budget that many." },
        { h: "Incremental", t: "Start from this period's figure, **remove one-off items**, adjust the variable part for the change in volume, then apply **inflation**, then add known new costs. Apply each change to the right base." },
        { h: "Rolling", t: "When a period ends, **drop it** and add the same length at the far end. Base the new period on the latest actuals, adjusted for growth and price changes, and review the periods in between." },
        { h: "Activity-based", t: "List the activities, find each one's **cost driver**, forecast the driver volume, then budget **driver volume x cost per driver** plus any fixed cost of the activity." },
        { h: "Percentages", t: "Changes combine by multiplying: 10% more volume and 4% inflation means x 1.10 x 1.04 = x 1.144, not x 1.14. Fixed costs take the inflation but not the volume change." },
        { h: "Check your base", t: "Read the question for the base: last year's **budget** or **actual**, which items recur, which costs vary with units and which with another driver." },
        { h: "Production budget", t: "Production = **sales + closing inventory - opening inventory** of finished goods. If a share of output is rejected, divide the good units needed by the good share. Material purchases follow the same pattern." }
      ],
      visual: {
        kind: "flow", title: "Flexing a budget",
        steps: [
          { h: "Find actual activity", t: "Units made or sold, hours, or another driver" },
          { h: "Sort costs by behaviour", t: "Variable, fixed, semi-variable, stepped" },
          { h: "Split semi-variables", t: "High-low: variable rate and fixed part" },
          { h: "Recalculate", t: "Variable x actual activity; fixed unchanged; steps rounded up" },
          { h: "Compare with actual", t: "Differences show spending and efficiency" }
        ]
      },
      terms: [
        { t: "Semi-variable cost", d: "A cost with a fixed part and a part that varies with activity." },
        { t: "Stepped fixed cost", d: "A cost that stays fixed over a range of activity and then rises by a step." },
        { t: "Cost driver", d: "The activity that causes a cost to be incurred, such as the number of set-ups or orders." },
        { t: "Cost pool", d: "A group of overhead costs caused by the same activity." },
        { t: "One-off item", d: "A cost or income that arose in the past period but will not happen again." }
      ],
      example: {
        scenario: "Brockvane Co budgeted for 10,000 units: materials $50,000 and labour $40,000 (both variable), fixed overhead $30,000, and power $12,000 (power would be $10,000 at 6,000 units). It made 8,500 units.",
        steps: [
          "Power: variable rate = ($12,000 - $10,000) ÷ (10,000 - 6,000) = $0.50 a unit; fixed = $12,000 - $5,000 = $7,000.",
          "Materials flexed: $5 x 8,500 = $42,500.",
          "Labour flexed: $4 x 8,500 = $34,000.",
          "Power flexed: $7,000 + $0.50 x 8,500 = $11,250.",
          "Fixed overhead stays $30,000.",
          "Flexed total cost = $42,500 + $34,000 + $11,250 + $30,000 = $117,750."
        ],
        answer: "At 8,500 units, Brockvane's costs should have been $117,750; actual costs are compared with this, not with the original budget."
      },
      traps: [
        { wrong: "Flex a semi-variable cost in proportion to units.", right: "Only its variable part changes; split it first." },
        { wrong: "Fixed costs are flexed down when output falls.", right: "Fixed costs stay at the budgeted amount whatever the activity." },
        { wrong: "Apply inflation and volume growth by adding the percentages.", right: "Multiply them: x 1.10 x 1.04, not x 1.14." },
        { wrong: "An incremental budget starts from last year's figure as it stands.", right: "Remove one-off items first, then adjust for volume and prices." },
        { wrong: "Production equals budgeted sales.", right: "Add the closing inventory wanted and deduct the opening inventory held." }
      ],
      check: {
        q: "A fixed cost of $20,000 was budgeted for 5,000 units. Actual output is 6,000 units. What is the flexed budget for this cost?",
        options: ["$16,667", "$20,000", "$24,000"],
        answer: 1,
        why: "A fixed cost does not change with activity, so the flexed budget is the original $20,000."
      }
    },
    d1e: {
      cap: "Beyond budgeting",
      tldr: "Beyond budgeting drops the fixed annual budget for relative targets, rolling forecasts, resources on demand and devolved decisions.",
      icon: "growth",
      points: [
        { h: "The idea", t: "Promoted by **Hope and Fraser** and the Beyond Budgeting Round Table: the fixed annual budget is too slow and too easy to game, so replace it with more **adaptive** ways to plan and control." },
        { h: "Leadership principles", t: "**Devolve** decisions to front-line teams, govern through shared **values** and clear boundaries, give teams freedom and hold them **accountable** for results, and build trust rather than control." },
        { h: "Process principles", t: "Set **relative** targets (against competitors, peers or last year), reward after the event on **relative** performance, use **rolling forecasts**, give resources **on demand** and co-ordinate across the firm dynamically." },
        { h: "What it gains", t: "Quicker response to change, less **gaming** and slack (no fixed number to negotiate), less time on the budget round, more empowered and motivated staff, and plans that stay relevant." },
        { h: "What it faces", t: "A big **culture change**; needs trust, strong values and good information systems; managers may fear losing control; and it fits poorly where costs are mostly fixed or rules require approved budgets." },
        { h: "Where it fits", t: "Best in **decentralised** firms in fast-changing markets with capable front-line managers. Harder in the **public sector**, which must set and keep to spending limits." }
      ],
      visual: {
        kind: "compare", title: "Annual budget against beyond budgeting",
        cols: ["Traditional budgeting", "Beyond budgeting"],
        rows: [
          { h: "Targets", cells: ["Fixed figures agreed a year ahead", "Relative: peers, competitors, benchmarks"] },
          { h: "Rewards", cells: ["Meeting the fixed budget", "Relative performance, judged afterwards"] },
          { h: "Planning", cells: ["Annual, top-down cycle", "Continuous, inclusive rolling forecasts"] },
          { h: "Resources", cells: ["Allocated in advance", "Made available as needed"] },
          { h: "Control", cells: ["Variances against budget", "KPIs, trends and forecasts"] },
          { h: "Decisions", cells: ["Centralised", "Devolved to front-line teams"] }
        ]
      },
      terms: [
        { t: "Beyond budgeting", d: "A management model that replaces the fixed annual budget with relative targets, rolling forecasts and devolved decision-making." },
        { t: "Relative target", d: "A target set against others' results, such as competitors or other branches, rather than a fixed figure." },
        { t: "Rolling forecast", d: "A forecast updated regularly to look a fixed period ahead, used for planning rather than as a target." },
        { t: "Resources on demand", d: "Making resources available when a good case arises, rather than fixing allocations a year in advance." },
        { t: "Gaming", d: "Managers acting to look good against a target, for example by padding the budget, rather than to improve results." }
      ],
      example: {
        scenario: "Kilvarra Bank's branch managers negotiate their sales targets each autumn. Targets are reached easily in good years and missed badly when interest rates move. The bank is considering beyond budgeting.",
        steps: [
          "Fixed targets are being gamed and go out of date when rates move.",
          "Relative targets: rank branches on market share and customer growth against each other and local rivals.",
          "Rolling quarterly forecasts replace the annual budget for planning.",
          "Bonuses are set after the year on each branch's position in the league table.",
          "The bank needs reliable branch data, strong values and trust in its managers."
        ],
        answer: "Beyond budgeting would remove the yearly negotiation and judge branches on how they did relative to others in the same conditions."
      },
      traps: [
        { wrong: "Beyond budgeting means no planning or control.", right: "Planning moves to rolling forecasts and control to KPIs and relative targets." },
        { wrong: "Relative targets are fixed in advance.", right: "They are set against others' results, so performance is judged after the event." },
        { wrong: "It suits every organisation equally.", right: "It needs a decentralised culture and fits poorly where spending limits must be fixed." },
        { wrong: "Rolling forecasts in beyond budgeting are targets.", right: "They are for planning and are kept apart from targets and rewards." }
      ],
      check: {
        q: "Which of these is a feature of beyond budgeting?",
        options: ["Fixed annual targets agreed in advance", "Targets set relative to competitors or peers", "Spending authorised only by the annual budget"],
        answer: 1,
        why: "Beyond budgeting uses relative targets judged after the event, in place of fixed numbers set a year ahead."
      }
    },
    d1f: {
      cap: "Setting targets",
      tldr: "Targets should be hard but reachable; letting staff help set them builds commitment but takes time and invites slack.",
      icon: "people",
      points: [
        { h: "Too easy", t: "An easy target asks for little effort, builds **slack** into the plan, and managers may stop trying once they reach it." },
        { h: "Too hard", t: "A target seen as out of reach **demotivates**: managers give up, or hit it by cutting corners or manipulating results." },
        { h: "Hard but reachable", t: "Performance tends to be best with a target **somewhat above** what is expected but seen as **attainable**, and accepted by the manager. Beyond that point effort falls away." },
        { h: "Two budgets", t: "An **expectations budget** (what will most likely happen) is used for planning and cash; an **aspirations budget** (the stretch target) is used to motivate. One figure cannot serve both well." },
        { h: "Gains of participation", t: "Managers **own** the targets and are more committed; budgets use their **local knowledge**; communication improves; targets are more **realistic**; and morale rises." },
        { h: "Problems of participation", t: "It takes **time**; managers may build in **slack**; their targets may not fit the **strategy**; some lack the skills; and **pseudo-participation** (asked but ignored) does more harm than none." },
        { h: "When it works", t: "Participation suits **decentralised** firms, uncertain conditions where local knowledge matters, and capable managers. Imposed budgets suit crises, small firms and new or inexperienced managers." }
      ],
      visual: {
        kind: "scale", title: "How hard to set a target",
        left: { h: "Too easy", t: "Little effort, slack, coasting" },
        right: { h: "Too hard", t: "Demotivation, giving up, manipulation" },
        marks: [
          { at: 20, h: "Expectations budget" },
          { at: 55, h: "Stretch but attainable: best" },
          { at: 85, h: "Seen as impossible" }
        ]
      },
      terms: [
        { t: "Participative budgeting", d: "Budgeting in which the managers who must meet the budget help to set it." },
        { t: "Imposed budget", d: "A budget set by senior management and given to budget holders without their involvement." },
        { t: "Aspirations budget", d: "A demanding budget used to motivate, set above the level that is expected." },
        { t: "Expectations budget", d: "A budget of the most likely results, used for planning and co-ordination." },
        { t: "Pseudo-participation", d: "Appearing to involve staff in setting budgets while ignoring what they say." },
        { t: "Goal congruence", d: "When managers' own goals lead them to act in the best interests of the organisation." }
      ],
      example: {
        scenario: "Wenlow Co's sales director wants to set each region a target 25% above last year to motivate staff. The regional managers expect growth of about 5% in a flat market.",
        steps: [
          "A 25% target in a flat market will be seen as impossible: effort is likely to fall, not rise.",
          "Using 25% for production and cash planning would also overstate output and receipts.",
          "Set an expectations budget at about 5% for planning.",
          "Agree with each manager a stretch target, perhaps 8-10%, that is hard but reachable.",
          "Involve the managers in setting it, checking their figures to limit slack."
        ],
        answer: "Wenlow should plan on about 5% and motivate with an agreed, attainable stretch target rather than an imposed 25%."
      },
      traps: [
        { wrong: "The harder the target, the better the performance.", right: "Beyond the point where it seems attainable, performance falls." },
        { wrong: "Participation always improves budgets.", right: "It can bring in slack and take time; it must be real and checked." },
        { wrong: "Use the stretch target for cash planning.", right: "Plan on expected results; use the stretch target to motivate." },
        { wrong: "Asking for views is participation even if they are ignored.", right: "That is pseudo-participation and tends to demotivate." }
      ],
      check: {
        q: "Which target is most likely to get the best performance from a manager?",
        options: ["One the manager will meet with no extra effort", "One somewhat above expected that the manager accepts as attainable", "One far above anything achieved before"],
        answer: 1,
        why: "A stretching but attainable, accepted target motivates most; easy targets ask little and impossible ones demotivate."
      }
    },
    d1g: {
      cap: "Change and uncertainty",
      tldr: "Changing a budgeting system meets cost, skills and resistance; uncertainty is met with flexible, rolling and scenario-based plans.",
      icon: "cycle",
      points: [
        { h: "Why change is hard", t: "A new system costs **time and money**, needs new **skills** and often new **IT**, and breaks **comparability** with past budgets. During the change, two systems may have to run side by side." },
        { h: "People resist", t: "Managers used to the old system may fear losing **budget, status or jobs** (zero-based budgeting can feel like a threat). Without **top management support** and clear reasons, the new system is undermined." },
        { h: "Making change work", t: "Explain why, involve budget holders, **train** them, pilot in one area first, change the reward system to match, and allow time for the new approach to settle." },
        { h: "Uncertainty hurts budgets", t: "A budget fixed a year ahead goes out of date when demand, prices or costs move. Targets then become unfair or meaningless, and variances explain little." },
        { h: "Ways to cope", t: "**Flexible** budgets for volume; **rolling** budgets and forecasts; **scenario planning** and sensitivity analysis; **planning and operational variances** to separate forecast errors from performance; **feed-forward** control." },
        { h: "Further steps", t: "Shorter budget periods, contingency allowances, probabilities on key estimates, more **non-financial** and relative measures, or the **beyond budgeting** model." }
      ],
      visual: {
        kind: "compare", title: "Coping with uncertainty",
        cols: ["What it does", "Cost or limit"],
        rows: [
          { h: "Flexible budget", cells: ["Adjusts for actual volume", "Only volume, not prices"] },
          { h: "Rolling budget", cells: ["Keeps plans current", "Repeated work each period"] },
          { h: "Scenario planning", cells: ["Prepares for several futures", "No probabilities, few cases"] },
          { h: "Planning variances", cells: ["Separate forecast error from control", "Open to manipulation"] },
          { h: "Feed-forward control", cells: ["Acts before a shortfall", "Needs good forecasts"] }
        ]
      },
      terms: [
        { t: "Uncertainty", d: "Not knowing what will happen, so that a plan may turn out wrong." },
        { t: "Scenario planning", d: "Preparing plans for several possible futures, each changing a set of assumptions together." },
        { t: "Planning variance", d: "The part of a variance caused by an original budget that turned out to be unrealistic." },
        { t: "Resistance to change", d: "Opposition from people affected by a change, often from fear of losing status, security or familiar ways of working." }
      ],
      example: {
        scenario: "Ormavel Co sells holiday packages. Fuel prices and exchange rates now swing widely, and its fixed annual budget was wrong within two months last year. It plans to move from incremental budgeting to a quarterly rolling budget.",
        steps: [
          "Uncertainty: fuel and currency swings make a fixed annual budget unrealistic.",
          "Rolling budgets keep plans current, with scenarios for fuel and currency added each quarter.",
          "Change costs: training, more frequent budget work and possibly new software.",
          "Resistance: managers who liked a fixed target may worry about moving targets; involve them and change appraisal.",
          "Pilot in one division first, then extend."
        ],
        answer: "A rolling budget fits Ormavel's uncertain conditions, but the move needs training, systems and support from the top to succeed."
      },
      traps: [
        { wrong: "A better system can be switched on overnight.", right: "Change needs training, systems, time and support, and often a pilot." },
        { wrong: "In uncertain conditions, budgeting is pointless.", right: "Planning matters more; it just needs flexible, rolling or scenario-based methods." },
        { wrong: "Flexing a budget deals with all uncertainty.", right: "It adjusts for volume only; price and other changes need other methods." },
        { wrong: "Resistance comes only from junior staff.", right: "Managers who control budgets often resist most, as they have most to lose." }
      ],
      check: {
        q: "Which method keeps a budget up to date by adding a new period as each one ends?",
        options: ["Incremental budgeting", "Rolling budgeting", "Fixed budgeting"],
        answer: 1,
        why: "A rolling budget drops each period as it ends and adds a new one, so it always looks the same length ahead."
      }
    },
    d1h: {
      cap: "Ethics in budgeting",
      tldr: "Budgets raise ethical questions, such as slack, pressure and manipulation, and must weigh sustainability, not just this year's profit.",
      icon: "leaf",
      points: [
        { h: "Budgetary slack", t: "Padding costs or cutting revenue forecasts to make targets easy **misleads** the organisation and misuses resources. It is a question of **integrity**, not just technique." },
        { h: "Pressure to hit targets", t: "Tight targets tied to bonuses tempt managers to **manipulate** results: delaying costs, bringing sales forward, or cutting maintenance, safety or quality to look good this year." },
        { h: "Spend it or lose it", t: "Spending money at the year end only to protect next year's budget **wastes** resources and is hard to justify to owners or taxpayers." },
        { h: "The accountant's duty", t: "ACCA's fundamental principles apply: **integrity**, **objectivity**, **professional competence and due care**, **confidentiality** and **professional behaviour**. Forecasts must be honest, even when unwelcome." },
        { h: "Sustainability in the budget", t: "Budget the **environmental and social** costs: energy, emissions, waste, compliance and community effects. Leaving them out understates costs and pushes problems into the future." },
        { h: "Short-term cuts", t: "Cutting training, research, maintenance or environmental spending to meet this year's budget harms **long-term** sustainability and stakeholders." },
        { h: "Better targets", t: "Add **non-financial** targets (emissions, safety, staff turnover), use longer horizons, reward balanced results, and involve stakeholders in what the budget should protect." }
      ],
      visual: {
        kind: "compare", title: "Ethical risks in budgeting",
        cols: ["What happens", "Better practice"],
        rows: [
          { h: "Slack", cells: ["Costs padded, sales understated", "Challenge estimates, use benchmarks"] },
          { h: "Manipulation", cells: ["Costs delayed, sales brought forward", "Balanced targets, review of cut-off"] },
          { h: "Spend it or lose it", cells: ["Year-end spending to protect budget", "Zero-based reviews, carry-forward rules"] },
          { h: "Short-termism", cells: ["Training and maintenance cut", "Long-term and non-financial targets"] },
          { h: "Hidden costs", cells: ["Environmental costs left out", "Budget emissions, waste and compliance"] }
        ]
      },
      terms: [
        { t: "Integrity", d: "Being straightforward and honest in all professional and business relationships." },
        { t: "Objectivity", d: "Not letting bias, conflict of interest or the influence of others override professional judgement." },
        { t: "Sustainability", d: "Meeting present needs without harming the ability of future generations to meet theirs." },
        { t: "Short-termism", d: "Favouring results in the current period at the expense of the organisation's longer-term interests." },
        { t: "Spend it or lose it", d: "Spending the rest of a budget before the year end, for fear that unspent amounts will be cut from the next budget." }
      ],
      example: {
        scenario: "At Hollinbridge Co, the factory manager's bonus depends on staying within the cost budget. In November, he plans to postpone a scheduled safety inspection of $18,000 and the replacement of a leaking filter that releases dust into a nearby river.",
        steps: [
          "Postponing the inspection meets the budget but raises safety risk to staff.",
          "Delaying the filter harms the local environment and risks fines and reputation damage.",
          "Both shift costs into the future, so the saving is not real.",
          "The management accountant should raise the issue: integrity and professional behaviour require it.",
          "The bonus scheme should include safety and environmental targets, not cost alone."
        ],
        answer: "The planned cuts are unethical and unsustainable; the accountant should challenge them and the targets should be widened."
      },
      traps: [
        { wrong: "Budgetary slack is a harmless safety margin.", right: "It misstates the plan, ties up resources and is an integrity issue." },
        { wrong: "Meeting the budget by any means shows good control.", right: "Cutting safety or maintenance only shifts costs and risks to the future." },
        { wrong: "Environmental costs belong outside the budget.", right: "They are real costs and should be planned and controlled like any other." },
        { wrong: "Ethics is only the board's concern.", right: "Management accountants preparing budgets are bound by ACCA's fundamental principles." }
      ],
      check: {
        q: "A manager overstates expected costs so that her budget is easy to meet. What is this called?",
        options: ["Budgetary slack", "Feed-forward control", "A planning variance"],
        answer: 0,
        why: "Deliberately padding costs or understating revenue to make a target easy is budgetary slack."
      }
    }
  },
  questions: [
    // d1a: budgets in the performance hierarchy, and their information
    {
      id: "d1a-01", o: "d1a", type: "mc", marks: 2, diff: 1,
      stem: "Palworth Co's annual budget turns the next year of its five-year strategy into a plan in money for each department. In the performance hierarchy, which level of planning is this?",
      options: ["Strategic planning", "Mission setting", "Operational planning", "Tactical planning"],
      answer: 3,
      wrong: { 0: "Strategic plans set long-term aims for the whole organisation; the budget carries out the next year of them.", 1: "The mission states purpose; it contains no figures for a year.", 2: "Operational plans are day-to-day targets for front-line staff, which the budget's detail feeds into; a year's departmental plan in money is above that level." },
      why: "The budget translates the strategy into a quantified plan for the coming year, which is tactical planning. Its detail is then used to set operational targets.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1a-02", o: "d1a", type: "match", marks: 2, diff: 1,
      stem: "Match each plan at Garvelle Foods Co to its level in the performance hierarchy.",
      rows: [
        "Become the leading supplier of chilled meals in the region within six years",
        "Next year's production cost budget for the chilled-meals factory",
        "The packing line's target of 1,200 trays per shift this week"
      ],
      cols: ["Strategic", "Tactical", "Operational"],
      answer: [0, 1, 2],
      why: "A long-term aim for the whole business is strategic; a one-year budget for a department is tactical; a weekly target for one line is operational.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1a-03", o: "d1a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are external sources of information for preparing a sales budget?",
      options: [
        "The company's sales records for the last three years",
        "A trade association's forecast of market growth",
        "The order book held by the sales department",
        "Published forecasts of inflation and interest rates",
        "The views of the company's regional sales managers"
      ],
      answer: [1, 3],
      wrong: { 0: "The company's own records are an internal source.", 2: "The order book is kept inside the organisation, so it is internal.", 4: "The organisation's own managers are an internal source of knowledge." },
      why: "External information comes from outside the organisation, such as industry forecasts and economic data. Records, order books and managers' views are internal.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1a-04", o: "d1a", type: "mc", marks: 2, diff: 2,
      stem: "Thrandell Co's strategy is to grow by offering the fastest delivery in its market. Its distribution manager has budgeted to cut costs by replacing next-day delivery with a three-day service. What does this show?",
      options: [
        "The budget does not support the strategy above it",
        "The budget is a good operational plan for distribution",
        "The strategy should be changed to fit the budget",
        "The budget is too detailed for the tactical level"
      ],
      answer: 0,
      wrong: { 1: "An operational plan should support the budget and strategy; this one works against the strategy.", 2: "Budgets should be set to carry out the strategy, not the other way round.", 3: "The problem is its direction, not its level of detail." },
      why: "Each level of the hierarchy should support the level above. A budget that slows delivery cuts cost but works against a strategy built on speed.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1a-05", o: "d1a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about information used in budgeting true or false?",
      rows: [
        "External information is usually easier to check than internal records.",
        "Past cost data may need adjusting for changes in prices and methods before it is used.",
        "Information for a budget should cost less to obtain than the benefit it brings.",
        "The organisation's own managers are an internal source of budget information."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 0],
      why: "Outside information is often harder to verify than the firm's own records. Past data needs adjusting for known changes, information must be worth its cost, and managers' knowledge is an internal source.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1a-06", o: "d1a", type: "mc", marks: 2, diff: 1,
      stem: "Budgets are said to link the long-term strategy to day-to-day operations because ________. Which words correctly complete this sentence?",
      options: [
        "they set out the strategy for the next five to ten years",
        "they turn the strategy into a plan for the year in money",
        "they replace operational targets with financial ones",
        "they are prepared by the board without managers' input"
      ],
      answer: 1,
      wrong: { 0: "That is the strategic plan; the budget covers a shorter period.", 2: "Operational targets remain; they are drawn from the budget.", 3: "Who prepares the budget does not explain its link between levels." },
      why: "The budget quantifies the next year of the strategy, and its detail gives operational targets, so it sits between the two.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1a-07", o: "d1a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are purposes of a budget?",
      options: [
        "To co-ordinate the plans of different departments",
        "To fix the long-term mission of the organisation",
        "To authorise managers to spend up to agreed amounts",
        "To replace the need for management accounts",
        "To record actual transactions as they happen"
      ],
      answer: [0, 2],
      wrong: { 1: "The mission is set at the top of the hierarchy, above the budget.", 3: "Management accounts are still needed to compare actual results with budget.", 4: "Recording transactions is the job of the accounting system, not the budget." },
      why: "Budgets plan, co-ordinate, communicate, authorise, motivate, control and evaluate. Co-ordination and authorisation are two of these purposes.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1a-08", o: "d1a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) A budget can be met in full while the organisation moves away from its strategy. (2) Operational targets should be set independently of the budget. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: operational targets should come from the budget so that every level pulls the same way.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: a budget not drawn from the strategy can be met while the strategy fails." },
      why: "Budgets must be derived from the strategy, or meeting them proves little. Operational targets in turn come from the budget.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1a-09", o: "d1a", type: "mc", marks: 2, diff: 2,
      stem: "Priya is preparing the sales budget for Halvering Garden Co, which launches a new range of electric mowers next year. The company has no sales history for the range. Which source of information is MOST useful for the volume forecast?",
      options: [
        "Market research on demand for electric mowers",
        "The company's sales of petrol mowers over the last five years",
        "The production manager's estimate of factory capacity",
        "Last year's budgeted sales for the whole company"
      ],
      answer: 0,
      wrong: { 1: "Petrol mower sales show a different product's demand, which may be falling.", 2: "Capacity limits what can be made, not what customers will buy.", 3: "A past budget for all products says little about a new range." },
      why: "With no history for the product, external market research is the best guide to demand; internal records for other products are less relevant.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1a-10", o: "d1a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT usually a purpose of a budget?",
      options: [
        "Motivating managers to improve performance",
        "Communicating plans to those who carry them out",
        "Providing a yardstick for evaluating managers",
        "Reporting the year's results to shareholders"
      ],
      answer: 3,
      wrong: { 0: "Motivation is one of the purposes of a budget.", 1: "Budgets communicate the plan through the organisation.", 2: "Actual results are compared with budget to evaluate managers." },
      why: "A budget is an internal planning and control tool. Results are reported to shareholders in the financial statements, not in the budget.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1a-11", o: "d1a", type: "mc", marks: 2, diff: 2,
      stem: "The board of Ravelstoke Co has set a strategic aim to cut its carbon emissions by half within eight years. Which item in next year's budget BEST shows this aim carried down to the tactical level?",
      options: [
        "A target that each site cut its energy use by 8% next year",
        "A statement of the eight-year aim in the annual report",
        "A daily reading of each machine's energy use by its operator",
        "A rise in the marketing budget for the company's brand"
      ],
      answer: 0,
      wrong: { 1: "Restating the aim does not turn it into a plan for the year.", 2: "A daily reading by an operator is an operational control.", 3: "Brand spending does not carry the emissions aim into the plan." },
      why: "A tactical plan sets out what must be achieved this year towards the strategy; a site-level energy target for the year does that.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1a-12", o: "d1a", type: "match", marks: 2, diff: 2,
      stem: "Kendrick Co is gathering information for its budget. Is each source internal or external?",
      rows: [
        "A supplier's price list for next year",
        "Time records from the production floor",
        "Government statistics on household spending",
        "The maintenance log for the company's machines"
      ],
      cols: ["Internal", "External"],
      answer: [1, 0, 1, 0],
      why: "Price lists and government statistics come from outside the organisation. Time records and maintenance logs are the organisation's own.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1a-13", o: "d1a", type: "mc", marks: 2, diff: 3,
      stem: "Selbrin Co's budget uses last year's actual material cost per unit. Since then, a cheaper supplier has been found and the product has been redesigned to use less material. What is the main weakness of the budget figure?",
      options: [
        "Internal data is never reliable enough for budgets",
        "Only external data should be used for material costs",
        "Material cost should be set by the strategic plan",
        "The figure is out of date and should be adjusted"
      ],
      answer: 3,
      wrong: { 0: "Internal data is often the most reliable source; it just needs updating here.", 1: "Internal data is still useful once adjusted for the known changes.", 2: "The strategic plan does not set unit material costs." },
      why: "Past data is a starting point, but it must be adjusted for known changes in prices and methods, or the budget will be wrong.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1a-14", o: "d1a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is MOST likely to create conflict between the purposes of a budget?",
      options: [
        "One target used both to motivate and to plan cash",
        "Using the budget to authorise spending by department heads",
        "Using actual results against budget to find variances",
        "Using the budget to co-ordinate sales and production"
      ],
      answer: 0,
      wrong: { 1: "Authorisation does not pull against another purpose here.", 2: "Comparing actual with budget is the normal control use.", 3: "Co-ordination is a purpose that sits easily with planning." },
      why: "A motivating target is usually set above what is expected, while planning needs the most likely figure, so one budget cannot serve both well.",
      rev: ["solve", "fact"]
    },
    // d1b: choosing a budgeting system
    {
      id: "d1b-01", o: "d1b", type: "mc", marks: 2, diff: 1,
      stem: "Which budgeting system builds each activity's budget from nil, so that every cost must be justified?",
      options: ["Incremental budgeting", "Rolling budgeting", "Zero-based budgeting", "Activity-based budgeting"],
      answer: 2,
      wrong: { 0: "Incremental budgeting starts from last period's figures.", 1: "Rolling budgeting adds a new period as each ends; it does not start from nil.", 3: "Activity-based budgeting budgets by cost driver but need not start from nil." },
      why: "Zero-based budgeting assumes no activity has a right to funds: each is described in a decision package, justified and ranked before it is funded.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1b-02", o: "d1b", type: "mc", marks: 2, diff: 2,
      stem: "Marlenby Council's spending on its parks, libraries and youth services has been budgeted as last year plus inflation for a decade. Its funding is to fall by 12%. Which budgeting system is MOST suitable for deciding where to cut?",
      options: ["Incremental budgeting", "Zero-based budgeting", "Flexible budgeting", "Rolling budgeting"],
      answer: 1,
      wrong: { 0: "Incremental budgeting would cut across the board without asking which services give most value.", 2: "Flexing adjusts for activity levels; it does not rank services.", 3: "A rolling budget keeps plans current but does not question what should be funded." },
      why: "Zero-based budgeting makes every service justify its cost and ranks them, so limited funds go to the activities that give most value. It suits discretionary public spending.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1b-03", o: "d1b", type: "mc", marks: 2, diff: 2,
      stem: "Larkspur Tech sells software subscriptions in a market where prices and customer numbers change every few months. Its annual budget is out of date by the spring. Which system should it adopt?",
      options: ["Incremental budgeting", "Fixed annual budgeting", "Rolling budgeting", "Top-down budgeting"],
      answer: 2,
      wrong: { 0: "Building on last year does not keep the plan up to date during the year.", 1: "A fixed annual budget is what is already going out of date.", 3: "Who sets the budget does not solve its going out of date." },
      why: "A rolling budget is updated each period and always looks a full year ahead, so plans stay realistic in a fast-changing market.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1b-04", o: "d1b", type: "match", marks: 2, diff: 2,
      stem: "Match each situation to the budgeting system that suits it best.",
      rows: [
        "A factory canteen whose costs have been stable for years",
        "A training department whose spend has never been reviewed",
        "A firm with large overheads driven by set-ups and orders",
        "A start-up in a market that changes month by month"
      ],
      cols: ["Incremental", "Zero-based", "Activity-based", "Rolling"],
      answer: [0, 1, 2, 3],
      why: "Stable, well-known costs suit incremental budgets; unreviewed discretionary spend suits zero-based; activity-driven overheads suit activity-based; rapid change suits rolling budgets.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1b-05", o: "d1b", type: "mc", marks: 2, diff: 2,
      stem: "Haldane Co's finance team takes the actions below. Which of them is feed-forward control?",
      options: [
        "Comparing June's actual costs with June's budget",
        "Revising next year's budget after this year's variances",
        "Arranging a loan now for a forecast August shortfall",
        "Investigating an adverse labour variance at month end"
      ],
      answer: 2,
      wrong: { 0: "Comparing actual with budget after the event is feedback control.", 1: "Using past variances to set the next budget is still feedback.", 3: "Investigating a variance already incurred is feedback control." },
      why: "Feed-forward control compares the forecast outcome with the target before it happens and acts to prevent the gap.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1b-06", o: "d1b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following situations favour a top-down (imposed) budget over a bottom-up one?",
      options: [
        "The company is in a crisis and must cut costs quickly",
        "Budget holders know far more about local conditions than the board",
        "The business is decentralised with experienced divisional managers",
        "The managers are newly appointed and lack budgeting experience",
        "Senior managers want budget holders to feel ownership of their targets"
      ],
      answer: [0, 3],
      wrong: { 1: "Local knowledge is an argument for involving budget holders.", 2: "Experienced managers in a decentralised firm suit participation.", 4: "Ownership comes from participation, not from an imposed budget." },
      why: "An imposed budget is quick and keeps control at the top, which suits a crisis, and avoids relying on managers who lack budgeting skills.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1b-07", o: "d1b", type: "mc", marks: 2, diff: 1,
      stem: "In zero-based budgeting, a document setting out an activity, its cost, its benefits and other ways of doing it is called ________. Which words correctly complete this sentence?",
      options: ["a cost pool", "a budget manual", "a functional budget", "a decision package"],
      answer: 3,
      wrong: { 0: "A cost pool groups overheads by activity in activity-based costing.", 1: "A budget manual sets out procedures for the whole budget process.", 2: "A functional budget covers one function, such as production." },
      why: "Decision packages describe each activity and its alternatives so they can be ranked and funded in order.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1b-08", o: "d1b", type: "mc", marks: 2, diff: 3,
      stem: "Ashvrell Co makes over 300 products in small batches. Its overheads, mostly set-ups, quality checks and material handling, are three times its direct labour cost, and are budgeted as a percentage of labour cost. Which change would MOST improve its overhead budget?",
      options: [
        "Budget overheads by activity and cost driver",
        "Budget overheads as last year's figure plus inflation",
        "Budget overheads as a percentage of sales revenue",
        "Impose the overhead budget from head office"
      ],
      answer: 0,
      wrong: { 1: "An incremental figure keeps the weak link between overhead and its causes.", 2: "Sales revenue is no better a driver of set-ups and checks than labour.", 3: "Who sets the budget does not fix how overheads are estimated." },
      why: "Activity-based budgeting links overheads to their drivers (set-ups, inspections, moves), which suits large, varied overheads that do not follow labour cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1b-09", o: "d1b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Zero-based budgeting is most useful for discretionary costs. (2) Incremental budgeting is suitable where activities and costs are stable. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: stable, well-understood costs can be budgeted incrementally at low cost.", 1: "Statement 1 is also correct: discretionary costs can be cut or changed, so challenging them pays.", 3: "Both statements are correct." },
      why: "Zero-based budgeting adds value where spend can be varied, such as marketing or training. Incremental budgets are quick and adequate where nothing much changes.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1b-10", o: "d1b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about budgeting systems true or false?",
      rows: [
        "A bottom-up budget is drafted by budget holders and negotiated upwards.",
        "Rolling budgets are prepared only once a year.",
        "Feed-forward control acts on forecasts before results are known.",
        "Zero-based budgeting assumes last year's spending was justified."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Bottom-up budgets start with budget holders. Rolling budgets are updated each period. Feed-forward uses forecasts. Zero-based budgeting assumes nothing about past spending.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1b-11", o: "d1b", type: "mc", marks: 2, diff: 2,
      stem: "Callum, finance director of Brentwick Co, wants a budgeting system that questions whether each support activity is needed and how it could be done more cheaply. He has the staff time for it every few years, not every year. What should he do?",
      options: [
        "Use zero-based budgeting each year for every department",
        "Review areas zero-based in turn, incremental between",
        "Use incremental budgeting with a fixed 5% cut",
        "Use a rolling budget updated every quarter"
      ],
      answer: 1,
      wrong: { 0: "He lacks the time to do this every year for all departments.", 2: "A flat cut does not question whether each activity is needed.", 3: "A rolling budget keeps plans current but does not challenge each activity." },
      why: "A common way to get zero-based budgeting's challenge without its yearly cost is to review areas in rotation and budget incrementally in between.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1b-12", o: "d1b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is the LEAST suitable use of zero-based budgeting?",
      options: [
        "The marketing budget of a consumer goods company",
        "The research grants of a charity",
        "The direct material cost of a mass-produced product",
        "The head office administration of a bank"
      ],
      answer: 2,
      wrong: { 0: "Marketing is discretionary spend, a classic area for zero-based budgeting.", 1: "A charity's grants are discretionary and suit ranking.", 3: "Head office administration is a support cost well suited to zero-based review." },
      why: "Direct material cost is set by output and the product specification, so there is little to justify from nil. Zero-based budgeting adds most to discretionary costs.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1b-13", o: "d1b", type: "mr", marks: 2, diff: 2,
      stem: "Halberd Co's directors are choosing a budgeting system. Which TWO features of the company point towards a rolling budget?",
      options: [
        "Its raw material prices change sharply several times a year",
        "Its products and customers have been unchanged for twenty years",
        "Its overheads are small and mostly fixed",
        "Its managers find the annual budget irrelevant by mid-year",
        "It wants to challenge whether each department is needed"
      ],
      answer: [0, 3],
      wrong: { 1: "A stable business gains little from updating its budget each period.", 2: "Small fixed overheads say nothing for or against a rolling budget.", 4: "Challenging each department's existence points to zero-based budgeting." },
      why: "Rolling budgets suit uncertainty: when prices move often and the annual plan goes stale, updating each period keeps budgets realistic.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1b-14", o: "d1b", type: "mc", marks: 2, diff: 3,
      stem: "Quarvane Co's divisional managers each know their own markets far better than head office. The board fears that if managers set their own budgets, the totals will not meet the group's profit target. Which approach BEST meets both concerns?",
      options: [
        "A wholly top-down budget set by the board",
        "A wholly bottom-up budget accepted as submitted",
        "Board targets, then negotiated drafts from managers",
        "An incremental budget based on last year's actual results"
      ],
      answer: 2,
      wrong: { 0: "Imposing the budget wastes managers' knowledge and lowers commitment.", 1: "Accepting drafts as submitted risks slack and missing the group target.", 3: "Last year's figures use neither managers' knowledge nor the new target." },
      why: "A negotiated approach combines the two: the board sets the overall target and managers build the detail from their knowledge, then the two are reconciled.",
      rev: ["solve", "fact"]
    },
    // d1c: uses and problems of each type of budget
    {
      id: "d1c-01", o: "d1c", type: "mc", marks: 2, diff: 1,
      stem: "What is the main problem with judging a production manager's cost control against a fixed budget when output differs from plan?",
      options: [
        "Fixed budgets ignore fixed costs",
        "Fixed budgets are prepared too late in the year",
        "Fixed budgets cannot show favourable variances",
        "Costs for different activity levels are compared"
      ],
      answer: 3,
      wrong: { 0: "A fixed budget includes fixed costs; the issue is variable costs set for the wrong volume.", 1: "Timing is not the weakness; the activity level is.", 2: "A fixed budget can show favourable variances, but they may be due only to lower output." },
      why: "Variable costs in a fixed budget are set for the planned output, so if output differs, cost variances mix the effect of volume with that of control.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1c-02", o: "d1c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are problems of incremental budgeting?",
      options: [
        "Inefficiencies in past budgets are carried forward",
        "It takes a great deal of management time each year",
        "Managers may spend up to their budget to protect next year's",
        "It needs detailed data on cost drivers",
        "Each period's budget is updated as the previous one ends"
      ],
      answer: [0, 2],
      wrong: { 1: "Incremental budgeting is quick; heavy management time is a problem of zero-based budgeting.", 3: "Cost driver data is needed for activity-based budgeting.", 4: "Updating each period describes a rolling budget." },
      why: "Building on last year carries past waste and slack forward, and managers who fear a cut spend what is left at the year end.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1c-03", o: "d1c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a recognised problem of zero-based budgeting?",
      options: [
        "It takes much management time and skill",
        "Short-term benefits may be ranked above long-term ones",
        "It carries forward past inefficiencies",
        "Managers may feel threatened by having to justify their activities"
      ],
      answer: 2,
      wrong: { 0: "Preparing and ranking decision packages is time-consuming and needs skill.", 1: "Benefits that are easy to measure, often short-term, can win rankings.", 3: "Justifying an activity from nil can feel like a threat to jobs." },
      why: "Carrying forward past waste is a weakness of incremental budgeting; zero-based budgeting starts from nil precisely to avoid it.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1c-04", o: "d1c", type: "match", marks: 2, diff: 2,
      stem: "Match each problem to the type of budget it most applies to.",
      rows: [
        "Managers face targets that change every quarter",
        "Every activity must be justified, which takes months",
        "Last year's slack is built into this year's figures",
        "Some overheads have no clear cost driver"
      ],
      cols: ["Rolling", "Zero-based", "Incremental", "Activity-based"],
      answer: [0, 1, 2, 3],
      why: "Moving targets come with rolling budgets; heavy time with zero-based; carried-forward slack with incremental; and finding drivers is the difficulty of activity-based budgets.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1c-05", o: "d1c", type: "mc", marks: 2, diff: 1,
      stem: "The master budget consists of ________. Which words correctly complete this sentence?",
      options: [
        "the sales, production, labour and overhead budgets",
        "the budgeted profit or loss, financial position and cash budget",
        "the budget for the principal budget factor",
        "the budget prepared by the board before any functional budget"
      ],
      answer: 1,
      wrong: { 0: "These are functional budgets, which the master budget summarises.", 2: "The principal budget factor's budget is drawn up first; it is not the master budget.", 3: "The master budget comes last, after the functional budgets." },
      why: "The master budget summarises all the functional budgets in a budgeted statement of profit or loss, statement of financial position and cash budget.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1c-06", o: "d1c", type: "num", marks: 2, diff: 2,
      stem: "Lumbrey Co's fixed budget for 20,000 units showed variable costs of $140,000 and fixed costs of $85,000. It made 23,000 units at a total cost of $246,500. What is the cost variance against the flexed budget? Give its size to the nearest $.",
      answer: { value: 500, dp: 0, unit: "$" },
      steps: [
        "Variable cost per unit = $140,000 ÷ 20,000 = $7.",
        "Flexed budget = $7 x 23,000 + $85,000 = $161,000 + $85,000 = $246,000.",
        "Variance = $246,500 - $246,000 = $500 (adverse)."
      ],
      why: "Against the fixed budget of $225,000 the overspend looks like $21,500, but almost all of it is the extra output. Flexed, costs are only $500 over.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1c-07", o: "d1c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) A flexible budget is mainly a control tool. (2) A fixed budget is useful for planning and for authorising discretionary spending. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: a fixed budget sets the plan and limits for costs that do not vary with output.", 1: "Statement 1 is also correct: flexing allows fair comparison of actual with budget.", 3: "Both statements are correct." },
      why: "Fixed budgets serve planning and authorisation; flexible budgets allow like-for-like comparison for control once actual activity is known.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1c-08", o: "d1c", type: "mc", marks: 2, diff: 2,
      stem: "Imogen manages the IT department of Corbett Co. Her budget is imposed by the board each year with no discussion. Which problem is she MOST likely to raise?",
      options: [
        "The budget will contain a great deal of slack",
        "The budget takes far too long to prepare each year",
        "She has no ownership of targets that ignore what she knows",
        "Her targets change every quarter"
      ],
      answer: 2,
      wrong: { 0: "Slack is mainly a problem of participative budgets, where managers set their own targets.", 1: "Imposed budgets are usually quick to prepare.", 3: "Changing quarterly targets is a feature of rolling budgets." },
      why: "Top-down budgets can be unrealistic because they ignore the budget holder's knowledge, and staff feel little commitment to targets they had no say in.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1c-09", o: "d1c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about types of budget true or false?",
      rows: [
        "A rolling budget encourages managers to look a full period ahead at all times.",
        "Activity-based budgets help managers see what causes overhead costs.",
        "Functional budgets are prepared after the master budget.",
        "Bottom-up budgets need no review by senior managers."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Rolling budgets always look ahead; activity-based budgets link overheads to drivers. Functional budgets come before the master budget, and bottom-up drafts must be reviewed for slack and fit with strategy.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1c-10", o: "d1c", type: "mc", marks: 2, diff: 3,
      stem: "Oakvarren Co budgets its research department with zero-based budgeting. Decision packages are ranked on the savings or extra profit each will bring within the budget year. What is the main risk?",
      options: [
        "Research with long-term benefits may be cut",
        "Past inefficiencies will be carried forward",
        "The research budget will rise every year",
        "Overheads will be absorbed on the wrong basis"
      ],
      answer: 0,
      wrong: { 1: "Starting from nil is meant to remove past inefficiencies.", 2: "Zero-based budgets do not build in automatic increases.", 3: "Absorption of overheads is a costing matter, not the ranking risk here." },
      why: "Ranking on benefits within the year favours quick wins, so research whose benefits come later may lose out, harming the business in the long run.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1c-11", o: "d1c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are advantages of rolling budgets?",
      options: [
        "Plans are kept realistic as conditions change",
        "They take less time than an annual budget",
        "Managers always plan a full period ahead",
        "Targets for appraisal stay fixed for the whole year",
        "They remove the need for forecasts"
      ],
      answer: [0, 2],
      wrong: { 1: "They take more time, because the budget is revised every period.", 3: "Targets move as the budget rolls, which is one of its problems.", 4: "Each new period needs a fresh forecast." },
      why: "Updating the budget each period keeps it realistic and keeps managers looking a full year ahead; the price is more frequent budgeting work.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1c-12", o: "d1c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following BEST describes a functional budget?",
      options: [
        "A budget for one function, such as selling",
        "A budget that changes with the level of activity",
        "A summary of all the budgets of the organisation",
        "A budget of cash receipts and payments"
      ],
      answer: 0,
      wrong: { 1: "That is a flexible budget.", 2: "That is the master budget.", 3: "That is the cash budget." },
      why: "A functional budget covers one function or department; the functional budgets are then brought together in the master budget.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1c-13", o: "d1c", type: "mc", marks: 2, diff: 3,
      stem: "Rhys, a sales manager at Penrose Co, sets his own sales target. His bonus is paid when actual sales exceed the target. Which problem of this bottom-up budget is MOST likely?",
      options: [
        "The target will be set too high to reach",
        "The budget will be prepared too quickly",
        "The budget will ignore his knowledge of the market",
        "Sales will be understated to make the target easy"
      ],
      answer: 3,
      wrong: { 0: "With a bonus for beating it, he has every reason to set it low.", 1: "Speed is an advantage of imposed budgets, not a risk here.", 2: "A bottom-up budget uses his knowledge; that is its strength." },
      why: "When rewards depend on beating a target the manager sets, he has a motive to build in slack by understating expected sales.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1c-14", o: "d1c", type: "num", marks: 2, diff: 2,
      stem: "Tregarvel Co's fixed budget for 8,000 units included revenue of $480,000 and variable costs of $288,000. Fixed costs were budgeted at $120,000. It sold 7,000 units. What is the flexed budget profit? Give your answer to the nearest $.",
      answer: { value: 48000, dp: 0, unit: "$" },
      steps: [
        "Contribution per unit = ($480,000 - $288,000) ÷ 8,000 = $24.",
        "Flexed contribution = $24 x 7,000 = $168,000.",
        "Flexed profit = $168,000 - $120,000 = $48,000."
      ],
      why: "Flexing changes revenue and variable costs with volume and leaves fixed costs as budgeted. The fixed budget profit of $72,000 is not the right yardstick at 7,000 units.",
      rev: ["solve", "fact"]
    },
    // d1d: preparing flexed, incremental, rolling and activity-based budgets
    {
      id: "d1d-01", o: "d1d", type: "num", marks: 2, diff: 2,
      stem: "Felvane Co's budget for 12,000 units is shown below. Materials and labour are variable; maintenance is semi-variable and would have been $17,400 at 8,000 units. Actual output was 10,500 units. What is the flexed budget total cost? Give your answer to the nearest $.",
      table: { caption: "Felvane Co: budget for 12,000 units", head: ["Cost", "$"], rows: [["Materials", "84,000"], ["Labour", "60,000"], ["Maintenance", "21,000"], ["Fixed overhead", "45,000"], ["Total", "210,000"]] },
      answer: { value: 190650, dp: 0, unit: "$" },
      steps: [
        "Materials: $84,000 ÷ 12,000 = $7 a unit; x 10,500 = $73,500.",
        "Labour: $60,000 ÷ 12,000 = $5 a unit; x 10,500 = $52,500.",
        "Maintenance: variable rate = ($21,000 - $17,400) ÷ (12,000 - 8,000) = $0.90; fixed = $21,000 - $10,800 = $10,200; flexed = $10,200 + $0.90 x 10,500 = $19,650.",
        "Fixed overhead: $45,000.",
        "Total = $73,500 + $52,500 + $19,650 + $45,000 = $190,650."
      ],
      why: "Variable costs are flexed in line with output, fixed costs stay as budgeted, and the semi-variable cost is split first so only its variable part changes.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1d-02", o: "d1d", type: "mc", marks: 2, diff: 2,
      stem: "Bramvell Co's maintenance cost is semi-variable. Its budget shows $26,000 at 4,000 units and $33,000 at 6,000 units. Actual output was 5,400 units. What is the flexed budget for maintenance?",
      options: ["$29,700", "$35,100", "$30,900", "$18,900"],
      answer: 2,
      wrong: { 0: "This scales the 6,000-unit figure in proportion (x 0.9), flexing the fixed part as if it were variable.", 1: "This scales the 4,000-unit figure in proportion (x 1.35), treating the whole cost as variable.", 3: "This is the variable part only ($3.50 x 5,400), leaving out the $12,000 fixed part." },
      why: "Variable rate = ($33,000 - $26,000) ÷ 2,000 = $3.50; fixed = $33,000 - $21,000 = $12,000. Flexed = $12,000 + $3.50 x 5,400 = $30,900.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1d-03", o: "d1d", type: "num", marks: 2, diff: 2,
      stem: "Ansvel Co prepares its administration budget incrementally. This year's actual cost is $240,000, which includes a one-off legal fee of $15,000 that will not recur. Costs will rise by 4% for inflation, and a new compliance post will cost $8,000 at next year's prices. What is next year's administration budget? Give your answer to the nearest $.",
      answer: { value: 242000, dp: 0, unit: "$" },
      steps: [
        "Recurring cost = $240,000 - $15,000 = $225,000.",
        "With inflation: $225,000 x 1.04 = $234,000.",
        "Add the new post: $234,000 + $8,000 = $242,000."
      ],
      why: "An incremental budget starts from this year's figure, removes items that will not recur, adjusts for inflation and then adds known new costs.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1d-04", o: "d1d", type: "num", marks: 2, diff: 3,
      stem: "Kelvar Co uses a quarterly rolling budget. At the end of quarter 1 of 20X7 it adds quarter 1 of 20X8. Volume for the new quarter is quarter 1 of 20X7's actual volume of 18,000 units plus 5% growth. Variable cost, now $6.40 a unit, will rise by 2.5% by then, and fixed costs, now $42,000 a quarter, by 3%. What is the budgeted total cost for quarter 1 of 20X8? Give your answer to the nearest $.",
      answer: { value: 167244, dp: 0, unit: "$" },
      steps: [
        "Volume = 18,000 x 1.05 = 18,900 units.",
        "Variable cost per unit = $6.40 x 1.025 = $6.56.",
        "Variable cost = 18,900 x $6.56 = $123,984.",
        "Fixed cost = $42,000 x 1.03 = $43,260.",
        "Total = $123,984 + $43,260 = $167,244."
      ],
      why: "The new quarter of a rolling budget is built from the latest actuals, adjusted for expected growth and price changes; fixed costs take the price change only.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1d-05", o: "d1d", type: "num", marks: 2, diff: 2,
      stem: "Wilmarne Co budgets its machine set-up activity on an activity basis. Next year it expects 60 set-ups for product A, 45 for product B and 30 for product C. Each set-up costs $380 in materials and contract labour, and the set-up team's salaries are a fixed $24,000. What is the budgeted cost of the set-up activity? Give your answer to the nearest $.",
      answer: { value: 75300, dp: 0, unit: "$" },
      steps: [
        "Total set-ups = 60 + 45 + 30 = 135.",
        "Variable set-up cost = 135 x $380 = $51,300.",
        "Add the fixed team cost: $51,300 + $24,000 = $75,300."
      ],
      why: "Activity-based budgeting budgets each activity as its expected driver volume times the cost per driver, plus any part of the activity's cost that does not vary with the driver.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1d-06", o: "d1d", type: "mc", marks: 2, diff: 2,
      stem: "Hexvale Co uses activity-based budgeting. Using the cost driver rates and the activity of product Zeta below, what is Zeta's budgeted overhead?",
      table: { caption: "Hexvale Co: next year", head: ["Activity", "Cost per driver", "Zeta's drivers"], rows: [["Set-ups", "$400 per set-up", "40 set-ups"], ["Purchasing", "$45 per order", "120 orders"], ["Machining", "$12 per machine hour", "900 hours"]] },
      options: ["$26,800", "$32,200", "$60,600", "$21,400"],
      answer: 1,
      wrong: { 0: "This leaves out the purchasing cost of 120 orders x $45 = $5,400.", 2: "This applies the set-up rate to orders and the order rate to set-ups.", 3: "This leaves out the machining cost of 900 hours x $12 = $10,800." },
      why: "Overhead = 40 x $400 + 120 x $45 + 900 x $12 = $16,000 + $5,400 + $10,800 = $32,200.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1d-07", o: "d1d", type: "mc", marks: 2, diff: 1,
      stem: "When a budget is flexed to the actual level of activity, how is a fixed cost treated?",
      options: [
        "It is changed in proportion to activity",
        "It is left out of the flexed budget",
        "It is replaced by the actual cost incurred",
        "It is left at the budgeted amount"
      ],
      answer: 3,
      wrong: { 0: "Only variable costs change in proportion to activity.", 1: "Fixed costs are part of the flexed budget's total cost.", 2: "The flexed budget shows what should have been spent; actual is compared with it." },
      why: "A fixed cost does not vary with activity, so the flexed budget keeps the original amount; any difference from actual is a spending variance.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1d-08", o: "d1d", type: "num", marks: 2, diff: 2,
      stem: "At Corvelle Packing Co, labour costs $4 a unit and one supervisor, costing $9,000 a period, is needed for every 2,500 units or part of 2,500. Actual output in the period was 7,200 units. What is the flexed budget for labour and supervision together? Give your answer to the nearest $.",
      answer: { value: 55800, dp: 0, unit: "$" },
      steps: [
        "Labour = $4 x 7,200 = $28,800.",
        "Supervisors needed = 7,200 ÷ 2,500 = 2.88, rounded up to 3.",
        "Supervision = 3 x $9,000 = $27,000.",
        "Total = $28,800 + $27,000 = $55,800."
      ],
      why: "A stepped cost is flexed by the number of steps the actual activity needs, rounded up, not in proportion to units.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1d-09", o: "d1d", type: "mc", marks: 2, diff: 3,
      stem: "Tarvelin Co's costs this year were $180,000: $120,000 variable and $60,000 fixed. Next year volume will rise by 10% and all costs by 4% for inflation. What is the incremental budget for next year?",
      options: ["$205,920", "$199,200", "$187,200", "$199,680"],
      answer: 3,
      wrong: { 0: "This applies the 10% volume growth to the fixed costs as well as the variable ones.", 1: "This adds the percentages for the variable costs (x 1.14) instead of multiplying them (x 1.144).", 2: "This applies inflation only and leaves out the growth in volume." },
      why: "Variable: $120,000 x 1.10 x 1.04 = $137,280. Fixed: $60,000 x 1.04 = $62,400. Total $199,680. Volume affects only variable costs, and the changes are multiplied.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1d-10", o: "d1d", type: "match", marks: 2, diff: 2,
      stem: "Mercer Co keeps a 12-month budget, updated quarterly. Are the following statements about updating it true or false?",
      rows: [
        "At the end of each quarter, a new quarter is added at the far end.",
        "The quarters still to come are left exactly as first budgeted.",
        "The new quarter is based on the latest actual results and forecasts.",
        "The budget then covers 15 months until the year end."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "A rolling budget drops the past quarter, adds a new one and reviews the quarters in between in the light of the latest information, so it always covers 12 months.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1d-11", o: "d1d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are correct ways of treating costs when flexing a budget?",
      options: [
        "A semi-variable cost is split and only its variable part is changed",
        "A stepped fixed cost is changed in proportion to activity",
        "Sales revenue is flexed to the actual units at the budgeted price",
        "Variable costs are left at the original budget",
        "Fixed costs are flexed by the change in activity"
      ],
      answer: [0, 2],
      wrong: { 1: "A stepped cost changes only by whole steps.", 3: "Variable costs are recalculated for the actual activity.", 4: "Fixed costs stay at the budgeted amount." },
      why: "The flexed budget shows what results should have been at the actual volume: revenue and variable costs at budgeted rates for actual units, fixed costs unchanged.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1d-12", o: "d1d", type: "mc", marks: 2, diff: 2,
      stem: "Nadia is preparing an activity-based budget for the purchasing department of Ellervane Co. Which of the following is NOT a step she needs?",
      options: [
        "Identify the activities the purchasing department carries out",
        "Find the cost driver of each activity",
        "Forecast the volume of each cost driver",
        "Absorb the department's cost on direct labour hours"
      ],
      answer: 3,
      wrong: { 0: "Listing activities is the starting point of activity-based budgeting.", 1: "Each activity needs a cost driver to link its cost to its cause.", 2: "Driver volumes times cost per driver give the budget." },
      why: "Activity-based budgeting replaces a single volume-based absorption rate, such as labour hours, with activities and their own cost drivers.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1d-13", o: "d1d", type: "mc", marks: 2, diff: 2,
      stem: "Rowan Co uses a quarterly rolling budget. In quarter 1 of this year it sold 6,000 units at $50. For quarter 1 of next year it expects volume to be 4% higher and the price 2% higher. What is the budgeted revenue for the new quarter?",
      options: ["$318,000", "$318,240", "$312,000", "$306,000"],
      answer: 1,
      wrong: { 0: "This adds the two percentages (x 1.06) instead of multiplying them.", 2: "This allows for the volume growth but not the price rise.", 3: "This allows for the price rise but not the volume growth." },
      why: "Revenue = 6,000 x 1.04 x $50 x 1.02 = 6,240 x $51 = $318,240.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1d-14", o: "d1d", type: "mc", marks: 2, diff: 1,
      stem: "An incremental budget for next year should start from this year's figure after ________. Which words correctly complete this sentence?",
      options: [
        "removing costs that will not recur",
        "deducting all fixed costs",
        "adding the budget holder's bonus",
        "cutting every cost by the same percentage"
      ],
      answer: 0,
      wrong: { 1: "Fixed costs recur, so they stay in the base.", 2: "Bonuses are not a step in building the base.", 3: "A flat cut is a policy choice, not a step in building the base." },
      why: "One-off items in this year's figure would be wrongly built into next year, so they are removed before adjusting for volume and inflation.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1d-15", o: "d1d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about flexing a budget. (1) A stepped cost is flexed by rounding the number of steps needed up to a whole step. (2) A flexed budget is prepared before the period starts, for the level of activity expected. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: a flexed budget is drawn up after the period, once the actual activity is known.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: part of a step still needs a whole extra step of cost." },
      why: "A flexed budget recalculates the flexible budget for the actual activity, so it can only be prepared once that activity is known; stepped costs take whole steps.",
      rev: ['solve', 'fact']
    },
    // d1e: beyond budgeting
    {
      id: "d1e-01", o: "d1e", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following BEST describes the beyond budgeting model?",
      options: [
        "Preparing the annual budget in more detail than before",
        "Replacing the annual budget with adaptive targets",
        "Preparing a separate budget for each product line",
        "Imposing budgets from head office to save time"
      ],
      answer: 1,
      wrong: { 0: "Beyond budgeting removes the fixed annual budget rather than adding detail to it.", 2: "Splitting the budget by product keeps the fixed annual budget.", 3: "It devolves decisions; it does not impose budgets from the centre." },
      why: "Beyond budgeting replaces the fixed annual budget with relative targets, rolling forecasts, resources on demand and devolved decision-making.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1e-02", o: "d1e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are features of beyond budgeting?",
      options: [
        "Targets set relative to competitors or other units",
        "Resources allocated a year in advance",
        "Rolling forecasts used for planning",
        "Rewards for meeting a fixed budget figure",
        "Decisions kept at head office"
      ],
      answer: [0, 2],
      wrong: { 1: "Beyond budgeting makes resources available on demand, not fixed a year ahead.", 3: "Rewards are based on relative performance judged after the event.", 4: "Decisions are devolved to front-line managers." },
      why: "Relative targets and rolling forecasts are two of the model's process principles, replacing fixed targets and the annual budget cycle.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1e-03", o: "d1e", type: "mc", marks: 2, diff: 2,
      stem: "Under beyond budgeting, how is a branch manager's performance judged?",
      options: [
        "Against a fixed profit target agreed at the start of the year",
        "Against the budget set by head office",
        "Against last year's actual results only",
        "Against other branches and benchmarks, after the period"
      ],
      answer: 3,
      wrong: { 0: "Fixed targets agreed in advance are what the model removes.", 1: "There is no fixed budget from head office to compare with.", 2: "Last year can be one benchmark, but performance is judged relative to peers and conditions." },
      why: "Beyond budgeting uses relative targets and judges results after the event, so a manager is rewarded for doing well against others in the same conditions.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1e-04", o: "d1e", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about beyond budgeting true or false?",
      rows: [
        "It was promoted by Hope and Fraser.",
        "It removes the need for any planning.",
        "It reduces the incentive to build slack into targets.",
        "It works best where decisions are kept at the centre."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Hope and Fraser promoted the model. Planning continues through rolling forecasts. With no fixed figure to negotiate, there is less point in slack. It needs devolved decisions.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1e-05", o: "d1e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is the MOST likely difficulty in adopting beyond budgeting?",
      options: [
        "It needs a large change in culture and trust in managers",
        "It ties managers more tightly to fixed targets",
        "It lengthens the annual budget round",
        "It stops the organisation from measuring its performance at all"
      ],
      answer: 0,
      wrong: { 1: "It removes fixed targets.", 2: "It replaces the annual budget round, saving time.", 3: "Performance is still measured, with KPIs and relative targets." },
      why: "The model depends on devolving decisions and trusting managers, a big change for organisations used to central control through budgets.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1e-06", o: "d1e", type: "mc", marks: 2, diff: 3,
      stem: "Westrella Hospital Trust is funded by a fixed government grant and must report spending against an approved budget. Its board is considering beyond budgeting. What is the main obstacle?",
      options: [
        "Its staff are not capable of making decisions",
        "It must keep within a fixed, approved spending limit",
        "It has no competitors to benchmark its performance against",
        "It cannot prepare rolling forecasts"
      ],
      answer: 1,
      wrong: { 0: "Nothing suggests its staff lack ability; clinical staff often run their own areas.", 2: "It can benchmark against other hospitals.", 3: "Rolling forecasts can be prepared by any organisation." },
      why: "Beyond budgeting gives resources on demand, but a public body funded by a fixed grant must set and keep to an approved budget, which limits how far the model can go.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1e-07", o: "d1e", type: "mc", marks: 2, diff: 1,
      stem: "In beyond budgeting, making funds available when a strong case arises, rather than fixing them a year ahead, is known as ________. Which words correctly complete this sentence?",
      options: ["resources on demand", "zero-based allocation", "incremental funding", "feedback control"],
      answer: 0,
      wrong: { 1: "Zero-based budgeting still fixes allocations in the budget round.", 2: "Incremental funding builds on last year's allocation.", 3: "Feedback control compares actual with plan after the event." },
      why: "Resources on demand is one of the model's process principles: funds are released when needed and justified, not locked in a year ahead.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1e-08", o: "d1e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Under beyond budgeting, rolling forecasts should not be used as targets. (2) Beyond budgeting removes the need for performance measures. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: performance is measured with KPIs and relative targets.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: keeping forecasts apart from targets keeps them honest." },
      why: "If a forecast became a target, managers would game it as they game budgets, so the model keeps forecasting separate from targets and rewards.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1e-09", o: "d1e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are benefits a company can expect from beyond budgeting?",
      options: [
        "Faster response to changes in the market",
        "Fixed targets that are easy to audit",
        "Less time spent negotiating budgets",
        "Tighter control from head office",
        "No need for information systems"
      ],
      answer: [0, 2],
      wrong: { 1: "The model drops fixed targets.", 3: "It devolves control to front-line managers.", 4: "It needs good, timely information to run rolling forecasts and relative measures." },
      why: "With devolved decisions and rolling forecasts, managers can react quickly, and with no fixed annual figure to argue over, the budget round is shorter.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1e-10", o: "d1e", type: "mc", marks: 2, diff: 2,
      stem: "Kirvane Retail ranks its 40 stores each quarter on sales growth and customer satisfaction, and pays bonuses on each store's place in the ranking. Which beyond budgeting principle does this apply?",
      options: [
        "Resources on demand",
        "Dynamic co-ordination",
        "Rolling forecasts",
        "Rewards based on relative performance"
      ],
      answer: 3,
      wrong: { 0: "Resources on demand concerns how funds are allocated, not how stores are rewarded.", 1: "Dynamic co-ordination concerns linking units across the firm, not bonuses.", 2: "Ranking stores is not a forecast." },
      why: "Ranking stores against each other and paying on their position rewards relative performance, judged after the event.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1e-11", o: "d1e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following organisations is LEAST suited to beyond budgeting?",
      options: [
        "A decentralised consultancy with expert team leaders",
        "A retail chain whose stores can be compared",
        "A centrally run manufacturer in a stable market",
        "A software firm in a fast-changing market"
      ],
      answer: 2,
      wrong: { 0: "Expert team leaders in a decentralised firm suit devolved decisions.", 1: "Comparable stores make relative targets easy.", 3: "A fast-changing market is where fixed budgets fail most." },
      why: "Beyond budgeting gains most where change is fast and decisions can be devolved; a stable, centrally run business has less to gain and more culture to change.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1e-12", o: "d1e", type: "match", marks: 2, diff: 3,
      stem: "Is each of the following a leadership principle or a process principle of beyond budgeting?",
      rows: [
        "Give front-line teams freedom to make decisions",
        "Set targets relative to competitors",
        "Govern through shared values and clear boundaries",
        "Make resources available as needed"
      ],
      cols: ["Leadership principle", "Process principle"],
      answer: [0, 1, 0, 1],
      why: "Leadership principles concern culture: devolved decisions, values and trust. Process principles replace budget processes: relative targets, rewards, forecasts and resources on demand.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1e-13", o: "d1e", type: "mc", marks: 2, diff: 2,
      stem: "Megan, a store manager, says that under the old budget she would delay a good opportunity if it had not been in the annual plan. Which feature of beyond budgeting addresses this?",
      options: [
        "Resources on demand and devolved decisions",
        "Relative targets",
        "Rewards judged after the event",
        "Benchmarking against competitors"
      ],
      answer: 0,
      wrong: { 1: "Relative targets change how performance is judged, not when she can act.", 2: "Rewards after the event do not release funds for the opportunity.", 3: "Benchmarking measures results; it does not give her authority to act." },
      why: "Devolving decisions and providing resources when a good case arises let managers act on opportunities without waiting for the next budget round.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1e-14", o: "d1e", type: "mc", marks: 2, diff: 3,
      stem: "Under a traditional budget, Ashmarne Co's sales managers argue for low targets each autumn. The board believes beyond budgeting would reduce this. Why?",
      options: [
        "Targets would be set by the board with no discussion",
        "Targets would be fixed for three years instead of one",
        "No fixed figure would exist to argue over",
        "Bonuses would no longer be paid to sales managers"
      ],
      answer: 2,
      wrong: { 0: "Imposing targets is not beyond budgeting, which devolves decisions.", 1: "Longer fixed targets would still be negotiated and gamed.", 3: "The model keeps rewards, based on relative performance." },
      why: "Arguing for a low target pays only when results are judged against a fixed number agreed in advance; relative targets judged afterwards remove the gain.",
      rev: ["solve", "fact"]
    },
    // d1f: how hard to set targets, and participation
    {
      id: "d1f-01", o: "d1f", type: "mc", marks: 2, diff: 1,
      stem: "Which level of budget target is MOST likely to motivate a manager to perform well?",
      options: [
        "A target the manager can meet with no extra effort",
        "A target well beyond anything achieved before",
        "A target somewhat above expected that the manager accepts as attainable",
        "No target at all, so the manager is free to decide what to do"
      ],
      answer: 2,
      wrong: { 0: "An easy target asks for little effort and builds in slack.", 1: "A target seen as unreachable tends to demotivate.", 3: "Without a target there is nothing to aim at or measure against." },
      why: "Performance tends to rise as targets get harder, up to the point where they stop being seen as attainable; beyond it, effort falls away.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1f-02", o: "d1f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are benefits of participative budgeting?",
      options: [
        "Budgets make use of managers' knowledge of their own areas",
        "Budgets are prepared more quickly",
        "Managers are more committed to targets they helped set",
        "Budgetary slack is removed",
        "Targets always match the organisation's strategy"
      ],
      answer: [0, 2],
      wrong: { 1: "Participation takes longer, because budgets are drafted and negotiated.", 3: "Participation tends to invite slack rather than remove it.", 4: "Managers' targets may not match the strategy unless senior managers review them." },
      why: "Involving budget holders brings in local knowledge and builds ownership, which tends to raise commitment and morale.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1f-03", o: "d1f", type: "mc", marks: 2, diff: 2,
      stem: "Ellis Co asks its managers for budget proposals each year, then sets figures that ignore them. What is this an example of?",
      options: ["Participative budgeting", "Feed-forward control", "Zero-based budgeting", "Pseudo-participation"],
      answer: 3,
      wrong: { 0: "Real participation means managers' views shape the budget.", 1: "Feed-forward control compares forecasts with targets.", 2: "Zero-based budgeting is about justifying each activity from nil." },
      why: "Appearing to involve managers while ignoring their input is pseudo-participation, which tends to demotivate more than an openly imposed budget.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1f-04", o: "d1f", type: "mc", marks: 2, diff: 2,
      stem: "A company uses one budget for planning and another, harder one to motivate. The budget used for planning is called ________. Which words correctly complete this sentence?",
      options: ["an aspirations budget", "an expectations budget", "a flexed budget", "a zero-based budget"],
      answer: 1,
      wrong: { 0: "The aspirations budget is the harder one, used to motivate.", 2: "A flexed budget is adjusted for actual activity after the event.", 3: "Zero-based describes how a budget is built, not its purpose." },
      why: "The expectations budget shows the most likely results, which planning and cash management need; the aspirations budget is the stretch target.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1f-05", o: "d1f", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about budget targets true or false?",
      rows: [
        "A target seen as impossible tends to lower effort.",
        "An easy target encourages slack in the plan.",
        "The hardest possible target always gives the best results.",
        "A stretch target should be used for cash planning."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Impossible targets demotivate and easy ones ask little. Results peak at a hard but attainable level, and cash planning needs expected figures, not stretch ones.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1f-06", o: "d1f", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is the MOST likely problem of participative budgeting?",
      options: [
        "Managers build slack into their budgets",
        "Managers lack ownership of the targets",
        "Local knowledge is ignored",
        "The budget is set too quickly"
      ],
      answer: 0,
      wrong: { 1: "Ownership is a benefit of participation.", 2: "Participation uses local knowledge.", 3: "Participation takes longer, not less time." },
      why: "Managers who set their own targets, especially when rewards depend on them, have a motive to overstate costs or understate revenue.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1f-07", o: "d1f", type: "mc", marks: 2, diff: 3,
      stem: "Selina, the new chief executive of Varley Co, has found that the company will run out of cash within six months unless costs fall sharply. Most budget holders were appointed in the last year. Which approach to setting next year's budget is MOST suitable?",
      options: [
        "A fully participative budget built up by the budget holders",
        "A budget set to whatever the managers propose, then flexed",
        "An incremental budget based on this year's spending",
        "An imposed budget set by senior management"
      ],
      answer: 3,
      wrong: { 0: "Participation is slow and relies on managers who are new to their roles.", 1: "Accepting proposals as made does not ensure the cuts the crisis needs.", 2: "This year's spending is what has created the crisis." },
      why: "In a crisis with inexperienced managers, an imposed budget is quicker and lets senior management make the cuts needed; participation can follow later.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1f-08", o: "d1f", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Participation is more likely to work in a decentralised organisation. (2) Participation is most useful where the budget holder knows little about the activity. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: participation adds most where budget holders know more than senior managers.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: decentralised firms already devolve decisions, so participation fits." },
      why: "Participation gains from managers' knowledge and fits a culture where they already have authority; it adds little where they know little.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1f-09", o: "d1f", type: "mr", marks: 2, diff: 2,
      stem: "Hathermoor Co's board fears its participative budgets contain slack. Which TWO actions would help reduce it?",
      options: [
        "Compare budget proposals with benchmarks and past results",
        "Base bonuses solely on beating the manager's own budget",
        "Have senior managers review and challenge proposals",
        "Stop comparing actual results with budget",
        "Accept proposals without discussion to save time"
      ],
      answer: [0, 2],
      wrong: { 1: "Rewarding only the beating of a self-set budget increases the motive for slack.", 3: "Without comparison, slack would go unnoticed.", 4: "Accepting proposals unchallenged lets slack through." },
      why: "Checking proposals against benchmarks and challenging them in review limits slack while keeping the benefits of participation.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1f-10", o: "d1f", type: "mc", marks: 2, diff: 2,
      stem: "Greyvarne Co sets each sales team a target 30% above last year in a market expected to grow by 3%. What is the MOST likely result?",
      options: [
        "Sales teams work harder and meet the target",
        "Teams see it as unreachable and effort falls",
        "Sales teams build slack into the target",
        "The target improves the accuracy of cash planning"
      ],
      answer: 1,
      wrong: { 0: "A target this far above the market is unlikely to be met or accepted.", 2: "The teams did not set it, so they cannot build slack into it.", 3: "Planning cash on a target far above expectation would overstate receipts." },
      why: "Beyond the point where a target seems attainable, it stops motivating; teams may give up or look for ways to manipulate results.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1f-11", o: "d1f", type: "match", marks: 2, diff: 2,
      stem: "Is each of the following a benefit or a problem of letting budget holders take part in setting their budgets?",
      rows: [
        "Communication between levels of management improves",
        "The budget round takes longer",
        "Targets may not fit the organisation's overall plans",
        "Morale and job satisfaction rise"
      ],
      cols: ["Benefit", "Problem"],
      answer: [0, 1, 1, 0],
      why: "Participation improves communication and morale, but takes time and may produce targets that do not match the strategy unless reviewed.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1f-12", o: "d1f", type: "mc", marks: 2, diff: 3,
      stem: "Dev manages a division of Pallant Co. He takes part in setting his budget and his bonus is paid only if actual costs are below it. Which change to the scheme would BEST reduce his motive to build in slack?",
      options: [
        "Pay the bonus for accurate forecasts as well as for low costs",
        "Raise the bonus paid for beating the budget",
        "Stop involving him in setting the budget",
        "Base the bonus on the number of budget lines he is under"
      ],
      answer: 0,
      wrong: { 1: "A bigger reward for beating the budget strengthens the motive to pad it.", 2: "Imposing the budget removes slack but loses his knowledge and commitment.", 3: "Counting lines under budget still rewards padding them." },
      why: "If a manager is also rewarded for forecasting accurately, padding the budget costs him as well as helping him, so the motive for slack falls.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1f-13", o: "d1f", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following describes goal congruence in budgeting?",
      options: [
        "Every department's budget totals exactly the same amount of money",
        "Managers pursuing their own targets also serve the organisation's aims",
        "Budgets are set by the board without consultation",
        "Actual results always match the budget"
      ],
      answer: 1,
      wrong: { 0: "Equal budgets have nothing to do with aligned goals.", 2: "Imposed budgets may or may not bring goal congruence.", 3: "Results matching budget does not show that goals are aligned." },
      why: "Goal congruence exists when the targets and rewards that drive managers lead them to act in the organisation's best interests.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1f-14", o: "d1f", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a reason why participation in budgeting may fail to improve performance?",
      options: [
        "Managers may lack the skills to prepare budgets",
        "Managers' views may be ignored by senior management",
        "Managers may set easy targets to secure bonuses",
        "Managers may know more about their areas than the board"
      ],
      answer: 3,
      wrong: { 0: "A lack of skill undermines the value of managers' drafts.", 1: "Ignoring their views is pseudo-participation, which demotivates.", 2: "Easy targets built in for bonuses are budgetary slack." },
      why: "Managers' local knowledge is the main reason participation can help; the other three are ways it can go wrong.",
      rev: ["solve", "fact"]
    },
    // d1g: changing a budgeting system; budgeting in uncertainty
    {
      id: "d1g-01", o: "d1g", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are common difficulties in changing an organisation's budgeting system?",
      options: [
        "Managers resist a system that may cut their budgets",
        "Staff need training in the new methods",
        "The new system removes the need for any information",
        "Past budgets become more comparable with new ones",
        "Budgets no longer need approval"
      ],
      answer: [0, 1],
      wrong: { 2: "Any budgeting system needs information, often more than before.", 3: "A new system usually makes past budgets less comparable.", 4: "Budgets still need approval under a new system." },
      why: "A change of system meets resistance from those who may lose out and needs time, money and training before it works.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1g-02", o: "d1g", type: "mc", marks: 2, diff: 2,
      stem: "Brackenbury Co plans to move all departments from incremental to zero-based budgeting next year. Which step would MOST improve its chance of success?",
      options: [
        "Introduce it in all departments at once without notice",
        "Leave the reward system based on the old budgets",
        "Keep the change secret from department heads until it starts",
        "Pilot it in one department and train budget holders first"
      ],
      answer: 3,
      wrong: { 0: "A sudden, unexplained change invites resistance and mistakes.", 1: "Rewards tied to the old system work against the new one.", 2: "Secrecy fuels fear and resistance." },
      why: "A pilot shows how the system works and lets problems be fixed, and training gives budget holders the skills it needs.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1g-03", o: "d1g", type: "mc", marks: 2, diff: 2,
      stem: "Which method separates the part of a variance caused by an unrealistic budget from the part caused by performance?",
      options: [
        "Flexing the budget",
        "Incremental budgeting",
        "Planning and operational variances",
        "Activity-based budgeting"
      ],
      answer: 2,
      wrong: { 0: "Flexing adjusts for volume, but leaves price and other forecast errors in the variances.", 1: "Incremental budgeting is a way of building the budget, not of analysing variances.", 3: "Activity-based budgeting links overheads to drivers; it does not split variances." },
      why: "Planning variances show the effect of revising the original budget to what it should have been; operational variances compare actual with the revised budget.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1g-04", o: "d1g", type: "match", marks: 2, diff: 2,
      stem: "Kestrel Airways faces unpredictable fuel prices and demand. Does each of the following help its budgeting cope with this uncertainty?",
      rows: [
        "Preparing best, worst and most likely scenarios",
        "Fixing the budget for the year and refusing all revisions",
        "Updating the budget each quarter as a rolling budget",
        "Using last year's actual fuel cost with no adjustment"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "Scenarios and rolling updates prepare for and react to change. A fixed budget that cannot change, or last year's cost unadjusted, ignores the uncertainty.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1g-05", o: "d1g", type: "mc", marks: 2, diff: 1,
      stem: "When a budget is set a year ahead in a fast-changing environment, the main problem is that ________. Which words correctly complete this sentence?",
      options: [
        "the budget soon becomes out of date",
        "fixed costs become variable",
        "managers have too little to do",
        "the budget becomes more accurate over time"
      ],
      answer: 0,
      wrong: { 1: "Cost behaviour does not change because the budget is old.", 2: "Workload is not the problem; the plan's relevance is.", 3: "It becomes less accurate as conditions move away from its assumptions." },
      why: "Assumptions about prices, demand and costs stop holding, so targets become unfair and variances explain little.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1g-06", o: "d1g", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Flexing a budget removes all the effects of uncertainty from variance analysis. (2) Scenario planning prepares plans for several possible futures. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: flexing deals only with changes in volume, not prices or methods.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: scenario planning builds plans for different combinations of assumptions." },
      why: "Flexing adjusts for activity alone, so price or method changes still distort variances; scenario planning is one way to prepare for several outcomes.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1g-07", o: "d1g", type: "mc", marks: 2, diff: 3,
      stem: "Oliver, head of operations at Penhallick Co, opposes a move to activity-based budgeting. He says his department's budget has always been agreed easily. Which reason for resistance does this MOST suggest?",
      options: [
        "He lacks the information to prepare a budget",
        "He wants his targets to change more often",
        "He believes activity-based budgeting is cheaper",
        "He fears the new system will expose slack in his budget"
      ],
      answer: 3,
      wrong: { 0: "He already prepares budgets that are agreed easily.", 1: "Wanting more frequent changes would point to rolling budgets, not resistance.", 2: "Believing it cheaper would be a reason to support it." },
      why: "A manager whose budget is agreed easily may have slack in it; a system that links cost to activity would expose it, so he has reason to resist.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1g-08", o: "d1g", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are ways a budget system can be made better able to cope with an uncertain environment?",
      options: [
        "Using rolling forecasts updated each quarter",
        "Lengthening the budget period to three years",
        "Testing the budget with sensitivity analysis",
        "Removing all non-financial measures",
        "Basing every budget on last year's actual results"
      ],
      answer: [0, 2],
      wrong: { 1: "A longer fixed period would go out of date even more.", 3: "Non-financial measures often give earlier warning of change.", 4: "Last year's results reflect last year's conditions, not the new ones." },
      why: "Rolling forecasts keep plans current, and sensitivity analysis shows which assumptions matter most and how results move if they change.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1g-09", o: "d1g", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a cost of changing to a new budgeting system?",
      options: [
        "Training staff in the new methods",
        "Buying or changing budgeting software",
        "Running the old and new systems side by side for a time",
        "Removing the need for management time on budgets"
      ],
      answer: 3,
      wrong: { 0: "Training costs time and money.", 1: "New software is often needed.", 2: "Running two systems in parallel adds work during the change." },
      why: "A new system usually needs more management time, not less, at least during the change; the other three are its costs.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1g-10", o: "d1g", type: "mc", marks: 2, diff: 2,
      stem: "Halvorn Water Co's sales depend on rainfall, which it cannot predict. Its managers say they are judged against budgets that the weather makes meaningless. Which response BEST deals with their complaint?",
      options: [
        "Set tighter fixed budgets",
        "Revise the budget for the actual rainfall before judging performance",
        "Stop measuring performance until the year's rainfall is known",
        "Use last year's results as next year's budget"
      ],
      answer: 1,
      wrong: { 0: "Tighter fixed budgets would be even more affected by the weather.", 2: "Performance still needs measuring; the yardstick needs fixing.", 3: "Last year's weather will not repeat, so the problem stays." },
      why: "Judging managers against a budget revised for conditions outside their control, as with planning and operational variances, makes the comparison fair.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1g-11", o: "d1g", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about changing a budgeting system true or false?",
      rows: [
        "Support from senior management makes the change more likely to succeed.",
        "Resistance is most likely from those who may lose budget or status.",
        "Changing the system has no effect on how past and future budgets compare.",
        "The reward system should be left unchanged when the budgeting system changes."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Change needs support from the top and meets resistance from those with most to lose. It breaks comparability with past budgets, and rewards must be aligned with the new system.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1g-12", o: "d1g", type: "mc", marks: 2, diff: 3,
      stem: "Larch Fashion Co's product ranges change every season and demand depends on trends it cannot foresee. It currently sets one fixed budget a year. Which change would BEST suit its environment?",
      options: [
        "Move to zero-based budgeting, done once a year in the autumn",
        "Quarterly rolling budgets with demand scenarios",
        "Prepare the fixed budget earlier in the year",
        "Extend the fixed budget to cover two years"
      ],
      answer: 1,
      wrong: { 0: "Zero-based budgeting questions spending but is still fixed for the year.", 2: "Preparing it earlier makes it even more out of date.", 3: "A longer fixed budget suits stable conditions, not seasonal change." },
      why: "Rolling budgets update plans as each season's information arrives, and scenarios prepare for different levels of demand.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1g-13", o: "d1g", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following BEST explains why comparability can suffer when a company changes its budgeting system?",
      options: [
        "New-basis budgets do not compare directly with old ones",
        "The new system prevents actual results from being recorded",
        "Variances can no longer be calculated",
        "Inflation can no longer be allowed for"
      ],
      answer: 0,
      wrong: { 1: "Actual results are recorded as before.", 2: "Variances can still be calculated against the new budgets.", 3: "Any system can allow for inflation." },
      why: "If this year's budget is zero-based or activity-based and last year's was incremental, trends in budgeted figures partly reflect the change of method.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1g-14", o: "d1g", type: "mc", marks: 2, diff: 2,
      stem: "Tomasz is finance director of Ribbrel Engineering, whose largest customer may cancel its contract next year. Which approach to the budget BEST deals with this uncertainty?",
      options: [
        "Budget as if the contract will certainly continue for the year",
        "Budget both with and without the contract",
        "Leave the contract out of all planning until it is decided",
        "Budget sales at last year's level"
      ],
      answer: 1,
      wrong: { 0: "Assuming it continues leaves the firm unprepared if it is cancelled.", 2: "Ignoring it leaves the firm unprepared if it continues.", 3: "Last year's level ignores the risk entirely." },
      why: "Scenario planning prepares budgets for each likely outcome, so the firm knows in advance what it would do if the contract were lost or kept.",
      rev: ["solve", "fact"]
    },
    // d1h: ethics and sustainability in budgeting
    {
      id: "d1h-01", o: "d1h", type: "mc", marks: 2, diff: 1,
      stem: "A manager deliberately overstates the costs in her budget so that it is easy to meet. Which of ACCA's fundamental principles is she MOST clearly breaching?",
      options: ["Confidentiality", "Integrity", "Professional competence and due care", "Independence"],
      answer: 1,
      wrong: { 0: "Confidentiality concerns not disclosing information, which is not the issue here.", 2: "The problem is not a lack of skill or care but deliberate misstatement.", 3: "Independence is required of auditors and is not one of the five fundamental principles; the issue here is honesty." },
      why: "Integrity means being straightforward and honest. Padding a budget on purpose gives a misleading picture of expected costs.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1h-02", o: "d1h", type: "mr", marks: 2, diff: 2,
      stem: "The manager of Thornel Co's plant is paid a bonus for keeping costs within budget. Which TWO of the following actions he might take to meet the budget raise ethical concerns?",
      options: [
        "Postponing a required safety inspection",
        "Negotiating a lower price with a supplier",
        "Recording December invoices in January to keep them out of this year",
        "Reducing scrap by training operators",
        "Switching off machines when they are idle"
      ],
      answer: [0, 2],
      wrong: { 1: "Negotiating better prices is a genuine saving.", 3: "Less scrap through training is a real improvement.", 4: "Saving energy on idle machines is a real and sustainable saving." },
      why: "Delaying safety work puts people at risk, and moving costs into the next period misstates results; both meet the budget without real improvement.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1h-03", o: "d1h", type: "mc", marks: 2, diff: 2,
      stem: "In March, near the year end, the head of Wexmere Council's events team spends the rest of her budget on equipment the team does not need, so that next year's budget is not cut. What is this called?",
      options: ["Budgetary slack", "Zero-based budgeting", "Feed-forward control", "Spend it or lose it"],
      answer: 3,
      wrong: { 0: "Slack is padding the budget when it is set; this is spending at the end.", 1: "Zero-based budgeting is a way of building budgets that discourages this.", 2: "Feed-forward control acts on forecasts to meet a target, not to protect a budget." },
      why: "Spending what is left at the year end so that the next budget is not reduced wastes resources; incremental budgets in particular encourage it.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1h-04", o: "d1h", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about sustainability in budgeting true or false?",
      rows: [
        "Environmental costs such as waste disposal and emissions should be budgeted like other costs.",
        "Cutting maintenance to meet this year's budget can harm long-term sustainability.",
        "Non-financial targets have no place in a budget system.",
        "A budget that ignores future clean-up costs understates the true cost of operations."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "Environmental costs are real and should be planned. Short-term cuts shift costs into the future. Non-financial targets, such as emissions or safety, help keep budgets balanced.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1h-05", o: "d1h", type: "mc", marks: 2, diff: 2,
      stem: "Arjun, the management accountant at Dunvarrow Co, is told by the sales director to raise the sales forecast to a level he believes cannot be achieved, so that the bank will extend a loan. What should he do?",
      options: [
        "Raise the forecast, as the director is senior to him",
        "Raise the forecast but add a note saying it is optimistic",
        "Decline and explain that the forecast must reflect his honest view",
        "Ask the bank what forecast it would like to see"
      ],
      answer: 2,
      wrong: { 0: "Seniority does not override his duty of integrity and objectivity.", 1: "A note does not cure a figure he believes is false.", 3: "The forecast must reflect his own honest judgement, not what a lender wants." },
      why: "Integrity and objectivity require forecasts to be his honest view; he should refuse to mislead the bank and raise the matter through the proper channels.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1h-06", o: "d1h", type: "mc", marks: 2, diff: 1,
      stem: "Cutting training, research or maintenance to meet this year's profit budget at the expense of later years is an example of ________. Which word correctly completes this sentence?",
      options: ["short-termism", "goal congruence", "benchmarking", "participation"],
      answer: 0,
      wrong: { 1: "Goal congruence is when managers' actions serve the organisation's aims; this harms them.", 2: "Benchmarking compares performance with others.", 3: "Participation concerns who sets the budget." },
      why: "Short-termism puts this period's results before the organisation's long-term interests, often because targets and rewards look only at the current year.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1h-07", o: "d1h", type: "mc", marks: 2, diff: 2,
      stem: "Which change to Oldravel Co's budget system would BEST reduce the pressure on managers to cut environmental spending to meet cost targets?",
      options: [
        "Tighten the cost targets",
        "Budget environmental costs in a central account that no one manages",
        "Pay bonuses only on cost savings",
        "Add environmental targets to the measures managers are judged on"
      ],
      answer: 3,
      wrong: { 0: "Tighter cost targets increase the pressure to cut.", 1: "Costs nobody manages are not controlled and may be ignored.", 2: "Rewarding savings alone strengthens the motive to cut." },
      why: "If managers are judged on environmental results as well as cost, cutting environmental spending stops being a free way to meet targets.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1h-08", o: "d1h", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Budgetary slack is an ethical issue because it misleads the organisation about expected results. (2) Management accountants who prepare budgets are bound by ACCA's fundamental principles. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: ACCA members are bound by the principles in all their work.", 1: "Statement 1 is also correct: slack gives a false picture of expected results.", 3: "Both statements are correct." },
      why: "Slack misstates the plan and ties up resources, so it raises integrity issues, and ACCA members preparing budgets must follow the fundamental principles.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1h-09", o: "d1h", type: "mr", marks: 2, diff: 2,
      stem: "Fernvallow Co wants its budgets to support sustainable practices. Which TWO of the following would help?",
      options: [
        "Budget the cost of emissions and waste for each site",
        "Judge managers only on profit for the year",
        "Set targets for energy and water use alongside cost targets",
        "Leave decommissioning costs out until they are incurred",
        "Cut environmental training whenever costs are above budget"
      ],
      answer: [0, 2],
      wrong: { 1: "Profit alone encourages cutting sustainable spending.", 3: "Ignoring future costs understates the true cost of operating.", 4: "Cutting training to meet cost targets is short-termism." },
      why: "Budgeting environmental costs makes them visible and controllable, and non-financial resource targets balance purely financial ones.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1h-10", o: "d1h", type: "mc", marks: 2, diff: 3,
      stem: "Ruth, a divisional manager at Kenvarra Co, will receive a large bonus if this year's profit beats budget. In the last week of the year she offers customers big discounts to take next year's orders early. What is the main ethical concern?",
      options: [
        "The discounts will raise next year's profit",
        "She shifts profit between years for her bonus",
        "Customers should never be offered discounts",
        "The budget did not include enough sales for the final week"
      ],
      answer: 1,
      wrong: { 0: "Pulling orders forward lowers next year's sales, and the discounts reduce margin.", 2: "Discounts are normal; the problem is their purpose here.", 3: "The issue is her manipulation, not how the budget was set." },
      why: "Bringing sales forward with discounts shifts profit into this year, earns her bonus and costs the company margin, putting her interest above the organisation's.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1h-11", o: "d1h", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is the LEAST likely to reduce the temptation for managers to manipulate results against budget?",
      options: [
        "Using a mix of financial and non-financial targets",
        "Checking the timing of costs and sales at the year end",
        "Paying large bonuses for beating a single profit figure",
        "Judging results over more than one year"
      ],
      answer: 2,
      wrong: { 0: "Several measures make it harder to look good on one by harming another.", 1: "Reviewing year-end timing detects costs delayed or sales brought forward.", 3: "Longer horizons reduce the gain from shifting results between years." },
      why: "Large rewards tied to one figure increase the temptation to manipulate it; the other three reduce the gain or make manipulation easier to detect.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1h-12", o: "d1h", type: "match", marks: 2, diff: 2,
      stem: "Is each of these budgeting practices at Lowvarne Co ethically acceptable?",
      rows: [
        "Basing the sales forecast on the management accountant's honest best estimate",
        "Overstating labour costs by 10% so that the budget is always met",
        "Including expected environmental compliance costs in the plant budget",
        "Delaying a supplier's invoice to the next year to meet the cost budget"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "Honest forecasts and budgeting real compliance costs are proper. Padding labour costs and delaying invoices to meet a target misstate results.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1h-13", o: "d1h", type: "mc", marks: 2, diff: 2,
      stem: "Fairvane Mining's budget for a new quarry includes extraction costs but not the cost of restoring the land when the quarry closes in ten years. What is the main weakness?",
      options: [
        "The budget overstates the quarry's costs",
        "The budget understates cost and leaves it to the future",
        "Restoration costs are not the company's concern",
        "Extraction costs should be left out of the budget instead"
      ],
      answer: 1,
      wrong: { 0: "Leaving out a cost understates, not overstates, the total.", 2: "The company is responsible for the land it uses and often has a legal duty to restore it.", 3: "Extraction costs are a real cost of operating the quarry." },
      why: "Leaving out a known future cost makes the quarry look more profitable than it is and leaves the cost to later managers and other stakeholders.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1h-14", o: "d1h", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT one of ACCA's fundamental ethical principles?",
      options: ["Integrity", "Objectivity", "Profitability", "Confidentiality"],
      answer: 2,
      wrong: { 0: "Integrity is a fundamental principle.", 1: "Objectivity is a fundamental principle.", 3: "Confidentiality is a fundamental principle." },
      why: "The five fundamental principles are integrity, objectivity, professional competence and due care, confidentiality and professional behaviour. Profitability is not one.",
      rev: ["solve", "fact"]
    },
    // added 2026-11-24: production budgets, activity-based budgets and cases (Section A style)
    {
      id: "d1c-15", o: "d1c", type: "mr", marks: 2, diff: 2,
      stem: "Merrow Logistics Co runs three warehouses and budgets its overheads of $6.2m incrementally, in one pool. The board wants to change to activity-based budgeting. Merrow's systems record hours worked and pallets stored, but not the number of picks, deliveries or customer queries. Its managers are busy opening a fourth warehouse, and the head office costs include rent and directors' salaries. Which TWO of the following are difficulties Merrow is likely to face in introducing activity-based budgeting?",
      options: [
        "Systems must be set up to record driver volumes such as picks and queries, at a cost that must be justified by the benefit",
        "Activity-based budgeting can only be used by manufacturers, not by service businesses",
        "Head office rent and directors' salaries have no clear activity driver, so they must be shared out on an arbitrary basis",
        "Activity-based budgeting assumes that all overheads vary with the number of pallets stored",
        "Merrow would no longer be able to flex its overhead budget when activity changes"
      ],
      answer: [0, 2],
      wrong: { 1: "Activity-based budgeting suits service businesses too: warehousing has clear activities such as picking and delivering.", 3: "That is the single-driver view of traditional budgeting; activity-based budgeting uses a driver for each activity.", 4: "An activity-based budget can be flexed to the actual driver volumes, so flexing becomes more accurate, not impossible." },
      why: "Activity-based budgeting needs driver data Merrow does not collect, so new systems and staff time are needed and must pass a cost-benefit test; facility-level costs such as rent have no driver.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1d-16", o: "d1d", type: "num", marks: 2, diff: 1,
      stem: "Tressingham Co makes garden benches. Its sales budget for the second quarter is 8,400 benches and for the third quarter 9,600 benches. It holds finished benches equal to 15% of the next quarter's budgeted sales at the end of each quarter. At the start of the second quarter it expects to hold 1,300 finished benches. No work in progress is held. What is the production budget for the second quarter? Give your answer in benches.",
      answer: { value: 8540, dp: 0, unit: "benches" },
      steps: [
        "Closing inventory = 15% x 9,600 = 1,440 benches.",
        "Production = sales + closing inventory - opening inventory = 8,400 + 1,440 - 1,300 = 8,540 benches."
      ],
      why: "Production must cover the sales of the quarter and build the closing inventory wanted, less what is already held at the start.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1d-17", o: "d1d", type: "mc", marks: 2, diff: 2,
      stem: "Larchfield Co makes ceramic sinks. Next month it budgets to sell 12,000 sinks. It expects to hold 2,000 finished sinks at the start of the month and wants to hold 2,600 at the end. Inspection at the end of production rejects 4% of the sinks made, and rejected sinks are scrapped. How many sinks must Larchfield start making next month?",
      options: ["13,104 sinks", "11,875 sinks", "13,125 sinks", "12,600 sinks"],
      answer: 2,
      wrong: {
        0: "This adds 4% to the good output needed; rejects are 4% of the sinks made, so divide by 0.96.",
        1: "This deducts the closing inventory and adds the opening inventory, the wrong way round.",
        3: "These are the good sinks needed; 4% of the sinks made will be rejected, so more must be started."
      },
      why: "Good sinks needed = 12,000 + 2,600 - 2,000 = 12,600. Only 96% of sinks made pass inspection, so 12,600 ÷ 0.96 = 13,125 must be made.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1d-18", o: "d1d", type: "mc", marks: 2, diff: 2,
      stem: "Ashwell Toys Co budgets to sell 8,400 toy trucks next quarter. Finished trucks held will fall from 1,000 at the start of the quarter to 600 at the end. Each truck uses 3 kg of plastic, which costs $2.50 a kg. Plastic held will fall from 5,000 kg to 4,200 kg over the quarter. What is the budgeted cost of plastic purchases for the quarter?",
      options: ["$60,000", "$62,000", "$61,000", "$58,000"],
      answer: 3,
      wrong: {
        0: "This is the cost of the plastic used in production; it ignores the fall in plastic held.",
        1: "This adds the opening plastic inventory and deducts the closing, the wrong way round.",
        2: "This bases plastic use on the 8,400 trucks sold, not the 8,000 trucks made."
      },
      why: "Production = 8,400 + 600 - 1,000 = 8,000 trucks, using 24,000 kg. Purchases = 24,000 + 4,200 - 5,000 = 23,200 kg x $2.50 = $58,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d1d-19", o: "d1d", type: "num", marks: 2, diff: 2,
      stem: "Ostrel Co budgets its purchasing department by activity. The cost driver is the number of purchase orders. Next year there is a 40% chance of 1,800 orders and a 60% chance of 2,300 orders, depending on whether a large contract is won. This year each order cost $45 to process, and this rate is expected to rise by 4%. The department also has a fixed cost of $38,000 a year, which will not change. Using the expected number of orders, what is the purchasing budget for next year? Give your answer to the nearest $.",
      answer: { value: 136280, dp: 0, unit: "$" },
      steps: [
        "Expected orders = 0.4 x 1,800 + 0.6 x 2,300 = 720 + 1,380 = 2,100.",
        "Cost per order = $45 x 1.04 = $46.80.",
        "Budget = 2,100 x $46.80 + $38,000 = $98,280 + $38,000 = $136,280."
      ],
      why: "An activity-based budget is driver volume x cost per driver, plus the activity's fixed cost; the driver volume here is an expected value and the rate is inflated first.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: [
    {
      id: "mtq-d1-01", area: "d", o: ["d1c", "d1d"],
      scenario: "Calverholt Co makes one product. Its fixed budget for March was set for 15,000 units, but only 13,500 units were made and sold because a large customer delayed an order. Materials and labour are variable costs. Power is semi-variable: the budget would have been $40,000 at 10,000 units. The production manager says the report below shows that his department controlled costs well in March.",
      table: { caption: "Calverholt Co: March", head: ["Item", "Fixed budget ($)", "Actual ($)"], rows: [["Units", "15,000", "13,500"], ["Revenue", "900,000", "823,500"], ["Materials", "(270,000)", "(247,000)"], ["Labour", "(180,000)", "(166,000)"], ["Power", "(48,000)", "(46,200)"], ["Fixed overheads", "(210,000)", "(214,000)"], ["Profit", "192,000", "150,300"]] },
      items: [
        {
          id: "mtq-d1-01-1", type: "num", marks: 2, diff: 2,
          stem: "What is the flexed budget cost of power for March? Give your answer to the nearest $.",
          answer: { value: 45600, dp: 0, unit: "$" },
          steps: [
            "Variable rate = ($48,000 - $40,000) ÷ (15,000 - 10,000) = $1.60 a unit.",
            "Fixed part = $48,000 - $1.60 x 15,000 = $24,000.",
            "Flexed = $24,000 + $1.60 x 13,500 = $45,600."
          ],
          why: "A semi-variable cost is split first; only its variable part changes with output.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d1-01-2", type: "num", marks: 2, diff: 2,
          stem: "What is the flexed budget profit for March? Give your answer to the nearest $.",
          answer: { value: 149400, dp: 0, unit: "$" },
          steps: [
            "Revenue = $60 x 13,500 = $810,000.",
            "Materials = $18 x 13,500 = $243,000; labour = $12 x 13,500 = $162,000.",
            "Power = $45,600; fixed overheads = $210,000.",
            "Profit = $810,000 - $243,000 - $162,000 - $45,600 - $210,000 = $149,400."
          ],
          why: "The flexed budget applies budgeted prices and costs to the actual 13,500 units, with fixed overheads as budgeted.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d1-01-3", type: "mc", marks: 2, diff: 2,
          stem: "What is the materials cost variance for March when actual cost is compared with the flexed budget?",
          options: ["$23,000 favourable", "$4,000 adverse", "$4,000 favourable", "$23,000 adverse"],
          answer: 1,
          wrong: { 0: "This compares actual with the fixed budget, where the saving is due to lower output.", 2: "Actual $247,000 is above the flexed $243,000, so the variance is adverse.", 3: "Against the fixed budget the difference is favourable, and the flexed budget is the fair comparison." },
          why: "Flexed materials = $18 x 13,500 = $243,000. Actual $247,000 is $4,000 more, an adverse variance.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d1-01-4", type: "match", marks: 2, diff: 3,
          stem: "Are the following statements about Calverholt's results for March true or false?",
          rows: [
            "Most of the fall in profit against the fixed budget is due to the lower volume.",
            "Actual profit was below the flexed budget profit.",
            "The selling price variance is $13,500 favourable.",
            "Compared with the flexed budget, labour shows a favourable cost variance."
          ],
          cols: ["True", "False"],
          answer: [0, 1, 0, 1],
          why: "The flexed profit ($149,400) is $42,600 below the fixed budget, all from volume; actual ($150,300) is $900 above it. Price: $823,500 - $810,000 = $13,500 F. Labour cost $166,000 against a flexed $162,000: $4,000 adverse.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d1-01-5", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO of the following explain why the production manager's claim is not supported by his report?",
          options: [
            "The report compares costs for 13,500 units with a budget for 15,000 units",
            "Fixed overheads should have been flexed down to 13,500 units",
            "Against a flexed budget, materials, labour and power all cost more than they should",
            "The report should show actual results at budgeted prices only",
            "Revenue should be left out of a cost report"
          ],
          answer: [0, 2],
          wrong: { 1: "Fixed overheads stay at the budgeted amount when a budget is flexed.", 3: "Actual results are shown at actual prices; the flexed budget uses budgeted ones.", 4: "Whether revenue is shown does not affect the judgement of cost control." },
          why: "The fixed budget makes every cost look under budget only because output fell. Flexed, materials ($4,000), labour ($4,000) and power ($600) are all adverse.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    },
    {
      id: "mtq-d1-02", area: "d", o: ["d1b", "d1e", "d1f", "d1g"],
      scenario: "Quorley Systems Co provides IT services. Each autumn the board sets every division's budget for the coming year as this year's budget plus 3%, with no discussion. Divisional managers complain that their markets change so fast that the budget is out of date by the spring, and that targets ignore what they know about their customers. When they are asked for figures, they argue for low targets because their bonuses depend on beating the budget. Central support costs have grown every year for a decade without review. The new chief executive, Marisol, wants a system that reacts to change, uses managers' knowledge and stops the yearly argument over targets. Several long-serving managers have said they are worried about any change.",
      items: [
        {
          id: "mtq-d1-02-1", type: "mc", marks: 2, diff: 1,
          stem: "Which of the following describes Quorley's current budgeting system?",
          options: [
            "Bottom-up and zero-based",
            "Top-down and rolling",
            "Top-down and incremental",
            "Bottom-up and incremental"
          ],
          answer: 2,
          wrong: { 0: "Managers have no say and budgets build on this year's, so it is neither bottom-up nor zero-based.", 1: "The budget is set once a year, not rolled forward each period.", 3: "The board sets the budgets without discussion, so it is not bottom-up." },
          why: "Budgets imposed by the board are top-down, and this year's budget plus 3% is incremental.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d1-02-2", type: "match", marks: 2, diff: 2,
          stem: "Match each of Quorley's problems to the approach that BEST addresses it.",
          rows: [
            "The budget is out of date by the spring",
            "Central support costs have grown for years without review",
            "Managers argue for low targets to earn bonuses"
          ],
          cols: ["Rolling budgets", "Zero-based budgeting", "Relative targets"],
          answer: [0, 1, 2],
          why: "Rolling budgets keep plans current; zero-based budgeting makes each support cost justify itself; relative targets judged after the event remove the gain from arguing for a low fixed figure.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d1-02-3", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO benefits could Quorley expect from involving divisional managers in setting their budgets?",
          options: [
            "Budgets would use managers' knowledge of their customers",
            "The budget round would take less time",
            "Managers would be more committed to their targets",
            "Budgetary slack would disappear",
            "Targets would automatically match the strategy"
          ],
          answer: [0, 2],
          wrong: { 1: "Participation takes longer, as budgets are drafted and negotiated.", 3: "With bonuses tied to beating the budget, participation makes slack more likely, not less.", 4: "Managers' figures still need review against the strategy." },
          why: "Participation brings in local knowledge and builds ownership; it does not by itself remove slack or speed things up.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d1-02-4", type: "mc", marks: 2, diff: 2,
          stem: "If Quorley adopts beyond budgeting, how would a division's performance be judged?",
          options: [
            "Against this year's budget plus 3%",
            "Against a fixed target the manager agrees in the autumn",
            "Against peers and benchmarks, after the period",
            "Against the budget set by the board"
          ],
          answer: 2,
          wrong: { 0: "That is the current incremental budget, which the model would replace.", 1: "Fixed targets agreed in advance are what beyond budgeting removes.", 3: "Beyond budgeting devolves decisions and drops the board's fixed budget." },
          why: "Beyond budgeting uses relative targets and judges performance after the event, so there is no fixed figure to argue over.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d1-02-5", type: "mc", marks: 2, diff: 2,
          stem: "Which action by Marisol is MOST likely to reduce the long-serving managers' resistance to a new budgeting system?",
          options: [
            "Introduce the new system across all divisions at once next month",
            "Explain why, train managers and pilot it in one division",
            "Keep the present bonus scheme tied to beating a fixed budget",
            "Replace the long-serving managers before making the change"
          ],
          answer: 1,
          wrong: { 0: "A sudden change without preparation increases fear and mistakes.", 2: "A bonus tied to the old fixed budget works against the new system.", 3: "Replacing experienced managers loses their knowledge and is not needed to manage change." },
          why: "Resistance falls when people understand why the change is made, have the skills it needs and can see it work in a pilot first.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    },
    {
      id: "mtq-d1-03", area: "d", o: ["d1c", "d1d"],
      scenario: "Ravenmoor Ceramics Co makes one product, a pack of floor tiles, and is preparing its functional budgets for 20X7. Demand is the factor that limits its output: the factory could make more packs than it can sell. The sales budget by quarter is below. At the end of each quarter Ravenmoor wants to hold finished packs equal to 20% of the next quarter's budgeted sales. It expects to hold only 3,400 finished packs at the start of 20X7, because a large order was brought forward into December. Each pack uses 5 kg of clay, bought at $0.80 a kg, and at the end of each quarter Ravenmoor holds clay equal to 10% of the next quarter's production needs. Each pack takes 0.25 direct labour hours. Labour is paid $18 an hour, and experience shows that 10% of the hours paid are idle time, while moulds are changed. The production director, Ffion, has asked the management accountant to bring the purchasing department's costs into the budget on an activity basis this year, as overheads have grown faster than output.",
      table: { caption: "Ravenmoor Ceramics Co: sales budget", head: ["Quarter", "Sales (packs)"], rows: [["Quarter 1, 20X7", "18,000"], ["Quarter 2, 20X7", "22,000"], ["Quarter 3, 20X7", "26,000"], ["Quarter 4, 20X7", "20,000"], ["Quarter 1, 20X8", "19,000"]] },
      items: [
        {
          id: "mtq-d1-03-1", type: "num", marks: 2, diff: 1,
          stem: "What is the production budget for quarter 1 of 20X7? Give your answer in packs.",
          answer: { value: 19000, dp: 0, unit: "packs" },
          steps: [
            "Closing inventory = 20% x 22,000 = 4,400 packs.",
            "Production = 18,000 + 4,400 - 3,400 = 19,000 packs."
          ],
          why: "Production = sales + closing inventory - opening inventory; the opening inventory is the 3,400 packs expected, not 20% of quarter 1 sales.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d1-03-2", type: "num", marks: 2, diff: 2,
          stem: "Budgeted production is 22,800 packs in quarter 2 and 24,800 packs in quarter 3. What is the budgeted cost of clay purchases for quarter 2? Give your answer to the nearest $.",
          answer: { value: 92000, dp: 0, unit: "$" },
          steps: [
            "Clay used in quarter 2 = 22,800 x 5 = 114,000 kg.",
            "Opening clay = 10% x 114,000 = 11,400 kg; closing clay = 10% x (24,800 x 5) = 12,400 kg.",
            "Purchases = 114,000 + 12,400 - 11,400 = 115,000 kg x $0.80 = $92,000."
          ],
          why: "Clay held at the start of quarter 2 is 10% of quarter 2's needs, and at the end 10% of quarter 3's, so purchases are usage plus the rise in clay held.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d1-03-3", type: "mc", marks: 2, diff: 2,
          stem: "Budgeted production for quarter 3 is 24,800 packs. What is the budgeted direct labour cost for quarter 3?",
          options: ["$111,600", "$124,000", "$122,760", "$100,440"],
          answer: 1,
          wrong: {
            0: "This pays only the productive hours; the idle hours are paid too.",
            2: "This adds 10% to the productive hours, but idle time is 10% of the hours paid, so divide by 0.9.",
            3: "This deducts the idle time instead of paying for it."
          },
          why: "Productive hours = 24,800 x 0.25 = 6,200. These are 90% of the hours paid: 6,200 ÷ 0.9 = 6,888.9 hours x $18 = $124,000.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d1-03-4", type: "mc", marks: 2, diff: 2,
          stem: "The purchasing department's cost driver is the number of purchase orders. Each order costs $64 to process this year, and the rate is expected to rise by 5% in 20X7. The department also has a fixed cost of $30,000. If a new clay supplier is used, there will be 2,000 orders (probability 0.7); if not, 2,600 orders (probability 0.3). Using the expected number of orders, what is the purchasing budget for 20X7?",
          options: ["$169,520", "$164,400", "$146,496", "$176,496"],
          answer: 3,
          wrong: {
            0: "This leaves the cost per order at this year's $64.",
            1: "This uses the most likely 2,000 orders rather than the expected number.",
            2: "This leaves out the department's fixed cost of $30,000."
          },
          why: "Expected orders = 0.7 x 2,000 + 0.3 x 2,600 = 2,180. Rate = $64 x 1.05 = $67.20. Budget = 2,180 x $67.20 + $30,000 = $176,496.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d1-03-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Ravenmoor's budgets true or false?",
          rows: [
            "Because demand limits output, the sales budget must be prepared before the production budget.",
            "Raising the inventory policy to 25% of next quarter's sales would raise quarter 1 production by 1,100 packs.",
            "Quarter 1 production is lower than quarter 1 sales because of the low opening inventory.",
            "Expected idle time should be left out of the labour cost budget, as no packs are made in it."
          ],
          cols: ["True", "False"],
          answer: [0, 0, 1, 1],
          why: "Sales is the principal budget factor, so it comes first. A further 5% of 22,000 = 1,100 packs. Production (19,000) is above sales (18,000), as inventory is built up. Idle time is paid, so it is budgeted.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ],
  cr: [
    {
      id: "cr-d1-01", area: "d", o: ["d1b", "d1c", "d1d", "d1f", "d1g"],
      scenario: "Quillon Appliances Co makes kitchen appliances. Its budgets are set by the board: each support department's budget is the current year's budget plus 4%, and production has a fixed annual budget prepared in October. The new finance director, Leah, has made three proposals for next year. (1) Zero-based budgeting for the marketing department. Marketing's budget this year is $1,250,000, and for the last three years the department has spent heavily in December, booking advertising it did not plan, 'so that the budget is not cut'. The marketing manager, Owen, has prepared the decision packages below; his team took three weeks to do so. He is worried that his team of eight will be reduced. Package A is the base package and must be funded. A discretionary package is to be funded only if its expected extra contribution next year exceeds its cost. (2) A quarterly rolling budget for production. Last year material prices changed sharply twice and the October budget was badly out of date by March. Under the proposal, each new quarter would be budgeted from the latest actual volume, adjusted for growth and expected price changes. In the first quarter of 20X7 production was 42,000 units. For the first quarter of 20X8, volume is expected to be 5% higher, variable production cost of $36 a unit is expected to rise by 3%, and fixed production overhead of $410,000 a quarter by 2%. (3) Department heads to draft their own budgets, which would then be negotiated with the board. Their bonuses are paid for spending less than budget. Several department heads have said that the board's figures ignore what is happening in their areas.",
      table: { caption: "Marketing department: decision packages for next year", head: ["Package", "Cost ($)", "Expected extra contribution ($)"], rows: [["A Core brand team (base)", "520,000", "–"], ["B Digital advertising", "310,000", "620,000"], ["C Trade fairs", "180,000", "198,000"], ["D Printed catalogue", "140,000", "126,000"], ["E Customer loyalty scheme", "220,000", "374,000"], ["F Sports sponsorship", "160,000", "152,000"]] },
      items: [
        {
          id: "cr-d1-01-1", type: "fill", marks: 6, diff: 2, unit: "$",
          stem: "Complete the marketing budget for next year under the present incremental method and under zero-based budgeting, applying the rule for discretionary packages.",
          lines: [
            { t: "Incremental budget: this year's budget plus 4% ($)", gap: { value: 1300000, dp: 0 } },
            { t: "Zero-based budget", head: true },
            { t: "A Core brand team (base package) ($)", v: 520000 },
            { t: "B Digital advertising", gap: { choose: ["Fund", "Do not fund"], answer: 0 } },
            { t: "C Trade fairs", gap: { choose: ["Fund", "Do not fund"], answer: 0 } },
            { t: "D Printed catalogue", gap: { choose: ["Fund", "Do not fund"], answer: 1 } },
            { t: "E Customer loyalty scheme", gap: { choose: ["Fund", "Do not fund"], answer: 0 } },
            { t: "F Sports sponsorship", gap: { choose: ["Fund", "Do not fund"], answer: 1 } },
            { t: "Zero-based marketing budget ($)", gap: { value: 1230000, dp: 0 }, total: true },
            { t: "Saving against the incremental budget ($)", gap: { value: 70000, dp: 0 } },
            { t: "Expected extra contribution from the funded discretionary packages ($)", gap: { value: 1192000, dp: 0 } }
          ],
          steps: [
            "Incremental budget = $1,250,000 x 1.04 = $1,300,000.",
            "B: $620,000 > $310,000, fund. C: $198,000 > $180,000, fund. D: $126,000 < $140,000, do not fund. E: $374,000 > $220,000, fund. F: $152,000 < $160,000, do not fund.",
            "Zero-based budget = $520,000 + $310,000 + $180,000 + $220,000 = $1,230,000.",
            "Saving = $1,300,000 - $1,230,000 = $70,000.",
            "Expected extra contribution = $620,000 + $198,000 + $374,000 = $1,192,000."
          ],
          why: "Zero-based budgeting funds the base package and then each discretionary package whose benefit exceeds its cost; the catalogue and sponsorship cost more than they bring in.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-d1-01-2", type: "num", marks: 2, diff: 2,
          stem: "Calculate the total production cost (variable cost plus fixed production overhead) to be budgeted for the first quarter of 20X8 under the proposed rolling budget. Give your answer to the nearest $.",
          answer: { value: 2053428, dp: 0, unit: "$" },
          steps: [
            "Volume = 42,000 x 1.05 = 44,100 units.",
            "Variable cost per unit = $36 x 1.03 = $37.08; variable cost = 44,100 x $37.08 = $1,635,228.",
            "Fixed overhead = $410,000 x 1.02 = $418,200.",
            "Total = $1,635,228 + $418,200 = $2,053,428."
          ],
          why: "The new quarter is built from the latest actual volume, adjusted for growth, with each cost adjusted for its expected price change.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-d1-01-3", type: "write", marks: 7, diff: 2,
          stem: "Evaluate the proposal to use zero-based budgeting for Quillon's marketing department, using your figures from task 1 where relevant.",
          guide: [
            { p: "Zero-based budgeting questions every activity: here it funds $1,230,000 against $1,300,000 under the incremental method, a saving of $70,000 (credit correct reasoning on the learner's own task 1 figures).", m: 1 },
            { p: "It drops the catalogue and sponsorship, which cost more than the contribution they are expected to bring in, so resources go to the packages that add most value.", m: 1 },
            { p: "It suits marketing because the spend is discretionary and can be varied, unlike committed production costs.", m: 1 },
            { p: "It should stop the December 'spend it or lose it' behaviour, since next year's budget no longer builds on this year's spending.", m: 1 },
            { p: "It makes Owen and his team think about what each activity achieves and other ways of doing it, which may improve planning.", m: 1 },
            { p: "It is time-consuming: preparing the packages took the team three weeks, and the board must review and rank them every year.", m: 1 },
            { p: "The contributions expected from each package are estimates, often hard to measure for marketing; the decision depends on how reliable they are (trade fairs pass by only $18,000, 10% of cost).", m: 1 },
            { p: "Packages are judged one at a time, but they may depend on each other (the catalogue may support the loyalty scheme or trade fairs), so dropping one may cut another's contribution.", m: 1 },
            { p: "The rule looks only at next year's contribution, so packages with long-term benefits, such as building the brand through sponsorship, may be cut too readily.", m: 1 },
            { p: "Owen fears for his team's jobs; zero-based budgeting can feel threatening, causing resistance or inflated estimates of benefit.", m: 1 },
            { p: "Managers need skills and training to prepare decision packages well.", m: 1 },
            { p: "The base package A ($520,000) is funded without question; it should itself be challenged to find the true minimum.", m: 1 },
            { p: "A balanced view: use zero-based budgeting for marketing, perhaps every few years or in rotation with incremental budgets between, and check the contribution estimates.", m: 1 }
          ],
          model: "Zero-based budgeting would make the marketing department justify each activity from nil rather than adding 4% to this year's budget. On Owen's packages it funds the core team, digital advertising, trade fairs and the loyalty scheme, a budget of $1,230,000 against $1,300,000 under the present method, saving $70,000. It drops the printed catalogue and the sponsorship, each of which is expected to bring in less contribution than it costs, so money goes to the activities that add most value. Marketing is a good area for the method because its spend is discretionary and can be changed, unlike production costs that follow output. It should also end the December spending to protect the budget, because next year's budget would no longer be based on this year's spending, and it makes the team think about what each activity achieves and whether it could be done another way.\n\nThere are drawbacks. The method is time-consuming: the packages took three weeks to prepare, and the board must review and rank them each year. The decisions rest on the expected contributions, which for marketing are hard to estimate; trade fairs pass the rule by only $18,000, so a small change in that estimate or the sponsorship estimate would change the result. Each package is also judged on its own, although they may depend on each other: the catalogue may support the loyalty scheme, so dropping it could reduce another package's contribution. The funding rule looks only at next year's contribution, so activities whose benefits come later, such as sponsorship that builds the brand, may be cut when they are worth keeping. Owen is worried about his team's jobs, and that fear may lead to resistance or to optimistic estimates. Managers need training to prepare good packages, and the base package should be challenged too.\n\nOn balance, zero-based budgeting suits the marketing department and should be adopted, but its estimates must be checked, longer-term benefits allowed for, and it may be best carried out every few years, with incremental budgets in between, to limit the cost.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-d1-01-4", type: "write", marks: 5, diff: 2,
          stem: "Discuss the proposals to move production to a quarterly rolling budget and to let department heads draft their own budgets.",
          guide: [
            { p: "A rolling budget suits production because material prices change sharply and the October budget was out of date by March; updating each quarter keeps targets realistic.", m: 1 },
            { p: "It keeps managers planning a full year ahead and builds the latest actual results into each new quarter (as in task 2).", m: 1 },
            { p: "It takes more time and effort each quarter and needs good forecasting systems.", m: 1 },
            { p: "Moving targets can blur accountability and weaken motivation unless appraisal is designed for it.", m: 1 },
            { p: "Building each quarter from the latest actual volume can roll forward that quarter's inefficiencies, so the base and the growth and price assumptions still need challenge.", m: 1 },
            { p: "Letting department heads draft budgets uses their knowledge of their areas, which they say the board ignores.", m: 1 },
            { p: "Heads who help set their budgets are more committed to the targets, and morale and communication improve.", m: 1 },
            { p: "Because bonuses are paid for spending less than budget, heads have a motive to pad their budgets (slack); drafts must be challenged and the bonus scheme reviewed.", m: 1 },
            { p: "Participation takes longer, and drafts may not fit the board's strategy, so the negotiation stage with the board is essential.", m: 1 },
            { p: "If heads are asked but then overruled without discussion (pseudo-participation), morale may fall further than under the present system.", m: 1 },
            { p: "Some heads may lack the skills to prepare budgets, so training and guidance would be needed.", m: 1 }
          ],
          model: "A quarterly rolling budget suits Quillon's production. Material prices have changed sharply and the October budget was out of date by March, so a budget updated each quarter, built from the latest actual volume and expected prices, would keep production targets realistic and keep managers planning a year ahead. The cost is more work each quarter and the need for good information systems, and managers may find targets that keep moving less clear for judging their performance, so appraisal should allow for this. Basing each quarter on the latest actual volume also risks rolling forward any inefficiency in that quarter, so the base still needs challenge.\n\nLetting department heads draft their budgets would use their knowledge of their own areas, which they feel the board ignores, and should raise their commitment to the targets. However, their bonuses are paid for spending less than budget, which gives them a reason to build slack into their drafts. The board should challenge the drafts against past results and benchmarks and consider rewarding accurate budgets as well as savings. Some heads may need training to prepare budgets. Participation takes longer, and drafts may not fit the board's plans, so a real negotiation stage is needed; if the heads' views are then ignored, the result may be worse than the present system.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    },
    {
      id: "cr-d1-02", area: "d", o: ["d1c", "d1d"],
      scenario: "Wexcombe Components Co makes two precision parts, the Alpha and the Beta, in one factory. At present its production overheads are budgeted incrementally: this year's overhead budget for purchasing, machine set-ups and quality inspection is $268,000, and next year's would be this figure plus an allowance for inflation, absorbed into products on direct labour hours, the only activity its costing system records. The new finance director, Tomasz, believes that overheads are driven by batches and orders rather than labour hours, and wants to prepare next year's budget for these three activities on an activity basis. He has gathered the following information. Next year Wexcombe plans to make 24,000 Alphas in batches of 400 and 9,000 Betas in batches of 120. Each batch needs one machine set-up. This year each set-up cost $820, and set-up costs are expected to rise by 5%. The purchasing department's cost driver is the number of purchase orders, which depends on how many suppliers Wexcombe uses next year: there is a 30% chance of 1,200 orders, a 50% chance of 1,500 orders and a 20% chance of 2,000 orders. This year each order cost $58 to process, and this rate is expected to rise by 3%. Every Alpha batch is inspected once, and every Beta batch twice because of its tighter tolerances. Inspection cost is semi-variable. In the busiest month of the last two years, at an annual rate of 240 inspections, its cost was equivalent to $82,000 a year; in the quietest month, at an annual rate of 120 inspections, $52,000 a year (both at this year's prices). All inspection costs are expected to rise by 4% next year. The production manager, Delyth, has doubts: 'We tried something like this five years ago, and it took months of everyone's time and told us nothing new.' Wexcombe's managers are paid a bonus for keeping overheads within budget.",
      items: [
        {
          id: "cr-d1-02-1", type: "fill", marks: 14, diff: 2, unit: "as each line says",
          stem: "Complete the activity-based budget for Wexcombe's purchasing, set-up and inspection activities for next year. Give each figure in the unit and to the rounding its line states: some lines are numbers of orders, batches or inspections, some are $ and one is a %.",
          lines: [
            { t: "Purchasing", head: true },
            { t: "Expected number of purchase orders (number)", gap: { value: 1510, dp: 0 } },
            { t: "Cost per purchase order next year ($, two decimal places)", gap: { value: 59.74, dp: 2 } },
            { t: "Purchasing budget ($, nearest $)", gap: { value: 90207, dp: 0 } },
            { t: "Machine set-ups", head: true },
            { t: "Alpha batches (number)", gap: { value: 60, dp: 0 } },
            { t: "Beta batches (number)", gap: { value: 75, dp: 0 } },
            { t: "Total set-ups (number)", gap: { value: 135, dp: 0 } },
            { t: "Cost per set-up next year ($, nearest $)", gap: { value: 861, dp: 0 } },
            { t: "Set-up budget ($, nearest $)", gap: { value: 116235, dp: 0 } },
            { t: "Quality inspection", head: true },
            { t: "Inspections next year (number)", gap: { value: 210, dp: 0 } },
            { t: "Variable cost per inspection at this year's prices ($, nearest $)", gap: { value: 250, dp: 0 } },
            { t: "Fixed cost of inspection at this year's prices ($, nearest $)", gap: { value: 22000, dp: 0 } },
            { t: "Inspection budget next year ($, nearest $)", gap: { value: 77480, dp: 0 } },
            { t: "Total activity-based budget for the three activities ($, nearest $)", gap: { value: 283922, dp: 0 }, total: true },
            { t: "Increase over this year's budget of $268,000 (%, one decimal place)", gap: { value: 5.9, dp: 1 } }
          ],
          steps: [
            "Expected orders = 0.3 x 1,200 + 0.5 x 1,500 + 0.2 x 2,000 = 360 + 750 + 400 = 1,510.",
            "Cost per order = $58 x 1.03 = $59.74; purchasing budget = 1,510 x $59.74 = $90,207.40, so $90,207.",
            "Alpha batches = 24,000 ÷ 400 = 60; Beta batches = 9,000 ÷ 120 = 75; set-ups = 60 + 75 = 135.",
            "Cost per set-up = $820 x 1.05 = $861; set-up budget = 135 x $861 = $116,235.",
            "Inspections = 60 x 1 + 75 x 2 = 210.",
            "High-low: variable cost = ($82,000 - $52,000) ÷ (240 - 120) = $250 an inspection; fixed = $52,000 - 120 x $250 = $22,000.",
            "Inspection budget = ($22,000 + 210 x $250) x 1.04 = $74,500 x 1.04 = $77,480.",
            "Total = $90,207.40 + $116,235 + $77,480 = $283,922.40, so $283,922.",
            "Increase = ($283,922.40 - $268,000) ÷ $268,000 = 5.94%, so 5.9%."
          ],
          why: "Each activity is budgeted as driver volume x cost per driver: orders as an expected value, set-ups from batches, and the semi-variable inspection cost split by high-low, all inflated. Read each line's unit: a $ line takes dollars, the last line a %.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-d1-02-2", type: "write", marks: 6, diff: 2,
          stem: "Discuss the difficulties Wexcombe Components Co may face in introducing activity-based budgeting.",
          guide: [
            { p: "Implementing it costs time and money: new systems must record orders, set-ups and inspections by product, and Delyth says the last attempt took months of everyone's time; the benefit of better overhead control must exceed this cost (cost-benefit).", m: 1 },
            { p: "Data: the present system records only labour hours, so past data on driver volumes and activity costs is missing and must be gathered before reliable rates can be set.", m: 1 },
            { p: "Choosing drivers is hard: some activities have several drivers (inspection time depends on the tolerance of the part as well as the number of inspections), and some overheads such as factory rent have no clear driver and are still shared out arbitrarily.", m: 1 },
            { p: "Driver volumes are uncertain: 1,510 orders is an expected value that will not actually occur (the outcome is 1,200, 1,500 or 2,000), so the purchasing budget will be wrong whichever happens.", m: 1 },
            { p: "The high-low split uses only two observations, which may be unusual months, and assumes costs are linear; inflation of 3% to 5% is assumed to apply evenly to each rate.", m: 1 },
            { p: "Resistance: managers used to labour-hour budgets, like Delyth, may doubt its value after the earlier attempt; training and clear explanation are needed.", m: 1 },
            { p: "Accountability: activities such as purchasing serve several departments, so it may be unclear which manager is responsible for each activity's cost, which matters because bonuses depend on keeping within budget.", m: 1 },
            { p: "Behaviour: managers judged on activity costs may cut driver volumes in harmful ways, such as larger batches to save set-ups, which raises inventory, or fewer inspections, which risks quality.", m: 1 },
            { p: "The three activities total about $284,000; if overheads are a small part of Wexcombe's costs, the gain in accuracy may not justify the effort.", m: 1 },
            { p: "Benefit for balance: the activity-based budget is $15,922 (5.9%) above this year's $268,000, more than the 3% to 5% inflation an incremental budget would add, which suggests that the incremental method understates the overheads caused by more batches and orders, so the new method may be worth its cost.", m: 1 }
          ],
          model: "The main difficulty is cost. Activity-based budgeting needs records of each activity's driver volumes, such as purchase orders, set-ups and inspections by product, but Wexcombe's system records only labour hours. New systems and staff time are needed to gather this data, and Delyth says the last attempt took months of everyone's time. The method is worth adopting only if the benefit of better planning and control of overheads exceeds this cost.\n\nChoosing drivers is also hard. Inspection cost may depend on the tolerances of each part as well as the number of inspections, and some overheads, such as factory rent, have no clear driver and would still be shared out arbitrarily. The figures themselves are uncertain: the 1,510 orders is an expected value that cannot actually happen, since the outcome will be 1,200, 1,500 or 2,000 orders, and the inspection cost split rests on only two months' data and assumes a straight-line cost.\n\nPeople may resist. Delyth already doubts the method after the earlier attempt, so managers will need training and a clear explanation of its purpose. Activities such as purchasing serve several departments, so it may be unclear who is responsible for each cost, which matters because managers' bonuses depend on staying within budget. Judged on activity costs, managers might reduce set-ups by making larger batches, which raises inventory, or cut inspections, which risks quality.\n\nAgainst this, the activity-based budget is $283,922, 5.9% above this year's $268,000 and more than inflation of 3% to 5% would add, which suggests the incremental method would understate the overheads caused by more batches and orders. Wexcombe could reduce the cost by applying the method first to these three activities and reviewing the benefit before extending it.",
          why: "Discuss means each difficulty explained in Wexcombe's situation, with its effect, and a balanced view. 'ABB is costly' alone scores nothing: say what costs arise and that they must be weighed against the benefit.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ]
};
