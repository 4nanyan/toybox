// ACCA MA part E1: Standard costing system. Original content (see acca/tools/FORMAT.md).
(window.ACCA_MA_DATA = window.ACCA_MA_DATA || {}).e1 = {
  lessons: {
    e1a: {
      cap: "Why standard costs",
      tldr: "A standard cost is a planned unit cost set in advance; comparing actual with it shows where results went off plan.",
      icon: "target",
      points: [
        { h: "What a standard cost is", t: "A **predetermined** cost for one unit, built from how much material, labour time and overhead a unit should use and what each should cost. It is set **before** production, not worked out afterwards." },
        { h: "Purposes", t: "Standards give targets for **budgets**, a yardstick for **control** through variances, a simple way to **value inventory**, a basis for **pricing**, and a measure of managers' **performance**." },
        { h: "Management by exception", t: "Actual results are compared with standard and the differences (**variances**) are reported. Managers spend their time on the **significant** variances, favourable or adverse, instead of checking every cost." },
        { h: "Ideal and attainable", t: "An **ideal** standard assumes perfect conditions: no wastage, idle time or breakdowns. An **attainable** standard allows for normal losses and is hard but possible to meet." },
        { h: "Current and basic", t: "A **current** standard reflects conditions now, inefficiencies included. A **basic** standard is left unchanged for years, so it shows **trends**, but soon stops being a fair target." },
        { h: "Where it fits", t: "Standard costing works best for **repetitive** output of **standard units** with stable methods and prices. It fits poorly with one-off jobs, constant change, **short product lives** or a drive for continuous improvement." },
        { h: "Standard versus marginal and absorption", t: "Marginal and absorption costing say **which costs** go into a unit; standard costing says **when and how** the unit cost is set: in advance, as a target. A standard can be on **either** basis." },
        { h: "The two cards", t: "An **absorption** standard cost includes fixed production overhead absorbed at a standard rate. A **marginal** standard cost has variable production costs only, so it is lower by the fixed overhead per unit." }
      ],
      visual: {
        kind: "compare", title: "Four kinds of standard",
        cols: ["Allowance for losses", "Effect on staff", "Best use"],
        rows: [
          { h: "Ideal", cells: ["None: perfect conditions", "Often demotivating, always missed", "Showing the cost of waste"] },
          { h: "Attainable", cells: ["Normal wastage and idle time", "Motivating if accepted", "Budgets and control"] },
          { h: "Current", cells: ["Today's actual inefficiencies", "Little push to improve", "Short-term, unstable conditions"] },
          { h: "Basic", cells: ["Set long ago, rarely revised", "Not a fair target", "Trends over years"] }
        ]
      },
      terms: [
        { t: "Standard cost", d: "A predetermined cost of one unit, built from standard quantities of resources at standard prices." },
        { t: "Standard costing", d: "A control system that sets standard costs and compares actual results with them to find variances." },
        { t: "Variance", d: "The difference between an actual result and the standard or budgeted result." },
        { t: "Management by exception", d: "Directing managers' attention to the significant differences from plan and leaving the rest alone." },
        { t: "Standard hour", d: "The amount of work that should be done in one hour at standard efficiency." },
        { t: "Attainable standard", d: "A standard that can be met by efficient work, with allowances for normal wastage and idle time." }
      ],
      traps: [
        { wrong: "Standard costing replaces absorption and marginal costing.", right: "A standard cost can be set on an absorption or a marginal basis." },
        { wrong: "With standards, actual costs need not be recorded.", right: "Actual costs are still recorded; variances need them." },
        { wrong: "The tougher the standard, the better the effort.", right: "Ideal standards are always missed and can demotivate; attainable ones usually motivate best." },
        { wrong: "A basic standard is a good current target.", right: "It is rarely revised, so it is useful for trends but not as a fair target." },
        { wrong: "Managers should have no say in their own standards.", right: "Involving them helps them accept the targets, though they may build in slack." }
      ],
      check: {
        q: "When is a standard cost set?",
        options: ["After the period, from actual costs", "In advance, as a target", "Only when a variance arises"],
        answer: 1,
        why: "A standard cost is predetermined: it is set before production as the cost a unit should incur."
      }
    },
    e1b: {
      cap: "Setting the cost card",
      tldr: "A standard cost card adds standard quantity times standard price for each input; absorption adds fixed overhead, marginal does not.",
      icon: "layers",
      points: [
        { h: "Quantity times price", t: "Each line of the card is **standard quantity x standard price**: kilograms x price per kg, hours x rate per hour, hours x overhead rate per hour." },
        { h: "Materials", t: "Usage comes from the product's **specification** (the engineers' bill of materials), with an allowance for **normal loss**. If 10% of input is lost, input = output needed ÷ 0.9. Price comes from the **purchasing** department." },
        { h: "Labour", t: "Time comes from **work study**. If idle time is normal, hours paid = productive hours ÷ (1 - idle proportion). The rate comes from **HR** and pay agreements." },
        { h: "Variable overhead", t: "Usually a rate per labour or machine hour, times the **standard hours** for one unit." },
        { h: "Fixed overhead", t: "Absorption only. Rate = **budgeted** fixed production overhead ÷ **budgeted** activity (hours or units), then times the unit's standard hours. Never use actual figures." },
        { h: "Absorption card", t: "Direct materials + direct labour + variable overhead + **fixed production overhead** = standard full production cost. Price less this gives **standard profit** per unit." },
        { h: "Marginal card", t: "Direct materials + direct labour + variable overhead = standard **variable** production cost. Price less all variable costs, selling ones included, gives **standard contribution**." },
        { h: "What stays off", t: "Selling, distribution and administration costs are **not** production costs, so neither card includes them in the standard production cost." }
      ],
      visual: {
        kind: "flow", title: "Building a standard cost card",
        steps: [
          { h: "Direct materials", t: "Input quantity, loss allowed for, x standard price" },
          { h: "Direct labour", t: "Hours paid, idle time allowed for, x standard rate" },
          { h: "Variable overhead", t: "Standard hours x variable overhead rate" },
          { h: "Marginal standard cost", t: "Total of the variable production costs" },
          { h: "Fixed overhead", t: "Standard hours x budgeted fixed overhead rate" },
          { h: "Absorption standard cost", t: "Marginal standard cost plus fixed overhead" }
        ]
      },
      terms: [
        { t: "Standard cost card", d: "A statement of the standard quantities and prices of each input to one unit and the resulting standard cost." },
        { t: "Normal loss", d: "The loss of material expected in normal working, allowed for in the standard quantity." },
        { t: "Idle time", d: "Hours paid for in which no work is done, such as waiting for materials; normal idle time is allowed for in the standard." },
        { t: "Standard full production cost", d: "The standard cost of a unit including fixed production overhead absorbed at the standard rate." },
        { t: "Standard variable cost", d: "The standard cost of a unit with variable production costs only, used under marginal costing." }
      ],
      example: {
        scenario: "Brindle Ltd makes a lamp. It needs 4 kg of brass in the finished lamp, and 20% of brass input is lost in normal working; brass costs $5 a kg. Each lamp needs 2.4 productive hours, idle time is 4% of hours paid and the rate is $15 an hour. Variable overhead is $3 per hour paid. Fixed production overhead is budgeted at $200,000 for 50,000 labour hours paid.",
        steps: [
          "Brass input = 4 ÷ 0.8 = 5 kg; materials = 5 x $5 = $25.",
          "Hours paid = 2.4 ÷ 0.96 = 2.5; labour = 2.5 x $15 = $37.50.",
          "Variable overhead = 2.5 x $3 = $7.50.",
          "Marginal standard cost = $25 + $37.50 + $7.50 = $70.",
          "Fixed overhead rate = $200,000 ÷ 50,000 = $4 an hour; per lamp 2.5 x $4 = $10.",
          "Absorption standard cost = $70 + $10 = $80."
        ],
        answer: "The lamp's standard cost is $70 under marginal costing and $80 under absorption costing."
      },
      traps: [
        { wrong: "Add the loss percentage to the output quantity.", right: "Divide by (1 - loss rate): 9 kg with 10% loss needs 10 kg, not 9.9 kg." },
        { wrong: "Use actual activity for the fixed overhead rate.", right: "The standard rate uses budgeted overhead and budgeted activity." },
        { wrong: "Put fixed overhead on the marginal card.", right: "The marginal card holds variable production costs only." },
        { wrong: "Include sales commission in standard production cost.", right: "Selling costs are not production costs; they come in only when working out contribution or profit." }
      ],
      check: {
        q: "A unit needs 3 kg of material at a standard price of $4 a kg, with no loss. What is its standard material cost?",
        options: ["$7", "$12", "$1.33"],
        answer: 1,
        why: "Standard material cost is standard quantity times standard price: 3 kg x $4 = $12."
      }
    }
  },
  questions: [
    {
      id: "e1a-01", o: "e1a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a purpose of a standard costing system?",
      options: [
        "Giving a basis for valuing inventory",
        "Giving a yardstick for variance analysis",
        "Giving targets on which budgets are built",
        "Removing the need to record actual costs"
      ],
      answer: 3,
      wrong: {
        0: "Inventory can be valued at standard cost, which is one of the uses of standard costing.",
        1: "Comparing actual results with standard to find variances is the main control use.",
        2: "Standard costs per unit are the building blocks of many budgets."
      },
      why: "Standard costing still needs actual costs: variances are the difference between actual and standard, so without actual records there is nothing to compare.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-02", o: "e1a", type: "match", marks: 2, diff: 2,
      stem: "Match each description to the type of standard it describes.",
      rows: [
        "Assumes no wastage, no idle time and no machine breakdowns.",
        "Set some years ago and kept unchanged so that trends can be seen.",
        "Allows for normal wastage and idle time; hard but possible to meet.",
        "Based on present working conditions, inefficiencies included."
      ],
      cols: ["Ideal", "Attainable", "Current", "Basic"],
      answer: [0, 3, 1, 2],
      why: "An ideal standard assumes perfect conditions. A basic standard is left unchanged to show trends. An attainable standard allows for normal losses. A current standard reflects conditions as they are now.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-03", o: "e1a", type: "mc", marks: 2, diff: 1,
      stem: "Which type of standard is generally thought most likely to motivate employees to work efficiently?",
      options: ["Ideal standard", "Attainable standard", "Basic standard", "Current standard"],
      answer: 1,
      wrong: {
        0: "Ideal standards can never be met, so they tend to discourage staff.",
        2: "Basic standards are out of date, so they set no fair target.",
        3: "Current standards build in today's inefficiencies, giving little push to improve."
      },
      why: "An attainable standard is a challenge that efficient work can meet. Targets seen as achievable but demanding tend to motivate most.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-04", o: "e1a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about types of standard true or false?",
      rows: [
        "Ideal standards make no allowance for wastage or idle time.",
        "Basic standards are revised each year to reflect current prices.",
        "Attainable standards include an allowance for normal wastage.",
        "Current standards assume the most efficient possible conditions."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Ideal standards assume perfection; attainable ones allow for normal losses. Basic standards are left unchanged for long periods, and current standards reflect present conditions, inefficiencies included.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-05", o: "e1a", type: "mr", marks: 2, diff: 2,
      stem: "In which TWO of the following settings is standard costing most suitable?",
      options: [
        "A bakery making the same loaves every day with stable methods",
        "An architect designing one-off homes to each client's brief",
        "A bottling plant filling identical bottles on a production line",
        "A consultancy whose projects differ in scope every time",
        "A start-up changing its product and process every few weeks"
      ],
      answer: [0, 2],
      wrong: {
        1: "One-off designs have no repeated unit for which a standard can be set.",
        3: "Projects that differ every time give no stable unit to set a standard for.",
        4: "Constant change would make any standard out of date almost at once."
      },
      why: "Standard costing suits repetitive production of identical units with stable methods and prices, where a unit's expected inputs can be measured and reused.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-06", o: "e1a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: A standard cost is set before production takes place. 2: A standard cost must include a share of fixed production overhead. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is wrong: a marginal standard cost has no fixed overhead, and statement 1 is right.",
        2: "Statement 2 is wrong: a standard can be set on a marginal basis without fixed overhead.",
        3: "Statement 1 is right: a standard cost is predetermined."
      },
      why: "A standard cost is predetermined, so statement 1 is true. It can be set on an absorption basis or a marginal basis, so it need not include fixed overhead.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-07", o: "e1a", type: "mc", marks: 2, diff: 1,
      stem: "A standard cost is a ________ cost of one unit. Which word correctly completes this sentence?",
      options: ["historical", "average actual", "predetermined", "replacement"],
      answer: 2,
      wrong: {
        0: "A historical cost is what was actually spent in the past, not a target set in advance.",
        1: "An average of actual costs is still a record of what happened, not a planned cost.",
        3: "Replacement cost is what it would cost to replace an item now, not a unit target."
      },
      why: "A standard cost is set in advance, from expected quantities and prices, as the cost a unit should incur.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-08", o: "e1a", type: "match", marks: 2, diff: 2,
      stem: "When setting standards, which source would usually provide each figure?",
      rows: ["Kilograms of material per unit", "Price per kilogram of material", "Labour time per unit", "Hourly rate of pay"],
      cols: ["Purchasing department", "Engineers' specification", "Work study", "HR department"],
      answer: [1, 0, 2, 3],
      why: "The product specification sets material usage, buyers know expected prices, work study measures how long a task should take, and HR knows pay rates and agreed rises.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-09", o: "e1a", type: "mc", marks: 2, diff: 2,
      stem: "Lena, a production manager, is asked to help set the labour time standards her team will be measured against. What is the main benefit of involving her?",
      options: [
        "The standards will always be tighter than otherwise",
        "Variances will no longer need to be reported",
        "The standard cost per unit will be lower",
        "She is more likely to accept and work towards them"
      ],
      answer: 3,
      wrong: {
        0: "Participation can lead to looser standards, as managers may build in slack.",
        1: "Participation does not replace the comparison of actual results with standard.",
        2: "Who sets the standard does not in itself make the cost lower; it may even be higher if slack is built in."
      },
      why: "Standards set with the people who must meet them are more likely to be seen as fair and achievable, which helps motivation, although slack may creep in.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-10", o: "e1a", type: "mc", marks: 2, diff: 2,
      stem: "Priya manages a packing plant. Her finance director sets labour standards assuming no idle time and the fastest time ever recorded for each task. Over the year every labour efficiency variance is adverse, and staff say the targets are pointless. What has caused this?",
      options: [
        "The use of attainable standards",
        "The use of ideal standards",
        "The use of basic standards",
        "The use of marginal standard costs"
      ],
      answer: 1,
      wrong: {
        0: "Attainable standards allow for normal idle time, so they can be met.",
        2: "Basic standards are old, unrevised ones; nothing says these were set long ago.",
        3: "Marginal or absorption costing affects overhead, not how hard the labour time standard is."
      },
      why: "Standards that assume perfect conditions are ideal standards. They are almost never met, so variances are always adverse and staff may lose motivation.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-11", o: "e1a", type: "mc", marks: 2, diff: 1,
      stem: "Which costs make up a standard cost per unit under marginal costing?",
      options: [
        "All production costs, fixed overhead included",
        "Direct materials and direct labour only",
        "Variable production costs only",
        "Variable production and selling costs"
      ],
      answer: 2,
      wrong: {
        0: "Including fixed production overhead gives the absorption standard cost.",
        1: "This leaves out variable production overhead, which is a variable production cost.",
        3: "Selling costs are not production costs, so they are not part of the standard production cost."
      },
      why: "Marginal costing charges units with variable production costs: direct materials, direct labour and variable production overhead. Fixed overhead is a period cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-12", o: "e1a", type: "mr", marks: 2, diff: 3,
      stem: "Which TWO of the following are criticisms of standard costing in a modern business?",
      options: [
        "Continuous improvement makes standards go out of date quickly",
        "It cannot be used alongside absorption costing",
        "Short product lives leave little time to set and use standards",
        "It cannot set standards for labour time",
        "It requires inventory to be valued at actual cost"
      ],
      answer: [0, 2],
      wrong: {
        1: "Standards are often set on an absorption basis, so this is untrue.",
        3: "Work study sets standard labour times, so labour is a normal part of standard costing.",
        4: "Standard costing lets inventory be valued at standard cost."
      },
      why: "Where processes keep improving and products change fast, standards lose relevance quickly, and the effort of setting them is spread over few units.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-13", o: "e1a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about standard costing true or false?",
      rows: [
        "Management by exception means attention goes mainly to significant variances.",
        "A favourable variance never needs to be investigated.",
        "Inventory can be recorded at standard cost throughout the period.",
        "A standard cost is the actual cost of the previous period."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Managers focus on significant variances, favourable or adverse: a large favourable one may show a loose standard or poor quality. Inventory may be held at standard. A standard is a target, not last period's actual.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-14", o: "e1a", type: "mc", marks: 2, diff: 2,
      stem: "Tomas wants to compare cost efficiency over the last ten years against one unchanged benchmark. Which type of standard suits this best?",
      options: ["Attainable standard", "Current standard", "Ideal standard", "Basic standard"],
      answer: 3,
      wrong: {
        0: "Attainable standards are revised as conditions change, so they are not one fixed benchmark.",
        1: "Current standards follow today's conditions and change with them.",
        2: "Ideal standards are revised as technology changes and are not meant for trend analysis."
      },
      why: "A basic standard is left unchanged over long periods, so comparing actual results with it shows the trend in costs and efficiency over time.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-15", o: "e1a", type: "mc", marks: 2, diff: 1,
      stem: "For the same product, why is the standard cost per unit under absorption costing higher than under marginal costing?",
      options: [
        "It includes fixed production overhead",
        "It includes variable selling costs",
        "It includes fixed administration costs",
        "It includes a standard profit margin"
      ],
      answer: 0,
      wrong: {
        1: "Selling costs are not production costs and are on neither card.",
        2: "Administration costs are period costs under both methods.",
        3: "A profit margin is not part of either standard cost."
      },
      why: "The only difference between the two cards is fixed production overhead, absorbed at a standard rate under absorption costing and left out under marginal costing.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-01", o: "e1b", type: "num", marks: 2, diff: 1,
      stem: "Arden Ltd makes one product and uses absorption costing. Fixed production overhead is absorbed per labour hour. Using the data below, what is the standard full production cost of one unit? Give your answer to the nearest $.",
      table: { caption: "Arden Ltd: standards", head: ["Item", "Standard"], rows: [["Direct materials", "4 kg at $3 a kg"], ["Direct labour", "2 hours at $10 an hour"], ["Variable production overhead", "$2.50 per labour hour"], ["Budgeted fixed production overhead", "$180,000"], ["Budgeted labour hours", "60,000"]] },
      answer: { value: 43, dp: 0, unit: "$" },
      steps: [
        "Direct materials = 4 x $3 = $12.",
        "Direct labour = 2 x $10 = $20.",
        "Variable overhead = 2 x $2.50 = $5.",
        "Fixed overhead rate = $180,000 ÷ 60,000 = $3 an hour; per unit 2 x $3 = $6.",
        "Standard full production cost = $12 + $20 + $5 + $6 = $43."
      ],
      why: "An absorption standard cost adds each input at standard quantity times standard price, plus fixed overhead at the budgeted rate times the unit's standard hours.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-02", o: "e1b", type: "mc", marks: 2, diff: 1,
      stem: "Bowness Ltd uses marginal costing. What is the standard cost of one unit?",
      table: { caption: "Bowness Ltd: standards per unit", head: ["Item", "Standard"], rows: [["Direct materials", "5 kg at $4 a kg"], ["Direct labour", "1.5 hours at $12 an hour"], ["Variable production overhead", "$4 per labour hour"], ["Fixed production overhead", "$8 per unit"]] },
      options: ["$38", "$42", "$44", "$52"],
      answer: 2,
      wrong: {
        0: "This leaves out variable production overhead.",
        1: "This charges variable overhead at $4 a unit instead of $4 for each of the 1.5 hours.",
        3: "This adds fixed overhead, which gives the absorption cost, not the marginal cost."
      },
      why: "Marginal standard cost = materials 5 x $4 = $20, labour 1.5 x $12 = $18, variable overhead 1.5 x $4 = $6: $44. Fixed overhead is left off.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-03", o: "e1b", type: "num", marks: 2, diff: 2,
      stem: "Each unit of Calder Ltd's product contains 9 kg of resin. In normal working 10% of the resin put into the process is lost. Resin costs $2.40 a kg. What is the standard material cost of one unit? Give your answer to two decimal places.",
      answer: { value: 24, dp: 2, unit: "$" },
      steps: [
        "Output is 90% of input, so input = 9 ÷ 0.9 = 10 kg.",
        "Standard material cost = 10 x $2.40 = $24.00."
      ],
      why: "The standard quantity allows for normal loss: input is the output needed divided by the proportion that survives, not the output plus 10% of it.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-04", o: "e1b", type: "mc", marks: 2, diff: 2,
      stem: "A unit of Dovey Ltd's product needs 3 hours of productive work. Normal idle time is 20% of hours paid, and labour is paid $16 an hour. What is the standard labour cost of one unit?",
      options: ["$57.60", "$60.00", "$48.00", "$38.40"],
      answer: 1,
      wrong: {
        0: "This adds 20% to the productive hours (3 x 1.2) instead of dividing by 0.8.",
        2: "This ignores idle time, which must be paid for.",
        3: "This takes 20% off the hours instead of grossing them up."
      },
      why: "Productive hours are 80% of hours paid, so hours paid = 3 ÷ 0.8 = 3.75; 3.75 x $16 = $60.00.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-05", o: "e1b", type: "num", marks: 2, diff: 1,
      stem: "Esk Ltd absorbs fixed production overhead per direct labour hour. Budgeted fixed production overhead is $240,000 and budgeted labour hours are 40,000. One unit takes 2.5 labour hours. What is the standard fixed overhead cost of one unit? Give your answer to the nearest $.",
      answer: { value: 15, dp: 0, unit: "$" },
      steps: [
        "Absorption rate = $240,000 ÷ 40,000 = $6 per labour hour.",
        "Fixed overhead per unit = 2.5 x $6 = $15."
      ],
      why: "The standard fixed overhead rate is budgeted overhead divided by budgeted activity, charged to a unit by its standard hours.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-06", o: "e1b", type: "mc", marks: 2, diff: 2,
      stem: "Frome Ltd's standard full production cost of a unit is $58. Budgeted fixed production overhead is $90,000 for a budgeted output of 7,500 units. Actual output is expected to be 9,000 units. What is the standard cost of a unit under marginal costing?",
      options: ["$70", "$58", "$48", "$46"],
      answer: 3,
      wrong: {
        0: "This adds the fixed overhead per unit instead of taking it off.",
        1: "This is the absorption cost: fixed overhead has not been removed.",
        2: "This uses actual output (9,000 units) for the rate; the standard uses budgeted output."
      },
      why: "Fixed overhead per unit = $90,000 ÷ 7,500 = $12. Marginal standard cost = $58 - $12 = $46.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-07", o: "e1b", type: "num", marks: 2, diff: 2,
      stem: "Garth Ltd sells its product at a standard price of $80 and uses absorption costing. Using the standards below, what is the standard profit per unit? Give your answer to the nearest $.",
      table: { caption: "Garth Ltd: standards per unit", head: ["Item", "Standard"], rows: [["Direct materials", "3 kg at $6 a kg"], ["Direct labour", "2 hours at $9 an hour"], ["Variable production overhead", "$3 per labour hour"], ["Fixed production overhead", "$5 per labour hour"]] },
      answer: { value: 28, dp: 0, unit: "$" },
      steps: [
        "Materials = 3 x $6 = $18; labour = 2 x $9 = $18.",
        "Variable overhead = 2 x $3 = $6; fixed overhead = 2 x $5 = $10.",
        "Standard full production cost = $18 + $18 + $6 + $10 = $52.",
        "Standard profit = $80 - $52 = $28."
      ],
      why: "Under absorption costing the standard profit per unit is the standard selling price less the standard full production cost, which includes fixed overhead.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-08", o: "e1b", type: "mc", marks: 2, diff: 2,
      stem: "Hexham Ltd sells a unit for $60. Its standard costs per unit are below. What is the standard contribution per unit?",
      table: { caption: "Hexham Ltd: standard costs per unit", head: ["Item", "$"], rows: [["Direct materials", 12], ["Direct labour", 15], ["Variable production overhead", 5], ["Fixed production overhead", 8], ["Variable selling cost", 3]] },
      options: ["$25", "$28", "$17", "$20"],
      answer: 0,
      wrong: {
        1: "This leaves out the variable selling cost, which is deducted in arriving at contribution.",
        2: "This deducts fixed production overhead as well, giving profit, not contribution.",
        3: "This deducts fixed overhead instead of the variable selling cost."
      },
      why: "Standard contribution = price less all variable costs: $60 - $12 - $15 - $5 - $3 = $25. Fixed overhead is not deducted.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-09", o: "e1b", type: "match", marks: 2, diff: 1,
      stem: "For each cost, say which standard cost card includes it.",
      rows: ["Direct materials", "Variable production overhead", "Fixed production overhead", "Fixed administration overhead"],
      cols: ["Both cards", "Absorption card only", "Neither card"],
      answer: [0, 0, 1, 2],
      why: "Both cards hold the variable production costs. Fixed production overhead is absorbed only under absorption costing. Administration costs are not production costs and are on neither card.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-10", o: "e1b", type: "num", marks: 2, diff: 3,
      stem: "A unit of Ingle Ltd's product uses two materials. What is the standard material cost of one unit? Give your answer to two decimal places.",
      table: { caption: "Ingle Ltd: materials per unit", head: ["Material", "In finished unit", "Normal loss", "Price"], rows: [["Clay", "2 kg", "20% of input", "$5 a kg"], ["Glaze", "0.5 litres", "None", "$14 a litre"]] },
      answer: { value: 19.5, dp: 2, unit: "$" },
      steps: [
        "Clay input = 2 ÷ 0.8 = 2.5 kg; cost = 2.5 x $5 = $12.50.",
        "Glaze = 0.5 x $14 = $7.00.",
        "Standard material cost = $12.50 + $7.00 = $19.50."
      ],
      why: "Each material is costed at standard input quantity times standard price; clay input is grossed up for the normal loss, glaze has none.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-11", o: "e1b", type: "mc", marks: 2, diff: 2,
      stem: "A unit of Jedburgh Ltd's product needs 1.5 hours of grade X labour at $14 an hour and 0.75 hours of grade Y labour at $20 an hour. What is the standard labour cost of one unit?",
      options: ["$38.25", "$40.50", "$36.00", "$21.00"],
      answer: 2,
      wrong: {
        0: "This multiplies total hours (2.25) by a simple average of the two rates ($17).",
        1: "This applies each rate to the other grade's hours.",
        3: "This includes grade X only and leaves out grade Y."
      },
      why: "Each grade is costed at its own hours and rate: 1.5 x $14 = $21 and 0.75 x $20 = $15, a total of $36.00.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-12", o: "e1b", type: "num", marks: 2, diff: 3,
      stem: "Kelso Ltd makes products A and B and absorbs fixed production overhead per standard labour hour. Using the budget below, what is the standard fixed overhead cost of one unit of B? Give your answer to two decimal places.",
      table: { caption: "Kelso Ltd: budget", head: ["Item", "Product A", "Product B"], rows: [["Budgeted output (units)", "4,000", "2,500"], ["Standard labour hours per unit", 0.5, 1.2], ["Budgeted fixed production overhead (total)", "$85,000", ""]] },
      answer: { value: 20.4, dp: 2, unit: "$" },
      steps: [
        "Budgeted standard hours = 4,000 x 0.5 + 2,500 x 1.2 = 2,000 + 3,000 = 5,000.",
        "Absorption rate = $85,000 ÷ 5,000 = $17 per standard hour.",
        "Fixed overhead per unit of B = 1.2 x $17 = $20.40."
      ],
      why: "With two products, budgeted activity is measured in standard hours; the rate per hour is then charged to each product by its own standard hours.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-13", o: "e1b", type: "mc", marks: 2, diff: 2,
      stem: "Leyburn Ltd absorbs fixed production overhead per machine hour. What is the standard fixed overhead cost of one unit?",
      table: { caption: "Leyburn Ltd", head: ["Item", "Figure"], rows: [["Budgeted fixed production overhead", "$96,000"], ["Budgeted machine hours", "12,000"], ["Budgeted labour hours", "20,000"], ["Expected actual machine hours", "15,000"], ["Machine hours per unit", 0.8], ["Labour hours per unit", 1.5]] },
      options: ["$8.00", "$6.40", "$5.12", "$7.20"],
      answer: 1,
      wrong: {
        0: "This is the rate per machine hour; it has not been multiplied by the 0.8 hours a unit takes.",
        2: "This uses expected actual machine hours; the standard rate uses budgeted hours.",
        3: "This absorbs per labour hour, but Leyburn absorbs per machine hour."
      },
      why: "Rate = $96,000 ÷ 12,000 budgeted machine hours = $8; one unit takes 0.8 machine hours, so 0.8 x $8 = $6.40.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-14", o: "e1b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following appear on a standard cost card prepared under marginal costing?",
      options: [
        "Fixed production overhead",
        "Direct labour",
        "Fixed selling overhead",
        "Variable production overhead",
        "Head office administration"
      ],
      answer: [1, 3],
      wrong: {
        0: "Fixed production overhead is absorbed only under absorption costing.",
        2: "Selling costs are not production costs, and fixed ones are period costs.",
        4: "Administration is a period cost on neither card."
      },
      why: "A marginal standard cost card holds variable production costs: direct materials, direct labour and variable production overhead.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1b-15", o: "e1b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about setting standard costs true or false?",
      rows: [
        "An attainable materials standard allows for normal loss in the quantity.",
        "With fixed production overhead, the marginal standard cost is lower than the absorption one.",
        "The fixed overhead rate in a standard cost uses actual output for the period.",
        "Variable selling cost is part of the standard production cost."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Attainable standards allow for normal loss. The absorption card adds fixed overhead, so it is higher. The rate uses budgeted, not actual, activity, and selling costs are not production costs.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-16", o: "e1a", type: "match", marks: 2, diff: 1,
      stem: "Brodie Ltd is introducing standard costing. Is each statement in its briefing note to managers true or false?",
      rows: ["A standard gives a benchmark against which actual cost is controlled","An ideal standard allows for no wastage or idle time","Standard costing suits the repeated production of identical units","An attainable standard allows for normal losses and some idle time"],
      cols: ["True","False"],
      answer: [0,0,0,0],
      why: "All four are true: standards are benchmarks for control; ideal standards assume perfect conditions; standard costing fits repetitive output; attainable standards build in normal inefficiencies.",
      rev: ['solve', 'fact']
    },
    {
      id: "e1a-17", o: "e1a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are sources of information for setting a standard price per kg of material?",
      options: ["Time and motion studies of the workforce","Forecasts of price inflation for the period","Suppliers' price lists and quotations","Last period's labour efficiency variance"],
      answer: [1,2],
      wrong: {"0":"Time and motion studies set standard labour times, not material prices.","3":"A labour variance says nothing about what material will cost."},
      why: "A material price standard rests on what suppliers will charge: quotations, price lists, expected discounts and forecast inflation.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-e1-01", area: "e", o: ["e1a", "e1b"],
      scenario: "Hartwell Ltd makes a single product, the Glaze, in a stable, repetitive process, and is introducing standard costing. Its management accountant, Noor, has gathered the data below for next year. The Glaze contains 6 kg of material, but in normal working 25% of the material put into the process is lost. Normal idle time is 10% of hours paid. Variable overhead and fixed overhead are both charged per labour hour paid.",
      table: { caption: "Hartwell Ltd: data for the standard cost of a Glaze", head: ["Item", "Figure"], rows: [["Material in a finished Glaze", "6 kg"], ["Material price", "$3.50 a kg"], ["Productive labour time per Glaze", "1.8 hours"], ["Labour rate", "$15 an hour"], ["Variable overhead", "$5 per labour hour paid"], ["Budgeted fixed production overhead", "$264,000"], ["Budgeted labour hours paid", "44,000"]] },
      items: [
        {
          id: "mtq-e1-01-1", type: "num", marks: 2, diff: 2,
          stem: "What is the standard material cost of one Glaze? Give your answer to the nearest $.",
          answer: { value: 28, dp: 0, unit: "$" },
          steps: [
            "Output is 75% of input, so input = 6 ÷ 0.75 = 8 kg.",
            "Standard material cost = 8 x $3.50 = $28."
          ],
          why: "The standard input allows for the 25% normal loss: divide the output needed by 0.75, then cost it at the standard price.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e1-01-2", type: "mc", marks: 2, diff: 2,
          stem: "What is the standard labour cost of one Glaze?",
          options: ["$27.00", "$29.70", "$30.00", "$33.00"],
          answer: 2,
          wrong: {
            0: "This pays only the productive hours and ignores idle time.",
            1: "This adds 10% to the productive hours instead of dividing by 0.9.",
            3: "This grosses up the hours correctly and then adds a further 10%."
          },
          why: "Productive time is 90% of hours paid, so hours paid = 1.8 ÷ 0.9 = 2; 2 x $15 = $30.00.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e1-01-3", type: "num", marks: 2, diff: 2,
          stem: "What is the standard full production cost of one Glaze under absorption costing? Give your answer to the nearest $.",
          answer: { value: 80, dp: 0, unit: "$" },
          steps: [
            "Materials $28 and labour $30 (2 hours paid).",
            "Variable overhead = 2 x $5 = $10.",
            "Fixed overhead rate = $264,000 ÷ 44,000 = $6 per hour paid; per Glaze 2 x $6 = $12.",
            "Standard full production cost = $28 + $30 + $10 + $12 = $80."
          ],
          why: "The absorption card adds materials, labour, variable overhead and fixed overhead, the last at the budgeted rate per hour paid times the 2 hours paid.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e1-01-4", type: "mc", marks: 2, diff: 1,
          stem: "What is the standard cost of one Glaze under marginal costing?",
          options: ["$80", "$58", "$68", "$92"],
          answer: 2,
          wrong: {
            0: "This is the absorption cost; fixed overhead has not been removed.",
            1: "This removes variable overhead as well as fixed overhead.",
            3: "This adds the fixed overhead a second time instead of removing it."
          },
          why: "Marginal standard cost = materials $28 + labour $30 + variable overhead $10 = $68, the absorption cost less $12 of fixed overhead.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e1-01-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Hartwell's standards true or false?",
          rows: [
            "The allowances for loss and idle time make these attainable rather than ideal standards.",
            "Removing the idle time allowance would raise the standard labour cost per Glaze.",
            "Under marginal costing, the $264,000 is charged in full to the period.",
            "The fixed overhead rate should be recalculated each month from actual hours."
          ],
          cols: ["True", "False"],
          answer: [0, 1, 0, 1],
          why: "Normal loss and idle time allowances make a standard attainable. Without idle time fewer hours are paid, so cost falls. Marginal costing treats fixed overhead as a period cost, and the rate uses budgeted hours.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-e1-02", area: "e", o: ["e1a", "e1b"],
      scenario: "Penrose Furniture makes two products, chairs and tables, and is setting standard costs for next year. Mateo, the cost accountant, has collected the data below from several departments. Fixed production overhead is absorbed per labour hour, using budgeted output of 6,000 chairs and 1,200 tables. Penrose plans to use the standard cost cards for its budgets, for valuing inventory and for monthly variance reports.",
      table: { caption: "Penrose Furniture: standards per unit", head: ["Item", "Chair", "Table"], rows: [["Timber", "3 metres", "7 metres"], ["Timber price per metre", "$8", "$8"], ["Labour hours", 2, 5], ["Labour rate per hour", "$14", "$14"], ["Variable overhead per labour hour", "$4", "$4"], ["Budgeted fixed production overhead (total)", "$180,000", ""]] },
      items: [
        {
          id: "mtq-e1-02-1", type: "match", marks: 2, diff: 1,
          stem: "Are the following statements about how Penrose absorbs its fixed production overhead true or false?",
          rows: [
            "Absorbing per labour hour charges a table two and a half times the fixed overhead of a chair.",
            "Absorbing per unit made would better reflect the extra time a table takes.",
            "If budgeted table output rose and the $180,000 stayed the same, the rate per labour hour would fall.",
            "Under marginal costing, neither standard cost card carries any of the $180,000."
          ],
          cols: ["True", "False"],
          answer: [0, 1, 0, 0],
          why: "A table takes 5 hours to a chair's 2, so it absorbs 2.5 times as much. A rate per unit ignores time taken. More budgeted hours spread the same overhead thinner. Marginal costing treats fixed overhead as a period cost.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e1-02-2", type: "num", marks: 2, diff: 2,
          stem: "What is the fixed production overhead absorption rate per labour hour? Give your answer to the nearest $.",
          answer: { value: 10, dp: 0, unit: "$" },
          steps: [
            "Budgeted labour hours = 6,000 x 2 + 1,200 x 5 = 12,000 + 6,000 = 18,000.",
            "Absorption rate = $180,000 ÷ 18,000 = $10 per labour hour."
          ],
          why: "The rate is budgeted fixed overhead divided by budgeted activity, here the labour hours needed for the budgeted output of both products.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e1-02-3", type: "num", marks: 2, diff: 2,
          stem: "What is the standard full production cost of one table under absorption costing? Give your answer to the nearest $.",
          answer: { value: 196, dp: 0, unit: "$" },
          steps: [
            "Timber = 7 x $8 = $56; labour = 5 x $14 = $70.",
            "Variable overhead = 5 x $4 = $20.",
            "Fixed overhead = 5 x $10 = $50.",
            "Standard full production cost = $56 + $70 + $20 + $50 = $196."
          ],
          why: "Each cost is standard quantity times standard price; fixed overhead is the $10 rate times the table's 5 labour hours.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e1-02-4", type: "mc", marks: 2, diff: 1,
          stem: "What is the standard cost of one chair under marginal costing?",
          options: ["$52", "$56", "$60", "$80"],
          answer: 2,
          wrong: {
            0: "This leaves out variable overhead.",
            1: "This charges variable overhead at $4 a chair instead of $4 for each of the 2 hours.",
            3: "This adds fixed overhead (2 x $10), giving the absorption cost."
          },
          why: "Marginal standard cost of a chair = timber 3 x $8 = $24, labour 2 x $14 = $28, variable overhead 2 x $4 = $8: $60.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e1-02-5", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO of the following are benefits Penrose can expect from its standard cost cards?",
          options: [
            "Inventory of chairs and tables can be valued at a predetermined cost",
            "The cards will stay accurate for years without revision",
            "Variances will show where actual costs differ from plan",
            "Every adverse variance will be eliminated",
            "Fixed overhead will no longer need to be budgeted"
          ],
          answer: [0, 2],
          wrong: {
            1: "Prices and methods change, so standards must be reviewed regularly to stay fair targets.",
            3: "Standards show variances; they do not stop them arising.",
            4: "The fixed overhead rate itself is built from budgeted fixed overhead."
          },
          why: "Standard costs give a ready value for inventory and a yardstick against which actual costs are compared, so managers can act on significant variances.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
