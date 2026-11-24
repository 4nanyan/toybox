// ACCA PM part D7: Using variances to judge performance. Original content (see acca/tools/FORMAT.md).
(window.ACCA_PM_DATA = window.ACCA_PM_DATA || {}).d7 = {
  lessons: {
    d7a: {
      cap: "Judging performance",
      tldr: "Judge managers on controllable variances, read variances together, weigh their size and trend, and look for the cause.",
      icon: "search",
      points: [
        { h: "Fair yardstick", t: "Judge a manager against a **flexed** budget, and against **revised** standards where uncontrollable events changed the plan. Only **operational** variances measure the manager." },
        { h: "Controllability", t: "Hold each manager responsible for what he or she can influence: the buyer for price, production for usage and efficiency, sales for price and share. Report the rest, but do not blame for it." },
        { h: "Read them together", t: "One decision often causes several variances. Cheaper material: **favourable price**, adverse usage and efficiency. Less skilled staff: favourable rate, adverse efficiency. Add them up to judge the decision." },
        { h: "Significance", t: "Compare a variance with its **standard cost** (a percentage), not just its size in dollars. Many firms investigate any variance, favourable or adverse, above a set percentage." },
        { h: "Trend", t: "A small variance growing month after month may matter more than one large one-off. Look at the **pattern** over several periods before drawing conclusions." },
        { h: "Favourable is not always good", t: "A favourable variance may come from a **loose standard**, poor-quality inputs or deferred spending such as maintenance. Question it as carefully as an adverse one." },
        { h: "The standard itself", t: "Persistent adverse variances may mean the standard is **ideal** or out of date, not that staff are poor. Check the standard before blaming people." }
      ],
      visual: {
        kind: "flow", title: "From variance to judgement",
        steps: [
          { h: "Flex and revise", t: "Remove volume and uncontrollable effects" },
          { h: "Size and trend", t: "Percentage of standard, pattern over periods" },
          { h: "Link the variances", t: "One cause, several variances" },
          { h: "Find the cause", t: "Controllable by whom?" },
          { h: "Judge and act", t: "Credit, coach or correct the standard" }
        ]
      },
      terms: [
        { t: "Controllable variance", d: "A variance the manager being judged could have influenced, and so a fair measure of that manager." },
        { t: "Interdependence of variances", d: "The way one cause or decision produces several variances at once, some favourable and some adverse." },
        { t: "Variance investigation", d: "Looking into the cause of a variance, usually only when it is significant in size, trend or controllability." }
      ],
      example: {
        scenario: "Haltrem Ltd's buyer switched to a cheaper material, saving $0.40 a kg on 25,000 kg. Production used 1,200 kg more than standard (standard price $5 a kg), and 150 extra labour hours (standard rate $16) were spent sorting the poorer material. The standard material cost of actual output was $120,000.",
        steps: [
          "Price variance = $0.40 x 25,000 = $10,000 F.",
          "Usage variance = 1,200 x $5 = $6,000 A, which is 5% of the $120,000 standard cost.",
          "Labour efficiency variance = 150 x $16 = $2,400 A.",
          "Net effect of the decision = $10,000 - $6,000 - $2,400 = $1,600 F.",
          "The buyer's favourable variance is real, but most of it was given back in production, and quality effects on customers are not yet counted."
        ],
        answer: "The switch saved Haltrem only $1,600 overall, not $10,000; whether to keep it depends also on quality and on the production manager's view."
      },
      traps: [
        { wrong: "Judge each variance on its own.", right: "Link variances that share a cause and judge the decision as a whole." },
        { wrong: "Investigate only adverse variances.", right: "Significant favourable variances can signal loose standards or problems too." },
        { wrong: "The bigger the dollar figure, the more it matters.", right: "Compare it with its standard cost and look at the trend." },
        { wrong: "Blame managers for all variances in their area.", right: "Only controllable, operational variances measure them." }
      ],
      check: {
        q: "A buyer earns a favourable price variance by buying cheaper material, and production then shows an adverse usage variance. How should the buyer's performance be judged?",
        options: ["On the price variance alone", "On the net effect of both variances", "On the usage variance alone"],
        answer: 1,
        why: "The two variances come from one decision, so the decision is judged on its overall effect, not on the favourable part alone."
      }
    },
    d7b: {
      cap: "Improving results",
      tldr: "Use variances to fix causes, update standards with what planning variances showed, and set targets that push for improvement.",
      icon: "growth",
      points: [
        { h: "Find the root cause", t: "A variance is a signal, not an answer. Investigate why it arose (a breakdown, a supplier, a skill gap) and act on the **cause**, so it does not recur." },
        { h: "Feedback", t: "**Feedback** control compares actual with plan after the event and corrects. **Feed-forward** control compares the forecast with the plan and acts before the problem happens." },
        { h: "Update standards", t: "A planning variance shows the plan was wrong. If the change will last, build the revised standard into **next period's budget**, so future targets are realistic." },
        { h: "Price the improvement", t: "An operational variance shows what could be saved. Removing it, for example by **training** or better buying, is worth the variance times the volume ahead, less the cost of acting." },
        { h: "Share what works", t: "A repeated favourable operational variance may show good practice worth spreading, or a standard that should be **tightened**." },
        { h: "Continuous improvement", t: "Raise standards step by step as performance improves, so targets stay demanding but attainable." },
        { h: "Learning and plateaus", t: "Use the learning curve to set falling standard hours for new work, and stop it once work reaches a **steady state**." }
      ],
      visual: {
        kind: "cycle", title: "Variances as a loop for improvement",
        steps: [
          { h: "Plan", t: "Set attainable standards and targets" },
          { h: "Measure", t: "Planning and operational variances" },
          { h: "Investigate", t: "Find the root cause of significant ones" },
          { h: "Act", t: "Fix causes, train, renegotiate, maintain" },
          { h: "Update", t: "Build lasting changes into the next budget" }
        ]
      },
      terms: [
        { t: "Feedback control", d: "Comparing actual results with the plan after the event and taking action to correct differences." },
        { t: "Feed-forward control", d: "Comparing forecast results with the plan before the event so that action can be taken in time." },
        { t: "Root cause", d: "The underlying reason a variance arose, which must be removed to stop it recurring." }
      ],
      example: {
        scenario: "Morvatt Co's operational labour efficiency variance has been adverse for three quarters: staff take 4.4 hours a unit against a revised standard of 4 hours, at $20 an hour. The cause is that operators were never trained on new equipment. Next year's output is 6,000 units, and a training course would cost $30,000.",
        steps: [
          "Excess time = 4.4 - 4.0 = 0.4 hours a unit.",
          "Excess cost next year = 6,000 x 0.4 x $20 = $48,000.",
          "Net gain from training = $48,000 - $30,000 = $18,000, if it removes the excess in full.",
          "The budget for next year should use the revised 4 hours, with the training in place."
        ],
        answer: "Training is worth $18,000 next year and more in later years; the variance has pointed to the action and its value."
      },
      traps: [
        { wrong: "Once explained, a variance needs no action.", right: "Act on the cause, or it will recur next period." },
        { wrong: "Keep last year's standards to compare trends.", right: "Lasting planning changes belong in next year's standards." },
        { wrong: "Favourable variances need no follow-up.", right: "They may show good practice to share or a standard to tighten." }
      ],
      check: {
        q: "A market-wide price rise last year is expected to last. What should next year's standard price be based on?",
        options: ["The original standard price", "The revised, higher market price", "The price paid by the buyer"],
        answer: 1,
        why: "A lasting planning change should be built into future standards, so the targets are realistic; the buyer's own price includes his performance."
      }
    },
    d7c: {
      cap: "What drives behaviour",
      tldr: "How people react to targets depends on participation, difficulty, rewards, controllability, feedback, style, culture and personal goals.",
      icon: "people",
      points: [
        { h: "Participation", t: "Staff who help set their targets tend to **accept** them more, but may build in **slack** (easy targets) to protect themselves." },
        { h: "Difficulty", t: "A target that is hard but attainable raises effort. Too easy, and people coast; too hard, and they **give up**. The level a person aims for is their **aspiration level**." },
        { h: "Rewards", t: "Bonuses, pay and promotion tied to a measure focus effort on **that measure**, for good or ill: what gets rewarded gets done." },
        { h: "Controllability", t: "Being blamed for things outside one's control feels **unfair** and destroys motivation; credit or blame should follow what a person can influence." },
        { h: "Feedback", t: "Results reported **quickly** and clearly let people correct course and see their progress; late or obscure reports have little effect." },
        { h: "Style and culture", t: "A **rigid**, budget-driven management style breeds fear and short-termism; a supportive style that uses budgets flexibly breeds openness. Group norms and peer pressure shape effort too." },
        { h: "Personal goals", t: "People pursue their own needs (security, status, income, recognition). Where these match the organisation's goals there is **goal congruence**; where they clash, dysfunctional behaviour follows." },
        { h: "Information", t: "Managers often know more than their seniors about what is achievable (**information asymmetry**), which lets them shape the targets they are set." }
      ],
      visual: {
        kind: "forces", title: "Influences on how a manager behaves",
        centre: { h: "Manager's behaviour", t: "Effort, choices and honesty in reporting" },
        around: [
          { h: "The target", t: "How hard, who set it, how controllable" },
          { h: "Rewards", t: "Bonus, pay, promotion and recognition" },
          { h: "Organisation", t: "Management style, culture, peer pressure" },
          { h: "The person", t: "Own goals, needs and aspiration level" }
        ]
      },
      terms: [
        { t: "Goal congruence", d: "When the goals people pursue for themselves also serve the goals of the organisation." },
        { t: "Aspiration level", d: "The level of performance a person personally aims to reach, which a target can raise or lower." },
        { t: "Budget slack", d: "An allowance built into a budget, by understating income or overstating costs, to make the target easier to meet." },
        { t: "Information asymmetry", d: "When one party, such as a manager, knows more than another, such as a senior manager, about what can be achieved." }
      ],
      traps: [
        { wrong: "The harder the target, the higher the effort.", right: "Beyond a point, people see it as impossible and give up." },
        { wrong: "Participation always gives better targets.", right: "It aids acceptance but can bring slack." },
        { wrong: "Money is the only motivator.", right: "Recognition, fairness, security and culture also shape behaviour." }
      ],
      check: {
        q: "A manager whose budget is set with her help is most likely to show which behaviour?",
        options: ["Accept the target more readily", "Ignore the target", "Always set a harder target"],
        answer: 0,
        why: "Participation tends to increase acceptance of and commitment to a target, though it also gives a chance to build in slack."
      }
    },
    d7d: {
      cap: "Motivation effects",
      tldr: "Variance targets motivate when fair and attainable, but can lead staff to chase favourable variances in ways that harm the business.",
      icon: "target",
      points: [
        { h: "When they motivate", t: "Attainable, controllable standards, reported quickly, give staff a clear target and **recognition** when they beat it." },
        { h: "When they demotivate", t: "**Ideal** standards that are always missed, blame for planning variances, and reports used only to punish all lower effort and morale." },
        { h: "Buying cheap", t: "A target on the **price variance** can push buyers to cheaper, poorer materials or large bulk orders, causing waste, rework and stockholding costs." },
        { h: "Rushing work", t: "A target on **labour efficiency** can lead to rushed work, poor quality, skipped training and resistance to new methods that slow output at first." },
        { h: "Overproducing", t: "A favourable **fixed overhead volume** variance comes from making more than budget, so managers may build inventory nobody has ordered." },
        { h: "Cutting for today", t: "Favourable **expenditure** variances can come from postponing maintenance or training: today's figures improve, tomorrow's costs rise." },
        { h: "Slack and silos", t: "Managers may pad standards to make variances favourable, and stop co-operating with other departments to protect their own figures." },
        { h: "Keeping it healthy", t: "Use controllable, attainable standards, judge related variances together, add **quality** and other non-financial measures, and use variances to learn rather than blame." }
      ],
      visual: {
        kind: "compare", title: "Variance targets and what they can cause",
        cols: ["Behaviour encouraged", "Harm"],
        rows: [
          { h: "Material price", cells: ["Cheaper, poorer or bulk buying", "Waste, rework, stock costs"] },
          { h: "Labour efficiency", cells: ["Rushing, skipping training", "Defects, weaker skills later"] },
          { h: "Fixed overhead volume", cells: ["Making more than demand", "Unsold inventory, holding costs"] },
          { h: "Expenditure", cells: ["Postponing maintenance or training", "Breakdowns, higher future costs"] },
          { h: "Any loose standard", cells: ["Padding the standard", "Targets that hide waste"] }
        ]
      },
      terms: [
        { t: "Dysfunctional behaviour", d: "Actions that improve a manager's own measured results but harm the organisation as a whole." },
        { t: "Short-termism", d: "Favouring results in the current period at the expense of the organisation's longer-term performance." }
      ],
      example: {
        scenario: "Tavrinn Ltd absorbs fixed production overhead at $5 a unit on budgeted output of 20,000 units. Its production manager, rewarded for favourable variances, made 22,000 units although only 20,000 were sold. Holding a unit in stock costs $1.50 a year.",
        steps: [
          "Fixed overhead volume variance = (22,000 - 20,000) x $5 = $10,000 favourable.",
          "No extra fixed cost was saved: the overhead spent is the same; $10,000 of it is simply carried in inventory.",
          "Holding the 2,000 unsold units costs 2,000 x $1.50 = $3,000 a year.",
          "The favourable variance rewards the manager while the business bears holding costs and the risk the stock goes unsold."
        ],
        answer: "The $10,000 favourable variance is a reward for overproducing; it does not reflect any real gain to Tavrinn."
      },
      traps: [
        { wrong: "A favourable variance means good behaviour.", right: "It may come from cheap buying, overproduction or cut maintenance." },
        { wrong: "Tighter standards always lift performance.", right: "Unattainable standards demotivate and invite gaming." },
        { wrong: "Each variance is one manager's business.", right: "Variances interact; judging them alone breeds silo thinking." }
      ],
      check: {
        q: "A buyer is rewarded only on the material price variance. What behaviour is most likely?",
        options: ["Buying cheaper material regardless of quality", "Using less material in production", "Selling at higher prices"],
        answer: 0,
        why: "A price-only target rewards a low purchase price, so the buyer may choose cheaper, poorer material whose costs show up elsewhere."
      }
    },
    d7e: {
      cap: "JIT, TQM and variances",
      tldr: "Traditional variances can push against JIT and TQM by rewarding bulk buying, overproduction, accepted waste and cost over quality.",
      icon: "cycle",
      points: [
        { h: "JIT and TQM", t: "**Just-in-time** makes and buys only what is needed, when needed, with minimal inventory. **Total quality management** aims for zero defects, right first time, and continuous improvement." },
        { h: "Price variance", t: "Rewards buying **cheap** and in **bulk**. JIT instead uses a few reliable suppliers, small frequent deliveries and quality, even at a higher price." },
        { h: "Volume and efficiency", t: "Favourable volume and efficiency variances come from **making more**. Under JIT, output follows demand; staff standing idle is better than building stock." },
        { h: "Accepted waste", t: "Attainable standards build in **normal loss and idle time**, so some waste is accepted as normal. TQM treats every defect as a cost to remove." },
        { h: "Standards go stale", t: "With **continuous improvement**, a standard set once a year is soon out of date, and variances against it say little." },
        { h: "Cost, not quality", t: "Variances measure cost against standard, not **quality**, delivery, flexibility or customer satisfaction, which JIT and TQM put first." },
        { h: "Too late, too narrow", t: "Monthly reports by department arrive **too late** for a JIT line and ignore teamwork across processes." },
        { h: "What helps instead", t: "Non-financial measures (defects, lead time, on-time delivery), **Kaizen costing** with falling targets, cost of quality reports and real-time information." }
      ],
      visual: {
        kind: "compare", title: "Traditional variances against JIT and TQM",
        cols: ["Variance rewards", "JIT or TQM wants"],
        rows: [
          { h: "Material price", cells: ["Cheapest supplier, bulk orders", "Reliable supplier, small deliveries"] },
          { h: "Volume, efficiency", cells: ["Maximum output, no idle time", "Output only to demand"] },
          { h: "Usage", cells: ["Normal loss accepted", "Zero defects, right first time"] },
          { h: "Standards", cells: ["Set once a year", "Continuously improving targets"] },
          { h: "Focus", cells: ["Cost against standard", "Quality, delivery, customer"] }
        ]
      },
      terms: [
        { t: "Just-in-time (JIT)", d: "A system that produces and buys only what is needed for current demand, keeping inventory to a minimum." },
        { t: "Total quality management (TQM)", d: "An approach in which everyone works continuously to improve quality and remove defects, aiming to get things right first time." },
        { t: "Kaizen costing", d: "Setting cost reduction targets that fall period by period to drive continuous improvement." },
        { t: "Cost of quality", d: "The total of prevention, appraisal, internal failure and external failure costs." }
      ],
      traps: [
        { wrong: "Idle time is always waste.", right: "Under JIT, idle time beats making stock nobody has ordered." },
        { wrong: "Standard costing fits any system.", right: "It suits stable, repetitive work; it fits poorly with JIT and continuous improvement." },
        { wrong: "Normal loss is acceptable.", right: "TQM seeks to remove all loss, not to budget for it." }
      ],
      check: {
        q: "Why can a favourable material price variance conflict with just-in-time?",
        options: ["It may come from bulk buying that builds inventory", "It always means poorer quality", "It is calculated on output, not purchases"],
        answer: 0,
        why: "Bulk discounts improve the price variance but build up the stock that JIT seeks to remove."
      }
    }
  },
  questions: [
    {
      id: "d7a-01", o: "d7a", type: "num", marks: 2, diff: 2,
      stem: "Yarrento Ltd's buyer switched to a cheaper grade of material, saving $0.50 a kg on 20,000 kg bought and used. As a result production used 1,500 kg more than standard (standard price $6 a kg) and needed 200 extra labour hours (standard rate $18 an hour). By how much did the switch reduce profit overall? Give your answer to the nearest $.",
      answer: { value: 2600, dp: 0, unit: "$" },
      steps: [
        "Price variance = $0.50 x 20,000 = $10,000 F.",
        "Usage variance = 1,500 x $6 = $9,000 A.",
        "Labour efficiency variance = 200 x $18 = $3,600 A.",
        "Net = $10,000 - $9,000 - $3,600 = $2,600 A: profit fell by $2,600."
      ],
      why: "Variances caused by one decision are judged together. The favourable price variance is more than offset by the usage and efficiency variances it caused.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7a-02", o: "d7a", type: "num", marks: 2, diff: 2,
      stem: "Fiorvale Co budgeted to sell 10,000 units at a standard contribution of $20 a unit. The sales manager cut the price by $2 a unit below standard and sold 11,000 units; all of the extra volume came from the price cut. By how much did the price cut reduce contribution compared with budget? Give your answer to the nearest $.",
      answer: { value: 2000, dp: 0, unit: "$" },
      steps: [
        "Sales price variance = $2 x 11,000 = $22,000 A.",
        "Sales volume variance = (11,000 - 10,000) x $20 = $20,000 F.",
        "Net = $20,000 - $22,000 = $2,000 A."
      ],
      why: "A price cut gives an adverse price variance and a favourable volume variance; judged together, the extra volume did not pay for the lower price.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7a-03", o: "d7a", type: "mr", marks: 2, diff: 2,
      stem: "Hollarin Ltd investigates any variance, favourable or adverse, greater than 5% of the related standard cost of actual output. Using the data below, which TWO variances should be investigated?",
      table: { caption: "Hollarin Ltd: variances for the month", head: ["Variance", "Amount", "Standard cost of actual output"], rows: [["Material price", "$3,900 A", "$60,000"], ["Material usage", "$2,100 F", "$60,000"], ["Labour rate", "$1,800 F", "$40,000"], ["Labour efficiency", "$2,200 A", "$40,000"], ["Variable overhead efficiency", "$400 A", "$10,000"]] },
      options: ["Material price", "Material usage", "Labour rate", "Labour efficiency", "Variable overhead efficiency"],
      answer: [0, 3],
      wrong: {
        1: "$2,100 is 3.5% of $60,000, under the 5% limit.",
        2: "$1,800 is 4.5% of $40,000, under the 5% limit.",
        4: "$400 is 4% of $10,000, under the 5% limit."
      },
      why: "Material price is $3,900 ÷ $60,000 = 6.5% and labour efficiency $2,200 ÷ $40,000 = 5.5%, both above 5%. Significance is judged against the standard cost, not by dollar size alone.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7a-04", o: "d7a", type: "mc", marks: 2, diff: 2,
      stem: "Galvetta Co's fixed budget allowed $100,000 of variable cost for 10,000 units. Actual output was 9,000 units, and actual variable cost was $94,500. What is the variable cost variance that fairly measures the manager's control of cost?",
      options: ["$5,500 favourable", "$4,500 adverse", "$4,500 favourable", "$10,000 favourable"],
      answer: 1,
      wrong: {
        0: "This compares actual cost with the fixed budget for 10,000 units, so it credits the manager for lower output.",
        2: "The size is right, but spending more than the flexed $90,000 is adverse.",
        3: "This is only the fall in the budget caused by lower output, not a measure of control."
      },
      why: "Flexed budget = 9,000 x $10 = $90,000. Actual $94,500 is $4,500 more: an adverse variance. Comparing with the fixed budget would hide overspending behind lower volume.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7a-05", o: "d7a", type: "num", marks: 2, diff: 1,
      stem: "Marvecco Ltd's standard is 2 labour hours a unit at $15 an hour. It made 3,000 units, and its labour efficiency variance was $5,400 adverse. What is the variance as a percentage of the standard labour cost of actual output? Give your answer to one decimal place.",
      answer: { value: 6, dp: 1, unit: "%" },
      steps: [
        "Standard labour cost of actual output = 3,000 x 2 x $15 = $90,000.",
        "Percentage = $5,400 ÷ $90,000 x 100 = 6.0%."
      ],
      why: "Expressing a variance as a percentage of the standard cost of actual output shows its significance better than its dollar size.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7a-06", o: "d7a", type: "mc", marks: 2, diff: 2,
      stem: "Tolvanni Co replaced skilled machinists with trainees on lower pay. The month's variances were: labour rate $3,000 F, labour efficiency $4,500 A and material usage $2,000 A. What is the best assessment?",
      options: [
        "The change saved $3,000 and production was simply inefficient",
        "The change cost about $3,500 overall once its effects are linked",
        "The efficiency and usage variances should be revised as planning",
        "The rate variance shows the change was a success"
      ],
      answer: 1,
      wrong: {
        0: "The slower work and extra waste were caused by the trainees, so they belong with the decision.",
        2: "The change was Tolvanni's own choice, so its effects are operational.",
        3: "The rate variance is only one of three effects of the change."
      },
      why: "Trainees cost less an hour but work more slowly and waste more: $3,000 F - $4,500 A - $2,000 A = $3,500 A overall. Linked variances are judged together.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7a-07", o: "d7a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about using variances to judge performance true or false?",
      rows: [
        "A manager should be judged against a budget flexed to actual output.",
        "A favourable variance always shows good performance.",
        "A small variance that grows each month may need investigating.",
        "Planning variances are the best measure of a manager's performance."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Flexing removes the effect of volume, and trends matter as well as size. Favourable variances may come from loose standards or poor practice, and planning variances are outside the manager's control.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7a-08", o: "d7a", type: "mc", marks: 2, diff: 2,
      stem: "Vellaron Ltd's material usage variance was $300 A in January, $700 A in February and $1,400 A in March, on a standard cost of about $50,000 a month. Its limit for investigation is 5%. What should management do?",
      options: [
        "Nothing, as each month is under the 5% limit",
        "Revise the standard usage upwards at once",
        "Investigate, because the variance is rising each month",
        "Wait until the variance turns favourable again on its own"
      ],
      answer: 2,
      wrong: {
        0: "Each month is small, but a steadily worsening trend suggests a developing problem.",
        1: "Revising without knowing the cause could hide a controllable problem.",
        3: "Waiting lets the cost of the problem keep growing."
      },
      why: "A variance that doubles each month points to a growing cause, such as machine wear, even while each monthly figure is under the limit. Trends are part of judging significance.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7a-09", o: "d7a", type: "mc", marks: 2, diff: 2,
      stem: "Yorvessa Co sets its standard times assuming no idle time, no breakdowns and the fastest pace ever recorded. Its labour efficiency variance has been adverse every month for two years. What does this most likely show?",
      options: [
        "The workforce is getting less efficient each year",
        "The labour rate in the standard is too low",
        "The variances should all be reported as planning variances",
        "The standard is unattainable, so the variance says little"
      ],
      answer: 3,
      wrong: {
        0: "A constant adverse variance against an ideal standard does not show a decline.",
        1: "Efficiency variances are about time, not the rate of pay.",
        2: "Yorvessa chose the standard; the fix is a realistic standard, not relabelling the variance."
      },
      why: "An ideal standard cannot be met, so an adverse efficiency variance is built in. Before judging staff, the standard should be made attainable.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7a-10", o: "d7a", type: "mc", marks: 2, diff: 1,
      stem: "Hana, the buyer at Grevanta Ltd, faced a market-wide price rise in the quarter. Her material price variance has been split into planning and operational parts. On which should her performance be judged?",
      options: [
        "The planning variance",
        "The operational variance",
        "The total price variance",
        "The usage variance"
      ],
      answer: 1,
      wrong: {
        0: "The planning variance reflects the market rise, which she could not control.",
        2: "The total includes the uncontrollable market rise.",
        3: "Usage is mainly production's responsibility, though her buying can affect it."
      },
      why: "The operational variance compares what she paid with the revised market price, so it measures only what she controlled.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7a-11", o: "d7a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following should a manager consider when deciding whether to investigate a variance?",
      options: [
        "Its size compared with the standard cost",
        "Whether the expected benefit exceeds the cost of investigating",
        "Only whether the variance is adverse",
        "The order in which the variances appear in the report",
        "Whether it is the largest variance in dollars"
      ],
      answer: [0, 1],
      wrong: {
        2: "Significant favourable variances also merit investigation.",
        3: "Report layout says nothing about significance.",
        4: "Dollar size alone ignores the size of the cost it relates to."
      },
      why: "Investigation is worth it when a variance is significant relative to its standard, and when the likely saving from correcting it is greater than the cost of looking into it. Controllability and trend also matter.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7a-12", o: "d7a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: A favourable variance always shows good performance by the manager responsible. 2: Variances should be read together, because one decision can cause several of them. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: {
        0: "Statement 1 is false: a favourable variance may come from a loose standard or cheap, poor inputs.",
        2: "Statement 1 is false, so both cannot be correct.",
        3: "Statement 2 is true: variances are often interdependent."
      },
      why: "Favourable variances need questioning as much as adverse ones, and interdependent variances must be linked to judge the decisions behind them.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7a-13", o: "d7a", type: "mc", marks: 2, diff: 2,
      stem: "Jastel Co's sales manager reports a market size variance of $80,000 adverse and a market share variance of $30,000 favourable. What is the fairest assessment of her performance?",
      options: [
        "She performed well: her share of a smaller market rose",
        "She performed badly: total sales volume fell",
        "Her performance cannot be judged from volume variances",
        "She should be judged on the market size variance"
      ],
      answer: 0,
      wrong: {
        1: "The fall in volume came from the market shrinking, which she could not control.",
        2: "The market share variance is exactly the measure of her selling performance.",
        3: "The market size is outside her control."
      },
      why: "The adverse market size variance is a planning matter. The favourable market share variance shows she won more than the budgeted share of the actual market.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7a-14", o: "d7a", type: "mc", marks: 2, diff: 3,
      stem: "Oberlisk Ltd's maintenance department shows a large favourable expenditure variance for the year, and the production department a rising adverse labour efficiency variance from machine breakdowns. What is the most likely link?",
      options: [
        "Maintenance has become more efficient",
        "The efficiency standard was set too tightly",
        "Maintenance was cut back, causing more breakdowns",
        "Production staff were paid less than standard"
      ],
      answer: 2,
      wrong: {
        0: "Lower spending alongside more breakdowns points to less maintenance, not better maintenance.",
        1: "A rising variance from breakdowns points to a cause, not to the standard.",
        3: "Pay rates affect the rate variance, not efficiency."
      },
      why: "A favourable variance can come from deferring spending. Here the saving in maintenance has shown up as lost time in production, so the favourable variance is not good performance.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7a-15", o: "d7a", type: "mc", marks: 2, diff: 3,
      stem: "Questrel Co's total labour efficiency variance against the original standard is $3,000 A. Because a customer's change to the design made the product harder to make, the standard hours were revised, giving a planning efficiency variance of $5,000 A. What is the operational efficiency variance, and what does it show?",
      options: [
        "$2,000 A: staff were slower than the revised standard",
        "$8,000 A: staff were slower than both standards",
        "$2,000 F: staff beat the revised standard",
        "$3,000 A: all of the variance is the manager's"
      ],
      answer: 2,
      wrong: {
        0: "The size is right, but the operational part must be favourable to bring $5,000 A down to $3,000 A.",
        1: "This adds the planning variance to the total instead of taking it out.",
        3: "This ignores the planning variance caused by the harder design."
      },
      why: "Planning + operational = total, so operational = $3,000 A - $5,000 A = $2,000 F. Against a fair, revised standard the workforce did well.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7b-01", o: "d7b", type: "num", marks: 2, diff: 1,
      stem: "Welmarr Co's operational material usage variance has been 600 kg adverse every month, at a standard price of $8 a kg. If the cause is removed, by how much would material cost fall over the next 12 months at the same output? Give your answer to the nearest $.",
      answer: { value: 57600, dp: 0, unit: "$" },
      steps: [
        "Monthly excess cost = 600 x $8 = $4,800.",
        "Saving over 12 months = $4,800 x 12 = $57,600."
      ],
      why: "An operational variance measures avoidable cost against a fair standard, so removing its cause saves the variance for each future period.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7b-02", o: "d7b", type: "mc", marks: 2, diff: 2,
      stem: "Last year Brostell Ltd revised its standard for a material from 2 kg at $5.00 to 2.4 kg at $5.50, after a lasting change in the specification and in market prices. Next quarter's output is planned at 6,000 units. What should be the budgeted material cost?",
      options: ["$60,000", "$72,000", "$66,000", "$79,200"],
      answer: 3,
      wrong: {
        0: "This uses the original standard, which planning variances showed is no longer realistic.",
        1: "This revises the quantity but keeps the old price.",
        2: "This revises the price but keeps the old quantity."
      },
      why: "Lasting planning changes should be built into future budgets: 6,000 x 2.4 kg x $5.50 = $79,200.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7b-03", o: "d7b", type: "num", marks: 2, diff: 2,
      stem: "Gorvane Co's staff take 4.4 hours a unit against a revised standard of 4 hours, at $20 an hour. Training would remove the excess. How much would labour cost fall on next year's output of 2,000 units? Give your answer to the nearest $.",
      answer: { value: 16000, dp: 0, unit: "$" },
      steps: [
        "Excess time = 4.4 - 4.0 = 0.4 hours a unit.",
        "Saving = 2,000 x 0.4 x $20 = $16,000."
      ],
      why: "The operational efficiency variance puts a value on the excess time, which is what the training would save; it can then be compared with the cost of the training.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7b-04", o: "d7b", type: "num", marks: 2, diff: 2,
      stem: "Nerrion Ltd budgeted a 20% share of a market of 50,000 units but won only 18%; the market was 50,000 units as forecast. Standard contribution is $40 a unit. If a new sales plan regains the budgeted share next year in a market of the same size, by how much would contribution rise? Give your answer to the nearest $.",
      answer: { value: 40000, dp: 0, unit: "$" },
      steps: [
        "Units lost = (20% - 18%) x 50,000 = 1,000 units.",
        "Contribution regained = 1,000 x $40 = $40,000."
      ],
      why: "The adverse market share variance of $40,000 is the contribution a return to the budgeted share would win back.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7b-05", o: "d7b", type: "mc", marks: 2, diff: 1,
      stem: "Halfway through the year, Pemvale Co's forecast shows material costs will exceed budget unless action is taken, so the buyer agrees a fixed-price contract now. What kind of control is this?",
      options: ["Feedback control", "Feed-forward control", "Ex post control", "Variance investigation"],
      answer: 1,
      wrong: {
        0: "Feedback control acts after the event, on actual results.",
        2: "Ex post describes revised standards set after the event, not action taken in advance.",
        3: "Investigation looks into a variance that has already arisen."
      },
      why: "Feed-forward control compares a forecast with the plan and acts before the problem happens.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7b-06", o: "d7b", type: "match", marks: 2, diff: 2,
      stem: "Wexmora Ltd has found the cause of four variances. Which action best addresses each?",
      rows: [
        "Adverse efficiency from repeated machine breakdowns",
        "Adverse price from small orders placed at short notice",
        "Adverse usage by operators new to a redesigned product",
        "Adverse market share after a rival cut delivery times"
      ],
      cols: ["Training", "Preventive maintenance", "Faster order fulfilment", "Planned, contracted buying"],
      answer: [1, 3, 0, 2],
      why: "Each action removes the root cause: maintenance prevents breakdowns, planned buying avoids premium prices, training cuts waste by new operators, and faster fulfilment wins back customers lost on delivery.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7b-07", o: "d7b", type: "mr", marks: 2, diff: 2,
      stem: "Esmorell Co's operational usage variance has been adverse for six months; the cause is poor-quality material from one supplier. Which TWO actions would most improve future performance?",
      options: [
        "Agree a quality specification with the supplier, or change supplier",
        "Inspect deliveries on arrival and return faulty batches",
        "Raise the standard usage so the variance disappears",
        "Stop reporting the usage variance to production",
        "Buy larger quantities from the same supplier"
      ],
      answer: [0, 1],
      wrong: {
        2: "Raising the standard hides a controllable problem instead of fixing it.",
        3: "Removing the report removes the signal, not the cause.",
        4: "More of the same poor material would make the problem worse."
      },
      why: "Fixing the source of the poor material, and catching faulty batches before use, removes the root cause of the adverse usage.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7b-08", o: "d7b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: Planning variances show where future budgets need better forecasts. 2: Once an operational variance has been explained, no further action is needed. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is false: explaining a variance does not stop it recurring; statement 1 is true.",
        2: "Statement 2 is false: the cause must be acted on.",
        3: "Statement 1 is true: planning variances measure forecasting errors."
      },
      why: "Planning variances measure how far the plan was wrong, so they guide future forecasts. Operational variances call for action on their causes, not just an explanation.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7b-09", o: "d7b", type: "mc", marks: 2, diff: 2,
      stem: "Hesterix Ltd's assembly team has shown a favourable operational efficiency variance for four quarters, while other teams on the same work have not. What should management do?",
      options: [
        "Lower the team's targets to keep them motivated",
        "Ignore it, as favourable variances need no action",
        "Find out how the team works and spread it to other teams",
        "Treat it as a planning variance and revise the team's standard"
      ],
      answer: 2,
      wrong: {
        0: "The team is already beating its target; lowering it makes no sense.",
        1: "Favourable variances can reveal good practice worth using elsewhere.",
        3: "The team's own way of working is controllable, so it is operational."
      },
      why: "A lasting favourable variance in one team, but not others, suggests a better method that could improve everyone's performance; standards could later be tightened.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7b-10", o: "d7b", type: "mc", marks: 2, diff: 2,
      stem: "Novatrix Co wants its standards to support continuous improvement without demotivating staff. Which approach is best?",
      options: [
        "Set ideal standards from the start of the year",
        "Keep the same standards for several years",
        "Tighten standards step by step as performance improves",
        "Set standards from the previous year's actual results"
      ],
      answer: 2,
      wrong: {
        0: "Ideal standards are always missed and tend to demotivate.",
        1: "Unchanged standards soon become easy and stop pushing for improvement.",
        3: "Last year's actuals build in last year's inefficiencies."
      },
      why: "Raising attainable standards gradually keeps targets demanding but within reach, so each improvement becomes the base for the next.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7b-11", o: "d7b", type: "mr", marks: 2, diff: 3,
      stem: "Orrelle Ltd found a large favourable labour efficiency planning variance on a new product, because its original standard ignored learning. Which TWO actions should it take in next year's budget?",
      options: [
        "Set standard hours using the learning curve for the new product",
        "Allow for work reaching a steady state, when learning stops",
        "Keep the original hours to make variances favourable",
        "Use the first unit's time for every unit",
        "Remove labour efficiency variances from the report"
      ],
      answer: [0, 1],
      wrong: {
        2: "A standard known to be too generous gives no fair target.",
        3: "The first unit's time ignores the learning the variance revealed.",
        4: "The variance is useful once the standard is right."
      },
      why: "The planning variance showed the standard ignored learning. Next year's standard should follow the curve, and stop falling when the learning effect ends.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7b-12", o: "d7b", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a good use of variance analysis to improve future performance?",
      options: [
        "Investigating the root cause of significant variances",
        "Building lasting planning changes into new standards",
        "Using variances mainly to find someone to blame",
        "Valuing the saving from removing an adverse variance"
      ],
      answer: 2,
      wrong: {
        0: "Finding the root cause is how variances lead to lasting improvement.",
        1: "Updated standards keep future targets realistic.",
        3: "Valuing the saving shows whether an action is worth its cost."
      },
      why: "Variances used to blame make people hide problems and resist targets; used to learn, they point to causes and actions.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7b-13", o: "d7b", type: "mc", marks: 2, diff: 3,
      stem: "Emeka, the production manager at Vestora Mills, has an operational efficiency variance of $6,000 A a month from machine breakdowns. A maintenance contract costing $50,000 a year would prevent them. What should he recommend?",
      options: [
        "Refuse the contract, as it costs more than one month's variance",
        "Sign the contract, as it costs less than the year's excess cost",
        "Revise the standard hours to remove the variance",
        "Wait for the variance to exceed the investigation limit"
      ],
      answer: 1,
      wrong: {
        0: "The variance recurs every month: $72,000 a year against a $50,000 contract.",
        2: "Breakdowns are controllable, so revising the standard would hide the problem.",
        3: "The cause is known and the saving clear, so waiting only adds cost."
      },
      why: "The excess cost is $6,000 x 12 = $72,000 a year, so a $50,000 contract that removes it saves about $22,000, before any gain in quality or delivery.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7b-14", o: "d7b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about using variances to improve future performance true or false?",
      rows: [
        "A lasting market price change should be reflected in next year's standard.",
        "Feedback control acts before a problem arises.",
        "A repeated favourable variance may show a standard that should be tightened.",
        "An adverse variance with a known cause needs no further action."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Lasting changes belong in future standards, and repeated favourable variances may reveal slack. Feedback acts after the event; feed-forward acts before. A known cause still has to be removed.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7c-01", o: "d7c", type: "mc", marks: 2, diff: 2,
      stem: "Mira's sales target at Brivanta Ltd is set by the board without consulting her. She thinks it is impossible and has stopped trying to reach it. Which factor most explains her behaviour?",
      options: [
        "The target is too difficult to accept",
        "The bonus is paid too quickly",
        "She has too much information",
        "The target is too easy to motivate her"
      ],
      answer: 0,
      wrong: {
        1: "Prompt rewards tend to help motivation, not harm it.",
        2: "Nothing suggests information is the issue.",
        3: "She sees the target as impossible, not easy."
      },
      why: "A target seen as unattainable lowers a person's aspiration level; with no say in setting it, she has no reason to accept it and gives up.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7c-02", o: "d7c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are likely results of letting managers take part in setting their own budgets?",
      options: [
        "Greater acceptance of the targets",
        "Budget slack built into the targets",
        "Targets that are always harder to reach",
        "No need for senior managers to review the budgets",
        "Removal of all conflict between departments"
      ],
      answer: [0, 1],
      wrong: {
        2: "Participation often makes targets easier, as managers protect themselves.",
        3: "Senior review is still needed, not least to find slack.",
        4: "Participation does not remove competing interests between departments."
      },
      why: "People who help set targets tend to own them, but those who will be judged on the targets have a reason to make them easy.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7c-03", o: "d7c", type: "match", marks: 2, diff: 2,
      stem: "Match each situation at Lorvenna Co to the factor that most influences the behaviour described.",
      rows: [
        "A buyer is blamed for a rise in world prices and stops caring about targets.",
        "Variance reports arrive two months late, so staff ignore them.",
        "A team works slowly because members tease anyone who works faster.",
        "A manager hides costs to protect the bonus he needs for his mortgage."
      ],
      cols: ["Feedback", "Personal goals", "Group norms", "Controllability"],
      answer: [3, 0, 2, 1],
      why: "Blame for an uncontrollable event is a controllability problem; late reports are poor feedback; peer pressure is a group norm; a manager pursuing his own financial need over the firm's is a matter of personal goals.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7c-04", o: "d7c", type: "mc", marks: 2, diff: 1,
      stem: "When managers' own goals and the organisation's goals point the same way, there is ________. Which words correctly complete this sentence?",
      options: ["goal congruence", "budget slack", "information asymmetry", "management by exception"],
      answer: 0,
      wrong: {
        1: "Budget slack is an allowance built into a budget to make it easier.",
        2: "Information asymmetry is when one party knows more than another.",
        3: "Management by exception is focusing on significant variances."
      },
      why: "Goal congruence is the aim of a performance system: people acting in their own interest also act in the organisation's interest.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7c-05", o: "d7c", type: "mc", marks: 2, diff: 2,
      stem: "Tariq manages a depot for Ravella Haulage. He knows his fuel costs could be cut by 10%, but his director does not. When budgets are set, Tariq argues for last year's fuel figure. Which factor allows this?",
      options: [
        "Goal congruence",
        "Information asymmetry",
        "Management by exception",
        "Feed-forward control"
      ],
      answer: 1,
      wrong: {
        0: "Goal congruence is the opposite: his goal here differs from the firm's.",
        2: "Management by exception is about reporting significant variances.",
        3: "Feed-forward control is acting on forecasts, not withholding them."
      },
      why: "Tariq knows more than his director about what is achievable, and uses that knowledge to secure an easy target: budget slack made possible by information asymmetry.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7c-06", o: "d7c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: A target that is hard but attainable tends to lead to higher performance than an easy one. 2: Making a target harder always raises performance further. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is false: past a point people give up; statement 1 is true.",
        2: "Statement 2 is false, so both cannot be correct.",
        3: "Statement 1 is true: a demanding, attainable target raises effort."
      },
      why: "Performance rises with difficulty up to the point where the target is still seen as attainable; beyond it, people reject the target and effort falls.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7c-07", o: "d7c", type: "mc", marks: 2, diff: 2,
      stem: "At Zantero Co, managers who miss a budget line are criticised at monthly meetings, whatever the reason. Which behaviour is this style most likely to encourage?",
      options: [
        "Open discussion of problems",
        "Long-term investment in training",
        "Co-operation between departments",
        "Building slack into budgets"
      ],
      answer: 3,
      wrong: {
        0: "Fear of criticism makes managers hide problems, not discuss them.",
        1: "A rigid focus on this month's figures discourages spending for the long term.",
        2: "Managers protect their own figures rather than help other departments."
      },
      why: "A rigid, budget-driven style creates fear of missing targets, so managers protect themselves by making the targets easy and hiding problems.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7c-08", o: "d7c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are most likely to motivate a manager to meet a cost target?",
      options: [
        "The target covers only costs the manager can control",
        "Results are reported quickly and clearly",
        "The target is set well beyond what anyone has achieved",
        "Results are reported once a year, months later",
        "The manager is blamed for market price changes"
      ],
      answer: [0, 1],
      wrong: {
        2: "An unattainable target tends to make people give up.",
        3: "Late feedback leaves no chance to correct course.",
        4: "Blame for uncontrollable changes feels unfair and demotivates."
      },
      why: "Controllable targets feel fair, and prompt, clear feedback lets managers see their progress and correct problems in time.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7c-09", o: "d7c", type: "mc", marks: 2, diff: 2,
      stem: "Ana, a production supervisor at Elvarin Ltd, is offered no bonus but receives public recognition and more responsibility when her team beats its targets. Her team's performance has improved steadily. What does this show?",
      options: [
        "Only money motivates staff",
        "Non-financial rewards can also motivate",
        "Targets are unnecessary when staff are recognised",
        "Recognition always works better than pay"
      ],
      answer: 1,
      wrong: {
        0: "Her team improved without any money bonus.",
        2: "The recognition was linked to beating targets, so the targets still mattered.",
        3: "One case cannot show that recognition always beats pay."
      },
      why: "Recognition, status and responsibility meet personal needs and can motivate as effectively as a bonus.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7c-10", o: "d7c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the factors that influence behaviour true or false?",
      rows: [
        "People are more likely to accept targets they helped to set.",
        "Rewards linked to one measure focus effort on that measure.",
        "Organisational culture has no effect on how budgets are used.",
        "Feedback has the same effect however late it arrives."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Participation helps acceptance and rewards steer effort. Culture shapes how budgets are set and used, and late feedback has much less effect than prompt feedback.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7c-11", o: "d7c", type: "mc", marks: 2, diff: 3,
      stem: "Inverro Co pays managers a bonus only if they meet the budget exactly or better; there is nothing for coming close. In November, Viktor realises he cannot meet the year's target. What is he most likely to do?",
      options: [
        "Work harder to come as close as possible",
        "Push costs into this year to make next year easier",
        "Ask for a harder target next year",
        "Report the shortfall early and in detail"
      ],
      answer: 1,
      wrong: {
        0: "Coming close earns nothing, so there is no reason for extra effort now.",
        2: "A harder target would make his own bonus less likely.",
        3: "Nothing in the scheme rewards early reporting."
      },
      why: "With an all-or-nothing reward and the bonus already lost, the manager gains by moving costs into this year (or income into next) to make next year's target easier: rewards shape behaviour.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7c-12", o: "d7c", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT a factor that commonly influences how people respond to budget targets?",
      options: [
        "Whether they took part in setting the targets",
        "How difficult they believe the targets are",
        "Whether the rewards are linked to the targets",
        "The method used to depreciate the firm's buildings"
      ],
      answer: 3,
      wrong: {
        0: "Participation affects acceptance and slack.",
        1: "Perceived difficulty affects aspiration and effort.",
        2: "Rewards linked to targets focus effort on them."
      },
      why: "An accounting policy for buildings has no direct bearing on behaviour; participation, difficulty and rewards are central influences.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7c-13", o: "d7c", type: "mc", marks: 2, diff: 2,
      stem: "Kerrevo Ltd's new finance director wants managers to discuss variances openly and use budgets as a guide rather than a rule. Which change best supports this?",
      options: [
        "Dismissing any manager with an adverse variance",
        "Judging managers on variances and on wider measures",
        "Paying bonuses only for favourable price variances",
        "Hiding variance reports from managers"
      ],
      answer: 1,
      wrong: {
        0: "Punishing adverse variances creates fear and hidden problems.",
        2: "A single narrow measure invites gaming.",
        3: "Managers cannot act on information they do not see."
      },
      why: "A flexible style that weighs variances alongside other evidence of performance encourages honesty and long-term thinking.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7c-14", o: "d7c", type: "mc", marks: 2, diff: 2,
      stem: "Kofi has just joined Ostrevin Ltd. He wants to stay in his job and avoid any risk of failure, so he asks for easy targets. Which factor most explains his request?",
      options: [
        "His personal need for security",
        "A culture of continuous improvement",
        "Feedback that is too frequent",
        "The controllability of his costs"
      ],
      answer: 0,
      wrong: {
        1: "A culture of improvement would push targets the other way.",
        2: "Frequency of feedback is not what drives his request.",
        3: "Nothing suggests his costs are uncontrollable."
      },
      why: "People's own needs, here job security, shape the targets they seek and how they behave towards them.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7d-01", o: "d7d", type: "mc", marks: 2, diff: 1,
      stem: "Bruno, the buyer at Elmorra Ltd, is rewarded only on the material price variance. What is he most likely to do?",
      options: [
        "Buy the best-quality material at any price",
        "Buy cheaper material even if quality is lower",
        "Reduce the quantity of material used per unit",
        "Buy only as much material as is needed each day"
      ],
      answer: 1,
      wrong: {
        0: "Paying any price would give an adverse price variance.",
        2: "Usage is controlled in production, not by the buyer.",
        3: "Small daily orders usually lose bulk discounts and raise the price paid."
      },
      why: "A target on price alone rewards a low price, so cheaper, poorer material may be bought; the cost appears later as waste and rework.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7d-02", o: "d7d", type: "mr", marks: 2, diff: 2,
      stem: "Leila, a production manager at Ulvesta Co, is rewarded for favourable labour efficiency variances. Which TWO actions might she take that harm the business?",
      options: [
        "Rushing work so that quality falls",
        "Delaying staff training because it takes time from production",
        "Reporting her variances accurately each month",
        "Asking for better equipment to save time",
        "Sharing a faster method with other teams"
      ],
      answer: [0, 1],
      wrong: {
        2: "Accurate reporting does not harm the business.",
        3: "Better equipment that saves time may help the business, if it is worth its cost.",
        4: "Sharing good methods benefits the whole business."
      },
      why: "An efficiency target can lead to rushed, lower-quality work and to skipping training that would pay off later, both of which harm the business.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7d-03", o: "d7d", type: "num", marks: 2, diff: 2,
      stem: "Yelvarr Ltd absorbs fixed production overhead at $5 a unit, based on budgeted output of 20,000 units. The production manager made 22,000 units, though only 20,000 were sold. What fixed overhead volume variance did this give him? Give its size to the nearest $.",
      answer: { value: 10000, dp: 0, unit: "$" },
      steps: [
        "Fixed overhead volume variance = (actual output - budgeted output) x standard fixed overhead per unit.",
        "= (22,000 - 20,000) x $5 = $10,000 favourable."
      ],
      why: "Making more than budget over-absorbs fixed overhead, giving a favourable volume variance, though no cost was saved and 2,000 unsold units now sit in inventory.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7d-04", o: "d7d", type: "match", marks: 2, diff: 2,
      stem: "Match each variance target to the dysfunctional behaviour it is most likely to encourage.",
      rows: ["Material price variance", "Fixed overhead volume variance", "Maintenance expenditure variance"],
      cols: ["Producing more than demand", "Buying cheap, poor material", "Postponing servicing"],
      answer: [1, 0, 2],
      why: "Price targets reward cheap buying, volume targets reward extra output whether or not it sells, and expenditure targets reward cutting spending such as servicing now at the cost of later breakdowns.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7d-05", o: "d7d", type: "mc", marks: 2, diff: 2,
      stem: "Belcastra Co sets ideal standards for all its departments. What effect on staff is most likely?",
      options: [
        "Greater effort as staff try to reach perfection",
        "Lower morale as variances are always adverse",
        "No effect, as staff ignore all standards",
        "More honest reporting of problems"
      ],
      answer: 1,
      wrong: {
        0: "Most staff stop trying when a target can never be met.",
        2: "Standards do affect behaviour; that is why their level matters.",
        3: "Constant adverse variances tend to make people defensive, not open."
      },
      why: "Ideal standards cannot be met, so variances are always adverse; staff see targets as unfair and morale and effort fall.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7d-06", o: "d7d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: Holding managers responsible for planning variances is likely to demotivate them. 2: Attainable standards, reported promptly, can motivate staff. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: {
        0: "Statement 2 is also true: fair, timely targets motivate.",
        1: "Statement 1 is also true: blame for uncontrollable events is demotivating.",
        3: "Both statements describe how variances affect motivation."
      },
      why: "Variances motivate when they are fair and timely, and demotivate when they blame people for what they cannot control.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7d-07", o: "d7d", type: "mc", marks: 2, diff: 3,
      stem: "Henrik, a department head at Jovarre Ltd, is judged on his expenditure variance. With a month left he is $8,000 under budget and expects next year's budget to be cut by any underspend. What is he most likely to do?",
      options: [
        "Return the $8,000 saving to the company",
        "Spend the $8,000 before the year end",
        "Ask for next year's budget to be reduced",
        "Report the saving as a planning variance"
      ],
      answer: 1,
      wrong: {
        0: "Returning the saving would lead to a smaller budget next year.",
        2: "A smaller budget is what he wants to avoid.",
        3: "An underspend in his own department is operational, not planning."
      },
      why: "If underspending is punished by a lower budget, managers spend up to budget whether or not the spending is needed: a common dysfunctional result of expenditure targets.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7d-08", o: "d7d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO changes would most reduce dysfunctional behaviour caused by Quessaly Co's variance targets?",
      options: [
        "Judging related variances together rather than one by one",
        "Adding quality measures alongside cost variances",
        "Paying bonuses on the material price variance alone",
        "Using ideal standards for every cost",
        "Basing bonuses on the original budget, without revision"
      ],
      answer: [0, 1],
      wrong: {
        2: "A single price measure is a classic cause of cheap, poor buying.",
        3: "Ideal standards demotivate and invite gaming.",
        4: "Unrevised budgets blame managers for uncontrollable changes."
      },
      why: "Judging linked variances together stops one manager gaining at another's expense, and quality measures stop cost targets being met by cutting quality.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7d-09", o: "d7d", type: "mc", marks: 2, diff: 2,
      stem: "Mateo sets the labour standards for his own team at Wyrvane Ltd and is paid a bonus for favourable efficiency variances. His team's variance has been favourable every month. What is the most likely explanation?",
      options: [
        "The team is the most efficient in the industry",
        "The standards contain slack",
        "The labour rate has fallen",
        "Output has fallen below budget"
      ],
      answer: 1,
      wrong: {
        0: "Possible, but a manager setting his own rewarded standards has every reason to make them easy.",
        2: "The labour rate affects the rate variance, not efficiency.",
        3: "Efficiency variances use a flexed standard for actual output."
      },
      why: "When a manager sets the standards he is rewarded against, padding them is the easiest route to favourable variances; the variances then show slack, not good work.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7d-10", o: "d7d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about variances and staff behaviour true or false?",
      rows: [
        "A favourable fixed overhead volume variance can reward making unsold inventory.",
        "Variance reports used only to punish encourage people to hide problems.",
        "Separate targets for each department always encourage co-operation.",
        "Cutting maintenance can produce a favourable expenditure variance."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "Over-production over-absorbs overhead, blame breeds concealment, and cutting maintenance cuts spending now. Separate departmental targets often lead managers to protect their own figures rather than co-operate.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7d-11", o: "d7d", type: "mc", marks: 2, diff: 2,
      stem: "Priya, the buyer at Cestaro Co, bought a year's supply of material at once to win a large discount, giving a big favourable price variance. What is the most likely cost to the business?",
      options: [
        "An adverse sales price variance",
        "A lower standard price set for the material next year",
        "An adverse labour rate variance",
        "Higher storage, insurance and obsolescence costs"
      ],
      answer: 3,
      wrong: {
        0: "Buying decisions do not set selling prices.",
        1: "The standard price is set on market prices, not on one bulk buy, and would not be a cost.",
        2: "Pay rates are not affected by how material is bought."
      },
      why: "Bulk buying for a price variance builds stock, which costs money to hold, ties up cash and may spoil or become obsolete.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7d-12", o: "d7d", type: "mc", marks: 2, diff: 1,
      stem: "Which of the following is NOT likely to make variances motivate staff?",
      options: [
        "Standards that are attainable",
        "Reports that arrive soon after the period",
        "Targets limited to controllable costs",
        "Standards set at perfect conditions"
      ],
      answer: 3,
      wrong: {
        0: "Attainable standards are the ones most likely to motivate.",
        1: "Prompt feedback helps staff act on results.",
        2: "Controllable targets feel fair."
      },
      why: "Standards set at perfect (ideal) conditions are never met, so they tend to demotivate rather than motivate.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7d-13", o: "d7d", type: "mc", marks: 2, diff: 3,
      stem: "Jentrava Ltd's purchasing and production managers each have a bonus on their own variances. After the buyer switched to a cheaper supplier, the production manager started inspecting every delivery and rejecting borderline batches. What does this show?",
      options: [
        "Separate targets can set departments against each other",
        "The buyer's choice of supplier was clearly correct",
        "Production should be judged on price variances",
        "Inspection always raises costs without benefit"
      ],
      answer: 0,
      wrong: {
        1: "The production manager's reaction suggests the cheaper material is causing problems.",
        2: "Price is the buyer's responsibility, not production's.",
        3: "Inspection may be justified if the batches are poor."
      },
      why: "Each manager protects his own variance: the buyer by buying cheap, production by rejecting batches. Separate narrow targets can create conflict instead of co-operation.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7d-14", o: "d7d", type: "mc", marks: 2, diff: 2,
      stem: "Jonas's team at Senvarro Co resists a new method that would cut costs in the long run, because it will slow output for the first few months. What is the most likely cause?",
      options: [
        "The team is judged on market share",
        "The team's standards are revised at the start of every year",
        "The team has a share of long-term profit",
        "The team is judged on monthly efficiency variances"
      ],
      answer: 3,
      wrong: {
        0: "Market share is a sales measure and would not apply to a production team.",
        1: "Annual revision of standards does not itself cause short-term resistance.",
        2: "A share of long-term profit would encourage the new method."
      },
      why: "Short-term efficiency targets punish the early slowdown of a new method, so staff resist changes that would help the business later: short-termism.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7d-15", o: "d7d", type: "mr", marks: 2, diff: 2,
      stem: "Sofia's production team at Corlisk Ltd works faster to beat its efficiency standard, and customer returns for faults have doubled. Which TWO measures would best balance her team's targets?",
      options: [
        "A target for the rate of faulty units",
        "A target for customer returns",
        "A tighter efficiency standard",
        "A bonus for the material price variance",
        "A target for the fixed overhead volume variance"
      ],
      answer: [0, 1],
      wrong: {
        2: "A tighter efficiency standard would push the team to rush even more.",
        3: "The price variance is the buyer's, not production's.",
        4: "A volume target encourages producing more, not better."
      },
      why: "Quality measures alongside the efficiency variance stop the team gaining on speed at the expense of faults that cost the business more.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7e-01", o: "d7e", type: "mc", marks: 2, diff: 1,
      stem: "Under just-in-time, why can a favourable material price variance be a warning sign?",
      options: [
        "It shows the supplier was paid too much",
        "It is calculated on sales, not purchases",
        "It may come from bulk buying that builds up inventory",
        "It means the standard price was set too low for the period"
      ],
      answer: 2,
      wrong: {
        0: "A favourable variance means the price paid was below standard.",
        1: "Price variances are based on purchases.",
        3: "A favourable variance suggests a standard that is high, not low."
      },
      why: "JIT aims to hold almost no stock, so a discount won by bulk buying works against it, however good it makes the price variance look.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7e-02", o: "d7e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following explain why traditional standard costing variances fit poorly with total quality management?",
      options: [
        "Standards often build in an allowance for normal loss",
        "Annual standards soon go out of date under continuous improvement",
        "Variances measure quality directly",
        "Variances are reported in real time on the production line",
        "Standards are set at zero defects"
      ],
      answer: [0, 1],
      wrong: {
        2: "Variances measure cost against standard, not quality.",
        3: "Variance reports usually come monthly, after the event.",
        4: "Most standards are attainable, allowing for normal loss, not zero defects."
      },
      why: "TQM aims for zero defects and constant improvement, so standards that accept some loss, and that are fixed for a year, conflict with it.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7e-03", o: "d7e", type: "match", marks: 2, diff: 2,
      stem: "Fostrel Ltd has moved to just-in-time production. Is each statement about its variances true or false?",
      rows: [
        "An adverse labour efficiency variance from waiting for orders may be acceptable.",
        "A favourable fixed overhead volume variance is always good news.",
        "Paying more for reliable, small deliveries may give an adverse price variance.",
        "Monthly variance reports give all the information the line needs."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Under JIT, idle time beats making unwanted stock, and reliable small deliveries may cost more. A favourable volume variance may mean overproduction, and a JIT line needs faster, non-financial information.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7e-04", o: "d7e", type: "mc", marks: 2, diff: 2,
      stem: "Felix, a supervisor at Mendrel Co, a JIT manufacturer, sends staff to clean and maintain machines when there are no orders, instead of making stock. His labour efficiency variance is adverse. How should this be judged?",
      options: [
        "As poor performance, since output fell",
        "As sensible, since making stock conflicts with JIT",
        "As a planning variance to be revised away",
        "As a sign the standard rate is too low"
      ],
      answer: 1,
      wrong: {
        0: "Output should follow demand under JIT; building stock would be worse.",
        2: "Idle time from following JIT is an operational choice, not an uncontrollable event.",
        3: "The rate of pay does not affect the efficiency variance."
      },
      why: "Under JIT, producing without orders builds the inventory JIT seeks to avoid; useful work such as maintenance is a better use of idle time, even though the variance is adverse.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7e-05", o: "d7e", type: "mc", marks: 2, diff: 2,
      stem: "Rillvane Ltd switched to the cheapest supplier, saving $0.30 a kg on 10,000 kg. Faults in the material then caused rework costing $4,500. What was the net effect on profit?",
      options: ["$3,000 better", "$4,500 worse", "$7,500 worse", "$1,500 worse"],
      answer: 3,
      wrong: {
        0: "This counts only the price saving and ignores the rework it caused.",
        1: "This counts only the rework and ignores the price saving.",
        2: "This adds the saving to the rework cost instead of setting one against the other."
      },
      why: "Saving = $0.30 x 10,000 = $3,000; less rework $4,500 = $1,500 worse. TQM looks at the whole cost of quality, not the purchase price alone.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7e-06", o: "d7e", type: "mc", marks: 2, diff: 1,
      stem: "Setting cost reduction targets that fall period by period, to drive continuous improvement, is known as ________. Which words correctly complete this sentence?",
      options: ["Kaizen costing", "standard costing", "absorption costing", "marginal costing"],
      answer: 0,
      wrong: {
        1: "Standard costing sets a fixed standard for a period, not a falling target.",
        2: "Absorption costing is a way of charging fixed overhead to units.",
        3: "Marginal costing charges only variable costs to units."
      },
      why: "Kaizen costing builds in continuous improvement by setting a reduction target each period, which suits TQM better than a fixed standard.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7e-07", o: "d7e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: Under JIT, buyers may pay a higher price for reliable suppliers who deliver small quantities often. 2: Under TQM, a standard that allows for normal loss treats some waste as acceptable. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: {
        0: "Statement 2 is also true: a normal loss allowance accepts some waste.",
        1: "Statement 1 is also true: JIT values reliability over price.",
        3: "Both describe conflicts between variances and JIT or TQM."
      },
      why: "Both show why traditional variances can mislead in a modern business: one penalises reliable buying, the other accepts waste TQM seeks to remove.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7e-08", o: "d7e", type: "mr", marks: 2, diff: 2,
      stem: "Vossmere Co has adopted TQM. Which TWO measures would best support it alongside or instead of traditional variances?",
      options: [
        "Defects per thousand units made",
        "A cost of quality report",
        "The fixed overhead volume variance",
        "The material price variance alone",
        "A standard with a larger normal loss"
      ],
      answer: [0, 1],
      wrong: {
        2: "The volume variance rewards output, not quality.",
        3: "Price alone encourages cheap, poorer materials.",
        4: "A larger loss allowance accepts more waste, against TQM."
      },
      why: "TQM needs measures of quality itself (defect rates) and of the cost of getting quality wrong and right (prevention, appraisal and failure costs).",
      rev: ["solve", "fact"]
    },
    {
      id: "d7e-09", o: "d7e", type: "mc", marks: 2, diff: 2,
      stem: "Why do monthly departmental variance reports suit a JIT production line poorly?",
      options: [
        "They are always prepared on a marginal costing basis only",
        "They show only favourable variances",
        "They arrive too late to act on problems as they happen",
        "They include too much non-financial information"
      ],
      answer: 2,
      wrong: {
        0: "Reports can use either costing basis; that is not the problem.",
        1: "Variance reports show favourable and adverse variances.",
        3: "Variance reports are mainly financial, which is part of the problem."
      },
      why: "A JIT line holds no buffer stock, so problems must be seen and fixed at once; a report weeks later is too slow and organised by department rather than by process.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7e-10", o: "d7e", type: "match", marks: 2, diff: 2,
      stem: "For each variance, what does a JIT or TQM business want instead of what the variance rewards?",
      rows: ["Material price variance", "Labour efficiency variance", "Material usage against a normal loss allowance"],
      cols: ["Output only to demand", "Reliable, quality supply", "Zero defects"],
      answer: [1, 0, 2],
      why: "Price variances reward cheap buying where JIT wants reliable quality; efficiency variances reward output where JIT wants production to demand; normal loss accepts waste where TQM wants zero defects.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7e-11", o: "d7e", type: "mc", marks: 2, diff: 3,
      stem: "Ravi runs a cell at Jarnella Ltd where workers are multi-skilled and move between tasks as orders require. The cost system still reports labour efficiency variances by task. What is the main problem?",
      options: [
        "Efficiency by task ignores the cell's overall flow and teamwork",
        "Efficiency variances cannot be calculated for multi-skilled staff",
        "The labour rate variance will always be favourable",
        "The cell will need more inventory"
      ],
      answer: 0,
      wrong: {
        1: "They can be calculated, but they measure the wrong thing.",
        2: "Multi-skilling does not fix the rate variance in one direction.",
        3: "Cells under JIT are designed to need less inventory."
      },
      why: "In a JIT cell the aim is smooth flow to meet demand; measuring each task separately rewards local speed and ignores how the cell performs as a whole.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7e-12", o: "d7e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a reason why standard costing variances can be harmful in a TQM business?",
      options: [
        "Standards may accept a level of waste",
        "Variances focus on cost rather than quality",
        "Annual standards conflict with continuous improvement",
        "Variances compare actual cost with a planned cost"
      ],
      answer: 3,
      wrong: {
        0: "Normal loss allowances accept waste that TQM seeks to remove.",
        1: "A cost focus can lead to cuts that harm quality.",
        2: "Fixed annual standards go stale as processes improve."
      },
      why: "Comparing actual with planned cost is simply what a variance is; the harm comes from what the standards accept and what the variances leave out.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7e-13", o: "d7e", type: "mc", marks: 2, diff: 2,
      stem: "Kestova Co makes products to each customer's order, and its products change every few months. What is the main weakness of standard costing variances here?",
      options: [
        "Standards are hard to set and soon out of date",
        "Variances cannot be split into price and usage",
        "Standard costs must include selling costs",
        "Variances are always favourable for new products"
      ],
      answer: 0,
      wrong: {
        1: "The split is possible; the problem is the standard it is based on.",
        2: "Standard production costs exclude selling costs.",
        3: "There is no reason new products give favourable variances."
      },
      why: "Standard costing suits stable, repetitive output. With customised products and short life cycles there is no settled standard to measure against.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7e-14", o: "d7e", type: "mr", marks: 2, diff: 3,
      stem: "Rastevin Ltd is moving to JIT and TQM. Which TWO changes to its performance reports would fit best?",
      options: [
        "Adding on-time delivery and lead time measures",
        "Replacing fixed annual standards with falling Kaizen targets",
        "Rewarding the buyer for bulk discounts",
        "Rewarding production for a favourable volume variance",
        "Setting a larger allowance for normal loss"
      ],
      answer: [0, 1],
      wrong: {
        2: "Bulk discounts build stock, against JIT.",
        3: "A volume reward encourages overproduction.",
        4: "A larger loss allowance accepts more waste, against TQM."
      },
      why: "JIT needs measures of flow and delivery, and TQM needs targets that keep improving; both replace rewards that encourage stock and accept waste.",
      rev: ["solve", "fact"]
    },
    // added 2026-11-24: cases (Section A style)
    {
      id: "d7a-16", o: "d7a", type: "mc", marks: 2, diff: 2,
      stem: "Farnley Textiles Co's variance report for October shows a material price variance of $6,400 favourable, a material usage variance of $9,100 adverse and a labour efficiency variance of $3,800 adverse. Labour rates were as standard, output was as budgeted, and no machines broke down. The purchasing manager says October was his best month. Which of the following is the MOST likely explanation of the three variances?",
      options: [
        "Cheaper, lower-grade yarn caused more waste and slower work",
        "The buyer paid more for better yarn, which saved time in production",
        "A new, less skilled workforce was hired at lower pay rates",
        "Output was higher than budget, so more yarn and hours were used"
      ],
      answer: 0,
      wrong: {
        1: "Better yarn at a higher price would give an adverse price variance and favourable usage and efficiency.",
        2: "Labour rates were as standard, so there is no sign of lower pay; this would also not explain the price saving on yarn.",
        3: "Output was as budgeted, and variances are calculated on actual output, so higher output does not create them."
      },
      why: "Variances are often linked: a favourable price variance from cheaper materials can cause adverse usage (more waste) and labour efficiency (harder to work). In October the $6,400 saving is outweighed by $12,900 of adverse variances.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7d-16", o: "d7d", type: "mc", marks: 2, diff: 2,
      stem: "Thornley Pharma Co pays its chief buyer, Malik, a bonus equal to 5% of any favourable material price variance. During the year Malik switched to buying the company's main ingredient in very large quantities to win a volume discount, and inventory of the ingredient rose from one month's use to five months' use. Which of the following is the MOST likely result of the bonus scheme?",
      options: [
        "Lower total costs, because the price variance captures every cost of buying",
        "Higher holding costs and risk of expiry, not shown in the price variance",
        "An adverse material price variance, which reduces Malik's bonus",
        "A favourable usage variance, because more ingredient is available"
      ],
      answer: 1,
      wrong: {
        0: "The price variance ignores the costs of holding inventory, such as storage, financing and expiry.",
        2: "Buying in bulk at a discount gives a favourable price variance, which raises the bonus.",
        3: "Usage depends on how much is used per unit of output, not on how much is held in store."
      },
      why: "Rewarding one variance makes managers chase it: bulk buying earns the bonus but raises storage, finance and expiry costs that the price variance does not report.",
      rev: ["solve", "fact"]
    },
    {
      id: "d7e-15", o: "d7e", type: "mr", marks: 2, diff: 2,
      stem: "Arkwright Electronics Co has adopted just-in-time purchasing and total quality management. Its finance team still reports a material price variance each month and praises buyers whose variances are favourable. Which TWO of the following explain why this practice may harm Arkwright?",
      options: [
        "It encourages buying in bulk for discounts, which conflicts with just-in-time",
        "It encourages buying cheaper, lower-quality parts, which conflicts with quality aims",
        "It shows the cost of poor quality, such as rework and returns, too clearly",
        "It is calculated too late to be of any use under just-in-time",
        "It makes buyers favour long-term deals with a few reliable suppliers"
      ],
      answer: [0, 1],
      wrong: {
        2: "The price variance does not measure the cost of poor quality at all; that is part of the problem.",
        3: "Timing is not the main issue: even a prompt price variance rewards the wrong behaviour.",
        4: "Close links with a few reliable suppliers are what just-in-time wants, and price variances tend to work against them."
      },
      why: "Under JIT and TQM the aims are small, frequent deliveries and right-first-time quality. Praising favourable price variances rewards bulk buying and cheap parts, which work against both.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: [
    {
      id: "mtq-d7-01", area: "d", o: ["d7a", "d7b", "d7d", "d7e"],
      scenario: "Brennick Kitchens makes fitted kitchen units. To cut costs, Nadia Vell, the purchasing manager, switched in March to a cheaper grade of timber. The production manager, Colm Dray, says the timber splits more often: all of the material usage variance for the month came from offcuts and splits, and 300 of the extra labour hours were spent reworking split panels. The labour rate variance and the other extra hours had causes unrelated to the timber, and the market price of each grade of timber did not change during the month. Brennick investigates any variance, favourable or adverse, greater than 5% of the related standard cost of actual output. Nadia earns a bonus for favourable price variances. The board is also considering a move to just-in-time production and total quality management next year.",
      table: { caption: "Brennick Kitchens: variances for March", head: ["Variance", "Amount", "Standard cost of actual output"], rows: [["Material price", "$6,000 F", "$150,000"], ["Material usage", "$9,500 A", "$150,000"], ["Labour rate", "$1,200 A", "$96,000"], ["Labour efficiency", "$5,600 A", "$96,000"], ["Standard labour rate", "$16 an hour", ""]] },
      items: [
        {
          id: "mtq-d7-01-1", type: "num", marks: 2, diff: 2,
          stem: "What was the net cost to Brennick of the switch to cheaper timber in March, taking into account all the variances it caused? Give your answer to the nearest $.",
          answer: { value: 8300, dp: 0, unit: "$" },
          steps: [
            "Material price variance = $6,000 F.",
            "Material usage variance, all from the timber = $9,500 A.",
            "Rework = 300 hours x $16 = $4,800 A of the labour efficiency variance.",
            "Net = $6,000 - $9,500 - $4,800 = $8,300 adverse."
          ],
          why: "Linked variances are judged together: the saving on price was outweighed by the extra timber and the rework time it caused.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d7-01-2", type: "mr", marks: 2, diff: 2,
          stem: "Under Brennick's 5% rule, which TWO variances should be investigated?",
          options: ["Material price", "Material usage", "Labour rate", "Labour efficiency"],
          answer: [1, 3],
          wrong: {
            0: "$6,000 is 4.0% of $150,000, under the limit.",
            2: "$1,200 is 1.25% of $96,000, under the limit."
          },
          why: "Material usage is $9,500 ÷ $150,000 = 6.3% and labour efficiency $5,600 ÷ $96,000 = 5.8%, both above 5%; the rule judges size against the standard cost.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d7-01-3", type: "mc", marks: 2, diff: 2,
          stem: "What is the fairest assessment of Nadia's decision to switch timber?",
          options: [
            "A success, because her price variance is favourable",
            "Of no concern to her, because usage is Colm's responsibility",
            "A planning matter, because timber prices are outside her control",
            "A poor decision, because its total effect on profit was adverse"
          ],
          answer: 3,
          wrong: {
            0: "The price variance is only one of the variances the switch caused.",
            1: "Her choice of timber caused the extra usage and rework, so she shares responsibility for them.",
            2: "She chose the cheaper grade; the market price did not change, so it is operational."
          },
          why: "Judged on all the variances it caused, the switch cost more than it saved. Her favourable price variance hides an adverse result for the business.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d7-01-4", type: "match", marks: 2, diff: 2,
          stem: "If Brennick moves to just-in-time production and total quality management, are the following statements true or false?",
          rows: [
            "Nadia's bonus on price variances would conflict with JIT's need for reliable, quality supply.",
            "An allowance for normal loss in the timber standard fits TQM's aim of zero defects.",
            "Some idle time while waiting for orders would be acceptable under JIT.",
            "Monthly variance reports would give the factory all the information it needs."
          ],
          cols: ["True", "False"],
          answer: [0, 1, 0, 1],
          why: "Price bonuses reward cheap or bulk buying, against JIT, and idle time beats making stock. A normal loss allowance accepts waste that TQM seeks to remove, and monthly reports are too slow for a JIT line.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d7-01-5", type: "mc", marks: 2, diff: 2,
          stem: "Which change to Nadia's targets would best reduce the risk of a similar decision in future?",
          options: [
            "A bonus on the price variance with a tighter standard price",
            "A bonus on the total material cost, with a quality measure",
            "No targets at all for the purchasing manager",
            "A bonus on the labour efficiency variance"
          ],
          answer: 1,
          wrong: {
            0: "A tighter price target would push her further towards cheap timber.",
            2: "Without targets there is no measure of her buying at all.",
            3: "Labour efficiency is mainly production's responsibility."
          },
          why: "Measuring the whole material cost, usage included, with a quality measure such as the split rate, makes her weigh the price saving against the waste and rework it causes.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ],
  cr: []
};
