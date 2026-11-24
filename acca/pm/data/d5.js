// ACCA PM part D5: Sales mix and quantity variances. Original content (see acca/tools/FORMAT.md).
(window.ACCA_PM_DATA = window.ACCA_PM_DATA || {}).d5 = {
  lessons: {
    d5a: {
      cap: "Sales mix and quantity",
      tldr: "With several products, the sales volume variance splits into a mix variance (the blend sold) and a quantity variance (total units sold).",
      icon: "chart",
      points: [
        { h: "When the split helps", t: "When a business sells **several products** whose sales are linked: substitutes, items sold together, or a planned **sales mix**. For unrelated products the mix variance means little." },
        { h: "Actual sales in standard mix", t: "Take **total actual units** sold and share them in the **budgeted proportions**. This is what would have been sold had the budgeted mix held." },
        { h: "Mix variance", t: "For each product: (actual units − actual units in standard mix) x **standard margin**, then add up. Selling more of the **higher-margin** products than planned is favourable." },
        { h: "Quantity variance", t: "(Total actual units − total budgeted units) x **weighted average standard margin** per unit; or per product, (actual in standard mix − budget) x standard margin." },
        { h: "Which margin", t: "**Standard contribution** per unit under marginal costing; **standard profit** per unit under absorption costing. Always standard, never actual, margins." },
        { h: "Causes of mix variances", t: "Customers switching between products, a **price change** or promotion on one product, a competitor's move in one line, or a shortage that stopped one product being sold." },
        { h: "Causes of quantity variances", t: "Changes in the **size of the market**, in market share, the economy, seasons, or the firm's overall marketing and service." },
        { h: "Read them together", t: "Selling more units of cheap, low-margin items can give a favourable quantity but an adverse mix variance. Ask whether the **blend** sold earns what the plan did." }
      ],
      visual: {
        kind: "flow", title: "From budget to actual sales",
        steps: [
          { h: "Budgeted units, budgeted mix", t: "The sales plan" },
          { h: "Quantity variance", t: "Change in total units, at average margin" },
          { h: "Actual units, budgeted mix", t: "Actual total shared as planned" },
          { h: "Mix variance", t: "Blend actually sold, at standard margins" },
          { h: "Actual units, actual mix", t: "What was sold" }
        ]
      },
      terms: [
        { t: "Sales mix variance", d: "The effect on profit of selling products in proportions different from the budgeted mix, valued at standard margins." },
        { t: "Sales quantity variance", d: "The effect on profit of selling more or fewer units in total than budgeted, with the mix held at budget." },
        { t: "Standard mix", d: "The budgeted proportions in which the products were expected to be sold." },
        { t: "Weighted average standard margin", d: "Total budgeted margin divided by total budgeted units: the margin of one unit sold in the budgeted mix." }
      ],
      example: {
        scenario: "Dunlin Ltd budgeted to sell 3,000 units of A (standard contribution $8) and 2,000 units of B (standard contribution $20). It sold 3,900 units of A and 1,600 units of B.",
        steps: [
          "Total actual sales = 5,500 units; in the budgeted 60:40 mix that is A 3,300 and B 2,200.",
          "Mix: A (3,900 − 3,300) x $8 = $4,800 (F); B (1,600 − 2,200) x $20 = $12,000 (A); total $7,200 (A).",
          "Weighted average contribution = ($24,000 + $40,000) ÷ 5,000 = $12.80.",
          "Quantity: (5,500 − 5,000) x $12.80 = $6,400 (F)."
        ],
        answer: "Dunlin sold 500 more units than planned (quantity $6,400 F), but too many of the lower-margin A (mix $7,200 A): the sales volume variance is $800 (A)."
      },
      traps: [
        { wrong: "Value the mix variance at actual margins.", right: "Use standard contribution or profit per unit; price changes belong in the sales price variance." },
        { wrong: "Use a simple average of the product margins.", right: "Weight it by the budgeted units of each product." },
        { wrong: "More units sold means a favourable mix.", right: "Mix depends on the blend; more units in total is the quantity variance." },
        { wrong: "Calculate a mix variance for unrelated products.", right: "It has meaning only when sales of the products are linked." }
      ],
      check: {
        q: "A firm sold a higher share of its high-margin product than budgeted. What is its sales mix variance likely to be?",
        options: ["Adverse", "Nil", "Favourable"],
        answer: 2,
        why: "At standard margins, a blend richer in high-margin products earns more than the budgeted blend, so the mix variance is favourable."
      }
    },
    d5b: {
      cap: "Volume splits in two",
      tldr: "The sales volume variance at standard margins is exactly the sales mix variance plus the sales quantity variance.",
      icon: "arrows",
      points: [
        { h: "The volume variance", t: "For each product, (actual units − budgeted units) x **standard margin**, added up. It is the whole effect of selling a different number of units from budget." },
        { h: "The step between", t: "Put **actual total units in the budgeted mix** between budget and actual. Budget to that step is the **quantity** variance; that step to actual is the **mix** variance." },
        { h: "Why they add up", t: "All three use **standard margins** and the middle quantity cancels out, so mix + quantity = volume exactly." },
        { h: "Finding a missing one", t: "Given two of volume, mix and quantity, the third follows: mix = volume − quantity, counting favourable as plus and adverse as minus." },
        { h: "What the split adds", t: "A small volume variance can hide a large favourable quantity variance and a large adverse mix variance. The split shows **whether** the firm sold more and **what** it sold." },
        { h: "One product", t: "With one product, or a mix that cannot change, the mix variance is nil and the whole volume variance is quantity." },
        { h: "Marginal or absorption", t: "Under absorption costing the margin is standard **profit** per unit; under marginal costing it is standard **contribution**. The same split works with either." }
      ],
      visual: {
        kind: "compare", title: "Three sales quantities, two variances",
        cols: ["Units", "Valued at", "Variance between"],
        rows: [
          { h: "1", cells: ["Budgeted units in budgeted mix", "Standard margin", "1 and 2: quantity"] },
          { h: "2", cells: ["Actual total units in budgeted mix", "Standard margin", "2 and 3: mix"] },
          { h: "3", cells: ["Actual units in actual mix", "Standard margin", "1 and 3: volume"] }
        ]
      },
      terms: [
        { t: "Sales volume variance", d: "The difference between actual and budgeted units sold, valued at the standard margin per unit." },
        { t: "Standard margin", d: "Standard contribution per unit under marginal costing, or standard profit per unit under absorption costing." }
      ],
      example: {
        scenario: "Pennant Ltd budgeted 1,000 units of X (standard profit $15), 1,500 of Y ($10) and 2,500 of Z ($4). It sold 1,150 of X, 1,300 of Y and 2,350 of Z.",
        steps: [
          "Volume: X +150 x $15 = $2,250 (F); Y −200 x $10 = $2,000 (A); Z −150 x $4 = $600 (A); total $350 (A).",
          "Actual 4,800 units in the budgeted 20:30:50 mix: X 960, Y 1,440, Z 2,400.",
          "Mix: X +190 x $15 = $2,850 (F); Y −140 x $10 = $1,400 (A); Z −50 x $4 = $200 (A); total $1,250 (F).",
          "Average standard profit = $40,000 ÷ 5,000 = $8.00; quantity = (4,800 − 5,000) x $8.00 = $1,600 (A).",
          "Check: $1,250 (F) + $1,600 (A) = $350 (A)."
        ],
        answer: "Pennant sold 200 fewer units than planned (quantity $1,600 A), partly offset by a richer mix (mix $1,250 F): volume $350 (A)."
      },
      traps: [
        { wrong: "Mix plus quantity equals the total sales variance.", right: "They make up the volume variance; the sales price variance is separate." },
        { wrong: "Value the volume variance at standard selling price.", right: "Value it at standard margin: contribution or profit per unit." },
        { wrong: "Add favourable and adverse variances as if both were positive.", right: "Net them: $3,000 (F) and $1,000 (A) make $2,000 (F)." }
      ],
      check: {
        q: "A sales mix variance is $2,000 (A) and the quantity variance $5,000 (F). What is the sales volume variance?",
        options: ["$7,000 (F)", "$3,000 (F)", "$3,000 (A)"],
        answer: 1,
        why: "Volume = mix + quantity: $5,000 favourable less $2,000 adverse leaves $3,000 favourable."
      }
    }
  },
  questions: [
    {
      id: "d5a-01", o: "d5a", type: "num", marks: 2, diff: 2,
      stem: "Using the data below for Ravelin Ltd, what is the total sales mix contribution variance? Give the size of the variance to the nearest $.",
      table: { caption: "Ravelin Ltd: sales for the period", head: ["Product", "Budgeted units", "Standard contribution per unit", "Actual units"], rows: [["A", "6,000", "$10", "7,700"], ["B", "4,000", "$25", "3,300"]] },
      answer: { value: 16500, dp: 0, unit: "$" },
      steps: [
        "Total actual units = 7,700 + 3,300 = 11,000.",
        "In the budgeted mix (60:40): A 6,600, B 4,400.",
        "A: (7,700 − 6,600) x $10 = $11,000 (F).",
        "B: (3,300 − 4,400) x $25 = $27,500 (A).",
        "Total mix variance = $27,500 − $11,000 = $16,500 (A)."
      ],
      why: "The mix variance compares the actual units of each product with the actual total in the budgeted mix, at standard contribution. Too much of the lower-margin A was sold, so it is adverse.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5a-02", o: "d5a", type: "mc", marks: 2, diff: 2,
      stem: "A firm budgeted to sell 2,500 units of C (standard contribution $12) and 1,500 units of D (standard contribution $30). It sold 3,600 units in total. What is the sales quantity contribution variance?",
      options: ["$8,400 (A)", "$7,500 (F)", "$7,500 (A)", "$4,800 (A)"],
      answer: 2,
      wrong: {
        0: "This uses a simple average of the two contributions ($21) instead of the weighted average.",
        1: "The size is right, but 400 fewer units than budget is adverse.",
        3: "This values the shortfall at C's contribution only, not at the weighted average of the budgeted mix."
      },
      why: "Weighted average contribution = ($30,000 + $45,000) ÷ 4,000 = $18.75. Quantity = (3,600 − 4,000) x $18.75 = $7,500 (A).",
      rev: ['solve', 'fact']
    },
    {
      id: "d5a-03", o: "d5a", type: "num", marks: 2, diff: 3,
      stem: "Corbel Ltd uses absorption costing. Using the data below, what is the total sales mix profit variance? Give the size of the variance to the nearest $.",
      table: { caption: "Corbel Ltd: sales for the period", head: ["Product", "Budgeted units", "Standard profit per unit", "Actual units"], rows: [["X", "2,000", "$12", "2,100"], ["Y", "3,000", "$8", "2,700"], ["Z", "5,000", "$5", "4,700"]] },
      answer: { value: 950, dp: 0, unit: "$" },
      steps: [
        "Total actual units = 9,500; in the budgeted mix (20:30:50): X 1,900, Y 2,850, Z 4,750.",
        "X: (2,100 − 1,900) x $12 = $2,400 (F).",
        "Y: (2,700 − 2,850) x $8 = $1,200 (A).",
        "Z: (4,700 − 4,750) x $5 = $250 (A).",
        "Total = $2,400 − $1,200 − $250 = $950 (F)."
      ],
      why: "Under absorption costing the variances use standard profit per unit. A higher share of X, the highest-margin product, makes the mix favourable.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5a-04", o: "d5a", type: "num", marks: 2, diff: 2,
      stem: "Halden Ltd uses absorption costing. It budgeted to sell 12,000 units in total with a total standard profit of $93,000. It actually sold 12,800 units. What is the sales quantity profit variance? Give the size of the variance to the nearest $.",
      answer: { value: 6200, dp: 0, unit: "$" },
      steps: [
        "Weighted average standard profit = $93,000 ÷ 12,000 = $7.75 a unit.",
        "Quantity variance = (12,800 − 12,000) x $7.75 = $6,200 (F)."
      ],
      why: "The quantity variance values the change in total units at the weighted average standard profit, the profit of one unit sold in the budgeted mix.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5a-05", o: "d5a", type: "mc", marks: 2, diff: 2,
      stem: "Lucan, sales director of a kitchen maker, ran a promotion on its cheapest, lowest-margin range. Total units sold met budget. Which result is most likely?",
      options: [
        "Mix favourable, quantity nil",
        "Mix adverse, quantity nil",
        "Mix nil, quantity adverse",
        "Mix adverse, quantity favourable"
      ],
      answer: 1,
      wrong: {
        0: "A shift towards the lowest-margin range makes the mix variance adverse.",
        2: "Total units met budget, so the quantity variance is nil; the mix changed.",
        3: "With total units on budget there is no favourable quantity variance."
      },
      why: "Total units on budget gives a nil quantity variance. Selling more of the lowest-margin range, and so less of the others, makes the mix adverse.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5a-06", o: "d5a", type: "num", marks: 2, diff: 2,
      stem: "Using the data below for Tamsin Audio, what is the total sales mix contribution variance? Give the size of the variance to the nearest $.",
      table: { caption: "Tamsin Audio: budget and actual sales", head: ["Product", "Selling price", "Variable cost per unit", "Budgeted units", "Actual units"], rows: [["Speaker P", "$40", "$28", "3,000", "2,400"], ["Speaker Q", "$60", "$36", "1,000", "1,600"]] },
      answer: { value: 7200, dp: 0, unit: "$" },
      steps: [
        "Standard contribution: P $40 − $28 = $12; Q $60 − $36 = $24.",
        "Actual total 4,000 units in the budgeted 75:25 mix: P 3,000, Q 1,000.",
        "P: (2,400 − 3,000) x $12 = $7,200 (A).",
        "Q: (1,600 − 1,000) x $24 = $14,400 (F).",
        "Total = $14,400 − $7,200 = $7,200 (F)."
      ],
      why: "Total units equal budget, so the whole volume effect is mix: selling 600 more of the higher-margin Q in place of P gains $12 a unit.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5a-07", o: "d5a", type: "mc", marks: 2, diff: 1,
      stem: "A business uses marginal costing. At what value per unit are its sales mix and quantity variances calculated?",
      options: [
        "Standard selling price",
        "Standard contribution",
        "Standard profit",
        "Actual contribution"
      ],
      answer: 1,
      wrong: {
        0: "Volume variances measure the effect on profit, so they use a margin, not the selling price.",
        2: "Standard profit is used under absorption costing.",
        3: "Actual margins would mix in price and cost changes, which have their own variances."
      },
      why: "Under marginal costing, fixed costs are not charged to units, so the margin per unit is the standard contribution.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5a-08", o: "d5a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following would most likely cause a favourable sales quantity variance?",
      options: [
        "A competitor leaving the market",
        "Growth in the size of the whole market",
        "Customers moving from a high-margin to a low-margin product",
        "A rise in the standard contribution of one product",
        "Selling the planned total units at higher prices"
      ],
      answer: [0, 1],
      wrong: {
        2: "A shift between products is a mix effect, and this one is adverse.",
        3: "Standards are set in advance; changing one does not make more units sell.",
        4: "Higher prices on the same units give a sales price variance, not a quantity variance."
      },
      why: "The quantity variance reflects total units sold. A larger market or a competitor's exit raises total sales above budget.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5a-09", o: "d5a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: A sales mix variance is most useful when the products' sales are linked, for example as substitutes. 2: A sales mix variance is valued at standard margins. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: {
        0: "Statement 2 is also right: mix variances use standard contribution or profit.",
        1: "Statement 1 is also right: for unrelated products a change in mix means little.",
        3: "Both statements describe the variance as PM teaches it."
      },
      why: "Mix analysis makes sense where customers choose between products or buy them together, and it uses standard margins so that price changes do not distort it.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5a-10", o: "d5a", type: "num", marks: 2, diff: 1,
      stem: "A firm budgets to sell 1,500 units of E at a standard contribution of $9, 900 units of F at $22 and 600 units of G at $14. What is the weighted average standard contribution per unit? Give your answer to two decimal places.",
      answer: { value: 13.9, dp: 2, unit: "$" },
      steps: [
        "Total budgeted contribution = 1,500 x $9 + 900 x $22 + 600 x $14 = $13,500 + $19,800 + $8,400 = $41,700.",
        "Weighted average = $41,700 ÷ 3,000 = $13.90."
      ],
      why: "The weighted average weights each product's margin by its budgeted units; it is the margin of one unit sold in the budgeted mix.",
      rev: ['solve', 'fact']
    },
    {
      id: "d5a-11", o: "d5a", type: "mc", marks: 2, diff: 3,
      stem: "A café chain reports a favourable sales mix variance and an adverse sales quantity variance. Which pattern of customer buying fits these results best?",
      options: [
        "Fewer items in total, but more of the higher-margin ones",
        "More items in total, but more of the cheaper ones",
        "The planned items, sold at lower prices",
        "Exactly the planned number and mix of items"
      ],
      answer: 0,
      wrong: {
        1: "More items would give a favourable quantity variance, and cheaper ones an adverse mix.",
        2: "Lower prices show in the sales price variance, not in mix or quantity.",
        3: "The planned number and mix would give nil variances."
      },
      why: "Adverse quantity means fewer units in total; favourable mix means the blend moved to higher-margin items, such as fewer customers who each spent on premium items.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5a-12", o: "d5a", type: "match", marks: 2, diff: 2,
      stem: "Which variance would each event mainly affect?",
      rows: [
        "The whole market for the firm's products shrinks by 10%.",
        "A competitor cuts the price of a rival to the firm's premium model only.",
        "A strike stops deliveries to every customer for a week.",
        "Customers switch from the firm's large pack to its small pack."
      ],
      cols: ["Sales mix variance", "Sales quantity variance"],
      answer: [1, 0, 1, 0],
      why: "A smaller market and a strike cut total units sold, which is quantity. A rival's move on one model and a switch between packs change the blend sold, which is mix.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5a-13", o: "d5a", type: "mc", marks: 2, diff: 2,
      stem: "A firm sold exactly its budgeted total of 20,000 units, but in a different mix from budget. What is its sales quantity variance?",
      options: [
        "Equal to the sales mix variance",
        "Equal to the sales price variance",
        "Nil",
        "Equal to the sales volume variance"
      ],
      answer: 2,
      wrong: {
        0: "The mix variance is not nil here; the quantity variance is.",
        1: "Prices do not enter the quantity variance.",
        3: "Volume equals mix plus quantity; with quantity nil, volume equals mix, not quantity."
      },
      why: "The quantity variance depends on total units against budget. With 20,000 units sold as budgeted, it is nil, and the whole volume variance is mix.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5a-14", o: "d5a", type: "mc", marks: 2, diff: 3,
      stem: "Using the data below for Holbeach Ltd, what is the total sales mix contribution variance?",
      table: { caption: "Holbeach Ltd: sales for the period", head: ["Model", "Budgeted units", "Standard contribution", "Actual units"], rows: [["Basic", "5,000", "$15", "6,300"], ["Standard", "3,000", "$25", "2,900"], ["Deluxe", "2,000", "$40", "1,800"]] },
      options: ["$14,000 (A)", "$9,000 (F)", "$23,000 (F)", "$14,000 (F)"],
      answer: 0,
      wrong: {
        1: "This is the sales volume variance, comparing actual with budgeted units directly.",
        2: "This is the sales quantity variance: 1,000 more units at the $23 average.",
        3: "The size is right, but the blend moved towards Basic, the lowest margin, so it is adverse."
      },
      why: "Actual 11,000 units in the budgeted 5:3:2 mix: 5,500, 3,300 and 2,200. Mix: Basic $12,000 (F), Standard $10,000 (A), Deluxe $16,000 (A): $14,000 (A).",
      rev: ["solve", "fact"]
    },
    {
      id: "d5a-15", o: "d5a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a likely cause of an adverse sales mix variance?",
      options: [
        "A shortage of the highest-margin product",
        "A discount campaign on the lowest-margin product",
        "An equal fall in demand for every product",
        "A competitor's new rival to the highest-margin product"
      ],
      answer: 2,
      wrong: {
        0: "If the best product cannot be supplied, the blend shifts to lower margins: adverse mix.",
        1: "Promoting the lowest-margin product raises its share: adverse mix.",
        3: "Losing sales of the highest-margin product shifts the blend down: adverse mix."
      },
      why: "A fall in demand for all products in proportion keeps the budgeted mix and cuts total units: an adverse quantity variance with no mix effect.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5b-01", o: "d5b", type: "num", marks: 2, diff: 1,
      stem: "A firm's sales mix contribution variance is $4,000 (A) and its sales quantity contribution variance is $9,000 (F). What is its sales volume contribution variance? Give the size of the variance to the nearest $.",
      answer: { value: 5000, dp: 0, unit: "$" },
      steps: [
        "Volume = mix + quantity.",
        "−$4,000 + $9,000 = +$5,000, so $5,000 (F)."
      ],
      why: "The sales volume variance, at standard margins, is the sum of the mix and quantity variances; netting adverse against favourable leaves $5,000 favourable.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5b-02", o: "d5b", type: "mc", marks: 2, diff: 2,
      stem: "A sales volume variance is $2,000 (A) and the sales quantity variance is $6,000 (F). What is the sales mix variance?",
      options: ["$4,000 (A)", "$8,000 (F)", "$8,000 (A)", "$4,000 (F)"],
      answer: 2,
      wrong: {
        0: "This nets the two sizes but ignores that a favourable quantity needs a larger adverse mix to give an adverse volume.",
        1: "The size is right, but mix must be adverse for volume to be adverse with a favourable quantity.",
        3: "This subtracts the sizes and gets the direction wrong too."
      },
      why: "Mix = volume − quantity = (−$2,000) − (+$6,000) = −$8,000, so $8,000 adverse.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5b-03", o: "d5b", type: "num", marks: 2, diff: 2,
      stem: "Using the data below for Carrick Ltd, which uses absorption costing, what is the total sales volume profit variance? Give the size of the variance to the nearest $.",
      table: { caption: "Carrick Ltd: sales for the period", head: ["Product", "Budgeted units", "Standard profit per unit", "Actual units"], rows: [["X", "2,000", "$14", "1,800"], ["Y", "3,000", "$9", "3,300"], ["Z", "5,000", "$6", "5,400"]] },
      answer: { value: 2300, dp: 0, unit: "$" },
      steps: [
        "X: (1,800 − 2,000) x $14 = $2,800 (A).",
        "Y: (3,300 − 3,000) x $9 = $2,700 (F).",
        "Z: (5,400 − 5,000) x $6 = $2,400 (F).",
        "Total = $2,700 + $2,400 − $2,800 = $2,300 (F)."
      ],
      why: "The sales volume variance compares actual with budgeted units for each product at standard profit. It equals mix $1,950 (A) plus quantity $4,250 (F).",
      rev: ['solve', 'fact']
    },
    {
      id: "d5b-04", o: "d5b", type: "mc", marks: 2, diff: 2,
      stem: "What is the main benefit of splitting the sales volume variance into mix and quantity variances?",
      options: [
        "It removes the need for a sales price variance",
        "It shows whether total units or the blend sold caused it",
        "It values the volume effect at actual rather than standard margins",
        "It makes the volume variance favourable"
      ],
      answer: 1,
      wrong: {
        0: "The sales price variance is still needed for price effects.",
        2: "All three variances use standard margins.",
        3: "The split explains the variance; it does not change its direction."
      },
      why: "The split separates selling more or fewer units in total (quantity) from selling a different blend (mix), pointing managers to different causes.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5b-05", o: "d5b", type: "match", marks: 2, diff: 2,
      stem: "Each comparison below is valued at standard margin. Which variance does each give?",
      rows: [
        "Budgeted units against actual total units in the budgeted mix",
        "Actual total units in the budgeted mix against actual units in the actual mix",
        "Budgeted units against actual units in the actual mix"
      ],
      cols: ["Sales mix", "Sales quantity", "Sales volume"],
      answer: [1, 0, 2],
      why: "Actual total units in the budgeted mix splits the volume variance: from budget to it is quantity, and from it to actual is mix.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5b-06", o: "d5b", type: "mc", marks: 2, diff: 1,
      stem: "A firm sells one product only. Its sales volume variance is $3,500 (F). What are its sales mix and quantity variances?",
      options: [
        "Mix $3,500 (F), quantity nil",
        "Mix nil, quantity $3,500 (A)",
        "Mix $1,750 (F), quantity $1,750 (F)",
        "Mix nil, quantity $3,500 (F)"
      ],
      answer: 3,
      wrong: {
        0: "With one product there is no blend, so the mix variance must be nil.",
        1: "Quantity carries the whole volume variance in the same direction: favourable.",
        2: "The variance is not shared equally; with one product it is all quantity."
      },
      why: "A single product has no mix, so the mix variance is nil and the volume variance is entirely a quantity variance.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5b-07", o: "d5b", type: "num", marks: 2, diff: 2,
      stem: "A product has a standard contribution of $15 a unit and absorbs $5 of fixed overhead a unit. Sales were 400 units below budget. What is the sales volume variance under marginal costing? Give the size of the variance to the nearest $.",
      answer: { value: 6000, dp: 0, unit: "$" },
      steps: [
        "Under marginal costing the volume variance uses standard contribution.",
        "400 x $15 = $6,000 (A)."
      ],
      why: "Marginal costing values the volume variance at standard contribution, $15. Absorption costing would use standard profit, $10, giving $4,000 (A).",
      rev: ["solve", "fact"]
    },
    {
      id: "d5b-08", o: "d5b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO statements about the sales volume variance are correct?",
      options: [
        "It equals the sales mix variance plus the sales quantity variance",
        "Under absorption costing it is valued at standard profit per unit",
        "It includes the effect of selling at prices above standard",
        "It is valued at the actual margin earned on each unit",
        "It is always nil when the mix variance is nil"
      ],
      answer: [0, 1],
      wrong: {
        2: "Price effects are in the sales price variance.",
        3: "Volume variances use standard margins.",
        4: "A nil mix still leaves the quantity variance, so volume need not be nil."
      },
      why: "Volume splits into mix and quantity, all at standard margins: standard profit under absorption costing, standard contribution under marginal costing.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5b-09", o: "d5b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: The total sales margin variance equals the sales price variance plus the sales mix and quantity variances. 2: The sales mix variance plus the sales quantity variance equals the sales volume variance. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: {
        0: "Statement 2 is also right: mix and quantity make up volume.",
        1: "Statement 1 is also right: margin variance = price + volume, and volume = mix + quantity.",
        3: "Both follow from the way the sales variances are built."
      },
      why: "The sales margin variance splits into price and volume, and volume splits into mix and quantity, so both statements hold.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5b-10", o: "d5b", type: "mc", marks: 2, diff: 3,
      stem: "Wenna, a sales manager, reports a sales volume variance of only $1,000 (A) and says sales went to plan. The split shows quantity $24,000 (F) and mix $25,000 (A). What is the best response?",
      options: [
        "Agree: a $1,000 variance is not significant",
        "Disagree: far fewer units were sold than budgeted",
        "Agree: the mix and quantity variances cancel, so neither matters",
        "Disagree: more units were sold, but far more of them low-margin"
      ],
      answer: 3,
      wrong: {
        0: "A small net figure can hide large, significant variances.",
        1: "Quantity is favourable, so more units, not fewer, were sold.",
        2: "Each large variance needs explaining, even if they offset."
      },
      why: "The split shows two large effects: many more units sold, but a blend shifted heavily to lower-margin products. Both need managing even though they nearly cancel.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5b-11", o: "d5b", type: "num", marks: 2, diff: 2,
      stem: "A firm budgeted to sell 8,000 units in total, with a weighted average standard contribution of $14 a unit. It sold 8,800 units. What is the sales quantity contribution variance? Give the size of the variance to the nearest $.",
      answer: { value: 11200, dp: 0, unit: "$" },
      steps: [
        "Extra units = 8,800 − 8,000 = 800.",
        "Quantity variance = 800 x $14 = $11,200 (F)."
      ],
      why: "The quantity variance values the change in total units at the weighted average standard contribution, which is the margin of a unit sold in the budgeted mix.",
      rev: ["solve", "fact"]
    },
    {
      id: "d5b-12", o: "d5b", type: "match", marks: 2, diff: 2,
      stem: "For each pair of mix and quantity variances, what is the sales volume variance?",
      rows: ["Mix $3,000 (F), quantity $5,000 (A)", "Mix $4,500 (A), quantity $2,000 (F)", "Mix $1,500 (F), quantity $500 (F)"],
      cols: ["$2,000 (F)", "$2,000 (A)", "$2,500 (A)", "$2,500 (F)"],
      answer: [1, 2, 0],
      why: "Volume is mix plus quantity, netting favourable against adverse: +3,000 − 5,000 = 2,000 (A); −4,500 + 2,000 = 2,500 (A); +1,500 + 500 = 2,000 (F).",
      rev: ["solve", "fact"]
    },
    {
      id: "d5b-13", o: "d5b", type: "mc", marks: 2, diff: 2,
      stem: "A firm moves from absorption to marginal costing. How does its sales volume variance change, for the same units sold?",
      options: [
        "It is valued at standard contribution, so its size is larger",
        "It is valued at standard selling price, so its size is larger",
        "It is valued at standard profit, so its size is unchanged",
        "It disappears, as fixed costs are no longer absorbed"
      ],
      answer: 0,
      wrong: {
        1: "Volume variances use a margin, never the selling price.",
        2: "Standard profit is the absorption costing basis, which is being dropped.",
        3: "The volume variance remains; only its valuation changes."
      },
      why: "Standard contribution is larger than standard profit by the fixed overhead per unit, so the same unit difference gives a larger volume variance under marginal costing.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: [
    {
      id: "mtq-d5-01", area: "d", o: ["d5a", "d5b"],
      scenario: "Ferrand Ltd sells three models of electric bicycle and uses marginal costing. During the year a rival launched a cheaper premium bike, and Ferrand promoted its Basic model heavily in a market that grew more than expected. The marketing director, Ines, says that 'selling 1,000 more bikes than budget shows our sales team did well'. The budget and actual sales are below; actual prices matched standard.",
      table: { caption: "Ferrand Ltd: bicycle sales for the year", head: ["Model", "Budgeted units", "Standard contribution per unit", "Actual units"], rows: [["Basic", "4,000", "$20", "5,400"], ["Standard", "3,000", "$30", "2,700"], ["Deluxe", "1,000", "$50", "900"], ["Total", "8,000", "", "9,000"]] },
      items: [
        {
          id: "mtq-d5-01-1", type: "num", marks: 2, diff: 2,
          stem: "What is the sales quantity contribution variance? Give the size of the variance to the nearest $.",
          answer: { value: 27500, dp: 0, unit: "$" },
          steps: [
            "Budgeted contribution = 4,000 x $20 + 3,000 x $30 + 1,000 x $50 = $220,000.",
            "Weighted average contribution = $220,000 ÷ 8,000 = $27.50.",
            "Quantity = (9,000 − 8,000) x $27.50 = $27,500 (F)."
          ],
          why: "The quantity variance values the 1,000 extra bikes at the weighted average standard contribution of the budgeted mix.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d5-01-2", type: "mc", marks: 2, diff: 2,
          stem: "What is the total sales volume contribution variance?",
          options: ["$27,500 (F)", "$14,000 (A)", "$14,000 (F)", "$41,000 (F)"],
          answer: 2,
          wrong: {
            0: "This is the quantity variance only; it leaves out the mix effect.",
            1: "The size is right, but more contribution came from the units sold than budgeted: favourable.",
            3: "This adds the $13,500 mix variance to the quantity variance as if it were favourable."
          },
          why: "Basic +1,400 x $20 = $28,000 (F); Standard −300 x $30 = $9,000 (A); Deluxe −100 x $50 = $5,000 (A): $14,000 (F).",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d5-01-3", type: "match", marks: 2, diff: 2,
          stem: "Is each statement about Ferrand's sales variances true or false?",
          rows: [
            "The sales mix contribution variance is $13,500 (A).",
            "The sales volume variance equals the mix variance plus the quantity variance.",
            "The mix variance would be nil if every model had grown by 12.5%.",
            "The variances should be valued at actual contribution."
          ],
          cols: ["True", "False"],
          answer: [0, 0, 0, 1],
          why: "Mix = $14,000 (F) − $27,500 (F) = $13,500 (A), and volume = mix + quantity. Growth of 12.5% in every model keeps the budgeted mix. Standard, not actual, contribution is used.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d5-01-4", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO events in the scenario most likely caused the adverse mix variance?",
          options: [
            "The rival's cheaper premium bike",
            "The heavy promotion of the Basic model",
            "The growth in the size of the market",
            "Actual prices matching standard prices",
            "The use of marginal costing"
          ],
          answer: [0, 1],
          wrong: {
            2: "Market growth raises total units: the quantity variance.",
            3: "Prices at standard mean a nil sales price variance; they do not change the mix.",
            4: "The costing method decides the margin used, not the direction of the mix."
          },
          why: "The rival took sales from Ferrand's higher-margin models, and the promotion pushed buyers to the lowest-margin Basic, both shifting the blend downwards.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d5-01-5", type: "mc", marks: 2, diff: 3,
          stem: "What is the best assessment of Ines's claim?",
          options: [
            "She is right: the quantity variance shows that the year went to plan",
            "She is partly right: more units, but a poorer mix lost nearly half the gain",
            "She is wrong: the sales volume variance is adverse",
            "She is wrong: fewer units were sold than budgeted"
          ],
          answer: 1,
          wrong: {
            0: "The quantity variance ignores the $13,500 lost through the poorer mix.",
            2: "The volume variance is favourable, $14,000.",
            3: "9,000 bikes were sold against a budget of 8,000."
          },
          why: "Selling 1,000 more bikes gained $27,500 (quantity), but the shift to Basic lost $13,500 (mix), so volume gained only $14,000. The growth came partly from a lower-margin blend.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ]
};
