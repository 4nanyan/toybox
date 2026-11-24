// ACCA PM part D2: Forecasting techniques and learning curves. Original content (see acca/tools/FORMAT.md).
(window.ACCA_PM_DATA = window.ACCA_PM_DATA || {}).d2 = {
  lessons: {
    d2a: {
      cap: "The high-low method",
      tldr: "High-low splits a cost into fixed and variable parts from the highest and lowest activity levels, after adjusting for steps and inflation.",
      icon: "chart",
      points: [
        { h: "Pick by activity", t: "Take the periods with the **highest and lowest activity** (units, hours), not the highest and lowest cost. Leave out any period the question marks as abnormal." },
        { h: "Variable cost", t: "**Variable cost per unit = (cost at high - cost at low) ÷ (high activity - low activity).** The fixed part is the same at both, so the difference is all variable." },
        { h: "Fixed cost", t: "**Fixed cost = total cost at either level - variable cost per unit x that activity.** Use either point; both give the same answer." },
        { h: "Forecast", t: "Total cost = fixed cost + variable cost per unit x forecast activity. Reliable **within** the range of the data; beyond it, cost behaviour may change." },
        { h: "Stepped fixed costs", t: "If fixed costs rise by a step between the two points, **remove the step** from the higher point first, then split. Add the step back when forecasting above the step." },
        { h: "Inflation", t: "Costs from different periods must be at the **same price level**. Divide each by its price index (x base index) before splitting; then inflate the forecast to the level of the forecast period." },
        { h: "Its limits", t: "Uses only **two** points, which may be untypical; assumes a straight-line cost; ignores the other data; and is unreliable outside the range. Regression uses every point." }
      ],
      visual: {
        kind: "curve", title: "A semi-variable cost",
        x: "Activity", y: "Total cost",
        lines: [{ label: "Total cost: fixed part plus a variable rate", shape: "semi" }],
        note: "High-low draws the line through the highest and lowest activity points; where it meets the cost axis is the fixed part."
      },
      terms: [
        { t: "High-low method", d: "A way of splitting a semi-variable cost into fixed and variable parts using the costs at the highest and lowest levels of activity." },
        { t: "Price index", d: "A number showing the level of prices in one period compared with a base period." },
        { t: "Extrapolation", d: "Forecasting outside the range of the data used to build the estimate." },
        { t: "Interpolation", d: "Forecasting within the range of the data used to build the estimate." }
      ],
      example: {
        scenario: "Pemvarra Co's maintenance cost was $64,100 at 3,800 machine hours and $86,200 at 6,400 machine hours, the lowest and highest activity of the year. Next month 5,500 hours are expected.",
        steps: [
          "Variable cost per hour = ($86,200 - $64,100) ÷ (6,400 - 3,800) = $22,100 ÷ 2,600 = $8.50.",
          "Fixed cost = $86,200 - $8.50 x 6,400 = $86,200 - $54,400 = $31,800.",
          "Check at the low point: $31,800 + $8.50 x 3,800 = $64,100.",
          "Forecast at 5,500 hours = $31,800 + $8.50 x 5,500 = $78,550."
        ],
        answer: "Maintenance is $31,800 a month plus $8.50 a machine hour, so 5,500 hours should cost about $78,550."
      },
      traps: [
        { wrong: "Use the highest and lowest costs.", right: "Use the highest and lowest activity levels; the costs come with them." },
        { wrong: "Split costs from different years as they stand.", right: "Restate them to one price level first." },
        { wrong: "Ignore a step in fixed costs.", right: "Take the step out before splitting, or the variable rate is overstated." },
        { wrong: "The forecast is as reliable far outside the data.", right: "Extrapolation is risky: cost behaviour may change beyond the range." }
      ],
      check: {
        q: "Cost is $20,000 at 1,000 units and $26,000 at 3,000 units. What is the variable cost per unit?",
        options: ["$3", "$6", "$20"],
        answer: 0,
        why: "($26,000 - $20,000) ÷ (3,000 - 1,000) = $6,000 ÷ 2,000 = $3 a unit."
      }
    },
    d2b: {
      cap: "Regression and trends",
      tldr: "Regression fits y = a + bx through all the data; correlation shows how well; time series add seasonal variations to a trend.",
      icon: "growth",
      points: [
        { h: "Correlation", t: "The **correlation coefficient r** runs from **-1** (perfect negative) through **0** (no linear link) to **+1** (perfect positive). Correlation does not prove that one causes the other." },
        { h: "Coefficient of determination", t: "**r²** is the share of the change in y explained by the change in x. r = 0.9 gives r² = 0.81: 81% of the variation in cost is explained by activity." },
        { h: "Least-squares regression", t: "Fits the line **y = a + bx** that best fits all the points. **b = (nΣxy - ΣxΣy) ÷ (nΣx² - (Σx)²)**; **a = Σy ÷ n - b(Σx ÷ n)**. Both are on the exam's formulae sheet." },
        { h: "Using the line", t: "b is the variable cost per unit of x, a the fixed cost (or the level of y when x is nil). Forecast y by putting the expected x into the equation." },
        { h: "Time series", t: "Data over time has a **trend**, **seasonal** variations, **cyclical** variations and **random** (residual) variations. Forecasting projects the trend and adds the seasonal effect." },
        { h: "Moving averages", t: "A moving average over one full cycle (3 months, 4 quarters) removes the seasonal effect and shows the trend. With an even number of periods, **centre** it by averaging two moving averages." },
        { h: "Seasonal variations", t: "**Additive**: actual - trend, in units or $; forecast = trend + variation. **Multiplicative**: actual ÷ trend, as an index; forecast = trend x index. Adjust variations to sum to nil (additive) or average 1 (multiplicative)." }
      ],
      visual: {
        kind: "chart", type: "scatter", title: "Cost against machine hours, with the regression line",
        x: "Machine hours ('000)", y: "Cost ($'000)",
        series: [
          { label: "Months", points: [[3, 41], [4, 49], [5, 52], [6, 55], [7, 63], [8, 68]] },
          { label: "Fitted line y = 26.4 + 5.14x", points: [[3, 41.8], [8, 67.5]] }
        ],
        note: "The points lie close to the line, so r is near +1 and the line is a good basis for forecasting within 3,000 to 8,000 hours."
      },
      terms: [
        { t: "Correlation coefficient", d: "A measure, from -1 to +1, of how closely two variables move together in a straight line." },
        { t: "Coefficient of determination", d: "The square of the correlation coefficient: the share of the change in one variable explained by the other." },
        { t: "Least-squares regression", d: "A method of fitting the straight line that best fits a set of data points." },
        { t: "Time series", d: "A set of values of one variable recorded over time." },
        { t: "Trend", d: "The underlying long-term movement in a time series." },
        { t: "Seasonal variation", d: "A regular, repeated change in a time series linked to the time of year, month or week." },
        { t: "Moving average", d: "An average of a fixed number of periods, recalculated as each new period is added, used to show the trend." }
      ],
      example: {
        scenario: "Trevanion Co has six months of data on machine hours (x, in thousands) and maintenance cost (y, in $'000): n = 6, Σx = 33, Σy = 328, Σxy = 1,894, Σx² = 199. It expects 6,500 hours next month.",
        steps: [
          "b = (6 x 1,894 - 33 x 328) ÷ (6 x 199 - 33²) = (11,364 - 10,824) ÷ (1,194 - 1,089) = 540 ÷ 105 = 5.143.",
          "a = 328 ÷ 6 - 5.143 x 33 ÷ 6 = 54.667 - 28.286 = 26.381.",
          "So cost = 26.381 + 5.143x, in $'000.",
          "At x = 6.5: 26.381 + 5.143 x 6.5 = 26.381 + 33.429 = 59.810.",
          "Forecast maintenance cost is about $59,810."
        ],
        answer: "Maintenance is about $26,381 fixed plus $5.14 a machine hour, so 6,500 hours should cost about $59,810."
      },
      traps: [
        { wrong: "A high r proves that x causes y.", right: "Correlation shows association; the cause may be something else." },
        { wrong: "r = 0.8 means 80% of the change is explained.", right: "r² = 0.64, so 64% is explained." },
        { wrong: "A 4-quarter moving average lines up with a quarter.", right: "It falls between two quarters, so centre it first." },
        { wrong: "Forecast with a multiplicative index by adding it.", right: "Multiply the trend by the index; add only additive variations." }
      ],
      check: {
        q: "The correlation coefficient between cost and output is 0.7. What share of the change in cost is explained by output?",
        options: ["49%", "70%", "84%"],
        answer: 0,
        why: "The coefficient of determination is r² = 0.7 x 0.7 = 0.49, so 49% of the variation in cost is explained by output."
      }
    },
    d2c: {
      cap: "The learning curve",
      tldr: "Each time cumulative output doubles, the cumulative average time per unit falls to the learning rate of what it was.",
      icon: "growth",
      points: [
        { h: "The theory", t: "As workers repeat a task they get faster. **Each time cumulative output doubles, the cumulative average time per unit falls to a fixed percentage (the learning rate) of its previous level.**" },
        { h: "Cumulative average", t: "The rule is about the **average** time of all units made so far, not the time of the latest unit. Total time = cumulative average x number of units." },
        { h: "The formula", t: "**Y = ax^b**: Y the cumulative average time per unit, a the time for the first unit, x the cumulative units, **b = log LR ÷ log 2**. For 80%, b = -0.3219. Given on the formulae sheet." },
        { h: "Time for one unit", t: "Time for the nth unit = total time for n units - total time for (n - 1) units. Time for a batch = total after the batch - total before it." },
        { h: "Finding the rate", t: "From doubling: LR = average at 2x ÷ average at x. Over n doublings: average now ÷ first-unit time = **LR to the power n**, so LR = that ratio to the power 1/n." },
        { h: "When it applies", t: "**Labour-intensive**, **repetitive** work, early in a product's life, with a **stable** workforce and no long breaks. Highly automated work shows little learning." },
        { h: "What it affects", t: "Labour hours and cost, and **costs that vary with labour hours** (such as variable overhead). Materials per unit usually do not change, unless waste falls with skill." }
      ],
      visual: {
        kind: "chart", type: "line", title: "An 80% learning curve (first unit 100 hours)",
        x: "Cumulative units", y: "Cumulative average hours per unit",
        series: [{ label: "80% learning rate", points: [[1, 100], [2, 80], [4, 64], [8, 51.2], [16, 41], [32, 32.8]] }],
        note: "Each doubling of output cuts the average to 80% of its last level: the curve falls steeply at first, then flattens."
      },
      terms: [
        { t: "Learning curve", d: "A model of how the time taken per unit falls as workers gain experience of a repeated task." },
        { t: "Learning rate", d: "The percentage to which the cumulative average time per unit falls each time cumulative output doubles." },
        { t: "Cumulative average time", d: "The total time taken for all units made so far, divided by the number of units." },
        { t: "Learning index", d: "The value b in Y = ax^b, equal to log of the learning rate divided by log 2." }
      ],
      example: {
        scenario: "Ravelin Co's first unit of a new product took 100 hours. It expects an 80% learning curve.",
        steps: [
          "Cumulative average at 2 units = 100 x 0.8 = 80 hours; total 160 hours.",
          "At 4 units = 80 x 0.8 = 64 hours; total 256 hours.",
          "At 8 units = 64 x 0.8 = 51.2 hours; total 409.6 hours.",
          "Time for units 5 to 8 = 409.6 - 256 = 153.6 hours.",
          "By formula: b = log 0.8 ÷ log 2 = -0.3219; Y at 8 units = 100 x 8^-0.3219 = 51.2 hours, which agrees."
        ],
        answer: "Eight units take 409.6 hours in all, and units 5 to 8 take 153.6 hours, about 38.4 hours each."
      },
      traps: [
        { wrong: "An 80% rate means each unit takes 80% of the one before.", right: "The cumulative average falls to 80% each time output doubles." },
        { wrong: "The average at 8 units is the time for the 8th unit.", right: "The 8th unit's time is total for 8 less total for 7." },
        { wrong: "A higher learning rate means faster learning.", right: "A lower percentage means faster learning: 70% learns faster than 90%." },
        { wrong: "Learning cuts material cost per unit.", right: "It cuts labour time and costs linked to it; material per unit usually stays." }
      ],
      check: {
        q: "The first unit took 50 hours and the learning rate is 90%. What is the cumulative average time per unit for 2 units?",
        options: ["40 hours", "45 hours", "90 hours"],
        answer: 1,
        why: "Doubling output from 1 to 2 units cuts the cumulative average to 90% of 50 hours, which is 45 hours."
      }
    },
    d2d: {
      cap: "Learning in budgets",
      tldr: "Budget labour from the learning curve, including when learning stops and each further unit takes the time of the last learning unit.",
      icon: "money",
      points: [
        { h: "Hours first", t: "Work out the **total hours** for the units in the budget (or the extra units in a new order), then price them at the labour rate and any overhead rate per hour." },
        { h: "A later order", t: "If some units are already made, the next order's hours = total for all units to date **after** the order - total **before** it. Do not start the curve again from unit 1." },
        { h: "Steady state", t: "Learning stops at some point: machines limit speed, or the task is mastered. After the last learning unit, each further unit takes **the time of that last unit**, not the cumulative average." },
        { h: "Time of the last learning unit", t: "Find it as total for n units - total for (n - 1) units, using the formula for the units that are not a power of 2." },
        { h: "Effects on the budget", t: "Learning cuts labour hours and cost, variable overhead linked to hours, and the **labour and capacity** needed; it changes the **cash** budget and may allow lower **prices** or quicker delivery." },
        { h: "Standards and variances", t: "Standard times must allow for learning: a standard set from the **first units' times** will give **favourable** efficiency variances for reasons that are not good management. Once steady state is reached, standards can be set at the steady time." },
        { h: "Pricing", t: "A price based on the first unit's cost may lose orders; one based on the long-run cost may lose money early. Learning shows how cost falls with volume." }
      ],
      visual: {
        kind: "flow", title: "Budgeting labour with a learning curve",
        steps: [
          { h: "Learning phase", t: "Total hours for units up to the last learning unit" },
          { h: "Last learning unit", t: "Total for n units less total for n - 1" },
          { h: "Steady state", t: "Each later unit takes that unit's time" },
          { h: "Total hours", t: "Learning phase plus steady-state units" },
          { h: "Cost", t: "Hours x labour rate plus overhead per hour" }
        ]
      },
      terms: [
        { t: "Steady state", d: "The point after which learning stops, so each further unit takes the same time." },
        { t: "Incremental time", d: "The time taken for extra units, found as the total time after them less the total time before them." },
        { t: "Standard time", d: "The time a unit of work should take, set in advance for budgeting and control." },
        { t: "Labour efficiency variance", d: "The difference between the standard hours for the actual output and the actual hours, valued at the standard rate." }
      ],
      example: {
        scenario: "Corvane Marine's first boat hull took 200 hours; an 80% learning curve applies until the 32nd hull, after which time per hull stays the same. Labour costs $25 an hour. A contract needs 40 hulls in all.",
        steps: [
          "Total for 32 hulls = 32 x 200 x 0.8^5 = 32 x 65.536 = 2,097.15 hours.",
          "Total for 31 hulls = 31 x 200 x 31^-0.3219 = 2,052.49 hours.",
          "Time for the 32nd hull = 2,097.15 - 2,052.49 = 44.66 hours (44.665 unrounded).",
          "Hulls 33 to 40: 8 x 44.665 = 357.32 hours.",
          "Total hours = 2,097.15 + 357.32 = 2,454.47; labour cost = 2,454.47 x $25 = $61,362 to the nearest $."
        ],
        answer: "The 40 hulls need about 2,454 hours, costing about $61,362; after the 32nd hull each takes 44.66 hours."
      },
      traps: [
        { wrong: "Price a later order from unit 1 again.", right: "Learning carries on from the units already made: use total after less total before." },
        { wrong: "In steady state, each unit takes the cumulative average time.", right: "Each takes the time of the last learning unit, which is lower than the average." },
        { wrong: "Learning affects only labour cost.", right: "Overheads linked to labour hours, capacity, cash and pricing change too." },
        { wrong: "A favourable efficiency variance always shows good work.", right: "It may only show that the standard ignored learning." }
      ],
      check: {
        q: "Learning stops after the 16th unit, which took 30 hours. How long will the 20th unit take?",
        options: ["30 hours", "Less than 30 hours", "The cumulative average for 16 units"],
        answer: 0,
        why: "Once steady state is reached, each further unit takes the time of the last learning unit: 30 hours."
      }
    },
    d2e: {
      cap: "Limits of forecasting",
      tldr: "Regression, time series and learning curves are useful but rest on assumptions about the past continuing that often fail.",
      icon: "warning",
      points: [
        { h: "Regression's strengths", t: "Uses **all** the data, not two points; gives an objective best-fit line; and with r² shows how much to trust it. Easy with a spreadsheet." },
        { h: "Regression's limits", t: "Assumes a **straight-line** link and that the **past relationship continues**; one x may not explain y; needs enough data; outliers distort it; **extrapolation** beyond the data is unreliable." },
        { h: "Correlation's limits", t: "A high r may be **chance** or due to a third factor, not cause. A low r shows only no **linear** link; there may be a curved one." },
        { h: "Time series' limits", t: "Assumes the trend and seasonal pattern **carry on**. Cannot foresee new events (a competitor, a recession); random variations are left out; more distant forecasts are less reliable." },
        { h: "Learning: hard to measure", t: "The **learning rate** is hard to estimate before production, and actual learning is rarely smooth or constant. The first-unit time may itself be uncertain." },
        { h: "Learning: conditions", t: "It needs **repetitive, labour-intensive** work, a **stable** workforce, no long **breaks**, and staff motivated to speed up. Turnover, stoppages and design changes break the curve." },
        { h: "Learning: other doubts", t: "When learning **stops** is uncertain; bonus schemes or quality pressure change speed; and the model says nothing about how learning varies between workers." }
      ],
      visual: {
        kind: "compare", title: "Forecasting methods weighed",
        cols: ["Strength", "Main limit"],
        rows: [
          { h: "High-low", cells: ["Simple and quick", "Only two, possibly untypical, points"] },
          { h: "Regression", cells: ["Uses all data; r² shows fit", "Assumes a straight line and stable past"] },
          { h: "Time series", cells: ["Captures trend and season", "Assumes the pattern carries on"] },
          { h: "Learning curve", cells: ["Models falling labour time", "Rate uncertain; needs stable conditions"] }
        ]
      },
      terms: [
        { t: "Outlier", d: "A value far from the others in a set of data, which can distort a forecast." },
        { t: "Spurious correlation", d: "A correlation between two variables that arises by chance or through a third factor, not from one causing the other." },
        { t: "Random variation", d: "Unpredictable changes in a time series left after the trend and seasonal and cyclical effects." },
        { t: "Workforce turnover", d: "The rate at which staff leave and are replaced." }
      ],
      example: {
        scenario: "Brightvale Co forecasts next year's sales from five years of quarterly data using a moving-average trend and additive seasonal variations. A major competitor opened nearby last month, and Brightvale plans a new product range.",
        steps: [
          "The trend assumes past growth continues: the competitor may break it.",
          "The seasonal pattern may change with the new range.",
          "Random variations are ignored, so the forecast gives a single figure with no range.",
          "Data from five years ago may no longer reflect the market.",
          "Use the time series as a base, then adjust with market research and management judgement."
        ],
        answer: "The time series forecast is a starting point, but the competitor and new range mean it must be adjusted, not used as it stands."
      },
      traps: [
        { wrong: "A good fit in the past guarantees a good forecast.", right: "It holds only if conditions stay the same." },
        { wrong: "Correlation of 0 means the variables are unrelated.", right: "It means no straight-line link; there may be a curved one." },
        { wrong: "The learning rate is known before production starts.", right: "It is an estimate and is often revised once actual times are recorded." },
        { wrong: "Learning continues for ever.", right: "It usually levels off when the task is mastered or machines limit speed." }
      ],
      check: {
        q: "Which is a limitation of using a regression line for forecasting?",
        options: ["It uses every data point", "It assumes the past relationship continues", "It gives an objective line of best fit"],
        answer: 1,
        why: "Regression projects a past relationship forward; if conditions change, the forecast may be wrong. The other two are strengths."
      }
    }
  },
  questions: [
    // d2a: the high-low method
    {
      id: "d2a-01", o: "d2a", type: "num", marks: 2, diff: 1,
      stem: "Using the data below and the high-low method, what is Ludvarne Co's variable cost per unit? Give your answer to two decimal places.",
      table: { caption: "Ludvarne Co: production and total cost", head: ["Month", "Units", "Total cost ($)"], rows: [["January", "5,600", "84,500"], ["February", "7,200", "97,400"], ["March", "4,100", "72,600"], ["April", "6,300", "90,100"]] },
      answer: { value: 8, dp: 2, unit: "$" },
      steps: [
        "Highest activity: February, 7,200 units, $97,400. Lowest: March, 4,100 units, $72,600.",
        "Variable cost per unit = ($97,400 - $72,600) ÷ (7,200 - 4,100) = $24,800 ÷ 3,100 = $8.00."
      ],
      why: "The high-low method uses the highest and lowest activity levels; the difference in cost between them is the variable cost of the extra units.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-02", o: "d2a", type: "mc", marks: 2, diff: 2,
      stem: "Using the data below and the high-low method, what is Merrivane Co's fixed cost per month? July's cost includes an unusual repair.",
      table: { caption: "Merrivane Co: machine hours and cost", head: ["Month", "Machine hours", "Total cost ($)"], rows: [["May", "2,100", "38,700"], ["June", "2,900", "45,900"], ["July", "2,600", "48,100"], ["August", "1,800", "36,000"]] },
      options: ["$8,775", "$29,700", "$19,800", "$26,100"],
      answer: 2,
      wrong: { 0: "This uses July, the highest cost, instead of June, the highest activity.", 1: "This deducts the variable cost of the low point from the high point's total.", 3: "This is the variable cost at the high point, 2,900 x $9, not the fixed cost." },
      why: "High activity June (2,900 h, $45,900), low August (1,800 h, $36,000): variable = $9,900 ÷ 1,100 = $9 an hour. Fixed = $36,000 - 1,800 x $9 = $19,800.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-03", o: "d2a", type: "num", marks: 2, diff: 2,
      stem: "Pellworth Co's total production cost was $132,000 at its highest output of 9,000 units and $96,000 at its lowest output of 5,000 units. What is the expected total cost at 7,500 units? Give your answer to the nearest $.",
      answer: { value: 118500, dp: 0, unit: "$" },
      steps: [
        "Variable cost per unit = ($132,000 - $96,000) ÷ (9,000 - 5,000) = $9.",
        "Fixed cost = $96,000 - 5,000 x $9 = $51,000.",
        "Cost at 7,500 units = $51,000 + 7,500 x $9 = $118,500."
      ],
      why: "Split the cost into fixed and variable parts, then apply them to the forecast activity, which here lies inside the range of the data.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-04", o: "d2a", type: "num", marks: 2, diff: 3,
      stem: "Sandrel Co's costs were $30,000 for 2,000 units when the price index was 100, and $42,840 for 3,000 units when the index was 105. Using the high-low method, what is the variable cost per unit at index 100 prices? Give your answer to two decimal places.",
      answer: { value: 10.8, dp: 2, unit: "$" },
      steps: [
        "Restate the high point to index 100: $42,840 x 100 ÷ 105 = $40,800.",
        "Variable cost per unit = ($40,800 - $30,000) ÷ (3,000 - 2,000) = $10.80."
      ],
      why: "Costs at different price levels must be restated to one level before splitting, or part of the inflation is wrongly treated as variable cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-05", o: "d2a", type: "mc", marks: 2, diff: 3,
      stem: "Thurvane Co's total cost was $39,000 at 3,000 units and $81,000 at 7,000 units. Fixed costs rise by a step of $6,000 once output passes 5,000 units; the 7,000-unit cost includes it. What is the expected total cost at 6,000 units?",
      options: ["$66,000", "$70,500", "$78,000", "$72,000"],
      answer: 3,
      wrong: { 0: "This removes the step to find the rates but forgets to add it back above 5,000 units.", 1: "This ignores the step: it gives a variable rate of $10.50, which is overstated.", 2: "This adds the $6,000 step twice." },
      why: "Remove the step: $81,000 - $6,000 = $75,000. Variable = ($75,000 - $39,000) ÷ 4,000 = $9; fixed = $39,000 - $27,000 = $12,000. At 6,000 units: $12,000 + $6,000 + 6,000 x $9 = $72,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-06", o: "d2a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are limitations of the high-low method?",
      options: [
        "It uses only two observations, which may be untypical",
        "It needs a spreadsheet to calculate",
        "It assumes cost behaviour is linear between the two points",
        "It cannot be used for semi-variable costs",
        "It uses every observation in the data"
      ],
      answer: [0, 2],
      wrong: { 1: "It is simple enough to work by hand.", 3: "Splitting semi-variable costs is exactly what it is for.", 4: "Using every observation is a strength of regression, which high-low lacks." },
      why: "High-low relies on two points and a straight line between them; if either point is unusual or cost is not linear, the estimate is poor.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-07", o: "d2a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the high-low method true or false?",
      rows: [
        "The two points chosen are the highest and lowest costs.",
        "The fixed cost found is the same whichever of the two points is used.",
        "Costs from different years should be restated to one price level first.",
        "A forecast far above the highest activity is as reliable as one inside the range."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "The points are chosen by activity, not cost. Both points give the same fixed cost. Inflation must be removed first. Extrapolating beyond the data is less reliable.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-08", o: "d2a", type: "num", marks: 2, diff: 3,
      stem: "Thoralvane Co's costs were $181,500 for 12,000 units in year 1 (price index 110) and $252,000 for 18,000 units in year 2 (price index 112). Using the high-low method, what is the forecast cost of 16,000 units in year 3, when the index will be 115? Give your answer to the nearest $.",
      answer: { value: 235750, dp: 0, unit: "$" },
      steps: [
        "Restate to index 100: year 1 = $181,500 ÷ 1.10 = $165,000; year 2 = $252,000 ÷ 1.12 = $225,000.",
        "Variable cost per unit = ($225,000 - $165,000) ÷ 6,000 = $10 at index 100.",
        "Fixed cost = $165,000 - 12,000 x $10 = $45,000 at index 100.",
        "Cost of 16,000 units at index 100 = $45,000 + $160,000 = $205,000.",
        "At index 115: $205,000 x 1.15 = $235,750."
      ],
      why: "Remove inflation before splitting the cost, then inflate the forecast to the price level of the period being forecast.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-09", o: "d2a", type: "mc", marks: 2, diff: 1,
      stem: "When applying the high-low method, the two periods should be chosen by ________. Which words correctly complete this sentence?",
      options: [
        "the highest and lowest total costs",
        "the highest and lowest levels of activity",
        "the most recent two periods",
        "the two periods closest to the forecast activity"
      ],
      answer: 1,
      wrong: { 0: "The highest cost may come from an unusual event rather than high activity.", 2: "Recent periods may not span the range of activity.", 3: "Points close together give an unreliable slope." },
      why: "The method explains cost by activity, so it uses the periods with the highest and lowest activity and the costs that go with them.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-10", o: "d2a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about the high-low method. (1) It can be distorted if the highest or lowest activity level is unusual. (2) It gives a more reliable estimate than least-squares regression. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: regression uses all the data, so it is usually more reliable.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: with only two points, an unusual one distorts the result." },
      why: "High-low rests on two observations, so an unusual one distorts it; regression uses every observation and is usually more reliable.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-11", o: "d2a", type: "num", marks: 2, diff: 2,
      stem: "Quenvale Co's maintenance cost was $63,400 in its busiest month, 14,000 labour hours, and $48,400 in its quietest, 8,000 labour hours. Using the high-low method, what is the fixed cost of maintenance per month? Give your answer to the nearest $.",
      answer: { value: 28400, dp: 0, unit: "$" },
      steps: [
        "Variable cost per hour = ($63,400 - $48,400) ÷ (14,000 - 8,000) = $2.50.",
        "Fixed cost = $48,400 - 8,000 x $2.50 = $48,400 - $20,000 = $28,400.",
        "Check: $63,400 - 14,000 x $2.50 = $28,400."
      ],
      why: "Once the variable rate is known, the fixed cost is the total cost at either point less its variable part.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-12", o: "d2a", type: "mc", marks: 2, diff: 2,
      stem: "Bethany uses the high-low method on two years of monthly data for Carravane Co. Prices rose by about 6% between the two years. What should she do before splitting the costs?",
      options: [
        "Restate all costs to the same price level",
        "Use only the data from the second year",
        "Add 6% to the variable cost she finds",
        "Use the two highest-cost months"
      ],
      answer: 0,
      wrong: { 1: "Dropping a year throws away data and may lose the true high or low point.", 2: "Adjusting afterwards does not remove inflation already mixed into the slope.", 3: "The points are chosen by activity, not cost." },
      why: "If the high and low points are at different price levels, part of the cost difference is inflation, not activity; restating first removes it.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-13", o: "d2a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT an assumption of the high-low method?",
      options: [
        "Cost is linear between the two points",
        "The highest and lowest activity levels are typical",
        "Fixed costs are the same at both levels, unless a step is removed",
        "Every observation in the data is used"
      ],
      answer: 3,
      wrong: { 0: "The method draws a straight line between the two points.", 1: "If either point is untypical, the estimate is distorted.", 2: "The difference in cost is taken as all variable, so fixed costs must be equal." },
      why: "High-low uses only the highest and lowest activity points and ignores the rest; using every point is what regression does.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-14", o: "d2a", type: "mc", marks: 2, diff: 2,
      stem: "Tevarne Co found by the high-low method that its delivery cost is $14,000 a month plus $3.20 a mile, from months of 6,000 to 11,000 miles. Which forecast is LEAST reliable?",
      options: [
        "6,500 miles next month",
        "9,000 miles next month",
        "10,500 miles next month",
        "20,000 miles next month"
      ],
      answer: 3,
      wrong: { 0: "6,500 miles is inside the range of the data.", 1: "9,000 miles is inside the range of the data.", 2: "10,500 miles is inside the range of the data." },
      why: "20,000 miles is far beyond the data: cost behaviour may change (more vehicles, overtime), so this extrapolation is least reliable.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2a-15", o: "d2a", type: "mc", marks: 2, diff: 3,
      stem: "Using the data below and the high-low method, what is Aldervane Co's variable cost per unit? Quarter 3 was cut short by a strike and should be excluded as abnormal.",
      table: { caption: "Aldervane Co: output and cost", head: ["Quarter", "Units", "Total cost ($)"], rows: [["1", "9,500", "140,500"], ["2", "11,000", "155,500"], ["3", "4,000", "108,000"], ["4", "8,000", "125,500"]] },
      options: ["$6.79", "$10.00", "$14.14", "$15.69"],
      answer: 1,
      wrong: { 0: "This uses the abnormal strike quarter as the low point.", 2: "This is the average total cost per unit in quarter 2, $155,500 ÷ 11,000, which includes fixed costs.", 3: "This is the average total cost per unit in quarter 4, $125,500 ÷ 8,000." },
      why: "Excluding quarter 3: high quarter 2 (11,000, $155,500), low quarter 4 (8,000, $125,500). Variable = $30,000 ÷ 3,000 = $10.00 a unit.",
      rev: ["solve", "fact"]
    },
    // d2b: correlation, regression and time series
    {
      id: "d2b-01", o: "d2b", type: "num", marks: 2, diff: 2,
      stem: "Halsworth Co has five months of data on advertising spend (x, $'000) and sales (y, $'000), summarised below. Using least-squares regression, what is the value of b in y = a + bx? Give your answer to two decimal places.",
      table: { caption: "Halsworth Co: summary of five months", head: ["n", "Σx", "Σy", "Σxy", "Σx²"], rows: [[5, 25, 202, "1,081", 145]] },
      answer: { value: 3.55, dp: 2, unit: "" },
      steps: [
        "nΣxy - ΣxΣy = 5 x 1,081 - 25 x 202 = 5,405 - 5,050 = 355.",
        "nΣx² - (Σx)² = 5 x 145 - 25² = 725 - 625 = 100.",
        "b = 355 ÷ 100 = 3.55."
      ],
      why: "b = (nΣxy - ΣxΣy) ÷ (nΣx² - (Σx)²), from the formulae sheet. Here each extra $1,000 of advertising goes with about $3,550 more sales.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-02", o: "d2b", type: "num", marks: 2, diff: 2,
      stem: "Rillmarne Co's regression of overhead cost (y, $'000) on output (x, hundreds of units) from five months of data gives b = 3.45, with Σx = 70 and Σy = 380. What is the value of a? Give your answer to two decimal places.",
      answer: { value: 27.7, dp: 2, unit: "" },
      steps: [
        "Mean x = 70 ÷ 5 = 14; mean y = 380 ÷ 5 = 76.",
        "a = mean y - b x mean x = 76 - 3.45 x 14 = 76 - 48.30 = 27.70."
      ],
      why: "a = Σy ÷ n - b(Σx ÷ n): the regression line passes through the point of the two means. Here a is the fixed overhead, about $27,700 a month.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-03", o: "d2b", type: "mc", marks: 2, diff: 1,
      stem: "Tolvane Co's regression line is y = 22.65 + 3.55x, where y is monthly sales and x is advertising spend, both in $'000. What sales are forecast for a month with advertising of $7,000?",
      options: ["$162,100", "$24,850", "$47,500", "$26,200"],
      answer: 2,
      wrong: { 0: "This swaps a and b: 3.55 + 22.65 x 7.", 1: "This leaves out a, the sales expected with no advertising.", 3: "This adds a and b without multiplying b by the advertising spend." },
      why: "y = 22.65 + 3.55 x 7 = 22.65 + 24.85 = 47.50, that is $47,500 of sales.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-04", o: "d2b", type: "num", marks: 2, diff: 3,
      stem: "Fellvarne Co's data for six months is summarised below (x = machine hours in thousands, y = power cost in $'000). What is the correlation coefficient r? Give your answer to two decimal places.",
      table: { caption: "Fellvarne Co: summary of six months", head: ["n", "Σx", "Σy", "Σxy", "Σx²", "Σy²"], rows: [[6, 21, 92, 341, 91, "1,448"]] },
      answer: { value: 0.74, dp: 2, unit: "" },
      steps: [
        "nΣxy - ΣxΣy = 6 x 341 - 21 x 92 = 2,046 - 1,932 = 114.",
        "nΣx² - (Σx)² = 546 - 441 = 105.",
        "nΣy² - (Σy)² = 8,688 - 8,464 = 224.",
        "r = 114 ÷ √(105 x 224) = 114 ÷ √23,520 = 114 ÷ 153.36 = 0.74."
      ],
      why: "r = (nΣxy - ΣxΣy) ÷ √[(nΣx² - (Σx)²)(nΣy² - (Σy)²)]. At 0.74 there is fairly strong positive correlation; r² shows about 55% of the variation is explained.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-05", o: "d2b", type: "mc", marks: 2, diff: 2,
      stem: "The correlation coefficient between Stanvarle Co's delivery costs and miles driven is 0.9. Which statement is correct?",
      options: [
        "90% of the variation in delivery cost is explained by miles driven",
        "81% of the variation in delivery cost is explained by miles driven",
        "Miles driven are proved to cause 90% of delivery cost",
        "Delivery cost rises by $0.90 for every mile driven"
      ],
      answer: 1,
      wrong: { 0: "The share explained is r², not r.", 2: "Correlation shows association, not proof of cause, and r is not a share of cost.", 3: "The cost per mile is the regression slope b, not r." },
      why: "The coefficient of determination is r² = 0.9² = 0.81, so 81% of the variation in cost is explained by variation in miles.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-06", o: "d2b", type: "mc", marks: 2, diff: 1,
      stem: "A correlation coefficient of -1 means that ________. Which words correctly complete this sentence?",
      options: [
        "the variables have a perfect negative linear relationship",
        "there is no relationship between the variables",
        "the variables have a weak negative relationship",
        "one variable causes the other to fall"
      ],
      answer: 0,
      wrong: { 1: "No linear relationship is r = 0.", 2: "-1 is the strongest possible negative correlation, not a weak one.", 3: "Correlation, however strong, does not prove cause." },
      why: "r = -1 means all points lie exactly on a downward-sloping straight line: as one variable rises, the other falls in exact proportion.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-07", o: "d2b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about correlation and regression true or false?",
      rows: [
        "In y = a + bx, b is the change in y for each unit change in x.",
        "An r of 0 proves there is no relationship of any kind between the variables.",
        "The regression line passes through the point (mean x, mean y).",
        "r² can be negative when the correlation is negative."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "b is the slope and the line passes through the means. r = 0 rules out only a linear link, and r² is a square, so it is never negative.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-08", o: "d2b", type: "num", marks: 2, diff: 1,
      stem: "Odvarne Co's sales over six periods are shown below. Its sales follow a three-period cycle. What is the three-period moving average centred on period 4? Give your answer in units to one decimal place.",
      table: { caption: "Odvarne Co: sales", head: ["Period", "Sales (units)"], rows: [["1", 120], ["2", 135], ["3", 141], ["4", 128], ["5", 150], ["6", 162]] },
      answer: { value: 139.7, dp: 1, unit: "units" },
      steps: [
        "The three-period average centred on period 4 uses periods 3, 4 and 5.",
        "(141 + 128 + 150) ÷ 3 = 419 ÷ 3 = 139.7."
      ],
      why: "A moving average over one full cycle removes the seasonal effect; with an odd number of periods it is centred on the middle period.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-09", o: "d2b", type: "num", marks: 2, diff: 2,
      stem: "Brenholm Co's quarterly sales trend is T = 420 + 12t, in thousands of units, where t is the quarter number. The additive seasonal variation for the third quarter of a year is -35 thousand units. Quarter t = 14 is a third quarter. What is the sales forecast for it? Give your answer in thousands of units.",
      answer: { value: 553, dp: 0, unit: "thousand units" },
      steps: [
        "Trend at t = 14: 420 + 12 x 14 = 420 + 168 = 588.",
        "Add the seasonal variation: 588 - 35 = 553 thousand units."
      ],
      why: "With an additive model, forecast = trend + seasonal variation; a negative variation means that quarter is usually below trend.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-10", o: "d2b", type: "mc", marks: 2, diff: 2,
      stem: "Vellacott Co's quarterly revenue trend is T = 420 + 12t ($'000), where t is the quarter number. It uses a multiplicative model; the seasonal index for the third quarter is 0.92. What is the revenue forecast for quarter t = 14, a third quarter?",
      options: ["$635,040", "$540,960", "$529,920", "$588,920"],
      answer: 1,
      wrong: { 0: "This uses an index of 1.08 instead of 0.92, treating the quarter as above trend.", 2: "This uses the trend for t = 13 instead of t = 14.", 3: "This adds the index to the trend instead of multiplying." },
      why: "Trend at t = 14 = 420 + 168 = 588. Forecast = 588 x 0.92 = 540.96, that is $540,960.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-11", o: "d2b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are assumptions made when using a regression line to forecast costs?",
      options: [
        "The relationship between cost and activity is linear",
        "The past relationship will continue into the forecast period",
        "Correlation between the variables is perfect",
        "Cost is caused by more than one variable",
        "The forecast activity may be well outside the data range"
      ],
      answer: [0, 1],
      wrong: { 2: "Regression fits a best line to imperfect data; r need not be 1.", 3: "Simple regression explains cost by one variable only.", 4: "Forecasting well outside the data is a risk, not an assumption the method makes." },
      why: "Simple linear regression assumes a straight-line link between one x and y, and that the relationship found in past data still holds.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-12", o: "d2b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT one of the components of a time series?",
      options: ["Trend", "Seasonal variation", "Random variation", "Correlation"],
      answer: 3,
      wrong: { 0: "The trend is the underlying long-term movement.", 1: "Seasonal variations repeat within each year, month or week.", 2: "Random (residual) variations are what is left over." },
      why: "A time series is made up of the trend, seasonal, cyclical and random variations. Correlation measures the link between two variables.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-13", o: "d2b", type: "mc", marks: 2, diff: 3,
      stem: "Consider these two statements about moving averages for quarterly data. (1) A four-quarter moving average must be centred before it lines up with a quarter. (2) A moving average over one full year removes the seasonal effect. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: averaging over a full cycle cancels the seasonal ups and downs.", 1: "Statement 1 is also correct: an even-period average falls between two quarters.", 3: "Both statements are correct." },
      why: "Averaging over one complete cycle removes seasonality; with four quarters the average sits between quarters, so two averages are averaged to centre it.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-14", o: "d2b", type: "mc", marks: 2, diff: 3,
      stem: "Amberlow Co's average additive seasonal variations, before adjustment, are quarter 1 +30, quarter 2 -12, quarter 3 -25 and quarter 4 +11 (thousand units). After adjusting them to sum to nil, what is the variation for quarter 2?",
      options: ["-12", "-11", "-13", "-16"],
      answer: 2,
      wrong: { 0: "This is the unadjusted figure; the variations sum to +4, not nil.", 1: "This adds the adjustment instead of deducting it.", 3: "This deducts the whole excess of 4 from one quarter instead of sharing it." },
      why: "The variations sum to +4, so each is reduced by 4 ÷ 4 = 1. Quarter 2 becomes -12 - 1 = -13.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-15", o: "d2b", type: "mc", marks: 2, diff: 2,
      stem: "Oona finds that Penwarne Co's monthly sales and the number of website visits have r = 0.95 over two years, with visits between 20,000 and 60,000 a month. Next month a campaign is expected to bring 150,000 visits. What is the main problem in using the regression line to forecast sales?",
      options: [
        "The correlation is too weak to use",
        "Regression cannot be used for sales",
        "Two years of data is too much",
        "150,000 visits is far outside the range of the data"
      ],
      answer: 3,
      wrong: { 0: "r = 0.95 is strong correlation.", 1: "Regression can forecast sales as well as costs.", 2: "More data, if still relevant, usually helps." },
      why: "The line is reliable only within the data; at 150,000 visits the relationship may change, so the forecast is an unreliable extrapolation.",
      rev: ["solve", "fact"]
    },
    // d2c: the learning rate and the effect of learning
    {
      id: "d2c-01", o: "d2c", type: "num", marks: 2, diff: 2,
      stem: "Grenlow Co's first batch of a new product took 50 hours. The first four batches took 144.5 hours in total. Assuming a constant learning rate, what is the learning rate? Give your answer as a percentage to the nearest whole number.",
      answer: { value: 85, dp: 0, unit: "%" },
      steps: [
        "Cumulative average for 4 batches = 144.5 ÷ 4 = 36.125 hours.",
        "From 1 to 4 batches is two doublings, so 36.125 = 50 x LR².",
        "LR² = 36.125 ÷ 50 = 0.7225; LR = √0.7225 = 0.85, that is 85%."
      ],
      why: "Each doubling multiplies the cumulative average by the learning rate, so over two doublings the average falls to LR² of the first batch's time.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-02", o: "d2c", type: "num", marks: 2, diff: 3,
      stem: "Orvanne Co's first unit of a new machine took 200 hours. The first eight units took 1,000 hours in total. Assuming a constant learning rate, what is the learning rate? Give your answer as a percentage to one decimal place.",
      answer: { value: 85.5, dp: 1, unit: "%" },
      steps: [
        "Cumulative average for 8 units = 1,000 ÷ 8 = 125 hours.",
        "From 1 to 8 units is three doublings: 125 = 200 x LR³.",
        "LR³ = 125 ÷ 200 = 0.625; LR = 0.625^(1/3) = 0.855, that is 85.5%."
      ],
      why: "Over n doublings the cumulative average falls to LR to the power n of the first unit's time, so the rate is the nth root of the ratio.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-03", o: "d2c", type: "num", marks: 2, diff: 2,
      stem: "The first unit of Tavernor Co's new product took 250 hours, and a 90% learning curve applies. What is the total time for the first 16 units? Give your answer to the nearest hour.",
      answer: { value: 2624, dp: 0, unit: "hours" },
      steps: [
        "16 units is four doublings from 1 unit.",
        "Cumulative average = 250 x 0.9⁴ = 250 x 0.6561 = 164.025 hours.",
        "Total time = 16 x 164.025 = 2,624.4, so 2,624 hours."
      ],
      why: "The learning curve gives the cumulative average time per unit; multiply it by the number of units for the total.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-04", o: "d2c", type: "mc", marks: 2, diff: 3,
      stem: "The first unit of a product took 100 hours and an 80% learning curve applies (b = -0.3219). To the nearest hour, how long does the 8th unit take?",
      options: ["51 hours", "35 hours", "64 hours", "38 hours"],
      answer: 1,
      wrong: { 0: "This is the cumulative average time for 8 units (51.2 hours), not the time of the 8th unit.", 2: "This is the cumulative average for 4 units.", 3: "This is the average time of units 5 to 8 (153.6 ÷ 4), not of the 8th alone." },
      why: "Total for 8 units = 8 x 51.2 = 409.6 hours. Total for 7 = 7 x 100 x 7^-0.3219 = 374.1 hours. The 8th unit takes 409.6 - 374.1 = 35.5, about 35 hours.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-05", o: "d2c", type: "mc", marks: 2, diff: 1,
      stem: "A process has a 90% learning rate. What does this mean?",
      options: [
        "Each unit takes 90% of the time of the unit before it",
        "Each time cumulative output doubles, the cumulative average time per unit falls to 90% of its previous level",
        "Labour time falls by 90% over the life of the product",
        "Workers become 90% efficient after the first unit"
      ],
      answer: 1,
      wrong: { 0: "The rule is about the cumulative average at each doubling, not each unit against the one before.", 2: "The fall is 10% at each doubling, not 90% in total.", 3: "The learning rate is not a measure of efficiency against a standard." },
      why: "The learning curve says the cumulative average time per unit falls to a fixed percentage of its previous level every time cumulative output doubles.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-06", o: "d2c", type: "mc", marks: 2, diff: 2,
      stem: "What is the learning index b for an 85% learning curve, where b = log LR ÷ log 2?",
      options: ["-0.0706", "-0.1500", "-4.2650", "-0.2345"],
      answer: 3,
      wrong: { 0: "This is log 0.85 alone, without dividing by log 2.", 1: "This is simply 0.85 - 1, which is not the index.", 2: "This divides log 2 by log 0.85, the wrong way round." },
      why: "b = log 0.85 ÷ log 2 = -0.0706 ÷ 0.3010 = -0.2345.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-07", o: "d2c", type: "match", marks: 2, diff: 2,
      stem: "Is each of the following a condition under which the learning curve is likely to apply?",
      rows: [
        "The work is repetitive and done mainly by hand",
        "The process is fully automated",
        "The workforce is stable, with few leavers",
        "Production stops for long periods between batches"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "Learning needs repeated, labour-intensive work by the same people without long breaks. Machines set their own pace, and breaks cause skills to be forgotten.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-08", o: "d2c", type: "mr", marks: 2, diff: 2,
      stem: "Halvern Co expects a learning effect on a new product. Which TWO of its costs per unit are MOST likely to fall as a result?",
      options: [
        "Direct labour cost",
        "Direct material cost",
        "Variable overhead charged per labour hour",
        "Factory rent",
        "Sales commission at 5% of price"
      ],
      answer: [0, 2],
      wrong: { 1: "Material per unit is set by the design, so it usually does not fall with learning.", 3: "Rent is fixed in total and does not depend on labour time.", 4: "Commission depends on price, not on labour time." },
      why: "Learning cuts the labour hours per unit, so labour cost falls, and so does any overhead that varies with labour hours.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-09", o: "d2c", type: "num", marks: 2, diff: 3,
      stem: "The first unit of Kersmoor Co's new product took 60 hours and an 85% learning curve applies (b = -0.2345). What is the cumulative average time per unit for the first 10 units? Give your answer to one decimal place.",
      answer: { value: 35, dp: 1, unit: "hours" },
      steps: [
        "Y = ax^b = 60 x 10^-0.2345.",
        "10^-0.2345 = 0.5828.",
        "Y = 60 x 0.5828 = 34.97, so 35.0 hours."
      ],
      why: "When output is not a power of 2, use the formula Y = ax^b for the cumulative average, with b = log 0.85 ÷ log 2.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-10", o: "d2c", type: "mc", marks: 2, diff: 2,
      stem: "The first unit of a product took 80 hours and a 75% learning curve applies. How long do units 5 to 8 take in total?",
      options: ["270 hours", "135 hours", "90 hours", "180 hours"],
      answer: 2,
      wrong: { 0: "This is the total for all 8 units.", 1: "This is the cumulative average for 8 units times 4, not the extra time for units 5 to 8.", 3: "This is the total for the first 4 units." },
      why: "Total for 8 = 8 x 80 x 0.75³ = 270 hours; total for 4 = 4 x 80 x 0.75² = 180 hours. Units 5 to 8 take 270 - 180 = 90 hours.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-11", o: "d2c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) A 70% learning curve shows faster learning than an 85% one. (2) Under the learning curve, the time for the latest unit falls to the learning rate each time output doubles. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: the rule applies to the cumulative average time, not to the latest unit's time.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: a lower rate means times fall further at each doubling." },
      why: "At 70% the average falls by 30% each doubling, against 15% at 85%. The rule concerns the cumulative average per unit.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-12", o: "d2c", type: "mc", marks: 2, diff: 1,
      stem: "In the learning curve formula Y = ax^b, Y is ________. Which words correctly complete this sentence?",
      options: [
        "the cumulative average time per unit for x units",
        "the time taken for the xth unit",
        "the total time for x units",
        "the time taken for the first unit"
      ],
      answer: 0,
      wrong: { 1: "The xth unit's time is total for x less total for x - 1.", 2: "The total is Y multiplied by x.", 3: "The first unit's time is a." },
      why: "Y is the cumulative average time per unit when x units have been made; a is the first unit's time and b the learning index.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-13", o: "d2c", type: "mc", marks: 2, diff: 2,
      stem: "Lowenna Co's first batch took 80 hours and its second batch 64 hours. Assuming the learning curve applies, what is the learning rate?",
      options: ["80%", "90%", "72%", "125%"],
      answer: 1,
      wrong: { 0: "This compares the second batch's time with the first's; the rule uses cumulative averages.", 2: "72 hours is the cumulative average for 2 batches, not the rate.", 3: "This divides the first batch's time by the second's, the wrong way round." },
      why: "Total for 2 batches = 80 + 64 = 144 hours; cumulative average = 72 hours. Learning rate = 72 ÷ 80 = 90%.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-14", o: "d2c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a way to find the time taken for the 20th unit of a product?",
      options: [
        "Total time for 20 units less total time for 19 units",
        "Cumulative average for 20 units x 20, less cumulative average for 19 units x 19",
        "Using Y = ax^b for 20 and 19 units and finding the difference in totals",
        "Reading the cumulative average time per unit for 20 units"
      ],
      answer: 3,
      wrong: { 0: "This is exactly how the time for one unit is found.", 1: "Average x units gives the totals, so this is the same method.", 2: "This uses the formula to find the same two totals." },
      why: "The cumulative average for 20 units is the average of all 20, which is higher than the time of the 20th unit itself.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-15", o: "d2c", type: "mc", marks: 2, diff: 3,
      stem: "Callan records that the cumulative average time per unit at Trelissane Co fell from 120 hours for 2 units to 96 hours for 4 units, and then to 86.4 hours for 8 units. What does this show?",
      options: [
        "A steady 80% learning rate throughout",
        "A steady 90% learning rate throughout",
        "Learning that has slowed from 80% to 90%",
        "Learning that has sped up from 90% to 80%"
      ],
      answer: 2,
      wrong: { 0: "From 4 to 8 units the average fell to 90%, not 80%.", 1: "From 2 to 4 units the average fell to 80%, not 90%.", 3: "The rate moved from 80% to 90%, which is slower learning, not faster." },
      why: "96 ÷ 120 = 80% for the first doubling; 86.4 ÷ 96 = 90% for the next. A higher rate means less improvement, so learning has slowed.",
      rev: ["solve", "fact"]
    },
    // d2d: the learning curve in budgets, and steady state
    {
      id: "d2d-01", o: "d2d", type: "mc", marks: 2, diff: 2,
      stem: "Pendraval Co's first unit of a new product took 400 hours; an 80% learning curve applies, and labour costs $15 an hour. What is the budgeted labour cost of the first 16 units?",
      options: ["$49,152", "$96,000", "$39,322", "$31,457"],
      answer: 2,
      wrong: { 0: "This allows for only three doublings (0.8³); 16 units is four doublings from 1.", 1: "This ignores learning: 16 x 400 hours x $15.", 3: "This allows for five doublings (0.8⁵), one too many." },
      why: "Cumulative average for 16 units = 400 x 0.8⁴ = 163.84 hours; total = 16 x 163.84 = 2,621.44 hours; cost = 2,621.44 x $15 = $39,322.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2d-02", o: "d2d", type: "num", marks: 2, diff: 3,
      stem: "The first unit of Ashvelle Co's product took 200 hours and an 80% learning curve applies (b = -0.3219). Learning will stop after the 32nd unit. How long will the 32nd unit take? Give your answer to the nearest hour.",
      answer: { value: 45, dp: 0, unit: "hours" },
      steps: [
        "Total for 32 units = 32 x 200 x 0.8⁵ = 32 x 65.536 = 2,097.15 hours.",
        "Total for 31 units = 31 x 200 x 31^-0.3219 = 31 x 66.21 = 2,052.49 hours.",
        "32nd unit = 2,097.15 - 2,052.49 = 44.66, so 45 hours."
      ],
      why: "The time for one unit is the difference between two totals; this unit's time then applies to every unit made after learning stops.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2d-03", o: "d2d", type: "mc", marks: 2, diff: 3,
      stem: "Brenvale Co has made 8 batches of a product. The first batch took 120 hours and a 90% learning curve applies. Labour costs $20 an hour. A new order is for 8 more batches. What is the budgeted labour cost of the new order?",
      options: ["$13,997", "$25,194", "$12,597", "$11,197"],
      answer: 3,
      wrong: { 0: "This is the cost of the first 8 batches, as if learning started again.", 1: "This is the cost of all 16 batches, including the 8 already made.", 2: "This multiplies the cumulative average for 16 batches by 8, not the extra time." },
      why: "Total for 16 = 16 x 120 x 0.9⁴ = 1,259.71 hours; total for 8 = 8 x 120 x 0.9³ = 699.84 hours. New order = 559.87 hours x $20 = $11,197.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2d-04", o: "d2d", type: "mc", marks: 2, diff: 2,
      stem: "Corrigan Co's first batch of a new product took 30 hours and an 85% learning curve applies. Labour costs $14 an hour and variable overhead $6 a labour hour. What is the budgeted labour and variable overhead cost of the first 8 batches, to the nearest $?",
      options: ["$2,063", "$4,800", "$3,468", "$2,948"],
      answer: 3,
      wrong: { 0: "This is the labour cost only, leaving out variable overhead.", 1: "This ignores learning: 8 x 30 hours x $20.", 2: "This allows for two doublings (0.85²); 8 batches is three." },
      why: "Total hours = 8 x 30 x 0.85³ = 8 x 18.42 = 147.39 hours. Cost = 147.39 x ($14 + $6) = $2,948. Overhead charged per labour hour falls with learning too.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2d-05", o: "d2d", type: "num", marks: 2, diff: 2,
      stem: "Bosvarne Co's first 32 units of a product took 2,097 hours in total, and the 32nd unit took 44.7 hours. Learning stops after the 32nd unit. How many hours will the first 50 units take in total? Give your answer to the nearest hour.",
      answer: { value: 2902, dp: 0, unit: "hours" },
      steps: [
        "Units 33 to 50 = 18 units, each taking the 32nd unit's time of 44.7 hours.",
        "18 x 44.7 = 804.6 hours.",
        "Total = 2,097 + 804.6 = 2,901.6, so 2,902 hours."
      ],
      why: "Once learning stops, each further unit takes the time of the last learning unit, not the cumulative average.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2d-06", o: "d2d", type: "mr", marks: 2, diff: 2,
      stem: "Fenwarde Co's new product will show a strong learning effect. Which TWO of the following are likely effects on its budgets?",
      options: [
        "Labour hours per unit will fall as output builds up",
        "The material usage budget per unit will fall in line with labour",
        "Standard labour times will need to allow for learning",
        "Fixed overheads will fall each time output doubles",
        "The sales price must rise to cover rising labour costs"
      ],
      answer: [0, 2],
      wrong: { 1: "Material per unit usually stays the same, as the design does not change.", 3: "Fixed costs do not depend on labour hours.", 4: "Labour cost per unit falls, so there is no pressure to raise price." },
      why: "Learning cuts hours per unit, so the labour budget and the standards used to judge efficiency must reflect it.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2d-07", o: "d2d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the learning curve in budgeting true or false?",
      rows: [
        "A later order is costed as total time after it less total time before it.",
        "After steady state, each unit takes the cumulative average time.",
        "A standard time set from the first unit's time, ignoring learning, will tend to give favourable efficiency variances.",
        "Learning affects the cash budget for labour."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Later orders take the extra time; in steady state each unit takes the last learning unit's time. A standard based on the first unit ignores learning and is too loose, and fewer hours mean less cash paid.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2d-08", o: "d2d", type: "mc", marks: 2, diff: 1,
      stem: "What is meant by steady state in the learning curve?",
      options: [
        "The point at which learning stops, so each further unit takes the same time",
        "The point at which the learning rate first applies",
        "The cumulative average time for all units",
        "A learning rate of 100% from the first unit"
      ],
      answer: 0,
      wrong: { 1: "Learning applies from the start; steady state is when it ends.", 2: "The cumulative average keeps falling for a while even after unit times are steady.", 3: "Steady state follows a period of learning; it is not the absence of learning from the start." },
      why: "In steady state no further learning happens: the task is mastered or machine speed limits it, so each unit takes the time of the last learning unit.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2d-09", o: "d2d", type: "num", marks: 2, diff: 3,
      stem: "Kilverne Co's first unit of a product took 50 hours and a 90% learning curve applies (b = -0.152) until the 20th unit, after which time per unit is constant. What is the total time for the first 50 units? Give your answer to the nearest hour.",
      answer: { value: 1444, dp: 0, unit: "hours" },
      steps: [
        "Total for 20 units = 20 x 50 x 20^-0.152 = 20 x 31.711 = 634.23 hours.",
        "Total for 19 units = 19 x 50 x 19^-0.152 = 19 x 31.959 = 607.23 hours.",
        "20th unit = 634.23 - 607.23 = 27.00 hours (26.995 unrounded).",
        "Units 21 to 50 = 30 x 26.995 = 809.86 hours.",
        "Total = 634.23 + 809.86 = 1,444.09, so 1,444 hours."
      ],
      why: "Use the formula up to the last learning unit, find that unit's time from two totals, then apply it to every later unit.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2d-10", o: "d2d", type: "mc", marks: 2, diff: 2,
      stem: "Rosgarth Co's product shows learning until the 32nd unit and is steady after that. The first unit took 200 hours; the cumulative average for 32 units is 65.54 hours; the 32nd unit took 44.66 hours. Labour costs $18 an hour. What standard labour cost per unit should be used for units after the 32nd?",
      options: ["$1,180", "$804", "$3,600", "$944"],
      answer: 1,
      wrong: { 0: "This uses the cumulative average for 32 units, which includes the slower early units.", 2: "This uses the first unit's time, ignoring all learning.", 3: "This assumes learning carries on to 64 units and uses a cumulative average." },
      why: "After steady state each unit takes the 32nd unit's time: 44.66 hours x $18 = $804.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2d-11", o: "d2d", type: "mc", marks: 2, diff: 1,
      stem: "When pricing a second order for a product already in production, the labour time should be found as ________. Which words correctly complete this sentence?",
      options: [
        "the time for the same number of units starting again from the first unit",
        "the time of the first unit times the new quantity",
        "the cumulative average for the first order times the new quantity",
        "total time for all units after the order less total time before it"
      ],
      answer: 3,
      wrong: { 0: "Learning carries on from units already made; it does not restart.", 1: "This ignores learning entirely.", 2: "The first order's average includes slower early units." },
      why: "Learning continues across orders, so the new order's time is the extra time on the cumulative curve.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2d-12", o: "d2d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) If learning is ignored in a budget, the labour cost of a new product will be overstated. (2) After learning stops, the cumulative average time per unit stays the same. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: the average keeps falling slowly as steady units, quicker than the average, are added.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: without learning, hours are budgeted at early, slower times." },
      why: "Ignoring learning budgets every unit at an early time. In steady state each new unit is quicker than the average, so the average still drifts down.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2d-13", o: "d2d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a likely use of the learning curve in budgeting?",
      options: [
        "Planning the labour needed for a new product",
        "Setting realistic standard times during early production",
        "Quoting prices for later orders",
        "Budgeting the material usage of a fully automated line"
      ],
      answer: 3,
      wrong: { 0: "Labour hours fall with learning, so the labour plan depends on it.", 1: "Standards must allow for learning or variances mislead.", 2: "Later orders cost less, which affects quotes." },
      why: "An automated line runs at machine speed with little human learning, and material usage is set by design; the curve is for labour-intensive work.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2d-14", o: "d2d", type: "mc", marks: 2, diff: 3,
      stem: "Saoirse is reviewing Merrowvane Engineering's first quarter making a new product. The standard labour time was set from the first unit's time, and the labour efficiency variance is large and favourable. What is the MOST likely explanation?",
      options: [
        "The workforce was unusually skilled",
        "The standard ignored the learning effect",
        "Labour was paid less than the standard rate",
        "Production was lower than budgeted"
      ],
      answer: 1,
      wrong: { 0: "Possible, but a standard based on the first unit will be beaten as soon as any learning occurs.", 2: "A lower pay rate gives a rate variance, not an efficiency variance.", 3: "Efficiency variances compare hours with standard hours for actual output, so volume alone does not create them." },
      why: "A standard set at the first unit's time ignores learning, so later units beat it and the variance looks favourable without any real improvement.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2d-15", o: "d2d", type: "mc", marks: 2, diff: 2,
      stem: "Talvarne Co has made 4 units of a product whose first unit took 500 hours; an 85% learning curve applies and labour costs $12 an hour. What is the labour cost of the next 4 units?",
      options: ["$29,478", "$17,340", "$12,138", "$14,739"],
      answer: 2,
      wrong: { 0: "This is the cost of all 8 units.", 1: "This is the cost of the first 4 units.", 3: "This multiplies the cumulative average for 8 units by 4, not the extra time." },
      why: "Total for 8 = 8 x 500 x 0.85³ = 2,456.5 hours; total for 4 = 4 x 500 x 0.85² = 1,445 hours. Next 4 = 1,011.5 hours x $12 = $12,138.",
      rev: ["solve", "fact"]
    },
    // d2e: strengths and limits of forecasting methods and the learning curve
    {
      id: "d2e-01", o: "d2e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are advantages of least-squares regression over the high-low method?",
      options: [
        "It uses all the data points rather than two",
        "It needs no assumptions about the shape of the relationship",
        "Its reliability can be judged with the coefficient of determination",
        "It gives reliable forecasts far outside the data range",
        "It proves that activity causes cost"
      ],
      answer: [0, 2],
      wrong: { 1: "Simple regression assumes a straight line, as high-low does.", 3: "Extrapolation is unreliable whatever method is used.", 4: "No statistical method proves cause." },
      why: "Regression fits the best line through every observation, and r² shows how much of the variation the line explains.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2e-02", o: "d2e", type: "mc", marks: 2, diff: 2,
      stem: "Over five years, Wenvarra Co's ice cream sales and the number of drownings at local beaches show a strong positive correlation. What is the BEST explanation?",
      options: [
        "Ice cream sales cause drownings",
        "Both are driven by a third factor, hot weather",
        "The correlation proves the data are wrong",
        "Drownings cause ice cream sales to rise"
      ],
      answer: 1,
      wrong: { 0: "Correlation does not show cause; there is no reason one would cause the other.", 2: "The data may be correct; the link is real but not causal.", 3: "There is no causal link this way either." },
      why: "A strong correlation can arise because both variables respond to a third factor. Here hot weather raises both, so neither causes the other.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2e-03", o: "d2e", type: "mc", marks: 2, diff: 2,
      stem: "Amara forecasts Lanvarro Co's sales for the next eight quarters by extending a trend found from ten years of data. A new competitor entered the market last month. What is the main weakness of her forecast?",
      options: [
        "Ten years of data is too little",
        "It assumes the past pattern continues despite the rival",
        "Time series analysis cannot show seasonal variations in sales",
        "The trend is too accurate to be useful"
      ],
      answer: 1,
      wrong: { 0: "Ten years is plenty; if anything, early years may be out of date.", 2: "Time series analysis separates out seasonal variations.", 3: "Accuracy in the past is not the problem; relevance to the future is." },
      why: "Time series forecasts assume the trend and seasonal pattern carry on; a change such as a new competitor can break the pattern.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2e-04", o: "d2e", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the limits of forecasting methods true or false?",
      rows: [
        "Forecasts further into the future are generally less reliable.",
        "A single outlier can distort a regression line.",
        "Time series analysis can predict one-off events such as strikes.",
        "A correlation coefficient near 0 shows that no linear relationship was found."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "Errors grow over time and outliers pull the line. One-off events are random and cannot be forecast from the pattern. r near 0 means no linear relationship was found.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2e-05", o: "d2e", type: "mc", marks: 2, diff: 2,
      stem: "Roskelly Builders uses an 80% learning curve to budget a contract for 40 timber-frame houses. During the contract, a third of its carpenters leave and are replaced. What effect is this MOST likely to have?",
      options: [
        "The learning effect will be weaker than budgeted",
        "Learning will speed up, as new staff are keen",
        "Material costs will fall below budget",
        "Fixed overheads will rise"
      ],
      answer: 0,
      wrong: { 1: "New staff start at the beginning of the curve, so average time rises.", 2: "Staff turnover does not reduce material usage.", 3: "Turnover affects labour time, not fixed overheads directly." },
      why: "The learning curve assumes a stable workforce; new staff must learn the task afresh, so actual hours exceed the budget built on the curve.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2e-06", o: "d2e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are limitations of the learning curve model?",
      options: [
        "The learning rate is hard to estimate before production starts",
        "It applies best to highly automated processes",
        "Learning may not continue at a constant rate",
        "It ignores labour costs",
        "It can be used only for services"
      ],
      answer: [0, 2],
      wrong: { 1: "It applies best to labour-intensive work, not automated work.", 3: "Labour time and cost are exactly what it models.", 4: "It is used for products and services alike, wherever work is repetitive." },
      why: "The rate is an estimate until actual times are recorded, and real learning is rarely smooth: it slows, stops or is broken by changes.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2e-07", o: "d2e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) A learning curve budget will be wrong if production stops for several weeks part way through. (2) A learning curve is more useful for a product made in short runs with frequent design changes. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: frequent changes keep restarting the learning, so the curve is less useful.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: after a long break, workers lose some skill and times rise." },
      why: "Learning needs continuous, repeated work on a stable task; long breaks and design changes both interrupt it.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2e-08", o: "d2e", type: "mc", marks: 2, diff: 1,
      stem: "Forecasting beyond the range of the data used to build a model is called ________. Which word correctly completes this sentence?",
      options: ["interpolation", "correlation", "regression", "extrapolation"],
      answer: 3,
      wrong: { 0: "Interpolation is forecasting within the data range.", 1: "Correlation measures how closely two variables move together.", 2: "Regression is the method of fitting the line." },
      why: "Extrapolation assumes the relationship holds outside the observed range, which is why it is less reliable than interpolation.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2e-09", o: "d2e", type: "mc", marks: 2, diff: 3,
      stem: "Penmorva Co's regression of overhead cost on machine hours gives r = 0.35. Its management accountant says the line should not be used for budgeting. Why?",
      options: [
        "r is negative, so cost falls as hours rise",
        "Machine hours explain only about 12% of cost changes",
        "r must be exactly 1 before any regression line can be used",
        "Regression lines cannot be used for overheads"
      ],
      answer: 1,
      wrong: { 0: "r = 0.35 is positive, not negative.", 2: "r rarely equals 1; a high r such as 0.9 is usually good enough.", 3: "Regression is commonly used to estimate overheads." },
      why: "r² = 0.35² = 0.1225, so machine hours explain only about 12% of the change in cost; other factors drive most of it.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2e-10", o: "d2e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is the LEAST likely reason for actual learning at a factory to differ from the learning curve in the budget?",
      options: [
        "Workers paid a fixed wage have little reason to speed up",
        "The product's design is changed several times",
        "The price of the product's main material rises",
        "Staff turnover is higher than expected"
      ],
      answer: 2,
      wrong: { 0: "Motivation affects how fast workers improve.", 1: "Design changes restart parts of the learning.", 3: "New staff start at the top of the curve." },
      why: "A material price rise changes material cost, not the speed at which workers learn; the other three all change labour times.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2e-11", o: "d2e", type: "match", marks: 2, diff: 2,
      stem: "Match each weakness to the forecasting method it MOST applies to.",
      rows: [
        "Relies on only two observations",
        "Assumes past seasonal patterns repeat",
        "Assumes a constant rate of improvement in labour time"
      ],
      cols: ["High-low method", "Time series analysis", "Learning curve"],
      answer: [0, 1, 2],
      why: "High-low uses the highest and lowest points only; time series projects past trend and seasonality; the learning curve assumes a constant learning rate.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2e-12", o: "d2e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a limitation of least-squares regression?",
      options: [
        "It assumes a straight-line relationship",
        "It assumes one variable explains the other",
        "It uses every observation in the data",
        "It is distorted by outliers"
      ],
      answer: 2,
      wrong: { 0: "A curved relationship is fitted poorly by a straight line.", 1: "Simple regression ignores other factors that may drive cost.", 3: "Extreme values pull the line towards them." },
      why: "Using every observation is regression's strength over the high-low method, not a limitation.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2e-13", o: "d2e", type: "mc", marks: 2, diff: 3,
      stem: "Kenji budgets a 32-unit contract for Gorvane Co with an 85% learning curve from the first unit onwards. The first unit was made in a new way that the team will not use again. What is the main problem with his budget?",
      options: [
        "The first-unit time may not reflect the true starting point of the curve",
        "The learning rate must be 100% for a new process",
        "Learning curves cannot be used for contracts",
        "32 units is too few for any learning"
      ],
      answer: 0,
      wrong: { 1: "A 100% rate means no learning, which is unlikely for a new labour-intensive task.", 2: "Contracts of repeated units are a common use of the curve.", 3: "Learning is usually strongest over the first units." },
      why: "The curve is anchored on the first unit's time; if that unit was untypical, every later estimate is based on the wrong starting point.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2e-14", o: "d2e", type: "mc", marks: 2, diff: 2,
      stem: "Bryony at Carvellan Co wants to improve a sales forecast built from a time series. Which step would MOST improve it?",
      options: [
        "Adjust the projection for known changes in the market",
        "Use only the last two quarters of data",
        "Remove the seasonal variations from the forecast",
        "Assume random variations will be large every quarter"
      ],
      answer: 0,
      wrong: { 1: "Two quarters cannot show a trend or a seasonal pattern.", 2: "Leaving out seasonality makes each quarter's forecast less accurate.", 3: "Random variations cannot be forecast; assuming large ones adds no information." },
      why: "Time series only project the past; adding management judgement and market information about known changes makes the forecast more realistic.",
      rev: ["solve", "fact"]
    },
    // added 2026-11-24: cases (Section A style)
    {
      id: "d2a-16", o: "d2a", type: "num", marks: 2, diff: 3,
      stem: "Corvant Co is forecasting its machine maintenance costs. In January, when a cost index stood at 100, the factory ran 4,000 machine hours and maintenance cost $30,000. In June, when the index stood at 105, it ran 7,000 machine hours and maintenance cost $44,100. These were the lowest and highest activity levels of the half-year. Next quarter the index is expected to be 108 and the factory expects to run 6,000 machine hours a month. Using the high-low method, what is the forecast maintenance cost for a month next quarter? Give your answer to the nearest $.",
      answer: { value: 41040, dp: 0, unit: "$" },
      steps: [
        "Restate June at January prices: $44,100 ÷ 1.05 = $42,000.",
        "Variable cost = ($42,000 - $30,000) ÷ (7,000 - 4,000) = $4 a machine hour.",
        "Fixed cost = $30,000 - 4,000 x $4 = $14,000 (index 100).",
        "Forecast at index 100 = $14,000 + 6,000 x $4 = $38,000.",
        "At index 108: $38,000 x 1.08 = $41,040."
      ],
      why: "Costs must be at the same price level before high-low is applied, or inflation is mistaken for variable cost; the result is then inflated to the forecast period's prices.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2b-16", o: "d2b", type: "num", marks: 2, diff: 2,
      stem: "Pellow Couriers Co has used five months' data to relate its monthly delivery costs (y, in $'000) to the number of deliveries (x, in hundreds). The totals are: Σx = 50, Σy = 400, Σxy = 4,200 and Σx² = 540. The manager wants a forecast for a month with 1,400 deliveries. Using least squares regression (the formulae are on the formulae sheet), what is the forecast delivery cost for that month? Give your answer in $'000.",
      answer: { value: 100, dp: 0, unit: "$'000" },
      steps: [
        "b = (nΣxy - ΣxΣy) ÷ (nΣx² - (Σx)²) = (5 x 4,200 - 50 x 400) ÷ (5 x 540 - 50²) = 1,000 ÷ 200 = 5.",
        "a = Σy ÷ n - b x Σx ÷ n = 80 - 5 x 10 = 30.",
        "1,400 deliveries is x = 14: y = 30 + 5 x 14 = 100, so $100,000."
      ],
      why: "The regression line y = a + bx gives a fixed cost of $30,000 and $5,000 for each hundred deliveries; x must be entered in the units the line was built on (hundreds).",
      rev: ["solve", "fact"]
    },
    {
      id: "d2c-16", o: "d2c", type: "mc", marks: 2, diff: 2,
      stem: "Stavely Marine Co builds boat hulls in batches for a new customer. The first batch took 200 labour hours. Records show that the first four batches took 512 hours in total. The production planner wants to know the rate of learning to budget for later batches. What rate of learning has Stavely experienced?",
      options: ["64%", "86%", "52%", "80%"],
      answer: 3,
      wrong: {
        0: "This is r squared: four batches is two doublings of output, so take the square root of 0.64.",
        1: "This treats four batches as three doublings of output (a cube root); output has doubled only twice.",
        2: "This compares the average of batches 2 to 4 with the first batch; the learning rate compares cumulative averages."
      },
      why: "Average time for four batches = 512 ÷ 4 = 128 hours. Four batches is two doublings, so r² = 128 ÷ 200 = 0.64 and r = 0.8: an 80% learning rate.",
      rev: ["solve", "fact"]
    },
    {
      id: "d2d-16", o: "d2d", type: "num", marks: 2, diff: 3,
      stem: "Hemsby Robotics Co is budgeting labour hours for a contract of 12 identical units. The first unit is expected to take 100 hours, and a 90% learning curve applies until the eighth unit is completed. From the ninth unit onwards learning stops, and every unit takes as long as the eighth. The learning index for a 90% curve is -0.152. How many labour hours should Hemsby budget for the 12 units? Give your answer to the nearest hour.",
      answer: { value: 833, dp: 0, unit: "hours" },
      steps: [
        "Cumulative average for 8 units = 100 x 0.9³ = 72.9 hours; total = 583.2 hours.",
        "Cumulative average for 7 units = 100 x 7^-0.152 = 74.40 hours; total = 520.77 hours.",
        "Eighth unit = 583.20 - 520.77 = 62.43 hours.",
        "Units 9 to 12 = 4 x 62.43 = 249.73 hours.",
        "Total = 583.20 + 249.73 = 832.93, so 833 hours."
      ],
      why: "Once learning stops, each later unit takes the time of the last unit made under learning: the eighth unit's time, found as the total for 8 units less the total for 7.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: [
    {
      id: "mtq-d2-01", area: "d", o: ["d2b", "d2c", "d2d", "d2e"],
      scenario: "Morvellan Electronics Co is preparing next year's budget. Its production overheads appear to depend on machine hours, and six months of data are shown below; from them, n = 6, Σx = 48, Σy = 234, Σxy = 1,976, Σx² = 418 and Σy² = 9,458. Machine hours next year are expected to stay within the range of the data. The company is also launching the X200 circuit board, made in batches by hand. The first batch is expected to take 120 direct labour hours, and the engineers expect an 85% learning curve to apply (b = -0.2345). Direct labour is paid $22 an hour. Staff turnover in the assembly team has been high this year.",
      table: { caption: "Morvellan Electronics Co: overheads and machine hours", head: ["Month", "Machine hours ('000), x", "Overheads ($'000), y"], rows: [["1", 5, 30], ["2", 7, 38], ["3", 8, 36], ["4", 10, 45], ["5", 12, 52], ["6", 6, 33]] },
      items: [
        {
          id: "mtq-d2-01-1", type: "num", marks: 2, diff: 2,
          stem: "Using least-squares regression, what is the variable overhead per thousand machine hours (b), in $'000? Give your answer to two decimal places.",
          answer: { value: 3.06, dp: 2, unit: "" },
          steps: [
            "nΣxy - ΣxΣy = 6 x 1,976 - 48 x 234 = 11,856 - 11,232 = 624.",
            "nΣx² - (Σx)² = 6 x 418 - 48² = 2,508 - 2,304 = 204.",
            "b = 624 ÷ 204 = 3.06."
          ],
          why: "b = (nΣxy - ΣxΣy) ÷ (nΣx² - (Σx)²): about $3,060 of overhead for each extra thousand machine hours.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d2-01-2", type: "mc", marks: 2, diff: 2,
          stem: "Morvellan's management accountant has also fitted a regression line to the last 24 months of data, which covers the same range of machine hours: y = 15.20 + 2.95x, with x in thousands of machine hours and y in $'000. Using this line, what overhead is forecast for a month with 9,000 machine hours?",
          options: ["$139,750", "$41,750", "$26,550", "$18,150"],
          answer: 1,
          wrong: { 0: "This swaps a and b: 2.95 + 15.20 x 9.", 2: "This leaves out the fixed overhead a.", 3: "This adds a and b without multiplying b by the machine hours." },
          why: "x is in thousands, so x = 9: y = 15.20 + 2.95 x 9 = 15.20 + 26.55 = 41.75, that is $41,750.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d2-01-3", type: "num", marks: 2, diff: 2,
          stem: "What is the total budgeted labour time for the first 8 batches of the X200? Give your answer to the nearest hour.",
          answer: { value: 590, dp: 0, unit: "hours" },
          steps: [
            "8 batches is three doublings from 1.",
            "Cumulative average = 120 x 0.85³ = 120 x 0.614125 = 73.695 hours.",
            "Total = 8 x 73.695 = 589.56, so 590 hours."
          ],
          why: "The learning curve gives the cumulative average time per batch; multiply by the number of batches for the total.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d2-01-4", type: "mc", marks: 2, diff: 3,
          stem: "After the first 8 batches, a further 8 batches of the X200 are ordered. What is the budgeted labour cost of the further 8 batches, to the nearest $?",
          options: ["$22,050", "$12,970", "$9,079", "$11,025"],
          answer: 2,
          wrong: { 0: "This is the cost of all 16 batches.", 1: "This is the cost of the first 8 batches, as if learning started again.", 3: "This multiplies the cumulative average for 16 batches by 8, not the extra time." },
          why: "Total for 16 = 16 x 120 x 0.85⁴ = 1,002.25 hours; total for 8 = 589.56 hours. Extra = 412.69 hours x $22 = $9,079.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d2-01-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Morvellan's forecasts true or false?",
          rows: [
            "About 96% of the variation in overheads is explained by machine hours (r = 0.979).",
            "The learning effect will reduce the material cost of each X200 batch.",
            "A forecast for a month of 25,000 machine hours would be as reliable as one for 9,000.",
            "The high staff turnover makes it likely that actual X200 hours will exceed the budget."
          ],
          cols: ["True", "False"],
          answer: [0, 1, 1, 0],
          why: "r² = 0.979² = 0.958. Learning cuts labour time, not material. 25,000 hours is far outside the 5,000-12,000 range. New staff restart the curve, so hours rise.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: [
    {
      id: "cr-d2-01", area: "d", o: ["d2c", "d2d", "d2e"],
      scenario: "Orrin Scientific Co makes medical imaging equipment. In January it won a fixed-price contract to supply 32 Halcyon scanners, a new model, to a group of private clinics over 18 months. Each scanner is assembled by hand by a team of 12 skilled technicians. Before production began, the management accountant prepared the labour budget for the contract from the engineers' estimates: the first scanner would take 400 direct labour hours, a 90% learning curve would apply until the 16th scanner, and after that each scanner would take the same time as the 16th (steady state). Direct labour is paid $28 an hour, and variable production overhead is charged at $12 a direct labour hour. The budget was used to set the contract price and the standard labour time per scanner for monthly variance reports. The first 8 scanners are now complete. The production records show that the first scanner took 420 hours and the first 8 took 2,560 hours in total. The production manager explains: 'Three of our twelve technicians left in March and their replacements had to be trained. Production stopped for two weeks in April when a supplier failed to deliver a component. And the clinics asked for two design changes after the third scanner.' The monthly reports have shown large adverse labour efficiency variances. The sales director now wants to use the budgeted labour cost per scanner for the contract as the basis for pricing a new tender for 20 Halcyon scanners for a hospital. The learning curve formula is Y = ax^b, where b = log LR ÷ log 2; for a 90% learning rate, b = -0.152.",
      items: [
        {
          id: "cr-d2-01-1", type: "fill", marks: 8, diff: 2, unit: "budget",
          stem: "Complete the labour and variable overhead budget for the 32 scanners as it was prepared before production began, using the engineers' estimates. Work in unrounded figures and round each answer as stated; price the total hours as rounded to the nearest hour.",
          lines: [
            { t: "Cumulative average time per scanner for the first 16 scanners (hours, two decimal places)", gap: { value: 262.44, dp: 2 } },
            { t: "Total time for the first 16 scanners (hours, nearest hour)", gap: { value: 4199, dp: 0 } },
            { t: "Total time for the first 15 scanners (hours, nearest hour)", gap: { value: 3975, dp: 0 } },
            { t: "Time for the 16th scanner, from the unrounded totals for 16 and 15 scanners (hours, two decimal places)", gap: { value: 223.63, dp: 2 } },
            { t: "Time for scanners 17 to 32, from the unrounded time of the 16th scanner (hours, nearest hour)", gap: { value: 3578, dp: 0 } },
            { t: "Total time for 32 scanners (hours, nearest hour)", gap: { value: 7777, dp: 0 }, total: true },
            { t: "Direct labour cost at $28 an hour ($, nearest $)", gap: { value: 217756, dp: 0 } },
            { t: "Variable production overhead at $12 an hour ($, nearest $)", gap: { value: 93324, dp: 0 } },
            { t: "Total labour and variable overhead ($, nearest $)", gap: { value: 311080, dp: 0 }, total: true }
          ],
          steps: [
            "16 scanners is four doublings: cumulative average = 400 x 0.9⁴ = 400 x 0.6561 = 262.44 hours.",
            "Total for 16 = 16 x 262.44 = 4,199.04, so 4,199 hours.",
            "Total for 15 = 15 x 400 x 15^-0.152 = 15 x 265.03 = 3,975.4, so 3,975 hours.",
            "16th scanner = 4,199.04 - 3,975.41 = 223.63 hours (from the rounded totals, 4,199 - 3,975 = 224 would be wrong at two decimal places).",
            "Scanners 17 to 32 = 16 x 223.63 = 3,578.1, so 3,578 hours.",
            "Total = 4,199.04 + 3,578.11 = 7,777.15, so 7,777 hours.",
            "Labour = 7,777 x $28 = $217,756; variable overhead = 7,777 x $12 = $93,324; total = $311,080."
          ],
          why: "The curve applies to the cumulative average until steady state; the last learning unit's time is the difference between two totals, and every later unit takes that time.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-d2-01-2", type: "num", marks: 3, diff: 2,
          stem: "Using the production records for the first 8 scanners, calculate the learning rate actually achieved, assuming it has been constant. Give your answer as a percentage to one decimal place.",
          answer: { value: 91.3, dp: 1, unit: "%" },
          steps: [
            "Actual cumulative average for 8 scanners = 2,560 ÷ 8 = 320 hours.",
            "From 1 to 8 scanners is three doublings: 320 = 420 x LR³.",
            "LR³ = 320 ÷ 420 = 0.7619.",
            "LR = 0.7619^(1/3) = 0.9134, that is 91.3%."
          ],
          why: "Over three doublings the cumulative average falls to LR³ of the first unit's time, so the actual rate is the cube root of the ratio of the two times.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-d2-01-3", type: "write", marks: 9, diff: 3,
          stem: "Using the scenario and your answers above, discuss the effect of the learning curve on Orrin's budgets for the Halcyon contract, and the limitations of using the learning curve model here, including whether the budgeted labour cost should be used to price the new tender.",
          guide: [
            { p: "Learning has a large effect on the budget: without it, 32 scanners at 400 hours would need 12,800 hours, against about 7,777 budgeted (about 39% fewer), so learning drives the contract price and the labour plan (credit correct reasoning on the learner's own figures from tasks 1 and 2).", m: 1 },
            { p: "Labour and variable overhead fall with learning, so the cash budget, the number of technicians needed and the delivery schedule all depend on the rate assumed.", m: 1 },
            { p: "The first 8 scanners took 2,560 hours against 2,333 budgeted (8 x 400 x 0.9³), about 227 hours or 10% over.", m: 1 },
            { p: "Actual learning (about 91%) is slower than the 90% budgeted and the first scanner took 420 not 400 hours, so actual hours will exceed the budget and the fixed-price contract will earn less than planned.", m: 1 },
            { p: "The adverse efficiency variances partly reflect a budget built on estimates that proved optimistic, a planning error, not only poor performance by the technicians.", m: 1 },
            { p: "The standard time per scanner should be revised to the learning actually achieved, or variances should be split into planning and operational parts, so reports are fair and useful.", m: 1 },
            { p: "The learning rate was estimated before production, with no history for a new model; any estimate of rate and first-unit time is uncertain.", m: 1 },
            { p: "The model assumes a stable workforce: the three leavers and their trainees restarted part of the learning, breaking the curve.", m: 1 },
            { p: "The model assumes continuous work: the two-week stoppage in April may have caused skills to be lost, raising times afterwards.", m: 1 },
            { p: "The model assumes the task is unchanged: the two design changes after the third scanner mean part of the learning began again.", m: 1 },
            { p: "The point at which steady state is reached (the 16th scanner) is also an estimate; learning may stop earlier or later.", m: 1 },
            { p: "Hand assembly by a skilled team is labour-intensive, repetitive work, so the model is a reasonable basis here, but the results are sensitive to small changes in the rate (91.3% against 90%).", m: 1 },
            { p: "The actual rate of 91.3% is based on only 8 scanners and on disrupted conditions, so it may not show the true underlying rate either.", m: 1 },
            { p: "Pricing the new tender on the contract's budgeted labour cost would be wrong: the budget's assumptions have proved optimistic, so the price could be too low to cover cost.", m: 1 },
            { p: "If the new scanners follow the current contract, the team will already be in or near steady state, so their time per unit would be close to the steady-state time, well below the contract's average; pricing on the average could overprice and lose the tender.", m: 1 },
            { p: "A gap between the two contracts, or design changes wanted by the hospital, would mean some learning is lost and the early hospital scanners take longer than the steady-state time.", m: 1 },
            { p: "The tender should be costed from updated actual data (revised rate and steady-state time), with a margin for risk, and the effects of labour turnover and further design changes considered.", m: 1 }
          ],
          model: "Effect on the budget. Learning has a very large effect on the Halcyon budget. Without it, 32 scanners at 400 hours each would need 12,800 hours; with a 90% curve to the 16th scanner and steady state after, the budget needs only about 7,777 hours, costing $311,080 in labour and variable overhead. The contract price, the number of technicians, the delivery schedule and the cash budget were all built on that figure. The first 8 scanners show that the estimates were optimistic: they took 2,560 hours against 2,333 budgeted (8 x 400 x 0.9³), about 10% over; the first took 420 hours, not 400, and the rate achieved is about 91.3%, slower than 90%. Actual hours will therefore exceed the budget, and on a fixed-price contract the margin will fall. The large adverse efficiency variances are partly the result of this: the standard was set from estimates that proved wrong, so the variances mix a planning error with operational performance. Orrin should revise the standard time to the learning actually achieved, or split the variances into planning and operational parts, so that the technicians are judged fairly.\n\nLimitations. The learning rate and first-unit time for a new model are only estimates. The model also assumes conditions that did not hold. It needs a stable workforce, but three of the twelve technicians left and their replacements had to start learning again. It needs continuous work, but the two-week stoppage in April is likely to have cost some of the skill gained. It needs an unchanged task, but two design changes after the third scanner restarted part of the learning. The point at which steady state is reached is also uncertain. Hand assembly is the kind of repetitive, labour-intensive work the model suits, but its results are sensitive to small changes in the rate. Even the actual rate of 91.3% rests on only 8 scanners made in disrupted conditions, so it may not be the true underlying rate.\n\nPricing the tender. The sales director should not simply use the budgeted cost per scanner. Its assumptions have already proved optimistic, so a price based on it could fail to cover cost. On the other hand, if the hospital's scanners are made after this contract, the team will already be at or near steady state, so each scanner should take about the steady-state time, well below the contract's average; a price based on the average could be too high and lose the tender. A gap between the contracts, or design changes for the hospital, would cost some of that learning. Orrin should cost the tender from updated figures: the learning rate and steady-state time actually being achieved, an allowance for further staff turnover or design changes, and a margin for the risk that remains.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ]
};
