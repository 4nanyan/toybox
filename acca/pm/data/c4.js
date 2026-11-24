// ACCA PM part C4: Pricing decisions. Original content (see acca/tools/FORMAT.md).
(window.ACCA_PM_DATA = window.ACCA_PM_DATA || {}).c4 = {
  lessons: {
    c4a: {
      cap: "What drives price",
      tldr: "Price is shaped by demand, costs, rivals and market structure, and by quality, life cycle stage, incomes, inflation and the law.",
      icon: "target",
      points: [
        { h: "Demand and elasticity", t: "How strongly buyers react to a price change sets how far price can move. With **inelastic** demand a price rise lifts revenue; with **elastic** demand it loses more sales than it gains." },
        { h: "Costs", t: "Over time price must cover **full cost** and give a profit. In the short run a price above **variable cost** still adds contribution, so costs set the floor, not the price." },
        { h: "Competitors", t: "Rivals' prices, likely reactions and the number of **close substitutes** limit what can be charged. A firm that leads on price invites a response it must be ready for." },
        { h: "Market structure", t: "In **perfect competition** firms take the market price; in **monopolistic competition** branding gives some control; in an **oligopoly** a few firms watch each other; a **monopoly** sets price itself, within demand." },
        { h: "Product and life cycle", t: "Quality, brand and image support a higher price. A new product with no rivals can be priced high; in **maturity** and **decline** competition pushes prices down." },
        { h: "The wider setting", t: "Customers' **incomes**, **inflation**, prices of **complements** and substitutes, exchange rates, suppliers' costs and what intermediaries need all shape price, as do the firm's own **objectives**." },
        { h: "Law and ethics", t: "Competition law bans price fixing and some predatory pricing; regulators cap some prices. A price that exploits customers can harm reputation even when it is legal." }
      ],
      visual: {
        kind: "compare", title: "Market structure and price",
        cols: ["Sellers", "Control over price"],
        rows: [
          { h: "Perfect competition", cells: ["Many, identical products", "None: takes the market price"] },
          { h: "Monopolistic competition", cells: ["Many, products differ by brand", "Some, through differentiation"] },
          { h: "Oligopoly", cells: ["A few large firms", "Limited: rivals react, prices stick"] },
          { h: "Monopoly", cells: ["One firm", "High, limited only by demand"] }
        ]
      },
      terms: [
        { t: "Price elasticity of demand", d: "How much the quantity demanded changes, in percentage terms, when the price changes." },
        { t: "Perfect competition", d: "A market of many sellers of identical products, in which no seller can influence the price." },
        { t: "Monopolistic competition", d: "A market of many sellers whose products differ, for example by brand, giving each some control over its price." },
        { t: "Oligopoly", d: "A market dominated by a few large sellers, each of which must allow for its rivals' reactions." },
        { t: "Monopoly", d: "A market with a single seller, which can set its price subject only to demand and regulation." },
        { t: "Complementary product", d: "A product bought together with another, so that the price of one affects demand for the other." }
      ],
      traps: [
        { wrong: "Price is simply cost plus a profit.", right: "Cost sets a floor; demand, competitors and the market decide what customers will actually pay." },
        { wrong: "A monopoly can charge any price it likes.", right: "It still faces a demand curve: a higher price means fewer sales, and regulators may step in." },
        { wrong: "Inflation only matters to costs.", right: "It also changes what customers can afford and the prices rivals charge, so it shapes price too." },
        { wrong: "Competitors' prices matter only in perfect competition.", right: "They matter in every structure but a monopoly; in an oligopoly they matter most of all." }
      ],
      check: {
        q: "A firm is one of many selling an identical commodity. How much control does it have over its price?",
        options: ["Full control", "Some control through branding", "None: it takes the market price"],
        answer: 2,
        why: "In perfect competition products are identical and sellers many, so each firm must accept the market price."
      }
    },
    c4b: {
      cap: "Price elasticity",
      tldr: "Price elasticity of demand compares the percentage change in quantity with the percentage change in price; above 1 demand is elastic.",
      icon: "chart",
      points: [
        { h: "The formula", t: "**PED = % change in quantity demanded ÷ % change in price.** It is negative for normal goods; the exam reads it ignoring the minus sign. Base each change on the original figure unless told otherwise." },
        { h: "Elastic demand", t: "**PED above 1**: quantity changes by a larger percentage than price. A price **cut raises** total revenue; a price rise lowers it." },
        { h: "Inelastic demand", t: "**PED below 1**: quantity changes by a smaller percentage than price. A price **rise raises** total revenue; a cut lowers it." },
        { h: "The extremes", t: "**PED = 1** (unit elastic): revenue is unchanged by a small price change. **PED = 0**: perfectly inelastic, a vertical demand curve. **Infinite** PED: perfectly elastic, a horizontal curve." },
        { h: "What makes demand elastic", t: "Many close **substitutes**, a large share of income, a luxury rather than a necessity, and a **long** time to react. Habit, brand loyalty and necessity make demand inelastic." },
        { h: "It varies along the line", t: "On a straight-line demand curve PED is **high at high prices** and low at low prices; it equals 1 at the midpoint, where total revenue is greatest." },
        { h: "Using it", t: "PED tells a manager whether a price change will raise or lower revenue, and helps forecast volume. It is an estimate from past data and may not hold for a large change." }
      ],
      visual: {
        kind: "curve", title: "Elastic and inelastic demand",
        x: "Quantity", y: "Price",
        lines: [{ label: "Elastic: flat", shape: "flatdown" }, { label: "Inelastic: steep", shape: "steepdown" }],
        note: "The flatter the curve, the more quantity reacts to a change in price."
      },
      terms: [
        { t: "Elastic demand", d: "Demand whose quantity changes by a larger percentage than the price, so PED is above 1." },
        { t: "Inelastic demand", d: "Demand whose quantity changes by a smaller percentage than the price, so PED is below 1." },
        { t: "Unit elastic demand", d: "Demand with a PED of exactly 1, so total revenue does not change with a small change in price." },
        { t: "Perfectly inelastic demand", d: "Demand that does not change at all when the price changes: a PED of 0." },
        { t: "Total revenue", d: "Price multiplied by the quantity sold." }
      ],
      example: {
        scenario: "Corrabel Ltd sells 20,000 jars a month at $8. It raises the price to $8.80 and sales fall to 18,400 jars.",
        steps: [
          "% change in price = (8.80 - 8.00) ÷ 8.00 = 10%.",
          "% change in quantity = (18,400 - 20,000) ÷ 20,000 = -8%.",
          "PED = 8% ÷ 10% = 0.8, ignoring the sign.",
          "PED is below 1, so demand is inelastic.",
          "Revenue before = 20,000 x $8 = $160,000; after = 18,400 x $8.80 = $161,920."
        ],
        answer: "Demand is inelastic (PED 0.8), so the price rise lifted revenue by $1,920."
      },
      traps: [
        { wrong: "PED = % change in price ÷ % change in quantity.", right: "Quantity goes on top: PED = % change in quantity ÷ % change in price." },
        { wrong: "Elastic demand means raise the price.", right: "With elastic demand a price rise loses revenue; cutting the price raises it." },
        { wrong: "A straight-line demand curve has the same PED all along it.", right: "Its slope is constant, but PED falls as price falls, from elastic at the top to inelastic at the bottom." },
        { wrong: "Higher revenue means higher profit.", right: "Selling more also costs more; profit depends on costs as well as revenue." }
      ],
      check: {
        q: "Demand for a product has a PED of 0.3. What will a small price rise do to total revenue?",
        options: ["Raise it", "Lower it", "Leave it unchanged"],
        answer: 0,
        why: "Demand is inelastic, so quantity falls by a smaller percentage than price rises, and revenue goes up."
      }
    },
    c4c: {
      cap: "The demand equation",
      tldr: "A straight-line demand curve is P = a - bQ: b is the change in price over the change in quantity, a the price at which nobody buys.",
      icon: "growth",
      points: [
        { h: "The equation", t: "**P = a - bQ**, where P is price and Q quantity demanded. It is on the exam's formulae sheet, with **MR = a - 2bQ**." },
        { h: "Finding b", t: "**b = change in price ÷ change in quantity**, read as a positive number. If each $2 rise cuts sales by 100 units, b = 2 ÷ 100 = 0.02." },
        { h: "Finding a", t: "a is the price at which demand would be **zero**. Put a known price and quantity into P = a - bQ: **a = P + bQ**." },
        { h: "Using the equation", t: "For a price, put in Q: P = a - bQ. For a quantity, rearrange: **Q = (a - P) ÷ b**." },
        { h: "Marginal revenue", t: "**MR = a - 2bQ**: the same intercept, twice the slope. Each extra unit sold means a lower price on every unit, so MR falls faster than price." },
        { h: "The cost equation", t: "**Total cost = fixed costs + variable cost per unit x Q.** The variable cost per unit is the **marginal cost** when it does not change with volume." },
        { h: "Volume discounts", t: "A discount changes the cost per unit at a volume. Read whether it applies to **all units** once a level is passed, or only to the units **above** it; the costs differ." }
      ],
      visual: {
        kind: "curve", title: "Demand and marginal revenue",
        x: "Quantity (Q)", y: "Price (P)",
        lines: [{ label: "Demand: P = a - bQ", shape: "down" }, { label: "MR = a - 2bQ", shape: "mrdown" }],
        note: "Both start at a; MR falls twice as fast and reaches zero at half the quantity."
      },
      terms: [
        { t: "Demand curve", d: "A line showing the quantity customers will buy at each price." },
        { t: "Marginal revenue", d: "The extra revenue from selling one more unit." },
        { t: "Marginal cost", d: "The extra cost of making and selling one more unit." },
        { t: "Volume discount", d: "A lower price per unit offered for buying a larger quantity." }
      ],
      example: {
        scenario: "Pelterby Ltd sells 4,000 lamps a year at $60. Research shows that every $5 rise in price would cut demand by 250 lamps, and every $5 cut would raise it by 250.",
        steps: [
          "b = change in price ÷ change in quantity = 5 ÷ 250 = 0.02.",
          "a = P + bQ = 60 + 0.02 x 4,000 = 60 + 80 = $140.",
          "Demand equation: P = 140 - 0.02Q.",
          "Marginal revenue: MR = 140 - 0.04Q.",
          "Check: at Q = 4,000, P = 140 - 80 = $60, the current price."
        ],
        answer: "P = 140 - 0.02Q and MR = 140 - 0.04Q."
      },
      traps: [
        { wrong: "b = change in quantity ÷ change in price.", right: "b is the price change per unit of quantity: change in price ÷ change in quantity." },
        { wrong: "a is today's price.", right: "a is the price at which demand falls to zero: today's price plus b x today's quantity." },
        { wrong: "MR = a - bQ, the same as price.", right: "MR = a - 2bQ: it falls twice as fast as price." },
        { wrong: "A volume discount always applies to every unit.", right: "Read the terms: some apply to all units once a level is reached, others only to the extra units." }
      ],
      check: {
        q: "Each $1 rise in price cuts demand by 500 units. What is b in P = a - bQ?",
        options: ["500", "0.002", "0.5"],
        answer: 1,
        why: "b = change in price ÷ change in quantity = 1 ÷ 500 = 0.002."
      }
    },
    c4d: {
      cap: "The best price",
      tldr: "Profit is greatest where marginal revenue equals marginal cost; set MR = a - 2bQ equal to MC, solve for Q, then find P from demand.",
      icon: "target",
      points: [
        { h: "The rule", t: "Keep selling while an extra unit adds more revenue than cost. Profit is greatest where **MR = MC**: beyond that point each unit costs more than it brings in." },
        { h: "With algebra", t: "Set **a - 2bQ = MC** and solve for Q. Then put Q into the **demand** equation, P = a - bQ, to find the price. Never take the price from the MR line." },
        { h: "From a table", t: "Work out profit (or contribution) at each price and pick the highest; or compare MR and MC band by band and stop where **MR falls below MC**." },
        { h: "Fixed costs", t: "Fixed costs do not change MR or MC, so they do **not** change the best price or quantity; they only change the profit earned there." },
        { h: "A change in cost", t: "With linear demand and constant MC, the best price is **(a + MC) ÷ 2**, so only **half** of a rise in unit cost is passed on in the price." },
        { h: "Changing MC", t: "If MC changes with volume, for example with a discount, solve MR = MC in each range and keep only answers that fall **inside** their range; compare their profits." },
        { h: "Limits", t: "Firms rarely know their demand curve or MC exactly; demand depends on more than price; rivals react; and firms may aim for share or revenue, not maximum profit." }
      ],
      visual: {
        kind: "curve", title: "Where profit is greatest",
        x: "Quantity", y: "$ per unit",
        lines: [{ label: "Demand (price)", shape: "down" }, { label: "Marginal revenue", shape: "mrdown" }, { label: "Marginal cost", shape: "flat" }],
        note: "Read Q where MR meets MC, then go up to the demand line for the price."
      },
      terms: [
        { t: "Profit-maximising price", d: "The price at which marginal revenue equals marginal cost, so profit cannot be raised by selling more or fewer units." },
        { t: "Revenue-maximising price", d: "The price at which total revenue is greatest, where marginal revenue is zero." },
        { t: "Contribution", d: "Sales revenue less variable costs." }
      ],
      example: {
        scenario: "Pelterby Ltd's demand is P = 140 - 0.02Q. Each lamp has a variable cost of $40, and fixed costs are $90,000 a year.",
        steps: [
          "MR = 140 - 0.04Q. MC = $40.",
          "Set MR = MC: 140 - 0.04Q = 40, so 0.04Q = 100 and Q = 2,500 lamps.",
          "Price from the demand equation: P = 140 - 0.02 x 2,500 = 140 - 50 = $90.",
          "Contribution = (90 - 40) x 2,500 = $125,000.",
          "Profit = 125,000 - 90,000 = $35,000."
        ],
        answer: "Pelterby should charge $90 and sell 2,500 lamps, for a profit of $35,000."
      },
      traps: [
        { wrong: "Set price equal to marginal cost.", right: "Profit is greatest where marginal revenue, not price, equals marginal cost." },
        { wrong: "Read the price off the MR line.", right: "Find Q from MR = MC, then the price from the demand equation." },
        { wrong: "Higher fixed costs mean a higher best price.", right: "Fixed costs do not affect MR or MC, so the best price and quantity stay the same." },
        { wrong: "Maximum revenue is maximum profit.", right: "Revenue peaks where MR = 0; with costs, profit peaks at a lower quantity and a higher price." }
      ],
      check: {
        q: "At the current output, marginal revenue is $18 and marginal cost is $12. To raise profit, the firm should:",
        options: ["Sell more units", "Sell fewer units", "Keep output the same"],
        answer: 0,
        why: "An extra unit adds $18 of revenue for $12 of cost, so selling more raises profit until MR falls to MC."
      }
    },
    c4e: {
      cap: "Selling more",
      tldr: "Judge a plan to make and sell more on its extra revenue less its extra costs, then weigh capacity, customers, quality and risk.",
      icon: "growth",
      points: [
        { h: "Incremental analysis", t: "Compare only what **changes**: the extra revenue and the extra costs of the higher volume. If incremental revenue exceeds incremental cost, profit rises." },
        { h: "Lower prices", t: "If more is sold only at a lower price, the lower price usually applies to **every** unit, so the revenue lost on existing sales counts against the extra units." },
        { h: "Costs that step up", t: "Volume may need an extra machine, supervisor or shift: a **stepped fixed cost**. Count it in full when the extra output needs it; a part-used step can still pay off later." },
        { h: "Costs that change rate", t: "Overtime premiums, a dearer second supplier or a volume discount change the cost of the extra units; spare capacity already paid for costs nothing extra." },
        { h: "Not relevant", t: "Sunk and **committed** costs, depreciation of existing assets and **reallocated** overheads do not change, so are ignored. But extra wear that brings forward a machine's replacement is a real cost of the output." },
        { h: "Other factors", t: "Can the market take the volume? Will existing customers demand the lower price? Will quality, staff or machines suffer? Is the extra demand lasting or one-off?" }
      ],
      visual: {
        kind: "compare", title: "Relevant to a plan to sell more",
        cols: ["Changes with the plan?", "Counted?"],
        rows: [
          { h: "Extra sales revenue", cells: ["Yes", "Yes"] },
          { h: "Lower price on existing units", cells: ["Yes, revenue lost", "Yes"] },
          { h: "Variable costs of extra units", cells: ["Yes", "Yes"] },
          { h: "New supervisor for the extra shift", cells: ["Yes", "Yes"] },
          { h: "Head office costs reapportioned", cells: ["No", "No"] },
          { h: "Depreciation of existing machines", cells: ["No", "No"] }
        ]
      },
      terms: [
        { t: "Incremental cost", d: "The extra cost that arises because a decision is taken." },
        { t: "Incremental revenue", d: "The extra revenue that arises because a decision is taken." },
        { t: "Stepped fixed cost", d: "A cost that stays the same over a range of activity, then jumps to a new level." },
        { t: "Sunk cost", d: "A cost already spent or committed, which no decision now can change." }
      ],
      example: {
        scenario: "Hollinbrook Ltd sells 20,000 units at $30 (variable cost $18). A night shift would let it sell 5,000 more units a year at $30. The shift needs a supervisor at $22,000 a year and a premium of $3 a unit on labour. Head office would recharge $8,000 more of its existing costs to the factory.",
        steps: [
          "Extra contribution before the premium = 5,000 x (30 - 18) = $60,000.",
          "Shift premium = 5,000 x $3 = $15,000.",
          "Supervisor = $22,000, a new cost caused by the shift.",
          "The head office recharge is a reallocation of existing costs: ignore it.",
          "Incremental profit = 60,000 - 15,000 - 22,000 = $23,000."
        ],
        answer: "The shift adds $23,000 a year, if the extra 5,000 units can really be sold at $30."
      },
      traps: [
        { wrong: "Count a share of fixed overheads against the extra units.", right: "Only fixed costs the plan causes count; reallocated overheads do not change." },
        { wrong: "Only the extra units feel a price cut.", right: "A lower price usually applies to all units sold, so lost revenue on existing sales counts." },
        { wrong: "Spare labour hours cost the wage rate.", right: "If staff are paid anyway, using spare hours adds no cost." },
        { wrong: "A positive figure settles the decision.", right: "Market size, customer reaction, quality and capacity strain must be weighed too." }
      ],
      check: {
        q: "Which cost is relevant to a decision to run an extra production shift?",
        options: ["Depreciation of the existing machines", "The wages of the extra shift staff", "Rent of the factory, paid already"],
        answer: 1,
        why: "Only the shift wages arise because of the decision; depreciation and rent are not changed by it."
      }
    },
    c4f: {
      cap: "Pricing strategies",
      tldr: "Prices may be set on cost, or to suit the market: skimming, penetration, product lines and complements, discounts and price discrimination.",
      icon: "layers",
      points: [
        { h: "Cost-plus pricing", t: "Add a mark-up to a cost: **full cost-plus** covers all costs; **marginal cost-plus** adds a mark-up to variable cost. Simple and easy to justify, but it ignores demand and rivals." },
        { h: "Skimming", t: "Launch at a **high** price to early buyers who will pay most, then lower it. Suits a new, protected or prestige product with inelastic early demand, and recovers development costs fast." },
        { h: "Penetration", t: "Launch at a **low** price to win share quickly. Suits elastic demand, economies of scale, and keeping rivals out; it may lock in a low-price image." },
        { h: "Product lines and complements", t: "**Complementary** products may be priced together: a cheap printer with dear ink (captive pricing). Across a **product line**, prices are set for the line's total profit, not item by item." },
        { h: "Volume discounts", t: "A lower price for larger orders raises volume, rewards big customers and cuts handling costs per unit, but lowers the margin on those sales." },
        { h: "Price discrimination", t: "Different prices for the same product to different markets: by age, time, place or product version. It needs separate markets, different elasticities and **no resale** between them." },
        { h: "Relevant cost pricing", t: "For a one-off order the **minimum price** is the relevant cost: the extra cash costs plus any opportunity cost. Below it, accepting the work makes the firm worse off." },
        { h: "Who uses cost-plus", t: "**Full cost-plus** suits **retailers** and others with thousands of lines: researching demand for each is too costly, so a standard mark-up on full cost is quick and, at budgeted volume, covers all costs." }
      ],
      visual: {
        kind: "compare", title: "Skimming or penetration?",
        cols: ["Skimming", "Penetration"],
        rows: [
          { h: "Launch price", cells: ["High, lowered later", "Low, to win share"] },
          { h: "Demand", cells: ["Inelastic among early buyers", "Elastic"] },
          { h: "Competition", cells: ["Few rivals, protected product", "Rivals able to enter quickly"] },
          { h: "Costs", cells: ["Recover development costs fast", "Economies of scale from volume"] },
          { h: "Risk", cells: ["Draws rivals in", "Low-price image, slow payback"] }
        ]
      },
      terms: [
        { t: "Full cost-plus pricing", d: "Setting price by adding a mark-up to the full cost of a unit, fixed overheads included." },
        { t: "Marginal cost-plus pricing", d: "Setting price by adding a mark-up to the variable cost of a unit." },
        { t: "Price skimming", d: "Launching a product at a high price and lowering it as the market develops." },
        { t: "Penetration pricing", d: "Launching a product at a low price to gain a large market share quickly." },
        { t: "Price discrimination", d: "Charging different prices to different groups of customers for the same product." },
        { t: "Captive product pricing", d: "Pricing a main product low and the items that must be used with it high." }
      ],
      traps: [
        { wrong: "Penetration pricing suits inelastic demand.", right: "It needs elastic demand, so that a low price wins much more volume." },
        { wrong: "Price discrimination works in any market.", right: "The markets must be kept apart, with different elasticities and no resale between them." },
        { wrong: "Cost-plus pricing finds the best price.", right: "It ignores demand and competitors, so the price may be too high to sell or too low to earn the most." },
        { wrong: "The minimum price includes a share of fixed overheads.", right: "Only relevant costs, the extra cash flows and opportunity costs, set the minimum price." }
      ],
      check: {
        q: "A firm launches a new games console at a high price, planning to cut it once early buyers have bought. Which strategy is this?",
        options: ["Penetration pricing", "Price skimming", "Marginal cost-plus pricing"],
        answer: 1,
        why: "Starting high to reach the buyers who will pay most, then lowering the price, is skimming."
      }
    },
    c4g: {
      cap: "Cost-plus prices",
      tldr: "Cost-plus adds a mark-up to full or variable cost; a margin is a share of price; relevant cost gives the lowest acceptable price.",
      icon: "coins",
      points: [
        { h: "Mark-up", t: "A **mark-up** is a percentage of **cost**: price = cost x (1 + mark-up). A cost of $40 with a 25% mark-up gives $50." },
        { h: "Margin", t: "A **margin** is a percentage of **price**: price = cost ÷ (1 - margin). A cost of $40 with a 20% margin gives $50, the same price as a 25% mark-up." },
        { h: "Full cost", t: "Full cost per unit = variable cost + fixed overhead absorbed at the budgeted rate. If actual volume differs from budget, fixed costs per unit change and the price may not cover them." },
        { h: "Marginal cost", t: "**Marginal cost-plus** marks up variable cost. The mark-up is larger, because it must cover fixed costs and profit." },
        { h: "Target return", t: "For a return on capital, price = (total cost + target % x capital employed) ÷ units." },
        { h: "Relevant cost pricing", t: "The **minimum price** for one-off work = the relevant costs: extra cash costs, plus **opportunity costs** of scarce resources. Sunk, committed and absorbed fixed costs are left out." },
        { h: "Relevant costs of inputs", t: "Material in regular use: **replacement cost**. Material with no other use: its **scrap** value (or disposal cost saved). Idle labour paid anyway: nil. Scarce labour: wage plus the contribution lost." }
      ],
      visual: {
        kind: "compare", title: "Three ways to a cost-based price",
        cols: ["Base", "Covers"],
        rows: [
          { h: "Full cost-plus", cells: ["Variable cost + absorbed fixed cost", "All costs, if volume is as budgeted"] },
          { h: "Marginal cost-plus", cells: ["Variable cost only", "Mark-up must cover fixed costs"] },
          { h: "Relevant cost (minimum)", cells: ["Extra cash costs + opportunity costs", "Nothing beyond breaking even on the order"] }
        ]
      },
      terms: [
        { t: "Mark-up", d: "Profit expressed as a percentage of cost." },
        { t: "Margin", d: "Profit expressed as a percentage of selling price." },
        { t: "Minimum price", d: "The lowest price at which an order leaves the business no worse off: the relevant cost of the order." },
        { t: "Opportunity cost", d: "The benefit given up by using a resource in one way instead of its next best use." },
        { t: "Replacement cost", d: "What it would cost now to buy an item again." }
      ],
      example: {
        scenario: "Strathvane Ltd is asked to quote for a one-off job. It needs 100 kg of material X, in inventory, bought for $5 a kg and used regularly (now $6 a kg); 50 kg of material Y, in inventory with no other use, scrap value $1 a kg; 30 hours of skilled labour at $20 an hour, fully employed making a product that earns $12 contribution an hour after labour; and absorbed fixed overhead of $300.",
        steps: [
          "Material X is in regular use, so it must be replaced: 100 x $6 = $600.",
          "Material Y has no other use, so the cost is the scrap value forgone: 50 x $1 = $50.",
          "Skilled labour is scarce: wage plus contribution lost = 30 x (20 + 12) = $960.",
          "Fixed overhead is absorbed, not extra: $0.",
          "Minimum price = 600 + 50 + 960 = $1,610."
        ],
        answer: "Strathvane should quote no less than $1,610; anything above adds to profit."
      },
      traps: [
        { wrong: "A 25% mark-up is the same as a 25% margin.", right: "A mark-up is on cost, a margin on price: cost $40 gives $50 at a 25% mark-up and $53.33 at a 25% margin." },
        { wrong: "Material in inventory costs what was paid for it.", right: "Historical cost is sunk; use replacement cost if it is used regularly, or the scrap value if not." },
        { wrong: "Scarce labour costs its wage only.", right: "Add the contribution lost on the work it is taken from." },
        { wrong: "The minimum price should be the price quoted.", right: "It is a floor: the quote can be higher, depending on the customer and competition." }
      ],
      check: {
        q: "A unit costs $80. What is the price with a 25% mark-up on cost?",
        options: ["$100", "$106.67", "$105"],
        answer: 0,
        why: "Price = 80 x 1.25 = $100. $106.67 would be a 25% margin on price."
      }
    }
  },
  questions: [
    // c4a: factors that influence price
    {
      id: "c4a-01", o: "c4a", type: "mc", marks: 2, diff: 1,
      stem: "Glenvarra Co is one of hundreds of farms selling the same grade of wheat on a national exchange. Which market structure does it operate in, and what does this mean for its price?",
      options: [
        "Monopoly: it sets its own price within demand",
        "Oligopoly: it must watch a few rivals' reactions",
        "Monopolistic competition: branding gives it some control",
        "Perfect competition: it accepts the market price"
      ],
      answer: 3,
      wrong: { 0: "There are hundreds of sellers, not one.", 1: "An oligopoly has a few large sellers, not hundreds of small ones.", 2: "The wheat is identical, so there is no brand to differentiate it." },
      why: "Many sellers of an identical product, traded on an open exchange, is perfect competition: each farm takes the market price.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4a-02", o: "c4a", type: "mc", marks: 2, diff: 2,
      stem: "Three large firms supply almost all of the cement sold in a country. When one cuts its price the others follow at once, but when one raises its price the others do not. In this market, prices tend to ________. Which words correctly complete this sentence?",
      options: [
        "rise steadily as each firm follows the others up",
        "be set by each firm without regard to its rivals",
        "change often as each firm tests its customers",
        "stay stable, as a change by one firm rarely pays"
      ],
      answer: 3,
      wrong: { 0: "Rivals do not follow a rise, so the firm that raises its price loses customers.", 1: "In an oligopoly each firm must allow for its rivals' reactions.", 2: "Cuts are matched and rises lose sales, so firms avoid changing price." },
      why: "In an oligopoly a cut is matched (so it wins little share) and a rise is not (so it loses share). Neither pays, so prices tend to stick.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4a-03", o: "c4a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following would allow a business to charge a higher price for its product without losing many sales?",
      options: [
        "The product has many close substitutes",
        "Customers see the brand as a sign of quality",
        "The product takes a large share of customers' income",
        "The product is a necessity bought out of habit",
        "Rivals have just launched similar products at lower prices"
      ],
      answer: [1, 3],
      wrong: { 0: "Close substitutes make demand elastic: customers switch when price rises.", 2: "Customers notice and resist price rises on items that take much of their income.", 4: "Cheaper similar products draw customers away if the price rises." },
      why: "A strong brand image and a habit-bought necessity both make demand inelastic, so a higher price loses few sales.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4a-04", o: "c4a", type: "match", marks: 2, diff: 2,
      stem: "Match each situation to the stage of the product life cycle it most likely describes.",
      rows: [
        "Sales have levelled off and firms compete hard on price",
        "A new kind of product with no direct rivals, bought by a few keen customers",
        "Sales are falling as customers move to a newer technology",
        "Sales grow fast and rivals start to enter with copies"
      ],
      cols: ["Introduction", "Growth", "Maturity", "Decline"],
      answer: [2, 0, 3, 1],
      why: "With no rivals at introduction a high price can be charged; growth brings entrants; maturity brings price competition; in decline prices are cut to clear demand.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4a-05", o: "c4a", type: "mc", marks: 2, diff: 2,
      stem: "Inés runs Corvella Kitchens, which makes ovens. She plans to raise their price by 8% because steel costs have risen. Which factor should she weigh FIRST when judging whether the rise will increase profit?",
      options: [
        "The depreciation charged on the factory",
        "The price Corvella paid for its existing steel inventory",
        "How strongly customers will react to the higher price",
        "The share of head office costs charged to the oven division"
      ],
      answer: 2,
      wrong: { 0: "Depreciation does not change with the price decision.", 1: "What was paid for inventory already held is a sunk cost.", 3: "An apportionment of fixed costs does not change with the price." },
      why: "Whether the rise adds profit depends mainly on price elasticity: if demand is elastic, lost sales may outweigh the higher price per oven.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4a-06", o: "c4a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) A business that is the only supplier in its market can set any price without losing sales. (2) In perfect competition a firm that prices above the market price will lose its customers. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: a monopoly still faces a falling demand curve, and may be regulated.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: identical products mean customers buy from cheaper sellers." },
      why: "A monopoly can choose its price but sells less at a higher price. In perfect competition buyers can get the same product elsewhere at the market price.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4a-07", o: "c4a", type: "mc", marks: 2, diff: 2,
      stem: "Over the past year Arlesby Games' wage and material costs have risen by 9%, rivals have raised their prices by about the same, and its customers' pay has risen by only 3%. Which statement best describes how inflation bears on Arlesby's prices?",
      options: ["It can pass on some of the rise, but real incomes have fallen", "It must hold its prices, as inflation affects costs only", "It should raise prices by 12%, its cost rise plus pay growth", "It can raise prices by 9% with no effect on its sales"],
      answer: 0,
      wrong: { 1: "Inflation also lifts rivals' prices and changes what customers can afford, not only costs.", 2: "Adding the two rates means nothing: slower pay growth limits a rise, it does not add to it.", 3: "Customers' pay has risen less than prices, so a 9% rise is likely to cut sales." },
      why: "Rising costs and rivals' rises make room for a higher price, but customers' pay has grown more slowly than prices, so their real income has fallen and demand may weaken.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4a-08", o: "c4a", type: "match", marks: 2, diff: 2,
      stem: "Would each of the following events, taken alone, tend to push the price a business can charge up or down?",
      rows: [
        "Customers' incomes rise in a strong economy (for a normal good)",
        "A rival launches a cheaper, similar product",
        "The business wins a reputation for reliability",
        "A substitute product falls sharply in price"
      ],
      cols: ["Up", "Down"],
      answer: [0, 1, 0, 1],
      why: "Higher incomes and a better reputation raise what customers will pay. A cheaper rival and a cheaper substitute pull customers away, pushing price down.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4a-09", o: "c4a", type: "mc", marks: 2, diff: 2,
      stem: "Bellhurst Pharma holds a patent on a life-saving drug. Which of the following is the main limit on the price it can charge?",
      options: [
        "The prices charged by rival makers of the same drug",
        "The cost of the drug's raw materials alone",
        "The price of the drug's packaging",
        "What health services can pay, and regulators allow"
      ],
      answer: 3,
      wrong: { 0: "The patent means there are no rival makers of the same drug.", 1: "Material cost is a floor, not the limit on a protected product's price.", 2: "Packaging is a minor cost and sets no limit." },
      why: "A patent gives a temporary monopoly. Price is then limited by what buyers can afford, and by regulation and public opinion about a life-saving product.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4a-10", o: "c4a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following would NOT normally be a factor in setting the price of a product?",
      options: [
        "The price elasticity of demand for the product",
        "The prices and likely reactions of competitors",
        "The firm's objective, such as market share or profit",
        "The amount spent on the product's development last year"
      ],
      answer: 3,
      wrong: { 0: "Elasticity decides how sales react to price, a central factor.", 1: "Rivals' prices and reactions limit what can be charged.", 2: "Objectives shape the strategy: a share target means a lower price." },
      why: "Past development spending is sunk: it cannot be changed and does not alter what customers will pay. Pricing looks at demand, rivals, future costs and aims.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4a-11", o: "c4a", type: "mr", marks: 2, diff: 2,
      stem: "Thornvale Ltd sells its garden tools through a national chain of DIY stores rather than direct to customers. Which TWO of the following are most likely to limit the price Thornvale can charge the chain?",
      options: [
        "The margin the chain needs on resale",
        "The colour of Thornvale's packaging",
        "The retail prices of rival tools in the stores",
        "Thornvale's depreciation policy",
        "The sunk cost of designing the tools"
      ],
      answer: [0, 2],
      wrong: { 1: "Packaging colour does not limit the trade price.", 3: "Depreciation policy is an accounting choice, not a limit on price.", 4: "Design cost is sunk and does not set what the chain will pay." },
      why: "An intermediary must earn its own margin, and shoppers compare tools on the shelf. Both cap the price Thornvale can charge the chain.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4a-12", o: "c4a", type: "mc", marks: 2, diff: 2,
      stem: "Two airlines that fly the same route agree in secret to keep their fares above a set level. This is best described as:",
      options: [
        "Price discrimination, allowed when markets are separate",
        "Penetration pricing, which keeps new rivals out",
        "Price fixing, banned by competition law",
        "Premium pricing, justified by a better service"
      ],
      answer: 2,
      wrong: { 0: "Price discrimination is one seller charging groups different prices, not rivals agreeing a price.", 1: "Penetration means a low price; this agreement keeps prices high.", 3: "Nothing here makes the service better; the price is propped up by agreement." },
      why: "Rivals agreeing their prices is a cartel, and competition law forbids it. Law and regulation are among the limits on price.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4a-13", o: "c4a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the factors that influence price true or false?",
      rows: [
        "In the short run, any price above variable cost adds to contribution.",
        "Inflation affects costs but never what customers will pay.",
        "A firm aiming to win market share is likely to set a lower price.",
        "Costs, not demand, decide the highest price customers will pay."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Variable cost is the short-run floor. Inflation also changes incomes and rivals' prices. A share objective points to lower prices. Demand, not cost, sets the ceiling.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4a-14", o: "c4a", type: "mc", marks: 2, diff: 3,
      stem: "Dunmorrow Ltd exports machines priced in its own currency. Its home currency has just strengthened by 15% against its customers' currency. What is the most likely effect on Dunmorrow's pricing?",
      options: [
        "Its machines are dearer abroad, so it may have to cut its price",
        "Its machines are cheaper abroad, so it can raise its price",
        "No effect, because its price is fixed in its own currency",
        "Its costs rise by 15%, so its price must rise"
      ],
      answer: 0,
      wrong: { 1: "A stronger home currency makes exports dearer for foreign buyers, not cheaper.", 2: "Customers pay in their currency, so the same home price now costs them more.", 3: "Its own costs, in home currency, are not raised by the exchange rate." },
      why: "Foreign customers now need 15% more of their currency for the same machine, so demand falls unless Dunmorrow cuts its home-currency price.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4a-15", o: "c4a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) The more close substitutes a product has, the less freedom a business has to raise its price. (2) A product's quality and image can justify a price above competitors'. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: a strong reputation for quality supports a premium price.", 1: "Statement 1 is also correct: substitutes make demand more elastic.", 3: "Both statements are correct." },
      why: "Substitutes make customers quick to switch, limiting price rises; quality and image make them willing to pay more. Both shape price.",
      rev: ["solve", "fact"]
    },

    // c4b: price elasticity of demand
    {
      id: "c4b-01", o: "c4b", type: "num", marks: 2, diff: 1,
      stem: "Harrowfield Ltd raised the price of its kettle from $40 to $44, and monthly sales fell from 12,000 to 10,200 units. What is the price elasticity of demand, based on the original price and quantity and ignoring the minus sign? Give your answer to two decimal places.",
      answer: { value: 1.5, dp: 2, unit: "" },
      steps: [
        "% change in quantity = (10,200 - 12,000) ÷ 12,000 = -15%.",
        "% change in price = (44 - 40) ÷ 40 = +10%.",
        "PED = 15% ÷ 10% = 1.50, ignoring the sign."
      ],
      why: "PED is the percentage change in quantity divided by the percentage change in price. At 1.50, demand for the kettle is elastic.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4b-02", o: "c4b", type: "mc", marks: 2, diff: 2,
      stem: "Lissmara Ltd sells 10,000 units a month at $20. The price elasticity of demand is 0.6. If it raises the price by 5%, what will monthly revenue be?",
      options: ["$192,500", "$203,700", "$210,000", "$216,300"],
      answer: 1,
      wrong: { 0: "This divides the price change by the PED (5% ÷ 0.6 = 8.3% fall) instead of multiplying.", 2: "This applies the higher price to the old volume, ignoring the fall in demand.", 3: "This lets demand rise by 3% when the price rises, the wrong direction." },
      why: "Quantity falls by 0.6 x 5% = 3%, to 9,700 units. Revenue = 9,700 x $21 = $203,700, up from $200,000, as expected with inelastic demand.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4b-03", o: "c4b", type: "mc", marks: 2, diff: 1,
      stem: "The price elasticity of demand for a product is estimated at 2.5. To increase total revenue, the business should:",
      options: [
        "Raise the price, as demand is inelastic",
        "Raise the price, as demand is elastic",
        "Cut the price, as demand is inelastic",
        "Cut the price, as demand is elastic"
      ],
      answer: 3,
      wrong: { 0: "A PED above 1 means demand is elastic, not inelastic.", 1: "With elastic demand a price rise loses more sales than it gains, so revenue falls.", 2: "Demand is elastic, and with inelastic demand a cut would lower revenue." },
      why: "PED above 1 means quantity reacts more than price. A price cut raises volume by a larger percentage, so total revenue rises.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4b-04", o: "c4b", type: "num", marks: 2, diff: 1,
      stem: "Ormskell Ltd sells 25,000 units a year. The price elasticity of demand is 1.8. If the price is cut by 10%, how many units will it sell? Give your answer to the nearest unit.",
      answer: { value: 29500, dp: 0, unit: "units" },
      steps: [
        "% change in quantity = PED x % change in price = 1.8 x 10% = 18%.",
        "A price cut raises demand: 25,000 x 1.18 = 29,500 units."
      ],
      why: "Rearranged, % change in quantity = PED x % change in price. A 10% cut with a PED of 1.8 raises sales by 18%.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4b-05", o: "c4b", type: "mc", marks: 2, diff: 1,
      stem: "Demand for a product is perfectly inelastic. Which of the following describes it?",
      options: [
        "Quantity demanded does not change when the price changes",
        "Quantity demanded falls to zero if the price rises at all",
        "Quantity demanded changes by the same % as the price",
        "Quantity demanded changes by a smaller % than the price"
      ],
      answer: 0,
      wrong: { 1: "That is perfectly elastic demand, a horizontal curve.", 2: "That is unit elastic demand, PED of 1.", 3: "That is inelastic demand in general (PED between 0 and 1), not perfectly inelastic." },
      why: "Perfectly inelastic demand has a PED of 0: the demand curve is vertical and the same quantity is bought whatever the price.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4b-06", o: "c4b", type: "match", marks: 2, diff: 1,
      stem: "Classify each estimated price elasticity of demand (ignoring the sign).",
      rows: ["PED of 0.4", "PED of 1.0", "PED of 3.2", "PED of 0.9"],
      cols: ["Elastic", "Unit elastic", "Inelastic"],
      answer: [2, 1, 0, 2],
      why: "Below 1 is inelastic, exactly 1 is unit elastic and above 1 is elastic. 0.9 is close to 1 but still inelastic.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4b-07", o: "c4b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following would tend to make demand for a product more price elastic?",
      options: [
        "The product has many close substitutes",
        "Customers buy it out of habit",
        "It takes a large share of customers' income",
        "It is a necessity with no alternative",
        "Customers are very loyal to its brand"
      ],
      answer: [0, 2],
      wrong: { 1: "Habit makes customers less sensitive to price.", 3: "A necessity with no alternative must be bought whatever the price, so demand is inelastic.", 4: "Brand loyalty makes customers slow to switch when price rises." },
      why: "With close substitutes customers can switch easily, and a costly item makes them notice the price. Both make demand more elastic.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4b-08", o: "c4b", type: "num", marks: 2, diff: 2,
      stem: "Pennock Ltd cut the price of a meal kit from $15 to $12 and weekly sales rose from 4,000 to 5,160 kits. What is the price elasticity of demand, based on the original price and quantity and ignoring the sign? Give your answer to two decimal places.",
      answer: { value: 1.45, dp: 2, unit: "" },
      steps: [
        "% change in quantity = (5,160 - 4,000) ÷ 4,000 = 29%.",
        "% change in price = (12 - 15) ÷ 15 = -20%.",
        "PED = 29% ÷ 20% = 1.45."
      ],
      why: "Quantity rose by 29% for a 20% price cut, so PED is 1.45: demand is elastic, and weekly revenue rose from $60,000 to $61,920.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4b-09", o: "c4b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Along a straight-line demand curve, the price elasticity of demand is the same at every price. (2) When demand is inelastic, a price rise increases total revenue. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: the slope is constant, but PED falls as price falls.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: quantity falls by a smaller % than price rises." },
      why: "On a straight line PED is high at high prices and low at low prices, so statement 1 is false. With inelastic demand a rise lifts revenue.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4b-10", o: "c4b", type: "mc", marks: 2, diff: 2,
      stem: "Amira runs Halbury Bakes. She cut the price of a cake from $5.00 to $4.50 and weekly sales rose from 800 to 840 cakes. Based on the original figures, what is the price elasticity of demand, and what happened to revenue?",
      options: [
        "PED 0.5; revenue fell",
        "PED 2.0; revenue rose",
        "PED 0.5; revenue rose",
        "PED 2.0; revenue fell"
      ],
      answer: 0,
      wrong: { 1: "2.0 is the price change divided by the quantity change, the formula upside down.", 2: "With PED below 1 a price cut lowers revenue: $3,780 against $4,000.", 3: "2.0 is the formula upside down, though revenue did fall." },
      why: "Quantity rose 5% (40 ÷ 800) for a 10% cut: PED = 0.5, inelastic. Revenue fell from $4,000 to $3,780.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4b-11", o: "c4b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following would NOT make demand for a product less price elastic?",
      options: [
        "Strong brand loyalty among its customers",
        "The product being a necessity",
        "The product costing a tiny share of income",
        "Rivals launching close substitutes"
      ],
      answer: 3,
      wrong: { 0: "Loyal customers are slow to switch, so loyalty makes demand less elastic.", 1: "Necessities are bought whatever the price, making demand less elastic.", 2: "Customers barely notice the price of a cheap item, so demand is less elastic." },
      why: "Close substitutes give customers somewhere to go when the price rises, so they make demand more elastic, not less.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4b-12", o: "c4b", type: "num", marks: 2, diff: 2,
      stem: "Kelstow Ltd sells 50,000 units a year at $80. The price elasticity of demand is 0.4. It plans to raise the price to $86. How many units will it sell at the new price? Give your answer to the nearest unit.",
      answer: { value: 48500, dp: 0, unit: "units" },
      steps: [
        "% change in price = (86 - 80) ÷ 80 = 7.5%.",
        "% change in quantity = 0.4 x 7.5% = 3%, a fall.",
        "New quantity = 50,000 x 0.97 = 48,500 units."
      ],
      why: "With a PED of 0.4, quantity falls by 0.4 times the percentage price rise: 3% of 50,000 is 1,500 units.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4b-13", o: "c4b", type: "mc", marks: 2, diff: 2,
      stem: "On a straight-line demand curve, total revenue is greatest at the price where the price elasticity of demand is ________. Which words correctly complete this sentence?",
      options: ["equal to zero", "equal to one", "greater than one", "infinitely large"],
      answer: 1,
      wrong: { 0: "PED is zero only where the line meets the quantity axis, where price and revenue are zero.", 2: "While PED is above 1 a price cut still raises revenue, so revenue is not yet at its peak.", 3: "PED is infinite where the line meets the price axis, where nothing is sold." },
      why: "Above the midpoint demand is elastic and a price cut raises revenue; below it demand is inelastic. Revenue peaks at the midpoint, where PED is 1.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4b-14", o: "c4b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about price elasticity of demand true or false?",
      rows: [
        "PED is the % change in price divided by the % change in quantity.",
        "Demand usually becomes more elastic the longer customers have to react.",
        "A unit elastic product's revenue is unchanged by a small price change.",
        "If demand is elastic, a price rise increases total revenue."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "PED puts quantity over price, not price over quantity. Given time, customers find substitutes. With PED of 1 revenue stays the same. With elastic demand a rise lowers revenue.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4b-15", o: "c4b", type: "mc", marks: 2, diff: 3,
      stem: "Sunniva manages Brackwell Cinemas. Weekday tickets cost $10 and sell 6,000 a week; she estimates the PED for weekday tickets at 1.6. She cuts the price by 10%. Ignoring costs, by how much does weekly ticket revenue change?",
      options: [
        "An increase of $2,640",
        "An increase of $9,600",
        "A decrease of $6,000",
        "A decrease of $600"
      ],
      answer: 0,
      wrong: { 1: "This is the extra tickets at the old price of $10, ignoring the cut on every ticket.", 2: "This is the price cut on the existing 6,000 tickets only, ignoring the extra sales.", 3: "This lets demand rise by only 10%, the same as the price cut, ignoring the PED." },
      why: "Sales rise by 1.6 x 10% = 16%, to 6,960 tickets. Revenue = 6,960 x $9 = $62,640, against $60,000 before: an increase of $2,640.",
      rev: ["solve", "fact"]
    },

    // c4c: the demand equation and the cost equation
    {
      id: "c4c-01", o: "c4c", type: "num", marks: 2, diff: 1,
      stem: "Wendlow Ltd sells 2,000 units a month at $50. Each $2 rise in price would cut demand by 100 units, and each $2 cut would raise it by 100. Using P = a - bQ, what is the value of a? Give your answer to the nearest $.",
      answer: { value: 90, dp: 0, unit: "$" },
      steps: [
        "b = change in price ÷ change in quantity = 2 ÷ 100 = 0.02.",
        "a = P + bQ = 50 + 0.02 x 2,000 = 50 + 40 = $90."
      ],
      why: "a is the price at which demand would be zero. Starting from today's price, add b times today's quantity.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4c-02", o: "c4c", type: "mc", marks: 2, diff: 1,
      stem: "Market research for Quellby Ltd shows that a $5 fall in price would raise demand by 250 units. What is the value of b in the demand equation P = a - bQ?",
      options: ["50", "0.02", "0.2", "250"],
      answer: 1,
      wrong: { 0: "This is change in quantity ÷ change in price, the ratio upside down.", 2: "This misplaces the decimal: 5 ÷ 250 is 0.02, not 0.2.", 3: "This is the change in quantity alone, not divided by the price change." },
      why: "b = change in price ÷ change in quantity = 5 ÷ 250 = 0.02: each extra unit sold needs the price $0.02 lower.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4c-03", o: "c4c", type: "num", marks: 2, diff: 1,
      stem: "Demand for Fernhollow Ltd's product is P = 120 - 0.004Q, where P is the price in $ and Q the quantity a year. At what price will it sell 12,500 units a year? Give your answer to the nearest $.",
      answer: { value: 70, dp: 0, unit: "$" },
      steps: [
        "P = 120 - 0.004 x 12,500.",
        "P = 120 - 50 = $70."
      ],
      why: "Putting the quantity into the demand equation gives the price customers will pay for that volume.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4c-04", o: "c4c", type: "mc", marks: 2, diff: 2,
      stem: "Demand for a product is P = 85 - 0.01Q. How many units will be demanded at a price of $60?",
      options: ["6,000 units", "8,500 units", "2,500 units", "14,500 units"],
      answer: 2,
      wrong: { 0: "This divides the price by b (60 ÷ 0.01) instead of (a - P) ÷ b.", 1: "This is a ÷ b, the quantity at a price of zero.", 3: "This adds the price to a, (85 + 60) ÷ 0.01, instead of deducting it." },
      why: "Q = (a - P) ÷ b = (85 - 60) ÷ 0.01 = 2,500 units.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4c-05", o: "c4c", type: "mc", marks: 2, diff: 1,
      stem: "The demand equation for a product is P = 240 - 0.03Q. What is the marginal revenue equation?",
      options: ["MR = 240 - 0.03Q", "MR = 120 - 0.03Q", "MR = 480 - 0.06Q", "MR = 240 - 0.06Q"],
      answer: 3,
      wrong: { 0: "This is the demand equation itself; MR falls twice as fast.", 1: "This halves a; the intercept stays the same and the slope doubles.", 2: "This doubles a as well as b; only the slope doubles." },
      why: "From the formulae sheet, MR = a - 2bQ: same intercept, double the slope, so MR = 240 - 0.06Q.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4c-06", o: "c4c", type: "mc", marks: 2, diff: 1,
      stem: "Talbrook Ltd has fixed costs of $45,000 a year and a variable cost of $12 a unit, which does not change with volume. Which equation gives its total cost (TC) for Q units?",
      options: ["TC = 45,000Q + 12", "TC = 45,000 + 12Q", "TC = 45,012Q", "TC = 45,000 - 12Q"],
      answer: 1,
      wrong: { 0: "This makes fixed cost rise with every unit, and the variable cost fixed.", 2: "This treats the whole $45,012 as a cost per unit.", 3: "Variable costs add to total cost as output rises; they are not deducted." },
      why: "Total cost = fixed cost + variable cost per unit x quantity: TC = 45,000 + 12Q. Marginal cost is then $12.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4c-07", o: "c4c", type: "mc", marks: 2, diff: 2,
      stem: "Each of Ruxmere Ltd's products uses 2 kg of material. Its supplier charges $8 a kg for the first 10,000 kg bought in a year and $7 a kg for every kg above 10,000. What is the cost of the material for 8,000 units?",
      options: ["$112,000", "$122,000", "$128,000", "$64,000"],
      answer: 1,
      wrong: { 0: "This prices all 16,000 kg at $7, as if the discount applied to every kg.", 2: "This prices all 16,000 kg at $8, ignoring the discount.", 3: "This prices 8,000 kg, forgetting each unit needs 2 kg." },
      why: "8,000 units need 16,000 kg: 10,000 kg at $8 = $80,000 and 6,000 kg at $7 = $42,000, so $122,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4c-08", o: "c4c", type: "num", marks: 2, diff: 2,
      stem: "Ashgarth Ltd sold 6,000 units at a price of $30. When it raised the price to $34, sales fell to 5,200 units. Assuming a straight-line demand curve, how many units would it sell at a price of $40? Give your answer to the nearest unit.",
      answer: { value: 4000, dp: 0, unit: "units" },
      steps: [
        "b = change in price ÷ change in quantity = 4 ÷ 800 = 0.005.",
        "a = P + bQ = 30 + 0.005 x 6,000 = $60.",
        "Demand: P = 60 - 0.005Q.",
        "At $40: Q = (60 - 40) ÷ 0.005 = 4,000 units."
      ],
      why: "Two points fix the line: b from the changes, a from either point, then the quantity at any price follows from Q = (a - P) ÷ b.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4c-09", o: "c4c", type: "mc", marks: 2, diff: 1,
      stem: "In the demand equation P = a - bQ, what does a represent?",
      options: [
        "The current selling price",
        "The price at which demand would be zero",
        "The quantity sold at a price of zero",
        "The change in price for a one-unit change in quantity"
      ],
      answer: 1,
      wrong: { 0: "The current price is P at today's quantity; a is higher by bQ.", 2: "That quantity is a ÷ b, where the line meets the quantity axis.", 3: "That is b, the slope." },
      why: "Setting Q = 0 gives P = a, so a is the intercept on the price axis: the price at which nobody would buy.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4c-10", o: "c4c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about a straight-line demand curve, P = a - bQ. (1) b is the change in price divided by the change in quantity. (2) The marginal revenue line has the same intercept but twice the slope of the demand line. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: MR = a - 2bQ.", 1: "Statement 1 is also correct: b is the price change per unit of quantity.", 3: "Both statements are correct." },
      why: "b = change in P ÷ change in Q, and MR = a - 2bQ starts at the same a and falls twice as steeply as demand.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4c-11", o: "c4c", type: "mc", marks: 2, diff: 3,
      stem: "Morvain Ltd has fixed costs of $20,000. Each unit uses components that cost $6 a unit, but the supplier cuts the price to $5.40 a unit on all units in an order of more than 5,000 units. Other variable costs are $10 a unit. What is the total cost of making 6,000 units in one order?",
      options: ["$112,400", "$115,400", "$116,000", "$92,400"],
      answer: 0,
      wrong: { 1: "This gives the discount only on units above 5,000; it applies to all units in the order.", 2: "This ignores the discount and prices every component at $6.", 3: "This leaves out the fixed costs of $20,000." },
      why: "The order exceeds 5,000 units, so every component costs $5.40: TC = 20,000 + 6,000 x (10 + 5.40) = $112,400.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4c-12", o: "c4c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about using the demand equation P = a - bQ true or false?",
      rows: [
        "It assumes price is the only thing that changes demand.",
        "It assumes demand changes by the same number of units for each $1 change in price.",
        "It can only be used if demand is perfectly elastic.",
        "Its figures are usually estimates from market research or past sales."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "The model holds income, rivals and tastes still and assumes a constant slope. It describes ordinary downward-sloping demand, not only perfectly elastic demand, and a and b are estimates.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4c-13", o: "c4c", type: "num", marks: 2, diff: 2,
      stem: "Demand for a product is P = 110 - 0.025Q. What is the marginal revenue, in $, when 1,400 units are sold? Give your answer to the nearest $.",
      answer: { value: 40, dp: 0, unit: "$" },
      steps: [
        "MR = a - 2bQ = 110 - 2 x 0.025 x Q = 110 - 0.05Q.",
        "At Q = 1,400: MR = 110 - 70 = $40."
      ],
      why: "MR doubles the slope of demand. The price at 1,400 units is $75, but selling one more unit adds only about $40 of revenue.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4c-14", o: "c4c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are weaknesses of using a straight-line demand equation to set prices?",
      options: [
        "Real demand curves are rarely exact straight lines",
        "It cannot give a price for a stated quantity",
        "It ignores rivals' reactions and other influences on demand",
        "It needs the firm to know its fixed costs",
        "It always gives a price below variable cost"
      ],
      answer: [0, 2],
      wrong: { 1: "Putting any quantity into the equation gives its price.", 3: "The demand equation uses no cost data at all.", 4: "The equation describes demand only; it says nothing about cost." },
      why: "The equation assumes a constant slope and that only price moves demand. Real demand bends, and rivals, incomes and tastes change it.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4c-15", o: "c4c", type: "mc", marks: 2, diff: 2,
      stem: "Dalia owns Kestmoor Crafts, which sells 900 candles a week at $36. She finds that each $3 rise in price loses 150 sales a week, and each $3 cut gains 150. What is the demand equation?",
      options: ["P = 54 - 0.02Q", "P = 36 - 0.02Q", "P = 18 - 0.02Q", "P = 54 - 0.04Q"],
      answer: 0,
      wrong: { 1: "This uses today's price as a, forgetting to add bQ.", 2: "This subtracts bQ from today's price instead of adding it.", 3: "This doubles b, which belongs in the MR equation, not in demand." },
      why: "b = 3 ÷ 150 = 0.02; a = 36 + 0.02 x 900 = 54. So P = 54 - 0.02Q.",
      rev: ["solve", "fact"]
    },

    // c4d: the profit-maximising price and quantity
    {
      id: "c4d-01", o: "c4d", type: "num", marks: 2, diff: 1,
      stem: "Demand for Brenfield Ltd's product is P = 200 - 0.01Q. Marginal cost is a constant $80 a unit. What price maximises profit? Give your answer to the nearest $.",
      answer: { value: 140, dp: 0, unit: "$" },
      steps: [
        "MR = 200 - 0.02Q.",
        "Set MR = MC: 200 - 0.02Q = 80, so Q = 120 ÷ 0.02 = 6,000 units.",
        "P = 200 - 0.01 x 6,000 = $140."
      ],
      why: "Profit is greatest where MR = MC. Solve for Q, then read the price from the demand equation, not the MR line.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4d-02", o: "c4d", type: "mc", marks: 2, diff: 2,
      stem: "Demand for a product is P = 75 - 0.005Q and the variable cost is $25 a unit. What quantity maximises profit?",
      options: ["10,000 units", "7,500 units", "5,000 units", "2,500 units"],
      answer: 2,
      wrong: { 0: "This sets price, not MR, equal to MC.", 1: "This sets MR = 0, which maximises revenue, not profit.", 3: "This doubles b twice: MR is a - 2bQ, so the slope is 0.01, not 0.02." },
      why: "MR = 75 - 0.01Q. Setting MR = 25 gives 0.01Q = 50, so Q = 5,000 units (at a price of $50).",
      rev: ["solve", "fact"]
    },
    {
      id: "c4d-03", o: "c4d", type: "num", marks: 2, diff: 2,
      stem: "Selbray Ltd's demand is P = 160 - 0.02Q. The variable cost is $40 a unit and fixed costs are $50,000 a year. What is the maximum annual profit it can earn? Give your answer to the nearest $.",
      answer: { value: 130000, dp: 0, unit: "$" },
      steps: [
        "MR = 160 - 0.04Q. Set MR = MC: 160 - 0.04Q = 40, so Q = 3,000 units.",
        "P = 160 - 0.02 x 3,000 = $100.",
        "Contribution = (100 - 40) x 3,000 = $180,000.",
        "Profit = 180,000 - 50,000 = $130,000."
      ],
      why: "Fixed costs do not change the best quantity or price; they are deducted from the contribution earned at that point.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4d-04", o: "c4d", type: "mc", marks: 2, diff: 2,
      stem: "Carrickel Ltd has estimated weekly demand at five prices, shown below. The variable cost is $14 a unit, and fixed costs are $9,000 a week whatever the price. Which price maximises profit?",
      table: { caption: "Carrickel Ltd: weekly demand", head: ["Price", "Units demanded"], rows: [["$30", "1,000"], ["$28", "1,100"], ["$26", "1,450"], ["$24", "1,600"], ["$22", "1,750"]] },
      options: ["$30", "$28", "$26", "$22"],
      answer: 2,
      wrong: { 0: "$30 earns the most per unit ($16) but sells too few: $16,000 contribution.", 1: "$28 gives only $15,400 contribution: the cut from $30 wins too few extra sales.", 3: "$22 gives the highest revenue ($38,500) but only $14,000 contribution." },
      why: "Contribution = (price - 14) x units: $16,000, $15,400, $17,400, $16,000, $14,000. It peaks at $26; fixed costs are the same at every price.",
      rev: ['solve', 'fact']
    },
    {
      id: "c4d-05", o: "c4d", type: "mc", marks: 2, diff: 1,
      stem: "A business maximises its profit at the output where ________. Which words correctly complete this sentence?",
      options: [
        "marginal revenue equals marginal cost",
        "price equals marginal cost",
        "total revenue is at its highest",
        "average cost is at its lowest"
      ],
      answer: 0,
      wrong: { 1: "Price is above MR on a falling demand curve, so P = MC means too many units.", 2: "Revenue peaks where MR = 0, beyond the profit-maximising output.", 3: "Lowest average cost minimises cost per unit, not profit's peak." },
      why: "Until MR falls to MC, each extra unit adds more revenue than cost. Beyond it, each unit loses money, so profit peaks where MR = MC.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4d-06", o: "c4d", type: "mc", marks: 2, diff: 2,
      stem: "Lindorn Ltd has worked out the marginal revenue and marginal cost per unit of each extra batch of 100 units, shown below. How many units should it make and sell to maximise profit?",
      table: { caption: "Lindorn Ltd: per-unit figures for each batch", head: ["Units", "MR per unit", "MC per unit"], rows: [["1 to 100", "$50", "$18"], ["101 to 200", "$40", "$20"], ["201 to 300", "$30", "$24"], ["301 to 400", "$20", "$28"], ["401 to 500", "$10", "$32"]] },
      options: ["200 units", "300 units", "400 units", "500 units"],
      answer: 1,
      wrong: { 0: "The third batch still adds $6 a unit (MR $30, MC $24), so stopping at 200 gives up profit.", 2: "The fourth batch loses $8 a unit (MR $20 below MC $28).", 3: "Making 500 adds two batches whose MR is below MC." },
      why: "Make each batch whose MR is at least its MC. The first three batches add profit; the fourth would lose $8 a unit, so 300 units.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4d-07", o: "c4d", type: "mc", marks: 2, diff: 3,
      stem: "Demand for a product is P = 100 - 0.01Q. The variable cost per unit rises from $30 to $40. What is the new profit-maximising price?",
      options: ["$65", "$70", "$75", "$90"],
      answer: 1,
      wrong: { 0: "$65 is the best price at the old cost of $30.", 2: "This adds the full $10 rise to the old price of $65; only half is passed on.", 3: "This adds the whole new cost of $40 to half of a ($50); only half of MC is added." },
      why: "MR = 100 - 0.02Q = 40 gives Q = 3,000, so P = 100 - 30 = $70. With linear demand, P = (a + MC) ÷ 2: half of the $10 rise is passed on.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4d-08", o: "c4d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about the MC = MR model. (1) It assumes the business can estimate its demand curve and costs accurately. (2) It sets price at the point where total revenue is greatest. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: revenue peaks where MR = 0, a different point from MR = MC.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: the model needs reliable demand and cost data." },
      why: "The model is only as good as the demand and cost estimates behind it. It maximises profit, not revenue: with positive MC it sells fewer units than the revenue peak.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4d-09", o: "c4d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are reasons why businesses rarely set prices using MC = MR in practice?",
      options: [
        "Few businesses know their demand curve with any accuracy",
        "Marginal revenue cannot be worked out from a demand equation",
        "Firms may aim for market share or a target return rather than maximum profit",
        "The model works only when fixed costs are zero",
        "The model ignores marginal cost"
      ],
      answer: [0, 2],
      wrong: { 1: "MR = a - 2bQ follows directly from the demand equation.", 3: "Fixed costs do not affect the answer; the model works whatever they are.", 4: "Marginal cost is half of the rule MC = MR." },
      why: "The model needs a reliable demand curve, which firms rarely have, and assumes the aim is maximum profit, which may not be the firm's objective.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4d-10", o: "c4d", type: "num", marks: 2, diff: 2,
      stem: "Drumlosk Ltd's demand is P = 48 - 0.0015Q. Its marginal cost is $12 a unit. How many units should it sell to maximise profit? Give your answer to the nearest unit.",
      answer: { value: 12000, dp: 0, unit: "units" },
      steps: [
        "MR = a - 2bQ = 48 - 0.003Q.",
        "Set MR = MC: 48 - 0.003Q = 12, so 0.003Q = 36.",
        "Q = 36 ÷ 0.003 = 12,000 units (at a price of $30)."
      ],
      why: "Doubling b gives the MR slope of 0.003; MR equals MC of $12 at 12,000 units.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4d-11", o: "c4d", type: "mc", marks: 2, diff: 3,
      stem: "Fen runs Larchwell Prints, which sells 4,000 prints a year at $25. Each $1 rise in price would lose 200 sales, and each $1 cut would gain 200. The variable cost is $15 a print. What price maximises profit?",
      options: ["$30.00", "$22.50", "$20.00", "$15.00"],
      answer: 0,
      wrong: { 1: "This sets MR = 0 (Q = 4,500), which maximises revenue, not profit.", 2: "This uses today's price of $25 as a, forgetting to add bQ.", 3: "This reads the price from the MR line, which equals MC at the best quantity." },
      why: "b = 1 ÷ 200 = 0.005; a = 25 + 0.005 x 4,000 = 45. MR = 45 - 0.01Q = 15 gives Q = 3,000; P = 45 - 15 = $30.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4d-12", o: "c4d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about finding the profit-maximising price true or false?",
      rows: [
        "An increase in fixed costs raises the profit-maximising price.",
        "From a table, the best price is the one with the highest contribution.",
        "Once MR = MC gives the quantity, the price comes from the demand equation.",
        "Selling beyond the point where MR = MC adds to profit."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "Fixed costs leave MR and MC unchanged. As fixed costs are the same at every price, the highest contribution gives the highest profit. Price is read from demand. Beyond MR = MC each unit loses money.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4d-13", o: "c4d", type: "num", marks: 2, diff: 3,
      stem: "Rosedene Ltd's demand is P = 90 - 0.004Q. The variable cost is $30 a unit and fixed costs are $100,000 a year. It now charges $70. By how much would annual profit rise if it moved to the profit-maximising price? Give your answer to the nearest $.",
      answer: { value: 25000, dp: 0, unit: "$" },
      steps: [
        "Now: Q = (90 - 70) ÷ 0.004 = 5,000 units; profit = (70 - 30) x 5,000 - 100,000 = $100,000.",
        "Best: MR = 90 - 0.008Q = 30, so Q = 7,500 units; P = 90 - 30 = $60.",
        "Profit at the best price = (60 - 30) x 7,500 - 100,000 = $125,000.",
        "Rise = 125,000 - 100,000 = $25,000."
      ],
      why: "Work out profit at both prices. Fixed costs are the same in each, so the rise is the gain in contribution.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4d-14", o: "c4d", type: "mc", marks: 2, diff: 2,
      stem: "Tewsley Ltd sells at its profit-maximising price. Its annual fixed costs rise by $40,000, and nothing else changes. What should Tewsley do about its price?",
      options: [
        "Raise it to recover the extra fixed costs",
        "Lower it to sell more and spread fixed costs",
        "Leave it unchanged",
        "Raise it by $40,000 divided by current sales"
      ],
      answer: 2,
      wrong: { 0: "A higher price moves away from MR = MC and lowers profit further.", 1: "A lower price also moves away from MR = MC; spreading fixed costs does not add profit.", 3: "Adding fixed cost per unit to price ignores demand and moves away from MR = MC." },
      why: "Fixed costs change neither MR nor MC, so the best price and quantity stay the same; profit simply falls by $40,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4d-15", o: "c4d", type: "mc", marks: 2, diff: 3,
      stem: "Demand for Marrowby Ltd's product is P = 100 - 0.005Q. The variable cost is $40 a unit for the first 8,000 units, and $30 a unit for each unit above 8,000. What is the profit-maximising price?",
      options: ["$70", "$65", "$60", "$40"],
      answer: 0,
      wrong: { 1: "This uses MC of $30 throughout: Q = 7,000 is below 8,000, where MC is still $40, so it is not valid.", 2: "This sells 8,000 units to reach the cheaper range, but MR at 8,000 ($20) is below MC.", 3: "This sets price, not MR, equal to MC of $40." },
      why: "Up to 8,000 units MC = $40: MR = 100 - 0.01Q = 40 gives Q = 6,000, inside the range, so P = $70. MR = 30 gives Q = 7,000, outside its range.",
      rev: ["solve", "fact"]
    },

    // c4e: deciding to make and sell more
    {
      id: "c4e-01", o: "c4e", type: "num", marks: 2, diff: 1,
      stem: "Gantmoor Ltd can sell an extra 2,500 units a year to a new customer at $34 each. Each unit has a variable cost of $21, and the extra units would be made on overtime at a premium of $3 a unit. A van would be hired for the deliveries at $6,500 a year. Gantmoor absorbs fixed overhead at $5 a unit. By how much would annual profit rise? Give your answer to the nearest $.",
      answer: { value: 18500, dp: 0, unit: "$" },
      steps: [
        "Contribution after the premium = 2,500 x (34 - 21 - 3) = $25,000.",
        "Van hire is caused by the decision: deduct $6,500.",
        "Absorbed fixed overhead does not change: ignore it.",
        "Increase in profit = 25,000 - 6,500 = $18,500."
      ],
      why: "Count only the incremental revenue and costs. Absorbing overhead at $5 a unit spreads existing costs; it adds none.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4e-02", o: "c4e", type: "mc", marks: 2, diff: 1,
      stem: "When deciding whether to raise output and sales, a business should compare ________. Which words correctly complete this sentence?",
      options: [
        "the incremental revenues with the incremental costs",
        "total revenue with total absorbed cost",
        "the new selling price with full cost per unit",
        "this year's profit with last year's profit"
      ],
      answer: 0,
      wrong: { 1: "Totals include costs that do not change with the decision.", 2: "Full cost includes fixed overheads that the extra volume does not change.", 3: "Past profit is history; the decision depends on future changes." },
      why: "A decision changes only some revenues and costs. If what it adds to revenue exceeds what it adds to cost, profit rises.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4e-03", o: "c4e", type: "mc", marks: 2, diff: 2,
      stem: "Ousewick Ltd sells 10,000 units a year at $25; the variable cost is $15 a unit. It believes that cutting the price to $22 would raise sales to 13,000 units. What would be the effect on annual profit?",
      options: ["A $9,000 decrease", "A $21,000 increase", "A $36,000 increase", "A $30,000 decrease"],
      answer: 0,
      wrong: { 1: "This counts the $7 contribution on the extra 3,000 units only, ignoring the $3 cut on the existing 10,000.", 2: "This is the rise in revenue, ignoring the variable cost of the extra units.", 3: "This counts the $3 cut on the existing units only, ignoring the extra units' contribution." },
      why: "Contribution now = 10,000 x $10 = $100,000; after the cut = 13,000 x $7 = $91,000. Profit falls by $9,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4e-04", o: "c4e", type: "mr", marks: 2, diff: 2,
      stem: "Bramcourt Ltd has spare capacity and is offered a large order from a new customer at a price below its normal price. The order shows a positive contribution. Which TWO of the following should it also consider before accepting?",
      options: [
        "Whether regular customers will learn of the price and ask for it",
        "The sunk cost of the machines that will make the order",
        "Whether the order will tie up capacity needed later for full-price work",
        "The depreciation already charged on the factory",
        "The share of head office costs already charged to the factory"
      ],
      answer: [0, 2],
      wrong: { 1: "Sunk costs cannot be changed by the decision.", 3: "Past depreciation is not a future cash flow and does not change.", 4: "An existing apportionment does not change with the order." },
      why: "A low price may spread to regular customers, and capacity used now may be needed for full-price work. Both can cut future profit.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4e-05", o: "c4e", type: "num", marks: 2, diff: 2,
      stem: "Chalvemont Ltd makes 10,000 units a year on two machines, each able to make 5,000 units and costing $15,000 a year to run whatever the output. To make and sell 12,000 units it would need a third machine. Each unit earns a contribution of $6. By how much would profit fall if it made and sold 12,000 units? Give your answer to the nearest $.",
      answer: { value: 3000, dp: 0, unit: "$" },
      steps: [
        "Extra contribution = 2,000 x $6 = $12,000.",
        "Third machine = $15,000, a stepped fixed cost caused by the decision.",
        "Change in profit = 12,000 - 15,000 = -$3,000: a fall of $3,000."
      ],
      why: "The step in fixed cost is caused by the decision, so it counts in full. 2,000 extra units do not earn enough to pay for the new machine.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4e-06", o: "c4e", type: "mc", marks: 2, diff: 2,
      stem: "Priya manages Wenmouth Hotel. She plans to sell spare weekday rooms online at 40% off to fill them. Each room still covers its cleaning and laundry costs at the lower rate. What is the main risk to the plan?",
      options: [
        "The rooms' variable costs will rise",
        "The hotel's fixed costs will rise",
        "The hotel will have too few rooms to sell",
        "Regular full-price guests will book at the low rate"
      ],
      answer: 3,
      wrong: { 0: "Cleaning and laundry are covered and do not change because of the discount.", 1: "The plan uses existing rooms and staff; fixed costs are not raised.", 2: "The rooms are spare, so capacity is not short." },
      why: "If full-price guests switch to the discounted rate, revenue on existing sales is lost. The discount must reach only new demand.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4e-07", o: "c4e", type: "mc", marks: 2, diff: 2,
      stem: "Harnley Fabrics would make extra cloth on Saturdays. Staff are paid $16 an hour normally and time and a half on Saturdays. Saturday is not a normal working day: Saturday hours are extra hours, paid only if the work is done. Which labour cost is relevant to the Saturday work?",
      options: [
        "$8 an hour, the premium only",
        "$16 an hour, the normal rate",
        "Nothing, as staff are already employed",
        "$24 an hour, the full Saturday rate"
      ],
      answer: 3,
      wrong: { 0: "The whole Saturday payment is extra: staff are not paid for Saturdays otherwise.", 1: "The Saturday rate is what will actually be paid.", 2: "Saturday hours are not paid unless the work is done, so they are an extra cost." },
      why: "Saturday hours are paid only if the extra work is done, at $16 x 1.5 = $24 an hour. The whole of that is incremental.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4e-08", o: "c4e", type: "match", marks: 2, diff: 2,
      stem: "Kirkwell Ltd is deciding whether to raise output by 20%. Is each item relevant to the decision?",
      rows: [
        "Material for the extra units",
        "Depreciation on the existing machines (straight line)",
        "Rent of a small extra store needed for the extra inventory",
        "The fee paid last month to a consultant who suggested the increase"
      ],
      cols: ["Relevant", "Not relevant"],
      answer: [0, 1, 0, 1],
      why: "Extra material and the new store's rent arise from the decision. Straight-line depreciation does not change with output, and the consultant's fee is already sunk.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4e-09", o: "c4e", type: "num", marks: 2, diff: 1,
      stem: "Blackmead Ltd is considering an advertising campaign costing $24,000. Each unit sold earns a contribution of $8. How many extra units must the campaign sell for Blackmead to be no worse off? Give your answer to the nearest unit.",
      answer: { value: 3000, dp: 0, unit: "units" },
      steps: [
        "Extra units needed = campaign cost ÷ contribution per unit.",
        "= 24,000 ÷ 8 = 3,000 units."
      ],
      why: "The campaign's cost is incremental. It pays for itself when the extra contribution equals $24,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4e-10", o: "c4e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about a decision to raise output. (1) A cost that is already committed under a contract is relevant if it is paid in the future. (2) If extra output means an existing machine wears out sooner, the cost of replacing it sooner may be relevant. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: a committed cost will be paid whatever is decided, so it is not relevant.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: earlier replacement is a future cost caused by the decision." },
      why: "A committed cost does not change with the decision, even if paid later. Extra wear that brings forward a replacement is a cost the decision causes.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4e-11", o: "c4e", type: "num", marks: 2, diff: 2,
      stem: "Elvanbrook Ltd can sell 1,500 units abroad at $18 each, without affecting its home sales. Each unit has a variable cost of $14, and export packaging costs $1 a unit more. Export paperwork would add $2,000 of fixed cost. By how much would profit rise? Give your answer to the nearest $.",
      answer: { value: 2500, dp: 0, unit: "$" },
      steps: [
        "Contribution per unit = 18 - 14 - 1 = $3.",
        "Total extra contribution = 1,500 x 3 = $4,500.",
        "Increase in profit = 4,500 - 2,000 = $2,500."
      ],
      why: "Every extra cost of the export sales counts, the packaging and the new fixed paperwork cost included; home sales are not affected.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4e-12", o: "c4e", type: "mc", marks: 2, diff: 3,
      stem: "Cotterell Ltd can sell 4,000 more units at $40 each. Each needs 2 kg of material: its contract lets it buy up to 30,000 kg a year at $5 a kg, paying only for what it takes, and it now uses 26,000 kg; kg above 30,000 cost $6. Each unit takes 1 labour hour. Staff on a fixed wage of $15 an hour have 2,500 spare hours, paid anyway; other hours are overtime at $22.50. Variable overhead is $3 a unit. By how much would profit rise?",
      options: ["$70,250", "$44,000", "$74,250", "$32,750"],
      answer: 0,
      wrong: { 1: "This charges all 4,000 hours at $15, ignoring the free spare hours and the overtime rate.", 2: "This prices all 8,000 kg at $5; only 4,000 kg are left under the contract.", 3: "This charges the spare hours at $15, though staff are paid for them anyway." },
      why: "Revenue $160,000; material 4,000 kg x $5 + 4,000 kg x $6 = $44,000; labour 1,500 hours x $22.50 = $33,750; overhead $12,000. Rise = $70,250.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4e-13", o: "c4e", type: "mc", marks: 2, diff: 2,
      stem: "Ilona is deciding whether Pengarth Ltd should expand output. Which of the following is NOT a relevant cost of the expansion?",
      options: [
        "Extra electricity used by the machines",
        "Wages of two extra machine operators",
        "Hire of an extra forklift truck",
        "The cost of the factory's existing alarm system"
      ],
      answer: 3,
      wrong: { 0: "More running time uses more power: a cost caused by the decision.", 1: "New staff are paid only because of the expansion.", 2: "The forklift is hired only because of the expansion." },
      why: "The existing alarm system is paid for whatever output is. Relevant costs are future cash flows that change because of the decision.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4e-14", o: "c4e", type: "mc", marks: 2, diff: 3,
      stem: "Halsteed Ltd sells its product at $22 (variable cost $12). It is offered a one-off order for 4,000 units at $20. It has spare capacity for 2,500 units; the rest of the order could be made only by giving up 1,500 units of regular sales. What is the effect on profit of accepting the whole order?",
      options: ["A $17,000 increase", "A $32,000 increase", "A $1,000 decrease", "A $20,000 increase"],
      answer: 0,
      wrong: { 1: "This ignores the contribution lost on the 1,500 regular units given up.", 2: "This deducts the lost regular revenue ($33,000) rather than the lost contribution ($15,000).", 3: "This counts only the 2,500 units made with spare capacity." },
      why: "Order contribution = 4,000 x (20 - 12) = $32,000. Lost regular contribution = 1,500 x (22 - 12) = $15,000. Net gain = $17,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4e-15", o: "c4e", type: "mc", marks: 2, diff: 2,
      stem: "Norbrae Ltd is considering an extra shift. Its finance team has listed the figures below. By how much would the shift change annual profit?",
      table: { caption: "Norbrae Ltd: extra shift", head: ["Item", "Figure"], rows: [["Extra units sold", "3,000"], ["Selling price", "$45 a unit"], ["Variable cost", "$27 a unit"], ["Shift premium", "$4 a unit"], ["Shift supervisor", "$18,000 a year"], ["Head office costs recharged to the shift", "$6,000 a year"]] },
      options: ["An increase of $18,000", "An increase of $24,000", "An increase of $36,000", "An increase of $42,000"],
      answer: 1,
      wrong: { 0: "This deducts the head office recharge, a reallocation of existing costs.", 2: "This leaves out the $4 shift premium.", 3: "This leaves out the supervisor, who is hired only for the shift." },
      why: "3,000 x (45 - 27 - 4) = $42,000, less the supervisor's $18,000 = $24,000. The recharge is not an extra cost to the company.",
      rev: ["solve", "fact"]
    },

    // c4f: pricing strategies
    {
      id: "c4f-01", o: "c4f", type: "mc", marks: 2, diff: 1,
      stem: "Vantorre Ltd has developed a new kind of noise-cancelling headset protected by a patent. Early buyers are technology enthusiasts who care little about price. Which pricing strategy suits the launch best?",
      options: ["Penetration pricing", "Price skimming", "Marginal cost-plus pricing", "Volume discounting"],
      answer: 1,
      wrong: { 0: "Penetration suits elastic demand and a need to win share before rivals arrive; here there are no rivals and demand is inelastic.", 2: "A mark-up on variable cost ignores what these keen buyers will pay.", 3: "Discounts for bulk orders do not suit a launch to individual enthusiasts." },
      why: "A protected, new product with buyers who will pay a high price suits skimming: start high, recover development costs, lower the price later.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4f-02", o: "c4f", type: "mc", marks: 2, diff: 2,
      stem: "Branthorne Foods is entering a crowded market for breakfast cereal. Demand is price sensitive and unit costs fall sharply as volume grows. Which pricing strategy is most suitable?",
      options: ["Price skimming", "Premium pricing", "Full cost-plus pricing", "Penetration pricing"],
      answer: 3,
      wrong: { 0: "Skimming needs inelastic early demand and few rivals; this market is crowded and price sensitive.", 1: "A premium price would lose share in a price-sensitive market.", 2: "A cost-based price ignores the elastic demand and the economies of scale available." },
      why: "Elastic demand and economies of scale suit a low launch price: it wins volume fast, which brings unit costs down.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4f-03", o: "c4f", type: "match", marks: 2, diff: 2,
      stem: "Match each practice to the pricing strategy it shows.",
      rows: [
        "A railway charges more for trains at peak hours than off-peak",
        "A razor is sold cheaply and its blades at a high mark-up",
        "A builders' merchant charges less a bag for orders over 100 bags",
        "A firm adds 40% to the full cost of each product"
      ],
      cols: ["Cost-plus pricing", "Volume discount", "Price discrimination", "Complementary product pricing"],
      answer: [2, 3, 1, 0],
      why: "Peak pricing charges different prices by time; razors and blades are complements; a lower unit price for big orders is a volume discount; adding a mark-up to cost is cost-plus.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4f-04", o: "c4f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following conditions are needed for price discrimination to work?",
      options: [
        "The markets can be kept separate, so goods cannot be resold between them",
        "Demand has the same price elasticity in every market",
        "Demand differs in price elasticity between the markets",
        "The product is sold in a perfectly competitive market",
        "Costs are the same in every market"
      ],
      answer: [0, 2],
      wrong: { 1: "With the same elasticity everywhere there is no gain from different prices.", 3: "In perfect competition the firm takes the market price and cannot set different ones.", 4: "Costs may differ or not; price discrimination rests on differences in demand." },
      why: "The seller must be able to keep the markets apart and charge more where demand is less elastic; otherwise buyers would resell or switch.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4f-05", o: "c4f", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about cost-plus pricing. (1) It is simple to apply and easy to justify to customers. (2) It takes account of what customers are willing to pay. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: cost-plus starts from cost and ignores demand.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: it needs only a cost and a mark-up, and the price can be explained." },
      why: "Cost-plus is quick and defensible, but it looks only at cost: the price may be more or less than customers would pay.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4f-06", o: "c4f", type: "mc", marks: 2, diff: 2,
      stem: "Tomasz sets prices at Ellerwyn Paints. The company sells a basic, a standard and a premium range of the same paint. When setting the price of the basic range, he should look mainly at:",
      options: [
        "the basic range's own full cost only",
        "the price competitors charge for premium paint",
        "the profit of the whole product line",
        "the basic range's past development costs"
      ],
      answer: 2,
      wrong: { 0: "Pricing the basic range on its own cost ignores its effect on sales of the other ranges.", 1: "Premium paint competes with the premium range, not with the basic range.", 3: "Development costs already spent are sunk." },
      why: "In product line pricing the ranges affect each other's sales: a cheap basic range may draw buyers who trade up. Prices are set for the line's total profit.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4f-07", o: "c4f", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a likely drawback of penetration pricing?",
      options: [
        "Development costs are recovered slowly",
        "It may set a low-price image that is hard to change",
        "Rivals may match the low price, starting a price war",
        "It wins little volume when demand is elastic"
      ],
      answer: 3,
      wrong: { 0: "Low margins mean development costs take longer to recover.", 1: "Customers who know a low price may resist later rises.", 2: "Rivals often respond, and a price war cuts everyone's margins." },
      why: "With elastic demand a low price wins a lot of volume; that is why penetration suits elastic demand. The other three are real drawbacks.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4f-08", o: "c4f", type: "mc", marks: 2, diff: 2,
      stem: "A business with spare capacity is asked to quote for a one-off order and wants to know the lowest price it could accept without losing money. Which pricing approach gives this?",
      options: ["Full cost-plus pricing", "Price skimming", "Penetration pricing", "Relevant cost pricing"],
      answer: 3,
      wrong: { 0: "Full cost includes fixed overheads that the order does not change, so it overstates the minimum.", 1: "Skimming is a launch strategy for a new product, not a way to find a minimum price.", 2: "Penetration is a launch strategy to win share, not a floor for a one-off order." },
      why: "The relevant cost of the order, its extra cash costs plus any opportunity costs, is the minimum price: below it the order makes the business worse off.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4f-09", o: "c4f", type: "match", marks: 2, diff: 2,
      stem: "For each feature, does it point to price skimming or to penetration pricing?",
      rows: [
        "The product is new and protected by a patent",
        "Rivals could copy the product quickly",
        "Early buyers want the product as a status symbol",
        "Large economies of scale are available"
      ],
      cols: ["Skimming", "Penetration"],
      answer: [0, 1, 0, 1],
      why: "Protection and status-seeking early buyers support a high launch price. Easy copying and economies of scale favour a low price to win volume fast.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4f-10", o: "c4f", type: "mc", marks: 2, diff: 2,
      stem: "A theatre charges $40 for adult tickets and $25 for students, for the same seats at the same performance, and checks student cards at the door. This is an example of:",
      options: [
        "price discrimination by customer group",
        "a volume discount",
        "penetration pricing",
        "marginal cost-plus pricing"
      ],
      answer: 0,
      wrong: { 1: "The price depends on who the customer is, not on how many tickets are bought.", 2: "Penetration is a low launch price for a new product, not a lower price for one group.", 3: "Both prices are for the same seat with the same cost; they are set by demand, not by a mark-up." },
      why: "The same product is sold at different prices to groups with different elasticities; card checks keep the markets apart.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4f-11", o: "c4f", type: "mc", marks: 2, diff: 3,
      stem: "Rhiannon sets prices at Coldmere Print, which prices all its work at full cost plus 30%. Its order book is half empty this year and full fixed costs are being spread over fewer jobs. If it keeps to full cost-plus, what will most likely happen?",
      options: [
        "Prices fall and win more jobs",
        "Prices stay the same, as the mark-up is fixed",
        "Prices rise and win even fewer jobs",
        "Prices match competitors' automatically"
      ],
      answer: 2,
      wrong: { 0: "Fixed cost per job rises when volume falls, so full cost-plus prices rise, not fall.", 1: "The mark-up is fixed, but the full cost it is added to rises.", 3: "Cost-plus ignores competitors' prices entirely." },
      why: "Lower volume raises fixed cost per job, so full cost-plus raises prices just when demand is weak, which loses further work.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4f-12", o: "c4f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are advantages of marginal cost-plus pricing over full cost-plus pricing?",
      options: [
        "It avoids having to apportion fixed overheads to products",
        "It guarantees that fixed costs are covered",
        "It shows the contribution each sale makes, useful for short-term decisions",
        "It always gives a higher price",
        "It needs no mark-up to be chosen"
      ],
      answer: [0, 2],
      wrong: { 1: "A mark-up on variable cost may not cover fixed costs if it is set too low.", 3: "The price depends on the mark-up chosen, not on the method.", 4: "A mark-up is still needed, and it must be larger than with full cost." },
      why: "Marginal cost-plus is simple, needs no arbitrary overhead apportionment and highlights contribution. Its risk is that fixed costs go uncovered.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4f-13", o: "c4f", type: "mc", marks: 2, diff: 2,
      stem: "A coffee machine maker sells its machines at close to cost and earns its profit on coffee pods that only fit its machines. Which strategy is it using?",
      options: ["Captive product pricing", "Price skimming", "Price discrimination", "Full cost-plus pricing"],
      answer: 0,
      wrong: { 1: "Skimming means a high price at launch; here the machine is priced low.", 2: "Discrimination is different prices for the same product to different groups.", 3: "The machine is priced near cost and the pods well above it, not at one mark-up." },
      why: "The machine and the pods are complements: a cheap machine locks buyers in to buying high-margin pods, a form of complementary product pricing.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4f-14", o: "c4f", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about pricing strategies true or false?",
      rows: [
        "Skimming helps recover development costs quickly.",
        "Penetration pricing can discourage new rivals from entering.",
        "Volume discounts always raise a business's profit.",
        "Price discrimination needs markets with the same elasticity."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "High early prices recover costs fast; low prices make entry unattractive. Discounts cut margins and may not pay. Discrimination needs different elasticities.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4f-15", o: "c4f", type: "mc", marks: 2, diff: 3,
      stem: "Faversley Electronics launched a tablet at a high price a year ago. Rivals have now launched similar tablets. What is the most likely next step in a skimming strategy?",
      options: [
        "Raise the price to protect margins",
        "Keep the price high and spend more on advertising",
        "Withdraw the tablet from the market",
        "Lower the price to reach more price-sensitive buyers"
      ],
      answer: 3,
      wrong: { 0: "With rivals now in the market a higher price would lose share fast.", 1: "Advertising cannot hold a high price once similar, cheaper tablets exist.", 2: "Withdrawal is not part of skimming; the price is simply brought down." },
      why: "Skimming starts high for the keenest buyers and lowers the price in steps as rivals enter and the market widens.",
      rev: ["solve", "fact"]
    },

    // c4g: cost-plus and relevant cost prices
    {
      id: "c4g-01", o: "c4g", type: "num", marks: 2, diff: 1,
      stem: "The full cost of one of Quarrowby Ltd's chairs is $48. It prices at full cost plus a mark-up of 25%. What is the selling price? Give your answer to the nearest $.",
      answer: { value: 60, dp: 0, unit: "$" },
      steps: ["Price = full cost x (1 + mark-up) = 48 x 1.25 = $60."],
      why: "A mark-up is a percentage of cost, so 25% of $48 ($12) is added to the cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4g-02", o: "c4g", type: "mc", marks: 2, diff: 1,
      stem: "A product costs $60 to make. The business wants a margin of 20% on the selling price. What price should it charge?",
      options: ["$72", "$75", "$48", "$50"],
      answer: 1,
      wrong: { 0: "This adds a 20% mark-up on cost; a margin is a share of price.", 2: "This takes 20% off the cost.", 3: "This divides cost by 1.2, mixing up the margin and mark-up formulas." },
      why: "With a margin on price, price = cost ÷ (1 - margin) = 60 ÷ 0.8 = $75. Check: the $15 profit is 20% of $75.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4g-03", o: "c4g", type: "num", marks: 2, diff: 1,
      stem: "Tilbrae Ltd prices its products at variable cost plus a mark-up of 150%. A product's variable cost is $22. What is its selling price? Give your answer to the nearest $.",
      answer: { value: 55, dp: 0, unit: "$" },
      steps: ["Price = 22 x (1 + 1.50) = 22 x 2.5 = $55."],
      why: "Marginal cost-plus marks up variable cost. The large mark-up must cover fixed costs as well as profit.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4g-04", o: "c4g", type: "mc", marks: 2, diff: 2,
      stem: "Hexworth Ltd's product has a variable cost of $30 a unit. Fixed overheads are budgeted at $200,000 a year and absorbed over budgeted output of 10,000 units. Prices are set at full cost plus 30%. What is the price?",
      options: ["$39", "$59", "$65", "$50"],
      answer: 2,
      wrong: { 0: "This marks up variable cost only and leaves out fixed overhead.", 1: "This marks up the variable cost and then adds the fixed overhead without a mark-up.", 3: "This is the full cost before any mark-up." },
      why: "Fixed overhead per unit = 200,000 ÷ 10,000 = $20; full cost = $50; price = 50 x 1.3 = $65.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4g-05", o: "c4g", type: "num", marks: 2, diff: 2,
      stem: "Saffordale Ltd is pricing a one-off job. It needs material already in inventory with no other use (bought for $900, scrap value $400) and new material costing $1,200. It needs 20 hours of unskilled labour; staff are paid anyway and have spare time. It needs 10 hours of skilled labour at $20 an hour; skilled staff are fully used on work earning $15 an hour of contribution after their wages. Absorbed fixed overhead would be $300. What is the minimum price? Give your answer to the nearest $.",
      answer: { value: 1950, dp: 0, unit: "$" },
      steps: [
        "Material in inventory: scrap value forgone = $400 (its $900 cost is sunk).",
        "New material = $1,200.",
        "Unskilled labour: spare and paid anyway = $0.",
        "Skilled labour: 10 x (20 + 15) = $350.",
        "Fixed overhead absorbed: not incremental = $0.",
        "Minimum price = 400 + 1,200 + 0 + 350 = $1,950."
      ],
      why: "The minimum price is the relevant cost: future cash flows caused by the job plus opportunity costs. Sunk costs, idle paid labour and absorbed overhead are left out.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4g-06", o: "c4g", type: "mc", marks: 2, diff: 2,
      stem: "When a business works out the minimum price for a one-off order, which of the following should it include?",
      options: [
        "The original cost of material already in inventory",
        "A share of the factory's fixed overheads",
        "Depreciation of the machines used",
        "The contribution lost on work displaced by the order"
      ],
      answer: 3,
      wrong: { 0: "The original cost is sunk; the relevant cost is replacement cost or scrap value.", 1: "Fixed overheads that do not change with the order are not relevant.", 2: "Straight-line depreciation does not change because of the order." },
      why: "If the order takes a scarce resource from other work, the contribution lost is an opportunity cost and belongs in the minimum price.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4g-07", o: "c4g", type: "mc", marks: 2, diff: 2,
      stem: "Varnley Ltd wants a 15% return on capital employed of $500,000 for a product. The product's total costs are $300,000 a year for 5,000 units. What price per unit gives the target return?",
      options: ["$60", "$69", "$75", "$160"],
      answer: 2,
      wrong: { 0: "This is cost per unit, with no return.", 1: "This adds 15% to cost per unit, a mark-up on cost rather than a return on capital.", 3: "This adds the whole capital employed to costs instead of 15% of it." },
      why: "Target profit = 15% x 500,000 = $75,000. Price = (300,000 + 75,000) ÷ 5,000 = $75.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4g-08", o: "c4g", type: "num", marks: 2, diff: 1,
      stem: "A product costs $70 and sells for $84. What is its mark-up on cost, as a percentage? Give your answer to the nearest whole number.",
      answer: { value: 20, dp: 0, unit: "%" },
      steps: [
        "Profit = 84 - 70 = $14.",
        "Mark-up = 14 ÷ 70 x 100 = 20%."
      ],
      why: "A mark-up compares profit with cost. As a margin on the $84 price, the same $14 is 16.7%.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4g-09", o: "c4g", type: "num", marks: 2, diff: 2,
      stem: "Dunstanby Ltd wants a margin of 25% on its selling price. What mark-up on cost gives the same price? Give your answer as a percentage to two decimal places.",
      answer: { value: 33.33, dp: 2, unit: "%" },
      steps: [
        "Take a price of $100: profit = $25, cost = $75.",
        "Mark-up = 25 ÷ 75 x 100 = 33.33%."
      ],
      why: "A margin is profit over price; a mark-up is profit over cost. The same profit is a larger share of the smaller cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4g-10", o: "c4g", type: "mc", marks: 2, diff: 3,
      stem: "A one-off job needs 100 kg of material Z, which is in inventory. It was bought for $3 a kg but is no longer used regularly; it would now cost $4 a kg. It could be sold for scrap at $1 a kg, or used in place of another material, saving $2 a kg. What is the relevant cost of material Z for the job?",
      options: ["$300", "$100", "$200", "$400"],
      answer: 2,
      wrong: { 0: "The original price paid is sunk.", 1: "Scrap at $1 a kg is not the best use given up: substitution saves $2.", 3: "Replacement cost applies only to material in regular use, which would be bought again." },
      why: "Material not in regular use costs the best alternative given up: the higher of scrap ($1) and the substitution saving ($2). 100 x $2 = $200.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4g-11", o: "c4g", type: "num", marks: 2, diff: 2,
      stem: "Callowmoor Ltd is pricing a special job needing $600 of new material and 40 hours on a machine. The machine is fully used making a product that earns $18 of contribution per machine hour, and costs $5 an hour in power to run. What is the minimum price for the job? Give your answer to the nearest $.",
      answer: { value: 1520, dp: 0, unit: "$" },
      steps: [
        "Material = $600.",
        "Machine running cost = 40 x $5 = $200.",
        "Contribution lost on displaced work = 40 x $18 = $720.",
        "Minimum price = 600 + 200 + 720 = $1,520."
      ],
      why: "Using a scarce machine for the job gives up $18 of contribution an hour on top of its running cost; both belong in the minimum price.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4g-12", o: "c4g", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are weaknesses of full cost-plus pricing?",
      options: [
        "It ignores how customers will react to the price",
        "It is hard to explain a price set this way",
        "Prices depend on how fixed overheads are absorbed",
        "It cannot be used by a business with many products",
        "It ignores variable costs"
      ],
      answer: [0, 2],
      wrong: { 1: "A cost-based price is easy to explain and justify; that is a strength.", 3: "It is widely used by businesses with many products.", 4: "Full cost includes variable cost as well as absorbed fixed cost." },
      why: "Full cost-plus ignores demand and competitors, and the cost it marks up depends on the absorption basis and the budgeted volume chosen.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4g-13", o: "c4g", type: "match", marks: 2, diff: 2,
      stem: "Match each resource needed for a one-off contract to its relevant cost.",
      rows: [
        "Material in inventory, no other use, that could be scrapped",
        "Material in inventory, used regularly in other products",
        "Skilled labour taken from work that earns contribution",
        "Labour on a fixed wage, with idle time and no other work"
      ],
      cols: ["Replacement cost", "Nil", "Wage plus contribution lost", "Scrap value"],
      answer: [3, 0, 2, 1],
      why: "Material used regularly must be replaced; idle paid labour costs nothing extra; scarce labour costs its wage and the contribution forgone; unwanted material costs the scrap proceeds given up.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4g-14", o: "c4g", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) A price based on relevant cost is the price a business should always charge for a one-off job. (2) If actual output is lower than budgeted, a full cost-plus price may fail to cover fixed costs. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: relevant cost is the floor; the price quoted can and usually should be higher.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: fixed overhead is absorbed over budgeted units, so fewer units leave some uncovered." },
      why: "Relevant cost gives the lowest acceptable price, not the best one. Full cost absorbs fixed costs over budgeted output; with fewer units, part is not recovered.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4g-15", o: "c4g", type: "num", marks: 2, diff: 1,
      stem: "A product costs $45. The business wants a margin of 40% on the selling price. What price should it charge? Give your answer to the nearest $.",
      answer: { value: 75, dp: 0, unit: "$" },
      steps: [
        "Price = cost ÷ (1 - margin) = 45 ÷ 0.60.",
        "Price = $75. Check: profit $30 is 40% of $75."
      ],
      why: "A margin is a share of the selling price, so cost is 60% of price. A 40% mark-up on cost would give only $63.",
      rev: ["solve", "fact"]
    },
,
    {
      id: "c4d-16", o: "c4d", type: "num", marks: 2, diff: 3,
      stem: "Pelham Audio Co sells a turntable. At a price of $240 it sells 4,000 units a month, and its research shows that every $8 rise in price would cut demand by 200 units a month, and every $8 cut would raise it by 200. The variable cost of a turntable is a constant $96, and fixed costs will not change with volume. The demand curve is straight. What price per turntable would maximise Pelham's profit? Give your answer to the nearest $.",
      answer: { value: 248, dp: 0, unit: "$" },
      steps: [
        "b = $8 ÷ 200 = 0.04; a = $240 + 0.04 × 4,000 = $400, so P = 400 − 0.04Q.",
        "MR = 400 − 0.08Q. Set MR = MC: 400 − 0.08Q = 96, so Q = 3,800.",
        "P = 400 − 0.04 × 3,800 = 400 − 152 = $248."
      ],
      why: "Profit is highest where marginal revenue equals marginal cost. With P = a − bQ, MR = a − 2bQ; the variable cost of $96 is the marginal cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4f-16", o: "c4f", type: "mc", marks: 2, diff: 2,
      stem: "Hartleigh Hardware Co runs 30 stores selling about 20,000 product lines, from screws to garden furniture. Its buyers price each line by adding a standard 40% to its full cost, including a share of store and head office overheads. A consultant has suggested that Hartleigh research demand for every line and set each price to maximise profit. The finance director, Lowri, wants to keep the present method. What is the strongest reason for her view?",
      options: [
        "Full cost-plus finds the profit-maximising price for each line",
        "Full cost-plus follows how rivals price each line",
        "Full cost-plus leaves out overheads, so prices stay competitive",
        "A standard mark-up is quick over many lines and covers all costs"
      ],
      answer: 3,
      wrong: { 0: "Cost-plus ignores demand, so it does not find the profit-maximising price.", 1: "Cost-plus starts from cost, not from rivals' prices.", 2: "Full cost-plus includes overheads; marginal cost-plus is the one that leaves them out." },
      why: "With thousands of lines, researching demand for each costs more than it gains. A standard mark-up on full cost is simple, consistent and, at budgeted volumes, recovers all costs: why retailers use it.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4f-17", o: "c4f", type: "mr", marks: 2, diff: 2,
      stem: "Fennimore Pharmacy Co has 12 shops, each stocking about 6,000 lines of medicines, toiletries and gifts. Its buying team adds a standard mark-up to the full cost of each line, and reviews prices once a year. A new director, Sunil, asks what the method can and cannot do. Which TWO statements about full cost-plus pricing are correct for Fennimore?",
      options: [
        "It suits a business with many lines, where researching demand for each would cost too much",
        "If budgeted volumes are achieved, it helps ensure that all costs are covered",
        "It reacts on its own to changes in rivals' prices",
        "Its prices do not depend on how overheads are absorbed"
      ],
      answer: [0, 1],
      wrong: { 2: "Cost-plus looks only at cost; rivals' prices must be watched separately.", 3: "Full cost includes absorbed overheads, so a different absorption basis gives different prices." },
      why: "Full cost-plus is quick to apply across many lines and, if volumes are as budgeted, recovers every cost. It ignores demand and rivals, and depends on how overheads are absorbed.",
      rev: ["solve", "fact"]
    },
    {
      id: "c4g-16", o: "c4g", type: "num", marks: 2, diff: 2,
      stem: "Ruthin Signs Co makes signs to order and prices every job at full cost plus 25%. A shop has asked for a quote for a new illuminated sign. The job needs materials of $1,800 and 40 hours of labour at $22 an hour. Production overhead is absorbed at $18 per labour hour, and administration overhead is added at 10% of total production cost. What price should Ruthin quote for the job? Give your answer to the nearest $.",
      answer: { value: 4675, dp: 0, unit: "$" },
      steps: [
        "Production cost = $1,800 + 40 × $22 + 40 × $18 = $1,800 + $880 + $720 = $3,400.",
        "Administration = 10% × $3,400 = $340; full cost = $3,740.",
        "Price = $3,740 × 1.25 = $4,675."
      ],
      why: "Full cost-plus adds the mark-up to the full cost, including administration overhead. A 25% mark-up on cost multiplies cost by 1.25; it is not a 25% margin on price ($4,986.67).",
      rev: ["solve", "fact"]
    }
  ],
  mtq: [
    {
      id: "mtq-c4-01", area: "c", o: ["c4c", "c4d"],
      scenario: "Ravensholt Ltd makes the Halo, a smart heating thermostat. It sells 30,000 a year at $120 each. Market research suggests that every $6 rise in price would cut annual demand by 1,500 units, and every $6 cut would raise it by 1,500. The variable cost of a Halo is $48 and does not change with volume. Fixed costs are $1,200,000 a year. The sales director wants to know whether the current price is the one that earns the most profit. The demand curve formulae on the exam's formulae sheet may be used: P = a - bQ and MR = a - 2bQ.",
      table: { caption: "Ravensholt Ltd: the Halo", head: ["Item", "Figure"], rows: [["Current price", "$120"], ["Current annual sales", "30,000 units"], ["Effect of each $6 change in price", "1,500 units"], ["Variable cost per unit", "$48"], ["Fixed costs per year", "$1,200,000"]] },
      items: [
        {
          id: "mtq-c4-01-1", type: "num", marks: 2, diff: 1,
          stem: "What is the value of a in the demand equation P = a - bQ for the Halo? Give your answer to the nearest $.",
          answer: { value: 240, dp: 0, unit: "$" },
          steps: [
            "b = 6 ÷ 1,500 = 0.004.",
            "a = P + bQ = 120 + 0.004 x 30,000 = 120 + 120 = $240."
          ],
          why: "a is the price at which demand would fall to zero: the current price plus b times the current quantity.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c4-01-2", type: "mc", marks: 2, diff: 2,
          stem: "How many Halos a year should Ravensholt sell to maximise profit?",
          options: ["48,000 units", "30,000 units", "24,000 units", "12,000 units"],
          answer: 2,
          wrong: { 0: "This sets price, not marginal revenue, equal to marginal cost.", 1: "This is the current volume; at 30,000 units MR is $0, below MC of $48.", 3: "This doubles the MR slope a second time, using 0.016 instead of 0.008." },
          why: "MR = 240 - 0.008Q. Setting MR = MC of $48 gives 0.008Q = 192, so Q = 24,000 units.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c4-01-3", type: "num", marks: 2, diff: 2,
          stem: "What is the profit-maximising price of the Halo? Give your answer to the nearest $.",
          answer: { value: 144, dp: 0, unit: "$" },
          steps: [
            "MR = 240 - 0.008Q = 48, so Q = 24,000 units.",
            "P = 240 - 0.004 x 24,000 = 240 - 96 = $144."
          ],
          why: "The quantity comes from MR = MC; the price comes from the demand equation at that quantity.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c4-01-4", type: "num", marks: 2, diff: 2,
          stem: "By how much would Ravensholt's annual profit rise if it moved from the current price to the profit-maximising price? Give your answer to the nearest $.",
          answer: { value: 144000, dp: 0, unit: "$" },
          steps: [
            "Now: (120 - 48) x 30,000 - 1,200,000 = $960,000.",
            "Best price $144 and 24,000 units: (144 - 48) x 24,000 - 1,200,000 = $1,104,000.",
            "Rise = 1,104,000 - 960,000 = $144,000."
          ],
          why: "Fixed costs are the same at both prices, so the rise is the extra contribution: $2,304,000 against $2,160,000.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c4-01-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Ravensholt's pricing true or false?",
          rows: [
            "If the variable cost rose by $8, the profit-maximising price would rise by $4.",
            "If fixed costs rose to $1,500,000, the profit-maximising price would rise.",
            "At the profit-maximising output, marginal revenue is $48.",
            "The profit-maximising price is also the price that maximises revenue."
          ],
          cols: ["True", "False"],
          answer: [0, 1, 0, 1],
          why: "With linear demand, P = (a + MC) ÷ 2, so half of a cost rise is passed on. Fixed costs leave MR and MC unchanged. MR equals MC at the optimum. Revenue peaks where MR = 0, at a lower price.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    },
    {
      id: "mtq-c4-02", area: "c", o: ["c4f", "c4g"],
      scenario: "Westerholm Ltd, an engineering firm, has been asked to quote for a one-off contract by a customer it has not worked for before. It normally prices at full cost plus 25%, but its managing director, Oskar, wants to know the lowest price it could accept. The resources the contract needs are below. Skilled staff are fully employed on other work that earns $10 of contribution an hour after their wages. Semi-skilled staff are paid a fixed weekly wage and have 150 idle hours in the coming month. Material A is used regularly in other work. Material B is left over from an old job and has no other use. Fixed overhead is absorbed at $12 per labour hour.",
      table: {
        caption: "Westerholm Ltd: the contract's resources",
        head: ["Resource", "Needed", "Details"],
        rows: [
          ["Material A", "500 kg", "300 kg in inventory, bought at $4 a kg; now $5 a kg"],
          ["Material B", "200 kg", "All in inventory, bought at $3 a kg; scrap value $0.50 a kg"],
          ["Skilled labour", "120 hours", "$25 an hour"],
          ["Semi-skilled labour", "80 hours", "$15 an hour"],
          ["Variable overhead", "200 labour hours", "$4 per labour hour"],
          ["Special machine", "Hired for the contract", "$1,500"]
        ]
      },
      items: [
        {
          id: "mtq-c4-02-1", type: "mc", marks: 2, diff: 2,
          stem: "What is the relevant cost of material A for the contract?",
          options: ["$2,200", "$2,000", "$1,000", "$2,500"],
          answer: 3,
          wrong: { 0: "This prices the 300 kg in inventory at the $4 paid, which is sunk; material used regularly must be replaced at $5.", 1: "This prices all 500 kg at the old price of $4.", 2: "This counts only the 200 kg to be bought, as if the inventory were free." },
          why: "Material A is used regularly, so any used on the contract must be replaced: 500 kg x $5 = $2,500.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c4-02-2", type: "mc", marks: 2, diff: 2,
          stem: "What is the relevant cost of the skilled labour for the contract?",
          options: ["$3,000", "$4,200", "$1,200", "$0"],
          answer: 1,
          wrong: { 0: "This is the wage only, leaving out the contribution lost on the displaced work.", 2: "This is the lost contribution only; the wage is also paid for the hours.", 3: "Skilled staff are fully employed, so taking them off other work has a cost." },
          why: "Scarce labour costs its wage plus the contribution given up: 120 x ($25 + $10) = $4,200.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c4-02-3", type: "num", marks: 2, diff: 3,
          stem: "What is the minimum price Westerholm could quote for the contract? Give your answer to the nearest $.",
          answer: { value: 9100, dp: 0, unit: "$" },
          steps: [
            "Material A: 500 x $5 = $2,500.",
            "Material B: scrap value forgone, 200 x $0.50 = $100.",
            "Skilled labour: 120 x (25 + 10) = $4,200.",
            "Semi-skilled labour: idle and paid anyway = $0.",
            "Variable overhead: 200 x $4 = $800.",
            "Machine hire: $1,500. Absorbed fixed overhead: $0.",
            "Minimum price = 2,500 + 100 + 4,200 + 800 + 1,500 = $9,100."
          ],
          why: "The minimum price is the total relevant cost: the extra cash flows and opportunity costs the contract causes, with sunk costs and absorbed fixed overhead left out.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c4-02-4", type: "match", marks: 2, diff: 2,
          stem: "Is each of the following relevant to the minimum price of the contract?",
          rows: [
            "The $3 a kg originally paid for material B",
            "The $1,500 hire of the special machine",
            "Fixed overhead absorbed at $12 per labour hour",
            "The wages of the semi-skilled staff for the 80 hours"
          ],
          cols: ["Relevant", "Not relevant"],
          answer: [1, 0, 1, 1],
          why: "Only the machine hire is caused by the contract. The price paid for material B is sunk, absorbed overhead does not change, and the semi-skilled staff are paid anyway for idle time.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c4-02-5", type: "mc", marks: 2, diff: 2,
          stem: "Oskar is wary of using Westerholm's usual full cost-plus price for this contract. Which is the strongest reason?",
          options: [
            "It ignores the variable costs of the contract",
            "It rests on absorbed overheads, not on the customer",
            "It always gives a price below the minimum price",
            "It cannot be used to price one-off contracts"
          ],
          answer: 1,
          wrong: { 0: "Full cost includes variable costs as well as absorbed fixed costs.", 2: "Full cost-plus usually gives a price well above the relevant cost, not below it.", 3: "It can be used for any job; the question is whether its price is sensible." },
          why: "A full cost-plus price rests on absorbed overheads and a fixed mark-up, not on what the contract really costs or what the new customer will pay; it may lose the work.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ],
  cr: [
    {
      id: "cr-c4-01", area: "c", o: ["c4b", "c4c", "c4d", "c4f"],
      scenario: "Aldenvar Co makes the Strata, a cordless leaf blower sold to garden centres and online. It sells 9,000 Strata a year at $360 each. The sales director, Mireille, commissioned market research last year. It found that every $15 rise in price would cut annual demand by 500 units, and that every $15 cut would raise it by 500. The finance director believes the current price was set years ago by adding a mark-up to cost and has never been tested against demand. The cost of a Strata is below. Variable costs per unit do not change with volume, and fixed costs of $820,000 a year are the same at any volume Aldenvar could sell. Aldenvar is also about to launch the Strata Pro, a new model with a patented battery that runs 40% longer than any rival's. It spent $1.4 million developing the battery. Early research shows that professional gardeners and keen amateurs value the longer run time highly and would pay well above the Strata's price for it. Rivals are expected to launch similar batteries in about 18 months. Aldenvar's new production line can make only 3,000 Strata Pro in the first year, rising later once a second line is installed; unit costs are expected to fall once volumes grow. The Strata Pro is priced in its first year as a separate decision from the Strata. The demand curve formulae may be used: P = a - bQ, where b = change in price ÷ change in quantity and a = price when Q = 0, and MR = a - 2bQ.",
      table: {
        caption: "Aldenvar Co: cost of one Strata",
        head: ["Item", "$ per unit"],
        rows: [
          ["Material", "90"],
          ["Labour: 3 hours at $18", "54"],
          ["Variable overhead: 3 hours at $8", "24"],
          ["Fixed overhead absorbed", "91"],
          ["Full cost", "259"]
        ]
      },
      items: [
        {
          id: "cr-c4-01-1", type: "num", marks: 2, diff: 1,
          stem: "Calculate the price elasticity of demand for the Strata for a $15 rise in price from the current price, based on the current price and quantity and ignoring the minus sign. Give your answer to two decimal places.",
          answer: { value: 1.33, dp: 2, unit: "" },
          steps: [
            "% change in quantity = 500 ÷ 9,000 x 100 = 5.56%.",
            "% change in price = 15 ÷ 360 x 100 = 4.17%.",
            "PED = 5.556 ÷ 4.167 = 1.33."
          ],
          why: "PED above 1: demand for the Strata is elastic at the current price, so a price change moves volume by a larger percentage.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-c4-01-2", type: "fill", marks: 7, diff: 2, unit: "Strata",
          stem: "Complete the working below to find the price that maximises Aldenvar's annual profit from the Strata, the profit at that price and the change from the profit earned now.",
          lines: [
            { t: "Demand equation", head: true },
            { t: "b, the change in price per unit of demand (two decimal places)", gap: { value: 0.03, dp: 2 } },
            { t: "a, the price at which demand would be zero ($)", gap: { value: 630, dp: 0 } },
            { t: "Marginal cost per unit ($)", gap: { value: 168, dp: 0 } },
            { t: "Optimum", head: true },
            { t: "Profit-maximising quantity (units a year)", gap: { value: 7700, dp: 0 } },
            { t: "Profit-maximising price ($)", gap: { value: 399, dp: 0 } },
            { t: "Annual profit at the profit-maximising price ($)", gap: { value: 958700, dp: 0 } },
            { t: "Increase in annual profit over the current price ($)", gap: { value: 50700, dp: 0 }, total: true }
          ],
          steps: [
            "b = 15 ÷ 500 = 0.03.",
            "a = 360 + 0.03 x 9,000 = 360 + 270 = $630, so P = 630 - 0.03Q and MR = 630 - 0.06Q.",
            "Marginal cost = variable cost = 90 + 54 + 24 = $168 (absorbed fixed overhead is not a marginal cost).",
            "MR = MC: 630 - 0.06Q = 168, so Q = 462 ÷ 0.06 = 7,700 units.",
            "P = 630 - 0.03 x 7,700 = 630 - 231 = $399.",
            "Profit = (399 - 168) x 7,700 - 820,000 = 1,778,700 - 820,000 = $958,700.",
            "Profit now = (360 - 168) x 9,000 - 820,000 = 1,728,000 - 820,000 = $908,000; increase = 958,700 - 908,000 = $50,700."
          ],
          why: "Profit is greatest where MR = MC. Marginal cost is the variable cost only; fixed costs are the same at every volume and are deducted after.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-c4-01-3", type: "write", marks: 4, diff: 2,
          stem: "Discuss the limitations of using the demand curve and the MC = MR rule to set the price of the Strata. You may refer to your own results above.",
          guide: [
            { p: "The demand curve rests on one piece of market research; real demand may not change by exactly 500 units for every $15, especially for a price change as large as the model suggests (own figures: $360 to $399).", m: 1 },
            { p: "Demand is assumed to depend on price alone; rivals' prices, the economy, the weather in the gardening season and advertising also change it.", m: 1 },
            { p: "Rivals may react to a higher Strata price (or the launch of the Strata Pro), which the model ignores.", m: 1 },
            { p: "Marginal cost is assumed constant at $168; volume discounts, overtime or learning would change it, and fixed costs may step at other volumes.", m: 1 },
            { p: "The model assumes the aim is maximum short-term profit; Aldenvar may value market share or its relationships with garden centres, who may resist a large rise.", m: 1 },
            { p: "The Strata Pro may take sales from the Strata, shifting its demand curve; the two prices should be considered together.", m: 1 },
            { p: "The research is a year old and demand may have moved since.", m: 1 },
            { p: "One curve is used for two channels, garden centres and online, whose customers may react to price differently.", m: 1 },
            { p: "The predicted gain (own figure: about $50,700, some 6% of profit) is small next to the error in the estimates, so a rise should be tested before it is adopted in full.", m: 1 }
          ],
          model: "The demand curve comes from a single piece of research that is now a year old. It assumes demand changes by exactly 500 units for every $15, in a straight line, and that this holds for a rise as large as the $39 the model suggests; real demand is rarely so regular. It also assumes that price is the only thing that moves demand, when rivals' prices, advertising, the economy and even the weather in the gardening season matter, and it ignores how rivals would react to a higher Strata price. On the cost side, marginal cost is taken as a constant $168, but discounts, overtime or learning could change it. The rule also assumes Aldenvar wants maximum short-term profit, while it may care about market share and its garden-centre customers, who may resist a large rise. Finally, the launch of the Strata Pro will draw some buyers away from the Strata, shifting its demand curve, so the two prices should be set together.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-c4-01-4", type: "write", marks: 7, diff: 2,
          stem: "Advise Aldenvar whether it should use a price skimming or a penetration pricing strategy for the first year of the Strata Pro, explaining both strategies.",
          guide: [
            { p: "Explains skimming: a high launch price aimed at buyers who will pay most, lowered in steps as the market widens and rivals arrive.", m: 1 },
            { p: "Explains penetration: a low launch price to win market share quickly, suited to elastic demand and economies of scale.", m: 1 },
            { p: "The patent and the 40% longer run time give the Strata Pro a clear lead with no direct rival at launch, which supports a high price.", m: 1 },
            { p: "Professional gardeners and keen amateurs value the feature and will pay well above the Strata's price: early demand is likely to be inelastic.", m: 1 },
            { p: "Capacity is only 3,000 units in year one, so a low price would create demand Aldenvar cannot meet; a high price rations it to the buyers who value it most.", m: 1 },
            { p: "Skimming helps recover the $1.4 million development cost quickly, before rivals launch in about 18 months (the cost is sunk and does not itself set the price, but the cash recovers it).", m: 1 },
            { p: "Economies of scale arrive only later, with the second line, so penetration's main cost advantage is not yet available.", m: 1 },
            { p: "A premium price supports a premium image for the Pro and keeps it clearly apart from the Strata, limiting the sales it takes from it.", m: 1 },
            { p: "Risks of skimming: high margins draw rivals in sooner and some buyers wait for the price to fall; Aldenvar should plan to lower the price when rivals launch and the second line is running.", m: 1 },
            { p: "Clear recommendation: skimming for year one, with a planned move to lower prices later.", m: 1 }
          ],
          model: "Price skimming means launching at a high price aimed at the buyers who value a product most, then lowering the price in steps as the market widens and rivals arrive. Penetration pricing means launching at a low price to win a large share quickly; it suits products with elastic demand and large economies of scale, and it can keep rivals out.\n\nThe Strata Pro suits skimming. Its patented battery runs 40% longer than any rival's, so at launch it has no direct competitor. Professional gardeners and keen amateurs value the longer run time and would pay well above the Strata's price, so early demand is likely to be inelastic. Aldenvar can make only 3,000 units in the first year; a low price would create demand it could not meet and leave disappointed customers, while a high price matches demand to capacity and sells to those who value the product most. A high price also helps recover the $1.4 million development cost quickly, in the 18 months or so before rivals catch up. Penetration's main advantage, lower unit costs from high volume, is not available yet, because costs fall only once the second line is installed. A premium price also gives the Pro a premium image and keeps it clearly apart from the Strata, so it takes fewer sales from the older model.\n\nSkimming has risks: high margins will attract rivals, and buyers may wait for the price to fall. Aldenvar should therefore skim in the first year and plan to bring the price down as rivals launch and the second line raises capacity and lowers unit costs.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ]
};
