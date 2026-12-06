// ACCA BT part C1: Accounting and other business functions. Original content (see acca/tools/FORMAT.md).
(window.ACCA_BT_DATA = window.ACCA_BT_DATA || {}).c1 = {
  lessons: {
    c1a: {
      cap: "Accounts and the rest",
      tldr: "Every function feeds data to accounting and gets budgets, costs and reports back, so their aims must be balanced against cash and profit.",
      icon: "arrows",
      points: [
        { h: "A two-way link", t: "Other functions **supply data** that accounting records (orders, hours, sales, goods received). Accounting **sends back** budgets, cost information and performance reports that help them plan and control.", e: "Think of a small furniture maker with a workshop, a sales team and one bookkeeper. Every day the workshop reports hours worked and wood used, and the sales team reports orders taken. The bookkeeper records all of this.\nIn return, the bookkeeper tells each team how much it may spend this month (a **budget**, a plan for money), what each chair really cost to make, and whether the team stayed on plan.\nSo information flows both ways: the other teams **supply data**, and accounting **sends back** budgets, costs and reports that help them plan and control their work." },
        { h: "Procurement", t: "Procurement chooses suppliers and **places purchase orders**. Accounting sets the **purchasing budget**, matches the **purchase order, goods received note and invoice** before paying, and reports spending and price variances.", e: "A café needs coffee beans. The person who buys them, the **procurement** team, picks a supplier and sends a **purchase order**, a written request saying what to send and at what price.\nAccounting first sets a **purchasing budget**: say $2,000 a month for beans. Before paying, it checks three papers agree: the purchase order (what was asked for), the **goods received note** (what actually arrived) and the **invoice** (the supplier's bill). If 100 kg was ordered but 90 kg arrived, it pays for 90.\nAccounting then reports spending and any price difference from plan, called a **variance**." },
        { h: "Production", t: "Accounting works out **standard costs** for products, values **inventory**, and reports **material, labour and overhead variances**, so production managers can see where costs went above or below plan.", e: "A bakery expects one cake to need $3 of flour and eggs, $2 of baker's time and $1 of shared costs such as ovens. That $6 is its **standard cost**, the planned cost of one unit.\nAt the end of the month accounting compares plan with reality. Each difference from plan is a **variance**. If flour cost more, there is a **material variance**; if baking took longer, a **labour variance**; if power bills rose, an **overhead variance** (overheads are shared costs not tied to one cake). Accounting also puts a value on unsold cakes in store, the **inventory**.\nThese reports show production managers where costs went above or below plan." },
        { h: "Marketing and sales", t: "Marketing's **sales forecast** usually comes first in the budget, because sales limit everything else. Accounting gives marketing **product costs** for pricing and reports **sales and margins** by product, region or customer.", e: "A phone shop plans its year. It first asks: how many phones can we sell? If the answer is 1,000, there is no point buying 5,000 or hiring staff for 5,000. So the **sales forecast**, marketing's estimate of future sales, usually comes first in the budget, because sales limit everything else.\nAccounting helps marketing back. It says each phone costs the shop $200, so marketing knows the lowest sensible price, the **product cost**. It also reports which models, shops or customers bring the most sales and the biggest **margins** (the profit left from each sale after its cost)." },
        { h: "Credit control", t: "Usually part of the finance and accounting function: it checks **customers' creditworthiness**, sets **credit limits** and **chases late payers**. Sales staff may want generous credit to win orders; credit control wants cash in.", e: "A wholesaler lets shops pay 30 days after delivery. This is selling on **credit**. The **credit control** team, usually part of finance, decides who may do this.\nFirst it checks a new customer's **creditworthiness**: are they likely to pay? Then it sets a **credit limit**, say no more than $5,000 owed at any time. When a bill is late, it **chases** the customer by phone or letter.\nHere aims can clash. A salesperson wants to say yes to every customer to win orders. Credit control wants the cash to come in, and to avoid customers who never pay." },
        { h: "Human resources and technology", t: "**Human resources** keeps employee records and pay rates that **payroll** needs. **Information technology (IT)** runs and protects the accounting systems and data. Both also have budgets that accounting prepares with them and monitors.", e: "In a small hotel, the **human resources** (HR) team deals with staff: it keeps each person's records, hours and rate of pay. The **payroll**, the work of paying wages each month, needs these facts, so HR feeds them to accounting.\nThe **IT** (information technology) team looks after the computers and software. It keeps the accounting system running and its data safe from loss or theft.\nLike every other team, HR and IT also spend money. Accounting helps them prepare their budgets and then watches whether they stay within them." },
        { h: "Aims that pull apart", t: "Production likes **large inventories** and long runs; marketing likes **low prices, long credit** and a wide range; finance wants **low working capital**, cash in early and costs under control. Budgets settle the balance.", e: "Picture a toy company at a meeting. The factory manager wants **large inventories** (big stocks of parts and toys) and long production runs, so the machines never wait. The marketing manager wants **low prices**, **long credit** for shops and many toy designs, to win sales.\nThe finance manager wants the opposite: **low working capital**, meaning little money tied up in stocks and unpaid customer bills, cash coming in early and costs kept down.\nEach wish is sensible alone, but they pull apart. The **budget** is where the company agrees one plan that balances them." },
        { h: "Built together", t: "Good budgets are prepared **with** the functions that must meet them, using their knowledge. Accounting coordinates and checks the figures; it does not set them alone.", e: "Imagine a manager tells a restaurant kitchen: 'Next month, food costs must be $8,000,' without asking the chef. The chef knows prices have risen and the target is impossible, so the team gives up on it.\nA better way is to prepare the budget **with** the people who must meet it. The chef knows the menu and supplier prices; the accountant knows the overall money available. Together they agree a figure.\nSo accounting **coordinates** (brings everyone's figures together) and **checks** them for errors and fit, but it does not set every figure alone." }
      ],
      visual: {
        kind: "compare", title: "What flows each way",
        cols: ["Gives accounting", "Gets from accounting"],
        rows: [
          { h: "Procurement", cells: ["Purchase orders, goods received notes", "Purchasing budget, price variances, supplier payment"] },
          { h: "Production", cells: ["Output, hours, materials used", "Standard costs, variances, inventory values"] },
          { h: "Marketing", cells: ["Sales forecasts, prices, promotion plans", "Product costs, margins by product"] },
          { h: "Human resources", cells: ["Pay rates, joiners and leavers", "Payroll, staff cost budgets"] },
          { h: "Information technology", cells: ["Systems, data security, support", "Information technology budget, cost reports"] }
        ]
      },
      terms: [
        { t: "Purchase order", d: "A document sent by the buyer to a supplier stating the goods, quantity and agreed price." },
        { t: "Goods received note", d: "A record made when goods arrive, showing what was actually delivered." },
        { t: "Three-way match", d: "Checking the purchase order, goods received note and supplier's invoice agree before the invoice is paid." },
        { t: "Sales forecast", d: "Marketing's estimate of future sales volumes and revenue, the usual starting point of the budget." },
        { t: "Credit control", d: "The work of deciding how much credit customers may have and collecting what they owe on time." },
        { t: "Variance", d: "The difference between an actual result and the budgeted or standard figure." }
      ],
      example: {
        scenario: "Pennock Ceramics plans next year. Marketing expects to sell 40,000 mugs and wants to give its biggest customers 90 days' credit. Production wants three months of clay in stock. The finance manager prepares the budget.",
        steps: [
          "Sales budget: built from marketing's forecast of 40,000 mugs.",
          "Production budget: units needed to meet sales, then the materials procurement must buy.",
          "Clash 1: three months of clay ties up cash and storage; finance proposes a smaller buffer with reliable suppliers.",
          "Clash 2: 90 days' credit raises receivables; credit control checks each customer and offers 60 days to sound ones.",
          "The agreed budget then becomes the target each function is measured against."
        ],
        answer: "The budget links every function to accounting: each gives its plans and data, and the finance manager balances them against cash and profit."
      },
      traps: [
        { wrong: "Accounting sets every budget alone.", right: "Budgets are built with information from the functions that must meet them." },
        { wrong: "Paying an invoice needs only the invoice.", right: "It is matched with the purchase order and goods received note first." },
        { wrong: "The production budget comes first.", right: "Usually sales come first: production is planned to meet forecast sales." },
        { wrong: "Credit control is a sales task.", right: "It usually sits in finance, which is why it can conflict with sales." },
        { wrong: "Other functions have no budgets.", right: "Every function, human resources (HR) and information technology (IT) included, has costs that are budgeted and monitored." }
      ],
      check: {
        q: "Which function usually gives the accounting function the sales forecast used to start the budget?",
        options: ["Marketing", "Procurement", "Human resources"],
        answer: 0,
        why: "Marketing estimates future sales; the sales budget built from it usually comes first, because sales limit what the rest of the business plans."
      }
    },
    c1b: {
      cap: "The cost of making",
      tldr: "Production costs are direct or overhead, fixed or variable; planning balances capacity, inventory and quality against what they cost.",
      icon: "factory",
      points: [
        { h: "Direct and overhead", t: "**Direct costs** can be traced to each unit: **direct materials**, **direct labour** and **direct expenses** (such as a royalty per unit), which add up to **prime cost**. **Production overheads** are indirect: supervision, factory rent, machine depreciation.", e: "A t-shirt maker can link some costs to each shirt: $3 of cotton (**direct materials**), $2 of sewing time (**direct labour**) and a $1 fee per shirt to the owner of a design (a **royalty**, which is a **direct expense**). These three are **direct costs**, traced to each unit, and together they make the **prime cost**: $6.\nOther costs belong to the whole factory, not one shirt: the supervisor's salary, the factory rent, and the fall in value of machines as they wear out (**depreciation**). These are **production overheads**, also called indirect costs." },
        { h: "Fixed and variable", t: "A **variable cost** changes in total in proportion to output (materials). A **fixed cost** stays the same in total over a range of output (rent). A **semi-variable** cost has both parts (a phone bill with line rental).", e: "A pizza shop pays $2 of cheese and dough per pizza. Make 100 pizzas and it costs $200; make 200 and it costs $400. That is a **variable cost**: in total it rises in step with output.\nThe shop's rent is $1,000 a month whether it makes 100 pizzas or 1,000. That is a **fixed cost**: the total stays the same over a range of output.\nThe phone bill is a $30 line charge plus a charge per call. That is **semi-variable**: a fixed part and a variable part together." },
        { h: "Capacity", t: "**Capacity** is how much the business can make. **Idle capacity** still costs money: fixed costs are spread over fewer units, so cost per unit rises. At **full capacity**, extra orders need extra cost: overtime, a second shift or subcontracting.", e: "A bakery's ovens can make 1,000 loaves a day. That is its **capacity**, the most it can make.\nIf it makes only 500, the oven rent of $500 a day is shared by fewer loaves: $1 each instead of 50 cents. Unused capacity, called **idle capacity**, still costs money, so cost per loaf rises.\nIf it already makes 1,000 and a shop orders 200 more, it is at **full capacity**. The extra loaves need extra cost: paying staff for extra hours (**overtime**), adding a night team (a **second shift**) or paying another bakery to make them (**subcontracting**)." },
        { h: "Overtime and shifts", t: "**Overtime premiums** raise the labour cost of the units made in those hours. They suit short peaks; a lasting rise in demand may justify more staff, more machines or buying in.", e: "A print shop pays staff $10 an hour. For extra hours, called **overtime**, it pays $15. The extra $5 is the **overtime premium**, so posters printed in those hours cost more in labour.\nThis is fine for a short busy time, such as two weeks before an election. But if orders stay high month after month, paying the premium forever is costly. Then it may be cheaper to hire more staff, buy another printer, or pay another firm to do the work (**buying in**)." },
        { h: "Inventory costs", t: "**Holding costs**: storage, insurance, obsolescence, damage, and **cash tied up**. **Ordering costs**: placing and receiving each order. **Stockout costs**: stopped production, lost sales. Large orders cut ordering costs but raise holding costs.", e: "A shop keeps stock of rice. Stock on the shelf brings **holding costs**: storage space, insurance, rice that goes stale (**obsolescence**) or gets damaged, and money **tied up** that could be used elsewhere.\nEach time it orders, it has **ordering costs**: staff time, paperwork, delivery fees. If it runs out, it has **stockout costs**: lost sales, or in a factory, stopped production.\nBuying a year's rice at once means few orders but large holding costs. Buying each day means low holding costs but many ordering costs. The aim is to balance them." },
        { h: "Just-in-time", t: "**Just-in-time (JIT)** brings materials in only when needed: **holding costs fall** and less cash is tied up, but deliveries are smaller and more frequent, and a late delivery can **stop production**. It needs reliable suppliers.", e: "A sandwich bar orders bread every morning for that day only. It keeps almost no stock. This is the idea of **just-in-time** (**JIT**): materials arrive only when they are needed.\nThe good side: **holding costs fall**, little bread goes stale, and less cash is tied up in stock. The bad side: deliveries are smaller and more frequent, and if the baker is late one morning there are no sandwiches; in a factory, a late delivery can **stop production**.\nSo JIT works only with **reliable suppliers**, who deliver the right goods on time." },
        { h: "Costs of quality", t: "**Prevention** (training, better design) and **appraisal** (inspection, testing) are spent to get quality right. **Internal failure** (scrap, rework) is found before goods leave; **external failure** (warranty, returns, lost reputation) after. Prevention usually costs least overall.", e: "A shoe factory spends money on quality in four ways. Training workers and designing better shoes is **prevention**: stopping faults before they happen. Inspecting and testing shoes is **appraisal**: checking for faults.\nIf a faulty shoe is found in the factory and thrown away or repaired, that is an **internal failure** cost (scrap and rework). If a customer finds the fault later, the factory pays for refunds, returns and lost reputation: an **external failure** cost.\nUsually $1 spent on prevention saves much more in failure costs later, so prevention costs least overall." },
        { h: "Planning decisions", t: "Production planning aims to **meet demand on time at the lowest cost** with resources well used. In **make-or-buy**, compare the supplier's price with the **extra cost** of making; costs that do not change are not relevant.", e: "A juice factory must decide what to make each week. Good **production planning** means making enough to **meet demand on time**, at the **lowest cost**, with machines and staff well used.\nOne common choice is **make-or-buy**: make the bottle caps itself, or buy them? A supplier asks 5 cents a cap. Making them would add 3 cents of extra plastic and power. The factory rent stays the same either way, so it is not **relevant** (it does not change with the decision). Compare 5 cents with the extra 3 cents: making is cheaper." }
      ],
      visual: {
        kind: "compare", title: "Four costs of quality",
        cols: ["When", "Examples"],
        rows: [
          { h: "Prevention", cells: ["Before production, to stop defects", "Training, design, supplier checks"] },
          { h: "Appraisal", cells: ["Checking whether quality is met", "Inspection, testing, quality audits"] },
          { h: "Internal failure", cells: ["Defect found before goods leave", "Scrap, rework, downtime"] },
          { h: "External failure", cells: ["Defect found by the customer", "Warranty repairs, returns, lost reputation"] }
        ]
      },
      terms: [
        { t: "Prime cost", d: "The total of direct materials, direct labour and direct expenses." },
        { t: "Production overhead", d: "An indirect production cost that cannot be traced to individual units, such as factory rent." },
        { t: "Idle capacity", d: "Production capacity that is available but not used, whose fixed costs are still paid." },
        { t: "Holding costs", d: "The costs of keeping inventory, including storage, insurance, obsolescence and the cash tied up." },
        { t: "Stockout cost", d: "The cost of running out of inventory, such as stopped production or lost sales." },
        { t: "Just-in-time", d: "A system that obtains materials and makes goods only as they are needed, keeping inventory to a minimum." },
        { t: "External failure cost", d: "A cost of a defect discovered after goods reach the customer, such as warranty claims." }
      ],
      example: {
        scenario: "Garnet Lamps makes 2,000 lamps a month in a factory that can make 2,500. Its rent is $10,000 a month. 3% of lamps come back under warranty, and the quality manager wants to spend more on training.",
        steps: [
          "Capacity: 500 lamps a month of idle capacity; rent per lamp is $5 now, and would be $4 at full capacity.",
          "An extra order of 400 lamps can be made without overtime, so it adds only variable costs.",
          "Warranty returns are external failure costs, the most expensive kind, and harm reputation.",
          "Training is a prevention cost: spent now to reduce failures later."
        ],
        answer: "Garnet should use its spare capacity for extra orders and judge the training by whether it cuts failure costs by more than it costs."
      },
      traps: [
        { wrong: "Fixed costs rise when output rises.", right: "Total fixed costs stay the same over a range; fixed cost per unit falls." },
        { wrong: "More inventory always lowers cost.", right: "It cuts stockout and ordering costs but raises holding costs." },
        { wrong: "Just-in-time (JIT) means fewer deliveries.", right: "Just-in-time (JIT) means smaller, more frequent deliveries." },
        { wrong: "Scrap in the factory is external failure.", right: "A defect found before goods leave is internal failure." },
        { wrong: "Idle capacity is free.", right: "Its fixed costs are still paid and spread over fewer units." }
      ],
      check: {
        q: "A factory could make 1,000 units a week but makes 700. What are the 300 units it could make?",
        options: ["Idle capacity", "Safety stock", "Prime cost"],
        answer: 0,
        why: "Capacity that is available but not used is idle capacity. Its fixed costs are still paid, so cost per unit is higher."
      }
    },
    c1c: {
      cap: "Marketing and service",
      tldr: "Marketing spends to win sales, so finance weighs its budgets, prices and promotions, and good service's costs against loyalty it brings.",
      icon: "target",
      points: [
        { h: "The marketing budget", t: "Planned spending on **advertising, sales promotion, market research** and the sales team. Much of it is **discretionary**, and its return is **hard to measure**: sales may rise for other reasons, and benefits come over years.", e: "A gym plans to spend money winning members: online adverts (**advertising**), a free first month (**sales promotion**), surveys asking people what they want (**market research**) and a sales team. Together this is the **marketing budget**.\nMuch of it is **discretionary**: managers choose how much to spend, and could cut it this year without stopping the business.\nIts return is **hard to measure**. If members rise by 100, was it the adverts, or a new office block opening nearby? And an advert seen this year may bring a member next year, so benefits come over years." },
        { h: "Pricing methods", t: "**Cost-plus**: cost plus a mark-up. **Penetration**: a low launch price to win market share. **Skimming**: a high launch price for a new product, lowered as rivals arrive. **Competitive**: priced to match rivals.", e: "A new coffee machine costs a shop $100. With **cost-plus** pricing it adds a fixed amount on top, a **mark-up**, say 50%, and charges $150.\nWith **penetration** pricing it launches at a low price, say $110, to win many buyers fast and gain **market share** (its part of all sales in that market). With **skimming** it starts high, say $250, for an exciting new model, then lowers the price when rivals arrive.\nWith **competitive** pricing it simply charges about what rival shops charge." },
        { h: "Price and profit", t: "Price must cover cost over time, but customers and rivals limit it. A lower price may raise volume but **cuts the margin** on every unit; a higher one does the opposite. Finance tests both with cost information.", e: "A sandwich costs a café $3 to make. If it sells at $5, the **margin** (profit on each sandwich) is $2. If it drops the price to $4, the margin falls to $1, so it must sell twice as many to earn the same profit. If it raises the price to $6, each sale earns $3, but fewer people may buy.\nPrice must cover cost over time, but customers and rival cafés limit how high it can go. Finance uses cost information to test whether each choice leaves more profit or less." },
        { h: "Promotion costs", t: "Agency fees, media space, **free samples**, **discounts** and loyalty schemes. A discount cuts the margin on each unit sold at that price, so the extra volume must cover it.", e: "A drinks company runs a summer campaign. It pays an advertising **agency** a fee, buys space on television and websites (**media space**), hands out **free samples** and offers a **discount**: 20% off.\nThe discount is a real cost. If a bottle normally sells for $2 and costs $1, the profit is $1. At 20% off it sells for $1.60, so the profit falls to 60 cents. To earn the same total profit, the company must now sell many more bottles. So the extra sales must cover the margin given away." },
        { h: "Credit as a selling tool", t: "Longer **credit terms** win orders but raise **receivables**, the cash tied up in them, and the risk of **bad debts**. Finance weighs the extra profit against these costs.", e: "A building supplies firm tells shops: 'pay us in 60 days instead of 30.' Longer **credit terms** like this win more orders.\nBut money owed by customers, the **receivables**, now grows. If sales are $10,000 a month, waiting 60 days means about $20,000 is owed at any time, not $10,000. That cash is **tied up** and cannot be used. Some shops may also never pay, giving **bad debts**.\nFinance compares the extra profit from the new orders with these costs: the cost of cash tied up and the expected bad debts." },
        { h: "Customer profitability", t: "**Customer profitability analysis** sets each customer's revenue against the **cost of serving** it: discounts, deliveries, small orders, returns, credit and support. A large customer by sales can make a loss.", e: "A printing firm has two customers. Customer A buys $100,000 a year but wants big discounts, daily small deliveries, frequent returns and 90 days to pay. Customer B buys $20,000 a year, orders in bulk and pays on time.\n**Customer profitability analysis** compares each customer's revenue with the **cost of serving** it. After discounts, delivery, handling small orders, returns, credit and support, Customer A may cost $105,000 to serve: a loss. Customer B may leave a $5,000 profit.\nSo a customer that is large by sales can still make a loss." },
        { h: "Costs of good service", t: "Staff and **training**, helplines and **systems** to track queries, faster delivery, generous **returns** and replacements. Most are paid now; the benefits come later and are less certain.", e: "A mobile phone company wants good service. It pays for more staff and their **training**, a helpline, computer **systems** that track each customer's question, faster delivery, and easy **returns** and replacements for faulty phones.\nMost of these costs are paid now: the salaries and systems are bought this year. The benefits, such as happier customers who stay longer, come later and are less certain. That makes good service a hard spending choice for finance." },
        { h: "Benefits of good service", t: "**Customer retention** and repeat sales (keeping a customer usually costs less than winning one), **recommendations**, fewer complaints, and room for a **higher price**. Poor service loses customers and spreads by word of mouth.", e: "A hairdresser treats customers well. They come back every month (**customer retention**, keeping customers) and bring friends (**recommendations**). Keeping an old customer usually costs less than winning a new one through adverts. There are fewer complaints to handle, and loyal customers will often pay a **higher price** for a trusted service.\nPoor service does the opposite: customers leave, and they tell others, so the bad news spreads by **word of mouth** (people talking to each other). These benefits are what good service's costs are weighed against." }
      ],
      visual: {
        kind: "compare", title: "Four ways to set a price",
        cols: ["Price", "Suits"],
        rows: [
          { h: "Cost-plus", cells: ["Cost plus a set mark-up", "Covering costs; custom work"] },
          { h: "Penetration", cells: ["Low at launch", "Winning share fast in a big market"] },
          { h: "Skimming", cells: ["High at launch, then lowered", "New products rivals cannot copy yet"] },
          { h: "Competitive", cells: ["Close to rivals' prices", "Markets with similar products"] }
        ]
      },
      terms: [
        { t: "Marketing budget", d: "The planned spending on advertising, promotion, market research and selling for a period." },
        { t: "Penetration pricing", d: "Launching at a low price to build market share quickly." },
        { t: "Price skimming", d: "Launching at a high price to buyers keen to have a new product, then lowering it over time." },
        { t: "Cost-plus pricing", d: "Setting a price by adding a mark-up to the cost of the product." },
        { t: "Customer profitability analysis", d: "Working out the profit each customer earns after the costs of serving it." },
        { t: "Customer retention", d: "Keeping existing customers buying over time." }
      ],
      example: {
        scenario: "Brightwater Supplies sells cleaning products to offices. Client X buys $200,000 a year in many tiny orders with next-day delivery and 60 days' credit. Client Y buys $120,000 a year in monthly bulk orders and pays in 30 days.",
        steps: [
          "Gross margin is similar on each product, so X looks the better client by sales.",
          "Cost to serve X: many deliveries, more order handling, more cash tied up in receivables.",
          "Cost to serve Y: twelve deliveries a year and prompt payment.",
          "After these costs Y earns more profit than X."
        ],
        answer: "Brightwater could set a minimum order size or a delivery charge for X, while keeping service good enough to hold both clients."
      },
      traps: [
        { wrong: "The biggest customer is the most profitable.", right: "Cost to serve can turn high sales into low or negative profit." },
        { wrong: "A discount is free if sales rise.", right: "It cuts the margin on every unit sold at that price." },
        { wrong: "Skimming means a low launch price.", right: "That is penetration; skimming starts high." },
        { wrong: "Advertising returns are easy to measure.", right: "Sales change for many reasons, and benefits spread over years." },
        { wrong: "Good service is only a cost.", right: "It brings retention, recommendations and pricing power." }
      ],
      check: {
        q: "A firm cuts its price by 10% to sell more. What happens to the margin on each unit, if cost stays the same?",
        options: ["It falls", "It rises", "It stays the same"],
        answer: 0,
        why: "Margin is price less cost. A lower price with the same cost leaves less profit on each unit, so the extra volume must make up for it."
      }
    }
  },
  questions: [
    // c1a: accounting and procurement, production, marketing and other functions
    {
      id: "c1a-01", o: "c1a", type: "mc", marks: 1, diff: 1,
      stem: "Which function normally chooses suppliers and places orders for the materials a business needs?",
      options: ["Marketing", "Treasury", "Procurement"],
      answer: 2,
      wrong: { 0: "Marketing deals with customers and demand, not buying materials.", 1: "Treasury manages cash, borrowing and financial risk." },
      why: "Procurement (purchasing) finds and selects suppliers and raises purchase orders; the accounting function then records and pays for what is bought.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-02", o: "c1a", type: "mc", marks: 1, diff: 1,
      stem: "Before paying a supplier's invoice, the accounts function usually checks it against the purchase order and the ________.\nWhich words correctly complete this sentence?",
      options: ["goods received note", "sales invoice", "supplier's price list"],
      answer: 0,
      wrong: { 1: "A sales invoice is what the business sends to its own customers.", 2: "A price list does not show that the goods ordered actually arrived." },
      why: "The three-way match compares what was ordered (purchase order), what arrived (goods received note) and what is charged (invoice) before payment is approved.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-03", o: "c1a", type: "mc", marks: 1, diff: 2,
      stem: "In most businesses the budget prepared first is the ________, because sales usually limit what the business can do.\nWhich words correctly complete this sentence?",
      options: ["production budget", "cash budget", "sales budget"],
      answer: 2,
      wrong: { 0: "Production is planned to meet forecast sales, so it follows the sales budget.", 1: "The cash budget draws on all the other budgets, so it comes late." },
      why: "Sales are usually the principal budget factor. Marketing's sales forecast sets the sales budget, from which production, purchasing and cash budgets follow.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-04", o: "c1a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about accounting and other functions true or false?",
      rows: [
        "Payroll relies on employee records and pay rates kept by human resources",
        "Marketing's sales forecast is needed before the production budget can be prepared",
        "Production costs are recorded and reported without any part played by accounting",
        "The accounts function has no interest in how much inventory procurement buys"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Human resources (HR) supplies payroll's employee data, and production is planned from forecast sales. Accounting records and reports production costs, and cares about inventory because it ties up cash and must be valued.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-05", o: "c1a", type: "mc", marks: 2, diff: 2,
      stem: "Priya, the purchasing manager at Tolland Fabrics, wants to buy a full year's supply of dye in one order to earn a 5% bulk discount. The finance manager objects to the plan. Which of the following is the finance manager most likely to be concerned about?",
      options: [
        "The discount will raise the cost of each litre of dye",
        "Production will be unable to use dye bought in bulk",
        "The discount must be recorded as a sales expense",
        "Cash tied up in the dye and the cost of storing it"
      ],
      answer: 3,
      wrong: { 0: "A discount lowers the unit cost; that is why Priya wants it.", 1: "Buying in bulk does not stop the dye being used, unless it spoils.", 2: "A discount received on purchases reduces purchase cost; it is not a sales expense." },
      why: "Bulk buying saves on price but raises holding costs (storage, insurance, spoilage) and ties up cash in inventory. Finance weighs these against the discount.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-06", o: "c1a", type: "mr", marks: 1, diff: 1,
      stem: "Which TWO of the following does the accounting function usually provide to the marketing function?",
      options: ["Product cost information for setting prices", "Designs for advertising campaigns", "Reports of sales and margins by product"],
      answer: [0, 2],
      wrong: { 1: "Advertising designs come from marketing or an agency, not from accounting." },
      why: "Accounting supplies cost data that marketing needs to set prices, and reports which products, regions or customers earn the most margin.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-07", o: "c1a", type: "mc", marks: 1, diff: 1,
      stem: "Credit control, which checks customers' creditworthiness and chases late payments, is usually part of the finance and accounting function.\nIs this statement true or false?",
      options: ["True", "False"],
      answer: 0,
      wrong: { 1: "Credit control usually sits in finance and accounting, apart from sales, so that credit decisions are not made only to win orders." },
      why: "Credit control sets credit limits, monitors receivables and collects debts. It normally reports within finance, which is why it can clash with sales staff keen to offer credit.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-08", o: "c1a", type: "mc", marks: 2, diff: 2,
      stem: "Tomasz, a sales manager at Kelso Office Supply, has been told he cannot offer a new customer 90 days to pay, although the customer has promised a large order. Which part of the business most likely made this decision?",
      options: ["Procurement", "Human resources", "Production planning", "Credit control"],
      answer: 3,
      wrong: { 0: "Procurement deals with suppliers, not customers' credit.", 1: "Human resources (HR) deals with staff, not customer terms.", 2: "Production planning schedules output; it does not set credit terms." },
      why: "Credit control, in the finance function, decides how much credit each customer gets. Sales may want generous terms to win orders, while credit control protects cash flow and limits bad debts.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-09", o: "c1a", type: "match", marks: 2, diff: 2,
      stem: "Match each document or task to the function that would normally prepare it.",
      rows: ["Sales forecast", "Payroll payment run", "Purchase order", "Production schedule"],
      cols: ["Procurement", "Marketing", "Accounting", "Production"],
      answer: [1, 2, 0, 3],
      why: "Marketing forecasts sales; accounting (payroll) pays staff; procurement raises purchase orders to suppliers; production schedules what is made and when.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-10", o: "c1a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about the accounting function and other departments.\n1 The accounting function sets each department's budget without asking it for information.\n2 Other departments supply much of the data the accounting function records and reports.\nWhich of the statements is or are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: budgets are built with information from the departments that must meet them.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: orders, hours, output and sales come from other departments." },
      why: "Accounting relies on data from every function (purchase orders, timesheets, output, sales) and coordinates budgets with the departments, using their knowledge rather than imposing figures.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-11", o: "c1a", type: "mc", marks: 1, diff: 2,
      stem: "Which of the following is NOT usually a task of the accounting function in its work with procurement?",
      options: [
        "Paying suppliers once invoices are approved",
        "Judging whether materials meet the design specification",
        "Comparing purchasing spending with the budget"
      ],
      answer: 1,
      wrong: { 0: "Paying approved supplier invoices is an accounting task.", 2: "Monitoring spending against budget is an accounting task." },
      why: "Whether materials meet the technical specification is judged by procurement with production or engineering. Accounting pays suppliers and reports spending against budget.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-12", o: "c1a", type: "mc", marks: 2, diff: 2,
      stem: "Lukas, a management accountant at Brenna Foods, finds that the price paid for each roll of packaging film last month was 12% above the budgeted price. The quantity used matched the budget. Which function should he ask first to explain the difference?",
      options: ["Procurement", "Production", "Marketing", "Human resources"],
      answer: 0,
      wrong: { 1: "Production answers for how much film is used, and usage matched the budget.", 2: "Marketing does not buy packaging materials.", 3: "Human resources (HR) deals with staff, not material prices." },
      why: "A material price variance is normally the responsibility of procurement, which negotiates with suppliers. A usage variance would be a question for production.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-13", o: "c1a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following show the accounting function supporting the production function?",
      options: [
        "Working out standard costs for each product",
        "Setting the advertising budget",
        "Reporting material and labour variances",
        "Interviewing applicants for factory jobs",
        "Agreeing delivery dates with customers"
      ],
      answer: [0, 2],
      wrong: { 1: "The advertising budget concerns marketing.", 3: "Recruitment is a human resources task.", 4: "Delivery dates are agreed by sales with production planning." },
      why: "Accounting sets standard costs and reports variances against them, so production managers can see where costs differ from plan and act.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-14", o: "c1a", type: "mc", marks: 1, diff: 1,
      stem: "The function that keeps records of employees' pay rates, joining dates and leaving dates, which payroll needs, is ________.\nWhich word(s) correctly complete this sentence?",
      options: ["quality control", "procurement", "human resources"],
      answer: 2,
      wrong: { 0: "Quality control checks products and processes, not staff records.", 1: "Procurement buys goods and services from suppliers." },
      why: "Human resources keeps staff records (contracts, pay rates, starters and leavers); payroll uses them to pay the right people the right amounts.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-15", o: "c1a", type: "match", marks: 1, diff: 1,
      stem: "Does each of the following describe a link between the information technology (IT) function and the accounting function?",
      rows: ["Information technology (IT) maintains the accounting software and controls who can use it", "Information technology (IT) sets the selling prices of the company's products"],
      cols: ["Yes", "No"],
      answer: [0, 1],
      why: "Information technology (IT) runs, supports and secures the accounting systems. Prices are set by marketing with cost information from accounting, not by IT.",
      rev: ['solve', 'fact']
    },

    // c1b: the financial side of production and production planning
    {
      id: "c1b-01", o: "c1b", type: "mc", marks: 1, diff: 1,
      stem: "Direct materials, direct labour and direct expenses added together are called ________.\nWhich words correctly complete this sentence?",
      options: ["production overhead", "prime cost", "total cost"],
      answer: 1,
      wrong: { 0: "Production overheads are the indirect costs, not the direct ones.", 2: "Total cost also includes overheads and non-production costs." },
      why: "Prime cost is the sum of all direct costs: those traced to each unit made.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-02", o: "c1b", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is a fixed cost for a factory over a year?",
      options: ["Rent of the factory building", "Raw materials used", "Packaging for each unit"],
      answer: 0,
      wrong: { 1: "Materials used rise in total with output, so they are variable.", 2: "Packaging per unit rises in total with output, so it is variable." },
      why: "A fixed cost stays the same in total over a range of output. Factory rent is paid whether the factory makes many units or few.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-03", o: "c1b", type: "match", marks: 2, diff: 2,
      stem: "Match each cost to its category of quality cost.",
      rows: [
        "Repairs under warranty for customers",
        "Training staff in a new assembly method",
        "Reworking faulty units found in the factory",
        "Inspecting finished goods before dispatch"
      ],
      cols: ["Prevention", "Appraisal", "Internal failure", "External failure"],
      answer: [3, 0, 2, 1],
      why: "Warranty repairs arise after goods reach the customer (external failure). Training stops defects (prevention). Rework before dispatch is internal failure. Inspection checks quality (appraisal).",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-04", o: "c1b", type: "mc", marks: 2, diff: 2,
      stem: "Okafor Components moves to just-in-time buying, so that materials arrive only when they are needed for production. Which of the following is the most likely financial effect?",
      options: [
        "Lower holding costs, more risk of stoppages",
        "Higher holding costs and more storage space",
        "Fewer deliveries and lower ordering costs",
        "More cash tied up in raw materials held"
      ],
      answer: 0,
      wrong: { 1: "Just-in-time (JIT) keeps inventory low, so holding costs and storage fall.", 2: "Just-in-time (JIT) needs smaller, more frequent deliveries, so ordering activity rises.", 3: "Less inventory means less cash tied up." },
      why: "Just-in-time cuts inventory, so holding costs and tied-up cash fall. With little buffer stock, a late delivery can stop production, so it needs reliable suppliers.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-05", o: "c1b", type: "mr", marks: 1, diff: 1,
      stem: "Which TWO of the following are costs of holding inventory?",
      options: ["Insurance of goods in the warehouse", "Lost sales when an item runs out", "Obsolescence of goods no longer wanted"],
      answer: [0, 2],
      wrong: { 1: "Lost sales are a stockout cost: a cost of holding too little, not of holding inventory." },
      why: "Holding costs include storage, insurance, obsolescence, damage and the cost of cash tied up. Stockout costs arise when inventory runs out.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-06", o: "c1b", type: "mc", marks: 1, diff: 2,
      stem: "Holding more inventory always lowers a business's total inventory costs.\nIs this statement true or false?",
      options: ["True", "False"],
      answer: 1,
      wrong: { 0: "More inventory cuts stockout and ordering costs, but raises holding costs, so the total does not always fall." },
      why: "Inventory costs pull in opposite directions: holding costs rise with stock levels, while ordering and stockout costs fall. Planning seeks the balance, not the most stock.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-07", o: "c1b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the costs of quality true or false?",
      rows: [
        "Prevention costs are spent to stop defects from happening",
        "Scrap found during production is an external failure cost",
        "Spending more on prevention usually increases failure costs",
        "Appraisal costs include testing materials when they arrive"
      ],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "Prevention aims to stop defects, and testing incoming materials is appraisal. Scrap found before goods leave is internal failure, and better prevention usually reduces failure costs.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-08", o: "c1b", type: "mc", marks: 2, diff: 3,
      stem: "Consider these statements about production capacity.\n1 A factory working at full capacity can meet a large extra order only by adding cost, for example overtime or subcontracting.\n2 When capacity is under-used, fixed costs are spread over fewer units, so fixed cost per unit rises.\nWhich of the statements is or are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: the same fixed costs over fewer units raise cost per unit.", 1: "Statement 1 is also correct: with no spare capacity, extra output needs extra resources.", 3: "Both statements are correct." },
      why: "Full capacity leaves no room for extra output without extra cost. Idle capacity still carries its fixed costs, so the cost of each unit made rises.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-09", o: "c1b", type: "mc", marks: 1, diff: 1,
      stem: "A cost that changes in total in direct proportion to the level of output is a ________ cost.\nWhich word correctly completes this sentence?",
      options: ["fixed", "semi-variable", "variable"],
      answer: 2,
      wrong: { 0: "A fixed cost stays the same in total over a range of output.", 1: "A semi-variable cost has a fixed part, so it does not change in direct proportion." },
      why: "A variable cost, such as materials, rises and falls in total with output, while the cost per unit stays the same.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-10", o: "c1b", type: "mc", marks: 2, diff: 2,
      stem: "Hanne runs production at Vestby Joinery. To meet a rush of orders this month she schedules extra hours paid at one and a half times the normal hourly rate. From a financial point of view, which of the following is correct?",
      options: [
        "Fixed costs rise in proportion to the extra hours",
        "The selling price of each unit must rise",
        "The overtime has no effect on unit cost",
        "The labour cost of units made in overtime rises"
      ],
      answer: 3,
      wrong: { 0: "Fixed costs such as rent do not change with the hours worked.", 1: "Prices are set by the market and pricing policy, not automatically by a cost change.", 2: "The overtime premium makes those units dearer to make." },
      why: "An overtime premium raises the labour cost of the units made in those hours. It suits a short peak in demand; a lasting rise may justify more staff or capacity.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-11", o: "c1b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are likely to reduce a manufacturer's inventory holding costs?",
      options: [
        "Ordering smaller quantities more often",
        "Buying a year's supply to win a bulk discount",
        "Selling off slow-moving stock",
        "Moving to a larger warehouse",
        "Raising the level of safety stock"
      ],
      answer: [0, 2],
      wrong: { 1: "A year's supply raises average inventory and its holding costs.", 3: "A larger warehouse adds storage cost and invites more stock.", 4: "More safety stock means more inventory held." },
      why: "Holding costs depend on how much inventory is kept. Smaller, more frequent orders and clearing slow-moving items both lower average inventory.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-12", o: "c1b", type: "mc", marks: 1, diff: 2,
      stem: "When deciding whether to make a component or buy it from a supplier, which cost should be compared with the supplier's price?",
      options: ["The extra cost of making it", "A share of factory rent charged to it", "The price paid for the machines last year"],
      answer: 0,
      wrong: { 1: "Rent is paid either way, so a share of it does not change with the decision.", 2: "Money already spent is a sunk cost and cannot be changed by the decision." },
      why: "Only costs that change because of the decision are relevant. The extra (incremental) cost of making is set against the price of buying.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-13", o: "c1b", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is NOT a production overhead?",
      options: ["Factory supervisors' salaries", "Sales staff commission", "Depreciation of factory machines"],
      answer: 1,
      wrong: { 0: "Supervisors' pay is an indirect cost of the factory, so it is a production overhead.", 2: "Depreciation of factory machines is an indirect production cost." },
      why: "Production overheads are indirect costs of the factory. Sales commission is a selling cost, outside production.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-14", o: "c1b", type: "match", marks: 2, diff: 2,
      stem: "Match each cost of a chair maker to its classification.",
      rows: [
        "Wood used to make each chair",
        "Wages of the staff who assemble the chairs",
        "Salary of the factory supervisor",
        "Royalty paid for each chair made under licence"
      ],
      cols: ["Direct materials", "Direct labour", "Direct expenses", "Production overhead"],
      answer: [0, 1, 3, 2],
      why: "Wood and assembly wages are traced to each chair. A royalty per chair is a direct expense. The supervisor oversees all output, so the salary is an indirect production overhead.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-15", o: "c1b", type: "mc", marks: 2, diff: 1,
      stem: "Amara is the new production planner at Lindqvist Pumps. Her manager tells her that, from a financial point of view, her plans will be judged on one main aim. Which of the following best describes that aim?",
      options: [
        "Make as many units as the plant can",
        "Hold enough inventory never to run out",
        "Meet demand on time at least cost",
        "Reduce the range of products sold"
      ],
      answer: 2,
      wrong: { 0: "Making more than demand builds unsold inventory and its costs.", 1: "Never running out means very high holding costs.", 3: "The product range is a marketing and strategy decision." },
      why: "Production planning schedules output to meet demand when it is needed, using capacity, labour and materials efficiently so that cost is kept down.",
      rev: ['solve', 'fact']
    },

    // c1c: financial issues of marketing; costs and benefits of good service
    {
      id: "c1c-01", o: "c1c", type: "mc", marks: 1, diff: 1,
      stem: "Setting a low price for a new product to win market share quickly is called ________ pricing.\nWhich word correctly completes this sentence?",
      options: ["skimming", "penetration", "premium"],
      answer: 1,
      wrong: { 0: "Skimming starts with a high price.", 2: "Premium pricing keeps a high price to signal quality." },
      why: "Penetration pricing uses a low launch price to attract buyers fast and build share, accepting lower margins at first.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-02", o: "c1c", type: "mc", marks: 1, diff: 1,
      stem: "Setting a price by adding a percentage mark-up to the cost of a product is called ________ pricing.\nWhich word(s) correctly complete this sentence?",
      options: ["cost-plus", "competitive", "penetration"],
      answer: 0,
      wrong: { 1: "Competitive pricing follows rivals' prices, not the firm's own cost.", 2: "Penetration pricing sets a low launch price to win share." },
      why: "Cost-plus pricing starts from the cost of the product and adds a mark-up, so it needs reliable cost information from accounting.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-03", o: "c1c", type: "mc", marks: 2, diff: 2,
      stem: "Selin's company launches a new smart thermostat that no rival can yet copy. It sets a high price at launch, aimed at buyers keen to have the latest product, and plans to lower it as competitors arrive. Which pricing policy is this?",
      options: ["Penetration pricing", "Cost-plus pricing", "Price skimming", "Competitive pricing"],
      answer: 2,
      wrong: { 0: "Penetration starts with a low price to win share.", 1: "Cost-plus starts from cost, not from what early buyers will pay.", 3: "There are no rivals yet to match." },
      why: "Price skimming charges a high launch price while a product is new and unique, then lowers it in steps as rivals enter and demand from keen buyers is used up.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-04", o: "c1c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the financial side of marketing true or false?",
      rows: [
        "The benefits of advertising are often hard to measure in money",
        "A marketing budget sets out planned spending on promotion and market research",
        "Discounts in a sales promotion have no effect on profit margins",
        "Customers who pay the same price always earn the business the same profit"
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Advertising returns are uncertain and spread over time, and the marketing budget plans promotion spending. Discounts cut margins, and customers differ in the cost of serving them.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-05", o: "c1c", type: "mr", marks: 2, diff: 2,
      stem: "Two customers each buy the same value of goods from a wholesaler. Which TWO of the following would make one of them LESS profitable to serve than the other?",
      options: [
        "Many small orders rather than a few large ones",
        "Paying invoices on time",
        "Frequent returns of goods",
        "Ordering standard products held in stock",
        "Collecting its own goods from the warehouse"
      ],
      answer: [0, 2],
      wrong: { 1: "Prompt payment lowers the cost of credit, making the customer more profitable.", 3: "Standard stock items are cheap to supply.", 4: "Self-collection saves delivery cost." },
      why: "Customer profitability depends on the cost to serve. Many small orders raise handling and delivery costs, and returns add handling, checking and refund costs.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-06", o: "c1c", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is a benefit of good customer service?",
      options: ["Lower spending on staff training", "Fewer staff needed in the service team", "More customers who stay and buy again"],
      answer: 2,
      wrong: { 0: "Good service usually needs more training, not less.", 1: "Good service usually needs enough staff to respond quickly, not fewer." },
      why: "Satisfied customers tend to stay and buy again, and keeping customers usually costs less than winning new ones.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-07", o: "c1c", type: "mr", marks: 1, diff: 1,
      stem: "Which TWO of the following are costs of providing good customer service?",
      options: ["Training staff to handle complaints", "Repeat orders from loyal customers", "Systems to track customer queries"],
      answer: [0, 2],
      wrong: { 1: "Repeat orders are a benefit of good service, not a cost." },
      why: "Good service costs money in staff, training and systems. The benefits, such as loyalty and repeat orders, come later.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-08", o: "c1c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements about customer service.\n1 Keeping an existing customer usually costs less than winning a new one.\n2 The costs and benefits of good customer service can be measured exactly before it is provided.\nWhich of the statements is or are correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: benefits such as loyalty and recommendations are uncertain and hard to put a figure on.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: winning new customers needs promotion and selling effort." },
      why: "Retaining customers is usually cheaper than attracting new ones. The costs of service can be estimated, but its benefits come over time and are uncertain.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-09", o: "c1c", type: "mc", marks: 2, diff: 2,
      stem: "Rafael, the finance manager at Dunmore Wholesale, finds that the company's largest customer by sales makes a loss once the costs of its frequent deliveries, special discounts and long credit terms are included. Which technique has Rafael used?",
      options: ["Break-even analysis", "Variance analysis", "Market research", "Customer profitability analysis"],
      answer: 3,
      wrong: { 0: "Break-even analysis finds the sales needed to cover costs, not profit by customer.", 1: "Variance analysis compares actual results with budget.", 2: "Market research studies customers' needs and the market, not their profit." },
      why: "Customer profitability analysis sets each customer's revenue against the costs of serving it, showing that a large customer by sales can be unprofitable.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-10", o: "c1c", type: "mc", marks: 1, diff: 1,
      stem: "Money set aside for advertising, sales promotion and market research is part of the ________ budget.\nWhich word(s) correctly complete this sentence?",
      options: ["capital expenditure", "production", "marketing"],
      answer: 2,
      wrong: { 0: "Capital expenditure is spending on long-term assets such as machines.", 1: "The production budget plans output, not promotion." },
      why: "The marketing budget plans spending on advertising, promotion, market research and selling for the period, agreed with finance.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-11", o: "c1c", type: "match", marks: 2, diff: 2,
      stem: "Match each description to the pricing method it describes.",
      rows: [
        "Low launch price to win share",
        "Cost plus a fixed mark-up",
        "Price set to match rivals' prices",
        "High launch price, lowered over time"
      ],
      cols: ["Competitive", "Skimming", "Penetration", "Cost-plus"],
      answer: [2, 3, 0, 1],
      why: "Penetration starts low to win share; cost-plus adds a mark-up to cost; competitive pricing follows rivals; skimming starts high and comes down as rivals arrive.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-12", o: "c1c", type: "mc", marks: 1, diff: 1,
      stem: "A price discount offered in a sales promotion lowers the margin earned on each unit sold at the discount.\nIs this statement true or false?",
      options: ["True", "False"],
      answer: 0,
      wrong: { 1: "Unless cost falls too, a lower price leaves less profit on each unit; the extra volume must make up for it." },
      why: "Margin is price less cost. A discount cuts the price, so each discounted unit earns less, and finance checks whether the extra sales cover the loss of margin.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-13", o: "c1c", type: "mc", marks: 1, diff: 1,
      stem: "Which of the following is NOT a cost of promotion?",
      options: ["Fees paid to an advertising agency", "Interest received on a bank deposit", "Free samples given to customers"],
      answer: 1,
      wrong: { 0: "Agency fees are a promotion cost.", 2: "Free samples cost money to make and give away, so they are a promotion cost." },
      why: "Interest received is income from investing cash, not a cost of promoting the business. Agency fees and free samples are both promotion spending.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-14", o: "c1c", type: "mc", marks: 2, diff: 2,
      stem: "Ingrid manages Fellside Hotels. Guests complain about long queues at check-in, and she is thinking of hiring two more receptionists. Which of the following is a benefit she should weigh against the extra wages?",
      options: [
        "Lower spending on staff training",
        "Fewer rooms to clean each day",
        "More repeat bookings and referrals",
        "A cut in the rent the hotel pays each year"
      ],
      answer: 2,
      wrong: { 0: "More staff usually means more training, not less.", 1: "Faster check-in does not reduce the number of rooms.", 3: "Staffing levels do not change the rent." },
      why: "Better service makes guests more likely to return and recommend the hotel. These benefits are set against the cost of the extra staff.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-15", o: "c1c", type: "match", marks: 2, diff: 2,
      stem: "Is each of the following a cost of providing good customer service?",
      rows: [
        "Wages of extra helpline staff",
        "Repeat purchases by satisfied customers",
        "Training staff to handle complaints well",
        "Software to log and track complaints"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 0],
      why: "Helpline staff, complaint-handling training and complaint systems all cost money to provide. Repeat purchases are a benefit that good service brings, not a cost.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-16", o: "c1c", type: "mc", marks: 2, diff: 2,
      stem: "Dev, the sales director of Harrowgate Tiles, wants to offer trade customers 60 days to pay instead of 30, expecting more orders. The finance director agrees to study it. Which cost of the plan is she most likely to stress?",
      options: [
        "A rise in the cost of raw materials",
        "A longer inventory holding period",
        "Higher wages for the sales team",
        "More cash tied up in receivables"
      ],
      answer: 3,
      wrong: { 0: "Credit terms to customers do not change what suppliers charge.", 1: "Credit terms affect when customers pay, not how long inventory is held.", 2: "Credit terms do not change sales staff pay." },
      why: "Longer credit doubles the time customers take to pay, so receivables, their financing cost and the risk of bad debts rise. Finance weighs these against the profit on extra orders.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1a-16", o: "c1a", type: "mc", marks: 2, diff: 2,
      stem: "Marketing at Ardley Ovens plans a spring promotion expected to double sales of one model for six weeks. Production can meet the demand only by building up inventory from January, and the treasurer warns that the overdraft is already close to its limit in February. Each of the three managers wants next year's plan written their own way.\nWhat is the accounting function's main part in settling this?",
      options: [
        "Deciding alone whether the promotion goes ahead",
        "Leaving production and marketing to agree it",
        "Replacing marketing's sales forecast with its own",
        "Coordinating a budget that shows the cash effect"
      ],
      answer: 3,
      wrong: { 0: "Budgets are prepared with the functions; accounting coordinates and checks the figures, it does not decide for them.", 1: "The three aims conflict, so someone must bring the figures together; leaving it to two of them ignores the cash problem.", 2: "Marketing knows the market and sets the sales forecast; accounting checks it rather than replacing it." },
      why: "Production, marketing and finance pull apart. Accounting coordinates a budget built with each function and shows what the inventory build-up does to cash, so the conflict is settled on the figures.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-16", o: "c1b", type: "mc", marks: 2, diff: 2,
      stem: "At Pemberton Glassware, about 4% of vases crack in the kiln and are smashed before packing. Last year customers also returned 900 vases that broke within a month, and two large stores stopped stocking the range. The operations director now proposes spending $40,000 on training kiln staff and redesigning the cooling process.\nWhich cost of quality is the director's proposed spending?",
      options: ["Internal failure", "Appraisal", "Prevention", "External failure"],
      answer: 2,
      wrong: { 0: "Internal failure is the cost of the vases smashed before packing, not the spending to stop it.", 1: "Appraisal is inspection and testing; training and redesign stop faults rather than find them.", 3: "External failure is the cost of returns and lost stores, which the spending aims to reduce." },
      why: "Training and better design are spent before production to stop faults happening: prevention costs. The cracked vases are internal failure and the returns and lost customers are external failure.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1b-17", o: "c1b", type: "mc", marks: 2, diff: 3,
      stem: "Tarrant Valves can make a rubber seal for $9 a unit of extra materials and labour. Its costing system also charges each seal $4 of factory rent, which will be paid whatever the company decides. A supplier offers the same seal for $11 a unit, and the factory has spare capacity to make it.\nOn cost alone, what should Tarrant do?",
      options: [
        "Buy, saving $2 a seal",
        "Make, saving $2 a seal",
        "Make, saving $4 a seal",
        "Buy, avoiding $4 of rent"
      ],
      answer: 1,
      steps: [
        "Relevant cost of making: the extra $9 a unit; the rent is paid either way, so it is not relevant.",
        "Cost of buying: $11 a unit.",
        "Making saves $11 - $9 = $2 a seal."
      ],
      wrong: { 0: "This compares $13 (including the rent) with $11; the rent does not change with the decision.", 2: "The $4 is the rent charge, not the difference between making and buying.", 3: "The rent is paid whatever Tarrant decides, so buying does not avoid it." },
      why: "In make-or-buy, compare the supplier's price with the extra cost of making. The rent is paid either way, so making at $9 against buying at $11 saves $2 a seal.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-17", o: "c1c", type: "mc", marks: 2, diff: 2,
      stem: "Fenwold Audio is launching wireless earbuds into a crowded market where five rivals sell similar models at about $60. It sets a price of $39 for the first year, accepting a thin margin, so that it wins buyers quickly and builds sales volume. It plans to raise the price once it has a large base of customers.\nWhich pricing method is Fenwold using?",
      options: ["Skimming", "Competitive", "Cost-plus", "Penetration"],
      answer: 3,
      wrong: { 0: "Skimming starts high and lowers the price as rivals arrive, the reverse of Fenwold's plan.", 1: "Competitive pricing matches rivals' $60; Fenwold prices well below them.", 2: "Cost-plus adds a mark-up to cost; Fenwold's price is set to win market share." },
      why: "Penetration pricing sets a low launch price to win market share quickly, accepting a thin margin at first and raising the price later.",
      rev: ['solve', 'fact']
    },
    {
      id: "c1c-18", o: "c1c", type: "mr", marks: 2, diff: 3,
      stem: "Ballard Foods' largest customer by sales is a chain of convenience stores. It orders small quantities every day for delivery to 40 separate shops and receives a 12% discount on list prices. Like Ballard's other customers, it pays within 30 days and returns very few goods. Customer profitability analysis shows that the chain makes a loss.\nWhich TWO features of this customer most explain the loss?",
      options: [
        "Its 30-day payment terms",
        "Daily deliveries of small orders",
        "Its high total sales value",
        "The 12% discount on its prices"
      ],
      answer: [1, 3],
      wrong: { 0: "Every customer pays within 30 days, so the credit terms do not set this one apart.", 2: "High sales raise revenue; the loss comes from the cost of serving it." },
      why: "Customer profitability analysis sets revenue against the cost of serving each customer. Many small deliveries and a large discount raise those costs, so a big customer by sales can make a loss.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-c1-01", area: "c", o: ["c1a", "c1b"],
      scenario: "Ashgrove Bikes Ltd assembles bicycles from frames bought in from one supplier. The production manager wants to start holding three months of frames, instead of two weeks, so that the line never stops for lack of them. The finance director is worried about the effect on cash. Separately, 4% of bikes sold are coming back under warranty with faulty welds. The quality team proposes training the welders, checking every frame when it arrives, and scrapping any frame that fails the factory's own weld test.",
      items: [
        {
          id: "mtq-c1-01-1", type: "match", marks: 2, diff: 2,
          stem: "Match each cost at Ashgrove to its category of quality cost.",
          rows: [
            "Repairing bikes returned under warranty",
            "Training the welders",
            "Checking every frame on arrival",
            "Scrapping frames that fail the factory weld test"
          ],
          cols: ["Prevention", "Appraisal", "Internal failure", "External failure"],
          answer: [3, 0, 1, 2],
          why: "Warranty repairs arise after sale (external failure). Training stops defects (prevention). Checking incoming frames is appraisal. Scrap found inside the factory is internal failure.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c1-01-2", type: "mr", marks: 2, diff: 2,
          stem: "If the production manager's plan to hold three months of frames goes ahead, which TWO of the following costs are likely to rise?",
          options: [
            "Insurance of the frames held",
            "Cost of stoppages from frame shortages",
            "Storage space for frames",
            "Cost of placing frequent orders",
            "Warranty repairs for faulty welds"
          ],
          answer: [0, 2],
          wrong: { 1: "More frames in stock makes shortages less likely, so stockout costs fall.", 3: "Larger stock means fewer, bigger orders, so ordering costs fall.", 4: "Holding more frames does nothing to the quality of the welds." },
          why: "Holding more inventory raises holding costs (insurance, storage, cash tied up), while stockout and ordering costs fall. The finance director weighs these against each other.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-c1-02", area: "c", o: ["c1a", "c1c"],
      scenario: "Marlow and Finch sells kitchenware to shops and to the public. The marketing director, Rosa Lind, proposes three things for next year: launching a new premium knife range at a high price that will be cut once rivals copy it; giving trade customers 60 days to pay instead of 30; and offering free next-day delivery on every order, however small. The finance manager, Ben Okoye, has asked for time to study the plan and is also running a customer profitability analysis of the company's trade customers.",
      items: [
        {
          id: "mtq-c1-02-1", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Rosa's proposals true or false?",
          rows: [
            "The plan for the premium knife range is price skimming",
            "Giving trade customers 60 days to pay will increase receivables",
            "Free next-day delivery will make customers who place small orders more profitable",
            "Ben should give the marketing team cost information for the new knife range"
          ],
          cols: ["True", "False"],
          answer: [0, 0, 1, 0],
          why: "A high launch price cut as rivals arrive is skimming. Longer credit raises receivables. Free delivery adds cost to small orders, lowering their profit. Accounting supplies product costs for pricing.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-c1-02-2", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO of the following would reduce the profit Ben's analysis shows for a trade customer?",
          options: [
            "Delivery costs for its orders",
            "Special discounts it was given",
            "Sales revenue from its orders",
            "Dividends paid to shareholders",
            "Interest received on cash at the bank",
            "A rise in the company's share price"
          ],
          answer: [0, 1],
          wrong: { 2: "Sales revenue increases the customer's profit.", 3: "Dividends are paid out of profit to owners; they are not a cost of serving a customer.", 4: "Interest received is income and is not tied to any customer.", 5: "The share price is not a cost of serving any customer." },
          why: "Customer profitability analysis deducts the costs of serving each customer, such as deliveries and discounts, from the revenue it brings.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ]
};
