// ACCA PM part C6: Risk and uncertainty in decisions. Original content (see acca/tools/FORMAT.md).
(window.ACCA_PM_DATA = window.ACCA_PM_DATA || {}).c6 = {
  lessons: {
    c6a: {
      cap: "Research cuts doubt",
      tldr: "Market research, from desk research to surveys, focus groups and test markets, reduces uncertainty about demand before a decision is made.",
      icon: "search",
      points: [
        { h: "Why research", t: "Most decisions rest on forecasts of demand, prices and costs. Research **reduces uncertainty**, though it never removes it, and is worth buying only if it may change the decision." },
        { h: "Desk research", t: "**Secondary data** already collected by others: government statistics, trade reports, competitors' accounts, the firm's own sales records. Cheap and quick, but may be out of date or not quite fit." },
        { h: "Field research", t: "**Primary data** collected for the purpose: surveys, interviews, observation. Tailored and current, but slower and dearer." },
        { h: "Focus groups", t: "A small group of target customers discusses a product with a trained leader. Gives **rich qualitative** insight into attitudes and reasons, but the group is small and may not represent the market." },
        { h: "Surveys", t: "Questionnaires to a **sample** of customers give quantitative data that can be analysed. Results depend on sample size and how representative it is, and on clear, unbiased questions." },
        { h: "Test marketing", t: "Launching in a **limited area** first shows real buying behaviour before a full launch. Costly and slower, and it warns competitors." },
        { h: "Choosing a method", t: "Weigh **cost and time** against the value of the information: the bigger and less reversible the decision, the more research is worth." }
      ],
      visual: {
        kind: "compare", title: "Ways to research a market",
        cols: ["Gives", "Weakness"],
        rows: [
          { h: "Desk research", cells: ["Cheap, quick secondary data", "May be dated or not specific"] },
          { h: "Survey", cells: ["Quantitative data from a sample", "Bias if the sample is poor"] },
          { h: "Focus group", cells: ["Rich views and reasons", "Few people, not representative"] },
          { h: "Interview", cells: ["Depth on one person's needs", "Slow and costly per person"] },
          { h: "Test market", cells: ["Real buying in one area", "Costly, slow, alerts rivals"] }
        ]
      },
      terms: [
        { t: "Market research", d: "Gathering and analysing information about customers, competitors and markets to support decisions." },
        { t: "Desk research", d: "Research using data that already exists, collected by others for other purposes (secondary data)." },
        { t: "Field research", d: "Research that collects new data directly for the purpose in hand (primary data)." },
        { t: "Focus group", d: "A small group of people guided through a discussion of a product or idea to reveal their attitudes." },
        { t: "Test marketing", d: "Selling a product in a limited area before a full launch to see how customers respond." }
      ],
      traps: [
        { wrong: "Research removes uncertainty.", right: "It reduces uncertainty; forecasts can still be wrong." },
        { wrong: "A focus group shows how many people will buy.", right: "It shows attitudes and reasons; a survey or test market is needed for numbers." },
        { wrong: "Primary data is always better.", right: "Secondary data may be enough and is far cheaper and quicker." },
        { wrong: "More research is always worth buying.", right: "Research is worth its cost only if it could change the decision." }
      ],
      check: {
        q: "A firm wants to know why customers prefer a rival's packaging. Which method suits best?",
        options: ["Government statistics", "A focus group", "The firm's sales ledger"],
        answer: 1,
        why: "Reasons and attitudes come out best in a guided discussion; statistics and sales records show what happened, not why."
      }
    },
    c6b: {
      cap: "EV and sensitivity",
      tldr: "EV weights outcomes by probability; sensitivity shows how far one estimate can move; simulation varies many estimates at once.",
      icon: "chart",
      points: [
        { h: "Expected value", t: "**EV = Σ (outcome x probability).** Probabilities must add up to 1. Choose the option with the highest expected profit (or lowest expected cost)." },
        { h: "What EV means", t: "EV is a **long-run average**: what would be earned on average if the decision were repeated many times. It may not be a possible outcome of a single decision." },
        { h: "Limits of EV", t: "Probabilities are often **subjective** estimates; EV ignores the **spread** of outcomes and so suits a **risk-neutral** decision maker; it is least reliable for **one-off** decisions." },
        { h: "Sensitivity analysis", t: "Change one estimate at a time to see its effect. **Sensitivity = profit (or NPV) ÷ the total of that item**: the % change that turns profit to zero." },
        { h: "Which items for sensitivity", t: "Sales volume: profit ÷ total **contribution**. Selling price: profit ÷ **revenue**. Variable cost: profit ÷ total variable cost. Fixed cost: profit ÷ fixed cost." },
        { h: "Using sensitivity", t: "A small % means the decision is **sensitive** to that estimate: check it carefully and watch it. Its weakness: items are changed **one at a time**, and no probabilities are attached." },
        { h: "Simulation", t: "A model in which uncertain items take values drawn by **random numbers** in proportion to their probabilities, run many times (Monte Carlo). It shows the **range** and likelihood of outcomes, many variables at once." }
      ],
      visual: {
        kind: "flow", title: "A Monte Carlo simulation",
        steps: [
          { h: "Probabilities", t: "Estimate each variable's possible values and likelihood" },
          { h: "Number ranges", t: "Give each value a range of random numbers, in proportion" },
          { h: "Draw numbers", t: "Random numbers pick a value for each variable" },
          { h: "Repeat", t: "Run the model many times" },
          { h: "Read results", t: "The spread and average of outcomes" }
        ]
      },
      terms: [
        { t: "Expected value", d: "The average outcome of a decision, weighting each possible outcome by its probability." },
        { t: "Probability", d: "How likely an outcome is, from 0 (impossible) to 1 (certain)." },
        { t: "Sensitivity analysis", d: "Testing how much one estimate can change before a decision would change." },
        { t: "Simulation", d: "A model that uses random numbers to imitate many possible outcomes of an uncertain situation." },
        { t: "Risk-neutral", d: "Judging options only by their average outcome, ignoring how widely results could vary." }
      ],
      example: {
        scenario: "Brenmarsh Ltd plans to sell 10,000 units of a new product at $40 each. The variable cost is $28 a unit and fixed costs are $90,000.",
        steps: [
          "Revenue = $400,000; variable costs = $280,000; contribution = $120,000.",
          "Profit = 120,000 - 90,000 = $30,000.",
          "Sales volume sensitivity = 30,000 ÷ 120,000 = 25%.",
          "Selling price sensitivity = 30,000 ÷ 400,000 = 7.5%.",
          "Variable cost sensitivity = 30,000 ÷ 280,000 = 10.7%; fixed cost sensitivity = 30,000 ÷ 90,000 = 33.3%."
        ],
        answer: "Profit is most sensitive to the selling price: a fall of just 7.5% wipes it out."
      },
      traps: [
        { wrong: "The EV is the most likely result.", right: "It is a weighted average and may not be a possible result at all." },
        { wrong: "Volume sensitivity = profit ÷ revenue.", right: "A fall in volume loses contribution, not revenue: divide by total contribution." },
        { wrong: "Sensitivity analysis gives the probability of a loss.", right: "It shows how far an estimate can move; it says nothing about how likely that is." },
        { wrong: "A simulation gives the right answer.", right: "It gives a spread of possible results, only as good as the probabilities put in." }
      ],
      check: {
        q: "Profit is $20,000 if demand is high (probability 0.6) and $5,000 if low. What is the expected profit?",
        options: ["$12,500", "$14,000", "$20,000"],
        answer: 1,
        why: "EV = 0.6 x 20,000 + 0.4 x 5,000 = 12,000 + 2,000 = $14,000."
      }
    },
    c6c: {
      cap: "Decision rules",
      tldr: "A payoff table shows profit for each choice and outcome; maximax suits optimists, maximin the cautious, minimax regret avoids later regret.",
      icon: "layers",
      points: [
        { h: "Payoff table", t: "Rows are the **options**, columns the possible **outcomes** (states of the world); each cell is the profit for that pair. Build each cell carefully, for example with unsold goods scrapped." },
        { h: "Maximax", t: "For each option find its **best** outcome; choose the option with the **highest** best. The rule of an **optimist**, a risk seeker." },
        { h: "Maximin", t: "For each option find its **worst** outcome; choose the option with the **highest** worst. The rule of a **pessimist**, a risk-averse decision maker." },
        { h: "Regret table", t: "For each outcome (column), regret = **best payoff in that column - this option's payoff**. The best choice for that outcome has a regret of zero." },
        { h: "Minimax regret", t: "For each option find its **largest** regret; choose the option with the **smallest** largest regret: it limits the opportunity lost by choosing wrongly." },
        { h: "Expected value", t: "With probabilities, a **risk-neutral** decision maker chooses the highest EV. The other three rules ignore probabilities." },
        { h: "Attitudes to risk", t: "The rules can point to different options. Which to use depends on the decision maker's attitude to risk and on what the business can afford to lose." }
      ],
      visual: {
        kind: "compare", title: "Four ways to choose",
        cols: ["Look at", "Choose", "Suits"],
        rows: [
          { h: "Maximax", cells: ["Each option's best outcome", "Highest of these", "Optimist, risk seeker"] },
          { h: "Maximin", cells: ["Each option's worst outcome", "Highest of these", "Pessimist, risk averse"] },
          { h: "Minimax regret", cells: ["Each option's largest regret", "Lowest of these", "Fear of missed chances"] },
          { h: "Expected value", cells: ["Probability-weighted average", "Highest EV", "Risk neutral"] }
        ]
      },
      terms: [
        { t: "Payoff table", d: "A table showing the result of each option under each possible outcome." },
        { t: "Maximax", d: "A decision rule that chooses the option with the best possible outcome." },
        { t: "Maximin", d: "A decision rule that chooses the option whose worst outcome is the least bad." },
        { t: "Regret", d: "The profit lost by choosing an option, compared with the best option for the outcome that happened." },
        { t: "Minimax regret", d: "A decision rule that chooses the option whose largest regret is smallest." },
        { t: "Risk-averse", d: "Preferring a safer option even if its average outcome is lower." }
      ],
      example: {
        scenario: "Corwenna Ltd must choose a production level. Profits ($'000) for weak, average and strong demand: Small 30, 35, 40; Medium 10, 50, 65; Large -20, 45, 100.",
        steps: [
          "Maximax: best outcomes 40, 65, 100, so choose Large.",
          "Maximin: worst outcomes 30, 10, -20, so choose Small.",
          "Column bests: 30, 50, 100. Regrets: Small 0, 15, 60; Medium 20, 0, 35; Large 50, 5, 0.",
          "Largest regrets: Small 60, Medium 35, Large 50.",
          "Minimax regret: choose Medium, with the smallest largest regret of 35."
        ],
        answer: "An optimist picks Large, a pessimist Small, and minimax regret picks Medium."
      },
      traps: [
        { wrong: "Maximin picks the option with the lowest payoff.", right: "It picks the option whose lowest payoff is the highest." },
        { wrong: "Regret = the best payoff in the row minus each payoff.", right: "Regret is measured down each column: the best for that outcome minus this option's payoff." },
        { wrong: "Minimax regret chooses the smallest regret in the table.", right: "Take each option's largest regret, then choose the smallest of those." },
        { wrong: "Maximax and maximin use probabilities.", right: "Neither uses probabilities; only expected value does." }
      ],
      check: {
        q: "A cautious manager wants the option whose worst result is least bad. Which rule is she using?",
        options: ["Maximax", "Maximin", "Expected value"],
        answer: 1,
        why: "Maximin compares each option's worst outcome and chooses the highest: the pessimist's rule."
      }
    },
    c6d: {
      cap: "Decision trees",
      tldr: "A decision tree maps choices (squares) and chance outcomes (circles); roll back taking EVs at circles and the best at squares.",
      icon: "arrows",
      points: [
        { h: "The parts", t: "A **square** is a decision point, where the business chooses. A **circle** is a chance point, where outcomes happen with probabilities. Branches lead to the **payoffs** at the right." },
        { h: "Drawing it", t: "Work left to right in the order things happen. Each chance point's probabilities must add up to **1**. Write costs on the branch where they are paid." },
        { h: "Rolling back", t: "Evaluate from **right to left**. At each circle, work out the **EV** of its branches. At each square, choose the branch with the **highest** value (after its costs) and block off the rest." },
        { h: "Several stages", t: "A later decision is valued first; its best value then becomes a payoff for the chance point before it. A test market followed by a launch decision is a two-stage tree." },
        { h: "Joint probabilities", t: "The chance of reaching an end point is the **product** of the probabilities along its path." },
        { h: "Strengths and limits", t: "Trees make the order of decisions clear and show every option. But they rest on estimated probabilities and payoffs, use EV (risk neutral) and can grow very large." }
      ],
      visual: {
        kind: "flow", title: "Rolling back a tree",
        steps: [
          { h: "End payoffs", t: "Start at the right with each result" },
          { h: "Chance points", t: "EV = sum of payoff x probability" },
          { h: "Decision points", t: "Pick the highest value after costs" },
          { h: "Earlier stages", t: "Use those values as payoffs to the left" },
          { h: "First decision", t: "The value of the best route" }
        ]
      },
      terms: [
        { t: "Decision tree", d: "A diagram of the choices, chance outcomes, probabilities and payoffs of a decision in several stages." },
        { t: "Decision point", d: "A point in a decision tree, drawn as a square, where the business chooses between options." },
        { t: "Chance point", d: "A point in a decision tree, drawn as a circle, where outcomes happen with given probabilities." },
        { t: "Rolling back", d: "Working through a decision tree from right to left to find the value of each choice." },
        { t: "Joint probability", d: "The chance that two or more events all happen, found by multiplying their probabilities." }
      ],
      example: {
        scenario: "Valebridge Ltd can expand its plant for $2.0m or not expand. Demand will be high (0.7) or low (0.3). If it expands, profits are $5.0m (high) or $1.0m (low); if not, $3.0m (high) or $2.0m (low).",
        steps: [
          "Chance point after expanding: EV = 0.7 x 5.0 + 0.3 x 1.0 = $3.8m.",
          "Less the cost of expanding: 3.8 - 2.0 = $1.8m.",
          "Chance point after not expanding: EV = 0.7 x 3.0 + 0.3 x 2.0 = $2.7m.",
          "Decision point: compare $1.8m with $2.7m.",
          "Choose not to expand, worth $2.7m."
        ],
        answer: "On expected values Valebridge should not expand: $2.7m against $1.8m."
      },
      traps: [
        { wrong: "Work through the tree from left to right.", right: "Draw it left to right, but evaluate it from right to left." },
        { wrong: "Take an EV at a decision point.", right: "At a square choose the best branch; EVs are taken only at circles." },
        { wrong: "Ignore the cost of a branch until the end.", right: "Deduct each cost where it is paid, before comparing branches at that square." },
        { wrong: "Probabilities at a chance point can add up to more than 1.", right: "The outcomes at a chance point are all the possibilities: they add up to exactly 1." }
      ],
      check: {
        q: "In a decision tree, what is shown by a circle?",
        options: ["A choice made by the business", "A point where outcomes happen by chance", "The final payoff"],
        answer: 1,
        why: "Circles are chance points with probabilities on their branches; squares are decisions."
      }
    },
    c6e: {
      cap: "Value of information",
      tldr: "Perfect information is worth the EV with it less the EV without; imperfect information is worth less, as forecasts can be wrong.",
      icon: "bulb",
      points: [
        { h: "Why information has value", t: "Knowing the outcome in advance lets the business pick the **best option for each outcome**, instead of one option for all outcomes." },
        { h: "EV with perfect information", t: "For each outcome take the **best payoff** (the column maximum), then weight these by the outcome probabilities." },
        { h: "Value of perfect information", t: "**VPI = EV with perfect information - EV without it** (the EV of the best option chosen now). It is the most worth paying for any information." },
        { h: "Imperfect information", t: "A survey or forecast can be wrong. Find the best decision after each possible forecast, weight by the chance of each forecast, then deduct the EV without information." },
        { h: "Value of imperfect information", t: "It is always **less than or equal to** the VPI. Pay for research only if its cost is below its value." },
        { h: "Limits", t: "Perfect information is rare; the values rest on the same estimated probabilities and payoffs, and assume a risk-neutral decision maker." }
      ],
      visual: {
        kind: "flow", title: "Value of perfect information",
        steps: [
          { h: "EV without information", t: "Highest EV of the options" },
          { h: "Best payoff per outcome", t: "Column maximum for each state" },
          { h: "EV with perfect information", t: "Weight those best payoffs by probabilities" },
          { h: "VPI", t: "EV with less EV without" },
          { h: "Compare with cost", t: "Pay no more than VPI for any information" }
        ]
      },
      terms: [
        { t: "Perfect information", d: "A forecast that is always right about which outcome will happen." },
        { t: "Value of perfect information", d: "The rise in expected value from knowing the outcome before deciding." },
        { t: "Imperfect information", d: "A forecast, such as a survey, that is sometimes wrong." },
        { t: "Value of imperfect information", d: "The rise in expected value from using a forecast that may be wrong, before its cost." }
      ],
      example: {
        scenario: "Corwenna Ltd's profits ($'000) for weak (0.3), average (0.5) and strong (0.2) demand: Small 30, 35, 40; Medium 10, 50, 65; Large -20, 45, 100.",
        steps: [
          "EVs: Small 34.5; Medium 41.0; Large 36.5. Without information choose Medium: $41,000.",
          "With perfect information: weak, Small 30; average, Medium 50; strong, Large 100.",
          "EV with perfect information = 0.3 x 30 + 0.5 x 50 + 0.2 x 100 = 9 + 25 + 20 = 54.",
          "VPI = 54 - 41 = 13, so $13,000."
        ],
        answer: "Corwenna should pay no more than $13,000 for any forecast of demand."
      },
      traps: [
        { wrong: "EV with perfect information uses the best row.", right: "It takes the best payoff in each column, one for each outcome." },
        { wrong: "VPI = EV with perfect information.", right: "Deduct the EV of the best decision without information." },
        { wrong: "A survey can be worth more than perfect information.", right: "Imperfect information can never be worth more than perfect information." },
        { wrong: "Buy any research that costs less than the project's EV.", right: "Compare its cost with the value of the information, not the project's EV." }
      ],
      check: {
        q: "The EV without information is $60,000 and with perfect information $75,000. What is the most worth paying for a forecast?",
        options: ["$75,000", "$15,000", "$60,000"],
        answer: 1,
        why: "VPI = 75,000 - 60,000 = $15,000; no forecast is worth more than that."
      }
    }
  },
  questions: [
    // c6a: research that reduces uncertainty
    {
      id: "c6a-01", o: "c6a", type: "mc", marks: 2, diff: 1,
      stem: "Nkechi, marketing manager of Amberfold Foods, wants to understand why young families are not buying its new range of ready meals. Which research method is best suited to finding the reasons?",
      options: ["A test market in one region", "Published industry sales figures", "The company's own sales ledger", "A focus group of young parents"],
      answer: 3,
      wrong: { 0: "A test market shows whether people buy, not why they do not.", 1: "Industry figures show market size and trends, not customers' reasons.", 2: "Sales records show what was bought, not why other customers stayed away." },
      why: "A focus group draws out attitudes and reasons in discussion, the qualitative insight needed to explain customers' choices.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6a-02", o: "c6a", type: "match", marks: 2, diff: 1,
      stem: "Is each source of information primary data (field research) or secondary data (desk research)?",
      rows: [
        "A questionnaire sent to 500 of the firm's customers",
        "Government figures on household spending",
        "A trade association's annual report on the market",
        "Observing shoppers in the firm's own stores"
      ],
      cols: ["Primary", "Secondary"],
      answer: [0, 1, 1, 0],
      why: "Questionnaires and observation collect new data for the purpose; government figures and trade reports already exist, collected by others.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6a-03", o: "c6a", type: "mc", marks: 2, diff: 2,
      stem: "Hallowfield Breweries plans a national launch of a new low-alcohol beer, which would need a large investment. Which research would best show how many people will actually buy it?",
      options: ["A focus group of beer drinkers", "Launching it first in one region", "Reading reports on drinking trends", "Interviewing the firm's sales staff"],
      answer: 1,
      wrong: { 0: "A focus group gives views from a few people, not real buying figures.", 2: "Trend reports describe the market in general, not demand for this beer.", 3: "Sales staff give opinions, not evidence of what customers buy." },
      why: "Test marketing in one region shows real buying behaviour before the large national investment is committed.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6a-04", o: "c6a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are drawbacks of test marketing a new product?",
      options: [
        "It warns competitors of the coming launch",
        "It shows only attitudes, not buying behaviour",
        "It is costly and delays the full launch",
        "It uses only data already published by others",
        "It cannot be used for consumer products"
      ],
      answer: [0, 2],
      wrong: { 1: "A test market shows real purchases; it is focus groups that show attitudes.", 3: "A test market collects new, primary data.", 4: "Test markets are widely used for consumer products." },
      why: "A test market is a real launch on a small scale: rivals see it and may react, and it costs money and time before the full launch.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6a-05", o: "c6a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Secondary data is usually cheaper and quicker to obtain than primary data. (2) Market research can remove all uncertainty about demand. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: research reduces uncertainty but forecasts can still be wrong.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: secondary data already exists." },
      why: "Data collected by others is cheap and quick to use. Even good research only narrows the range of likely outcomes; it cannot remove uncertainty.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6a-06", o: "c6a", type: "mc", marks: 2, diff: 2,
      stem: "A survey of 50 customers chosen from those who visited a firm's flagship store on one Saturday suggests strong demand for a new product. What is the main weakness of the result?",
      options: [
        "The data is secondary, collected by others",
        "Surveys can only give qualitative data",
        "The firm did not use a focus group as well",
        "The sample may not represent the whole market"
      ],
      answer: 3,
      wrong: { 0: "The firm collected the data itself, so it is primary.", 1: "Surveys give quantitative data that can be counted and analysed.", 2: "A focus group would add views, but the main problem is the sample." },
      why: "A small sample from one store on one day may be biased towards loyal or local customers, so the results may not hold for the market as a whole.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6a-07", o: "c6a", type: "match", marks: 2, diff: 2,
      stem: "Match each research need to the method that suits it best.",
      rows: [
        "Measure how many people in a region buy a new snack in its first three months",
        "Explore what customers feel about a new brand name",
        "Estimate the size of the national market for garden furniture",
        "Find how far customers would accept a 10% price rise, from 1,000 of them"
      ],
      cols: ["Focus group", "Test market", "Desk research", "Survey"],
      answer: [1, 0, 2, 3],
      why: "Real buying in a region is a test market; feelings come out in a focus group; market size is in published data; price acceptance across many customers needs a survey.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6a-08", o: "c6a", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following is NOT a strength of a focus group?",
      options: [
        "It reveals the reasons behind customers' views",
        "Members can react to one another's ideas",
        "It can test reactions to designs and samples",
        "Its results can be applied to the whole market"
      ],
      answer: 3,
      wrong: { 0: "Exploring reasons in depth is a main strength.", 1: "Discussion between members brings out ideas a questionnaire would miss.", 2: "Groups are often shown prototypes, packaging or adverts." },
      why: "A focus group has only a handful of members, so its findings cannot be safely generalised to the whole market.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6a-09", o: "c6a", type: "mc", marks: 2, diff: 2,
      stem: "Tobias is deciding how much to spend on research before Calderwyn Ltd launches a product. In which case is extensive research most worth its cost?",
      options: [
        "A small, easily reversed change to packaging",
        "A decision that would not change whatever the research found",
        "A large, hard-to-reverse investment in a new factory",
        "A repeat order from a long-standing customer"
      ],
      answer: 2,
      wrong: { 0: "A small, reversible change risks little, so costly research is hard to justify.", 1: "Research is worth nothing if it cannot change the decision.", 3: "A repeat order from a known customer carries little uncertainty." },
      why: "Research is worth buying when the decision is large and hard to reverse and the findings could change it.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6a-10", o: "c6a", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are examples of desk research?",
      options: [
        "Studying competitors' published annual reports",
        "Running a focus group on a new flavour",
        "Analysing the firm's own sales records for past years",
        "Interviewing 20 key customers",
        "Selling a product in one town for three months"
      ],
      answer: [0, 2],
      wrong: { 1: "A focus group collects new, primary data.", 3: "Interviews collect new, primary data.", 4: "A test market is field research." },
      why: "Desk research uses data that already exists, inside or outside the firm, such as published accounts and past sales records.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6a-11", o: "c6a", type: "mc", marks: 2, diff: 3,
      stem: "A survey asks customers: 'Would you agree that our new, improved service is better value than before?' What is the main problem with this question?",
      options: [
        "It leads respondents towards a favourable answer",
        "It collects secondary data",
        "It can only be answered by a focus group",
        "It asks about value rather than price"
      ],
      answer: 0,
      wrong: { 1: "The firm collects the answers itself, so the data is primary.", 2: "Surveys can ask such questions; the problem is how it is worded.", 3: "Asking about value is fine; the wording is the problem." },
      why: "The words 'new, improved' and 'would you agree' push people to say yes, biasing the results and reducing their value in cutting uncertainty.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6a-12", o: "c6a", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about market research true or false?",
      rows: [
        "A focus group gives quantitative data for statistical analysis.",
        "Desk research may be out of date or not specific enough.",
        "A larger, well-chosen sample makes a survey more reliable.",
        "Test marketing shows real buying behaviour before a full launch."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 0],
      why: "Focus groups give qualitative insight from a few people. Secondary data was collected for other purposes. A larger representative sample cuts sampling error. Test markets show real purchases.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6a-13", o: "c6a", type: "mc", marks: 2, diff: 2,
      stem: "A business that collects information directly from customers for a particular decision is carrying out ________. Which words correctly complete this sentence?",
      options: ["desk research", "secondary research", "field research", "sensitivity analysis"],
      answer: 2,
      wrong: { 0: "Desk research uses data that already exists.", 1: "Secondary research also means using existing data.", 3: "Sensitivity analysis tests a decision's estimates; it collects no data." },
      why: "Field research collects primary data, new to the purpose, through surveys, interviews, observation, focus groups or test markets.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6a-14", o: "c6a", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) Interviews with individual customers give depth but are costly per person. (2) A focus group's results are reliable estimates of total market demand. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: a focus group is too small to estimate demand.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: one-to-one interviews are detailed but expensive." },
      why: "Interviews probe one person's needs in depth at a high cost each. Focus groups explore views; they do not measure demand.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6a-15", o: "c6a", type: "mc", marks: 2, diff: 3,
      stem: "Westlund Toys must decide this month how many units of a new toy to order from its overseas maker for the Christmas season. Which research best reduces its uncertainty in the time available?",
      options: [
        "A six-month test market in two regions",
        "A survey of a representative sample of parents",
        "Waiting to see sales in the first week of December",
        "Studying the toy's design drawings again"
      ],
      answer: 1,
      wrong: { 0: "Six months is too long: the order must be placed this month.", 2: "By December the order can no longer be changed.", 3: "Design drawings say nothing about demand." },
      why: "A survey of a representative sample can be run quickly and gives quantitative evidence of likely demand in time to set the order.",
      rev: ["solve", "fact"]
    },

    // c6b: simulation, expected values and sensitivity
    {
      id: "c6b-01", o: "c6b", type: "num", marks: 2, diff: 1,
      stem: "Grandison Ltd estimates the profit of a project as shown below. What is the expected profit? Give your answer to the nearest $.",
      table: { caption: "Grandison Ltd: possible outcomes", head: ["Outcome", "Profit", "Probability"], rows: [["Good", "$80,000", "0.3"], ["Fair", "$50,000", "0.5"], ["Poor", "($20,000)", "0.2"]] },
      answer: { value: 45000, dp: 0, unit: "$" },
      steps: [
        "EV = 0.3 x 80,000 + 0.5 x 50,000 + 0.2 x (-20,000).",
        "= 24,000 + 25,000 - 4,000 = $45,000."
      ],
      why: "Each outcome is weighted by its probability and the results added; the loss counts as a negative.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6b-02", o: "c6b", type: "mc", marks: 2, diff: 1,
      stem: "A bakery's daily demand for loaves is 100 (probability 0.2), 140 (0.5) or 200 (0.3). What is the expected daily demand?",
      options: ["140 loaves", "146.67 loaves", "200 loaves", "150 loaves"],
      answer: 3,
      wrong: { 0: "140 is the most likely demand, not the expected value.", 1: "This is a simple average that ignores the probabilities.", 2: "200 is the highest demand, not the expected value." },
      why: "EV = 0.2 x 100 + 0.5 x 140 + 0.3 x 200 = 20 + 70 + 60 = 150 loaves.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6b-03", o: "c6b", type: "mc", marks: 2, diff: 2,
      stem: "Kwame must choose whether Sorrelbank Ltd builds a single large factory, a one-off decision that could ruin the company if demand is poor. Why may expected values be a poor guide here?",
      options: [
        "EV cannot be worked out for capital projects",
        "EV is a long-run average that ignores ruin",
        "EV always favours the smallest option",
        "EV needs the probabilities to be equal"
      ],
      answer: 1,
      wrong: { 0: "EV can be calculated for any decision with probabilities.", 2: "EV favours whichever option has the highest weighted average, of any size.", 3: "Probabilities can take any values that add up to 1." },
      why: "EV is what would be earned on average over many repeats. For a one-off decision with a possible ruinous loss, the spread of outcomes matters too.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6b-04", o: "c6b", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are limitations of using expected values in decisions?",
      options: [
        "The probabilities are often subjective estimates",
        "EV cannot handle more than two outcomes",
        "EV ignores the decision maker's attitude to risk",
        "EV can only be used for costs, not profits",
        "EV gives a different answer each time it is calculated"
      ],
      answer: [0, 2],
      wrong: { 1: "EV works with any number of outcomes.", 3: "EV can be used for profits, costs, revenues or NPVs.", 4: "With the same data, EV always gives the same answer." },
      why: "Probabilities are often guesses, and EV treats a risky and a safe option with the same average as equal: it assumes a risk-neutral decision maker.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6b-05", o: "c6b", type: "num", marks: 2, diff: 2,
      stem: "Orrinsby Ltd expects to sell 10,000 units of a product, each earning a contribution of $12. Fixed costs are $90,000. By what percentage could sales volume fall before the product made a loss? Give your answer to the nearest whole number.",
      answer: { value: 25, dp: 0, unit: "%" },
      steps: [
        "Total contribution = 10,000 x 12 = $120,000; profit = 120,000 - 90,000 = $30,000.",
        "Sensitivity of sales volume = profit ÷ total contribution = 30,000 ÷ 120,000 = 25%."
      ],
      why: "A fall in volume loses contribution. Profit is wiped out when contribution falls by $30,000, which is 25% of total contribution.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6b-06", o: "c6b", type: "mc", marks: 2, diff: 3,
      stem: "Ferrisham Ltd plans to sell 8,000 units at $50 each. The variable cost is $35 a unit and fixed costs are $96,000. By what percentage could the selling price fall before the plan made a loss?",
      options: ["20%", "8.6%", "25%", "6%"],
      answer: 3,
      wrong: { 0: "This is the sensitivity of sales volume: profit ÷ contribution.", 1: "This is the sensitivity of variable cost: profit ÷ total variable cost.", 2: "This is the sensitivity of fixed costs: profit ÷ fixed costs." },
      why: "Profit = 8,000 x 15 - 96,000 = $24,000. A price fall cuts revenue directly: 24,000 ÷ 400,000 = 6%.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6b-07", o: "c6b", type: "mc", marks: 2, diff: 2,
      stem: "In a simulation, daily demand is 100 units (probability 0.15), 200 units (0.35) or 300 units (0.50). Random numbers 00-99 are allocated in that order. What demand does the random number 47 give?",
      options: ["100 units", "200 units", "300 units", "235 units"],
      answer: 1,
      wrong: { 0: "100 units has the range 00-14.", 2: "300 units has the range 50-99.", 3: "235 units is the expected value, not a simulated outcome." },
      why: "Ranges in proportion to probabilities: 100 units 00-14, 200 units 15-49, 300 units 50-99. 47 falls in 15-49.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6b-08", o: "c6b", type: "mc", marks: 2, diff: 2,
      stem: "What is the main advantage of a Monte Carlo simulation over sensitivity analysis?",
      options: [
        "It needs no estimates of probabilities",
        "It always gives the correct outcome",
        "It lets many uncertain variables change together",
        "It is quicker and cheaper to carry out"
      ],
      answer: 2,
      wrong: { 0: "A simulation needs a probability distribution for each variable.", 1: "It shows a range of possible outcomes, not the right one.", 3: "Building and running a simulation is usually more work." },
      why: "Sensitivity analysis changes one variable at a time; a simulation lets every uncertain variable vary at once, giving the spread of likely results.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6b-09", o: "c6b", type: "match", marks: 2, diff: 2,
      stem: "Match each description to the technique.",
      rows: [
        "Uses random numbers to model many possible outcomes",
        "Weights each outcome by its probability and adds them",
        "Collects data from customers to narrow the range of demand",
        "Finds how far one estimate can change before the decision changes"
      ],
      cols: ["Expected value", "Sensitivity analysis", "Simulation", "Market research"],
      answer: [2, 0, 3, 1],
      why: "EV weights outcomes; sensitivity tests one estimate at a time; simulation draws values with random numbers; market research gathers information to reduce uncertainty.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6b-10", o: "c6b", type: "num", marks: 2, diff: 2,
      stem: "Pembrake Ltd will sell 5,000 units at $20 each. The variable cost will be $12 a unit (probability 0.6) or $14 a unit (probability 0.4). What is the expected total contribution? Give your answer to the nearest $.",
      answer: { value: 36000, dp: 0, unit: "$" },
      steps: [
        "Expected variable cost = 0.6 x 12 + 0.4 x 14 = $12.80 a unit.",
        "Expected contribution per unit = 20 - 12.80 = $7.20.",
        "Expected total contribution = 5,000 x 7.20 = $36,000."
      ],
      why: "With only the variable cost uncertain, the EV of contribution equals price less the expected variable cost, times volume.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6b-11", o: "c6b", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about sensitivity analysis. (1) It changes one estimate at a time while holding the others constant. (2) It shows the probability that an estimate will change. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: sensitivity analysis attaches no probabilities.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: each variable is changed on its own." },
      why: "Sensitivity analysis shows how far each estimate can move, one at a time; it does not say how likely the move is. Both are its limitations.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6b-12", o: "c6b", type: "mc", marks: 2, diff: 2,
      stem: "Dravendale Ltd must choose project A or B. Each depends on demand, high (probability 0.4) or low (0.6). A earns $60,000 if high and $30,000 if low; B earns $100,000 if high and $5,000 if low. On expected values, which should it choose?",
      options: [
        "A, with an EV of $42,000",
        "A, as its worst outcome is better",
        "B, as its best outcome is higher",
        "B, with an EV of $43,000"
      ],
      answer: 3,
      wrong: { 0: "A's EV of $42,000 is below B's $43,000.", 1: "Comparing worst outcomes is the maximin rule, not expected value.", 2: "Comparing best outcomes is the maximax rule, not expected value." },
      why: "EV A = 0.4 x 60,000 + 0.6 x 30,000 = $42,000; EV B = 0.4 x 100,000 + 0.6 x 5,000 = $43,000. B has the higher EV.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6b-13", o: "c6b", type: "mc", marks: 2, diff: 2,
      stem: "A decision maker who chooses the option with the highest expected value, without regard to how widely its outcomes vary, is said to be ________. Which words correctly complete this sentence?",
      options: ["risk averse", "risk neutral", "risk seeking", "a pessimist"],
      answer: 1,
      wrong: { 0: "A risk-averse decision maker would accept a lower EV for less spread.", 2: "A risk seeker is drawn to the chance of the best outcome.", 3: "A pessimist looks at worst outcomes, as in maximin." },
      why: "Expected value counts only the average, so it is the rule of a risk-neutral decision maker.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6b-14", o: "c6b", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements true or false?",
      rows: [
        "An expected value may not be a result that can actually happen.",
        "The probabilities used in an expected value must add up to 1.",
        "A low sensitivity percentage means the decision is not sensitive to that estimate.",
        "A simulation's results depend on the probabilities put into it."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "An EV is a weighted average, often not a possible result. Probabilities of all outcomes add to 1. A low % means a small change wipes out profit: highly sensitive. A simulation is only as good as its inputs.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6b-15", o: "c6b", type: "num", marks: 2, diff: 2,
      stem: "Lyndmoor Engineering expects a profit of $45,000 from a contract, after fixed costs of $150,000. By what percentage could the fixed costs rise before the contract made a loss? Give your answer to the nearest whole number.",
      answer: { value: 30, dp: 0, unit: "%" },
      steps: [
        "Sensitivity of fixed costs = profit ÷ fixed costs.",
        "= 45,000 ÷ 150,000 = 30%."
      ],
      why: "Profit falls by every $1 that fixed costs rise, so a rise of $45,000, 30% of $150,000, removes it.",
      rev: ["solve", "fact"]
    },

    // c6c: payoff tables and the decision rules
    {
      id: "c6c-01", o: "c6c", type: "mc", marks: 2, diff: 1,
      stem: "Pellingham Ltd must choose a production level before it knows demand. Its profits are shown below. Which level would be chosen using the maximax rule?",
      table: { caption: "Pellingham Ltd: profit ($'000)", head: ["Level", "Weak demand", "Average demand", "Strong demand"], rows: [["Small", "25", "30", "35"], ["Medium", "15", "45", "60"], ["Large", "(10)", "40", "95"], ["Extra large", "(40)", "25", "110"]] },
      options: ["Small", "Medium", "Large", "Extra large"],
      answer: 3,
      wrong: { 0: "Small has the best worst outcome: that is the maximin choice.", 1: "Medium's best is only 60.", 2: "Large's best of 95 is below Extra large's 110." },
      why: "Maximax takes each option's best outcome (35, 60, 95, 110) and chooses the highest: Extra large, with 110.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-02", o: "c6c", type: "mc", marks: 2, diff: 1,
      stem: "Corbenny Ltd must choose a production level before it knows demand. Using its profits below, which level would a decision maker choose using the maximin rule?",
      table: { caption: "Corbenny Ltd: profit ($'000)", head: ["Level", "Weak demand", "Average demand", "Strong demand"], rows: [["Small", "22", "30", "38"], ["Medium", "18", "55", "70"], ["Large", "(15)", "50", "105"], ["Extra large", "(45)", "35", "125"]] },
      options: ["Medium", "Small", "Extra large", "Large"],
      answer: 1,
      wrong: { 0: "Medium's worst outcome of 18 is below Small's 22.", 2: "Extra large has the best best outcome: that is maximax.", 3: "Large's worst outcome is a loss of 15." },
      why: "Maximin takes each option's worst outcome (22, 18, -15, -45) and chooses the highest: Small, which earns at least 22.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-03", o: "c6c", type: "mc", marks: 2, diff: 2,
      stem: "Using Tallowmere Ltd's profits below, which level would be chosen using the minimax regret rule?",
      table: { caption: "Tallowmere Ltd: profit ($'000)", head: ["Level", "Weak demand", "Average demand", "Strong demand"], rows: [["Small", "30", "35", "40"], ["Medium", "10", "50", "65"], ["Large", "(20)", "45", "100"], ["Extra large", "(50)", "30", "120"]] },
      options: ["Small", "Medium", "Large", "Extra large"],
      answer: 2,
      wrong: { 0: "Small's largest regret is 80, if demand is strong.", 1: "Medium's largest regret is 55, if demand is strong.", 3: "Extra large's largest regret is 80, if demand is weak." },
      why: "Column bests: 30, 50, 120. Largest regrets: Small 80, Medium 55, Large 50 (weak: 30 - (-20)), Extra large 80. The smallest is Large's 50.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6c-04", o: "c6c", type: "num", marks: 2, diff: 2,
      stem: "Kilderry Ltd's profits for three production levels are shown below. What is the largest regret of the Medium level, in $'000? Give your answer to the nearest whole number.",
      table: { caption: "Kilderry Ltd: profit ($'000)", head: ["Level", "Weak demand", "Average demand", "Strong demand"], rows: [["Small", "40", "45", "50"], ["Medium", "25", "60", "75"], ["Large", "(10)", "55", "140"]] },
      answer: { value: 65, dp: 0, unit: "$'000" },
      steps: [
        "Best in each column: weak 40, average 60, strong 140.",
        "Medium's regrets: 40 - 25 = 15; 60 - 60 = 0; 140 - 75 = 65.",
        "Largest regret = 65."
      ],
      why: "Regret compares each payoff with the best payoff for the same outcome. Medium misses most if demand is strong.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-05", o: "c6c", type: "match", marks: 2, diff: 2,
      stem: "Match each decision maker to the rule that best fits their attitude.",
      rows: [
        "A cautious manager who wants the least bad worst case",
        "A risk-neutral manager with reliable probabilities",
        "An optimist who goes for the best possible result",
        "A manager who most fears missing out on the best choice"
      ],
      cols: ["Maximax", "Maximin", "Minimax regret", "Expected value"],
      answer: [1, 3, 0, 2],
      why: "Optimists use maximax, the cautious maximin, those who fear missed chances minimax regret, and a risk-neutral manager with probabilities expected value.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6c-06", o: "c6c", type: "num", marks: 2, diff: 2,
      stem: "Crumbleigh Bakery bakes cakes each morning at $4 each and sells them at $10. Cakes not sold by closing are sold to a food charity shop for $1 each. What profit does the bakery make on a day when it bakes 300 cakes and demand is 200? Give your answer to the nearest $.",
      answer: { value: 900, dp: 0, unit: "$" },
      steps: [
        "Sales = 200 x $10 = $2,000.",
        "Leftover = 100 x $1 = $100.",
        "Cost of baking = 300 x $4 = $1,200.",
        "Profit = 2,000 + 100 - 1,200 = $900."
      ],
      why: "A payoff cell counts all units made, only the units demanded at full price, and the scrap value of the rest.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6c-07", o: "c6c", type: "mc", marks: 2, diff: 1,
      stem: "In a regret table, the regret for an option under a given outcome is:",
      options: [
        "the best payoff for that option less this payoff",
        "this payoff less the worst payoff for that outcome",
        "the payoff multiplied by its probability",
        "the best payoff for that outcome less this payoff"
      ],
      answer: 3,
      wrong: { 0: "Regret is measured within each outcome (column), not across an option's row.", 1: "Regret compares with the best payoff for the outcome, not the worst.", 2: "That is a step in an expected value, not a regret." },
      why: "Regret is the opportunity lost: how much better the best choice for that outcome would have done.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6c-08", o: "c6c", type: "match", marks: 2, diff: 3,
      stem: "Drummorven Ltd's profits ($'000) for three options are shown below. Which option does each rule choose?",
      table: { caption: "Drummorven Ltd: profit ($'000)", head: ["Option", "Low", "Medium", "High"], rows: [["P", "50", "70", "90"], ["Q", "60", "65", "75"], ["R", "20", "80", "120"]] },
      rows: ["Maximax", "Maximin", "Minimax regret"],
      cols: ["P", "Q", "R"],
      answer: [2, 1, 0],
      why: "Best outcomes 90, 75, 120: maximax R. Worst outcomes 50, 60, 20: maximin Q. Column bests 60, 80, 120; largest regrets P 30, Q 45, R 40: minimax regret P.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6c-09", o: "c6c", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) The maximax and maximin rules both ignore the probabilities of the outcomes. (2) The option with zero regret under one outcome is the best option for that outcome. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 2,
      wrong: { 0: "Statement 2 is also correct: zero regret means nothing better was available for that outcome.", 1: "Statement 1 is also correct: both look only at payoffs.", 3: "Both statements are correct." },
      why: "Maximax and maximin compare best or worst payoffs only. Regret is zero for the option that does best under that outcome.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6c-10", o: "c6c", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following statements about the maximin rule are correct?",
      options: [
        "It suits a risk-averse decision maker",
        "It chooses the option with the highest expected value",
        "It may reject an option with a much higher average result",
        "It chooses the option with the highest possible payoff",
        "It needs a regret table to apply"
      ],
      answer: [0, 2],
      wrong: { 1: "Maximin uses no probabilities, so no expected values.", 3: "That is maximax.", 4: "Regret tables are used for minimax regret." },
      why: "Maximin protects against the worst case, the choice of a cautious decision maker, and may give up a much better average to do so.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6c-11", o: "c6c", type: "mc", marks: 2, diff: 2,
      stem: "Beatrix, the owner of Orlecombe Crafts, says: 'I can't afford a bad year. I'll pick whichever plan leaves me best off if everything goes wrong.' Which decision rule is she describing?",
      options: ["Maximin", "Maximax", "Minimax regret", "Expected value"],
      answer: 0,
      wrong: { 1: "Maximax looks at what happens if everything goes right.", 2: "Minimax regret looks at the opportunity lost, not the worst result.", 3: "Expected value weights all outcomes by probability." },
      why: "Choosing the plan whose worst outcome is best is maximin, the rule of a risk-averse decision maker.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6c-12", o: "c6c", type: "num", marks: 2, diff: 2,
      stem: "Using Lowmoss Ltd's profits below, what is the regret of option Q if demand turns out to be high, in $'000? Give your answer to the nearest whole number.",
      table: { caption: "Lowmoss Ltd: profit ($'000)", head: ["Option", "Low", "Medium", "High"], rows: [["P", "40", "60", "85"], ["Q", "55", "62", "70"], ["R", "15", "75", "125"]] },
      answer: { value: 55, dp: 0, unit: "$'000" },
      steps: [
        "Best payoff if demand is high = R's 125.",
        "Regret of Q = 125 - 70 = 55."
      ],
      why: "Regret is the best payoff for the outcome that happened less the option's own payoff.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6c-13", o: "c6c", type: "mc", marks: 2, diff: 1,
      stem: "A decision rule that chooses the option with the best possible outcome, ignoring the risk of poor outcomes, is ________. Which word correctly completes this sentence?",
      options: ["maximin", "minimax regret", "maximax", "expected value"],
      answer: 2,
      wrong: { 0: "Maximin looks at the worst outcomes.", 1: "Minimax regret looks at the opportunity lost.", 3: "Expected value weights all outcomes by probability." },
      why: "Maximax is the optimist's rule: it compares only each option's best outcome.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6c-14", o: "c6c", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about decision rules true or false?",
      rows: [
        "Maximin and maximax always choose the same option.",
        "Minimax regret chooses the option whose largest regret is smallest.",
        "Expected value is the only one of the rules that uses probabilities.",
        "A risk seeker is most likely to use maximin."
      ],
      cols: ["True", "False"],
      answer: [1, 0, 0, 1],
      why: "The rules often disagree. Minimax regret takes each option's largest regret and picks the lowest. Only EV uses probabilities. A risk seeker uses maximax.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6c-15", o: "c6c", type: "mc", marks: 2, diff: 2,
      stem: "The probabilities of weak, average and strong demand for Hollinsford Ltd are 0.3, 0.5 and 0.2. Using the profits below, which level has the highest expected value?",
      table: { caption: "Hollinsford Ltd: profit ($'000)", head: ["Level", "Weak demand", "Average demand", "Strong demand"], rows: [["Small", "30", "40", "45"], ["Medium", "15", "55", "70"], ["Large", "(10)", "50", "110"], ["Extra large", "(40)", "35", "130"]] },
      options: ["Small, EV 38.0", "Medium, EV 46.0", "Large, EV 44.0", "Extra large, EV 31.5"],
      answer: 1,
      wrong: { 0: "Small's EV of 38.0 is below Medium's 46.0.", 2: "Large's EV of 44.0 is below Medium's 46.0.", 3: "Extra large's EV is only 31.5, dragged down by the loss if demand is weak." },
      why: "EV Medium = 0.3 x 15 + 0.5 x 55 + 0.2 x 70 = 4.5 + 27.5 + 14 = 46.0, the highest of the four.",
      rev: ['solve', 'fact']
    },

    // c6d: decision trees
    {
      id: "c6d-01", o: "c6d", type: "mc", marks: 2, diff: 1,
      stem: "In a decision tree, what do a square and a circle stand for?",
      options: [
        "Square: an outcome; circle: a decision",
        "Square: a payoff; circle: a probability",
        "Square: a decision; circle: a chance event",
        "Square: a cost; circle: a revenue"
      ],
      answer: 2,
      wrong: { 0: "The symbols are the other way round.", 1: "Payoffs sit at the ends of branches and probabilities on branches, not in the shapes.", 3: "Costs and revenues are written on branches and at the ends." },
      why: "A square is a decision point, where the business chooses; a circle is a chance point, where outcomes happen with probabilities.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6d-02", o: "c6d", type: "num", marks: 2, diff: 1,
      stem: "Launching a product would cost Tamberlyn Ltd $150,000. The launch would succeed (probability 0.6), giving returns of $500,000, or fail, giving a loss before the launch cost of $100,000. What is the expected value of launching, after the launch cost? Give your answer to the nearest $.",
      answer: { value: 110000, dp: 0, unit: "$" },
      steps: [
        "EV at the chance point = 0.6 x 500,000 + 0.4 x (-100,000) = 300,000 - 40,000 = $260,000.",
        "Less the launch cost: 260,000 - 150,000 = $110,000."
      ],
      why: "The chance point gives the EV of the outcomes; the cost on the launch branch is then deducted at the decision point.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6d-03", o: "c6d", type: "mc", marks: 2, diff: 1,
      stem: "How is a decision tree evaluated?",
      options: [
        "Right to left: EVs at circles, the best at squares",
        "From left to right, taking EVs at decision points",
        "From right to left, taking the best outcome at chance points",
        "From left to right, adding all the payoffs"
      ],
      answer: 0,
      wrong: { 1: "The tree is drawn left to right but evaluated right to left, and EVs belong at chance points.", 2: "At a chance point the business cannot choose: take the EV, not the best outcome.", 3: "Adding payoffs ignores probabilities and choices." },
      why: "Rolling back starts at the end payoffs: EVs at circles, the highest value at squares, until the first decision is reached.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6d-04", o: "c6d", type: "mc", marks: 2, diff: 2,
      stem: "Hanmarsh Ltd can expand its plant for $1.5m or not expand. Demand will be high (probability 0.6) or low (0.4). With expansion, profits are $4.0m (high) or $1.5m (low); without, $2.5m (high) or $1.8m (low). Using a decision tree, what should Hanmarsh do?",
      options: [
        "Expand, worth $3.0m",
        "Expand, worth $1.5m",
        "Do not expand, worth $2.5m",
        "Do not expand, worth $2.22m"
      ],
      answer: 3,
      wrong: { 0: "$3.0m is the EV of expanding before deducting its $1.5m cost.", 1: "Expanding is worth $1.5m after its cost, less than not expanding.", 2: "$2.5m is the profit if demand is high, not the EV." },
      why: "Expand: 0.6 x 4.0 + 0.4 x 1.5 = 3.0, less 1.5 = $1.5m. Do not expand: 0.6 x 2.5 + 0.4 x 1.8 = $2.22m. Not expanding has the higher value.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6d-05", o: "c6d", type: "num", marks: 2, diff: 3,
      stem: "Fellbrook Ltd can test-market a product for $20,000 before deciding whether to launch. The test will be favourable (probability 0.6) or unfavourable (0.4). After it, Fellbrook will launch or abandon (abandoning is worth $0). A launch gives $400,000 if demand is high and a loss of $200,000 if low. After a favourable test, P(high) = 0.8; after an unfavourable test, P(high) = 0.2. What is the expected value of the test-market route, after the test's cost? Give your answer to the nearest $.",
      answer: { value: 148000, dp: 0, unit: "$" },
      steps: [
        "Favourable: launch EV = 0.8 x 400,000 - 0.2 x 200,000 = $280,000, better than abandoning.",
        "Unfavourable: launch EV = 0.2 x 400,000 - 0.8 x 200,000 = -$80,000, so abandon: $0.",
        "EV before the test's cost = 0.6 x 280,000 + 0.4 x 0 = $168,000.",
        "Less the test cost: 168,000 - 20,000 = $148,000."
      ],
      why: "Roll back: value the launch decision after each test result first, choosing the better branch, then take the EV at the test's chance point and deduct its cost.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6d-06", o: "c6d", type: "mc", marks: 2, diff: 1,
      stem: "When rolling back a decision tree, the value placed on a decision point is ________. Which words correctly complete this sentence?",
      options: [
        "the average of all its branches",
        "the sum of all its branches",
        "the value of its best branch after costs",
        "the value of its first branch"
      ],
      answer: 2,
      wrong: { 0: "Averaging is for chance points, where probabilities apply.", 1: "Only one branch can be chosen, so the values are not added.", 3: "The order in which branches are drawn does not matter." },
      why: "At a decision point the business picks one branch, so the point is worth the best branch's value after its costs; the others are blocked off.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6d-07", o: "c6d", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about decision trees true or false?",
      rows: [
        "The probabilities on the branches from a chance point add up to 1.",
        "A cost is deducted on the branch where it is paid.",
        "Decision trees take account of the decision maker's attitude to risk.",
        "A decision tree can show a series of decisions made over time."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "Branches from a chance point cover every outcome. Costs are deducted where incurred. Trees use EV, which is risk neutral. Trees suit multi-stage decisions.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6d-08", o: "c6d", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are limitations of decision trees?",
      options: [
        "The probabilities and payoffs are often estimates",
        "They cannot show more than one decision",
        "They rely on expected values, which ignore risk",
        "They cannot include costs",
        "They can only show two outcomes at a chance point"
      ],
      answer: [0, 2],
      wrong: { 1: "Showing several decisions in sequence is a main strength of trees.", 3: "Costs are shown on branches and deducted when rolling back.", 4: "A chance point may have any number of outcomes." },
      why: "A tree is only as reliable as its estimates, and rolling back with EVs treats the decision maker as risk neutral.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6d-09", o: "c6d", type: "mc", marks: 2, diff: 1,
      stem: "A chance point in a decision tree has three branches. Two have probabilities of 0.25 and 0.40. What is the probability on the third branch?",
      options: ["0.65", "0.35", "0.60", "0.15"],
      answer: 1,
      wrong: { 0: "0.65 is the total of the two given probabilities, not what remains.", 2: "This deducts only 0.40 from 1, leaving out the 0.25 branch.", 3: "0.15 is the difference between the two given probabilities." },
      why: "The outcomes at a chance point cover every possibility, so their probabilities add up to 1: 1 - 0.25 - 0.40 = 0.35.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6d-10", o: "c6d", type: "num", marks: 2, diff: 2,
      stem: "A chance point in Quillfoot Ltd's decision tree leads to profits of $800,000 (probability 0.25), $300,000 (0.40) and a loss of $200,000 (0.35). What is the expected value at this point? Give your answer to the nearest $.",
      answer: { value: 250000, dp: 0, unit: "$" },
      steps: [
        "EV = 0.25 x 800,000 + 0.40 x 300,000 + 0.35 x (-200,000).",
        "= 200,000 + 120,000 - 70,000 = $250,000."
      ],
      why: "At a chance point, each outcome is weighted by its probability and the results added, losses as negatives.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6d-11", o: "c6d", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements about decision trees. (1) The probability of reaching an end point is the product of the probabilities along its path. (2) A tree should be evaluated from left to right. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: trees are evaluated from right to left.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: joint probabilities multiply." },
      why: "Joint probabilities multiply along a path. Trees are drawn left to right but rolled back from right to left.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6d-12", o: "c6d", type: "mc", marks: 2, diff: 2,
      stem: "At a decision point in Stavenley Ltd's tree there are three options, valued as below at their chance points. Which option should be chosen, and what is the decision point worth?",
      table: { caption: "Stavenley Ltd: options", head: ["Option", "EV at chance point", "Cost of option"], rows: [["A", "$340,000", "$100,000"], ["B", "$290,000", "$40,000"], ["C", "$200,000", "$0"]] },
      options: ["A, worth $340,000", "B, worth $250,000", "A, worth $240,000", "C, worth $200,000"],
      answer: 1,
      wrong: { 0: "$340,000 is A's EV before its $100,000 cost.", 2: "A's net value of $240,000 is below B's $250,000.", 3: "C has no cost, but its $200,000 is the lowest net value." },
      why: "Net values: A 340,000 - 100,000 = $240,000; B 290,000 - 40,000 = $250,000; C $200,000. Choose B.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6d-13", o: "c6d", type: "num", marks: 2, diff: 2,
      stem: "Upgrading a machine would cost Brackenholt Ltd $80,000. The upgrade will succeed (probability 0.75), saving $200,000, or partly fail, saving $40,000. What is the expected net benefit of upgrading? Give your answer to the nearest $.",
      answer: { value: 80000, dp: 0, unit: "$" },
      steps: [
        "EV of savings = 0.75 x 200,000 + 0.25 x 40,000 = 150,000 + 10,000 = $160,000.",
        "Net benefit = 160,000 - 80,000 = $80,000."
      ],
      why: "The probability of partial failure is 1 - 0.75 = 0.25. The EV of savings less the upgrade cost gives the net benefit.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6d-14", o: "c6d", type: "mc", marks: 2, diff: 2,
      stem: "In a two-stage tree, a survey is favourable with probability 0.7. If it is favourable, demand is high with probability 0.6. What is the probability that the survey is favourable and demand is high?",
      options: ["0.42", "0.60", "1.30", "0.28"],
      answer: 0,
      wrong: { 1: "0.60 is the probability of high demand once the survey is favourable, not both together.", 2: "Probabilities along a path are multiplied, not added.", 3: "0.28 is 0.7 x 0.4, the chance of a favourable survey and low demand." },
      why: "The probability of reaching an end point is the product of the probabilities along its path: 0.7 x 0.6 = 0.42.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6d-15", o: "c6d", type: "mc", marks: 2, diff: 2,
      stem: "Gwendolyn manages Kelderby Ltd and has drawn a decision tree with three stages. Which of the following is NOT a benefit of using the tree?",
      options: [
        "It sets out the order in which decisions are made",
        "It shows every option and outcome considered",
        "It removes the need to estimate probabilities",
        "It shows which later choice to make after each outcome"
      ],
      answer: 2,
      wrong: { 0: "Laying out the sequence of decisions is a key benefit.", 1: "Making every option visible is a benefit.", 3: "Rolling back shows the best choice at each later decision point." },
      why: "A tree needs a probability for every chance outcome; estimating them is one of its main difficulties, not something it removes.",
      rev: ["solve", "fact"]
    },

    // c6e: the value of perfect and imperfect information
    {
      id: "c6e-01", o: "c6e", type: "num", marks: 2, diff: 2,
      stem: "Harnwood Ltd must choose option A or B. Its profits ($'000) for low, medium and high demand, with probabilities 0.25, 0.50 and 0.25, are below. What is the value of perfect information about demand, in $'000? Give your answer to one decimal place.",
      table: { caption: "Harnwood Ltd: profit ($'000)", head: ["Option", "Low (0.25)", "Medium (0.50)", "High (0.25)"], rows: [["A", "100", "60", "20"], ["B", "40", "70", "90"]] },
      answer: { value: 15, dp: 1, unit: "$'000" },
      steps: [
        "EV A = 25 + 30 + 5 = 60.0; EV B = 10 + 35 + 22.5 = 67.5. Without information choose B: 67.5.",
        "With perfect information: low, A 100; medium, B 70; high, B 90.",
        "EV with perfect information = 0.25 x 100 + 0.50 x 70 + 0.25 x 90 = 25 + 35 + 22.5 = 82.5.",
        "VPI = 82.5 - 67.5 = 15.0."
      ],
      why: "Knowing demand in advance, Harnwood would pick A when demand is low and B otherwise. That raises the EV from 67.5 to 82.5.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6e-02", o: "c6e", type: "mc", marks: 2, diff: 1,
      stem: "The value of perfect information is:",
      options: [
        "the EV with perfect information",
        "the highest payoff in the table",
        "the EV without information less its cost",
        "the EV with it less the EV without it"
      ],
      answer: 3,
      wrong: { 0: "The EV without information must be deducted.", 1: "The highest payoff is the maximax figure, not a value of information.", 2: "This mixes the EV without information with a cost; it does not measure the gain from knowing the outcome." },
      why: "Perfect information is worth the rise in expected value it brings: the EV when the best option is picked for each outcome, less the EV of the best option chosen now.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6e-03", o: "c6e", type: "num", marks: 2, diff: 2,
      stem: "Pinnacombe Ltd can place a big or a small order before the season. Demand will be high (probability 0.4) or low (0.6). A big order earns $80,000 if demand is high and $10,000 if low; a small order earns $50,000 if high and $35,000 if low. What is the value of perfect information about demand? Give your answer to the nearest $.",
      answer: { value: 12000, dp: 0, unit: "$" },
      steps: [
        "EV big = 0.4 x 80,000 + 0.6 x 10,000 = $38,000; EV small = 0.4 x 50,000 + 0.6 x 35,000 = $41,000. Choose small.",
        "With perfect information: high, big order $80,000; low, small order $35,000.",
        "EV with perfect information = 0.4 x 80,000 + 0.6 x 35,000 = 32,000 + 21,000 = $53,000.",
        "VPI = 53,000 - 41,000 = $12,000."
      ],
      why: "Without information the small order is best on EV. Knowing demand would let Pinnacombe switch to the big order when demand is high.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6e-04", o: "c6e", type: "mc", marks: 2, diff: 3,
      stem: "Corravel Ltd can build a large or small plant. Demand will be high or low, each with probability 0.5, unless it buys a consultant's forecast. Profits ($'000): large 500 (high) or -100 (low); small 200 (high) or 100 (low). The forecast says 'good' or 'poor', each with probability 0.5; after 'good', P(high) = 0.8; after 'poor', P(high) = 0.2. What is the most Corravel should pay for the forecast?",
      options: ["$100,000", "$50,000", "$250,000", "$200,000"],
      answer: 1,
      wrong: { 0: "$100,000 is the value of perfect information; the forecast can be wrong, so it is worth less.", 2: "$250,000 is the EV with the forecast; the EV without it must be deducted.", 3: "$200,000 is the EV without the forecast (large plant)." },
      why: "Without it: large 0.5 x 500 - 0.5 x 100 = 200. 'Good': large 380. 'Poor': small 120. EV with forecast = 0.5 x 380 + 0.5 x 120 = 250. Value = 250 - 200 = $50,000.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6e-05", o: "c6e", type: "mc", marks: 2, diff: 2,
      stem: "How does the value of imperfect information compare with the value of perfect information about the same decision?",
      options: [
        "It is always greater",
        "It is always equal",
        "It is less than or equal to it",
        "It can be greater or less, depending on cost"
      ],
      answer: 2,
      wrong: { 0: "Information that can be wrong cannot be worth more than information that is always right.", 1: "It equals VPI only if the forecast is never wrong.", 3: "The cost of the information does not change its value; it is compared with it." },
      why: "Perfect information gives the best possible choice for every outcome. A forecast that is sometimes wrong can at best match it.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6e-06", o: "c6e", type: "match", marks: 2, diff: 2,
      stem: "Are the following statements about the value of information true or false?",
      rows: [
        "If the same option is best under every outcome, perfect information has no value.",
        "The EV with perfect information uses the best payoff for each outcome.",
        "A survey costing more than the value of perfect information may still be worth buying.",
        "The value of information assumes a risk-neutral decision maker."
      ],
      cols: ["True", "False"],
      answer: [0, 0, 1, 0],
      why: "If one option is always best, knowing the outcome changes nothing. EV with PI takes each column's best. No information is worth more than VPI. The method uses EVs, which are risk neutral.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6e-07", o: "c6e", type: "mr", marks: 2, diff: 2,
      stem: "Which TWO of the following are limitations of the value of perfect information as a guide to buying research?",
      options: [
        "Perfect information is rarely available in practice",
        "It cannot be calculated without a decision tree",
        "It rests on estimated probabilities and payoffs",
        "It is always larger than the EV without information",
        "It ignores the payoffs of the options"
      ],
      answer: [0, 2],
      wrong: { 1: "VPI can be worked straight from a payoff table.", 3: "VPI is the difference between two EVs and is usually much smaller than either.", 4: "It is built from the payoffs." },
      why: "Real research is never certain, so VPI is only a ceiling; and like any EV figure it is only as good as the estimates behind it.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6e-08", o: "c6e", type: "mc", marks: 2, diff: 2,
      stem: "Consider these two statements. (1) The value of perfect information is the most a business should pay for any forecast. (2) A forecast worth less than its cost should still be bought if it reduces uncertainty. Which is correct?",
      options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      answer: 0,
      wrong: { 1: "Statement 2 is wrong: on EV grounds a forecast that costs more than it is worth lowers expected profit.", 2: "Statement 2 is wrong, so both cannot be correct.", 3: "Statement 1 is correct: no forecast can be worth more than perfect information." },
      why: "VPI is the ceiling on what any information is worth. A forecast that costs more than its value reduces expected profit, however much comfort it gives.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6e-09", o: "c6e", type: "num", marks: 2, diff: 2,
      stem: "Ellwick Ltd's profits ($'000) for three options are below. The probabilities of states 1, 2 and 3 are 0.2, 0.5 and 0.3. What is the value of perfect information, in $'000? Give your answer to the nearest whole number.",
      table: { caption: "Ellwick Ltd: profit ($'000)", head: ["Option", "State 1 (0.2)", "State 2 (0.5)", "State 3 (0.3)"], rows: [["X", "200", "150", "100"], ["Y", "100", "180", "160"], ["Z", "50", "120", "260"]] },
      answer: { value: 50, dp: 0, unit: "$'000" },
      steps: [
        "EV X = 40 + 75 + 30 = 145; EV Y = 20 + 90 + 48 = 158; EV Z = 10 + 60 + 78 = 148. Choose Y: 158.",
        "Best per state: 200 (X), 180 (Y), 260 (Z).",
        "EV with perfect information = 0.2 x 200 + 0.5 x 180 + 0.3 x 260 = 40 + 90 + 78 = 208.",
        "VPI = 208 - 158 = 50."
      ],
      why: "Perfect information lets Ellwick choose X, Y or Z to suit each state, lifting the EV from 158 to 208.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6e-10", o: "c6e", type: "mc", marks: 2, diff: 2,
      stem: "Rosalind, finance director of Thornwade Leisure, has worked out that perfect information about next summer's demand would be worth $15,000. A research agency offers a survey for $20,000. What should she advise?",
      options: [
        "Buy it, as research always reduces risk",
        "Buy it, as $20,000 is small next to the project",
        "Reject it, as it costs more than VPI",
        "Reject it, as perfect information is worth nothing"
      ],
      answer: 2,
      wrong: { 0: "Reducing risk does not justify paying more than the information can add to expected profit.", 1: "The comparison is with the value of the information, not the size of the project.", 3: "Perfect information is worth $15,000, not nothing." },
      why: "No survey can be worth more than perfect information. At $20,000 it costs more than the $15,000 ceiling, so on EV grounds it should be rejected.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6e-11", o: "c6e", type: "mc", marks: 2, diff: 1,
      stem: "To find the expected value with perfect information, take ________, weight each by its probability and add them. Which words correctly complete this sentence?",
      options: [
        "the best payoff for each outcome",
        "the best payoff for each option",
        "the worst payoff for each outcome",
        "the average payoff for each option"
      ],
      answer: 0,
      wrong: { 1: "Each option's best payoff is what maximax compares.", 2: "Worst payoffs are not chosen when the outcome is known in advance.", 3: "Average payoffs per option are a step towards EVs without information." },
      why: "With perfect information the business always picks the best option for the outcome it knows is coming, so the best payoff in each column is weighted.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6e-12", o: "c6e", type: "num", marks: 2, diff: 3,
      stem: "Wenmarrow Toys may launch a new game. A launch earns $300,000 if demand is high and loses $150,000 if low; not launching earns nothing. A survey will be 'good' (probability 0.4) or 'bad' (0.6). After 'good', P(high) = 0.75; after 'bad', P(high) = 0.25. Without the survey, P(high) = 0.45. What is the value of the survey? Give your answer to the nearest $.",
      answer: { value: 22500, dp: 0, unit: "$" },
      steps: [
        "Without the survey: launch EV = 0.45 x 300,000 - 0.55 x 150,000 = $52,500, better than not launching.",
        "After 'good': launch EV = 0.75 x 300,000 - 0.25 x 150,000 = $187,500: launch.",
        "After 'bad': launch EV = 0.25 x 300,000 - 0.75 x 150,000 = -$37,500: do not launch ($0).",
        "EV with the survey = 0.4 x 187,500 + 0.6 x 0 = $75,000.",
        "Value of the survey = 75,000 - 52,500 = $22,500."
      ],
      why: "The survey is worth something because a 'bad' result would stop a launch that would lose money on average; the gain in EV is its value.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6e-13", o: "c6e", type: "mc", marks: 2, diff: 2,
      stem: "Orlinbrook Ltd must choose option A or B. Using its profits below (probabilities 0.25, 0.50 and 0.25), what is the expected value with perfect information, in $'000?",
      table: { caption: "Orlinbrook Ltd: profit ($'000)", head: ["Option", "Low (0.25)", "Medium (0.50)", "High (0.25)"], rows: [["A", "120", "70", "30"], ["B", "50", "80", "100"]] },
      options: ["77.5", "100.0", "17.5", "95.0"],
      answer: 3,
      wrong: { 0: "77.5 is the EV of B, the best choice without information.", 1: "This is a simple average of the column bests, ignoring the probabilities.", 2: "17.5 is the value of perfect information, not the EV with it." },
      why: "Best per outcome: 120 (A), 80 (B), 100 (B). EV with perfect information = 0.25 x 120 + 0.50 x 80 + 0.25 x 100 = 30 + 40 + 25 = 95.0.",
      rev: ['solve', 'fact']
    },
    {
      id: "c6e-14", o: "c6e", type: "match", marks: 2, diff: 3,
      stem: "For Ivymead Ltd, perfect information about demand is worth $30,000. A market survey, which can be wrong, is worth $18,000 before its cost. On expected values, should it buy each offer?",
      rows: [
        "A guaranteed-perfect forecast costing $25,000",
        "The survey, at a price of $22,000",
        "The survey, at a price of $12,000",
        "Any forecast costing $35,000"
      ],
      cols: ["Yes", "No"],
      answer: [0, 1, 0, 1],
      why: "Buy information only if its value exceeds its cost: $30,000 > $25,000, yes; $18,000 < $22,000, no; $18,000 > $12,000, yes; nothing is worth more than $30,000, so $35,000 is never worth paying.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6e-15", o: "c6e", type: "mc", marks: 2, diff: 2,
      stem: "Which of the following would NOT raise the value of information about demand for a decision?",
      options: [
        "A wider gap between the payoffs of the options",
        "Different options being best under different outcomes",
        "Greater uncertainty about which outcome will happen",
        "A higher price charged for the information"
      ],
      answer: 3,
      wrong: { 0: "The more there is to lose by choosing wrongly, the more information is worth.", 1: "Information is valuable only if it could change the choice.", 2: "More uncertainty means more to gain from knowing the outcome." },
      why: "The price of information is compared with its value; it does not change the value, which depends on the payoffs and probabilities.",
      rev: ["solve", "fact"]
    },
,
    {
      id: "c6b-16", o: "c6b", type: "num", marks: 2, diff: 1,
      stem: "Halworth Catering Co has been offered a food stall at a three-day music festival. The profit depends on the weather: if it is sunny, the stall would make $48,000; if the weather is mixed, $20,000; if it is wet, attendance falls and the stall would make a loss of $15,000. From past festivals, Halworth puts the chances at 35% sunny, 45% mixed and 20% wet. What is the expected profit from taking the stall? Give your answer to the nearest $.",
      answer: { value: 22800, dp: 0, unit: "$" },
      steps: [
        "Sunny: 0.35 × $48,000 = $16,800.",
        "Mixed: 0.45 × $20,000 = $9,000.",
        "Wet: 0.20 × −$15,000 = −$3,000.",
        "Expected profit = $16,800 + $9,000 − $3,000 = $22,800."
      ],
      why: "An expected value weights each outcome by its probability and adds them, keeping the loss as a negative. It is the average profit over many such festivals, not what one festival will make.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6c-16", o: "c6c", type: "mc", marks: 2, diff: 2,
      stem: "Moreton Hire Co is choosing one of four plans for its fleet of party marquees next season. The profits of each plan, in $'000, depend on whether demand is low, medium or high, and the directors cannot estimate the probabilities. One director, Bethan, says she wants the plan that would leave the company least regretting its choice whatever happens. Which plan does the minimax regret rule select?",
      table: { caption: "Moreton Hire Co: profit by plan ($'000)", head: ["Plan", "Low demand", "Medium demand", "High demand"], rows: [["Plan 1", "50", "70", "90"], ["Plan 2", "30", "90", "120"], ["Plan 3", "10", "60", "150"], ["Plan 4", "40", "80", "100"]] },
      options: ["Plan 1", "Plan 2", "Plan 3", "Plan 4"],
      answer: 1,
      wrong: { 0: "Plan 1 has the best worst outcome ($50,000): that is the maximin choice, and its regret if demand is high is $60,000.", 2: "Plan 3 has the best possible outcome: that is the maximax choice, with a regret of $40,000 if demand is low.", 3: "Plan 4's largest regret is $50,000, if demand is high." },
      why: "Regret = best profit in that state less the plan's profit. Largest regrets: Plan 1 $60,000, Plan 2 $30,000 (high: 150 − 120), Plan 3 $40,000, Plan 4 $50,000. The smallest maximum regret is Plan 2.",
      rev: ["solve", "fact"]
    },
    {
      id: "c6e-16", o: "c6e", type: "num", marks: 2, diff: 2,
      stem: "Morland Toys Co must choose a small or a large first production run of a new toy before it knows how well the toy will sell. It estimates a 40% chance of weak demand and a 60% chance of strong demand. A small run would make $60,000 with weak demand and $80,000 with strong demand; a large run would make $20,000 with weak demand and $150,000 with strong demand. What is the value of perfect information about demand? Give your answer in $'000.",
      answer: { value: 16, dp: 0, unit: "$'000" },
      steps: [
        "Without information: EV small = 0.4 × 60 + 0.6 × 80 = 72; EV large = 0.4 × 20 + 0.6 × 150 = 98. Choose large: 98.",
        "With perfect information: weak → small 60; strong → large 150. EV = 0.4 × 60 + 0.6 × 150 = 24 + 90 = 114.",
        "Value of perfect information = 114 − 98 = 16, so $16,000."
      ],
      why: "The value of perfect information is the expected profit when the best choice can be made for each outcome, less the expected profit of the best choice made without it.",
      rev: ["solve", "fact"]
    }
  ],
  mtq: [
    {
      id: "mtq-c6-01", area: "c", o: ["c6b", "c6c", "c6e"],
      scenario: "Farrowdale Ltd has developed a smart bird feeder and must decide how to launch it: nationally, regionally, or not at all. The marketing team has estimated the profit of each choice for three levels of demand, with the probabilities shown below. Farrowdale's managing director, Callum, says the board is risk neutral and will use expected values unless the figures are close. A research agency has offered to forecast demand before the decision is made. All figures are in $'000.",
      table: { caption: "Farrowdale Ltd: profit ($'000)", head: ["Choice", "High (0.5)", "Medium (0.3)", "Low (0.2)"], rows: [["Launch nationally", "900", "300", "(600)"], ["Launch regionally", "400", "250", "(50)"], ["Do not launch", "0", "0", "0"]] },
      items: [
        {
          id: "mtq-c6-01-1", type: "num", marks: 2, diff: 1,
          stem: "What is the expected profit of launching nationally, in $'000? Give your answer to the nearest whole number.",
          answer: { value: 420, dp: 0, unit: "$'000" },
          steps: [
            "EV = 0.5 x 900 + 0.3 x 300 + 0.2 x (-600).",
            "= 450 + 90 - 120 = 420."
          ],
          why: "Each profit is weighted by its probability; the loss if demand is low counts as a negative.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c6-01-2", type: "mc", marks: 2, diff: 2,
          stem: "On expected values, which choice should Farrowdale make?",
          options: ["Launch regionally, EV 265", "Launch nationally, EV 420", "Do not launch, EV 0", "Launch regionally, EV 600"],
          answer: 1,
          wrong: { 0: "Regional launch has an EV of 265 (200 + 75 - 10), below the national 420.", 2: "Not launching earns nothing, below both launch options.", 3: "600 is the simple total of the regional profits, ignoring the probabilities." },
          why: "EV national = 420; EV regional = 0.5 x 400 + 0.3 x 250 + 0.2 x (-50) = 265; not launching = 0. A risk-neutral board launches nationally.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c6-01-3", type: "num", marks: 2, diff: 2,
          stem: "What is the value of perfect information about demand, in $'000? Give your answer to the nearest whole number.",
          answer: { value: 120, dp: 0, unit: "$'000" },
          steps: [
            "Best choice for each level: high, national 900; medium, national 300; low, do not launch 0.",
            "EV with perfect information = 0.5 x 900 + 0.3 x 300 + 0.2 x 0 = 540.",
            "VPI = 540 - 420 = 120."
          ],
          why: "Knowing demand would let Farrowdale avoid the national launch's loss when demand is low; that lifts the EV by 120.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c6-01-4", type: "mc", marks: 2, diff: 1,
          stem: "If the board were risk averse and used the maximin rule instead, which choice would it make?",
          options: ["Launch nationally", "Launch regionally", "Do not launch"],
          answer: 2,
          wrong: { 0: "Launching nationally has the worst outcome of all: a loss of 600.", 1: "Launching regionally could lose 50, worse than not launching." },
          why: "Worst outcomes: national -600, regional -50, no launch 0. Maximin picks the highest worst outcome: do not launch.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c6-01-5", type: "match", marks: 2, diff: 2,
          stem: "Are the following statements about Farrowdale's decision true or false?",
          rows: [
            "Farrowdale will make a profit of exactly $420,000 if it launches nationally.",
            "Farrowdale should not pay $150,000 for the agency's forecast.",
            "A Monte Carlo simulation could show the range of possible profits.",
            "The maximax rule would also choose to launch nationally."
          ],
          cols: ["True", "False"],
          answer: [1, 0, 0, 0],
          why: "420 is a long-run average; the actual result will be 900, 300 or -600. No forecast is worth more than the VPI of 120. Simulation shows the spread of outcomes. Maximax picks the best best outcome: 900, national.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    },
    {
      id: "mtq-c6-02", area: "c", o: ["c6b", "c6c", "c6e"],
      scenario: "Pellow Events Co supplies staging, lighting and sound to summer festivals. Each spring it must decide how much equipment to hire in for the season from a specialist supplier, before festival organisers have confirmed their bookings. The supplier offers three package sizes: small, medium and large. If Pellow hires too little, it must turn work away; if it hires too much, it pays for equipment that stands idle in its warehouse. Pellow's operations manager, Sian, has estimated the season's profit for each package under three levels of demand, shown in the table, and from the last eight seasons she puts the chances of low, medium and high demand at 30%, 50% and 20%. The three directors do not agree. Tom says the company has had two hard years and cannot afford a bad season, so it should choose the package whose worst outcome is best. Anya says a strong season would let Pellow buy its own equipment, and wants the package with the highest possible profit. Rhys says the decision should be made on the average result over many seasons, since the company will face the same choice every spring. Sian adds that a market research agency has offered to survey festival organisers before the package must be chosen.",
      table: { caption: "Pellow Events Co: season profit by package ($'000)", head: ["Package", "Low demand (30%)", "Medium demand (50%)", "High demand (20%)"], rows: [["Small", "120", "120", "120"], ["Medium", "80", "180", "180"], ["Large", "30", "140", "260"]] },
      items: [
        {
          id: "mtq-c6-02-1", type: "num", marks: 2, diff: 1,
          stem: "Using Sian's probabilities, what is the expected profit of the package that Rhys's approach would choose? Give your answer in $'000.",
          answer: { value: 150, dp: 0, unit: "$'000" },
          steps: [
            "EV small = 120.",
            "EV medium = 0.3 × 80 + 0.5 × 180 + 0.2 × 180 = 24 + 90 + 36 = 150.",
            "EV large = 0.3 × 30 + 0.5 × 140 + 0.2 × 260 = 9 + 70 + 52 = 131.",
            "Rhys's expected value rule chooses medium: 150, so $150,000."
          ],
          why: "Rhys is risk-neutral: he would choose the package with the highest expected value, which suits a decision repeated every season.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c6-02-2", type: "mc", marks: 2, diff: 1,
          stem: "Which package would Tom's approach select, and what is the name of the rule he is using?",
          options: ["Large, by the maximax rule", "Medium, by the expected value rule", "Small, by the maximin rule", "Medium, by the maximin rule"],
          answer: 2,
          wrong: { 0: "Maximax, choosing the best possible outcome, is Anya's approach.", 1: "Expected value is Rhys's approach.", 3: "Medium's worst outcome is $80,000, below small's $120,000." },
          why: "Tom wants the best worst case: maximin. The worst outcomes are small $120,000, medium $80,000 and large $30,000, so small is chosen.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c6-02-3", type: "mc", marks: 2, diff: 2,
          stem: "If the directors instead used the minimax regret rule, which package would they choose?",
          options: ["Small, with a largest regret of $140,000", "Medium, with a largest regret of $80,000", "Large, with a largest regret of $90,000", "Small, with a largest regret of $60,000"],
          answer: 1,
          wrong: { 0: "Small's largest regret is $140,000, if demand is high, which is the highest of the three.", 2: "Large's largest regret is $90,000, if demand is low, more than medium's.", 3: "$60,000 is small's regret only if demand is medium; its largest regret is $140,000." },
          why: "Regrets: low (best 120) small 0, medium 40, large 90; medium (best 180) small 60, medium 0, large 40; high (best 260) small 140, medium 80, large 0. The smallest largest regret is medium's $80,000.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c6-02-4", type: "mc", marks: 2, diff: 3,
          stem: "The agency's survey would tell Pellow with certainty which level of demand will occur, and would cost $30,000. Using Sian's probabilities, should Pellow buy the survey?",
          options: ["Yes: it is worth $178,000", "No: it is worth $28,000", "Yes: it is worth $47,000", "No: it is worth $8,000"],
          answer: 1,
          wrong: { 0: "$178,000 is the expected profit with perfect information, not the value of the information.", 2: "This compares with the large package's EV of $131,000; the best choice without information is medium, $150,000.", 3: "This compares with an EV of $170,000, which no package has." },
          why: "With perfect information: 0.3 × 120 + 0.5 × 180 + 0.2 × 260 = 36 + 90 + 52 = 178. Without it the best EV is 150. The information is worth $28,000, less than its $30,000 cost.",
          rev: ["solve", "fact"]
        },
        {
          id: "mtq-c6-02-5", type: "match", marks: 2, diff: 2,
          stem: "For each director, identify the attitude to risk that their approach shows.",
          rows: ["Tom", "Anya", "Rhys"],
          cols: ["Risk-averse", "Risk-seeking", "Risk-neutral"],
          answer: [0, 1, 2],
          why: "Tom guards against the worst outcome (risk-averse, maximin); Anya chases the best outcome (risk-seeking, maximax); Rhys accepts the average over many seasons (risk-neutral, expected value).",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ],
  cr: [
    {
      id: "cr-c6-01", area: "c", o: ["c6b", "c6c", "c6e"],
      scenario: "Morvenna Co makes outdoor furniture. It is launching a range of patio heaters for the coming winter and must decide now how many to make, because its supplier of heating units needs orders six months ahead and will not take extra orders later. It has narrowed the choice to three production levels: small (5,000 heaters), medium (8,000) or large (12,000). Demand depends on the weather and on how much households are willing to spend, and Morvenna's sales team, using the results of the last ten winters for similar products, has estimated it as low (probability 0.3), medium (0.5) or high (0.2). Heaters not sold by the end of the winter will be sold to a discount chain at well below cost, and if demand exceeds the number made, the extra sales are lost. The management accountant has worked out the profit for each combination of production level and demand, shown below in $'000. The board is divided. The finance director, Esther, points out that Morvenna made a loss last year, that its bank has warned it about its overdraft, and that she does not want to take risks this year. The sales director, Daniel, believes the heaters will be a great success and wants to make as many as possible. The chief executive wants a recommendation that the whole board can support. A market research agency, Tellwyn Insight, has offered to survey 2,000 households before the order is placed, for a fee of $35,000. It says its forecasts of demand for seasonal products have been right about 80% of the time. The decision must be made within three weeks.",
      table: {
        caption: "Morvenna Co: profit for each production level and level of demand ($'000)",
        head: ["Production level", "Low demand (0.3)", "Medium demand (0.5)", "High demand (0.2)"],
        rows: [
          ["Small: 5,000 heaters", "120", "140", "150"],
          ["Medium: 8,000 heaters", "80", "180", "210"],
          ["Large: 12,000 heaters", "20", "150", "290"]
        ]
      },
      items: [
        {
          id: "cr-c6-01-1", type: "fill", marks: 5, diff: 2, unit: "$'000",
          stem: "Calculate the expected profit of each production level, the expected profit with perfect information about demand, and the value of perfect information.",
          lines: [
            { t: "Expected profit", head: true },
            { t: "Small", gap: { value: 136, dp: 0 } },
            { t: "Medium", gap: { value: 156, dp: 0 } },
            { t: "Large", gap: { value: 139, dp: 0 } },
            { t: "Perfect information", head: true },
            { t: "Expected profit with perfect information", gap: { value: 184, dp: 0 } },
            { t: "Value of perfect information", gap: { value: 28, dp: 0 }, total: true }
          ],
          steps: [
            "Small = 0.3 x 120 + 0.5 x 140 + 0.2 x 150 = 36 + 70 + 30 = 136.",
            "Medium = 0.3 x 80 + 0.5 x 180 + 0.2 x 210 = 24 + 90 + 42 = 156.",
            "Large = 0.3 x 20 + 0.5 x 150 + 0.2 x 290 = 6 + 75 + 58 = 139.",
            "With perfect information: low, small 120; medium, medium 180; high, large 290. EV = 36 + 90 + 58 = 184.",
            "Without information the best EV is medium, 156. VPI = 184 - 156 = 28, so $28,000."
          ],
          why: "EVs weight each profit by its probability. Perfect information lets Morvenna pick the best level for each level of demand; its value is the rise over the best EV now.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-c6-01-2", type: "fill", marks: 4, diff: 2, unit: "$'000",
          stem: "Identify the production level chosen by the maximax and maximin rules, and complete the regret working to find the level chosen by the minimax regret rule.",
          lines: [
            { t: "Level chosen by maximax", gap: { choose: ["Small", "Medium", "Large"], answer: 2 } },
            { t: "Level chosen by maximin", gap: { choose: ["Small", "Medium", "Large"], answer: 0 } },
            { t: "Largest regret", head: true },
            { t: "Small", gap: { value: 140, dp: 0 } },
            { t: "Medium", gap: { value: 80, dp: 0 } },
            { t: "Large", gap: { value: 100, dp: 0 } },
            { t: "Level chosen by minimax regret", gap: { choose: ["Small", "Medium", "Large"], answer: 1 } }
          ],
          steps: [
            "Maximax: best outcomes small 150, medium 210, large 290: choose large.",
            "Maximin: worst outcomes small 120, medium 80, large 20: choose small.",
            "Best in each column: low 120, medium 180, high 290.",
            "Regrets: small 0, 40, 140 (largest 140); medium 40, 0, 80 (largest 80); large 100, 30, 0 (largest 100).",
            "Minimax regret: the smallest largest regret is medium's 80: choose medium."
          ],
          why: "Maximax compares best outcomes and maximin worst outcomes. Regret is measured down each column against its best payoff; minimax regret picks the option whose worst regret is smallest.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-c6-01-3", type: "write", marks: 5, diff: 2,
          stem: "Using your results above, explain what each of the decision rules (expected value, maximax, maximin and minimax regret) says about the attitude to risk of the person using it, and advise the board which production level to choose.",
          guide: [
            { p: "Expected value suits a risk-neutral decision maker: it looks at the long-run average and ignores the spread; it points to medium.", m: 1 },
            { p: "Maximax is the rule of an optimist or risk seeker, looking only at the best outcome; it points to large, Daniel's view.", m: 1 },
            { p: "Maximin is the rule of a pessimist or risk-averse decision maker, protecting against the worst outcome; it points to small, Esther's view.", m: 1 },
            { p: "Minimax regret suits someone who wants to limit the opportunity lost by choosing wrongly; it points to medium.", m: 1 },
            { p: "EV is a weak guide for a one-off decision like this season's order: the actual profit will be one of the table's figures, not the EV.", m: 1 },
            { p: "Every option makes a profit in every case, so even large does not risk a loss; the risk is of a lower profit, which matters given last year's loss and the bank's warning.", m: 1 },
            { p: "Medium is best on EV and minimax regret, and its worst outcome (80) is still a profit: a balanced choice the whole board could support.", m: 1 },
            { p: "Large depends on high demand, with a probability of only 0.2, and earns least if demand is low (20); unsold heaters sell well below cost.", m: 1 },
            { p: "Clear recommendation (medium, or small if the board's overriding aim is safety), with a reason linked to the board's position.", m: 1 }
          ],
          model: "Expected value weights each profit by its probability and suits a risk-neutral decision maker, who cares only about the average result over many repeats; it points to the medium level (EV $156,000). Maximax looks only at the best outcome of each option and is the rule of an optimist or risk seeker; it points to the large level, which earns $290,000 if demand is high, and matches Daniel's view. Maximin looks only at the worst outcome and is the rule of a pessimist or risk-averse decision maker; it points to the small level, which earns at least $120,000, and matches Esther's caution. Minimax regret suits someone who most wants to avoid the regret of having chosen wrongly; it points to medium, whose largest regret is $80,000.\n\nThis is a one-off decision for one season, so the EV is not a result Morvenna will actually earn. However, every level makes a profit whatever the demand, so the risk is of a lower profit rather than a loss. Large relies on high demand, which has only a 0.2 chance, and earns just $20,000 if demand is low. Medium has the highest EV, the smallest maximum regret, and a worst case of $80,000, which is still a profit. I recommend the medium level as a balanced choice the whole board can support; if the bank's warning means safety must come first, small is the cautious alternative.",
          rev: ["solve", "fact"]
        },
        {
          id: "cr-c6-01-4", type: "write", marks: 6, diff: 2,
          stem: "Using your value of perfect information from above, discuss whether Morvenna should buy Tellwyn Insight's survey, and the limitations of using expected values and probabilities for this decision.",
          guide: [
            { p: "The value of perfect information (own figure from task 1, $28,000) is the most any forecast could be worth.", m: 1 },
            { p: "The survey costs $35,000, more than the value of perfect information, so on expected values it should not be bought (credit the conclusion that follows from the learner's own figure).", m: 1 },
            { p: "The survey is right only about 80% of the time, so its value is lower still than the VPI.", m: 1 },
            { p: "A survey of 2,000 households may still help the cautious finance director and the bank, but this comfort is not worth more than it adds to expected profit.", m: 1 },
            { p: "The probabilities come from ten past winters of similar products; this product is new and the weather and household spending may differ, so they are estimates.", m: 1 },
            { p: "Only three levels of demand are modelled; real demand is continuous, and the payoffs rest on estimated prices and discount sale values.", m: 1 },
            { p: "EV ignores the spread of outcomes and the board's attitude to risk, which matters given last year's loss and the overdraft.", m: 1 },
            { p: "EV is a long-run average and suits repeated decisions; this order is one-off.", m: 1 },
            { p: "The EVs are close (156, 139, 136), so a small change in the probabilities could change the ranking; sensitivity analysis or simulation would show how robust medium is.", m: 1 },
            { p: "Doubts about the survey itself: the 80% record is Tellwyn's own claim for other products, 2,000 households may not represent buyers, and results must come within the three weeks.", m: 1 },
            { p: "Suggests cheaper ways to reduce uncertainty, for example desk research, early orders from retailers or a smaller survey, within the three weeks.", m: 1 },
            { p: "Conclusion: do not buy the survey at $35,000; Tellwyn could be asked for a lower fee below the value of the information.", m: 1 }
          ],
          model: "The value of perfect information is $28,000: even a forecast that was always right would raise expected profit by only that much. Tellwyn's survey costs $35,000, more than perfect information is worth, and it is right only about 80% of the time, so its true value is lower again. On expected values Morvenna should not buy it: it would lower expected profit by at least $7,000. The survey might reassure Esther and the bank, but that comfort does not justify paying more than the information can add. Morvenna could ask Tellwyn for a smaller survey at a fee well below $28,000, or use cheaper sources such as early orders from retailers within the three weeks.\n\nThe expected values themselves have limits. The probabilities are estimates drawn from ten past winters for similar products; this range is new, and the weather and household spending this winter may not follow the past. Demand is shown as three levels only, when in fact it could fall anywhere, and the payoffs depend on estimated prices and on what the discount chain will pay for unsold heaters. An EV is a long-run average and suits decisions repeated many times, but this is one season's order, so the actual result will be one of the figures in the table. EV also ignores the spread of outcomes and the board's attitude to risk, which matters here given last year's loss and the bank's concern about the overdraft. The figures should therefore guide the decision, alongside the board's judgement of how much risk Morvenna can bear.",
          rev: ["solve", "fact"]
        }
      ],
      rev: ["solve", "fact"]
    }
  ]
};
