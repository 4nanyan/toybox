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
        { h: "Keeping records true", t: "**Perpetual inventory** keeps a running balance. **Continuous stocktaking** counts a few lines every day; **periodic stocktaking** counts everything at once. Differences come from theft, damage, evaporation or recording errors, and are investigated." }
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
      rev: []
    },
    {
      id: "c1a1-02", o: "c1a1", type: "mc", marks: 2, diff: 1,
      stem: "Which document does a buyer send to its supplier stating the items, quantities, prices and delivery date wanted?",
      options: ["Delivery note", "Purchase requisition", "Goods received note", "Purchase order"],
      answer: 3,
      wrong: { 0: "The delivery note travels the other way: the supplier sends it with the goods.", 1: "A purchase requisition is internal and never goes to the supplier.", 2: "A goods received note is raised by the buyer's goods inwards when goods arrive." },
      why: "The purchase order, pre-numbered and authorised, is the buyer's formal order to the supplier.",
      rev: []
    },
    {
      id: "c1a1-03", o: "c1a1", type: "mc", marks: 2, diff: 1,
      stem: "When goods arrive at a factory, goods inwards staff count and inspect them and record the quantity and condition on a ________. Which word(s) correctly complete this sentence?",
      options: ["goods received note", "delivery note", "materials returned note", "bin card"],
      answer: 0,
      wrong: { 1: "The delivery note is written by the supplier and shows what was dispatched, not what was found on arrival.", 2: "A materials returned note records unused materials sent back from production to stores.", 3: "The bin card is updated from the GRN, but it is a running record of one item, not the record of a delivery." },
      why: "The goods received note (GRN) is the buyer's own record of what actually arrived and its condition; a copy goes to accounts for matching with the invoice.",
      rev: []
    },
    {
      id: "c1a1-04", o: "c1a1", type: "mc", marks: 2, diff: 1,
      stem: "A supervisor at Corley Pumps needs 40 gaskets from stores for a job. Which document must he present to obtain them?",
      options: ["Purchase requisition", "Goods received note", "Materials requisition note", "Materials transfer note"],
      answer: 2,
      wrong: { 0: "A purchase requisition asks purchasing to buy from a supplier, not stores to issue.", 1: "A goods received note records goods arriving from a supplier.", 3: "A materials transfer note moves materials between jobs without going through stores." },
      why: "Stores issues materials only against an authorised materials requisition note, which also tells the cost office which job to charge.",
      rev: []
    },
    {
      id: "c1a1-05", o: "c1a1", type: "match", marks: 2, diff: 2,
      stem: "Match each document to the party that normally prepares it.",
      rows: ["Purchase order", "Goods received note", "Delivery note", "Materials requisition note"],
      cols: ["Purchasing department", "Goods inwards", "Supplier", "Production"],
      answer: [0, 1, 2, 3],
      why: "Purchasing places the order with the supplier. Goods inwards records what arrives. The supplier sends a delivery note with the goods. Production asks stores for materials with a requisition note.",
      rev: []
    },
    {
      id: "c1a1-06", o: "c1a1", type: "mc", marks: 2, diff: 2,
      stem: "Before Hollin Ltd pays a supplier's invoice, the accounts clerk checks it against two other documents. Which two?",
      options: ["Purchase requisition and bin card", "Delivery note and materials requisition note", "Purchase order and goods received note", "Stores ledger account and price list"],
      answer: 2,
      wrong: { 0: "The requisition is only an internal request and the bin card shows quantities in store, not what was ordered from this supplier.", 1: "The delivery note is the supplier's own document, and the materials requisition note concerns issues to production.", 3: "Neither proves that these goods were ordered and received." },
      why: "The three-way match: the purchase order shows the goods were ordered at that price, and the GRN shows they arrived, so the invoice is paid only for goods both ordered and received.",
      rev: []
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
      rev: []
    },
    {
      id: "c1a1-08", o: "c1a1", type: "mc", marks: 2, diff: 2,
      stem: "Moorside Plastics has 2,600 kg of resin in stores, 1,800 kg on order from suppliers, and 700 kg requisitioned by production but not yet issued. What is the free inventory?",
      options: ["4,400 kg", "1,900 kg", "3,700 kg", "5,100 kg"],
      answer: 2,
      wrong: { 0: "This adds the order but forgets to take off the 700 kg already requisitioned.", 1: "This takes off the requisitions but leaves out the 1,800 kg on order.", 3: "This adds the requisitioned resin instead of taking it off." },
      why: "Free inventory = 2,600 + 1,800 − 700 = 3,700 kg.",
      rev: []
    },
    {
      id: "c1a1-09", o: "c1a1", type: "mc", marks: 2, diff: 1,
      stem: "Which record, kept by the storekeeper for each item, shows the quantities received, issued and in balance but no values?",
      options: ["Stores ledger account", "Bin card", "Material inventory account", "Goods received note"],
      answer: 1,
      wrong: { 0: "The stores ledger account is kept by the cost office and shows values as well as quantities.", 2: "The material inventory account is a ledger account in values for all materials together.", 3: "A GRN records one delivery, not a running balance." },
      why: "The bin card is the storekeeper's quantity-only record of each item; the cost office keeps the stores ledger account in quantities and values.",
      rev: []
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
      rev: []
    },
    {
      id: "c1a1-11", o: "c1a1", type: "mr", marks: 2, diff: 2,
      stem: "At Dunstan Electrical a count of cable finds less on the shelves than the bin card shows. Which TWO of the following could explain the difference?",
      options: ["Cable was stolen from stores", "A delivery of cable was left off the bin card", "An issue of cable to production was not entered on the bin card", "Cable returned from production was not entered on the bin card"],
      answer: [0, 2],
      wrong: { 1: "An unrecorded receipt makes the bin card lower than the shelves, not higher.", 3: "An unrecorded return to stores also makes the bin card lower than the shelves." },
      why: "The shelves hold less than the record when cable has gone without being recorded: theft, or an issue never entered on the bin card.",
      rev: []
    },
    {
      id: "c1a1-12", o: "c1a1", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. (1) A purchase requisition is sent to the supplier to order the goods. (2) A copy of the goods received note goes to the accounts department so that the supplier's invoice can be checked. Which statements are true?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is false: the requisition is internal; the purchase order goes to the supplier.", 2: "Statement 1 is false, so both cannot be true.", 3: "Statement 2 is true: accounts uses the GRN in the three-way match." },
      why: "The requisition stays inside the business and the purchase order goes to the supplier. The GRN is copied to accounts so the invoice is paid only for goods received.",
      rev: []
    },
    {
      id: "c1a1-13", o: "c1a1", type: "mc", marks: 2, diff: 2,
      stem: "Nadia in goods inwards at Fallow Foods unpacks a delivery of 500 tins. The purchase order and the supplier's delivery note both say 520 tins. What quantity should the goods received note show?",
      options: ["520 tins, as on the purchase order", "520 tins, as on the delivery note", "Nothing until the other 20 arrive", "500 tins, as actually received"],
      answer: 3,
      wrong: { 0: "The order shows what was asked for, not what came.", 1: "The delivery note is the supplier's claim; the GRN checks it.", 2: "The GRN is raised when goods arrive, so that what was received is on record at once." },
      why: "The GRN records what actually arrived. The shortfall of 20 tins then shows up when accounts matches the invoice against the order and the GRN.",
      rev: []
    },
    {
      id: "c1a1-14", o: "c1a1", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following would NOT help to keep physical inventory in line with the inventory records?",
      options: ["Locking the stores and limiting who may enter", "Issuing materials only against authorised requisitions", "Letting staff collect materials while stores is unattended", "Counting some lines each week and investigating differences"],
      answer: 2,
      wrong: { 0: "Restricted access cuts theft and unrecorded issues, so it does help.", 1: "Authorised requisitions mean every issue is recorded, so it does help.", 3: "Regular counts find differences so they can be corrected, so it does help." },
      why: "Unsupervised collection lets materials leave without a requisition, so issues go unrecorded and the records drift away from what is on the shelves.",
      rev: []
    },
    {
      id: "c1a1-15", o: "c1a1", type: "mc", marks: 2, diff: 2,
      stem: "Timber issued to Job 41 at Ravel Builders is not needed there and is moved straight to Job 46 without going back to stores. Which document records the move?",
      options: ["Materials returned note", "Materials transfer note", "Materials requisition note", "Goods received note"],
      answer: 1,
      wrong: { 0: "A materials returned note records materials going back into stores, which does not happen here.", 2: "A requisition draws new materials from stores.", 3: "A GRN records goods arriving from a supplier." },
      why: "A materials transfer note moves materials, and their cost, from one job or cost centre to another without passing through stores.",
      rev: []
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
      rev: []
    },
    {
      id: "c1a2-02", o: "c1a2", type: "mc", marks: 2, diff: 1,
      stem: "The material inventory account of Pellham Ltd shows a credit entry labelled 'Production overhead control $9,000'. What does it represent?",
      options: ["Direct materials issued to production", "Indirect materials issued to production", "Materials bought on credit", "Materials returned to suppliers"],
      answer: 1,
      wrong: { 0: "Direct materials issued are credited with the label 'Work in progress'.", 2: "Purchases are debits, labelled 'Payables'.", 3: "Returns to suppliers are credits labelled 'Payables'." },
      why: "Indirect materials are part of production overhead: debit production overhead control, credit material inventory. The label names the other side of the entry.",
      rev: []
    },
    {
      id: "c1a2-03", o: "c1a2", type: "mc", marks: 2, diff: 1,
      stem: "Hexton Ltd buys raw materials on credit for $12,000. What is the entry in the cost accounts?",
      options: ["Debit payables, credit material inventory", "Debit work in progress, credit material inventory", "Debit material inventory, credit work in progress", "Debit material inventory, credit payables"],
      answer: 3,
      wrong: { 0: "This is the entry for returning materials to a supplier.", 1: "This is the entry for issuing direct materials to production.", 2: "This is the entry for unused materials returned from production." },
      why: "Inventory increases, so material inventory is debited; the amount is owed to the supplier, so payables are credited.",
      rev: []
    },
    {
      id: "c1a2-04", o: "c1a2", type: "mc", marks: 2, diff: 1,
      stem: "Direct materials costing $8,400 are issued from stores to production at Coldharbour Ltd. What is the entry?",
      options: ["Debit work in progress, credit material inventory", "Debit material inventory, credit work in progress", "Debit production overhead control, credit material inventory", "Debit cost of sales, credit material inventory"],
      answer: 0,
      wrong: { 1: "This reverses the entry: it records materials coming back from production.", 2: "Production overhead control takes indirect materials, not direct.", 3: "Materials go to work in progress first; cost of sales is charged when finished goods are sold." },
      why: "Direct materials leave stores (credit material inventory) and become part of the cost of production (debit work in progress).",
      rev: []
    },
    {
      id: "c1a2-05", o: "c1a2", type: "match", marks: 2, diff: 2,
      stem: "On which side of the material inventory account is each of these recorded?",
      rows: ["Materials bought on credit", "Direct materials issued to production", "Faulty materials returned to a supplier", "Unused direct materials returned from production to stores"],
      cols: ["Debit", "Credit"],
      answer: [0, 1, 1, 0],
      why: "Anything coming into stores is a debit (purchases, returns from production); anything going out is a credit (issues, returns to suppliers).",
      rev: []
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
      rev: []
    },
    {
      id: "c1a2-07", o: "c1a2", type: "mc", marks: 2, diff: 2,
      stem: "Use the data for Brindle Ltd for August. What was the value of direct materials issued to production?",
      table: { caption: "Brindle Ltd: materials, August", head: ["Item", "$"], rows: [["Opening inventory", 9000], ["Purchases", 40000], ["Closing inventory", 11000], ["Indirect materials issued", 2500], ["Materials returned to suppliers", 1500]] },
      options: ["$36,500", "$34,000", "$38,000", "$35,500"],
      answer: 1,
      wrong: { 0: "This forgets to take off the indirect materials issued.", 2: "This swaps the opening and closing inventory.", 3: "This forgets to take off the returns to suppliers." },
      why: "Direct issues = 9,000 + 40,000 − 11,000 − 2,500 − 1,500 = $34,000: what was available, less what is left, less the other credits.",
      rev: []
    },
    {
      id: "c1a2-08", o: "c1a2", type: "mc", marks: 2, diff: 1,
      stem: "At the end of a period the balance carried down on the material inventory account represents ________. Which word(s) correctly complete this sentence?",
      options: ["the cost of materials used in the period", "the amount owed to suppliers", "the closing inventory of raw materials", "the closing work in progress"],
      answer: 2,
      wrong: { 0: "Materials used are the issues credited in the period, not the balance left.", 1: "Amounts owed to suppliers are in the payables account.", 3: "Work in progress has its own account." },
      why: "The balance c/d is what remains in stores at the period end: the closing raw materials inventory, brought down as next period's opening debit.",
      rev: []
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
      rev: []
    },
    {
      id: "c1a2-10", o: "c1a2", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about the material inventory account. (1) Direct materials issued are credited to it and debited to work in progress. (2) Indirect materials issued are debited to it. Which statements are true?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: indirect materials leave stores, so the inventory account is credited.", 2: "Statement 2 is false, so both cannot be true.", 3: "Statement 1 is true: it is the entry for a direct issue." },
      why: "Every issue, direct or indirect, is a credit to material inventory. Direct issues are debited to work in progress; indirect issues to production overhead control.",
      rev: []
    },
    {
      id: "c1a2-11", o: "c1a2", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following increase the balance on the material inventory account?",
      options: ["Materials bought on credit", "Materials returned to suppliers", "Indirect materials issued to maintenance", "Unused materials returned from production", "Materials lost in a flood written off"],
      answer: [0, 3],
      wrong: { 1: "Returns to suppliers take inventory out: a credit.", 2: "Any issue takes inventory out of stores: a credit.", 4: "A write-off removes inventory: a credit." },
      why: "Purchases and returns from production both bring materials into stores, so both are debits that raise the balance.",
      rev: []
    },
    {
      id: "c1a2-12", o: "c1a2", type: "mc", marks: 2, diff: 2,
      stem: "Use the material inventory account of Tamworth Gears for October. What was the total cost of materials used in production, direct and indirect, in October?",
      table: { caption: "Tamworth Gears: material inventory account, October", head: ["Debit", "$", "Credit", "$"], rows: [["Balance b/d", 22000, "Work in progress", 49000], ["Payables", 61000, "Production overhead control", 6000], ["", "", "Balance c/d", 28000]] },
      options: ["$49,000", "$61,000", "$67,000", "$55,000"],
      answer: 3,
      wrong: { 0: "This is direct materials only; the indirect materials of $6,000 were also used.", 1: "This is purchases, not materials used.", 2: "This swaps the opening and closing balances (28,000 + 61,000 − 22,000)." },
      why: "Materials used = WIP 49,000 + production overhead 6,000 = $55,000, which equals opening 22,000 + purchases 61,000 − closing 28,000.",
      rev: []
    },
    {
      id: "c1a2-13", o: "c1a2", type: "mc", marks: 2, diff: 2,
      stem: "The material inventory account of Wexley Ltd shows a credit entry labelled 'Payables $2,400'. What does it represent?",
      options: ["Materials bought on credit", "Cash paid to suppliers", "Materials returned to suppliers", "Materials returned from production"],
      answer: 2,
      wrong: { 0: "Purchases on credit are debits labelled 'Payables'.", 1: "Paying a supplier affects cash and payables only, not inventory.", 3: "Returns from production are debits labelled 'Work in progress'." },
      why: "A credit means inventory went out, and the label shows the other side is payables: materials sent back reduce what is owed to the supplier.",
      rev: []
    },
    {
      id: "c1a2-14", o: "c1a2", type: "mc", marks: 2, diff: 1,
      stem: "A stocktake at Rydal Ltd finds that materials costing $700 have been lost and must be written off. On which side of the material inventory account is the loss recorded?",
      options: ["Debit, as the loss is a cost", "Credit, as inventory falls", "Debit, as payables rise", "No entry, as nothing was issued"],
      answer: 1,
      wrong: { 0: "The cost is debited to another account; in the inventory account the asset goes down.", 2: "A loss does not change what is owed to suppliers.", 3: "The records must be brought down to the inventory actually held." },
      why: "A loss reduces the asset, so material inventory is credited and the cost is debited elsewhere, so that the book balance matches the count.",
      rev: []
    },
    {
      id: "c1a2-15", o: "c1a2", type: "match", marks: 2, diff: 3,
      stem: "For each entry in Grange Ltd's material inventory account, which account holds the other side of the double entry?",
      rows: ["Debit: materials bought on credit", "Credit: lubricants issued for machine servicing", "Credit: steel issued to make products", "Debit: unused steel returned to stores"],
      cols: ["Payables", "Work in progress", "Production overhead control"],
      answer: [0, 2, 1, 1],
      why: "Credit purchases are owed to payables. Lubricants for servicing are indirect, so they go to production overhead. Steel in products is direct, so it goes to work in progress, and steel coming back is taken out of work in progress.",
      rev: []
    },
    {
      id: "c1a3-01", o: "c1a3", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are holding costs?",
      options: ["Delivery charge on each order", "Insurance of goods in store", "Lost contribution when inventory runs out", "Interest on capital tied up in inventory", "Clerical cost of processing each purchase invoice"],
      answer: [1, 3],
      wrong: { 0: "A charge for each delivery is an ordering cost.", 2: "Lost contribution is a stockout cost.", 4: "Processing each order's paperwork is an ordering cost." },
      why: "Holding costs arise from keeping inventory: insuring it and the cost of the capital tied up in it both rise with the amount held.",
      rev: []
    },
    {
      id: "c1a3-02", o: "c1a3", type: "match", marks: 2, diff: 2,
      stem: "Classify each cost at Ellery Cosmetics as an ordering, holding or stockout cost.",
      rows: ["Telephone and clerical costs of placing each order", "Rent of extra warehouse space", "Goods going out of date in store", "Extra cost of an urgent delivery after inventory ran out"],
      cols: ["Ordering cost", "Holding cost", "Stockout cost"],
      answer: [0, 1, 1, 2],
      why: "Placing orders is an ordering cost. Storage space and deterioration rise with inventory held, so they are holding costs. Paying extra for urgent supply is a cost of running out.",
      rev: []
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
      rev: []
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
      rev: []
    },
    {
      id: "c1a3-05", o: "c1a3", type: "mc", marks: 2, diff: 2,
      stem: "Dawlish Foods orders packaging in batches of 2,000 units and holds a buffer inventory of 300 units. Holding one unit for a year costs $1.20. Demand is steady. What is the annual holding cost?",
      options: ["$1,200", "$1,380", "$2,760", "$1,560"],
      answer: 3,
      wrong: { 0: "This leaves out the buffer inventory: 1,000 × $1.20.", 1: "This halves the buffer as well as the order: (1,000 + 150) × $1.20.", 2: "This forgets to halve the order quantity: (2,000 + 300) × $1.20." },
      why: "Average inventory = 2,000 ÷ 2 + 300 = 1,300 units; 1,300 × $1.20 = $1,560.",
      rev: []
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
      rev: []
    },
    {
      id: "c1a3-07", o: "c1a3", type: "mc", marks: 2, diff: 2,
      stem: "Hythe Instruments buys a part for $25. Holding costs are 12% of the purchase price a year for capital, plus storage of $0.50 per unit a year. It orders 600 units at a time and keeps no buffer. Demand is steady. What is the annual holding cost?",
      options: ["$900", "$1,050", "$2,100", "$3,600"],
      answer: 1,
      wrong: { 0: "This leaves out the storage cost: 300 × $3.", 2: "This forgets to halve the order quantity: 600 × $3.50.", 3: "This takes the 12% as $12 a unit: 300 × $12." },
      why: "Holding cost per unit = 12% × $25 + $0.50 = $3.50. Average inventory = 600 ÷ 2 = 300, so 300 × $3.50 = $1,050.",
      rev: []
    },
    {
      id: "c1a3-08", o: "c1a3", type: "mc", marks: 2, diff: 1,
      stem: "Linton Ltd decides to order a material in larger batches, with annual demand unchanged. What is the effect on its annual inventory costs?",
      options: ["Ordering cost rises and holding cost falls", "Both ordering and holding costs rise", "Ordering cost falls and holding cost rises", "Both ordering and holding costs fall"],
      answer: 2,
      wrong: { 0: "This is the effect of smaller batches: more orders, less inventory.", 1: "Fewer orders cannot raise the annual ordering cost.", 3: "Larger batches raise average inventory, so holding cost cannot fall." },
      why: "Larger batches mean fewer orders a year (lower ordering cost) but a higher average inventory, Q ÷ 2 (higher holding cost).",
      rev: []
    },
    {
      id: "c1a3-09", o: "c1a3", type: "mc", marks: 2, diff: 1,
      stem: "Why does Morvah Chemicals keep a buffer inventory of a key ingredient?",
      options: ["To earn quantity discounts", "To cover demand or lead times above those expected", "To reduce its annual holding cost", "To reduce the number of orders placed"],
      answer: 1,
      wrong: { 0: "Discounts depend on the size of each order, not on a safety reserve.", 2: "A buffer is always in store, so it raises holding cost.", 3: "The number of orders depends on the order quantity, which a buffer does not change." },
      why: "Buffer (safety) inventory protects against running out when demand in the lead time, or the lead time itself, turns out higher than expected.",
      rev: []
    },
    {
      id: "c1a3-10", o: "c1a3", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about buffer inventory true or false?",
      rows: ["Holding buffer inventory raises the annual holding cost", "The size of the buffer changes the number of orders placed each year", "Under steady demand, the whole buffer is in store on average", "A larger buffer raises the risk of a stockout"],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "The buffer sits in store all the time, adding buffer × Ch to holding cost. The number of orders depends only on demand and order size. A larger buffer lowers, not raises, the risk of running out.",
      rev: []
    },
    {
      id: "c1a3-11", o: "c1a3", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT an ordering cost?",
      options: ["Clerical cost of raising each purchase order", "Insurance of materials in the warehouse", "Delivery charge paid on each order", "Inspecting each delivery on arrival"],
      answer: 1,
      wrong: { 0: "Paperwork for each order is an ordering cost.", 2: "A charge for each delivery is an ordering cost.", 3: "Each delivery must be inspected, so this cost is incurred once per order." },
      why: "Insurance depends on how much inventory is kept, so it is a holding cost; the others are incurred once for every order placed.",
      rev: []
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
      rev: []
    },
    {
      id: "c1a3-13", o: "c1a3", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is a stockout cost?",
      options: ["Rent of the stores building", "Cost of capital tied up in inventory", "Goodwill lost when customer orders cannot be filled", "Clerical cost of placing each order"],
      answer: 2,
      wrong: { 0: "Rent of storage space is a holding cost.", 1: "Capital tied up is a holding cost.", 3: "Placing orders is an ordering cost." },
      why: "Stockout costs arise from not having inventory when needed: lost goodwill and lost sales, idle production and emergency orders.",
      rev: []
    },
    {
      id: "c1a3-14", o: "c1a3", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. (1) The cost of capital tied up in inventory is a holding cost even though no cash is paid out for it. (2) The cost of placing one order usually rises with the number of units ordered. Which statements are true?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is false: ordering cost is a cost per order, whatever its size.", 2: "Statement 2 is false, so both cannot be true.", 3: "Statement 1 is true: money in inventory could earn a return elsewhere, an opportunity cost." },
      why: "The cost of capital is an opportunity cost of holding inventory. Ordering costs, such as paperwork and delivery charges, are incurred per order and do not depend on its size.",
      rev: []
    },
    {
      id: "c1a3-15", o: "c1a3", type: "mc", marks: 2, diff: 3,
      stem: "Use the data for a component bought by Tregaron Motors. Demand is steady. What is the total annual cost of the component, including its purchase cost?",
      table: { caption: "Tregaron Motors: component T7", head: ["Item", "Value"], rows: [["Annual demand", "5,000 units"], ["Purchase price", "$8 per unit"], ["Order quantity", "500 units"], ["Cost per order", "$30"], ["Holding cost per unit per year", "$1.60"], ["Buffer inventory", "100 units"]] },
      options: ["$40,700", "$40,860", "$860", "$41,260"],
      answer: 1,
      wrong: { 0: "This leaves out the buffer inventory's holding cost.", 2: "This is ordering and holding cost only; the purchase cost of $40,000 is left out.", 3: "This forgets to halve the order quantity: (500 + 100) × $1.60 = $960." },
      why: "Purchase 5,000 × $8 = $40,000; ordering 10 × $30 = $300; holding (250 + 100) × $1.60 = $560; total $40,860.",
      rev: []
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
      rev: []
    },
    {
      id: "c1a4-02", o: "c1a4", type: "mc", marks: 2, diff: 2,
      stem: "Annual demand for a filter at Glenfield Water is 12,500 units. Each order costs $64 and holding one filter for a year costs $1.60. What is the economic order quantity?",
      options: ["707 units", "25 units", "1,000 units", "1,000,000 units"],
      answer: 2,
      wrong: { 0: "This leaves the 2 out of the formula: √(64 × 12,500 ÷ 1.60).", 1: "This swaps Co and Ch: √(2 × 1.60 × 12,500 ÷ 64).", 3: "This forgets to take the square root." },
      why: "EOQ = √(2 × 64 × 12,500 ÷ 1.60) = √1,000,000 = 1,000 units.",
      rev: []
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
      rev: []
    },
    {
      id: "c1a4-04", o: "c1a4", type: "mc", marks: 2, diff: 2,
      stem: "Jarrow Print uses 400 reams of paper a week and works 50 weeks a year. Each order costs $50 and holding one ream for a year costs $2. What is the economic order quantity, to the nearest ream?",
      options: ["141 reams", "707 reams", "1,000 reams", "1,020 reams"],
      answer: 2,
      wrong: { 0: "This uses weekly demand with an annual holding cost: √(2 × 50 × 400 ÷ 2).", 1: "This leaves the 2 out of the formula: √(50 × 20,000 ÷ 2).", 3: "This uses 52 weeks instead of the 50 worked: √(2 × 50 × 20,800 ÷ 2)." },
      why: "Annual demand = 400 × 50 = 20,000 reams, to match the annual holding cost. EOQ = √(2 × 50 × 20,000 ÷ 2) = √1,000,000 = 1,000 reams.",
      rev: []
    },
    {
      id: "c1a4-05", o: "c1a4", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT an assumption of the basic EOQ model?",
      options: ["Demand is constant and known", "The purchase price does not change with order size", "The cost of an order varies with its size", "Holding cost per unit per year is constant"],
      answer: 2,
      wrong: { 0: "The model does assume steady, known demand.", 1: "The basic model assumes no quantity discounts.", 3: "The model does assume a constant Ch." },
      why: "The basic EOQ model takes the cost of placing an order (Co) as the same whatever the order's size; that is why ordering cost per year depends only on the number of orders.",
      rev: []
    },
    {
      id: "c1a4-06", o: "c1a4", type: "mc", marks: 2, diff: 1,
      stem: "At the economic order quantity, the annual ordering cost is ________ the annual holding cost. Which word(s) correctly complete this sentence?",
      options: ["twice", "equal to", "half", "greater than"],
      answer: 1,
      wrong: { 0: "If ordering cost were twice holding cost, larger orders would lower the total.", 2: "If ordering cost were half holding cost, smaller orders would lower the total.", 3: "If ordering cost were higher, ordering more at a time would still save money." },
      why: "Total ordering and holding cost is lowest where the falling ordering cost and the rising holding cost are equal, which is at the EOQ.",
      rev: []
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
      rev: []
    },
    {
      id: "c1a4-08", o: "c1a4", type: "mc", marks: 2, diff: 2,
      stem: "Annual demand for a product at Lowther Ltd rises to four times its old level, with the cost per order and the holding cost per unit unchanged. What happens to the economic order quantity?",
      options: ["It rises to four times its old level", "It is unchanged", "It rises by half", "It doubles"],
      answer: 3,
      wrong: { 0: "This ignores the square root in the formula.", 1: "Demand is in the formula, so a change in it moves the EOQ.", 2: "A 50% rise would follow from a demand rise of 2.25 times, not 4 times." },
      why: "EOQ = √(2CoD ÷ Ch), so it moves with the square root of demand: √4 = 2, so the EOQ doubles.",
      rev: []
    },
    {
      id: "c1a4-09", o: "c1a4", type: "mc", marks: 2, diff: 3,
      stem: "Mardale Ltd needs 8,000 units a year at a list price of $20. Each order costs $20 and holding costs are 10% of the price paid a year. The supplier gives 2% off orders of 1,000 units or more and 3% off orders of 2,000 units or more. Which order quantity gives the lowest total annual cost?",
      options: ["283 units", "400 units", "1,000 units", "2,000 units"],
      answer: 3,
      wrong: { 0: "This is an EOQ worked without the 2 in the formula, and the discounts are ignored.", 1: "400 is the EOQ, but its total of $160,800 is beaten by both discounts; it wins only if purchase cost is left out.", 2: "1,000 units cost $157,940 a year, more than the $157,220 at 2,000." },
      why: "EOQ = √(2 × 20 × 8,000 ÷ 2) = 400: total $160,800. At 1,000: 156,800 + 160 + 980 = $157,940. At 2,000: 155,200 + 80 + 1,940 = $157,220, the lowest.",
      rev: []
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
      rev: []
    },
    {
      id: "c1a4-11", o: "c1a4", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the economic order quantity true or false?",
      rows: ["The EOQ minimises the total of annual ordering and holding costs", "A higher cost per order gives a higher EOQ", "A higher holding cost per unit gives a higher EOQ", "Buffer inventory is added to annual demand in the EOQ formula"],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Co is in the numerator, so a dearer order means fewer, larger orders. Ch is in the denominator, so dearer holding means smaller orders. Buffer inventory changes holding cost but plays no part in the EOQ formula.",
      rev: []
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
      rev: []
    },
    {
      id: "c1a4-13", o: "c1a4", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following would REDUCE the economic order quantity, other things being equal?",
      options: ["A rise in annual demand", "A rise in the cost of placing an order", "A rise in the holding cost per unit", "A fall in the holding cost per unit"],
      answer: 2,
      wrong: { 0: "Demand is in the numerator, so a rise increases the EOQ.", 1: "Co is in the numerator, so a rise increases the EOQ.", 3: "Ch is in the denominator, so a fall increases the EOQ." },
      why: "EOQ = √(2CoD ÷ Ch). A higher Ch makes holding dearer, so it pays to hold less by ordering smaller amounts.",
      rev: []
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
      rev: []
    },
    {
      id: "c1a4-15", o: "c1a4", type: "mc", marks: 2, diff: 3,
      stem: "Quarry Lane Ltd uses 3,000 units a year at $5 each. Each order costs $30 and holding one unit for a year costs $2, whatever the price. It now orders the EOQ of 300 units. The supplier offers 1% off orders of 1,500 units or more. How would ordering 1,500 units at a time change total annual cost?",
      options: ["A decrease of $150", "An increase of $1,050", "A decrease of $390", "An increase of $810"],
      answer: 3,
      wrong: { 0: "This counts only the price saving of 1% × $15,000.", 1: "This leaves out the saving in ordering cost of $240.", 2: "This leaves out the rise in holding cost of $1,200." },
      why: "At 300: 15,000 + 300 + 300 = $15,600. At 1,500: 14,850 + 60 + 1,500 = $16,410. Cost rises by $810, so the discount should be refused.",
      rev: []
    }
  ],
  mtq: []
};
