// ACCA PM part B4: Throughput accounting. Original content (see acca/tools/FORMAT.md).
(window.ACCA_PM_DATA = window.ACCA_PM_DATA || {}).b4 = {
  lessons: {
    b4a: {
      cap: "Theory of constraints",
      tldr: "Output is set by the bottleneck, so find it, get the most from it, pace everything to it, then widen it and look again.",
      icon: "target",
      points: [
        { h: "The idea", t: "Goldratt's **theory of constraints** says every system has at least one **binding constraint** (bottleneck) that limits its output. An hour lost at the bottleneck is an hour lost for the whole business." },
        { h: "Throughput", t: "**Throughput = sales revenue − totally variable costs**, which in throughput accounting usually means **direct material only**. Labour and overheads are treated as fixed in the short run." },
        { h: "1 Identify", t: "Find the **bottleneck**: the resource with the least capacity compared with the demand placed on it (hours needed against hours available)." },
        { h: "2 Exploit", t: "Get the most from it: no idle time, a **buffer of work** in front of it, quality checks **before** it so it never works on faulty units, and its time spent on the products that earn most per bottleneck hour." },
        { h: "3 Subordinate", t: "Run everything else **at the pace of the bottleneck**. Non-bottleneck resources may stand idle at times; making more than the bottleneck can handle only builds inventory." },
        { h: "4 Elevate", t: "Raise the bottleneck's capacity: more machines, extra shifts, overtime, subcontracting. Once it is widened, **another resource may become the bottleneck**." },
        { h: "5 Go back", t: "Return to step 1 and **do not let inertia set in**: improvement is continuous as the constraint moves." },
        { h: "Inventory and JIT", t: "Throughput accounting suits **just-in-time** production: inventory beyond the bottleneck's buffer is seen as waste, and products are made to order rather than for stock." }
      ],
      visual: {
        kind: "cycle", title: "Goldratt's five focusing steps",
        steps: [
          { h: "Identify", t: "Find the binding constraint" },
          { h: "Exploit", t: "No lost time at the bottleneck" },
          { h: "Subordinate", t: "Pace everything to the bottleneck" },
          { h: "Elevate", t: "Add capacity at the bottleneck" },
          { h: "Repeat", t: "Find the next constraint; avoid inertia" }
        ]
      },
      terms: [
        { t: "Theory of constraints", d: "An approach that improves output by managing the bottleneck that limits a whole system." },
        { t: "Bottleneck", d: "The resource whose capacity limits the output of the whole business, also called the binding constraint." },
        { t: "Throughput", d: "Sales revenue less totally variable costs, usually direct material costs." },
        { t: "Buffer inventory", d: "A small stock of work kept in front of the bottleneck so that it is never left idle." },
        { t: "Elevate", d: "To increase the capacity of the bottleneck, for example by buying another machine." }
      ],
      example: {
        scenario: "Stenhouse Ltd's product passes through three processes. Demand is 11,000 units. Cutting has 1,200 hours available and needs 0.1 hours a unit; assembly has 900 hours and needs 0.08 hours; finishing has 2,000 hours and needs 0.2 hours.",
        steps: [
          "Cutting can handle 1,200 ÷ 0.1 = 12,000 units.",
          "Assembly can handle 900 ÷ 0.08 = 11,250 units.",
          "Finishing can handle 2,000 ÷ 0.2 = 10,000 units.",
          "Finishing allows the fewest units and is below demand of 11,000, so it is the bottleneck.",
          "Output is 10,000 units however busy cutting and assembly are, so effort goes into finishing."
        ],
        answer: "Finishing is Stenhouse's bottleneck: an extra hour there is worth 5 units, while an extra hour in cutting is worth nothing until finishing is widened."
      },
      traps: [
        { wrong: "The bottleneck is the process with the fewest hours.", right: "It is the one that allows the fewest units against demand: hours ÷ hours per unit." },
        { wrong: "Every machine should run flat out.", right: "Non-bottlenecks should work at the bottleneck's pace; extra output just becomes inventory." },
        { wrong: "Throughput is sales less all variable costs.", right: "In throughput accounting only materials (totally variable costs) are deducted." },
        { wrong: "Once widened, the bottleneck problem is solved.", right: "Another resource may become the constraint, so the steps start again." }
      ],
      check: {
        q: "In the theory of constraints, what should a non-bottleneck machine do?",
        options: ["Run at full capacity at all times", "Work at the pace set by the bottleneck", "Build up as much inventory as possible"],
        answer: 1,
        why: "Output is limited by the bottleneck, so other resources are subordinated to its pace; producing more only adds inventory."
      }
    },
    b4b: {
      cap: "The TPAR",
      tldr: "TPAR = return per factory hour ÷ cost per factory hour, both measured on the bottleneck; above 1, a product earns more than it costs.",
      icon: "chart",
      points: [
        { h: "Return per factory hour", t: "**(Sales price − material cost per unit) ÷ time on the bottleneck per unit.** It is the throughput a product earns for each hour of bottleneck time." },
        { h: "Cost per factory hour", t: "**Total factory costs ÷ total bottleneck hours available.** Factory costs are all costs other than materials (labour and overheads), treated as fixed." },
        { h: "The ratio", t: "**TPAR = return per factory hour ÷ cost per factory hour.** Both are per hour of the **bottleneck**, not of any other resource." },
        { h: "TPAR above 1", t: "The product earns more throughput per bottleneck hour than the factory costs per bottleneck hour: it **adds to profit** at that rate." },
        { h: "TPAR below 1", t: "The product earns less than the factory's cost per bottleneck hour. If all products were like it, the business would make a loss, so it needs action: a better price, cheaper materials, or less bottleneck time." },
        { h: "Find the bottleneck first", t: "Where several resources are given, find the one that limits output, then use its hours in both the return and the cost per hour." },
        { h: "Why material only", t: "In the short run, with **labour fixed**, only materials vary with output. This is the key difference from marginal costing, which also deducts labour and variable overhead." }
      ],
      visual: {
        kind: "flow", title: "Working out a TPAR",
        steps: [
          { h: "Throughput per unit", t: "Price less material cost" },
          { h: "Return per hour", t: "Throughput ÷ bottleneck hours per unit" },
          { h: "Cost per hour", t: "Factory costs ÷ bottleneck hours available" },
          { h: "TPAR", t: "Return per hour ÷ cost per hour" },
          { h: "Read it", t: "Above 1 adds profit; below 1 needs action" }
        ]
      },
      terms: [
        { t: "Throughput accounting ratio", d: "Return per factory hour divided by cost per factory hour, both measured on the bottleneck (TPAR)." },
        { t: "Return per factory hour", d: "Throughput per unit divided by the bottleneck time each unit needs." },
        { t: "Cost per factory hour", d: "Total factory costs other than materials divided by the bottleneck hours available." },
        { t: "Totally variable cost", d: "A cost that varies directly with output in the short run, usually only direct material in throughput accounting." }
      ],
      example: {
        scenario: "Brierly Ltd sells product T for $50; its material costs $20 and it needs 0.5 hours on the bottleneck machine. Factory costs other than materials are $720,000 a year, and the bottleneck has 16,000 hours a year.",
        steps: [
          "Throughput per unit = $50 − $20 = $30.",
          "Return per factory hour = $30 ÷ 0.5 = $60.",
          "Cost per factory hour = $720,000 ÷ 16,000 = $45.",
          "TPAR = $60 ÷ $45 = 1.33."
        ],
        answer: "T's TPAR of 1.33 means each bottleneck hour it uses earns $60 against a cost of $45, so it adds to profit."
      },
      traps: [
        { wrong: "Deduct labour as well as material.", right: "Throughput deducts material only; labour is a factory cost." },
        { wrong: "Divide by the hours of any machine.", right: "Use the bottleneck's hours for both the return and the cost per hour." },
        { wrong: "Return per hour = price ÷ hours.", right: "Use throughput (price less material), not price." },
        { wrong: "TPAR is cost ÷ return.", right: "It is return ÷ cost, so above 1 is good." }
      ],
      check: {
        q: "A product's return per factory hour is $90 and the cost per factory hour is $75. What is its TPAR?",
        options: ["0.83", "1.20", "15.00"],
        answer: 1,
        why: "TPAR = return per factory hour ÷ cost per factory hour = $90 ÷ $75 = 1.20."
      }
    },
    b4c: {
      cap: "Raising the TPAR",
      tldr: "The TPAR rises with a higher price or lower material cost, factory cost or bottleneck time; watch the side effects.",
      icon: "growth",
      points: [
        { h: "Four levers", t: "TPAR = (price − material) ÷ time per unit, all over factory cost ÷ hours. So it rises if the **price rises**, **material cost falls**, **time on the bottleneck falls** or **factory costs fall**." },
        { h: "Raise the price", t: "A higher price raises throughput per unit. But demand may fall, and in a competitive market the price may be fixed by rivals." },
        { h: "Cheaper materials", t: "Lower **material cost** through better buying, less waste or redesign. Cheaper, poorer materials may harm quality or cause rework at the bottleneck." },
        { h: "Less bottleneck time", t: "Improve methods at the bottleneck, train staff, cut set-up and idle time, and move work (such as inspection) **away from** the bottleneck. This raises return per hour." },
        { h: "Lower factory costs", t: "Cutting labour or overhead costs lowers cost per hour. With labour treated as fixed, cuts may harm morale or capacity, so they are made with care." },
        { h: "More bottleneck hours", t: "**Elevating** the bottleneck (extra shift, new machine) raises the hours available. If factory costs rise by less than the hours, cost per hour falls and TPAR rises." },
        { h: "Watch the whole", t: "The aim is more **total throughput** and profit, not one product's ratio. Changes should not shift the bottleneck elsewhere without planning." }
      ],
      visual: {
        kind: "compare", title: "Levers on the TPAR",
        cols: ["Effect on TPAR", "Watch out for"],
        rows: [
          { h: "Raise price", cells: ["Return per hour rises", "Lost demand"] },
          { h: "Cheaper material", cells: ["Return per hour rises", "Quality and rework"] },
          { h: "Less bottleneck time", cells: ["Return per hour rises", "Cost of better methods"] },
          { h: "Lower factory cost", cells: ["Cost per hour falls", "Morale and capacity"] },
          { h: "More bottleneck hours", cells: ["Cost per hour falls", "Extra costs of the hours"] }
        ]
      },
      terms: [
        { t: "Elevating the constraint", d: "Increasing the capacity of the bottleneck so that more throughput can be earned." },
        { t: "Bottleneck time per unit", d: "The hours each unit needs on the bottleneck resource." }
      ],
      example: {
        scenario: "Brierly Ltd's product T sells for $50, uses $20 of material and needs 0.5 bottleneck hours. Cost per factory hour is $45, so its TPAR is 1.33. A new jig would cut its bottleneck time to 0.4 hours at no extra cost.",
        steps: [
          "Throughput per unit stays $50 − $20 = $30.",
          "New return per factory hour = $30 ÷ 0.4 = $75.",
          "Cost per factory hour is unchanged at $45.",
          "New TPAR = $75 ÷ $45 = 1.67."
        ],
        answer: "Cutting bottleneck time by a fifth raises T's TPAR from 1.33 to 1.67 without touching the price or materials."
      },
      traps: [
        { wrong: "Cutting non-bottleneck time raises the TPAR.", right: "Only time on the bottleneck enters the ratio." },
        { wrong: "Any price rise is good for the TPAR.", right: "It raises the ratio per unit, but lost demand may cut total throughput." },
        { wrong: "Adding bottleneck hours always raises TPAR.", right: "Only if factory costs rise by proportionately less than the hours." },
        { wrong: "Cheapest materials are always best.", right: "Poor materials can cause waste and rework at the bottleneck." }
      ],
      check: {
        q: "Which change raises a product's TPAR, other things equal?",
        options: ["A rise in material cost", "A cut in its bottleneck time per unit", "A rise in factory costs"],
        answer: 1,
        why: "Less time per unit on the bottleneck raises the return per factory hour, so the ratio rises."
      }
    },
    b4d: {
      cap: "Bottleneck ranking",
      tldr: "Rank products by throughput per bottleneck hour and meet demand in that order; profit is throughput less factory costs.",
      icon: "layers",
      points: [
        { h: "Rank by return per hour", t: "When one resource is the bottleneck, rank products by **throughput per bottleneck hour** (the return per factory hour). Ranking by TPAR gives the same order, as the cost per hour is the same for all." },
        { h: "Not per unit", t: "Ranking by **throughput per unit** is a common mistake: a product with high throughput per unit may use far more bottleneck time." },
        { h: "Plan the hours", t: "Give the bottleneck's hours to the top-ranked product up to its **demand**, then the next, and so on until the hours run out. The last product gets the hours left." },
        { h: "Total throughput", t: "Total throughput = units of each product × throughput per unit. **Profit = total throughput − total factory costs** (which are fixed)." },
        { h: "Throughput or contribution", t: "Throughput ranking treats **labour as fixed**. Contribution per limiting factor (from C3) deducts labour and variable overhead too, so the two can rank products differently." },
        { h: "First check the bottleneck", t: "Work out the hours needed to meet all demand. If they are within the hours available, there is **no bottleneck** and every product is made to demand." },
        { h: "Other factors", t: "Customers may want the full range, some orders may be contracted, and a low-ranked product may support others' sales. The plan is a starting point for judgement." }
      ],
      visual: {
        kind: "flow", title: "Planning around a bottleneck",
        steps: [
          { h: "Check the hours", t: "Hours needed for demand against hours available" },
          { h: "Return per hour", t: "Throughput per unit ÷ bottleneck hours per unit" },
          { h: "Rank", t: "Highest return per bottleneck hour first" },
          { h: "Allocate", t: "Meet demand in rank order until hours run out" },
          { h: "Profit", t: "Total throughput less factory costs" }
        ]
      },
      terms: [
        { t: "Throughput per bottleneck hour", d: "The throughput a product earns for each hour it uses the bottleneck, used to rank products." },
        { t: "Production plan", d: "The number of units of each product to make in the period." }
      ],
      example: {
        scenario: "Mallory Ltd's bottleneck has 10,000 hours. Product A: throughput $24 a unit, 0.2 hours, demand 20,000. B: $30, 0.5 hours, demand 8,000. C: $25, 0.25 hours, demand 12,000. Factory costs are $700,000.",
        steps: [
          "Hours for all demand: A 4,000 + B 4,000 + C 3,000 = 11,000, above 10,000, so there is a bottleneck.",
          "Per bottleneck hour: A $24 ÷ 0.2 = $120; B $30 ÷ 0.5 = $60; C $25 ÷ 0.25 = $100. Rank A, C, B.",
          "A: 20,000 units use 4,000 hours; C: 12,000 units use 3,000 hours; 3,000 hours are left.",
          "B: 3,000 ÷ 0.5 = 6,000 units.",
          "Throughput = 20,000 × $24 + 12,000 × $25 + 6,000 × $30 = $480,000 + $300,000 + $180,000 = $960,000.",
          "Profit = $960,000 − $700,000 = $260,000."
        ],
        answer: "Mallory should make all of A and C and 6,000 units of B, for a profit of $260,000. Ranking by throughput per unit would have put B first and earned only $900,000 of throughput."
      },
      traps: [
        { wrong: "Rank by throughput per unit.", right: "Rank by throughput per bottleneck hour." },
        { wrong: "Make the top product only.", right: "Meet each product's demand in rank order until the hours run out." },
        { wrong: "Profit is total throughput.", right: "Deduct the factory costs, which are fixed." },
        { wrong: "Rank first, check the bottleneck later.", right: "If demand fits the hours, there is no ranking to do." }
      ],
      check: {
        q: "Product X earns $40 of throughput and needs 0.5 bottleneck hours; product Y earns $30 and needs 0.25 hours. Which should get bottleneck hours first?",
        options: ["X, as it earns more per unit", "Y, as it earns more per bottleneck hour", "Neither, they rank equally"],
        answer: 1,
        why: "X earns $40 ÷ 0.5 = $80 per bottleneck hour; Y earns $30 ÷ 0.25 = $120, so Y ranks first."
      }
    }
  },
  questions: [
    // b4a: theory of constraints
    {
      id: "b4a-01", o: "b4a", type: "mc", marks: 2, diff: 1,
      stem: "According to Goldratt's theory of constraints, what is the first of the five focusing steps?",
      options: ["Elevate the system's constraint", "Exploit the system's constraint", "Subordinate everything to the constraint", "Identify the system's constraint"],
      answer: 3,
      wrong: { 0: "Capacity is added only after the bottleneck has been found and fully used.", 1: "The constraint must be found before it can be exploited.", 2: "Other resources can be paced to the constraint only once it is known." },
      why: "The steps run identify, exploit, subordinate, elevate, then go back to the start. Nothing else can be done until the bottleneck is known.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4a-02", o: "b4a", type: "match", marks: 2, diff: 2,
      stem: "Hamish, production manager at Kelburn Ltd, has taken the actions below. Match each with the focusing step it belongs to.",
      rows: ["Keeping a small stock of work in front of the bottleneck machine", "Slowing the cutting machine so it makes no more than the bottleneck uses", "Buying a second bottleneck machine", "Checking which process allows the fewest units against demand"],
      cols: ["Identify", "Exploit", "Subordinate", "Elevate"],
      answer: [1, 2, 3, 0],
      why: "A buffer keeps the bottleneck busy (exploit); pacing others to it is subordinating; a second machine adds capacity (elevate); comparing capacity with demand identifies the constraint.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4a-03", o: "b4a", type: "num", marks: 2, diff: 2,
      stem: "Stenhouse Ltd's single product passes through three processes. Demand is 11,000 units. Using the data below, what is the most Stenhouse can make in the period? Give your answer in units, to the nearest whole unit.",
      table: { caption: "Stenhouse Ltd: process capacity", head: ["Process", "Hours available", "Hours per unit"], rows: [["Cutting", "1,200", 0.1], ["Assembly", "900", 0.08], ["Finishing", "2,000", 0.2]] },
      answer: { value: 10000, dp: 0, unit: "units" },
      steps: [
        "Cutting allows 1,200 ÷ 0.1 = 12,000 units.",
        "Assembly allows 900 ÷ 0.08 = 11,250 units.",
        "Finishing allows 2,000 ÷ 0.2 = 10,000 units.",
        "The lowest is 10,000 units, below demand of 11,000: finishing is the bottleneck."
      ],
      why: "Output is limited by the resource that allows the fewest units. Finishing has the most hours but allows only 10,000 units.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4a-04", o: "b4a", type: "mc", marks: 2, diff: 2,
      stem: "Arnside Ltd makes one product, with demand of 5,000 units. Using the data below, which resource is the bottleneck?",
      table: { caption: "Arnside Ltd: resources", head: ["Resource", "Hours available", "Hours per unit"], rows: [["Moulding", "3,000", 0.5], ["Drying", "4,500", 1], ["Painting", "1,800", 0.3], ["Packing", "1,000", 0.15]] },
      options: ["Moulding", "Drying", "Packing", "Painting"],
      answer: 1,
      wrong: { 0: "Moulding allows 3,000 ÷ 0.5 = 6,000 units, more than drying.", 2: "Packing has the fewest hours but allows 1,000 ÷ 0.15 = 6,667 units.", 3: "Painting allows 1,800 ÷ 0.3 = 6,000 units, more than drying." },
      why: "Drying allows 4,500 ÷ 1 = 4,500 units, below demand of 5,000 and below every other resource, so it limits output. The resource with the fewest hours is not necessarily the bottleneck.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4a-05", o: "b4a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are consistent with the theory of constraints?",
      options: [
        "Keeping a buffer of work in front of the bottleneck",
        "Running every machine at full capacity to keep efficiency high",
        "Accepting idle time on machines that are not bottlenecks",
        "Building inventory at each stage to protect against delays",
        "Judging each department on its own output"
      ],
      answer: [0, 2],
      wrong: { 1: "Running non-bottlenecks flat out only builds inventory the bottleneck cannot process.", 3: "Inventory is held only in front of the bottleneck; elsewhere it is waste.", 4: "Local output targets encourage over-production at non-bottlenecks." },
      why: "The bottleneck must never wait for work, so a buffer sits in front of it; other resources work at its pace and may be idle at times.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4a-06", o: "b4a", type: "mc", marks: 2, diff: 1,
      stem: "In throughput accounting, throughput is sales revenue less ________. Which words correctly complete this sentence?",
      options: ["all production overheads", "direct material costs", "direct labour costs", "all variable costs"],
      answer: 1,
      wrong: { 0: "Labour and overheads are treated as fixed factory costs, not deducted to find throughput.", 2: "Labour is treated as a fixed cost in the short run.", 3: "Deducting labour and variable overhead too gives contribution, not throughput." },
      why: "Throughput accounting treats only materials as totally variable in the short run, so throughput is sales less direct material.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4a-07", o: "b4a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Elevating a bottleneck can cause another resource to become the bottleneck. (2) The theory of constraints treats direct labour as a variable cost. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: labour is treated as fixed in the short run.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct, which is why the steps are repeated." },
      why: "Once the bottleneck is widened, the next tightest resource may limit output, so the process starts again. Only materials are treated as variable.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4a-08", o: "b4a", type: "mc", marks: 2, diff: 3,
      stem: "Kirsty, a supervisor at Malden Ltd, keeps the polishing machine running all day to hit her efficiency target, though the plating line after it is the bottleneck and cannot keep up. What does the theory of constraints say about this?",
      options: [
        "It is good practice, as polishing efficiency is high",
        "It removes the need for a buffer before plating",
        "It raises throughput, as more units are polished",
        "It builds inventory but adds no throughput"
      ],
      answer: 3,
      wrong: { 0: "High local efficiency does not help when output is set by plating.", 1: "A buffer before plating is still needed; excess beyond it is waste.", 2: "Sales are limited by plating, so extra polished units are not sold." },
      why: "Output is set by the bottleneck. Polishing more than plating can take only piles up inventory, tying up cash and space, so polishing should work at plating's pace.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4a-09", o: "b4a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the theory of constraints true or false?",
      rows: [
        "An hour lost at the bottleneck is an hour lost for the whole business.",
        "An hour saved at a non-bottleneck raises output.",
        "Quality checks are best placed before the bottleneck.",
        "The bottleneck should be given the work that earns most per bottleneck hour."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "The bottleneck sets output, so its lost hours cut output, while saving time elsewhere changes nothing. Checks before it stop it wasting time on faulty units, and its hours go to the best-earning work.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4a-10", o: "b4a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT one of Goldratt's five focusing steps?",
      options: ["Exploit the constraint", "Subordinate everything else to the constraint", "Minimise idle time on every machine", "Elevate the constraint"],
      answer: 2,
      wrong: { 0: "Exploiting the constraint is step 2.", 1: "Subordinating other resources is step 3.", 3: "Elevating the constraint is step 4." },
      why: "The theory accepts idle time at non-bottlenecks; only bottleneck idle time matters. Keeping every machine busy is the very habit it warns against.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4a-11", o: "b4a", type: "mc", marks: 2, diff: 2,
      stem: "Felton Ltd has just added a second shift on its bottleneck, and now another process limits output. What should Felton do next, according to the theory of constraints?",
      options: [
        "Go back and identify the new constraint",
        "Remove the second shift, as it no longer helps",
        "Keep exploiting the old bottleneck",
        "Stop, as the constraint has been removed"
      ],
      answer: 0,
      wrong: { 1: "The shift raised capacity; the new limit must now be tackled too.", 2: "The old bottleneck no longer limits output, so the focus moves.", 3: "There is always a constraint; the steps are a continuing cycle." },
      why: "Step 5 is to go back to step 1 and not let inertia set in: once one constraint is broken, the next one is found and managed.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4a-12", o: "b4a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are ways of exploiting a bottleneck machine?",
      options: [
        "Scheduling maintenance outside its working hours",
        "Buying a second machine of the same type",
        "Inspecting parts before they reach it",
        "Running the machines before it at full speed",
        "Cutting the selling price of its products"
      ],
      answer: [0, 2],
      wrong: { 1: "A second machine adds capacity: that is elevating, not exploiting.", 3: "Running feeders flat out builds inventory beyond the buffer needed.", 4: "Price cuts do not get more output from the bottleneck." },
      why: "Exploiting means getting the most from existing bottleneck capacity: keep it running in working hours and never let it waste time on faulty parts.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4a-13", o: "b4a", type: "mc", marks: 2, diff: 3,
      stem: "Why does throughput accounting fit well with just-in-time production?",
      options: [
        "Both see surplus inventory as waste",
        "Both treat labour as a variable cost",
        "Both value inventory at full absorption cost",
        "Both aim to keep every resource fully used"
      ],
      answer: 0,
      wrong: { 1: "Throughput accounting treats labour as fixed.", 2: "Throughput accounting values inventory at material cost only, so building stock adds no profit.", 3: "Both accept idle time rather than make goods nobody needs yet." },
      why: "Producing for stock earns no throughput until goods are sold, so both approaches make to demand and hold only the buffers that protect the flow.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4a-14", o: "b4a", type: "mc", marks: 2, diff: 1,
      stem: "A resource that limits the output of the whole business is called ________. Which words correctly complete this sentence?",
      options: ["the binding constraint", "a buffer of work in progress", "a cost driver", "a cost pool"],
      answer: 0,
      wrong: { 1: "A buffer is a stock of work held in front of the bottleneck.", 2: "A cost driver causes an activity's cost, a term from ABC.", 3: "A cost pool gathers overheads for one activity in ABC." },
      why: "The binding constraint, or bottleneck, is the resource whose capacity limits output; the theory of constraints is built around managing it.",
      rev: ["solve", "fact"]
    },

    // b4b: throughput accounting ratio
    {
      id: "b4b-01", o: "b4b", type: "num", marks: 2, diff: 2,
      stem: "Brierly Ltd sells product T for $50. Its material costs $20 and it needs 0.5 hours on the bottleneck machine. Factory costs other than materials are $720,000 a year, and the bottleneck has 16,000 hours a year. What is T's throughput accounting ratio? Give your answer to two decimal places.",
      answer: { value: 1.33, dp: 2, unit: "" },
      steps: [
        "Return per factory hour = ($50 − $20) ÷ 0.5 = $60.",
        "Cost per factory hour = $720,000 ÷ 16,000 = $45.",
        "TPAR = $60 ÷ $45 = 1.333, so 1.33."
      ],
      why: "TPAR compares the throughput a product earns per bottleneck hour with the factory cost of each bottleneck hour.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4b-02", o: "b4b", type: "mc", marks: 2, diff: 1,
      stem: "Helmsley Ltd's product Juno sells for $72, uses $27 of material and needs 0.75 hours on the bottleneck. What is Juno's return per factory hour?",
      options: ["$96", "$45", "$36", "$60"],
      answer: 3,
      wrong: { 0: "This divides the price, not the throughput, by the hours.", 1: "This is throughput per unit, not per hour.", 2: "This divides the material cost by the hours." },
      why: "Return per factory hour = (price − material) ÷ bottleneck hours = ($72 − $27) ÷ 0.75 = $45 ÷ 0.75 = $60.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4b-03", o: "b4b", type: "num", marks: 2, diff: 2,
      stem: "Dunford Ltd's factory costs other than materials are $648,000 a year. Its bottleneck process has 18,000 hours available; all its processes together have 30,000 hours. What is the cost per factory hour for throughput accounting? Give your answer to the nearest $.",
      answer: { value: 36, dp: 0, unit: "$" },
      steps: [
        "Use the bottleneck's hours, not all hours.",
        "Cost per factory hour = $648,000 ÷ 18,000 = $36."
      ],
      why: "Cost per factory hour is total factory cost divided by the bottleneck hours available, since the bottleneck sets the hours that earn throughput.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4b-04", o: "b4b", type: "mc", marks: 2, diff: 2,
      stem: "Tarrant Ltd's product sells for $80, with material of $30 and labour of $10 a unit. It needs 0.4 hours on the bottleneck. Factory costs, including all labour, are $1,000,000 a year, and the bottleneck has 10,000 hours. What is the product's TPAR?",
      options: ["1.00", "0.80", "1.25", "2.00"],
      answer: 2,
      wrong: { 0: "This deducts labour as well as material from the price.", 1: "This divides cost per hour by return per hour, the wrong way up.", 3: "This uses the price instead of throughput." },
      why: "Return per hour = ($80 − $30) ÷ 0.4 = $125. Cost per hour = $1,000,000 ÷ 10,000 = $100. TPAR = $125 ÷ $100 = 1.25. Labour is a factory cost, not deducted from price.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4b-05", o: "b4b", type: "num", marks: 2, diff: 3,
      stem: "Brierly Ltd's product T uses $20 of material and 0.5 bottleneck hours, and the cost per factory hour is $45. What is the lowest price at which T's TPAR would be at least 1? Give your answer to two decimal places.",
      answer: { value: 42.5, dp: 2, unit: "$" },
      steps: [
        "TPAR = 1 when return per factory hour = cost per factory hour = $45.",
        "Throughput needed per unit = $45 × 0.5 = $22.50.",
        "Price = $20 + $22.50 = $42.50."
      ],
      why: "At a TPAR of 1, throughput per bottleneck hour just equals factory cost per bottleneck hour; the price must cover materials plus that throughput.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4b-06", o: "b4b", type: "mc", marks: 2, diff: 3,
      stem: "Wraxall Ltd makes one product, with demand of 2,000 units, selling at $90 with $30 of material. Factory costs other than materials are $75,000. Using the data below, what is the product's TPAR?",
      table: { caption: "Wraxall Ltd: machines", head: ["Machine", "Hours available", "Hours per unit"], rows: [["X", "4,000", 1.5], ["Y", "3,000", 2]] },
      options: ["2.13", "1.20", "1.60", "0.83"],
      answer: 1,
      wrong: { 0: "This uses machine X, which is not the bottleneck: $40 ÷ $18.75.", 2: "This uses machine X's hours per unit with machine Y's hours available: $40 ÷ $25.", 3: "This divides cost per hour by return per hour, the wrong way up." },
      why: "Demand needs 3,000 hours on X (enough) and 4,000 on Y (only 3,000), so Y is the bottleneck. Return per hour = $60 ÷ 2 = $30; cost per hour = $75,000 ÷ 3,000 = $25; TPAR = 1.20.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4b-07", o: "b4b", type: "num", marks: 2, diff: 2,
      stem: "Corby Mills sells product Q for $95, with material of $35 a unit. Q needs 0.9 hours on the bottleneck. Annual factory labour is $300,000 and other factory overheads are $420,000; the bottleneck has 12,000 hours a year. What is Q's TPAR? Give your answer to two decimal places.",
      answer: { value: 1.11, dp: 2, unit: "" },
      steps: [
        "Return per factory hour = ($95 − $35) ÷ 0.9 = $66.67.",
        "Cost per factory hour = ($300,000 + $420,000) ÷ 12,000 = $60.",
        "TPAR = $66.67 ÷ $60 = 1.111, so 1.11."
      ],
      why: "Factory costs include labour and overhead, both treated as fixed; they are spread over the bottleneck hours and compared with Q's return per bottleneck hour.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4b-08", o: "b4b", type: "mc", marks: 2, diff: 2,
      stem: "Lewin, finance manager at Pryor Ltd, finds that product K has a TPAR of 0.85. What does this mean?",
      options: [
        "K earns more per bottleneck hour than each hour costs",
        "K uses 85% of the bottleneck's hours",
        "K makes a loss on its material cost alone",
        "K earns less per bottleneck hour than each hour costs"
      ],
      answer: 3,
      wrong: { 0: "That would be a TPAR above 1.", 1: "The TPAR is a ratio of return to cost, not a share of hours.", 2: "K still earns positive throughput; it just earns less than the factory cost per hour." },
      why: "A TPAR below 1 means the product's return per bottleneck hour does not cover the factory cost of that hour; if every product were like K, the factory would make a loss.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4b-09", o: "b4b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the throughput accounting ratio true or false?",
      rows: [
        "The ratio uses hours on the bottleneck, not on other resources.",
        "Direct labour is deducted from the price to find the return per hour.",
        "A ratio above 1 means the product adds to profit at that rate.",
        "Cost per factory hour uses factory costs other than materials."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Both parts of the ratio are per bottleneck hour. Only materials are deducted from price; labour sits in factory cost. Above 1, return exceeds cost per hour.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4b-10", o: "b4b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO figures are needed to calculate the cost per factory hour?",
      options: ["Total factory costs other than materials", "The selling price of each product", "The bottleneck hours available", "The material cost per unit", "Each product's demand"],
      answer: [0, 2],
      wrong: { 1: "Prices are needed for the return per hour, not the cost per hour.", 3: "Material cost is deducted in the return per hour.", 4: "Demand helps find the bottleneck but is not part of the cost per hour." },
      why: "Cost per factory hour = total factory costs (labour and overhead) ÷ bottleneck hours available.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4b-11", o: "b4b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) A product with a high throughput per unit always has a high TPAR. (2) Throughput accounting assumes that labour costs are fixed in the short run. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: a product needing much bottleneck time can have a low TPAR.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: labour is a factory cost treated as fixed." },
      why: "TPAR depends on throughput per bottleneck hour, so time on the bottleneck matters as much as throughput per unit. Labour is treated as fixed in the short run.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4b-12", o: "b4b", type: "mc", marks: 2, diff: 1,
      stem: "The throughput accounting ratio is calculated as ________. Which words correctly complete this sentence?",
      options: [
        "cost per factory hour ÷ return per factory hour",
        "return per factory hour ÷ cost per factory hour",
        "throughput per unit ÷ material cost per unit",
        "sales revenue ÷ total factory costs"
      ],
      answer: 1,
      wrong: { 0: "This is the ratio upside down, so below 1 would be good.", 2: "This compares two per-unit figures and ignores the bottleneck.", 3: "This ignores materials and the bottleneck." },
      why: "TPAR = return per factory hour ÷ cost per factory hour, both measured per hour of the bottleneck.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4b-13", o: "b4b", type: "mc", marks: 2, diff: 3,
      stem: "Which of the following is NOT a criticism of throughput accounting?",
      options: [
        "It treats labour as fixed, which may not hold in the longer run",
        "It focuses on the short run and may neglect long-run costs",
        "It ranks products by their use of the bottleneck",
        "It may lead to some costs not being controlled"
      ],
      answer: 2,
      wrong: { 0: "Over time labour can be changed, so treating it as fixed is a fair criticism.", 1: "A short-run focus is a common criticism.", 3: "Treating most costs as fixed can mean they get less attention." },
      why: "Ranking by bottleneck use is the method's purpose, not a weakness. The criticisms concern its short-run view and treating labour and overhead as fixed.",
      rev: ["solve", "fact"]
    },

    // b4c: raising the throughput accounting ratio
    {
      id: "b4c-01", o: "b4c", type: "num", marks: 2, diff: 2,
      stem: "Brierly Ltd's product T sells for $50, uses $20 of material and needs 0.5 hours on the bottleneck; cost per factory hour is $45. A new jig would cut T's bottleneck time to 0.4 hours at no extra cost. What would T's TPAR become? Give your answer to two decimal places.",
      answer: { value: 1.67, dp: 2, unit: "" },
      steps: [
        "Throughput per unit = $50 − $20 = $30.",
        "New return per factory hour = $30 ÷ 0.4 = $75.",
        "TPAR = $75 ÷ $45 = 1.667, so 1.67."
      ],
      why: "Less time on the bottleneck raises the throughput earned per bottleneck hour, while the cost per factory hour is unchanged.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4c-02", o: "b4c", type: "mc", marks: 2, diff: 3,
      stem: "Product T sells for $50, uses $20 of material and needs 0.5 bottleneck hours; cost per factory hour is $45. Brierly will raise T's price by $4, and a pay award will raise total factory costs by 10% with bottleneck hours unchanged. What will T's TPAR become?",
      options: ["1.21", "1.33", "1.51", "1.37"],
      answer: 3,
      wrong: { 0: "This applies the cost rise but leaves the price at $50.", 1: "This is the TPAR before either change.", 2: "This applies the price rise but leaves cost per hour at $45." },
      why: "Return per hour = ($54 − $20) ÷ 0.5 = $68. Cost per hour = $45 × 1.10 = $49.50. TPAR = $68 ÷ $49.50 = 1.37.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4c-03", o: "b4c", type: "num", marks: 2, diff: 2,
      stem: "Product T sells for $50, uses $20 of material and needs 0.5 bottleneck hours; cost per factory hour is $45. A new supplier would cut T's material cost to $17 a unit with no loss of quality. What would T's TPAR become? Give your answer to two decimal places.",
      answer: { value: 1.47, dp: 2, unit: "" },
      steps: [
        "New throughput per unit = $50 − $17 = $33.",
        "Return per factory hour = $33 ÷ 0.5 = $66.",
        "TPAR = $66 ÷ $45 = 1.467, so 1.47."
      ],
      why: "Cheaper material raises throughput per unit and so the return per bottleneck hour; factory costs are unchanged.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4c-04", o: "b4c", type: "num", marks: 2, diff: 3,
      stem: "Brierly's bottleneck has 16,000 hours a year and factory costs are $720,000. Product T earns $60 of throughput per bottleneck hour. An extra shift would add 4,000 bottleneck hours and $60,000 of factory cost. What would T's TPAR become? Give your answer to two decimal places.",
      answer: { value: 1.54, dp: 2, unit: "" },
      steps: [
        "New factory costs = $720,000 + $60,000 = $780,000.",
        "New bottleneck hours = 16,000 + 4,000 = 20,000.",
        "Cost per factory hour = $780,000 ÷ 20,000 = $39.",
        "TPAR = $60 ÷ $39 = 1.538, so 1.54."
      ],
      why: "Elevating the bottleneck raises the hours by 25% but costs by only about 8%, so the cost per factory hour falls and the TPAR rises.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4c-05", o: "b4c", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following would raise a product's throughput accounting ratio, other things equal?",
      options: [
        "Raising its selling price",
        "Increasing its time on the bottleneck",
        "Buying its materials more cheaply",
        "Increasing total factory costs",
        "Cutting the time it spends on a non-bottleneck machine"
      ],
      answer: [0, 2],
      wrong: { 1: "More bottleneck time per unit lowers the return per factory hour.", 3: "Higher factory costs raise the cost per factory hour.", 4: "Non-bottleneck time does not enter the ratio." },
      why: "A higher price or cheaper materials raise throughput per unit, and so the return per factory hour, which is the top of the ratio.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4c-06", o: "b4c", type: "mc", marks: 2, diff: 2,
      stem: "At Corrie Ltd, finished units are inspected on the bottleneck machine itself, taking 0.1 of the 0.6 hours each unit spends there. Moving the inspection to a non-bottleneck process at no extra cost would ________. Which words correctly complete this sentence?",
      options: [
        "raise the TPAR by raising return per factory hour",
        "lower the TPAR by adding an extra process step",
        "raise the TPAR by lowering the material cost per unit",
        "leave the TPAR unchanged"
      ],
      answer: 0,
      wrong: { 1: "The non-bottleneck has spare time, so no throughput is lost and no cost is added.", 2: "Material cost is not affected by where inspection happens.", 3: "Bottleneck time per unit falls from 0.6 to 0.5 hours, so the ratio changes." },
      why: "Bottleneck time per unit falls, so each unit earns its throughput in less bottleneck time: the return per factory hour, and so the TPAR, rises.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4c-07", o: "b4c", type: "match", marks: 2, diff: 2,
      stem: "Would each of these changes raise the TPAR of Ealand Ltd's product?",
      rows: [
        "Training bottleneck operators so each unit takes less time there",
        "Speeding up a machine that has idle time every day",
        "Cutting factory overheads with no loss of capacity",
        "A rise in the price of the product's material"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "Less bottleneck time raises return per hour, and lower factory cost lowers cost per hour. A non-bottleneck machine's speed is irrelevant, and dearer material cuts throughput.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4c-08", o: "b4c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Adding bottleneck hours always raises the TPAR. (2) Raising the selling price raises the TPAR, but may reduce the units customers buy. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: if factory costs rise faster than the hours, cost per hour rises.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: the ratio rises per unit, but demand may fall." },
      why: "Extra hours lower cost per hour only if their cost is proportionately smaller. A price rise lifts the return per hour, but lost demand can cut total throughput.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4c-09", o: "b4c", type: "mc", marks: 2, diff: 3,
      stem: "Marisa at Tolbury Ltd proposes a cheaper material that cuts material cost by $2 a unit. Trials show it causes more faulty units, which must be reworked on the bottleneck. What is the best assessment?",
      options: [
        "Adopt it: lower material cost always raises the TPAR",
        "Adopt it, as rework uses non-bottleneck time only",
        "It may lower the TPAR via bottleneck rework",
        "Reject it, as material cost has no effect on the TPAR"
      ],
      answer: 2,
      wrong: { 0: "A saving per unit can be outweighed by lost bottleneck time.", 1: "The trials show the rework is done on the bottleneck.", 3: "Material cost is part of throughput, so it does affect the ratio." },
      why: "Rework on the bottleneck raises bottleneck time per good unit, cutting the return per factory hour; the $2 saving may not make up for it.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4c-10", o: "b4c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following would NOT raise the TPAR of a product, other things equal?",
      options: [
        "Cutting set-up time on the bottleneck machine",
        "Negotiating a lower material price",
        "Paying staff more for no extra output",
        "Reducing factory overheads"
      ],
      answer: 2,
      wrong: { 0: "Less set-up time frees bottleneck hours for output, raising return per hour.", 1: "A lower material price raises throughput per unit.", 3: "Lower overheads cut the cost per factory hour." },
      why: "Higher pay with no gain in output raises factory costs and so the cost per factory hour, lowering the TPAR.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4c-11", o: "b4c", type: "mc", marks: 2, diff: 1,
      stem: "A product's TPAR is below 1. Which action would directly raise its return per factory hour?",
      options: [
        "Cutting the hours available on the bottleneck",
        "Making more of the product for inventory",
        "Increasing factory labour costs",
        "Cutting its time on the bottleneck"
      ],
      answer: 3,
      wrong: { 0: "Fewer hours raise the cost per factory hour, lowering the TPAR.", 1: "Units made for stock earn no throughput until sold.", 2: "Higher labour cost raises the cost per factory hour." },
      why: "Return per factory hour is throughput per unit divided by bottleneck time per unit, so cutting that time raises it.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4c-12", o: "b4c", type: "mr", marks: 2, diff: 2,
      stem: "Ilsa wants to raise the TPAR of Brockton Ltd's main product by cutting factory costs. Which TWO concerns should she weigh up?",
      options: [
        "Cutting staff may reduce the capacity of the bottleneck",
        "Lower factory costs always lower the TPAR",
        "Factory cost cuts may harm morale and quality",
        "Material costs will rise automatically",
        "Factory costs are not part of the TPAR"
      ],
      answer: [0, 2],
      wrong: { 1: "Lower factory costs reduce cost per hour, which raises the TPAR.", 3: "Material costs are separate from factory costs.", 4: "Factory costs make up the cost per factory hour." },
      why: "Lower factory costs raise the ratio, but cuts that reduce bottleneck capacity or damage morale and quality can cost more throughput than they save.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4c-13", o: "b4c", type: "match", marks: 2, diff: 1,
      stem: "For each change, say which part of the TPAR it affects.",
      rows: ["A higher selling price", "Lower rent on the factory", "Less time per unit on the bottleneck", "More bottleneck hours at the same total cost"],
      cols: ["Return per factory hour", "Cost per factory hour"],
      answer: [0, 1, 0, 1],
      why: "Price and bottleneck time per unit set the return per hour. Factory costs and bottleneck hours available set the cost per hour.",
      rev: ["solve", "fact"]
    },

    // b4d: ranking and planning at a bottleneck
    {
      id: "b4d-01", o: "b4d", type: "num", marks: 2, diff: 2,
      stem: "Mallory Ltd's bottleneck has 10,000 hours available. Using the data below, how many units of B should Mallory make to maximise profit? Give your answer to the nearest whole unit.",
      table: { caption: "Mallory Ltd: products", head: ["Product", "Throughput per unit", "Bottleneck hours per unit", "Demand (units)"], rows: [["A", "$24", 0.2, "20,000"], ["B", "$30", 0.5, "8,000"], ["C", "$25", 0.25, "12,000"]] },
      answer: { value: 6000, dp: 0, unit: "units" },
      steps: [
        "Hours for all demand: A 4,000 + B 4,000 + C 3,000 = 11,000, above 10,000.",
        "Throughput per hour: A $120, B $60, C $100. Rank A, C, B.",
        "A uses 4,000 hours and C 3,000, leaving 3,000 hours.",
        "B = 3,000 ÷ 0.5 = 6,000 units."
      ],
      why: "With a bottleneck, products are ranked by throughput per bottleneck hour and made to demand in that order; B ranks last and gets the hours left.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4d-02", o: "b4d", type: "mc", marks: 2, diff: 2,
      stem: "Using Mallory Ltd's data below and 10,000 bottleneck hours, what is the maximum total throughput?",
      table: { caption: "Mallory Ltd: products", head: ["Product", "Throughput per unit", "Bottleneck hours per unit", "Demand (units)"], rows: [["A", "$24", 0.2, "20,000"], ["B", "$30", 0.5, "8,000"], ["C", "$25", 0.25, "12,000"]] },
      options: ["$900,000", "$1,020,000", "$780,000", "$960,000"],
      answer: 3,
      wrong: { 0: "This ranks by throughput per unit (B, C, A), not per bottleneck hour.", 1: "This meets all demand, which needs 11,000 hours, more than are available.", 2: "This makes A and C to demand but leaves the last 3,000 hours unused instead of making B." },
      why: "Rank by throughput per hour: A $120, C $100, B $60. Make 20,000 A, 12,000 C and 6,000 B: $480,000 + $300,000 + $180,000 = $960,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4d-03", o: "b4d", type: "num", marks: 2, diff: 2,
      stem: "Rydal Ltd has 6,000 bottleneck hours. Product P earns throughput of $18 and needs 0.3 bottleneck hours; demand is 15,000 units. Product Q earns $30 and needs 0.6 hours; demand is 5,000 units. How many units of Q should Rydal make? Give your answer to the nearest whole unit.",
      answer: { value: 2500, dp: 0, unit: "units" },
      steps: [
        "Hours for all demand: P 4,500 + Q 3,000 = 7,500, above 6,000.",
        "Per bottleneck hour: P $18 ÷ 0.3 = $60; Q $30 ÷ 0.6 = $50. P ranks first.",
        "P: 15,000 units use 4,500 hours, leaving 1,500.",
        "Q: 1,500 ÷ 0.6 = 2,500 units."
      ],
      why: "Q earns more per unit but less per bottleneck hour, so P is made to demand first and Q gets the remaining hours.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4d-04", o: "b4d", type: "num", marks: 2, diff: 3,
      stem: "Rydal Ltd's factory costs are $280,000 and its bottleneck has 6,000 hours. P earns throughput of $18 using 0.3 bottleneck hours, with demand of 15,000 units; Q earns $30 using 0.6 hours, with demand of 5,000. What is the maximum profit? Give your answer to the nearest $.",
      answer: { value: 65000, dp: 0, unit: "$" },
      steps: [
        "Rank by throughput per hour: P $60, Q $50.",
        "P: 15,000 units (4,500 hours); Q: 1,500 hours ÷ 0.6 = 2,500 units.",
        "Throughput = 15,000 × $18 + 2,500 × $30 = $270,000 + $75,000 = $345,000.",
        "Profit = $345,000 − $280,000 = $65,000."
      ],
      why: "Profit under throughput accounting is total throughput from the best plan less factory costs, which are treated as fixed.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4d-05", o: "b4d", type: "mc", marks: 2, diff: 2,
      stem: "Tilsworth Ltd's bottleneck is limited. Using the data below, in what order should it rank its products?",
      table: { caption: "Tilsworth Ltd: products", head: ["Product", "Price", "Material", "Bottleneck hours per unit"], rows: [["J", "$40", "$10", 0.5], ["K", "$28", "$12", 0.2], ["L", "$65", "$25", 0.8]] },
      options: ["L, J, K", "J, K, L", "K, J, L", "K, L, J"],
      answer: 2,
      wrong: { 0: "This ranks by throughput per unit (L $40, J $30, K $16).", 1: "This ranks J first, though it earns $60 an hour against K's $80.", 3: "L earns only $50 an hour, less than J's $60." },
      why: "Throughput per hour: J $30 ÷ 0.5 = $60; K $16 ÷ 0.2 = $80; L $40 ÷ 0.8 = $50. So K, J, L.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4d-06", o: "b4d", type: "mc", marks: 2, diff: 1,
      stem: "When one resource is a bottleneck, throughput accounting ranks products by ________. Which words correctly complete this sentence?",
      options: ["throughput per unit", "contribution per unit", "selling price per unit", "throughput per bottleneck hour"],
      answer: 3,
      wrong: { 0: "Throughput per unit ignores how much of the scarce bottleneck each unit uses.", 1: "Contribution deducts labour, which throughput accounting treats as fixed, and ignores bottleneck use.", 2: "Price ignores both materials and bottleneck use." },
      why: "The scarce resource is bottleneck time, so products are ranked by the throughput each earns per hour of it.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4d-07", o: "b4d", type: "mc", marks: 2, diff: 3,
      stem: "Hartop Ltd's bottleneck is limited. Product E sells for $50, with material $15, labour $20 and 0.5 bottleneck hours. Product F sells for $40, with material $25, labour $2 and 0.25 bottleneck hours. Which statement is correct?",
      options: [
        "Both methods rank E first",
        "Both methods rank F first",
        "Throughput ranks E first; contribution per hour ranks F first",
        "Throughput ranks F first; contribution per hour ranks E first"
      ],
      answer: 2,
      wrong: { 0: "Contribution per hour is E $30 and F $52, so it ranks F first.", 1: "Throughput per hour is E $70 and F $60, so it ranks E first.", 3: "This reverses the two results." },
      why: "Throughput per hour: E $35 ÷ 0.5 = $70; F $15 ÷ 0.25 = $60. Contribution per hour (labour deducted): E $15 ÷ 0.5 = $30; F $13 ÷ 0.25 = $52. Treating labour as fixed changes the ranking.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4d-08", o: "b4d", type: "num", marks: 2, diff: 1,
      stem: "Wenham Ltd has 2,400 bottleneck hours. Product G earns $60 per bottleneck hour, needs 0.5 hours a unit and has demand of 3,000 units. Product H earns $40 per bottleneck hour, needs 0.3 hours a unit and has demand of 5,000 units. How many units of H should be made? Give your answer to the nearest whole unit.",
      answer: { value: 3000, dp: 0, unit: "units" },
      steps: [
        "G ranks first: 3,000 × 0.5 = 1,500 hours.",
        "Hours left = 2,400 − 1,500 = 900.",
        "H = 900 ÷ 0.3 = 3,000 units (below demand of 5,000)."
      ],
      why: "G earns more per bottleneck hour, so it is made to demand; H gets the remaining 900 hours.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4d-09", o: "b4d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about planning production at a bottleneck true or false?",
      rows: [
        "Ranking by TPAR gives the same order as ranking by return per factory hour.",
        "Profit is total throughput less total factory costs.",
        "The top-ranked product should use all the bottleneck hours, whatever its demand.",
        "If all demand fits within the bottleneck hours, no ranking is needed."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "Cost per factory hour is the same for every product, so TPAR and return per hour rank alike. Factory costs are fixed and deducted from throughput. Each product is made only to its demand, and with no bottleneck all demand is met.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4d-10", o: "b4d", type: "mr", marks: 2, diff: 2,
      stem: "Morgan has worked out the throughput-maximising plan for Kenley Ltd, which makes only a little of product Z. Which TWO factors should he consider before adopting it?",
      options: [
        "Whether customers expect Kenley to supply the full range, including Z",
        "Whether Z has the highest throughput per unit",
        "Whether Kenley has contracts to supply a set quantity of Z",
        "Whether Z's material is bought from the same supplier as the others",
        "Whether Z's selling price is a round number"
      ],
      answer: [0, 2],
      wrong: { 1: "Throughput per unit is not the ranking measure.", 3: "The supplier used does not affect the plan's validity.", 4: "The size of the price is irrelevant." },
      why: "A plan built on throughput per hour ignores customer and contract commitments; cutting Z could lose customers who buy the whole range or breach a contract.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4d-11", o: "b4d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) A product that earns the most throughput per unit should always be made first. (2) In throughput accounting, factory costs do not change with the production plan in the short run. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: products are ranked by throughput per bottleneck hour.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: labour and overheads are treated as fixed." },
      why: "Ranking uses throughput per bottleneck hour, not per unit. Factory costs are fixed in the short run, so maximising throughput maximises profit.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4d-12", o: "b4d", type: "mc", marks: 2, diff: 2,
      stem: "Burrow Ltd's bottleneck has 8,000 hours a year. Meeting the full demand for all its products would need 7,200 hours. What should Burrow do?",
      options: [
        "Make every product to its full demand",
        "Rank the products by throughput per hour and drop the lowest",
        "Make only the product with the highest TPAR",
        "Cut production to leave the bottleneck partly idle as a buffer"
      ],
      answer: 0,
      wrong: { 1: "There is enough capacity for every product, so ranking is not needed.", 2: "Making one product would leave demand for the others unmet and lose throughput.", 3: "Meeting demand earns throughput; holding back output only loses it." },
      why: "Demand needs fewer hours than are available, so the resource is not really a binding constraint this year and all products can be made to demand.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4d-13", o: "b4d", type: "mc", marks: 2, diff: 3,
      stem: "Fernlea Ltd ranks its products by throughput per bottleneck hour. Product M ranks lowest, has a TPAR of 0.9 and earns positive throughput. It uses only the bottleneck hours left once the other products have met their demand. Which response is most appropriate in the short run?",
      options: [
        "Stop M at once, as a TPAR below 1 means it loses money",
        "Move M to the top of the ranking",
        "Keep making M in the hours left and work on its TPAR",
        "Make M first, as low TPAR products need more time"
      ],
      answer: 2,
      wrong: { 0: "Stopping M saves no factory cost and leaves its hours idle, so it would lose M's throughput and cut profit.", 1: "Ranking is by throughput per hour; M earns least.", 3: "Making the lowest earner first would cut total throughput." },
      why: "Factory costs are largely fixed in the short run, and with no better use for its hours, M's throughput still adds to profit. A TPAR below 1 signals that M needs action on its price, materials or bottleneck time, not that it should stop at once.",
      rev: ['solve', 'fact']
    },
    {
      id: "b4b-14", o: "b4b", type: "num", marks: 2, diff: 2,
      stem: "Stanway Fabrics Co dyes and finishes cloth. Its dyeing vat is the bottleneck: it is available for 4,800 hours a year, and every other process has spare capacity. Its main product, Indigo, sells for $60 a roll, uses materials of $24 a roll and needs 0.25 hours in the vat. Labour and all other factory costs, which do not vary with output in the short term, total $540,000 a year. What is the throughput accounting ratio for Indigo? Give your answer to two decimal places.",
      answer: { value: 1.28, dp: 2, unit: "" },
      steps: [
        "Throughput per roll = $60 − $24 = $36; per vat hour = $36 ÷ 0.25 = $144.",
        "Total factory cost per vat hour = $540,000 ÷ 4,800 = $112.50.",
        "TPAR = $144 ÷ $112.50 = 1.28."
      ],
      why: "The TPAR compares the return per bottleneck hour (price less materials, per hour) with the factory cost per bottleneck hour. Above 1, Indigo earns more than it costs to run the factory for that time.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4d-14", o: "b4d", type: "mc", marks: 2, diff: 3,
      stem: "Kelso Engineering Co's laser cutter is its bottleneck, available for 2,000 hours a month. Its three products all pass through the cutter; materials are the only cost that varies with output. Alpha sells at $90 with materials of $30 and needs 0.5 cutter hours, with demand of 2,000 a month. Beta sells at $70, materials $20, 0.25 hours, demand 3,000. Gamma sells at $150, materials $60, 1.25 hours, demand 1,000. How many Gamma should Kelso make each month to maximise throughput?",
      options: ["1,000", "0", "200", "600"],
      answer: 2,
      wrong: { 0: "This ranks by throughput per unit (Gamma $90 is highest) instead of per bottleneck hour.", 1: "Gamma is ranked last, but the 250 hours left after Beta and Alpha should still be used on it.", 3: "This charges Alpha 0.25 hours a unit; Alpha needs 0.5 hours, so only 250 hours remain." },
      why: "Throughput per cutter hour: Beta $50 ÷ 0.25 = $200, Alpha $60 ÷ 0.5 = $120, Gamma $90 ÷ 1.25 = $72. Beta 750 hours, Alpha 1,000 hours, leaving 250 hours ÷ 1.25 = 200 Gamma.",
      rev: ["solve", "fact"]
    },
    {
      id: "b4a-15", o: "b4a", type: "match", marks: 2, diff: 2,
      stem: "Marlow Cartons Co has found that its printing press limits how many cartons it can sell. Its new operations manager, Jess, has read about the theory of constraints and wants to apply it. The other departments currently run flat out to keep their staff busy, and work in progress is piling up in front of the press. Are the following statements true or false?",
      rows: [
        "Every department should run at full capacity, whatever the press can handle.",
        "An hour lost at a department with spare capacity costs the business as much as an hour lost at the press.",
        "Building inventory ahead of the press is a sign of an efficient factory.",
        "Once the press is elevated, it remains the bottleneck for good."
      ],
      cols: ["True", "False"],
      answer: [1, 1, 1, 1],
      why: "All four are false. Other departments should work to the press's pace; an hour lost at a non-bottleneck costs nothing in throughput; inventory before the press is waste; and once the press is elevated, another resource usually becomes the constraint.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: [
    {
      id: "mtq-b4-01", area: "b", o: ["b4a", "b4b", "b4d"],
      scenario: "Kilnsey Pottery makes three products, all of which must be fired in its kiln. The kiln is the bottleneck and can run for 4,800 hours next year. All other resources have spare capacity. Kilnsey's factory costs other than materials (labour and overheads) are $384,000 a year and are treated as fixed. Sadia, the production manager, has gathered the data below.",
      table: { caption: "Kilnsey Pottery: products for next year", head: ["Product", "Price", "Material", "Kiln hours per unit", "Demand (units)"], rows: [["Vase", "$60", "$20", 0.4, "5,000"], ["Bowl", "$35", "$15", 0.25, "8,000"], ["Plate", "$22", "$10", 0.1, "12,000"]] },
      items: [
        {
          id: "mtq-b4-01-1", type: "num", marks: 2, diff: 2,
          stem: "What is the throughput accounting ratio of the Vase? Give your answer to two decimal places.",
          answer: { value: 1.25, dp: 2, unit: "" },
          steps: [
            "Return per kiln hour = ($60 − $20) ÷ 0.4 = $100.",
            "Cost per factory hour = $384,000 ÷ 4,800 = $80.",
            "TPAR = $100 ÷ $80 = 1.25."
          ],
          why: "TPAR is the throughput earned per kiln hour over the factory cost per kiln hour.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b4-01-2", type: "mr", marks: 2, diff: 1,
          stem: "Which TWO of the following are ways for Kilnsey to exploit the kiln, getting more output from its existing 4,800 hours?",
          options: [
            "Inspecting pots for cracks before they go into the kiln",
            "Buying a second kiln",
            "Keeping a small stock of glazed pots ready so the kiln never waits for work",
            "Servicing the kiln during its planned firing hours",
            "Cutting the price of Vases to raise demand"
          ],
          answer: [0, 2],
          wrong: { 1: "A second kiln adds capacity: that is elevating the constraint, not exploiting it.", 3: "Servicing during firing hours loses kiln time; it belongs outside them.", 4: "A price cut raises demand but gets no more output from the kiln." },
          why: "Exploiting means losing no kiln time: faulty pots are found before firing, so no kiln hours are wasted on them, and a buffer of work in front of the kiln stops it standing idle.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b4-01-3", type: "num", marks: 2, diff: 2,
          stem: "How many Bowls should Kilnsey make to maximise profit? Give your answer to the nearest whole unit.",
          answer: { value: 6400, dp: 0, unit: "units" },
          steps: [
            "Kiln hours for all demand: Vase 2,000 + Bowl 2,000 + Plate 1,200 = 5,200, above 4,800.",
            "Rank Plate ($120), Vase ($100), Bowl ($80).",
            "Plates 12,000 × 0.1 = 1,200 hours; Vases 5,000 × 0.4 = 2,000 hours; 1,600 hours left.",
            "Bowls = 1,600 ÷ 0.25 = 6,400 units."
          ],
          why: "The Bowl earns least per kiln hour, so it gets the hours left after Plates and Vases are made to demand.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b4-01-4", type: "mc", marks: 2, diff: 2,
          stem: "If Kilnsey could hire enough extra kiln time to meet the full demand for all three products, with no change in its factory costs, what would its profit be?",
          options: ["$88,000", "$120,000", "$504,000", "$460,000"],
          answer: 1,
          wrong: { 0: "This is the best profit with only the 4,800 kiln hours available, not with full demand met.", 2: "This is total throughput before the $384,000 of factory costs.", 3: "This deducts factory costs from sales revenue and leaves out materials." },
          why: "Throughput = 5,000 × $40 + 8,000 × $20 + 12,000 × $12 = $200,000 + $160,000 + $144,000 = $504,000. Profit = $504,000 − $384,000 = $120,000.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b4-01-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Kilnsey's situation true or false?",
          rows: [
            "The Bowl's TPAR is 1.00.",
            "An extra hour on a resource other than the kiln would raise Kilnsey's output.",
            "The glazing team should work flat out even if the kiln cannot keep up.",
            "Labour is deducted from price to find each product's throughput."
          ],
          cols: ["True", "False"],
          answer: [0, 1, 1, 1],
          why: "Bowl: ($35 − $15) ÷ 0.25 = $80 a kiln hour, and $384,000 ÷ 4,800 = $80, so its TPAR is 1.00. Other resources have spare capacity, so extra hours there add nothing while the kiln limits output. Non-bottlenecks work at the kiln's pace. Throughput deducts material only.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
