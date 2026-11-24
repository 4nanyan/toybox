// ACCA PM part B5: Environmental and sustainability accounting. Original content (see acca/tools/FORMAT.md).
(window.ACCA_PM_DATA = window.ACCA_PM_DATA || {}).b5 = {
  lessons: {
    b5a: {
      cap: "Managing green costs",
      tldr: "Environmental costs are hard to manage because they are poorly defined, hidden in overheads, uncertain and partly borne by others.",
      icon: "leaf",
      points: [
        { h: "Hard to define", t: "There is **no single agreed definition** of an environmental cost. Some are obvious (waste disposal fees); others are buried in energy, water, labour or depreciation." },
        { h: "Hidden in overheads", t: "Most systems put environmental costs into **general overheads**, so the managers and products that cause them never see them and have no reason to reduce them." },
        { h: "Hard to trace", t: "Even when found, they are hard to **allocate** to the processes and products that cause them, so products that pollute most may look cheap." },
        { h: "Uncertain future costs", t: "**Contingent** costs, such as fines, clean-up and compensation, may arise years later and are hard to estimate, so they are often left out of decisions." },
        { h: "Externalities", t: "Some costs fall on **society**, not the business: pollution, health effects, climate change. They are hard to value and do not appear in the accounts unless taxed or regulated." },
        { h: "EPA's categories", t: "The US Environmental Protection Agency groups them as **conventional** (materials, energy), **potentially hidden** (permits, monitoring, decommissioning), **contingent** (future fines, clean-up) and **image and relationship** costs." },
        { h: "Hansen and Mendoza", t: "Like quality costs: **prevention** (designing out pollution), **detection** (monitoring and testing), **internal failure** (treating waste on site) and **external failure** (clean-up and damage after release)." }
      ],
      visual: {
        kind: "compare", title: "Hansen and Mendoza's environmental costs",
        cols: ["What it covers", "Example"],
        rows: [
          { h: "Prevention", cells: ["Stopping waste and pollution arising", "Choosing cleaner processes"] },
          { h: "Detection", cells: ["Checking activities meet standards", "Testing emissions and audits"] },
          { h: "Internal failure", cells: ["Dealing with waste before release", "Running a treatment plant"] },
          { h: "External failure", cells: ["Harm after release", "Cleaning up a polluted river"] }
        ]
      },
      terms: [
        { t: "Environmental cost", d: "A cost an organisation bears, or causes others to bear, because of the effect of its activities on the environment." },
        { t: "Externality", d: "A cost or benefit of an activity that falls on people outside the business and is not paid for by it." },
        { t: "Contingent cost", d: "A cost that may arise in the future, depending on events, such as a fine or a clean-up order." },
        { t: "Image and relationship cost", d: "An intangible cost of the way customers, staff, investors and communities see a business's environmental record." },
        { t: "External failure cost", d: "An environmental cost that arises after pollution or waste has been released into the environment." }
      ],
      example: {
        scenario: "Corran Dyeworks puts its water bills, effluent treatment, monitoring staff and a fine for a past spill all into one factory overhead pool, absorbed per labour hour. One dye range causes most of the effluent.",
        steps: [
          "Water and effluent treatment are real, conventional costs, but hidden in overheads.",
          "Monitoring staff are a detection cost, also hidden.",
          "The fine is an external failure cost and a sign of contingent costs to come.",
          "Absorbing all of it per labour hour charges the polluting dye range too little.",
          "Its managers see no environmental cost, so have no reason to cut effluent."
        ],
        answer: "Corran's environmental costs are hidden and misallocated, so the range causing them looks cheaper than it is and nothing drives improvement."
      },
      traps: [
        { wrong: "Environmental costs are only fines and clean-up.", right: "They include everyday costs of energy, water, waste, permits and monitoring too." },
        { wrong: "If a cost is in the accounts, it is being managed.", right: "Buried in overheads, it is seen by nobody who causes it." },
        { wrong: "Externalities appear in the business's accounts.", right: "They fall on society unless taxes or rules make the business pay." },
        { wrong: "Prevention costs are a waste of money.", right: "Spending on prevention often avoids larger failure costs later." }
      ],
      check: {
        q: "Testing a factory's emissions to check they meet the legal limit is which kind of environmental cost?",
        options: ["Prevention", "Detection", "External failure"],
        answer: 1,
        why: "Monitoring and testing whether activities meet standards are detection costs in Hansen and Mendoza's classification."
      }
    },
    b5b: {
      cap: "Green cost techniques",
      tldr: "Input-output analysis, flow cost accounting, ABC and life-cycle costing make environmental costs visible.",
      icon: "search",
      points: [
        { h: "Input-output analysis", t: "What goes in must come out. Record **inputs** (materials, energy, water) and **outputs** (products, by-products, waste, emissions) in physical units, then in money. The difference shows **losses**." },
        { h: "Flow cost accounting", t: "Follows **material flows** through the business and values them in three parts: **material** costs, **system** costs (labour, depreciation used to handle the flow) and **delivery and disposal** costs." },
        { h: "Good output and losses", t: "Flow cost accounting splits each flow into **good product** and **material loss** (waste). Valuing the loss with its share of all three costs shows what waste really costs." },
        { h: "ABC for the environment", t: "Takes environmental costs out of general overheads into their own **cost pools** and charges them to products by drivers such as **volume or toxicity of waste**." },
        { h: "Related or driven", t: "**Environment-related** costs belong to centres such as a treatment plant and can be traced. **Environment-driven** costs are hidden in other overheads (extra depreciation, staff time) and must be found first." },
        { h: "Life-cycle costing", t: "Includes environmental costs over the **whole life**, from raw materials to disposal and decommissioning ('cradle to grave'), so design can reduce them." },
        { h: "Choosing a technique", t: "Input-output and flow cost accounting suit material-heavy processes; ABC suits a firm with several products causing different environmental costs; life-cycle costing suits new products and assets." }
      ],
      visual: {
        kind: "flow", title: "Flow cost accounting",
        steps: [
          { h: "Inputs", t: "Materials, energy, water in kg, kWh, litres" },
          { h: "Three cost parts", t: "Material, system, delivery and disposal" },
          { h: "Split the flow", t: "Good product and material loss" },
          { h: "Value the loss", t: "Its share of all three cost parts" },
          { h: "Act", t: "Cut waste where the loss costs most" }
        ]
      },
      terms: [
        { t: "Environmental management accounting", d: "Gathering and using physical and money information about environmental costs and effects to support management decisions." },
        { t: "Input-output analysis", d: "Recording inputs and outputs of a process, in physical units and money, to show what is lost as waste." },
        { t: "Flow cost accounting", d: "Valuing material flows through an organisation, split into material, system, and delivery and disposal costs, to show the cost of losses." },
        { t: "Environment-related cost", d: "An environmental cost that can be traced to a joint centre such as a treatment plant or incinerator." },
        { t: "Environment-driven cost", d: "A cost caused by environmental factors but hidden in general overheads, such as extra staff time or depreciation." }
      ],
      example: {
        scenario: "Pentland Plastics puts 5,000 kg of material into a process at $3 a kg. 4,200 kg leaves in good products and 300 kg is sold as a by-product. System costs of $20,000 are shared by mass of input, and waste disposal costs $800.",
        steps: [
          "Input-output: waste = 5,000 − 4,200 − 300 = 500 kg.",
          "Material cost of the loss = 500 × $3 = $1,500.",
          "System cost of the loss = $20,000 × 500 ÷ 5,000 = $2,000.",
          "Disposal cost = $800.",
          "Cost of material loss = $1,500 + $2,000 + $800 = $4,300."
        ],
        answer: "The 500 kg of waste costs Pentland $4,300, nearly three times its material cost alone, which makes reducing it a clear target."
      },
      traps: [
        { wrong: "Waste costs only the material thrown away.", right: "It also carries its share of system costs and the cost of disposal." },
        { wrong: "Input-output analysis works only in money.", right: "It starts in physical units, then values them." },
        { wrong: "ABC needs no change to find environmental costs.", right: "Environment-driven costs must first be taken out of general overheads." },
        { wrong: "Life-cycle costing stops at the end of production.", right: "It runs to disposal and decommissioning." }
      ],
      check: {
        q: "A process takes in 1,000 kg of material; 850 kg leaves in the product and there are no by-products. Using input-output analysis, how much is lost?",
        options: ["150 kg", "850 kg", "1,850 kg"],
        answer: 0,
        why: "What goes in must come out: 1,000 − 850 = 150 kg leaves as waste or emissions."
      }
    },
    b5c: {
      cap: "Accounting for impact",
      tldr: "Environmental and social effects are hard to measure, value and report: data is lacking, effects are long-term and many have no price.",
      icon: "scale",
      points: [
        { h: "No common measure", t: "Effects are measured in **tonnes of carbon, litres, hectares or lives affected**, not dollars. Turning them into money needs estimates that others may dispute." },
        { h: "Valuing externalities", t: "Costs borne by society (pollution, health, loss of habitat) have **no market price**, so any money value is a judgement." },
        { h: "Systems not built for it", t: "Ledgers record costs by **type** (wages, power), not by environmental cause. Gathering the data means new systems, meters and records, which cost money." },
        { h: "Long time frames", t: "Effects may last **decades** (clean-up, climate), beyond normal budgets and investment horizons, and future costs such as carbon prices are **uncertain**." },
        { h: "Benefits are intangible", t: "Gains from better practice, such as **reputation**, staff loyalty and lower future risk, are real but hard to measure, so investments can look unjustified." },
        { h: "Triple bottom line", t: "Sustainability judges performance on **people, planet and profit** together. Balancing them involves trade-offs that no single figure captures." },
        { h: "Reporting and trust", t: "Frameworks and measures **differ** between organisations, figures are hard to compare and check, and selective reporting ('**greenwashing**') can mislead." }
      ],
      visual: {
        kind: "compare", title: "The triple bottom line",
        cols: ["Covers", "Measured by"],
        rows: [
          { h: "People", cells: ["Staff, communities, customers", "Safety, pay, local jobs"] },
          { h: "Planet", cells: ["Environmental effects", "Emissions, water, waste"] },
          { h: "Profit", cells: ["Economic value created", "Profit, return on capital"] }
        ]
      },
      terms: [
        { t: "Sustainability", d: "Meeting the needs of the present without harming the ability of future generations to meet their own needs." },
        { t: "Triple bottom line", d: "Judging performance on social, environmental and economic results together: people, planet and profit." },
        { t: "Greenwashing", d: "Giving a misleading picture of how environmentally responsible an organisation is." }
      ],
      example: {
        scenario: "Holmwood Foods wants to report the cost of its carbon emissions and water use, and the benefit of a new recycling scheme, to its board.",
        steps: [
          "Emissions are measured in tonnes of carbon; a money value needs an assumed carbon price.",
          "Water is metered at only two of five sites, so data must be estimated or new meters fitted.",
          "The scheme's benefits include reputation and lower future risk, which are hard to value.",
          "Some effects, such as local air quality, fall on the community and have no price.",
          "The board report needs physical measures alongside money ones, with the assumptions stated."
        ],
        answer: "Holmwood can measure much of its impact physically, but valuing it in money rests on estimates, so it should report both and explain its assumptions."
      },
      traps: [
        { wrong: "Every environmental effect can be valued exactly in money.", right: "Many have no market price and need judgement or physical measures." },
        { wrong: "Existing ledgers hold all the data needed.", right: "They record costs by type, not by environmental cause." },
        { wrong: "Sustainability means profit only.", right: "It weighs social and environmental results alongside profit." },
        { wrong: "Intangible benefits do not count.", right: "They are real but hard to measure, which is the problem to manage." }
      ],
      check: {
        q: "Which is the main reason pollution borne by a local community is hard to account for?",
        options: ["It has no market price", "It is always very small", "It is already in the ledger"],
        answer: 0,
        why: "Costs that fall on others are externalities with no market price, so any money value rests on estimates."
      }
    },
    b5d: {
      cap: "The accountant's role",
      tldr: "The accountant measures environmental costs, builds them into decisions, budgets and targets, and reports them reliably.",
      icon: "handshake",
      points: [
        { h: "Find and measure", t: "Identify environmental costs hidden in overheads, separate them into their own pools, and set up systems to record **physical data** such as energy, water, waste and emissions." },
        { h: "Charge to causes", t: "Use **ABC, flow cost accounting** and input-output analysis so products and managers bear the environmental costs they cause and have a reason to cut them." },
        { h: "Better decisions", t: "Include environmental costs in **pricing, product design, make-or-buy and investment appraisal**: future clean-up, decommissioning, carbon costs and the risk of fines." },
        { h: "Budgets and targets", t: "Set budgets and **KPIs** for energy, water, waste and emissions, often **non-financial**, and add a sustainability perspective to measures such as the balanced scorecard." },
        { h: "Whole-life view", t: "Use **life-cycle costing** to bring end-of-life and environmental costs into design, when they can still be reduced." },
        { h: "Report and assure", t: "Provide reliable data for internal reports and **external sustainability reporting**, so figures can be checked and compared over time." },
        { h: "Ethics and long term", t: "Challenge **short-termism** and misleading claims, and help managers balance profit with people and planet." }
      ],
      visual: {
        kind: "cycle", title: "How the management accountant helps",
        steps: [
          { h: "Measure", t: "Find hidden costs; record physical data" },
          { h: "Attribute", t: "Charge costs to the products causing them" },
          { h: "Decide", t: "Include them in pricing and investment" },
          { h: "Target", t: "Budgets and KPIs for energy, waste, emissions" },
          { h: "Report", t: "Reliable figures inside and outside" }
        ]
      },
      terms: [
        { t: "Sustainability KPI", d: "A measure of performance on an environmental or social aim, such as energy used per unit made." },
        { t: "Non-financial performance indicator", d: "A measure of performance not stated in money, such as tonnes of waste or litres of water." }
      ],
      example: {
        scenario: "Stanwell Ltd wants to cut its environmental impact. Its management accountant, Rhian, finds energy and waste costs of $900,000 in factory overheads, absorbed per labour hour, and no records of energy use by line.",
        steps: [
          "Separate energy and waste costs from general overheads into their own pools.",
          "Fit meters to record energy by line and weigh waste by product.",
          "Charge energy by kWh and waste by tonnes, so heavy users bear their cost.",
          "Set targets: kWh per unit and tonnes of waste per batch, reported monthly.",
          "Include energy and disposal costs in the appraisal of a new, cleaner line."
        ],
        answer: "Rhian turns hidden overheads into measured, targeted costs that managers can see and act on, and brings them into Stanwell's investment decisions."
      },
      traps: [
        { wrong: "Sustainability is for the operations team, not accountants.", right: "Accountants design the measures, attribute the costs and build them into decisions." },
        { wrong: "Only money measures count.", right: "Physical, non-financial KPIs are central to environmental targets." },
        { wrong: "Environmental costs belong only in external reports.", right: "They are needed for internal decisions, budgets and control too." },
        { wrong: "The accountant should present the best possible picture.", right: "Figures must be reliable; misleading claims damage trust." }
      ],
      check: {
        q: "Which action is part of the management accountant's role in sustainable practice?",
        options: ["Keeping energy costs within general overheads", "Setting targets for energy used per unit made", "Leaving disposal costs out of investment appraisal"],
        answer: 1,
        why: "Measurable targets such as energy per unit give managers a clear aim and a way to track progress."
      }
    }
  },
  questions: [
    // b5a: managing environmental costs
    {
      id: "b5a-01", o: "b5a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are problems organisations face in managing environmental costs?",
      options: [
        "Environmental costs are often hidden in general overheads",
        "Environmental costs are always small",
        "Future costs such as clean-up and fines are hard to estimate",
        "Environmental costs are never caused by particular products",
        "Environmental costs are always reported separately in the accounts"
      ],
      answer: [0, 2],
      wrong: { 1: "Energy, waste and clean-up can be large costs.", 3: "Many are caused by particular products or processes, which is why tracing them matters.", 4: "Most systems do not show them separately, which is the problem." },
      why: "Buried in overheads, environmental costs are not seen by those who cause them; contingent costs arise in an uncertain future, so they are hard to plan for.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5a-02", o: "b5a", type: "match", marks: 2, diff: 2,
      stem: "Using Hansen and Mendoza's classification, match each of Tewkes Ltd's costs with its type.",
      rows: ["Training staff to handle chemicals so that spills do not occur", "Testing waste water before it leaves the site", "Running an on-site treatment plant for effluent", "Paying to clean up a river after a spill"],
      cols: ["Prevention", "Detection", "Internal failure", "External failure"],
      answer: [0, 1, 2, 3],
      why: "Stopping spills arising is prevention; testing for compliance is detection; treating waste before release is internal failure; dealing with harm after release is external failure.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5a-03", o: "b5a", type: "mc", marks: 2, diff: 1,
      stem: "A cost of an activity that falls on people outside the business and is not paid for by it is ________. Which word correctly completes this sentence?",
      options: ["a contingent cost", "a detection cost", "a conventional cost", "an externality"],
      answer: 3,
      wrong: { 0: "A contingent cost may fall on the business in future, such as a fine.", 1: "A detection cost is the business's own spending on monitoring.", 2: "A conventional cost is an everyday cost the business pays, such as energy." },
      why: "An externality falls on society, such as pollution harming health, and appears in the business's accounts only if a tax or rule makes it pay.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5a-04", o: "b5a", type: "match", marks: 2, diff: 2,
      stem: "The US Environmental Protection Agency groups environmental costs into four kinds. Match each of Marlowe Ltd's costs with its kind.",
      rows: ["Electricity and raw materials used in production", "Monitoring emissions and decommissioning the plant at the end of its life", "A possible future fine if pollution limits are breached", "Lost customers after a news story about the firm's waste"],
      cols: ["Conventional", "Potentially hidden", "Contingent", "Image and relationship"],
      answer: [0, 1, 2, 3],
      why: "Everyday inputs are conventional; monitoring and back-end costs such as decommissioning are potentially hidden; uncertain future fines are contingent; damage to reputation is an image and relationship cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5a-05", o: "b5a", type: "mc", marks: 2, diff: 2,
      stem: "Corran Dyeworks puts its effluent treatment costs into one factory overhead pool absorbed per labour hour. One dye range causes most of the effluent but uses few labour hours. What is the most likely result?",
      options: [
        "The polluting range bears too much environmental cost",
        "The polluting range bears too little environmental cost",
        "Every range bears exactly the cost it causes",
        "The treatment cost is removed from all product costs entirely"
      ],
      answer: 1,
      wrong: { 0: "With few labour hours, the polluting range absorbs little overhead.", 2: "Labour hours do not cause effluent, so charges will not match causes.", 3: "Absorption charges the cost to products; it is just on the wrong basis." },
      why: "Charging by labour hours spreads the effluent cost over ranges by labour use, so the range causing most effluent but using few hours looks cheaper than it is.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5a-06", o: "b5a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Spending more on environmental prevention can reduce external failure costs. (2) Contingent environmental costs are known with certainty when a product is designed. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: contingent costs depend on future events and are uncertain.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: as with quality costs, prevention avoids later failures." },
      why: "Designing out pollution avoids spills and their clean-up, so prevention spending can cut external failure costs. Contingent costs, such as future fines, are uncertain by nature.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5a-07", o: "b5a", type: "mc", marks: 2, diff: 3,
      stem: "Tomas, a production manager at Hendon Metals, is judged on his department's costs. Energy and waste costs are charged to a site-wide overhead, not to departments. Why is he unlikely to cut energy and waste?",
      options: [
        "Energy and waste costs cannot be reduced",
        "They are already charged to his department",
        "They are not reported as his costs",
        "Environmental costs are always fixed"
      ],
      answer: 2,
      wrong: { 0: "Many energy and waste costs can be cut with better practice.", 1: "The case says they are charged to a site-wide overhead.", 3: "Energy and waste usually vary with how work is done." },
      why: "Costs hidden in site overheads are not reported against the managers who cause them, so they have no reason to reduce them. Tracing them to departments gives that reason.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5a-08", o: "b5a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about environmental costs true or false?",
      rows: [
        "There is a single definition of environmental cost used by every organisation.",
        "Decommissioning costs at the end of a plant's life are an example of a potentially hidden cost.",
        "Image and relationship costs can be hard to measure in money.",
        "External failure costs are incurred before any pollution is released."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Definitions vary between organisations. Back-end costs such as decommissioning are easily overlooked. Reputation effects are intangible. External failure costs arise after release, not before.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5a-09", o: "b5a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a reason why environmental costs are hard to manage?",
      options: [
        "They are often hidden in general overheads",
        "Some fall on society rather than the business",
        "They always appear on their own line",
        "Some arise years later and are uncertain"
      ],
      answer: 2,
      wrong: { 0: "Being hidden in overheads is a key reason.", 1: "Externalities are a genuine difficulty.", 3: "Contingent, uncertain costs are a genuine difficulty." },
      why: "The problem is that environmental costs are usually not shown separately; if they were, they would be easier to manage.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5a-10", o: "b5a", type: "mc", marks: 2, diff: 1,
      stem: "Under Hansen and Mendoza's classification, carrying out an environmental audit of a factory is ________. Which words correctly complete this sentence?",
      options: ["a prevention cost", "a detection cost", "an internal failure cost", "an external failure cost"],
      answer: 1,
      wrong: { 0: "Prevention stops pollution arising; an audit checks what is happening.", 2: "Internal failure is dealing with waste on site before release.", 3: "External failure arises after release into the environment." },
      why: "An audit checks whether the business's activities meet environmental standards, which is a detection cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5a-11", o: "b5a", type: "mr", marks: 2, diff: 2,
      stem: "Grace is listing Ashby Paper's potentially hidden environmental costs, in the EPA's terms. Which TWO should she include?",
      options: [
        "Studies of a site's environmental effects before building",
        "The price of the wood pulp used",
        "Training staff to meet environmental regulations",
        "A possible future compensation claim",
        "Lost sales after bad publicity"
      ],
      answer: [0, 2],
      wrong: { 1: "Raw materials are conventional costs.", 3: "A possible future claim is a contingent cost.", 4: "Lost sales from bad publicity are image and relationship costs." },
      why: "Potentially hidden costs include up-front costs such as site studies and regulatory costs such as training and monitoring, which are easily lost in overheads.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5a-12", o: "b5a", type: "mc", marks: 2, diff: 3,
      stem: "Brayton Ltd is choosing between a cheaper process that releases more waste and a dearer one that releases little. Its appraisal includes only purchase and running costs. Which cost is it most likely to be missing?",
      options: [
        "The cost of the raw materials used",
        "The depreciation of the equipment",
        "The labour cost of running the process",
        "Future fines and clean-up"
      ],
      answer: 3,
      wrong: { 0: "Raw materials are a running cost already included.", 1: "Depreciation follows from the purchase cost already included.", 2: "Labour is a running cost already included." },
      why: "Contingent costs, such as fines and clean-up from extra waste, arise later and are uncertain, so they are often left out, making the dirtier process look cheaper.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5a-13", o: "b5a", type: "mc", marks: 2, diff: 2,
      stem: "Which statement best explains why environmental costs should be traced to the products and processes that cause them?",
      options: [
        "So that those who cause them act",
        "So that total overheads become smaller",
        "So that external reports can leave them out",
        "So that all products bear an equal share"
      ],
      answer: 0,
      wrong: { 1: "Tracing moves costs; it does not reduce total overheads by itself.", 2: "Tracing is for internal management, not for leaving costs out of reports.", 3: "The aim is to charge by cause, which is rarely equal." },
      why: "When environmental costs are charged to their causes, product costs are more accurate and managers have both the information and the reason to reduce them.",
      rev: ["solve", "fact"]
    },

    // b5b: environmental management accounting techniques
    {
      id: "b5b-01", o: "b5b", type: "num", marks: 2, diff: 1,
      stem: "Pentland Plastics puts 5,000 kg of material into a process. 4,200 kg leaves in good products and 300 kg is sold as a by-product. Using input-output analysis, how many kg are lost as waste? Give your answer to the nearest kg.",
      answer: { value: 500, dp: 0, unit: "kg" },
      steps: [
        "What goes in must come out.",
        "Waste = 5,000 − 4,200 − 300 = 500 kg."
      ],
      why: "Input-output analysis balances physical inputs against outputs; whatever is not accounted for by products and by-products is a loss.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5b-02", o: "b5b", type: "num", marks: 2, diff: 2,
      stem: "Pentland Plastics loses 500 kg of its 5,000 kg material input as waste. Material costs $3 a kg, system costs of $20,000 are shared by mass of input, and disposing of the waste costs $800. Using flow cost accounting, what is the total cost of the material loss? Give your answer to the nearest $.",
      answer: { value: 4300, dp: 0, unit: "$" },
      steps: [
        "Material cost = 500 × $3 = $1,500.",
        "System cost = $20,000 × 500 ÷ 5,000 = $2,000.",
        "Delivery and disposal cost = $800.",
        "Total = $1,500 + $2,000 + $800 = $4,300."
      ],
      why: "Flow cost accounting values a loss with its material cost, its share of system costs and the cost of disposal, showing the full cost of waste.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5b-03", o: "b5b", type: "mc", marks: 2, diff: 2,
      stem: "Selsey Chemicals' waste disposal costs $60,000 a year. Product A creates 200 tonnes of waste and product B 100 tonnes. A's output is 60,000 units and B's 40,000. Using activity-based costing with tonnes of waste as the driver, how much disposal cost is charged to A?",
      options: ["$36,000", "$30,000", "$20,000", "$40,000"],
      answer: 3,
      wrong: { 0: "This shares the cost by units of output, not by waste caused.", 1: "This splits the cost equally between the two products.", 2: "This is B's share, not A's." },
      why: "Cost per tonne = $60,000 ÷ 300 = $200. A: 200 × $200 = $40,000. Charging by waste created gives A two-thirds of the cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5b-04", o: "b5b", type: "match", marks: 2, diff: 2,
      stem: "Match each description with the environmental management accounting technique it describes.",
      rows: [
        "Balancing physical inputs against outputs to find what is lost",
        "Valuing material flows in three parts: material, system, and delivery and disposal",
        "Moving environmental costs out of general overheads into pools with their own drivers",
        "Including disposal and decommissioning over a product's whole life"
      ],
      cols: ["Input-output analysis", "Flow cost accounting", "Activity-based costing", "Life-cycle costing"],
      answer: [0, 1, 2, 3],
      why: "Each technique makes environmental costs visible in its own way: a physical balance, valued material flows, separate cost pools with drivers, or a whole-life total.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5b-05", o: "b5b", type: "mc", marks: 2, diff: 1,
      stem: "In flow cost accounting, the costs of labour and depreciation used to handle material flows are called ________. Which words correctly complete this sentence?",
      options: ["material costs", "system costs", "disposal costs", "delivery costs"],
      answer: 1,
      wrong: { 0: "Material costs are the cost of the materials themselves.", 2: "Disposal costs are the costs of getting rid of waste.", 3: "Delivery costs are the costs of moving goods out to customers." },
      why: "System costs are the in-house costs of handling the flows, such as labour and depreciation; they are shared between good output and losses.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5b-06", o: "b5b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Environment-driven costs are often hidden in general overheads. (2) Environment-related costs can be traced to joint centres such as a treatment plant. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: such costs belong to identifiable centres.", 1: "Statement 1 is also correct: such costs are caused by environmental factors but buried elsewhere.", 3: "Both statements describe ABC's split of environmental costs." },
      why: "ABC for the environment separates environment-related costs, held in centres such as an incinerator, from environment-driven costs that are hidden in other overheads and must be found.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5b-07", o: "b5b", type: "mc", marks: 2, diff: 3,
      stem: "Varga, the management accountant at Tilbrook Foods, finds that wasted ingredients cost $50,000 a year at purchase price. Which technique would best show her the full cost of that waste, including handling and disposal?",
      options: ["Input-output analysis in kg only", "Variance analysis of selling prices", "Traditional absorption costing", "Flow cost accounting"],
      answer: 3,
      wrong: { 0: "Physical kg show how much is lost but not its full money cost.", 1: "Sales price variances say nothing about the cost of waste.", 2: "Absorption costing buries handling and disposal in overheads." },
      why: "Flow cost accounting values losses with their material, system and disposal costs, so the true cost of waste is well above the $50,000 purchase price.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5b-08", o: "b5b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are features of input-output analysis?",
      options: [
        "It records inputs and outputs in physical units",
        "It shares overheads by labour hours",
        "It shows the difference between inputs and outputs as losses",
        "It ignores waste and emissions",
        "It covers only the decline stage of a product"
      ],
      answer: [0, 2],
      wrong: { 1: "Sharing overheads by labour hours is traditional absorption, not input-output analysis.", 3: "Waste and emissions are the outputs it aims to reveal.", 4: "It applies to any process at any time." },
      why: "Input-output analysis balances what goes in with what comes out, in physical units first; any difference is waste or emissions to be valued and reduced.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5b-09", o: "b5b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about environmental management accounting techniques true or false?",
      rows: [
        "Flow cost accounting shares system costs between good output and material losses.",
        "Life-cycle costing stops when production ends.",
        "ABC can charge waste costs by the volume or toxicity of waste.",
        "Input-output analysis values waste at its material cost only and ignores physical units."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Losses carry their share of system costs. Life-cycle costing runs to disposal. ABC uses environmental drivers. Input-output analysis starts in physical units, then values them.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5b-10", o: "b5b", type: "mc", marks: 2, diff: 2,
      stem: "Halberd Ltd is designing a new appliance and wants to reduce the cost of recycling it at the end of its use. Which technique is most suitable?",
      options: ["Life-cycle costing", "Flow cost accounting of current waste", "Input-output analysis of last year's process", "ABC of existing overheads"],
      answer: 0,
      wrong: { 1: "Flow cost accounting looks at material flows in current processes, not end-of-life costs of a new design.", 2: "Last year's process says little about a new product's end of life.", 3: "ABC of existing overheads does not reach the product's future disposal." },
      why: "Life-cycle costing brings end-of-life costs, such as recycling and disposal, into the design stage, when they can still be designed out.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5b-11", o: "b5b", type: "num", marks: 2, diff: 3,
      stem: "Morvan Ltd's incinerator costs $84,000 a year. Product X sends 30 tonnes of waste to it and product Y 40 tonnes. X's output is 12,000 units. Using ABC with tonnes of waste as the driver, what is the incinerator cost per unit of X? Give your answer to the nearest $.",
      answer: { value: 3, dp: 0, unit: "$" },
      steps: [
        "Cost per tonne = $84,000 ÷ 70 = $1,200.",
        "X: 30 × $1,200 = $36,000.",
        "Per unit = $36,000 ÷ 12,000 = $3."
      ],
      why: "The incinerator is an environment-related cost centre; charging it by tonnes of waste puts its cost on the products that cause it.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5b-12", o: "b5b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT one of the three cost parts used in flow cost accounting?",
      options: ["Material costs", "System costs", "Delivery and disposal costs", "Image and relationship costs"],
      answer: 3,
      wrong: { 0: "Material costs are one of the three parts.", 1: "System costs are one of the three parts.", 2: "Delivery and disposal costs are one of the three parts." },
      why: "Flow cost accounting values flows as material, system, and delivery and disposal costs. Image and relationship costs are an EPA category of environmental cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5b-13", o: "b5b", type: "mc", marks: 2, diff: 3,
      stem: "Ellison Ltd uses ABC and wants to find its environment-driven costs. Which of the following is the best example of one?",
      options: [
        "The running cost of its effluent treatment plant, which has its own cost centre",
        "The fees paid to a licensed waste carrier, shown on their own ledger line",
        "Extra staff time and depreciation caused by environmental rules, buried in general factory overheads",
        "The cost of raw materials in each product"
      ],
      answer: 2,
      wrong: { 0: "A treatment plant with its own cost centre is a joint environmental centre: an environment-related cost.", 1: "A separately recorded fee is already visible and traced.", 3: "Raw materials are a direct product cost." },
      why: "Environment-driven costs are caused by environmental factors but hidden in general overheads, such as extra staff time or depreciation; they must be found and taken out before they can be charged.",
      rev: ["solve", "fact"]
    },

    // b5c: accounting for environmental and sustainability factors
    {
      id: "b5c-01", o: "b5c", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are problems in accounting for environmental and sustainability factors?",
      options: [
        "Many effects have no market price",
        "Every effect is recorded in the ledger already",
        "Effects may last far beyond normal planning horizons",
        "Sustainability factors are always cheap to measure",
        "Reporting frameworks are identical in every organisation"
      ],
      answer: [0, 2],
      wrong: { 1: "Ledgers record costs by type, not by environmental cause.", 3: "New meters, systems and records can be costly.", 4: "Frameworks and measures differ, which hampers comparison." },
      why: "Externalities have no price, so valuing them needs judgement; and effects such as clean-up or climate change run over decades, beyond normal budgets.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5c-02", o: "b5c", type: "mc", marks: 2, diff: 1,
      stem: "Judging an organisation's performance on social, environmental and economic results together is known as ________. Which words correctly complete this sentence?",
      options: ["the balanced scorecard", "the triple bottom line", "value for money", "life-cycle costing"],
      answer: 1,
      wrong: { 0: "The balanced scorecard has four perspectives and need not include social or environmental results.", 2: "Value for money is about economy, efficiency and effectiveness in the public sector.", 3: "Life-cycle costing gathers a product's costs over its life." },
      why: "The triple bottom line weighs people, planet and profit together, rather than profit alone.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5c-03", o: "b5c", type: "mc", marks: 2, diff: 2,
      stem: "Holmwood Foods wants to report the money cost of its carbon emissions. It knows its emissions in tonnes. What is the main difficulty?",
      options: [
        "Tonnes of carbon cannot be measured",
        "The ledger already shows the cost of every tonne",
        "Carbon emissions have no effect on anyone",
        "Valuing it needs an assumed carbon price"
      ],
      answer: 3,
      wrong: { 0: "The case says Holmwood knows its emissions in tonnes.", 1: "The ledger records costs paid, not the social cost of emissions.", 2: "Emissions contribute to climate change, a cost borne by society." },
      why: "Physical measures can be reliable, but turning them into money depends on an estimate of the cost per tonne, which is a judgement.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5c-04", o: "b5c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about accounting for sustainability true or false?",
      rows: [
        "Physical measures such as litres and tonnes are often more reliable than money values.",
        "Benefits such as a better reputation are easy to value precisely.",
        "Conventional ledgers record costs by environmental cause.",
        "Selective reporting can give a misleading picture of performance."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "Physical data can be measured directly, while money values need estimates. Reputation is intangible. Ledgers record costs by type. Greenwashing is a real risk.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5c-05", o: "b5c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Gathering environmental data often needs new systems, which cost money. (2) Environmental effects always occur within the current financial year. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: many effects last for years or decades.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: meters and records have to be paid for." },
      why: "Collecting environmental data means new meters, systems and staff time. Effects such as contamination and climate change run far beyond one year.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5c-06", o: "b5c", type: "mc", marks: 2, diff: 3,
      stem: "Fenwick Ltd's board rejects a recycling scheme because its measurable cost savings are less than its cost, though it would improve the firm's reputation and reduce future regulatory risk. What does this show?",
      options: [
        "The scheme should always be rejected",
        "Reputation has no value to a business",
        "Hard-to-measure benefits may be ignored",
        "Regulatory risk is certain to stay the same"
      ],
      answer: 2,
      wrong: { 0: "The decision may be wrong if the unmeasured benefits are large.", 1: "Reputation affects sales, staff and finance.", 3: "Rules can tighten, which is why the risk matters." },
      why: "Sustainability benefits are often intangible or future ones that resist measurement, so appraisals using only measured savings can undervalue good projects.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5c-07", o: "b5c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a difficulty in accounting for environmental and sustainability factors?",
      options: [
        "Effects borne by society have no market price",
        "Data may not be collected by existing systems",
        "Physical data such as kWh can be measured",
        "Future costs such as carbon prices are uncertain"
      ],
      answer: 2,
      wrong: { 0: "Externalities without prices are a key difficulty.", 1: "Missing data is a key difficulty.", 3: "Uncertain future costs are a key difficulty." },
      why: "Being able to measure physical data such as kWh is a help, not a difficulty; the problems lie in gaps in data, valuation and uncertainty.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5c-08", o: "b5c", type: "mc", marks: 2, diff: 2,
      stem: "Lyra compares the water use reported by two rival brewers. Each uses a different measure and boundary. What problem does this illustrate?",
      options: [
        "Differing measures defeat comparison",
        "Water use cannot be measured",
        "Water is not an environmental factor",
        "Comparisons are always misleading"
      ],
      answer: 0,
      wrong: { 1: "Both brewers do measure it; the issue is consistency.", 2: "Water use is a major environmental factor for brewers.", 3: "Comparisons can be useful when measures are consistent." },
      why: "Where organisations use different measures, scopes and frameworks, their sustainability figures cannot be compared reliably.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5c-09", o: "b5c", type: "mr", marks: 2, diff: 2,
      stem: "Dorrit Mining's sustainability report shows its new tree-planting scheme in detail but leaves out a large spill at one mine. Which TWO concerns does this raise?",
      options: [
        "The report may be greenwashing",
        "Tree-planting has no environmental value",
        "Readers cannot rely on the report as a fair picture",
        "Spills are never environmental events",
        "The report is too short"
      ],
      answer: [0, 2],
      wrong: { 1: "Tree-planting can have real value; the problem is what is left out.", 3: "A spill is a clear environmental event.", 4: "Length is not the issue; balance is." },
      why: "Showing good news and hiding bad gives a misleading picture of performance, which is greenwashing and undermines trust in the figures.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5c-10", o: "b5c", type: "match", marks: 2, diff: 1,
      stem: "Match each measure with the part of the triple bottom line it mainly belongs to.",
      rows: ["Tonnes of carbon emitted", "Staff injury rate", "Return on capital employed"],
      cols: ["People", "Planet", "Profit"],
      answer: [1, 0, 2],
      why: "Emissions measure environmental effect (planet); injuries measure effects on staff (people); return on capital measures economic performance (profit).",
      rev: ["solve", "fact"]
    },
    {
      id: "b5c-11", o: "b5c", type: "mc", marks: 2, diff: 3,
      stem: "Ormond Ltd is considering a 30-year investment whose main environmental risk is contamination that might need cleaning up in 25 years. Why is this hard to account for?",
      options: [
        "Its size, timing and likelihood are uncertain",
        "Clean-up costs are always zero",
        "The cost will be paid in the first year",
        "Contamination is not counted as an environmental effect"
      ],
      answer: 0,
      wrong: { 1: "Clean-up can be very costly.", 2: "The case says it may arise in 25 years.", 3: "Contamination is a clear environmental effect." },
      why: "Long time frames and contingent costs make estimates uncertain in both size and probability, beyond normal budget horizons.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5c-12", o: "b5c", type: "mc", marks: 2, diff: 1,
      stem: "Sustainability is usually described as ________. Which words correctly complete this sentence?",
      options: [
        "making the most profit possible in each and every year",
        "reporting environmental figures only, with no financial results",
        "avoiding any use at all of natural resources by the business",
        "meeting present needs without harming future generations"
      ],
      answer: 3,
      wrong: { 0: "Profit each year is the short-term view sustainability warns against.", 1: "Sustainability covers social and economic results too.", 2: "Sustainable use is allowed; the point is not to harm the future." },
      why: "The usual definition, from the Brundtland report, is development that meets present needs without compromising the ability of future generations to meet their own.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5c-13", o: "b5c", type: "mc", marks: 2, diff: 2,
      stem: "Holmwood Foods can measure its water use and waste reliably, but cannot value their effect on the local area in money with any confidence. How should it report them to its board?",
      options: [
        "Report the physical measures, with any money values and their assumptions",
        "Leave them out until a money value is certain",
        "Show a single money figure with no explanation",
        "Report only the measures that show an improvement"
      ],
      answer: 0,
      wrong: { 1: "A money value may never be certain; leaving them out hides real effects.", 2: "A bare figure hides the judgement behind it and may mislead.", 3: "Reporting only good news is selective and misleading." },
      why: "Physical measures are reliable and decision-useful; where money values rest on estimates, stating the assumptions lets the board judge them.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5c-14", o: "b5c", type: "mc", marks: 2, diff: 3,
      stem: "Tarnby Council wants to compare its carbon emissions per resident with a neighbouring council's. What must be consistent for the comparison to mean anything?",
      options: [
        "The number of staff each council employs",
        "The councils' total budgets",
        "The scope and method used to measure emissions",
        "The date each council was founded"
      ],
      answer: 2,
      wrong: { 0: "Staff numbers do not make two emission figures comparable.", 1: "Budgets differ, but the issue is how emissions are measured.", 3: "Age has no bearing on how emissions are measured." },
      why: "Sustainability figures are comparable only if they cover the same activities and are measured the same way; differing scopes and methods are a key problem in this area.",
      rev: ["solve", "fact"]
    },

    // b5d: the management accountant's role
    {
      id: "b5d-01", o: "b5d", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are ways a management accountant can help a business develop sustainable practices?",
      options: [
        "Setting targets for energy and water used per unit made",
        "Keeping environmental costs hidden in general overheads",
        "Including future clean-up costs in investment appraisal",
        "Reporting only financial performance measures",
        "Leaving disposal costs out of product costs"
      ],
      answer: [0, 2],
      wrong: { 1: "Hidden costs are not managed; they should be separated and traced.", 3: "Non-financial measures are central to environmental targets.", 4: "Disposal is a real cost that products should bear." },
      why: "Measurable targets drive improvement, and including future environmental costs in appraisal stops dirty options looking cheaper than they are.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5d-02", o: "b5d", type: "mc", marks: 2, diff: 2,
      stem: "Rhian, the management accountant at Stanwell Ltd, finds $900,000 of energy and waste costs in factory overheads absorbed per labour hour. What should be her first step?",
      options: [
        "Absorb the costs at a higher labour hour rate",
        "Leave them in overheads, as they are fixed",
        "Separate them into pools with their own drivers",
        "Report them only in the annual sustainability report"
      ],
      answer: 2,
      wrong: { 0: "A higher rate on the same basis still charges by labour hours, not by cause.", 1: "Energy and waste usually vary with how work is done.", 3: "They are needed for internal decisions and control too." },
      why: "Taking the costs out of general overheads and measuring what drives them (kWh, tonnes) lets them be charged to the lines and products that cause them.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5d-03", o: "b5d", type: "mc", marks: 2, diff: 1,
      stem: "A measure of performance not stated in money, such as tonnes of waste, is ________. Which words correctly complete this sentence?",
      options: ["a financial performance indicator", "a non-financial indicator", "a cost driver rate", "a contingent cost"],
      answer: 1,
      wrong: { 0: "A financial indicator is stated in money.", 2: "A cost driver rate is $ per unit of driver.", 3: "A contingent cost is a possible future cost." },
      why: "Non-financial indicators, such as tonnes of waste or litres of water, are central to environmental targets because they measure the effect directly.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5d-04", o: "b5d", type: "match", marks: 2, diff: 2,
      stem: "Are the following actions part of the management accountant's role in sustainability?",
      rows: [
        "Adding a sustainability perspective to the balanced scorecard",
        "Leaving decommissioning out of a new plant's appraisal",
        "Providing reliable data for external sustainability reports",
        "Using life-cycle costing to design out disposal costs"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 0],
      why: "Measures, reliable reporting and life-cycle costing all support sustainable practice. Leaving decommissioning out would understate the plant's cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5d-05", o: "b5d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Environmental costs should be included in investment appraisal. (2) Environmental targets should be set only in money terms. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: physical measures are often the clearest targets.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: future clean-up, energy and carbon costs affect the choice." },
      why: "Appraisals that leave out environmental costs favour dirtier options. Targets in kWh, litres and tonnes measure the effect directly and are easy to track.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5d-06", o: "b5d", type: "mc", marks: 2, diff: 3,
      stem: "Elton, the managing director of Graycott Ltd, asks the management accountant to leave a $2 million decommissioning cost out of a new plant's appraisal because 'it is 20 years away'. How should she respond?",
      options: [
        "Agree, as costs 20 years away do not matter",
        "Agree, but double the discount rate",
        "Include it only in the annual accounts",
        "Include it and explain why"
      ],
      answer: 3,
      wrong: { 0: "A future cost caused by the decision still affects its value.", 1: "Raising the discount rate distorts the whole appraisal and still hides the cost.", 2: "The appraisal is where the decision is made, so the cost belongs there." },
      why: "Decommissioning is caused by the investment, so it must be in the appraisal. Leaving it out would be misleading and short-termist, which the accountant should challenge.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5d-07", o: "b5d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT part of the management accountant's role in helping a business become more sustainable?",
      options: [
        "Designing systems to record energy and waste",
        "Charging environmental costs to the products that cause them",
        "Reporting only favourable results",
        "Setting budgets for water use by site"
      ],
      answer: 2,
      wrong: { 0: "Recording physical data is central to the role.", 1: "Tracing costs to causes gives managers a reason to act.", 3: "Budgets for resource use support control." },
      why: "Reporting only good news is greenwashing; the accountant's duty is to give a fair, reliable picture.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5d-08", o: "b5d", type: "mr", marks: 2, diff: 2,
      stem: "Priya is designing performance measures for the sustainability perspective of Calder Ltd's scorecard. Which TWO measures are most suitable?",
      options: [
        "Energy used per unit made",
        "Number of board meetings held",
        "Percentage of waste recycled",
        "Share price on the last day of the year",
        "Number of products in the catalogue"
      ],
      answer: [0, 2],
      wrong: { 1: "Board meetings do not measure environmental performance.", 3: "The share price is a financial measure affected by many factors.", 4: "Range size says nothing about sustainability." },
      why: "Energy per unit and the share of waste recycled measure environmental performance directly and can be targeted and tracked.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5d-09", o: "b5d", type: "mc", marks: 2, diff: 2,
      stem: "Hollins Ltd is deciding whether to buy a component from a cheap supplier with a poor environmental record or a slightly dearer one with a strong record. How can the management accountant help most?",
      options: [
        "Recommend the cheapest supplier on price alone",
        "Leave the choice entirely to the purchasing team",
        "Add environmental risks and costs to the comparison",
        "Ignore the suppliers' records, as they are outside the firm"
      ],
      answer: 2,
      wrong: { 0: "Price alone leaves out risks that may cost more later.", 1: "The accountant should provide the full-cost information for the decision.", 3: "Suppliers' practices can affect the firm's own costs and reputation." },
      why: "Bringing environmental costs and risks into make-or-buy and sourcing decisions gives a fuller comparison than purchase price alone.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5d-10", o: "b5d", type: "match", marks: 2, diff: 2,
      stem: "Match each action by the management accountant at Easton Ltd with the area of work it supports.",
      rows: ["Metering energy by production line", "Adding carbon costs to a capital investment appraisal", "Setting a target for waste per batch", "Checking figures before they go into the sustainability report"],
      cols: ["Measuring", "Decision-making", "Target setting", "Reporting"],
      answer: [0, 1, 2, 3],
      why: "Meters measure; carbon costs in appraisal support decisions; waste targets set aims; checking figures supports reliable reporting.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5d-11", o: "b5d", type: "mc", marks: 2, diff: 3,
      stem: "Brightwater Ltd's managers are rewarded on annual profit only. They have stopped spending on equipment that would cut emissions over the next ten years. What change should the management accountant propose?",
      options: [
        "Reward annual profit even more strongly",
        "Cut the budget for all capital spending",
        "Stop measuring emissions",
        "Add emission and long-term targets"
      ],
      answer: 3,
      wrong: { 0: "This would make the short-term focus worse.", 1: "This would stop the equipment being bought.", 2: "Without measurement there is no way to manage emissions." },
      why: "Measures drive behaviour. Adding emission and longer-term targets counters short-termism and rewards managers for investing in sustainable practice.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5d-12", o: "b5d", type: "mc", marks: 2, diff: 1,
      stem: "Which technique should the management accountant use to bring the end-of-life recycling costs of a new product into its design?",
      options: ["Life-cycle costing", "Marginal costing", "Variance analysis", "Cash budgeting"],
      answer: 0,
      wrong: { 1: "Marginal costing deals with short-run variable costs, not end-of-life costs.", 2: "Variance analysis compares past results with standards.", 3: "A cash budget plans receipts and payments for the year." },
      why: "Life-cycle costing covers a product's costs from design to disposal, so recycling costs can be reduced while the design can still change.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5d-13", o: "b5d", type: "mc", marks: 2, diff: 2,
      stem: "The manager of Sefton Hotels wants to cut water use across its hotels. What should the management accountant set up?",
      options: [
        "A single annual figure for the group's water bill",
        "A rule that water costs stay in general overheads",
        "A target cut in staff numbers at each hotel",
        "A budget of litres per occupied room, reported monthly by hotel"
      ],
      answer: 3,
      wrong: { 0: "One group figure does not show which hotels to act on.", 1: "Costs in general overheads are seen by nobody who causes them.", 2: "Staff cuts do not target water use." },
      why: "A physical budget per occupied room allows for how busy each hotel is, and monthly reporting by hotel shows managers where to act.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5d-14", o: "b5d", type: "mr", marks: 2, diff: 2,
      stem: "Owen, the management accountant at Bracken Ltd, supplies data for its external sustainability report. Which TWO actions make the report more reliable?",
      options: [
        "Using the same definitions and methods each year",
        "Changing the measures each year to show the best result",
        "Putting controls over how the data is collected and checked",
        "Leaving out sites where results were poor",
        "Using estimates without stating the assumptions"
      ],
      answer: [0, 2],
      wrong: { 1: "Changing measures to flatter results prevents comparison and misleads.", 3: "Leaving out poor sites gives a selective picture.", 4: "Unstated assumptions cannot be checked." },
      why: "Consistent methods allow results to be compared over time, and controls over data collection make the figures accurate and checkable.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5a-14", o: "b5a", type: "mc", marks: 2, diff: 2,
      stem: "Priya, management accountant at Grenmoor Chemicals Co, is listing the site's environmental costs for the board. An outside laboratory tests the site's emissions every month, and the discharge permit is renewed each year; both costs are charged to the site's general overheads, so no product manager sees them. She also notes the risk of a fine if a storage tank leaks, and the cost of the community events the company funds near the site. In the US EPA's categories, which kind of cost are the emissions testing and the permit?",
      options: ["Conventional costs", "Potentially hidden costs", "Contingent costs", "Image and relationship costs"],
      answer: 1,
      wrong: { 0: "Conventional costs are the everyday materials, energy and capital costs of running the site.", 2: "Contingent costs may or may not arise in future, such as the fine if the tank leaks.", 3: "Image and relationship costs include the community events, spent to protect the company's standing." },
      why: "Monitoring, testing and permits are regulatory costs that the EPA classes as potentially hidden: they are real and recurring but buried in general overheads, where nobody who causes them sees them.",
      rev: ["solve", "fact"]
    },
    {
      id: "b5b-14", o: "b5b", type: "num", marks: 2, diff: 2,
      stem: "Holmfirth Paper Co uses material flow cost accounting in its pulping department. In one month, 50,000 kg of pulp went into the process: 42,000 kg became good product and 8,000 kg was lost as waste. Pulp costs $1.20 a kg. The department's system costs (labour, energy and depreciation) of $90,000 are shared between good product and loss by mass. Delivery and disposal costs of $6,000 relate only to removing the waste. What is the total cost of the material loss for the month? Give your answer to the nearest $.",
      answer: { value: 30000, dp: 0, unit: "$" },
      steps: [
        "Material cost of the loss = 8,000 × $1.20 = $9,600.",
        "System costs of the loss = $90,000 × 8,000 ÷ 50,000 = $14,400.",
        "Delivery and disposal = $6,000.",
        "Total cost of material loss = $9,600 + $14,400 + $6,000 = $30,000."
      ],
      why: "Flow cost accounting values the loss with its share of all three cost groups: material, system, and delivery and disposal. The pulp thrown away is under a third of what the waste really costs.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: [
    {
      id: "mtq-b5-01", area: "b", o: ["b5a", "b5b", "b5d"],
      scenario: "Glenrock Chemicals makes a single industrial cleaner. Its new management accountant, Farah, is introducing environmental management accounting, as energy, waste and monitoring costs are all currently charged to one general overhead pool. She has traced last month's material flows for the main process, below. System costs (labour and depreciation of the process) are shared by mass of material input. A regulator has warned Glenrock that it may be fined if a nearby stream is found to be polluted.",
      table: { caption: "Glenrock Chemicals: main process, last month", head: ["Item", "Figure"], rows: [["Material input", "50,000 kg at $4 a kg"], ["Material leaving in good product", "42,000 kg"], ["Material lost as waste", "8,000 kg"], ["System costs of the process", "$120,000"], ["Cost of disposing of the waste", "$6,000"]] },
      items: [
        {
          id: "mtq-b5-01-1", type: "num", marks: 2, diff: 2,
          stem: "Using flow cost accounting, what was the total cost of the material lost as waste last month? Give your answer to the nearest $.",
          answer: { value: 57200, dp: 0, unit: "$" },
          steps: [
            "Material cost = 8,000 × $4 = $32,000.",
            "System cost = $120,000 × 8,000 ÷ 50,000 = $19,200.",
            "Disposal cost = $6,000.",
            "Total = $32,000 + $19,200 + $6,000 = $57,200."
          ],
          why: "The loss carries its material cost, its share of system costs by mass and the disposal cost.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b5-01-2", type: "mc", marks: 2, diff: 2,
          stem: "Which change would reduce the cost of Glenrock's waste as flow cost accounting measures it?",
          options: [
            "Changing the process so that less material is lost as waste",
            "Charging the waste's share of system costs to the good output instead",
            "Moving the disposal cost into the general overhead pool",
            "Valuing the lost material at its scrap value instead of its purchase cost"
          ],
          answer: 0,
          wrong: { 1: "Flow cost accounting charges a share of system costs to material losses; moving it to good output hides the cost, it does not reduce it.", 2: "The disposal cost is still paid; moving it only hides it again.", 3: "A lower valuation changes the figure shown, not the material actually lost." },
          why: "Each kilogram lost carries its material cost, its share of system costs and its disposal cost, so losing less material cuts all three parts of the cost of waste.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-b5-01-3", type: "match", marks: 2, diff: 2,
          stem: "Using Hansen and Mendoza's classification, match each of Glenrock's costs with its type.",
          rows: ["Monitoring the stream for pollution", "Treating and disposing of the 8,000 kg of waste so none is released untreated", "A fine if the stream is found to be polluted", "Redesigning the process so less waste is made"],
          cols: ["Prevention", "Detection", "Internal failure", "External failure"],
          answer: [1, 2, 3, 0],
          why: "Monitoring is detection; dealing with waste on site before release is internal failure; a fine for pollution already released is external failure; designing out waste is prevention.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b5-01-4", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO problems of managing environmental costs does Glenrock's current system show?",
          options: [
            "Environmental costs are hidden in a general overhead pool",
            "Environmental costs are reported to each process manager",
            "The possible fine is a contingent cost that is hard to estimate",
            "Every environmental cost is already traced to the product",
            "Waste is measured in kg"
          ],
          answer: [0, 2],
          wrong: { 1: "The case says they are charged to one general pool, not reported to managers.", 3: "They are in a general pool, not traced.", 4: "Measuring waste in kg is a help, not a problem." },
          why: "Costs in one general pool are invisible to those who cause them, and the possible fine depends on a future finding, so its size and likelihood are uncertain.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-b5-01-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following actions Farah could take consistent with her role in developing sustainable practice at Glenrock?",
          rows: [
            "Setting a monthly target for kg of waste per kg of input",
            "Charging energy costs to processes by metered kWh",
            "Leaving the possible fine out of an appraisal of new filtration equipment",
            "Reporting the full cost of waste, not just its material cost, to managers"
          ],
          cols: ["Yes", "No"],
          answer: [0, 0, 1, 0],
          why: "Targets, charging costs by cause and showing the full cost of waste all support action. Avoiding a fine is a benefit of filtration, so leaving it out would understate the case for it.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
