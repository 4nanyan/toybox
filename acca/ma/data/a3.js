// ACCA MA part A3: Cost classification. Original content (see acca/tools/FORMAT.md).
(window.ACCA_MA_DATA = window.ACCA_MA_DATA || {}).a3 = {
  lessons: {
    a3a: {
      cap: "Production or not?",
      tldr: "Production costs go into inventory; administration, selling, distribution and finance costs are period costs.",
      icon: "factory",
      points: [
        { h: "Production costs", t: "Every cost of **making** the product: **direct materials**, **direct labour**, **direct expenses** and **production overheads** (factory rent, factory supervisors, machine depreciation, factory power)." },
        { h: "Prime cost", t: "**Prime cost** = direct materials + direct labour + direct expenses. Add production overheads to get **production cost** (also called factory cost)." },
        { h: "Non-production costs", t: "Costs of running the rest of the business: **administration** (head office, accounts, HR), **selling** (advertising, sales staff, marketing), **distribution** (warehousing finished goods, delivery) and **finance** (interest)." },
        { h: "Total cost", t: "Production cost + non-production costs = **total cost**. A cost card builds up in that order: prime cost, production cost, total cost." },
        { h: "Why it matters for inventory", t: "Unsold goods are valued at **production cost** only. Non-production costs are **period costs**: charged in full against profit in the period they arise, whatever is sold." },
        { h: "Effect on profit", t: "Putting a non-production cost into closing inventory carries it into the next period, so this period's profit is **overstated** by that amount." },
        { h: "Look at the purpose", t: "Classify by **what the cost is for**, not where it is paid. Interest on a loan for factory machines is still **finance**; carriage inwards on raw materials is part of **material** cost." }
      ],
      visual: {
        kind: "compare", title: "Production and non-production costs",
        cols: ["Production costs", "Non-production costs"],
        rows: [
          { h: "What", cells: ["Costs of making the goods", "Administration, selling, distribution, finance"] },
          { h: "Examples", cells: ["Materials, factory wages, factory rent", "Head office, advertising, delivery, interest"] },
          { h: "In inventory?", cells: ["Yes, at production cost", "No, never"] },
          { h: "Charged to profit", cells: ["When the goods are sold", "In the period incurred"] }
        ]
      },
      terms: [
        { t: "Prime cost", d: "The total of direct materials, direct labour and direct expenses." },
        { t: "Production cost", d: "Prime cost plus production overheads: the full cost of making the goods." },
        { t: "Production overhead", d: "An indirect cost of the factory, such as factory rent or a supervisor's salary." },
        { t: "Non-production cost", d: "A cost of administration, selling, distribution or finance, not of making the goods." },
        { t: "Period cost", d: "A cost charged in full against profit in the period it is incurred, never carried in inventory." },
        { t: "Total cost", d: "Production cost plus all non-production costs." }
      ],
      example: {
        scenario: "Halden Joinery made 2,000 chairs and sold 1,500, with no opening inventory. Costs: direct materials $40,000, direct labour $30,000, a design royalty per chair $2,000, production overheads $18,000, administration $12,000, selling and distribution $9,000, loan interest $3,000.",
        steps: [
          "Prime cost = 40,000 + 30,000 + 2,000 = $72,000.",
          "Production cost = 72,000 + 18,000 = $90,000.",
          "Production cost per chair = 90,000 / 2,000 = $45.",
          "Closing inventory = 500 chairs x $45 = $22,500.",
          "Non-production costs = 12,000 + 9,000 + 3,000 = $24,000, all charged against this period's profit."
        ],
        answer: "Closing inventory is $22,500, at production cost; the $24,000 of non-production costs stay out of it."
      },
      traps: [
        { wrong: "Prime cost includes production overheads.", right: "Prime cost is direct costs only; adding production overheads gives production cost." },
        { wrong: "Inventory is valued at total cost.", right: "Inventory is valued at production cost; non-production costs are period costs." },
        { wrong: "Delivering goods to customers is a production cost.", right: "Delivery and storing finished goods are distribution costs, outside production." },
        { wrong: "Interest on a loan for the factory is a production cost.", right: "Interest is a finance cost, whatever the loan paid for." }
      ],
      check: {
        q: "Where does the salary of a company's head office HR manager belong?",
        options: ["Production overheads", "Administration costs", "Direct labour"],
        answer: 1,
        why: "Head office functions such as HR are administration, a non-production cost charged against profit in the period."
      }
    },
    a3b: {
      cap: "Sorting costs",
      tldr: "Costs are sorted by function, as direct or indirect, and by behaviour: fixed, variable, stepped fixed or semi-variable.",
      icon: "layers",
      points: [
        { h: "By function", t: "What the cost is for: **production**, **administration**, **selling**, **distribution**, **finance**, and sometimes **research and development**." },
        { h: "Direct or indirect", t: "A **direct** cost can be traced in full to one cost unit (timber in a table, the hours of the carpenter who made it). An **indirect** cost (an **overhead**) is shared by many units." },
        { h: "Fixed", t: "The **total stays the same** as activity changes, within a relevant range (rent, straight-line depreciation, salaries). Fixed cost **per unit falls** as output rises." },
        { h: "Variable", t: "The **total rises in proportion** to activity (raw materials, piece-rate pay, a royalty per unit). Variable cost **per unit stays the same**." },
        { h: "Stepped fixed", t: "Fixed over a **range of activity**, then jumps to a new level: one supervisor per 15 workers, an extra warehouse once storage is full." },
        { h: "Semi-variable", t: "Part fixed, part variable: a **standing charge plus a rate per unit** (electricity, a phone line plus calls). Total cost = fixed part + variable rate x activity." },
        { h: "The classes cross", t: "Direct or indirect is about **tracing**; fixed or variable is about **behaviour**. Most direct costs are variable, but not all: a salaried operator may be direct yet fixed." }
      ],
      visual: {
        kind: "curve", title: "Four ways a total cost can behave",
        x: "Activity", y: "Total cost",
        lines: [
          { label: "Fixed", shape: "fixed" },
          { label: "Variable", shape: "variable" },
          { label: "Semi-variable", shape: "semi" },
          { label: "Stepped fixed", shape: "stepped" }
        ],
        note: "Fixed is flat, variable starts at nothing, semi-variable starts from its fixed part, stepped fixed jumps in steps."
      },
      terms: [
        { t: "Direct cost", d: "A cost traced in full to a single cost unit." },
        { t: "Indirect cost (overhead)", d: "A cost shared by many cost units that cannot be traced to any one of them." },
        { t: "Fixed cost", d: "A cost whose total does not change with activity within a relevant range." },
        { t: "Variable cost", d: "A cost whose total changes in proportion to activity." },
        { t: "Stepped fixed cost", d: "A cost fixed within a range of activity that rises to a higher level when the range is passed." },
        { t: "Semi-variable cost", d: "A cost with a fixed part and a variable part, such as a standing charge plus a unit rate." },
        { t: "Relevant range", d: "The span of activity over which the assumed cost behaviour holds." }
      ],
      example: {
        scenario: "Lindell Laundry washes 10,000 loads a month. Rent is $3,000 a month; detergent costs $0.40 a load; each supervisor costs $2,500 a month and covers up to 4,000 loads; electricity is $200 a month plus $0.10 a load.",
        steps: [
          "Rent (fixed) = $3,000.",
          "Detergent (variable) = 10,000 x 0.40 = $4,000.",
          "Supervisors (stepped fixed): 10,000 / 4,000 = 2.5, so 3 are needed: 3 x 2,500 = $7,500.",
          "Electricity (semi-variable) = 200 + 10,000 x 0.10 = $1,200.",
          "Total = 3,000 + 4,000 + 7,500 + 1,200 = $15,700, or $1.57 a load."
        ],
        answer: "Each cost is worked out by its own behaviour; a stepped cost rounds up to whole steps."
      },
      traps: [
        { wrong: "Every direct cost is variable.", right: "Direct means traceable; a direct cost can still be fixed, such as a salaried operator's pay." },
        { wrong: "Variable cost per unit rises with output.", right: "The total rises; the cost per unit stays the same." },
        { wrong: "Fixed costs never change.", right: "They are fixed only within a relevant range and can change over time." },
        { wrong: "A stepped cost can be split pro rata.", right: "Steps come whole: 2.5 supervisors' worth of work needs 3 supervisors." }
      ],
      check: {
        q: "A business pays $12 for each unit it buys in, however many it buys. How does this cost behave?",
        options: ["Fixed", "Variable", "Semi-variable"],
        answer: 1,
        why: "The total rises in proportion to the units bought while the cost per unit stays at $12, so it is variable."
      }
    },
    a3c: {
      cap: "Reading cost graphs",
      tldr: "On a total cost graph, fixed is flat, variable starts at zero, semi-variable starts above zero; per-unit graphs look quite different.",
      icon: "chart",
      points: [
        { h: "Check the axes first", t: "Is the vertical axis **total cost** or **cost per unit**? The same cost looks quite different on each, and most mistakes start here." },
        { h: "Total cost graphs", t: "**Fixed**: a horizontal line. **Variable**: a straight line from the origin. **Semi-variable**: a straight line from a point above zero. **Stepped fixed**: a staircase of flat lines." },
        { h: "Reading the line", t: "Where the line meets the cost axis is the **fixed part**. The **slope** (rise in cost / rise in activity) is the **variable cost per unit**." },
        { h: "Per-unit graphs", t: "**Variable cost per unit**: a horizontal line. **Fixed cost per unit**: a curve falling steeply, then levelling off. **Semi-variable per unit**: falls towards the variable rate but never reaches it." },
        { h: "Kinks and bends", t: "A line that becomes **flatter** after a point shows a lower rate beyond it (a bulk discount); **steeper** shows a higher rate (overtime premium). A flat part then a rise shows an allowance included in a fixed fee." },
        { h: "Forecasting from a graph", t: "Total cost at any activity = fixed part + slope x activity, as long as the activity stays within the **relevant range** the graph covers." }
      ],
      visual: {
        kind: "chart", type: "line", title: "Three total cost lines", x: "Units made", y: "Total cost ($)",
        series: [
          { label: "Fixed", points: [[0, 6000], [8000, 6000]] },
          { label: "Variable", points: [[0, 0], [8000, 16000]] },
          { label: "Semi-variable", points: [[0, 6000], [8000, 22000]] }
        ],
        note: "The semi-variable line is the fixed line plus the variable line: it starts at $6,000 and rises $2 a unit."
      },
      terms: [
        { t: "Intercept", d: "Where a total cost line meets the cost axis: the fixed part of the cost." },
        { t: "Slope", d: "The rise in total cost for each extra unit: the variable cost per unit." },
        { t: "Total cost graph", d: "A graph of the whole cost for the period against activity." },
        { t: "Cost per unit graph", d: "A graph of total cost divided by activity, against activity." },
        { t: "Relevant range", d: "The span of activity within which the graph's behaviour can be trusted." }
      ],
      example: {
        scenario: "A graph of Morvan Ltd's maintenance cost is a straight line meeting the cost axis at $6,000 and reaching $22,000 at 8,000 machine hours. What is the cost at 5,000 hours?",
        steps: [
          "Fixed part = the intercept = $6,000.",
          "Slope = (22,000 - 6,000) / 8,000 = $2 per hour.",
          "Cost at 5,000 hours = 6,000 + 2 x 5,000 = $16,000."
        ],
        answer: "The cost is semi-variable: $6,000 fixed plus $2 an hour, so $16,000 at 5,000 hours."
      },
      traps: [
        { wrong: "A horizontal line is always a fixed cost.", right: "On a per-unit graph a horizontal line is a variable cost." },
        { wrong: "Fixed cost per unit is a flat line.", right: "It falls as output rises, in a curve that levels off." },
        { wrong: "A line starting above zero is a variable cost.", right: "It has a fixed part, so it is semi-variable." },
        { wrong: "A flatter line after a point means costs fall.", right: "Total cost still rises, only more slowly per unit." }
      ],
      check: {
        q: "On a graph of total cost against output, which cost is a straight line rising from the origin?",
        options: ["A fixed cost", "A semi-variable cost", "A variable cost"],
        answer: 2,
        why: "A variable cost is nil at zero output and rises in proportion to it, so its total line starts at the origin."
      }
    },
    a3d: {
      cap: "Codes, units, centres",
      tldr: "Codes classify each transaction; cost objects are what is costed, cost units are the output, cost centres where costs collect.",
      icon: "search",
      points: [
        { h: "Why code", t: "A **code** gives each cost a short, exact label (cost centre, type of cost) so transactions can be recorded, sorted and analysed quickly, by a computer, without ambiguity." },
        { h: "A good code", t: "**Unique** (one meaning each), **comprehensive** (every item has one), **brief**, **consistent** in length and layout, and **flexible** (room to add new items)." },
        { h: "Kinds of code", t: "**Sequential** (next number in order), **block** (ranges for groups), **significant digit** (digits describe the item), **mnemonic** (letters that remind, LDN), **faceted** and **hierarchical**. A **composite** code joins parts: centre plus expense." },
        { h: "Cost object", t: "**Anything** for which a separate cost is wanted: a product, a service, a customer, a project, a department." },
        { h: "Cost unit", t: "A **unit of output** that costs are charged to: a chair, a batch of 1,000 leaflets, a room-night, a patient-day. A **composite** cost unit joins two measures: tonne-km, passenger-km." },
        { h: "Cost centre", t: "A **place, function, person or machine** whose costs are collected before being charged to units: a machining department, the canteen, a delivery van." }
      ],
      visual: {
        kind: "compare", title: "Three ideas that are easy to mix up",
        cols: ["Cost object", "Cost unit", "Cost centre"],
        rows: [
          { h: "What it is", cells: ["Anything to be costed", "A unit of output", "Where costs are collected"] },
          { h: "Factory", cells: ["A product line", "One table", "The paint shop"] },
          { h: "Hospital", cells: ["A treatment programme", "A patient-day", "The radiology department"] },
          { h: "Haulier", cells: ["A customer contract", "A tonne-km", "The vehicle workshop"] }
        ]
      },
      terms: [
        { t: "Cost code", d: "A short label of digits or letters that classifies a transaction." },
        { t: "Composite code", d: "A code made of parts, each classifying the transaction in one way." },
        { t: "Cost object", d: "Anything for which a separate measure of cost is wanted." },
        { t: "Cost unit", d: "A unit of product or service to which costs are charged." },
        { t: "Composite cost unit", d: "A cost unit made of two measures, such as tonne-kilometres." },
        { t: "Cost centre", d: "A location, function, person or item of equipment for which costs are collected." }
      ],
      example: {
        scenario: "Rowan Freight's lorry made three journeys in a week: 10 tonnes for 300 km, 6 tonnes for 150 km and 4 tonnes for 200 km. The lorry cost $6,200 to run that week.",
        steps: [
          "Journey 1 = 10 x 300 = 3,000 tonne-km.",
          "Journey 2 = 6 x 150 = 900 tonne-km.",
          "Journey 3 = 4 x 200 = 800 tonne-km.",
          "Total = 3,000 + 900 + 800 = 4,700 tonne-km.",
          "Cost per tonne-km = 6,200 / 4,700 = $1.32 (to two decimal places)."
        ],
        answer: "A composite cost unit weighs load and distance together, so a heavy load carried far counts for more."
      },
      traps: [
        { wrong: "A cost centre is the output being costed.", right: "That is a cost unit; a cost centre is where costs are collected." },
        { wrong: "A cost centre must be a whole department.", right: "It can be a function, a person or a single machine." },
        { wrong: "Longer codes are better because they carry more detail.", right: "Good codes are brief; detail comes from a clear structure." },
        { wrong: "Tonne-km is found by adding tonnes and kilometres.", right: "It multiplies them for each journey, then adds the journeys." }
      ],
      check: {
        q: "For a cinema, which is the most suitable cost unit?",
        options: ["The projection room", "A seat sold for one showing", "The cinema manager"],
        answer: 1,
        why: "A cost unit is a unit of the service provided; a seat sold for one showing measures output. The projection room is a cost centre."
      }
    },
    a3e: {
      cap: "Responsibility centres",
      tldr: "Cost, revenue, profit and investment centres differ in what their manager controls, and so in the information each one needs.",
      icon: "target",
      points: [
        { h: "Responsibility accounting", t: "Each manager is held to account for the items **they can control**: costs, revenues, profit or capital. Reports follow the same lines." },
        { h: "Cost centre", t: "The manager controls **costs only** (a factory department, payroll, maintenance). Needs: actual costs against **budget** and **variances**, cost per unit." },
        { h: "Revenue centre", t: "The manager controls **revenue only** (a sales team). Needs: actual sales against **target**, by product, region and customer." },
        { h: "Profit centre", t: "The manager controls **revenues and costs** (a branch, a product division). Needs: **profit**, contribution, margins, and the costs and revenues behind them." },
        { h: "Investment centre", t: "The manager controls revenues, costs **and capital invested** (buying assets, working capital). Needs: profit and capital, so **ROI** (profit / capital employed) and **residual income**." },
        { h: "Controllability", t: "Judge a manager on what they can **control or influence**. Head office charges and costs set elsewhere are shown apart or left out of their measure." }
      ],
      visual: {
        kind: "compare", title: "What each manager controls",
        cols: ["Costs", "Revenue", "Capital"],
        rows: [
          { h: "Cost centre", cells: ["Yes", "No", "No"] },
          { h: "Revenue centre", cells: ["No", "Yes", "No"] },
          { h: "Profit centre", cells: ["Yes", "Yes", "No"] },
          { h: "Investment centre", cells: ["Yes", "Yes", "Yes"] }
        ]
      },
      terms: [
        { t: "Responsibility centre", d: "A part of the organisation whose manager is accountable for its performance." },
        { t: "Cost centre", d: "A responsibility centre whose manager is accountable for costs only." },
        { t: "Revenue centre", d: "A responsibility centre whose manager is accountable for revenue only." },
        { t: "Profit centre", d: "A responsibility centre whose manager is accountable for revenues and costs." },
        { t: "Investment centre", d: "A profit centre whose manager also decides on the capital invested in it." },
        { t: "Return on investment (ROI)", d: "Profit as a percentage of capital employed." },
        { t: "Residual income (RI)", d: "Profit less a notional interest charge on capital employed." }
      ],
      example: {
        scenario: "The Kestrel division of Arlow plc earns a profit of $240,000 on capital employed of $1,600,000. Arlow charges divisions 10% a year on capital.",
        steps: [
          "ROI = 240,000 / 1,600,000 x 100 = 15%.",
          "Notional interest = 10% x 1,600,000 = $160,000.",
          "Residual income = 240,000 - 160,000 = $80,000."
        ],
        answer: "As an investment centre, Kestrel is judged on profit set against the capital it uses: ROI 15%, RI $80,000."
      },
      traps: [
        { wrong: "A profit centre manager decides on new premises.", right: "Decisions on capital make it an investment centre." },
        { wrong: "Charge a manager for every cost of the business.", right: "Judge managers on what they control; show the rest apart." },
        { wrong: "The division with the highest profit performs best.", right: "Set profit against capital: compare ROI or residual income." }
      ],
      check: {
        q: "A sales team is judged only on the orders it brings in. What kind of centre is it?",
        options: ["A cost centre", "A profit centre", "A revenue centre"],
        answer: 2,
        why: "A revenue centre's manager is accountable for revenue only, so sales against target is the measure."
      }
    }
  },
  questions: [
    // a3a: production and non-production costs, inventory
    {
      id: "a3a-01", o: "a3a", type: "mc", marks: 2, diff: 1,
      stem: "Cobalt Kitchens makes kitchen units. Which of the following is a production cost?",
      options: ["Salary of the company accountant", "Fuel for the delivery vans", "Wages of the factory supervisors", "Interest on the bank overdraft"],
      answer: 2,
      wrong: { 0: "The accountant works in administration, a non-production cost.", 1: "Delivering finished units to customers is a distribution cost.", 3: "Interest is a finance cost, outside production." },
      why: "Supervising the factory is part of making the units, so the supervisors' wages are a production overhead and part of production cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-02", o: "a3a", type: "num", marks: 2, diff: 1,
      stem: "Use the costs of Pellow Ltd for March in the table. What was the prime cost for March, to the nearest $?",
      table: { caption: "Pellow Ltd, March", head: ["Cost", "$"], rows: [["Direct materials", 24000], ["Direct labour", 18000], ["Direct expenses", 3000], ["Production overheads", 12000], ["Administration", 9000], ["Selling costs", 6000]] },
      answer: { value: 45000, dp: 0, unit: "$" },
      steps: ["Prime cost = direct materials + direct labour + direct expenses.", "Prime cost = 24,000 + 18,000 + 3,000 = $45,000."],
      why: "Prime cost is the total of direct costs only. Production overheads, administration and selling costs are left out.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-03", o: "a3a", type: "mc", marks: 2, diff: 2,
      stem: "Use the costs of Arden Toys for the year in the table. What was the production cost?",
      table: { caption: "Arden Toys, year", head: ["Cost", "$"], rows: [["Direct materials", 30000], ["Direct labour", 22000], ["Direct expenses", 2000], ["Production overheads", 16000], ["Administration", 11000], ["Selling and distribution", 8000]] },
      options: ["$54,000", "$70,000", "$81,000", "$89,000"],
      answer: 1,
      wrong: { 0: "This is prime cost: production overheads have been left out.", 2: "This adds administration, a non-production cost.", 3: "This is total cost, with every non-production cost added." },
      why: "Production cost = prime cost (30,000 + 22,000 + 2,000 = 54,000) plus production overheads of 16,000 = $70,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-04", o: "a3a", type: "num", marks: 2, diff: 2,
      stem: "Ferrand Ltd made 4,000 units in its first month and sold 3,000. Its costs are in the table. At what value should closing inventory be stated, to the nearest $?",
      table: { caption: "Ferrand Ltd, first month", head: ["Cost", "$"], rows: [["Direct materials", 36000], ["Direct labour", 28000], ["Production overheads", 20000], ["Selling costs", 12000], ["Administration", 8000]] },
      answer: { value: 21000, dp: 0, unit: "$" },
      steps: ["Production cost = 36,000 + 28,000 + 20,000 = $84,000.", "Production cost per unit = 84,000 / 4,000 = $21.", "Closing inventory = (4,000 - 3,000) x 21 = $21,000."],
      why: "Inventory is valued at production cost. Selling and administration costs are period costs, charged against profit and never carried in inventory.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-05", o: "a3a", type: "mc", marks: 2, diff: 2,
      stem: "Why are administration and selling costs left out of the value of a manufacturer's closing inventory?",
      options: [
        "They are usually too small to affect profit",
        "They are always fixed, so cannot be put into units",
        "They arise for the period and add nothing to the goods made",
        "They must be spread over the next five years instead"
      ],
      answer: 2,
      wrong: { 0: "Size is not the reason; such costs are often large.", 1: "Some are variable, such as sales commission or delivery; behaviour is not the test.", 3: "No such rule exists: they are charged in full in the period they arise." },
      why: "Inventory holds the cost of making goods not yet sold. Non-production costs belong to the period, so they are charged against that period's profit.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-06", o: "a3a", type: "match", marks: 2, diff: 1,
      stem: "Larkspur Paints makes paint in a factory and sells it to shops. Is each cost a production cost or a non-production cost?",
      rows: ["Depreciation of the mixing machines", "Commission paid to sales staff", "Rent of the head office", "Electricity used on the filling line"],
      cols: ["Production", "Non-production"],
      answer: [0, 1, 1, 0],
      why: "Machines and power used to make the paint are production costs. Sales commission is a selling cost and head office rent is administration, both non-production.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-07", o: "a3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following costs are included in the value of a manufacturer's closing inventory of finished goods?",
      options: ["Advertising", "Factory rent", "Delivery to customers", "Direct labour", "The finance director's salary"],
      answer: [1, 3],
      wrong: { 0: "Advertising is a selling cost, a period cost.", 2: "Delivery to customers is a distribution cost, a period cost.", 4: "The finance director's salary is an administration cost, a period cost." },
      why: "Finished goods are valued at production cost: direct costs such as direct labour plus production overheads such as factory rent.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-08", o: "a3a", type: "match", marks: 2, diff: 2,
      stem: "Kendal Ltd's trainee wrote these notes on costs. Is each one true or false?",
      rows: ["Prime cost includes production overheads.", "Carriage inwards on raw materials is part of production cost.", "Selling costs of goods still unsold are added to their inventory value.", "Interest on a loan is a non-production cost."],
      cols: ["True", "False"],
      answer: [1, 0, 1, 0],
      why: "Prime cost is direct costs only. Carriage inwards is part of the cost of materials. Selling costs are period costs and never go into inventory. Interest is a finance cost, which is non-production.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-09", o: "a3a", type: "mc", marks: 2, diff: 3,
      stem: "Nadia, a trainee at Quillon Ltd, added $10,000 of the period's selling costs to the value of closing inventory. All other figures are correct. What is the effect on the period's profit?",
      options: ["Understated by $10,000", "No effect, as the cost is still recorded", "Overstated by $20,000", "Overstated by $10,000"],
      answer: 3,
      wrong: { 0: "Moving a cost into inventory reduces the cost charged, which raises profit.", 1: "The cost is recorded, but carried forward to the next period rather than charged now.", 2: "The cost moves once: profit rises by the $10,000 carried forward, not twice that." },
      why: "Higher closing inventory means a lower cost of sales, so $10,000 less is charged against this period and profit is overstated by $10,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-10", o: "a3a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about a manufacturer.\n1. The production cost of goods sold in a period is charged in that period's cost of sales.\n2. Administration costs are charged in full against profit in the period they arise.\nWhich statements are true?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also true: administration is a period cost.", 1: "Statement 1 is also true: production cost reaches profit when the goods are sold.", 3: "Both statements describe how production and period costs reach profit." },
      why: "Production costs are matched with sales through inventory and cost of sales; non-production costs such as administration are charged in the period incurred.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-11", o: "a3a", type: "mc", marks: 2, diff: 1,
      stem: "Priya runs a bakery that makes bread in its own kitchen and sells to cafés. She employs a driver who takes the bread to the cafés each morning. The driver's wages are best classified as:",
      options: ["a production overhead", "a distribution cost", "direct labour", "an administration cost"],
      answer: 1,
      wrong: { 0: "The driver plays no part in making the bread.", 2: "Direct labour works on making the product itself.", 3: "Administration covers office and management functions, not delivery." },
      why: "Getting finished goods to customers is distribution, a non-production cost, so the driver's wages are a distribution cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-12", o: "a3a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT part of the production cost of a unit?",
      options: ["Storing finished goods awaiting sale", "A royalty paid for each unit made", "Depreciation of factory machinery", "Wages of factory quality inspectors"],
      answer: 0,
      wrong: { 1: "A royalty per unit made is a direct expense, part of prime cost.", 2: "Factory machinery is used to make the units, so this is a production overhead.", 3: "Inspecting output in the factory is part of production, so this is a production overhead." },
      why: "Once goods are finished, the cost of storing them before sale is a distribution cost, outside production cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-13", o: "a3a", type: "num", marks: 2, diff: 2,
      stem: "Brisk Ltd made 2,500 units in a month. Direct materials cost $8 a unit and direct labour $6 a unit. Production overheads were $15,000 and selling overheads $5,000. What is the production cost per unit, to the nearest $?",
      answer: { value: 20, dp: 0, unit: "$" },
      steps: ["Production overheads per unit = 15,000 / 2,500 = $6.", "Production cost per unit = 8 + 6 + 6 = $20.", "Selling overheads are left out: they are non-production."],
      why: "Production cost per unit is prime cost per unit plus production overheads per unit; selling overheads are a period cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-14", o: "a3a", type: "mc", marks: 2, diff: 3,
      stem: "Tallis Ltd made 10,000 units and sold 8,000 at $30 each, with no opening inventory. Variable production costs were $12 a unit, fixed production overheads $40,000, administration $20,000 and selling costs $15,000. Inventory is valued at full production cost. What is the gross profit?",
      options: ["$77,000", "$80,000", "$104,000", "$112,000"],
      answer: 3,
      wrong: { 0: "This deducts administration and selling costs, which come below gross profit.", 1: "This charges the whole production cost of 10,000 units and ignores closing inventory.", 2: "This charges all fixed production overheads in the period instead of $4 a unit sold." },
      why: "Production cost per unit = 12 + 40,000 / 10,000 = $16. Cost of sales = 8,000 x 16 = $128,000. Gross profit = 240,000 - 128,000 = $112,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-15", o: "a3a", type: "mr", marks: 2, diff: 3,
      stem: "Which TWO of the following are non-production costs of a manufacturer?",
      options: ["Interest on a loan taken out to buy factory machines", "Salary of the factory manager", "Insurance of the factory building", "Salary of the credit controller", "Depreciation of factory machines"],
      answer: [0, 3],
      wrong: { 1: "Managing the factory is part of production: a production overhead.", 2: "Insuring the factory is a production overhead.", 4: "Factory machines make the goods, so their depreciation is a production overhead." },
      why: "Interest is a finance cost whatever the loan paid for, and credit control is part of administration; both are non-production.",
      rev: ["solve", "fact"]
    },
    // a3b: classifying by function, direct or indirect, behaviour
    {
      id: "a3b-01", o: "a3b", type: "match", marks: 2, diff: 1,
      stem: "Oakfield Furniture makes dining tables. Classify each cost.",
      rows: ["Timber used in the tables", "Wages of the carpenters making the tables", "Wages of the workshop cleaner", "Rent of the workshop"],
      cols: ["Direct material", "Direct labour", "Indirect cost"],
      answer: [0, 1, 2, 2],
      why: "Timber and carpenters' hours can be traced to each table, so they are direct. Cleaning and rent serve all the tables and cannot be traced to one, so they are indirect costs (overheads).",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-02", o: "a3b", type: "match", marks: 2, diff: 2,
      stem: "Classify how each cost of a manufacturer behaves as output changes.",
      rows: ["Rent of the factory on a five-year lease", "Raw materials", "Telephone: line rental plus a charge per call", "Supervisors, one for every 20 workers"],
      cols: ["Fixed", "Variable", "Stepped fixed", "Semi-variable"],
      answer: [0, 1, 3, 2],
      why: "Lease rent does not change with output: fixed. Materials rise in proportion: variable. Line rental plus calls has a fixed and a variable part: semi-variable. Supervisors rise in steps as the workforce grows: stepped fixed.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-03", o: "a3b", type: "num", marks: 2, diff: 1,
      stem: "Hollin Bakery pays for electricity at a standing charge of $800 a quarter plus $0.15 per kWh. It used 12,000 kWh last quarter. What was the electricity cost for the quarter, to the nearest $?",
      answer: { value: 2600, dp: 0, unit: "$" },
      steps: ["Variable part = 12,000 x 0.15 = $1,800.", "Total = 800 + 1,800 = $2,600."],
      why: "Electricity here is semi-variable: total cost = fixed part + variable rate x activity.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-04", o: "a3b", type: "mc", marks: 2, diff: 2,
      stem: "A call centre needs one team leader for every 15 agents, and each team leader costs $30,000 a year. Next year it will employ 40 agents. What will team leaders cost next year?",
      options: ["$30,000", "$60,000", "$80,000", "$90,000"],
      answer: 3,
      wrong: { 0: "This treats the cost as wholly fixed, ignoring that more agents need more leaders.", 1: "This rounds 40 / 15 down to 2, leaving 10 agents with no leader.", 2: "This treats the cost as variable: 40 / 15 x 30,000. Team leaders come whole." },
      why: "Team leaders are a stepped fixed cost: 40 / 15 = 2.67, so 3 are needed, costing 3 x 30,000 = $90,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-05", o: "a3b", type: "mc", marks: 2, diff: 1,
      stem: "Output rises within the relevant range. What happens to fixed costs?",
      options: [
        "The total rises and the cost per unit stays the same",
        "The total stays the same and the cost per unit falls",
        "The total and the cost per unit both stay the same",
        "The total and the cost per unit both fall"
      ],
      answer: 1,
      wrong: { 0: "This describes a variable cost.", 2: "The same total is spread over more units, so the cost per unit cannot stay the same.", 3: "The total of a fixed cost does not fall as output rises." },
      why: "A fixed cost's total does not change with output in the relevant range, so spreading it over more units lowers the cost per unit.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-06", o: "a3b", type: "mc", marks: 2, diff: 2,
      stem: "Fenwick & Co, a firm of accountants, treats each client assignment as a cost unit. Which of its costs is a direct cost of an assignment?",
      options: ["Rent of the firm's offices", "Pay for a junior's hours on that client's audit", "Salary of the firm's IT support staff", "Training courses for all staff"],
      answer: 1,
      wrong: { 0: "Office rent serves every assignment and cannot be traced to one.", 2: "IT support serves the whole firm, so it is an overhead.", 3: "Training benefits all assignments, so it is an overhead." },
      why: "The cost of time recorded against a specific client can be traced in full to that assignment, so it is a direct cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-07", o: "a3b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are variable costs for a car maker?",
      options: ["Insurance of the factory", "Salary of the plant manager", "Tyres fitted to each car", "Straight-line depreciation of the robots", "A royalty of $50 paid for each car made"],
      answer: [2, 4],
      wrong: { 0: "Insurance does not change with the number of cars made: fixed.", 1: "A salary does not change with output: fixed.", 3: "Straight-line depreciation is the same each year whatever is made: fixed." },
      why: "Tyres and a royalty per car rise in total in proportion to the number of cars made, so both are variable.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-08", o: "a3b", type: "num", marks: 2, diff: 2,
      stem: "Selby Ltd has fixed costs of $24,000 a month and variable costs of $7 a unit. What is the total cost per unit at 5,000 units a month, to two decimal places?",
      answer: { value: 11.8, dp: 2, unit: "$" },
      steps: ["Variable cost = 5,000 x 7 = $35,000.", "Total cost = 24,000 + 35,000 = $59,000.", "Cost per unit = 59,000 / 5,000 = $11.80."],
      why: "Total cost is fixed cost plus variable cost per unit times output; dividing by output gives the cost per unit, which falls as output rises.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-09", o: "a3b", type: "mc", marks: 2, diff: 2,
      stem: "At an output of 4,000 units, Tarrant Ltd's fixed costs are $6.00 a unit. What will its fixed cost per unit be at 6,000 units, within the same relevant range?",
      options: ["$4.00", "$6.00", "$9.00", "$12.00"],
      answer: 0,
      wrong: { 2: "This makes the cost per unit rise with output; fixed cost per unit falls.", 1: "This treats fixed cost per unit as constant, as a variable cost would be.", 3: "This divides the total fixed cost by the 2,000 extra units only." },
      why: "Total fixed costs = 4,000 x 6 = $24,000 and do not change, so at 6,000 units the cost per unit is 24,000 / 6,000 = $4.00.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-10", o: "a3b", type: "mc", marks: 2, diff: 1,
      stem: "A cost that can be traced in full to a single cost unit is a ________ cost.\nWhich word correctly completes this sentence?",
      options: ["fixed", "direct", "indirect", "variable"],
      answer: 1,
      wrong: { 0: "Fixed describes behaviour with activity, not whether a cost can be traced.", 2: "An indirect cost is one that cannot be traced to a single unit.", 3: "Variable describes behaviour; some variable costs, such as machine power, cannot be traced to one unit." },
      why: "Direct or indirect is about tracing: a direct cost is identified in full with one cost unit.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-11", o: "a3b", type: "mc", marks: 2, diff: 1,
      stem: "Grenville Foods classifies its costs by function. Under which function does the salary of its marketing director belong?",
      options: ["Production", "Administration", "Finance", "Selling"],
      answer: 3,
      wrong: { 0: "Marketing plays no part in making the goods.", 1: "Administration covers running the business generally, not winning sales.", 2: "Finance covers the cost of funding, such as interest." },
      why: "Marketing, advertising and the sales team exist to win sales, so their costs belong to the selling function.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-12", o: "a3b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about cost classification true or false?",
      rows: ["All direct costs are variable costs.", "Indirect costs are also called overheads.", "A stepped fixed cost is fixed within a range of activity.", "Variable cost per unit rises as output rises."],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Direct means traceable, and a direct cost can be fixed. Overheads are indirect costs. A stepped cost is fixed until the range is passed. Variable cost per unit stays constant; only the total rises.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-13", o: "a3b", type: "mc", marks: 2, diff: 2,
      stem: "Tomás runs a print shop. He leases a large printer for $1,200 a month, and the leasing company also charges $0.01 for every page printed. How does the cost of the printer behave?",
      options: ["Fixed", "Variable", "Stepped fixed", "Semi-variable"],
      answer: 3,
      wrong: { 0: "The charge per page makes the total rise with pages printed.", 1: "The monthly lease is paid even if nothing is printed.", 2: "There is no jump to a new level; the total rises smoothly with each page." },
      why: "The cost has a fixed part ($1,200 a month) and a variable part ($0.01 a page), so it is semi-variable.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-14", o: "a3b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. Direct materials, direct labour and direct expenses together make up prime cost.\n2. A cost can be direct or variable, but never both.\nWhich statements are true?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: raw materials are both direct and variable.", 2: "Statement 2 is false: the two classifications answer different questions.", 3: "Statement 1 is true: prime cost is the total of direct costs." },
      why: "Prime cost is the total of direct costs. Direct or indirect is about tracing and fixed or variable about behaviour, so one cost can be both direct and variable.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3b-15", o: "a3b", type: "mr", marks: 2, diff: 2,
      stem: "Saffron Bistro treats each meal served as a cost unit. Which TWO of its costs are indirect?",
      options: ["Ingredients for each dish", "Rent of the restaurant", "Packaging for each takeaway meal", "Wages of the dishwasher"],
      answer: [1, 3],
      wrong: { 0: "Ingredients can be traced to each meal: direct materials.", 2: "Packaging used for a particular takeaway meal can be traced to it: direct." },
      why: "Rent and the dishwasher's wages serve every meal and cannot be traced to any one, so they are indirect costs (overheads).",
      rev: ["solve", "fact"]
    },
    // a3c: reading cost behaviour graphs
    {
      id: "a3c-01", o: "a3c", type: "mc", marks: 2, diff: 1,
      stem: "The graph shows one of Bexley Ltd's costs for the month at different levels of output. How does this cost behave?",
      chart: { kind: "line", title: "Total cost against output", x: "Units", y: "Total cost ($)", series: [{ label: "Cost", points: [[0, 0], [2000, 6000], [4000, 12000], [6000, 18000]] }] },
      options: ["Fixed", "Variable", "Semi-variable", "Stepped fixed"],
      answer: 1,
      wrong: { 0: "A fixed cost would be a horizontal line.", 2: "A semi-variable cost would meet the cost axis above zero.", 3: "A stepped fixed cost would be a staircase of flat lines." },
      why: "The line starts at the origin and rises by $3 for each unit, so the total is in proportion to output: a variable cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3c-02", o: "a3c", type: "mc", marks: 2, diff: 1,
      stem: "The graph shows Corran Ltd's maintenance cost at different levels of output. How does this cost behave?",
      chart: { kind: "line", title: "Maintenance cost against output", x: "Units", y: "Total cost ($)", series: [{ label: "Maintenance", points: [[0, 3000], [2000, 7000], [4000, 11000], [6000, 15000]] }] },
      options: ["Variable", "Stepped fixed", "Semi-variable", "Fixed"],
      answer: 2,
      wrong: { 0: "A variable cost would start at the origin; this one is $3,000 at nil output.", 1: "The line rises smoothly, without flat steps.", 3: "A fixed cost would not rise with output." },
      why: "The line meets the cost axis at $3,000 (the fixed part) and rises $2 a unit (the variable part), so the cost is semi-variable.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3c-03", o: "a3c", type: "num", marks: 2, diff: 2,
      stem: "The graph shows Dunmore Ltd's total production overheads. Assuming the same behaviour holds, what would the overheads be at 7,500 units, to the nearest $?",
      chart: { kind: "line", title: "Production overheads", x: "Units", y: "Total cost ($)", series: [{ label: "Overheads", points: [[0, 4000], [5000, 14000], [10000, 24000]] }] },
      answer: { value: 19000, dp: 0, unit: "$" },
      steps: ["Fixed part = where the line meets the cost axis = $4,000.", "Variable cost per unit = (14,000 - 4,000) / 5,000 = $2.", "Cost at 7,500 units = 4,000 + 2 x 7,500 = $19,000."],
      why: "The intercept is the fixed part and the slope the variable cost per unit; total cost = fixed + slope x activity.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3c-04", o: "a3c", type: "mc", marks: 2, diff: 1,
      stem: "A graph shows fixed cost per unit against the number of units made. What shape does it take?",
      options: ["A horizontal straight line", "A straight line rising from the origin", "A series of flat steps", "A curve falling steeply, then levelling off"],
      answer: 3,
      wrong: { 0: "A horizontal line on a per-unit graph shows a variable cost.", 1: "This is total variable cost on a total cost graph.", 2: "Steps show total stepped fixed cost on a total cost graph." },
      why: "The same total fixed cost is spread over more units, so the cost per unit falls quickly at first and then more slowly.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3c-05", o: "a3c", type: "mc", marks: 2, diff: 3,
      stem: "The graph shows the monthly cost of one of Eldon Ltd's phone contracts against the minutes used. Which contract gives this graph?",
      chart: { kind: "line", title: "Phone contract cost", x: "Minutes used", y: "Monthly cost ($)", series: [{ label: "Contract", points: [[0, 40], [500, 40], [1000, 90], [1500, 140]] }] },
      options: [
        "$40 a month plus $0.10 for every minute",
        "$0.10 a minute with no monthly charge",
        "$40 a month with unlimited minutes",
        "$40 a month for 500 minutes, then $0.10 a minute"
      ],
      answer: 3,
      wrong: { 0: "This would rise from $40 straight away, with no flat part.", 1: "This would start at the origin and rise from the first minute.", 2: "This would stay flat at $40 however many minutes are used." },
      why: "The cost is flat at $40 up to 500 minutes, then rises $50 per 500 minutes ($0.10 a minute): a fixed fee covering an allowance, then a rate beyond it.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3c-06", o: "a3c", type: "match", marks: 2, diff: 1,
      stem: "Match each shape on a graph of total cost against activity to the cost it shows.",
      rows: ["A horizontal straight line", "A straight line rising from the origin", "A straight line rising from a point above zero on the cost axis", "A staircase of flat lines"],
      cols: ["Fixed", "Variable", "Semi-variable", "Stepped fixed"],
      answer: [0, 1, 2, 3],
      why: "Total fixed cost does not move with activity; total variable cost starts at nil; semi-variable starts at its fixed part; stepped fixed jumps between flat levels.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3c-07", o: "a3c", type: "mc", marks: 2, diff: 2,
      stem: "The graph shows one of Fallow Storage's costs against the volume of goods stored. Which cost could give this graph?",
      chart: { kind: "line", title: "Total cost against volume stored", x: "Pallets stored", y: "Total cost ($)", series: [{ label: "Cost", points: [[0, 10000], [1000, 10000], [1000, 20000], [2000, 20000], [2000, 30000], [3000, 30000]] }] },
      options: [
        "Raw material bought at a set price per kg",
        "Rent of extra warehouses taken on as space runs out",
        "Electricity with a standing charge and a unit rate",
        "A yearly audit fee agreed in advance"
      ],
      answer: 1,
      wrong: { 0: "This would be a straight line from the origin: variable.", 2: "This would be a straight line from above zero: semi-variable.", 3: "This would be a single flat line: fixed." },
      why: "The cost is flat for each 1,000 pallets, then jumps by $10,000: a stepped fixed cost, as when another warehouse must be rented.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3c-08", o: "a3c", type: "mc", marks: 2, diff: 2,
      stem: "The graph shows Garrow Ltd's total cost of a raw material against the quantity bought in a month. What does the change of slope at 5,000 kg show?",
      chart: { kind: "line", title: "Material cost", x: "Kg bought", y: "Total cost ($)", series: [{ label: "Material", points: [[0, 0], [5000, 20000], [10000, 35000]] }] },
      options: [
        "A fixed charge added above 5,000 kg",
        "A higher price per kg above 5,000 kg",
        "A lower price per kg above 5,000 kg",
        "A cap on the total spent above 5,000 kg"
      ],
      answer: 2,
      wrong: { 0: "A fixed charge would show as a jump in the line, not a change of slope.", 1: "A higher price would make the line steeper, not flatter.", 3: "A cap would make the line flat beyond 5,000 kg." },
      why: "The slope falls from $4 a kg (20,000 / 5,000) to $3 a kg (15,000 / 5,000): a bulk discount on purchases above 5,000 kg.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3c-09", o: "a3c", type: "num", marks: 2, diff: 3,
      stem: "The graph shows Hartley Ltd's total cost of a raw material against the quantity bought in a month. What would 8,000 kg cost, to the nearest $?",
      chart: { kind: "line", title: "Material cost", x: "Kg bought", y: "Total cost ($)", series: [{ label: "Material", points: [[0, 0], [5000, 20000], [10000, 35000]] }] },
      answer: { value: 29000, dp: 0, unit: "$" },
      steps: ["Price up to 5,000 kg = 20,000 / 5,000 = $4 a kg, so the first 5,000 kg cost $20,000.", "Price above 5,000 kg = (35,000 - 20,000) / 5,000 = $3 a kg.", "Cost of 8,000 kg = 20,000 + 3,000 x 3 = $29,000."],
      why: "Read each part of the line separately: the slope after the kink is the lower price paid on the extra kilograms only.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3c-10", o: "a3c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about a graph of total semi-variable cost against activity are correct?",
      options: ["The line passes through the origin", "The slope shows the variable cost per unit", "The line is horizontal", "The cost per unit is constant", "The line meets the cost axis above zero"],
      answer: [1, 4],
      wrong: { 0: "Only a purely variable cost starts at the origin.", 2: "A horizontal total cost line shows a fixed cost.", 3: "The fixed part is spread over more units, so cost per unit falls." },
      why: "A semi-variable cost has a fixed part, shown where the line meets the cost axis, and a variable part, shown by the slope.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3c-11", o: "a3c", type: "mc", marks: 2, diff: 3,
      stem: "The graph shows the cost per unit of one of Ilkley Ltd's costs at four levels of output. How does the total of this cost behave?",
      chart: { kind: "line", title: "Cost per unit against output", x: "Units", y: "Cost per unit ($)", series: [{ label: "Cost per unit", points: [[1000, 12], [2000, 7], [4000, 4.5], [8000, 3.25]] }] },
      options: ["Fixed", "Semi-variable", "Variable", "Stepped fixed"],
      answer: 1,
      wrong: { 0: "A fixed cost per unit halves when output doubles; here $12 falls only to $7.", 2: "A variable cost per unit would be a horizontal line.", 3: "A stepped cost per unit would jump up where a new step starts." },
      why: "Cost per unit falls but levels off towards $2, not nil: a fixed part of $10,000 spread over more units plus $2 a unit variable.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3c-12", o: "a3c", type: "num", marks: 2, diff: 3,
      stem: "The graph shows the cost per unit of one of Jarrow Ltd's costs at four levels of output. The total cost is semi-variable. What is its fixed part, to the nearest $?",
      chart: { kind: "line", title: "Cost per unit against output", x: "Units", y: "Cost per unit ($)", series: [{ label: "Cost per unit", points: [[500, 12], [1000, 7.5], [2000, 5.25], [3000, 4.5]] }] },
      answer: { value: 4500, dp: 0, unit: "$" },
      steps: ["Total cost at 500 units = 500 x 12 = $6,000.", "Total cost at 1,000 units = 1,000 x 7.50 = $7,500.", "Variable cost per unit = (7,500 - 6,000) / 500 = $3.", "Fixed part = 6,000 - 500 x 3 = $4,500."],
      why: "Turn per-unit costs into totals first; the rise in total cost per extra unit is the variable rate, and what is left is fixed.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3c-13", o: "a3c", type: "mc", marks: 2, diff: 2,
      stem: "On a graph of cost per unit against output, a horizontal straight line shows a ________ cost.\nWhich word correctly completes this sentence?",
      options: ["variable", "fixed", "semi-variable", "stepped fixed"],
      answer: 0,
      wrong: { 1: "Fixed cost per unit falls as output rises, so its per-unit line slopes down.", 2: "Semi-variable cost per unit falls as its fixed part is spread more thinly.", 3: "Stepped fixed cost per unit falls within each step and jumps at each new one." },
      why: "Variable cost per unit is the same whatever the output, so on a per-unit graph it is a horizontal line.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3c-14", o: "a3c", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements about cost behaviour graphs is NOT correct?",
      options: [
        "Total fixed cost is drawn as a horizontal line",
        "Fixed cost per unit is drawn as a horizontal line",
        "Total variable cost is drawn as a line through the origin",
        "Total stepped fixed cost is drawn as a series of flat steps"
      ],
      answer: 1,
      wrong: { 0: "This is correct: total fixed cost does not change with activity.", 2: "This is correct: total variable cost is nil at nil activity and rises in proportion.", 3: "This is correct: the cost is flat within each range, then jumps." },
      why: "Fixed cost per unit falls as output rises, so its graph is a downward curve, not a horizontal line.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3c-15", o: "a3c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about graphs of cost against activity.\n1. On a total cost graph, a variable cost line starts above the origin.\n2. The cost per unit of a semi-variable cost falls as activity rises.\nWhich statements are true?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false: total variable cost is nil at nil activity, so it starts at the origin.", 2: "Statement 1 is false, as a variable cost line starts at the origin.", 3: "Statement 2 is true: the fixed part is spread over more units." },
      why: "A variable cost line starts at the origin. A semi-variable cost per unit falls as its fixed part is spread over more units.",
      rev: ["solve", "fact"]
    },
    // a3d: codes, cost objects, cost units and cost centres
    {
      id: "a3d-01", o: "a3d", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is the most suitable cost unit for a hotel?",
      options: ["An occupied room-night", "The housekeeping department", "The hotel manager", "The annual electricity bill"],
      answer: 0,
      wrong: { 1: "The housekeeping department is a cost centre where costs are collected.", 2: "A manager is responsible for a centre but is not a unit of output.", 3: "The electricity bill is a cost, not a unit of output." },
      why: "A cost unit is a unit of the product or service provided; for a hotel, one room occupied for one night is the natural measure.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3d-02", o: "a3d", type: "match", marks: 2, diff: 1,
      stem: "Is each of the following a cost centre or a cost unit?",
      rows: ["The canteen of a factory", "A batch of 500 printed leaflets", "The maintenance department", "A patient-day in a hospital ward"],
      cols: ["Cost centre", "Cost unit"],
      answer: [0, 1, 0, 1],
      why: "Cost centres are places or functions where costs are collected (canteen, maintenance). Cost units are units of output that costs are charged to (a batch, a patient-day).",
      rev: ["solve", "fact"]
    },
    {
      id: "a3d-03", o: "a3d", type: "num", marks: 2, diff: 2,
      stem: "Kinross Haulage made the journeys in the table in one week, at a total cost of $11,500. What was the cost per tonne-km, to two decimal places?",
      table: { caption: "Journeys", head: ["Journey", "Tonnes", "Km"], rows: [["A", 12, 250], ["B", 8, 100], ["C", 5, 160]] },
      answer: { value: 2.5, dp: 2, unit: "$" },
      steps: ["A = 12 x 250 = 3,000 tonne-km.", "B = 8 x 100 = 800 tonne-km.", "C = 5 x 160 = 800 tonne-km.", "Total = 3,000 + 800 + 800 = 4,600 tonne-km.", "Cost per tonne-km = 11,500 / 4,600 = $2.50."],
      why: "A tonne-km is a composite cost unit: multiply load by distance for each journey, add them, then divide the cost by the total.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3d-04", o: "a3d", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is a composite cost unit for a bus company?",
      options: ["Each bus in the fleet", "A litre of diesel", "A passenger-kilometre", "The bus depot"],
      answer: 2,
      wrong: { 0: "A bus is an asset, and a single measure at most.", 1: "Diesel is a cost the company pays, not its output.", 3: "The depot is a cost centre." },
      why: "A composite cost unit joins two measures of output; passengers carried times kilometres travelled measures a bus company's service.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3d-05", o: "a3d", type: "mc", marks: 2, diff: 2,
      stem: "Lunden Ltd codes each cost with four digits: the first two give the cost centre and the last two the type of cost. Using the table, what is the code for the wages of the cleaners in the assembly department?",
      table: { caption: "Lunden Ltd codes", head: ["Code", "Meaning"], rows: [["10", "Machining (cost centre)"], ["20", "Assembly (cost centre)"], ["30", "Canteen (cost centre)"], ["41", "Direct materials (cost type)"], ["52", "Indirect labour (cost type)"], ["63", "Electricity (cost type)"]] },
      options: ["2052", "5220", "1052", "2041"],
      answer: 0,
      wrong: { 1: "This puts the cost type first; the cost centre comes first.", 2: "10 is Machining, not Assembly.", 3: "41 is direct materials; cleaners' wages are indirect labour." },
      why: "Assembly is 20 and cleaners' wages are indirect labour, 52, so the composite code is 2052.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3d-06", o: "a3d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are features of a good coding system?",
      options: ["Codes are as long as possible to carry detail", "Each code has one meaning only", "Staff may use their own codes if consistent", "There is room to add new codes later", "Codes describe items in full words"],
      answer: [1, 3],
      wrong: { 0: "Good codes are brief; long codes slow entry and invite errors.", 2: "Codes must be uniform across the organisation, or analysis breaks down.", 4: "Codes are short labels; full descriptions defeat their purpose." },
      why: "A good code is unique (one meaning each) and flexible (new items can be added without recoding), as well as brief and consistent.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3d-07", o: "a3d", type: "match", marks: 2, diff: 3,
      stem: "Match each example to the kind of code it uses.",
      rows: ["LDN for London, MCR for Manchester", "Accounts 1000-1999 for assets, 2000-2999 for liabilities", "Invoices numbered 5001, 5002, 5003 in order", "Bolt 0650: 6 mm wide and 50 mm long"],
      cols: ["Mnemonic", "Block", "Sequential", "Significant digit"],
      answer: [0, 1, 2, 3],
      why: "Mnemonic codes use letters that remind the reader; block codes give ranges to groups; sequential codes follow on in order; significant digit codes have digits that describe the item.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3d-08", o: "a3d", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following best describes a cost object?",
      options: ["A unit of product or service that costs are charged to", "Anything for which a separate measure of cost is wanted", "A place or function where costs are collected", "A cost that can be traced in full to a product"],
      answer: 1,
      wrong: { 0: "This is a cost unit, one kind of cost object.", 2: "This is a cost centre.", 3: "This is a direct cost." },
      why: "A cost object is the widest idea: a product, service, customer, project or department, whatever a separate cost is wanted for.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3d-09", o: "a3d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are cost centres in a hospital?",
      options: ["A patient-day", "The radiology department", "An operation performed", "The laundry", "A nurse-hour of care"],
      answer: [1, 3],
      wrong: { 0: "A patient-day is a unit of service: a cost unit.", 2: "An operation is a unit of service that costs are charged to, not a centre.", 4: "A nurse-hour measures service delivered, not a place or function." },
      why: "Cost centres are departments or functions where costs are gathered, such as radiology and the laundry, before being charged to units of service.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3d-10", o: "a3d", type: "mc", marks: 2, diff: 2,
      stem: "Hannah, management accountant at Brightwater Leisure, wants the cost of the swimming pool per swimmer visit. She collects all the pool's running costs together, then divides by the number of visits. In costing terms, the pool and the swimmer visit are:",
      options: ["both cost units", "a cost unit and a cost centre", "both cost centres", "a cost centre and a cost unit"],
      answer: 3,
      wrong: { 0: "The pool is where costs are collected, not a unit of output.", 1: "This reverses them: the pool collects costs and the visit is the output.", 2: "A visit is the service provided, so it is a cost unit." },
      why: "Costs are gathered in a cost centre (the pool) and then charged to cost units (swimmer visits) to find a cost per visit.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3d-11", o: "a3d", type: "num", marks: 2, diff: 2,
      stem: "A hospital ward has 20 beds and was 90% occupied over a 30-day month. Its costs for the month were $81,000. What was the cost per patient-day, to the nearest $?",
      answer: { value: 150, dp: 0, unit: "$" },
      steps: ["Patient-days = 20 x 30 x 90% = 540.", "Cost per patient-day = 81,000 / 540 = $150."],
      why: "A patient-day is the ward's cost unit, so only occupied bed-days count: total beds x days x occupancy.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3d-12", o: "a3d", type: "mc", marks: 2, diff: 2,
      stem: "Morland Ltd's codes have seven digits: three for the cost centre, then four for the type of cost. Using the table, what does code 230-4120 record?",
      table: { caption: "Morland Ltd codes", head: ["Code", "Meaning"], rows: [["210", "Mixing (cost centre)"], ["230", "Packing (cost centre)"], ["250", "Stores (cost centre)"], ["4110", "Direct materials"], ["4120", "Indirect materials"], ["5110", "Direct labour"]] },
      options: ["Direct materials used in Packing", "Indirect materials used in Mixing", "Direct labour in Stores", "Indirect materials used in Packing"],
      answer: 3,
      wrong: { 0: "4110 is direct materials; the code shows 4120.", 1: "210 is Mixing; the code shows 230.", 2: "This reads neither part of the code correctly." },
      why: "230 is the Packing cost centre and 4120 is indirect materials, so the code records indirect materials used in Packing.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3d-13", o: "a3d", type: "mc", marks: 2, diff: 1,
      stem: "What is the main purpose of coding transactions in a cost accounting system?",
      options: [
        "To cut the number of cost centres",
        "To classify items so they can be sorted and analysed",
        "To value inventory at production cost",
        "To keep cost figures from line managers"
      ],
      answer: 1,
      wrong: { 0: "Codes label the centres that exist; they do not change how many there are.", 2: "Inventory valuation depends on which costs are included, not on codes.", 3: "Coding makes information easier to report to managers, not harder." },
      why: "Codes give each transaction a short, exact label, so a computer can record, sort and analyse costs quickly and without ambiguity.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3d-14", o: "a3d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements true or false?",
      rows: ["A cost unit may be a batch rather than a single item.", "A cost centre must be a whole department.", "A cost unit is one kind of cost object.", "Every cost centre earns revenue."],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Batches are common cost units. A cost centre can be a function, a person or a machine. Cost units are cost objects. Cost centres collect costs; many earn no revenue at all.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3d-15", o: "a3d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. A cost centre is the unit of output that is costed.\n2. Mnemonic codes are made only of digits.\nWhich statements are true?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 3,
      wrong: { 0: "Statement 1 is false: the unit of output is a cost unit.", 1: "Statement 2 is false: mnemonic codes use letters that remind, such as LDN.", 2: "Neither statement is true." },
      why: "A cost centre collects costs; the output costed is a cost unit. Mnemonic codes are letters chosen to remind the reader what they stand for.",
      rev: ["solve", "fact"]
    },
    // a3e: responsibility centres
    {
      id: "a3e-01", o: "a3e", type: "match", marks: 2, diff: 2,
      stem: "Classify each part of Orrin Group as a type of responsibility centre.",
      rows: ["The factory maintenance department", "A sales office that wins orders but sets no prices and holds no stock", "A shop whose manager sets prices and controls its costs", "A division whose manager can buy premises and machinery"],
      cols: ["Cost centre", "Revenue centre", "Profit centre", "Investment centre"],
      answer: [0, 1, 2, 3],
      why: "Maintenance controls costs only. The sales office is judged on orders: revenue. The shop controls revenue and costs: profit. Control over capital makes the division an investment centre.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3e-02", o: "a3e", type: "num", marks: 2, diff: 1,
      stem: "The Thorne division earned a profit of $180,000 on capital employed of $1,200,000. What is its return on investment (ROI), as a percentage to one decimal place?",
      answer: { value: 15, dp: 1, unit: "%" },
      steps: ["ROI = profit / capital employed x 100.", "ROI = 180,000 / 1,200,000 x 100 = 15.0%."],
      why: "ROI sets an investment centre's profit against the capital it uses, so divisions of different sizes can be compared.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3e-03", o: "a3e", type: "mc", marks: 2, diff: 2,
      stem: "The Thorne division earned a profit of $180,000 on capital employed of $1,200,000. Its group charges divisions 12% a year on capital. What is the division's residual income?",
      options: ["$21,600", "$36,000", "$144,000", "$158,400"],
      answer: 1,
      wrong: { 0: "This is 12% of profit; the charge is on capital employed.", 2: "This is the notional interest charge itself, not what is left after it.", 3: "This deducts 12% of profit from profit, instead of 12% of capital." },
      why: "Residual income = profit - notional interest on capital = 180,000 - (12% x 1,200,000) = 180,000 - 144,000 = $36,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3e-04", o: "a3e", type: "mc", marks: 2, diff: 1,
      stem: "Which information does the manager of a revenue centre most need?",
      options: ["Return on capital employed", "Production cost variances", "Sales against target, by product and customer", "Values of the non-current assets used"],
      answer: 2,
      wrong: { 0: "Return on capital is for investment centre managers.", 1: "Cost variances are for cost centre managers.", 3: "Asset values matter where the manager controls capital: an investment centre." },
      why: "A revenue centre's manager is accountable for revenue only, so needs actual sales compared with targets, analysed so they can act on it.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3e-05", o: "a3e", type: "mc", marks: 2, diff: 1,
      stem: "A manager responsible for revenues and costs, but not for capital investment, runs a ________ centre.\nWhich word correctly completes this sentence?",
      options: ["profit", "cost", "revenue", "investment"],
      answer: 0,
      wrong: { 1: "A cost centre manager has no responsibility for revenue.", 2: "A revenue centre manager has no responsibility for costs.", 3: "An investment centre manager is also responsible for capital." },
      why: "Responsibility for both revenues and costs, and so for profit, without control over capital, defines a profit centre.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3e-06", o: "a3e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are the responsibility of an investment centre manager but NOT of a profit centre manager?",
      options: ["Selling prices", "Decisions to buy new non-current assets", "Operating costs", "The level of working capital", "Sales revenue"],
      answer: [1, 3],
      wrong: { 0: "Profit centre managers commonly set prices, as they control revenue.", 2: "Profit centre managers control costs too.", 4: "Profit centre managers are responsible for revenue too." },
      why: "Both control revenues and costs; only the investment centre manager also controls capital invested, in non-current assets and in working capital.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3e-07", o: "a3e", type: "mc", marks: 2, diff: 2,
      stem: "Under responsibility accounting, a cost centre manager's performance report should hold her accountable for:",
      options: ["every cost charged to the centre, including head office charges", "the profit of the whole company", "costs she can control or significantly influence", "the revenue earned from the centre's output"],
      answer: 2,
      wrong: { 0: "Head office charges are set elsewhere; holding her to them breaks the controllability principle.", 1: "A cost centre manager cannot control company profit.", 3: "A cost centre manager is not responsible for revenue." },
      why: "The controllability principle: managers are judged only on what they can control or significantly influence.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3e-08", o: "a3e", type: "mc", marks: 2, diff: 2,
      stem: "Oskar manages one branch of Pellam Garden Centres. He sets local prices, hires staff and orders stock, but head office decides on all buildings and equipment. What kind of responsibility centre is his branch?",
      options: ["A cost centre", "A revenue centre", "An investment centre", "A profit centre"],
      answer: 3,
      wrong: { 0: "Oskar also controls revenue through local prices.", 1: "Oskar also controls costs: staff and stock.", 2: "Head office decides on capital, so the branch is not an investment centre." },
      why: "Oskar controls revenues and costs but not capital investment, so his branch is a profit centre.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3e-09", o: "a3e", type: "num", marks: 2, diff: 2,
      stem: "Use the figures for the Varne division in the table. What is its return on investment, as a percentage to one decimal place?",
      table: { caption: "Varne division, year", head: ["Item", "$"], rows: [["Revenue", 2400000], ["Operating costs", 2064000], ["Capital employed", 2800000]] },
      answer: { value: 12, dp: 1, unit: "%" },
      steps: ["Profit = 2,400,000 - 2,064,000 = $336,000.", "ROI = 336,000 / 2,800,000 x 100 = 12.0%."],
      why: "ROI is profit divided by capital employed; profit is revenue less operating costs, not revenue itself.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3e-10", o: "a3e", type: "mc", marks: 2, diff: 2,
      stem: "Use the figures for Quayle plc's four investment centres in the table. Which division has the highest return on investment?",
      table: { caption: "Quayle plc divisions", head: ["Division", "Profit ($)", "Capital employed ($)"], rows: [["North", 90000, 600000], ["South", 150000, 1250000], ["East", 64000, 400000], ["West", 210000, 1500000]] },
      options: ["North", "South", "East", "West"],
      answer: 2,
      wrong: { 0: "North earns 15% (90,000 / 600,000), less than East.", 1: "South earns 12%, the lowest of the four.", 3: "West has the highest profit, but earns only 14% on its capital." },
      why: "ROI = profit / capital: North 15%, South 12%, East 16%, West 14%. East is highest, though its profit is the smallest.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3e-11", o: "a3e", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about responsibility centres true or false?",
      rows: ["A cost centre manager is judged on profit.", "A profit centre can be part of a larger company.", "Investment centre managers are often judged by ROI.", "A revenue centre manager is responsible for production costs."],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Cost centres are judged on costs. Branches and divisions are often profit centres within a group. ROI suits investment centres. Revenue centre managers answer for revenue only.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3e-12", o: "a3e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements.\n1. An investment centre manager is responsible for revenues and costs as well as capital.\n2. Responsibility accounting holds each manager to account for the items they control.\nWhich statements are true?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also true: it is the basis of responsibility accounting.", 1: "Statement 1 is also true: an investment centre is a profit centre with control of capital.", 3: "Both statements are true." },
      why: "An investment centre adds control of capital to the revenues and costs of a profit centre, and responsibility accounting reports on what each manager controls.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3e-13", o: "a3e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is LEAST likely to be treated as a cost centre?",
      options: ["The payroll department", "An online shop that sets prices and runs its own costs", "A machine whose running costs are recorded", "The maintenance team"],
      answer: 1,
      wrong: { 0: "Payroll incurs costs but earns no revenue: a typical cost centre.", 2: "A single machine can be a cost centre.", 3: "Maintenance incurs costs only: a cost centre." },
      why: "An online shop that controls its prices and its costs is responsible for profit, so it is a profit centre rather than a cost centre.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3e-14", o: "a3e", type: "mc", marks: 2, diff: 3,
      stem: "Use the figures for one of Rydal Stores' shops in the table. The shop manager controls the shop's fixed costs but not the head office charge. What is the profit the manager can control?",
      table: { caption: "Rydal Stores, one shop", head: ["Item", "$"], rows: [["Revenue", 500000], ["Variable costs", 300000], ["Fixed costs controlled by the shop", 80000], ["Head office charge", 50000]] },
      options: ["$200,000", "$70,000", "$150,000", "$120,000"],
      answer: 3,
      wrong: { 0: "This is contribution: the shop's own fixed costs are left out.", 1: "This deducts the head office charge, which the manager cannot control.", 2: "This deducts the head office charge instead of the shop's own fixed costs." },
      why: "Controllable profit = revenue - variable costs - controllable fixed costs = 500,000 - 300,000 - 80,000 = $120,000. The head office charge is shown apart.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3e-15", o: "a3e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO measures best suit judging the manager of an investment centre?",
      options: ["Cost per unit made", "Return on investment", "Sales volume", "Residual income", "Number of staff employed"],
      answer: [1, 3],
      wrong: { 0: "Cost per unit suits a cost centre and ignores revenue and capital.", 2: "Sales volume suits a revenue centre and ignores costs and capital.", 4: "Headcount says nothing about returns on the capital controlled." },
      why: "An investment centre manager controls profit and capital, so measures setting profit against capital, ROI and residual income, fit best.",
      rev: ["solve", "fact"]
    },
    {
      id: "a3a-16", o: "a3a", type: "mc", marks: 2, diff: 1,
      stem: "Gareth is the supervisor of the assembly line at Lowther Furniture. He organises the work of twelve assemblers, checks quality and orders parts, but he does not work on any of the chairs himself. How should Gareth's salary be classified in Lowther's cost records?",
      options: ["Selling and distribution cost","Direct labour","Administration overhead","Production overhead"],
      answer: 3,
      wrong: {"0":"Supervising assembly has nothing to do with selling or delivering.","1":"Direct labour works on the product itself; Gareth does not.","2":"He works in the factory, so his pay is a production cost, not administration."},
      why: "Labour in the factory that cannot be traced to units, such as supervision, is indirect labour and part of production overhead.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-16", o: "a3b", type: "mc", marks: 2, diff: 1,
      stem: "Tilly Bakes pays the driver of its delivery van a salary of $2,000 a month plus $0.40 for every delivery made. In a month with no deliveries the driver is still paid the salary. How does the driver's pay behave as the number of deliveries changes?",
      options: ["Semi-variable","Stepped fixed","Variable","Fixed"],
      answer: 0,
      wrong: {"1":"A stepped cost jumps at set activity levels; this one rises a little with every delivery.","2":"A variable cost is nil at nil activity; here the salary is paid regardless.","3":"The pay rises with deliveries, so it is not fixed."},
      why: "A semi-variable cost has a fixed part ($2,000 a month) and a variable part ($0.40 a delivery), so it rises with activity from a base above nil.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3e-16", o: "a3e", type: "mc", marks: 2, diff: 2,
      stem: "Ingrid manages the spa at Jarrow Hotels. She sets the spa's prices, controls its costs and is judged on its profit. Since this year she may also buy new equipment for the spa up to $200,000 without asking head office. Which type of responsibility centre is the spa now?",
      options: ["Revenue centre","Profit centre","Investment centre","Cost centre"],
      answer: 2,
      wrong: {"0":"A revenue centre answers for revenue only, yet Ingrid controls costs too.","1":"It was a profit centre; deciding on capital spending makes it an investment centre.","3":"A cost centre answers for costs only."},
      why: "A manager who controls revenue, costs and the investment in assets runs an investment centre, judged by measures such as ROI or residual income.",
      rev: ['solve', 'fact']
    },
    {
      id: "a3b-17", o: "a3b", type: "match", marks: 2, diff: 2,
      stem: "Wenlock Ltd's trainee accountant has written these notes on classifying costs. Is each note true or false?",
      rows: ["Factory rent is a direct cost of each unit made","Salespeople's commission is a production cost","A cost that rises in steps as output grows is a variable cost"],
      cols: ["True","False"],
      answer: [1,1,1],
      why: "All three are false. Rent cannot be traced to units, so it is an overhead; commission is a selling cost; a cost rising in steps is stepped fixed, fixed over each range of activity.",
      rev: ['solve', 'fact']
    }
  ]
};
