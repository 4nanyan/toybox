// ACCA PM part B1: Activity-based costing. Original content (see acca/tools/FORMAT.md).
(window.ACCA_PM_DATA = window.ACCA_PM_DATA || {}).b1 = {
  lessons: {
    b1a: {
      cap: "Choosing cost drivers",
      tldr: "A cost driver is whatever makes an activity's cost rise or fall; ABC charges each activity's cost by its own driver.",
      icon: "search",
      points: [
        { h: "Why drivers matter", t: "Activity-based costing (ABC) gathers overheads into **cost pools**, one per activity, and charges each pool to products by its **cost driver**: the factor that causes that activity's cost to change." },
        { h: "Cause and effect", t: "A good driver has a **cause-and-effect** link with the cost: when the driver doubles, the cost of the activity tends to double. Convenience alone is not enough." },
        { h: "Easy to measure", t: "The driver must also be **recorded reliably and cheaply**: the number of set-ups, orders, inspections or deliveries is usually already logged by the business." },
        { h: "The cost hierarchy", t: "**Unit-level** costs vary with output (machine power: machine hours). **Batch-level** costs vary with batches (set-ups). **Product-sustaining** costs keep a product going (design changes). **Facility-sustaining** costs keep the site going (rent)." },
        { h: "Volume drivers still count", t: "For unit-level costs, a **volume** driver such as machine hours or labour hours is the right one. ABC adds batch and product drivers; it does not ban volume drivers." },
        { h: "Count or duration", t: "A **transaction** driver counts events (number of inspections). If events differ widely in length, a **duration** driver (inspection hours) follows the cost more closely, at a higher cost of recording." },
        { h: "No driver for the site", t: "Facility-sustaining costs (factory rent, the site manager) have **no driver** linked to products, so any way of sharing them out is arbitrary." }
      ],
      visual: {
        kind: "compare", title: "The cost hierarchy and its drivers",
        cols: ["Example cost", "Typical driver"],
        rows: [
          { h: "Unit level", cells: ["Machine power and running", "Machine hours"] },
          { h: "Batch level", cells: ["Machine set-ups", "Number of set-ups"] },
          { h: "Batch level", cells: ["Ordering materials", "Number of purchase orders"] },
          { h: "Product sustaining", cells: ["Engineering design changes", "Number of change orders"] },
          { h: "Facility sustaining", cells: ["Factory rent and security", "None linked to products"] }
        ]
      },
      terms: [
        { t: "Activity-based costing", d: "A way of charging overheads to products through the activities that cause them, each activity with its own cost driver." },
        { t: "Cost driver", d: "The factor whose level causes the cost of an activity to change, such as the number of set-ups." },
        { t: "Cost pool", d: "The total overhead gathered for one activity before it is charged to products." },
        { t: "Batch-level cost", d: "A cost that arises each time a batch is made, whatever the number of units in the batch." },
        { t: "Facility-sustaining cost", d: "A cost of keeping the whole site running, with no driver that links it to particular products." },
        { t: "Duration driver", d: "A cost driver that measures how long an activity takes, rather than how often it happens." }
      ],
      example: {
        scenario: "Brackwater Ltd's stores department spends most of its time receiving deliveries of materials. Each delivery is checked, logged and put away, and takes about the same time whatever its size. Some products need many small deliveries; others need a few large ones.",
        steps: [
          "Ask what makes the stores cost rise: the work is done once per delivery.",
          "Units made or machine hours do not drive it: a product with few, large deliveries uses little stores time.",
          "Weight received does not drive it either, as each delivery takes about the same time.",
          "The number of deliveries is already logged, so it is cheap to record.",
          "So the cost driver for the stores pool is the number of deliveries received."
        ],
        answer: "Brackwater should charge its stores pool by the number of deliveries, which causes the cost and is easy to count."
      },
      traps: [
        { wrong: "ABC never uses machine hours or labour hours.", right: "They remain the right drivers for unit-level costs such as machine running; ABC adds other drivers beside them." },
        { wrong: "Choose the driver that is easiest to measure.", right: "It must cause the cost; ease of measurement matters only among drivers that do." },
        { wrong: "Every overhead has a driver linked to products.", right: "Facility-sustaining costs have none, so sharing them out stays arbitrary." },
        { wrong: "Counting events is always good enough.", right: "Where events differ a lot in length, a duration driver follows the cost better." }
      ],
      check: {
        q: "What is the most suitable cost driver for the cost of setting up machines for each production run?",
        options: ["Units produced", "Number of set-ups", "Direct labour hours"],
        answer: 1,
        why: "Set-up cost arises each time a machine is set up, whatever the size of the run, so the number of set-ups drives it."
      }
    },
    b1b: {
      cap: "ABC cost per unit",
      tldr: "Divide each pool by its total driver volume to get a cost per driver, charge products by their use, then divide by their output.",
      icon: "coins",
      points: [
        { h: "Step 1: activities", t: "Identify the main **activities** that cause overheads (set-ups, ordering, inspection, machining) and gather their costs into **cost pools**." },
        { h: "Step 2: drivers", t: "Choose a **cost driver** for each pool, the factor that causes that activity's cost." },
        { h: "Step 3: cost per driver", t: "**Cost driver rate = cost of the pool ÷ total volume of the driver** for all products (for example, $ per set-up)." },
        { h: "Step 4: charge products", t: "Each product receives **its driver usage × the rate** from every pool. Add the charges from all the pools." },
        { h: "Step 5: per unit", t: "Divide each product's total overhead by **its own output** to get overhead per unit, then add direct costs for the full ABC cost per unit." },
        { h: "Count the drivers", t: "Driver volumes are sometimes given indirectly: **batches = units ÷ batch size**, and set-ups or inspections per batch × batches. Work out the totals before dividing." },
        { h: "Check the total", t: "The overhead charged to all products together must equal the **total of the pools**. If it does not, a driver volume or a rate is wrong." }
      ],
      visual: {
        kind: "flow", title: "From overheads to cost per unit",
        steps: [
          { h: "Cost pools", t: "Overheads gathered by activity" },
          { h: "Cost drivers", t: "One driver chosen for each pool" },
          { h: "Cost per driver", t: "Pool cost ÷ total driver volume" },
          { h: "Charge products", t: "Driver usage × rate, for every pool" },
          { h: "Per unit", t: "Product's overhead ÷ its output" }
        ]
      },
      terms: [
        { t: "Cost driver rate", d: "The cost of an activity pool divided by the total volume of its cost driver, such as $ per set-up." },
        { t: "Driver volume", d: "How many times, or how much, a cost driver occurs in the period, for one product or for all." },
        { t: "Full ABC cost per unit", d: "Direct costs per unit plus the overheads charged to the product through ABC, divided by its output." }
      ],
      example: {
        scenario: "Halvern Ltd makes 10,000 Alphas and 2,000 Betas. Set-ups cost $120,000 (Alpha 10 set-ups, Beta 30). Inspections cost $80,000 (Alpha 150, Beta 250). Materials handling costs $60,000 (Alpha 100 movements, Beta 200).",
        steps: [
          "Cost per set-up = $120,000 ÷ 40 = $3,000.",
          "Cost per inspection = $80,000 ÷ 400 = $200; cost per movement = $60,000 ÷ 300 = $200.",
          "Alpha: 10 × $3,000 + 150 × $200 + 100 × $200 = $30,000 + $30,000 + $20,000 = $80,000.",
          "Beta: 30 × $3,000 + 250 × $200 + 200 × $200 = $90,000 + $50,000 + $40,000 = $180,000.",
          "Check: $80,000 + $180,000 = $260,000, the total of the pools.",
          "Per unit: Alpha $80,000 ÷ 10,000 = $8; Beta $180,000 ÷ 2,000 = $90."
        ],
        answer: "Under ABC, an Alpha carries $8 of overhead and a Beta $90, because Betas cause far more set-ups, inspections and movements for their output."
      },
      traps: [
        { wrong: "Divide the pool by the product's driver usage.", right: "Divide by the total driver volume of all products; then multiply by the product's usage." },
        { wrong: "Stop at the cost per driver.", right: "The question may want overhead per unit: divide the product's charge by its own output." },
        { wrong: "Divide the product's charge by total output of all products.", right: "Each product's overhead is spread over its own units only." },
        { wrong: "Use the units made as the number of set-ups.", right: "Set-ups depend on batches: units ÷ batch size × set-ups per batch." }
      ],
      check: {
        q: "An inspection pool costs $50,000 and 250 inspections are carried out. What is the cost per inspection?",
        options: ["$125", "$200", "$250"],
        answer: 1,
        why: "Cost driver rate = $50,000 ÷ 250 inspections = $200 per inspection."
      }
    },
    b1c: {
      cap: "ABC or traditional?",
      tldr: "Absorbing all overhead on one volume basis over-costs simple, high-volume products; ABC follows the activities each product causes.",
      icon: "scale",
      points: [
        { h: "Traditional absorption", t: "Overheads are absorbed with **one volume basis**: per unit, per labour hour or per machine hour. It works when overheads are small or vary mainly with volume." },
        { h: "Where it goes wrong", t: "Many overheads are driven by **batches, complexity and product variety**, not volume. A volume rate then over-costs **simple, high-volume** products and under-costs **complex, low-volume** ones." },
        { h: "What ABC improves", t: "ABC charges each overhead by its own driver, so product costs follow the **activities consumed**. This gives better information for **pricing**, product mix and cost control." },
        { h: "When ABC helps most", t: "Overheads are a **large share** of cost, products differ in **batch size, complexity or support needed**, and the business works in a competitive market where accurate costs matter." },
        { h: "Its limits", t: "ABC is **costly and slow** to set up and run; driver choices need judgement; **facility-sustaining** costs are still shared out arbitrarily; it is still absorption costing, so costs are not all relevant to a decision." },
        { h: "Better management", t: "Seeing the cost of each activity helps managers **cut non-value-adding work**, for example by making larger batches or fewer design changes. It supports cost management, not only product costing." },
        { h: "When results are close", t: "If every product uses activities roughly **in proportion to volume**, ABC and traditional absorption give similar costs and ABC adds little for its cost." }
      ],
      visual: {
        kind: "compare", title: "Traditional absorption and ABC",
        cols: ["Traditional absorption", "Activity-based costing"],
        rows: [
          { h: "Basis", cells: ["One volume rate", "A driver per activity"] },
          { h: "Batch costs", cells: ["Spread by volume", "Charged per batch"] },
          { h: "High-volume, simple", cells: ["Tends to be over-costed", "Lower, truer cost"] },
          { h: "Low-volume, complex", cells: ["Tends to be under-costed", "Higher, truer cost"] },
          { h: "Cost to run", cells: ["Cheap and simple", "Costly, needs more data"] },
          { h: "Best fit", cells: ["Few products, low overheads", "Varied products, high overheads"] }
        ]
      },
      terms: [
        { t: "Traditional absorption costing", d: "Charging production overheads to products with one rate based on volume, such as per labour hour or per machine hour." },
        { t: "Over-costing", d: "Charging a product more overhead than the activities it actually uses." },
        { t: "Under-costing", d: "Charging a product less overhead than the activities it actually uses." },
        { t: "Non-value-adding activity", d: "Work that adds cost but nothing a customer values, such as moving materials around or extra set-ups." }
      ],
      example: {
        scenario: "Quarry Ltd makes 20,000 Standards and 2,000 Deluxes, each taking 1 labour hour. Overheads of $440,000 are absorbed per labour hour. Under ABC, set-ups ($200,000) are charged per set-up (Standard 10, Deluxe 40) and machining ($240,000) per machine hour (Standard 1 hour a unit, Deluxe 2).",
        steps: [
          "Traditional rate = $440,000 ÷ 22,000 hours = $20 an hour, so both products carry $20 a unit.",
          "Cost per set-up = $200,000 ÷ 50 = $4,000; machining rate = $240,000 ÷ 24,000 machine hours = $10.",
          "Standard: 10 × $4,000 + 20,000 × $10 = $240,000; ÷ 20,000 = $12 a unit.",
          "Deluxe: 40 × $4,000 + 4,000 × $10 = $200,000; ÷ 2,000 = $100 a unit.",
          "So the labour hour rate over-costed the Standard by $8 and under-costed the Deluxe by $80 a unit."
        ],
        answer: "The Deluxe causes most of the set-ups, so ABC charges it $100 a unit, not $20: its price and profitability need review."
      },
      traps: [
        { wrong: "ABC always raises the cost of low-volume products.", right: "Usually, but the result depends on the drivers; it follows activity use, not volume as such." },
        { wrong: "ABC costs are relevant costs for every decision.", right: "ABC is still absorption costing and includes shared fixed costs that may not change with a decision." },
        { wrong: "ABC removes all arbitrary apportionment.", right: "Facility-sustaining costs still have no driver and are shared out arbitrarily." },
        { wrong: "ABC suits every business.", right: "With one product or low overheads, its cost can outweigh the benefit." }
      ],
      check: {
        q: "A firm absorbs all overheads per labour hour. Which of its products is most likely to be under-costed?",
        options: ["A high-volume product made in long runs", "A low-volume product made in many small batches", "A product that uses exactly average resources"],
        answer: 1,
        why: "Small batches cause many set-ups and orders, but a labour hour rate spreads those batch costs by volume, so low-volume products get too little."
      }
    }
  },
  questions: [
    // b1a: choosing cost drivers
    {
      id: "b1a-01", o: "b1a", type: "mc", marks: 2, diff: 1,
      stem: "Tolland Ltd sets up its moulding machines each time it starts a new production run. A set-up takes about the same time whatever the size of the run. What is the most suitable cost driver for the set-up cost pool?",
      options: ["Number of units produced", "Direct labour hours worked", "Machine hours worked", "Number of set-ups"],
      answer: 3,
      wrong: { 0: "A run of 10 units and one of 10,000 need the same set-up, so units do not cause the cost.", 1: "Labour hours vary with output, not with the number of runs started.", 2: "Machine hours drive running costs, not the cost of preparing the machine." },
      why: "Set-up cost arises once per run and does not depend on the size of the run, so the number of set-ups has a cause-and-effect link with the cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1a-02", o: "b1a", type: "match", marks: 2, diff: 1,
      stem: "Match each activity at Rensby Ltd with its most suitable cost driver.",
      rows: ["Buying materials from suppliers", "Testing finished goods for quality", "Sending goods to customers", "Powering the machines"],
      cols: ["Number of purchase orders", "Number of inspections", "Number of despatches", "Machine hours"],
      answer: [0, 1, 2, 3],
      why: "Each activity's cost rises with the event that causes it: buying with orders placed, testing with inspections, sending with despatches, and power with the time the machines run.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1a-03", o: "b1a", type: "match", marks: 2, diff: 2,
      stem: "Kirkhope Ltd is classifying its overheads using the cost hierarchy. Match each cost with its level.",
      rows: ["Rent of the factory building", "Setting up a machine for a batch", "Power used while machines run", "Keeping a product's design up to date"],
      cols: ["Unit level", "Batch level", "Product sustaining", "Facility sustaining"],
      answer: [3, 1, 0, 2],
      why: "Rent keeps the site going (facility). A set-up happens per batch. Power varies with each unit's machine time (unit). Design upkeep supports one product, however many are made (product sustaining).",
      rev: ["solve", "fact"]
    },
    {
      id: "b1a-04", o: "b1a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following make a cost driver suitable for activity-based costing?",
      options: [
        "It has a cause-and-effect link with the cost of the activity",
        "It is the same measure used for every activity in the business",
        "It can be measured and recorded reliably at reasonable cost",
        "It is the activity with the highest total cost",
        "It is chosen so that every product receives an equal share"
      ],
      answer: [0, 2],
      wrong: { 1: "ABC uses a different driver for each activity; one measure for all is traditional absorption.", 3: "The size of a pool says nothing about what causes it.", 4: "The point of ABC is to charge products by the activity they cause, which is rarely equal." },
      why: "A driver must cause the cost to change, so that charges follow use, and it must be practical to record. Both conditions are needed for ABC to give accurate, affordable costs.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1a-05", o: "b1a", type: "mc", marks: 2, diff: 3,
      stem: "Dana, the cost accountant at Pellow Ltd, notes that an inspection of a complex product takes about four hours, while an inspection of a simple product takes about one hour. Complex products are inspected less often. What is the most suitable cost driver for the inspection pool?",
      options: ["Number of inspections", "Units inspected", "Hours spent inspecting", "Number of products in the range"],
      answer: 2,
      wrong: { 0: "Counting inspections treats a four-hour inspection like a one-hour one, under-charging complex products.", 1: "Units do not reflect how long each inspection takes.", 3: "The size of the range would charge every product the same, whatever its use of inspection." },
      why: "When events differ widely in length, a duration driver follows the cost more closely than a transaction driver. Inspection hours capture that complex products use four times as much inspection time.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1a-06", o: "b1a", type: "mc", marks: 2, diff: 1,
      stem: "In activity-based costing, a cost driver is ________. Which words correctly complete this sentence?",
      options: [
        "the manager responsible for setting and meeting an activity's budget",
        "the factor that causes the cost of an activity to change",
        "the total cost collected for one activity",
        "the product that uses an activity most"
      ],
      answer: 1,
      wrong: { 0: "A manager may be accountable for a pool, but does not cause its cost to change.", 2: "The total cost collected for an activity is the cost pool.", 3: "The heaviest user of an activity is a product, not the driver of its cost." },
      why: "A cost driver is whatever makes an activity's cost rise or fall, such as the number of set-ups for set-up costs. Products are charged by their use of it.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1a-07", o: "b1a", type: "mc", marks: 2, diff: 2,
      stem: "At Hesketh Ltd, moving materials from stores to the production lines costs the same per trip, however heavy the load. What is the most suitable cost driver for materials handling?",
      options: ["Kilograms of material used", "Number of units produced", "Value of material issued", "Number of moves"],
      answer: 3,
      wrong: { 0: "Each trip costs the same whatever the weight, so kilograms do not drive the cost.", 1: "Units made do not set the number of trips: one trip may supply many units.", 2: "Expensive material costs no more to carry, so value does not drive the cost." },
      why: "The cost arises once per trip, so the number of material movements has the cause-and-effect link a good driver needs.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1a-08", o: "b1a", type: "mc", marks: 2, diff: 2,
      stem: "Lowther Ltd's customer service team costs $180,000 a year. Most of its time goes on handling customer orders, each taking a similar time. Which of the following would NOT be a suitable cost driver for this pool?",
      options: ["Number of customer orders handled", "Number of order lines processed", "Factory machine hours", "Number of customer calls logged"],
      answer: 2,
      wrong: { 0: "Orders are the main cause of the team's work, so this is a suitable driver.", 1: "Order lines rise with the work of processing orders, so they are a reasonable driver.", 3: "Calls are part of handling orders and rise with them, so they are a reasonable driver." },
      why: "Factory machine hours have no cause-and-effect link with the work of the customer service team, so they would spread its cost in a way unrelated to what causes it.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1a-09", o: "b1a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about cost drivers. (1) Facility-sustaining costs have no driver that links them to particular products. (2) Machine hours can be a suitable driver for machine running costs under ABC. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: unit-level costs are still charged by a volume driver.", 1: "Statement 1 is also correct: rent and site security do not vary with any product's activity.", 3: "Both statements describe ABC correctly." },
      why: "Site-wide costs have no product driver, so any sharing is arbitrary. Running costs vary with machine time, so machine hours are the right unit-level driver; ABC adds drivers, it does not ban volume ones.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1a-10", o: "b1a", type: "mr", marks: 2, diff: 2,
      stem: "Marta manages despatch at Corwen Ltd. Its costs depend mainly on how many deliveries are made and how far the vans travel. Which TWO of the following are suitable cost drivers for despatch costs?",
      options: ["Number of deliveries made", "Units produced in the factory", "Miles travelled by delivery vans", "Direct labour hours in production", "Sales value of goods despatched"],
      answer: [0, 2],
      wrong: { 1: "Production volume does not decide how many trips are made or how far.", 3: "Factory labour hours have no link to despatch work.", 4: "A valuable order costs no more to deliver than a cheap one of the same size." },
      why: "Marta says despatch cost is caused by the number of deliveries and the distance driven, so those are the measures with a cause-and-effect link.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1a-11", o: "b1a", type: "mc", marks: 2, diff: 2,
      stem: "Stannard Ltd's engineering department spends its time changing product designs at customers' request. The time spent per change is similar. Which level of the cost hierarchy is this cost, and what is its driver?",
      options: [
        "Unit level, driven by units produced",
        "Batch level, driven by set-ups",
        "Product sustaining, driven by engineering changes",
        "Facility sustaining, with no driver linked to products"
      ],
      answer: 2,
      wrong: { 0: "A design change costs the same whether 10 or 10,000 units follow, so it is not unit level.", 1: "Changes are made to a product's design, not each time a batch is run.", 3: "The cost is caused by particular products' changes, so it can be traced to them." },
      why: "Design changes support particular products whatever their volume, so they are product-sustaining, and the number of engineering changes causes the cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1a-12", o: "b1a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about choosing cost drivers true or false?",
      rows: [
        "One activity can have its costs split into two pools with different drivers.",
        "A single driver should be used for all pools so that results can be compared.",
        "A driver should be chosen for its link with the cost, not for convenience alone.",
        "A duration driver is always better than a transaction driver."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Pools can be split where parts of an activity have different causes. One driver for all is traditional absorption. Cause matters first. A duration driver is more accurate only when events vary in length, and costs more to record.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1a-13", o: "b1a", type: "mc", marks: 2, diff: 3,
      stem: "Petra, at Ashgill Ltd, wants a driver for purchasing. Each purchase order takes the same time to raise, and some products need many small orders. Her colleague suggests the value of materials bought, as it is already in the ledger. What is the main weakness of his suggestion?",
      options: [
        "Material values change every year with inflation",
        "Products with costly materials would bear too much",
        "The ledger figure would not be accurate enough",
        "Purchasing should not be charged to products at all"
      ],
      answer: 1,
      wrong: { 0: "Inflation affects all products alike; the real problem is the lack of a causal link.", 2: "The ledger figure is accurate; it just does not measure what causes the cost.", 3: "Purchasing is caused by products' material needs, so it can and should be charged to them." },
      why: "Each order costs the same to raise, so the number of orders causes the cost. Value-based charging would load products with costly materials and under-charge those needing many small, cheap orders.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1a-14", o: "b1a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following costs is a batch-level cost?",
      options: ["Insurance of the factory", "Direct material used in each unit", "Research on a product's next version", "Cleaning a mixing vat between runs"],
      answer: 3,
      wrong: { 0: "Factory insurance keeps the whole site going, so it is facility sustaining.", 1: "Material in each unit varies with output, so it is unit level.", 2: "Research supports one product whatever its volume, so it is product sustaining." },
      why: "The vat is cleaned once per run, however much is made in the run, so the cost varies with the number of batches.",
      rev: ["solve", "fact"]
    },

    // b1b: cost per driver and cost per unit
    {
      id: "b1b-01", o: "b1b", type: "num", marks: 2, diff: 1,
      stem: "Cassow Ltd's set-up pool costs $84,000 for the year. Product Lark is made in 140 batches and product Wren in 100 batches, with one set-up per batch. What is the cost per set-up? Give your answer to the nearest $.",
      answer: { value: 350, dp: 0, unit: "$" },
      steps: [
        "Total set-ups = 140 + 100 = 240.",
        "Cost per set-up = $84,000 ÷ 240 = $350."
      ],
      why: "The cost driver rate is the cost of the pool divided by the total driver volume of all products.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1b-02", o: "b1b", type: "mc", marks: 2, diff: 2,
      stem: "Hobart Ltd's ordering costs are $45,000 a year. Using the data below, what is the ordering overhead per unit of product Quill under activity-based costing?",
      table: { caption: "Hobart Ltd: annual data", head: ["Product", "Output (units)", "Purchase orders"], rows: [["Pike", "6,000", 100], ["Quill", "1,500", 50]] },
      options: ["$6", "$5", "$300", "$10"],
      answer: 3,
      wrong: { 0: "This spreads the pool over all 7,500 units, the volume basis ABC replaces.", 1: "This is Pike's figure: 100 × $300 ÷ 6,000.", 2: "This is the cost per order, not per unit of Quill." },
      why: "Cost per order = $45,000 ÷ 150 = $300. Quill bears 50 × $300 = $15,000, spread over its 1,500 units: $10 a unit.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1b-03", o: "b1b", type: "num", marks: 2, diff: 2,
      stem: "Fenna Ltd makes two products. Using the data below, what is the overhead cost per unit of a Crest under activity-based costing? Give your answer to the nearest $.",
      table: { caption: "Fenna Ltd: overheads and drivers", head: ["Item", "Total", "Dune", "Crest"], rows: [["Output (units)", "", "3,000", "500"], ["Machine hours per unit", "", 2, 4], ["Machining overhead (driver: machine hours)", "$96,000", "", ""], ["Set-up overhead (driver: set-ups)", "$50,000", 15, 35], ["Inspection overhead (driver: inspections)", "$30,000", 20, 40]] },
      answer: { value: 158, dp: 0, unit: "$" },
      steps: [
        "Machine hours: Dune 3,000 × 2 = 6,000; Crest 500 × 4 = 2,000; total 8,000. Rate = $96,000 ÷ 8,000 = $12.",
        "Cost per set-up = $50,000 ÷ 50 = $1,000; cost per inspection = $30,000 ÷ 60 = $500.",
        "Crest: 2,000 × $12 + 35 × $1,000 + 40 × $500 = $24,000 + $35,000 + $20,000 = $79,000.",
        "Per unit = $79,000 ÷ 500 = $158."
      ],
      why: "Each pool is divided by its total driver volume, Crest is charged for its usage of each driver, and the total is spread over Crest's own 500 units.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1b-04", o: "b1b", type: "num", marks: 2, diff: 3,
      stem: "Plinth Co makes 2,500 Embers a year, with direct costs of $20 a unit. Using the data below, what is the full cost of an Ember under activity-based costing? Give your answer to two decimal places.",
      table: { caption: "Plinth Co: activity data", head: ["Activity", "Cost", "Total driver volume", "Used by Embers"], rows: [["Batch handling", "$60,000", "200 batches", "40 batches"], ["Customer orders", "$36,000", "300 orders", "90 orders"], ["Machining", "$90,000", "6,000 machine hours", "0.8 machine hours a unit"]] },
      answer: { value: 41.12, dp: 2, unit: "$" },
      steps: [
        "Batch handling: $60,000 ÷ 200 = $300 a batch; Embers 40 × $300 = $12,000.",
        "Orders: $36,000 ÷ 300 = $120 an order; Embers 90 × $120 = $10,800.",
        "Machining: $90,000 ÷ 6,000 = $15 an hour; Embers 2,500 × 0.8 = 2,000 hours × $15 = $30,000.",
        "Overhead = $12,000 + $10,800 + $30,000 = $52,800; ÷ 2,500 = $21.12 a unit.",
        "Full cost = $20 + $21.12 = $41.12."
      ],
      why: "Full ABC cost adds the direct cost to the overhead per unit, which comes from each pool's driver rate times the product's driver usage, spread over its output.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1b-05", o: "b1b", type: "mc", marks: 2, diff: 2,
      stem: "Ormsby Ltd makes 12,000 units of A in batches of 300 and 4,000 units of B in batches of 100. Each batch needs one set-up, and set-ups cost $64,000 in total. What is the set-up cost per unit of B?",
      options: ["$4.00", "$16.00", "$2.67", "$8.00"],
      answer: 3,
      wrong: { 0: "This spreads $64,000 over all 16,000 units, ignoring batches.", 1: "This charges the whole pool to B, though A has as many set-ups.", 2: "This is A's figure: 40 × $800 ÷ 12,000." },
      why: "Batches: A 12,000 ÷ 300 = 40; B 4,000 ÷ 100 = 40. Cost per set-up = $64,000 ÷ 80 = $800. B bears 40 × $800 = $32,000 over 4,000 units: $8.00.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1b-06", o: "b1b", type: "num", marks: 2, diff: 2,
      stem: "Carrow Accountants uses activity-based costing to cost its clients. Using the data below, what is the overhead cost of serving client Dellow, who needs 8 meetings, 3 tax returns and 2 partner reviews in the year? Give your answer to the nearest $.",
      table: { caption: "Carrow Accountants: activity data", head: ["Activity", "Annual cost", "Annual driver volume"], rows: [["Client meetings", "$90,000", "600 meetings"], ["Tax return processing", "$50,000", "1,000 returns"], ["Partner reviews", "$40,000", "400 reviews"]] },
      answer: { value: 1550, dp: 0, unit: "$" },
      steps: [
        "Rates: $90,000 ÷ 600 = $150 a meeting; $50,000 ÷ 1,000 = $50 a return; $40,000 ÷ 400 = $100 a review.",
        "Dellow: 8 × $150 + 3 × $50 + 2 × $100 = $1,200 + $150 + $200 = $1,550."
      ],
      why: "ABC works the same way in a service firm: a rate per driver for each activity, charged by the client's use of each.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1b-07", o: "b1b", type: "mc", marks: 2, diff: 2,
      stem: "Selby Ltd makes 2,000 units of product Zeta out of a total output of 10,000 units. Using the data below, what overhead does activity-based costing charge to Zeta for the year?",
      table: { caption: "Selby Ltd: activity data", head: ["Activity", "Cost", "Total driver volume", "Used by Zeta"], rows: [["Receiving materials", "$30,000", "600 deliveries", "120 deliveries"], ["Despatching goods", "$48,000", "400 despatches", "150 despatches"]] },
      options: ["$15,600", "$21,900", "$24,000", "$18,000"],
      answer: 2,
      wrong: { 0: "This gives Zeta 20% of $78,000 because it makes 20% of output, a volume basis.", 1: "This applies each rate to the other activity's driver: 150 × $50 + 120 × $120.", 3: "This includes despatching only and leaves out receiving." },
      why: "Rates: $30,000 ÷ 600 = $50 a delivery; $48,000 ÷ 400 = $120 a despatch. Zeta: 120 × $50 + 150 × $120 = $6,000 + $18,000 = $24,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1b-08", o: "b1b", type: "num", marks: 2, diff: 1,
      stem: "Morland Ltd's machining pool costs $210,000. It makes 5,000 units of M, each taking 1.5 machine hours, and 3,000 units of N, each taking 2.5 machine hours. What is the cost per machine hour? Give your answer to the nearest $.",
      answer: { value: 14, dp: 0, unit: "$" },
      steps: [
        "Machine hours: M 5,000 × 1.5 = 7,500; N 3,000 × 2.5 = 7,500; total 15,000.",
        "Cost per machine hour = $210,000 ÷ 15,000 = $14."
      ],
      why: "The total driver volume comes from each product's output times its hours per unit; the pool is divided by that total.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1b-09", o: "b1b", type: "mc", marks: 2, diff: 3,
      stem: "Rudd Ltd makes 9,000 units of product R a year in batches of 500, with one set-up per batch at $600 a set-up. A customer asks for faster delivery, so batches will halve to 250 units. By how much will the set-up cost per unit of R rise?",
      options: ["$0.60", "$1.20", "$2.40", "$3.60"],
      answer: 1,
      wrong: { 0: "This halves the set-up cost per unit instead of doubling it.", 2: "This is the new set-up cost per unit, not the rise.", 3: "This adds the old and new costs per unit together." },
      why: "Now 18 set-ups × $600 ÷ 9,000 = $1.20 a unit. With 36 batches it is 36 × $600 ÷ 9,000 = $2.40. The rise is $1.20: halving batch size doubles batch-level cost per unit.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1b-10", o: "b1b", type: "mc", marks: 2, diff: 1,
      stem: "Which is the correct order of the steps in activity-based costing?",
      options: [
        "Choose drivers; identify activities; charge products; work out cost per driver",
        "Identify activities; choose drivers; work out cost per driver; charge products",
        "Work out cost per driver; identify activities; choose drivers; charge products",
        "Charge products; identify activities; work out cost per driver; choose drivers"
      ],
      answer: 1,
      wrong: { 0: "Drivers cannot be chosen before the activities they drive are known.", 2: "A cost per driver needs a pool and a driver first.", 3: "Products can only be charged once the rates are known." },
      why: "Costs are gathered by activity, a driver is chosen for each pool, each pool is divided by its total driver volume, and products are charged by their usage.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1b-11", o: "b1b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about calculating costs with ABC true or false?",
      rows: [
        "A cost driver rate is the pool cost divided by the total driver volume of all products.",
        "A product's overhead per unit is its total ABC charge divided by the output of all products.",
        "The overheads charged to all products together equal the total of the cost pools.",
        "A product made in larger batches bears less set-up cost per unit, other things equal."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Rates use total driver volume. Each product's charge is spread over its own output only. ABC charges every pool out in full. Larger batches mean fewer set-ups for the same output, so less set-up cost per unit.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1b-12", o: "b1b", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO figures are needed to calculate the cost driver rate for an activity?",
      options: ["The total cost of the activity's pool", "The output of the product being costed", "The total volume of the driver for all products", "The selling price of each product", "The budgeted labour hours of the factory"],
      answer: [0, 2],
      wrong: { 1: "A product's output is needed later, to turn its charge into a cost per unit.", 3: "Selling prices play no part in costing overheads.", 4: "Labour hours matter only if labour hours are the driver of this pool." },
      why: "The cost driver rate is the pool cost divided by the total volume of its driver across all products.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1b-13", o: "b1b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) A cost driver rate must be calculated for each activity cost pool. (2) Under ABC, a product's set-up cost per unit does not depend on its batch size. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: smaller batches mean more set-ups for the same output.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: each pool has its own driver and rate." },
      why: "Each activity pool has its own driver and so its own rate. Set-up cost per unit rises as batches get smaller, because more set-ups are needed for the same output.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1b-14", o: "b1b", type: "num", marks: 2, diff: 2,
      stem: "Tilney Ltd's quality control pool costs $72,000. Product Fen is made in 30 batches and product Moss in 15 batches; each batch of Fen is inspected twice and each batch of Moss six times. Moss output is 4,500 units. What is the quality control cost per unit of Moss? Give your answer to two decimal places.",
      answer: { value: 9.6, dp: 2, unit: "$" },
      steps: [
        "Inspections: Fen 30 × 2 = 60; Moss 15 × 6 = 90; total 150.",
        "Cost per inspection = $72,000 ÷ 150 = $480.",
        "Moss: 90 × $480 = $43,200; ÷ 4,500 units = $9.60."
      ],
      why: "The driver volume is built up from batches times inspections per batch, then the pool is divided by the total and Moss is charged for its 90 inspections.",
      rev: ["solve", "fact"]
    },

    // b1c: comparing ABC with traditional absorption
    {
      id: "b1c-01", o: "b1c", type: "mc", marks: 2, diff: 2,
      stem: "Quarry Ltd makes 20,000 Standards and 2,000 Deluxes, each taking 1 labour hour. It absorbs its overheads of $440,000 with one rate per labour hour. Under ABC, set-ups of $200,000 are charged per set-up (Standard 10, Deluxe 40) and machining of $240,000 per machine hour (Standard 1 hour a unit, Deluxe 2). How does ABC change the overhead per Deluxe?",
      options: ["It rises by $80", "It falls by $8", "It rises by $100", "It rises by $60"],
      answer: 0,
      wrong: { 1: "This is the change for the Standard, which falls from $20 to $12.", 2: "This is the ABC overhead per Deluxe, not the change from $20.", 3: "This charges set-ups only: 40 × $4,000 ÷ 2,000 = $80, less the $20, and leaves out machining." },
      why: "Traditional: $440,000 ÷ 22,000 = $20 a unit. ABC: set-ups $4,000 each; machining $10 an hour. Deluxe: 40 × $4,000 + 4,000 × $10 = $200,000 ÷ 2,000 = $100. It rises by $80.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1c-02", o: "b1c", type: "mc", marks: 2, diff: 1,
      stem: "Kellet Ltd absorbs all its production overheads per direct labour hour. Most of its overheads are set-up and ordering costs. Which of its products is most likely to be under-costed?",
      options: [
        "A product made in long runs of large batches",
        "A product with average batch sizes and labour time",
        "A product with the most labour hours per unit",
        "A product made in many small, complex batches"
      ],
      answer: 3,
      wrong: { 0: "Long runs cause few set-ups and orders, so this product is more likely over-costed.", 1: "An average user of activities is charged about the right amount.", 2: "A labour hour rate loads this product heavily, so it is more likely over-costed." },
      why: "Set-up and ordering costs follow batches, but a labour hour rate spreads them by volume. A product with many small batches causes much of the cost and is charged little.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1c-03", o: "b1c", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are advantages of activity-based costing over traditional absorption costing?",
      options: [
        "It is cheaper to run than a single absorption rate",
        "It gives product costs that better reflect the activities used",
        "It removes the need to share out any overheads arbitrarily",
        "It shows managers the cost of activities, helping them control cost",
        "It treats all overheads as variable costs"
      ],
      answer: [1, 3],
      wrong: { 0: "ABC needs more data and analysis, so it costs more to run.", 2: "Facility-sustaining costs still have no product driver and are shared out arbitrarily.", 4: "ABC charges fixed and variable overheads alike; it does not make them variable." },
      why: "ABC charges overheads by the activities that cause them, giving truer product costs, and the cost of each activity becomes visible, so managers can reduce work that adds no value.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1c-04", o: "b1c", type: "mr", marks: 2, diff: 2,
      stem: "The finance director of Wardle Ltd is doubtful about introducing ABC. Which TWO of the following are valid limitations of ABC that she could raise?",
      options: [
        "It is costly and time-consuming to set up and keep up to date",
        "It cannot be used by service businesses",
        "Choosing drivers needs judgement, and some costs have more than one cause",
        "It ignores overheads altogether",
        "It can only cost a business that makes one product"
      ],
      answer: [0, 2],
      wrong: { 1: "Banks, hospitals and accountancy firms use ABC; services are a common setting.", 3: "ABC is a way of charging overheads; it does not ignore them.", 4: "ABC is most useful with many different products." },
      why: "ABC needs analysis of activities and records of driver volumes, which take time and money, and driver choice can be arbitrary when an activity has several causes.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1c-05", o: "b1c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about ABC and traditional absorption costing true or false?",
      rows: [
        "If all products use activities in proportion to their volume, ABC and traditional costs will be similar.",
        "ABC is still a form of absorption costing.",
        "ABC costs can be used for every short-term decision without adjustment.",
        "A single plant-wide rate suits a business with very varied products and high overheads."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "If activity use follows volume, a volume rate gets the same answer. ABC absorbs fixed overheads into product costs, so a decision still needs its relevant costs only. Varied products and high overheads are where one rate distorts most.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1c-06", o: "b1c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following businesses would gain the LEAST from moving to activity-based costing?",
      options: [
        "A printer of thousands of short, custom jobs",
        "A maker of one product in one size",
        "A furniture maker with a wide range and small batches",
        "A hospital treating many kinds of patient"
      ],
      answer: 1,
      wrong: { 0: "Many short, varied jobs cause batch costs that a volume rate spreads poorly.", 2: "A wide range in small batches is exactly where ABC changes costs most.", 3: "Patients use very different activities, so ABC gives far better costs." },
      why: "With a single product, all overhead ends up in that product whatever the basis, so ABC's extra cost buys almost no better information.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1c-07", o: "b1c", type: "mc", marks: 2, diff: 3,
      stem: "Glint Ltd makes 1,000 Glints a year, selling at $45 with direct costs of $18 a unit. It absorbs overhead at $6 per labour hour, and a Glint takes 2 labour hours. Under ABC, Glints would be charged for 12 set-ups at $1,500 each and 26 purchase orders at $500 each. What profit or loss per Glint does ABC show?",
      options: ["$15 profit", "$14 profit", "$4 loss", "$16 loss"],
      answer: 2,
      wrong: { 0: "This is the profit with traditional absorption: $45 − $18 − $12.", 1: "This leaves out the direct cost: $45 − $31.", 3: "This deducts both the traditional and the ABC overhead." },
      why: "ABC overhead = (12 × $1,500 + 26 × $500) ÷ 1,000 = $31,000 ÷ 1,000 = $31. Result = $45 − $18 − $31 = −$4, a loss of $4 a unit that the labour hour rate hid.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1c-08", o: "b1c", type: "mc", marks: 2, diff: 1,
      stem: "Compared with ABC, absorbing all overheads on machine hours tends to ________ the cost of simple products made in large volumes. Which word correctly completes this sentence?",
      options: ["understate", "overstate", "not change", "remove"],
      answer: 1,
      wrong: { 0: "Complex, low-volume products are the ones understated by a volume rate.", 2: "Batch and product costs spread by volume do change the result.", 3: "Absorption charges overheads to products; it does not remove any." },
      why: "A volume rate loads batch and support costs onto products in proportion to their hours, so high-volume products bear costs that small-batch products actually cause.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1c-09", o: "b1c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) ABC gives more accurate product costs where overheads are driven by batches and product support. (2) ABC removes the need to apportion any overheads arbitrarily. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: facility-sustaining costs still have no product driver.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: this is the main reason for using ABC." },
      why: "ABC follows the drivers of batch and product-level costs, so costs improve. But site costs such as rent still have to be shared out on some arbitrary basis.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1c-10", o: "b1c", type: "num", marks: 2, diff: 3,
      stem: "Tarn Ltd absorbs its overheads of $300,000 with one rate per machine hour. It makes 8,000 Lights (0.5 machine hours each) and 2,000 Heavies (3 machine hours each). Under ABC, set-ups of $120,000 would be charged per set-up (20 for each product) and machining of $180,000 per machine hour. What is the ABC overhead per Light? Give your answer to two decimal places.",
      answer: { value: 16.5, dp: 2, unit: "$" },
      steps: [
        "Machine hours: Lights 8,000 × 0.5 = 4,000; Heavies 2,000 × 3 = 6,000; total 10,000.",
        "Cost per set-up = $120,000 ÷ 40 = $3,000; machining rate = $180,000 ÷ 10,000 = $18.",
        "Lights: 20 × $3,000 + 4,000 × $18 = $60,000 + $72,000 = $132,000.",
        "Per unit = $132,000 ÷ 8,000 = $16.50 (traditional: $30 × 0.5 = $15)."
      ],
      why: "Lights cause half the set-ups but a small share of machine time, so ABC charges them more than the machine hour rate did: $16.50 against $15.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1c-11", o: "b1c", type: "mc", marks: 2, diff: 2,
      stem: "After moving to ABC, Hurst Ltd finds that its low-volume Premium range costs far more than its old absorption cost showed, and makes a loss at its current price. Which response is the most sensible first step?",
      options: [
        "Drop the Premium range at once",
        "Return to the old absorption rate, which showed a profit",
        "Review the Premium price and how it is made, such as batch sizes",
        "Raise the prices of all products by the same percentage"
      ],
      answer: 2,
      wrong: { 0: "ABC costs include shared fixed costs that may not be saved, and the range may support other sales.", 1: "The old rate hid the cost; going back would keep the wrong information.", 3: "A flat rise ignores ABC's finding that other products were over-costed." },
      why: "ABC shows which activities make Premium costly. The firm can reprice it or cut those activities, for example with larger batches, before any decision to drop it on relevant costs.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1c-12", o: "b1c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following conditions make it more likely that ABC will change product costs a great deal from traditional absorption?",
      options: [
        "Overheads are a small part of total cost",
        "Products differ widely in batch size and complexity",
        "All products are made in batches of the same size",
        "Batch and product-support costs make up much of overhead",
        "The business makes only one product"
      ],
      answer: [1, 3],
      wrong: { 0: "If overheads are small, any basis gives similar total costs.", 2: "Equal batches spread batch costs in line with volume.", 4: "One product bears all the overhead whatever the method." },
      why: "ABC changes costs most when much of the overhead is caused by batches and support, and products use those activities very differently from their share of volume.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1c-13", o: "b1c", type: "mc", marks: 2, diff: 3,
      stem: "Cleeve Ltd uses one machine hour rate. A rival using ABC has cut its price on Cleeve's best-selling, high-volume product, and Cleeve is losing sales of it. Cleeve's low-volume specials sell well. What is the most likely explanation?",
      options: [
        "Cleeve over-costs and so overprices its high-volume product",
        "Cleeve under-costs its high-volume product and prices it too low",
        "The rival must be selling below its own variable cost",
        "Machine hours always overstate the costs of specials"
      ],
      answer: 0,
      wrong: { 1: "If it were under-costed and cheap, Cleeve would be winning, not losing, its sales.", 2: "The rival's better costing explains a lower price without selling below cost.", 3: "A machine hour rate tends to understate specials, which is why they look cheap and sell well." },
      why: "A volume rate loads batch costs onto the high-volume product, so cost-based prices are too high there and too low for the specials. A rival with ABC prices more accurately.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1c-14", o: "b1c", type: "match", marks: 2, diff: 1,
      stem: "For each feature, say whether it describes traditional absorption costing or activity-based costing.",
      rows: ["One rate for all production overhead", "Separate cost pools, each with its own driver", "Batch costs charged per set-up", "Cheap to run but may distort product costs"],
      cols: ["Traditional absorption", "Activity-based costing"],
      answer: [0, 1, 1, 0],
      why: "Traditional absorption uses one volume rate, simple but distorting where overheads are not volume-driven. ABC uses pools and drivers, charging batch costs by batches.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1b-15", o: "b1b", type: "num", marks: 2, diff: 2,
      stem: "Durnford Ceramics Co makes two ranges of floor tile, Classic and Studio. Classic is made in long runs for builders' merchants; Studio is made to order in short runs for designers and delivered in small loads. The company is moving to activity-based costing for its set-up and handling overheads. Set-ups are driven by production runs and handling by deliveries to customers. The year's figures are in the table. What is the activity-based overhead per square metre of Studio? Give your answer to two decimal places.",
      table: { caption: "Durnford Ceramics Co: the year's activity", head: ["Item", "Classic", "Studio", "Total"], rows: [["Output (square metres)", "60,000", "12,000", "72,000"], ["Production runs", "40", "80", "120"], ["Deliveries", "300", "500", "800"], ["Set-up costs ($)", "", "", "144,000"], ["Handling costs ($)", "", "", "96,000"]] },
      answer: { value: 13, dp: 2, unit: "$" },
      steps: [
        "Set-up rate = $144,000 ÷ 120 runs = $1,200 a run; Studio 80 × $1,200 = $96,000.",
        "Handling rate = $96,000 ÷ 800 deliveries = $120 a delivery; Studio 500 × $120 = $60,000.",
        "Studio overhead = $96,000 + $60,000 = $156,000; ÷ 12,000 m² = $13.00."
      ],
      why: "Each pool is divided by its own driver and charged to Studio for the runs and deliveries it causes. Spreading on square metres would give Studio only $3.33, hiding the cost of its short runs.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1b-16", o: "b1b", type: "mc", marks: 2, diff: 3,
      stem: "Ashcombe Print Co makes two products, Folio and Poster. It absorbs its overheads of $240,000 on direct labour hours: Folio, 20,000 units at 0.5 hours each; Poster, 5,000 units at 0.4 hours each. The overheads are machine set-ups of $180,000 (Folio 20 set-ups, Poster 70) and order processing of $60,000 (Folio 100 orders, Poster 300). The sales director, Marta, suspects Poster is underpriced. By how much would Poster's overhead per unit rise if activity-based costing were used?",
      options: ["$20.00", "$29.00", "$27.40", "$37.00"],
      answer: 1,
      wrong: { 0: "This leaves out order processing: set-ups alone give $28.00 a unit, $20.00 above the present $8.00.", 2: "This compares ABC with absorption on units ($240,000 ÷ 25,000 = $9.60), not on labour hours.", 3: "This is Poster's full ABC overhead per unit, not the rise from $8.00." },
      why: "Now: $240,000 ÷ 12,000 hours = $20 an hour × 0.4 = $8.00. ABC: set-ups $180,000 ÷ 90 = $2,000 × 70 = $140,000; orders $60,000 ÷ 400 = $150 × 300 = $45,000; $185,000 ÷ 5,000 = $37.00. Rise $29.00.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1c-15", o: "b1c", type: "mc", marks: 2, diff: 2,
      stem: "Merrow Valves Co makes one high-volume standard valve and dozens of low-volume custom valves. Overheads, mostly set-up, design and inspection, are 60% of its total cost and are absorbed on machine hours, which the standard valve uses most. Reports show the custom valves as very profitable and the standard valve as barely breaking even, yet rivals keep undercutting Merrow's price for the standard valve. What is the most likely effect of switching to activity-based costing?",
      options: [
        "The standard valve would take more overhead and custom valves less",
        "Total overhead would fall, as ABC removes non-value-adding costs",
        "Custom valves would take more overhead and the standard valve less",
        "Each valve's overhead would be the same, as machine hours drive cost"
      ],
      answer: 2,
      wrong: { 0: "This is the wrong way round: set-ups, design and inspection are caused mostly by the many small custom runs.", 1: "ABC shares out the same overhead differently; it does not by itself reduce it.", 3: "Set-up, design and inspection costs are driven by runs, designs and inspections, not machine hours." },
      why: "Absorbing on machine hours loads the high-volume valve with costs that the low-volume custom work causes. ABC charges custom valves for their set-ups, designs and inspections, so their cost rises and the standard valve's falls.",
      rev: ["solve", "fact"]
    },
    {
      id: "b1c-16", o: "b1c", type: "match", marks: 2, diff: 2,
      stem: "Thrale Cosmetics Co makes 300 products, many in small batches, and its overheads have grown to over half of total cost. Its board is considering activity-based costing and has asked Amira, the management accountant, to confirm some points before a decision. The production director fears that the new system will need months of data gathering and new software. Are the following statements true or false?",
      rows: [
        "ABC is most useful where overheads are a large share of cost and products use activities in different ways.",
        "Under ABC, a product made in small batches is charged more set-up cost per unit than one made in large batches.",
        "Introducing ABC costs time and money, so its benefits must be weighed against those costs.",
        "Some overheads, such as the factory rent, still have to be shared on an arbitrary basis under ABC."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 0, 0],
      why: "All four are true. ABC pays where overheads are high and products differ in the activities they use; small batches carry more set-ups per unit; the system is costly to set up and run; and facility-level costs still have no clear driver.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: [
    {
      id: "mtq-b1-01", area: "b", o: ["b1a", "b1b", "b1c"],
      scenario: "Wexley Ltd makes two products, the Kestrel and the Osprey. It has always absorbed its production overheads of $262,000 a year using a single rate per machine hour. Its new finance director, Imogen, believes the Osprey, a complex product made in small batches, is under-costed, and has analysed the overheads into three activity cost pools. The data for next year is below.",
      table: { caption: "Wexley Ltd: budget for next year", head: ["Item", "Total", "Kestrel", "Osprey"], rows: [["Output (units)", "", "4,000", "1,000"], ["Machine hours per unit", "", 1, 2], ["Machining overhead (machine hours)", "$150,000", "", ""], ["Set-up overhead (number of set-ups)", "$72,000", 8, 16], ["Purchasing overhead (purchase orders)", "$40,000", 30, 50]] },
      items: [
        {
          id: "mtq-b1-01-1", type: "num", marks: 2, diff: 1,
          stem: "What is the purchasing overhead per Osprey under activity-based costing? Give your answer to the nearest $.",
          answer: { value: 25, dp: 0, unit: "$" },
          steps: [
            "Cost per purchase order = $40,000 ÷ (30 + 50) = $500.",
            "Osprey: 50 × $500 = $25,000; ÷ 1,000 units = $25."
          ],
          why: "The pool is divided by the total number of orders, Osprey is charged for its 50 orders, and the charge is spread over its 1,000 units.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b1-01-2", type: "num", marks: 2, diff: 2,
          stem: "What is the total overhead per Osprey under activity-based costing? Give your answer to the nearest $.",
          answer: { value: 123, dp: 0, unit: "$" },
          steps: [
            "Machine hours: Kestrel 4,000 × 1 = 4,000; Osprey 1,000 × 2 = 2,000; total 6,000. Rate = $150,000 ÷ 6,000 = $25.",
            "Cost per set-up = $72,000 ÷ 24 = $3,000; cost per order = $40,000 ÷ 80 = $500.",
            "Osprey: 2,000 × $25 + 16 × $3,000 + 50 × $500 = $50,000 + $48,000 + $25,000 = $123,000.",
            "Per unit = $123,000 ÷ 1,000 = $123."
          ],
          why: "Each pool's driver rate is applied to Osprey's usage, the three charges are added, and the total is spread over Osprey's own output.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b1-01-3", type: "mc", marks: 2, diff: 2,
          stem: "What is the total overhead per Kestrel under activity-based costing?",
          options: ["$31.00", "$52.40", "$25.00", "$34.75"],
          answer: 3,
          wrong: { 0: "This leaves out purchasing: ($100,000 + $24,000) ÷ 4,000.", 1: "This spreads all $262,000 over all 5,000 units.", 2: "This includes machining only and leaves out set-ups and purchasing." },
          why: "Kestrel: 4,000 × $25 + 8 × $3,000 + 30 × $500 = $100,000 + $24,000 + $15,000 = $139,000, over 4,000 units = $34.75.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b1-01-4", type: "mc", marks: 2, diff: 1,
          stem: "What overhead per Osprey does Wexley's current single machine hour rate give?",
          options: ["$43.67", "$87.33", "$52.40", "$50.00"],
          answer: 1,
          wrong: { 0: "This is the rate for one machine hour, but an Osprey takes 2 hours.", 2: "This spreads $262,000 over all 5,000 units, a rate per unit, not per machine hour.", 3: "This charges only the machining pool at $25 an hour; the current rate absorbs all $262,000." },
          why: "Machine hours = 4,000 × 1 + 1,000 × 2 = 6,000. Rate = $262,000 ÷ 6,000 = $43.67 an hour, and an Osprey takes 2 hours: $87.33.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b1-01-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Wexley's move to ABC true or false?",
          rows: [
            "Osprey's high set-up and purchasing use per unit explains why ABC charges it more.",
            "If Osprey were made in larger batches, its ABC cost per unit would fall.",
            "The ABC costs show that Wexley should stop making the Osprey.",
            "Number of purchase orders is a suitable driver if each order takes similar effort."
          ],
          cols: ["True", "False"],
          answer: [0, 0, 1, 0],
          why: "Osprey uses 16 set-ups and 50 orders for 1,000 units. Larger batches cut set-ups. ABC costs include shared fixed costs, so dropping a product needs relevant costs and wider factors. Orders of similar effort make the order count a sound driver.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
