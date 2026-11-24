// ACCA PM part D6: Planning and operational variances. Original content (see acca/tools/FORMAT.md).
(window.ACCA_PM_DATA = window.ACCA_PM_DATA || {}).d6 = {
  lessons: {
    d6a: {
      cap: "The revised budget",
      tldr: "A revised budget resets the standards, after the event, to what should have been planned in the conditions that actually arose.",
      icon: "layers",
      points: [
        { h: "Why revise", t: "An original (**ex ante**) standard is set before the period from the forecasts available then. If conditions change in a way nobody could control, comparing actual results with it blames managers for things they could not influence." },
        { h: "Ex post standard", t: "The **revised** (ex post) standard is the one that would have been set had the conditions of the period been known. It keeps the original assumptions except those changed by events outside management's control." },
        { h: "Flex it too", t: "The revised budget is **flexed to actual output**: revised standard quantity per unit x revised standard price x actual units. Actual prices paid and actual quantities used never go into it." },
        { h: "Materials and labour", t: "Revise the **price** for a market-wide price or wage change, and the **quantity** or hours for a new specification, a regulation or a learning effect the original standard ignored." },
        { h: "Learning curve", t: "If the original hours assumed no learning, the revised hours for the actual output come from the curve: total hours = cumulative average time per unit x units. An 80% curve multiplies the average by 0.8 at each doubling." },
        { h: "Sales: market size", t: "Revised budgeted sales volume = **actual market size x budgeted market share**. The budgeted share is kept: the change in the size of the market is the planning change." },
        { h: "Three figures", t: "Original flexed budget, revised flexed budget and actual results. The gap between the first two is **planning**; the gap between the revised budget and actual is **operational**." }
      ],
      visual: {
        kind: "flow", title: "From original budget to actual",
        steps: [
          { h: "Original budget", t: "Ex ante standards, flexed to actual output" },
          { h: "Planning change", t: "Uncontrollable events: market prices, regulation, market size" },
          { h: "Revised budget", t: "Ex post standards, flexed to actual output" },
          { h: "Operational change", t: "What managers did against the revised standards" },
          { h: "Actual results", t: "Actual quantities at actual prices" }
        ]
      },
      terms: [
        { t: "Ex ante standard", d: "The original standard, set before the period from the forecasts available at the time." },
        { t: "Ex post standard", d: "A standard revised after the period to what should have been set had the actual conditions been known." },
        { t: "Revised budget", d: "A budget built on ex post standards and flexed to the actual output, used to measure operational performance." },
        { t: "Revised budgeted sales volume", d: "The actual size of the market multiplied by the budgeted market share." }
      ],
      example: {
        scenario: "Korvessa Ltd's original standard for a unit is 4 kg of material at $6 a kg and 2 hours of labour at $12 an hour. During the period a world shortage raised the market price of the material to $7 a kg for every buyer, and a new national minimum wage raised the rate to $13 an hour. Actual output was 3,000 units.",
        steps: [
          "Original flexed cost: materials 3,000 x 4 x $6 = $72,000; labour 3,000 x 2 x $12 = $72,000; total $144,000.",
          "Revised standard: materials 4 kg at $7 = $28 a unit; labour 2 hours at $13 = $26 a unit.",
          "Revised flexed materials = 3,000 x $28 = $84,000.",
          "Revised flexed labour = 3,000 x $26 = $78,000.",
          "Revised flexed budget = $84,000 + $78,000 = $162,000.",
          "The $18,000 between $144,000 and $162,000 is the cost of conditions nobody at Korvessa controlled."
        ],
        answer: "Korvessa's revised budget for the 3,000 units is $162,000; managers are judged on actual cost against this figure, not against $144,000."
      },
      traps: [
        { wrong: "Revise to the actual price paid.", right: "Revise to the price the market set; any extra paid is operational." },
        { wrong: "Use budgeted output in the revised budget.", right: "Flex the revised budget to actual output, as with any flexed budget." },
        { wrong: "Revised sales volume = actual share x budgeted market.", right: "It is actual market size x budgeted share." },
        { wrong: "Revise for every change in the period.", right: "Only for changes outside management's control." }
      ],
      check: {
        q: "A revised budget is flexed to which level of activity?",
        options: ["Budgeted output", "Actual output", "Practical capacity"],
        answer: 1,
        why: "Like any flexed budget, the revised budget shows what costs should have been for the output actually produced, at the revised standards."
      }
    },
    d6b: {
      cap: "When to revise",
      tldr: "Revise a standard only for changes outside management's control, or a clear error in the original; never to excuse poor performance.",
      icon: "scale",
      points: [
        { h: "The test", t: "Ask: was the change **outside the control** of the managers being judged, and could it not reasonably have been avoided? If yes, it is a planning matter and the standard may be revised." },
        { h: "Good reasons", t: "A **market-wide** price change, a national wage agreement or minimum wage, new **regulation** or a customer's change of specification, a change in the size of the whole market, a technical change across the industry." },
        { h: "Faulty standards", t: "A plain **error** in the original standard (a wrong figure, a learning effect ignored) also justifies a revision: the standard was never a fair target." },
        { h: "Bad reasons", t: "Poor buying, late orders, idle time from bad scheduling, wasteful working, a local dispute caused by management, a sales team's weak effort: these are **operational** and stay in the manager's variances." },
        { h: "Split mixed causes", t: "Often part of a variance is market-driven and part is the manager's doing. Only the **uncontrollable part** is planning; the rest stays operational." },
        { h: "Size is no reason", t: "A large adverse variance does not by itself justify a revision. What matters is **why** it arose, not how big it is." },
        { h: "Evidence", t: "A revision should rest on **independent** evidence, such as trade price indices, published wage agreements, industry market data or a regulator's notice, not the manager's own estimate." }
      ],
      visual: {
        kind: "compare", title: "Revise the standard or not?",
        cols: ["Cause", "Revise?", "Variance type"],
        rows: [
          { h: "World price rise", cells: ["Market price for all buyers", "Yes", "Planning"] },
          { h: "New regulation", cells: ["Law requires more material", "Yes", "Planning"] },
          { h: "Error in standard", cells: ["Wrong figure or learning ignored", "Yes", "Planning"] },
          { h: "Late buying", cells: ["Spot price paid at short notice", "No", "Operational"] },
          { h: "Poor scheduling", cells: ["Idle time the firm caused", "No", "Operational"] },
          { h: "Weak selling", cells: ["Market share lost", "No", "Operational"] }
        ]
      },
      terms: [
        { t: "Planning variance", d: "The part of a variance caused by the original standard being wrong for the conditions that arose, outside management's control." },
        { t: "Operational variance", d: "The part of a variance caused by how well or badly the work was done, measured against the revised standard." },
        { t: "Uncontrollable factor", d: "A cause of a variance that the manager being judged could not influence or avoid." }
      ],
      traps: [
        { wrong: "A big adverse variance justifies a revision.", right: "Only its cause can; size alone is no reason." },
        { wrong: "Any price rise is a planning matter.", right: "Only the market-wide part; paying above market is operational." },
        { wrong: "Revisions need only the manager's word.", right: "They need independent evidence and approval." },
        { wrong: "An error in the original standard must stand.", right: "A clear error makes the standard unfair, so it may be corrected." }
      ],
      check: {
        q: "Which change is most likely to justify revising a standard price?",
        options: ["The buyer ordered late", "A world shortage raised the price for all buyers", "The variance was very large"],
        answer: 1,
        why: "A market-wide price change is outside the buyer's control, so it is a planning matter; late ordering is the buyer's doing and size is no reason."
      }
    },
    d6c: {
      cap: "Splitting variances",
      tldr: "Split each variance into planning (original v revised standard) and operational (revised standard v actual) for materials, labour and sales.",
      icon: "arrows",
      points: [
        { h: "Material price", t: "**Planning** = (original std price - revised std price) x actual quantity. **Operational** = (revised std price - actual price) x actual quantity. Together they equal the ordinary price variance." },
        { h: "Material usage", t: "**Planning** = (original std quantity - revised std quantity, both for actual output) x original std price. **Operational** = (revised std quantity - actual quantity) x original std price." },
        { h: "Labour", t: "Rate: as material price, on actual hours paid. Efficiency: as usage, using **revised standard hours** for actual output, valued at the original standard rate." },
        { h: "Learning curve", t: "If the original hours ignored learning, revised hours come from the curve. Planning efficiency = (original hours - revised hours) x std rate; operational = (revised hours - actual hours) x std rate." },
        { h: "Market size", t: "Planning: (revised budgeted volume - original budgeted volume) x standard contribution per unit (standard profit under absorption costing). Revised volume = actual market x budgeted share." },
        { h: "Market share", t: "Operational: (actual sales volume - revised budgeted volume) x standard contribution per unit. Size and share add up to the sales volume variance." },
        { h: "Sales price", t: "Planning = (revised std price - original std price) x actual units sold. Operational = (actual price - revised std price) x actual units sold." },
        { h: "Read the causes", t: "Planning variances show **forecasting**: what the plan got wrong. Operational variances show **management**: buying, working and selling against fair targets." }
      ],
      visual: {
        kind: "compare", title: "The variances and their formulae",
        cols: ["Planning", "Operational"],
        rows: [
          { h: "Material price", cells: ["(Original - revised price) x AQ", "(Revised - actual price) x AQ"] },
          { h: "Material usage", cells: ["(Original - revised SQ) x std price", "(Revised SQ - AQ) x std price"] },
          { h: "Labour efficiency", cells: ["(Original - revised hours) x std rate", "(Revised - actual hours) x std rate"] },
          { h: "Sales volume", cells: ["Market size: revised - original volume", "Market share: actual - revised volume"] },
          { h: "Sales price", cells: ["(Revised - original price) x actual units", "(Actual - revised price) x actual units"] }
        ]
      },
      terms: [
        { t: "Market size variance", d: "The planning part of the sales volume variance: the effect on contribution of the whole market being larger or smaller than forecast." },
        { t: "Market share variance", d: "The operational part of the sales volume variance: the effect of winning a larger or smaller share of the actual market than budgeted." },
        { t: "Revised standard hours", d: "The hours actual output should have taken under the revised standard, for example with the learning effect allowed for." }
      ],
      example: {
        scenario: "Stavrel Ltd's original standard is 3 kg of material at $10 a kg. During the period the market price rose to $11 a kg, and a customer's new specification raised the fair usage to 3.2 kg a unit. Output was 1,000 units, using 3,300 kg bought for $37,950 ($11.50 a kg). Usage variances are valued at the original standard price.",
        steps: [
          "Price planning = ($10 - $11) x 3,300 = $3,300 A.",
          "Price operational = ($11 - $11.50) x 3,300 = $1,650 A.",
          "Usage planning = (3,000 - 3,200 kg) x $10 = $2,000 A.",
          "Usage operational = (3,200 - 3,300 kg) x $10 = $1,000 A.",
          "Total = $3,300 + $1,650 + $2,000 + $1,000 = $7,950 A.",
          "Check: original flexed cost 1,000 x 3 x $10 = $30,000; actual $37,950; difference $7,950 A."
        ],
        answer: "Of the $7,950 adverse variance, $5,300 is planning (the market and the specification) and $2,650 is operational: the buyer paid $0.50 a kg above market and production used 100 kg more than the revised standard."
      },
      traps: [
        { wrong: "Price planning on the standard quantity.", right: "Both price variances use the actual quantity bought." },
        { wrong: "Revised quantity on budgeted output.", right: "Usage variances compare quantities for the actual output." },
        { wrong: "Market share variance at selling price.", right: "Value sales volume variances at standard contribution (or standard profit)." },
        { wrong: "Planning plus operational differs from the total.", right: "They always add up to the ordinary variance against the original standard." }
      ],
      check: {
        q: "The operational material price variance compares the actual price with which price?",
        options: ["The original standard price", "The revised standard price", "Last year's actual price"],
        answer: 1,
        why: "Operational variances measure performance against the revised (ex post) standard; the gap between original and revised price is the planning variance."
      }
    },
    d6d: {
      cap: "Manipulating revisions",
      tldr: "Revising budgets with hindsight lets managers blame adverse results on planning, so revisions need independent evidence and approval.",
      icon: "warning",
      points: [
        { h: "The temptation", t: "If a manager is judged on operational variances, every dollar moved into **planning** improves the manager's record. Revisions made after the event invite this." },
        { h: "Hindsight", t: "The revised standard is set with **hindsight**, and judgement about what was controllable is often debatable. A persuasive manager can argue that almost any problem came from outside." },
        { h: "Overstating the change", t: "A buyer may claim the market rose more than it did, or a sales manager that the market shrank more, so that the **operational** variance looks small or favourable." },
        { h: "Both directions", t: "Senior managers can also manipulate: tightening a revised standard after the event can turn a manager's results adverse, for example to cut a **bonus**." },
        { h: "Moving targets", t: "Frequent revisions weaken the budget as a target. Managers may stop trying to beat it and **lobby** for easier standards instead; the effort goes into negotiation, not performance." },
        { h: "Controls", t: "Revisions only for uncontrollable causes, backed by **independent evidence** (indices, published agreements, market data), approved by someone other than the manager judged, recorded with reasons." },
        { h: "Keep both reports", t: "Report **planning variances** too, and review them: large or repeated ones show that forecasting needs work, and they keep the original plan accountable." }
      ],
      visual: {
        kind: "compare", title: "Manipulation and its controls",
        cols: ["What happens", "Control"],
        rows: [
          { h: "Overstated planning", cells: ["Manager inflates the market change", "Independent price or market data"] },
          { h: "Self-approval", cells: ["Manager sets own revised standard", "Approval by budget committee"] },
          { h: "Tightened after", cells: ["Senior staff revise to deny bonus", "Agreed rules, documented reasons"] },
          { h: "Endless lobbying", cells: ["Effort goes into renegotiating", "Revisions only for set causes"] },
          { h: "Hidden forecasting", cells: ["Planning variances ignored", "Report and review planning variances"] }
        ]
      },
      terms: [
        { t: "Hindsight", d: "Knowledge of what actually happened, available only after the event, used when revised standards are set." },
        { t: "Budget manipulation", d: "Changing targets or the split of variances to make reported performance look better or worse than it was." }
      ],
      traps: [
        { wrong: "A revised budget is always fairer.", right: "Only if revisions are honest and evidenced; otherwise it hides poor performance." },
        { wrong: "Only junior managers manipulate.", right: "Senior managers can also revise targets to suit themselves." },
        { wrong: "Planning variances need no review.", right: "They show forecasting errors and should be reported and explained." }
      ],
      check: {
        q: "Why might a manager judged on operational variances press for a large planning revision?",
        options: ["It makes the operational variances look better", "It raises the original budget", "It removes the need for a budget"],
        answer: 0,
        why: "Whatever is classed as planning is taken out of the operational variances, so a larger planning revision makes the manager's own results look better."
      }
    }
  },
  questions: [
    {
      id: "d6a-01", o: "d6a", type: "num", marks: 2, diff: 1,
      stem: "Calvessa Ltd's original standard for a unit is 4 kg of material at $6.00 a kg. During the period a world shortage raised the market price to $7.50 a kg for every buyer, and the standard price is revised. Actual output was 2,000 units. What is the revised flexed standard material cost of actual output? Give your answer to the nearest $.",
      answer: { value: 60000, dp: 0, unit: "$" },
      steps: [
        "Revised standard material cost per unit = 4 kg x $7.50 = $30.",
        "Revised flexed cost = 2,000 x $30 = $60,000."
      ],
      why: "The revised budget uses the ex post standard price for the actual output: revised standard quantity x revised standard price x actual units.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6a-02", o: "d6a", type: "mc", marks: 2, diff: 2,
      stem: "Istravo Co budgeted to sell 15% of a market forecast at 200,000 units. The market turned out to be 180,000 units, and Istravo sold 28,800 units. What is Istravo's revised budgeted sales volume?",
      options: ["30,000 units", "28,800 units", "27,000 units", "32,000 units"],
      answer: 2,
      wrong: {
        0: "This is the original budget, 15% of 200,000, not revised for the smaller market.",
        1: "This is actual sales, not the volume the budget should have been.",
        3: "This applies the actual share of 16% to the forecast market, the wrong way round."
      },
      why: "Revised budgeted volume = actual market size x budgeted share = 180,000 x 15% = 27,000 units. The share is kept because it is what management planned to win.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6a-03", o: "d6a", type: "num", marks: 2, diff: 3,
      stem: "Olvaro Ltd's original standard assumed every unit of a new product would take 10 hours. In fact an 80% learning curve applies, the first unit taking 10 hours, and the standard is revised for it. Actual output was 8 units. What are the revised standard hours for the actual output? Give your answer to two decimal places.",
      answer: { value: 40.96, dp: 2, unit: "hours" },
      steps: [
        "8 units is three doublings from 1 unit (1, 2, 4, 8).",
        "Cumulative average time per unit = 10 x 0.8 x 0.8 x 0.8 = 5.12 hours.",
        "Revised standard hours = 8 x 5.12 = 40.96 hours."
      ],
      why: "With learning, total time is the cumulative average time per unit times the number of units; at 80%, the average falls to 80% of its level at each doubling of output.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6a-04", o: "d6a", type: "mc", marks: 2, diff: 3,
      stem: "Solvane Co budgeted sales of 10,000 units at a standard contribution of $30 a unit. The whole market proved 10% smaller than forecast, and a world price rise in a material, outside Solvane's control, cut the standard contribution by $2 a unit. Both are accepted as planning changes. What is the revised budgeted contribution?",
      options: ["$270,000", "$280,000", "$252,000", "$300,000"],
      answer: 2,
      wrong: {
        0: "This revises the volume to 9,000 units but keeps the old contribution of $30.",
        1: "This revises the contribution to $28 but keeps the original volume of 10,000.",
        3: "This is the original budget, with neither revision made."
      },
      why: "Both uncontrollable changes go into the revised budget: 9,000 units (10% fewer, the budgeted share of a smaller market) x $28 = $252,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6a-05", o: "d6a", type: "mc", marks: 2, diff: 1,
      stem: "A revised budget for planning and operational variances is prepared ________. Which words correctly complete this sentence?",
      options: [
        "before the period, from forecasts made then",
        "after the period, from the actual costs paid",
        "after the period, for conditions that arose",
        "each month, by adding a further month ahead"
      ],
      answer: 2,
      wrong: {
        0: "That describes the original (ex ante) budget.",
        1: "Actual costs are the results being judged, not the revised targets.",
        3: "That describes a rolling budget, a different budgeting method."
      },
      why: "The revised (ex post) budget is set after the period, with hindsight, showing what the standards should have been in the conditions that actually arose.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6a-06", o: "d6a", type: "num", marks: 2, diff: 2,
      stem: "Varnoth Ltd makes 1,500 units in the period. A market-wide price change and a new national minimum wage are accepted as planning changes, and the standard is revised as below. What is the revised flexed standard variable cost of the actual output? Give your answer to the nearest $.",
      table: { caption: "Varnoth Ltd: standard per unit", head: ["Input", "Original", "Revised"], rows: [["Material", "3 kg at $4.50", "3 kg at $5.00"], ["Labour", "2 hours at $11", "2 hours at $12"], ["Variable overhead", "$4 per labour hour", "$4 per labour hour"]] },
      answer: { value: 70500, dp: 0, unit: "$" },
      steps: [
        "Revised cost per unit: material 3 x $5 = $15; labour 2 x $12 = $24; variable overhead 2 x $4 = $8; total $47.",
        "Revised flexed variable cost = 1,500 x $47 = $70,500."
      ],
      why: "Each line of the revised standard is revised quantity x revised price; the total is then flexed to actual output.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6a-07", o: "d6a", type: "mc", marks: 2, diff: 2,
      stem: "Abrevo Co's original standard is 2.5 kg of material a unit at $4 a kg. A new regulation requires 20% more material in every unit, and the standard usage is revised. Budgeted output was 4,500 units; actual output was 4,000 units. What is the revised flexed standard material cost?",
      options: ["$48,000", "$40,000", "$54,000", "$50,000"],
      answer: 0,
      wrong: {
        1: "This is the original standard flexed, with the regulation ignored.",
        2: "This uses budgeted output of 4,500 instead of actual output.",
        3: "This divides 2.5 kg by 0.8 instead of adding 20%: 3.125 kg a unit."
      },
      why: "Revised usage = 2.5 x 1.2 = 3 kg; revised flexed cost = 4,000 x 3 kg x $4 = $48,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6a-08", o: "d6a", type: "match", marks: 2, diff: 2,
      stem: "Which of the following figures are used in preparing a revised flexed budget for materials?",
      rows: ["Actual output", "Actual price paid per kg", "Revised standard price per kg", "Original budgeted output"],
      cols: ["Used", "Not used"],
      answer: [0, 1, 0, 1],
      why: "The revised flexed budget is revised standard quantity x revised standard price x actual output. The actual price is compared with it later; budgeted output is replaced by actual output when flexing.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6a-09", o: "d6a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: A revised budget should include only changes that were outside the control of the managers being judged. 2: A revised budget is flexed to the actual level of output. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: {
        0: "Statement 2 is also true: the revised budget is a flexed budget.",
        1: "Statement 1 is also true: controllable changes stay in the operational variances.",
        3: "Both statements describe how a revised budget is built."
      },
      why: "The revised budget changes the standards only for uncontrollable events, and like any budget used for control it is flexed to the actual output.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6a-10", o: "d6a", type: "num", marks: 2, diff: 1,
      stem: "Ilvanta Ltd's standard labour time is 1.5 hours a unit at $11.00 an hour. A new national minimum wage raises the rate for all employers by 10%, and the standard is revised. What is the revised standard labour cost of one unit? Give your answer to two decimal places.",
      answer: { value: 18.15, dp: 2, unit: "$" },
      steps: [
        "Revised rate = $11.00 x 1.10 = $12.10 an hour.",
        "Revised standard labour cost = 1.5 x $12.10 = $18.15."
      ],
      why: "A legal minimum wage that applies to every employer is outside management's control, so the rate in the standard is revised; the hours are unchanged.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6a-11", o: "d6a", type: "mc", marks: 2, diff: 2,
      stem: "Mirevale Co's standard price for a chemical is $5.00 a kg. During the period the market price rose to $5.40 a kg because a major producer closed. Lauren, the buyer, ordered late and paid $5.70 a kg. Average prices over the period were $5.55 a kg. Which price should be used in the revised standard?",
      options: ["$5.70", "$5.40", "$5.00", "$5.55"],
      answer: 1,
      wrong: {
        0: "This is the price Lauren paid; the extra $0.30 came from ordering late and is operational.",
        2: "This is the original standard, ignoring a change outside Mirevale's control.",
        3: "This average mixes the market rise with Lauren's late buying."
      },
      why: "The revised standard reflects the uncontrollable market price of $5.40. The gap between that and $5.70 is the buyer's operational variance.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6a-12", o: "d6a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about a revised budget are correct?",
      options: [
        "It shows what results should have been in the conditions that arose",
        "It replaces the actual results in the management accounts",
        "Its gap from the original flexed budget is caused by planning changes",
        "It must be prepared before the period begins",
        "It uses the actual prices paid for every input"
      ],
      answer: [0, 2],
      wrong: {
        1: "Actual results are still reported; the revised budget is the yardstick they are compared with.",
        3: "It is prepared after the event, with hindsight.",
        4: "It uses revised standard prices; actual prices are what it is compared with."
      },
      why: "The revised budget is an ex post target: the planning variance is the gap between it and the original budget, and the operational variance the gap between it and actual.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6a-13", o: "d6a", type: "mc", marks: 2, diff: 2,
      stem: "Why is a revised budget used to judge operating managers?",
      options: [
        "It sets every adverse variance to nil",
        "It shows performance against fair targets",
        "It removes the need for an original budget",
        "It uses the actual costs of the period"
      ],
      answer: 1,
      wrong: {
        0: "Operational variances can still be adverse when managers do badly.",
        2: "The original budget is still needed to measure planning variances.",
        3: "It uses revised standard costs, not actual costs."
      },
      why: "By removing the effect of uncontrollable changes, the revised budget compares actual results with what a competent manager could have achieved in the actual conditions.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6a-14", o: "d6a", type: "num", marks: 2, diff: 1,
      stem: "Rovantis Co budgeted for a 25% share of a market forecast at 64,000 units. Industry data show the market was in fact 10% smaller than forecast. What is Rovantis's revised budgeted sales volume? Give your answer to the nearest unit.",
      answer: { value: 14400, dp: 0, unit: "units" },
      steps: [
        "Actual market = 64,000 x 0.9 = 57,600 units.",
        "Revised budgeted volume = 57,600 x 25% = 14,400 units."
      ],
      why: "The revised budget keeps the budgeted share and applies it to the actual size of the market.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6a-15", o: "d6a", type: "mc", marks: 2, diff: 2,
      stem: "Tremolva Ltd's original standard allowed 100 hours for each unit of a new product. A 90% learning curve in fact applies, the first unit taking 100 hours, and the standard is revised for it. Actual output was 4 units. What are the revised standard hours for the actual output?",
      options: ["400 hours", "360 hours", "81 hours", "324 hours"],
      answer: 3,
      wrong: {
        0: "This is the original standard, with no learning allowed for.",
        1: "This applies only one doubling (4 x 90), but 4 units is two doublings from 1.",
        2: "This is the cumulative average time per unit, not the total for 4 units."
      },
      why: "Average time per unit for 4 units = 100 x 0.9 x 0.9 = 81 hours; total = 4 x 81 = 324 hours.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6b-01", o: "d6b", type: "match", marks: 2, diff: 2,
      stem: "Would each of the following events at Ulsanti Co justify revising the original standard?",
      rows: [
        "A flood at a major mine raises the market price of copper for every buyer.",
        "The buyer forgets to renew a fixed-price contract and pays spot prices.",
        "A new law requires a fire-retardant coating on every unit sold.",
        "Staff work slowly because a supervisor who left was not replaced."
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "A market-wide price rise and a new legal requirement are outside management's control, so they are planning changes. A missed contract renewal and an unfilled supervisor post are management failures and stay operational.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6b-02", o: "d6b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following would justify revising the standard labour rate?",
      options: [
        "Overtime worked because jobs were poorly scheduled",
        "A national pay award binding every firm in the industry",
        "Agency staff hired after the firm's own staff resigned",
        "A one-off bonus the manager agreed to pay to clear a backlog"
      ],
      answer: 1,
      wrong: {
        0: "Poor scheduling is a management failure, so the overtime premium is operational.",
        2: "Staff turnover and the response to it are within management's control.",
        3: "The manager chose to pay the bonus, so its cost is operational."
      },
      why: "An industry-wide pay award is imposed from outside and could not have been avoided, so the standard rate is revised and the change is a planning variance.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6b-03", o: "d6b", type: "mr", marks: 2, diff: 2,
      stem: "Zelmora Co is reviewing its material variances for the quarter. Which TWO of the following would NOT justify a revision of its material standards?",
      options: [
        "Wastage rose because a machine was not serviced on time",
        "A regulator banned a solvent and a dearer one must be used",
        "A currency fall raised the price of the material for all importers",
        "The buyer chose a slower supplier and paid for urgent air freight",
        "The original standard had been typed as 2.0 kg instead of 2.5 kg"
      ],
      answer: [0, 3],
      wrong: {
        1: "A regulator's ban is outside management's control, so the standard should be revised.",
        2: "A currency movement affecting every importer is a market-wide change.",
        4: "A clear error in the original standard makes it an unfair target, so it can be corrected."
      },
      why: "Late servicing and a buyer's own choice of supplier are controllable management decisions, so their costs stay in the operational variances.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6b-04", o: "d6b", type: "mc", marks: 2, diff: 2,
      stem: "Tomas, the buyer at Dorvalle Fabrics, asks for the standard price of cotton to be revised upwards. He switched to a premium supplier for faster delivery; the market price of cotton did not change. How should his request be treated?",
      options: [
        "Accepted, because the price he paid was higher",
        "Accepted, because faster delivery helps the business",
        "Refused, because only the sales director can revise",
        "Refused, because the change was his own decision"
      ],
      answer: 3,
      wrong: {
        0: "A higher price paid is the variance itself, not a reason for revising the target.",
        1: "Any benefit of faster delivery is a point to weigh when judging him, not a planning change.",
        2: "Who approves matters, but the request fails on its cause, whoever decides."
      },
      why: "The higher cost came from a choice Tomas made, not from the market, so it is controllable and stays in his operational price variance; any delivery benefit can be weighed separately.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6b-05", o: "d6b", type: "mc", marks: 2, diff: 1,
      stem: "A standard should be revised only for a change that was ________. Which words correctly complete this sentence?",
      options: [
        "large compared with the budget",
        "outside the manager's control",
        "reported to the board in time",
        "adverse to the period's profit"
      ],
      answer: 1,
      wrong: {
        0: "Size is no reason: a large variance may be entirely the manager's doing.",
        2: "Reporting a change does not make it uncontrollable.",
        3: "Favourable uncontrollable changes are revised too, not only adverse ones."
      },
      why: "Planning variances isolate the effect of events managers could not control, so the revision test is about the cause of the change.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6b-06", o: "d6b", type: "match", marks: 2, diff: 2,
      stem: "Isomarre Co sells garden furniture. Classify each cause of its sales variances as planning or operational.",
      rows: [
        "The whole market fell after a very wet summer across the country.",
        "Isomarre's share fell because its website was down for three weeks.",
        "Market prices fell after a large overseas maker entered the industry.",
        "Sales staff gave bigger discounts than policy allowed to win orders."
      ],
      cols: ["Planning", "Operational"],
      answer: [0, 1, 0, 1],
      why: "Weather that shrinks the whole market and a market-wide price fall are outside Isomarre's control. A website failure and unauthorised discounts are management matters and belong in the operational variances.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6b-07", o: "d6b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: A clear error found in the original standard can justify revising it. 2: A very large adverse variance can by itself justify revising the standard. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is false: size tells nothing about the cause; statement 1 is true.",
        2: "Statement 2 is false: a variance's size is no reason to revise.",
        3: "Statement 1 is true: an erroneous standard was never a fair target."
      },
      why: "An error in the original standard means it was never a fair target, so it can be corrected. Whether a variance is large says nothing about whether it was controllable.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6b-08", o: "d6b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following would justify revising the standard hours for a product at Ostravo Ltd?",
      options: [
        "A customer changes the design so that each unit needs an extra process",
        "A machine breaks down because its maintenance was postponed",
        "The original standard ignored the learning effect on a new product",
        "New staff were hired without the usual induction training",
        "Morale is low after a pay dispute the firm handled badly"
      ],
      answer: [0, 2],
      wrong: {
        1: "Postponed maintenance was a management decision, so the lost time is operational.",
        3: "Skipping training is within management's control.",
        4: "A dispute handled badly by the firm is an internal, controllable matter."
      },
      why: "A customer's design change is imposed from outside, and a standard that ignored learning was faulty from the start: both justify revised standard hours.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6b-09", o: "d6b", type: "mc", marks: 2, diff: 2,
      stem: "Quintavo Co's material price variance for the quarter is $9,000 adverse. Trade price indices show that $6,000 of it came from a market-wide price rise; the other $3,000 came from buying at short notice. How much of the variance should be treated as a planning variance?",
      options: ["$9,000", "$3,000", "$0", "$6,000"],
      answer: 3,
      wrong: {
        0: "This treats the buyer's short-notice buying as uncontrollable too.",
        1: "This is the operational part: the cost of the buyer's own late ordering.",
        2: "The market-wide rise was outside the buyer's control and should be separated."
      },
      why: "Only the uncontrollable part of a variance is planning. The $3,000 from short-notice buying stays in the buyer's operational price variance.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6b-10", o: "d6b", type: "mc", marks: 2, diff: 1,
      stem: "Which evidence would best support revising Urvento Co's standard price for steel?",
      options: [
        "The buyer's estimate of what steel should have cost",
        "The actual price Urvento paid for its steel",
        "A published index of steel prices for the period",
        "The variance shown in last year's accounts"
      ],
      answer: 2,
      wrong: {
        0: "The buyer is judged on the result, so the buyer's own estimate is not independent.",
        1: "The actual price includes the buyer's own performance, which the revision must exclude.",
        3: "Last year's variance says nothing about market prices this period."
      },
      why: "A revision should rest on independent, external evidence of what the market price was, so that only the uncontrollable change is taken out.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6b-11", o: "d6b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about revising standards true or false?",
      rows: [
        "A favourable change outside management's control should also lead to a revision.",
        "Higher costs from a strike at the firm's own plant, caused by management's handling of a pay claim, justify a revision.",
        "A revision should be supported by evidence from outside the department judged.",
        "Once a standard is revised, the original standard is no longer needed."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Revisions remove uncontrollable effects in either direction and need independent support. A strike caused by management's own handling of a pay claim is controllable, so it is an operational matter. The original standard is still needed to measure planning variances.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6b-12", o: "d6b", type: "mc", marks: 2, diff: 3,
      stem: "Albrisk Co's sales volume fell 12% short of budget. Industry data show the whole market fell by 5%; Albrisk's share fell because its delivery times lengthened. Which treatment is right?",
      options: [
        "Treat all of the shortfall as operational",
        "Treat all of the shortfall as planning",
        "Revise the share to the share actually won",
        "Revise only for the 5% fall in the market"
      ],
      answer: 3,
      wrong: {
        0: "The fall in the whole market was outside Albrisk's control and should be taken out.",
        1: "Longer delivery times are Albrisk's own doing, so the share lost is operational.",
        2: "Revising the share to the actual share would hide the effect of the slow deliveries."
      },
      why: "The market size change is a planning matter, so the budgeted volume is revised for it. The share is kept at budget, so the share lost through slow delivery shows as an operational market share variance.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6b-13", o: "d6b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following would NOT justify a revision of Dunvarro Co's standard material usage?",
      options: [
        "A customer asks for thicker panels in every unit",
        "Safety rules now require a heavier frame",
        "The engineers' original figure omitted a component",
        "Operators cut the material carelessly"
      ],
      answer: 3,
      wrong: {
        0: "A customer's change of specification is outside production's control.",
        1: "New safety rules are imposed from outside and change the fair usage.",
        2: "A component left out of the original figure is an error in the standard."
      },
      why: "Careless cutting is an operational inefficiency: it is exactly what the operational usage variance should show, so it is no reason to change the standard.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6b-14", o: "d6b", type: "mc", marks: 2, diff: 3,
      stem: "Nikhil, a production manager, says the standard time for a job should be revised because his team took 15% longer than standard all quarter. He gives no other reason. What is the best response?",
      options: [
        "Revise the standard, since it was clearly not met",
        "Revise it only if a cause outside his control is shown",
        "Never revise standard times during the year",
        "Revise it, then judge him on the planning variance"
      ],
      answer: 1,
      wrong: {
        0: "Missing a standard does not prove it was unfair; the team may simply have worked slowly.",
        2: "Revisions are proper during the year when an uncontrollable change is shown.",
        3: "Managers are judged on operational variances, not planning variances."
      },
      why: "The failure to meet a standard is the variance, not its cause. A revision needs evidence of a change outside the manager's control, such as a design change or a faulty standard.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6c-01", o: "d6c", type: "num", marks: 2, diff: 1,
      stem: "Halvessa Ltd's original standard price for a material is $5.00 a kg. A world shortage raised the market price to $5.60 a kg, and the standard is revised. Halvessa bought and used 12,000 kg for $69,000. What is the material price planning variance? Give its size to the nearest $.",
      answer: { value: 7200, dp: 0, unit: "$" },
      steps: [
        "Price planning variance = (original std price - revised std price) x actual quantity.",
        "= ($5.00 - $5.60) x 12,000 = $7,200 adverse."
      ],
      why: "The planning price variance values the change from the original to the revised standard price on the actual quantity bought.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6c-02", o: "d6c", type: "mc", marks: 2, diff: 2,
      stem: "Norvelt Co's original standard price for a resin was $20 a kg. Market prices fell during the period, and the standard is revised to $18 a kg. Norvelt bought 3,000 kg at $18.50 a kg. What is the operational material price variance?",
      options: ["$1,500 favourable", "$4,500 favourable", "$6,000 favourable", "$1,500 adverse"],
      answer: 3,
      wrong: {
        0: "The size is right, but paying more than the revised price of $18 is adverse.",
        1: "This compares the actual price with the original standard: the ordinary price variance.",
        2: "This is the planning variance: ($20 - $18) x 3,000."
      },
      why: "Operational price variance = (revised std price - actual price) x actual quantity = ($18 - $18.50) x 3,000 = $1,500 adverse. The buyer paid more than the market price.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6c-03", o: "d6c", type: "num", marks: 2, diff: 2,
      stem: "Tarvelle Ltd's original standard is 2 kg of material a unit at $10 a kg. A customer's new specification raised the fair usage to 2.4 kg a unit, and the standard is revised. Actual output was 5,000 units. Usage variances are valued at the original standard price. What is the material usage planning variance? Give its size to the nearest $.",
      answer: { value: 20000, dp: 0, unit: "$" },
      steps: [
        "Original standard quantity for actual output = 5,000 x 2 = 10,000 kg.",
        "Revised standard quantity for actual output = 5,000 x 2.4 = 12,000 kg.",
        "Usage planning variance = (10,000 - 12,000) x $10 = $20,000 adverse."
      ],
      why: "The usage planning variance compares the original and revised standard quantities for the actual output, valued at the original standard price.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6c-04", o: "d6c", type: "mc", marks: 2, diff: 2,
      stem: "Umbrel Co made 3,000 units. Its original standard was 3.5 kg a unit at $6 a kg; new safety rules raised the revised standard to 4 kg a unit. Actual usage was 11,700 kg. Usage variances are valued at the original standard price. What is the operational material usage variance?",
      options: ["$1,800 favourable", "$1,800 adverse", "$7,200 adverse", "$9,000 adverse"],
      answer: 0,
      wrong: {
        1: "The size is right, but using less than the revised 12,000 kg is favourable.",
        2: "This compares actual usage with the original standard of 10,500 kg: the ordinary usage variance.",
        3: "This is the planning variance: (10,500 - 12,000) x $6."
      },
      why: "Revised standard quantity = 3,000 x 4 = 12,000 kg. Operational usage variance = (12,000 - 11,700) x $6 = $1,800 favourable.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6c-05", o: "d6c", type: "num", marks: 2, diff: 3,
      stem: "Pallimor Ltd's original standard allowed 50 hours for each batch of a new product, at $20 an hour. The standard is revised because an 80% learning curve in fact applies, the first batch taking 50 hours. Four batches were made in 140 hours. Efficiency variances are valued at the original standard rate. What is the labour efficiency planning variance? Give its size to the nearest $.",
      answer: { value: 1440, dp: 0, unit: "$" },
      steps: [
        "Original standard hours = 4 x 50 = 200 hours.",
        "Revised: 4 batches is two doublings, so average = 50 x 0.8 x 0.8 = 32 hours; total = 4 x 32 = 128 hours.",
        "Planning variance = (200 - 128) x $20 = $1,440 favourable."
      ],
      why: "The planning efficiency variance compares the original standard hours with the revised hours that allow for learning, valued at the standard rate. The original standard was too generous.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6c-06", o: "d6c", type: "mc", marks: 2, diff: 3,
      stem: "Arvenna Co's original standard allowed 20 hours for each unit of a new product, at $15 an hour. The standard is revised because a 90% learning curve in fact applies, the first unit taking 20 hours. Four units were made in 70 hours. What is the operational labour efficiency variance, valued at the original standard rate?",
      options: ["$150 favourable", "$228 favourable", "$78 adverse", "$78 favourable"],
      answer: 2,
      wrong: {
        0: "This compares actual hours with the original 80 hours, ignoring learning.",
        1: "This is the planning variance: (80 - 64.8) x $15.",
        3: "The size is right, but taking longer than the revised hours is adverse."
      },
      why: "Average time for 4 units = 20 x 0.9 x 0.9 = 16.2 hours; revised hours = 64.8. Operational variance = (64.8 - 70) x $15 = $78 adverse.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6c-07", o: "d6c", type: "num", marks: 2, diff: 2,
      stem: "Dravento Ltd budgeted for a 10% share of a market forecast at 80,000 units. The market was in fact 72,000 units. Standard contribution is $25 a unit. What is the market size variance? Give its size to the nearest $.",
      answer: { value: 20000, dp: 0, unit: "$" },
      steps: [
        "Original budgeted volume = 80,000 x 10% = 8,000 units.",
        "Revised budgeted volume = 72,000 x 10% = 7,200 units.",
        "Market size variance = (7,200 - 8,000) x $25 = $20,000 adverse."
      ],
      why: "The market size (planning) variance compares the revised with the original budgeted volume, at the budgeted share, valued at standard contribution per unit.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6c-08", o: "d6c", type: "mc", marks: 2, diff: 3,
      stem: "Lumbrell Co budgeted for a 30% share of a market forecast at 20,000 units, at a standard selling price of $120 and a standard contribution of $50 a unit. The market was in fact 24,000 units, and Lumbrell sold 6,900 units. What is the market share variance?",
      options: ["$45,000 favourable", "$15,000 adverse", "$60,000 favourable", "$36,000 adverse"],
      answer: 1,
      wrong: {
        0: "This is the whole sales volume variance against the original budget of 6,000 units.",
        2: "This is the market size variance: (7,200 - 6,000) x $50.",
        3: "This values the 300 units at the selling price instead of standard contribution."
      },
      why: "Revised budgeted volume = 24,000 x 30% = 7,200 units. Market share variance = (6,900 - 7,200) x $50 = $15,000 adverse: Lumbrell won only 28.75% of the market.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6c-09", o: "d6c", type: "match", marks: 2, diff: 2,
      stem: "Quillorn Ltd has an adverse material price variance. Would each cause below give a planning or an operational variance?",
      rows: [
        "The government raised import duty on the material for all importers.",
        "The buyer lost a bulk discount by splitting orders.",
        "The original standard used last year's price list by mistake.",
        "A rush order was placed after stock records were wrong."
      ],
      cols: ["Planning", "Operational"],
      answer: [0, 1, 0, 1],
      why: "A duty rise for every importer and an error in the original standard are planning matters. A lost discount and a rush order from poor records are within the business's control, so they are operational.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6c-10", o: "d6c", type: "mc", marks: 2, diff: 2,
      stem: "Zorvane Co's standard selling price was $40 a unit. A competitor's entry cut market prices, and the standard price is revised to $37. Zorvane sold 5,000 units at $38. What is the operational sales price variance?",
      options: ["$15,000 adverse", "$10,000 adverse", "$5,000 adverse", "$5,000 favourable"],
      answer: 3,
      wrong: {
        0: "This is the planning variance: ($37 - $40) x 5,000.",
        1: "This compares the actual price with the original price: the ordinary sales price variance.",
        2: "The size is right, but selling above the revised price is favourable."
      },
      why: "Operational sales price variance = (actual price - revised std price) x actual units = ($38 - $37) x 5,000 = $5,000 favourable.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6c-11", o: "d6c", type: "num", marks: 2, diff: 1,
      stem: "Corventa Ltd's original standard labour rate was $14.00 an hour. An industry-wide pay agreement raised the fair rate to $15.00, and the standard is revised. Employees were paid for 6,000 hours at $15.20 an hour. What is the labour rate planning variance? Give its size to the nearest $.",
      answer: { value: 6000, dp: 0, unit: "$" },
      steps: [
        "Rate planning variance = (original std rate - revised std rate) x actual hours paid.",
        "= ($14.00 - $15.00) x 6,000 = $6,000 adverse."
      ],
      why: "As with the material price variance, the planning rate variance values the change in the standard rate on the actual hours paid.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6c-12", o: "d6c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about planning and operational variances are correct?",
      options: [
        "Planning and operational variances add up to the ordinary variance against the original standard",
        "Operational variances compare actual results with the original standard",
        "The market share variance is the operational part of the sales volume variance",
        "Planning variances are always adverse",
        "Usage planning variances are based on budgeted output"
      ],
      answer: [0, 2],
      wrong: {
        1: "Operational variances compare actual results with the revised standard.",
        3: "Planning variances can be favourable, for example when market prices fall.",
        4: "Usage variances, planning and operational, are based on actual output."
      },
      why: "The split divides the ordinary variance into a planning part (original v revised) and an operational part (revised v actual); for sales volume these are market size and market share.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6c-13", o: "d6c", type: "num", marks: 2, diff: 2,
      stem: "Falvano Co's original standard price for a powder was $3.00 a kg. Market prices rose and the standard is revised to $3.30 a kg. Falvano bought 40,000 kg for $129,600. What is the operational material price variance? Give its size to the nearest $.",
      answer: { value: 2400, dp: 0, unit: "$" },
      steps: [
        "Revised standard cost of actual purchases = 40,000 x $3.30 = $132,000.",
        "Actual cost = $129,600 ($3.24 a kg).",
        "Operational price variance = $132,000 - $129,600 = $2,400 favourable."
      ],
      why: "The buyer paid $0.06 a kg less than the revised market price, a favourable operational variance, even though the ordinary variance against $3.00 is adverse.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6c-14", o: "d6c", type: "mc", marks: 2, diff: 2,
      stem: "Lantrevo Ltd's material price variance is split into a planning variance of $8,000 adverse and an operational variance of $1,200 favourable. What is the best explanation?",
      options: [
        "The buyer paid well above both the original and the market price",
        "The market price fell, but the buyer missed the chance to gain from it",
        "Market prices rose, but the buyer paid a little less than market",
        "The original standard was set too high and should be lowered"
      ],
      answer: 2,
      wrong: {
        0: "A favourable operational variance means the buyer paid less than the revised market price.",
        1: "An adverse planning variance means the revised price is above the original: prices rose.",
        3: "An adverse planning variance means the original price was too low, not too high."
      },
      why: "The adverse planning variance shows an uncontrollable rise in market prices; the favourable operational variance shows the buyer did better than the new market price.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6c-15", o: "d6c", type: "match", marks: 2, diff: 3,
      stem: "Pravona Co's original material standard was 5 kg at $2 a kg. The standard is revised to 5 kg at $2.40 a kg after a market-wide rise. 1,000 units were made using 4,800 kg bought for $11,280. Usage variances are valued at the original standard price. Is each variance favourable or adverse?",
      rows: ["Price planning variance", "Price operational variance", "Usage variance", "Total material cost variance"],
      cols: ["Favourable", "Adverse"],
      answer: [1, 0, 0, 1],
      why: "Actual price = $11,280 ÷ 4,800 = $2.35. Price planning ($2.00 - $2.40) x 4,800 = $1,920 A; operational ($2.40 - $2.35) x 4,800 = $240 F; usage (5,000 - 4,800) x $2 = $400 F; total $10,000 - $11,280 = $1,280 A.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6c-16", o: "d6c", type: "mc", marks: 2, diff: 1,
      stem: "How is the material usage planning variance calculated?",
      options: [
        "(Original std quantity - revised std quantity) x original std price, for actual output",
        "(Revised std quantity - actual quantity) x original std price, for actual output",
        "(Original std price - revised std price) x actual quantity used",
        "(Original std quantity - actual quantity) x revised std price, for budgeted output"
      ],
      answer: 0,
      wrong: {
        1: "This is the operational usage variance.",
        2: "This is the price planning variance.",
        3: "Usage variances use actual output, and this compares actual with the original standard."
      },
      why: "The usage planning variance measures the change in the standard quantity itself, for the output actually made, at the original standard price.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6d-01", o: "d6d", type: "mc", marks: 2, diff: 2,
      stem: "Sarvello Co pays its buyer a bonus based on the operational material price variance. The buyer also proposes the revised standard price each quarter. What is the main risk?",
      options: [
        "The buyer will report the planning variance before the quarter has ended",
        "The buyer will propose a revised price above the true market price",
        "The original standard price will be set too high",
        "The buyer will buy too little material to meet output"
      ],
      answer: 1,
      wrong: {
        0: "Timing of reports is not what the arrangement encourages.",
        2: "The original standard is set before the period and is not changed by this arrangement.",
        3: "Buying too little is not encouraged by a bonus on price variances."
      },
      why: "A higher revised price moves cost into the planning variance and makes the buyer's operational variance look better, so a buyer who sets the revision has a reason to overstate it.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6d-02", o: "d6d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are ways in which budget revisions can be used to manipulate reported results?",
      options: [
        "Claiming a larger fall in the market than industry data show",
        "Revising the standard price to the published market index",
        "Tightening a manager's revised standard after the event to cut a bonus",
        "Reporting planning variances separately to the board",
        "Asking the budget committee to approve each revision"
      ],
      answer: [0, 2],
      wrong: {
        1: "Using a published index is the proper basis for a revision.",
        3: "Reporting planning variances is good practice: it keeps forecasting accountable.",
        4: "Independent approval is a control against manipulation."
      },
      why: "Overstating an uncontrollable change flatters a manager's operational results; tightening a revised standard after the event can make them look worse. Revisions can be bent either way.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6d-03", o: "d6d", type: "mc", marks: 2, diff: 1,
      stem: "Which control would best prevent a manager manipulating results through budget revisions?",
      options: [
        "Letting each manager set the revised standards for their own area",
        "Revising standards whenever a variance exceeds 10% of budget",
        "Approval of revisions by an independent party, based on external evidence",
        "Reporting only the operational variances, not planning ones, to senior management"
      ],
      answer: 2,
      wrong: {
        0: "Self-set revisions are exactly what makes manipulation possible.",
        1: "Size is no reason for revision and would reward poor performance.",
        3: "Hiding planning variances removes the check on revisions and on forecasting."
      },
      why: "Revisions approved by someone other than the manager judged, and supported by independent evidence such as indices or published agreements, are hard to bend.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6d-04", o: "d6d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about budget revisions true or false?",
      rows: [
        "Revised standards are set with hindsight, which leaves room for judgement.",
        "Only junior managers can use revisions to distort results.",
        "Frequent revisions can lead managers to lobby rather than improve performance.",
        "Classifying more of a variance as planning makes operational results look worse."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Hindsight and judgement leave room for bias, and frequent revisions turn effort into lobbying. Senior managers can manipulate revisions too. Moving more into planning makes operational results look better, not worse.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6d-05", o: "d6d", type: "mc", marks: 2, diff: 2,
      stem: "Ingrid, a sales manager at Ambrevo Co, is judged on the market share variance. She estimates the size of the market herself from her team's contacts. What change would most reduce the risk of manipulation?",
      options: [
        "Using market size data from an independent trade body",
        "Judging her on the market size variance instead",
        "Revising her budgeted market share each quarter",
        "Removing the market share variance from her report"
      ],
      answer: 0,
      wrong: {
        1: "The market size variance is outside her control, so it is not a fair measure of her.",
        2: "Revising her share would remove the very thing she is meant to be judged on.",
        3: "Without the share variance her selling performance would not be measured at all."
      },
      why: "If Ingrid understates the market, more of the shortfall becomes planning and her share variance looks better. Independent market data remove that scope.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6d-06", o: "d6d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: Revising a budget after the event can make poor operational performance look acceptable. 2: Senior managers may revise a budget after the event to avoid paying a bonus. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: {
        0: "Statement 2 is also true: revisions can be bent against managers too.",
        1: "Statement 1 is also true: overstated planning changes hide poor performance.",
        3: "Both describe real ways revisions are manipulated."
      },
      why: "Manipulation can flatter a manager (overstating planning changes) or punish one (tightening revised standards); both are risks of setting targets after the event.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6d-07", o: "d6d", type: "mc", marks: 2, diff: 2,
      stem: "Market prices of Evantor Co's main material rose by $0.40 a kg according to the industry price index. On purchases of 20,000 kg the total price variance was $14,000 adverse. The buyer claims the market rose by $0.65 a kg. If his claim were accepted, what would his operational price variance be?",
      options: ["$6,000 adverse", "$13,000 adverse", "$1,000 adverse", "$8,000 adverse"],
      answer: 2,
      wrong: {
        0: "This is the operational variance using the index rise of $0.40, not his claim.",
        1: "This is the planning variance under his claim: $0.65 x 20,000.",
        3: "This is the planning variance using the index: $0.40 x 20,000."
      },
      why: "Under his claim planning = $0.65 x 20,000 = $13,000 A, leaving $14,000 - $13,000 = $1,000 A operational, against $6,000 A on the index: his claim would hide $5,000 of his own variance.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6d-08", o: "d6d", type: "mr", marks: 2, diff: 2,
      stem: "Kalvaro Co wants to stop managers abusing budget revisions. Which TWO of the following controls would help?",
      options: [
        "Recording the reason and evidence for every revision",
        "Letting managers revise standards without approval to save time",
        "Allowing revisions only for causes outside management's control",
        "Dropping planning variances from all reports",
        "Basing bonuses on the original budget's variances in all cases"
      ],
      answer: [0, 2],
      wrong: {
        1: "Revisions without approval invite manipulation.",
        3: "Planning variances should be reported, so revisions can be reviewed.",
        4: "This would hold managers to blame for uncontrollable changes, which is unfair and demotivating."
      },
      why: "A clear rule on which causes qualify, with reasons and evidence recorded, makes each revision open to challenge and review.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6d-09", o: "d6d", type: "mc", marks: 2, diff: 3,
      stem: "Nesterra Ltd revises its standards whenever a manager asks and gives a reason. Over two years almost every adverse variance has been reclassified as planning. What is the most likely result?",
      options: [
        "Forecasting has become more accurate each year",
        "Managers' bonuses now reflect only uncontrollable events",
        "The budget no longer acts as a target to beat",
        "Planning variances have fallen to nil"
      ],
      answer: 2,
      wrong: {
        0: "Large, repeated planning variances suggest forecasting is poor or revisions are being abused.",
        1: "Bonuses based on operational variances now exclude almost every adverse result, so they reflect little of anything.",
        3: "Planning variances have grown, since adverse variances are being moved into them."
      },
      why: "When any shortfall can be revised away, the standard stops being a target; managers have little reason to improve and may put their effort into arguing for revisions.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6d-10", o: "d6d", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a control over budget revisions?",
      options: [
        "Independent evidence for each revision",
        "Approval by the budget committee",
        "Regular review of planning variances by the full board each quarter",
        "Revisions proposed and approved by the manager judged"
      ],
      answer: 3,
      wrong: {
        0: "Independent evidence limits the scope for overstated changes.",
        1: "Approval by a body other than the manager judged is a key control.",
        2: "Reviewing planning variances shows whether revisions are reasonable."
      },
      why: "A manager who both proposes and approves revisions to his own targets can move adverse results into planning unchecked.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6d-11", o: "d6d", type: "mc", marks: 2, diff: 2,
      stem: "Because a revised budget is prepared with ________, managers may argue that almost any adverse variance was outside their control. Which word correctly completes this sentence?",
      options: ["foresight", "hindsight", "participation", "flexibility"],
      answer: 1,
      wrong: {
        0: "Foresight is what the original budget relies on, before the period.",
        2: "Participation is managers taking part in setting the original budget.",
        3: "Flexing adjusts for output; it does not by itself invite this argument."
      },
      why: "Revisions are made after the event, when it is easy to explain problems as unforeseeable; this hindsight is what gives room for manipulation.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6d-12", o: "d6d", type: "match", marks: 2, diff: 2,
      stem: "Pelvarin Co is reviewing four proposals made at its year-end budget review. Is each likely to manipulate the reported results?",
      rows: [
        "The sales director's own estimate replaces trade body data for market size.",
        "The board tightens a revised standard after a manager's results are known.",
        "The price index the buyer's standard is revised to is named in the budget manual.",
        "Planning variances are explained to the board each quarter."
      ],
      cols: ["Yes", "No"],
      answer: [0, 0, 1, 1],
      why: "A self-made estimate and a tightening after the results are known both bend revisions to suit someone. A pre-agreed index and regular review of planning variances are controls.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6d-13", o: "d6d", type: "mc", marks: 2, diff: 3,
      stem: "Wistarra Co's production manager has a favourable operational usage variance every quarter, but large adverse usage planning variances keep appearing. What should management do first?",
      options: [
        "Increase the production manager's bonus",
        "Stop reporting the planning variances",
        "Set next year's standard at last year's actual usage",
        "Check whether the revisions are justified by evidence"
      ],
      answer: 3,
      wrong: {
        0: "The good operational results may only reflect generous revisions.",
        1: "Planning variances are what reveal the pattern; hiding them removes the check.",
        2: "Using actual usage builds in whatever inefficiency exists."
      },
      why: "Repeated large adverse planning variances alongside good operational results suggest revised standards may be too generous. The revisions should be tested against independent evidence.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6d-14", o: "d6d", type: "num", marks: 2, diff: 2,
      stem: "Bramvelt Ltd's labour rate variance for the quarter is $9,000 adverse on 12,000 hours paid. A published national agreement raised the fair rate by $0.50 an hour; the manager claims the rise was $0.70. By how much would the manager's claim understate the operational rate variance? Give your answer to the nearest $.",
      answer: { value: 2400, dp: 0, unit: "$" },
      steps: [
        "Planning on the published agreement = $0.50 x 12,000 = $6,000 A, so operational = $9,000 - $6,000 = $3,000 A.",
        "Planning on the manager's claim = $0.70 x 12,000 = $8,400 A, so operational = $9,000 - $8,400 = $600 A.",
        "Understatement = $3,000 - $600 = $2,400."
      ],
      why: "The extra $0.20 an hour claimed moves $0.20 x 12,000 = $2,400 out of the operational variance and into planning, flattering the manager's results.",
      rev: ["solve", "fact"]
    },
    // added 2026-11-24: cases (Section A style)
    {
      id: "d6c-17", o: "d6c", type: "num", marks: 2, diff: 2,
      stem: "Arnside Heating Co budgeted to sell 20,000 boilers, a 10% share of a national market forecast at 200,000 boilers, at a standard contribution of $25 a boiler. A fall in house building meant the market was only 180,000 boilers, but Arnside's sales team won new trade accounts and sold 19,800 boilers. What is Arnside's market share variance? Give the size of the variance to the nearest $.",
      answer: { value: 45000, dp: 0, unit: "$" },
      steps: [
        "Revised budgeted sales = 10% x 180,000 = 18,000 boilers.",
        "Market share variance = (19,800 - 18,000) x $25 = $45,000 favourable.",
        "(Market size variance = (18,000 - 20,000) x $25 = $50,000 adverse; together $5,000 adverse, the sales volume variance.)"
      ],
      why: "The market share variance compares actual sales with the budgeted share of the actual market, at standard contribution; it measures the sales team, while the market size variance is a planning matter.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6c-18", o: "d6c", type: "mc", marks: 2, diff: 2,
      stem: "Kirkby Metals Co set a standard price of $5.00 a kg for copper wire. Soon after the standard was set, a new export tax raised the market price for the whole period to $6.00 a kg. Kirkby's buyer bought and used 10,000 kg of wire at a total cost of $58,000. What is the operational material price variance?",
      options: ["$8,000 adverse", "$10,000 adverse", "$2,000 adverse", "$2,000 favourable"],
      answer: 3,
      wrong: {
        0: "This is the ordinary price variance against the original $5.00 standard; it mixes planning and operational effects.",
        1: "This is the planning variance: the change in standard from $5.00 to $6.00 on 10,000 kg.",
        2: "The buyer paid $5.80, below the revised $6.00, so the operational variance is favourable."
      },
      why: "Operational price variance = (revised standard price - actual price) x actual quantity = ($6.00 - $5.80) x 10,000 = $2,000 favourable. The buyer did well against the market price that applied.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6c-19", o: "d6c", type: "num", marks: 2, diff: 3,
      stem: "Morland Yachts Co set a standard of 400 labour hours for each batch of a new hull, based on the first batch, ignoring learning. In fact an 80% learning curve applies from the first batch. In the period Morland made its first 8 batches, taking 1,750 hours, paid at the standard rate of $20 an hour. What is the operational labour efficiency variance, using the learning curve to revise the standard? Give the size of the variance to the nearest $.",
      answer: { value: 2232, dp: 0, unit: "$" },
      steps: [
        "Cumulative average for 8 batches = 400 x 0.8³ = 204.8 hours.",
        "Revised standard hours = 8 x 204.8 = 1,638.4 hours.",
        "Operational efficiency = (1,638.4 - 1,750) x $20 = $2,232 adverse.",
        "(Planning efficiency = (8 x 400 - 1,638.4) x $20 = $31,232 favourable.)"
      ],
      why: "The revised standard allows for learning, so the operational variance compares actual hours with what 8 batches should have taken on the learning curve, at the standard rate.",
      rev: ["solve", "fact"]
    },
    {
      id: "d6b-15", o: "d6b", type: "mr", marks: 2, diff: 2,
      stem: "Sedgefield Foods Co's managers have asked for its standards to be revised before the year's variances are reported. Its policy is to revise a standard only for changes that were outside managers' control and could not have been foreseen when the standard was set. Which TWO of the following reasons justify revising a standard?",
      options: [
        "A new government tax on imported cocoa raised its price for every buyer",
        "The buyer failed to negotiate the bulk discount that was budgeted",
        "A national wage agreement raised pay rates across the industry",
        "Poor machine maintenance caused more waste than standard",
        "The sales team missed its target for new customers"
      ],
      answer: [0, 2],
      wrong: {
        1: "Negotiating discounts is the buyer's job, so a missed discount is an operational matter, not a reason to revise.",
        3: "Maintenance is within managers' control; the waste belongs in operational variances.",
        4: "Winning customers is the sales team's task; missing the target is poor operational performance."
      },
      why: "A standard is revised only for changes beyond managers' control that could not have been foreseen, such as a new tax or an industry-wide pay deal. Revising for managers' own failures would hide poor performance.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: [
    {
      id: "mtq-d6-01", area: "d", o: ["d6a", "d6b", "d6c", "d6d"],
      scenario: "Delvoran Ltd sells electric scooters. Its budget for the year assumed a national market of 50,000 scooters, of which Delvoran would win 20%, at a standard selling price of $900 and a standard contribution of $120 a scooter. Early in the year the government ended its purchase grant for scooters, and industry figures show the national market was only 40,000 scooters. Soon after, a large overseas maker entered the market and prices across the industry fell; the board accepts that a fair standard selling price for the rest of the year would have been $860. Delvoran sold 8,800 scooters at an average of $870. Delvoran uses marginal costing. Owen Pask, the sales director, is paid a bonus on his operational sales variances.",
      table: { caption: "Delvoran Ltd: sales for the year", head: ["Item", "Budget", "Actual"], rows: [["National market (scooters)", "50,000", "40,000"], ["Delvoran's sales (scooters)", "10,000", "8,800"], ["Selling price per scooter", "$900", "$870"], ["Standard contribution per scooter", "$120", ""], ["Revised standard selling price", "", "$860"]] },
      items: [
        {
          id: "mtq-d6-01-1", type: "num", marks: 2, diff: 2,
          stem: "What is Delvoran's market size variance for the year? Give its size to the nearest $.",
          answer: { value: 240000, dp: 0, unit: "$" },
          steps: [
            "Revised budgeted volume = 40,000 x 20% = 8,000 scooters.",
            "Market size variance = (8,000 - 10,000) x $120 = $240,000 adverse."
          ],
          why: "The market size variance is the planning part of the sales volume variance: the budgeted share of the actual market against the original budget, at standard contribution.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d6-01-2", type: "mc", marks: 2, diff: 2,
          stem: "What is Delvoran's market share variance for the year?",
          options: ["$144,000 adverse", "$96,000 adverse", "$96,000 favourable", "$720,000 favourable"],
          answer: 2,
          wrong: {
            0: "This is the whole sales volume variance against the original 10,000 scooters.",
            1: "The size is right, but selling more than the revised 8,000 is favourable.",
            3: "This values the extra 800 scooters at the standard selling price instead of contribution."
          },
          why: "Market share variance = (actual volume - revised budgeted volume) x standard contribution = (8,800 - 8,000) x $120 = $96,000 favourable: Delvoran won 22% of the market against 20% budgeted.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d6-01-3", type: "num", marks: 2, diff: 2,
          stem: "What is Delvoran's operational sales price variance for the year? Give its size to the nearest $.",
          answer: { value: 88000, dp: 0, unit: "$" },
          steps: [
            "Operational sales price variance = (actual price - revised standard price) x actual units.",
            "= ($870 - $860) x 8,800 = $88,000 favourable."
          ],
          why: "Against the revised price of $860, which reflects the market-wide price fall, Delvoran sold $10 a scooter higher; the $40 fall from $900 to $860 is a planning variance.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d6-01-4", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO of the following support treating Delvoran's lower sales and prices as planning rather than operational matters?",
          options: [
            "The end of the purchase grant cut demand across the whole country",
            "Owen's team made fewer visits to retailers than planned",
            "The overseas entrant forced prices down for every seller",
            "Delvoran's delivery times lengthened during the year",
            "Owen approved extra discounts above the price policy"
          ],
          answer: [0, 2],
          wrong: {
            1: "Fewer visits are a matter of sales management, so their effect is operational.",
            3: "Delivery times are within Delvoran's control and would show in the market share variance.",
            4: "Unauthorised discounts are Owen's own decisions, so they belong in the operational price variance."
          },
          why: "Planning variances isolate events outside management's control: a government decision that shrank the whole market and a new entrant that cut prices for every seller.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d6-01-5", type: "mc", marks: 2, diff: 3,
          stem: "Owen proposes that next year the revised standard selling price should be set by the sales department. What is the main risk of this?",
          options: [
            "The planning sales price variance would no longer be calculated",
            "The market size variance would be valued at selling price",
            "Owen's bonus would be based on the original budget",
            "A revised price set too low would make his operational variance look better"
          ],
          answer: 3,
          wrong: {
            0: "The planning variance is still calculated; the issue is the figure it is based on.",
            1: "Who sets the price does not change how the market size variance is valued.",
            2: "His bonus is on operational variances, which use the revised price."
          },
          why: "The lower the revised price, the larger the favourable operational price variance against it. A revision set by the person judged invites manipulation; it should use independent market evidence.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ],
  cr: [
    {
      id: "cr-d6-01", area: "d", o: ["d6b", "d6c", "d6d", "d7a", "d7d"],
      scenario: "Tamberlo Co makes large garden planters, the Arbor, from a recycled polymer resin. Its standard for resin was set in September, before the year began: 5 kg a planter at $8.00 a kg. Ines Hollow, the purchasing manager, buys all the resin; Dario Mallen, the production manager, is responsible for how much is used. Each earns a quarterly bonus if the total material cost variance, measured against the original standard, is not adverse.\n\nIn the quarter just ended: (1) A fire at an overseas plant that makes a large share of the world's recycled resin raised prices for every buyer. A trade price index shows that the market price was $9.20 a kg throughout the quarter. (2) From the start of the quarter, new safety rules required a thicker base on every planter sold. Tamberlo's engineers and an independent assessor agree that fair usage under the new design is 5.5 kg a planter. (3) Ines placed the quarter's orders late, after the price rise was known, and bought from a new supplier at short notice. Some deliveries were of uneven quality, and Dario says that resin from them split more often in the moulds. (4) The new design was brought in without retraining the moulding operators; the decision not to retrain was Dario's.\n\nBudgeted output for the quarter was 4,500 planters; 4,000 were made. The data are in the table.\n\nDario has asked the finance director to treat the whole adverse material variance as a planning variance, 'because the resin price and the new rules were nothing to do with us', so that both bonuses can be paid. Ines says the price she paid was 'only a little above the market'. The finance director wants to know how each manager has performed and whether the bonus scheme is working.",
      table: { caption: "Tamberlo Co: resin for the quarter", head: ["Item", "Figure"], rows: [["Original standard per planter", "5 kg at $8.00 a kg"], ["Revised standard per planter", "5.5 kg at $9.20 a kg"], ["Budgeted output", "4,500 planters"], ["Actual output", "4,000 planters"], ["Resin bought and used", "22,600 kg"], ["Actual cost of resin", "$212,440"]] },
      items: [
        {
          id: "cr-d6-01-1", type: "fill", marks: 8, diff: 2,
          stem: "Complete the reconciliation of the original standard cost of resin for the actual output with the actual cost, splitting the variances into planning and operational variances. Value both usage variances at the original standard price of $8.00 a kg.",
          lines: [
            { t: "Standard cost of actual output at the original standard ($)", v: 160000 },
            { t: "Planning variances", head: true },
            { t: "Material price planning variance ($)", gap: { value: 27120, dp: 0 } },
            { t: "Material price planning variance: favourable or adverse", gap: { choose: ["Favourable", "Adverse"], answer: 1 } },
            { t: "Material usage planning variance ($)", gap: { value: 16000, dp: 0 } },
            { t: "Material usage planning variance: favourable or adverse", gap: { choose: ["Favourable", "Adverse"], answer: 1 } },
            { t: "Operational variances", head: true },
            { t: "Material price operational variance ($)", gap: { value: 4520, dp: 0 } },
            { t: "Material price operational variance: favourable or adverse", gap: { choose: ["Favourable", "Adverse"], answer: 1 } },
            { t: "Material usage operational variance ($)", gap: { value: 4800, dp: 0 } },
            { t: "Material usage operational variance: favourable or adverse", gap: { choose: ["Favourable", "Adverse"], answer: 1 } },
            { t: "Actual cost of resin ($)", v: 212440, total: true }
          ],
          steps: [
            "Original standard cost of actual output = 4,000 x 5 kg x $8.00 = $160,000.",
            "Actual price = $212,440 ÷ 22,600 = $9.40 a kg.",
            "Price planning = ($8.00 - $9.20) x 22,600 = $27,120 A.",
            "Usage planning = (4,000 x 5 - 4,000 x 5.5) x $8.00 = (20,000 - 22,000) x $8.00 = $16,000 A.",
            "Price operational = ($9.20 - $9.40) x 22,600 = $4,520 A.",
            "Usage operational = (22,000 - 22,600) x $8.00 = $4,800 A.",
            "Check: $160,000 + $27,120 + $16,000 + $4,520 + $4,800 = $212,440."
          ],
          why: "Planning variances compare the original with the revised standard; operational variances compare the revised standard with actual. Price variances use the actual quantity, usage variances the actual output, and together they reconcile the flexed original cost with actual.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-d6-01-2", type: "write", marks: 6, diff: 2,
          stem: "Assess the performance of Ines Hollow and Dario Mallen in the quarter, using the planning and operational variances and the other information given. Points made correctly on your own figures from the first task earn the marks, even if those figures are wrong.",
          guide: [
            { p: "Planning variances ($43,120 A on the correct figures, about 82% of the $52,440 A total) were outside both managers' control: against the original standard both look far worse than they performed.", m: 1 },
            { p: "Ines's operational price variance is adverse ($4,520 A on the correct figures): she paid $9.40, $0.20 a kg (about 2%) above the market price of $9.20, so her claim is fair in size.", m: 1 },
            { p: "The extra cost was avoidable: ordering late, after the rise was known, from a new supplier at short notice; earlier or contracted buying could have secured the market price.", m: 1 },
            { p: "Her decision may also have cost more than the price variance shows: uneven resin that splits in the moulds adds to the adverse usage variance.", m: 1 },
            { p: "Dario's operational usage variance is adverse ($4,800 A on the correct figures): 600 kg (about 2.7%) more than the revised 22,000 kg.", m: 1 },
            { p: "Part of the excess usage is his responsibility: he chose not to retrain operators for the new design.", m: 1 },
            { p: "Part may be a learning effect in the first quarter of the new design, which should fall in later quarters; the trend should be watched.", m: 1 },
            { p: "Responsibility for the extra usage is shared between poor resin (Ines) and untrained operators (Dario); records of splits by supplier would show the split before blame is given.", m: 1 },
            { p: "Total operational variances ($9,320 A on the correct figures) are about 4.6% of the revised standard cost of $202,400: modest, but neither manager met a fair target.", m: 1 },
            { p: "The planning variances also show that the standard set in September was soon out of date: forecasting, not these managers, should be reviewed, and the revised standard used for later quarters if the changes last.", m: 1 },
            { p: "Lower output than budget (4,000 against 4,500) does not affect the judgement: the variances use a budget flexed to actual output.", m: 1 }
          ],
          model: "Measured against the original standard, the resin cost $52,440 more than it should have, but $43,120 of this (about 82%) is planning variances: $27,120 from the world price rise after the fire and $16,000 from the safety rules that require a thicker base. Neither manager could control these, so judged on the original standard both would look far worse than they actually performed. Against the revised standard the operational variances total $9,320 adverse, about 4.6% of the revised standard cost of $202,400.\n\nInes's operational price variance is $4,520 adverse. She paid $9.40 against a market price of $9.20, $0.20 a kg or about 2% more, so her claim that she was only a little above the market is fair in size. But the extra cost was avoidable: she ordered late, after the rise was known, and bought at short notice from a new supplier. Earlier ordering or a contract with an established supplier should have secured the market price. Her decision may also have cost more than the price variance shows, because the uneven resin split in the moulds and so added to the usage variance.\n\nDario's operational usage variance is $4,800 adverse: 600 kg, about 2.7%, more than the revised 22,000 kg. Some of this may come from Ines's poor resin, some from his own decision not to retrain the operators for the new design, and some may be learning in the first quarter of a new product, which should fall away. Records of splits by supplier would show how much belongs to each. Overall, both managers were hit hard by events outside their control, but each also made a decision that added avoidable cost.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-d6-01-3", type: "write", marks: 6, diff: 3,
          stem: "Discuss how the present bonus scheme, and Dario's request to treat the whole adverse variance as a planning variance, are likely to affect the behaviour of the two managers, and recommend how the bonus should be based. Points made correctly on your own figures from the first task earn the marks, even if those figures are wrong.",
          guide: [
            { p: "The scheme holds both managers responsible for the uncontrollable planning variances ($43,120 A on the correct figures): it is unfair and likely to demotivate them.", m: 1 },
            { p: "The reverse also applies: in a quarter when market prices fall, favourable planning variances would pay bonuses that no effort earned.", m: 1 },
            { p: "Once a large uncontrollable variance puts the bonus out of reach, there is nothing left to gain from effort for the rest of the period.", m: 1 },
            { p: "A bonus on the joint total variance makes each manager depend on the other (Ines's resin affects Dario's usage), which can lead to blame and conflict.", m: 1 },
            { p: "A price-based target may lead Ines to buy cheaper, poorer resin in future, raising usage and wastage, or to buy in bulk when prices are low.", m: 1 },
            { p: "A usage target may lead Dario to skimp on resin, risking the quality of the thicker base the safety rules require.", m: 1 },
            { p: "Managers judged against the original standard may press for loose standards when the next ones are set in September.", m: 1 },
            { p: "Accepting Dario's request would move the operational variances ($9,320 A on the correct figures) into planning, hiding avoidable costs and paying bonuses that were not earned.", m: 1 },
            { p: "It would set a precedent: managers would learn to argue for revisions rather than improve, and the budget would lose its force as a target.", m: 1 },
            { p: "Recommend revising only for the two uncontrollable causes, using the trade index and the independent assessor, approved by the finance director and documented.", m: 1 },
            { p: "Recommend separate bonuses on each manager's own operational variance (Ines on price, Dario on usage), with quality measures such as the split rate alongside.", m: 1 },
            { p: "Recommend a graded bonus rather than all-or-nothing, or a shared element for the joint resin-quality problem, so that effort still pays when a target is narrowly missed and the two managers co-operate.", m: 1 }
          ],
          model: "The present scheme judges both managers against the original standard, so it holds them responsible for $43,120 of planning variances that neither could control. This is unfair, and it is likely to demotivate them: once the price rise and the new rules had made the variance adverse, the bonus was lost whatever they did, so there was no reason to make an effort for the rest of the quarter. Because the bonus rests on one total, each manager also depends on the other; Ines's uneven resin raised Dario's usage, which invites blame rather than co-operation. Targets on cost variances can also lead to harmful behaviour. To earn a favourable price variance Ines might buy cheaper, poorer resin, which would raise wastage, and Dario might skimp on resin and risk the quality of the thicker base the safety rules require. Managers who expect to be judged against standards they cannot meet may also press for loose standards next September. The scheme works the other way too: in a quarter when resin prices fall, the bonus would be paid for a windfall that no one earned.\n\nDario's request would make matters worse. Treating the whole $52,440 as planning would move $9,320 of operational variances, which came from late buying, poor resin and untrained operators, out of sight, and bonuses would be paid for results that were not achieved. It would also set a precedent: managers would learn that arguing for revisions pays better than improving, and the budget would lose its value as a target.\n\nTamberlo should revise the standard only for the two causes outside management's control, using the trade price index and the independent assessor's figure, with the revision approved and recorded by the finance director. Each manager should then be rewarded on the operational variance he or she controls: Ines on the price variance and Dario on the usage variance, with a quality measure such as the rate of splits alongside, so that neither gains by passing problems to the other.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ]
};
