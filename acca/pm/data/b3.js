// ACCA PM part B3: Life-cycle costing. Original content (see acca/tools/FORMAT.md).
(window.ACCA_PM_DATA = window.ACCA_PM_DATA || {}).b3 = {
  lessons: {
    b3a: {
      cap: "Costs at each stage",
      tldr: "A product's costs run from development through launch, growth and maturity to its withdrawal, and most are committed at design.",
      icon: "cycle",
      points: [
        { h: "Five stages", t: "A product moves through **development**, **introduction**, **growth**, **maturity** and **decline**. Each stage has its own typical costs, and some fall before any unit is sold or after the last one." },
        { h: "Development", t: "**Research, design, prototypes, testing, market research** and setting up production (tooling, new equipment). Large costs with **no revenue** yet." },
        { h: "Introduction", t: "**Launch marketing and advertising**, building distribution, and high unit costs while volumes are low. Sales are small, so the product often makes a loss." },
        { h: "Growth", t: "Sales rise fast; **unit costs fall** with economies of scale and learning. Spending goes on **extra capacity**, marketing to win share, and meeting rivals who enter." },
        { h: "Maturity", t: "Sales level off and **prices come under pressure**. The focus is **cost control**, efficiency and marketing to defend share, with possible product updates to extend the life." },
        { h: "Decline", t: "Sales fall. Costs of **withdrawal**: decommissioning equipment, environmental clean-up, redundancy, writing off and selling off inventory, and ongoing support or warranty obligations." },
        { h: "Committed early", t: "Most of a product's life-cycle cost, often put at **70% to 90%**, is **committed at the design stage**, even though it is incurred later. Design decisions fix materials, processes and support needs." }
      ],
      visual: {
        kind: "flow", title: "Typical costs through the life cycle",
        steps: [
          { h: "Development", t: "Research, design, prototypes, tooling" },
          { h: "Introduction", t: "Launch marketing, low volumes, high unit cost" },
          { h: "Growth", t: "Extra capacity, marketing for share" },
          { h: "Maturity", t: "Cost control, price pressure, updates" },
          { h: "Decline", t: "Decommissioning, clean-up, inventory write-offs" }
        ]
      },
      terms: [
        { t: "Product life cycle", d: "The stages a product passes through from development to withdrawal: development, introduction, growth, maturity and decline." },
        { t: "Life-cycle costs", d: "All the costs of a product over its whole life, from research and design to withdrawal and disposal." },
        { t: "Committed cost", d: "A cost that has been made certain by a decision already taken, even if it will be paid later." },
        { t: "Decommissioning cost", d: "The cost of taking equipment or facilities out of use at the end of a product's life, including clean-up." }
      ],
      example: {
        scenario: "Ardale Ltd is planning a new electric lawnmower. Its finance team lists the costs: patent and design work, a launch television campaign, a second production line when sales take off, price cuts against rivals, and removing the line and recycling unsold stock at the end.",
        steps: [
          "Patent and design work: development, before any sale.",
          "Launch campaign: introduction.",
          "Second production line: growth, to meet rising demand.",
          "Price cuts against rivals and cost control: maturity.",
          "Removing the line and recycling stock: decline."
        ],
        answer: "Ardale's costs spread across all five stages, and the design work fixes much of what the later stages will cost."
      },
      traps: [
        { wrong: "Life-cycle costs are only production costs.", right: "They include research, design, marketing, support and withdrawal costs too." },
        { wrong: "Costs are committed when they are paid.", right: "Most are committed at design, long before they are incurred." },
        { wrong: "Decline brings no new costs.", right: "Withdrawal brings decommissioning, clean-up, redundancy and inventory write-offs." },
        { wrong: "Unit costs are lowest at introduction.", right: "Volumes are low then, so unit costs are high; they fall in growth." }
      ],
      check: {
        q: "In which stage are the costs of removing equipment and cleaning up a site most likely to arise?",
        options: ["Growth", "Maturity", "Decline"],
        answer: 2,
        why: "Decommissioning and clean-up happen when the product is withdrawn, at the end of its decline."
      }
    },
    b3b: {
      cap: "Whole-life unit cost",
      tldr: "Add every cost over the product's whole life and divide by every unit expected to be sold; compare with lifetime revenue for profit.",
      icon: "coins",
      points: [
        { h: "The calculation", t: "**Life-cycle cost per unit = total costs over the whole life ÷ total units over the whole life.** Include costs before launch and after the last sale." },
        { h: "What to include", t: "Research and development, design, tooling and set-up, production (variable and fixed for each year), marketing, distribution, customer support, and **decommissioning and disposal**." },
        { h: "Fixed costs per year", t: "Annual fixed costs are multiplied by the **number of years** of the life, not counted once." },
        { h: "Life-cycle profit", t: "**Life-cycle profit = total revenue over the life − total life-cycle costs.** Prices often change from stage to stage, so revenue is built up stage by stage." },
        { h: "Pricing from it", t: "A price that covers the life-cycle cost per unit plus the required margin makes sure **all** costs, including development and withdrawal, are recovered over the life." },
        { h: "Time value", t: "Over a long life, costs and revenues can be **discounted** to present values using factors given in the question; the method is the same, with each year's figure multiplied by its factor." },
        { h: "Annual reports mislead", t: "Annual accounts charge development to early years and withdrawal to late ones, so a product can look unprofitable at launch and very profitable later. Life-cycle figures show the **whole** picture." }
      ],
      visual: {
        kind: "chart", type: "bar", title: "Ivel Ltd: costs and revenue by stage ($'000)",
        x: "Stage", y: "$'000",
        series: [
          { label: "Costs", points: [["Development", 400], ["Introduction", 320], ["Growth", 410], ["Maturity", 530], ["Decline", 320]] },
          { label: "Revenue", points: [["Development", 0], ["Introduction", 300], ["Growth", 840], ["Maturity", 1000], ["Decline", 440]] }
        ],
        note: "The example's costs ($1,980,000 in all) by stage, with revenue at prices falling from $30 to $22: development comes before any sale and decline carries the decommissioning."
      },
      terms: [
        { t: "Life-cycle cost per unit", d: "Total costs over a product's whole life divided by the total units it is expected to sell." },
        { t: "Life-cycle profit", d: "Total revenue over a product's life less all its life-cycle costs." },
        { t: "Pre-production cost", d: "A cost incurred before production starts, such as research, design and tooling." }
      ],
      example: {
        scenario: "Ivel Ltd plans a product with a four-year life. Research and development costs $400,000 and launch marketing $150,000. Production costs $12 a unit plus fixed costs of $50,000 a year. Decommissioning at the end costs $30,000. Sales are expected to be 10,000, 30,000, 40,000 and 20,000 units.",
        steps: [
          "Total units = 10,000 + 30,000 + 40,000 + 20,000 = 100,000.",
          "Variable production = 100,000 × $12 = $1,200,000.",
          "Fixed production = 4 years × $50,000 = $200,000.",
          "Total costs = $400,000 + $150,000 + $1,200,000 + $200,000 + $30,000 = $1,980,000.",
          "Life-cycle cost per unit = $1,980,000 ÷ 100,000 = $19.80."
        ],
        answer: "Each unit must bring in at least $19.80 over the life for Ivel to recover every cost, not just the $14 of production cost per unit."
      },
      traps: [
        { wrong: "Include production costs only.", right: "Development, marketing and withdrawal costs belong in the total too." },
        { wrong: "Count an annual fixed cost once.", right: "Multiply it by the number of years it is paid." },
        { wrong: "Divide by the first year's sales.", right: "Divide by the units sold over the whole life." },
        { wrong: "Use one price for the whole life.", right: "Prices often fall in later stages; build revenue stage by stage." }
      ],
      check: {
        q: "A product's costs over its life total $600,000 and it will sell 40,000 units over that life. What is its life-cycle cost per unit?",
        options: ["$15", "$24", "$6.67"],
        answer: 0,
        why: "Life-cycle cost per unit = $600,000 ÷ 40,000 = $15."
      }
    },
    b3c: {
      cap: "Why use life cycles",
      tldr: "Life-cycle costing shows the full cost and profit of a product over its life, so design, pricing and launch decisions cover every cost.",
      icon: "bulb",
      points: [
        { h: "Full cost visible", t: "Traditional reports look at one year and treat research, design and withdrawal as period costs. Life-cycle costing shows **all** of a product's costs, so none are forgotten." },
        { h: "Better pricing", t: "Prices can be set to recover **all** life-cycle costs, including development and decommissioning, not just production cost." },
        { h: "Decisions at design", t: "As most costs are **committed at design**, seeing them early lets managers design out cost: fewer parts, easier servicing, cheaper disposal." },
        { h: "Go or no-go", t: "Comparing lifetime revenue with lifetime cost shows whether a product is worth launching at all, before costs are committed." },
        { h: "Short life cycles", t: "Where product lives are short (electronics, fashion), there is little time to recover development cost, so planning the whole life matters even more." },
        { h: "Control over the life", t: "Actual costs can be tracked against the life-cycle budget stage by stage, so overspends show early and the product's true profitability is known." },
        { h: "Longer view", t: "It encourages managers to think beyond one year's profit, and to include **environmental** and end-of-life costs, supporting sustainable decisions." },
        { h: "Customers too", t: "Life-cycle costing can be applied to **customers**: the costs of winning, serving and losing each one set against the revenue over the whole relationship show which customers really pay." }
      ],
      visual: {
        kind: "compare", title: "Annual reporting and life-cycle costing",
        cols: ["Annual reporting", "Life-cycle costing"],
        rows: [
          { h: "Time frame", cells: ["One financial year", "The product's whole life"] },
          { h: "Development cost", cells: ["Expense of the early years", "Part of the product's cost"] },
          { h: "Withdrawal cost", cells: ["Often unplanned and late", "Planned from the start"] },
          { h: "Pricing", cells: ["May cover production cost only", "Covers every cost of the life"] },
          { h: "Design decisions", cells: ["Costs seen after commitment", "Costs seen while still changeable"] }
        ]
      },
      terms: [
        { t: "Life-cycle costing", d: "Tracking and gathering all the costs and revenues of a product over its whole life, from design to withdrawal." },
        { t: "Life-cycle budget", d: "A plan of a product's costs and revenues for every stage of its life." }
      ],
      example: {
        scenario: "Boxmoor Ltd's annual accounts show its new tablet lost $300,000 in year 0, when development was written off, and made profits of $150,000, $250,000 and $100,000 in years 1 to 3 before a $50,000 disposal cost.",
        steps: [
          "Year 0 alone suggests the tablet was a failure.",
          "Years 1 and 2 alone suggest it is very profitable.",
          "Over the life: $150,000 + $250,000 + $100,000 = $500,000 of profit before development and disposal.",
          "Less development $300,000 and disposal $50,000: life-cycle profit = $150,000.",
          "Only the life-cycle view shows the tablet's true return."
        ],
        answer: "Life-cycle costing shows Boxmoor made $150,000 over the tablet's life, far below what its best years suggested."
      },
      traps: [
        { wrong: "Life-cycle costing is only for manufacturers.", right: "Services, projects, assets such as buildings, and even customers have life-cycle costs." },
        { wrong: "Its main benefit is a lower annual cost.", right: "Its benefit is seeing and managing all costs over the life, especially at design." },
        { wrong: "It is used after a product is withdrawn.", right: "It is most useful before launch, when costs can still be designed out." },
        { wrong: "It replaces the annual budget.", right: "It sits beside annual budgets, giving the whole-life view they lack." }
      ],
      check: {
        q: "Why is life-cycle costing most useful at the design stage?",
        options: ["Most costs are paid then", "Most costs are committed then", "No costs arise later"],
        answer: 1,
        why: "Design decisions fix most of a product's later costs, so seeing them at design lets managers change them while it is still cheap to do so."
      }
    }
  },
  questions: [
    // b3a: costs at each stage
    {
      id: "b3a-01", o: "b3a", type: "match", marks: 2, diff: 1,
      stem: "Hilbury Ltd is listing the costs of a new product. Match each cost with the stage of the life cycle in which it most likely arises.",
      rows: ["Building and testing prototypes", "A national advertising campaign to launch the product", "Removing the production line and cleaning up the site", "Adding a second shift as demand rises quickly"],
      cols: ["Development", "Introduction", "Growth", "Decline"],
      answer: [0, 1, 3, 2],
      why: "Prototypes come before launch; launch advertising belongs to introduction; decommissioning and clean-up come at withdrawal; capacity is added when sales grow quickly.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3a-02", o: "b3a", type: "mc", marks: 2, diff: 1,
      stem: "At which stage of a product's life cycle is the largest share of its life-cycle cost committed?",
      options: ["Decline, at withdrawal", "Introduction, at launch", "Maturity, when sales peak", "Design and development"],
      answer: 3,
      wrong: { 0: "Withdrawal costs are incurred in decline, but were largely committed at design.", 1: "By launch, the design that fixes most costs has already been decided.", 2: "Most cost may be incurred in maturity, but it was committed by earlier design choices." },
      why: "Design decisions fix materials, processes, support and disposal needs, so most life-cycle cost is committed then, even though it is incurred later.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3a-03", o: "b3a", type: "mc", marks: 2, diff: 2,
      stem: "Sales of Mortlake Ltd's garden chair have stopped growing, rivals are cutting prices and the company is focusing on cost control and small updates to the design. Which stage is the chair in?",
      options: ["Introduction", "Growth", "Maturity", "Decline"],
      answer: 2,
      wrong: { 0: "Introduction has small sales and heavy launch spending.", 1: "In growth, sales are still rising quickly.", 3: "In decline, sales are falling and withdrawal costs arise." },
      why: "Sales levelling off, price pressure from rivals and a focus on efficiency and updates to extend the life are the marks of maturity.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3a-04", o: "b3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following costs are most likely to arise in the decline stage of a product's life?",
      options: ["Market research into customer needs", "Decommissioning of specialised equipment", "Prototype testing", "Writing off and clearing unsold inventory", "Launch advertising"],
      answer: [1, 3],
      wrong: { 0: "Market research to shape the product comes in development.", 2: "Prototypes are tested before launch, in development.", 4: "Launch advertising belongs to introduction." },
      why: "As a product is withdrawn, its equipment is taken out of use and remaining inventory is sold off or written off.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3a-05", o: "b3a", type: "mc", marks: 2, diff: 1,
      stem: "The costs of research, design and tooling for a new product are incurred ________. Which words correctly complete this sentence?",
      options: ["before any revenue is earned", "evenly over the product's life", "mainly in the decline stage", "only after the product breaks even"],
      answer: 0,
      wrong: { 1: "These costs are concentrated at the start, not spread evenly.", 2: "Decline brings withdrawal costs, not research and design.", 3: "They must be spent before the product can be sold at all." },
      why: "Development costs come before launch, so they must be recovered from later sales, which is why the whole life has to be considered.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3a-06", o: "b3a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about costs over the product life cycle true or false?",
      rows: [
        "Unit costs are usually highest in the introduction stage.",
        "A cost is committed only when it is paid.",
        "Environmental clean-up can be a cost of the decline stage.",
        "Marketing costs arise only in the introduction stage."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Low volumes at launch make unit costs high. A cost is committed when a decision makes it certain, often at design. Clean-up arises at withdrawal. Marketing continues to win and defend share in growth and maturity.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3a-07", o: "b3a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) In the growth stage, unit costs tend to fall as volumes rise. (2) Most of a product's life-cycle cost is incurred in the development stage. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: most cost is committed at development but incurred later.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: economies of scale and learning lower unit costs." },
      why: "Rising volumes bring economies of scale and learning, so unit costs fall in growth. Development commits most cost, but production, marketing and support costs are incurred later.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3a-08", o: "b3a", type: "mc", marks: 2, diff: 2,
      stem: "Ezra is reviewing a new phone at Corsley Ltd. Sales are low, the company is spending heavily on advertising and building its retail network, and the product is making a loss. Which stage is it in?",
      options: ["Development stage", "Introduction", "Growth stage", "Maturity stage"],
      answer: 1,
      wrong: { 0: "In development there are no sales at all.", 2: "Growth has rapidly rising sales and falling unit costs.", 3: "Maturity has high, steady sales and price pressure." },
      why: "Low sales, heavy launch marketing, new distribution and losses are typical of introduction.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3a-09", o: "b3a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT usually a cost of the development stage?",
      options: ["Designing the product", "Testing prototypes", "Buying tooling for production", "Recycling returned products"],
      answer: 3,
      wrong: { 0: "Design is the core of development.", 1: "Prototype testing happens before launch.", 2: "Tooling is set up before production starts." },
      why: "Recycling returned products happens after the product is in use or being withdrawn, not before launch.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3a-10", o: "b3a", type: "mr", marks: 2, diff: 2,
      stem: "Sales of Caddon Ltd's fitness tracker are rising fast and rivals are entering the market. Which TWO costs is Caddon most likely to face now?",
      options: ["Prototype testing", "Extra production capacity", "Decommissioning equipment", "Marketing to win market share", "Clearing obsolete inventory"],
      answer: [1, 3],
      wrong: { 0: "Prototypes are tested before launch.", 2: "Equipment is decommissioned at withdrawal.", 4: "Obsolete inventory is cleared in decline." },
      why: "In growth, demand rises and rivals arrive, so capacity is added and marketing is used to win and hold share.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3a-11", o: "b3a", type: "mc", marks: 2, diff: 3,
      stem: "Rowena, finance director of Ellesby Ltd, says: 'We should cut the design budget, since design is a small share of what we spend on a product.' What is the best reply?",
      options: [
        "Design is small, so cutting it saves little",
        "Design fixes most later costs, so cuts may cost more",
        "Design costs are incurred in decline, so they can wait",
        "Design costs are fixed, so they cannot be cut"
      ],
      answer: 1,
      wrong: { 0: "The design spend itself may be small, but it decides most later costs.", 2: "Design comes before launch, not in decline.", 3: "A design budget can be cut; the question is whether it should be." },
      why: "Though design spending is a small part of the total, it fixes most of the product's later costs. Skimping on it can lock in higher production, support and disposal costs.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3a-12", o: "b3a", type: "match", marks: 2, diff: 2,
      stem: "Match each feature with the stage of the life cycle it describes.",
      rows: ["Sales fall and the product is withdrawn", "Sales level off and prices come under pressure", "Sales rise quickly and unit costs fall", "Sales are low and launch costs are high"],
      cols: ["Introduction", "Growth", "Maturity", "Decline"],
      answer: [3, 2, 1, 0],
      why: "Each stage has its pattern: low sales and launch costs in introduction, fast-rising sales in growth, flat sales and price pressure in maturity, falling sales and withdrawal in decline.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3a-13", o: "b3a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is a cost a business is likely to incur after the last unit of a product has been sold?",
      options: ["Launch advertising", "Prototype design", "Warranty repairs", "Production tooling"],
      answer: 2,
      wrong: { 0: "Launch advertising comes at introduction.", 1: "Prototypes are designed before launch.", 3: "Tooling is bought before production." },
      why: "Warranty and support obligations continue after sales end, so they are life-cycle costs that annual product reports often miss.",
      rev: ["solve", "fact"]
    },

    // b3b: calculating life-cycle cost and profit
    {
      id: "b3b-01", o: "b3b", type: "num", marks: 2, diff: 2,
      stem: "Ivel Ltd plans a product with a four-year life. Using the data below, what is its life-cycle cost per unit? Give your answer to two decimal places.",
      table: { caption: "Ivel Ltd: expected costs and sales", head: ["Item", "Amount"], rows: [["Research and development", "$400,000"], ["Launch marketing", "$150,000"], ["Variable production cost", "$12 a unit"], ["Fixed production cost", "$50,000 a year"], ["Decommissioning at end of life", "$30,000"], ["Sales, years 1 to 4", "10,000; 30,000; 40,000; 20,000 units"]] },
      answer: { value: 19.8, dp: 2, unit: "$" },
      steps: [
        "Total units = 10,000 + 30,000 + 40,000 + 20,000 = 100,000.",
        "Variable production = 100,000 × $12 = $1,200,000; fixed production = 4 × $50,000 = $200,000.",
        "Total cost = $400,000 + $150,000 + $1,200,000 + $200,000 + $30,000 = $1,980,000.",
        "Per unit = $1,980,000 ÷ 100,000 = $19.80."
      ],
      why: "Life-cycle cost per unit spreads every cost of the product's life, from research to decommissioning, over every unit sold in that life.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3b-02", o: "b3b", type: "mc", marks: 2, diff: 2,
      stem: "Halcombe Ltd expects to sell 80,000 units of a new product over its life. Using the data below, what is the life-cycle cost per unit?",
      table: { caption: "Halcombe Ltd: costs over the product's life", head: ["Cost", "Amount"], rows: [["Design", "$240,000"], ["Tooling", "$160,000"], ["Variable production", "$8 a unit"], ["Marketing", "$120,000"], ["Disposal at end of life", "$40,000"]] },
      options: ["$15.00", "$10.00", "$12.00", "$14.50"],
      answer: 0,
      wrong: { 1: "This includes only production costs: tooling and variable cost.", 2: "This leaves out the design cost incurred before production.", 3: "This leaves out the disposal cost at the end of life." },
      why: "Total = $240,000 + $160,000 + 80,000 × $8 + $120,000 + $40,000 = $1,200,000; ÷ 80,000 = $15.00.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3b-03", o: "b3b", type: "num", marks: 2, diff: 3,
      stem: "Using the data below for Wenlow Ltd's new product, what is its expected life-cycle profit? Give your answer to the nearest $.",
      table: { caption: "Wenlow Ltd: life-cycle forecast", head: ["Item", "Units", "Price or cost"], rows: [["Introduction", "5,000", "$40 a unit"], ["Growth", "15,000", "$35 a unit"], ["Maturity", "20,000", "$30 a unit"], ["Decline", "10,000", "$25 a unit"], ["Development cost", "", "$250,000"], ["Variable cost", "", "$14 a unit"], ["Marketing over the life", "", "$180,000"], ["Disposal cost", "", "$20,000"]] },
      answer: { value: 425000, dp: 0, unit: "$" },
      steps: [
        "Revenue = 5,000 × $40 + 15,000 × $35 + 20,000 × $30 + 10,000 × $25 = $200,000 + $525,000 + $600,000 + $250,000 = $1,575,000.",
        "Units = 50,000; variable cost = 50,000 × $14 = $700,000.",
        "Total costs = $250,000 + $700,000 + $180,000 + $20,000 = $1,150,000.",
        "Life-cycle profit = $1,575,000 − $1,150,000 = $425,000."
      ],
      why: "Revenue is built up stage by stage because the price falls over the life; every cost of the life, including development and disposal, is deducted.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3b-04", o: "b3b", type: "mc", marks: 2, diff: 2,
      stem: "Dalby Ltd's new product has a life-cycle cost of $24 a unit. Dalby wants a margin of 20% of the selling price over the product's life. What price should it charge?",
      options: ["$28.80", "$19.20", "$24.00", "$30.00"],
      answer: 3,
      wrong: { 0: "This adds a 20% mark-up on cost, not a 20% margin on price.", 1: "This takes 20% off the cost instead of adding a margin.", 2: "This only covers cost and earns no margin." },
      why: "With a 20% margin, cost is 80% of price, so price = $24 ÷ 0.80 = $30. The $6 profit is 20% of $30.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3b-05", o: "b3b", type: "num", marks: 2, diff: 3,
      stem: "Kilner Ltd's new product will sell 20,000 units over a two-year life. Its costs are $200,000 now, $120,000 at the end of year 1 and $90,000 at the end of year 2. Using discount factors of 0.909 for year 1 and 0.826 for year 2, what is the life-cycle cost per unit in present value terms? Give your answer to two decimal places.",
      answer: { value: 19.17, dp: 2, unit: "$" },
      steps: [
        "Present value of costs = $200,000 + $120,000 × 0.909 + $90,000 × 0.826.",
        "= $200,000 + $109,080 + $74,340 = $383,420.",
        "Per unit = $383,420 ÷ 20,000 = $19.171, so $19.17."
      ],
      why: "Over a longer life, each year's costs are discounted with the factors given; the present values are added and spread over the units of the life.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3b-06", o: "b3b", type: "mc", marks: 2, diff: 3,
      stem: "Over its life, Oakham Ltd's new product will sell for $25 a unit with a variable cost of $10. Its other life-cycle costs are development $500,000, marketing $250,000 and decommissioning $150,000. How many units must it sell over its life to cover all its life-cycle costs?",
      options: ["36,000", "50,000", "60,000", "26,667"],
      answer: 2,
      wrong: { 0: "This divides the costs by the price, not by the contribution of $15.", 1: "This leaves out the $150,000 of decommissioning.", 3: "This leaves out the $500,000 of development." },
      why: "Contribution = $25 − $10 = $15 a unit. Other costs = $500,000 + $250,000 + $150,000 = $900,000; $900,000 ÷ $15 = 60,000 units over the life.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3b-07", o: "b3b", type: "num", marks: 2, diff: 2,
      stem: "Thorne Training will run a new course 30 times over three years, with 12 delegates each time. Designing it costs $60,000, each run costs $4,000 to deliver, marketing over the three years costs $15,000, and closing it down costs $5,000. What is the life-cycle cost per delegate? Give your answer to two decimal places.",
      answer: { value: 555.56, dp: 2, unit: "$" },
      steps: [
        "Delegates = 30 × 12 = 360.",
        "Total cost = $60,000 + 30 × $4,000 + $15,000 + $5,000 = $200,000.",
        "Per delegate = $200,000 ÷ 360 = $555.555..., so $555.56."
      ],
      why: "Life-cycle costing works for services too: all the course's costs from design to closure are spread over every delegate across its life.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3b-08", o: "b3b", type: "mc", marks: 2, diff: 2,
      stem: "Boxmoor Ltd spent $300,000 developing a tablet in year 0. The tablet then earned contribution of $150,000, $250,000 and $100,000 in years 1 to 3, with no other costs except $50,000 for disposal in year 3. What was its life-cycle profit?",
      options: ["$450,000", "$200,000", "$500,000", "$150,000"],
      answer: 3,
      wrong: { 0: "This leaves out the $300,000 of development.", 1: "This leaves out the $50,000 of disposal.", 2: "This is the contribution only, before development and disposal." },
      why: "Life-cycle profit = $150,000 + $250,000 + $100,000 − $300,000 − $50,000 = $150,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3b-09", o: "b3b", type: "match", marks: 2, diff: 1,
      stem: "Iona is building a life-cycle cost for a new product at Pentre Ltd. Should she include each of the following?",
      rows: ["Research spent before launch", "Fixed production cost for every year of the life", "The cost of removing equipment after the last sale", "Head office costs that will not change whether or not the product goes ahead"],
      cols: ["Yes", "No"],
      answer: [0, 0, 0, 1],
      why: "A life-cycle cost includes every cost the product causes, before, during and after production. Costs the product does not cause, such as unchanged head office costs, are not part of it.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3b-10", o: "b3b", type: "num", marks: 2, diff: 2,
      stem: "Grayle Ltd's new product has total life-cycle costs of $1,440,000 and will sell 90,000 units over its life. Grayle wants a mark-up of 25% on life-cycle cost. What price should it charge? Give your answer to the nearest $.",
      answer: { value: 20, dp: 0, unit: "$" },
      steps: [
        "Life-cycle cost per unit = $1,440,000 ÷ 90,000 = $16.",
        "Price = $16 × 1.25 = $20."
      ],
      why: "A mark-up is a share of cost, so the price is the life-cycle cost per unit plus 25% of it, covering every cost of the life.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3b-11", o: "b3b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about calculating a life-cycle cost per unit. (1) Annual fixed costs are multiplied by the number of years in the life. (2) Total costs are divided by the units sold in the first year. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: the divisor is the units sold over the whole life.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: each year's fixed cost is part of the total." },
      why: "Fixed costs recur every year of the life, so they are counted for each year. The total is spread over all the units sold in the life, not one year's.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3b-12", o: "b3b", type: "mc", marks: 2, diff: 3,
      stem: "Hewlin Ltd's product has a life-cycle cost of $30 a unit based on sales of 50,000 units. Of its costs, $500,000 are fixed over the life and the rest vary with units sold. If lifetime sales are only 40,000 units, what will the life-cycle cost per unit be?",
      options: ["$37.50", "$32.50", "$30.00", "$42.50"],
      answer: 1,
      wrong: { 0: "This spreads the whole $1,500,000 over 40,000 units, treating all cost as fixed.", 2: "This ignores that the fixed costs are spread over fewer units.", 3: "This adds the fixed cost per unit at 40,000 units ($12.50) to the old $30, which already included fixed cost." },
      why: "Total cost = 50,000 × $30 = $1,500,000, of which $1,000,000 is variable: $20 a unit. At 40,000 units: $500,000 ÷ 40,000 + $20 = $12.50 + $20 = $32.50.",
      rev: ['solve', 'fact']
    },
    {
      id: "b3b-13", o: "b3b", type: "mc", marks: 2, diff: 1,
      stem: "Life-cycle cost per unit is found by dividing ________. Which words correctly complete this sentence?",
      options: [
        "one year's costs by that year's sales",
        "production costs by units produced",
        "whole-life costs by whole-life units",
        "development costs by units sold at launch"
      ],
      answer: 2,
      wrong: { 0: "One year's figures are an annual cost, not a life-cycle cost.", 1: "Production costs leave out development, marketing and withdrawal.", 3: "Development is only one part of the cost, and launch is only one stage." },
      why: "A life-cycle cost spreads every cost from development to withdrawal over every unit expected to be sold across the life.",
      rev: ["solve", "fact"]
    },

    // b3c: what life-cycle costing brings
    {
      id: "b3c-01", o: "b3c", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are benefits of life-cycle costing?",
      options: [
        "It shows all the costs of a product, including development and withdrawal",
        "It removes the need for annual budgets",
        "It helps managers reduce costs while the product is still being designed",
        "It guarantees that every product launched will be profitable",
        "It means development costs never need to be recovered"
      ],
      answer: [0, 2],
      wrong: { 1: "Life-cycle costing sits beside annual budgets; it does not replace them.", 3: "It improves decisions but cannot guarantee profit.", 4: "It makes sure development costs are recovered over the life, not ignored." },
      why: "Life-cycle costing gathers every cost of the product's life, and because most cost is committed at design, seeing it then lets managers design cost out.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3c-02", o: "b3c", type: "mc", marks: 2, diff: 2,
      stem: "Quenby Ltd makes mobile phone accessories that are replaced by new models every 12 months. Why is life-cycle costing especially useful to Quenby?",
      options: [
        "There is little time to recover development cost",
        "Short lives mean development costs are always small",
        "Annual reports already show each product's whole life",
        "Products with short lives have no withdrawal costs"
      ],
      answer: 0,
      wrong: { 1: "Development can be costly whatever the life; a short life gives less time to recover it.", 2: "Annual reports cover a financial year, which need not match a product's life.", 3: "Unsold stock and equipment still have to be dealt with at the end." },
      why: "With a 12-month life, prices and volumes must recover all development and launch costs quickly, so the whole life has to be costed before launch.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3c-03", o: "b3c", type: "mc", marks: 2, diff: 1,
      stem: "Life-cycle costing brings the greatest savings when it is used ________. Which words correctly complete this sentence?",
      options: ["after the product has been withdrawn from sale", "in the maturity stage, when sales are highest", "once sales start to decline", "during design, before costs are committed"],
      answer: 3,
      wrong: { 0: "By then every cost has been incurred and nothing can be changed.", 1: "By maturity, the design that fixes most costs was decided long ago.", 2: "In decline most costs are already incurred." },
      why: "Most life-cycle cost is committed by design decisions, so the chance to reduce it is greatest before those decisions are final.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3c-04", o: "b3c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about life-cycle costing true or false?",
      rows: [
        "It can show that a product is unprofitable over its life even when some years show high profits.",
        "It can only be used by manufacturing businesses.",
        "It helps set prices that recover development and withdrawal costs.",
        "It looks at one financial year at a time."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "A whole-life view can reveal losses hidden by good years, and supports prices that cover every cost. Services and assets have life cycles too. Its point is to look across the life, not one year.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3c-05", o: "b3c", type: "mc", marks: 2, diff: 2,
      stem: "Under its annual reporting, Fremont Ltd writes off development costs when they are incurred. Which problem does life-cycle costing help it avoid?",
      options: [
        "Fixed costs are treated as variable",
        "Development costs are counted twice in the accounts",
        "Inventory is valued at too high a figure",
        "Launches look poor and older products look strong"
      ],
      answer: 3,
      wrong: { 0: "Writing off development does not change how fixed costs behave.", 1: "Writing them off once is not double counting; the issue is timing.", 2: "Inventory valuation is a separate matter." },
      why: "Charging development to the early years makes launches look poor and later years look strong. Matching all costs to the product over its life shows its true profitability.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3c-06", o: "b3c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Life-cycle costing can lead a business to drop a planned product before launch. (2) Life-cycle costing encourages managers to consider end-of-life and environmental costs. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: withdrawal and clean-up are part of the life-cycle cost.", 1: "Statement 1 is also correct: comparing lifetime cost and revenue can show a product will not pay.", 3: "Both are genuine benefits of life-cycle costing." },
      why: "Comparing lifetime revenue with lifetime cost before launch can stop a product that will never pay, and including disposal and clean-up brings environmental costs into the decision.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3c-07", o: "b3c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a benefit of life-cycle costing?",
      options: [
        "It helps set prices that cover all of a product's costs",
        "It allows costs to be tracked against a whole-life budget",
        "It makes forecasts of sales over the life certain",
        "It shows costs while the design can still change"
      ],
      answer: 2,
      wrong: { 0: "Pricing to cover all life costs is a key benefit.", 1: "Tracking actual against a life-cycle budget is a benefit.", 3: "Early visibility of cost is the main benefit." },
      why: "Life-cycle costing depends on forecasts of sales and costs over many years, which remain uncertain; it does not make them certain.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3c-08", o: "b3c", type: "mc", marks: 2, diff: 3,
      stem: "Ottery Ltd priced its new drone at production cost plus 30%. Sales met forecast, but over the drone's life the business failed to recover its large design and testing costs. What would life-cycle costing most likely have changed?",
      options: [
        "It would have been priced to cover design and testing",
        "Its production cost would have been much lower",
        "Its sales volumes would have been higher than forecast",
        "Design and testing would have been treated as variable"
      ],
      answer: 0,
      wrong: { 1: "Life-cycle costing measures cost; by itself it does not cut production cost.", 2: "Sales met forecast; the problem was the price, not volume.", 3: "Design and testing are fixed costs of the life, whatever the costing method." },
      why: "Pricing from production cost ignored pre-production costs. A life-cycle cost per unit includes design and testing, so a price built on it would recover them.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3c-09", o: "b3c", type: "mr", marks: 2, diff: 2,
      stem: "Lucia is setting up life-cycle costing at Barwick Ltd. Which TWO of the following show how it supports cost control over a product's life?",
      options: [
        "Actual costs at each stage are compared with the life-cycle budget",
        "Costs are reported only when the product is withdrawn",
        "Overspends in early stages show early, while action can still be taken",
        "Only production costs are monitored",
        "Each year's results are judged without reference to the product's life"
      ],
      answer: [0, 2],
      wrong: { 1: "Waiting until withdrawal removes any chance to act.", 3: "Control covers all life-cycle costs, not just production.", 4: "The point is to judge results against the whole-life plan." },
      why: "A life-cycle budget for each stage lets actual costs be checked stage by stage, so problems are found while there is still time to act.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3c-10", o: "b3c", type: "mc", marks: 2, diff: 2,
      stem: "Selwyn Council is choosing between two heating systems for a new school. System A costs less to buy; System B costs more to buy but much less to run and maintain over 20 years. Which approach should guide its choice?",
      options: [
        "Choose the lower purchase price",
        "Compare the total costs over the 20-year life",
        "Choose the system with lower first-year running costs",
        "Compare the systems' maintenance costs only"
      ],
      answer: 1,
      wrong: { 0: "Purchase price is only part of the cost; running costs over 20 years may outweigh it.", 2: "One year's running cost ignores the rest of the life and the purchase price.", 3: "Maintenance is only one part of the whole-life cost." },
      why: "Life-cycle costing compares the whole-life cost of each option, purchase, running, maintenance and disposal, so the cheapest system over its life is chosen.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3c-11", o: "b3c", type: "match", marks: 2, diff: 1,
      stem: "For each feature, say whether it describes annual reporting or life-cycle costing.",
      rows: ["Looks at one financial year", "Shows a product's costs from design to disposal", "Plans withdrawal costs from the start", "Treats research as an expense of the year it is spent"],
      cols: ["Annual reporting", "Life-cycle costing"],
      answer: [0, 1, 1, 0],
      why: "Annual reporting covers a financial year and charges research to that year. Life-cycle costing follows the product across its life, including the planned cost of withdrawal.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3c-12", o: "b3c", type: "mc", marks: 2, diff: 3,
      stem: "Nadia, a director of Stowe Ltd, argues: 'Our new product shows a loss in its first year, so life-cycle costing proves we should drop it.' What is the best reply?",
      options: [
        "She is right: a first-year loss shows the product will never pay",
        "The loss must be weighed against the whole life",
        "Life-cycle costing ignores losses in early years",
        "A first-year loss proves the price is too low"
      ],
      answer: 1,
      wrong: { 0: "Early losses are normal while launch costs are high and sales low.", 2: "Life-cycle costing includes early losses, within the whole-life total.", 3: "Early losses often come from launch costs and low volumes, not price." },
      why: "Introduction usually brings losses. Life-cycle costing compares all costs and revenues over the life, so the decision rests on the lifetime result, not the first year.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3c-13", o: "b3c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is a limitation of life-cycle costing?",
      options: [
        "It ignores costs incurred before launch",
        "It relies on forecasts that may be wrong",
        "It can only be applied after a product is withdrawn",
        "It leaves out marketing costs"
      ],
      answer: 1,
      wrong: { 0: "Pre-launch costs are a central part of life-cycle cost.", 2: "It is most useful before launch.", 3: "Marketing over the life is included." },
      why: "Life-cycle costs and revenues must be estimated years ahead, so the result is only as good as those forecasts, especially for long or uncertain lives.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3b-14", o: "b3b", type: "num", marks: 2, diff: 2,
      stem: "Tormead Devices Co plans a smart thermostat with a three-year market life. Development will cost $1.2 million before launch, and marketing $300,000 in each of the three years. Sales are expected to be 20,000 units in year 1, 50,000 in year 2 and 30,000 in year 3, at a variable production cost of $40 a unit throughout. At the end of year 3, closing the product down will cost $200,000. Ignoring the time value of money, what is the life-cycle cost per unit? Give your answer to two decimal places.",
      answer: { value: 63, dp: 2, unit: "$" },
      steps: [
        "Units over the life = 20,000 + 50,000 + 30,000 = 100,000.",
        "Costs: development $1,200,000 + marketing 3 × $300,000 = $900,000 + production 100,000 × $40 = $4,000,000 + closure $200,000 = $6,300,000.",
        "Life-cycle cost per unit = $6,300,000 ÷ 100,000 = $63.00."
      ],
      why: "Life-cycle costing gathers every cost from development to closure and spreads it over all the units sold in the life, not just the production cost of one year.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3c-14", o: "b3c", type: "mc", marks: 2, diff: 2,
      stem: "Quenby Telecom Co sells broadband to small businesses on two-year contracts. Winning each customer costs sales visits and a free installation; serving them costs helpline calls and engineer visits; at the end, many leave, and the account must be closed and the equipment collected. Annual reports show only each year's costs by department. The finance director, Ines, proposes to cost each customer over the whole relationship instead. Which statement best describes her proposal?",
      options: [
        "It is target costing, as it sets the most each customer may cost",
        "It is life-cycle costing applied to customers over the relationship",
        "It cannot be life-cycle costing, which applies only to products",
        "It is throughput accounting, as it measures the return per customer"
      ],
      answer: 1,
      wrong: { 0: "Target costing starts from a market price to set a cost limit; Ines is gathering actual whole-life costs.", 2: "Life-cycle costing can be applied to services, projects and customers, not only to products.", 3: "Throughput accounting measures return per bottleneck hour, not whole-life customer cost." },
      why: "Setting the costs of winning, serving and losing a customer against the revenue over the whole relationship is life-cycle costing applied to customers. It shows which customers are really profitable.",
      rev: ["solve", "fact"]
    },
    {
      id: "b3c-15", o: "b3c", type: "match", marks: 2, diff: 1,
      stem: "Ravelston Savings Co is applying life-cycle costing to its customers, so that it can see which kinds of account holder are profitable over the whole relationship. Its analyst, Callum, is sorting the bank's costs into the stages of a customer's life with the bank. For each cost, identify the stage of the customer's life cycle in which it arises.",
      rows: [
        "Advertising and an account-opening bonus",
        "Monthly statements and helpline calls",
        "Closing the account and transferring the balance",
        "Credit and identity checks before the account opens"
      ],
      cols: ["Winning the customer", "Serving the customer", "Losing the customer"],
      answer: [0, 1, 2, 0],
      why: "Customers, like products, have a life cycle: costs to win them (marketing, checks, bonuses), costs to serve them while they stay, and costs when they leave. Costing all three shows each customer's lifetime profit.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: [
    {
      id: "mtq-b3-01", area: "b", o: ["b3a", "b3b", "b3c"],
      scenario: "Valdane Ltd is deciding whether to launch the Thermia, a smart thermostat with an expected life of four years. Its management accountant, Cormac, has prepared the forecast below. Development costs are spent before launch and decommissioning follows the last sale in year 4. Valdane's annual accounts normally write off development costs as they are incurred.",
      table: { caption: "Valdane Ltd: Thermia life-cycle forecast", head: ["Item", "Amount"], rows: [["Development (before launch)", "$600,000"], ["Launch marketing (year 1)", "$200,000"], ["Marketing, years 2 to 4", "$50,000 a year"], ["Variable production cost", "$20 a unit"], ["Fixed production cost, years 1 to 4", "$100,000 a year"], ["Decommissioning (end of year 4)", "$70,000"], ["Sales, years 1 to 4", "10,000; 25,000; 30,000; 15,000 units"], ["Selling price", "$60 in years 1 and 2; $50 in years 3 and 4"]] },
      items: [
        {
          id: "mtq-b3-01-1", type: "num", marks: 2, diff: 2,
          stem: "What is the Thermia's life-cycle cost per unit? Give your answer to two decimal places.",
          answer: { value: 37.75, dp: 2, unit: "$" },
          steps: [
            "Units = 10,000 + 25,000 + 30,000 + 15,000 = 80,000.",
            "Costs = $600,000 + $200,000 + 3 × $50,000 + 80,000 × $20 + 4 × $100,000 + $70,000.",
            "= $600,000 + $200,000 + $150,000 + $1,600,000 + $400,000 + $70,000 = $3,020,000.",
            "Per unit = $3,020,000 ÷ 80,000 = $37.75."
          ],
          why: "Every cost from development to decommissioning is added, with annual costs counted for each year they arise, and spread over all 80,000 units of the life.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b3-01-2", type: "mc", marks: 2, diff: 2,
          stem: "What is the Thermia's expected life-cycle profit?",
          options: ["$1,930,000", "$1,400,000", "$1,330,000", "$1,780,000"],
          answer: 2,
          wrong: { 0: "This leaves out the $600,000 of development.", 1: "This leaves out the $70,000 of decommissioning.", 3: "This prices every unit at $60, ignoring the fall to $50." },
          why: "Revenue = 35,000 × $60 + 45,000 × $50 = $2,100,000 + $2,250,000 = $4,350,000. Costs total $3,020,000, so life-cycle profit = $1,330,000.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b3-01-3", type: "match", marks: 2, diff: 1,
          stem: "Match each of the Thermia's costs with the stage of its life cycle.",
          rows: ["The $600,000 spent before launch", "The $200,000 campaign in year 1", "Marketing in year 3 as rivals cut prices", "The $70,000 after the last sale"],
          cols: ["Development", "Introduction", "Maturity", "Decline"],
          answer: [0, 1, 2, 3],
          why: "Pre-launch spending is development; the launch campaign is introduction; defending share against price cuts at peak sales is maturity; decommissioning follows decline.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b3-01-4", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO of the following are benefits to Valdane of using life-cycle costing for the Thermia?",
          options: [
            "It shows whether lifetime revenue covers all costs before the $600,000 is committed",
            "It makes the sales forecast of 80,000 units certain",
            "It means the decommissioning cost need not be paid",
            "It lets prices be judged against the full cost per unit over the life, not production cost alone",
            "It removes the need for Valdane's annual accounts"
          ],
          answer: [0, 3],
          wrong: { 1: "The forecast stays an estimate; life-cycle costing relies on it.", 2: "The cost still arises; life-cycle costing only plans for it.", 4: "Annual accounts are still required; life-cycle costing is a management tool beside them." },
          why: "Life-cycle costing supports the launch decision before costs are committed, and shows the full cost per unit that prices must recover.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b3-01-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about the Thermia true or false?",
          rows: [
            "Its life-cycle cost per unit is higher than its variable production cost per unit.",
            "With the same fixed costs, higher lifetime sales would lower its life-cycle cost per unit.",
            "The $600,000 can be left out because it is spent before launch.",
            "The decommissioning cost need only be planned for once year 4 begins."
          ],
          cols: ["True", "False"],
          answer: [0, 0, 1, 1],
          why: "$37.75 exceeds $20 because fixed, development and other costs are added. More units spread fixed costs thinner. Development and decommissioning are part of the life-cycle cost and are planned from the start.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ]
};
