// ACCA MA part E2: Variance calculations and analysis. Original content (see acca/tools/FORMAT.md).
(window.ACCA_MA_DATA = window.ACCA_MA_DATA || {}).e2 = {
  lessons: {
    e2a: {
      cap: "Sales variances",
      tldr: "The sales price variance prices actual units sold; the volume variance values the change in units at standard profit or contribution.",
      icon: "coins",
      points: [
        { h: "Sales price variance", t: "(Actual price - standard price) x **actual units sold**. Quicker: actual revenue less actual units sold at standard price. A higher price than standard is **favourable**." },
        { h: "Sales volume variance", t: "(Actual units sold - **budgeted** units sold) x a standard margin per unit. Selling more units than budgeted is **favourable**." },
        { h: "Absorption costing", t: "The volume variance is valued at **standard profit per unit**: standard selling price less standard full production cost, fixed overhead included." },
        { h: "Marginal costing", t: "The volume variance is valued at **standard contribution per unit**: standard selling price less standard variable cost. Fixed costs do not change with volume." },
        { h: "Never at selling price", t: "The volume variance shows the effect on **profit** of the change in units, so it is never valued at the standard selling price, which would show only the effect on revenue." },
        { h: "Keep the two apart", t: "The price variance uses actual units and the price difference; the volume variance uses the unit difference and **standard** figures. Each change is counted once." }
      ],
      visual: {
        kind: "compare", title: "The two sales variances",
        cols: ["Sales price variance", "Sales volume variance"],
        rows: [
          { h: "Difference in", cells: ["Price per unit", "Units sold against budget"] },
          { h: "Multiplied by", cells: ["Actual units sold", "Standard profit or standard contribution"] },
          { h: "Favourable when", cells: ["Actual price above standard", "More units sold than budgeted"] },
          { h: "Costing method matters", cells: ["No", "Yes: profit or contribution"] }
        ]
      },
      terms: [
        { t: "Sales price variance", d: "The difference between actual revenue and the revenue the actual units would have earned at the standard price." },
        { t: "Sales volume variance", d: "The effect on profit of selling more or fewer units than budgeted, valued at a standard margin per unit." },
        { t: "Standard profit per unit", d: "Standard selling price less standard full production cost per unit, used under absorption costing." },
        { t: "Standard contribution per unit", d: "Standard selling price less standard variable cost per unit, used under marginal costing." }
      ],
      example: {
        scenario: "Hartwell Ltd budgets to sell 5,000 units at a standard price of $40. Standard variable cost is $22 a unit and standard fixed overhead $6 a unit. It actually sold 5,400 units for $205,200.",
        steps: [
          "Actual units at standard price = 5,400 x $40 = $216,000.",
          "Sales price variance = $205,200 - $216,000 = $10,800 adverse (the actual price was $38).",
          "Units difference = 5,400 - 5,000 = 400 more than budget.",
          "Absorption costing: standard profit = $40 - $22 - $6 = $12; volume variance = 400 x $12 = $4,800 favourable.",
          "Marginal costing: standard contribution = $40 - $22 = $18; volume variance = 400 x $18 = $7,200 favourable."
        ],
        answer: "Sales price variance $10,800 (A); sales volume variance $4,800 (F) under absorption costing, or $7,200 (F) under marginal costing."
      },
      traps: [
        { wrong: "The price variance uses budgeted units.", right: "It uses actual units sold: those were the units sold at the actual price." },
        { wrong: "The volume variance is valued at selling price.", right: "It is valued at standard profit (absorption) or standard contribution (marginal)." },
        { wrong: "Volume is valued at actual profit per unit.", right: "Standard figures are used, so price changes stay in the price variance." },
        { wrong: "Marginal and absorption give the same volume variance.", right: "Marginal costing's is larger by the fixed overhead per unit on the unit difference." }
      ],
      check: {
        q: "A firm sold 1,000 units at $19 each against a standard price of $20. What is the sales price variance?",
        options: ["$1,000 favourable", "$1,000 adverse", "$19,000 adverse"],
        answer: 1,
        why: "(Actual price $19 - standard price $20) x 1,000 actual units = $1,000; a price below standard is adverse."
      }
    },
    e2b: {
      cap: "Materials variances",
      tldr: "The materials total variance splits into a price variance on the quantity bought and a usage variance valued at standard price.",
      icon: "factory",
      points: [
        { h: "Total variance", t: "**Standard cost of actual output** less actual cost. The standard cost is flexed: standard quantity per unit x actual output x standard price, never the budgeted output." },
        { h: "Price variance", t: "Actual quantity x standard price, less the actual cost. Paying less than standard is **favourable**. Equivalently (standard price - actual price) x actual quantity." },
        { h: "Usage variance", t: "(Standard quantity for actual output - actual quantity used) x **standard price**. Using less than standard is favourable." },
        { h: "Why standard price", t: "Valuing usage at standard price keeps any price difference out of it, so the price variance alone shows the buying result and usage alone the production result." },
        { h: "Price on purchases", t: "When inventory is held at **standard cost**, the price variance is taken on the quantity **purchased**, when the material is bought. Usage is always on the quantity **used**." },
        { h: "Check the parts", t: "When the quantity bought equals the quantity used, price variance + usage variance = total variance. Adding them is a quick check on the working." }
      ],
      visual: {
        kind: "flow", title: "From actual cost to standard cost",
        steps: [
          { h: "Actual cost", t: "Actual quantity at actual price" },
          { h: "Price variance", t: "Gap to actual quantity at standard price" },
          { h: "Actual quantity at standard price", t: "The middle figure in the working" },
          { h: "Usage variance", t: "Gap to standard quantity for actual output" },
          { h: "Standard cost of actual output", t: "Standard quantity at standard price" }
        ]
      },
      terms: [
        { t: "Materials total variance", d: "The standard material cost of the actual output less the actual material cost." },
        { t: "Materials price variance", d: "The difference between the actual cost and the actual quantity valued at standard price." },
        { t: "Materials usage variance", d: "The difference between the standard and actual quantity for the actual output, valued at standard price." },
        { t: "Standard quantity for actual output", d: "The standard quantity per unit multiplied by the units actually made." }
      ],
      example: {
        scenario: "Lindell Ltd's standard for one unit is 4 kg of material at $5 a kg. It made 1,000 units, buying and using 4,300 kg for $20,640.",
        steps: [
          "Standard cost of actual output = 1,000 x 4 kg x $5 = $20,000.",
          "Total variance = $20,000 - $20,640 = $640 adverse.",
          "Actual quantity at standard price = 4,300 x $5 = $21,500.",
          "Price variance = $21,500 - $20,640 = $860 favourable (the actual price was $4.80 a kg).",
          "Usage variance = (4,000 - 4,300) x $5 = $1,500 adverse.",
          "Check: $860 (F) - $1,500 (A) = $640 (A), the total."
        ],
        answer: "Price $860 (F), usage $1,500 (A), total $640 (A)."
      },
      traps: [
        { wrong: "Usage compares actual with budgeted quantity.", right: "It compares with the standard quantity for the actual output." },
        { wrong: "Usage is valued at the actual price.", right: "It is valued at standard price, so price effects stay out of it." },
        { wrong: "The price variance is always on quantity used.", right: "With inventory at standard cost it is taken on the quantity purchased." },
        { wrong: "A favourable total means both parts are favourable.", right: "A large favourable price variance can hide an adverse usage variance." }
      ],
      check: {
        q: "The standard is 2 kg a unit and 500 units were made. What standard quantity is the usage variance based on?",
        options: ["500 kg", "1,000 kg", "250 kg"],
        answer: 1,
        why: "The standard quantity for actual output is 2 kg x 500 units = 1,000 kg."
      }
    },
    e2c: {
      cap: "Labour variances",
      tldr: "Labour rate is on hours paid, idle time on idle hours and efficiency on hours worked, all valued at the standard rate.",
      icon: "people",
      points: [
        { h: "Total variance", t: "**Standard labour cost of actual output** less actual labour cost. It equals rate + idle time + efficiency variances." },
        { h: "Rate variance", t: "Actual **hours paid** x standard rate, less the actual cost. Paying a lower rate than standard is favourable. Idle hours are paid hours, so they are included." },
        { h: "Idle time variance", t: "**Idle hours** x standard rate. Idle time is paid for but produces nothing, so where no idle time is in the standard, this variance is always **adverse**." },
        { h: "Efficiency variance", t: "(Standard hours for actual output - actual **hours worked**) x standard rate. Hours worked are hours paid less idle hours." },
        { h: "Standard hours", t: "Standard hours per unit x **actual** output. Comparing with hours for budgeted output would mix volume into efficiency." },
        { h: "Causes in brief", t: "Rate: pay rises, overtime premiums, the grade of staff used. Idle time: breakdowns, shortages of material, lack of orders. Efficiency: skill, motivation, materials and machines." }
      ],
      visual: {
        kind: "flow", title: "Which hours each variance uses",
        steps: [
          { h: "Hours paid", t: "Rate variance: hours paid x standard rate against actual cost" },
          { h: "Less idle hours", t: "Idle time variance: idle hours x standard rate, adverse" },
          { h: "Hours worked", t: "Compared with the standard hours" },
          { h: "Standard hours for actual output", t: "Efficiency variance: the gap x standard rate" }
        ]
      },
      terms: [
        { t: "Labour rate variance", d: "Hours paid at the standard rate less the actual labour cost." },
        { t: "Idle time variance", d: "Paid hours in which no work was done, valued at the standard rate." },
        { t: "Labour efficiency variance", d: "The difference between standard hours for actual output and hours worked, valued at the standard rate." },
        { t: "Hours worked", d: "Hours paid less idle hours: the time actually spent on production." }
      ],
      example: {
        scenario: "Penrose Ltd's standard is 2 hours a unit at $15 an hour. It made 1,850 units. It paid for 3,900 hours, costing $60,450, of which 150 hours were idle because a machine broke down.",
        steps: [
          "Standard cost of actual output = 1,850 x 2 x $15 = $55,500; total variance = $55,500 - $60,450 = $4,950 adverse.",
          "Rate: 3,900 hours paid x $15 = $58,500; $58,500 - $60,450 = $1,950 adverse.",
          "Idle time: 150 x $15 = $2,250 adverse.",
          "Hours worked = 3,900 - 150 = 3,750; standard hours = 1,850 x 2 = 3,700.",
          "Efficiency: (3,700 - 3,750) x $15 = $750 adverse.",
          "Check: $1,950 + $2,250 + $750 = $4,950 adverse."
        ],
        answer: "Rate $1,950 (A), idle time $2,250 (A), efficiency $750 (A): total $4,950 (A)."
      },
      traps: [
        { wrong: "The rate variance uses hours worked.", right: "It uses hours paid, as every paid hour was paid at the actual rate." },
        { wrong: "Efficiency uses hours paid.", right: "It uses hours worked; idle hours have their own variance." },
        { wrong: "Idle time is valued at the actual rate.", right: "It is valued at the standard rate; the rate effect is in the rate variance." },
        { wrong: "Idle time can be favourable.", right: "With no idle time in the standard, idle time can only be adverse." }
      ],
      check: {
        q: "Workers were paid for 1,000 hours but were idle for 40 of them. The standard rate is $10. What is the idle time variance?",
        options: ["$400 adverse", "$400 favourable", "$9,600 adverse"],
        answer: 0,
        why: "Idle time variance = idle hours x standard rate = 40 x $10 = $400, adverse because time was paid for with nothing made."
      }
    },
    e2d: {
      cap: "Variable overhead",
      tldr: "Variable overhead splits into expenditure on hours worked and efficiency on the hours gap, both at the standard overhead rate.",
      icon: "layers",
      points: [
        { h: "Total variance", t: "**Standard variable overhead for actual output** less actual variable overhead. It equals expenditure + efficiency." },
        { h: "Expenditure variance", t: "Actual **hours worked** x standard variable overhead rate, less actual variable overhead. Spending less than the standard rate allows is favourable." },
        { h: "Efficiency variance", t: "(Standard hours for actual output - actual hours worked) x **standard variable overhead rate**. Working faster than standard is favourable." },
        { h: "No overhead in idle time", t: "Variable overhead is assumed to be incurred only while work is done, so the **hours worked** are used and idle time gives no variable overhead variance." },
        { h: "Same hours as labour", t: "When overhead is absorbed on labour hours, its efficiency variance uses the **same hours** gap as labour efficiency, valued at the overhead rate instead." },
        { h: "Other bases", t: "If overhead is absorbed on **machine hours**, use standard and actual machine hours in the same way." }
      ],
      visual: {
        kind: "compare", title: "Labour and variable overhead side by side",
        cols: ["Direct labour", "Variable overhead"],
        rows: [
          { h: "Spending part", cells: ["Rate: on hours paid", "Expenditure: on hours worked"] },
          { h: "Idle time", cells: ["Idle time variance, adverse", "No variance: not incurred"] },
          { h: "Efficiency hours", cells: ["Standard hours less hours worked", "The same hours difference"] },
          { h: "Valued at", cells: ["Standard labour rate", "Standard variable overhead rate"] }
        ]
      },
      terms: [
        { t: "Variable overhead expenditure variance", d: "Hours worked at the standard variable overhead rate less the actual variable overhead." },
        { t: "Variable overhead efficiency variance", d: "The gap between standard hours for actual output and hours worked, valued at the standard variable overhead rate." },
        { t: "Standard variable overhead rate", d: "The variable overhead expected per hour of the absorption base, usually labour or machine hours." }
      ],
      example: {
        scenario: "Corby Ltd's standard is 2 labour hours a unit, with variable overhead of $4 an hour. It made 1,850 units. Its workers were paid for 3,900 hours, of which 150 were idle, and variable overhead cost $15,600.",
        steps: [
          "Standard variable overhead for actual output = 1,850 x 2 x $4 = $14,800; total = $14,800 - $15,600 = $800 adverse.",
          "Hours worked = 3,900 - 150 = 3,750.",
          "Expenditure: 3,750 x $4 = $15,000; $15,000 - $15,600 = $600 adverse.",
          "Efficiency: (3,700 - 3,750) x $4 = $200 adverse.",
          "Check: $600 + $200 = $800 adverse."
        ],
        answer: "Expenditure $600 (A), efficiency $200 (A): total $800 (A). The 150 idle hours give no overhead variance."
      },
      traps: [
        { wrong: "Expenditure uses hours paid.", right: "It uses hours worked; no variable overhead arises in idle time." },
        { wrong: "Overhead efficiency equals labour efficiency in $.", right: "The hours gap is the same, but it is valued at the overhead rate." },
        { wrong: "Idle time gives an overhead variance.", right: "Under the usual assumption, idle hours incur no variable overhead." }
      ],
      check: {
        q: "Hours worked were 500 against a standard of 520 hours for the actual output, and the variable overhead rate is $3. What is the efficiency variance?",
        options: ["$60 adverse", "$1,500 favourable", "$60 favourable"],
        answer: 2,
        why: "(520 - 500) x $3 = $60; fewer hours than the standard allows is favourable."
      }
    }
  },
  questions: [
    // e2a: sales price and sales volume variances
    {
      id: "e2a-01", o: "e2a", type: "num", marks: 2, diff: 1,
      stem: "Ashby Ltd's standard selling price is $25 a unit. Last month it sold 8,000 units for $212,000. What was the size of its sales price variance? Give your answer to the nearest $.",
      answer: { value: 12000, dp: 0, unit: "$" },
      steps: [
        "Actual units at standard price = 8,000 x $25 = $200,000.",
        "Sales price variance = $212,000 - $200,000 = $12,000.",
        "Revenue was higher than standard for the units sold, so it is favourable; the size is $12,000."
      ],
      why: "The sales price variance compares actual revenue with the actual units sold valued at the standard price.",
      rev: []
    },
    {
      id: "e2a-02", o: "e2a", type: "mc", marks: 2, diff: 2,
      stem: "Bramwell Ltd uses standard absorption costing. Using the data below, what was its sales volume variance for the period?",
      table: { caption: "Bramwell Ltd", head: ["Item", "Figure"], rows: [["Budgeted sales", "10,000 units"], ["Actual sales", "9,200 units"], ["Standard selling price", "$60"], ["Standard variable cost", "$33"], ["Standard full production cost", "$45"]] },
      options: ["$21,600 adverse", "$12,000 favourable", "$48,000 adverse", "$12,000 adverse"],
      answer: 3,
      wrong: { 0: "800 x $27 values the units at standard contribution, which is the marginal costing basis.", 1: "Selling fewer units than budgeted lowers profit, so the variance is adverse.", 2: "800 x $60 values the units at standard selling price, which shows only the lost revenue." },
      why: "Under absorption costing the volume variance is valued at standard profit: $60 - $45 = $15. (9,200 - 10,000) x $15 = $12,000, adverse as fewer units were sold.",
      rev: []
    },
    {
      id: "e2a-03", o: "e2a", type: "num", marks: 2, diff: 2,
      stem: "Carrick Ltd uses marginal costing. It budgeted to sell 4,000 units but sold 4,500. Its standard selling price is $80, standard variable cost $50 and standard fixed overhead $12 a unit. What was the size of its sales volume variance? Give your answer to the nearest $.",
      answer: { value: 15000, dp: 0, unit: "$" },
      steps: [
        "Standard contribution per unit = $80 - $50 = $30 (fixed overhead is left out under marginal costing).",
        "Units difference = 4,500 - 4,000 = 500.",
        "Sales volume variance = 500 x $30 = $15,000 (favourable)."
      ],
      why: "Under marginal costing the sales volume variance is valued at standard contribution per unit, since fixed costs do not change with volume.",
      rev: []
    },
    {
      id: "e2a-04", o: "e2a", type: "mc", marks: 2, diff: 1,
      stem: "A company uses standard marginal costing. At which figure per unit is its sales volume variance valued?",
      options: ["Standard contribution", "Standard profit", "Standard selling price", "Actual contribution"],
      answer: 0,
      wrong: { 1: "Standard profit per unit is the absorption costing basis, as it deducts fixed overhead.", 2: "Standard selling price would show the change in revenue, not the effect on profit.", 3: "Actual figures would bring price and cost changes into the volume variance." },
      why: "Marginal costing treats fixed overhead as a period cost, so a change in units sold changes profit by the standard contribution per unit.",
      rev: []
    },
    {
      id: "e2a-05", o: "e2a", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about sales variances true or false?",
      rows: [
        "The sales price variance is based on the actual number of units sold.",
        "Selling more units than budgeted gives a favourable sales volume variance.",
        "The sales volume variance is the same under marginal and absorption costing.",
        "A selling price below standard gives a favourable sales price variance."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "The price variance prices the actual units sold. More units than budget raise profit. Marginal costing values volume at contribution, absorption at profit, so they differ. A price below standard lowers revenue: adverse.",
      rev: []
    },
    {
      id: "e2a-06", o: "e2a", type: "mc", marks: 2, diff: 2,
      stem: "Corran Ltd budgeted to sell 3,000 units at a standard price of $50. It actually sold 3,300 units for $158,400. What was its sales price variance?",
      options: ["$6,000 adverse", "$6,600 adverse", "$8,400 favourable", "$6,600 favourable"],
      answer: 1,
      wrong: { 0: "(48 - 50) x 3,000 uses the budgeted units, but the price variance uses the units actually sold.", 2: "$158,400 - $150,000 compares actual revenue with budgeted revenue, mixing in the volume change.", 3: "The actual price of $48 is below standard, so the variance is adverse." },
      why: "Actual units at standard price = 3,300 x $50 = $165,000. $158,400 - $165,000 = $6,600, adverse because the actual price ($48) was below standard.",
      rev: []
    },
    {
      id: "e2a-07", o: "e2a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are most likely to cause an adverse sales volume variance?",
      options: [
        "A rival launches a cheaper product of similar quality",
        "Prices are cut below standard to win extra orders",
        "A strike stops deliveries to customers for a fortnight",
        "Demand jumps after a favourable product review",
        "The main raw material costs more than standard"
      ],
      answer: [0, 2],
      wrong: { 1: "Cutting prices to win orders tends to raise units sold: a favourable volume variance with an adverse price variance.", 3: "Higher demand raises units sold, giving a favourable volume variance.", 4: "A higher material cost gives a materials price variance, not a sales volume variance." },
      why: "An adverse sales volume variance means fewer units were sold than budgeted. Losing customers to a cheaper rival or being unable to deliver both cut units sold.",
      rev: []
    },
    {
      id: "e2a-08", o: "e2a", type: "match", marks: 2, diff: 1,
      stem: "For each event, what kind of sales price variance would arise, other things being equal?",
      rows: [
        "The list price is raised above standard and all units are sold at it",
        "A bulk discount not in the standard is given on every order",
        "More units than budgeted are sold, all at the standard price",
        "Old stock is cleared at a promotional price below standard"
      ],
      cols: ["Favourable", "Adverse", "No price variance"],
      answer: [0, 1, 2, 1],
      why: "Price variances arise only when the actual price differs from standard. A higher price is favourable; discounts and promotions lower the price: adverse. Extra units at standard price affect volume, not price.",
      rev: []
    },
    {
      id: "e2a-09", o: "e2a", type: "num", marks: 2, diff: 2,
      stem: "Delmont Ltd uses standard absorption costing. It budgeted to sell 12,000 units and actually sold 11,400. Using the standard cost card below, what was the size of its sales volume variance? Give your answer to the nearest $.",
      table: { caption: "Delmont Ltd: standard cost card per unit", head: ["Item", "$"], rows: [["Selling price", 75], ["Direct materials", 20], ["Direct labour", 15], ["Variable overhead", 5], ["Fixed overhead", 10]] },
      answer: { value: 15000, dp: 0, unit: "$" },
      steps: [
        "Standard full cost = $20 + $15 + $5 + $10 = $50.",
        "Standard profit per unit = $75 - $50 = $25.",
        "Units difference = 11,400 - 12,000 = 600 fewer.",
        "Sales volume variance = 600 x $25 = $15,000 (adverse)."
      ],
      why: "Under absorption costing the units difference is valued at standard profit per unit, which deducts the fixed overhead absorbed.",
      rev: []
    },
    {
      id: "e2a-10", o: "e2a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct? (1) The sales price variance is calculated on the actual quantity sold. (2) Under absorption costing the sales volume variance is valued at the standard selling price.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: absorption costing values volume at standard profit per unit, not selling price.", 2: "Only statement 1 is correct; selling price would show revenue, not profit.", 3: "Statement 1 is correct: the price difference applies to the units actually sold." },
      why: "The price variance applies the price difference to actual units sold. Under absorption costing, the volume variance uses standard profit per unit.",
      rev: []
    },
    {
      id: "e2a-11", o: "e2a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a likely cause of a favourable sales price variance?",
      options: ["Strong demand allowed the list price to rise", "Fewer early-payment discounts were given", "A competitor's exit let prices firm up", "Heavy discounts were used to clear old stock"],
      answer: 3,
      wrong: { 0: "A higher list price raises the actual price above standard: favourable.", 1: "Fewer discounts mean a higher average price received: favourable.", 2: "Firmer prices mean a higher actual price than standard: favourable." },
      why: "A favourable sales price variance needs an actual price above standard. Heavy discounts push the price below standard, which is adverse.",
      rev: []
    },
    {
      id: "e2a-12", o: "e2a", type: "mc", marks: 2, diff: 3,
      stem: "Elvan Ltd uses marginal costing. It budgeted to sell 2,000 units at $120 each, with a standard contribution of $45 a unit. It actually sold 2,200 units for $257,400. What were its sales variances?",
      options: ["Price $6,000 (A); volume $9,000 (F)", "Price $6,600 (A); volume $24,000 (F)", "Price $6,600 (A); volume $9,000 (F)", "Price $6,600 (F); volume $9,000 (A)"],
      answer: 2,
      wrong: { 0: "The price variance here uses budgeted units (2,000 x $3) instead of the 2,200 actually sold.", 1: "The volume variance here is valued at the selling price ($120) instead of standard contribution.", 3: "The price received ($117) was below standard and more units were sold, so the directions are reversed." },
      why: "Price: $257,400 - 2,200 x $120 = $6,600 (A). Volume: (2,200 - 2,000) x $45 = $9,000 (F), at standard contribution under marginal costing.",
      rev: []
    },
    {
      id: "e2a-13", o: "e2a", type: "num", marks: 2, diff: 2,
      stem: "Fenwick Ltd uses absorption costing. Its standard selling price is $30 and its standard profit is 20% of the selling price. It budgeted to sell 6,000 units and sold 6,500. What was the size of its sales volume variance? Give your answer to the nearest $.",
      answer: { value: 3000, dp: 0, unit: "$" },
      steps: [
        "Standard profit per unit = 20% x $30 = $6.",
        "Units difference = 6,500 - 6,000 = 500.",
        "Sales volume variance = 500 x $6 = $3,000 (favourable)."
      ],
      why: "Under absorption costing each extra unit sold is valued at standard profit per unit, here a fifth of the standard price.",
      rev: []
    },
    {
      id: "e2a-14", o: "e2a", type: "match", marks: 2, diff: 1,
      stem: "Match each variance to the figure per unit that the difference is multiplied by.",
      rows: ["Sales volume variance under absorption costing", "Sales volume variance under marginal costing", "Sales price variance"],
      cols: ["Standard profit per unit", "Standard contribution per unit", "Actual units sold"],
      answer: [0, 1, 2],
      why: "Volume variances multiply the units difference by standard profit (absorption) or standard contribution (marginal). The price variance multiplies the price difference by the actual units sold.",
      rev: []
    },
    {
      id: "e2a-15", o: "e2a", type: "mc", marks: 2, diff: 1,
      stem: "Gorsey Ltd sold 500 units more than budgeted, every one at the standard selling price. Which statement about its sales variances is correct?",
      options: ["Both sales variances are favourable", "There is a favourable volume variance only", "Volume is favourable, valued at selling price", "There are no sales variances at all"],
      answer: 1,
      wrong: { 0: "The price was exactly standard, so there is no price variance.", 2: "The volume variance is valued at standard profit or contribution, never at selling price.", 3: "Selling more units than budgeted does give a volume variance." },
      why: "With the actual price equal to standard there is no price variance. Selling 500 more units than budgeted gives a favourable sales volume variance.",
      rev: []
    },

    // e2b: materials total, price and usage variances
    {
      id: "e2b-01", o: "e2b", type: "num", marks: 2, diff: 1,
      stem: "Hollis Ltd's standard price for its material is $8 a kg. Last month it bought and used 6,200 kg, costing $51,460. What was the size of its materials price variance? Give your answer to the nearest $.",
      answer: { value: 1860, dp: 0, unit: "$" },
      steps: [
        "Actual quantity at standard price = 6,200 x $8 = $49,600.",
        "Materials price variance = $49,600 - $51,460 = -$1,860.",
        "More was paid than standard, so it is adverse; the size is $1,860."
      ],
      why: "The price variance compares the actual quantity at standard price with the actual cost.",
      rev: []
    },
    {
      id: "e2b-02", o: "e2b", type: "mc", marks: 2, diff: 2,
      stem: "Ivybridge Ltd's standard is 3 kg of material a unit at $6 a kg. It budgeted to make 2,600 units but made 2,400, using 7,500 kg that cost $43,500. What was its materials usage variance?",
      options: ["$1,740 adverse", "$1,800 favourable", "$1,800 adverse", "$300 adverse"],
      answer: 2,
      wrong: { 0: "300 x $5.80 values the excess at the actual price; usage is valued at standard price.", 1: "This compares with the standard quantity for budgeted output (7,800 kg); usage is based on actual output.", 3: "$300 adverse is the total materials variance, not the usage variance." },
      why: "Standard quantity for actual output = 2,400 x 3 = 7,200 kg. (7,200 - 7,500) x $6 = $1,800, adverse as more was used than standard.",
      rev: []
    },
    {
      id: "e2b-03", o: "e2b", type: "num", marks: 2, diff: 1,
      stem: "Jarrow Paints' standard is 2 litres of base at $4.50 a litre for each tin. It made 3,000 tins, using 6,150 litres that cost $28,290. What was the size of its materials total variance? Give your answer to the nearest $.",
      answer: { value: 1290, dp: 0, unit: "$" },
      steps: [
        "Standard cost per tin = 2 x $4.50 = $9.",
        "Standard cost of actual output = 3,000 x $9 = $27,000.",
        "Total variance = $27,000 - $28,290 = -$1,290: $1,290 (adverse)."
      ],
      why: "The materials total variance compares the standard cost of the actual output with the actual material cost.",
      rev: []
    },
    {
      id: "e2b-04", o: "e2b", type: "mc", marks: 2, diff: 1,
      stem: "At which price is the difference in quantity valued in the materials usage variance?",
      options: ["The actual price paid", "The budgeted average price", "The standard price", "The latest market price"],
      answer: 2,
      wrong: { 0: "Valuing at actual price would bring the price difference into the usage variance.", 1: "A budgeted average is not the standard price set on the cost card.", 3: "Variances compare with standards, not with current market prices." },
      why: "The usage variance is valued at standard price, so the price difference is kept wholly in the price variance.",
      rev: []
    },
    {
      id: "e2b-05", o: "e2b", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about materials variances true or false?",
      rows: [
        "The usage variance compares actual quantity used with the standard quantity for actual output.",
        "When quantity bought equals quantity used, price and usage variances add up to the total variance.",
        "The total variance compares actual cost with the standard cost of budgeted output.",
        "Paying more than the standard price gives a favourable price variance."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Usage is measured against the standard for actual output, and the two parts sum to the total. The total uses actual, not budgeted, output. Paying more than standard is adverse.",
      rev: []
    },
    {
      id: "e2b-06", o: "e2b", type: "mc", marks: 2, diff: 3,
      stem: "Kelso Ltd values its material inventory at standard cost. The standard price is $4.80 a kg. In March it bought 10,000 kg for $46,000 and used 9,200 kg. What was its materials price variance for March?",
      options: ["$1,840 favourable", "$2,000 adverse", "$160 favourable", "$2,000 favourable"],
      answer: 3,
      wrong: { 0: "9,200 x $0.20 uses the quantity used; with inventory at standard cost the price variance is taken on purchases.", 1: "The actual price ($4.60) was below standard, so the variance is favourable.", 2: "$160 is the price difference on only the 800 kg left in inventory." },
      why: "With inventory at standard cost, the price variance is calculated when material is bought: 10,000 x $4.80 = $48,000 less $46,000 = $2,000 (F).",
      rev: []
    },
    {
      id: "e2b-07", o: "e2b", type: "num", marks: 2, diff: 2,
      stem: "Using the data below for Larchfield Ltd, what was the size of the materials usage variance? Give your answer to the nearest $.",
      table: { caption: "Larchfield Ltd: last month", head: ["Item", "Figure"], rows: [["Standard material per unit", "0.5 kg"], ["Standard price", "$12 per kg"], ["Units made", "8,400"], ["Material used", "4,050 kg"], ["Actual cost of material used", "$49,410"]] },
      answer: { value: 1800, dp: 0, unit: "$" },
      steps: [
        "Standard quantity for actual output = 8,400 x 0.5 = 4,200 kg.",
        "Difference = 4,200 - 4,050 = 150 kg less than standard.",
        "Usage variance = 150 x $12 = $1,800 (favourable)."
      ],
      why: "The usage variance values the quantity difference against the standard for actual output at the standard price. The actual cost is not needed.",
      rev: []
    },
    {
      id: "e2b-08", o: "e2b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following could cause an adverse materials price variance?",
      options: [
        "An urgent order placed with a dearer supplier",
        "A bulk discount lost as orders became smaller",
        "A switch to a cheaper, lower grade of material",
        "More wastage than standard in the cutting room",
        "Better terms negotiated with the usual supplier"
      ],
      answer: [0, 1],
      wrong: { 2: "Cheaper material lowers the price paid: a favourable price variance (though usage may suffer).", 3: "Wastage means more material used: an adverse usage variance, not a price one.", 4: "Better terms lower the price paid, giving a favourable price variance." },
      why: "An adverse price variance means paying more per unit than standard, as with emergency buying from a dearer supplier or losing a planned bulk discount.",
      rev: []
    },
    {
      id: "e2b-09", o: "e2b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct? (1) The materials usage variance compares actual usage with the standard quantity for budgeted output. (2) The materials price variance can be found as (standard price - actual price) x actual quantity.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: usage is compared with the standard quantity for actual output.", 2: "Statement 1 is wrong, as usage uses actual, not budgeted, output.", 3: "Statement 2 is correct: it is the per-unit form of the price variance." },
      why: "The standard quantity is always flexed to actual output. The price variance is the price difference per unit multiplied by the actual quantity.",
      rev: []
    },
    {
      id: "e2b-10", o: "e2b", type: "match", marks: 2, diff: 3,
      stem: "Using the data below for Morden Ltd, is each materials variance favourable or adverse?",
      table: { caption: "Morden Ltd: last month", head: ["Item", "Figure"], rows: [["Standard material per unit", "5 kg at $3 per kg"], ["Units made", "600"], ["Material bought and used", "3,100 kg"], ["Actual cost of material", "$8,990"]] },
      rows: ["Materials price variance", "Materials usage variance", "Materials total variance"],
      cols: ["Favourable", "Adverse"],
      answer: [0, 1, 0],
      why: "Price: 3,100 x $3 = $9,300 less $8,990 = $310 (F). Usage: (3,000 - 3,100) x $3 = $300 (A). Total: $9,000 - $8,990 = $10 (F).",
      rev: []
    },
    {
      id: "e2b-11", o: "e2b", type: "mc", marks: 2, diff: 1,
      stem: "Norland Ltd's standard is 2.5 kg of material a unit. It budgeted to make 1,800 units, but made 1,640 units, using 4,250 kg. What standard quantity should its usage variance compare with the 4,250 kg used?",
      options: ["4,500 kg", "4,100 kg", "656 kg", "4,250 kg"],
      answer: 1,
      wrong: { 0: "1,800 x 2.5 is the standard for budgeted output; usage is judged against actual output.", 2: "1,640 ÷ 2.5 divides by the standard instead of multiplying.", 3: "4,250 kg is the actual quantity, which is compared with the standard, not used as it." },
      why: "The standard quantity for actual output = 1,640 units x 2.5 kg = 4,100 kg.",
      rev: []
    },
    {
      id: "e2b-12", o: "e2b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT needed to calculate the materials usage variance?",
      options: ["The standard price per kg", "The actual quantity used", "The actual price paid per kg", "The standard quantity for actual output"],
      answer: 2,
      wrong: { 0: "The quantity difference is valued at the standard price, so it is needed.", 1: "The actual quantity used is compared with the standard quantity.", 3: "The standard quantity for actual output is the benchmark for usage." },
      why: "Usage variance = (standard quantity for actual output - actual quantity used) x standard price. The actual price belongs only in the price variance.",
      rev: []
    },
    {
      id: "e2b-13", o: "e2b", type: "mc", marks: 2, diff: 2,
      stem: "Oakhurst Ltd's standard material cost is 6 kg at $3.50 a kg, $21 a unit. It budgeted to make 1,000 units but made 900, using 5,500 kg that cost $19,600. What was its materials total variance?",
      options: ["$1,400 favourable", "$350 adverse", "$700 favourable", "$700 adverse"],
      answer: 3,
      wrong: { 0: "$21,000 - $19,600 uses the standard cost of budgeted output; the total variance flexes to actual output.", 1: "$350 adverse is only the price variance (or only the usage variance), not the total.", 2: "The actual cost exceeds the standard cost of actual output, so the variance is adverse." },
      why: "Standard cost of actual output = 900 x $21 = $18,900. $18,900 - $19,600 = $700 (A). It is made up of price $350 (A) and usage $350 (A).",
      rev: []
    },
    {
      id: "e2b-14", o: "e2b", type: "mc", marks: 2, diff: 2,
      stem: "When is the materials price variance calculated on the quantity purchased rather than the quantity used?",
      options: ["When inventory is held at standard cost", "When inventory is held at actual cost", "When the usage variance is adverse", "When output is below the budgeted level"],
      answer: 0,
      wrong: { 1: "With inventory at actual cost, the price difference stays in inventory until the material is used.", 2: "The direction of the usage variance has no bearing on when price is measured.", 3: "The output level affects the standard quantity, not when the price variance is taken." },
      why: "Holding inventory at standard cost means every kg bought is recorded at standard price at once, so the whole price difference arises on purchase.",
      rev: []
    },
    {
      id: "e2b-15", o: "e2b", type: "num", marks: 2, diff: 2,
      stem: "Pellow Ltd's standard is 1.5 metres of fabric a unit at $10 a metre. It made 2,000 units, buying and using 3,060 metres at $9.80 a metre. What was the size of its materials price variance? Give your answer to the nearest $.",
      answer: { value: 612, dp: 0, unit: "$" },
      steps: [
        "Price difference = $10.00 - $9.80 = $0.20 a metre below standard.",
        "Price variance = 3,060 x $0.20 = $612 (favourable).",
        "Check: actual cost 3,060 x $9.80 = $29,988; 3,060 x $10 = $30,600; difference $612."
      ],
      why: "The price variance multiplies the price difference by the actual quantity bought. The output and standard usage are not needed for it.",
      rev: []
    },

    // e2c: labour total, rate, idle time and efficiency variances
    {
      id: "e2c-01", o: "e2c", type: "num", marks: 2, diff: 1,
      stem: "Quarry Lane Ltd's standard labour rate is $12 an hour. Last month it paid for 5,200 hours at a cost of $64,480. What was the size of its labour rate variance? Give your answer to the nearest $.",
      answer: { value: 2080, dp: 0, unit: "$" },
      steps: [
        "Hours paid at standard rate = 5,200 x $12 = $62,400.",
        "Rate variance = $62,400 - $64,480 = -$2,080.",
        "More was paid than standard, so it is adverse; the size is $2,080."
      ],
      why: "The labour rate variance compares the hours paid at the standard rate with the actual labour cost.",
      rev: []
    },
    {
      id: "e2c-02", o: "e2c", type: "mc", marks: 2, diff: 2,
      stem: "Using the data below for Redcliffe Ltd, what was its labour efficiency variance?",
      table: { caption: "Redcliffe Ltd: last month", head: ["Item", "Figure"], rows: [["Standard labour per unit", "3 hours at $14"], ["Units made", "1,000"], ["Hours paid", "3,250"], ["Idle hours (included in hours paid)", "120"], ["Actual labour cost", "$46,800"]] },
      options: ["$3,500 adverse", "$1,872 adverse", "$1,680 adverse", "$1,820 adverse"],
      answer: 3,
      wrong: { 0: "250 x $14 uses the hours paid; efficiency uses hours worked, as idle hours have their own variance.", 1: "130 x $14.40 values the hours at the actual rate; efficiency is valued at the standard rate.", 2: "120 x $14 is the idle time variance." },
      why: "Hours worked = 3,250 - 120 = 3,130; standard hours = 1,000 x 3 = 3,000. (3,000 - 3,130) x $14 = $1,820, adverse.",
      rev: []
    },
    {
      id: "e2c-03", o: "e2c", type: "num", marks: 2, diff: 1,
      stem: "Using the data below for Selby Ltd, what was the size of its idle time variance? Give your answer to the nearest $.",
      table: { caption: "Selby Ltd: last month", head: ["Item", "Figure"], rows: [["Standard rate", "$11.50 an hour"], ["Hours paid", "4,800"], ["Hours worked", "4,560"], ["Actual labour cost", "$56,640"]] },
      answer: { value: 2760, dp: 0, unit: "$" },
      steps: [
        "Idle hours = 4,800 hours paid - 4,560 hours worked = 240 hours.",
        "Idle time variance = 240 x $11.50 = $2,760 (adverse)."
      ],
      why: "Idle time variance = idle hours x standard rate. Idle hours are the hours paid but not worked.",
      rev: []
    },
    {
      id: "e2c-04", o: "e2c", type: "mc", marks: 2, diff: 1,
      stem: "Tamar Ltd's standard includes no idle time. What can be said about its idle time variance?",
      options: ["It is always favourable", "It is always adverse", "It may be adverse or favourable", "It is part of the rate variance"],
      answer: 1,
      wrong: { 0: "Idle time is paid with nothing made, so it can only reduce profit.", 2: "With no idle time in the standard, any idle hours are worse than standard: only adverse.", 3: "The rate variance covers the price paid per hour; idle time is a separate variance." },
      why: "Idle time is time paid for in which no output is produced. If the standard allows none, any idle time is worse than standard, so the variance is adverse.",
      rev: []
    },
    {
      id: "e2c-05", o: "e2c", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about labour variances true or false?",
      rows: [
        "The labour rate variance is based on hours paid.",
        "Rate, idle time and efficiency variances add up to the labour total variance.",
        "The labour efficiency variance is valued at the actual rate per hour.",
        "Idle hours are included in the hours used for the efficiency variance."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Every paid hour was paid at the actual rate, so rate uses hours paid; the three parts sum to the total. Efficiency is valued at the standard rate and uses hours worked, which exclude idle time.",
      rev: []
    },
    {
      id: "e2c-06", o: "e2c", type: "num", marks: 2, diff: 2,
      stem: "Ulverton Ltd's standard is 0.75 hours of labour a unit at $16 an hour. It made 4,000 units and paid for 3,100 hours, costing $48,980. What was the size of its labour total variance? Give your answer to the nearest $.",
      answer: { value: 980, dp: 0, unit: "$" },
      steps: [
        "Standard labour cost per unit = 0.75 x $16 = $12.",
        "Standard cost of actual output = 4,000 x $12 = $48,000.",
        "Total variance = $48,000 - $48,980 = -$980: $980 (adverse)."
      ],
      why: "The labour total variance compares the standard labour cost of the actual output with the actual labour cost.",
      rev: []
    },
    {
      id: "e2c-07", o: "e2c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct? (1) The labour rate variance is calculated on the hours paid. (2) The labour efficiency variance is calculated on the hours paid, including idle hours.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: efficiency uses hours worked, excluding idle hours.", 2: "Statement 2 is wrong, as idle hours have their own variance.", 3: "Statement 1 is correct: each hour paid was paid at the actual rate." },
      why: "The rate variance applies to every hour paid. The efficiency variance compares standard hours with hours worked, so idle time is not counted twice.",
      rev: []
    },
    {
      id: "e2c-08", o: "e2c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are likely causes of an adverse labour efficiency variance?",
      options: [
        "Less skilled workers used than the standard assumes",
        "Poor quality material that is slow to work with",
        "Overtime worked at a premium rate",
        "Workers waiting while a machine was repaired",
        "A pay rise above the standard rate"
      ],
      answer: [0, 1],
      wrong: { 2: "An overtime premium raises the rate paid: an adverse rate variance, not an efficiency one.", 3: "Paid time spent waiting is idle time, with its own variance.", 4: "A pay rise affects the rate variance." },
      why: "An adverse efficiency variance means more hours worked than standard for the output. Less skilled staff and awkward material both slow the work.",
      rev: []
    },
    {
      id: "e2c-09", o: "e2c", type: "match", marks: 2, diff: 3,
      stem: "Using the data below for Vale Ltd, is each labour variance favourable or adverse?",
      table: { caption: "Vale Ltd: last month", head: ["Item", "Figure"], rows: [["Standard labour per unit", "4 hours at $10"], ["Units made", "500"], ["Hours paid", "2,050"], ["Idle hours (included in hours paid)", "30"], ["Actual labour cost", "$19,475"]] },
      rows: ["Labour rate variance", "Idle time variance", "Labour efficiency variance", "Labour total variance"],
      cols: ["Favourable", "Adverse"],
      answer: [0, 1, 1, 0],
      why: "Rate: 2,050 x $10 = $20,500 less $19,475 = $1,025 (F). Idle: 30 x $10 = $300 (A). Efficiency: (2,000 - 2,020) x $10 = $200 (A). Total: $20,000 - $19,475 = $525 (F).",
      rev: []
    },
    {
      id: "e2c-10", o: "e2c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following would NOT cause an adverse labour rate variance?",
      options: ["An overtime premium higher than planned", "A pay rise not allowed for in the standard", "Using trainees on a lower rate of pay", "Using senior staff on a higher grade of pay"],
      answer: 2,
      wrong: { 0: "A higher overtime premium raises the average rate paid: adverse.", 1: "An unplanned pay rise means paying above the standard rate: adverse.", 3: "Higher-graded staff cost more per hour than standard: adverse." },
      why: "An adverse rate variance needs a rate paid above standard. Trainees on lower pay lower the rate, giving a favourable rate variance (though efficiency may suffer).",
      rev: []
    },
    {
      id: "e2c-11", o: "e2c", type: "num", marks: 2, diff: 2,
      stem: "Westbury Ltd's standard is 1.2 hours of labour a unit at $18 an hour. It made 2,500 units, and its workers worked 2,880 hours with no idle time. What was the size of its labour efficiency variance? Give your answer to the nearest $.",
      answer: { value: 2160, dp: 0, unit: "$" },
      steps: [
        "Standard hours for actual output = 2,500 x 1.2 = 3,000 hours.",
        "Difference = 3,000 - 2,880 = 120 hours fewer than standard.",
        "Efficiency variance = 120 x $18 = $2,160 (favourable)."
      ],
      why: "The efficiency variance values the gap between standard hours for actual output and hours worked at the standard rate.",
      rev: []
    },
    {
      id: "e2c-12", o: "e2c", type: "mc", marks: 2, diff: 2,
      stem: "Yardley Ltd's standard labour rate is $13 an hour. It paid for 4,400 hours, of which 200 were idle, at a total cost of $57,860. What was its labour rate variance?",
      options: ["$660 favourable", "$3,260 adverse", "$660 adverse", "$2,600 adverse"],
      answer: 2,
      wrong: { 0: "The actual cost is above the hours paid at standard rate, so the variance is adverse.", 1: "4,200 x $13 uses hours worked; the rate variance uses every hour paid, idle ones included.", 3: "200 x $13 is the idle time variance." },
      why: "Hours paid at standard rate = 4,400 x $13 = $57,200. $57,200 - $57,860 = $660, adverse.",
      rev: []
    },
    {
      id: "e2c-13", o: "e2c", type: "match", marks: 2, diff: 1,
      stem: "Match each labour variance to the hours it is calculated on.",
      rows: ["Labour rate variance", "Idle time variance", "Labour efficiency variance"],
      cols: ["Hours paid", "Idle hours", "Hours worked"],
      answer: [0, 1, 2],
      why: "Rate applies to every hour paid; idle time to the idle hours; efficiency compares the hours worked with the standard hours for actual output.",
      rev: []
    },
    {
      id: "e2c-14", o: "e2c", type: "mc", marks: 2, diff: 2,
      stem: "Zennor Ltd's standard is 0.4 hours of labour a unit at $20 an hour. It budgeted to make 6,000 units but made 6,250. Its workers worked 2,560 hours, with no idle time, at a cost of $52,480. What was its labour efficiency variance?",
      options: ["$3,200 adverse", "$1,200 adverse", "$1,230 adverse", "$1,200 favourable"],
      answer: 1,
      wrong: { 0: "This compares with the standard hours for budgeted output (2,400); efficiency uses actual output.", 2: "60 x $20.50 values the hours at the actual rate; efficiency is at the standard rate.", 3: "More hours were worked than the standard allows, so the variance is adverse." },
      why: "Standard hours for actual output = 6,250 x 0.4 = 2,500. (2,500 - 2,560) x $20 = $1,200, adverse.",
      rev: []
    },
    {
      id: "e2c-15", o: "e2c", type: "mc", marks: 2, diff: 1,
      stem: "During a power cut, Abbotsford Ltd's workers were paid for 80 hours in which they could do no work. The standard includes no idle time. How should this be shown in its labour variances?",
      options: ["As part of an adverse efficiency variance", "As an adverse rate variance", "As an adverse idle time variance", "As no variance, as the workers were paid"],
      answer: 2,
      wrong: { 0: "Efficiency uses hours worked; idle hours are taken out of it and shown separately.", 1: "The rate variance concerns the price paid per hour, not hours lost.", 3: "Paid hours with no output are a cost against standard, so a variance arises." },
      why: "Paid hours in which no work is done give an idle time variance: 80 hours x the standard rate, adverse.",
      rev: []
    },

    // e2d: variable overhead total, expenditure and efficiency variances
    {
      id: "e2d-01", o: "e2d", type: "num", marks: 2, diff: 1,
      stem: "Bexhill Ltd absorbs variable overhead at a standard $5 per labour hour. Last month its workers worked 6,400 hours and variable overhead cost $31,040. What was the size of its variable overhead expenditure variance? Give your answer to the nearest $.",
      answer: { value: 960, dp: 0, unit: "$" },
      steps: [
        "Hours worked at standard rate = 6,400 x $5 = $32,000.",
        "Expenditure variance = $32,000 - $31,040 = $960.",
        "Less was spent than the standard rate allows, so it is favourable; the size is $960."
      ],
      why: "The variable overhead expenditure variance compares the hours worked at the standard overhead rate with the actual overhead cost.",
      rev: []
    },
    {
      id: "e2d-02", o: "e2d", type: "mc", marks: 2, diff: 2,
      stem: "Using the data below for Calder Ltd, what was its variable overhead efficiency variance?",
      table: { caption: "Calder Ltd: last month", head: ["Item", "Figure"], rows: [["Standard labour per unit", "1.5 hours at $15"], ["Standard variable overhead", "$6 per labour hour"], ["Units made", "2,000"], ["Hours paid", "3,260"], ["Hours worked", "3,180"]] },
      options: ["$1,080 adverse", "$1,560 adverse", "$1,080 favourable", "$2,700 adverse"],
      answer: 0,
      wrong: { 1: "260 x $6 uses hours paid; variable overhead efficiency uses hours worked.", 2: "More hours were worked than standard, so the variance is adverse.", 3: "180 x $15 is the labour efficiency variance, valued at the labour rate." },
      why: "Standard hours = 2,000 x 1.5 = 3,000. (3,000 - 3,180) x $6 = $1,080, adverse.",
      rev: []
    },
    {
      id: "e2d-03", o: "e2d", type: "num", marks: 2, diff: 1,
      stem: "Dalby Ltd's standard variable overhead is 0.5 labour hours a unit at $8 an hour. It made 9,000 units, and variable overhead cost $37,350. What was the size of its variable overhead total variance? Give your answer to the nearest $.",
      answer: { value: 1350, dp: 0, unit: "$" },
      steps: [
        "Standard variable overhead per unit = 0.5 x $8 = $4.",
        "Standard variable overhead for actual output = 9,000 x $4 = $36,000.",
        "Total variance = $36,000 - $37,350 = -$1,350: $1,350 (adverse)."
      ],
      why: "The total variance compares the standard variable overhead of the actual output with the actual variable overhead.",
      rev: []
    },
    {
      id: "e2d-04", o: "e2d", type: "mc", marks: 2, diff: 1,
      stem: "Variable overhead is absorbed on labour hours. Which hours are multiplied by the standard rate in the variable overhead expenditure variance?",
      options: ["Hours paid", "Budgeted hours", "Standard hours for actual output", "Hours worked"],
      answer: 3,
      wrong: { 0: "Hours paid include idle time, in which no variable overhead is assumed to arise.", 1: "Budgeted hours are not flexed to what actually happened.", 2: "Standard hours for actual output belong in the efficiency variance and the total." },
      why: "Expenditure compares what the hours actually worked should have cost at the standard rate with what was spent. Idle hours incur no variable overhead.",
      rev: []
    },
    {
      id: "e2d-05", o: "e2d", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about variable overhead variances true or false?",
      rows: [
        "The expenditure and efficiency variances add up to the variable overhead total variance.",
        "The efficiency variance is valued at the standard variable overhead rate.",
        "Idle time gives an adverse variable overhead variance.",
        "The expenditure variance is valued on the standard hours for actual output."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "The two parts make up the total, and efficiency is valued at the standard overhead rate. Variable overhead is assumed not to arise in idle time. Expenditure uses actual hours worked.",
      rev: []
    },
    {
      id: "e2d-06", o: "e2d", type: "mc", marks: 2, diff: 2,
      stem: "Eskdale Ltd's standard variable overhead rate is $3.50 per labour hour. Last month workers were paid for 5,000 hours, of which 200 were idle. Variable overhead cost $17,100. What was its variable overhead expenditure variance?",
      options: ["$400 favourable", "$300 favourable", "$300 adverse", "$700 adverse"],
      answer: 2,
      wrong: { 0: "5,000 x $3.50 uses hours paid; expenditure uses hours worked.", 1: "The actual cost is above the allowance for hours worked, so it is adverse.", 3: "This values the 200 idle hours at the overhead rate as if they were a variance; idle time incurs no variable overhead." },
      why: "Hours worked = 5,000 - 200 = 4,800. 4,800 x $3.50 = $16,800. $16,800 - $17,100 = $300, adverse.",
      rev: []
    },
    {
      id: "e2d-07", o: "e2d", type: "mr", marks: 2, diff: 2,
      stem: "Variable overhead is absorbed on labour hours. Which TWO of the following statements are correct?",
      options: [
        "The overhead efficiency variance uses the same hours difference as labour efficiency",
        "The overhead efficiency variance is valued at the standard overhead rate",
        "The overhead expenditure variance is based on hours paid",
        "The overhead total variance includes an idle time variance",
        "The overhead efficiency variance always equals labour efficiency in $"
      ],
      answer: [0, 1],
      wrong: { 2: "Expenditure uses hours worked, as no overhead arises in idle time.", 3: "Idle time gives no variable overhead variance under the usual assumption.", 4: "The hours are the same but are valued at a different rate, so the $ amounts differ." },
      why: "With labour hours as the base, both efficiency variances compare standard hours for actual output with hours worked; overhead values the gap at its own standard rate.",
      rev: []
    },
    {
      id: "e2d-08", o: "e2d", type: "num", marks: 2, diff: 2,
      stem: "Fernhill Ltd's standard is 0.25 labour hours a unit, with variable overhead of $12 per labour hour. It made 16,000 units and worked 3,850 hours. What was the size of its variable overhead efficiency variance? Give your answer to the nearest $.",
      answer: { value: 1800, dp: 0, unit: "$" },
      steps: [
        "Standard hours for actual output = 16,000 x 0.25 = 4,000 hours.",
        "Difference = 4,000 - 3,850 = 150 hours fewer than standard.",
        "Efficiency variance = 150 x $12 = $1,800 (favourable)."
      ],
      why: "The efficiency variance values the hours saved or lost against standard at the standard variable overhead rate.",
      rev: []
    },
    {
      id: "e2d-09", o: "e2d", type: "match", marks: 2, diff: 3,
      stem: "Using the data below for Garth Ltd, is each variable overhead variance favourable or adverse?",
      table: { caption: "Garth Ltd: last month", head: ["Item", "Figure"], rows: [["Standard variable overhead per unit", "2 hours at $4.50"], ["Units made", "1,200"], ["Hours worked", "2,350"], ["Actual variable overhead", "$11,045"]] },
      rows: ["Expenditure variance", "Efficiency variance", "Total variance"],
      cols: ["Favourable", "Adverse"],
      answer: [1, 0, 1],
      why: "Expenditure: 2,350 x $4.50 = $10,575 less $11,045 = $470 (A). Efficiency: (2,400 - 2,350) x $4.50 = $225 (F). Total: $10,800 - $11,045 = $245 (A).",
      rev: []
    },
    {
      id: "e2d-10", o: "e2d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct? (1) When variable overhead varies with labour hours, its efficiency variance has the same cause as the labour efficiency variance. (2) Idle hours are valued at the standard variable overhead rate and shown as an adverse variable overhead variance.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: variable overhead is assumed not to arise in idle time.", 2: "Statement 2 is wrong, so only statement 1 is correct.", 3: "Statement 1 is correct: extra hours worked cause both variances." },
      why: "If overhead follows labour hours, working more or fewer hours than standard drives both efficiency variances. No variable overhead is assumed in idle time, so it gives no overhead variance.",
      rev: []
    },
    {
      id: "e2d-11", o: "e2d", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following would NOT cause an adverse variable overhead expenditure variance?",
      options: ["A rise in the power tariff", "More consumables used per hour worked", "Workers taking longer than standard", "Higher pay for indirect staff paid hourly"],
      answer: 2,
      wrong: { 0: "Dearer power raises overhead per hour worked: adverse expenditure.", 1: "More spending per hour worked than standard is an adverse expenditure variance.", 3: "Dearer indirect labour raises the overhead cost per hour: adverse expenditure." },
      why: "Expenditure measures spending per hour worked against the standard rate. Working slowly adds hours, which shows in the efficiency variance.",
      rev: []
    },
    {
      id: "e2d-12", o: "e2d", type: "num", marks: 2, diff: 1,
      stem: "Hexham Ltd's standard variable overhead rate is $3.60 per labour hour. Its workers worked 7,200 hours, with no idle time, and variable overhead cost $27,000. What was the size of its variable overhead expenditure variance? Give your answer to the nearest $.",
      answer: { value: 1080, dp: 0, unit: "$" },
      steps: [
        "Hours worked at standard rate = 7,200 x $3.60 = $25,920.",
        "Expenditure variance = $25,920 - $27,000 = -$1,080.",
        "More was spent than standard, so it is adverse; the size is $1,080."
      ],
      why: "Expenditure variance = actual hours worked x standard rate, less actual variable overhead.",
      rev: []
    },
    {
      id: "e2d-13", o: "e2d", type: "mc", marks: 2, diff: 3,
      stem: "Islay Ltd absorbs variable overhead at $5 per labour hour. Its standard labour rate is $16 an hour. Last month the labour efficiency variance was $2,400 adverse, and there were also 40 idle hours. What was its variable overhead efficiency variance?",
      options: ["$2,400 adverse", "$750 adverse", "$950 adverse", "$750 favourable"],
      answer: 1,
      wrong: { 0: "This repeats the labour figure; the same hours are valued at the overhead rate.", 2: "190 x $5 adds the idle hours; efficiency uses hours worked, and idle time has no overhead variance.", 3: "Labour efficiency was adverse, so the same extra hours make overhead efficiency adverse too." },
      why: "Extra hours worked = $2,400 ÷ $16 = 150. The overhead efficiency variance = 150 x $5 = $750, adverse like the labour one.",
      rev: []
    },
    {
      id: "e2d-14", o: "e2d", type: "mc", marks: 2, diff: 2,
      stem: "Jedburgh Ltd absorbs its variable overhead on machine hours. What does its variable overhead efficiency variance compare?",
      options: ["Standard and actual labour hours", "Budgeted and actual machine hours", "Standard machine hours for actual output and actual machine hours", "Labour hours paid and labour hours worked"],
      answer: 2,
      wrong: { 0: "Labour hours drive the overhead only when it is absorbed on labour hours.", 1: "Budgeted hours are not flexed to actual output.", 3: "That difference is idle time, a labour matter." },
      why: "The efficiency variance uses the absorption base. With machine hours, it values the gap between standard machine hours for actual output and actual machine hours at the standard rate.",
      rev: []
    },
    {
      id: "e2d-15", o: "e2d", type: "match", marks: 2, diff: 1,
      stem: "Match each variable overhead variance to how it is calculated.",
      rows: ["Expenditure variance", "Efficiency variance", "Total variance"],
      cols: ["Hours worked x standard rate, less actual cost", "(Standard hours - hours worked) x standard rate", "Standard cost of actual output, less actual cost"],
      answer: [0, 1, 2],
      why: "Expenditure measures spending on the hours worked, efficiency the hours gap at standard rate, and the total compares the flexed standard cost with actual cost.",
      rev: []
    }
  ],
  mtq: [
    {
      id: "mtq-e2-01", area: "e", o: ["e2a", "e2b", "e2c", "e2d"],
      scenario: "Kestrel Joinery Ltd makes one product, a garden bench, and uses standard absorption costing. Its standard cost card and its results for May are shown below. All benches made in May were sold in May, and all timber bought was used. A delivery of timber arrived late, and the workers were idle for part of the month while they waited for it. Variable overhead is absorbed on labour hours.",
      table: {
        caption: "Kestrel Joinery Ltd: standards and results for May",
        head: ["Item", "Standard", "Actual for May"],
        rows: [
          ["Benches made and sold", "1,200 (budget)", "1,150"],
          ["Selling price", "$250 a bench", "$281,750 in total"],
          ["Timber", "8 m a bench at $9 per m", "9,400 m costing $82,720"],
          ["Direct labour", "3 hours a bench at $16", "3,600 hours paid, costing $59,400"],
          ["Idle time", "None", "120 of the hours paid"],
          ["Variable overhead", "3 hours a bench at $5", "$18,270"],
          ["Fixed overhead", "$30 a bench", "Not needed here"],
          ["Standard profit", "$85 a bench", ""]
        ]
      },
      items: [
        {
          id: "mtq-e2-01-1", type: "mc", marks: 2, diff: 2,
          stem: "What were Kestrel's sales variances for May?",
          options: ["Price $6,000 (A); volume $4,250 (A)", "Price $5,750 (A); volume $4,250 (A)", "Price $5,750 (A); volume $5,750 (A)", "Price $5,750 (F); volume $4,250 (A)"],
          answer: 1,
          wrong: { 0: "The price variance here uses the budgeted 1,200 benches instead of the 1,150 sold.", 2: "This values the volume variance at standard contribution ($115), the marginal costing basis.", 3: "The actual price ($245) was below standard, so the price variance is adverse." },
          why: "Price: $281,750 - 1,150 x $250 = $5,750 (A). Volume: (1,150 - 1,200) x $85 standard profit = $4,250 (A), as Kestrel uses absorption costing.",
          rev: []
        },
        {
          id: "mtq-e2-01-2", type: "num", marks: 2, diff: 1,
          stem: "What was the size of Kestrel's materials usage variance for May? Give your answer to the nearest $.",
          answer: { value: 1800, dp: 0, unit: "$" },
          steps: [
            "Standard quantity for actual output = 1,150 x 8 m = 9,200 m.",
            "Difference = 9,200 - 9,400 = 200 m more than standard.",
            "Usage variance = 200 x $9 = $1,800 (adverse)."
          ],
          why: "The usage variance values the gap between the standard quantity for actual output and the quantity used at the standard price.",
          rev: []
        },
        {
          id: "mtq-e2-01-3", type: "match", marks: 2, diff: 2,
          stem: "Was each of Kestrel's variances for May favourable or adverse?",
          rows: ["Materials price variance", "Materials total variance", "Labour efficiency variance", "Variable overhead expenditure variance"],
          cols: ["Favourable", "Adverse"],
          answer: [0, 0, 1, 1],
          why: "Materials price: $84,600 - $82,720 = $1,880 (F); total: $82,800 - $82,720 = $80 (F). Labour efficiency: (3,450 - 3,480) x $16 = $480 (A). Overhead expenditure: $17,400 - $18,270 = $870 (A).",
          rev: []
        },
        {
          id: "mtq-e2-01-4", type: "num", marks: 2, diff: 2,
          stem: "What was the size of Kestrel's labour efficiency variance for May? Give your answer to the nearest $.",
          answer: { value: 480, dp: 0, unit: "$" },
          steps: [
            "Hours worked = 3,600 hours paid - 120 idle hours = 3,480 hours.",
            "Standard hours for actual output = 1,150 x 3 = 3,450 hours.",
            "Efficiency variance = (3,450 - 3,480) x $16 = $480 (adverse)."
          ],
          why: "Efficiency compares the standard hours for actual output with the hours worked, not paid, at the standard rate; the idle hours have their own variance.",
          rev: []
        },
        {
          id: "mtq-e2-01-5", type: "mc", marks: 2, diff: 3,
          stem: "What were Kestrel's variable overhead variances for May?",
          options: ["Expenditure $270 (A); efficiency $750 (A)", "Expenditure $1,020 (A); efficiency nil", "Expenditure $870 (F); efficiency $150 (F)", "Expenditure $870 (A); efficiency $150 (A)"],
          answer: 3,
          wrong: { 0: "This uses the 3,600 hours paid; variable overhead variances use the 3,480 hours worked.", 1: "$1,020 (A) is the total variable overhead variance, not the expenditure part alone.", 2: "Spending was above the allowance and hours above standard, so both are adverse." },
          why: "Expenditure: 3,480 x $5 = $17,400 less $18,270 = $870 (A). Efficiency: (3,450 - 3,480) x $5 = $150 (A). Together they make the $1,020 (A) total.",
          rev: []
        }
      ],
      rev: []
    }
  ]
};
