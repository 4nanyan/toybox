// ACCA MA part F3: Cost reduction and value enhancement. Original content (see acca/tools/FORMAT.md).
(window.ACCA_MA_DATA = window.ACCA_MA_DATA || {}).f3 = {
  lessons: {
    f3a: {
      cap: "Control vs reduction",
      tldr: "Cost control keeps costs within the targets set; cost reduction lowers the targets themselves for good, without harming the product.",
      icon: "coins",
      points: [
        { h: "Cost control", t: "**Cost control** keeps actual costs within the limits management has set, such as budgets and standards. It takes the target as given and acts when costs drift above it." },
        { h: "Tools of control", t: "Budgetary control, standard costing and **variance analysis**, spending limits and authorisation of purchases. They compare what happened with the plan and lead to action when costs run over." },
        { h: "Cost reduction", t: "**Cost reduction** is a planned, lasting fall in the **unit cost** of a product or service **without lowering its suitability** for the use intended. It challenges the standard and sets a lower one." },
        { h: "Both are needed", t: "Reduction lowers the target; control then keeps costs at the new, lower target. Spending below budget is not proof of reduction: it may come from lower activity, not a lower cost per unit." },
        { h: "Materials and labour", t: "**Materials**: cheaper suppliers of equal quality, bulk discounts, substitute materials, less waste. **Labour**: better methods (**work study**), training, automation, multi-skilling and incentive schemes that reward efficiency." },
        { h: "Overheads and programmes", t: "**Overheads**: energy saving, outsourcing, dropping unused services, **zero-based budgeting**. Programmes: **value analysis**, **variety reduction** (fewer parts and products), **organisation and methods** (O&M) for office work, activity based management." },
        { h: "Judging a method", t: "Ask: does the **unit cost** fall for good? Is quality, and the value to the customer, kept? What does the change itself cost (consultants, redundancy, new machines)? Will the saving outweigh it?" },
        { h: "Why programmes fail", t: "Staff **resist** changes they fear will cost jobs; one-off **crash** programmes fade; cuts to training, maintenance or research save now but harm later. Success needs senior support, a plan for the whole business and continuous effort." }
      ],
      visual: {
        kind: "compare", title: "Cost control and cost reduction",
        cols: ["Cost control", "Cost reduction"],
        rows: [
          { h: "Aim", cells: ["Keep costs within the target", "Lower the target itself"] },
          { h: "The standard", cells: ["Accepted as given", "Challenged and reset lower"] },
          { h: "Timing", cells: ["Each period, after results are known", "A planned, continuing programme"] },
          { h: "Tools", cells: ["Budgets, standards, variance analysis", "Work study, value analysis, variety reduction"] },
          { h: "Quality", cells: ["Kept by meeting the standard", "Must not fall as cost falls"] }
        ]
      },
      terms: [
        { t: "Cost control", d: "Keeping the costs of operating within the limits set by budgets and standards." },
        { t: "Cost reduction", d: "A planned, lasting fall in the unit cost of a product or service without lowering its suitability for the use intended." },
        { t: "Work study", d: "Method study (finding the best way to do a job) together with work measurement (setting the time it should take)." },
        { t: "Variety reduction", d: "Cutting the number of different parts, materials or products a business uses or makes, so that it gains from standardisation." },
        { t: "Organisation and methods (O&M)", d: "Work study applied to office and administrative work." },
        { t: "Zero-based budgeting", d: "Building each budget from nothing, so that every activity must justify its spending." }
      ],
      example: {
        scenario: "Corran Metals makes 15,000 brackets a year. Each uses 2 kg of steel at $8 per kg and takes 0.5 hours of labour at $18 an hour. A new supplier offers steel of the same grade at $7.40 per kg, and a method study cuts labour time to 0.4 hours. The study costs $9,000.",
        steps: [
          "Material saving per bracket = 2 kg x ($8.00 - $7.40) = $1.20.",
          "Labour saving per bracket = (0.5 - 0.4) hours x $18 = $1.80.",
          "Saving per bracket = $1.20 + $1.80 = $3.00.",
          "Annual saving = 15,000 x $3.00 = $45,000.",
          "First-year net saving = $45,000 - $9,000 study cost = $36,000."
        ],
        answer: "Unit cost falls by $3.00 for good, with the steel grade and the bracket unchanged, so this is genuine cost reduction worth $36,000 in the first year."
      },
      traps: [
        { wrong: "Spending under budget means costs have been reduced.", right: "It may only reflect lower activity; cost reduction is judged on cost per unit." },
        { wrong: "Cost reduction and cost control are the same.", right: "Control keeps costs at the target; reduction lowers the target." },
        { wrong: "Any cut that lowers cost this year is cost reduction.", right: "A cut that lowers quality or harms future years (maintenance, training) is not true cost reduction." },
        { wrong: "Once costs are reduced, control is no longer needed.", right: "Control is still needed to keep costs at the new, lower standard." }
      ],
      check: {
        q: "A manager investigates why last month's material cost was above standard. What is this?",
        options: ["Cost reduction", "Cost control", "Value analysis"],
        answer: 1,
        why: "Comparing actual cost with the standard and acting on the difference keeps costs within the target: cost control."
      }
    },
    f3b: {
      cap: "Value analysis",
      tldr: "Value analysis reviews what a product must do for its user, then finds cheaper ways to do it without lowering its value to the customer.",
      icon: "search",
      points: [
        { h: "What it is", t: "**Value analysis** is a planned, systematic review of a product's design, materials and methods, aimed at cutting its cost while keeping, or improving, its **value to the customer**." },
        { h: "Four aspects of value", t: "**Cost value**: what it costs to make. **Exchange value**: the price it can be sold for. **Use value**: what it does for the user. **Esteem value**: the prestige that makes people want to own it." },
        { h: "The aim", t: "Lower **cost value** while keeping **use value** and **esteem value**. A change that saves cost but weakens what the product does, or how customers see it, fails the test." },
        { h: "Start from function", t: "Describe each part by its **function** (\"holds the lid shut\") and ask what that function is worth. Parts whose cost is high for the function they serve are the first targets." },
        { h: "Questions the team asks", t: "Is this part needed at all? Can two parts become one? Can a **standard part** replace a special one? Will a cheaper material do the job? Can the specification be relaxed? Is buying in cheaper than making?" },
        { h: "Who and when", t: "A **team** from design, production, purchasing, marketing and finance. **Value engineering** applies the same ideas at the **design stage**, before production; value analysis reviews products already being made. Services and office processes can be reviewed too." },
        { h: "Steps of a study", t: "Select the product; gather information on functions and costs; generate alternatives (brainstorming); evaluate them; recommend and implement; review the results afterwards." },
        { h: "Judging it", t: "**Benefits**: lower unit cost, more standard parts, simpler making, sometimes a better product, teamwork. **Limits**: the team's time and cost, designers' resistance, and the risk of harming esteem value." }
      ],
      visual: {
        kind: "flow", title: "A value analysis study",
        steps: [
          { h: "Select", t: "Choose a product whose cost seems high for what it does" },
          { h: "Gather information", t: "List each part's function and its cost" },
          { h: "Generate ideas", t: "Brainstorm other ways to give each function" },
          { h: "Evaluate", t: "Check each idea keeps use and esteem value and saves cost" },
          { h: "Implement and review", t: "Make the change, then check the savings were achieved" }
        ]
      },
      terms: [
        { t: "Value analysis", d: "A systematic review of an existing product's design, materials and methods to cut its cost without lowering its value to the customer." },
        { t: "Value engineering", d: "The same approach applied at the design stage, before a product goes into production." },
        { t: "Cost value", d: "The cost of producing the item." },
        { t: "Exchange value", d: "The price at which the item can be sold or traded." },
        { t: "Use value", d: "What the item does: the functions it performs for the user." },
        { t: "Esteem value", d: "The prestige or appeal that makes a customer want to own the item." }
      ],
      example: {
        scenario: "Harlow Lighting makes 20,000 desk lamps a year. A value analysis team finds the hidden base uses four special screws at $0.30 each and a steel plate at $1.40. One moulded clip at $0.50 does both jobs and saves 3 minutes of assembly at $16 an hour. Customers never see the base.",
        steps: [
          "Function: the screws and plate hold the base together; the clip does the same job.",
          "Material saving per lamp = (4 x $0.30 + $1.40) - $0.50 = $2.60 - $0.50 = $2.10.",
          "Labour saving per lamp = 3/60 hour x $16 = $0.80.",
          "Saving per lamp = $2.10 + $0.80 = $2.90.",
          "Annual saving = 20,000 x $2.90 = $58,000.",
          "Use value is kept (the base holds together) and esteem value is untouched (the base is hidden)."
        ],
        answer: "Cost value falls by $2.90 a lamp, $58,000 a year, with use and esteem value kept: a sound value analysis change."
      },
      traps: [
        { wrong: "Value analysis means making the product cheaper whatever happens.", right: "It cuts cost only where the value to the customer is kept." },
        { wrong: "Value analysis and value engineering are the same stage.", right: "Value engineering works at the design stage; value analysis reviews existing products." },
        { wrong: "Value analysis is a job for the cost accountant.", right: "It needs a team from several functions: design, production, purchasing, marketing and finance." },
        { wrong: "Use value is the price a customer pays.", right: "That is exchange value; use value is what the item does." }
      ],
      check: {
        q: "Which aspect of value does value analysis try to reduce?",
        options: ["Esteem value", "Use value", "Cost value"],
        answer: 2,
        why: "Value analysis aims to lower the cost of making the product (cost value) while keeping what it does and its appeal."
      }
    }
  },
  questions: [
    {
      id: "f3a-01", o: "f3a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following best describes cost reduction?",
      options: [
        "Keeping actual costs within the budget set for the period",
        "A planned, lasting fall in unit cost with no loss of suitability for use",
        "A one-off cut of the same percentage in every department's spending",
        "Comparing actual costs with standards and investigating the variances"
      ],
      answer: 1,
      wrong: {
        0: "Keeping costs within budget is cost control: it accepts the target as given.",
        2: "A crash cut across the board is not planned around unit cost and may harm quality.",
        3: "Variance analysis is a tool of cost control, not of cost reduction."
      },
      why: "Cost reduction is a planned, lasting fall in the unit cost of a product or service without lowering its suitability for the use intended. It lowers the target rather than keeping to it.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-02", o: "f3a", type: "match", marks: 2, diff: 1,
      stem: "Kestrel Joinery's managers have taken the following actions. Is each an example of cost control or of cost reduction?",
      rows: [
        "Investigating an adverse material usage variance",
        "Redesigning the packing process so each order needs two minutes less labour",
        "Requiring a director to sign every purchase order above $5,000",
        "Switching to a cheaper adhesive that bonds as well as the old one"
      ],
      cols: ["Cost control", "Cost reduction"],
      answer: [0, 1, 0, 1],
      why: "Investigating variances and setting authorisation limits keep spending within the targets: cost control. A better packing method and a cheaper adhesive of equal quality lower unit cost for good: cost reduction.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-03", o: "f3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about cost control and cost reduction are correct?",
      options: [
        "Cost reduction is achieved whenever spending is below budget",
        "Cost control accepts the budget or standard as the target to meet",
        "Cost control is needed only when a cost reduction programme fails",
        "Cost reduction aims to lower the standard or budget itself",
        "Cost reduction may lower quality, provided unit cost falls"
      ],
      answer: [1, 3],
      wrong: {
        0: "Spending below budget may come from lower activity; cost reduction is judged on cost per unit.",
        2: "Control is always needed, including to hold costs at a new, lower standard.",
        4: "Cost reduction must not lower the product's suitability for its intended use."
      },
      why: "Cost control keeps costs within targets taken as given, such as budgets and standards. Cost reduction challenges those targets and lowers them for good, without loss of quality.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-04", o: "f3a", type: "num", marks: 2, diff: 1,
      stem: "Hartwell Ltd makes 20,000 units of a product a year. Each unit uses 4 kg of material bought at $5.00 per kg. A new supplier offers material of the same quality at $4.60 per kg. What annual saving would the change give? Give your answer to the nearest $.",
      answer: { value: 32000, dp: 0, unit: "$" },
      steps: [
        "Saving per kg = $5.00 - $4.60 = $0.40.",
        "Saving per unit = 4 kg x $0.40 = $1.60.",
        "Annual saving = 20,000 x $1.60 = $32,000."
      ],
      why: "Buying material of the same quality more cheaply lowers unit cost without lowering suitability for use, a classic cost reduction. The saving is the price difference times the quantity used.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-05", o: "f3a", type: "mc", marks: 2, diff: 3,
      stem: "Each unit of Product Z contains 3 kg of material when finished. At present 25% of the material put into production is lost as waste. A new cutting method cuts the loss to 10% of the material put in. Material costs $6 per kg. By how much does the new method reduce the material cost of each unit?",
      options: ["$2.70", "$3.60", "$4.00", "$20.00"],
      answer: 2,
      wrong: {
        0: "This treats the waste as a percentage of the 3 kg output, not of the input.",
        1: "This takes 15% of the current 4 kg input; the new input must be worked out afresh.",
        3: "This is the new material cost per unit, not the saving."
      },
      why: "Input now = 3 ÷ 0.75 = 4 kg. New input = 3 ÷ 0.90 = 3.333 kg. Saving = 0.667 kg x $6 = $4.00 a unit. Waste is a share of the input, so each input is found from the output.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-06", o: "f3a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a method of cost reduction?",
      options: ["Variety reduction", "Work study", "Value analysis", "Flexible budgeting"],
      answer: 3,
      wrong: {
        0: "Cutting the range of parts and products lowers unit costs through standardisation.",
        1: "Finding better working methods and times lowers labour cost per unit.",
        2: "Reviewing a product's functions to cut its cost without losing value is cost reduction."
      },
      why: "A flexible budget adjusts the budget to the actual level of activity so that costs can be compared fairly. It is a tool of cost control, keeping costs within a target, not a way of lowering the target.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-07", o: "f3a", type: "match", marks: 2, diff: 2,
      stem: "Match each change made at Pellow Engineering to the cost reduction method it uses.",
      rows: [
        "Timing and redesigning the steps an assembly worker follows",
        "Cutting the range of bolts used across all products from 40 sizes to 12",
        "Reviewing how the accounts office handles supplier invoices",
        "Paying a specialist firm to run the staff canteen"
      ],
      cols: ["Work study", "Variety reduction", "Organisation and methods", "Outsourcing"],
      answer: [0, 1, 2, 3],
      why: "Work study looks at methods and times on the shop floor; O&M applies the same ideas to office work. Fewer bolt sizes is variety reduction. Handing a service to an outside firm is outsourcing.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-08", o: "f3a", type: "mc", marks: 2, diff: 2,
      stem: "Priya, production director of Selby Plastics, halves the machine maintenance budget and stops all staff training. Costs fall this year, but next year machine breakdowns and faulty output rise sharply. How is Priya's action best described?",
      options: [
        "Cost cutting that harms long-term performance, not true cost reduction",
        "A sound cost reduction, because costs fell in the first year",
        "Cost control, because spending stayed within the budget",
        "Value analysis, because the purpose of maintenance was reviewed"
      ],
      answer: 0,
      wrong: {
        1: "True cost reduction lasts and keeps quality; here costs and faults rise later.",
        2: "Cutting the budget itself is not keeping spending within a target.",
        3: "No review of functions and their value to customers took place."
      },
      why: "Cost reduction must lower unit cost for good without lowering suitability for use. Cuts to maintenance and training save money at first but raise breakdowns and faults later, so they fail that test.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-09", o: "f3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are common problems with cost reduction programmes?",
      options: [
        "Variances can no longer be calculated once standards are lowered",
        "Staff resist changes they fear will cost them their jobs",
        "Cost reduction cannot be applied to overhead costs",
        "Savings fade when the programme is a one-off crash exercise",
        "Programmes always reduce the quality of the product"
      ],
      answer: [1, 3],
      wrong: {
        0: "Variances are worked out against the new standards just as before.",
        2: "Overheads can be cut too, for example by zero-based budgeting or outsourcing.",
        4: "A well-run programme keeps quality; only badly planned cuts lower it."
      },
      why: "Fear for jobs makes staff resist new methods, and crash programmes are often followed by costs creeping back. Programmes work best with senior support and continuous effort across the whole organisation.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-10", o: "f3a", type: "num", marks: 2, diff: 2,
      stem: "After a cost reduction programme, Galloway Foods' cost per unit has changed as shown below. By what percentage has the total cost per unit fallen? Give your answer to one decimal place.",
      table: { caption: "Galloway Foods: cost per unit", head: ["Cost", "Before ($)", "After ($)"], rows: [["Direct materials", "20.00", "18.70"], ["Direct labour", "18.00", "16.20"], ["Overheads", "12.00", "12.00"]] },
      answer: { value: 6.2, dp: 1, unit: "%" },
      steps: [
        "Cost per unit before = $20.00 + $18.00 + $12.00 = $50.00.",
        "Cost per unit after = $18.70 + $16.20 + $12.00 = $46.90.",
        "Fall = $50.00 - $46.90 = $3.10.",
        "Percentage fall = $3.10 ÷ $50.00 x 100 = 6.2%."
      ],
      why: "Cost reduction is measured on the cost per unit, and a percentage change is the change divided by the starting figure, here the cost before the programme.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-11", o: "f3a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Cost control is mainly concerned with keeping costs within acceptable limits. (2) Cost reduction treats the existing standards as fixed. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is false: cost reduction challenges the standards and lowers them.",
        2: "Only statement 1 is true; cost reduction does not take standards as fixed.",
        3: "Statement 1 is true: keeping costs within limits is what cost control does."
      },
      why: "Cost control keeps costs within limits set by budgets and standards. Cost reduction questions those standards and aims to lower them, so statement 2 describes control, not reduction.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-12", o: "f3a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about methods of reducing costs true or false?",
      rows: [
        "Zero-based budgeting can cut overheads by making every activity justify its spending.",
        "Work study is applied mainly to office and administrative work.",
        "Automation may lower labour cost per unit but raise fixed costs.",
        "Variety reduction usually increases the number of parts held in inventory."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "ZBB questions each activity's spending. Work study is mainly used on the shop floor; its office form is O&M. Machines replace labour but add depreciation and maintenance. Variety reduction cuts the range of parts held.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-13", o: "f3a", type: "mc", marks: 2, diff: 1,
      stem: "Which words correctly complete this sentence? Cost ________ keeps actual costs in line with targets, while cost ________ lowers the targets themselves.",
      options: ["reduction, control", "control, reduction", "accounting, analysis", "behaviour, control"],
      answer: 1,
      wrong: {
        0: "This reverses the two: reduction lowers targets, control keeps to them.",
        2: "Cost accounting records costs; neither term is about keeping to or lowering targets.",
        3: "Cost behaviour is how costs change with activity, not a way of managing them."
      },
      why: "Cost control keeps costs within budgets and standards. Cost reduction challenges those budgets and standards and lowers them for good without loss of quality.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-14", o: "f3a", type: "num", marks: 2, diff: 2,
      stem: "Tamsin, management accountant at Wexcombe Ltd, is judging a method study. It will cost $18,000, paid in the first year, and will cut the labour time of each unit by 0.25 hours. Labour is paid $14 an hour and output is 12,000 units a year. What is the net saving in the first year? Give your answer to the nearest $.",
      answer: { value: 24000, dp: 0, unit: "$" },
      steps: [
        "Labour saving per unit = 0.25 hours x $14 = $3.50.",
        "Annual labour saving = 12,000 x $3.50 = $42,000.",
        "First-year net saving = $42,000 - $18,000 = $24,000."
      ],
      why: "A cost reduction method is judged by setting its saving against what it costs. The method study is paid once, so the first year's net saving is the year's labour saving less the study cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-15", o: "f3a", type: "mc", marks: 2, diff: 3,
      stem: "Jonas reports to the board of Ferncliff Foods that labour costs have been reduced: they fell from $200,000 last year to $180,000 this year. Output fell from 10,000 units to 8,000 units over the same period. Is Jonas right?",
      options: [
        "Yes: total labour cost fell by $20,000",
        "Yes: labour cost per unit fell by 10%",
        "No: labour cost per unit rose from $20.00 to $22.50",
        "Yes: labour cost per unit fell from $22.50 to $20.00"
      ],
      answer: 2,
      wrong: {
        0: "Total cost fell only because output fell; cost reduction is judged per unit.",
        1: "The 10% is the fall in total cost, not in cost per unit, which rose.",
        3: "This reverses the two years' unit costs."
      },
      why: "Last year $200,000 ÷ 10,000 = $20.00 a unit; this year $180,000 ÷ 8,000 = $22.50 a unit. Cost reduction means a lower cost per unit, so labour costs have not been reduced.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-01", o: "f3b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following best describes value analysis?",
      options: [
        "Cutting the cost of a product whatever happens to its quality",
        "Setting the selling price by reference to what customers value",
        "Comparing actual costs with standard costs to find variances",
        "A systematic review of a product to cut its cost without lowering its value"
      ],
      answer: 3,
      wrong: {
        0: "Value analysis cuts cost only where the value to the customer is kept.",
        1: "Value analysis is about cost and value, not about pricing.",
        2: "This is variance analysis, a tool of cost control."
      },
      why: "Value analysis reviews a product's design, materials and methods, starting from the functions it must perform, to lower its cost while keeping, or improving, its value to the customer.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-02", o: "f3b", type: "match", marks: 2, diff: 1,
      stem: "Match each description to the aspect of value it describes.",
      rows: [
        "The cost of making the item",
        "What the item does for the user",
        "The prestige that makes people want to own it",
        "The price at which it can be sold or traded"
      ],
      cols: ["Cost value", "Exchange value", "Use value", "Esteem value"],
      answer: [0, 2, 3, 1],
      why: "Cost value is the cost of production; use value is the item's functions; esteem value is its prestige or appeal; exchange value is its market price.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-03", o: "f3b", type: "mc", marks: 2, diff: 2,
      stem: "Larkfield Pens sells a luxury fountain pen in an engraved metal case. A value analysis proposal replaces the case with a plain plastic one. The pen itself, and how it writes, would not change. Which aspect of value is the proposal most likely to harm?",
      options: ["Use value", "Esteem value", "Cost value", "Residual value"],
      answer: 1,
      wrong: {
        0: "The pen writes exactly as before, so what it does for the user is unchanged.",
        2: "Cost value falls, which is the aim of value analysis, not harm.",
        3: "Residual value is not one of the aspects of value that value analysis weighs."
      },
      why: "Buyers of a luxury pen value its prestige, and a plain plastic case weakens it. Value analysis should reject cost savings that damage esteem value for a product sold partly on its image.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-04", o: "f3b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements are correct?",
      options: [
        "Value analysis is carried out by the finance department alone",
        "Value engineering accepts any loss of quality that lowers cost",
        "Value engineering is applied at the design stage, before production",
        "Value analysis applies only to manufactured goods, not services",
        "Value analysis is applied to products already being made"
      ],
      answer: [2, 4],
      wrong: {
        0: "It needs a team from design, production, purchasing, marketing and finance.",
        1: "Like value analysis, it keeps the value to the customer while cutting cost.",
        3: "Services and office processes can be reviewed in the same way."
      },
      why: "Value engineering builds value thinking into a new design before production starts; value analysis reviews existing products. Both cut cost while keeping the value to the customer.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-05", o: "f3b", type: "mc", marks: 2, diff: 2,
      stem: "In which order are the stages of a value analysis study carried out?",
      options: [
        "Generate ideas, select the product, gather information, evaluate, implement",
        "Select the product, evaluate, gather information, generate ideas, implement",
        "Select the product, gather information, generate ideas, evaluate, implement",
        "Gather information, generate ideas, implement, select the product, evaluate"
      ],
      answer: 2,
      wrong: {
        0: "Ideas cannot be generated before the product and its functions are known.",
        1: "Ideas must exist, and information be gathered, before anything can be evaluated.",
        3: "The product must be chosen first, and ideas evaluated before they are implemented."
      },
      why: "A study chooses a product, gathers facts about its functions and costs, brainstorms alternatives, evaluates them against cost and value, then implements the best and reviews the result.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-06", o: "f3b", type: "num", marks: 2, diff: 2,
      stem: "A value analysis team at Brookes Appliances proposes replacing three special screws ($0.20 each) and a bracket ($1.10) in a kettle base with one moulded clip ($0.45). The clip also saves 2 minutes of assembly labour per kettle, paid at $15 an hour. 40,000 kettles are made a year. What is the annual saving? Give your answer to the nearest $.",
      answer: { value: 70000, dp: 0, unit: "$" },
      steps: [
        "Cost of parts removed = 3 x $0.20 + $1.10 = $1.70.",
        "Material saving per kettle = $1.70 - $0.45 = $1.25.",
        "Labour saving per kettle = 2/60 hour x $15 = $0.50.",
        "Saving per kettle = $1.25 + $0.50 = $1.75.",
        "Annual saving = 40,000 x $1.75 = $70,000."
      ],
      why: "Combining parts that serve one function cuts both material and assembly cost. The saving per unit is the parts removed less the new part, plus the labour saved, times annual output.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-07", o: "f3b", type: "match", marks: 2, diff: 1,
      stem: "Would a value analysis team ask each of the following questions about a product?",
      rows: [
        "Can this part be removed without loss of function?",
        "Can a standard part replace one made specially?",
        "Who is to blame for last month's overspend?",
        "Can a cheaper material do the same job?"
      ],
      cols: ["Yes", "No"],
      answer: [0, 0, 1, 0],
      why: "Value analysis asks whether each part and material is needed and whether its function can be given more cheaply. Finding who caused an overspend belongs to cost control, not to a review of the product.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-08", o: "f3b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is LEAST likely to result from a value analysis exercise?",
      options: [
        "A certain rise in market share",
        "A lower cost per unit",
        "More standard parts used across products",
        "Better teamwork between departments"
      ],
      answer: 0,
      wrong: {
        1: "Lower cost per unit is the main aim of value analysis.",
        2: "Replacing special parts with standard ones is a common outcome.",
        3: "The multi-function team often improves cooperation between departments."
      },
      why: "Value analysis lowers costs, standardises parts and brings departments together, but it cannot ensure a rise in market share, which depends on customers, competitors and pricing.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-09", o: "f3b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO features distinguish value analysis from simple cost cutting?",
      options: [
        "It sets the same percentage cut for every cost heading",
        "It starts from the functions the customer wants from the product",
        "It is carried out only when the business is making a loss",
        "It aims to keep or improve the product's value to the customer",
        "It is done by one manager working alone"
      ],
      answer: [1, 3],
      wrong: {
        0: "Equal cuts across the board are crude cost cutting, the opposite of a review by function.",
        2: "Value analysis can be used at any time, not only in a loss.",
        4: "It is done by a team drawn from several functions."
      },
      why: "Value analysis looks at what each part does for the customer and cuts only cost that adds no value, so use value and esteem value are kept or improved.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-10", o: "f3b", type: "mc", marks: 2, diff: 1,
      stem: "Okafor Engineering is setting up a value analysis study of its best-selling pump. Who should carry out the study?",
      options: [
        "The cost accountant working alone",
        "A team from design, production, purchasing, marketing and finance",
        "The company's external auditors",
        "The production staff only"
      ],
      answer: 1,
      wrong: {
        0: "The accountant knows costs but not design, buying or customer needs.",
        2: "Auditors report on the financial statements; they do not redesign products.",
        3: "Production staff alone lack knowledge of design, buying and what customers value."
      },
      why: "Value analysis needs a mix of knowledge: what the product must do (design, marketing), how it is made and bought (production, purchasing) and what it costs (finance).",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-11", o: "f3b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Value analysis can be applied to services and office processes as well as to products. (2) Value analysis treats the product's design as fixed and looks only for cheaper suppliers. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is false: changing the design is central to value analysis.",
        2: "Only statement 1 is true; value analysis questions the design itself.",
        3: "Statement 1 is true: services and office processes can be reviewed by function too."
      },
      why: "Value analysis reviews design, materials and methods, asking whether parts can be removed, combined or standardised. Any activity that performs functions, including a service, can be reviewed.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-12", o: "f3b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Exchange value is the cost of producing an item. (2) Use value refers to what the item does for its user. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: {
        0: "Statement 1 is false: the cost of producing an item is its cost value.",
        2: "Only statement 2 is true; exchange value is the market price.",
        3: "Statement 2 is true: use value is the functions the item performs."
      },
      why: "Exchange value is the price at which an item can be sold or traded; cost value is what it costs to make. Use value is what the item does.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-13", o: "f3b", type: "num", marks: 2, diff: 2,
      stem: "After a value analysis study, the cost card of Delmont Ltd's garden sprayer changed as shown below. By what percentage has the total cost per unit fallen? Give your answer to one decimal place.",
      table: { caption: "Delmont Ltd: cost per sprayer", head: ["Cost", "Before ($)", "After ($)"], rows: [["Direct materials", "36.00", "31.20"], ["Direct labour", "24.00", "21.60"], ["Overheads", "15.00", "15.00"]] },
      answer: { value: 9.6, dp: 1, unit: "%" },
      steps: [
        "Cost before = $36.00 + $24.00 + $15.00 = $75.00.",
        "Cost after = $31.20 + $21.60 + $15.00 = $67.80.",
        "Fall = $75.00 - $67.80 = $7.20.",
        "Percentage fall = $7.20 ÷ $75.00 x 100 = 9.6%."
      ],
      why: "Value analysis lowers cost value per unit. The percentage fall is the change in total cost per unit divided by the cost before the study.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-14", o: "f3b", type: "mc", marks: 2, diff: 3,
      stem: "Rhian's team at Corbett Toys finds a change that cuts the cost of a toy by $3.50 a unit. Because the toy will look plainer, the selling price must fall by $1.00 a unit to keep sales volume the same. By how much does the change alter profit per unit?",
      options: ["$1.00 decrease", "$3.50 increase", "$2.50 increase", "$4.50 increase"],
      answer: 2,
      wrong: {
        0: "This counts only the price cut and ignores the cost saving.",
        1: "This ignores the fall in price caused by lower esteem value.",
        3: "This adds the price cut instead of deducting it."
      },
      why: "Profit per unit changes by the cost saving less the lost revenue: $3.50 - $1.00 = $2.50 increase. Value analysis weighs any loss of esteem or exchange value against the cost saved.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-15", o: "f3b", type: "match", marks: 2, diff: 2,
      stem: "A value analysis team at Ravensworth Homewares has made the proposals below. Does each fit the aims of value analysis?",
      rows: [
        "Use a cheaper bracket of equal strength hidden inside a washing machine",
        "Use thinner glass in a kettle's water gauge, so it cracks more often",
        "Mould two separate covers as one part that does both jobs",
        "Leave out the waterproof seal on a light sold for outdoor use"
      ],
      cols: ["Fits value analysis", "Does not fit"],
      answer: [0, 1, 0, 1],
      why: "A hidden bracket of equal strength and a combined cover keep use and esteem value while cutting cost. Glass that cracks and an outdoor light without a seal lose use value, so they fail the test.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3a-16", o: "f3a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are cost reduction rather than cost control?",
      options: ["Redesigning a product so it uses fewer parts","Investigating variances from standard cost","Keeping each department's spending within budget","Carrying out value analysis of a component"],
      answer: [0,3],
      wrong: {"1":"Investigating variances keeps costs to the standard set: cost control.","2":"Holding spending to budget keeps costs at the target level: cost control."},
      why: "Cost control keeps costs within targets; cost reduction lowers the targets themselves for good, without lowering value.",
      rev: ['solve', 'fact']
    },
    {
      id: "f3b-16", o: "f3b", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about value analysis true or false?",
      rows: ["It examines what a product's parts do for the customer","It seeks to cut cost without lowering the value to the customer","Esteem value is one of the kinds of value it considers"],
      cols: ["True","False"],
      answer: [0,0,0],
      why: "All three are true: value analysis studies each function, aims to keep value while cutting cost, and considers cost, exchange, use and esteem value.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-f3-01", area: "f", o: ["f3a", "f3b"],
      scenario: "Brindle Appliances makes a food mixer, 30,000 a year. The board wants lower costs, and a value analysis team has made two proposals. First, replace the metal gear cover, hidden inside the mixer, with a plastic cover of equal strength: the metal cover costs $3.40 and the plastic one $1.30. Second, combine the two switch housings into one part, saving 0.25 hours of labour per mixer; no extra material is needed. Variable overhead varies with the number of mixers made, not with labour hours. Separately, the finance director suggests halving the quality inspection team to save $90,000 a year. The current cost card is shown below.",
      table: { caption: "Brindle Appliances: food mixer, cost per unit", head: ["Cost", "$"], rows: [["Direct materials", "28.00"], ["Direct labour (1.5 hours at $16)", "24.00"], ["Variable overhead", "6.00"], ["Fixed overhead", "12.00"], ["Total cost", "70.00"]] },
      items: [
        {
          id: "mtq-f3-01-1", type: "match", marks: 2, diff: 1,
          stem: "Is each of the following actions at Brindle an example of cost control or of cost reduction?",
          rows: [
            "Comparing last month's labour cost with standard and investigating the difference",
            "Combining the two switch housings into one part",
            "Holding each department head to a monthly spending limit",
            "Changing to the plastic gear cover"
          ],
          cols: ["Cost control", "Cost reduction"],
          answer: [0, 1, 0, 1],
          why: "Variance investigation and spending limits keep costs within targets: control. The two value analysis proposals lower the unit cost itself: reduction.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-f3-01-2", type: "num", marks: 2, diff: 2,
          stem: "What is the total saving per mixer from the two value analysis proposals? Give your answer in $ to two decimal places.",
          answer: { value: 6.1, dp: 2, unit: "$" },
          steps: [
            "Gear cover saving = $3.40 - $1.30 = $2.10.",
            "Labour saving = 0.25 hours x $16 = $4.00.",
            "Variable overhead varies with mixers made, so it does not change.",
            "Total saving per mixer = $2.10 + $4.00 = $6.10."
          ],
          why: "Each proposal lowers a direct cost: the cheaper cover cuts materials and the combined housing cuts labour time. Overheads that do not depend on labour hours are unchanged.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-f3-01-3", type: "num", marks: 2, diff: 2,
          stem: "If both value analysis proposals are adopted, what is the annual saving? Give your answer to the nearest $.",
          answer: { value: 183000, dp: 0, unit: "$" },
          steps: [
            "Saving per mixer = $2.10 + $4.00 = $6.10.",
            "Annual saving = 30,000 x $6.10 = $183,000."
          ],
          why: "The annual saving is the saving per mixer times the mixers made in a year.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-f3-01-4", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO statements about the gear cover proposal are correct?",
          options: [
            "It lowers the mixer's cost value",
            "It is value engineering, because the mixer is already in production",
            "It sharply lowers esteem value, because customers see the cover",
            "It keeps use value, as the new cover is as strong as the old",
            "It is cost control, because it keeps costs within budget"
          ],
          answer: [0, 3],
          wrong: {
            1: "Reviewing a product already in production is value analysis; value engineering is at the design stage.",
            2: "The cover is hidden inside the mixer, so customers do not see it.",
            4: "It lowers the unit cost itself, so it is cost reduction."
          },
          why: "The cheaper cover lowers what the mixer costs to make, and with equal strength it does the same job. Being hidden, it leaves esteem value alone: a sound value analysis change.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-f3-01-5", type: "mc", marks: 2, diff: 3,
          stem: "Which statement best judges the finance director's suggestion to halve the quality inspection team?",
          options: [
            "It is sound cost reduction, as it saves $90,000 with no effect on the product",
            "It may raise faults and returns, so the saving may not be true cost reduction",
            "It is value analysis, as inspection adds nothing the customer can see",
            "It is cost control, as inspection costs are kept within their budget"
          ],
          answer: 1,
          wrong: {
            0: "Less inspection may let more faults reach customers, affecting the product.",
            2: "No review of functions took place, and inspection protects use and esteem value.",
            3: "Cutting the budget in half is not keeping spending within a target."
          },
          why: "Cost reduction must not lower suitability for use. Fewer inspectors save money now but may let faults through, raising returns and harming the brand, so the saving may be false.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-f3-02", area: "f", o: ["f3a"],
      scenario: "Thornbury Hotels cleans 78,000 rooms a year. Its cost review has produced four items. (A) A work study would cut the time to clean a room from 40 minutes to 34, with no fall in standard. (B) The hotels use 14 different cleaning products; cutting this to 5 would earn a 12% bulk discount on all cleaning materials. (C) The in-house laundry costs $150,000 a year, including a supervisor paid $30,000 who would stay on, doing other work, if the laundry closed; an outside firm offers to do the laundry for $132,000 a year. (D) Each hotel manager will receive a monthly report comparing cleaning costs with budget.",
      table: { caption: "Thornbury Hotels: room cleaning, annual costs", head: ["Cost", "Figure"], rows: [["Rooms cleaned a year", "78,000"], ["Cleaning time per room now", "40 minutes"], ["Cleaning staff pay per hour", "$13"], ["Cleaning materials a year", "$84,000"]] },
      items: [
        {
          id: "mtq-f3-02-1", type: "match", marks: 2, diff: 1,
          stem: "Match each item in Thornbury's review to what it is.",
          rows: ["Item B", "Item D", "Item A", "Item C"],
          cols: ["Work study", "Variety reduction", "Outsourcing", "Cost control"],
          answer: [1, 3, 0, 2],
          why: "Fewer cleaning products is variety reduction; a monthly report against budget is cost control; studying how long a room takes is work study; using an outside laundry is outsourcing.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-f3-02-2", type: "num", marks: 2, diff: 2,
          stem: "What annual saving in cleaning staff pay would the work study (item A) give? Give your answer to the nearest $.",
          answer: { value: 101400, dp: 0, unit: "$" },
          steps: [
            "Time saved per room = 40 - 34 = 6 minutes.",
            "Hours saved a year = 78,000 x 6 ÷ 60 = 7,800 hours.",
            "Annual saving = 7,800 x $13 = $101,400."
          ],
          why: "Work study cuts the labour time of each room; the saving is the hours saved over the year times the hourly rate.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-f3-02-3", type: "mc", marks: 2, diff: 2,
          stem: "Assume the hotels buy the same materials as now, $84,000 a year before any discount, whether they use 14 products or 5. What saving would cutting the range of cleaning products (item B) give each year?",
          options: ["$3,600", "$9,000", "$73,920", "$10,080"],
          answer: 3,
          wrong: {
            0: "This applies the discount to only 5/14 of the materials; the discount covers all of them.",
            1: "This treats the 12% as a mark-up on the discounted price ($84,000 ÷ 1.12).",
            2: "This is the materials cost after the discount, not the saving."
          },
          why: "The 12% discount applies to all cleaning materials: $84,000 x 12% = $10,080 a year.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-f3-02-4", type: "mc", marks: 2, diff: 3,
          stem: "What would be the effect on Thornbury's annual costs of outsourcing the laundry (item C)?",
          options: ["$18,000 saving", "$12,000 extra cost", "$42,000 extra cost", "$48,000 saving"],
          answer: 1,
          wrong: {
            0: "This ignores the supervisor's $30,000, which is still paid after the laundry closes.",
            2: "This counts the supervisor's pay twice.",
            3: "This adds the supervisor's pay to the saving instead of treating it as a cost that stays."
          },
          why: "Costs avoided = $150,000 - $30,000 = $120,000. The outside firm charges $132,000, so costs rise by $12,000 a year. Only costs that would actually go count as savings.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-f3-02-5", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO risks should Thornbury weigh before making the work study change (item A)?",
          options: [
            "Work study cannot be used in a service business",
            "Cleaning staff may resist new methods they fear will cost jobs",
            "Saving staff time always lowers fixed costs",
            "The change will stop cleaning costs being compared with budget",
            "Rooms may be cleaned less well, harming guests' view of the hotels"
          ],
          answer: [1, 4],
          wrong: {
            0: "Work study applies to any repeated task, including cleaning.",
            2: "Fewer paid hours lower a cost that varies with rooms cleaned; fixed costs need not fall at all.",
            3: "Costs can still be compared with a budget reset at the new standard."
          },
          why: "Cost reduction must keep quality, so faster cleaning that leaves rooms worse is false economy. Staff who fear for their jobs may resist, a common problem with cost reduction.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
