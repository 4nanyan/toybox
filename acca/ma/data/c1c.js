// ACCA MA part C1(c): Accounting for overheads. Original content (see acca/tools/FORMAT.md).
(window.ACCA_MA_DATA = window.ACCA_MA_DATA || {}).c1c = {
  lessons: {
    c1c1: {
      cap: "Overheads to units",
      tldr: "Direct expenses go straight to a unit; production overheads reach units by allocation, apportionment, reapportionment and absorption.",
      icon: "layers",
      points: [
        { h: "Direct expenses", t: "An expense traced in full to one cost unit or job: a special tool hired for one job, a royalty per unit made, subcontracted work on a product. With direct materials and labour it forms **prime cost**." },
        { h: "Indirect expenses", t: "Shared by many units, so they cannot be traced to one: factory rent, power, insurance, supervisors' pay. These are **overheads**, grouped as production, administration, and selling and distribution." },
        { h: "Which overheads reach units", t: "In absorption costing only **production overheads** are charged to units and so held in inventory. Administration and selling overheads are **period costs**, charged in full against the period's profit." },
        { h: "Step 1: allocation", t: "A cost that belongs wholly to one cost centre is charged to it in full, such as the stores manager's salary to Stores. No basis is needed." },
        { h: "Step 2: apportionment", t: "A cost shared by several cost centres, such as factory rent, is split between them on a **fair basis**, such as floor area." },
        { h: "Step 3: reapportionment", t: "**Service cost centres** (stores, maintenance, canteen) make no units, so their totals are passed on to the **production cost centres** in line with the work they do for each." },
        { h: "Step 4: absorption", t: "Each production cost centre's total is divided by its budgeted activity to give an **overhead absorption rate (OAR)**. Each unit then picks up overhead for the activity it uses." },
        { h: "Budgeted, not actual", t: "The OAR is set **in advance** from budgeted overheads and activity, so units can be costed and priced during the period. Any gap with actual is **under- or over-absorption**." }
      ],
      visual: {
        kind: "flow", title: "From overhead to cost unit",
        steps: [
          { h: "Collect overheads", t: "Production overheads recorded by type: rent, power, indirect wages" },
          { h: "Allocate", t: "Costs belonging to one cost centre charged to it in full" },
          { h: "Apportion", t: "Shared costs split between cost centres on a fair basis" },
          { h: "Reapportion", t: "Service centre totals passed on to production centres" },
          { h: "Absorb", t: "Budgeted rate per hour or unit charges overhead to each unit" }
        ]
      },
      terms: [
        { t: "Direct expense", d: "An expense, other than materials or labour, that can be traced in full to a specific cost unit." },
        { t: "Overhead", d: "An indirect cost: materials, labour or expenses that cannot be traced to a specific cost unit." },
        { t: "Prime cost", d: "The total of direct materials, direct labour and direct expenses." },
        { t: "Production cost centre", d: "A cost centre where units are made, such as machining or assembly." },
        { t: "Service cost centre", d: "A cost centre that supports production but makes no units, such as stores, maintenance or the canteen." },
        { t: "Overhead absorption rate", d: "A predetermined rate, budgeted overhead divided by budgeted activity, used to charge production overhead to units." },
        { t: "Period cost", d: "A cost charged in full against profit in the period it is incurred, not carried in the value of inventory." }
      ],
      example: {
        scenario: "Fenwick Joinery makes a batch of 200 chairs. Direct materials cost $3,000 and direct labour $2,400, and a special router is hired for this batch alone for $600. The batch takes 120 direct labour hours, and the assembly OAR is $15 per direct labour hour.",
        steps: [
          "The router hire is traced to this batch alone, so it is a direct expense.",
          "Prime cost = $3,000 + $2,400 + $600 = $6,000.",
          "Overhead absorbed = 120 hours x $15 = $1,800.",
          "Full production cost = $6,000 + $1,800 = $7,800.",
          "Cost per chair = $7,800 ÷ 200 = $39."
        ],
        answer: "Each chair costs $39 to make: $30 of prime cost and $9 of absorbed production overhead."
      },
      traps: [
        { wrong: "Direct expenses are overheads.", right: "They are traced to the unit, so they are part of prime cost." },
        { wrong: "Administration overheads are absorbed into units.", right: "In absorption costing they are period costs, charged in full against profit." },
        { wrong: "The OAR is worked out from actual figures.", right: "It is set in advance from budgeted overheads and budgeted activity." },
        { wrong: "Service centre costs are left out of unit costs.", right: "They are reapportioned to production centres, so units carry them too." },
        { wrong: "Allocation and apportionment are the same.", right: "Allocation charges a whole cost to one centre; apportionment splits a shared cost." }
      ],
      check: {
        q: "Which of these is a direct expense for a manufacturer?",
        options: ["A royalty paid on each unit made", "Rent of the factory", "Pay of the factory supervisor"],
        answer: 0,
        why: "A royalty paid per unit can be traced to each unit, so it is a direct expense. Rent and a supervisor's pay are shared by all units, so they are overheads."
      }
    },
    c1c2: {
      cap: "Allocate, apportion",
      tldr: "Costs of one cost centre are allocated to it; shared costs are apportioned in proportion to a basis that reflects each centre's use.",
      icon: "building",
      points: [
        { h: "Allocation", t: "A cost incurred wholly by one cost centre is **allocated** to it in full: the stores clerk's wages to Stores, the depreciation of a press used only in Pressing. No basis is needed." },
        { h: "Apportionment", t: "A cost shared by several cost centres is **apportioned**: split in proportion to a **basis** that reflects the benefit each centre receives from it." },
        { h: "The calculation", t: "Share = total cost x **centre's basis ÷ total basis**. The shares must add back to the total cost, which is a quick check." },
        { h: "Space-related costs", t: "Rent, rates, building insurance, building depreciation and cleaning: **floor area**. Heating and lighting: floor area, or **volume** where ceiling heights differ a lot." },
        { h: "Machine-related costs", t: "Insurance and depreciation of machinery: **cost or carrying value of the machinery**. Power to drive machines: **kilowatt hours** metered, or **machine hours**." },
        { h: "People-related costs", t: "Canteen, personnel, welfare and first aid: **number of employees**. Supervision: number of employees or **labour hours**." },
        { h: "Every centre that benefits", t: "At this stage **service cost centres** get their share too: a stores building takes its share of rent. Their totals move to production centres later." },
        { h: "Fair, not exact", t: "A basis is an **approximation** of use, chosen with judgement: it should be easy to measure and linked to what causes the cost. Two fair bases can give different shares." }
      ],
      visual: {
        kind: "compare", title: "Usual bases of apportionment",
        cols: ["Usual basis", "Why it is fair"],
        rows: [
          { h: "Rent, rates, building insurance", cells: ["Floor area", "Each centre's share of the space"] },
          { h: "Heating", cells: ["Volume or floor area", "Space each centre needs heated"] },
          { h: "Machinery insurance, depreciation", cells: ["Cost or value of machinery", "Value at risk or used up"] },
          { h: "Power for machines", cells: ["Kilowatt hours or machine hours", "Energy each centre draws"] },
          { h: "Canteen, personnel", cells: ["Number of employees", "People each centre has served"] }
        ]
      },
      terms: [
        { t: "Allocation", d: "Charging a whole overhead to the one cost centre that incurred it." },
        { t: "Apportionment", d: "Sharing an overhead between two or more cost centres in proportion to a chosen basis." },
        { t: "Basis of apportionment", d: "A measure, such as floor area or number of employees, used to share an overhead fairly between cost centres." },
        { t: "Overhead analysis sheet", d: "A table showing each overhead, its basis and the amount allocated or apportioned to each cost centre." },
        { t: "Cost centre", d: "A part of the organisation, such as a department or machine group, for which costs are collected." }
      ],
      example: {
        scenario: "Kestrel Plastics pays factory rent of $60,000 and has machinery depreciation of $24,000. Floor areas: Moulding 2,500 m², Finishing 1,000 m², Stores 500 m². Machinery cost: Moulding $300,000, Finishing $80,000, Stores $20,000.",
        steps: [
          "Total floor area = 2,500 + 1,000 + 500 = 4,000 m².",
          "Rent: Moulding $60,000 x 2,500 ÷ 4,000 = $37,500; Finishing x 1,000 ÷ 4,000 = $15,000; Stores x 500 ÷ 4,000 = $7,500.",
          "Check: $37,500 + $15,000 + $7,500 = $60,000.",
          "Total machinery cost = $300,000 + $80,000 + $20,000 = $400,000.",
          "Depreciation: Moulding $24,000 x 300 ÷ 400 = $18,000; Finishing x 80 ÷ 400 = $4,800; Stores x 20 ÷ 400 = $1,200."
        ],
        answer: "Moulding takes $55,500, Finishing $19,800 and Stores $8,700 of the two shared costs, and the shares add back to $84,000."
      },
      traps: [
        { wrong: "Only production cost centres share apportioned costs.", right: "Every centre that benefits, service centres included, takes a share." },
        { wrong: "Split a shared cost equally between centres.", right: "Split it in proportion to a basis that reflects each centre's use." },
        { wrong: "Machinery depreciation goes on floor area.", right: "It goes on the cost or value of the machinery in each centre." },
        { wrong: "A cost of one centre is apportioned.", right: "A cost incurred by one centre alone is allocated to it in full." }
      ],
      check: {
        q: "Which basis is the fairest for apportioning the cost of the staff canteen?",
        options: ["Floor area", "Number of employees", "Machine hours"],
        answer: 1,
        why: "The canteen serves people, so the number of employees in each cost centre best reflects the benefit each receives."
      }
    },
    c1c3: {
      cap: "Service centre costs",
      tldr: "Service centre totals pass to production centres; where service centres serve each other, the reciprocal method counts that work in full.",
      icon: "arrows",
      points: [
        { h: "Why reapportion", t: "Service cost centres make no units, so no overhead can be absorbed there. Their totals must reach the **production cost centres** so that units carry all production overhead." },
        { h: "Basis of work done", t: "Use the work each service centre does for each other centre: maintenance hours, stores requisitions, employees served, often given as **percentages**." },
        { h: "Direct method", t: "**Ignores** work service centres do for each other. Each service centre's cost goes to production centres only, in the ratio of the work it does for them." },
        { h: "Step-down method", t: "Take one service centre first, usually the one doing **most work for the other service centre**, and share it out, including to the other service centre. Then share that one to production only." },
        { h: "Reciprocal: algebra", t: "Write one equation per service centre: **total = own cost + its % share of the other's total**. Solve them together, then share each total by its percentages." },
        { h: "Reciprocal: repeated distribution", t: "Share each service centre out, including to the other, again and again until the amounts left are too small to matter. It gives the **same result** as the algebra." },
        { h: "The totals check", t: "Whatever the method, the production centres receive exactly the **service centres' own costs in total**. Only the split between production centres changes." }
      ],
      visual: {
        kind: "compare", title: "Three ways to reapportion",
        cols: ["Work between service centres", "Accuracy"],
        rows: [
          { h: "Direct", cells: ["Ignored entirely", "Least accurate; quickest"] },
          { h: "Step-down", cells: ["Counted one way only", "Better; the order matters"] },
          { h: "Reciprocal", cells: ["Counted both ways in full", "Most accurate; algebra or repeats"] }
        ]
      },
      terms: [
        { t: "Reapportionment", d: "Passing the total overhead of a service cost centre on to the cost centres it serves." },
        { t: "Direct method", d: "Reapportionment to production cost centres only, ignoring work service centres do for each other." },
        { t: "Step-down method", d: "Reapportionment of service centres one at a time, each sharing to the centres not yet cleared." },
        { t: "Reciprocal method", d: "Reapportionment that fully recognises the work service centres do for each other, by simultaneous equations or repeated distribution." },
        { t: "Repeated distribution", d: "Sharing service centre costs back and forth by their percentages until the amounts left are negligible." }
      ],
      example: {
        scenario: "Quarry Lane Engineering has overheads after apportionment of: Machining $100,000, Assembly $80,000, Stores $42,000, Maintenance $35,000. Stores works 60% for Machining, 30% for Assembly and 10% for Maintenance. Maintenance works 30% for Machining, 50% for Assembly and 20% for Stores.",
        steps: [
          "Let S be the total of Stores and M the total of Maintenance.",
          "S = 42,000 + 0.2M and M = 35,000 + 0.1S.",
          "Substitute: S = 42,000 + 0.2(35,000 + 0.1S) = 49,000 + 0.02S.",
          "0.98S = 49,000, so S = $50,000; then M = 35,000 + 5,000 = $40,000.",
          "Machining = 100,000 + 60% x 50,000 + 30% x 40,000 = $142,000.",
          "Assembly = 80,000 + 30% x 50,000 + 50% x 40,000 = $115,000.",
          "Check: 142,000 + 115,000 = 257,000, the total of all four centres."
        ],
        answer: "Under the reciprocal method Machining carries $142,000 and Assembly $115,000 of production overhead."
      },
      traps: [
        { wrong: "Apply the percentages to each service centre's own cost.", right: "Under the reciprocal method apply them to the totals found from the equations." },
        { wrong: "A service centre's total must equal its own cost.", right: "Its total includes its share of the other centre, so it is larger." },
        { wrong: "The reciprocal method raises total overhead.", right: "Production centres still receive only the service centres' own costs in total." },
        { wrong: "Repeated distribution gives a different answer from algebra.", right: "Both are forms of the reciprocal method and give the same result." },
        { wrong: "Under the direct method use the full percentages.", right: "Scale the production centres' percentages up so they add to 100%." }
      ],
      check: {
        q: "Which method of reapportionment fully recognises the work service centres do for each other?",
        options: ["Direct method", "Step-down method", "Reciprocal method"],
        answer: 2,
        why: "The reciprocal method counts the work in both directions in full, by simultaneous equations or by repeated distribution. The direct method ignores it and step-down counts it one way only."
      }
    },
    c1c4: {
      cap: "Absorption rates",
      tldr: "An OAR is budgeted overhead ÷ budgeted activity; choose the activity that drives each centre's overheads, usually machine or labour hours.",
      icon: "target",
      points: [
        { h: "The formula", t: "**OAR = budgeted production overhead ÷ budgeted level of activity**, worked out for each production cost centre before the period starts." },
        { h: "Possible bases", t: "Rate **per unit**, per **direct labour hour**, per **machine hour**, or a percentage of **direct labour cost**, **direct materials cost** or **prime cost**." },
        { h: "Machine or labour hours", t: "Use **machine hours** where machines do most of the work, and **direct labour hours** where people do. Time-based rates suit overheads such as rent and power, which build up with time." },
        { h: "Rate per unit", t: "Fair only when a centre makes **one identical product**. With different products it ignores how much time each takes." },
        { h: "Percentage of cost", t: "Simple, but distorted: a % of labour cost charges more overhead to higher-paid work that takes the same time, and a % of materials cost reflects material prices, not time." },
        { h: "Applying the rate", t: "Overhead in a unit = **OAR x the unit's use of that basis**, in each production cost centre, added up. Add it to prime cost for the full production cost." },
        { h: "Blanket or departmental", t: "A **blanket** rate uses one rate for the whole factory. It is fair only if products pass through departments in similar ways; otherwise **departmental rates** give fairer product costs." }
      ],
      visual: {
        kind: "compare", title: "Choosing an absorption basis",
        cols: ["Use when", "Rate"],
        rows: [
          { h: "Machine hour", cells: ["Machines do most of the work", "Overhead ÷ machine hours"] },
          { h: "Direct labour hour", cells: ["People do most of the work", "Overhead ÷ labour hours"] },
          { h: "Per unit", cells: ["One identical product only", "Overhead ÷ units"] },
          { h: "% of labour cost", cells: ["Pay rates are much the same", "Overhead ÷ labour cost x 100%"] },
          { h: "% of prime cost", cells: ["Rarely: prices distort it", "Overhead ÷ prime cost x 100%"] }
        ]
      },
      terms: [
        { t: "Machine hour rate", d: "Budgeted overhead of a cost centre divided by its budgeted machine hours." },
        { t: "Direct labour hour rate", d: "Budgeted overhead of a cost centre divided by its budgeted direct labour hours." },
        { t: "Blanket rate", d: "A single overhead absorption rate used for the whole factory." },
        { t: "Departmental rate", d: "A separate overhead absorption rate for each production cost centre." },
        { t: "Predetermined rate", d: "A rate set before the period from budgeted figures." }
      ],
      example: {
        scenario: "Ashby Castings budgets Moulding overheads of $180,000, with 12,000 machine hours and 3,000 labour hours. Fettling overheads are $96,000, with 8,000 labour hours and 1,000 machine hours. Product C takes 2 machine hours in Moulding and 1.5 labour hours in Fettling.",
        steps: [
          "Moulding is machine-intensive, so use machine hours: $180,000 ÷ 12,000 = $15 per machine hour.",
          "Fettling is labour-intensive, so use labour hours: $96,000 ÷ 8,000 = $12 per labour hour.",
          "Moulding overhead in C = 2 x $15 = $30.",
          "Fettling overhead in C = 1.5 x $12 = $18.",
          "Total overhead absorbed by C = $30 + $18 = $48."
        ],
        answer: "Each unit of Product C absorbs $48 of production overhead, added to its prime cost."
      },
      traps: [
        { wrong: "Divide actual overheads by actual hours.", right: "The rate uses budgeted overheads and budgeted activity." },
        { wrong: "Labour hours suit an automated centre.", right: "Where machines do the work, machine hours reflect the overheads better." },
        { wrong: "A rate per unit suits any factory.", right: "Only one making a single identical product." },
        { wrong: "A blanket rate is always good enough.", right: "Where products use departments differently, departmental rates are fairer." }
      ],
      check: {
        q: "A department is highly automated, with few operators. Which absorption basis suits it best?",
        options: ["Direct labour hours", "Machine hours", "A rate per unit"],
        answer: 1,
        why: "Where machines do most of the work, machine running time drives the overheads, so a machine hour rate charges them most fairly."
      }
    },
    c1c5: {
      cap: "Overhead accounts",
      tldr: "Overheads incurred are debited to production overhead control; overheads absorbed are credited to it and debited to work in progress.",
      icon: "book",
      points: [
        { h: "The control account", t: "The **production overhead control account** collects actual production overheads on the debit side and the overheads absorbed into production on the credit side." },
        { h: "Overheads incurred", t: "**Debit** production overhead control; **credit** materials control (indirect materials), wages control (indirect labour), payables or bank (expenses), and accumulated depreciation." },
        { h: "Overheads absorbed", t: "**Debit** work in progress control; **credit** production overhead control, with **OAR x actual activity**. This is the overhead that goes into the cost of units." },
        { h: "Under-absorbed balance", t: "A **debit balance** left on the account means actual overheads exceeded absorbed. **Debit** the statement of profit or loss (through an under-/over-absorbed overhead account); **credit** production overhead control." },
        { h: "Over-absorbed balance", t: "A **credit balance** means absorbed exceeded actual. **Debit** production overhead control; **credit** the statement of profit or loss." },
        { h: "Reading the accounts", t: "In the under- and over-absorbed overhead account a **credit** entry is over-absorbed overhead and a **debit** entry under-absorbed. Actual hours = overhead absorbed ÷ OAR." },
        { h: "Other overheads", t: "Administration and selling overheads go to their own accounts and are written off to the statement of profit or loss in full. They never pass through work in progress." },
        { h: "The flow of cost", t: "Work in progress holds direct costs plus absorbed overhead; finished units move to **finished goods**, and sold units to **cost of sales**." }
      ],
      visual: {
        kind: "flow", title: "How production overhead moves through the ledger",
        steps: [
          { h: "Incurred", t: "Indirect materials, indirect labour and factory expenses" },
          { h: "Overhead control", t: "Debited with actual overheads, credited with overheads absorbed" },
          { h: "Work in progress", t: "Debited with OAR x actual activity" },
          { h: "Finished goods", t: "Cost of units completed" },
          { h: "Profit or loss", t: "Cost of sales, plus or minus the under- or over-absorbed balance" }
        ]
      },
      terms: [
        { t: "Production overhead control account", d: "The ledger account that collects actual production overheads and the overheads absorbed into work in progress." },
        { t: "Work in progress control account", d: "The ledger account holding the cost of production not yet finished: direct costs plus absorbed overhead." },
        { t: "Wages control account", d: "The account through which gross pay is analysed into direct labour and indirect labour." },
        { t: "Under-/over-absorbed overhead account", d: "The account that collects the difference between overheads incurred and absorbed before it is taken to profit or loss." }
      ],
      example: {
        scenario: "In March Brindle Ltd issues indirect materials of $8,000, pays indirect labour of $21,000 and factory rent and power of $15,000, and charges factory depreciation of $6,000. The OAR is $11 per labour hour and 4,600 labour hours are worked.",
        steps: [
          "Debit production overhead control with the overheads incurred: 8,000 + 21,000 + 15,000 + 6,000 = $50,000.",
          "Overhead absorbed = 4,600 x $11 = $50,600.",
          "Debit work in progress $50,600; credit production overhead control $50,600.",
          "The account now has a credit balance of 50,600 − 50,000 = $600: over-absorbed.",
          "Debit production overhead control $600; credit the statement of profit or loss $600."
        ],
        answer: "Brindle over-absorbed $600 in March, which reduces cost and adds $600 to the month's profit."
      },
      traps: [
        { wrong: "Debit absorbed overhead to the overhead account.", right: "Absorbed overhead is credited to it and debited to work in progress." },
        { wrong: "Under-absorbed overhead is a credit to profit or loss.", right: "It is a debit: an extra cost that reduces profit." },
        { wrong: "Indirect labour goes to work in progress.", right: "It is debited to production overhead control; direct labour goes to work in progress." },
        { wrong: "Work in progress is charged with actual overheads.", right: "It is charged with absorbed overhead: OAR x actual activity." }
      ],
      check: {
        q: "Which entry records production overheads absorbed into production?",
        options: ["Debit production overhead control, credit work in progress", "Debit work in progress, credit production overhead control", "Debit production overhead control, credit bank"],
        answer: 1,
        why: "Absorbed overhead becomes part of the cost of units, so work in progress is debited and the production overhead control account credited."
      }
    },
    c1c6: {
      cap: "Under or over?",
      tldr: "Absorbed overhead is OAR x actual activity; if actual overhead is higher it is under-absorbed (less profit), if lower over-absorbed.",
      icon: "scale",
      points: [
        { h: "Overhead absorbed", t: "**Absorbed = predetermined OAR x actual level of activity**. It is what has been charged to units during the period." },
        { h: "Under-absorbed", t: "**Actual overheads > absorbed**: too little was charged to units. The shortfall is an extra cost in the statement of profit or loss, **reducing profit**." },
        { h: "Over-absorbed", t: "**Absorbed > actual overheads**: too much was charged to units. The excess is taken off cost in the statement of profit or loss, **increasing profit**." },
        { h: "Why it happens", t: "The rate is set from budgets. A gap arises when **actual overhead spending differs from budget**, when **actual activity differs from budget**, or both, possibly in opposite directions." },
        { h: "Splitting the cause", t: "**Spending part** = budgeted overhead − actual overhead. **Activity part** = (actual − budgeted activity) x OAR. Together they make the total under- or over-absorption." },
        { h: "Reading the result", t: "Over-absorption is not automatically good news: it may mean the budget was cautious. A large or repeated gap suggests the **rate needs revising** and that product costs have been misstated." }
      ],
      visual: {
        kind: "chart", type: "line", title: "Absorbed overhead against hours worked",
        x: "Machine hours worked", y: "Overhead ($)",
        series: [
          { label: "Overhead absorbed at $15 an hour", points: [[0, 0], [8000, 120000], [16000, 240000], [20000, 300000]] },
          { label: "Overheads spent, as budgeted", points: [[0, 240000], [20000, 240000]] }
        ],
        note: "If spending matches the $240,000 budget, fewer than 16,000 hours leaves overhead under-absorbed and more than 16,000 over-absorbs it."
      },
      terms: [
        { t: "Overhead absorbed", d: "The overhead charged to production: the predetermined OAR multiplied by the actual level of activity." },
        { t: "Under-absorbed overhead", d: "The amount by which actual overheads exceed the overheads absorbed; it reduces profit." },
        { t: "Over-absorbed overhead", d: "The amount by which overheads absorbed exceed actual overheads; it increases profit." },
        { t: "Budgeted level of activity", d: "The hours or units planned for the period, used as the denominator of the OAR." }
      ],
      example: {
        scenario: "Corby Glass budgets production overheads of $240,000 and 16,000 machine hours. In the year it works 15,200 machine hours and spends $251,000 on production overheads.",
        steps: [
          "OAR = $240,000 ÷ 16,000 = $15 per machine hour.",
          "Absorbed = 15,200 x $15 = $228,000.",
          "Actual $251,000 − absorbed $228,000 = $23,000 under-absorbed.",
          "Spending part: $251,000 − $240,000 = $11,000 more spent than budgeted.",
          "Activity part: (16,000 − 15,200) x $15 = $12,000 less absorbed through fewer hours.",
          "Check: $11,000 + $12,000 = $23,000."
        ],
        answer: "Corby under-absorbed $23,000, which is added to cost and cuts profit: overspending and lower activity each added to it."
      },
      traps: [
        { wrong: "Absorbed overhead uses budgeted hours.", right: "It uses actual hours at the predetermined rate." },
        { wrong: "Compare actual overhead with budgeted overhead.", right: "Compare actual overhead with absorbed overhead." },
        { wrong: "Under-absorption increases profit.", right: "It is an extra charge, so it reduces profit." },
        { wrong: "Over-absorption means spending was below budget.", right: "It can also come from more activity than budgeted." }
      ],
      check: {
        q: "Actual production overheads were $50,000 and overheads absorbed were $47,000. What is the result?",
        options: ["$3,000 over-absorbed", "$3,000 under-absorbed", "No under- or over-absorption"],
        answer: 1,
        why: "Actual overheads exceed the amount absorbed, so $3,000 too little was charged to units: under-absorbed, an extra charge against profit."
      }
    }
  },
  questions: [
    {
      id: "c1c1-01", o: "c1c1", type: "mc", marks: 2, diff: 1,
      stem: "Hartwell Benches makes garden benches in one factory. Which of the following is a direct expense of making the benches?",
      options: ["Depreciation of the factory's sanding machines", "A fee of $4 paid to the designer for each bench made", "Electricity used across the whole factory", "Salary of the production supervisor"],
      answer: 1,
      wrong: { 0: "The sanding machines are used for all benches, so their depreciation is a production overhead.", 2: "Factory electricity is shared by all output and cannot be traced to one bench.", 3: "The supervisor oversees all production, so the salary is indirect labour, an overhead." },
      why: "A fee paid per bench made can be traced to each bench, so it is a direct expense and part of prime cost. The other costs are shared by all output, so they are overheads.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c1-02", o: "c1c1", type: "match", marks: 2, diff: 1,
      stem: "Stanmore Construction builds houses under separate contracts. How should each of its costs be classified?",
      rows: ["Hire of a crane for one contract only", "Insurance of the company's joinery workshop", "Salary of the sales director", "Cleaning materials used in the joinery workshop"],
      cols: ["Direct expense", "Production overhead", "Non-production overhead"],
      answer: [0, 1, 2, 1],
      why: "The crane hire is traced to one contract, so it is a direct expense. Workshop insurance and cleaning materials support production generally, so they are production overheads. The sales director's salary is a selling overhead, outside production.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c1-03", o: "c1c1", type: "mc", marks: 2, diff: 1,
      stem: "In absorption costing, ________ are included in the cost of inventory, while ________ are charged in full against the profit of the period. Which words correctly complete this sentence?",
      options: ["administration overheads; production overheads", "selling overheads; production overheads", "production overheads; administration overheads", "direct expenses; production overheads"],
      answer: 2,
      wrong: { 0: "This is the wrong way round: administration overheads are period costs and production overheads are absorbed into units.", 1: "Selling overheads are period costs and are never held in inventory.", 3: "Production overheads are not charged in full against profit; they are absorbed into units and held in inventory." },
      why: "Absorption costing values units at full production cost: prime cost plus absorbed production overhead. Administration, selling and distribution overheads are period costs, written off in the period.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c1-04", o: "c1c1", type: "mc", marks: 2, diff: 1,
      stem: "In which order are the steps taken to arrive at a production overhead absorption rate for each production cost centre?",
      options: ["Allocation, apportionment, reapportionment, absorption", "Apportionment, allocation, absorption, reapportionment", "Allocation, reapportionment, apportionment, absorption", "Absorption, allocation, apportionment, reapportionment"],
      answer: 0,
      wrong: { 1: "Costs belonging to one centre are allocated first, and absorption can only happen after service costs are reapportioned.", 2: "Service centres can only be reapportioned once they hold their full share of shared costs, so apportionment comes first.", 3: "Absorption is the last step: the rate divides the production centre's final total by its activity." },
      why: "Overheads are first allocated to the centres that incur them, then shared costs are apportioned, then service centre totals are reapportioned to production centres, and finally each production centre's total is absorbed into units.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c1-05", o: "c1c1", type: "mc", marks: 2, diff: 1,
      stem: "Lindell Ltd charges the whole salary of its stores manager, who works only in the stores, to the stores cost centre. Which step of overhead analysis is this?",
      options: ["Apportionment", "Reapportionment", "Absorption", "Allocation"],
      answer: 3,
      wrong: { 0: "Apportionment splits a shared cost between centres; this cost belongs to one centre only.", 1: "Reapportionment moves a service centre's total to other centres; here a cost is being charged to the stores.", 2: "Absorption charges overhead to cost units, not to a cost centre." },
      why: "A cost incurred wholly by one cost centre is allocated to it in full, with no basis needed. The stores manager works only in the stores, so the salary is allocated there.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c1-06", o: "c1c1", type: "mc", marks: 2, diff: 2,
      stem: "At Penhallow Plastics the total overhead of the maintenance department is shared between the moulding and finishing departments in line with the hours of repair work done for each. Which step of overhead analysis is this?",
      options: ["Reapportionment", "Apportionment", "Allocation", "Absorption"],
      answer: 0,
      wrong: { 1: "Apportionment shares an individual overhead, such as rent, between centres before any service centre is cleared.", 2: "Allocation charges a cost belonging to one centre to that centre; here a total is being moved out of a centre.", 3: "Absorption charges overhead from production centres to units, not between departments." },
      why: "Maintenance is a service cost centre and makes no units, so its total is reapportioned to the production centres it serves, here on maintenance hours, before absorption rates are set.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c1-07", o: "c1c1", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are reasons why production overhead absorption rates are based on budgeted rather than actual figures?",
      options: [
        "Actual overheads are not known until after the period ends",
        "Budgeted figures prevent any under- or over-absorption",
        "Units can be costed and priced while the period is running",
        "Budgeted rates remove the need to record actual overheads",
        "Budgeted overheads are always lower than actual overheads"
      ],
      answer: [0, 2],
      wrong: { 1: "Using budgets is what causes under- or over-absorption, since actual figures rarely match the budget.", 3: "Actual overheads must still be recorded, both for the accounts and to find under- or over-absorption.", 4: "Budgets can be higher or lower than actual; there is no rule either way." },
      why: "A predetermined rate lets costs be charged to units, and prices set, as work is done, without waiting for actual figures at the period end. Seasonal swings in costs and activity are also smoothed out.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c1-08", o: "c1c1", type: "num", marks: 2, diff: 1,
      stem: "Job 314 at Morley Signs has the costs below. What is the prime cost of the job, to the nearest $?",
      table: { caption: "Morley Signs: costs of Job 314", head: ["Cost", "$"], rows: [["Direct materials", "4,200"], ["Direct labour", "3,100"], ["Lettering work subcontracted for this job", 900], ["Share of factory rent", "1,200"], ["Production overhead absorbed", "1,650"]] },
      answer: { value: 8200, dp: 0, unit: "$" },
      steps: [
        "Prime cost = direct materials + direct labour + direct expenses.",
        "The subcontracted lettering is for this job alone, so it is a direct expense.",
        "Rent and absorbed overhead are overheads, not part of prime cost.",
        "Prime cost = 4,200 + 3,100 + 900 = $8,200."
      ],
      why: "Prime cost is the total of direct costs. Subcontract work for one job is a direct expense; the rent share and absorbed overhead are added only to reach full production cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c1-09", o: "c1c1", type: "mc", marks: 2, diff: 2,
      stem: "A unit of Product K uses direct materials of $12 and 0.5 direct labour hours paid at $16 an hour. A royalty of $2 is paid for each unit made. Production overhead is absorbed at $10 per direct labour hour, and administration overhead is budgeted at $3 per unit. What is the full production cost of one unit?",
      options: ["$30", "$25", "$32", "$27"],
      answer: 3,
      wrong: { 0: "This adds the $3 of administration overhead, which is a period cost and not part of production cost.", 1: "This leaves out the $2 royalty, a direct expense that is part of prime cost.", 2: "This absorbs $10 per unit instead of $10 per hour; the unit takes only 0.5 hours, so it absorbs $5." },
      why: "Prime cost = 12 + (0.5 x 16) + 2 = $22. Production overhead = 0.5 x $10 = $5. Full production cost = $27. Administration overhead is left out.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c1-10", o: "c1c1", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about service cost centres true or false?",
      rows: ["A service cost centre makes no units for sale", "Service centre costs are left out of the cost of units", "Overhead is absorbed into units only from production cost centres", "A factory canteen is a production cost centre"],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Service centres support production without making units. Their costs are reapportioned to production centres, which absorb them into units, so units do carry them. A canteen serves staff and is a service centre.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c1-11", o: "c1c1", type: "mc", marks: 2, diff: 1,
      stem: "Consider these two statements. 1: A direct expense is part of prime cost. 2: A direct expense can be traced in full to a specific cost unit. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also true: being traceable to one unit is what makes an expense direct.", 1: "Statement 1 is also true: prime cost is direct materials, direct labour and direct expenses.", 3: "Both statements describe direct expenses correctly." },
      why: "A direct expense can be identified with a specific cost unit, such as a royalty per unit, and so joins direct materials and direct labour in prime cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c1-12", o: "c1c1", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a production overhead of a furniture factory?",
      options: ["Depreciation of the factory's saws", "Wages of the factory cleaners", "Glue and screws used on many products", "Running the vans that deliver to customers"],
      answer: 3,
      wrong: { 0: "Saws are used in making the furniture, so their depreciation is a production overhead.", 1: "Cleaners in the factory are indirect production labour, a production overhead.", 2: "Small items used across many products cannot be traced to one unit, so they are indirect production materials." },
      why: "Delivery to customers happens after production is finished, so van costs are distribution overheads, a period cost. The other three are indirect costs of making the furniture.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c1-13", o: "c1c1", type: "mr", marks: 2, diff: 2,
      stem: "Orchard Print prints brochures to customers' orders. Which TWO of the following costs are indirect?",
      options: [
        "Paper used for one customer's brochure",
        "Rent of the print works",
        "A fee paid to an outside binder for one order",
        "Depreciation of the printing presses",
        "Pay of a printer working only on one order"
      ],
      answer: [1, 3],
      wrong: { 0: "Paper for one order is traced to that order, so it is a direct material.", 2: "Outside binding for one order is traced to that order, so it is a direct expense.", 4: "Time spent wholly on one order is direct labour." },
      why: "Rent and press depreciation are shared by every order and cannot be traced to any one, so they are production overheads. The other costs can each be traced to a single order.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c1-14", o: "c1c1", type: "num", marks: 2, diff: 2,
      stem: "Bexley Tools has the costs below for the year. What is the total of its production overheads, to the nearest $?",
      table: { caption: "Bexley Tools: costs for the year", head: ["Cost", "$"], rows: [["Factory rent", "40,000"], ["Salaries of sales staff", "55,000"], ["Indirect production wages", "62,000"], ["Royalties paid per unit made", "18,000"], ["Depreciation of factory machinery", "26,000"], ["Office stationery", "3,000"]] },
      answer: { value: 128000, dp: 0, unit: "$" },
      steps: [
        "Production overheads are the indirect costs of making the products.",
        "Sales salaries and office stationery are non-production overheads.",
        "Royalties per unit made are traced to units, so they are a direct expense.",
        "Production overheads = 40,000 + 62,000 + 26,000 = $128,000."
      ],
      why: "Only factory rent, indirect production wages and machinery depreciation are indirect costs of production. Royalties per unit are direct; sales salaries and stationery belong to selling and administration.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c1-15", o: "c1c1", type: "mc", marks: 2, diff: 1,
      stem: "What is the main purpose of absorbing production overheads into cost units?",
      options: ["To make actual overheads equal budgeted overheads", "To find the cash paid for overheads in the period", "To charge administration overheads to inventory", "To include a fair share of production overhead in each unit's cost"],
      answer: 3,
      wrong: { 0: "Absorption does not change actual spending; the gap between the two is under- or over-absorption.", 1: "Absorption charges overhead to units using a rate; it says nothing about cash paid.", 2: "Administration overheads are period costs and are not absorbed into inventory." },
      why: "Absorption charges each unit with a share of production overhead in line with the resources it uses, giving a full production cost for valuing inventory and setting prices.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c2-01", o: "c1c2", type: "num", marks: 2, diff: 1,
      stem: "Brackley Components pays factory rent of $85,000 a year, apportioned on floor area. How much rent is apportioned to Assembly, to the nearest $?",
      table: { caption: "Brackley Components: cost centre data", head: ["Cost centre", "Floor area (m²)", "Machinery cost ($)", "Employees", "Machine hours"], rows: [["Machining", "6,000", "400,000", 30, "18,000"], ["Assembly", "3,000", "100,000", 50, "2,000"], ["Stores", 800, "20,000", 8, 0], ["Maintenance", 200, "80,000", 12, 0]] },
      answer: { value: 25500, dp: 0, unit: "$" },
      steps: [
        "Total floor area = 6,000 + 3,000 + 800 + 200 = 10,000 m².",
        "Assembly's share = 3,000 ÷ 10,000 = 0.3.",
        "Rent to Assembly = 0.3 x $85,000 = $25,500."
      ],
      why: "Rent is shared in proportion to the floor area each cost centre occupies, including the service centres, so Assembly takes 30% of it.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c2-02", o: "c1c2", type: "mc", marks: 2, diff: 2,
      stem: "Brackley Components has machinery depreciation of $72,000 for the year and apportions it on the most suitable basis. How much should be apportioned to Machining?",
      table: { caption: "Brackley Components: cost centre data", head: ["Cost centre", "Floor area (m²)", "Machinery cost ($)", "Employees", "Machine hours"], rows: [["Machining", "6,000", "400,000", 30, "18,000"], ["Assembly", "3,000", "100,000", 50, "2,000"], ["Stores", 800, "20,000", 8, 0], ["Maintenance", 200, "80,000", 12, 0]] },
      options: ["$43,200", "$48,000", "$21,600", "$36,000"],
      answer: 1,
      wrong: { 0: "This uses floor area (60%), but depreciation of machinery follows the value of the machinery in each centre.", 2: "This uses the number of employees (30%), which has no link to machinery depreciation.", 3: "This splits the cost equally between the two production centres, ignoring the service centres' machinery and the different values." },
      why: "Machinery depreciation is apportioned on the cost of machinery: 400,000 ÷ 600,000 x $72,000 = $48,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c2-03", o: "c1c2", type: "num", marks: 2, diff: 2,
      stem: "Brackley Components' staff canteen costs $36,000 a year, apportioned on the number of employees. How much is apportioned to the Stores cost centre, to the nearest $?",
      table: { caption: "Brackley Components: cost centre data", head: ["Cost centre", "Floor area (m²)", "Machinery cost ($)", "Employees", "Machine hours"], rows: [["Machining", "6,000", "400,000", 30, "18,000"], ["Assembly", "3,000", "100,000", 50, "2,000"], ["Stores", 800, "20,000", 8, 0], ["Maintenance", 200, "80,000", 12, 0]] },
      answer: { value: 2880, dp: 0, unit: "$" },
      steps: [
        "Total employees = 30 + 50 + 8 + 12 = 100.",
        "Stores' share = 8 ÷ 100 = 0.08.",
        "Canteen cost to Stores = 0.08 x $36,000 = $2,880."
      ],
      why: "The canteen serves every member of staff, so its cost is shared on employee numbers. Stores is a service centre but still uses the canteen, so it takes a share.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c2-04", o: "c1c2", type: "mc", marks: 2, diff: 2,
      stem: "Brackley Components spends $50,000 a year on power to drive its production machines and apportions it on machine hours. How much is apportioned to Machining?",
      table: { caption: "Brackley Components: cost centre data", head: ["Cost centre", "Floor area (m²)", "Machinery cost ($)", "Employees", "Machine hours"], rows: [["Machining", "6,000", "400,000", 30, "18,000"], ["Assembly", "3,000", "100,000", 50, "2,000"], ["Stores", 800, "20,000", 8, 0], ["Maintenance", 200, "80,000", 12, 0]] },
      options: ["$30,000", "$15,000", "$45,000", "$25,000"],
      answer: 2,
      wrong: { 0: "This shares the power on floor area (60%) instead of machine hours.", 1: "This shares the power on employees (30%) instead of machine hours.", 3: "This splits the cost equally between the two production centres." },
      why: "Machining runs 18,000 of the 20,000 machine hours, so it takes 90% of the power cost: 0.9 x $50,000 = $45,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c2-05", o: "c1c2", type: "match", marks: 2, diff: 1,
      stem: "Which basis is most suitable for apportioning each of the following overheads?",
      rows: ["Running the staff canteen", "Rent of the factory building", "Electricity to drive the machines", "Insurance of production machinery"],
      cols: ["Floor area", "Value of machinery", "Number of employees", "Machine hours"],
      answer: [2, 0, 3, 1],
      why: "Each basis should follow what causes the cost: the canteen serves people, rent pays for space, machine power rises with running time, and insurance covers the value of the machines.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c2-06", o: "c1c2", type: "match", marks: 2, diff: 1,
      stem: "Should each of the following overheads be allocated or apportioned to cost centres?",
      rows: ["Wages of the stores clerk, who works only in Stores", "Rent of the whole factory", "Depreciation of a lathe used only in Machining", "Lighting of the whole factory"],
      cols: ["Allocate", "Apportion"],
      answer: [0, 1, 0, 1],
      why: "Costs incurred by one cost centre alone, such as the clerk's wages and the lathe, are allocated in full. Costs shared by all centres, such as rent and lighting, are apportioned on a fair basis.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c2-07", o: "c1c2", type: "mc", marks: 2, diff: 2,
      stem: "A factory's departments have very different ceiling heights: the casting hall is three times as high as the offices and stores. Which basis is fairest for apportioning the cost of heating the factory?",
      options: ["Floor area", "Number of employees", "Machine hours", "Volume of space occupied"],
      answer: 3,
      wrong: { 0: "Floor area ignores height, so it would undercharge the tall casting hall, which needs far more air heated.", 1: "Heating warms space, not people, so staff numbers do not reflect the cost.", 2: "Machine running time has no link to the space that must be heated." },
      why: "The cost of heating depends on the amount of air to be warmed. Where ceiling heights differ a lot, volume (cubic metres) reflects use better than floor area.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c2-08", o: "c1c2", type: "mc", marks: 2, diff: 2,
      stem: "Tamworth Bakeries apportions factory rent of $48,000 on floor area and equipment insurance of $12,000 on equipment value. What is the total overhead of the Baking department after allocation and apportionment?",
      table: { caption: "Tamworth Bakeries: cost centre data", head: ["Cost centre", "Allocated overheads ($)", "Floor area (m²)", "Equipment value ($)"], rows: [["Mixing", "14,000", 400, "60,000"], ["Baking", "22,000", 600, "120,000"], ["Packing", "9,000", 600, "15,000"], ["Canteen", "11,000", 400, "5,000"]] },
      options: ["$43,600", "$41,200", "$21,600", "$40,000"],
      answer: 0,
      wrong: { 1: "This splits the rent equally between the four centres ($12,000 each) instead of on floor area.", 2: "This leaves out the $22,000 of overheads allocated to Baking.", 3: "This shares the insurance on floor area ($3,600) instead of equipment value." },
      why: "Rent: 600 ÷ 2,000 x $48,000 = $14,400. Insurance: 120,000 ÷ 200,000 x $12,000 = $7,200. Baking total = 22,000 + 14,400 + 7,200 = $43,600.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c2-09", o: "c1c2", type: "num", marks: 2, diff: 2,
      stem: "Tamworth Bakeries shares rent of $48,000 on floor area and equipment insurance of $12,000 on equipment value between all four cost centres. What is the canteen's total overhead before it is reapportioned, to the nearest $?",
      table: { caption: "Tamworth Bakeries: cost centre data", head: ["Cost centre", "Allocated overheads ($)", "Floor area (m²)", "Equipment value ($)"], rows: [["Mixing", "14,000", 400, "60,000"], ["Baking", "22,000", 600, "120,000"], ["Packing", "9,000", 600, "15,000"], ["Canteen", "11,000", 400, "5,000"]] },
      answer: { value: 20900, dp: 0, unit: "$" },
      steps: [
        "Total floor area = 400 + 600 + 600 + 400 = 2,000 m²; rent to Canteen = 400 ÷ 2,000 x 48,000 = $9,600.",
        "Total equipment value = 60,000 + 120,000 + 15,000 + 5,000 = $200,000; insurance to Canteen = 5,000 ÷ 200,000 x 12,000 = $300.",
        "Canteen total = allocated 11,000 + 9,600 + 300 = $20,900."
      ],
      why: "A service centre takes its own allocated costs plus its share of every apportioned cost. Only then is its total reapportioned to the production departments.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c2-10", o: "c1c2", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about apportioning overheads are correct?",
      options: [
        "Service cost centres receive a share of shared costs they benefit from",
        "Only production cost centres receive a share of apportioned costs",
        "The basis should reflect the benefit each cost centre receives",
        "The basis must measure each cost centre's use of the cost exactly",
        "A cost incurred by one cost centre alone should be apportioned"
      ],
      answer: [0, 2],
      wrong: { 1: "Service centres also use shared resources such as space, so they take a share; their totals move on later.", 3: "A basis is a fair approximation of use, chosen with judgement; exact measurement is rarely possible.", 4: "A cost incurred by one centre alone is allocated to it, not apportioned." },
      why: "Apportionment shares a cost between every centre that benefits, on a basis that fairly reflects that benefit, such as floor area for rent.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c2-11", o: "c1c2", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about allocation and apportionment true or false?",
      rows: ["The amounts apportioned must add back to the total cost", "Building insurance is normally apportioned on the number of employees", "Allocation needs a basis of apportionment", "Two fair bases can give different shares of the same cost"],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "Apportionment only shares out a cost, so the shares total the cost. Building insurance follows floor area. Allocation charges a whole cost to one centre, so no basis is needed. Bases are approximations, so different fair bases give different shares.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c2-12", o: "c1c2", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following overheads would NOT normally be apportioned on floor area?",
      options: ["Rates on the factory", "Depreciation of production machinery", "Rent of the factory", "Cleaning of the factory building"],
      answer: 1,
      wrong: { 0: "Rates are charged on property, so they follow the space each centre uses.", 2: "Rent pays for space, so floor area is the usual basis.", 3: "Cleaning a building rises with the space to be cleaned, so floor area suits it." },
      why: "Machinery depreciation depends on the machines in each centre, so it is shared on the cost or carrying value of machinery. The other three relate to the building and follow floor area.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c2-13", o: "c1c2", type: "num", marks: 2, diff: 2,
      stem: "Wexford Textiles spends $27,000 a year heating its mill, which has very different ceiling heights in each area, so heating is apportioned on volume. How much is apportioned to Dyeing, to the nearest $?",
      table: { caption: "Wexford Textiles: cost centre data", head: ["Cost centre", "Floor area (m²)", "Volume (m³)"], rows: [["Weaving", "2,000", "9,000"], ["Dyeing", "1,500", "4,500"], ["Stores", 500, "1,500"]] },
      answer: { value: 8100, dp: 0, unit: "$" },
      steps: [
        "Total volume = 9,000 + 4,500 + 1,500 = 15,000 m³.",
        "Dyeing's share = 4,500 ÷ 15,000 = 0.3.",
        "Heating to Dyeing = 0.3 x $27,000 = $8,100."
      ],
      why: "Heating warms the air in each area, so where ceiling heights differ the volume of space is the fair basis. Floor area would give Dyeing $10,125.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c2-14", o: "c1c2", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: A service cost centre that occupies factory space takes a share of rent apportioned on floor area. 2: Once overheads are apportioned, each production cost centre's total is its overhead absorption rate. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: the total still has to be divided by the budgeted activity to give a rate, after service costs are reapportioned.", 2: "Statement 2 is false, so both cannot be correct.", 3: "Statement 1 is true: every centre using the space takes its share." },
      why: "Service centres take a share of shared costs like rent. A production centre's total, after reapportionment, is divided by its budgeted hours or units to give the absorption rate; the total alone is not a rate.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c2-15", o: "c1c2", type: "mc", marks: 2, diff: 2,
      stem: "Selby Fabrications' personnel department costs $42,000 a year, apportioned on the number of employees in each cost centre. How much is apportioned to Assembly?",
      table: { caption: "Selby Fabrications: employees", head: ["Cost centre", "Employees"], rows: [["Cutting", 35], ["Assembly", 45], ["Stores", 12], ["Maintenance", 8]] },
      options: ["$23,625", "$10,500", "$21,000", "$18,900"],
      answer: 3,
      wrong: { 0: "This shares the cost between the production centres only (45 ÷ 80), leaving out the staff in Stores and Maintenance.", 1: "This splits the cost equally between all four centres, ignoring their different numbers of staff.", 2: "This splits the cost equally between the two production centres." },
      why: "Total employees = 35 + 45 + 12 + 8 = 100. Assembly's share = 45 ÷ 100 x $42,000 = $18,900. Service centre staff use personnel services too.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c3-01", o: "c1c3", type: "num", marks: 2, diff: 3,
      stem: "Holbeck Foundry has two service cost centres that work for each other. Using the reciprocal method (simultaneous equations), what is the total overhead of Maintenance, including its share of Stores' costs, to the nearest $?",
      table: { caption: "Holbeck Foundry: overheads and work done", head: ["", "Casting", "Finishing", "Maintenance", "Stores"], rows: [["Overheads after apportionment ($)", "210,000", "145,000", "60,000", "26,000"], ["Work done by Maintenance", "60%", "20%", "–", "20%"], ["Work done by Stores", "30%", "45%", "25%", "–"]] },
      answer: { value: 70000, dp: 0, unit: "$" },
      steps: [
        "Let M be Maintenance's total and S Stores' total.",
        "M = 60,000 + 0.25S and S = 26,000 + 0.2M.",
        "Substitute: M = 60,000 + 0.25(26,000 + 0.2M) = 66,500 + 0.05M.",
        "0.95M = 66,500, so M = $70,000 (and S = 26,000 + 14,000 = $40,000)."
      ],
      why: "Each service centre's total is its own cost plus its share of the other's total. Solving the two equations together gives Maintenance $70,000, which is then shared 60:20:20.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c3-02", o: "c1c3", type: "mc", marks: 2, diff: 3,
      stem: "Using the reciprocal method, how much service centre overhead in total is reapportioned to Casting at Holbeck Foundry?",
      table: { caption: "Holbeck Foundry: overheads and work done", head: ["", "Casting", "Finishing", "Maintenance", "Stores"], rows: [["Overheads after apportionment ($)", "210,000", "145,000", "60,000", "26,000"], ["Work done by Maintenance", "60%", "20%", "–", "20%"], ["Work done by Stores", "30%", "45%", "25%", "–"]] },
      options: ["$55,400", "$43,800", "$54,000", "$51,200"],
      answer: 2,
      wrong: { 0: "This is the direct method: it ignores the work the service centres do for each other.", 1: "This applies the percentages to the service centres' own costs, not to their totals from the equations.", 3: "This is the step-down method with Maintenance cleared first, which ignores the work Stores does for Maintenance." },
      why: "Totals: Maintenance $70,000 and Stores $40,000 (M = 60,000 + 0.25S, S = 26,000 + 0.2M). Casting receives 60% x 70,000 + 30% x 40,000 = 42,000 + 12,000 = $54,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c3-03", o: "c1c3", type: "num", marks: 2, diff: 2,
      stem: "Pennant Mills reapportions its service cost centres by the direct method. How much service centre overhead in total is reapportioned to Spinning, to the nearest $?",
      table: { caption: "Pennant Mills: overheads and work done", head: ["", "Spinning", "Weaving", "Boiler house", "Canteen"], rows: [["Overheads after apportionment ($)", "120,000", "95,000", "87,000", "12,000"], ["Work done by Boiler house", "40%", "40%", "–", "20%"], ["Work done by Canteen", "30%", "60%", "10%", "–"]] },
      answer: { value: 47500, dp: 0, unit: "$" },
      steps: [
        "The direct method ignores work between service centres, so use only the production shares.",
        "Boiler house: Spinning 40 ÷ (40 + 40) = 1/2, so 87,000 x 1/2 = $43,500.",
        "Canteen: Spinning 30 ÷ (30 + 60) = 1/3, so 12,000 x 1/3 = $4,000.",
        "Total to Spinning = 43,500 + 4,000 = $47,500."
      ],
      why: "Under the direct method each service centre's cost goes only to production centres, with the production percentages scaled up to add to 100%.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c3-04", o: "c1c3", type: "mc", marks: 2, diff: 3,
      stem: "Pennant Mills uses the step-down method, clearing the Boiler house first because it does more work for the Canteen than the Canteen does for it. How much service centre overhead in total reaches Weaving?",
      table: { caption: "Pennant Mills: overheads and work done", head: ["", "Spinning", "Weaving", "Boiler house", "Canteen"], rows: [["Overheads after apportionment ($)", "120,000", "95,000", "87,000", "12,000"], ["Work done by Boiler house", "40%", "40%", "–", "20%"], ["Work done by Canteen", "30%", "60%", "10%", "–"]] },
      options: ["$54,400", "$51,500", "$52,440", "$54,000"],
      answer: 0,
      wrong: { 1: "This is the direct method, which ignores the Boiler house's work for the Canteen.", 2: "This shares the Canteen's new total at its full 60% instead of scaling the production shares to 30:60, so part of its cost is lost.", 3: "This is the reciprocal method, which also counts the Canteen's work for the Boiler house." },
      why: "Boiler house $87,000: 40% ($34,800) each to Spinning and Weaving, 20% ($17,400) to Canteen. Canteen now $29,400, shared 30:60, so Weaving gets $19,600. Weaving total = 34,800 + 19,600 = $54,400.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c3-05", o: "c1c3", type: "mc", marks: 2, diff: 1,
      stem: "Which method of reapportioning service cost centre costs ignores entirely the work that service cost centres do for each other?",
      options: ["Direct method", "Step-down method", "Reciprocal method, by equations", "Reciprocal method, by repeated distribution"],
      answer: 0,
      wrong: { 1: "Step-down counts the work done by the first service centre for the second, so it recognises some inter-service work.", 2: "The algebraic reciprocal method counts inter-service work in full.", 3: "Repeated distribution is a form of the reciprocal method and counts inter-service work in full." },
      why: "The direct method shares each service centre's cost between production centres only, as if service centres did no work for each other.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c3-06", o: "c1c3", type: "mc", marks: 2, diff: 2,
      stem: "Holbeck Foundry will use the reciprocal method. M is Maintenance's total overhead and S is Stores' total overhead. Which pair of equations should it solve?",
      table: { caption: "Holbeck Foundry: overheads and work done", head: ["", "Casting", "Finishing", "Maintenance", "Stores"], rows: [["Overheads after apportionment ($)", "210,000", "145,000", "60,000", "26,000"], ["Work done by Maintenance", "60%", "20%", "–", "20%"], ["Work done by Stores", "30%", "45%", "25%", "–"]] },
      options: ["M = 60,000 + 0.20S and S = 26,000 + 0.25M", "M = 60,000 + 0.25S and S = 26,000 + 0.20M", "M = 60,000 + 0.60S and S = 26,000 + 0.30M", "M = 60,000 − 0.25S and S = 26,000 − 0.20M"],
      answer: 1,
      wrong: { 0: "The shares are swapped: Maintenance receives 25% of Stores' work, and Stores receives 20% of Maintenance's.", 2: "These are the shares going to Casting, not the work each service centre does for the other.", 3: "A service centre's total is its own cost plus the share it receives, so the share is added, not taken away." },
      why: "Each total is its own cost plus its share of the other's total: Stores does 25% of its work for Maintenance, and Maintenance does 20% of its work for Stores.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c3-07", o: "c1c3", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about reapportioning service cost centre costs true or false?",
      rows: ["Under the reciprocal method, production centres receive in total the service centres' own costs", "Under the direct method, work by one service centre for another is ignored", "Repeated distribution gives a different result from the algebraic reciprocal method", "Under the step-down method, the order in which service centres are cleared cannot change the result"],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Reapportionment only moves cost, so production receives the service centres' own costs in total. The direct method ignores inter-service work. Repeated distribution and algebra are two routes to the same reciprocal answer. In step-down the order does change the split.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c3-08", o: "c1c3", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are suitable bases for reapportioning service cost centre costs to production cost centres?",
      options: [
        "Floor area of the maintenance workshop",
        "Hours of maintenance work done for each centre",
        "Sales value of each department's output",
        "Number of stores requisitions from each centre",
        "Number of units sold by the business"
      ],
      answer: [1, 3],
      wrong: { 0: "The workshop's own floor area says nothing about which centres it serves; it bears on the workshop's share of rent.", 2: "Sales value reflects prices, not the service each department receives.", 4: "Units sold are a business-wide figure and do not show which centres use the service." },
      why: "A reapportionment basis should measure the service each centre receives: maintenance hours for maintenance, and requisitions for the stores.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c3-09", o: "c1c3", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: Service cost centre costs are reapportioned so that units carry all production overhead. 2: The reciprocal method can split the total between production centres differently from the direct method. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also true: counting inter-service work changes how much each production centre receives.", 1: "Statement 1 is also true: overhead is absorbed only from production centres, so service costs must reach them.", 3: "Both statements are true." },
      why: "Only production centres absorb overhead, so service costs must be moved there. The total moved is the same under every method, but the split between production centres differs.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c3-10", o: "c1c3", type: "num", marks: 2, diff: 3,
      stem: "Pennant Mills uses the reciprocal method. What is the total overhead of the Spinning department after reapportionment, to the nearest $?",
      table: { caption: "Pennant Mills: overheads and work done", head: ["", "Spinning", "Weaving", "Boiler house", "Canteen"], rows: [["Overheads after apportionment ($)", "120,000", "95,000", "87,000", "12,000"], ["Work done by Boiler house", "40%", "40%", "–", "20%"], ["Work done by Canteen", "30%", "60%", "10%", "–"]] },
      answer: { value: 165000, dp: 0, unit: "$" },
      steps: [
        "Let B be the Boiler house total and C the Canteen total: B = 87,000 + 0.1C and C = 12,000 + 0.2B.",
        "B = 87,000 + 0.1(12,000 + 0.2B) = 88,200 + 0.02B, so 0.98B = 88,200 and B = $90,000.",
        "C = 12,000 + 0.2 x 90,000 = $30,000.",
        "Spinning receives 40% x 90,000 + 30% x 30,000 = 36,000 + 9,000 = $45,000.",
        "Spinning total = 120,000 + 45,000 = $165,000."
      ],
      why: "The reciprocal method finds each service centre's total including the other's work, then shares the totals by the percentages. Spinning's own $120,000 is added to give its final overhead.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c3-11", o: "c1c3", type: "mc", marks: 2, diff: 2,
      stem: "Under the step-down method, which service cost centre is usually reapportioned first?",
      options: ["The one with the smaller overhead total", "The one doing the most work for production", "The one doing the most work for the other service centre", "The one whose costs were apportioned last"],
      answer: 2,
      wrong: { 0: "Size of overhead is not the usual test; the aim is to capture as much inter-service work as possible.", 1: "Work for production centres is shared out under every method; the order matters because of work for other service centres.", 3: "The order in which costs were apportioned has no bearing on the step-down order." },
      why: "Clearing first the service centre that does most work for the other captures the larger part of inter-service work, since work flowing back to a centre already cleared is ignored.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c3-12", o: "c1c3", type: "match", marks: 2, diff: 2,
      stem: "Which method of reapportionment does each description fit?",
      rows: ["Ignores work service centres do for each other", "Clears service centres one at a time, ignoring work done for centres already cleared", "Passes costs back and forth until the amounts left are tiny", "Solves simultaneous equations for each service centre's total"],
      cols: ["Direct method", "Step-down method", "Reciprocal method"],
      answer: [0, 1, 2, 2],
      why: "The direct method ignores inter-service work; step-down counts it one way only; repeated distribution and simultaneous equations are both ways of applying the reciprocal method, which counts it in full.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c3-13", o: "c1c3", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following statements about the reciprocal method is NOT true?",
      options: ["It fully recognises work between service centres", "It shares each service centre's own cost, not its total", "It can be carried out by repeated distribution", "Production centres together receive the service centres' own costs"],
      answer: 1,
      wrong: { 0: "This is true: that is the point of the reciprocal method.", 2: "This is true: repeated distribution reaches the same answer as the equations.", 3: "This is true: in total the production centres receive exactly the service centres' own costs, as under every method." },
      why: "Under the reciprocal method the percentages are applied to each service centre's total, its own cost plus its share of the other centre, found from the equations or by repeated distribution.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c3-14", o: "c1c3", type: "num", marks: 2, diff: 3,
      stem: "Ravenscar Metals has two service cost centres that serve each other. Using the reciprocal method, what is the total overhead of Stores, including its share of Quality control, to the nearest $?",
      table: { caption: "Ravenscar Metals: overheads and work done", head: ["", "Pressing", "Painting", "Quality control", "Stores"], rows: [["Overheads after apportionment ($)", "160,000", "118,000", "52,000", "28,000"], ["Work done by Quality control", "60%", "20%", "–", "20%"], ["Work done by Stores", "30%", "50%", "20%", "–"]] },
      answer: { value: 40000, dp: 0, unit: "$" },
      steps: [
        "Let Q be Quality control's total and S Stores' total: Q = 52,000 + 0.2S and S = 28,000 + 0.2Q.",
        "S = 28,000 + 0.2(52,000 + 0.2S) = 38,400 + 0.04S.",
        "0.96S = 38,400, so S = $40,000.",
        "Check: Q = 52,000 + 0.2 x 40,000 = $60,000, and S = 28,000 + 0.2 x 60,000 = $40,000."
      ],
      why: "Stores' total is its own $28,000 plus 20% of Quality control's total, which in turn includes 20% of Stores. Solving the two equations together gives $40,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c3-15", o: "c1c3", type: "mc", marks: 2, diff: 3,
      stem: "Using the reciprocal method, how much service centre overhead in total is reapportioned to Painting at Ravenscar Metals?",
      table: { caption: "Ravenscar Metals: overheads and work done", head: ["", "Pressing", "Painting", "Quality control", "Stores"], rows: [["Overheads after apportionment ($)", "160,000", "118,000", "52,000", "28,000"], ["Work done by Quality control", "60%", "20%", "–", "20%"], ["Work done by Stores", "30%", "50%", "20%", "–"]] },
      options: ["$32,000", "$30,500", "$24,400", "$34,400"],
      answer: 0,
      wrong: { 1: "This is the direct method, which ignores the work the service centres do for each other.", 2: "This applies the percentages to the service centres' own costs instead of their totals.", 3: "This is the step-down method with Quality control cleared first." },
      why: "Totals: Quality control $60,000 and Stores $40,000. Painting receives 20% x 60,000 + 50% x 40,000 = 12,000 + 20,000 = $32,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c4-01", o: "c1c4", type: "num", marks: 2, diff: 1,
      stem: "The Pressing department of Calder Pressings is highly automated and absorbs overhead on machine hours. What is its overhead absorption rate per machine hour, to two decimal places?",
      table: { caption: "Calder Pressings: Pressing department", head: ["", "Budget", "Actual"], rows: [["Production overheads ($)", "312,000", "318,500"], ["Machine hours", "24,000", "25,000"], ["Direct labour hours", "6,000", "6,100"]] },
      answer: { value: 13, dp: 2, unit: "$" },
      steps: [
        "OAR = budgeted overheads ÷ budgeted machine hours.",
        "312,000 ÷ 24,000 = $13.00 per machine hour."
      ],
      why: "An absorption rate is set in advance from budgeted figures, here on machine hours because machines do most of the work. Actual figures are used later to find under- or over-absorption.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c4-02", o: "c1c4", type: "mc", marks: 2, diff: 2,
      stem: "Finishing at Elsdon Furniture is a labour-intensive department. What overhead absorption rate should it use?",
      table: { caption: "Elsdon Furniture: Finishing department", head: ["", "Budget", "Actual"], rows: [["Production overheads ($)", "145,600", "151,000"], ["Direct labour hours", "18,200", "19,000"], ["Machine hours", "2,600", "2,750"]] },
      options: ["$7.95 per labour hour", "$56.00 per machine hour", "$7.66 per labour hour", "$8.00 per labour hour"],
      answer: 3,
      wrong: { 0: "This uses actual overheads and actual hours; the rate is set in advance from the budget.", 1: "Machine hours suit a machine-intensive department; Finishing relies on labour.", 2: "This divides budgeted overheads by actual hours, mixing budget and actual." },
      why: "In a labour-intensive department overheads are absorbed on budgeted direct labour hours: $145,600 ÷ 18,200 = $8.00 per hour.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c4-03", o: "c1c4", type: "mc", marks: 2, diff: 1,
      stem: "Sasha manages the Packing department of Ferncliff Teas, where 30 staff wrap gift boxes by hand, helped by two small sealing machines. Several different products pass through. Which basis should Packing use to absorb its overheads?",
      options: ["A rate per unit packed", "Direct labour hours", "Machine hours", "A percentage of direct materials cost"],
      answer: 1,
      wrong: { 0: "A rate per unit suits a single identical product; several products taking different times pass through Packing.", 2: "The two small machines do little of the work, so machine hours would not reflect the overheads.", 3: "Material cost depends on the tea and boxes, not on the time spent packing." },
      why: "Where people do most of the work, time spent by labour drives the overheads, so a direct labour hour rate charges them most fairly.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c4-04", o: "c1c4", type: "num", marks: 2, diff: 2,
      stem: "Job 47 at Drayton Engineering takes 6 machine hours in Machining, which absorbs overhead at $22 per machine hour, and 14 direct labour hours in Assembly, which absorbs overhead at $9.50 per direct labour hour. How much production overhead does Job 47 absorb, to the nearest $?",
      answer: { value: 265, dp: 0, unit: "$" },
      steps: [
        "Machining: 6 machine hours x $22 = $132.",
        "Assembly: 14 labour hours x $9.50 = $133.",
        "Total overhead absorbed = 132 + 133 = $265."
      ],
      why: "A job absorbs overhead in each production cost centre it passes through, at that centre's rate times the job's use of the centre's basis.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c4-05", o: "c1c4", type: "mc", marks: 2, diff: 2,
      stem: "Burnside Print absorbs production overhead as a percentage of direct labour cost. Job 88 uses direct materials of $1,500 and direct labour of $1,200. How much overhead does Job 88 absorb?",
      table: { caption: "Burnside Print: budget for the year", head: ["Item", "$"], rows: [["Production overheads", "210,000"], ["Direct labour cost", "350,000"], ["Direct materials cost", "420,000"]] },
      options: ["$900", "$2,000", "$750", "$720"],
      answer: 3,
      wrong: { 0: "This applies the 60% rate to the job's materials instead of its labour cost.", 1: "This inverts the rate (labour cost ÷ overheads = 166.7%).", 2: "This uses a percentage of materials cost (50%) instead of labour cost." },
      why: "Rate = 210,000 ÷ 350,000 = 60% of direct labour cost. Job 88 absorbs 60% x $1,200 = $720.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c4-06", o: "c1c4", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about choosing an absorption basis are correct?",
      options: [
        "A blanket rate is fairest when products use departments very differently",
        "A time-based rate suits overheads that build up with time",
        "A percentage of labour cost is unaffected by differing pay rates",
        "A rate per unit suits a factory making only one product",
        "Machine hours suit a department where most work is done by hand"
      ],
      answer: [1, 3],
      wrong: { 0: "Where products use departments differently, departmental rates are fairer; a blanket rate averages the differences away.", 2: "A percentage of labour cost charges more overhead to higher-paid work even when it takes the same time.", 4: "Where work is done by hand, labour hours reflect the overheads better." },
      why: "Most overheads, such as rent and supervision, build up with time, so hour-based rates suit them. With one identical product every unit uses the same resources, so a rate per unit is fair.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c4-07", o: "c1c4", type: "num", marks: 2, diff: 2,
      stem: "Hexham Fittings uses one blanket rate per direct labour hour for its whole factory. Product Z takes 1 labour hour in Department A and 3 labour hours in Department B. How much overhead does a unit of Product Z absorb, to two decimal places?",
      table: { caption: "Hexham Fittings: budget for the year", head: ["", "Department A", "Department B"], rows: [["Production overheads ($)", "300,000", "150,000"], ["Machine hours", "20,000", "5,000"], ["Direct labour hours", "10,000", "50,000"]] },
      answer: { value: 30, dp: 2, unit: "$" },
      steps: [
        "Total overheads = 300,000 + 150,000 = $450,000.",
        "Total labour hours = 10,000 + 50,000 = 60,000.",
        "Blanket rate = 450,000 ÷ 60,000 = $7.50 per labour hour.",
        "Product Z takes 1 + 3 = 4 labour hours, so it absorbs 4 x 7.50 = $30.00."
      ],
      why: "A blanket rate divides the factory's total budgeted overhead by its total budgeted activity and ignores which department the time is spent in.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c4-08", o: "c1c4", type: "mc", marks: 2, diff: 3,
      stem: "Hexham Fittings switches to departmental rates: Department A absorbs on machine hours and Department B on direct labour hours. Product Z takes 3 machine hours and 1 labour hour in A, and 0.5 machine hours and 3 labour hours in B. How much overhead does a unit of Z now absorb?",
      table: { caption: "Hexham Fittings: budget for the year", head: ["", "Department A", "Department B"], rows: [["Production overheads ($)", "300,000", "150,000"], ["Machine hours", "20,000", "5,000"], ["Direct labour hours", "10,000", "50,000"]] },
      options: ["$54.00", "$39.00", "$60.00", "$30.00"],
      answer: 0,
      wrong: { 1: "This charges Department A on labour hours ($30 x 1 hour) instead of machine hours.", 2: "This charges Department B on machine hours ($30 x 0.5 hours) instead of labour hours.", 3: "This is the blanket rate, which ignores how heavily Z uses the costly machines in A." },
      why: "A: 300,000 ÷ 20,000 = $15 per machine hour x 3 = $45. B: 150,000 ÷ 50,000 = $3 per labour hour x 3 = $9. Total = $54.00.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c4-09", o: "c1c4", type: "match", marks: 2, diff: 1,
      stem: "Which absorption basis best suits each production cost centre?",
      rows: ["A robotic welding line run by two supervisors", "Hand finishing by forty craft workers on varied products", "A bottling plant filling one identical bottle all year"],
      cols: ["Machine hours", "Direct labour hours", "Rate per unit"],
      answer: [0, 1, 2],
      why: "Machine time drives overheads in an automated centre and labour time in a manual one. With one identical product every unit uses the same resources, so a rate per unit is fair.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c4-10", o: "c1c4", type: "mc", marks: 2, diff: 1,
      stem: "An overhead absorption rate is calculated as budgeted overheads divided by ________. Which words correctly complete this sentence?",
      options: ["actual overheads", "the actual level of activity", "budgeted sales revenue", "the budgeted level of activity"],
      answer: 3,
      wrong: { 0: "Dividing one overhead figure by another gives a ratio, not a rate per hour or unit.", 1: "Actual activity is not known in advance; it is used to work out the overhead absorbed.", 2: "Sales revenue is not a measure of production activity." },
      why: "The rate is predetermined: budgeted overheads ÷ budgeted activity, such as hours or units, so it can be used during the period.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c4-11", o: "c1c4", type: "num", marks: 2, diff: 2,
      stem: "Tarrant Joinery absorbs production overhead as a percentage of prime cost. Budgeted overheads are $96,000 and budgeted prime cost is $240,000. Job 12 uses direct materials of $800 and direct labour of $700. What is the full production cost of Job 12, to the nearest $?",
      answer: { value: 2100, dp: 0, unit: "$" },
      steps: [
        "Rate = 96,000 ÷ 240,000 = 40% of prime cost.",
        "Prime cost of Job 12 = 800 + 700 = $1,500.",
        "Overhead absorbed = 40% x 1,500 = $600.",
        "Full production cost = 1,500 + 600 = $2,100."
      ],
      why: "With a prime cost basis the rate is budgeted overheads as a percentage of budgeted prime cost, applied to each job's prime cost and added to it.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c4-12", o: "c1c4", type: "mc", marks: 2, diff: 2,
      stem: "A unit of Product R uses direct materials of $18 and 2 direct labour hours at $11 an hour, and takes 1.5 machine hours. Production overhead is absorbed at $14 per machine hour. What is the full production cost of one unit?",
      options: ["$68", "$61", "$40", "$54"],
      answer: 1,
      wrong: { 0: "This absorbs overhead on the 2 labour hours instead of the 1.5 machine hours.", 2: "This is prime cost only; production overhead is left out.", 3: "This absorbs a single $14 per unit instead of $14 for each of the 1.5 machine hours." },
      why: "Prime cost = 18 + (2 x 11) = $40. Overhead = 1.5 x $14 = $21. Full production cost = $61.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c4-13", o: "c1c4", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about overhead absorption rates true or false?",
      rows: ["A machine hour rate charges more overhead to products using more machine time", "The rate is updated each month to match actual overheads", "Departmental rates are usually fairer than a blanket rate when products use departments differently", "A rate per unit suits a factory making several different products"],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "A machine hour rate follows machine time. The rate is set in advance and kept; differences become under- or over-absorption. Departmental rates reflect each product's path. A rate per unit ignores how long different products take.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c4-14", o: "c1c4", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: A percentage of direct labour cost charges more overhead to work by higher-paid staff, even if it takes the same time. 2: A machine hour rate is the best basis in every production cost centre. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: in a labour-intensive centre a labour hour rate is better.", 2: "Statement 2 is false, so both cannot be correct.", 3: "Statement 1 is true: the overhead follows the pay rate, not the time taken." },
      why: "A labour cost basis links overhead to pay rates rather than time, a known weakness. The best basis depends on what drives each centre's overheads, so no one basis suits every centre.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c4-15", o: "c1c4", type: "num", marks: 2, diff: 2,
      stem: "Harrow Moulding sets its overhead absorption rate at $18 per machine hour from budgeted production overheads of $243,000. How many machine hours were budgeted? Give a whole number.",
      answer: { value: 13500, dp: 0, unit: "hours" },
      steps: [
        "OAR = budgeted overheads ÷ budgeted machine hours, so budgeted hours = budgeted overheads ÷ OAR.",
        "243,000 ÷ 18 = 13,500 machine hours."
      ],
      why: "Rearranging the rate formula gives the budgeted level of activity: budgeted overheads divided by the rate.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c5-01", o: "c1c5", type: "mc", marks: 2, diff: 1,
      stem: "Which journal entry records the production overhead absorbed into work done in the period?",
      options: ["Debit production overhead control; credit work in progress control", "Debit work in progress control; credit production overhead control", "Debit work in progress control; credit bank", "Debit finished goods control; credit production overhead control"],
      answer: 1,
      wrong: { 0: "This is the wrong way round: absorbed overhead is added to the cost of work, so work in progress is debited.", 2: "Absorption is an internal transfer of cost; no cash is paid.", 3: "Overhead is absorbed into work as it is done; it reaches finished goods later, when units are completed." },
      why: "Absorbed overhead becomes part of the cost of production, so work in progress control is debited and production overhead control credited with OAR x actual activity.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c5-02", o: "c1c5", type: "mc", marks: 2, diff: 1,
      stem: "Gorsey Mills analyses its payroll and finds $14,600 of indirect labour, mostly supervisors and maintenance staff. Which journal entry records it?",
      options: ["Debit work in progress control; credit wages control", "Debit wages control; credit production overhead control", "Debit statement of profit or loss; credit wages control", "Debit production overhead control; credit wages control"],
      answer: 3,
      wrong: { 0: "This is the entry for direct labour; indirect labour cannot be traced to work and goes to overheads.", 1: "This is the wrong way round: the overhead account is debited with the cost incurred.", 2: "Indirect production labour is a production overhead, absorbed into units, not written off as a period cost." },
      why: "Gross pay is collected in the wages control account and then analysed: direct labour to work in progress and indirect labour to production overhead control.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c5-03", o: "c1c5", type: "mc", marks: 2, diff: 2,
      stem: "At the year end, the production overhead control account of Ashworth Ltd shows that overheads were under-absorbed by $3,800. Which entry clears the balance?",
      options: ["Debit statement of profit or loss; credit production overhead control", "Debit production overhead control; credit statement of profit or loss", "Debit work in progress control; credit production overhead control", "Debit production overhead control; credit work in progress control"],
      answer: 0,
      wrong: { 1: "This is the entry for over-absorbed overhead, which increases profit.", 2: "The shortfall is not added back to the cost of units; it is written off in the period.", 3: "This would take cost out of work in progress, the opposite of what under-absorption needs." },
      why: "Under-absorption leaves a debit balance: actual overheads exceeded those absorbed. Crediting the account clears it, and the debit to profit or loss (through an under-/over-absorbed account) charges the extra cost against profit.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c5-04", o: "c1c5", type: "num", marks: 2, diff: 2,
      stem: "Kirkby Castings absorbs production overhead at $11.50 per machine hour, and 7,200 machine hours were worked in the period. Its production overheads incurred are below. What is the amount of the under- or over-absorption, to the nearest $? Give its size only, not its direction.",
      table: { caption: "Kirkby Castings: production overheads incurred", head: ["Item", "$"], rows: [["Indirect materials", "14,500"], ["Indirect labour", "38,200"], ["Factory rent", "22,000"], ["Depreciation of machinery", "9,300"]] },
      answer: { value: 1200, dp: 0, unit: "$" },
      steps: [
        "Overheads incurred (debits) = 14,500 + 38,200 + 22,000 + 9,300 = $84,000.",
        "Overheads absorbed (credit) = 7,200 x $11.50 = $82,800.",
        "Difference = 84,000 − 82,800 = $1,200.",
        "Incurred exceeds absorbed, so $1,200 is under-absorbed."
      ],
      why: "The control account is debited with overheads incurred and credited with OAR x actual hours. The $1,200 debit balance left is under-absorbed overhead, charged to profit or loss.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c5-05", o: "c1c5", type: "mc", marks: 2, diff: 2,
      stem: "Lynton Glass budgeted 5,000 direct labour hours and absorbs overhead at $11 per direct labour hour. In the period 5,400 hours were worked and the overheads below were incurred. What balance is left on the production overhead control account?",
      table: { caption: "Lynton Glass: production overheads incurred", head: ["Item", "$"], rows: [["Indirect materials", "6,800"], ["Indirect wages", "19,400"], ["Other factory expenses", "31,600"]] },
      options: ["$1,600 under-absorbed", "$1,600 over-absorbed", "$8,400 over-absorbed", "$2,800 under-absorbed"],
      answer: 1,
      wrong: { 0: "The size is right but the direction is wrong: absorbed overhead exceeds overhead incurred.", 2: "This leaves the indirect materials out of the overheads incurred.", 3: "This absorbs overhead on the 5,000 budgeted hours instead of the 5,400 hours worked." },
      why: "Incurred = 6,800 + 19,400 + 31,600 = $57,800. Absorbed = 5,400 x $11 = $59,400. Absorbed exceeds incurred, leaving a credit balance of $1,600: over-absorbed.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c5-06", o: "c1c5", type: "match", marks: 2, diff: 1,
      stem: "On which side of the production overhead control account is each of the following entered?",
      rows: ["Indirect materials issued to production", "Overheads absorbed into work in progress", "Transfer of over-absorbed overhead to profit or loss", "Factory rent paid"],
      cols: ["Debit", "Credit"],
      answer: [0, 1, 0, 0],
      why: "Overheads incurred, such as indirect materials and rent, are debits. Absorbed overhead is credited. Over-absorption leaves a credit balance, which is cleared by a debit, with the credit going to profit or loss.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c5-07", o: "c1c5", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are debited to the work in progress control account?",
      options: [
        "Direct materials issued to production",
        "Administration overheads incurred",
        "Indirect labour of the factory",
        "Production overheads absorbed",
        "Under-absorbed production overhead"
      ],
      answer: [0, 3],
      wrong: { 1: "Administration overheads are period costs, written off to profit or loss, not part of work in progress.", 2: "Indirect labour is debited to production overhead control and reaches work only through the absorption rate.", 4: "Under-absorbed overhead is charged to profit or loss in the period, not to work in progress." },
      why: "Work in progress holds the cost of production: direct materials, direct labour, direct expenses and production overhead absorbed at the predetermined rate.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c5-08", o: "c1c5", type: "num", marks: 2, diff: 1,
      stem: "Morven Plastics budgeted 6,000 machine hours and set an overhead absorption rate of $14 per machine hour. In the period 6,350 machine hours were worked. What amount is debited to work in progress control for production overhead, to the nearest $?",
      answer: { value: 88900, dp: 0, unit: "$" },
      steps: [
        "Overhead absorbed = OAR x actual activity.",
        "6,350 x $14 = $88,900."
      ],
      why: "Work in progress is charged with overhead absorbed, the predetermined rate times the hours actually worked, not the budgeted hours or the overheads actually incurred.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c5-09", o: "c1c5", type: "mc", marks: 2, diff: 2,
      stem: "Thornbury Ltd budgeted production overheads of $118,000. In the year it absorbed $120,000 of production overhead into work in progress and then transferred $4,500 of over-absorbed overhead to profit or loss. What were the production overheads actually incurred?",
      options: ["$124,500", "$120,000", "$115,500", "$118,000"],
      answer: 2,
      wrong: { 0: "This adds the over-absorption; over-absorbed means less was incurred than absorbed.", 1: "This is the overhead absorbed, which exceeded the amount incurred.", 3: "This is the budget, which does not affect the ledger balance." },
      why: "Over-absorption means absorbed exceeded incurred, so incurred = absorbed − over-absorption = 120,000 − 4,500 = $115,500.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c5-10", o: "c1c5", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about recording production overheads true or false?",
      rows: ["Administration overheads are debited to work in progress control", "A debit balance on production overhead control at the period end means overheads were under-absorbed", "Transferring over-absorbed overhead increases the profit for the period", "Overhead absorbed is based on the overheads actually incurred"],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Administration overheads are period costs. A debit balance means incurred exceeded absorbed: under-absorbed. Over-absorbed overhead reduces costs, so it adds to profit. Absorbed overhead is OAR x actual activity, not actual spending.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c5-11", o: "c1c5", type: "mc", marks: 2, diff: 2,
      stem: "Over-absorbed production overhead is cleared by debiting ________ and crediting ________. Which words correctly complete this sentence?",
      options: ["the statement of profit or loss; production overhead control", "work in progress control; production overhead control", "production overhead control; the statement of profit or loss", "production overhead control; work in progress control"],
      answer: 2,
      wrong: { 0: "This is the entry for under-absorbed overhead, which reduces profit.", 1: "This is the entry for absorbing overhead into work, made during the period.", 3: "The excess is not taken back out of work in progress; it is credited to profit or loss for the period." },
      why: "Over-absorption leaves a credit balance on the control account, so it is cleared with a debit there. The credit to profit or loss reduces costs, since too much overhead was charged to units.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c5-12", o: "c1c5", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. 1: Production overheads absorbed are debited to the production overhead control account. 2: Depreciation of factory machinery is debited to the production overhead control account. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false: absorbed overhead is credited to production overhead control and debited to work in progress.", 2: "Statement 1 is false, so both cannot be correct.", 3: "Statement 2 is true: factory depreciation is an overhead incurred, debited to the control account." },
      why: "The control account is debited with overheads incurred, such as factory depreciation, and credited with overheads absorbed into work in progress.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c5-13", o: "c1c5", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following would NOT be debited to the production overhead control account?",
      options: ["Wages of factory supervisors", "Power bills for the factory", "Wages of machine operators working on products", "Materials for repairing factory machines"],
      answer: 2,
      wrong: { 0: "Supervisors' pay cannot be traced to units, so it is indirect labour, a production overhead.", 1: "Factory power is shared by all output, so it is a production overhead.", 3: "Repair materials are indirect materials, a production overhead." },
      why: "Operators working directly on products earn direct wages, debited to work in progress control. The other items are indirect production costs, debited to production overhead control.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c5-14", o: "c1c5", type: "num", marks: 2, diff: 3,
      stem: "The production overhead control account of Pelham Ltd for the year is below. How much production overhead was absorbed into work in progress, to the nearest $?",
      table: { caption: "Pelham Ltd: production overhead control account", head: ["Entry", "Debit ($)", "Credit ($)"], rows: [["Indirect materials", "18,700", ""], ["Indirect labour", "41,300", ""], ["Other factory expenses", "36,400", ""], ["Work in progress control", "", "?"], ["Under-absorbed overhead to profit or loss", "", "2,950"]] },
      answer: { value: 93450, dp: 0, unit: "$" },
      steps: [
        "Total debits (overheads incurred) = 18,700 + 41,300 + 36,400 = $96,400.",
        "The credits must equal the debits once the account is cleared.",
        "Absorbed = 96,400 − 2,950 = $93,450."
      ],
      why: "Under-absorption is the part of overheads incurred that was not absorbed, so absorbed overhead is the overheads incurred less the under-absorbed amount.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c5-15", o: "c1c5", type: "mc", marks: 2, diff: 2,
      stem: "Before adjusting for overheads, Rushden Ltd's cost of sales, valued with absorbed overhead, is $412,000. Production overhead was under-absorbed by $6,500. What is the adjusted cost of sales?",
      options: ["$418,500", "$405,500", "$412,000", "$425,000"],
      answer: 0,
      wrong: { 1: "This deducts the under-absorption; it should be added, since too little overhead was charged.", 2: "This leaves out the adjustment; the under-absorbed amount must be charged in the period.", 3: "This adds the under-absorption twice." },
      why: "Under-absorbed overhead is extra cost not yet charged to units, so it is added to cost of sales: 412,000 + 6,500 = $418,500. This reduces profit by $6,500.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c6-01", o: "c1c6", type: "num", marks: 2, diff: 1,
      stem: "Alnwick Fabrics budgeted production overheads of $360,000 and 24,000 direct labour hours. It actually worked 25,500 hours and spent $370,000 on production overheads. What is the amount of the under- or over-absorption, to the nearest $? Give its size only, not its direction.",
      answer: { value: 12500, dp: 0, unit: "$" },
      steps: [
        "OAR = 360,000 ÷ 24,000 = $15 per labour hour.",
        "Absorbed = 25,500 x $15 = $382,500.",
        "Absorbed − actual = 382,500 − 370,000 = $12,500.",
        "Absorbed exceeds actual, so $12,500 is over-absorbed."
      ],
      why: "Absorbed overhead is the predetermined rate times actual hours. Comparing it with actual overheads gives the under- or over-absorption; here more was absorbed than spent.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c6-02", o: "c1c6", type: "mc", marks: 2, diff: 2,
      stem: "Bamburgh Ltd budgeted production overheads of $198,000 and 11,000 machine hours. It actually worked 10,400 machine hours and spent $191,500 on production overheads. What was the under- or over-absorption?",
      options: ["$4,300 over-absorbed", "$4,300 under-absorbed", "$6,500 over-absorbed", "$10,800 under-absorbed"],
      answer: 1,
      wrong: { 0: "The size is right, but actual overheads exceed the amount absorbed, so it is under-absorbed.", 2: "This compares budgeted with actual overheads, ignoring the fall in hours worked.", 3: "This counts only the 600 fewer hours at $18 and ignores the lower spending." },
      why: "OAR = 198,000 ÷ 11,000 = $18. Absorbed = 10,400 x 18 = $187,200. Actual $191,500 exceeds absorbed by $4,300: under-absorbed.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c6-03", o: "c1c6", type: "match", marks: 2, diff: 2,
      stem: "A business absorbs overhead on machine hours. In each situation, taken on its own, are overheads under-absorbed or over-absorbed?",
      rows: ["Overheads spent as budgeted; more machine hours worked than budgeted", "Overheads spent above budget; machine hours as budgeted", "Overheads spent below budget; machine hours as budgeted", "Overheads spent as budgeted; fewer machine hours worked than budgeted"],
      cols: ["Under-absorbed", "Over-absorbed"],
      answer: [1, 0, 1, 0],
      why: "More hours than budgeted absorb more than the budget, and spending below budget leaves less to cover: both over-absorb. Overspending, or fewer hours than budgeted, leaves overhead under-absorbed.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c6-04", o: "c1c6", type: "num", marks: 2, diff: 2,
      stem: "Craster Ltd absorbs production overhead at $12 per direct labour hour. In the period it worked 9,800 hours and overheads were under-absorbed by $3,400. What were the actual production overheads, to the nearest $?",
      answer: { value: 121000, dp: 0, unit: "$" },
      steps: [
        "Absorbed = 9,800 x $12 = $117,600.",
        "Under-absorbed means actual overheads exceeded absorbed.",
        "Actual = 117,600 + 3,400 = $121,000."
      ],
      why: "Under-absorbed overhead is the amount by which actual overheads exceed overhead absorbed, so actual is absorbed plus the under-absorption.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c6-05", o: "c1c6", type: "mc", marks: 2, diff: 3,
      stem: "Dunstan Ltd budgeted production overheads of $156,000. It actually worked 12,600 machine hours and spent $162,000, and overheads were over-absorbed by $1,800. How many machine hours were budgeted?",
      options: ["12,600", "12,462", "12,000", "12,270"],
      answer: 2,
      wrong: { 0: "These are the actual hours, not the budgeted hours.", 1: "This divides actual overheads, instead of budgeted overheads, by the rate.", 3: "This treats the $1,800 as under-absorbed, taking it off actual overheads to find absorbed." },
      why: "Absorbed = 162,000 + 1,800 = $163,800. OAR = 163,800 ÷ 12,600 = $13. Budgeted hours = 156,000 ÷ 13 = 12,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c6-06", o: "c1c6", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following could cause production overheads to be under-absorbed?",
      options: [
        "Overhead spending above budget",
        "More machine hours worked than budgeted",
        "Fewer machine hours worked than budgeted",
        "Overhead spending below budget",
        "A rise in the selling price of the product"
      ],
      answer: [0, 2],
      wrong: { 1: "More hours than budgeted absorb more overhead, which tends to over-absorb.", 3: "Spending below budget leaves less to cover, which tends to over-absorb.", 4: "Selling prices do not affect either overheads incurred or overhead absorbed." },
      why: "Under-absorption arises when actual overheads exceed the overhead absorbed: either spending is higher than budgeted, or fewer hours are worked, so less is absorbed at the set rate.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c6-07", o: "c1c6", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about under- and over-absorbed overhead true or false?",
      rows: ["Under-absorbed overhead is added to cost, reducing profit", "Over-absorbed overhead shows that overheads were overspent", "Under- or over-absorption arises because the rate is set from budgeted figures", "A business with over-absorbed overhead must have worked more hours than budgeted"],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Under-absorption is an extra charge against profit. Over-absorption comes from spending below budget, activity above budget, or both, so neither overspending nor extra hours is certain. Budgeted rates rarely match actual results exactly.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c6-08", o: "c1c6", type: "num", marks: 2, diff: 2,
      stem: "Tilbury Presswork budgeted production overheads of $420,000 and 30,000 machine hours. It actually worked 31,200 machine hours and spent $431,000. What is the amount of the under- or over-absorption, to the nearest $? Give its size only, not its direction.",
      answer: { value: 5800, dp: 0, unit: "$" },
      steps: [
        "OAR = 420,000 ÷ 30,000 = $14 per machine hour.",
        "Absorbed = 31,200 x $14 = $436,800.",
        "Absorbed − actual = 436,800 − 431,000 = $5,800.",
        "Absorbed exceeds actual, so $5,800 is over-absorbed."
      ],
      why: "Overhead absorbed at the set rate on actual hours is compared with actual overheads. Extra hours absorbed more than the overspending, leaving $5,800 over-absorbed.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c6-09", o: "c1c6", type: "mc", marks: 2, diff: 3,
      stem: "Halton Ltd budgeted production overheads of $250,000 and 20,000 machine hours. It actually worked 21,000 hours and spent $258,000, and overhead was over-absorbed. Which statement explains the result?",
      options: ["Extra hours absorbed more than the overspending cost", "Spending was below budget and hours above budget", "Spending was above budget and hours below budget", "Fewer hours than budgeted outweighed lower spending"],
      answer: 0,
      wrong: { 1: "Spending was $8,000 above the $250,000 budget, not below it.", 2: "Hours were 1,000 above budget, not below it.", 3: "Hours were above budget and spending was higher, not lower." },
      why: "OAR = 250,000 ÷ 20,000 = $12.50. Overspending of $8,000 tended to under-absorb, but 1,000 extra hours at $12.50 absorbed $12,500 more than budgeted. Net: $4,500 over-absorbed.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c6-10", o: "c1c6", type: "mc", marks: 2, diff: 1,
      stem: "Overhead absorbed is the predetermined overhead absorption rate multiplied by the ________ level of activity. Which word correctly completes this sentence?",
      options: ["budgeted", "normal", "actual", "maximum"],
      answer: 2,
      wrong: { 0: "The budgeted level is used to set the rate, not to work out the overhead absorbed.", 1: "Normal activity may be used to set a rate, but absorption follows the work actually done.", 3: "Maximum capacity is not the activity achieved in the period." },
      why: "Overhead is charged to units as work is done, so absorbed overhead is the set rate times the hours or units actually worked.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c6-11", o: "c1c6", type: "mc", marks: 2, diff: 2,
      stem: "Hepburn Ltd's draft profit for the month, with production overhead charged at the absorbed amount, is $84,000. Production overhead was under-absorbed by $7,500. What is the profit for the month after the adjustment?",
      options: ["$91,500", "$84,000", "$69,000", "$76,500"],
      answer: 3,
      wrong: { 0: "This adds the under-absorption to profit; it is an extra cost, so it reduces profit.", 1: "This leaves out the adjustment, but under-absorbed overhead must be charged in the period.", 2: "This deducts the under-absorption twice." },
      why: "Too little overhead was charged during the month, so the $7,500 shortfall is charged against profit: 84,000 − 7,500 = $76,500.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c6-12", o: "c1c6", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following, taken on its own, is NOT a cause of over-absorbed overhead?",
      options: ["Overhead spending below budget", "More machine hours worked than budgeted", "A budgeted activity level set below the level achieved", "Overhead spending above budget"],
      answer: 3,
      wrong: { 0: "Spending below budget leaves absorbed overhead above actual, so it over-absorbs.", 1: "Extra hours absorb more than the budgeted overhead, so they over-absorb.", 2: "A low budgeted activity means actual activity is higher, so more is absorbed: over-absorption." },
      why: "Overspending makes actual overheads larger than those absorbed, which causes under-absorption, not over-absorption.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c6-13", o: "c1c6", type: "mc", marks: 2, diff: 2,
      stem: "Lara, the management accountant at Felton Ltd, notes large over-absorbed overhead month after month, with overheads spent as budgeted. What does this most likely show?",
      options: ["Products are costed below their true cost", "The rate was set too high for the activity achieved", "Profit is being reduced by the adjustments", "Actual overheads exceed the overheads absorbed"],
      answer: 1,
      wrong: { 0: "Over-absorption means too much overhead is charged to units, so products are costed above their true cost.", 2: "Over-absorbed overhead is credited to profit or loss, so it increases profit.", 3: "That describes under-absorption." },
      why: "With spending on budget, repeated over-absorption means more hours are worked than budgeted, so the rate based on the lower budget is too high and overstates product costs. The rate should be revised.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c6-14", o: "c1c6", type: "num", marks: 2, diff: 3,
      stem: "Embleton Ltd worked 8,500 machine hours and spent $97,000 on production overheads. Overheads were under-absorbed by $3,500. What was the overhead absorption rate per machine hour, to two decimal places?",
      answer: { value: 11, dp: 2, unit: "$" },
      steps: [
        "Under-absorbed means absorbed was less than actual.",
        "Absorbed = 97,000 − 3,500 = $93,500.",
        "OAR = 93,500 ÷ 8,500 = $11.00 per machine hour."
      ],
      why: "Absorbed overhead equals the rate times actual hours, so the rate is the absorbed overhead divided by actual hours. Absorbed is actual overhead less the under-absorption.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c6-15", o: "c1c6", type: "mc", marks: 2, diff: 3,
      stem: "Rothbury Ltd has two production departments with the results below. What is the net under- or over-absorption for the factory?",
      table: { caption: "Rothbury Ltd: results for the period", head: ["", "Machining", "Assembly"], rows: [["Absorption rate", "$20 per machine hour", "$8 per labour hour"], ["Actual hours worked", "3,100", "5,500"], ["Actual overheads ($)", "64,000", "41,000"]] },
      options: ["$5,000 over-absorbed", "$1,000 under-absorbed", "$1,000 over-absorbed", "$5,000 under-absorbed"],
      answer: 2,
      wrong: { 0: "This adds the two amounts as if both were over-absorbed; Machining is under-absorbed.", 1: "The size is right but the direction is wrong: the factory absorbed more than it spent.", 3: "This adds the two amounts as if both were under-absorbed; Assembly is over-absorbed." },
      why: "Machining: 3,100 x 20 = $62,000 absorbed against $64,000 spent, $2,000 under. Assembly: 5,500 x 8 = $44,000 against $41,000, $3,000 over. Net: $1,000 over-absorbed.",
      rev: ["solve", "fact"]
    },
    {
      id: "c1c5-16", o: "c1c5", type: "num", marks: 2, diff: 2,
      stem: "Wexcombe Ltd absorbs production overhead at a predetermined $14 per machine hour. At the year end its under- and over-absorbed overhead account shows a credit entry of $5,600, the balance transferred from the production overhead control account. Actual production overhead for the year was $327,600. How many machine hours were worked? Give your answer to the nearest hour.",
      answer: {"value":23800,"dp":0,"unit":"hours"},
      steps: [
        "A credit in the under- and over-absorbed account is over-absorbed overhead.",
        "Overhead absorbed = actual $327,600 + over-absorbed $5,600 = $333,200.",
        "Hours worked = $333,200 / $14 = 23,800 hours."
      ],
      why: "Over-absorbed overhead is credited to the under- and over-absorbed account (and on to profit). Absorbed overhead = OAR x actual hours, so dividing absorbed overhead by the OAR gives the hours.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c5-17", o: "c1c5", type: "mc", marks: 2, diff: 2,
      stem: "Ruthin Ltd's production overhead control account for March is shown below. Which of the following correctly describes the $3,600 balance?",
      table: {"caption":"Ruthin Ltd: production overhead control, March ($)","head":["Debit","$","Credit","$"],"rows":[["Indirect materials","12,000","Work in progress","56,400"],["Indirect labour","30,000","Profit or loss","3,600"],["Factory expenses","18,000","",""],["Total","60,000","Total","60,000"]]},
      options: ["Over-absorbed; a debit to work in progress","Over-absorbed; a credit in profit or loss","Under-absorbed; a credit in profit or loss","Under-absorbed; a debit in profit or loss"],
      answer: 3,
      wrong: {"0":"Nothing more goes to work in progress; it took absorbed overhead only.","1":"The transfer sits on the credit side of this account, but that is because actual overhead ($60,000) exceeded absorbed ($56,400).","2":"Under-absorbed overhead is an extra cost, so it is debited to profit or loss."},
      why: "Actual overhead $60,000 less absorbed $56,400 leaves $3,600 under-absorbed. It is credited to the control account to clear it and debited to profit or loss, lowering profit.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c5-18", o: "c1c5", type: "num", marks: 2, diff: 2,
      stem: "Tenby Ltd absorbs production overhead at $9 per labour hour, and 15,200 labour hours were worked in the year. Its under- and over-absorbed overhead account shows a debit entry of $2,880 transferred from the production overhead control account. What was Tenby's actual production overhead for the year? Give your answer to the nearest $.",
      answer: {"value":139680,"dp":0,"unit":"$"},
      steps: [
        "Overhead absorbed = 15,200 x $9 = $136,800.",
        "A debit in the under- and over-absorbed account is under-absorbed overhead.",
        "Actual overhead = $136,800 + $2,880 = $139,680."
      ],
      why: "Under-absorbed overhead means actual overhead exceeded the amount absorbed, so actual = absorbed + under-absorbed.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: []
};
