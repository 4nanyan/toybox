// ACCA MA part C3: Cost accounting methods. Original content (see acca/tools/FORMAT.md).
(window.ACCA_MA_DATA = window.ACCA_MA_DATA || {}).c3 = {
  lessons: {
    c3a: {
      cap: "Job and batch costing",
      tldr: "Job costing costs one-off work done to a customer's order; batch costing treats a group of identical items as one cost unit.",
      icon: "factory",
      points: [
        { h: "Specific order costing", t: "Job and batch costing are both **specific order costing**: costs are collected for a separately identifiable piece of work, not averaged over a period's continuous output as in process costing." },
        { h: "What a job is", t: "A **job** is a customer order or task done to the customer's **own specification**, usually short, and kept **separately identifiable** as it moves through the workshop. The job is the **cost unit**." },
        { h: "Where job costing fits", t: "One-off or made-to-order work: building and repairs, car servicing, bespoke furniture or machinery, a special print order. Service firms use it too: each client assignment of an accountant or architect is a job." },
        { h: "Pricing a job", t: "Each job differs, so there is no list price. The firm **estimates the job's cost** and adds profit to quote a price, then compares actual costs with the estimate when the job is done." },
        { h: "What a batch is", t: "A **batch** is a group of **identical items** made together that keeps its identity through production. The batch is the cost unit; **cost per item = batch cost ÷ units in the batch**." },
        { h: "Where batch costing fits", t: "Items made in runs rather than one at a time: shoes and clothing by size and style, components, bakery goods, printed books, medicines. Each run is set up, made and costed as one." },
        { h: "Setup costs", t: "Getting machines ready for a run (**setup**) costs the same whatever the batch size, so it is charged to the batch. **Bigger batches** spread it over more items and lower the cost per item." },
        { h: "A form of job costing", t: "A batch is costed exactly like a job, then its cost is divided by its units. The difference is the cost unit: one unique order, or a group of identical items." }
      ],
      visual: {
        kind: "compare", title: "Job costing and batch costing",
        cols: ["Job costing", "Batch costing"],
        rows: [
          { h: "Cost unit", cells: ["One customer order or task", "A group of identical items"] },
          { h: "Output", cells: ["Unique, to the customer's specification", "Identical items made in one run"] },
          { h: "Cost per item", cells: ["The whole job's cost", "Batch cost ÷ units in the batch"] },
          { h: "Examples", cells: ["Repairs, bespoke furniture, audits", "Shoes, components, bread, books"] },
          { h: "Record", cells: ["A job cost card per job", "A batch cost card per batch"] }
        ]
      },
      terms: [
        { t: "Job", d: "A customer order or task, done to the customer's own requirements, that is costed as a separate unit." },
        { t: "Batch", d: "A group of identical items made together that keeps its identity through production and is costed as one unit." },
        { t: "Cost unit", d: "The unit of product or service to which costs are charged, such as a job, a batch or a litre." },
        { t: "Specific order costing", d: "Costing for separately identifiable work: job, batch and contract costing." },
        { t: "Setup cost", d: "The cost of getting machines and staff ready to make a batch, fixed for each batch whatever its size." },
        { t: "Job cost card", d: "The record of the costs charged to one job, also called a job cost sheet." }
      ],
      example: {
        scenario: "Harbour Joinery makes one-off oak staircases to each customer's plans. It also makes window frames for a builders' merchant in runs of 200 identical frames.",
        steps: [
          "Each staircase is unique, made to a customer's plan and identifiable throughout: a job.",
          "Each staircase gets its own job cost card, and its price is quoted from an estimate.",
          "Each run of 200 frames is a group of identical items made together: a batch.",
          "The run's materials, labour, setup and overhead go on one batch cost card.",
          "Cost per frame = the batch's total cost ÷ 200."
        ],
        answer: "Harbour Joinery uses job costing for staircases and batch costing for window frames."
      },
      traps: [
        { wrong: "Batch costing costs each item separately.", right: "The batch is costed as one; the cost per item is the batch cost shared over its units." },
        { wrong: "Job costing is only for factories.", right: "Service firms use it too: each client assignment is a job." },
        { wrong: "Process and batch costing are the same.", right: "A batch is a separate run that keeps its identity; process output is a continuous flow costed per period." },
        { wrong: "Batch size does not change the cost per item.", right: "Setup cost is fixed per batch, so larger batches carry less of it per item." }
      ],
      check: {
        q: "A garage repairs a customer's car after an accident. Which costing method fits the repair?",
        options: ["Batch costing", "Job costing", "Process costing"],
        answer: 1,
        why: "Each repair is a separate order done to one customer's needs and costed on its own: a job."
      }
    },
    c3b: {
      cap: "Costing a job",
      tldr: "A job cost card adds materials, labour, expenses and absorbed overhead; a batch's cost is shared over its good units.",
      icon: "coins",
      points: [
        { h: "The job cost card", t: "Each job has a **job cost card** (job cost sheet) under its job number. Costs are posted to it as work goes on; until the job is finished, its costs to date are **work in progress**." },
        { h: "Direct materials", t: "Charged from **materials requisition notes** at the stores issue price. Unused materials sent back are recorded on a **materials returned note** and taken off the job's cost." },
        { h: "Direct labour", t: "Hours worked on each job are recorded on **job cards or time sheets** and costed at the labour rate. **Clock cards** record attendance only. Idle time is not charged to jobs." },
        { h: "Overtime and rework", t: "**Overtime premium** is production overhead, unless the **customer asked** for the overtime: then it is charged to that job. Rework the customer caused is charged to the job; normal rework sits in overhead." },
        { h: "Production overhead", t: "Absorbed at a **predetermined rate** (budgeted overhead ÷ budgeted activity), such as $ per labour or machine hour, times the job's **actual** hours. Actual overheads are not charged to jobs." },
        { h: "Building up the cost", t: "Prime cost (materials, labour, direct expenses) + production overhead = **production cost**. Add **non-production overhead** (administration, selling and distribution), often a % of production cost, for **total cost**." },
        { h: "From cost to price", t: "**Mark-up** is profit as a % of **cost**: price = cost × (1 + mark-up). **Margin** is profit as a % of **price**: price = cost ÷ (1 − margin). A 25% mark-up equals a 20% margin." },
        { h: "Batches", t: "A batch is costed like a job, including its **setup cost**. **Cost per unit = total batch cost ÷ units in the batch**. If some rejects are **expected** and worthless, divide by the **good** units." }
      ],
      visual: {
        kind: "flow", title: "Building up a job's cost and price",
        steps: [
          { h: "Prime cost", t: "Direct materials, direct labour and direct expenses of the job" },
          { h: "Production overhead", t: "The job's hours × the predetermined absorption rate" },
          { h: "Production cost", t: "Prime cost plus absorbed production overhead" },
          { h: "Non-production overhead", t: "Administration, selling and distribution, often a % of production cost" },
          { h: "Total cost", t: "Production cost plus non-production overhead" },
          { h: "Price", t: "Total cost plus profit, as a mark-up on cost or a margin on price" }
        ]
      },
      terms: [
        { t: "Materials requisition note", d: "The document that authorises materials to be issued from stores and charges them to a job." },
        { t: "Job card", d: "A record of the time an employee spends on a job, used to charge labour to it." },
        { t: "Overtime premium", d: "The extra paid above the basic rate for overtime hours, such as the half in time and a half." },
        { t: "Predetermined absorption rate", d: "Budgeted production overhead ÷ budgeted activity, used to charge overhead to jobs as work is done." },
        { t: "Mark-up", d: "Profit expressed as a percentage of cost." },
        { t: "Margin", d: "Profit expressed as a percentage of selling price." },
        { t: "Work in progress", d: "The costs to date of jobs that are not yet finished." }
      ],
      example: {
        scenario: "Fenwick Signs is pricing Job 214: direct materials $1,250 and 30 direct labour hours at $18. Production overhead is absorbed at $11 per labour hour, administration overhead is 10% of production cost, and the mark-up is 20% of total cost.",
        steps: [
          "Direct materials = $1,250.",
          "Direct labour = 30 × $18 = $540, so prime cost = $1,790.",
          "Production overhead = 30 × $11 = $330.",
          "Production cost = $1,790 + $330 = $2,120.",
          "Administration overhead = 10% × $2,120 = $212, so total cost = $2,332.",
          "Mark-up = 20% × $2,332 = $466.40, so price = $2,798.40."
        ],
        answer: "Fenwick quotes $2,798.40 for Job 214, which recovers its full cost and earns a 20% mark-up."
      },
      traps: [
        { wrong: "Charge jobs with actual overheads.", right: "Jobs absorb overhead at the predetermined rate × their actual hours." },
        { wrong: "Overtime premium always goes on the job.", right: "Only when the customer asked for the overtime; otherwise it is production overhead." },
        { wrong: "Mark-up and margin are the same.", right: "Mark-up is on cost, margin on price: a 20% margin needs cost ÷ 0.8, not cost × 1.2." },
        { wrong: "Divide batch cost by units started.", right: "When rejects are expected and have no value, divide by good units, so the good units carry their cost." },
        { wrong: "Finished jobs are work in progress until paid.", right: "Only unfinished jobs are work in progress; finished, undelivered jobs are finished goods." }
      ],
      check: {
        q: "A job's total cost is $800 and the firm adds a 25% mark-up. What price does it quote?",
        options: ["$1,066.67", "$1,000.00", "$200.00"],
        answer: 1,
        why: "Mark-up is on cost: $800 × 1.25 = $1,000. $1,066.67 would give a 25% margin on price; $200 is the profit alone."
      }
    },
    c3c: {
      cap: "Process costing",
      tldr: "Process costing collects a period's costs for each process and averages them over identical output that flows from process to process.",
      icon: "arrows",
      points: [
        { h: "What it is", t: "**Process costing** suits **continuous production** of **identical units** passing through one or more processes. Units cannot be told apart, so costs are collected **by process** for a period, not by unit." },
        { h: "Where it fits", t: "Oil refining, chemicals, paint, cement, paper, food and drink, detergents: high volumes of **homogeneous** output in a continuous flow, often made for stock rather than to a customer's order." },
        { h: "Average cost per unit", t: "With no losses and no part-finished units, **cost per unit = total process costs for the period ÷ units of output**. Every unit carries the same average cost." },
        { h: "The process account", t: "One account per process. **Debit**: units and cost of materials, labour and overhead put in. **Credit**: units and cost of output passed on. Units balance as well as money." },
        { h: "Output becomes input", t: "Process 1's output, at its **full cost**, is transferred to Process 2 as input material. Process 2 adds its own materials and conversion costs. The last process transfers to **finished goods**." },
        { h: "Conversion costs", t: "**Labour plus production overhead** is **conversion cost**: the cost of turning materials into output. Overhead is usually absorbed into each process at a predetermined rate." },
        { h: "Compared with job costing", t: "Job costing: unique cost units, each costed on its own. Process costing: identical units in a continuous flow, costed at the period's average. Losses in a process follow in the next lesson." }
      ],
      visual: {
        kind: "flow", title: "Costs flowing through the processes",
        steps: [
          { h: "Process 1", t: "Materials plus conversion costs, ÷ output = cost per unit" },
          { h: "Transfer", t: "Process 1 output, at full cost, enters Process 2 as input" },
          { h: "Process 2", t: "Transferred-in cost plus its own materials and conversion costs" },
          { h: "Finished goods", t: "Final output carries the costs of every earlier process" }
        ]
      },
      terms: [
        { t: "Process costing", d: "Costing for continuous production of identical units, with costs collected for each process and averaged over its output." },
        { t: "Homogeneous output", d: "Units that are identical and cannot be told apart." },
        { t: "Process account", d: "The account for one process, debited with inputs and credited with output, in units and in $." },
        { t: "Conversion cost", d: "Direct labour plus production overhead: the cost of turning materials into output." },
        { t: "Transferred-in cost", d: "The full cost of output received from an earlier process, treated as input material by the next one." }
      ],
      example: {
        scenario: "Lindale Paints mixes, then tints, its paint. In May, Mixing put in 6,000 litres of materials costing $9,000, with direct labour of $3,600 and overhead absorbed at 150% of labour. Tinting added pigment of $2,400 and conversion costs of $3,000. There were no losses.",
        steps: [
          "Mixing overhead = 150% × $3,600 = $5,400.",
          "Mixing costs = $9,000 + $3,600 + $5,400 = $18,000.",
          "Mixing cost per litre = $18,000 ÷ 6,000 = $3.00; the $18,000 passes to Tinting.",
          "Tinting costs = $18,000 + $2,400 + $3,000 = $23,400.",
          "Finished cost per litre = $23,400 ÷ 6,000 = $3.90."
        ],
        answer: "Each litre of finished paint costs $3.90, including $3.00 brought in from Mixing."
      },
      traps: [
        { wrong: "Each unit gets its own cost card.", right: "Units are identical; costs are collected per process and averaged." },
        { wrong: "Process 2's unit cost uses only its own costs.", right: "It includes the full cost transferred in from Process 1." },
        { wrong: "Process costing is for one-stage production only.", right: "Most products pass through a chain of processes, each with its own account." },
        { wrong: "Output is valued at selling price.", right: "Output and unsold stock are valued at cost: the average cost per unit." }
      ],
      check: {
        q: "Which business is most likely to use process costing?",
        options: ["A wedding photographer", "A kitchen fitter", "A sugar refinery"],
        answer: 2,
        why: "A sugar refinery makes large volumes of identical output in a continuous flow, which is what process costing is for."
      }
    },
    c3d: {
      cap: "Losses in process",
      tldr: "Normal loss is expected and valued at scrap; abnormal loss or gain is valued at the cost per expected unit and goes to profit or loss.",
      icon: "warning",
      points: [
        { h: "Normal loss", t: "The loss a process is **expected** to have (evaporation, trimmings, testing), set as a % of **input**. It is part of the cost of making good output, so good units absorb its cost." },
        { h: "Abnormal loss and gain", t: "**Expected output = input − normal loss.** If actual output is **lower**, the shortfall is an **abnormal loss**; if it is **higher**, the excess is an **abnormal gain**." },
        { h: "Cost per expected unit", t: "**(Total process costs − scrap value of normal loss) ÷ (input − normal loss units)**. Good output, abnormal loss and abnormal gain are all valued at this one rate." },
        { h: "Normal loss in the account", t: "Credited to the process account at its **scrap value** (nil if it has none) and debited to the **scrap account**. It is never valued at full cost." },
        { h: "Abnormal loss", t: "**Credited** to the process account at the cost per expected unit and debited to an **abnormal loss account**. Its scrap value is credited there, and the **net** is charged to profit or loss." },
        { h: "Abnormal gain", t: "**Debited** to the process account at the cost per expected unit and credited to an **abnormal gain account**. The scrap value forgone is debited there; the **net** gain goes to profit or loss." },
        { h: "The scrap account", t: "Debited with the scrap value of normal and abnormal loss, credited with the scrap value of any abnormal gain. The balance is the **cash** from scrap actually sold." },
        { h: "Why value it this way", t: "Good output should carry only what an **efficient** process costs. Abnormal losses and gains are **controllable**, so they are shown separately in profit or loss, not hidden in unit costs." }
      ],
      visual: {
        kind: "compare", title: "Three kinds of process loss",
        cols: ["Normal loss", "Abnormal loss", "Abnormal gain"],
        rows: [
          { h: "What it is", cells: ["The loss the process is expected to have", "Actual loss above normal loss", "Actual loss below normal loss"] },
          { h: "Value", cells: ["Scrap value, or nil", "Cost per expected unit", "Cost per expected unit"] },
          { h: "Process account", cells: ["Credit", "Credit", "Debit"] },
          { h: "Ends up in", cells: ["Scrap account; cost borne by good units", "Profit or loss, net of scrap value", "Profit or loss, net of scrap forgone"] }
        ]
      },
      terms: [
        { t: "Normal loss", d: "The loss expected in a process under efficient working, usually a percentage of input." },
        { t: "Abnormal loss", d: "The amount by which actual loss is more than normal loss." },
        { t: "Abnormal gain", d: "The amount by which actual loss is less than normal loss." },
        { t: "Expected output", d: "Input units less normal loss units." },
        { t: "Cost per expected unit", d: "Process costs less the scrap value of normal loss, divided by expected output." },
        { t: "Scrap value", d: "What lost units can be sold for; it reduces the cost of the process." }
      ],
      example: {
        scenario: "Aldgate Chemicals put 4,000 kg into a process costing $19,400. Normal loss is 5% of input and is sold as scrap at $2 a kg. Actual output was 3,750 kg.",
        steps: [
          "Normal loss = 5% × 4,000 = 200 kg, scrap value 200 × $2 = $400.",
          "Expected output = 4,000 − 200 = 3,800 kg; actual is 3,750, so abnormal loss = 50 kg.",
          "Cost per expected unit = ($19,400 − $400) ÷ 3,800 = $5.00.",
          "Output = 3,750 × $5.00 = $18,750; abnormal loss = 50 × $5.00 = $250.",
          "Check: $400 + $18,750 + $250 = $19,400, the process costs.",
          "Abnormal loss account: $250 less scrap 50 × $2 = $100, so $150 is charged to profit or loss."
        ],
        answer: "Good output is valued at $18,750 and the inefficiency costs $150 in profit or loss; scrap brings in 250 × $2 = $500."
      },
      traps: [
        { wrong: "Value normal loss at full cost.", right: "Normal loss is valued at scrap value; its cost is spread over good output." },
        { wrong: "Divide costs by actual output.", right: "Divide by expected output (input − normal loss), so abnormal loss or gain does not change the unit cost." },
        { wrong: "An abnormal gain is a credit in the process account.", right: "It is a debit there, balanced by a credit to the abnormal gain account." },
        { wrong: "Abnormal loss goes to profit or loss at full cost.", right: "Its scrap value is set off first: only the net is charged." }
      ],
      check: {
        q: "Normal loss is 10% of 2,000 units put in, and 1,750 good units come out. What has happened?",
        options: ["An abnormal loss of 50 units", "An abnormal gain of 50 units", "An abnormal loss of 250 units"],
        answer: 0,
        why: "Expected output is 2,000 − 200 = 1,800 units. Actual output is 50 fewer, so there is an abnormal loss of 50 units; 250 is the total loss."
      }
    },
    c3e: {
      cap: "Joint and by-products",
      tldr: "One process can yield joint products (all worth a lot) and by-products (worth little); joint costs are shared out at the split-off point.",
      icon: "layers",
      points: [
        { h: "Joint products", t: "Two or more products made by the **same process** from the **same inputs**, each with a **significant sales value**. They cannot be told apart until the **split-off point**." },
        { h: "By-products", t: "A product that comes out of the process **incidentally**, with a **small sales value** compared with the main products, such as sawdust from a sawmill." },
        { h: "Which is which", t: "The test is **relative sales value**, a matter of management judgement. Quantity does not decide it, and a by-product whose value grows can become a joint product." },
        { h: "Joint costs", t: "All costs up to the split-off point. They are shared among joint products only to **value inventory** and **report profit**; any basis is arbitrary, so the shares are no guide to decisions." },
        { h: "Physical units", t: "Share joint costs by **output quantity** (kg, litres) at split-off. Every product gets the **same cost per unit**, so a low-value product can show a loss." },
        { h: "Sales value at split-off", t: "Share joint costs by **units × selling price at the split-off point**. Every product earns the **same profit margin %** if sold at split-off. Use the split-off price, not the final price." },
        { h: "Net realisable value", t: "Where a product has no price at split-off, use **final sales value less further processing costs** as its weight instead." },
        { h: "By-product income", t: "Usual MA treatment: **deduct** the by-product's income (net of any costs after split-off) from the **cost of the process** before sharing joint costs, like scrap. It may instead be shown as other income or added to sales." }
      ],
      visual: {
        kind: "flow", title: "From one process to several products",
        steps: [
          { h: "Common inputs", t: "Materials, labour and overheads go into one process" },
          { h: "Joint process", t: "All costs to here are joint costs" },
          { h: "Split-off point", t: "The products first become separately identifiable" },
          { h: "Main and by-products", t: "Joint products share the joint costs; by-product income reduces them" },
          { h: "Sell or process", t: "Each product is sold as it is or processed further" }
        ]
      },
      terms: [
        { t: "Joint products", d: "Two or more products from the same process and inputs, each with a significant sales value." },
        { t: "By-product", d: "An incidental output of a process whose sales value is small next to that of the main products." },
        { t: "Split-off point", d: "The point in a process where the products become separately identifiable." },
        { t: "Joint costs", d: "The costs of a process incurred before the split-off point, shared by all its products." },
        { t: "Further processing costs", d: "Costs incurred on one product after the split-off point, which belong to that product alone." },
        { t: "Net realisable value", d: "The final sales value of a product less the costs still needed to finish and sell it." }
      ],
      example: {
        scenario: "Kestrel Chemicals spends $55,000 on a process in May. Output: 6,000 litres of P (price at split-off $5) and 4,000 litres of Q ($15), plus 500 litres of by-product R sold for $2 a litre, deducted from process costs.",
        steps: [
          "By-product income: 500 × $2 = $1,000. Net joint costs: 55,000 − 1,000 = $54,000.",
          "Physical units: P gets 6,000 ÷ 10,000 × 54,000 = $32,400; Q gets $21,600.",
          "Sales values at split-off: P 6,000 × $5 = $30,000; Q 4,000 × $15 = $60,000; total $90,000.",
          "Sales value method: P gets 30 ÷ 90 × 54,000 = $18,000; Q gets $36,000.",
          "Profit on physical units: P 30,000 − 32,400 = $2,400 loss. On sales value: P $12,000 and Q $24,000, a 40% margin each."
        ],
        answer: "Total profit is $36,000 either way; only its split between P and Q changes with the method."
      },
      traps: [
        { wrong: "Physical units gives every product the same margin.", right: "It gives the same cost per unit; the sales value method gives the same margin." },
        { wrong: "Use the final selling price for the sales value method.", right: "Use the price at the split-off point; final value less further costs is the NRV method." },
        { wrong: "A by-product takes a share of joint costs.", right: "In MA its income is usually deducted from the process cost, and it takes no share." },
        { wrong: "The output with the smallest quantity is the by-product.", right: "Sales value decides it, not quantity: a small amount of a costly product is a joint product." },
        { wrong: "Apportioned joint costs show which product to drop.", right: "The shares are arbitrary; use them for inventory and profit reporting only." }
      ],
      check: {
        q: "A process gives two outputs that each earn about half of its revenue. What are they?",
        options: ["By-products", "Joint products", "Normal loss"],
        answer: 1,
        why: "Each output has a significant sales value, so both are joint products. A by-product earns little compared with the main products."
      }
    },
    c3f: {
      cap: "Process further?",
      tldr: "Process a joint product further only if the extra revenue beats the extra costs; the joint costs stay the same either way.",
      icon: "scale",
      points: [
        { h: "The choice", t: "At the split-off point a joint product can often be **sold as it is** or **processed further** into a product that sells for more. The question is which leaves the business with more profit." },
        { h: "Incremental revenue", t: "Final sales value **less** the sales value at split-off. The split-off revenue is the **opportunity cost** of processing further: it is given up." },
        { h: "Incremental costs", t: "Only costs that **arise because of** further processing: extra materials, labour, variable overheads and any **specific fixed costs**, such as a supervisor hired only for it." },
        { h: "The rule", t: "**Process further** if incremental revenue exceeds incremental costs; **sell at split-off** if it does not." },
        { h: "Joint costs are irrelevant", t: "Joint costs are incurred whatever is decided about any one product, so they and the way they are apportioned never change the decision." },
        { h: "Absorbed overheads", t: "General overheads absorbed into further processing that would be paid anyway are **not relevant**. Count only the cash costs that change." },
        { h: "Losses in processing", t: "If some input is lost in further processing, the final revenue is on the **output after the loss**, while the costs are usually on the **input**." },
        { h: "Beyond the numbers", t: "Check capacity, demand for the finished product, the risk of a lower final price, and any effect on customers who buy at split-off." }
      ],
      visual: {
        kind: "compare", title: "Sell at split-off or process further",
        cols: ["Sell at split-off", "Process further"],
        rows: [
          { h: "Revenue", cells: ["Split-off price × units", "Final price × units after any loss"] },
          { h: "Extra costs", cells: ["None", "Costs that arise only if processed"] },
          { h: "Joint costs", cells: ["Incurred in full", "Incurred in full: no difference"] },
          { h: "Choose it if", cells: ["Extra costs exceed extra revenue", "Extra revenue exceeds extra costs"] }
        ]
      },
      terms: [
        { t: "Incremental revenue", d: "The extra revenue from processing further: final sales value less the sales value at split-off." },
        { t: "Incremental cost", d: "A cost that arises only because the product is processed further." },
        { t: "Opportunity cost", d: "The benefit given up by choosing one option over another, here the revenue from selling at split-off." },
        { t: "Specific fixed cost", d: "A fixed cost incurred only if an option is chosen, and so relevant to it." },
        { t: "Relevant cost", d: "A future cash cost that changes as a result of the decision." }
      ],
      example: {
        scenario: "Kestrel Chemicals can sell 4,000 litres of Q at $15 a litre at split-off, or refine it into Q-plus at $22 a litre. Refining costs $5 a litre plus $10,000 for a specialist hired only for it. Q's share of joint costs is $36,000.",
        steps: [
          "Incremental revenue: 4,000 × (22 − 15) = $28,000.",
          "Incremental costs: 4,000 × 5 = $20,000, plus $10,000 specific fixed = $30,000.",
          "Net effect of refining: 28,000 − 30,000 = $2,000 less profit.",
          "The $36,000 of joint costs is paid either way, so it is left out."
        ],
        answer: "Sell Q at the split-off point: refining would cut profit by $2,000."
      },
      traps: [
        { wrong: "Deduct the product's share of joint costs.", right: "Joint costs are the same whichever option is chosen, so they are irrelevant." },
        { wrong: "Compare the final price with the further cost alone.", right: "Selling at split-off is given up, so its revenue counts against processing." },
        { wrong: "Leave out fixed costs.", right: "A fixed cost incurred only if the product is processed further is relevant." },
        { wrong: "Count absorbed general overheads.", right: "Overheads paid anyway do not change with the decision; leave them out." }
      ],
      check: {
        q: "In deciding whether to process a joint product further, the joint costs of the common process are:",
        options: ["Relevant, at the share apportioned", "Irrelevant, as they do not change", "Relevant only if apportioned on sales value"],
        answer: 1,
        why: "The joint process runs whatever is decided about one product, so its costs do not change and are irrelevant to the decision."
      }
    },
    c3g: {
      cap: "Service costing",
      tldr: "Services are intangible, used as they are made, perishable and varied, so they are costed per unit of service, not per item made.",
      icon: "people",
      points: [
        { h: "What it is", t: "**Service costing** works out the cost of providing a **service** rather than making goods. It is a form of **continuous** costing: the same service is repeated many times." },
        { h: "Intangibility", t: "A service has **no physical form**: a client cannot touch or store advice, a journey or a lesson." },
        { h: "Simultaneity", t: "A service is usually **produced and consumed at the same time** (also called inseparability), so it cannot be checked before the customer receives it." },
        { h: "Perishability", t: "A service **cannot be stored**. An empty seat on today's train or an unsold hotel room tonight is lost for good, so there is no inventory of output." },
        { h: "Heterogeneity", t: "Each delivery **varies**, depending on who provides it, when and for whom, so it is hard to set a standard." },
        { h: "No ownership passes", t: "The customer gets the **use** of a service, not ownership of anything." },
        { h: "Where it fits", t: "**External services** sold to customers: transport, hotels, hospitals, schools, banks, accountancy firms. **Internal services** inside any organisation: canteen, IT help desk, maintenance, payroll, a vehicle fleet." },
        { h: "Cost structure", t: "Mostly **staff** and **fixed, indirect** costs, little material. Costing internal services lets an organisation charge users, control cost and compare with buying the service outside." }
      ],
      visual: {
        kind: "compare", title: "Four features of services",
        cols: ["What it means", "Effect on costing"],
        rows: [
          { h: "Intangible", cells: ["Nothing physical to hold", "Output is hard to measure"] },
          { h: "Simultaneous", cells: ["Made and used at once", "No inspection before delivery"] },
          { h: "Perishable", cells: ["Cannot be stored", "Idle capacity is lost; no inventory"] },
          { h: "Heterogeneous", cells: ["Each delivery differs", "Standards are hard to set"] }
        ]
      },
      terms: [
        { t: "Service costing", d: "Costing applied to the provision of services, internal or external, rather than to making goods." },
        { t: "Intangibility", d: "The feature of a service of having no physical form." },
        { t: "Simultaneity", d: "The feature of a service of being produced and consumed at the same time; also called inseparability." },
        { t: "Perishability", d: "The feature of a service that it cannot be stored for later use." },
        { t: "Heterogeneity", d: "The feature of a service that it varies each time it is provided." },
        { t: "Internal service", d: "A service one part of an organisation provides to other parts, such as a staff canteen." }
      ],
      example: {
        scenario: "Marlow Coaches runs day trips. Each trip is driven by one of several drivers, and seats not sold by departure stay empty. The firm also runs its own workshop that repairs its coaches.",
        steps: [
          "Intangible: a passenger buys a journey, not a thing.",
          "Simultaneous: the trip is made and used at the same time.",
          "Perishable: an empty seat on today's trip cannot be sold tomorrow.",
          "Heterogeneous: each driver and day gives a slightly different trip.",
          "The workshop is an internal service whose cost can be charged to the coaches it repairs."
        ],
        answer: "Marlow suits service costing, both for its trips and for its own workshop."
      },
      traps: [
        { wrong: "Service costing is only for service companies.", right: "Manufacturers use it too, for internal services such as canteens and maintenance." },
        { wrong: "Unused capacity can be stored for busy days.", right: "Services are perishable: unused capacity is lost." },
        { wrong: "Materials are usually a service's largest cost.", right: "Staff and fixed overheads usually dominate." },
        { wrong: "Simultaneity and perishability mean the same.", right: "Simultaneity is made and used together; perishability is that it cannot be stored." }
      ],
      check: {
        q: "Which of these would use service costing for its main output?",
        options: ["A brick maker", "A parcel courier", "A paint refinery"],
        answer: 1,
        why: "A courier sells a delivery service, which is intangible and perishable. The brick maker and refinery make goods."
      }
    },
    c3h: {
      cap: "Service cost units",
      tldr: "Pick a unit that reflects what drives the service's cost, often a composite like tonne-km, then divide total cost by units provided.",
      icon: "target",
      points: [
        { h: "Cost unit", t: "A **cost unit** is the unit of service that costs are expressed against. It should reflect **what drives cost** and be easy to count." },
        { h: "Simple units", t: "Where one factor drives cost: **per meal** served, **per hour** of a help desk, **per student**, **per call** handled." },
        { h: "Composite units", t: "Where two factors drive cost, multiply them: **tonne-km** (haulage), **passenger-km** (buses, airlines), **patient-day** (hospitals), **occupied room-night** (hotels), **kilowatt-hour** (electricity)." },
        { h: "Counting composite units", t: "Work out each journey or job **separately**, then add: tonnes × km for each trip. Never multiply total tonnes by total km." },
        { h: "Occupancy", t: "Occupied room-nights = rooms × nights open × occupancy %. With mostly fixed costs, **higher occupancy lowers** the cost per occupied unit." },
        { h: "Cost per unit", t: "**Total cost for the period ÷ number of cost units provided in the period.** Collect the costs on a cost sheet: staff, fuel, depreciation, a share of overheads." },
        { h: "Using the figures", t: "Compare periods, branches or outside quotes, set prices and charge internal users. Check like with like: units such as patient-day hide differences in the work each needs." }
      ],
      visual: {
        kind: "flow", title: "Costing a service",
        steps: [
          { h: "Collect costs", t: "Staff, fuel, depreciation and overheads for the period" },
          { h: "Choose the unit", t: "What drives cost: one factor, or two multiplied" },
          { h: "Count units", t: "Each job or trip separately, then add them up" },
          { h: "Divide", t: "Total cost ÷ total units = cost per unit" },
          { h: "Compare and use", t: "Periods, branches, prices and internal charges" }
        ]
      },
      terms: [
        { t: "Cost unit", d: "A unit of product or service to which costs are related." },
        { t: "Composite cost unit", d: "A cost unit made of two measures multiplied, such as tonne-km or passenger-km." },
        { t: "Tonne-km", d: "One tonne carried one kilometre." },
        { t: "Passenger-km", d: "One passenger carried one kilometre." },
        { t: "Occupied room-night", d: "One hotel room occupied for one night." },
        { t: "Patient-day", d: "One patient cared for in hospital for one day." }
      ],
      example: {
        scenario: "Ardley Haulage's lorry made three journeys last week costing $3,840 in total: 8 tonnes over 120 km, 5 tonnes over 200 km and 10 tonnes over 60 km.",
        steps: [
          "Journey 1: 8 × 120 = 960 tonne-km.",
          "Journey 2: 5 × 200 = 1,000 tonne-km.",
          "Journey 3: 10 × 60 = 600 tonne-km.",
          "Total: 960 + 1,000 + 600 = 2,560 tonne-km.",
          "Cost per tonne-km: 3,840 ÷ 2,560 = $1.50.",
          "Not 23 tonnes × 380 km = 8,740: the lorry never carried 23 tonnes over 380 km."
        ],
        answer: "The lorry cost $1.50 per tonne-km last week."
      },
      traps: [
        { wrong: "Total tonnes × total km gives tonne-km.", right: "Multiply for each journey, then add the results." },
        { wrong: "Use rooms available for a hotel's cost per room.", right: "Use rooms occupied; empty rooms earn nothing and their cost falls on the rooms sold." },
        { wrong: "A lower cost per unit always means better control.", right: "Higher volume spreads fixed costs; compare like with like." },
        { wrong: "Every service has one right cost unit.", right: "Choose the one that best fits what drives the cost and what managers need." }
      ],
      check: {
        q: "A staff canteen served 5,000 meals in a month at a total cost of $15,000. What was the cost per meal?",
        options: ["$3.00", "$0.33", "$30.00"],
        answer: 0,
        why: "Cost per unit is total cost ÷ units provided: 15,000 ÷ 5,000 = $3.00 per meal."
      }
    }
  },
  questions: [
    // c3a: job and batch costing, and where each fits
    {
      id: "c3a-01", o: "c3a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following businesses is most likely to use job costing?",
      options: ["A cement works", "A soft drinks bottling plant", "A builder of made-to-order conservatories", "A shoe factory making runs of 500 pairs in one style"],
      answer: 2,
      wrong: { 0: "Cement is made in a continuous flow of identical output, which suits process costing.", 1: "Bottling identical drinks continuously suits process costing.", 3: "Runs of identical shoes are batches, which suits batch costing." },
      why: "Job costing fits work done to each customer's own requirements, with each order kept separate. Every conservatory is designed for one customer, so it is a job.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-02", o: "c3a", type: "mc", marks: 2, diff: 1,
      stem: "Selby Footwear makes school shoes in runs of 400 pairs of one size and style. Each run is set up, made and costed separately. Which costing method fits best?",
      options: ["Job costing", "Batch costing", "Process costing", "Service costing"],
      answer: 1,
      wrong: { 0: "Job costing has a unique order as the cost unit; here the cost unit is a group of identical pairs.", 2: "Process costing averages a period's costs over continuous output; each run here is costed on its own.", 3: "Service costing is for services, not manufactured goods." },
      why: "Each run is a group of identical items that keeps its identity through production, so it is a batch. The cost per pair is the run's cost divided by 400.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-03", o: "c3a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are features of job costing?",
      options: ["Output is a flow of identical units", "Work is done to the customer's own specification", "Costs are averaged over all output of the period", "Each job stays separately identifiable as it is worked on", "Each job normally takes several years to complete"],
      answer: [1, 3],
      wrong: { 0: "Identical units in a continuous flow point to process costing.", 2: "Averaging over a period is process costing; job costing collects costs for each job.", 4: "Jobs are usually short; work lasting years for one customer is contract costing." },
      why: "A job is done to a customer's special requirements and stays identifiable throughout, so its costs can be collected on its own job cost card.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-04", o: "c3a", type: "match", marks: 2, diff: 1,
      stem: "Match each business to the costing method that fits it best.",
      rows: ["A garage repairing accident-damaged cars", "An oil refinery", "A toy maker producing 1,000 identical dolls in each run", "A builder extending a client's house"],
      cols: ["Job costing", "Batch costing", "Process costing"],
      answer: [0, 2, 1, 0],
      why: "Repairs and house extensions are one-off customer orders: jobs. A run of identical dolls is a batch. Refining is a continuous flow of identical output: process costing.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-05", o: "c3a", type: "mc", marks: 2, diff: 1,
      stem: "In batch costing, how is the cost of one item found?",
      options: ["The materials and labour recorded for that item alone", "Total process costs of the period ÷ output of the period", "Total cost of the batch ÷ number of batches made in the year", "Total cost of the batch ÷ number of units in the batch"],
      answer: 3,
      wrong: { 0: "Items in a batch are not costed one by one; they share the batch's cost.", 1: "This is the average cost per unit of process costing.", 2: "Dividing by the number of batches gives an average batch cost, not a cost per item." },
      why: "The batch is the cost unit. Its costs, including setup, are collected on one batch cost card, then divided by the number of units in it.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-06", o: "c3a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements:\n1. An accountancy firm can use job costing, treating each client assignment as a job.\n2. Batch costing treats a group of identical items as the cost unit.\nWhich is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: the batch is the cost unit.", 1: "Statement 1 is also correct: service firms use job costing for separate assignments.", 3: "Both statements are correct." },
      why: "Job costing fits any separately identifiable piece of work, including a client assignment. In batch costing the batch is the cost unit and its cost is shared over its items.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-07", o: "c3a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about job costing true or false?",
      rows: ["Costs are collected on a job cost card for each job", "Production overhead is charged to jobs at a predetermined absorption rate", "Costs are collected for the period and averaged over all jobs", "A price is usually quoted from an estimate of the job's cost"],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "Each job has its own cost card, absorbs overhead at a predetermined rate and is usually priced from an estimate. Averaging a period's costs over output is process costing.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-08", o: "c3a", type: "mc", marks: 2, diff: 1,
      stem: "In batch costing, what is the cost unit?",
      options: ["The batch", "Each single item in the batch", "The production department", "The accounting period"],
      answer: 0,
      wrong: { 1: "An item's cost comes from dividing the batch's cost; the item is not costed on its own.", 2: "A department is a cost centre, not a cost unit.", 3: "A period is the time over which costs are collected, not a cost unit." },
      why: "In batch costing the whole batch of identical items is costed as one unit, like a job. The cost per item is then the batch cost divided by its units.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-09", o: "c3a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following businesses is LEAST likely to use job costing?",
      options: ["A plumber repairing leaks for households", "A sugar refinery", "A garage servicing customers' cars", "A dressmaker making bespoke wedding dresses"],
      answer: 1,
      wrong: { 0: "Each repair is a separate customer order, so job costing fits.", 2: "Each service is a separate job for one customer's car.", 3: "Each bespoke dress is made to one customer's needs: a job." },
      why: "A sugar refinery makes identical output in a continuous flow, which suits process costing. The other three do separate work for each customer.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-10", o: "c3a", type: "mc", marks: 2, diff: 2,
      stem: "Why do firms that use job costing usually estimate a job's cost before work starts?",
      options: ["Because overhead cannot be absorbed once a job ends", "So that actual costs need not be recorded", "To find the period's average cost per unit", "To quote a price for work that has no list price"],
      answer: 3,
      wrong: { 0: "Overhead is absorbed as work is done; the estimate is not needed for that.", 1: "Actual costs are still recorded and compared with the estimate.", 2: "An average cost per unit for the period belongs to process costing." },
      why: "Jobs are made to each customer's needs, so there is no standard price. The firm estimates the cost, adds profit and quotes, then checks actual costs against the estimate.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-11", o: "c3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are features of batch costing?",
      options: ["A batch is a group of identical items made together", "Each item in a batch has its own cost card", "Output loses its identity in a continuous flow", "The batch keeps its identity through production", "Only the first item of a batch carries the setup cost"],
      answer: [0, 3],
      wrong: { 1: "There is one cost card for the whole batch, not one per item.", 2: "Output in a continuous flow describes process costing.", 4: "Setup is a cost of the whole batch and is shared by all its items." },
      why: "A batch is a group of identical items made together that stays identifiable through production, so it can be costed as one unit.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-12", o: "c3a", type: "mc", marks: 2, diff: 2,
      stem: "Kerridge Components makes brackets in batches. Each batch needs a machine setup costing $600, whatever the batch size. What happens to the setup cost per bracket if batches of 2,000 are made instead of 1,000?",
      options: ["It doubles, from $0.30 to $0.60", "It stays at $0.60, as setup is charged per item", "It halves, from $0.60 to $0.30", "It falls to nil, as setup is a period cost"],
      answer: 2,
      wrong: { 0: "This gets the direction wrong: a bigger batch spreads the same setup cost more thinly.", 1: "Setup is fixed per batch, not charged per item.", 3: "Setup is a cost of each batch and is charged to it." },
      why: "Setup is a fixed cost of each batch: $600 ÷ 1,000 = $0.60 per bracket, but $600 ÷ 2,000 = $0.30. Larger batches lower the setup cost per item.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-13", o: "c3a", type: "mc", marks: 2, diff: 1,
      stem: "Job costing is used where work is done ________.\nWhich words correctly complete this sentence?",
      options: ["as a continuous flow of identical units for stock", "to meet a customer's special requirements", "in runs of identical items for stock", "by several processes in a fixed order"],
      answer: 1,
      wrong: { 0: "A continuous flow of identical units calls for process costing.", 2: "Runs of identical items are batches.", 3: "Output passing through processes in turn suits process costing." },
      why: "Job costing applies to separate pieces of work carried out to each customer's own requirements, each costed as its own unit.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-14", o: "c3a", type: "match", marks: 2, diff: 2,
      stem: "Does each feature belong to job costing, batch costing or both?",
      rows: ["The cost unit is a single, unique order or task", "An item's cost is found by dividing by the number of identical items", "Production overhead is absorbed at a predetermined rate"],
      cols: ["Job costing", "Batch costing", "Both"],
      answer: [0, 1, 2],
      why: "A job is one unique order. A batch's cost is divided by its identical units to cost each item. Both methods absorb production overhead at a predetermined rate.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3a-15", o: "c3a", type: "mc", marks: 2, diff: 2,
      stem: "Tomas runs a furniture workshop. He makes one-off dining tables to customers' designs and, for a retailer, runs of 50 identical stools. Which costing methods should he use?",
      options: ["Batch costing for the tables, job costing for the stools", "Process costing for the tables, batch costing for the stools", "Process costing for both", "Job costing for the tables, batch costing for the stools"],
      answer: 3,
      wrong: { 0: "This swaps them: each table is a unique order and each run of stools is a group of identical items.", 1: "One-off tables are not a continuous flow, so process costing does not fit them.", 2: "Neither product is made in a continuous flow of output." },
      why: "Each table is unique and made to a customer's design: a job. Each run of 50 identical stools is costed as a batch.",
      rev: ['solve', 'fact']
    },

    // c3b: job and batch cost records, the cost of a job or batch
    {
      id: "c3b-01", o: "c3b", type: "num", marks: 2, diff: 1,
      stem: "Job 47 at Ravell Engineering used the resources below. What is the production cost of Job 47, to the nearest $?",
      table: { caption: "Ravell Engineering: Job 47", head: ["Item", "Detail"], rows: [["Direct materials", "$1,840"], ["Direct labour", "60 hours at $15 an hour"], ["Production overhead", "Absorbed at $22 per direct labour hour"]] },
      answer: { value: 4060, dp: 0, unit: "$" },
      steps: [
        "Direct materials = $1,840.",
        "Direct labour = 60 × $15 = $900.",
        "Production overhead = 60 × $22 = $1,320.",
        "Production cost = $1,840 + $900 + $1,320 = $4,060."
      ],
      why: "Production cost is prime cost (materials and labour) plus production overhead absorbed at the predetermined rate on the job's hours.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-02", o: "c3b", type: "mc", marks: 2, diff: 2,
      stem: "Pellmont Ltd prices jobs by adding administration overhead of 20% of production cost, then a mark-up of 25% on total cost. What price should it quote for Job 9?",
      table: { caption: "Pellmont Ltd: Job 9", head: ["Item", "Detail"], rows: [["Direct materials", "$2,400"], ["Direct labour", "80 hours at $20 an hour"], ["Production overhead", "Absorbed at $12.50 per direct labour hour"]] },
      options: ["$6,250", "$7,250", "$7,500", "$8,000"],
      answer: 2,
      wrong: { 0: "Leaves out the administration overhead: $5,000 × 1.25.", 1: "Adds the mark-up on production cost ($1,250) rather than on total cost.", 3: "Treats 25% as a margin on price ($6,000 ÷ 0.75) rather than a mark-up on cost." },
      why: "Production cost = $2,400 + $1,600 + $1,000 = $5,000. Administration 20% = $1,000, so total cost = $6,000. Price = $6,000 × 1.25 = $7,500.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-03", o: "c3b", type: "num", marks: 2, diff: 2,
      stem: "The total cost of Job 61 at Brisco Signs is $4,200. Brisco sets prices to give a profit margin of 30% of the selling price. What price should it quote, to the nearest $?",
      answer: { value: 6000, dp: 0, unit: "$" },
      steps: [
        "A 30% margin means cost is 70% of price.",
        "Price = $4,200 ÷ 0.70 = $6,000.",
        "Check: profit = $6,000 − $4,200 = $1,800, which is 30% of $6,000."
      ],
      why: "A margin is profit as a percentage of selling price, so price = cost ÷ (1 − margin). Adding 30% to cost ($5,460) would be a mark-up, not a margin.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-04", o: "c3b", type: "num", marks: 2, diff: 1,
      stem: "Batch B12 of 400 lamp bases at Corrie Ceramics had the costs below. Production overhead is absorbed at $14 per direct labour hour. What is the cost of one lamp base, to two decimal places?",
      table: { caption: "Corrie Ceramics: Batch B12 (400 units)", head: ["Item", "Detail"], rows: [["Direct materials", "$3,200"], ["Direct labour", "50 hours at $18 an hour"], ["Machine setup for the batch", "$500"]] },
      answer: { value: 13.25, dp: 2, unit: "$" },
      steps: [
        "Direct labour = 50 × $18 = $900.",
        "Production overhead = 50 × $14 = $700.",
        "Batch cost = $3,200 + $900 + $500 + $700 = $5,300.",
        "Cost per lamp base = $5,300 ÷ 400 = $13.25."
      ],
      why: "A batch is costed like a job, including its setup cost and absorbed overhead, and the batch cost is then shared equally over the units in it.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-05", o: "c3b", type: "mc", marks: 2, diff: 2,
      stem: "A batch of 250 jackets at Dunmore Garments had the costs below. Production overhead is absorbed at $9 per machine hour. What is the cost of one jacket?",
      table: { caption: "Dunmore Garments: one batch of 250 jackets", head: ["Item", "Detail"], rows: [["Direct materials", "$1,750"], ["Direct labour (40 hours)", "$640"], ["Setup for the batch", "$310"], ["Machine hours", "30"]] },
      options: ["$10.64", "$10.80", "$11.88", "$12.24"],
      answer: 2,
      wrong: { 0: "Leaves out the $310 setup cost, which belongs to the batch.", 1: "Leaves out the production overhead absorbed (30 × $9 = $270).", 3: "Absorbs overhead on the 40 labour hours instead of the 30 machine hours." },
      why: "Overhead = 30 × $9 = $270. Batch cost = $1,750 + $640 + $310 + $270 = $2,970, so each jacket costs $2,970 ÷ 250 = $11.88.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-06", o: "c3b", type: "mc", marks: 2, diff: 3,
      stem: "Job 30 at Wexley Print took 50 direct labour hours, 10 of them overtime worked because the customer asked for early delivery. The basic rate is $16 an hour and overtime is paid at time and a half. What direct labour cost should be charged to Job 30?",
      options: ["$800", "$880", "$1,040", "$1,200"],
      answer: 1,
      wrong: { 0: "Sends the overtime premium to overhead, which is right only when overtime comes from the general workload, not one customer's request.", 2: "Adds the full overtime pay for 10 hours on top of basic pay for all 50, counting their basic pay twice.", 3: "Pays all 50 hours at time and a half; only 10 hours were overtime." },
      why: "Overtime the customer asked for is a direct cost of the job: 50 × $16 = $800 basic plus a premium of 10 × $8 = $80, giving $880.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-07", o: "c3b", type: "match", marks: 2, diff: 1,
      stem: "Which document records each of these costs for a job?",
      rows: ["Materials issued from stores to the job", "Hours an employee spends on the job", "Unused materials sent back from the job to stores"],
      cols: ["Materials requisition note", "Materials returned note", "Job card (time sheet)", "Goods received note"],
      answer: [0, 2, 1],
      why: "A requisition note charges issued materials to a job; a returned note takes unused materials off it; a job card records time spent on it. A goods received note records deliveries from suppliers.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-08", o: "c3b", type: "mc", marks: 2, diff: 2,
      stem: "Halden Joinery had to rework part of Job 77 because the customer changed the design after work had started. How should the cost of the rework be treated?",
      options: ["Charged to Job 77 as a cost of that job", "Included in production overhead absorbed by all jobs", "Written off to profit or loss as an abnormal cost", "Left out of costs, as rework adds no value"],
      answer: 0,
      wrong: { 1: "Normal rework that arises across all jobs goes into overhead; this rework was caused by one customer.", 2: "Abnormal rework caused by the firm's own failures is written off; this came from the customer's change.", 3: "Rework uses real resources, so its cost must be recorded." },
      why: "A cost caused by one customer's request is a cost of that job, so it goes on Job 77's cost card and can be recovered in its price.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-09", o: "c3b", type: "num", marks: 2, diff: 2,
      stem: "For Job 18 at Ashby Tools, direct materials cost $2,000 and direct labour $1,200. Production overhead is absorbed at 150% of direct labour cost, and administration overhead is added at 10% of production cost. What is the total cost of Job 18, to the nearest $?",
      answer: { value: 5500, dp: 0, unit: "$" },
      steps: [
        "Production overhead = 150% × $1,200 = $1,800.",
        "Production cost = $2,000 + $1,200 + $1,800 = $5,000.",
        "Administration overhead = 10% × $5,000 = $500.",
        "Total cost = $5,000 + $500 = $5,500."
      ],
      why: "Production overhead is absorbed on labour cost to reach production cost; non-production overhead is then added as a percentage of production cost to give total cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-10", o: "c3b", type: "mc", marks: 2, diff: 2,
      stem: "Fordham Builders has four jobs at its year end. What is the value of its work in progress?",
      table: { caption: "Fordham Builders: jobs at the year end", head: ["Job", "Costs to date ($)", "Status"], rows: [["J30", 4000, "Finished and delivered"], ["J31", 2600, "Unfinished"], ["J32", 1900, "Unfinished"], ["J33", 3100, "Finished, awaiting delivery"]] },
      options: ["$4,500", "$7,100", "$7,600", "$11,600"],
      answer: 0,
      wrong: { 1: "This is the cost of the finished jobs, J30 and J33.", 2: "Includes J33, which is finished: it is finished goods, not work in progress.", 3: "Adds every job; only unfinished jobs are work in progress." },
      why: "Work in progress is the cost to date of jobs not yet finished: J31 and J32, $2,600 + $1,900 = $4,500.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-11", o: "c3b", type: "num", marks: 2, diff: 1,
      stem: "Batch 7 of 600 bottles of hand cream at Merrow Botanics had the costs below. Production overhead is absorbed at $1.10 per bottle. What is the cost of one bottle, to two decimal places?",
      table: { caption: "Merrow Botanics: Batch 7 (600 bottles)", head: ["Item", "Cost ($)"], rows: [["Direct materials", 1560], ["Direct labour", 720], ["Setup for the batch", 640]] },
      answer: { value: 5.97, dp: 2, unit: "$" },
      steps: [
        "Production overhead = 600 × $1.10 = $660.",
        "Batch cost = $1,560 + $720 + $640 + $660 = $3,580.",
        "Cost per bottle = $3,580 ÷ 600 = $5.9667, or $5.97."
      ],
      why: "All the batch's costs, setup included, are collected first and then shared equally over the 600 bottles in it.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-12", o: "c3b", type: "num", marks: 2, diff: 2,
      stem: "Calder Glass made a batch of 600 vases at a total cost of $6,820. A few cracked vases are expected in every batch and have no value; this batch had 12. What is the cost of each good vase, to two decimal places?",
      answer: { value: 11.6, dp: 2, unit: "$" },
      steps: [
        "Good vases = 600 − 12 = 588.",
        "Cost per good vase = $6,820 ÷ 588 = $11.5986.",
        "Rounded to two decimal places: $11.60."
      ],
      why: "Expected rejects with no value carry no cost, so the whole batch cost is spread over the good units. Dividing by 600 ($11.37) would understate their cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-13", o: "c3b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are added to the production cost of Job 88 on its job cost card?",
      options: ["The actual production overhead of the month, shared over the month's jobs", "Materials issued to Job 88 from stores", "Commission paid to the salesperson who won the order", "Production overhead absorbed on Job 88's hours at the predetermined rate", "The cost of materials sent back to stores from Job 88"],
      answer: [1, 3],
      wrong: { 0: "Jobs absorb overhead at a predetermined rate, not the actual overhead of the month.", 2: "Sales commission is a selling cost, not a production cost.", 4: "Returned materials are taken off the job's cost, not added to it." },
      why: "Production cost on a job card is the materials issued to the job, its direct labour and expenses, and production overhead absorbed at the predetermined rate.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-14", o: "c3b", type: "num", marks: 2, diff: 3,
      stem: "Kinross Fabrication adds 15% of production cost for administration and selling, then a mark-up of 20% on total cost. Using the estimate below, what price should it quote for Job 52, to the nearest $?",
      table: { caption: "Kinross Fabrication: estimate for Job 52", head: ["Item", "Detail"], rows: [["Direct materials", "$860"], ["Direct labour", "24 hours at $17.50 an hour"], ["Production overhead", "Absorbed at $8 per direct labour hour"]] },
      answer: { value: 2031, dp: 0, unit: "$" },
      steps: [
        "Direct labour = 24 × $17.50 = $420.",
        "Production overhead = 24 × $8 = $192.",
        "Production cost = $860 + $420 + $192 = $1,472.",
        "Administration and selling = 15% × $1,472 = $220.80, so total cost = $1,692.80.",
        "Price = $1,692.80 × 1.20 = $2,031.36, or $2,031 to the nearest $."
      ],
      why: "Build up production cost, add non-production overhead to reach total cost, then apply the mark-up to total cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3b-15", o: "c3b", type: "mc", marks: 2, diff: 3,
      stem: "Lowther Engineering absorbs production overhead at a predetermined rate per direct labour hour. Job 64 took 35 labour hours. How much overhead should be absorbed into Job 64?",
      table: { caption: "Lowther Engineering: production overhead for the year", head: ["", "Budget", "Actual"], rows: [["Production overhead", "$180,000", "$196,000"], ["Direct labour hours", "12,000", "12,250"]] },
      options: ["$560.00", "$514.29", "$571.67", "$525.00"],
      answer: 3,
      wrong: { 0: "Uses the actual rate ($196,000 ÷ 12,250 = $16); jobs absorb at the predetermined, budgeted rate.", 1: "Divides budgeted overhead by actual hours, mixing budget and actual.", 2: "Divides actual overhead by budgeted hours, mixing actual and budget." },
      why: "Predetermined rate = budgeted overhead ÷ budgeted hours = $180,000 ÷ 12,000 = $15 an hour. Job 64 absorbs 35 × $15 = $525.",
      rev: ['solve', 'fact']
    },

    // c3c: process costing and where it fits
    {
      id: "c3c-01", o: "c3c", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are features of process costing?",
      options: ["Output is homogeneous: the units are identical", "Each unit is made to a customer's specification", "The output of one process becomes the input of the next", "Each unit has its own cost card", "Costs are collected for each customer order"],
      answer: [0, 2],
      wrong: { 1: "Work to a customer's specification suits job costing.", 3: "Identical units are not costed one by one; costs are collected per process.", 4: "Collecting costs per order is job costing." },
      why: "Process costing is used for identical units made continuously, often passing through a series of processes, with each process's output becoming the next one's input.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3c-02", o: "c3c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following businesses is most likely to use process costing?",
      options: ["A wedding caterer", "A kitchen design studio", "A paint manufacturer", "A car repair garage"],
      answer: 2,
      wrong: { 0: "Each wedding is a separate order for one customer: job costing.", 1: "Each kitchen design is a one-off job for one client.", 3: "Each repair is a separate job." },
      why: "Paint is made continuously in large volumes of identical output, often through mixing and tinting processes, which is what process costing is for.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3c-03", o: "c3c", type: "num", marks: 2, diff: 1,
      stem: "Process 1 at Tarn Chemicals had no losses and no work in progress in March. What is the cost per litre of output, to two decimal places?",
      table: { caption: "Tarn Chemicals: Process 1, March", head: ["Item", "Detail"], rows: [["Materials (5,000 litres)", "$12,500"], ["Direct labour", "$6,200"], ["Production overhead", "$4,300"], ["Output", "5,000 litres"]] },
      answer: { value: 4.6, dp: 2, unit: "$" },
      steps: [
        "Total process costs = $12,500 + $6,200 + $4,300 = $23,000.",
        "Cost per litre = $23,000 ÷ 5,000 = $4.60."
      ],
      why: "With no losses or work in progress, the cost per unit is the period's total process costs averaged over its output.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3c-04", o: "c3c", type: "mc", marks: 2, diff: 2,
      stem: "In April the Blending process at Orwell Foods turned 6,000 kg of materials into 6,000 kg of output, with no losses. Production overhead is absorbed at 120% of direct labour cost. What is the cost per kg of output?",
      table: { caption: "Orwell Foods: Blending, April", head: ["Item", "Detail"], rows: [["Materials", "6,000 kg at $3.10 a kg"], ["Direct labour", "900 hours at $16 an hour"]] },
      options: ["$5.50", "$5.68", "$8.38", "$9.22"],
      answer: 2,
      wrong: { 0: "Leaves out the production overhead.", 1: "Treats 120% as $1.20 per labour hour (900 × $1.20 = $1,080).", 3: "Absorbs overhead at 120% of materials cost instead of labour cost." },
      why: "Materials $18,600 + labour $14,400 + overhead 120% × $14,400 = $17,280 gives $50,280. Cost per kg = $50,280 ÷ 6,000 = $8.38.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3c-05", o: "c3c", type: "match", marks: 2, diff: 1,
      stem: "On which side of a process account is each item entered?",
      rows: ["Materials put into the process", "Conversion costs of the process", "Completed output passed to the next process"],
      cols: ["Debit", "Credit"],
      answer: [0, 0, 1],
      why: "A process account is debited with what goes in (materials, labour and overhead) and credited with what comes out (output passed on), in units and in $.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3c-06", o: "c3c", type: "mc", marks: 2, diff: 2,
      stem: "The output of Process 1 is transferred to Process 2. How is it recorded in the Process 2 account?",
      options: ["A credit, at its full Process 1 cost", "A debit, at its full Process 1 cost", "A debit, at its raw materials cost only", "Nothing, as Process 1 already costed it"],
      answer: 1,
      wrong: { 0: "It is a credit in the Process 1 account, which it leaves; it enters Process 2 as a debit.", 2: "All of Process 1's costs, including conversion costs, travel with the output.", 3: "Process 2 must carry the cost of its input, or its output would be undervalued." },
      why: "Output transferred from Process 1 is input material for Process 2, so it is debited there at its full cost, and Process 2 adds its own costs on top.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3c-07", o: "c3c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements:\n1. Process costing suits work in which each unit is built to a customer's own design.\n2. In process costing, the cost per unit is an average of the period's costs over the period's output.\nWhich is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false: work built to a customer's design suits job costing.", 2: "Statement 1 is false.", 3: "Statement 2 is correct." },
      why: "Process costing is for identical units made continuously, so it averages a period's costs over the period's output. Customer-designed units are jobs.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3c-08", o: "c3c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about process costing true or false?",
      rows: ["It cannot be used where output passes through several processes", "Costs are collected by process rather than by unit", "The cost of the final output includes the costs of earlier processes", "Each unit of output can be traced and costed separately"],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Process costing collects costs per process, and each process passes its output at full cost to the next, so final output carries all earlier costs. Identical units are not costed one by one.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3c-09", o: "c3c", type: "mc", marks: 2, diff: 1,
      stem: "In process costing, the costs of a period are collected for each ________ and averaged over the units it produces.\nWhich word correctly completes this sentence?",
      options: ["process", "job", "batch", "customer"],
      answer: 0,
      wrong: { 1: "Collecting costs per job is job costing.", 2: "Collecting costs per batch is batch costing.", 3: "Process output is usually made for stock, not for a named customer." },
      why: "Process costing builds up the costs of each process for a period and divides them by that process's output to give an average cost per unit.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3c-10", o: "c3c", type: "num", marks: 2, diff: 2,
      stem: "Fenby Paper's output passes through Pulping and then Pressing. In June, Pulping transferred 4,000 units costing $30,000 to Pressing, which added materials of $6,000 and conversion costs of $10,000. There were no losses. What is the cost per unit of finished output, to two decimal places?",
      answer: { value: 11.5, dp: 2, unit: "$" },
      steps: [
        "Pressing costs = $30,000 transferred in + $6,000 + $10,000 = $46,000.",
        "Cost per finished unit = $46,000 ÷ 4,000 = $11.50."
      ],
      why: "The transferred-in cost from Pulping is an input to Pressing, so it is added to Pressing's own costs before averaging over output.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3c-11", o: "c3c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is LEAST suited to process costing?",
      options: ["A brewery making standard lager beers", "An oil refinery", "A detergent maker", "A yacht builder working to order"],
      answer: 3,
      wrong: { 0: "Beer is brewed in large volumes of identical output through set stages.", 1: "Refining is a continuous flow of identical output.", 2: "Detergent is mixed continuously in identical units." },
      why: "Yachts built to order are unique and separately identifiable, so job costing fits. The others make identical output continuously.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3c-12", o: "c3c", type: "mc", marks: 2, diff: 2,
      stem: "Why does process costing average costs over output rather than trace them to each unit?",
      options: ["Law requires manufacturers to use average costs", "Identical units flow continuously through each process", "Averaging always gives a lower cost per unit than tracing", "Each customer fixes the unit price in advance"],
      answer: 1,
      wrong: { 0: "No law requires average costing; it is chosen because it fits the production.", 2: "Averaging shares the same total cost; it does not lower it.", 3: "Prices are not the reason, and output is often made for stock." },
      why: "When identical units flow continuously through a process, tracing costs to each unit is impractical and pointless, so the period's costs are averaged.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3c-13", o: "c3c", type: "mc", marks: 2, diff: 3,
      stem: "Process B at Hollin Plastics receives units from Process A. In May there were no losses. What is the cost per unit of Process B's output?",
      table: { caption: "Hollin Plastics: Process B, May", head: ["Item", "Detail"], rows: [["Received from Process A", "3,000 units at $9 each"], ["Materials added", "$4,500"], ["Direct labour", "$6,000"], ["Production overhead", "Absorbed at 50% of direct labour cost"], ["Output", "3,000 units"]] },
      options: ["$14.25", "$13.50", "$12.50", "$4.50"],
      answer: 1,
      wrong: { 0: "Absorbs overhead at 50% of materials and labour together ($5,250) rather than labour only.", 2: "Leaves out the production overhead of $3,000.", 3: "Leaves out the $27,000 transferred in from Process A." },
      why: "Costs = $27,000 transferred in + $4,500 + $6,000 + overhead 50% × $6,000 = $3,000, a total of $40,500. Cost per unit = $40,500 ÷ 3,000 = $13.50.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3c-14", o: "c3c", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following situations suit process costing?",
      options: ["Each order is built to a customer's own plan", "Large volumes of identical output", "Each item is unique and of high value", "Work is done as separate assignments for clients", "Production runs continuously"],
      answer: [1, 4],
      wrong: { 0: "Building to a customer's own plan suits job costing.", 2: "Unique, high-value items are costed as jobs.", 3: "Separate client assignments are jobs." },
      why: "Process costing fits continuous production of large volumes of identical units, where costs are best collected per process and averaged.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3c-15", o: "c3c", type: "mc", marks: 2, diff: 2,
      stem: "Maya, an accountant at Brookfield Juices, finds that 5,000 litres of juice were made in July at a total cost of $7,750, with no losses. At the month end 1,200 litres are unsold; juice sells for $2.10 a litre. At what amount should the unsold juice be valued?",
      options: ["$1,860", "$2,520", "$5,890", "$7,750"],
      answer: 0,
      wrong: { 1: "Values the juice at selling price; inventory is valued at cost.", 2: "This is the cost of the 3,800 litres sold, not the unsold juice.", 3: "This is the cost of all output, not only the unsold litres." },
      why: "Cost per litre = $7,750 ÷ 5,000 = $1.55. The 1,200 unsold litres are valued at 1,200 × $1.55 = $1,860.",
      rev: ['solve', 'fact']
    },

    // c3d: normal loss, abnormal loss and abnormal gain
    {
      id: "c3d-01", o: "c3d", type: "mc", marks: 2, diff: 1,
      stem: "What is a normal loss in process costing?",
      options: ["Any loss that is sold as scrap", "A loss above the level the process is expected to have", "The loss expected under efficient working", "A loss caused by staff mistakes or machine breakdowns"],
      answer: 2,
      wrong: { 0: "Abnormal loss can be sold as scrap too; selling for scrap does not make a loss normal.", 1: "Loss above the expected level is abnormal loss.", 3: "Losses from mistakes or breakdowns are unexpected, so they are abnormal." },
      why: "Normal loss is the loss expected under efficient working, such as evaporation, usually stated as a percentage of input. Its cost is borne by good output.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3d-02", o: "c3d", type: "num", marks: 2, diff: 2,
      stem: "Input to the Cooking process at Pinewood Foods was 10,000 kg at a total cost of $48,500. Normal loss is 10% of input and is sold as scrap at $2 a kg. What is the cost per kg of expected output, to two decimal places?",
      answer: { value: 5.17, dp: 2, unit: "$" },
      steps: [
        "Normal loss = 10% × 10,000 = 1,000 kg, scrap value 1,000 × $2 = $2,000.",
        "Expected output = 10,000 − 1,000 = 9,000 kg.",
        "Cost per expected kg = ($48,500 − $2,000) ÷ 9,000 = $5.1667, or $5.17."
      ],
      why: "The scrap value of normal loss reduces the process costs, and the rest is spread over expected output, so good units carry the cost of the expected loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3d-03", o: "c3d", type: "mc", marks: 2, diff: 2,
      stem: "The data below is for one process. What value is given to the abnormal loss in the process account?",
      table: { caption: "One process for the month", head: ["Item", "Detail"], rows: [["Input", "5,000 units"], ["Total process costs", "$26,000"], ["Normal loss", "8% of input"], ["Scrap value of lost units", "$3 a unit"], ["Actual output", "4,450 units"]] },
      options: ["$450.00", "$808.70", "$835.96", "$847.83"],
      answer: 1,
      wrong: { 0: "Values the abnormal loss at scrap value; in the process account it is valued at the cost per expected unit.", 2: "Divides by actual output (4,450) instead of expected output (4,600).", 3: "Ignores the $1,200 scrap value of normal loss when working out the cost per unit." },
      why: "Normal loss 400 units (scrap $1,200); expected output 4,600; abnormal loss 150. Cost per expected unit = $24,800 ÷ 4,600 = $5.3913, so 150 × $5.3913 = $808.70.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3d-04", o: "c3d", type: "num", marks: 2, diff: 2,
      stem: "Input to Distilling at Kestrel Spirits was 2,000 litres: materials cost $9,000 and conversion costs $5,400. Normal loss is 5% of input, sold for $1.50 a litre. Actual output was 1,880 litres. What is the value of the output transferred to finished goods, to the nearest $?",
      answer: { value: 14100, dp: 0, unit: "$" },
      steps: [
        "Normal loss = 5% × 2,000 = 100 litres, scrap value 100 × $1.50 = $150.",
        "Expected output = 2,000 − 100 = 1,900 litres.",
        "Cost per expected litre = ($9,000 + $5,400 − $150) ÷ 1,900 = $14,250 ÷ 1,900 = $7.50.",
        "Output = 1,880 × $7.50 = $14,100 (the 20-litre abnormal loss is valued at $150)."
      ],
      why: "Good output is valued at the cost per expected unit, so the abnormal loss is kept out of its cost and shown separately.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3d-05", o: "c3d", type: "mc", marks: 2, diff: 1,
      stem: "Input to a process is 8,000 units and normal loss is 5% of input. Actual output is 7,700 units. What has happened?",
      options: ["An abnormal gain of 100 units", "An abnormal loss of 100 units", "An abnormal loss of 300 units", "An abnormal gain of 300 units"],
      answer: 0,
      wrong: { 1: "Actual output (7,700) is above expected output (7,600), so it is a gain, not a loss.", 2: "300 units is the actual loss; it is less than the normal loss of 400.", 3: "300 units is the actual loss, not its difference from normal loss." },
      why: "Normal loss = 400 units, so expected output is 7,600. Actual output is 100 units more, so the actual loss (300) is 100 below normal: an abnormal gain of 100 units.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3d-06", o: "c3d", type: "match", marks: 2, diff: 2,
      stem: "In the process account, is each of these a debit or a credit entry?",
      rows: ["Normal loss, at scrap value", "Abnormal loss", "Abnormal gain"],
      cols: ["Debit", "Credit"],
      answer: [1, 1, 0],
      why: "Losses leave the process, so normal and abnormal loss are credits. An abnormal gain adds output the costs did not expect, so it is debited to the process account.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3d-07", o: "c3d", type: "num", marks: 2, diff: 3,
      stem: "Using the data below, what net amount for the abnormal gain is credited to the statement of profit or loss, to the nearest $?",
      table: { caption: "One process for the month", head: ["Item", "Detail"], rows: [["Input", "6,000 kg"], ["Total process costs", "$33,600"], ["Normal loss", "10% of input"], ["Scrap value of lost units", "$2.50 a kg"], ["Actual output", "5,520 kg"]] },
      answer: { value: 413, dp: 0, unit: "$" },
      steps: [
        "Normal loss = 600 kg, scrap value 600 × $2.50 = $1,500; expected output = 5,400 kg.",
        "Abnormal gain = 5,520 − 5,400 = 120 kg.",
        "Cost per expected kg = ($33,600 − $1,500) ÷ 5,400 = $5.9444.",
        "Abnormal gain at cost = 120 × $5.9444 = $713.33.",
        "Less scrap value forgone = 120 × $2.50 = $300.",
        "Net credit to profit or loss = $713.33 − $300 = $413.33, or $413."
      ],
      why: "An abnormal gain is valued at the cost per expected unit, but those units were never sold as scrap, so the scrap income forgone is set against it.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3d-08", o: "c3d", type: "mc", marks: 2, diff: 2,
      stem: "How is the cost of an abnormal loss finally dealt with in the accounts?",
      options: ["Its cost is added to the cost of good output", "It is valued at scrap value and left in the process account", "It goes to profit or loss at full cost, ignoring scrap value", "It goes to profit or loss, net of its scrap value"],
      answer: 3,
      wrong: { 0: "Good output carries only the cost of normal loss; abnormal loss is kept out of it.", 1: "In the process account it is valued at the cost per expected unit, not scrap value.", 2: "The scrap value of the abnormal loss is credited to the abnormal loss account, reducing the charge." },
      why: "Abnormal loss is transferred out of the process at the cost per expected unit to an abnormal loss account, where its scrap value is set off and the net is charged to profit or loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3d-09", o: "c3d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about normal loss are correct?",
      options: ["It is valued at its scrap value, or nil if it has none", "It is valued at the full cost per expected unit", "Its cost is borne by the good output of the process", "It is written off to profit or loss as a separate cost", "It arises only from careless work"],
      answer: [0, 2],
      wrong: { 1: "The full cost per expected unit is used for abnormal loss and gain, not normal loss.", 3: "Abnormal loss and gain go to profit or loss; normal loss is absorbed into the cost of good output.", 4: "Normal loss is expected under efficient working; careless work causes abnormal loss." },
      why: "Normal loss is expected, so its cost is part of making good output: it is credited at scrap value only, and the rest of its cost stays with good units.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3d-10", o: "c3d", type: "num", marks: 2, diff: 2,
      stem: "Normal loss in Process 2 at Rydal Metals is 500 kg, sold as scrap at $3 a kg. In October the actual loss was only 420 kg, all sold as scrap. How much cash is received from selling scrap, to the nearest $?",
      answer: { value: 1260, dp: 0, unit: "$" },
      steps: [
        "Only the units actually lost can be sold: 420 kg.",
        "Cash from scrap = 420 × $3 = $1,260.",
        "In the scrap account: normal loss $1,500 debit, less abnormal gain 80 × $3 = $240 credit, leaves $1,260."
      ],
      why: "With an abnormal gain, fewer units are lost than expected, so less scrap is sold. The scrap account records the shortfall against the normal loss's scrap value.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3d-11", o: "c3d", type: "mc", marks: 2, diff: 2,
      stem: "Normal loss in the process below has no scrap value. What is the value of the abnormal loss?",
      table: { caption: "One process for the month", head: ["Item", "Detail"], rows: [["Input", "4,000 units"], ["Total process costs", "$18,000"], ["Normal loss", "10% of input"], ["Actual output", "3,500 units"]] },
      options: ["$450.00", "$500.00", "$514.29", "$2,500.00"],
      answer: 1,
      wrong: { 0: "Divides costs by input (4,000) instead of expected output.", 2: "Divides by actual output (3,500) instead of expected output (3,600).", 3: "Values the whole actual loss of 500 units; only 100 of them are abnormal." },
      why: "Expected output = 4,000 − 400 = 3,600, so abnormal loss = 100 units. Cost per expected unit = $18,000 ÷ 3,600 = $5, giving 100 × $5 = $500.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3d-12", o: "c3d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements:\n1. An abnormal gain is credited to the process account.\n2. In the process account, abnormal loss units are valued at their scrap value.\nWhich is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 3,
      wrong: { 0: "Statement 1 is false: an abnormal gain is a debit in the process account.", 1: "Statement 2 is false: abnormal loss is valued at the cost per expected unit.", 2: "Both statements are false." },
      why: "An abnormal gain is debited to the process account, and abnormal loss is credited at the cost per expected unit; only normal loss is valued at scrap value there.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3d-13", o: "c3d", type: "mc", marks: 2, diff: 3,
      stem: "Why is an abnormal loss valued at the same cost per unit as good output and taken out of the process account?",
      options: ["So that the cost of good output rises to cover the loss", "So that the scrap account balances with cash received", "To show the loss on its own, not in good output's cost", "So that normal loss can be valued at full cost"],
      answer: 2,
      wrong: { 0: "This is the opposite: the treatment stops abnormal loss raising the cost of good output.", 1: "The scrap account deals with scrap values, not the cost of the loss.", 3: "Normal loss is valued at scrap value, never full cost." },
      why: "Abnormal loss is unexpected and controllable. Valuing it like good output keeps the unit cost at what an efficient process costs and shows the loss separately for managers to act on.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3d-14", o: "c3d", type: "num", marks: 2, diff: 3,
      stem: "Using the data below, what is the value of the output transferred out of the process, to the nearest $?",
      table: { caption: "One process for the month", head: ["Item", "Detail"], rows: [["Input", "12,000 kg"], ["Materials", "$30,000"], ["Direct labour", "$14,000"], ["Production overhead", "$9,900"], ["Normal loss", "10% of input, sold at $0.75 a kg"], ["Actual output", "10,950 kg"]] },
      answer: { value: 53736, dp: 0, unit: "$" },
      steps: [
        "Total costs = $30,000 + $14,000 + $9,900 = $53,900.",
        "Normal loss = 1,200 kg, scrap value 1,200 × $0.75 = $900; expected output = 10,800 kg.",
        "Cost per expected kg = ($53,900 − $900) ÷ 10,800 = $4.9074.",
        "Actual output is 150 kg more than expected: an abnormal gain.",
        "Output = 10,950 × $4.9074 = $53,736.11, or $53,736."
      ],
      why: "All output, including the abnormal gain, is valued at the cost per expected unit; the gain is debited to the process account so the account balances.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3d-15", o: "c3d", type: "mc", marks: 2, diff: 1,
      stem: "An abnormal gain arises when ________.\nWhich words correctly complete this sentence?",
      options: ["actual output is less than expected output", "actual loss is less than normal loss", "scrap is sold for more than its expected value", "the normal loss is set at nil"],
      answer: 1,
      wrong: { 0: "Output below expected output means an abnormal loss.", 2: "A better scrap price changes scrap income; it is not an abnormal gain.", 3: "Setting normal loss at nil does not by itself create a gain." },
      why: "An abnormal gain is the amount by which actual loss falls short of normal loss, so actual output is higher than expected output.",
      rev: ['solve', 'fact']
    },
    // c3e: joint products and by-products
    {
      id: "c3e-01", o: "c3e", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following best describes a by-product?",
      options: ["An output of the same process with a sales value as large as the main products", "An output made from the same materials but in a separate process", "An output of the same process with a small sales value next to the main products", "An expected loss of input in the process that has no sales value"],
      answer: 2,
      wrong: { 0: "An output with a significant sales value is a joint product.", 1: "A by-product comes from the same process as the main products, not a separate one.", 3: "Lost input with no value is normal loss, not a by-product." },
      why: "A by-product arises from the same process as the main products but has a small sales value relative to them.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3e-02", o: "c3e", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are features of joint products?",
      options: ["They come from the same process and the same inputs", "Each has a small sales value next to the main product", "They cannot be told apart until the split-off point", "Their joint costs can be traced exactly to each product", "They are always sold without further processing"],
      answer: [0, 2],
      wrong: { 1: "A small relative sales value describes a by-product.", 3: "Joint costs are shared, so they can only be apportioned on a chosen basis, never traced exactly.", 4: "Joint products may be sold at split-off or processed further." },
      why: "Joint products come out of one process from the same inputs and become separately identifiable only at the split-off point; each has a significant sales value.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3e-03", o: "c3e", type: "num", marks: 2, diff: 1,
      stem: "Brindle Oils' joint process cost $84,000 last month and produced 12,000 litres of Alpha, 9,000 litres of Beta and 3,000 litres of Gamma, all joint products. Using the physical units method, how much of the joint cost is apportioned to Beta, to the nearest $?",
      answer: { value: 31500, dp: 0, unit: "$" },
      steps: ["Total output: 12,000 + 9,000 + 3,000 = 24,000 litres.", "Beta's share: 9,000 ÷ 24,000 = 0.375.", "Joint cost to Beta: 0.375 × 84,000 = $31,500."],
      why: "The physical units method shares joint costs in proportion to the quantity of each product at the split-off point.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3e-04", o: "c3e", type: "mc", marks: 2, diff: 2,
      stem: "A joint process at Orvel Ltd cost $81,000 in a period. Using the sales value at split-off method, how much joint cost is apportioned to product Y?",
      table: { caption: "Output of the joint process", head: ["Product", "Output (kg)", "Price at split-off ($ per kg)"], rows: [["X", "4,000", "5"], ["Y", "2,000", "10"], ["Z", "1,000", "14"]] },
      options: ["$23,143", "$27,000", "$30,000", "$27,931"],
      answer: 2,
      wrong: { 0: "This uses physical units: 2,000 ÷ 7,000 × 81,000.", 1: "This splits the joint cost equally among the three products.", 3: "This weights by price per kg alone (10 ÷ 29), ignoring the quantity of each product." },
      why: "Sales values at split-off: X $20,000, Y $20,000, Z $14,000, total $54,000. Y's share: 20,000 ÷ 54,000 × 81,000 = $30,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3e-05", o: "c3e", type: "num", marks: 2, diff: 2,
      stem: "Tarn Products spent $96,000 on a process that made 5,000 kg of M and 3,000 kg of N, both joint products, and 400 kg of a by-product sold for $5 per kg. By-product income is deducted from the process cost, and joint costs are apportioned on physical units. What joint cost is apportioned to M, to the nearest $?",
      answer: { value: 58750, dp: 0, unit: "$" },
      steps: ["By-product income: 400 × 5 = $2,000.", "Net joint cost: 96,000 − 2,000 = $94,000.", "Main product output: 5,000 + 3,000 = 8,000 kg (the by-product is left out).", "M's share: 5,000 ÷ 8,000 × 94,000 = $58,750."],
      why: "By-product income reduces the cost of the process before it is shared, and the by-product takes no share of joint costs itself.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3e-06", o: "c3e", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is an acceptable way to account for the income from selling a by-product?",
      options: ["Add it to the cost of the process before joint costs are apportioned", "Credit it to the abnormal loss account", "Ignore it, as a by-product has no value", "Deduct it from the cost of the process before joint costs are apportioned"],
      answer: 3,
      wrong: { 0: "Adding income to a cost has the wrong sign: it would overstate the joint costs.", 1: "Abnormal loss records losses above the normal level, not sales of a by-product.", 2: "A by-product has a small sales value, not none, and that income must be accounted for." },
      why: "In MA, income from a by-product is usually deducted from the cost of the process, like scrap value, so the main products carry a lower net joint cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3e-07", o: "c3e", type: "match", marks: 2, diff: 2,
      stem: "Rowan Sawmill cuts logs into planks, which earn 60% of its revenue, and fence posts, which earn 38%. Sawdust is sold to a pellet maker for 2% of revenue. Water that dries out of the logs is an expected loss of weight with no value. How should each output be classified?",
      rows: ["Planks", "Fence posts", "Sawdust", "Water lost in drying"],
      cols: ["Joint product", "By-product", "Normal loss"],
      answer: [0, 0, 1, 2],
      why: "Planks and posts both earn a significant share of revenue, so they are joint products. Sawdust earns little, so it is a by-product. An expected loss with no value is normal loss.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3e-08", o: "c3e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about apportioning joint costs:\n1. Under the physical units method, every joint product earns the same profit margin.\n2. Under the sales value at split-off method, every joint product sold at split-off earns the same profit margin.\nWhich is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false: physical units give every product the same cost per unit, so margins differ unless prices are equal.", 2: "Statement 1 is false: physical units give the same cost per unit, not the same margin.", 3: "Statement 2 is true: costs shared in proportion to sales value leave every product the same margin %." },
      why: "When costs are shared in proportion to sales value, cost ÷ sales is the same for every product, so the margin % is equal. Physical units equalise cost per unit instead.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3e-09", o: "c3e", type: "num", marks: 2, diff: 2,
      stem: "Ferncliff Foods' joint process cost $45,000. It produced 3,000 units of S, which sell at split-off for $12 each, and 6,000 units of T, which sell at split-off for $4 each. Using the sales value at split-off method, what is the joint cost per unit of T, in $ to two decimal places?",
      answer: { value: 3, dp: 2, unit: "$" },
      steps: ["Sales values: S 3,000 × 12 = $36,000; T 6,000 × 4 = $24,000; total $60,000.", "T's share: 24,000 ÷ 60,000 × 45,000 = $18,000.", "Per unit: 18,000 ÷ 6,000 = $3.00."],
      why: "The sales value method weights each product by units × price at split-off, then the product's share is divided by its own output.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3e-10", o: "c3e", type: "mc", marks: 2, diff: 2,
      stem: "Corran Ltd's joint process cost $50,000 and produced 8,000 kg of P, sold for $4 per kg, and 2,000 kg of Q, sold for $15 per kg, both at the split-off point. If joint costs are apportioned on physical units, what profit or loss does P show?",
      options: ["Profit of $6,194", "Loss of $8,000", "Profit of $7,000", "Profit of $32,000"],
      answer: 1,
      wrong: { 0: "This uses the sales value method: P's cost would be 32 ÷ 62 × 50,000 = $25,806.", 2: "This splits the joint cost equally, $25,000 to each product.", 3: "This is P's revenue with no joint cost charged at all." },
      why: "Physical units: P gets 8,000 ÷ 10,000 × 50,000 = $40,000. P's revenue is 8,000 × $4 = $32,000, so P shows a loss of $8,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3e-11", o: "c3e", type: "mc", marks: 2, diff: 1,
      stem: "Why do businesses apportion joint costs to joint products?",
      options: ["To value inventory and report the profit of each product", "To decide whether to sell at split-off or process further", "To find the true cost of making each product", "To control the spending of the joint process"],
      answer: 0,
      wrong: { 1: "Joint costs are the same whatever is decided after split-off, so they are irrelevant to that decision.", 2: "Any basis of sharing is arbitrary, so no share is the true cost of a product.", 3: "Joint costs are controlled for the process as a whole, not through the shares." },
      why: "Joint costs must be shared out so that inventory of each product can be valued and its profit reported. The shares are arbitrary and no guide to decisions.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3e-12", o: "c3e", type: "num", marks: 2, diff: 3,
      stem: "Halden Ltd's joint process cost $40,000 and produced two joint products with no market at the split-off point. Joint costs are apportioned on net realisable value (final sales value less further processing costs). How much joint cost is apportioned to K, to the nearest $?",
      table: { caption: "After the split-off point", head: ["Product", "Units", "Final price ($ per unit)", "Further processing costs ($)"], rows: [["J", "2,000", "30", "20,000"], ["K", "4,000", "10", "4,000"]] },
      answer: { value: 18947, dp: 0, unit: "$" },
      steps: ["NRV of J: 2,000 × 30 − 20,000 = $40,000.", "NRV of K: 4,000 × 10 − 4,000 = $36,000.", "Total NRV: $76,000.", "K's share: 36,000 ÷ 76,000 × 40,000 = $18,947.37, so $18,947."],
      why: "With no split-off price, each product is weighted by its net realisable value: what it will sell for less the costs still to be spent on it.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3e-13", o: "c3e", type: "mc", marks: 2, diff: 1,
      stem: "What mainly decides whether an output of a process is treated as a joint product or a by-product?",
      options: ["Whether it needs further processing", "Its sales value compared with the other outputs", "Its quantity compared with the other outputs", "Whether it is sold to outside customers"],
      answer: 1,
      wrong: { 0: "Joint products and by-products may each be processed further or not.", 2: "A small quantity of a valuable output is still a joint product: value decides, not quantity.", 3: "Both joint products and by-products are usually sold outside." },
      why: "An output with a significant sales value is a joint product; one with a small value relative to the others is a by-product. The judgement rests on relative sales value.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3e-14", o: "c3e", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about joint and by-products true or false?",
      rows: ["Joint costs are incurred before the split-off point", "Further processing costs are shared among all the joint products", "A by-product usually receives no share of the joint costs", "When all output is sold, the apportionment method changes the total profit of the process"],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Joint costs arise up to split-off. Costs after split-off belong to the product processed. By-product income reduces joint costs instead of taking a share. The method only moves profit between products; the total is unchanged.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3e-15", o: "c3e", type: "num", marks: 2, diff: 3,
      stem: "Penrose Ltd's process cost $120,000 and produced 10,000 units of D and 5,000 units of E, both joint products, and a by-product sold for $4,000, which is deducted from the process cost. D sells at split-off for $9 and E for $12. Using the sales value at split-off method, what is the joint cost per unit of E, in $ to two decimal places?",
      answer: { value: 9.28, dp: 2, unit: "$" },
      steps: ["Net joint cost: 120,000 − 4,000 = $116,000.", "Sales values: D 10,000 × 9 = $90,000; E 5,000 × 12 = $60,000; total $150,000.", "E's share: 60,000 ÷ 150,000 × 116,000 = $46,400.", "Per unit: 46,400 ÷ 5,000 = $9.28."],
      why: "Deduct the by-product income first, then share the net joint cost in proportion to sales value at split-off and divide by E's output.",
      rev: ['solve', 'fact']
    },

    // c3f: further processing
    {
      id: "c3f-01", o: "c3f", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is relevant when deciding whether to process a joint product further?",
      options: ["The product's share of joint costs", "Depreciation of the plant used in the joint process", "Factory rent recharged to the area, payable whatever is decided", "Extra materials used only in further processing"],
      answer: 3,
      wrong: { 0: "Joint costs are incurred whatever is decided, so the share is irrelevant.", 1: "The joint process plant is used either way, so its depreciation does not change.", 2: "Rent payable whatever is decided does not change with the decision." },
      why: "Only costs that arise because of further processing are relevant. Extra materials are bought only if the product is processed further.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3f-02", o: "c3f", type: "num", marks: 2, diff: 1,
      stem: "Lomax Ltd can sell 5,000 kg of joint product L at the split-off point for $6.00 per kg, or process it further at a cost of $2.50 per kg and sell it for $9.20 per kg. By how much would processing further increase profit, to the nearest $?",
      answer: { value: 3500, dp: 0, unit: "$" },
      steps: ["Incremental revenue: 5,000 × (9.20 − 6.00) = $16,000.", "Incremental cost: 5,000 × 2.50 = $12,500.", "Increase in profit: 16,000 − 12,500 = $3,500."],
      why: "Process further when the extra revenue over the split-off price exceeds the extra cost of processing.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3f-03", o: "c3f", type: "mc", marks: 2, diff: 2,
      stem: "Sela Ltd makes 8,000 units of joint product V, apportioned joint costs of $20,000. V sells at split-off for $4 per unit, or can be processed further to sell at $7 per unit. Further processing costs $1.75 per unit plus $6,000 of fixed costs incurred only if V is processed. What is the effect on profit of processing V further?",
      options: ["$10,000 increase", "$4,000 increase", "$16,000 decrease", "$24,000 increase"],
      answer: 1,
      wrong: { 0: "This leaves out the $6,000 of fixed costs, which arise only if V is processed.", 2: "This also deducts the $20,000 of joint costs, which are paid either way.", 3: "This counts only the extra revenue and leaves out all further processing costs." },
      why: "Incremental revenue 8,000 × 3 = $24,000, less variable costs 8,000 × 1.75 = $14,000 and specific fixed costs $6,000: a $4,000 increase.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3f-04", o: "c3f", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are relevant to the decision whether to process a joint product further?",
      options: ["The joint costs apportioned on physical units", "The selling price at the split-off point", "The method chosen to apportion joint costs", "Further processing costs that arise only if processed", "The product's profit per unit after its joint cost share"],
      answer: [1, 3],
      wrong: { 0: "Joint costs are the same whatever is decided, so their share is irrelevant.", 2: "The method only moves joint costs between products; it never changes the decision.", 4: "This profit includes an arbitrary share of joint costs, which is irrelevant." },
      why: "The decision compares incremental revenue (final value less split-off value) with incremental costs, so the split-off price and the extra processing costs are what matter.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3f-05", o: "c3f", type: "match", marks: 2, diff: 2,
      stem: "Halberd Ltd makes four joint products. For each, should it process further or sell at the split-off point?",
      table: { caption: "Totals for the period ($)", head: ["Product", "Sales value at split-off", "Sales value after further processing", "Further processing costs", "Joint costs apportioned"], rows: [["A", "15,000", "22,000", "9,000", "8,000"], ["B", "20,000", "34,000", "12,000", "25,000"], ["C", "30,000", "41,000", "10,500", "36,000"], ["D", "12,000", "17,000", "6,000", "5,000"]] },
      rows: ["A", "B", "C", "D"],
      cols: ["Process further", "Sell at split-off"],
      answer: [1, 0, 0, 1],
      why: "Compare extra revenue with further costs, ignoring joint costs. A: 7,000 vs 9,000, sell. B: 14,000 vs 12,000, process. C: 11,000 vs 10,500, process. D: 5,000 vs 6,000, sell.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3f-06", o: "c3f", type: "num", marks: 2, diff: 3,
      stem: "Wenlow Ltd can sell 10,000 litres of joint product W at split-off for $3.00 per litre, or process it further and sell it for $4.95 per litre. Further processing is costed at $2.40 per litre, of which $0.60 is general factory overhead absorbed that would be incurred anyway. By how much would processing further increase profit, to the nearest $?",
      answer: { value: 1500, dp: 0, unit: "$" },
      steps: ["Relevant further cost per litre: 2.40 − 0.60 = $1.80.", "Incremental revenue: 10,000 × (4.95 − 3.00) = $19,500.", "Incremental cost: 10,000 × 1.80 = $18,000.", "Increase in profit: 19,500 − 18,000 = $1,500."],
      why: "Absorbed general overhead does not change with the decision, so only the $1.80 that is spent because of processing is relevant. Using $2.40 would wrongly show a fall.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3f-07", o: "c3f", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about further processing decisions:\n1. Changing from physical units to sales value apportionment of joint costs can change whether a product should be processed further.\n2. If the incremental revenue from processing further exceeds the incremental costs, processing further raises total profit.\nWhich is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false: joint costs are irrelevant, so how they are shared cannot change the decision; statement 2 is true.", 2: "Statement 1 is false: the apportionment method has no effect on incremental revenue or costs.", 3: "Statement 2 is true: it is the decision rule for further processing." },
      why: "The decision rests only on incremental revenue and incremental costs. Joint costs and their apportionment are the same whatever is decided.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3f-08", o: "c3f", type: "mc", marks: 2, diff: 2,
      stem: "Zennor Ltd can sell 6,000 units of joint product Z at split-off for $5 each. Processing Z further would cost $18,000 in total. Z's share of joint costs is $24,000. What is the lowest price per unit for the processed product at which processing further would not reduce profit?",
      options: ["$3.00", "$5.00", "$8.00", "$12.00"],
      answer: 2,
      wrong: { 0: "This covers the further cost only and ignores the $5 split-off revenue given up.", 1: "This is the split-off price and ignores the further processing costs.", 3: "This also adds the joint cost share of $4 per unit, which is paid either way." },
      why: "The processed product must recover the split-off price given up ($5) plus the further cost per unit (18,000 ÷ 6,000 = $3): $8.00.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3f-09", o: "c3f", type: "mc", marks: 2, diff: 1,
      stem: "When a joint product is processed further, what is the opportunity cost of doing so?",
      options: ["The revenue given up by not selling it at split-off", "The product's share of the joint costs", "The final selling price after further processing", "The fixed overheads absorbed into further processing"],
      answer: 0,
      wrong: { 1: "Joint costs are paid either way, so they are not given up or caused by the choice.", 2: "The final price is the benefit of processing further, not its cost.", 3: "Absorbed overheads that are paid anyway are not a cost of the choice." },
      why: "An opportunity cost is the benefit given up by choosing one option. By processing further the firm gives up the revenue from selling at split-off.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3f-10", o: "c3f", type: "num", marks: 2, diff: 3,
      stem: "Dalton Ltd can sell 2,000 kg of joint product H at split-off for $14 per kg, or process it further and sell it for $24.50 per kg. Further processing needs materials of $3 per kg and labour of $5 per kg, and a supervisor costing $4,000 who would be hired only for this work. Factory overhead is absorbed at $2 per kg, but its total would not change. By how much would processing further increase profit, to the nearest $?",
      answer: { value: 1000, dp: 0, unit: "$" },
      steps: ["Incremental revenue: 2,000 × (24.50 − 14.00) = $21,000.", "Variable further costs: 2,000 × (3 + 5) = $16,000.", "Specific fixed cost: supervisor $4,000.", "Absorbed overhead is left out, as its total does not change.", "Increase in profit: 21,000 − 16,000 − 4,000 = $1,000."],
      why: "Relevant costs are those caused by processing further: materials, labour and the supervisor hired for it. Absorbed overhead with an unchanged total is not relevant.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3f-11", o: "c3f", type: "mc", marks: 2, diff: 3,
      stem: "Grenby Ltd's joint process costs $50,000 a month, and runs whatever happens to its outputs. Joint product G is sold at split-off for $8,000 and has no further costs, but shows a loss once its share of joint costs is charged. If G were thrown away instead of sold, what would happen to Grenby's total profit?",
      options: ["Rise, as G's loss would be removed", "Stay the same, as joint costs do not change", "Fall by the joint costs apportioned to G", "Fall by $8,000"],
      answer: 3,
      wrong: { 0: "G's loss comes from an arbitrary share of joint costs that would still be paid by the other products.", 1: "Joint costs do not change, but G's $8,000 of revenue would be lost.", 2: "G's share of joint costs would not be saved; it would simply move to the other products." },
      why: "Joint costs are unchanged whatever is done with G, so throwing G away loses only its $8,000 of revenue. Apportioned losses are no guide to decisions.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3f-12", o: "c3f", type: "num", marks: 2, diff: 3,
      stem: "Morvah Ltd's joint process costs $50,000 a period and makes joint products P and Q. Each can be sold at split-off or processed further. If each product is dealt with in the way that earns the most, what is the total profit for the period, to the nearest $?",
      table: { caption: "Totals for the period ($)", head: ["Product", "Sales value at split-off", "Sales value after further processing", "Further processing costs"], rows: [["P", "25,000", "40,000", "12,000"], ["Q", "30,000", "38,000", "10,000"]] },
      answer: { value: 8000, dp: 0, unit: "$" },
      steps: ["P: extra revenue 40,000 − 25,000 = 15,000 > further cost 12,000, so process: net $28,000.", "Q: extra revenue 38,000 − 30,000 = 8,000 < further cost 10,000, so sell at split-off: $30,000.", "Total net revenue: 28,000 + 30,000 = $58,000.", "Profit: 58,000 − 50,000 = $8,000."],
      why: "Decide each product on its incremental revenue and costs, then deduct the joint costs once from the total.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3f-13", o: "c3f", type: "match", marks: 2, diff: 2,
      stem: "Bryn is deciding whether to refine a joint product further. Is each item relevant to the decision?",
      rows: ["Joint costs apportioned on sales value", "Extra packaging needed only for the refined product", "Head office costs recharged at a fixed amount whatever is decided", "Revenue lost by not selling at split-off"],
      cols: ["Relevant", "Not relevant"],
      answer: [1, 0, 1, 0],
      why: "Relevant items change with the decision: extra packaging is bought only if refined, and the split-off revenue is given up. Joint costs and a fixed recharge are the same either way.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3f-14", o: "c3f", type: "mc", marks: 2, diff: 3,
      stem: "Hartley Ltd has 5,000 kg of joint product H, worth $10 per kg at split-off. Further processing costs $3 per kg input and loses 20% of the input; the output sells for $18 per kg. What is the effect on profit of processing H further?",
      options: ["$25,000 increase", "$10,000 increase", "$7,000 increase", "$57,000 increase"],
      answer: 2,
      wrong: { 0: "This ignores the 20% loss, as if all 5,000 kg were sold at $18.", 1: "This charges the $3 cost only on the 4,000 kg of output instead of the 5,000 kg input.", 3: "This leaves out the $50,000 revenue given up by not selling at split-off." },
      why: "Output 5,000 × 80% = 4,000 kg × $18 = $72,000. Less split-off revenue $50,000 and further costs 5,000 × $3 = $15,000: a $7,000 increase.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3f-15", o: "c3f", type: "mc", marks: 2, diff: 2,
      stem: "Why are joint costs left out when deciding whether to process a joint product further?",
      options: ["They are incurred whichever option is chosen", "They are fixed costs", "They cannot be apportioned accurately", "They are smaller than further processing costs"],
      answer: 0,
      wrong: { 1: "Being fixed is not the reason: a fixed cost incurred only if processed is relevant.", 2: "Even a precise share would still be paid either way, so accuracy is not the point.", 3: "Their size does not matter; they are ignored because they do not change." },
      why: "Relevant costs are future costs that change with the decision. The joint process costs the same whether the product is sold at split-off or processed further.",
      rev: ['solve', 'fact']
    },

    // c3g: service organisations and service costing
    {
      id: "c3g-01", o: "c3g", type: "match", marks: 2, diff: 1,
      stem: "Match each example to the characteristic of services it shows.",
      rows: ["A hotel room left empty tonight cannot be sold tomorrow", "A haircut is given and received at the same time", "No two consultations with a doctor are quite the same", "A client cannot hold or inspect the advice of a lawyer"],
      cols: ["Intangibility", "Simultaneity", "Perishability", "Heterogeneity"],
      answer: [2, 1, 3, 0],
      why: "An empty room is lost capacity (perishability). Made and used together is simultaneity. Varying each time is heterogeneity. Having no physical form is intangibility.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3g-02", o: "c3g", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following organisations is LEAST likely to use service costing for its main output?",
      options: ["A hospital", "A bus operator", "A car manufacturer", "A hotel chain"],
      answer: 2,
      wrong: { 0: "A hospital provides care, a service, and may cost it per patient-day.", 1: "A bus operator provides transport, a service, and may cost it per passenger-km.", 3: "A hotel chain provides accommodation, a service, and may cost it per room-night." },
      why: "A car manufacturer makes physical goods, so its main output is costed with job, batch or process methods. It might still use service costing for internal services.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3g-03", o: "c3g", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are internal services that a manufacturer could cost using service costing?",
      options: ["Its staff canteen", "Its car assembly line", "A printing job for an outside customer", "Its IT help desk for other departments", "A batch of 500 chairs"],
      answer: [0, 3],
      wrong: { 1: "An assembly line makes goods, not an internal service.", 2: "A job done to an outside customer's order is costed by job costing.", 4: "A batch of identical goods is costed by batch costing." },
      why: "A canteen and an IT help desk serve other parts of the organisation, so service costing can find their cost per unit and charge it to users.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3g-04", o: "c3g", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following describes the perishability of services?",
      options: ["A service varies each time it is provided", "Unused capacity cannot be stored for later use", "A service has no physical form", "A service is made and used at the same time"],
      answer: 1,
      wrong: { 0: "Varying each time is heterogeneity.", 2: "Having no physical form is intangibility.", 3: "Being made and used together is simultaneity." },
      why: "Perishability means a service cannot be stored: capacity not used when it is available, such as an empty seat, is lost.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3g-05", o: "c3g", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is typical of the costs of a service organisation?",
      options: ["Direct materials are usually the largest cost", "Costs are easily traced to physical units of output", "Closing inventory of finished output is usually large", "Staff costs and fixed overheads make up most of the cost"],
      answer: 3,
      wrong: { 0: "Services use little material; staff are usually the largest cost.", 1: "Output is intangible, so costs are mostly indirect and hard to trace.", 2: "Services cannot be stored, so there is little or no inventory of output." },
      why: "Services depend on people and facilities, so staff costs and fixed, largely indirect overheads dominate, while materials are small.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3g-06", o: "c3g", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about service costing true or false?",
      rows: ["Services can usually be stored to meet peaks in demand", "Service costing can be used inside a manufacturing company", "A service organisation has no need for a cost unit", "Heterogeneity makes it harder to set standard costs for a service"],
      cols: ["True", "False"],
      answer: [1, 0, 1, 0],
      why: "Services are perishable, so they cannot be stored. Manufacturers use service costing for internal services. Every service needs a cost unit to measure cost per unit. Varying delivery makes standards harder to set.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3g-07", o: "c3g", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements:\n1. Because of simultaneity, a service usually cannot be checked for quality before the customer receives it.\n2. Because of intangibility, a service cannot be given a price.\nWhich is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: services are priced all the time; intangibility only means they have no physical form. Statement 1 is true.", 2: "Statement 2 is false: intangible services such as advice and transport are priced.", 3: "Statement 1 is true: a service made as it is used cannot be inspected first." },
      why: "Simultaneity means the service is produced as it is consumed, so there is no chance to inspect it first. Intangibility does not stop a service being priced.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3g-08", o: "c3g", type: "mc", marks: 2, diff: 1,
      stem: "Priya runs a firm of accountants. She notices that the same kind of tax return takes one junior four hours and another seven, and clients' returns differ in how complex they are. Which characteristic of services does this show?",
      options: ["Perishability", "Intangibility", "Heterogeneity", "Simultaneity"],
      answer: 2,
      wrong: { 0: "Perishability is about services that cannot be stored, not about variation.", 1: "Intangibility is about having no physical form.", 3: "Simultaneity is about being made and used at the same time." },
      why: "Heterogeneity means a service varies each time it is delivered, depending on who provides it and for whom, which makes standard times hard to set.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3g-09", o: "c3g", type: "mc", marks: 2, diff: 2,
      stem: "Why might a company work out the cost of its internal maintenance department?",
      options: ["To charge user departments and compare with buying the service outside", "To value its closing inventory of maintenance services", "To set the price of maintenance sold to outside customers", "To value the machines it maintains in its statement of financial position"],
      answer: 0,
      wrong: { 1: "Services cannot be stored, so there is no inventory of maintenance.", 2: "An internal department serves the company itself, not outside customers.", 3: "Machines are valued at cost less depreciation, not by the maintenance department's cost." },
      why: "Costing internal services lets an organisation charge users for what they use, control cost and compare with the price of buying the service from outside.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3g-10", o: "c3g", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are characteristics of services?",
      options: ["Homogeneity", "Intangibility", "Storability", "Perishability", "Uniform quality"],
      answer: [1, 3],
      wrong: { 0: "Services are heterogeneous: each delivery varies.", 2: "Services cannot be stored; that is perishability.", 4: "Services vary from one delivery to the next, so quality is not uniform." },
      why: "Services have no physical form (intangibility) and cannot be stored (perishability); they are also simultaneous and heterogeneous.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3g-11", o: "c3g", type: "match", marks: 2, diff: 2,
      stem: "Match each organisation's main activity to the costing method that fits it best.",
      rows: ["Decorators painting a client's house to the client's order", "A refinery producing petrol continuously", "A railway company carrying passengers", "A bakery producing 2,000 loaves of one kind in a run"],
      cols: ["Job", "Batch", "Process", "Service"],
      answer: [0, 2, 3, 1],
      why: "Work to one customer's order is a job. Continuous output through stages is process costing. Carrying passengers is a service. A run of identical items is a batch.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3g-12", o: "c3g", type: "mc", marks: 2, diff: 2,
      stem: "The Lyric Theatre has 400 seats. At Tuesday's show 150 were empty. What does this mean for its costing?",
      options: ["The empty seats are carried forward as inventory at cost", "The cost of the empty seats is charged to next week's shows", "Empty seats have no effect on the cost per seat sold", "Cost per seat sold is higher than cost per seat available"],
      answer: 3,
      wrong: { 0: "Services are perishable: an empty seat cannot be kept as inventory.", 1: "Capacity not used tonight is lost; its cost belongs to tonight's show.", 2: "The show's mostly fixed costs fall on fewer seats sold, so cost per seat sold rises." },
      why: "Because services are perishable, the cost of unused capacity cannot be stored and falls on the seats actually sold, so cost per seat sold exceeds cost per seat available.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3g-13", o: "c3g", type: "mc", marks: 2, diff: 1,
      stem: "Which term describes a service being produced and consumed at the same moment?",
      options: ["Heterogeneity", "Simultaneity", "Perishability", "Intangibility"],
      answer: 1,
      wrong: { 0: "Heterogeneity means each delivery varies.", 2: "Perishability means the service cannot be stored.", 3: "Intangibility means it has no physical form." },
      why: "Simultaneity, also called inseparability, means a service is produced and consumed at the same time, so the customer is usually present as it is made.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3g-14", o: "c3g", type: "mc", marks: 2, diff: 2,
      stem: "Why do service organisations usually hold little or no inventory of their output?",
      options: ["Services are consumed as they are produced", "Services cost less to make than goods", "Accounting standards forbid valuing services", "Services are always paid for in advance"],
      answer: 0,
      wrong: { 1: "Cost has nothing to do with whether output can be stored.", 2: "No rule forbids it; there is simply nothing to store.", 3: "Many services are paid for after delivery, and payment timing does not decide inventory." },
      why: "A service is produced as it is consumed and cannot be stored, so there is no finished output to hold in inventory.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3g-15", o: "c3g", type: "mc", marks: 2, diff: 2,
      stem: "Leona manages a hospital's laundry, which washes bed linen for every ward. Which statement about costing the laundry is correct?",
      options: ["Service costing does not apply, as the laundry has no outside customers", "Laundry costs are direct materials of the wards", "It is an internal service whose cost per kg washed can be charged to wards", "Its costs cannot be measured, as its output is intangible"],
      answer: 2,
      wrong: { 0: "Service costing applies to internal services as well as to those sold outside.", 1: "Washing linen is a service to the wards, not material used in them.", 3: "Intangible output can still be measured by a suitable cost unit, such as kg washed." },
      why: "The laundry provides a service to other departments. Its total cost divided by a measure such as kg washed gives a rate to charge each ward for what it uses.",
      rev: ['solve', 'fact']
    },

    // c3h: unit cost measures and service cost analysis
    {
      id: "c3h-01", o: "c3h", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are composite cost units?",
      options: ["Cost per meal served", "Cost per tonne-km", "Cost per student enrolled", "Cost per patient-day", "Cost per call handled"],
      answer: [1, 3],
      wrong: { 0: "A meal is a single measure, not two multiplied.", 2: "A student is a single measure.", 4: "A call is a single measure." },
      why: "A composite cost unit combines two measures: tonnes and kilometres, or patients and days. The others count one thing only.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3h-02", o: "c3h", type: "match", marks: 2, diff: 1,
      stem: "Match each organisation to the cost unit that suits it best.",
      rows: ["A haulage firm", "A hotel", "A hospital ward", "A bus company"],
      cols: ["Occupied room-night", "Passenger-km", "Tonne-km", "Patient-day"],
      answer: [2, 0, 3, 1],
      why: "Haulage cost depends on weight and distance (tonne-km), hotel cost on rooms filled each night, ward cost on patients and days of care, and bus cost on passengers and distance.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3h-03", o: "c3h", type: "num", marks: 2, diff: 1,
      stem: "Corby Haulage's van made four journeys last week. How many tonne-km did it carry in the week?",
      table: { caption: "Journeys last week", head: ["Journey", "Load (tonnes)", "Distance (km)"], rows: [["1", "4", "150"], ["2", "6", "80"], ["3", "2.5", "240"], ["4", "5", "90"]] },
      answer: { value: 2130, dp: 0, unit: "tonne-km" },
      steps: ["Journey 1: 4 × 150 = 600.", "Journey 2: 6 × 80 = 480.", "Journey 3: 2.5 × 240 = 600.", "Journey 4: 5 × 90 = 450.", "Total: 600 + 480 + 600 + 450 = 2,130 tonne-km."],
      why: "Tonne-km are worked out journey by journey, load × distance, then added.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3h-04", o: "c3h", type: "mc", marks: 2, diff: 2,
      stem: "Laxey Freight's lorry cost $4,040 to run in a week in which it made the journeys below. What was its cost per tonne-km?",
      table: { caption: "Journeys in the week", head: ["Journey", "Load (tonnes)", "Distance (km)"], rows: [["1", "10", "50"], ["2", "4", "200"], ["3", "6", "120"]] },
      options: ["$0.55", "$2.00", "$10.92", "$202.00"],
      answer: 1,
      wrong: { 0: "This multiplies total tonnes (20) by total km (370), giving 7,400 tonne-km.", 2: "This is cost per km (4,040 ÷ 370), ignoring the loads.", 3: "This is cost per tonne (4,040 ÷ 20), ignoring the distances." },
      why: "Tonne-km: 500 + 800 + 720 = 2,020. Cost per tonne-km: 4,040 ÷ 2,020 = $2.00.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3h-05", o: "c3h", type: "num", marks: 2, diff: 2,
      stem: "The Quay Hotel has 80 rooms and was open for all 30 nights of June, with an occupancy rate of 75%. Its costs for June were $54,000. What was the cost per occupied room-night, in $ to two decimal places?",
      answer: { value: 30, dp: 2, unit: "$" },
      steps: ["Room-nights available: 80 × 30 = 2,400.", "Occupied room-nights: 2,400 × 75% = 1,800.", "Cost per occupied room-night: 54,000 ÷ 1,800 = $30.00."],
      why: "The cost unit counts rooms actually occupied, so available room-nights are reduced by the occupancy rate before dividing total cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3h-06", o: "c3h", type: "mc", marks: 2, diff: 2,
      stem: "A bus seating 50 runs a 30 km route 8 times a day, 6 days a week, with an average of 40 passengers a trip. Its weekly cost is $8,640. What is the cost per passenger-km?",
      options: ["$0.12", "$4.50", "$6.00", "$0.15"],
      answer: 3,
      wrong: { 0: "This uses the 50 seats instead of the 40 passengers carried.", 1: "This is cost per passenger journey (8,640 ÷ 1,920), ignoring distance.", 2: "This is cost per bus-km (8,640 ÷ 1,440), ignoring passengers." },
      why: "Passenger-km: 8 × 6 = 48 trips × 40 passengers × 30 km = 57,600. Cost per passenger-km: 8,640 ÷ 57,600 = $0.15.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3h-07", o: "c3h", type: "mc", marks: 2, diff: 1,
      stem: "Why might cost per tonne-km be more useful to a haulier than cost per tonne carried?",
      options: ["It is easier to count than tonnes", "It ignores the fuel used", "It leaves out fixed costs", "Its cost depends on both weight and distance"],
      answer: 3,
      wrong: { 0: "Tonne-km need both loads and distances, so they take more work to count.", 1: "Fuel is part of the total cost divided by tonne-km.", 2: "Cost per tonne-km uses total cost, fixed costs included." },
      why: "A cost unit should reflect what drives cost. A haulier's costs rise with both the weight carried and the distance travelled, so a composite unit captures both.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3h-08", o: "c3h", type: "num", marks: 2, diff: 2,
      stem: "Ward 4 at Elmbank Hospital has 30 beds, which were 90% occupied over a 30-day month. What was the ward's cost per patient-day for the month, in $ to two decimal places?",
      table: { caption: "Ward 4 costs for the month", head: ["Cost", "$"], rows: [["Nursing staff", "62,000"], ["Drugs and dressings", "11,500"], ["Catering", "8,900"], ["Share of hospital overheads", "14,800"]] },
      answer: { value: 120, dp: 2, unit: "$" },
      steps: ["Total cost: 62,000 + 11,500 + 8,900 + 14,800 = $97,200.", "Patient-days: 30 beds × 30 days × 90% = 810.", "Cost per patient-day: 97,200 ÷ 810 = $120.00."],
      why: "Add every cost for the period, then divide by the patient-days actually provided: beds × days × occupancy.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3h-09", o: "c3h", type: "mc", marks: 2, diff: 3,
      stem: "Last month a staff canteen served 12,000 meals. Its costs were food $18,000 (which varies with meals), staff $12,000 and other costs $6,000, both fixed. What will the cost per meal be next month if 15,000 meals are served and cost behaviour is unchanged?",
      options: ["$2.70", "$3.00", "$2.40", "$1.50"],
      answer: 0,
      wrong: { 1: "This treats all costs as variable, so the cost per meal stays at 36,000 ÷ 12,000.", 2: "This treats all costs as fixed: 36,000 ÷ 15,000.", 3: "This is the food cost per meal only, leaving out the fixed costs." },
      why: "Food is $1.50 a meal: 15,000 × 1.50 = $22,500. Fixed costs stay $18,000. Total $40,500 ÷ 15,000 = $2.70 per meal.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3h-10", o: "c3h", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about service cost units true or false?",
      rows: ["Total tonne-km equal total tonnes carried × total km travelled", "A composite cost unit combines two measures of activity", "If most costs are fixed, cost per occupied bed-night falls as occupancy rises", "A service can only ever have one suitable cost unit"],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Tonne-km are found journey by journey, not from totals. Composite units multiply two measures. Fixed costs spread over more occupied nights lower the unit cost. Several units may suit a service; choose the one that fits what drives cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3h-11", o: "c3h", type: "num", marks: 2, diff: 2,
      stem: "Speedwell Deliveries runs one van that travels 60,000 km a year. What is its cost per km, in $ to two decimal places?",
      table: { caption: "Annual costs of the van", head: ["Cost", "Amount"], rows: [["Driver's wages", "$36,000 a year"], ["Depreciation", "$9,000 a year"], ["Insurance", "$3,000 a year"], ["Fuel", "$0.25 per km"], ["Maintenance", "$0.10 per km"]] },
      answer: { value: 1.15, dp: 2, unit: "$" },
      steps: ["Fixed costs: 36,000 + 9,000 + 3,000 = $48,000.", "Variable costs: 60,000 × (0.25 + 0.10) = $21,000.", "Total cost: 48,000 + 21,000 = $69,000.", "Cost per km: 69,000 ÷ 60,000 = $1.15."],
      why: "Cost per unit is total cost for the period, fixed and variable together, divided by the units provided in it.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3h-12", o: "c3h", type: "mc", marks: 2, diff: 1,
      stem: "Which cost unit best suits a staff canteen?",
      options: ["Cost per kg of food bought", "Cost per canteen employee", "Cost per meal served", "Cost per square metre of floor space"],
      answer: 2,
      wrong: { 0: "Food bought is an input, not the service provided, and ignores staff costs.", 1: "The number of canteen staff measures an input, not the output.", 3: "Floor space measures the size of the canteen, not what it provides." },
      why: "A cost unit should measure the service provided and what drives its cost. A canteen provides meals, so cost per meal served fits best.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3h-13", o: "c3h", type: "num", marks: 2, diff: 2,
      stem: "Ostler Coaches made three journeys on Saturday at a total cost of $3,712. What was the cost per passenger-km, in $ to two decimal places?",
      table: { caption: "Saturday's journeys", head: ["Journey", "Passengers", "Distance (km)"], rows: [["1", "45", "120"], ["2", "30", "300"], ["3", "52", "80"]] },
      answer: { value: 0.2, dp: 2, unit: "$" },
      steps: ["Journey 1: 45 × 120 = 5,400.", "Journey 2: 30 × 300 = 9,000.", "Journey 3: 52 × 80 = 4,160.", "Total: 18,560 passenger-km.", "Cost per passenger-km: 3,712 ÷ 18,560 = $0.20."],
      why: "Passenger-km are found journey by journey, passengers × distance, then added, and total cost is divided by the total.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3h-14", o: "c3h", type: "mc", marks: 2, diff: 3,
      stem: "The Larch Inn has 50 rooms, is open 30 nights a month and has fixed costs of $45,000 a month; it has no variable costs. If occupancy rises from 60% to 75%, by how much does the cost per occupied room-night fall?",
      options: ["$40.00", "$7.50", "$0.00", "$10.00"],
      answer: 3,
      wrong: { 0: "$40.00 is the new cost per occupied room-night, not the fall.", 1: "This takes 15% of the old cost of $50, as if cost fell in proportion to the rise in occupancy.", 2: "This divides by rooms available (1,500), which does not change with occupancy." },
      why: "At 60%: 1,500 × 60% = 900 room-nights, 45,000 ÷ 900 = $50. At 75%: 1,125, 45,000 ÷ 1,125 = $40. The fall is $10.00.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3h-15", o: "c3h", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements:\n1. Cost per patient-day ignores how much care each patient needs, so wards should be compared on it with caution.\n2. A service's cost per unit is its total cost for the period divided by the cost units provided in the period.\nWhich is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also true: it is the basic calculation of service cost per unit.", 1: "Statement 1 is also true: a patient-day in intensive care uses far more than one on a general ward.", 3: "Both statements are true." },
      why: "Cost per unit is total cost ÷ units provided, but units such as patient-days hide differences in the work each needs, so comparisons must be of like with like.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3d-16", o: "c3d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about process losses true or false?",
      rows: ["Normal loss is valued at the full cost per unit","An abnormal gain reduces profit","Abnormal loss units are valued at their scrap value only"],
      cols: ["True","False"],
      answer: [1,1,1],
      why: "All three are false. Normal loss carries only its scrap value (or nil); an abnormal gain is credited to profit; abnormal loss is valued at the cost per expected unit, the same as good output.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3g-16", o: "c3g", type: "mr", marks: 2, diff: 1,
      stem: "Fernhill Hotels sells rooms, meals and spa treatments. Which TWO of the following correctly describe services such as these?",
      options: ["Perishability: an unused hotel room tonight cannot be stored","Homogeneity: each service is the same as the last","Intangibility: there is nothing physical to own","Services are made first and held in inventory"],
      answer: [0,2],
      wrong: {"1":"Services are heterogeneous: each one differs, as people deliver them.","3":"Services are consumed as they are produced, so they cannot be stored."},
      why: "Services are intangible, perishable, heterogeneous and produced and consumed at once (simultaneity).",
      rev: ['solve', 'fact']
    },
    {
      id: "c3h-16", o: "c3h", type: "num", marks: 2, diff: 2,
      stem: "Branwell Coaches runs a route on which each journey is 120 km. Each coach has 50 seats. On a typical day there are 4 peak journeys at 90% of seats filled and 6 off-peak journeys at 40% filled. The cost of running the route for a day is $6,120. What is the cost per passenger-km? Give your answer in $ to two decimal places.",
      answer: {"value":0.17,"dp":2,"unit":"$"},
      steps: [
        "Peak: 4 journeys x 120 km x (50 x 90% = 45 passengers) = 21,600 passenger-km.",
        "Off-peak: 6 x 120 km x (50 x 40% = 20 passengers) = 14,400 passenger-km.",
        "Total = 36,000 passenger-km.",
        "Cost per passenger-km = $6,120 / 36,000 = $0.17."
      ],
      why: "Passenger-km = journeys x distance x passengers carried. Each type of journey is weighted by its own load before adding, then the cost is divided by the total.",
      rev: ['solve', 'fact']
    },
    {
      id: "c3h-17", o: "c3h", type: "mc", marks: 2, diff: 2,
      stem: "Kelso Trams runs a 10 km route with trams that carry up to 200 passengers. In a week there are 300 peak journeys, each 85% full, and 500 off-peak journeys, each 35% full. How many passenger-km did Kelso carry in the week?",
      options: ["1,600,000","960,000","860,000","86,000"],
      answer: 2,
      wrong: {"0":"This assumes every tram ran full.","1":"This uses the simple average load of 60% for every journey, not weighting by the number of journeys.","3":"This counts passenger-journeys and leaves out the 10 km."},
      why: "Peak: 300 x 10 x 170 = 510,000; off-peak: 500 x 10 x 70 = 350,000. Total 860,000 passenger-km.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: []
};
