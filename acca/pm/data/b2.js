// ACCA PM part B2: Target costing. Original content (see acca/tools/FORMAT.md).
(window.ACCA_PM_DATA = window.ACCA_PM_DATA || {}).b2 = {
  lessons: {
    b2a: {
      cap: "Setting a target cost",
      tldr: "Target cost = the price the market will pay less the profit the business needs; the gap to the estimated cost must then be closed.",
      icon: "target",
      points: [
        { h: "Price first, cost second", t: "Cost-plus pricing starts from cost. **Target costing** starts from the **price customers will pay** and works back to the cost the product is allowed to have." },
        { h: "Step 1: target price", t: "Market research sets a **target price** for a product with the features customers want, often to win a planned **market share** against rivals' prices." },
        { h: "Step 2: target profit", t: "Deduct the **required profit**: a margin on price, a mark-up on cost, or a return on capital spread over expected units. If told to use **the higher of** two, work both and deduct the larger profit." },
        { h: "Target cost", t: "**Target cost = target price − target profit.** It is the most the product may cost if the business is to make its required profit at that price." },
        { h: "Margin or mark-up", t: "A **margin** is a share of price: target cost = price × (1 − margin). A **mark-up** is a share of cost: target cost = price ÷ (1 + mark-up)." },
        { h: "The cost gap", t: "Estimate what the product would cost as currently designed. **Target cost gap = estimated cost − target cost.** The gap must be closed before the product goes ahead." },
        { h: "Set early", t: "Most of a product's cost is **committed at the design stage**, so target costing is used **before** production starts, when design changes are still cheap." },
        { h: "Feed-forward control", t: "Target costing compares a **forecast** cost with the target **before** costs are incurred and changes the design until they meet: **feed-forward** control, not feedback on actual results." }
      ],
      visual: {
        kind: "flow", title: "The target costing process",
        steps: [
          { h: "Research the market", t: "Features customers want and the price they will pay" },
          { h: "Set the target price", t: "Often to win a planned market share" },
          { h: "Deduct required profit", t: "Margin, mark-up or return on capital" },
          { h: "Target cost", t: "The most the product may cost" },
          { h: "Find the gap", t: "Estimated cost less target cost" },
          { h: "Close the gap", t: "Redesign and cost reduction before launch" }
        ]
      },
      terms: [
        { t: "Target costing", d: "Setting the cost a product must not exceed, from a market-based price less the required profit, before the product is made." },
        { t: "Target price", d: "The price, set from market research, at which the business expects to sell the product." },
        { t: "Target cost", d: "The target price less the required profit per unit." },
        { t: "Target cost gap", d: "The amount by which the estimated cost of a product is above its target cost." },
        { t: "Margin", d: "Profit expressed as a percentage of the selling price." },
        { t: "Mark-up", d: "Profit expressed as a percentage of cost." }
      ],
      example: {
        scenario: "Ferring Ltd plans a garden heater. Research shows it will sell at $70. Ferring wants a margin of 35% of the selling price. As designed, the heater needs 3 kg of material at $6, 1.5 labour hours at $14 and overhead of $9.",
        steps: [
          "Target profit = 35% × $70 = $24.50.",
          "Target cost = $70 − $24.50 = $45.50 (or $70 × 0.65).",
          "Estimated cost = 3 × $6 + 1.5 × $14 + $9 = $18 + $21 + $9 = $48.",
          "Target cost gap = $48 − $45.50 = $2.50 a unit."
        ],
        answer: "Ferring must take $2.50 out of the heater's cost before launch, for example by redesign, or it will not earn its 35% margin at $70."
      },
      traps: [
        { wrong: "Target cost is cost plus a mark-up.", right: "That is cost-plus pricing; target costing goes from price to cost." },
        { wrong: "A 25% margin and a 25% mark-up give the same target cost.", right: "Margin: price × 0.75. Mark-up: price ÷ 1.25. They differ." },
        { wrong: "Raise the price to close the gap.", right: "The price is set by the market; the gap is closed by cutting cost." },
        { wrong: "Target costing starts once production is under way.", right: "It is used at design, when most costs are still to be committed." },
        { wrong: "Material cost = finished weight × price, even with a normal loss.", right: "Gross up the input: finished weight ÷ (1 − loss %). With a 4% loss, 2.4 kg needs 2.5 kg, not 2.4 × 1.04." },
        { wrong: "With 'the higher of' two profit targets, use the higher target cost.", right: "Use the higher profit, which gives the lower target cost." }
      ],
      check: {
        q: "A product will sell for $200 and the firm wants a margin of 40% of price. What is the target cost?",
        options: ["$80", "$120", "$142.86"],
        answer: 1,
        why: "Target cost = $200 × (1 − 0.40) = $120. $80 is the profit; $142.86 treats 40% as a mark-up on cost."
      }
    },
    b2b: {
      cap: "Targets in services",
      tldr: "Services are intangible, variable, perishable and made as they are used, so they are hard to define, cost and redesign to a target.",
      icon: "people",
      points: [
        { h: "Why it is harder", t: "Target costing grew in manufacturing, where a product has a **design**, a **bill of materials** and steps that can be costed and redesigned. Many services have none of these." },
        { h: "Intangibility", t: "A service has no physical form, so it is hard to **define exactly what is being costed** and what customers value in it, such as advice or care." },
        { h: "Variability", t: "Each delivery differs with the staff, the customer and the day. With **no standard unit**, a standard or target cost per service is hard to set." },
        { h: "Simultaneity", t: "A service is produced and used **at the same time**, so it cannot be inspected or improved before the customer receives it, and redesign is tested on real customers." },
        { h: "Perishability", t: "A service **cannot be stored**: an empty seat or an idle hour is lost. Costs are mostly the fixed cost of **capacity** and staff, not of each unit." },
        { h: "Cost structure", t: "Service costs are mostly **labour and overhead**, with little material, so the usual levers (cheaper components, fewer parts) do not apply. Some services, such as public ones, have **no market price** to start from." },
        { h: "It can still work", t: "Firms with **standardised services** (a fixed-price car service, a budget hotel room) can define the unit, find a market price and design processes to a target cost." }
      ],
      visual: {
        kind: "compare", title: "Why services resist target costing",
        cols: ["What it means", "Problem for target costing"],
        rows: [
          { h: "Intangible", cells: ["No physical form", "Hard to define what is costed"] },
          { h: "Variable", cells: ["Each delivery differs", "No standard unit to cost"] },
          { h: "Simultaneous", cells: ["Made as it is used", "Cannot be checked before delivery"] },
          { h: "Perishable", cells: ["Cannot be stored", "Costs are capacity, not units"] },
          { h: "No ownership", cells: ["Customer buys access, not a thing", "Value lies in experience"] }
        ]
      },
      terms: [
        { t: "Intangibility", d: "A feature of services: they have no physical form and cannot be touched or stored." },
        { t: "Variability", d: "A feature of services: their quality and content differ each time they are delivered (also called heterogeneity)." },
        { t: "Simultaneity", d: "A feature of services: they are produced and used at the same time (also called inseparability)." },
        { t: "Perishability", d: "A feature of services: capacity not used at the time is lost and cannot be kept for later." }
      ],
      example: {
        scenario: "Ellery Consulting wants a target cost for a business advice assignment. Each assignment differs with the client; partners decide the work as they go; most cost is staff time and office overhead.",
        steps: [
          "Intangible: the 'product' is advice, so the features clients pay for are hard to pin down.",
          "Variable: each assignment differs, so there is no standard unit to cost.",
          "Simultaneous: the work is done with the client, so it cannot be redesigned and tested first.",
          "Cost structure: mostly salaries and overhead, so cheaper components are not an option.",
          "A way forward: define standard packages (a fixed-scope review) and set a target cost for each."
        ],
        answer: "Target costing is hard for Ellery's bespoke work, but it could work for standard, fixed-scope packages."
      },
      traps: [
        { wrong: "Target costing cannot be used in any service.", right: "It is harder, but standardised services can define a unit, a price and a target cost." },
        { wrong: "Services are harder because they have no costs.", right: "They have costs, mostly labour and overhead; the problem is defining and standardising the unit." },
        { wrong: "Perishability means services spoil like food.", right: "It means capacity not used at the time is lost." },
        { wrong: "The main levers are cheaper materials.", right: "Services have little material; savings come from staff time and processes." }
      ],
      check: {
        q: "A theatre cannot sell tonight's empty seats tomorrow. Which feature of services is this?",
        options: ["Intangibility", "Perishability", "Variability"],
        answer: 1,
        why: "A service cannot be stored: capacity not used at the time is lost, which is perishability."
      }
    },
    b2c: {
      cap: "Closing the gap",
      tldr: "A target cost gap is closed by redesign and cost reduction that keep what customers value, not by raising the price.",
      icon: "arrows",
      points: [
        { h: "Value engineering", t: "**Value engineering** redesigns the product and its process before production to remove cost without losing the functions customers value. **Value analysis** does the same for products already made." },
        { h: "Fewer, common parts", t: "**Reduce the number of components** and use **standard parts** shared with other products: fewer parts to buy, store, handle and assemble, and bigger orders." },
        { h: "Cheaper inputs", t: "Use **cheaper materials** or **negotiate with suppliers**, involving them early in the design, as long as quality customers value is kept." },
        { h: "Process and labour", t: "**Automate**, improve methods, use **learning** effects and **cut waste**; remove **non-value-adding** activities such as extra handling, storage and inspection." },
        { h: "Drop unvalued features", t: "**Remove features customers do not value** and would not pay for. Features they do value must stay, or the target price falls." },
        { h: "Outsource or scale", t: "**Buy in** parts or processes others make more cheaply, and gain **economies of scale** from higher volumes." },
        { h: "Cross-functional teams", t: "Gaps are closed by **teams** from design, production, purchasing, marketing and finance, often with suppliers, because cost is decided across functions." },
        { h: "What not to do", t: "Raising the price defeats the target price. Cutting the margin or valued quality only hides the gap. If it cannot be closed, the product may be **dropped or redesigned**." }
      ],
      visual: {
        kind: "compare", title: "Ways to close a target cost gap",
        cols: ["Action", "Keep in mind"],
        rows: [
          { h: "Value engineering", cells: ["Redesign before production", "Keep functions customers value"] },
          { h: "Fewer components", cells: ["Simpler design, standard parts", "Less buying and assembly"] },
          { h: "Suppliers", cells: ["Cheaper materials, better terms", "Quality must not fall"] },
          { h: "Process", cells: ["Automate, cut waste and handling", "Remove non-value-adding work"] },
          { h: "Features", cells: ["Remove what customers ignore", "Valued features stay"] },
          { h: "Not the answer", cells: ["Raising the price", "The market sets the price"] }
        ]
      },
      terms: [
        { t: "Value engineering", d: "Redesigning a product and its production before it is made, to cut cost while keeping the functions customers value." },
        { t: "Value analysis", d: "Examining an existing product to cut its cost while keeping its value to customers." },
        { t: "Standard component", d: "A part used in several products, which cuts design, buying and storage costs." },
        { t: "Kaizen costing", d: "Making small, continuous cost reductions once a product is in production." }
      ],
      example: {
        scenario: "Ruthen Ltd's new kettle has a target cost of $40 and an estimated cost of $47. Value engineering finds a cheaper casing saving $3.50 of material, and a simpler assembly that saves 0.25 labour hours at $16 an hour.",
        steps: [
          "Gap before action = $47 − $40 = $7.",
          "Material saving = $3.50.",
          "Labour saving = 0.25 × $16 = $4.",
          "Revised estimated cost = $47 − $3.50 − $4 = $39.50.",
          "$39.50 is $0.50 below the $40 target, so the gap is closed."
        ],
        answer: "The two design changes save $7.50 a kettle, closing the $7 gap with $0.50 to spare, as long as customers still value the new casing."
      },
      traps: [
        { wrong: "Raise the price until the gap closes.", right: "The price comes from the market; raising it loses the sales the target was set for." },
        { wrong: "Use the cheapest materials whatever the result.", right: "Quality and features customers value must be kept." },
        { wrong: "Accept a lower margin as the usual answer.", right: "That leaves the cost too high; the aim is to cut cost to the target." },
        { wrong: "Cost reduction ends when the product is launched.", right: "Kaizen costing keeps cutting cost during production." }
      ],
      check: {
        q: "Which action closes a target cost gap in the way target costing intends?",
        options: ["Raising the target price by the gap", "Using fewer, standard components", "Lowering the required profit margin"],
        answer: 1,
        why: "Fewer, standard parts cut the cost of buying, storing and assembling, closing the gap without changing the market price or the margin."
      }
    }
  },
  questions: [
    // b2a: working out a target cost
    {
      id: "b2a-01", o: "b2a", type: "num", marks: 2, diff: 1,
      stem: "Selwick Ltd expects to sell a new lamp for $120. It requires a profit margin of 30% of the selling price. What is the target cost of the lamp? Give your answer to the nearest $.",
      answer: { value: 84, dp: 0, unit: "$" },
      steps: [
        "Target profit = 30% × $120 = $36.",
        "Target cost = $120 − $36 = $84."
      ],
      why: "Target cost is the target price less the required profit; a margin is a share of the selling price, so target cost = $120 × 0.70.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2a-02", o: "b2a", type: "mc", marks: 2, diff: 2,
      stem: "Brinley Ltd will sell a new chair for $90. It requires a mark-up of 25% on cost. What is the target cost of the chair?",
      options: ["$67.50", "$72.00", "$112.50", "$90.00"],
      answer: 1,
      wrong: { 0: "This treats 25% as a margin on price: $90 × 0.75.", 2: "This adds 25% to the price instead of taking the profit out of it.", 3: "This is the target price; the required profit has not been deducted." },
      why: "With a mark-up, price = cost × 1.25, so target cost = $90 ÷ 1.25 = $72. The profit of $18 is 25% of $72.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2a-03", o: "b2a", type: "num", marks: 2, diff: 2,
      stem: "Amberly Ltd plans a new toaster with a target price of $60 and a required margin of 20% of the selling price. Its estimated cost as currently designed is $55.20. What is the target cost gap per unit? Give your answer to two decimal places.",
      answer: { value: 7.2, dp: 2, unit: "$" },
      steps: [
        "Target cost = $60 × (1 − 0.20) = $48.00.",
        "Target cost gap = estimated cost − target cost = $55.20 − $48.00 = $7.20."
      ],
      why: "The gap is how far the estimated cost exceeds the target cost, which is the price less the required margin.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2a-04", o: "b2a", type: "mc", marks: 2, diff: 2,
      stem: "A rival sells a similar product for $50. Hendry Ltd will price its product 10% below the rival to win market share, and requires a margin of 20% of its selling price. What is Hendry's target cost?",
      options: ["$40.00", "$37.50", "$45.00", "$36.00"],
      answer: 3,
      wrong: { 0: "This takes 20% off the rival's price and ignores Hendry's 10% price cut.", 1: "This treats the 20% as a mark-up on cost: $45 ÷ 1.2.", 2: "This is Hendry's target price, with no profit deducted." },
      why: "Target price = $50 × 0.90 = $45. Target cost = $45 × (1 − 0.20) = $36.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2a-05", o: "b2a", type: "num", marks: 2, diff: 3,
      stem: "Corby Ltd will invest $3,000,000 to make a new product and requires an annual return of 12% on that investment. It expects to sell 40,000 units a year at $50 each. What is the target cost per unit? Give your answer to the nearest $.",
      answer: { value: 41, dp: 0, unit: "$" },
      steps: [
        "Required annual profit = 12% × $3,000,000 = $360,000.",
        "Required profit per unit = $360,000 ÷ 40,000 = $9.",
        "Target cost = $50 − $9 = $41."
      ],
      why: "When the required profit is a return on capital, it is turned into a profit per unit by dividing by expected volume, then taken from the target price.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2a-06", o: "b2a", type: "num", marks: 2, diff: 2,
      stem: "Ferring Ltd plans a heater with a target price of $70 and a required margin of 35% of price. Using the estimated cost data below, what is the target cost gap per heater? Give your answer to two decimal places.",
      table: { caption: "Ferring Ltd: estimated cost per heater", head: ["Cost", "Quantity", "Price"], rows: [["Material", "3 kg", "$6 a kg"], ["Labour", "1.5 hours", "$14 an hour"], ["Overhead", "", "$9 a unit"]] },
      answer: { value: 2.5, dp: 2, unit: "$" },
      steps: [
        "Estimated cost = 3 × $6 + 1.5 × $14 + $9 = $18 + $21 + $9 = $48.00.",
        "Target cost = $70 × 0.65 = $45.50.",
        "Gap = $48.00 − $45.50 = $2.50."
      ],
      why: "The estimated cost from the current design is compared with the price less the 35% margin; the difference is the gap to close.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2a-07", o: "b2a", type: "mc", marks: 2, diff: 2,
      stem: "Larchmont Hotels sets a target price of $150 a night for a new budget room, and requires a margin of 40% of price. What is the target cost of a room night?",
      options: ["$107.14", "$60.00", "$90.00", "$210.00"],
      answer: 2,
      wrong: { 0: "This treats 40% as a mark-up on cost: $150 ÷ 1.4.", 1: "This is the target profit, not the cost.", 3: "This adds the margin to the price instead of deducting it." },
      why: "Target cost = target price × (1 − margin) = $150 × 0.60 = $90.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2a-08", o: "b2a", type: "mc", marks: 2, diff: 1,
      stem: "Under target costing, the target cost of a product is ________. Which words correctly complete this sentence?",
      options: [
        "its estimated cost plus a required mark-up",
        "the target price less the required profit",
        "the lowest cost any competitor achieves",
        "its actual cost once production has settled"
      ],
      answer: 1,
      wrong: { 0: "Cost plus a mark-up gives a cost-plus price, not a target cost.", 2: "Rivals' costs are usually unknown; the target comes from price less profit.", 3: "The target is set before production, from the market price." },
      why: "Target costing starts from a market-based target price and deducts the profit the business needs, giving the most the product may cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2a-09", o: "b2a", type: "mc", marks: 2, diff: 2,
      stem: "Owain, finance manager at Lyddon Ltd, is introducing target costing for a new range. What should be his starting point?",
      options: [
        "The current cost of making similar products",
        "Research into the price customers will pay",
        "The overhead absorption rate for the new factory",
        "The required profit as a percentage of cost"
      ],
      answer: 1,
      wrong: { 0: "Starting from current cost is the cost-plus approach target costing replaces.", 2: "Absorption rates feed the estimated cost, which comes later.", 3: "The required profit is deducted from the target price, so the price must come first." },
      why: "Target costing is market-led: research sets the features and target price, the required profit comes off it, and only then is the estimated cost compared.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2a-10", o: "b2a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about target costing true or false?",
      rows: [
        "The target cost is set before the product is designed in detail.",
        "The selling price is worked out by adding a mark-up to the target cost.",
        "A product may be dropped if its target cost gap cannot be closed.",
        "Most of a product's life cost is committed at the design stage."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "The target comes before detailed design, as most cost is committed there. The price comes from the market, not from cost. If the gap cannot be closed, the business may not go ahead.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2a-11", o: "b2a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are features of target costing?",
      options: [
        "The selling price is set by adding a mark-up to full cost",
        "The required profit is deducted from a market-based price",
        "Any target cost gap is passed on to customers in a higher price",
        "Costs are planned and managed from the design stage",
        "The target cost is revised up to meet the estimated cost"
      ],
      answer: [1, 3],
      wrong: { 0: "This is cost-plus pricing, the opposite approach.", 2: "The market sets the price; the gap must be closed by cutting cost.", 4: "Moving the target to fit the estimate defeats the purpose." },
      why: "Target costing works back from the market price to an allowed cost, and manages cost while the product is still being designed, when most of it is decided.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2a-12", o: "b2a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) For the same price, a 25% margin gives a lower target cost than a 25% mark-up. (2) A target cost gap is the amount by which the target cost is above the estimated cost. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is the wrong way round: the gap is the amount by which the estimated cost is above the target cost.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: price × 0.75 is less than price ÷ 1.25." },
      why: "At a $100 price, a 25% margin gives $75 and a 25% mark-up gives $80, so statement 1 holds. The gap is how far the estimated cost is above the target cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2a-13", o: "b2a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a step in setting a target cost?",
      options: [
        "Researching the price customers will pay",
        "Deducting the required profit from the target price",
        "Comparing the estimated cost with the target cost",
        "Setting the price as cost plus a mark-up"
      ],
      answer: 3,
      wrong: { 0: "The target price from market research is the first step.", 1: "Deducting the required profit gives the target cost.", 2: "The comparison shows the gap to be closed." },
      why: "Setting a price by marking up cost is cost-plus pricing. Target costing reverses it: price first, then profit, then the allowed cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2a-14", o: "b2a", type: "mc", marks: 2, diff: 3,
      stem: "Petra at Welbeck Ltd finds that a new product's estimated cost is $4 above its target cost. Her manager suggests raising the target price by $4 so the figures agree. What is the main problem with this?",
      options: [
        "Customers would buy fewer at the higher price",
        "The required margin would then be too high",
        "The estimated cost would rise by the same amount",
        "The target cost gap would double"
      ],
      answer: 0,
      wrong: { 1: "A higher price would raise the profit made, but the real issue is lost sales at that price.", 2: "Estimated cost depends on design and inputs, not on the price set.", 3: "The cost does not change, so the gap on paper would disappear, not double." },
      why: "The target price reflects what customers will pay for the planned volume. Raising it hides the gap but loses the sales the plan depends on; the cost must come down instead.",
      rev: ["solve", "fact"]
    },

    // b2b: target costing in services
    {
      id: "b2b-01", o: "b2b", type: "mc", marks: 2, diff: 1,
      stem: "Morven Physiotherapy finds that every treatment session differs with the patient and the therapist, so no two are the same. Which feature of services makes target costing hard here?",
      options: ["Perishability", "Variability", "Intangibility", "No transfer of ownership"],
      answer: 1,
      wrong: { 0: "Perishability is about capacity that cannot be stored, not sessions that differ.", 2: "Intangibility is having no physical form; the point here is that each session differs.", 3: "The patient owns nothing afterwards, but that is not what makes each session different." },
      why: "Variability means each delivery differs, so there is no standard unit for which a standard or target cost can be set.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2b-02", o: "b2b", type: "mc", marks: 2, diff: 2,
      stem: "Kesteven Coaches cannot sell an empty seat on today's journey tomorrow, and most of its costs are drivers, vehicles and fuel that do not change with the number of passengers. Which feature of services does this show?",
      options: ["Simultaneity", "Intangibility", "Perishability", "Variability"],
      answer: 2,
      wrong: { 0: "Simultaneity is producing and using the service at the same time; here the point is lost capacity.", 1: "Intangibility is having no physical form, not losing unused capacity.", 3: "Variability is each journey being different, which the case does not stress." },
      why: "Perishable capacity is lost if not used at the time, so costs are those of the capacity, not of each unit sold, which makes a cost per unit hard to target.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2b-03", o: "b2b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following explain why target costing is harder to use in a service business than in manufacturing?",
      options: [
        "Services have no costs that can be controlled",
        "It is hard to define exactly what the unit of service is",
        "Service businesses never face competition on price",
        "Most cost is labour and overhead, with few components to redesign",
        "Market research cannot be carried out for services"
      ],
      answer: [1, 3],
      wrong: { 0: "Services have costs, mostly staff and overhead, and many can be managed.", 2: "Many services, such as hotels and airlines, compete hard on price.", 4: "Service customers can be surveyed like any others." },
      why: "Intangible, variable services are hard to define as a unit to cost, and with little material cost the usual levers, such as fewer or cheaper parts, are not available.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2b-04", o: "b2b", type: "match", marks: 2, diff: 2,
      stem: "Match each situation with the feature of services it shows.",
      rows: [
        "A haircut is given and received at the same time.",
        "An unused hour of a lawyer's time cannot be saved for later.",
        "Advice has no physical form to inspect.",
        "Two guests at the same hotel have quite different stays."
      ],
      cols: ["Intangibility", "Variability", "Simultaneity", "Perishability"],
      answer: [2, 3, 0, 1],
      why: "Made and used together is simultaneity; lost capacity is perishability; no physical form is intangibility; each delivery differing is variability.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2b-05", o: "b2b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following services is LEAST affected by the usual problems of applying target costing to services?",
      options: [
        "Bespoke legal advice for each client",
        "A fixed-price standard car service",
        "A tailored executive coaching programme",
        "Care for patients with complex needs"
      ],
      answer: 1,
      wrong: { 0: "Bespoke advice is intangible and differs by client, the hardest case.", 2: "A tailored programme varies with each person, so there is no standard unit.", 3: "Complex care varies with each patient and is hard to define." },
      why: "A standard car service has a defined content, a market price and repeatable steps, so a target cost can be set and the process designed to meet it.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2b-06", o: "b2b", type: "mc", marks: 2, diff: 1,
      stem: "A service is produced and consumed at the same time, so it cannot be checked before the customer receives it. This feature is known as ________. Which word correctly completes this sentence?",
      options: ["perishability", "variability", "intangibility", "simultaneity"],
      answer: 3,
      wrong: { 0: "Perishability is about unused capacity being lost.", 1: "Variability is about each delivery differing.", 2: "Intangibility is about having no physical form." },
      why: "Simultaneity (also called inseparability) means making and using happen together, so quality cannot be inspected or the design tested before delivery.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2b-07", o: "b2b", type: "mc", marks: 2, diff: 3,
      stem: "Dunmore Council wants to apply target costing to its home-care service for elderly residents. Apart from the features of services in general, what problem is most specific to this public service?",
      options: [
        "It has no market price to start from",
        "Its staff costs are all variable",
        "It uses large amounts of raw material",
        "It has only one customer each year"
      ],
      answer: 0,
      wrong: { 1: "Care staff costs are largely fixed for the capacity provided, and this is no special obstacle.", 2: "Home care uses little material; its cost is mostly staff time.", 3: "The service has many residents as users." },
      why: "Target costing starts from the price customers will pay. A free or subsidised public service has no market price, so the target must come from a budget or a benchmark instead.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2b-08", o: "b2b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about target costing in services true or false?",
      rows: [
        "Target costing can work for a highly standardised service.",
        "Service costs are mostly direct materials, so the main lever is cheaper materials.",
        "Variability makes it hard to set a standard cost per unit of service.",
        "Because services are perishable, capacity not used at the time is lost."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "A standard service can be defined and priced. Service costs are mostly labour and overhead, not materials. Variability removes the standard unit. Perishability means unused capacity cannot be stored for later.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2b-09", o: "b2b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Intangibility makes it hard to define the features of a service that customers value. (2) Target costing cannot be applied to any service. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: standardised services can use target costing.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: with no physical form, the valued features are hard to pin down." },
      why: "Intangibility does make a service hard to define and cost, but services with a defined, repeatable content can still set and meet a target cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2b-10", o: "b2b", type: "mr", marks: 2, diff: 2,
      stem: "Halloran Accountants wants to make target costing workable for its tax return service. Which TWO steps would help most?",
      options: [
        "Offer a fixed-scope return package at a stated price",
        "Tailor every return fully to each client's wishes",
        "Map the standard steps and staff time a return needs",
        "Stop recording staff time on client work",
        "Price each return only after the work is done"
      ],
      answer: [0, 2],
      wrong: { 1: "Full tailoring increases variability, the very problem to overcome.", 3: "Without time records the main cost of the service cannot be measured.", 4: "Pricing after the event gives no target price to work back from." },
      why: "A defined package gives a unit and a market price; mapping its steps and time gives an estimated cost that can be compared with the target and reduced.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2b-11", o: "b2b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a reason why target costing is harder in services?",
      options: [
        "Each delivery of the service may differ",
        "Unused capacity cannot be stored",
        "The service is made as it is consumed",
        "Services cannot have a market price"
      ],
      answer: 3,
      wrong: { 0: "Variability is a genuine reason: no standard unit.", 1: "Perishability is a genuine reason: costs are capacity costs.", 2: "Simultaneity is a genuine reason: no checking before delivery." },
      why: "Most services have market prices (hotel rooms, haircuts, flights). Some public services lack one, but services in general can be priced.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2b-12", o: "b2b", type: "mc", marks: 2, diff: 3,
      stem: "Aldous runs a cleaning firm. He says target costing will be easy because his service needs no design. His adviser disagrees. Which point best supports the adviser?",
      options: [
        "Cleaning has no costs that are worth trying to control",
        "The firm faces no competitors at all on its prices",
        "Each site differs, so a standard job is hard to define",
        "Cleaning materials are by far the largest cost he has"
      ],
      answer: 2,
      wrong: { 0: "Staff time is a large, controllable cost.", 1: "Cleaning is a competitive, price-sensitive market.", 3: "Labour, not materials, is the main cost of cleaning." },
      why: "Variability and simultaneity mean each job differs and is delivered as it is used, so defining and costing a standard unit to target is the real difficulty.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2b-13", o: "b2b", type: "mc", marks: 2, diff: 2,
      stem: "Pollard Eye Clinic wants to apply target costing to its routine eye test, but each optician runs the test differently. Which change would help most?",
      options: [
        "Letting each optician keep their own method",
        "Pricing each test after it has been carried out",
        "Recording only the clinic's total annual cost",
        "Defining a standard test with set steps and times"
      ],
      answer: 3,
      wrong: { 0: "Different methods keep the variability that makes a unit cost hard to set.", 1: "Pricing after the event gives no target price to work back from.", 2: "A total annual cost cannot show the cost of one test." },
      why: "A standard test with defined steps and times reduces variability, so the service has a unit whose cost can be estimated and compared with a target cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2b-14", o: "b2b", type: "mr", marks: 2, diff: 2,
      stem: "Skylane, a budget airline, uses target costing for its seats. Which TWO features of its service make target costing easier than for most services?",
      options: [
        "Its seats and routes are standard and repeated every day",
        "Every flight is designed afresh for each passenger",
        "Rivals publish fares, giving a clear market price",
        "It faces no competition on any route",
        "Its costs are almost all raw materials"
      ],
      answer: [0, 2],
      wrong: { 1: "Flights are standard, not bespoke; bespoke design would make target costing harder.", 3: "Budget airlines compete hard on price.", 4: "Airline costs are mostly fuel, staff, aircraft and airport charges, not raw materials." },
      why: "A standard, repeated service gives a clear unit to cost, and published rival fares give the market price from which a target cost is worked back.",
      rev: ["solve", "fact"]
    },

    // b2c: closing a target cost gap
    {
      id: "b2c-01", o: "b2c", type: "num", marks: 2, diff: 2,
      stem: "Ruthen Ltd's new kettle has a target cost of $40.00 and an estimated cost of $47.00. Value engineering saves $3.50 of material and 0.25 labour hours at $16 an hour per kettle. By how much will the revised estimated cost be below the target cost? Give your answer to two decimal places.",
      answer: { value: 0.5, dp: 2, unit: "$" },
      steps: [
        "Labour saving = 0.25 × $16 = $4.00.",
        "Revised estimated cost = $47.00 − $3.50 − $4.00 = $39.50.",
        "Below target by $40.00 − $39.50 = $0.50."
      ],
      why: "The savings of $7.50 exceed the $7 gap, so the revised cost sits $0.50 below the target.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2c-02", o: "b2c", type: "mc", marks: 2, diff: 2,
      stem: "Pelham Ltd's new speaker has an estimated cost of $80 and a target cost of $68. By what percentage must its estimated cost be reduced to meet the target?",
      options: ["17.6%", "12.0%", "15.0%", "85.0%"],
      answer: 2,
      wrong: { 0: "This divides the $12 gap by the target cost, not by the cost being reduced.", 1: "This reads the $12 gap as a percentage.", 3: "This is the target cost as a percentage of the estimated cost." },
      why: "The gap is $80 − $68 = $12; as a share of the current estimated cost, $12 ÷ $80 = 15.0%.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2c-03", o: "b2c", type: "num", marks: 2, diff: 2,
      stem: "Otterby Ltd's product uses 20 components at an average cost of $1.50 each. A redesign would use 16 standard components at an average of $1.40 each. What is the saving in component cost per unit? Give your answer to two decimal places.",
      answer: { value: 7.6, dp: 2, unit: "$" },
      steps: [
        "Current cost = 20 × $1.50 = $30.00.",
        "Redesigned cost = 16 × $1.40 = $22.40.",
        "Saving = $30.00 − $22.40 = $7.60."
      ],
      why: "Fewer, standard parts cut both the number bought and their price, two common ways of closing a target cost gap.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2c-04", o: "b2c", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are ways of closing a target cost gap that target costing intends?",
      options: [
        "Raising the target price to cover the estimated cost",
        "Redesigning the product to use fewer components",
        "Lowering the required profit margin until the gap disappears",
        "Removing features customers do not value",
        "Using the cheapest material whatever its quality"
      ],
      answer: [1, 3],
      wrong: { 0: "The target price comes from the market; raising it loses sales.", 2: "This only moves the target; the cost stays too high.", 4: "Quality customers value must be kept, or the target price cannot be achieved." },
      why: "The gap is closed by taking cost out of the product without losing what customers pay for: simpler designs and dropping unvalued features both do this.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2c-05", o: "b2c", type: "mc", marks: 2, diff: 1,
      stem: "Redesigning a product before production to remove cost without losing the functions customers value is known as ________. Which words correctly complete this sentence?",
      options: ["value engineering", "kaizen costing", "cost-plus pricing", "value analysis"],
      answer: 0,
      wrong: { 1: "Kaizen costing makes small cost cuts once production has started.", 2: "Cost-plus pricing sets a price from cost; it removes no cost.", 3: "Value analysis applies the same idea to products already in production." },
      why: "Value engineering works at the design stage, where most cost is committed, keeping valued functions and removing cost that adds nothing for customers.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2c-06", o: "b2c", type: "mc", marks: 2, diff: 2,
      stem: "Imran leads a target costing team at Varley Ltd. Which team make-up is most likely to close a gap on a new product?",
      options: [
        "Finance staff only, as cost is a matter for finance alone",
        "Design engineers only, as they decide what the product is",
        "Sales staff only, as they know the price customers will pay",
        "A mix of functions, working with key suppliers"
      ],
      answer: 3,
      wrong: { 0: "Finance measures cost but does not decide the design, process or inputs.", 1: "Engineers alone may miss purchasing savings and what customers value.", 2: "Sales know the price but not how to take cost out." },
      why: "Cost is decided across design, production and buying, and features must stay valued by customers, so cross-functional teams with suppliers close gaps best.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2c-07", o: "b2c", type: "match", marks: 2, diff: 2,
      stem: "Are the following actions consistent with closing a target cost gap?",
      rows: [
        "Asking a supplier to help redesign a part so it costs less to make",
        "Cutting a feature that customers say they value most",
        "Removing an inspection step that adds no value",
        "Outsourcing a part to a firm that makes it more cheaply"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 0],
      why: "Supplier involvement, removing non-value-adding steps and cheaper outside supply all cut cost. Cutting a feature customers value would lower the price they will pay.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2c-08", o: "b2c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Using standard components shared with other products can help close a target cost gap. (2) Once a product is launched, no further cost reduction is expected. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: kaizen costing continues to cut cost during production.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: shared parts cut design, buying and storage costs." },
      why: "Standard parts reduce cost through larger orders and less handling. Cost reduction continues after launch through kaizen costing and value analysis.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2c-09", o: "b2c", type: "mc", marks: 2, diff: 3,
      stem: "Selma, at Grantby Ltd, has a $6 target cost gap on a bicycle. She proposes a cheaper frame metal that saves $7 but is heavier, and customer research shows riders value a light frame. What is the best assessment?",
      options: [
        "Adopt it: the saving exceeds the gap",
        "Only adopt it if riders still pay the target price",
        "Adopt it and raise the price to reflect the better margin",
        "Reject it because any change to materials is outside target costing"
      ],
      answer: 1,
      wrong: { 0: "Closing the gap on paper is no good if the target price can no longer be achieved.", 2: "A heavier frame is less valued, so a higher price is even less likely.", 3: "Cheaper materials are a normal lever when quality valued by customers is kept." },
      why: "Target costing cuts cost while keeping what customers value. If weight matters to riders, the heavier frame lowers the price they will pay, so the gap is not truly closed.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2c-10", o: "b2c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following would NOT help Thornley Ltd close the target cost gap on a new washing machine?",
      options: [
        "Using automation to cut assembly time",
        "Negotiating better prices for bulk orders of parts",
        "Removing double handling of parts in the factory",
        "Adding a feature customers have not asked for"
      ],
      answer: 3,
      wrong: { 0: "Less assembly time cuts labour cost.", 1: "Lower input prices cut material cost.", 2: "Removing non-value-adding handling cuts cost." },
      why: "An unrequested feature adds cost customers will not pay for, widening the gap rather than closing it.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2c-11", o: "b2c", type: "mc", marks: 2, diff: 3,
      stem: "Pruett Ltd's best efforts still leave a target cost gap of $3 a unit on a new product, and further savings would cut quality customers value. What should it consider?",
      options: [
        "Launching anyway and hoping costs fall",
        "Cutting quality further to close the gap",
        "Whether to drop or rethink the product",
        "Charging $3 more than the target price"
      ],
      answer: 2,
      wrong: { 0: "Launching knowing the required profit will not be earned ignores the purpose of the target.", 1: "Lower valued quality would lower the price customers pay.", 3: "The market will not pay above the target price for the planned volume." },
      why: "If the gap cannot be closed without losing value, the product will not earn its required return; the business should reconsider or abandon it before costs are committed.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2c-12", o: "b2c", type: "match", marks: 2, diff: 1,
      stem: "For each technique, say whether it is used mainly before production starts or once production is under way.",
      rows: ["Value engineering", "Kaizen costing", "Value analysis", "Setting the target cost"],
      cols: ["Before production", "During production"],
      answer: [0, 1, 1, 0],
      why: "Value engineering and the target cost belong to design, before production. Kaizen costing and value analysis cut cost on products already being made.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2c-13", o: "b2c", type: "num", marks: 2, diff: 3,
      stem: "Loxley Ltd's new lamp has a target cost of $32. Its estimated cost includes 2 hours of labour at $12 an hour; the rest of the estimated cost is $11. A redesign would cut labour time by 10%. What target cost gap per lamp would remain after the redesign? Give your answer to two decimal places.",
      answer: { value: 0.6, dp: 2, unit: "$" },
      steps: [
        "Estimated cost now = 2 × $12 + $11 = $35.00, a gap of $3.00.",
        "Revised labour time = 2 × 0.90 = 1.8 hours; labour cost = 1.8 × $12 = $21.60.",
        "Revised estimated cost = $21.60 + $11 = $32.60.",
        "Remaining gap = $32.60 − $32.00 = $0.60."
      ],
      why: "The redesign saves 0.2 hours × $12 = $2.40, which closes most but not all of the $3.00 gap; further savings of $0.60 are still needed.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2a-15", o: "b2a", type: "num", marks: 2, diff: 2,
      stem: "Halsey Audio Co plans a wireless speaker. Market research shows it would win the share of the market Halsey wants at a price of $180, close to the leading rivals' prices. Halsey's policy is that every new product must earn the higher of a 25% mark-up on cost and a 16% annual return on the capital it uses. The speaker needs capital of $2.5 million, and sales are expected to be 20,000 units a year. What is the target cost per speaker? Give your answer to two decimal places.",
      answer: { value: 144, dp: 2, unit: "$" },
      steps: [
        "Mark-up: target cost = $180 ÷ 1.25 = $144.00, a profit of $36.00 a unit.",
        "Return on capital: 16% × $2,500,000 = $400,000 a year ÷ 20,000 units = $20.00 a unit.",
        "The higher profit is $36.00, so target cost = $180 − $36 = $144.00."
      ],
      why: "With 'the higher of' two targets, work out both profits and deduct the larger one. Here the 25% mark-up asks more than the return on capital, so it sets the target cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2a-16", o: "b2a", type: "mc", marks: 2, diff: 3,
      stem: "Wexcombe Tools Co is designing a cordless drill to sell at $95, the price its research shows the market will pay. The board requires each new product to earn the higher of a 10% margin on the selling price and a 20% annual return on the capital invested in it. The drill needs capital of $1.8 million, and expected sales are 30,000 drills a year. The design team has asked for the target cost before it chooses components. What is the target cost per drill?",
      options: ["$85.50", "$86.36", "$73.50", "$83.00"],
      answer: 3,
      wrong: { 0: "This uses the margin ($9.50), the lower of the two profits.", 1: "This treats the 10% as a mark-up on cost ($95 ÷ 1.1) and also uses the lower profit.", 2: "This deducts both profits ($9.50 and $12.00); only the higher one is required." },
      why: "Margin: 10% × $95 = $9.50. Return: 20% × $1,800,000 = $360,000 ÷ 30,000 = $12.00. The higher profit is $12.00, so target cost = $95 − $12 = $83.00.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2a-17", o: "b2a", type: "num", marks: 2, diff: 3,
      stem: "Pentire Candles Co plans a scented candle to sell at $24, and wants a margin of 30% of the selling price. Each candle contains 0.36 kg of finished wax. In pouring and trimming, 10% of the wax put into the process is lost; this is a normal loss. Wax costs $8 per kg of input. All other costs of the candle, including the jar, wick, labour and overhead, are estimated at $14.20. What is the target cost gap per candle? Give your answer to two decimal places.",
      answer: { value: 0.6, dp: 2, unit: "$" },
      steps: [
        "Target cost = $24 × (1 − 0.30) = $16.80.",
        "Wax input = 0.36 kg ÷ 0.90 = 0.40 kg; wax cost = 0.40 × $8 = $3.20.",
        "Estimated cost = $3.20 + $14.20 = $17.40.",
        "Target cost gap = $17.40 − $16.80 = $0.60."
      ],
      why: "A normal loss means more must be put in than comes out: input = output ÷ (1 − loss %). Adding 10% to the finished weight (0.396 kg) understates the input and gives a gap of $0.57.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2a-18", o: "b2a", type: "mc", marks: 2, diff: 2,
      stem: "Brayford Kitchens Co sets a target cost for each new appliance at the concept stage. At each design review, its engineers compare their latest forecast of the cost of the design with the target, and change materials, parts or features until the forecast meets the target. All of this happens before any tooling is ordered or any appliance is made. Gwen, the finance manager, calls this a control system. Which kind of control is it?",
      options: [
        "Feed-forward: forecasts are compared with the target before costs arise",
        "Feedback: actual costs are compared with the target after they are incurred",
        "Negative feedback: actual results are compared with the budget to correct them",
        "Open-loop: the design is fixed without being compared with any target"
      ],
      answer: 0,
      wrong: { 1: "No actual costs exist yet: nothing has been made.", 2: "Negative feedback is a form of feedback on actual results, which have not yet happened here.", 3: "The forecast is compared with a target at each review, so the loop is closed." },
      why: "Feed-forward control compares a forecast with the target and acts before the event. Target costing at the design stage does exactly this, while most costs can still be designed out.",
      rev: ["solve", "fact"]
    },
    {
      id: "b2a-19", o: "b2a", type: "match", marks: 2, diff: 2,
      stem: "Oxley Medical Co is using target costing for a new home blood-pressure monitor. Its project team meets monthly during design to compare the forecast cost of the monitor with the target, and its operations director, Kofi, wants the team to understand how this differs from the standard costing used in the factory. Are the following statements true or false?",
      rows: [
        "Target costing acts on forecast costs before they are committed, so it is feed-forward control.",
        "Target costing is feedback control because it reports variances from standard.",
        "Comparing the target with the cost forecast at each design review is feed-forward control.",
        "Feed-forward control can only begin once the first monitors have been made."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Target costing looks ahead: it compares forecast costs with the target while the design can still change. Standard costing variances are feedback on actual results, which arrive only after production.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: [
    {
      id: "mtq-b2-01", area: "b", o: ["b2a", "b2c"],
      scenario: "Tessaly Ltd is designing the Brewline, a coffee machine for home use. Market research shows that a machine with its planned features would sell for $240, and Tessaly requires a profit margin of 30% of the selling price on all new products. Hana, the management accountant, has built the estimated cost below from the current design. Production overhead is absorbed per labour hour.",
      table: { caption: "Tessaly Ltd: estimated cost of one Brewline", head: ["Cost", "Basis", "Amount"], rows: [["Components", "Bought in", "$96.00"], ["Assembly labour", "2.5 hours at $16 an hour", ""], ["Production overhead", "$12 per labour hour", ""], ["Packaging", "Per machine", "$8.00"]] },
      items: [
        {
          id: "mtq-b2-01-1", type: "num", marks: 2, diff: 1,
          stem: "What is the target cost of a Brewline? Give your answer to the nearest $.",
          answer: { value: 168, dp: 0, unit: "$" },
          steps: [
            "Target profit = 30% × $240 = $72.",
            "Target cost = $240 − $72 = $168."
          ],
          why: "Target cost is the market-based price less the required profit, here a 30% margin on the selling price.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b2-01-2", type: "mc", marks: 2, diff: 2,
          stem: "What is the estimated cost of a Brewline as currently designed?",
          options: ["$156.00", "$166.00", "$174.00", "$144.00"],
          answer: 2,
          wrong: { 0: "This charges overhead as $12 a machine instead of $12 per labour hour.", 1: "This leaves out the $8 of packaging.", 3: "This leaves out the production overhead." },
          why: "Estimated cost = $96 + 2.5 × $16 + 2.5 × $12 + $8 = $96 + $40 + $30 + $8 = $174. It is compared with the target cost to find the gap to close.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b2-01-3", type: "num", marks: 2, diff: 2,
          stem: "Value engineering would cut assembly time from 2.5 to 2.2 hours a machine, with no other change. What would the revised estimated cost of a Brewline be? Give your answer to two decimal places.",
          answer: { value: 165.6, dp: 2, unit: "$" },
          steps: [
            "Labour and overhead together cost $16 + $12 = $28 per labour hour.",
            "Revised: $96 + 2.2 × $28 + $8 = $96 + $61.60 + $8 = $165.60."
          ],
          why: "Overhead is absorbed per labour hour, so cutting time saves both labour and absorbed overhead: 0.3 hours × $28 = $8.40 off the $174 estimate.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b2-01-4", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO of the following are suitable ways for Tessaly to close the Brewline's target cost gap?",
          options: [
            "Raise the selling price to $250",
            "Replace several bought-in parts with one standard part",
            "Reduce the required margin to 25% for this product",
            "Work with the component supplier to redesign costly parts",
            "Remove the feature customers rated most important"
          ],
          answer: [1, 3],
          wrong: { 0: "Research set $240 as the price customers will pay; a higher price loses sales.", 2: "A lower margin hides the gap but leaves the cost too high for Tessaly's return.", 4: "Removing the most valued feature would lower the price customers will pay." },
          why: "Simpler designs with standard parts and supplier help on costly components cut cost while keeping the features customers pay $240 for.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b2-01-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Tessaly's use of target costing true or false?",
          rows: [
            "Tessaly started from the price customers would pay, not from cost.",
            "If the gap cannot be closed, Tessaly may decide not to launch the Brewline.",
            "The best time to close the gap is after production has begun.",
            "Overhead absorbed per labour hour means cutting labour time also cuts absorbed overhead."
          ],
          cols: ["True", "False"],
          answer: [0, 0, 1, 0],
          why: "Target costing is market-led and may lead to dropping a product that cannot meet its target. Most cost is committed at design, so gaps are closed before production. Overhead charged per hour falls with the hours.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-b2-02", area: "b", o: ["b2a", "b2c"],
      scenario: "Corrin Cycles Co makes kits that turn ordinary bicycles into electric bikes. Its sales team has found that a new lightweight kit, the Corrin Air, would win the share of the market the board wants at a price of $600 a kit, in line with the two leading rivals. The board has asked for target costing to be used before the design is signed off. Corrin's policy is that a new product must earn the higher of a 20% mark-up on its full cost and a 14% annual return on the capital invested in it. The Air would need $9 million of tooling and working capital, and sales are expected to be 12,000 kits a year. The design team's first estimate of the cost of a kit is in the table. The frame clamp is cast from an alloy that loses 4% of its input weight in casting; this is a normal loss, and the table shows the weight of finished alloy each kit contains. Halima, the production director, says the estimate is only a first draft: the team expects to change suppliers, simplify parts and possibly drop features before launch. Owen, the finance director, wants the target cost used to steer those choices as the design develops, not only to report on the finished design.",
      table: { caption: "Corrin Air: first cost estimate per kit", head: ["Item", "Per kit"], rows: [["Finished alloy in the frame clamp", "2.4 kg; alloy costs $25 per kg of input"], ["Bought-in motor and battery", "$214.00"], ["Assembly labour", "6 hours at $20 an hour"], ["Variable production overhead", "$15 per labour hour"], ["Testing and packing", "$35.00"]] },
      items: [
        {
          id: "mtq-b2-02-1", type: "num", marks: 2, diff: 2,
          stem: "What is the target cost of a Corrin Air kit? Give your answer to two decimal places.",
          answer: { value: 495, dp: 2, unit: "$" },
          steps: [
            "Mark-up: $600 ÷ 1.20 = $500.00, a profit of $100.00 a kit.",
            "Return on capital: 14% × $9,000,000 = $1,260,000 a year ÷ 12,000 kits = $105.00 a kit.",
            "The higher profit is $105.00, so target cost = $600 − $105 = $495.00."
          ],
          why: "Both profit targets are worked out and the higher one is deducted from the market price: here the return on capital ($105) asks more than the mark-up ($100).",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b2-02-2", type: "mc", marks: 2, diff: 2,
          stem: "What cost of alloy should the estimate include for each kit?",
          options: ["$62.40", "$60.00", "$62.50", "$57.60"],
          answer: 2,
          wrong: { 0: "This adds 4% to the finished weight (2.496 kg); the input is the finished weight ÷ 0.96.", 1: "This ignores the normal loss and prices only the finished weight.", 3: "This takes 4% off the finished weight, the wrong way round." },
          why: "Input = 2.4 kg ÷ (1 − 0.04) = 2.5 kg; 2.5 kg × $25 = $62.50. A normal loss is part of the cost of the good output.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b2-02-3", type: "num", marks: 2, diff: 2,
          stem: "Halima's team proposes two changes. A new supplier would sell the motor and battery for $199.00 a kit, and a simpler frame would cut assembly time from 6 to 5 hours a kit. Labour would still cost $20 an hour and variable production overhead $15 per labour hour. By how much would these two changes reduce the estimated cost per kit? Give your answer to two decimal places.",
          answer: { value: 50, dp: 2, unit: "$" },
          steps: [
            "Motor and battery: $214.00 − $199.00 = $15.00.",
            "One labour hour saved: $20 labour + $15 variable overhead = $35.00.",
            "Total reduction = $15.00 + $35.00 = $50.00."
          ],
          why: "Cutting an hour of assembly saves the wage and the variable overhead that is driven by labour hours, as well as the cheaper bought-in part.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b2-02-4", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO actions would help Corrin close the target cost gap without losing the features customers value?",
          options: [
            "Using standard parts shared with Corrin's other kits",
            "Value engineering to cut the number of parts in the clamp",
            "Raising the price to $630 to cover the estimated cost",
            "Fitting a less powerful motor than customers asked for",
            "Lowering the required return to 10% for this product"
          ],
          answer: [0, 1],
          wrong: { 2: "The price is set by the market and rivals; raising it would lose the planned share.", 3: "This cuts cost by removing value customers want, which loses sales.", 4: "Moving the profit target hides the gap instead of closing it." },
          why: "Shared standard parts bring volume discounts and lower stock, and value engineering removes cost without removing function. Both keep the price and the features the market wants.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b2-02-5", type: "match", marks: 2, diff: 2,
          stem: "Owen wants the board to see how target costing works as a control. Are the following statements true or false?",
          rows: [
            "Comparing the forecast cost of the Air with its target during design is feed-forward control.",
            "Target costing is mainly used after launch, to report variances on the finished design.",
            "Most of the Air's lifetime cost will be committed at the design stage.",
            "Once the gap is closed at launch, Corrin need not look for further cost reductions."
          ],
          cols: ["True", "False"],
          answer: [0, 1, 0, 1],
          why: "Target costing acts on forecasts before costs are committed, which is feed-forward control, and most costs are fixed by the design. After launch, continuous improvement keeps pushing costs down as rivals' prices fall.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ]
};
