// ACCA PM part D3: Standard costing. Original content (see acca/tools/FORMAT.md).
(window.ACCA_PM_DATA = window.ACCA_PM_DATA || {}).d3 = {
  lessons: {
    d3a: {
      cap: "Uses of standards",
      tldr: "Standard costs serve planning, control by exception, inventory valuation, pricing and appraisal, best in stable, repetitive work.",
      icon: "target",
      points: [
        { h: "Planning", t: "Standard unit costs are the **building blocks** of budgets: budgeted output x standard cost gives the cost budgets, quickly and consistently." },
        { h: "Control by exception", t: "Comparing actual with standard gives **variances**. Managers look into the **significant** ones and leave the rest, which saves their time." },
        { h: "Valuing inventory", t: "Inventory and cost of sales can be valued at **standard cost**, which is simpler than tracking actual costs batch by batch." },
        { h: "Pricing and decisions", t: "A standard cost gives a ready basis for **cost-plus quotes** and for estimating the cost of extra work." },
        { h: "Appraisal and motivation", t: "Standards give managers **targets**. Fair, accepted standards can motivate; unfair ones breed gaming and resentment." },
        { h: "Where it suits", t: "Standards suit **repetitive** output of identical units with stable methods. They fit poorly with one-off jobs, constant change or short product lives." },
        { h: "Services too", t: "Standards can be set per **service unit** (a meal, a patient day, a delivery) where the work is repeated, though output is harder to define." },
        { h: "Costs of the system", t: "Setting, revising and reporting standards takes **time and money**; the system must give more value than it costs." }
      ],
      visual: {
        kind: "cycle", title: "Standards in the control cycle",
        steps: [
          { h: "Set standards", t: "Quantities and prices per unit" },
          { h: "Build budgets", t: "Output x standard cost" },
          { h: "Record actuals", t: "What was used and paid" },
          { h: "Find variances", t: "Actual against standard" },
          { h: "Act and revise", t: "Correct causes or update standards" }
        ]
      },
      terms: [
        { t: "Standard cost", d: "A planned cost for one unit, built from expected quantities of each input at expected prices." },
        { t: "Variance", d: "The difference between an actual result and the standard or budgeted result." },
        { t: "Management by exception", d: "Directing managers' attention to the significant differences from plan and leaving the rest alone." },
        { t: "Standard cost of actual output", d: "What the output actually made should have cost at standard quantities and prices." }
      ],
      traps: [
        { wrong: "Standard costing removes the need to record actual costs.", right: "Variances need actual costs; both are recorded." },
        { wrong: "Every variance should be investigated.", right: "Only significant ones are worth the cost of investigating." },
        { wrong: "Standard costing suits any business.", right: "It suits repetitive, stable work; it fits one-off or fast-changing work poorly." },
        { wrong: "Standards are only for manufacturing.", right: "Repeated services can have standards per service unit." }
      ],
      check: {
        q: "What is management by exception?",
        options: ["Investigating every variance", "Focusing on significant variances", "Ignoring adverse variances"],
        answer: 1,
        why: "Management by exception directs attention to the significant differences from plan so managers do not spend time on small ones."
      }
    },
    d3b: {
      cap: "Setting standards",
      tldr: "Standards are set from specifications, work study, buyers and HR, at ideal, attainable, current or basic levels of difficulty.",
      icon: "layers",
      points: [
        { h: "Material quantity", t: "From the product **specification** or recipe, plus an allowance for **normal loss**: input = output needed ÷ (1 − loss rate)." },
        { h: "Material price", t: "From **purchasing**: expected prices for the period, allowing for discounts, inflation and the quality to be bought." },
        { h: "Labour time and rate", t: "Time from **work study** or past records, grossed up for normal **idle time**: hours paid = productive hours ÷ (1 − idle rate). Rates from HR and pay agreements." },
        { h: "Overheads", t: "Rates from the overhead **budget** divided by budgeted activity (labour or machine hours)." },
        { h: "Ideal standard", t: "Perfect conditions: no waste, idle time or breakdowns. Shows the **cost of inefficiency** but is never met and can **demotivate**." },
        { h: "Attainable standard", t: "Allows for **normal** losses and idle time: demanding but reachable by efficient work. Usually the best for **motivation** and control." },
        { h: "Current and basic", t: "A **current** standard reflects today's conditions, inefficiencies included. A **basic** standard is kept unchanged for years to show **trends**." },
        { h: "Who takes part", t: "Involving the managers who must meet a standard helps them **accept** it, but they may build in slack. Accountants coordinate." }
      ],
      visual: {
        kind: "scale", title: "How hard is the standard?",
        left: { h: "Easy", t: "Little push to improve" },
        right: { h: "Hard", t: "Missed, and may demotivate" },
        marks: [{ at: 25, h: "Current" }, { at: 60, h: "Attainable" }, { at: 95, h: "Ideal" }]
      },
      terms: [
        { t: "Ideal standard", d: "A standard that assumes perfect working conditions, with no waste, idle time or breakdowns." },
        { t: "Attainable standard", d: "A standard that efficient work can meet, with allowances for normal losses and idle time." },
        { t: "Current standard", d: "A standard based on present working conditions, including their inefficiencies." },
        { t: "Basic standard", d: "A standard left unchanged over a long period so that trends can be seen." },
        { t: "Work study", d: "The measurement of how a task is done and how long it should take." }
      ],
      example: {
        scenario: "Linmere Ltd's product contains 6.3 kg of material that costs $5 a kg; 10% of material put in is lost in normal working. It needs 1.8 productive hours of labour at $14 an hour, and normal idle time is 10% of hours paid.",
        steps: [
          "Material input = 6.3 ÷ (1 − 0.10) = 7 kg.",
          "Standard material cost = 7 x $5 = $35.",
          "Hours paid = 1.8 ÷ (1 − 0.10) = 2 hours.",
          "Standard labour cost = 2 x $14 = $28."
        ],
        answer: "The standard card shows material of $35 (7 kg at $5) and labour of $28 (2 hours at $14)."
      },
      traps: [
        { wrong: "Add the loss percentage to the output quantity.", right: "Divide by (1 − loss rate): 6.3 kg with 10% loss needs 7 kg, not 6.93 kg." },
        { wrong: "Ideal standards motivate best.", right: "They are never met; attainable standards usually motivate better." },
        { wrong: "A basic standard is a fair target this year.", right: "It is kept unchanged to show trends, so it soon stops being a fair target." }
      ],
      check: {
        q: "Which standard allows for normal waste and idle time?",
        options: ["Ideal", "Attainable", "Basic"],
        answer: 1,
        why: "An attainable standard can be met by efficient work because it allows for normal losses; an ideal standard allows none."
      }
    },
    d3c: {
      cap: "Flexing the budget",
      tldr: "Flex the budget to actual output first; only then do cost and revenue variances show performance, not just a change in volume.",
      icon: "chart",
      points: [
        { h: "Why flex", t: "A fixed budget is set for one level of output. If actual output differs, comparing costs with it mixes up **volume** with **efficiency and prices**." },
        { h: "How to flex", t: "Recalculate revenue and variable costs at **actual output** x the budgeted rate per unit; keep fixed costs at the **budgeted total**." },
        { h: "Semi-variable costs", t: "Split them into fixed and variable parts, for example with the **high-low method**, then flex only the variable part." },
        { h: "Stepped costs", t: "A cost fixed within a range (a supervisor per 5,000 units) is flexed to the **step** that the actual output needs." },
        { h: "Two kinds of difference", t: "Fixed budget against flexed budget is the **sales volume** effect. Flexed budget against actual gives the **price and efficiency** variances." },
        { h: "Fairer appraisal", t: "A manager who made more units should not be blamed for spending more on materials. Flexing shows whether each unit cost what it should." },
        { h: "Limits", t: "Flexing assumes costs behave as **fixed or variable** in a straight line over the range, which may not hold far from budgeted output." }
      ],
      visual: {
        kind: "flow", title: "From fixed budget to actual",
        steps: [
          { h: "Fixed budget", t: "Budgeted output" },
          { h: "Sales volume variance", t: "Difference in units x standard margin" },
          { h: "Flexed budget", t: "Actual output at budgeted rates" },
          { h: "Price and efficiency variances", t: "What each unit actually earned and cost" },
          { h: "Actual results", t: "Actual output at actual rates" }
        ]
      },
      terms: [
        { t: "Fixed budget", d: "A budget prepared for one planned level of activity and not changed when activity changes." },
        { t: "Flexed budget", d: "The budget recalculated for the actual level of activity, with variable items changed and fixed items kept." },
        { t: "Sales volume variance", d: "The effect on profit of selling a different number of units from budget, valued at the standard margin per unit." }
      ],
      example: {
        scenario: "Ashdown Ltd budgeted to sell 5,000 units at $60, with materials of $20 a unit, labour of $14 a unit and fixed costs of $70,000. It sold 5,400 units for $318,600; materials cost $110,700, labour $74,520 and fixed costs $72,000.",
        steps: [
          "Fixed budget profit = 5,000 x ($60 − $20 − $14) − $70,000 = $60,000.",
          "Flexed budget at 5,400 units: revenue $324,000, materials $108,000, labour $75,600, fixed $70,000; profit $70,400.",
          "Actual profit = $318,600 − $110,700 − $74,520 − $72,000 = $61,380.",
          "Sales volume variance = $70,400 − $60,000 = $10,400 (F): 400 units more at $26 of contribution.",
          "Against the flexed budget: revenue $5,400 (A), materials $2,700 (A), labour $1,080 (F), fixed $2,000 (A): net $9,020 (A)."
        ],
        answer: "Profit is $1,380 above the fixed budget, but that hides $10,400 gained on volume and $9,020 lost on prices and costs."
      },
      traps: [
        { wrong: "Compare actual costs with the fixed budget.", right: "At a different output that mixes volume with efficiency; compare with the flexed budget." },
        { wrong: "Flex fixed costs in proportion to output.", right: "Fixed costs stay at the budgeted total in the flexed budget." },
        { wrong: "Flex a semi-variable cost in full.", right: "Flex only its variable part; the fixed part stays." }
      ],
      check: {
        q: "In a flexed budget, how are fixed costs shown?",
        options: ["At the budgeted total", "In proportion to actual output", "At the actual amount spent"],
        answer: 0,
        why: "Fixed costs do not change with output, so the flexed budget keeps them at the budgeted total; only variable items are flexed."
      }
    },
    d3d: {
      cap: "Controllability",
      tldr: "Judge managers only on what they can control: separate controllable from uncontrollable costs and report them apart.",
      icon: "target",
      points: [
        { h: "The principle", t: "A manager should be held responsible only for the costs, revenues and assets they can **influence**. Otherwise targets feel unfair and do not guide action." },
        { h: "Responsibility centres", t: "A **cost centre** answers for costs; a **revenue centre** for sales; a **profit centre** for both; an **investment centre** also for the assets used." },
        { h: "Controllable profit", t: "Revenue − variable costs − **fixed costs the manager controls**. Costs that are traceable but set elsewhere, and head-office charges, come below it." },
        { h: "Grey areas", t: "Few costs are wholly controllable. A buyer controls the supplier chosen but not world prices; a manager controls hours but not the agreed **pay rate**." },
        { h: "Shared causes", t: "One variance may have several causes in several departments: poor material bought cheaply hurts production's usage. Look at **causes**, not just where a variance lands." },
        { h: "Report both", t: "Reports can show uncontrollable items **separately**, so managers see the full cost of their unit but are judged on the controllable part." },
        { h: "Planning and operational", t: "Revising a standard for changes outside anyone's control, such as a world price shift, separates **planning** from **operational** variances, which managers do control." }
      ],
      visual: {
        kind: "compare", title: "Responsibility centres",
        cols: ["Manager answers for", "Typical measure"],
        rows: [
          { h: "Cost centre", cells: ["Costs", "Cost variances"] },
          { h: "Revenue centre", cells: ["Sales revenue", "Sales variances"] },
          { h: "Profit centre", cells: ["Costs and revenues", "Controllable profit"] },
          { h: "Investment centre", cells: ["Profit and assets used", "ROI or residual income"] }
        ]
      },
      terms: [
        { t: "Controllability principle", d: "The rule that managers should be judged only on the items they are able to influence." },
        { t: "Controllable cost", d: "A cost that a given manager can significantly influence in a given period." },
        { t: "Responsibility accounting", d: "A system that reports costs, revenues and assets to the manager responsible for them." },
        { t: "Controllable profit", d: "Revenue less variable costs and the fixed costs a manager can control." }
      ],
      example: {
        scenario: "The Western division of Coldharbour Ltd had sales of $650,000, variable costs of $380,000 and fixed costs of $175,000: $95,000 set by the divisional manager, $45,000 of depreciation on equipment chosen by head office, and a $35,000 share of head-office costs.",
        steps: [
          "Contribution = $650,000 − $380,000 = $270,000.",
          "Controllable profit = $270,000 − $95,000 = $175,000.",
          "Traceable profit = $175,000 − $45,000 = $130,000.",
          "Profit after the head-office share = $130,000 − $35,000 = $95,000."
        ],
        answer: "The manager should be judged on controllable profit of $175,000; the division's own contribution to the company is $130,000."
      },
      traps: [
        { wrong: "A cost belongs to the department where the variance is reported.", right: "Trace the cause: another department may have caused it." },
        { wrong: "Head-office charges belong in a manager's controllable profit.", right: "They are not controllable by the manager; show them below." },
        { wrong: "Leave uncontrollable costs out of reports.", right: "Show them separately, so the full cost is seen but not judged." }
      ],
      check: {
        q: "Which centre's manager is responsible for costs, revenues and the assets used?",
        options: ["Cost centre", "Profit centre", "Investment centre"],
        answer: 2,
        why: "An investment centre manager answers for profit and for the capital invested, so ROI or residual income is used to measure them."
      }
    },
    d3e: {
      cap: "Standards in change",
      tldr: "In fast-changing, quality-led businesses, standards go stale, can drive wrong behaviour and may demotivate unless used with care.",
      icon: "warning",
      points: [
        { h: "Standards go stale", t: "When prices, methods or products change fast, a standard set once a year is soon **out of date**, so variances show old plans, not performance." },
        { h: "Short product lives", t: "Products that change often leave little time to set and use standards; much cost is fixed at **design**, before production starts." },
        { h: "Continuous improvement", t: "TQM and kaizen aim to get **better every period**. A fixed standard implies that meeting it is enough, which works against this." },
        { h: "Wrong behaviour", t: "Chasing favourable price variances can lead to buying **cheap, poor** material or **bulk** buying that defeats JIT; chasing efficiency can build unwanted **inventory**." },
        { h: "Motivation", t: "Standards that staff see as unfair or unreachable, or that are imposed, **demotivate**. Those seen as stretching but fair, and agreed, motivate." },
        { h: "Gaming and slack", t: "Managers who help set standards may build in **slack**; managers judged harshly may hide problems or shift costs between periods." },
        { h: "Blame and teamwork", t: "Reporting variances to individuals can create a **blame culture** and discourage teamwork when causes are shared." },
        { h: "Making them work", t: "Revise standards more often, use attainable ones, involve staff, add **non-financial** and quality measures, and use variances to learn, not to punish." }
      ],
      visual: {
        kind: "compare", title: "Traditional standards and the modern business",
        cols: ["Traditional standard costing", "Fast-changing business"],
        rows: [
          { h: "Products", cells: ["Long runs of the same item", "Short lives, frequent change"] },
          { h: "Aim", cells: ["Meet the standard", "Improve every period"] },
          { h: "Focus", cells: ["Cost and price", "Quality, speed, customers"] },
          { h: "Revised", cells: ["Once a year", "As conditions change"] }
        ]
      },
      terms: [
        { t: "Budget slack", d: "An allowance built into a target by the person who must meet it, to make it easier to achieve." },
        { t: "Continuous improvement", d: "A steady effort to make processes and products better each period, not just to meet a fixed target." },
        { t: "Just-in-time", d: "A system of producing and buying only what is needed, when it is needed, keeping inventory as low as possible." }
      ],
      traps: [
        { wrong: "A favourable variance always means good performance.", right: "It may come from cheap material, a stale standard or slack." },
        { wrong: "Tighter standards always lift effort.", right: "Standards seen as unreachable lower effort and invite gaming." },
        { wrong: "Standard costing has no place in modern businesses.", right: "It still helps where work repeats, if standards are revised and used with other measures." }
      ],
      check: {
        q: "Why can a price variance target conflict with just-in-time buying?",
        options: ["It rewards bulk buying for discounts", "It rewards small, frequent orders", "It ignores material prices"],
        answer: 0,
        why: "A buyer chasing favourable price variances may buy in bulk for discounts, building the inventory that just-in-time tries to avoid."
      }
    }
  },
  questions: [
    {
      id: "d3a-01", o: "d3a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are uses of a standard costing system?",
      options: [
        "Valuing inventory at a predetermined cost",
        "Directing attention to significant variances",
        "Removing the need for a cash budget",
        "Replacing the financial statements",
        "Setting the rate of corporation tax"
      ],
      answer: [0, 1],
      wrong: {
        2: "Standard costs feed cost budgets, but cash still has to be planned separately.",
        3: "Standards are an internal tool; financial statements are still prepared.",
        4: "Tax rates are set by governments, not by a costing system."
      },
      why: "Standards give a simple basis for valuing inventory and, through variances, let managers manage by exception.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-02", o: "d3a", type: "mc", marks: 2, diff: 2,
      stem: "In which business would a standard costing system be most useful?",
      options: [
        "A firm of architects designing one-off buildings",
        "A software start-up changing its product every single month",
        "A bottler filling the same bottles on a line every day",
        "A film studio making a different film each year"
      ],
      answer: 2,
      wrong: {
        0: "One-off designs have no repeated unit for which a standard can be set.",
        1: "A product changing monthly would make standards out of date almost at once.",
        3: "Each film is different, so there is no standard unit to compare against."
      },
      why: "Standard costing suits repetitive output of identical units with stable methods, where expected inputs per unit can be measured and reused.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-03", o: "d3a", type: "mc", marks: 2, diff: 2,
      stem: "Rhian, operations director of Tellford Ltd, receives a report of 60 variances each month and asks her managers to examine only those over 5% of standard. What use of standard costing does this show?",
      options: [
        "Valuing closing inventory",
        "Setting selling prices",
        "Zero-based budgeting",
        "Management by exception"
      ],
      answer: 3,
      wrong: {
        0: "Valuing inventory is another use of standards, but not what Rhian is doing.",
        1: "Nothing in her instruction concerns prices.",
        2: "Zero-based budgeting builds budgets from nothing; it is not about variances."
      },
      why: "Focusing on the significant variances and leaving the small ones is management by exception, one of the main control uses of standards.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-04", o: "d3a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the uses of standard costs true or false?",
      rows: [
        "Budgeted output times standard cost gives a quick cost budget.",
        "With standard costing, actual costs need not be recorded.",
        "A standard cost can be a basis for a cost-plus quotation.",
        "Standards can be set for repeated services, such as a meal served."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Standards are the building blocks of budgets and a basis for quotes, and repeated services can have them. Actual costs are still recorded, since variances need them.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-05", o: "d3a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: Valuing inventory at standard cost makes record-keeping simpler. 2: Standard costing is worth having whatever it costs to run. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is wrong: a system must give more value than it costs; statement 1 is right.",
        2: "Statement 2 is wrong: setting and revising standards has a cost that must be justified.",
        3: "Statement 1 is right: one standard cost per unit replaces tracking actual batch costs."
      },
      why: "Standard costs simplify inventory valuation, but setting, revising and reporting them costs time and money, so the benefits must outweigh the costs.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-06", o: "d3a", type: "mc", marks: 2, diff: 2,
      stem: "A hospital wants to use standard costs. Which unit would be the most suitable basis for a standard?",
      options: [
        "The hospital's total annual spending",
        "A patient day on a general ward",
        "The cost of the building",
        "The number of staff employed"
      ],
      answer: 1,
      wrong: {
        0: "A total for the year is a budget, not a cost per unit of service.",
        2: "The cost of the building is a single asset, not a repeated unit of work.",
        3: "A headcount is a resource, not a unit of output."
      },
      why: "Standards need a repeated unit of output. A patient day on a ward is repeated many times, so a standard cost per patient day can be set and compared.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-07", o: "d3a", type: "num", marks: 2, diff: 1,
      stem: "A firm values inventory at standard cost. Each unit has a standard cost of $36. At the month end it holds 1,250 finished units, which actually cost $46,300 to make. At what value is the inventory shown? Give your answer to the nearest $.",
      answer: { value: 45000, dp: 0, unit: "$" },
      steps: [
        "Inventory at standard = units x standard cost per unit.",
        "1,250 x $36 = $45,000."
      ],
      why: "Under standard costing inventory is valued at standard cost; the $1,300 difference from actual is written off as variances in the period.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-08", o: "d3a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT usually a purpose of setting standard costs?",
      options: [
        "Giving targets that managers are judged against",
        "Providing a base for building cost budgets",
        "Giving a yardstick for measuring variances",
        "Showing the actual cash spent in the period"
      ],
      answer: 3,
      wrong: {
        0: "Standards act as targets for performance appraisal.",
        1: "Budgeted output times standard cost gives the cost budgets.",
        2: "Variances are measured against standards."
      },
      why: "Standards are planned costs per unit. Actual cash spent is recorded in the accounts and the cash book; a standard does not show it.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-09", o: "d3a", type: "mr", marks: 2, diff: 2,
      stem: "Bellam Ltd is thinking of introducing standard costing. Which TWO features of its business make standard costing LESS suitable?",
      options: [
        "Most products are made to each customer's own design",
        "Its methods and suppliers have been the same for years",
        "Product designs change every few months",
        "It makes long runs of a few standard products",
        "Its labour rates are set in a two-year pay agreement"
      ],
      answer: [0, 2],
      wrong: {
        1: "Stable methods and suppliers make standards easier to set and keep.",
        3: "Long runs of standard products are exactly what standard costing suits.",
        4: "A known pay rate helps in setting the labour rate standard."
      },
      why: "Custom work has no repeated unit, and frequent design changes make standards go out of date, so both weaken the case for standard costing.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-10", o: "d3a", type: "mc", marks: 2, diff: 3,
      stem: "Teodor manages a factory that uses standard costing. He wants to know why the factory made $40,000 less profit than budgeted. How do standard costs help him most?",
      options: [
        "They show which inputs and prices differ from plan",
        "They show the profit is correct as reported",
        "They show the cash position at the end of the period",
        "They remove the shortfall from the accounts"
      ],
      answer: 0,
      wrong: {
        1: "Standards do not audit the accuracy of reported profit.",
        2: "Cash is shown by a cash flow statement or the bank balance, not by standards.",
        3: "Variances explain the shortfall; they do not remove it."
      },
      why: "Breaking the shortfall into variances by input and by price or quantity shows where actual results left the plan, which points to causes and to who should act.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-11", o: "d3a", type: "mc", marks: 2, diff: 2,
      stem: "Standard costs help a firm quote for new work quickly because a standard cost is a ________ cost per unit. Which word correctly completes this sentence?",
      options: ["historical", "predetermined", "replacement", "sunk"],
      answer: 1,
      wrong: {
        0: "A historical cost records the past; a standard is set in advance.",
        2: "Replacement cost is the current cost of replacing an asset.",
        3: "A sunk cost has already been spent and is irrelevant to decisions."
      },
      why: "A standard cost is set in advance from expected quantities and prices, so it is ready to use as soon as a quote is needed.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-12", o: "d3a", type: "match", marks: 2, diff: 2,
      stem: "Match each activity to the use of standard costs it shows.",
      rows: [
        "Showing closing finished goods at cost per unit times units held",
        "Multiplying planned output by the cost per unit to set the materials budget",
        "Adding a 30% mark-up to the cost per unit to set a price",
        "Reporting the difference between actual and standard labour cost"
      ],
      cols: ["Planning", "Control", "Inventory valuation", "Pricing"],
      answer: [2, 0, 3, 1],
      why: "Budget building is planning, variances are control, valuing units held is inventory valuation, and a mark-up on cost is pricing.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-13", o: "d3a", type: "mc", marks: 2, diff: 2,
      stem: "A firm's standards were set three years ago and never revised. Its variances are large every month. What is the most likely consequence?",
      options: [
        "Managers can safely rely on the variances to judge performance",
        "Variances reflect out-of-date plans more than performance",
        "Inventory values will be more accurate than before",
        "The firm no longer needs to investigate any variance"
      ],
      answer: 1,
      wrong: {
        0: "Stale standards make variances a poor guide to performance.",
        2: "Old standards make inventory values less, not more, accurate.",
        3: "Large variances still need explaining; they may hide real problems."
      },
      why: "Standards must be kept up to date to be useful. When they are stale, variances mainly show that conditions have changed since the standard was set.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-14", o: "d3a", type: "mc", marks: 2, diff: 3,
      stem: "Consider these statements. 1: Standard costing can motivate staff when the standards are seen as fair and achievable. 2: Standard costing gives managers information for planning as well as for control. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: {
        0: "Statement 2 is also right: standards are the basis of cost budgets.",
        1: "Statement 1 is also right: accepted, achievable targets tend to motivate.",
        3: "Both describe accepted uses of standard costing."
      },
      why: "Standards serve planning (budgets), control (variances) and motivation (targets), provided they are seen as fair.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-01", o: "d3b", type: "num", marks: 2, diff: 2,
      stem: "A product contains 4.5 kg of material costing $6 a kg. In normal working 10% of the material put into the process is lost. What is the standard material cost of one unit? Give your answer to the nearest $.",
      answer: { value: 30, dp: 0, unit: "$" },
      steps: [
        "Input needed = 4.5 ÷ (1 − 0.10) = 5 kg.",
        "Standard material cost = 5 x $6 = $30."
      ],
      why: "An attainable standard allows for normal loss: the output quantity is grossed up by dividing by the share of input that survives, then costed at the standard price.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-02", o: "d3b", type: "mc", marks: 2, diff: 2,
      stem: "A unit needs 2.7 productive hours of labour, paid at $16 an hour. Normal idle time is 10% of hours paid. What is the standard labour cost of one unit?",
      options: ["$43.20", "$47.52", "$52.80", "$48.00"],
      answer: 3,
      wrong: {
        0: "This pays only the productive hours and ignores idle time.",
        1: "This adds 10% to the productive hours instead of dividing by 0.9.",
        2: "This grosses up the hours correctly and then adds a further 10%."
      },
      why: "Productive time is 90% of hours paid, so hours paid = 2.7 ÷ 0.9 = 3 hours; 3 x $16 = $48.00.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-03", o: "d3b", type: "match", marks: 2, diff: 1,
      stem: "Match each description to the type of standard.",
      rows: [
        "Allows for normal waste; reachable with efficient work",
        "Unchanged for years so trends can be followed",
        "No allowance for waste, idle time or breakdowns",
        "Based on today's conditions, inefficiencies and all"
      ],
      cols: ["Ideal", "Attainable", "Current", "Basic"],
      answer: [1, 3, 0, 2],
      why: "Ideal assumes perfection; attainable allows normal losses; current reflects present conditions; basic is kept unchanged to show trends.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-04", o: "d3b", type: "mc", marks: 2, diff: 2,
      stem: "Gethin's managers set labour time standards from the fastest times ever recorded, with no allowance for idle time. Staff now say the targets are pointless, and every efficiency variance is adverse. Which type of standard has been set?",
      options: [
        "An attainable standard",
        "A current standard",
        "An ideal standard",
        "A basic standard"
      ],
      answer: 2,
      wrong: {
        0: "An attainable standard allows for normal idle time and can be met.",
        1: "A current standard reflects normal present conditions, not the fastest times.",
        3: "A basic standard is an old, unrevised one; nothing says these were set long ago."
      },
      why: "A standard that assumes perfect conditions is ideal. It is almost never met, so variances are always adverse and staff may lose motivation.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-05", o: "d3b", type: "match", marks: 2, diff: 2,
      stem: "When standards are set, which source would usually provide each figure?",
      rows: ["Kilograms of material per unit", "Expected price per kilogram", "Labour time per unit", "Hourly rate of pay"],
      cols: ["Purchasing", "Product specification", "Work study", "HR and pay agreements"],
      answer: [1, 0, 2, 3],
      why: "The specification or recipe sets quantities, buyers know expected prices, work study measures task times, and HR knows agreed pay rates.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-06", o: "d3b", type: "num", marks: 2, diff: 2,
      stem: "A material costs $20 a kg until 30 June and is expected to cost $22 a kg from 1 July. Purchases are spread evenly over the calendar year. The standard price is set as the expected average price for the year. What is the standard price per kg? Give your answer to the nearest $.",
      answer: { value: 21, dp: 0, unit: "$" },
      steps: [
        "Half the year's purchases at $20 and half at $22.",
        "Average price = ($20 + $22) ÷ 2 = $21."
      ],
      why: "Setting the price standard at the expected average for the year avoids favourable variances early in the year and adverse ones later.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-07", o: "d3b", type: "mc", marks: 2, diff: 2,
      stem: "Which type of standard is generally thought most likely to motivate staff and give useful control information?",
      options: ["Ideal", "Basic", "Attainable", "Current"],
      answer: 2,
      wrong: {
        0: "Ideal standards are never met, so they tend to discourage staff.",
        1: "Basic standards are out of date, so they set no fair target.",
        3: "Current standards build in today's inefficiencies, giving little push to improve."
      },
      why: "An attainable standard is demanding but reachable, so staff tend to accept it, and variances from it point to real problems.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-08", o: "d3b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO are drawbacks of letting managers set the standards they will be judged against?",
      options: [
        "They may build slack into the standards",
        "They may set standards that suit them rather than the business",
        "They know the process well",
        "They are more likely to accept the standards",
        "Standards may reflect real working conditions"
      ],
      answer: [0, 1],
      wrong: {
        2: "Knowing the process well is a benefit of involving them.",
        3: "Acceptance is a benefit, not a drawback.",
        4: "Realistic standards are a benefit of participation."
      },
      why: "Participation brings knowledge and acceptance, but managers judged on a standard have a reason to make it easy, so slack and self-serving targets are the risks.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-09", o: "d3b", type: "num", marks: 2, diff: 3,
      stem: "A finished unit needs 3.6 kg of material. 20% of the material put into the process is lost in normal working. The material costs $7.50 a kg. What is the standard material cost of one unit? Give your answer to two decimal places.",
      answer: { value: 33.75, dp: 2, unit: "$" },
      steps: [
        "Input needed = 3.6 ÷ (1 − 0.20) = 4.5 kg.",
        "Standard material cost = 4.5 x $7.50 = $33.75."
      ],
      why: "Only 80% of input becomes output, so the input needed is the output quantity divided by 0.8, then costed at the standard price.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-10", o: "d3b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: An ideal standard can show management how much inefficiency is costing. 2: A basic standard is the best target for this year's performance. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is wrong: a basic standard is kept unchanged for years; statement 1 is right.",
        2: "Statement 2 is wrong: an old, unrevised standard is a poor current target.",
        3: "Statement 1 is right: the gap from perfection measures the cost of waste."
      },
      why: "The difference between actual and an ideal standard shows the full cost of waste and idle time. A basic standard shows trends, not a fair current target.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-11", o: "d3b", type: "mc", marks: 2, diff: 2,
      stem: "Varga Ltd is setting a material price standard. Which factor should the buyer take into account?",
      options: [
        "The price paid for the material five years ago",
        "The material quantity in the product specification",
        "Expected price rises and available bulk discounts",
        "The labour time needed to use the material"
      ],
      answer: 2,
      wrong: {
        0: "A price from five years ago would give an out-of-date standard.",
        1: "The quantity sets the usage standard, not the price.",
        3: "Labour time is part of the labour standard."
      },
      why: "A price standard should reflect what is expected to be paid in the period: forecast rises, discounts for the planned order sizes and the quality to be bought.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-12", o: "d3b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about setting standards true or false?",
      rows: [
        "An attainable standard allows for normal idle time.",
        "Hours paid are found by multiplying productive hours by (1 + idle rate).",
        "Work study can be used to set the standard time for a task.",
        "A current standard assumes perfect conditions."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Attainable standards allow normal idle time, and work study measures task times. Hours paid are productive hours divided by (1 − idle rate), and it is the ideal standard that assumes perfection.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-13", o: "d3b", type: "num", marks: 2, diff: 2,
      stem: "A unit needs 1.6 productive hours. Normal idle time is 20% of hours paid and the rate is $15 an hour. Variable overhead is charged at $5 per hour paid. What is the standard labour and variable overhead cost of one unit in total? Give your answer to the nearest $.",
      answer: { value: 40, dp: 0, unit: "$" },
      steps: [
        "Hours paid = 1.6 ÷ (1 − 0.20) = 2 hours.",
        "Labour = 2 x $15 = $30.",
        "Variable overhead = 2 x $5 = $10.",
        "Total = $30 + $10 = $40."
      ],
      why: "Idle time grosses up the hours paid, and both labour and variable overhead charged per hour paid use those 2 hours.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-14", o: "d3b", type: "mc", marks: 2, diff: 3,
      stem: "Ayla is the cost accountant at Pernice Ltd, which is starting a programme of continuous improvement. Which approach to standards fits the programme best?",
      options: [
        "Basic standards kept for five years",
        "Ideal standards fixed once and never changed",
        "Current standards that build in all of today's waste",
        "Attainable standards tightened as gains are made"
      ],
      answer: 3,
      wrong: {
        0: "Basic standards are unchanged for years and would not reflect improvements.",
        1: "Ideal standards are never met and, fixed for ever, ignore progress.",
        2: "Current standards accept today's waste, the opposite of improving."
      },
      why: "Continuous improvement needs targets that move: attainable standards revised as each improvement is achieved keep the target fair but demanding.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-01", o: "d3c", type: "num", marks: 2, diff: 2,
      stem: "Pomfrey Ltd budgeted to sell 10,000 units at $50, with materials of $15 a unit, labour of $12 a unit and fixed costs of $80,000. It actually sold 9,000 units. What is the flexed budget profit? Give your answer to the nearest $.",
      answer: { value: 127000, dp: 0, unit: "$" },
      steps: [
        "Contribution per unit = $50 − $15 − $12 = $23.",
        "Flexed contribution = 9,000 x $23 = $207,000.",
        "Flexed budget profit = $207,000 − $80,000 = $127,000."
      ],
      why: "The flexed budget recalculates revenue and variable costs at actual volume and keeps fixed costs at the budgeted total.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-02", o: "d3c", type: "mc", marks: 2, diff: 2,
      stem: "Corwen Ltd budgeted to sell 8,000 units at $40, with materials of $12 a unit, labour of $9 a unit and fixed costs of $60,000. It actually made and sold 8,600 units, with the results below. What is the total variance of actual profit from the flexed budget?",
      table: { caption: "Corwen Ltd: actual results for 8,600 units", head: ["Item", "Actual"], rows: [["Revenue", "$338,000"], ["Materials", "$106,000"], ["Labour", "$75,000"], ["Fixed costs", "$62,000"]] },
      options: ["$8,400 (A)", "$8,400 (F)", "$3,000 (F)", "$11,400 (F)"],
      answer: 0,
      wrong: {
        1: "The size is right, but actual profit ($95,000) is below the flexed $103,400, so it is adverse.",
        2: "This compares actual profit with the fixed budget profit of $92,000.",
        3: "This is the sales volume variance: 600 extra units at $19 of contribution."
      },
      why: "Flexed profit = 8,600 x ($40 − $12 − $9) − $60,000 = $103,400. Actual profit = $338,000 − $106,000 − $75,000 − $62,000 = $95,000: $8,400 below the flexed budget, adverse.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3c-03", o: "d3c", type: "num", marks: 2, diff: 2,
      stem: "Maintenance cost is semi-variable. The budget shows $26,000 at 8,000 units and $34,000 at 12,000 units. Actual output was 11,000 units. What maintenance cost should the flexed budget show? Give your answer to the nearest $.",
      answer: { value: 32000, dp: 0, unit: "$" },
      steps: [
        "Variable cost per unit = ($34,000 − $26,000) ÷ (12,000 − 8,000) = $2.",
        "Fixed part = $26,000 − 8,000 x $2 = $10,000.",
        "Flexed cost at 11,000 units = $10,000 + 11,000 x $2 = $32,000."
      ],
      why: "A semi-variable cost is split into fixed and variable parts with the high-low method; only the variable part is flexed to actual output.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-04", o: "d3c", type: "mc", marks: 2, diff: 2,
      stem: "Why should a budget be flexed to actual output before cost variances are calculated?",
      options: [
        "So that fixed costs can be spread over actual output",
        "So that the budget agrees with the actual results",
        "So that cost variances are not distorted by volume",
        "So that the sales volume variance disappears"
      ],
      answer: 2,
      wrong: {
        0: "Fixed costs stay at the budgeted total in the flexed budget.",
        1: "The aim is a fair comparison, not to make the budget match actual.",
        3: "The sales volume variance remains: it is the difference between the fixed and the flexed budget."
      },
      why: "Higher output naturally costs more in total. Flexing sets what that actual output should have cost, so variances measure prices and efficiency, not volume.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-05", o: "d3c", type: "mc", marks: 2, diff: 2,
      stem: "Tarrant Ltd budgeted materials at $8 a unit for 12,000 units ($96,000). It made and sold 11,000 units, and materials cost $90,200. What is the materials variance against the flexed budget?",
      options: ["$5,800 (F)", "$2,200 (A)", "$2,200 (F)", "$8,000 (F)"],
      answer: 1,
      wrong: {
        0: "This compares actual cost with the fixed budget; the saving is just the lower volume.",
        2: "The size is right, but actual cost ($90,200) is above the flexed $88,000: adverse.",
        3: "This is the difference between the fixed and flexed budgets, a volume effect."
      },
      why: "Flexed materials = 11,000 x $8 = $88,000. Actual $90,200 is $2,200 more: adverse. The fixed budget comparison wrongly suggests a saving.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3c-06", o: "d3c", type: "num", marks: 2, diff: 2,
      stem: "A company budgeted to sell 15,000 units with a standard contribution of $14 a unit. It sold 16,200 units. What is the sales volume contribution variance? Give the size of the variance to the nearest $.",
      answer: { value: 16800, dp: 0, unit: "$" },
      steps: [
        "Extra units = 16,200 − 15,000 = 1,200.",
        "Variance = 1,200 x $14 = $16,800 (F)."
      ],
      why: "The sales volume variance is the difference between budgeted and actual units valued at the standard contribution per unit; it equals fixed budget profit less flexed budget profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3c-07", o: "d3c", type: "mc", marks: 2, diff: 3,
      stem: "A hotel budgets laundry at $5,000 a month plus $6 per room night, for 4,000 room nights. It sold 4,600 room nights and laundry cost $32,000. What is the laundry cost variance against the flexed budget?",
      options: ["$3,000 (A)", "$600 (F)", "$1,350 (F)", "$600 (A)"],
      answer: 1,
      wrong: {
        0: "This compares the actual cost with the fixed budget of $29,000.",
        2: "This flexes the fixed $5,000 as well, at $7.25 a room night.",
        3: "The size is right, but actual cost is below the flexed $32,600, so it is favourable."
      },
      why: "Flexed cost = $5,000 + 4,600 x $6 = $32,600; actual $32,000 is $600 less: favourable.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-08", o: "d3c", type: "num", marks: 2, diff: 3,
      stem: "Using the data below for Kilbride Ltd, what is the flexed budget profit? Give your answer to the nearest $.",
      table: { caption: "Kilbride Ltd: budget for 20,000 units; actual output and sales 18,500 units", head: ["Item", "Budget"], rows: [["Selling price per unit", "$30"], ["Variable cost per unit", "$18"], ["Power: fixed part", "$12,000"], ["Power: variable part per unit", "$1.50"], ["Other fixed costs", "$90,000"]] },
      answer: { value: 92250, dp: 0, unit: "$" },
      steps: [
        "Contribution per unit = $30 − $18 − $1.50 = $10.50.",
        "Flexed contribution = 18,500 x $10.50 = $194,250.",
        "Fixed costs = $12,000 + $90,000 = $102,000.",
        "Flexed budget profit = $194,250 − $102,000 = $92,250."
      ],
      why: "Only the variable parts are flexed to the 18,500 units; the fixed part of power and the other fixed costs stay at their budgeted totals.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-09", o: "d3c", type: "num", marks: 2, diff: 2,
      stem: "A factory needs one supervisor for each 5,000 units of output or part of 5,000, at $30,000 each. The budget was for 10,000 units; actual output was 12,000 units. What supervision cost should the flexed budget show? Give your answer to the nearest $.",
      answer: { value: 90000, dp: 0, unit: "$" },
      steps: [
        "12,000 units need 3 supervisors (5,000 + 5,000 + 2,000).",
        "Flexed cost = 3 x $30,000 = $90,000."
      ],
      why: "A stepped cost is flexed to the step the actual output needs, not in proportion to output and not left at the budget for 10,000 units.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-10", o: "d3c", type: "mc", marks: 2, diff: 2,
      stem: "Rosa's department made 20% more units than budgeted, and its total costs were 15% above the fixed budget. Her director praises her for the overspend being 'only' 15%. What is the main weakness of his view?",
      options: [
        "Fixed budgets are always more accurate than flexed ones",
        "Variable costs should not change with output",
        "The overspend should be measured against the original output",
        "It ignores how costs should change with the higher output"
      ],
      answer: 3,
      wrong: {
        0: "A fixed budget is less, not more, useful for control when output changes.",
        1: "Variable costs do change with output, which is why the budget must be flexed.",
        2: "Measuring against the original output is exactly the mistake: it ignores the extra units."
      },
      why: "Only a flexed budget shows what 20% more output should have cost. Since fixed costs do not rise, that may be less than 15% more, so she may have overspent or saved.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-11", o: "d3c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about flexed budgets true or false?",
      rows: [
        "Fixed costs stay at the budgeted total in a flexed budget.",
        "A flexed budget keeps variable costs at their budgeted totals.",
        "Fixed budget profit less flexed budget profit is the sales volume variance.",
        "A semi-variable cost is flexed in full."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Variable costs are flexed to actual activity, while fixed costs stay unchanged; the difference from the fixed budget is the volume effect; only the variable part of a semi-variable cost is flexed.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-12", o: "d3c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO are limitations of flexed budgets?",
      options: [
        "They assume costs are either fixed or vary in a straight line",
        "They need costs split into fixed and variable parts, which may be hard",
        "They cannot be used when actual output equals budget",
        "They make every variance favourable",
        "They can only be prepared for service businesses"
      ],
      answer: [0, 1],
      wrong: {
        2: "When output equals budget the flexed and fixed budgets are the same; nothing fails.",
        3: "Flexing does not decide the direction of variances.",
        4: "Flexed budgets are used in manufacturing and services alike."
      },
      why: "Flexing relies on a simple model of cost behaviour, which may not hold far from budgeted output, and on splitting mixed costs, which needs estimates.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-13", o: "d3c", type: "mc", marks: 2, diff: 3,
      stem: "A division's profit was $15,000 below its fixed budget. Its sales volume variance was $25,000 (A). What does this show about the variances against the flexed budget?",
      options: [
        "They total $10,000 (F): prices and costs beat the plan",
        "They total $10,000 (A): prices and costs fell short",
        "They total $40,000 (A): every area did worse than plan",
        "They total $15,000 (A): the same as the total shortfall"
      ],
      answer: 0,
      wrong: {
        1: "If volume lost $25,000 and profit fell only $15,000, the rest must have been gained, not lost.",
        2: "This adds the shortfall and the volume variance instead of netting them.",
        3: "This ignores the volume variance, which explains more than the whole shortfall."
      },
      why: "Total variance = volume + flexed variances: −$15,000 = −$25,000 + x, so x = +$10,000. Prices and efficiency recovered part of the volume loss.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-14", o: "d3c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: When actual output is above budget, comparing actual costs with the fixed budget tends to make cost variances look adverse. 2: A flexed budget uses the budgeted price and cost per unit. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: {
        0: "Statement 2 is also right: flexing keeps budgeted rates per unit and changes only the volume.",
        1: "Statement 1 is also right: more units naturally cost more, so a fixed budget comparison looks like an overspend.",
        3: "Both statements describe how flexing works."
      },
      why: "More output means more variable cost, which a fixed budget shows as an overspend. The flexed budget applies the budgeted rates to actual output to remove this.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-01", o: "d3d", type: "num", marks: 2, diff: 2,
      stem: "Using the data below for the Eastern division of Halbrook Ltd, what is the division's controllable profit? Give your answer to the nearest $.",
      table: { caption: "Halbrook Ltd, Eastern division: the year", head: ["Item", "Amount"], rows: [["Sales", "$800,000"], ["Variable costs", "$450,000"], ["Fixed costs set by the divisional manager", "$120,000"], ["Depreciation of equipment chosen by head office", "$50,000"], ["Share of head-office costs", "$40,000"]] },
      answer: { value: 230000, dp: 0, unit: "$" },
      steps: [
        "Contribution = $800,000 − $450,000 = $350,000.",
        "Controllable profit = $350,000 − $120,000 = $230,000.",
        "The depreciation and head-office share are not controllable by the manager."
      ],
      why: "Controllable profit deducts only the costs the manager can influence. Costs set by head office, even if traceable to the division, come below it.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-02", o: "d3d", type: "mc", marks: 2, diff: 1,
      stem: "The manager of which type of responsibility centre is accountable for costs, revenues and the capital invested?",
      options: ["Cost centre", "Revenue centre", "Profit centre", "Investment centre"],
      answer: 3,
      wrong: {
        0: "A cost centre manager answers for costs only.",
        1: "A revenue centre manager answers for sales only.",
        2: "A profit centre manager answers for costs and revenues, but not for the capital invested."
      },
      why: "An investment centre manager can also decide on assets, so is judged on return on investment or residual income.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-03", o: "d3d", type: "mc", marks: 2, diff: 2,
      stem: "Henrik, a production manager, is judged on a labour rate variance of $9,000 (A). The rate rose because of a national pay agreement signed by head office. What does the controllability principle suggest?",
      options: [
        "Henrik should be held responsible for the variance in full",
        "Henrik should be judged on half the variance",
        "The variance should be shown but not used to judge Henrik",
        "The variance should be hidden from all reports"
      ],
      answer: 2,
      wrong: {
        0: "Henrik could not influence the pay agreement, so judging him on it is unfair.",
        1: "Sharing it out arbitrarily still judges him on something he could not control.",
        3: "Hiding it would lose useful information; it should be reported separately."
      },
      why: "Managers should be judged only on what they can control. The rate rise is outside Henrik's control, so it is reported but excluded from his appraisal.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-04", o: "d3d", type: "match", marks: 2, diff: 2,
      stem: "Is each cost controllable by the manager of a branch of a retail chain?",
      rows: [
        "Overtime worked by branch staff",
        "Rent set in a ten-year lease signed by head office",
        "A share of the chain's advertising costs",
        "Electricity used in the branch"
      ],
      cols: ["Controllable", "Not controllable"],
      answer: [0, 1, 1, 0],
      why: "The branch manager decides overtime and can influence energy use. Rent fixed by a head-office lease and a share of central advertising are set elsewhere.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-05", o: "d3d", type: "mc", marks: 2, diff: 3,
      stem: "Purchasing buys cheap, poor material, giving a favourable price variance. Production then wastes more of it, giving an adverse usage variance. How should the usage variance be treated in appraisal?",
      options: [
        "Charged to production, where it was reported",
        "Ignored, as it is offset by the price variance",
        "Linked to purchasing, which caused it",
        "Charged to the finance department"
      ],
      answer: 2,
      wrong: {
        0: "Charging production for a cause it did not control breaks the controllability principle.",
        1: "The two may not net to nil, and both need explaining.",
        3: "Finance had no part in the cause."
      },
      why: "Variances are interdependent. Responsibility should follow the cause: the buyer's choice of poor material caused the extra usage.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-06", o: "d3d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about the controllability principle are correct?",
      options: [
        "Few costs are wholly controllable by one manager",
        "Uncontrollable costs can be shown separately in reports",
        "Only variable costs are ever controllable",
        "All costs of a division are controllable by its manager",
        "Controllability does not depend on the time period"
      ],
      answer: [0, 1],
      wrong: {
        2: "Some fixed costs, such as discretionary spending, are controllable.",
        3: "Head-office charges and many traceable costs are set elsewhere.",
        4: "More costs become controllable over a longer period, such as a lease that can be renegotiated."
      },
      why: "Most costs are influenced by several people, so control is partial. Reports can show uncontrollable items apart, so managers are judged only on what they control.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-07", o: "d3d", type: "mc", marks: 2, diff: 2,
      stem: "Which is the best measure of a profit centre manager's own performance?",
      options: [
        "Profit after a share of head-office costs",
        "Controllable profit",
        "Total company profit",
        "Revenue only"
      ],
      answer: 1,
      wrong: {
        0: "Head-office costs are outside the manager's control.",
        2: "Company profit depends on many other managers.",
        3: "Revenue ignores the costs the manager also controls."
      },
      why: "Controllable profit includes the revenues and costs the manager can influence and nothing else, so it measures the manager's own performance.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-08", o: "d3d", type: "num", marks: 2, diff: 3,
      stem: "A division's profit after all charges was $95,000. The charges included depreciation of $35,000 on equipment the divisional manager chose to buy and can sell, a head-office management charge of $45,000, and an insurance premium of $20,000 negotiated and charged by head office, which the manager cannot influence. What is the division's controllable profit? Give your answer to the nearest $.",
      answer: { value: 160000, dp: 0, unit: "$" },
      steps: [
        "Add back the costs the manager cannot control: $45,000 head-office charge and $20,000 central insurance.",
        "Depreciation on assets the manager chose is controllable, so it stays deducted.",
        "Controllable profit = $95,000 + $45,000 + $20,000 = $160,000."
      ],
      why: "Controllable profit removes only uncontrollable charges. Depreciation follows the manager's own asset decisions, so it remains.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-09", o: "d3d", type: "mc", marks: 2, diff: 2,
      stem: "World copper prices doubled after the standard was set, so a large adverse copper price variance arose. How can the report best apply the controllability principle?",
      options: [
        "Revise the standard and report a planning variance",
        "Charge the full variance to the buyer",
        "Leave the variance out of all reports",
        "Spread the variance evenly over the next three years"
      ],
      answer: 0,
      wrong: {
        1: "The buyer could not control a world price change.",
        2: "The variance is real and must be reported.",
        3: "Spreading it hides the cause and the period it belongs to."
      },
      why: "Splitting the variance into a planning part (the world price change, uncontrollable) and an operational part (the buyer's own performance) judges the buyer only on what was controllable.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-10", o: "d3d", type: "mc", marks: 2, diff: 2,
      stem: "A cost that a manager cannot influence this year can become controllable over a longer period. Which example best shows this?",
      options: [
        "A tax rate set by the government",
        "A share of the chief executive's annual salary and bonus",
        "The rate of general inflation",
        "A lease that can be renegotiated when it ends"
      ],
      answer: 3,
      wrong: {
        0: "Tax rates stay outside a manager's control over any period.",
        1: "A share of a central salary is decided centrally whatever the time scale.",
        2: "General inflation is an economic factor outside any manager's control."
      },
      why: "Controllability depends on the period: a lease is fixed until it ends, but its renewal or replacement is then the manager's choice.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-11", o: "d3d", type: "mc", marks: 2, diff: 3,
      stem: "Consider these statements. 1: Judging managers on costs they cannot control may demotivate them. 2: Uncontrollable costs should be left out of divisional reports altogether. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is wrong: they can be shown separately; statement 1 is right.",
        2: "Statement 2 is wrong: leaving them out hides the full cost of the division.",
        3: "Statement 1 is right: unfair targets tend to demotivate."
      },
      why: "Being judged on what one cannot influence feels unfair and demotivates. Uncontrollable costs are still reported, separately, so the full cost is seen.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-12", o: "d3d", type: "match", marks: 2, diff: 2,
      stem: "Which manager can usually control each variance?",
      rows: [
        "Fixed overhead expenditure variance on factory rent",
        "Labour efficiency variance from the way work is organised",
        "Material price variance from choosing a supplier",
        "Sales price variance from discounts offered"
      ],
      cols: ["Purchasing manager", "Production manager", "Sales manager", "None of these three"],
      answer: [3, 1, 0, 2],
      why: "Buyers choose suppliers, production organises work and sales sets discounts; factory rent is usually fixed by a lease agreed by senior management.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-13", o: "d3d", type: "mc", marks: 2, diff: 2,
      stem: "A system that reports each cost, revenue and asset to the manager who is responsible for it is called ________. Which words correctly complete this sentence?",
      options: [
        "absorption costing",
        "zero-based budgeting",
        "activity-based costing",
        "responsibility accounting"
      ],
      answer: 3,
      wrong: {
        0: "Absorption costing is a way of charging overheads to units.",
        1: "Zero-based budgeting builds each budget from nothing.",
        2: "Activity-based costing charges overheads by cost drivers."
      },
      why: "Responsibility accounting builds reports around responsibility centres, each with a manager answerable for the items they control.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-14", o: "d3d", type: "mr", marks: 2, diff: 3,
      stem: "Olumide manages a factory that is a cost centre. Head office decides selling prices, buys all materials and sets pay rates. Which TWO variances should he mainly be judged on?",
      options: [
        "Material usage variance",
        "Labour efficiency variance",
        "Material price variance",
        "Labour rate variance",
        "Sales price variance"
      ],
      answer: [0, 1],
      wrong: {
        2: "Head office buys the materials, so the price paid is not his.",
        3: "Pay rates are set by head office.",
        4: "Selling prices are set by head office, and a cost centre has no sales responsibility."
      },
      why: "Olumide controls how much material and labour time the factory uses, so usage and efficiency variances are his; prices and rates are set elsewhere.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3e-01", o: "d3e", type: "mc", marks: 2, diff: 2,
      stem: "Juno Electronics launches a new model every nine months, and its component prices change monthly. What is the main problem with its annual standard costs?",
      options: [
        "They can no longer be used to value inventory at all",
        "They make variances impossible to calculate",
        "They remove the need for budgets",
        "They become out of date soon after they are set"
      ],
      answer: 3,
      wrong: {
        0: "Inventory can still be valued at standard; the issue is whether the standard is realistic.",
        1: "Variances can be calculated, but they mostly reflect stale standards.",
        2: "Standards support budgets; they do not replace them."
      },
      why: "Where products and prices change fast, standards set once a year soon stop reflecting reality, so variances show the change in conditions rather than performance.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3e-02", o: "d3e", type: "mc", marks: 2, diff: 2,
      stem: "A buyer is rewarded for favourable material price variances. The firm runs a just-in-time system. Which behaviour is most likely?",
      options: [
        "Ordering small amounts each day from a single supplier",
        "Paying a premium for guaranteed quality",
        "Buying in bulk for discounts, building inventory",
        "Refusing to buy any material in the period"
      ],
      answer: 2,
      wrong: {
        0: "Small daily orders suit JIT but often cost more per unit, which the bonus punishes.",
        1: "Paying a premium makes the price variance adverse.",
        3: "Without material production stops; it would not serve the buyer's bonus either."
      },
      why: "Chasing favourable price variances encourages bulk buying for discounts, which builds the inventory a just-in-time system is meant to avoid.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3e-03", o: "d3e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO are reasons why traditional standard costing may fit poorly with total quality management?",
      options: [
        "Standards may build in an accepted level of waste",
        "Meeting a fixed standard implies there is no need to improve",
        "Standards make it impossible to measure quality",
        "TQM forbids the use of any financial measures",
        "Standards can only be set for services"
      ],
      answer: [0, 1],
      wrong: {
        2: "Quality can still be measured, by non-financial indicators alongside standards.",
        3: "TQM uses financial measures too, including the costs of quality.",
        4: "Standards are widely used in manufacturing."
      },
      why: "Attainable standards allow for normal waste, while TQM aims at zero defects, and a fixed standard suggests that meeting it is enough, against continuous improvement.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3e-04", o: "d3e", type: "mc", marks: 2, diff: 2,
      stem: "Production staff at Ormsby Ltd were not consulted on new labour standards, which they think impossible to meet. What is the most likely result?",
      options: [
        "Staff work much harder in order to beat the standards",
        "Staff lose motivation and stop trying to meet them",
        "Variances become favourable every month",
        "The standards become attainable over time"
      ],
      answer: 1,
      wrong: {
        0: "Targets seen as impossible tend to lower effort, not raise it.",
        2: "Unreachable standards produce adverse, not favourable, variances.",
        3: "Standards do not change by themselves; they need revising."
      },
      why: "Standards imposed without consultation and seen as unreachable are rarely accepted, so staff tend to give up on them and may resent the system.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3e-05", o: "d3e", type: "match", marks: 2, diff: 2,
      stem: "Match each behaviour to the standard costing pressure that encourages it.",
      rows: [
        "Making more units than needed to use spare capacity",
        "Building extra time into labour standards when helping set them",
        "Blaming other departments for shared variances",
        "Buying cheap, low-grade material"
      ],
      cols: ["Budget slack", "Price variance target", "Efficiency or volume target", "Blame culture"],
      answer: [2, 0, 3, 1],
      why: "Managers set easy standards when they help set them, chase price variances with cheap material, chase efficiency or volume with excess output, and protect themselves where variances are used to blame.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3e-06", o: "d3e", type: "mc", marks: 2, diff: 3,
      stem: "Cassia's team reports favourable labour efficiency variances every month by producing far more than customers order, so finished goods inventory keeps rising. What is the best change to the performance system?",
      options: [
        "Tighten the labour efficiency standard further each month",
        "Stop calculating labour variances",
        "Pay a bonus for even more favourable variances",
        "Add measures such as inventory days and on-time delivery"
      ],
      answer: 3,
      wrong: {
        0: "A tighter standard would push for even more unneeded output.",
        1: "Dropping all labour variances loses useful information about efficiency.",
        2: "This would make the overproduction worse."
      },
      why: "A single efficiency measure rewards output whatever the demand. Measures of inventory and customer service balance it, so staff make what is needed.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3e-07", o: "d3e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: Revising standards more often helps them stay relevant when conditions change fast. 2: In a fast-changing business, standard costing should always be abandoned. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is wrong: standards can still help where work repeats; statement 1 is right.",
        2: "Statement 2 is wrong: 'always' goes too far; revised standards can still be useful.",
        3: "Statement 1 is right: frequent revision keeps standards up to date."
      },
      why: "Standards still have a place where work repeats, if they are revised as conditions change and used with other measures.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3e-08", o: "d3e", type: "mc", marks: 2, diff: 2,
      stem: "Which is the LEAST likely behavioural problem of using standard costs as targets?",
      options: [
        "Managers building slack into standards",
        "Staff ignoring product quality in order to meet cost targets",
        "Managers welcoming investigation of every variance",
        "Departments blaming each other for variances"
      ],
      answer: 2,
      wrong: {
        0: "Slack is a common result when managers help set the standards they are judged on.",
        1: "Cost targets can push staff to cut corners on quality.",
        3: "Shared causes, with individual blame, often lead to disputes."
      },
      why: "Managers judged on variances tend to defend themselves; welcoming investigation of everything is not a typical problem, while slack, corner-cutting and blame are.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3e-09", o: "d3e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO actions would most reduce the behavioural problems of standard costing in a fast-changing business?",
      options: [
        "Involving staff in setting attainable standards",
        "Adding non-financial measures such as quality and delivery",
        "Using ideal standards fixed for five years",
        "Paying bonuses on each variance on its own",
        "Reporting variances only once a year"
      ],
      answer: [0, 1],
      wrong: {
        2: "Ideal, unchanging standards are unreachable and soon stale.",
        3: "Bonuses on single variances encourage chasing one measure at others' expense.",
        4: "Annual reports would be too late to act on."
      },
      why: "Participation helps acceptance and attainable targets motivate, while non-financial measures balance the cost focus that drives harmful behaviour.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3e-10", o: "d3e", type: "mc", marks: 2, diff: 2,
      stem: "Much of a product's cost is fixed at the design stage. Why does this limit the value of standard costing for products with short lives?",
      options: [
        "Standards control costs in production, after design",
        "Standards cannot be set for materials",
        "Design costs are always variable costs",
        "Standards are needed only after a product is withdrawn"
      ],
      answer: 0,
      wrong: {
        1: "Material standards are the most common kind.",
        2: "Design costs are mostly fixed, one-off costs.",
        3: "Standards are used while a product is made, not after."
      },
      why: "Standard costing controls costs once production runs. When most cost is locked in at design and production runs are short, there is little left for it to control.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3e-11", o: "d3e", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about standard costing in a modern business true or false?",
      rows: [
        "A favourable price variance may hide poor-quality buying.",
        "Fixed standards fit well with continuous improvement.",
        "Variances used to punish can lead staff to hide problems.",
        "Standard costing still suits repetitive processes."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Cheap material gives favourable price variances whatever its quality, and a punishing culture leads staff to hide problems. Fixed standards work against continuous improvement, though standards still suit repetitive work.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3e-12", o: "d3e", type: "mc", marks: 2, diff: 3,
      stem: "Mireille, a cost accountant, finds that a production manager who helped set his own standards beats them every month by a wide margin, while output and quality are unchanged. What is the most likely explanation?",
      options: [
        "The process itself has improved greatly",
        "The standards contain budgetary slack",
        "The standards are ideal standards",
        "Actual prices have risen sharply"
      ],
      answer: 1,
      wrong: {
        0: "Unchanged output and quality give no sign of an improved process.",
        2: "Ideal standards are almost never beaten.",
        3: "Rising prices would make cost variances adverse, not favourable."
      },
      why: "A manager who helps set his own targets may make them easy; beating them widely with no change in the process points to slack.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3e-13", o: "d3e", type: "mc", marks: 2, diff: 2,
      stem: "A firm's customers now care most about fast delivery and design. Which change to its control system would make it fit this environment best?",
      options: [
        "More detailed material price variances every month",
        "Annual standards set by head office alone",
        "Delivery and satisfaction measures alongside cost",
        "Tighter labour rate standards"
      ],
      answer: 2,
      wrong: {
        0: "More detail on prices does not measure what customers now value.",
        1: "Annual, imposed standards fit a fast-changing setting poorly.",
        3: "Labour rates are not what customers value most."
      },
      why: "Where competition turns on speed and design, cost variances alone miss what matters; non-financial measures of delivery and satisfaction should sit beside them.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3e-14", o: "d3e", type: "mc", marks: 2, diff: 2,
      stem: "When standards are imposed from above and treated as fixed targets, managers may build ________ into budgets they help set later. Which words correctly complete this sentence?",
      options: ["shadow prices", "budgetary slack", "sunk costs", "learning effects"],
      answer: 1,
      wrong: {
        0: "A shadow price is the value of one more unit of a scarce resource.",
        2: "A sunk cost has already been spent and is irrelevant to decisions.",
        3: "Learning effects are falls in time per unit as experience grows."
      },
      why: "Managers who expect to be judged harshly against fixed targets protect themselves by making targets easier: budgetary slack.",
      rev: ["solve", "fact"]
    },
    // added 2026-11-24: cases (Section A style)
    {
      id: "d3b-15", o: "d3b", type: "mc", marks: 2, diff: 1,
      stem: "Halberton Glass Co sets its labour standards from time-and-motion studies of its best operators working at full speed, with no allowance for machine breakdowns, idle time or rest breaks. Its supervisors report that operators have stopped trying to meet the standards, which they say no one could ever reach. Which kind of standard is Halberton using?",
      options: ["An attainable standard", "A current standard", "An ideal standard", "A basic standard"],
      answer: 2,
      wrong: {
        0: "An attainable standard allows for normal breakdowns, idle time and rest, so it can be met with effort.",
        1: "A current standard is based on present working conditions, including their usual inefficiencies.",
        3: "A basic standard is left unchanged for years to show trends; this one is set on perfect conditions."
      },
      why: "An ideal standard assumes perfect conditions with no allowance for losses or delays. Because it can almost never be met, it often demotivates staff, as at Halberton.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-15", o: "d3c", type: "mc", marks: 2, diff: 2,
      stem: "Belvine Co's budget for March was for 20,000 units: revenue $600,000, variable costs $360,000 and fixed costs $150,000. It made and sold 18,000 units, with revenue of $558,000, variable costs of $333,000 and fixed costs of $152,000. Belvine's sales manager says March was a poor month because profit was below budget. What is the total difference between actual profit and the flexed budget profit for March?",
      options: ["$17,000 adverse", "$7,000 favourable", "$24,000 adverse", "$7,000 adverse"],
      answer: 1,
      wrong: {
        0: "This compares actual profit ($73,000) with the original budget ($90,000), mixing in the effect of lower volume.",
        2: "This is the sales volume variance: 2,000 units x $12 contribution, which the flexed budget removes.",
        3: "Actual profit of $73,000 is above the flexed $66,000, so the difference is favourable."
      },
      why: "Flexed profit = 18,000 x ($30 - $18) - $150,000 = $66,000. Actual = $558,000 - $333,000 - $152,000 = $73,000: $7,000 favourable. Lower profit than the original budget came from lower volume.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-15", o: "d3d", type: "mr", marks: 2, diff: 2,
      stem: "Cleyton Hotels Co judges each hotel manager on a monthly report against budget. Head office sets room prices, chooses and buys the buildings, and runs all advertising centrally; hotel managers hire, roster and supervise their own staff and buy cleaning supplies locally. Which TWO costs in the report are controllable by a hotel manager?",
      options: [
        "A share of head office costs, allocated on revenue",
        "Overtime paid to the hotel's own staff",
        "Depreciation of the hotel building",
        "Cleaning supplies bought for the hotel",
        "The hotel's share of the national advertising campaign"
      ],
      answer: [1, 3],
      wrong: {
        0: "Head office costs and the basis for sharing them are decided centrally.",
        2: "Head office chose and bought the building, so its depreciation is not the manager's decision.",
        4: "Advertising is run centrally; the manager cannot change its cost."
      },
      why: "Managers should be judged only on what they control: here their staff rosters (overtime) and the local purchase of supplies.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: [
    {
      id: "mtq-d3-01", area: "d", o: ["d3c", "d3d", "d3e"],
      scenario: "The garden furniture division of Brannock Ltd budgeted to make and sell 6,000 benches in the year, but strong demand meant it made and sold 7,200. The divisional manager, Esme, sets local fixed costs and buys materials, but head office sets the selling price and charges a share of its own costs to the division. The budget and actual results are below. Head office's report compared actual profit with the fixed budget and praised Esme for a profit $19,000 above budget.",
      table: { caption: "Brannock Ltd, garden furniture division", head: ["Item", "Budget per bench", "Budget (6,000 benches)", "Actual (7,200 benches)"], rows: [["Revenue", "$80", "$480,000", "$561,600"], ["Materials", "$22", "$132,000", "$165,600"], ["Labour", "$18", "$108,000", "$126,000"], ["Variable overhead", "$6", "$36,000", "$45,000"], ["Local fixed costs", "", "$60,000", "$59,000"], ["Head-office charge", "", "$35,000", "$38,000"], ["Profit", "", "$109,000", "$128,000"]] },
      items: [
        {
          id: "mtq-d3-01-1", type: "num", marks: 2, diff: 2,
          stem: "What is the flexed budget profit for 7,200 benches? Give your answer to the nearest $.",
          answer: { value: 149800, dp: 0, unit: "$" },
          steps: [
            "Contribution per bench = $80 − $22 − $18 − $6 = $34.",
            "Flexed contribution = 7,200 x $34 = $244,800.",
            "Fixed costs at budget = $60,000 + $35,000 = $95,000.",
            "Flexed budget profit = $244,800 − $95,000 = $149,800."
          ],
          why: "Revenue and variable costs are flexed to the 7,200 benches made and sold; fixed costs stay at their budgeted totals.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d3-01-2", type: "mc", marks: 2, diff: 2,
          stem: "What is the total variance of actual profit from the flexed budget?",
          options: ["$19,000 (F)", "$21,800 (A)", "$40,800 (F)", "$21,800 (F)"],
          answer: 1,
          wrong: {
            0: "This compares actual profit with the fixed budget, as head office did.",
            2: "This is the sales volume variance: 1,200 extra benches at $34.",
            3: "The size is right, but actual profit of $128,000 is below the flexed $149,800: adverse."
          },
          why: "Actual profit $128,000 against flexed $149,800 is $21,800 adverse. The $19,000 favourable result against the fixed budget came only from the extra volume.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d3-01-3", type: "match", marks: 2, diff: 2,
          stem: "Against the flexed budget, is each variance favourable or adverse?",
          rows: ["Sales price", "Materials", "Labour", "Variable overhead"],
          cols: ["Favourable", "Adverse"],
          answer: [1, 1, 0, 1],
          why: "Flexed: revenue $576,000, materials $158,400, labour $129,600, variable overhead $43,200. Actual revenue is $14,400 lower (A), materials $7,200 higher (A), labour $3,600 lower (F) and variable overhead $1,800 higher (A).",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d3-01-4", type: "num", marks: 2, diff: 3,
          stem: "Head office measures the division's controllable profit as revenue less materials, labour, variable overhead and local fixed costs: only the head-office charge is excluded. What was the division's actual controllable profit? Give your answer to the nearest $.",
          answer: { value: 166000, dp: 0, unit: "$" },
          steps: [
            "Actual profit after all charges = $128,000.",
            "Add back the head-office charge of $38,000.",
            "Controllable profit = $128,000 + $38,000 = $166,000."
          ],
          why: "Controllable profit deducts only the costs the manager can influence: variable costs and the local fixed costs she sets.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d3-01-5", type: "mr", marks: 2, diff: 3,
          stem: "Which TWO conclusions about head office's report on Esme are correct?",
          options: [
            "Comparing with the fixed budget credited Esme with a gain that came from volume",
            "Esme should not be judged on the sales price variance, as head office sets prices",
            "Esme should be judged on the head-office charge variance",
            "The report shows Esme controlled her costs well",
            "The flexed budget should include the head-office charge at actual"
          ],
          answer: [0, 1],
          wrong: {
            2: "The head-office charge is set centrally and is not controllable by Esme.",
            3: "Against the flexed budget materials and variable overhead were overspent.",
            4: "A flexed budget keeps fixed items at budget; actual charges are compared with it."
          },
          why: "The fixed budget comparison mixed volume with performance, and the controllability principle excludes items set by head office, such as selling prices and its own charge.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ]
};
