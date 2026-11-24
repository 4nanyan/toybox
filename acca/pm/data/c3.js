// ACCA PM part C3: Limiting factors. Original content (see acca/tools/FORMAT.md).
(window.ACCA_PM_DATA = window.ACCA_PM_DATA || {}).c3 = {
  lessons: {
    c3a: {
      cap: "Find the limit",
      tldr: "Compare what demand needs with what each resource allows: one scarce resource means ranking, two or more mean linear programming.",
      icon: "target",
      points: [
        { h: "A limiting factor", t: "A **limiting factor** is anything that stops the business making and selling as much as customers want: materials, labour hours, machine time, space or cash. Without one, demand is the limit." },
        { h: "Test each resource", t: "For each resource, work out what is **needed** to meet demand for every product and compare it with what is **available**. Any resource with a shortfall is scarce." },
        { h: "One scarce resource", t: "If only one resource is short, rank products by **contribution per unit of the limiting factor** and make them in that order until it runs out." },
        { h: "Make or buy", t: "If items can also be **bought in**, rank by the **extra cost of buying per unit of the scarce resource** saved by making, and make those that save most." },
        { h: "Two or more", t: "If two or more resources are short at once, ranking fails, because each resource may favour a different product. Use **linear programming**: a graph for two products, or simultaneous equations." },
        { h: "Fixed costs aside", t: "Fixed costs do not change with the product mix in the short term, so they are left out: the aim is the **most contribution** from the scarce resources." }
      ],
      visual: {
        kind: "flow", title: "Choosing the technique",
        steps: [
          { h: "Needed against available", t: "Resource needed for full demand compared with what is available" },
          { h: "None short", t: "Demand is the limit: make what is demanded" },
          { h: "One short", t: "Rank by contribution per unit of that resource" },
          { h: "One short, can buy in", t: "Rank by extra cost of buying per unit of resource" },
          { h: "Two or more short", t: "Linear programming: graph or simultaneous equations" }
        ]
      },
      terms: [
        { t: "Limiting factor", d: "A resource or condition that stops a business making and selling as much as it would like." },
        { t: "Scarce resource", d: "A resource of which less is available than is needed to meet full demand." },
        { t: "Contribution per unit of limiting factor", d: "The contribution a product earns for each unit of the scarce resource it uses, used to rank products." },
        { t: "Linear programming", d: "A method of finding the best mix of products when several resources are scarce, by graph or equations." }
      ],
      example: {
        scenario: "Rendoval Co makes products A and B. Demand is 2,000 A and 3,000 B. A needs 2 labour hours and 3 kg of material; B needs 1 hour and 4 kg. It has 8,000 labour hours and 15,000 kg of material.",
        steps: [
          "Labour needed = 2,000 x 2 + 3,000 x 1 = 7,000 hours; 8,000 available: not scarce.",
          "Material needed = 2,000 x 3 + 3,000 x 4 = 18,000 kg; 15,000 available: short by 3,000 kg.",
          "Only material is scarce, so rank A and B by contribution per kg.",
          "If labour had also been short, linear programming would be needed."
        ],
        answer: "Material is Rendoval's only limiting factor, so it ranks products by contribution per kg of material."
      },
      traps: [
        { wrong: "The resource with the fewest units available is the limit.", right: "Compare what is needed with what is available for each resource." },
        { wrong: "Rank products by contribution per unit.", right: "Rank by contribution per unit of the scarce resource." },
        { wrong: "With two scarce resources, rank on each and combine.", right: "Use linear programming; the rankings may conflict." },
        { wrong: "Include fixed costs in the ranking.", right: "Fixed costs do not change with the mix, so use contribution." }
      ],
      check: {
        q: "Two resources are both short of what full demand needs. Which technique finds the best plan?",
        options: ["Contribution per unit", "Linear programming", "Break-even analysis"],
        answer: 1,
        why: "With two or more scarce resources, ranking on one may break the other, so linear programming is used."
      }
    },
    c3b: {
      cap: "One limiting factor",
      tldr: "Rank products by contribution per unit of the scarce resource and make them in order; with buying in, make what saves most per unit.",
      icon: "layers",
      points: [
        { h: "Step 1: per unit", t: "Work out each product's **contribution per unit**: price less variable costs." },
        { h: "Step 2: per scarce unit", t: "Divide by the scarce resource each product uses: **contribution per labour hour**, per kg or per machine hour." },
        { h: "Step 3: rank and allocate", t: "Make the highest-ranked product up to its demand, then the next, until the resource runs out. The last product made may only be partly made." },
        { h: "Commitments first", t: "If some units must be made (a contract, a minimum order), allocate the resource to them **first**, then rank the rest." },
        { h: "Making or buying", t: "If items can be bought in, divide the **extra cost of buying** (buy price less variable cost to make) by the scarce resource making one uses. Make those with the **highest saving per unit of resource**; buy the rest." },
        { h: "Beyond the ranking", t: "Dropping a low-ranked product may lose customers who buy the range, harm quality or reliance on a supplier. The ranking is short-term and assumes contribution per unit is constant." }
      ],
      visual: {
        kind: "flow", title: "Planning around one limiting factor",
        steps: [
          { h: "Contribution per unit", t: "Price less variable costs" },
          { h: "Divide by scarce resource", t: "Contribution per hour, per kg or per machine hour" },
          { h: "Meet commitments", t: "Contracts and minimum orders take the resource first" },
          { h: "Rank and fill", t: "Highest first, up to demand, until the resource runs out" },
          { h: "Total contribution", t: "Less fixed costs gives profit" }
        ]
      },
      terms: [
        { t: "Ranking", d: "Putting products in order of the contribution they earn per unit of the scarce resource." },
        { t: "Saving per unit of scarce resource", d: "The extra cost of buying an item instead of making it, divided by the scarce resource making it uses." },
        { t: "Optimal production plan", d: "The quantities of each product that give the most contribution from the resources available." }
      ],
      example: {
        scenario: "Bratheno Co makes three products using skilled labour, limited to 7,000 hours. X: contribution $30, 3 hours, demand 1,000. Y: contribution $20, 1 hour, demand 2,000. Z: contribution $40, 5 hours, demand 600.",
        steps: [
          "Contribution per hour: X $10, Y $20, Z $8. Rank Y, X, Z.",
          "Y: 2,000 units x 1 hour = 2,000 hours; 5,000 left.",
          "X: 1,000 units x 3 hours = 3,000 hours; 2,000 left.",
          "Z: 2,000 ÷ 5 = 400 units (of 600 demanded).",
          "Contribution = 2,000 x $20 + 1,000 x $30 + 400 x $40 = $86,000."
        ],
        answer: "Bratheno should make all the Y and X demanded and 400 Z, earning $86,000; ranking by contribution per unit would have put Z first."
      },
      traps: [
        { wrong: "Make the product with the highest contribution per unit first.", right: "Rank by contribution per unit of the scarce resource." },
        { wrong: "Rank make-or-buy items by their cost to make.", right: "Rank by the extra cost of buying per unit of scarce resource." },
        { wrong: "Contracted units are ranked like the rest.", right: "Commitments take the resource first, whatever their ranking." },
        { wrong: "A low-ranked product should always be dropped.", right: "Weigh customers, the range and other factors first." }
      ],
      check: {
        q: "Labour is scarce. A earns $12 a unit in 3 hours; B earns $10 a unit in 2 hours. Which ranks first?",
        options: ["A", "B", "They rank equally"],
        answer: 1,
        why: "A earns $4 an hour and B $5 an hour, so B ranks first."
      }
    },
    c3c: {
      cap: "Linear programming",
      tldr: "Write the objective and constraints, draw the feasible region, and find the corner the iso-contribution line touches last.",
      icon: "chart",
      points: [
        { h: "Define and objective", t: "Let **x** and **y** be units of the two products. The objective is to **maximise contribution**: C = (contribution per unit of x)x + (contribution per unit of y)y." },
        { h: "Constraints", t: "Write each scarce resource as an inequality, such as **2x + 4y ≤ 1,000** labour hours. Add demand limits (y ≤ 200), any minimums (x ≥ 100) and **non-negativity**: x, y ≥ 0." },
        { h: "Draw the region", t: "Plot each constraint as a line through its intercepts (set x = 0, then y = 0). The **feasible region** is the area that satisfies every constraint at once." },
        { h: "Iso-contribution line", t: "Draw a line of equal contribution (for example where C = 6,000) and slide it outwards, parallel. The **last corner of the region** it touches is the optimum." },
        { h: "Or test the corners", t: "An optimal solution can always be found at a **corner** (vertex) of the feasible region. Find each corner's x and y and its contribution; the highest wins." },
        { h: "Simultaneous equations", t: "A corner where two constraints cross is found by solving their equations together, for example by multiplying one so a variable cancels." },
        { h: "Assumptions", t: "LP assumes **linear** relationships, constant contribution per unit, divisible output, certain figures, one objective and fixed costs unchanged." }
      ],
      visual: {
        kind: "chart", type: "line", title: "Constraints and the iso-contribution line",
        x: "Units of x", y: "Units of y",
        series: [
          { label: "Labour: 5x + 2y = 2,200", points: [[0, 1100], [440, 0]] },
          { label: "Material: x + 2y = 1,000", points: [[0, 500], [1000, 0]] },
          { label: "Iso-contribution: 8x + 6y = 4,500", points: [[0, 750], [562.5, 0]] }
        ],
        note: "The feasible region lies under both constraint lines; the iso-contribution line touches it last where they cross, at x = 300, y = 350."
      },
      terms: [
        { t: "Objective function", d: "The quantity to be maximised or minimised, usually total contribution, written as an equation." },
        { t: "Constraint", d: "An inequality showing a limit on what can be made, such as the hours or material available." },
        { t: "Feasible region", d: "The area on the graph containing every combination of output that meets all the constraints." },
        { t: "Iso-contribution line", d: "A line joining all the output combinations that give the same total contribution." },
        { t: "Non-negativity constraint", d: "The condition that output of each product cannot be less than nil." }
      ],
      example: {
        scenario: "Osterlin Co makes x and y. Contribution is $8 per x and $6 per y. Labour: x needs 5 hours and y 2 hours; 2,200 hours. Material: x needs 1 kg and y 2 kg; 1,000 kg.",
        steps: [
          "Maximise C = 8x + 6y, subject to 5x + 2y ≤ 2,200; x + 2y ≤ 1,000; x, y ≥ 0.",
          "Intercepts: labour (0, 1,100) and (440, 0); material (0, 500) and (1,000, 0).",
          "Corners of the feasible region: (0, 0), (0, 500), (440, 0) and where the lines cross.",
          "Subtract the material equation from the labour one: 4x = 1,200, so x = 300; then 2y = 1,000 - 300, so y = 350.",
          "Contribution: (0, 500) $3,000; (440, 0) $3,520; (300, 350) $2,400 + $2,100 = $4,500."
        ],
        answer: "Osterlin should make 300 x and 350 y for a contribution of $4,500, using all its labour and material."
      },
      traps: [
        { wrong: "The optimum is where the region is widest.", right: "It is the corner the iso-contribution line touches last, or the corner with the most contribution." },
        { wrong: "The line for 2x + 4y ≤ 1,000 passes through (2, 4).", right: "Find the intercepts: (0, 250) and (500, 0)." },
        { wrong: "Leave out x, y ≥ 0.", right: "Non-negativity constraints are part of every formulation." },
        { wrong: "Fixed costs go in the objective.", right: "They do not change with the mix; maximise contribution." }
      ],
      check: {
        q: "On an LP graph, where is the optimal solution found?",
        options: ["At a corner of the feasible region", "At the centre of the feasible region", "Where a line meets the x-axis"],
        answer: 0,
        why: "Contribution is linear, so it is highest at a vertex of the feasible region: the last one the iso-contribution line touches."
      }
    },
    c3d: {
      cap: "Shadow prices",
      tldr: "A shadow price is the extra contribution one more unit of a scarce resource would earn; it is nil for a resource with slack.",
      icon: "money",
      points: [
        { h: "Definition", t: "The **shadow price** (dual price) of a scarce resource is the **increase in total contribution** from one extra unit of it, with everything else unchanged." },
        { h: "How to find it", t: "Add one unit to the binding constraint, solve the two binding equations again and compare the new contribution with the old. Or solve the dual equations directly." },
        { h: "Nil for slack", t: "A resource that is **not fully used** has a shadow price of **nil**: more of it would add nothing, as it is not holding output back." },
        { h: "Paying for more", t: "If the resource's normal cost is already in contribution, the shadow price is the **most extra** worth paying above normal cost: maximum price = normal cost + shadow price." },
        { h: "Within limits", t: "The shadow price holds only while the **same constraints stay binding**. Add enough of a resource and another constraint takes over, and the price changes." },
        { h: "For performance management", t: "Shadow prices show which resources hold the business back and what they are worth, so managers know where to **ease the bottleneck**, where waste costs most and what to charge for using them." }
      ],
      visual: {
        kind: "flow", title: "Working out a shadow price",
        steps: [
          { h: "Optimum", t: "Find the binding constraints and the contribution" },
          { h: "One more unit", t: "Add 1 to one binding constraint" },
          { h: "Solve again", t: "Simultaneous equations for the new corner" },
          { h: "Compare", t: "New contribution less old = shadow price" },
          { h: "Use it", t: "Normal cost + shadow price = most worth paying" }
        ]
      },
      terms: [
        { t: "Shadow price", d: "The increase in total contribution that one extra unit of a scarce resource would bring." },
        { t: "Dual price", d: "Another name for a shadow price." },
        { t: "Binding constraint", d: "A constraint that is fully used at the optimal solution and so limits contribution." }
      ],
      example: {
        scenario: "Osterlin Co maximises C = 8x + 6y subject to labour 5x + 2y ≤ 2,200 and material x + 2y ≤ 1,000. The optimum is x = 300, y = 350, contribution $4,500. Labour is paid $11 an hour, already deducted in contribution.",
        steps: [
          "Add one hour: 5x + 2y = 2,201 and x + 2y = 1,000.",
          "Subtract: 4x = 1,201, so x = 300.25; then 2y = 1,000 - 300.25, so y = 349.875.",
          "New contribution = 8 x 300.25 + 6 x 349.875 = $4,501.25.",
          "Shadow price of labour = $4,501.25 - $4,500 = $1.25 an hour.",
          "The most worth paying for an extra hour = $11 + $1.25 = $12.25."
        ],
        answer: "Each extra labour hour is worth $1.25 of contribution, so Osterlin should pay no more than $12.25 an hour for extra hours, while labour stays binding."
      },
      traps: [
        { wrong: "The shadow price is the most to pay in total for an hour.", right: "If the normal rate is already in contribution, add it: the shadow price is the premium." },
        { wrong: "Every resource has a shadow price above nil.", right: "A resource with slack has a shadow price of nil." },
        { wrong: "The shadow price holds for any amount extra.", right: "Only until another constraint becomes binding." },
        { wrong: "Shadow prices appear in the accounts.", right: "They are internal opportunity costs, not recorded costs." }
      ],
      check: {
        q: "A resource is not fully used at the optimal solution. What is its shadow price?",
        options: ["Nil", "Its normal cost", "The contribution per unit"],
        answer: 0,
        why: "Extra units of a resource that is already spare add no contribution, so its shadow price is nil."
      }
    },
    c3e: {
      cap: "Slack",
      tldr: "Slack is the amount of a resource left unused at the optimum; a constraint with slack is not binding and has a shadow price of nil.",
      icon: "search",
      points: [
        { h: "Definition", t: "**Slack** is the amount by which a **≤** constraint is not used up at the optimal solution: available less used. A binding constraint has nil slack." },
        { h: "How to find it", t: "Put the optimal x and y into each constraint, work out what is used, and deduct it from what is available." },
        { h: "Surplus", t: "For a **≥** constraint (a minimum), the amount by which the optimum exceeds the minimum is called **surplus**." },
        { h: "Slack and shadow prices", t: "A resource with **slack** has a shadow price of **nil**; a binding resource has slack of nil and usually a positive shadow price. Each constraint has one or the other." },
        { h: "On the graph", t: "A constraint line that does **not pass through** the optimal corner has slack; the gap shows how much is spare." },
        { h: "For performance management", t: "Slack shows **spare capacity**: idle hours, unused material, unmet demand. Managers can redeploy, hire out or cut it, and should not be blamed for idle time the plan creates." }
      ],
      visual: {
        kind: "compare", title: "Binding or not",
        cols: ["Binding constraint", "Constraint with slack"],
        rows: [
          { h: "At the optimum", cells: ["Fully used", "Some left unused"] },
          { h: "On the graph", cells: ["Passes through the optimal corner", "Lies outside the optimal corner"] },
          { h: "Shadow price", cells: ["Usually above nil", "Nil"] },
          { h: "Action", cells: ["Ease it to earn more", "Redeploy, hire out or cut"] }
        ]
      },
      terms: [
        { t: "Slack", d: "The amount of a limited resource that is left unused at the optimal solution." },
        { t: "Surplus", d: "The amount by which the optimal solution exceeds a minimum requirement." },
        { t: "Non-binding constraint", d: "A constraint that is not fully used at the optimal solution, so it does not limit contribution." }
      ],
      example: {
        scenario: "Osterlin Co's optimum is x = 300 and y = 350, using all its labour and material. A third resource, machine time, needs 1 hour per unit of each product, with 720 hours available.",
        steps: [
          "Machine hours used = 300 x 1 + 350 x 1 = 650 hours.",
          "Slack = 720 - 650 = 70 hours.",
          "Machine time is not binding, so its shadow price is nil.",
          "The 70 hours could be hired out or used for maintenance; buying more machine time would add nothing."
        ],
        answer: "Osterlin has 70 machine hours of slack: they limit nothing, so extra machine time is worth nil."
      },
      traps: [
        { wrong: "Slack is the amount by which a resource is short.", right: "Slack is what is left unused at the optimum." },
        { wrong: "A resource with slack has a high shadow price.", right: "Its shadow price is nil." },
        { wrong: "Slack on labour means staff are working badly.", right: "It may be created by the plan, since other limits bind first." },
        { wrong: "Demand constraints cannot have slack.", right: "Unmet demand at the optimum is slack on the demand constraint." }
      ],
      check: {
        q: "A constraint allows 500 hours and the optimal plan uses 420. What is the slack?",
        options: ["80 hours", "420 hours", "500 hours"],
        answer: 0,
        why: "Slack = available less used = 500 - 420 = 80 hours."
      }
    }
  },
  questions: [
    // c3a: identify the limiting factor and choose the technique
    {
      id: "c3a-01", o: "c3a", type: "mc", marks: 2, diff: 2,
      stem: "Thrandova Co makes products A and B. Using the data below, which resource or resources limit its output next month?",
      table: { caption: "Thrandova Co: next month", head: ["Item", "Product A", "Product B", "Available"], rows: [["Demand (units)", "1,500", "2,500", "-"], ["Labour hours per unit", "3", "2", "10,000 hours"], ["Material per unit", "2 kg", "4 kg", "12,000 kg"]] },
      options: ["Labour only", "Neither: demand is the limit", "Both labour and material", "Material only"],
      answer: 3,
      wrong: { 0: "Labour needed is 1,500 x 3 + 2,500 x 2 = 9,500 hours, within the 10,000 available.", 1: "Material needed is 13,000 kg, more than the 12,000 kg available.", 2: "Labour is not short, so only one resource limits output." },
      why: "Compare need with availability: material needed = 1,500 x 2 + 2,500 x 4 = 13,000 kg against 12,000 kg, a shortfall; labour needs 9,500 of 10,000 hours.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3a-02", o: "c3a", type: "mc", marks: 2, diff: 1,
      stem: "Uvenkar Co makes two products. Both labour hours and machine hours are less than it needs to meet demand. Which technique should it use to find the production plan that maximises contribution?",
      options: [
        "Rank by contribution per unit",
        "Rank by contribution per labour hour",
        "Linear programming",
        "Break-even analysis"
      ],
      answer: 2,
      wrong: { 0: "Contribution per unit ignores how much scarce resource each product uses.", 1: "Ranking on labour alone may give a plan that needs more machine hours than are available.", 3: "Break-even analysis finds the sales needed to cover fixed costs, not the best mix." },
      why: "With two scarce resources, a ranking on one may break the other. Linear programming finds the best mix that meets both constraints.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3a-03", o: "c3a", type: "mc", marks: 2, diff: 1,
      stem: "When only one resource is scarce, products should be ranked by ________. Which words correctly complete this sentence?",
      options: [
        "contribution per unit",
        "profit per unit after fixed overheads",
        "contribution per unit of the scarce resource",
        "selling price per unit of the scarce resource"
      ],
      answer: 2,
      wrong: { 0: "A product with a high unit contribution may use a lot of the scarce resource.", 1: "Fixed overheads do not change with the mix, and profit per unit depends on how they are absorbed.", 3: "Price ignores variable costs; contribution is what is earned." },
      why: "The scarce resource is what limits output, so the best use of it is the product that earns most contribution for each unit of it.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3a-04", o: "c3a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Where no resource is scarce, sales demand is the limiting factor. (2) Fixed costs should be included when ranking products by their use of a scarce resource. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: fixed costs do not change with the product mix, so ranking uses contribution.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: if every resource is enough, only demand limits output." },
      why: "If resources are sufficient, the business makes everything demanded. Fixed costs stay the same whatever the mix, so they play no part in the ranking.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3a-05", o: "c3a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following best describes a limiting factor?",
      options: [
        "The resource that is the largest cost of a product",
        "Anything that stops output rising to meet demand",
        "The product that earns the lowest contribution",
        "Any fixed cost that cannot be avoided in the short term"
      ],
      answer: 1,
      wrong: { 0: "A large cost need not be in short supply.", 2: "A product is not a resource; it may be ranked last because of a limit.", 3: "Fixed costs do not limit output." },
      why: "A limiting factor caps activity: a scarce resource such as labour, material or machine time, or demand itself.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3a-06", o: "c3a", type: "num", marks: 2, diff: 2,
      stem: "Varnetto Co makes products X and Y on the same machines. Demand is 1,500 units of X and 2,000 units of Y. X needs 2 machine hours a unit and Y needs 3. Only 7,500 machine hours are available. By how many machine hours does capacity fall short of what full demand needs? Give your answer to the nearest hour.",
      answer: { value: 1500, dp: 0, unit: "hours" },
      steps: [
        "Hours needed for X = 1,500 x 2 = 3,000.",
        "Hours needed for Y = 2,000 x 3 = 6,000.",
        "Total needed = 9,000 hours; available 7,500.",
        "Shortfall = 9,000 - 7,500 = 1,500 hours."
      ],
      why: "A resource is scarce when what full demand needs exceeds what is available; here machine time is short by 1,500 hours.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3a-07", o: "c3a", type: "match", marks: 2, diff: 2,
      stem: "Match each situation to the technique that finds the best production plan.",
      rows: [
        "One scarce resource; all items must be made in-house",
        "Two scarce resources; two products",
        "One scarce resource; components can also be bought from a supplier",
        "Labour and material both short; demand for one product also limited"
      ],
      cols: ["Contribution per unit of scarce resource", "Extra cost of buying per unit of scarce resource", "Linear programming"],
      answer: [0, 2, 1, 2],
      why: "One scarce resource: rank by contribution per unit of it, or by the saving from making per unit of it if buying in is possible. Two or more scarce resources need linear programming; a demand limit is one more constraint.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3a-08", o: "c3a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a limiting factor?",
      options: [
        "Skilled workers who cannot be recruited in time",
        "A material whose supplier can deliver only part of the order",
        "Factory rent that rises next year",
        "Machine capacity that is fully booked"
      ],
      answer: 2,
      wrong: { 0: "A shortage of skilled staff caps output.", 1: "A partial delivery means material is short.", 3: "Fully booked machines cap output." },
      why: "A higher rent raises fixed costs but does not stop any extra unit being made or sold, so it is not a limiting factor.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3a-09", o: "c3a", type: "mc", marks: 2, diff: 2,
      stem: "Leila, production manager at Welbrisa Co, says that with labour hours short, the business should concentrate on its product with the highest contribution per unit. Which response is correct?",
      options: [
        "She is right, because unit contribution measures profitability",
        "She should rank by contribution per labour hour instead",
        "She should rank by profit per unit after fixed overheads",
        "She should make equal numbers of each product"
      ],
      answer: 1,
      wrong: { 0: "A high unit contribution may need many scarce hours, earning less per hour.", 2: "Fixed overheads do not change with the mix.", 3: "Equal numbers ignore which product earns most from the scarce hours." },
      why: "With labour short, the aim is the most contribution from the hours available, so products are ranked by contribution per labour hour.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3a-10", o: "c3a", type: "mc", marks: 2, diff: 2,
      stem: "Why are fixed costs ignored when deciding the product mix with a limiting factor?",
      options: [
        "Because they are never paid in cash",
        "Because they are always small compared with variable costs",
        "Because they are included in the selling price",
        "Because they do not change whichever mix is chosen"
      ],
      answer: 3,
      wrong: { 0: "Most fixed costs are paid in cash; the point is that they do not change.", 1: "Fixed costs can be very large; size is not the reason.", 2: "Prices may cover fixed costs, but that does not make them relevant to the mix." },
      why: "In the short term, fixed costs are the same whatever is made, so the best plan is simply the one with the most contribution.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3a-11", o: "c3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are assumptions of limiting factor analysis?",
      options: [
        "Contribution per unit of each product is constant",
        "Fixed costs change with the product mix",
        "Products can be made in any quantity up to demand",
        "Demand for each product is unlimited",
        "The scarce resource can be bought in at any price"
      ],
      answer: [0, 2],
      wrong: { 1: "The analysis assumes fixed costs are the same whatever the mix.", 3: "Demand limits are part of the analysis: each product is made only up to its demand.", 4: "If the resource could be bought freely it would not be scarce." },
      why: "Ranking assumes constant contribution per unit and that output is divisible up to demand; fixed costs are assumed unchanged.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3a-12", o: "c3a", type: "match", marks: 2, diff: 2,
      stem: "Wolvenna Co has the data below for next month. Are the following statements true or false?",
      table: { caption: "Wolvenna Co: next month", head: ["Item", "Product P", "Product Q", "Available"], rows: [["Demand (units)", "1,000", "800", "-"], ["Labour hours per unit", "4", "5", "8,500 hours"], ["Machine hours per unit", "1", "2", "2,400 hours"]] },
      rows: [
        "Labour hours are a limiting factor.",
        "Machine hours are a limiting factor.",
        "Linear programming is needed to find the best plan.",
        "Full demand needs 2,600 machine hours."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 1, 0],
      why: "Labour needed = 4,000 + 4,000 = 8,000 hours, within 8,500. Machine hours needed = 1,000 + 1,600 = 2,600, more than 2,400. Only one resource is short, so ranking by contribution per machine hour is enough.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3a-13", o: "c3a", type: "mc", marks: 2, diff: 3,
      stem: "Xantillo Co's ranking by contribution per scarce labour hour puts its basic kettle last, so the plan makes none. Retailers buy the kettle together with Xantillo's toasters, which rank first. What should Xantillo consider before dropping the kettle?",
      options: [
        "Whether retailers would stop buying the toasters without the kettle",
        "Whether the kettle's share of fixed overheads would be saved by dropping it",
        "Whether the kettle has the lowest selling price",
        "Whether the kettle uses the most material"
      ],
      answer: 0,
      wrong: { 1: "Fixed overheads are not changed by the mix in the short term.", 2: "Price alone does not decide the ranking or the effect on other sales.", 3: "Material is not the scarce resource here." },
      why: "Limiting factor ranking treats products as independent. If the kettle supports toaster sales, dropping it could lose contribution the ranking does not show.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3a-14", o: "c3a", type: "mc", marks: 2, diff: 2,
      stem: "Yarnessa Co finds it has more than enough labour, material and machine time to meet demand for all its products next year. What is the best production plan?",
      options: [
        "Make only the product with the highest contribution per labour hour",
        "Make equal quantities of every product",
        "Use linear programming to choose the mix",
        "Make every product up to its full demand"
      ],
      answer: 3,
      wrong: { 0: "Ranking is needed only when a resource is scarce.", 1: "There is no reason to limit any product below its demand.", 2: "Linear programming is needed only when two or more resources are scarce." },
      why: "With no scarce resource, demand is the only limit, so every product with a positive contribution should be made up to its demand.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3a-15", o: "c3a", type: "num", marks: 2, diff: 2,
      stem: "Zephyrine Co makes one product, with demand of 2,800 units next month. Each unit needs 3 labour hours (9,000 available), 8 kg of material (20,000 kg available) and 2 machine hours (6,000 available). What is the most it can make? Give your answer in units.",
      answer: { value: 2500, dp: 0, unit: "units" },
      steps: [
        "Labour allows 9,000 ÷ 3 = 3,000 units.",
        "Material allows 20,000 ÷ 8 = 2,500 units.",
        "Machines allow 6,000 ÷ 2 = 3,000 units.",
        "Demand is 2,800. The lowest is 2,500, set by material."
      ],
      why: "Output is capped by whatever allows the fewest units; here material, at 2,500 units, is below demand and the other resources.",
      rev: ["solve", "fact"]
    },
    // c3b: one limiting factor, and make or buy
    {
      id: "c3b-01", o: "c3b", type: "num", marks: 2, diff: 2,
      stem: "Abravent Co makes three products. Labour is limited to 10,000 hours next month. Using the data below, what is the most contribution it can earn? Give your answer to the nearest $.",
      table: { caption: "Abravent Co: per unit", head: ["Product", "Contribution ($)", "Labour hours", "Demand (units)"], rows: [["R", "24", "4", "1,000"], ["S", "30", "6", "800"], ["T", "18", "2", "1,500"]] },
      answer: { value: 66000, dp: 0, unit: "$" },
      steps: [
        "Contribution per hour: R $6, S $5, T $9. Rank T, R, S.",
        "T: 1,500 x 2 = 3,000 hours; 7,000 left.",
        "R: 1,000 x 4 = 4,000 hours; 3,000 left.",
        "S: 3,000 ÷ 6 = 500 units.",
        "Contribution = 1,500 x $18 + 1,000 x $24 + 500 x $30 = $66,000."
      ],
      why: "With one scarce resource, rank by contribution per labour hour and make each product up to demand in that order until the hours run out.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3b-02", o: "c3b", type: "mc", marks: 2, diff: 1,
      stem: "Bramtesk Co's material is in short supply. P earns a contribution of $40 a unit using 5 kg; Q earns $30 using 3 kg; R earns $50 using 10 kg. In what order should it make them?",
      options: ["R, P, Q", "R, Q, P", "P, Q, R", "Q, P, R"],
      answer: 3,
      wrong: { 0: "This ranks by contribution per unit, ignoring the material each uses.", 1: "R earns only $5 a kg, the least.", 2: "P earns $8 a kg, less than Q's $10 a kg." },
      why: "Contribution per kg: P $8, Q $10, R $5. With material scarce, rank Q, P, R.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3b-03", o: "c3b", type: "mc", marks: 2, diff: 2,
      stem: "Carvolux Co has 4,000 machine hours next month. Using the data below, how many units of M should it make?",
      table: { caption: "Carvolux Co: per unit", head: ["Product", "Contribution ($)", "Machine hours", "Demand (units)"], rows: [["K", "36", "3", "500"], ["L", "20", "1", "1,000"], ["M", "45", "5", "400"]] },
      options: ["400", "800", "300", "500"],
      answer: 2,
      wrong: { 0: "This ranks M first by contribution per unit and meets its full demand.", 1: "This gives all 4,000 hours to M, ignoring its demand and the other products.", 3: "This divides the 1,500 hours left by K's 3 hours a unit instead of M's 5." },
      why: "Per hour: K $12, L $20, M $9; rank L, K, M. L uses 1,000 hours and K 1,500, leaving 1,500 hours: 1,500 ÷ 5 = 300 units of M.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3b-04", o: "c3b", type: "num", marks: 2, diff: 3,
      stem: "Dalvitra Co needs 2,000 units of each of three components, which it can make or buy. Machine time is limited to 6,000 hours. Using the data below, what is the lowest total cost of obtaining all the components? Give your answer to the nearest $.",
      table: { caption: "Dalvitra Co: per component", head: ["Component", "Variable cost to make ($)", "Buy-in price ($)", "Machine hours to make"], rows: [["J", "10", "16", "2"], ["K", "14", "18", "1"], ["L", "8", "14", "3"]] },
      answer: { value: 76000, dp: 0, unit: "$" },
      steps: [
        "Extra cost of buying: J $6, K $4, L $6 a unit.",
        "Per machine hour: J $3, K $4, L $2. Make K first, then J, then L.",
        "K: 2,000 x 1 = 2,000 hours; 4,000 left. J: 2,000 x 2 = 4,000 hours; none left.",
        "Buy all 2,000 L.",
        "Cost = 2,000 x $14 + 2,000 x $10 + 2,000 x $14 = $76,000."
      ],
      why: "Make the items that save most per scarce hour by being made in-house. L saves only $2 an hour, so it is the one to buy.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3b-05", o: "c3b", type: "mc", marks: 2, diff: 2,
      stem: "A business with limited machine time can make or buy each of its components. How should it decide which components to make?",
      options: [
        "Make those with the lowest variable cost to make",
        "Make those with the highest buy-in price",
        "Make those with the highest extra cost of buying per machine hour",
        "Make those with the largest extra cost of buying per unit of component"
      ],
      answer: 2,
      wrong: { 0: "A cheap item may save little by being made, or use many hours.", 1: "The buy-in price alone ignores what making costs and the hours used.", 3: "The saving per unit ignores how many scarce hours each item uses." },
      why: "Each scarce hour should save as much as possible. Rank by the extra cost of buying divided by the machine hours needed to make one.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3b-06", o: "c3b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Units promised to a customer under contract should be made before ranking the remaining output. (2) The last product in the ranking may be only partly made. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: the resource usually runs out part-way through a product.", 1: "Statement 1 is also correct: commitments take the resource first.", 3: "Both statements are correct." },
      why: "Contracted units must be supplied, so they take the scarce resource first. The rest is allocated in rank order, and the resource often runs out part-way through a product.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3b-07", o: "c3b", type: "mc", marks: 2, diff: 1,
      stem: "When some components can be bought in and a resource is scarce, items are ranked by the extra cost of buying per ________. Which words correctly complete this sentence?",
      options: [
        "unit of the component",
        "$1 of the component's buy-in price",
        "unit of fixed overhead",
        "unit of the scarce resource"
      ],
      answer: 3,
      wrong: { 0: "Per unit ignores how much of the scarce resource each item uses.", 1: "This compares the saving with the price, not with the resource.", 2: "Fixed overhead is not the limit." },
      why: "Making uses scarce resource and saves the extra cost of buying; the best use of the resource saves most per unit of it.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3b-08", o: "c3b", type: "num", marks: 2, diff: 2,
      stem: "Elsparo Co makes products A and B, with labour limited to 13,000 hours. A earns a contribution of $18 a unit in 3 hours, with demand of 2,000 units. B earns $28 a unit in 7 hours, with demand of 1,500 units. Fixed costs are $30,000. What is the most profit it can make? Give your answer to the nearest $.",
      answer: { value: 34000, dp: 0, unit: "$" },
      steps: [
        "Contribution per hour: A $6, B $4. Make A first.",
        "A: 2,000 x 3 = 6,000 hours; 7,000 left.",
        "B: 7,000 ÷ 7 = 1,000 units.",
        "Contribution = 2,000 x $18 + 1,000 x $28 = $64,000.",
        "Profit = $64,000 - $30,000 = $34,000."
      ],
      why: "Rank by contribution per hour, allocate the hours, then deduct fixed costs, which do not affect the plan.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3b-09", o: "c3b", type: "num", marks: 2, diff: 3,
      stem: "Tomasz plans production at Fairvanta Co, where 3,000 labour hours are available. X earns $24 a unit in 3 hours, with demand of 1,000 units; Y earns $48 a unit in 4 hours, with demand of 150 units. A contract requires 200 units of X to be supplied whatever the plan. How many units of X should be made in total? Give your answer to the nearest unit.",
      answer: { value: 800, dp: 0, unit: "units" },
      steps: [
        "Contract first: 200 X x 3 = 600 hours; 2,400 left.",
        "Per hour: X $8, Y $12. Y ranks first: 150 x 4 = 600 hours; 1,800 left.",
        "Further X: 1,800 ÷ 3 = 600 units.",
        "Total X = 200 + 600 = 800 units."
      ],
      why: "Committed units take the scarce hours first; the rest go to products in order of contribution per hour.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3b-10", o: "c3b", type: "mc", marks: 2, diff: 2,
      stem: "Glemorvia Co's labour is scarce. Product W sells for $30 and has variable costs of $32 a unit. Where should W come in the production plan?",
      options: [
        "First, as it uses few labour hours",
        "Last, after all the other products are at full demand",
        "Nowhere: it should not be made at all on financial grounds",
        "In the middle, as its price is average"
      ],
      answer: 2,
      wrong: { 0: "Using few hours does not help: each unit loses $2 of contribution.", 1: "Even with spare hours, each unit of W reduces profit.", 3: "The ranking depends on contribution, which is negative." },
      why: "W's contribution is -$2 a unit, so every unit made cuts profit, whatever resources are spare. Only qualitative reasons could justify making it.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3b-11", o: "c3b", type: "match", marks: 2, diff: 2,
      stem: "Hexalune Co's material is scarce. Using the data below, where does each product rank in the production plan?",
      table: { caption: "Hexalune Co: per unit", head: ["Product", "Contribution ($)", "Material (kg)"], rows: [["P", "30", "6"], ["Q", "24", "2"], ["R", "45", "5"]] },
      rows: ["P", "Q", "R"],
      cols: ["1st", "2nd", "3rd"],
      answer: [2, 0, 1],
      why: "Contribution per kg: P $5, Q $12, R $9. So Q first, R second, P third, although P and R earn more per unit than Q.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3b-12", o: "c3b", type: "mr", marks: 2, diff: 2,
      stem: "Islantro Co's ranking says it should make only half the demand for its lowest-ranked product, a spare part for its own machines sold to existing customers. Which TWO of the following are good reasons to look again before cutting supply?",
      options: [
        "Customers who cannot get spare parts may buy their next machine elsewhere",
        "The spare part carries a large share of fixed overheads",
        "The spare part's selling price is lower than the others'",
        "The ranking assumes the scarce resource cannot be increased, perhaps by overtime",
        "The spare part's contribution per unit is the smallest"
      ],
      answer: [0, 3],
      wrong: { 1: "Fixed overheads do not change with the mix.", 2: "Price alone is not a reason; contribution per scarce unit has been considered.", 4: "Contribution per unit is not the basis of the ranking." },
      why: "The ranking ignores links between products, such as spares supporting machine sales, and takes the resource limit as fixed when it might be eased.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3b-13", o: "c3b", type: "mc", marks: 2, diff: 2,
      stem: "Jedrosa Co makes three products and labour is its only limiting factor. Which of the following would NOT change its optimal production plan?",
      options: [
        "A rise in the company's fixed costs",
        "A rise in the selling price of one product",
        "A fall in the labour hours available",
        "A rise in demand for the top-ranked product"
      ],
      answer: 0,
      wrong: { 1: "A price change alters that product's contribution per hour and possibly the ranking.", 2: "Fewer hours mean less of the lowest products can be made.", 3: "More demand for the top product takes more hours from the others." },
      why: "Fixed costs are the same whatever the mix, so they lower profit but leave the ranking and the plan unchanged.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3b-14", o: "c3b", type: "num", marks: 2, diff: 2,
      stem: "Kilvoren Co has 9,000 labour hours. U earns a contribution of $20 a unit in 2 hours, with demand of 3,000 units; V earns $21 a unit in 3 hours, with demand of 2,000 units. How much contribution is lost because labour is limited, compared with meeting full demand? Give your answer to the nearest $.",
      answer: { value: 21000, dp: 0, unit: "$" },
      steps: [
        "Per hour: U $10, V $7. Make U first: 3,000 x 2 = 6,000 hours; 3,000 left.",
        "V: 3,000 ÷ 3 = 1,000 units of the 2,000 demanded.",
        "Unmet demand = 1,000 units of V.",
        "Contribution lost = 1,000 x $21 = $21,000."
      ],
      why: "The plan meets U in full and half of V. The shortfall falls on the lowest-ranked product, V, whose lost units each carry $21.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3b-15", o: "c3b", type: "mc", marks: 2, diff: 2,
      stem: "Lambrexa Co can make a component for $22 of variable cost using 2 scarce machine hours, or buy it for $30. Its other use for machine hours earns a contribution of $5 an hour. Should it make or buy the component?",
      options: [
        "Make: making saves $8 a unit",
        "Buy: making saves $4 an hour, less than the $5 an hour the hours earn elsewhere",
        "Make: making costs less than the buy-in price",
        "Buy: the buy-in price is higher than the variable cost"
      ],
      answer: 1,
      wrong: { 0: "The $8 saving uses 2 hours that would earn $10 elsewhere.", 2: "This ignores the opportunity cost of the scarce hours.", 3: "A higher buy-in price is a reason to make, not to buy; the reason to buy is the hours." },
      why: "Making saves $8 for 2 hours, $4 an hour, while the hours earn $5 an hour elsewhere. Including the opportunity cost, making costs $22 + $10 = $32, more than $30.",
      rev: ["solve", "fact"]
    },
    // c3c: linear programming
    {
      id: "c3c-01", o: "c3c", type: "mc", marks: 2, diff: 1,
      stem: "Morvesta Co makes x units of product X, earning a contribution of $20 each, and y units of product Y, earning $30 each. What is the objective function for a linear programming model of its production plan?",
      options: [
        "Maximise C = 30x + 20y",
        "Maximise C = 20x + 30y",
        "Minimise C = 20x + 30y",
        "Maximise C = 50(x + y)"
      ],
      answer: 1,
      wrong: { 0: "This attaches each product's contribution to the wrong variable.", 2: "The aim is to make contribution as large as possible, not as small.", 3: "This assumes both products earn $50 each." },
      why: "The objective is to maximise total contribution: $20 for each unit of X plus $30 for each unit of Y.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3c-02", o: "c3c", type: "mc", marks: 2, diff: 1,
      stem: "Each unit of X needs 2 labour hours and each unit of Y needs 4. 1,000 labour hours are available. Which constraint represents labour?",
      options: ["2x + 4y ≥ 1,000", "4x + 2y ≤ 1,000", "x + y ≤ 1,000", "2x + 4y ≤ 1,000"],
      answer: 3,
      wrong: { 0: "Hours used cannot exceed hours available, so the sign is ≤.", 1: "This attaches the hours to the wrong products.", 2: "This counts units, not hours used." },
      why: "Hours used, 2 per X and 4 per Y, must not exceed the 1,000 hours available.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3c-03", o: "c3c", type: "num", marks: 2, diff: 3,
      stem: "Nethravo Co makes X and Y. It wishes to maximise C = 20x + 30y, subject to the constraints below and x, y ≥ 0. What is the maximum contribution? Give your answer to the nearest $.",
      table: { caption: "Nethravo Co: constraints", head: ["Resource", "Constraint"], rows: [["Labour hours", "2x + 4y ≤ 1,000"], ["Material (kg)", "3x + 2y ≤ 900"]] },
      answer: { value: 8500, dp: 0, unit: "$" },
      steps: [
        "Corners: (0, 250) from labour; (300, 0) from material; and where they cross.",
        "Double the material equation: 6x + 4y = 1,800. Subtract the labour equation: 4x = 800, so x = 200; then 4y = 1,000 - 400, so y = 150.",
        "Contribution: (0, 250) = $7,500; (300, 0) = $6,000; (200, 150) = $4,000 + $4,500 = $8,500.",
        "Maximum contribution = $8,500."
      ],
      why: "The optimum is at a corner of the feasible region. Test each corner, using simultaneous equations for the one where both constraints bind.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3c-04", o: "c3c", type: "mc", marks: 2, diff: 2,
      stem: "On a linear programming graph, how is the optimal point found using the iso-contribution line?",
      options: [
        "Move the line towards the origin until it first meets the feasible region at a corner",
        "Move the line outwards, parallel, to the last corner of the feasible region it touches",
        "Draw the line through the centre of the feasible region",
        "Find where the line crosses the steepest constraint"
      ],
      answer: 1,
      wrong: { 0: "Moving towards the origin lowers contribution.", 2: "The centre of the region is never better than a corner.", 3: "Crossing a constraint can put the line outside the feasible region." },
      why: "Every point on the line gives the same contribution; moving it outwards raises contribution, so the last feasible corner it touches is the best.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3c-05", o: "c3c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are assumptions of linear programming?",
      options: [
        "Contribution per unit is the same at every level of output",
        "Output can only be made in whole batches of 100",
        "Fixed costs change with the product mix",
        "The amount of each resource used per unit is constant",
        "Several objectives can be maximised at once"
      ],
      answer: [0, 3],
      wrong: { 1: "LP assumes output is divisible, so fractions are allowed.", 2: "LP assumes fixed costs are unchanged by the mix.", 4: "LP pursues a single objective, usually contribution." },
      why: "Linear programming needs straight-line relationships: constant contribution per unit and constant resource use per unit.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3c-06", o: "c3c", type: "mc", marks: 2, diff: 1,
      stem: "On a linear programming graph, the area containing every combination of output that meets all the constraints is the ________ region. Which word correctly completes this sentence?",
      options: ["optimal", "feasible", "binding", "marginal"],
      answer: 1,
      wrong: { 0: "The optimum is a point in the region, not the region itself.", 2: "Binding describes a constraint that is fully used at the optimum.", 3: "Marginal is not a term for the region." },
      why: "The feasible region is the set of output combinations that satisfy every constraint, including non-negativity.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3c-07", o: "c3c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about solving a linear programming problem by graph true or false?",
      rows: [
        "An optimal solution can always be found at a corner of the feasible region.",
        "A constraint line is drawn by finding where it meets each axis.",
        "The slope of the iso-contribution line depends on the resources available.",
        "Non-negativity constraints keep the solution on or above both axes."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "Contribution is linear, so it peaks at a vertex; constraint lines are drawn through their intercepts. The iso-contribution line's slope depends on the products' contributions, not on resources.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3c-08", o: "c3c", type: "num", marks: 2, diff: 3,
      stem: "Orvantis Co wishes to maximise C = 12x + 16y, subject to material 4x + 2y ≤ 2,000 kg, labour x + 3y ≤ 1,500 hours, and x, y ≥ 0. How many units of x are in the optimal plan? Give your answer to the nearest unit.",
      answer: { value: 300, dp: 0, unit: "units" },
      steps: [
        "Corners: (0, 500) from labour; (500, 0) from material; and where they cross.",
        "From labour, x = 1,500 - 3y. Substitute: 4(1,500 - 3y) + 2y = 2,000, so 10y = 4,000, y = 400 and x = 300.",
        "Contribution: (0, 500) = $8,000; (500, 0) = $6,000; (300, 400) = $3,600 + $6,400 = $10,000.",
        "The optimum is x = 300, y = 400."
      ],
      why: "Solve the two binding constraints together for the crossing point, then confirm it gives more contribution than the other corners.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3c-09", o: "c3c", type: "mc", marks: 2, diff: 1,
      stem: "Why are the constraints x ≥ 0 and y ≥ 0 included in a linear programming model?",
      options: [
        "To show that each product must make a profit",
        "To make the iso-contribution line pass through the origin",
        "To show that fixed costs must be covered",
        "To stop the model planning negative output"
      ],
      answer: 3,
      wrong: { 0: "They say nothing about profit.", 1: "The iso-contribution line is drawn wherever it is useful.", 2: "Fixed costs are not part of the constraints." },
      why: "Non-negativity constraints rule out negative quantities, which would be meaningless, so the feasible region stays on or above both axes.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3c-10", o: "c3c", type: "mc", marks: 2, diff: 2,
      stem: "Ravi, planner at Pemblora Co, learns that no more than 200 units of product Y can be sold next month. How should this be shown in the linear programming model?",
      options: ["y ≥ 200", "y ≤ 200", "x + y ≤ 200", "y = 200"],
      answer: 1,
      wrong: { 0: "This would force at least 200 units, the opposite of a sales limit.", 2: "The limit applies to Y alone, not to both products.", 3: "This forces exactly 200 units, though fewer may be best." },
      why: "A maximum demand is an upper limit on y, so it is a ≤ constraint: a horizontal line at y = 200 on the graph.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3c-11", o: "c3c", type: "mc", marks: 2, diff: 3,
      stem: "In a linear programming problem, the iso-contribution line turns out to be parallel to the binding constraint that forms one edge of the feasible region. What does this mean?",
      options: [
        "There is no feasible solution",
        "The constraint that forms that edge must have slack at the optimum",
        "The optimal point is at the origin",
        "Every point along that edge gives the same, maximum contribution"
      ],
      answer: 3,
      wrong: { 0: "A feasible region still exists.", 1: "The edge's constraint is binding along its length.", 2: "The origin gives nil contribution." },
      why: "If the line is parallel to an edge, it touches the whole edge last, so every point on it, both end corners included, is optimal.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3c-12", o: "c3c", type: "mc", marks: 2, diff: 2,
      stem: "Quillanto Co wishes to maximise C = 15x + 25y. The corners of its feasible region are shown below. Which corner is optimal?",
      table: { caption: "Quillanto Co: corners of the feasible region", head: ["Corner", "x", "y"], rows: [["A", "0", "300"], ["B", "150", "250"], ["C", "300", "100"], ["D", "350", "0"]] },
      options: ["A", "D", "C", "B"],
      answer: 3,
      wrong: { 0: "A makes the most of y, the product with the higher unit contribution, but gives $7,500.", 1: "D makes the most x but gives only $5,250.", 2: "C gives $4,500 + $2,500 = $7,000." },
      why: "Contribution: A $7,500; B $2,250 + $6,250 = $8,500; C $7,000; D $5,250. B gives the most.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3c-13", o: "c3c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) The graphical method of linear programming can be used only when there are two products (two variables). (2) Fixed costs must be included in the objective function, because the aim is the highest profit. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: fixed costs do not change with the mix, so the objective is contribution.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: a graph has two axes, one per product." },
      why: "A graph has one axis per product, so it handles two. Fixed costs are the same whatever the mix, so they are left out of the objective: the plan with most contribution also gives most profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3c-14", o: "c3c", type: "mc", marks: 2, diff: 3,
      stem: "Rostavex Co wishes to maximise C = 5x + 8y. The chart shows its two constraints: labour, x + 2y ≤ 800, and machine time, 3x + 2y ≤ 1,200, with x, y ≥ 0. What is the optimal plan?",
      chart: { kind: "line", title: "Rostavex Co: constraints", x: "Units of x", y: "Units of y", series: [{ label: "Labour: x + 2y = 800", points: [[0, 400], [800, 0]] }, { label: "Machine: 3x + 2y = 1,200", points: [[0, 600], [400, 0]] }] },
      options: ["x = 0, y = 400", "x = 400, y = 0", "x = 200, y = 300", "x = 0, y = 600"],
      answer: 2,
      wrong: { 0: "This corner gives $3,200, less than where the lines cross.", 1: "This corner gives $2,000.", 3: "This point breaks the labour constraint: 2 x 600 = 1,200 hours." },
      why: "Subtracting the labour equation from the machine one gives 2x = 400, so x = 200 and y = 300, contribution $1,000 + $2,400 = $3,400, more than the other corners.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3c-15", o: "c3c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a step in solving a linear programming problem by graph?",
      options: [
        "Ranking the products by contribution per unit of one resource",
        "Plotting each constraint and shading the feasible region",
        "Defining the variables and the objective function",
        "Finding the corner where the iso-contribution line last touches the region"
      ],
      answer: 0,
      wrong: { 1: "Plotting constraints gives the feasible region.", 2: "Defining x, y and the objective is the first step.", 3: "This identifies the optimal point." },
      why: "Ranking by one resource is the technique for a single limiting factor. LP replaces it when several resources are scarce.",
      rev: ["solve", "fact"]
    },
    // c3d: shadow prices
    {
      id: "c3d-01", o: "c3d", type: "mc", marks: 2, diff: 1,
      stem: "What is the shadow price of a scarce resource?",
      options: [
        "The extra contribution one more unit of it would earn",
        "Its normal purchase price",
        "The fixed cost of holding it",
        "Its price on the open market, set by outside suppliers"
      ],
      answer: 0,
      wrong: { 1: "The normal price is a cost already in contribution, not the shadow price.", 2: "Holding costs are not the shadow price.", 3: "The market price is what it costs, not what it is worth to the business." },
      why: "The shadow price measures how much total contribution would rise if one more unit of the scarce resource were available.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3d-02", o: "c3d", type: "num", marks: 2, diff: 3,
      stem: "Stanvarix Co maximises C = 18x + 22y, subject to labour 2x + 3y ≤ 2,400 hours, material 4x + 2y ≤ 3,200 kg, and x, y ≥ 0. Both constraints bind at the optimum. What is the shadow price of one labour hour? Give your answer to two decimal places.",
      answer: { value: 6.5, dp: 2, unit: "$" },
      steps: [
        "Optimum: double the labour equation (4x + 6y = 4,800) and subtract the material one: 4y = 1,600, so y = 400 and x = 600; C = $10,800 + $8,800 = $19,600.",
        "Add one hour: 2x + 3y = 2,401 and 4x + 2y = 3,200.",
        "Double the first: 4x + 6y = 4,802. Subtract the second: 4y = 1,602, so y = 400.5; x = (2,401 - 1,201.5) ÷ 2 = 599.75.",
        "New C = 18 x 599.75 + 22 x 400.5 = $10,795.50 + $8,811 = $19,606.50.",
        "Shadow price = $19,606.50 - $19,600 = $6.50."
      ],
      why: "Re-solve the binding constraints with one more hour and compare contributions; the rise is the shadow price.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3d-03", o: "c3d", type: "mc", marks: 2, diff: 1,
      stem: "At Tallorin Co's optimal production plan, 300 of its 2,000 machine hours are unused. What is the shadow price of a machine hour?",
      options: ["Nil", "The machine's running cost per hour", "Contribution per machine hour of the best product", "Fixed overhead per machine hour"],
      answer: 0,
      wrong: { 1: "Running cost is a cost, not the value of an extra hour.", 2: "Extra hours cannot raise output, since 300 are already spare.", 3: "Fixed overhead does not change with the hours available." },
      why: "Machine time is not binding, so one more hour adds nothing to contribution: its shadow price is nil.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3d-04", o: "c3d", type: "num", marks: 2, diff: 3,
      stem: "Undralis Co has 5,000 labour hours, its only scarce resource. Using the data below, what is the shadow price of one labour hour? Give your answer to two decimal places.",
      table: { caption: "Undralis Co: per unit", head: ["Product", "Contribution ($)", "Labour hours", "Demand (units)"], rows: [["E", "27", "3", "1,000"], ["F", "14", "2", "2,000"], ["G", "12", "3", "1,000"]] },
      answer: { value: 7, dp: 2, unit: "$" },
      steps: [
        "Per hour: E $9, F $7, G $4. Rank E, F, G.",
        "E: 1,000 x 3 = 3,000 hours; 2,000 left.",
        "F: 2,000 ÷ 2 = 1,000 units, using all the hours; G is not made.",
        "One more hour would make half a unit more of F: $7.",
        "Shadow price = $7.00."
      ],
      why: "With one limiting factor, an extra hour goes to the marginal product, the one only partly made, so the shadow price is its contribution per hour.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3d-05", o: "c3d", type: "mc", marks: 2, diff: 2,
      stem: "Venikor Co's shadow price for labour is $5.50 an hour. Labour is normally paid $14 an hour, and contribution is worked out after this cost. What is the most Venikor should pay for an extra hour of labour?",
      options: ["$5.50", "$14.00", "$19.50", "$8.50"],
      answer: 2,
      wrong: { 0: "This is the premium above the normal rate, not the total hourly rate.", 1: "This is the normal rate, ignoring the extra contribution an hour earns.", 3: "This is the difference between the rate and the shadow price." },
      why: "Contribution already allows for the $14 rate, so an extra hour is worth $14 + $5.50 = $19.50 in total.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3d-06", o: "c3d", type: "mc", marks: 2, diff: 2,
      stem: "A shadow price of $4 a kg has been worked out for material at Wexantra Co. Why might it not apply if the company obtained a further 10,000 kg?",
      options: [
        "Because shadow prices change every month",
        "Because shadow prices apply only to labour",
        "Because the normal purchase price of the material would rise with the extra order",
        "Because another constraint may become binding before 10,000 kg are used"
      ],
      answer: 3,
      wrong: { 0: "Shadow prices change when the constraints change, not with the calendar.", 1: "Any scarce resource can have a shadow price.", 2: "The normal price is a separate matter from the extra contribution earned." },
      why: "The shadow price holds only while the same constraints bind. Add enough material and another resource, or demand, becomes the limit.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3d-07", o: "c3d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) A binding constraint usually has a shadow price above nil. (2) A shadow price is recorded in the financial accounts as a cost of production. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: a shadow price is an internal opportunity cost, never recorded.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: a binding resource holds contribution back." },
      why: "A fully used resource limits contribution, so more of it has value. Shadow prices are decision values, not transactions.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3d-08", o: "c3d", type: "mc", marks: 2, diff: 1,
      stem: "A shadow price is also known as a ________ price. Which word correctly completes this sentence?",
      options: ["standard", "transfer", "market", "dual"],
      answer: 3,
      wrong: { 0: "A standard price is a planned cost per unit of input.", 1: "A transfer price is charged between divisions.", 2: "A market price is set outside the business." },
      why: "In linear programming, shadow prices come from the dual of the problem, so they are also called dual prices.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3d-09", o: "c3d", type: "mc", marks: 2, diff: 2,
      stem: "Harriet manages production at Yeveron Co. Labour is binding with a shadow price of $6.25 an hour; the normal rate, already in contribution, is $12. Staff offer to work 100 extra hours at time and a half. What should she conclude?",
      options: [
        "Accept: each hour adds $0.25 of contribution after its cost",
        "Reject: time and a half is more than the normal rate",
        "Accept: each hour adds $6.25 of contribution after its cost",
        "Reject: each hour loses $5.75"
      ],
      answer: 0,
      wrong: { 1: "Paying above the normal rate is worth it up to $18.25.", 2: "The $6.25 is before paying the $6 premium.", 3: "This compares the shadow price with the full rate of $12." },
      why: "Overtime costs $18 an hour; an hour is worth $12 + $6.25 = $18.25. Each hour gains $0.25, provided labour stays binding for all 100 hours.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3d-10", o: "c3d", type: "num", marks: 2, diff: 3,
      stem: "Zenavo Co maximises C = 10x + 8y, subject to material 5x + 2y ≤ 3,000 kg, labour x + 2y ≤ 1,400 hours, and x, y ≥ 0. Both constraints bind at the optimum, x = 400 and y = 500. What is the shadow price of one labour hour? Give your answer to two decimal places.",
      answer: { value: 2.5, dp: 2, unit: "$" },
      steps: [
        "Current contribution = 10 x 400 + 8 x 500 = $8,000.",
        "Add one hour: x + 2y = 1,401 and 5x + 2y = 3,000.",
        "Subtract the first from the second: 4x = 1,599, so x = 399.75; then 2y = 1,401 - 399.75, so y = 500.625.",
        "New contribution = 10 x 399.75 + 8 x 500.625 = $3,997.50 + $4,005 = $8,002.50.",
        "Shadow price = $2.50 an hour."
      ],
      why: "One more hour moves the optimal corner slightly; the rise in contribution, $2.50, is the value of an extra labour hour.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3d-11", o: "c3d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about shadow prices true or false?",
      rows: [
        "A shadow price shows the most worth paying above a resource's normal cost.",
        "Every resource used in production has a shadow price above nil.",
        "Shadow prices can show managers which resource to ease first.",
        "A shadow price holds however much extra of the resource is obtained."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "When the normal cost is already in contribution, the shadow price is the most worth paying extra, and the highest one shows the bottleneck to ease. Resources with slack have nil shadow prices, and prices hold only within a range.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3d-12", o: "c3d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are uses of shadow prices in performance management?",
      options: [
        "Showing managers how much waste of a scarce resource really costs",
        "Valuing inventory in the statement of financial position",
        "Deciding the most to pay for extra supplies of a scarce resource",
        "Setting the depreciation rate for machines",
        "Working out the break-even point"
      ],
      answer: [0, 2],
      wrong: { 1: "Inventory is valued at cost or net realisable value, not at shadow prices.", 3: "Depreciation has nothing to do with shadow prices.", 4: "Break-even uses contribution and fixed costs, not shadow prices." },
      why: "Shadow prices value scarce resources at what they earn, so they show the true cost of wasting them and cap what is worth paying for more.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3d-13", o: "c3d", type: "mc", marks: 2, diff: 2,
      stem: "Arnovel Co's material, normally bought at $5 a kg, has a shadow price of $4 a kg. Contribution is worked out after material cost. What does this mean?",
      options: [
        "Each extra kg, if bought at $5, would add $4 to contribution",
        "Material should be bought only if it costs $4 a kg or less",
        "Each kg wasted costs the business only $4",
        "The market price of material is $9 a kg"
      ],
      answer: 0,
      wrong: { 1: "Up to $9 a kg is worth paying: $5 plus the $4 shadow price.", 2: "A wasted kg costs its $5 price plus the $4 of contribution lost.", 3: "The shadow price says nothing about the market price." },
      why: "The shadow price is the extra contribution from one more kg after paying its normal $5 cost; at $9 a kg the business would just break even on it.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3d-14", o: "c3d", type: "num", marks: 2, diff: 2,
      stem: "Bellistra Co's labour hours are binding, with a shadow price of $3.50 an hour. It can obtain 50 more hours at the normal rate, and labour would stay binding. By how much would total contribution rise? Give your answer to the nearest $.",
      answer: { value: 175, dp: 0, unit: "$" },
      steps: [
        "Each extra hour adds the shadow price of $3.50.",
        "The same constraints stay binding, so the price holds.",
        "Rise in contribution = 50 x $3.50 = $175."
      ],
      why: "Within the range where the same constraints bind, each extra unit of a resource adds its shadow price to contribution.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3d-15", o: "c3d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT true of shadow prices?",
      options: [
        "They are nil for resources that are not fully used",
        "They measure the opportunity cost of a scarce resource",
        "They are the price at which resources are recorded in the accounts",
        "They can change if the amount of a resource changes enough"
      ],
      answer: 2,
      wrong: { 0: "This is true: spare resources have a nil shadow price.", 1: "This is true: they value what an extra unit would earn.", 3: "This is true: another constraint may take over." },
      why: "Shadow prices are internal decision values, not recorded costs. The accounts record what resources actually cost.",
      rev: ["solve", "fact"]
    },
    // c3e: slack
    {
      id: "c3e-01", o: "c3e", type: "mc", marks: 2, diff: 1,
      stem: "In linear programming, what is slack?",
      options: [
        "The amount of a resource left unused at the optimal solution",
        "The amount by which a resource falls short of what is needed",
        "The extra contribution from one more unit of a resource",
        "The gap between budgeted and actual output"
      ],
      answer: 0,
      wrong: { 1: "A shortfall is what makes a resource scarce, the opposite of slack.", 2: "That is the shadow price.", 3: "That is a volume variance, not slack." },
      why: "Slack is the unused amount of a ≤ constraint at the optimum: what is available less what the optimal plan uses.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3e-02", o: "c3e", type: "num", marks: 2, diff: 2,
      stem: "Caulvenna Co's optimal plan is 200 units of X and 150 units of Y. Each unit of X and of Y needs 1 machine hour, and 400 machine hours are available. What is the slack on machine hours? Give your answer to the nearest hour.",
      answer: { value: 50, dp: 0, unit: "hours" },
      steps: [
        "Machine hours used = 200 x 1 + 150 x 1 = 350.",
        "Slack = 400 - 350 = 50 hours."
      ],
      why: "Put the optimal quantities into the constraint, then deduct the hours used from those available.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3e-03", o: "c3e", type: "num", marks: 2, diff: 2,
      stem: "Darrovix Co's linear programming model includes a demand constraint of y ≤ 350. The optimal plan is x = 200 and y = 300. What is the slack on the demand constraint? Give your answer in units.",
      answer: { value: 50, dp: 0, unit: "units" },
      steps: [
        "Demand allows up to 350 units of y.",
        "The optimal plan makes 300.",
        "Slack = 350 - 300 = 50 units of demand left unmet."
      ],
      why: "Slack on a demand constraint is demand not met at the optimum; other constraints bind before demand does.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3e-04", o: "c3e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following correctly links slack and shadow prices?",
      options: [
        "A resource with slack has a high shadow price",
        "A resource with slack has a shadow price of nil",
        "A binding resource has a shadow price of nil",
        "Slack and shadow prices are unrelated"
      ],
      answer: 1,
      wrong: { 0: "Spare units cannot raise output, so their value is nil.", 2: "A binding resource limits contribution, so it usually has a positive shadow price.", 3: "Each constraint has either slack or a shadow price, so they are linked." },
      why: "If some of a resource is unused, more of it adds nothing: its shadow price is nil. A binding resource has nil slack.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3e-05", o: "c3e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) On a linear programming graph, a constraint line that does not pass through the optimal corner has slack. (2) A binding constraint has slack equal to the resource available. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: a binding constraint is fully used, so its slack is nil.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: the optimum lies inside that constraint's limit." },
      why: "If the optimal point is not on a constraint's line, the plan uses less than that limit: the constraint has slack. Binding constraints have none.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3e-06", o: "c3e", type: "mc", marks: 2, diff: 1,
      stem: "For a minimum constraint (≥), the amount by which the optimal solution exceeds the minimum is called ________. Which word correctly completes this sentence?",
      options: ["slack", "surplus", "shadow", "shortfall"],
      answer: 1,
      wrong: { 0: "Slack is the unused part of a ≤ constraint.", 2: "The shadow price is the value of an extra unit.", 3: "A shortfall would mean the minimum is not met, which is not feasible." },
      why: "Surplus is the ≥ counterpart of slack: how far the plan goes beyond a required minimum.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3e-07", o: "c3e", type: "mc", marks: 2, diff: 2,
      stem: "Nadia, operations director at Ebbravia Co, finds that the optimal plan leaves 600 machine hours a month unused. Another firm wants to hire machine time. What should she conclude?",
      options: [
        "Hiring out the hours earns extra income without cutting contribution from the plan",
        "Hiring out the hours would reduce output of the products",
        "The hours have a high shadow price, so they should be kept",
        "The plan is wrong, because all resources should be fully used"
      ],
      answer: 0,
      wrong: { 1: "The hours are spare: the plan does not need them.", 2: "Spare hours have a shadow price of nil.", 3: "An optimal plan often leaves non-binding resources unused." },
      why: "Machine time has slack, so it limits nothing. Hiring out up to 600 hours adds income without reducing the optimal plan.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3e-08", o: "c3e", type: "mc", marks: 2, diff: 3,
      stem: "Folvanta Co's optimal plan leaves 400 labour hours of slack each month, because material is the binding constraint. The production manager is judged partly on idle time. What does this mean for performance management?",
      options: [
        "The manager should be blamed for the idle hours",
        "The idle hours result from the plan, so the manager should not be blamed for them",
        "Labour has a high shadow price, so the manager should arrange paid overtime at once",
        "Material has slack, so more material should be bought"
      ],
      answer: 1,
      wrong: { 0: "The idle time is caused by the material limit, not by poor management.", 2: "Labour has slack, so its shadow price is nil.", 3: "Material is binding, not slack." },
      why: "Slack on labour is built into the optimal plan. Fair control separates idle time the plan creates from idle time the manager could have avoided, and looks to redeploy the hours.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3e-09", o: "c3e", type: "num", marks: 2, diff: 2,
      stem: "Gatrelli Co must supply at least 100 units of X under a contract, so its model includes x ≥ 100. The optimal plan is x = 200 and y = 150. What is the surplus on the contract constraint? Give your answer in units.",
      answer: { value: 100, dp: 0, unit: "units" },
      steps: [
        "Minimum required = 100 units of X.",
        "Optimal plan makes 200.",
        "Surplus = 200 - 100 = 100 units."
      ],
      why: "For a ≥ constraint, the amount by which the plan exceeds the minimum is the surplus; here the contract does not limit the plan.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3e-10", o: "c3e", type: "match", marks: 2, diff: 2,
      stem: "Havrenne Co's optimal plan is x = 500 and y = 200. Using the constraints below, is each constraint binding or does it have slack?",
      table: { caption: "Havrenne Co: constraints", head: ["Resource", "Constraint"], rows: [["Labour hours", "2x + 5y ≤ 2,000"], ["Material (kg)", "4x + y ≤ 2,400"], ["Machine hours", "x + y ≤ 700"], ["Demand for y", "y ≤ 250"]] },
      rows: ["Labour hours", "Material", "Machine hours", "Demand for y"],
      cols: ["Binding", "Has slack"],
      answer: [0, 1, 0, 1],
      why: "Labour uses 1,000 + 1,000 = 2,000 and machines 500 + 200 = 700: both fully used. Material uses 2,000 + 200 = 2,200 of 2,400, and demand allows 250 against 200 made.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3e-11", o: "c3e", type: "mr", marks: 2, diff: 2,
      stem: "Ivelora Co's optimal plan leaves 1,500 kg of a material unused each month. Which TWO of the following are sensible responses?",
      options: [
        "Cut future purchases of the material to what the plan needs",
        "Pay a premium to secure more of the material",
        "Sell or find another use for the material not needed",
        "Increase output of the product that uses most of it, beyond the plan",
        "Treat the material's shadow price as its purchase price plus a premium"
      ],
      answer: [0, 2],
      wrong: { 1: "The material is already spare; more of it adds nothing.", 3: "The plan is already optimal; other constraints stop more output.", 4: "With slack, the material's shadow price is nil." },
      why: "Slack means the material does not limit output. Buying only what is needed and finding a use for the rest saves money without cutting contribution.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3e-12", o: "c3e", type: "num", marks: 2, diff: 2,
      stem: "Jurvanto Co's optimal plan is 250 units of X and 400 units of Y. Each X uses 3 kg of material and each Y 2 kg; 1,800 kg are available. What is the slack on material? Give your answer in kg.",
      answer: { value: 250, dp: 0, unit: "kg" },
      steps: [
        "Material used = 250 x 3 + 400 x 2 = 750 + 800 = 1,550 kg.",
        "Slack = 1,800 - 1,550 = 250 kg."
      ],
      why: "Slack is available less used at the optimal quantities. Material is not binding, so its shadow price is nil.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3e-13", o: "c3e", type: "mc", marks: 2, diff: 1,
      stem: "Which constraint at the optimal solution has a slack of nil?",
      options: [
        "One that lies outside the optimal corner",
        "One that passes through the optimal corner",
        "Any demand constraint",
        "Any non-negativity constraint"
      ],
      answer: 1,
      wrong: { 0: "A constraint away from the optimum is not fully used, so it has slack.", 2: "Demand may or may not be met in full.", 3: "x ≥ 0 binds only if the plan makes none of x." },
      why: "A constraint whose line passes through the optimal point is used up exactly there: it is binding, with nil slack.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3e-14", o: "c3e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT true of slack?",
      options: [
        "It can arise on labour, material, machine or demand constraints",
        "It is found by putting the optimal output into each constraint",
        "A resource with slack is worth buying more of at a premium",
        "It shows spare capacity that could be redeployed"
      ],
      answer: 2,
      wrong: { 0: "Any ≤ constraint can have slack.", 1: "That is how slack is calculated.", 3: "Slack is spare capacity at the optimum." },
      why: "A resource with slack has a shadow price of nil: more of it would add no contribution, so paying a premium for it wastes money.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3e-15", o: "c3e", type: "num", marks: 2, diff: 3,
      stem: "Kettrova Co wishes to maximise C = 10x + 14y, subject to labour 3x + 2y ≤ 2,400 hours, machine time x + 2y ≤ 1,600 hours, material 2x + 2y ≤ 1,800 kg, and x, y ≥ 0. What is the slack on labour at the optimal solution? Give your answer in hours.",
      answer: { value: 400, dp: 0, unit: "hours" },
      steps: [
        "Corners include (0, 800), the machine and material crossing, the labour and material crossing, and (800, 0).",
        "Machine and material: subtract x + 2y = 1,600 from 2x + 2y = 1,800: x = 200, y = 700; C = $2,000 + $9,800 = $11,800.",
        "Labour and material: 3x + 2y = 2,400 and 2x + 2y = 1,800 give x = 600, y = 300; C = $10,200. (0, 800) gives $11,200; (800, 0) gives $8,000.",
        "Optimum: x = 200, y = 700. Labour used = 600 + 1,400 = 2,000 hours.",
        "Slack = 2,400 - 2,000 = 400 hours."
      ],
      why: "First find the optimum by testing corners; then put it into the labour constraint. Labour does not bind, so it has slack and a nil shadow price.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3b-16", o: "c3b", type: "num", marks: 2, diff: 2,
      stem: "Wenlock Furniture Co makes chairs, desks and shelf units. Its skilled joiners are in short supply: only 9,000 hours are available next quarter, and no more can be hired in time. All other resources are plentiful, and fixed costs will be the same whatever is made. The contribution, labour time and maximum demand for each product are in the table. What is the highest total contribution Wenlock can earn next quarter? Give your answer to the nearest $.",
      table: { caption: "Wenlock Furniture Co: next quarter", head: ["Product", "Contribution per unit ($)", "Joiner hours per unit", "Maximum demand (units)"], rows: [["Chair", "40", "2", "1,500"], ["Desk", "90", "5", "800"], ["Shelf unit", "36", "1.5", "2,000"]] },
      answer: { value: 186000, dp: 0, unit: "$" },
      steps: [
        "Contribution per joiner hour: chair $40 ÷ 2 = $20; desk $90 ÷ 5 = $18; shelf $36 ÷ 1.5 = $24. Rank: shelf, chair, desk.",
        "Shelf units: 2,000 × 1.5 = 3,000 hours; chairs: 1,500 × 2 = 3,000 hours; 3,000 hours left.",
        "Desks: 3,000 ÷ 5 = 600 units.",
        "Contribution = 2,000 × $36 + 1,500 × $40 + 600 × $90 = $72,000 + $60,000 + $54,000 = $186,000."
      ],
      why: "With one scarce resource, rank products by contribution per unit of that resource and make them in that order up to demand. Ranking by contribution per unit (desks first) would give only $180,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3d-16", o: "c3d", type: "mc", marks: 2, diff: 3,
      stem: "Oakhurst Bakery Co's flour supply is limited this month, and flour is its only scarce resource. It buys flour at $1.10 a kg. Having ranked its products, it finds that the last product in the plan, whose demand is not yet met, earns a contribution of $2.40 per kg of flour used, after charging the flour at $1.10. A second miller offers extra flour at a premium price. What is the most Oakhurst should pay per kg for extra flour?",
      options: ["$2.40", "$1.10", "$1.30", "$3.50"],
      answer: 3,
      wrong: { 0: "$2.40 is the shadow price: the most it should pay above the normal price, not in total.", 1: "This is the normal price; paying a little more would still add contribution.", 2: "This deducts the normal price from the shadow price, but the contribution is already after charging flour." },
      why: "An extra kg earns $2.40 of contribution after its normal $1.10 cost, so the shadow price is $2.40. Oakhurst can pay up to $1.10 + $2.40 = $3.50 a kg and be no worse off.",
      rev: ["solve", "fact"]
    },
    {
      id: "c3e-16", o: "c3e", type: "match", marks: 2, diff: 3,
      stem: "Tarrant Paints Co makes x tins of gloss and y tins of emulsion a week. Its constraints are mixing hours 2x + 3y ≤ 1,700, packing hours x + y ≤ 800, demand for gloss x ≤ 400 and demand for emulsion y ≤ 500. Solving the linear programme by the graph, its accountant, Ffion, finds that the optimal plan is 400 tins of gloss and 300 tins of emulsion a week. Are the following statements correct?",
      rows: [
        "Mixing hours have slack at the optimal plan.",
        "Packing has 100 hours of slack.",
        "Demand for emulsion has slack of 200 tins.",
        "Packing hours have a positive shadow price."
      ],
      cols: ["Yes", "No"],
      answer: [1, 0, 0, 1],
      why: "Mixing: 800 + 900 = 1,700, binding, no slack. Packing: 700 of 800 hours, slack 100. Emulsion: 300 of 500, slack 200. A resource with slack has a shadow price of zero.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: [
    {
      id: "mtq-c3-01", area: "c", o: ["c3c", "c3d", "c3e"],
      scenario: "Velquist Co makes two products, A and B. A earns a contribution of $30 a unit and B $40 a unit, after all variable costs at normal rates. Next month it has 1,800 labour hours, 1,000 kg of material and 800 machine hours, and no more than 450 units of B can be sold. Its management accountant has found that the optimal plan is where the labour and material constraints cross. Let x = units of A and y = units of B.",
      table: { caption: "Velquist Co: resources per unit", head: ["Resource", "A", "B", "Available"], rows: [["Labour hours", "3", "2", "1,800"], ["Material (kg)", "1", "2", "1,000"], ["Machine hours", "1", "1", "800"]] },
      items: [
        {
          id: "mtq-c3-01-1", type: "mc", marks: 2, diff: 1,
          stem: "Which of the following is the material constraint?",
          options: ["2x + y ≤ 1,000", "x + 2y ≤ 1,000", "x + 2y ≥ 1,000", "3x + 2y ≤ 1,000"],
          answer: 1,
          wrong: { 0: "This attaches the kg to the wrong products.", 2: "Material used cannot exceed material available, so the sign is ≤.", 3: "These are the labour hours per unit." },
          why: "A uses 1 kg and B 2 kg, and no more than 1,000 kg can be used: x + 2y ≤ 1,000.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c3-01-2", type: "num", marks: 2, diff: 2,
          stem: "What is the total contribution of the optimal plan? Give your answer to the nearest $.",
          answer: { value: 24000, dp: 0, unit: "$" },
          steps: [
            "Labour: 3x + 2y = 1,800. Material: x + 2y = 1,000.",
            "Subtract: 2x = 800, so x = 400; then 2y = 1,000 - 400, so y = 300.",
            "Contribution = 400 x $30 + 300 x $40 = $12,000 + $12,000 = $24,000."
          ],
          why: "Solve the two binding constraints together for the optimal corner, then value it with the objective function.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c3-01-3", type: "num", marks: 2, diff: 3,
          stem: "What is the shadow price of one kg of material? Give your answer to two decimal places.",
          answer: { value: 15, dp: 2, unit: "$" },
          steps: [
            "Optimum: x = 400, y = 300, C = $24,000.",
            "Add 1 kg: x + 2y = 1,001 with 3x + 2y = 1,800. Subtract: 2x = 799, so x = 399.5; 2y = 1,001 - 399.5, so y = 300.75.",
            "New C = 399.5 x $30 + 300.75 x $40 = $11,985 + $12,030 = $24,015.",
            "Shadow price = $15.00 a kg."
          ],
          why: "One more kg shifts the optimal corner; the rise in contribution is the most worth paying above material's normal price.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c3-01-4", type: "num", marks: 2, diff: 2,
          stem: "How many machine hours are unused (slack) in the optimal plan? Give your answer in hours.",
          answer: { value: 100, dp: 0, unit: "hours" },
          steps: [
            "Optimal plan: x = 400 and y = 300, from the labour and material constraints.",
            "Machine hours used = 400 x 1 + 300 x 1 = 700.",
            "Slack = 800 - 700 = 100 hours."
          ],
          why: "Machine time is not binding at the optimum, so some is left unused; its shadow price is nil.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c3-01-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Velquist's optimal plan true or false?",
          rows: [
            "Velquist should pay a premium for extra machine hours.",
            "150 units of demand for B are left unmet.",
            "The shadow price of labour is above nil.",
            "Fixed costs would change the optimal plan."
          ],
          cols: ["True", "False"],
          answer: [1, 0, 0, 1],
          why: "Machine time has slack, so it is worth nil extra. B's demand of 450 exceeds the 300 made. Labour is binding (its shadow price is $5). Fixed costs do not change with the mix.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ],
  cr: [
    {
      id: "cr-c3-01", area: "c", o: ["c3a", "c3c", "c3d", "c3e"],
      scenario: "Tavrossa Co makes two garden furniture ranges: the Vela bench and the Cora table. Both use the same skilled labour, a special hardwood and the same finishing machines. For the next quarter, the skilled labour available is limited to 10,000 hours, because the company cannot recruit more trained staff in time, and its hardwood supplier can deliver only 10,800 kg. Finishing machines are available for 4,000 hours. The sales director believes no more than 1,500 Cora tables can be sold in the quarter; demand for the Vela is not limited. Fixed costs for the quarter are $60,000. Tavrossa sells mainly to garden centres, which often order benches and tables together as sets, and its sales are strongest in spring and summer. Skilled staff are paid only for the hours they work, and the finishing machines are owned outright. The production director has always planned output by ranking the two products by contribution per labour hour, and wants to know whether that is still right now that hardwood is also short. The board has asked for the production plan that maximises profit, for advice on two offers, and for an explanation of what the results mean for managing performance. Offers: (1) an agency can supply up to 500 hours of skilled labour at $22 an hour; (2) a second hardwood supplier can deliver up to 1,000 kg at $8.50 a kg. Data per unit are below; labour is normally paid $14 an hour and hardwood costs $5 a kg.",
      table: { caption: "Tavrossa Co: per unit", head: ["Item", "Vela ($)", "Cora ($)"], rows: [["Selling price", "144", "148"], ["Hardwood (Vela 6 kg, Cora 4 kg at $5)", "30", "20"], ["Skilled labour (Vela 4 hours, Cora 5 hours at $14)", "56", "70"], ["Variable overhead", "10", "12"], ["Contribution", "48", "46"], ["Machine hours per unit", "1", "2"]] },
      items: [
        {
          id: "cr-c3-01-1", type: "fill", marks: 6, diff: 3, unit: "next quarter",
          stem: "Using linear programming, calculate the following for the production plan that maximises Tavrossa's profit for the quarter (x = Vela benches, y = Cora tables).",
          lines: [
            { t: "Vela benches to make (units)", gap: { value: 1000, dp: 0 } },
            { t: "Cora tables to make (units)", gap: { value: 1200, dp: 0 } },
            { t: "Total contribution ($)", gap: { value: 103200, dp: 0 } },
            { t: "Profit after fixed costs ($)", gap: { value: 43200, dp: 0 } },
            { t: "Slack on finishing machine hours (hours)", gap: { value: 600, dp: 0 } },
            { t: "Demand for Cora tables left unmet (units)", gap: { value: 300, dp: 0 } }
          ],
          steps: [
            "Maximise C = 48x + 46y subject to labour 4x + 5y ≤ 10,000; hardwood 6x + 4y ≤ 10,800; machines x + 2y ≤ 4,000; demand y ≤ 1,500; x, y ≥ 0.",
            "Corners: (0, 1,500); demand with labour, 4x = 10,000 - 7,500, so (625, 1,500); labour with hardwood; hardwood on the x-axis, (1,800, 0).",
            "Labour with hardwood: multiply labour by 3 (12x + 15y = 30,000) and hardwood by 2 (12x + 8y = 21,600); subtract: 7y = 8,400, y = 1,200; x = (10,000 - 6,000) ÷ 4 = 1,000.",
            "Contribution: (0, 1,500) $69,000; (625, 1,500) $99,000; (1,000, 1,200) $48,000 + $55,200 = $103,200; (1,800, 0) $86,400. Optimum: 1,000 Vela and 1,200 Cora.",
            "Profit = $103,200 - $60,000 = $43,200.",
            "Machines used = 1,000 + 2,400 = 3,400 of 4,000: slack 600 hours. Cora demand: 1,500 - 1,200 = 300 unmet."
          ],
          why: "Two resources are short, so ranking fails; the optimum is at the corner where labour and hardwood bind, and the other two constraints have slack.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-c3-01-2", type: "fill", marks: 4, diff: 3, unit: "$",
          stem: "Calculate the shadow prices of skilled labour and hardwood, and the most Tavrossa should pay in total for one extra unit of each. Give each answer to two decimal places.",
          lines: [
            { t: "Shadow price of one skilled labour hour", gap: { value: 6, dp: 2 } },
            { t: "Shadow price of one kg of hardwood", gap: { value: 4, dp: 2 } },
            { t: "Most worth paying for an extra labour hour", gap: { value: 20, dp: 2 } },
            { t: "Most worth paying for an extra kg of hardwood", gap: { value: 9, dp: 2 } }
          ],
          steps: [
            "At the optimum, labour (4x + 5y = 10,000) and hardwood (6x + 4y = 10,800) bind: x = 1,000, y = 1,200, C = $103,200.",
            "One more hour: 4x + 5y = 10,001 with 6x + 4y = 10,800. Then 7y = 30,003 - 21,600, so y = 1,200.4286 and x = 999.7143; C = $103,206: $6.00 an hour.",
            "One more kg: 4x + 5y = 10,000 with 6x + 4y = 10,801. Then 7y = 30,000 - 21,602, so y = 1,199.7143 and x = 1,000.3571; C = $103,204: $4.00 a kg.",
            "Check by the dual: 4L + 6H = 48 and 5L + 4H = 46 give L = $6, H = $4.",
            "Contribution is after paying $14 an hour and $5 a kg, so the most worth paying = $14 + $6 = $20.00 an hour, and $5 + $4 = $9.00 a kg."
          ],
          why: "A shadow price is the extra contribution from one more unit of a binding resource. Since normal costs are already in contribution, the most worth paying is the normal cost plus the shadow price.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-c3-01-3", type: "write", marks: 5, diff: 2,
          stem: "Advise the board on the two offers, and explain what the shadow prices and slack mean for the way Tavrossa's managers and their performance are managed. Points made correctly on your own figures from the earlier tasks earn the marks, even if those figures are wrong.",
          guide: [
            { p: "Agency labour at $22 an hour costs more than the $20 an extra hour is worth ($14 + $6 shadow price; credit correct reasoning on the learner's own shadow prices), so each hour would cut contribution by $2: reject the offer unless the rate can be cut below $20.", m: 1 },
            { p: "Extra hardwood at $8.50 a kg is below the $9 it is worth ($5 + $4), so each kg adds $0.50, about $500 for 1,000 kg: accept, provided hardwood stays binding over the 1,000 kg.", m: 1 },
            { p: "Shadow prices hold only while the same constraints bind; with more hardwood, machine hours, demand or labour may become binding and the value changes, so the plan should be re-solved.", m: 1 },
            { p: "The production director's ranking by labour hour alone is no longer right: with two scarce resources the best mix comes from linear programming.", m: 1 },
            { p: "Shadow prices show the true cost of wasting scarce labour and hardwood ($20 an hour, $9 a kg), so waste or inefficiency in these areas should be targeted and reported first.", m: 1 },
            { p: "They can be used as internal charges or targets so managers see the value of scarce resources and use them where they earn most.", m: 1 },
            { p: "The 600 spare machine hours have a shadow price of nil: managers should not be blamed for idle machine time the plan creates; the hours could be hired out or used for maintenance.", m: 1 },
            { p: "Unmet Cora demand of 300 tables is a planned result, not a sales failure; sales staff should not be judged on it, and the company may wish to keep customers' goodwill, for example by offering later delivery.", m: 1 },
            { p: "Easing the binding constraints (recruiting and training staff, finding more hardwood suppliers) adds the most value and should be a priority.", m: 1 }
          ],
          model: "The agency's labour should be declined. An extra skilled hour is worth its normal cost of $14 plus its shadow price of $6, $20 in total, but the agency charges $22, so every hour bought would reduce contribution by $2. The second hardwood supplier's offer should be accepted. An extra kg is worth $5 plus $4, $9, and the supplier charges $8.50, so each kg adds $0.50 of contribution. This assumes labour and hardwood stay binding over the full 1,000 kg. As more hardwood arrives the mix moves towards Vela benches, which use more hardwood and fewer hours, and with 1,000 kg more the plan becomes about 1,357 Vela and 914 Cora with the same two constraints binding, so the gain of about $500 holds; the plan should still be re-solved before signing. The results also show that ranking by contribution per labour hour is no longer right, because two resources are short at once. For performance management, the shadow prices show what the scarce resources are really worth: wasting an hour of skilled labour costs Tavrossa $20 and a kg of hardwood $9, so efficiency and waste in these areas matter most and should be reported first, and the value could be used in internal charges so managers see it. Machine time has 600 hours of slack and a shadow price of nil: managers should not be held to account for idle machine time that the plan itself creates, and the spare hours could be hired out or used for maintenance. Equally, the 300 Cora tables of unmet demand are a planned result, not a sales failure. The biggest gains will come from easing the binding constraints, by recruiting and training skilled staff and finding further hardwood supplies.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-c3-01-4", type: "write", marks: 5, diff: 2,
          stem: "Discuss the limitations of linear programming as a basis for Tavrossa's production plan for the quarter. Points made correctly on your own figures from the earlier tasks earn the marks, even if those figures are wrong.",
          guide: [
            { p: "LP assumes a constant contribution per unit; in practice the price may have to fall to sell more Vela benches, or hardwood bought in bulk may cost less, so the relationships are not linear.", m: 1 },
            { p: "It assumes resource use per unit is constant: labour hours may fall as staff learn, or rise with overtime and fatigue.", m: 1 },
            { p: "It treats the figures as certain: demand of 1,500 Cora tables, labour of 10,000 hours and hardwood of 10,800 kg are estimates; a small change can move the optimal corner.", m: 1 },
            { p: "It assumes output is divisible; the plan here happens to be whole numbers, but in general fractions must be rounded and checked against the constraints.", m: 1 },
            { p: "It assumes the products are independent; Vela benches and Cora tables may be sold as sets, so leaving Cora demand unmet may lose Vela sales.", m: 1 },
            { p: "It assumes fixed costs do not change and has a single objective (contribution); quality, customer service and staff morale are left out.", m: 1 },
            { p: "It is a short-term, single-period model: it ignores building inventory for the next quarter and the timing of sales in a seasonal market.", m: 1 },
            { p: "Only two products can be solved by graph; more products would need computer methods (the simplex method).", m: 1 }
          ],
          model: "Linear programming gives Tavrossa a clear plan, 1,000 Vela benches and 1,200 Cora tables, but it rests on assumptions that may not hold. It assumes each product's contribution per unit is constant, yet garden furniture is a competitive market: selling more benches may require price cuts, and buying hardwood in bulk may bring discounts, so the real relationships are not straight lines. It assumes each unit uses a fixed amount of labour and hardwood, but staff may become quicker with experience, or slower when working long hours. All the figures are treated as certain, when the demand limit of 1,500 tables and the supplies of labour and hardwood are only estimates; because the optimum lies where two constraints cross, quite small changes could move it to another corner. The model treats the two products as independent, but customers may buy benches and tables as sets, so leaving 300 tables of demand unmet could also lose bench sales. It pursues a single objective, contribution, and so ignores quality, customer relationships and the effect on staff of the plan, and it assumes fixed costs do not change with the mix. It is a single-period model that ignores the chance of building inventory for later quarters in a seasonal market. Finally, output is assumed divisible; here the answer happens to be in whole units, but in general it would need rounding. The plan is a sound starting point, but the board should test it with sensitivity analysis and weigh these wider factors.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ]
};
