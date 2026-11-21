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
        { h: "Batches", t: "A batch is costed like a job, including its **setup cost**. **Cost per unit = total batch cost ÷ units in the batch**. If some items are rejected and worthless, divide by the **good** units." }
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
        { wrong: "Divide batch cost by units started.", right: "When rejects have no value, divide by good units, so the good units carry the rejects' cost." },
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
      rev: []
    },
    {
      id: "c3a-02", o: "c3a", type: "mc", marks: 2, diff: 1,
      stem: "Selby Footwear makes school shoes in runs of 400 pairs of one size and style. Each run is set up, made and costed separately. Which costing method fits best?",
      options: ["Job costing", "Batch costing", "Process costing", "Service costing"],
      answer: 1,
      wrong: { 0: "Job costing has a unique order as the cost unit; here the cost unit is a group of identical pairs.", 2: "Process costing averages a period's costs over continuous output; each run here is costed on its own.", 3: "Service costing is for services, not manufactured goods." },
      why: "Each run is a group of identical items that keeps its identity through production, so it is a batch. The cost per pair is the run's cost divided by 400.",
      rev: []
    },
    {
      id: "c3a-03", o: "c3a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are features of job costing?",
      options: ["Output is a flow of identical units", "Work is done to the customer's own specification", "Costs are averaged over all output of the period", "Each job stays separately identifiable as it is worked on", "Each job normally takes several years to complete"],
      answer: [1, 3],
      wrong: { 0: "Identical units in a continuous flow point to process costing.", 2: "Averaging over a period is process costing; job costing collects costs for each job.", 4: "Jobs are usually short; work lasting years for one customer is contract costing." },
      why: "A job is done to a customer's special requirements and stays identifiable throughout, so its costs can be collected on its own job cost card.",
      rev: []
    },
    {
      id: "c3a-04", o: "c3a", type: "match", marks: 2, diff: 1,
      stem: "Match each business to the costing method that fits it best.",
      rows: ["A garage repairing accident-damaged cars", "An oil refinery", "A toy maker producing 1,000 identical dolls in each run", "A builder extending a client's house"],
      cols: ["Job costing", "Batch costing", "Process costing"],
      answer: [0, 2, 1, 0],
      why: "Repairs and house extensions are one-off customer orders: jobs. A run of identical dolls is a batch. Refining is a continuous flow of identical output: process costing.",
      rev: []
    },
    {
      id: "c3a-05", o: "c3a", type: "mc", marks: 2, diff: 1,
      stem: "In batch costing, how is the cost of one item found?",
      options: ["The materials and labour recorded for that item alone", "Total process costs of the period ÷ output of the period", "Total cost of the batch ÷ number of batches made in the year", "Total cost of the batch ÷ number of units in the batch"],
      answer: 3,
      wrong: { 0: "Items in a batch are not costed one by one; they share the batch's cost.", 1: "This is the average cost per unit of process costing.", 2: "Dividing by the number of batches gives an average batch cost, not a cost per item." },
      why: "The batch is the cost unit. Its costs, including setup, are collected on one batch cost card, then divided by the number of units in it.",
      rev: []
    },
    {
      id: "c3a-06", o: "c3a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements:\n1. An accountancy firm can use job costing, treating each client assignment as a job.\n2. Batch costing treats a group of identical items as the cost unit.\nWhich is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: the batch is the cost unit.", 1: "Statement 1 is also correct: service firms use job costing for separate assignments.", 3: "Both statements are correct." },
      why: "Job costing fits any separately identifiable piece of work, including a client assignment. In batch costing the batch is the cost unit and its cost is shared over its items.",
      rev: []
    },
    {
      id: "c3a-07", o: "c3a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about job costing true or false?",
      rows: ["Costs are collected on a job cost card for each job", "Production overhead is charged to jobs at a predetermined absorption rate", "Costs are collected for the period and averaged over all jobs", "A price is usually quoted from an estimate of the job's cost"],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "Each job has its own cost card, absorbs overhead at a predetermined rate and is usually priced from an estimate. Averaging a period's costs over output is process costing.",
      rev: []
    },
    {
      id: "c3a-08", o: "c3a", type: "mc", marks: 2, diff: 1,
      stem: "In batch costing, what is the cost unit?",
      options: ["The batch", "Each single item in the batch", "The production department", "The accounting period"],
      answer: 0,
      wrong: { 1: "An item's cost comes from dividing the batch's cost; the item is not costed on its own.", 2: "A department is a cost centre, not a cost unit.", 3: "A period is the time over which costs are collected, not a cost unit." },
      why: "In batch costing the whole batch of identical items is costed as one unit, like a job. The cost per item is then the batch cost divided by its units.",
      rev: []
    },
    {
      id: "c3a-09", o: "c3a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following businesses is LEAST likely to use job costing?",
      options: ["A plumber repairing leaks for households", "A sugar refinery", "A garage servicing customers' cars", "A dressmaker making bespoke wedding dresses"],
      answer: 1,
      wrong: { 0: "Each repair is a separate customer order, so job costing fits.", 2: "Each service is a separate job for one customer's car.", 3: "Each bespoke dress is made to one customer's needs: a job." },
      why: "A sugar refinery makes identical output in a continuous flow, which suits process costing. The other three do separate work for each customer.",
      rev: []
    },
    {
      id: "c3a-10", o: "c3a", type: "mc", marks: 2, diff: 2,
      stem: "Why do firms that use job costing usually estimate a job's cost before work starts?",
      options: ["Because overhead cannot be absorbed once a job ends", "So that actual costs need not be recorded", "To find the period's average cost per unit", "To quote a price, as each job differs and has no list price"],
      answer: 3,
      wrong: { 0: "Overhead is absorbed as work is done; the estimate is not needed for that.", 1: "Actual costs are still recorded and compared with the estimate.", 2: "An average cost per unit for the period belongs to process costing." },
      why: "Jobs are made to each customer's needs, so there is no standard price. The firm estimates the cost, adds profit and quotes, then checks actual costs against the estimate.",
      rev: []
    },
    {
      id: "c3a-11", o: "c3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are features of batch costing?",
      options: ["A batch is a group of identical items made together", "Each item in a batch has its own cost card", "Output loses its identity in a continuous flow", "The batch keeps its identity through production", "Only the first item of a batch carries the setup cost"],
      answer: [0, 3],
      wrong: { 1: "There is one cost card for the whole batch, not one per item.", 2: "Output in a continuous flow describes process costing.", 4: "Setup is a cost of the whole batch and is shared by all its items." },
      why: "A batch is a group of identical items made together that stays identifiable through production, so it can be costed as one unit.",
      rev: []
    },
    {
      id: "c3a-12", o: "c3a", type: "mc", marks: 2, diff: 2,
      stem: "Kerridge Components makes brackets in batches. Each batch needs a machine setup costing $600, whatever the batch size. What happens to the setup cost per bracket if batches of 2,000 are made instead of 1,000?",
      options: ["It doubles, from $0.30 to $0.60", "It stays at $0.60, as setup is charged per item", "It halves, from $0.60 to $0.30", "It falls to nil, as setup is a period cost"],
      answer: 2,
      wrong: { 0: "This gets the direction wrong: a bigger batch spreads the same setup cost more thinly.", 1: "Setup is fixed per batch, not charged per item.", 3: "Setup is a cost of each batch and is charged to it." },
      why: "Setup is a fixed cost of each batch: $600 ÷ 1,000 = $0.60 per bracket, but $600 ÷ 2,000 = $0.30. Larger batches lower the setup cost per item.",
      rev: []
    },
    {
      id: "c3a-13", o: "c3a", type: "mc", marks: 2, diff: 1,
      stem: "Job costing is used where work is done ________.\nWhich words correctly complete this sentence?",
      options: ["in a continuous flow of identical units", "to meet a customer's special requirements", "in runs of identical items for stock", "by several processes in a fixed order"],
      answer: 1,
      wrong: { 0: "A continuous flow of identical units calls for process costing.", 2: "Runs of identical items are batches.", 3: "Output passing through processes in turn suits process costing." },
      why: "Job costing applies to separate pieces of work carried out to each customer's own requirements, each costed as its own unit.",
      rev: []
    },
    {
      id: "c3a-14", o: "c3a", type: "match", marks: 2, diff: 2,
      stem: "Does each feature belong to job costing, batch costing or both?",
      rows: ["The cost unit is a single, unique order or task", "An item's cost is found by dividing by the number of identical items", "Production overhead is absorbed at a predetermined rate"],
      cols: ["Job costing", "Batch costing", "Both"],
      answer: [0, 1, 2],
      why: "A job is one unique order. A batch's cost is divided by its identical units to cost each item. Both methods absorb production overhead at a predetermined rate.",
      rev: []
    },
    {
      id: "c3a-15", o: "c3a", type: "mc", marks: 2, diff: 2,
      stem: "Tomas runs a furniture workshop. He makes one-off dining tables to customers' designs and, for a retailer, runs of 50 identical stools. Which costing methods should he use?",
      options: ["Batch costing for the tables, job costing for the stools", "Process costing for the tables, batch costing for the stools", "Process costing for both", "Job costing for the tables, batch costing for the stools"],
      answer: 3,
      wrong: { 0: "This swaps them: each table is a unique order and each run of stools is a group of identical items.", 1: "One-off tables are not a continuous flow, so process costing does not fit them.", 2: "Neither product is made in a continuous flow of output." },
      why: "Each table is unique and made to a customer's design: a job. Each run of 50 identical stools is costed as a batch.",
      rev: []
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
      rev: []
    },
    {
      id: "c3b-02", o: "c3b", type: "mc", marks: 2, diff: 2,
      stem: "Pellmont Ltd prices jobs by adding administration overhead of 20% of production cost, then a mark-up of 25% on total cost. What price should it quote for Job 9?",
      table: { caption: "Pellmont Ltd: Job 9", head: ["Item", "Detail"], rows: [["Direct materials", "$2,400"], ["Direct labour", "80 hours at $20 an hour"], ["Production overhead", "Absorbed at $12.50 per direct labour hour"]] },
      options: ["$6,250", "$7,250", "$7,500", "$8,000"],
      answer: 2,
      wrong: { 0: "Leaves out the administration overhead: $5,000 × 1.25.", 1: "Adds the mark-up on production cost ($1,250) rather than on total cost.", 3: "Treats 25% as a margin on price ($6,000 ÷ 0.75) rather than a mark-up on cost." },
      why: "Production cost = $2,400 + $1,600 + $1,000 = $5,000. Administration 20% = $1,000, so total cost = $6,000. Price = $6,000 × 1.25 = $7,500.",
      rev: []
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
      rev: []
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
      rev: []
    },
    {
      id: "c3b-05", o: "c3b", type: "mc", marks: 2, diff: 2,
      stem: "A batch of 250 jackets at Dunmore Garments had the costs below. Production overhead is absorbed at $9 per machine hour. What is the cost of one jacket?",
      table: { caption: "Dunmore Garments: one batch of 250 jackets", head: ["Item", "Detail"], rows: [["Direct materials", "$1,750"], ["Direct labour (40 hours)", "$640"], ["Setup for the batch", "$310"], ["Machine hours", "30"]] },
      options: ["$10.64", "$10.80", "$11.88", "$12.24"],
      answer: 2,
      wrong: { 0: "Leaves out the $310 setup cost, which belongs to the batch.", 1: "Leaves out the production overhead absorbed (30 × $9 = $270).", 3: "Absorbs overhead on the 40 labour hours instead of the 30 machine hours." },
      why: "Overhead = 30 × $9 = $270. Batch cost = $1,750 + $640 + $310 + $270 = $2,970, so each jacket costs $2,970 ÷ 250 = $11.88.",
      rev: []
    },
    {
      id: "c3b-06", o: "c3b", type: "mc", marks: 2, diff: 3,
      stem: "Job 30 at Wexley Print took 50 direct labour hours, 10 of them overtime worked because the customer asked for early delivery. The basic rate is $16 an hour and overtime is paid at time and a half. What direct labour cost should be charged to Job 30?",
      options: ["$800", "$880", "$1,040", "$1,200"],
      answer: 1,
      wrong: { 0: "Sends the overtime premium to overhead, which is right only when overtime comes from the general workload, not one customer's request.", 2: "Adds the full overtime pay for 10 hours on top of basic pay for all 50, counting their basic pay twice.", 3: "Pays all 50 hours at time and a half; only 10 hours were overtime." },
      why: "Overtime the customer asked for is a direct cost of the job: 50 × $16 = $800 basic plus a premium of 10 × $8 = $80, giving $880.",
      rev: []
    },
    {
      id: "c3b-07", o: "c3b", type: "match", marks: 2, diff: 1,
      stem: "Which document records each of these costs for a job?",
      rows: ["Materials issued from stores to the job", "Hours an employee spends on the job", "Unused materials sent back from the job to stores"],
      cols: ["Materials requisition note", "Materials returned note", "Job card (time sheet)", "Goods received note"],
      answer: [0, 2, 1],
      why: "A requisition note charges issued materials to a job; a returned note takes unused materials off it; a job card records time spent on it. A goods received note records deliveries from suppliers.",
      rev: []
    },
    {
      id: "c3b-08", o: "c3b", type: "mc", marks: 2, diff: 2,
      stem: "Halden Joinery had to rework part of Job 77 because the customer changed the design after work had started. How should the cost of the rework be treated?",
      options: ["Charged to Job 77 as a cost of that job", "Included in production overhead absorbed by all jobs", "Written off to profit or loss as an abnormal cost", "Left out of costs, as rework adds no value"],
      answer: 0,
      wrong: { 1: "Normal rework that arises across all jobs goes into overhead; this rework was caused by one customer.", 2: "Abnormal rework caused by the firm's own failures is written off; this came from the customer's change.", 3: "Rework uses real resources, so its cost must be recorded." },
      why: "A cost caused by one customer's request is a cost of that job, so it goes on Job 77's cost card and can be recovered in its price.",
      rev: []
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
      rev: []
    },
    {
      id: "c3b-10", o: "c3b", type: "mc", marks: 2, diff: 2,
      stem: "Fordham Builders has four jobs at its year end. What is the value of its work in progress?",
      table: { caption: "Fordham Builders: jobs at the year end", head: ["Job", "Costs to date ($)", "Status"], rows: [["J30", 4000, "Finished and delivered"], ["J31", 2600, "Unfinished"], ["J32", 1900, "Unfinished"], ["J33", 3100, "Finished, awaiting delivery"]] },
      options: ["$4,500", "$7,100", "$7,600", "$11,600"],
      answer: 0,
      wrong: { 1: "This is the cost of the finished jobs, J30 and J33.", 2: "Includes J33, which is finished: it is finished goods, not work in progress.", 3: "Adds every job; only unfinished jobs are work in progress." },
      why: "Work in progress is the cost to date of jobs not yet finished: J31 and J32, $2,600 + $1,900 = $4,500.",
      rev: []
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
      rev: []
    },
    {
      id: "c3b-12", o: "c3b", type: "num", marks: 2, diff: 2,
      stem: "Calder Glass made a batch of 600 vases at a total cost of $6,820. On inspection, 12 vases were cracked and had no value. What is the cost of each good vase, to two decimal places?",
      answer: { value: 11.6, dp: 2, unit: "$" },
      steps: [
        "Good vases = 600 − 12 = 588.",
        "Cost per good vase = $6,820 ÷ 588 = $11.5986.",
        "Rounded to two decimal places: $11.60."
      ],
      why: "Worthless rejects have no value to carry cost, so the whole batch cost is spread over the good units. Dividing by 600 ($11.37) would understate their cost.",
      rev: []
    },
    {
      id: "c3b-13", o: "c3b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are added to the production cost of Job 88 on its job cost card?",
      options: ["The actual production overhead of the month, shared over the month's jobs", "Materials issued to Job 88 from stores", "Commission paid to the salesperson who won the order", "Production overhead absorbed on Job 88's hours at the predetermined rate", "The cost of materials sent back to stores from Job 88"],
      answer: [1, 3],
      wrong: { 0: "Jobs absorb overhead at a predetermined rate, not the actual overhead of the month.", 2: "Sales commission is a selling cost, not a production cost.", 4: "Returned materials are taken off the job's cost, not added to it." },
      why: "Production cost on a job card is the materials issued to the job, its direct labour and expenses, and production overhead absorbed at the predetermined rate.",
      rev: []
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
      rev: []
    },
    {
      id: "c3b-15", o: "c3b", type: "mc", marks: 2, diff: 3,
      stem: "Lowther Engineering absorbs production overhead at a predetermined rate per direct labour hour. Job 64 took 35 labour hours. How much overhead should be absorbed into Job 64?",
      table: { caption: "Lowther Engineering: production overhead for the year", head: ["", "Budget", "Actual"], rows: [["Production overhead", "$180,000", "$196,000"], ["Direct labour hours", "12,000", "12,250"]] },
      options: ["$560.00", "$514.29", "$571.67", "$525.00"],
      answer: 3,
      wrong: { 0: "Uses the actual rate ($196,000 ÷ 12,250 = $16); jobs absorb at the predetermined, budgeted rate.", 1: "Divides budgeted overhead by actual hours, mixing budget and actual.", 2: "Divides actual overhead by budgeted hours, mixing actual and budget." },
      why: "Predetermined rate = budgeted overhead ÷ budgeted hours = $180,000 ÷ 12,000 = $15 an hour. Job 64 absorbs 35 × $15 = $525.",
      rev: []
    },

    // c3c: process costing and where it fits
    {
      id: "c3c-01", o: "c3c", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are features of process costing?",
      options: ["Output is homogeneous: the units are identical", "Each unit is made to a customer's specification", "The output of one process becomes the input of the next", "Each unit has its own cost card", "Costs are collected for each customer order"],
      answer: [0, 2],
      wrong: { 1: "Work to a customer's specification suits job costing.", 3: "Identical units are not costed one by one; costs are collected per process.", 4: "Collecting costs per order is job costing." },
      why: "Process costing is used for identical units made continuously, often passing through a series of processes, with each process's output becoming the next one's input.",
      rev: []
    },
    {
      id: "c3c-02", o: "c3c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following businesses is most likely to use process costing?",
      options: ["A wedding caterer", "A kitchen design studio", "A paint manufacturer", "A car repair garage"],
      answer: 2,
      wrong: { 0: "Each wedding is a separate order for one customer: job costing.", 1: "Each kitchen design is a one-off job for one client.", 3: "Each repair is a separate job." },
      why: "Paint is made continuously in large volumes of identical output, often through mixing and tinting processes, which is what process costing is for.",
      rev: []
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
      rev: []
    },
    {
      id: "c3c-04", o: "c3c", type: "mc", marks: 2, diff: 2,
      stem: "In April the Blending process at Orwell Foods turned 6,000 kg of materials into 6,000 kg of output, with no losses. Production overhead is absorbed at 120% of direct labour cost. What is the cost per kg of output?",
      table: { caption: "Orwell Foods: Blending, April", head: ["Item", "Detail"], rows: [["Materials", "6,000 kg at $3.10 a kg"], ["Direct labour", "900 hours at $16 an hour"]] },
      options: ["$5.50", "$5.68", "$8.38", "$9.22"],
      answer: 2,
      wrong: { 0: "Leaves out the production overhead.", 1: "Treats 120% as $1.20 per labour hour (900 × $1.20 = $1,080).", 3: "Absorbs overhead at 120% of materials cost instead of labour cost." },
      why: "Materials $18,600 + labour $14,400 + overhead 120% × $14,400 = $17,280 gives $50,280. Cost per kg = $50,280 ÷ 6,000 = $8.38.",
      rev: []
    },
    {
      id: "c3c-05", o: "c3c", type: "match", marks: 2, diff: 1,
      stem: "On which side of a process account is each item entered?",
      rows: ["Materials put into the process", "Conversion costs of the process", "Completed output passed to the next process"],
      cols: ["Debit", "Credit"],
      answer: [0, 0, 1],
      why: "A process account is debited with what goes in (materials, labour and overhead) and credited with what comes out (output passed on), in units and in $.",
      rev: []
    },
    {
      id: "c3c-06", o: "c3c", type: "mc", marks: 2, diff: 2,
      stem: "The output of Process 1 is transferred to Process 2. How is it recorded in the Process 2 account?",
      options: ["A credit, at its full Process 1 cost", "A debit, at its full Process 1 cost", "A debit, at its raw materials cost only", "Nothing, as Process 1 already costed it"],
      answer: 1,
      wrong: { 0: "It is a credit in the Process 1 account, which it leaves; it enters Process 2 as a debit.", 2: "All of Process 1's costs, including conversion costs, travel with the output.", 3: "Process 2 must carry the cost of its input, or its output would be undervalued." },
      why: "Output transferred from Process 1 is input material for Process 2, so it is debited there at its full cost, and Process 2 adds its own costs on top.",
      rev: []
    },
    {
      id: "c3c-07", o: "c3c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements:\n1. Process costing suits work in which each unit is built to a customer's own design.\n2. In process costing, the cost per unit is an average of the period's costs over the period's output.\nWhich is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false: work built to a customer's design suits job costing.", 2: "Statement 1 is false.", 3: "Statement 2 is correct." },
      why: "Process costing is for identical units made continuously, so it averages a period's costs over the period's output. Customer-designed units are jobs.",
      rev: []
    },
    {
      id: "c3c-08", o: "c3c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about process costing true or false?",
      rows: ["It cannot be used where output passes through several processes", "Costs are collected by process rather than by unit", "The cost of the final output includes the costs of earlier processes", "Each unit of output can be traced and costed separately"],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Process costing collects costs per process, and each process passes its output at full cost to the next, so final output carries all earlier costs. Identical units are not costed one by one.",
      rev: []
    },
    {
      id: "c3c-09", o: "c3c", type: "mc", marks: 2, diff: 1,
      stem: "In process costing, the costs of a period are collected for each ________ and averaged over the units it produces.\nWhich word correctly completes this sentence?",
      options: ["process", "job", "batch", "customer"],
      answer: 0,
      wrong: { 1: "Collecting costs per job is job costing.", 2: "Collecting costs per batch is batch costing.", 3: "Process output is usually made for stock, not for a named customer." },
      why: "Process costing builds up the costs of each process for a period and divides them by that process's output to give an average cost per unit.",
      rev: []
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
      rev: []
    },
    {
      id: "c3c-11", o: "c3c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is LEAST suited to process costing?",
      options: ["A brewery", "An oil refinery", "A detergent maker", "A boatyard building yachts to order"],
      answer: 3,
      wrong: { 0: "Beer is brewed in large volumes of identical output through set stages.", 1: "Refining is a continuous flow of identical output.", 2: "Detergent is mixed continuously in identical units." },
      why: "Yachts built to order are unique and separately identifiable, so job costing fits. The others make identical output continuously.",
      rev: []
    },
    {
      id: "c3c-12", o: "c3c", type: "mc", marks: 2, diff: 2,
      stem: "Why does process costing average costs over output rather than trace them to each unit?",
      options: ["Law requires manufacturers to use average costs", "The units are identical and made in a continuous flow", "Averaging always gives a lower cost per unit", "Each customer fixes the unit price in advance"],
      answer: 1,
      wrong: { 0: "No law requires average costing; it is chosen because it fits the production.", 2: "Averaging shares the same total cost; it does not lower it.", 3: "Prices are not the reason, and output is often made for stock." },
      why: "When identical units flow continuously through a process, tracing costs to each unit is impractical and pointless, so the period's costs are averaged.",
      rev: []
    },
    {
      id: "c3c-13", o: "c3c", type: "mc", marks: 2, diff: 3,
      stem: "Process B at Hollin Plastics receives units from Process A. In May there were no losses. What is the cost per unit of Process B's output?",
      table: { caption: "Hollin Plastics: Process B, May", head: ["Item", "Detail"], rows: [["Received from Process A", "3,000 units at $9 each"], ["Materials added", "$4,500"], ["Direct labour", "$6,000"], ["Production overhead", "Absorbed at 50% of direct labour cost"], ["Output", "3,000 units"]] },
      options: ["$14.25", "$13.50", "$12.50", "$4.50"],
      answer: 1,
      wrong: { 0: "Absorbs overhead at 50% of materials and labour together ($5,250) rather than labour only.", 2: "Leaves out the production overhead of $3,000.", 3: "Leaves out the $27,000 transferred in from Process A." },
      why: "Costs = $27,000 transferred in + $4,500 + $6,000 + overhead 50% × $6,000 = $3,000, a total of $40,500. Cost per unit = $40,500 ÷ 3,000 = $13.50.",
      rev: []
    },
    {
      id: "c3c-14", o: "c3c", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following situations suit process costing?",
      options: ["Each order is built to a customer's own plan", "Large volumes of identical output", "Each item is unique and of high value", "Work is done as separate assignments for clients", "Production runs continuously"],
      answer: [1, 4],
      wrong: { 0: "Building to a customer's own plan suits job costing.", 2: "Unique, high-value items are costed as jobs.", 3: "Separate client assignments are jobs." },
      why: "Process costing fits continuous production of large volumes of identical units, where costs are best collected per process and averaged.",
      rev: []
    },
    {
      id: "c3c-15", o: "c3c", type: "mc", marks: 2, diff: 2,
      stem: "Maya, an accountant at Brookfield Juices, finds that 5,000 litres of juice were made in July at a total cost of $7,750, with no losses. At the month end 1,200 litres are unsold; juice sells for $2.10 a litre. At what amount should the unsold juice be valued?",
      options: ["$1,860", "$2,520", "$5,890", "$7,750"],
      answer: 0,
      wrong: { 1: "Values the juice at selling price; inventory is valued at cost.", 2: "This is the cost of the 3,800 litres sold, not the unsold juice.", 3: "This is the cost of all output, not only the unsold litres." },
      why: "Cost per litre = $7,750 ÷ 5,000 = $1.55. The 1,200 unsold litres are valued at 1,200 × $1.55 = $1,860.",
      rev: []
    },

    // c3d: normal loss, abnormal loss and abnormal gain
    {
      id: "c3d-01", o: "c3d", type: "mc", marks: 2, diff: 1,
      stem: "What is a normal loss in process costing?",
      options: ["Any loss that is sold as scrap", "A loss above the level the process is expected to have", "The loss a process is expected to have, set as a share of input", "A loss caused by staff mistakes or machine breakdowns"],
      answer: 2,
      wrong: { 0: "Abnormal loss can be sold as scrap too; selling for scrap does not make a loss normal.", 1: "Loss above the expected level is abnormal loss.", 3: "Losses from mistakes or breakdowns are unexpected, so they are abnormal." },
      why: "Normal loss is the loss expected under efficient working, such as evaporation, usually stated as a percentage of input. Its cost is borne by good output.",
      rev: []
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
      rev: []
    },
    {
      id: "c3d-03", o: "c3d", type: "mc", marks: 2, diff: 2,
      stem: "The data below is for one process. What value is given to the abnormal loss in the process account?",
      table: { caption: "One process for the month", head: ["Item", "Detail"], rows: [["Input", "5,000 units"], ["Total process costs", "$26,000"], ["Normal loss", "8% of input"], ["Scrap value of lost units", "$3 a unit"], ["Actual output", "4,450 units"]] },
      options: ["$450.00", "$808.70", "$835.96", "$847.83"],
      answer: 1,
      wrong: { 0: "Values the abnormal loss at scrap value; in the process account it is valued at the cost per expected unit.", 2: "Divides by actual output (4,450) instead of expected output (4,600).", 3: "Ignores the $1,200 scrap value of normal loss when working out the cost per unit." },
      why: "Normal loss 400 units (scrap $1,200); expected output 4,600; abnormal loss 150. Cost per expected unit = $24,800 ÷ 4,600 = $5.3913, so 150 × $5.3913 = $808.70.",
      rev: []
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
      rev: []
    },
    {
      id: "c3d-05", o: "c3d", type: "mc", marks: 2, diff: 1,
      stem: "Input to a process is 8,000 units and normal loss is 5% of input. Actual output is 7,700 units. What has happened?",
      options: ["An abnormal gain of 100 units", "An abnormal loss of 100 units", "An abnormal loss of 300 units", "An abnormal gain of 300 units"],
      answer: 0,
      wrong: { 1: "Actual output (7,700) is above expected output (7,600), so it is a gain, not a loss.", 2: "300 units is the actual loss; it is less than the normal loss of 400.", 3: "300 units is the actual loss, not its difference from normal loss." },
      why: "Normal loss = 400 units, so expected output is 7,600. Actual output is 100 units more, so the actual loss (300) is 100 below normal: an abnormal gain of 100 units.",
      rev: []
    },
    {
      id: "c3d-06", o: "c3d", type: "match", marks: 2, diff: 2,
      stem: "In the process account, is each of these a debit or a credit entry?",
      rows: ["Normal loss, at scrap value", "Abnormal loss", "Abnormal gain"],
      cols: ["Debit", "Credit"],
      answer: [1, 1, 0],
      why: "Losses leave the process, so normal and abnormal loss are credits. An abnormal gain adds output the costs did not expect, so it is debited to the process account.",
      rev: []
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
      rev: []
    },
    {
      id: "c3d-08", o: "c3d", type: "mc", marks: 2, diff: 2,
      stem: "How is the cost of an abnormal loss finally dealt with in the accounts?",
      options: ["Its cost is added to the cost of good output", "It is valued at scrap value and left in the process account", "Its full cost goes to profit or loss; scrap value is ignored", "Its full cost, less its scrap value, is charged to profit or loss"],
      answer: 3,
      wrong: { 0: "Good output carries only the cost of normal loss; abnormal loss is kept out of it.", 1: "In the process account it is valued at the cost per expected unit, not scrap value.", 2: "The scrap value of the abnormal loss is credited to the abnormal loss account, reducing the charge." },
      why: "Abnormal loss is transferred out of the process at the cost per expected unit to an abnormal loss account, where its scrap value is set off and the net is charged to profit or loss.",
      rev: []
    },
    {
      id: "c3d-09", o: "c3d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about normal loss are correct?",
      options: ["It is valued at its scrap value, or nil if it has none", "It is valued at the full cost per expected unit", "Its cost is borne by the good output of the process", "It is written off to profit or loss as a separate cost", "It arises only from careless work"],
      answer: [0, 2],
      wrong: { 1: "The full cost per expected unit is used for abnormal loss and gain, not normal loss.", 3: "Abnormal loss and gain go to profit or loss; normal loss is absorbed into the cost of good output.", 4: "Normal loss is expected under efficient working; careless work causes abnormal loss." },
      why: "Normal loss is expected, so its cost is part of making good output: it is credited at scrap value only, and the rest of its cost stays with good units.",
      rev: []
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
      rev: []
    },
    {
      id: "c3d-11", o: "c3d", type: "mc", marks: 2, diff: 2,
      stem: "Normal loss in the process below has no scrap value. What is the value of the abnormal loss?",
      table: { caption: "One process for the month", head: ["Item", "Detail"], rows: [["Input", "4,000 units"], ["Total process costs", "$18,000"], ["Normal loss", "10% of input"], ["Actual output", "3,500 units"]] },
      options: ["$450.00", "$500.00", "$514.29", "$2,500.00"],
      answer: 1,
      wrong: { 0: "Divides costs by input (4,000) instead of expected output.", 2: "Divides by actual output (3,500) instead of expected output (3,600).", 3: "Values the whole actual loss of 500 units; only 100 of them are abnormal." },
      why: "Expected output = 4,000 − 400 = 3,600, so abnormal loss = 100 units. Cost per expected unit = $18,000 ÷ 3,600 = $5, giving 100 × $5 = $500.",
      rev: []
    },
    {
      id: "c3d-12", o: "c3d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements:\n1. An abnormal gain is credited to the process account.\n2. In the process account, abnormal loss units are valued at their scrap value.\nWhich is/are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 3,
      wrong: { 0: "Statement 1 is false: an abnormal gain is a debit in the process account.", 1: "Statement 2 is false: abnormal loss is valued at the cost per expected unit.", 2: "Both statements are false." },
      why: "An abnormal gain is debited to the process account, and abnormal loss is credited at the cost per expected unit; only normal loss is valued at scrap value there.",
      rev: []
    },
    {
      id: "c3d-13", o: "c3d", type: "mc", marks: 2, diff: 3,
      stem: "Why is an abnormal loss valued at the same cost per unit as good output and taken out of the process account?",
      options: ["So that the cost of good output rises to cover the loss", "So that the scrap account balances with cash received", "So good output bears only expected costs and the loss shows in profit", "So that normal loss can be valued at full cost"],
      answer: 2,
      wrong: { 0: "This is the opposite: the treatment stops abnormal loss raising the cost of good output.", 1: "The scrap account deals with scrap values, not the cost of the loss.", 3: "Normal loss is valued at scrap value, never full cost." },
      why: "Abnormal loss is unexpected and controllable. Valuing it like good output keeps the unit cost at what an efficient process costs and shows the loss separately for managers to act on.",
      rev: []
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
      rev: []
    },
    {
      id: "c3d-15", o: "c3d", type: "mc", marks: 2, diff: 1,
      stem: "An abnormal gain arises when ________.\nWhich words correctly complete this sentence?",
      options: ["actual output is less than expected output", "actual loss is less than normal loss", "scrap is sold for more than its expected value", "the normal loss is set at nil"],
      answer: 1,
      wrong: { 0: "Output below expected output means an abnormal loss.", 2: "A better scrap price changes scrap income; it is not an abnormal gain.", 3: "Setting normal loss at nil does not by itself create a gain." },
      why: "An abnormal gain is the amount by which actual loss falls short of normal loss, so actual output is higher than expected output.",
      rev: []
    }
  ],
  mtq: []
};
