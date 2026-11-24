// ACCA MA part D5: Budgetary control and reporting. Original content (see acca/tools/FORMAT.md).
(window.ACCA_MA_DATA = window.ACCA_MA_DATA || {}).d5 = {
  lessons: {
    d5a: {
      cap: "Budget variances",
      tldr: "Flex the budget to actual activity: fixed v flexed profit is the volume effect, flexed v actual shows price and spending.",
      icon: "chart",
      points: [
        { h: "Variance", t: "A **variance** is the difference between a budgeted and an actual figure. It is **favourable (F)** if it raises profit and **adverse (A)** if it lowers profit." },
        { h: "Fixed budget comparison", t: "Comparing actual results with the original **fixed budget** mixes two things: selling or making a different volume, and spending or pricing differently. Costs look adverse just because more was made." },
        { h: "Flexing the budget", t: "A **flexed budget** restates the budget at the **actual activity**: variable costs at budgeted cost per unit x actual units, fixed costs at the budgeted total, revenue at actual units x **budgeted** price." },
        { h: "Semi-variable costs", t: "Split them first (for example with the high-low method). Flex only the **variable part**; keep the fixed part at its budgeted amount." },
        { h: "Sales volume variance", t: "Fixed budget profit less flexed budget profit. Under marginal costing it equals the change in units x **budgeted contribution per unit**, not selling price or profit per unit." },
        { h: "Flexed budget variances", t: "Actual less flexed budget, line by line. The **sales price variance** is actual revenue less actual units x budgeted price; cost variances show spending at the actual activity." },
        { h: "Reconciling profit", t: "Fixed budget profit +/- sales volume variance = flexed budget profit; +/- the flexed budget variances = **actual profit**." }
      ],
      visual: {
        kind: "flow", title: "Three columns of a variance report",
        steps: [
          { h: "Fixed budget", t: "Budgeted volume at budgeted prices and costs" },
          { h: "Sales volume variance", t: "Units changed x budgeted contribution per unit" },
          { h: "Flexed budget", t: "Actual volume at budgeted prices and costs" },
          { h: "Flexed budget variances", t: "Sales price and cost spending differences" },
          { h: "Actual results", t: "Actual volume at actual prices and costs" }
        ]
      },
      terms: [
        { t: "Fixed budget", d: "The budget set for one planned level of activity and not changed when actual activity differs." },
        { t: "Flexed budget", d: "The budget restated at the actual level of activity, with variable items changed and fixed items kept." },
        { t: "Favourable variance", d: "A difference that makes actual profit higher than the budget compared with." },
        { t: "Adverse variance", d: "A difference that makes actual profit lower than the budget compared with." },
        { t: "Sales volume variance", d: "The profit effect of selling a different number of units from budget, at budgeted contribution per unit." }
      ],
      example: {
        scenario: "Corran Ltd budgeted to sell 5,000 units at $30 with variable cost of $18 a unit and fixed costs of $40,000. It sold 5,500 units for $159,500; variable costs were $101,200 and fixed costs $41,000.",
        steps: [
          "Fixed budget profit = 5,000 x ($30 - $18) - $40,000 = $20,000.",
          "Flexed budget at 5,500 units: revenue $165,000, variable cost $99,000, fixed cost $40,000, profit $26,000.",
          "Sales volume variance = $26,000 - $20,000 = $6,000 (F), or 500 extra units x $12 contribution.",
          "Sales price variance = $159,500 - $165,000 = $5,500 (A).",
          "Variable cost variance = $101,200 - $99,000 = $2,200 (A); fixed cost variance = $41,000 - $40,000 = $1,000 (A).",
          "Actual profit = $20,000 + $6,000 - $5,500 - $2,200 - $1,000 = $17,300."
        ],
        answer: "Selling more added $6,000, but a lower price and higher spending took away $8,700, so actual profit was $17,300."
      },
      traps: [
        { wrong: "Compare actual costs with the fixed budget.", right: "Flex first, or extra output looks like overspending." },
        { wrong: "Flex every cost in proportion to output.", right: "Fixed costs, and the fixed part of semi-variable costs, stay at budget." },
        { wrong: "Flexed revenue uses the actual price.", right: "It uses the budgeted price; the price difference is the sales price variance." },
        { wrong: "Volume variance at profit per unit.", right: "At budgeted contribution per unit, since fixed costs do not change with volume." }
      ],
      check: {
        q: "A budget allows $4 of materials a unit for 1,000 units. Actual output is 1,200 units. What is the flexed budget for materials?",
        options: ["$4,000", "$4,800", "$4,400"],
        answer: 1,
        why: "Variable costs are flexed to actual output: 1,200 x $4 = $4,800."
      }
    },
    d5b: {
      cap: "Which variances matter",
      tldr: "Investigate a variance when it is large, growing or controllable and the likely saving beats the cost of looking.",
      icon: "search",
      points: [
        { h: "Size", t: "Look at the size in $ and as a **% of the flexed budget**. Many firms set a rule, such as investigating anything over 5% or over a set $ amount." },
        { h: "Trend", t: "A small variance that grows month after month can show a process drifting out of control; a one-off swing that reverses is often **random**." },
        { h: "Favourable ones too", t: "A large **favourable** variance can signal a problem, such as maintenance put off or a budget set too loosely. It also deserves a look." },
        { h: "Cost against benefit", t: "Investigate only if the **expected saving** from finding and fixing the cause is greater than the cost of the investigation." },
        { h: "Controllability", t: "A variance a manager can influence can be acted on. An uncontrollable one is reported, not used to blame the manager." },
        { h: "Usual causes", t: "**Measurement errors** (miscoding), **out-of-date budgets** (planning errors), **efficient or inefficient operations**, and **random** fluctuation." },
        { h: "Interdependence", t: "One cause can create several variances: cheaper, poorer material gives a favourable price variance but adverse usage and labour variances." },
        { h: "The action", t: "Correct operations for inefficiency, correct the records for a measurement error, **revise the budget** for a planning error, and leave random swings alone." }
      ],
      visual: {
        kind: "matrix", title: "What to do with a variance",
        x: { label: "Controllable by the manager", low: "No", high: "Yes" },
        y: { label: "Significance", low: "Small", high: "Large" },
        cells: {
          tl: { h: "Report and refer", t: "Explain it, refer it upwards, revise the budget if needed" },
          tr: { h: "Investigate and act", t: "Find the cause and correct the operation" },
          bl: { h: "Note only", t: "Show it for information; no action" },
          br: { h: "Watch the trend", t: "Act if it keeps growing month after month" }
        }
      },
      terms: [
        { t: "Significant variance", d: "A variance large enough, in money, percentage or trend, to justify finding its cause." },
        { t: "Planning error", d: "A variance caused by a budget that was wrong or out of date, not by how the work was done." },
        { t: "Random fluctuation", d: "Small differences that come and go and cancel out over time, with no cause to fix." },
        { t: "Interdependence", d: "A single cause producing variances in more than one cost or revenue line." }
      ],
      example: {
        scenario: "Moorfield Ltd investigates variances over 5% of the flexed budget. This month: materials flexed $60,000, actual $62,400; labour flexed $25,000, actual $23,500.",
        steps: [
          "Materials variance = $62,400 - $60,000 = $2,400 (A), which is $2,400 ÷ $60,000 = 4.0%.",
          "Labour variance = $25,000 - $23,500 = $1,500 (F), which is $1,500 ÷ $25,000 = 6.0%.",
          "Only labour passes the 5% rule, even though it is the smaller variance in $ and favourable.",
          "Moorfield should also check whether the materials variance has been growing over recent months."
        ],
        answer: "Investigate the labour variance under the rule, and watch the trend of the materials variance."
      },
      traps: [
        { wrong: "Only adverse variances need a look.", right: "Big favourable ones can hide problems or loose budgets." },
        { wrong: "The biggest $ variance always matters most.", right: "Judge size against the budget, its trend and the cost of looking." },
        { wrong: "Every variance shows the manager's performance.", right: "Planning errors and miscoding say nothing about how the work was done." }
      ],
      check: {
        q: "When is it worth investigating a variance?",
        options: ["Whenever it is adverse", "When the expected saving exceeds the cost of investigating", "Only when it is favourable"],
        answer: 1,
        why: "An investigation is worth making when the expected benefit of finding and fixing the cause is greater than its cost."
      }
    },
    d5c: {
      cap: "Who controls what",
      tldr: "Responsibility accounting holds each manager to account only for the costs and revenues that manager can control.",
      icon: "people",
      points: [
        { h: "Responsibility accounting", t: "The organisation is split into **responsibility centres**, each with a manager, and results are reported by centre so each manager answers for their own part." },
        { h: "Four kinds of centre", t: "**Cost centre**: costs only. **Revenue centre**: revenues only. **Profit centre**: costs and revenues. **Investment centre**: profit plus decisions on capital invested." },
        { h: "Controllable cost", t: "A cost a manager can **significantly influence** within the period. Examples: overtime in their team, materials wasted, a training budget they set." },
        { h: "Uncontrollable cost", t: "One set elsewhere, such as a share of **head office costs**, rent fixed by a lease signed centrally, or a price agreed by the buying department." },
        { h: "Level and time", t: "Controllability depends on the manager's level and the period. In the long run **all costs are controllable by someone** in the organisation." },
        { h: "Fixed is not uncontrollable", t: "Some fixed costs, such as discretionary spending on training or advertising, are controllable; some variable costs, such as a supplier price set centrally, are not." },
        { h: "Split responsibility", t: "One cost can have two owners: purchasing answers for the **price** paid for materials, production for the **quantity** used." },
        { h: "Why it matters", t: "Judging managers on what they cannot influence is unfair and **demotivates** them; uncontrollable items are shown separately, for information." }
      ],
      visual: {
        kind: "compare", title: "Responsibility centres",
        cols: ["Manager answers for", "Judged by"],
        rows: [
          { h: "Cost centre", cells: ["Costs", "Costs against flexed budget"] },
          { h: "Revenue centre", cells: ["Revenues", "Sales against budget"] },
          { h: "Profit centre", cells: ["Costs and revenues", "Controllable profit"] },
          { h: "Investment centre", cells: ["Profit and capital invested", "Return on investment, residual income"] }
        ]
      },
      terms: [
        { t: "Responsibility centre", d: "A part of an organisation whose manager is held responsible for its performance." },
        { t: "Controllable cost", d: "A cost that a given manager can significantly influence within a given period." },
        { t: "Uncontrollable cost", d: "A cost that the manager being judged cannot significantly influence, such as an apportioned central cost." },
        { t: "Controllability principle", d: "Managers should be held responsible only for what they can control." },
        { t: "Apportioned cost", d: "A share of a shared or central cost charged to a department on some basis such as floor area." }
      ],
      example: {
        scenario: "Willowbrook Ltd's packing department pays overtime chosen by its supervisor, uses cartons bought at a price agreed by the central buying team, and is charged a share of factory rent.",
        steps: [
          "Overtime: the supervisor decides when it is worked, so it is controllable by the supervisor.",
          "Cartons: the quantity used is controllable by the supervisor; the price paid is controllable by the buying team.",
          "Rent share: set by a central lease and apportioned, so it is uncontrollable at department level.",
          "The supervisor's report should hold her to overtime and carton usage, and show the rent share separately."
        ],
        answer: "Judge the supervisor on overtime and carton usage; report carton price to buying and rent as uncontrollable."
      },
      traps: [
        { wrong: "Fixed costs are uncontrollable.", right: "A manager can control a discretionary fixed cost such as training." },
        { wrong: "Variable costs are always controllable.", right: "A price set centrally is not controllable by the user department." },
        { wrong: "Uncontrollable costs should be left off the report.", right: "Show them separately so managers see the full cost." }
      ],
      check: {
        q: "A manager is responsible for revenues and costs but not for capital investment. What kind of centre does she run?",
        options: ["Cost centre", "Investment centre", "Profit centre"],
        answer: 2,
        why: "A profit centre manager answers for both costs and revenues; capital investment would make it an investment centre."
      }
    },
    d5d: {
      cap: "Control reports",
      tldr: "A control report compares actual with flexed budget, splits out uncontrollable items and points to the action needed.",
      icon: "flag",
      points: [
        { h: "Layout", t: "For each line: **flexed budget**, **actual**, **variance** with (F) or (A). Often a **year-to-date** column too, to show trends." },
        { h: "Controllable first", t: "Items the manager controls are grouped and totalled; **uncontrollable** items such as apportioned head office costs are shown separately, for information." },
        { h: "Controllable profit", t: "For a profit centre: revenue less the costs the manager controls. Apportioned central costs are deducted only after it." },
        { h: "Exception reporting", t: "Highlight only the **significant** variances, so busy managers see what needs action without reading every line." },
        { h: "Timely and relevant", t: "A report is useful only if it arrives soon after the period, at the right detail: **more detail** for junior managers, **summaries** for senior ones." },
        { h: "Explain and act", t: "Add short notes on the likely cause of each significant variance and the action to take: correct the operation, revise the budget, or refer it up." },
        { h: "Feedback control", t: "Comparing actual results with the budget and acting on the difference is **feedback**; using forecasts to act before the period ends is **feedforward**." }
      ],
      visual: {
        kind: "cycle", title: "The control cycle",
        steps: [
          { h: "Set the budget", t: "Plan for the period" },
          { h: "Record actual", t: "Capture results as they happen" },
          { h: "Flex and compare", t: "Variances at actual activity" },
          { h: "Report", t: "Controllable items, exceptions, causes" },
          { h: "Act", t: "Correct, revise or refer up" }
        ]
      },
      terms: [
        { t: "Control report", d: "A regular report comparing a manager's actual results with the flexed budget, with variances and comments." },
        { t: "Exception reporting", d: "Reporting that draws attention only to results that differ significantly from plan." },
        { t: "Controllable profit", d: "Revenue less the costs that the profit centre manager can control." },
        { t: "Feedback control", d: "Using the comparison of actual results with the plan to correct future performance." },
        { t: "Feedforward control", d: "Comparing forecast results with the plan so that action can be taken before problems arise." }
      ],
      example: {
        scenario: "Fenwick Ltd's finishing department budgeted 2,000 units but made 2,400. Budget: materials $8 a unit, labour $5 a unit, supervision $6,000, head office charge $4,000. Actual: materials $19,800, labour $11,700, supervision $6,200, head office charge $4,500.",
        steps: [
          "Flex: materials 2,400 x $8 = $19,200; labour 2,400 x $5 = $12,000; supervision $6,000 and head office $4,000 stay fixed.",
          "Materials $19,800 - $19,200 = $600 (A); labour $11,700 - $12,000 = $300 (F); supervision $200 (A).",
          "Controllable variances net: $600 + $200 - $300 = $500 (A).",
          "Head office charge $4,500 - $4,000 = $500 (A), shown separately as uncontrollable.",
          "Note: the manager should look into materials usage; head office should explain its higher charge."
        ],
        answer: "The manager answers for a net $500 (A) of controllable variances; the $500 (A) head office charge is reported for information."
      },
      traps: [
        { wrong: "Report against the fixed budget.", right: "Use the flexed budget so volume does not distort costs." },
        { wrong: "List every line in full detail for everyone.", right: "Highlight exceptions and match the detail to the reader." },
        { wrong: "Charge head office costs to the manager's result.", right: "Show them below controllable profit, for information." }
      ],
      check: {
        q: "Which budget should a monthly cost control report compare actual costs with?",
        options: ["The original fixed budget", "The flexed budget", "Last year's actual costs"],
        answer: 1,
        why: "The flexed budget shows what costs should have been at the activity actually achieved, so variances show spending, not volume."
      }
    }
  },
  questions: [
    // d5a: simple variances against the fixed and the flexed budget
    {
      id: "d5a-01", o: "d5a", type: "num", marks: 2, diff: 2,
      stem: "Ardley Ltd budgeted production overhead of $70,000 for 8,000 units, of which $30,000 is fixed and the rest varies with output. Actual output was 9,000 units. What is the flexed budget for production overhead? Give your answer to the nearest $.",
      answer: { value: 75000, dp: 0, unit: "$" },
      steps: [
        "Variable part at 8,000 units = $70,000 - $30,000 = $40,000.",
        "Variable overhead per unit = $40,000 ÷ 8,000 = $5.",
        "Flexed budget = $30,000 + 9,000 x $5 = $30,000 + $45,000 = $75,000."
      ],
      why: "Only the variable part of a semi-variable cost is flexed to actual output; the fixed part stays at its budgeted amount.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5a-02", o: "d5a", type: "mc", marks: 2, diff: 1,
      stem: "Bramwell Ltd's materials cost varies with output. Using the data below, what is the materials variance against the flexed budget?",
      table: { caption: "Bramwell Ltd: materials", head: ["", "Units", "Materials $"], rows: [["Fixed budget", "10,000", "50,000"], ["Actual", "12,000", "63,000"]] },
      options: ["$13,000 (A)", "$3,000 (F)", "$10,000 (A)", "$3,000 (A)"],
      answer: 3,
      wrong: { 0: "This compares actual with the fixed budget, so it mixes the extra output with the spending.", 1: "Actual cost is higher than the flexed budget of $60,000, so the variance is adverse.", 2: "$60,000 - $50,000 is the change caused by volume alone, not a spending variance." },
      why: "Flexed budget = 12,000 x ($50,000 ÷ 10,000) = $60,000. Actual $63,000 is $3,000 more, so the variance is $3,000 (A).",
      rev: ["solve", "fact"]
    },
    {
      id: "d5a-03", o: "d5a", type: "num", marks: 2, diff: 2,
      stem: "Calloway Ltd budgeted to sell 5,000 units at $40 each, with variable cost of $25 a unit and fixed costs of $50,000. It sold 4,600 units. Using marginal costing, what is the size of the sales volume variance? Give your answer to the nearest $.",
      answer: { value: 6000, dp: 0, unit: "$" },
      steps: [
        "Budgeted contribution per unit = $40 - $25 = $15.",
        "Shortfall in units = 5,000 - 4,600 = 400.",
        "Sales volume variance = 400 x $15 = $6,000 (adverse, as fewer units were sold)."
      ],
      why: "The sales volume variance values the change in units sold at budgeted contribution per unit; fixed costs do not change with volume.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5a-04", o: "d5a", type: "match", marks: 2, diff: 1,
      stem: "For each comparison, is the variance favourable or adverse?",
      rows: ["Labour: flexed budget $39,500, actual $41,000", "Revenue: flexed budget $205,000, actual $212,000", "Sales volume: budget 10,000 units, actual 9,500 units", "Fixed overhead: budget $18,500, actual $18,000"],
      cols: ["Favourable", "Adverse"],
      answer: [1, 0, 1, 0],
      why: "Spending more than the flexed budget is adverse; earning more revenue is favourable; selling fewer units than budget is adverse; spending less on fixed overhead is favourable.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5a-05", o: "d5a", type: "num", marks: 2, diff: 2,
      stem: "Dalesford Ltd's fixed budget for 20,000 units is shown below. Variable costs vary with units sold. Actual sales were 18,000 units. What is the flexed budget profit? Give your answer to the nearest $.",
      table: { caption: "Dalesford Ltd: fixed budget, 20,000 units", head: ["Item", "$"], rows: [["Sales revenue", "600,000"], ["Variable costs", "(360,000)"], ["Fixed costs", "(150,000)"], ["Profit", "90,000"]] },
      answer: { value: 66000, dp: 0, unit: "$" },
      steps: [
        "Selling price = $600,000 ÷ 20,000 = $30; variable cost = $360,000 ÷ 20,000 = $18 a unit.",
        "Flexed contribution = 18,000 x ($30 - $18) = $216,000.",
        "Flexed budget profit = $216,000 - $150,000 = $66,000 (fixed costs are not flexed)."
      ],
      why: "A flexed budget restates revenue and variable costs at actual volume using budgeted rates, and keeps fixed costs at their budgeted total.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5a-06", o: "d5a", type: "mc", marks: 2, diff: 2,
      stem: "Elmsworth Ltd's fixed budget profit was $90,000, its flexed budget profit $66,000 and its actual profit $71,000. What is the net total of the variances between the flexed budget and actual results?",
      options: ["$5,000 (F)", "$19,000 (A)", "$24,000 (A)", "$5,000 (A)"],
      answer: 0,
      wrong: { 1: "$90,000 - $71,000 is the total variance against the fixed budget, which includes volume.", 2: "$90,000 - $66,000 is the sales volume variance, not the flexed budget variances.", 3: "Actual profit is above the flexed budget profit, so the net variance is favourable." },
      why: "Flexed budget variances explain the gap between flexed budget profit and actual profit: $71,000 - $66,000 = $5,000 (F).",
      rev: ["solve", "fact"]
    },
    {
      id: "d5a-07", o: "d5a", type: "mc", marks: 2, diff: 1,
      stem: "Why is a budget flexed before it is compared with actual results?",
      options: [
        "To replace the original budget when planning next year",
        "To show what costs and revenues should have been at the actual activity",
        "To show what revenue would have been at the actual selling prices",
        "To spread the fixed costs over the actual units made"
      ],
      answer: 1,
      wrong: { 0: "The flexed budget is for control of the period just ended, not a plan for the next.", 2: "Flexed revenue uses budgeted prices; the price difference is shown as a variance.", 3: "Flexing keeps fixed costs at their budgeted total; it does not spread them over units." },
      why: "Flexing restates the budget at the activity actually achieved, so the variances show spending and price differences rather than the effect of volume.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5a-08", o: "d5a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about a flexed budget are correct?",
      options: [
        "Revenue is flexed at actual units multiplied by the actual selling price",
        "Variable costs are restated at the actual level of activity",
        "Fixed costs are increased in proportion to actual output",
        "Fixed costs stay at their budgeted amount within the relevant range"
      ],
      answer: [1, 3],
      wrong: { 0: "Flexed revenue uses the budgeted selling price; using the actual price would hide the sales price variance.", 2: "Fixed costs do not change with output within the relevant range, so they are not flexed." },
      why: "A flexed budget changes variable items to the actual activity at budgeted rates and leaves fixed costs at the budgeted total.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5a-09", o: "d5a", type: "num", marks: 2, diff: 1,
      stem: "Fairholme Ltd budgeted a selling price of $40 a unit. It actually sold 4,200 units for a total of $176,400. What is the size of the sales price variance? Give your answer to the nearest $.",
      answer: { value: 8400, dp: 0, unit: "$" },
      steps: [
        "Flexed budget revenue = 4,200 x $40 = $168,000.",
        "Sales price variance = $176,400 - $168,000 = $8,400.",
        "It is favourable, as the actual price ($42) was above budget."
      ],
      why: "The sales price variance compares actual revenue with actual units sold at the budgeted price.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5a-10", o: "d5a", type: "mc", marks: 2, diff: 3,
      stem: "Glenthorne Ltd's budget showed power costs of $16,000 at 6,000 units and $22,000 at 10,000 units. Actual output was 9,000 units and power cost $21,200. What is the power cost variance against the flexed budget?",
      options: ["$1,400 (A)", "$800 (F)", "$700 (A)", "$700 (F)"],
      answer: 2,
      wrong: { 0: "This flexes the whole $22,000 in proportion (90% = $19,800), treating the fixed part as variable.", 1: "This compares actual with the $22,000 budget for 10,000 units, without flexing.", 3: "Actual cost is above the flexed budget, so the variance is adverse." },
      why: "High-low: variable cost = $6,000 ÷ 4,000 = $1.50 a unit; fixed = $16,000 - $9,000 = $7,000. Flexed = $7,000 + 9,000 x $1.50 = $20,500, so $21,200 is $700 (A).",
      rev: ["solve", "fact"]
    },
    {
      id: "d5a-11", o: "d5a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about budget variances true or false?",
      rows: [
        "Comparing actual costs with the fixed budget mixes the effect of volume with the effect of spending",
        "Fixed costs in a flexed budget stay at their budgeted amount within the relevant range",
        "A flexed budget works out budgeted revenue using the actual selling price",
        "The sales volume variance is the difference between flexed budget profit and actual profit"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "A fixed budget comparison blends volume and spending, and fixed costs are not flexed. Flexed revenue uses the budgeted price, and the sales volume variance is fixed budget profit less flexed budget profit.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5a-12", o: "d5a", type: "num", marks: 2, diff: 1,
      stem: "Hartwell Ltd budgeted direct labour at $12 a unit for 7,500 units. It made 8,200 units and the labour cost was $95,940. What is the size of the labour cost variance against the flexed budget? Give your answer to the nearest $.",
      answer: { value: 2460, dp: 0, unit: "$" },
      steps: [
        "Flexed budget = 8,200 x $12 = $98,400.",
        "Variance = $98,400 - $95,940 = $2,460.",
        "It is favourable, as actual cost is below the flexed budget."
      ],
      why: "Labour is a variable cost, so the budget is flexed to the 8,200 units made before it is compared with the actual cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5a-13", o: "d5a", type: "mc", marks: 2, diff: 2,
      stem: "Which comparison isolates the effect on profit of selling a different number of units from budget?",
      options: [
        "Flexed budget profit with actual profit",
        "Fixed budget profit with actual profit",
        "Fixed budget profit with flexed budget profit",
        "Actual profit with the previous year's actual profit"
      ],
      answer: 2,
      wrong: { 0: "This gap is caused by prices and spending at the actual volume, not by volume.", 1: "This is the total variance, which mixes volume, price and spending.", 3: "Last year's result is not the budget, so it shows no budget variance." },
      why: "Both fixed and flexed budgets use budgeted prices and costs; the only difference is the number of units, so their profit gap is the sales volume variance.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5a-14", o: "d5a", type: "mc", marks: 2, diff: 2,
      stem: "Ingleby Ltd budgeted to sell 12,000 units at $50, with variable cost of $30 a unit and fixed costs of $96,000. It sold 13,000 units. Using marginal costing, what is the sales volume variance?",
      options: ["$50,000 (F)", "$12,000 (F)", "$20,000 (A)", "$20,000 (F)"],
      answer: 3,
      wrong: { 0: "This values the extra 1,000 units at selling price, ignoring their variable cost.", 1: "This uses profit per unit of $12, which wrongly charges fixed cost to the extra units.", 2: "Selling more units than budget raises profit, so the variance is favourable." },
      why: "Extra units 1,000 x budgeted contribution ($50 - $30 = $20) = $20,000 (F). Fixed costs do not change with the extra sales.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5a-15", o: "d5a", type: "num", marks: 2, diff: 3,
      stem: "Jarrow Ltd's budget for 4,000 units and its actual costs for 4,500 units are shown below. Materials and labour vary with output; overhead is fixed. What is the size of the total cost variance against the flexed budget? Give your answer to the nearest $.",
      table: { caption: "Jarrow Ltd", head: ["Cost", "Budget, 4,000 units $", "Actual, 4,500 units $"], rows: [["Materials", "32,000", "37,350"], ["Labour", "24,000", "26,100"], ["Fixed overhead", "20,000", "21,000"]] },
      answer: { value: 1450, dp: 0, unit: "$" },
      steps: [
        "Flexed materials = $32,000 ÷ 4,000 x 4,500 = $36,000; flexed labour = $24,000 ÷ 4,000 x 4,500 = $27,000; fixed overhead $20,000.",
        "Flexed total = $36,000 + $27,000 + $20,000 = $83,000.",
        "Actual total = $37,350 + $26,100 + $21,000 = $84,450.",
        "Variance = $84,450 - $83,000 = $1,450 (adverse)."
      ],
      why: "Variable costs are flexed to 4,500 units and fixed overhead kept at budget; actual total cost is then compared with the flexed total.",
      rev: ["solve", "fact"]
    },

    // d5b: which variances matter, and the action to take
    {
      id: "d5b-01", o: "d5b", type: "num", marks: 2, diff: 1,
      stem: "Kenmore Ltd's flexed budget for maintenance was $64,000 and the actual cost was $66,880. What is the variance as a percentage of the flexed budget? Give your answer to one decimal place.",
      answer: { value: 4.5, dp: 1, unit: "%" },
      steps: [
        "Variance = $66,880 - $64,000 = $2,880.",
        "As a percentage of the flexed budget = $2,880 ÷ $64,000 x 100.",
        "= 4.5%."
      ],
      why: "Expressing a variance as a percentage of its flexed budget shows its relative size, which is one test of whether it is significant.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5b-02", o: "d5b", type: "mc", marks: 2, diff: 2,
      stem: "Lowther Ltd investigates any variance of more than 5% of the flexed budget, whether favourable or adverse. Using the figures below, which variance should be investigated?",
      table: { caption: "Lowther Ltd: this month", head: ["Cost", "Flexed budget $", "Actual $"], rows: [["Materials", "80,000", "83,600"], ["Labour", "30,000", "28,200"], ["Power", "12,000", "12,500"], ["Rent", "40,000", "41,800"]] },
      options: ["Materials", "Labour", "Power", "Rent"],
      answer: 1,
      wrong: { 0: "Materials has the largest variance in $ ($3,600) but it is only 4.5% of budget.", 2: "Power is $500, about 4.2% of budget.", 3: "Rent is $1,800, which is 4.5% of budget." },
      why: "Labour is $1,800 (F) on a budget of $30,000, or 6%, the only variance above the 5% limit. The rule applies to favourable variances too.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5b-03", o: "d5b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following make a variance more worth investigating?",
      options: [
        "The variance is favourable",
        "The expected saving from correcting it exceeds the cost of investigating",
        "It is within the normal random range seen in past months",
        "It has grown steadily over the last four months",
        "The cost of investigating it is greater than the likely saving"
      ],
      answer: [1, 3],
      wrong: { 0: "Being favourable does not in itself make a variance worth looking into; size and trend matter more.", 2: "Random swings of the usual size have no cause to correct.", 4: "If investigating costs more than it could save, it is not worth doing." },
      why: "A variance is worth investigating when the expected benefit exceeds the cost and when a trend suggests a process is drifting out of control.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5b-04", o: "d5b", type: "mc", marks: 2, diff: 2,
      stem: "Nadia, the buyer at Marlowe Ltd, bought a cheaper grade of fabric this month. The materials price variance is favourable, but the materials usage and labour efficiency variances are both adverse. What does this most likely show?",
      options: [
        "Random fluctuation that needs no action",
        "A measurement error in the cost records",
        "Interdependence between the variances",
        "A planning error in the original budget"
      ],
      answer: 2,
      wrong: { 0: "The variances follow from a clear decision, so they are not random.", 1: "Nothing suggests the costs were recorded wrongly.", 3: "The budget was not wrong; a different grade of material was bought." },
      why: "One cause, the cheaper fabric, gives a favourable price variance but more waste and slower working, so the variances are interdependent and should be judged together.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5b-05", o: "d5b", type: "mc", marks: 2, diff: 2,
      stem: "Norbury Ltd's energy budget assumed a price rise of 3%, but every supplier in the market raised prices by 12% at the start of the year. A large adverse energy variance results. What is the most appropriate response?",
      options: [
        "Revise the budget for the planning error and not blame the manager",
        "Tell the production manager to cut energy use by 9%",
        "Ignore the variance, as it is caused by random fluctuation",
        "Correct the cost records, as the invoices must be miscoded"
      ],
      answer: 0,
      wrong: { 1: "The variance comes from price, not usage, so cutting use treats the wrong cause.", 2: "A market-wide 12% rise is a lasting change, not a random swing.", 3: "The invoices reflect the real higher price, so there is nothing to recode." },
      why: "The budget used an out-of-date assumption: a planning error. The budget should be revised and the variance not used to judge the manager.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5b-06", o: "d5b", type: "match", marks: 2, diff: 2,
      stem: "Match each cause of a variance to the type of cause it is.",
      rows: [
        "An invoice for paint was coded to the wrong cost centre",
        "The budget used last year's wage rate before an agreed pay rise",
        "A machine broke down and staff stood idle for two days",
        "Small differences that go one way one month and the other the next"
      ],
      cols: ["Measurement error", "Out-of-date budget", "Inefficient operations", "Random fluctuation"],
      answer: [0, 1, 2, 3],
      why: "Miscoding is a recording error; an old wage rate is a planning error; a breakdown with idle time is an operational inefficiency; swings that cancel out are random.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5b-07", o: "d5b", type: "mc", marks: 2, diff: 2,
      stem: "Oakhurst Ltd's scrap variance has been adverse for five months running: $300, $450, $600, $800 and $1,050. Each month it was below the 5% investigation limit. What should Oakhurst conclude?",
      options: [
        "No action is needed while each month stays under 5%",
        "The variance is random and will reverse next month",
        "The budget should simply be raised to match actual scrap",
        "The rising trend suggests a process going out of control"
      ],
      answer: 3,
      wrong: { 0: "A percentage limit judged month by month misses a steady upward trend.", 1: "A variance that rises every month in one direction is not random.", 2: "Raising the budget without finding the cause would hide a real problem." },
      why: "A trend is a test of significance in its own right: a variance growing month after month points to a cause that should be found before it grows further.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5b-08", o: "d5b", type: "mc", marks: 2, diff: 2,
      stem: "Pellow Ltd's factory shows a maintenance variance of $9,000 (F), 30% below the flexed budget. Why might this favourable variance still be investigated?",
      options: [
        "Favourable variances always mean the budget was set too high",
        "Planned maintenance may have been put off, storing up breakdowns",
        "A favourable variance cannot be controllable by a manager",
        "The cost of investigating favourable variances is always lower"
      ],
      answer: 1,
      wrong: { 0: "A loose budget is one possible cause, but not always the cause.", 2: "Managers can control the spending that creates a favourable variance.", 3: "The cost of investigating does not depend on the direction of the variance." },
      why: "A large saving on maintenance may come from skipping work, which can cause costly breakdowns later; a big favourable variance can matter as much as an adverse one.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5b-09", o: "d5b", type: "num", marks: 2, diff: 3,
      stem: "Quarley Ltd can investigate a variance at a cost of $2,000. There is a 30% chance that the process is out of control; if it is, correcting it will save $9,000 after the cost of the correction. What is the expected net benefit of investigating? Give your answer to the nearest $.",
      answer: { value: 700, dp: 0, unit: "$" },
      steps: [
        "Expected saving = 30% x $9,000 = $2,700.",
        "The investigation costs $2,000 whatever it finds.",
        "Expected net benefit = $2,700 - $2,000 = $700, so the investigation is worth making."
      ],
      why: "An investigation is worthwhile when the expected saving from finding and fixing a cause is greater than the cost of looking.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5b-10", o: "d5b", type: "mc", marks: 2, diff: 1,
      stem: "Consider these statements. 1: A variance should be investigated only if it is adverse. 2: Expressing a variance as a percentage of the flexed budget helps judge whether it is significant. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Large favourable variances can also signal problems, so statement 1 is wrong.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: relative size is a usual test of significance." },
      why: "Significance is judged by size, including size relative to the budget, and favourable variances can need investigating as well as adverse ones.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5b-11", o: "d5b", type: "mc", marks: 2, diff: 1,
      stem: "Variances that the responsible manager cannot influence should be ________. Which words correctly complete this sentence?",
      options: [
        "left out of all reports",
        "reported separately and not used to judge the manager",
        "charged to the manager's controllable profit",
        "corrected by the manager before the next period"
      ],
      answer: 1,
      wrong: { 0: "They are still reported, so that the full cost is visible and someone else can act.", 2: "Charging them to the manager breaks the controllability principle.", 3: "The manager cannot influence them, so cannot correct them." },
      why: "Uncontrollable variances are shown for information and referred to whoever can act on them; they are not used to assess the manager.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5b-12", o: "d5b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about investigating variances true or false?",
      rows: [
        "A variance caused by a planning error says little about the manager's performance",
        "Random fluctuations should be investigated every month",
        "One cause can produce variances in several cost lines",
        "A variance found to be a coding error needs operational action"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Planning errors come from the budget, not the work. Random swings have no cause to fix. Interdependence links variances. A coding error needs the records corrected, not the operation.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5b-13", o: "d5b", type: "mc", marks: 2, diff: 3,
      stem: "Rossett Ltd investigates every variance above 5% of its flexed budget. What is a weakness of using only this rule?",
      options: [
        "It may miss a large $ variance on a large budget line",
        "It treats favourable and adverse variances in the same way",
        "It is simple for managers to understand",
        "It needs the budget to be flexed first"
      ],
      answer: 0,
      wrong: { 1: "Looking at both directions is a strength, as favourable variances can matter too.", 2: "Being easy to understand is an advantage, not a weakness.", 3: "Flexing first is needed for any fair comparison, so it is not a weakness of the rule." },
      why: "A percentage limit ignores absolute size: 4% of a $2m cost is $80,000 and would not be looked at, so firms often add a $ limit and watch trends.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5b-14", o: "d5b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a likely cause of an adverse direct labour cost variance?",
      options: [
        "Overtime premium paid to clear a backlog",
        "An unplanned pay rise for factory staff",
        "Buying materials in bulk to earn a discount",
        "Poor-quality materials that are slower to work"
      ],
      answer: 2,
      wrong: { 0: "Overtime premium raises labour cost per hour.", 1: "A pay rise raises the rate paid, giving an adverse labour variance.", 3: "Harder-to-work materials take longer, raising labour cost." },
      why: "A bulk discount lowers the price paid for materials; it affects the materials variance, not labour cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5b-15", o: "d5b", type: "mc", marks: 2, diff: 1,
      stem: "Sefton Ltd finds that a large adverse stationery variance arose because a furniture invoice was coded to stationery. What action is needed?",
      options: [
        "Revise the stationery budget upwards",
        "Ask the office manager to cut stationery use",
        "Correct the coding in the records",
        "Treat it as random and take no action"
      ],
      answer: 2,
      wrong: { 0: "The budget was not wrong; the cost was recorded in the wrong place.", 1: "Stationery use did not rise, so cutting it treats a problem that does not exist.", 3: "The cause is known and easily fixed, so it is not random." },
      why: "A measurement error is put right by correcting the records; once recoded, the stationery variance disappears and furniture shows the true cost.",
      rev: ["solve", "fact"]
    },

    // d5c: responsibility accounting, controllable and uncontrollable costs
    {
      id: "d5c-01", o: "d5c", type: "match", marks: 2, diff: 1,
      stem: "For the manager of a production department, is each cost controllable or uncontrollable?",
      rows: [
        "Overtime worked in the department",
        "Material wasted in the department",
        "Factory rent under a lease signed by head office",
        "A share of head office IT costs"
      ],
      cols: ["Controllable", "Uncontrollable"],
      answer: [0, 0, 1, 1],
      why: "The manager decides on overtime and the care taken with materials. Rent fixed by a central lease and apportioned head office costs are set elsewhere.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5c-02", o: "d5c", type: "mc", marks: 2, diff: 1,
      stem: "What is a controllable cost?",
      options: [
        "Any cost that varies with the level of activity",
        "A cost that a given manager can significantly influence in a given period",
        "A cost that someone in the organisation can influence in the long run",
        "Any cost charged directly to a department rather than apportioned"
      ],
      answer: 1,
      wrong: { 0: "Some variable costs, such as a centrally set price, are not controllable by the user.", 2: "In the long run all costs are controllable by someone; controllability is judged for a given manager and period.", 3: "A direct cost such as a lease set centrally may still be outside the manager's control." },
      why: "Controllability is always for a particular manager over a particular period: the cost must be one that manager can significantly influence.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5c-03", o: "d5c", type: "mc", marks: 2, diff: 1,
      stem: "Tamsin manages a branch of Upton Ltd. She sets local prices and controls branch costs, but head office decides all spending on buildings and equipment. What kind of responsibility centre does she run?",
      options: ["Investment centre", "Revenue centre", "Cost centre", "Profit centre"],
      answer: 3,
      wrong: { 0: "She has no say over capital invested, so it is not an investment centre.", 1: "She controls costs as well as revenues.", 2: "She controls revenues as well as costs." },
      why: "A manager responsible for both revenues and costs, but not for capital investment, runs a profit centre.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5c-04", o: "d5c", type: "mc", marks: 2, diff: 1,
      stem: "In the long run, ________ costs are controllable by someone in the organisation. Which word correctly completes this sentence?",
      options: ["variable", "all", "direct", "no"],
      answer: 1,
      wrong: { 0: "Fixed costs too can be changed by someone given enough time.", 2: "Indirect costs are also decided by someone, such as head office.", 3: "Every cost results from somebody's decision at some level." },
      why: "Given enough time and a high enough level, every cost is the result of someone's decision, so all costs are controllable by someone.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5c-05", o: "d5c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about controllability are correct?",
      options: [
        "Variable costs are always controllable by the department that uses them",
        "Some fixed costs can be controllable by a department manager",
        "A cost uncontrollable at one level is uncontrollable at every level",
        "Apportioned head office costs are usually uncontrollable by a division manager",
        "Only costs that change with output can be controlled"
      ],
      answer: [1, 3],
      wrong: { 0: "A price set by central buying is variable but not controllable by the user department.", 2: "A cost outside a junior manager's control is often controllable by a more senior manager.", 4: "Discretionary fixed costs, such as training, can be controlled." },
      why: "Controllability does not follow cost behaviour. Discretionary fixed costs can be controlled, while central costs apportioned to a division are set elsewhere.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5c-06", o: "d5c", type: "mc", marks: 2, diff: 2,
      stem: "At Vale Ltd the purchasing department buys all raw materials; production managers decide how much is used. Who should normally answer for an adverse materials price variance?",
      options: ["The production manager", "The purchasing manager", "The finance director", "The sales manager"],
      answer: 1,
      wrong: { 0: "Production controls the quantity used, not the price paid.", 2: "The finance director reports the variance but does not buy the materials.", 3: "Sales has no part in buying materials." },
      why: "Responsibility is split: purchasing controls the price paid and so answers for the price variance; production answers for usage.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5c-07", o: "d5c", type: "mc", marks: 2, diff: 2,
      stem: "What is the most likely effect of judging managers on costs they cannot control?",
      options: [
        "Managers will work harder to reduce those costs",
        "Costs across the organisation will fall",
        "Managers will feel it is unfair and may lose motivation",
        "Reports will become shorter and reach managers more quickly"
      ],
      answer: 2,
      wrong: { 0: "Effort cannot change a cost the manager has no influence over.", 1: "Costs set elsewhere will not fall because the wrong person is blamed.", 3: "Charging extra costs has no link to the length or timing of reports." },
      why: "Holding managers to account for what they cannot influence is seen as unfair and demotivates them, which is why the controllability principle is followed.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5c-08", o: "d5c", type: "match", marks: 2, diff: 2,
      stem: "Match each manager's authority to the type of responsibility centre.",
      rows: [
        "Runs a canteen and answers only for what it spends",
        "Leads a sales team judged only on orders won",
        "Runs a shop, setting prices and controlling its costs",
        "Runs a division and decides on its new machinery"
      ],
      cols: ["Cost centre", "Revenue centre", "Profit centre", "Investment centre"],
      answer: [0, 1, 2, 3],
      why: "Costs only: cost centre. Revenues only: revenue centre. Costs and revenues: profit centre. Profit plus capital investment decisions: investment centre.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5c-09", o: "d5c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: Responsibility accounting reports results by the area each manager is in charge of. 2: Responsibility accounting means uncontrollable costs are never reported to managers. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: uncontrollable costs are usually shown separately, for information.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 describes responsibility accounting correctly." },
      why: "Responsibility accounting reports by responsibility centre; uncontrollable items are kept apart from the manager's controllable results but are still shown.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5c-10", o: "d5c", type: "mc", marks: 2, diff: 2,
      stem: "Which of these fixed costs is most likely to be controllable by a department manager?",
      options: [
        "Depreciation on a building the board decided to buy",
        "The department's training budget",
        "Business rates charged by the local council",
        "A share of the finance team's salaries"
      ],
      answer: 1,
      wrong: { 0: "The board decided on the building, so its depreciation is outside the manager's control.", 2: "Rates are set by the council, not the manager.", 3: "Finance salaries are set centrally and apportioned to departments." },
      why: "Discretionary fixed costs such as training are decided by the manager, so they are controllable even though they do not vary with output.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5c-11", o: "d5c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about responsibility accounting true or false?",
      rows: [
        "An investment centre manager answers for capital invested as well as profit",
        "Controllability depends on the manager's level and the time period",
        "All variable costs are controllable by the manager of the department using them",
        "A cost centre manager is judged on profit"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Investment centres add capital decisions; controllability varies with level and time. A variable cost with a central price is not fully controllable, and a cost centre has no revenue, so no profit.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5c-12", o: "d5c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a feature of responsibility accounting?",
      options: [
        "Each responsibility centre has a named manager",
        "Reports show each manager the results of their own area",
        "Managers are judged on all costs the business incurs",
        "Controllable and uncontrollable items are kept apart"
      ],
      answer: 2,
      wrong: { 0: "Each centre has a manager answerable for it, a core feature.", 1: "Reporting by area of responsibility is the point of the system.", 3: "Separating controllable items is how the system stays fair." },
      why: "Responsibility accounting holds managers to account for what they control in their own area, not for every cost of the business.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5c-13", o: "d5c", type: "mc", marks: 2, diff: 3,
      stem: "Wilf runs a store for Xenon Retail. Head office sets all prices, staff numbers and rent; Wilf controls the store's energy use, stock losses and overtime. Which measure is the fairest basis for judging Wilf?",
      options: [
        "The store's profit after head office charges",
        "The store's total sales revenue",
        "The store's return on capital invested",
        "Energy, stock loss and overtime costs against flexed budget"
      ],
      answer: 3,
      wrong: { 0: "Profit includes prices, staffing and rent that Wilf does not control.", 1: "Sales depend on prices set by head office.", 2: "Wilf makes no decisions on capital invested." },
      why: "Under the controllability principle Wilf should be judged on the costs he can influence, compared with a budget flexed to the activity achieved.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5c-14", o: "d5c", type: "mc", marks: 2, diff: 2,
      stem: "Yardley Ltd's factory manager reports an adverse electricity variance. Head office negotiated a new tariff that raised the price per unit, and the factory also used more electricity than budgeted. Which part of the variance is controllable by the factory manager?",
      options: [
        "The part caused by the higher price per unit",
        "The part caused by using more electricity",
        "The whole variance",
        "No part of the variance"
      ],
      answer: 1,
      wrong: { 0: "Head office agreed the tariff, so the price effect is outside the manager's control.", 2: "The price effect comes from a head office decision.", 3: "The manager can influence how much electricity the factory uses." },
      why: "A cost can have split responsibility: the factory manager controls usage, while the price comes from a contract agreed by head office.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5c-15", o: "d5c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO costs should be shown as uncontrollable in the report of a division manager who runs a profit centre?",
      options: [
        "Sales commission paid to the division's own sales staff",
        "An apportioned share of the group's audit fee",
        "Materials used in the division's products",
        "Group head office costs charged by floor area",
        "Overtime authorised by the division manager"
      ],
      answer: [1, 3],
      wrong: { 0: "Commission depends on the division's own sales and staff, which the manager runs.", 2: "The division decides how much material it uses.", 4: "The manager authorises the overtime, so it is controllable." },
      why: "Costs set centrally and apportioned, such as the audit fee and head office costs, are outside the division manager's control.",
      rev: ["solve", "fact"]
    },

    // d5d: control reports for managers
    {
      id: "d5d-01", o: "d5d", type: "num", marks: 2, diff: 2,
      stem: "Zennor Ltd's assembly manager controls labour, materials and supervision; the head office charge is set centrally. Using the extract below, what is the size of the net total of the variances controllable by the manager? Give your answer to the nearest $.",
      table: { caption: "Zennor Ltd: assembly, this month", head: ["Cost", "Flexed budget $", "Actual $"], rows: [["Direct labour", "46,000", "47,500"], ["Direct materials", "62,000", "60,800"], ["Supervision", "12,000", "12,000"], ["Head office charge", "15,000", "18,000"]] },
      answer: { value: 300, dp: 0, unit: "$" },
      steps: [
        "Labour: $47,500 - $46,000 = $1,500 (A).",
        "Materials: $62,000 - $60,800 = $1,200 (F); supervision: nil.",
        "Net controllable variance = $1,500 - $1,200 = $300 (adverse).",
        "The head office charge variance of $3,000 (A) is uncontrollable and left out."
      ],
      why: "Only the costs the manager controls go into the controllable total; the head office charge is shown separately for information.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5d-02", o: "d5d", type: "mc", marks: 2, diff: 2,
      stem: "Ashby division of Bexmoor Ltd had the results below for the year. Its manager controls all of its costs except the head office charge. What is the division's controllable profit?",
      table: { caption: "Ashby division", head: ["Item", "$"], rows: [["Sales revenue", "500,000"], ["Variable costs", "280,000"], ["Division's own fixed costs", "90,000"], ["Apportioned head office costs", "45,000"]] },
      options: ["$220,000", "$130,000", "$85,000", "$175,000"],
      answer: 1,
      wrong: { 0: "This is contribution, before the division's own fixed costs, which the manager controls.", 2: "This also deducts head office costs the manager cannot control.", 3: "This deducts the head office costs instead of the division's own fixed costs." },
      why: "Controllable profit = revenue less all costs the manager controls: $500,000 - $280,000 - $90,000 = $130,000. Head office costs come after.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5d-03", o: "d5d", type: "mc", marks: 2, diff: 1,
      stem: "What is meant by exception reporting?",
      options: [
        "Reporting only to managers who have overspent",
        "Leaving uncontrollable costs out of every report",
        "Highlighting only the significant differences from plan",
        "Reporting actual results with no budget to compare them against"
      ],
      answer: 2,
      wrong: { 0: "Exception reporting is about which items are highlighted, not which managers get reports.", 1: "Uncontrollable costs are shown separately, not removed; that is a separate rule.", 3: "Exceptions are found by comparing actual with the budget." },
      why: "Exception reporting draws a manager's attention to the variances that are significant, so time is spent where action is needed.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5d-04", o: "d5d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are features of a useful budgetary control report?",
      options: [
        "It compares actual results with the flexed budget",
        "It reaches the manager a few months after the period ends",
        "It separates controllable from uncontrollable items",
        "It gives every manager the same full level of detail",
        "It compares actual costs with the original fixed budget only"
      ],
      answer: [0, 2],
      wrong: { 1: "A late report is of little use, as the chance to act has passed.", 3: "Detail should suit the reader: summaries for senior managers, detail for junior ones.", 4: "A fixed budget comparison mixes volume with spending." },
      why: "A useful control report flexes the budget to actual activity and separates what the manager controls, so variances show performance fairly.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5d-05", o: "d5d", type: "match", marks: 2, diff: 2,
      stem: "A department's control report shows the items below. Match each to the most appropriate action.",
      rows: [
        "A large adverse materials usage variance caused by a faulty machine",
        "An adverse variance on a head office IT charge",
        "A small variance within the usual month-to-month range"
      ],
      cols: ["Correct the operation", "Show as uncontrollable", "No action needed"],
      answer: [0, 1, 2],
      why: "A significant controllable variance with a known operational cause is corrected; a central charge is reported as uncontrollable; small random swings need no action.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5d-06", o: "d5d", type: "num", marks: 2, diff: 2,
      stem: "Carbis Ltd's operating statement for the month starts from a fixed budget profit of $40,000. The sales volume variance is $6,000 (A), the sales price variance $1,000 (A) and the cost variances net to $2,500 (F). What was the actual profit? Give your answer to the nearest $.",
      answer: { value: 35500, dp: 0, unit: "$" },
      steps: [
        "Start from fixed budget profit: $40,000.",
        "Deduct adverse variances: $40,000 - $6,000 - $1,000 = $33,000.",
        "Add favourable variances: $33,000 + $2,500 = $35,500."
      ],
      why: "An operating statement reconciles budgeted to actual profit: adverse variances are deducted and favourable ones added.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5d-07", o: "d5d", type: "mc", marks: 2, diff: 1,
      stem: "How should the level of detail in control reports differ across an organisation?",
      options: [
        "Senior managers get summaries; junior managers get detail on their own area",
        "Every manager gets the full detail of every department",
        "Junior managers get summaries; senior managers get every line",
        "Only senior managers receive control reports"
      ],
      answer: 0,
      wrong: { 1: "Too much detail hides the items each manager can act on.", 2: "This reverses the usual pattern; senior managers need the overall picture.", 3: "Junior managers need reports to control their own areas." },
      why: "Reports are designed for their reader: junior managers need detail on what they control, senior managers need summarised results across many areas.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5d-08", o: "d5d", type: "mc", marks: 2, diff: 2,
      stem: "A monthly report compares actual results with the budget so that managers can correct future performance. What kind of control is this?",
      options: ["Feedforward control", "Feedback control", "Preventive budgeting", "Exception reporting"],
      answer: 1,
      wrong: { 0: "Feedforward compares forecast results with the plan before the period ends.", 2: "This is not a recognised form of control based on comparing results.", 3: "Exception reporting is a way of presenting a report, not the type of control." },
      why: "Feedback control uses the comparison of actual results with the plan to take action that improves future results.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5d-09", o: "d5d", type: "mc", marks: 2, diff: 1,
      stem: "A cost control report should compare actual costs with a ________ budget. Which word correctly completes this sentence?",
      options: ["fixed", "rolling", "flexed", "zero-based"],
      answer: 2,
      wrong: { 0: "A fixed budget is for the planned activity, so volume distorts the comparison.", 1: "A rolling budget is a planning method, not the basis for comparison at actual activity.", 3: "Zero-based budgeting is a way of setting a budget, not of comparing results." },
      why: "Only a budget flexed to the actual activity shows what costs should have been, so the variances reflect spending rather than volume.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5d-10", o: "d5d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about control reports true or false?",
      rows: [
        "Uncontrollable costs should be shown separately on a manager's report",
        "A year-to-date column helps show whether a variance is a trend",
        "A report is most useful when every variance gets equal attention",
        "Control reports need no explanation of the causes of variances"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Separating uncontrollable items and showing year-to-date figures help managers judge performance. Significant variances should be highlighted, and notes on causes guide the action.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5d-11", o: "d5d", type: "mc", marks: 2, diff: 2,
      stem: "Dmitri manages the paint shop at Elstow Ltd. His monthly control report arrives seven weeks after each month ends and lists 120 cost lines with no highlighting. Which change would most improve it?",
      options: [
        "Add a column comparing results with the fixed budget",
        "Send it to head office only",
        "Add the costs of the other departments",
        "Issue it sooner and highlight significant variances"
      ],
      answer: 3,
      wrong: { 0: "A fixed budget comparison would make the report less useful, not more.", 1: "Dmitri needs the report to control his own department.", 2: "Other departments' costs are outside his control and add more lines." },
      why: "A control report must be timely and focus attention on exceptions; a late, unhighlighted list of 120 lines gives little chance to act.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5d-12", o: "d5d", type: "mc", marks: 2, diff: 2,
      stem: "Fernhill Ltd budgeted to sell 2,000 units at $75 each. It sold 2,300 units for $170,200. What sales price variance should its control report show?",
      options: ["$20,200 (F)", "$2,300 (F)", "$22,500 (F)", "$2,300 (A)"],
      answer: 3,
      wrong: { 0: "This compares actual revenue with the fixed budget revenue of $150,000.", 1: "Actual revenue is below the flexed revenue, so the variance is adverse.", 2: "This is the extra 300 units at $75, a volume effect on revenue, not a price variance." },
      why: "Flexed revenue = 2,300 x $75 = $172,500. Actual $170,200 is $2,300 lower, so the price variance is $2,300 (A).",
      rev: ["solve", "fact"]
    },
    {
      id: "d5d-13", o: "d5d", type: "mc", marks: 2, diff: 2,
      stem: "A control report shows a large adverse wages variance. The cause is a national pay award that came after the budget was set and will last. What action should the report recommend?",
      options: [
        "Revise the budget for future months",
        "Cut staff hours to bring wages back to budget",
        "Treat the variance as random",
        "Recode the wages to another cost centre"
      ],
      answer: 0,
      wrong: { 1: "The variance comes from the rate, not the hours worked, and cutting hours may harm output.", 2: "A lasting national pay award is not a random swing.", 3: "The wages are correctly coded; recoding would hide the cost." },
      why: "A lasting change outside the manager's control makes the budget out of date, so it should be revised for future control.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5d-14", o: "d5d", type: "mc", marks: 2, diff: 3,
      stem: "Gorran Ltd's report for a cost centre shows the extract below. The manager controls materials and labour; insurance is arranged by head office. Which statement about the report is correct?",
      table: { caption: "Gorran Ltd: cost centre", head: ["Cost", "Flexed budget $", "Actual $"], rows: [["Materials", "24,000", "25,200"], ["Labour", "18,000", "17,100"], ["Insurance", "5,000", "6,000"]] },
      options: [
        "The manager's controllable variances net to $1,300 (A)",
        "The manager's controllable variances net to $300 (A)",
        "The manager's controllable variances net to $2,100 (A)",
        "The manager's controllable variances net to $300 (F)"
      ],
      answer: 1,
      wrong: { 0: "This adds in the $1,000 (A) insurance variance, which head office controls.", 2: "This adds the $900 (F) labour variance as if it were adverse.", 3: "Materials $1,200 (A) outweighs labour $900 (F), so the net is adverse." },
      why: "Materials $1,200 (A) and labour $900 (F) net to $300 (A). Insurance is uncontrollable and shown separately.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5d-15", o: "d5d", type: "mc", marks: 2, diff: 1,
      stem: "How should apportioned head office costs appear on a profit centre manager's control report?",
      options: [
        "Deducted before controllable profit",
        "Shown below controllable profit, for information",
        "Left off the report altogether",
        "Added back to revenue"
      ],
      answer: 1,
      wrong: { 0: "The manager cannot control them, so they should not reduce controllable profit.", 2: "Showing them lets the manager see the full cost the division must cover.", 3: "They are costs, not revenue." },
      why: "Uncontrollable central costs are reported after controllable profit, so the manager is judged on controllable profit but still sees the full picture.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5c-16", o: "d5c", type: "match", marks: 2, diff: 1,
      stem: "These statements were made at a Norland Ltd training session on responsibility accounting. Is each true or false?",
      rows: ["A cost centre manager should be judged on the costs he or she can control","Head office costs apportioned to a division are not controllable by its manager","A cost may be controllable at one level of management but not at a lower one"],
      cols: ["True","False"],
      answer: [0,0,0],
      why: "All three are true: managers answer for what they control; apportioned head office costs are set elsewhere; a senior manager may control a cost (such as rent) that a junior one cannot.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-d5-01", area: "d", o: ["d5a", "d5c", "d5d"],
      scenario: "Kestrel Bakeries runs a bakery as a profit centre. Its manager, Ruth, sets the bakery's spending on ingredients, packaging, labour, fuel and supervision; the head office charge is apportioned centrally. The budget was for 40,000 loaves, but 44,000 were made and sold. Ingredients, packaging and labour vary with the number of loaves. Oven fuel is semi-variable: $2,000 a month fixed plus $0.10 a loaf. Supervision is fixed.",
      table: { caption: "Kestrel Bakeries: this month", head: ["Item", "Fixed budget $", "Actual $"], rows: [["Loaves", "40,000", "44,000"], ["Sales revenue", "80,000", "86,240"], ["Ingredients", "24,000", "27,280"], ["Packaging", "4,000", "4,180"], ["Labour", "16,000", "17,160"], ["Oven fuel", "6,000", "6,700"], ["Supervision", "8,000", "8,000"], ["Head office charge", "5,000", "6,000"], ["Profit", "17,000", "16,920"]] },
      items: [
        {
          id: "mtq-d5-01-1", type: "num", marks: 2, diff: 1,
          stem: "What is the flexed budget for oven fuel? Give your answer to the nearest $.",
          answer: { value: 6400, dp: 0, unit: "$" },
          steps: [
            "Fixed part = $2,000.",
            "Variable part = 44,000 x $0.10 = $4,400.",
            "Flexed budget = $2,000 + $4,400 = $6,400."
          ],
          why: "Only the variable part of a semi-variable cost is flexed to actual activity; the $2,000 fixed part stays at budget.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d5-01-2", type: "num", marks: 2, diff: 2,
          stem: "What is the flexed budget profit? Give your answer to the nearest $.",
          answer: { value: 20200, dp: 0, unit: "$" },
          steps: [
            "Revenue = 44,000 x $2.00 = $88,000.",
            "Ingredients 44,000 x $0.60 = $26,400; packaging 44,000 x $0.10 = $4,400; labour 44,000 x $0.40 = $17,600.",
            "Oven fuel $6,400; supervision $8,000; head office charge $5,000.",
            "Profit = $88,000 - $26,400 - $4,400 - $17,600 - $6,400 - $8,000 - $5,000 = $20,200."
          ],
          why: "Revenue and variable costs are restated at 44,000 loaves using budgeted rates; fixed costs, and the fixed part of fuel, stay at budget.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d5-01-3", type: "match", marks: 2, diff: 2,
          stem: "Against the flexed budget, is each cost variance favourable or adverse?",
          rows: ["Ingredients", "Packaging", "Labour", "Oven fuel"],
          cols: ["Favourable", "Adverse"],
          answer: [1, 0, 0, 1],
          why: "Flexed: ingredients $26,400 (actual $27,280, $880 A); packaging $4,400 ($4,180, $220 F); labour $17,600 ($17,160, $440 F); fuel $6,400 ($6,700, $300 A).",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d5-01-4", type: "mc", marks: 2, diff: 2,
          stem: "What is the sales price variance?",
          options: ["$6,240 (F)", "$1,760 (F)", "$1,760 (A)", "$8,000 (F)"],
          answer: 2,
          wrong: { 0: "This compares actual revenue with fixed budget revenue, mixing in the extra volume.", 1: "Actual revenue is below the flexed revenue, so the variance is adverse.", 3: "This is the revenue from the extra 4,000 loaves at $2, a volume effect." },
          why: "Flexed revenue = 44,000 x $2.00 = $88,000. Actual $86,240 is $1,760 lower, so the price variance is $1,760 (A).",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d5-01-5", type: "mr", marks: 2, diff: 3,
          stem: "Which TWO statements about Ruth's control report are correct?",
          options: [
            "Supervision should be flexed to 44,000 loaves",
            "The head office charge variance should be shown as uncontrollable",
            "As profit is only $80 below the fixed budget, no variance needs attention",
            "Against the flexed budget, actual profit is $3,280 lower",
            "The ingredients variance should be judged against $24,000"
          ],
          answer: [1, 3],
          wrong: { 0: "Supervision is a fixed cost, so it stays at $8,000.", 2: "The small gap against the fixed budget hides $3,280 of adverse variances at the actual volume.", 4: "Ingredients vary with output, so they are judged against the flexed $26,400." },
          why: "Ruth cannot control the apportioned head office charge. Flexed profit $20,200 less actual $16,920 is $3,280 lower, which the fixed budget comparison ($80) hides.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    },
    {
      id: "mtq-d5-02", area: "d", o: ["d5a", "d5b", "d5c", "d5d"],
      scenario: "Lindqvist Components' assembly department is a cost centre. Its manager, Selma, buys her own materials, hires her own staff, supervisors included, and arranges the department's maintenance; the factory rent is apportioned by head office. The budget was for 6,000 units but 5,400 were made. Materials, labour and variable overhead vary with output. Maintenance is semi-variable: $8,000 fixed plus $1 a unit. Supervision is fixed. The company investigates any variance above 5% of its flexed budget figure.",
      table: { caption: "Lindqvist Components: assembly, this month", head: ["Cost", "Fixed budget $", "Actual $"], rows: [["Units made", "6,000", "5,400"], ["Direct materials", "90,000", "83,700"], ["Direct labour", "72,000", "63,180"], ["Variable overhead", "18,000", "16,740"], ["Maintenance", "14,000", "11,900"], ["Supervision", "20,000", "20,000"], ["Factory rent", "25,000", "26,500"], ["Total", "239,000", "222,020"]] },
      items: [
        {
          id: "mtq-d5-02-1", type: "num", marks: 2, diff: 1,
          stem: "What is the flexed budget for maintenance? Give your answer to the nearest $.",
          answer: { value: 13400, dp: 0, unit: "$" },
          steps: [
            "Fixed part = $8,000.",
            "Variable part = 5,400 x $1 = $5,400.",
            "Flexed budget = $8,000 + $5,400 = $13,400."
          ],
          why: "The fixed part of a semi-variable cost stays at budget; only the variable part is flexed to the 5,400 units made.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d5-02-2", type: "mc", marks: 2, diff: 2,
          stem: "What is the total cost variance against the flexed budget?",
          options: ["$16,980 (F)", "$1,620 (A)", "$2,420 (A)", "$1,620 (F)"],
          answer: 1,
          wrong: { 0: "This compares actual with the fixed budget for 6,000 units, so lower output looks like a saving.", 2: "This flexes all of maintenance in proportion ($12,600), treating its fixed part as variable.", 3: "Actual total cost is above the flexed total, so the variance is adverse." },
          why: "Flexed: materials $81,000, labour $64,800, variable overhead $16,200, maintenance $13,400, supervision $20,000, rent $25,000: $220,400. Actual $222,020 is $1,620 (A).",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d5-02-3", type: "match", marks: 2, diff: 1,
          stem: "Is each cost controllable by Selma?",
          rows: ["Direct materials", "Direct labour", "Maintenance", "Factory rent"],
          cols: ["Controllable by Selma", "Not controllable by Selma"],
          answer: [0, 0, 0, 1],
          why: "Selma buys her materials, hires her staff and runs her department's maintenance; the rent is apportioned by head office.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d5-02-4", type: "num", marks: 2, diff: 3,
          stem: "What is the size of the net total of the variances controllable by Selma, against the flexed budget? Give your answer to the nearest $.",
          answer: { value: 120, dp: 0, unit: "$" },
          steps: [
            "Materials $83,700 - $81,000 = $2,700 (A); labour $63,180 - $64,800 = $1,620 (F).",
            "Variable overhead $16,740 - $16,200 = $540 (A); maintenance $11,900 - $13,400 = $1,500 (F); supervision nil.",
            "Adverse $2,700 + $540 = $3,240; favourable $1,620 + $1,500 = $3,120.",
            "Net = $3,240 - $3,120 = $120 (adverse). Rent $1,500 (A) is left out as uncontrollable."
          ],
          why: "Only the costs Selma controls are netted; the factory rent variance is uncontrollable and reported separately.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d5-02-5", type: "mr", marks: 2, diff: 3,
          stem: "Which TWO statements about the variances are correct?",
          options: [
            "The maintenance variance should be investigated even though it is favourable",
            "The materials variance must be investigated as it is the largest in $",
            "The rent variance should be referred to head office, not used to judge Selma",
            "No variance needs attention, as total cost is $16,980 below budget",
            "The labour variance is above the 5% limit"
          ],
          answer: [0, 2],
          wrong: { 1: "Materials is $2,700 on $81,000, about 3.3%, below the 5% limit.", 3: "The $16,980 comes from making fewer units; against the flexed budget costs are $1,620 (A).", 4: "Labour is $1,620 on $64,800, which is 2.5%." },
          why: "Maintenance is $1,500 on $13,400, about 11.2%, above the limit; a favourable variance can hide skipped work. Rent (6%) is set by head office, so it is referred there.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ]
};
