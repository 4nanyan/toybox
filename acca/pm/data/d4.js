// ACCA PM part D4: Material mix and yield variances. Original content (see acca/tools/FORMAT.md).
(window.ACCA_PM_DATA = window.ACCA_PM_DATA || {}).d4 = {
  lessons: {
    d4a: {
      cap: "Mix and yield",
      tldr: "When materials can be swapped, the usage variance splits into a mix variance (the blend) and a yield variance (output from the input).",
      icon: "layers",
      points: [
        { h: "When the split applies", t: "Only when two or more materials **can be substituted** for each other in a process, such as flours in bread or chemicals in a paint. If the recipe cannot change, there is no mix to analyse." },
        { h: "Actual input in standard mix", t: "Take the **total actual input** and share it in the **standard proportions**. This is what the input would have been had the standard blend been kept." },
        { h: "Mix variance", t: "For each material: (actual input in standard mix − actual input) x **standard price**, then add up. Using more of a **cheaper** material than standard gives a favourable mix variance." },
        { h: "Yield variance", t: "(Actual output − standard output from the actual total input) x **standard cost per unit of output**. Less output than the input should give is adverse." },
        { h: "Standard cost per unit of output", t: "Standard cost of a standard batch ÷ the **standard output** of that batch. Never use the cost per kg of **input** for the yield variance on output." },
        { h: "Causes of mix variances", t: "A deliberate change of recipe to save cost, a **shortage** of one material, a price change making another cheaper, or poor control of the blend on the line." },
        { h: "Causes of yield variances", t: "The **mix** itself (a cheaper blend often gives less or worse output), the **quality** of materials bought, operator skill, machine condition and process losses." },
        { h: "Who answers for them", t: "The mix and yield are usually **production's** decisions, but a buyer who buys poor or scarce material can cause both. Look at the causes before blaming anyone." }
      ],
      visual: {
        kind: "flow", title: "From actual input to mix and yield",
        steps: [
          { h: "Actual input, actual mix", t: "What was really put into the process" },
          { h: "Actual input, standard mix", t: "Same total, shared in standard proportions" },
          { h: "Mix variance", t: "The two blends compared at standard prices" },
          { h: "Standard output from that input", t: "Total input x standard yield rate" },
          { h: "Yield variance", t: "Output shortfall or excess x standard cost per unit of output" }
        ]
      },
      terms: [
        { t: "Material mix variance", d: "The cost effect of using the materials in proportions different from the standard mix, valued at standard prices." },
        { t: "Material yield variance", d: "The cost effect of getting more or less output from the total input than the standard yield, valued at the standard cost of output." },
        { t: "Standard mix", d: "The planned proportions of each material in a process, set in the standard cost card." },
        { t: "Standard yield", d: "The output a given total input should produce under standard conditions." },
        { t: "Actual input in standard mix", d: "The total actual quantity of materials used, shared out in the standard proportions." }
      ],
      example: {
        scenario: "Ossery Ltd makes a dough. A standard batch is 7 kg of flour A at $3 a kg and 3 kg of flour B at $8 a kg: 10 kg of input giving 9 kg of dough. In May it used 4,400 kg of A and 1,600 kg of B and made 5,300 kg of dough.",
        steps: [
          "Total actual input = 4,400 + 1,600 = 6,000 kg; in standard mix that is 4,200 kg of A and 1,800 kg of B.",
          "Mix variance on A = (4,200 − 4,400) x $3 = $600 (A); on B = (1,800 − 1,600) x $8 = $1,600 (F).",
          "Total mix variance = $1,600 − $600 = $1,000 (F): more of the cheaper flour was used.",
          "Standard cost of a batch = 7 x $3 + 3 x $8 = $45; per kg of dough = $45 ÷ 9 = $5.",
          "Standard output from 6,000 kg = 6,000 x 9 ÷ 10 = 5,400 kg; actual output was 5,300 kg.",
          "Yield variance = (5,300 − 5,400) x $5 = $500 (A)."
        ],
        answer: "Mix variance $1,000 (F) and yield variance $500 (A): the cheaper blend saved more than the output it lost, a net usage variance of $500 (F)."
      },
      traps: [
        { wrong: "Value the mix variance at actual prices.", right: "Mix and yield use standard prices; price differences belong in the price variance." },
        { wrong: "Value the yield shortfall at the cost per kg of input.", right: "A shortfall in output is valued at the standard cost per unit of output." },
        { wrong: "Work the mix variance against the standard quantity for actual output.", right: "That gives the usage variance; mix compares actual input in standard mix with actual input." },
        { wrong: "Analyse mix for materials that cannot be swapped.", right: "Without substitution there is no mix choice, so a mix variance means nothing." }
      ],
      check: {
        q: "A process used more of its cheaper material than the standard mix allows. What is the mix variance most likely to be?",
        options: ["Adverse", "Favourable", "Nil"],
        answer: 1,
        why: "At standard prices a blend richer in the cheaper material costs less than the standard blend, so the mix variance is favourable."
      }
    },
    d4b: {
      cap: "Changing the mix",
      tldr: "A cheaper mix can save material cost but hurt quality, output, sales and other variances, and can mislead a manager's appraisal.",
      icon: "scale",
      points: [
        { h: "Cost is only one side", t: "A favourable mix variance looks good, but if the cheaper blend lowers **quality** the saving may be lost in rework, returns, lower prices or lost customers." },
        { h: "Yield", t: "A cheaper blend often gives **less output** per kg of input, so a favourable mix variance tends to come with an adverse yield variance. Judge the **net** usage effect." },
        { h: "Knock-on variances", t: "A poorer mix may take longer to process (adverse **labour efficiency** and variable overhead), cause more rejects, and lead to adverse **sales price** or **volume** variances." },
        { h: "Customers and brand", t: "Lower quality shows in **complaints**, returns and warranty claims, and damages reputation for longer than one period's variances show." },
        { h: "Performance measurement", t: "A manager judged on material variances alone may change the mix to earn a **bonus** while the business loses. Measures should include quality and sales effects." },
        { h: "A richer mix", t: "Using more of a dearer material gives an adverse mix variance, but may raise yield and quality, allow a **higher price** or cut rejects: it can be worth it." },
        { h: "Permanent or temporary", t: "If a new mix is intended to stay, the **standard** should be reviewed so later variances measure performance against the new plan." }
      ],
      visual: {
        kind: "flow", title: "A cheaper mix: where the effects go",
        steps: [
          { h: "More cheap material", t: "Favourable mix variance" },
          { h: "Lower output per kg", t: "Adverse yield variance" },
          { h: "Lower quality", t: "Rework, rejects, slower processing" },
          { h: "Customers react", t: "Complaints, returns, lower price or volume" },
          { h: "Net result", t: "Judge the whole effect, not one variance" }
        ]
      },
      terms: [
        { t: "Trade-off", d: "Giving up some of one thing, such as quality, to gain another, such as lower cost." },
        { t: "Interdependence of variances", d: "The way one cause can create several variances, some favourable and some adverse, that must be read together." },
        { t: "Quality cost", d: "The cost of preventing, finding and putting right poor quality, including returns and lost sales." }
      ],
      traps: [
        { wrong: "A favourable mix variance means the manager did well.", right: "Check yield, quality, labour and sales effects; the net result may be worse." },
        { wrong: "An adverse mix variance is always bad.", right: "A richer mix can raise yield, quality and price, and be the better choice." },
        { wrong: "Quality effects show in the same month's material variances.", right: "Returns, complaints and lost customers often appear later and elsewhere." },
        { wrong: "A permanent new recipe should still be judged against the old standard.", right: "Review the standard; otherwise every later variance repeats the planned change." }
      ],
      check: {
        q: "A manager switches to a cheaper blend. Which variance is most likely to turn adverse as a result?",
        options: ["Material mix", "Material yield", "Material price"],
        answer: 1,
        why: "A cheaper blend usually produces less or poorer output from the same input, so the yield variance tends to be adverse while the mix variance is favourable."
      }
    },
    d4c: {
      cap: "Usage = mix + yield",
      tldr: "The material usage variance, at standard prices, is exactly the mix variance plus the yield variance.",
      icon: "arrows",
      points: [
        { h: "The usage variance", t: "(Standard quantity for **actual output** − actual quantity) x standard price, for each material. It is the whole effect of using more or less material than standard." },
        { h: "Splitting it", t: "Put a step between standard and actual: **actual total input in the standard mix**. Standard to that step is the **yield** variance; that step to actual is the **mix** variance." },
        { h: "Why they add up", t: "All three use **standard prices**, and the middle quantity is subtracted in one and added in the other, so mix + yield = usage, exactly." },
        { h: "The three quantities", t: "Standard quantity for actual output; actual input in standard mix; actual input in actual mix. Each pair next to each other gives one variance." },
        { h: "Finding a missing one", t: "Given any two of usage, mix and yield, the third follows: yield = usage − mix, with favourable counted as plus and adverse as minus." },
        { h: "What the split adds", t: "Usage says how much material was over- or under-used. The split says **why**: a change of blend, or a change in how much the input gives." },
        { h: "One material only", t: "With a single material, or a recipe that cannot change, the mix variance is nil and the whole usage variance is yield." }
      ],
      visual: {
        kind: "compare", title: "Three quantities, two variances",
        cols: ["Quantity", "Priced at", "Variance between"],
        rows: [
          { h: "1", cells: ["Standard quantity for actual output", "Standard price", "1 and 2: yield"] },
          { h: "2", cells: ["Actual total input in standard mix", "Standard price", "2 and 3: mix"] },
          { h: "3", cells: ["Actual input in actual mix", "Standard price", "1 and 3: usage"] }
        ]
      },
      terms: [
        { t: "Material usage variance", d: "The difference between the standard quantity of material for the actual output and the quantity used, valued at standard price." },
        { t: "Standard quantity for actual output", d: "The material the actual output should have used under the standard recipe and yield." }
      ],
      example: {
        scenario: "Tavish Ltd's standard batch is 4 kg of material X at $5 and 1 kg of Y at $15, giving 4 kg of output. In June it used 8,300 kg of X and 1,700 kg of Y and made 8,100 kg of output.",
        steps: [
          "Standard quantity for 8,100 kg of output (2,025 batches): X = 2,025 x 4 = 8,100 kg; Y = 2,025 x 1 = 2,025 kg.",
          "Usage: X (8,100 − 8,300) x $5 = $1,000 (A); Y (2,025 − 1,700) x $15 = $4,875 (F); total $3,875 (F).",
          "Actual input 10,000 kg in standard mix: X 8,000 kg, Y 2,000 kg.",
          "Mix: X (8,000 − 8,300) x $5 = $1,500 (A); Y (2,000 − 1,700) x $15 = $4,500 (F); total $3,000 (F).",
          "Standard output from 10,000 kg = 8,000 kg; cost per kg of output = $35 ÷ 4 = $8.75.",
          "Yield = (8,100 − 8,000) x $8.75 = $875 (F)."
        ],
        answer: "Mix $3,000 (F) + yield $875 (F) = usage $3,875 (F)."
      },
      traps: [
        { wrong: "Mix plus yield equals the total material cost variance.", right: "They make up the usage variance; the price variance is separate." },
        { wrong: "Add a favourable and an adverse variance as if both were positive.", right: "Net them: $3,000 (F) and $1,000 (A) make $2,000 (F)." },
        { wrong: "Value the usage variance at actual prices.", right: "Usage, mix and yield are all at standard prices; that is why they reconcile." }
      ],
      check: {
        q: "A mix variance is $400 (F) and the yield variance is $1,000 (A). What is the usage variance?",
        options: ["$1,400 (A)", "$600 (A)", "$600 (F)"],
        answer: 1,
        why: "Usage = mix + yield: $400 favourable less $1,000 adverse leaves $600 adverse."
      }
    },
    d4d: {
      cap: "Other process controls",
      tldr: "Variances report late and in money; quality measures, process monitoring and TQM methods control production as it happens.",
      icon: "shield",
      points: [
        { h: "Limits of variances", t: "Variances arrive **after** the period, show money not causes, and say nothing about quality. They suit stable processes but miss much of what matters on the line." },
        { h: "Non-financial measures", t: "Track **yield %**, reject and rework rates, scrap, machine downtime, defects per batch, on-time delivery and **customer complaints**: quick, clear and close to the cause." },
        { h: "Real-time monitoring", t: "Sensors and production systems can show yield, temperature or mix on the line as it runs, so staff correct a problem within **minutes**, not a month later." },
        { h: "Statistical process control", t: "Plot measurements on **control charts** with limits; a point outside the limits, or a run on one side, triggers action before output goes bad." },
        { h: "Total quality management", t: "**Prevention** over detection: right first time, everyone responsible for quality, quality circles and **continuous improvement** (kaizen) of the process." },
        { h: "Suppliers and inputs", t: "Approved suppliers, agreed specifications and testing of incoming material control the **quality of input**, a common cause of poor yield." },
        { h: "People and machines", t: "Training, clear procedures and **preventive maintenance** stop errors and breakdowns that waste material and time." },
        { h: "Choose and justify", t: "Pick controls that fit the **problem** seen: a yield problem from poor material calls for supplier controls; erratic blending calls for process monitoring." }
      ],
      visual: {
        kind: "compare", title: "Variances and other controls",
        cols: ["Variances", "Other process controls"],
        rows: [
          { h: "Timing", cells: ["After the period", "During production"] },
          { h: "Shown as", cells: ["Money", "Physical and quality measures"] },
          { h: "Focus", cells: ["Cost against standard", "Quality, output, causes"] },
          { h: "Who uses them", cells: ["Managers, monthly", "Operators and supervisors, daily"] }
        ]
      },
      terms: [
        { t: "Statistical process control", d: "Monitoring a process by plotting measurements on charts with control limits and acting when results fall outside them." },
        { t: "Total quality management", d: "An approach in which everyone works to prevent defects and improve quality continuously." },
        { t: "Kaizen", d: "Continuous improvement through many small changes, usually suggested by the staff who do the work." },
        { t: "Preventive maintenance", d: "Servicing machines on a schedule so that breakdowns and faulty output are avoided." }
      ],
      traps: [
        { wrong: "Monthly variances are enough to control a process.", right: "They come too late and miss quality; daily physical measures catch problems sooner." },
        { wrong: "Inspection at the end controls quality.", right: "It finds faults after cost is spent; prevention in the process is cheaper." },
        { wrong: "Any extra control is worth having.", right: "Controls cost money: justify each by the problem it solves." }
      ],
      check: {
        q: "Which control is most likely to stop a poor batch before it is finished?",
        options: ["A monthly yield variance", "Real-time monitoring of the line", "An annual budget review"],
        answer: 1,
        why: "Monitoring the process as it runs lets staff correct a fault within minutes, while variances and budgets report long after the batch is made."
      }
    }
  },
  questions: [
    {
      id: "d4a-01", o: "d4a", type: "num", marks: 2, diff: 2,
      stem: "Harnel Ltd blends two powders. Using the data below, what is the total material mix variance for the month? Give the size of the variance to the nearest $.",
      table: { caption: "Harnel Ltd: standard batch and actual month", head: ["Item", "Powder P", "Powder Q"], rows: [["Standard input per batch", "6 kg", "4 kg"], ["Standard price per kg", "$4", "$9"], ["Actual input in the month", "3,300 kg", "1,700 kg"]] },
      answer: { value: 1500, dp: 0, unit: "$" },
      steps: [
        "Total actual input = 3,300 + 1,700 = 5,000 kg.",
        "In the standard mix (60:40): P 3,000 kg, Q 2,000 kg.",
        "P: (3,000 − 3,300) x $4 = $1,200 (A).",
        "Q: (2,000 − 1,700) x $9 = $2,700 (F).",
        "Total mix variance = $2,700 − $1,200 = $1,500 (F)."
      ],
      why: "The mix variance compares the actual total input in the standard proportions with the actual input of each material, at standard prices. More of the cheaper powder was used, so it is favourable.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4a-02", o: "d4a", type: "mc", marks: 2, diff: 2,
      stem: "A process should turn 10 kg of input into 8 kg of output, at a standard cost of $60 for the 10 kg of input. In March 5,000 kg of input produced 3,900 kg of output. What is the material yield variance?",
      options: ["$750 (F)", "$600 (A)", "$750 (A)", "$937.50 (A)"],
      answer: 2,
      wrong: {
        0: "The size is right but output fell short of the 4,000 kg expected, so the variance is adverse.",
        1: "This values the 100 kg shortfall of output at the standard cost per kg of input ($6), not of output.",
        3: "This values the 125 kg of extra input at the cost per kg of output; input shortfalls take the input cost."
      },
      why: "Standard output from 5,000 kg = 4,000 kg. The shortfall of 100 kg is valued at the standard cost per kg of output, $60 ÷ 8 = $7.50: $750, adverse because output was below standard.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4a-03", o: "d4a", type: "num", marks: 2, diff: 2,
      stem: "Trenmoor Ltd makes a cleaning fluid from three liquids. Using the data below, what is the total material mix variance for the month? Give the size of the variance to the nearest $.",
      table: { caption: "Trenmoor Ltd: standard batch and actual month", head: ["Liquid", "Standard litres per batch", "Standard price per litre", "Actual litres used"], rows: [["L1", 5, "$10", "2,650"], ["L2", 3, "$6", "1,600"], ["L3", 2, "$2", "750"]] },
      answer: { value: 1600, dp: 0, unit: "$" },
      steps: [
        "Total actual input = 2,650 + 1,600 + 750 = 5,000 litres.",
        "In the standard mix (5:3:2): L1 2,500, L2 1,500, L3 1,000 litres.",
        "L1: (2,500 − 2,650) x $10 = $1,500 (A).",
        "L2: (1,500 − 1,600) x $6 = $600 (A).",
        "L3: (1,000 − 750) x $2 = $500 (F).",
        "Total = $1,500 + $600 − $500 = $1,600 (A)."
      ],
      why: "The actual blend held more of the dearer liquids and less of the cheapest than the standard mix, so at standard prices it cost $1,600 more: an adverse mix variance.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4a-04", o: "d4a", type: "num", marks: 2, diff: 2,
      stem: "A standard batch of 10 litres of input costs $72 and should yield 8 litres of output. In a month 5,000 litres of input produced 4,100 litres of output. What is the material yield variance? Give the size of the variance to the nearest $.",
      answer: { value: 900, dp: 0, unit: "$" },
      steps: [
        "Standard output from 5,000 litres = 5,000 x 8 ÷ 10 = 4,000 litres.",
        "Actual output 4,100 litres: 100 litres more than standard.",
        "Standard cost per litre of output = $72 ÷ 8 = $9.",
        "Yield variance = 100 x $9 = $900 (F)."
      ],
      why: "The yield variance values the difference between actual output and the standard output of the actual input at the standard cost per unit of output. More output than expected is favourable.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4a-05", o: "d4a", type: "mc", marks: 2, diff: 2,
      stem: "Imara runs the mixing line at Coldrift Ltd. In April a supplier could not deliver the dearer of the two grains in the recipe, so she used more of the cheaper grain. Which pair of variances is most likely to result?",
      options: [
        "Mix favourable, yield adverse",
        "Mix adverse, yield favourable",
        "Mix adverse, yield adverse",
        "Mix favourable, yield nil"
      ],
      answer: 0,
      wrong: {
        1: "Using more of the cheaper grain lowers the cost of the blend, so the mix variance is favourable, not adverse.",
        2: "The mix variance cannot be adverse when the blend moved towards the cheaper grain.",
        3: "A change of recipe usually changes the output it gives; a nil yield variance is unlikely."
      },
      why: "A blend with more of the cheaper material gives a favourable mix variance. The substitute grain usually yields less, so the yield variance is likely to be adverse.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4a-06", o: "d4a", type: "match", marks: 2, diff: 2,
      stem: "Selby Ltd's standard batch is 50 kg of M1 at $3, 30 kg of M2 at $5 and 20 kg of M3 at $8, giving 92 kg of output. In a month it used 9,900 kg of M1, 6,500 kg of M2 and 3,600 kg of M3 and made 18,100 kg. Is each variance favourable or adverse?",
      rows: ["Total material mix variance", "Material yield variance", "Total material usage variance"],
      cols: ["Favourable", "Adverse"],
      answer: [0, 1, 1],
      why: "In the standard mix the 20,000 kg would be 10,000, 6,000 and 4,000 kg; using 400 kg less of the dearest, M3, makes the mix $1,000 (F). Standard output is 18,400 kg at $5 a kg ($460 ÷ 92), so the yield is $1,500 (A), and usage is $500 (A).",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-07", o: "d4a", type: "num", marks: 2, diff: 3,
      stem: "Pellow Foods makes soup in batches. A standard batch of 70 kg of vegetables at $3 a kg and 30 kg of stock at $8 a kg gives 80 cartons. In a month it used 8,700 kg of vegetables and 3,300 kg of stock and filled 9,840 cartons. What is the material yield variance? Give the size of the variance to the nearest $.",
      answer: { value: 1350, dp: 0, unit: "$" },
      steps: [
        "Total input = 8,700 + 3,300 = 12,000 kg, which is 120 standard batches.",
        "Standard output = 120 x 80 = 9,600 cartons; actual 9,840: 240 more.",
        "Standard cost of a batch = 70 x $3 + 30 x $8 = $450; per carton $450 ÷ 80 = $5.625.",
        "Yield variance = 240 x $5.625 = $1,350 (F)."
      ],
      why: "Output measured in cartons is valued at the standard cost per carton. The input should have given 9,600 cartons; 240 more is a favourable yield variance.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4a-08", o: "d4a", type: "mc", marks: 2, diff: 3,
      stem: "Using the data below for Arvane Ltd, what is the total material mix variance?",
      table: { caption: "Arvane Ltd: standard batch of 10 kg (9 kg of output) and actual month", head: ["Material", "Standard kg per batch", "Standard price", "Actual kg", "Actual price"], rows: [["R", 4, "$5.00", "3,800", "$5.20"], ["S", 4, "$3.00", "4,300", "$2.90"], ["T", 2, "$11.00", "1,900", "$11.50"]] },
      options: ["$1,200 (A)", "$1,320 (F)", "$1,200 (F)", "$3,000 (F)"],
      answer: 2,
      wrong: {
        0: "The size is right, but the blend moved away from the dearest material, T, so it cost less: favourable.",
        1: "This values the quantity differences at actual prices; the mix variance uses standard prices.",
        3: "This adds the three variances as if all were favourable; S's $900 is adverse."
      },
      why: "Actual input of 10,000 kg in standard mix is 4,000, 4,000 and 2,000 kg. At standard prices: R $1,000 (F), S $900 (A), T $1,100 (F): $1,200 (F) in total.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4a-09", o: "d4a", type: "mr", marks: 2, diff: 2,
      stem: "A process blends a cheap and an expensive chemical. Which TWO of the following would most likely cause an adverse material mix variance?",
      options: [
        "A shortage of the cheap chemical, made up with the expensive one",
        "Operators adding less of the expensive chemical than the recipe says",
        "A decision to raise quality by using more of the expensive chemical",
        "A fall in the actual price of the expensive chemical",
        "Machine breakdowns that waste part of every batch"
      ],
      answer: [0, 2],
      wrong: {
        1: "Less of the expensive chemical makes the blend cheaper, which is a favourable mix variance.",
        3: "A price change shows in the price variance; mix is valued at standard prices.",
        4: "Waste of whole batches lowers output from the input: a yield problem, not a change of blend."
      },
      why: "An adverse mix variance means the blend held more of the dearer material than standard. A shortage of the cheap one, or a deliberate move to a richer recipe, both do that.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4a-10", o: "d4a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: A mix variance is only worth calculating when the materials can be substituted for one another. 2: The yield variance is valued at the standard cost per unit of output. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: {
        0: "Statement 2 is also right: a shortfall or excess of output is valued at the standard cost of output.",
        1: "Statement 1 is also right: without substitution there is no choice of blend to measure.",
        3: "Both statements describe the variances as PM teaches them."
      },
      why: "Mix analysis needs materials that can replace each other, otherwise the blend cannot change. The yield variance values extra or lost output at the standard cost per unit of output.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4a-11", o: "d4a", type: "num", marks: 2, diff: 1,
      stem: "A standard mix is 50% material A, 30% material B and 20% material C by weight. In a month 7,400 kg of material in total was used. What was the actual input of material B in the standard mix? Give your answer in kg, to the nearest kg.",
      answer: { value: 2220, dp: 0, unit: "kg" },
      steps: [
        "Actual input in standard mix of B = total actual input x B's standard share.",
        "7,400 x 30% = 2,220 kg."
      ],
      why: "The actual total input is shared in the standard proportions; B's standard share is 30%, so its quantity in the standard mix is 2,220 kg.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4a-12", o: "d4a", type: "mc", marks: 2, diff: 2,
      stem: "Dunmore Ltd reports a favourable material mix variance and an adverse material yield variance of a similar size. Which explanation fits these results best?",
      options: [
        "A higher share of the dearer material improved output",
        "The buyer paid less than standard for both materials",
        "Output rose because the standard yield was too low",
        "A higher share of the cheaper material reduced output"
      ],
      answer: 3,
      wrong: {
        0: "A richer blend gives an adverse mix variance and, if output improves, a favourable yield variance: the opposite pattern.",
        1: "Paying less affects the price variances, not mix or yield, which use standard prices.",
        2: "Output above standard would make the yield variance favourable, not adverse."
      },
      why: "A favourable mix variance means more of the cheaper material was used. Cheaper blends often give less output, which shows as an adverse yield variance.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4a-13", o: "d4a", type: "num", marks: 2, diff: 3,
      stem: "A process has a standard yield of 90% of input. The standard cost of output is $12 a kg. In a month 6,000 kg of input was used and the yield variance was $1,800 (A). What was the actual output? Give your answer in kg, to the nearest kg.",
      answer: { value: 5250, dp: 0, unit: "kg" },
      steps: [
        "Standard output from 6,000 kg = 6,000 x 90% = 5,400 kg.",
        "Shortfall = $1,800 ÷ $12 = 150 kg (adverse, so output was below standard).",
        "Actual output = 5,400 − 150 = 5,250 kg."
      ],
      why: "The yield variance is the output shortfall times the standard cost per kg of output; dividing back gives a shortfall of 150 kg below the 5,400 kg standard.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4a-14", o: "d4a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about material mix and yield variances true or false?",
      rows: [
        "The mix variance uses the actual total input shared in the standard proportions.",
        "The yield variance can arise in a process that uses a single material.",
        "Both variances are valued at actual prices.",
        "A favourable mix variance always means the process ran well."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Mix compares actual input in standard mix with the actual mix. Yield, output against input, applies with one material too. Both use standard prices, and a cheaper mix may hurt yield and quality.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4a-15", o: "d4a", type: "mc", marks: 2, diff: 2,
      stem: "At Fernley Ltd the buyer bought a cheap batch of resin that turned out to be poor. Production used it as normal and the recipe was kept, but output per kg fell. Which variance does the poor resin mainly explain?",
      options: [
        "An adverse material mix variance",
        "A favourable material mix variance",
        "An adverse material yield variance",
        "An adverse material price variance"
      ],
      answer: 2,
      wrong: {
        0: "The recipe was kept, so the blend did not change and there is no mix effect.",
        1: "With the standard recipe kept, the mix variance is nil.",
        3: "A cheap batch gives a favourable price variance, not an adverse one."
      },
      why: "Poor material lowers the output the input gives, which is the yield variance. Here the cause lies with purchasing, though the variance appears in production.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4a-16", o: "d4a", type: "num", marks: 2, diff: 3,
      stem: "Using the data below for Wexcombe Ltd, what is the total material mix variance for the month? Give the size of the variance to the nearest $.",
      table: { caption: "Wexcombe Ltd: standard batch of 100 kg and actual month", head: ["Material", "Standard kg per batch", "Standard price per kg", "Actual kg used"], rows: [["Base", 50, "$2.40", "10,400"], ["Filler", 30, "$4.00", "6,500"], ["Colour", 20, "$6.50", "3,100"]] },
      answer: { value: 2890, dp: 0, unit: "$" },
      steps: [
        "Total actual input = 10,400 + 6,500 + 3,100 = 20,000 kg.",
        "In standard mix: Base 10,000, Filler 6,000, Colour 4,000 kg.",
        "Base: (10,000 − 10,400) x $2.40 = $960 (A).",
        "Filler: (6,000 − 6,500) x $4.00 = $2,000 (A).",
        "Colour: (4,000 − 3,100) x $6.50 = $5,850 (F).",
        "Total = $5,850 − $960 − $2,000 = $2,890 (F)."
      ],
      why: "Using 900 kg less of the dearest material, Colour, more than offsets the extra Base and Filler, so at standard prices the blend cost less: favourable.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4b-01", o: "d4b", type: "mr", marks: 2, diff: 2,
      stem: "Rafe, production manager at Calderby Ltd, replaced part of the cocoa in a chocolate bar with cheaper vegetable fat. Which TWO effects are most likely to follow outside the material variances?",
      options: [
        "More customer complaints about taste",
        "A favourable fixed overhead expenditure variance",
        "An adverse sales volume variance",
        "A favourable labour rate variance",
        "A lower standard cost of cocoa"
      ],
      answer: [0, 2],
      wrong: {
        1: "Fixed overhead spending does not depend on the recipe of the bar.",
        3: "The rate paid to staff is not changed by a new recipe.",
        4: "The standard price of cocoa is set in advance; using less does not change it."
      },
      why: "A cheaper recipe that changes the product's quality is likely to show in complaints and, if customers buy less, in an adverse sales volume variance.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4b-02", o: "d4b", type: "mc", marks: 2, diff: 2,
      stem: "A production manager's bonus depends only on favourable material variances. Which behaviour is this most likely to encourage?",
      options: [
        "Using a richer and dearer mix to raise the product's quality",
        "Revising the standard mix to reflect a better recipe",
        "Reporting quality problems to the sales team",
        "Switching to a cheaper mix whatever its effect on quality"
      ],
      answer: 3,
      wrong: {
        0: "A richer mix makes the mix variance adverse, which would cut the bonus.",
        1: "Revising the standard removes the variances the bonus is paid on.",
        2: "Nothing in a material-variance bonus rewards passing on quality news."
      },
      why: "A measure that rewards one variance invites managers to improve it at the expense of things it ignores, such as quality, yield and sales.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4b-03", o: "d4b", type: "mc", marks: 2, diff: 3,
      stem: "Fenwick Paints used a cheaper blend in a quarter. The results are below. What was the net effect of the change on profit, compared with keeping the standard blend?",
      table: { caption: "Fenwick Paints: variances caused by the new blend", head: ["Variance", "Amount"], rows: [["Material mix", "$4,000 (F)"], ["Material yield", "$1,500 (A)"], ["Sales price (discounts given after complaints)", "$3,000 (A)"]] },
      options: ["$2,500 better", "$500 worse", "$8,500 worse", "$1,000 better"],
      answer: 1,
      wrong: {
        0: "This nets mix and yield only and leaves out the discounts customers were given.",
        2: "This treats the favourable mix variance as adverse, adding all three together.",
        3: "This leaves out the adverse yield variance."
      },
      why: "Net effect = $4,000 − $1,500 − $3,000 = $500 adverse. The saving on the blend was more than lost in yield and lower prices.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4b-04", o: "d4b", type: "match", marks: 2, diff: 2,
      stem: "A switch to a cheaper material mix causes each effect below. Which variance is each most likely to appear in?",
      rows: [
        "Customers will only pay less for the lower-grade product.",
        "The cheaper blend is harder to work and takes longer to process.",
        "Customers buy fewer units.",
        "Fewer kg of good output come from each batch."
      ],
      cols: ["Labour efficiency", "Material yield", "Sales price", "Sales volume"],
      answer: [2, 0, 3, 1],
      why: "Slower processing shows in labour efficiency; less output from input is yield; lower prices are the sales price variance; fewer units sold is the sales volume variance.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4b-05", o: "d4b", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a likely consequence of moving a process to a cheaper mix of materials?",
      options: [
        "More rejected units found at final inspection",
        "A favourable material mix variance",
        "More returns from customers",
        "A higher selling price for the product"
      ],
      answer: 3,
      wrong: {
        0: "A cheaper blend often lowers quality, so more units fail inspection.",
        1: "More of the cheaper material makes the mix variance favourable.",
        2: "Lower quality tends to bring more returns."
      },
      why: "A cheaper mix is more likely to lower quality and so the price customers will pay, not raise it. Rejects, returns and a favourable mix variance are all likely.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4b-06", o: "d4b", type: "mc", marks: 2, diff: 3,
      stem: "Oriel Ltd raised the share of a dearer fibre in its yarn. The mix variance was $6,000 (A) and the yield variance $2,500 (F); rejects fell by half and a customer agreed a higher price worth $5,000 in the period. What is the best assessment?",
      options: [
        "The change failed, because the mix variance is adverse",
        "The change failed, because net material usage is adverse",
        "The change helped, with a net gain of $1,500 so far",
        "The change helped, with a net gain of $13,500 so far"
      ],
      answer: 2,
      wrong: {
        0: "Judging on the mix variance alone ignores the better yield, fewer rejects and higher price.",
        1: "Usage is $3,500 adverse, but the higher price more than recovers it.",
        3: "This adds the adverse mix variance as if it were a gain."
      },
      why: "Net effect = −$6,000 + $2,500 + $5,000 = $1,500 favourable, before the saving from fewer rejects. A richer mix can pay for itself through yield, quality and price.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4b-07", o: "d4b", type: "mr", marks: 2, diff: 2,
      stem: "Before approving a permanent change to a cheaper material mix, which TWO matters should management examine most closely?",
      options: [
        "The effect on product quality and customer demand",
        "The effect on the yield from each batch",
        "Whether the mix variance will be favourable",
        "The number of materials in the recipe",
        "The date the old standard was set"
      ],
      answer: [0, 1],
      wrong: {
        2: "A cheaper mix gives a favourable mix variance by definition; the question is what it costs elsewhere.",
        3: "The number of materials does not decide whether the change pays.",
        4: "The age of the standard matters for revising it, not for whether the change is wise."
      },
      why: "The saving on the blend must be weighed against any loss of yield and any harm to quality, prices and demand.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4b-08", o: "d4b", type: "mc", marks: 2, diff: 2,
      stem: "Sorrel, a management accountant, sees that a new cheaper mix has been used every month for a year, by agreement, and the mix variance is favourable every month. What should she recommend?",
      options: [
        "Keep the old standard so that the saving stays visible",
        "Review the standard mix to reflect the agreed recipe",
        "Stop reporting the mix variance altogether",
        "Charge the saving to the purchasing manager"
      ],
      answer: 1,
      wrong: {
        0: "A planned, permanent change is no longer a variance from plan; keeping the old standard hides real performance.",
        2: "Mix should still be reported against the new standard to spot future departures.",
        3: "The saving came from a production decision, not from buying."
      },
      why: "When a new recipe is permanent, the standard should change so later variances measure performance against what is now expected.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4b-09", o: "d4b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about changing a material mix true or false?",
      rows: [
        "A favourable mix variance can come with an adverse yield variance.",
        "An adverse mix variance shows the mix decision was wrong.",
        "Quality effects of a new mix may appear only in later periods.",
        "A mix change can affect labour variances as well as material ones."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 0],
      why: "Cheaper blends often yield less. A richer mix may still pay through yield, quality and price. Returns and lost customers come later, and harder-to-work blends slow labour.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4b-10", o: "d4b", type: "mc", marks: 2, diff: 2,
      stem: "Which measure would best show whether a new cheaper mix is hurting the quality of a food product?",
      options: [
        "The material price variance",
        "The total material mix variance",
        "The fixed overhead volume variance for the period",
        "The rate of customer complaints and returns"
      ],
      answer: 3,
      wrong: {
        0: "The price variance shows what was paid for materials, not the quality of output.",
        1: "The mix variance shows the cost of the blend, not its quality.",
        2: "The volume variance concerns overhead absorption, not quality."
      },
      why: "Quality is seen by customers: complaints and returns are direct, non-financial signs of it, which material variances do not show.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4b-11", o: "d4b", type: "mc", marks: 2, diff: 3,
      stem: "Consider these statements. 1: Judging a production manager on the mix variance alone can encourage a mix that harms the business. 2: When a mix change hurts quality, the sales manager may be blamed for adverse sales variances that production caused. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: {
        0: "Statement 2 is also right: the effects of a mix change can land in another manager's variances.",
        1: "Statement 1 is also right: a narrow measure invites a cheap mix at the cost of quality.",
        3: "Both describe real problems of interdependent variances."
      },
      why: "Variances are interdependent: a production decision can save material cost but cause adverse sales variances, so judging each manager on one variance can be unfair and harmful.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4b-12", o: "d4b", type: "mc", marks: 2, diff: 2,
      stem: "Lanthorn Bakeries changes to a cheaper flour blend. The dough is wetter and machines must run more slowly. Variable overhead is charged per machine hour. Which variance is the slower running most likely to make adverse?",
      options: [
        "Direct labour rate variance for the month",
        "Variable overhead efficiency variance",
        "Material price variance",
        "Fixed overhead expenditure variance"
      ],
      answer: 1,
      wrong: {
        0: "The rate paid per hour does not change because machines run slowly.",
        2: "Material price depends on what is paid per kg, not on running speed.",
        3: "Fixed overhead spending does not depend on how fast machines run."
      },
      why: "Slower running takes more hours for the output, and variable overhead charged per hour then shows an adverse efficiency variance, as does labour efficiency.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4b-13", o: "d4b", type: "mr", marks: 2, diff: 2,
      stem: "Kesteven Ltd wants to judge its production manager fairly after a change of material mix. Which TWO measures should it add to the material variances?",
      options: [
        "Rejects and rework as a percentage of output",
        "Customer complaints per thousand units sold",
        "The material price variance of last year",
        "The number of suppliers used",
        "Administration overhead per employee"
      ],
      answer: [0, 1],
      wrong: {
        2: "Last year's price variance says nothing about the new mix.",
        3: "The number of suppliers does not measure the effect of the new mix.",
        4: "Administration overhead is not affected by a production recipe."
      },
      why: "Quality measures inside the factory and from customers show the costs of a mix change that material variances miss, giving a fairer and fuller view.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4b-14", o: "d4b", type: "mc", marks: 2, diff: 2,
      stem: "A firm makes a premium juice sold on its high fruit content. A manager proposes a cheaper blend with less fruit. What is the strongest reason for caution?",
      options: [
        "The mix variance would become adverse",
        "The material price variance would become adverse",
        "It may undermine the quality customers pay for",
        "The yield variance can no longer be calculated"
      ],
      answer: 2,
      wrong: {
        0: "Less fruit makes the blend cheaper, so the mix variance would be favourable.",
        1: "The recipe does not change the price paid per kg of fruit.",
        3: "Yield can still be measured with any blend."
      },
      why: "Where quality is what the customer pays for, a cheaper blend risks price, volume and the brand, which can far exceed the material saving.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4c-01", o: "d4c", type: "num", marks: 2, diff: 1,
      stem: "In a month the material mix variance was $2,300 (F) and the material yield variance was $3,100 (A). What was the material usage variance? Give the size of the variance to the nearest $.",
      answer: { value: 800, dp: 0, unit: "$" },
      steps: [
        "Usage = mix + yield.",
        "$2,300 favourable − $3,100 adverse = $800 net adverse."
      ],
      why: "The usage variance at standard prices is the sum of the mix and yield variances; netting favourable against adverse leaves $800 adverse.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4c-02", o: "d4c", type: "mc", marks: 2, diff: 2,
      stem: "A material usage variance is $4,200 (A) and the material mix variance is $1,500 (F). What is the material yield variance?",
      options: ["$2,700 (A)", "$5,700 (A)", "$5,700 (F)", "$2,700 (F)"],
      answer: 1,
      wrong: {
        0: "This nets the two figures as if both were adverse; a favourable mix means yield must be worse than usage.",
        2: "The size is right, but yield must be adverse for usage to be adverse with a favourable mix.",
        3: "This takes the difference and reverses its direction."
      },
      why: "Yield = usage − mix = (−$4,200) − (+$1,500) = −$5,700, so $5,700 adverse.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4c-03", o: "d4c", type: "num", marks: 2, diff: 2,
      stem: "Using the data below for Garrow Ltd, what is the total material usage variance for the month? Give the size of the variance to the nearest $.",
      table: { caption: "Garrow Ltd: standard batch of 5 kg (4 kg of output) and actual month", head: ["Material", "Standard kg per batch", "Standard price per kg", "Actual kg used"], rows: [["X", 3, "$7", "7,700"], ["Y", 2, "$12", "4,300"], ["Actual output", "", "", "9,800 kg"]] },
      answer: { value: 4750, dp: 0, unit: "$" },
      steps: [
        "Batches for 9,800 kg of output = 9,800 ÷ 4 = 2,450.",
        "Standard quantity: X 2,450 x 3 = 7,350 kg; Y 2,450 x 2 = 4,900 kg.",
        "X: (7,350 − 7,700) x $7 = $2,450 (A).",
        "Y: (4,900 − 4,300) x $12 = $7,200 (F).",
        "Usage = $7,200 − $2,450 = $4,750 (F)."
      ],
      why: "Usage compares the standard quantity for the actual output with the actual quantity, at standard prices. It equals mix $2,500 (F) plus yield $2,250 (F).",
      rev: ["solve", "fact"]
    },
    {
      id: "d4c-04", o: "d4c", type: "mc", marks: 2, diff: 2,
      stem: "Why do the material mix and yield variances add up exactly to the material usage variance?",
      options: [
        "All three are valued at actual prices",
        "The yield variance includes the price variance",
        "The mix variance is based on budgeted output",
        "All three are valued at standard prices"
      ],
      answer: 3,
      wrong: {
        0: "If actual prices were used, price effects would mix into the quantities and the parts would not reconcile with standard costing.",
        1: "The price variance is separate; neither mix nor yield includes it.",
        2: "The mix variance uses actual input, not budgeted output."
      },
      why: "All three variances value quantity differences at standard prices, and the actual input in standard mix links them, so mix plus yield equals usage.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4c-05", o: "d4c", type: "match", marks: 2, diff: 2,
      stem: "Each comparison below is valued at standard price. Which variance does each give?",
      rows: [
        "Standard quantity for actual output against actual input in standard mix",
        "Actual input in standard mix against actual input in actual mix",
        "Standard quantity for actual output against actual input in actual mix"
      ],
      cols: ["Mix", "Yield", "Usage"],
      answer: [1, 0, 2],
      why: "The middle quantity, actual input in standard mix, splits usage: from standard to it is yield, and from it to actual is mix.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4c-06", o: "d4c", type: "mc", marks: 2, diff: 1,
      stem: "A process uses one material only. Its material usage variance is $900 (A). What are its mix and yield variances?",
      options: [
        "Mix $900 (A), yield nil",
        "Mix nil, yield $900 (A)",
        "Mix $450 (A), yield $450 (A)",
        "Mix nil, yield $900 (F)"
      ],
      answer: 1,
      wrong: {
        0: "With one material there is no blend to vary, so the mix variance must be nil.",
        2: "The split is not shared equally; with one material it all goes to yield.",
        3: "Yield must carry the whole usage variance, in the same direction: adverse."
      },
      why: "A single material has no mix, so the mix variance is nil and the whole usage variance is a yield variance.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4c-07", o: "d4c", type: "num", marks: 2, diff: 2,
      stem: "Mardale Ltd's standard batch is 8 kg of material E at $6 and 2 kg of material F at $15, giving 9 kg of output. In a month it used 4,200 kg of E and 800 kg of F and made 4,590 kg. What is the material yield variance? Give the size of the variance to the nearest $.",
      answer: { value: 780, dp: 0, unit: "$" },
      steps: [
        "Total input = 5,000 kg; standard output = 5,000 x 9 ÷ 10 = 4,500 kg.",
        "Actual output 4,590 kg: 90 kg more than standard.",
        "Standard cost of a batch = 8 x $6 + 2 x $15 = $78; per kg of output $78 ÷ 9 = $8.667.",
        "Yield = 90 x $78 ÷ 9 = $780 (F)."
      ],
      why: "Extra output over the standard yield of the actual input, at the standard cost per kg of output, is a favourable yield variance. With mix $1,800 (F) it makes usage $2,580 (F).",
      rev: ["solve", "fact"]
    },
    {
      id: "d4c-08", o: "d4c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about the material usage variance are correct?",
      options: [
        "It can be split into mix and yield when materials can be substituted",
        "It is the sum of the material price and mix variances",
        "It compares the standard quantity for actual output with actual input",
        "It is valued at the actual price of each material",
        "It is always nil when the yield variance is nil"
      ],
      answer: [0, 2],
      wrong: {
        1: "Usage is mix plus yield; the price variance is separate.",
        3: "Usage is valued at standard prices.",
        4: "A nil yield still leaves the mix variance, so usage need not be nil."
      },
      why: "The usage variance compares the standard quantity for the actual output with actual input at standard prices, and where materials can be swapped it splits into mix and yield.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4c-09", o: "d4c", type: "mc", marks: 2, diff: 3,
      stem: "Ashgrove Ltd's material usage variance is $500 (A). The mix variance is $2,000 (F) and the yield variance $2,500 (A). What does the split show that the usage variance alone hides?",
      options: [
        "Material was bought at a higher price than standard",
        "The process used too little material for its output",
        "The standard prices of the materials were wrong",
        "A cheaper blend was used and output fell"
      ],
      answer: 3,
      wrong: {
        0: "Prices are not part of usage, mix or yield, which all use standard prices.",
        1: "Usage is adverse, so more material was used than standard for the output.",
        2: "Nothing in the split tests whether standard prices were right."
      },
      why: "A small adverse usage variance hides two large effects: a favourable mix (a cheaper blend) and an adverse yield (less output). The split shows the trade-off.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4c-10", o: "d4c", type: "num", marks: 2, diff: 2,
      stem: "A standard batch uses 6 kg of material G and 3 kg of material H to give 8 kg of output. Actual output in a month was 5,240 kg. What is the standard quantity of material G for the actual output? Give your answer in kg, to the nearest kg.",
      answer: { value: 3930, dp: 0, unit: "kg" },
      steps: [
        "Batches needed for 5,240 kg of output = 5,240 ÷ 8 = 655.",
        "Standard quantity of G = 655 x 6 = 3,930 kg."
      ],
      why: "The standard quantity for actual output scales the standard batch to the output actually made; it is the starting point of the usage and yield variances.",
      rev: ['solve', 'fact']
    },
    {
      id: "d4c-11", o: "d4c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: The total material cost variance equals the price variance plus the mix variance plus the yield variance. 2: The mix variance plus the yield variance equals the usage variance. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: {
        0: "Statement 2 is also right: mix and yield make up usage.",
        1: "Statement 1 is also right: cost = price + usage, and usage = mix + yield.",
        3: "Both follow from the way the variances are built."
      },
      why: "The total material cost variance is price plus usage, and usage splits into mix and yield, so both statements are true.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4c-12", o: "d4c", type: "mc", marks: 2, diff: 2,
      stem: "A material usage variance of $8,000 (A) is split into a mix variance of $8,600 (A) and a yield variance of $600 (F). What is the most useful conclusion?",
      options: [
        "Almost all of the adverse usage came from the blend",
        "Almost all of the adverse usage came from poor yield",
        "Material prices rose sharply in the period",
        "The split shows the variance should be ignored"
      ],
      answer: 0,
      wrong: {
        1: "Yield is slightly favourable, so poor yield did not cause the overspend.",
        2: "Price changes are in the price variance, not in usage, mix or yield.",
        3: "A large adverse mix variance is significant and needs investigating."
      },
      why: "Almost all the adverse usage is mix: a dearer blend than standard, with a slight gain in yield. That points to why the blend changed.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4c-13", o: "d4c", type: "match", marks: 2, diff: 2,
      stem: "For each pair of mix and yield variances, what is the usage variance?",
      rows: ["Mix $1,000 (F), yield $3,000 (A)", "Mix $2,500 (A), yield $1,000 (F)", "Mix $1,200 (F), yield $800 (F)"],
      cols: ["$2,000 (F)", "$2,000 (A)", "$1,500 (A)", "$1,500 (F)"],
      answer: [1, 2, 0],
      why: "Usage is mix plus yield, netting favourable against adverse: +1,000 − 3,000 = 2,000 (A); −2,500 + 1,000 = 1,500 (A); +1,200 + 800 = 2,000 (F).",
      rev: ["solve", "fact"]
    },
    {
      id: "d4d-01", o: "d4d", type: "mc", marks: 2, diff: 2,
      stem: "Halvard Ltd finds out about yield problems only from the monthly variance report, often weeks after the batches were made. Which control would most directly fix this?",
      options: [
        "Setting tighter standard yields for each batch",
        "Reporting the variances quarterly",
        "Moving to ideal standards",
        "Real-time monitoring of yield on the line"
      ],
      answer: 3,
      wrong: {
        0: "A tighter standard changes the target, not how quickly problems are seen.",
        1: "Quarterly reports would make the delay worse.",
        2: "Ideal standards change the target too, and are rarely met."
      },
      why: "The problem is timing: monitoring yield as batches run lets staff act within minutes rather than weeks.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4d-02", o: "d4d", type: "match", marks: 2, diff: 2,
      stem: "Match each production problem to the control best suited to it.",
      rows: [
        "Machines break down and spoil part-finished batches.",
        "Small faults keep recurring and staff have ideas to fix them.",
        "Poor-quality material from suppliers lowers yield.",
        "Operators measure ingredients inconsistently."
      ],
      cols: ["Supplier quality agreements", "Preventive maintenance", "Training and set procedures", "Quality circles"],
      answer: [1, 3, 0, 2],
      why: "Controls should fit causes: input quality through suppliers, breakdowns through maintenance, inconsistent work through training and procedures, recurring faults through staff-led improvement groups.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4d-03", o: "d4d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO are limitations of material variances as a way of controlling a production process?",
      options: [
        "They are reported after the period, when the batch is finished",
        "They say little about the quality of the output",
        "They cannot be calculated for more than one material",
        "They use actual prices, so they change every month",
        "They can only be used in service businesses"
      ],
      answer: [0, 1],
      wrong: {
        2: "Mix and yield variances are designed for processes with several materials.",
        3: "Quantity variances are valued at standard prices.",
        4: "Material variances are mostly used in manufacturing."
      },
      why: "Variances come late and are measured in money against cost standards, so they miss quality and give no chance to correct a batch while it runs.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4d-04", o: "d4d", type: "mc", marks: 2, diff: 2,
      stem: "A quality manager plots the weight of each batch on a chart with upper and lower limits, and acts when a point falls outside them. What is this control called?",
      options: [
        "Statistical process control",
        "Management by exception reporting",
        "Total quality management",
        "Zero-based budgeting"
      ],
      answer: 0,
      wrong: {
        1: "Management by exception reports significant variances after the period, not batch readings on a chart.",
        2: "TQM is a wider approach to quality; the chart with limits is a specific technique.",
        3: "Zero-based budgeting is a way of building a budget from nothing."
      },
      why: "Statistical process control plots readings on control charts with limits and triggers action when the process drifts outside them.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4d-05", o: "d4d", type: "num", marks: 2, diff: 1,
      stem: "In a week a line produced 4,800 units, of which 4,560 passed inspection. What was the reject rate? Give your answer as a percentage to one decimal place.",
      answer: { value: 5, dp: 1, unit: "%" },
      steps: [
        "Rejects = 4,800 − 4,560 = 240 units.",
        "Reject rate = 240 ÷ 4,800 x 100 = 5.0%."
      ],
      why: "A reject rate is rejects divided by total output; tracked daily or weekly it is a quick non-financial control on quality.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4d-06", o: "d4d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following reflects the approach of total quality management to controlling production?",
      options: [
        "Inspect every finished unit and scrap the faulty ones",
        "Prevent defects by getting each stage right first time",
        "Leave quality control to a separate inspection department",
        "Accept a fixed level of defects as normal loss"
      ],
      answer: 1,
      wrong: {
        0: "End inspection finds faults after the cost is spent; TQM puts prevention first.",
        2: "TQM makes everyone responsible for quality, not one department.",
        3: "TQM aims at continuous improvement towards zero defects, not a fixed accepted level."
      },
      why: "TQM stresses prevention, right first time and continuous improvement, with every member of staff responsible for quality.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4d-07", o: "d4d", type: "mc", marks: 2, diff: 3,
      stem: "Brisco Ltd's yield variance is adverse every month. Analysis shows the yield is poor only on batches from one new supplier. Which action is best justified?",
      options: [
        "Testing deliveries against an agreed specification",
        "Paying operators a bonus for any higher yield achieved",
        "Lowering the standard yield for every batch",
        "Changing the standard mix of materials"
      ],
      answer: 0,
      wrong: {
        1: "The cause lies in the material, which operators cannot control.",
        2: "Lowering the standard would hide a problem that has a clear cause.",
        3: "The blend is not the cause; the supplier's material is."
      },
      why: "Controls should target the cause found. Poor yield from one supplier's material calls for control of input quality: testing deliveries and agreeing a specification, or changing supplier.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4d-08", o: "d4d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about controlling production processes true or false?",
      rows: [
        "Non-financial measures such as yield % can be reported daily.",
        "Inspecting finished goods is cheaper than preventing defects.",
        "Preventive maintenance can reduce material waste.",
        "Every possible control is worth introducing."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Physical measures are quick to produce. Finding faults at the end costs more than preventing them. Fewer breakdowns mean fewer spoilt batches. Controls have costs and must be justified by benefits.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4d-09", o: "d4d", type: "mc", marks: 2, diff: 2,
      stem: "Operators at Wendle Ltd suggest small changes to how a mixer is loaded, which together cut waste by 3%. Which approach does this show?",
      options: [
        "Standard costing",
        "Benchmarking",
        "Statistical sampling",
        "Kaizen"
      ],
      answer: 3,
      wrong: {
        0: "Standard costing sets targets and measures variances; it does not itself improve the process.",
        1: "Benchmarking compares with others; here staff improve their own method.",
        2: "Sampling is a way of checking output, not of improving the process."
      },
      why: "Kaizen is continuous improvement through many small changes, often suggested by the staff who do the work.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4d-10", o: "d4d", type: "mr", marks: 2, diff: 2,
      stem: "A food maker wants early warning that a recipe change is harming quality. Which TWO measures would give it?",
      options: [
        "Daily reject rate at the end of the line",
        "Taste-panel scores for each production run",
        "The annual fixed overhead budget",
        "The material price variance for the quarter",
        "The labour rate variance for the month"
      ],
      answer: [0, 1],
      wrong: {
        2: "An annual overhead budget says nothing about the quality of output.",
        3: "A price variance concerns what was paid, and it comes late.",
        4: "The rate paid to staff does not show product quality."
      },
      why: "Quick, physical measures of the product itself, such as rejects and taste tests, show a fall in quality long before money variances or customers do.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4d-11", o: "d4d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these statements. 1: Non-financial indicators can show the cause of a yield problem more clearly than a yield variance. 2: Once non-financial indicators are used, variances are no longer needed. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: {
        1: "Statement 2 is wrong: variances still show the money effect, and statement 1 is right.",
        2: "Statement 2 is wrong: the two kinds of measure work together.",
        3: "Statement 1 is right: physical measures sit closer to causes."
      },
      why: "Physical measures such as downtime or rejects point to causes quickly, but managers still need variances to see the financial effect; the two complement each other.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4d-12", o: "d4d", type: "mc", marks: 2, diff: 3,
      stem: "Marlow Ltd makes many short runs of different products, each with its own recipe that changes often. Which is the LEAST suitable way to control its processes?",
      options: [
        "Monthly mix and yield variances against fixed standards",
        "Checks of each run against its own written specification",
        "Tracking rejects and rework by product",
        "Training staff in each product's procedure"
      ],
      answer: 0,
      wrong: {
        1: "Checking each run against its own specification fits short, varied runs well.",
        2: "Rejects and rework by product are simple, quick and useful here.",
        3: "Training in each procedure suits varied, changing work."
      },
      why: "Fixed standards suit long runs of the same recipe. With short runs and changing recipes they soon go out of date, so other controls are more useful.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4d-13", o: "d4d", type: "mc", marks: 2, diff: 2,
      stem: "Which control works by comparing a process's yield and waste with those of the best similar processes elsewhere?",
      options: [
        "Flexible budgeting",
        "Preventive maintenance",
        "Variance investigation",
        "Benchmarking"
      ],
      answer: 3,
      wrong: {
        0: "Flexible budgeting adjusts a budget to actual activity; it compares with the firm's own plan.",
        1: "Preventive maintenance services machines; it is not a comparison.",
        2: "Investigation looks into a firm's own variances against its own standards."
      },
      why: "Benchmarking compares performance with the best of other processes or firms, showing what yield and waste levels can be achieved.",
      rev: ["solve", "fact"]
    },
    // added 2026-11-24: cases (Section A style)
    {
      id: "d4a-17", o: "d4a", type: "num", marks: 2, diff: 2,
      stem: "Brackley Paints Co makes a primer by mixing two materials. The standard mix is 60 kg of X at $4 a kg and 40 kg of Y at $9 a kg, and 100 kg of input should give 80 kg of primer. In May the factory used 2,100 kg of X and 1,900 kg of Y and made 3,100 kg of primer. What is the total material mix variance for May? Give the size of the variance to the nearest $.",
      answer: { value: 1500, dp: 0, unit: "$" },
      steps: [
        "Actual input = 2,100 + 1,900 = 4,000 kg; in the standard mix: X 2,400 kg, Y 1,600 kg.",
        "X: (2,400 - 2,100) x $4 = $1,200 favourable.",
        "Y: (1,600 - 1,900) x $9 = $2,700 adverse.",
        "Mix variance = $2,700 - $1,200 = $1,500 adverse."
      ],
      why: "The mix variance compares the actual input in the standard proportions with the actual mix, at standard prices: more of the dearer Y was used than the standard mix allows.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4a-18", o: "d4a", type: "mc", marks: 2, diff: 2,
      stem: "Tolland Feeds Co blends animal feed from oats and seed. The standard mix is 60 kg of oats at $2.00 a kg and 40 kg of seed at $4.50 a kg, and 100 kg of input should give 75 kg of feed. In the last month 12,000 kg of materials were put into the process and 8,700 kg of feed came out. What is the material yield variance for the month?",
      options: ["$900 adverse", "$1,200 favourable", "$1,600 adverse", "$1,200 adverse"],
      answer: 3,
      wrong: {
        0: "This values the 300 kg shortfall in output at the standard cost of a kg of input ($3) instead of a kg of output ($4).",
        1: "Output was less than expected from the input used, so the variance is adverse.",
        2: "This values the 400 kg of extra input at the cost of a kg of output; extra input is valued at $3 a kg."
      },
      why: "Standard cost per kg of output = ($120 + $180) ÷ 75 = $4. Expected output = 12,000 x 0.75 = 9,000 kg; actual 8,700 kg: 300 kg x $4 = $1,200 adverse.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4b-15", o: "d4b", type: "mc", marks: 2, diff: 2,
      stem: "Dorrington Bakery Co makes pastry from butter, flour and water. To cut costs, the production manager has replaced part of the butter with cheaper vegetable fat, without changing the standard mix used for reporting. The month's report shows a large favourable material mix variance, and the manager has asked for a bonus. Which of the following is the MOST likely wider effect of the change?",
      options: [
        "Complaints rise and sales fall, as the cheaper mix lowers quality",
        "The material price variance for butter becomes adverse",
        "The labour efficiency variance is bound to be favourable",
        "The yield variance is bound to be favourable as well"
      ],
      answer: 0,
      wrong: {
        1: "The price paid per kg of butter has not changed; less butter is used, which shows in the mix variance.",
        2: "Nothing in the change makes labour faster; a new mix can even slow work down.",
        3: "Mix and yield variances can move in opposite directions; a cheaper mix often gives a lower yield."
      },
      why: "A cheaper mix gives a favourable mix variance but may harm quality, so complaints and lost sales are the likely cost; variances should be read with quality measures.",
      rev: ["solve", "fact"]
    },
    {
      id: "d4c-14", o: "d4c", type: "mc", marks: 2, diff: 2,
      stem: "Graylands Chemicals Co's report for June shows a total material usage variance of $4,200 adverse for its main process. The process uses three materials, and the material mix variance for June is $1,300 favourable. The plant manager wants to know how much of the usage variance came from losses in the process. What is the material yield variance for June?",
      options: ["$5,500 adverse", "$2,900 adverse", "$5,500 favourable", "$2,900 favourable"],
      answer: 0,
      wrong: {
        1: "This subtracts the sizes, ignoring that the mix variance is favourable and the usage variance adverse.",
        2: "The yield variance must be adverse to give an adverse usage variance with a favourable mix variance.",
        3: "Both the size and the direction are wrong: usage = mix + yield, so yield = $4,200 A + $1,300 = $5,500 A."
      },
      why: "Usage variance = mix variance + yield variance. $4,200 adverse = $1,300 favourable + yield, so yield = $5,500 adverse.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: [
    {
      id: "mtq-d4-01", area: "d", o: ["d4a", "d4b", "d4c"],
      scenario: "Corrin Ltd makes an animal feed by blending three ingredients. The standard batch is shown below. In September the buyer could not get enough Protein, so the production manager, Tobias, used more Grain and less Protein than the recipe sets. In the month 13,000 kg of Grain, 5,000 kg of Protein and 2,000 kg of Mineral were used, and 17,280 kg of feed was produced. Two farm customers complained that their animals' growth had slowed.",
      table: { caption: "Corrin Ltd: standard batch (100 kg of input gives 90 kg of feed)", head: ["Ingredient", "Standard kg", "Standard price per kg"], rows: [["Grain", 60, "$1.50"], ["Protein", 30, "$4.00"], ["Mineral", 10, "$6.00"]] },
      items: [
        {
          id: "mtq-d4-01-1", type: "num", marks: 2, diff: 2,
          stem: "What is the total material mix variance for September? Give the size of the variance to the nearest $.",
          answer: { value: 2500, dp: 0, unit: "$" },
          steps: [
            "Total actual input = 13,000 + 5,000 + 2,000 = 20,000 kg.",
            "In standard mix: Grain 12,000, Protein 6,000, Mineral 2,000 kg.",
            "Grain: (12,000 − 13,000) x $1.50 = $1,500 (A).",
            "Protein: (6,000 − 5,000) x $4 = $4,000 (F).",
            "Mineral: (2,000 − 2,000) x $6 = nil.",
            "Total = $4,000 − $1,500 = $2,500 (F)."
          ],
          why: "The mix variance values the difference between actual input in the standard mix and the actual mix at standard prices. Swapping dearer Protein for cheaper Grain makes it favourable.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d4-01-2", type: "mc", marks: 2, diff: 2,
          stem: "What is the material yield variance for September?",
          options: ["$1,944 (A)", "$2,160 (A)", "$2,160 (F)", "$2,400 (A)"],
          answer: 1,
          wrong: {
            0: "This values the 720 kg shortfall at the standard cost per kg of input ($2.70), not of output.",
            2: "Output was below the 18,000 kg standard, so the variance is adverse.",
            3: "This values the 800 kg of extra input at the cost per kg of output; a shortfall of output takes the output cost."
          },
          why: "Standard output from 20,000 kg = 18,000 kg; actual 17,280 kg, 720 kg short. Standard cost per kg of feed = $270 ÷ 90 = $3: 720 x $3 = $2,160 (A).",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d4-01-3", type: "match", marks: 2, diff: 2,
          stem: "Is each of the following true or false for Corrin's September results?",
          rows: [
            "The material usage variance is favourable.",
            "The usage variance equals the mix variance plus the yield variance.",
            "The mix variance is valued at the prices actually paid.",
            "The shortage of Protein arose from supply, not from a decision by Tobias."
          ],
          cols: ["True", "False"],
          answer: [0, 0, 1, 0],
          why: "Usage = mix $2,500 (F) + yield $2,160 (A) = $340 (F), all at standard prices. Mix uses standard prices, not those paid. The shortage came from supply, not from Tobias.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d4-01-4", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO further effects of the change in mix are most likely?",
          options: [
            "Lost orders from the farm customers who complained",
            "Higher discounts or credits given to customers",
            "A favourable material price variance on Protein",
            "A lower fixed overhead absorption rate",
            "A favourable sales volume variance"
          ],
          answer: [0, 1],
          wrong: {
            2: "Using less Protein does not change the price paid per kg; a shortage tends to raise it.",
            3: "The absorption rate is set from budgeted overhead and activity, not from the recipe.",
            4: "Poorer feed and complaints are more likely to cut sales volume."
          },
          why: "Lower quality feed that slows animals' growth is likely to cost orders and lead to discounts or credits for unhappy customers.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d4-01-5", type: "mc", marks: 2, diff: 3,
          stem: "Protein will be short for at least a year, and Corrin will keep the new mix. What should it do about the standard?",
          options: [
            "Keep the standard mix and report the variances as before",
            "Revise the standard mix and yield to the new recipe",
            "Drop mix and yield variances and report usage only",
            "Revise the standard prices but keep the standard mix"
          ],
          answer: 1,
          wrong: {
            0: "Variances against an outdated recipe would repeat the planned change every month and hide real performance.",
            2: "The split still helps control, once measured against a realistic standard.",
            3: "The change is in the recipe, so it is the mix and yield that need revising."
          },
          why: "A long-lasting change outside management's control is a reason to revise the standard, so that variances again measure operating performance against what can be achieved.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    },
    {
      id: "mtq-d4-02", area: "d", o: ["d4a", "d4b", "d4c", "d4d"],
      scenario: "Kelderby Foods Co makes a beef soup for supermarkets in a continuous process. The standard input for a batch is 50 litres of stock at $1.20 a litre, 30 kg of vegetables at $2.00 a kg and 20 kg of beef at $6.00 a kg. A standard batch of 100 units of input (litres and kg are treated as equal units) should give 80 litres of soup, losses arising from evaporation and trimming. In June, to cut costs, the production manager, Rhodri, reduced the beef in each batch and added more stock and vegetables, without changing the standard. Rhodri is paid a bonus when the total material cost variance is favourable. During June the process used the inputs below and produced 15,600 litres of soup. Prices paid for all three materials were equal to standard. At the end of June one supermarket complained that the soup was 'thin and watery', and the quality team found that more batches than usual had to be reworked. The finance director has asked for an analysis of June's material variances before the bonus is paid.",
      table: { caption: "Kelderby Foods Co: inputs used in June", head: ["Material", "Standard mix per batch", "Standard price", "Actual input in June"], rows: [["Stock", "50 litres", "$1.20 a litre", "10,400 litres"], ["Vegetables", "30 kg", "$2.00 a kg", "6,600 kg"], ["Beef", "20 kg", "$6.00 a kg", "3,000 kg"], ["Total", "100 units", "", "20,000 units"]] },
      items: [
        {
          id: "mtq-d4-02-1", type: "num", marks: 2, diff: 2,
          stem: "What is the total material mix variance for June? Give the size of the variance to the nearest $.",
          answer: { value: 4320, dp: 0, unit: "$" },
          steps: [
            "Actual input of 20,000 units in the standard mix: stock 10,000, vegetables 6,000, beef 4,000.",
            "Stock: (10,000 - 10,400) x $1.20 = $480 adverse.",
            "Vegetables: (6,000 - 6,600) x $2.00 = $1,200 adverse.",
            "Beef: (4,000 - 3,000) x $6.00 = $6,000 favourable.",
            "Mix variance = $6,000 - $480 - $1,200 = $4,320 favourable."
          ],
          why: "Using 1,000 kg less of the dearest input than the standard mix allows saves more than the extra stock and vegetables cost, so the mix variance is favourable.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d4-02-2", type: "mc", marks: 2, diff: 2,
          stem: "What is the material yield variance for June?",
          options: ["$960 adverse", "$1,200 favourable", "$1,200 adverse", "$3,120 favourable"],
          answer: 2,
          wrong: {
            0: "This values the 400-litre shortfall at the standard cost of a unit of input ($2.40) instead of a litre of output ($3.00).",
            1: "Output was below the 16,000 litres expected from the input, so the variance is adverse.",
            3: "This is the total usage variance, which also contains the mix variance."
          },
          why: "Standard cost per litre of output = $240 ÷ 80 = $3.00. Expected output = 20,000 x 0.8 = 16,000 litres; actual 15,600: 400 x $3.00 = $1,200 adverse.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d4-02-3", type: "mc", marks: 2, diff: 2,
          stem: "What is the total material usage variance for June?",
          options: ["$4,320 favourable", "$3,120 adverse", "$5,520 favourable", "$3,120 favourable"],
          answer: 3,
          wrong: {
            0: "This is the mix variance only; the adverse yield variance must be included.",
            1: "The size is right, but the inputs used cost less at standard prices than the standard allows for this output: favourable.",
            2: "This treats the yield variance as favourable; output fell short, so it is adverse."
          },
          why: "Standard input for 15,600 litres = 19,500 units: stock 9,750, vegetables 5,850, beef 3,900. Stock $780 A + vegetables $1,500 A + beef $5,400 F = $3,120 F, the mix variance plus the yield variance.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d4-02-4", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Kelderby's June variances true or false?",
          rows: [
            "The favourable mix variance arises because less beef, the dearest input, was used than the standard mix allows.",
            "The adverse yield variance may be linked to the change in mix, for example through reworked batches.",
            "A favourable mix variance shows that the quality of the soup has improved.",
            "The yield variance compares the actual input with that same input in the standard mix, at standard prices."
          ],
          cols: ["True", "False"],
          answer: [0, 0, 1, 1],
          why: "Less beef than standard explains the favourable mix; a cheaper mix often lowers yield and quality. A favourable mix says nothing good about quality, and comparing actual input with the standard mix of that input is the mix variance; the yield variance compares the output achieved with the output expected from the input.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d4-02-5", type: "mc", marks: 2, diff: 3,
          stem: "Which action would BEST help Kelderby control the process without encouraging Rhodri to cut quality?",
          options: [
            "Report quality measures, such as complaints and rework, beside the variances",
            "Pay Rhodri's bonus on the favourable mix variance alone",
            "Change the standard mix each month to the mix actually used",
            "Stop reporting the yield variance, as losses cannot be controlled"
          ],
          answer: 0,
          wrong: {
            1: "Rewarding the mix variance alone encourages more use of cheap inputs, the cause of the complaints.",
            2: "A standard that follows actual use hides every change in mix, so nothing would be controlled.",
            3: "Losses partly depend on the mix and the process, so the yield variance is useful information."
          },
          why: "Variances measure cost, not quality. Setting complaints, rework and customer tests beside them shows when a cheaper mix harms the product.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ],
  cr: [
    {
      id: "cr-d4-01", area: "d", o: ["d4a", "d4b", "d4c", "d4d"],
      scenario: "Quillfern Co makes an exterior masonry paint, sold mainly to builders' merchants under the Quillfern brand, which is known for covering well in one coat. The paint is made in batches by blending three ingredients that can partly be substituted for each other: a filler, a pigment and a resin. The standard cost card for a batch is shown in the first table; 100 litres of input should give 90 litres of paint, because some is lost in normal mixing and filtering.\n\nIn October a new production manager, Dario, joined. His bonus is 10% of any favourable total of the material variances each month. He changed the blend to use more filler and less resin than the recipe sets, saying the paint was 'just as good'. The purchasing manager, Hana, buys all three ingredients and is judged on the price variances; the price of filler rose in October because Quillfern had to buy extra quantities at short notice.\n\nOctober's actual figures are in the second table. In the same month the quality team found that the paint's thickness was below specification on 14 of the 40 batches tested, the customer service team logged 38 complaints that the paint needed a second coat (against about 5 in a normal month), and one large merchant asked for a 4% discount on its next order before it would buy again. The finance director wants to understand the material variances and to decide whether the new blend should be kept. At present the only production report she receives is the monthly variance statement, issued about ten days after each month ends.",
      table: {
        caption: "Quillfern Co: standard batch (100 litres of input give 90 litres of paint) and actual results for October",
        head: ["Ingredient", "Standard litres per batch", "Standard price per litre", "Actual litres used", "Actual cost"],
        rows: [
          ["Filler", 50, "$1.20", "58,000", "$72,500"],
          ["Pigment", 30, "$4.00", "27,500", "$112,750"],
          ["Resin", 20, "$9.00", "14,500", "$127,600"],
          ["Total", 100, "", "100,000", "$312,850"],
          ["Paint produced in October", "", "", "85,500 litres", ""]
        ]
      },
      items: [
        {
          id: "cr-d4-01-1", type: "fill", marks: 4, diff: 1, unit: "$",
          stem: "Calculate the material price variance for each ingredient for October, and state whether each is favourable or adverse.",
          lines: [
            { t: "Filler: price variance", gap: { value: 2900, dp: 0 } },
            { t: "Filler: favourable or adverse", gap: { choose: ["Favourable", "Adverse"], answer: 1 } },
            { t: "Pigment: price variance", gap: { value: 2750, dp: 0 } },
            { t: "Pigment: favourable or adverse", gap: { choose: ["Favourable", "Adverse"], answer: 1 } },
            { t: "Resin: price variance", gap: { value: 2900, dp: 0 } },
            { t: "Resin: favourable or adverse", gap: { choose: ["Favourable", "Adverse"], answer: 0 } }
          ],
          steps: [
            "Filler: standard cost of actual litres = 58,000 x $1.20 = $69,600; actual $72,500; variance $2,900 (A).",
            "Pigment: 27,500 x $4.00 = $110,000; actual $112,750; variance $2,750 (A).",
            "Resin: 14,500 x $9.00 = $130,500; actual $127,600; variance $2,900 (F).",
            "Total price variance = $2,900 + $2,750 − $2,900 = $2,750 (A)."
          ],
          why: "The price variance compares what the actual quantity should have cost at standard prices with what it did cost.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-d4-01-2", type: "fill", marks: 6, diff: 2, unit: "$",
          stem: "Calculate the following for October: the standard output from the actual input, the standard cost of a litre of paint, and the total material mix and material yield variances, stating whether each variance is favourable or adverse.",
          lines: [
            { t: "Standard output from the actual input (litres)", gap: { value: 90000, dp: 0 } },
            { t: "Standard cost per litre of paint produced ($, two decimal places)", gap: { value: 4, dp: 2 } },
            { t: "Total material mix variance", gap: { value: 49900, dp: 0 } },
            { t: "Mix variance: favourable or adverse", gap: { choose: ["Favourable", "Adverse"], answer: 0 } },
            { t: "Material yield variance", gap: { value: 18000, dp: 0 } },
            { t: "Yield variance: favourable or adverse", gap: { choose: ["Favourable", "Adverse"], answer: 1 } }
          ],
          steps: [
            "Total actual input = 58,000 + 27,500 + 14,500 = 100,000 litres; standard output = 100,000 x 90% = 90,000 litres.",
            "Standard cost of a batch = 50 x $1.20 + 30 x $4.00 + 20 x $9.00 = $60 + $120 + $180 = $360; per litre of paint = $360 ÷ 90 = $4.00.",
            "Actual input in standard mix: filler 50,000, pigment 30,000, resin 20,000 litres.",
            "Mix: filler (50,000 − 58,000) x $1.20 = $9,600 (A); pigment (30,000 − 27,500) x $4 = $10,000 (F); resin (20,000 − 14,500) x $9 = $49,500 (F); total $49,900 (F).",
            "Yield: (85,500 − 90,000) x $4.00 = $18,000 (A).",
            "Check: standard cost of the actual output = 85,500 x $4 = $342,000; actual quantities at standard prices = $69,600 + $110,000 + $130,500 = $310,100; usage = $31,900 (F) = mix $49,900 (F) + yield $18,000 (A)."
          ],
          why: "The mix variance compares the actual input in the standard mix with the actual mix at standard prices; the yield variance values the output shortfall against the standard yield at the standard cost per litre of output.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-d4-01-3", type: "write", marks: 5, diff: 2,
          stem: "Explain what the material mix and yield variances for October show, and discuss the likely causes of each, including whether Dario and Hana should be held responsible for them.",
          guide: [
            { p: "The favourable mix variance ($49,900) shows the blend used cost less at standard prices than the standard blend: more cheap filler ($1.20) and much less resin ($9.00), the dearest ingredient.", m: 1 },
            { p: "The cause of the mix variance is Dario's deliberate decision to change the recipe, so it is controllable by him and he is responsible for it.", m: 1 },
            { p: "The adverse yield variance ($18,000) shows that 4,500 fewer litres of paint (85,500 against 90,000) came from the input than the standard expects.", m: 1 },
            { p: "The likely cause of the poor yield is the new blend itself: more filler and less resin gives a mix that loses more in mixing and filtering, so yield is also Dario's responsibility.", m: 1 },
            { p: "Other possible causes of poor yield should be checked: quality of the filler bought at short notice, machine problems or operator error under a new manager.", m: 1 },
            { p: "The two variances are linked: the mix change saved $49,900 but lost $18,000 of output, a net favourable usage variance of $31,900, which on its own overstates the benefit.", m: 1 },
            { p: "Hana's adverse price variance on filler partly results from Dario's decision, as buying more filler at short notice raised its price; the cause lies in production, so she should not be blamed for it in full.", m: 1 },
            { p: "The favourable resin price variance ($2,900) is Hana's and needs its own explanation, such as a supplier discount or a fall in the market price; it is not an obvious result of the mix change.", m: 1 },
            { p: "The quality results support the blend as the cause of the poor yield: 14 of the 40 batches tested (35%) were below the thickness specification in the same month.", m: 1 },
            { p: "Dario's bonus of 10% of the net favourable material variances (about $2,915 on $29,150) gives him a reason to favour a cheap mix, so his explanation that the paint is 'just as good' should be tested, not accepted.", m: 1 }
          ],
          model: "The mix variance of $49,900 favourable shows that, valued at standard prices, the blend Dario used cost far less than the standard blend. He used 8,000 litres more filler than the standard mix of the 100,000 litres used, at $1.20 a litre, and 5,500 litres less resin, the dearest ingredient at $9.00. The cause is his deliberate change of recipe, so this variance is within his control and he is responsible for it.\n\nThe yield variance of $18,000 adverse shows that the 100,000 litres put into the process gave only 85,500 litres of paint, 4,500 litres less than the 90,000 litres the standard yield expects. The most likely cause is the new blend itself: with more filler and less resin, more is lost in mixing and filtering. Other causes should be checked, such as the quality of the filler bought at short notice, machine faults or operator errors under a new manager. If the blend is the cause, the yield variance is also Dario's responsibility.\n\nThe two variances must be read together: the saving on the blend is partly lost in output, leaving a net favourable usage variance of $31,900, which itself ignores the quality costs. Hana's adverse filler price variance of $2,900 arose partly because extra filler had to be bought at short notice because of Dario's change, so she should not carry the full blame for it.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-d4-01-4", type: "write", marks: 5, diff: 3,
          stem: "Discuss whether Quillfern Co should keep the new blend, considering the trade-off between cost and quality and the way Dario's performance is measured, and suggest other ways Quillfern could control its production process.",
          guide: [
            { p: "On the material figures alone the new blend looks good: a net favourable usage variance of $31,900 and a favourable total material variance (about $29,150 after price variances).", m: 1 },
            { p: "But quality has fallen: 14 of 40 tested batches (35%) were below the thickness specification, so the paint does not meet its own standard.", m: 1 },
            { p: "Customer complaints rose from about 5 to 38 a month, all about needing a second coat, which strikes at the brand's selling point of one-coat cover.", m: 1 },
            { p: "A large merchant wants a 4% discount: lower prices, lost orders and harm to the brand could soon outweigh the material saving, and these costs appear later and in sales variances, not in October's material variances.", m: 1 },
            { p: "Conclusion: the old blend should be restored (or the new one tested properly) unless the saving survives once quality, sales and reputation costs are counted.", m: 1 },
            { p: "Dario's bonus on material variances alone encourages cheap mixes whatever the quality; it should include quality measures such as yield %, batches within specification and complaints, or be based on overall contribution.", m: 1 },
            { p: "Recipe changes should need approval after trials, with the quality team signing off before a new blend is used.", m: 1 },
            { p: "Non-financial measures reported daily (thickness tests per batch, yield %, rejects) would show problems sooner than monthly variances.", m: 1 },
            { p: "Statistical process control charts on thickness, or real-time monitoring of the blend, would stop poor batches before they are finished; TQM ideas such as right first time and quality circles support this.", m: 1 },
            { p: "Each batch could be tested and released only when it meets the specification, with supplier quality checks on ingredients bought at short notice and preventive maintenance of mixers and filters.", m: 1 },
            { p: "If trials find a cheaper blend that meets the specification, the standard mix and yield should be revised to it, so that later variances measure performance fairly.", m: 1 }
          ],
          model: "On the material figures alone, the new blend looks a success: mix and yield together give a favourable usage variance of $31,900, and even after the adverse price variances the total material variance is about $29,150 favourable. But the quality figures tell a different story. Fourteen of the 40 batches tested, 35%, were below the thickness specification, complaints rose from about 5 to 38 in the month, all about needing a second coat, and one large merchant wants a 4% discount before it will buy again. Quillfern's brand rests on one-coat cover, so the cheaper blend attacks the very thing customers pay for. The costs of lower prices, lost orders and a weaker brand will appear later, in sales variances and lost customers, not in October's material variances, and could easily exceed the saving. Unless trials show a blend that saves cost and still meets the specification, Quillfern should return to the standard blend.\n\nThe problem is partly caused by how Dario is measured. A bonus on material variances alone rewards a cheaper mix whatever it does to quality. His targets should include quality measures, such as yield %, the share of batches within specification and complaints, or be based on the product's overall contribution. Recipe changes should need approval after a trial, with the quality team's sign-off, and if a cheaper blend does pass its trials the standard should be revised to it.\n\nQuillfern could also control the process more directly: thickness tests on every batch reported daily, yield and reject rates tracked by shift, statistical process control charts that flag a batch outside its limits, and TQM practices such as right first time and quality circles, so problems are caught on the line rather than a month later by customers.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ]
};
