// ACCA PM part C5: Make-or-buy and short-term decisions. Original content (see acca/tools/FORMAT.md).
(window.ACCA_PM_DATA = window.ACCA_PM_DATA || {}).c5 = {
  lessons: {
    c5a: {
      cap: "Make or buy: issues",
      tldr: "Make or buy turns on relevant cost, and also on quality, control, reliability, confidentiality, flexibility and what is core.",
      icon: "handshake",
      points: [
        { h: "The cost test", t: "Compare the **relevant cost of making** (variable cost, fixed costs that would be **avoided**, and any opportunity cost of the capacity) with the **price of buying**. Apportioned fixed costs that stay are ignored." },
        { h: "Capacity", t: "With **spare capacity** making costs only its extra cash costs. When capacity is **full**, making one thing means not making another: the contribution lost is part of the cost of making." },
        { h: "Quality and control", t: "An outside supplier may not keep to the firm's quality standards or delivery dates, and problems are harder to fix in someone else's factory." },
        { h: "Reliability and dependence", t: "Relying on one supplier risks hold-ups and later price rises once in-house skills and equipment have gone. Check the supplier's finances and the contract's terms." },
        { h: "Confidentiality", t: "Buying in may mean sharing designs, recipes or customer data, which could reach competitors." },
        { h: "Core competence", t: "Keep in-house what gives **competitive advantage**; buy in what is routine. Outsourcing non-core work lets managers focus on what the firm does best." },
        { h: "Flexibility and people", t: "Buying in can turn fixed costs into variable ones and cope with peaks. But job losses hurt **morale**, and the decision may be hard to reverse." }
      ],
      visual: {
        kind: "compare", title: "Make or buy: beyond cost",
        cols: ["Favours making", "Favours buying"],
        rows: [
          { h: "Quality", cells: ["Own standards, direct control", "Supplier's specialist expertise"] },
          { h: "Supply", cells: ["No reliance on others", "Supplier carries peaks and capacity"] },
          { h: "Know-how", cells: ["Secrets stay in-house", "Supplier's newer technology"] },
          { h: "Focus", cells: ["Item is core to advantage", "Item is routine, non-core"] },
          { h: "Costs", cells: ["Spare capacity, cheap to make", "Fixed costs become variable"] }
        ]
      },
      terms: [
        { t: "Make-or-buy decision", d: "A choice between making an item or providing a service in-house and buying it from an outside supplier." },
        { t: "Outsourcing", d: "Buying in from an outside supplier an activity the business used to carry out itself." },
        { t: "Avoidable cost", d: "A cost that would not be incurred if an activity were stopped." },
        { t: "Core competence", d: "Something a business does especially well that gives it an advantage over competitors." }
      ],
      traps: [
        { wrong: "Compare the buy-in price with full cost.", right: "Full cost includes fixed overheads that will stay; compare with the relevant cost of making." },
        { wrong: "If buying is cheaper, always buy.", right: "Quality, reliability, confidentiality and core skills may outweigh a small saving." },
        { wrong: "Using spare capacity to make has an opportunity cost.", right: "Spare capacity has no other use, so no contribution is given up." },
        { wrong: "Outsourcing can easily be reversed.", right: "Once staff, skills and equipment are gone, bringing work back in-house is slow and costly." }
      ],
      check: {
        q: "A component is cheaper to buy in, but its design gives the firm's product its edge over rivals. What should the firm weigh most?",
        options: ["The risk to its competitive advantage", "The supplier's head office location", "The original cost of its machines"],
        answer: 0,
        why: "Buying in a core, confidential item could pass the firm's advantage to the supplier and to rivals."
      }
    },
    c5b: {
      cap: "Make or buy: figures",
      tldr: "Making costs its variable cost, any fixed cost that would be saved by buying and any contribution given up; compare this with the price.",
      icon: "factory",
      points: [
        { h: "Relevant cost of making", t: "**Variable cost** of the units + **avoidable fixed costs** (those that would stop if the item were bought) + **opportunity cost** of the capacity used." },
        { h: "Cost of buying", t: "The supplier's price x units, plus any extra costs of buying: delivery, inspection, managing the contract." },
        { h: "Ignore", t: "Absorbed or apportioned fixed overheads that will be paid **whatever** is decided, and sunk costs." },
        { h: "Highest price to pay", t: "The most it is worth paying a supplier per unit = relevant cost of making ÷ units. Above it, making is cheaper." },
        { h: "Scarce resource", t: "If a resource limits what can be made, buy in the items that cost the **least extra per unit of scarce resource saved**: (buy price - variable cost) ÷ scarce resource per unit." },
        { h: "Then decide", t: "Make the rest in that order until the resource runs out. The figures are only the start: weigh quality, reliability and the other issues too." }
      ],
      visual: {
        kind: "flow", title: "Make or buy in figures",
        steps: [
          { h: "Variable cost of making", t: "Material, labour, variable overhead" },
          { h: "Add avoidable fixed costs", t: "Only those that stop if the item is bought" },
          { h: "Add opportunity cost", t: "Contribution lost if capacity is full" },
          { h: "Compare with buying", t: "Supplier's price plus extra costs of buying" },
          { h: "Weigh other factors", t: "Quality, reliability, control" }
        ]
      },
      terms: [
        { t: "Relevant cost", d: "A future cash cost that changes as a result of a decision." },
        { t: "Apportioned cost", d: "A share of a shared cost charged to a product or department; it does not change if that product stops." },
        { t: "Extra cost per unit of scarce resource", d: "The extra cost of buying an item instead of making it, divided by the scarce resource that making it would use." }
      ],
      example: {
        scenario: "Corlinton Ltd makes 12,000 units a year of a valve. Per unit: material $9, labour $6, variable overhead $3, absorbed fixed overhead $7. If it bought the valve in, a supervisor's post costing $24,000 a year would go; other fixed overheads would stay. A supplier offers the valve at $19.50.",
        steps: [
          "Variable cost of making = 12,000 x (9 + 6 + 3) = $216,000.",
          "Avoidable fixed cost = $24,000; other absorbed overhead stays, so ignore it.",
          "Relevant cost of making = 216,000 + 24,000 = $240,000.",
          "Cost of buying = 12,000 x $19.50 = $234,000.",
          "Buying saves 240,000 - 234,000 = $6,000 a year."
        ],
        answer: "On cost, Corlinton should buy, saving $6,000 a year, if quality and supply are reliable."
      },
      traps: [
        { wrong: "Making costs $25 a unit, the full cost.", right: "Only $18 variable cost plus $2 of avoidable fixed cost ($24,000 ÷ 12,000) is saved by buying." },
        { wrong: "Ignore fixed costs entirely.", right: "Fixed costs that would be avoided by buying are relevant." },
        { wrong: "With scarce labour, buy the item with the smallest saving per unit.", right: "Rank by the extra cost of buying per hour of scarce labour saved." },
        { wrong: "The highest price to pay is the variable cost.", right: "Add the avoidable fixed cost per unit: that is what buying saves." }
      ],
      check: {
        q: "Making a part costs $8 variable and $3 of fixed overhead that would continue anyway. A supplier offers it at $10. On cost alone, what should the firm do?",
        options: ["Buy, as $10 is below $11", "Make, as $8 is below $10", "Buy, as fixed costs would fall"],
        answer: 1,
        why: "The $3 of fixed overhead continues either way, so making costs $8 extra against $10 to buy."
      }
    },
    c5c: {
      cap: "Outsourcing a task",
      tldr: "Compare the costs in-house work would save with the fee and the new costs of outsourcing, then weigh quality, control, risk and staff.",
      icon: "people",
      points: [
        { h: "Costs saved", t: "The in-house costs that would **stop**: staff wages, licences, equipment leases, materials. Apportioned overheads, and managers kept on to do other work, are not saved." },
        { h: "Costs added", t: "The outsourcing **fee**, plus monitoring the contract, any one-off redundancy, termination or transition costs, and any new IT links." },
        { h: "Over the contract's life", t: "One-off costs fall in year one; savings recur. Compare the totals over the contract period, not one year alone." },
        { h: "Benefits", t: "Access to **specialist skills** and scale; costs that flex with volume; managers free to focus on the **core** business." },
        { h: "Risks", t: "Loss of **control** over quality and timing; dependence on the provider; **confidential** data in other hands; skills lost in-house; price rises on renewal." },
        { h: "People", t: "Staff who lose their jobs or are transferred, and those who remain, may lose **morale**. Plan communication and redeployment." }
      ],
      visual: {
        kind: "scale", title: "In-house or outsource?",
        left: { h: "Keep in-house", t: "Core, confidential, quality-critical work" },
        right: { h: "Outsource", t: "Routine, non-core work a specialist does cheaper" },
        marks: [{ at: 10, h: "Research" }, { at: 35, h: "Customer service" }, { at: 70, h: "Payroll" }, { at: 90, h: "Cleaning" }]
      },
      terms: [
        { t: "Outsourcing fee", d: "The price charged by an outside provider for doing work the business used to do itself." },
        { t: "Contract monitoring cost", d: "The cost of checking that an outside provider does the work as agreed." },
        { t: "Redundancy cost", d: "A one-off payment to staff whose jobs are ended." },
        { t: "Service level agreement", d: "A contract term that sets the standard of service an outside provider must meet." }
      ],
      example: {
        scenario: "Wraymoor Ltd runs its own IT help desk: four staff at $32,000 each, software licences of $11,000 a year (which it can cancel) and $14,000 of apportioned office costs. A provider offers to run the desk for $118,000 a year on a three-year contract. A manager would spend part of her time monitoring the contract, at no extra cost. Redundancy would cost $20,000.",
        steps: [
          "In-house costs saved = 4 x 32,000 + 11,000 = $139,000 a year.",
          "Apportioned office costs stay: ignore them. The manager's time costs nothing extra.",
          "Annual saving = 139,000 - 118,000 = $21,000.",
          "Over three years = 3 x 21,000 = $63,000.",
          "Less one-off redundancy of $20,000 = net saving of $43,000."
        ],
        answer: "Outsourcing saves $43,000 over the contract, so it pays on cost; service quality and data security must still be weighed."
      },
      traps: [
        { wrong: "Outsourcing saves the apportioned overheads.", right: "Shared costs such as rent stay unless they would really stop." },
        { wrong: "Ignore one-off costs.", right: "Redundancy and transition costs count, spread against the savings over the contract." },
        { wrong: "The fee is the whole cost of outsourcing.", right: "Monitoring the provider and managing the change add cost." },
        { wrong: "Outsource anything a provider does cheaper.", right: "Core or confidential work may be worth keeping even at a higher cost." }
      ],
      check: {
        q: "Which of these costs would a business save by outsourcing its payroll?",
        options: ["Its share of head office rent", "The wages of its payroll staff", "The finance director's salary"],
        answer: 1,
        why: "Payroll staff would no longer be needed; rent and the director's salary continue."
      }
    },
    c5d: {
      cap: "Shutdowns and more",
      tldr: "Close only if costs saved beat contribution lost; price one-off work at relevant cost; process further if extra revenue beats extra cost.",
      icon: "arrows",
      points: [
        { h: "Shutdown", t: "Closing a segment loses its **contribution** and saves only its **avoidable fixed costs**. Apportioned costs stay and fall on the rest. Close only if the costs saved exceed the contribution lost." },
        { h: "Shutdown: other issues", t: "Effect on sales of other products, customers and staff; closure costs and redundancy; whether to close **temporarily**, keeping skills and the option to reopen." },
        { h: "One-off contracts", t: "Accept if the price exceeds the **relevant cost**: future, incremental cash flows and opportunity costs. Ignore sunk, committed and non-cash costs such as depreciation, and **notional** costs such as a notional rent for owned premises." },
        { h: "Relevant costs of assets", t: "Using a machine that would otherwise be sold costs the **fall in its sale value**, plus extra running costs. Labour paid anyway is free; overtime and hired labour are not." },
        { h: "Joint products", t: "Joint products come from one process. **Joint costs** are incurred before the **split-off point** whatever is done with each product, so they are irrelevant to further processing." },
        { h: "Further processing", t: "Process further only if the **extra revenue** (value after processing - value at split-off) exceeds the **extra costs** of processing." }
      ],
      visual: {
        kind: "flow", title: "Process further?",
        steps: [
          { h: "Joint process", t: "Joint costs: sunk for this decision" },
          { h: "Split-off point", t: "Each product has a sale value here" },
          { h: "Further processing", t: "Extra costs of processing" },
          { h: "Final sale value", t: "Higher value after processing" },
          { h: "Decide", t: "Extra revenue above extra cost? Process" }
        ]
      },
      terms: [
        { t: "Avoidable fixed cost", d: "A fixed cost that would stop if a segment or activity were closed." },
        { t: "Joint products", d: "Two or more main products made by the same process at the same time." },
        { t: "Split-off point", d: "The point in a joint process at which the joint products become separate." },
        { t: "Joint costs", d: "The costs of a joint process before the split-off point, shared by the joint products." },
        { t: "Further processing decision", d: "The choice between selling a joint product at the split-off point and processing it further first." }
      ],
      example: {
        scenario: "Inchmarrow Ltd's shop division shows revenue of $400,000, variable costs of $260,000, its own fixed costs of $90,000 (all avoidable if it closed) and $70,000 of head office costs apportioned to it. It reports a loss of $20,000.",
        steps: [
          "Contribution = 400,000 - 260,000 = $140,000, lost on closure.",
          "Avoidable fixed costs saved = $90,000.",
          "Head office costs of $70,000 stay and would fall on other divisions.",
          "Change in profit on closure = -140,000 + 90,000 = -$50,000."
        ],
        answer: "Closing the shop division would cut company profit by $50,000, although it reports a loss: keep it open."
      },
      traps: [
        { wrong: "Close any segment that reports a loss.", right: "Check the contribution lost against the costs really saved; apportioned costs stay." },
        { wrong: "Joint costs should be apportioned before deciding on further processing.", right: "Joint costs are the same whatever is decided, so they are irrelevant." },
        { wrong: "Depreciation of a machine used on a contract is a relevant cost.", right: "Depreciation is not a cash flow; the relevant cost is any fall in sale value and extra running cost." },
        { wrong: "Further processing pays if final sale value exceeds processing cost.", right: "Compare the extra revenue over the split-off value with the extra cost." }
      ],
      check: {
        q: "A joint product sells for $5 a kg at split-off, or $8 a kg after further processing costing $2 a kg. Should it be processed further?",
        options: ["Yes: extra revenue $3 exceeds extra cost $2", "No: processing costs money", "Yes: $8 exceeds $2"],
        answer: 0,
        why: "Further processing adds $3 a kg of revenue for $2 a kg of cost, gaining $1 a kg; joint costs are irrelevant."
      }
    }
  },
  questions: [
    // c5a: issues in make-or-buy and outsourcing
    {
      id: "c5a-01", o: "c5a", type: "mc", marks: 2, diff: 1,
      stem: "When comparing the cost of making a component with the cost of buying it in, a business should compare the supplier's price with ________. Which words correctly complete this sentence?",
      options: [
        "the full absorption cost of making it",
        "the relevant cost of making it",
        "the variable cost of making it only",
        "the price competitors pay for it"
      ],
      answer: 1,
      wrong: { 0: "Full cost includes fixed overheads that will be paid whether or not the item is made.", 2: "Avoidable fixed costs and opportunity costs also count, not only variable cost.", 3: "Competitors' costs do not change what this business saves by buying." },
      why: "The relevant cost of making is what the business would save by not making: variable cost, avoidable fixed costs and any opportunity cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5a-02", o: "c5a", type: "mr", marks: 2, diff: 2,
      stem: "Greythorne Ltd is thinking of buying in a component it now makes. Which TWO of the following are risks of buying it in?",
      options: [
        "The supplier may miss delivery dates and hold up production",
        "Greythorne's own skills in making the component may be lost",
        "Greythorne's fixed costs may become more flexible",
        "The supplier may bring specialist expertise",
        "Managers may have more time for the core business"
      ],
      answer: [0, 1],
      wrong: { 2: "Turning fixed costs into variable ones is a benefit of buying in, not a risk.", 3: "Specialist expertise is a benefit of using a supplier.", 4: "More management time for the core business is a benefit." },
      why: "Buying in makes production depend on the supplier's reliability and, over time, removes the in-house ability to make the item, making the change hard to reverse.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5a-03", o: "c5a", type: "mc", marks: 2, diff: 2,
      stem: "Saoirse is finance director of Tullamere Drinks, whose success rests on a secret flavouring recipe. A supplier offers to make the flavouring for 10% less than it costs Tullamere. What is the strongest reason to keep making it?",
      options: [
        "The supplier's price may rise with inflation",
        "Tullamere has already bought the mixing equipment",
        "The recipe could reach competitors",
        "The supplier may be cheaper still next year"
      ],
      answer: 2,
      wrong: { 0: "Price rises are a risk, but the saving is a small matter next to losing the secret.", 1: "Equipment already bought is a sunk cost and is no reason in itself.", 3: "A cheaper supplier would favour buying, not making." },
      why: "The recipe is Tullamere's core competence and competitive advantage. Sharing it with a supplier risks losing it, which outweighs a 10% saving.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5a-04", o: "c5a", type: "match", marks: 2, diff: 2,
      stem: "For each feature, does it favour making in-house or buying in?",
      rows: [
        "The business has spare capacity and staff with nothing to do",
        "The item is routine and a specialist makes it at a large scale",
        "Demand swings widely from month to month",
        "Tight quality control is vital for safety"
      ],
      cols: ["Make", "Buy"],
      answer: [0, 1, 1, 0],
      why: "Spare capacity makes in-house work cheap, and safety-critical quality is best controlled directly. Routine items and swinging demand suit a specialist supplier who can absorb the peaks.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5a-05", o: "c5a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) When a business has spare capacity, the relevant cost of making an item includes the contribution it could earn from other work. (2) Fixed overheads that would continue if an item were bought in are not relevant to the make-or-buy decision. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: with spare capacity no other work is given up, so there is no opportunity cost.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: unavoidable overheads are the same either way." },
      why: "An opportunity cost arises only when capacity is full. Overheads that continue whatever is decided do not affect the choice.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5a-06", o: "c5a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT usually a benefit of outsourcing an activity?",
      options: [
        "Access to a provider's specialist skills",
        "Costs that rise and fall with volume",
        "Closer control over how the work is done",
        "More management time for the core business"
      ],
      answer: 2,
      wrong: { 0: "Providers often have skills and technology the business lacks.", 1: "Paying per unit turns some fixed costs into variable costs.", 3: "Managers no longer run the activity day to day." },
      why: "Outsourcing usually means less direct control: the work is done in another firm's premises under its management, guided only by the contract.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5a-07", o: "c5a", type: "mc", marks: 2, diff: 2,
      stem: "Halbrook Ltd's machine shop is running at full capacity. It is thinking of buying in a bracket so that the freed machine time can make more of its best-selling product. In the make-or-buy comparison, the contribution from the extra best-selling product should be treated as:",
      options: [
        "an opportunity cost of making the bracket",
        "a sunk cost, as the machines are already owned",
        "irrelevant, as it concerns another product",
        "a fixed cost to be apportioned"
      ],
      answer: 0,
      wrong: { 1: "The contribution is a future benefit, not a cost already spent.", 2: "It changes with the decision, so it is relevant even though it is another product.", 3: "It is a contribution given up, not an overhead to share out." },
      why: "With capacity full, making the bracket stops the machines earning that contribution. It is added to the cost of making.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5a-08", o: "c5a", type: "mr", marks: 2, diff: 2,
      stem: "Before agreeing to buy a key component from Ketterby Castings, which TWO checks should Fallowmere Ltd make?",
      options: [
        "Whether Ketterby is financially stable",
        "Whether Ketterby can meet Fallowmere's quality standards",
        "Whether Fallowmere's machines have been fully depreciated",
        "What Fallowmere paid for the component's material last year",
        "How Fallowmere's head office costs are apportioned"
      ],
      answer: [0, 1],
      wrong: { 2: "Book depreciation does not change the decision.", 3: "Last year's material cost is history; future costs matter.", 4: "Apportionment of head office costs does not change with the decision." },
      why: "A supplier that fails financially or cannot meet the standard would disrupt Fallowmere's production. Both are central non-financial checks.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5a-09", o: "c5a", type: "mc", marks: 2, diff: 2,
      stem: "Arjun manages Pellworth Engineering, which has decided to buy in a part it used to make. Six machinists will lose their jobs. Which issue is most likely to affect the staff who remain?",
      options: [
        "The book value of the machines sold",
        "The supplier's delivery charges",
        "The cost of the part's raw material",
        "Lower morale and job fears"
      ],
      answer: 3,
      wrong: { 0: "The book value of machines does not affect remaining staff.", 1: "Delivery charges are a cost issue, not a staff issue.", 2: "Material cost is now the supplier's concern." },
      why: "Redundancies often worry the staff who stay that they will be next, which can cut morale and productivity. Good communication is needed.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5a-10", o: "c5a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about make-or-buy decisions true or false?",
      rows: [
        "Buying in can turn some fixed costs into variable costs.",
        "Once outsourced, an activity can always be brought back quickly and cheaply.",
        "Non-financial factors can outweigh a small cost saving.",
        "A supplier's lower price guarantees that buying in raises profit."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Paying per unit makes costs flex. Skills and equipment once lost are slow to rebuild. Quality, control and risk can outweigh small savings. Avoidable costs and opportunity costs decide the profit effect, not the price alone.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5a-11", o: "c5a", type: "mc", marks: 2, diff: 3,
      stem: "Brennick Ltd buys in a component from the only supplier in its region, after closing its own production line. Two years later the supplier raises its price by 30%. What does this show?",
      options: [
        "The risk of depending on a single supplier",
        "The benefit of a supplier's economies of scale",
        "That the original decision used the wrong costs",
        "That buying in turns variable costs into fixed costs"
      ],
      answer: 0,
      wrong: { 1: "Economies of scale would lower the price, not raise it.", 2: "The original costs may have been right; the risk was in the dependence that followed.", 3: "Buying in tends to turn fixed costs into variable costs, not the reverse." },
      why: "With its own line closed and no other supplier nearby, Brennick has little bargaining power. Dependence on one supplier is a key risk of buying in.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5a-12", o: "c5a", type: "mc", marks: 2, diff: 2,
      stem: "A business has decided that its core competence is product design. Which activity is it most likely to keep in-house?",
      options: [
        "Staff canteen",
        "Delivering finished goods to retailers",
        "Office cleaning",
        "Developing new product designs"
      ],
      answer: 3,
      wrong: { 0: "Catering is routine and non-core.", 1: "Delivery is a support activity many firms outsource to specialists.", 2: "Cleaning is routine and easily bought in." },
      why: "Activities that give competitive advantage should stay in-house; non-core support activities are the natural ones to outsource.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5a-13", o: "c5a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Outsourcing customer data processing raises questions about the confidentiality of that data. (2) A contract with a supplier can set standards for quality and delivery. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: service level agreements set such standards.", 1: "Statement 1 is also correct: data in a provider's hands may be misused or lost.", 3: "Both statements are correct." },
      why: "Data held by a provider is harder to protect, and a well-written contract or service level agreement reduces, though does not remove, quality and delivery risk.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5a-14", o: "c5a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following costs is LEAST likely to be relevant when a business decides whether to make or buy a component?",
      options: [
        "The material used to make the component",
        "The salary of a supervisor who would leave if it were bought",
        "Rent of the whole factory, apportioned to the component",
        "Inspection of components bought in from a supplier"
      ],
      answer: 2,
      wrong: { 0: "Material would no longer be bought if the component were bought in.", 1: "The supervisor's salary is avoided by buying, so it is relevant.", 3: "Inspection is an extra cost of buying in, so it is relevant." },
      why: "The factory rent is paid whatever is decided; an apportioned share of it does not change, so it is not relevant.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5a-15", o: "c5a", type: "mc", marks: 2, diff: 3,
      stem: "Ottiline is reviewing a proposal for Carrowdale Ltd to buy in a component. The figures show a saving of $4,000 a year on a cost of $600,000. The supplier is new and has no track record. What should she advise?",
      options: [
        "Buy in at once: any saving should be taken",
        "Keep making: buying in is always riskier",
        "Weigh the small saving against the supply risk",
        "Buy in, as the decision can easily be reversed"
      ],
      answer: 2,
      wrong: { 0: "A saving under 1% may not justify the risk of an untried supplier.", 1: "Buying in is not always riskier; it depends on the supplier and the item.", 3: "Once in-house capacity is gone, reversing the decision is slow and costly." },
      why: "The saving is under 1% of cost, while an untested supplier could disrupt production. The non-financial risks must be weighed against the figures.",
      rev: ["solve", "fact"]
    },

    // c5b: the cost of making compared with the cost of buying
    {
      id: "c5b-01", o: "c5b", type: "num", marks: 2, diff: 1,
      stem: "Dunvegar Ltd makes 10,000 units a year of a component. Per unit: direct material $6, direct labour $8, variable overhead $2 and absorbed fixed overhead $5. The fixed overhead would continue if the component were bought in. A supplier offers it at $18 a unit. By how much would annual profit fall if Dunvegar bought the component in? Give your answer to the nearest $.",
      answer: { value: 20000, dp: 0, unit: "$" },
      steps: [
        "Relevant cost of making = 6 + 8 + 2 = $16 a unit (the $5 of fixed overhead stays).",
        "Extra cost of buying = 18 - 16 = $2 a unit.",
        "Fall in profit = 10,000 x $2 = $20,000."
      ],
      why: "Only the variable costs are saved by buying in. Against the $21 full cost buying looks cheaper, but the fixed overhead would still be paid.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5b-02", o: "c5b", type: "mc", marks: 2, diff: 2,
      stem: "Mossgarth Ltd makes 8,000 units a year of a part at a variable cost of $15 a unit. If it bought the part in, a supervisor costing $30,000 a year would no longer be needed. A supplier quotes $18 a unit. On cost alone, what should Mossgarth do?",
      options: ["Buy, saving $6,000", "Make, saving $24,000", "Buy, saving $30,000", "Make, saving $6,000"],
      answer: 0,
      wrong: { 1: "This leaves out the supervisor's salary, which buying in would save.", 2: "This counts the salary saved but ignores the extra $3 a unit paid to the supplier.", 3: "The saving is right, but it comes from buying, not making." },
      why: "Making costs 8,000 x 15 + 30,000 = $150,000; buying costs 8,000 x 18 = $144,000. Buying saves $6,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5b-03", o: "c5b", type: "mc", marks: 2, diff: 1,
      stem: "In a make-or-buy decision, which fixed costs are relevant?",
      options: [
        "All fixed production overheads of the factory as a whole",
        "Fixed costs that would be avoided if the item were bought in",
        "Fixed costs apportioned to the item",
        "No fixed costs are ever relevant"
      ],
      answer: 1,
      wrong: { 0: "Most fixed overheads continue whatever is decided.", 2: "An apportionment shares out costs that will be paid anyway.", 3: "Fixed costs that stop if the item is bought in are relevant." },
      why: "A fixed cost is relevant only if the decision changes it: for example a supervisor or a machine lease that would end if the item were bought in.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5b-04", o: "c5b", type: "num", marks: 2, diff: 2,
      stem: "Kilbravie Ltd makes 20,000 units a year of a component at a variable cost of $12 a unit. Buying it in would save $40,000 a year of fixed costs. What is the highest price per unit Kilbravie could pay a supplier without reducing its profit? Give your answer to two decimal places.",
      answer: { value: 14, dp: 2, unit: "$" },
      steps: [
        "Relevant cost of making = 20,000 x 12 + 40,000 = $280,000.",
        "Highest price = 280,000 ÷ 20,000 = $14.00 a unit."
      ],
      why: "Buying saves the variable cost and the avoidable fixed cost, $14 a unit in all. Above $14, buying costs more than it saves.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5b-05", o: "c5b", type: "mc", marks: 2, diff: 3,
      stem: "Tarnside Ltd needs 5,000 units of a component a year. Making them costs $9 a unit in variable costs and uses machine time that is fully booked; the machine time freed by buying in could make another product earning $25,000 of contribution a year. A supplier offers the component at $13. What should Tarnside do?",
      options: [
        "Make, as it saves $20,000",
        "Buy, as it saves $5,000",
        "Make, as it saves $5,000",
        "Buy, as it saves $25,000"
      ],
      answer: 1,
      wrong: { 0: "This ignores the $25,000 of contribution given up by making.", 2: "The saving is $5,000, but from buying, not making.", 3: "This counts the contribution gained but not the extra $4 a unit paid to the supplier." },
      why: "Making costs 5,000 x 9 + 25,000 opportunity cost = $70,000; buying costs 5,000 x 13 = $65,000. Buying saves $5,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5b-06", o: "c5b", type: "mc", marks: 2, diff: 3,
      stem: "Rathvelly Ltd needs two components, P and Q. Skilled labour is scarce, so it cannot make all it needs and must buy some in. Which component should it buy in first?",
      table: { caption: "Rathvelly Ltd: components", head: ["Per unit", "P", "Q"], rows: [["Variable cost of making", "$20", "$15"], ["Price to buy in", "$26", "$18"], ["Skilled labour hours to make", "2", "1.5"]] },
      options: [
        "P, as its buy-in price is higher",
        "Q, as its variable cost is lower",
        "P, as it uses more skilled hours per unit",
        "Q, as it frees hours most cheaply"
      ],
      answer: 3,
      wrong: { 0: "A higher price is a reason not to buy it.", 1: "The variable cost alone ignores the buy-in price and the hours saved.", 2: "P saves more hours per unit, but at $3 extra cost per hour saved against Q's $2." },
      why: "Extra cost of buying per skilled hour saved: P (26 - 20) ÷ 2 = $3; Q (18 - 15) ÷ 1.5 = $2. Buy Q first, as it frees hours most cheaply.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5b-07", o: "c5b", type: "match", marks: 2, diff: 2,
      stem: "Skelmorrow Ltd is deciding whether to buy in a component it makes. Is each cost relevant to the decision?",
      rows: [
        "Material used to make the component",
        "Lease of a machine used only for the component, cancellable at no cost",
        "Absorbed share of the factory's insurance",
        "Depreciation of the factory building"
      ],
      cols: ["Relevant", "Not relevant"],
      answer: [0, 0, 1, 1],
      why: "Material and the cancellable lease would stop if the component were bought in. Insurance and building depreciation continue whatever is decided.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5b-08", o: "c5b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following would make buying in a component more attractive on cost grounds?",
      options: [
        "A supervisor's post would end if the component were bought in",
        "The factory has spare capacity with no other use",
        "Capacity freed could make a product earning extra contribution",
        "The supplier charges extra for delivery and inspection",
        "Fixed overheads absorbed by the component would continue"
      ],
      answer: [0, 2],
      wrong: { 1: "Spare capacity has no other use, so making is cheap and buying less attractive.", 3: "Extra charges raise the cost of buying.", 4: "Continuing overheads are not saved by buying, so they do not help the case." },
      why: "An avoidable fixed cost and an opportunity cost on freed capacity both add to what buying in saves.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5b-09", o: "c5b", type: "num", marks: 2, diff: 3,
      stem: "Corriemuir Ltd needs 1,000 units of component R and 2,000 units of component S next month (data below), and has only 3,800 skilled labour hours. It will buy in whatever it cannot make, in the cheapest way. What is the total cost of meeting its needs? Give your answer to the nearest $.",
      table: { caption: "Corriemuir Ltd: components", head: ["Per unit", "R", "S"], rows: [["Variable cost of making", "$30", "$12"], ["Price to buy in", "$36", "$16"], ["Skilled labour hours to make", "3", "1"]] },
      answer: { value: 56400, dp: 0, unit: "$" },
      steps: [
        "Hours to make everything = 1,000 x 3 + 2,000 x 1 = 5,000; shortage = 1,200 hours.",
        "Extra cost of buying per hour saved: R (36 - 30) ÷ 3 = $2; S (16 - 12) ÷ 1 = $4, so buy R first.",
        "R to buy = 1,200 ÷ 3 = 400 units.",
        "Cost = R made 600 x 30 + R bought 400 x 36 + S made 2,000 x 12.",
        "= 18,000 + 14,400 + 24,000 = $56,400."
      ],
      why: "Buying R frees hours at $2 each against S's $4, though R costs more extra per unit ($6 against $4). Buying 1,200 units of S instead would cost $58,800.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5b-10", o: "c5b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) The highest price worth paying a supplier is the relevant cost of making per unit. (2) If a business has spare capacity, the relevant cost of making an item is usually lower than when capacity is full. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: with full capacity an opportunity cost is added.", 1: "Statement 1 is also correct: above that price, buying costs more than it saves.", 3: "Both statements are correct." },
      why: "Buying saves the relevant cost of making, so that is the most worth paying. With capacity full, making also costs the contribution given up.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5b-11", o: "c5b", type: "num", marks: 2, diff: 2,
      stem: "Applemarsh Ltd uses 6,000 units of a part a year. Making it costs $9 a unit in variable costs, and $10,000 a year of fixed cost would be saved if it were bought in. A supplier quotes $11 a unit. By how much is making cheaper than buying each year? Give your answer to the nearest $.",
      answer: { value: 2000, dp: 0, unit: "$" },
      steps: [
        "Relevant cost of making = 6,000 x 9 + 10,000 = $64,000.",
        "Cost of buying = 6,000 x 11 = $66,000.",
        "Making is cheaper by 66,000 - 64,000 = $2,000."
      ],
      why: "Making costs its variable cost and the avoidable fixed cost; the supplier's total is $2,000 higher.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5b-12", o: "c5b", type: "mc", marks: 2, diff: 3,
      stem: "Lochvarrie Ltd makes 5,000 units a year of a part at a variable cost of $10. Buying in at $13 would end a technician's post costing $20,000 a year, with a one-off redundancy payment of $8,000. Considering the first year only, what is the effect of buying in?",
      options: [
        "Profit falls by $3,000",
        "Profit rises by $5,000",
        "Profit falls by $15,000",
        "Profit rises by $3,000"
      ],
      answer: 0,
      wrong: { 1: "This leaves out the one-off redundancy payment.", 2: "This ignores the technician's salary saved.", 3: "The size is right, but buying costs more in the first year." },
      why: "Make: 50,000 + 20,000 = $70,000. Buy: 65,000 + 8,000 redundancy = $73,000. In year one profit falls by $3,000; later years save $5,000 a year.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5b-13", o: "c5b", type: "mc", marks: 2, diff: 2,
      stem: "Mei Ling, a management accountant at Garrowmere Ltd, is comparing the cost of making a part with a supplier's quote of $7.50. The part's standard cost card shows $8.10, including $1.40 of absorbed fixed overhead that will not change. What should she conclude on cost?",
      options: [
        "Buy: $7.50 is below $8.10",
        "Make: $6.70 is below $7.50",
        "Buy: $7.50 is below $8.10 less half the overhead",
        "Make: $8.10 includes a profit margin"
      ],
      answer: 1,
      wrong: { 0: "This compares with full cost, which includes overhead that stays.", 2: "None of the overhead is saved, so none of it should be counted.", 3: "A standard cost card shows cost, not profit." },
      why: "The relevant cost of making is 8.10 - 1.40 = $6.70 a unit, below the $7.50 quote, so making is cheaper.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5b-14", o: "c5b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a relevant cost of buying in a component instead of making it?",
      options: [
        "The supplier's price",
        "Delivery charges on the bought-in units",
        "Inspection of the bought-in units",
        "Overhead that continues either way"
      ],
      answer: 3,
      wrong: { 0: "The price is the main cost of buying.", 1: "Delivery is paid only if the component is bought in.", 2: "Inspection arises only from buying in." },
      why: "Overhead that continues whatever is decided is the same in both cases, so it does not affect the comparison.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5b-15", o: "c5b", type: "match", marks: 2, diff: 3,
      stem: "Quinmore Ltd has spare capacity and no other use for it. On cost alone, should it make or buy each component? (Avoidable fixed cost is what buying in would save, per unit.)",
      table: { caption: "Quinmore Ltd: per unit", head: ["Component", "Variable cost", "Avoidable fixed cost", "Unavoidable fixed cost", "Buy-in price"], rows: [["A", "$8", "$2", "$0", "$9.50"], ["B", "$12", "$0", "$3", "$14"], ["C", "$5", "$0", "$3", "$6.50"], ["D", "$20", "$4", "$1", "$23"]] },
      rows: ["Component A", "Component B", "Component C", "Component D"],
      cols: ["Make", "Buy"],
      answer: [1, 0, 0, 1],
      why: "Relevant cost of making: A $10 > $9.50, buy; B $12 < $14, make; C $5 < $6.50, make; D $24 > $23, buy. Unavoidable fixed cost is ignored.",
      rev: ["solve", "fact"]
    },

    // c5c: in-house or outsourced
    {
      id: "c5c-01", o: "c5c", type: "num", marks: 2, diff: 1,
      stem: "Bellamont Ltd runs its own payroll with three staff costing $28,000 each a year and a software licence of $6,000 a year, which it could cancel. $9,000 of office costs are apportioned to payroll and would not change. A bureau offers to run the payroll for $70,000 a year, and an existing manager would oversee it at no extra cost. How much a year would outsourcing save? Give your answer to the nearest $.",
      answer: { value: 20000, dp: 0, unit: "$" },
      steps: [
        "Costs saved = 3 x 28,000 + 6,000 = $90,000 (the apportioned $9,000 stays).",
        "Cost of outsourcing = $70,000.",
        "Annual saving = 90,000 - 70,000 = $20,000."
      ],
      why: "Only the in-house costs that would stop are saved. Apportioned office costs continue, and the manager's time adds no cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5c-02", o: "c5c", type: "mc", marks: 2, diff: 2,
      stem: "Outsourcing Dorrington Ltd's IT help desk would save $26,000 a year of running costs, but the help desk staff would receive one-off redundancy payments totalling $19,000 in the first year. What is the net saving in the first year?",
      options: ["$45,000", "$26,000", "$7,000", "$19,000"],
      answer: 2,
      wrong: { 0: "Redundancy is a cost of outsourcing, so it is deducted, not added.", 1: "This ignores the redundancy payments.", 3: "This is the redundancy cost, not the net saving." },
      why: "The one-off redundancy cost falls in the first year: 26,000 - 19,000 = $7,000. Later years save the full $26,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "c5c-03", o: "c5c", type: "mr", marks: 2, diff: 2,
      stem: "Wychcombe Council is considering outsourcing its housing repairs service. Which TWO of the following are risks it should weigh?",
      options: [
        "The contractor may cut corners on quality to protect its margin",
        "The council may lose the in-house skills to take the service back",
        "The contractor's specialist equipment may lower costs",
        "Repair costs may become easier to forecast under a fixed-fee contract",
        "Council managers may have more time for strategy"
      ],
      answer: [0, 1],
      wrong: { 2: "Specialist equipment is a benefit, not a risk.", 3: "Easier forecasting is a benefit of a fixed-fee contract.", 4: "More management time is a benefit." },
      why: "A contractor paid a fixed fee may cut quality, and once the council's own team is gone, taking the service back is slow and expensive.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5c-04", o: "c5c", type: "match", marks: 2, diff: 2,
      stem: "Is each of the following an advantage of keeping an activity in-house or of outsourcing it?",
      rows: [
        "Direct control over the quality of the work",
        "Access to a specialist's economies of scale",
        "Confidential data stays within the business",
        "Costs vary with the amount of work done"
      ],
      cols: ["In-house", "Outsourcing"],
      answer: [0, 1, 0, 1],
      why: "Keeping work in-house keeps control and confidentiality; outsourcing brings a specialist's scale and turns fixed costs into costs that flex with volume.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5c-05", o: "c5c", type: "mc", marks: 2, diff: 2,
      stem: "Ravello is chief executive of Tidewell Ltd, whose reputation rests on its expert customer advice line. A call-centre firm offers to run the advice line for 15% less than it costs now. What is the main reason to be cautious?",
      options: [
        "The call-centre firm's prices may fall later",
        "Outsourcing always raises costs in the long run",
        "The cost saving is too large to be believed",
        "The advice line is core to its reputation"
      ],
      answer: 3,
      wrong: { 0: "Falling prices would make outsourcing more attractive, not less.", 1: "Outsourcing does not always raise costs; it depends on the contract and provider.", 2: "A 15% saving is quite plausible from a specialist with scale." },
      why: "The advice line is what sets Tidewell apart. Handing it to a firm without that expertise risks the service quality on which its reputation rests.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5c-06", o: "c5c", type: "num", marks: 2, diff: 2,
      stem: "Hartsgrove Hospital employs six cleaners at $19,000 a year each and spends $8,000 a year on cleaning materials. A contractor would do the work, supplying its own materials, for $105,000 a year. The cleaning supervisor, paid $32,000, would stay on doing other duties at the same salary. How much a year would outsourcing save? Give your answer to the nearest $.",
      answer: { value: 17000, dp: 0, unit: "$" },
      steps: [
        "Costs saved = 6 x 19,000 + 8,000 = $122,000.",
        "The supervisor stays on the same salary: no saving.",
        "Saving = 122,000 - 105,000 = $17,000."
      ],
      why: "The supervisor's salary is paid in either case, so it is not relevant; the saving is the cleaners' pay and materials less the fee.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5c-07", o: "c5c", type: "mc", marks: 2, diff: 2,
      stem: "A business compares the in-house cost of its IT support with an outsourcing fee. Which cost is most often left out of such comparisons by mistake?",
      options: [
        "The salaries of the IT support staff",
        "Monitoring the provider's performance",
        "The licences for the help desk software",
        "The hardware used only by the IT support team"
      ],
      answer: 1,
      wrong: { 0: "Staff salaries are the obvious cost saved and are rarely forgotten.", 2: "Licences for the in-house desk are a clear cost saved.", 3: "Dedicated hardware is a visible in-house cost." },
      why: "Managing a contract takes staff time: checking service levels, handling disputes and renewing the contract. It is a real cost of outsourcing.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5c-08", o: "c5c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) A service level agreement removes all risk that an outsourced service will be poor. (2) Outsourcing may turn some fixed costs into variable costs. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: an agreement reduces the risk and gives remedies, but cannot remove it.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: a fee per unit of work flexes with volume." },
      why: "Contracts set standards and penalties, but the provider can still fail. Paying for work done, instead of keeping a team, makes costs vary with volume.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5c-09", o: "c5c", type: "mc", marks: 2, diff: 1,
      stem: "Which activity of a pharmaceutical company is LEAST suitable for outsourcing?",
      options: [
        "Cleaning its offices",
        "Running its staff canteen",
        "Processing its monthly payroll for staff",
        "Research on its next new drug"
      ],
      answer: 3,
      wrong: { 0: "Cleaning is routine and non-core.", 1: "Catering is a routine support activity.", 2: "Payroll is routine and widely outsourced." },
      why: "Drug research is core, confidential and the source of future advantage; it should stay under the company's control.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5c-10", o: "c5c", type: "num", marks: 2, diff: 2,
      stem: "Stannard Ltd's in-house training unit has avoidable costs of $150,000 a year. If it outsourced training, monitoring the provider would cost $12,000 a year. What is the highest annual fee Stannard could pay a provider without being worse off? Give your answer to the nearest $.",
      answer: { value: 138000, dp: 0, unit: "$" },
      steps: [
        "Costs saved = $150,000.",
        "Extra cost of outsourcing besides the fee = $12,000.",
        "Highest fee = 150,000 - 12,000 = $138,000."
      ],
      why: "The fee plus the monitoring cost must not exceed the costs saved, so the fee can be at most $138,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5c-11", o: "c5c", type: "mc", marks: 2, diff: 2,
      stem: "Lukas is HR director at Merrowvale Foods, which plans to outsource its warehouse. The 40 warehouse staff will move to the contractor. Which action best reduces the human risks of the change?",
      options: [
        "Announcing the change only after the contract is signed",
        "Choosing the contractor on price alone",
        "Cutting the pay of staff who stay to fund redundancies",
        "Consulting staff early and openly"
      ],
      answer: 3,
      wrong: { 0: "Late news breeds rumour and distrust among those who move and those who stay.", 1: "Price alone ignores how the contractor treats transferred staff and service quality.", 2: "Pay cuts would damage morale further." },
      why: "Outsourcing unsettles staff. Early, honest consultation keeps morale and goodwill and reduces disruption during the handover.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5c-12", o: "c5c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about outsourcing true or false?",
      rows: [
        "Apportioned head office costs are saved when an activity is outsourced.",
        "One-off redundancy costs are relevant to the decision.",
        "The provider's fee may rise when the contract is renewed.",
        "Outsourcing always improves the quality of a service."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Apportioned costs usually continue. Redundancy is caused by the decision. Renewal prices can rise once the business depends on the provider. Quality may rise or fall.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5c-13", o: "c5c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT an advantage of outsourcing a non-core activity?",
      options: [
        "Management can focus on the core business",
        "The provider may offer skills the business lacks",
        "The business keeps full day-to-day control",
        "Fixed costs may become variable"
      ],
      answer: 2,
      wrong: { 0: "Freeing management time is a main reason to outsource.", 1: "Specialist skills are a common benefit.", 3: "Paying per unit of work makes costs flex with volume." },
      why: "Outsourcing hands day-to-day control to the provider; the business keeps only the control the contract gives it.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5c-14", o: "c5c", type: "mc", marks: 2, diff: 2,
      stem: "Outsourcing an activity is most likely to suit a business when the activity is ________. Which words correctly complete this sentence?",
      options: [
        "routine and done more cheaply by specialists",
        "the main source of its competitive advantage",
        "highly confidential and hard to specify",
        "done by staff with spare time and no other work"
      ],
      answer: 0,
      wrong: { 1: "Core activities that give advantage are best kept in-house.", 2: "Confidential, hard-to-specify work is hard to contract out safely.", 3: "Staff with spare time can do the work at little extra cost in-house." },
      why: "Routine, easily specified activities that specialists do at scale are the classic candidates for outsourcing.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5c-15", o: "c5c", type: "num", marks: 2, diff: 3,
      stem: "Cardavon Ltd could outsource its fleet maintenance on a three-year contract at $80,000 a year. In-house costs that would stop are $95,000 a year. Ending its workshop lease early would cost a one-off $20,000. Over the three years, what is the total saving from outsourcing? Give your answer to the nearest $.",
      answer: { value: 25000, dp: 0, unit: "$" },
      steps: [
        "Annual saving = 95,000 - 80,000 = $15,000.",
        "Three years = 3 x 15,000 = $45,000.",
        "Less the one-off lease cost = 45,000 - 20,000 = $25,000."
      ],
      why: "Recurring savings are compared over the contract's life against the one-off cost of the change.",
      rev: ["solve", "fact"]
    },

    // c5d: shutdown, one-off contracts and further processing
    {
      id: "c5d-01", o: "c5d", type: "num", marks: 2, diff: 2,
      stem: "Ferncastle Ltd's garden division reports the results below. Its own fixed costs would all stop if it closed; head office costs would stay and be charged to other divisions. By how much would company profit fall if the division closed? Give your answer to the nearest $.",
      table: { caption: "Ferncastle Ltd: garden division", head: ["Item", "$"], rows: [["Revenue", "520,000"], ["Variable costs", "(350,000)"], ["Division's own fixed costs", "(135,000)"], ["Head office costs apportioned", "(80,000)"], ["Reported loss", "(45,000)"]] },
      answer: { value: 35000, dp: 0, unit: "$" },
      steps: [
        "Contribution lost = 520,000 - 350,000 = $170,000.",
        "Fixed costs saved = $135,000; apportioned head office costs stay.",
        "Change in profit = -170,000 + 135,000 = -$35,000: a fall of $35,000."
      ],
      why: "The division earns $35,000 more contribution than its own avoidable costs. Its reported loss comes from the apportioned head office costs, which closure would not save.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5d-02", o: "c5d", type: "mc", marks: 2, diff: 1,
      stem: "On financial grounds alone, a business should close a segment if ________. Which words correctly complete this sentence?",
      options: [
        "it reports a loss once apportioned head office overheads are charged",
        "its avoidable fixed costs exceed its contribution",
        "its revenue is falling",
        "its contribution is positive"
      ],
      answer: 1,
      wrong: { 0: "A loss after apportioned overheads may still hide a positive net contribution to the company.", 2: "Falling revenue alone does not show whether closing would raise profit.", 3: "A positive contribution may still be smaller than the costs closure saves." },
      why: "Closure gives up the segment's contribution and saves its avoidable fixed costs. It raises profit only if the saving is the larger.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5d-03", o: "c5d", type: "num", marks: 2, diff: 2,
      stem: "A joint process gives Kinlarra Chemicals 5,000 kg of product X a month, which sells for $4 a kg at the split-off point. Processing it further would cost $1.50 a kg plus $6,000 a month of extra fixed cost, and the processed product would sell for $6 a kg. By how much would monthly profit fall if Kinlarra processed X further? Give your answer to the nearest $.",
      answer: { value: 3500, dp: 0, unit: "$" },
      steps: [
        "Extra revenue = 5,000 x (6 - 4) = $10,000.",
        "Extra costs = 5,000 x 1.50 + 6,000 = $13,500.",
        "Change in profit = 10,000 - 13,500 = -$3,500: a fall of $3,500."
      ],
      why: "Further processing adds $10,000 of revenue for $13,500 of extra cost, so X should be sold at the split-off point.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5d-04", o: "c5d", type: "mc", marks: 2, diff: 2,
      stem: "When deciding whether to process a joint product further, how should the joint costs of the common process be treated?",
      options: [
        "Apportioned by sales value, then deducted",
        "Apportioned by physical units, then deducted",
        "Added to the further processing cost",
        "Ignored, as they arise either way"
      ],
      answer: 3,
      wrong: { 0: "Any apportionment shares out a cost that does not change with the decision.", 1: "The basis of apportionment does not matter: the joint costs are the same either way.", 2: "Joint costs arise before the split-off point, not in further processing." },
      why: "Joint costs are incurred before the split-off point whether or not a product is processed further, so they are not relevant to that decision.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5d-05", o: "c5d", type: "mc", marks: 2, diff: 2,
      stem: "A one-off contract needs 200 labour hours. Staff are paid $14 an hour on a fixed weekly contract and have 120 spare hours that would otherwise be idle. The other hours would be worked as overtime at time and a half. What is the relevant labour cost of the contract?",
      options: ["$1,680", "$2,800", "$1,120", "$560"],
      answer: 0,
      wrong: { 1: "This charges all 200 hours at the basic rate, though 120 are paid anyway.", 2: "This charges the 80 overtime hours at the basic rate, not time and a half.", 3: "This charges only the overtime premium; the whole overtime payment is extra." },
      why: "The 120 idle hours cost nothing extra. The other 80 hours are paid only because of the contract: 80 x $21 = $1,680.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5d-06", o: "c5d", type: "mr", marks: 2, diff: 2,
      stem: "Lanrigg Ltd's figures show that closing its repairs division would raise profit slightly. Which TWO of the following could still be good reasons to keep it open?",
      options: [
        "Customers buy Lanrigg's products because repairs are offered",
        "The division's apportioned overheads are high",
        "Demand for repairs is expected to grow strongly next year",
        "The division's equipment has been fully depreciated",
        "The division reports a loss after head office costs"
      ],
      answer: [0, 2],
      wrong: { 1: "High apportioned overheads make the division look worse but stay whatever is decided.", 3: "Depreciation already charged is irrelevant to the decision.", 4: "A reported loss is the reason closure was suggested, not a reason to keep it." },
      why: "Repairs may support sales of other products, and growing demand may make the division profitable soon. Both are wider factors beyond the short-term figures.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5d-07", o: "c5d", type: "match", marks: 2, diff: 2,
      stem: "Branxmoor Ltd is deciding whether to close its north depot. Is each item relevant to the decision?",
      rows: [
        "Rent of the depot, which ends if it closes",
        "Head office costs apportioned to the depot",
        "Contribution from customers served only by the depot",
        "Depreciation of the depot's vans, which would be moved to other depots"
      ],
      cols: ["Relevant", "Not relevant"],
      answer: [0, 1, 0, 1],
      why: "The rent saved and the contribution lost change with closure. Head office costs stay, and van depreciation continues, as the vans are kept and moved.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5d-08", o: "c5d", type: "num", marks: 2, diff: 3,
      stem: "Ellisford Ltd is offered $5,500 for a one-off job. It needs new material costing $3,000 and 400 kg of a material in inventory that is used regularly (bought at $2 a kg, now $2.50 a kg). A machine would be hired for $800. A salaried supervisor would oversee the job within her normal hours. Depreciation of $300 on existing equipment would be charged to the job. By how much would accepting the job raise profit? Give your answer to the nearest $.",
      answer: { value: 700, dp: 0, unit: "$" },
      steps: [
        "New material = $3,000.",
        "Material in regular use, at replacement cost: 400 x $2.50 = $1,000.",
        "Machine hire = $800. Supervisor: no extra cost. Depreciation: not a cash flow, ignore.",
        "Relevant cost = 3,000 + 1,000 + 800 = $4,800.",
        "Gain = 5,500 - 4,800 = $700."
      ],
      why: "Only future cash flows caused by the job count: replacement cost for regularly used material, the hire charge and new material.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5d-09", o: "c5d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) A segment with a positive contribution should never be closed. (2) If a business closes a segment, the overheads apportioned to it will fall on the remaining segments. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: closure pays if the avoidable fixed costs exceed the contribution.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: shared costs are not saved, so others carry them." },
      why: "A positive contribution may be outweighed by large avoidable fixed costs, so statement 1 is too strong. Apportioned costs remain and are shared by the rest.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5d-10", o: "c5d", type: "num", marks: 2, diff: 1,
      stem: "Product Y is a joint product. Marrisfield Ltd gets 8,000 litres of Y a month, which sells for $2.20 a litre at the split-off point. Further processing would cost $0.90 a litre, and processed Y would sell for $3.50 a litre. By how much would monthly profit rise if Y were processed further? Give your answer to the nearest $.",
      answer: { value: 3200, dp: 0, unit: "$" },
      steps: [
        "Extra revenue per litre = 3.50 - 2.20 = $1.30.",
        "Gain per litre = 1.30 - 0.90 = $0.40.",
        "Monthly gain = 8,000 x 0.40 = $3,200."
      ],
      why: "Further processing pays because the extra revenue ($1.30 a litre) exceeds the extra cost ($0.90 a litre). Joint costs are irrelevant.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5d-11", o: "c5d", type: "mc", marks: 2, diff: 2,
      stem: "Hannelore runs Galtrigg Ski Hire, whose shop makes a loss each summer. She is considering closing it for the summer only. Which cost is most relevant to that choice?",
      options: [
        "The shop's annual depreciation charge",
        "The costs of closing and reopening",
        "Head office costs charged to the shop for the year",
        "The price paid for the shop's skis two years ago"
      ],
      answer: 1,
      wrong: { 0: "Depreciation is not a cash flow and does not change with a temporary closure.", 2: "Apportioned head office costs continue whether or not the shop opens.", 3: "The price paid for the skis is sunk." },
      why: "A temporary shutdown saves summer running costs but adds the costs of shutting down and starting up again; both must be weighed against the contribution lost.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5d-12", o: "c5d", type: "mc", marks: 2, diff: 3,
      stem: "Tevenbank Ltd apportions the joint costs of a process between products A and B by sales value. It changes to apportioning them by weight. What is the effect on the decision whether to process product A further?",
      options: [
        "None: joint costs are irrelevant to that decision",
        "A should now be processed further if it carries less joint cost",
        "A should no longer be processed if it carries more joint cost",
        "The decision depends on which method gives A a profit"
      ],
      answer: 0,
      wrong: { 1: "The share of joint cost does not change the extra revenue or extra cost of processing.", 2: "Carrying more joint cost on paper does not make processing A any less worthwhile.", 3: "Reported product profit depends on the method, but the decision does not." },
      why: "The method changes each product's reported profit, but the joint costs are the same in total and are incurred anyway, so the decision is unchanged.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5d-13", o: "c5d", type: "mc", marks: 2, diff: 3,
      stem: "A one-off contract would use a machine that is no longer needed for other work. It could be sold now for $5,000, or for $3,500 after the contract ends. Its book value is $4,000 and annual depreciation $2,000. What is the relevant cost of using the machine?",
      options: ["$1,500", "$5,000", "$4,000", "$2,000"],
      answer: 0,
      wrong: { 1: "This is the whole sale value now; the business still gets $3,500 later.", 2: "Book value is an accounting figure, not a cash flow.", 3: "Depreciation is not a cash flow." },
      why: "Using the machine means selling it later for $3,500 instead of now for $5,000: the fall in sale value of $1,500 is the relevant cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5d-14", o: "c5d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about short-term decisions true or false?",
      rows: [
        "Notional costs, such as notional rent of owned premises, are relevant costs.",
        "A cost already committed under a contract is not relevant.",
        "Joint costs should be included in a further processing decision.",
        "Labour paid anyway with idle time has a relevant cost of nil."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 1, 0],
      why: "Notional costs involve no cash and are ignored. Committed costs will be paid anyway. Joint costs are incurred before the split-off point whatever is decided. Idle paid labour costs nothing extra.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5d-15", o: "c5d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT relevant to a decision on whether to accept a one-off contract?",
      options: [
        "Overtime paid to complete the contract",
        "A specialist tool bought only for the contract",
        "Contribution lost on work displaced by the contract",
        "A market research study already paid for"
      ],
      answer: 3,
      wrong: { 0: "Overtime is an extra cash cost caused by the contract.", 1: "The tool is bought only because of the contract.", 2: "Lost contribution is an opportunity cost of the contract." },
      why: "Research already paid for is a sunk cost: it cannot be recovered whatever is decided, so it is ignored.",
      rev: ["solve", "fact"]
    },
,
    {
      id: "c5a-16", o: "c5a", type: "match", marks: 2, diff: 2,
      stem: "Vexley Instruments Co makes precision sensors and is deciding whether to buy in the circuit boards it now makes itself. A supplier in another country has quoted a price below Vexley's variable cost of making the boards. Gareth, the production director, has listed issues for the board meeting. Would each of the following be a valid reason for Vexley to hesitate before buying in, even at that price?",
      rows: [
        "The boards carry Vexley's own design, which could reach competitors through the supplier.",
        "Late deliveries from the supplier would stop sensor production.",
        "Once the in-house staff and equipment have gone, making the boards again would be slow and costly.",
        "The supplier's quality may not meet the standard Vexley's customers expect."
      ],
      cols: ["Yes", "No"],
      answer: [0, 0, 0, 0],
      why: "All four are valid. Confidentiality, reliability of supply, the difficulty of reversing the decision and quality control are the main non-financial issues in a make-or-buy decision, and may outweigh a lower price.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5b-16", o: "c5b", type: "num", marks: 2, diff: 2,
      stem: "Torrance Bikes Co makes 8,000 saddles a year for its own bicycles. The cost card shows a variable cost of $21 a saddle and absorbed fixed overhead of $9 a saddle. Of the fixed overhead, $40,000 a year is a supervisor who would leave if saddles were bought in; the rest would continue. Buying in would also free floor space that could be let to a neighbouring firm for $16,000 a year. What is the highest price per saddle Torrance could pay a supplier without reducing its profit? Give your answer to two decimal places.",
      answer: { value: 28, dp: 2, unit: "$" },
      steps: [
        "Variable cost saved = 8,000 × $21 = $168,000.",
        "Avoidable fixed cost = $40,000; rent that buying in makes possible = $16,000.",
        "Total gained by buying in = $168,000 + $40,000 + $16,000 = $224,000.",
        "Highest price = $224,000 ÷ 8,000 = $28.00."
      ],
      why: "The relevant cost of making is the variable cost, the fixed cost that would stop and the rent given up by keeping the space. Any price up to that, per unit, leaves profit no lower.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5d-16", o: "c5d", type: "mc", marks: 2, diff: 2,
      stem: "Brackley Garden Centres Co runs three centres. Its report shows the Westway centre making a loss of $30,000 a year: contribution $380,000, less fixed costs specific to Westway of $250,000 and a share of head office costs of $160,000. If Westway closed, $190,000 of its specific fixed costs would stop; the rest are a lease that runs for ten more years. About a tenth of Westway's customers would then shop at the other centres, adding $30,000 of contribution there. What would be the effect on Brackley's annual profit of closing Westway?",
      options: ["Profit falls by $160,000", "Profit rises by $30,000", "Profit falls by $100,000", "Profit falls by $190,000"],
      answer: 0,
      wrong: { 1: "This assumes the reported loss disappears, but head office costs and the lease continue.", 2: "This saves all $250,000 of specific costs, but the $60,000 lease must still be paid.", 3: "This leaves out the $30,000 of contribution moving to the other centres." },
      why: "Closing loses $380,000 of contribution, saves $190,000 of avoidable fixed costs and gains $30,000 elsewhere: −380,000 + 190,000 + 30,000 = −$160,000. Head office costs are shared, not saved.",
      rev: ["solve", "fact"]
    },
    {
      id: "c5d-17", o: "c5d", type: "mc", marks: 2, diff: 3,
      stem: "Calder Dairies Co's joint process costs $40,000 a week and produces skimmed milk and 20,000 litres of cream. Cream can be sold at the split-off point for $1.50 a litre, or churned into butter: 20,000 litres of cream make 9,000 kg of butter, which sells for $5.20 a kg. Churning costs $0.80 per litre of cream, plus $6,000 a week for a churn and staff used only for butter. What would be the effect on weekly profit of churning all the cream into butter?",
      options: ["A rise of $800", "A rise of $16,800", "A fall of $5,200", "A fall of $45,200"],
      answer: 2,
      wrong: { 0: "This leaves out the $6,000 of fixed costs that churning would cause.", 1: "This is the extra revenue only, before the costs of churning.", 3: "This also deducts the joint costs, which are paid whatever is done with the cream." },
      why: "Extra revenue = 9,000 × $5.20 − 20,000 × $1.50 = $46,800 − $30,000 = $16,800. Extra costs = 20,000 × $0.80 + $6,000 = $22,000. Profit falls by $5,200; joint costs are irrelevant.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: [
    {
      id: "mtq-c5-01", area: "c", o: ["c5a", "c5b"],
      scenario: "Pollardine Ltd makes bicycles and also makes 20,000 units a year of component G, a gear hub, for its own use. Its cost card for G is below. Of the $120,000 of fixed overhead absorbed by G each year, $60,000 (a supervisor and the lease of a machine used only for G) would stop if G were bought in; the rest is factory overhead that would continue. Gearwell Ltd, a specialist supplier, has offered to supply G at $16.50 a unit on a two-year contract. Pollardine's production director, Imogen, notes that Gearwell has supplied other firms for many years, but that two of its customers complained of late deliveries last winter. If G were bought in, the floor space it uses could be let to another business for $15,000 a year.",
      table: { caption: "Pollardine Ltd: component G, cost per unit", head: ["Item", "$"], rows: [["Direct material", "7.00"], ["Direct labour", "5.00"], ["Variable overhead", "2.00"], ["Fixed overhead absorbed", "6.00"], ["Full cost", "20.00"]] },
      items: [
        {
          id: "mtq-c5-01-1", type: "num", marks: 2, diff: 2,
          stem: "What is the relevant cost to Pollardine of making 20,000 units of G for a year, ignoring the floor space? Give your answer to the nearest $.",
          answer: { value: 340000, dp: 0, unit: "$" },
          steps: [
            "Variable cost = 20,000 x (7 + 5 + 2) = $280,000.",
            "Avoidable fixed overhead = $60,000; the other $60,000 continues.",
            "Relevant cost of making = 280,000 + 60,000 = $340,000."
          ],
          why: "The relevant cost of making is what buying in would save: the variable costs and the fixed costs that would stop.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c5-01-2", type: "mc", marks: 2, diff: 2,
          stem: "Ignoring the floor space, what would be the effect on Pollardine's annual profit of buying G from Gearwell?",
          options: ["A $10,000 increase", "A $50,000 decrease", "A $70,000 increase", "A $10,000 decrease"],
          answer: 0,
          wrong: { 1: "This compares the price with variable cost only, ignoring the $60,000 of fixed overhead saved.", 2: "This compares the price with full cost, as if all $120,000 of overhead were saved.", 3: "The size is right but the direction is wrong: buying costs $330,000 against $340,000." },
          why: "Buying costs 20,000 x $16.50 = $330,000 against a relevant cost of making of $340,000, so profit rises by $10,000.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c5-01-3", type: "num", marks: 2, diff: 2,
          stem: "Ignoring the floor space, what is the highest price per unit Pollardine could pay for G without reducing its profit? Give your answer to two decimal places.",
          answer: { value: 17, dp: 2, unit: "$" },
          steps: [
            "Relevant cost of making = $340,000 for 20,000 units.",
            "Highest price = 340,000 ÷ 20,000 = $17.00."
          ],
          why: "Per unit, buying saves $14 of variable cost and $3 of avoidable fixed overhead, so any price up to $17.00 leaves profit no lower.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c5-01-4", type: "mc", marks: 2, diff: 3,
          stem: "If the floor space freed by buying in G is let for $15,000 a year, what is the total annual gain from buying G from Gearwell?",
          options: ["$15,000", "$5,000", "$25,000", "$85,000"],
          answer: 2,
          wrong: { 0: "This counts the rent only, leaving out the $10,000 saved on making G.", 1: "This deducts the rent instead of adding it.", 3: "This adds the rent to a saving worked against full cost ($70,000)." },
          why: "The rent is an extra benefit of buying in (an opportunity cost of making): $10,000 saving + $15,000 rent = $25,000.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c5-01-5", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO of the following non-financial issues should Imogen weigh most before Pollardine buys G from Gearwell?",
          options: [
            "Gearwell's record of late deliveries to other customers",
            "The colour of Gearwell's delivery vans",
            "What happens to G's supply and price when the two-year contract ends",
            "The depreciation already charged on Pollardine's factory",
            "The share of factory overhead absorbed by G"
          ],
          answer: [0, 2],
          wrong: { 1: "Van colour has no bearing on the decision.", 3: "Past depreciation is not a future cash flow or a non-financial risk.", 4: "Absorbed factory overhead continues either way and is a cost figure, not a non-financial issue." },
          why: "Late deliveries would stop bicycle production, and after two years Pollardine may depend on Gearwell with no in-house capacity, facing price rises on renewal.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ],
  cr: [
    {
      id: "cr-c5-01", area: "c", o: ["c5a", "c5b", "c3b"],
      scenario: "Corvane Co makes industrial pumps. It has always made the four components J, K, L and M that go into its pumps, and every component is machined on its CNC machining centre. Next year's sales plan needs the quantities of components shown in the table. The machining centre will be available for only 25,000 hours next year, because one of its machines must be rebuilt, and no extra machine time can be bought in. Any components that cannot be made must be bought from outside suppliers; their prices, which include delivery, are in the table. Fixed overheads are absorbed at $6 per machine hour; they total $210,000 a year and will not change whatever Corvane decides. Corvane must meet the full demand for every component. Two suppliers have quoted. Fenwick Ltd would supply J and L: it is a new business that has not supplied Corvane before, but its prices are low. Darrow Ltd would supply K and M: it is an established supplier to the pump industry, but it also supplies two of Corvane's competitors. Component L is a precision bearing used in Corvane's premium pump, whose reputation rests on its reliability in hard conditions. Corvane's production director, Esme, is worried that once components are bought in, the skills to make them may be lost. A trainee has suggested buying in every component whose supplier price is below its full cost per unit.",
      table: { caption: "Corvane Co: components for next year", head: ["Per unit", "J", "K", "L", "M"], rows: [["Demand (units)", "4,000", "6,000", "3,000", "5,000"], ["Direct material ($)", "12.00", "8.00", "22.00", "6.00"], ["Direct labour ($)", "8.00", "7.00", "12.00", "6.00"], ["Variable overhead ($)", "4.00", "3.00", "6.00", "3.00"], ["Fixed overhead ($)", "12.00", "12.00", "18.00", "9.00"], ["Full cost ($)", "36.00", "30.00", "58.00", "24.00"], ["Supplier price ($)", "30.00", "26.00", "46.00", "27.00"], ["Machine hours", "2.0", "2.0", "3.0", "1.5"]] },
      items: [
        {
          id: "cr-c5-01-1", type: "fill", marks: 14, diff: 3, unit: "Corvane Co",
          stem: "Complete the schedule showing which components Corvane should make and which it should buy in to meet next year's demand at the lowest cost. Give the extra cost per machine hour saved to two decimal places, units as whole numbers and costs to the nearest $. Enter 0 where none.",
          lines: [
            { t: "Extra cost of buying per machine hour saved ($)", head: true },
            { t: "J", gap: { value: 3, dp: 2 } },
            { t: "K", gap: { value: 4, dp: 2 } },
            { t: "L", gap: { value: 2, dp: 2 } },
            { t: "M", gap: { value: 8, dp: 2 } },
            { t: "Units to make", head: true },
            { t: "J", gap: { value: 2750, dp: 0 } },
            { t: "K", gap: { value: 6000, dp: 0 } },
            { t: "L", gap: { value: 0, dp: 0 } },
            { t: "M", gap: { value: 5000, dp: 0 } },
            { t: "Units to buy", head: true },
            { t: "J", gap: { value: 1250, dp: 0 } },
            { t: "K", gap: { value: 0, dp: 0 } },
            { t: "L", gap: { value: 3000, dp: 0 } },
            { t: "M", gap: { value: 0, dp: 0 } },
            { t: "Costs ($)", head: true },
            { t: "Variable cost of components made", gap: { value: 249000, dp: 0 } },
            { t: "Cost of components bought", gap: { value: 175500, dp: 0 } },
            { t: "Total relevant cost of meeting demand (excluding the fixed overheads, which do not change)", gap: { value: 424500, dp: 0 }, total: true }
          ],
          steps: [
            "Variable cost to make: J 12 + 8 + 4 = $24; K 8 + 7 + 3 = $18; L 22 + 12 + 6 = $40; M 6 + 6 + 3 = $15. Fixed overhead is the same whatever is decided, so it is ignored.",
            "Extra cost of buying per unit: J 30 − 24 = $6; K 26 − 18 = $8; L 46 − 40 = $6; M 27 − 15 = $12.",
            "Per machine hour saved: J 6 ÷ 2 = $3.00; K 8 ÷ 2 = $4.00; L 6 ÷ 3 = $2.00; M 12 ÷ 1.5 = $8.00. Buy in the order L, J, K, M.",
            "Hours needed to make everything: J 8,000 + K 12,000 + L 9,000 + M 7,500 = 36,500; available 25,000; shortfall 11,500 hours.",
            "Buy all 3,000 L: saves 9,000 hours; 2,500 hours still short. Buy 2,500 ÷ 2 = 1,250 J.",
            "Make: J 4,000 − 1,250 = 2,750; K 6,000; L 0; M 5,000. Check: 5,500 + 12,000 + 7,500 = 25,000 hours.",
            "Variable cost of making = 2,750 × 24 + 6,000 × 18 + 5,000 × 15 = 66,000 + 108,000 + 75,000 = $249,000.",
            "Cost of buying = 1,250 × 30 + 3,000 × 46 = 37,500 + 138,000 = $175,500.",
            "Total = 249,000 + 175,500 = $424,500. Check: making everything would cost $399,000; extra cost of buying = 3,000 × 6 + 1,250 × 6 = $25,500."
          ],
          why: "With machine time scarce, buy in first the components that cost least extra per machine hour they free, not those with the smallest extra cost per unit or a price below full cost. Fixed overhead does not change, so it is left out.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-c5-01-2", type: "write", marks: 6, diff: 2,
          stem: "Discuss the non-financial factors Corvane should consider before buying components from Fenwick Ltd and Darrow Ltd.",
          guide: [
            { p: "Fenwick is new and untested: its ability to deliver 4,250 components on time is unknown, and a late delivery would stop pump assembly. Corvane should check its finances and references.", m: 1 },
            { p: "Quality of L: the bearing is central to the premium pump's reputation for reliability; a poor bearing from a new supplier could damage the brand, so L may be worth keeping in-house even at a higher cost (for example by buying J instead).", m: 1 },
            { p: "Corvane would need to inspect incoming components and agree quality standards and penalties in the contract.", m: 1 },
            { p: "Darrow supplies two competitors: design details of K and M could reach them, and in a shortage Darrow might favour larger customers.", m: 1 },
            { p: "Loss of skills (Esme's concern): once staff stop making L and J, their skills fade, so bringing the work back after the machine is rebuilt may be slow and costly.", m: 1 },
            { p: "The shortage is for one year only: a short contract, or keeping some in-house production of each item, keeps the option to return to making.", m: 1 },
            { p: "Dependence and price: after the first contract, suppliers may raise prices once Corvane relies on them.", m: 1 },
            { p: "Staff morale: if work and overtime are lost, staff may fear for their jobs; communication is needed.", m: 1 }
          ],
          model: "Fenwick is a new business that has never supplied Corvane, so there is a real risk that it cannot deliver 4,250 components on time; any shortfall would stop pump assembly and delay customers. Corvane should check Fenwick's finances and references and agree penalties for late delivery. Quality matters most for L, the precision bearing in the premium pump: that pump sells on its reliability in hard conditions, and a bearing that failed in use would damage Corvane's reputation far more than the small extra cost of keeping L in-house. Corvane might prefer to keep making L and buy more J instead, accepting a slightly higher cost. Whatever is bought should be inspected on arrival against agreed standards. Darrow is established, which lowers the supply risk, but it also supplies two of Corvane's competitors, so designs could leak, and in a shortage it might favour its larger customers. Esme is right that skills will fade if staff stop making components; since the shortage lasts only while the machine is rebuilt, contracts should be short so that Corvane can bring the work back. Once Corvane depends on a supplier, the price may rise at renewal. Finally, staff may worry about their jobs if work is moved out, so the reasons and the temporary nature of the change should be explained.",
          why: "A 'discuss' answer weighs each factor in the case's own terms (who, what could go wrong, how much it matters), not a bare list of headings.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    },
    {
      id: "cr-c5-02", area: "c", o: ["c5d", "c1b", "b5a", "b5c"],
      scenario: "Ardley Co makes cleaning products in three lines: Domestic, Industrial and Eco-refill. Its management accounts show the Industrial line making a loss of $60,000 for next year, and the managing director, Fraser, proposes to close it at the start of the year. The budget for Industrial is: revenue $2,400,000, variable costs $1,560,000, line staff $310,000, equipment lease $120,000, depreciation of Industrial's owned mixing plant $90,000, and a share of head office costs of $380,000. Notes: (1) The line staff would all be made redundant on closure, at a one-off cost of $175,000. (2) The equipment lease can be ended early on payment of $45,000. (3) The mixing plant could be sold at once for $260,000; if Industrial continues, the plant will be worn out with no resale value by the time it is replaced. (4) Head office costs will not change. (5) Many trade customers buy Domestic products as well as Industrial ones; Ardley's sales team expects that, if Industrial closed, lost Domestic sales would reduce contribution by $150,000 a year. (6) If Industrial closed, Ardley would sublet the space it uses for $70,000 a year. (7) A survey carried out for the closure found that the Industrial mixing area would have to be decontaminated, at a cost of $95,000, before anyone else could use it; while Industrial continues, no clean-up is needed. Ardley's accounts have never recorded or estimated this cost. Industrial's waste treatment, emissions monitoring and discharge permits are all charged to site overheads, which are shared between the three lines on floor area. Ignore the time value of money and tax.",
      items: [
        {
          id: "cr-c5-02-1", type: "fill", marks: 15, diff: 3, unit: "$'000",
          stem: "Complete the statement of the relevant cash flows of closing the Industrial line for next year, in $'000. Enter 0 for an item that is not relevant. Read each line's label: the percentage line is in % to one decimal place, not in $'000.",
          lines: [
            { t: "Contribution given up: Industrial", gap: { value: 840, dp: 0 } },
            { t: "Contribution given up: lost Domestic sales", gap: { value: 150, dp: 0 } },
            { t: "Line staff costs saved", gap: { value: 310, dp: 0 } },
            { t: "Equipment lease payments saved", gap: { value: 120, dp: 0 } },
            { t: "Lease termination payment", gap: { value: 45, dp: 0 } },
            { t: "Depreciation of the mixing plant saved", gap: { value: 0, dp: 0 } },
            { t: "Proceeds from selling the mixing plant", gap: { value: 260, dp: 0 } },
            { t: "Head office costs saved", gap: { value: 0, dp: 0 } },
            { t: "Redundancy payments", gap: { value: 175, dp: 0 } },
            { t: "Decontamination of the mixing area", gap: { value: 95, dp: 0 } },
            { t: "Rent from subletting the space", gap: { value: 70, dp: 0 } },
            { t: "Net effect of closure on next year's cash flow", gap: { value: 545, dp: 0 }, total: true },
            { t: "The net effect is", gap: { choose: ["An increase", "A decrease"], answer: 1 } },
            { t: "Net effect as a percentage of Industrial's revenue (%, one decimal place)", gap: { value: 22.7, dp: 1 } },
            { t: "Net effect on each later year's cash flow, from the second year", gap: { value: 490, dp: 0 } },
            { t: "The net effect in each later year is", gap: { choose: ["An increase", "A decrease"], answer: 1 } }
          ],
          steps: [
            "Industrial contribution = 2,400 − 1,560 = 840 given up.",
            "Lost Domestic contribution = 150 given up.",
            "Saved: line staff 310; lease 120. Cost: termination 45.",
            "Depreciation is not a cash flow: 0. Plant proceeds = 260 received now.",
            "Head office costs continue: 0 saved.",
            "One-off costs: redundancy 175; decontamination 95. Rent received 70.",
            "Net = −840 − 150 + 310 + 120 − 45 + 260 − 175 − 95 + 70 = −545: a decrease of $545,000.",
            "As a percentage of revenue: 545 ÷ 2,400 = 22.708% = 22.7%.",
            "Later years: only recurring flows: −840 − 150 + 310 + 120 + 70 = −490: a decrease of $490,000 a year.",
            "Check of the reported loss: 840 − 310 − 120 − 90 − 380 = −60, which includes depreciation and head office costs that closure does not save."
          ],
          why: "A shutdown is judged on the cash it changes: contribution lost (including knock-on sales), fixed costs that really stop, one-off costs and receipts, and the rent the space could earn. Apportioned head office costs and depreciation are not saved.",
          rev: ['solve', 'fact']
        },
        {
          id: "cr-c5-02-2", type: "write", marks: 5, diff: 2,
          stem: "Explain why environmental costs such as those of the Industrial line are often hidden or understated in Ardley's management accounts, and how this could distort decisions about the line.",
          guide: [
            { p: "Industrial's waste treatment, monitoring and permit costs are charged to site overheads, shared on floor area, so the line that causes them is not charged in full and looks more profitable than it is.", m: 1 },
            { p: "Other lines (Domestic, Eco-refill) carry part of Industrial's environmental costs, so their reported profit is understated and decisions about them are distorted too.", m: 1 },
            { p: "The decontamination cost was not recorded at all: such contingent or end-of-life costs arise later and are uncertain, so they are often left out until an event (here the closure survey) forces them into view.", m: 1 },
            { p: "There is no agreed definition of an environmental cost, and many are buried in other costs (energy, labour, depreciation), so managers do not see or control them.", m: 1 },
            { p: "Decisions are distorted: a product's price, its continuation or its replacement may be judged on costs that leave out environmental ones; here, the $95,000 clean-up should have been part of any earlier review of Industrial.", m: 1 },
            { p: "Environmental activity-based costing or life-cycle costing would take these costs out of general overheads and charge them to Industrial by drivers such as waste volume, and include end-of-life costs from the start.", m: 1 }
          ],
          model: "Ardley charges Industrial's waste treatment, emissions monitoring and discharge permits to site overheads and shares them on floor area. These costs are caused mainly by the Industrial line, but they are spread across all three lines, so Industrial is not charged for them in full and Domestic and Eco-refill carry part of them. Nobody who causes the costs sees them, so nobody has a reason to reduce them, and every line's reported profit is wrong. Some environmental costs are not recorded at all: the need to decontaminate the mixing area came to light only because the closure was being planned. Costs like this arise in the future, are uncertain in amount and timing, and are easy to leave out. There is also no agreed definition of an environmental cost, so many are buried in energy, labour or depreciation. As a result, decisions about pricing, continuing or replacing a line can rest on costs that leave out what it really costs the environment and, in the end, the company. Environmental activity-based costing, charging these costs to Industrial by drivers such as waste volume, and life-cycle costing that includes clean-up from the start would show the true cost.",
          why: "'Explain' asks for the reason in context: say what Ardley does (charges to site overhead on floor area) and what follows for Industrial's costs and decisions, not just 'environmental costs are hidden'.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
