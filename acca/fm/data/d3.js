// ACCA FM part D3: Risk and uncertainty in investment appraisal. Original content (see acca/tools/FORMAT.md).
(window.ACCA_FM_DATA = window.ACCA_FM_DATA || {}).d3 = {
  lessons: {
    d3a: {
      cap: "Risk or uncertainty",
      tldr: "Risk can be measured with probabilities; uncertainty cannot. Both grow with a project's life, and each has its own tools.",
      icon: "warning",
      points: [
        { h: "Risk", t: "**Risk** exists when the possible outcomes of a project can be listed and given **probabilities**, usually from experience of similar projects. Risk can be measured, for example by an expected value or a standard deviation." },
        { h: "Uncertainty", t: "**Uncertainty** exists when the outcomes, or their probabilities, cannot be estimated reliably: a first product of its kind, a new market, an untried technology. It can be explored but not measured." },
        { h: "Longer lives", t: "The further ahead a cash flow lies, the less reliable its forecast: prices, costs, demand, technology and competitors all change. So **risk and uncertainty grow with the life of a project**." },
        { h: "Matching the tools", t: "Probability analysis and simulation measure **risk**, because they need probabilities. Sensitivity analysis explores **uncertainty**, because it needs none. Adjusted payback and a higher discount rate are rougher allowances for both." },
        { h: "Both directions", t: "Risk is not only the chance of loss: actual cash flows may turn out better or worse than forecast. Appraisal shows how wide the range is, so the decision does not rest on one figure." },
        { h: "Attitude to risk", t: "Most investors are **risk-averse**: they want a higher return for bearing more risk. A riskier project therefore needs a higher expected return, or a higher discount rate, before it is accepted." }
      ],
      visual: {
        kind: "compare", title: "Risk and uncertainty",
        cols: ["Risk", "Uncertainty"],
        rows: [
          { h: "Probabilities", cells: ["Can be assigned", "Cannot be assigned reliably"] },
          { h: "Based on", cells: ["Past data from similar projects", "Judgement, with nothing similar before"] },
          { h: "Measured?", cells: ["Yes: expected value, standard deviation", "No: explored instead"] },
          { h: "Main tools", cells: ["Probability analysis, simulation", "Sensitivity analysis"] },
          { h: "Example", cells: ["Opening one more shop of a chain", "Selling a first-of-its-kind product"] }
        ]
      },
      terms: [
        { t: "Risk", d: "A situation in which the possible outcomes can be identified and given probabilities, so the variability can be measured." },
        { t: "Uncertainty", d: "A situation in which the possible outcomes, or their probabilities, cannot be estimated reliably." },
        { t: "Risk-averse investor", d: "An investor who wants a higher expected return in exchange for bearing more risk." }
      ],
      example: {
        scenario: "Vexmoral Co is appraising two projects. Project 1 opens a 31st branch of its chain of garden centres; 30 branches have opened before, with records of their first five years. Project 2 develops a home robot for weeding, a product nobody has sold before. Each would last 8 years.",
        steps: [
          "Project 1: results of 30 earlier branches give a basis for probabilities, so its variability is risk and can be measured with expected values.",
          "Project 2: no past data exists for demand or costs, so probabilities would be guesses: its variability is mainly uncertainty.",
          "Both have 8-year lives, so the later years' forecasts are less reliable than the early ones for each project.",
          "Tools: probability analysis suits Project 1; sensitivity analysis suits Project 2, to find the estimates its NPV depends on most."
        ],
        answer: "Project 1 carries risk, Project 2 mainly uncertainty; Vexmoral should use probabilities for the first and sensitivity analysis for the second, and treat late-year forecasts of both with care."
      },
      traps: [
        { wrong: "Risk and uncertainty mean the same thing.", right: "Risk has measurable probabilities; uncertainty does not." },
        { wrong: "A long life only lowers the discount factors.", right: "It also makes forecasts less reliable, so risk and uncertainty rise." },
        { wrong: "Risk means only the chance of a loss.", right: "Outcomes can be better or worse than forecast; risk is the spread." },
        { wrong: "Discounting at the cost of capital removes risk.", right: "Discounting allows for time; risk still has to be analysed." }
      ],
      check: {
        q: "Ten years of records show that a product's demand is high in 30% of years. Is the variability in demand risk or uncertainty?",
        options: ["Risk", "Uncertainty", "Neither"],
        answer: 0,
        why: "Past records give a probability, so the variability can be measured: that is risk."
      }
    },
    d3b: {
      cap: "Sensitivity analysis",
      tldr: "Sensitivity is the % change in one estimate that wipes out the NPV: NPV ÷ PV of the cash flows that estimate drives.",
      icon: "search",
      points: [
        { h: "The question it asks", t: "**Sensitivity analysis** asks how far one estimate can move, with the others unchanged, before the NPV falls to nil and the decision changes. The smaller that change, the more **sensitive** the project is to the estimate." },
        { h: "The formula", t: "**Sensitivity = NPV ÷ PV of the cash flows affected by the variable x 100%.** It is the percentage by which those cash flows can worsen before the NPV is nil." },
        { h: "Which PV to use", t: "Sales volume: PV of **contribution**. Selling price: PV of **sales revenue**. Variable cost: PV of variable costs. Fixed costs: PV of fixed costs. Initial investment: the investment itself." },
        { h: "The discount rate", t: "Sensitivity to the cost of capital uses the **IRR**: (IRR - cost of capital) ÷ cost of capital x 100%. It shows how far the rate can rise before the NPV is nil." },
        { h: "Project life", t: "To find how long the project must last, work out the annuity factor needed (investment ÷ annual net cash flow) and find the shortest life in the tables that reaches it." },
        { h: "Critical variables", t: "The variable with the **lowest** sensitivity is the most critical. Managers can check its forecast again, watch it closely once the project runs, or seek a contract that fixes it." },
        { h: "Limits", t: "Only **one variable changes at a time**, though in practice several move together. It gives no **probabilities**, so it cannot say how likely a change is, and it gives no rule for accepting or rejecting." }
      ],
      visual: {
        kind: "flow", title: "Working out a sensitivity",
        steps: [
          { h: "Base-case NPV", t: "Work out the NPV with the expected estimates" },
          { h: "Pick a variable", t: "For example sales volume or selling price" },
          { h: "PV it drives", t: "PV of the cash flows that variable affects" },
          { h: "Divide", t: "NPV ÷ that PV x 100%" },
          { h: "Rank", t: "The lowest percentage is the most critical variable" }
        ]
      },
      terms: [
        { t: "Sensitivity analysis", d: "A method that measures how far one estimate in an appraisal can change, others held constant, before the decision changes." },
        { t: "Critical variable", d: "The estimate whose smallest change would make the NPV nil: the one with the lowest sensitivity." },
        { t: "Break-even value", d: "The value of an estimate, such as price or volume, at which a project's NPV is exactly nil." }
      ],
      example: {
        scenario: "Plindor Co can invest $200,000 now in a 4-year project with no scrap value. It expects to sell 12,000 units a year at $20, with a variable cost of $12 a unit and fixed cash costs of $20,000 a year. The cost of capital is 10% (4-year annuity factor 3.170).",
        steps: [
          "Contribution = 12,000 x ($20 - $12) = $96,000 a year; net cash flow = $96,000 - $20,000 = $76,000.",
          "NPV = $76,000 x 3.170 - $200,000 = $240,920 - $200,000 = $40,920.",
          "Sales volume: PV of contribution = $96,000 x 3.170 = $304,320; sensitivity = $40,920 ÷ $304,320 = 13.4%.",
          "Selling price: PV of revenue = $240,000 x 3.170 = $760,800; sensitivity = $40,920 ÷ $760,800 = 5.4%.",
          "Initial investment: sensitivity = $40,920 ÷ $200,000 = 20.5%.",
          "The selling price has the lowest sensitivity, so it is the critical variable."
        ],
        answer: "The NPV of $40,920 would vanish if the price were 5.4% lower than forecast, so Plindor should test its price forecast hardest."
      },
      traps: [
        { wrong: "Divide the NPV by the variable's own value.", right: "Divide by the PV of the cash flows the variable drives." },
        { wrong: "Volume sensitivity uses the PV of revenue.", right: "It uses the PV of contribution: lost units also save variable cost." },
        { wrong: "The highest percentage is the most critical.", right: "The lowest percentage is: the smallest change kills the NPV." },
        { wrong: "Sensitivity shows how likely a change is.", right: "It uses no probabilities; judgement must add that." }
      ],
      check: {
        q: "A project's sensitivities are: selling price 4%, sales volume 11%, initial investment 18%. Which is the critical variable?",
        options: ["Selling price", "Sales volume", "Initial investment"],
        answer: 0,
        why: "The lowest sensitivity marks the critical variable: a 4% fall in price would make the NPV nil."
      }
    },
    d3c: {
      cap: "Probability analysis",
      tldr: "Weight each outcome by its probability to get an expected NPV, then look at the spread, the worst case and the chance of a loss.",
      icon: "chart",
      points: [
        { h: "Expected value", t: "**Expected value (EV) = the sum of each outcome x its probability.** The probabilities must add up to 1. The **expected NPV** is the probability-weighted average of the possible NPVs." },
        { h: "Two routes", t: "Either work out an NPV for each outcome and weight them, or weight each year's cash flows first and discount the expected cash flows. Both give the same expected NPV." },
        { h: "Joint probabilities", t: "When two years' results are **independent**, the probability of a pair = probability in year 1 x probability in year 2. When year 2 depends on year 1, multiply by the **conditional** probability instead." },
        { h: "Beyond the average", t: "Look also at the **probability of a negative NPV**, the **worst outcome** and its chance, and the spread. A positive expected NPV can still carry a large chance of a loss." },
        { h: "Spread", t: "The spread of possible NPVs can be measured by their **standard deviation**: the higher it is, the riskier the project. Two projects with the same expected NPV can differ greatly in risk." },
        { h: "Limits", t: "The EV is a **long-run average**: for a one-off project it may not be a possible result at all. Probabilities are often **subjective**, and the EV ignores the decision maker's attitude to risk." },
        { h: "When it fits", t: "Expected values suit decisions **repeated many times**, such as many small similar projects, where good and bad results average out. For one large project, the spread matters as much as the average." }
      ],
      visual: {
        kind: "chart", type: "bar", title: "Possible NPVs of one project",
        x: "NPV", y: "Probability",
        series: [{ label: "Probability", points: [["-$50,000", 0.2], ["$20,000", 0.5], ["$90,000", 0.3]] }],
        note: "Expected NPV = -$10,000 + $10,000 + $27,000 = $27,000, yet there is a 20% chance of losing $50,000."
      },
      terms: [
        { t: "Expected value", d: "The average of the possible outcomes, each weighted by its probability." },
        { t: "Joint probability", d: "The probability that two or more outcomes happen together, found by multiplying their probabilities." },
        { t: "Standard deviation", d: "A measure of how widely the possible outcomes are spread around the expected value." }
      ],
      example: {
        scenario: "Oxbrinde Co would invest $90,000 now. Year 1 cash inflow will be $50,000 or $70,000 (probability 0.5 each); year 2 cash inflow, independent of year 1, will be $40,000 (0.4) or $60,000 (0.6). The cost of capital is 10% (factors 0.909 and 0.826).",
        steps: [
          "Expected year 1 inflow = 0.5 x $50,000 + 0.5 x $70,000 = $60,000.",
          "Expected year 2 inflow = 0.4 x $40,000 + 0.6 x $60,000 = $52,000.",
          "Expected NPV = $60,000 x 0.909 + $52,000 x 0.826 - $90,000 = $54,540 + $42,952 - $90,000 = $7,492.",
          "Worst pair ($50,000 then $40,000): NPV = $45,450 + $33,040 - $90,000 = -$11,510.",
          "Its joint probability = 0.5 x 0.4 = 0.2; every other pair gives a positive NPV.",
          "So the probability of a negative NPV is 20%."
        ],
        answer: "The expected NPV is $7,492, but there is a 1 in 5 chance of a loss of $11,510: Oxbrinde's decision depends on its attitude to that risk."
      },
      traps: [
        { wrong: "The expected NPV is the most likely result.", right: "It is a weighted average and may not be a possible result." },
        { wrong: "Add the probabilities of two years' results.", right: "Multiply them to get a joint probability." },
        { wrong: "A positive expected NPV means no chance of a loss.", right: "Check the probability of a negative NPV separately." },
        { wrong: "Probabilities in appraisal are facts.", right: "They are often subjective estimates." }
      ],
      check: {
        q: "A project's NPV will be $10,000 (probability 0.4) or $30,000 (probability 0.6). What is the expected NPV?",
        options: ["$20,000", "$22,000", "$24,000"],
        answer: 1,
        why: "EV = 0.4 x $10,000 + 0.6 x $30,000 = $4,000 + $18,000 = $22,000."
      }
    },
    d3d: {
      cap: "Other risk methods",
      tldr: "Simulation builds a spread of NPVs from random draws; adjusted payback and risk-adjusted rates are simpler, rougher allowances for risk.",
      icon: "cycle",
      points: [
        { h: "Simulation", t: "**Simulation** (the Monte Carlo method) gives each uncertain variable a probability distribution, assigns **random numbers** in proportion to the probabilities, and works out an NPV for each set of random draws." },
        { h: "Many runs", t: "Repeated hundreds of times by computer, it gives a **distribution of NPVs**: the average NPV, the spread and the probability of a negative NPV. It can also model variables that move together." },
        { h: "Limits of simulation", t: "It needs much data and a model; the probabilities may still be guesses; and it gives **no decision rule**: managers must still judge whether the spread of results is acceptable." },
        { h: "Adjusted payback", t: "For a riskier project, set a **shorter target** payback, or work payback on discounted cash flows (**discounted payback**), so that later, less certain cash flows count for less." },
        { h: "Limits of payback", t: "Payback, even discounted, **ignores cash flows after the payback point**, and its target is set by judgement. It measures how quickly cash returns, not how much value is added." },
        { h: "Risk-adjusted rate", t: "A **risk premium** is added to the discount rate for a riskier project: for example a cost of capital of 10% plus 4% for an unfamiliar market. A higher rate cuts the PV of later cash flows most." },
        { h: "Limits of the rate", t: "The premium is usually **subjective**, and one higher rate assumes risk grows steadily with time. The CAPM gives a more objective project rate when a similar company's beta is available." }
      ],
      visual: {
        kind: "compare", title: "Three ways to allow for risk",
        cols: ["How it works", "Main weakness"],
        rows: [
          { h: "Simulation", cells: ["Random draws build an NPV distribution", "Needs much data; no decision rule"] },
          { h: "Adjusted payback", cells: ["Shorter target or discounted cash flows", "Ignores cash flows after payback"] },
          { h: "Risk-adjusted rate", cells: ["Premium added to the discount rate", "Premium is chosen by judgement"] }
        ]
      },
      terms: [
        { t: "Simulation", d: "A method that uses random numbers to draw values for many variables at once, repeated many times, to build a distribution of possible NPVs." },
        { t: "Discounted payback period", d: "The time a project takes for its discounted cash inflows to repay the initial investment." },
        { t: "Risk-adjusted discount rate", d: "A discount rate raised above the normal cost of capital by a premium for a project's extra risk." },
        { t: "Risk premium", d: "The extra return investors want, above a safer rate, for bearing extra risk." }
      ],
      example: {
        scenario: "Quazmerel Co would invest $120,000 in a project with cash inflows of $50,000, $50,000, $40,000 and $30,000 in years 1 to 4. Its usual cost of capital is 9%, but it adds a 3% premium for this riskier project, so it uses 12% (factors 0.893, 0.797, 0.712, 0.636).",
        steps: [
          "Simple payback: $50,000 + $50,000 = $100,000 by year 2; the remaining $20,000 takes $20,000 ÷ $40,000 = 0.5 of year 3: 2.5 years.",
          "Discounted inflows: $44,650, $39,850, $28,480 and $19,080.",
          "Cumulative: $44,650, $84,500, $112,980 by year 3, $132,060 by year 4.",
          "After year 3, $120,000 - $112,980 = $7,020 is still to be recovered: $7,020 ÷ $19,080 = 0.37 of year 4.",
          "Discounted payback = 3.4 years at the risk-adjusted rate of 12%."
        ],
        answer: "Allowing for time and risk, Quazmerel recovers its investment in 3.4 years rather than 2.5; against a target of, say, 3 years, the project would fail."
      },
      traps: [
        { wrong: "Simulation tells managers whether to accept.", right: "It shows the spread of outcomes; the decision still needs judgement." },
        { wrong: "Random numbers are shared equally between values.", right: "They are assigned in proportion to each value's probability." },
        { wrong: "A risky project needs a longer payback target.", right: "It needs a shorter one, so it must repay sooner." },
        { wrong: "A risk premium is an objective figure.", right: "It is usually a judgement; CAPM gives a firmer basis." }
      ],
      check: {
        q: "In a simulation, demand of 500 units has a probability of 0.25 and is given the random numbers 00-24. Which random number gives demand of 500 units?",
        options: ["18", "25", "60"],
        answer: 0,
        why: "Only numbers 00 to 24 stand for 500 units, so a draw of 18 gives 500 units."
      }
    }
  },
  questions: [
    // d3a: risk and uncertainty
    {
      id: "d3a-01", o: "d3a", type: "mc", marks: 2, diff: 1,
      stem: "Zelbrin Co has opened 40 similar retail outlets over the past decade, and its records show that 25% of new outlets make a loss in their first year. Which of the following best describes the chance that its next outlet makes a first-year loss?",
      options: [
        "Uncertainty, because the next outlet's result cannot be known in advance",
        "Risk, because past outlets give a basis for the probability",
        "Uncertainty, because a loss is one possible result",
        "Neither, because the loss has already been forecast"
      ],
      answer: 1,
      wrong: { 0: "Every future result is unknown; what makes this risk is that a probability can be estimated from past outlets.", 2: "A possible loss does not make a situation uncertain; the 25% figure from 40 outlets measures it.", 3: "A probability of loss is not a forecast that the loss will happen; the variability is still there." },
      why: "Risk exists when outcomes can be given probabilities, here from the records of 40 similar outlets. Uncertainty is when no reliable probabilities can be attached.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-02", o: "d3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following decisions involve mainly uncertainty rather than risk?",
      options: [
        "Renewing a delivery van whose running costs have been recorded for 15 years",
        "Launching a type of product the company has never sold, and nobody else has either",
        "Setting the premium for insuring a large pool of similar homes",
        "Entering a country where the company has no experience and no market data",
        "Replacing a machine whose breakdown rate is known from past records"
      ],
      answer: [1, 3],
      wrong: { 0: "Fifteen years of records give probabilities for the van's costs: risk.", 2: "Insurers set premiums from claims data on many similar homes: risk.", 4: "Past breakdown records give the probabilities: risk." },
      why: "Uncertainty arises where there is no data on which to base probabilities, as with a first-of-its-kind product or an unknown market. Where records exist, the variability is risk.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-03", o: "d3a", type: "match", marks: 2, diff: 1,
      stem: "Are the following statements about risk and uncertainty in investment appraisal true or false?",
      rows: [
        "Risk can be measured, for example by a standard deviation of possible NPVs.",
        "Under uncertainty, each outcome can be given a reliable probability.",
        "Forecasts for year 10 of a project are usually less reliable than those for year 1.",
        "Risk refers only to the chance that results will be worse than forecast."
      ],
      cols: ["True", "False"],
      answer: [0, 1, 0, 1],
      why: "Risk is measurable because probabilities exist; uncertainty lacks reliable probabilities. Forecasts become less reliable further ahead. Risk covers results both better and worse than forecast.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-04", o: "d3a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) The longer a project's life, the greater its risk and uncertainty tend to be. (2) Discounting at the company's normal cost of capital removes the effect of risk from later cash flows. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: discounting allows for the time value of money; risk still needs its own analysis.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: distant forecasts are less reliable." },
      why: "Forecasts become less reliable the further ahead they reach, so risk and uncertainty rise with project life. The normal cost of capital reflects time and the firm's usual risk, not a project's extra risk.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-05", o: "d3a", type: "mc", marks: 2, diff: 1,
      stem: "Petra, finance director of Tazzovin Co, is appraising a 15-year project. Why should she treat the cash flows of the later years with particular care?",
      options: [
        "Forecasts that far ahead are less reliable",
        "They are discounted at a lower rate than the early years",
        "They are not affected by inflation",
        "Tax is not payable on them"
      ],
      answer: 0,
      wrong: { 1: "The same rate is applied to every year; the later factors are smaller because of time, not a lower rate.", 2: "Inflation affects later cash flows at least as much as early ones.", 3: "Tax applies in every year of a project." },
      why: "The further ahead a forecast reaches, the more prices, costs, demand, technology and competition can change, so risk and uncertainty grow with project life.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-06", o: "d3a", type: "match", marks: 2, diff: 2,
      stem: "Does each of the following appraisal techniques need probabilities to be estimated for the possible outcomes?",
      rows: ["Probability analysis", "Sensitivity analysis", "Simulation", "Expected values"],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 0],
      why: "Probability analysis, expected values and simulation are built on probabilities, so they measure risk. Sensitivity analysis needs none: it shows how far an estimate can move before the NPV is nil, so it can be used even when no reliable probabilities exist.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3a-07", o: "d3a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a reason why risk and uncertainty increase with the length of a project's life?",
      options: [
        "Competitors have more time to enter the market",
        "Technology may change and make the product outdated",
        "Forecasts of distant cash flows are less reliable",
        "Later cash flows have smaller discount factors"
      ],
      answer: 3,
      wrong: { 0: "New competitors over a long life are a genuine source of risk.", 1: "Technological change over a long life is a genuine source of risk.", 2: "Less reliable distant forecasts are the main reason risk grows with time." },
      why: "Smaller discount factors reflect the time value of money, not risk. The other three are reasons why cash flows further ahead are harder to predict.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-08", o: "d3a", type: "mc", marks: 2, diff: 2,
      stem: "Two projects each have an expected NPV of $500,000. The possible NPVs of Project X range from $400,000 to $600,000; those of Project Y range from -$300,000 to $1,300,000. Which project would a risk-averse investor prefer?",
      options: [
        "Project Y, because its best possible outcome is higher",
        "Either, because their expected NPVs are equal",
        "Project X, because its outcomes are spread less widely",
        "Neither, because both carry some risk"
      ],
      answer: 2,
      wrong: { 0: "Choosing for the best outcome is risk-seeking behaviour, not risk-averse.", 1: "A risk-neutral investor would be indifferent; a risk-averse one also looks at the spread.", 3: "Almost every project carries risk; risk aversion means preferring less risk for the same return, not avoiding all risk." },
      why: "A risk-averse investor prefers less risk for the same expected return. X has the same expected NPV with a much narrower spread and no chance of a loss.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-09", o: "d3a", type: "mc", marks: 2, diff: 1,
      stem: "In investment appraisal, uncertainty exists when ________. Which words correctly complete this sentence?",
      options: [
        "the outcomes are known but not the time at which each will occur",
        "no reliable probabilities can be attached to the outcomes",
        "probabilities are taken from records of past projects",
        "the decision is repeated many times"
      ],
      answer: 1,
      wrong: { 0: "Uncertainty is about the outcomes and their likelihood, not only their timing.", 2: "Probabilities from past records describe risk, not uncertainty.", 3: "Repetition is the condition in which expected values work well; it does not define uncertainty." },
      why: "Uncertainty is the situation in which outcomes, or their likelihoods, cannot be estimated reliably; risk is when probabilities can be assigned.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-10", o: "d3a", type: "mc", marks: 2, diff: 2,
      stem: "The directors of Drovexa Co are appraising a new kind of agricultural drone. No similar product has been sold, and there is no data from which to estimate the probabilities of different sales levels. Which technique would be most useful?",
      options: [
        "Expected values, using probabilities from past product launches",
        "Simulation, using distributions taken from past sales records",
        "Payback alone, as it removes the need to forecast cash flows",
        "Sensitivity analysis, to find the estimates that matter most"
      ],
      answer: 3,
      wrong: { 0: "With no comparable launches, any probabilities would be guesses; expected values would look more precise than they are.", 1: "Simulation needs probability distributions, which do not exist here.", 2: "Payback still needs cash flow forecasts, and it ignores later cash flows." },
      why: "Under uncertainty there are no reliable probabilities, so techniques built on them are weak. Sensitivity analysis needs none: it shows how far each estimate can move before the NPV is nil.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-11", o: "d3a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following would reduce the uncertainty in the forecasts for a new project?",
      options: [
        "Raising the discount rate used for the project",
        "Commissioning market research before the launch",
        "Extending the project's planned life",
        "Agreeing a fixed-price contract for the main material",
        "Setting a longer target payback period"
      ],
      answer: [1, 3],
      wrong: { 0: "A higher rate allows for risk in the appraisal but does not make the forecasts any more reliable.", 2: "A longer life adds distant, less reliable cash flows, so uncertainty rises.", 4: "A longer target makes the test easier to pass; it does not change the forecasts." },
      why: "Better information (market research) and contracts that fix costs make the forecasts more reliable. Raising the rate or changing a payback target only changes how the same uncertain forecasts are judged.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-12", o: "d3a", type: "match", marks: 2, diff: 2,
      stem: "For each situation, is the variability of the outcome mainly risk or mainly uncertainty?",
      rows: [
        "A bank lending to 10,000 similar small firms, with 20 years of default records",
        "A drug company testing a medicine for a disease never treated before",
        "A bakery forecasting daily sales from three years of till records",
        "A firm forecasting demand in year 12 for a product based on an untried technology"
      ],
      cols: ["Risk", "Uncertainty"],
      answer: [0, 1, 0, 1],
      why: "Where records of many similar cases exist, probabilities can be estimated: risk. A first treatment of its kind, or demand far ahead for an untried technology, has no reliable basis for probabilities: uncertainty.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-13", o: "d3a", type: "mc", marks: 2, diff: 3,
      stem: "Varnique Co discounts every project at its cost of capital of 9%, which reflects the risk of its usual business. Its latest project, in an unfamiliar market, is much riskier. What is the likely effect of appraising it at 9%?",
      options: [
        "Its NPV will be understated, so it may wrongly be rejected",
        "Its NPV will be overstated, so it may wrongly be accepted",
        "Its NPV will be correct, as the rate reflects only time",
        "Its IRR will be overstated, so it may wrongly be accepted"
      ],
      answer: 1,
      wrong: { 0: "A rate below the project's required return makes the NPV too high, not too low.", 2: "The cost of capital reflects the firm's usual business risk as well as time.", 3: "The IRR does not depend on the discount rate chosen; it is the comparison with 9% that misleads." },
      why: "Investors want a higher return for a riskier project. Discounting it at a rate set for less risky work understates the return needed, so its NPV looks better than it should.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-14", o: "d3a", type: "mc", marks: 2, diff: 1,
      stem: "A director of Ombrix Co says: 'The forecasts for this project are so uncertain that there is no point in appraising it.' Which response is most appropriate?",
      options: [
        "Appraise it and test how far key estimates can move",
        "Agree, and accept the project if the directors feel it is right",
        "Agree, and reject every project whose cash flows are uncertain",
        "Appraise it using only the best-case forecasts"
      ],
      answer: 0,
      wrong: { 1: "Judgement alone ignores what the figures can show about how robust the project is.", 2: "Almost every project's cash flows are uncertain; rejecting them all would stop investment.", 3: "Best-case forecasts overstate the NPV and hide the risk." },
      why: "Uncertainty is a reason to analyse more, not less: sensitivity analysis shows which estimates matter most and how far they can move before the NPV turns negative.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3a-15", o: "d3a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) When past data is limited, the probabilities used in risk analysis may be subjective estimates. (2) Under uncertainty, managers can still test a project against a range of possible estimates. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: sensitivity analysis tests a range of estimates without probabilities.", 1: "Statement 1 is also correct: probabilities are often judgements.", 3: "Both statements are correct." },
      why: "Probabilities are often managers' judgements rather than measured frequencies. Without probabilities, sensitivity analysis can still show how far estimates may move before the decision changes.",
      rev: ["solve", "fact"]
    },
    // d3b: sensitivity analysis
    {
      id: "d3b-01", o: "d3b", type: "num", marks: 2, diff: 2,
      stem: "Krellan Co is appraising the project below. There is no scrap value and tax and inflation can be ignored. By what percentage could sales volume fall below forecast before the project's NPV fell to nil? Give your answer to one decimal place.",
      table: {
        caption: "Krellan Co: project estimates",
        head: ["Item", "Estimate"],
        rows: [["Initial investment, year 0", "$600,000"], ["Life", "5 years"], ["Sales volume", "20,000 units a year"], ["Selling price", "$25 a unit"], ["Variable cost", "$13 a unit"], ["Fixed cash costs", "$70,000 a year"], ["Cost of capital", "10%"]]
      },
      answer: { value: 4.9, dp: 1, unit: "%" },
      steps: [
        "Contribution = 20,000 x ($25 - $13) = $240,000 a year; net cash flow = $240,000 - $70,000 = $170,000.",
        "NPV = $170,000 x 3.791 - $600,000 = $644,470 - $600,000 = $44,470.",
        "PV of contribution = $240,000 x 3.791 = $909,840.",
        "Sensitivity = $44,470 ÷ $909,840 x 100 = 4.9%."
      ],
      why: "A fall in volume loses contribution (revenue less the variable cost saved), so the sensitivity to volume is the NPV divided by the PV of contribution.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-02", o: "d3b", type: "mc", marks: 2, diff: 2,
      stem: "Zantrove Co is appraising a 4-year project with an initial investment of $400,000 and no scrap value. It expects to sell 15,000 units a year at $30, with a variable cost of $18 a unit and fixed cash costs of $30,000 a year. The cost of capital is 12%. What is the sensitivity of the project's NPV to the selling price?",
      options: ["10.2%", "6.8%", "13.9%", "4.1%"],
      answer: 3,
      wrong: { 0: "This divides the NPV by the PV of contribution, which gives the sensitivity to sales volume.", 1: "This divides the NPV by the PV of variable costs, which gives the sensitivity to variable cost per unit.", 2: "This divides the NPV by the initial investment, which gives the sensitivity to the investment." },
      why: "NPV = ($180,000 - $30,000) x 3.037 - $400,000 = $55,550. PV of revenue = $450,000 x 3.037 = $1,366,650. Sensitivity = $55,550 ÷ $1,366,650 = 4.1%.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-03", o: "d3b", type: "mc", marks: 2, diff: 2,
      stem: "Quivarra Co's project has an IRR of 15.2%. Its cost of capital is 11%. By what percentage could the cost of capital rise before the project's NPV fell to nil?",
      options: ["4.2%", "27.6%", "72.4%", "38.2%"],
      answer: 3,
      wrong: { 0: "This is the rise in percentage points (15.2 - 11), not the percentage change in the cost of capital.", 1: "This divides the 4.2-point margin by the IRR instead of by the cost of capital.", 2: "This is the cost of capital as a share of the IRR (11 ÷ 15.2)." },
      why: "The NPV is nil when the discount rate equals the IRR. The rate can rise by (15.2 - 11) ÷ 11 x 100 = 38.2% of its current value.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-04", o: "d3b", type: "num", marks: 2, diff: 1,
      stem: "Brenzik Co's 6-year project has an NPV of $36,000 at its cost of capital of 10%. The project's fixed cash costs are $50,000 a year in each of years 1 to 6. By what percentage could the fixed costs rise before the NPV fell to nil? Give your answer to one decimal place.",
      answer: { value: 16.5, dp: 1, unit: "%" },
      steps: [
        "PV of fixed costs = $50,000 x 4.355 (6-year annuity factor at 10%) = $217,750.",
        "Sensitivity = $36,000 ÷ $217,750 x 100 = 16.5%."
      ],
      why: "Sensitivity = NPV ÷ PV of the cash flows affected. A 16.5% rise in fixed costs would add $36,000 to their PV and wipe out the NPV.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-05", o: "d3b", type: "mc", marks: 2, diff: 2,
      stem: "Ulvarra Co's project costs $300,000 now and is expected to produce a net cash inflow of $80,000 a year. The cost of capital is 10%. What is the shortest whole number of years the project must last for its NPV to be positive?",
      options: ["3.75 years", "4 years", "5 years", "6 years"],
      answer: 2,
      wrong: { 0: "3.75 years is the simple payback period, which ignores the time value of money.", 1: "At 4 years the NPV is $80,000 x 3.170 - $300,000 = -$46,400.", 3: "The NPV is already positive with a 5-year life." },
      why: "The annuity factor needed is $300,000 ÷ $80,000 = 3.75. At 10% the factor for 4 years is 3.170 and for 5 years 3.791, so the project must last 5 years (NPV $3,280).",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-06", o: "d3b", type: "num", marks: 2, diff: 2,
      stem: "Taskarel Co's project has an NPV of $82,000. The present value of its variable costs over the project's life is $1,240,000. If variable cost per unit turned out 5% higher than forecast in every year, with all other estimates unchanged, what would the NPV be? Give your answer to the nearest $.",
      answer: { value: 20000, dp: 0, unit: "$" },
      steps: [
        "Increase in PV of variable costs = $1,240,000 x 5% = $62,000.",
        "New NPV = $82,000 - $62,000 = $20,000."
      ],
      why: "A change in one cash flow changes the NPV by the same proportion of that cash flow's PV. The sensitivity here is $82,000 ÷ $1,240,000 = 6.6%, so a 5% rise leaves the NPV positive.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-07", o: "d3b", type: "num", marks: 2, diff: 2,
      stem: "Lozzibar Co's project has an NPV of $75,000 at a selling price of $40 a unit. The PV of its sales revenue is $1,200,000. Other estimates being unchanged, at what selling price would the NPV be nil? Give your answer to two decimal places.",
      answer: { value: 37.5, dp: 2, unit: "$" },
      steps: [
        "Sensitivity to price = $75,000 ÷ $1,200,000 = 6.25%.",
        "Break-even price = $40 x (1 - 0.0625) = $37.50."
      ],
      why: "A cut in price lowers revenue with no saving in costs, so the price can fall by NPV ÷ PV of revenue before the NPV is nil.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-08", o: "d3b", type: "match", marks: 2, diff: 1,
      stem: "In sensitivity analysis, the NPV is divided by the PV of the cash flows that each estimate affects. Match each estimate to the PV it is divided by.",
      rows: ["Sales volume", "Selling price", "Variable cost per unit"],
      cols: ["PV of sales revenue", "PV of contribution", "PV of variable costs"],
      answer: [1, 0, 2],
      why: "Lower volume loses revenue but saves variable cost, so contribution is affected. A price change affects revenue only; a unit cost change affects variable costs only.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-09", o: "d3b", type: "mc", marks: 2, diff: 1,
      stem: "Pexilor Co's project has the sensitivities below. Which is the critical variable, and what does its sensitivity mean?",
      table: {
        caption: "Pexilor Co: sensitivity of NPV",
        head: ["Estimate", "Sensitivity"],
        rows: [["Selling price", "3.8%"], ["Sales volume", "9.5%"], ["Variable cost per unit", "6.2%"], ["Initial investment", "24.0%"]]
      },
      options: [
        "Initial investment: it has the largest sensitivity",
        "Selling price: a 3.8% fall in price would make the NPV nil",
        "Sales volume: a 9.5% fall in volume would halve the NPV",
        "Selling price: each 3.8% fall in the price cuts the NPV by $1"
      ],
      answer: 1,
      wrong: { 0: "The critical variable is the one with the smallest sensitivity, not the largest.", 2: "A 9.5% fall in volume would make the NPV nil, not halve it; and volume is not the most sensitive estimate.", 3: "The sensitivity is the change that removes the whole NPV, not a change per $1." },
      why: "The lowest sensitivity marks the critical variable: here the selling price, which needs to be only 3.8% below forecast for the NPV to fall to nil.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-10", o: "d3b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are limitations of sensitivity analysis in investment appraisal?",
      options: [
        "It assumes each estimate changes on its own, with the others held constant",
        "It cannot be used until the base-case NPV is known",
        "It does not show how likely any change in an estimate is",
        "It needs a computer to run many random trials",
        "It ignores the time value of money"
      ],
      answer: [0, 2],
      wrong: { 1: "Needing the base-case NPV first is how the method works, not a weakness in its results.", 3: "Random trials by computer describe simulation, not sensitivity analysis.", 4: "Sensitivity analysis works with present values, so time value is allowed for." },
      why: "Sensitivity analysis changes one estimate at a time, though several often move together, and it uses no probabilities, so it cannot say how likely a change is.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-11", o: "d3b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) The sensitivity of NPV to sales volume is the NPV divided by the PV of sales revenue. (2) If a project's sensitivity to selling price is 2%, its NPV would fall to nil if the price were 2% lower than forecast. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 1,
      wrong: { 0: "Statement 1 is wrong: volume sensitivity uses the PV of contribution, because fewer units also save variable cost.", 2: "Statement 1 is wrong, so both cannot be correct.", 3: "Statement 2 is correct: that is what a 2% sensitivity means." },
      why: "Sensitivity to volume = NPV ÷ PV of contribution. A sensitivity is the percentage change in an estimate that reduces the NPV to nil.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-12", o: "d3b", type: "num", marks: 2, diff: 1,
      stem: "Nuvrell Co's project requires an initial investment of $360,000 now and has an NPV of $54,000. By what percentage could the initial investment rise, other estimates unchanged, before the NPV fell to nil? Give your answer to one decimal place.",
      answer: { value: 15, dp: 1, unit: "%" },
      steps: [
        "The investment is already at present value (year 0).",
        "Sensitivity = $54,000 ÷ $360,000 x 100 = 15.0%."
      ],
      why: "An investment made now is not discounted, so the sensitivity is the NPV divided by the investment itself.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-13", o: "d3b", type: "mc", marks: 2, diff: 2,
      stem: "Varrisko Co finds that its project's NPV has a sensitivity of 3.2% to selling price but 8.0% to sales volume. Why is the NPV less sensitive to volume than to price?",
      options: [
        "Lost units also save variable cost, so only contribution goes",
        "Volume forecasts are always more reliable than price forecasts",
        "A fall in price is always larger than a fall in volume",
        "Volume affects only the later years of the project's life"
      ],
      answer: 0,
      wrong: { 1: "Sensitivity measures the effect of a change, not how reliable each forecast is.", 2: "Both sensitivities are measured as a percentage change in the estimate; neither change is larger by nature.", 3: "Volume affects every year in which units are sold." },
      why: "A 1% fall in price loses 1% of revenue with no saving. A 1% fall in volume loses 1% of revenue but saves 1% of variable cost, so the NPV can absorb a larger fall in volume.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-14", o: "d3b", type: "num", marks: 2, diff: 2,
      stem: "Oskivar Co's 5-year project has an NPV of $12,000 at a cost of capital of 12%. The estimates include a residual value of $60,000 for the equipment at the end of year 5. By what percentage could the residual value fall before the NPV fell to nil? Give your answer to one decimal place.",
      answer: { value: 35.3, dp: 1, unit: "%" },
      steps: [
        "PV of residual value = $60,000 x 0.567 (year 5 factor at 12%) = $34,020.",
        "Sensitivity = $12,000 ÷ $34,020 x 100 = 35.3%."
      ],
      why: "The residual value is one cash flow in year 5, so its PV is the amount times the year 5 discount factor; the sensitivity is the NPV as a share of that PV.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-15", o: "d3b", type: "mc", marks: 2, diff: 3,
      stem: "Ravikon Co's project has a positive NPV with a sensitivity of 6% to sales volume. Market research suggests that actual volume could fall short of the forecast by up to 10%. Which advice is most appropriate?",
      options: [
        "Accept it, because the base-case NPV is positive and that is what counts",
        "Reject at once, because any sensitivity below 10% is unacceptable",
        "Raise the volume forecast by 10% to protect the NPV",
        "Treat it as risky: a plausible shortfall would make the NPV negative"
      ],
      answer: 3,
      wrong: { 0: "The base case ignores the research: a shortfall of 6% or more, which is plausible, removes the NPV.", 1: "There is no fixed cut-off; the sensitivity must be judged against how far the estimate could really move.", 2: "Changing a forecast to protect the NPV is bias, not analysis." },
      why: "Sensitivity informs judgement: compare it with the likely error in the estimate. Here a plausible shortfall exceeds the 6% margin, so the project is risky and volume deserves close attention.",
      rev: ["solve", "fact"]
    },
    // d3c: probability analysis
    {
      id: "d3c-01", o: "d3c", type: "num", marks: 2, diff: 1,
      stem: "Pemzorel Co has estimated the possible NPVs of a project and their probabilities, shown below. What is the project's expected NPV? Give your answer to the nearest $.",
      table: {
        caption: "Pemzorel Co: possible NPVs",
        head: ["Outcome", "NPV", "Probability"],
        rows: [["Poor", "-$40,000", 0.3], ["Expected", "$60,000", 0.5], ["Strong", "$150,000", 0.2]]
      },
      answer: { value: 48000, dp: 0, unit: "$" },
      steps: [
        "Poor: -$40,000 x 0.3 = -$12,000.",
        "Expected: $60,000 x 0.5 = $30,000.",
        "Strong: $150,000 x 0.2 = $30,000.",
        "Expected NPV = -$12,000 + $30,000 + $30,000 = $48,000."
      ],
      why: "The expected NPV is the sum of each possible NPV multiplied by its probability; the probabilities add up to 1.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-02", o: "d3c", type: "num", marks: 2, diff: 2,
      stem: "Quendrix Co would invest $240,000 now in a 4-year project. The annual net cash inflow will be the same in every year, at one of the levels below. The cost of capital is 8%. What is the expected NPV? Give your answer to the nearest $.",
      table: {
        caption: "Quendrix Co: annual net cash inflow",
        head: ["Annual inflow", "Probability"],
        rows: [["$50,000", 0.25], ["$80,000", 0.5], ["$100,000", 0.25]]
      },
      answer: { value: 16680, dp: 0, unit: "$" },
      steps: [
        "Expected annual inflow = 0.25 x $50,000 + 0.5 x $80,000 + 0.25 x $100,000 = $77,500.",
        "PV = $77,500 x 3.312 (4-year annuity factor at 8%) = $256,680.",
        "Expected NPV = $256,680 - $240,000 = $16,680."
      ],
      why: "The expected NPV can be found by discounting the expected cash flow; it equals the probability-weighted average of the NPVs at each level.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-03", o: "d3c", type: "mc", marks: 2, diff: 3,
      stem: "Rilvaro Co would invest $85,000 now. The year 1 and year 2 cash inflows are independent of each other, with the estimates below. The cost of capital is 10%. What is the probability that the project's NPV will be negative?",
      table: {
        caption: "Rilvaro Co: cash inflows",
        head: ["Year", "Inflow", "Probability"],
        rows: [["1", "$40,000", 0.6], ["1", "$60,000", 0.4], ["2", "$50,000", 0.5], ["2", "$70,000", 0.5]]
      },
      options: ["50%", "25%", "60%", "30%"],
      answer: 3,
      wrong: { 0: "This is the probability of the low year 2 inflow alone; a low year 2 with a high year 1 still gives a positive NPV.", 1: "This counts one of four pairs as if all pairs were equally likely; the pairs have different joint probabilities.", 2: "This is the probability of the low year 1 inflow alone; a low year 1 with a high year 2 gives a positive NPV." },
      why: "Only $40,000 then $50,000 gives a negative NPV: $36,360 + $41,300 - $85,000 = -$7,340. Its joint probability is 0.6 x 0.5 = 0.3; every other pair is positive.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-04", o: "d3c", type: "num", marks: 2, diff: 3,
      stem: "Sarnovex Co would invest $150,000 now. Year 1 inflow will be $100,000 (probability 0.6) or $50,000 (0.4). If year 1 is $100,000, year 2 will be $120,000 (0.7) or $80,000 (0.3); if year 1 is $50,000, year 2 will be $60,000 (0.5) or $30,000 (0.5). The cost of capital is 10%. What is the expected NPV? Give your answer to the nearest $ (a negative figure with a minus sign).",
      answer: { value: -8887, dp: 0, unit: "$" },
      steps: [
        "Expected year 1 inflow = 0.6 x $100,000 + 0.4 x $50,000 = $80,000.",
        "Expected year 2 inflow = 0.6 x (0.7 x $120,000 + 0.3 x $80,000) + 0.4 x (0.5 x $60,000 + 0.5 x $30,000) = 0.6 x $108,000 + 0.4 x $45,000 = $82,800.",
        "PV = $80,000 x 0.909 + $82,800 x 0.826 = $72,720 + $68,392.80 = $141,112.80.",
        "Expected NPV = $141,112.80 - $150,000 = -$8,887."
      ],
      why: "With dependent years, each year 2 outcome is weighted by its conditional probability times the probability of the year 1 outcome it follows. Discounting the expected cash flows gives the expected NPV.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-05", o: "d3c", type: "mc", marks: 2, diff: 2,
      stem: "Thovrix Co's one-off project will have an NPV of -$30,000, $50,000 or $120,000, with probabilities 0.25, 0.45 and 0.3. Its expected NPV is $51,000. Which statement is correct?",
      options: [
        "The project will earn an NPV of $51,000",
        "It will earn one of the three NPVs, none of which is $51,000",
        "There is a 51% chance of a positive NPV",
        "The project has no chance of a loss, as the expected NPV is positive"
      ],
      answer: 1,
      wrong: { 0: "The expected NPV is a weighted average; for a one-off project it is not a possible result.", 2: "The chance of a positive NPV is 0.45 + 0.3 = 75%; $51,000 is an amount, not a probability.", 3: "There is a 25% chance of an NPV of -$30,000." },
      why: "An expected value is the average result over many repeats. A one-off project produces one of its possible outcomes, so the spread and the 25% chance of a loss matter too.",
      rev: ['solve', 'fact']
    },
    {
      id: "d3c-06", o: "d3c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are limitations of using expected NPV to appraise a single large project?",
      options: [
        "It cannot combine more than two possible outcomes",
        "The expected NPV may not be a possible outcome of the project",
        "It ignores the time value of money",
        "The probabilities are often subjective estimates",
        "It gives too much weight to the worst outcome"
      ],
      answer: [1, 3],
      wrong: { 0: "An expected value can combine any number of outcomes.", 2: "Expected NPV is built from discounted cash flows, so time value is allowed for.", 4: "Each outcome is weighted by its probability; the worst outcome gets no extra weight, which is itself a weakness for a risk-averse investor." },
      why: "An expected value is a long-run average that a one-off project may never produce, and the probabilities behind it are often judgements rather than measured frequencies.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-07", o: "d3c", type: "mc", marks: 2, diff: 2,
      stem: "Ufravel Co must choose one of two projects, with the possible NPVs below. Which statement is correct?",
      table: {
        caption: "Ufravel Co: possible NPVs",
        head: ["Project", "NPV", "Probability"],
        rows: [["M", "$100,000", 0.5], ["M", "$20,000", 0.5], ["N", "$200,000", 0.4], ["N", "-$40,000", 0.6]]
      },
      options: [
        "N has the higher expected NPV, so it should be chosen",
        "M has the higher expected NPV and no chance of a loss",
        "M and N have the same expected NPV",
        "M has the higher expected NPV but a 50% chance of a loss"
      ],
      answer: 1,
      wrong: { 0: "N's expected NPV is 0.4 x $200,000 - 0.6 x $40,000 = $56,000, below M's $60,000.", 2: "M's expected NPV is $60,000 and N's is $56,000.", 3: "M's worst outcome is an NPV of $20,000, which is not a loss." },
      why: "M: 0.5 x $100,000 + 0.5 x $20,000 = $60,000, with both outcomes positive. N: $56,000 with a 60% chance of losing $40,000. M is better on both return and risk.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-08", o: "d3c", type: "num", marks: 2, diff: 3,
      stem: "Vonquiler Co would invest $70,000 now. Year 1 inflow will be $30,000 (probability 0.4) or $50,000 (0.6); year 2 inflow, independent of year 1, will be $40,000 (0.3) or $60,000 (0.7). The cost of capital is 10%. What is the probability that the NPV is positive? Give your answer as a percentage, to the nearest whole number.",
      answer: { value: 88, dp: 0, unit: "%" },
      steps: [
        "$30,000 then $40,000: $27,270 + $33,040 - $70,000 = -$9,690 (probability 0.4 x 0.3 = 0.12).",
        "$30,000 then $60,000: $27,270 + $49,560 - $70,000 = $6,830 (0.4 x 0.7 = 0.28).",
        "$50,000 then $40,000: $45,450 + $33,040 - $70,000 = $8,490 (0.6 x 0.3 = 0.18).",
        "$50,000 then $60,000: positive (0.6 x 0.7 = 0.42).",
        "Probability of a positive NPV = 0.28 + 0.18 + 0.42 = 0.88, so 88%."
      ],
      why: "For independent years, each pair's probability is the product of the two years' probabilities. Add the probabilities of the pairs that give a positive NPV.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-09", o: "d3c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about probability analysis in investment appraisal true or false?",
      rows: [
        "The probabilities of all the possible outcomes must add up to 1.",
        "The expected NPV can be found by discounting each year's expected cash flow.",
        "A positive expected NPV means the chance of a loss is nil.",
        "The expected value is always one of the possible outcomes."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "Probabilities cover every outcome, so they add up to 1, and discounting expected cash flows gives the expected NPV. An expected NPV can be positive while some outcomes are losses, and it is an average that need not be a possible result.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-10", o: "d3c", type: "num", marks: 2, diff: 1,
      stem: "Wexalin Co's new product will earn a contribution of $8 a unit. Annual sales will be 20,000 units (probability 0.2), 25,000 units (0.5) or 30,000 units (0.3). What is the expected annual contribution? Give your answer to the nearest $.",
      answer: { value: 204000, dp: 0, unit: "$" },
      steps: [
        "Expected sales = 0.2 x 20,000 + 0.5 x 25,000 + 0.3 x 30,000 = 4,000 + 12,500 + 9,000 = 25,500 units.",
        "Expected contribution = 25,500 x $8 = $204,000."
      ],
      why: "The expected value is the probability-weighted average of the outcomes; with a constant contribution per unit, expected contribution = expected units x unit contribution.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-11", o: "d3c", type: "mc", marks: 2, diff: 1,
      stem: "Expected values are most useful for investment decisions when ________. Which words correctly complete this sentence?",
      options: [
        "a similar decision is repeated many times",
        "the decision is made only once",
        "no probabilities can be estimated",
        "the decision maker wishes to avoid any chance of a loss"
      ],
      answer: 0,
      wrong: { 1: "For a one-off decision, the actual result will be one outcome, not the average.", 2: "Expected values need probabilities.", 3: "Expected values ignore the chance of a loss; someone wishing to avoid losses must look at the worst outcomes." },
      why: "An expected value is a long-run average: over many similar decisions the good and bad results average out towards it.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-12", o: "d3c", type: "mc", marks: 2, diff: 3,
      stem: "Kesvarro Co would invest $190,000 now in a 3-year project. The annual net cash inflow will be $60,000 in every year (probability 0.3) or $90,000 in every year (probability 0.7). The cost of capital is 12%. What are the expected NPV and the probability of a negative NPV?",
      options: [
        "Expected NPV $4,562; 30% chance of a negative NPV",
        "Expected NPV $4,562; no chance of a negative NPV",
        "Expected NPV $26,180; 30% chance of a negative NPV",
        "Expected NPV $4,562; 70% chance of a negative NPV"
      ],
      answer: 0,
      wrong: { 2: "$26,180 is the NPV of the higher outcome, not the expected NPV.", 1: "The low outcome has an NPV of -$45,880, so a loss is possible even though the expected NPV is positive.", 3: "The negative NPV comes from the low outcome, whose probability is 0.3, not 0.7." },
      why: "Low: $60,000 x 2.402 - $190,000 = -$45,880. High: $90,000 x 2.402 - $190,000 = $26,180. Expected NPV = 0.3 x -$45,880 + 0.7 x $26,180 = $4,562, with a 30% chance of a loss.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-13", o: "d3c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following would give managers a fuller picture of a project's risk than its expected NPV alone?",
      options: [
        "The project's accounting rate of return",
        "The probability that the NPV will be negative",
        "The expected NPV worked to more decimal places",
        "The total of the probabilities used",
        "The standard deviation of the possible NPVs"
      ],
      answer: [1, 4],
      wrong: { 0: "The accounting rate of return is another measure of return, not of risk.", 2: "More precision in the average says nothing about the spread.", 3: "The probabilities always total 1, so their total says nothing about risk." },
      why: "Risk is about the spread of outcomes. The chance of a negative NPV and the standard deviation of the possible NPVs both describe that spread; the expected NPV gives only the average.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-14", o: "d3c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) If year 2 results depend on year 1 results, joint probabilities use the conditional probabilities for year 2. (2) The joint probability of two independent years' results is found by adding their probabilities. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: the probabilities of independent results are multiplied, not added.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: a dependent year 2 uses the probabilities given that year 1's result has happened." },
      why: "A joint probability is the product of the probabilities. For a dependent year, the second factor is the conditional probability of the year 2 result given the year 1 result.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3c-15", o: "d3c", type: "num", marks: 2, diff: 2,
      stem: "Yarvenko Co's appraisal shows three possible NPVs for a project, but the probability of the middle outcome has been left out of the report below. What is the project's expected NPV? Give your answer to the nearest $.",
      table: {
        caption: "Yarvenko Co: possible NPVs",
        head: ["Outcome", "NPV", "Probability"],
        rows: [["Low", "-$20,000", 0.15], ["Middle", "$30,000", "not shown"], ["High", "$80,000", 0.25]]
      },
      answer: { value: 35000, dp: 0, unit: "$" },
      steps: [
        "Probability of the middle outcome = 1 - 0.15 - 0.25 = 0.6.",
        "Expected NPV = -$20,000 x 0.15 + $30,000 x 0.6 + $80,000 x 0.25 = -$3,000 + $18,000 + $20,000 = $35,000."
      ],
      why: "The probabilities of all the possible outcomes add up to 1, which gives the missing figure; the expected NPV is then the probability-weighted sum.",
      rev: ["solve", "fact"]
    },
    // d3d: simulation, adjusted payback, risk-adjusted discount rates
    {
      id: "d3d-01", o: "d3d", type: "num", marks: 2, diff: 2,
      stem: "Abrivane Co would invest $200,000 now. Its cash inflows are shown below and the cost of capital is 10%. What is the project's discounted payback period? Assume cash flows arise evenly within each year and give your answer in years, to one decimal place.",
      table: {
        caption: "Abrivane Co: cash inflows",
        head: ["Year", "1", "2", "3", "4"],
        rows: [["Cash inflow ($)", "70,000", "80,000", "90,000", "60,000"]]
      },
      answer: { value: 3.1, dp: 1, unit: "years" },
      steps: [
        "Discounted inflows: $70,000 x 0.909 = $63,630; $80,000 x 0.826 = $66,080; $90,000 x 0.751 = $67,590; $60,000 x 0.683 = $40,980.",
        "Cumulative by year 3 = $63,630 + $66,080 + $67,590 = $197,300.",
        "Still to recover = $200,000 - $197,300 = $2,700; $2,700 ÷ $40,980 = 0.07 of year 4.",
        "Discounted payback = 3.1 years."
      ],
      why: "Discounted payback counts discounted inflows until they repay the investment, so later, less certain cash flows count for less than in simple payback.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-02", o: "d3d", type: "mc", marks: 2, diff: 2,
      stem: "Barvexil Co's cost of capital is 10%. It adds a risk premium of 4% to the discount rate for projects in new markets. A new-market project costs $160,000 now and is expected to generate $50,000 a year for 5 years. What is its NPV at the risk-adjusted rate?",
      options: ["$29,550", "$50,600", "$11,650", "$62,600"],
      answer: 2,
      wrong: { 0: "This discounts at 10%, leaving out the risk premium.", 1: "This takes the premium off the cost of capital (6%) instead of adding it.", 3: "This discounts at the premium alone (4%) instead of 10% + 4%." },
      why: "The risk-adjusted rate is 10% + 4% = 14%. NPV = $50,000 x 3.433 - $160,000 = $171,650 - $160,000 = $11,650.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-03", o: "d3d", type: "mc", marks: 2, diff: 1,
      stem: "Castrovin Co is building a simulation model. Annual demand has the probability distribution below, and random numbers from 00 to 99 are assigned to the demand levels in the order shown. Which random numbers represent demand of 14,000 units?",
      table: {
        caption: "Castrovin Co: annual demand",
        head: ["Demand (units)", "Probability"],
        rows: [["10,000", 0.15], ["12,000", 0.35], ["14,000", 0.30], ["16,000", 0.20]]
      },
      options: ["00-29", "50-79", "15-49", "80-99"],
      answer: 1,
      wrong: { 0: "This gives 14,000 units 30 numbers but starts at 00, as if it were the first level.", 2: "These are the numbers for 12,000 units (probability 0.35, after the 15 numbers for 10,000).", 3: "These are the numbers for 16,000 units." },
      why: "Numbers are assigned in proportion to probability: 00-14 for 10,000, 15-49 for 12,000, 50-79 for 14,000 (30 numbers) and 80-99 for 16,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-04", o: "d3d", type: "num", marks: 2, diff: 1,
      stem: "Dunzarik Co ran a simulation model of a project 500 times. In 85 of the runs the NPV was negative. Based on the simulation, what is the probability that the project's NPV will be negative? Give your answer as a percentage, to the nearest whole number.",
      answer: { value: 17, dp: 0, unit: "%" },
      steps: [
        "Probability = 85 ÷ 500 = 0.17.",
        "As a percentage = 17%."
      ],
      why: "Simulation builds a distribution of possible NPVs; the share of runs with a negative NPV estimates the probability of a loss.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-05", o: "d3d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about Monte Carlo simulation in investment appraisal are correct?",
      options: [
        "It gives a clear rule: accept if most runs show a positive NPV",
        "It needs no estimates of probabilities",
        "It can allow for variables whose values are related to each other",
        "It changes only one variable at a time",
        "It produces a distribution of possible NPVs rather than a single figure"
      ],
      answer: [2, 4],
      wrong: { 0: "Simulation gives no decision rule; managers must judge whether the spread of results is acceptable.", 1: "Each variable needs a probability distribution, from which random numbers are drawn.", 3: "Changing one variable at a time is sensitivity analysis; simulation varies them all at once." },
      why: "Simulation draws values for all the uncertain variables together, can build in links between them, and repeats this many times to give a distribution of NPVs.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-06", o: "d3d", type: "mc", marks: 2, diff: 1,
      stem: "Trevazzo Co normally accepts projects that pay back within 4 years. A new project is in a market the company considers risky. How could Trevazzo adjust its payback method for this extra risk?",
      options: [
        "Set a longer target payback for this project",
        "Add the risk premium to the payback period",
        "Set a shorter target payback for the project",
        "Ignore the cash flows of the first year"
      ],
      answer: 2,
      wrong: { 0: "A longer target makes a risky project easier to accept, the opposite of what is needed.", 1: "A premium is a percentage added to a discount rate; it cannot be added to a period.", 3: "The first year's cash flows are the most certain; ignoring them adds nothing for risk." },
      why: "A riskier project should repay its cost sooner, so the target payback is shortened; cash flows can also be discounted, at a risk-adjusted rate if wished.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-07", o: "d3d", type: "num", marks: 2, diff: 2,
      stem: "Estravel Co's cost of capital is 9%, and it adds a 3% premium for risky projects. A risky project costs $90,000 now and will generate $40,000 a year for 4 years. What is the discounted payback period at the risk-adjusted rate? Assume cash flows arise evenly within each year and give your answer in years, to one decimal place.",
      answer: { value: 2.8, dp: 1, unit: "years" },
      steps: [
        "Risk-adjusted rate = 9% + 3% = 12%.",
        "Discounted inflows: $40,000 x 0.893 = $35,720; $40,000 x 0.797 = $31,880; $40,000 x 0.712 = $28,480.",
        "Cumulative by year 2 = $67,600; still to recover = $90,000 - $67,600 = $22,400.",
        "$22,400 ÷ $28,480 = 0.79 of year 3, so discounted payback = 2.8 years."
      ],
      why: "Discounting at a risk-adjusted rate combines two allowances for risk: later cash flows count for less, and the payback period becomes longer.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-08", o: "d3d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about risk-adjusted discount rates true or false?",
      rows: [
        "A risk premium reduces the PV of later cash flows proportionally more than that of earlier ones.",
        "The size of the premium is usually a matter of judgement.",
        "Raising the discount rate increases the NPV of a project with conventional cash flows.",
        "A risk-adjusted rate removes the need to forecast cash flows carefully."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 1],
      why: "A higher rate compounds, so distant cash flows lose most value. Premiums are usually set by judgement. A higher rate lowers the NPV of a project whose inflows follow an outflow, and it does nothing to improve the forecasts.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-09", o: "d3d", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT true of the discounted payback method?",
      options: [
        "It shows whether the project adds value over its whole life",
        "It allows for the time value of money",
        "It ignores cash flows after the payback point",
        "It gives a longer period than simple payback for the same project"
      ],
      answer: 0,
      wrong: { 1: "This is true: the cash flows are discounted before they are added up.", 2: "This is true: once the investment is repaid, later flows are ignored.", 3: "This is true for a project whose inflows follow its investment, because discounting shrinks each inflow." },
      why: "Because discounted payback stops at the point the investment is repaid, it cannot show the total value added; only the NPV does that.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-10", o: "d3d", type: "num", marks: 2, diff: 2,
      stem: "Ferzanti Co's cost of capital is 8%, and it adds a premium of 3% for a project of above-average risk. The project costs $140,000 now and will generate $60,000, $70,000 and $50,000 in years 1 to 3. What is the NPV at the risk-adjusted rate? Give your answer to the nearest $.",
      answer: { value: 7450, dp: 0, unit: "$" },
      steps: [
        "Risk-adjusted rate = 8% + 3% = 11%.",
        "PV = $60,000 x 0.901 + $70,000 x 0.812 + $50,000 x 0.731 = $54,060 + $56,840 + $36,550 = $147,450.",
        "NPV = $147,450 - $140,000 = $7,450."
      ],
      why: "A risk-adjusted rate adds a premium to the normal cost of capital to allow for the project's extra risk; the cash flows are then discounted at the higher rate.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-11", o: "d3d", type: "mc", marks: 2, diff: 2,
      stem: "A simulation of Glevaris Co's project, run 1,000 times, gives an average NPV of $35,000; 22% of the runs give a negative NPV. Assuming the model is sound, which conclusion is appropriate?",
      options: [
        "The project will earn an NPV of $35,000",
        "The project must be rejected because some runs are negative",
        "There is roughly a 22% chance of a negative NPV",
        "The project carries no risk because the average NPV is positive"
      ],
      answer: 2,
      wrong: { 0: "The average NPV is the centre of a distribution; the actual result could be anywhere in it.", 1: "Simulation gives no decision rule; whether a 22% chance of loss is acceptable depends on the directors' attitude to risk.", 3: "A 22% chance of a negative NPV is clearly a risk." },
      why: "Simulation estimates the distribution of outcomes. The share of negative runs estimates the probability of a loss, which managers then weigh against the average NPV.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-12", o: "d3d", type: "mc", marks: 2, diff: 1,
      stem: "In Monte Carlo simulation, random numbers are assigned to each possible value of a variable ________. Which words correctly complete this sentence?",
      options: [
        "in proportion to its probability",
        "in proportion to its size",
        "in equal blocks across all values",
        "in order of its effect on the NPV"
      ],
      answer: 0,
      wrong: { 1: "The size of a value does not affect how often it should be drawn.", 2: "Equal blocks would treat every value as equally likely.", 3: "Effect on NPV is what sensitivity analysis measures; it does not set how often a value is drawn." },
      why: "A value with a probability of 0.3 gets 30 of the 100 numbers 00-99, so random draws pick it 30% of the time.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-13", o: "d3d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are criticisms of allowing for risk with a single risk-adjusted discount rate?",
      options: [
        "It ignores the time value of money",
        "The size of the risk premium is subjective",
        "It cannot be used for projects with uneven cash flows",
        "It assumes that risk grows at a steady rate over the project's life",
        "It makes later cash flows count for more than earlier ones"
      ],
      answer: [1, 3],
      wrong: { 0: "It is a discount rate, so time value is part of it.", 2: "Any pattern of cash flows can be discounted at any rate.", 4: "A higher rate makes later cash flows count for less, not more." },
      why: "The premium is usually a judgement, and compounding one higher rate cuts distant cash flows by ever more, which assumes risk rises steadily with time.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-14", o: "d3d", type: "match", marks: 2, diff: 1,
      stem: "Match each description to the method of allowing for risk it describes.",
      rows: [
        "Raises the rate used to discount the project's cash flows",
        "Estimates the chance of a negative NPV from many random trials",
        "Requires a risky project to recover its cost sooner"
      ],
      cols: ["Simulation", "Adjusted payback", "Risk-adjusted discount rate"],
      answer: [2, 0, 1],
      why: "A risk-adjusted rate adds a premium to the discount rate; simulation repeats random draws to build a distribution of NPVs; adjusted payback shortens the target, or discounts the cash flows, for risk.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3d-15", o: "d3d", type: "mc", marks: 2, diff: 3,
      stem: "Harzolin Co's project costs $100,000 now and will generate $30,000 a year for 6 years. The cost of capital is 10%, and a premium of 4% is added for this project's risk. Assuming cash flows arise evenly within each year, what is its discounted payback period at the risk-adjusted rate?",
      options: ["3.3 years", "4.3 years", "4.8 years", "5.0 years"],
      answer: 2,
      wrong: { 0: "This is simple payback ($100,000 ÷ $30,000), with no discounting.", 1: "This discounts at 10%, leaving out the risk premium.", 3: "This rounds up to the end of the year in which payback happens instead of taking the fraction of year 5." },
      why: "At 14% the cumulative PV by year 4 is $26,310 + $23,070 + $20,250 + $17,760 = $87,390. Year 5 adds $15,570; $12,610 ÷ $15,570 = 0.81, so 4.8 years.",
      rev: ["solve", "fact"]
    },
    {
      id: "d3b-16", o: "d3b", type: "mc", marks: 2, diff: 2,
      stem: "Farrant Co has appraised a five-year project at its cost of capital. The present values of its cash flows are: sales revenue $1,400,000, variable costs $700,000, fixed costs $210,000 and initial investment $406,000, giving an NPV of $84,000. By what percentage could the sales volume fall before the project's NPV fell to zero, with selling price and costs per unit unchanged?",
      options: ["6.0%", "12.0%", "40.0%", "20.7%"],
      answer: 1,
      wrong: { 0: "This divides by the PV of sales revenue: that is the sensitivity to selling price, since a lower price does not cut variable costs.", 2: "This is the sensitivity to fixed costs ($84,000 ÷ $210,000).", 3: "This is the sensitivity to the initial investment ($84,000 ÷ $406,000)." },
      why: "A fall in volume cuts revenue and variable costs together, so it acts on the PV of contribution: $1,400,000 - $700,000 = $700,000. Sensitivity = NPV ÷ PV of contribution = $84,000 ÷ $700,000 = 12.0%.",
      rev: ['solve', 'fact']
    }
  ],
  mtq: [
    {
      id: "mtq-d3-01", area: "d", o: ["d3b", "d3c", "d3a"],
      scenario: "Zuvrenna Co is considering a 4-year project to make a new range of water filters. The finance team's estimates are shown below; there is no scrap value, and tax and inflation can be ignored. The 4-year annuity factor at 10% is 3.170. The sales director believes annual sales volume could be 18,000 units (probability 0.25), 25,000 units (0.5) or 30,000 units (0.25), the same in every year, with all other estimates as shown.",
      table: {
        caption: "Zuvrenna Co: project estimates",
        head: ["Item", "Estimate"],
        rows: [["Initial investment, year 0", "$450,000"], ["Sales volume", "25,000 units a year"], ["Selling price", "$24 a unit"], ["Variable cost", "$14 a unit"], ["Fixed cash costs", "$70,000 a year"], ["Cost of capital", "10%"]]
      },
      items: [
        {
          id: "mtq-d3-01-1", type: "num", marks: 2, diff: 2,
          stem: "Using the finance team's estimates, by what percentage could sales volume fall before the NPV fell to nil? Give your answer to one decimal place.",
          answer: { value: 15.2, dp: 1, unit: "%" },
          steps: [
            "Contribution = 25,000 x ($24 - $14) = $250,000; net cash flow = $250,000 - $70,000 = $180,000.",
            "NPV = $180,000 x 3.170 - $450,000 = $570,600 - $450,000 = $120,600.",
            "PV of contribution = $250,000 x 3.170 = $792,500.",
            "Sensitivity = $120,600 ÷ $792,500 x 100 = 15.2%."
          ],
          why: "Sensitivity to volume = NPV ÷ PV of contribution, because a lost unit loses its revenue but saves its variable cost.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d3-01-2", type: "mc", marks: 2, diff: 2,
          stem: "Using the finance team's estimates, what is the sensitivity of the NPV to the selling price?",
          options: ["20.1%", "21.1%", "6.3%", "26.8%"],
          answer: 2,
          wrong: { 0: "This divides the NPV by one year's revenue ($600,000) instead of the PV of revenue over the project's life.", 1: "This divides the NPV by the PV of the net cash flows ($570,600); a price change acts on the whole of revenue, not on net cash flow.", 3: "This divides the NPV by the initial investment." },
          why: "PV of revenue = 25,000 x $24 x 3.170 = $1,902,000. Sensitivity = $120,600 ÷ $1,902,000 = 6.3%.",
          rev: ['solve', 'fact']
        },
        {
          id: "mtq-d3-01-3", type: "num", marks: 2, diff: 2,
          stem: "Using the sales director's estimates of volume, what is the project's expected NPV? Give your answer to the nearest $.",
          answer: { value: 104750, dp: 0, unit: "$" },
          steps: [
            "Expected volume = 0.25 x 18,000 + 0.5 x 25,000 + 0.25 x 30,000 = 24,500 units.",
            "Expected net cash flow = 24,500 x $10 - $70,000 = $175,000.",
            "Expected NPV = $175,000 x 3.170 - $450,000 = $554,750 - $450,000 = $104,750."
          ],
          why: "With volume the only uncertain estimate, the expected NPV can be found from the expected volume; it equals the probability-weighted average of the three NPVs.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d3-01-4", type: "mc", marks: 2, diff: 2,
          stem: "Using the sales director's estimates of volume, what is the probability that the project's NPV will be negative?",
          options: ["0%", "25%", "50%", "75%"],
          answer: 1,
          wrong: { 0: "The expected NPV is positive, but at 18,000 units the NPV is negative.", 2: "50% is the probability of the forecast volume, which gives a positive NPV.", 3: "Only the lowest volume gives a negative NPV; 30,000 units gives an even higher NPV." },
          why: "At 18,000 units: (18,000 x $10 - $70,000) x 3.170 - $450,000 = -$101,300. At 25,000 and 30,000 units the NPV is positive, so the probability of a loss is 0.25.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-d3-01-5", type: "mr", marks: 2, diff: 2,
          stem: "Which TWO of the following statements about Zuvrenna's analysis are correct?",
          options: [
            "A 1% fall in selling price would reduce the NPV more than a 1% fall in volume",
            "The expected NPV is the result the project is most likely to give",
            "The expected NPV allows for the risk that the selling price is too high",
            "The volume sensitivity assumes price and unit costs stay at their estimates",
            "Using probabilities turns the decision into a matter of calculation alone"
          ],
          answer: [0, 3],
          wrong: { 1: "The expected NPV is an average; the most likely result is the NPV at 25,000 units, which has the highest probability.", 2: "Only volume is given probabilities; price and costs are held at their estimates, so price risk is left out.", 4: "Probabilities are estimates, and the board must still judge whether a 25% chance of a loss is acceptable." },
          why: "A 1% price cut loses 1% of revenue ($600,000 a year) with no saving, while a 1% fall in volume loses only 1% of contribution ($250,000 a year). Sensitivity analysis changes one estimate at a time, holding the others at their forecasts.",
          rev: ['solve', 'fact']
        }
      ],
      rev: ['solve', 'fact']
    }
  ],
  cr: [
    {
      id: "cr-d3-01", area: "d", o: ["d3b", "d3c", "d3a"],
      scenario: "Brindazo Co makes components for electric bicycles. Its board is considering a 4-year project to make battery housings for a new customer. The project would need machinery costing $1,200,000 at the start of the project, with no residual value. The finance director's estimates for each year of the project are shown in the first table below; tax and inflation can be ignored, and the cost of capital is 10% (4-year annuity factor 3.170). On these estimates, the project's NPV is $448,400. At the board meeting the directors raised three concerns. The sales director believes the 40,000 units a year forecast is the most likely level of sales, but that annual volume could be as low as 32,000 units or as high as 46,000 units, depending on how well the customer's new bicycle sells; her estimates of probability are shown in the second table, and whatever level is reached in year 1 would continue for all four years. The production director warns that the price of aluminium, the main material, has been volatile, and that variable cost per unit could rise by as much as 10% above the estimate. The marketing director says the customer may press for a cut in price of up to 5% once the contract has run for a while. The managing director has asked for an analysis of the project's risk before the board decides. He has said that he would like 'one figure that tells us whether the project is safe', and that the company has never before supplied this customer or made this kind of product.",
      table: {
        caption: "Brindazo Co: estimates for each year",
        head: ["Item", "Estimate"],
        rows: [
          ["Sales volume", "40,000 units"],
          ["Selling price", "$60 a unit"],
          ["Variable cost", "$38 a unit"],
          ["Incremental fixed cash costs", "$360,000"],
          ["Annual sales volume: 32,000 units", "probability 0.25"],
          ["Annual sales volume: 40,000 units", "probability 0.50"],
          ["Annual sales volume: 46,000 units", "probability 0.25"]
        ]
      },
      items: [
        {
          id: "cr-d3-01-1", type: "fill", marks: 5, diff: 2, unit: "%",
          stem: "Using the finance director's estimates and the NPV of $448,400, calculate the sensitivity of the project's NPV to each of the estimates below, as the percentage change in the estimate that would reduce the NPV to nil. Give each answer to one decimal place.",
          lines: [
            { t: "Selling price", gap: { value: 5.9, dp: 1 } },
            { t: "Sales volume", gap: { value: 16.1, dp: 1 } },
            { t: "Variable cost per unit", gap: { value: 9.3, dp: 1 } },
            { t: "Incremental fixed cash costs", gap: { value: 39.3, dp: 1 } },
            { t: "Initial investment", gap: { value: 37.4, dp: 1 } }
          ],
          steps: [
            "Selling price: PV of revenue = 40,000 x $60 x 3.170 = $7,608,000; $448,400 ÷ $7,608,000 = 5.9%.",
            "Sales volume: PV of contribution = 40,000 x $22 x 3.170 = $2,789,600; $448,400 ÷ $2,789,600 = 16.1%.",
            "Variable cost: PV of variable costs = 40,000 x $38 x 3.170 = $4,818,400; $448,400 ÷ $4,818,400 = 9.3%.",
            "Fixed costs: PV = $360,000 x 3.170 = $1,141,200; $448,400 ÷ $1,141,200 = 39.3%.",
            "Initial investment: $448,400 ÷ $1,200,000 = 37.4%."
          ],
          why: "Each sensitivity is the NPV divided by the PV of the cash flows the estimate drives: revenue for price, contribution for volume, variable costs for unit cost, fixed costs, and the year 0 investment.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-d3-01-2", type: "fill", marks: 5, diff: 2, unit: "",
          stem: "Using the sales director's estimates of volume, with all other estimates as the finance director's, calculate the following.",
          lines: [
            { t: "NPV if annual sales are 32,000 units ($, nearest $; a loss with a minus sign)", gap: { value: -109520, dp: 0 } },
            { t: "NPV if annual sales are 46,000 units ($, nearest $)", gap: { value: 866840, dp: 0 } },
            { t: "Expected annual sales volume (units)", gap: { value: 39500, dp: 0 } },
            { t: "Expected NPV of the project ($, nearest $)", gap: { value: 413530, dp: 0 } },
            { t: "Probability that the NPV is negative (%)", gap: { value: 25, dp: 0 } }
          ],
          steps: [
            "Contribution per unit = $60 - $38 = $22.",
            "32,000 units: net cash flow = 32,000 x $22 - $360,000 = $344,000; NPV = $344,000 x 3.170 - $1,200,000 = -$109,520.",
            "46,000 units: net cash flow = 46,000 x $22 - $360,000 = $652,000; NPV = $652,000 x 3.170 - $1,200,000 = $866,840.",
            "Expected volume = 0.25 x 32,000 + 0.5 x 40,000 + 0.25 x 46,000 = 39,500 units.",
            "Expected NPV = 0.25 x -$109,520 + 0.5 x $448,400 + 0.25 x $866,840 = $413,530 (or (39,500 x $22 - $360,000) x 3.170 - $1,200,000).",
            "Only 32,000 units gives a negative NPV, so the probability is 25%."
          ],
          why: "Each volume gives its own NPV; the expected NPV weights them by probability. The probability of a loss is the total probability of the outcomes with a negative NPV.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-d3-01-3", type: "write", marks: 10, diff: 2,
          stem: "Using your answers to tasks 1 and 2 and the directors' concerns, discuss the usefulness and the limitations of sensitivity analysis and expected values in assessing the risk of Brindazo's project, and advise the board whether the project should be accepted.",
          guide: [
            { p: "Selling price is the critical variable: a fall of only 5.9% would remove the NPV.", m: 1 },
            { p: "The customer may press for a cut of up to 5%, very close to the 5.9% margin: a small further slip in price or volume would make the NPV negative.", m: 1 },
            { p: "Variable cost can rise only 9.3% before the NPV is nil, yet a rise of up to 10% is possible: at a 10% rise the NPV becomes negative (about -$33,000).", m: 1 },
            { p: "Volume (16.1%), fixed costs (39.3%) and the investment (37.4%) are less sensitive; the fall to 32,000 units (20%) is beyond the volume margin, which is why that outcome gives a loss.", m: 1 },
            { p: "Usefulness of sensitivity: it identifies the critical variables, so managers can check those forecasts again and manage them (for example a fixed-price contract with the customer, or forward-buying aluminium).", m: 1 },
            { p: "Sensitivity changes one estimate at a time with the others held constant; a price cut and a cost rise together would be worse than either alone (a 5% price cut with a 10% cost rise gives an NPV of about -$414,000).", m: 1 },
            { p: "Sensitivity gives no probabilities, so it cannot say how likely a 5.9% price cut or a 9.3% cost rise is; judgement must supply that.", m: 1 },
            { p: "Expected NPV of $413,530 is positive and suggests acceptance on average.", m: 1 },
            { p: "The expected NPV is not a possible outcome: the project will give one of the three NPVs, and it is a one-off decision, so the average is of limited use.", m: 1 },
            { p: "There is a 25% chance of a negative NPV of about $110,000; the spread runs from -$109,520 to $866,840, so the board must judge whether that risk is acceptable.", m: 1 },
            { p: "The probabilities are the sales director's subjective estimates; with a new customer and a new product there is no past data, so this is closer to uncertainty than measurable risk.", m: 1 },
            { p: "The analysis treats volume as the only uncertain estimate; it ignores the price and cost risks raised by the other directors.", m: 1 },
            { p: "Volume risk can also be reduced, for example by asking the customer for a minimum order commitment or by researching demand for its new bicycle.", m: 1 },
            { p: "No single figure can say the project is 'safe': both methods inform judgement rather than replace it; simulation could combine the uncertain variables.", m: 1 },
            { p: "A reasoned recommendation: accept only if the price and material cost risks can be reduced (contract terms, hedging aluminium), otherwise the project's margin of safety is thin.", m: 1 }
          ],
          model: "Sensitivity analysis. The NPV of $448,400 is positive, but the sensitivity analysis shows that it rests heavily on two estimates. The selling price is the critical variable: a price only 5.9% below the estimate would reduce the NPV to nil. The marketing director has warned that the customer may press for a cut of up to 5%, which would leave almost no margin, so any further slip in price or volume would make the project lose value. Variable cost per unit is the next most sensitive estimate: it can rise by only 9.3% before the NPV is nil, yet the production director believes aluminium could push it up by as much as 10%. At a 10% rise the NPV would be negative, at about -$33,000. By contrast the NPV can absorb a 16.1% fall in volume, a 39.3% rise in fixed costs or a 37.4% overspend on the machinery, so these are less of a worry. The analysis is useful because it tells the board where to concentrate: Brindazo should seek a fixed price, or a price floor, in its contract with the customer, and consider fixing the cost of aluminium through supply contracts or forward purchases. Its limits are that it changes one estimate at a time, while a price cut and a cost rise could easily happen together and would do more damage than either alone (a 5% price cut together with a 10% cost rise would give an NPV of about -$414,000), and that it says nothing about how likely each change is. Expected values. The expected NPV of $413,530 is positive, which suggests the project should be accepted on average. However, this is a one-off contract, not a decision repeated many times, so the project will produce one of the three outcomes rather than the average. There is a 25% chance that volume will be 32,000 units, giving a negative NPV of $109,520, while the best outcome gives $866,840; the board must decide whether a one-in-four chance of a loss of that size is acceptable, which depends on its attitude to risk. The probabilities are themselves the sales director's judgement: Brindazo has never supplied this customer or made this product, so there is no past data, and the project is subject to uncertainty as much as measurable risk. The expected value also treats volume as the only uncertain estimate and ignores the price and cost risks. The volume risk itself could be reduced by asking the customer for a minimum order commitment. Advice. Neither technique gives the managing director the single figure he wants: both inform the board's judgement rather than make the decision. Simulation could combine the uncertain estimates and give a fuller picture of the chance of a loss. On the present figures the project is worth accepting only if Brindazo can protect itself against the two critical risks, by agreeing price terms with the customer and fixing aluminium costs; without that protection its margin of safety is too thin for a large, untried project.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ]
};
