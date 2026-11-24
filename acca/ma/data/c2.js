// ACCA MA part C2: Absorption and marginal costing. Original content (see acca/tools/FORMAT.md).
(window.ACCA_MA_DATA = window.ACCA_MA_DATA || {}).c2 = {
  lessons: {
    c2a: {
      cap: "Contribution",
      tldr: "Contribution is sales less all variable costs; it pays the fixed costs first, and whatever is left over is profit.",
      icon: "coins",
      points: [
        { h: "What it is", t: "**Contribution** = sales revenue less **all variable costs**: variable production costs and variable selling costs such as sales commission. Fixed costs are not deducted." },
        { h: "Per unit and in total", t: "Contribution per unit = selling price less variable cost per unit. Total contribution = contribution per unit x units **sold**, not units made." },
        { h: "From contribution to profit", t: "Profit = total contribution less total **fixed costs**. Contribution first covers the fixed costs; once they are covered, every extra unit sold adds its full contribution to profit." },
        { h: "Fixed costs stay put", t: "Within the relevant range fixed costs do not change with volume, so selling one more unit raises profit by the **contribution per unit**, not by a profit per unit that includes a share of fixed cost." },
        { h: "C/S ratio", t: "The **contribution to sales ratio** = contribution ÷ sales revenue. With a constant price and variable cost per unit it stays the same at any volume, so contribution = sales x C/S ratio." },
        { h: "Why it matters", t: "Contribution shows how profit moves with volume and whether an activity is worth keeping. A product with **positive contribution** helps pay fixed costs that would be incurred anyway, even if it shows a loss after apportioned fixed costs." }
      ],
      visual: {
        kind: "flow", title: "From sales to profit",
        steps: [
          { h: "Sales revenue", t: "Units sold x selling price" },
          { h: "Less variable costs", t: "Production and selling costs that vary with volume" },
          { h: "Contribution", t: "Available to pay the fixed costs" },
          { h: "Less fixed costs", t: "The whole period's fixed costs" },
          { h: "Profit", t: "What is left after fixed costs" }
        ]
      },
      terms: [
        { t: "Contribution", d: "Sales revenue less all variable costs, available first to cover fixed costs and then to give profit." },
        { t: "Contribution per unit", d: "Selling price per unit less variable cost per unit." },
        { t: "C/S ratio", d: "Contribution divided by sales revenue, also called the profit/volume ratio." },
        { t: "Variable cost", d: "A cost that rises and falls in total with the level of activity." },
        { t: "Fixed cost", d: "A cost that stays the same in total over a period, whatever the level of activity within the relevant range." }
      ],
      example: {
        scenario: "Brackley Tools sells a drill for $90. Variable production cost is $48 a unit and sales commission is $6 a unit. Fixed costs are $150,000 a year. It sells 6,000 drills.",
        steps: [
          "Contribution per unit = $90 - $48 - $6 = $36.",
          "Total contribution = 6,000 x $36 = $216,000.",
          "Profit = $216,000 - $150,000 = $66,000.",
          "C/S ratio = $36 ÷ $90 = 0.40, or 40%.",
          "Selling 100 more drills adds 100 x $36 = $3,600 to profit, as fixed costs do not change."
        ],
        answer: "Each drill contributes $36; 6,000 drills give $216,000 of contribution and $66,000 of profit after fixed costs."
      },
      traps: [
        { wrong: "Contribution is sales less production costs.", right: "It is sales less all variable costs, selling ones included, and no fixed costs." },
        { wrong: "One more unit sold adds its profit per unit.", right: "With fixed costs unchanged it adds its contribution per unit." },
        { wrong: "Total contribution uses units produced.", right: "Contribution is earned on units sold." },
        { wrong: "A product making a loss should be dropped.", right: "If it has positive contribution and its fixed costs continue, dropping it lowers profit." }
      ],
      check: {
        q: "A product sells for $20 and has variable costs of $12 a unit. What is its contribution per unit?",
        options: ["$32", "$8", "$12"],
        answer: 1,
        why: "Contribution per unit is the selling price less the variable cost per unit: $20 - $12 = $8."
      }
    },
    c2b: {
      cap: "Profit two ways",
      tldr: "Absorption costing puts fixed production overhead into inventory; marginal costing charges it in full to the period.",
      icon: "layers",
      points: [
        { h: "Marginal costing", t: "Units are costed at **variable production cost** only. Fixed production overhead is a **period cost**, charged in full in the period it is incurred. The statement shows **contribution** as a subtotal." },
        { h: "Absorption costing", t: "Units are costed at **full production cost**: variable production cost plus fixed production overhead absorbed at the predetermined rate. The statement shows **gross profit**." },
        { h: "The absorption rate", t: "Fixed overhead absorption rate = **budgeted** fixed production overhead ÷ **budgeted** output. It is set before the period and used for every unit made and held." },
        { h: "Under and over absorption", t: "Only in absorption costing. Absorbed = actual output x rate. If actual overhead is higher, it is **under-absorbed** and deducted from profit; if lower, **over-absorbed** and added back." },
        { h: "Valuing inventory", t: "Marginal: units x variable production cost. Absorption: units x full production cost. Selling, distribution and administration costs are **never** in inventory under either method." },
        { h: "Non-production costs", t: "Variable selling costs are deducted on units **sold** under both methods. Fixed selling and administration costs are charged in full as period costs under both." },
        { h: "Cost of sales", t: "Opening inventory plus production cost less closing inventory, each at the method's own cost per unit. With stable costs it equals units sold x that cost per unit." }
      ],
      visual: {
        kind: "compare", title: "Two statements of profit or loss",
        cols: ["Marginal costing", "Absorption costing"],
        rows: [
          { h: "Unit cost", cells: ["Variable production cost", "Variable plus absorbed fixed overhead"] },
          { h: "Fixed production overhead", cells: ["Charged in full each period", "Absorbed into units made"] },
          { h: "Subtotal shown", cells: ["Contribution", "Gross profit"] },
          { h: "Under/over absorption", cells: ["Does not arise", "Adjusted before profit"] },
          { h: "Selling and admin costs", cells: ["Period costs, never in inventory", "Period costs, never in inventory"] }
        ]
      },
      terms: [
        { t: "Marginal costing", d: "A method that charges only variable production costs to units and treats fixed production overhead as a period cost." },
        { t: "Absorption costing", d: "A method that charges each unit with variable production cost plus a share of fixed production overhead." },
        { t: "Period cost", d: "A cost charged against profit in the period it is incurred, not carried forward in inventory." },
        { t: "Overhead absorption rate", d: "Budgeted fixed production overhead divided by budgeted output, used to charge overhead to units." },
        { t: "Under-absorption", d: "Overhead absorbed is less than overhead incurred, so the shortfall is charged against profit." }
      ],
      example: {
        scenario: "Corfe Ltd budgets fixed production overhead of $60,000 for 10,000 units and makes exactly 10,000, spending $60,000. Variable production cost is $22 a unit, the price is $50, selling commission is $2 a unit sold and fixed selling and administration costs are $40,000. It sells 9,000 units; there was no opening inventory.",
        steps: [
          "Absorption rate = $60,000 ÷ 10,000 = $6, so full production cost = $22 + $6 = $28 a unit.",
          "Closing inventory = 10,000 - 9,000 = 1,000 units: $22,000 under marginal costing, $28,000 under absorption costing.",
          "Marginal: contribution = 9,000 x ($50 - $22 - $2) = $234,000; profit = $234,000 - $60,000 - $40,000 = $134,000.",
          "Absorption: gross profit = 9,000 x ($50 - $28) = $198,000; no under or over absorption as 10,000 x $6 = $60,000.",
          "Absorption profit = $198,000 - commission $18,000 - $40,000 = $140,000."
        ],
        answer: "Marginal costing profit is $134,000 and absorption costing profit $140,000; the $6,000 gap is the fixed overhead held in the 1,000 units of closing inventory."
      },
      traps: [
        { wrong: "Variable selling costs go into inventory.", right: "Only production costs are inventoried; selling costs are charged on units sold." },
        { wrong: "Marginal costing has under-absorbed overhead.", right: "Nothing is absorbed, so under or over absorption cannot arise." },
        { wrong: "The absorption rate uses actual output.", right: "It is set in advance from budgeted overhead and budgeted output." },
        { wrong: "Fixed selling costs are absorbed into units.", right: "Only fixed production overhead is absorbed; selling and admin are period costs." }
      ],
      check: {
        q: "Under marginal costing, how is closing inventory valued?",
        options: ["At full production cost", "At variable production cost", "At selling price"],
        answer: 1,
        why: "Marginal costing values inventory at variable production cost only; fixed production overhead is charged to the period."
      }
    },
    c2c: {
      cap: "Reconciling profits",
      tldr: "The two profits differ by the change in inventory units times the fixed overhead absorption rate per unit.",
      icon: "arrows",
      points: [
        { h: "Where the gap comes from", t: "Absorption costing carries fixed production overhead forward in **closing inventory** and brings it back in **opening inventory**. Marginal costing charges it all in the period. Nothing else differs." },
        { h: "The rule", t: "Difference in profit = **change in inventory (units) x fixed overhead absorption rate per unit**. Not the full or variable cost per unit." },
        { h: "Inventory rises", t: "Production exceeds sales: some of this period's fixed overhead is carried forward, so **absorption costing profit is higher**." },
        { h: "Inventory falls", t: "Sales exceed production: overhead from earlier periods is released in opening inventory, so **marginal costing profit is higher**." },
        { h: "Inventory unchanged", t: "If opening and closing inventory are the same and the rate has not changed, the **two profits are equal**." },
        { h: "The reconciliation", t: "Marginal costing profit **plus** fixed overhead in closing inventory **less** fixed overhead in opening inventory = absorption costing profit. If the rate changed, value each inventory at its own rate." },
        { h: "Not in the reconciliation", t: "**Under- or over-absorption** is already inside absorption costing profit, and both methods charge the same total of actual overhead over time, so it is not a separate reconciling item." }
      ],
      visual: {
        kind: "chart", type: "bar", title: "Same sales each quarter ($000)",
        x: "Quarter", y: "Profit ($000)",
        series: [
          { label: "Marginal costing", points: [["Q1: inventory up", 45], ["Q2: no change", 45], ["Q3: inventory down", 45]] },
          { label: "Absorption costing", points: [["Q1: inventory up", 50], ["Q2: no change", 45], ["Q3: inventory down", 40]] }
        ],
        note: "Marginal profit follows sales. Rate $5 a unit; inventory up 1,000 units in Q1 and down 1,000 in Q3, so the gap is $5,000."
      },
      terms: [
        { t: "Profit reconciliation", d: "A statement that explains the difference between absorption and marginal costing profit for a period." },
        { t: "Change in inventory", d: "Closing inventory units less opening inventory units; positive when inventory has built up." },
        { t: "Fixed overhead absorption rate", d: "The fixed production overhead charged to each unit under absorption costing." }
      ],
      example: {
        scenario: "Denby Ltd reports a marginal costing profit of $72,000. Inventory rose from 1,500 to 4,000 units during the period. Fixed production overhead is absorbed at $8 a unit; variable production cost is $15 a unit.",
        steps: [
          "Change in inventory = 4,000 - 1,500 = 2,500 units, an increase.",
          "Fixed overhead carried forward = 2,500 x $8 = $20,000 (the $15 variable cost is the same under both methods, so it is ignored).",
          "Inventory rose, so absorption costing profit is higher.",
          "Absorption costing profit = $72,000 + $20,000 = $92,000."
        ],
        answer: "Absorption costing profit is $92,000, higher by the $20,000 of fixed overhead held in the extra inventory."
      },
      traps: [
        { wrong: "Use the full production cost per unit.", right: "Only the fixed overhead per unit differs between the methods." },
        { wrong: "Inventory falls, so absorption profit is higher.", right: "When inventory falls, marginal costing profit is higher." },
        { wrong: "Add under-absorbed overhead as a reconciling item.", right: "Only the fixed overhead in opening and closing inventory reconciles the two." },
        { wrong: "Use units produced or sold.", right: "Use the change in inventory units: closing less opening." }
      ],
      check: {
        q: "Production is 5,000 units and sales are 5,000 units, with unit costs unchanged. Which profit is higher?",
        options: ["Absorption costing profit", "Marginal costing profit", "Neither: they are the same"],
        answer: 2,
        why: "Inventory does not change, so no fixed overhead moves between periods and the two profits are equal."
      }
    },
    c2d: {
      cap: "Which method?",
      tldr: "Marginal costing suits decisions and control; absorption costing is needed for published inventory and reflects full cost.",
      icon: "scale",
      points: [
        { h: "For marginal costing", t: "It shows **contribution**, so it helps short-term decisions. It avoids arbitrary apportionment and absorption of fixed overhead, and no under or over absorption arises. Profit moves with **sales**, so it cannot be raised by building inventory." },
        { h: "Fixed costs are time-based", t: "Supporters of marginal costing say fixed production overhead is incurred for a **period** whatever is made, so it belongs to that period and should not be carried forward in inventory." },
        { h: "For absorption costing", t: "**IAS 2 Inventories** requires inventory in published financial statements to include fixed production overhead, based on normal capacity, so absorption costing is needed for external reporting." },
        { h: "Fixed costs are product costs", t: "Units cannot be made without factories and supervisors, so absorption costing says each unit should carry a share of **fixed production overhead**, which helps long-term pricing cover all costs." },
        { h: "Seasonal sales", t: "When production is steady but sales are seasonal, absorption costing gives **smoother** profits, as overhead is carried in inventory to the period of sale. Marginal costing profits swing with sales." },
        { h: "Weaknesses of absorption", t: "Profit can be **manipulated** by producing more than is sold, as overhead is deferred in inventory. Absorption rates rest on estimates and arbitrary bases, and under or over absorption must be explained." },
        { h: "Weaknesses of marginal", t: "Not acceptable for published inventory under IAS 2. Pricing from variable cost alone risks prices that **fail to cover fixed costs**. Splitting semi-variable costs needs estimates." }
      ],
      visual: {
        kind: "compare", title: "Weighing up the two methods",
        cols: ["Marginal costing", "Absorption costing"],
        rows: [
          { h: "Financial statements", cells: ["Not allowed by IAS 2", "Required by IAS 2"] },
          { h: "Short-term decisions", cells: ["Contribution shown clearly", "Fixed cost per unit can mislead"] },
          { h: "Profit and output", cells: ["Profit follows sales only", "More output can raise profit"] },
          { h: "Fixed overhead", cells: ["No arbitrary absorption", "Apportioned and absorbed on estimates"] },
          { h: "Seasonal sales", cells: ["Profits swing with sales", "Profits smoother"] },
          { h: "Long-term pricing", cells: ["Risk of not covering fixed costs", "Full cost guides prices"] }
        ]
      },
      terms: [
        { t: "IAS 2 Inventories", d: "The accounting standard requiring inventory to be valued at the lower of cost and net realisable value, cost including production overheads." },
        { t: "Normal capacity", d: "The output expected on average over several periods, used by IAS 2 to set fixed overhead per unit." },
        { t: "Profit manipulation", d: "Raising reported profit by producing for inventory so that fixed overhead is carried into a later period." }
      ],
      example: {
        scenario: "Hollins Ltd absorbs fixed production overhead at $10 a unit and judges its manager on absorption costing profit. Near the year end the manager makes 3,000 units more than can be sold.",
        steps: [
          "The extra 3,000 units sit in closing inventory at full production cost.",
          "They carry 3,000 x $10 = $30,000 of this year's fixed overhead into next year.",
          "Absorption costing profit this year rises by $30,000, with no extra sales.",
          "Marginal costing profit would not change: all fixed overhead is charged this year either way.",
          "Next year, when the inventory is sold or written down, the $30,000 is charged then."
        ],
        answer: "Absorption costing lets output, not sales, lift this year's profit by $30,000; marginal costing would show no gain, which is why it is argued to be better for judging managers."
      },
      traps: [
        { wrong: "Marginal costing is fine for published accounts.", right: "IAS 2 requires fixed production overhead in inventory." },
        { wrong: "Absorption profit always follows sales.", right: "It also moves with production, through inventory." },
        { wrong: "The methods give different totals in the long run.", right: "Over the life of a business, total profits are the same; only the timing differs." },
        { wrong: "Marginal cost is a safe basis for all prices.", right: "Long-term prices must also cover fixed costs." }
      ],
      check: {
        q: "Which method must be used to value inventory in published financial statements?",
        options: ["Marginal costing", "Absorption costing", "Either, at the company's choice"],
        answer: 1,
        why: "IAS 2 requires inventory cost to include fixed production overheads, so absorption costing is needed for external reporting."
      }
    }
  },
  questions: [
    // c2a: contribution
    {
      id: "c2a-01", o: "c2a", type: "num", marks: 2, diff: 1,
      stem: "Ashwell Ltd makes one product. Using the cost data below, what is the contribution per unit? Give your answer to the nearest $.",
      table: { caption: "Ashwell Ltd: per unit", head: ["Item", "$"], rows: [["Selling price", 40], ["Direct materials", 12], ["Direct labour", 8], ["Variable production overhead", 4], ["Variable selling cost", 2], ["Fixed production overhead absorbed", 5]] },
      answer: { value: 14, dp: 0, unit: "$" },
      steps: [
        "Variable costs per unit = $12 + $8 + $4 + $2 = $26 (the variable selling cost is included).",
        "Fixed production overhead is not a variable cost, so it is left out.",
        "Contribution per unit = $40 - $26 = $14."
      ],
      why: "Contribution is selling price less all variable costs, production and selling alike. Fixed production overhead is never deducted in arriving at contribution.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-02", o: "c2a", type: "mc", marks: 2, diff: 2,
      stem: "Bexley Pumps budgeted to sell 10,000 pumps, and its costs per pump at that volume are shown below. It now expects to sell 12,000 pumps, with total fixed costs unchanged. What profit should it expect?",
      table: { caption: "Bexley Pumps: per pump at 10,000 pumps", head: ["Item", "$"], rows: [["Selling price", 60], ["Variable cost", 42], ["Fixed cost", 12], ["Profit", 6]] },
      options: ["$72,000", "$96,000", "$216,000", "$36,000"],
      answer: 1,
      wrong: { 0: "12,000 x $6 treats the $12 of fixed cost as if it were incurred on every extra pump, but total fixed costs do not change.", 2: "12,000 x $18 is the total contribution, before the fixed costs are deducted.", 3: "2,000 x $18 is only the rise in profit from the extra pumps, not the total profit." },
      why: "Contribution per pump = $60 - $42 = $18; fixed costs = 10,000 x $12 = $120,000. Profit = 12,000 x $18 - $120,000 = $96,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-03", o: "c2a", type: "num", marks: 2, diff: 1,
      stem: "Carden Ltd had sales of $500,000 last year, variable costs of $320,000 and fixed costs of $100,000. What was its contribution to sales (C/S) ratio? Give your answer as a percentage to the nearest whole number.",
      answer: { value: 36, dp: 0, unit: "%" },
      steps: [
        "Contribution = $500,000 - $320,000 = $180,000.",
        "C/S ratio = $180,000 ÷ $500,000 = 0.36.",
        "As a percentage: 36%. Fixed costs play no part."
      ],
      why: "The C/S ratio is contribution divided by sales revenue. Fixed costs are deducted only after contribution, so they do not enter the ratio.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-04", o: "c2a", type: "num", marks: 2, diff: 1,
      stem: "Dunmore Crafts earns a contribution of $9 on each unit it sells. It made 13,000 units and sold 12,000 units this year, and its fixed costs were $80,000. Using marginal costing, what was its profit for the year? Give your answer to the nearest $.",
      answer: { value: 28000, dp: 0, unit: "$" },
      steps: [
        "Contribution is earned on units sold: 12,000 x $9 = $108,000.",
        "Profit = total contribution - fixed costs.",
        "$108,000 - $80,000 = $28,000."
      ],
      why: "Under marginal costing profit is total contribution on units sold less the period's fixed costs. Units made but not sold earn no contribution yet.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-05", o: "c2a", type: "mc", marks: 2, diff: 2,
      stem: "Elmfield Ltd sells 5,000 units a year at $50 each. Variable cost is $35 a unit and fixed costs are $30,000 a year, or $6 a unit at this volume. If it sells 200 more units with no change in fixed costs, by how much will profit rise?",
      options: ["$1,800", "$3,000", "$10,000", "$7,000"],
      answer: 1,
      wrong: { 0: "200 x $9 uses a profit per unit that includes $6 of fixed cost, but fixed costs do not rise with the extra units.", 2: "200 x $50 is the extra revenue, before any costs.", 3: "200 x $35 is the extra variable cost, not the gain in profit." },
      why: "With fixed costs unchanged, each extra unit adds its contribution: $50 - $35 = $15. 200 x $15 = $3,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-06", o: "c2a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following statements about contribution are correct?",
      options: [
        "Contribution is sales revenue less variable production costs only",
        "Contribution is sales revenue less all variable costs",
        "Total contribution stays the same whatever the volume sold",
        "Profit is total contribution less total fixed costs",
        "Contribution is sales revenue less all production costs"
      ],
      answer: [1, 3],
      wrong: { 0: "Variable selling costs, such as commission, are also deducted.", 2: "Total contribution rises and falls with volume; it is contribution per unit that stays constant.", 4: "Fixed production costs are not deducted in arriving at contribution." },
      why: "Contribution is sales less every variable cost, and it goes first to cover fixed costs; what remains after fixed costs is profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-07", o: "c2a", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about contribution true or false?",
      rows: [
        "With a constant selling price and variable cost per unit, contribution per unit is the same at any volume.",
        "Sales commission paid per unit sold is deducted in arriving at contribution.",
        "Contribution per unit falls as more units are sold, because fixed costs are spread further.",
        "Contribution is earned on units produced rather than units sold."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Contribution per unit is price less variable cost per unit, so it is constant if both are. Commission is a variable cost. Fixed costs do not affect contribution per unit, and contribution arises only on sales.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-08", o: "c2a", type: "mc", marks: 2, diff: 2,
      stem: "Fairlop Ltd has spare capacity. A customer offers to buy 1,000 units at $30 each. The variable cost is $26 a unit and the full cost, including fixed overhead absorbed, is $34 a unit. Fixed costs will not change. What is the effect on profit of accepting the order?",
      options: ["A decrease of $4,000", "No change", "An increase of $30,000", "An increase of $4,000"],
      answer: 3,
      wrong: { 0: "This compares the price with the full cost of $34, but the fixed overhead is incurred whether or not the order is taken.", 1: "The order does more than cover its own costs: each unit adds $4 of contribution.", 2: "$30,000 is the revenue, before deducting the variable costs of $26,000." },
      why: "As fixed costs do not change, profit rises by the contribution: 1,000 x ($30 - $26) = $4,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-09", o: "c2a", type: "num", marks: 2, diff: 2,
      stem: "Glenrock Ltd has a contribution to sales ratio of 40%. Next year it expects sales revenue of $250,000 and fixed costs of $70,000. What profit does it expect? Give your answer to the nearest $.",
      answer: { value: 30000, dp: 0, unit: "$" },
      steps: [
        "Contribution = sales x C/S ratio = $250,000 x 0.40 = $100,000.",
        "Profit = contribution - fixed costs.",
        "$100,000 - $70,000 = $30,000."
      ],
      why: "With a constant C/S ratio, contribution is sales revenue times the ratio; deducting the fixed costs gives profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-10", o: "c2a", type: "mc", marks: 2, diff: 2,
      stem: "Last month Halston Ltd sold 8,000 units for total revenue of $240,000. Total variable costs were $152,000 and fixed costs were $40,000. What was the contribution per unit?",
      options: ["$6", "$19", "$11", "$30"],
      answer: 2,
      wrong: { 0: "$48,000 ÷ 8,000 also deducts the fixed costs: this is profit per unit.", 1: "$152,000 ÷ 8,000 is the variable cost per unit.", 3: "$240,000 ÷ 8,000 is the selling price per unit." },
      why: "Contribution = $240,000 - $152,000 = $88,000; $88,000 ÷ 8,000 units = $11 a unit.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-11", o: "c2a", type: "num", marks: 2, diff: 2,
      stem: "Inchmore Ltd sells two products. Fixed costs for the period are $50,000. Using the data below, what is the profit for the period? Give your answer to the nearest $.",
      table: { caption: "Inchmore Ltd: sales for the period", head: ["Product", "Units sold", "Price per unit ($)", "Variable cost per unit ($)"], rows: [["X", 3000, 25, 15], ["Y", 2000, 40, 28]] },
      answer: { value: 4000, dp: 0, unit: "$" },
      steps: [
        "X: contribution = 3,000 x ($25 - $15) = $30,000.",
        "Y: contribution = 2,000 x ($40 - $28) = $24,000.",
        "Total contribution = $54,000.",
        "Profit = $54,000 - $50,000 = $4,000."
      ],
      why: "Each product's contribution is units sold times contribution per unit; together they pay the shared fixed costs, and the rest is profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-12", o: "c2a", type: "mc", marks: 2, diff: 1,
      stem: "Contribution is sales revenue less ________. Which words correctly complete this sentence?",
      options: ["variable production costs only", "all production costs", "all variable costs", "all fixed costs"],
      answer: 2,
      wrong: { 0: "Variable selling and distribution costs are also deducted.", 1: "Fixed production costs are not deducted in arriving at contribution.", 3: "Deducting fixed costs from contribution gives profit; contribution itself deducts only variable costs." },
      why: "Contribution deducts every variable cost, from production and from selling, and leaves the fixed costs to be covered.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-13", o: "c2a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following costs is NOT deducted in arriving at contribution?",
      options: ["Factory rent", "Direct labour paid per unit made", "Commission paid per unit sold", "Variable production overhead"],
      answer: 0,
      wrong: { 1: "Direct labour paid per unit varies with output, so it is a variable cost deducted in contribution.", 2: "Commission per unit sold is a variable selling cost, deducted in contribution.", 3: "Variable production overhead is a variable cost, deducted in contribution." },
      why: "Factory rent is a fixed cost: it does not change with volume, so it is deducted after contribution to reach profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-14", o: "c2a", type: "mc", marks: 2, diff: 3,
      stem: "Priya, a manager at Jessop Foods, wants to drop Product Z. Its revenue is $80,000, its variable costs are $60,000 and it is charged $30,000 of the company's fixed costs, so it shows a loss of $10,000. The fixed costs would continue if Z were dropped. What would happen to company profit if Z were dropped?",
      options: ["It would rise by $10,000", "It would fall by $20,000", "It would rise by $30,000", "It would fall by $80,000"],
      answer: 1,
      wrong: { 0: "This assumes the reported loss disappears, but the $30,000 of fixed costs would remain and fall on other products.", 2: "The fixed costs are not saved: they continue whether or not Z is made.", 3: "Only the revenue is counted; the $60,000 of variable costs would be saved too." },
      why: "Dropping Z loses its contribution of $80,000 - $60,000 = $20,000 while the fixed costs stay, so profit falls by $20,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2a-15", o: "c2a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about the contribution to sales (C/S) ratio. (1) It is contribution divided by sales revenue. (2) If selling price and variable cost per unit do not change, it stays the same as sales volume changes. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also true: price and variable cost per unit fix the ratio, whatever the volume.", 1: "Statement 1 is also true: that is how the ratio is defined.", 3: "Both statements are true." },
      why: "The C/S ratio is contribution ÷ sales. With constant price and unit variable cost, contribution per unit ÷ price is constant, so the ratio does not change with volume.",
      rev: ['solve', 'fact']
    },

    // c2b: profit under absorption and marginal costing, inventory valuation
    {
      id: "c2b-01", o: "c2b", type: "num", marks: 2, diff: 1,
      stem: "Fenwick Ltd had no opening inventory. This period it made 12,000 units and sold 10,500. Using marginal costing, what is the value of closing inventory? Give your answer to the nearest $.",
      table: { caption: "Fenwick Ltd: cost per unit", head: ["Item", "$"], rows: [["Direct materials", 9], ["Direct labour", 7], ["Variable production overhead", 3], ["Fixed production overhead absorbed", 5], ["Variable selling cost", 1.5]] },
      answer: { value: 28500, dp: 0, unit: "$" },
      steps: [
        "Closing inventory = 12,000 - 10,500 = 1,500 units.",
        "Variable production cost = $9 + $7 + $3 = $19 a unit (no fixed overhead, no selling cost).",
        "Value = 1,500 x $19 = $28,500."
      ],
      why: "Marginal costing values inventory at variable production cost. Fixed production overhead is a period cost and selling costs are never inventoried.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-02", o: "c2b", type: "mc", marks: 2, diff: 2,
      stem: "Gorran Ltd absorbs fixed production overhead on budgeted output. It ends the period with 2,000 units of inventory. Using absorption costing, what is the value of closing inventory?",
      table: { caption: "Gorran Ltd: the period", head: ["Item", "Value"], rows: [["Variable production cost per unit", "$30"], ["Variable selling cost per unit", "$3"], ["Budgeted fixed production overhead", "$96,000"], ["Budgeted output", "12,000 units"], ["Actual output", "16,000 units"]] },
      options: ["$76,000", "$60,000", "$82,000", "$72,000"],
      answer: 0,
      wrong: { 1: "2,000 x $30 values inventory at variable production cost: that is marginal costing.", 2: "2,000 x $41 adds the variable selling cost, which is never part of inventory.", 3: "2,000 x $36 works the overhead rate on actual output ($96,000 ÷ 16,000) instead of budgeted output." },
      why: "Rate = $96,000 ÷ 12,000 = $8, so full production cost = $30 + $8 = $38. 2,000 x $38 = $76,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-03", o: "c2b", type: "num", marks: 2, diff: 2,
      stem: "Hexham Products had no opening inventory. Using marginal costing, what is the profit for the period? Give your answer to the nearest $.",
      table: { caption: "Hexham Products: the period", head: ["Item", "Value"], rows: [["Units made", "8,000"], ["Units sold", "7,000"], ["Selling price per unit", "$45"], ["Variable production cost per unit", "$20"], ["Variable selling cost per unit", "$3"], ["Fixed production overhead incurred", "$70,000"], ["Fixed selling and administration costs", "$30,000"]] },
      answer: { value: 54000, dp: 0, unit: "$" },
      steps: [
        "Contribution per unit = $45 - $20 - $3 = $22.",
        "Contribution = 7,000 units sold x $22 = $154,000.",
        "Fixed costs = $70,000 + $30,000 = $100,000, all charged in the period.",
        "Profit = $154,000 - $100,000 = $54,000."
      ],
      why: "Marginal costing deducts all fixed costs, production included, in the period incurred, from contribution earned on units sold.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-04", o: "c2b", type: "num", marks: 2, diff: 3,
      stem: "Ilkley Ltd absorbs fixed production overhead on budgeted output. There was no opening inventory. Using absorption costing, what is the profit for the period? Give your answer to the nearest $.",
      table: { caption: "Ilkley Ltd: the period", head: ["Item", "Value"], rows: [["Budgeted fixed production overhead", "$90,000"], ["Budgeted output", "9,000 units"], ["Actual fixed production overhead", "$92,000"], ["Units made", "8,000"], ["Units sold", "7,500"], ["Selling price per unit", "$60"], ["Variable production cost per unit", "$25"], ["Variable selling cost per unit", "$2"], ["Fixed selling and administration costs", "$25,000"]] },
      answer: { value: 135500, dp: 0, unit: "$" },
      steps: [
        "Absorption rate = $90,000 ÷ 9,000 = $10; full production cost = $25 + $10 = $35 a unit.",
        "Gross profit before adjustment = 7,500 x ($60 - $35) = $187,500.",
        "Absorbed = 8,000 x $10 = $80,000; actual $92,000, so $12,000 is under-absorbed and deducted: $175,500.",
        "Less variable selling cost 7,500 x $2 = $15,000: $160,500.",
        "Less fixed selling and administration $25,000: profit = $135,500."
      ],
      why: "Absorption costing charges units sold at full production cost, then adjusts for under-absorbed overhead and deducts non-production costs as period costs.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-05", o: "c2b", type: "mc", marks: 2, diff: 1,
      stem: "Jarrow Ltd budgets fixed production overhead of $120,000 and fixed administration costs of $45,000 for an output of 15,000 units. Variable costs per unit are: direct materials $12, direct labour $9, variable production overhead $3 and variable selling cost $2. What is the full production cost per unit under absorption costing?",
      options: ["$24", "$34", "$37", "$32"],
      answer: 3,
      wrong: { 0: "$24 is the variable production cost: it leaves out fixed production overhead.", 1: "$34 adds the variable selling cost, which is not a production cost.", 2: "$37 adds selling cost and $3 of administration cost per unit; neither is a production cost." },
      why: "Full production cost = variable production cost $24 + fixed production overhead ($120,000 ÷ 15,000 = $8) = $32.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-06", o: "c2b", type: "mc", marks: 2, diff: 2,
      stem: "Kelso Ltd budgeted fixed production overhead of $72,000 for an output of 8,000 units. It actually made 8,500 units and spent $74,000 on fixed production overhead. What was the under- or over-absorption?",
      options: ["$2,500 over-absorbed", "$2,500 under-absorbed", "$2,000 under-absorbed", "$4,500 over-absorbed"],
      answer: 0,
      wrong: { 1: "The size is right but the direction is reversed: more was absorbed than was spent.", 2: "This compares actual with budgeted spending; absorption depends on overhead absorbed on actual output.", 3: "500 extra units x $9 ignores the $2,000 overspend." },
      why: "Rate = $72,000 ÷ 8,000 = $9. Absorbed = 8,500 x $9 = $76,500, more than the $74,000 spent, so $2,500 is over-absorbed.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-07", o: "c2b", type: "match", marks: 2, diff: 1,
      stem: "For each cost, say whether it is included in the value of a unit of inventory under both methods, under absorption costing only, or under neither.",
      rows: ["Direct materials", "Fixed production overhead", "Variable selling cost", "Variable production overhead"],
      cols: ["Both methods", "Absorption costing only", "Neither method"],
      answer: [0, 1, 2, 0],
      why: "Both methods inventory variable production costs. Only absorption costing adds fixed production overhead. Selling costs are never part of inventory.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-08", o: "c2b", type: "mc", marks: 2, diff: 1,
      stem: "How is fixed production overhead treated in a marginal costing statement of profit or loss?",
      options: ["Absorbed into the cost of each unit made", "Charged in full in the period it is incurred", "Charged only on the units sold in the period", "Carried forward in closing inventory"],
      answer: 1,
      wrong: { 0: "Absorbing overhead into units is absorption costing.", 2: "Charging it on units sold would defer part of it in inventory, as absorption costing does.", 3: "Under marginal costing, inventory holds no fixed overhead." },
      why: "Marginal costing treats fixed production overhead as a period cost: the whole amount incurred is charged against that period's contribution.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-09", o: "c2b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are features of an absorption costing statement of profit or loss?",
      options: [
        "Contribution is shown as a subtotal",
        "Closing inventory includes a share of fixed production overhead",
        "Fixed selling costs are absorbed into the cost of inventory",
        "An adjustment is made for under- or over-absorbed overhead",
        "Fixed production overhead incurred is charged in full as a period cost"
      ],
      answer: [1, 3],
      wrong: { 0: "Contribution is the subtotal of a marginal costing statement; absorption costing shows gross profit.", 2: "Only production overhead is absorbed; selling costs are period costs.", 4: "Charging all fixed production overhead to the period is marginal costing." },
      why: "Absorption costing values units at full production cost, so inventory carries fixed overhead, and the gap between overhead absorbed and incurred must be adjusted.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-10", o: "c2b", type: "num", marks: 2, diff: 3,
      stem: "Lindale Ltd uses absorption costing with a rate of $4 a unit, based on budgeted fixed production overhead of $48,000 and budgeted output of 12,000 units. Unit costs have not changed for two years. Using the data below, what is the profit for the period? Give your answer to the nearest $.",
      table: { caption: "Lindale Ltd: the period", head: ["Item", "Value"], rows: [["Opening inventory", "1,000 units"], ["Units made", "13,000"], ["Units sold", "12,500"], ["Selling price per unit", "$30"], ["Variable production cost per unit", "$14"], ["Actual fixed production overhead", "$49,000"], ["Variable selling cost per unit", "$1"], ["Fixed selling and administration costs", "$20,000"]] },
      answer: { value: 120500, dp: 0, unit: "$" },
      steps: [
        "Full production cost = $14 + $4 = $18 a unit.",
        "Gross profit before adjustment = 12,500 x ($30 - $18) = $150,000.",
        "Absorbed = 13,000 x $4 = $52,000; actual $49,000, so $3,000 over-absorbed is added: $153,000.",
        "Less variable selling cost 12,500 x $1 = $12,500: $140,500.",
        "Less fixed selling and administration $20,000: profit = $120,500."
      ],
      why: "With stable unit costs, cost of sales is units sold at full production cost; over-absorbed overhead is added back, then non-production costs are deducted.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-11", o: "c2b", type: "mc", marks: 2, diff: 2,
      stem: "Morley Ltd made 10,000 units and sold 9,000, with no opening inventory. Using marginal costing, what is the profit for the period?",
      table: { caption: "Morley Ltd: the period", head: ["Item", "Value"], rows: [["Selling price per unit", "$25"], ["Variable production cost per unit", "$11"], ["Variable selling cost per unit", "$2"], ["Fixed production overhead (budget and actual)", "$40,000"], ["Budgeted output", "10,000 units"], ["Fixed administration costs", "$15,000"]] },
      options: ["$57,000", "$71,000", "$65,000", "$53,000"],
      answer: 3,
      wrong: { 0: "This carries 1,000 x $4 of fixed overhead forward in inventory: it is the absorption costing profit.", 1: "This leaves out the variable selling cost of $2 a unit sold.", 2: "This earns contribution on the 10,000 units made instead of the 9,000 sold." },
      why: "Contribution = 9,000 x ($25 - $11 - $2) = $108,000. Profit = $108,000 - $40,000 - $15,000 = $53,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-12", o: "c2b", type: "mc", marks: 2, diff: 1,
      stem: "Under marginal costing, which cost per unit is used to value closing inventory?",
      options: ["Prime cost", "Total variable cost, including selling costs", "Variable production cost", "Full production cost"],
      answer: 2,
      wrong: { 0: "Prime cost leaves out variable production overhead, which is part of variable production cost.", 1: "Selling costs are never included in inventory.", 3: "Full production cost includes fixed overhead: that is absorption costing." },
      why: "Marginal costing values inventory at variable production cost: direct materials, direct labour, direct expenses and variable production overhead.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-13", o: "c2b", type: "match", marks: 2, diff: 2,
      stem: "Wardle Ltd is choosing how to value its inventory. Are the following statements about the two costing methods true or false?",
      rows: [
        "Under absorption costing, fixed selling overheads are included in inventory.",
        "Under marginal costing, closing inventory is valued at variable production cost.",
        "Under marginal costing, under-absorbed overhead appears in the statement of profit or loss.",
        "Under absorption costing, closing inventory carries part of this period's fixed production overhead into the next period."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 1, 0],
      why: "Only production overhead is absorbed. Marginal costing values inventory at variable production cost and absorbs nothing, so no under-absorption arises. Fixed overhead in closing inventory is charged when those units are sold.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-14", o: "c2b", type: "num", marks: 2, diff: 2,
      stem: "Norbury Ltd made 7,000 units and sold 6,000 at $35 each. Variable production cost is $16 a unit and sales commission is 10% of the selling price. Using marginal costing, what is the total contribution for the period? Give your answer to the nearest $.",
      answer: { value: 93000, dp: 0, unit: "$" },
      steps: [
        "Commission = 10% x $35 = $3.50 a unit sold.",
        "Contribution per unit = $35 - $16 - $3.50 = $15.50.",
        "Total contribution = 6,000 units sold x $15.50 = $93,000."
      ],
      why: "Contribution in a marginal costing statement is sales less the variable cost of units sold, including variable selling costs such as commission.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2b-15", o: "c2b", type: "num", marks: 2, diff: 3,
      stem: "Otley Ltd absorbs fixed production overhead at $14 a unit (budget $70,000 for 5,000 units). It made 5,000 units and spent exactly $70,000. Opening inventory was 600 units and closing inventory 200 units, all at the same unit costs. Price is $80, variable production cost $36, variable selling cost $4 a unit and fixed administration $50,000. Using absorption costing, what is the profit? Give your answer to the nearest $.",
      answer: { value: 90400, dp: 0, unit: "$" },
      steps: [
        "Units sold = 600 + 5,000 - 200 = 5,400.",
        "Full production cost = $36 + $14 = $50; gross profit = 5,400 x ($80 - $50) = $162,000.",
        "Absorbed 5,000 x $14 = $70,000 equals actual, so no adjustment.",
        "Less variable selling 5,400 x $4 = $21,600 and administration $50,000.",
        "Profit = $162,000 - $21,600 - $50,000 = $90,400."
      ],
      why: "Units sold come from opening inventory plus production less closing inventory; under absorption costing each is charged at full production cost before non-production costs.",
      rev: ['solve', 'fact']
    },

    // c2c: reconciling the two profits
    {
      id: "c2c-01", o: "c2c", type: "num", marks: 2, diff: 1,
      stem: "Pembury Ltd's marginal costing profit for the period is $84,000. Inventory rose from 2,000 units to 3,500 units. Fixed production overhead is absorbed at $6 a unit. What is the absorption costing profit? Give your answer to the nearest $.",
      answer: { value: 93000, dp: 0, unit: "$" },
      steps: [
        "Increase in inventory = 3,500 - 2,000 = 1,500 units.",
        "Fixed overhead carried forward = 1,500 x $6 = $9,000.",
        "Inventory rose, so absorption costing profit is higher: $84,000 + $9,000 = $93,000."
      ],
      why: "When inventory rises, absorption costing defers fixed overhead in closing inventory, so its profit exceeds marginal costing profit by the change in units times the rate.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-02", o: "c2c", type: "mc", marks: 2, diff: 2,
      stem: "Quarry Ltd's absorption costing profit for the period is $120,000. Inventory fell from 4,000 units to 2,500 units. Variable production cost is $15 a unit and fixed production overhead is absorbed at $8 a unit. What is the marginal costing profit?",
      options: ["$132,000", "$108,000", "$142,500", "$154,500"],
      answer: 0,
      wrong: { 1: "The direction is reversed: when inventory falls, marginal costing profit is the higher one.", 2: "This uses the variable production cost of $15, which is the same under both methods and causes no difference.", 3: "This uses the full production cost of $23; only the $8 of fixed overhead differs." },
      why: "Inventory fell by 1,500 units, releasing 1,500 x $8 = $12,000 of earlier overhead under absorption costing, so marginal costing profit is $120,000 + $12,000 = $132,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-03", o: "c2c", type: "mc", marks: 2, diff: 1,
      stem: "In a period when production exceeds sales and unit costs do not change, which statement is correct?",
      options: [
        "Absorption costing profit is higher, by the inventory increase times the full production cost per unit",
        "Marginal costing profit is higher, by the inventory increase times the fixed overhead per unit",
        "Absorption costing profit is higher, by the inventory increase times the fixed overhead per unit",
        "The two profits are the same, because the fixed overhead incurred is the same"
      ],
      answer: 2,
      wrong: { 0: "Variable production cost is inventoried under both methods, so only the fixed overhead per unit makes a difference.", 1: "When inventory rises, it is absorption costing that defers overhead and shows the higher profit.", 3: "The overhead incurred is the same, but absorption costing carries part of it forward in inventory." },
      why: "Absorption costing carries fixed overhead in the extra inventory into the next period, so its profit is higher by the units added times the absorption rate.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-04", o: "c2c", type: "match", marks: 2, diff: 1,
      stem: "Unit costs and absorption rates are the same in every period. For each period, which method reports the higher profit?",
      rows: [
        "Production 10,000 units; sales 9,000 units",
        "Production 8,000 units; sales 8,500 units",
        "Production and sales both 7,000 units",
        "Opening inventory 1,200 units; closing inventory 500 units"
      ],
      cols: ["Absorption costing", "Marginal costing", "Neither: the same"],
      answer: [0, 1, 2, 1],
      why: "Inventory rising favours absorption costing; inventory falling favours marginal costing; no change in inventory gives equal profits.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-05", o: "c2c", type: "num", marks: 2, diff: 2,
      stem: "Rydal Ltd's absorption costing profit is $65,000 and its marginal costing profit is $56,000. Fixed production overhead is absorbed at $3 a unit and unit costs did not change. By how many units did inventory change during the period? Give a whole number.",
      answer: { value: 3000, dp: 0, unit: "units" },
      steps: [
        "Difference in profit = $65,000 - $56,000 = $9,000.",
        "Difference = change in inventory x absorption rate.",
        "Change in inventory = $9,000 ÷ $3 = 3,000 units (an increase, as absorption profit is higher)."
      ],
      why: "The whole difference between the two profits is fixed overhead carried in the change in inventory, so dividing it by the rate gives the change in units.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-06", o: "c2c", type: "mc", marks: 2, diff: 2,
      stem: "Selby Ltd's marginal costing profit is $74,000 and its absorption costing profit is $66,000. Variable production cost is $11 a unit and fixed production overhead is absorbed at $5 a unit. What happened to inventory during the period?",
      options: ["It rose by 1,600 units", "It fell by 500 units", "It fell by 1,600 units", "It rose by 500 units"],
      answer: 2,
      wrong: { 0: "The size is right, but marginal costing profit is higher, which means inventory fell.", 1: "$8,000 ÷ $16 divides by the full production cost; only the $5 of fixed overhead explains the gap.", 3: "This divides by the full production cost and reverses the direction." },
      why: "Marginal costing profit is $8,000 higher, so inventory fell and released overhead: $8,000 ÷ $5 = 1,600 units.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-07", o: "c2c", type: "num", marks: 2, diff: 2,
      stem: "Tarn Ltd's absorption costing profit is $210,000. Opening inventory was 6,000 units and closing inventory 4,200 units. Fixed production overhead is absorbed at $12.50 a unit. What is the marginal costing profit? Give your answer to the nearest $.",
      answer: { value: 232500, dp: 0, unit: "$" },
      steps: [
        "Fall in inventory = 6,000 - 4,200 = 1,800 units.",
        "Fixed overhead released = 1,800 x $12.50 = $22,500.",
        "Inventory fell, so marginal costing profit is higher: $210,000 + $22,500 = $232,500."
      ],
      why: "When inventory falls, absorption costing charges overhead brought forward from earlier periods, so marginal costing profit is higher by the fall times the rate.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-08", o: "c2c", type: "mc", marks: 2, diff: 3,
      stem: "Ulverston Ltd held 1,000 units at the start and 1,000 units at the end of the period. Opening inventory carried fixed overhead of $5 a unit; this period's absorption rate, used for closing inventory, is $7 a unit. Marginal costing profit is $50,000. What is the absorption costing profit?",
      options: ["$50,000", "$48,000", "$57,000", "$52,000"],
      answer: 3,
      wrong: { 0: "Units did not change, but the overhead per unit did, so the fixed overhead in inventory changed by $2,000.", 1: "The direction is reversed: closing inventory holds more overhead than opening, which raises absorption profit.", 2: "This adds the overhead in closing inventory but forgets to deduct the $5,000 in opening inventory." },
      why: "Absorption profit = marginal profit + overhead in closing inventory - overhead in opening inventory = $50,000 + $7,000 - $5,000 = $52,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-09", o: "c2c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. (1) If opening and closing inventory are the same and unit costs have not changed, absorption and marginal costing give the same profit. (2) When sales exceed production, absorption costing reports the higher profit. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: when sales exceed production inventory falls, and marginal costing profit is higher.", 2: "Statement 2 is false: falling inventory favours marginal costing.", 3: "Statement 1 is true: with no change in inventory, no fixed overhead moves between periods." },
      why: "Profits differ only by fixed overhead moved through inventory. No change means equal profits; a fall releases overhead, lowering absorption profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-10", o: "c2c", type: "mr", marks: 2, diff: 2,
      stem: "Vane Ltd's absorption costing profit is higher than its marginal costing profit this period. Which TWO statements explain why?",
      options: [
        "Sales exceeded production",
        "Production exceeded sales",
        "Fixed selling overheads were absorbed into inventory",
        "Some of this period's fixed production overhead is carried forward in closing inventory",
        "Variable production cost per unit is higher under absorption costing"
      ],
      answer: [1, 3],
      wrong: { 0: "If sales exceeded production, inventory would fall and marginal costing profit would be higher.", 2: "Selling overheads are period costs under both methods.", 4: "Variable production cost per unit is the same under both methods." },
      why: "Inventory built up, so absorption costing deferred part of this period's fixed production overhead in closing inventory, raising its profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-11", o: "c2c", type: "num", marks: 2, diff: 2,
      stem: "Wexcombe Ltd's marginal costing profit for the period is $145,000. Fixed production overhead is absorbed on budgeted output, and unit costs did not change. Using the data below, what is the absorption costing profit? Give your answer to the nearest $.",
      table: { caption: "Wexcombe Ltd: the period", head: ["Item", "Value"], rows: [["Budgeted fixed production overhead", "$100,000"], ["Budgeted output", "20,000 units"], ["Opening inventory", "1,000 units"], ["Units made", "20,000"], ["Units sold", "18,500"]] },
      answer: { value: 152500, dp: 0, unit: "$" },
      steps: [
        "Absorption rate = $100,000 ÷ 20,000 = $5 a unit.",
        "Closing inventory = 1,000 + 20,000 - 18,500 = 2,500 units; change = +1,500 units.",
        "Overhead carried forward = 1,500 x $5 = $7,500.",
        "Absorption costing profit = $145,000 + $7,500 = $152,500."
      ],
      why: "Inventory rose by 1,500 units, so absorption costing profit is higher by 1,500 times the $5 absorption rate.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-12", o: "c2c", type: "mc", marks: 2, diff: 2,
      stem: "Which adjustment turns marginal costing profit into absorption costing profit?",
      options: [
        "Add the fixed overhead in closing inventory; deduct the fixed overhead in opening inventory",
        "Add the fixed overhead in opening inventory; deduct the fixed overhead in closing inventory",
        "Add the overhead under-absorbed in the period",
        "Deduct the variable production cost of the change in inventory"
      ],
      answer: 0,
      wrong: { 1: "This is reversed: it turns absorption costing profit into marginal costing profit.", 2: "Under- or over-absorption is already part of absorption costing profit; it is not a reconciling item.", 3: "Variable production cost is inventoried under both methods, so it causes no difference." },
      why: "Absorption costing defers overhead in closing inventory (raising profit) and charges overhead brought forward in opening inventory (lowering it); marginal costing does neither.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-13", o: "c2c", type: "mc", marks: 2, diff: 2,
      stem: "Wendy, the finance director of Yarrow Ltd, has a marginal costing profit of $40,000 for the quarter. Inventory fell by 2,000 units. Variable production cost is $13 a unit and fixed production overhead is absorbed at $9 a unit. What is the absorption costing profit?",
      options: ["$58,000", "($4,000)", "$14,000", "$22,000"],
      answer: 3,
      wrong: { 0: "The direction is reversed: when inventory falls, absorption costing profit is the lower one.", 2: "This uses the variable production cost of $13 instead of the fixed overhead rate.", 1: "This uses the full production cost of $22; only the $9 of fixed overhead differs." },
      why: "The fall in inventory releases 2,000 x $9 = $18,000 of earlier overhead under absorption costing, so its profit is $40,000 - $18,000 = $22,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-14", o: "c2c", type: "mc", marks: 2, diff: 3,
      stem: "Zennor Ltd had no opening inventory and 2,500 units of closing inventory. Fixed production overhead is absorbed at $4 a unit, and $3,000 was under-absorbed in the period. Marginal costing profit is $70,000. What is the absorption costing profit?",
      options: ["$77,000", "$60,000", "$80,000", "$83,000"],
      answer: 2,
      wrong: { 0: "This deducts the under-absorption, but it is already within absorption costing profit and is not a reconciling item.", 1: "The direction is reversed: inventory rose, so absorption costing profit is higher.", 3: "This adds the under-absorption, which is not a reconciling item." },
      why: "The only reconciling item is fixed overhead in the change in inventory: 2,500 x $4 = $10,000. Absorption profit = $70,000 + $10,000 = $80,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-15", o: "c2c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about reconciling the two profits true or false?",
      rows: [
        "The difference in profit equals the change in inventory units times the full production cost per unit.",
        "When inventory falls, marginal costing shows the higher profit.",
        "If production equals sales and unit costs do not change, the two profits are the same.",
        "Under- or over-absorbed overhead is a separate item in the reconciliation."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Only the fixed overhead per unit differs. A fall in inventory favours marginal costing; no change gives equal profits. Under- or over-absorption sits inside absorption profit, not in the reconciliation.",
      rev: ['solve', 'fact']
    },

    // c2d: weighing up the two methods
    {
      id: "c2d-01", o: "c2d", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is an advantage of absorption costing?",
      options: [
        "No under- or over-absorption of overhead arises",
        "Profit moves in line with sales volume",
        "It meets IAS 2 for inventory in financial statements",
        "Contribution is shown, which helps short-term decisions"
      ],
      answer: 2,
      wrong: { 0: "This is an advantage of marginal costing, which absorbs no overhead.", 1: "This is an advantage of marginal costing; absorption profit also moves with production.", 3: "This is an advantage of marginal costing; absorption costing shows gross profit." },
      why: "IAS 2 requires inventory cost to include fixed production overhead, so absorption costing is the method needed for published financial statements.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-02", o: "c2d", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is an advantage of marginal costing?",
      options: [
        "Profit cannot be raised simply by building up inventory",
        "It meets IAS 2 for inventory in financial statements",
        "Each product carries a share of fixed production overhead",
        "Profits are smoother when sales are seasonal"
      ],
      answer: 0,
      wrong: { 1: "IAS 2 requires fixed production overhead in inventory, so this favours absorption costing.", 2: "Charging fixed overhead to products is the point of absorption costing.", 3: "With steady production and seasonal sales, absorption costing gives the smoother profits." },
      why: "Under marginal costing all fixed overhead is charged in the period, so profit depends on sales; producing for inventory cannot inflate it.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-03", o: "c2d", type: "match", marks: 2, diff: 1,
      stem: "Match each feature to the costing method it describes.",
      rows: [
        "Shows contribution, which helps short-term decisions",
        "Is needed for inventory in published financial statements",
        "Avoids apportioning and absorbing fixed overheads",
        "Lets profit rise when more is produced than sold"
      ],
      cols: ["Marginal costing", "Absorption costing"],
      answer: [0, 1, 0, 1],
      why: "Marginal costing shows contribution and absorbs no overhead. Absorption costing is required by IAS 2 and defers overhead in inventory, so extra output can lift profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-04", o: "c2d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are disadvantages of marginal costing?",
      options: [
        "It cannot be used for inventory in published financial statements",
        "Profit can be manipulated by producing for inventory",
        "Prices based on marginal cost may fail to cover fixed costs",
        "Under- and over-absorbed overhead must be explained",
        "Fixed overheads must be shared between products on arbitrary bases"
      ],
      answer: [0, 2],
      wrong: { 1: "Producing for inventory lifts profit only under absorption costing.", 3: "Under- and over-absorption arise only under absorption costing.", 4: "Arbitrary apportionment is needed only in absorption costing." },
      why: "IAS 2 requires fixed production overhead in published inventory, and a price set from variable cost alone may not recover the fixed costs.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-05", o: "c2d", type: "mc", marks: 2, diff: 2,
      stem: "Hassan manages a factory at Tilbury Castings and earns a bonus on absorption costing profit. Demand is flat, but in the last month of the year he raises production well above sales. What is the most likely effect on this year's reported profit?",
      options: [
        "It falls, as more fixed overhead is incurred",
        "It is unchanged, as sales volumes and selling prices are unchanged",
        "It falls, as more overhead is under-absorbed",
        "It rises, as fixed overhead is carried forward in inventory"
      ],
      answer: 3,
      wrong: { 0: "Fixed overhead does not rise with output; the same total is spread over more units.", 1: "That would be true under marginal costing, not absorption costing.", 2: "Higher output absorbs more overhead, so under-absorption falls or becomes over-absorption." },
      why: "Extra units in closing inventory carry this year's fixed overhead into next year, so absorption profit rises without extra sales: a known weakness of the method.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-06", o: "c2d", type: "mc", marks: 2, diff: 2,
      stem: "IAS 2 Inventories requires the cost of inventory in published financial statements to include ________. Which words correctly complete this sentence?",
      options: [
        "selling and distribution costs",
        "fixed production overheads, based on normal capacity",
        "variable production costs only",
        "a share of the general administration costs of head office"
      ],
      answer: 1,
      wrong: { 0: "Selling and distribution costs are excluded from inventory cost.", 2: "Valuing at variable production cost only is marginal costing, which IAS 2 does not allow.", 3: "General administration costs not linked to production are excluded." },
      why: "IAS 2 includes production overheads in cost, with fixed overhead allocated on the normal capacity of the facilities: this is absorption costing.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-07", o: "c2d", type: "mc", marks: 2, diff: 2,
      stem: "Ulla runs Corrie Garden Furniture, which makes the same number of chairs every month but sells most of them in spring and summer. She wants monthly profits that do not swing sharply. Which method and reason are correct?",
      options: [
        "Marginal costing, as all fixed overhead is charged in the month incurred",
        "Absorption costing, as overhead in inventory is charged when sold",
        "Marginal costing, as inventory is valued at variable cost",
        "Either, as the methods always give the same monthly profit"
      ],
      answer: 1,
      wrong: { 0: "Charging fixed overhead as incurred makes profit follow sales, so it swings with the seasons.", 2: "Valuing inventory lower does not smooth profit; profit still follows seasonal sales.", 3: "The profits differ whenever inventory changes, which happens every month here." },
      why: "With steady production, absorption costing holds fixed overhead in inventory in the quiet months and charges it when the chairs are sold, so profit swings less.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-08", o: "c2d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. (1) Marginal costing values closing inventory at a higher amount than absorption costing. (2) Absorption costing reflects the view that products cannot be made without incurring fixed production costs. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false: marginal costing leaves out fixed overhead, so its inventory value is lower.", 2: "Statement 1 is false: absorption costing gives the higher inventory value.", 3: "Statement 2 is true: it is the main argument for absorbing fixed production overhead." },
      why: "Absorption costing adds fixed overhead to each unit, giving a higher inventory value, because it treats fixed production costs as part of the cost of making a product.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-09", o: "c2d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT an argument in favour of marginal costing?",
      options: [
        "It avoids arbitrary apportionment of fixed overheads",
        "It shows contribution, which helps decision making",
        "It treats fixed overhead as a cost of the period",
        "It meets IAS 2 for published financial statements"
      ],
      answer: 3,
      wrong: { 0: "Avoiding apportionment and absorption is a real benefit of marginal costing.", 1: "Showing contribution is a real benefit of marginal costing.", 2: "Many argue fixed overhead is time-based, so treating it as a period cost is an argument for marginal costing." },
      why: "IAS 2 requires inventory to include fixed production overhead, so marginal costing does not meet it: that is an argument for absorption costing.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-10", o: "c2d", type: "mc", marks: 2, diff: 1,
      stem: "Assuming prices and costs are stable, marginal costing profit for a period depends on the ________. Which words correctly complete this sentence?",
      options: ["volume of production", "volume of sales", "change in inventory", "fixed overhead absorbed"],
      answer: 1,
      wrong: { 0: "Production volume affects absorption costing profit, not marginal costing profit.", 2: "The change in inventory explains the gap between the two methods; it does not affect marginal costing profit.", 3: "Marginal costing absorbs no overhead." },
      why: "Marginal costing profit is contribution on units sold less the period's fixed costs, so with stable prices and costs it moves only with sales volume.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-11", o: "c2d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are arguments in favour of absorption costing?",
      options: [
        "It shows how profit changes with sales volume",
        "Fixed production costs are needed to make products, so products should bear them",
        "It removes the need to estimate overhead absorption rates",
        "It is required for valuing inventory in published financial statements",
        "It prevents managers raising profit by building inventory"
      ],
      answer: [1, 3],
      wrong: { 0: "Showing the effect of sales volume through contribution is a strength of marginal costing.", 2: "Absorption costing depends on estimated, budgeted absorption rates.", 4: "Absorption costing is the method that allows profit to be raised by building inventory." },
      why: "Absorption costing treats fixed production costs as product costs and is what IAS 2 requires for published inventory.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-12", o: "c2d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the two methods true or false?",
      rows: [
        "Over the whole life of a business, total profit is the same under both methods.",
        "A company that uses marginal costing internally must adjust its inventory for published accounts.",
        "Absorption costing removes the need to explain under- or over-absorbed overhead.",
        "Marginal costing profit can be increased by producing more than is sold."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Over a whole life all costs are charged, so only timing differs. IAS 2 requires fixed overhead in published inventory. Under- and over-absorption arise only in absorption costing, and marginal profit follows sales.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-13", o: "c2d", type: "mc", marks: 2, diff: 3,
      stem: "Rhian is the management accountant of Penlan Ltd, which uses marginal costing for its monthly reports. For the year-end published financial statements, what must she do with inventory?",
      options: [
        "Nothing: inventory at variable production cost is acceptable",
        "Add a share of selling and administration costs",
        "Value it at selling price less a normal profit margin",
        "Add fixed production overhead to the inventory value"
      ],
      answer: 3,
      wrong: { 0: "IAS 2 does not allow inventory to exclude fixed production overhead.", 1: "Selling and administration costs are never included in inventory cost.", 2: "Inventory is valued at the lower of cost and net realisable value, not at a price less margin." },
      why: "IAS 2 requires inventory cost to include fixed production overhead, so marginal costing values must be adjusted up to full production cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-14", o: "c2d", type: "mc", marks: 2, diff: 2,
      stem: "Saltash Ltd sets all its prices at variable production cost plus 10%. What is the main risk of this approach?",
      options: [
        "Prices may fail to cover fixed costs",
        "Inventory will be overvalued in the financial statements",
        "Prices will be too high, as fixed overhead is counted twice",
        "Profit will be overstated when inventory rises"
      ],
      answer: 0,
      wrong: { 1: "Marginal costing gives the lower inventory value, not a higher one.", 2: "Variable cost plus 10% leaves fixed overhead out entirely; nothing is counted twice.", 3: "Profit rising with inventory is a feature of absorption costing." },
      why: "A small mark-up on variable cost may not generate enough contribution to pay the fixed costs. In the long run prices must cover full cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-15", o: "c2d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is a weakness of absorption costing?",
      options: [
        "It cannot be used for published inventory",
        "It ignores the need for prices to cover fixed production costs",
        "Overhead is absorbed using estimates and arbitrary bases",
        "It does not distinguish product costs from period costs"
      ],
      answer: 2,
      wrong: { 0: "Absorption costing is the method IAS 2 requires for published inventory.", 1: "Absorption costing charges fixed production costs to products; it is marginal-cost pricing that risks ignoring them.", 3: "Absorption costing treats production costs as product costs and non-production costs as period costs." },
      why: "Absorption rates depend on budgeted overhead and output and on bases chosen to share overhead, so unit costs rest on estimates and judgement.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-16", o: "c2c", type: "mc", marks: 2, diff: 3,
      stem: "Ormsby Ltd sells one product at $30 with a variable cost of $12. Fixed production overhead is $40,000 a month, absorbed on normal output of 5,000 units, and fixed selling costs are $10,000 a month. In month 1 it made 5,000 units and sold 4,000; in month 2 it made 4,000 and sold 5,000. There was no opening inventory. What were the absorption costing profits?",
      options: ["Month 1 $30,000; month 2 $32,000","Month 1 $30,000; month 2 $40,000","Month 1 $14,000; month 2 $48,000","Month 1 $22,000; month 2 $40,000"],
      answer: 0,
      wrong: {"1":"Month 2 leaves out the $8,000 under-absorbed overhead: only 4,000 units absorbed $8 each.","2":"This reverses the inventory adjustment: profit is higher under absorption costing when inventory rises.","3":"These are the marginal costing profits."},
      why: "OAR = $8. Marginal: month 1 4,000 x $18 - $50,000 = $22,000; month 2 5,000 x $18 - $50,000 = $40,000. Absorption adds 1,000 x $8 in month 1 ($30,000) and deducts it in month 2 ($32,000).",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-17", o: "c2c", type: "mc", marks: 2, diff: 3,
      stem: "Pilling Ltd sells one product at $25 with a variable cost of $15. Fixed production overhead is $60,000 a month, absorbed on normal output of 6,000 units, and other fixed costs are $8,000 a month. It made 6,000 units in each of months 1 and 2, and sold 5,000 in month 1 and 7,000 in month 2. There was no opening inventory. What were the absorption costing results?",
      options: ["Loss $8,000 in month 1; profit $2,000 in month 2","Loss $18,000 in month 1; profit $2,000 in month 2","Loss $28,000 in month 1; profit $12,000 in month 2","Loss $8,000 in both months"],
      answer: 3,
      wrong: {"0":"Month 2 is left at the marginal result, though inventory fell by 1,000 units.","1":"These are the marginal costing results.","2":"This adjusts the marginal results the wrong way: building inventory raises absorption profit."},
      why: "OAR = $10. Marginal: month 1 5,000 x $10 - $68,000 = -$18,000; month 2 7,000 x $10 - $68,000 = $2,000. Absorption: -$18,000 + $10,000 = -$8,000, and $2,000 - $10,000 = -$8,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-18", o: "c2c", type: "num", marks: 2, diff: 1,
      stem: "In June, Selsey Ltd's marginal costing profit was $14,500. Its inventory of finished goods fell from 2,300 units to 1,800 units during the month, and fixed production overhead is absorbed at $6 a unit. What was the absorption costing profit for June? Give your answer to the nearest $.",
      answer: {"value":11500,"dp":0,"unit":"$"},
      steps: [
        "Fall in inventory = 2,300 - 1,800 = 500 units.",
        "Fixed overhead released from inventory = 500 x $6 = $3,000.",
        "Absorption profit = $14,500 - $3,000 = $11,500."
      ],
      why: "When inventory falls, absorption costing charges this period with fixed overhead carried in from earlier periods, so its profit is lower than marginal profit by the change in units x the fixed overhead rate.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2c-19", o: "c2c", type: "mc", marks: 2, diff: 2,
      stem: "Tolworth Ltd had no inventory at the start of January. It built up 800 units of inventory in January and sold them all in February, ending February with no inventory. Fixed production overhead is absorbed at $7 a unit. Its absorption costing profit for January and February together was $56,000. What was its marginal costing profit for the two months together?",
      options: ["$61,600","$56,000","$50,400","$44,800"],
      answer: 1,
      wrong: {"0":"This adds the January adjustment back but ignores the February reversal.","2":"This deducts January's 800 x $7 but forgets it is reversed in February.","3":"This deducts the adjustment for both months instead of letting them cancel."},
      why: "Over the two months inventory starts and ends at nil, so all fixed overhead is charged in the period under both methods: the profits are the same.",
      rev: ['solve', 'fact']
    },
    {
      id: "c2d-16", o: "c2d", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about marginal and absorption costing true or false?",
      rows: ["Under marginal costing, profit cannot be raised simply by building up inventory","Absorption costing is required for inventory in published financial statements","Marginal costing shows contribution, which helps short-term decisions"],
      cols: ["True","False"],
      answer: [0,0,0],
      why: "All three are true. Marginal costing charges fixed overhead in full each period, so making extra units does not shift it into inventory; IAS 2 requires production overhead in inventory; contribution is the basis of short-term decisions.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: []
};
