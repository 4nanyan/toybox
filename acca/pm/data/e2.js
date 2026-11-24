// ACCA PM part E2: Divisional performance and transfer pricing. Original content (see acca/tools/FORMAT.md).
(window.ACCA_PM_DATA = window.ACCA_PM_DATA || {}).e2 = {
  lessons: {
    e2a: {
      cap: "Why transfer prices",
      tldr: "A transfer price is what one division charges another; it should keep divisions working for the group, judged fairly and free to choose.",
      icon: "arrows",
      points: [
        { h: "What it is", t: "The price at which one division supplies goods or services to another division of the **same group**. It is revenue to the seller and a cost to the buyer, so it cancels out in group profit." },
        { h: "Goal congruence", t: "The main aim: each division, acting in its **own interest**, should make the decision that is also best for the **group** as a whole." },
        { h: "Fair performance measurement", t: "Divisional profit, ROI and RI all depend on the transfer price. It should let each division's results reflect what it really **adds**, so managers are judged fairly." },
        { h: "Autonomy", t: "In a decentralised group, divisional managers should be **free to decide** whether to buy and sell inside or outside the group. A price imposed by head office weakens that freedom." },
        { h: "Motivation", t: "Managers work harder when they believe the system rewards their effort. A price that gives one division all the profit **demotivates** the other." },
        { h: "Recording and simplicity", t: "The system records the **movement** of goods and services between divisions. It should be simple to understand and cheap to run, or managers will not trust it." },
        { h: "Aims in conflict", t: "The aims often **pull apart**: head office can impose a goal-congruent price, but only by taking away autonomy. A good system balances them." }
      ],
      visual: {
        kind: "forces", title: "What a transfer pricing system aims for",
        centre: { h: "Transfer price", t: "Charged by one division to another" },
        around: [
          { h: "Goal congruence", t: "Divisional choices are best for the group" },
          { h: "Fair measurement", t: "Profit reflects what each division adds" },
          { h: "Autonomy", t: "Managers free to buy and sell" },
          { h: "Motivation", t: "Managers rewarded fairly for effort" }
        ]
      },
      terms: [
        { t: "Transfer price", d: "The price at which goods or services are passed from one division to another within the same organisation." },
        { t: "Goal congruence", d: "The state in which managers pursuing their own division's goals also pursue the goals of the organisation as a whole." },
        { t: "Divisional autonomy", d: "The freedom of a divisional manager to make decisions without interference from head office." },
        { t: "Decentralisation", d: "Passing decision-making authority from head office down to the managers of divisions." },
        { t: "Dysfunctional decision", d: "A decision that improves a division's own results but harms the organisation as a whole." }
      ],
      example: {
        scenario: "Corvaxa Group has two divisions. Moulding makes casings; Assembly fits them into products. Head office lets each manager choose suppliers and customers, and judges each on divisional profit. Moulding wants a high transfer price, Assembly a low one.",
        steps: [
          "The transfer price moves profit between the divisions; group profit from the casings sold on does not change.",
          "If the price is too high, Assembly may buy casings outside even when Moulding has idle machines: the group pays more cash out.",
          "If the price is too low, Moulding earns little on internal sales and its manager looks poor, even if the division is efficient.",
          "Head office could set the price itself, but Assembly and Moulding would lose the autonomy the group values.",
          "A price that leaves both divisions better off from trading inside the group serves goal congruence, fair measurement and autonomy together."
        ],
        answer: "The system should give a price both managers accept, that leads them to trade internally when that is best for the group, and that measures each fairly."
      },
      traps: [
        { wrong: "A transfer price changes group profit.", right: "It only splits profit between divisions; group profit changes only if the decisions taken change." },
        { wrong: "Head office should always set the price.", right: "Imposing it may secure goal congruence but removes autonomy and can demotivate managers." },
        { wrong: "The best price maximises the selling division's profit.", right: "The aim is the best result for the group, with each division measured fairly." },
        { wrong: "Transfer pricing matters only for goods.", right: "Services between divisions, such as IT or maintenance, are priced the same way." }
      ],
      check: {
        q: "What is the main aim of a transfer pricing system?",
        options: ["To raise the selling division's profit", "To make divisional decisions good for the group", "To reduce the number of internal sales"],
        answer: 1,
        why: "Goal congruence is the main aim: divisions acting in their own interest should take decisions that are best for the group."
      }
    },
    e2b: {
      cap: "Setting the price",
      tldr: "The seller's floor is marginal cost plus opportunity cost; the buyer's ceiling is the lower of its outside price and net revenue.",
      icon: "coins",
      points: [
        { h: "The minimum price", t: "The supplying division needs at least **marginal cost + opportunity cost**: the extra cost of making the item plus any contribution it gives up by selling it inside." },
        { h: "Spare capacity", t: "With **spare capacity** nothing is given up, so the opportunity cost is nil and the minimum is the **variable cost** of the item." },
        { h: "Full capacity", t: "With no spare capacity, each internal sale replaces an outside sale. The minimum becomes the **external price less any costs saved** by selling internally, such as packing or selling costs." },
        { h: "The maximum price", t: "The buying division will pay no more than the **lower** of the price it can buy at outside and its **net marginal revenue**: the final selling price less its own further costs." },
        { h: "Cost-based prices", t: "Variable cost, full cost or either **plus a mark-up**. Use **standard** rather than actual cost, so the supplier's inefficiency is not passed on to the buyer." },
        { h: "Weakness of full cost", t: "Full cost turns the supplier's **fixed costs** into a **variable** cost for the buyer, who may then turn down work that is profitable for the group." },
        { h: "Market-based prices", t: "Where a **perfect external market** exists, the market price (less savings) is fair to both sides and goal congruent. Few markets are perfect." },
        { h: "Other methods", t: "**Dual pricing**: the seller is credited at one price, the buyer charged at a lower one. **Two-part tariff**: marginal cost per unit plus a fixed fee each period." }
      ],
      visual: {
        kind: "scale", title: "The range for a goal-congruent price",
        left: { h: "Minimum", t: "Marginal cost plus opportunity cost of the seller" },
        right: { h: "Maximum", t: "Lower of buyer's outside price and net revenue" },
        marks: [
          { at: 10, h: "Variable cost (spare capacity)" },
          { at: 55, h: "Negotiated price" },
          { at: 90, h: "External market price" }
        ]
      },
      terms: [
        { t: "Minimum transfer price", d: "The lowest price the supplying division should accept: the marginal cost of the item plus any opportunity cost of supplying it internally." },
        { t: "Maximum transfer price", d: "The highest price the buying division should pay: the lower of the external purchase price and its net marginal revenue from the item." },
        { t: "Opportunity cost", d: "The benefit given up by choosing one course of action instead of the next best one." },
        { t: "Net marginal revenue", d: "The revenue the buying division earns from using an item, less the further costs it incurs to turn the item into its own product." },
        { t: "Dual pricing", d: "A system in which the supplying division is credited with one transfer price and the buying division charged a different, lower one." },
        { t: "Two-part tariff", d: "A transfer price made of the marginal cost of each unit plus a fixed fee each period towards the supplier's fixed costs and profit." }
      ],
      example: {
        scenario: "Division Kelvor makes a valve at a variable cost of $30; fixed overhead of $12 a unit is absorbed. It can sell valves outside at $50, saving $4 of packing on internal sales. Division Mornith can buy the valve outside for $47; it sells its finished pump for $160 after $70 of further variable costs.",
        steps: [
          "Kelvor with spare capacity: no outside sale is lost, so the minimum = variable cost = $30.",
          "Kelvor at full capacity: each internal valve displaces an outside sale. Minimum = $50 − $4 saved = $46 (or $30 + lost contribution $16).",
          "Mornith's net marginal revenue = $160 − $70 = $90.",
          "Mornith's maximum = lower of $47 outside and $90 = $47.",
          "Range with spare capacity: $30 to $47. Range at full capacity: $46 to $47."
        ],
        answer: "A goal-congruent price lies between the minimum and maximum: $30 to $47 with spare capacity, $46 to $47 at full capacity."
      },
      traps: [
        { wrong: "The minimum price is always full cost.", right: "Fixed costs are spent anyway; the minimum is marginal cost plus opportunity cost." },
        { wrong: "With spare capacity the minimum is market price.", right: "No outside sale is lost, so the opportunity cost is nil and the minimum is variable cost." },
        { wrong: "The maximum is the buyer's final selling price.", right: "Deduct the buyer's own further costs, and compare with its outside price; take the lower." },
        { wrong: "Use actual cost to be fair.", right: "Actual cost passes the supplier's inefficiencies to the buyer; standard cost does not." },
        { wrong: "Market price at full capacity, unadjusted.", right: "Deduct costs the supplier saves on internal sales, such as selling and delivery." }
      ],
      check: {
        q: "A supplying division has spare capacity. What is its minimum transfer price?",
        options: ["Its full cost per unit", "Its variable cost per unit", "The external market price"],
        answer: 1,
        why: "With spare capacity no outside contribution is lost, so the opportunity cost is nil and the minimum is the variable (marginal) cost."
      }
    },
    e2c: {
      cap: "When prices mislead",
      tldr: "A poorly set transfer price moves profit between divisions and can lead managers to decisions that cut group profit.",
      icon: "warning",
      points: [
        { h: "Profit moves, group stays", t: "Raising a transfer price adds profit to the seller and takes the same from the buyer. **Group profit** is unchanged unless a decision changes." },
        { h: "Distorted judgement", t: "Divisional profit, ROI and RI reflect the transfer price as much as the manager's skill. A division can look **strong or weak** because of the price alone." },
        { h: "Buying outside wrongly", t: "If the price is above the buyer's outside price while the seller has **spare capacity**, the buyer buys outside. The group then pays the outside price instead of the variable cost." },
        { h: "Refusing good work", t: "A full-cost price makes the seller's fixed costs look **variable** to the buyer. The buyer may reject an order that covers the group's variable costs." },
        { h: "Selling inside wrongly", t: "A price set too low can make the seller supply internally when it could earn more contribution selling **outside**." },
        { h: "Inefficiency passed on", t: "Prices on **actual cost** pass the seller's waste to the buyer, so the seller has no reason to control costs and the buyer is blamed." },
        { h: "Judging the decision", t: "Compare the **group's** cash flows: outside price paid against the variable cost of making inside, plus any contribution the seller gives up." }
      ],
      visual: {
        kind: "flow", title: "How a high price leads to a bad decision",
        steps: [
          { h: "Price above outside price", t: "Seller charges full cost plus, more than the market" },
          { h: "Buyer buys outside", t: "Cheaper for its own division" },
          { h: "Seller's capacity idles", t: "No outside work to replace it" },
          { h: "Group pays more", t: "Outside price instead of variable cost" }
        ]
      },
      terms: [
        { t: "Sub-optimal decision", d: "A choice that is best for one division but leaves the group worse off than another available choice." },
        { t: "Controllable profit", d: "Profit after deducting only the costs that the divisional manager can control." },
        { t: "Spare capacity", d: "Resources a division has available but is not using, so more can be made without giving up other work." }
      ],
      example: {
        scenario: "Division Stravel makes a part at a variable cost of $40 and transfers it at full cost plus 25%, $75. It has spare capacity. Division Veylan can buy the same part outside for $68 and needs 3,000 parts.",
        steps: [
          "Veylan compares $75 inside with $68 outside and buys outside: it saves $7 a part.",
          "Stravel's spare capacity means it would only have spent its $40 variable cost on each part.",
          "Group cash cost if bought inside = 3,000 x $40 = $120,000.",
          "Group cash cost if bought outside = 3,000 x $68 = $204,000.",
          "Group profit falls by $204,000 − $120,000 = $84,000."
        ],
        answer: "The price leads Veylan to a decision that costs the group $84,000; any price from $40 to $68 would keep the work inside."
      },
      traps: [
        { wrong: "A higher price raises group profit.", right: "It only moves profit to the seller, unless it changes a decision." },
        { wrong: "The buyer's saving is the group's saving.", right: "The group saves only if the outside price is below the seller's marginal cost plus opportunity cost." },
        { wrong: "A division with a high profit is well run.", right: "Its profit may come from a generous transfer price, not from its manager." },
        { wrong: "Fixed costs matter in the decision.", right: "The seller's fixed costs are spent either way; compare variable and opportunity costs." }
      ],
      check: {
        q: "A transfer price rises by $3 a unit. What happens to group profit if no decision changes?",
        options: ["It rises by $3 a unit", "It does not change", "It falls by $3 a unit"],
        answer: 1,
        why: "The seller gains what the buyer loses, so group profit is unchanged unless the price changes what the divisions do."
      }
    },
    e2d: {
      cap: "Prices across borders",
      tldr: "Across countries, transfer prices shift profit, tax, duty and cash; the arm's length rule and local laws limit what a group may do.",
      icon: "globe",
      points: [
        { h: "Tax rates", t: "Moving profit to the division in the **lower-tax** country cuts group tax: a low price when selling from a high-tax country, a high one when selling into it." },
        { h: "Arm's length", t: "Tax authorities expect prices **unrelated parties** would agree. Most follow the **OECD** guidelines and can adjust prices and charge penalties." },
        { h: "Import duties", t: "Where duty is charged on the value of imports, a **lower** transfer price into that country cuts the duty paid." },
        { h: "Exchange controls", t: "Where a country limits sending dividends abroad, a **high** price charged to the division there moves cash out as payment for goods." },
        { h: "Currency risk", t: "The currency of the price decides which division bears **exchange rate** changes, and affects how each division's results look." },
        { h: "Other parties", t: "**Minority shareholders** or local partners in an overseas division lose if its profit is moved away; host governments and the public may object." },
        { h: "Performance and ethics", t: "Prices set for tax make divisional results a poor guide to managers' **performance**. Aggressive schemes risk **reputation** as well as fines." }
      ],
      visual: {
        kind: "compare", title: "Which way the price is pushed",
        cols: ["Aim", "Price on goods sent there"],
        rows: [
          { h: "Buyer in high-tax country", cells: ["Less profit there", "High"] },
          { h: "Buyer in low-tax country", cells: ["More profit there", "Low"] },
          { h: "Duty on imports there", cells: ["Lower duty", "Low"] },
          { h: "Dividends blocked there", cells: ["Move cash out", "High"] }
        ]
      },
      terms: [
        { t: "Arm's length price", d: "The price that unrelated parties would agree for the same goods or services in the same conditions." },
        { t: "Import duty", d: "A tax charged by a country on goods brought into it, often a percentage of their value." },
        { t: "Exchange controls", d: "Government limits on moving money or profits out of a country or changing it into other currencies." },
        { t: "Repatriation of funds", d: "Bringing cash or profits from an overseas division back to the parent's country." },
        { t: "Minority shareholders", d: "Shareholders who own part of a subsidiary but not a controlling share." }
      ],
      example: {
        scenario: "Halverix Group's Division N, in a country with 30% tax, sells 20,000 units a year to Division S, in a country with 10% tax and no import duty. The price is $80. The group considers $70, a price tax authorities would accept as arm's length.",
        steps: [
          "Profit moved from N to S = 20,000 x ($80 − $70) = $200,000.",
          "Tax saved in N = $200,000 x 30% = $60,000.",
          "Extra tax in S = $200,000 x 10% = $20,000.",
          "Net group tax saving = $60,000 − $20,000 = $40,000 a year.",
          "Before deciding: check the price is defensible at arm's length, and how it changes each manager's results."
        ],
        answer: "The lower price saves $40,000 of tax a year, but only within the arm's length rule; managers' targets may need adjusting."
      },
      traps: [
        { wrong: "A group may set any price to save tax.", right: "Tax authorities apply the arm's length rule and can adjust prices and fine the group." },
        { wrong: "To cut import duty, raise the price.", right: "Duty on value falls when the price into that country falls." },
        { wrong: "Tax effects are the only concern.", right: "Duty, exchange controls, currency, minority interests, performance and reputation all matter." },
        { wrong: "Moving profit abroad harms no one.", right: "Minority shareholders of the division losing profit, and its host government, lose out." }
      ],
      check: {
        q: "A selling division is in a high-tax country and the buyer in a low-tax one. Which price cuts group tax?",
        options: ["A higher transfer price", "A lower transfer price", "Any price; tax is unaffected"],
        answer: 1,
        why: "A lower price moves profit from the high-tax seller to the low-tax buyer, so less tax is paid overall, within the arm's length rule."
      }
    },
    e2e: {
      cap: "ROI and RI",
      tldr: "ROI is profit as a percentage of capital employed; RI is profit less a charge for capital; RI avoids ROI's bias against good investments.",
      icon: "chart",
      points: [
        { h: "Return on investment", t: "**ROI = controllable profit ÷ capital employed x 100%**. Profit is before interest; capital employed is usually the net book value of the division's controllable assets." },
        { h: "Residual income", t: "**RI = controllable profit − (capital employed x cost of capital)**. The deduction is an imputed interest charge for the capital the division uses." },
        { h: "ROI's strengths", t: "A **relative** measure, so divisions of different sizes can be compared; easy to understand and linked to the group's return on capital employed." },
        { h: "ROI's bias", t: "A manager judged on ROI may **reject** a project that earns more than the cost of capital, because it is below the division's current ROI: **not goal congruent**." },
        { h: "RI's strengths", t: "Any project earning more than the cost of capital **raises RI**, so RI is more goal congruent. Different rates can be used for divisions or projects of different **risk**." },
        { h: "RI's weaknesses", t: "An **absolute** figure: larger divisions show larger RI, so it compares sizes poorly. It needs a cost of capital to be chosen." },
        { h: "Shared weaknesses", t: "Both use **net book value**, which falls as assets age: ROI and RI rise without any real improvement, so managers avoid replacing old assets. Both look at one year." }
      ],
      visual: {
        kind: "chart", type: "line", title: "ROI of one asset as its book value falls",
        x: "Year", y: "ROI on opening net book value (%)",
        series: [{ label: "Same yearly profit, falling book value", points: [[1, 10], [2, 12.5], [3, 16.7], [4, 25], [5, 50]] }],
        note: "Profit stays at $100,000 a year on a $1m asset written off over 5 years; ROI climbs only because book value falls."
      },
      terms: [
        { t: "Return on investment (ROI)", d: "Divisional controllable profit expressed as a percentage of the capital employed in the division." },
        { t: "Residual income (RI)", d: "Divisional controllable profit less an imputed interest charge on the capital employed in the division." },
        { t: "Imputed interest", d: "A notional charge for the use of capital, worked out as capital employed times the cost of capital." },
        { t: "Investment centre", d: "A division whose manager is responsible for revenue, costs and the capital invested in it." },
        { t: "Cost of capital", d: "The return an organisation must earn on its investments to satisfy those who provide its finance." }
      ],
      example: {
        scenario: "Division Tarnix earns controllable profit of $540,000 on capital employed of $3,000,000. The group's cost of capital is 12%. The manager can invest $400,000 in a machine adding $60,000 a year to controllable profit.",
        steps: [
          "Current ROI = $540,000 ÷ $3,000,000 = 18%.",
          "Project ROI = $60,000 ÷ $400,000 = 15%: above the 12% cost of capital but below 18%.",
          "ROI with the project = $600,000 ÷ $3,400,000 = 17.6%, so ROI falls.",
          "Current RI = $540,000 − 12% x $3,000,000 = $180,000.",
          "RI with the project = $600,000 − 12% x $3,400,000 = $192,000, so RI rises by $12,000."
        ],
        answer: "Judged on ROI the manager would reject a project that earns more than the cost of capital; judged on RI the manager would accept it."
      },
      traps: [
        { wrong: "Deduct interest before working out ROI.", right: "ROI uses profit before interest; RI deducts its own imputed charge on capital." },
        { wrong: "A project above the cost of capital always raises ROI.", right: "It raises ROI only if its return is above the division's current ROI." },
        { wrong: "RI compares divisions of any size fairly.", right: "RI is absolute, so a larger division tends to show a larger RI." },
        { wrong: "RI removes the old-asset problem.", right: "RI also uses net book value, so it rises as assets age too." },
        { wrong: "Use the division's ROI as the RI rate.", right: "RI uses the cost of capital, possibly adjusted for risk." }
      ],
      check: {
        q: "A division earns $90,000 on capital of $600,000; the cost of capital is 10%. What is its RI?",
        options: ["$30,000", "$60,000", "$9,000"],
        answer: 0,
        why: "RI = $90,000 − 10% x $600,000 = $90,000 − $60,000 = $30,000."
      }
    },
    e2f: {
      cap: "Comparing divisions",
      tldr: "Divisions differ in size, asset age, policies, risk and setting, so their results must be adjusted and read with care before ranking them.",
      icon: "scale",
      points: [
        { h: "Size", t: "ROI suits divisions of different **sizes**; RI favours the larger. Use both, or compare RI with the capital it is earned on." },
        { h: "Age of assets", t: "A division with **older**, heavily depreciated assets shows a higher ROI on the same profit. Gross book value or replacement cost evens this out." },
        { h: "Accounting policies", t: "Different depreciation methods, inventory valuation or leasing choices change profit and capital employed. Put divisions on the **same policies** first." },
        { h: "Transfer prices and recharges", t: "Profit depends on internal prices and on how **head office costs** are shared out. Judge managers on controllable profit, before costs they cannot control." },
        { h: "Risk and setting", t: "Divisions face different markets, **risk**, stages of life, inflation and currencies. A new division in a growing market may rightly earn less now." },
        { h: "Manager or division", t: "Judging the **manager** uses controllable items only; judging the **division** as an investment includes all traceable costs and assets." },
        { h: "Beyond the numbers", t: "Use **non-financial** measures too (quality, customers, innovation) and compare each division with similar outside businesses, not only with each other." }
      ],
      visual: {
        kind: "compare", title: "Why two divisions' ROI may not compare",
        cols: ["Division A", "Division B", "Effect on comparison"],
        rows: [
          { h: "Assets", cells: ["Old, mostly written off", "New, recently bought", "A's ROI looks higher"] },
          { h: "Depreciation", cells: ["Straight line", "Reducing balance", "B's early profit lower"] },
          { h: "Market", cells: ["Mature, stable", "New, growing", "B invests for later profit"] },
          { h: "Transfers", cells: ["Sells inside at high price", "Buys from A", "Profit moved to A"] }
        ]
      },
      terms: [
        { t: "Traceable cost", d: "A cost that can be identified with a particular division, whether or not its manager controls it." },
        { t: "Gross book value", d: "The original cost of an asset before any depreciation is deducted." },
        { t: "Benchmarking", d: "Comparing performance with that of similar organisations or divisions to find where and how to improve." }
      ],
      example: {
        scenario: "Division Quellon has assets costing $2,000,000 with accumulated depreciation of $1,500,000 and earns $150,000. Division Rokava has new assets costing $2,000,000, depreciated by $200,000, and earns $270,000.",
        steps: [
          "Quellon's ROI on net book value = $150,000 ÷ $500,000 = 30%.",
          "Rokava's ROI on net book value = $270,000 ÷ $1,800,000 = 15%.",
          "On net book value Quellon looks twice as good.",
          "On gross book value: Quellon $150,000 ÷ $2,000,000 = 7.5%; Rokava $270,000 ÷ $2,000,000 = 13.5%.",
          "Put on the same base, Rokava earns more from the same investment."
        ],
        answer: "Quellon's higher ROI comes from old, written-down assets; on gross book value Rokava performs better."
      },
      traps: [
        { wrong: "The highest ROI is the best division.", right: "Asset age, policies, risk and transfer prices may explain the gap." },
        { wrong: "The largest RI is the best division.", right: "RI grows with size; compare the capital it is earned on." },
        { wrong: "Charge managers with shared head office costs.", right: "Judge managers on controllable profit; such shares are outside their control." },
        { wrong: "Financial measures alone are enough.", right: "Quality, customers and innovation show what profit will be later." }
      ],
      check: {
        q: "Two divisions earn the same profit on assets of the same cost. Division X's assets are much older. On net book value, whose ROI is higher?",
        options: ["Division X", "Neither: they are equal", "The newer division"],
        answer: 0,
        why: "X's older assets have been depreciated more, so its net book value is lower and the same profit gives a higher ROI."
      }
    }
  },
  questions: [
    {
      id: "e2a-01", o: "e2a", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT normally an aim of a transfer pricing system?",
      options: [
        "Maximising the reported profit of the supplying division",
        "Allowing each division's performance to be judged fairly",
        "Encouraging divisions to take decisions good for the group",
        "Leaving divisional managers free to make their own decisions"
      ],
      answer: 0,
      wrong: {
        1: "Divisional profit depends on the price, so fair measurement is an aim.",
        2: "Goal congruence is the main aim of any transfer pricing system.",
        3: "Preserving divisional autonomy is one of the aims in a decentralised group."
      },
      why: "A transfer price splits profit between divisions; the system aims at goal congruence, fair measurement and autonomy. Pushing profit to one side helps neither the group nor a fair judgement of the other division.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2a-02", o: "e2a", type: "match", marks: 2, diff: 1,
      stem: "Match each feature of a transfer pricing system to the aim it serves.",
      rows: [
        "Managers can choose whether to buy inside or outside the group.",
        "Each division's profit reflects the value that division adds.",
        "A choice that is best for a division is also best for the group.",
        "Managers feel their efforts are rewarded fairly."
      ],
      cols: ["Goal congruence", "Autonomy", "Performance measurement", "Motivation"],
      answer: [1, 2, 0, 3],
      why: "Freedom to choose is autonomy; profit that reflects value added is fair performance measurement; divisional choices that suit the group are goal congruence; a sense of fair reward is motivation.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2a-03", o: "e2a", type: "mc", marks: 2, diff: 1,
      stem: "The head office of Branvek Group sets every transfer price itself and requires divisions to trade with each other whenever they can. Which aim of transfer pricing does this policy put most at risk?",
      options: [
        "Recording the movement of goods between divisions",
        "Divisional autonomy",
        "Keeping the system simple to run",
        "Goal congruence"
      ],
      answer: 1,
      wrong: {
        0: "Imposed prices still record each transfer; recording is not threatened.",
        2: "A single imposed price is, if anything, simpler to run.",
        3: "Head office can impose prices that are goal congruent; the loss is the managers' freedom."
      },
      why: "Imposing prices and compulsory internal trade takes decisions away from divisional managers, which undermines autonomy, even if the imposed prices lead to good group decisions.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2a-04", o: "e2a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following show that a group's transfer pricing system is failing to achieve goal congruence?",
      options: [
        "The buying division buys outside although the supplier has idle capacity and a lower variable cost",
        "Both managers agree a price between the supplier's variable cost and the buyer's outside price",
        "The buying division rejects an order that would cover the group's variable costs",
        "Internal transfers are recorded at the agreed price each month",
        "The supplier sells inside when it has spare capacity and no outside demand"
      ],
      answer: [0, 2],
      wrong: {
        1: "A price in that range leads both divisions to trade inside, which is best for the group.",
        3: "Recording transfers is a purpose of the system and says nothing about the decisions taken.",
        4: "Using idle capacity for internal work is the decision that suits the group."
      },
      why: "Goal congruence fails when a division's own choice leaves the group worse off: paying an outside price above the group's variable cost, or turning down work that would add to group contribution.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2a-05", o: "e2a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: A transfer price affects the reported profit of both the supplying and the buying division. 2: The transfer price can affect the decisions divisional managers take. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: {
        0: "Statement 2 is also true: managers judged on profit respond to the price.",
        1: "Statement 1 is also true: the price is income to one division and a cost to the other.",
        3: "Both statements describe why transfer pricing matters."
      },
      why: "The price is revenue for the seller and a cost for the buyer, so it changes both profits; managers judged on those profits decide whether to trade inside in the light of it.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2a-06", o: "e2a", type: "mc", marks: 2, diff: 1,
      stem: "When divisional managers, each pursuing their own division's targets, take the decisions that are best for the organisation as a whole, there is ________. Which word correctly completes this sentence?",
      options: ["autonomy", "decentralisation", "goal congruence", "sub-optimisation"],
      answer: 2,
      wrong: {
        0: "Autonomy is the managers' freedom to decide, not the match between their goals and the group's.",
        1: "Decentralisation is passing authority to divisions; it does not ensure good group decisions.",
        3: "Sub-optimisation is the opposite: a division's choice that harms the group."
      },
      why: "Goal congruence exists when the goals managers pursue for their own division line up with the goals of the organisation.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2a-07", o: "e2a", type: "mc", marks: 2, diff: 2,
      stem: "Elspeth manages the Fenzor division, which sends 80% of its output to another division at a transfer price set by head office at variable cost. Fenzor reports a loss every year and Elspeth has missed her bonus three years running, though her costs are well controlled. What problem does this price cause most directly?",
      options: [
        "Fenzor's results understate what it contributes",
        "The buying division loses its autonomy",
        "The group's profit is overstated each year",
        "Transfers between the divisions go unrecorded"
      ],
      answer: 0,
      wrong: {
        1: "The buyer pays a low price; it is Fenzor's manager who is harmed.",
        2: "Transfer prices cancel out in group profit, so the group figure is unaffected.",
        3: "The transfers are recorded, only at a price that earns Fenzor nothing."
      },
      why: "At variable cost Fenzor earns no contribution on internal sales, so its fixed costs make it look loss-making. Its results do not show its real contribution, which is unfair and demotivating.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2a-08", o: "e2a", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about transfer pricing true or false?",
      rows: [
        "A transfer price is income for the supplying division and a cost for the buying division.",
        "In the group's results, internal sales and purchases cancel out.",
        "A transfer pricing system is needed only for goods, not for services.",
        "An imposed transfer price always gives better goal congruence than a negotiated one."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Internal sales and purchases cancel in the group. Services such as IT or maintenance need prices too. An imposed price is goal congruent only if set well, so 'always' is wrong.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2a-09", o: "e2a", type: "mc", marks: 2, diff: 2,
      stem: "Which arrangement best keeps divisional autonomy while still encouraging goal congruence?",
      options: [
        "Head office imposes prices at full cost and makes trade inside the group compulsory",
        "All transfers are priced at the supplying division's actual cost",
        "The buying division must always buy from within the group",
        "Managers negotiate, and head office steps in only if a dispute harms the group"
      ],
      answer: 3,
      wrong: {
        0: "Imposed prices and compulsory trade remove autonomy, and full cost may mislead buyers.",
        1: "Actual cost passes on the supplier's inefficiency and is set without the managers.",
        2: "Compulsory internal buying removes the buyer's freedom to choose."
      },
      why: "Negotiation leaves the decision with the managers, and limited intervention by head office stops a disagreement from leading to a decision that harms the group.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2a-10", o: "e2a", type: "mr", marks: 2, diff: 1,
      stem: "Which TWO of the following are reasons a divisionalised group needs a transfer pricing system?",
      options: [
        "To record the value of goods and services moving between divisions",
        "To set the prices charged to the group's outside customers",
        "To allow a profit to be measured for each division",
        "To ensure every division reports the same profit",
        "To remove the need for divisional budgets"
      ],
      answer: [0, 2],
      wrong: {
        1: "Prices to outside customers are set by the market and the division, not by the transfer pricing system.",
        3: "The aim is a fair measure of each division, not equal profits.",
        4: "Divisions still need budgets; transfer prices feed into them."
      },
      why: "Internal transfers must be valued and recorded, and without a price neither division's profit could be measured, so profit and investment centres could not be judged.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2a-11", o: "e2a", type: "mc", marks: 2, diff: 2,
      stem: "At Dunvassa Group, transfer prices are worked out each month from a long formula that changes with several indices. Divisional managers say they cannot tell how their prices are set and dispute them every month. Which feature of a good transfer pricing system is most clearly missing?",
      options: [
        "A link to an external market price",
        "Simplicity: managers can see how prices are set",
        "The use of standard rather than actual cost",
        "Freedom for the buyer to purchase outside"
      ],
      answer: 1,
      wrong: {
        0: "Nothing suggests a market link is missing; the problem is that nobody understands the formula.",
        2: "The scenario says nothing about actual or standard cost.",
        3: "The complaint is about understanding the price, not about where the buyer may buy."
      },
      why: "A system should be simple to understand and run; a price managers cannot follow is not accepted, causes disputes and so fails to motivate.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2a-12", o: "e2a", type: "mc", marks: 2, diff: 2,
      stem: "When head office imposes a transfer price to make sure divisions take decisions that suit the group, which two aims of transfer pricing come most directly into conflict?",
      options: [
        "Goal congruence and autonomy",
        "Recording and motivation",
        "Performance measurement and recording",
        "Simplicity and recording"
      ],
      answer: 0,
      wrong: {
        1: "Recording is unaffected by who sets the price.",
        2: "Recording is unaffected, and imposing a price is not mainly a measurement issue.",
        3: "An imposed price is simple and is still recorded; neither aim is in tension here."
      },
      why: "Imposing a price can secure goal congruence, but only by taking the decision away from divisional managers, which reduces their autonomy.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2a-13", o: "e2a", type: "match", marks: 2, diff: 2,
      stem: "Would each of the following help a transfer pricing system meet its aims?",
      rows: [
        "Basing cost-based prices on standard rather than actual cost",
        "Letting the buyer buy outside when the outside price is below the supplier's marginal cost",
        "Charging the buyer the supplier's actual cost, overspending included",
        "Changing the pricing method every month without explanation"
      ],
      cols: ["Yes", "No"],
      answer: [0, 0, 1, 1],
      why: "Standard cost keeps each division responsible for its own efficiency. Buying outside below the supplier's marginal cost saves the group money. Passing on overspending and unexplained changes harm fairness and acceptance.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2a-14", o: "e2a", type: "mc", marks: 2, diff: 2,
      stem: "Divisional managers at a group earn bonuses on divisional profit and may buy outside if they wish. The transfer price for a component is set well above the price the buying division can pay outside. What is MOST likely to happen?",
      options: [
        "The supplying division's profit rises",
        "Group profit rises",
        "Both managers press hard for more internal trade",
        "The buying division buys the component outside"
      ],
      answer: 3,
      wrong: {
        0: "The supplier earns the high price only if the buyer buys inside, which it will not.",
        1: "Group profit cannot rise from a price that drives the work outside; it may fall.",
        2: "The buying manager's bonus is better served by buying outside."
      },
      why: "A manager judged on divisional profit buys where it is cheapest for the division, so a price above the outside price sends the purchase outside, whatever the effect on the group.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2a-15", o: "e2a", type: "mc", marks: 2, diff: 3,
      stem: "Consider these statements. 1: A transfer price that leaves the supplying division with all the profit on a product can demotivate the buying division's manager. 2: Because transfer prices cancel out in group profit, the choice of price cannot affect the group. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is false: the price changes the decisions managers take, which does change group profit.",
        2: "Statement 2 is false, so both cannot be correct.",
        3: "Statement 1 is true: an unfair split of profit discourages the manager who gets little."
      },
      why: "The price itself cancels out, but it shapes divisional decisions (buy outside, reject orders), so it can change group profit. An unfair split also harms the motivation of the manager who loses out.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2b-01", o: "e2b", type: "mc", marks: 2, diff: 1,
      stem: "Division Aldrix makes a component and has spare capacity. Its cost per unit is in the table. Aldrix could sell the component outside for $45. What is the minimum transfer price per unit Aldrix should accept for supplying the component to another division?",
      table: { caption: "Aldrix: cost per component", head: ["Cost", "$ per unit"], rows: [["Direct materials", 14], ["Direct labour", 9], ["Variable overhead", 5], ["Fixed overhead absorbed", 8]] },
      options: ["$23", "$28", "$36", "$45"],
      answer: 1,
      wrong: {
        0: "This leaves out variable overhead, which is part of the marginal cost.",
        2: "This is full cost: the fixed overhead is incurred whether or not the transfer happens.",
        3: "Market price is the minimum only at full capacity, when an outside sale is lost."
      },
      why: "With spare capacity no outside contribution is given up, so the minimum is the marginal cost: $14 + $9 + $5 = $28.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2b-02", o: "e2b", type: "num", marks: 2, diff: 2,
      stem: "Division Barvelle sells all it can make to outside customers at $62 a unit. Its variable cost is $35 a unit, of which $5 is selling costs that would not arise on internal transfers. It has no spare capacity. What is the minimum transfer price per unit Barvelle should accept from another division? Give your answer to the nearest $.",
      answer: { value: 57, dp: 0, unit: "$" },
      steps: [
        "Variable cost of an internal unit = $35 − $5 selling costs saved = $30.",
        "Each internal unit replaces an outside sale, losing contribution of $62 − $35 = $27.",
        "Minimum = $30 + $27 = $57 (the same as $62 market price − $5 saved)."
      ],
      why: "At full capacity the minimum is marginal cost plus the contribution lost on the outside sale given up, which equals the market price less the costs saved by selling inside.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2b-03", o: "e2b", type: "mc", marks: 2, diff: 2,
      stem: "Division Clevora buys a part, turns it into a finished product and sells the product for $140. Its further costs per product are variable costs of $70 and fixed overhead absorbed of $20. Clevora can buy the part outside for $58. What is the maximum transfer price per part Clevora should pay to the group's supplying division?",
      options: ["$50", "$58", "$70", "$140"],
      answer: 1,
      wrong: {
        0: "This deducts fixed overhead too; only variable further costs reduce net marginal revenue, and the outside price is the limit here.",
        2: "$70 is net marginal revenue, but Clevora would never pay more than the $58 it can buy at outside.",
        3: "The final selling price ignores Clevora's own further costs and its outside option."
      },
      why: "The maximum is the lower of the outside price ($58) and net marginal revenue ($140 − $70 = $70). Clevora would buy outside rather than pay more than $58.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2b-04", o: "e2b", type: "num", marks: 2, diff: 1,
      stem: "Division Dalvane transfers a unit at standard full cost plus 15%. The standard variable cost is $42 a unit and the standard fixed overhead is $18 a unit. What is the transfer price per unit? Give your answer to the nearest $.",
      answer: { value: 69, dp: 0, unit: "$" },
      steps: [
        "Standard full cost = $42 + $18 = $60.",
        "Transfer price = $60 x 1.15 = $69."
      ],
      why: "A full cost plus price adds the mark-up to variable and fixed cost together; using standard cost keeps the supplier's inefficiencies out of the price.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2b-05", o: "e2b", type: "num", marks: 2, diff: 3,
      stem: "Division Penzaro can make 12,000 units a year. Outside customers will buy 9,000 units at $50 each, and the variable cost is $26 a unit. Division Ruvex asks for 5,000 units. What is the minimum average transfer price per unit Penzaro should accept for all 5,000 units? Give your answer to two decimal places.",
      answer: { value: 35.6, dp: 2, unit: "$" },
      steps: [
        "Spare capacity = 12,000 − 9,000 = 3,000 units; these cost only variable cost: 3,000 x $26 = $78,000.",
        "The other 2,000 units displace outside sales, so each needs $26 + ($50 − $26) = $50: 2,000 x $50 = $100,000.",
        "Total minimum = $78,000 + $100,000 = $178,000.",
        "Average = $178,000 ÷ 5,000 = $35.60."
      ],
      why: "Units made from spare capacity need only variable cost; units that replace outside sales also need the lost contribution, so the minimum is a blend.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2b-06", o: "e2b", type: "num", marks: 2, diff: 3,
      stem: "Division Ardisca's machine hours are fully used. A component needs 3 machine hours and has a variable cost of $20. The hours would otherwise be used for a product earning contribution of $9 per machine hour. What is the minimum transfer price per component? Give your answer to the nearest $.",
      answer: { value: 47, dp: 0, unit: "$" },
      steps: [
        "Opportunity cost = 3 hours x $9 contribution per hour = $27.",
        "Minimum = variable cost $20 + opportunity cost $27 = $47."
      ],
      why: "When a scarce resource is fully used, supplying internally gives up the contribution that resource would earn elsewhere, so the minimum is marginal cost plus that lost contribution.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2b-07", o: "e2b", type: "mc", marks: 2, diff: 1,
      stem: "Which basis for a transfer price passes the supplying division's inefficiencies on to the buying division?",
      options: [
        "Actual full cost",
        "Market price less costs saved",
        "Standard variable cost",
        "Standard full cost plus a mark-up"
      ],
      answer: 0,
      wrong: {
        1: "The market price does not move with the supplier's own costs.",
        2: "Standard cost is set in advance, so overspending stays with the supplier.",
        3: "This is also on standard cost, so the supplier's overspending is not passed on."
      },
      why: "An actual cost price rises whenever the supplier overspends, so its waste is charged to the buyer and the supplier has little reason to control costs.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2b-08", o: "e2b", type: "match", marks: 2, diff: 2,
      stem: "Match each situation of a supplying division to its minimum transfer price.",
      rows: [
        "Spare capacity; an outside market exists for the item.",
        "Full capacity; a perfect outside market; no costs saved on internal sales.",
        "Full capacity; internal sales save $3 a unit of selling costs."
      ],
      cols: ["Variable cost", "Market price", "Market price less $3"],
      answer: [0, 1, 2],
      why: "With spare capacity no contribution is lost, so variable cost is the floor. At full capacity the floor is the market price, less any costs saved by selling inside.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2b-09", o: "e2b", type: "num", marks: 2, diff: 2,
      stem: "Division Eskova supplies 30,000 units a year to Division Fromira under a two-part tariff: the variable cost of $12 a unit plus a fixed fee of $150,000 a year. What is the total annual charge to Fromira? Give your answer to the nearest $.",
      answer: { value: 510000, dp: 0, unit: "$" },
      steps: [
        "Variable charge = 30,000 x $12 = $360,000.",
        "Total = $360,000 + $150,000 fixed fee = $510,000."
      ],
      why: "A two-part tariff charges marginal cost on each unit, so the buyer's decisions use the true variable cost, plus a fixed fee each period towards the supplier's fixed costs and profit.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2b-10", o: "e2b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following describes dual pricing?",
      options: [
        "Both divisions use the outside market price for every transfer",
        "The buyer pays variable cost plus a fixed fee each period",
        "The price is agreed by the managers and approved by head office",
        "Seller credited at cost plus; buyer charged marginal cost"
      ],
      answer: 3,
      wrong: {
        0: "One price used by both divisions is not dual pricing.",
        1: "This is a two-part tariff.",
        2: "This is a negotiated transfer price."
      },
      why: "Under dual pricing each division sees a different price: the seller earns a profit and the buyer decides on marginal cost; the difference is held in a group account and removed on consolidation.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2b-11", o: "e2b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about market-based transfer prices are correct?",
      options: [
        "They are fair to both divisions where a perfect outside market exists",
        "They work well even when no outside market exists for the item",
        "They should be reduced by costs the supplier saves on internal sales",
        "A supplier with spare capacity should refuse any price below market price",
        "They remove any need for negotiation in an imperfect market"
      ],
      answer: [0, 2],
      wrong: {
        1: "Without an outside market there is no market price to use.",
        3: "With spare capacity the supplier gains from any price above variable cost.",
        4: "In an imperfect market there is no single price, so negotiation is still needed."
      },
      why: "In a perfect market neither division can do better outside, so the market price is fair and goal congruent; costs avoided on internal sales, such as selling costs, are deducted.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2b-12", o: "e2b", type: "num", marks: 2, diff: 3,
      stem: "Division Glydon is at full capacity making a standard unit that sells outside for $70 at a variable cost of $38. Another division wants a modified version that would replace one standard unit each and cost $4 a unit more in variable cost. There is no outside market for the modified version. What is the minimum transfer price per modified unit? Give your answer to the nearest $.",
      answer: { value: 74, dp: 0, unit: "$" },
      steps: [
        "Variable cost of a modified unit = $38 + $4 = $42.",
        "Contribution lost on the standard unit given up = $70 − $38 = $32.",
        "Minimum = $42 + $32 = $74."
      ],
      why: "The minimum is the marginal cost of the item actually supplied plus the contribution the supplier loses on the outside sale it gives up.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2b-13", o: "e2b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: With a transfer price at full cost, the buying division treats the supplier's fixed overhead as a variable cost. 2: Basing a cost-based transfer price on standard cost leaves the supplier responsible for its own inefficiency. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: {
        0: "Statement 2 is also true: overspending against standard is not passed on.",
        1: "Statement 1 is also true: fixed costs per unit become part of the buyer's unit cost.",
        3: "Both statements are true."
      },
      why: "A full-cost price charges fixed overhead per unit, so to the buyer it varies with units bought. Standard cost is set in advance, so any overspending stays with the supplier.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2b-14", o: "e2b", type: "mc", marks: 2, diff: 2,
      stem: "Division Hurvane has spare capacity and makes a part at a variable cost of $25. Division Idrella, free to buy outside, can buy the part for $41. Which transfer price would lead both managers to trade inside the group?",
      options: ["$22", "$34", "$44", "$52"],
      answer: 1,
      wrong: {
        0: "Below Hurvane's $25 variable cost: Hurvane would lose money on each part and refuse.",
        2: "Above Idrella's $41 outside price: Idrella would buy outside.",
        3: "Well above the outside price, so Idrella would buy outside."
      },
      why: "Any price between the minimum ($25, variable cost, as there is spare capacity) and the maximum ($41, the outside price) leaves both divisions better off trading inside; $34 lies in that range.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2b-15", o: "e2b", type: "num", marks: 2, diff: 2,
      stem: "Division Jarvix sells its finished product for $95. For each product it buys one component from another division and incurs further variable costs of $48; its other costs are fixed. Jarvix could buy the component outside for $52. What is the maximum transfer price per component Jarvix should pay? Give your answer to the nearest $.",
      answer: { value: 47, dp: 0, unit: "$" },
      steps: [
        "Net marginal revenue = $95 − $48 = $47.",
        "Outside price = $52.",
        "Maximum = lower of $47 and $52 = $47."
      ],
      why: "Jarvix would lose money on each product if it paid more than its net marginal revenue, even though the outside price is higher, so the maximum is the lower of the two.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2c-01", o: "e2c", type: "num", marks: 2, diff: 2,
      stem: "Division Kenvara makes a part at a variable cost of $22 and transfers it at full cost plus 20%, $38. It has spare capacity and no outside customers for the part. Division Lydrix needs 5,000 parts and buys them outside at $33 each. By how much does group profit fall because Lydrix buys outside rather than inside? Give your answer to the nearest $.",
      answer: { value: 55000, dp: 0, unit: "$" },
      steps: [
        "Group cost if made inside = Kenvara's variable cost: 5,000 x $22 = $110,000 (fixed costs are incurred either way).",
        "Group cost if bought outside = 5,000 x $33 = $165,000.",
        "Fall in group profit = $165,000 − $110,000 = $55,000."
      ],
      why: "The transfer price is irrelevant to the group: it compares the outside price with the variable cost of making inside, as Kenvara's spare capacity means no contribution is lost.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2c-02", o: "e2c", type: "num", marks: 2, diff: 3,
      stem: "Division Merovan is offered a one-off order for 800 finished units at $120 each. Each unit needs a component from Division Nanvolt, transferred at $95, plus $34 of Merovan's own variable costs. Nanvolt has spare capacity and its variable cost per component is $51. Merovan rejects the order. How much contribution does the group lose as a result? Give your answer to the nearest $.",
      answer: { value: 28000, dp: 0, unit: "$" },
      steps: [
        "Merovan's view: $120 − $34 − $95 = −$9 a unit, so it rejects.",
        "Group view: $120 − $34 − $51 = $35 contribution a unit.",
        "Contribution lost = 800 x $35 = $28,000."
      ],
      why: "To the group only variable costs matter; the $95 price turns Nanvolt's fixed costs and profit into a cost for Merovan, so Merovan rejects an order that would add to group contribution.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2c-03", o: "e2c", type: "mc", marks: 2, diff: 1,
      stem: "A transfer price is raised by $6 a unit on 12,000 units a year. No other decision changes. What is the effect?",
      options: [
        "Supplier's profit up $72,000; group profit up $72,000",
        "Supplier's profit up $72,000; buyer's profit unchanged",
        "Buyer's profit down $72,000; group profit down $72,000",
        "Supplier's profit up $72,000; buyer's profit down $72,000"
      ],
      answer: 3,
      wrong: {
        0: "The buyer pays the extra $72,000, so the group as a whole gains nothing.",
        1: "Every dollar more the supplier receives is a dollar more the buyer pays.",
        2: "The supplier gains what the buyer loses, so group profit is unchanged."
      },
      why: "12,000 x $6 = $72,000 moves from the buyer to the supplier. Transfer prices cancel out, so group profit changes only if decisions change.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2c-04", o: "e2c", type: "num", marks: 2, diff: 2,
      stem: "Division Wexalia earns controllable profit of $240,000 on capital employed of $1,600,000. Head office raises the price of the 16,000 units it transfers each year to another division by $5 a unit; volumes and costs do not change. What is Wexalia's new ROI? Give your answer as a percentage to one decimal place.",
      answer: { value: 20, dp: 1, unit: "%" },
      steps: [
        "Extra profit = 16,000 x $5 = $80,000.",
        "New profit = $240,000 + $80,000 = $320,000.",
        "New ROI = $320,000 ÷ $1,600,000 x 100 = 20.0%."
      ],
      why: "Wexalia's ROI rises from 15% to 20% with no change in its efficiency: a transfer price can make a division look better or worse on its own.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2c-05", o: "e2c", type: "mc", marks: 2, diff: 3,
      stem: "Division Ormvale sells all its output outside at $60 a unit; its variable cost is $35. Head office makes it supply Division Pelvaro at a transfer price of $45. Pelvaro could buy the same item outside for $58. From the group's point of view, which is correct?",
      options: [
        "Supply inside: the group saves $23 a unit",
        "Supply inside: the group saves $13 a unit",
        "Pelvaro should buy outside: the group gains $2 a unit",
        "The group is indifferent between the two"
      ],
      answer: 2,
      wrong: {
        0: "This compares $58 with variable cost and ignores the $25 contribution Ormvale gives up on each lost outside sale.",
        1: "This uses the $45 transfer price, which cancels out for the group.",
        3: "The group's cost of supplying inside ($60) differs from the outside price ($58)."
      },
      why: "Ormvale is at full capacity, so supplying inside costs the group $35 + $25 lost contribution = $60, more than the $58 Pelvaro pays outside. Buying outside gains $2 a unit.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2c-06", o: "e2c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the effects of transfer prices true or false?",
      rows: [
        "A division's ROI can rise purely because the transfer price on its sales rose.",
        "If a buying division buys outside at less than the transfer price, group profit always rises.",
        "Transfer prices based on actual cost give the supplier little reason to control costs.",
        "Judging a manager on profit after an imposed transfer price may judge them on something they cannot control."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "The price moves profit, so ROI can change without real change. Group profit rises only if the outside price is below the supplier's marginal plus opportunity cost. Actual cost passes on waste. An imposed price is outside the manager's control.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2c-07", o: "e2c", type: "mr", marks: 2, diff: 2,
      stem: "A transfer price is set at full cost plus a mark-up. The supplier has spare capacity and the buyer is free to buy outside. Which TWO of the following are likely results?",
      options: [
        "The buyer buys outside at a price below the transfer price but above the supplier's variable cost",
        "The supplier refuses to sell inside at the transfer price",
        "Group profit rises because the supplier's profit rises",
        "The buyer rejects orders for its own product that would add to group contribution",
        "The buyer's reported profit is overstated"
      ],
      answer: [0, 3],
      wrong: {
        1: "The price covers full cost and a profit, so the supplier is happy to sell.",
        2: "The supplier's gain is the buyer's cost; group profit does not rise from the price itself.",
        4: "A high price understates the buyer's profit, not overstates it."
      },
      why: "Full cost plus turns the supplier's fixed costs and profit into a variable cost for the buyer, so it may buy outside or turn down work even where the group would gain.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2c-08", o: "e2c", type: "num", marks: 2, diff: 3,
      stem: "Division Quarvex sells all it makes outside at $80 a unit; its variable cost is $50. Division Rodvessa needs 2,500 units and can buy them outside at $72. By how much is group profit higher if Rodvessa buys outside rather than from Quarvex? Give your answer to the nearest $.",
      answer: { value: 20000, dp: 0, unit: "$" },
      steps: [
        "Group cost per unit of supplying inside = variable cost $50 + lost contribution ($80 − $50) $30 = $80.",
        "Outside price = $72, so buying outside saves $80 − $72 = $8 a unit.",
        "Gain to the group = 2,500 x $8 = $20,000."
      ],
      why: "At full capacity each internal unit costs the group its variable cost plus the outside contribution given up; when the outside price is lower, buying outside is the goal-congruent choice.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2c-09", o: "e2c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: A supplying division judged on profit will prefer a high transfer price. 2: A transfer price that moves profit from one division to another changes the two divisions' total profit. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is false: the profit one gains the other loses, so the total is unchanged.",
        2: "Statement 2 is false, so both cannot be correct.",
        3: "Statement 1 is true: a higher price raises the supplier's profit on each internal sale."
      },
      why: "A higher price raises the supplier's profit and lowers the buyer's by the same amount, so the supplier prefers it while the combined profit stays the same.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2c-10", o: "e2c", type: "mc", marks: 2, diff: 2,
      stem: "Division Otravia transfers all its output to Division Shalvek at actual full cost. This year Otravia wasted materials and its costs ran $90,000 over standard. What is the effect on the divisions' reported profits?",
      options: [
        "Otravia's profit falls by $90,000; Shalvek's is unaffected",
        "Shalvek's profit falls by $90,000; Otravia's is unaffected",
        "Each division's profit falls by $45,000",
        "Neither profit changes, as the cost cancels out"
      ],
      answer: 1,
      wrong: {
        0: "At actual cost Otravia recovers whatever it spends, so the overrun is passed on.",
        2: "Nothing splits the overrun: the whole actual cost is charged on.",
        3: "Group profit falls by $90,000; the extra cost is real and lands on Shalvek."
      },
      why: "An actual cost price charges the buyer whatever the supplier spends, so Shalvek bears Otravia's waste, and Otravia's manager is not held to account for it.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2c-11", o: "e2c", type: "num", marks: 2, diff: 2,
      stem: "Division Tolvanta sells 10,000 units a year at $65 each. For each unit it buys a component from another division at a transfer price of $30 and spends $18 of its own variable costs; its fixed costs are $60,000 a year. What is Tolvanta's annual profit? Give your answer to the nearest $.",
      answer: { value: 110000, dp: 0, unit: "$" },
      steps: [
        "Contribution per unit = $65 − $30 − $18 = $17.",
        "Total contribution = 10,000 x $17 = $170,000.",
        "Profit = $170,000 − $60,000 = $110,000."
      ],
      why: "For the buying division the transfer price is a variable cost per unit like any other, so it is deducted in full in working out the division's contribution and profit.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2c-12", o: "e2c", type: "mc", marks: 2, diff: 2,
      stem: "A supplier with spare capacity makes a part at a variable cost of $26. The buying division can buy the part outside for $39. Which range of transfer prices avoids a decision that harms the group?",
      options: ["Only exactly $26", "$26 to $39", "$39 to $52", "Anything below $26"],
      answer: 1,
      wrong: {
        0: "Any price up to $39 also keeps the work inside; $26 alone leaves the supplier no profit.",
        2: "Above $39 the buyer would buy outside, paying more than the group's $26 cost.",
        3: "Below $26 the supplier would lose on each part and refuse to supply."
      },
      why: "Between the supplier's minimum (variable cost, as capacity is spare) and the buyer's maximum (its outside price), both divisions gain from trading inside, which is best for the group.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2c-13", o: "e2c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a way in which a badly set transfer price can harm the group?",
      options: [
        "The buyer buys outside when making inside is cheaper for the group",
        "Internal sales and purchases are removed in the group's results",
        "The buyer rejects orders that would add to group contribution",
        "The supplier sells inside when an outside sale would earn more"
      ],
      answer: 1,
      wrong: {
        0: "This is a classic harm: the group pays an outside price above its own variable cost.",
        2: "This happens when a high price makes a profitable order look like a loss to the buyer.",
        3: "This happens when a low price, often imposed, keeps output inside at a lower return."
      },
      why: "Removing internal sales and purchases on consolidation is normal and does no harm; the damage comes from decisions the price distorts.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2c-14", o: "e2c", type: "match", marks: 2, diff: 3,
      stem: "In each case the buying division buys outside instead of from the supplying division. Is the group better or worse off as a result?",
      rows: [
        "Supplier has spare capacity, variable cost $30; outside price $36.",
        "Supplier at full capacity, sells outside at $50, variable cost $30; outside price $44.",
        "Supplier has spare capacity, variable cost $30; outside price $27.",
        "Supplier at full capacity, sells outside at $50, variable cost $30; outside price $55."
      ],
      cols: ["Group better off", "Group worse off"],
      answer: [1, 0, 0, 1],
      why: "With spare capacity the group's cost of making is $30; at full capacity it is $30 + $20 lost contribution = $50. Buying outside helps only when the outside price is below that cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2c-15", o: "e2c", type: "mc", marks: 2, diff: 2,
      stem: "Division Upraxa supplies most of its output to Division Varlune at a price Upraxa's manager sets well above market price; Varlune must buy inside. Upraxa reports an ROI of 28% and Varlune 6%. What should head office conclude before rewarding the managers?",
      options: [
        "Upraxa is far better managed and should be rewarded",
        "Varlune should be closed as it earns below the cost of capital",
        "Both ROIs reflect the price; restate them at market price",
        "The difference reflects only the size of the two divisions"
      ],
      answer: 2,
      wrong: {
        0: "Upraxa's ROI is lifted by a price above market, not necessarily by good management.",
        1: "Varlune's low ROI may be caused by the high price it is forced to pay.",
        3: "ROI is a relative measure; the gap comes from the price, not size."
      },
      why: "A price above market moves profit from Varlune to Upraxa, so neither ROI fairly measures its manager; recalculating at a market-based price shows their real performance.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2d-01", o: "e2d", type: "num", marks: 2, diff: 2,
      stem: "Division Wenvora, in a country with a 35% tax rate, sells 15,000 units a year to Division Yardella, in a country with a 20% tax rate. The transfer price is cut from $60 to $52, within the arm's length range. There are no import duties. By how much does the group's total tax fall? Give your answer to the nearest $.",
      answer: { value: 18000, dp: 0, unit: "$" },
      steps: [
        "Profit moved from Wenvora to Yardella = 15,000 x ($60 − $52) = $120,000.",
        "Tax saved by Wenvora = $120,000 x 35% = $42,000.",
        "Extra tax for Yardella = $120,000 x 20% = $24,000.",
        "Net saving = $42,000 − $24,000 = $18,000."
      ],
      why: "Lowering the price moves taxable profit from the high-tax seller to the low-tax buyer; the saving is the profit moved times the difference in tax rates (15%).",
      rev: ["solve", "fact"]
    },
    {
      id: "e2d-02", o: "e2d", type: "num", marks: 2, diff: 2,
      stem: "Division Abrevo imports 25,000 units a year from another division of its group. Its country charges import duty of 8% of the transfer price. The price is cut from $50 to $44 a unit, within the arm's length range. Ignoring tax, by how much does the import duty fall each year? Give your answer to the nearest $.",
      answer: { value: 12000, dp: 0, unit: "$" },
      steps: [
        "Fall in the value imported = 25,000 x ($50 − $44) = $150,000.",
        "Duty saved = $150,000 x 8% = $12,000."
      ],
      why: "Duty charged on the value of imports falls when the transfer price into that country falls.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2d-03", o: "e2d", type: "mc", marks: 2, diff: 1,
      stem: "A division in a low-tax country sells goods to a division of the same group in a high-tax country. Leaving other factors aside, which transfer price minimises the group's tax?",
      options: [
        "A price equal to the seller's variable cost",
        "A high transfer price, within the arm's length range",
        "Any price, as tax depends only on group profit",
        "A low transfer price, within the arm's length range"
      ],
      answer: 1,
      wrong: {
        0: "A low price leaves more profit in the high-tax buyer's country, raising tax.",
        2: "Each country taxes the profit of the division there, so the split matters.",
        3: "A low price moves profit into the high-tax country, which raises tax."
      },
      why: "A high price raises the profit of the low-tax seller and cuts the profit of the high-tax buyer, so less tax is paid overall, as long as the price remains defensible at arm's length.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2d-04", o: "e2d", type: "mc", marks: 2, diff: 1,
      stem: "Tax authorities expect prices for goods traded between divisions in different countries to be set at ________ prices. Which words correctly complete this sentence?",
      options: ["marginal cost", "negotiated", "dual", "arm's length"],
      answer: 3,
      wrong: {
        0: "A marginal cost price would usually move profit out of the selling country.",
        1: "Divisions may negotiate, but the authorities judge the result against independent prices.",
        2: "Dual pricing gives two prices and is an internal device, not a tax rule."
      },
      why: "Under the arm's length principle, set out in the OECD guidelines, the price should be what unrelated parties would agree for the same goods in the same conditions.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2d-05", o: "e2d", type: "mr", marks: 2, diff: 2,
      stem: "A group's division operates in a country that strictly limits the dividends that may be paid abroad. Which TWO of the following are reasons the group might set a high transfer price on goods it sells to that division?",
      options: [
        "It moves cash out of the country as payment for goods",
        "It lowers any import duty charged on the goods",
        "It is always accepted by that country's tax authority",
        "It reduces the profit, and so the cash, trapped in the country",
        "It raises the reported profit of the division there"
      ],
      answer: [0, 3],
      wrong: {
        1: "A higher price raises duty charged on the value of imports.",
        2: "The tax authority can challenge a price above arm's length.",
        4: "A higher price paid by that division lowers its profit."
      },
      why: "Where dividends are blocked, paying a higher price for goods is another way to move funds out, and it leaves less profit to be trapped in the country.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2d-06", o: "e2d", type: "match", marks: 2, diff: 2,
      stem: "Taking each factor on its own, would a group want a high or a low transfer price on goods it sends to its division in Country Z?",
      rows: [
        "Country Z's tax rate is higher than the seller's.",
        "Country Z charges import duty on the value of goods.",
        "Country Z blocks dividends paid abroad.",
        "Country Z's tax rate is lower than the seller's."
      ],
      cols: ["High", "Low"],
      answer: [0, 1, 0, 1],
      why: "A high price cuts profit in a high-tax country and moves cash out of one blocking dividends; a low price cuts duty on value and leaves more profit in a low-tax country.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2d-07", o: "e2d", type: "mc", marks: 2, diff: 2,
      stem: "Kestrova Group owns 60% of a subsidiary abroad; local investors own the rest. The group sets a low price on goods the subsidiary sells to the parent, moving profit out of the subsidiary. Who loses most directly?",
      options: [
        "The subsidiary's local minority shareholders",
        "The parent's own shareholders",
        "The buying division in the parent's country",
        "Customers of the parent company"
      ],
      answer: 0,
      wrong: {
        1: "The parent's shareholders gain, as profit is moved to the parent.",
        2: "The buying division pays less, so its profit rises.",
        3: "The internal price does not directly change what outside customers pay."
      },
      why: "Moving profit out of a part-owned subsidiary cuts the profit, and so the dividends, of its minority shareholders, which local law or the investors may challenge.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2d-08", o: "e2d", type: "num", marks: 2, diff: 3,
      stem: "Division Brynax, taxed at 40%, sells 10,000 units a year to Division Corlavi, taxed at 10%. Corlavi's country charges import duty of 5% of the transfer price; the duty is not deductible for tax. The price is cut from $90 to $80, within the arm's length range. By how much does the group's total of tax and duty fall each year? Give your answer to the nearest $.",
      answer: { value: 35000, dp: 0, unit: "$" },
      steps: [
        "Profit moved from Brynax to Corlavi = 10,000 x $10 = $100,000.",
        "Brynax's tax falls by $100,000 x 40% = $40,000.",
        "Corlavi's tax rises by $100,000 x 10% = $10,000.",
        "Duty falls by $100,000 x 5% = $5,000.",
        "Net fall = $40,000 − $10,000 + $5,000 = $35,000."
      ],
      why: "The lower price moves taxable profit to the low-tax country and lowers the value on which duty is charged, so both effects cut the group's payments.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2d-09", o: "e2d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: Many tax authorities follow the OECD's transfer pricing guidelines. 2: A group that sets prices outside the arm's length range risks its profits being adjusted and penalties being charged. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: {
        0: "Statement 2 is also true: authorities can substitute an arm's length price.",
        1: "Statement 1 is also true: the OECD guidelines are widely used.",
        3: "Both statements are true."
      },
      why: "The OECD guidelines set out the arm's length principle that most tax authorities use, and prices outside it can be adjusted, with extra tax and penalties.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2d-10", o: "e2d", type: "mc", marks: 2, diff: 3,
      stem: "Dara manages Division Elvessa in a low-tax country. Elvessa buys goods from the parent, in a high-tax country, at prices set by the group near the bottom of the arm's length range to save tax. Elvessa's ROI is the highest in the group. How should head office judge Dara's performance?",
      options: [
        "On the high ROI as reported, since the group's prices are all lawful",
        "On profit after a share of the parent's tax saving",
        "On the group's total profit rather than Elvessa's",
        "On results restated at a neutral price, plus targets she controls"
      ],
      answer: 3,
      wrong: {
        0: "Lawful or not, the price was set for tax and lifts Elvessa's ROI regardless of Dara's work.",
        1: "Sharing the tax saving would still reward her for a decision she did not make.",
        2: "Group profit depends on many divisions and does not isolate her performance."
      },
      why: "Prices set for tax distort divisional results, so a manager should be judged on figures restated at a neutral or market price and on measures within her control.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2d-11", o: "e2d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following matter in setting transfer prices between countries but not in setting them within one country?",
      options: [
        "Differences in tax rates",
        "Goal congruence between divisions",
        "Recording goods moving between divisions",
        "Limits on moving funds abroad",
        "Divisional autonomy"
      ],
      answer: [0, 3],
      wrong: {
        1: "Goal congruence is an aim of every transfer pricing system.",
        2: "Every system records internal transfers.",
        4: "Autonomy matters in any decentralised group, at home or abroad."
      },
      why: "Different tax rates and exchange controls arise only when divisions are in different countries; goal congruence, recording and autonomy apply to every system.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2d-12", o: "e2d", type: "mc", marks: 2, diff: 2,
      stem: "Division Felvaro, in Country F, sells goods to Division Gormexa in Country G. The transfer price is fixed in Country F's currency. Country G's currency then weakens against Country F's. What is the effect, measured in each division's own currency?",
      options: [
        "Gormexa pays more for the goods; Felvaro's revenue is unchanged",
        "Felvaro receives less for the goods; Gormexa's cost is unchanged",
        "Both divisions are unaffected",
        "Gormexa pays less for the goods; Felvaro receives more"
      ],
      answer: 0,
      wrong: {
        1: "The price is fixed in Felvaro's currency, so Felvaro's revenue does not move.",
        2: "Gormexa must find more of its own currency to pay the fixed price.",
        3: "A weaker currency makes a price fixed in the other currency dearer, not cheaper."
      },
      why: "The division whose currency is not used for the price bears the exchange risk: Gormexa needs more of its weaker currency to pay a price fixed in Country F's currency.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2d-13", o: "e2d", type: "num", marks: 2, diff: 3,
      stem: "Division Heskara, taxed at 30%, makes 20,000 units a year at a total cost of $600,000 and sells them all to Division Ilamora, taxed at 15%, at $45 a unit. Ilamora sells the units for $70 each and has other costs of $200,000. There are no import duties. What is the group's total tax on these two divisions' profits? Give your answer to the nearest $.",
      answer: { value: 135000, dp: 0, unit: "$" },
      steps: [
        "Heskara's profit = 20,000 x $45 − $600,000 = $900,000 − $600,000 = $300,000; tax at 30% = $90,000.",
        "Ilamora's profit = 20,000 x $70 − $900,000 − $200,000 = $1,400,000 − $1,100,000 = $300,000; tax at 15% = $45,000.",
        "Total tax = $90,000 + $45,000 = $135,000."
      ],
      why: "Each division is taxed on its own profit, which depends on the transfer price: it is Heskara's revenue and part of Ilamora's cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2d-14", o: "e2d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is the LEAST appropriate basis for choosing a transfer price between divisions in different countries?",
      options: [
        "The price unrelated parties would agree for the same goods in the same conditions",
        "The costs and risks each division bears",
        "Shifting profit to a low-tax country whatever value is created there",
        "A price stable enough for managers to plan with"
      ],
      answer: 2,
      wrong: {
        0: "This is the arm's length price that tax authorities expect.",
        1: "Reflecting each division's functions and risks is how arm's length prices are judged.",
        3: "Stability helps planning and fair measurement, and is consistent with arm's length."
      },
      why: "Moving profit where no value is created breaks the arm's length principle, risks adjustments and penalties, and can damage the group's reputation.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2d-15", o: "e2d", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about international transfer pricing true or false?",
      rows: [
        "Lowering a transfer price into a country with duty on the value of imports lowers the duty.",
        "Tax authorities must accept whatever transfer price a group sets.",
        "Prices set to save tax have no effect on how divisional managers are judged.",
        "A transfer price can be used to move funds out of a country that limits dividends."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 1, 0],
      why: "Duty on value falls with the price. Authorities apply the arm's length rule. Tax-driven prices distort divisional profit and so the judgement of managers. Paying for goods moves cash out where dividends are blocked.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2e-01", o: "e2e", type: "num", marks: 2, diff: 1,
      stem: "Division Jesvane earned controllable profit of $432,000 on capital employed of $2,700,000. What is its return on investment? Give your answer as a percentage to one decimal place.",
      answer: { value: 16, dp: 1, unit: "%" },
      steps: ["ROI = $432,000 ÷ $2,700,000 x 100 = 16.0%."],
      why: "ROI is controllable profit divided by the capital employed in the division, shown as a percentage.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2e-02", o: "e2e", type: "num", marks: 2, diff: 1,
      stem: "Division Kirvella earned controllable profit of $432,000 on capital employed of $2,700,000. The group's cost of capital is 11%. What is Kirvella's residual income? Give your answer to the nearest $.",
      answer: { value: 135000, dp: 0, unit: "$" },
      steps: [
        "Imputed interest = $2,700,000 x 11% = $297,000.",
        "RI = $432,000 − $297,000 = $135,000."
      ],
      why: "Residual income is controllable profit less an imputed interest charge at the cost of capital on the capital employed.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2e-03", o: "e2e", type: "mc", marks: 2, diff: 2,
      stem: "A division's current ROI is 20% and the group's cost of capital is 12%. Its manager is offered a project with an ROI of 16%. How would the manager decide if judged on ROI, and if judged on RI?",
      options: [
        "Accept under ROI; accept under RI",
        "Accept under ROI; reject under RI",
        "Reject under ROI; accept under RI",
        "Reject under ROI; reject under RI"
      ],
      answer: 2,
      wrong: {
        0: "16% is below the current 20%, so the division's ROI would fall and the manager would reject it.",
        1: "This is the wrong way round: RI rises because 16% beats 12%; ROI falls.",
        3: "Under RI the project adds 4% of its capital above the charge, so RI rises."
      },
      why: "The project lowers the division's ROI (16% < 20%) but earns more than the 12% cost of capital, so it raises RI. RI gives the goal-congruent answer.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2e-04", o: "e2e", type: "num", marks: 2, diff: 2,
      stem: "Division Lovaria earns controllable profit of $630,000 on capital employed of $3,500,000. It invests $500,000 in a project that adds $70,000 a year to controllable profit. What is Lovaria's ROI including the project? Give your answer as a percentage to one decimal place.",
      answer: { value: 17.5, dp: 1, unit: "%" },
      steps: [
        "Profit with the project = $630,000 + $70,000 = $700,000.",
        "Capital employed = $3,500,000 + $500,000 = $4,000,000.",
        "ROI = $700,000 ÷ $4,000,000 x 100 = 17.5% (down from 18.0%)."
      ],
      why: "The project's own ROI is 14%, below the division's 18%, so adding it pulls the division's ROI down.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2e-05", o: "e2e", type: "num", marks: 2, diff: 2,
      stem: "A project costing $800,000 will add $104,000 a year to a division's controllable profit. The group's cost of capital is 11%. By how much will the project change the division's residual income each year? Give your answer to the nearest $.",
      answer: { value: 16000, dp: 0, unit: "$" },
      steps: [
        "Imputed interest on the project = $800,000 x 11% = $88,000.",
        "Change in RI = $104,000 − $88,000 = $16,000 increase."
      ],
      why: "A project raises RI whenever its profit exceeds the charge for the capital it uses, here by $16,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2e-06", o: "e2e", type: "mc", marks: 2, diff: 2,
      stem: "Division Mordax's reported profit is $390,000, after interest on a group loan of $30,000 and a share of head office costs of $80,000 that the manager cannot influence. Capital employed is $4,000,000. What ROI should be used to judge Mordax's manager?",
      options: ["9.75%", "10.5%", "11.5%", "12.5%"],
      answer: 3,
      wrong: {
        0: "This uses the reported profit, after interest and the uncontrollable head office charge.",
        1: "This adds back the interest only; the head office share is not controllable either.",
        2: "This adds back the head office share only; ROI uses profit before interest."
      },
      why: "Controllable profit before interest = $390,000 + $30,000 + $80,000 = $500,000; ROI = $500,000 ÷ $4,000,000 = 12.5%.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2e-07", o: "e2e", type: "num", marks: 2, diff: 2,
      stem: "A division's only asset cost $900,000 and is depreciated straight line over 6 years with no residual value. It earns $210,000 a year before depreciation. What is the division's ROI in year 5, based on the asset's net book value at the start of that year? Give your answer as a percentage to one decimal place.",
      answer: { value: 20, dp: 1, unit: "%" },
      steps: [
        "Depreciation = $900,000 ÷ 6 = $150,000 a year; profit = $210,000 − $150,000 = $60,000.",
        "Net book value at the start of year 5 = $900,000 − 4 x $150,000 = $300,000.",
        "ROI = $60,000 ÷ $300,000 x 100 = 20.0% (only 6.7% in year 1)."
      ],
      why: "With the same profit each year, ROI rises as net book value falls, so an old asset makes a division look better than a new one doing the same work.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2e-08", o: "e2e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are weaknesses of ROI as a measure of divisional performance?",
      options: [
        "It can lead managers to reject projects that earn more than the cost of capital",
        "It cannot compare divisions of different sizes",
        "It rises as assets age, with no real improvement in performance",
        "It takes no account of the capital a division uses",
        "It requires a cost of capital to be chosen"
      ],
      answer: [0, 2],
      wrong: {
        1: "ROI is a percentage, so it compares divisions of different sizes well; that is RI's weakness.",
        3: "Capital employed is the denominator of ROI.",
        4: "ROI needs no cost of capital; RI does."
      },
      why: "A project below the current ROI lowers it even if it beats the cost of capital, and falling net book value raises ROI as assets age; both can lead to poor decisions.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2e-09", o: "e2e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are weaknesses of residual income as a measure of divisional performance?",
      options: [
        "It discourages projects that earn more than the cost of capital",
        "As an absolute figure, it tends to favour larger divisions",
        "It cannot use different rates for divisions of different risk",
        "It needs a cost of capital to be estimated",
        "It ignores the capital employed in the division"
      ],
      answer: [1, 3],
      wrong: {
        0: "Any project earning above the cost of capital raises RI; that is RI's strength.",
        2: "RI can use a higher rate for a riskier division, which is a strength.",
        4: "RI charges imputed interest on capital employed."
      },
      why: "RI is in dollars, so larger divisions show larger RI, and its imputed charge depends on a cost of capital that must be estimated.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2e-10", o: "e2e", type: "mc", marks: 2, diff: 3,
      stem: "A division's current ROI is 18% and the group's cost of capital is 13%. A project will need capital of $600,000. What is the minimum annual controllable profit the project must earn so that the division's ROI does not fall?",
      options: ["$30,000", "$78,000", "$108,000", "$186,000"],
      answer: 2,
      wrong: {
        0: "This is 5% (18% − 13%) of the capital: the gap between the rates is not a return.",
        1: "This is the return needed at the 13% cost of capital, which keeps RI from falling, not ROI.",
        3: "This is 31% (18% + 13%) of the capital; the rates should not be added."
      },
      why: "ROI does not fall if the project earns at least the current 18%: $600,000 x 18% = $108,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2e-11", o: "e2e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: Residual income can be worked out with a higher cost of capital for a riskier division. 2: Residual income is better than ROI for comparing divisions of different sizes. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is false: RI is absolute and favours larger divisions.",
        2: "Statement 2 is false, so both cannot be correct.",
        3: "Statement 1 is true: the imputed rate can reflect each division's risk."
      },
      why: "RI's imputed charge can use a risk-adjusted rate, but because RI is in dollars it is ROI, a percentage, that compares divisions of different sizes better.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2e-12", o: "e2e", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about ROI and residual income true or false?",
      rows: [
        "Profit used for ROI is measured before interest.",
        "A project earning more than the cost of capital raises the division's RI.",
        "With profit unchanged, using gross book value as capital employed makes ROI rise as assets age.",
        "ROI and RI on net book value both rise as assets depreciate, other things equal."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "ROI uses profit before interest; any return above the imputed charge raises RI. Gross book value does not fall with age, which is why it avoids the old-asset problem; net book value does fall.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2e-13", o: "e2e", type: "num", marks: 2, diff: 3,
      stem: "A division's only asset cost $800,000 and is depreciated straight line over 4 years with no residual value. It earns $290,000 a year before depreciation. The cost of capital is 10%, charged on net book value at the start of each year. What is the division's residual income in year 2? Give your answer to the nearest $.",
      answer: { value: 30000, dp: 0, unit: "$" },
      steps: [
        "Depreciation = $800,000 ÷ 4 = $200,000; profit = $290,000 − $200,000 = $90,000.",
        "Net book value at the start of year 2 = $800,000 − $200,000 = $600,000.",
        "Imputed interest = $600,000 x 10% = $60,000.",
        "RI = $90,000 − $60,000 = $30,000."
      ],
      why: "RI charges interest on net book value, which falls each year, so RI also rises as the asset ages (from $10,000 in year 1 to $70,000 in year 4 here).",
      rev: ["solve", "fact"]
    },
    {
      id: "e2e-14", o: "e2e", type: "mc", marks: 2, diff: 2,
      stem: "Isolde's bonus depends on her division's ROI, now 22%. She is offered a project with an ROI of 17%; the group's cost of capital is 14%. What is she likely to do, and with what effect?",
      options: [
        "Reject it; the group loses a project above its cost of capital",
        "Accept it; the group gains a project above its cost of capital",
        "Accept it; her division's ROI rises",
        "Reject it; the group avoids a project below its cost of capital"
      ],
      answer: 0,
      wrong: {
        1: "The project would cut her ROI from 22%, so she is unlikely to accept it.",
        2: "A 17% project lowers a 22% ROI; it cannot raise it.",
        3: "17% is above the 14% cost of capital, so the project is worth having."
      },
      why: "ROI makes her reject a project that lowers her division's 22% return, though at 17% it beats the 14% cost of capital: a dysfunctional decision that RI would avoid.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2e-15", o: "e2e", type: "mc", marks: 2, diff: 2,
      stem: "Which measure of capital employed stops a division's ROI rising just because its assets get older?",
      options: [
        "Net book value at the start of the year",
        "Net book value at the end of the year",
        "Average net book value for the year",
        "Gross book value"
      ],
      answer: 3,
      wrong: {
        0: "Opening net book value falls each year as depreciation builds up.",
        1: "Closing net book value falls even faster than the opening figure.",
        2: "An average of falling values still falls each year."
      },
      why: "Gross book value is original cost before depreciation, so it does not shrink as assets age, though it still does not reflect current replacement cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2f-01", o: "e2f", type: "num", marks: 2, diff: 2,
      stem: "Division Netvora earns controllable profit of $180,000. Its assets cost $2,400,000 and have accumulated depreciation of $1,600,000. What is Netvora's ROI based on the gross book value of its assets? Give your answer as a percentage to one decimal place.",
      answer: { value: 7.5, dp: 1, unit: "%" },
      steps: [
        "Gross book value = cost = $2,400,000.",
        "ROI = $180,000 ÷ $2,400,000 x 100 = 7.5% (against 22.5% on net book value of $800,000)."
      ],
      why: "Gross book value ignores accumulated depreciation, so old assets do not flatter the ROI; Netvora's 22.5% on net book value comes largely from old assets.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2f-02", o: "e2f", type: "mc", marks: 2, diff: 2,
      stem: "Two divisions of a group are shown in the table. The group's cost of capital is 12%. Which statement is correct?",
      table: { caption: "Divisional results", head: ["Division", "Controllable profit", "Capital employed"], rows: [["Oakvanta", "$300,000", "$1,500,000"], ["Pinvalla", "$900,000", "$6,000,000"]] },
      options: [
        "Oakvanta has the higher ROI and the higher RI",
        "Pinvalla has the higher ROI and the higher RI",
        "Pinvalla has the higher ROI; Oakvanta the higher RI",
        "Oakvanta has the higher ROI; Pinvalla the higher RI"
      ],
      answer: 3,
      wrong: {
        0: "Oakvanta's RI is $120,000, below Pinvalla's $180,000.",
        1: "Pinvalla's ROI is 15%, below Oakvanta's 20%.",
        2: "This reverses both: Oakvanta's ROI is higher and Pinvalla's RI is higher."
      },
      why: "ROI: Oakvanta 20%, Pinvalla 15%. RI: Oakvanta $300,000 − $180,000 = $120,000; Pinvalla $900,000 − $720,000 = $180,000. RI favours the larger division.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2f-03", o: "e2f", type: "num", marks: 2, diff: 1,
      stem: "Division Quenvar earns controllable profit of $1,100,000 on capital employed of $8,000,000. The group's cost of capital is 11%. What is Quenvar's residual income? Give your answer to the nearest $.",
      answer: { value: 220000, dp: 0, unit: "$" },
      steps: [
        "Imputed interest = $8,000,000 x 11% = $880,000.",
        "RI = $1,100,000 − $880,000 = $220,000."
      ],
      why: "RI deducts a charge at the cost of capital on the capital employed; with large capital even a modest ROI (13.75%) gives a large RI.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2f-04", o: "e2f", type: "mr", marks: 2, diff: 2,
      stem: "A group wants to compare the ROI of its divisions fairly. Which TWO adjustments should it make first?",
      options: [
        "Put all divisions on the same depreciation and inventory policies",
        "Deduct each division's share of interest on group loans",
        "Remove head office costs shared out that managers cannot control",
        "Value every division's assets at net book value to reward old assets",
        "Replace ROI with each division's revenue growth"
      ],
      answer: [0, 2],
      wrong: {
        1: "ROI is measured before interest, which reflects group financing, not the division's operations.",
        3: "Net book value is what makes old assets look better; it is the problem, not the fix.",
        4: "Revenue growth ignores costs and capital, so it cannot replace ROI."
      },
      why: "Different accounting policies change profit and capital employed, and arbitrary head office charges are not controllable, so both should be removed before comparing.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2f-05", o: "e2f", type: "mc", marks: 2, diff: 2,
      stem: "Division Ravenza, set up two years ago in a fast-growing market, is investing heavily and earns an ROI of 9%. Division Selmora, in a mature market with old plant, earns 24%. What is the most reasonable conclusion?",
      options: [
        "Selmora's manager is performing far better and should be rewarded more",
        "Ravenza should be closed as its ROI is low",
        "Ravenza's low ROI may reflect heavy new investment for later profit",
        "Both divisions should be set the same ROI target next year"
      ],
      answer: 2,
      wrong: {
        0: "Selmora's high ROI may come from old, written-down assets in a stable market.",
        1: "A new division may earn little now while building for the future.",
        3: "Divisions at different stages of life need targets suited to their position."
      },
      why: "Stage of life, asset age and market differ, so the ROIs are not comparable; each division should be judged against its own plan and with non-financial measures.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2f-06", o: "e2f", type: "match", marks: 2, diff: 2,
      stem: "Match each problem in comparing divisions to its cause.",
      rows: [
        "Division R uses reducing balance depreciation; the others use straight line.",
        "Division P's ROI is high because its machines are almost fully written off.",
        "Division S operates in a country where inflation is very high.",
        "Division Q's profit is low because it must buy inside at above market price."
      ],
      cols: ["Asset age", "Transfer pricing", "Accounting policies", "Economic setting"],
      answer: [2, 0, 3, 1],
      why: "A different depreciation method is an accounting policy; written-off machines are asset age; high inflation is the economic setting; buying inside above market is transfer pricing.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2f-07", o: "e2f", type: "num", marks: 2, diff: 2,
      stem: "The table shows Division Tadvessa's results for the year. What is Tadvessa's controllable profit, the figure used to judge its manager? Give your answer to the nearest $.",
      table: { caption: "Tadvessa: results for the year", head: ["Item", "$"], rows: [["Revenue", "2,000,000"], ["Variable costs", "900,000"], ["Fixed costs the manager controls", "350,000"], ["Fixed costs traceable to Tadvessa but set by head office", "210,000"], ["Share of head office costs", "140,000"]] },
      answer: { value: 750000, dp: 0, unit: "$" },
      steps: ["Controllable profit = $2,000,000 − $900,000 − $350,000 = $750,000."],
      why: "The manager is judged only on what they control, so traceable costs set by head office and shared head office costs are left out.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2f-08", o: "e2f", type: "mc", marks: 2, diff: 2,
      stem: "The table shows Division Velmara's results for the year. What profit should head office use to judge Velmara as an investment, separately from its manager?",
      table: { caption: "Velmara: results for the year", head: ["Item", "$"], rows: [["Revenue", "3,200,000"], ["Variable costs", "1,500,000"], ["Fixed costs the manager controls", "600,000"], ["Fixed costs traceable to Velmara but set by head office", "380,000"], ["Share of head office costs", "250,000"]] },
      options: ["$470,000", "$720,000", "$1,100,000", "$1,700,000"],
      answer: 1,
      wrong: {
        0: "This also deducts the shared head office costs, which would arise even without Velmara.",
        2: "This is controllable profit, used for the manager, not for the division as a whole.",
        3: "This is contribution, before any fixed costs."
      },
      why: "The division is judged on traceable profit: all costs caused by the division, controllable or not ($3,200,000 − $1,500,000 − $600,000 − $380,000 = $720,000), before arbitrary shares of head office costs.",
      rev: ['solve', 'fact']
    },
    {
      id: "e2f-09", o: "e2f", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: When divisions operate in different countries, exchange rate changes can alter reported ROI without any change in local performance. 2: Comparing a division with similar outside businesses can help judge its performance. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: {
        0: "Statement 2 is also true: benchmarking gives an outside yardstick.",
        1: "Statement 1 is also true: translation changes profit and assets in the group's currency.",
        3: "Both statements are true."
      },
      why: "Translating results into the group's currency moves profit and capital with the exchange rate, and benchmarking against similar businesses helps to judge a division in its own market.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2f-10", o: "e2f", type: "mc", marks: 2, diff: 1,
      stem: "Which profit figure is most suitable for judging the performance of a divisional manager?",
      options: [
        "Profit after a share of head office costs",
        "Profit after tax",
        "Controllable profit",
        "Profit after interest on group borrowing"
      ],
      answer: 2,
      wrong: {
        0: "Shares of head office costs are outside the manager's control.",
        1: "Tax depends on group decisions and rates, not on the manager.",
        3: "Group borrowing is a head office decision."
      },
      why: "A manager should be judged only on revenues and costs they can influence, which is controllable profit.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2f-11", o: "e2f", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following could make a comparison of two divisions' ROI misleading?",
      options: [
        "One division's assets are much older than the other's",
        "Both divisions use the same accounting policies",
        "One division operates in a far riskier market",
        "Both divisions are judged on controllable profit",
        "Both divisions are of similar size"
      ],
      answer: [0, 2],
      wrong: {
        1: "Shared policies remove a source of difference; they help the comparison.",
        3: "Judging both on controllable profit is consistent and fair.",
        4: "Similar size helps; ROI handles size differences anyway."
      },
      why: "Older assets raise ROI on net book value, and a riskier division should earn a higher return, so a plain comparison of ROI can mislead.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2f-12", o: "e2f", type: "num", marks: 2, diff: 2,
      stem: "Division Ulvaro's assets would cost $2,500,000 to replace today. Its profit, with depreciation worked out on replacement cost, is $340,000. What is Ulvaro's ROI on a replacement cost basis? Give your answer as a percentage to one decimal place.",
      answer: { value: 13.6, dp: 1, unit: "%" },
      steps: ["ROI = $340,000 ÷ $2,500,000 x 100 = 13.6%."],
      why: "Replacement cost puts divisions with old and new assets on a current basis, so their ROIs can be compared more fairly than on net book value.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2f-13", o: "e2f", type: "mc", marks: 2, diff: 2,
      stem: "Wrenzia Group ranks its divisions each year by residual income alone, and the largest division always comes top. Which weakness of the method does this show?",
      options: [
        "RI is absolute, so larger divisions tend to show larger figures",
        "RI ignores the capital employed in each division",
        "RI makes managers reject projects above the cost of capital",
        "RI cannot use a different rate for each division"
      ],
      answer: 0,
      wrong: {
        1: "RI charges interest on capital employed, so it does not ignore it.",
        2: "That is ROI's weakness; RI rewards projects above the cost of capital.",
        3: "RI can use a different, risk-adjusted rate for each division."
      },
      why: "RI is measured in dollars, so a large division can earn a high RI on a modest return; ROI or RI relative to capital should be read alongside it.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2f-14", o: "e2f", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about comparing divisions true or false?",
      rows: [
        "A division's ROI depends partly on the transfer prices it charges and pays.",
        "Different depreciation methods can make ROI differ for divisions with identical operations.",
        "Non-financial measures add nothing when comparing divisions.",
        "A newly set up division should face the same ROI target as a mature one, without adjustment."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Transfer prices and depreciation methods change divisional profit and capital. Non-financial measures show quality and future prospects. A new division's stage of life justifies a different target.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2f-15", o: "e2f", type: "mc", marks: 2, diff: 2,
      stem: "Which approach gives the fairest comparison of divisional performance?",
      options: [
        "Rank divisions by ROI on net book value",
        "Rank divisions by residual income",
        "Use common bases and several measures against each division's targets",
        "Compare each division's profit with its own profit of the year before"
      ],
      answer: 2,
      wrong: {
        0: "ROI on net book value favours old assets and ignores risk and setting.",
        1: "RI alone favours the largest divisions.",
        3: "Last year's profit may itself be distorted and ignores size, risk and capital used."
      },
      why: "Common policies and bases remove accounting differences; ROI, RI and non-financial measures against targets suited to each division allow for size, risk and stage of life.",
      rev: ["solve", "fact"]
    },
    // added 2026-11-24: cases (Section A style)
    {
      id: "e2b-16", o: "e2b", type: "mc", marks: 2, diff: 3,
      stem: "Division Ast of Lomond Group makes a valve with a variable cost of $40 and absorbed fixed overhead of $15 a unit. It sells all it can make to outside customers at $70 a valve, paying selling costs of $5 a valve that would not arise on sales inside the group. Division Bree now wants to buy valves from Ast. Ast is working at full capacity. What is the minimum transfer price per valve that Ast should accept?",
      options: ["$40", "$70", "$55", "$65"],
      answer: 3,
      wrong: {
        0: "Variable cost is the minimum only with spare capacity; here each transfer loses an outside sale.",
        1: "This ignores the $5 selling cost that Ast saves on an internal sale.",
        2: "Full cost includes fixed overhead that does not change, and it ignores the contribution lost."
      },
      why: "At full capacity the minimum is marginal cost plus the contribution lost on the outside sale: $40 + ($70 - $5 - $40) = $65, which equals the external price less the selling cost saved.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2c-16", o: "e2c", type: "mc", marks: 2, diff: 2,
      stem: "Fernhill Group's Division A makes a component with a variable cost of $50 and transfers it to Division B at full cost plus 20%, which is $96. Division A has plenty of spare capacity. Division B's manager has found an outside supplier offering the same component at $85 and has started to buy from it, saying this improves his division's profit. What is the effect on Fernhill Group's profit of each component Division B buys from the outside supplier instead of from Division A?",
      options: [
        "$11 higher, the saving for Division B",
        "$35 lower, the extra cost to the group",
        "$11 lower, the price difference",
        "No effect, as the cost only moves between divisions"
      ],
      answer: 1,
      wrong: {
        0: "Division B saves $11, but the group pays $85 outside instead of $50 of extra cost inside: the transfer price misleads B.",
        2: "The group compares the outside price with Division A's variable cost, not with the transfer price.",
        3: "Buying outside brings in a new cost of $85 and saves only $50 of A's variable cost, so group profit changes."
      },
      why: "With spare capacity, making a component costs the group only its variable cost of $50; buying it costs $85. Each outside purchase lowers group profit by $35, although it raises B's: a full-cost transfer price causes a dysfunctional decision.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2e-16", o: "e2e", type: "mc", marks: 2, diff: 2,
      stem: "The Ronda division of Castell Co earns a profit of $2.4m on net assets of $16m. Castell's cost of capital is 12%. Ronda's manager, who is judged on return on investment, is considering a project costing $3m that would earn a profit of $390,000 a year. What would the project do to Ronda's return on investment and residual income?",
      options: [
        "Return on investment rises; residual income rises",
        "Return on investment falls; residual income falls",
        "Return on investment rises; residual income falls",
        "Return on investment falls; residual income rises"
      ],
      answer: 3,
      wrong: {
        0: "The project's 13% return is below the division's 15%, so return on investment falls.",
        1: "The project earns more than the 12% cost of capital, so residual income rises.",
        2: "Both are the wrong way round: ROI falls to 14.7%, and RI rises by $30,000."
      },
      why: "ROI falls from 15.0% to $2.79m ÷ $19m = 14.7%, so a manager judged on ROI may reject a project that earns 13%, above the 12% cost of capital. RI rises from $480,000 to $510,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "e2e-17", o: "e2e", type: "num", marks: 2, diff: 2,
      stem: "The Hadley division of Brookmere Co reports a profit of $750,000 after a head office charge of $150,000, which its manager cannot influence. The division's controllable net assets are $6.0m. Brookmere's cost of capital is 9%, but the board uses a divisional cost of capital of 11% for Hadley because its business is riskier. What is Hadley's residual income for judging its manager? Give your answer to the nearest $.",
      answer: { value: 240000, dp: 0, unit: "$" },
      steps: [
        "Controllable profit = $750,000 + $150,000 = $900,000.",
        "Imputed interest = 11% x $6,000,000 = $660,000.",
        "Residual income = $900,000 - $660,000 = $240,000."
      ],
      why: "A manager is judged on controllable profit, so the head office charge is added back, and the imputed interest uses the cost of capital for the division's risk.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: [
    {
      id: "mtq-e2-01", area: "e", o: ["e2a", "e2b", "e2c"],
      scenario: "Thorvessa Group has two divisions. Castings makes a casting that it sells outside and also supplies to Pumps, which fits one casting into each pump it makes. Castings can make 50,000 castings a year, but outside customers will buy only 40,000. Pumps needs 15,000 castings a year and could buy an identical casting outside. Head office sets the transfer price at full cost plus 10%, which gives $77, but managers may buy and sell outside if they wish. Both managers are paid bonuses on divisional profit.",
      table: { caption: "Thorvessa Group: data per unit", head: ["Item", "$"], rows: [["Castings: outside selling price", 90], ["Castings: variable cost (includes $4 of selling costs not incurred on internal sales)", 52], ["Castings: fixed overhead absorbed", 18], ["Outside price at which Pumps can buy a casting", 84], ["Pumps: selling price of a pump", 260], ["Pumps: its own variable costs per pump", 150]] },
      items: [
        {
          id: "mtq-e2-01-1", type: "num", marks: 2, diff: 2,
          stem: "What is the minimum transfer price per casting that Castings should accept for castings made with its spare capacity? Give your answer to the nearest $.",
          answer: { value: 48, dp: 0, unit: "$" },
          steps: [
            "Spare capacity means no outside sale is lost, so the minimum is the variable cost of an internal casting.",
            "Variable cost of an internal casting = $52 − $4 selling costs not incurred = $48."
          ],
          why: "With spare capacity the opportunity cost is nil; the minimum is the marginal cost of supplying inside, which excludes selling costs that arise only on outside sales.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-e2-01-2", type: "num", marks: 2, diff: 2,
          stem: "Castings has spare capacity for only 10,000 of the castings Pumps needs. What is the minimum transfer price per casting for each of the other castings, which would replace outside sales? Give your answer to the nearest $.",
          answer: { value: 86, dp: 0, unit: "$" },
          steps: [
            "Variable cost of an internal casting = $52 − $4 = $48.",
            "Contribution lost on the outside sale given up = $90 − $52 = $38.",
            "Minimum = $48 + $38 = $86 (the same as $90 − $4 saved)."
          ],
          why: "When an internal sale replaces an outside one, the minimum is marginal cost plus the contribution given up, which equals the market price less costs saved.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-e2-01-3", type: "mc", marks: 2, diff: 2,
          stem: "What is the maximum transfer price per casting that Pumps should be willing to pay?",
          options: ["$77", "$84", "$110", "$260"],
          answer: 1,
          wrong: {
            0: "This is the current transfer price, not the most Pumps would pay.",
            2: "This is Pumps' net marginal revenue ($260 − $150), but it can buy outside for less.",
            3: "This is the pump's selling price, with Pumps' own costs left in."
          },
          why: "The maximum is the lower of the outside price ($84) and net marginal revenue ($260 − $150 = $110): Pumps would never pay more than $84.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-e2-01-4", type: "mc", marks: 2, diff: 3,
          stem: "Head office is reviewing how the transfer price should be set in future. Which arrangement would best lead the managers, acting in their own interests, to the result that is best for the group, while keeping their autonomy?",
          options: [
            "A negotiated price of $48 to $84 for spare-capacity castings; Castings may refuse more",
            "An imposed full cost of $70, with Pumps made to buy all 15,000 inside",
            "Every transfer priced at Castings' outside selling price of $90",
            "Castings made to supply all 15,000 at its variable cost of $52"
          ],
          answer: 0,
          wrong: {
            1: "Compulsory trade removes autonomy, and the last 5,000 castings would cost the group $86 each against $84 outside.",
            2: "At $90 Pumps would buy every casting outside at $84, leaving Castings' spare capacity idle.",
            3: "Compulsion removes autonomy, and Castings would lose contribution on the 5,000 that replace outside sales."
          },
          why: "Within the range from Castings' minimum ($48, spare capacity) to Pumps' maximum ($84), both divisions gain from trading inside; leaving Castings free to refuse the rest keeps those 5,000 outside, as the group wants.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e2-01-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about the current transfer price of $77 true or false?",
          rows: [
            "At $77, Castings would lose by supplying castings that replace outside sales.",
            "The $77 includes fixed overhead that the group incurs whatever Pumps decides.",
            "If all 15,000 castings were still transferred, raising the price to $80 would raise group profit.",
            "Head office setting the price preserves the managers' autonomy."
          ],
          cols: ["True", "False"],
          answer: [0, 0, 1, 1],
          why: "$77 is below the $86 Castings needs when it gives up an outside sale. Fixed overhead is spent either way. A price change only moves profit. An imposed price limits managers' freedom.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ['solve', 'fact']
    },
    {
      id: "mtq-e2-02", area: "e", o: ["e2e", "e2f"],
      scenario: "Ashvanta Group judges its two divisions, Lindoria and Marsvel, on return on investment, worked out on the net book value of their assets, and pays each manager a bonus if ROI rises. Lindoria's assets were mostly bought more than eight years ago; Marsvel's were mostly bought in the last two years. The group's cost of capital is 12%. Lindoria's manager is considering a new production line costing $1,000,000, which would add $160,000 a year to controllable profit.",
      table: { caption: "Ashvanta Group: divisional results for the year", head: ["Division", "Controllable profit ($)", "Capital employed at net book value ($)"], rows: [["Lindoria", "1,200,000", "6,000,000"], ["Marsvel", "420,000", "3,000,000"]] },
      items: [
        {
          id: "mtq-e2-02-1", type: "num", marks: 2, diff: 2,
          stem: "What would Lindoria's ROI be if it invested in the new line? Give your answer as a percentage to two decimal places.",
          answer: { value: 19.43, dp: 2, unit: "%" },
          steps: [
            "Profit = $1,200,000 + $160,000 = $1,360,000.",
            "Capital employed = $6,000,000 + $1,000,000 = $7,000,000.",
            "ROI = $1,360,000 ÷ $7,000,000 x 100 = 19.43% (down from 20.00%)."
          ],
          why: "The line's own ROI is 16%, below Lindoria's 20%, so adding it lowers the division's ROI.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-e2-02-2", type: "num", marks: 2, diff: 2,
          stem: "What would Lindoria's residual income be if it invested in the new line? Give your answer to the nearest $.",
          answer: { value: 520000, dp: 0, unit: "$" },
          steps: [
            "Profit = $1,200,000 + $160,000 = $1,360,000.",
            "Imputed interest = $7,000,000 x 12% = $840,000.",
            "RI = $1,360,000 − $840,000 = $520,000 (up from $480,000)."
          ],
          why: "The line earns $160,000 against an imputed charge of $120,000 on its capital, so it lifts Lindoria's RI by $40,000.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-e2-02-3", type: "mc", marks: 2, diff: 2,
          stem: "Lindoria's current ROI is 20%. The new line on its own would earn $160,000 a year on an investment of $1,000,000. Under the current bonus scheme, what is Lindoria's manager likely to decide about the new line, and is that in the group's interest?",
          options: [
            "Invest, which is in the group's interest",
            "Not invest, which is in the group's interest",
            "Invest, which is against the group's interest",
            "Not invest, which is against the group's interest"
          ],
          answer: 3,
          wrong: {
            0: "A 16% line pulls a 20% ROI down, so a manager paid on ROI is unlikely to invest.",
            1: "The line earns 16%, above the 12% cost of capital, so the group wants it.",
            2: "The manager would not invest, and investing would in fact suit the group."
          },
          why: "The line's 16% return beats the 12% cost of capital, so it adds value, but it pulls Lindoria's ROI below 20%: the ROI bonus leads to a dysfunctional decision.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-e2-02-4", type: "num", marks: 2, diff: 1,
          stem: "What is Marsvel's residual income for the year? Give your answer to the nearest $.",
          answer: { value: 60000, dp: 0, unit: "$" },
          steps: [
            "Imputed interest = $3,000,000 x 12% = $360,000.",
            "RI = $420,000 − $360,000 = $60,000."
          ],
          why: "RI is controllable profit less a charge at the cost of capital on capital employed.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-e2-02-5", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO of the following could make a comparison of Lindoria's and Marsvel's results misleading?",
          options: [
            "Lindoria's older assets have a much lower net book value for the profit they earn",
            "Both divisions are judged on controllable profit",
            "Lindoria's larger capital base would give it a larger RI even at the same return as Marsvel",
            "Both divisions are charged the same 12% cost of capital",
            "ROI is expressed as a percentage"
          ],
          answer: [0, 2],
          wrong: {
            1: "Judging both on controllable profit is consistent, so it does not mislead.",
            3: "A common rate is fair if their risks are similar; nothing suggests otherwise.",
            4: "A percentage helps compare divisions of different sizes."
          },
          why: "Old, written-down assets raise Lindoria's ROI on net book value, and RI in dollars grows with size, so both measures can flatter Lindoria compared with Marsvel.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: [
    {
      id: "cr-e2-01", area: "e", o: ["e2e", "e2f"],
      scenario: "Calvexa Group has two divisions, Brakova and Colvenna, each run as an investment centre. Brakova makes industrial valves in a mature, stable market; most of its plant was bought more than eight years ago. Colvenna was set up three years ago to make control systems for a fast-growing market and its plant is almost new. Each divisional manager earns a bonus if the division's return on investment (ROI) rises; ROI is worked out on the net book value of the division's assets. Head office shares its own costs between the divisions in proportion to revenue, and the divisions report profit after this recharge. The managers cannot influence the recharge. The group's cost of capital is 10% for both divisions. Brakova's manager has run the division for six years and keeps its costs tightly controlled; its revenue was the same as the year before. Colvenna's manager has spent heavily on developing new products and winning customers, which has held back profit so far, and its revenue grew by 35% in the year. The two divisions use the same depreciation and inventory policies, and each manager has full authority over the division's assets and costs. Brakova's manager has been offered a new automated assembly line costing $2,400,000. It would add $312,000 a year to Brakova's controllable profit, after depreciation, for the next six years. She has said she will not invest because it would lower Brakova's ROI. The finance director has suggested replacing ROI with residual income (RI) as the basis for bonuses. Results for the year just ended are below.",
      table: {
        caption: "Calvexa Group: divisional results for the year ($'000)",
        head: ["Item", "Brakova", "Colvenna"],
        rows: [
          ["Revenue", "18,000", "9,500"],
          ["Profit after head office recharge", "2,520", "1,000"],
          ["Head office recharge", "360", "190"],
          ["Net book value of assets", "16,000", "8,500"],
          ["Gross book value (cost) of assets", "30,000", "10,000"]
        ]
      },
      items: [
        {
          id: "cr-e2-01-1", type: "fill", marks: 6, diff: 2, unit: "$'000 or %",
          stem: "Calculate the following for the year just ended. Use controllable profit (before the head office recharge) and, unless told otherwise, the net book value of assets as capital employed.",
          lines: [
            { t: "Brakova", head: true },
            { t: "Controllable profit ($'000)", gap: { value: 2880, dp: 0 } },
            { t: "ROI on net book value (%, one decimal place)", gap: { value: 18, dp: 1 } },
            { t: "Residual income ($'000)", gap: { value: 1280, dp: 0 } },
            { t: "ROI on gross book value (%, one decimal place)", gap: { value: 9.6, dp: 1 } },
            { t: "Colvenna", head: true },
            { t: "ROI on net book value (%, one decimal place)", gap: { value: 14, dp: 1 } },
            { t: "Residual income ($'000)", gap: { value: 340, dp: 0 } },
            { t: "ROI on gross book value (%, one decimal place)", gap: { value: 11.9, dp: 1 } }
          ],
          steps: [
            "Brakova controllable profit = 2,520 + 360 = 2,880; Colvenna = 1,000 + 190 = 1,190.",
            "Brakova ROI = 2,880 ÷ 16,000 x 100 = 18.0%; RI = 2,880 − 10% x 16,000 = 2,880 − 1,600 = 1,280.",
            "Brakova ROI on gross book value = 2,880 ÷ 30,000 x 100 = 9.6%.",
            "Colvenna ROI = 1,190 ÷ 8,500 x 100 = 14.0%; RI = 1,190 − 850 = 340.",
            "Colvenna ROI on gross book value = 1,190 ÷ 10,000 x 100 = 11.9%."
          ],
          why: "Managers are judged on controllable profit, so the recharge they cannot influence is added back. Gross book value removes the effect of asset age on the comparison.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-e2-01-2", type: "fill", marks: 4, diff: 2, unit: "$'000 or %",
          stem: "Calculate the following for the proposed assembly line in its first year, charging the cost of capital on its full cost of $2,400,000.",
          lines: [
            { t: "ROI of the assembly line on its own (%, one decimal place)", gap: { value: 13, dp: 1 } },
            { t: "Residual income of the assembly line on its own ($'000)", gap: { value: 72, dp: 0 } },
            { t: "Brakova's ROI including the line (%, one decimal place)", gap: { value: 17.3, dp: 1 } },
            { t: "Brakova's residual income including the line ($'000)", gap: { value: 1352, dp: 0 } }
          ],
          steps: [
            "Line ROI = 312 ÷ 2,400 x 100 = 13.0%.",
            "Line RI = 312 − 10% x 2,400 = 312 − 240 = 72.",
            "Brakova with the line: profit 2,880 + 312 = 3,192; capital 16,000 + 2,400 = 18,400; ROI = 3,192 ÷ 18,400 x 100 = 17.3%.",
            "Brakova RI with the line = 3,192 − 10% x 18,400 = 3,192 − 1,840 = 1,352."
          ],
          why: "The line earns 13%, above the 10% cost of capital but below Brakova's 18%, so it lowers Brakova's ROI while raising its RI.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-e2-01-3", type: "write", marks: 6, diff: 2,
          stem: "Using the figures you have calculated and the information in the scenario, discuss the relative performance of Brakova and Colvenna, and the problems in comparing them. Points made correctly on your own figures from the earlier tasks earn the marks, even if those figures are wrong.",
          guide: [
            { p: "On net book value Brakova looks stronger (ROI 18.0% against 14.0%, or the learner's own task 1 figures).", m: 1 },
            { p: "On gross book value the ranking reverses (Colvenna about 11.9%, Brakova 9.6%): Brakova's high ROI comes mainly from old, heavily depreciated plant.", m: 1 },
            { p: "Brakova's RI (about $1.28m) is far higher than Colvenna's (about $0.34m), but RI is absolute and favours the larger division (Brakova has almost twice the capital and revenue).", m: 1 },
            { p: "Both divisions earn more than the 10% cost of capital, so both add value.", m: 1 },
            { p: "Colvenna is three years old in a growing market: its low current return may reflect start-up and investment for future profit; it should be judged against its own plan.", m: 1 },
            { p: "Colvenna's revenue grew by 35% while Brakova's was flat: Colvenna's spending on new products and customers is cut from profit now but builds future profit; Brakova's manager deserves credit for tight cost control in a mature market.", m: 1 },
            { p: "The head office recharge is shared by revenue and outside managers' control, so it should be excluded when judging managers (controllable profit used).", m: 1 },
            { p: "The divisions face different markets and risks; one cost of capital of 10% for both may not be fair to the riskier, growing division.", m: 1 },
            { p: "Brakova's old plant will need replacing; its current ROI is not sustainable and flatters the manager.", m: 1 },
            { p: "The same depreciation and inventory policies remove one source of distortion; still look at the trend over several years, non-financial measures (quality, customers, new products) and benchmarks against similar outside businesses.", m: 1 }
          ],
          model: "On the basis the group uses, ROI on net book value, Brakova looks the better division: 18.0% against Colvenna's 14.0%. Its residual income is also much higher, $1,280,000 against $340,000. Both divisions earn more than the 10% cost of capital, so both add value to the group.\n\nThese figures are not a fair comparison. Most of Brakova's plant is over eight years old and has been heavily depreciated, so its net book value of $16.0m is barely half its cost of $30.0m, while Colvenna's almost new plant is still near cost. On gross book value the ranking reverses: Colvenna earns 11.9% and Brakova only 9.6%. Much of Brakova's apparent advantage comes from old assets, which will soon need replacing, and its ROI will then fall. RI is also misleading as a comparison, because it is an absolute figure: Brakova has nearly twice Colvenna's capital and revenue, so it would show a larger RI on a similar return.\n\nThe divisions also differ in setting. Colvenna is only three years old in a fast-growing market and may still be building sales and investing for later profit, so it should be judged against its own plan rather than against a mature division. Its revenue grew by 35% while Brakova's was flat, and its spending on new products and customers, charged against profit now, should earn returns later; Brakova's manager, for her part, deserves credit for keeping costs tightly controlled. Its market is probably riskier, so a single 10% cost of capital may not be fair. The head office recharge, shared by revenue, is outside both managers' control and has rightly been removed. Both divisions use the same depreciation and inventory policies, so accounting policies do not explain the gap. Before ranking the divisions the group should also look at the trend over several years and at non-financial measures such as quality, customer satisfaction and new products, and compare each with similar outside businesses.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-e2-01-4", type: "write", marks: 4, diff: 2,
          stem: "Explain whether Brakova's manager is acting in the group's interest by refusing the assembly line, and whether basing bonuses on residual income would change her decision. Points made correctly on your own figures from the earlier tasks earn the marks, even if those figures are wrong.",
          guide: [
            { p: "The line earns 13%, above the 10% cost of capital, so it adds value and is in the group's interest (positive RI of $72,000).", m: 1 },
            { p: "It lowers Brakova's ROI (from 18.0% to about 17.3%) because 13% is below the division's current ROI, so a manager paid on ROI rejects it: a dysfunctional, not goal-congruent, decision.", m: 1 },
            { p: "Under RI any project earning above the cost of capital raises RI (Brakova's RI rises to about $1.35m), so she would accept: RI is more goal congruent.", m: 1 },
            { p: "Brakova's high ROI on old assets makes the problem worse: new assets at full cost look poor against written-down ones.", m: 1 },
            { p: "Limits of RI: still based on one year's accounting profit and net book value (the line's ROI and RI rise as it is depreciated); long-term investments should be appraised by NPV over their six-year life.", m: 1 },
            { p: "RI favours larger divisions, so targets should be set per division (for example, an increase in RI against budget).", m: 1 }
          ],
          model: "The line earns $312,000 a year on $2,400,000, a return of 13%, which is above the group's 10% cost of capital; its RI is a positive $72,000 a year. It therefore adds value, and the group would want Brakova to invest. Brakova's manager refuses because 13% is below her division's current ROI of 18.0%: taking the line would cut Brakova's ROI to about 17.3% and cost her the bonus. This is a dysfunctional decision, caused by a measure that is not goal congruent. The problem is made worse by Brakova's old, written-down plant, which makes any new asset at full cost look poor in comparison.\n\nIf bonuses were based on residual income, the decision would change. Any project earning more than the cost of capital raises RI, and with the line Brakova's RI rises from $1,280,000 to $1,352,000, so she would accept. RI does not solve every problem: it still uses one year's accounting profit and net book value, and it favours larger divisions, so targets should be set for each division, such as an increase in RI against budget, and major investments should still be appraised by NPV over their whole life.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    },
    {
      id: "cr-e2-02", area: "e", o: ["e2a", "e2b", "e2c"],
      scenario: "Rushavel Co has two divisions, each run as a profit centre whose manager earns a bonus on divisional profit. Weaving makes a cotton fabric and sells it to outside customers; it can make 100,000 metres a year, but outside customers will buy only 70,000 metres at its price of $14.00 a metre. Its variable cost is $8.00 a metre, which includes $0.50 a metre of selling and delivery costs that would not arise on fabric sent to Tailoring. Weaving's fixed costs are $240,000 a year. Tailoring makes shirts and needs 40,000 metres of fabric a year, 2 metres for each shirt. It sells a shirt for $60 and spends $31 on its other variable costs for each shirt. It can buy fabric of the same quality from an outside supplier for $13.20 a metre. Group policy is that transfers are made at Weaving's outside market price of $14.00 a metre and that managers may buy and sell outside if they wish. Tailoring therefore buys all its fabric from the outside supplier, and Weaving makes only 70,000 metres a year. Weaving's manager says that selling to Tailoring at any price below $14.00 would give away profit, and that she has been unable to find new outside customers to fill her idle capacity. Tailoring's manager says she will buy wherever fabric is cheapest, as her bonus depends on it. The managing director could impose a transfer price, but is reluctant to do so, because the company values the managers' freedom to run their divisions as their own businesses. The managing director is concerned that the policy is not working and has asked for advice.",
      table: {
        caption: "Rushavel Co: data for a year",
        head: ["Item", "Weaving", "Tailoring"],
        rows: [
          ["Capacity", "100,000 metres", "–"],
          ["Outside demand at $14.00 a metre", "70,000 metres", "–"],
          ["Variable cost per metre (including $0.50 of selling costs)", "$8.00", "–"],
          ["Fixed costs", "$240,000", "–"],
          ["Fabric needed", "–", "40,000 metres"],
          ["Outside price of fabric", "–", "$13.20 a metre"],
          ["Selling price per shirt", "–", "$60"],
          ["Other variable costs per shirt (2 metres of fabric each)", "–", "$31"]
        ]
      },
      items: [
        {
          id: "cr-e2-02-1", type: "fill", marks: 6, diff: 2, unit: "$ a metre or metres",
          stem: "Calculate the following.",
          lines: [
            { t: "Minimum transfer price for fabric made with Weaving's spare capacity ($ a metre, two decimal places)", gap: { value: 7.5, dp: 2 } },
            { t: "Minimum transfer price for fabric that would replace Weaving's outside sales ($ a metre, two decimal places)", gap: { value: 13.5, dp: 2 } },
            { t: "Tailoring's net marginal revenue per metre of fabric ($, two decimal places)", gap: { value: 14.5, dp: 2 } },
            { t: "Maximum transfer price Tailoring should pay ($ a metre, two decimal places)", gap: { value: 13.2, dp: 2 } },
            { t: "Metres Tailoring should buy from Weaving for the best result for the company", gap: { value: 30000, dp: 0 } }
          ],
          steps: [
            "Spare capacity = 100,000 − 70,000 = 30,000 metres; no outside sale is lost, so the minimum = $8.00 − $0.50 = $7.50.",
            "Beyond 30,000 metres each internal metre replaces an outside sale: $7.50 + ($14.00 − $8.00) lost contribution = $13.50 (or $14.00 − $0.50).",
            "Net marginal revenue per metre = ($60 − $31) ÷ 2 = $14.50.",
            "Maximum = lower of $13.20 outside and $14.50 = $13.20.",
            "For the first 30,000 metres the company's cost of $7.50 is below $13.20, so buy inside; for the other 10,000 its cost of $13.50 is above $13.20, so buy outside: 30,000 metres from Weaving."
          ],
          why: "The minimum is marginal cost plus opportunity cost, which depends on whether Weaving has spare capacity; the maximum is the lower of the outside price and net marginal revenue.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-e2-02-2", type: "fill", marks: 4, diff: 2, unit: "$ a year",
          stem: "The managing director proposes that Weaving supplies 30,000 metres a year to Tailoring at $11.00 a metre, and Tailoring buys its other 10,000 metres outside. Calculate the following, compared with the present position in which Tailoring buys all 40,000 metres outside.",
          lines: [
            { t: "Increase in Weaving's profit ($)", gap: { value: 105000, dp: 0 } },
            { t: "Increase in Tailoring's profit ($)", gap: { value: 66000, dp: 0 } },
            { t: "Increase in the company's profit ($)", gap: { value: 171000, dp: 0 }, total: true }
          ],
          steps: [
            "Weaving: 30,000 x ($11.00 − $7.50) = $105,000 extra contribution; its fixed costs do not change.",
            "Tailoring: 30,000 x ($13.20 − $11.00) = $66,000 saved on fabric.",
            "Company: 30,000 x ($13.20 − $7.50) = $171,000, which equals $105,000 + $66,000."
          ],
          why: "Using spare capacity saves the company the outside price less Weaving's variable cost; the transfer price only decides how that gain is split between the divisions.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-e2-02-3", type: "write", marks: 6, diff: 2,
          stem: "Explain why the present transfer pricing policy is not achieving goal congruence, and discuss its effects on the measurement of the two divisions' performance and on the managers' motivation and autonomy.",
          guide: [
            { p: "At $14.00 the price is above Tailoring's outside price of $13.20, so Tailoring rationally buys all its fabric outside.", m: 1 },
            { p: "Weaving has 30,000 metres of spare capacity costing only $7.50 a metre to make, so the company pays $13.20 for fabric it could make for $7.50: a loss of $171,000 a year. Not goal congruent.", m: 1 },
            { p: "Market price is the right floor only at full capacity; with spare capacity the opportunity cost is nil and the minimum is $7.50, so the $14.00 price overstates Weaving's real cost.", m: 1 },
            { p: "Weaving's manager is wrong that any price below $14.00 gives away profit: on its 30,000 idle metres any price above $7.50 adds to Weaving's contribution and profit, as fixed costs of $240,000 are paid anyway.", m: 1 },
            { p: "The outside market is not perfect for Weaving: it cannot sell all it makes at $14.00, so $14.00 is not a market price for the spare 30,000 metres.", m: 1 },
            { p: "Weaving's profit is understated by the contribution it could earn on internal sales; its manager is judged on idle capacity she cannot fill, which is unfair and demotivating.", m: 1 },
            { p: "Tailoring's profit is fair at the outside price, but its manager has no reason to consider the company's position: the policy rewards a decision bad for the company.", m: 1 },
            { p: "Managers keep their autonomy (free to buy outside), but autonomy without a goal-congruent price leads to sub-optimal decisions; head office may be tempted to intervene, which removes autonomy.", m: 1 },
            { p: "Buying the last 10,000 metres outside is right, as Weaving would need $13.50, more than $13.20; the policy errs only on the spare 30,000 metres.", m: 1 }
          ],
          model: "The present policy prices all fabric at Weaving's outside price of $14.00. Tailoring can buy the same fabric outside for $13.20, so its manager, judged on Tailoring's profit, rationally buys all 40,000 metres outside. For the company this is a poor decision. Weaving has 30,000 metres of spare capacity, and fabric made with it costs the company only its variable cost of $7.50 a metre, since no outside sale is lost and the $0.50 of selling costs does not arise. The company is paying $13.20 for fabric it could make for $7.50, which costs it $171,000 a year. The policy is therefore not goal congruent. A market price is the right minimum only when the supplier is at full capacity and could sell everything at that price; Weaving cannot, so $14.00 overstates the true cost of supplying from spare capacity. Weaving's manager is therefore wrong to say that any lower price gives away profit: on its idle capacity any price above $7.50 adds to Weaving's contribution, as its $240,000 of fixed costs are paid anyway. For the last 10,000 metres, which would replace outside sales, Weaving would need $13.50, so buying those outside is correct.\n\nThe policy also distorts performance measurement. Weaving's profit is lower than it could be, because it misses the contribution it would earn on internal sales, and its manager is judged on idle capacity that the policy itself prevents her from filling, which is unfair and demotivating. Tailoring's profit looks reasonable, but its manager is rewarded for a decision that harms the company. The managers have full autonomy, yet autonomy without a goal-congruent price leads to sub-optimal decisions, and if head office responds by forcing internal trade, autonomy is lost instead.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-e2-02-4", type: "write", marks: 4, diff: 2,
          stem: "Advise the managing director on how transfer prices for fabric should be set in future.",
          guide: [
            { p: "For fabric from spare capacity, any price between $7.50 and $13.20 makes both divisions better off and keeps the work inside (the proposed $11.00 lies in this range).", m: 1 },
            { p: "Beyond 30,000 metres, the minimum is $13.50, above the $13.20 outside price, so Tailoring should buy that fabric outside; Weaving should not be forced to supply it.", m: 1 },
            { p: "Let the managers negotiate within the range, with head office stepping in only if they fail to agree, to keep autonomy and acceptance.", m: 1 },
            { p: "A two-part tariff (variable cost of $7.50 a metre plus a fixed annual fee) would give Tailoring the right marginal cost while Weaving recovers fixed costs and some profit.", m: 1 },
            { p: "Dual pricing (Weaving credited at a higher price, Tailoring charged $7.50) gives the right decisions and motivates both, but double counts profit and needs adjusting at company level.", m: 1 },
            { p: "Review the price regularly, as Weaving's spare capacity and the outside prices will change; base costs on standard rather than actual cost.", m: 1 }
          ],
          model: "For fabric made with Weaving's 30,000 metres of spare capacity, the transfer price should lie between Weaving's minimum of $7.50, its variable cost of internal supply, and Tailoring's maximum of $13.20, its outside price. Any price in that range leaves both divisions better off from trading inside; the proposed $11.00 gives Weaving $105,000 and Tailoring $66,000. Fabric beyond 30,000 metres would cost the company $13.50 a metre, so Tailoring should keep buying it outside. The managers should be left to negotiate within this range, with head office stepping in only if they cannot agree, so that autonomy and acceptance are kept. Alternatives are a two-part tariff, charging $7.50 a metre plus a fixed annual fee towards Weaving's fixed costs and profit, or dual pricing, which credits Weaving at a higher price and charges Tailoring $7.50. Both lead Tailoring to the right decision, though dual pricing overstates the divisions' total profit. Whatever method is chosen should use standard costs and be reviewed as capacity and outside prices change.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ]
};
