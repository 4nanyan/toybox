// ACCA PM part C2: Cost-volume-profit analysis. Original content (see acca/tools/FORMAT.md).
(window.ACCA_PM_DATA = window.ACCA_PM_DATA || {}).c2 = {
  lessons: {
    c2a: {
      cap: "CVP assumptions",
      tldr: "CVP analysis shows how profit moves with volume, using contribution; it rests on straight-line costs and revenue within a relevant range.",
      icon: "chart",
      points: [
        { h: "What it does", t: "**Cost-volume-profit (CVP) analysis** studies how costs, revenue and profit change as volume changes. It answers: how many must we sell to break even, to reach a target, or to survive a price cut?" },
        { h: "Contribution is the engine", t: "**Contribution = sales revenue - variable costs.** Each unit sold adds its contribution, first to cover fixed costs, then to profit. Profit = total contribution - fixed costs." },
        { h: "Costs split cleanly", t: "Every cost is assumed to be either **fixed** or **variable**; semi-variable costs are first split (for example by the high-low method). Fixed costs stay the same in total within the **relevant range**." },
        { h: "Straight lines", t: "The **selling price** and the **variable cost per unit** are assumed constant at every volume: no bulk discounts, no price cuts to sell more, no overtime premiums. So revenue and costs are straight lines." },
        { h: "Mix and inventory", t: "With several products, the **sales mix** is assumed constant. Production is assumed to equal sales, so no profit is held in or released from inventory." },
        { h: "Certain and short-term", t: "The figures are treated as **known** and the period as short, in which fixed costs cannot change. Outside these conditions the answers become estimates only." }
      ],
      visual: {
        kind: "compare", title: "The assumptions behind CVP",
        cols: ["Assumed", "Breaks down when"],
        rows: [
          { h: "Fixed costs", cells: ["Constant within the relevant range", "Output needs a new shift or machine"] },
          { h: "Variable cost per unit", cells: ["Constant at every volume", "Bulk discounts or overtime premiums apply"] },
          { h: "Selling price", cells: ["Constant at every volume", "Price must fall to sell more"] },
          { h: "Sales mix", cells: ["Constant across products", "Customers switch between products"] },
          { h: "Inventory", cells: ["Production equals sales", "Inventory builds up or runs down"] }
        ]
      },
      terms: [
        { t: "Cost-volume-profit analysis", d: "The study of how changes in volume affect costs, revenue and profit, built on contribution." },
        { t: "Contribution", d: "Sales revenue less variable costs; what is left to cover fixed costs and then provide profit." },
        { t: "Relevant range", d: "The range of activity within which the assumed cost and revenue behaviour holds." },
        { t: "Sales mix", d: "The proportions in which several products are sold, by units or by revenue." }
      ],
      example: {
        scenario: "Selvane Co sells one product at $30. Variable cost is $18 a unit and fixed costs are $48,000 a year. It expects to sell 5,000 units.",
        steps: [
          "Contribution per unit = $30 - $18 = $12.",
          "Total contribution = 5,000 x $12 = $60,000.",
          "Profit = $60,000 - $48,000 = $12,000.",
          "Each extra unit sold adds $12 to profit, as long as price, unit cost and fixed costs stay as assumed."
        ],
        answer: "Selvane expects a profit of $12,000, and profit changes by $12 for every unit more or fewer sold."
      },
      traps: [
        { wrong: "Profit per unit is the same at every volume.", right: "Contribution per unit is constant; profit per unit changes because fixed costs are spread over more or fewer units." },
        { wrong: "Fixed costs never change.", right: "They are fixed only within the relevant range and the short term." },
        { wrong: "CVP works with absorption costing profits.", right: "It uses contribution; with inventory changes, absorption profit differs from the CVP figure." },
        { wrong: "The assumptions make CVP useless.", right: "They make it an approximation, useful within the relevant range and the short term." }
      ],
      check: {
        q: "In CVP analysis, what is contribution?",
        options: ["Revenue less all costs", "Revenue less variable costs", "Revenue less fixed costs"],
        answer: 1,
        why: "Contribution is revenue less variable costs: what is left to cover fixed costs and give profit."
      }
    },
    c2b: {
      cap: "Break-even and safety",
      tldr: "Break-even is where contribution just covers fixed costs; the margin of safety is how far budgeted sales can fall before a loss.",
      icon: "target",
      points: [
        { h: "Break-even in units", t: "**Break-even point = fixed costs ÷ contribution per unit.** At this volume total contribution equals fixed costs and profit is nil." },
        { h: "Break-even in revenue", t: "**Break-even revenue = fixed costs ÷ C/S ratio**, or break-even units x selling price. Both give the same answer for one product." },
        { h: "Margin of safety", t: "**Margin of safety = budgeted sales - break-even sales**, in units or revenue. As a percentage: margin of safety ÷ **budgeted** sales x 100." },
        { h: "Reading the margin", t: "A margin of safety of 25% means sales can fall by a quarter before a loss. A **low** margin means high risk: a small shortfall wipes out profit." },
        { h: "What moves break-even", t: "Higher fixed costs or variable cost per unit **raise** break-even; a higher selling price **lowers** it. A change in budgeted volume moves the margin of safety, not break-even." },
        { h: "Several products", t: "With a constant mix, use the **weighted average contribution** per unit (or per batch in the mix ratio). Break-even units are then shared in the mix proportions." },
        { h: "Stepped fixed costs", t: "If fixed costs step up at a volume, work out break-even with each level and keep only an answer inside that level's range. There may be more than one break-even point." }
      ],
      visual: {
        kind: "chart", type: "line", title: "A break-even chart",
        x: "Units sold", y: "$",
        series: [
          { label: "Sales revenue", points: [[0, 0], [5000, 150000], [10000, 300000]] },
          { label: "Total cost", points: [[0, 60000], [5000, 135000], [10000, 210000]] },
          { label: "Fixed cost", points: [[0, 60000], [10000, 60000]] }
        ],
        note: "Price $30, variable cost $15, fixed costs $60,000: the lines cross at break-even, 4,000 units."
      },
      terms: [
        { t: "Break-even point", d: "The level of sales at which total contribution equals fixed costs, so there is neither profit nor loss." },
        { t: "Margin of safety", d: "The amount by which budgeted sales exceed break-even sales, in units, revenue or as a percentage." },
        { t: "Weighted average contribution", d: "The average contribution per unit of several products, weighted by the proportions in the sales mix." }
      ],
      example: {
        scenario: "Wexmara Co sells a product at $50 with a variable cost of $30. Fixed costs are $160,000 and budgeted sales are 10,000 units.",
        steps: [
          "Contribution per unit = $50 - $30 = $20.",
          "Break-even = $160,000 ÷ $20 = 8,000 units, or 8,000 x $50 = $400,000 of revenue.",
          "Margin of safety = 10,000 - 8,000 = 2,000 units.",
          "As a percentage of budget = 2,000 ÷ 10,000 x 100 = 20%."
        ],
        answer: "Wexmara breaks even at 8,000 units; sales could fall 20% below budget before it makes a loss."
      },
      traps: [
        { wrong: "Margin of safety % uses break-even sales as the base.", right: "Divide by budgeted (or actual) sales." },
        { wrong: "Break-even = fixed costs ÷ selling price.", right: "Divide by contribution per unit: the price must also pay for the variable cost." },
        { wrong: "Selling more units lowers break-even.", right: "Break-even depends on price, unit cost and fixed costs; more sales widen the margin of safety." },
        { wrong: "With several products, average the contributions simply.", right: "Weight them by the sales mix." }
      ],
      check: {
        q: "Fixed costs are $30,000 and contribution is $6 a unit. What is the break-even point?",
        options: ["3,000 units", "5,000 units", "6,000 units"],
        answer: 1,
        why: "Break-even = fixed costs ÷ contribution per unit = $30,000 ÷ $6 = 5,000 units."
      }
    },
    c2c: {
      cap: "The C/S ratio",
      tldr: "The C/S ratio is contribution as a share of revenue; for a mix, weight each product by its share of revenue.",
      icon: "coins",
      points: [
        { h: "Definition", t: "**C/S ratio = contribution ÷ sales revenue** (also called the profit-volume or P/V ratio). It is the contribution earned on each $1 of sales." },
        { h: "Per unit or in total", t: "For one product, unit contribution ÷ unit price gives the same ratio as total contribution ÷ total revenue, because both are constant per unit." },
        { h: "From two activity levels", t: "If only revenue and profit are known at two levels, **C/S ratio = change in profit ÷ change in revenue**, since fixed costs do not change." },
        { h: "A mix of products", t: "**Weighted C/S ratio = total contribution ÷ total revenue** for the mix. Never take a simple average of the products' ratios unless their revenues are equal." },
        { h: "Using it", t: "Contribution = revenue x C/S ratio, so **profit = revenue x C/S ratio - fixed costs**, and break-even revenue = fixed costs ÷ C/S ratio." },
        { h: "Mix shifts", t: "A shift in mix towards products with a **higher** C/S ratio raises the weighted ratio and lowers break-even revenue; a shift towards low-ratio products does the opposite." }
      ],
      visual: {
        kind: "flow", title: "The C/S ratio of a mix",
        steps: [
          { h: "Revenue by product", t: "Units x price, in the budgeted mix" },
          { h: "Contribution by product", t: "Units x contribution per unit" },
          { h: "Add up", t: "Total contribution and total revenue" },
          { h: "Divide", t: "Weighted C/S ratio = total contribution ÷ total revenue" },
          { h: "Use it", t: "Break-even revenue = fixed costs ÷ ratio" }
        ]
      },
      terms: [
        { t: "C/S ratio", d: "Contribution divided by sales revenue: the contribution earned on each $1 of sales." },
        { t: "P/V ratio", d: "Another name for the C/S ratio, the profit-volume ratio." },
        { t: "Weighted C/S ratio", d: "The C/S ratio of several products together, total contribution divided by total revenue in the planned mix." }
      ],
      example: {
        scenario: "Nethervex Co sells two products. Budgeted revenue is $200,000 for Product A, with a C/S ratio of 30%, and $300,000 for Product B, with a C/S ratio of 45%. Fixed costs are $156,000.",
        steps: [
          "Contribution of A = $200,000 x 30% = $60,000.",
          "Contribution of B = $300,000 x 45% = $135,000.",
          "Weighted C/S ratio = $195,000 ÷ $500,000 = 39%.",
          "Break-even revenue = $156,000 ÷ 0.39 = $400,000, in the same mix."
        ],
        answer: "The mix earns 39 cents of contribution per $1 of sales and breaks even at $400,000 of revenue."
      },
      traps: [
        { wrong: "Average the two ratios: (30% + 45%) ÷ 2.", right: "Weight by revenue: total contribution ÷ total revenue." },
        { wrong: "The C/S ratio includes fixed costs.", right: "It uses contribution only; fixed costs come off afterwards." },
        { wrong: "Change in profit ÷ change in revenue gives the profit margin.", right: "It gives the C/S ratio, because fixed costs do not change between the two levels." },
        { wrong: "The weighted ratio holds whatever the mix.", right: "It holds only for the mix it was worked from." },
        { wrong: "Asked the effect of a mix shift, discuss the business in general.", right: "Answer the measure asked: say whether the weighted C/S ratio rises or falls and so whether break-even revenue falls or rises, with the figures." }
      ],
      check: {
        q: "A product sells for $40 and has a variable cost of $30. What is its C/S ratio?",
        options: ["25%", "33.3%", "75%"],
        answer: 0,
        why: "Contribution is $10, and $10 ÷ $40 = 25%."
      }
    },
    c2d: {
      cap: "Targets and the mix",
      tldr: "To reach a target profit, contribution must cover fixed costs plus the target; divide by unit contribution or by the C/S ratio.",
      icon: "flag",
      points: [
        { h: "Units for a target", t: "**Units needed = (fixed costs + target profit) ÷ contribution per unit.** Break-even is the special case with a target of nil." },
        { h: "Revenue for a target", t: "**Revenue needed = (fixed costs + target profit) ÷ C/S ratio.** For a mix, use the weighted C/S ratio and share the revenue in the mix." },
        { h: "Several products in units", t: "Work with a **batch** in the mix ratio (for example 2 of A and 1 of B): batches needed = (fixed costs + target) ÷ contribution per batch; then multiply out." },
        { h: "After-tax targets", t: "If the target is after tax, **gross it up**: pre-tax profit = after-tax target ÷ (1 - tax rate), then use the formulas above." },
        { h: "Targets as a return", t: "A target may be a return on capital (capital x required %) or a margin on sales. A margin on sales comes off the C/S ratio: revenue = fixed costs ÷ (C/S ratio - margin)." },
        { h: "Price or cost targets", t: "Turn the formula round to find the **price** or **unit cost** that delivers a target at a planned volume: required contribution per unit = (fixed costs + target) ÷ units." }
      ],
      visual: {
        kind: "flow", title: "Working back from a target",
        steps: [
          { h: "Set the target", t: "Pre-tax profit, grossed up if given after tax" },
          { h: "Add fixed costs", t: "Contribution needed = fixed costs + target" },
          { h: "Divide", t: "By contribution per unit, per batch, or C/S ratio" },
          { h: "Share in the mix", t: "Split batches or revenue between products" },
          { h: "Test it", t: "Can that volume be made and sold?" }
        ]
      },
      terms: [
        { t: "Target profit", d: "The profit a business plans to make in a period, used to work out the sales needed." },
        { t: "Required contribution", d: "Fixed costs plus target profit: the contribution sales must earn to reach the target." },
        { t: "Mix batch", d: "A bundle of products in the planned sales ratio, treated as one unit in CVP calculations." }
      ],
      example: {
        scenario: "Pentravel Co sells A and B in the ratio 2:1. A earns a contribution of $12 a unit and B $30. Fixed costs are $81,000 and the target profit is $27,000.",
        steps: [
          "Contribution per batch (2 A + 1 B) = 2 x $12 + $30 = $54.",
          "Required contribution = $81,000 + $27,000 = $108,000.",
          "Batches needed = $108,000 ÷ $54 = 2,000.",
          "So sell 2,000 x 2 = 4,000 units of A and 2,000 units of B."
        ],
        answer: "Pentravel reaches its target by selling 4,000 A and 2,000 B, as long as the 2:1 mix holds."
      },
      traps: [
        { wrong: "Divide the target profit alone by contribution.", right: "Contribution must first cover fixed costs: divide fixed costs plus target." },
        { wrong: "Use an after-tax target as it stands.", right: "Gross it up to pre-tax profit first." },
        { wrong: "Batches needed are units of each product.", right: "Multiply batches by each product's number in the batch." },
        { wrong: "A margin target is added to fixed costs.", right: "A margin on sales comes off the C/S ratio instead." }
      ],
      check: {
        q: "Fixed costs are $40,000, the target profit is $20,000 and contribution is $10 a unit. How many units are needed?",
        options: ["2,000", "4,000", "6,000"],
        answer: 2,
        why: "Units needed = ($40,000 + $20,000) ÷ $10 = 6,000."
      }
    },
    c2e: {
      cap: "Reading CVP charts",
      tldr: "Break-even, contribution and profit-volume charts show the same CVP facts; a multi-product P/V chart adds products by C/S ratio.",
      icon: "chart",
      points: [
        { h: "Break-even chart", t: "Revenue rises from the origin; **total cost** starts at the fixed cost on the y-axis and rises with variable cost. They cross at break-even; the gap to the right is profit, to the left loss." },
        { h: "Contribution chart", t: "Shows the **variable cost** line from the origin and total cost parallel above it. The gap between revenue and variable cost is contribution, visible at every volume." },
        { h: "Profit-volume chart", t: "One line: **profit** against volume or revenue. It starts at **minus fixed costs** when sales are nil, crosses the axis at break-even, and its slope is contribution per unit (or the C/S ratio against revenue)." },
        { h: "Margin of safety", t: "On any of the charts, the margin of safety is the horizontal distance between budgeted sales and the break-even point." },
        { h: "Multi-product P/V chart", t: "Products are plotted **one after another in order of C/S ratio, highest first**, each adding its contribution. The line bends: steepest first, flatter after, ending at total profit." },
        { h: "The two lines", t: "A straight line from minus fixed costs to the end point shows the **average**, constant-mix position. The bent line breaks even sooner only if the best products sell first, which the mix rarely allows." }
      ],
      visual: {
        kind: "chart", type: "line", title: "A multi-product P/V chart",
        x: "Sales revenue ($'000)", y: "Profit ($'000)",
        series: [
          { label: "Products in C/S order", points: [[0, -120], [200, -20], [300, 20], [600, 110]] },
          { label: "Constant mix", points: [[0, -120], [600, 110]] }
        ],
        note: "A (50%) first, then C (40%), then B (30%); fixed costs $120,000. The bent line breaks even at $250,000."
      },
      terms: [
        { t: "Break-even chart", d: "A graph of revenue and total cost against volume, crossing at the break-even point." },
        { t: "Contribution chart", d: "A break-even chart that also shows variable cost, so contribution can be read at any volume." },
        { t: "Profit-volume chart", d: "A graph of profit against sales volume or revenue, starting at minus fixed costs and crossing zero at break-even." },
        { t: "Multi-product P/V chart", d: "A profit-volume chart that adds products one by one in order of C/S ratio, highest first." }
      ],
      example: {
        scenario: "Quorvane Co has fixed costs of $120,000 and sells three products. A: revenue $200,000, contribution $100,000. B: revenue $300,000, contribution $90,000. C: revenue $100,000, contribution $40,000.",
        steps: [
          "C/S ratios: A 50%, B 30%, C 40%; so plot A, then C, then B.",
          "Start at revenue $0, profit -$120,000.",
          "After A: revenue $200,000, profit -$120,000 + $100,000 = -$20,000.",
          "After C: revenue $300,000, profit -$20,000 + $40,000 = $20,000; break-even came during C, at $200,000 + $20,000 ÷ 0.40 = $250,000.",
          "After B: revenue $600,000, profit $20,000 + $90,000 = $110,000."
        ],
        answer: "The bent line breaks even at $250,000 of revenue if A and C sell first; with a constant mix, break-even comes later."
      },
      traps: [
        { wrong: "On a P/V chart, the line starts at the origin.", right: "It starts at minus fixed costs: the loss when nothing is sold." },
        { wrong: "Plot products in the order they are listed.", right: "Plot in order of C/S ratio, highest first." },
        { wrong: "The bent line's break-even is the one to plan on.", right: "It assumes the best products sell first; the straight line shows the constant mix." },
        { wrong: "The total cost line rises from the origin.", right: "It starts at fixed costs; the variable cost line starts at the origin." }
      ],
      check: {
        q: "On a profit-volume chart, where does the profit line meet the y-axis?",
        options: ["At zero", "At minus fixed costs", "At break-even"],
        answer: 1,
        why: "With no sales there is no contribution, so the loss equals the fixed costs."
      }
    },
    c2f: {
      cap: "The limits of CVP",
      tldr: "CVP is a short-term, straight-line model; real prices, costs, mixes and uncertainty mean its answers are estimates to test.",
      icon: "warning",
      points: [
        { h: "Not straight lines", t: "To sell more, prices often **fall**; bulk buying cuts unit costs; overtime raises them near capacity. Real revenue and cost lines curve, so CVP holds only within the **relevant range**." },
        { h: "Fixed costs step", t: "Beyond a level of output, fixed costs **step up** (a new shift, a machine, a manager), giving more than one break-even point." },
        { h: "Splitting costs", t: "Many costs are semi-variable. Splitting them with the high-low method or regression is an **estimate**, and errors flow into every CVP answer." },
        { h: "The mix moves", t: "Multi-product CVP assumes a **constant mix**. If customers switch between products, the weighted C/S ratio and break-even change." },
        { h: "Inventory and certainty", t: "CVP assumes production equals sales and figures are known. With inventory changes, absorption profit differs; with uncertainty, use **sensitivity analysis**, probabilities or ranges." },
        { h: "Short-term and one-dimensional", t: "It ignores the time value of money, capacity limits other than volume, and qualitative factors. Use it to frame a decision, then test the assumptions." }
      ],
      visual: {
        kind: "scale", title: "How far to trust a CVP answer",
        left: { h: "Close to reality", t: "Small change within the relevant range, stable mix" },
        right: { h: "Rough guide only", t: "Big volume change, new capacity, shifting mix" },
        marks: [{ at: 15, h: "Small change in budget" }, { at: 55, h: "New market, price cut" }, { at: 90, h: "Doubling output" }]
      },
      terms: [
        { t: "Linearity assumption", d: "The assumption that revenue and costs rise in straight lines with volume, at a constant price and unit cost." },
        { t: "Stepped fixed cost", d: "A fixed cost that stays the same over a range of activity, then jumps to a new level." },
        { t: "Sensitivity analysis", d: "Testing how much an answer changes when one estimate changes, to see which estimates matter most." }
      ],
      example: {
        scenario: "Lanvorra Co sells products L and M. L earns a contribution of $10 a unit and M $30. Fixed costs are $120,000. The budget assumes a 1:1 mix in units, but sales staff expect a 3:1 mix in favour of L.",
        steps: [
          "1:1 mix: average contribution = ($10 + $30) ÷ 2 = $20; break-even = $120,000 ÷ $20 = 6,000 units.",
          "3:1 mix: average contribution = (3 x $10 + $30) ÷ 4 = $15.",
          "Break-even = $120,000 ÷ $15 = 8,000 units.",
          "The same fixed costs need a third more units, purely because the mix moved."
        ],
        answer: "Lanvorra's break-even rises from 6,000 to 8,000 units if the mix shifts to L, so a CVP answer holds only for the mix assumed."
      },
      traps: [
        { wrong: "Break-even is a fixed fact about the business.", right: "It changes with price, cost, fixed costs and the mix, and is an estimate." },
        { wrong: "CVP holds at any volume.", right: "Only within the relevant range, where its assumptions are close to true." },
        { wrong: "There is only ever one break-even point.", right: "Stepped fixed costs can give several." },
        { wrong: "Uncertainty is built into CVP.", right: "CVP treats figures as certain; test them with sensitivity analysis." },
        { wrong: "'Explain' the limits: list 'costs are not linear'.", right: "A bare point scores little. Explain it in context: if the firm in the case cuts its price on large orders, revenue curves and the break-even point is only an estimate within the relevant range." }
      ],
      check: {
        q: "A supplier gives bulk discounts at high volumes. Which CVP assumption does this break?",
        options: ["Fixed costs are constant", "Variable cost per unit is constant", "The sales mix is constant"],
        answer: 1,
        why: "Bulk discounts lower the cost of each unit at high volumes, so the variable cost per unit is no longer constant."
      }
    }
  },
  questions: [
    // c2a: CVP and its assumptions
    {
      id: "c2a-01", o: "c2a", type: "mc", marks: 2, diff: 1,
      stem: "What does cost-volume-profit analysis study?",
      options: [
        "How changes in volume affect costs, revenue and profit",
        "How costs are absorbed into the units produced",
        "How overheads are shared between cost centres",
        "How actual costs differ from standard costs"
      ],
      answer: 0,
      wrong: { 1: "Absorbing costs into units is absorption costing, not CVP.", 2: "Sharing overheads between cost centres is apportionment.", 3: "Comparing actual and standard costs is variance analysis." },
      why: "CVP analysis uses contribution to show how profit responds to changes in volume, price and costs, for example to find break-even.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2a-02", o: "c2a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are assumptions of cost-volume-profit analysis?",
      options: [
        "The selling price per unit falls as more units are sold",
        "Fixed costs are constant in total within the relevant range",
        "Inventory levels rise as output rises",
        "Variable cost per unit is the same at every level of output",
        "Fixed cost per unit is the same at every level of output"
      ],
      answer: [1, 3],
      wrong: { 0: "CVP assumes a constant selling price; a falling price is one of its limits.", 2: "CVP assumes production equals sales, so inventory does not change.", 4: "Fixed cost per unit falls as output rises, because the total is constant." },
      why: "CVP assumes straight-line behaviour: fixed costs constant in total and variable cost per unit constant, within the relevant range.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2a-03", o: "c2a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about cost-volume-profit analysis true or false?",
      rows: [
        "Profit per unit is assumed to be the same at every level of sales.",
        "Contribution per unit is assumed to be the same at every level of sales.",
        "Semi-variable costs must be split into fixed and variable parts first.",
        "The analysis assumes that all units produced are sold."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 0],
      why: "Contribution per unit is constant, but profit per unit changes because fixed costs are spread over more or fewer units. Every cost must be fixed or variable, and production is assumed to equal sales.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2a-04", o: "c2a", type: "num", marks: 2, diff: 1,
      stem: "Aldrevan Co sells one product at $40 a unit. Variable cost is $24 a unit and fixed costs are $50,000 a year. What profit will Aldrevan make if it sells 5,000 units? Give your answer to the nearest $.",
      answer: { value: 30000, dp: 0, unit: "$" },
      steps: [
        "Contribution per unit = $40 - $24 = $16.",
        "Total contribution = 5,000 x $16 = $80,000.",
        "Profit = $80,000 - $50,000 = $30,000."
      ],
      why: "Profit = total contribution - fixed costs. Each unit contributes $16 towards the fixed costs of $50,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2a-05", o: "c2a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about cost-volume-profit analysis. (1) It assumes that the sales mix of several products stays constant. (2) It assumes that fixed costs per unit stay constant as volume changes. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: fixed costs are constant in total, so per unit they fall as volume rises.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: multi-product CVP relies on a constant mix." },
      why: "Multi-product CVP works with a weighted average, which needs a constant mix. It is total fixed cost that is constant, not fixed cost per unit.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2a-06", o: "c2a", type: "mc", marks: 2, diff: 1,
      stem: "Cost-volume-profit analysis assumes that, within the relevant range, total fixed costs ________. Which words correctly complete this sentence?",
      options: [
        "rise in proportion to output",
        "fall as output rises",
        "remain constant",
        "rise in steps as output rises"
      ],
      answer: 2,
      wrong: { 0: "Costs rising in proportion to output are variable costs.", 1: "Fixed cost per unit falls as output rises, not the total.", 3: "Stepped fixed costs are a limit of CVP, not its assumption within a range." },
      why: "CVP treats fixed costs as constant in total within the relevant range, so they can be set against total contribution.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2a-07", o: "c2a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT an assumption of cost-volume-profit analysis?",
      options: [
        "The selling price per unit is constant",
        "Costs can be split into fixed and variable elements",
        "Production in the period equals sales",
        "Variable costs fall per unit as output rises"
      ],
      answer: 3,
      wrong: { 0: "A constant selling price is assumed, which makes revenue a straight line.", 1: "Every cost is assumed to be either fixed or variable.", 2: "CVP assumes no change in inventory." },
      why: "CVP assumes the variable cost per unit is constant. Unit costs that fall with volume, as with bulk discounts, break the straight-line assumption.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2a-08", o: "c2a", type: "mc", marks: 2, diff: 2,
      stem: "Tomasz, finance manager of Bonniver Co, notices that once monthly orders of material exceed 10,000 kg, the supplier cuts the price of every kilogram by 8%. Which assumption of cost-volume-profit analysis does this break?",
      options: [
        "Fixed costs are constant within the relevant range",
        "Variable cost per unit is constant at all volumes",
        "The selling price is constant at all volumes",
        "The sales mix of products is constant"
      ],
      answer: 1,
      wrong: { 0: "The discount changes material cost per unit, a variable cost, not fixed costs.", 2: "The discount is on a cost Bonniver pays, not on its selling price.", 3: "Nothing in the scenario changes the mix of products sold." },
      why: "A bulk discount makes material cost per unit lower at higher volumes, so the variable cost line is no longer straight.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2a-09", o: "c2a", type: "mc", marks: 2, diff: 2,
      stem: "In cost-volume-profit analysis, what is the relevant range?",
      options: [
        "The range of prices customers will accept",
        "The range of output over which cost and revenue behave as assumed",
        "The range of costs relevant to a decision about how much to produce",
        "The range of sales between break-even and budget"
      ],
      answer: 1,
      wrong: { 0: "Customers' price limits are about demand, not the range in which CVP holds.", 2: "Relevant costs are a decision-making idea, not a range of output.", 3: "Sales between break-even and budget are the margin of safety." },
      why: "The relevant range is the band of activity within which fixed costs stay fixed and price and unit variable cost stay constant, so CVP gives reliable answers.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2a-10", o: "c2a", type: "num", marks: 2, diff: 2,
      stem: "Caskell Co sells 6,000 units a year, each earning a contribution of $15. Fixed costs are $60,000 a year. If sales volume rises by 20% with price, unit costs and fixed costs unchanged, what will Caskell's profit be? Give your answer to the nearest $.",
      answer: { value: 48000, dp: 0, unit: "$" },
      steps: [
        "New volume = 6,000 x 1.20 = 7,200 units.",
        "Total contribution = 7,200 x $15 = $108,000.",
        "Profit = $108,000 - $60,000 = $48,000."
      ],
      why: "With fixed costs unchanged, every extra unit adds its full contribution to profit: 1,200 more units add $18,000 to the old profit of $30,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2a-11", o: "c2a", type: "mc", marks: 2, diff: 3,
      stem: "Delmora Co uses absorption costing. This year it produced 2,000 more units than it sold. Why does its reported profit differ from the profit a cost-volume-profit analysis predicts for its sales volume?",
      options: [
        "CVP charges fixed overheads only on the units sold",
        "CVP ignores variable production costs held in inventory",
        "Absorption costing carries some fixed overhead forward in closing inventory",
        "Absorption costing charges fixed overheads at their actual amount"
      ],
      answer: 2,
      wrong: { 0: "CVP charges all fixed costs of the period against contribution, not just those of units sold.", 1: "CVP deals with sales volume; variable costs of unsold units are not the cause of the difference.", 3: "Absorption costing absorbs fixed overhead at a predetermined rate; the issue is how much sits in inventory." },
      why: "CVP assumes production equals sales and charges all fixed costs to the period. When inventory rises, absorption costing defers some fixed overhead in inventory, so its profit is higher.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2a-12", o: "c2a", type: "mc", marks: 2, diff: 1,
      stem: "Embray Co sells a product for $25. Its variable cost is $15 and fixed costs are $40,000. Which of the following is correct?",
      options: [
        "Each unit sold adds $25 to profit",
        "Each unit sold adds $10 to profit only until fixed costs are covered",
        "Each unit sold adds $10 to profit once fixed costs are covered",
        "Each unit sold adds $15 to contribution"
      ],
      answer: 2,
      wrong: { 0: "Revenue of $25 must first pay the $15 variable cost.", 1: "The order is the other way: contribution covers fixed costs first, then adds to profit.", 3: "$15 is the variable cost; contribution is $25 - $15 = $10." },
      why: "Contribution per unit is $10. Up to break-even it pays off the fixed costs; after that each unit adds $10 to profit.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2a-13", o: "c2a", type: "match", marks: 2, diff: 2,
      stem: "Farrowind Co has found that each of the following has happened. Match each event to the assumption of cost-volume-profit analysis that it breaks.",
      rows: [
        "Prices were cut for customers who buy in large quantities",
        "A second shift, with its own supervisor, was needed to raise output",
        "Customers switched from the high-margin model to the basic one",
        "Overtime premiums were paid as output neared full capacity"
      ],
      cols: ["Constant selling price", "Constant fixed costs", "Constant sales mix", "Constant variable cost per unit"],
      answer: [0, 1, 2, 3],
      why: "Price cuts change revenue per unit; a new shift steps up fixed costs; switching models changes the mix; overtime premiums raise labour cost per unit near capacity.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2a-14", o: "c2a", type: "mc", marks: 2, diff: 2,
      stem: "Why is cost-volume-profit analysis most reliable for short-term decisions?",
      options: [
        "In the short term, all costs are variable",
        "In the short term, inventory levels never change from one period to the next",
        "In the short term, sales are certain",
        "In the short term, fixed costs and prices are least likely to change"
      ],
      answer: 3,
      wrong: { 0: "In the long term all costs become variable; in the short term some are fixed.", 1: "Inventory can change in any period; CVP assumes it does not.", 2: "Sales are never certain; CVP simply treats them as known." },
      why: "CVP's assumptions of fixed costs, constant price and constant unit cost are closest to true over a short period and a narrow range of activity.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2a-15", o: "c2a", type: "num", marks: 2, diff: 3,
      stem: "Gostell Co sells one product at $25 a unit. Its total costs were $92,000 when it made and sold 4,000 units and $118,000 at 6,000 units, with no change in fixed costs or unit variable cost. What profit will it make at 5,000 units? Give your answer to the nearest $.",
      answer: { value: 20000, dp: 0, unit: "$" },
      steps: [
        "Variable cost per unit = ($118,000 - $92,000) ÷ (6,000 - 4,000) = $13.",
        "Fixed costs = $92,000 - 4,000 x $13 = $40,000.",
        "Contribution per unit = $25 - $13 = $12.",
        "Profit at 5,000 units = 5,000 x $12 - $40,000 = $20,000."
      ],
      why: "CVP needs costs split into fixed and variable parts; the high-low method does this from two activity levels. Then profit = contribution - fixed costs.",
      rev: ["solve", "fact"]
    },
    // c2b: break-even point and margin of safety
    {
      id: "c2b-01", o: "c2b", type: "num", marks: 2, diff: 1,
      stem: "Hathrova Co sells one product at $30 a unit. Variable cost is $18 a unit and fixed costs are $84,000 a year. What is the break-even point in units? Give your answer to the nearest unit.",
      answer: { value: 7000, dp: 0, unit: "units" },
      steps: [
        "Contribution per unit = $30 - $18 = $12.",
        "Break-even = $84,000 ÷ $12 = 7,000 units."
      ],
      why: "At break-even, total contribution just covers fixed costs, so break-even units = fixed costs ÷ contribution per unit.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2b-02", o: "c2b", type: "mc", marks: 2, diff: 2,
      stem: "Ilvane Co has fixed costs of $120,000 a year and a C/S ratio of 40%. What is its break-even revenue?",
      options: ["$200,000", "$48,000", "$300,000", "$168,000"],
      answer: 2,
      wrong: { 0: "This divides by 60%, the variable cost ratio, instead of the C/S ratio.", 1: "This multiplies fixed costs by the C/S ratio instead of dividing.", 3: "This adds 40% to fixed costs as if it were a mark-up." },
      why: "Break-even revenue = fixed costs ÷ C/S ratio = $120,000 ÷ 0.40 = $300,000. Each $1 of sales contributes 40 cents.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2b-03", o: "c2b", type: "num", marks: 2, diff: 1,
      stem: "Jessamor Co budgets to sell 10,000 units. Its break-even point is 7,500 units. What is its margin of safety as a percentage of budgeted sales? Give your answer as a whole number.",
      answer: { value: 25, dp: 0, unit: "%" },
      steps: [
        "Margin of safety = 10,000 - 7,500 = 2,500 units.",
        "As a percentage = 2,500 ÷ 10,000 x 100 = 25%."
      ],
      why: "The margin of safety is measured against budgeted sales: sales can fall 25% before a loss.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2b-04", o: "c2b", type: "num", marks: 2, diff: 2,
      stem: "Kintrell Co sells one product at $55 with a variable cost of $35. Fixed costs are $170,000 and budgeted sales are 10,000 units. What is the margin of safety in units? Give your answer to the nearest unit.",
      answer: { value: 1500, dp: 0, unit: "units" },
      steps: [
        "Contribution per unit = $55 - $35 = $20.",
        "Break-even = $170,000 ÷ $20 = 8,500 units.",
        "Margin of safety = 10,000 - 8,500 = 1,500 units."
      ],
      why: "Margin of safety = budgeted sales - break-even sales. Break-even comes first, from fixed costs ÷ contribution per unit.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2b-05", o: "c2b", type: "mc", marks: 2, diff: 1,
      stem: "Lorvane Co has a margin of safety of 30% of budgeted sales. What does this mean?",
      options: [
        "Profit is 30% of budgeted revenue",
        "Sales can fall 30% below budget before a loss is made",
        "Break-even sales are 30% of budgeted sales",
        "The C/S ratio is 30%"
      ],
      answer: 1,
      wrong: { 0: "The margin of safety measures sales headroom, not the profit margin.", 2: "Break-even sales would be 70% of budget.", 3: "The C/S ratio is contribution ÷ revenue, a different measure." },
      why: "The margin of safety is the fall in sales from budget that would bring the business to break-even; beyond it, a loss is made.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2b-06", o: "c2b", type: "num", marks: 2, diff: 2,
      stem: "Marovex Co sells one product at $50 with a variable cost of $30, and its fixed costs are $180,000. It plans to rent extra premises, adding $40,000 to fixed costs, with price and unit cost unchanged. What will the new break-even point be in units? Give your answer to the nearest unit.",
      answer: { value: 11000, dp: 0, unit: "units" },
      steps: [
        "Contribution per unit = $50 - $30 = $20.",
        "New fixed costs = $180,000 + $40,000 = $220,000.",
        "New break-even = $220,000 ÷ $20 = 11,000 units (up from 9,000)."
      ],
      why: "Higher fixed costs need more contribution to cover them, so break-even rises by $40,000 ÷ $20 = 2,000 units.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-07", o: "c2b", type: "mc", marks: 2, diff: 2,
      stem: "Norvessa Co sells one product at $40 with a variable cost of $24 and fixed costs of $96,000, so it breaks even at 6,000 units. It plans to cut the selling price by 10%, with costs unchanged. What will the new break-even point be?",
      options: ["6,600 units", "2,667 units", "6,000 units", "8,000 units"],
      answer: 3,
      wrong: { 0: "This raises the old break-even by 10%, but contribution falls by 25%, not 10%.", 1: "This divides fixed costs by the new price instead of the new contribution.", 2: "This is the old break-even; a lower price cuts contribution per unit." },
      why: "New price = $36, so contribution = $36 - $24 = $12. Break-even = $96,000 ÷ $12 = 8,000 units.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2b-08", o: "c2b", type: "mc", marks: 2, diff: 1,
      stem: "The margin of safety as a percentage = (budgeted sales - break-even sales) ÷ ________ x 100. Which words correctly complete this formula?",
      options: ["break-even sales", "contribution", "fixed costs", "budgeted sales"],
      answer: 3,
      wrong: { 0: "The base is the budget, the level from which sales would fall.", 1: "Contribution is not the base of the margin of safety.", 2: "Fixed costs are used for break-even itself, not the margin of safety." },
      why: "The margin of safety shows how far sales can fall from budget, so it is expressed as a share of budgeted sales.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2b-09", o: "c2b", type: "num", marks: 2, diff: 2,
      stem: "Oxtavia Co sells products A and B in a constant ratio of 3 A to 2 B. A earns a contribution of $10 a unit and B $15 a unit. Fixed costs are $72,000. How many units of B must be sold to break even? Give your answer to the nearest unit.",
      answer: { value: 2400, dp: 0, unit: "units" },
      steps: [
        "Contribution per batch (3 A + 2 B) = 3 x $10 + 2 x $15 = $60.",
        "Batches to break even = $72,000 ÷ $60 = 1,200.",
        "Units of B = 1,200 x 2 = 2,400."
      ],
      why: "With a constant mix, treat a batch in the mix ratio as one unit. Break-even batches times B's share of each batch gives B's units.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2b-10", o: "c2b", type: "match", marks: 2, diff: 2,
      stem: "Pellow Co sells one product. What happens to its break-even point in units if each of the following changes alone?",
      rows: [
        "Fixed costs rise",
        "The selling price rises",
        "Variable cost per unit rises",
        "Budgeted sales volume rises"
      ],
      cols: ["Rises", "Falls", "No change"],
      answer: [0, 1, 0, 2],
      why: "Break-even = fixed costs ÷ (price - variable cost). Higher fixed costs or unit cost raise it; a higher price lowers it. Budgeted volume affects the margin of safety, not break-even.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2b-11", o: "c2b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Break-even revenue can be found by multiplying break-even units by the selling price. (2) A business with a higher margin of safety always makes a higher profit. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: a margin of safety is relative; a small firm can have a wide margin and a small profit.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: for one product, units x price gives revenue." },
      why: "For one product, break-even revenue = break-even units x price. The margin of safety measures risk, not the size of profit.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2b-12", o: "c2b", type: "mc", marks: 2, diff: 2,
      stem: "Nadia, manager of Quarrin Co, reports a margin of safety of 5% for next year, against 30% this year. Fixed costs have risen sharply after a move to automated production. Which conclusion is most appropriate?",
      options: [
        "The business is now far less exposed to a fall in sales",
        "Profit next year will be 5% of revenue",
        "A small shortfall in sales next year would cause a loss",
        "Break-even will be reached 5% sooner next year"
      ],
      answer: 2,
      wrong: { 0: "A smaller margin of safety means more exposure, not less.", 1: "The margin of safety is not a profit margin.", 3: "The margin of safety compares break-even with budget; it says nothing about timing." },
      why: "With a 5% margin of safety, sales only need to fall 5% below budget for Quarrin to make a loss: higher fixed costs have raised its risk.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2b-13", o: "c2b", type: "num", marks: 2, diff: 2,
      stem: "Rosmeath Co sells one product at $60, with a variable cost of $36. Fixed costs are $180,000 and budgeted sales are 9,000 units. What is the margin of safety in revenue? Give your answer to the nearest $.",
      answer: { value: 90000, dp: 0, unit: "$" },
      steps: [
        "Contribution per unit = $60 - $36 = $24.",
        "Break-even = $180,000 ÷ $24 = 7,500 units.",
        "Margin of safety = 9,000 - 7,500 = 1,500 units.",
        "In revenue = 1,500 x $60 = $90,000."
      ],
      why: "The margin of safety in revenue is the margin in units times the selling price, or budgeted revenue less break-even revenue ($540,000 - $450,000).",
      rev: ["solve", "fact"]
    },
    {
      id: "c2b-14", o: "c2b", type: "mc", marks: 2, diff: 2,
      stem: "Tamberlin Co sells one product with a contribution of $8 a unit. Its fixed costs are $64,000 and it budgets to sell 10,000 units. What is its margin of safety as a percentage of budgeted sales?",
      options: ["25%", "20%", "80%", "8%"],
      answer: 1,
      wrong: { 0: "This divides the margin of 2,000 units by break-even sales of 8,000 instead of budget.", 2: "This is break-even as a share of budget, not the margin of safety.", 3: "This is the contribution per unit, not a percentage of sales." },
      why: "Break-even = $64,000 ÷ $8 = 8,000 units, so the margin is 2,000 units: 2,000 ÷ 10,000 = 20% of budgeted sales.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2b-15", o: "c2b", type: "num", marks: 2, diff: 3,
      stem: "Ulvara Co sells one product with a contribution of $12 a unit. Its fixed costs are $66,000 a year for output up to 5,000 units; above 5,000 units an extra shift is needed and fixed costs become $78,000. What is the break-even point in units? Give your answer to the nearest unit.",
      answer: { value: 6500, dp: 0, unit: "units" },
      steps: [
        "Up to 5,000 units: break-even would be $66,000 ÷ $12 = 5,500 units, outside that range, so Ulvara cannot break even there.",
        "At 5,000 units the most contribution is 5,000 x $12 = $60,000, a loss of $6,000.",
        "Above 5,000 units: break-even = $78,000 ÷ $12 = 6,500 units, inside that range.",
        "Break-even point = 6,500 units."
      ],
      why: "With stepped fixed costs, work out break-even with each level of fixed cost and keep only an answer that falls inside its own range.",
      rev: ["solve", "fact"]
    },
    // c2c: the C/S ratio
    {
      id: "c2c-01", o: "c2c", type: "num", marks: 2, diff: 1,
      stem: "Vossel Co sells a product for $80. Its variable cost is $52 a unit. What is its C/S ratio? Give your answer as a percentage, to the nearest whole number.",
      answer: { value: 35, dp: 0, unit: "%" },
      steps: [
        "Contribution per unit = $80 - $52 = $28.",
        "C/S ratio = $28 ÷ $80 x 100 = 35%."
      ],
      why: "The C/S ratio is contribution divided by sales revenue; per unit it is unit contribution ÷ selling price.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2c-02", o: "c2c", type: "num", marks: 2, diff: 2,
      stem: "Wendrake Co sells two products in a constant mix. Product X brings in revenue of $400,000 with a C/S ratio of 25%, and product Y brings in $100,000 with a C/S ratio of 55%. What is the weighted average C/S ratio of the mix? Give your answer as a percentage, to the nearest whole number.",
      answer: { value: 31, dp: 0, unit: "%" },
      steps: [
        "Contribution of X = $400,000 x 25% = $100,000.",
        "Contribution of Y = $100,000 x 55% = $55,000.",
        "Weighted C/S ratio = ($100,000 + $55,000) ÷ $500,000 x 100 = 31%."
      ],
      why: "The weighted ratio is total contribution over total revenue, so X, with four times Y's revenue, carries four times the weight; a simple average would give 40%.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2c-03", o: "c2c", type: "mc", marks: 2, diff: 2,
      stem: "Yarrovia Co sells product P (revenue $150,000, C/S ratio 20%) and product Q (revenue $50,000, C/S ratio 60%) in a constant mix. What is the C/S ratio of the mix?",
      options: ["40%", "30%", "80%", "50%"],
      answer: 1,
      wrong: { 0: "This is a simple average of 20% and 60%, ignoring that P has three times Q's revenue.", 2: "This adds the two ratios together.", 3: "This weights each ratio by the other product's revenue, the wrong way round." },
      why: "Contribution = $150,000 x 20% + $50,000 x 60% = $30,000 + $30,000 = $60,000. C/S ratio = $60,000 ÷ $200,000 = 30%.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2c-04", o: "c2c", type: "num", marks: 2, diff: 1,
      stem: "Zelmont Co sells several products in a constant mix with a weighted C/S ratio of 36%. Its fixed costs are $117,000. What is its break-even revenue? Give your answer to the nearest $.",
      answer: { value: 325000, dp: 0, unit: "$" },
      steps: [
        "Break-even revenue = fixed costs ÷ C/S ratio.",
        "= $117,000 ÷ 0.36 = $325,000."
      ],
      why: "Each $1 of sales in the mix contributes 36 cents, so $325,000 of sales contributes exactly the $117,000 of fixed costs.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2c-05", o: "c2c", type: "mc", marks: 2, diff: 2,
      stem: "Ashbravia Co sells two products in a constant mix. Product H has a C/S ratio of 50% and product J a C/S ratio of 25%. If the mix shifts so that a larger share of revenue comes from H, with fixed costs unchanged, what happens to break-even revenue?",
      options: [
        "It rises, because H is the larger product",
        "It rises, because the weighted C/S ratio falls",
        "It stays the same, because fixed costs are unchanged",
        "It falls, because the weighted C/S ratio rises"
      ],
      answer: 3,
      wrong: { 0: "A larger share of the higher-ratio product raises contribution per $1 of sales.", 1: "More H raises the weighted ratio, it does not lower it.", 2: "Break-even revenue depends on the C/S ratio as well as fixed costs." },
      why: "Shifting the mix towards the product with the higher C/S ratio raises the weighted ratio, so less revenue is needed to cover the same fixed costs.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2c-06", o: "c2c", type: "num", marks: 2, diff: 1,
      stem: "Brixvento Co expects sales revenue of $250,000, earned at a C/S ratio of 28%. Fixed costs are $50,000. What profit does it expect? Give your answer to the nearest $.",
      answer: { value: 20000, dp: 0, unit: "$" },
      steps: [
        "Contribution = $250,000 x 28% = $70,000.",
        "Profit = $70,000 - $50,000 = $20,000."
      ],
      why: "Contribution = revenue x C/S ratio; profit is what is left after fixed costs.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2c-07", o: "c2c", type: "mc", marks: 2, diff: 1,
      stem: "The C/S ratio is contribution divided by ________. Which words correctly complete this sentence?",
      options: ["fixed costs", "variable costs", "sales revenue", "profit"],
      answer: 2,
      wrong: { 0: "Fixed costs ÷ C/S ratio gives break-even revenue; they are not its base.", 1: "Contribution ÷ variable costs is not a CVP measure.", 3: "Contribution ÷ profit is not a CVP measure." },
      why: "The contribution to sales ratio is contribution ÷ sales revenue: the contribution earned on each $1 of sales.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2c-08", o: "c2c", type: "num", marks: 2, diff: 3,
      stem: "Carvelle Co made a profit of $40,000 on revenue of $400,000 last year, and a profit of $75,000 on revenue of $500,000 this year. Its selling prices, unit variable costs and fixed costs did not change. What is its C/S ratio? Give your answer as a percentage, to the nearest whole number.",
      answer: { value: 35, dp: 0, unit: "%" },
      steps: [
        "Change in profit = $75,000 - $40,000 = $35,000.",
        "Change in revenue = $500,000 - $400,000 = $100,000.",
        "Fixed costs did not change, so the extra profit is extra contribution.",
        "C/S ratio = $35,000 ÷ $100,000 x 100 = 35%."
      ],
      why: "With fixed costs unchanged, a change in profit equals the change in contribution, so change in profit ÷ change in revenue gives the C/S ratio.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2c-09", o: "c2c", type: "num", marks: 2, diff: 2,
      stem: "Dunmavex Co sells products A and B in a constant ratio of 2 units of A to 1 unit of B. A sells for $20 with a variable cost of $12; B sells for $50 with a variable cost of $25. What is the C/S ratio of the mix? Give your answer as a percentage, to one decimal place.",
      answer: { value: 45.6, dp: 1, unit: "%" },
      steps: [
        "Revenue per batch (2 A + 1 B) = 2 x $20 + $50 = $90.",
        "Contribution per batch = 2 x $8 + $25 = $41.",
        "C/S ratio = $41 ÷ $90 x 100 = 45.56%, so 45.6%."
      ],
      why: "With a mix in units, build a batch in the mix ratio and divide its contribution by its revenue.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2c-10", o: "c2c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) A rise in fixed costs lowers the C/S ratio. (2) If the selling price and the variable cost per unit both rise by the same amount, the C/S ratio falls. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: the C/S ratio uses contribution, which fixed costs do not affect.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: contribution stays the same while revenue per unit rises." },
      why: "Fixed costs do not enter the C/S ratio. If price and unit cost rise by the same amount, contribution per unit is unchanged but price is higher, so the ratio falls.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2c-11", o: "c2c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following would raise the C/S ratio of a single product?",
      options: [
        "A rise in the selling price, with unit variable cost unchanged",
        "A cut in fixed costs",
        "A fall in the variable cost per unit, with the price unchanged",
        "A rise in sales volume",
        "A rise in the variable cost per unit, with the price unchanged"
      ],
      answer: [0, 2],
      wrong: { 1: "Fixed costs do not enter the C/S ratio.", 3: "Volume changes total contribution and revenue in proportion, so the ratio is unchanged.", 4: "Higher unit cost lowers contribution per $1 of sales." },
      why: "C/S ratio = (price - unit variable cost) ÷ price. A higher price or a lower unit variable cost raises it; fixed costs and volume do not change it.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2c-12", o: "c2c", type: "mc", marks: 2, diff: 2,
      stem: "Leila, sales director of Elmbrisa Co, must choose which of two products to promote with an advertising campaign expected to add $100,000 of revenue to whichever is chosen. Product F has a C/S ratio of 32% and product G a C/S ratio of 41%. Fixed costs are unaffected. Which statement is correct?",
      options: [
        "Promote F: it has the lower C/S ratio, so it needs more help",
        "Promote G: the extra revenue would add $9,000 more contribution",
        "Promote G: the extra revenue would add $41,000 more contribution",
        "Either: the same revenue adds the same profit"
      ],
      answer: 1,
      wrong: { 0: "The aim is the most extra contribution, which comes from the higher ratio.", 2: "$41,000 is G's whole extra contribution, not the difference from F.", 3: "The same revenue earns different contribution at different C/S ratios." },
      why: "$100,000 of extra revenue adds $41,000 of contribution for G and $32,000 for F, so G adds $9,000 more.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2c-13", o: "c2c", type: "num", marks: 2, diff: 2,
      stem: "Felbrandt Co sells a product for $75, with a variable cost of $45, giving a C/S ratio of 40%. Its supplier will raise material prices next year, adding $6 to the variable cost per unit. The selling price will not change. What will the new C/S ratio be? Give your answer as a percentage, to the nearest whole number.",
      answer: { value: 32, dp: 0, unit: "%" },
      steps: [
        "New variable cost = $45 + $6 = $51.",
        "New contribution = $75 - $51 = $24.",
        "New C/S ratio = $24 ÷ $75 x 100 = 32%."
      ],
      why: "A higher unit variable cost at the same price cuts contribution per $1 of sales from 40 cents to 32 cents.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-14", o: "c2c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the C/S ratio true or false?",
      rows: [
        "It is also called the profit-volume ratio.",
        "For one product, it is the same at every level of sales.",
        "For a mix, it is the simple average of the products' ratios.",
        "Break-even revenue is fixed costs multiplied by the C/S ratio."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "The C/S ratio is the P/V ratio and is constant for one product under CVP's assumptions. A mix's ratio is weighted by revenue, and break-even revenue is fixed costs divided by the ratio.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2c-15", o: "c2c", type: "mc", marks: 2, diff: 3,
      stem: "Garnivo Co sells products P and Q in a constant mix in which Q's revenue is three times P's. P has a C/S ratio of 50% and Q 30%. Fixed costs are $70,000. How much revenue from Q is earned at the break-even point?",
      options: ["$200,000", "$150,000", "$233,333", "$50,000"],
      answer: 1,
      wrong: { 0: "This is the total break-even revenue of the mix, not Q's share.", 2: "This divides fixed costs by Q's ratio alone, as if only Q were sold.", 3: "This is P's share of break-even revenue." },
      why: "Weighted C/S = (1 x 50% + 3 x 30%) ÷ 4 = 35%. Break-even revenue = $70,000 ÷ 0.35 = $200,000, of which Q earns three quarters: $150,000.",
      rev: ["solve", "fact"]
    },
    // c2d: target profit
    {
      id: "c2d-01", o: "c2d", type: "num", marks: 2, diff: 1,
      stem: "Harnovex Co sells one product with a contribution of $15 a unit. Fixed costs are $90,000 and it wants a profit of $30,000. How many units must it sell? Give your answer to the nearest unit.",
      answer: { value: 8000, dp: 0, unit: "units" },
      steps: [
        "Required contribution = $90,000 + $30,000 = $120,000.",
        "Units needed = $120,000 ÷ $15 = 8,000 units."
      ],
      why: "Contribution must cover fixed costs and then provide the target profit: units = (fixed costs + target profit) ÷ contribution per unit.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2d-02", o: "c2d", type: "num", marks: 2, diff: 1,
      stem: "Inchavo Co has a C/S ratio of 35% and fixed costs of $150,000. What sales revenue does it need to make a profit of $60,000? Give your answer to the nearest $.",
      answer: { value: 600000, dp: 0, unit: "$" },
      steps: [
        "Required contribution = $150,000 + $60,000 = $210,000.",
        "Revenue needed = $210,000 ÷ 0.35 = $600,000."
      ],
      why: "Revenue for a target = (fixed costs + target profit) ÷ C/S ratio.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2d-03", o: "c2d", type: "mc", marks: 2, diff: 3,
      stem: "Jorvale Co sells one product with a contribution of $20 a unit and has fixed costs of $100,000. Its owners want a profit after tax of $45,000, and tax is 25% of profit. How many units must it sell?",
      options: ["7,250 units", "5,000 units", "3,000 units", "8,000 units"],
      answer: 3,
      wrong: { 0: "This uses the after-tax target without grossing it up for tax.", 1: "This covers fixed costs only: it is the break-even point.", 2: "This covers the pre-tax profit only, ignoring fixed costs." },
      why: "Pre-tax profit = $45,000 ÷ (1 - 0.25) = $60,000. Units = ($100,000 + $60,000) ÷ $20 = 8,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2d-04", o: "c2d", type: "num", marks: 2, diff: 2,
      stem: "Kelvorin Co plans to sell 10,000 units next year. Variable cost is $18 a unit, fixed costs are $120,000 and it wants a profit of $50,000. What selling price per unit does it need? Give your answer to the nearest $.",
      answer: { value: 35, dp: 0, unit: "$" },
      steps: [
        "Required contribution = $120,000 + $50,000 = $170,000.",
        "Contribution per unit = $170,000 ÷ 10,000 = $17.",
        "Price = $18 + $17 = $35."
      ],
      why: "Turn the target formula round: the contribution each unit must earn, plus its variable cost, gives the price.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2d-05", o: "c2d", type: "num", marks: 2, diff: 2,
      stem: "Lissavant Co sells products A and B in a constant ratio of 1 A to 3 B. A earns a contribution of $20 a unit and B $12. Fixed costs are $84,000 and the target profit is $28,000. How many units of B must be sold? Give your answer to the nearest unit.",
      answer: { value: 6000, dp: 0, unit: "units" },
      steps: [
        "Contribution per batch (1 A + 3 B) = $20 + 3 x $12 = $56.",
        "Batches needed = ($84,000 + $28,000) ÷ $56 = 2,000.",
        "Units of B = 2,000 x 3 = 6,000."
      ],
      why: "With a constant mix in units, find the batches needed for the target, then multiply by B's number in each batch.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2d-06", o: "c2d", type: "mc", marks: 2, diff: 3,
      stem: "Morlaine Co has a C/S ratio of 45% and fixed costs of $100,000. It wants its profit to be 20% of sales revenue. What sales revenue does it need?",
      options: ["$222,222", "$500,000", "$153,846", "$400,000"],
      answer: 3,
      wrong: { 0: "This is break-even revenue, ignoring the profit target.", 1: "This divides by the profit margin alone.", 2: "This adds the margin to the C/S ratio instead of deducting it." },
      why: "Profit = 0.45R - $100,000 = 0.20R, so 0.25R = $100,000 and R = $400,000. A margin target comes off the C/S ratio.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2d-07", o: "c2d", type: "num", marks: 2, diff: 1,
      stem: "Nantrova Co earns a contribution of $8 a unit. It is planning an advertising campaign costing $24,000, with price and unit cost unchanged. How many extra units must it sell to pay for the campaign? Give your answer to the nearest unit.",
      answer: { value: 3000, dp: 0, unit: "units" },
      steps: [
        "The campaign adds $24,000 to fixed costs.",
        "Extra units = $24,000 ÷ $8 = 3,000 units."
      ],
      why: "A fixed cost is covered by contribution, so the campaign must generate $24,000 of extra contribution: 3,000 units at $8.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2d-08", o: "c2d", type: "mc", marks: 2, diff: 1,
      stem: "Units needed for a target profit = (fixed costs + ________) ÷ contribution per unit. Which words correctly complete this formula?",
      options: ["variable costs", "break-even units", "selling price", "target profit"],
      answer: 3,
      wrong: { 0: "Variable costs are already deducted in contribution per unit.", 1: "Break-even units are an answer, not part of the required contribution.", 2: "The selling price is already in contribution per unit." },
      why: "Contribution must cover fixed costs and then the target profit, so the two are added before dividing.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2d-09", o: "c2d", type: "num", marks: 2, diff: 2,
      stem: "Orrinvex Co sells several products in a constant mix with a weighted C/S ratio of 40%. Fixed costs are $200,000. What sales revenue does it need to earn a profit of $50,000? Give your answer to the nearest $.",
      answer: { value: 625000, dp: 0, unit: "$" },
      steps: [
        "Required contribution = $200,000 + $50,000 = $250,000.",
        "Revenue needed = $250,000 ÷ 0.40 = $625,000."
      ],
      why: "For a constant mix, the weighted C/S ratio converts the required contribution into revenue.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2d-10", o: "c2d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about target profits. (1) Break-even is the volume needed for a target profit of nil. (2) If the target is a profit after tax, it can be used as it stands in the target profit formula. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: an after-tax target must be grossed up to pre-tax profit.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: with a target of nil the formula gives break-even." },
      why: "The target formula with a target of nil is the break-even formula. Contribution and fixed costs are pre-tax, so an after-tax target must be grossed up.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2d-11", o: "c2d", type: "num", marks: 2, diff: 2,
      stem: "Owen, owner of Pendlora Co, sells 12,000 units a year at $50 each, with a variable cost of $30. He plans to cut the price to $45 to win market share. Fixed costs will not change. How many units must he sell at the new price to keep total profit the same? Give your answer to the nearest unit.",
      answer: { value: 16000, dp: 0, unit: "units" },
      steps: [
        "Current contribution = 12,000 x ($50 - $30) = $240,000.",
        "New contribution per unit = $45 - $30 = $15.",
        "Units needed = $240,000 ÷ $15 = 16,000 units."
      ],
      why: "With fixed costs unchanged, keeping profit the same means keeping total contribution at $240,000 at the lower unit contribution.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2d-12", o: "c2d", type: "num", marks: 2, diff: 2,
      stem: "Quenvalo Co has capital employed of $500,000 and wants a return of 12% on it. Its product earns a contribution of $25 a unit and fixed costs are $140,000. How many units must it sell? Give your answer to the nearest unit.",
      answer: { value: 8000, dp: 0, unit: "units" },
      steps: [
        "Target profit = $500,000 x 12% = $60,000.",
        "Required contribution = $140,000 + $60,000 = $200,000.",
        "Units needed = $200,000 ÷ $25 = 8,000 units."
      ],
      why: "A target return on capital is turned into a target profit first, then added to fixed costs.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2d-13", o: "c2d", type: "match", marks: 2, diff: 2,
      stem: "Rathvenna Co has a target profit for next year. What happens to the number of units it must sell to reach it if each of the following changes alone?",
      rows: [
        "The target profit is raised",
        "Variable cost per unit falls",
        "Fixed costs rise",
        "The selling price is cut"
      ],
      cols: ["More units", "Fewer units", "No change"],
      answer: [0, 1, 0, 0],
      why: "Units = (fixed costs + target) ÷ contribution per unit. A higher target or fixed costs raise the numerator; a lower price cuts contribution; a lower unit cost raises it, so fewer units are needed.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2d-14", o: "c2d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following gives the sales revenue needed to reach a target profit?",
      options: [
        "(Fixed costs + target profit) ÷ C/S ratio",
        "(Fixed costs + target profit) x C/S ratio",
        "Fixed costs ÷ C/S ratio + target profit",
        "(Fixed costs - target profit) ÷ C/S ratio"
      ],
      answer: 0,
      wrong: { 1: "Multiplying by the C/S ratio gives a smaller number, not the revenue needed.", 2: "This converts only fixed costs into revenue; the target also needs revenue at the C/S ratio.", 3: "The target adds to what contribution must cover; it is not deducted." },
      why: "Each $1 of sales earns contribution equal to the C/S ratio, so the revenue needed is the required contribution divided by the ratio.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2d-15", o: "c2d", type: "num", marks: 2, diff: 2,
      stem: "Selvarith Co sells a product for $25 with a variable cost of $15. Fixed costs are $64,000 and the target profit is $36,000. What sales revenue is needed? Give your answer to the nearest $.",
      answer: { value: 250000, dp: 0, unit: "$" },
      steps: [
        "C/S ratio = ($25 - $15) ÷ $25 = 40%.",
        "Required contribution = $64,000 + $36,000 = $100,000.",
        "Revenue needed = $100,000 ÷ 0.40 = $250,000 (10,000 units at $25)."
      ],
      why: "Revenue for a target = (fixed costs + target profit) ÷ C/S ratio; the same answer comes from 10,000 units x $25.",
      rev: ["solve", "fact"]
    },
    // c2e: break-even and profit-volume charts
    {
      id: "c2e-01", o: "c2e", type: "mc", marks: 2, diff: 1,
      stem: "On a break-even chart, where does the total cost line meet the vertical axis?",
      options: ["At the origin", "At the break-even point", "At the level of fixed costs", "At the level of variable costs"],
      answer: 2,
      wrong: { 0: "Revenue and variable cost start at the origin; total cost includes fixed costs even with no output.", 1: "Break-even is where total cost meets the revenue line, not the axis.", 3: "Variable costs are nil at zero output." },
      why: "At zero output there are no variable costs, so total cost equals fixed costs, which is where the line starts.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2e-02", o: "c2e", type: "num", marks: 2, diff: 2,
      stem: "The break-even chart below is for Tarrovin Co's only product. What is its break-even point? Give your answer in units, to the nearest unit.",
      chart: { kind: "line", title: "Tarrovin Co: break-even chart", x: "Units sold", y: "$", series: [{ label: "Sales revenue", points: [[0, 0], [5000, 200000], [10000, 400000]] }, { label: "Total cost", points: [[0, 120000], [5000, 240000], [10000, 360000]] }] },
      answer: { value: 7500, dp: 0, unit: "units" },
      steps: [
        "Fixed costs = total cost at zero output = $120,000.",
        "Price = $400,000 ÷ 10,000 = $40; variable cost = ($360,000 - $120,000) ÷ 10,000 = $24.",
        "Contribution per unit = $40 - $24 = $16.",
        "Break-even = $120,000 ÷ $16 = 7,500 units, where the two lines cross."
      ],
      why: "The lines cross where revenue equals total cost. The chart's figures give fixed costs, price and unit cost, and break-even = fixed costs ÷ contribution per unit.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2e-03", o: "c2e", type: "num", marks: 2, diff: 2,
      stem: "The profit-volume chart below is for Ulbrenta Co. What is its C/S ratio? Give your answer as a percentage, to the nearest whole number.",
      chart: { kind: "line", title: "Ulbrenta Co: profit-volume chart", x: "Sales revenue ($)", y: "Profit ($)", series: [{ label: "Profit", points: [[0, -60000], [250000, 15000], [500000, 90000]] }] },
      answer: { value: 30, dp: 0, unit: "%" },
      steps: [
        "Profit rises from -$60,000 at nil revenue to $90,000 at $500,000.",
        "Change in profit = $90,000 - (-$60,000) = $150,000.",
        "C/S ratio = slope = $150,000 ÷ $500,000 x 100 = 30%."
      ],
      why: "When the horizontal axis is revenue, the slope of the profit line is the contribution per $1 of sales, the C/S ratio.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2e-04", o: "c2e", type: "num", marks: 2, diff: 2,
      stem: "The profit-volume chart below is for Vennaro Co. What is its break-even revenue? Give your answer to the nearest $.",
      chart: { kind: "line", title: "Vennaro Co: profit-volume chart", x: "Sales revenue ($)", y: "Profit ($)", series: [{ label: "Profit", points: [[0, -48000], [200000, 2000], [400000, 52000]] }] },
      answer: { value: 192000, dp: 0, unit: "$" },
      steps: [
        "Fixed costs = loss at nil revenue = $48,000.",
        "C/S ratio = ($52,000 + $48,000) ÷ $400,000 = 25%.",
        "Break-even revenue = $48,000 ÷ 0.25 = $192,000."
      ],
      why: "The P/V line starts at minus fixed costs and its slope is the C/S ratio; it crosses zero at fixed costs ÷ C/S ratio.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2e-05", o: "c2e", type: "mc", marks: 2, diff: 2,
      stem: "On a profit-volume chart with units sold on the horizontal axis, what does the slope of the profit line show?",
      options: [
        "The selling price per unit",
        "The variable cost per unit",
        "The contribution per unit",
        "The fixed cost per unit"
      ],
      answer: 2,
      wrong: { 0: "Each unit sold adds its price less its variable cost to profit, not its whole price.", 1: "The variable cost is a cost; profit rises by what is left after it.", 3: "Fixed costs are where the line starts, not its slope." },
      why: "Each extra unit sold adds its contribution to profit, so against units the slope is contribution per unit; against revenue it is the C/S ratio.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2e-06", o: "c2e", type: "mc", marks: 2, diff: 2,
      stem: "How does a contribution chart differ from a basic break-even chart?",
      options: [
        "It shows a variable cost line, so contribution can be read at any volume",
        "It shows profit only, starting at minus fixed costs",
        "It plots several products in order of C/S ratio",
        "It shows a fixed cost line parallel to the horizontal axis"
      ],
      answer: 0,
      wrong: { 1: "That describes a profit-volume chart.", 2: "That describes a multi-product profit-volume chart.", 3: "A basic break-even chart usually shows this fixed cost line; a contribution chart replaces it with variable cost." },
      why: "A contribution chart draws variable cost from the origin with total cost parallel above it, so the gap between revenue and variable cost, contribution, is visible.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2e-07", o: "c2e", type: "match", marks: 2, diff: 2,
      stem: "On a profit-volume chart for one product, with revenue on the horizontal axis, what does each feature show?",
      rows: [
        "Where the profit line crosses the horizontal axis",
        "Where the profit line meets the vertical axis",
        "The slope of the profit line",
        "The distance along the horizontal axis from break-even to budgeted sales"
      ],
      cols: ["Break-even revenue", "Fixed costs, as a loss", "C/S ratio", "Margin of safety"],
      answer: [0, 1, 2, 3],
      why: "The line starts at minus fixed costs, rises at the C/S ratio and crosses zero at break-even; the gap from there to budget is the margin of safety.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2e-08", o: "c2e", type: "mc", marks: 2, diff: 2,
      stem: "Wraxelle Co sells three products. Product P has a C/S ratio of 35%, Q 50% and R 20%. In what order are they plotted on a multi-product profit-volume chart?",
      options: ["Q, P, R", "P, Q, R", "R, P, Q", "Q, R, P"],
      answer: 0,
      wrong: { 1: "This is the order they are listed, not the order of C/S ratio.", 2: "This is lowest ratio first, the reverse of the rule.", 3: "R has the lowest ratio, so it comes last, not second." },
      why: "Products are plotted from the highest C/S ratio to the lowest, so the line is steepest first: Q (50%), P (35%), R (20%).",
      rev: ["solve", "fact"]
    },
    {
      id: "c2e-09", o: "c2e", type: "num", marks: 2, diff: 3,
      stem: "Yelverne Co has fixed costs of $150,000 and sells the three products below. It draws a multi-product profit-volume chart, adding the products in order of C/S ratio. At what total revenue does the plotted line cross break-even? Give your answer to the nearest $.",
      table: { caption: "Yelverne Co: budget", head: ["Product", "Revenue ($)", "Contribution ($)"], rows: [["A", "250,000", "75,000"], ["B", "200,000", "120,000"], ["C", "150,000", "60,000"]] },
      answer: { value: 275000, dp: 0, unit: "$" },
      steps: [
        "C/S ratios: A 30%, B 60%, C 40%; order B, C, A.",
        "After B: revenue $200,000, profit -$150,000 + $120,000 = -$30,000.",
        "C earns 40%, so it needs $30,000 ÷ 0.40 = $75,000 of revenue to cover the rest.",
        "Break-even on the plotted line = $200,000 + $75,000 = $275,000."
      ],
      why: "On the multi-product chart, products are added highest C/S ratio first; break-even falls inside C's segment, after B's revenue plus enough of C's.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2e-10", o: "c2e", type: "mc", marks: 2, diff: 3,
      stem: "On a multi-product profit-volume chart, a straight line is drawn from minus fixed costs to the end point of the bent line of products. What does this straight line show?",
      options: [
        "The profit if the products are sold in the budgeted constant mix",
        "The profit if only the product with the highest C/S ratio is sold",
        "The fixed costs of each product",
        "The profit if the products are sold in order of C/S ratio"
      ],
      answer: 0,
      wrong: { 1: "Selling only the best product is shown by the first, steepest segment.", 2: "Fixed costs are shown at the start of the line, not by its slope.", 3: "Selling in order of C/S ratio is what the bent line shows." },
      why: "The straight line has the slope of the weighted C/S ratio, so it shows profit as revenue grows with every product in its budgeted share.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2e-11", o: "c2e", type: "mc", marks: 2, diff: 1,
      stem: "On a break-even chart, the margin of safety is the horizontal distance between ________. Which words correctly complete this sentence?",
      options: [
        "zero output and the break-even point",
        "the break-even point and budgeted sales",
        "the fixed cost line and the total cost line",
        "the revenue line and the total cost line"
      ],
      answer: 1,
      wrong: { 0: "This is the distance to break-even, the loss-making range.", 2: "The gap between these lines is a vertical distance: variable cost.", 3: "The vertical gap between these lines is profit or loss." },
      why: "The margin of safety is how far sales can fall from budget to break-even, read along the volume axis.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2e-12", o: "c2e", type: "num", marks: 2, diff: 3,
      stem: "The break-even chart below is for Zanderby Co's only product. Budgeted sales are 6,500 units. What is the margin of safety as a percentage of budgeted sales? Give your answer to one decimal place.",
      chart: { kind: "line", title: "Zanderby Co: break-even chart", x: "Units sold", y: "$", series: [{ label: "Sales revenue", points: [[0, 0], [4000, 240000], [8000, 480000]] }, { label: "Total cost", points: [[0, 150000], [4000, 270000], [8000, 390000]] }] },
      answer: { value: 23.1, dp: 1, unit: "%" },
      steps: [
        "Price = $480,000 ÷ 8,000 = $60; fixed costs = $150,000.",
        "Variable cost = ($390,000 - $150,000) ÷ 8,000 = $30; contribution = $30.",
        "Break-even = $150,000 ÷ $30 = 5,000 units.",
        "Margin of safety = (6,500 - 5,000) ÷ 6,500 x 100 = 23.08%, so 23.1%."
      ],
      why: "Read fixed costs, price and unit cost from the chart, find break-even, then compare it with budgeted sales.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2e-13", o: "c2e", type: "mc", marks: 2, diff: 3,
      stem: "Consider these two statements about a multi-product profit-volume chart. (1) The bent line is steepest at first because the products with the highest C/S ratios are plotted first. (2) The break-even point read from the bent line is the one the business will reach if it sells the products in a constant mix. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: the constant-mix break-even is on the straight line, and comes later.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: the highest ratio gives the steepest slope." },
      why: "Plotting highest C/S ratio first makes the line steepest at the start. Its break-even assumes the best products sell first; a constant mix follows the straight line.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2e-14", o: "c2e", type: "mc", marks: 2, diff: 2,
      stem: "Ambravo Co draws a profit-volume chart, with units on the horizontal axis. Fixed costs then rise, with price and unit variable cost unchanged. How does the profit line change?",
      options: [
        "It becomes steeper and break-even moves left",
        "It shifts up, keeping its slope, and break-even moves left",
        "It becomes flatter and break-even moves right",
        "It shifts down, keeping its slope, and break-even moves right"
      ],
      answer: 3,
      wrong: { 0: "The slope is contribution per unit, which has not changed.", 1: "Higher fixed costs mean a bigger loss at nil sales, so the line moves down.", 2: "The slope is unchanged; only the starting point moves." },
      why: "Higher fixed costs lower the starting point; the slope, contribution per unit, stays the same, so the line crosses zero at a higher volume.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2e-15", o: "c2e", type: "mc", marks: 2, diff: 2,
      stem: "On a contribution chart for one product, which two lines are parallel?",
      options: [
        "The sales revenue line and the total cost line",
        "The fixed cost line and the revenue line",
        "The revenue line and the variable cost line",
        "The total cost line and the variable cost line"
      ],
      answer: 3,
      wrong: { 0: "Revenue rises faster than total cost, so the lines cross at break-even.", 1: "Revenue rises with volume; fixed cost does not.", 2: "Revenue rises by the price per unit and variable cost by less, so they spread apart." },
      why: "Total cost is variable cost plus a constant fixed cost, so the two lines rise at the same rate, a fixed cost apart.",
      rev: ["solve", "fact"]
    },
    // c2f: limits of CVP
    {
      id: "c2f-01", o: "c2f", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are limitations of cost-volume-profit analysis?",
      options: [
        "It cannot show the profit at a planned level of sales",
        "Selling prices often have to fall to sell more units",
        "It cannot be used for a business with more than one product",
        "Fixed costs may step up when output passes a certain level",
        "It ignores the contribution earned by each unit"
      ],
      answer: [1, 3],
      wrong: { 0: "Finding profit at a planned volume is what CVP does.", 2: "Multi-product CVP works with a weighted average, given a constant mix.", 4: "Contribution is the basis of CVP." },
      why: "CVP assumes a constant price and fixed costs that do not change. In practice prices fall to win volume and fixed costs step up with capacity.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2f-02", o: "c2f", type: "mc", marks: 2, diff: 2,
      stem: "Aurevanta Co's break-even analysis for its only product assumes a selling price of $20 at every volume. Its marketing manager says that to sell more than 30,000 units, the price would have to fall to $17. Budgeted sales are 40,000 units. What is the main problem with the analysis?",
      options: [
        "The C/S ratio will be overstated above 30,000 units",
        "Fixed costs will be understated above 30,000 units",
        "The break-even point will be overstated at any volume",
        "The sales mix will change above 30,000 units"
      ],
      answer: 0,
      wrong: { 1: "The price change affects revenue, not fixed costs.", 2: "Below 30,000 units the $20 price holds, so the analysis is right there.", 3: "Aurevanta sells one product, so there is no mix." },
      why: "A lower price above 30,000 units means contribution per unit, and the C/S ratio, are lower than the analysis assumes: revenue is not a straight line.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2f-03", o: "c2f", type: "mc", marks: 2, diff: 2,
      stem: "Bellacorne Co's CVP model was built from costs at output of 20,000 to 30,000 units. The board now asks for the profit at 55,000 units, which would need a second factory. Why should the model's answer be treated with care?",
      options: [
        "CVP cannot calculate profit at volumes above break-even",
        "The C/S ratio is always lower at high volumes",
        "55,000 units is outside the relevant range on which the model is based",
        "Fixed costs per unit would be higher at 55,000 units"
      ],
      answer: 2,
      wrong: { 0: "CVP can give profit at any volume, but the answer depends on its assumptions holding.", 1: "Unit costs may fall or rise at high volume; nothing says the ratio must be lower.", 3: "Fixed cost per unit usually falls with volume; the issue is that total fixed costs will step up." },
      why: "Cost behaviour was measured between 20,000 and 30,000 units. A second factory steps up fixed costs and may change unit costs, so the straight lines no longer hold.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2f-04", o: "c2f", type: "mc", marks: 2, diff: 2,
      stem: "Calderix Co sells two products. Its break-even revenue is based on a budgeted mix in which 60% of revenue comes from its high-margin product. Sales of the low-margin product are now growing faster. What will happen to the true break-even revenue?",
      options: [
        "It will fall, because total revenue is growing",
        "It will fall, because more units are being sold",
        "It will stay the same, because fixed costs are unchanged",
        "It will rise, because the weighted C/S ratio falls"
      ],
      answer: 3,
      wrong: { 0: "Break-even depends on the C/S ratio and fixed costs, not on how much is sold.", 1: "More units widen the margin of safety; they do not move break-even.", 2: "Break-even revenue also depends on the mix through the weighted C/S ratio." },
      why: "Multi-product CVP assumes a constant mix. A shift towards the low-margin product lowers the weighted C/S ratio, so more revenue is needed to break even.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2f-05", o: "c2f", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the limits of cost-volume-profit analysis true or false?",
      rows: [
        "Cost-volume-profit analysis allows for the time value of money.",
        "Errors in splitting semi-variable costs affect the break-even point.",
        "Stepped fixed costs can give more than one break-even point.",
        "Cost-volume-profit analysis assumes figures are known with certainty."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 0],
      why: "CVP is a single-period model with no discounting. It needs costs split into fixed and variable parts, so errors flow through; stepped fixed costs create several break-even points; and it treats figures as certain.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2f-06", o: "c2f", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Cost-volume-profit analysis is more reliable for a small change in volume than for a large one. (2) Cost-volume-profit analysis takes account of the reaction of competitors to a price change. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: CVP takes the price and volume as given and models no reactions.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: small changes stay within the relevant range." },
      why: "A small change is likely to stay inside the relevant range where CVP's straight lines hold. CVP models no market reactions; they must be judged separately.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2f-07", o: "c2f", type: "mc", marks: 2, diff: 1,
      stem: "Cost-volume-profit analysis gives reliable answers only within the ________ range. Which word correctly completes this sentence?",
      options: ["competitive", "budgeted", "relevant", "profitable"],
      answer: 2,
      wrong: { 0: "There is no 'competitive range' in CVP.", 1: "The budget is one volume; CVP holds over a range around current activity.", 3: "CVP applies to losses as well as profits." },
      why: "The relevant range is the band of activity over which fixed costs stay fixed and price and unit variable cost stay constant.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2f-08", o: "c2f", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a limitation of cost-volume-profit analysis?",
      options: [
        "It assumes a constant sales mix",
        "It assumes production equals sales",
        "It shows the effect of a change in price on profit",
        "It treats all costs as either fixed or variable"
      ],
      answer: 2,
      wrong: { 0: "A constant mix rarely holds, so this is a limitation.", 1: "Inventory changes do occur, so this is a limitation.", 3: "Many costs are semi-variable or stepped, so this is a limitation." },
      why: "Showing how a price change affects profit and break-even is one of CVP's uses, not a weakness.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2f-09", o: "c2f", type: "mc", marks: 2, diff: 2,
      stem: "Ravi, management accountant at Dornavic Co, is unsure of next year's variable cost per unit, which could be anywhere between $14 and $18. How can he best make the break-even analysis useful despite this?",
      options: [
        "Use the lowest cost, so that break-even is as low as possible",
        "Work out break-even at several costs to see how sensitive it is",
        "Leave variable costs out until they are known",
        "Use absorption costing instead of contribution"
      ],
      answer: 1,
      wrong: { 0: "Picking the best case hides the risk instead of showing it.", 2: "Break-even cannot be found without variable cost.", 3: "Absorption costing does not remove uncertainty and blurs fixed and variable costs." },
      why: "CVP treats figures as certain. Sensitivity analysis, re-working break-even across the possible costs, shows how much the answer depends on the estimate.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2f-10", o: "c2f", type: "mc", marks: 2, diff: 2,
      stem: "Elstrova Co runs a hotel. Most of its costs are fixed, but cleaning, laundry and energy rise partly with the number of guests. What is the main risk in using cost-volume-profit analysis to find its break-even occupancy?",
      options: [
        "Hotels have no variable costs, so CVP cannot apply",
        "The split of semi-variable costs into fixed and variable parts may be wrong",
        "Room prices are always constant, so CVP overstates risk",
        "CVP can only be used by manufacturers"
      ],
      answer: 1,
      wrong: { 0: "Cleaning, laundry and energy are partly variable.", 2: "Hotel prices often vary by season and demand, which is a further limitation.", 3: "CVP applies to any business with fixed and variable costs." },
      why: "Semi-variable costs must be split by an estimate such as the high-low method. If the split is wrong, contribution per guest and break-even are wrong too.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2f-11", o: "c2f", type: "mc", marks: 2, diff: 2,
      stem: "Why is cost-volume-profit analysis less useful for a long-term decision, such as whether to build a new factory?",
      options: [
        "Over the long term, fixed costs change and money has a time value",
        "Over the long term, contribution per unit is always nil",
        "Over the long term, a business never reaches a break-even point at all",
        "Over the long term, all costs are fixed"
      ],
      answer: 0,
      wrong: { 1: "Contribution does not disappear over time.", 2: "A break-even level of activity still exists, but its inputs change.", 3: "Over the long term all costs become variable, not fixed." },
      why: "CVP is a short-term, single-period model. Over years, capacity and fixed costs change and cash flows need discounting, which CVP does not do.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2f-12", o: "c2f", type: "num", marks: 2, diff: 3,
      stem: "Fenmarra Co sells products L and M. L earns a contribution of $12 a unit and M $36. Fixed costs are $180,000. Its break-even analysis assumes the two sell in equal numbers, but the mix is expected to become 3 units of L to 1 unit of M. What will the break-even point be in total units under the new mix? Give your answer to the nearest unit.",
      answer: { value: 10000, dp: 0, unit: "units" },
      steps: [
        "New mix: contribution per batch (3 L + 1 M) = 3 x $12 + $36 = $72, so $18 a unit.",
        "Break-even = $180,000 ÷ $18 = 10,000 units.",
        "Under the budgeted 1:1 mix it was $180,000 ÷ $24 = 7,500 units."
      ],
      why: "Multi-product break-even holds only for the mix assumed. A shift towards the lower-contribution product lowers the average and raises break-even.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2f-13", o: "c2f", type: "match", marks: 2, diff: 2,
      stem: "Gallovenna Co's directors have raised the concerns below about its CVP analysis. Match each concern to the assumption it questions.",
      rows: [
        "We hold far more finished goods at year end than at the start",
        "Our biggest customer wants a discount on orders over 1,000 units",
        "Overtime is paid at time and a half once the factory is busy",
        "Customers are moving to our cheaper range"
      ],
      cols: ["Production equals sales", "Constant selling price", "Constant variable cost per unit", "Constant sales mix"],
      answer: [0, 1, 2, 3],
      why: "Rising inventory breaks production equals sales; volume discounts on price break constant price; overtime premiums raise unit labour cost; a move to a cheaper range changes the mix.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2f-14", o: "c2f", type: "mc", marks: 2, diff: 3,
      stem: "Harblenzo Co's CVP analysis shows that a price cut of 10% would raise profit if sales volume rose by 30%. Which further information would be most useful before deciding?",
      options: [
        "The fixed overhead absorption rate per unit",
        "Evidence on how far demand responds to price, and on competitors' likely reaction",
        "Last year's break-even point",
        "The C/S ratio before the price cut"
      ],
      answer: 1,
      wrong: { 0: "Absorbed overhead per unit does not change total fixed costs or the decision.", 2: "Last year's break-even is history; the question is what happens next.", 3: "The current C/S ratio is already in the analysis." },
      why: "CVP takes the 30% rise in volume as given. Whether it happens depends on demand's response to price and on competitors, which CVP does not model.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2f-15", o: "c2f", type: "mc", marks: 2, diff: 2,
      stem: "Invrella Co hires an extra supervisor for every 5,000 units of output above 10,000 units. What does this mean for its cost-volume-profit analysis?",
      options: [
        "There may be more than one break-even point",
        "Contribution per unit rises with output",
        "The C/S ratio falls to nil above 10,000 units",
        "The margin of safety cannot be calculated"
      ],
      answer: 0,
      wrong: { 1: "A supervisor is a fixed cost; contribution per unit is unchanged.", 2: "The C/S ratio is unaffected by fixed costs.", 3: "It can be calculated once the right level of fixed cost is used." },
      why: "Stepped fixed costs mean each step needs more contribution, so profit can fall back below zero after a step and break-even can occur more than once.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2b-16", o: "c2b", type: "num", marks: 2, diff: 2,
      stem: "Ludlow Lamps Co sells a single desk lamp at $48. This year its variable cost is $30 a lamp and its fixed costs are $243,000. For next year it has signed a new contract with an automated warehouse: fixed costs will rise to $270,000, but variable cost will fall to $28 a lamp because handling is cheaper. The selling price will not change. What is Ludlow's break-even point for next year, in lamps?",
      answer: { value: 13500, dp: 0, unit: "lamps" },
      steps: [
        "Contribution per lamp next year = $48 − $28 = $20.",
        "Break-even = $270,000 ÷ $20 = 13,500 lamps."
      ],
      why: "Break-even units = fixed costs ÷ contribution per unit, using next year's figures for both. This year's break-even was $243,000 ÷ $18 = 13,500 too: the two changes offset each other.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2b-17", o: "c2b", type: "mc", marks: 2, diff: 2,
      stem: "Selby Kayaks Co makes one sea kayak, sold through outdoor shops at $600. Variable costs are $360 a kayak and fixed costs are $960,000 a year. The budget for next year is to sell 5,000 kayaks. The bank, which is reviewing Selby's loan, has asked how far sales could fall short of budget before Selby made a loss. What is the margin of safety, as a percentage of budgeted sales?",
      options: ["25%", "80%", "20%", "40%"],
      answer: 2,
      wrong: { 0: "This divides the margin of safety by break-even sales (1,000 ÷ 4,000) instead of budgeted sales.", 1: "This is break-even as a share of budget (4,000 ÷ 5,000), not the margin above it.", 3: "This is the C/S ratio ($240 ÷ $600), not the margin of safety." },
      why: "Break-even = $960,000 ÷ $240 = 4,000 kayaks. Margin of safety = (5,000 − 4,000) ÷ 5,000 = 20%: sales can fall a fifth below budget before a loss.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2c-16", o: "c2c", type: "mc", marks: 2, diff: 3,
      stem: "Ivel Tea Co sells two blends. Breakfast has a C/S ratio of 30% and Reserve a C/S ratio of 50%. Revenue is currently split 3:1 between Breakfast and Reserve. A new café chain customer wants mainly Reserve, and the sales director, Aled, expects the revenue split to become 1:1, with total revenue, prices, unit costs and fixed costs unchanged. What is the effect of the change in mix on the weighted C/S ratio and on break-even revenue?",
      options: [
        "The ratio stays at 40%, the average of the two, and break-even is unchanged",
        "The ratio rises from 35% to 40% and break-even revenue falls",
        "The ratio rises from 35% to 40% and break-even revenue rises",
        "The ratio falls from 40% to 35% and break-even revenue rises"
      ],
      answer: 1,
      wrong: { 0: "A simple average holds only when revenues are equal; at 3:1 the weighted ratio is 35%.", 2: "The ratio is right, but a higher ratio means fixed costs are covered on less revenue, so break-even falls.", 3: "This has the mix shift the wrong way: the move is towards the higher-ratio blend." },
      why: "Weighted ratio now: 0.75 × 30% + 0.25 × 50% = 35%; after: 0.5 × 30% + 0.5 × 50% = 40%. Break-even revenue = fixed costs ÷ C/S ratio, so it falls.",
      rev: ["solve", "fact"]
    },
    {
      id: "c2d-16", o: "c2d", type: "num", marks: 2, diff: 2,
      stem: "Corran Footwear Co sells boots and shoes. Boots have a C/S ratio of 45% and shoes 30%, and the company expects revenue from boots and shoes in the ratio 2:3, as in past years. Fixed costs are $720,000 a year. The owners want a profit of $180,000 next year to fund a new shop. What total revenue must Corran earn to reach that profit, if the mix holds? Give your answer to the nearest $.",
      answer: { value: 2500000, dp: 0, unit: "$" },
      steps: [
        "Weighted C/S ratio = 0.4 × 45% + 0.6 × 30% = 18% + 18% = 36%.",
        "Contribution needed = $720,000 + $180,000 = $900,000.",
        "Revenue = $900,000 ÷ 0.36 = $2,500,000."
      ],
      why: "Required revenue = (fixed costs + target profit) ÷ weighted C/S ratio, with the ratio weighted by the expected revenue mix, not a simple average (37.5%).",
      rev: ["solve", "fact"]
    }
  ],
  mtq: [
    {
      id: "mtq-c2-01", area: "c", o: ["c2a", "c2b", "c2c"],
      scenario: "Orlenza Co makes a single product, a garden water pump. Its budget for next year is shown below. Fixed costs will not change within the range of output being considered. The sales director is considering a 10% cut in the selling price, which she expects would raise sales volume by 20% above budget, with unit variable cost and fixed costs unchanged.",
      table: { caption: "Orlenza Co: budget for next year", head: ["Item", "Amount"], rows: [["Selling price per unit", "$45"], ["Variable cost per unit", "$27"], ["Fixed costs", "$216,000"], ["Budgeted sales", "15,000 units"]] },
      items: [
        {
          id: "mtq-c2-01-1", type: "num", marks: 2, diff: 1,
          stem: "What is Orlenza's break-even point under the budget? Give your answer in units, to the nearest unit.",
          answer: { value: 12000, dp: 0, unit: "units" },
          steps: [
            "Contribution per unit = $45 - $27 = $18.",
            "Break-even = $216,000 ÷ $18 = 12,000 units."
          ],
          why: "Break-even units = fixed costs ÷ contribution per unit.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c2-01-2", type: "num", marks: 2, diff: 1,
          stem: "What is Orlenza's margin of safety under the budget, as a percentage of budgeted sales? Give your answer to the nearest whole number.",
          answer: { value: 20, dp: 0, unit: "%" },
          steps: [
            "Break-even = $216,000 ÷ ($45 - $27) = 12,000 units.",
            "Margin of safety = 15,000 - 12,000 = 3,000 units.",
            "As a percentage = 3,000 ÷ 15,000 x 100 = 20%."
          ],
          why: "The margin of safety is budgeted sales less break-even sales, measured against budgeted sales.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c2-01-3", type: "mc", marks: 2, diff: 2,
          stem: "What is Orlenza's break-even revenue under the budget?",
          options: ["$360,000", "$540,000", "$324,000", "$675,000"],
          answer: 1,
          wrong: { 0: "This divides fixed costs by 60%, the variable cost ratio, instead of the C/S ratio of 40%.", 2: "This values break-even units at variable cost, not selling price.", 3: "This is budgeted revenue, not break-even revenue." },
          why: "C/S ratio = $18 ÷ $45 = 40%. Break-even revenue = $216,000 ÷ 0.40 = $540,000, the same as 12,000 units x $45.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c2-01-4", type: "mc", marks: 2, diff: 3,
          stem: "If the sales director's price cut goes ahead and volume rises as she expects, what will Orlenza's profit be?",
          options: ["$108,000", "$(13,500)", "$75,600", "$27,000"],
          answer: 3,
          wrong: { 0: "This applies the higher volume at the old price, ignoring the price cut.", 1: "This applies the price cut to budgeted volume, ignoring the rise in sales.", 2: "This cuts contribution per unit by 10% instead of the price." },
          why: "New price = $40.50; contribution = $40.50 - $27 = $13.50. Volume = 15,000 x 1.2 = 18,000. Profit = 18,000 x $13.50 - $216,000 = $27,000, down from $54,000.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c2-01-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Orlenza's analysis true or false?",
          rows: [
            "The price cut would raise Orlenza's break-even point.",
            "The analysis assumes the price of $45 holds at every volume up to 15,000 units.",
            "A rise in fixed costs would lower the C/S ratio.",
            "The analysis assumes all pumps made are sold."
          ],
          cols: ["True", "False"],
          answer: [0, 0, 1, 0],
          why: "A lower price cuts contribution, so break-even rises (to 16,000 units). CVP assumes a constant price and that production equals sales. Fixed costs do not enter the C/S ratio.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    },
    {
      id: "mtq-c2-02", area: "c", o: ["c2c", "c2d", "c2e", "c2f"],
      scenario: "Brevanta Co makes three ranges of kitchen knives, which it sells in a constant mix. Its budget for next year is shown below. Fixed costs are $266,000. The finance director plans to present the figures on a multi-product profit-volume chart, adding the ranges in order of C/S ratio, and has asked for the sales revenue needed to earn a profit of $152,000.",
      table: { caption: "Brevanta Co: budget for next year", head: ["Range", "Revenue ($)", "C/S ratio"], rows: [["Lark", "300,000", "50%"], ["Wren", "500,000", "30%"], ["Finch", "200,000", "40%"]] },
      items: [
        {
          id: "mtq-c2-02-1", type: "num", marks: 2, diff: 1,
          stem: "What is the weighted average C/S ratio of Brevanta's budgeted mix? Give your answer as a percentage, to the nearest whole number.",
          answer: { value: 38, dp: 0, unit: "%" },
          steps: [
            "Contribution: Lark $150,000, Wren $150,000, Finch $80,000; total $380,000.",
            "Total revenue = $1,000,000.",
            "Weighted C/S ratio = $380,000 ÷ $1,000,000 x 100 = 38%."
          ],
          why: "The weighted ratio is total contribution ÷ total revenue in the budgeted mix.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c2-02-2", type: "num", marks: 2, diff: 2,
          stem: "What is Brevanta's break-even revenue in its budgeted mix? Give your answer to the nearest $.",
          answer: { value: 700000, dp: 0, unit: "$" },
          steps: [
            "Weighted C/S ratio = $380,000 ÷ $1,000,000 = 38%.",
            "Break-even revenue = $266,000 ÷ 0.38 = $700,000."
          ],
          why: "Break-even revenue for a constant mix = fixed costs ÷ weighted C/S ratio.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c2-02-3", type: "num", marks: 2, diff: 2,
          stem: "What sales revenue, in the budgeted mix, does Brevanta need to earn a profit of $152,000? Give your answer to the nearest $.",
          answer: { value: 1100000, dp: 0, unit: "$" },
          steps: [
            "Required contribution = $266,000 + $152,000 = $418,000.",
            "Weighted C/S ratio = 38%.",
            "Revenue needed = $418,000 ÷ 0.38 = $1,100,000."
          ],
          why: "Revenue for a target = (fixed costs + target profit) ÷ weighted C/S ratio.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c2-02-4", type: "mc", marks: 2, diff: 3,
          stem: "On the finance director's multi-product profit-volume chart, at what total revenue does the bent line of ranges cross break-even?",
          options: ["$700,000", "$532,000", "$620,000", "$665,000"],
          answer: 2,
          wrong: { 0: "This is break-even in the constant mix, which the straight line shows.", 1: "This divides fixed costs by Lark's ratio, as if Lark's sales had no limit.", 3: "This divides fixed costs by Finch's ratio, treating it as the average." },
          why: "Order: Lark (50%), Finch (40%), Wren (30%). After Lark and Finch: revenue $500,000, profit -$266,000 + $230,000 = -$36,000. Wren needs $36,000 ÷ 0.30 = $120,000, so $620,000.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c2-02-5", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO of the following would make Brevanta's constant-mix break-even revenue unreliable?",
          options: [
            "Customers switching from Lark to Wren",
            "Brevanta's use of a multi-product chart",
            "Fixed costs stepping up if output passes the factory's capacity",
            "The budget showing a profit",
            "Each range having a different C/S ratio"
          ],
          answer: [0, 2],
          wrong: { 1: "The chart only presents the figures; it does not change them.", 3: "Making a profit does not undermine the analysis.", 4: "Different ratios are allowed for by weighting; the problem is if the weights change." },
          why: "The weighted C/S ratio holds only for the budgeted mix, so a switch to low-ratio Wren changes break-even. A step in fixed costs breaks the assumption of constant fixed costs.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    },
    {
      id: "mtq-c2-03", area: "c", o: ["c2b", "c2c", "c2d"],
      scenario: "Harrow Garden Co sells three products to garden centres: patio heaters, fire pits and barbecues. Its budget for next year is in the table. Prices are agreed with the garden centres each spring and are not expected to change during the year, and variable costs per unit are fixed by supply contracts. Fixed costs, which cover Harrow's warehouse, its small design team and its sales staff, are budgeted at $506,000 for the year. Harrow's bank has asked for the break-even point and the margin of safety before it renews the company's overdraft. Harrow's finance manager, Dev, points out that the budget assumes the products sell in the proportions shown, as they have for the last three years. However, a large rival has just cut the price of its patio heaters, and several garden centres have said they may switch some heater orders to the rival while buying more of Harrow's fire pits. The directors also want to know what revenue Harrow would need in order to fund a new showroom from next year's profit.",
      table: { caption: "Harrow Garden Co: budget for next year", head: ["Product", "Price ($)", "Variable cost ($)", "Budgeted units"], rows: [["Patio heater", "200", "120", "3,000"], ["Fire pit", "150", "105", "6,000"], ["Barbecue", "400", "220", "1,200"]] },
      items: [
        {
          id: "mtq-c2-03-1", type: "num", marks: 2, diff: 1,
          stem: "What is Harrow's weighted average C/S ratio for the budgeted mix? Give your answer as a percentage to two decimal places.",
          answer: { value: 36.67, dp: 2, unit: "%" },
          steps: [
            "Revenue: heaters 3,000 × $200 = $600,000; fire pits 6,000 × $150 = $900,000; barbecues 1,200 × $400 = $480,000; total $1,980,000.",
            "Contribution: heaters 3,000 × $80 = $240,000; fire pits 6,000 × $45 = $270,000; barbecues 1,200 × $180 = $216,000; total $726,000.",
            "Weighted C/S ratio = $726,000 ÷ $1,980,000 = 36.666...% = 36.67%."
          ],
          why: "The weighted ratio is total contribution ÷ total revenue for the mix. A simple average of the three ratios (40%, 30%, 45%) gives 38.33%, wrong because revenues differ.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c2-03-2", type: "num", marks: 2, diff: 2,
          stem: "What is Harrow's break-even revenue for next year at the budgeted mix? Give your answer to the nearest $.",
          answer: { value: 1380000, dp: 0, unit: "$" },
          steps: [
            "Weighted C/S ratio = $726,000 ÷ $1,980,000.",
            "Break-even revenue = $506,000 ÷ ($726,000 ÷ $1,980,000) = $506,000 × 1,980,000 ÷ 726,000 = $1,380,000."
          ],
          why: "Break-even revenue for a mix = fixed costs ÷ weighted C/S ratio. Using the exact fraction avoids a rounding error from 36.67%.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c2-03-3", type: "mc", marks: 2, diff: 2,
          stem: "Break-even revenue at the budgeted mix is $1,380,000. What is Harrow's margin of safety as a percentage of budgeted revenue?",
          options: ["30.3%", "43.5%", "69.7%", "36.7%"],
          answer: 0,
          wrong: { 1: "This divides the margin of $600,000 by break-even revenue instead of budgeted revenue.", 2: "This is break-even revenue as a share of budget, not the margin above it.", 3: "This is the weighted C/S ratio, not the margin of safety." },
          why: "Margin of safety = ($1,980,000 − $1,380,000) ÷ $1,980,000 = $600,000 ÷ $1,980,000 = 30.3%.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c2-03-4", type: "mc", marks: 2, diff: 3,
          stem: "Dev models the rival's price cut. If Harrow sells 1,000 fewer patio heaters (2,000 in all) and 1,000 more fire pits (7,000 in all), with barbecues, prices, unit costs and fixed costs as budgeted, what happens to the weighted C/S ratio and to break-even revenue?",
          options: [
            "The ratio rises to 38.3% and break-even revenue falls",
            "The ratio is unchanged, as prices are unchanged, so break-even is unchanged",
            "The ratio falls to 35.8% and break-even revenue falls with revenue",
            "The ratio falls to 35.8% and break-even revenue rises to about $1.41m"
          ],
          answer: 3,
          wrong: { 0: "The shift is from heaters (40%) to fire pits (30%), towards the lower ratio, so the weighted ratio falls.", 1: "Each product's ratio is unchanged, but the mix moves, so the weighted ratio changes.", 2: "A lower ratio means more revenue is needed to cover the same fixed costs, so break-even rises." },
          why: "New revenue $400,000 + $1,050,000 + $480,000 = $1,930,000; contribution $160,000 + $315,000 + $216,000 = $691,000; ratio 35.8%. Break-even = $506,000 ÷ 0.358 = about $1,413,000, higher than before.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c2-03-5", type: "num", marks: 2, diff: 2,
          stem: "The showroom would need a profit of $286,000 next year. What revenue must Harrow earn to make that profit, if the budgeted mix holds? Give your answer to the nearest $.",
          answer: { value: 2160000, dp: 0, unit: "$" },
          steps: [
            "Contribution needed = $506,000 + $286,000 = $792,000.",
            "Revenue = $792,000 ÷ ($726,000 ÷ $1,980,000) = $792,000 × 1,980,000 ÷ 726,000 = $2,160,000."
          ],
          why: "Target revenue = (fixed costs + target profit) ÷ weighted C/S ratio, the ratio taken from the mix that is expected to hold.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ],
  cr: [
    {
      id: "cr-c2-01", area: "c", o: ["c2b", "c2c", "c2d", "c2f"],
      scenario: "Kordavi Co makes three products for garden centres: Fern, a planter; Ivy, a trellis; and Moss, a seed tray. The products are sold together through the same garden centres, and the budget assumes they sell in the constant mix shown below. All three are made in the same factory by the same staff. Fixed costs are $192,000 a year and do not differ between products. Kordavi has made a profit in each of the last three years, but the board is concerned that rising costs have narrowed its cushion against a poor season. The board has asked for the budget's break-even point and margin of safety, and for the sales revenue needed to earn a profit of $100,000, which the shareholders expect. Notes: (1) The sales director plans to promote Ivy heavily next year. She expects that, if the promotion succeeds, revenue will come 30% from Fern, 60% from Ivy and 10% from Moss, with selling prices and unit costs unchanged. (2) Ivy's main material is bought from one supplier, who gives a discount of 6% on orders above 4,000 units a year. The budget uses the full price. (3) The factory can make up to 18,000 units a year in total. Beyond that, a second shift would be needed, with an extra supervisor and higher heating and security costs. (4) Garden centres buy most of their stock in spring. Kordavi makes evenly through the year and holds the products in inventory until they are sold. (5) A competitor has launched a cheaper trellis, and the sales director thinks Ivy's price may have to fall if sales are to grow as planned.",
      table: { caption: "Kordavi Co: budget for next year", head: ["Product", "Units", "Price per unit ($)", "Variable cost per unit ($)"], rows: [["Fern", "6,000", "40.00", "24.00"], ["Ivy", "5,000", "60.00", "42.00"], ["Moss", "4,000", "25.00", "7.50"]] },
      items: [
        {
          id: "cr-c2-01-1", type: "fill", marks: 6, diff: 2, unit: "budgeted mix",
          stem: "Complete the following for Kordavi's budgeted mix.",
          lines: [
            { t: "Weighted average C/S ratio (%, one decimal place)", gap: { value: 40, dp: 1 } },
            { t: "Break-even revenue ($, nearest $)", gap: { value: 480000, dp: 0 } },
            { t: "Units of Fern at break-even (nearest unit)", gap: { value: 4500, dp: 0 } },
            { t: "Units of Ivy at break-even (nearest unit)", gap: { value: 3750, dp: 0 } },
            { t: "Units of Moss at break-even (nearest unit)", gap: { value: 3000, dp: 0 } },
            { t: "Margin of safety (% of budgeted revenue, one decimal place)", gap: { value: 25, dp: 1 } }
          ],
          steps: [
            "Revenue: Fern 6,000 x $40 = $240,000; Ivy 5,000 x $60 = $300,000; Moss 4,000 x $25 = $100,000; total $640,000.",
            "Contribution: Fern 6,000 x $16 = $96,000; Ivy 5,000 x $18 = $90,000; Moss 4,000 x $17.50 = $70,000; total $256,000.",
            "Weighted C/S ratio = $256,000 ÷ $640,000 = 40.0%.",
            "Break-even revenue = $192,000 ÷ 0.40 = $480,000.",
            "Break-even is $480,000 ÷ $640,000 = 75% of budget, so units are 75% of budgeted units: Fern 4,500, Ivy 3,750, Moss 3,000.",
            "Margin of safety = ($640,000 - $480,000) ÷ $640,000 = 25.0%."
          ],
          why: "With a constant mix, the weighted C/S ratio gives break-even revenue, which is shared between products in the budgeted proportions; the margin of safety compares it with budgeted revenue.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-c2-01-2", type: "num", marks: 3, diff: 2,
          stem: "Calculate the sales revenue, in the budgeted mix, that Kordavi needs to earn the profit of $100,000 the shareholders expect. Give your answer to the nearest $.",
          answer: { value: 730000, dp: 0, unit: "$" },
          steps: [
            "Total contribution $256,000 ÷ total revenue $640,000 = weighted C/S ratio of 40%.",
            "Required contribution = $192,000 + $100,000 = $292,000.",
            "Revenue needed = $292,000 ÷ 0.40 = $730,000."
          ],
          why: "Revenue for a target profit = (fixed costs + target profit) ÷ weighted C/S ratio. It is 14% above budgeted revenue of $640,000.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-c2-01-3", type: "write", marks: 5, diff: 2,
          stem: "Explain what the budgeted break-even point and margin of safety tell Kordavi's board, and explain, with a supporting calculation, how the change in mix described in note 1 would affect break-even revenue. Points made correctly on your own figures from the first task earn the marks, even if those figures are wrong.",
          guide: [
            { p: "Break-even revenue of $480,000 is the sales, in the budgeted mix, at which contribution just covers fixed costs of $192,000 (credit correct reasoning on the learner's own figures from the first task).", m: 1 },
            { p: "A margin of safety of 25% means sales could fall a quarter below budget (to $480,000) before Kordavi makes a loss: a reasonable cushion, but not a large one.", m: 1 },
            { p: "Budgeted profit is only $64,000 ($256,000 contribution less $192,000 fixed costs), well short of the $100,000 shareholders expect, so the budget alone does not meet the target.", m: 1 },
            { p: "The new mix has a weighted C/S ratio of 30% x 40% + 60% x 30% + 10% x 70% = 37%.", m: 1 },
            { p: "Break-even revenue would rise to $192,000 ÷ 0.37 = about $519,000.", m: 1 },
            { p: "Explains why: Ivy has the lowest C/S ratio (30%) and Moss the highest (70%); shifting revenue to Ivy and away from Moss lowers contribution per $1 of sales.", m: 1 },
            { p: "So the promotion must raise total revenue enough to outweigh the lower ratio, or profit falls even if sales grow; the board should judge it on contribution, not revenue, and might do better promoting a high-ratio product such as Moss.", m: 1 }
          ],
          model: "At the budgeted mix, Kordavi earns 40 cents of contribution on each $1 of sales, so it must sell $480,000 to cover its fixed costs of $192,000. Budgeted revenue is $640,000, giving a margin of safety of 25%: sales could fall by a quarter before a loss is made. That is a reasonable cushion, but the budgeted profit of $64,000 ($256,000 of contribution less $192,000 of fixed costs) is well short of the $100,000 shareholders expect. The break-even point holds only for the budgeted mix. If the promotion succeeds and revenue comes 30% from Fern, 60% from Ivy and 10% from Moss, the weighted C/S ratio becomes 30% x 40% + 60% x 30% + 10% x 70% = 37%, so break-even revenue rises to $192,000 ÷ 0.37, about $519,000. This is because Ivy earns the lowest C/S ratio, 30%, while Moss, which loses share, earns 70%. Each $1 of sales moved from Moss to Ivy loses 40 cents of contribution. The board should therefore judge the promotion by the total contribution it adds, not by the growth in revenue: unless total sales rise enough to make up for the poorer mix, profit and the margin of safety will both fall.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-c2-01-4", type: "write", marks: 6, diff: 2,
          stem: "Discuss the limitations of cost-volume-profit analysis as a basis for Kordavi's planning, referring to notes 2 to 5. Points made correctly on your own figures from the earlier tasks earn the marks, even if those figures are wrong.",
          guide: [
            { p: "CVP assumes a constant variable cost per unit; the 6% discount on Ivy's material above 4,000 units means Ivy's unit cost falls with volume, so its contribution is understated in the budget.", m: 1 },
            { p: "The discount also means CVP's straight lines do not hold across all volumes: break-even and the target revenue would be slightly lower than calculated.", m: 1 },
            { p: "CVP assumes fixed costs stay constant; the $100,000 target needs about 17,100 units in the budgeted mix (credit the learner's own target figure), close to the 18,000-unit capacity, so any further growth, such as from the promotion, would need a second shift and step up fixed costs.", m: 1 },
            { p: "Beyond capacity, stepped fixed costs would make the calculated revenues too low and could give more than one break-even point; CVP is valid only within the relevant range.", m: 1 },
            { p: "CVP depends on an accurate split of costs into fixed and variable, and is a short-term, single-period model that ignores the time value of money.", m: 1 },
            { p: "CVP assumes production equals sales; Kordavi builds inventory through the year, so under absorption costing reported profit by period will differ from the CVP figure.", m: 1 },
            { p: "Seasonal sales mean break-even is reached late in the year; an annual CVP figure says nothing about cash flow or monthly losses.", m: 1 },
            { p: "CVP assumes a constant selling price; competition may force Ivy's price down, lowering its C/S ratio and raising break-even.", m: 1 },
            { p: "CVP assumes a constant mix, but note 1 shows the mix is expected to change, and the competitor may shift it again.", m: 1 },
            { p: "CVP treats figures as certain; sensitivity analysis on Ivy's price, the mix and costs would show which estimates matter most.", m: 1 },
            { p: "It ignores qualitative factors, such as the effect on garden centres if Moss is under-promoted, and treats fixed costs as shared, giving no view of each product's own profit.", m: 1 }
          ],
          model: "Cost-volume-profit analysis gives Kordavi a quick view of its break-even point and the sales it needs, but its assumptions fit Kordavi's position only partly. It assumes a constant variable cost per unit, yet Ivy's material carries a 6% discount on orders above 4,000 units a year. Ivy's budgeted 5,000 units qualify, so its contribution is understated and the break-even and target revenues are a little too high; more importantly, costs are not straight lines across all volumes. CVP also assumes fixed costs are constant. The $100,000 target needs revenue of $730,000, about 17,100 units in the budgeted mix, close to the factory's capacity of 18,000 units. If the promotion or later growth took output past that level, a second shift would step up fixed costs for the supervisor, heating and security, so the revenue needed would be higher than calculated, and there could be more than one break-even point. The analysis is valid only within the relevant range. CVP assumes production equals sales, but Kordavi makes evenly and sells mainly in spring, so inventory builds up for much of the year. Under absorption costing, profit reported period by period will differ from the CVP figure, and an annual break-even point says nothing about when cash comes in. The model assumes a constant selling price, but the competitor's cheaper trellis may force Ivy's price down, cutting its C/S ratio and raising break-even. It assumes a constant mix, yet the promotion is designed to change it. Finally, CVP treats every figure as certain. Kordavi should test its results with sensitivity analysis on Ivy's price, the mix and costs, and weigh factors the model leaves out, such as how garden centres respond to the change of emphasis.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ]
};
