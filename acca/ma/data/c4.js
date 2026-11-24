// ACCA MA part C4: Alternative cost accounting principles. Original content (see acca/tools/FORMAT.md).
(window.ACCA_MA_DATA = window.ACCA_MA_DATA || {}).c4 = {
  lessons: {
    c4a: {
      cap: "Newer costing methods",
      tldr: "ABC charges overheads by activity, target costing works back from market price, and life-cycle costing spans a product's whole life.",
      icon: "layers",
      points: [
        { h: "Where traditional costing falls short", t: "Traditional costing charges overheads on **one volume-based rate**, such as labour or machine hours, sets prices as **cost plus a mark-up**, and reports costs **year by year**. Each of the three newer methods answers one of these weaknesses." },
        { h: "Activity-based costing (ABC)", t: "Many overheads are caused by **activities** such as set-ups, ordering, inspections and deliveries, not by the number of units made. ABC collects these costs in **cost pools** and charges products by how much of each activity they use." },
        { h: "How ABC works", t: "Identify the main **activities**; collect their overheads in a **cost pool** each; choose the **cost driver** that causes each pool's cost; work out a **cost driver rate**; charge products by the number of drivers they use." },
        { h: "When ABC helps most", t: "Overheads are a **large share** of cost, products are **varied** in batch size and complexity, and much overhead is **not volume-related**. Traditional costing then tends to **undercost** low-volume, complex products and **overcost** high-volume, simple ones." },
        { h: "Limits of ABC", t: "It is **costly and slow** to set up and run, choosing drivers needs **judgement**, and some costs (factory rent, the site manager's salary) have **no clear driver**, so they are still apportioned. It still uses **historical** cost data." },
        { h: "Target costing", t: "Start from the **target selling price** customers will pay, deduct the **required profit**, and the result is the **target cost**. If the estimated cost is higher, the difference is the **cost gap**. It is market-led, not cost-plus." },
        { h: "Closing the cost gap", t: "Act at the **design stage**, where most costs are committed: **value analysis** and value engineering, **standard components**, cheaper suppliers, simpler processes, and dropping **features customers do not value**. A team from design, purchasing, production and marketing works on it." },
        { h: "Life-cycle costing", t: "Gather a product's costs and revenues over its **whole life**: development, introduction, growth, maturity and decline, including **research and design** before launch and **disposal** at the end. Annual reports split these across years and treat many as period costs." }
      ],
      visual: {
        kind: "compare", title: "Three methods against traditional costing",
        cols: ["Starts from", "Replaces"],
        rows: [
          { h: "Activity-based costing", cells: ["The activities that cause overheads", "One volume-based absorption rate"] },
          { h: "Target costing", cells: ["The price customers will pay", "Cost plus a mark-up"] },
          { h: "Life-cycle costing", cells: ["All costs from design to disposal", "Costs reported one year at a time"] }
        ]
      },
      terms: [
        { t: "Activity", d: "A task or event in the business, such as setting up a machine or placing an order, that uses resources and so causes overhead cost." },
        { t: "Cost pool", d: "A collection of the overhead costs of one activity, charged to products through that activity's cost driver." },
        { t: "Cost driver", d: "The factor that causes the cost of an activity to rise or fall, such as the number of set-ups or purchase orders." },
        { t: "Target cost", d: "The most a product may cost if it is to earn the required profit at the price the market will pay." },
        { t: "Cost gap", d: "The amount by which a product's estimated cost exceeds its target cost." },
        { t: "Value analysis", d: "A review of a product's features and parts to cut cost without lowering the value customers see in it." },
        { t: "Life-cycle costs", d: "All the costs a product causes from its first research and design to its withdrawal and disposal." },
        { t: "Product life cycle", d: "The stages a product passes through: development, introduction, growth, maturity and decline." }
      ],
      example: {
        scenario: "Brackwell Kitchenware plans a new food mixer. It makes many products, some in long runs and some in small batches, and its overheads are now absorbed on labour hours.",
        steps: [
          "Target costing: marketing finds the price customers will pay for a mixer with these features; the required profit is taken off to give the target cost.",
          "The design team's first estimate is above the target cost, so there is a cost gap.",
          "They close it at the design stage: a standard motor used in other products, fewer parts, and no built-in timer, which customers said they would not pay for.",
          "ABC: the mixer will be made in small batches with many set-ups, so it is charged set-up costs by the number of set-ups rather than by labour hours.",
          "Life-cycle costing: design, tooling, launch advertising, warranty repairs and the cost of withdrawing the mixer are all counted against its sales over its whole life."
        ],
        answer: "Together the three methods give Brackwell a cost the market will accept, a fairer share of overheads, and a view of whether the mixer pays its way over its whole life."
      },
      traps: [
        { wrong: "ABC changes the total overhead.", right: "ABC shares the same overheads out differently; it does not change how much is incurred in the period." },
        { wrong: "ABC removes all arbitrary apportionment.", right: "Facility costs such as rent have no activity driver and are still apportioned." },
        { wrong: "Target cost is estimated cost plus a mark-up.", right: "That is cost-plus pricing. Target cost is the market price less the required profit." },
        { wrong: "Target costing is applied once production starts.", right: "It works at the design stage, where most of the cost is committed." },
        { wrong: "Life-cycle costing reports one year's costs.", right: "It covers every year of the product's life, from research to disposal." }
      ],
      check: {
        q: "Under activity-based costing, where are the overhead costs of each activity first collected?",
        options: ["In a cost pool for that activity", "In the finished goods inventory account", "In one factory-wide overhead rate"],
        answer: 0,
        why: "ABC gathers the overheads of each activity in its own cost pool, then charges them to products using that activity's cost driver."
      }
    }
  },
  questions: [
    {
      id: "c4a-01", o: "c4a", type: "mc", marks: 2, diff: 1,
      stem: "At Ferrant Plastics, the cost of preparing machines for a production run is the same whatever the number of units in the run. Under activity-based costing, which is the most suitable cost driver for these costs?",
      options: ["Number of units produced", "Number of machine hours", "Number of production runs", "Number of direct labour hours"],
      answer: 2,
      wrong: { 0: "The cost does not change with the number of units in a run, so units do not cause it.", 1: "Machine hours measure running time, not how often machines are prepared.", 3: "Labour hours are a volume measure, the traditional basis ABC moves away from." },
      why: "A cost driver is the factor that causes an activity's cost. Each run needs one preparation, whatever its size, so the number of runs (set-ups) drives the cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-02", o: "c4a", type: "mc", marks: 2, diff: 2,
      stem: "Selby Ceramics makes two vases that take the same labour time each. The Plain vase sells in large numbers and is made in long runs. The Studio vase sells few units, is made in many small batches and needs extra inspections. Overheads are now absorbed on labour hours. If Selby moves to activity-based costing, what is most likely to happen to the overhead cost per unit?",
      options: ["Both rise, as ABC adds more overheads", "Plain falls and Studio rises", "Plain rises and Studio falls", "Neither changes, as labour time is equal"],
      answer: 1,
      wrong: { 0: "ABC shares out the same total overhead; it does not add to it, so both cannot rise.", 2: "This is the wrong way round: the Studio vase causes more set-ups and inspections per unit.", 3: "Equal labour time is why labour-hour absorption charges them the same; ABC looks at the activities each causes." },
      why: "Under ABC, batch and inspection costs follow the products that cause them. The low-volume Studio vase uses far more of these per unit, so its cost rises and the high-volume Plain vase's cost falls.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-03", o: "c4a", type: "mc", marks: 2, diff: 1,
      stem: "In activity-based costing, the factor that causes the cost of an activity to change is called a ________. Which word(s) correctly complete this sentence?",
      options: ["cost pool", "cost centre", "cost unit", "cost driver"],
      answer: 3,
      wrong: { 0: "A cost pool is where an activity's costs are collected, not what causes them.", 1: "A cost centre is a place or function for which costs are gathered.", 2: "A cost unit is a unit of output that is costed, such as one product." },
      why: "In ABC each activity's costs are collected in a cost pool and charged to products through a cost driver: the factor whose level causes the activity's cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-04", o: "c4a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following conditions make activity-based costing most likely to give more accurate product costs than traditional absorption costing?",
      options: ["Overheads are a small share of total cost", "The business makes a wide range of products", "Many overheads are driven by batches, orders or set-ups", "Every product is made in batches of the same size", "Overheads vary mainly with direct labour hours"],
      answer: [1, 2],
      wrong: { 0: "If overheads are small, how they are shared hardly changes product costs.", 3: "Equal batch sizes mean batch costs follow volume, so a volume-based rate already shares them fairly.", 4: "If labour hours drive overheads, a labour-hour rate is already accurate." },
      why: "ABC helps most where products differ and much overhead is caused by activities that do not vary with volume. A single volume-based rate then misallocates those costs.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-05", o: "c4a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a criticism of activity-based costing?",
      options: ["It can be costly and slow to set up", "Some overheads, such as rent, have no clear activity driver", "Choosing the cost drivers involves judgement", "It assumes all overheads vary with output volume"],
      answer: 3,
      wrong: { 0: "This is a criticism: ABC needs detailed analysis of activities and costs.", 1: "This is a criticism: facility costs still have to be apportioned on some chosen basis.", 2: "This is a criticism: more than one driver may explain a cost, and the choice is subjective." },
      why: "Assuming overheads vary with volume is the weakness of traditional absorption costing that ABC was designed to fix, so it is not a criticism of ABC.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-06", o: "c4a", type: "match", marks: 2, diff: 1,
      stem: "Match each activity at Norbury Foods to its most suitable cost driver.",
      rows: ["Buying raw materials", "Despatching goods to customers", "Setting up the mixing line", "Checking the quality of batches"],
      cols: ["Number of set-ups", "Number of purchase orders", "Number of inspections", "Number of deliveries"],
      answer: [1, 3, 0, 2],
      why: "A cost driver is whatever causes the activity's cost: each purchase order, delivery, set-up or inspection uses the resources of that activity.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-07", o: "c4a", type: "mc", marks: 2, diff: 2,
      stem: "Kerridge Tools is introducing activity-based costing. It has collected the overheads of each main activity in a cost pool and chosen a cost driver for each pool. What is the next step?",
      options: ["Calculate a cost driver rate for each pool", "Apportion all overheads on labour hours", "Set one absorption rate for the whole plant", "Write off the pool costs as period costs"],
      answer: 0,
      wrong: { 1: "Labour hours are the traditional volume basis that ABC replaces.", 2: "A single plant-wide rate is traditional absorption, the opposite of ABC.", 3: "ABC charges production overheads to products; it does not write them off." },
      why: "Each pool's cost is divided by its total cost drivers to give a cost driver rate. Products are then charged at that rate for each driver they use.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-08", o: "c4a", type: "mc", marks: 2, diff: 3,
      stem: "Consider these statements about activity-based costing. 1. It can be used to charge non-production overheads, such as selling and distribution costs, to products or customers. 2. It removes the need for any arbitrary apportionment of overheads. Which is/are true?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: costs such as rent have no activity driver and are still apportioned, and statement 1 is true.", 2: "Statement 2 is false: facility-level costs are still shared out on a chosen basis.", 3: "Statement 1 is true: ABC can trace selling and delivery costs to products or customers through drivers such as orders." },
      why: "ABC is not limited to production: any overhead caused by an activity can be traced. But costs that sustain the whole site have no driver and must still be apportioned.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-09", o: "c4a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about activity-based costing true or false?",
      rows: ["It charges more overhead to products that cause more support activity", "Switching to it changes the total overhead to be absorbed in the period", "A product may be charged overhead from several cost pools", "Its information can help managers find activities to cut"],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "ABC shares the same total overhead differently, by activities used. Each product draws on as many pools as the activities it uses, and seeing what each activity costs helps managers reduce it.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-10", o: "c4a", type: "mc", marks: 2, diff: 1,
      stem: "Under target costing, how is the target cost of a new product found?",
      options: ["Estimated cost plus a required mark-up", "Target selling price less required profit", "Standard cost less expected variances", "A rival's cost less a safety margin"],
      answer: 1,
      wrong: { 0: "Adding a mark-up to cost is cost-plus pricing, which target costing reverses.", 2: "Standard costs and variances are for control once production runs, not for setting a target.", 3: "A rival's cost is rarely known and is not the basis of the target." },
      why: "Target costing is market-led: it starts with the price customers will pay and takes off the profit the business requires. What remains is the most the product may cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-11", o: "c4a", type: "mc", marks: 2, diff: 1,
      stem: "In target costing, the amount by which the estimated cost of a new product exceeds its target cost is called the ________. Which word(s) correctly complete this sentence?",
      options: ["margin of safety", "contribution", "cost gap", "adverse variance"],
      answer: 2,
      wrong: { 0: "The margin of safety is how far sales can fall before break-even.", 1: "Contribution is sales revenue less variable costs.", 3: "An adverse variance compares actual results with a standard once production runs." },
      why: "The cost gap is estimated cost less target cost. The design team must close it before the product can earn the required profit at the market price.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-12", o: "c4a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are ways of closing a cost gap under target costing?",
      options: ["Setting the selling price above the market price", "Using standard parts shared with other products", "Removing features customers do not value", "Absorbing overheads on machine hours instead", "Lowering the required profit as a first step"],
      answer: [1, 2],
      wrong: { 0: "The price is set by the market; charging more would lose the sales the target assumes.", 3: "A different absorption basis only moves overhead between products; it does not cut cost.", 4: "Cutting the required profit gives up the aim; the business first tries to cut cost." },
      why: "A cost gap is closed by reducing the product's real cost, mainly at the design stage: standard components bring cheaper buying, and value analysis removes features customers will not pay for.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-13", o: "c4a", type: "mc", marks: 2, diff: 2,
      stem: "Priya, management accountant at Dunlow Cycles, says target costing for a new bicycle should start once it is in full production, because that is when most of its costs arise. Is she right?",
      options: ["Yes, most costs arise during production", "No, most costs are committed at the design stage", "Yes, a cost gap needs actual costs to measure", "No, it should start at launch, once the price is known"],
      answer: 1,
      wrong: { 0: "Costs are paid during production, but the design has already fixed most of them.", 2: "The cost gap compares the estimated cost with the target cost, so it is measured before production, from estimates.", 3: "The target price comes from market research before design; by launch the design, and most of the cost, is fixed." },
      why: "Most of a product's cost is locked in by design choices (parts, materials, processes). Target costing works before production begins, while those choices can still change.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-14", o: "c4a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about target costing. 1. It starts from the price customers are expected to pay. 2. Value analysis is one technique used to close the cost gap. Which is/are true?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also true: value analysis cuts cost without cutting the value customers see.", 1: "Statement 1 is also true: target costing is market-led.", 3: "Both statements describe target costing correctly." },
      why: "Target costing begins with the market price and works back to a cost, and value analysis is a main tool for bringing the estimated cost down to that target.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-15", o: "c4a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about target costing true or false?",
      rows: ["The target cost is first set once production has begun", "It is a market-led approach to costing", "It usually involves a team from several functions", "It cannot be used by service businesses"],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "The target is set while the product is designed. It starts from the market price, draws on design, purchasing, production and marketing staff, and can be used for services as well as goods.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-16", o: "c4a", type: "mc", marks: 2, diff: 1,
      stem: "What does life-cycle costing do that traditional cost reporting does not?",
      options: ["Absorbs overheads using activity cost drivers", "Sets the cost from the expected market price", "Reports costs for each financial year only", "Gathers costs and revenues over a product's life"],
      answer: 3,
      wrong: { 0: "Using activity cost drivers is activity-based costing.", 1: "Working back from the market price is target costing.", 2: "Reporting year by year is what traditional reporting already does." },
      why: "Life-cycle costing collects all the costs and revenues of a product from development to withdrawal, so its profit over its whole life can be judged.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-17", o: "c4a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO costs does life-cycle costing charge to a product that traditional reporting, which works one accounting period at a time, usually treats as costs of the period?",
      options: ["Research and development before launch", "Direct materials used in production", "Decommissioning and disposal at the end of its life", "Direct labour in the assembly department", "Production overheads absorbed into inventory"],
      answer: [0, 2],
      wrong: { 1: "Direct materials are already charged to the product under traditional costing.", 3: "Direct labour is already part of the product's cost under traditional costing.", 4: "Absorbed production overheads are already in the product's cost under traditional costing." },
      why: "Traditional costing charges production costs to products but writes off costs before launch and after production, such as research and disposal, in the period they arise. Life-cycle costing links them to the product.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-18", o: "c4a", type: "match", marks: 2, diff: 1,
      stem: "Match each description to the stage of the product life cycle it describes.",
      rows: ["Sales rise fast and competitors start to enter", "Sales level off and price competition is strong", "Heavy advertising, low sales and high unit cost", "Sales fall and the product is withdrawn"],
      cols: ["Introduction", "Growth", "Maturity", "Decline"],
      answer: [1, 2, 0, 3],
      why: "A product is launched with high promotion and low sales, grows quickly as rivals arrive, levels off in maturity with fierce price competition, and finally declines until it is withdrawn.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-19", o: "c4a", type: "mc", marks: 2, diff: 2,
      stem: "Tomasz, finance director at Orwell Medical, notes that most of the cash its new scanner will cost over its life will be spent after launch, on production, servicing and support. Applying life-cycle costing, where should Orwell put most of its cost-control effort?",
      options: ["At the design and development stage", "In maturity, when most cash is spent", "In production, through tighter standards", "In decline, by cutting support costs"],
      answer: 0,
      wrong: { 1: "Cash spent in maturity was largely committed by earlier choices, so cutting it then saves little.", 2: "Standards and variances control production costs that design choices have already largely fixed.", 3: "By the decline stage almost all of the costs have been committed and spent." },
      why: "If design commits most life-cycle costs, cutting cost is easiest before production. This is why life-cycle costing and target costing both focus on the design stage.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-20", o: "c4a", type: "match", marks: 2, diff: 1,
      stem: "Match each description to the costing method it describes.",
      rows: ["Sets the cost a product must meet from the price customers will pay", "Charges overheads to products by the activities they use", "Measures a product's profit over all the years it is made and sold", "Absorbs overheads using one volume-based rate"],
      cols: ["Activity-based costing", "Target costing", "Life-cycle costing", "Traditional absorption costing"],
      answer: [1, 0, 2, 3],
      why: "Target costing works back from the market price, ABC traces overheads through activities and cost drivers, life-cycle costing covers a product's whole life, and traditional absorption uses a single volume-based rate.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-21", o: "c4a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements about life-cycle costing is FALSE?",
      options: ["It includes costs incurred before production starts", "It can show a product is unprofitable over its life", "It reports a product's profit one year at a time", "It can be applied to projects as well as products"],
      answer: 2,
      wrong: { 0: "This is true: research, design and development costs are part of the life-cycle cost.", 1: "This is true: a product profitable in its best years may still lose money once all its life costs are counted.", 3: "This is true: the idea fits any project or service with costs spread over several years." },
      why: "Life-cycle costing looks at the whole life of a product rather than separate accounting periods, so reporting profit one year at a time describes traditional reporting, not life-cycle costing.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-22", o: "c4a", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about alternative costing methods true or false?",
      rows: ["Activity-based costing charges overheads to products using cost drivers","A target cost is the target selling price less the target profit","Life-cycle costing includes costs incurred before production starts"],
      cols: ["True","False"],
      answer: [0,0,0],
      why: "All three are true: ABC absorbs each activity's cost by its driver; target cost = target price - target profit; life-cycle costing covers design and development through to decommissioning.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: []
};
