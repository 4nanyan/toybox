// ACCA MA part D3: Flexible budgets. Original content (see acca/tools/FORMAT.md).
(window.ACCA_MA_DATA = window.ACCA_MA_DATA || {}).d3 = {
  lessons: {
    d3a: {
      cap: "Fixed or flexible",
      tldr: "A fixed budget stays at one planned output; a flexible budget moves with output, so control compares like with like.",
      icon: "scale",
      points: [
        { h: "Fixed budget", t: "A **fixed budget** is set for one planned level of activity and is not changed when actual activity turns out different. The master budget is usually prepared this way." },
        { h: "Flexible budget", t: "A **flexible budget** recognises **cost behaviour**: variable costs move with activity, fixed costs stay the same and semi-variable costs move only in their variable part." },
        { h: "Two uses of flexing", t: "At the **planning** stage a flexible budget can show costs at several possible activity levels. At the **control** stage the budget is **flexed** to the output actually achieved." },
        { h: "Why fixed misleads", t: "If output differs from plan, comparing actual costs with a fixed budget mixes the effect of **volume** with the effect of **spending**. Low output makes costs look well controlled; high output makes them look overspent." },
        { h: "Like with like", t: "Budgetary control compares actual results with the **flexed budget**, so each variance shows what was spent against what should have been spent for the **actual output**." },
        { h: "Fair to managers", t: "A production manager rarely controls sales volume. Flexing removes the volume effect, so managers answer for **spending and efficiency**, the things they can control." },
        { h: "When fixed fits", t: "A fixed budget suits areas where activity is **predictable** or costs are **mostly fixed or discretionary**, such as head office administration, training or research spending limits." },
        { h: "Limits of flexing", t: "Flexing needs every cost split into fixed and variable parts. Splitting **semi-variable** and **stepped** costs relies on estimates, and the split holds only within the relevant range." }
      ],
      visual: {
        kind: "compare", title: "Fixed and flexible budgets",
        cols: ["Fixed budget", "Flexible budget"],
        rows: [
          { h: "Activity level", cells: ["One planned level only", "Adjusted to actual or several levels"] },
          { h: "Cost behaviour", cells: ["Not used once set", "Variable, fixed and semi-variable separated"] },
          { h: "Main use", cells: ["Planning and spending limits", "Control of costs that vary"] },
          { h: "Variances show", cells: ["Volume and spending mixed together", "Spending and efficiency at actual output"] },
          { h: "Best fit", cells: ["Predictable activity, mostly fixed costs", "Uncertain activity, mostly variable costs"] }
        ]
      },
      terms: [
        { t: "Fixed budget", d: "A budget prepared for a single level of activity that is not adjusted when actual activity differs." },
        { t: "Flexible budget", d: "A budget that recognises cost behaviour and so changes as the level of activity changes." },
        { t: "Flexed budget", d: "The budget recalculated for the activity level actually achieved, used to compare with actual results." },
        { t: "Budget cost allowance", d: "The cost a budget holder is expected to incur at the actual level of activity: fixed costs plus variable cost per unit times actual units." },
        { t: "Budgetary control", d: "Comparing actual results with the budget, finding the reasons for differences and acting on them." }
      ],
      example: {
        scenario: "Tolland Ltd budgeted to make 10,000 units with variable costs of $15 a unit and fixed costs of $50,000. It made 12,000 units and spent $236,000 in total.",
        steps: [
          "Fixed budget cost = 10,000 x $15 + $50,000 = $200,000.",
          "Against the fixed budget: $236,000 - $200,000 = $36,000 adverse.",
          "Flexed budget cost = 12,000 x $15 + $50,000 = $230,000.",
          "Against the flexed budget: $236,000 - $230,000 = $6,000 adverse.",
          "The other $30,000 (2,000 extra units x $15) is simply the cost of making more units."
        ],
        answer: "Only $6,000 of the $36,000 difference is overspending; $30,000 is the expected cost of the higher output."
      },
      traps: [
        { wrong: "Compare actual costs with the original budget.", right: "Compare them with the budget flexed to actual output, or volume hides the real spending." },
        { wrong: "Costs below the fixed budget mean good control.", right: "Output may simply have been lower; the flexed budget may show an overspend." },
        { wrong: "A fixed budget is useless if output changes.", right: "It still sets targets and spending limits, especially for fixed and discretionary costs." },
        { wrong: "Flexible budgets are only made after the period.", right: "They can also be made in advance at several activity levels for planning." }
      ],
      check: {
        q: "Which budget should actual costs be compared with for control when output differs from plan?",
        options: ["The original fixed budget", "The budget flexed to actual output", "Last year's actual costs"],
        answer: 1,
        why: "A budget flexed to actual output shows what costs should have been for the work actually done, so the comparison is like with like."
      }
    },
    d3b: {
      cap: "Flexing a budget",
      tldr: "Flex each line by its behaviour: variable in proportion, fixed unchanged, semi-variable in its variable part, stepped by the steps.",
      icon: "chart",
      points: [
        { h: "Find each cost's behaviour", t: "Before flexing, sort each cost into **variable**, **fixed**, **semi-variable** or **stepped fixed**. A budget given at two activity levels lets you find the behaviour with the **high-low** method." },
        { h: "Variable costs", t: "Flex in proportion: **variable cost per unit x actual units**. Revenue is flexed the same way, at the **budgeted** selling price." },
        { h: "Fixed costs", t: "Leave **unchanged** at the budgeted amount, as long as actual activity stays within the relevant range. Never spread them pro rata." },
        { h: "Semi-variable costs", t: "Split into a fixed part and a variable part. Flexed cost = **fixed part + variable rate x actual units**. Only the variable part moves." },
        { h: "Stepped fixed costs", t: "Work out how many **steps** the actual activity needs (for example, one supervisor per 5,000 units **or part**) and cost those steps. Round up when part of a step is used." },
        { h: "High-low for two levels", t: "Variable rate = **difference in cost ÷ difference in activity**. Fixed part = total cost at either level less variable rate x that activity. Remove any step in fixed cost first." },
        { h: "Budget cost allowance", t: "The flexed cost of a line is its **budget cost allowance**: what the budget holder should have spent at actual activity. Actual cost less allowance gives the variance." },
        { h: "Prices stay budgeted", t: "A flexed budget changes **volumes only**. It uses budgeted prices and rates, so differences in prices paid or charged show up as variances." }
      ],
      visual: {
        kind: "curve", title: "How costs move when a budget is flexed",
        x: "Activity (units)", y: "Total cost ($)",
        lines: [
          { label: "Variable: in proportion", shape: "variable" },
          { label: "Fixed: unchanged", shape: "fixed" },
          { label: "Semi-variable: from a fixed base", shape: "semi" },
          { label: "Stepped: jumps at each step", shape: "stepped" }
        ],
        note: "Flex each line along its own shape to the actual activity."
      },
      terms: [
        { t: "Flexing", d: "Recalculating a budget for a different level of activity using the behaviour of each cost and revenue." },
        { t: "Semi-variable cost", d: "A cost with a fixed part and a part that varies with activity, such as power with a standing charge." },
        { t: "Stepped fixed cost", d: "A cost that is fixed over a range of activity, then rises to a new level when the range is passed." },
        { t: "High-low method", d: "Finding the variable rate from the change in cost between the highest and lowest activity levels, then the fixed part." },
        { t: "Relevant range", d: "The range of activity over which the assumed cost behaviour holds." }
      ],
      example: {
        scenario: "Hexham Plastics budgeted 8,000 units. Materials are $9 a unit, power is $21,000 at 8,000 units and $24,000 at 10,000 units, there is one supervisor at $15,000 for each 4,000 units or part, and rent is $40,000. It made 9,000 units.",
        steps: [
          "Materials: 9,000 x $9 = $81,000.",
          "Power: variable rate = ($24,000 - $21,000) ÷ 2,000 = $1.50; fixed part = $21,000 - 8,000 x $1.50 = $9,000.",
          "Flexed power = $9,000 + 9,000 x $1.50 = $22,500.",
          "Supervisors: 9,000 ÷ 4,000 = 2.25, so 3 are needed: 3 x $15,000 = $45,000.",
          "Rent stays at $40,000.",
          "Flexed cost = $81,000 + $22,500 + $45,000 + $40,000 = $188,500."
        ],
        answer: "The flexed budget for these costs at 9,000 units is $188,500, each line flexed by its own behaviour."
      },
      traps: [
        { wrong: "Flex every line by actual ÷ budget output.", right: "Only variable costs and revenue move in proportion; fixed costs stay put." },
        { wrong: "Flex a semi-variable cost in full.", right: "Only its variable part moves; the fixed part stays the same." },
        { wrong: "Flex using the actual prices paid.", right: "A flexed budget keeps budgeted prices; price differences become variances." },
        { wrong: "A part-used step can be ignored.", right: "A step is needed in full once any part of it is used, so round up." },
        { wrong: "Use a full cost per unit that includes fixed overhead.", right: "Strip out the fixed overhead per unit first; it is fixed in total." },
        { wrong: "A higher rate above a threshold applies to all units.", right: "Unless told otherwise, the extra rate applies only to the units above the threshold." }
      ],
      check: {
        q: "A cost is $8,000 a month plus $2 per unit. What is the flexed cost for 3,000 units?",
        options: ["$6,000", "$14,000", "$24,000"],
        answer: 1,
        why: "Flexed cost = fixed part + variable rate x units = $8,000 + 3,000 x $2 = $14,000."
      }
    }
  },
  questions: [
    // d3a: fixed and flexible budgets in control
    {
      id: "d3a-01", o: "d3a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following best describes a fixed budget?",
      options: [
        "A budget containing only fixed costs, with variable costs reported separately",
        "A budget prepared for one level of activity and not adjusted when activity differs",
        "A budget that is revised every month for the latest expected activity",
        "A budget that cannot be changed by managers once the board approves it"
      ],
      answer: 1,
      wrong: { 0: "A fixed budget includes variable costs too; 'fixed' refers to the single activity level, not the type of cost.", 2: "A budget updated regularly for the latest outlook is a rolling budget.", 3: "Approval does not define it; a fixed budget is about being set at one activity level." },
      why: "A fixed budget is drawn up for one planned level of activity and stays at that level, whatever activity is actually achieved.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-02", o: "d3a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following best describes a flexible budget?",
      options: [
        "A budget that managers may change whenever spending exceeds the plan",
        "A budget built up from zero for each activity, with every cost justified",
        "A budget that recognises cost behaviour and changes with the level of activity",
        "A budget that is extended by one period each time a period ends"
      ],
      answer: 2,
      wrong: { 0: "A budget changed whenever spending runs over would remove any control; flexing changes only for activity.", 1: "Building from zero with each cost justified is zero-based budgeting.", 3: "Adding a period as each one ends describes a rolling budget." },
      why: "A flexible budget separates fixed, variable and semi-variable costs, so the budgeted cost can be recalculated for any level of activity within the relevant range.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-03", o: "d3a", type: "mc", marks: 2, diff: 1,
      stem: "Output in a period was 15% above budget. For budgetary control, actual costs should be compared with ________. Which words correctly complete this sentence?",
      options: [
        "the original fixed budget for the period",
        "the actual costs of the same period last year",
        "the master budget approved at the start of the year",
        "a budget flexed to the output actually achieved"
      ],
      answer: 3,
      wrong: { 0: "The fixed budget was set for lower output, so variable costs would look overspent purely because of volume.", 1: "Last year's costs reflect a different period and output, not this period's plan.", 2: "The master budget is a fixed budget at the planned output, with the same volume problem." },
      why: "Comparing actual costs with the budget flexed to actual output removes the effect of the higher volume, leaving differences caused by spending and efficiency.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-04", o: "d3a", type: "num", marks: 2, diff: 2,
      stem: "Renwick Ltd budgeted to make 8,000 units, with variable costs of $20 a unit and fixed costs of $40,000. It made 9,500 units and its total costs were $238,000, which is $38,000 more than the fixed budget. How much of this $38,000 arises only because output was higher than budgeted? Give your answer to the nearest $.",
      answer: { value: 30000, dp: 0, unit: "$" },
      steps: [
        "Fixed budget cost = 8,000 x $20 + $40,000 = $200,000.",
        "Flexed budget cost = 9,500 x $20 + $40,000 = $230,000.",
        "Effect of the higher output = $230,000 - $200,000 = $30,000 (1,500 units x $20).",
        "The remaining $8,000 ($238,000 - $230,000) is overspending at the actual output."
      ],
      why: "The extra 1,500 units should cost $20 each in variable cost; fixed costs do not change. That $30,000 is volume, not overspending, which is why a flexed budget is used for control.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-05", o: "d3a", type: "mc", marks: 2, diff: 2,
      stem: "For which of the following departments would a fixed budget be MOST suitable for controlling costs?",
      options: [
        "A bakery production line whose ingredients vary with batches baked",
        "A head office legal team of salaried staff with a set workload",
        "A call centre paying agency staff for each call handled",
        "A courier firm's fuel costs, which depend on deliveries made"
      ],
      answer: 1,
      wrong: { 0: "Ingredient costs rise and fall with output, so they should be judged against a flexed budget.", 2: "Pay per call is a variable cost that moves with calls handled, so it needs flexing.", 3: "Fuel varies with deliveries, so a fixed budget would mix volume with spending." },
      why: "Salaried legal staff are a fixed cost and the workload is predictable, so the budget would not change with activity anyway; a fixed budget gives a fair spending limit.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-06", o: "d3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following conditions make a fixed budget suitable for controlling a department's costs?",
      options: [
        "The department's level of activity can be predicted accurately",
        "Most of the department's costs vary with its output",
        "Sales volume, which drives the department's work, is hard to forecast",
        "Most of the department's costs are fixed or set by management",
        "Output often differs widely from the plan from month to month"
      ],
      answer: [0, 3],
      wrong: { 1: "Costs that vary with output need flexing; a fixed budget would mix volume with spending.", 2: "Uncertain volume means actual activity is likely to differ, which calls for a flexible budget.", 4: "Wide swings in output make a fixed budget misleading for cost control." },
      why: "If activity is predictable, actual activity will be close to plan; if costs are fixed or discretionary, they do not change with activity. Either way flexing would change little, so a fixed budget works.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-07", o: "d3a", type: "match", marks: 2, diff: 1,
      stem: "Match each description to the type of budget it describes.",
      rows: [
        "Prepared before the period for a single expected level of output",
        "Recalculated to show what costs should have been at the output achieved",
        "Sets a spending limit for a discretionary cost such as staff training",
        "Separates the effect of volume from the effect of spending"
      ],
      cols: ["Fixed budget", "Flexible budget"],
      answer: [0, 1, 0, 1],
      why: "A fixed budget is set at one planned level and suits fixed or discretionary spending limits. A flexible budget is recalculated for actual activity, so the comparison isolates spending from volume.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-08", o: "d3a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: A flexible budget can be prepared at the start of a period, showing costs at several possible activity levels. 2: A report against a fixed budget can show an adverse cost variance even when a manager controlled spending well. Which statement(s) are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: if output is above plan, variable costs exceed the fixed budget even with good control.", 1: "Statement 1 is also correct: flexible budgets are used in planning at several levels, not only after the period.", 3: "Both statements describe standard features of fixed and flexible budgets." },
      why: "Flexible budgets help planning (several levels prepared in advance) and control (flexed afterwards). A fixed-budget report mixes volume with spending, so higher output alone can show an adverse variance.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-09", o: "d3a", type: "mc", marks: 2, diff: 3,
      stem: "Output was well below budget this quarter. Which of the following is NOT a reason why comparing actual costs with the fixed budget would mislead the production manager?",
      options: [
        "Variable costs will look underspent simply because fewer units were made",
        "The comparison mixes the effect of lower volume with the effect of spending",
        "The fixed budget values costs at budgeted rather than actual prices",
        "The manager may look efficient even if each unit cost more than planned"
      ],
      answer: 2,
      wrong: { 0: "This is a reason: lower output reduces variable costs whether or not spending was controlled.", 1: "This is a reason: volume and spending effects are combined in one figure.", 3: "This is a reason: savings from low volume can hide a higher cost per unit." },
      why: "A flexed budget also uses budgeted prices, so using budgeted prices is not what makes the fixed budget misleading. The problem is the activity level: it was set for more output than was achieved.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-10", o: "d3a", type: "mc", marks: 2, diff: 2,
      stem: "Felsham Ltd budgeted variable production costs of $150,000 for 10,000 units. It made 8,000 units, and actual variable production costs were $130,000. The report shows a $20,000 favourable variance against the fixed budget. What is the variance against the flexed budget?",
      options: ["$10,000 adverse", "$20,000 favourable", "$10,000 favourable", "$30,000 adverse"],
      answer: 0,
      wrong: { 1: "This compares actual costs with the fixed budget for 10,000 units, so the lower volume hides the overspend.", 2: "The size is right but actual costs are above the flexed budget, so the variance is adverse.", 3: "$30,000 is the difference between the fixed and flexed budgets, the effect of volume, not a spending variance." },
      why: "Variable cost per unit = $150,000 ÷ 10,000 = $15. Flexed budget = 8,000 x $15 = $120,000. Actual $130,000 is $10,000 more, so the variance is $10,000 adverse.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-11", o: "d3a", type: "mc", marks: 2, diff: 2,
      stem: "Why does flexing the budget make performance reports fairer to a production manager?",
      options: [
        "It allows the manager to revise the budget to match actual spending",
        "It holds the manager to account for spending, not for sales volume",
        "It removes fixed costs from the report, as they cannot be controlled",
        "It replaces budgeted prices with actual prices paid in the period"
      ],
      answer: 1,
      wrong: { 0: "Flexing changes the budget for activity only; matching it to actual spending would remove all control.", 2: "Fixed costs stay in a flexed budget at their budgeted amount; they are not removed.", 3: "A flexed budget keeps budgeted prices, so price differences remain as variances." },
      why: "Output usually follows sales, which a production manager does not control. Flexing removes the volume effect, so the remaining variances reflect spending and efficiency the manager can influence.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-12", o: "d3a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about fixed and flexible budgets true or false?",
      rows: [
        "A flexible budget recognises fixed, variable and semi-variable cost behaviour.",
        "A fixed budget has no use once actual output differs from the plan.",
        "Preparing a flexible budget needs costs split into fixed and variable elements.",
        "With a flexible budget, actual sales are never compared with the original target."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Flexing depends on knowing each cost's behaviour, so costs must be split. A fixed budget still sets targets and spending limits. Actual sales are still compared with the original plan to see the effect of selling more or fewer units.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-13", o: "d3a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is a limitation of flexible budgets?",
      options: [
        "They cannot be used for control, only for planning",
        "They leave fixed costs out of the budget",
        "They can only be prepared once the period has ended",
        "Splitting semi-variable costs may be inaccurate"
      ],
      answer: 3,
      wrong: { 0: "Control is the main use of a flexed budget: actual is compared with the budget at actual output.", 1: "Fixed costs are included at their budgeted amount; they are just not flexed.", 2: "Flexible budgets can be prepared in advance at several activity levels for planning." },
      why: "A flexible budget relies on each cost being split into fixed and variable parts. For semi-variable and stepped costs the split is an estimate, often from the high-low method, and may be wrong.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-14", o: "d3a", type: "mc", marks: 2, diff: 1,
      stem: "A budget prepared at the start of a period that shows costs and revenues at several possible levels of activity is a ________ budget. Which word correctly completes this sentence?",
      options: ["fixed", "rolling", "flexible", "zero-based"],
      answer: 2,
      wrong: { 0: "A fixed budget is prepared for one level of activity only.", 1: "A rolling budget is extended by a period as each period ends; it is not about several activity levels.", 3: "A zero-based budget justifies each cost from nothing; it does not show several activity levels." },
      why: "A flexible budget can be prepared in advance at several activity levels to help planning, and later flexed to actual activity for control.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-15", o: "d3a", type: "num", marks: 2, diff: 2,
      stem: "Quenby Ltd's fixed budget shows a profit of $80,000 from selling 10,000 units, each earning a contribution of $20. It sold 9,000 units. Selling price, variable cost per unit and fixed costs were all as budgeted. By how much is the flexed budget profit below the fixed budget profit? Give the size of the difference to the nearest $.",
      answer: { value: 20000, dp: 0, unit: "$" },
      steps: [
        "Fixed costs = 10,000 x $20 - $80,000 = $120,000.",
        "Flexed budget profit = 9,000 x $20 - $120,000 = $60,000.",
        "Difference = $80,000 - $60,000 = $20,000.",
        "Check: 1,000 fewer units x $20 contribution = $20,000."
      ],
      why: "Fixed costs do not change when the budget is flexed, so the whole difference is the contribution lost on the 1,000 units not sold. This is the effect of volume, shown separately from spending.",
      rev: ["solve", "fact"]
    },

    // d3b: flexing a budget
    {
      id: "d3b-01", o: "d3b", type: "num", marks: 2, diff: 1,
      stem: "Ostby Ltd's production overhead is budgeted at $24,000 a month plus $3.50 per unit made. In March it made 9,200 units. What is the budget cost allowance for production overhead in March? Give your answer to the nearest $.",
      answer: { value: 56200, dp: 0, unit: "$" },
      steps: [
        "Variable part = 9,200 x $3.50 = $32,200.",
        "Fixed part stays at $24,000.",
        "Budget cost allowance = $24,000 + $32,200 = $56,200."
      ],
      why: "The budget cost allowance is the fixed cost plus the variable rate times the actual activity. Only the variable part changes with output.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-02", o: "d3b", type: "mc", marks: 2, diff: 2,
      stem: "Pellmore Ltd's flexible budget shows the total production cost below at two output levels. All costs are either fixed or variable within this range. What is the flexed total production cost for 10,500 units?",
      table: { caption: "Pellmore Ltd: budgeted production cost", head: ["Output (units)", "Total cost $"], rows: [["8,000", 52000], ["12,000", 68000]] },
      options: ["$52,000", "$68,250", "$62,000", "$42,000"],
      answer: 2,
      wrong: { 0: "This leaves the cost at the 8,000-unit level and does not flex it.", 1: "This treats the whole $52,000 as variable ($52,000 x 10,500 ÷ 8,000), flexing the fixed part too.", 3: "This is only the variable part (10,500 x $4) and leaves out the fixed costs." },
      why: "Variable rate = ($68,000 - $52,000) ÷ 4,000 = $4; fixed = $52,000 - 8,000 x $4 = $20,000. Flexed cost = $20,000 + 10,500 x $4 = $62,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-03", o: "d3b", type: "num", marks: 2, diff: 2,
      stem: "Thursby Ltd's fixed budget for 20,000 units is shown below. It actually made and sold 17,000 units. What is the flexed budget profit? Give your answer to the nearest $.",
      table: { caption: "Thursby Ltd: fixed budget, 20,000 units", head: ["Item", "$"], rows: [["Sales revenue", 600000], ["Direct materials", 160000], ["Direct labour", 120000], ["Variable overhead", 40000], ["Fixed overhead", 150000], ["Profit", 130000]] },
      answer: { value: 88000, dp: 0, unit: "$" },
      steps: [
        "Per unit: price $30, materials $8, labour $6, variable overhead $2, so contribution = $14.",
        "Flexed contribution = 17,000 x $14 = $238,000.",
        "Fixed overhead stays at $150,000.",
        "Flexed budget profit = $238,000 - $150,000 = $88,000."
      ],
      why: "Revenue and variable costs are flexed in proportion to the 17,000 units; fixed overhead stays at $150,000. Flexing the whole profit pro rata ($110,500) would wrongly flex the fixed overhead too.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-04", o: "d3b", type: "mc", marks: 2, diff: 2,
      stem: "Dunsop Ltd budgeted the costs below for 20,000 units. It made 17,000 units and its actual total costs were $455,000. What is the total cost variance against the flexed budget?",
      table: { caption: "Dunsop Ltd: fixed budget, 20,000 units", head: ["Item", "$"], rows: [["Direct materials", 160000], ["Direct labour", 120000], ["Variable overhead", 40000], ["Fixed overhead", 150000], ["Total cost", 470000]] },
      options: ["$15,000 favourable", "$55,500 adverse", "$33,000 favourable", "$33,000 adverse"],
      answer: 3,
      wrong: { 0: "This compares actual cost with the fixed budget for 20,000 units, so the lower volume hides the overspend.", 1: "This flexes the fixed overhead too ($470,000 x 0.85 = $399,500), which understates the allowance.", 2: "The size is right, but actual costs exceed the flexed budget, so the variance is adverse." },
      why: "Variable cost per unit = $320,000 ÷ 20,000 = $16. Flexed cost = 17,000 x $16 + $150,000 = $422,000. Actual $455,000 is $33,000 more: adverse.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-05", o: "d3b", type: "num", marks: 2, diff: 2,
      stem: "Arkholme Ltd's budget has variable production costs of $6 a unit and factory rent of $20,000 a quarter. It needs one supervisor for each 2,500 units made, or part of 2,500, at $9,000 each a quarter. It made 8,200 units this quarter. What is the flexed budget cost for these items? Give your answer to the nearest $.",
      answer: { value: 105200, dp: 0, unit: "$" },
      steps: [
        "Variable costs = 8,200 x $6 = $49,200.",
        "Supervisors needed = 8,200 ÷ 2,500 = 3.28, rounded up to 4.",
        "Supervision = 4 x $9,000 = $36,000.",
        "Rent stays at $20,000.",
        "Flexed cost = $49,200 + $36,000 + $20,000 = $105,200."
      ],
      why: "A stepped fixed cost is flexed by counting the steps the actual output needs. Any part of a step needs a whole supervisor, so 3.28 rounds up to 4.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-06", o: "d3b", type: "mc", marks: 2, diff: 1,
      stem: "Hulme Ltd budgeted maintenance costs of $18,000 for 6,000 machine hours, of which $6,000 is a fixed contract fee. Actual machine hours were 7,500. What is the flexed budget for maintenance?",
      options: ["$21,000", "$22,500", "$15,000", "$18,000"],
      answer: 0,
      wrong: { 1: "This flexes all $18,000 in proportion to hours, including the fixed contract fee.", 2: "This is only the variable part (7,500 x $2) and leaves out the fixed fee.", 3: "This is the original budget at 6,000 hours, not flexed to 7,500 hours." },
      why: "Variable rate = ($18,000 - $6,000) ÷ 6,000 = $2 an hour. Flexed maintenance = $6,000 + 7,500 x $2 = $21,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-07", o: "d3b", type: "num", marks: 2, diff: 1,
      stem: "Ravel Games budgeted to sell 40,000 units at $25 each. It sold 36,000 units for total revenue of $882,000. What is the size of the difference between actual revenue and the flexed budget revenue? Give your answer to the nearest $.",
      answer: { value: 18000, dp: 0, unit: "$" },
      steps: [
        "Flexed budget revenue = 36,000 x $25 = $900,000.",
        "Actual revenue = $882,000.",
        "Difference = $900,000 - $882,000 = $18,000."
      ],
      why: "Revenue is flexed to actual units at the budgeted price. What remains, $18,000, is due to selling at a lower price than budgeted, not to the lower volume.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-08", o: "d3b", type: "match", marks: 2, diff: 1,
      stem: "A factory's budget is being flexed to the actual output. Match each cost to how it should be flexed.",
      rows: [
        "Electricity: a standing charge plus a rate per unit",
        "Factory rent",
        "Direct materials at a set cost per unit",
        "Supervisors: one for each 3,000 units or part"
      ],
      cols: ["In proportion to output", "Left unchanged", "Changed in steps", "Variable part only"],
      answer: [3, 1, 0, 2],
      why: "Electricity is semi-variable, so only its rate per unit moves. Rent is fixed. Materials are variable and move in proportion. Supervision is a stepped fixed cost, changing when output crosses a step.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-09", o: "d3b", type: "mc", marks: 2, diff: 3,
      stem: "Selside Ltd's budgeted total cost is $90,000 at 10,000 units and $130,000 at 14,000 units. Fixed costs rise by $8,000 when output goes above 12,000 units; otherwise costs are fixed or variable. What is the flexed total cost for 13,000 units?",
      options: ["$120,000", "$114,000", "$117,000", "$122,000"],
      answer: 3,
      wrong: { 0: "This applies high-low without removing the $8,000 step, giving a variable rate of $10 and fixed costs of minus $10,000.", 1: "This uses the fixed costs below the step ($10,000), but 13,000 units is above 12,000.", 2: "This flexes the whole $90,000 in proportion ($9 a unit), treating the fixed costs as variable." },
      why: "Remove the step: variable rate = ($130,000 - $8,000 - $90,000) ÷ 4,000 = $8. Fixed below the step = $90,000 - $80,000 = $10,000, so $18,000 above it. At 13,000: $18,000 + 13,000 x $8 = $122,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-10", o: "d3b", type: "num", marks: 2, diff: 2,
      stem: "Gisburn Ltd's budget for 5,000 units gives the production cost per unit below. Fixed overhead per unit is based on the budgeted output. It made 5,600 units. What is the flexed budget for total production cost? Give your answer to the nearest $.",
      table: { caption: "Gisburn Ltd: cost per unit at 5,000 units", head: ["Item", "$ per unit"], rows: [["Direct materials", 14], ["Direct labour", 10], ["Variable overhead", 4], ["Fixed overhead", 12], ["Total", 40]] },
      answer: { value: 216800, dp: 0, unit: "$" },
      steps: [
        "Variable cost per unit = $14 + $10 + $4 = $28.",
        "Total fixed overhead = 5,000 x $12 = $60,000, which does not change.",
        "Flexed variable cost = 5,600 x $28 = $156,800.",
        "Flexed total cost = $156,800 + $60,000 = $216,800."
      ],
      why: "Fixed overhead per unit is a total spread over budgeted output; it is fixed in total. Using $40 x 5,600 = $224,000 would wrongly flex the fixed overhead.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-11", o: "d3b", type: "mc", marks: 2, diff: 3,
      stem: "Fernhallow Lodge budgeted for 4,000 room nights using the data below. It sold 3,500 room nights. What is the flexed budget profit?",
      table: { caption: "Fernhallow Lodge: budget data", head: ["Item", "Amount"], rows: [["Room rate", "$80 per night"], ["Variable cost", "$22 per night"], ["Laundry", "$3,000 plus $4 per night"], ["Other fixed costs", "$150,000"]] },
      options: ["$55,125", "$36,000", "$39,000", "$63,000"],
      answer: 1,
      wrong: { 0: "This flexes the budgeted profit of $63,000 by 3,500 ÷ 4,000, treating fixed costs as variable.", 2: "This leaves out the $3,000 fixed part of laundry.", 3: "This is the original budget profit at 4,000 nights, not flexed." },
      why: "Contribution per night = $80 - $22 - $4 = $54. Flexed profit = 3,500 x $54 - $3,000 - $150,000 = $189,000 - $153,000 = $36,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-12", o: "d3b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about a budget flexed for control are correct?",
      options: [
        "It is flexed to the level of activity originally planned",
        "Its variable costs are flexed to the actual level of activity",
        "It uses the actual prices paid for resources in the period",
        "Its fixed costs are flexed in proportion to the change in activity",
        "Its fixed costs stay as budgeted unless a step in cost is crossed"
      ],
      answer: [1, 4],
      wrong: { 0: "It is flexed to the actual level of activity, not the planned one.", 2: "It keeps budgeted prices, so price differences appear as variances.", 3: "Fixed costs do not change with activity within the relevant range, so they are not flexed." },
      why: "Flexing recalculates variable costs (and revenue) for actual activity at budgeted rates, while fixed costs stay at their budgeted amounts unless a stepped cost moves to a new step.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-13", o: "d3b", type: "mc", marks: 2, diff: 2,
      stem: "Wenning Ltd budgeted sales revenue of $500,000, variable costs of $300,000 and fixed costs of $120,000 for 10,000 units. It sold 11,500 units. What is the flexed budget contribution?",
      options: ["$110,000", "$200,000", "$92,000", "$230,000"],
      answer: 3,
      wrong: { 0: "This is the flexed budget profit, after deducting the $120,000 of fixed costs.", 1: "This is the original budgeted contribution at 10,000 units, not flexed.", 2: "This flexes the budgeted profit of $80,000 by 1.15, which is neither contribution nor a correct flexed profit." },
      why: "Contribution per unit = ($500,000 - $300,000) ÷ 10,000 = $20. Flexed contribution = 11,500 x $20 = $230,000. Fixed costs are deducted only after contribution.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-14", o: "d3b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about flexing a budget true or false?",
      rows: [
        "For control, a budget is flexed after the period, once actual output is known.",
        "Flexing a budget changes the budgeted selling price to the actual price.",
        "Flexing to a lower output level reduces the budgeted fixed costs.",
        "A semi-variable cost is flexed by changing only its variable element."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "The flexed budget needs actual output, so for control it is prepared after the period. Prices stay as budgeted and fixed costs do not move with output; a semi-variable cost moves only in its variable part.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-15", o: "d3b", type: "num", marks: 2, diff: 2,
      stem: "Thrushcross Mills' production overhead is budgeted at $28,000 a month plus $3.80 per unit. Last month the budget cost allowance for production overhead was $73,600. How many units were made last month? Give your answer to the nearest unit.",
      answer: { value: 12000, dp: 0, unit: "units" },
      steps: [
        "Variable part of the allowance = $73,600 - $28,000 = $45,600.",
        "Units = $45,600 ÷ $3.80 = 12,000."
      ],
      why: "The budget cost allowance is the fixed part plus the variable rate times actual units, so removing the fixed part and dividing by the rate gives the activity level.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-16", o: "d3b", type: "mc", marks: 2, diff: 3,
      stem: "Corran Ltd's flexible budget below shows costs at 80% and 100% of capacity. Production overhead is semi-variable; administration is fixed. What is the budgeted total cost at 95% of capacity (19,000 units)?",
      table: { caption: "Corran Ltd: flexible budget", head: ["Item", "80%: 16,000 units $", "100%: 20,000 units $"], rows: [["Direct materials", 64000, 80000], ["Direct labour", 48000, 60000], ["Production overhead", 52000, 60000], ["Administration", 30000, 30000], ["Total", 194000, 230000]] },
      options: ["$218,500", "$221,000", "$220,000", "$230,375"],
      answer: 1,
      wrong: { 0: "This takes 95% of the $230,000 total, flexing the overhead's fixed part and administration too.", 2: "This treats production overhead as wholly variable ($60,000 x 0.95 = $57,000).", 3: "This flexes the whole 80% total in proportion ($194,000 x 19 ÷ 16), treating every cost as variable." },
      why: "Materials $4 and labour $3 a unit: 19,000 x $7 = $133,000. Overhead: rate = $8,000 ÷ 4,000 = $2, fixed $20,000, so $58,000. Administration $30,000. Total = $221,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-16", o: "d3a", type: "match", marks: 2, diff: 2,
      stem: "Eilidh, a budget holder at Tarrant Ltd, has made these notes about fixed and flexible budgets. Is each note true or false?",
      rows: ["A fixed budget is the best basis for controlling variable costs when output changes","Flexing a budget replaces budgeted prices with actual prices","A flexible budget can be prepared only after the period has ended"],
      cols: ["True","False"],
      answer: [1,1,1],
      why: "All three are false. When output changes, only a flexed budget compares like with like; flexing changes volumes, not prices; flexible budgets can be drawn up in advance for several activity levels.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3b-17", o: "d3b", type: "num", marks: 2, diff: 2,
      stem: "Harlow Print budgets ink at $2.00 a unit for the first 10,000 units in a month. Above that level its supplier charges $2.50 for each unit beyond 10,000. Direct labour is $4 a unit and fixed costs are $18,000 a month. In March it made 13,000 units. What is the flexed budget cost for March? Give your answer to the nearest $.",
      answer: {"value":97500,"dp":0,"unit":"$"},
      steps: [
        "Ink: 10,000 x $2.00 + 3,000 x $2.50 = $20,000 + $7,500 = $27,500.",
        "Labour: 13,000 x $4 = $52,000.",
        "Fixed costs: $18,000.",
        "Flexed cost = $27,500 + $52,000 + $18,000 = $97,500."
      ],
      why: "The higher rate applies only to the units above the 10,000 threshold; fixed costs do not flex.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3b-18", o: "d3b", type: "mc", marks: 2, diff: 3,
      stem: "Mendip Assembly's budget allows labour at $5 a unit. Above 6,000 units in a month, overtime raises the rate to $6 a unit for the units above 6,000 only. In April output was 7,500 units and labour cost $40,100. What is the labour variance against the flexed budget?",
      options: ["$1,100 (F)","$4,900 (F)","$2,600 (A)","$1,100 (A)"],
      answer: 3,
      wrong: {"0":"Actual cost exceeded the allowance, so the variance is adverse.","1":"This charges all 7,500 units at $6, though the higher rate applies only above 6,000.","2":"This flexes every unit at $5 and ignores the overtime rate."},
      why: "Allowance = 6,000 x $5 + 1,500 x $6 = $39,000. Actual $40,100 is $1,100 more, so adverse.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3b-19", o: "d3b", type: "num", marks: 2, diff: 2,
      stem: "Corrie Mills' power cost is $6,000 a month plus $1.20 a unit for the first 20,000 units, and $1.50 for each unit made beyond 20,000. The production manager, Nadia, made 26,000 units in May. What is the budget cost allowance for power in May? Give your answer to the nearest $.",
      answer: {"value":39000,"dp":0,"unit":"$"},
      steps: [
        "Fixed part: $6,000.",
        "First 20,000 units: 20,000 x $1.20 = $24,000.",
        "Units above 20,000: 6,000 x $1.50 = $9,000.",
        "Allowance = $6,000 + $24,000 + $9,000 = $39,000."
      ],
      why: "A semi-variable cost flexes only its variable part, and a step up in the rate applies only to the units beyond the threshold.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-d3-01", area: "d", o: ["d3a", "d3b"],
      scenario: "Hargill Castings Ltd makes one product. Its flexible budget, prepared at two output levels, and its actual results for the quarter are shown below; it actually made and sold 11,000 units. Materials and labour are variable. Maintenance is semi-variable. Supervision is a stepped cost: one supervisor is needed for each 5,000 units or part of 5,000, at $20,000 each a quarter. Rent is fixed. The original fixed budget was for 10,000 units.",
      table: { caption: "Hargill Castings Ltd: quarter", head: ["Item", "Budget 10,000 units $", "Budget 12,000 units $", "Actual 11,000 units $"], rows: [["Sales revenue", 500000, 600000, 561000], ["Direct materials", 120000, 144000, 136400], ["Direct labour", 90000, 108000, 97900], ["Maintenance", 34000, 38000, 37500], ["Supervision", 40000, 60000, 60000], ["Rent", 75000, 75000, 78000], ["Profit", 141000, 175000, 151200]] },
      items: [
        {
          id: "mtq-d3-01-1", type: "num", marks: 2, diff: 2,
          stem: "What is the flexed budget cost of maintenance for 11,000 units? Give your answer to the nearest $.",
          answer: { value: 36000, dp: 0, unit: "$" },
          steps: [
            "Variable rate = ($38,000 - $34,000) ÷ (12,000 - 10,000) = $2 a unit.",
            "Fixed part = $34,000 - 10,000 x $2 = $14,000.",
            "Flexed maintenance = $14,000 + 11,000 x $2 = $36,000."
          ],
          why: "The high-low method splits the semi-variable cost into a $2 variable rate and a $14,000 fixed part; only the variable part is flexed to 11,000 units.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d3-01-2", type: "mc", marks: 2, diff: 2,
          stem: "What is the flexed budget cost of supervision for 11,000 units?",
          options: ["$44,000", "$50,000", "$40,000", "$60,000"],
          answer: 3,
          wrong: { 0: "This flexes $40,000 by 11,000 ÷ 10,000, treating supervision as a variable cost.", 1: "This takes the midpoint between the two budget levels, as if the cost rose smoothly.", 2: "This keeps the cost at the 10,000-unit level, but 11,000 units needs a third supervisor." },
          why: "11,000 ÷ 5,000 = 2.2, and part of a step needs a whole supervisor, so 3 are needed: 3 x $20,000 = $60,000.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d3-01-3", type: "num", marks: 2, diff: 3,
          stem: "What is the flexed budget profit for 11,000 units? Give your answer to the nearest $.",
          answer: { value: 148000, dp: 0, unit: "$" },
          steps: [
            "Revenue = 11,000 x $50 = $550,000.",
            "Materials = 11,000 x $12 = $132,000; labour = 11,000 x $9 = $99,000.",
            "Maintenance = $36,000; supervision = $60,000; rent = $75,000.",
            "Total flexed cost = $132,000 + $99,000 + $36,000 + $60,000 + $75,000 = $402,000.",
            "Flexed profit = $550,000 - $402,000 = $148,000."
          ],
          why: "Each line is flexed by its own behaviour at budgeted prices: revenue, materials and labour in proportion, maintenance in its variable part, supervision by steps, rent unchanged.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d3-01-4", type: "match", marks: 2, diff: 2,
          stem: "Comparing actual results with the budget flexed to 11,000 units, is each variance favourable or adverse?",
          rows: ["Sales revenue", "Direct materials", "Direct labour", "Maintenance"],
          cols: ["Favourable", "Adverse"],
          answer: [0, 1, 0, 1],
          why: "Flexed figures: revenue $550,000 (actual $561,000, F), materials $132,000 (actual $136,400, A), labour $99,000 (actual $97,900, F), maintenance $36,000 (actual $37,500, A).",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d3-01-5", type: "mc", marks: 2, diff: 3,
          stem: "Actual profit of $151,200 is $10,200 above the original fixed budget profit of $141,000. Which statement about this is correct?",
          options: [
            "All costs were well controlled, since actual profit beat the fixed budget",
            "Actual profit is $3,200 below the flexed budget, so control was weak",
            "The extra 1,000 units explain none of the gain, as fixed costs did not change",
            "Of the gain, $7,000 is due to volume and $3,200 to performance against the flexed budget"
          ],
          answer: 3,
          wrong: { 0: "Materials, maintenance and rent were all above their flexed budgets, so not every cost was well controlled.", 1: "Actual profit ($151,200) is $3,200 above the flexed budget profit ($148,000), not below it.", 2: "Flexed profit at 11,000 units is $7,000 above the fixed budget profit, so volume explains part of the gain." },
          why: "Flexed profit $148,000 less fixed budget profit $141,000 = $7,000 from volume (1,000 x $27 contribution less a $20,000 extra supervisor). Actual $151,200 less flexed $148,000 = $3,200 from price and cost performance.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    },
    {
      id: "mtq-d3-02", area: "d", o: ["d3a", "d3b"],
      scenario: "Pellbridge Linen Services washes linen for hotels and charges by the kilogram (kg). Its budget for May was for 50,000 kg, but hotels were quieter than expected and it processed only 38,500 kg. Detergent is a variable cost. Energy is semi-variable. Staff costs are a salaried core team costing $30,000 a month plus agency staff at $0.20 per kg. Vans are leased at $1,500 a month each, with one van needed for each 20,000 kg or part of 20,000 kg. Premises costs are fixed. The manager's report compares actual results with the fixed budget.",
      table: { caption: "Pellbridge Linen Services: May", head: ["Item", "Budget 50,000 kg $", "Actual 38,500 kg $"], rows: [["Revenue", 120000, 93000], ["Detergent", 15000, 12100], ["Energy", 22000, 18200], ["Staff", 40000, 39500], ["Van leasing", 4500, 3000], ["Premises", 25000, 25000], ["Profit/(loss)", 13500, "(4,800)"]] },
      items: [
        {
          id: "mtq-d3-02-1", type: "num", marks: 2, diff: 2,
          stem: "Energy costs for four earlier months are shown below. Using the high-low method, what is the fixed element of the monthly energy cost? Give your answer to the nearest $.",
          table: { caption: "Energy cost by month", head: ["Month", "Linen (kg)", "Energy $"], rows: [["January", "38,000", 18400], ["February", "45,000", 20800], ["March", "52,000", 22600], ["April", "41,000", 19300]] },
          answer: { value: 7000, dp: 0, unit: "$" },
          steps: [
            "Highest activity: March, 52,000 kg, $22,600. Lowest: January, 38,000 kg, $18,400.",
            "Variable rate = ($22,600 - $18,400) ÷ (52,000 - 38,000) = $4,200 ÷ 14,000 = $0.30 per kg.",
            "Fixed element = $18,400 - 38,000 x $0.30 = $18,400 - $11,400 = $7,000.",
            "Check: $22,600 - 52,000 x $0.30 = $7,000."
          ],
          why: "High-low uses the highest and lowest activity levels only; the change in cost divided by the change in activity gives the variable rate, and the fixed element is what remains.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d3-02-2", type: "mc", marks: 2, diff: 2,
          stem: "Using a fixed element of $7,000 a month and a variable rate of $0.30 per kg, what is the flexed budget for energy in May?",
          options: ["$16,940", "$22,000", "$18,550", "$11,550"],
          answer: 2,
          wrong: { 0: "This flexes the whole $22,000 by 38,500 ÷ 50,000, treating the fixed element as variable.", 1: "This is the original budget for 50,000 kg, not flexed to 38,500 kg.", 3: "This is only the variable part (38,500 x $0.30) and leaves out the $7,000 fixed element." },
          why: "Flexed energy = $7,000 + 38,500 x $0.30 = $7,000 + $11,550 = $18,550.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d3-02-3", type: "num", marks: 2, diff: 1,
          stem: "What is the flexed budget for staff costs in May? Give your answer to the nearest $.",
          answer: { value: 37700, dp: 0, unit: "$" },
          steps: [
            "Agency staff = 38,500 x $0.20 = $7,700.",
            "Core team stays at $30,000.",
            "Flexed staff costs = $30,000 + $7,700 = $37,700."
          ],
          why: "Staff costs are semi-variable: the salaried core team is fixed and only the agency part is flexed to 38,500 kg.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d3-02-4", type: "mc", marks: 2, diff: 3,
          stem: "What is the flexed budget profit or loss for May?",
          options: ["Profit of $10,395", "Loss of $4,900", "Profit of $13,500", "Loss of $3,400"],
          answer: 3,
          wrong: { 0: "This flexes the budgeted profit of $13,500 by 38,500 ÷ 50,000, treating fixed costs as variable.", 1: "This keeps three vans, but 38,500 kg needs only two, so the van cost is $3,000.", 2: "This is the original budget profit for 50,000 kg, not flexed." },
          why: "Revenue 38,500 x $2.40 = $92,400. Costs: detergent $11,550, energy $18,550, staff $37,700, vans 2 x $1,500 = $3,000, premises $25,000, total $95,800. Flexed result = $92,400 - $95,800 = a loss of $3,400.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d3-02-5", type: "match", marks: 2, diff: 3,
          stem: "Are the following statements about May's results true or false?",
          rows: [
            "Against the flexed budget, staff costs show an adverse variance of $1,800.",
            "Detergent looks favourable against the fixed budget but is adverse against the flexed budget.",
            "Energy spending was $350 more than the flexed budget allows.",
            "Van leasing should be flexed to 38,500 ÷ 50,000 of its budgeted cost."
          ],
          cols: ["True", "False"],
          answer: [0, 0, 1, 1],
          why: "Staff: $39,500 - $37,700 = $1,800 adverse. Detergent: $12,100 is below $15,000 but above the flexed $11,550. Energy: $18,200 is $350 below the flexed $18,550. Vans are a stepped cost, flexed by the two vans needed.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ]
};
