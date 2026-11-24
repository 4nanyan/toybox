// ACCA FR part A2: Recognition and measurement. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FR_DATA = window.ACCA_FR_DATA || {}).a2 = {
  lessons: {
    a2a: {
      cap: "When items go in",
      tldr: "Recognise an item meeting a definition when that gives relevant, faithful information; derecognise it when control or the obligation ends.",
      icon: "layers",
      points: [
        { h: "What recognition is", t: "Capturing an item for inclusion in the statement of financial position or the statement(s) of financial performance: depicting it in **words and a monetary amount** and including it in a total." },
        { h: "Asset", t: "A **present economic resource controlled** by the entity as a result of past events. An economic resource is a right that has the potential to produce economic benefits; certainty is not needed." },
        { h: "Liability", t: "A **present obligation** of the entity to transfer an economic resource as a result of past events. The obligation may be legal or constructive, from the entity's practices or published policies." },
        { h: "Equity, income, expenses", t: "Equity is the **residual interest** in assets after deducting liabilities. Income and expenses are changes in assets and liabilities that change equity, other than contributions from or distributions to equity holders." },
        { h: "The recognition test", t: "An item meeting a definition is recognised only if that gives users **relevant** information and a **faithful representation**, and the benefits justify the cost." },
        { h: "When it may fail", t: "Recognition may not help when it is **uncertain whether** an asset or liability exists, when the probability of an inflow or outflow is **low**, or when measurement uncertainty is extremely high." },
        { h: "Linked entries", t: "Recognising one element usually brings another: an asset received with income, or with a liability, or with a fall in another asset." },
        { h: "Derecognition", t: "Removing all or part of a recognised item: an **asset** when control is lost, a **liability** when the entity no longer has a present obligation." }
      ],
      visual: {
        kind: "flow", title: "Does the item go in?",
        steps: [
          { h: "Meets a definition?", t: "Asset, liability, equity, income or expense" },
          { h: "Relevant?", t: "Not blocked by existence doubt or low probability" },
          { h: "Faithful?", t: "Measurement uncertainty not too high" },
          { h: "Worth the cost?", t: "Benefits justify the cost of reporting" },
          { h: "Recognise", t: "In words and an amount, inside a total" }
        ]
      },
      terms: [
        { t: "Recognition", d: "Capturing an item that meets the definition of an element for inclusion in the statement of financial position or of financial performance." },
        { t: "Asset", d: "A present economic resource controlled by the entity as a result of past events." },
        { t: "Liability", d: "A present obligation of the entity to transfer an economic resource as a result of past events." },
        { t: "Equity", d: "The residual interest in the assets of the entity after deducting all its liabilities." },
        { t: "Economic resource", d: "A right that has the potential to produce economic benefits." },
        { t: "Derecognition", d: "The removal of all or part of a recognised asset or liability from the statement of financial position." },
        { t: "Executory contract", d: "A contract, or part of one, that is equally unperformed: neither party has fulfilled its obligations." }
      ],
      example: {
        scenario: "Tarvin Co has three items at its year end: a customer list it built itself over ten years, a machine it bought for $40,000, and an order placed for materials to be delivered and paid for next month.",
        steps: [
          "Machine: a present resource Tarvin controls, from a past purchase. It meets the asset definition and its cost gives a faithful measure: recognise it at $40,000.",
          "Customer list: Tarvin has some right, but its benefits and amount are so uncertain that recognising it would not be faithful. IAS 38 forbids recognising internally generated customer lists.",
          "Order for materials: an executory contract. Neither party has performed, so nothing is recognised yet, unless the contract is onerous.",
          "When the materials arrive, Tarvin recognises inventory and a payable."
        ],
        answer: "Only the machine is recognised now. The others fail the definition or the recognition test at this date."
      },
      traps: [
        { wrong: "An asset must be certain to bring benefits.", right: "Only the potential to produce benefits is needed; low probability may affect recognition." },
        { wrong: "Recognition needs a probable flow and a reliable measure.", right: "That was the old test; the 2018 test is relevance and faithful representation." },
        { wrong: "A note in the accounts counts as recognition.", right: "Recognition means inclusion in a statement and its totals; notes are disclosure." },
        { wrong: "Shares issued for cash are income.", right: "Contributions from equity holders are excluded from income." }
      ],
      check: {
        q: "Under the Conceptual Framework, when is an asset normally derecognised?",
        options: ["When it is fully depreciated", "When the entity loses control of it", "When its fair value falls"],
        answer: 1,
        why: "An asset is derecognised when the entity loses control of all or part of it."
      }
    },
    a2b: {
      cap: "Recognise or not?",
      tldr: "Apply the definitions to real items: provisions, contingencies, intangibles, staff and contracts each pass or fail the same tests.",
      icon: "search",
      points: [
        { h: "Provisions", t: "IAS 37: recognise when there is a **present obligation** from a past event, an outflow is **probable** and a **reliable estimate** can be made. One obligation: the most likely outcome; a large population: the **expected value**." },
        { h: "Contingent liabilities", t: "A possible obligation, or one where the outflow is not probable or cannot be measured: **disclosed**, not recognised, unless the outflow is **remote**, when nothing is said." },
        { h: "Contingent assets", t: "Never recognised while contingent. **Disclosed** when an inflow is probable; recognised only when it is **virtually certain**. A refund of a provided cost is the same: a **separate asset** once virtually certain, the provision kept at the full amount." },
        { h: "No obligation, no provision", t: "Future operating losses, planned repairs and an unannounced restructuring give **no present obligation**, so no provision. A constructive obligation needs a valid expectation in others." },
        { h: "Decommissioning", t: "An obligation to dismantle an asset arises when it is built: recognise a provision at **present value** and add the same amount to the asset's cost." },
        { h: "Intangibles", t: "Research is an expense. **Development** is capitalised once the IAS 38 criteria are met. Internally generated brands, lists and goodwill are never recognised; purchased ones can be." },
        { h: "People", t: "Staff skills and training give no asset: the entity does not **control** its employees' future service, so training costs are expensed." },
        { h: "Onerous contracts", t: "Where unavoidable costs exceed the benefits, provide for the **lower** of the net cost of fulfilling the contract and the penalty for leaving it." }
      ],
      visual: {
        kind: "compare",
        title: "Provision, disclosure or nothing",
        cols: ["Outflow (liability)", "Inflow (asset)"],
        rows: [
          { h: "Virtually certain", cells: ["Recognise a provision", "Recognise the asset"] },
          { h: "Probable", cells: ["Recognise a provision", "Disclose a contingent asset"] },
          { h: "Possible", cells: ["Disclose a contingent liability", "Say nothing"] },
          { h: "Remote", cells: ["Say nothing", "Say nothing"] }
        ]
      },
      terms: [
        { t: "Provision", d: "A liability of uncertain timing or amount." },
        { t: "Contingent liability", d: "A possible obligation from past events, or a present obligation not recognised because an outflow is not probable or cannot be measured reliably." },
        { t: "Contingent asset", d: "A possible asset from past events whose existence will be confirmed only by uncertain future events not wholly within the entity's control." },
        { t: "Constructive obligation", d: "An obligation from an entity's established practice, published policy or statement that creates a valid expectation it will meet it." },
        { t: "Expected value", d: "The probability-weighted average of possible outcomes, used to measure a provision for a large population of items." },
        { t: "Onerous contract", d: "A contract whose unavoidable costs of meeting the obligations exceed the economic benefits expected under it." }
      ],
      example: { scenario: "Brecon Co sold 2,000 heaters this year with a one-year warranty. Past records: 10% need a minor repair costing $50, 4% need a major repair costing $300, the rest need nothing.", steps: ["Past event: the sales. Present obligation: the legal duty to repair under the warranty.", "An outflow is probable across the whole population, and records allow a reliable estimate: recognise a provision.", "For a large population, use the expected value: per heater = 10% x $50 + 4% x $300 = $5 + $12 = $17.", "Provision = 2,000 x $17 = $34,000."], answer: "Brecon recognises a warranty provision of $34,000 and an expense of the same amount." },
      traps: [
        { wrong: "A board decision to restructure creates a provision.", right: "Only a detailed formal plan that has been announced or started creates a constructive obligation." },
        { wrong: "A probable contingent asset is recognised.", right: "It is only disclosed; recognition needs virtual certainty." },
        { wrong: "Training staff creates an asset.", right: "The entity does not control its employees' future service." },
        { wrong: "Development costs expensed before the criteria were met can be reinstated.", right: "Costs already expensed are never reinstated as an asset." }
      ],
      check: {
        q: "A customer is suing Pell Co. Its lawyers say Pell will probably lose and pay about $50,000. What should Pell do?",
        options: ["Disclose a contingent liability only", "Recognise a provision of $50,000", "Do nothing until the court decides"],
        answer: 1,
        why: "There is a present obligation from a past event, a probable outflow and a reliable estimate, so IAS 37 requires a provision."
      }
    },
    a2c: {
      cap: "Measurement bases",
      tldr: "Items are measured at historical cost or at a current value: fair value, value in use (fulfilment value for liabilities) or current cost.",
      icon: "coins",
      points: [
        { h: "Historical cost", t: "What was paid to acquire or create an asset, **including transaction costs**, then reduced by depreciation and impairment. For a liability: the consideration received less transaction costs." },
        { h: "Fair value", t: "IFRS 13: the price that would be **received to sell** an asset, or paid to transfer a liability, in an orderly transaction between **market participants** at the measurement date. An exit price." },
        { h: "Which market", t: "Use the **principal market** (the greatest volume and activity). If none, the **most advantageous** market: the best net amount after transaction and transport costs." },
        { h: "Costs in fair value", t: "**Transaction costs** are not part of fair value; they only help choose the most advantageous market. **Transport** costs are deducted when location is a feature of the asset." },
        { h: "Levels of inputs", t: "Level 1: quoted prices for **identical** items in active markets. Level 2: other observable inputs, such as prices for similar items. Level 3: **unobservable** inputs, such as the entity's own forecasts." },
        { h: "Highest and best use", t: "A non-financial asset's fair value assumes the use market participants would make of it that is physically possible, legally permissible and financially feasible, even if the entity uses it otherwise." },
        { h: "Value in use", t: "The **present value** of the cash flows the entity expects from using an asset and from its ultimate disposal: **entity-specific**. For a liability, **fulfilment value**: the present value of the cash it expects to pay." },
        { h: "Current cost", t: "The cost of an **equivalent** asset at the measurement date, including transaction costs then: an **entry** price, adjusted for the age and condition of the asset held." }
      ],
      visual: {
        kind: "compare",
        title: "Four ways to put a figure on an asset",
        cols: ["Basis", "Entry or exit", "View"],
        rows: [
          { h: "Historical cost", cells: ["Price paid plus transaction costs", "Entry, past date", "The entity's own"] },
          { h: "Fair value", cells: ["Price to sell, orderly transaction", "Exit, today", "Market participants"] },
          { h: "Value in use", cells: ["Present value of use and disposal", "Exit by use, today", "The entity's own"] },
          { h: "Current cost", cells: ["Cost of an equivalent asset now", "Entry, today", "Market"] }
        ]
      },
      terms: [
        { t: "Historical cost", d: "The cost of acquiring or creating an asset, including transaction costs, adjusted for depreciation and impairment." },
        { t: "Fair value", d: "The price that would be received to sell an asset or paid to transfer a liability in an orderly transaction between market participants at the measurement date." },
        { t: "Principal market", d: "The market with the greatest volume and level of activity for the asset or liability." },
        { t: "Most advantageous market", d: "The market that would give the best amount for the asset, or cost least for the liability, after transaction and transport costs." },
        { t: "Value in use", d: "The present value of the cash flows an entity expects from the continuing use of an asset and its ultimate disposal." },
        { t: "Fulfilment value", d: "The present value of the cash or other resources an entity expects to transfer in fulfilling a liability." },
        { t: "Current cost", d: "The cost of an equivalent asset at the measurement date, including the transaction costs that would be incurred then." },
        { t: "Highest and best use", d: "The use of a non-financial asset by market participants that would maximise its value and is possible, permissible and feasible." }
      ],
      example: { scenario: "Corley Co holds 1,000 units of a commodity. No market is its principal market. Market A: price $98 a unit, transaction costs $6, transport to market $4. Market B: price $103, transaction costs $11, transport $3.", steps: ["With no principal market, find the most advantageous market by the net amount received.", "Market A: $98 - $6 - $4 = $88 a unit. Market B: $103 - $11 - $3 = $89 a unit. Market B is most advantageous.", "Fair value is the price in that market less transport costs, but not transaction costs: $103 - $3 = $100 a unit.", "Fair value of the holding = 1,000 x $100 = $100,000."], answer: "Fair value is $100,000. Transaction costs chose the market but are not deducted in measuring fair value." },
      traps: [
        { wrong: "Fair value deducts the costs of selling.", right: "Transaction costs are excluded from fair value; only transport costs are deducted." },
        { wrong: "Always use the market with the best price.", right: "If there is a principal market, use it, even if another market looks better." },
        { wrong: "Value in use is what the market would pay.", right: "It is entity-specific: the present value of the entity's own expected cash flows." },
        { wrong: "Current cost is an exit price.", right: "It is an entry price: what an equivalent asset would cost now." }
      ],
      check: {
        q: "Which measurement basis is an exit price from the view of market participants?",
        options: ["Current cost", "Fair value", "Value in use"],
        answer: 1,
        why: "Fair value is the price received to sell an asset between market participants: an exit price that is not entity-specific."
      }
    },
    a2d: {
      cap: "Cost or current value",
      tldr: "Historical cost is objective and simple but, when prices rise, it understates assets and overstates profit; current values fix some faults.",
      icon: "scale",
      points: [
        { h: "Strengths of cost", t: "Historical cost uses **actual transactions**, so it is objective, verifiable, simple and cheap. Users understand it, and profit is not inflated by unrealised gains." },
        { h: "Assets understated", t: "When prices rise, older assets are carried at old prices, so the statement of financial position **understates** them and says little about what they are worth now." },
        { h: "Profit overstated", t: "Depreciation and cost of sales use old costs, so profit is **overstated** and includes **holding gains**. Paying it all out may leave too little to replace assets." },
        { h: "Ratios and trends", t: "Overstated profit over understated capital inflates **ROCE**. Mixing dollars of different years distorts comparisons over time and between entities with assets of different ages." },
        { h: "Capital maintenance", t: "Profit is what is left after keeping capital intact. **Financial** capital: in money (nominal) or in general purchasing power (real). **Physical** capital: the operating capacity, at current cost." },
        { h: "Current purchasing power", t: "CPP restates historical figures with a **general** price index. It maintains financial capital in real terms but does not show specific asset values." },
        { h: "Current cost accounting", t: "CCA uses **specific** current costs, maintaining physical capital: a depreciation adjustment and a cost of sales adjustment strip holding gains out of profit." },
        { h: "Do current values cure it?", t: "They give more relevant figures but cost more, need **judgement** and may be hard to verify where no active market exists. IFRS uses a mix of bases." }
      ],
      visual: {
        kind: "compare", title: "Three views of profit",
        cols: ["Capital to keep", "Price change used", "Holding gains"],
        rows: [
          { h: "Financial, nominal", cells: ["Opening capital in dollars", "None", "Part of profit"] },
          { h: "Financial, real (CPP)", cells: ["Opening capital in today's dollars", "General price index", "Only the real part is profit"] },
          { h: "Physical (CCA)", cells: ["Operating capacity", "Specific prices of assets", "Kept in equity, not profit"] }
        ]
      },
      terms: [
        { t: "Capital maintenance", d: "The idea that profit is earned only after the capital at the start of the period has been kept intact." },
        { t: "Financial capital maintenance", d: "Profit earned only if net assets at the end, in money or in constant purchasing power, exceed those at the start." },
        { t: "Physical capital maintenance", d: "Profit earned only if the entity's operating capacity at the end exceeds that at the start." },
        { t: "Holding gain", d: "The rise in the price of an asset while it is held, as distinct from the profit from using or selling it." },
        { t: "Current purchasing power (CPP)", d: "A method that restates historical figures using a general price index." },
        { t: "Current cost accounting (CCA)", d: "A method that measures assets and their consumption at the current cost of replacing them." }
      ],
      example: {
        scenario: "Quill starts a business with $50,000 cash and buys 1,000 units at $50 each. By the year end she has sold them all for $80,000 cash. General prices rose 10% in the year, and the units now cost $62 each to replace.",
        steps: [
          "Financial capital, nominal: capital to keep = $50,000. Profit = $80,000 - $50,000 = $30,000.",
          "Financial capital, real: capital to keep = $50,000 x 1.10 = $55,000. Profit = $80,000 - $55,000 = $25,000.",
          "Physical capital: to buy the same 1,000 units again needs 1,000 x $62 = $62,000. Profit = $80,000 - $62,000 = $18,000.",
          "The $12,000 difference between nominal and physical profit is the holding gain on the units."
        ],
        answer: "Profit is $30,000, $25,000 or $18,000 depending on the capital to be maintained; only $18,000 can be paid out without cutting the business's capacity."
      },
      traps: [
        { wrong: "Historical cost profit is safe to distribute in full.", right: "When prices rise it includes holding gains needed to replace assets." },
        { wrong: "CPP shows what each asset is worth now.", right: "It uses a general index, not each asset's own price." },
        { wrong: "Current values remove judgement.", right: "They often need more judgement and are harder to verify." },
        { wrong: "Inflation makes historical cost ROCE too low.", right: "Profit is overstated and capital understated, so ROCE is too high." }
      ],
      check: {
        q: "In a period of rising prices, what does historical cost accounting usually do to reported profit?",
        options: ["Understates it", "Overstates it", "Leaves it accurate"],
        answer: 1,
        why: "Depreciation and cost of sales are based on old, lower costs, so profit is overstated and includes holding gains."
      }
    }
  },
  questions: [
    {
      id: "a2a-01", o: "a2a", type: "mc", marks: 2, diff: 1,
      stem: "How does the 2018 Conceptual Framework define an asset?",
      options: ["A present economic resource controlled by the entity as a result of past events", "A resource owned by the entity from which future benefits are certain to flow", "Any item the entity has paid for that will last more than one year", "A resource from which economic benefits are probable and can be measured reliably"],
      answer: 0,
      wrong: { 1: "Legal ownership is not needed, and benefits need only be possible, not certain.", 2: "Payment and a one-year life are not part of the definition.", 3: "This mixes in the old 2010 recognition criteria; the 2018 definition needs no probability." },
      why: "An asset is a present economic resource controlled by the entity as a result of past events; an economic resource is a right with the potential to produce economic benefits.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-02", o: "a2a", type: "mc", marks: 2, diff: 1,
      stem: "Which is the Conceptual Framework's definition of a liability?",
      options: ["An amount the entity expects to pay to another party at some time in the future", "A present obligation to transfer an economic resource as a result of past events", "A legal debt owed to a supplier, lender or tax authority", "A future cost the directors have decided the entity will incur"],
      answer: 1,
      wrong: { 0: "An expected payment is not a liability without a present obligation from a past event.", 2: "Obligations need not be legal; constructive obligations count too.", 3: "A decision about future costs creates no present obligation." },
      why: "A liability is a present obligation of the entity to transfer an economic resource as a result of past events. The obligation can be legal or constructive.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-03", o: "a2a", type: "mc", marks: 2, diff: 2,
      stem: "Under the 2018 Conceptual Framework, an item that meets the definition of an element is recognised when ________. Which words correctly complete this sentence?",
      options: ["an inflow of benefits is probable and its cost can be measured reliably", "the directors decide that it is material to the statements", "recognition gives relevant information and a faithful representation", "it has been approved by the entity's auditor"],
      answer: 2,
      wrong: { 0: "This was the recognition test of the earlier framework, replaced in 2018.", 1: "Materiality affects presentation, but recognition rests on relevance and faithful representation.", 3: "The auditor does not decide recognition." },
      why: "The 2018 Framework recognises an item meeting a definition only if recognition provides users with relevant information and a faithful representation, subject to the cost constraint.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-04", o: "a2a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following may mean that recognising an asset would NOT give users relevant information?",
      options: ["It is uncertain whether the asset exists at all", "The asset was bought for cash rather than on credit", "The probability of any inflow of benefits is low", "The asset is of high value compared with others", "The asset is measured at historical cost"],
      answer: [0, 2],
      wrong: { 1: "How the asset was paid for does not affect relevance.", 3: "A high value makes an item more, not less, relevant.", 4: "Historical cost is an accepted measurement basis." },
      why: "The Framework names existence uncertainty and a low probability of an inflow or outflow as cases where recognition may not provide relevant information.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-05", o: "a2a", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about recognition true or false?",
      rows: ["An item that meets the definition of an asset is always recognised.", "Recognising an asset may also mean recognising income.", "Recognition means including an item in words and an amount in a statement's totals.", "Disclosing an item in the notes is a form of recognition."],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "An item also needs to pass the recognition test. Recognition of one element is linked to others. Recognition means inclusion in a statement and its totals; notes are disclosure, not recognition.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-06", o: "a2a", type: "mc", marks: 2, diff: 1,
      stem: "________ is the removal of all or part of a recognised asset or liability from an entity's statement of financial position. Which word correctly completes this sentence?",
      options: ["Impairment", "Depreciation", "Derecognition", "Reclassification"],
      answer: 2,
      wrong: { 0: "Impairment reduces an asset's carrying amount; the asset stays recognised.", 1: "Depreciation allocates cost over a life; it does not remove the asset.", 3: "Reclassification moves an item between headings; it stays recognised." },
      why: "Derecognition is the removal of all or part of a recognised asset or liability, normally when control of the asset is lost or the obligation ends.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-07", o: "a2a", type: "mc", marks: 2, diff: 1,
      stem: "When does the Conceptual Framework say a liability is normally derecognised?",
      options: ["When it is reclassified from current to non-current", "When the entity no longer has a present obligation", "When the creditor stops asking for payment", "When the amount becomes immaterial"],
      answer: 1,
      wrong: { 0: "Reclassification moves a liability between headings; it stays recognised.", 2: "The obligation remains until it is settled, released or ends.", 3: "Immaterial liabilities may be grouped, but they still exist." },
      why: "A liability is derecognised when the entity no longer has a present obligation for all or part of it, for example when it is paid or released.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-08", o: "a2a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT income under the Conceptual Framework?",
      options: ["Interest earned on a bank deposit", "A gain made on the sale of an old delivery van", "Revenue from the sale of goods", "Cash received from an issue of new shares"],
      answer: 3,
      wrong: { 0: "Interest increases assets and equity without a contribution from owners, so it is income.", 1: "A gain increases equity, so it is income.", 2: "Revenue is income from ordinary activities." },
      why: "Income is increases in assets or decreases in liabilities that increase equity, other than contributions from holders of equity claims. A share issue is a contribution from owners.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-09", o: "a2a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. An economic resource is a right that has the potential to produce economic benefits.\n2. For an asset to exist, it must be certain that it will produce economic benefits.\nWhich is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: only the potential to produce benefits is needed.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is the Framework's definition of an economic resource." },
      why: "A right with the potential to produce economic benefits is an economic resource, even if the probability is low; low probability may affect recognition, not existence.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-10", o: "a2a", type: "mc", marks: 2, diff: 2,
      stem: "Mira, managing director of Ostlake Co, says its highly trained engineers are its most valuable asset and should appear in the statement of financial position. Why are they not recognised as an asset?",
      options: ["Their value to Ostlake is lower than the wages it pays them", "Ostlake does not control its employees' future service", "Employees are not paid in advance", "Training costs are always immaterial"],
      answer: 1,
      wrong: { 0: "Value against cost is not the test; there is no controlled resource.", 2: "Timing of pay does not decide whether an asset exists.", 3: "Training costs can be large; they are expensed because there is no asset." },
      why: "An asset needs a resource the entity controls. Staff can leave at any time, so the entity cannot control the benefits from their skills, and training costs are expensed.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-11", o: "a2a", type: "mc", marks: 2, diff: 3,
      stem: "Which statement about measurement uncertainty and recognition is correct?",
      options: ["Any measurement uncertainty prevents recognition", "Measurement uncertainty never affects whether an item is recognised", "Uncertainty matters only for liabilities, not assets", "It may be so high that recognising the item would not be faithful"],
      answer: 3,
      wrong: { 0: "Many recognised items are estimates; reasonable estimates are an essential part of reporting.", 1: "Extremely high uncertainty can make recognition inappropriate.", 2: "It matters for assets and liabilities alike." },
      why: "Estimates are normal, but where the uncertainty is so high that no estimate would be a faithful representation, recognition may not be appropriate.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-12", o: "a2a", type: "match", marks: 2, diff: 1,
      stem: "Which element of the financial statements is each item?",
      rows: ["Interest earned on a deposit account", "A bank loan received", "Wages for the month", "Goods held for resale"],
      cols: ["Asset", "Liability", "Income", "Expense"],
      answer: [2, 1, 3, 0],
      why: "Interest earned increases assets and equity (income); the loan is an obligation to pay (liability); wages consume resources (expense); goods held are a controlled resource (asset).",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-13", o: "a2a", type: "mc", marks: 2, diff: 3,
      stem: "On 20 December Raffo Co signs a contract to buy a machine for $90,000, to be delivered and paid for in February. The contract is not onerous. What does Raffo recognise at its year end of 31 December?",
      options: ["Nothing: neither party has performed", "An asset and a liability of $90,000", "A liability of $90,000 and an expense", "A provision for the $90,000 payment"],
      answer: 0,
      wrong: { 1: "Until delivery, Raffo neither controls the machine nor owes the price.", 2: "Nothing has been consumed, so there is no expense.", 3: "There is no present obligation to pay before delivery." },
      why: "This is an executory contract, equally unperformed by both sides. Nothing is recognised until one party performs, unless the contract is onerous.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-14", o: "a2a", type: "mr", marks: 2, diff: 2,
      stem: "At its year end, which TWO of the following meet the definition of a liability for Gilmore Co?",
      options: ["An amount owed to a supplier for goods received", "A plan to buy a new machine next year", "The duty to repair goods sold under warranty", "Trading losses expected next year", "A board wish to give staff a bonus next year"],
      answer: [0, 2],
      wrong: { 1: "A plan to buy creates no present obligation.", 3: "Future losses come from future events, not past ones.", 4: "An uncommunicated wish creates no legal or constructive obligation." },
      why: "Each liability is a present obligation from a past event: goods already received, and goods already sold under warranty.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2a-15", o: "a2a", type: "mc", marks: 2, diff: 1,
      stem: "How does the Conceptual Framework define equity?",
      options: ["Share capital plus share premium", "Total assets of the entity", "The residual interest in assets after deducting all liabilities", "The amount the owners could get by selling all their shares today"],
      answer: 2,
      wrong: { 0: "These are parts of equity; reserves such as retained earnings are also included.", 1: "Liabilities must be deducted.", 3: "The market value of shares is not equity in the statements." },
      why: "Equity is the residual interest in the assets of the entity after deducting all its liabilities.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-01", o: "a2b", type: "num", marks: 2, diff: 2,
      stem: "Kenmore Co sold 3,000 boilers this year with a one-year warranty. Its records show the outcomes below. What warranty provision should Kenmore recognise at the year end? Give your answer to the nearest $.",
      table: {
        caption: "Expected warranty outcomes",
        head: ["Outcome", "Share of boilers", "Cost per boiler $"],
        rows: [["No fault", "85%", 0], ["Minor repair", "12%", 60], ["Major repair", "3%", 400]]
      },
      answer: { value: 57600, dp: 0, unit: "$" },
      steps: ["A large population of items: measure the provision at its expected value.", "Expected cost per boiler = 12% x $60 + 3% x $400 = $7.20 + $12.00 = $19.20.", "Provision = 3,000 x $19.20 = $57,600."],
      why: "IAS 37 measures a provision for a large population at its expected value, weighting every possible outcome by its probability.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-02", o: "a2b", type: "mc", marks: 2, diff: 2,
      stem: "A former employee is suing Hartwell Co. Its lawyers say there is a 70% chance it will lose and pay $400,000, and a 30% chance it will pay nothing. What should Hartwell recognise?",
      options: ["A provision of $280,000", "A provision of $400,000", "No provision, only a note", "A provision of $120,000"],
      answer: 1,
      wrong: { 0: "This is the expected value, used for a large population, not a single obligation.", 2: "An outflow is probable, so a note alone is not enough.", 3: "This weights the payment by the 30% chance of winning." },
      why: "A single obligation is measured at its most likely outcome. Losing is probable (70%), so there is a provision, and the amount if Hartwell loses is $400,000. The chance of winning decides whether to provide, not how much.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-03", o: "a2b", type: "mc", marks: 2, diff: 2,
      stem: "Ferro Co is suing a supplier for damages. Its lawyers say Ferro will probably win about $150,000, but the outcome is not virtually certain. How should Ferro treat the claim?",
      options: ["Recognise an asset of $150,000", "Recognise income and a receivable", "Disclose it as a contingent asset", "Neither recognise nor disclose it"],
      answer: 2,
      wrong: { 0: "A contingent asset is recognised only when the inflow is virtually certain.", 1: "Income cannot be recognised while the asset is still contingent.", 3: "A probable inflow must be disclosed." },
      why: "IAS 37: a contingent asset is disclosed when an inflow is probable and recognised only when it is virtually certain, at which point it is no longer contingent.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-04", o: "a2b", type: "match", marks: 2, diff: 2,
      stem: "Should each item be recognised as an asset?",
      rows: ["A brand Nolan Co built up itself over 20 years", "A brand Nolan Co bought from another company", "Research into a new material", "Development costs after the IAS 38 criteria are met"],
      cols: ["Recognise as an asset", "Do not recognise as an asset"],
      answer: [1, 0, 1, 0],
      why: "IAS 38 bans recognising internally generated brands and treats research as an expense. A purchased brand has a cost, and development meeting the criteria is capitalised.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-05", o: "a2b", type: "mc", marks: 2, diff: 2,
      stem: "On 15 December the board of Ellery Co decides to close a factory next year. No plan has been announced and nothing has started by the year end of 31 December. What should Ellery do?",
      options: ["Recognise a provision for the closure costs", "Recognise no provision for the closure", "Recognise a provision for half of the costs", "Write off the factory in full now"],
      answer: 1,
      wrong: { 0: "A board decision alone creates no constructive obligation.", 2: "No part of the cost is a present obligation yet.", 3: "Closure may point to impairment, but writing the factory off in full is not the treatment for the decision." },
      why: "A restructuring provision needs a detailed formal plan and a valid expectation in those affected, by starting it or announcing it. Neither has happened, so no provision.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-06", o: "a2b", type: "mc", marks: 2, diff: 1,
      stem: "Walbrook Co expects its loss-making division to lose $600,000 next year. What should it recognise this year?",
      options: ["A provision of $600,000", "A note disclosing a contingent liability", "A provision for half of the loss", "No provision for the future losses"],
      answer: 3,
      wrong: { 0: "Future operating losses are not a present obligation from a past event.", 1: "There is no possible obligation from a past event either.", 2: "No part of the loss is a present obligation." },
      why: "IAS 37 forbids provisions for future operating losses: they arise from future events. The expected losses may indicate that the division's assets are impaired.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-07", o: "a2b", type: "mc", marks: 2, diff: 2,
      stem: "Maltby Co has polluted land in a country with no clean-up law. It publishes an environmental policy promising to clean up all land it contaminates and has always kept such promises. What should Maltby do?",
      options: ["Recognise a provision for the clean-up", "Disclose a contingent liability only", "Do nothing until a law is passed", "Treat the cost as an expense of a future period"],
      answer: 0,
      wrong: { 1: "There is a present obligation and a probable outflow, so disclosure is not enough.", 2: "A constructive obligation exists without any law.", 3: "The obligation already exists from past pollution." },
      why: "The published policy and past practice create a valid expectation, so there is a constructive obligation from the past contamination: a provision is required if the cost can be estimated.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-08", o: "a2b", type: "num", marks: 2, diff: 3,
      stem: "On 1 January Sandal Co completes an offshore platform costing $15,000,000. It must remove the platform in 10 years at an estimated cost of $4,000,000. The discount rate is 8%, and the 10-year discount factor is 0.463. What is the platform's initial carrying amount? Give your answer in $'000.",
      answer: { value: 16852, dp: 0, unit: "$'000" },
      steps: ["The obligation to remove the platform arises when it is built: recognise a provision at present value.", "Provision = $4,000,000 x 0.463 = $1,852,000.", "The same amount is added to the cost of the asset.", "Carrying amount = $15,000,000 + $1,852,000 = $16,852,000, so 16,852 in $'000."],
      why: "IAS 37 and IAS 16: a decommissioning obligation is recognised at its present value and included in the cost of the asset, which is then depreciated.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-09", o: "a2b", type: "mc", marks: 2, diff: 1,
      stem: "Cresswell Co spends $80,000 on a course for its sales staff. How should it account for the cost?",
      options: ["As an intangible asset, amortised over five years", "As an expense when incurred", "As part of the cost of inventory", "As a prepayment until staff use the skills"],
      answer: 1,
      wrong: { 0: "The entity does not control the benefits of staff skills, so no intangible arises.", 2: "Training is not a cost of bringing inventory to its present location and condition.", 3: "A prepayment needs a right to future goods or services; the course is complete." },
      why: "IAS 38 requires training costs to be expensed: staff can leave, so the entity cannot control the future benefits from their skills.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-10", o: "a2b", type: "num", marks: 2, diff: 2,
      stem: "Pinlow Co spends $30,000 a month from 1 January to 31 December on a new product. The project met all the IAS 38 criteria for development on 1 September. What amount is capitalised as an intangible asset at 31 December? Give your answer to the nearest $.",
      answer: { value: 120000, dp: 0, unit: "$" },
      steps: ["Costs before the criteria are met are expensed and cannot be reinstated later.", "Costs from 1 September to 31 December are capitalised: 4 months.", "Capitalised = 4 x $30,000 = $120,000."],
      why: "IAS 38 capitalises development costs only from the date all the criteria are met. Earlier spending stays in profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-11", o: "a2b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following should be recognised as liabilities at the year end?",
      options: ["Damages a court has ordered the entity to pay", "Repairs to a factory roof planned for next year", "Warranty repairs on goods sold in the year", "Losses expected on trading next year", "A guarantee where any payment is remote"],
      answer: [0, 2],
      wrong: { 1: "Planned repairs are a future cost with no present obligation.", 3: "Future losses are not obligations from past events.", 4: "A remote outflow is neither recognised nor disclosed." },
      why: "A court order and warranties on goods already sold are present obligations from past events with probable outflows.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-12", o: "a2b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about IAS 37.\n1. A contingent liability is disclosed unless the chance of an outflow is remote.\n2. A contingent asset is recognised when an inflow is probable.\nWhich is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "A probable contingent asset is disclosed, not recognised.", 2: "Statement 2 is wrong.", 3: "Statement 1 is correct." },
      why: "Contingent liabilities are disclosed unless remote. Contingent assets are disclosed when probable and recognised only when virtually certain.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-13", o: "a2b", type: "mc", marks: 2, diff: 2,
      stem: "Pierre, finance director of Lanark Co, wants to provide $500,000 now for a major overhaul of a ship due in three years. No law requires the overhaul. What is the correct treatment?",
      options: ["Provide $500,000 now", "Provide one third of the cost each year", "Make no provision for the overhaul", "Disclose a contingent liability"],
      answer: 2,
      wrong: { 0: "Lanark could sell the ship and avoid the cost, so there is no present obligation.", 1: "Building up the cost over time is not allowed without an obligation.", 3: "There is no possible obligation from a past event to disclose." },
      why: "There is no present obligation, so no provision. The overhaul is capitalised as a component of the ship when it is carried out.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-14", o: "a2b", type: "mc", marks: 2, diff: 3,
      stem: "Thursby Co must buy goods costing $300,000 under a supply contract. It can now sell them for only $220,000. Leaving the contract would cost a penalty of $100,000. What provision for the onerous contract should Thursby recognise?",
      options: ["$100,000", "$300,000", "$20,000", "$80,000"],
      answer: 3,
      wrong: { 0: "This is the penalty, but fulfilling the contract costs less ($80,000 net).", 1: "This is the gross cost, ignoring the $220,000 Thursby will receive.", 2: "This is the penalty less the net cost; the provision is the lower of the two amounts." },
      why: "An onerous contract is provided at its unavoidable cost: the lower of the net cost of fulfilling it ($300,000 - $220,000 = $80,000) and the penalty for leaving ($100,000).",
      rev: ['solve', 'fact']
    },
    {
      id: "a2b-15", o: "a2b", type: "mc", marks: 2, diff: 1,
      stem: "On 1 October Kelso Co pays $60,000 for a year's insurance cover from that date. What asset does Kelso recognise at its year end of 31 December?",
      options: ["A prepayment of $45,000", "A prepayment of $15,000", "A prepayment of $60,000", "No asset: insurance is an expense"],
      answer: 0,
      wrong: { 1: "This is the expense for the three months used, not the unused cover.", 2: "Three months of cover have already been used.", 3: "The right to nine months of future cover is a controlled resource." },
      why: "Kelso controls a right to nine months of future cover from a past payment: an asset of 9/12 x $60,000 = $45,000. The other $15,000 is an expense.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-01", o: "a2c", type: "num", marks: 2, diff: 2,
      stem: "Hexley Co holds 1,000 units of a metal. Market A is its principal market. What is the fair value of the holding under IFRS 13? Give your answer to the nearest $.",
      table: {
        caption: "Markets for the metal, per unit",
        head: ["Market", "Price $", "Transaction costs $", "Transport costs $"],
        rows: [["Market A (principal)", 98, 6, 4], ["Market B", 103, 11, 3]]
      },
      answer: { value: 94000, dp: 0, unit: "$" },
      steps: ["There is a principal market, so fair value is measured in Market A, whatever Market B offers.", "Deduct transport costs, as location is a feature of the asset; do not deduct transaction costs.", "Fair value per unit = $98 - $4 = $94.", "Fair value of the holding = 1,000 x $94 = $94,000."],
      why: "IFRS 13 measures fair value in the principal market. Transaction costs are not part of fair value, but transport costs to that market are deducted.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-02", o: "a2c", type: "mc", marks: 2, diff: 3,
      stem: "Pelto Co holds 500 units of a chemical and has no principal market for it. What is the fair value of the holding under IFRS 13?",
      table: {
        caption: "Markets for the chemical, per unit",
        head: ["Market", "Price $", "Transaction costs $", "Transport costs $"],
        rows: [["Market X", 64, 5, 3], ["Market Y", 60, 1, 2]]
      },
      options: ["$30,500", "$28,500", "$29,500", "$29,000"],
      answer: 3,
      wrong: { 0: "This chooses Market X for its higher price, but the market is chosen on the net amount received: X $56, Y $57.", 1: "This is Market Y's net amount after transaction costs, which are not part of fair value.", 2: "This deducts transaction costs and leaves transport in; it should be the other way round." },
      why: "With no principal market, the most advantageous market is chosen on net amounts: X $64 - $5 - $3 = $56, Y $60 - $1 - $2 = $57. Fair value is Y's price less transport only: $60 - $2 = $58, so $29,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-03", o: "a2c", type: "mc", marks: 2, diff: 2,
      stem: "Dunmore Co expects a machine to produce the cash flows below and then be sold at the end of year 3. What is the machine's value in use?",
      table: {
        caption: "Expected cash flows ($'000) and 10% discount factors",
        head: ["Year", "From use", "From disposal", "Discount factor"],
        rows: [[1, 420, 0, 0.909], [2, 400, 0, 0.826], [3, 420, 80, 0.751]]
      },
      options: ["$1,320,000", "$1,028,000", "$1,088,000", "$1,197,000"],
      answer: 2,
      wrong: { 0: "This adds the cash flows without discounting them.", 1: "This leaves out the disposal proceeds, which value in use includes.", 3: "This discounts each year's cash flow one year too few." },
      why: "Value in use is the present value of cash flows from use and disposal: 420 x 0.909 + 400 x 0.826 + 500 x 0.751 = 381.78 + 330.40 + 375.50 = $1,087,680, about $1,088,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-04", o: "a2c", type: "mc", marks: 2, diff: 2,
      stem: "A machine has a carrying amount of $1,200,000, a fair value less costs of disposal of $1,050,000 and a value in use of $1,088,000. What impairment loss is recognised under IAS 36?",
      options: ["$38,000", "$150,000", "$1,088,000", "$112,000"],
      answer: 3,
      wrong: { 0: "This is the gap between the two measures of recoverable amount, not the loss.", 1: "This uses fair value less costs of disposal, the lower of the two measures.", 2: "This is the recoverable amount itself, not the loss." },
      why: "Recoverable amount is the higher of fair value less costs of disposal and value in use: $1,088,000. Loss = $1,200,000 - $1,088,000 = $112,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-05", o: "a2c", type: "num", marks: 2, diff: 2,
      stem: "Lowther Co owns a machine two years into a five-year life with no residual value. An equivalent new machine now costs $50,000. What is the current cost of Lowther's machine? Give your answer to the nearest $.",
      answer: { value: 30000, dp: 0, unit: "$" },
      steps: ["Current cost starts from the cost of an equivalent new asset today: $50,000.", "It is adjusted for the age of the asset held: 3 of 5 years remain.", "Current cost = $50,000 x 3/5 = $30,000."],
      why: "Current cost is the cost of an equivalent asset at the measurement date, reduced for the part of its service potential already used.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-06", o: "a2c", type: "mc", marks: 2, diff: 2,
      stem: "Ardent Co bought a machine for $80,000, paying $1,500 delivery and $2,500 installation. It is depreciated straight line over 7 years with no residual value. What is its historical cost carrying amount after 3 years?",
      options: ["$45,714", "$48,000", "$36,000", "$84,000"],
      answer: 1,
      wrong: { 0: "This leaves delivery and installation out of cost.", 2: "This is the accumulated depreciation, not the carrying amount.", 3: "This is the cost before any depreciation." },
      why: "Historical cost includes costs of bringing the asset into use: $84,000. Depreciation = $84,000 / 7 = $12,000 a year; after 3 years $84,000 - $36,000 = $48,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-07", o: "a2c", type: "num", marks: 2, diff: 2,
      stem: "Selwyn Co expects to pay $600,000 in two years' time to settle an obligation. The discount rate is 8% and the two-year discount factor is 0.857. What is the liability's fulfilment value? Give your answer in $'000.",
      answer: { value: 514, dp: 0, unit: "$'000" },
      steps: ["Fulfilment value is the present value of the cash the entity expects to pay.", "Fulfilment value = $600,000 x 0.857 = $514,200.", "In $'000 to the nearest whole number: 514."],
      why: "Fulfilment value, the liability side of value in use, is the present value of the cash an entity expects to be obliged to transfer as it fulfils the liability.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-08", o: "a2c", type: "match", marks: 2, diff: 2,
      stem: "Which level of the IFRS 13 fair value hierarchy is each input?",
      rows: ["Quoted price for the same listed shares in an active market", "Quoted price for similar bonds in an active market", "The entity's own forecasts for valuing an unlisted company", "Quoted price for the same shares in a market that is not active"],
      cols: ["Level 1", "Level 2", "Level 3"],
      answer: [0, 1, 2, 1],
      why: "Level 1 is quoted prices for identical items in active markets. Other observable inputs, such as similar items or inactive markets, are Level 2. Unobservable inputs, like own forecasts, are Level 3.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-09", o: "a2c", type: "mc", marks: 2, diff: 3,
      stem: "Brackley Co uses a field as farmland, worth $2.0m for that use. Housing on the field is legally permitted, physically possible and financially feasible, and market participants would pay $5.2m for it for housing. What is the field's fair value?",
      options: ["$2.0m", "$3.6m", "$5.2m", "$3.2m"],
      answer: 2,
      wrong: { 0: "This is the value in its current use, but fair value assumes the highest and best use.", 1: "This averages the two uses; there is no basis for that.", 3: "This is the extra value of housing use, not the fair value of the field." },
      why: "IFRS 13 measures a non-financial asset at its highest and best use by market participants, if physically possible, legally permissible and financially feasible, even if the entity uses it differently.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-10", o: "a2c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. Fair value is an exit price.\n2. Current cost includes the transaction costs that would be incurred at the measurement date.\nWhich is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: current cost is an entry value including transaction costs.", 1: "Statement 1 is also correct: fair value is the price received to sell.", 3: "Both statements are correct." },
      why: "Fair value is the price to sell or transfer: an exit price. Current cost is the cost of an equivalent asset now plus the transaction costs then: an entry price.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-11", o: "a2c", type: "mc", marks: 2, diff: 1,
      stem: "Which statement about transaction costs is correct?",
      options: ["They are part of both historical cost and fair value", "They are part of neither historical cost nor fair value", "They are part of fair value but not of historical cost", "They are part of historical cost but not of fair value"],
      answer: 3,
      wrong: { 0: "Fair value excludes transaction costs; they belong to the transaction, not the asset.", 1: "Historical cost includes the transaction costs of acquiring the asset.", 2: "This is the reverse of the rules." },
      why: "Historical cost includes the costs of acquiring the asset. IFRS 13 excludes transaction costs from fair value, though they are used to identify the most advantageous market.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-12", o: "a2c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are features of value in use?",
      options: ["It uses the entity's own assumptions", "It is the price market participants would pay", "It includes cash flows from ultimate disposal", "It adds the transaction costs of buying the asset", "It must be based on quoted prices"],
      answer: [0, 2],
      wrong: { 1: "That is fair value, a market view.", 3: "Value in use is a present value of future cash flows; buying costs are part of cost, not value in use.", 4: "Value in use rests on forecast cash flows, not quoted prices." },
      why: "Value in use is entity-specific: the present value of cash flows the entity expects from using the asset and from its ultimate disposal.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-13", o: "a2c", type: "num", marks: 2, diff: 1,
      stem: "Moffat Co holds 5,000 listed shares bought for $3.00 each plus a broker's fee of $300. At the year end their quoted price in an active market is $3.40 and selling them would cost a fee of $250. What is the fair value of the holding? Give your answer to the nearest $.",
      answer: { value: 17000, dp: 0, unit: "$" },
      steps: ["Fair value of shares with a quoted price in an active market is that price times the number held (Level 1).", "Transaction costs of selling are not deducted.", "Fair value = 5,000 x $3.40 = $17,000."],
      why: "IFRS 13 fair value is the exit price in the market, with no deduction for the costs of selling; the purchase price and fee are historical cost, not fair value.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-14", o: "a2c", type: "mc", marks: 2, diff: 1,
      stem: "The present value of the cash an entity expects to be obliged to transfer as it settles a liability is its ________. Which words correctly complete this sentence?",
      options: ["fulfilment value", "historical cost", "fair value", "current cost"],
      answer: 0,
      wrong: { 1: "Historical cost is based on what was received when the liability arose.", 2: "Fair value is the price to transfer the liability to a market participant.", 3: "Current cost of a liability is what would be received for an equivalent liability now, less transaction costs." },
      why: "Fulfilment value is the entity-specific present value of the cash or other resources it expects to transfer in fulfilling a liability.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-15", o: "a2c", type: "match", marks: 2, diff: 1,
      stem: "Which measurement basis does each description give?",
      rows: ["The price paid for an asset plus the costs of buying it", "The price received to sell an asset between market participants", "The present value of the cash flows from using and selling an asset", "The cost of an equivalent asset at the measurement date"],
      cols: ["Historical cost", "Fair value", "Value in use", "Current cost"],
      answer: [0, 1, 2, 3],
      why: "Historical cost is a past entry price; fair value a market exit price; value in use an entity-specific present value; current cost a current entry price.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2d-01", o: "a2d", type: "num", marks: 2, diff: 2,
      stem: "Tomas starts a business with $60,000 cash and buys 1,200 units at $50 each. He sells them all for $90,000 cash. General prices rose 8% in the year and the units now cost $58 each to replace. What is his profit under physical capital maintenance? Give your answer to the nearest $.",
      answer: { value: 20400, dp: 0, unit: "$" },
      steps: ["Physical capital maintenance keeps the operating capacity: 1,200 units.", "Capital to maintain = 1,200 x $58 = $69,600.", "Profit = $90,000 - $69,600 = $20,400."],
      why: "Under physical capital maintenance, profit is earned only after the operating capacity is kept intact at current cost; the $9,600 rise in the units' price is a holding gain kept in equity.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2d-02", o: "a2d", type: "mc", marks: 2, diff: 2,
      stem: "Renata starts a business with $40,000 cash and buys 800 units at $50 each. She sells them all for $58,000 cash. General prices rose 5% in the year and the units now cost $56 each to replace. What is her profit under financial capital maintenance in real terms (constant purchasing power)?",
      options: ["$18,000", "$13,200", "$20,000", "$16,000"],
      answer: 3,
      wrong: { 0: "This is profit in nominal terms, keeping only the $40,000 in money.", 1: "This is profit under physical capital maintenance, using the units' specific price.", 2: "This adds the $2,000 inflation adjustment instead of deducting it." },
      why: "Real financial capital = $40,000 x 1.05 = $42,000 in end-of-year dollars. Profit = $58,000 - $42,000 = $16,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2d-03", o: "a2d", type: "num", marks: 2, diff: 2,
      stem: "Carrick Co bought land for $200,000 when the general price index stood at 120. The index is now 150. What is the land's cost restated under current purchasing power (CPP) accounting? Give your answer to the nearest $.",
      answer: { value: 250000, dp: 0, unit: "$" },
      steps: ["CPP restates historical cost with a general price index.", "Restated cost = $200,000 x 150 / 120.", "Restated cost = $250,000."],
      why: "CPP expresses historical amounts in dollars of current purchasing power using the general index, not the land's own price.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2d-04", o: "a2d", type: "mc", marks: 2, diff: 3,
      stem: "Arnside Co bought a machine four years ago for $100,000, with a 10-year life and no residual value. An equivalent new machine now costs $160,000. What is the current cost depreciation adjustment for this year?",
      options: ["$16,000", "$6,000", "$24,000", "$60,000"],
      answer: 1,
      wrong: { 0: "This is the full current cost charge, not the adjustment to historical cost depreciation.", 2: "This is the backlog for all four years, not this year's adjustment.", 3: "This is the rise in the machine's gross cost." },
      why: "Current cost depreciation = $160,000 / 10 = $16,000; historical cost depreciation = $10,000. The adjustment charged against profit is $6,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2d-05", o: "a2d", type: "num", marks: 2, diff: 2,
      stem: "Bexley Co bought goods for $40,000 and sold them for $70,000. When they were sold, the same goods cost $48,000 to replace. What is the current cost operating profit on the sale? Give your answer to the nearest $.",
      answer: { value: 22000, dp: 0, unit: "$" },
      steps: ["Historical cost profit = $70,000 - $40,000 = $30,000.", "Cost of sales adjustment = $48,000 - $40,000 = $8,000, a holding gain.", "Current cost operating profit = $70,000 - $48,000 = $22,000."],
      why: "Current cost accounting charges cost of sales at replacement cost when sold, so the $8,000 holding gain is taken out of operating profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2d-06", o: "a2d", type: "mc", marks: 2, diff: 3,
      stem: "Under historical cost, Velmont Co reports operating profit of $30m on capital employed of $150m. At current values, operating profit is $24m after extra depreciation and capital employed is $250m. What is the return on capital employed at current values?",
      options: ["20.0%", "12.0%", "9.6%", "16.0%"],
      answer: 2,
      wrong: { 0: "This is the historical cost ROCE.", 1: "This uses historical cost profit with current value capital.", 3: "This uses current cost profit with historical cost capital." },
      why: "ROCE at current values = $24m / $250m = 9.6%. Historical cost overstates profit and understates capital, so its 20% overstates the return.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2d-07", o: "a2d", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are advantages of historical cost accounting?",
      options: ["It rests on actual transactions, so it is objective", "It shows the current value of every asset", "It is simple and cheap to apply", "It prevents profit being overstated in inflation", "It makes trends over many years comparable"],
      answer: [0, 2],
      wrong: { 1: "Older assets are carried at old prices, not current values.", 3: "In inflation it overstates profit.", 4: "Mixing dollars of different years distorts long-term trends." },
      why: "Historical cost is based on actual transactions, so it is objective and verifiable, and it is simple and cheap. Its weaknesses show when prices change.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2d-08", o: "a2d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are weaknesses of historical cost accounting when prices are rising?",
      options: ["Depreciation is understated, so profit is overstated", "Its figures cannot be checked by auditors", "Assets in the statement of financial position are understated", "Losses are always overstated", "It needs a great deal of judgement on values"],
      answer: [0, 2],
      wrong: { 1: "Historical cost is the easiest basis to verify.", 3: "Profits, not losses, tend to be overstated.", 4: "Judgement on values is a drawback of current values." },
      why: "Old costs understate assets and the depreciation and cost of sales charged, so profit is overstated and includes holding gains.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2d-09", o: "a2d", type: "mc", marks: 2, diff: 2,
      stem: "Which concept of capital maintenance does current cost accounting (CCA) follow?",
      options: ["Financial capital in nominal terms", "Physical, or operating, capital", "Financial capital in real terms", "No concept of capital maintenance"],
      answer: 1,
      wrong: { 0: "That is historical cost accounting.", 2: "That is current purchasing power accounting, using a general index.", 3: "CCA is built on a capital maintenance concept." },
      why: "CCA uses the specific current costs of the entity's assets, so profit arises only after the operating capacity of the business is maintained.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2d-10", o: "a2d", type: "mc", marks: 2, diff: 1,
      stem: "Current purchasing power (CPP) accounting adjusts historical figures using ________. Which words correctly complete this sentence?",
      options: ["a general price index", "each asset's replacement cost", "the market price of the shares", "the entity's cost of capital"],
      answer: 0,
      wrong: { 1: "Specific replacement costs are used in current cost accounting.", 2: "Share prices are not used to restate figures.", 3: "The cost of capital is a discount rate, not an index." },
      why: "CPP restates figures with a general price index so that they are in units of the same purchasing power, maintaining financial capital in real terms.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2d-11", o: "a2d", type: "match", marks: 2, diff: 2,
      stem: "Are these statements about capital maintenance true or false?",
      rows: ["Under financial capital maintenance in nominal terms, holding gains are profit.", "Under physical capital maintenance, price rises on assets held are capital adjustments.", "CPP adjusts each asset for its own specific price change.", "Current cost accounting removes the need for judgement."],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "In nominal terms all gains count as profit. Physical capital maintenance treats price rises as capital adjustments. CPP uses a general index, and current costs need much judgement.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2d-12", o: "a2d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about current value measurement.\n1. It removes all subjectivity from the financial statements.\n2. Values may be hard to obtain for specialised assets with no active market.\nWhich is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: current values often need more judgement.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct." },
      why: "Current values can be more relevant but need estimates, especially for specialised assets with no market, so they bring more subjectivity and cost, not less.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2d-13", o: "a2d", type: "mc", marks: 2, diff: 2,
      stem: "Ines, a shareholder of Torrin Co, warns that paying out all historical cost profit as dividends during high inflation would shrink the business. Why is she right?",
      options: ["Dividends are an expense that lowers profit", "Historical cost profit includes gains needed to replace assets", "Inflation makes the company's share capital fall in value each year", "Inflation always makes historical cost profit a loss"],
      answer: 1,
      wrong: { 0: "Dividends are distributions to owners, not expenses.", 2: "Share capital is a fixed nominal amount in the statements.", 3: "Historical cost profit tends to be overstated, not turned into a loss." },
      why: "Historical cost profit includes holding gains on inventory and assets. Paying them out leaves too little to replace those assets at current prices, eroding operating capacity.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2d-14", o: "a2d", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is a drawback of current value accounting compared with historical cost?",
      options: ["It ignores changes in prices", "It understates assets whenever prices rise", "It can be subjective and costly to apply", "It is based only on past transactions"],
      answer: 2,
      wrong: { 0: "Current values reflect price changes; that is their purpose.", 1: "Understated assets are a weakness of historical cost.", 3: "That describes historical cost." },
      why: "Current values need estimates, valuations and frequent updating, so they can be subjective, harder to verify and more costly than historical cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2d-15", o: "a2d", type: "mc", marks: 2, diff: 1,
      stem: "Comparing historical cost figures from years far apart can mislead because the dollars of each year have a different ________. Which words correctly complete this sentence?",
      options: ["exchange rate", "purchasing power", "tax rate", "rate of interest"],
      answer: 1,
      wrong: { 0: "Exchange rates matter only between currencies.", 2: "Tax rates do not change what a dollar buys.", 3: "Interest rates are a cost of borrowing, not the problem here." },
      why: "Inflation changes what a dollar buys, so historical cost adds and compares dollars of different purchasing power across years.",
      rev: ['solve', 'fact']
    },
    // Added 2026-11-24: cases in the specimen's style
    {
      id: "a2a-16", o: "a2a", type: "mc", marks: 2, diff: 2,
      stem: "Velsen Co prepares its financial statements to 31 December 20X6. Its accountant, Mira Okafor, is deciding what to include in the statement of financial position. Under the Conceptual Framework an item is recognised only if it meets the definition of an element and recognising it gives useful information. Which of the following should Velsen recognise as an asset at 31 December 20X6?",
      options: [
        "An order for $200,000 of goods to be delivered and paid for in March 20X7",
        "The expected benefit of the skilled workforce it trained during 20X6",
        "A list of loyal customers built up by its own sales team over ten years",
        "Its right to receive $60,000 from a customer for goods delivered in December"
      ],
      answer: 3,
      wrong: { 0: "Neither side has performed: an executory contract like this is not recognised until one side does.", 1: "Velsen does not control its staff, who can leave, so their skills are not its asset.", 2: "A customer list built up internally cannot be measured faithfully and is not recognised (IAS 38 forbids it)." },
      why: "A receivable is a present economic resource controlled by Velsen as a result of a past event (the delivery), with a reliable amount, so recognising it gives relevant information that represents it faithfully.",
      rev: ['solve', 'fact']
    },
    {
      id: "a2c-16", o: "a2c", type: "num", marks: 2, diff: 2,
      stem: "Quorn Co is measuring the value in use of a specialised moulding machine that has no active market. Its finance team, led by Daniel Arkwright, expects the machine to generate net cash inflows of $50,000 at the end of each of the next three years, after which it will be scrapped for nothing. The appropriate pre-tax discount rate is 10%, and the discount factors are 0.909, 0.826 and 0.751 for years 1 to 3. What is the machine's value in use? Give your answer to the nearest $.",
      answer: { value: 124300, dp: 0, unit: "$" },
      steps: [
        "Sum of the discount factors for years 1 to 3 = 0.909 + 0.826 + 0.751 = 2.486.",
        "Value in use = $50,000 x 2.486 = $124,300.",
        "Check year by year: $45,450 + $41,300 + $37,550 = $124,300."
      ],
      why: "Value in use is the present value of the future cash flows expected from using an asset and from its disposal, discounted at a pre-tax rate.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-a2-01", area: "a",
      o: ["a2a", "a2b", "a2c", "a2d"],
      scenario: "Corrin Co prepares financial statements to 31 December 20X6. The finance director is reviewing several items. Corrin plans to sell a surplus machine; North is its principal market (table). A division is expected to produce net cash inflows of $250,000, $260,000 and $270,000 in the next three years and then be sold for $40,000 at the end of year 3; the discount rate is 8% (factors 0.926, 0.857 and 0.794). Corrin sold 5,000 washing machines in 20X6 with a one-year warranty: 6% are expected to need a minor repair costing $40 each and 2% a major repair costing $250 each. The motor supplier must refund Corrin the cost of every major repair, and the refund is virtually certain. A shareholder asks why most assets are at historical cost.",
      table: {
        caption: "Markets for the surplus machine",
        head: ["Market", "Price $", "Transaction costs $", "Transport costs $"],
        rows: [["North (principal)", 41000, 2500, 1200], ["South", 43000, 4000, 900]]
      },
      items: [
        {
          id: "mtq-a2-01-1", type: "match", marks: 2, diff: 2,
          stem: "Should Corrin Co recognise each of these items in its statement of financial position at 31 December 20X6?",
          rows: ["A customer list Corrin has built up itself", "A claim against Corrin it will probably lose, reliably estimated", "The cost of a course run for Corrin's managers", "An order placed for materials to be delivered in January"],
          cols: ["Recognise", "Do not recognise"],
          answer: [1, 0, 1, 1],
          why: "Internally generated customer lists are not recognised. A probable, measurable present obligation is a provision. Training gives no controlled asset. An unperformed order is an executory contract.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a2-01-2", type: "num", marks: 2, diff: 2,
          stem: "Corrin must test the surplus machine for impairment. What is its fair value less costs of disposal? Give your answer to the nearest $.",
          answer: { value: 37300, dp: 0, unit: "$" },
          steps: ["North is the principal market, so fair value is measured there, even though South offers a higher price.", "Fair value deducts transport costs but not transaction costs: $41,000 - $1,200 = $39,800.", "Costs of disposal, the transaction costs of selling, are then deducted: $39,800 - $2,500 = $37,300."],
          why: "IFRS 13 fair value excludes transaction costs, but IAS 36 deducts the costs of disposal from fair value to give fair value less costs of disposal.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a2-01-3", type: "mc", marks: 2, diff: 2,
          stem: "What is the value in use of the division, to the nearest $'000?",
          options: ["$820,000", "$669,000", "$756,000", "$700,000"],
          answer: 3,
          wrong: { 0: "This adds the cash flows without discounting.", 1: "This leaves out the $40,000 disposal proceeds, which value in use includes.", 2: "This discounts each year's cash flow one year too few." },
          why: "250 x 0.926 + 260 x 0.857 + (270 + 40) x 0.794 = 231.50 + 222.82 + 246.14 = $700,460, so $700,000.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a2-01-4", type: "mc", marks: 2, diff: 3,
          stem: "How should Corrin report the warranty and the supplier's refund in its statement of financial position at 31 December 20X6?",
          options: ["A provision of $37,000 and a separate asset of $25,000", "A provision of $12,000, net of the refund", "A provision of $37,000, with the refund disclosed only", "A provision of $12,000 and a separate asset of $25,000"],
          answer: 0,
          wrong: { 1: "The provision is not netted against the refund in the statement of financial position.", 2: "A virtually certain refund is recognised as an asset, not only disclosed.", 3: "The refund is recognised separately, so the provision must stay at the full expected cost." },
          why: "Expected cost = 5,000 x (6% x $40 + 2% x $250) = $12,000 + $25,000 = $37,000, provided in full. The virtually certain refund of the major repairs, $25,000, is a separate asset.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-a2-01-5", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO statements could the finance director give the shareholder about historical cost?",
          options: ["It rests on actual transactions, so it is easy to verify", "It shows what each asset could be sold for today", "When prices rise it can overstate profit", "It needs more judgement than current values", "It always gives the most relevant figure"],
          answer: [0, 2],
          wrong: { 1: "That is fair value, not historical cost.", 3: "Current values usually need more judgement.", 4: "Current values are often more relevant; historical cost is chosen for its objectivity." },
          why: "Historical cost is objective and verifiable, but in rising prices it understates assets and overstates profit by charging old costs.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: []
};
