// ACCA MA part C1(a): Accounting for materials. Original content (see acca/tools/FORMAT.md).
(window.ACCA_MA_DATA = window.ACCA_MA_DATA || {}).c1a = {
  lessons: {
    c1a1: {
      cap: "Ordering and issuing",
      tldr: "Authorised documents move materials from requisition to issue; counts check that shelves and records agree.",
      icon: "shield",
      points: [
        { h: "Asking to buy", t: "When inventory runs low, stores (or a user department) raises a **purchase requisition**, an internal request signed by an authorised person, asking the purchasing department to buy." },
        { h: "Ordering", t: "Purchasing chooses a supplier and sends a **purchase order**, pre-numbered and authorised, stating the items, quantities, prices and delivery date. Copies go to stores and accounts." },
        { h: "Receiving", t: "The supplier sends a **delivery note** with the goods. Goods inwards checks them and raises a **goods received note (GRN)** recording what actually arrived and in what condition." },
        { h: "Paying", t: "Before paying, accounts matches the supplier's **invoice** with the **purchase order** (was it ordered, at this price?) and the **GRN** (did it arrive?): the three-way match." },
        { h: "Issuing and returning", t: "Production takes materials only against an authorised **materials requisition note**. Unused materials go back with a **materials returned note**; a **materials transfer note** moves them between jobs without passing through stores." },
        { h: "Two records", t: "The storekeeper's **bin card** shows quantities only. The cost office's **stores ledger account** shows quantities and values. Both are updated for every receipt and issue." },
        { h: "Free inventory", t: "**Free inventory = physical inventory + on order from suppliers − requisitioned but not yet issued.** It shows what is really available when deciding whether to reorder." },
        { h: "Keeping records true", t: "**Perpetual inventory** keeps a running balance. **Continuous stocktaking** counts a few lines every day; **periodic stocktaking** counts everything at once. Differences from theft, damage or recording errors are investigated; locked stores and authorised issues keep them small." }
      ],
      visual: {
        kind: "flow", title: "From request to issue",
        steps: [
          { h: "Purchase requisition", t: "Stores asks purchasing to buy" },
          { h: "Purchase order", t: "Purchasing orders from the chosen supplier" },
          { h: "Goods received note", t: "Goods inwards records what actually arrived" },
          { h: "Invoice matched", t: "Accounts checks invoice against order and GRN, then pays" },
          { h: "Materials requisition", t: "Production draws materials from stores against authority" }
        ]
      },
      terms: [
        { t: "Purchase requisition", d: "An internal request, authorised by a manager, asking the purchasing department to buy materials." },
        { t: "Purchase order", d: "The document sent to a supplier stating what is ordered, the quantity, price and delivery terms." },
        { t: "Delivery note", d: "The supplier's document sent with the goods, listing what has been dispatched." },
        { t: "Goods received note", d: "A note raised by goods inwards recording the quantity and condition of the goods actually received." },
        { t: "Materials requisition note", d: "The authorised request that allows production to take materials from stores." },
        { t: "Bin card", d: "The storekeeper's record of receipts, issues and balance of one item, in quantities only." },
        { t: "Stores ledger account", d: "The cost office's record of receipts, issues and balance of one item, in quantities and values." },
        { t: "Free inventory", d: "Inventory physically held plus inventory on order, less inventory requisitioned but not yet issued." }
      ],
      example: {
        scenario: "Brackwell Joinery holds 3,000 kg of glue. 2,000 kg is on order from the supplier and production has requisitioned 1,200 kg that stores has not yet issued. A count finds 2,940 kg on the shelves against a bin card balance of 3,000 kg.",
        steps: [
          "Free inventory = physical + on order − requisitioned not yet issued.",
          "Free inventory = 3,000 + 2,000 − 1,200 = 3,800 kg.",
          "The count shows 60 kg less than the bin card (3,000 − 2,940).",
          "Possible causes: an issue not entered on the bin card, spillage or evaporation, or theft.",
          "Stores investigates, corrects the bin card and stores ledger to 2,940 kg, and writes off any true loss."
        ],
        answer: "3,800 kg is free to meet future needs, and the 60 kg shortfall is investigated so that the records match the shelves again."
      },
      traps: [
        { wrong: "The purchase requisition goes to the supplier.", right: "It is internal; the purchase order goes to the supplier." },
        { wrong: "The GRN records what was ordered.", right: "It records what actually arrived, which may differ from the order or the delivery note." },
        { wrong: "A bin card shows values.", right: "A bin card shows quantities only; the stores ledger account adds values." },
        { wrong: "Free inventory is what is on the shelves.", right: "Add what is on order and take off what is already requisitioned." },
        { wrong: "Perpetual inventory makes counting unnecessary.", right: "Physical counts are still needed to find theft, damage and recording errors." }
      ],
      check: {
        q: "Which document does a supplier receive from the buyer?",
        options: ["Goods received note", "Purchase order", "Purchase requisition"],
        answer: 1,
        why: "The purchase order is sent to the supplier. The requisition and the GRN are internal documents of the buyer."
      }
    },
    c1a2: {
      cap: "Inventory account",
      tldr: "The material inventory account is debited with what comes into stores and credited with what goes out; its balance is closing inventory.",
      icon: "book",
      points: [
        { h: "What the account holds", t: "In a cost ledger the **material inventory account** (materials control account) records the value of raw materials in stores. Like any asset account, increases are **debits** and decreases are **credits**." },
        { h: "Debits: coming in", t: "The **opening balance**, **purchases** (credit entry in payables, or cash) and **unused materials returned from production** (credit entry in work in progress)." },
        { h: "Credits: going out", t: "**Direct materials issued** (debit work in progress), **indirect materials issued** (debit production overhead control), **returns to suppliers** (debit payables) and **losses written off**." },
        { h: "The closing balance", t: "The balancing figure on the credit side, **balance c/d**, is the **closing inventory** of raw materials. It becomes the debit **balance b/d** that opens the next period." },
        { h: "Reading a label", t: "Each entry is labelled with the **other account** of the double entry. A credit labelled 'Work in progress' is a direct issue; a credit labelled 'Payables' is a return to a supplier." },
        { h: "Finding a missing figure", t: "Opening + purchases + returns from production = issues + returns to suppliers + losses + closing. Any one unknown can be found from the others." }
      ],
      visual: {
        kind: "compare", title: "Entries in the material inventory account",
        cols: ["Event", "Debit", "Credit"],
        rows: [
          { h: "Purchase on credit", cells: ["Materials bought from a supplier", "Material inventory", "Payables"] },
          { h: "Direct issue", cells: ["Materials used on products", "Work in progress", "Material inventory"] },
          { h: "Indirect issue", cells: ["Materials used for overhead work", "Production overhead control", "Material inventory"] },
          { h: "Return to supplier", cells: ["Faulty goods sent back", "Payables", "Material inventory"] },
          { h: "Return from production", cells: ["Unused direct materials sent back", "Material inventory", "Work in progress"] }
        ]
      },
      terms: [
        { t: "Material inventory account", d: "The ledger account recording the value of raw materials received into, issued from and held in stores." },
        { t: "Work in progress account", d: "The account that collects the direct costs of production not yet finished, debited with direct materials issued." },
        { t: "Production overhead control account", d: "The account that collects indirect production costs, debited with indirect materials issued." },
        { t: "Balance c/d", d: "The figure that makes the two sides agree at the period end; for the material inventory account, closing inventory." },
        { t: "Balance b/d", d: "The balance brought down to start the next period; a debit on the material inventory account." }
      ],
      example: {
        scenario: "Fernside Castings starts March with raw materials of $14,000. In March it buys materials on credit for $52,000, issues direct materials of $41,000 and indirect materials of $6,500, returns $1,500 of faulty goods to a supplier, and gets back $1,000 of unused direct materials from production.",
        steps: [
          "Debit side: balance b/d $14,000 + payables $52,000 + work in progress (returns) $1,000 = $67,000.",
          "Credit side so far: work in progress $41,000 + production overhead control $6,500 + payables (returns) $1,500 = $49,000.",
          "Balance c/d = 67,000 − 49,000 = $18,000.",
          "Both sides now total $67,000.",
          "April opens with a debit balance b/d of $18,000."
        ],
        answer: "Closing raw materials inventory is $18,000: the credit balancing figure in March and the opening debit in April."
      },
      traps: [
        { wrong: "Indirect materials go to work in progress.", right: "Indirect materials are debited to production overhead control; only direct materials go to WIP." },
        { wrong: "Returns to suppliers are debits in the inventory account.", right: "Inventory goes out, so they are credits; payables are debited." },
        { wrong: "Returns from production are credits.", right: "Materials come back into stores, so the inventory account is debited and WIP credited." },
        { wrong: "Balance c/d sits on the debit side.", right: "It is the credit balancing figure; it comes down as a debit balance b/d next period." }
      ],
      check: {
        q: "Direct materials of $5,000 are issued to production. Which account is debited?",
        options: ["Material inventory", "Work in progress", "Payables"],
        answer: 1,
        why: "Direct materials leave stores (credit material inventory) and become part of production cost (debit work in progress)."
      }
    },
    c1a3: {
      cap: "Inventory costs",
      tldr: "Ordering, holding and running out all cost money; a buffer trades extra holding cost for fewer stockouts.",
      icon: "coins",
      points: [
        { h: "Ordering costs", t: "Costs of each order: clerical work to **place** and process it, **delivery** charges, and **inspecting** each delivery. Annual ordering cost = **(D ÷ Q) × Co**, the number of orders times the cost per order." },
        { h: "Holding costs", t: "Costs of keeping inventory: **storage** space, **insurance**, **deterioration**, **obsolescence**, theft, and the **cost of capital** tied up (an opportunity cost, even though no cash is paid)." },
        { h: "Average inventory", t: "With steady use, inventory falls from Q to zero before the next delivery, so on average **Q ÷ 2** is held. Annual holding cost = **(Q ÷ 2) × Ch**, Ch per unit per year." },
        { h: "Stockout costs", t: "Costs of running out: **lost contribution** on lost sales, lost **goodwill**, **idle** production, and the extra cost of **emergency** orders." },
        { h: "Buffer inventory", t: "**Buffer (safety) inventory** is held to cover demand or lead times above what was expected. It is never meant to be used, so on average it is always in store." },
        { h: "Buffer and holding cost", t: "Average inventory becomes **Q ÷ 2 + buffer**, so annual holding cost = **(Q ÷ 2 + buffer) × Ch**. A bigger buffer cuts the risk of a stockout but raises holding cost." },
        { h: "The trade-off", t: "Bigger orders mean **fewer orders** (lower ordering cost) but **more inventory** (higher holding cost). Total annual cost = purchase cost + ordering cost + holding cost." }
      ],
      visual: {
        kind: "compare", title: "Three kinds of inventory cost",
        cols: ["Examples", "Rises when"],
        rows: [
          { h: "Ordering", cells: ["Placing orders, delivery, inspecting deliveries", "Orders are smaller and more frequent"] },
          { h: "Holding", cells: ["Storage, insurance, capital tied up, obsolescence", "Orders or buffer inventory are larger"] },
          { h: "Stockout", cells: ["Lost contribution, goodwill, emergency orders", "Inventory is too low to meet demand"] }
        ]
      },
      terms: [
        { t: "Ordering cost (Co)", d: "The cost of placing and receiving one order, which does not depend on the order's size." },
        { t: "Holding cost (Ch)", d: "The cost of keeping one unit of inventory for one year." },
        { t: "Stockout cost", d: "The cost of not having inventory when it is needed, such as lost contribution or goodwill." },
        { t: "Buffer inventory", d: "Safety inventory held to cover unexpectedly high demand or a long lead time." },
        { t: "Average inventory", d: "Order quantity ÷ 2, plus any buffer inventory, under steady demand." },
        { t: "Lead time", d: "The time between placing an order and receiving the goods." }
      ],
      example: {
        scenario: "Ashgrove Bakeries uses 48,000 kg of flour a year, ordered in batches of 4,000 kg. Each order costs $90 to place and receive. Holding one kg for a year costs $0.60, and a buffer of 1,000 kg is kept.",
        steps: [
          "Number of orders = 48,000 ÷ 4,000 = 12 a year.",
          "Annual ordering cost = 12 × $90 = $1,080.",
          "Average inventory = 4,000 ÷ 2 + 1,000 = 3,000 kg.",
          "Annual holding cost = 3,000 × $0.60 = $1,800.",
          "Of this, the buffer costs 1,000 × $0.60 = $600 a year.",
          "Total annual ordering and holding cost = 1,080 + 1,800 = $2,880."
        ],
        answer: "Ordering and holding the flour costs $2,880 a year, $600 of it for the buffer that guards against running out."
      },
      traps: [
        { wrong: "Average inventory is the order quantity.", right: "It is half the order quantity, plus the whole buffer." },
        { wrong: "Halve the buffer too.", right: "The buffer is always in store, so all of it is added." },
        { wrong: "Cost of capital is not a holding cost, as no cash is paid.", right: "It is an opportunity cost of money tied up in inventory, so it counts." },
        { wrong: "A bigger order costs more to place.", right: "Ordering cost is per order, whatever its size." }
      ],
      check: {
        q: "Which of these is a holding cost?",
        options: ["Insurance of goods in store", "Delivery charge per order", "Lost sales from running out"],
        answer: 0,
        why: "Insurance is paid because inventory is kept. Delivery charges are ordering costs, and lost sales are a stockout cost."
      }
    },
    c1a4: {
      cap: "Economic order size",
      tldr: "The EOQ is the order size that makes annual ordering plus holding cost lowest; with a quantity discount, purchase cost joins the comparison.",
      icon: "target",
      points: [
        { h: "The formula", t: "From the formulae sheet: **EOQ = √(2CoD ÷ Ch)**. Co is the cost of one order, D the annual demand, Ch the cost of holding one unit for a year." },
        { h: "Same period", t: "D and Ch must cover the **same period**, normally a year. Turn weekly or monthly figures into annual ones; if Ch is a percentage of price, work out the $ first." },
        { h: "Where costs meet", t: "At the EOQ, annual **ordering cost equals annual holding cost**, and their total is at its lowest. Either side of it, the total rises." },
        { h: "What moves it", t: "Higher demand or cost per order raises the EOQ; a higher holding cost lowers it. Because of the square root, **four times the demand only doubles** the EOQ." },
        { h: "Assumptions", t: "Demand and lead time are **constant and known**, the **price does not change** with order size, Co and Ch are constant, and no stockouts occur. Buffer inventory does not change the EOQ." },
        { h: "Quantity discounts", t: "A lower price for bigger orders adds purchase cost to the decision. Work out **total annual cost = purchase + ordering + holding** at the EOQ and at the **smallest quantity** earning each discount." },
        { h: "Choosing", t: "Pick the quantity with the **lowest total**. If Ch is a percentage of price, a discount also lowers Ch, so recalculate it for each price." }
      ],
      visual: {
        kind: "chart", type: "line", title: "Costs against order size (D 40,000, Co $50, Ch $1)",
        x: "Order quantity (units)", y: "Annual cost ($)",
        series: [
          { label: "Ordering cost", points: [[500, 4000], [1000, 2000], [1500, 1333], [2000, 1000], [2500, 800], [3000, 667], [4000, 500]] },
          { label: "Holding cost", points: [[500, 250], [1000, 500], [1500, 750], [2000, 1000], [2500, 1250], [3000, 1500], [4000, 2000]] },
          { label: "Total", points: [[500, 4250], [1000, 2500], [1500, 2083], [2000, 2000], [2500, 2050], [3000, 2167], [4000, 2500]] }
        ],
        note: "The total is lowest at 2,000 units, where the ordering and holding lines cross."
      },
      terms: [
        { t: "Economic order quantity (EOQ)", d: "The order size that minimises the total annual cost of ordering and holding inventory." },
        { t: "Co", d: "The cost of placing one order." },
        { t: "D", d: "Annual demand, in units." },
        { t: "Ch", d: "The cost of holding one unit of inventory for one year." },
        { t: "Quantity discount", d: "A lower unit price offered when an order reaches a set size." }
      ],
      example: {
        scenario: "Kestrel Supplies sells 40,000 units a year, bought at $10 each. Each order costs $50 and holding costs are 10% of the purchase price a year. The supplier offers 1% off for orders of 5,000 units or more.",
        steps: [
          "Ch = 10% × $10 = $1. EOQ = √(2 × 50 × 40,000 ÷ 1) = √4,000,000 = 2,000 units.",
          "At 2,000: purchase 40,000 × $10 = $400,000; ordering 20 × $50 = $1,000; holding 1,000 × $1 = $1,000; total $402,000.",
          "With the discount: price $9.90, so Ch = 10% × $9.90 = $0.99.",
          "At 5,000: purchase 40,000 × $9.90 = $396,000; ordering 8 × $50 = $400; holding 2,500 × $0.99 = $2,475; total $398,875.",
          "Saving from the discount = 402,000 − 398,875 = $3,125 a year."
        ],
        answer: "Kestrel should order 5,000 units at a time: the discount saves more than the extra holding cost."
      },
      traps: [
        { wrong: "Use weekly demand with an annual holding cost.", right: "D and Ch must be for the same period." },
        { wrong: "Double the demand, double the EOQ.", right: "The square root means EOQ rises by √2 times; four times the demand doubles it." },
        { wrong: "With a discount, compare only ordering and holding costs.", right: "Purchase cost changes too, so include it." },
        { wrong: "Keep the old Ch after a discount.", right: "If Ch is a percentage of price, it falls with the price." }
      ],
      check: {
        q: "At the economic order quantity, how does annual ordering cost compare with annual holding cost?",
        options: ["It is twice as large", "It is equal", "It is half as large"],
        answer: 1,
        why: "The total of the two costs is lowest where they are equal, which is at the EOQ."
      }
    },
    c1a5: {
      cap: "Batch size (EBQ)",
      tldr: "When a firm makes its own items and uses them during the run, the EBQ balances set-up costs against a lower holding cost.",
      icon: "factory",
      points: [
        { h: "Making, not buying", t: "When a firm **makes** a component in batches, each run carries a **set-up cost** (resetting machines, testing, lost time). Fewer, larger runs cut set-up costs but raise holding costs: the **EBQ** balances the two." },
        { h: "Inventory builds gradually", t: "Units are made at rate **R** while they are used at rate **D**, so inventory grows at only **R − D** during the run. The peak is therefore **below the batch size**." },
        { h: "The formula", t: "From the formulae sheet: **EBQ = √(2CoD ÷ (Ch(1 − D/R)))**. Co is the set-up cost per run, D annual demand, Ch the cost of holding one unit for a year, R the annual production rate." },
        { h: "Peak and average", t: "**Maximum inventory = Q(1 − D/R)**. **Average inventory = Q ÷ 2 × (1 − D/R)**, which is what the holding cost is charged on." },
        { h: "Annual costs", t: "**Set-up cost = (D ÷ Q) × Co**. **Holding cost = Ch × Q ÷ 2 × (1 − D/R)**. At the EBQ the two are **equal**, and their total is at its lowest." },
        { h: "EBQ and EOQ", t: "As (1 − D/R) is below 1, the EBQ is **larger** than the EOQ with the same costs. When R is huge compared with D, (1 − D/R) nears 1 and the EBQ nears the EOQ." },
        { h: "Keep units in step", t: "D/R is a ratio, so daily or weekly rates give the same answer. But D in the top line must be **annual** when Ch is a cost per **year**. The model needs R to exceed D." }
      ],
      visual: {
        kind: "chart", type: "line", title: "Inventory over two production cycles",
        x: "Working day", y: "Units in inventory",
        series: [
          { label: "Inventory", points: [[0, 0], [10, 1200], [25, 0], [35, 1200], [50, 0]] }
        ],
        note: "During each 10-day run inventory rises by the 200 made less the 80 used a day; then it falls by 80 a day until the next run."
      },
      terms: [
        { t: "Economic batch quantity (EBQ)", d: "The number of units to make in each production run that minimises total annual set-up and holding costs." },
        { t: "Set-up cost (Co)", d: "The cost of preparing to make one batch, such as resetting and testing machines, incurred once per run whatever its size." },
        { t: "Production rate (R)", d: "The number of units the firm can make in a year (or other period) while a run is going on." },
        { t: "Demand rate (D)", d: "The number of units used or sold in a year (or other period)." },
        { t: "Gradual replenishment", d: "Inventory that is added to bit by bit during a run, rather than arriving all at once as with a purchase order." }
      ],
      example: {
        scenario: "Corley Valves makes a seal it uses at 20,000 units a year. Its line can make 50,000 seals a year. Each set-up costs $180 and holding one seal for a year costs $3.",
        steps: [
          "1 − D/R = 1 − 20,000 ÷ 50,000 = 0.6.",
          "2CoD = 2 × 180 × 20,000 = 7,200,000.",
          "Ch(1 − D/R) = 3 × 0.6 = 1.8.",
          "EBQ = √(7,200,000 ÷ 1.8) = √4,000,000 = 2,000 seals.",
          "Runs a year = 20,000 ÷ 2,000 = 10, so set-up cost = 10 × $180 = $1,800.",
          "Maximum inventory = 2,000 × 0.6 = 1,200; average = 600.",
          "Holding cost = $3 × 600 = $1,800, equal to the set-up cost."
        ],
        answer: "Corley should make seals in runs of 2,000. Total set-up and holding cost is $3,600 a year, the lowest possible."
      },
      traps: [
        { wrong: "Use D/R in the bracket.", right: "The bracket is 1 − D/R: the share of each unit made that is not used at once." },
        { wrong: "Peak inventory equals the batch size.", right: "Units are used during the run, so the peak is Q(1 − D/R)." },
        { wrong: "Holding cost is Ch × Q ÷ 2.", right: "With gradual build-up it is Ch × Q ÷ 2 × (1 − D/R)." },
        { wrong: "The EBQ is smaller than the EOQ.", right: "With the same costs it is larger, as less inventory is held per batch." },
        { wrong: "Ch is the cost of making a unit.", right: "Ch is the cost of holding one unit for a year." }
      ],
      check: {
        q: "In the EBQ formula, what does R stand for?",
        options: ["The reorder level", "The annual production rate", "The set-up cost per run"],
        answer: 1,
        why: "R is the rate at which the firm can make the item, here a year's production. The bracket (1 − D/R) uses it to allow for units being used as they are made."
      }
    },
    c1a6: {
      cap: "Reorder and levels",
      tldr: "Reorder when inventory falls to the usage expected in the lead time plus a buffer; minimum and maximum levels warn when it strays.",
      icon: "target",
      points: [
        { h: "Lead time", t: "The **lead time** is the time from placing an order to the goods being ready for use. Inventory must last that long after an order is placed." },
        { h: "Constant demand", t: "When usage and lead time are certain: **reorder level = usage per period × lead time**, plus any **buffer inventory** kept for safety. The order then arrives as inventory reaches the buffer." },
        { h: "Buffer inventory", t: "**Buffer (safety) inventory** covers usage or lead times above the expected level. It is never planned to be used, so it is always held and adds to holding cost." },
        { h: "Reorder level with ranges", t: "When usage and lead time vary within known limits: **reorder level = maximum usage × maximum lead time**. Then no stockout happens unless a limit is broken." },
        { h: "Minimum level", t: "**Minimum level = reorder level − (average usage × average lead time)**. Falling below it warns that usage or lead time is above average and a stockout is near." },
        { h: "Maximum level", t: "**Maximum level = reorder level + reorder quantity − (minimum usage × minimum lead time)**. Rising above it warns that too much is held, tying up cash and space." },
        { h: "Average inventory", t: "A common estimate: **average inventory = minimum level + ½ reorder quantity** (the buffer is always there, plus half of each order)." },
        { h: "Same time units", t: "Usage and lead time must be in the **same units** (days with days, weeks with weeks) before they are multiplied." }
      ],
      visual: {
        kind: "chart", type: "line", title: "Inventory, reorder level and buffer",
        x: "Week", y: "Units",
        series: [
          { label: "Inventory", points: [[0, 2400], [5, 400], [5, 2400], [10, 400], [10, 2400], [15, 400]] },
          { label: "Reorder level", points: [[0, 800], [15, 800]] },
          { label: "Buffer", points: [[0, 400], [15, 400]] }
        ],
        note: "Usage is 400 a week and the lead time one week: an order of 2,000 is placed at 800 and arrives as inventory reaches the buffer of 400."
      },
      terms: [
        { t: "Lead time", d: "The time between placing an order and the goods being received and ready for use." },
        { t: "Reorder level", d: "The inventory level at which a new order is placed." },
        { t: "Reorder quantity", d: "The number of units ordered each time, often the EOQ." },
        { t: "Buffer inventory", d: "Inventory kept to cover usage or lead time above the expected level; also called safety inventory." },
        { t: "Minimum level", d: "A warning level: inventory below it means a stockout may be near." },
        { t: "Maximum level", d: "A warning level: inventory above it means too much is being held." }
      ],
      example: {
        scenario: "Daventry Tiles uses glaze at 200 to 400 tubs a week (average 300). Lead time is 2 to 4 weeks (average 3). It orders 2,000 tubs at a time.",
        steps: [
          "Reorder level = maximum usage × maximum lead time = 400 × 4 = 1,600 tubs.",
          "Minimum level = 1,600 − (300 × 3) = 1,600 − 900 = 700 tubs.",
          "Maximum level = 1,600 + 2,000 − (200 × 2) = 3,200 tubs.",
          "Average inventory = 700 + ½ × 2,000 = 1,700 tubs."
        ],
        answer: "Daventry orders when glaze falls to 1,600 tubs and investigates if it falls below 700 or rises above 3,200."
      },
      traps: [
        { wrong: "Reorder level = average usage × average lead time.", right: "With ranges, use maximum usage × maximum lead time, or stockouts can happen." },
        { wrong: "A bigger order raises the reorder level.", right: "The order size changes the maximum level, not the reorder level." },
        { wrong: "The minimum level uses minimum usage.", right: "It deducts average usage × average lead time." },
        { wrong: "The maximum level deducts maximum usage.", right: "It deducts minimum usage × minimum lead time." },
        { wrong: "Days and weeks can be mixed.", right: "Put usage and lead time in the same time units first." }
      ],
      check: {
        q: "Usage is a steady 50 units a day and the lead time is 4 days. No buffer is held. What is the reorder level?",
        options: ["54 units", "200 units", "12.5 units"],
        answer: 1,
        why: "Reorder level = usage × lead time = 50 × 4 = 200 units, so the new order arrives just as the last unit is used."
      }
    },
    c1a7: {
      cap: "FIFO, LIFO, average",
      tldr: "FIFO issues the oldest costs first, LIFO the newest first, and the average methods pool costs; the choice moves cost of sales and inventory.",
      icon: "layers",
      points: [
        { h: "Why a method is needed", t: "Identical units bought at different prices sit together in the store. A **pricing method** decides which cost goes to each **issue** and which stays in **closing inventory**." },
        { h: "FIFO", t: "**First in, first out**: issues are charged at the **oldest** prices in inventory, so closing inventory is at the **latest** prices. Issue costs may be out of date." },
        { h: "LIFO", t: "**Last in, first out**: each issue is charged at the **newest** prices in inventory at that moment, so closing inventory is left at **older** prices. ACCA MA examines it, but **IAS 2** does not allow it." },
        { h: "Cumulative weighted average", t: "After **each receipt**, a new average = total cost in inventory ÷ units in inventory. Issues are charged at the average on the day." },
        { h: "Periodic weighted average", t: "One average for the period: (cost of opening inventory + purchases) ÷ (opening units + units bought), applied to all issues **after** the period ends." },
        { h: "Rising prices", t: "FIFO gives the **lowest** cost of issues, so the **highest** closing inventory and profit. LIFO gives the opposite. The average methods sit **between**. When prices fall, the order reverses." },
        { h: "Pros and cons", t: "FIFO and LIFO charge prices actually paid. The average **smooths** price changes, so similar issues bear similar costs, but its price is rarely one actually paid, and the cumulative one is worked out again after each receipt." },
        { h: "The totals always agree", t: "Under every method: **opening inventory + purchases = cost of issues + closing inventory**. Only the split differs, so profit differs by the difference in closing inventory." }
      ],
      visual: {
        kind: "compare", title: "Three ways to price issues",
        cols: ["Issues charged at", "Closing inventory at", "Rising prices: profit"],
        rows: [
          { h: "FIFO", cells: ["Oldest prices first", "Latest prices", "Highest"] },
          { h: "LIFO", cells: ["Newest prices first", "Oldest prices", "Lowest"] },
          { h: "Weighted average", cells: ["Average of units held", "Average of units held", "In between"] }
        ]
      },
      terms: [
        { t: "Issue", d: "Material sent from the store to production, charged to the job or process at a cost." },
        { t: "FIFO", d: "A pricing method that charges issues at the cost of the earliest units still held." },
        { t: "LIFO", d: "A pricing method that charges issues at the cost of the most recent units still held." },
        { t: "Cumulative weighted average", d: "A pricing method that works out a new average cost per unit after every receipt and charges issues at it." },
        { t: "Periodic weighted average", d: "A pricing method that works out one average cost for the whole period at its end." },
        { t: "IAS 2", d: "The accounting standard on inventories; it permits FIFO and weighted average, but not LIFO." }
      ],
      example: {
        scenario: "Hallam Cables starts April with 200 m of wire at $3 a metre. On 8 April it buys 300 m at $4. On 15 April it issues 400 m.",
        steps: [
          "FIFO: 200 × $3 + 200 × $4 = $1,400 issued; closing 100 m × $4 = $400.",
          "LIFO: 300 × $4 + 100 × $3 = $1,500 issued; closing 100 m × $3 = $300.",
          "Average after 8 April: ($600 + $1,200) ÷ 500 m = $3.60 a metre.",
          "Average: 400 × $3.60 = $1,440 issued; closing 100 × $3.60 = $360.",
          "Check each: issues + closing = $1,800 = $600 + $1,200."
        ],
        answer: "With rising prices FIFO charges least to production ($1,400) and leaves most in inventory ($400); LIFO does the reverse; the average lies between."
      },
      traps: [
        { wrong: "FIFO leaves the oldest costs in inventory.", right: "FIFO issues the oldest first, so closing inventory is at the latest prices." },
        { wrong: "The cumulative average changes at each issue.", right: "It changes at each receipt; an issue leaves the unit average unchanged." },
        { wrong: "LIFO is allowed in published accounts.", right: "IAS 2 does not allow LIFO, though MA still examines it." },
        { wrong: "The method changes total costs.", right: "Issues + closing inventory always equal opening inventory + purchases." },
        { wrong: "A simple average of the prices will do.", right: "Weight each price by the units bought at it." }
      ],
      check: {
        q: "Prices are rising. Which method leaves closing inventory at the most recent prices?",
        options: ["LIFO", "FIFO", "Periodic weighted average"],
        answer: 1,
        why: "FIFO issues the oldest units first, so the units left at the end are the latest ones bought, at the latest prices."
      }
    },
    c1a8: {
      cap: "Just-in-time",
      tldr: "JIT buys and makes only what is needed, when it is needed, so inventory nears zero; it needs reliable suppliers, quality and steady demand.",
      icon: "cycle",
      points: [
        { h: "What JIT is", t: "**Just-in-time (JIT)** gets materials and makes items **only when they are needed**, in the quantity needed, aiming to hold **little or no inventory**." },
        { h: "Pull, not push", t: "Demand **pulls** work through: a customer order, or a signal (**kanban**) from the next stage, triggers each step. Nothing is made to sit in a store." },
        { h: "Waste and the zeros", t: "JIT treats anything that adds cost but no value as **waste**: inventory, waiting, needless moves. It aims at **zero inventory, zero defects and zero breakdowns**." },
        { h: "JIT purchasing", t: "**Small, frequent deliveries** from **few reliable suppliers**, often nearby, on **long-term** agreements, with quality assured so goods go straight to production. Standing contracts and electronic ordering keep each order cheap." },
        { h: "JIT production", t: "Needs **short set-up times** (small batches become economic), a **cell layout**, **multi-skilled** staff, **preventive maintenance** and **total quality management**." },
        { h: "Benefits", t: "Lower **holding costs**, less **space**, less **obsolete** or damaged inventory, faster response to customers, and problems **exposed** rather than hidden by inventory." },
        { h: "Risks and costs", t: "With no buffer, a **late delivery, strike or breakdown stops production**. It means **reliance on suppliers**, more deliveries, possible loss of **bulk discounts**, and it suits **steady demand** best." }
      ],
      visual: {
        kind: "compare", title: "Traditional inventory and JIT",
        cols: ["Traditional", "Just-in-time"],
        rows: [
          { h: "Trigger", cells: ["Forecast pushes work through", "Demand pulls work through"] },
          { h: "Inventory", cells: ["Buffers at every stage", "As close to zero as possible"] },
          { h: "Batches", cells: ["Large, long runs", "Small, with quick set-ups"] },
          { h: "Suppliers", cells: ["Many, chosen on price", "Few, reliable, long-term"] },
          { h: "Quality", cells: ["Inspect and rework later", "Built in, zero defects"] },
          { h: "Main risk", cells: ["High holding cost", "A stoppage halts production"] }
        ]
      },
      terms: [
        { t: "Just-in-time (JIT)", d: "A system that obtains materials and makes goods only when they are needed, so that little or no inventory is held." },
        { t: "Pull system", d: "A system in which demand from the customer or the next stage triggers production." },
        { t: "Kanban", d: "A signal, often a card or an empty container, that tells the previous stage to make or send the next lot." },
        { t: "JIT purchasing", d: "Buying materials in small, frequent deliveries timed to arrive as production needs them." },
        { t: "Total quality management", d: "An approach in which everyone in the firm works to prevent defects and keep improving quality." }
      ],
      example: {
        scenario: "Brannock Bikes holds three months of frames and wheels. It plans to move to JIT for its assembly line.",
        steps: [
          "Suppliers: pick two reliable local makers and sign long-term contracts for daily deliveries.",
          "Production: cut wheel-fitting set-up from two hours to ten minutes so small batches pay.",
          "Quality: train staff to stop the line and fix any fault at once.",
          "Maintenance: service machines on a timetable, as a breakdown now halts output.",
          "Gain: the store empties, freeing cash and floor space."
        ],
        answer: "JIT cuts Brannock's inventory costs, but only works if suppliers, quality and machines are all reliable."
      },
      traps: [
        { wrong: "JIT just means holding less inventory.", right: "It is a whole system: suppliers, quality, layout, maintenance and staff must change too." },
        { wrong: "JIT hides problems.", right: "With no inventory to fall back on, problems show at once and must be fixed." },
        { wrong: "JIT cuts the number of deliveries.", right: "It needs more, smaller deliveries." },
        { wrong: "JIT suits erratic demand.", right: "It works best with steady, predictable demand." },
        { wrong: "JIT uses many suppliers for low prices.", right: "It uses few, reliable suppliers on long-term terms." }
      ],
      check: {
        q: "In a JIT system, what starts production of a batch?",
        options: ["A sales forecast", "Demand from a customer or the next stage", "Spare capacity on the machines"],
        answer: 1,
        why: "JIT is a pull system: actual demand, from a customer or a kanban from the next stage, triggers work, so nothing is made to wait in a store."
      }
    }
  },
  questions: [
    {
      id: "c1a1-01", o: "c1a1", type: "mc", marks: 2, diff: 1,
      stem: "The storekeeper at Pinfold Textiles sees that dye is running low. Which document should she raise to ask the purchasing department to buy more?",
      options: ["Purchase order", "Purchase requisition", "Goods received note", "Materials requisition note"],
      answer: 1,
      wrong: { 0: "Purchasing sends the purchase order to the supplier after receiving the request.", 2: "A goods received note is raised when the goods arrive.", 3: "A materials requisition note asks stores to issue materials to production." },
      why: "A purchase requisition is the internal, authorised request from stores or a user department asking purchasing to buy materials.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a1-02", o: "c1a1", type: "mc", marks: 2, diff: 1,
      stem: "Which document does a buyer send to its supplier stating the items, quantities, prices and delivery date wanted?",
      options: ["Delivery note", "Purchase requisition", "Goods received note", "Purchase order"],
      answer: 3,
      wrong: { 0: "The delivery note travels the other way: the supplier sends it with the goods.", 1: "A purchase requisition is internal and never goes to the supplier.", 2: "A goods received note is raised by the buyer's goods inwards when goods arrive." },
      why: "The purchase order, pre-numbered and authorised, is the buyer's formal order to the supplier.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a1-03", o: "c1a1", type: "mc", marks: 2, diff: 1,
      stem: "When goods arrive at a factory, goods inwards staff count and inspect them and record the quantity and condition on a ________. Which word(s) correctly complete this sentence?",
      options: ["goods received note", "delivery note", "materials returned note", "bin card"],
      answer: 0,
      wrong: { 1: "The delivery note is written by the supplier and shows what was dispatched, not what was found on arrival.", 2: "A materials returned note records unused materials sent back from production to stores.", 3: "The bin card is updated from the GRN, but it is a running record of one item, not the record of a delivery." },
      why: "The goods received note (GRN) is the buyer's own record of what actually arrived and its condition; a copy goes to accounts for matching with the invoice.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a1-04", o: "c1a1", type: "mc", marks: 2, diff: 1,
      stem: "A supervisor at Corley Pumps needs 40 gaskets from stores for a job. Which document must he present to obtain them?",
      options: ["Purchase requisition", "Goods received note", "Materials requisition note", "Materials transfer note"],
      answer: 2,
      wrong: { 0: "A purchase requisition asks purchasing to buy from a supplier, not stores to issue.", 1: "A goods received note records goods arriving from a supplier.", 3: "A materials transfer note moves materials between jobs without going through stores." },
      why: "Stores issues materials only against an authorised materials requisition note, which also tells the cost office which job to charge.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a1-05", o: "c1a1", type: "match", marks: 2, diff: 2,
      stem: "Match each document to the party that normally prepares it.",
      rows: ["Purchase order", "Goods received note", "Delivery note", "Materials requisition note"],
      cols: ["Purchasing department", "Goods inwards", "Supplier", "Production"],
      answer: [0, 1, 2, 3],
      why: "Purchasing places the order with the supplier. Goods inwards records what arrives. The supplier sends a delivery note with the goods. Production asks stores for materials with a requisition note.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a1-06", o: "c1a1", type: "mc", marks: 2, diff: 2,
      stem: "Before Hollin Ltd pays a supplier's invoice, the accounts clerk checks it against two other documents. Which two?",
      options: ["Purchase requisition and bin card", "Delivery note and materials requisition note", "Purchase order and goods received note", "Stores ledger account and price list"],
      answer: 2,
      wrong: { 0: "The requisition is only an internal request and the bin card shows quantities in store, not what was ordered from this supplier.", 1: "The delivery note is the supplier's own document, and the materials requisition note concerns issues to production.", 3: "Neither proves that these goods were ordered and received." },
      why: "The three-way match: the purchase order shows the goods were ordered at that price, and the GRN shows they arrived, so the invoice is paid only for goods both ordered and received.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a1-07", o: "c1a1", type: "num", marks: 2, diff: 2,
      stem: "Kinross Paints holds 4,200 litres of a solvent. A further 1,500 litres are on order from the supplier, and production has requisitioned 900 litres that have not yet been issued. What is the free inventory, in litres?",
      answer: { value: 4800, dp: 0, unit: "litres" },
      steps: [
        "Free inventory = physical inventory + on order − requisitioned but not yet issued.",
        "= 4,200 + 1,500 − 900.",
        "= 4,800 litres."
      ],
      why: "Free inventory shows what is truly available: add what is coming from the supplier and take off what is already promised to production.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a1-08", o: "c1a1", type: "mc", marks: 2, diff: 2,
      stem: "Moorside Plastics has 2,600 kg of resin in stores, 1,800 kg on order from suppliers, and 700 kg requisitioned by production but not yet issued. What is the free inventory?",
      options: ["4,400 kg", "1,900 kg", "3,700 kg", "5,100 kg"],
      answer: 2,
      wrong: { 0: "This adds the order but forgets to take off the 700 kg already requisitioned.", 1: "This takes off the requisitions but leaves out the 1,800 kg on order.", 3: "This adds the requisitioned resin instead of taking it off." },
      why: "Free inventory = 2,600 + 1,800 − 700 = 3,700 kg.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a1-09", o: "c1a1", type: "mc", marks: 2, diff: 1,
      stem: "Which record, kept by the storekeeper for each item, shows the quantities received, issued and in balance but no values?",
      options: ["Stores ledger account", "Bin card", "Material inventory account", "Goods received note"],
      answer: 1,
      wrong: { 0: "The stores ledger account is kept by the cost office and shows values as well as quantities.", 2: "The material inventory account is a ledger account in values for all materials together.", 3: "A GRN records one delivery, not a running balance." },
      why: "The bin card is the storekeeper's quantity-only record of each item; the cost office keeps the stores ledger account in quantities and values.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a1-10", o: "c1a1", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about recording and counting inventory true or false?",
      rows: [
        "Continuous stocktaking counts some items every day so that each is counted at least once a year",
        "Periodic stocktaking counts all items at one time, often at the year end",
        "A perpetual inventory system updates the balance of each item as receipts and issues occur",
        "With a perpetual inventory system, physical counts are no longer needed"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 0, 1],
      why: "Continuous and periodic stocktaking are the two ways to count. Perpetual inventory keeps running balances, but counts are still needed because theft, damage and recording errors make the records drift from the shelves.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a1-11", o: "c1a1", type: "mr", marks: 2, diff: 2,
      stem: "At Dunstan Electrical a count of cable finds less on the shelves than the bin card shows. Which TWO of the following could explain the difference?",
      options: ["Cable was stolen from stores", "A delivery of cable was left off the bin card", "An issue of cable to production was not entered on the bin card", "Cable returned from production was not entered on the bin card"],
      answer: [0, 2],
      wrong: { 1: "An unrecorded receipt makes the bin card lower than the shelves, not higher.", 3: "An unrecorded return to stores also makes the bin card lower than the shelves." },
      why: "The shelves hold less than the record when cable has gone without being recorded: theft, or an issue never entered on the bin card.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a1-12", o: "c1a1", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. (1) A purchase requisition is sent to the supplier to order the goods. (2) A copy of the goods received note goes to the accounts department so that the supplier's invoice can be checked. Which statements are true?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false: the requisition is internal; the purchase order goes to the supplier.", 2: "Statement 1 is false, so both cannot be true.", 3: "Statement 2 is true: accounts uses the GRN in the three-way match." },
      why: "The requisition stays inside the business and the purchase order goes to the supplier. The GRN is copied to accounts so the invoice is paid only for goods received.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a1-13", o: "c1a1", type: "mc", marks: 2, diff: 2,
      stem: "Nadia in goods inwards at Fallow Foods unpacks a delivery of 500 tins. The purchase order and the supplier's delivery note both say 520 tins. What quantity should the goods received note show?",
      options: ["520 tins, as on the purchase order", "520 tins, as on the delivery note", "Nothing until the other 20 arrive", "500 tins, as actually received"],
      answer: 3,
      wrong: { 0: "The order shows what was asked for, not what came.", 1: "The delivery note is the supplier's claim; the GRN checks it.", 2: "The GRN is raised when goods arrive, so that what was received is on record at once." },
      why: "The GRN records what actually arrived. The shortfall of 20 tins then shows up when accounts matches the invoice against the order and the GRN.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a1-14", o: "c1a1", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following would NOT help to keep physical inventory in line with the inventory records?",
      options: ["Locking the stores and limiting who may enter", "Issuing materials only against authorised requisitions", "Letting staff collect materials while stores is unattended", "Counting some lines each week and investigating differences"],
      answer: 2,
      wrong: { 0: "Restricted access cuts theft and unrecorded issues, so it does help.", 1: "Authorised requisitions mean every issue is recorded, so it does help.", 3: "Regular counts find differences so they can be corrected, so it does help." },
      why: "Unsupervised collection lets materials leave without a requisition, so issues go unrecorded and the records drift away from what is on the shelves.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a1-15", o: "c1a1", type: "mc", marks: 2, diff: 2,
      stem: "Timber issued to Job 41 at Ravel Builders is not needed there and is moved straight to Job 46 without going back to stores. Which document records the move?",
      options: ["Materials returned note", "Materials transfer note", "Materials requisition note", "Goods received note"],
      answer: 1,
      wrong: { 0: "A materials returned note records materials going back into stores, which does not happen here.", 2: "A requisition draws new materials from stores.", 3: "A GRN records goods arriving from a supplier." },
      why: "A materials transfer note moves materials, and their cost, from one job or cost centre to another without passing through stores.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a2-01", o: "c1a2", type: "num", marks: 2, diff: 1,
      stem: "Use the summary of Larkin Fabrications' material inventory account for June. What is the closing inventory of raw materials at 30 June, to the nearest $?",
      table: { caption: "Larkin Fabrications: material inventory, June", head: ["Item", "$"], rows: [["Opening balance", 18000], ["Purchases on credit", 75000], ["Direct materials issued to production", 64000], ["Indirect materials issued", 9000], ["Materials returned to suppliers", 3000], ["Unused materials returned from production", 2000]] },
      answer: { value: 19000, dp: 0, unit: "$" },
      steps: [
        "Debits: opening 18,000 + purchases 75,000 + returns from production 2,000 = $95,000.",
        "Credits: direct issues 64,000 + indirect issues 9,000 + returns to suppliers 3,000 = $76,000.",
        "Closing balance = 95,000 − 76,000 = $19,000."
      ],
      why: "Closing inventory is the balancing figure: what came into stores less what went out. Returns from production add to inventory; returns to suppliers reduce it.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a2-02", o: "c1a2", type: "mc", marks: 2, diff: 1,
      stem: "The material inventory account of Pellham Ltd shows a credit entry labelled 'Production overhead control $9,000'. What does it represent?",
      options: ["Direct materials issued to production", "Indirect materials issued to production", "Materials bought on credit", "Materials returned to suppliers"],
      answer: 1,
      wrong: { 0: "Direct materials issued are credited with the label 'Work in progress'.", 2: "Purchases are debits, labelled 'Payables'.", 3: "Returns to suppliers are credits labelled 'Payables'." },
      why: "Indirect materials are part of production overhead: debit production overhead control, credit material inventory. The label names the other side of the entry.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a2-03", o: "c1a2", type: "mc", marks: 2, diff: 1,
      stem: "Hexton Ltd buys raw materials on credit for $12,000. What is the entry in the cost accounts?",
      options: ["Debit payables, credit material inventory", "Debit work in progress, credit material inventory", "Debit material inventory, credit work in progress", "Debit material inventory, credit payables"],
      answer: 3,
      wrong: { 0: "This is the entry for returning materials to a supplier.", 1: "This is the entry for issuing direct materials to production.", 2: "This is the entry for unused materials returned from production." },
      why: "Inventory increases, so material inventory is debited; the amount is owed to the supplier, so payables are credited.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a2-04", o: "c1a2", type: "mc", marks: 2, diff: 1,
      stem: "Direct materials costing $8,400 are issued from stores to production at Coldharbour Ltd. What is the entry?",
      options: ["Debit work in progress, credit material inventory", "Debit material inventory, credit work in progress", "Debit production overhead control, credit material inventory", "Debit cost of sales, credit material inventory"],
      answer: 0,
      wrong: { 1: "This reverses the entry: it records materials coming back from production.", 2: "Production overhead control takes indirect materials, not direct.", 3: "Materials go to work in progress first; cost of sales is charged when finished goods are sold." },
      why: "Direct materials leave stores (credit material inventory) and become part of the cost of production (debit work in progress).",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a2-05", o: "c1a2", type: "match", marks: 2, diff: 2,
      stem: "On which side of the material inventory account is each of these recorded?",
      rows: ["Materials bought on credit", "Direct materials issued to production", "Faulty materials returned to a supplier", "Unused direct materials returned from production to stores"],
      cols: ["Debit", "Credit"],
      answer: [0, 1, 1, 0],
      why: "Anything coming into stores is a debit (purchases, returns from production); anything going out is a credit (issues, returns to suppliers).",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a2-06", o: "c1a2", type: "num", marks: 2, diff: 2,
      stem: "Use the data for Selsey Mouldings for July. There were no returns or losses. What were the materials purchased in July, to the nearest $?",
      table: { caption: "Selsey Mouldings: materials, July", head: ["Item", "$"], rows: [["Opening inventory", 12500], ["Closing inventory", 14300], ["Direct materials issued", 46800], ["Indirect materials issued", 3700]] },
      answer: { value: 52300, dp: 0, unit: "$" },
      steps: [
        "Opening + purchases = issues + closing.",
        "Purchases = 46,800 + 3,700 + 14,300 − 12,500.",
        "Purchases = $52,300."
      ],
      why: "Purchases are the missing debit: the credits (direct and indirect issues plus the closing balance c/d) must equal the debits (opening balance plus purchases).",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a2-07", o: "c1a2", type: "mc", marks: 2, diff: 2,
      stem: "Use the data for Brindle Ltd for August. What was the value of direct materials issued to production?",
      table: { caption: "Brindle Ltd: materials, August", head: ["Item", "$"], rows: [["Opening inventory", 9000], ["Purchases", 40000], ["Closing inventory", 11000], ["Indirect materials issued", 2500], ["Materials returned to suppliers", 1500]] },
      options: ["$36,500", "$34,000", "$38,000", "$35,500"],
      answer: 1,
      wrong: { 0: "This forgets to take off the indirect materials issued.", 2: "This swaps the opening and closing inventory.", 3: "This forgets to take off the returns to suppliers." },
      why: "Direct issues = 9,000 + 40,000 − 11,000 − 2,500 − 1,500 = $34,000: what was available, less what is left, less the other credits.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a2-08", o: "c1a2", type: "mc", marks: 2, diff: 1,
      stem: "At the end of a period the balance carried down on the material inventory account represents ________. Which word(s) correctly complete this sentence?",
      options: ["the cost of materials used in the period", "the amount owed to suppliers", "the closing inventory of raw materials", "the closing work in progress"],
      answer: 2,
      wrong: { 0: "Materials used are the issues credited in the period, not the balance left.", 1: "Amounts owed to suppliers are in the payables account.", 3: "Work in progress has its own account." },
      why: "The balance c/d is what remains in stores at the period end: the closing raw materials inventory, brought down as next period's opening debit.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a2-09", o: "c1a2", type: "num", marks: 2, diff: 2,
      stem: "Use the data for Ormond Castings for May. What is the closing balance on the material inventory account, to the nearest $?",
      table: { caption: "Ormond Castings: materials, May", head: ["Item", "$"], rows: [["Opening balance", 7400], ["Purchases on credit", 33600], ["Returns to suppliers", 1200], ["Direct materials issued", 28900], ["Indirect materials issued", 2100], ["Returns from production to stores", 800]] },
      answer: { value: 9600, dp: 0, unit: "$" },
      steps: [
        "Debits: 7,400 + 33,600 + 800 = $41,800.",
        "Credits: 1,200 + 28,900 + 2,100 = $32,200.",
        "Closing balance = 41,800 − 32,200 = $9,600."
      ],
      why: "Returns from production come back into stores (debit); returns to suppliers and both kinds of issue go out (credit). The difference is closing inventory.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a2-10", o: "c1a2", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about the material inventory account. (1) Direct materials issued are credited to it and debited to work in progress. (2) Indirect materials issued are debited to it. Which statements are true?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: indirect materials leave stores, so the inventory account is credited.", 2: "Statement 2 is false, so both cannot be true.", 3: "Statement 1 is true: it is the entry for a direct issue." },
      why: "Every issue, direct or indirect, is a credit to material inventory. Direct issues are debited to work in progress; indirect issues to production overhead control.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a2-11", o: "c1a2", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following increase the balance on the material inventory account?",
      options: ["Materials bought on credit", "Materials returned to suppliers", "Indirect materials issued to maintenance", "Unused materials returned from production", "Materials lost in a flood written off"],
      answer: [0, 3],
      wrong: { 1: "Returns to suppliers take inventory out: a credit.", 2: "Any issue takes inventory out of stores: a credit.", 4: "A write-off removes inventory: a credit." },
      why: "Purchases and returns from production both bring materials into stores, so both are debits that raise the balance.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a2-12", o: "c1a2", type: "mc", marks: 2, diff: 2,
      stem: "Use the material inventory account of Tamworth Gears for October. What was the total cost of materials used in production, direct and indirect, in October?",
      table: { caption: "Tamworth Gears: material inventory account, October", head: ["Debit", "$", "Credit", "$"], rows: [["Balance b/d", 22000, "Work in progress", 49000], ["Payables", 61000, "Production overhead control", 6000], ["", "", "Balance c/d", 28000]] },
      options: ["$49,000", "$61,000", "$67,000", "$55,000"],
      answer: 3,
      wrong: { 0: "This is direct materials only; the indirect materials of $6,000 were also used.", 1: "This is purchases, not materials used.", 2: "This swaps the opening and closing balances (28,000 + 61,000 − 22,000)." },
      why: "Materials used = WIP 49,000 + production overhead 6,000 = $55,000, which equals opening 22,000 + purchases 61,000 − closing 28,000.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a2-13", o: "c1a2", type: "mc", marks: 2, diff: 2,
      stem: "The material inventory account of Wexley Ltd shows a credit entry labelled 'Payables $2,400'. What does it represent?",
      options: ["Materials bought on credit", "Cash paid to suppliers", "Materials returned to suppliers", "Materials returned from production"],
      answer: 2,
      wrong: { 0: "Purchases on credit are debits labelled 'Payables'.", 1: "Paying a supplier affects cash and payables only, not inventory.", 3: "Returns from production are debits labelled 'Work in progress'." },
      why: "A credit means inventory went out, and the label shows the other side is payables: materials sent back reduce what is owed to the supplier.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a2-14", o: "c1a2", type: "mc", marks: 2, diff: 1,
      stem: "A stocktake at Rydal Ltd finds that materials costing $700 have been lost and must be written off. On which side of the material inventory account is the loss recorded?",
      options: ["Debit, as the loss is a cost", "Credit, as inventory falls", "Debit, as payables rise", "No entry, as nothing was issued"],
      answer: 1,
      wrong: { 0: "The cost is debited to another account; in the inventory account the asset goes down.", 2: "A loss does not change what is owed to suppliers.", 3: "The records must be brought down to the inventory actually held." },
      why: "A loss reduces the asset, so material inventory is credited and the cost is debited elsewhere, so that the book balance matches the count.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a2-15", o: "c1a2", type: "match", marks: 2, diff: 3,
      stem: "For each entry in Grange Ltd's material inventory account, which account holds the other side of the double entry?",
      rows: ["Debit: materials bought on credit", "Credit: lubricants issued for machine servicing", "Credit: steel issued to make products", "Debit: unused steel returned to stores"],
      cols: ["Payables", "Work in progress", "Production overhead control"],
      answer: [0, 2, 1, 1],
      why: "Credit purchases are owed to payables. Lubricants for servicing are indirect, so they go to production overhead. Steel in products is direct, so it goes to work in progress, and steel coming back is taken out of work in progress.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a3-01", o: "c1a3", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are holding costs?",
      options: ["Delivery charge on each order", "Insurance of goods in store", "Lost contribution when inventory runs out", "Interest on capital tied up in inventory", "Clerical cost of processing each purchase invoice"],
      answer: [1, 3],
      wrong: { 0: "A charge for each delivery is an ordering cost.", 2: "Lost contribution is a stockout cost.", 4: "Processing each order's paperwork is an ordering cost." },
      why: "Holding costs arise from keeping inventory: insuring it and the cost of the capital tied up in it both rise with the amount held.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a3-02", o: "c1a3", type: "match", marks: 2, diff: 2,
      stem: "Classify each cost at Ellery Cosmetics as an ordering, holding or stockout cost.",
      rows: ["Telephone and clerical costs of placing each order", "Rent of extra warehouse space", "Goods going out of date in store", "Extra cost of an urgent delivery after inventory ran out"],
      cols: ["Ordering cost", "Holding cost", "Stockout cost"],
      answer: [0, 1, 1, 2],
      why: "Placing orders is an ordering cost. Storage space and deterioration rise with inventory held, so they are holding costs. Paying extra for urgent supply is a cost of running out.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a3-03", o: "c1a3", type: "num", marks: 2, diff: 1,
      stem: "Burnham Tiles uses 36,000 boxes of grout a year, ordered in batches of 1,500 boxes. Each order costs $45 to place and receive. What is the annual ordering cost, to the nearest $?",
      answer: { value: 1080, dp: 0, unit: "$" },
      steps: [
        "Number of orders = 36,000 ÷ 1,500 = 24.",
        "Annual ordering cost = 24 × $45 = $1,080."
      ],
      why: "Annual ordering cost = (D ÷ Q) × Co: the number of orders a year times the cost of each.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a3-04", o: "c1a3", type: "num", marks: 2, diff: 2,
      stem: "Calder Valves orders a component in batches of 800 units and keeps a buffer inventory of 150 units. Holding one unit for a year costs $2.50. Demand is steady. What is the annual holding cost, to the nearest $?",
      answer: { value: 1375, dp: 0, unit: "$" },
      steps: [
        "Average inventory = 800 ÷ 2 + 150 = 550 units.",
        "Annual holding cost = 550 × $2.50 = $1,375."
      ],
      why: "Half of each order is held on average, and the buffer is always held, so average inventory is Q ÷ 2 + buffer.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a3-05", o: "c1a3", type: "mc", marks: 2, diff: 2,
      stem: "Dawlish Foods orders packaging in batches of 2,000 units and holds a buffer inventory of 300 units. Holding one unit for a year costs $1.20. Demand is steady. What is the annual holding cost?",
      options: ["$1,200", "$1,380", "$2,760", "$1,560"],
      answer: 3,
      wrong: { 0: "This leaves out the buffer inventory: 1,000 × $1.20.", 1: "This halves the buffer as well as the order: (1,000 + 150) × $1.20.", 2: "This forgets to halve the order quantity: (2,000 + 300) × $1.20." },
      why: "Average inventory = 2,000 ÷ 2 + 300 = 1,300 units; 1,300 × $1.20 = $1,560.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a3-06", o: "c1a3", type: "num", marks: 2, diff: 2,
      stem: "Use the data for a raw material at Penrose Cables. What is the total annual ordering and holding cost, to the nearest $?",
      table: { caption: "Penrose Cables: copper wire", head: ["Item", "Value"], rows: [["Annual demand", "24,000 m"], ["Order quantity", "1,200 m"], ["Cost per order", "$60"], ["Holding cost per metre per year", "$3"], ["Buffer inventory", "200 m"]] },
      answer: { value: 3600, dp: 0, unit: "$" },
      steps: [
        "Orders a year = 24,000 ÷ 1,200 = 20; ordering cost = 20 × $60 = $1,200.",
        "Average inventory = 1,200 ÷ 2 + 200 = 800 m; holding cost = 800 × $3 = $2,400.",
        "Total = 1,200 + 2,400 = $3,600."
      ],
      why: "Ordering cost is (D ÷ Q) × Co and holding cost is (Q ÷ 2 + buffer) × Ch; the buffer adds to holding cost but not to ordering cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a3-07", o: "c1a3", type: "mc", marks: 2, diff: 2,
      stem: "Hythe Instruments buys a part for $25. Holding costs are 12% of the purchase price a year for capital, plus storage of $0.50 per unit a year. It orders 600 units at a time and keeps no buffer. Demand is steady. What is the annual holding cost?",
      options: ["$900", "$1,050", "$2,100", "$3,600"],
      answer: 1,
      wrong: { 0: "This leaves out the storage cost: 300 × $3.", 2: "This forgets to halve the order quantity: 600 × $3.50.", 3: "This takes the 12% as $12 a unit: 300 × $12." },
      why: "Holding cost per unit = 12% × $25 + $0.50 = $3.50. Average inventory = 600 ÷ 2 = 300, so 300 × $3.50 = $1,050.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a3-08", o: "c1a3", type: "mc", marks: 2, diff: 1,
      stem: "Linton Ltd decides to order a material in larger batches, with annual demand unchanged. What is the effect on its annual inventory costs?",
      options: ["Ordering cost rises and holding cost falls", "Both ordering and holding costs rise", "Ordering cost falls and holding cost rises", "Both ordering and holding costs fall"],
      answer: 2,
      wrong: { 0: "This is the effect of smaller batches: more orders, less inventory.", 1: "Fewer orders cannot raise the annual ordering cost.", 3: "Larger batches raise average inventory, so holding cost cannot fall." },
      why: "Larger batches mean fewer orders a year (lower ordering cost) but a higher average inventory, Q ÷ 2 (higher holding cost).",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a3-09", o: "c1a3", type: "mc", marks: 2, diff: 1,
      stem: "Why does Morvah Chemicals keep a buffer inventory of a key ingredient?",
      options: ["To earn quantity discounts", "To cover demand or lead times above those expected", "To reduce its annual holding cost", "To reduce the number of orders placed"],
      answer: 1,
      wrong: { 0: "Discounts depend on the size of each order, not on a safety reserve.", 2: "A buffer is always in store, so it raises holding cost.", 3: "The number of orders depends on the order quantity, which a buffer does not change." },
      why: "Buffer (safety) inventory protects against running out when demand in the lead time, or the lead time itself, turns out higher than expected.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a3-10", o: "c1a3", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about buffer inventory true or false?",
      rows: ["Holding buffer inventory raises the annual holding cost", "The size of the buffer changes the number of orders placed each year", "Under steady demand, the whole buffer is in store on average", "A larger buffer raises the risk of a stockout"],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "The buffer sits in store all the time, adding buffer × Ch to holding cost. The number of orders depends only on demand and order size. A larger buffer lowers, not raises, the risk of running out.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a3-11", o: "c1a3", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT an ordering cost?",
      options: ["Clerical cost of raising each purchase order", "Insurance of materials in the warehouse", "Delivery charge paid on each order", "Inspecting each delivery on arrival"],
      answer: 1,
      wrong: { 0: "Paperwork for each order is an ordering cost.", 2: "A charge for each delivery is an ordering cost.", 3: "Each delivery must be inspected, so this cost is incurred once per order." },
      why: "Insurance depends on how much inventory is kept, so it is a holding cost; the others are incurred once for every order placed.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a3-12", o: "c1a3", type: "num", marks: 2, diff: 2,
      stem: "Rossall Brewing raises its buffer inventory of hops from 250 kg to 400 kg. Holding one kg for a year costs $2.40, and the order quantity is unchanged. By how much does the annual holding cost rise, to the nearest $?",
      answer: { value: 360, dp: 0, unit: "$" },
      steps: [
        "The buffer rises by 400 − 250 = 150 kg.",
        "The whole buffer is held all year, so it is not halved.",
        "Extra holding cost = 150 × $2.40 = $360."
      ],
      why: "Average inventory is Q ÷ 2 + buffer. With Q unchanged, average inventory rises by the full increase in the buffer.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a3-13", o: "c1a3", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is a stockout cost?",
      options: ["Rent of the stores building", "Cost of capital tied up in inventory", "Goodwill lost when customer orders cannot be filled", "Clerical cost of placing each order"],
      answer: 2,
      wrong: { 0: "Rent of storage space is a holding cost.", 1: "Capital tied up is a holding cost.", 3: "Placing orders is an ordering cost." },
      why: "Stockout costs arise from not having inventory when needed: lost goodwill and lost sales, idle production and emergency orders.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a3-14", o: "c1a3", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. (1) The cost of capital tied up in inventory is a holding cost even though no cash is paid out for it. (2) The cost of placing one order usually rises with the number of units ordered. Which statements are true?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: ordering cost is a cost per order, whatever its size.", 2: "Statement 2 is false, so both cannot be true.", 3: "Statement 1 is true: money in inventory could earn a return elsewhere, an opportunity cost." },
      why: "The cost of capital is an opportunity cost of holding inventory. Ordering costs, such as paperwork and delivery charges, are incurred per order and do not depend on its size.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a3-15", o: "c1a3", type: "mc", marks: 2, diff: 3,
      stem: "Use the data for a component bought by Tregaron Motors. Demand is steady. What is the total annual cost of the component, including its purchase cost?",
      table: { caption: "Tregaron Motors: component T7", head: ["Item", "Value"], rows: [["Annual demand", "5,000 units"], ["Purchase price", "$8 per unit"], ["Order quantity", "500 units"], ["Cost per order", "$30"], ["Holding cost per unit per year", "$1.60"], ["Buffer inventory", "100 units"]] },
      options: ["$40,700", "$40,860", "$860", "$41,260"],
      answer: 1,
      wrong: { 0: "This leaves out the buffer inventory's holding cost.", 2: "This is ordering and holding cost only; the purchase cost of $40,000 is left out.", 3: "This forgets to halve the order quantity: (500 + 100) × $1.60 = $960." },
      why: "Purchase 5,000 × $8 = $40,000; ordering 10 × $30 = $300; holding (250 + 100) × $1.60 = $560; total $40,860.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a4-01", o: "c1a4", type: "num", marks: 2, diff: 1,
      stem: "Hartley Garden Centre sells 18,000 bags of compost a year. Each order costs $100 and holding one bag for a year costs $4. What is the economic order quantity, to the nearest bag?",
      answer: { value: 949, dp: 0, unit: "bags" },
      steps: [
        "EOQ = √(2CoD ÷ Ch).",
        "= √(2 × 100 × 18,000 ÷ 4) = √900,000.",
        "= 948.68, so 949 bags."
      ],
      why: "The formulae sheet's EOQ, with Co the cost per order, D annual demand and Ch the annual holding cost per unit.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a4-02", o: "c1a4", type: "mc", marks: 2, diff: 2,
      stem: "Annual demand for a filter at Glenfield Water is 12,500 units. Each order costs $64 and holding one filter for a year costs $1.60. What is the economic order quantity?",
      options: ["707 units", "25 units", "1,000 units", "1,000,000 units"],
      answer: 2,
      wrong: { 0: "This leaves the 2 out of the formula: √(64 × 12,500 ÷ 1.60).", 1: "This swaps Co and Ch: √(2 × 1.60 × 12,500 ÷ 64).", 3: "This forgets to take the square root." },
      why: "EOQ = √(2 × 64 × 12,500 ÷ 1.60) = √1,000,000 = 1,000 units.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a4-03", o: "c1a4", type: "num", marks: 2, diff: 2,
      stem: "Ilkley Optics uses 9,600 lenses a year, bought at $40 each. Each order costs $75, and annual holding costs are 15% of the purchase price. What is the economic order quantity, to the nearest lens?",
      answer: { value: 490, dp: 0, unit: "lenses" },
      steps: [
        "Ch = 15% × $40 = $6 per lens per year.",
        "EOQ = √(2 × 75 × 9,600 ÷ 6) = √240,000.",
        "= 489.90, so 490 lenses."
      ],
      why: "When the holding cost is given as a percentage of price, turn it into $ per unit per year before using the EOQ formula.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a4-04", o: "c1a4", type: "mc", marks: 2, diff: 2,
      stem: "Jarrow Print uses 400 reams of paper a week and works 50 weeks a year. Each order costs $50 and holding one ream for a year costs $2. What is the economic order quantity, to the nearest ream?",
      options: ["141 reams", "707 reams", "1,000 reams", "1,020 reams"],
      answer: 2,
      wrong: { 0: "This uses weekly demand with an annual holding cost: √(2 × 50 × 400 ÷ 2).", 1: "This leaves the 2 out of the formula: √(50 × 20,000 ÷ 2).", 3: "This uses 52 weeks instead of the 50 worked: √(2 × 50 × 20,800 ÷ 2)." },
      why: "Annual demand = 400 × 50 = 20,000 reams, to match the annual holding cost. EOQ = √(2 × 50 × 20,000 ÷ 2) = √1,000,000 = 1,000 reams.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a4-05", o: "c1a4", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT an assumption of the basic EOQ model?",
      options: ["Demand is constant and known", "The purchase price does not change with order size", "The cost of an order varies with its size", "Holding cost per unit per year is constant"],
      answer: 2,
      wrong: { 0: "The model does assume steady, known demand.", 1: "The basic model assumes no quantity discounts.", 3: "The model does assume a constant Ch." },
      why: "The basic EOQ model takes the cost of placing an order (Co) as the same whatever the order's size; that is why ordering cost per year depends only on the number of orders.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a4-06", o: "c1a4", type: "mc", marks: 2, diff: 1,
      stem: "At the economic order quantity, the annual ordering cost is ________ the annual holding cost. Which word(s) correctly complete this sentence?",
      options: ["twice", "equal to", "half", "greater than"],
      answer: 1,
      wrong: { 0: "If ordering cost were twice holding cost, larger orders would lower the total.", 2: "If ordering cost were half holding cost, smaller orders would lower the total.", 3: "If ordering cost were higher, ordering more at a time would still save money." },
      why: "Total ordering and holding cost is lowest where the falling ordering cost and the rising holding cost are equal, which is at the EOQ.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a4-07", o: "c1a4", type: "num", marks: 2, diff: 2,
      stem: "Kenmore Ltd uses 36,000 units of a part a year. Each order costs $60 and holding one unit for a year costs $3. It orders the economic order quantity. What is its total annual ordering and holding cost, to the nearest $?",
      answer: { value: 3600, dp: 0, unit: "$" },
      steps: [
        "EOQ = √(2 × 60 × 36,000 ÷ 3) = √1,440,000 = 1,200 units.",
        "Ordering cost = (36,000 ÷ 1,200) × $60 = 30 × $60 = $1,800.",
        "Holding cost = (1,200 ÷ 2) × $3 = $1,800.",
        "Total = 1,800 + 1,800 = $3,600."
      ],
      why: "Find the EOQ first, then the two annual costs at it; at the EOQ they are equal, which checks the working.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a4-08", o: "c1a4", type: "mc", marks: 2, diff: 2,
      stem: "Annual demand for a product at Lowther Ltd rises to four times its old level, with the cost per order and the holding cost per unit unchanged. What happens to the economic order quantity?",
      options: ["It rises to four times its old level", "It is unchanged", "It rises by half", "It doubles"],
      answer: 3,
      wrong: { 0: "This ignores the square root in the formula.", 1: "Demand is in the formula, so a change in it moves the EOQ.", 2: "A 50% rise would follow from a demand rise of 2.25 times, not 4 times." },
      why: "EOQ = √(2CoD ÷ Ch), so it moves with the square root of demand: √4 = 2, so the EOQ doubles.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a4-09", o: "c1a4", type: "mc", marks: 2, diff: 3,
      stem: "Mardale Ltd needs 8,000 units a year at a list price of $20. Each order costs $20 and holding costs are 10% of the price paid a year. The supplier gives 2% off orders of 1,000 units or more and 3% off orders of 2,000 units or more. Which order quantity gives the lowest total annual cost?",
      options: ["283 units", "400 units", "1,000 units", "2,000 units"],
      answer: 3,
      wrong: { 0: "This is an EOQ worked without the 2 in the formula, and the discounts are ignored.", 1: "400 is the EOQ, but its total of $160,800 is beaten by both discounts; it wins only if purchase cost is left out.", 2: "1,000 units cost $157,940 a year, more than the $157,220 at 2,000." },
      why: "EOQ = √(2 × 20 × 8,000 ÷ 2) = 400: total $160,800. At 1,000: 156,800 + 160 + 980 = $157,940. At 2,000: 155,200 + 80 + 1,940 = $157,220, the lowest.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a4-10", o: "c1a4", type: "num", marks: 2, diff: 3,
      stem: "Netherby Ltd uses 6,000 units a year at $50 each. Each order costs $150 and annual holding costs are 12% of the price paid. The supplier offers 2% off orders of 1,500 units or more. What is the total annual cost, including purchase cost, if Netherby orders 1,500 units at a time, to the nearest $?",
      answer: { value: 299010, dp: 0, unit: "$" },
      steps: [
        "Discounted price = $50 × 0.98 = $49; Ch = 12% × $49 = $5.88.",
        "Purchase cost = 6,000 × $49 = $294,000.",
        "Ordering cost = (6,000 ÷ 1,500) × $150 = 4 × $150 = $600.",
        "Holding cost = (1,500 ÷ 2) × $5.88 = $4,410.",
        "Total = 294,000 + 600 + 4,410 = $299,010."
      ],
      why: "With a discount, compare total annual cost (purchase + ordering + holding). As Ch is a percentage of price, it falls with the discounted price.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a4-11", o: "c1a4", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the economic order quantity true or false?",
      rows: ["The EOQ minimises the total of annual ordering and holding costs", "A higher cost per order gives a higher EOQ", "A higher holding cost per unit gives a higher EOQ", "Buffer inventory is added to annual demand in the EOQ formula"],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Co is in the numerator, so a dearer order means fewer, larger orders. Ch is in the denominator, so dearer holding means smaller orders. Buffer inventory changes holding cost but plays no part in the EOQ formula.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a4-12", o: "c1a4", type: "mc", marks: 2, diff: 2,
      stem: "The chart shows Oxenhope Ltd's annual ordering cost and holding cost for a material at different order quantities. What are the economic order quantity and the annual holding cost at that quantity?",
      chart: { kind: "line", title: "Oxenhope Ltd: annual inventory costs", x: "Order quantity (units)", y: "Annual cost ($)", series: [
        { label: "Ordering cost", points: [[200, 3200], [400, 1600], [600, 1067], [800, 800], [1000, 640], [1200, 533], [1600, 400], [2000, 320]] },
        { label: "Holding cost", points: [[200, 200], [400, 400], [600, 600], [800, 800], [1000, 1000], [1200, 1200], [1600, 1600], [2000, 2000]] }
      ] },
      options: ["800 units and $800", "800 units and $1,600", "1,600 units and $800", "400 units and $400"],
      answer: 0,
      wrong: { 1: "$1,600 is the total of ordering and holding cost at 800 units, not the holding cost.", 2: "1,600 units is where holding cost reaches $1,600; at that point ordering cost is only $400.", 3: "400 units is the average inventory at the EOQ, not the EOQ." },
      why: "The EOQ is where the two lines cross: 800 units, with each cost at $800 and the total at its lowest, $1,600.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a4-13", o: "c1a4", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following would REDUCE the economic order quantity, other things being equal?",
      options: ["A rise in annual demand", "A rise in the cost of placing an order", "A rise in the holding cost per unit", "A fall in the holding cost per unit"],
      answer: 2,
      wrong: { 0: "Demand is in the numerator, so a rise increases the EOQ.", 1: "Co is in the numerator, so a rise increases the EOQ.", 3: "Ch is in the denominator, so a fall increases the EOQ." },
      why: "EOQ = √(2CoD ÷ Ch). A higher Ch makes holding dearer, so it pays to hold less by ordering smaller amounts.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a4-14", o: "c1a4", type: "num", marks: 2, diff: 2,
      stem: "Pewsey Fixings uses 27,000 boxes of screws a year. Each order costs $40, and holding one box costs $0.25 a month. What is the economic order quantity, to the nearest box?",
      answer: { value: 849, dp: 0, unit: "boxes" },
      steps: [
        "Annual holding cost per box = $0.25 × 12 = $3.",
        "EOQ = √(2 × 40 × 27,000 ÷ 3) = √720,000.",
        "= 848.53, so 849 boxes."
      ],
      why: "D is annual, so Ch must also be annual before it goes into the EOQ formula.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a4-15", o: "c1a4", type: "mc", marks: 2, diff: 3,
      stem: "Quarry Lane Ltd uses 3,000 units a year at $5 each. Each order costs $30 and holding one unit for a year costs $2, whatever the price. It now orders the EOQ of 300 units. The supplier offers 1% off orders of 1,500 units or more. How would ordering 1,500 units at a time change total annual cost?",
      options: ["A decrease of $150", "An increase of $1,050", "A decrease of $390", "An increase of $810"],
      answer: 3,
      wrong: { 0: "This counts only the price saving of 1% × $15,000.", 1: "This leaves out the saving in ordering cost of $240.", 2: "This leaves out the rise in holding cost of $1,200." },
      why: "At 300: 15,000 + 300 + 300 = $15,600. At 1,500: 14,850 + 60 + 1,500 = $16,410. Cost rises by $810, so the discount should be refused.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a5-01", o: "c1a5", type: "num", marks: 2, diff: 1,
      stem: "Alder Plastics makes a moulded clip in batches. What is its economic batch quantity, to the nearest unit?",
      table: { caption: "Alder Plastics: the moulded clip", head: ["Item", "Value"], rows: [["Annual demand", "48,000 units"], ["Annual production rate", "120,000 units"], ["Set-up cost per batch", "$300"], ["Holding cost per unit per year", "$2"]] },
      answer: { value: 4899, dp: 0, unit: "units" },
      steps: [
        "1 − D/R = 1 − 48,000 ÷ 120,000 = 0.6.",
        "2CoD = 2 × 300 × 48,000 = 28,800,000.",
        "Ch(1 − D/R) = 2 × 0.6 = 1.2.",
        "EBQ = √(28,800,000 ÷ 1.2) = √24,000,000 = 4,898.98, so 4,899 units."
      ],
      why: "The EBQ formula from the formulae sheet divides 2CoD by Ch(1 − D/R), allowing for clips being used while the batch is made.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a5-02", o: "c1a5", type: "mc", marks: 2, diff: 2,
      stem: "Bryn Castings makes a bracket it uses at 36,000 a year; it can make 90,000 a year. A set-up costs $250 and holding one bracket for a year costs $3. What is the economic batch quantity, to the nearest unit?",
      options: ["2,449", "3,873", "3,162", "2,236"],
      answer: 2,
      wrong: { 0: "This is the EOQ: it leaves out the (1 − D/R) bracket, as if the whole batch arrived at once.", 1: "This uses D/R (0.4) in the bracket instead of 1 − D/R (0.6).", 3: "This leaves the 2 out of the top line of the formula." },
      why: "1 − D/R = 1 − 0.4 = 0.6. EBQ = √(2 × 250 × 36,000 ÷ (3 × 0.6)) = √10,000,000 = 3,162 brackets.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a5-03", o: "c1a5", type: "mc", marks: 2, diff: 2,
      stem: "Cotter Foods makes a sauce base in batches of 6,000 litres. It can make 100,000 litres a year and uses 40,000 litres a year, steadily, including during each run. What is the average inventory of sauce base, in litres?",
      options: ["3,000", "1,800", "3,600", "1,200"],
      answer: 1,
      wrong: { 0: "Q ÷ 2 ignores the sauce used while the batch is being made.", 2: "Q(1 − D/R) = 3,600 is the maximum inventory, not the average.", 3: "This multiplies Q ÷ 2 by D/R (0.4) instead of 1 − D/R (0.6)." },
      why: "With gradual build-up, average inventory = Q ÷ 2 × (1 − D/R) = 3,000 × (1 − 0.4) = 1,800 litres: half of the peak of 3,600.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a5-04", o: "c1a5", type: "num", marks: 2, diff: 2,
      stem: "Dunmore Glass makes 3,000 panels in each production run. What is its total annual set-up and holding cost, to the nearest $?",
      table: { caption: "Dunmore Glass: panels", head: ["Item", "Value"], rows: [["Annual demand", "24,000 panels"], ["Annual production rate", "60,000 panels"], ["Set-up cost per run", "$400"], ["Holding cost per panel per year", "$5"]] },
      answer: { value: 7700, dp: 0, unit: "$" },
      steps: [
        "Runs a year = 24,000 ÷ 3,000 = 8; set-up cost = 8 × $400 = $3,200.",
        "1 − D/R = 1 − 24,000 ÷ 60,000 = 0.6.",
        "Average inventory = 3,000 ÷ 2 × 0.6 = 900 panels.",
        "Holding cost = 900 × $5 = $4,500.",
        "Total = $3,200 + $4,500 = $7,700."
      ],
      why: "Set-up cost is runs a year × Co; holding cost is Ch on the average inventory Q ÷ 2 × (1 − D/R), as panels are used during each run.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a5-05", o: "c1a5", type: "num", marks: 2, diff: 3,
      stem: "Elstow Paints makes a tint it uses at 50,000 litres a year; its plant can make 200,000 litres a year. A set-up costs $500 and holding one litre for a year costs $4. If it makes the tint in economic batch quantities, how many production runs will it make a year, to one decimal place?",
      answer: { value: 12.2, dp: 1, unit: "runs" },
      steps: [
        "1 − D/R = 1 − 50,000 ÷ 200,000 = 0.75.",
        "EBQ = √(2 × 500 × 50,000 ÷ (4 × 0.75)) = √(50,000,000 ÷ 3) = √16,666,667 = 4,082.5 litres.",
        "Runs a year = 50,000 ÷ 4,082.5 = 12.247, so 12.2 runs."
      ],
      why: "First find the EBQ with the formula, then divide annual demand by it to find the number of production runs.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a5-06", o: "c1a5", type: "num", marks: 2, diff: 2,
      stem: "Fernhill Bakery makes 9,000 pastry cases in each run, at 600 a day. It uses 150 a day, every day, including while the run is going on. What is the highest number of cases in inventory during a cycle?",
      answer: { value: 6750, dp: 0, unit: "cases" },
      steps: [
        "Length of run = 9,000 ÷ 600 = 15 days.",
        "Used during the run = 15 × 150 = 2,250 cases.",
        "Peak = 9,000 − 2,250 = 6,750 cases.",
        "Check: Q(1 − D/R) = 9,000 × (1 − 150 ÷ 600) = 9,000 × 0.75 = 6,750."
      ],
      why: "Inventory peaks at the end of the run, when all 9,000 have been made but some have already been used: Q(1 − D/R).",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a5-07", o: "c1a5", type: "mc", marks: 2, diff: 2,
      stem: "With the same set-up or ordering cost, holding cost and annual demand, why is the economic batch quantity larger than the economic order quantity?",
      options: ["Inventory builds up gradually, so less is held on average per batch", "Set-up costs per run are always higher than the cost of placing an order", "Items made in-house cost less to hold than items bought", "The production rate is lower than the demand rate"],
      answer: 0,
      wrong: { 1: "The question holds the cost per run or order the same, so this cannot be the reason.", 2: "The question holds the holding cost the same; it is the quantity held that is lower.", 3: "The EBQ model needs the production rate to exceed demand, or inventory would never build up." },
      why: "Because units are used as they are made, average inventory is Q ÷ 2 × (1 − D/R), less than Q ÷ 2. Holding a batch costs less, so a bigger batch is economic.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a5-08", o: "c1a5", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about the economic batch quantity model are correct?",
      options: ["The model assumes production is slower than demand", "Peak inventory is below the batch size, as units are used during the run", "At the EBQ, annual holding cost is twice the annual set-up cost", "Co in the formula is the cost of setting up one production run", "Each batch enters inventory all at once"],
      answer: [1, 3],
      wrong: { 0: "Production must be faster than demand, or inventory could not build up.", 2: "At the EBQ, annual holding cost equals annual set-up cost.", 4: "That is the EOQ assumption; in the EBQ model inventory builds up during the run." },
      why: "Units made are partly used at once, so the peak is Q(1 − D/R), below Q. In the EBQ the set-up cost per run takes the place of the ordering cost as Co.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a5-09", o: "c1a5", type: "match", marks: 2, diff: 3,
      stem: "Each change below happens on its own, with everything else unchanged. Will it increase or decrease the economic batch quantity?",
      rows: ["A rise in the set-up cost per run", "A rise in the holding cost per unit per year", "A rise in the annual production rate, with demand unchanged", "A rise in annual demand, with the production rate unchanged"],
      cols: ["Increase", "Decrease"],
      answer: [0, 1, 1, 0],
      why: "Co and D are on top of the formula, so rises increase the EBQ (higher D also shrinks 1 − D/R below). Ch is underneath. A higher R makes 1 − D/R larger, raising the bottom line and lowering the EBQ.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a5-10", o: "c1a5", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. (1) The EBQ model assumes the whole batch enters inventory when the run ends. (2) If the production rate is very large compared with demand, the EBQ is close to the EOQ. Which statements are true?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false: in the EBQ model units enter inventory as they are made, through the run.", 2: "Statement 1 is false, so both cannot be true.", 3: "Statement 2 is true: as D/R nears 0, the bracket nears 1." },
      why: "When R is huge compared with D, 1 − D/R is close to 1, so the EBQ formula becomes the EOQ formula. Gradual build-up is the whole point of the EBQ model.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a5-11", o: "c1a5", type: "mc", marks: 2, diff: 3,
      stem: "Gorran Metals makes a part in its economic batch quantity of 4,000 units. Demand is 60,000 a year, the production rate 150,000 a year, the set-up cost $160 a run and the holding cost $2 a unit a year. What is the total annual set-up and holding cost?",
      options: ["$2,400", "$6,400", "$7,200", "$4,800"],
      answer: 3,
      wrong: { 0: "This is the set-up cost alone (15 runs × $160); the holding cost, which is equal at the EBQ, is left out.", 1: "This charges holding cost on Q ÷ 2 = 2,000 units, ignoring the parts used during each run.", 2: "This charges holding cost on the maximum inventory of 2,400 instead of the average of 1,200." },
      why: "Set-up: 60,000 ÷ 4,000 = 15 runs × $160 = $2,400. Holding: 4,000 ÷ 2 × (1 − 0.4) = 1,200 units × $2 = $2,400. Total $4,800; the two halves are equal at the EBQ.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a5-12", o: "c1a5", type: "mc", marks: 2, diff: 1,
      stem: "In the economic batch quantity formula, what does Co stand for?",
      options: ["The cost of the materials in one batch", "The cost of setting up for one production run", "The cost of holding one unit for a year", "The variable cost of making one unit"],
      answer: 1,
      wrong: { 0: "Material cost depends on how many units are made, not on how many runs; it is not part of the trade-off.", 2: "That is Ch, which sits under the line.", 3: "The cost of making a unit is the same whatever the batch size, so it does not affect the EBQ." },
      why: "In the EBQ model the set-up cost of each run plays the part the ordering cost plays in the EOQ: a cost per batch, whatever its size.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a5-13", o: "c1a5", type: "num", marks: 2, diff: 3,
      stem: "Hesketh Toys works 250 days a year. It uses a plastic wheel at 30 a day and, during a run, makes 120 a day. A set-up costs $270 and holding one wheel for a year costs $1.20. What is the economic batch quantity, to the nearest unit?",
      answer: { value: 2121, dp: 0, unit: "wheels" },
      steps: [
        "Annual demand D = 30 × 250 = 7,500 wheels.",
        "D/R = 30 ÷ 120 = 0.25, so 1 − D/R = 0.75.",
        "2CoD = 2 × 270 × 7,500 = 4,050,000.",
        "Ch(1 − D/R) = 1.20 × 0.75 = 0.9.",
        "EBQ = √(4,050,000 ÷ 0.9) = √4,500,000 = 2,121.3, so 2,121 wheels."
      ],
      why: "D must be annual because Ch is a cost per year; the ratio D/R can use the daily rates, as both are per day.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a5-14", o: "c1a5", type: "mc", marks: 2, diff: 3,
      stem: "The chart shows Ivel Printing's inventory of a part it makes itself. Each run lasts 16 working days and the part is used at a steady 100 a day all the time. How many parts are made each day during a run?",
      chart: { kind: "line", title: "Ivel Printing: inventory of the part", x: "Working day", y: "Units", series: [{ label: "Inventory", points: [[0, 0], [16, 2400], [40, 0], [56, 2400], [80, 0]] }] },
      options: ["250", "150", "100", "60"],
      answer: 0,
      wrong: { 1: "2,400 ÷ 16 is only the net build-up a day; the 100 used each day during the run is left out.", 2: "100 is the rate at which the part is used, not made.", 3: "2,400 ÷ 40 spreads the peak over the whole 40-day cycle, mixing run days with days when nothing is made." },
      why: "Inventory rises by 2,400 in 16 days, so it grows by 150 a day net. As 100 are used each day, the run makes 150 + 100 = 250 a day (a batch of 4,000).",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a5-15", o: "c1a5", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT needed to calculate an economic batch quantity?",
      options: ["Annual demand", "Annual production rate", "Set-up cost per run", "Selling price per unit"],
      answer: 3,
      wrong: { 0: "Annual demand is D, in the formula twice.", 1: "The production rate is R, in the (1 − D/R) bracket.", 2: "The set-up cost per run is Co, on the top line." },
      why: "The EBQ balances set-up costs against holding costs. It uses D, R, Co and Ch; the selling price plays no part in it.",
      rev: ['solve', 'fact']
    },

    {
      id: "c1a6-01", o: "c1a6", type: "num", marks: 2, diff: 1,
      stem: "Halden Bakery uses flour at a steady 250 kg a day. Each order takes 6 days to arrive and the bakery keeps a buffer of 500 kg. At what level of inventory should it reorder flour?",
      answer: { value: 2000, dp: 0, unit: "kg" },
      steps: [
        "Usage in the lead time = 250 × 6 = 1,500 kg.",
        "Reorder level = 1,500 + 500 buffer = 2,000 kg."
      ],
      why: "With constant usage and lead time, the reorder level is the usage during the lead time plus the buffer, so the order arrives just as inventory falls to the buffer.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a6-02", o: "c1a6", type: "mc", marks: 2, diff: 1,
      stem: "Yeadon Fittings has the following data for a valve. What reorder level ensures it never runs out, so long as usage and lead time stay within these limits?",
      table: { caption: "Yeadon Fittings: valve", head: ["", "Minimum", "Average", "Maximum"], rows: [["Usage per day (units)", 120, 150, 180], ["Lead time (days)", 8, 10, 12]] },
      options: ["1,500", "1,800", "2,160", "960"],
      answer: 2,
      wrong: { 0: "Average usage × average lead time: a longer or busier lead time would cause a stockout.", 1: "Maximum usage × average lead time ignores the longest lead time.", 3: "Minimum usage × minimum lead time is used in the maximum level, not the reorder level." },
      why: "Reorder level = maximum usage × maximum lead time = 180 × 12 = 2,160, which covers the worst case within the limits.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a6-03", o: "c1a6", type: "num", marks: 2, diff: 2,
      stem: "Kelso Paper orders 6,000 reels at a time and sets its reorder level as maximum usage × maximum lead time. What is its maximum inventory level, in reels?",
      table: { caption: "Kelso Paper: reels", head: ["", "Minimum", "Average", "Maximum"], rows: [["Usage per week (reels)", 500, 650, 800], ["Lead time (weeks)", 3, 4, 5]] },
      answer: { value: 8500, dp: 0, unit: "reels" },
      steps: [
        "Reorder level = 800 × 5 = 4,000 reels.",
        "Minimum usage × minimum lead time = 500 × 3 = 1,500 reels.",
        "Maximum level = 4,000 + 6,000 − 1,500 = 8,500 reels."
      ],
      why: "Maximum level = reorder level + reorder quantity − (minimum usage × minimum lead time): the most inventory there should be if the order arrives as fast as possible while usage is low.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a6-04", o: "c1a6", type: "mc", marks: 2, diff: 2,
      stem: "Lomond Dairy sets its reorder level for cartons as maximum usage × maximum lead time. What is its minimum inventory level?",
      table: { caption: "Lomond Dairy: cartons", head: ["", "Minimum", "Average", "Maximum"], rows: [["Usage per day (units)", 40, 55, 70], ["Lead time (days)", 10, 12, 15]] },
      options: ["650", "390", "1,050", "660"],
      answer: 1,
      wrong: { 0: "This deducts minimum usage × minimum lead time (400) instead of the averages.", 2: "1,050 is the reorder level, from which the average lead-time usage still has to be deducted.", 3: "660 is the average usage in the average lead time, the figure to deduct, not the level itself." },
      why: "Reorder level = 70 × 15 = 1,050. Minimum level = 1,050 − (55 × 12) = 1,050 − 660 = 390 cartons.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a6-05", o: "c1a6", type: "num", marks: 2, diff: 3,
      stem: "Morven Chemicals orders 4,000 drums at a time and sets its reorder level as maximum usage × maximum lead time. Using average inventory = minimum level + half the reorder quantity, what is its average inventory, in drums?",
      table: { caption: "Morven Chemicals: drums", head: ["", "Minimum", "Average", "Maximum"], rows: [["Usage per week (drums)", 300, 400, 500], ["Lead time (weeks)", 2, 3, 4]] },
      answer: { value: 2800, dp: 0, unit: "drums" },
      steps: [
        "Reorder level = 500 × 4 = 2,000 drums.",
        "Minimum level = 2,000 − (400 × 3) = 800 drums.",
        "Average inventory = 800 + 4,000 ÷ 2 = 2,800 drums."
      ],
      why: "The minimum level is about what is left, on average, when an order arrives; on top of it, half of each order is held on average.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a6-06", o: "c1a6", type: "mc", marks: 2, diff: 1,
      stem: "Why does a business hold buffer inventory?",
      options: ["To qualify for bulk purchase discounts from its suppliers", "To keep the number of orders a year down", "To lower the cost of holding inventory", "To cover usage or lead times above the expected level"],
      answer: 3,
      wrong: { 0: "Discounts depend on the size of each order, not on a safety margin held all the time.", 1: "The number of orders depends on the order quantity, not the buffer.", 2: "A buffer is always held, so it raises holding costs." },
      why: "Buffer (safety) inventory protects against a stockout if usage is higher, or delivery slower, than expected. It costs money to hold, so it is a trade-off.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a6-07", o: "c1a6", type: "mc", marks: 2, diff: 1,
      stem: "In inventory control, what is the lead time?",
      options: ["The time from placing an order to the goods being ready for use", "The time between two orders for the same item", "The time inventory lasts after a delivery", "The time from a stockout to the next delivery"],
      answer: 0,
      wrong: { 1: "That is the order cycle, which depends on the order quantity and usage.", 2: "That is roughly the order cycle, not the delay in supply.", 3: "That is only the period of a stockout, if one happens." },
      why: "The lead time is the delay between ordering and receiving goods ready for use. Inventory at the reorder level has to cover usage during it.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a6-08", o: "c1a6", type: "match", marks: 2, diff: 2,
      stem: "Match each inventory control level to the way it is calculated.",
      rows: ["Reorder level", "Minimum level", "Maximum level"],
      cols: ["Minimum level + ½ reorder quantity", "Reorder level + reorder quantity − (minimum usage × minimum lead time)", "Maximum usage × maximum lead time", "Reorder level − (average usage × average lead time)"],
      answer: [2, 3, 1],
      why: "The reorder level covers the worst case. The minimum level deducts normal lead-time usage from it. The maximum level adds the order and deducts the least lead-time usage. The formula left over estimates average inventory.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a6-09", o: "c1a6", type: "mr", marks: 2, diff: 2,
      stem: "A firm sets its reorder level as maximum usage × maximum lead time. Which TWO of the following would raise its reorder level?",
      options: ["A longer maximum lead time", "A larger reorder quantity", "A higher maximum usage per day", "A lower minimum usage per day", "A higher holding cost per unit"],
      answer: [0, 2],
      wrong: { 1: "The reorder quantity affects the maximum level, not when to reorder.", 3: "Minimum usage enters the maximum level only.", 4: "Holding cost affects how much to order (the EOQ), not the reorder level formula." },
      why: "The reorder level is the product of maximum usage and maximum lead time, so a rise in either raises it.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a6-10", o: "c1a6", type: "mc", marks: 2, diff: 2,
      stem: "Priya, the stores manager at Oakley Engineering, sees that inventory of a bearing has fallen below its minimum level. What does this most likely show?",
      options: ["Too much of the bearing is being held", "The reorder quantity has been set too high for the usage", "Usage or lead time is above average; a stockout is near", "The order already placed should be cancelled"],
      answer: 2,
      wrong: { 0: "Too much inventory is signalled by rising above the maximum level.", 1: "The reorder quantity affects the maximum level and the order cycle, not falling below the minimum.", 3: "Inventory is running low, so the order is needed, perhaps urgently." },
      why: "The minimum level is the reorder level less normal lead-time usage. Falling below it means usage or delay is above average, so Priya should chase the order.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a6-11", o: "c1a6", type: "num", marks: 2, diff: 2,
      stem: "Pentland Feeds uses 52,000 bags a year, evenly over 52 weeks. Each order takes 3 weeks to arrive, and the firm keeps a buffer equal to 1.5 weeks' usage. What is its reorder level, in bags?",
      answer: { value: 4500, dp: 0, unit: "bags" },
      steps: [
        "Weekly usage = 52,000 ÷ 52 = 1,000 bags.",
        "Usage in the lead time = 1,000 × 3 = 3,000 bags.",
        "Buffer = 1,000 × 1.5 = 1,500 bags.",
        "Reorder level = 3,000 + 1,500 = 4,500 bags."
      ],
      why: "With steady demand, the reorder level is the usage expected during the lead time plus the buffer, all in the same time unit (weeks).",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a6-12", o: "c1a6", type: "mc", marks: 2, diff: 1,
      stem: "What is the main purpose of setting a maximum inventory level?",
      options: ["To show when to place the next order", "To warn that too much inventory is being held", "To set the size of each order", "To warn that a stockout is near"],
      answer: 1,
      wrong: { 0: "The reorder level shows when to order.", 2: "The order size is the reorder quantity, often the EOQ.", 3: "The minimum level warns of a stockout." },
      why: "Inventory above the maximum level ties up cash and space and risks obsolescence, so it signals that usage has fallen or orders are too large.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a6-13", o: "c1a6", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. (1) If usage and lead time never go above their maximums, a reorder level of maximum usage × maximum lead time avoids stockouts. (2) Increasing the reorder quantity increases the reorder level. Which statements are true?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false and statement 1 is true.", 2: "Statement 2 is false: the reorder level does not use the reorder quantity.", 3: "Statement 1 is true: the reorder level covers the worst case within the limits." },
      why: "The reorder level is built to cover the worst usage over the longest lead time. The reorder quantity changes the maximum level, not the reorder level.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a6-14", o: "c1a6", type: "mc", marks: 2, diff: 2,
      stem: "Thornbury Garden Centre orders 3,000 bags of compost at a time and sets its reorder level as maximum usage × maximum lead time. What is its maximum inventory level?",
      table: { caption: "Thornbury Garden Centre: compost", head: ["", "Minimum", "Average", "Maximum"], rows: [["Usage per day (bags)", 100, 150, 200], ["Lead time (days)", 6, 9, 12]] },
      options: ["4,050", "5,400", "3,000", "4,800"],
      answer: 3,
      wrong: { 0: "This deducts average usage × average lead time (1,350) instead of the minimums.", 1: "This adds the order to the reorder level but deducts nothing for usage during the lead time.", 2: "This deducts maximum usage × maximum lead time (2,400), leaving only the order quantity." },
      why: "Reorder level = 200 × 12 = 2,400. Maximum level = 2,400 + 3,000 − (100 × 6) = 4,800 bags.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a6-15", o: "c1a6", type: "num", marks: 2, diff: 2,
      stem: "Rowan Textiles uses yarn at a steady 400 cones a day and orders take 5 days to arrive. It reorders when inventory falls to 2,600 cones. How many cones of buffer inventory does this give it?",
      answer: { value: 600, dp: 0, unit: "cones" },
      steps: [
        "Usage in the lead time = 400 × 5 = 2,000 cones.",
        "Buffer = reorder level − lead-time usage = 2,600 − 2,000 = 600 cones."
      ],
      why: "With constant usage, reorder level = lead-time usage + buffer, so the buffer is what is left when the order arrives.",
      rev: ['solve', 'fact']
    },

    {
      id: "c1a7-01", o: "c1a7", type: "num", marks: 2, diff: 2,
      stem: "Lyle Components prices issues of material X by FIFO. What is the value of its closing inventory at 31 May, to the nearest $?",
      table: { caption: "Lyle Components: material X, May", head: ["Date", "Event", "Units", "Price per unit"], rows: [["1 May", "Opening inventory", 400, "$10.00"], ["6 May", "Received", 600, "$11.00"], ["12 May", "Issued", 700, ""], ["19 May", "Received", 500, "$12.50"], ["27 May", "Issued", 450, ""]] },
      answer: { value: 4375, dp: 0, unit: "$" },
      steps: [
        "Units left = 400 + 600 − 700 + 500 − 450 = 350.",
        "12 May issue takes all 400 at $10 and 300 at $11, leaving 300 at $11.",
        "27 May issue takes those 300 at $11 and 150 at $12.50, leaving 350 at $12.50.",
        "Closing inventory = 350 × $12.50 = $4,375."
      ],
      why: "FIFO issues the oldest units first, so the 350 units left are the latest bought, at $12.50.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a7-02", o: "c1a7", type: "num", marks: 2, diff: 2,
      stem: "Morley Joinery prices issues by LIFO, applied at each issue. What is the total cost of material issued in June, to the nearest $?",
      table: { caption: "Morley Joinery: timber, June", head: ["Date", "Event", "Units", "Price per unit"], rows: [["1 Jun", "Opening inventory", 300, "$8"], ["3 Jun", "Received", 500, "$9"], ["10 Jun", "Issued", 600, ""], ["18 Jun", "Received", 400, "$10"], ["25 Jun", "Issued", 350, ""]] },
      answer: { value: 8800, dp: 0, unit: "$" },
      steps: [
        "10 Jun: 500 × $9 = $4,500 plus 100 × $8 = $800, so $5,300; 200 at $8 remain.",
        "25 Jun: the newest units are the 400 at $10, so 350 × $10 = $3,500.",
        "Total issues = $5,300 + $3,500 = $8,800.",
        "Check: closing 200 × $8 + 50 × $10 = $2,100; $8,800 + $2,100 = $10,900 = $2,400 + $4,500 + $4,000."
      ],
      why: "LIFO charges each issue at the newest units held on the day of the issue, so later receipts are not used for earlier issues.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a7-03", o: "c1a7", type: "num", marks: 2, diff: 3,
      stem: "Nairn Supplies prices issues by the cumulative weighted average method. What is the value of its closing inventory at the end of the month, to the nearest $?",
      table: { caption: "Nairn Supplies: material Y", head: ["Date", "Event", "Units", "Price per unit"], rows: [["1st", "Opening inventory", 200, "$15"], ["5th", "Received", 300, "$17"], ["11th", "Issued", 350, ""], ["20th", "Received", 250, "$18"], ["28th", "Issued", 200, ""]] },
      answer: { value: 3465, dp: 0, unit: "$" },
      steps: [
        "After the 5th: (3,000 + 5,100) ÷ 500 = $16.20 a unit.",
        "11th: 150 units remain at $16.20 = $2,430.",
        "After the 20th: (2,430 + 4,500) ÷ 400 = $17.325 a unit.",
        "28th: 200 units remain at $17.325 = $3,465."
      ],
      why: "A new average is worked out after each receipt; issues and the units left are valued at the average current at the time.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a7-04", o: "c1a7", type: "mc", marks: 2, diff: 2,
      stem: "Orrin Foods prices issues of flour by FIFO. What is the cost of the issue on the 22nd?",
      table: { caption: "Orrin Foods: flour (kg)", head: ["Date", "Event", "Kg", "Price per kg"], rows: [["1st", "Opening inventory", 500, "$4.00"], ["2nd", "Received", 1000, "$4.40"], ["8th", "Issued", 900, ""], ["15th", "Received", 800, "$5.00"], ["22nd", "Issued", 1000, ""]] },
      options: ["$4,840", "$4,686", "$5,000", "$4,640"],
      answer: 3,
      wrong: { 0: "This is LIFO: the newest 800 kg at $5.00, then 100 kg at $4.40 and 100 kg at $4.00.", 1: "This is the cumulative weighted average cost ($4.6857 a kg).", 2: "This charges the whole issue at the latest price of $5.00." },
      why: "The 8th takes 500 kg at $4.00 and 400 kg at $4.40, leaving 600 kg at $4.40. The 22nd takes those 600 kg ($2,640) and 400 kg at $5.00 ($2,000): $4,640.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a7-05", o: "c1a7", type: "mc", marks: 2, diff: 1,
      stem: "Material prices have risen steadily all year. Which pricing method gives Pell Ltd the highest reported profit?",
      options: ["LIFO", "FIFO", "Cumulative weighted average", "Periodic weighted average"],
      answer: 1,
      wrong: { 0: "LIFO charges the newest, highest prices to production, giving the lowest profit.", 2: "The running average mixes older and newer prices, so cost of sales is above FIFO's.", 3: "One average for the period includes the newer, higher prices, so cost of sales is above FIFO's." },
      why: "With rising prices, FIFO charges production with the oldest, cheapest costs, so cost of sales is lowest and profit highest, and closing inventory is at the latest prices.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a7-06", o: "c1a7", type: "match", marks: 2, diff: 1,
      stem: "Under each pricing method, at what prices is closing inventory mainly valued?",
      rows: ["FIFO", "LIFO", "Cumulative weighted average"],
      cols: ["An average weighted by quantity", "The latest purchase prices", "The oldest purchase prices"],
      answer: [1, 2, 0],
      why: "FIFO issues the oldest units first, leaving the latest. LIFO issues the newest first, leaving the oldest. The weighted average values every unit held at the current average.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a7-07", o: "c1a7", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about LIFO are correct?",
      options: ["Issues are charged at the most recent prices of the units held", "Closing inventory is valued at the most recent prices", "IAS 2 Inventories does not allow it in published financial statements", "When prices rise it gives a higher profit than FIFO", "A new average price is needed after each receipt"],
      answer: [0, 2],
      wrong: { 1: "Under LIFO the newest units go out first, so closing inventory is at older prices.", 3: "With rising prices LIFO charges the highest costs to production, so profit is lower than under FIFO.", 4: "That describes the cumulative weighted average method." },
      why: "LIFO issues the last units received first. IAS 2 does not allow it for financial statements, though MA examines it as a costing method.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a7-08", o: "c1a7", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. (1) Under the periodic weighted average method, a new price is worked out after each receipt. (2) Under the cumulative weighted average method, an issue is priced at the average cost of all units held at the time. Which statements are true?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false: that describes the cumulative method; the periodic price is worked out once, at the end of the period.", 2: "Statement 1 is false.", 3: "Statement 2 is true: issues take the average current on the day." },
      why: "The periodic method uses one price for the whole period, found when it ends. The cumulative method updates the average after each receipt and issues at it.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a7-09", o: "c1a7", type: "num", marks: 2, diff: 2,
      stem: "Quinton Labs uses the periodic weighted average method. What is the price per kg at which it charges this month's issues, to two decimal places?",
      table: { caption: "Quinton Labs: reagent, this month", head: ["Item", "Kg", "Price per kg"], rows: [["Opening inventory", 1000, "$2.40"], ["Purchase 1", 1500, "$2.60"], ["Purchase 2", 2000, "$2.75"], ["Purchase 3", 500, "$3.00"]] },
      answer: { value: 2.66, dp: 2, unit: "$" },
      steps: [
        "Total cost = 2,400 + 3,900 + 5,500 + 1,500 = $13,300.",
        "Total kg = 1,000 + 1,500 + 2,000 + 500 = 5,000.",
        "Price = 13,300 ÷ 5,000 = $2.66 a kg."
      ],
      why: "The periodic weighted average divides the cost of opening inventory plus purchases by the units, weighting each price by its quantity, not a simple average of prices.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a7-10", o: "c1a7", type: "mc", marks: 2, diff: 3,
      stem: "Rossett Ltd started the year with inventory of $3,000 under both FIFO and LIFO. Sales and purchases are the same under both. At the year end, closing inventory is $6,200 by FIFO and $5,450 by LIFO. How do the two profits compare?",
      options: ["Profit is the same under both methods", "Profit is $750 higher under LIFO", "Profit is $750 higher under FIFO", "Profit is $1,500 higher under FIFO"],
      answer: 2,
      wrong: { 0: "Cost of sales differs because closing inventory differs, so profit differs.", 1: "Higher closing inventory lowers cost of sales, so FIFO, not LIFO, has the higher profit.", 3: "The $750 difference is counted once, not twice." },
      why: "Cost of sales = opening + purchases − closing. Opening and purchases are the same, so FIFO's closing inventory, $750 higher, makes cost of sales $750 lower and profit $750 higher.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a7-11", o: "c1a7", type: "mc", marks: 2, diff: 3,
      stem: "The price of a material has fallen steadily all year. Which pricing method gives the lowest value of closing inventory?",
      options: ["LIFO", "Cumulative weighted average", "FIFO", "The method makes no difference"],
      answer: 2,
      wrong: { 0: "LIFO leaves the oldest, now dearest, units in inventory, so its value is highest.", 1: "An average mixes older, dearer prices with newer ones, so it lies between LIFO and FIFO.", 3: "The split between issues and inventory depends on the method whenever prices change." },
      why: "FIFO leaves the latest units in inventory. When prices fall, those are the cheapest, so closing inventory is lowest under FIFO.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a7-12", o: "c1a7", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is an advantage of the weighted average method of pricing issues?",
      options: ["It smooths out price changes, so similar issues bear similar costs", "Each issue is charged at a price actually paid to a supplier for a delivery", "It needs no calculations once the inventory is counted", "Closing inventory is always at the latest price paid"],
      answer: 0,
      wrong: { 1: "That is a feature of FIFO and LIFO; an average price is usually not one actually paid.", 2: "An average must be worked out, after each receipt for the cumulative method.", 3: "That describes FIFO." },
      why: "By pooling the cost of all units held, the average method evens out the effect of price changes, so two jobs using the same material close in time bear similar costs.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a7-13", o: "c1a7", type: "num", marks: 2, diff: 2,
      stem: "Shiel Ceramics prices issues by the cumulative weighted average method. It opened the month with 600 kg of clay at $3.50 a kg, received 900 kg at $3.80 a kg, then issued 1,100 kg. What is the cost of the issue, to the nearest $?",
      answer: { value: 4048, dp: 0, unit: "$" },
      steps: [
        "Cost held = 600 × 3.50 + 900 × 3.80 = 2,100 + 3,420 = $5,520.",
        "Units held = 600 + 900 = 1,500 kg.",
        "Average = 5,520 ÷ 1,500 = $3.68 a kg.",
        "Issue = 1,100 × 3.68 = $4,048."
      ],
      why: "After the receipt the average is total cost ÷ total kg held; the issue is charged at that average.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a7-14", o: "c1a7", type: "mc", marks: 2, diff: 2,
      stem: "Tilsley Ltd's opening inventory of a material was $1,200 and it bought $8,400 of it in the period. Using FIFO, its closing inventory was $2,100. What was the cost of material issued in the period?",
      options: ["$9,600", "$7,500", "$6,300", "$11,700"],
      answer: 1,
      wrong: { 0: "$9,600 is opening inventory plus purchases; closing inventory has not been deducted.", 2: "This deducts closing inventory from purchases but leaves out the opening inventory.", 3: "This adds closing inventory instead of deducting it." },
      why: "Under any method, opening inventory + purchases = issues + closing inventory, so issues = $1,200 + $8,400 − $2,100 = $7,500.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a7-15", o: "c1a7", type: "mc", marks: 2, diff: 2,
      stem: "Prices of a material are rising. Uma, the cost accountant at Varne Ltd, changes from FIFO to LIFO. What is the effect on the period's closing inventory value and profit?",
      options: ["Closing inventory higher; profit lower", "Closing inventory lower; profit higher", "Closing inventory higher; profit higher", "Closing inventory lower; profit lower"],
      answer: 3,
      wrong: { 0: "LIFO leaves older, cheaper units in inventory, so its value falls, not rises.", 1: "Lower closing inventory means higher cost of sales, so profit falls too.", 2: "This is the effect of moving from LIFO to FIFO." },
      why: "LIFO charges the newest, dearer units to production and leaves the older, cheaper ones in inventory. Cost of sales rises and closing inventory falls, so profit falls.",
      rev: ['solve', 'fact']
    },

    {
      id: "c1a8-01", o: "c1a8", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following best describes just-in-time (JIT) inventory management?",
      options: ["Holding large stocks so that production is never interrupted", "Ordering the economic order quantity whenever inventory reaches the reorder level", "Obtaining materials and making goods only when they are needed", "Buying in bulk whenever a supplier offers a discount"],
      answer: 2,
      wrong: { 0: "That is the traditional approach JIT replaces; JIT aims at little or no inventory.", 1: "That is a reorder-level system, which still holds inventory between orders.", 3: "Bulk buying builds up inventory, the opposite of JIT." },
      why: "JIT gets materials and makes items only as demand needs them, in the quantities needed, so inventory is kept as close to zero as possible.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a8-02", o: "c1a8", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are needed for JIT purchasing to work well?",
      options: ["Suppliers that deliver small quantities often and on time", "Large buffer inventories of each material", "Many suppliers competing on price for each order", "Close, long-term relationships with a few suppliers", "Long production runs to spread set-up costs"],
      answer: [0, 3],
      wrong: { 1: "Buffers are the inventory JIT tries to remove.", 2: "Switching suppliers order by order undermines the reliability JIT depends on.", 4: "JIT uses short set-ups and small batches, not long runs." },
      why: "JIT purchasing relies on reliable suppliers making small, frequent deliveries of good quality, which comes from a few suppliers on long-term terms.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a8-03", o: "c1a8", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a likely benefit of moving to JIT?",
      options: ["Lower inventory holding costs", "Less storage space needed", "Less inventory going out of date", "Larger bulk purchase discounts"],
      answer: 3,
      wrong: { 0: "This is a benefit: less inventory means lower holding costs.", 1: "This is a benefit: little inventory needs little space.", 2: "This is a benefit: items are used soon after arrival." },
      why: "JIT buys in small, frequent lots, so a firm may lose bulk discounts. Lower holding costs, less space and less obsolescence are its main gains.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a8-04", o: "c1a8", type: "match", marks: 2, diff: 2,
      stem: "Match each feature of a JIT system to its role.",
      rows: ["Kanban", "Multi-skilled workforce", "Total quality management", "Preventive maintenance"],
      cols: ["Avoids breakdowns that would halt the line", "Signals the previous stage to make or send more", "Prevents defects, as there is no spare inventory", "Lets staff move to wherever work is needed"],
      answer: [1, 3, 2, 0],
      why: "A kanban card or container triggers each lot. Flexible staff follow demand. With no inventory to replace faulty items, quality must be right first time, and with no buffers a breakdown stops everything.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a8-05", o: "c1a8", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. (1) JIT aims to hold as little inventory as possible at every stage. (2) JIT works best when demand is erratic and hard to predict. Which statements are true?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false and statement 1 is true.", 2: "Statement 2 is false: with no buffers, sudden swings in demand cannot be met.", 3: "Statement 1 is true: low inventory is JIT's central aim." },
      why: "JIT aims at near-zero inventory. Without buffers it cannot absorb sudden changes in demand, so it suits steady, predictable demand best.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a8-06", o: "c1a8", type: "mc", marks: 2, diff: 2,
      stem: "Ravel Ltd adopted JIT last year. This month a strike at its only supplier of casings stopped Ravel's assembly line within a day. Which drawback of JIT does this show?",
      options: ["Higher holding costs for materials kept in the store at all times", "Dependence on suppliers, with no inventory to fall back on", "Poor quality of the goods delivered", "Too many suppliers to manage"],
      answer: 1,
      wrong: { 0: "JIT lowers holding costs; the line stopped because there was no inventory.", 2: "The problem was a delivery stopping, not the quality of what came.", 3: "Ravel had a single supplier; JIT tends to reduce the number of suppliers." },
      why: "With no buffer inventory, any break in supply stops production at once, so JIT makes a firm dependent on its suppliers' reliability.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a8-07", o: "c1a8", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about JIT true or false?",
      rows: ["JIT usually increases the number of deliveries", "JIT makes quality problems harder to see", "JIT needs short machine set-up times", "JIT raises the cost of holding inventory"],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Small lots mean more deliveries. With no inventory to cover faults, problems show at once. Short set-ups make small batches economic. Holding costs fall as inventory falls.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a8-08", o: "c1a8", type: "mc", marks: 2, diff: 2,
      stem: "Why are short set-up times essential to JIT production?",
      options: ["They make small batches economic to produce", "They allow longer production runs", "They remove the need for quality checks", "They let the firm hold more buffer inventory"],
      answer: 0,
      wrong: { 1: "JIT wants short runs matched to demand, not longer ones.", 2: "Quality still needs managing; set-up time does not affect it.", 3: "JIT aims to remove buffer inventory." },
      why: "When set-ups are quick and cheap, the cost of each run falls, so the economic batch size falls and items can be made in small lots as needed.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a8-09", o: "c1a8", type: "mc", marks: 2, diff: 1,
      stem: "What does JIT purchasing mean?",
      options: ["Buying at the lowest price on offer for each order", "Buying a year's materials at the start of the year", "Buying only after goods have been sold", "Buying materials so that they arrive as production needs them"],
      answer: 3,
      wrong: { 0: "JIT values reliable delivery and quality over the lowest price per order.", 1: "That builds up large inventories, the opposite of JIT.", 2: "Materials are needed before goods can be made; JIT times arrival to production, not to sales already made." },
      why: "JIT purchasing times small, frequent deliveries to arrive just as production uses them, so materials are hardly stored at all.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a8-10", o: "c1a8", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following costs are likely to fall when a business moves to JIT?",
      options: ["Warehouse rent", "Total delivery charges for the year", "Losses from inventory going out of date", "The purchase price per unit", "Costs of a stoppage when supply fails"],
      answer: [0, 2],
      wrong: { 1: "Deliveries become smaller and more frequent, so a year's delivery charges tend to rise.", 3: "Small lots may lose bulk discounts, so the price per unit may rise.", 4: "With no buffer, a supply failure stops production, so these costs may rise." },
      why: "With little inventory held, less storage space is needed and fewer items sit long enough to become obsolete or damaged.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a8-11", o: "c1a8", type: "mc", marks: 2, diff: 2,
      stem: "Kenji, the production manager at Selwyn Pumps, wants to introduce JIT. Which feature of the factory is most likely to stop JIT working?",
      options: ["Staff trained to work on several machines", "Two reliable suppliers within ten miles", "Frequent, unplanned machine breakdowns", "Demand that is steady through the year"],
      answer: 2,
      wrong: { 0: "Multi-skilled staff help JIT, as they can move to where work is needed.", 1: "Nearby, reliable suppliers are what JIT purchasing needs.", 3: "Steady demand suits JIT well." },
      why: "With no buffer inventory, every breakdown stops the flow of work, so JIT needs reliable machines and preventive maintenance.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a8-12", o: "c1a8", type: "mc", marks: 2, diff: 1,
      stem: "In a JIT system, what is a kanban?",
      options: ["A long-term contract with a supplier", "A signal that tells the previous stage to make or send more", "A store of buffer inventory", "A report of defects found at inspection"],
      answer: 1,
      wrong: { 0: "Contracts support JIT purchasing but are not kanbans.", 2: "JIT aims to remove buffer stores.", 3: "A kanban controls the flow of work, not quality reporting." },
      why: "A kanban, often a card or an empty container, pulls work through the system: the next lot is made or moved only when the signal arrives.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a8-13", o: "c1a8", type: "mc", marks: 2, diff: 3,
      stem: "Tamsin, who runs purchasing at Wendle Ltd, finds that the number of orders placed has tripled since the firm adopted JIT. What should Wendle do to keep total ordering costs under control?",
      options: ["Cut the cost of each order through long-term contracts and electronic ordering", "Return to ordering the EOQ with a buffer inventory", "Order from a different supplier each time to get the best price", "Hold a month of inventory so that far fewer orders need to be placed each year"],
      answer: 0,
      wrong: { 1: "That abandons JIT rather than controlling its costs.", 2: "Changing suppliers raises the cost of each order and the risk of poor delivery.", 3: "Holding a month of inventory is not JIT." },
      why: "JIT accepts more, smaller orders. It keeps their total cost down by making each order cheap: standing contracts with a few suppliers and automated ordering.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a8-14", o: "c1a8", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following businesses is LEAST suited to JIT?",
      options: ["A car maker whose suppliers sit in a nearby industrial park and deliver hourly", "A bakery making bread to daily orders from shops", "A sandwich chain with a daily delivery from its own kitchen", "A toy maker importing parts by sea, with sales peaking at one season"],
      answer: 3,
      wrong: { 0: "Nearby suppliers make small, frequent deliveries easy, which suits JIT.", 1: "Making to daily orders is a pull system, which suits JIT.", 2: "A daily delivery from a reliable source of perishable goods suits JIT." },
      why: "Long, uncertain lead times by sea and sharply seasonal demand both call for inventory, so JIT would leave the toy maker short of parts at the peak.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a8-15", o: "c1a8", type: "mc", marks: 2, diff: 2,
      stem: "Under a JIT philosophy, which of the following activities adds value?",
      options: ["Storing finished goods until they are sold", "Moving parts between two distant buildings", "Machining a part to the customer's design", "Inspecting goods for faults after they are made"],
      answer: 2,
      wrong: { 0: "Storage adds cost but nothing the customer pays for, so JIT treats it as waste.", 1: "Moving parts adds cost but no value; JIT uses cell layouts to cut it.", 3: "JIT builds quality in at each step rather than inspecting faults out afterwards." },
      why: "JIT counts as value only what changes the product in a way the customer wants. Storage, moves and after-the-event inspection are waste to be cut.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a4-16", o: "c1a4", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the economic order quantity (EOQ) true or false?",
      rows: ["The EOQ is the order size that minimises total ordering and holding costs","At the EOQ, annual ordering cost equals annual holding cost","A higher holding cost per unit gives a lower EOQ","Doubling annual demand less than doubles the EOQ"],
      cols: ["True","False"],
      answer: [0,0,0,0],
      why: "All four are true. EOQ = square root of (2 x order cost x demand / holding cost): holding cost is below the line, and demand under the root means double demand raises EOQ only by the square root of 2.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a8-16", o: "c1a8", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are features of just-in-time (JIT) inventory management?",
      options: ["Close links with a few reliable suppliers","Small, frequent deliveries of materials","Long production runs to spread set-up costs","Large buffer inventories against delays"],
      answer: [0,1],
      wrong: {"2":"JIT makes in small batches to demand, cutting set-up times instead.","3":"JIT aims to hold almost no inventory; buffers are waste."},
      why: "JIT buys and makes only when needed, so it relies on dependable suppliers delivering small quantities often.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: []
};
