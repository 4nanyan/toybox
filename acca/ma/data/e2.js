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
    },
    e2e: {
      cap: "Fixed overhead",
      tldr: "The fixed overhead total variance is the under- or over-absorption: expenditure plus volume, and volume splits into capacity and efficiency.",
      icon: "factory",
      points: [
        { h: "Total variance", t: "Fixed overhead **absorbed** (actual output x standard rate per unit) less **actual** fixed overhead. It is the same figure as the under- or over-absorbed overhead in absorption costing." },
        { h: "Expenditure variance", t: "**Budgeted** fixed overhead less **actual** fixed overhead. Spending more than budget is adverse. Output does not enter it: fixed costs are not flexed." },
        { h: "Volume variance", t: "(Actual output - budgeted output) x standard fixed overhead **per unit**. Making more than budget absorbs more overhead, so it is favourable. It is not extra spending." },
        { h: "Capacity variance", t: "(Actual hours worked - budgeted hours) x standard rate **per hour**. Working more hours than budgeted is favourable: the factory used more of its capacity." },
        { h: "Efficiency variance", t: "(Standard hours for actual output - actual hours) x standard rate **per hour**. It moves with the labour efficiency variance when overhead is absorbed on labour hours." },
        { h: "How they fit", t: "Capacity + efficiency = volume, and expenditure + volume = total. Always check that the parts add up, with favourable and adverse netted off." },
        { h: "Marginal costing", t: "No fixed overhead is absorbed into units, so there is **no volume variance**. The only fixed overhead variance is the expenditure variance, and it equals the total." }
      ],
      visual: {
        kind: "compare", title: "Fixed overhead variances",
        cols: ["Compares", "Valued at"],
        rows: [
          { h: "Total", cells: ["Absorbed with actual overhead", "Standard rate per unit"] },
          { h: "Expenditure", cells: ["Budgeted with actual overhead", "Dollars spent"] },
          { h: "Volume", cells: ["Actual with budgeted output", "Standard rate per unit"] },
          { h: "Capacity", cells: ["Actual with budgeted hours", "Standard rate per hour"] },
          { h: "Efficiency", cells: ["Standard with actual hours", "Standard rate per hour"] }
        ]
      },
      terms: [
        { t: "Fixed overhead absorbed", d: "Actual output multiplied by the standard fixed overhead per unit." },
        { t: "Expenditure variance", d: "The difference between budgeted and actual fixed overhead spending." },
        { t: "Volume variance", d: "The difference between actual and budgeted output, valued at the standard fixed overhead per unit." },
        { t: "Capacity variance", d: "The part of the volume variance caused by working more or fewer hours than budgeted." },
        { t: "Efficiency variance", d: "The part of the volume variance caused by working faster or slower than standard." }
      ],
      example: {
        scenario: "Brantwood Ltd budgets fixed overhead of $120,000 for 10,000 units at 2 standard hours each. It makes 9,500 units in 19,800 hours and spends $123,000 on fixed overhead.",
        steps: [
          "Rate = $120,000 ÷ 20,000 hours = $6 an hour, or $12 a unit.",
          "Total: absorbed 9,500 x $12 = $114,000; $114,000 - $123,000 = $9,000 (A).",
          "Expenditure: $120,000 - $123,000 = $3,000 (A).",
          "Volume: (9,500 - 10,000) x $12 = $6,000 (A).",
          "Capacity: (19,800 - 20,000) x $6 = $1,200 (A).",
          "Efficiency: standard hours 9,500 x 2 = 19,000; (19,000 - 19,800) x $6 = $4,800 (A).",
          "Check: $1,200 + $4,800 = $6,000 volume; $3,000 + $6,000 = $9,000 total."
        ],
        answer: "Total $9,000 (A) = expenditure $3,000 (A) + volume $6,000 (A); volume = capacity $1,200 (A) + efficiency $4,800 (A)."
      },
      traps: [
        { wrong: "Flex the budgeted fixed overhead for actual output.", right: "Fixed overhead is not flexed: expenditure compares the original budget with actual spending." },
        { wrong: "Value capacity and efficiency at the rate per unit.", right: "They are in hours, so use the standard rate per hour." },
        { wrong: "An adverse volume variance means extra spending.", right: "It means less overhead was absorbed because output fell short of budget." },
        { wrong: "Marginal costing has a fixed overhead volume variance.", right: "Nothing is absorbed, so only the expenditure variance arises." }
      ],
      check: {
        q: "Budgeted fixed overhead is $50,000 and actual fixed overhead is $47,000. What is the expenditure variance?",
        options: ["$3,000 adverse", "$3,000 favourable", "$97,000 favourable"],
        answer: 1,
        why: "Expenditure variance = budgeted less actual: $50,000 - $47,000 = $3,000. Spending less than budget is favourable."
      }
    },
    e2f: {
      cap: "Reading variances",
      tldr: "A variance says what happened, not why; one decision often moves several variances, so read them together.",
      icon: "search",
      points: [
        { h: "Favourable is not always good", t: "A favourable price variance from cheap material can lead to waste, rework and slower work. Judge the **net effect** of a decision, not one variance alone." },
        { h: "Cheaper material", t: "Lower-grade material gives a favourable **material price** variance but often an adverse **material usage** variance, and adverse **labour efficiency** if it is harder to work." },
        { h: "More skilled labour", t: "Better-paid, more skilled staff give an adverse **labour rate** variance but may work faster and waste less: favourable **labour efficiency** and **material usage**." },
        { h: "Price and volume", t: "Cutting the selling price gives an adverse **sales price** variance but may win sales: favourable **sales volume**. A price rise can do the opposite." },
        { h: "Hours drive overheads", t: "When overheads are absorbed on labour hours, slow work makes labour, **variable overhead** and **fixed overhead efficiency** variances adverse together." },
        { h: "Out-of-date standards", t: "If a standard no longer fits (a general price rise, a new method), a variance can appear with no change in performance. It tells managers little until the standard is revised." },
        { h: "Who is responsible", t: "Price variances usually belong to purchasing, rate to human resources, usage and efficiency to production, sales variances to sales. Interdependence means blame may lie elsewhere." }
      ],
      visual: {
        kind: "flow", title: "One decision, several variances",
        steps: [
          { h: "Cheaper material bought", t: "A lower grade from a new supplier" },
          { h: "Material price (F)", t: "Less paid per kilogram" },
          { h: "Material usage (A)", t: "More waste and rejects" },
          { h: "Labour efficiency (A)", t: "Slower work on poor material" },
          { h: "Overhead efficiency (A)", t: "More hours absorb more overhead" }
        ]
      },
      terms: [
        { t: "Interdependence", d: "The link by which one cause makes two or more variances move, often in opposite directions." },
        { t: "Controllable variance", d: "A variance the manager responsible could have influenced." },
        { t: "Responsibility accounting", d: "Reporting each variance to the manager who controls its cause." },
        { t: "Net effect", d: "The sum of all the variances one decision caused, favourable and adverse together." }
      ],
      example: {
        scenario: "Helmsdale Ltd switched to a cheaper resin. Its variances were: material price $2,600 (F), material usage $3,900 (A), labour efficiency $1,500 (A) and variable overhead efficiency $500 (A), all caused by the resin.",
        steps: [
          "Favourable: material price $2,600.",
          "Adverse: $3,900 + $1,500 + $500 = $5,900.",
          "Net effect = $2,600 - $5,900 = $3,300 (A).",
          "The buyer's favourable variance hid a larger cost in production."
        ],
        answer: "The cheaper resin cost Helmsdale $3,300 overall, so the buying decision should be reviewed rather than praised."
      },
      traps: [
        { wrong: "A favourable variance needs no explanation.", right: "It may hide a cost elsewhere, or an easy standard." },
        { wrong: "Each variance is the responsible manager's fault.", right: "One department's decision can cause another's variance." },
        { wrong: "Higher output gives an adverse material usage variance.", right: "Usage is compared with the standard for actual output, so volume alone does not cause it." },
        { wrong: "Every variance shows a change in performance.", right: "An out-of-date standard causes variances with no change in performance." }
      ],
      check: {
        q: "A firm cuts its selling price. Which variance is most likely to become favourable?",
        options: ["Sales price variance", "Sales volume variance", "Material price variance"],
        answer: 1,
        why: "A lower price gives an adverse sales price variance, but it may win more sales, making the sales volume variance favourable."
      }
    },
    e2g: {
      cap: "When to investigate",
      tldr: "Investigate a variance when it is significant, controllable and worth more than the cost of looking, then act on its cause.",
      icon: "target",
      points: [
        { h: "Size", t: "A common rule investigates any variance above a set **percentage of standard cost** (say 5%) or a set amount. Favourable variances beyond the limit are investigated too." },
        { h: "Trend", t: "Small variances that grow month after month, or keep the same sign, suggest a **lasting cause**. A trend can matter more than one large figure." },
        { h: "Cost and benefit", t: "Investigate only when the expected saving from correcting the cause is greater than the **cost of investigating**." },
        { h: "Controllability", t: "A variance from a cause nobody controls (a general price rise, a new minimum wage) needs the standard revised, not a manager blamed." },
        { h: "Type of standard", t: "Under an **ideal** standard some adverse variance is expected every period, so small adverse figures mean less than under an attainable standard." },
        { h: "Four kinds of cause", t: "**Measurement or recording errors**, **out-of-date standards**, **operational inefficiency** (or efficiency) and **random fluctuation** around the standard." },
        { h: "Action follows cause", t: "Correct the records for an error; revise the standard if out of date; change operations for inefficiency; take no action for a random fluctuation." }
      ],
      visual: {
        kind: "flow", title: "From variance to action",
        steps: [
          { h: "Variance reported", t: "Favourable or adverse" },
          { h: "Significant?", t: "Size against standard, trend, type of standard" },
          { h: "Worth it?", t: "Benefit of correcting exceeds cost of looking" },
          { h: "Find the cause", t: "Error, old standard, inefficiency or chance" },
          { h: "Act", t: "Correct, revise, improve or leave alone" }
        ]
      },
      terms: [
        { t: "Materiality", d: "Whether a variance is large enough, usually relative to the standard cost, to deserve attention." },
        { t: "Random fluctuation", d: "Small chance differences around a standard that have no single cause and correct themselves." },
        { t: "Operational cause", d: "A cause inside the business, such as waste, poor supervision or machine faults, that managers can correct." },
        { t: "Planning error", d: "A variance caused by a standard that was wrong or has become out of date." }
      ],
      example: {
        scenario: "Hesketh Ltd investigates any variance above 5% of its standard cost. This month: material price $1,200 (A) on a standard of $30,000; material usage $1,950 (F) on $30,000; labour efficiency $900 (A) on $20,000, the third rise in a row.",
        steps: [
          "Material price: $1,200 ÷ $30,000 = 4%, below the limit.",
          "Material usage: $1,950 ÷ $30,000 = 6.5%, above the limit, so investigate although it is favourable.",
          "Labour efficiency: $900 ÷ $20,000 = 4.5%, below the limit, but a steady adverse trend.",
          "Look at the trend as well as the size: investigate labour efficiency too."
        ],
        answer: "Hesketh should investigate material usage (over the limit) and labour efficiency (a growing trend), but not material price."
      },
      traps: [
        { wrong: "Only adverse variances are investigated.", right: "A large favourable variance may reveal a loose standard or a quality cut." },
        { wrong: "Variances under the limit can always be ignored.", right: "A steady trend of small variances points to a lasting cause." },
        { wrong: "Every cause needs operational action.", right: "Errors need correcting records and old standards need revising; chance needs nothing." },
        { wrong: "The manager is blamed for any adverse variance.", right: "Only for causes the manager could control." }
      ],
      check: {
        q: "A variance was caused by an invoice coded to the wrong cost centre. What action is needed?",
        options: ["Retrain the production staff", "Correct the accounting records", "Revise the standard cost"],
        answer: 1,
        why: "A recording error is not a real difference in performance, so the records are corrected and no operational action is taken."
      }
    },
    e2h: {
      cap: "Working back",
      tldr: "Write the variance formula, put in what is known with the right sign, and solve for the missing actual or standard figure.",
      icon: "arrows",
      points: [
        { h: "Start from the formula", t: "Every variance is a difference between two figures. Write the formula out, fill in the known figures, then solve for the missing one." },
        { h: "Mind the sign", t: "Treat an adverse variance as negative and a favourable one as positive, with the standard figure first, e.g. price variance = AQ x SP - actual cost." },
        { h: "Price and rate", t: "Actual cost = AQ x SP + adverse (or - favourable) variance. Divide actual cost by actual quantity or hours for the actual price or rate." },
        { h: "Usage and efficiency", t: "Standard quantity or hours = actual - adverse variance ÷ standard price or rate, or actual + favourable ÷ standard price or rate. Divide by the standard per unit to find output." },
        { h: "Fixed overhead", t: "Actual overhead = budget + adverse expenditure variance. Budgeted output = actual output + adverse volume variance ÷ standard rate per unit (minus if favourable)." },
        { h: "Totals", t: "Total = price + usage (or rate + efficiency). Given two, the third follows; net favourable against adverse." },
        { h: "Check it", t: "Put the answer back into the original formula and see that it gives the stated variance and its direction." }
      ],
      visual: {
        kind: "compare", title: "Formulas turned round",
        cols: ["To find", "Use"],
        rows: [
          { h: "Material price", cells: ["Actual cost", "AQ x SP plus (A) or minus (F)"] },
          { h: "Material usage", cells: ["Standard quantity", "AQ minus (A) or plus (F) ÷ SP"] },
          { h: "Labour efficiency", cells: ["Actual hours", "SH plus (A) or minus (F) ÷ SR"] },
          { h: "Fixed overhead expenditure", cells: ["Actual overhead", "Budget plus (A) or minus (F)"] },
          { h: "Fixed overhead volume", cells: ["Budgeted output", "Actual plus (A) or minus (F) ÷ rate"] }
        ]
      },
      terms: [
        { t: "AQ x SP", d: "Actual quantity at standard price: the bridge between the price and usage variances." },
        { t: "Standard quantity for actual output", d: "Actual output multiplied by the standard quantity per unit." },
        { t: "Standard hours", d: "Actual output multiplied by the standard hours per unit." }
      ],
      example: {
        scenario: "Pendle Ltd's standard is 4 kg of material a unit at $5 a kg. Material bought and used cost $41,280; the price variance was $1,720 (F) and the usage variance $3,000 (A).",
        steps: [
          "Price: AQ x $5 - $41,280 = +$1,720, so AQ x $5 = $43,000 and AQ = 8,600 kg.",
          "Actual price = $41,280 ÷ 8,600 = $4.80 a kg.",
          "Usage: (SQ - 8,600) x $5 = -$3,000, so SQ - 8,600 = -600 and SQ = 8,000 kg.",
          "Output = 8,000 kg ÷ 4 kg = 2,000 units.",
          "Check: (8,000 - 8,600) x $5 = $3,000 (A)."
        ],
        answer: "Pendle used 8,600 kg at $4.80 a kg to make 2,000 units."
      },
      traps: [
        { wrong: "Add every variance to the standard cost.", right: "An adverse variance raises actual cost; a favourable one lowers it." },
        { wrong: "Divide a usage variance by the actual price.", right: "Usage and efficiency variances are valued at standard price or rate." },
        { wrong: "Standard hours are the answer.", right: "Divide by the standard hours per unit when the question asks for output." },
        { wrong: "Use budgeted output to find standard usage.", right: "Standard usage is for actual output." }
      ],
      check: {
        q: "Budgeted fixed overhead was $40,000 and the expenditure variance was $2,000 adverse. What was actual fixed overhead?",
        options: ["$38,000", "$42,000", "$40,000"],
        answer: 1,
        why: "Spending above budget is adverse, so actual = $40,000 + $2,000 = $42,000."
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
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-02", o: "e2a", type: "mc", marks: 2, diff: 2,
      stem: "Bramwell Ltd uses standard absorption costing. Using the data below, what was its sales volume variance for the period?",
      table: { caption: "Bramwell Ltd", head: ["Item", "Figure"], rows: [["Budgeted sales", "10,000 units"], ["Actual sales", "9,200 units"], ["Standard selling price", "$60"], ["Standard variable cost", "$33"], ["Standard full production cost", "$45"]] },
      options: ["$21,600 adverse", "$12,000 favourable", "$48,000 adverse", "$12,000 adverse"],
      answer: 3,
      wrong: { 0: "800 x $27 values the units at standard contribution, which is the marginal costing basis.", 1: "Selling fewer units than budgeted lowers profit, so the variance is adverse.", 2: "800 x $60 values the units at standard selling price, which shows only the lost revenue." },
      why: "Under absorption costing the volume variance is valued at standard profit: $60 - $45 = $15. (9,200 - 10,000) x $15 = $12,000, adverse as fewer units were sold.",
      rev: ['solve', 'fact']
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
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-04", o: "e2a", type: "mc", marks: 2, diff: 1,
      stem: "A company uses standard marginal costing. At which figure per unit is its sales volume variance valued?",
      options: ["Standard contribution", "Standard profit", "Standard selling price", "Actual contribution"],
      answer: 0,
      wrong: { 1: "Standard profit per unit is the absorption costing basis, as it deducts fixed overhead.", 2: "Standard selling price would show the change in revenue, not the effect on profit.", 3: "Actual figures would bring price and cost changes into the volume variance." },
      why: "Marginal costing treats fixed overhead as a period cost, so a change in units sold changes profit by the standard contribution per unit.",
      rev: ['solve', 'fact']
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
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-06", o: "e2a", type: "mc", marks: 2, diff: 2,
      stem: "Corran Ltd budgeted to sell 3,000 units at a standard price of $50. It actually sold 3,300 units for $158,400. What was its sales price variance?",
      options: ["$6,000 adverse", "$6,600 adverse", "$8,400 favourable", "$6,600 favourable"],
      answer: 1,
      wrong: { 0: "(48 - 50) x 3,000 uses the budgeted units, but the price variance uses the units actually sold.", 2: "$158,400 - $150,000 compares actual revenue with budgeted revenue, mixing in the volume change.", 3: "The actual price of $48 is below standard, so the variance is adverse." },
      why: "Actual units at standard price = 3,300 x $50 = $165,000. $158,400 - $165,000 = $6,600, adverse because the actual price ($48) was below standard.",
      rev: ['solve', 'fact']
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
      rev: ['solve', 'fact']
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
      rev: ['solve', 'fact']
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
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-10", o: "e2a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct? (1) The sales price variance is calculated on the actual quantity sold. (2) Under absorption costing the sales volume variance is valued at the standard selling price.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: absorption costing values volume at standard profit per unit, not selling price.", 2: "Only statement 1 is correct; selling price would show revenue, not profit.", 3: "Statement 1 is correct: the price difference applies to the units actually sold." },
      why: "The price variance applies the price difference to actual units sold. Under absorption costing, the volume variance uses standard profit per unit.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-11", o: "e2a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a likely cause of a favourable sales price variance?",
      options: ["Strong demand allowed the list price to rise", "Fewer early-payment discounts were given", "A competitor's exit let prices firm up", "Heavy discounts were used to clear old stock"],
      answer: 3,
      wrong: { 0: "A higher list price raises the actual price above standard: favourable.", 1: "Fewer discounts mean a higher average price received: favourable.", 2: "Firmer prices mean a higher actual price than standard: favourable." },
      why: "A favourable sales price variance needs an actual price above standard. Heavy discounts push the price below standard, which is adverse.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-12", o: "e2a", type: "mc", marks: 2, diff: 3,
      stem: "Elvan Ltd uses marginal costing. It budgeted to sell 2,000 units at $120 each, with a standard contribution of $45 a unit. It actually sold 2,200 units for $257,400. What were its sales variances?",
      options: ["Price $6,000 (A); volume $9,000 (F)", "Price $6,600 (A); volume $24,000 (F)", "Price $6,600 (A); volume $9,000 (F)", "Price $6,600 (F); volume $9,000 (A)"],
      answer: 2,
      wrong: { 0: "The price variance here uses budgeted units (2,000 x $3) instead of the 2,200 actually sold.", 1: "The volume variance here is valued at the selling price ($120) instead of standard contribution.", 3: "The price received ($117) was below standard and more units were sold, so the directions are reversed." },
      why: "Price: $257,400 - 2,200 x $120 = $6,600 (A). Volume: (2,200 - 2,000) x $45 = $9,000 (F), at standard contribution under marginal costing.",
      rev: ['solve', 'fact']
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
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-14", o: "e2a", type: "match", marks: 2, diff: 1,
      stem: "Each variance is a difference (in units or in price) multiplied by another figure. Match each variance to that figure.",
      rows: ["Sales volume variance under absorption costing", "Sales volume variance under marginal costing", "Sales price variance"],
      cols: ["Standard profit per unit", "Standard contribution per unit", "Actual units sold"],
      answer: [0, 1, 2],
      why: "Volume variances multiply the units difference by standard profit (absorption) or standard contribution (marginal). The price variance multiplies the price difference by the actual units sold.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2a-15", o: "e2a", type: "mc", marks: 2, diff: 1,
      stem: "Gorsey Ltd sold 500 units more than budgeted, every one at the standard selling price. Which statement about its sales variances is correct?",
      options: ["Both sales variances are favourable", "There is a favourable volume variance only", "Volume is favourable, valued at selling price", "There are no sales variances at all"],
      answer: 1,
      wrong: { 0: "The price was exactly standard, so there is no price variance.", 2: "The volume variance is valued at standard profit or contribution, never at selling price.", 3: "Selling more units than budgeted does give a volume variance." },
      why: "With the actual price equal to standard there is no price variance. Selling 500 more units than budgeted gives a favourable sales volume variance.",
      rev: ['solve', 'fact']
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
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-02", o: "e2b", type: "mc", marks: 2, diff: 2,
      stem: "Ivybridge Ltd's standard is 3 kg of material a unit at $6 a kg. It budgeted to make 2,600 units but made 2,400, using 7,500 kg that cost $43,500. What was its materials usage variance?",
      options: ["$1,740 adverse", "$1,800 favourable", "$1,800 adverse", "$300 adverse"],
      answer: 2,
      wrong: { 0: "300 x $5.80 values the excess at the actual price; usage is valued at standard price.", 1: "This compares with the standard quantity for budgeted output (7,800 kg); usage is based on actual output.", 3: "$300 adverse is the total materials variance, not the usage variance." },
      why: "Standard quantity for actual output = 2,400 x 3 = 7,200 kg. (7,200 - 7,500) x $6 = $1,800, adverse as more was used than standard.",
      rev: ['solve', 'fact']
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
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-04", o: "e2b", type: "mc", marks: 2, diff: 1,
      stem: "At which price is the difference in quantity valued in the materials usage variance?",
      options: ["The actual price paid", "The budgeted average price", "The standard price", "The latest market price"],
      answer: 2,
      wrong: { 0: "Valuing at actual price would bring the price difference into the usage variance.", 1: "A budgeted average is not the standard price set on the cost card.", 3: "Variances compare with standards, not with current market prices." },
      why: "The usage variance is valued at standard price, so the price difference is kept wholly in the price variance.",
      rev: ['solve', 'fact']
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
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-06", o: "e2b", type: "mc", marks: 2, diff: 3,
      stem: "Kelso Ltd values its material inventory at standard cost. The standard price is $4.80 a kg. In March it bought 10,000 kg for $46,000 and used 9,200 kg. What was its materials price variance for March?",
      options: ["$1,840 favourable", "$2,000 adverse", "$160 favourable", "$2,000 favourable"],
      answer: 3,
      wrong: { 0: "9,200 x $0.20 uses the quantity used; with inventory at standard cost the price variance is taken on purchases.", 1: "The actual price ($4.60) was below standard, so the variance is favourable.", 2: "$160 is the price difference on only the 800 kg left in inventory." },
      why: "With inventory at standard cost, the price variance is calculated when material is bought: 10,000 x $4.80 = $48,000 less $46,000 = $2,000 (F).",
      rev: ['solve', 'fact']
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
      rev: ['solve', 'fact']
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
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-09", o: "e2b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct? (1) The materials usage variance compares actual usage with the standard quantity for budgeted output. (2) The materials price variance can be found as (standard price - actual price) x actual quantity.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: usage is compared with the standard quantity for actual output.", 2: "Statement 1 is wrong, as usage uses actual, not budgeted, output.", 3: "Statement 2 is correct: it is the per-unit form of the price variance." },
      why: "The standard quantity is always flexed to actual output. The price variance is the price difference per unit multiplied by the actual quantity.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-10", o: "e2b", type: "match", marks: 2, diff: 3,
      stem: "Using the data below for Morden Ltd, is each materials variance favourable or adverse?",
      table: { caption: "Morden Ltd: last month", head: ["Item", "Figure"], rows: [["Standard material per unit", "5 kg at $3 per kg"], ["Units made", "600"], ["Material bought and used", "3,100 kg"], ["Actual cost of material", "$8,990"]] },
      rows: ["Materials price variance", "Materials usage variance", "Materials total variance"],
      cols: ["Favourable", "Adverse"],
      answer: [0, 1, 0],
      why: "Price: 3,100 x $3 = $9,300 less $8,990 = $310 (F). Usage: (3,000 - 3,100) x $3 = $300 (A). Total: $9,000 - $8,990 = $10 (F).",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-11", o: "e2b", type: "mc", marks: 2, diff: 1,
      stem: "Norland Ltd's standard is 2.5 kg of material a unit. It budgeted to make 1,800 units, but made 1,640 units, using 4,250 kg. What standard quantity should its usage variance compare with the 4,250 kg used?",
      options: ["4,500 kg", "4,100 kg", "656 kg", "4,250 kg"],
      answer: 1,
      wrong: { 0: "1,800 x 2.5 is the standard for budgeted output; usage is judged against actual output.", 2: "1,640 ÷ 2.5 divides by the standard instead of multiplying.", 3: "4,250 kg is the actual quantity, which is compared with the standard, not used as it." },
      why: "The standard quantity for actual output = 1,640 units x 2.5 kg = 4,100 kg.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-12", o: "e2b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT needed to calculate the materials usage variance?",
      options: ["The standard price per kg", "The actual quantity used", "The actual price paid per kg", "The standard quantity for actual output"],
      answer: 2,
      wrong: { 0: "The quantity difference is valued at the standard price, so it is needed.", 1: "The actual quantity used is compared with the standard quantity.", 3: "The standard quantity for actual output is the benchmark for usage." },
      why: "Usage variance = (standard quantity for actual output - actual quantity used) x standard price. The actual price belongs only in the price variance.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-13", o: "e2b", type: "mc", marks: 2, diff: 2,
      stem: "Oakhurst Ltd's standard material cost is 6 kg at $3.50 a kg, $21 a unit. It budgeted to make 1,000 units but made 900, using 5,500 kg that cost $19,600. What was its materials total variance?",
      options: ["$1,400 favourable", "$350 adverse", "$700 favourable", "$700 adverse"],
      answer: 3,
      wrong: { 0: "$21,000 - $19,600 uses the standard cost of budgeted output; the total variance flexes to actual output.", 1: "$350 adverse is only the price variance (or only the usage variance), not the total.", 2: "The actual cost exceeds the standard cost of actual output, so the variance is adverse." },
      why: "Standard cost of actual output = 900 x $21 = $18,900. $18,900 - $19,600 = $700 (A). It is made up of price $350 (A) and usage $350 (A).",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-14", o: "e2b", type: "mc", marks: 2, diff: 2,
      stem: "When is the materials price variance calculated on the quantity purchased rather than the quantity used?",
      options: ["When inventory is held at standard cost", "When inventory is held at actual cost", "When the usage variance is adverse", "When output is below the budgeted level"],
      answer: 0,
      wrong: { 1: "With inventory at actual cost, the price difference stays in inventory until the material is used.", 2: "The direction of the usage variance has no bearing on when price is measured.", 3: "The output level affects the standard quantity, not when the price variance is taken." },
      why: "Holding inventory at standard cost means every kg bought is recorded at standard price at once, so the whole price difference arises on purchase.",
      rev: ['solve', 'fact']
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
      rev: ['solve', 'fact']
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
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-02", o: "e2c", type: "mc", marks: 2, diff: 2,
      stem: "Using the data below for Redcliffe Ltd, what was its labour efficiency variance?",
      table: { caption: "Redcliffe Ltd: last month", head: ["Item", "Figure"], rows: [["Standard labour per unit", "3 hours at $14"], ["Units made", "1,000"], ["Hours paid", "3,250"], ["Idle hours (included in hours paid)", "120"], ["Actual labour cost", "$46,800"]] },
      options: ["$3,500 adverse", "$1,872 adverse", "$1,680 adverse", "$1,820 adverse"],
      answer: 3,
      wrong: { 0: "250 x $14 uses the hours paid; efficiency uses hours worked, as idle hours have their own variance.", 1: "130 x $14.40 values the hours at the actual rate; efficiency is valued at the standard rate.", 2: "120 x $14 is the idle time variance." },
      why: "Hours worked = 3,250 - 120 = 3,130; standard hours = 1,000 x 3 = 3,000. (3,000 - 3,130) x $14 = $1,820, adverse.",
      rev: ['solve', 'fact']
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
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-04", o: "e2c", type: "mc", marks: 2, diff: 1,
      stem: "Tamar Ltd's standard includes no idle time. What can be said about its idle time variance?",
      options: ["It is always favourable", "It is always adverse", "It may be adverse or favourable", "It is part of the rate variance"],
      answer: 1,
      wrong: { 0: "Idle time is paid with nothing made, so it can only reduce profit.", 2: "With no idle time in the standard, any idle hours are worse than standard: only adverse.", 3: "The rate variance covers the price paid per hour; idle time is a separate variance." },
      why: "Idle time is time paid for in which no output is produced. If the standard allows none, any idle time is worse than standard, so the variance is adverse.",
      rev: ['solve', 'fact']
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
      rev: ['solve', 'fact']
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
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-07", o: "e2c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct? (1) The labour rate variance is calculated on the hours paid. (2) The labour efficiency variance is calculated on the hours paid, including idle hours.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: efficiency uses hours worked, excluding idle hours.", 2: "Statement 2 is wrong, as idle hours have their own variance.", 3: "Statement 1 is correct: each hour paid was paid at the actual rate." },
      why: "The rate variance applies to every hour paid. The efficiency variance compares standard hours with hours worked, so idle time is not counted twice.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-08", o: "e2c", type: "mr", marks: 2, diff: 2,
      stem: "Ystrad Ltd records idle time as a separate variance, apart from labour efficiency. Which TWO of the following would be shown in its idle time variance?",
      options: [
        "Workers waiting while a broken machine was repaired",
        "Paid hours lost when a material delivery was late",
        "Less skilled workers taking longer than standard",
        "Overtime worked at a premium rate",
        "Poor quality material that is slow to work with"
      ],
      answer: [0, 1],
      wrong: { 2: "Slower working raises the hours worked: an adverse efficiency variance.", 3: "An overtime premium raises the rate paid: an adverse rate variance.", 4: "Hard-to-work material slows the hours worked, so it shows in efficiency." },
      why: "Idle time is paid time in which no work can be done, such as waiting for a repair or for material. Slow working during productive hours belongs in efficiency.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-09", o: "e2c", type: "match", marks: 2, diff: 3,
      stem: "Using the data below for Vale Ltd, is each labour variance favourable or adverse?",
      table: { caption: "Vale Ltd: last month", head: ["Item", "Figure"], rows: [["Standard labour per unit", "4 hours at $10"], ["Units made", "500"], ["Hours paid", "2,050"], ["Idle hours (included in hours paid)", "30"], ["Actual labour cost", "$19,475"]] },
      rows: ["Labour rate variance", "Idle time variance", "Labour efficiency variance", "Labour total variance"],
      cols: ["Favourable", "Adverse"],
      answer: [0, 1, 1, 0],
      why: "Rate: 2,050 x $10 = $20,500 less $19,475 = $1,025 (F). Idle: 30 x $10 = $300 (A). Efficiency: (2,000 - 2,020) x $10 = $200 (A). Total: $20,000 - $19,475 = $525 (F).",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-10", o: "e2c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following would NOT cause an adverse labour rate variance?",
      options: ["An overtime premium higher than planned", "A pay rise not allowed for in the standard", "Using trainees on a lower rate of pay", "Using senior staff on a higher grade of pay"],
      answer: 2,
      wrong: { 0: "A higher overtime premium raises the average rate paid: adverse.", 1: "An unplanned pay rise means paying above the standard rate: adverse.", 3: "Higher-graded staff cost more per hour than standard: adverse." },
      why: "An adverse rate variance needs a rate paid above standard. Trainees on lower pay lower the rate, giving a favourable rate variance (though efficiency may suffer).",
      rev: ['solve', 'fact']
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
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-12", o: "e2c", type: "mc", marks: 2, diff: 2,
      stem: "Yardley Ltd's standard labour rate is $13 an hour. It paid for 4,400 hours, of which 200 were idle, at a total cost of $57,860. What was its labour rate variance?",
      options: ["$660 favourable", "$3,260 adverse", "$660 adverse", "$2,600 adverse"],
      answer: 2,
      wrong: { 0: "The actual cost is above the hours paid at standard rate, so the variance is adverse.", 1: "4,200 x $13 uses hours worked; the rate variance uses every hour paid, idle ones included.", 3: "200 x $13 is the idle time variance." },
      why: "Hours paid at standard rate = 4,400 x $13 = $57,200. $57,200 - $57,860 = $660, adverse.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-13", o: "e2c", type: "match", marks: 2, diff: 1,
      stem: "Match each labour variance to the hours it is calculated on.",
      rows: ["Labour rate variance", "Idle time variance", "Labour efficiency variance"],
      cols: ["Hours paid", "Idle hours", "Hours worked"],
      answer: [0, 1, 2],
      why: "Rate applies to every hour paid; idle time to the idle hours; efficiency compares the hours worked with the standard hours for actual output.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-14", o: "e2c", type: "mc", marks: 2, diff: 2,
      stem: "Zennor Ltd's standard is 0.4 hours of labour a unit at $20 an hour. It budgeted to make 6,000 units but made 6,250. Its workers worked 2,560 hours, with no idle time, at a cost of $52,480. What was its labour efficiency variance?",
      options: ["$3,200 adverse", "$1,200 adverse", "$1,230 adverse", "$1,200 favourable"],
      answer: 1,
      wrong: { 0: "This compares with the standard hours for budgeted output (2,400); efficiency uses actual output.", 2: "60 x $20.50 values the hours at the actual rate; efficiency is at the standard rate.", 3: "More hours were worked than the standard allows, so the variance is adverse." },
      why: "Standard hours for actual output = 6,250 x 0.4 = 2,500. (2,500 - 2,560) x $20 = $1,200, adverse.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-15", o: "e2c", type: "mc", marks: 2, diff: 1,
      stem: "During a power cut, Abbotsford Ltd's workers were paid for 80 hours in which they could do no work. The standard includes no idle time. How should this be shown in its labour variances?",
      options: ["As part of an adverse efficiency variance", "As an adverse rate variance", "As an adverse idle time variance", "As no variance, as the workers were paid"],
      answer: 2,
      wrong: { 0: "Efficiency uses hours worked; idle hours are taken out of it and shown separately.", 1: "The rate variance concerns the price paid per hour, not hours lost.", 3: "Paid hours with no output are a cost against standard, so a variance arises." },
      why: "Paid hours in which no work is done give an idle time variance: 80 hours x the standard rate, adverse.",
      rev: ['solve', 'fact']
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
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-02", o: "e2d", type: "mc", marks: 2, diff: 2,
      stem: "Using the data below for Calder Ltd, what was its variable overhead efficiency variance?",
      table: { caption: "Calder Ltd: last month", head: ["Item", "Figure"], rows: [["Standard labour per unit", "1.5 hours at $15"], ["Standard variable overhead", "$6 per labour hour"], ["Units made", "2,000"], ["Hours paid", "3,260"], ["Hours worked", "3,180"]] },
      options: ["$1,080 adverse", "$1,560 adverse", "$1,080 favourable", "$2,700 adverse"],
      answer: 0,
      wrong: { 1: "260 x $6 uses hours paid; variable overhead efficiency uses hours worked.", 2: "More hours were worked than standard, so the variance is adverse.", 3: "180 x $15 is the labour efficiency variance, valued at the labour rate." },
      why: "Standard hours = 2,000 x 1.5 = 3,000. (3,000 - 3,180) x $6 = $1,080, adverse.",
      rev: ['solve', 'fact']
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
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-04", o: "e2d", type: "mc", marks: 2, diff: 1,
      stem: "Variable overhead is absorbed on labour hours. Which hours are multiplied by the standard rate in the variable overhead expenditure variance?",
      options: ["Hours paid", "Budgeted hours", "Standard hours for actual output", "Hours worked"],
      answer: 3,
      wrong: { 0: "Hours paid include idle time, in which no variable overhead is assumed to arise.", 1: "Budgeted hours are not flexed to what actually happened.", 2: "Standard hours for actual output belong in the efficiency variance and the total." },
      why: "Expenditure compares what the hours actually worked should have cost at the standard rate with what was spent. Idle hours incur no variable overhead.",
      rev: ['solve', 'fact']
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
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-06", o: "e2d", type: "mc", marks: 2, diff: 2,
      stem: "Eskdale Ltd's standard variable overhead rate is $3.50 per labour hour. Last month workers were paid for 5,000 hours, of which 200 were idle. Variable overhead cost $17,100. What was its variable overhead expenditure variance?",
      options: ["$400 favourable", "$300 favourable", "$300 adverse", "$700 adverse"],
      answer: 2,
      wrong: { 0: "5,000 x $3.50 uses hours paid; expenditure uses hours worked.", 1: "The actual cost is above the allowance for hours worked, so it is adverse.", 3: "This values the 200 idle hours at the overhead rate as if they were a variance; idle time incurs no variable overhead." },
      why: "Hours worked = 5,000 - 200 = 4,800. 4,800 x $3.50 = $16,800. $16,800 - $17,100 = $300, adverse.",
      rev: ['solve', 'fact']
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
      rev: ['solve', 'fact']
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
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-09", o: "e2d", type: "match", marks: 2, diff: 3,
      stem: "Using the data below for Garth Ltd, is each variable overhead variance favourable or adverse?",
      table: { caption: "Garth Ltd: last month", head: ["Item", "Figure"], rows: [["Standard variable overhead per unit", "2 hours at $4.50"], ["Units made", "1,200"], ["Hours worked", "2,350"], ["Actual variable overhead", "$11,045"]] },
      rows: ["Expenditure variance", "Efficiency variance", "Total variance"],
      cols: ["Favourable", "Adverse"],
      answer: [1, 0, 1],
      why: "Expenditure: 2,350 x $4.50 = $10,575 less $11,045 = $470 (A). Efficiency: (2,400 - 2,350) x $4.50 = $225 (F). Total: $10,800 - $11,045 = $245 (A).",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-10", o: "e2d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements is/are correct? (1) When variable overhead varies with labour hours, its efficiency variance has the same cause as the labour efficiency variance. (2) Idle hours are valued at the standard variable overhead rate and shown as an adverse variable overhead variance.",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: variable overhead is assumed not to arise in idle time.", 2: "Statement 2 is wrong, so only statement 1 is correct.", 3: "Statement 1 is correct: extra hours worked cause both variances." },
      why: "If overhead follows labour hours, working more or fewer hours than standard drives both efficiency variances. No variable overhead is assumed in idle time, so it gives no overhead variance.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-11", o: "e2d", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following would NOT cause an adverse variable overhead expenditure variance?",
      options: ["A rise in the power tariff", "More consumables used per hour worked", "Workers taking longer than standard", "Higher pay for indirect staff paid hourly"],
      answer: 2,
      wrong: { 0: "Dearer power raises overhead per hour worked: adverse expenditure.", 1: "More spending per hour worked than standard is an adverse expenditure variance.", 3: "Dearer indirect labour raises the overhead cost per hour: adverse expenditure." },
      why: "Expenditure measures spending per hour worked against the standard rate. Working slowly adds hours, which shows in the efficiency variance.",
      rev: ['solve', 'fact']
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
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-13", o: "e2d", type: "mc", marks: 2, diff: 3,
      stem: "Islay Ltd absorbs variable overhead at $5 per labour hour. Its standard labour rate is $16 an hour. Last month the labour efficiency variance was $2,400 adverse, and there were also 40 idle hours. What was its variable overhead efficiency variance?",
      options: ["$2,400 adverse", "$750 adverse", "$950 adverse", "$750 favourable"],
      answer: 1,
      wrong: { 0: "This repeats the labour figure; the same hours are valued at the overhead rate.", 2: "190 x $5 adds the idle hours; efficiency uses hours worked, and idle time has no overhead variance.", 3: "Labour efficiency was adverse, so the same extra hours make overhead efficiency adverse too." },
      why: "Extra hours worked = $2,400 ÷ $16 = 150. The overhead efficiency variance = 150 x $5 = $750, adverse like the labour one.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-14", o: "e2d", type: "mc", marks: 2, diff: 2,
      stem: "Jedburgh Ltd absorbs its variable overhead on machine hours. What does its variable overhead efficiency variance compare?",
      options: ["Standard and actual labour hours", "Budgeted and actual machine hours", "Standard machine hours for actual output and actual machine hours", "Labour hours paid and labour hours worked"],
      answer: 2,
      wrong: { 0: "Labour hours drive the overhead only when it is absorbed on labour hours.", 1: "Budgeted hours are not flexed to actual output.", 3: "That difference is idle time, a labour matter." },
      why: "The efficiency variance uses the absorption base. With machine hours, it values the gap between standard machine hours for actual output and actual machine hours at the standard rate.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-15", o: "e2d", type: "match", marks: 2, diff: 1,
      stem: "Match each variable overhead variance to how it is calculated.",
      rows: ["Expenditure variance", "Efficiency variance", "Total variance"],
      cols: ["Hours worked x standard rate, less actual cost", "(Standard hours - hours worked) x standard rate", "Standard cost of actual output, less actual cost"],
      answer: [0, 1, 2],
      why: "Expenditure measures spending on the hours worked, efficiency the hours gap at standard rate, and the total compares the flexed standard cost with actual cost.",
      rev: ['solve', 'fact']
    },
    // e2e: fixed overhead variances
    {
      id: "e2e-01", o: "e2e", type: "num", marks: 2, diff: 1,
      stem: "Ardgay Ltd budgeted fixed production overhead of $84,000 for the month and spent $87,350. What is the size of the fixed overhead expenditure variance? Give your answer to the nearest $.",
      answer: { value: 3350, dp: 0, unit: "$" },
      steps: [
        "Expenditure variance = budgeted fixed overhead - actual fixed overhead.",
        "$84,000 - $87,350 = -$3,350, so the size is $3,350 (adverse, as spending exceeded budget)."
      ],
      why: "The fixed overhead expenditure variance compares the original budget with actual spending; fixed overhead is not flexed for output.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-02", o: "e2e", type: "match", marks: 2, diff: 2,
      stem: "Glenmore Ltd absorbs fixed overhead at $10 a unit, from a budget of $50,000 for 5,000 units. It made 5,400 units and spent $52,000 on fixed overhead. Is each variance favourable or adverse?",
      rows: ["Fixed overhead expenditure variance", "Fixed overhead volume variance", "Fixed overhead total variance"],
      cols: ["Favourable", "Adverse"],
      answer: [1, 0, 0],
      why: "Expenditure: $50,000 - $52,000 = $2,000 (A). Volume: (5,400 - 5,000) x $10 = $4,000 (F). Total: absorbed $54,000 - $52,000 = $2,000 (F), which is $4,000 (F) less $2,000 (A).",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-03", o: "e2e", type: "mc", marks: 2, diff: 2,
      stem: "Ardley Ltd budgeted to make 12,000 units with fixed overhead of $180,000. It made 11,200 units and fixed overhead was $176,000. What is the fixed overhead volume variance?",
      options: ["$8,000 adverse", "$12,000 favourable", "$4,000 favourable", "$12,000 adverse"],
      answer: 3,
      wrong: {
        0: "This is the total variance: absorbed $168,000 less actual $176,000.",
        1: "Output fell 800 units short of budget, so less overhead was absorbed: the variance is adverse.",
        2: "This is the expenditure variance: $180,000 - $176,000."
      },
      why: "Rate = $180,000 ÷ 12,000 = $15 a unit. Volume variance = (11,200 - 12,000) x $15 = $12,000 adverse, as output was below budget.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-04", o: "e2e", type: "num", marks: 2, diff: 2,
      stem: "Glenluce Ltd budgets fixed overhead of $144,000 for 6,000 units, each taking 3 standard hours, and absorbs it on labour hours. It made 5,800 units and spent $141,500 on fixed overhead. What is the size of the fixed overhead total variance? Give your answer to the nearest $.",
      answer: { value: 2300, dp: 0, unit: "$" },
      steps: [
        "Budgeted hours = 6,000 x 3 = 18,000; rate = $144,000 ÷ 18,000 = $8 an hour, or $24 a unit.",
        "Overhead absorbed = 5,800 x $24 = $139,200.",
        "Total variance = $139,200 - $141,500 = -$2,300, so the size is $2,300 (adverse: under-absorbed)."
      ],
      why: "The total variance is overhead absorbed by actual output at the standard rate less actual overhead, the under- or over-absorption.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-05", o: "e2e", type: "num", marks: 2, diff: 2,
      stem: "Lairg Products budgets fixed overhead of $100,000 for 5,000 units at 4 standard hours each, absorbed on labour hours. It made 5,200 units in 21,300 hours. What is the size of the fixed overhead capacity variance? Give your answer to the nearest $.",
      answer: { value: 6500, dp: 0, unit: "$" },
      steps: [
        "Budgeted hours = 5,000 x 4 = 20,000; rate = $100,000 ÷ 20,000 = $5 an hour.",
        "Capacity variance = (actual hours - budgeted hours) x rate = (21,300 - 20,000) x $5.",
        "= $6,500 (favourable, as more hours were worked than budgeted)."
      ],
      why: "The capacity variance values the difference between actual hours worked and budgeted hours at the standard fixed overhead rate per hour.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-06", o: "e2e", type: "num", marks: 2, diff: 2,
      stem: "Durness Castings absorbs fixed overhead at $12 a standard labour hour; each unit should take 2.5 hours. It made 3,000 units in 7,800 hours. What is the size of the fixed overhead efficiency variance? Give your answer to the nearest $.",
      answer: { value: 3600, dp: 0, unit: "$" },
      steps: [
        "Standard hours for actual output = 3,000 x 2.5 = 7,500.",
        "Efficiency variance = (standard hours - actual hours) x rate = (7,500 - 7,800) x $12.",
        "= -$3,600, so the size is $3,600 (adverse, as the work took longer than standard)."
      ],
      why: "The efficiency variance compares the standard hours for the output made with the hours actually worked, valued at the fixed overhead rate per hour.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-07", o: "e2e", type: "mc", marks: 2, diff: 1,
      stem: "Kilbride Ltd uses standard marginal costing. Which fixed overhead variance or variances will its operating statement show?",
      options: ["Expenditure only", "Expenditure and volume", "Volume only", "Expenditure, capacity and efficiency"],
      answer: 0,
      wrong: {
        1: "The volume variance arises only when fixed overhead is absorbed into units, as in absorption costing.",
        2: "Marginal costing absorbs no fixed overhead, so there is no volume variance at all.",
        3: "Capacity and efficiency split the volume variance, which does not arise in marginal costing."
      },
      why: "Under marginal costing fixed overhead is a period cost, not absorbed into units, so the only fixed overhead variance is budgeted less actual spending.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-08", o: "e2e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about the fixed overhead volume variance are correct?",
      options: [
        "It equals the capacity variance plus the efficiency variance",
        "It compares actual fixed overhead with budgeted fixed overhead",
        "It arises under standard marginal costing",
        "It is valued at the standard fixed overhead absorption rate",
        "It is favourable when actual output is below budget"
      ],
      answer: [0, 3],
      wrong: {
        1: "That comparison is the expenditure variance.",
        2: "Marginal costing absorbs no fixed overhead, so no volume variance arises.",
        4: "Output below budget absorbs less overhead, so the volume variance is adverse."
      },
      why: "The volume variance values the difference between actual and budgeted output at the standard absorption rate, and splits into capacity and efficiency variances.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-09", o: "e2e", type: "match", marks: 2, diff: 2,
      stem: "Match each calculation to the fixed overhead variance it gives.",
      rows: ["Budgeted fixed overhead less actual fixed overhead", "(Actual hours - budgeted hours) x rate per hour", "(Standard hours for actual output - actual hours) x rate per hour", "(Actual output - budgeted output) x rate per unit"],
      cols: ["Expenditure", "Volume", "Capacity", "Efficiency"],
      answer: [0, 2, 3, 1],
      why: "Expenditure compares budget with spending; capacity compares hours worked with budget; efficiency compares standard with actual hours; volume compares actual with budgeted output.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-10", o: "e2e", type: "mc", marks: 2, diff: 1,
      stem: "In standard absorption costing, the fixed overhead total variance equals which of the following?",
      options: [
        "The expenditure variance plus the capacity variance",
        "Budgeted fixed overhead less actual fixed overhead",
        "The under- or over-absorbed fixed overhead",
        "The volume variance less the efficiency variance"
      ],
      answer: 2,
      wrong: {
        0: "This leaves out the efficiency variance, which is part of the volume variance.",
        1: "This is the expenditure variance only.",
        3: "Volume less efficiency is the capacity variance."
      },
      why: "The total variance is overhead absorbed less overhead incurred, which is exactly the under- or over-absorption for the period.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-11", o: "e2e", type: "mc", marks: 2, diff: 2,
      stem: "Lomond Ltd's fixed overhead expenditure variance is $2,500 adverse and its fixed overhead volume variance is $4,000 favourable. What is its fixed overhead total variance?",
      options: ["$6,500 favourable", "$1,500 adverse", "$6,500 adverse", "$1,500 favourable"],
      answer: 3,
      wrong: {
        0: "This adds the two sizes, ignoring that the expenditure variance is adverse.",
        1: "The favourable volume variance is larger, so the net figure is favourable.",
        2: "This adds the sizes and treats both as adverse."
      },
      why: "Total = expenditure + volume, netting directions: $4,000 (F) - $2,500 (A) = $1,500 favourable.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-12", o: "e2e", type: "mc", marks: 2, diff: 2,
      stem: "What does an adverse fixed overhead capacity variance show?",
      options: [
        "More was spent on fixed overhead than the budget allowed",
        "Fewer hours were worked than budgeted, so less overhead was absorbed",
        "The hours worked were more than the standard for the output",
        "Output was higher than the budgeted output for the period"
      ],
      answer: 1,
      wrong: {
        0: "That is an adverse expenditure variance.",
        2: "Taking longer than standard is an adverse efficiency variance.",
        3: "Higher output than budget gives a favourable volume variance."
      },
      why: "The capacity variance compares actual hours worked with budgeted hours. Working fewer hours uses less capacity and absorbs less overhead: adverse.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-13", o: "e2e", type: "num", marks: 2, diff: 2,
      stem: "Morven Ltd budgets fixed overhead of $96,000 for 8,000 units, each taking 1.5 standard hours. It made 8,450 units. What is the size of the fixed overhead volume variance? Give your answer to the nearest $.",
      answer: { value: 5400, dp: 0, unit: "$" },
      steps: [
        "Standard fixed overhead per unit = $96,000 ÷ 8,000 = $12.",
        "Volume variance = (actual output - budgeted output) x $12 = (8,450 - 8,000) x $12.",
        "= $5,400 (favourable, as output was above budget)."
      ],
      why: "The volume variance values the difference between actual and budgeted output at the standard fixed overhead per unit; the hours per unit are not needed.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-14", o: "e2e", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about fixed overhead variances true or false?",
      rows: [
        "An adverse expenditure variance means actual fixed overhead exceeded budget",
        "A favourable efficiency variance means fixed overhead spending was below budget",
        "The capacity and efficiency variances together make up the volume variance",
        "The expenditure variance changes with the level of output achieved"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Expenditure compares budgeted and actual spending and ignores output. Efficiency is about hours against standard, not spending. Capacity plus efficiency equals volume.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-15", o: "e2e", type: "mc", marks: 2, diff: 3,
      stem: "Nairn Ltd budgets fixed overhead of $160,000 for 4,000 units at 5 standard hours each, absorbed on labour hours. It made 3,800 units in 19,400 hours. What is the fixed overhead capacity variance?",
      options: ["$3,200 adverse", "$8,000 adverse", "$4,800 adverse", "$4,800 favourable"],
      answer: 2,
      wrong: {
        0: "This is the efficiency variance: (19,000 - 19,400) x $8.",
        1: "This is the volume variance: (3,800 - 4,000) x $40.",
        3: "Fewer hours were worked than budgeted, so the variance is adverse."
      },
      why: "Rate = $160,000 ÷ 20,000 hours = $8 an hour. Capacity = (19,400 - 20,000) x $8 = $4,800 adverse.",
      rev: ['solve', 'fact']
    },

    // e2f: interpreting variances and their interrelationships
    {
      id: "e2f-01", o: "e2f", type: "mc", marks: 2, diff: 1,
      stem: "Ottery Ltd's buyer switched to a cheaper, lower-grade fabric. Which pair of material variances is most likely?",
      options: ["Price adverse, usage favourable", "Price favourable, usage favourable", "Price adverse, usage adverse", "Price favourable, usage adverse"],
      answer: 3,
      wrong: {
        0: "Cheaper fabric lowers the price paid, so the price variance is favourable.",
        1: "Lower-grade fabric usually means more waste, so usage is adverse.",
        2: "Paying less per metre cannot make the price variance adverse."
      },
      why: "Buying cheaper gives a favourable price variance, but lower quality tends to cause more waste and rejects, making the usage variance adverse.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-02", o: "e2f", type: "mc", marks: 2, diff: 2,
      stem: "Hollin Ltd's labour rate variance is adverse and its labour efficiency variance is favourable. Which single cause best explains both?",
      options: [
        "More experienced, better-paid staff did the work",
        "A pay rise was agreed after the standards were set",
        "Poor-quality material slowed the workforce down",
        "Production was lower than budgeted this month"
      ],
      answer: 0,
      wrong: {
        1: "A pay rise explains the adverse rate variance but not the faster working.",
        2: "Poor material would make the efficiency variance adverse, not favourable.",
        3: "Efficiency is measured against the standard hours for actual output, so lower output alone does not cause it."
      },
      why: "Skilled staff cost more per hour (rate adverse) but work faster than standard (efficiency favourable): one cause moving two variances in opposite directions.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-03", o: "e2f", type: "mr", marks: 2, diff: 2,
      stem: "Inchmore Ltd absorbs both variable and fixed production overhead on labour hours worked, and there was no idle time. Its labour efficiency variance is adverse. Which TWO other variances must also be adverse?",
      options: ["Variable overhead efficiency", "Variable overhead expenditure", "Fixed overhead expenditure", "Fixed overhead efficiency", "Material price"],
      answer: [0, 3],
      wrong: {
        1: "Variable overhead expenditure depends on spending per hour, not on how many hours were worked against standard.",
        2: "Fixed overhead expenditure compares budgeted with actual spending and is not linked to labour hours.",
        4: "Material price depends on what was paid per kilogram, not on labour hours."
      },
      why: "Each efficiency variance compares standard hours with the same actual hours. If labour took longer than standard, both overhead efficiency variances are adverse too.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-04", o: "e2f", type: "mc", marks: 2, diff: 1,
      stem: "Pennard Ltd cut its selling price by 10% to win business from a rival. Which pair of sales variances is most likely?",
      options: ["Price favourable, volume adverse", "Price adverse, volume favourable", "Price adverse, volume adverse", "Price favourable, volume favourable"],
      answer: 1,
      wrong: {
        0: "A lower price than standard gives an adverse sales price variance.",
        2: "The price cut was meant to win sales, so volume is more likely favourable.",
        3: "Selling below standard price cannot give a favourable price variance."
      },
      why: "Selling below the standard price is adverse on price, but the lower price should attract more customers, so the sales volume variance is likely favourable.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-05", o: "e2f", type: "match", marks: 2, diff: 2,
      stem: "Which variance is each event most directly likely to cause?",
      rows: ["A pay award agreed after the standards were set", "A supplier raised its price list", "Trainees take longer to finish each unit", "A new cutting machine reduces offcuts"],
      cols: ["Material price", "Material usage", "Labour rate", "Labour efficiency"],
      answer: [2, 0, 3, 1],
      why: "Pay rates drive the labour rate variance, supplier prices the material price variance, speed of work the labour efficiency variance, and waste the material usage variance.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-06", o: "e2f", type: "mc", marks: 2, diff: 1,
      stem: "Which statement about a favourable variance is correct?",
      options: [
        "It always shows good performance by the manager responsible",
        "It should never be investigated, as it adds to profit",
        "It may hide a problem elsewhere, such as poor quality",
        "It proves that the standard was set too high to reach"
      ],
      answer: 2,
      wrong: {
        0: "It may come from luck, an easy standard or a decision that hurt another area.",
        1: "Significant favourable variances are investigated too, as they may reveal a loose standard or a quality cut.",
        3: "It may come from real improvement, not only from a badly set standard."
      },
      why: "Variances are interdependent: a favourable variance, such as a cheap purchase, can cause adverse variances elsewhere, so it is not good news by itself.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-07", o: "e2f", type: "mc", marks: 2, diff: 2,
      stem: "At Scourie Ltd the buyer has been praised for a large favourable material price variance, while the production manager is blamed for an adverse usage variance caused by the poor material bought. What does this show?",
      options: [
        "Usage variances are always the production manager's responsibility",
        "One decision can cause both variances, so the buyer shares the usage cost",
        "The price variance should be ignored, as it is outside production",
        "The standard price should be lowered to remove the variance"
      ],
      answer: 1,
      wrong: {
        0: "Here the cause lies in purchasing, so blaming production alone is unfair.",
        2: "The price saving is real and must be set against the extra usage.",
        3: "Nothing suggests the standard is out of date; the cause was a buying decision."
      },
      why: "Interdependence: the buyer's choice produced both the favourable price variance and the adverse usage variance, so performance should be judged on the net effect.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-08", o: "e2f", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about interpreting variances true or false?",
      rows: [
        "An adverse sales volume variance may be caused by raising the selling price",
        "A favourable material price variance always means the buyer negotiated well",
        "An out-of-date standard can cause a variance with no change in performance",
        "Variances in different departments are always independent of one another"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "A higher price can lose sales. A price variance may come from a general market fall or a lower grade. An old standard misstates the target. Variances are often interdependent.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-09", o: "e2f", type: "mc", marks: 2, diff: 2,
      stem: "A strike at Redcastle Ltd stopped production for three days. Which fixed overhead variance is it most likely to make adverse?",
      options: ["Expenditure", "Efficiency", "Capacity", "Total only"],
      answer: 2,
      wrong: {
        0: "Fixed costs such as rent are still paid at the budgeted amount; spending does not change.",
        1: "Efficiency compares hours worked with standard hours for the output; the hours not worked are not in it.",
        3: "The total is affected, but through the capacity variance, which is part of it."
      },
      why: "The strike cut the hours worked below budget, so less overhead was absorbed: an adverse capacity variance.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-10", o: "e2f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following could explain an adverse material usage variance?",
      options: [
        "A supplier gave a bulk purchase discount",
        "Lower-grade material was bought",
        "Output was lower than budgeted",
        "Inexperienced staff wasted material",
        "The market price of the material rose"
      ],
      answer: [1, 3],
      wrong: {
        0: "A discount lowers the price paid: a favourable price variance.",
        2: "Usage is compared with the standard for actual output, so output alone does not cause it.",
        4: "A market price rise affects the price variance, not the quantity used."
      },
      why: "Usage variances come from the quantity used for the output: poor material and untrained staff both raise waste.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-11", o: "e2f", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. (1) A favourable labour rate variance may lead to an adverse labour efficiency variance. (2) An adverse sales price variance may lead to a favourable sales volume variance. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: {
        0: "Statement 2 is also correct: a lower price can win more sales.",
        1: "Statement 1 is also correct: cheaper, less skilled staff may work more slowly.",
        3: "Both describe common links between variances."
      },
      why: "Cheaper labour may be less skilled and slower, and a lower price may raise sales. Both are examples of interdependent variances.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-12", o: "e2f", type: "mc", marks: 2, diff: 2,
      stem: "Tobermory Ltd reports an adverse fixed overhead volume variance of $9,000. What does it mean?",
      options: [
        "Output was below budget, so $9,000 less overhead was absorbed",
        "Fixed overhead cost $9,000 more than budgeted",
        "$9,000 more cash was paid out because of lower output",
        "Contribution fell by $9,000 because fewer units were sold"
      ],
      answer: 0,
      wrong: {
        1: "Overspending is shown by the expenditure variance.",
        2: "The volume variance is an absorption effect, not a cash payment.",
        3: "A fall in contribution from lower sales is the sales volume variance."
      },
      why: "The volume variance shows that producing less than budget absorbed less fixed overhead. It does not measure any change in what was spent.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-13", o: "e2f", type: "mc", marks: 2, diff: 3,
      stem: "Tarbet Ltd bought cheaper aluminium. It caused these variances: material price $4,000 (F), material usage $6,500 (A) and labour efficiency $1,800 (A). What was the net effect on profit of buying the cheaper aluminium?",
      options: ["$2,500 adverse", "$12,300 adverse", "$4,300 adverse", "$8,300 adverse"],
      answer: 2,
      wrong: {
        0: "This leaves out the labour efficiency variance the aluminium also caused.",
        1: "This adds all three sizes, treating the favourable price variance as adverse.",
        3: "This adds the two adverse variances and ignores the price saving."
      },
      why: "Net effect = $4,000 (F) - $6,500 (A) - $1,800 (A) = $4,300 adverse. The saving on price was outweighed by the extra cost it caused.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-14", o: "e2f", type: "match", marks: 2, diff: 1,
      stem: "At Lymm Ltd the human resources manager agrees all pay rates, the sales manager sets selling prices, the purchasing manager chooses suppliers and the production manager runs the shop floor. Which manager is responsible for each variance?",
      rows: ["Labour rate", "Sales price", "Material price", "Labour efficiency"],
      cols: ["Purchasing manager", "Production manager", "Sales manager", "Human resources manager"],
      answer: [3, 2, 0, 1],
      why: "Responsibility follows control: at Lymm, pay rates are agreed by human resources, selling prices by sales, purchase prices by purchasing, and the speed of work is controlled in production.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-15", o: "e2f", type: "mc", marks: 2, diff: 2,
      stem: "A general rise in the price of copper, which nobody at Ulva Ltd could prevent, has given an adverse material price variance against a standard set before the rise. How should it be read?",
      options: [
        "As poor buying by the purchasing manager",
        "As a sign that too much copper was used",
        "As a sign that the standard is out of date",
        "As a favourable result for production"
      ],
      answer: 2,
      wrong: {
        0: "The rise was outside the buyer's control, so it does not show poor buying.",
        1: "Quantity used is measured by the usage variance, not the price variance.",
        3: "The price variance says nothing about production's performance."
      },
      why: "When a standard no longer reflects market prices, the variance shows the standard is out of date rather than a change in performance; the standard should be revised.",
      rev: ['solve', 'fact']
    },

    // e2g: when to investigate, causes and action
    {
      id: "e2g-01", o: "e2g", type: "mc", marks: 2, diff: 2,
      stem: "Vatersay Ltd investigates any variance greater than 5% of the standard cost it relates to. Which of this month's variances should be investigated?",
      table: { caption: "Vatersay Ltd: this month", head: ["Variance", "Standard cost", "Variance"], rows: [["Material price", "$40,000", "$1,800 (A)"], ["Material usage", "$40,000", "$2,100 (F)"], ["Labour rate", "$25,000", "$1,200 (A)"], ["Labour efficiency", "$25,000", "$1,100 (F)"]] },
      options: ["Material price", "Material usage", "Labour rate", "Labour efficiency"],
      answer: 1,
      wrong: {
        0: "$1,800 ÷ $40,000 = 4.5%, within the limit, although it is the largest adverse amount.",
        2: "$1,200 ÷ $25,000 = 4.8%, within the limit.",
        3: "$1,100 ÷ $25,000 = 4.4%, within the limit."
      },
      why: "Only material usage exceeds the limit: $2,100 ÷ $40,000 = 5.25%. Significant favourable variances are investigated as well as adverse ones.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2g-02", o: "e2g", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO factors should a manager consider before deciding to investigate a variance?",
      options: [
        "Whether the variance is favourable, as only adverse ones matter",
        "The cost of investigating compared with the expected benefit",
        "Whether the variance can be shown in dollars",
        "Whether the cause is within anyone's control",
        "Whether the total of all variances is zero"
      ],
      answer: [1, 3],
      wrong: {
        0: "Significant favourable variances can reveal loose standards or quality cuts, so they are investigated too.",
        2: "Every variance in an operating statement is shown in dollars; this does not decide anything.",
        4: "Individual variances can be significant even if the total nets to zero."
      },
      why: "An investigation is worthwhile when its benefit exceeds its cost and when the cause is controllable, so that action can follow.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2g-03", o: "e2g", type: "mc", marks: 2, diff: 2,
      stem: "Wyvis Ltd sets its labour standards as ideal standards, assuming no breakdowns, waiting or waste. It reports a small adverse labour efficiency variance most months. How should this be viewed?",
      options: [
        "As a sign of a lasting fault needing urgent investigation",
        "As expected under an ideal standard, so it is less significant",
        "As a favourable result, since ideal standards are hard to beat",
        "As a recording error, since ideal standards cannot be missed"
      ],
      answer: 1,
      wrong: {
        0: "Some shortfall is built in under an ideal standard, so a small regular variance is not alarming.",
        2: "Taking longer than standard is adverse, whatever the type of standard.",
        3: "Ideal standards are often missed in practice; that is why variances are expected."
      },
      why: "An ideal standard assumes perfect conditions, so small adverse variances are expected and carry less weight than under an attainable standard.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2g-04", o: "e2g", type: "match", marks: 2, diff: 2,
      stem: "Which kind of cause does each explanation of a variance show?",
      rows: [
        "Usage varies a little from batch to batch with no pattern",
        "An invoice was coded to the wrong cost centre",
        "Machine operators were careless and wasted material",
        "The standard price was set before a general price rise"
      ],
      cols: ["Measurement error", "Out-of-date standard", "Inefficiency", "Random fluctuation"],
      answer: [3, 0, 2, 1],
      why: "Patternless swings are random; miscoding is a recording error; carelessness is operational inefficiency; a standard overtaken by events is out of date.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2g-05", o: "e2g", type: "mc", marks: 2, diff: 1,
      stem: "Yarrow Ltd finds that its adverse material price variance arose because its standard price was set two years ago and market prices have risen since. What action should it take?",
      options: [
        "Revise the standard price for future periods",
        "Discipline the buyer responsible for purchasing",
        "Correct the entries in the accounting records",
        "Take no action, as the variance is random"
      ],
      answer: 0,
      wrong: {
        1: "The rise is outside the buyer's control, so blaming the buyer is unfair.",
        2: "Nothing was recorded wrongly; the actual cost is correct.",
        3: "A steady market price rise is a lasting cause, not a random fluctuation."
      },
      why: "An out-of-date standard should be revised so that future variances measure real performance against a realistic target.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2g-06", o: "e2g", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following would NOT cause an adverse material price variance?",
      options: [
        "Losing a bulk purchase discount",
        "Buying at short notice from a dearer supplier",
        "Wasting material during production",
        "A general rise in the market price"
      ],
      answer: 2,
      wrong: {
        0: "Losing a discount raises the price paid, so it can cause an adverse price variance.",
        1: "A dearer supplier raises the price paid per unit of material.",
        3: "A market rise means paying more than the standard price."
      },
      why: "Waste changes the quantity used, which affects the usage variance. The price variance depends only on the price paid per unit of material.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2g-07", o: "e2g", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are likely causes of an adverse labour efficiency variance?",
      options: [
        "A pay rise agreed after the standard was set",
        "Use of less experienced workers",
        "Output higher than budgeted",
        "Poor-quality material that is hard to work",
        "Better training of the workforce"
      ],
      answer: [1, 3],
      wrong: {
        0: "A pay rise affects the labour rate variance, not the hours taken.",
        2: "Efficiency is measured against standard hours for actual output, so higher output alone does not cause it.",
        4: "Better training should make work faster: a favourable efficiency variance."
      },
      why: "An adverse efficiency variance means more hours than standard for the output: inexperienced staff and awkward material both slow work down.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2g-08", o: "e2g", type: "match", marks: 2, diff: 2,
      stem: "Which fixed overhead variance is each event most likely to cause?",
      rows: ["Factory rent rose at the start of the year", "A strike cut the hours worked", "Workers became faster using new tools", "The insurance premium fell after a safety review"],
      cols: ["Expenditure", "Capacity", "Efficiency"],
      answer: [0, 1, 2, 0],
      why: "Rent and insurance change what is spent: expenditure. Fewer hours worked than budgeted affects capacity. Working faster than standard affects efficiency.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2g-09", o: "e2g", type: "mc", marks: 2, diff: 1,
      stem: "Applecross Ltd's investigation finds that a small usage variance is a random fluctuation around the standard. What action should it take?",
      options: [
        "Retrain the operators to remove the waste",
        "Raise the standard usage for future periods",
        "Take no action, as there is no cause to correct",
        "Correct the stock records for the month"
      ],
      answer: 2,
      wrong: {
        0: "Random variation has no operational cause, so retraining achieves nothing.",
        1: "The standard is still right on average; one random swing does not justify changing it.",
        3: "Random fluctuation is not a recording error."
      },
      why: "Random fluctuations have no single controllable cause and even out over time, so no action is worthwhile.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2g-10", o: "e2g", type: "mc", marks: 2, diff: 1,
      stem: "Abbotsley Ltd's adverse labour rate variance turns out to be caused by overtime hours keyed in twice in the payroll records. What is the right action?",
      options: [
        "Correct the records; no operational action is needed",
        "Revise the standard rate per hour",
        "Stop all overtime working in future",
        "Investigate the efficiency of the staff concerned"
      ],
      answer: 0,
      wrong: {
        1: "The standard rate is not wrong; the recorded actual figure is.",
        2: "The overtime was not actually worked twice, so there is nothing to stop.",
        3: "The variance did not come from how staff worked."
      },
      why: "A measurement or recording error is fixed by correcting the records; once corrected, the variance disappears.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2g-11", o: "e2g", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about investigating variances true or false?",
      rows: [
        "A small variance may still be worth investigating if it is part of an adverse trend",
        "Every variance, however small, should be investigated",
        "A variance outside the manager's control should be explained, but not blamed on that manager",
        "A favourable variance is never worth investigating"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Trends reveal lasting causes. Investigating every small variance costs more than it saves. Uncontrollable causes are not the manager's fault. Large favourable variances may reveal loose standards.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2g-12", o: "e2g", type: "num", marks: 2, diff: 1,
      stem: "Bracadale Ltd investigates labour efficiency variances above 7.5% of standard labour cost. This month the variance was $2,950 adverse and the standard labour cost of actual output was $36,400. What is the variance as a percentage of standard cost? Give your answer to one decimal place.",
      answer: { value: 8.1, dp: 1, unit: "%" },
      steps: [
        "Percentage = variance ÷ standard cost x 100.",
        "$2,950 ÷ $36,400 x 100 = 8.104%.",
        "To one decimal place: 8.1% (above 7.5%, so it is investigated)."
      ],
      why: "Expressing a variance as a percentage of the standard cost it relates to shows its significance, which a firm compares with its investigation limit.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2g-13", o: "e2g", type: "mc", marks: 2, diff: 3,
      stem: "Cairnryan Ltd investigates material usage variances above 5% of standard cost. The chart shows its adverse usage variance as a percentage of standard cost for six months. What should the manager conclude?",
      chart: { kind: "line", title: "Material usage variance (adverse), % of standard cost", x: "Month", y: "% of standard cost", series: [{ label: "Usage variance", points: [[1, 1.0], [2, 1.8], [3, 2.6], [4, 3.5], [5, 4.3], [6, 4.9]] }] },
      options: [
        "No investigation is needed until a month goes above 5%",
        "The variances are random and can be ignored",
        "The standard should be raised so the variances disappear",
        "Investigate now, as the steady rise points to a lasting cause"
      ],
      answer: 3,
      wrong: {
        0: "The trend shows a problem building; waiting lets the extra cost grow.",
        1: "Random fluctuations move up and down; a steady rise in one direction is not random.",
        2: "Changing the standard before finding the cause would hide a real problem."
      },
      why: "Each month is below the limit, but a steady adverse trend suggests a lasting cause, such as wear on a machine, which should be found early.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2g-14", o: "e2g", type: "mc", marks: 2, diff: 2,
      stem: "Dunvegan Ltd investigated an adverse material usage variance and found it was caused by cheaper, lower-grade material chosen by the purchasing department. What is the most suitable action?",
      options: [
        "Revise the standard usage to fit the cheaper material",
        "Retrain the production staff to waste less material",
        "Review the buying policy, weighing the price saving against the extra usage",
        "Take no action, as purchasing is outside production"
      ],
      answer: 2,
      wrong: {
        0: "This hides the cost of a buying decision that may not be worthwhile.",
        1: "The waste came from the material, not from how the staff worked.",
        3: "The cause is controllable by the business, so action is needed even if not by production."
      },
      why: "The variance is interdependent with a favourable price variance. The firm should compare the net effect and change the buying policy if the saving does not cover the extra usage.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2g-15", o: "e2g", type: "mc", marks: 2, diff: 2,
      stem: "An investigation at Lochinver Ltd would cost $3,000. If the cause of a variance were found and corrected, the saving would be about $1,200 in total. What should Lochinver do?",
      options: [
        "Investigate, as all adverse variances must be explained",
        "Not investigate, as the cost exceeds the expected benefit",
        "Investigate, as the saving is more than 5% of the cost",
        "Not investigate, as the variance must be random"
      ],
      answer: 1,
      wrong: {
        0: "Investigating costs money; it is worth doing only if the benefit is greater.",
        2: "The relevant test is whether the saving exceeds the cost, which it does not.",
        3: "Nothing shows the variance is random; the decision rests on cost and benefit."
      },
      why: "A variance is worth investigating only when the expected benefit of correcting its cause exceeds the cost of the investigation: here $1,200 is less than $3,000.",
      rev: ['solve', 'fact']
    },

    // e2h: working back from variances
    {
      id: "e2h-01", o: "e2h", type: "num", marks: 2, diff: 2,
      stem: "Fintry Ltd's standard price for a chemical is $6 a litre. It bought 5,000 litres, and the material price variance was $1,500 adverse. What was the actual price paid per litre? Give your answer to two decimal places.",
      answer: { value: 6.3, dp: 2, unit: "$" },
      steps: [
        "Standard cost of actual purchases = 5,000 x $6 = $30,000.",
        "Adverse variance: actual cost = $30,000 + $1,500 = $31,500.",
        "Actual price = $31,500 ÷ 5,000 = $6.30 a litre."
      ],
      why: "Price variance = AQ x SP - actual cost. An adverse variance means actual cost exceeded AQ x SP, so add it, then divide by the quantity bought.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2h-02", o: "e2h", type: "num", marks: 2, diff: 2,
      stem: "Gartmore Ltd's standard is 3 labour hours a unit at $14 an hour. It made 1,200 units, and the labour efficiency variance was $2,520 favourable. How many hours were worked? Give your answer to the nearest hour.",
      answer: { value: 3420, dp: 0, unit: "hours" },
      steps: [
        "Standard hours for actual output = 1,200 x 3 = 3,600.",
        "Favourable variance in hours = $2,520 ÷ $14 = 180 hours fewer than standard.",
        "Actual hours = 3,600 - 180 = 3,420."
      ],
      why: "Efficiency variance = (standard hours - actual hours) x standard rate. Favourable means fewer hours than standard, so subtract.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2h-03", o: "e2h", type: "mc", marks: 2, diff: 2,
      stem: "Hawkshead Ltd absorbs fixed overhead at $9 a unit. It made 7,400 units, and the fixed overhead volume variance was $5,400 adverse. What was the budgeted output?",
      options: ["6,800 units", "600 units", "8,000 units", "7,400 units"],
      answer: 2,
      wrong: {
        0: "This treats the variance as favourable: output below budget is adverse, so budget was higher.",
        1: "This is only the shortfall, $5,400 ÷ $9; it must be added to actual output.",
        3: "This is the actual output; with a volume variance, budget differs from actual."
      },
      why: "Volume variance = (actual - budgeted output) x $9 = -$5,400, so the shortfall is 600 units and budgeted output = 7,400 + 600 = 8,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2h-04", o: "e2h", type: "num", marks: 2, diff: 1,
      stem: "Kirriemuir Ltd budgeted fixed overhead of $72,000. Its fixed overhead expenditure variance was $3,800 favourable. What was the actual fixed overhead? Give your answer to the nearest $.",
      answer: { value: 68200, dp: 0, unit: "$" },
      steps: [
        "Expenditure variance = budget - actual.",
        "Favourable means actual was below budget: $72,000 - $3,800 = $68,200."
      ],
      why: "A favourable expenditure variance means less was spent than budgeted, so actual overhead is the budget less the variance.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2h-05", o: "e2h", type: "num", marks: 2, diff: 3,
      stem: "Lanark Ltd's standard price is $8 a kg. It made 900 units and used 4,700 kg, and the material usage variance was $1,600 adverse. What is the standard quantity of material per unit? Give your answer in kg to the nearest whole number.",
      answer: { value: 5, dp: 0, unit: "kg" },
      steps: [
        "Adverse variance in kg = $1,600 ÷ $8 = 200 kg more than standard.",
        "Standard quantity for actual output = 4,700 - 200 = 4,500 kg.",
        "Standard per unit = 4,500 ÷ 900 = 5 kg."
      ],
      why: "Usage variance = (SQ - AQ) x SP. Adverse means more was used than standard, so the standard quantity is actual less the variance in kg.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2h-06", o: "e2h", type: "mc", marks: 2, diff: 2,
      stem: "Melrose Ltd paid for 2,600 labour hours. The standard rate is $12 an hour and the labour rate variance was $1,040 favourable. What was the actual rate paid per hour?",
      options: ["$11.60", "$12.40", "$12.00", "$0.40"],
      answer: 0,
      wrong: {
        1: "A favourable rate variance means less than standard was paid, not more.",
        2: "With a rate variance, the actual rate cannot equal the standard.",
        3: "This is only the difference per hour, $1,040 ÷ 2,600."
      },
      why: "Actual cost = 2,600 x $12 - $1,040 = $30,160, so the actual rate = $30,160 ÷ 2,600 = $11.60 an hour.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2h-07", o: "e2h", type: "num", marks: 2, diff: 2,
      stem: "Nethy Ltd uses standard marginal costing. The standard contribution is $15 a unit and budgeted sales were 4,000 units. The sales volume variance was $4,500 favourable. How many units were sold? Give your answer to the nearest unit.",
      answer: { value: 4300, dp: 0, unit: "units" },
      steps: [
        "Variance in units = $4,500 ÷ $15 = 300 units.",
        "Favourable means sales above budget: 4,000 + 300 = 4,300 units."
      ],
      why: "Under marginal costing the sales volume variance is (actual - budgeted units) x standard contribution per unit; favourable means more units were sold.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2h-08", o: "e2h", type: "num", marks: 2, diff: 2,
      stem: "Oban Crafts sold 2,500 units. The standard selling price is $40 and the sales price variance was $3,750 adverse. What was the actual selling price per unit? Give your answer to two decimal places.",
      answer: { value: 38.5, dp: 2, unit: "$" },
      steps: [
        "Revenue at standard price = 2,500 x $40 = $100,000.",
        "Adverse variance: actual revenue = $100,000 - $3,750 = $96,250.",
        "Actual price = $96,250 ÷ 2,500 = $38.50."
      ],
      why: "Sales price variance = actual revenue - actual units x standard price. Adverse means revenue was below standard, so subtract the variance.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2h-09", o: "e2h", type: "mc", marks: 2, diff: 2,
      stem: "Peebles Ltd's standard is 3 kg of material a unit at $4 a kg. Budgeted output was 1,600 units; it made 1,500. The material total variance was $2,200 adverse. What was the actual cost of material?",
      options: ["$15,800", "$20,200", "$21,400", "$18,000"],
      answer: 1,
      wrong: {
        0: "This subtracts the variance; an adverse total means actual cost was above standard.",
        2: "This starts from budgeted output; the standard cost is for the 1,500 units made.",
        3: "This is the standard cost of actual output, before the variance."
      },
      why: "Standard cost of actual output = 1,500 x 3 x $4 = $18,000. Adverse total variance: actual = $18,000 + $2,200 = $20,200.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2h-10", o: "e2h", type: "num", marks: 2, diff: 3,
      stem: "Quoich Ltd absorbs fixed overhead at $20 a unit. It made 4,800 units, and the fixed overhead volume variance was $4,000 favourable. What was the budgeted fixed overhead? Give your answer to the nearest $.",
      answer: { value: 92000, dp: 0, unit: "$" },
      steps: [
        "Variance in units = $4,000 ÷ $20 = 200 units.",
        "Favourable means output above budget: budgeted output = 4,800 - 200 = 4,600 units.",
        "Budgeted fixed overhead = 4,600 x $20 = $92,000."
      ],
      why: "The absorption rate is budgeted overhead ÷ budgeted output, so once budgeted output is found from the volume variance, budgeted overhead is output x rate.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2h-11", o: "e2h", type: "num", marks: 2, diff: 2,
      stem: "Rhynie Ltd absorbs fixed overhead at $6 a labour hour. Budgeted hours were 15,000 and the fixed overhead capacity variance was $3,300 adverse. How many hours were worked? Give your answer to the nearest hour.",
      answer: { value: 14450, dp: 0, unit: "hours" },
      steps: [
        "Variance in hours = $3,300 ÷ $6 = 550 hours.",
        "Adverse means fewer hours than budgeted: 15,000 - 550 = 14,450."
      ],
      why: "Capacity variance = (actual - budgeted hours) x rate per hour. An adverse capacity variance means fewer hours were worked than budgeted.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2h-12", o: "e2h", type: "num", marks: 2, diff: 2,
      stem: "Strathy Ltd's standard price for a component is $4.00. It paid $3.80 each, and the material price variance was $1,700 favourable. How many components did it buy? Give your answer to the nearest unit.",
      answer: { value: 8500, dp: 0, unit: "units" },
      steps: [
        "Saving per component = $4.00 - $3.80 = $0.20.",
        "Quantity bought = $1,700 ÷ $0.20 = 8,500."
      ],
      why: "Price variance = actual quantity x (standard price - actual price), so the quantity is the variance divided by the difference per unit.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2h-13", o: "e2h", type: "mc", marks: 2, diff: 2,
      stem: "Tummel Ltd's labour total variance was $1,200 adverse and its labour rate variance was $800 favourable. There was no idle time. What was its labour efficiency variance?",
      options: ["$400 adverse", "$2,000 favourable", "$2,000 adverse", "$400 favourable"],
      answer: 2,
      wrong: {
        0: "This subtracts the sizes, ignoring that the rate variance is favourable.",
        1: "The efficiency variance must be adverse to give an adverse total after a favourable rate variance.",
        3: "This subtracts the sizes and gets the direction wrong too."
      },
      why: "Total = rate + efficiency. -$1,200 = +$800 + efficiency, so efficiency = -$2,000: $2,000 adverse.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2h-14", o: "e2h", type: "num", marks: 2, diff: 3,
      stem: "Uig Ltd worked 5,200 hours. Its actual variable overhead was $16,640 and the variable overhead expenditure variance was $1,040 adverse. What is the standard variable overhead rate per hour? Give your answer to two decimal places.",
      answer: { value: 3, dp: 2, unit: "$" },
      steps: [
        "Expenditure variance = actual hours x standard rate - actual cost.",
        "Adverse: actual hours x standard rate = $16,640 - $1,040 = $15,600.",
        "Standard rate = $15,600 ÷ 5,200 = $3.00 an hour."
      ],
      why: "An adverse expenditure variance means actual cost exceeded the standard cost of the hours worked, so take it off the actual cost and divide by the hours.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2h-15", o: "e2h", type: "mc", marks: 2, diff: 3,
      stem: "Wenlock Ltd's standard is 2 labour hours a unit at $15 an hour. It worked 8,300 hours, and the labour efficiency variance was $1,500 adverse. How many units did it make?",
      options: ["4,150 units", "4,200 units", "8,200 units", "4,100 units"],
      answer: 3,
      wrong: {
        0: "This divides actual hours by 2 and ignores the variance.",
        1: "This treats the variance as favourable, adding 100 hours instead of taking them off.",
        2: "This is the standard hours for the output, not the number of units."
      },
      why: "Adverse: 100 hours ($1,500 ÷ $15) more than standard, so standard hours = 8,300 - 100 = 8,200 and output = 8,200 ÷ 2 = 4,100 units.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2h-16", o: "e2h", type: "num", marks: 2, diff: 3,
      stem: "Vaila Ltd's standard is 5 kg of material a unit at $3 a kg. It made 2,000 units and bought only the material it used. Its material usage variance was $1,200 adverse and its material price variance $2,060 favourable. What was the actual cost of the material? Give your answer to the nearest $.",
      answer: { value: 29140, dp: 0, unit: "$" },
      steps: [
        "Standard quantity for actual output = 2,000 x 5 kg = 10,000 kg.",
        "Usage variance in kg = $1,200 ÷ $3 = 400 kg adverse, so actual quantity = 10,400 kg.",
        "Standard cost of actual quantity = 10,400 x $3 = $31,200.",
        "Price variance favourable: actual cost = $31,200 - $2,060 = $29,140."
      ],
      why: "The usage variance gives the actual quantity, valued at standard price; the price variance is the gap between that and the actual cost, below it when favourable.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2h-17", o: "e2h", type: "mc", marks: 2, diff: 3,
      stem: "Westray Ltd absorbs fixed overhead at $12 a labour hour, and its standard is 2 hours a unit. It made 3,000 units and worked 6,400 hours. Its fixed overhead capacity variance was $2,400 favourable. How many labour hours were budgeted?",
      options: ["6,600 hours", "6,200 hours", "5,800 hours", "6,000 hours"],
      answer: 1,
      wrong: { 0: "This treats the variance as adverse: a favourable capacity variance means more hours were worked than budgeted.", 2: "This takes the 200 hours from the standard hours for actual output; the capacity variance compares actual hours worked with budget.", 3: "This is the standard hours for the output made, which the efficiency variance uses, not the budget." },
      why: "Capacity variance = (actual hours - budgeted hours) x rate. $2,400 ÷ $12 = 200 hours, favourable, so the budget was 6,400 - 200 = 6,200 hours.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2h-18", o: "e2h", type: "num", marks: 2, diff: 3,
      stem: "Yell Ltd uses standard absorption costing with a standard profit of $12 a unit. It budgeted sales of 5,000 units. Its sales volume profit variance was $6,000 adverse, its selling price variance $9,000 adverse, and its actual sales revenue $193,500. What was the standard selling price? Give your answer to two decimal places.",
      answer: { value: 45, dp: 2, unit: "$" },
      steps: [
        "Units short of budget = $6,000 ÷ $12 = 500, so actual sales = 5,000 - 500 = 4,500 units.",
        "Adverse price variance: revenue at standard price = $193,500 + $9,000 = $202,500.",
        "Standard selling price = $202,500 ÷ 4,500 = $45.00."
      ],
      why: "The sales volume variance gives the actual units sold; the selling price variance is the actual revenue less those units at standard price, so an adverse one is added back.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2h-19", o: "e2h", type: "mc", marks: 2, diff: 3,
      stem: "Sanday Ltd's standard is 3 labour hours a unit at $15 an hour. It made 1,800 units and paid for 5,600 hours, all worked. Its labour total variance was $4,120 adverse and its labour efficiency variance $3,000 adverse. What was the actual rate paid per hour?",
      options: ["$14.80", "$15.76", "$15.20", "$16.27"],
      answer: 2,
      wrong: { 0: "This treats the $1,120 rate variance as favourable.", 1: "This divides the actual cost by the 5,400 standard hours instead of the 5,600 hours paid.", 3: "This treats the efficiency variance as favourable, giving a rate variance of $7,120." },
      why: "Rate variance = $4,120 - $3,000 = $1,120 adverse. Actual cost = 5,600 x $15 + $1,120 = $85,120, so the rate is $85,120 ÷ 5,600 = $15.20 an hour.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2h-20", o: "e2h", type: "num", marks: 2, diff: 3,
      stem: "Unst Ltd's standard variable overhead is $5 a labour hour, at 1.5 hours a unit. It made 4,000 units, its variable overhead efficiency variance was $1,500 favourable and its actual variable overhead $29,100. What was its variable overhead expenditure variance? Give its size only, to the nearest $.",
      answer: { value: 600, dp: 0, unit: "$" },
      steps: [
        "Standard hours for actual output = 4,000 x 1.5 = 6,000 hours.",
        "Efficiency variance in hours = $1,500 ÷ $5 = 300 hours favourable, so actual hours = 5,700.",
        "Expenditure variance = 5,700 x $5 - $29,100 = $28,500 - $29,100 = $600 (adverse)."
      ],
      why: "The efficiency variance gives the actual hours worked; the expenditure variance compares those hours at the standard rate with the actual cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2h-21", o: "e2h", type: "mc", marks: 2, diff: 3,
      stem: "Hoy Ltd budgeted fixed overhead of $72,000 for output of 9,000 units, absorbed per unit. It spent $74,400 on fixed overhead, and its total fixed overhead variance was $6,400 adverse. How many units did it make?",
      options: ["8,500 units", "9,500 units", "8,200 units", "7,900 units"],
      answer: 0,
      wrong: { 1: "An adverse volume variance means output was below budget, not above it.", 2: "This treats the whole $6,400 as the volume variance, leaving out the expenditure variance.", 3: "This adds the expenditure variance to the total as if it were favourable." },
      why: "Rate = $72,000 ÷ 9,000 = $8. Expenditure = $72,000 - $74,400 = $2,400 (A), so volume = $6,400 - $2,400 = $4,000 (A) = 500 units below budget: 8,500 units.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2h-22", o: "e2h", type: "num", marks: 2, diff: 3,
      stem: "Fetlar Ltd's standard is 4 kg of material a unit at $2.50 a kg. It bought and used material costing $50,400. Its material price variance was $2,100 favourable and its material usage variance $1,500 adverse. How many units did it make? Give your answer to the nearest unit.",
      answer: { value: 5100, dp: 0, unit: "units" },
      steps: [
        "Price variance favourable: actual quantity x $2.50 = $50,400 + $2,100 = $52,500, so actual quantity = 21,000 kg.",
        "Usage variance in kg = $1,500 ÷ $2.50 = 600 kg adverse, so standard quantity for output = 21,000 - 600 = 20,400 kg.",
        "Units made = 20,400 ÷ 4 = 5,100."
      ],
      why: "The price variance turns the actual cost into the actual quantity at standard price; the usage variance then gives the standard quantity for the output made.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-16", o: "e2b", type: "mc", marks: 2, diff: 2,
      stem: "Part of Hartfell Ltd's variance spreadsheet for March is shown below. Column D of the sheet shows variances, with a positive figure for an adverse variance and a negative one for a favourable variance. Which formula should be entered in cell D5 to give the materials usage variance?",
      table: {"caption":"Hartfell Ltd: materials, March","head":["Row","A","B","C"],"rows":[["1","","Standard","Actual"],["2","Units made","","4,000"],["3","Kg per unit","2.5",""],["4","Price per kg ($)","6.00",""],["5","Kg used","","10,400"],["6","Cost of kg used ($)","","60,320"]]},
      options: ["=(C5-C2*B3)*C6/C5","=(C5-C2*B3)*B4","=C6-C5*B4","=(C5-B3)*B4"],
      answer: 1,
      wrong: {"0":"This values the extra kg at the actual price per kg; usage is valued at the standard price.","2":"This is the materials price variance: actual cost less actual kg at standard price.","3":"This compares kg used with the kg for one unit, leaving out output."},
      why: "Usage variance = (actual kg - standard kg for actual output) x standard price = (10,400 - 4,000 x 2.5) x $6 = $2,400, positive so adverse.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2b-17", o: "e2b", type: "num", marks: 2, diff: 1,
      stem: "Part of Ludlow Glass's variance spreadsheet is shown below. Column D of the sheet shows variances, with a positive figure for an adverse variance and a negative one for a favourable variance. Cell D6 contains the formula =C6-C5*B4. What value does D6 show? Give your answer to the nearest whole number.",
      table: {"caption":"Ludlow Glass: materials, May","head":["Row","A","B","C"],"rows":[["1","","Standard","Actual"],["2","Units made","","2,050"],["3","Kg per unit","4",""],["4","Price per kg ($)","5.00",""],["5","Kg used","","8,200"],["6","Cost of kg used ($)","","41,820"]]},
      answer: {"value":820,"dp":0,"unit":""},
      steps: [
        "C5*B4 = 8,200 x $5.00 = $41,000: the kg used at standard price.",
        "D6 = 41,820 - 41,000 = 820.",
        "This is the materials price variance, $820 adverse (positive)."
      ],
      why: "Actual cost less actual quantity at standard price is the materials price variance; it is positive because each kg cost $5.10, above standard.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-16", o: "e2c", type: "mc", marks: 2, diff: 2,
      stem: "Part of Pendle Upholstery's labour variance spreadsheet is shown below. Column D of the sheet shows variances, with a positive figure for an adverse variance and a negative one for a favourable variance. Which formula should be entered in cell D5 to give the labour efficiency variance?",
      table: {"caption":"Pendle Upholstery: labour, June","head":["Row","A","B","C"],"rows":[["1","","Standard","Actual"],["2","Units made","","1,500"],["3","Hours per unit","3",""],["4","Rate per hour ($)","14.00",""],["5","Hours paid","","4,750"],["6","Idle hours (in hours paid)","","150"],["7","Labour cost ($)","","66,975"]]},
      options: ["=(C5-C6-C2*B3)*B4","=(C5-C2*B3)*B4","=C6*B4","=(C5-C6-C2*B3)*C7/C5"],
      answer: 0,
      wrong: {"1":"This uses hours paid, so the idle time is counted as inefficiency.","2":"This is the idle time variance.","3":"This values the extra hours at the actual rate; efficiency uses the standard rate."},
      why: "Efficiency = (hours worked - standard hours for actual output) x standard rate = (4,600 - 4,500) x $14 = $1,400, adverse. Hours worked = paid less idle.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2c-17", o: "e2c", type: "mc", marks: 2, diff: 2,
      stem: "Part of Ashby Packaging's labour variance spreadsheet is shown below. Column D of the sheet shows variances, with a positive figure for an adverse variance and a negative one for a favourable variance. Cell D5 contains the formula =C5-C2*B4. What does D5 show?",
      table: {"caption":"Ashby Packaging: labour, July","head":["Row","A","B","C"],"rows":[["1","","Standard","Actual"],["2","Hours paid","","6,000"],["3","Hours worked","","5,880"],["4","Rate per hour ($)","12.50",""],["5","Labour cost ($)","","74,400"]]},
      options: ["-600: an adverse labour efficiency variance","600: an adverse labour rate variance","900: an adverse labour rate variance","-600: a favourable labour rate variance"],
      answer: 3,
      wrong: {"0":"Actual cost less hours paid at the standard rate is the rate variance, not efficiency.","1":"74,400 - 75,000 is negative, which this sheet shows as favourable.","2":"This uses the 5,880 hours worked; the formula, and the rate variance, use hours paid."},
      why: "C2*B4 = 6,000 x $12.50 = $75,000. D5 = 74,400 - 75,000 = -600: a $600 favourable rate variance, as the hours cost $12.40 each.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-16", o: "e2d", type: "mc", marks: 2, diff: 2,
      stem: "Part of Bowland Castings' variance spreadsheet is shown below. Column D of the sheet shows variances, with a positive figure for an adverse variance and a negative one for a favourable variance. Which formula should be entered in cell D6 to give the variable overhead expenditure variance?",
      table: {"caption":"Bowland Castings: variable overhead, August","head":["Row","A","B","C"],"rows":[["1","","Standard","Actual"],["2","Units made","","2,400"],["3","Labour hours per unit","1.5",""],["4","Variable overhead per hour ($)","6.00",""],["5","Hours worked","","3,700"],["6","Variable overhead cost ($)","","21,830"]]},
      options: ["=C6-C5*B4","=C6-C2*B3*B4","=(C5-C2*B3)*B4","=C5*B4-C6"],
      answer: 0,
      wrong: {"1":"This compares actual cost with the standard cost of actual output: the total variance.","2":"This is the variable overhead efficiency variance.","3":"The sign is reversed: on this sheet an adverse variance must be positive."},
      why: "Expenditure = actual cost - hours worked x standard rate = 21,830 - 3,700 x $6 = -370, a $370 favourable variance.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2d-17", o: "e2d", type: "num", marks: 2, diff: 2,
      stem: "Part of Malham Dyes' variance spreadsheet is shown below. Column D of the sheet shows variances, with a positive figure for an adverse variance and a negative one for a favourable variance. Cell D7 contains the formula =(C5-C6-C2*B3)*B4. What value does D7 show? Give your answer to the nearest whole number.",
      table: {"caption":"Malham Dyes: variable overhead, September","head":["Row","A","B","C"],"rows":[["1","","Standard","Actual"],["2","Units made","","2,400"],["3","Labour hours per unit","1.5",""],["4","Variable overhead per hour ($)","4.00",""],["5","Hours paid","","3,850"],["6","Idle hours (in hours paid)","","150"]]},
      answer: {"value":400,"dp":0,"unit":""},
      steps: [
        "Hours worked = C5 - C6 = 3,850 - 150 = 3,700.",
        "Standard hours for output = C2*B3 = 2,400 x 1.5 = 3,600.",
        "D7 = (3,700 - 3,600) x 4.00 = 400: a $400 adverse variable overhead efficiency variance."
      ],
      why: "The formula is the variable overhead efficiency variance: hours worked (not paid, as no overhead is incurred in idle time) less standard hours, at the standard rate.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-16", o: "e2e", type: "mc", marks: 2, diff: 2,
      stem: "Part of Kirkby Tiles' fixed overhead spreadsheet is shown below. Kirkby uses standard absorption costing and absorbs fixed overhead per unit. Column D of the sheet shows variances, with a positive figure for an adverse variance and a negative one for a favourable variance. Which formula should be entered in cell D3 to give the fixed overhead volume variance?",
      table: {"caption":"Kirkby Tiles: fixed overhead, October","head":["Row","A","B","C"],"rows":[["1","","Budget","Actual"],["2","Output (units)","6,000","5,600"],["3","Absorption rate per unit ($)","15.00",""],["4","Fixed overhead ($)","90,000","91,300"]]},
      options: ["=C4-C2*B3","=(C2-B2)*B3","=C4-B4","=(B2-C2)*B3"],
      answer: 3,
      wrong: {"0":"This is the total fixed overhead variance: actual cost less overhead absorbed.","1":"This gives -6,000, which this sheet would show as favourable, though output fell short of budget.","2":"This is the fixed overhead expenditure variance."},
      why: "Volume = (budgeted output - actual output) x rate per unit = (6,000 - 5,600) x $15 = 6,000, positive: adverse, as output was below budget.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2e-17", o: "e2e", type: "num", marks: 2, diff: 1,
      stem: "Part of Settle Boards' fixed overhead spreadsheet is shown below. Settle uses standard absorption costing. Column D of the sheet shows variances, with a positive figure for an adverse variance and a negative one for a favourable variance. Cell D4 contains the formula =C4-C2*B3. What value does D4 show? Give your answer to the nearest whole number.",
      table: {"caption":"Settle Boards: fixed overhead, November","head":["Row","A","B","C"],"rows":[["1","","Budget","Actual"],["2","Output (units)","6,000","5,800"],["3","Absorption rate per unit ($)","14.00",""],["4","Fixed overhead ($)","84,000","86,150"]]},
      answer: {"value":4950,"dp":0,"unit":""},
      steps: [
        "C2*B3 = 5,800 x $14 = $81,200: overhead absorbed.",
        "D4 = 86,150 - 81,200 = 4,950.",
        "This is the total fixed overhead variance, $4,950 adverse (under-absorbed)."
      ],
      why: "Actual fixed overhead less overhead absorbed (actual output x rate per unit) is the total fixed overhead variance: expenditure $2,150 (A) plus volume $2,800 (A).",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-16", o: "e2f", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about how variances interrelate true or false?",
      rows: ["Buying a cheaper, lower-grade material can only lead to favourable variances","Using less skilled, lower-paid workers can only lead to favourable variances","An adverse labour efficiency variance cannot be caused by the material bought"],
      cols: ["True","False"],
      answer: [1,1,1],
      why: "All three are false. Cheap material gives a favourable price variance but may raise usage and labour time; cheaper staff give a favourable rate variance but may work more slowly and waste more; poor material slows workers.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2g-16", o: "e2g", type: "match", marks: 2, diff: 1,
      stem: "Should Corran Ltd's management accountant consider each of the following when deciding whether to investigate a variance?",
      rows: ["The size of the variance compared with the standard","Whether the variance has grown over several months","The cost of investigating compared with the likely benefit","Whether the cause can be controlled"],
      cols: ["Yes","No"],
      answer: [0,0,0,0],
      why: "All four matter: materiality, the trend, cost against benefit and controllability are the usual tests of whether a variance is worth investigating.",
      rev: ['solve', 'fact']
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
          rev: ['solve', 'fact']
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
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e2-01-3", type: "match", marks: 2, diff: 2,
          stem: "Was each of Kestrel's variances for May favourable or adverse?",
          rows: ["Materials price variance", "Materials total variance", "Labour efficiency variance", "Variable overhead expenditure variance"],
          cols: ["Favourable", "Adverse"],
          answer: [0, 0, 1, 1],
          why: "Materials price: $84,600 - $82,720 = $1,880 (F); total: $82,800 - $82,720 = $80 (F). Labour efficiency: (3,450 - 3,480) x $16 = $480 (A). Overhead expenditure: $17,400 - $18,270 = $870 (A).",
          rev: ['solve', 'fact']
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
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e2-01-5", type: "mc", marks: 2, diff: 3,
          stem: "What were Kestrel's variable overhead variances for May?",
          options: ["Expenditure $270 (A); efficiency $750 (A)", "Expenditure $1,020 (A); efficiency nil", "Expenditure $870 (F); efficiency $150 (F)", "Expenditure $870 (A); efficiency $150 (A)"],
          answer: 3,
          wrong: { 0: "This uses the 3,600 hours paid; variable overhead variances use the 3,480 hours worked.", 1: "$1,020 (A) is the total variable overhead variance, not the expenditure part alone.", 2: "Spending was above the allowance and hours above standard, so both are adverse." },
          why: "Expenditure: 3,480 x $5 = $17,400 less $18,270 = $870 (A). Efficiency: (3,450 - 3,480) x $5 = $150 (A). Together they make the $1,020 (A) total.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-e2-02", area: "e", o: ["e2e", "e2f", "e2h"],
      scenario: "Plover Moulding Ltd makes one product, a plastic housing, and uses standard absorption costing. Fixed overhead is absorbed on labour hours. Last month the buyer switched to a cheaper grade of plastic; the production manager says it is harder to mould and more of it is rejected. The standard cost card, the budget and the actual results for the month are below.",
      table: {
        caption: "Plover Moulding Ltd: last month",
        head: ["Item", "Standard or budget", "Actual"],
        rows: [
          ["Output (units)", "6,000", "5,700"],
          ["Material per unit", "3 kg at $5 a kg", "17,600 kg cost $84,480"],
          ["Labour per unit", "2 hours at $12 an hour", "12,300 hours worked and paid"],
          ["Fixed overhead per unit", "2 hours at $9 an hour", ""],
          ["Fixed overhead for the month", "$108,000", "$111,400"]
        ]
      },
      items: [
        {
          id: "mtq-e2-02-1", type: "num", marks: 2, diff: 1,
          stem: "What is the size of the fixed overhead expenditure variance? Give your answer to the nearest $.",
          answer: { value: 3400, dp: 0, unit: "$" },
          steps: [
            "Expenditure variance = budgeted fixed overhead - actual fixed overhead.",
            "$108,000 - $111,400 = -$3,400, so the size is $3,400 (adverse)."
          ],
          why: "The expenditure variance compares the original fixed overhead budget with actual spending, without flexing for output.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e2-02-2", type: "match", marks: 2, diff: 2,
          stem: "Is each of Plover's fixed overhead variances favourable or adverse?",
          rows: ["Expenditure variance", "Volume variance", "Capacity variance", "Efficiency variance"],
          cols: ["Favourable", "Adverse"],
          answer: [1, 1, 0, 1],
          why: "Spending exceeded budget (A). Output 5,700 was below 6,000 (A). Hours worked, 12,300, exceeded the budgeted 12,000 (F). Hours worked exceeded the 11,400 standard for the output (A).",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e2-02-3", type: "mc", marks: 2, diff: 2,
          stem: "What is the size of the fixed overhead efficiency variance?",
          options: ["$2,700", "$16,200", "$5,400", "$8,100"],
          answer: 3,
          wrong: {
            0: "This is the capacity variance: (12,300 - 12,000) x $9.",
            1: "This values the 900 hours at $18, the rate per unit, instead of $9 an hour.",
            2: "This is the volume variance: (5,700 - 6,000) x $18."
          },
          why: "Standard hours = 5,700 x 2 = 11,400. Efficiency = (11,400 - 12,300) x $9 = $8,100 (adverse).",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e2-02-4", type: "mr", marks: 2, diff: 3,
          stem: "Which TWO conclusions do Plover's results support?",
          options: [
            "The cheaper plastic may explain both a favourable material price variance and an adverse usage variance",
            "The favourable capacity variance shows that fixed overhead spending was below budget",
            "Slower moulding of the harder plastic may explain the adverse fixed overhead efficiency variance",
            "The adverse volume variance means $5,400 more cash was spent on fixed overhead",
            "The favourable material price variance shows the buyer's decision clearly benefited Plover"
          ],
          answer: [0, 2],
          wrong: {
            1: "Capacity is about hours worked against budget; spending is measured by the expenditure variance, which is adverse.",
            3: "The volume variance is under-absorption from lower output, not extra cash spent.",
            4: "The price saving ($3,520) must be set against the adverse usage and efficiency variances it caused."
          },
          why: "Material price: 17,600 x $5 - $84,480 = $3,520 (F); usage: (17,100 - 17,600) x $5 = $2,500 (A). Harder plastic also slows work, raising hours above standard.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e2-02-5", type: "num", marks: 2, diff: 2,
          stem: "Plover's labour rate variance was $3,690 adverse. What was the actual rate paid per hour? Give your answer to two decimal places.",
          answer: { value: 12.3, dp: 2, unit: "$" },
          steps: [
            "Standard cost of hours paid = 12,300 x $12 = $147,600.",
            "Adverse: actual labour cost = $147,600 + $3,690 = $151,290.",
            "Actual rate = $151,290 ÷ 12,300 = $12.30 an hour."
          ],
          why: "Rate variance = actual hours x standard rate - actual cost; an adverse variance is added to find the actual cost, then divided by the hours paid.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-e2-03", area: "e", o: ["e2b","e2c","e2d","e2e"],
      scenario: "Fenmoor Pottery makes one product, a stoneware casserole, and uses standard absorption costing. Its management accountant, Delyth, has set up the variance spreadsheet below for October. Column D (not shown) will hold the variances, with a positive figure for an adverse variance and a negative one for a favourable variance. Fixed overhead is absorbed per unit on budgeted output. No time was idle in October, so hours paid equal hours worked.",
      table: {"caption":"Fenmoor Pottery: October","head":["Row","A","B","C"],"rows":[["1","","Standard or budget","Actual"],["2","Output (units)","2,000","2,100"],["3","Clay per unit (kg)","3",""],["4","Clay price per kg ($)","8.00",""],["5","Clay used (kg)","","6,500"],["6","Clay cost ($)","","50,700"],["7","Labour hours per unit","2",""],["8","Labour rate per hour ($)","15.00",""],["9","Labour hours worked","","4,300"],["10","Labour cost ($)","","63,640"],["11","Variable overhead per hour ($)","4.00",""],["12","Variable overhead cost ($)","","17,630"],["13","Fixed overhead ($)","36,000","35,200"]]},
      items: [
        {
          id: "mtq-e2-03-1", type: "mc", marks: 2, diff: 1,
          stem: "Which formula should Delyth enter in cell D6 to give the materials price variance?",
          options: ["=C6-C2*B3*B4","=C6-C5*B4","=(C5-C2*B3)*B4","=C5*B4-C6"],
          answer: 1,
          wrong: {"0":"This compares actual cost with the standard cost of actual output: the total materials variance.","2":"This is the materials usage variance.","3":"The sign is reversed: on this sheet an adverse variance must be positive."},
          why: "Price variance = actual cost - actual kg x standard price = 50,700 - 6,500 x 8 = -1,300: $1,300 favourable.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e2-03-2", type: "num", marks: 2, diff: 1,
          stem: "What is the size of the labour efficiency variance for October? Give your answer to the nearest $.",
          answer: {"value":1500,"dp":0,"unit":"$"},
          steps: [
            "Standard hours for actual output = 2,100 x 2 = 4,200.",
            "Hours worked = 4,300, so 100 hours more than standard.",
            "Efficiency variance = 100 x $15 = $1,500 (adverse)."
          ],
          why: "Efficiency compares hours worked with the standard hours for actual output, valued at the standard rate.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e2-03-3", type: "fill", marks: 4, diff: 2, unit: "$",
          stem: "Complete the sizes of the following variances for October, to the nearest $ (the direction is not asked here).",
          lines: [
            {"t":"Variance","head":true},
            {"t":"Materials usage","gap":{"value":1600,"dp":0}},
            {"t":"Labour rate","gap":{"value":860,"dp":0}},
            {"t":"Variable overhead expenditure","gap":{"value":430,"dp":0}},
            {"t":"Fixed overhead volume","gap":{"value":1800,"dp":0}}
          ],
          steps: [
            "Materials usage: (6,500 - 2,100 x 3) x $8 = 200 x $8 = $1,600 (A).",
            "Labour rate: 4,300 x $15 = $64,500 - $63,640 = $860 (F).",
            "Variable overhead expenditure: $17,630 - 4,300 x $4 = $17,630 - $17,200 = $430 (A).",
            "Fixed overhead volume: rate per unit = $36,000 / 2,000 = $18; (2,100 - 2,000) x $18 = $1,800 (F)."
          ],
          why: "Each variance compares an actual figure with the standard for what was actually done: kg for actual output, hours worked at the standard rate, and actual against budgeted output at the absorption rate.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e2-03-4", type: "match", marks: 2, diff: 2,
          stem: "Is each of the following variances for October favourable or adverse?",
          rows: ["Materials price","Labour rate","Variable overhead efficiency","Fixed overhead expenditure"],
          cols: ["Favourable","Adverse"],
          answer: [0,0,1,0],
          why: "Clay cost $7.80 a kg against $8 (F); labour $14.80 an hour against $15 (F); 4,300 hours against 4,200 standard (A); fixed overhead $35,200 against a $36,000 budget (F).",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-e2-04", area: "e", o: ["e2a","e2b","e2h","e3b"],
      scenario: "Gorsey Drinks bottles a fruit cordial and uses standard marginal costing. Its management accountant, Tomas, keeps the spreadsheet below for each month; the figures are for March. Column D (not shown) holds the variances, with a positive figure for a favourable variance and a negative one for an adverse variance. All bottles made in March were sold in March.",
      table: {"caption":"Gorsey Drinks: March","head":["Row","A","B","C"],"rows":[["1","","Budget or standard","Actual"],["2","Bottles made and sold","20,000","21,000"],["3","Selling price per bottle ($)","6.00",""],["4","Sales revenue ($)","","123,900"],["5","Concentrate per bottle (litres)","0.5",""],["6","Concentrate price per litre ($)","4.00",""],["7","Concentrate used (litres)","","10,800"],["8","Concentrate cost ($)","","42,120"],["9","Other variable cost per bottle ($)","1.50",""],["10","Other variable cost ($)","","31,920"],["11","Fixed overhead ($)","28,000","28,900"]]},
      items: [
        {
          id: "mtq-e2-04-1", type: "mc", marks: 2, diff: 2,
          stem: "Which formula should Tomas enter in cell D2 to give the sales volume variance for March?",
          options: ["=(C2-B2)*(B3-B5*B6-B9-B11/B2)","=(C2-B2)*B3","=(C2-B2)*(B3-B5*B6-B9)","=C4-C2*B3"],
          answer: 2,
          wrong: {"0":"This values the extra bottles at standard profit, the absorption costing basis; Gorsey uses marginal costing.","1":"This values the extra bottles at the selling price, ignoring their variable cost.","3":"This is the selling price variance."},
          why: "Under marginal costing, sales volume variance = (actual - budgeted bottles) x standard contribution = 1,000 x ($6 - $2 - $1.50) = $2,500, positive: favourable.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e2-04-2", type: "mc", marks: 2, diff: 2,
          stem: "Cell D8 contains the formula =C7*B6-C8. What does D8 show?",
          options: ["1,080: the concentrate total variance, favourable","-1,200: the concentrate usage variance, adverse","-120: the concentrate total variance, adverse","1,080: the concentrate price variance, favourable"],
          answer: 3,
          wrong: {"0":"Actual litres at standard price less actual cost isolates price only, not the total.","1":"The usage variance compares standard litres for output with litres used: (C2*B5-C7)*B6.","2":"The total variance compares the standard cost of output, C2*B5*B6, with actual cost."},
          why: "C7*B6 = 10,800 x $4 = $43,200; less actual cost $42,120 = 1,080. Positive on this sheet means favourable: concentrate cost $3.90 a litre, under standard.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e2-04-3", type: "num", marks: 2, diff: 2,
          stem: "In April Gorsey made 19,000 bottles and reported a concentrate usage variance of $1,600 adverse, at the standard price of $4.00 a litre. How many litres of concentrate were used in April? Give your answer to the nearest litre.",
          answer: {"value":9900,"dp":0,"unit":"litres"},
          steps: [
            "Standard litres for actual output = 19,000 x 0.5 = 9,500.",
            "Extra litres = $1,600 / $4.00 = 400 (adverse, so more were used).",
            "Litres used = 9,500 + 400 = 9,900."
          ],
          why: "Usage variance = (standard litres for actual output - actual litres) x standard price, so the variance divided by the standard price gives the extra litres.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e2-04-4", type: "fill", marks: 4, diff: 3, unit: "$",
          stem: "Complete Gorsey's marginal costing operating statement for March, to the nearest $.",
          lines: [
            {"t":"Budgeted contribution","v":50000},
            {"t":"Sales volume contribution variance (F)","gap":{"value":2500,"dp":0}},
            {"t":"Standard contribution on actual sales","gap":{"value":52500,"dp":0},"total":true},
            {"t":"Selling price variance (A)","v":2100},
            {"t":"Variable cost variances, net (A)","v":540},
            {"t":"Actual contribution","gap":{"value":49860,"dp":0},"total":true},
            {"t":"Actual fixed overhead","v":28900},
            {"t":"Actual profit","gap":{"value":20960,"dp":0},"total":true}
          ],
          steps: [
            "Standard contribution = $6.00 - 0.5 x $4.00 - $1.50 = $2.50 a bottle.",
            "Sales volume contribution variance = (21,000 - 20,000) x $2.50 = $2,500 (F).",
            "Standard contribution on actual sales = 21,000 x $2.50 = $52,500.",
            "Actual contribution = revenue $123,900 - variable costs ($42,120 + $31,920) = $49,860; check: $52,500 - $2,100 - $540 = $49,860.",
            "Actual profit = $49,860 - $28,900 = $20,960."
          ],
          why: "The middle line, standard contribution on actual sales, is actual bottles at standard contribution. Fixed overhead comes only after actual contribution, so its expenditure variance plays no part in reaching contribution.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
