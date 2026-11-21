// ACCA MA part E3: Reconciling budgeted and actual profit. Original content (see acca/tools/FORMAT.md).
(window.ACCA_MA_DATA = window.ACCA_MA_DATA || {}).e3 = {
  lessons: {
    e3a: {
      cap: "Absorption statement",
      tldr: "An operating statement starts from budgeted profit and adds or deducts every variance, valued at standard full cost, to reach actual profit.",
      icon: "layers",
      points: [
        { h: "What it does", t: "An **operating statement** explains why actual profit differs from budgeted profit. It starts with **budgeted profit**, lists every variance and ends with **actual profit**." },
        { h: "Sales volume first", t: "Under absorption costing the **sales volume profit variance** = (actual units sold - budgeted units sold) x **standard profit per unit**. Selling more than budget is favourable." },
        { h: "Standard profit on actual sales", t: "Budgeted profit plus or minus the sales volume variance gives the **standard profit on actual sales**: actual units sold x standard profit per unit." },
        { h: "Then the selling price", t: "The **selling price variance** = (actual price - standard price) x **actual units sold**. Added if favourable, deducted if adverse." },
        { h: "Then the cost variances", t: "Materials (price, usage), labour (rate, idle time, efficiency), variable overhead (expenditure, efficiency) and fixed overhead (**expenditure** and **volume**, or volume split into capacity and efficiency)." },
        { h: "Fixed overhead volume", t: "Only absorption costing has it: (actual output - budgeted output) x **fixed overhead absorption rate** per unit. Making more than budget is favourable; it equals capacity plus efficiency." },
        { h: "Signs", t: "Favourable variances raise profit and are **added**; adverse ones lower it and are **deducted**. Actual profit = budgeted profit + total favourable - total adverse." }
      ],
      visual: {
        kind: "flow", title: "Absorption costing operating statement",
        steps: [
          { h: "Budgeted profit", t: "Budgeted units x standard profit per unit" },
          { h: "Sales volume profit variance", t: "Unit difference at standard profit" },
          { h: "Standard profit on actual sales", t: "Actual units sold x standard profit" },
          { h: "Selling price variance", t: "Price difference x actual units sold" },
          { h: "Cost variances", t: "Materials, labour, variable and fixed overhead, volume included" },
          { h: "Actual profit", t: "What the period really earned" }
        ]
      },
      terms: [
        { t: "Operating statement", d: "A statement that reconciles budgeted profit with actual profit by listing every variance for the period." },
        { t: "Standard profit per unit", d: "Standard selling price less standard full production cost per unit, fixed overhead included." },
        { t: "Sales volume profit variance", d: "The difference between actual and budgeted units sold, valued at standard profit per unit." },
        { t: "Standard profit on actual sales", d: "Actual units sold multiplied by the standard profit per unit." },
        { t: "Fixed overhead volume variance", d: "The difference between actual and budgeted output, valued at the fixed overhead absorption rate." }
      ],
      example: {
        scenario: "Thornby Lamps budgets to make and sell 5,000 lamps. Standard price $50; standard cost per lamp: materials $12, labour $16, variable overhead $4, fixed overhead $10 (budgeted $50,000). It made and sold 4,800 lamps at $52. Cost variances: materials price $1,980 (F), usage $1,800 (A), labour rate $1,960 (A), efficiency $1,600 (A), variable overhead expenditure $980 (A), efficiency $400 (A). Actual fixed overhead was $51,000.",
        steps: [
          "Standard profit per lamp = $50 - ($12 + $16 + $4 + $10) = $8; budgeted profit = 5,000 x $8 = $40,000.",
          "Sales volume profit variance = (4,800 - 5,000) x $8 = $1,600 (A); standard profit on actual sales = $38,400.",
          "Selling price variance = ($52 - $50) x 4,800 = $9,600 (F).",
          "Fixed overhead expenditure = $50,000 - $51,000 = $1,000 (A); volume = (4,800 - 5,000) x $10 = $2,000 (A).",
          "Cost variances net: $1,980 F less $1,800 + $1,960 + $1,600 + $980 + $400 + $1,000 + $2,000 adverse = $7,760 (A).",
          "Actual profit = $38,400 + $9,600 - $7,760 = $40,240."
        ],
        answer: "Actual profit is $40,240, $240 above budget: the higher price more than made up for lower volume and the adverse cost variances."
      },
      traps: [
        { wrong: "Sales volume variance at standard contribution.", right: "Under absorption costing it is valued at standard profit per unit." },
        { wrong: "Selling price variance on budgeted units.", right: "It uses actual units sold, as the price was earned on them." },
        { wrong: "Leave out the fixed overhead volume variance.", right: "Absorption costing needs it, beside the expenditure variance." },
        { wrong: "Add every variance to budgeted profit.", right: "Add the favourable ones and deduct the adverse ones." }
      ],
      check: {
        q: "Standard profit is $5 a unit. Budgeted sales were 1,000 units and actual sales 1,100 units. What is the sales volume profit variance?",
        options: ["$500 (F)", "$500 (A)", "$5,500 (F)"],
        answer: 0,
        why: "100 units more than budget at a standard profit of $5 gives $500, favourable because more units were sold than planned."
      }
    },
    e3b: {
      cap: "Marginal statement",
      tldr: "Under marginal costing the statement values sales volume at standard contribution, shows actual contribution, then deducts fixed overhead.",
      icon: "coins",
      points: [
        { h: "Same idea, other values", t: "The statement still runs from **budgeted profit** (or budgeted contribution) to **actual profit**, but units are costed at **standard variable cost** only." },
        { h: "Sales volume", t: "The **sales volume contribution variance** = (actual units sold - budgeted units sold) x **standard contribution per unit**. It is larger than the profit variance for the same change." },
        { h: "Standard contribution on actual sales", t: "Actual units sold x standard contribution per unit. The selling price variance and the variable cost variances then give **actual contribution**." },
        { h: "Same variances", t: "Selling price, materials, labour and variable overhead variances are **the same** under both methods." },
        { h: "Fixed overhead", t: "Deduct **budgeted fixed overhead**, then the **fixed overhead expenditure variance** to reach actual fixed overhead. There is **no volume variance**: fixed overhead is not absorbed into units." },
        { h: "Profit under the two methods", t: "With no change in inventory, actual profit is the same under both. If inventory rises, absorption profit is higher by the units added x fixed overhead absorption rate." }
      ],
      visual: {
        kind: "compare", title: "The two operating statements",
        cols: ["Standard absorption", "Standard marginal"],
        rows: [
          { h: "Sales volume variance at", cells: ["Standard profit per unit", "Standard contribution per unit"] },
          { h: "Subtotal after sales", cells: ["Standard profit on actual sales", "Standard contribution on actual sales"] },
          { h: "Price and variable cost variances", cells: ["Shown", "Shown, same values"] },
          { h: "Fixed overhead expenditure", cells: ["Shown", "Shown, same value"] },
          { h: "Fixed overhead volume", cells: ["Shown", "Does not arise"] }
        ]
      },
      terms: [
        { t: "Standard contribution per unit", d: "Standard selling price less standard variable cost per unit." },
        { t: "Sales volume contribution variance", d: "The difference between actual and budgeted units sold, valued at standard contribution per unit." },
        { t: "Actual contribution", d: "Actual sales revenue less actual variable costs, reached in the statement before fixed overhead is deducted." },
        { t: "Fixed overhead expenditure variance", d: "Budgeted fixed overhead less actual fixed overhead; the only fixed overhead variance under marginal costing." }
      ],
      example: {
        scenario: "Thornby Lamps (as in E3(a)): standard price $50, standard variable cost $32, budgeted fixed overhead $50,000, budget 5,000 lamps. It made and sold 4,800 at $52; variable cost variances net $4,760 (A); actual fixed overhead $51,000.",
        steps: [
          "Standard contribution = $50 - $32 = $18; budgeted profit = 5,000 x $18 - $50,000 = $40,000.",
          "Sales volume contribution variance = (4,800 - 5,000) x $18 = $3,600 (A).",
          "Standard contribution on actual sales = 4,800 x $18 = $86,400.",
          "Actual contribution = $86,400 + $9,600 (F) price - $4,760 (A) = $91,240.",
          "Fixed overhead = budget $50,000 + expenditure variance $1,000 (A) = $51,000.",
          "Actual profit = $91,240 - $51,000 = $40,240."
        ],
        answer: "Actual profit is $40,240, as under absorption costing, because nothing was added to inventory; only the sales volume and fixed overhead lines differ."
      },
      traps: [
        { wrong: "Marginal costing has a fixed overhead volume variance.", right: "Fixed overhead is not absorbed, so only the expenditure variance arises." },
        { wrong: "Sales volume variance at standard profit.", right: "Under marginal costing it is valued at standard contribution per unit." },
        { wrong: "Variable cost variances change with the method.", right: "Price, usage, rate and efficiency variances are the same under both." },
        { wrong: "The two methods always give different profits.", right: "They give the same profit when inventory does not change." }
      ],
      check: {
        q: "Which subtotal does a standard marginal costing operating statement show before fixed overhead is deducted?",
        options: ["Gross profit", "Actual contribution", "Standard profit on actual sales"],
        answer: 1,
        why: "Under marginal costing the statement reaches actual contribution, then deducts fixed overhead to give actual profit."
      }
    }
  },
  questions: [
    {
      id: "e3a-01", o: "e3a", type: "num", marks: 2, diff: 1,
      stem: "Fenwick Ltd uses standard absorption costing. Its budgeted profit for May was $64,000 and its variances for May are shown below. What was its actual profit for May? Give your answer to the nearest $.",
      table: { caption: "Fenwick Ltd: variances for May", head: ["Variance", "$"], rows: [["Sales volume profit", "4,200 (A)"], ["Selling price", "6,500 (F)"], ["Materials (total)", "2,300 (A)"], ["Labour (total)", "1,800 (F)"], ["Variable overhead (total)", "700 (A)"], ["Fixed overhead expenditure", "1,500 (A)"], ["Fixed overhead volume", "2,100 (A)"]] },
      answer: { value: 61500, dp: 0, unit: "$" },
      steps: [
        "Favourable: $6,500 + $1,800 = $8,300.",
        "Adverse: $4,200 + $2,300 + $700 + $1,500 + $2,100 = $10,800.",
        "Actual profit = $64,000 + $8,300 - $10,800 = $61,500."
      ],
      why: "An operating statement starts from budgeted profit, adds favourable variances and deducts adverse ones; what is left is actual profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-02", o: "e3a", type: "mc", marks: 2, diff: 1,
      stem: "In an operating statement prepared under standard absorption costing, at what value per unit is the sales volume variance calculated?",
      options: ["Standard contribution per unit", "Standard selling price per unit", "Standard profit per unit", "Actual profit per unit"],
      answer: 2,
      wrong: { 0: "Standard contribution is used under marginal costing, where fixed overhead is not absorbed.", 1: "Valuing at selling price would count the costs of the extra units as if they were free.", 3: "Variances isolate volume by valuing it at standard; actual profit would mix in price and cost effects." },
      why: "Under absorption costing each unit carries absorbed fixed overhead, so a change in units sold changes profit by the standard profit per unit.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-03", o: "e3a", type: "match", marks: 2, diff: 1,
      stem: "Does each of the following variances appear in an operating statement prepared under standard absorption costing?",
      rows: ["Fixed overhead volume variance", "Sales volume contribution variance", "Fixed overhead expenditure variance", "Variable overhead efficiency variance"],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 0],
      why: "Absorption costing shows both fixed overhead variances, expenditure and volume, and all variable cost variances. Its sales volume variance is valued at standard profit, so the contribution version belongs to marginal costing.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-04", o: "e3a", type: "num", marks: 2, diff: 1,
      stem: "Garvock Ltd budgeted to sell 6,000 units of its only product at a standard price of $35. Its standard full production cost is $28 a unit. It actually sold 6,500 units at $34 each. What is the sales volume profit variance? Give its size only, to the nearest $.",
      answer: { value: 3500, dp: 0, unit: "$" },
      steps: [
        "Standard profit per unit = $35 - $28 = $7.",
        "Difference in units sold = 6,500 - 6,000 = 500.",
        "Sales volume profit variance = 500 x $7 = $3,500 (favourable)."
      ],
      why: "The sales volume profit variance values the difference between actual and budgeted units sold at standard profit per unit; the actual price belongs to the selling price variance.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-05", o: "e3a", type: "mc", marks: 2, diff: 2,
      stem: "Harlow Ltd uses standard absorption costing. It budgeted a profit of $48,000 from selling 4,000 units at a standard profit of $12 a unit. It sold 3,700 units and its selling price variance was $5,550 (F). What is the standard profit on actual sales in its operating statement?",
      options: ["$49,950", "$44,400", "$48,000", "$51,600"],
      answer: 1,
      wrong: { 0: "This adds the selling price variance, which comes after the standard profit on actual sales.", 2: "This is the budgeted profit, before the sales volume variance.", 3: "This adds the $3,600 sales volume variance, which is adverse as fewer units were sold." },
      why: "Standard profit on actual sales = actual units sold x standard profit = 3,700 x $12 = $44,400, which is budgeted profit $48,000 less the $3,600 (A) sales volume variance.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-06", o: "e3a", type: "mc", marks: 2, diff: 1,
      stem: "In an operating statement under standard absorption costing, the sales volume profit variance is added to or deducted from ________ to give the standard profit on actual sales. Which words correctly complete this sentence?",
      options: ["the actual profit", "the actual contribution", "the budgeted fixed overhead", "the budgeted profit"],
      answer: 3,
      wrong: { 0: "Actual profit is where the statement ends, not where the volume variance is applied.", 1: "Actual contribution is a subtotal in a marginal costing statement.", 2: "Budgeted fixed overhead is deducted in a marginal costing statement, after actual contribution." },
      why: "The statement opens with budgeted profit; adjusting it for the sales volume variance restates it at actual volume, the standard profit on actual sales.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-07", o: "e3a", type: "mc", marks: 2, diff: 1,
      stem: "Inchcape Ltd's budgeted profit for the quarter was $90,000. Its operating statement shows favourable variances totalling $12,400 and adverse variances totalling $17,900. What was its actual profit?",
      options: ["$95,500", "$120,300", "$84,500", "$59,700"],
      answer: 2,
      wrong: { 0: "This adds the adverse variances and deducts the favourable ones, the wrong way round.", 1: "This adds every variance, but adverse variances lower profit.", 3: "This deducts every variance, but favourable variances raise profit." },
      why: "Actual profit = budgeted profit + favourable - adverse = $90,000 + $12,400 - $17,900 = $84,500.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-08", o: "e3a", type: "num", marks: 2, diff: 2,
      stem: "Jedburgh Ltd uses standard absorption costing. Its actual profit for the year was $71,300. Its variances were: sales volume profit $2,800 (F), selling price $3,600 (A) and all cost variances together $4,100 (A). What was its budgeted profit? Give your answer to the nearest $.",
      answer: { value: 76200, dp: 0, unit: "$" },
      steps: [
        "Net variance = $2,800 - $3,600 - $4,100 = $4,900 adverse.",
        "Actual profit = budgeted profit - $4,900.",
        "Budgeted profit = $71,300 + $4,900 = $76,200."
      ],
      why: "Actual profit equals budgeted profit plus the net variance. Here the variances are $4,900 adverse net, so budget was $4,900 above actual.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-09", o: "e3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about an operating statement under standard absorption costing are correct?",
      options: [
        "The sales volume variance is valued at standard contribution per unit",
        "The fixed overhead volume variance is shown among the cost variances",
        "The selling price variance is based on budgeted units sold",
        "Actual profit is budgeted profit plus favourable less adverse variances",
        "The fixed overhead expenditure variance is left out as fixed costs do not vary"
      ],
      answer: [1, 3],
      wrong: { 0: "Under absorption costing it is valued at standard profit per unit.", 2: "The price variance uses actual units sold.", 4: "Spending more or less than the fixed overhead budget gives an expenditure variance, which is shown." },
      why: "The fixed overhead volume variance arises from absorbing overhead into units and sits with the cost variances. The statement adds favourable and deducts adverse variances to move from budgeted to actual profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-10", o: "e3a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about standard absorption costing. 1. If actual output is higher than budgeted output, the fixed overhead volume variance is favourable. 2. The standard profit on actual sales equals actual units produced multiplied by the standard profit per unit. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: it uses units sold, not units produced; statement 1 is right.", 2: "Statement 2 is wrong because profit is earned on units sold.", 3: "Statement 1 is right: more output absorbs more overhead than budgeted." },
      why: "Extra output absorbs more fixed overhead than budgeted, a favourable volume variance. Standard profit on actual sales uses units sold, since profit is earned on sales.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-11", o: "e3a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following would NOT appear in an operating statement prepared under standard absorption costing?",
      options: ["Fixed overhead capacity variance", "Sales volume contribution variance", "Labour idle time variance", "Material usage variance"],
      answer: 1,
      wrong: { 0: "Capacity is part of the fixed overhead volume variance, shown under absorption costing.", 2: "Idle time is a labour variance and appears under either method.", 3: "Material usage is a cost variance and appears under either method." },
      why: "Absorption costing values the sales volume variance at standard profit per unit; the contribution version belongs to a marginal costing statement.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-12", o: "e3a", type: "num", marks: 2, diff: 2,
      stem: "Kelso Ltd uses standard absorption costing. Its standard cost card is shown below. It budgeted to sell 3,000 units and sold 2,600. What is the sales volume profit variance? Give its size only, to the nearest $.",
      table: { caption: "Kelso Ltd: standard cost card per unit", head: ["Item", "$"], rows: [["Selling price", 40], ["Direct materials", 9], ["Direct labour", 12], ["Variable overhead", 4], ["Fixed overhead", 6]] },
      answer: { value: 3600, dp: 0, unit: "$" },
      steps: [
        "Standard full cost = $9 + $12 + $4 + $6 = $31.",
        "Standard profit per unit = $40 - $31 = $9.",
        "Sales volume profit variance = (3,000 - 2,600) x $9 = $3,600 (adverse)."
      ],
      why: "Under absorption costing the unit difference is valued at standard profit, which deducts fixed as well as variable overhead from the price.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-13", o: "e3a", type: "match", marks: 2, diff: 2,
      stem: "Lomond Ltd uses standard absorption costing. For each event, is the variance it causes favourable or adverse?",
      rows: ["It sold 5,200 units against a budget of 5,000", "It made 4,700 units against a budgeted output of 5,000", "It spent $82,000 on fixed overhead against a budget of $80,000", "It sold at $19 a unit against a standard price of $20"],
      cols: ["Favourable", "Adverse"],
      answer: [0, 1, 1, 1],
      why: "Selling more than budget is a favourable volume variance. Making less than budget under-absorbs fixed overhead: adverse volume. Overspending the fixed overhead budget is adverse expenditure, and a lower price is an adverse price variance.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-14", o: "e3a", type: "mc", marks: 2, diff: 2,
      stem: "Morven Ltd budgeted fixed overhead of $120,000 and output of 12,000 units, absorbing overhead per unit. It made 12,800 units and spent $123,000 on fixed overhead. How should the fixed overhead variances appear in its operating statement?",
      options: ["Expenditure $3,000 (F), volume $8,000 (A)", "Expenditure $3,000 (A), volume $8,000 (A)", "Over-absorbed $5,000 (F), with no split", "Expenditure $3,000 (A), volume $8,000 (F)"],
      answer: 3,
      wrong: { 0: "Both directions are reversed: it overspent, and it made more than budget.", 1: "Making more than budget absorbs extra overhead, so volume is favourable.", 2: "$5,000 over-absorbed is the total, but the statement shows its parts." },
      why: "Rate = $120,000 ÷ 12,000 = $10. Expenditure: $120,000 - $123,000 = $3,000 (A). Volume: (12,800 - 12,000) x $10 = $8,000 (F). Together $5,000 (F), the over-absorption.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3a-15", o: "e3a", type: "num", marks: 2, diff: 3,
      stem: "Nairn Ltd uses standard absorption costing. Its budgeted profit for the period was $55,000 and its variances are shown below. What was its actual profit? Give your answer to the nearest $.",
      table: { caption: "Nairn Ltd: variances for the period", head: ["Variance", "$"], rows: [["Sales volume profit", "3,000 (F)"], ["Selling price", "4,400 (A)"], ["Material price", "1,200 (F)"], ["Material usage", "900 (A)"], ["Labour rate", "600 (A)"], ["Labour idle time", "400 (A)"], ["Labour efficiency", "1,100 (F)"], ["Variable overhead expenditure", "300 (A)"], ["Variable overhead efficiency", "500 (F)"], ["Fixed overhead expenditure", "2,000 (F)"], ["Fixed overhead capacity", "1,500 (A)"], ["Fixed overhead efficiency", "700 (F)"]] },
      answer: { value: 55400, dp: 0, unit: "$" },
      steps: [
        "Favourable: $3,000 + $1,200 + $1,100 + $500 + $2,000 + $700 = $8,500.",
        "Adverse: $4,400 + $900 + $600 + $400 + $300 + $1,500 = $8,100.",
        "Actual profit = $55,000 + $8,500 - $8,100 = $55,400."
      ],
      why: "Capacity and efficiency together make up the fixed overhead volume variance, so both are listed. Favourable variances are added to budgeted profit and adverse ones deducted.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-01", o: "e3b", type: "num", marks: 2, diff: 1,
      stem: "Oban Ltd uses standard marginal costing. Its product has a standard price of $30 and a standard variable cost of $18. It budgeted to sell 7,000 units and sold 7,400. What is the sales volume contribution variance? Give its size only, to the nearest $.",
      answer: { value: 4800, dp: 0, unit: "$" },
      steps: [
        "Standard contribution per unit = $30 - $18 = $12.",
        "Difference in units sold = 7,400 - 7,000 = 400.",
        "Sales volume contribution variance = 400 x $12 = $4,800 (favourable)."
      ],
      why: "Under marginal costing the difference in units sold is valued at standard contribution per unit, as fixed costs do not change with volume.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-02", o: "e3b", type: "mc", marks: 2, diff: 1,
      stem: "In an operating statement prepared under standard marginal costing, at what value per unit is the sales volume variance calculated?",
      options: ["Standard profit per unit", "Standard variable cost per unit", "Actual contribution per unit", "Standard contribution per unit"],
      answer: 3,
      wrong: { 0: "Standard profit per unit includes absorbed fixed overhead and is used under absorption costing.", 1: "Variable cost alone ignores the revenue the extra units bring in.", 2: "Actual contribution would mix price and cost effects into the volume variance." },
      why: "Marginal costing does not absorb fixed overhead, so each unit more or less changes profit by its standard contribution.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-03", o: "e3b", type: "match", marks: 2, diff: 1,
      stem: "Does each of the following variances appear in an operating statement prepared under standard marginal costing?",
      rows: ["Fixed overhead expenditure variance", "Fixed overhead volume variance", "Sales volume contribution variance", "Fixed overhead efficiency variance"],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "Marginal costing charges fixed overhead in full as a period cost, so only the expenditure variance arises. Volume, and its parts capacity and efficiency, come from absorbing overhead into units.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-04", o: "e3b", type: "num", marks: 2, diff: 1,
      stem: "Portree Ltd uses standard marginal costing. Its budgeted profit was $38,000 and its variances are shown below. What was its actual profit? Give your answer to the nearest $.",
      table: { caption: "Portree Ltd: variances", head: ["Variance", "$"], rows: [["Sales volume contribution", "5,400 (A)"], ["Selling price", "2,700 (F)"], ["Materials (total)", "1,100 (F)"], ["Labour (total)", "2,600 (A)"], ["Variable overhead (total)", "400 (A)"], ["Fixed overhead expenditure", "1,800 (A)"]] },
      answer: { value: 31600, dp: 0, unit: "$" },
      steps: [
        "Favourable: $2,700 + $1,100 = $3,800.",
        "Adverse: $5,400 + $2,600 + $400 + $1,800 = $10,200.",
        "Actual profit = $38,000 + $3,800 - $10,200 = $31,600."
      ],
      why: "As under absorption costing, the statement adds favourable and deducts adverse variances from budgeted profit; the marginal version simply has no fixed overhead volume variance.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-05", o: "e3b", type: "mc", marks: 2, diff: 2,
      stem: "Rhu Ltd's product has a standard contribution of $14 and absorbs fixed overhead at a standard $5 a unit. It sold 600 units fewer than budgeted. What is the sales volume contribution variance?",
      options: ["$8,400 (A)", "$5,400 (A)", "$3,000 (A)", "$8,400 (F)"],
      answer: 0,
      wrong: { 1: "This is the absorption costing profit variance, at standard profit of $14 - $5 = $9.", 2: "This values the shortfall at the fixed overhead rate only.", 3: "Selling fewer units than budget is adverse." },
      why: "600 units x standard contribution $14 = $8,400, adverse because sales were below budget. It exceeds the profit variance by 600 x $5 of fixed overhead.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-06", o: "e3b", type: "mc", marks: 2, diff: 1,
      stem: "Under standard marginal costing, the only fixed overhead variance in the operating statement is the fixed overhead ________ variance. Which word correctly completes this sentence?",
      options: ["volume", "expenditure", "capacity", "efficiency"],
      answer: 1,
      wrong: { 0: "The volume variance comes from absorbing overhead into units, which marginal costing does not do.", 2: "Capacity is part of the volume variance, so it does not arise either.", 3: "The fixed overhead efficiency variance is part of the volume variance, so it does not arise." },
      why: "Marginal costing charges actual fixed overhead to the period, so the only difference from budget is spending: the expenditure variance.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-07", o: "e3b", type: "mc", marks: 2, diff: 2,
      stem: "Skye Ltd uses standard marginal costing. Its standard contribution on actual sales was $84,000. Its selling price variance was $3,200 (A), its variable cost variances totalled $1,900 (F) and its fixed overhead expenditure variance was $700 (A). What was its actual contribution?",
      options: ["$82,000", "$85,300", "$78,900", "$82,700"],
      answer: 3,
      wrong: { 0: "This also deducts the fixed overhead variance, which comes after actual contribution.", 1: "This reverses both directions: adds the adverse price variance and deducts the favourable cost variances.", 2: "This treats the favourable variable cost variances as adverse." },
      why: "Actual contribution = $84,000 - $3,200 + $1,900 = $82,700. Fixed overhead, and its expenditure variance, are dealt with only after actual contribution.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-08", o: "e3b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about standard marginal costing operating statements are correct?",
      options: [
        "The sales volume variance is smaller than under absorption costing for the same change in units",
        "A fixed overhead volume variance arises when output differs from budget",
        "Actual contribution less actual fixed overhead gives actual profit",
        "The material and labour variances differ from those under absorption costing",
        "With no change in inventory, actual profit equals that under absorption costing"
      ],
      answer: [2, 4],
      wrong: { 0: "Contribution per unit exceeds profit per unit, so the contribution variance is larger.", 1: "No fixed overhead is absorbed, so no volume variance arises.", 3: "Variable cost variances are calculated the same way under both methods." },
      why: "The statement reaches actual contribution and then deducts actual fixed overhead. The methods differ only in the fixed overhead held in inventory, so with no inventory change they give the same profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-09", o: "e3b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements comparing standard marginal and standard absorption costing operating statements. 1. The sales volume variance has the same value under both methods. 2. The material, labour and variable overhead variances are the same under both methods. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: contribution and profit per unit differ by the fixed overhead rate.", 2: "Statement 1 is wrong, as the volume variance is valued differently.", 3: "Statement 2 is right: variable cost standards are the same under both." },
      why: "The sales volume variance uses standard contribution under marginal costing and standard profit under absorption. Variable cost variances use the same standards and actuals, so they match.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-10", o: "e3b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a feature of an operating statement prepared under standard marginal costing?",
      options: ["It can start from budgeted profit", "It shows actual contribution as a subtotal", "It includes a fixed overhead expenditure variance", "It values sales volume at standard profit per unit"],
      answer: 3,
      wrong: { 0: "A marginal statement may start from budgeted profit or budgeted contribution.", 1: "Actual contribution is reached before fixed overhead is deducted.", 2: "The expenditure variance is the one fixed overhead variance it shows." },
      why: "Valuing sales volume at standard profit belongs to absorption costing; marginal costing uses standard contribution per unit.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-11", o: "e3b", type: "num", marks: 2, diff: 2,
      stem: "Tain Ltd uses standard marginal costing. Its budgeted contribution was $150,000 and budgeted fixed overhead $95,000. Variances: sales volume contribution $6,000 (F), selling price $4,500 (A), variable cost variances $2,800 (A) net and fixed overhead expenditure $3,000 (F). What was its actual profit? Give your answer to the nearest $.",
      answer: { value: 56700, dp: 0, unit: "$" },
      steps: [
        "Budgeted profit = $150,000 - $95,000 = $55,000.",
        "Net variance = $6,000 - $4,500 - $2,800 + $3,000 = $1,700 favourable.",
        "Actual profit = $55,000 + $1,700 = $56,700."
      ],
      why: "Budgeted profit is budgeted contribution less budgeted fixed overhead; adding the net favourable variance gives actual profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-12", o: "e3b", type: "mc", marks: 2, diff: 3,
      stem: "Ullapool Ltd uses standard costing and absorbs fixed overhead at $6 a unit. In June it made 5,200 units and sold 5,000, with no opening inventory. Its actual profit under standard marginal costing was $30,000. What would its actual profit have been under standard absorption costing?",
      options: ["$28,800", "$31,200", "$30,000", "$61,200"],
      answer: 1,
      wrong: { 0: "Inventory rose, so absorption costing carries overhead forward and shows the higher profit.", 2: "Profits match only when inventory does not change; here it rose by 200 units.", 3: "This adds the overhead absorbed by all 5,200 units, not just the 200 added to inventory." },
      why: "Absorption costing carries 200 x $6 = $1,200 of fixed overhead forward in closing inventory, so its profit is $30,000 + $1,200 = $31,200.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-13", o: "e3b", type: "match", marks: 2, diff: 2,
      stem: "In which operating statement does each item appear?",
      rows: ["Fixed overhead volume variance", "Sales volume contribution variance", "Material price variance", "Fixed overhead expenditure variance"],
      cols: ["Absorption costing only", "Marginal costing only", "Both"],
      answer: [0, 1, 2, 2],
      why: "Only absorption costing absorbs fixed overhead, giving a volume variance; only marginal costing values sales volume at contribution. Variable cost and fixed overhead expenditure variances appear in both.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-14", o: "e3b", type: "num", marks: 2, diff: 2,
      stem: "Wick Ltd uses standard marginal costing. It budgeted a profit of $42,000 after fixed overhead of $30,000, from sales of 4,000 units. It sold 4,300 units. What is the standard contribution on actual sales? Give your answer to the nearest $.",
      answer: { value: 77400, dp: 0, unit: "$" },
      steps: [
        "Budgeted contribution = $42,000 + $30,000 = $72,000.",
        "Standard contribution per unit = $72,000 ÷ 4,000 = $18.",
        "Standard contribution on actual sales = 4,300 x $18 = $77,400."
      ],
      why: "Adding fixed overhead back to budgeted profit gives budgeted contribution, and so the standard contribution per unit, which is applied to actual units sold.",
      rev: ['solve', 'fact']
    },
    {
      id: "e3b-15", o: "e3b", type: "mc", marks: 2, diff: 2,
      stem: "Zennor Ltd budgets to make and sell 10,000 units, with a standard contribution of $15 a unit and fixed overhead absorbed at $4 a unit. Its budgeted profit under standard absorption costing is $110,000. What is its budgeted profit under standard marginal costing?",
      options: ["$150,000", "$70,000", "$110,000", "$40,000"],
      answer: 2,
      wrong: { 0: "This is budgeted contribution, before fixed overhead of $40,000.", 1: "This deducts the $40,000 fixed overhead a second time.", 3: "This is the budgeted fixed overhead, not profit." },
      why: "With budgeted output equal to sales no overhead goes into inventory, so both methods give the same budget: 10,000 x $15 - $40,000 = $110,000.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-e3-01", area: "e", o: ["e3a"],
      scenario: "Harwell Appliances makes one model of kettle and uses standard absorption costing. Its standard cost card and budget for March are shown below. Fixed overhead is absorbed per unit on budgeted output. In March Harwell made and sold 9,500 kettles at $61 each, and spent $92,500 on fixed overhead. The finance manager, Priya, has already worked out the material, labour and variable overhead variances and now needs the operating statement.",
      table: { caption: "Harwell Appliances: standard per kettle and budget for March", head: ["Item", "Figure"], rows: [["Selling price", "$60"], ["Direct materials (3 kg x $4)", "$12"], ["Direct labour (1.5 hours x $10)", "$15"], ["Variable overhead (1.5 hours x $4)", "$6"], ["Fixed overhead", "$9"], ["Budgeted fixed overhead", "$90,000"], ["Budgeted production and sales", "10,000 kettles"]] },
      items: [
        {
          id: "mtq-e3-01-1", type: "num", marks: 2, diff: 1,
          stem: "What is the sales volume profit variance for March? Give its size only, to the nearest $.",
          answer: { value: 9000, dp: 0, unit: "$" },
          steps: [
            "Standard profit per kettle = $60 - ($12 + $15 + $6 + $9) = $18.",
            "Sales volume profit variance = (9,500 - 10,000) x $18 = $9,000 (adverse)."
          ],
          why: "Under absorption costing the shortfall of 500 kettles is valued at the standard profit of $18 each.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e3-01-2", type: "mc", marks: 2, diff: 1,
          stem: "What is the selling price variance for March?",
          options: ["$9,500 (A)", "$10,000 (F)", "$9,500 (F)", "$500 (F)"],
          answer: 2,
          wrong: { 0: "A price above standard is favourable.", 1: "This uses budgeted sales of 10,000 instead of actual sales.", 3: "This nets the price variance against the sales volume variance." },
          why: "($61 - $60) x 9,500 actual kettles sold = $9,500, favourable because the price was above standard.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e3-01-3", type: "mc", marks: 2, diff: 2,
          stem: "What is the fixed overhead volume variance for March?",
          options: ["$4,500 (A)", "$4,500 (F)", "$3,000 (A)", "$7,000 (A)"],
          answer: 0,
          wrong: { 1: "Output was below budget, so too little overhead was absorbed: adverse.", 2: "This values 500 kettles at $6, the overhead rate per hour, not per kettle.", 3: "This is the total fixed overhead variance, with expenditure included." },
          why: "(9,500 - 10,000) x $9 a kettle = $4,500, adverse because output fell short of budget and overhead was under-absorbed.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e3-01-4", type: "match", marks: 2, diff: 2,
          stem: "In Harwell's operating statement for March, is each variance added to or deducted from budgeted profit?",
          rows: ["Selling price variance", "Sales volume profit variance", "Material price variance (actual cost $3.90 a kg)", "Fixed overhead expenditure variance"],
          cols: ["Added", "Deducted"],
          answer: [0, 1, 0, 1],
          why: "The price above standard and material bought below $4 a kg are favourable, so added. Lower sales than budget and overspending on fixed overhead ($92,500 against $90,000) are adverse, so deducted.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e3-01-5", type: "num", marks: 2, diff: 3,
          stem: "Priya's cost variances are shown below. Using them and your own sales and fixed overhead variances, what was Harwell's actual profit for March? Give your answer to the nearest $.",
          table: { caption: "Harwell Appliances: cost variances for March", head: ["Variance", "$"], rows: [["Material price", "2,900 (F)"], ["Material usage", "2,000 (A)"], ["Labour rate", "4,380 (A)"], ["Labour efficiency", "3,500 (A)"], ["Variable overhead expenditure", "1,460 (F)"], ["Variable overhead efficiency", "1,400 (A)"]] },
          answer: { value: 166580, dp: 0, unit: "$" },
          steps: [
            "Budgeted profit = 10,000 x $18 = $180,000.",
            "Sales: volume $9,000 (A), price $9,500 (F).",
            "Fixed overhead: expenditure $90,000 - $92,500 = $2,500 (A); volume $4,500 (A).",
            "Favourable: $9,500 + $2,900 + $1,460 = $13,860; adverse: $9,000 + $2,000 + $4,380 + $3,500 + $1,400 + $2,500 + $4,500 = $27,280.",
            "Actual profit = $180,000 + $13,860 - $27,280 = $166,580."
          ],
          why: "The operating statement runs from budgeted profit through the sales variances and every cost variance, the two fixed overhead variances included, to actual profit.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-e3-02", area: "e", o: ["e3b"],
      scenario: "Pellow Garden Products makes a stone planter and uses standard marginal costing. Its standard data and budget for the quarter are shown below. In the quarter it made and sold 8,400 planters at $44 each, and spent $58,500 on fixed overhead. Tomas, the management accountant, is preparing the operating statement for the board.",
      table: { caption: "Pellow Garden Products: standard per planter and budget for the quarter", head: ["Item", "Figure"], rows: [["Selling price", "$45"], ["Direct materials (2 kg x $5)", "$10"], ["Direct labour (0.5 hours x $12)", "$6"], ["Variable overhead (0.5 hours x $8)", "$4"], ["Budgeted fixed overhead", "$60,000"], ["Budgeted production and sales", "8,000 planters"]] },
      items: [
        {
          id: "mtq-e3-02-1", type: "num", marks: 2, diff: 1,
          stem: "What is the sales volume contribution variance for the quarter? Give its size only, to the nearest $.",
          answer: { value: 10000, dp: 0, unit: "$" },
          steps: [
            "Standard contribution per planter = $45 - ($10 + $6 + $4) = $25.",
            "Sales volume contribution variance = (8,400 - 8,000) x $25 = $10,000 (favourable)."
          ],
          why: "Under marginal costing the 400 extra planters are valued at the standard contribution of $25 each.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e3-02-2", type: "mc", marks: 2, diff: 1,
          stem: "What is the selling price variance for the quarter?",
          options: ["$8,400 (F)", "$8,000 (A)", "$1,600 (F)", "$8,400 (A)"],
          answer: 3,
          wrong: { 0: "A price below standard is adverse.", 1: "This uses budgeted sales of 8,000 instead of actual sales.", 2: "This nets the price variance against the sales volume variance." },
          why: "($44 - $45) x 8,400 actual planters sold = $8,400, adverse because the price was below standard.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e3-02-3", type: "num", marks: 2, diff: 2,
          stem: "Tomas's variable cost variances are shown below. What was Pellow's actual contribution for the quarter? Give your answer to the nearest $.",
          table: { caption: "Pellow Garden Products: variable cost variances", head: ["Variance", "$"], rows: [["Material price", "1,720 (F)"], ["Material usage", "2,000 (A)"], ["Labour rate", "0"], ["Labour efficiency", "1,200 (A)"], ["Variable overhead expenditure", "1,290 (A)"], ["Variable overhead efficiency", "800 (A)"]] },
          answer: { value: 198030, dp: 0, unit: "$" },
          steps: [
            "Standard contribution on actual sales = 8,400 x $25 = $210,000.",
            "Selling price variance $8,400 (A).",
            "Variable cost variances net = $1,720 - $2,000 - $1,200 - $1,290 - $800 = $3,570 (A).",
            "Actual contribution = $210,000 - $8,400 - $3,570 = $198,030."
          ],
          why: "Actual contribution is the standard contribution on actual sales adjusted for the selling price and variable cost variances; fixed overhead comes after it.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e3-02-4", type: "mc", marks: 2, diff: 2,
          stem: "How should fixed overhead appear in Pellow's operating statement after actual contribution?",
          options: [
            "Budgeted $60,000 less an expenditure variance of $1,500 (F)",
            "Budgeted $60,000 less a volume variance of $3,000 (F)",
            "Budgeted $60,000 plus an expenditure variance of $1,500 (A)",
            "Absorbed $63,000 less an over-absorption of $4,500 (F)"
          ],
          answer: 0,
          wrong: { 1: "Marginal costing absorbs no overhead into units, so no volume variance arises.", 2: "Spending $58,500 against a $60,000 budget is favourable, not adverse.", 3: "Absorbed overhead and over-absorption belong to absorption costing." },
          why: "Budgeted fixed overhead is deducted and the $1,500 favourable expenditure variance ($60,000 - $58,500) brings it to the actual $58,500. Actual profit is then $198,030 - $58,500 = $139,530.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e3-02-5", type: "mc", marks: 2, diff: 3,
          stem: "The board asks what the sales volume variance would have been if Pellow had used standard absorption costing, absorbing fixed overhead per planter on budgeted output. What would it have been?",
          options: ["$10,000 (F)", "$3,000 (F)", "$7,000 (F)", "$13,000 (F)"],
          answer: 2,
          wrong: { 0: "This is the marginal costing variance, at standard contribution.", 1: "This values the 400 planters at the fixed overhead rate alone, which is the volume variance for overhead.", 3: "This adds the fixed overhead rate to contribution instead of deducting it." },
          why: "Rate = $60,000 ÷ 8,000 = $7.50, so standard profit = $25 - $7.50 = $17.50; 400 x $17.50 = $7,000 (F).",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
